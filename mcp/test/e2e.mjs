// End-to-end check for the Sperm-Racer MCP server: spawns server.mjs over stdio as Claude Code would, opens the
// game headless through it, and plays: options, setup, a race started and driven in fixed steps on autopilot and
// on held keys, the standings, a photo of Tex Calloway, his parts in the scene graph, the select stage. Also
// proves the page stays inert without ?mcp and that a foreign origin can't attach. Later checks cover the character
// tools: sheets, film, profile, palette, motion (Guido Tony against his Fluid copy) and visual regression.
//
//   cd mcp && npm install && npm test        (SHOTS=<dir> keeps the images)
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import WebSocket from 'ws';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const SHOTS = process.env.SHOTS || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const GOLDEN = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-golden-'));   // race_regress's goldens, thrown away after

const transport = new StdioClientTransport({
  command: process.execPath, args: [path.join(here, '..', 'server.mjs')],
  env: { ...process.env, SPERM_RACER_MCP_PORT: '0', SPERM_RACER_MCP_BASELINES: GOLDEN }, stderr: 'pipe',
});
let serverLog = '';
transport.stderr?.on('data', d => { serverLog += d; });
const client = new Client({ name: 'sperm-racer-e2e', version: '0' });
await client.connect(transport);

const callRaw = (name, args = {}) => client.callTool({ name, arguments: args }, undefined, { timeout: 300000 });
async function call(name, args) {
  const r = await callRaw(name, args);
  if (r.isError) throw new Error(`${name} failed: ${r.content.map(c => c.text).join(' ')}`);
  return r;
}
const json = (r) => JSON.parse(r.content.find(c => c.type === 'text').text);
const image = (r) => r.content.find(c => c.type === 'image');
const save = (img, name) => { if (SHOTS && img) fs.writeFileSync(path.join(SHOTS, name), Buffer.from(img.data, 'base64')); };

const results = [];
// ONLY=lux,flow node test/e2e.mjs runs just the checks whose names contain one of those words (plus the two that bring
// the page up), so a change is checked in a minute, not the whole suite. A check that leans on the one before it
// (race_regress expects the Fluid copy left on the grid) wants that one named too: ONLY=fluid,regress
const ONLY = (process.env.ONLY || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
async function check(name, fn) {
  if (ONLY.length && !/lists every tool|scene_open launches/.test(name) && !ONLY.some(k => name.toLowerCase().includes(k))) return;
  try { await fn(); results.push(true); console.log('  ok  ', name); }
  catch (e) { results.push(false); console.log('  FAIL', name, '\n       ', String(e.stack || e).split('\n').slice(0, 5).join('\n        ')); }
}

let port;

await check('lists every tool', async () => {
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map(t => t.name).sort(), ['origin_film', 'page_logs', 'race_ab', 'race_alias', 'race_audio', 'race_audit', 'race_camera', 'race_drive', 'race_features', 'race_film', 'race_framing', 'race_fx', 'race_hud', 'race_light', 'race_motion', 'race_options', 'race_palette', 'race_perf', 'race_pose',
    'race_realtime', 'race_record', 'race_regress', 'race_review', 'race_season', 'race_select', 'race_setup', 'race_sheet', 'race_soak', 'race_start', 'race_state', 'race_studio', 'race_surface', 'race_warp', 'scene_close', 'scene_graph', 'scene_open', 'scene_page',
    'scene_pages', 'scene_profile', 'scene_screenshot', 'scene_stats'].sort());
});

await check('nothing connected: tools say how to connect; a foreign origin is refused', async () => {
  const pg = json(await call('scene_pages'));
  port = pg.port;
  assert.deepEqual(pg.pages, []);
  const r = await callRaw('race_state');
  assert.equal(r.isError, true);
  assert.match(r.content[0].text, /no scene is connected\. Call scene_open/);
  const outcome = await new Promise((resolve) => {
    const ws = new WebSocket(`ws://127.0.0.1:${port}/bridge`, { origin: 'https://evil.example' });
    ws.on('open', () => { ws.close(); resolve('opened'); });
    ws.on('unexpected-response', () => resolve('refused')); ws.on('error', () => resolve('error'));
  });
  assert.notEqual(outcome, 'opened');
});

await check('a page loaded WITHOUT ?mcp never dials the bridge', async () => {
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage();
  await p.goto(`http://localhost:${port}/index.html`, { waitUntil: 'load', timeout: 120000 });
  await p.waitForTimeout(4000);
  assert.deepEqual(json(await call('scene_pages')).pages, []);
  assert.equal(await p.evaluate(() => [...document.querySelectorAll('div')].some(d => /MCP :/.test(d.textContent) && d.children.length === 0)), false, 'no MCP badge');
  await b.close();
});

await check('scene_open launches the game headless and it connects', async () => {
  const r = json(await call('scene_open', { width: 960, height: 600 }));
  assert.equal(r.opened.name, 'sperm-racer');
  assert.equal(r.opened.softwareRendering, true);
});

await check('race_options lists the courses and characters, Tex among them', async () => {
  const o = json(await call('race_options'));
  assert.ok(o.courses.length >= 20, `${o.courses.length} courses`);
  assert.ok(o.courses.some(c => c.name === 'Ophelia'));
  const tex = o.characters.find(c => c.id === 'cowboy');
  assert.equal(tex.name, 'Tex Calloway');
  assert.equal(tex.locked, false);
  assert.deepEqual(o.difficulties, ['easy', 'medium', 'hard']);
});

await check('race_setup validates and applies', async () => {
  const bad = await callRaw('race_setup', { character: 'nobody' });
  assert.equal(bad.isError, true); assert.match(bad.content[0].text, /no character "nobody"/);
  const s = json(await call('race_setup', { course: 'ophel', character: 'cowboy', difficulty: 'medium' }));
  assert.equal(s.course.name, 'Ophelia'); assert.equal(s.character.id, 'cowboy'); assert.equal(s.difficulty, 'medium');
});

await check('race_start puts six karts on the grid, frozen until driven', async () => {
  const r = json(await call('race_start'));
  assert.equal(r.state, 'race'); assert.equal(r.manual, true);
  assert.equal(r.grid.length, 6);
  const me = r.grid.find(g => g.you);
  assert.equal(me.character, 'cowboy');
  assert.equal(me.offRoad, false, 'the grid is on the road');
  const s = json(await call('race_state'));
  assert.equal(s.raceTime, 0, 'nothing moves until race_drive');
});

await check('race_drive on autopilot races in fixed steps: true game time, on the road, moving up', async () => {
  const d = json(await call('race_drive', { seconds: 10 }));
  assert.equal(d.simulated, 10); assert.equal(d.raceTime, 10); assert.equal(d.ended, 'time');
  assert.ok(d.you.distance > 900, `distance ${d.you.distance}`);
  assert.ok(d.you.avgSpeed > 90, `avg ${d.you.avgSpeed}`);
  assert.ok(d.you.offRoadSeconds < 1, `off road ${d.you.offRoadSeconds}s`);
  assert.equal(d.standings.length, 6);
  assert.ok(d.you.total > 0.15, `progress ${d.you.total}`);
});

await check('held keys drive the kart the way a keyboard does (brake from speed)', async () => {
  const before = json(await call('race_state')).standings.find(s => s.you).speed;
  const d = json(await call('race_drive', { seconds: 1.5, autopilot: false, keys: ['arrowdown'] }));
  assert.ok(d.you.speed < before * 0.6, `speed ${before} -> ${d.you.speed}`);
});

await check('race_camera photo frames Tex; the parts are in the scene graph', async () => {
  const r = await call('race_camera', { azimuth: 35, elevation: 14, distance: 26, height: 3 });
  const img = image(r); save(img, 'tex-photo.jpg');
  assert.equal(img.mimeType, 'image/jpeg');
  assert.ok(Buffer.from(img.data, 'base64').length > 15000, 'a real frame');
  const hat = json(await call('scene_graph', { root: 'cattleman', depth: 1 }));
  assert.ok(hat.root.children.length >= 6, 'crown, brim (top, underside, binding), band, concho');
  for (const name of ['flagellum', 'mitochondria', 'nucleus']) {
    const n = json(await call('scene_graph', { root: name, depth: 0 }));
    assert.equal(n.root.name, name);
  }
  json(await call('race_camera', { mode: 'chase', screenshot: false }));
});

await check('race_drive untilFinish runs the race to the line', async () => {
  const d = json(await call('race_drive', { seconds: 400, untilFinish: true }));
  assert.equal(d.ended, 'finished');
  assert.equal(d.you.finished, true);
  assert.equal(d.you.lapsCompleted.length + 0 >= 3, true, `laps ${JSON.stringify(d.you.lapsCompleted)}`);
  assert.ok(d.you.time > 100 && d.you.time < 260, `race time ${d.you.time}`);
});

await check('the game\'s own real-time loop still runs the race (raceStep, called from frame)', async () => {
  json(await call('race_start', { manual: false }));
  const t0 = json(await call('race_state')).raceTime;
  // wait for the page's clock to move the race on: on a software GPU the first real frames each JIT-compile their pipelines
  // and can take seconds, so this waits for progress (up to 30 s) rather than timing it
  let s; for (let i = 0; i < 30; i++) { await new Promise(r => setTimeout(r, 1000)); s = json(await call('race_state')); if (s.raceTime > t0 + 0.3) break; }
  assert.equal(s.manual, false);
  assert.ok(s.raceTime > t0 + 0.3, `raceTime ${t0} -> ${s.raceTime}`);
  assert.ok(s.standings.some(r => r.speed > 5), 'karts are moving on their own');
  json(await call('race_realtime', { manual: true }));
});

await check('race_select shows Tex on the select stage', async () => {
  const r = await call('race_select', { character: 'cowboy' });
  const s = json(r);
  assert.equal(s.screen, 'select'); assert.equal(s.character.id, 'cowboy'); assert.equal(s.stage.visible, true);
  // (on a software GPU the stage judges the device too slow and falls back to 2D — for every racer — so no image check)
});

await check('the roster is trading cards: a racer in the cards\' table has its name, epithet and emblem, a version wears its original\'s, and one with no row still gets a whole card', async () => {
  const k = json(await call('race_select', { character: 'king', screenshot: false })).card;
  assert.equal(k.name, 'Darius King'); assert.equal(k.epithet, 'THE KINGPIN'); assert.equal(k.emblem, 'crown');
  assert.ok(k.picked && k.seal && k.portrait && k.wings === 2, 'the picked card, with its seal, portrait and wings');
  assert.ok(k.fits, 'the name and the epithet sit inside the plate');
  const j = json(await call('race_select', { character: 'kingJr', screenshot: false }));   // no row of his own: his original's, through the table
  assert.equal(j.card.name, 'Darius King Jr.'); assert.equal(j.card.epithet, 'THE KINGPIN'); assert.equal(j.card.emblem, 'crown'); assert.ok(j.card.fits);
  const v = json(await call('race_select', { character: 'vikingJr', screenshot: false })).card;   // ...and through the Neo registry
  assert.equal(v.epithet, 'THE STRAIGHT FACE'); assert.equal(v.emblem, 'gear'); assert.ok(v.fits, 'a long name fits by the rule');
  const long = json(await call('race_select', { character: 'sheikh', screenshot: false })).card;
  assert.equal(long.name, 'Sheikh Tariq Al-Dhahab'); assert.ok(long.fits, 'the longest name on the roster fits its plate');
  const n = j.cardNoRow;   // a racer nobody has written a row for yet
  assert.equal(n.row, false); assert.equal(n.epithet, ''); assert.equal(n.emblem, 'swimmer'); assert.equal(n.name, 'Someone Brand New Jr.');
  assert.ok(n.sound && n.fits && n.seal && n.wings === 2 && n.width > 60 && n.height > n.width, 'a whole card: ' + JSON.stringify(n));
  assert.ok(n.hues.every(h => Number.isFinite(h)), 'colours from its hue');
  json(await call('race_select', { character: 'cowboy', screenshot: false }));   // (Tex back on the stage for the checks after this one)
});

await check('Rusty Malone races, and his face is driven by the race (and reported)', async () => {
  json(await call('race_setup', { course: 'Ophelia', character: 'outlaw', difficulty: 'hard', seed: 5 }));   // (seeded: an unseeded race can be rough enough that he spends it angry and injured)
  const g = json(await call('race_start'));
  assert.equal(g.grid.find(x => x.you).character, 'outlaw');
  assert.equal(g.grid.find(x => x.you).expression, 'smirk', 'resting face on the grid');
  const d = json(await call('race_drive', { seconds: 25 }));
  const faces = d.you.expressions;
  assert.ok(faces && Object.keys(faces).length >= 2, 'more than one face over 25 s of racing: ' + JSON.stringify(faces));
  const total = Object.values(faces).reduce((a, b) => a + b, 0);
  assert.ok(Math.abs(total - 25) < 0.5, `face time adds up to the drive (${total})`);
  assert.ok((faces.smirk || 0) + (faces.determined || 0) > total * 0.4, 'mostly at rest or boosting, not twitching: ' + JSON.stringify(faces));
});

await check('race_pose lists and forces expressions; a character without a rig says so', async () => {
  const p = json(await call('race_pose'));
  assert.deepEqual(p.expressions, ['smirk', 'laugh', 'angry', 'surprised', 'suspicious', 'determined', 'tired', 'wink', 'injured', 'victorious']);
  json(await call('race_pose', { expression: 'wink', hold: 30 }));
  await call('race_drive', { seconds: 0.2 });
  assert.equal(json(await call('race_state')).standings.find(s => s.you).expression, 'wink');
  const bad = await callRaw('race_pose', { expression: 'yodel' });
  assert.equal(bad.isError, true); assert.match(bad.content[0].text, /no expression "yodel"/);
  // (a rival with no rig: the grid is drawn at random and several racers have rigs now, so pick one that reports no expression)
  const other = json(await call('race_state')).standings.find(s => !s.you && !s.expression);
  if (other) assert.match(json(await call('race_pose', { racer: other.name })).note || '', /no expression rig/);
});

await check('race_studio isolates the racer; race_sheet draws turnaround and expression sheets', async () => {
  const st = json(await call('race_studio', { lighting: 'studio' }));
  assert.equal(st.studio, true); assert.equal(st.racer, 'Rusty Malone');
  const t = await call('race_sheet', { kind: 'turnaround', cell: 160, title: 'TEST' });
  const ti = image(t); save(ti, 'rusty-turnaround.jpg');
  assert.match(t.content.find(c => c.type === 'text').text, /^8 cells · drawn 640×\d+/);
  assert.ok(Buffer.from(ti.data, 'base64').length > 20000, 'a real sheet');
  const e = await call('race_sheet', { kind: 'expressions', cell: 140 });
  save(image(e), 'rusty-expressions.jpg');
  assert.match(e.content.find(c => c.type === 'text').text, /^10 cells/);
  assert.equal(json(await call('race_studio', { on: false })).studio, false);
});

await check('race_film films motion; Rusty\'s smoke is puffs, not a tube', async () => {
  json(await call('race_pose', { expression: 'smirk', hold: 60 }));
  const f = await call('race_film', { frames: 6, seconds: 1.5, still: true, cam: { azimuth: -45, distance: 14, height: 5, along: 2.5 }, cell: 200 });
  save(image(f), 'rusty-film.jpg');
  assert.match(f.content.find(c => c.type === 'text').text, /^6 frames/);
  const puffs = json(await call('scene_graph', { root: 'puffs', depth: 0 }));
  assert.equal(puffs.root.name, 'puffs');
  assert.equal(puffs.root.geometry, 'InstancedBufferGeometry');
});

await check('scene_profile breaks the cost down per racer and over the whole roster', async () => {
  const p = json(await call('scene_profile', { roster: true }));
  assert.equal(p.racers.length, 6);
  assert.ok(p.scene.draws > p.track.draws);
  const opts = json(await call('race_options'));
  assert.equal(p.roster.length, opts.characters.length, 'every character built');
  assert.deepEqual(p.roster.filter(r => r.error), [], 'none failed to build');
  const rusty = p.roster.find(r => r.id === 'outlaw');
  assert.ok(rusty.draws <= 64, `Rusty within his budget: ${rusty.draws} draws`);
});

await check('race_palette measures how far apart a racer\'s parts are on screen (Rusty: hat and hair)', async () => {
  // a fresh race, so this is Ophelia's afternoon: later laps run into golden hour and dusk, whose warm light pulls colours together
  json(await call('race_setup', { course: 'Ophelia', character: 'outlaw', difficulty: 'hard', seed: 5 })); json(await call('race_start')); json(await call('race_drive', { seconds: 3 }));
  // alone, in the course's own light: race_palette counts only what is seen, and three seconds in a rival is as likely as not to be
  // standing between him and the camera (which one is the race's business, and changes whenever the race does)
  json(await call('race_studio', { lighting: 'course' }));
  let p; try { p = json(await call('race_palette', { cam: { azimuth: 35, elevation: 15, distance: 22, height: 3.5 } })); }
  finally { json(await call('race_studio', { on: false })); }
  assert.equal(p.racer, 'Rusty Malone');
  const parts = Object.fromEntries(p.parts.map(x => [x.part, x]));
  assert.ok(parts.hat && parts.hair, 'hat and hair both on screen: ' + p.parts.map(x => x.part).join(', '));
  const pair = p.closestPairs.find(x => new Set([x.a, x.b]).has('hat') && new Set([x.a, x.b]).has('hair'));
  assert.ok(!pair || pair.dE > 20, `hat and hair read apart (ΔE ${pair && pair.dE})`);
});

await check('Kasi: built, acting, and within the roster budget', async () => {
  json(await call('race_setup', { course: 'Ophelia', character: 'kasi', difficulty: 'medium' }));
  const g = json(await call('race_start'));
  assert.equal(g.grid.find(x => x.you).expression, 'chill');
  assert.deepEqual(json(await call('race_pose')).expressions, ['chill', 'hype', 'focused', 'shook', 'side-eye', 'annoyed', 'wink', 'tired', 'vibing', 'champion']);
  const d = json(await call('race_drive', { seconds: 20 }));
  assert.ok(Object.keys(d.you.expressions || {}).length >= 2, JSON.stringify(d.you.expressions));
  const prof = json(await call('scene_profile'));
  const k = prof.racers.find(r => r.character === 'kasi');
  assert.ok(k.draws <= 48, `Kasi within budget: ${k.draws} draws`);
  const tw = json(await call('scene_graph', { root: 'twists', depth: 0 }));
  assert.ok(tw.root.instances >= 150, 'the twists are one instanced draw (r128 reports InstancedMesh as type Mesh, with an instance count)');
});

await check('the flow body: one skin on one spine (no gap at the join, a tail that keeps its length, a head that eases); the stock body is an A/B away', async () => {
  const run = async (character, flowBody) => {
    json(await call('race_fx', { flowBody }));
    json(await call('race_setup', { course: 'Ophelia', character, difficulty: 'medium', seed: 8 })); json(await call('race_start'));
    json(await call('race_drive', { seconds: 2 }));
    const m = json(await call('race_motion', { seconds: 4 }));
    return { m, P: Object.fromEntries(m.probes.map(p => [p.probe, p])) };
  };
  const a = await run('proto', true);
  assert.equal(a.m.body, 'flow');
  assert.ok(a.m.skin.seamGap < 1e-3, `gap at the join: ${a.m.skin.seamGap}`);
  assert.ok(a.m.skin.lengthMin > 0.98 && a.m.skin.lengthMax < 1.02, `the spine keeps its length: ${a.m.skin.lengthMin}..${a.m.skin.lengthMax} of rest`);
  assert.ok(a.m.skin.maxBendDeg < 40, `sharpest bend between two rings: ${a.m.skin.maxBendDeg} deg`);
  assert.ok(a.P.neck.snaps <= 2 && a.P.neck.jerk < 600, `the head eases: neck jerk ${a.P.neck.jerk}, ${a.P.neck.snaps} snaps`);
  const sheet = await call('race_sheet', { rest: true, cell: 260 }); save(image(sheet), 'proto-sheet.jpg'); assert.ok(image(sheet));
  const b = await run('proto', false);   // the same racer on the stock ball and tube
  assert.equal(b.m.body, 'stock'); assert.equal(b.m.skin, undefined);
  // (how much the stock neck snaps depends on who is near enough to glance at in this race; when it does snap, the flow body must not)
  if (b.P.neck.snaps >= 6) assert.ok(a.P.neck.snaps < b.P.neck.snaps / 3 && a.P.neck.jerk < b.P.neck.jerk / 4, `neck: stock ${b.P.neck.jerk}/${b.P.neck.snaps} -> flow ${a.P.neck.jerk}/${a.P.neck.snaps}`);
  json(await call('race_fx', { flowBody: true }));   // (back on before anything below can fail: a later check must not inherit the stock body)
  // a racer whose kit rides the tail (the Viking's bracer, pinned with flowRide) and one that asks its neck for more than a neck can give (Rick)
  for (const id of ['viking', 'rick']) { const c = await run(id, 'all');
    assert.equal(c.m.body, 'flow'); assert.ok(c.m.skin.seamGap < 1e-3 && c.m.skin.lengthMax < 1.02 && c.m.skin.maxBendDeg < 40, `${id}: ${JSON.stringify(c.m.skin)}`); }
  // the tail acts: each state can be held on your racer, is reported, and the skin still keeps its length in it
  json(await call('race_fx', { flowBody: true }));
  json(await call('race_setup', { course: 'Ophelia', character: 'proto', difficulty: 'medium', seed: 8 })); json(await call('race_start')); json(await call('race_drive', { seconds: 2 }));
  for (const st of ['happy', 'angry', 'stiff']) {
    json(await call('race_fx', { tail: { stiff: 0, happy: 0, angry: 0, [st]: 1 } }));
    const m = json(await call('race_motion', { seconds: 2 })), now = json(await call('race_fx', {})).tailAct;
    assert.ok(now[st] > 0.9, `${st} held: ${JSON.stringify(now)}`);
    assert.ok(m.skin.seamGap < 1e-3 && m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, `${st}: ${JSON.stringify(m.skin)}`);
  }
  const film = await call('race_film', { frames: 6, seconds: 0.6, still: true, cell: 240, title: 'happy / angry / stiff: the last held' }); save(image(film), 'tail-acting.jpg'); assert.ok(image(film));
  const fx = json(await call('race_fx', { tail: null, flowBody: true }));
  assert.equal(fx.flowBody, true); assert.equal(fx.tail, null); assert.ok(fx.flowIds.includes('proto'));
});

await check('race_motion: the Fluid copy of Guido Tony moves without the snaps (same race, same seconds)', async () => {
  const run = async (character) => {
    json(await call('race_setup', { course: 'Ophelia', character, difficulty: 'medium' })); json(await call('race_start'));
    json(await call('race_drive', { seconds: 2 }));
    const m = json(await call('race_motion', { seconds: 4 }));
    const P = Object.fromEntries(m.probes.map(p => [p.probe, p])), sw = m.probes.filter(p => p.probe.startsWith('sway'));
    return { neck: P.neck, sway: sw.reduce((a, p) => a + p.jerk, 0) / sw.length, swaySnaps: sw.reduce((a, p) => a + p.snaps, 0), n: sw.length };
  };
  const a = await run('guido'), b = await run('guidoFluid');
  assert.equal(a.n, b.n, 'the copy has the same swaying parts');
  assert.ok(b.neck.jerk < a.neck.jerk / 4, `neck jerk ${a.neck.jerk} -> ${b.neck.jerk}`);
  assert.ok(b.neck.snaps < a.neck.snaps / 3, `neck snaps ${a.neck.snaps} -> ${b.neck.snaps}`);
  assert.ok(b.sway < a.sway / 4, `sway jerk ${Math.round(a.sway)} -> ${Math.round(b.sway)}`);
  assert.ok(b.swaySnaps < a.swaySnaps / 3, `sway snaps ${a.swaySnaps} -> ${b.swaySnaps}`);
  const s = json(await call('race_motion', { seconds: 1, series: true }));
  assert.equal(s.probes.find(p => p.probe === 'neck').speedSeries.length, 59, 'series: one speed per frame step');
});

await check('race_regress: a rest-pose sheet is the same pixels every time; the Fluid copy matches its original; another racer fails', async () => {
  const first = json(await call('race_regress'));   // (guidoFluid is on the grid: the last check left it there)
  assert.match(first.note, /golden/);
  json(await call('race_drive', { seconds: 3 }));
  const again = json(await call('race_regress'));
  assert.equal(again.pass, true); assert.ok(again.changed < 0.005, `changed ${again.changed} after racing on`);
  fs.copyFileSync(path.join(GOLDEN, 'guidoFluid-turnaround.jpg'), path.join(GOLDEN, 'guido-turnaround.jpg'));
  fs.copyFileSync(path.join(GOLDEN, 'guidoFluid-turnaround.jpg'), path.join(GOLDEN, 'punk-turnaround.jpg'));
  json(await call('race_setup', { character: 'guido' })); json(await call('race_start'));
  const orig = json(await call('race_regress'));
  assert.equal(orig.pass, true, `Guido at rest is his Fluid copy at rest (changed ${orig.changed})`);
  json(await call('race_setup', { character: 'punk' })); json(await call('race_start'));
  const other = await call('race_regress');
  save(image(other), 'regress-heat.jpg');
  assert.equal(json(other).pass, false, 'Sid Spitfire is not Guido');
});

await check('race_perf: the frame split into segments, the browser\'s style work, CPU and allocation profiles; shaders compiled in the countdown', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'guido', difficulty: 'medium' }));
  const st = json(await call('race_start'));
  assert.ok(st.programs > 20, `the countdown compiled the course's shaders (${st.programs} programs, ${st.shaderWarmupMs} ms)`);
  const js = json(await call('race_perf', { seconds: 3, draw: false }));
  assert.ok(js.frame.frames >= 170, `${js.frame.frames} frames`);
  for (const k of ['sim', 'racers', 'camera', 'minimap', 'world', 'particles']) assert.ok(k in js.frame.segments, k);
  assert.ok(js.frame.browser.styleMsPerFrame < 0.5, `style recalc ${js.frame.browser.styleMsPerFrame} ms a frame (a :has() on <html>/<body> made it 3 ms)`);
  assert.ok(js.cpu.selfTop.length > 0 && js.cpu.gameInclusive.some(f => f.fn === 'frameStep'), 'the CPU profile sees the frame');
  assert.ok(js.alloc.top.length > 0);
  const drawn = json(await call('race_perf', { seconds: 1, cpu: false, alloc: false }));
  assert.ok(drawn.frame.draws > 20, `${drawn.frame.draws} draw calls`);
  assert.ok(drawn.frame.shaderCompiles.length <= 1, 'no shader compiles mid-race: ' + JSON.stringify(drawn.frame.shaderCompiles));
});

await check('race_record films at an exact frame rate; race_audio records the music; slipstream is reported', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-rec-'));
  try {
    const r = json(await call('race_record', { seconds: 0.5, fps: 12, dir, name: 'shot', cam: { mode: 'photo', from: { azimuth: 30, distance: 20 }, to: { azimuth: 60, distance: 16 } } }));
    assert.equal(r.frames, 6); assert.equal(fs.readdirSync(dir).filter(f => f.endsWith('.jpg')).length, 6);
    assert.ok(r.raceTime[1] > r.raceTime[0], 'game time moved on between frames');
    const a = json(await call('race_audio', { seconds: 2, file: path.join(dir, 'm.webm') }));
    assert.ok(a.bytes > 4000, `${a.bytes} bytes of music`);
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  const st = json(await call('race_state'));
  assert.ok(st.standings.every(s => typeof s.draft === 'number' && typeof s.slingshots === 'number'));
  assert.equal(json(await call('race_fx', { slipstream: 1 })).slipstream, 1);
  const sg = json(await call('scene_graph', { root: 'slipstream', depth: 0 }));
  assert.ok(sg.root.instances >= 20, 'the wind lines are one instanced draw');
  json(await call('race_fx', { slipstream: null }));
});

await check('Eve: race_warp jumps the race, race_framing judges a shot, the profiler sees what is drawn, the garden answers', async () => {
  json(await call('race_setup', { course: 'Eve', character: 'guido', difficulty: 'medium' })); json(await call('race_start'));
  const w = json(await call('race_warp', { to: 0.6 }));
  assert.equal(w.loop, false); assert.ok(Math.abs(w.you.total - 0.6) < 0.05, `you at ${w.you.total}`);
  json(await call('race_drive', { seconds: 0.5 }));
  const good = json(await call('race_framing', { cam: { azimuth: 160, elevation: 10, distance: 26, height: 3.5 } }));
  assert.ok(good.fill > 0.02 && good.box, JSON.stringify(good));
  const inside = json(await call('race_framing', { cam: { azimuth: 0, elevation: 0, distance: 1.5, height: 3 } }));
  assert.equal(inside.ok, false, 'a lens inside the racer is not a shot: ' + JSON.stringify(inside));
  const prof = json(await call('scene_profile', { inView: true, top: 6 }));
  assert.ok(prof.inView.draws > 20 && prof.inView.top.length, 'counts what the camera draws');
  assert.ok(prof.trackTop.length && prof.sceneOtherTop.length, 'names the heaviest pieces');
  const parts = json(await call('scene_graph', { root: 'particles', depth: 0 }));
  assert.equal(parts.root.geometry, 'InstancedBufferGeometry', 'every particle in one instanced draw');
  assert.equal(json(await call('race_fx', { edenLive: false })).edenLive, false);
  assert.equal(json(await call('race_fx', { edenLive: true })).edenLive, true);
  const free = json(await call('race_camera', { mode: 'free', from: [0, 400, 0], at: [0, 0, -100], screenshot: false }));
  assert.equal(free.mode, 'free'); assert.ok(Array.isArray(free.hazards));
  json(await call('race_camera', { mode: 'chase', screenshot: false }));
});

await check('race_features maps the set pieces; race_warp lands short of a jump; the recorder catches the take-off; race_audit; race_audio plays any song from a bar', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'king', difficulty: 'medium' })); json(await call('race_start'));
  const f = json(await call('race_features'));
  assert.ok(f.jumps.length && f.boostPads.length, 'Victoria has jumps and boost pads');
  assert.ok(f.jumps.every(j => typeof j.at === 'number' && j.n.length === 2), JSON.stringify(f.jumps[0]));
  json(await call('race_warp', { jump: 0, you: 'front', lead: 120 }));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-mom-'));
  try {
    const r = json(await call('race_record', { seconds: 3, fps: 12, dir, name: 'j' }));
    assert.ok(r.moments.some(m => m.what === 'airborne'), 'the take-off is a moment: ' + JSON.stringify(r.moments));
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'j.events.json'), 'utf8')).length, r.frames);
    const a = json(await call('race_audio', { seconds: 2, style: 'king', bar: 8, file: path.join(dir, 'k.webm') }));
    assert.ok(a.bytes > 4000 && a.firstDownbeat >= 0 && a.firstDownbeat < 2, JSON.stringify(a));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  const au = json(await call('race_audit'));
  assert.ok(au.pieces > 50 && Array.isArray(au.onRoad) && Array.isArray(au.overlaps), JSON.stringify(au.counts));
});

await check('blind spots: a seeded race repeats; surfaces, aliasing, shader counts, colour-blind pairs, HUD contrast, shot qa, audio analysis, a season', async () => {
  const run = async () => { json(await call('race_setup', { course: 'Ophelia', character: 'kasi', difficulty: 'medium', seed: 21 })); json(await call('race_start'));
    return json(await call('race_drive', { seconds: 2 })).standings.map(s => s.character + ':' + s.total).join(' '); };
  const a = await run(), b = await run();
  assert.equal(a, b, 'the same seed, the same race');
  json(await call('race_setup', { seed: null }));
  const surf = json(await call('race_surface', { scope: 'racer', cam: { azimuth: 30, elevation: 8, distance: 18, height: 3.5 } }));
  assert.ok(surf.materials.length && 'plastic' in surf.totals, JSON.stringify(surf.totals));
  assert.ok(surf.materials.some(m => m.detail === 'relief'), 'Kasi has textured surfaces');
  const al = json(await call('race_alias', { factor: 2 }));
  assert.ok(typeof al.meanAlias === 'number' && al.materials.length, 'aliasing by material');
  const prof = json(await call('scene_profile'));
  assert.ok(prof.programs.total > 10 && prof.racers.every(r => typeof r.programs === 'number'), 'shader programs counted');
  const pal = json(await call('race_palette', { vision: 'all', cam: { azimuth: 35, elevation: 15, distance: 22, height: 3.5 } }));
  assert.ok(pal.vision && pal.vision.deutan && pal.vision.protan && pal.vision.tritan, 'colour-blind pairs');
  const hud = json(await call('race_hud'));
  assert.ok(hud.elements.length && hud.elements.every(e => typeof e.worst === 'number'), 'HUD contrast');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-qa-'));
  try {
    const r = json(await call('race_record', { seconds: 0.5, fps: 12, dir, name: 'q', qa: true, cam: { mode: 'photo', from: { azimuth: 0, elevation: 0, distance: 2, height: 3 } } }));
    assert.ok(Array.isArray(r.problems) && r.problems.some(p => /cut|hidden|frame/.test(p.what)), 'a lens inside the racer is a problem: ' + JSON.stringify(r.problems));
    const au = json(await call('race_audio', { seconds: 3, file: path.join(dir, 'a.webm'), sfxProbe: true }));
    assert.ok(au.analysis && au.analysis.loudnessDbfs < 0 && au.analysis.sfx && au.analysis.sfx.length, JSON.stringify(au.analysis && au.analysis.loudnessDbfs));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
  const se = json(await call('race_season', { characters: ['kasi'], courses: ['Ophelia'], maxSeconds: 12 }));
  assert.equal(se.races.length, 1); assert.ok(se.hotspots.Ophelia, 'hotspots by course');
});

await check('LUX: the light pipeline proves its target, draws on both anti-aliasing paths, throws a shockwave, and steps aside when told', async () => {
  json(await call('race_setup', { course: 'Nova', character: 'proto', seed: 3 })); json(await call('race_start'));
  json(await call('race_warp', { to: 0.66, you: 'back', spread: 20 })); json(await call('race_drive', { seconds: 0.7 }));
  const a = json(await call('race_fx', {})).lux;
  assert.equal(a.ok, true, 'the pipeline came up: ' + JSON.stringify(a)); assert.equal(a.on, true);
  assert.ok(['half-float', '8-bit'].includes(a.target)); assert.ok(a.size[0] > 100 && a.size[1] > 50, 'the scene target has a size');
  assert.equal(a.light.bloom, 1.0, 'Nova asks for its own light');
  // (Nova's tube is the heaviest view in the game and this is a software GPU: a frame can take longer than one screenshot waits)
  const shot = async () => { for (let k = 0; ; k++) { try { return await call('scene_screenshot'); } catch (e) { if (k >= 3) throw e; } } };
  const on = await shot(); save(image(on), 'lux-on.jpg'); assert.ok(image(on));
  const f = json(await call('race_fx', { lux: { aa: 'fxaa', ripple: 1 } })).lux;
  assert.equal(f.ok, true); assert.equal(f.aa, 'fxaa'); assert.equal(f.msaa, 0); assert.ok(f.ripples >= 1, 'a shockwave is in the picture');
  assert.ok(image(await shot()));
  assert.equal(json(await call('race_fx', {})).lux.smoothing, true, 'on the plain target the last pass smooths the edges (FXAA is on, not only chosen)');
  const tuned = json(await call('race_fx', { lux: { bloom: 0.2, thr: 1.2 } })).lux.light; assert.equal(tuned.bloom, 0.2); assert.equal(tuned.thr, 1.2);
  const off = json(await call('race_fx', { lux: { on: false, reset: true } })).lux; assert.equal(off.on, false); assert.equal(off.light.bloom, 1.0);
  const plain = await shot(); save(image(plain), 'lux-off.jpg'); assert.ok(image(plain));
  assert.equal(json(await call('race_fx', { lux: { on: true, aa: 'msaa' } })).lux.on, true);
});

await check('the air: a course gets heat and mist from the depth of the picture, a tool can tune them, and a reference sheet has none', async () => {
  json(await call('race_setup', { course: 'Rosalie', character: 'proto', seed: 3 })); json(await call('race_start'));
  json(await call('race_warp', { to: 0.1 })); json(await call('race_drive', { seconds: 1 }));
  const r = json(await call('race_fx', { lux: { reset: true } })).lux;
  // (Rosalie at sundown, ROSALIE_ON: still hot, over the far water only, and without her paper mist; ?rosalie=0 has heat 1.2 and mist 0.19)
  assert.equal(typeof r.depth, 'boolean', 'the pipeline says whether it reads depth'); assert.ok(r.light.heat > 0.3, 'Rosalie is hot: ' + r.light.heat);
  // heat alone, against none: the far picture moves, the near road and the racer do not (the change is a band, not the frame)
  const none = { lux: { reset: true, heat: 0, mist: 0 } };
  const h = json(await call('race_ab', { a: none, b: { lux: { reset: true, mist: 0 } }, keep: 'a' }));
  assert.ok(h.changed > 0.004, `heat bends some of the picture (${h.changed})`); assert.ok(h.changed < 0.6, `and not all of it (${h.changed})`);
  // mist alone: it lays a colour over the distance
  const m = json(await call('race_ab', { a: none, b: { lux: { reset: true, heat: 0, mist: 0.9, mistDen: 0.01 } }, keep: 'a' }));
  assert.ok(m.changed > 0.1, `mist covers the distance (${m.changed})`);
  json(await call('race_fx', { lux: { reset: true } }));
  json(await call('race_setup', { course: 'Marina', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 1 }));
  const p = json(await call('race_fx', {})).lux.light; assert.ok(p.mist > 0.3 && p.mistH > 0, 'Marina steams: ' + JSON.stringify(p));
  // a reference sheet is the racer, not the weather: the same sheet with the air forced thick
  // (in the studio: on the course the rivals and the water move on between two sheets, and no two are the same pixels)
  json(await call('race_studio', { lighting: 'course' }));
  let s0, s1;
  try {
    await call('race_sheet', { rest: true, cell: 200 });
    s0 = await call('race_sheet', { rest: true, cell: 200 });
    json(await call('race_fx', { lux: { mist: 1, mistDen: 0.05, heat: 3 } }));
    s1 = await call('race_sheet', { rest: true, cell: 200 });
  } finally { json(await call('race_fx', { lux: { reset: true } })); json(await call('race_studio', { on: false })); }
  assert.equal(image(s0).data === image(s1).data, true, 'the sheet is the same pixels whatever the air');
});

await check('LUX keeps its light on a slow frame it did not cause, and gives up only what it costs', async () => {
  json(await call('race_setup', { course: 'Marina', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.5 }));
  const pace = async (on, off) => json(await call('race_fx', { lux: { pace: { on, off, seconds: 120 } } })).lux;
  // a phone held to 30 frames a second, the pipeline costing nothing it can see: one trial, and everything is kept
  const cap = (await pace(33.3, 33.3)).paced; assert.deepEqual([cap.on, cap.scale, cap.lite, cap.trials], [true, 1, false, 1], JSON.stringify(cap));
  // a slow course on which the pipeline adds a fifth: kept whole
  const heavy = (await pace(60, 50)).paced; assert.deepEqual([heavy.on, heavy.scale, heavy.lite], [true, 1, false], JSON.stringify(heavy));
  // a fast device: never asked
  const fast = (await pace(16.7, 16.7)).paced; assert.deepEqual([fast.on, fast.scale, fast.trials], [true, 1, 0], JSON.stringify(fast));
  // the pipeline really costs frames: the target shrinks, and the air stays
  const some = (await pace(30, 16.7)).paced; assert.equal(some.on, true); assert.ok(some.scale < 1, 'the target shrank'); assert.equal(some.lite, false, 'the air is kept: ' + JSON.stringify(some));
  // it costs far too much: aside, after asking twice
  const lots = (await pace(70, 16.7)).paced; assert.equal(lots.on, false); assert.ok(lots.trials >= 2, 'a second trial agreed first'); assert.ok(lots.asideAt > 5, JSON.stringify(lots));
  // and a made-up run leaves the page as it was
  const live = await pace(70, 16.7); assert.equal(live.on, true); assert.equal(live.scale, 1); assert.equal(live.pace.lite, false);
});

await check('the build tools: race_ab compares one frozen frame under two settings, race_light measures the glow, race_review runs the checklist', async () => {
  json(await call('race_setup', { course: 'Nova', character: 'proto', seed: 3 })); json(await call('race_start'));
  json(await call('race_warp', { to: 0.66, you: 'back', spread: 20 })); json(await call('race_drive', { seconds: 0.7 }));
  // a tool is driving, so the page's own loop adds no time: two captures of the same setting are the same frame. (All but a
  // flicker in a nearby rival's hair, which steps once a drawn frame and not on the clock: a fifth of a percent of the picture,
  // depending on who the seed put ahead. A race that moved on would change a tenth of it or more.)
  const same = await call('race_ab', { a: { lux: { on: true } }, b: { lux: { on: true } } });
  assert.ok(image(same)); assert.ok(json(same).changed < 0.005, 'the same setting twice is the same picture: ' + json(same).changed);
  const ab = await call('race_ab', { a: { lux: { on: false } }, b: { lux: { on: true } }, labels: ['plain', 'LUX'] }); save(image(ab), 'ab-lux.jpg');
  assert.ok(json(ab).changed > 0.01 && json(ab).where, 'the light pipeline changes the picture, and the tool says where: ' + JSON.stringify(json(ab)));
  const li = await call('race_light'); save(image(li), 'light.jpg');
  assert.ok(image(li)); assert.ok(json(li).overBright > 0 && json(li).glowMean > 0 && json(li).glowMean < 0.2, 'Nova\'s tube has light in it, and is not washed out: ' + JSON.stringify(json(li)));
  const rv = await call('race_review', { character: 'proto' }), R = json(rv); save(image(rv), 'review-proto.jpg');
  assert.ok(image(rv), 'the review carries its reference sheet');
  const by = Object.fromEntries(R.checks.map(c => [c.check, c]));
  for (const k of ['neck eases (flow body)', 'no gap at the join', 'the tail keeps its length', 'within the draw budget', 'no page errors']) assert.ok(by[k] && by[k].ok, `${k}: ${JSON.stringify(by[k])}`);
  assert.equal(R.pass, R.failed.length === 0); assert.ok(by['parts read apart'] && by['not plastic'], 'palette and surfaces were looked at');
  const bad = await callRaw('race_review', {}); assert.equal(bad.isError, true);
});

await check('scene_page shows the whole page; race_state carries the music clock', async () => {
  const pg = await call('scene_page');
  assert.ok(Buffer.from(image(pg).data, 'base64').length > 10000, 'a real screenshot');
  const st = json(await call('race_state'));
  assert.ok('music' in st);
  if (st.music) { assert.ok(st.music.bpm > 40 && st.music.bpm < 240, `bpm ${st.music.bpm}`); assert.ok(st.music.phase >= 0 && st.music.phase < 1); }
});

await check('Lucy: the boardwalk builds clear of the lane, her light and air change from dusk to night, and another course gets its own back', async () => {
  json(await call('race_setup', { course: 'Lucy', character: 'neoProto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 1 }));
  const st = json(await call('race_state')); assert.equal(st.course.name || st.course, 'Lucy');
  // her light and air are hers, and change through the race: at dusk a little glow and heat off the boards...
  const dusk = json(await call('race_fx', {})).lux.light;
  assert.ok(dusk.bloom > 1.0 && dusk.bloom < 1.2 && dusk.heat > 0.3 && dusk.mist < 0.3, 'dusk: ' + JSON.stringify(dusk));
  const au = json(await call('race_audit'));
  assert.ok(au.pieces > 200, 'the boardwalk, the pier and the beach are built: ' + au.pieces + ' pieces');
  assert.equal(au.onRoad.filter(p => (p.intoRoad || 0) > 2.5).length, 0, 'nothing stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  // the beat: the same frame a half beat on is not the same picture (the boards squash and lean, the bulbs chase)
  assert.ok(image(await call('race_film', { seconds: 0.3, frames: 2 })), 'filmed');
  // dusk at the start, night by the last lap: the picture darkens
  json(await call('race_warp', { to: 0.2 })); json(await call('race_drive', { seconds: 0.5 }));
  const early = json(await call('race_light', {})).pictureLuma;
  json(await call('race_warp', { to: 2.6 })); json(await call('race_drive', { seconds: 0.5 }));
  const late = json(await call('race_light', {})).pictureLuma;
  assert.ok(late < early - 0.03, `the night falls (${early} -> ${late})`);
  // ...and by night no heat, a sea mist, and the lights glowing harder
  const night = json(await call('race_fx', {})).lux.light;
  assert.ok(night.bloom > dusk.bloom + 0.25 && night.heat === 0 && night.mist > dusk.mist + 0.15, 'night: ' + JSON.stringify(night));
  json(await call('race_warp', { to: 2.97 })); json(await call('race_drive', { seconds: 6 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors on Lucy');
  // what Lucy asked of the light pipeline frame by frame goes with her: the next course has its own settings
  // (Delilah asks for no air at all: none of Lucy's is left on her)
  json(await call('race_setup', { course: 'Delilah', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.3 }));
  const next = json(await call('race_fx', {})).lux.light; assert.ok(next.bloom < 1.0, 'the plain glow: ' + next.bloom); assert.equal(next.mist, 0); assert.equal(next.heat, 0);
});

await check('Vera: her lines glow past white with an afterglow in a lit violet haze, a held frame shows no trail, and the next course has no afterglow', async () => {
  json(await call('race_setup', { course: 'Vera', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 1 }));
  const l = json(await call('race_fx', {})).lux.light;
  assert.ok(l.persist > 0.5 && l.bloom >= 1.5 && l.mist > 0.2 && l.mistGlow > 1, 'Vera asks for her phosphor: ' + JSON.stringify(l));
  const li = json(await call('race_light', {}));
  assert.ok(li.glowArea > 0.1 && li.glowMean < 0.12, 'the lines glow, and the picture is not washed out: ' + JSON.stringify(li));
  // the afterglow takes only the time it is given: a frame held by a tool, drawn twice, is the same picture
  const same = json(await call('race_ab', { a: { lux: {} }, b: { lux: {} } }));
  assert.ok(same.changed < 0.005, 'a held frame has no trail: ' + same.changed);
  assert.ok(image(await call('race_film', { seconds: 0.3, frames: 2 })), 'filmed with the afterglow running');
  json(await call('race_setup', { course: 'Nova', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.3 }));
  assert.equal(json(await call('race_fx', {})).lux.light.persist, 0, 'the next course has no afterglow');
});

await check('Eve, Perla and Felicity each have their own air: a lit night mist with trails, a studio haze with beams, a hot dusk', async () => {
  const air = async (course, at) => { json(await call('race_setup', { course, character: 'proto', seed: 3 })); json(await call('race_start'));
    json(await call('race_warp', { to: at, you: 'back', spread: 24 })); json(await call('race_drive', { seconds: 0.6 }));
    return { l: json(await call('race_fx', {})).lux.light, li: json(await call('race_light', {})) }; };
  const e = await air('Eve', 0.5);
  assert.ok(e.l.mist > 0.5 && e.l.persist > 0.4 && e.l.mistGlow >= 1.7, 'Eve: a mist that takes the garden\'s light, and trails: ' + JSON.stringify(e.l));
  assert.ok(e.li.glowMean < 0.12, 'Eve is not washed out: ' + JSON.stringify(e.li));
  const p = await air('Perla', 0.3);
  assert.ok(p.l.thr >= 1 && p.l.mistAir > 0 && p.l.mist > 0.3, 'Perla: a haze, and only what is brighter than her deck glows: ' + JSON.stringify(p.l));
  assert.ok(p.li.glowMean < 0.12, 'Perla is not washed out under her beams: ' + JSON.stringify(p.li));
  const f = await air('Felicity', 0.5);
  assert.ok(f.l.heat > 0.5 && f.l.mist > 0.2 && f.l.persist === 0, 'Felicity: heat and dust, no trails: ' + JSON.stringify(f.l));
  assert.ok(f.li.glowMean < 0.12, 'Felicity is not washed out: ' + JSON.stringify(f.li));
});

await check('the depth of the air: least straight up and most at the horizon, a light on the racers, and a course whose air follows the race', async () => {
  // (Aurora as she stood, ?aurora=0, on a page of its own: the dawn as it is sewn since has no veil to measure)
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b0 = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
  const pp = await b0.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&aurora=0`, { waitUntil: 'load', timeout: 180000 });
  let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /aurora=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
  assert.ok(off, 'the ?aurora=0 page connects'); const page = off.page;
  json(await call('race_setup', { course: 'Aurora', character: 'neoProto', seed: 3, page })); json(await call('race_start', { page }));
  json(await call('race_warp', { to: 0.2, page })); json(await call('race_drive', { seconds: 0.6, page }));
  const early = json(await call('race_fx', { page })).lux.light;
  assert.ok(early.aer > 0.3 && early.lit > 0.2 && early.mist > 0.4, 'Aurora starts in mist, with the air lit and lighting the racers: ' + JSON.stringify(early));
  // the air alone, against none: it changes the distance, and the top of the picture (the least air) far less than its middle (the horizon)
  const none = { lux: { reset: true, aer: 0, mist: 0, heat: 0, lit: 0 } };
  const a = json(await call('race_ab', { a: none, b: { lux: { reset: true, mist: 0, heat: 0, lit: 0, aer: 1, aerDen: 0.0012, aerH: 60, aerSky: 1, aerCol: 0xff00ff } }, keep: 'a', page }));
  assert.ok(a.changed > 0.05, `the air covers the distance (${a.changed})`);
  const hi = Math.max(...a.bands); assert.ok(a.bands[0] < hi * 0.6, `the top of the sky crosses the least air, the horizon the most (top to bottom: ${a.bands})`);
  // the light on the racers changes the racers, and little else
  const l = json(await call('race_ab', { a: none, b: { lux: { reset: true, aer: 0, mist: 0, heat: 0, lit: 1.5, litCol: 0xffe0a0 } }, keep: 'a', page }));
  assert.ok(l.changed > 0.0005 && l.changed < 0.25, `the air's light falls on the racers and a pool of road (${l.changed})`);
  json(await call('race_fx', { lux: { reset: true }, page }));
  // later in the race the mist has burnt off: the course's air follows the race
  json(await call('race_warp', { to: 3.7, page })); json(await call('race_drive', { seconds: 0.6, page }));
  const late = json(await call('race_fx', { page })).lux.light;
  assert.ok(late.mist < early.mist - 0.2, `Aurora's mist burns off (${early.mist} -> ${late.mist})`);
  } finally { await b0.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /aurora=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  // courses of each kind have air of their own (a cloud deck, blocks, paper, a print, a star), and none of it washes the picture out
  const bare = [];
  for (const n of ['Ophelia', 'Valentina', 'Trixie', 'Paige', 'Victoria', 'Nova']) {
    json(await call('race_setup', { course: n, character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.4 }));
    const x = json(await call('race_fx', {})).lux.light; if (!(x.aer > 0.2 || x.mist > 0.2)) bare.push(n);
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12, n + ' is not washed out: ' + JSON.stringify(li));
  }
  assert.deepEqual(bare, [], 'courses with no air');
  // and a course that asks for none keeps the scene's low light where it stood
  json(await call('race_setup', { course: 'Delilah', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.3 }));
  const d = json(await call('race_fx', {})).lux.light; assert.equal(d.aer, 0); assert.equal(d.lit, 0); assert.equal(d.mist, 0);
});

await check('Felicia at nightfall: a valley under the whole lap, the sewing box on the course and out of the road, an air that follows the race, and none of it on her sisters', async () => {
  json(await call('race_setup', { course: 'Felicia', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async n => json(await call('scene_graph', { root: n, depth: 0 })).root;
  const land = await node('felTerrain');
  assert.ok(land.vertices > 30000, 'the land spans the lap (the square it replaced had 23,409 vertices): ' + land.vertices);
  for (const n of ['felNeedle', 'felThread', 'felStrings', 'felSampler']) assert.ok((await node(n)).type, n + ' is on the course');
  const bunting = await node('felBunting'), buttons = await node('felButtons');
  assert.ok(bunting.instances > 60 && buttons.instances > 20, `bunting and buttons in number (${bunting.instances}, ${buttons.instances})`);
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^fel|Lathe|Cylinder|Sphere|Box/.test(o.name));
  assert.ok(au.onRoadCount <= 86, 'no more stands on the road than the wool kerb did before: ' + au.onRoadCount);
  assert.equal(mine.length, 0, 'none of the sewing box is on the road: ' + JSON.stringify(mine.slice(0, 3)));
  json(await call('race_warp', { to: 0.2 })); json(await call('race_drive', { seconds: 0.6 }));
  const early = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
  assert.ok(li.glowMean < 0.12, 'Felicia is not washed out: ' + JSON.stringify(li));
  json(await call('race_warp', { to: 3.7 })); json(await call('race_drive', { seconds: 0.6 }));
  const late = json(await call('race_fx', {})).lux.light;
  assert.ok(early.mist < 0.45 && late.aerSun < early.aerSun - 0.15 && late.mistH > early.mistH + 1.5,
    `night comes down over the race (the air toward the afterglow ${early.aerSun} -> ${late.aerSun}, the mist's depth ${early.mistH} -> ${late.mistH})`);
  for (const c of ['Felicity', 'Aurora']) {   // the two courses that share the felt kit are built by none of it
    json(await call('race_setup', { course: c, character: 'king', seed: 3 })); json(await call('race_start'));
    assert.ok((await callRaw('scene_graph', { root: 'felBunting', depth: 0 })).isError, c + ' has no bunting');
    assert.ok((await callRaw('scene_graph', { root: 'felTerrain', depth: 0 })).isError, c + ' keeps her own land'); }
});

await check('Seraphina, the road war: three skies in a lap, a storm that takes more of the course every lap, landmarks and a convoy off the road, her chevrons where they stood, an air that is never a haze; ?seraphina=1 is the wasteland as LAST GAS built it, ?seraphina=0 the course before it, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Seraphina', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  const land = await node('wrLand');
  assert.ok(land.vertices > 30000, 'the land spans the lap and its rim of mesas: ' + land.vertices);
  for (const n of ['wrSky', 'wrPipe', 'wrSet_fort', 'wrSet_fuel', 'wrSet_beast', 'wrSet_tide', 'wrSet_harb', 'wrSet_block', 'wrRigs', 'wrSigns', 'wrWires', 'wrFire', 'wrPuffs', 'wrPack', 'wrGrit']) assert.ok((await node(n)).type, n + ' is on the course');
  const boxes = await node('wrBoxes'), torches = await node('wrTorches'), stakes = await node('wrStakes'), flags = await node('wrFlags'), chev = await node('wsChevrons');
  assert.ok(boxes.instances > 80 && torches.instances > 16 && stakes.instances > 60 && flags.instances > 14, `the verge in number (${boxes.instances} plates and boxes, ${torches.instances} torches, ${stakes.instances} girders, ${flags.instances} banners)`);
  assert.ok(chev.instances >= 30, 'chevrons along the outsides of her tight turns: ' + chev.instances);
  const road = await node('road'); assert.ok(!/Phong/.test(JSON.stringify(road.material || road)), 'the road is re-skinned: ' + JSON.stringify(road.material || road).slice(0, 120));
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^w[rs]|seraWaste/.test(o.name));
  assert.ok(au.pieces > 300, 'the road war is built: ' + au.pieces + ' pieces');
  assert.equal(mine.length, 0, 'none of it stands in the lane: ' + JSON.stringify(mine.slice(0, 3)));
  // the lap: the furnace (heat, open light), the storm (no heat, the fires' light on the racers), and the same stretch of road that is clear on the first lap is under the storm, and darker, on the last
  const at = async (to, page) => { json(await call('race_warp', { to, page })); json(await call('race_drive', { seconds: 0.6, page })); return { a: json(await call('race_fx', { page })).lux.light, l: json(await call('race_light', { page })) }; };
  const hot = await at(0.09), dark = await at(0.42), pipe = await at(0.505);
  assert.ok(hot.a.heat > 0.4 && hot.a.mist < 0.2, 'heat over the pan leaving the fort: ' + JSON.stringify(hot.a));
  assert.ok(dark.a.heat < 0.15 && dark.a.lit > hot.a.lit + 0.2 && dark.a.mist < 0.3, `in the storm the heat is gone and the fires light the racers (heat ${hot.a.heat} -> ${dark.a.heat}, lit ${hot.a.lit} -> ${dark.a.lit}), and it is no haze (${dark.a.mist})`);
  assert.ok(pipe.a.heat < hot.a.heat * 0.4 && pipe.a.mist > hot.a.mist + 0.06, 'in the pipe: no heat, its dust lit: ' + JSON.stringify(pipe.a));
  const clear = await at(0.24), closed = await at(2.24);
  assert.ok(clear.a.heat > 0.25 && closed.a.heat < 0.1 && closed.a.lit > clear.a.lit + 0.2, `the storm comes east over the race (at 0.24 round the lap: heat ${clear.a.heat} on the first, ${closed.a.heat} on the last)`);
  assert.ok(closed.l.pictureLuma < clear.l.pictureLuma - 0.02, `...and it is darker under it (${clear.l.pictureLuma} -> ${closed.l.pictureLuma})`);
  const home = await at(2.93); assert.ok(home.a.lit < closed.a.lit - 0.15, `...and breaks on the run home (lit ${closed.a.lit} -> ${home.a.lit})`);
  for (const [n, q] of Object.entries({ hot, dark, pipe, clear, closed, home })) assert.ok(q.l.glowMean < 0.12, n + ' is not washed out: ' + JSON.stringify(q.l));
  json(await call('race_drive', { seconds: 4 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the road war');
  // the two before it, each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  const other = async q => { const pp = await b.newPage({ viewport: { width: 640, height: 400 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${q}`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++) { off = json(await call('scene_pages')).pages.find(x => x.url.includes(q)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?' + q + ' page connects'); json(await call('race_setup', { course: 'Seraphina', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page })); return { pp, page: off.page }; };
  try {
    // ?seraphina=1: LAST GAS, as it was checked when it was built
    const G = await other('seraphina=1'), g = G.page;
    assert.ok((await node('wsLand', g)).vertices > 30000, '?seraphina=1: its land');
    for (const n of ['wsSky', 'wsPipe', 'wsSet', 'wsSigns', 'wsFire', 'wsSmoke', 'wsWires']) assert.ok((await node(n, g)).type, n + ' is on ?seraphina=1');
    for (const n of ['wrLand', 'wrRigs', 'wrSky']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: g })).isError, '?seraphina=1 has no ' + n);
    const tyres = await node('wsTyres', g), walls = await node('wsWalls', g), hulks = await node('wsHulks', g), pumps = await node('wsBeams', g);
    assert.ok(tyres.instances > 40 && walls.instances > 30 && hulks.instances > 10 && pumps.instances > 6, `its scrap in number (${tyres.instances} tyres, ${walls.instances} sheets, ${hulks.instances} wrecks, ${pumps.instances} pumpjacks)`);
    assert.equal((await node('wsChevrons', g)).instances, chev.instances, 'the road war stands her chevrons where LAST GAS did');
    const e1 = await at(0.2, g), p1 = await at(0.505, g), l1 = await at(2.7, g);
    assert.ok(e1.a.heat > 0.3 && e1.a.aer > 0.1 && e1.a.aer < 0.4 && e1.a.mist < 0.3 && e1.l.glowMean < 0.12, '?seraphina=1: heat over the pan, and no haze: ' + JSON.stringify(e1));
    assert.ok(p1.a.heat < e1.a.heat * 0.4 && p1.a.mist > e1.a.mist + 0.06, '?seraphina=1: in the pipe no heat, its dust lit: ' + JSON.stringify(p1.a));
    assert.ok(l1.a.aerSun < e1.a.aerSun - 0.1 && l1.a.heat < e1.a.heat, '?seraphina=1: its storm comes on: ' + JSON.stringify(l1.a));
    assert.equal(json(await call('page_logs', { page: g, level: 'error' })).entries.length, 0, 'no page errors with ?seraphina=1'); await G.pp.close();
    // ?seraphina=0: the course before either
    const Z = await other('seraphina=0');
    assert.ok((await callRaw('scene_graph', { root: 'seraWaste', depth: 0, page: Z.page })).isError, '?seraphina=0 has no wasteland');
    assert.ok(json(await call('race_fx', { page: Z.page })).lux.light.mist > 0.35, '?seraphina=0 keeps her wet air');
    assert.equal(json(await call('page_logs', { page: Z.page, level: 'error' })).entries.length, 0, 'no page errors with ?seraphina=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /seraphina=/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  // none of it on another course, and the next course's air is its own
  for (const c of ['Bianca', 'Delilah']) {
    json(await call('race_setup', { course: c, character: 'king', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.3 }));
    assert.ok((await callRaw('scene_graph', { root: 'seraWaste', depth: 0 })).isError, c + ' has no wasteland'); }
  const next = json(await call('race_fx', {})).lux.light; assert.equal(next.heat, 0, 'Delilah has no heat of the wasteland\'s'); assert.equal(next.mist, 0);
});

await check('Sienna at sundown: a sky and water of her own, lamps, barges and four landmarks off the road, her board on the line, an air that is not washed out and deepens over the race, and none of it on another course', async () => {
  json(await call('race_setup', { course: 'Sienna', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async n => json(await call('scene_graph', { root: n, depth: 0 })).root;
  for (const n of ['siennaSundown', 'snSky', 'snWater', 'snSolid']) assert.ok((await node(n)).type, n + ' is on the course');
  const solid = await node('snSolid');
  assert.ok(solid.vertices > 4000, 'the landmarks and the barges are built: ' + solid.vertices + ' vertices');
  // nothing new on the road: her deck piles (under the deck by construction) are all the audit finds, as before
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^sn|sienna|Points|Sprite/i.test(o.name));
  assert.ok(au.onRoadCount <= 76, 'no more on the road than her deck piles before: ' + au.onRoadCount);
  assert.equal(mine.length, 0, 'none of the sundown stands in the lane: ' + JSON.stringify(mine.slice(0, 3)));
  // the air: thin and warm, a mist on the water (not on the road above it), and not washed out
  json(await call('race_warp', { to: 0.2 })); json(await call('race_drive', { seconds: 0.6 }));
  const early = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
  assert.ok(early.aer < 0.4 && early.mist < 0.35 && early.mistY === -2 && early.lit > 0.3, 'a thin air, the mist on the water, the light on the racers: ' + JSON.stringify(early));
  assert.ok(li.glowMean < 0.12, 'the harbour is not washed out: ' + JSON.stringify(li));
  // the dusk deepens over the race: the mist on the water thickens and the light on the racers comes up
  json(await call('race_warp', { to: 3.6 })); json(await call('race_drive', { seconds: 0.6 }));
  const late = json(await call('race_fx', {})).lux.light;
  assert.ok(late.mist > early.mist + 0.04, `the dusk comes on (mist ${early.mist} -> ${late.mist})`);
  json(await call('race_drive', { seconds: 3 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors at the harbour');
  // none of it on another course, and the next course's air is its own
  for (const c of ['Ophelia', 'Delilah']) {
    json(await call('race_setup', { course: c, character: 'king', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 0.3 }));
    assert.ok((await callRaw('scene_graph', { root: 'siennaSundown', depth: 0 })).isError, c + ' has no sundown harbour'); }
  const next = json(await call('race_fx', {})).lux.light; assert.notEqual(next.mistY, -2, 'Delilah\'s mist is not on Sienna\'s water'); assert.equal(next.mist, 0);
});

await check('Rosalie at sundown: the print pulled in its colour blocks (a rolled sky, a blue sea, kites over the dunes), not washed out, none of it in the lane, ?rosalie=0 builds her as she stood, and none of it on another course', async () => {
  json(await call('race_setup', { course: 'Rosalie', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async n => json(await call('scene_graph', { root: n, depth: 0 })).root;
  for (const n of ['shdSky', 'shdSea']) assert.ok((await node(n)).type, n + ' is on the course');
  const kites = await node('shdKite'); assert.ok(kites.instances >= 5, 'kites over the dunes: ' + kites.instances);
  const au = json(await call('race_audit', { top: 200 }));
  assert.equal(au.onRoadCount, 0, 'nothing of the boardwalk stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  for (const u of [0.15, 0.7]) {   // the run out along the pier into the sun, and the dunes
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.6 }));
    const li = json(await call('race_light', {}));
    assert.ok(li.glowMean < 0.05 && li.overBright < 0.2 && li.pictureLuma < 0.62, `not washed out at ${u} (as she stood: glow 0.06, half the frame over white, luma 0.62 to 0.73): ` + JSON.stringify({ glow: li.glowMean, over: li.overBright, luma: li.pictureLuma })); }
  const lx = json(await call('race_fx', {})).lux.light;
  assert.ok(!lx.mist && lx.thr >= 1, 'no paper mist, and only what is truly over white blooms: ' + JSON.stringify({ mist: lx.mist, thr: lx.thr }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors at sundown');
  // ?rosalie=0, on a page of its own: Rosalie exactly as she stands (the tools talk to the newest page until it closes)
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n0 = sp.pages.length;
    const p = await b.newPage({ viewport: { width: 960, height: 600 } });
    await p.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&rosalie=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n0; k++) await new Promise(r => setTimeout(r, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n0, 'the ?rosalie=0 page connected');
    json(await call('race_setup', { course: 'Rosalie', character: 'king', seed: 3 })); json(await call('race_start'));
    for (const n of ['shdSky', 'shdSea', 'shdKite']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, '?rosalie=0 has no ' + n);
    const old = json(await call('race_fx', {})).lux.light;
    assert.ok(old.thr === 0.9 && old.mist > 0.15 && old.heat > 1, 'and her light as it stood: ' + JSON.stringify({ thr: old.thr, mist: old.mist, heat: old.heat }));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?rosalie=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(r => setTimeout(r, 500));
  // none of it on another course
  json(await call('race_setup', { course: 'Lucy', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['shdSky', 'shdKite']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'Lucy has no ' + n);
});

await check('Namie in cherry season: cherries along the verge, a colonnade of torii and a torii in the bay, none of it on the road; a thin mist, the frame not washed out and lower in key than she stood; and ?namie=0 builds her as she stands', async () => {
  json(await call('race_setup', { course: 'Namie', character: 'king', seed: 3 })); json(await call('race_start'));
  const kids = json(await call('scene_graph', { root: 'namieBloom', depth: 1, maxNodes: 200 })).root.children || [];
  const count = n => kids.filter(k => k.name === n).reduce((s, k) => s + (k.instances || 0), 0);
  assert.ok(count('nmBloom') > 250 && count('nmBark') > 300 && count('nmShade') > 60, `the cherries in number (${count('nmBloom')} puffs of blossom, ${count('nmBark')} limbs, ${count('nmShade')} crowns)`);
  assert.ok(count('nmPost') >= 24 && count('nmTorii') >= 42, `the gates, the colonnade and the one in the bay (${count('nmPost') / 4} torii)`);
  assert.ok(kids.some(k => k.name === 'nmPetals'), 'petals fall');
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^nm|namieBloom/.test(o.name));
  assert.equal(mine.length, 0, 'none of the blossom or the gates stands in the lane: ' + JSON.stringify(mine.slice(0, 3)));
  assert.equal(au.onRoadCount, 0, 'nothing on her road: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  // the air thin, and the frame (by the red mountain, where she stood at a picture luma of 0.69) lower in key and not washed out
  json(await call('race_warp', { to: 0.42 })); json(await call('race_drive', { seconds: 0.6 }));
  const air = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
  assert.ok(air.mist < 0.3 && air.aer < 0.4, 'a thin mist and a thin air: ' + JSON.stringify({ mist: air.mist, aer: air.aer }));
  assert.ok(li.glowMean < 0.12 && li.pictureLuma < 0.66, 'not washed out, and lower in key: ' + JSON.stringify(li));
  json(await call('race_drive', { seconds: 2 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in cherry season');
  // ?namie=0, on a second page: none of it, and her paper mist as it was
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const pg = json(await call('scene_pages')), seen = new Set(pg.pages.map(p => p.page));
    const tab = await b.newPage({ viewport: { width: 640, height: 400 } });
    await tab.goto(`http://localhost:${pg.port}/index.html?mcp=${pg.port}&namie=0`, { waitUntil: 'load', timeout: 180000 });
    let id = null;
    for (let k = 0; k < 180 && !id; k++) { const n = json(await call('scene_pages')).pages.find(p => !seen.has(p.page)); if (n) id = n.page; else await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(id, 'the ?namie=0 page connects');
    json(await call('race_setup', { page: id, course: 'Namie', character: 'king', seed: 3 })); json(await call('race_start', { page: id }));
    assert.ok((await callRaw('scene_graph', { page: id, root: 'namieBloom', depth: 0 })).isError, '?namie=0 has no cherry season');
    const off = json(await call('race_fx', { page: id })).lux.light;
    assert.ok(off.mist > 0.4, '?namie=0 keeps her paper mist: ' + off.mist);
    assert.equal(json(await call('page_logs', { page: id, level: 'error' })).entries.length, 0, 'no page errors with ?namie=0');
  } finally { await b.close(); }
});

await check('Paige as a pop-up book: a page under the lap with the shade of all that stands on it, card aprons and kerbs, trestles, a tunnel book, the set pieces and the signs off the road, a sky of paper bands, the flesh gone and no glare; ?paige=0 builds her as she stands, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Paige', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['pgBook', 'pgSky', 'pgPage', 'pgDeck', 'pgHills0', 'pgHills1', 'pgSet', 'pgSigns', 'pgSails']) assert.ok((await node(n)).type, n + ' is on the course');
  const legs = await node('pgTrestles'), round = await node('pgTreesRound'), pine = await node('pgTreesPine'), houses = await node('pgHouses'), cranes = await node('pgCranes'), smash = await node('pgSmash');
  assert.ok(legs.instances > 80 && round.instances + pine.instances > 150 && houses.instances > 60 && cranes.instances >= 5,
    `the book in number (${legs.instances} trestle legs, ${round.instances + pine.instances} trees, ${houses.instances} walls and doors, ${cranes.instances} cranes)`);
  assert.equal(smash.instances, 78, 'three paper boxes for each of the 26 smashables, in one draw');
  const road = await node('road'); assert.ok(/Lambert/.test(JSON.stringify(road)), 'the road is re-skinned as card: ' + JSON.stringify(road).slice(0, 120));
  // the flesh is off: the course's own group holds no tube, fringe, ribs, villi or motes
  const course = async page => { const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000, page })).root; return (g.children || []).find(c => (c.children || []).some(k => k.name === 'road')); };
  const tg = await course(); assert.ok(tg, 'the course group is found');
  const flesh = tg.children.filter(c => /Tube|Torus|Cone/.test(c.geometry || '') || c.type === 'Points');
  assert.equal(flesh.length, 0, 'none of the flesh is left: ' + JSON.stringify(flesh.slice(0, 3)));
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^pg/.test(o.name));
  assert.ok(au.pieces > 800, 'the book is built: ' + au.pieces + ' pieces'); assert.equal(mine.length, 0, 'none of the book stands in the lane: ' + JSON.stringify(mine.slice(0, 3)));
  // her air: flat steps of it over the distance, no mist on the road, and not washed out, in the open and in the tunnel book
  for (const u of [0.16, 0.28, 0.66]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.6 }));
    const l = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
    assert.ok(l.aer > 0.2 && l.mistSteps >= 3 && l.mist === 0, 'paper air, no mist on the road: ' + JSON.stringify(l));
    assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Paige is not washed out at ${u}: ` + JSON.stringify(li)); }
  json(await call('race_drive', { seconds: 3 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the pop-up book');
  // ?paige=0: Paige exactly as she stands, on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&paige=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /paige=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?paige=0 page connects');
    json(await call('race_setup', { course: 'Paige', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    assert.ok((await callRaw('scene_graph', { root: 'pgBook', depth: 0, page: off.page })).isError, '?paige=0 has no pop-up book');
    const tg0 = await course(off.page), ribs = tg0.children.filter(c => /Torus/.test(c.geometry || '')).length;
    assert.ok(ribs > 20 && tg0.children.some(c => /Tube/.test(c.geometry || '')), `?paige=0 keeps her as she stands (the tube, ${ribs} ribs)`);
    assert.equal(json(await call('race_fx', { page: off.page })).lux.light.mist, 0.45, '?paige=0 keeps her air as it stands');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /paige=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  // none of it on another course, and the next course's air is its own
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  assert.ok((await callRaw('scene_graph', { root: 'pgBook', depth: 0 })).isError, 'Clara has no pop-up book');
  assert.ok((await callRaw('scene_graph', { root: 'pgSky', depth: 0 })).isError, 'Clara keeps her own sky');
});

await check('the warp: a boost opens a tunnel of the course\'s air round where the player is headed, a tool can hold it open, and a reference sheet never sees it', async () => {
  json(await call('race_setup', { course: 'Delilah', character: 'neoProto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 1 }));
  assert.equal(json(await call('race_fx', {})).lux.warp, 0, 'no boost, no warp');
  // held open against shut: the walls (the top of the picture) change more than the throat (its middle), and most of the picture changes
  const shut = { lux: { reset: true, warpHold: 0 } }, open = { lux: { reset: true, warpHold: 1 } };
  const w = json(await call('race_ab', { a: shut, b: open, keep: 'a' }));
  assert.ok(w.changed > 0.2, `the tunnel covers the picture's edge (${w.changed})`);
  assert.ok(Math.min(w.bands[3], w.bands[4]) < w.bands[0], `the walls change more than the throat (top to bottom: ${w.bands})`);
  // (a course turns it down or off with the `warp` key; left alone it is 1)
  const dl = json(await call('race_fx', {})).lux.light; assert.equal(dl.warp, 1, 'every course takes the warp unless it says otherwise');
  // a real boost opens it, and it closes again after
  let opened = 0;
  for (let i = 0; i < 40 && opened < 0.3; i++) { json(await call('race_drive', { seconds: 0.5 })); opened = json(await call('race_fx', {})).lux.warp; }
  assert.ok(opened >= 0.3, 'a boost pad opens the warp: ' + opened);
  assert.ok(image(await call('race_film', { seconds: 0.4, frames: 2 })), 'filmed in the warp');
  // a reference sheet is the racer, not the weather: the same sheet with the warp held open
  json(await call('race_studio', { lighting: 'course' }));
  let s0, s1;
  try {
    await call('race_sheet', { rest: true, cell: 200 });
    s0 = await call('race_sheet', { rest: true, cell: 200 });
    json(await call('race_fx', { lux: { warpHold: 1 } }));
    s1 = await call('race_sheet', { rest: true, cell: 200 });
  } finally { json(await call('race_fx', { lux: { reset: true } })); json(await call('race_studio', { on: false })); }
  assert.equal(image(s0).data === image(s1).data, true, 'the sheet is the same pixels with the warp held open');
});

await check('the warp has degrees: a drift opens it least and shortest, a boost pad more, the boost item most and longest', async () => {
  json(await call('race_setup', { course: 'Delilah', character: 'proto', seed: 3 })); json(await call('race_start'));
  const coast = (seconds) => call('race_drive', { seconds, autopilot: false, keys: [] });   // (off the gas: no pad or drift of the game's own gets in the way)
  const warp = async () => json(await call('race_fx', {})).lux.warp;
  const run = async (kind) => {
    for (let i = 0; i < 40 && await warp() > 0.01; i++) await coast(0.5);
    const B = json(await call('race_fx', { boost: kind })).boosts; assert.ok(B[kind] && B[kind].w > 0, 'the game lists its boosts: ' + JSON.stringify(B));
    let peak = 0, secs = 0;
    for (let i = 0; i < 32; i++) { await coast(0.25); const w = await warp(); peak = Math.max(peak, w); if (w > 0.05) secs += 0.25; else if (peak > 0) break; }
    return { peak, secs };
  };
  const d = await run('driftS'), p = await run('pad'), it = await run('item');
  assert.ok(d.peak > 0.15 && d.peak < p.peak - 0.1 && p.peak < it.peak - 0.1, `a drift opens it least, the item most: ${JSON.stringify({ d, p, it })}`);
  assert.ok(d.secs < p.secs && p.secs < it.secs, `and for the shortest time, the item the longest: ${JSON.stringify({ d, p, it })}`);
  // the degrees are not one picture turned up: a drift's is at the picture's edge, the item's reaches the middle
  // (taken on a fresh frame two seconds into a new race: after all that coasting the lens can be buried in pale scenery, where nothing brightens much)
  json(await call('race_setup', { course: 'Delilah', character: 'proto', seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 2 }));
  const none = { lux: { reset: true, warpHold: 0 } };
  const lo = json(await call('race_ab', { a: none, b: { lux: { reset: true, warpHold: 0.38 } }, keep: 'a' }));
  const hi = json(await call('race_ab', { a: none, b: { lux: { reset: true, warpHold: 1 } }, keep: 'a' }));
  assert.ok(hi.changed > lo.changed + 0.15 && hi.meanDelta > lo.meanDelta * 1.4, `the item's tunnel covers more of the picture than a drift's, and far more strongly (${lo.changed} and ${lo.meanDelta} against ${hi.changed} and ${hi.meanDelta})`);
  const mid = b => (b.bands[3] + b.bands[4]) / 2; assert.ok(mid(hi) > mid(lo) * 1.4, `and it reaches the middle of the picture, where a drift's does not (${mid(lo)} against ${mid(hi)})`);
  await assert.rejects(() => call('race_fx', { boost: 'nitro' }), 'an unknown boost is refused');
});

await check('Rusty Malone Jr. has a record of his own, "Two Holes in the Hat": every section plays clean and on the beat', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'outlawJr', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-'));
  try {
    // (the ride, the showdown, the saloon and its two shots, the last ride a step up, and the ending looping back)
    for (const [bar, sec, tight] of [[8, 'ride', 0.5], [20, 'show', 0.5], [40, 'sal', 0.4], [52, 'last', 0.5], [69, 'tag', 0.4]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'outlawJr', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis;
      assert.equal(a.style, '91.9 TUMBLEWEED AM', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Cleetus Jr.: on the roster with Cleetus\'s rows; the XXX jug hangs off his brim on its rope, comes up to his lips for the jug band while he waits, and streams back with its cork popped on a boost; a pass whirls his hat over his head; a hit knocks it over his eyes, brings the jug down on his crown, and the hat comes back up', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'hillbillyJr');
  assert.ok(me && me.name === 'Cleetus Jr.', 'he is on the roster');
  json(await call('race_setup', { course: 'Victoria', character: 'hillbillyJr', seed: 3 })); json(await call('race_start'));
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['clj-hat', 'clj-jug', 'clj-cork', 'clj-rope', 'clj-stalk', 'clj-arm', 'clj-hand', 'clj-voomp', 'clj-klonk']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions;
  for (const k of ['blow', 'yeehaw', 'klonk', 'jug', 'hoedown', 'droop']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // (in the face rig's frame: y up, z ahead, x his left; the head's centre is at y 3.2, z 0; the hat rests at y 5.6)
  const pos = async (k) => (await node(k)).position || [0, 0, 0];
  // waiting on the grid (not moving): two bars in four the jug is up under his lips, in front of his face
  let lips = false;
  for (let i = 0; i < 24 && !lips; i++) { json(await call('race_drive', { seconds: 0.4, autopilot: false })); const j = await pos('clj-jug'); lips = j[2] > 3.5 && Math.abs(j[0]) < 1.5; }
  assert.ok(lips, 'on the grid the jug comes up to his lips for the jug band');
  json(await call('race_drive', { seconds: 3 }));
  // (it hangs off the plank of his still, on his back; measured in the face's frame, so once he is looking ahead)
  let j0 = await pos('clj-jug'); const hung = j => j[0] < -1.5 && j[2] < -1.5 && j[1] < 5.5; for (let i = 0; i < 20 && !hung(j0); i++) { json(await call('race_drive', { seconds: 0.4 })); j0 = await pos('clj-jug'); }
  assert.ok(hung(j0), 'racing, the jug hangs behind him, his right: ' + JSON.stringify(j0));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.6 }));
  const c1 = await pos('clj-cork'); let j1 = await pos('clj-jug'); for (let i = 0; i < 8 && !(j1[2] < j0[2] - 0.2); i++) { json(await call('race_drive', { seconds: 0.1 })); const j = await pos('clj-jug'); if (j[2] < j1[2]) j1 = j; }
  assert.ok(c1[1] > 0.8, 'on a boost the cork pops up off the jug: ' + JSON.stringify(c1));
  assert.ok(j1[2] < j0[2] - 0.2, 'and the jug streams back on its rope: ' + JSON.stringify([j0, j1]));
  for (let i = 0; i < 12 && (await pos('clj-cork'))[1] > 0.5; i++) json(await call('race_drive', { seconds: 0.5 }));
  assert.ok((await pos('clj-cork'))[1] < 0.5, 'the boost over, the cork drops home');
  // a pass: YEEHAW, the hat whirled over his head in his hand
  json(await call('race_pose', { expression: 'pass', hold: 2 }));
  const m1 = json(await call('race_motion', { seconds: 2.5 })), p1 = Object.fromEntries(m1.probes.map(q => [q.probe, q]));
  assert.ok(p1.hand.travel > 6 && p1.hat.travel > 6, 'a pass: his hand takes the hat round over his head: ' + JSON.stringify([p1.hand.travel, p1.hat.travel]));
  assert.ok(p1.neck.snaps <= 2, 'and his neck eases through it: ' + p1.neck.snaps);
  // a hit: the hat down over his eyes, the jug up and over onto his crown; then the hat back up
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 }));
  let crown = false, low = false;
  for (let i = 0; i < 8; i++) { json(await call('race_drive', { seconds: 0.1 })); const h = await pos('clj-hat'), j = await pos('clj-jug'); low = low || h[1] < 4.8; crown = crown || (j[1] > 7 && Math.abs(j[0]) < 2); }
  assert.ok(low && crown, 'a hit: the hat down over his eyes and the jug on his crown: ' + JSON.stringify({ low, crown }));
  json(await call('race_drive', { seconds: 5 }));
  const h2 = await pos('clj-hat'); assert.ok(h2[1] > 5.2, 'and the hat back up on his head: ' + JSON.stringify(h2));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('Migizi\'s record, "Eagle Bass" (powwow-step): the lead, the drop, the honor beats, the final-lap cue and the tail play clean and on the beat', async () => {
  // (Migizi is on the roster: the check races as him, and asks for the record by its station)
  json(await call('race_setup', { course: 'Victoria', character: 'migizi', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the drum and the voices alone, the first drop, the honor beats, the final-lap cue into the second drop, the tail looping to the top)
    for (const [bar, sec, tight] of [[2, 'lead', 0.5], [18, 'drop', 0.45], [36, 'honor', 0.45], [42, 'build2', 0.5], [46, 'drop2', 0.4], [61, 'tail', 0.45]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'migizi', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '104.9 BIG DRUM BASS', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.bpm === 140 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the drop is a drop: louder than the drum and the voices alone, and with more of its weight in the bass
    assert.ok(got.drop.loudnessDbfs > got.lead.loudnessDbfs && got.drop.tone.low > got.lead.tone.low + 0.05, 'the sub arrives with the drop: ' + JSON.stringify([got.lead.loudnessDbfs, got.lead.tone, got.drop.loudnessDbfs, got.drop.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Ray Yazzie\'s record, "Concho Moon" (rez-hop): the night road, the flute, the drop, the breakdown, the final-lap cue and the tail play clean and on the beat', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'rayBegay', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the hand drum and the voices alone, the flute's answer, the first drop, the breakdown, the final-lap cue into the second drop, the tail looping to the top)
    for (const [bar, sec, tight] of [[1, 'night', 0.35], [10, 'flute', 0.35], [22, 'drop', 0.4], [37, 'break', 0.3], [46, 'build2', 0.3], [50, 'drop2', 0.4], [65, 'tail', 0.35]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'rayBegay', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '88.8 HIGH DESERT AFTER DARK', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the drop is a drop: louder than the hand drum and the voices alone, and with more of its weight in the bass
    assert.ok(got.drop.loudnessDbfs > got.night.loudnessDbfs && got.drop.tone.low > got.night.tone.low + 0.05, 'the sub arrives with the drop: ' + JSON.stringify([got.night.loudnessDbfs, got.night.tone, got.drop.loudnessDbfs, got.drop.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Ankhamun\'s record, "Lapis Sunrise" (temple-step): the sunrise, the procession, the drop, the inner court, the final-lap cue and the tail play clean and on the beat', async () => {
  // (Ankhamun is on the roster: the check races as him, and asks for the record by its station)
  json(await call('race_setup', { course: 'Victoria', character: 'pharaoh', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the sistrum, the clappers and one singer, the pipes over the frame drum, the first drop, the harp and the voices, the final-lap cue into the second drop, the tail looping to the top)
    for (const [bar, sec, tight] of [[0, 'sun', 0.3], [9, 'proc', 0.35], [22, 'drop', 0.4], [33, 'court', 0.3], [42, 'build2', 0.3], [46, 'drop2', 0.4], [61, 'tail', 0.3]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'pharaoh', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '96.3 SISTRUM & SUB', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the drop is a drop: louder than the sistrum, the clappers and the singer alone, and with more of its weight in the bass
    assert.ok(got.drop.loudnessDbfs > got.sun.loudnessDbfs && got.drop.tone.low > got.sun.tone.low + 0.05, 'the sub arrives with the drop: ' + JSON.stringify([got.sun.loudnessDbfs, got.sun.tone, got.drop.loudnessDbfs, got.drop.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Nikandros\'s record, "Hot Gates" (phalanx-step): the far pipes, the march, the first drop, the camp, the final-lap cue, the second drop and the tail play clean and on the beat', async () => {
  // (Nikandros is on the roster: the check races as him, and asks for the record by its station)
  json(await call('race_setup', { course: 'Victoria', character: 'spartan', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the pipes, one lyre and the leader's call, the feet and the shields under the chant, the first drop, the lyre and one voice, the final-lap cue into the second drop, the tail looping to the top)
    for (const [bar, sec, tight] of [[2, 'far', 0.25], [10, 'march', 0.35], [26, 'drop', 0.4], [41, 'camp', 0.25], [50, 'build2', 0.3], [54, 'drop2', 0.4], [69, 'tail', 0.3]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'spartan', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '48.0 BRONZE STOMP', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -36 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the drop is a drop: louder than the pipes, the lyre and the leader alone, and with more of its weight in the bass
    assert.ok(got.drop.loudnessDbfs > got.far.loudnessDbfs && got.drop.tone.low > got.far.tone.low + 0.05, 'the sub arrives with the drop: ' + JSON.stringify([got.far.loudnessDbfs, got.far.tone, got.drop.loudnessDbfs, got.drop.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Bataar Khan\'s record, "Thousand Hooves" (gallop-step): the dawn, the ride, the first drop, the open sky, the final-lap cue, the second drop and the tail play clean and on the beat', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'khan', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the kargyraa and the whistle alone, the fiddle over the gallop, the first drop, the fiddle under the open sky, the final-lap cue into the second drop, the tail looping to the top)
    // (12/8: two of every three pulses fall between the clock's sixteenths, so a record in four would score higher; the drum's beats carry it)
    for (const [bar, sec, tight] of [[2, 'dawn', 0.3], [9, 'ride', 0.35], [26, 'drop', 0.33], [37, 'sky', 0.3], [46, 'build2', 0.3], [50, 'drop2', 0.3], [61, 'tail', 0.3]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'khan', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '83.2 OVERTONE GALLOP', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -36 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the drop is a drop: louder than the kargyraa and the whistle alone, and with more of its weight in the bass
    assert.ok(got.drop.loudnessDbfs > got.dawn.loudnessDbfs && got.drop.tone.low > got.dawn.tone.low + 0.05, 'the sub arrives with the drop: ' + JSON.stringify([got.dawn.loudnessDbfs, got.dawn.tone, got.drop.loudnessDbfs, got.drop.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Nova as a flight: the moon she leaves, a sky with its two worlds, a road of light, the shell, the station, the wreck, the regatta and the count, all off the road; the rocket goes when you go, nothing is washed out; her road climbs, dives and leans, a page with no switch is on it, and so is ?nova=2; in the count the near number covers the far ones; ?nova=1 is her flat road, ?nova=0 builds her as she stood before that, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Nova', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['novaFlight', 'nvSky', 'nvStars', 'nvMoon', 'nvPad', 'nvWay1', 'nvWay6', 'nvGrid', 'nvShell', 'nvCollar', 'nvWheel', 'nvWreck', 'nvSails', 'nvHousing', 'nvCount', 'nvStar', 'nvFlares', 'nvChevrons', 'nvRocket', 'nvDust']) assert.ok((await node(n)).type, n + ' is on the course');
  // no switch on this page: it is on the road with height and lean
  const road = (await node('nvRoadTell')).position; assert.ok(road[0] < -40 && road[1] > 130 && road[2] > 0.3 && road[2] <= 0.361, `without a switch Nova is on her new road (from ${road[0]} to ${road[1]}, leaning ${road[2]})`); assert.ok((await node('nvStation')).position[1] > 100, 'and the Wheel hangs high on it');
  assert.equal((await node('nvIce')).instances, 26, 'a lump of ice for each of the 26 smashables, in one draw');
  assert.ok((await callRaw('scene_graph', { root: 'nova', depth: 0 })).isError, 'the slabs and their plain are put away');
  const course = async page => { const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000, page })).root; return (g.children || []).find(c => (c.children || []).some(k => k.name === 'road')); };
  const tg = await course(), stock = tg.children.filter(c => /Tube|Torus|Cone|Cylinder/.test(c.geometry || '') || c.type === 'Points' || c.type === 'Line');
  assert.equal(stock.length, 0, 'none of the stock dressing is left: ' + JSON.stringify(stock.slice(0, 3)));
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  // the rocket stands on its pad at the green light, and is up and gone past you a few seconds later
  const at = async () => (await node('nvRocket')).position; const p0 = await at(); json(await call('race_drive', { seconds: 4.5 })); const p1 = await at();
  assert.ok(p0 && p1 && p1[0] - p0[0] > 200 && p1[1] - p0[1] > 40, `the rocket goes when you go (${p0} to ${p1})`);
  for (const u of [0.02, 0.27, 0.42, 0.62, 0.72, 0.93]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.6 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Nova is not washed out at ${u}: ` + JSON.stringify(li)); }
  // looking up the run, the count is painted from the far end to the near one: hoop 1 first, hoop 10 last, so the near number covers the far ones
  json(await call('race_warp', { to: 0.93 })); json(await call('race_drive', { seconds: 0.3 })); json(await call('race_light', {})); json(await call('race_drive', { seconds: 0.1 }));
  const ord = (await node('nvOrder')).position; assert.ok(ord[0] === 1 && ord[1] === 10, `the count is drawn far to near (hoop ${ord[0]} first, hoop ${ord[1]} last)`);
  assert.equal(json(await call('race_fx', {})).lux.light.mist, 0, 'there is no mist in space');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors on the flight');
  // ?nova=1: her flat road, dressed the same; ?nova=2: the link the preview had, the road she has now; ?nova=0: Nova exactly as she stood before; each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    for (const [q, high] of [['nova=1', false], ['nova=2', true]]) {
      const p1 = await b.newPage({ viewport: { width: 640, height: 400 } }); await p1.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${q}`, { waitUntil: 'load', timeout: 180000 });
      let pg = null; for (let k = 0; k < 120 && !pg; k++){ pg = json(await call('scene_pages')).pages.find(v => v.url.includes(q)); if (!pg) await new Promise(r => setTimeout(r, 1000)); }
      assert.ok(pg, `the ?${q} page connects`); json(await call('race_setup', { course: 'Nova', character: 'king', seed: 3, page: pg.page })); json(await call('race_start', { page: pg.page }));
      for (const n of ['nvWay1', 'nvStation', 'nvWreck', 'nvCount']) assert.ok((await node(n, pg.page)).type, `?${q} keeps ` + n);
      const y = (await node('nvStation', pg.page)).position[1]; assert.ok(high ? y > 100 : y < 40, `?${q} is on ${high ? 'the new road' : 'the flat one'} (the Wheel at ${y})`);
      assert.equal(!!(await callRaw('scene_graph', { root: 'nvRoadTell', depth: 0, page: pg.page })).isError, !high, `?${q}: ${high ? 'the road that climbs' : 'nothing of the road that climbs'}`); await p1.close(); }
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&nova=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /nova=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?nova=0 page connects');
    json(await call('race_setup', { course: 'Nova', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    assert.ok((await callRaw('scene_graph', { root: 'novaFlight', depth: 0, page: off.page })).isError, '?nova=0 has no flight');
    assert.ok((await node('nova', off.page)).type, '?nova=0 keeps her plain, her slabs and her star');
    const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist > 0.3 && l.aer === 0.6, '?nova=0 keeps her air as it stands: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /nova=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['novaFlight', 'nvSky']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Clara: ' + n);
});

await check('Tessa, the city of tesserae: a tiled city, a sky and a sea of tiles, the whale over the road, all off the lane; eight hours of light in a lap, none washed out; the last lap turns its night side; the smashables, pads and ramps stand where they stood; ?tessa=0 builds her as she stands, and none of it is on Pixie', async () => {
  json(await call('race_setup', { course: 'Tessa', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['tessaCity', 'teSky', 'teSea', 'teWhale']) assert.ok((await node(n)).type, n + ' is on the course');
  assert.equal((await node('teStacks')).instances, 26, 'a stack of loose tiles for each of the 26 smashables, in one draw');
  const course = async page => { const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000, page })).root; return (g.children || []).find(c => (c.children || []).some(k => k.name === 'road')); };
  const city = (await course()).children.filter(c => /^teCity_/.test(c.name || '')); assert.ok(city.length >= 8 && city.length <= 28, 'the city is a handful of merged meshes: ' + city.length);
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); }, mine = await laid();
  // the hours: each place has its own light, and none of them is washed out
  const seen = new Set(), laps = 4;
  for (const u of [0.03, 0.13, 0.24, 0.35, 0.46, 0.60, 0.77, 0.92]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Tessa is not washed out at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; assert.ok(!l.mist && !l.aer, 'no veil over the colour at ' + u); seen.add(String(l.litCol)); }
  assert.ok(seen.size >= 7, 'the light on the racers changes round the lap: ' + [...seen]);
  // the last lap: gold on midnight
  json(await call('race_warp', { to: laps - 1 + 0.13 })); json(await call('race_drive', { seconds: 0.5 }));
  { const l = json(await call('race_fx', {})).lux.light; assert.ok(!seen.has(String(l.litCol)), 'the last lap has its night side out, and its own light: ' + l.litCol); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the city');
  // ?tessa=0: Tessa exactly as she stands, on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&tessa=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /tessa=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?tessa=0 page connects');
    json(await call('race_setup', { course: 'Tessa', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    for (const n of ['tessaCity', 'teSky', 'teSea']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError, '?tessa=0 has none of it: ' + n);
    assert.equal(await laid(off.page), mine, 'the smashables, the pads, the ramps and the hazards stand in the same places either way');
    const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist > 0.2 && l.aer > 0.2, '?tessa=0 keeps her air as it stands: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /tessa=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Pixie', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['tessaCity', 'teSky', 'teSea']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Pixie: ' + n);
});

await check('Eve as the only way in: the iron gate, the sky with the tree in its moon, the serpent\'s arches and coils and her head, the pool, the tree with the fruit in it, all clear of the road; eight parts, each its own light, none washed out; the garden has light of its own; the serpent waits at the end of her coils, rises, and comes up again in the pool; there is mist between things; she climbs through her coils, up on the left, over, down on the right, and slows as her head rises; her neck folds up with her mouth shut before she strikes, and her tongue is out for a third of a second at a time; ?eve=4 is the climb with the head before it, ?eve=3 the garden before she climbed, ?eve=2 without the mist, ?eve=1 the garden before she moved, ?eve=0 builds her as she stands, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['eveGarden', 'evSky', 'evGate', 'evName', 'evTail', 'evEdge', 'evArbour', 'evLog', 'evArch0', 'evArch8', 'evCoils', 'evCoils4', 'evNeck', 'evHeadWay', 'evPool', 'evBank', 'evRoots', 'evDoor', 'evGold', 'evTree', 'evHollow', 'evTreeFruit', 'evHeadTree', 'evHeadWaySkin', 'evHeadWayInk', 'evMedusas', 'evMist', 'evHeaps', 'evClimb', 'evMark', 'evCoil', 'evStalk', 'evMoths', 'evFlies', 'evPetals']) assert.ok((await node(n)).type, n + ' is in the garden');
  for (const n of ['ev_bells', 'ev_frond', 'ev_trumpet', 'ev_toad', 'ev_lily', 'ev_rose', 'ev_lotus', 'ev_fruit', 'ev_creep', 'ev_seed']) assert.ok((await node(n)).instances > 1, n + ' grows there');
  const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000 })).root, tg = (g.children || []).find(c => (c.children || []).some(k => k.name === 'road'));
  const stock = tg.children.filter(c => /Tube|Torus/.test(c.geometry || '') || c.type === 'Points' || c.type === 'Line');
  assert.equal(stock.length, 0, 'the old garden is put away: ' + JSON.stringify(stock.slice(0, 3)));
  const au = json(await call('race_audit', { top: 200 })), mine = au.onRoad.filter(o => /^ev/.test(o.name));
  assert.equal(mine.length, 0, 'nothing of it stands in the lane: ' + JSON.stringify(mine.slice(0, 3)));
  // the eight parts: the light on the racers and the air are each part's own, and none of them is a haze
  const seen = new Set();
  for (const u of [0.03, 0.15, 0.27, 0.40, 0.53, 0.62, 0.74, 0.88]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.4 }));
    const li = json(await call('race_light', {})), l = json(await call('race_fx', {})).lux.light; seen.add(l.warpCol + '/' + l.litCol);
    assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Eve is not washed out at ${u}: ` + JSON.stringify(li)); }
  assert.equal(seen.size, 8, 'eight parts, eight lights: ' + [...seen].join(' '));
  // she waits low at the end of her coils; rises as you come; is over the road, high, as you go under; and comes up again out of the pool ahead
  const her = async to => { json(await call('race_warp', { to })); json(await call('race_drive', { seconds: 0.1 })); return (await node('evHeadWay')).position; };
  const wait = await her(0.678), up = await her(0.6885), over = await her(0.6955), pool = await her(0.7055);
  assert.ok(up[1] - wait[1] > 15 && over[1] - up[1] > 15, `she waits, rises, and lifts over you (${wait} | ${up} | ${over})`);
  assert.ok(pool[1] > 25 && Math.hypot(pool[0] - over[0], pool[2] - over[2]) > 300, `she comes up again in the pool (${pool})`);
  // she climbs: a bar of her record takes her about half a turn; a mark on her goes round from the left over the top to the right, as you see it; and she slows as her head rises
  const at = async n => (await node(n)).position, bar = 240 / 176;
  json(await call('race_warp', { to: 0.635, you: 'back' })); json(await call('race_drive', { seconds: 0.3 })); const c0 = await at('evClimb'); json(await call('race_drive', { seconds: bar })); const c1 = await at('evClimb');
  assert.ok(c1[0] - c0[0] > 150 && c1[0] - c0[0] < 230, `she slides about 188 in a bar (${(c1[0] - c0[0]).toFixed(0)})`);
  json(await call('race_warp', { to: 0.64, you: 'back' })); json(await call('race_drive', { seconds: 0.1 })); let turned = 0, m0 = await at('evMark');
  for (let k = 0; k < 4; k++) { json(await call('race_drive', { seconds: 0.15 })); const m1 = await at('evMark'); if (m1[2] > m0[2]) { assert.ok(m0[0] * m1[1] - m0[1] * m1[0] < 0, `up on the left, over, down on the right (${m0} | ${m1})`); turned += m1[2] - m0[2]; } m0 = m1; }
  assert.ok(turned > 0.7 && turned < 2.6, 'a mark on her goes round the right way: ' + turned.toFixed(2));
  json(await call('race_warp', { to: 0.683, you: 'back' })); json(await call('race_drive', { seconds: 0.5 })); const d0 = await at('evClimb'); json(await call('race_drive', { seconds: 0.5 })); const d1 = await at('evClimb');
  assert.ok(d1[1] > 0.95 && d1[0] - d0[0] < 45, `she has arrived: slid ${(d1[0] - d0[0]).toFixed(0)} in half a second`);
  // her head: she gathers her neck with her mouth shut, and only then strikes; and her tongue comes and goes, never out for long
  json(await call('race_warp', { to: 0.6785, you: 'front' })); json(await call('race_drive', { seconds: 1.0 })); let gathered = -1, struck = -1, tasted = 0;
  for (let k = 0; k < 30 && struck < 0; k++) { json(await call('race_drive', { seconds: 0.05 })); const [g, o, t] = await at('evViper'); tasted = Math.max(tasted, t); assert.ok(!(o > 0.9 && t > 0.05), `her tongue is in when she strikes (${t})`); if (g > 0.85 && o < 0.1) gathered = k; if (o > 0.9) struck = k; assert.ok(!(g > 0.85 && o > 0.5), `gathered and open at once (${g} ${o})`); }
  assert.ok(gathered >= 0 && struck > gathered && struck - gathered < 8, `drawn back at ${gathered}, struck at ${struck}, twentieths of a second`); assert.ok(tasted > 0.5, `her tongue is out once as she turns on you (${tasted})`);
  json(await call('race_warp', { to: 0.7005, you: 'front' })); json(await call('race_drive', { seconds: 0.8 })); let out = 0, most = 0, any = false;
  for (let k = 0; k < 44; k++) { json(await call('race_drive', { seconds: 0.05 })); const t = (await at('evViper'))[2]; out = t > 0.02 ? out + 1 : 0; most = Math.max(most, out); any = any || t > 0.5; }
  assert.ok(any && most <= 9, `her tongue flicks (longest out: ${most} twentieths of a second)`);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the garden');
  // ?eve=4: the climb with the head before it, ?eve=2: the garden before the mist, ?eve=1: before she moved, and ?eve=0: Eve exactly as she stood, each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const p4 = await b.newPage({ viewport: { width: 640, height: 400 } }); await p4.goto(`http://localhost:${port0}/index.html?mcp=${port0}&eve=4`, { waitUntil: 'load', timeout: 180000 });
    let climb = null; for (let k = 0; k < 120 && !climb; k++){ climb = json(await call('scene_pages')).pages.find(q => /eve=4/.test(q.url)); if (!climb) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(climb, 'the ?eve=4 page connects');
    json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3, page: climb.page })); json(await call('race_start', { page: climb.page }));
    for (const n of ['evMist', 'evHeadWaySkin', 'evHeaps', 'evClimb']) assert.ok((await node(n, climb.page)).type, '?eve=4 keeps ' + n);
    assert.ok((await callRaw('scene_graph', { root: 'evViper', depth: 0, page: climb.page })).isError, '?eve=4 has the head before it');
    await p4.close();
    const p3 = await b.newPage({ viewport: { width: 640, height: 400 } }); await p3.goto(`http://localhost:${port0}/index.html?mcp=${port0}&eve=3`, { waitUntil: 'load', timeout: 180000 });
    let still = null; for (let k = 0; k < 120 && !still; k++){ still = json(await call('scene_pages')).pages.find(q => /eve=3/.test(q.url)); if (!still) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(still, 'the ?eve=3 page connects');
    json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3, page: still.page })); json(await call('race_start', { page: still.page }));
    for (const n of ['evMist', 'evHeadWaySkin', 'evCoils4']) assert.ok((await node(n, still.page)).type, '?eve=3 keeps ' + n);
    for (const n of ['evHeaps', 'evClimb', 'evViper']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: still.page })).isError, '?eve=3 is before she climbed: ' + n);
    await p3.close();
    const p2 = await b.newPage({ viewport: { width: 640, height: 400 } }); await p2.goto(`http://localhost:${port0}/index.html?mcp=${port0}&eve=2`, { waitUntil: 'load', timeout: 180000 });
    let dry = null; for (let k = 0; k < 120 && !dry; k++){ dry = json(await call('scene_pages')).pages.find(q => /eve=2/.test(q.url)); if (!dry) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(dry, 'the ?eve=2 page connects');
    json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3, page: dry.page })); json(await call('race_start', { page: dry.page }));
    for (const n of ['evMedusas', 'evHeadWaySkin', 'evCoils4', 'ev_creep', 'ev_moss']) assert.ok((await node(n, dry.page)).type, '?eve=2 keeps ' + n);
    assert.ok((await callRaw('scene_graph', { root: 'evMist', depth: 0, page: dry.page })).isError, '?eve=2 has no mist of the last pass');
    await p2.close();
    const p1 = await b.newPage({ viewport: { width: 640, height: 400 } }); await p1.goto(`http://localhost:${port0}/index.html?mcp=${port0}&eve=1`, { waitUntil: 'load', timeout: 180000 });
    let was = null; for (let k = 0; k < 120 && !was; k++){ was = json(await call('scene_pages')).pages.find(q => /eve=1/.test(q.url)); if (!was) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(was, 'the ?eve=1 page connects');
    json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3, page: was.page })); json(await call('race_start', { page: was.page }));
    for (const n of ['eveGarden', 'evCoils', 'evHeadWay', 'evDoor']) assert.ok((await node(n, was.page)).type, '?eve=1 keeps ' + n);
    for (const n of ['evMedusas', 'evHeadWaySkin', 'ev_creep']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: was.page })).isError, '?eve=1 has none of the second pass: ' + n);
    await p1.close();
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&eve=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /eve=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?eve=0 page connects');
    json(await call('race_setup', { course: 'Eve', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    assert.ok((await callRaw('scene_graph', { root: 'eveGarden', depth: 0, page: off.page })).isError, '?eve=0 has none of it');
    const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist > 0.7 && l.persist > 0.5, '?eve=0 keeps her night mist as it stands: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /eve=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['eveGarden', 'evSky']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Clara: ' + n);
});

await check('Aurora, the dawn sewn: the hoop, the lights, the loom and its shuttles, the needle, the reels, the lake, all off the lane; eight hours of light in a lap, none washed out; night is drawn back over every lap but the last, which stays in full day; the smashables, pads and ramps stand where they stood; ?aurora=0 builds her as she stands, and none of it is on Felicia', async () => {
  json(await call('race_setup', { course: 'Aurora', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['auroraSewn', 'auSky', 'auSun', 'auClouds', 'auRibbons', 'auLake', 'auNeedle', 'auShuttle', 'auReel']) assert.ok((await node(n)).type, n + ' is on the course');
  assert.equal((await node('auWool')).instances, 26, 'a ball of wool for each of the 26 smashables, in one draw');
  const course = async page => { const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000, page })).root; return (g.children || []).find(c => (c.children || []).some(k => k.name === 'road')); };
  const kids = (await course()).children.map(c => c.name || ''), sewn = kids.filter(n => /^auSewn_/.test(n)).length, land = kids.filter(n => /^auLand_/.test(n)).length;
  assert.ok(sewn >= 8 && sewn <= 28 && land >= 12 && land <= 40, `the country is a handful of merged meshes (${sewn}), the valley cut in tiles (${land})`);
  assert.equal(kids.filter(n => n === 'auReel').length, 3, 'three reels'); assert.equal(kids.filter(n => n === 'auShuttle').length, 2, 'two shuttles');
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); }, mine = await laid();
  // the hours: each place has its own light, and none of them is washed out
  const seen = new Set(), laps = 4, luma = {};
  for (const u of [0.07, 0.20, 0.30, 0.42, 0.57, 0.68, 0.80, 0.95]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 }));
    const li = json(await call('race_light', {})); luma[u] = li.pictureLuma; assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Aurora is not washed out at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; assert.ok(!l.mist && !l.aer, 'no veil over the colour at ' + u); seen.add(String(l.litCol)); }
  assert.ok(seen.size >= 7, 'the light on the racers changes round the lap: ' + [...seen]);
  // the third lap begins in the dark again; the last one does not
  const at = async to => { json(await call('race_warp', { to })); json(await call('race_drive', { seconds: 0.5 })); return [json(await call('race_light', {})).pictureLuma, String(json(await call('race_fx', {})).lux.light.litCol)]; };
  const night = await at(laps - 2 + 0.07), day = await at(laps - 1 + 0.07);
  assert.notEqual(day[1], night[1], 'the last lap has another light than the night of the lap before it');
  assert.ok(day[0] > night[0] + 0.04, `...and the same stretch of road is brighter by day (${night[0]} -> ${day[0]})`);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the valley');
  // ?aurora=0: Aurora exactly as she stands, on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&aurora=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /aurora=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?aurora=0 page connects');
    json(await call('race_setup', { course: 'Aurora', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    for (const n of ['auroraSewn', 'auSky', 'auLake']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError, '?aurora=0 has none of it: ' + n);
    assert.equal(await laid(off.page), mine, 'the smashables, the pads, the ramps and the hazards stand in the same places either way');
    const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist > 0.4 && l.aer > 0.3, '?aurora=0 keeps her air as it stands: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /aurora=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Felicia', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['auroraSewn', 'auSky', 'auLake']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Felicia: ' + n);
});

await check('Penelope, the long clock: six timekeepers over six enamelled wedges, a floor and a sky that go from midnight to noon, the egg in front of its sunburst from any distance, none of it washed out; the walls you see are the walls you hit; ?penelope=0 builds her as she stands with the same maze to a hair, and none of it is on Ariadne', async () => {
  json(await call('race_setup', { course: 'Penelope', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root, NEW = ['pnSky', 'pnDial', 'pnCase', 'pnGates', 'pnColumns', 'pnSubdials', 'pnBurst', 'pnHour-hourglass', 'pnHour-moon', 'pnHour-candle', 'pnHour-bell', 'pnHour-metronome', 'pnHour-cuckoo'];
  for (const n of NEW) assert.ok((await node(n)).type, n + ' is on the course');
  json(await call('race_drive', { seconds: 2, autopilot: false, keys: ['arrowup'] }));
  { const l = json(await call('race_fx', {})).lux.light; assert.ok(!(l.mist > 0.02) && !(l.aer > 0.02), 'no veil over the enamel: ' + JSON.stringify(l)); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors on the dial');
  // two pages of our own, one after the other, ?penelope=0 and hers: the same mazes, and what is only hers
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-features=LocalNetworkAccessChecks'] });
  try {
    const open = async q => { const tag = 'pnTest=' + (q ? 'off' : 'on'), pp = await b.newPage({ viewport: { width: 300, height: 560 } });
      // (these two pages answer in the game's own scope: a line put in on the way to them, never in the game; a page handed over like that may not call localhost unless this browser is told it may)
      await pp.route(u => /\/index\.html/.test(u.pathname), async rt => { const t = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), anc = "if(new URLSearchParams(location.search).has('mcp')) import("; assert.ok(t.includes(anc)); await rt.fulfill({ status: 200, contentType: 'text/html', body: t.replace(anc, 'window.__ev=s=>eval(s);\n' + anc) }); });
      await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${tag}${q}`, { waitUntil: 'load', timeout: 180000 });
      let r = null; for (let k = 0; k < 120 && !r; k++){ r = json(await call('scene_pages')).pages.find(v => v.url.includes(tag)); if (!r) await new Promise(s => setTimeout(s, 1000)); } assert.ok(r, 'the page connects: ' + tag); return { pp, ev: s => pp.evaluate(q => window.__ev(q), s), page: r.page }; };
    const race = async (o, no) => { await o.ev(`mzNextBy.Penelope={no:${no},mode:'six'}; mzSeedNext=null; 0`); json(await call('race_setup', { course: 'Penelope', character: 'king', seed: 3, page: o.page })); json(await call('race_start', { page: o.page }));
      return o.ev(`JSON.stringify([MAZE.no,MAZE.baseSeed,MAZE.attempt,MAZE.walls.map(w=>[w.t,w.cx,w.cz,w.R,w.a0,w.a1,w.x0,w.z0,w.x1,w.z1,w.hw,w.f0,w.f1,w.fl]),MAZE.gates.map(q=>[q.k,q.th,q.r,q.hg]),MAZE.turns.map(t=>[t.x,t.z,t.a0,t.a1]),MAZE.marks,MAZE.pads,MAZE.boxes,MAZE.padMesh.count,racers.map(r=>[r.x,r.z,r.head]),items.map(i=>[i.base.x,i.base.y,i.base.z])])`); };
    const off = await open('&penelope=0'), mazes = [12, 4821], stood = []; for (const no of mazes) stood.push(await race(off, no));
    for (const n of NEW) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError, '?penelope=0 has none of it: ' + n);
    { const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist > 0.2 && l.aer > 0.2, '?penelope=0 keeps her sea air: ' + JSON.stringify(l)); }
    await off.pp.close(); const on = await open(''); for (const k of [0, 1]) assert.equal(await race(on, mazes[k]), stood[k], 'maze #' + mazes[k] + ': the walls, gates, turns, bars, pads, boxes and the grid are the same either way');
    // what you see is what you hit: every point of the wall meshes is on its wall (never past its face by more than a hair), and exactly as high
    const w = JSON.parse(await on.ev(`(()=>{ let far=-9, high=-9, n=0; trackGroup.traverse(o=>{ if(o.name!=='pnWall') return; const p=o.geometry.attributes.position; for(let i=0;i<p.count;i+=7){ const x=p.getX(i), z=p.getZ(i), d=mzNear(MAZE,x,z); if(d>far) far=d; const h=p.getY(i)-mzFloorY(Math.hypot(x,z)); if(h>high) high=h; n++; } }); return JSON.stringify({far,high,n,H:MAZE.C.H,cols:MAZE.pn.keep.map(o=>mzNear(MAZE,o.g.position.x,o.g.position.z))}); })()`));
    assert.ok(w.n > 5000 && w.far < 0.12 && w.high < w.H + 0.3, 'the walls you see stand where the walls you hit do: ' + JSON.stringify(w)); assert.ok(w.cols.length === 6 && w.cols.every(d => d < -1.4), 'the six columns stand inside walls, not in a lane: ' + JSON.stringify(w.cols));
    // the hours: set down in each, the sky over you is another, and none of them is washed out
    const seen = new Set(), sun = []; for (const rho of [1040, 800, 600, 400, 230, 90]) {
      sun.push(+(await on.ev(`(()=>{ const r=racers.find(q=>q.you), a=MAZE.antes[0].th; r.x=Math.cos(a)*${rho}; r.z=Math.sin(a)*${rho}; r.head=Math.atan2(-r.x,-r.z); r.spd=0; r.y=mzFloorAt(r.x,r.z)+HOVER_H; r._mz=null; camera.position.set(r.x-Math.sin(r.head)*38,r.y+20,r.z-Math.cos(r.head)*38); MAZE.pn.lit=false; return 0; })()`)));
      json(await call('race_drive', { seconds: 0.2, autopilot: false, keys: [], page: on.page })); const li = json(await call('race_light', { page: on.page })); assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `not washed out at ${rho}: ` + JSON.stringify(li));
      const q = JSON.parse(await on.ev(`JSON.stringify([MAZE.pn.U.uZen.value.getHexString(),(()=>{ const c=camera.position, a=TRACK_PULSE.egg.position.clone().sub(c), b=MAZE.pn.burst.position.clone().sub(c); return [a.angleTo(b), b.length()-a.length(), MAZE.pn.burst.visible?MAZE.pn.burst.scale.x:0]; })()])`)); seen.add(q[0]); sun[sun.length - 1] = q[1]; }
    assert.equal(seen.size, 6, 'six places from the gate to the egg, six skies: ' + [...seen]); assert.ok(sun.every(v => v[0] < 0.002 && v[1] > 18), 'the sunburst is centred on the egg as the lens sees it, and behind it, at every distance: ' + JSON.stringify(sun)); assert.ok(sun[0][2] > 1 && sun[5][2] < 0.5, 'and it is drawn in at the last ring: ' + JSON.stringify(sun.map(v => v[2])));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /pnTest=/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Ariadne', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of NEW) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Ariadne: ' + n);
});

await check('Penelope, every maze can be raced: three numbers whose maze has a wall shorter than half a unit (40, 99, 146) build and put the field on the grid', async () => {
  // a page of our own, that answers in the game's own scope: the maze's number is set as the menu sets it
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port, tag = 'penTest=on';
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-features=LocalNetworkAccessChecks'] });
  try {
    const pp = await b.newPage({ viewport: { width: 200, height: 356 } });
    await pp.route(u => /\/index\.html/.test(u.pathname), async rt => { const t = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), anc = "if(new URLSearchParams(location.search).has('mcp')) import("; assert.ok(t.includes(anc)); await rt.fulfill({ status: 200, contentType: 'text/html', body: t.replace(anc, 'window.__ev=s=>eval(s);\n' + anc) }); });
    await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${tag}`, { waitUntil: 'load', timeout: 180000 });
    let r = null; for (let k = 0; k < 120 && !r; k++){ r = json(await call('scene_pages')).pages.find(v => v.url.includes(tag)); if (!r) await new Promise(q => setTimeout(q, 1000)); } assert.ok(r, 'the page connects');
    for (const no of [40, 99, 146]) {
      await pp.evaluate(n => window.__ev(`mzNextBy.Penelope={no:${n},mode:'six'}; mzSeedNext=null; 0`), no);
      json(await call('race_setup', { course: 'Penelope', character: 'king', seed: 3, page: r.page })); json(await call('race_start', { page: r.page }));
      assert.deepEqual(await pp.evaluate(() => window.__ev('[MAZE.no,racers.length,state]')), [no, 6, 'race'], 'maze ' + no + ' is raced');
    }
  } finally { await b.close(); }
});
await check('Ariadne, the membrane: her walls, their mantle, the lanterns, the thread and the egg are there, every shader compiles; the labyrinth is ?ariadne=0\'s to a hair, and so is a race by keys; the mantle is only drawn; as light as she was from the rim to the egg, and never washed out; the egg is reached and her winner has a scene; none of it is on Penelope', async () => {
  // two pages of our own, ?ariadne=0 and hers, that answer in the game's own scope (see Penelope's check, above)
  const NEW = ['ariWalls', 'ariMantle', 'ariFloor', 'ariSky', 'ariLanterns', 'ariEgg', 'ariThread'], { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-features=LocalNetworkAccessChecks'] });
  try {
    const open = async q => { const tag = 'ariTest=' + (q ? 'off' : 'on'), pp = await b.newPage({ viewport: { width: 200, height: 356 } });
      await pp.route(u => /\/index\.html/.test(u.pathname), async rt => { const t = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), anc = "if(new URLSearchParams(location.search).has('mcp')) import("; assert.ok(t.includes(anc)); await rt.fulfill({ status: 200, contentType: 'text/html', body: t.replace(anc, 'window.__ev=s=>eval(s);\n' + anc) }); });
      await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${tag}${q}`, { waitUntil: 'load', timeout: 180000 });
      let r = null; for (let k = 0; k < 120 && !r; k++){ r = json(await call('scene_pages')).pages.find(v => v.url.includes(tag)); if (!r) await new Promise(s => setTimeout(s, 1000)); } assert.ok(r, 'the page connects: ' + tag); return { pp, ev: s => pp.evaluate(q => window.__ev(q), s), page: r.page }; };
    const go = (o, a) => call('race_drive', { autopilot: false, page: o.page, ...a }).then(json), start = async (o, no) => { await o.ev(`mzNextBy.Ariadne={no:${no},mode:'one'}; mzSeedNext=null; 0`); json(await call('race_setup', { course: 'Ariadne', character: 'king', seed: 3, page: o.page })); json(await call('race_start', { page: o.page })); };
    // the labyrinth itself: every wall as it is hit, the gates, turns, bars, pads and boxes, the shortest way through, the grid
    const plan = `(M=>[M.no,M.L,M.Rstart,M.walls.map(w=>[w.t,w.cx,w.cz,w.R,w.a0,w.a1,w.x0,w.z0,w.x1,w.z1,w.hw,w.f0,w.f1,w.fl]),M.gates.map(q=>[q.k,q.th,q.r,q.hg]),M.turns.map(t=>[t.x,t.z,t.a0,t.a1]),M.marks,M.pads,M.boxes,M.route])`,
      maze = o => o.ev(`JSON.stringify([${plan}(MAZE),SAMP.map(s=>[s.p.x,s.p.y,s.p.z]),racers.map(r=>[r.x,r.z,r.head]),items.map(i=>[i.base.x,i.base.y,i.base.z])])`);
    const field = o => o.ev(`JSON.stringify([raceTime,racers.map(r=>[r.x,r.y,r.z,r.head,r.spd,r.prog,r.place])])`);
    // set down on the shortest way (u: 0 the gate, 1 the egg), looking along it, the lens where the chase puts it, the others out of the picture
    const put = (o, js) => o.ev(`(()=>{ const r=racers.find(q=>q.you), at=(x,z,h)=>{ r.x=x; r.z=z; r.head=h; r.spd=0; r.surfY=mzFloorAt(x,z); r.y=r.surfY+HOVER_H; r.spinT=0; r.boostT=0; r._mz=null; r._camSnap=true; camera.position.set(x-Math.sin(h)*38,r.y+20,z-Math.cos(h)*38); }; ${js} })()`);
    // race_light weighs the whole picture, and the walls are a small part of it: so their own pixels too (found by drawing them flat), over a whole heartbeat
    const walls = o => o.ev(`(()=>{ const W=200, H=356, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d',{willReadFrequently:true}), grab=()=>{ g.drawImage(renderer.domElement,0,0,W,H); return g.getImageData(0,0,W,H).data; }, wl=trackGroup.children.filter(m=>m.isMesh&&m.geometry.attributes.aUH), own=wl.map(m=>m.material), flat=new THREE.MeshBasicMaterial({color:0x00ff00,fog:false,side:THREE.DoubleSide});
      wl.forEach(m=>m.material=flat); renderer.setRenderTarget(null); renderer.render(scene,camera); const k=grab(); wl.forEach((m,i)=>m.material=own[i]); flat.dispose(); let s=0, n=0; for(let j=0;j<5;j++){ mzTick(MAZE,1000+j*0.32,0.016); LUX.flash=0; luxRender(); luxRender(); const a=grab(); for(let i=0;i<a.length;i+=4) if(k[i+1]>200&&k[i]<60&&k[i+2]<60){ s+=0.3*a[i]+0.59*a[i+1]+0.11*a[i+2]; n++; } } return JSON.stringify([n/5|0,+(s/n).toFixed(1)]); })()`).then(JSON.parse);
    const run = async o => { const v = {}; await start(o, 12); v.a = await maze(o); v.b = await o.ev(`JSON.stringify(${plan}(mzGet(4821,'one')))`);      // (the second as it is planned, which is what a racer hits; it is not raced)
      for (const [s, keys] of [[3, ['arrowup']], [1.2, ['arrowup', 'arrowleft']], [2, ['arrowup']], [1.2, ['arrowup', 'arrowright']], [2, ['arrowup']]]) await go(o, { seconds: s, keys }); v.race = await field(o);
      v.names = {}; for (const n of NEW) v.names[n] = !(await callRaw('scene_graph', { root: n, depth: 0, page: o.page })).isError;
      // into a wall, square on, where the mantle would stand highest: the longest ring wall that has no gate or turn by its middle
      v.hit = JSON.parse(await put(o, `const c=MAZE.walls.filter(w=>w.t===0&&!w.cx&&!w.cz&&w.a1-w.a0<6.2).flatMap(w=>[0.3,0.4,0.5,0.6,0.7].map(k=>{ const a=w.a0+(w.a1-w.a0)*k, x=w.R*Math.cos(a), z=w.R*Math.sin(a); return {x,z,a,R:w.R,far:Math.min(...MAZE.gates.map(q=>Math.hypot(x-q.r*Math.cos(q.th),z-q.r*Math.sin(q.th))),...MAZE.turns.map(t=>Math.hypot(x-t.x,z-t.z)))}; })).sort((p,q)=>q.far-p.far)[0]; at((c.R-16)*Math.cos(c.a),(c.R-16)*Math.sin(c.a),Math.atan2(Math.cos(c.a),Math.sin(c.a))); let top=0; trackGroup.traverse(m=>{ if(m.name!=='ariMantle') return; const p=m.geometry.attributes.position, h=m.geometry.attributes.aM; for(let i=0;i<p.count;i++) if(Math.hypot(p.getX(i)-c.x,p.getZ(i)-c.z)<8) top=Math.max(top,h.getX(i)); }); return JSON.stringify({R:c.R,far:c.far,top});`));
      await go(o, { seconds: 1.5, keys: ['arrowup'] }); v.stop = JSON.parse(await o.ev(`JSON.stringify((r=>[r.x,r.z,Math.hypot(r.x,r.z),mzNear(MAZE,r.x,r.z)])(racers.find(q=>q.you)))`));
      // the light at the rim, in the middle and by the egg
      v.light = []; for (const u of [0.06, 0.55, 0.96]) { await put(o, `const i=Math.round(${u}*(SAMP.length-1)), A=SAMP[i]; for(const q of racers) if(!q.you){ q.x=0; q.z=4000; } at(A.p.x,A.p.z,Math.atan2(A.t.x,A.t.z)); return 0;`); await go(o, { seconds: 0.4, keys: [] }); const l = json(await call('race_light', { page: o.page })); v.light.push({ luma: l.pictureLuma, glow: l.glowMean, over: l.overBright, walls: await walls(o) }); }
      v.bad = await o.ev(`(()=>{ renderer.compile(scene,camera); return JSON.stringify(renderer.info.programs.filter(p=>p.diagnostics&&!p.diagnostics.runnable).map(p=>p.name)); })()`); v.errors = json(await call('page_logs', { level: 'error', page: o.page })).entries.map(e => e.text || e.message || JSON.stringify(e));
      return v; };
    const off = await open('&ariadne=0'), was = await run(off); await off.pp.close(); const on = await open(''), now = await run(on);
    for (const n of NEW) { assert.ok(now.names[n], n + ' is on the course'); assert.ok(!was.names[n], '?ariadne=0 has none of it: ' + n); }
    assert.deepEqual([now.errors, now.bad], [[], '[]'], 'no page errors, and every shader compiles');
    assert.equal(now.a, was.a, 'maze #12: the walls, gates, turns, pads, boxes, the shortest way and the grid are the same either way'); assert.equal(now.b, was.b, 'and maze #4821'); assert.notEqual(now.a, now.b, '(two mazes, not one)');
    assert.equal(now.race, was.race, 'a race by keys on the same seed ends the same, to the digit');
    assert.ok(now.hit.top > 2 && was.hit.top === 0, 'the mantle stands where he runs into the wall: ' + JSON.stringify([now.hit, was.hit])); assert.deepEqual(now.stop, was.stop, 'and it is only drawn: he is stopped where he was'); assert.ok(now.stop[2] < now.hit.R && now.stop[3] < 9, 'at the wall, on his own side of it: ' + JSON.stringify(now.stop));
    now.light.forEach((l, k) => { const at = ['at the rim', 'in the middle', 'by the egg'][k], s = JSON.stringify([l, was.light[k]]); assert.ok(l.glow < 0.12 && l.over < 0.3, `not washed out ${at}: ` + s); assert.ok(l.luma >= was.light[k].luma * 0.9, `not darker than she was ${at}: ` + s); assert.ok(l.walls[0] > 300 && l.walls[1] >= was.light[k].walls[1] * 0.9, `nor are her walls ${at} (how many pixels, how bright): ` + s); });
    // home: set down in the egg's chamber, he reaches her, and the winner has his scene
    await put(on, `at(Math.cos(1)*90,Math.sin(1)*90,Math.atan2(-Math.cos(1),-Math.sin(1))); return 0;`); const d = await go(on, { seconds: 12, untilFinish: true, keys: ['arrowup'] }); assert.ok(d.ended === 'finished' && d.you.finished && d.you.place === 1, 'he reaches the egg, first: ' + JSON.stringify([d.ended, d.you.place]));
    const scene = []; for (let k = 0; k < 5; k++) { await go(on, { seconds: 0.4, keys: [] }).catch(() => null); scene.push(JSON.parse(await on.ev(`JSON.stringify([eggAnim>0,+TRACK_PULSE.egg.scale.x.toFixed(3),state])`))); }
    assert.ok(scene.some(v => v[0]) && Math.max(...scene.map(v => v[1])) > 1.12, 'the egg blooms for the winner: ' + JSON.stringify(scene)); assert.equal(json(await call('page_logs', { level: 'error', page: on.page })).entries.length, 0, 'no page errors to the end');
    // and Penelope, who shares the kit, carries none of it (on a maze number of our own choosing, as everything here)
    assert.equal(await on.ev(`mzSeedNext={no:12,mode:'six'}; buildTrack(TRACKS.findIndex(t=>t.name==='Penelope')); JSON.stringify([MAZE.no,!!MAZE.pn,!!MAZE.amb])`), '[12,true,false]');
    for (const n of NEW) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: on.page })).isError, 'none of it is on Penelope: ' + n); assert.ok(!(await callRaw('scene_graph', { root: 'pnDial', depth: 0, page: on.page })).isError, '(and it is Penelope)');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /ariTest=/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
});

await check('Perla and Felicity are themselves: the beadwork studio and the woven valley play, and nothing of the jewel box or the bazaar, which are at ?perla=1 and ?felicity=1 with the smashables, pads and ramps where theirs stand', async () => {
  const has = async (n, page) => !(await callRaw('scene_graph', { root: n, depth: 0, page })).isError, laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); };
  // (started twice on each page: the first time a page builds a course a few more numbers may be drawn, and the smashables fall elsewhere)
  const start = async (course, page) => { for (let k = 0; k < 2; k++) { json(await call('race_setup', { course, character: 'king', seed: 3, page })); json(await call('race_start', { page })); } };
  const C = { Perla: ['perlaJewel', 'pzSky', 'pzTable', 'pzDancer'], Felicity: ['felicityRug', 'fySky', 'fyJars', 'fyRoll'] }, stood = {};
  for (const [course, other] of Object.entries(C)) { await start(course); for (const q of other) assert.ok(!(await has(q)), `${course} is herself, without ${q}`); stood[course] = await laid();
    const l = json(await call('race_fx', {})).lux.light; if (course !== 'Felicity') assert.ok(l.mist > 0.2, course + ' keeps her own air: ' + JSON.stringify(l)); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&perla=1&felicity=1`, { waitUntil: 'load', timeout: 180000 });
    let on = null; for (let k = 0; k < 120 && !on; k++){ on = json(await call('scene_pages')).pages.find(q => /perla=1/.test(q.url)); if (!on) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(on, 'the page with the other two connects');
    for (const [course, other] of Object.entries(C)) { await start(course, on.page); for (const q of other) assert.ok(await has(q, on.page), `${course}'s other idea has ${q}`);
      assert.equal(await laid(on.page), stood[course], course + ': the smashables, the pads, the ramps and the hazards stand in the same places either way'); }
    assert.equal(json(await call('page_logs', { level: 'error', page: on.page })).entries.length, 0, 'no page errors on the other two');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /perla=1/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
});

await check('Felicity in real wool: the same striped road and red evening, woven, with her roofs, banner, pompoms and mesas made of what they say they are, and more of her own things where the road had nothing by it, all of it off the lane; none of it washed out; the lamps take over on the last lap; ?felicity=0 is Felicity as she stood and ?felicity=1 the great rug, the lap the same on all three, and none of it is on Felicia', async () => {
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root, has = async (n, page) => !(await callRaw('scene_graph', { root: n, depth: 0, page })).isError;
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); };
  // (started twice on each page: pictures she and her sisters share are made once a page, and take numbers off the course's stream)
  const start = async page => { for (let k = 0; k < 2; k++) { json(await call('race_setup', { course: 'Felicity', character: 'king', seed: 3, page })); json(await call('race_start', { page })); } };
  const mine = ['felicityWool', 'fwRoof', 'fwBanner', 'fwFringe', 'fwLand', 'fwSkein', 'fwBall', 'fwLant', 'fwSmash'];
  await start(); for (const n of mine) assert.ok((await node(n)).type, n + ' is in the valley');
  assert.ok(!(await has('felicityRug')), 'and nothing of the great rug'); assert.equal((await node('fwSmash')).instances, 78, 'the 26 smashables, three tufts of wool apiece, in one draw'); const stood = await laid();
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  for (const u of [0.03, 0.12, 0.29, 0.45, 0.56, 0.67, 0.78, 0.95]) { json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 })); const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12 && li.overBright < 0.35, `not washed out at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; assert.ok(l.heat > 0.5 && l.mist > 0.2, 'her own hot dusk at ' + u + ': ' + JSON.stringify(l)); }
  const at = async to => { json(await call('race_warp', { to })); json(await call('race_drive', { seconds: 0.5 })); return json(await call('race_light', {})).pictureLuma; }, day = await at(2.2), night = await at(3.2);
  assert.ok(night < day - 0.02, `the evening is deeper on the last lap (${day} -> ${night})`);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the valley');
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try { for (const v of [0, 1]) {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&felicity=${v}`, { waitUntil: 'load', timeout: 180000 });
    let on = null; for (let k = 0; k < 120 && !on; k++){ on = json(await call('scene_pages')).pages.find(q => q.url.includes('felicity=' + v)); if (!on) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(on, `the ?felicity=${v} page connects`); await start(on.page);
    for (const n of mine) assert.ok(!(await has(n, on.page)), `?felicity=${v} has none of the wool: ` + n); assert.equal(await has('felicityRug', on.page), v === 1, `?felicity=${v}: the great rug is ${v ? '' : 'not '}there`);
    assert.equal(await laid(on.page), stood, `?felicity=${v}: the smashables, the pads, the ramps and the hazards stand in the same places`); await pp.close();
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => q.url.includes('felicity=' + v)); k++) await new Promise(r => setTimeout(r, 500)); }
  } finally { await b.close(); }
  json(await call('race_setup', { course: 'Felicia', character: 'king', seed: 3 })); json(await call('race_start')); for (const n of mine) assert.ok(!(await has(n)), 'none of it is on Felicia: ' + n);
});

await check('Perla in real beads: her checker, kerb, hoops, pictures and smashables are made of them, where hers stood, all of it off the lane; the studio lights them, none of it washed out; ?perla=0 is Perla as she stood and ?perla=1 the jewel box, the lap the same on all three', async () => {
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root, has = async (n, page) => !(await callRaw('scene_graph', { root: n, depth: 0, page })).isError;
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); };
  // (started twice on each page: the first time a page builds her a few more numbers are drawn, and the smashables fall elsewhere)
  const start = async page => { for (let k = 0; k < 2; k++) { json(await call('race_setup', { course: 'Perla', character: 'king', seed: 3, page })); json(await call('race_start', { page })); } };
  const mine = ['bdFloor', 'bdShoulder', 'bdKerb', 'bdBeads', 'bdPictures', 'bdBoards', 'bdHero', 'bdSmash'];
  await start(); for (const n of mine) assert.ok((await node(n)).type, n + ' is in the studio');
  assert.ok(!(await has('perlaJewel')), 'and nothing of the jewel box'); const stood = await laid();
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const seen = new Set();
  for (const u of [0.03, 0.16, 0.29, 0.39, 0.52, 0.65, 0.79, 0.93]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.06 && li.overBright < 0.3, `her road is not the brightest thing in the picture at ${u}: ` + JSON.stringify(li)); seen.add(JSON.stringify(li.sky || li.pictureLuma)); }
  assert.ok(seen.size >= 6, 'the gels change round the lap');
  const l = json(await call('race_fx', {})).lux.light; assert.ok(l.thr >= 1 && l.mist > 0.6 && l.mistAir > 0 && l.lens > 0 && l.lens < 0.006, 'her haze, and a light lens on the far things: ' + JSON.stringify(l));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the studio');
  // the other two, each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  for (const [q, there, not] of [['perla=0', [], [...mine, 'perlaJewel']], ['perla=1', ['perlaJewel', 'pzDancer'], mine]]) {
    const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
    try {
      const pp = await b.newPage({ viewport: { width: 640, height: 400 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${q}`, { waitUntil: 'load', timeout: 180000 });
      let on = null; for (let k = 0; k < 120 && !on; k++){ on = json(await call('scene_pages')).pages.find(r => r.url.includes(q)); if (!on) await new Promise(r => setTimeout(r, 1000)); }
      assert.ok(on, `the ?${q} page connects`); await start(on.page);
      for (const n of there) assert.ok(await has(n, on.page), `?${q} has ${n}`); for (const n of not) assert.ok(!(await has(n, on.page)), `?${q} has nothing of ${n}`);
      assert.equal(await laid(on.page), stood, `?${q}: the smashables, the pads, the ramps and the hazards stand in the same places`);
      assert.equal(json(await call('page_logs', { level: 'error', page: on.page })).entries.length, 0, `no page errors at ?${q}`);
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(r => r.url.includes(q)); k++) await new Promise(r => setTimeout(r, 500));
  }
});

await check('Lily, the quiet hour: a soft sky, a lane of clear water over the mirror, the bridge, the heron, the walk, the willows and the lamps\' long light, all off the road; one evening that never holds still round the lap, none of it washed out; the smashables, pads and ramps stand where they stood; ?lily=1 is the glazed garden as it was published, ?lily=0 Lily as she first stood, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Lily', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root, has = async (n, page) => !(await callRaw('scene_graph', { root: n, depth: 0, page })).isError;
  for (const n of ['lilyQuiet', 'lqSky', 'lqWater', 'lqEdge', 'lqLights', 'lqMotes', 'lyBridge', 'lyName', 'lyHeron', 'lyWalk', 'lyWillow', 'lyPavilion', 'lyIsle', 'lyKoi']) assert.ok((await node(n)).type, n + ' is on the course');
  for (const n of ['lilyWorks', 'lySky', 'lyWay']) assert.ok(!(await has(n)), 'nothing of the loud one is left in it: ' + n);
  assert.equal((await node('lyBuds')).instances, 26, 'three lotus buds for each of the 26 smashables, in one draw');
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); }, mine = await laid();
  // the evening: a little further on at every place, and no white in it
  const seen = new Set();
  for (const u of [0.10, 0.25, 0.335, 0.44, 0.58, 0.71, 0.83, 0.95]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.05 && li.overBright < 0.15, `Lily is quiet at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; assert.ok(l.mist === 0 && l.aer === 0 && l.bloom < 0.5, 'the mist is in her own water, not a veil over the picture, at ' + u); seen.add(String(l.litCol)); }
  assert.ok(seen.size >= 7, 'the light on the racers never holds still: ' + [...seen]);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the quiet hour');
  // ?lily=1, the glazed garden, and ?lily=0, the course as she first stood, each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  for (const [q, there, gone, air] of [['lily=1', ['lilyWorks', 'lySky', 'lyWay', 'lyBridge'], ['lilyQuiet', 'lqSky'], l => l.mist === 0 && l.thr === 1.02], ['lily=0', [], ['lilyQuiet', 'lqSky', 'lilyWorks', 'lySky'], l => l.mist > 0.5]]) {
    const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
    try {
      const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${q}`, { waitUntil: 'load', timeout: 180000 });
      let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(p => p.url.includes(q)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
      assert.ok(off, `the ?${q} page connects`);
      json(await call('race_setup', { course: 'Lily', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
      for (const n of there) assert.ok(await has(n, off.page), `?${q} has it as it was: ` + n);
      for (const n of gone) assert.ok(!(await has(n, off.page)), `?${q} has none of it: ` + n);
      assert.equal(await laid(off.page), mine, 'the smashables, the pads, the ramps and the hazards stand in the same places at ?' + q);
      const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(air(l), `?${q} keeps its own air: ` + JSON.stringify(l));
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(p => p.url.includes(q)); k++) await new Promise(r => setTimeout(r, 500));
  }
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['lilyQuiet', 'lqSky', 'lilyWorks', 'lySky']) assert.ok(!(await has(n)), 'none of it is on Clara: ' + n);
});
await check('Iris in real clay: rock up to the road, stones and cut coils at the kerbs, a piped sky, the slot\'s shafts, all off the road; seven hours of light in a lap, none washed out, and the lens on the race; the smashables, pads and ramps stand where they stood; ?iris=1 is the country in flat steps and ?iris=0 the original, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Iris', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['irisCountry', 'irSky', 'irClouds', 'irLand_00', 'irLand_33', 'irLand_out', 'irShafts']) assert.ok((await node(n)).type, n + ' is on the course');
  assert.equal((await node('irPips')).instances, 26, 'a heap of clay pips for each of the 26 smashables, in one draw');
  const course = async page => { const g = json(await call('scene_graph', { depth: 2, maxNodes: 2000, page })).root; return (g.children || []).find(c => (c.children || []).some(k => k.name === 'road')); };
  const rock = (await course()).children.filter(c => /^irRock_/.test(c.name || '')); assert.ok(rock.length >= 8 && rock.length <= 24, 'the rock is a handful of merged meshes: ' + rock.length);
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); }, mine = await laid();
  // the hours: each place has its own light, and none of them is washed out
  const seen = new Set();
  for (const u of [0.06, 0.24, 0.37, 0.48, 0.61, 0.77, 0.93]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.5 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Iris is not washed out at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; assert.ok(l.mist === 0 && l.aer === 0, 'no veil over the colour at ' + u); assert.ok(l.lens > 0.001 && l.lens < 0.01 && l.lensA >= 200, 'far things are a little out of focus, near ones are not: ' + JSON.stringify([l.lens, l.lensA])); seen.add(String(l.litCol)); }
  assert.ok(seen.size >= 4, 'the light on the racers changes round the lap: ' + [...seen]);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the clay country');
  assert.ok((await node('irClay')).type, 'she is in real clay');
  // ?iris=1: the country in flat steps, as it was; ?iris=0: the original; each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try { for (const v of [1, 0]) {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }), at = new RegExp('iris=' + v); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&iris=${v}`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => at.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, `the ?iris=${v} page connects`);
    json(await call('race_setup', { course: 'Iris', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    assert.ok((await callRaw('scene_graph', { root: 'irClay', depth: 0, page: off.page })).isError, `?iris=${v} is not in clay`);
    assert.equal(await laid(off.page), mine, `the smashables, the pads, the ramps and the hazards stand in the same places with ?iris=${v}`);
    const l = json(await call('race_fx', { page: off.page })).lux.light;
    if (v) { assert.ok((await node('irisCountry', off.page)).type, '?iris=1 is the same country'); assert.ok(l.lens === 0 && l.mist === 0, '?iris=1 has no lens: ' + JSON.stringify(l)); }
    else { for (const n of ['irisCountry', 'irSky']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError, '?iris=0 has none of it: ' + n); assert.ok(l.mist > 0.2 && l.aer === 0.75, '?iris=0 keeps her air as it stands: ' + JSON.stringify(l)); }
    await pp.close(); for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => at.test(q.url)); k++) await new Promise(r => setTimeout(r, 500)); }
  } finally { await b.close(); }
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['irisCountry', 'irSky']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Clara: ' + n);
});

await check('Stacey as seven channels: the street of the bars, the card over the line, a television over the road into every channel and the light of each on the racers, the wall of televisions, closedown on the last lap; the sky and the far things in quiet ink; nothing in the lane, nothing washed out; ?stacey=1 has one weight of line for everything, ?stacey=0 builds her as she stands, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Stacey', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['stSky', 'stCard', 'stCardEdge', 'stFill0', 'stLine0', 'stFill1', 'stFill2', 'stFill3', 'stLine3', 'stInk0', 'stInk2', 'stPrint', 'stGlass']) assert.ok((await node(n)).type, n + ' is on the course');
  assert.equal((await node('stGulls')).instances, 27, 'two skeins of nine, and nine over the castle');
  const quiet = async page => { const q = []; for (const n of ['stSky', 'stFill2', 'stLine2', 'stInk2']) if (/planes of ink/.test(JSON.stringify((await node(n, page)).material))) q.push(n); return q.length; };
  assert.equal(await quiet(), 4, 'the ink is laid in three planes: the sky, the fills, the lines and the palms');
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  // round the lap, a channel at a time: each lights the racers in its own colour, there is no haze in any, and no glare
  const day = {};
  for (const [u, name, col] of [[0.03, 'the card', 0xa070ff], [0.17, 'yellow', 0xffe23a], [0.30, 'cyan', 0x3ae8ff], [0.42, 'green', 0x3dff7a], [0.55, 'magenta', 0xff4ac0], [0.70, 'red', 0xff3a30], [0.86, 'blue', 0x5a7cff], [0.97, 'the card again', 0xa070ff]]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.3 }));
    const l = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
    const far = Math.max(...[16, 8, 0].map(s => Math.abs((l.litCol >> s & 255) - (col >> s & 255)))); assert.ok(far <= 3, `${name} is on at ${u}: its light is ${(l.litCol >>> 0).toString(16)}`);
    assert.ok(l.mist === 0 && l.aer === 0, 'no haze on ' + name + ': ' + JSON.stringify(l));
    assert.ok(li.glowMean < 0.08 && li.overBright < 0.35, `Stacey is not washed out at ${u}: ` + JSON.stringify(li)); day[u] = li.pictureLuma; }
  // where the eye goes: at any moment one thing is the star, held sharp; it is what is best placed, and it is handed on
  const eye = async page => { const l = json(await call('race_fx', page ? { page } : {})).lux; return { star: null, held: 0, ...(l.eye || {}), on: l.light.eye || 0, has: !!l.eye }; }, stars = [];
  for (const [u, star] of [[0.03, /^set 1$/], [0.21, /^set 2$/], [0.69, /^(set|sky) 6$/], [0.87, /^(channel 7|set 7)$/]]) { json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 1 }));
    const e = await eye(); assert.ok(e.on === 1 && star.test(e.star || '') && e.held > 0.3, `at ${u} the star is ${star}, and it is held: ` + JSON.stringify(e)); stars.push(e.star); }
  assert.ok(new Set(stars).size >= 3, 'it is handed on: ' + stars);
  // closedown: the last lap is her own negative
  for (const u of [0.17, 0.30, 0.55]) { json(await call('race_warp', { to: 3 + u })); json(await call('race_drive', { seconds: 0.3 })); const li = json(await call('race_light', {})); assert.ok(li.pictureLuma < day[u] * 0.85, `the last lap is dark at ${u}: ${li.pictureLuma} after ${day[u]}`); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors on the seven channels');
  // ?stacey=2: the three planes with nothing singled out; ?stacey=1: the seven channels as first published, one weight of line; ?stacey=0: Stacey exactly as she stood. Each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  const open = async v => { const re = new RegExp('stacey=' + v), pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&stacey=${v}`, { waitUntil: 'load', timeout: 180000 });
    let o = null; for (let k = 0; k < 120 && !o; k++){ o = json(await call('scene_pages')).pages.find(q => re.test(q.url)); if (!o) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(o, `the ?stacey=${v} page connects`); json(await call('race_setup', { course: 'Stacey', character: 'king', seed: 3, page: o.page })); json(await call('race_start', { page: o.page })); return { id: o.page, pp }; };
  try {
    const two = await open(2); assert.equal(await quiet(two.id), 4, '?stacey=2 has the three planes'); { const e = await eye(two.id); assert.ok(!e.has && !e.on, '?stacey=2 singles nothing out: ' + JSON.stringify(e)); } await two.pp.close();
    const one = await open(1); assert.ok((await node('stGlass', one.id)).type, '?stacey=1 has the seven channels'); assert.equal(await quiet(one.id), 0, '?stacey=1 has one weight of line for everything'); await one.pp.close();
    const old = await open(0); for (const n of ['stSky', 'stFill0', 'stCard']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: old.id })).isError, '?stacey=0 has none of it: ' + n);
    const l = json(await call('race_fx', { page: old.id })).lux.light; assert.ok(l.bloom === 1.48 && l.thr === 0.66 && l.mist > 0.2 && l.aer === 0.6, '?stacey=0 keeps her glow and her haze: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /stacey=/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Clara', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['stSky', 'stFill0', 'stGlass']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Clara: ' + n);
});

await check('Pixie as six levels and a boss: her sky, her levels and the numbers over the road, each level in its own palette with its own light on the racers, only the level you are in and its neighbours drawn, the heart ahead of you in the hall and nowhere else, a second palette on the last lap; nothing in the lane, nothing washed out; ?pixie=0 builds her as she stands, and none of it is on another course', async () => {
  json(await call('race_setup', { course: 'Pixie', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['b8Sky', 'b8Ground', 'b8Deck', 'b8Start', 'b8Boards', 'b8Boss', 'b8Heart', 'b8Energy']) assert.ok((await node(n)).type, n + ' is on the course');
  for (let k = 1; k <= 7; k++) for (const n of ['b8Level' + k, 'b8Gate' + k]) assert.ok((await node(n)).type, n + ' is on the course');
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  // round the lap, a level at a time: each lights the racers with its own kerb, there is no haze in any, and no glare
  const day = {}, seen = async () => { const o = []; for (let k = 1; k <= 7; k++) if ((await node('b8Level' + k)).visible !== false) o.push(k); return o; };
  for (const [u, n, col, draws] of [[0.06, 'Plasma Sea', 0xf0602a, [1, 2]], [0.19, 'Cell Block', 0xe01838, [2, 3]], [0.30, 'Immune Keep', 0xff8a2a, [3, 4]], [0.41, 'Night Shift', 0xff38b0, [4, 5]], [0.55, 'Deep Breath', 0x8a44f4, [5, 6]], [0.69, 'Hiccups', 0x14b4a8, [6, 7]], [0.82, 'the boss', 0xe8203c, [1, 7]], [0.97, 'the next lap', 0xf0602a, [1, 2]]]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.3 }));
    const l = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {}));
    const far = Math.max(...[16, 8, 0].map(s => Math.abs((l.litCol >> s & 255) - (col >> s & 255)))); assert.ok(far <= 3, `${n} is on at ${u}: its light is ${(l.litCol >>> 0).toString(16)}`);
    assert.ok(l.mist === 0 && l.aer === 0, 'no haze in ' + n + ': ' + JSON.stringify(l));
    assert.ok(li.glowMean < 0.08 && li.overBright < 0.35, `Pixie is not washed out at ${u}: ` + JSON.stringify(li)); day[u] = li.pictureLuma;
    assert.deepEqual(await seen(), draws, `at ${u}, the level and the next, no more`);
    assert.equal((await node('b8Boss')).visible !== false, u === 0.82, 'the heart is in the hall and nowhere else: ' + u); }
  // the last lap: the same levels in their second palettes
  for (const [u, col] of [[0.06, 0xff4f86], [0.41, 0x2cffa0], [0.82, 0xff3a2a]]) { json(await call('race_warp', { to: 3 + u })); json(await call('race_drive', { seconds: 0.3 })); const l = json(await call('race_fx', {})).lux.light;
    const far = Math.max(...[16, 8, 0].map(s => Math.abs((l.litCol >> s & 255) - (col >> s & 255)))); assert.ok(far <= 3, `the last lap has its own palette at ${u}: its light is ${(l.litCol >>> 0).toString(16)}`); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors in the six levels');
  // ?pixie=0: Pixie exactly as she stands, on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
  try {
    const pp = await b.newPage({ viewport: { width: 960, height: 600 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&pixie=0`, { waitUntil: 'load', timeout: 180000 });
    let off = null; for (let k = 0; k < 120 && !off; k++){ off = json(await call('scene_pages')).pages.find(q => /pixie=0/.test(q.url)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(off, 'the ?pixie=0 page connects');
    json(await call('race_setup', { course: 'Pixie', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
    for (const n of ['b8Sky', 'b8Level1', 'b8Boss']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError, '?pixie=0 has none of it: ' + n);
    const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.bloom === 1.1 && l.mist > 0.6 && l.aer === 0.45, '?pixie=0 keeps her glow and her blocks of fog: ' + JSON.stringify(l));
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(q => /pixie=0/.test(q.url)); k++) await new Promise(r => setTimeout(r, 500));
  json(await call('race_setup', { course: 'Tessa', character: 'king', seed: 3 })); json(await call('race_start'));
  for (const n of ['b8Sky', 'b8Level1', 'b8Boss']) assert.ok((await callRaw('scene_graph', { root: n, depth: 0 })).isError, 'none of it is on Tessa: ' + n);
});

await check('Ophelia in high summer, from the water: the river, her banks, the falls, the mill, the willows, the church and the swans, all off the lane; eight reaches of light in a lap, none washed out, the mist standing in some and hardly there in others; petals and a rose light on the last lap; the smashables, pads and ramp stand where they stood; ?gods=0 takes the sleepers out, ?ophelia=0 builds her as she stands', async () => {
  json(await call('race_setup', { course: 'Ophelia', character: 'king', seed: 3 })); json(await call('race_start'));
  const node = async (n, page) => json(await call('scene_graph', { root: n, depth: 0, page })).root;
  for (const n of ['rvRiver', 'rvSky', 'rvBuilt', 'rvWood', 'rvFlora', 'rvHedge', 'rvMeadow', 'rvWheel', 'rvBell', 'rvBoat', 'rvSleeper', 'rvFisher', 'rvName']) assert.ok((await node(n)).type, n + ' is on the course');
  assert.equal((await node('rvPosies')).instances, 26, 'a posy for each of the 26 smashables, in one draw');
  assert.equal((await node('rvSwans')).instances, 6, 'six swans under way, in one draw');
  const au = json(await call('race_audit', { top: 200 })); assert.equal(au.onRoadCount, 0, 'nothing of it stands in the lane: ' + JSON.stringify(au.onRoad.slice(0, 3)));
  const laid = async page => { const f = json(await call('race_features', { page })); return JSON.stringify([f.breakables, f.boostPads || f.pads, f.jumps || f.jumpPads || f.ramps, f.hazards]); }, stood = [];
  // the reaches: each has its own light on the racers, none is washed out; and the mist stands in some of them and not in others
  const seen = new Set(), mist = {};
  for (const u of [0.02, 0.12, 0.25, 0.36, 0.43, 0.59, 0.70, 0.86]) {
    json(await call('race_warp', { to: u })); json(await call('race_drive', { seconds: 0.4 }));
    const li = json(await call('race_light', {})); assert.ok(li.glowMean < 0.12 && li.overBright < 0.3, `Ophelia is not washed out at ${u}: ` + JSON.stringify(li));
    const l = json(await call('race_fx', {})).lux.light; seen.add(String(l.litCol)); mist[u] = l.mistDen; }
  assert.ok(seen.size >= 7, 'the light on the racers changes round the lap: ' + [...seen]);
  assert.ok(mist[0.43] > mist[0.25] * 2 && mist[0.70] > mist[0.02] * 2, 'the sleepers and the swans stand in it, the mill and the daisies are clear: ' + JSON.stringify(mist));
  // the last lap: a long rose evening
  json(await call('race_warp', { to: 3.25 })); json(await call('race_drive', { seconds: 0.5 }));
  { const l = json(await call('race_fx', {})).lux.light, li = json(await call('race_light', {})); assert.ok(!seen.has(String(l.litCol)), 'the last lap has a light of its own: ' + l.litCol); assert.ok(li.glowMean < 0.12, 'and is not washed out: ' + JSON.stringify(li)); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors on the river');
  // ?ophelia=0: Ophelia exactly as she stands; ?gods=0: the river without its sleepers. Each on a page of its own
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  for (const [q, all] of [['ophelia=0', false], ['gods=0', true]]) {
    const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio'] });
    try {
      const pp = await b.newPage({ viewport: { width: 480, height: 300 } }); await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&${q}`, { waitUntil: 'load', timeout: 180000 });
      let off = null; for (let k = 0; k < 120 && !off; k++) { off = json(await call('scene_pages')).pages.find(p => p.url.includes(q)); if (!off) await new Promise(r => setTimeout(r, 1000)); }
      assert.ok(off, `the ?${q} page connects`);
      json(await call('race_setup', { course: 'Ophelia', character: 'king', seed: 3, page: off.page })); json(await call('race_start', { page: off.page }));
      const has = async n => !(await callRaw('scene_graph', { root: n, depth: 0, page: off.page })).isError;
      assert.equal(await has('rvRiver'), all, `?${q}: the river ${all ? 'is' : 'is not'} there`); assert.ok(!await has('rvSleeper'), `?${q}: no sleepers`);
      stood.push(await laid(off.page));
      if (!all) { const l = json(await call('race_fx', { page: off.page })).lux.light; assert.ok(l.mist >= 0.5 && l.aer > 0.2, '?ophelia=0 keeps her air as it stands: ' + JSON.stringify(l)); }
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.some(p => p.url.includes(q)); k++) await new Promise(r => setTimeout(r, 500)); }
  // (page against page, both new: her first build of a visit paints a sheet the later ones keep, and draws four numbers more)
  assert.equal(stood[0], stood[1], 'the smashables, the pads, the ramp and the hazards stand in the same places with the river and without it');
  json(await call('race_setup', { course: 'Lily', character: 'king', seed: 3 })); json(await call('race_start'));
  assert.ok((await callRaw('scene_graph', { root: 'rvRiver', depth: 0 })).isError, 'none of the river is on Lily');
});

await check('Nova\'s course record, "T-Minus" (launch-day anthem): a race on Nova starts on it; the launch, round the star, the jump, the chorus, the countdown and the nova play clean', async () => {
  json(await call('race_setup', { course: 'Nova', character: 'tonyGuido', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // the race starts on the course's own record, from the top (the race is held still, so the record plays its written form)
    const a0 = json(await call('race_audio', { seconds: 6, file: path.join(dir, 'start.webm') })), an0 = a0.analysis; got.lift = an0;
    assert.equal(a0.style, 'T-MINUS', 'a race on Nova starts on its course record: ' + a0.style); assert.equal(a0.section, 'lift', 'from the top: ' + a0.section);
    assert.ok(a0.bytes > 20000 && an0.clippedSamples === 0 && an0.gaps.length === 0 && an0.loudnessDbfs > -36 && an0.loudnessDbfs < -22, 'the launch plays clean: ' + JSON.stringify(an0).slice(0, 300));
    // (round the star, over the jump, the chorus, the countdown, the nova)
    for (const [bar, sec, tight] of [[9, 'star', 0.35], [15, 'over', 0.3], [24, 'near', 0.35], [32, 'count', 0.25], [38, 'nova', 0.35]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'courseNova', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, 'T-MINUS', 'its own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -36 && an.loudnessDbfs < -22 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the nova is the arrival: louder than the launch, and with more of its weight in the bass
    assert.ok(got.nova.loudnessDbfs > got.lift.loudnessDbfs && got.nova.tone.low > got.lift.tone.low + 0.05, 'the nova lands: ' + JSON.stringify([got.lift.loudnessDbfs, got.lift.tone, got.nova.loudnessDbfs, got.nova.tone]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Vera\'s course record, "Vector Heart" (a vector cabinet and an outrun night): a race on Vera starts on it; the power-on, the verse, the hook, the build and the last lap play clean and on the beat; a tunnel is its own part, by the written form and by where the listener is', async () => {
  json(await call('race_setup', { course: 'Vera', character: 'tonyGuido', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // the race starts on the course's own record, from the top (the race is held still, so the record plays its written form)
    const a0 = json(await call('race_audio', { seconds: 6, file: path.join(dir, 'start.webm') })), an0 = a0.analysis; got.power = an0;
    assert.equal(a0.style, 'VECTOR HEART', 'a race on Vera starts on its course record: ' + a0.style); assert.equal(a0.section, 'power', 'from the top: ' + a0.section);
    assert.ok(a0.bytes > 20000 && an0.clippedSamples === 0 && an0.gaps.length === 0 && an0.loudnessDbfs > -36 && an0.loudnessDbfs < -22, 'the power-on plays clean: ' + JSON.stringify(an0).slice(0, 300));
    // (the night drive, the heartline, the charge into the last lap, the drop on the line, the run to the line)
    for (const [bar, sec, tight] of [[8, 'drive', 0.35], [16, 'heart', 0.35], [41, 'build', 0.25], [46, 'over', 0.35], [62, 'line', 0.35]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'courseVera', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, 'VECTOR HEART', 'its own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -36 && an.loudnessDbfs < -22 && an.beat.bpm === 136 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the last lap is where the record is going: louder than the power-on (which is the arpeggio behind a closed filter) and far brighter
    assert.ok(got.over.loudnessDbfs > got.power.loudnessDbfs && got.over.tone.high > got.power.tone.high * 2, 'the drop on the line lands: ' + JSON.stringify([got.power.loudnessDbfs, got.power.tone, got.over.loudnessDbfs, got.over.tone]));
    // a tunnel, by the written form (bars 5 and 6 are the first; the scheduler runs ahead of the speakers, so by the time the
    // recording starts it may have the way out loaded): a part of its own, and not a hole in the record
    const t = json(await call('race_audio', { seconds: 1.8, style: 'courseVera', bar: 5, file: path.join(dir, 'tube.webm') })), tn = t.analysis;
    assert.ok(t.section === 'tube' || t.section === 'drive', 'bar 5 is the first tunnel, the night drive beyond it: ' + t.section);
    assert.ok(tn.clippedSamples === 0 && tn.gaps.length === 0 && tn.loudnessDbfs > -36 && tn.loudnessDbfs < -22, 'in the tube the beat goes on: ' + JSON.stringify(tn).slice(0, 300));
    // ...and by the listener (the page's own clock, so the course is telling the record where the kart is): parked in the second
    // tunnel the record is in the tube whatever bar it was asked for, and parked beyond it the record is out, in that stretch's part
    // (a software GPU draws a frame or two a second, so the course speaks seldom: each is asked twice before it is believed)
    json(await call('race_realtime', { manual: false }));
    const parked = async (to, bar, want, name) => { let a = null;
      for (let k = 0; k < 2 && !(a && a.section === want); k++) { json(await call('race_warp', { to })); await new Promise(r => setTimeout(r, 1500)); a = json(await call('race_audio', { seconds: 2.5, style: 'courseVera', bar, file: path.join(dir, name + '.webm') })); }
      return a; };
    const li = await parked(0.64, 16, 'tube', 'in');
    assert.equal(li.section, 'tube', 'a kart in the second tunnel: the record plays ' + li.section);
    assert.ok(li.analysis.gaps.length === 0 && li.analysis.clippedSamples === 0, 'and plays on in there: ' + JSON.stringify(li.analysis).slice(0, 300));
    const lo = await parked(0.8, 5, 'heart', 'out');
    assert.equal(lo.section, 'heart', 'a kart on the run home: the record plays ' + lo.section);
    const l3 = await parked(2.1, 5, 'over', 'last');
    assert.equal(l3.section, 'over', 'a kart on its third lap: the record plays ' + l3.section);
    json(await call('race_realtime', { manual: true }));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('the final lap hands the music over on the beat: on a course with its own record the course record\'s floor lifts, it goes out on its own bar line and your record comes in on that beat at its final-lap cue, with no gap; on a course without one your record jumps to its cue on its own line', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-ho-'));
  try {
    const onLine = (h, what) => {   // the line is on the record's own clock: a whole number of half bars from a downbeat it heard
      const bar = 240 / h.bpm, k = (h.at - h.firstDownbeat) / (bar / 2);
      assert.ok(Math.abs(k - Math.round(k)) * bar / 2 < 0.012, what + ' lands on a line of the record\'s clock: ' + JSON.stringify(h));
      const lead = h.at - h.asked; assert.ok(lead >= 2 * 60 / h.bpm - 0.02 && lead <= 2.65, what + ': two beats at least, never more than 2.6 s, from the banner to the line: ' + lead.toFixed(3)); };
    // Eve has a record of its own (Night Bloom): Kasi's comes in over it at bar 50 (the Second Build's last two bars)
    json(await call('race_setup', { course: 'Eve', character: 'kasi', seed: 3 })); json(await call('race_start'));
    const a = json(await call('race_audio', { seconds: 9, handover: 3, file: path.join(dir, 'eve.webm') })), h = a.handover, an = a.analysis;
    assert.equal(h.mode, 'cross', 'the course record hands over to another: ' + JSON.stringify(h));
    assert.ok(h.from === 'nightBloom' && h.to === 'kasi' && h.bar === 50, 'from the course record to Kasi\'s, at his cue: ' + JSON.stringify(h));
    onLine(h, 'the course record\'s way out');
    assert.ok(h.measured.line.low < h.measured.before.low * 0.6, 'the floor lifts before the line (the share under 250 Hz): ' + JSON.stringify(h.measured));
    assert.ok(Math.abs(h.measured.after.db - h.measured.before.db) < 8, 'his record comes in at the level the course record went out at: ' + JSON.stringify(h.measured));
    assert.ok(an.gaps.length === 0 && an.clippedSamples === 0, 'no gap and no clipped sample through it: ' + JSON.stringify(an).slice(0, 300));
    assert.ok(a.after.style === '98.4 NGANYA FM' && a.after.bar >= 50 && a.after.bar <= 53, 'his record plays on from its cue: ' + JSON.stringify(a.after));
    // Delilah has none: his own record is already playing, and jumps to its cue on its own line
    json(await call('race_setup', { course: 'Delilah', character: 'kasi', seed: 3 })); json(await call('race_start'));
    const b = json(await call('race_audio', { seconds: 9, handover: 3, file: path.join(dir, 'delilah.webm') })), j = b.handover, bn = b.analysis;
    assert.ok(j.mode === 'jump' && j.from === 'ngongRoad' && j.to === 'kasi' && j.bar === 50, 'his record jumps to its cue: ' + JSON.stringify(j));
    onLine(j, 'the jump');
    assert.ok(bn.clippedSamples === 0 && bn.gaps.every(g => g[1] <= j.asked), 'no gap after the banner (the record\'s own intro may open on one), no clipped sample: ' + JSON.stringify(bn.gaps));
    assert.ok(b.after.bar >= 50 && b.after.bar <= 53, 'and plays on from it: ' + JSON.stringify(b.after));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the handover');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Sledge Ruckus\'s record, "Full Tank, Empty World" (heavy metal): every section plays clean and on the beat, and the band lands harder than the engine that starts it', async () => {
  // (the record is asked for by its station, so the check runs whoever is on the roster: it races Rusty Malone Jr.)
  json(await call('race_setup', { course: 'Victoria', character: 'outlawJr', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the engine starting, the main riff, the verse, the chorus, the war party, the breakdown, the solo, the final-lap cue, the last chorus a step up, the burnout looping to the riff)
    // (the war party is big drums under rigs revving past and a guitar's feedback: its onsets read 0.59 to 0.83 over nine takes, so it is asked 0.55, as the build is)
    for (const [bar, sec, tight] of [[1, 'ign', 0.45], [6, 'tank', 0.6], [14, 'verse', 0.6], [26, 'chorus', 0.6], [34, 'war', 0.55], [60, 'brk', 0.6], [68, 'solo', 0.6], [76, 'build', 0.55], [80, 'last', 0.6], [95, 'burn', 0.5]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'sledge', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '93.3 RUST & RUIN', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.bpm === 168 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    // the band lands: the riff is louder than the engine and the wind it starts on, and so is the last chorus
    assert.ok(got.tank.loudnessDbfs > got.ign.loudnessDbfs && got.last.loudnessDbfs > got.ign.loudnessDbfs, 'the band lands on the engine: ' + JSON.stringify([got.ign.loudnessDbfs, got.tank.loudnessDbfs, got.last.loudnessDbfs]));
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors from the record');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Seraphina\'s course record is her own, "Redline to Nowhere": a race there opens on it, and the final lap crosses on its own bar line to the racer\'s record (Rusty\'s at 50, Sledge Ruckus\'s at 76) with no gap; with ?serasong=0 it is "Full Tank, Empty World" again and Sledge\'s final lap jumps within it', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-sera-'));
  const onLine = (h, what) => { const bar = 240 / h.bpm, k = (h.at - h.firstDownbeat) / (bar / 2);
    assert.ok(Math.abs(k - Math.round(k)) * bar / 2 < 0.012, what + ' lands on a line of the record\'s clock: ' + JSON.stringify(h)); };
  try {
    json(await call('race_setup', { course: 'Seraphina', character: 'outlawJr', seed: 3 })); json(await call('race_start'));
    // the race opens on the course's record, at its start: the war horn
    const a0 = json(await call('race_audio', { seconds: 6, file: path.join(dir, 'open.webm') }));
    assert.ok(a0.style === 'REDLINE TO NOWHERE' && a0.section === 'horn', 'Seraphina\'s own record opens the race: ' + JSON.stringify([a0.style, a0.section]));
    assert.ok(a0.analysis.clippedSamples === 0 && a0.analysis.gaps.length === 0 && a0.analysis.loudnessDbfs > -34, 'and plays clean: ' + JSON.stringify(a0.analysis).slice(0, 300));
    // ...and (the riff under way now) the final lap hands it over to Rusty's record at his cue, on its own line
    const a = json(await call('race_audio', { seconds: 9, handover: 3, file: path.join(dir, 'cross.webm') })), h = a.handover, an = a.analysis;
    assert.ok(h.mode === 'cross' && h.from === 'seraConvoy' && h.to === 'outlawJr' && h.bar === 50, 'the course record hands over to his: ' + JSON.stringify(h));
    onLine(h, 'the course record\'s way out');
    // (the floor's lift into the line is the handover's own, read by the house check in a window a busy machine can slip past: not asked here)
    assert.ok(Math.abs(h.measured.after.db - h.measured.before.db) < 8 && an.gaps.length === 0 && an.clippedSamples === 0, 'his record comes in at the level the course\'s went out at, with no gap: ' + JSON.stringify([h.measured, an.gaps]));
    assert.ok(a.after.style === '91.9 TUMBLEWEED AM' && a.after.bar >= 50 && a.after.bar <= 53, 'his record plays on from its cue: ' + JSON.stringify(a.after));
    // Sledge Ruckus driving: the course record is no longer his, so it crosses to his record at his cue like any racer's
    if (json(await call('race_options')).characters.some(c => c.id === 'sledge')) {
      json(await call('race_setup', { course: 'Seraphina', character: 'sledge', seed: 3 })); json(await call('race_start'));
      json(await call('race_audio', { seconds: 6, file: path.join(dir, 'open2.webm') }));
      const b = json(await call('race_audio', { seconds: 9, handover: 3, file: path.join(dir, 'cross2.webm') })), j = b.handover, bn = b.analysis;
      assert.ok(j.mode === 'cross' && j.from === 'seraConvoy' && j.to === 'sledge' && j.bar === 76, 'the course record crosses to his at his cue: ' + JSON.stringify(j));
      onLine(j, 'the crossing');
      assert.ok(bn.gaps.length === 0 && bn.clippedSamples === 0, 'no gap and no clipped sample through it: ' + JSON.stringify(bn.gaps));
      // (`after` is read at the recording's end, about 6 s after the line: at 168 bpm that is 4.2 bars, so bar 80 is his record playing on from 76)
      assert.ok(b.after.bar >= 76 && b.after.bar <= 80 && b.after.style === '93.3 RUST & RUIN', 'and his record plays on from it: ' + JSON.stringify(b.after));
      // ?serasong=0, on a second page: her course record is Full Tank again, and his final lap jumps within it, as it did
      const { chromium } = await import('playwright');
      const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
      const br = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
      try {
        const pg = json(await call('scene_pages')), seen = new Set(pg.pages.map(p => p.page));
        const tab = await br.newPage({ viewport: { width: 640, height: 400 } });
        await tab.goto(`http://localhost:${pg.port}/index.html?mcp=${pg.port}&serasong=0`, { waitUntil: 'load', timeout: 180000 });
        let id = null;
        for (let k = 0; k < 180 && !id; k++) { const n = json(await call('scene_pages')).pages.find(p => !seen.has(p.page)); if (n) id = n.page; else await new Promise(r => setTimeout(r, 1000)); }
        assert.ok(id, 'the ?serasong=0 page connects');
        json(await call('race_setup', { page: id, course: 'Seraphina', character: 'sledge', seed: 3 })); json(await call('race_start', { page: id }));
        const c0 = json(await call('race_audio', { page: id, seconds: 6, file: path.join(dir, 'open3.webm') }));
        assert.ok(c0.style === 'FULL TANK, EMPTY WORLD' && c0.section === 'ign', '?serasong=0: Full Tank is her course record again: ' + JSON.stringify([c0.style, c0.section]));
        const c = json(await call('race_audio', { page: id, seconds: 9, handover: 3, file: path.join(dir, 'jump.webm') })), jj = c.handover;
        assert.ok(jj.mode === 'jump' && jj.from === 'wasteMetal' && jj.to === 'sledge' && jj.bar === 76, '?serasong=0: his record jumps to its cue within itself: ' + JSON.stringify(jj));
        assert.ok(c.analysis.gaps.length === 0 && c.analysis.clippedSamples === 0, '?serasong=0: no gap: ' + JSON.stringify(c.analysis.gaps));
        { const E = json(await call('page_logs', { page: id, level: 'error' })).entries; assert.equal(E.length, 0, 'no page errors with ?serasong=0: ' + JSON.stringify(E).slice(0, 800)); }
      } finally { await br.close(); }
    } else console.log('        (Sledge Ruckus is not on this roster: his crossing on Seraphina is checked once he is)');
    { const E = json(await call('page_logs', { level: 'error' })).entries; assert.equal(E.length, 0, 'no page errors from the course record: ' + JSON.stringify(E).slice(0, 800)); }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Seraphina\'s own record, "Redline to Nowhere" (a war convoy\'s riffs on a wall of guitars): every section plays clean and on the beat, and the first riff lands harder than the horn that calls it', async () => {
  // (asked for by its course's style; the check races Rusty Malone Jr. on Seraphina)
  json(await call('race_setup', { course: 'Seraphina', character: 'outlawJr', seed: 3 })); json(await call('race_start'));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-song-')), got = {};
  try {
    // (the horn, Low Road, Gallows, Grind, the Stack, the Breach's drummers, Sixth Gear, the Convoy, the second Grind, Redline looping back)
    for (const [bar, sec, tight] of [[0, 'horn', 0.4], [3, 'lowroad', 0.6], [12, 'gallows', 0.6], [20, 'grind', 0.5], [27, 'stack', 0.6], [31, 'breach', 0.5], [38, 'sixth', 0.6], [46, 'convoy', 0.55], [53, 'grind2', 0.5], [58, 'redline', 0.6]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'courseSeraphina', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, 'REDLINE TO NOWHERE', 'her own record: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      assert.ok(a.bytes > 20000 && an.clippedSamples === 0 && an.gaps.length === 0, 'bar ' + bar + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -22 && an.beat.bpm === 176 && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + an.beat.tightness);
    }
    assert.ok(got.lowroad.loudnessDbfs > got.horn.loudnessDbfs && got.stack.loudnessDbfs > got.horn.loudnessDbfs, 'the riff lands on the horn: ' + JSON.stringify([got.horn.loudnessDbfs, got.lowroad.loudnessDbfs, got.stack.loudnessDbfs]));
    { const E = json(await call('page_logs', { level: 'error' })).entries; assert.equal(E.length, 0, 'no page errors from the record: ' + JSON.stringify(E).slice(0, 800)); }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Cleetus\'s record, "Copper Coil Breakdown" (a hot string band on plucked and bowed strings): every section plays clean and on the beat, a race opens on a few seconds of porch and has the band in by about 5 s, the final lap jumps to the key change into the top end, and ?coppercoil=0 plays the record as it was', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-cc-'));
  const onLine = (h, what) => { const bar = 240 / h.bpm, k = (h.at - h.firstDownbeat) / (bar / 2);
    assert.ok(Math.abs(k - Math.round(k)) * bar / 2 < 0.012, what + ' lands on a line of the record\'s clock: ' + JSON.stringify(h)); };
  const clean = (an, what) => assert.ok(an.clippedSamples === 0 && an.gaps.length === 0, what + ' plays without a gap or a clipped sample: ' + JSON.stringify(an).slice(0, 300));
  try {
    // a course with no record of its own: the race opens on his, at its start, on the porch (the harmonica, the dobro, the boots)...
    json(await call('race_setup', { course: 'Delilah', character: 'hillbilly', seed: 3 })); json(await call('race_start'));
    const a0 = json(await call('race_audio', { seconds: 5, file: path.join(dir, 'open.webm') })), c0 = a0.analysis.curve;
    assert.ok(a0.style === '100.0 PROOF HI-FI' && a0.startBar <= 1 && ['porch', 'kick'].includes(a0.section), 'his record opens the race on its porch: ' + JSON.stringify([a0.style, a0.startBar, a0.section]));
    clean(a0.analysis, 'the porch');
    // ...and the band is in by about 5 s: the next seconds are the breakdown, louder than the porch was
    const a1 = json(await call('race_audio', { seconds: 4, file: path.join(dir, 'band.webm') }));
    assert.ok(a1.startBar >= 2 && a1.startBar <= 4 && a1.section === 'banjo', 'five seconds in, the breakdown is playing: ' + JSON.stringify([a1.startBar, a1.section]));
    assert.ok(a1.analysis.loudnessDbfs > Math.max(c0[0], c0[1]) + 2 && Math.abs(a1.analysis.beat.bpm - 152) <= 1, 'the band comes in over the porch, at 152: ' + JSON.stringify([c0, a1.analysis.loudnessDbfs, a1.analysis.beat]));
    clean(a1.analysis, 'the band coming in');
    // the final lap: the record jumps to its cue, the key change (bar 82), on its own line, and goes on into the top end in A
    const a2 = json(await call('race_audio', { seconds: 8, handover: 2, file: path.join(dir, 'cue.webm') })), h = a2.handover;
    assert.ok(h.mode === 'jump' && h.from === 'copperCoil' && h.to === 'hillbilly' && h.bar === 82, 'the final lap jumps to the key change: ' + JSON.stringify(h));
    onLine(h, 'the jump');
    assert.ok(['shift', 'top'].includes(a2.after.section) && a2.after.bar >= 82 && a2.after.bar <= 87, 'and plays on into the top end: ' + JSON.stringify(a2.after));
    clean(a2.analysis, 'the jump to the cue');
    // every section, asked for by his station (the porch and the kick-off are the opening, above; the key change is the cue)
    const got = {};
    // (bpm: the record's own tempo there; the false ending and the ending are two bars each at two tempos, the second the stop or the last chord)
    for (const [bar, sec, bpm, tight] of [[3, 'banjo', [152], 0.55], [20, 'fiddle', [152], 0.5], [36, 'mando', [152], 0.5], [44, 'dobro', [152], 0.45], [52, 'jug', [152], 0.45], [60, 'stop', [152], 0.45],
      [68, 'gtr', [152], 0.5], [76, 'trade', [155], 0.5], [86, 'top', [161], 0.5], [99, 'tag', [167.2, 94.2], 0.3], [101, 'again', [170.2], 0.5], [105, 'end', [167.2, 83.6], 0.25]]) {
      const a = json(await call('race_audio', { seconds: 6, style: 'hillbilly', bar, file: path.join(dir, bar + '.webm') })), an = a.analysis; got[sec] = an;
      assert.equal(a.style, '100.0 PROOF HI-FI', 'his own station: ' + a.style); assert.equal(a.section, sec, 'bar ' + bar + ' is in ' + sec + ': ' + a.section);
      clean(an, 'bar ' + bar);
      assert.ok(an.loudnessDbfs > -34 && an.loudnessDbfs < -20 && bpm.some(x => Math.abs(an.beat.bpm - x) <= 1.2) && an.beat.tightness >= tight, 'bar ' + bar + ' sits at the level of the other records, on the beat: ' + an.loudnessDbfs + ' dBFS, ' + JSON.stringify(an.beat));
    }
    assert.ok(got.top.loudnessDbfs > got.banjo.loudnessDbfs && got.again.loudnessDbfs > got.banjo.loudnessDbfs, 'the top end is meaner than the breakdown: ' + JSON.stringify([got.banjo.loudnessDbfs, got.top.loudnessDbfs, got.again.loudnessDbfs]));
    { const E = json(await call('page_logs', { level: 'error' })).entries; assert.equal(E.length, 0, 'no page errors from the record: ' + JSON.stringify(E).slice(0, 800)); }
    // ?coppercoil=0, on a second page: his station plays the record as it was (the half-time porch stomp at bar 5), its final lap at 75
    const { chromium } = await import('playwright');
    const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
    const br = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--autoplay-policy=no-user-gesture-required'] });
    try {
      const pg = json(await call('scene_pages')), seen = new Set(pg.pages.map(p => p.page));
      const tab = await br.newPage({ viewport: { width: 640, height: 400 } });
      await tab.goto(`http://localhost:${pg.port}/index.html?mcp=${pg.port}&coppercoil=0`, { waitUntil: 'load', timeout: 180000 });
      let id = null;
      for (let k = 0; k < 180 && !id; k++) { const n = json(await call('scene_pages')).pages.find(p => !seen.has(p.page)); if (n) id = n.page; else await new Promise(r => setTimeout(r, 1000)); }
      assert.ok(id, 'the ?coppercoil=0 page connects');
      json(await call('race_setup', { page: id, course: 'Delilah', character: 'hillbilly', seed: 3 })); json(await call('race_start', { page: id }));
      // (the opening first, then the final lap, then a section asked for by the station: asking for one takes the record off the race's own course)
      const b0 = json(await call('race_audio', { page: id, seconds: 5, file: path.join(dir, 'oldopen.webm') }));
      assert.ok(b0.style === '100.0 PROOF HI-FI' && b0.section === 'porch' && b0.startBar <= 1, '?coppercoil=0: his race opens on the long porch: ' + JSON.stringify([b0.style, b0.section, b0.startBar]));
      clean(b0.analysis, '?coppercoil=0');
      const b1 = json(await call('race_audio', { page: id, seconds: 6, handover: 2, file: path.join(dir, 'oldcue.webm') }));
      assert.ok(b1.handover.mode === 'jump' && b1.handover.from === 'copperCoilPorch' && b1.handover.bar === 75, '?coppercoil=0: the record as it was, its final lap at its own cue, 75: ' + JSON.stringify(b1.handover));
      const b2 = json(await call('race_audio', { page: id, seconds: 4, style: 'hillbilly', bar: 5, file: path.join(dir, 'old.webm') }));
      assert.ok(b2.section === 'stomp', '?coppercoil=0: and its half-time porch stomp at bar 5: ' + b2.section);
      { const E = json(await call('page_logs', { page: id, level: 'error' })).entries; assert.equal(E.length, 0, 'no page errors with ?coppercoil=0: ' + JSON.stringify(E).slice(0, 800)); }
    } finally { await br.close(); }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Big Shot Darius stands on his base at the line, fists on his hips, and flies level, nose first, arms swept back; a boost flashes off his base and throws his fists out ahead', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'kingShot', seed: 3 })); json(await call('race_start'));
  const round = json(await call('scene_graph', { root: 'ksh-round', depth: 3, maxNodes: 400 })).root, names = [];
  const walk = n => { if (n.name) names.push(n.name); (n.children || []).forEach(walk); }; walk(round);
  for (const k of ['ksh-case', 'ksh-case-mesh', 'ksh-belt', 'ksh-cape', 'ksh-collar', 'ksh-lift', 'ksh-yoke', 'ksh-arm-right', 'ksh-arm-left']) assert.ok(names.includes(k), 'the round has its ' + k + ': ' + names.join(','));
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  const lean = async () => ((await node('ksh-case')).rotation || [0])[0];
  const hand = async (side) => (await node('ksh-hand-' + side)).position;   // (in his shoulders' frame: y up the case, which is forward when he flies)
  await call('race_drive', { seconds: 1.5, autopilot: false, keys: [] });
  const l0 = await lean(); assert.ok(Math.abs(l0) < 0.3, `on the line he stands on his base (${l0.toFixed(2)} rad)`);
  const hR0 = await hand('right'), hL0 = await hand('left');
  for (const h of [hR0, hL0]) assert.ok(h[1] > 3.2 && h[1] < 5.2 && Math.abs(h[0]) < 5, 'standing easy, his fists are on his hips: ' + JSON.stringify([hR0, hL0]));
  json(await call('race_drive', { seconds: 3 }));
  const l1 = await lean(); assert.ok(l1 > 1.25 && l1 < 1.75, `under way he lies level, as a bullet flies (${l1.toFixed(2)} rad, a quarter turn is 1.57)`);
  const caseY = (await node('ksh-case')).position, liftP = (await node('ksh-lift')).position;
  assert.ok(caseY && liftP && caseY[2] < -4, 'the case is out behind him: ' + JSON.stringify([caseY, liftP]));
  // (cruising: once whatever he is acting at the rivals round him has passed, a shrug as one goes by, a fist out ahead when he leads)
  let fin = await hand('left'); for (let i = 0; i < 16 && !(Math.abs(fin[0]) > 5.2 && fin[1] < 6); i++) { json(await call('race_drive', { seconds: 0.5 })); fin = await hand('left'); }
  // (in a race he leads the whole while, he keeps that fist out ahead: which rivals a seed draws changes with the roster, so if he
  // is still out in front he is set at the back of the field, where he cruises)
  if (!(Math.abs(fin[0]) > 5.2 && fin[1] < 6)) {
    json(await call('race_warp', { to: json(await call('race_state')).standings.find(s => s.you).total, you: 'back' }));
    for (let i = 0; i < 16 && !(Math.abs(fin[0]) > 5.2 && fin[1] < 6); i++) { json(await call('race_drive', { seconds: 0.5 })); fin = await hand('left'); }
  }
  assert.ok(Math.abs(fin[0]) > 5.2 && fin[1] < 6, 'flying, his arms are swept back like fins: ' + JSON.stringify(fin));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.15 }));
  const fl = (await node('ksh-flash')).scale; assert.ok(fl && fl[0] > 2, 'the boost flashes off his base: ' + JSON.stringify(fl));
  json(await call('race_drive', { seconds: 0.35 }));
  const pR = await hand('right'), pL = await hand('left'); assert.ok(pR[1] > 12 && pL[1] > 12, 'the boost item: both fists out ahead of him: ' + JSON.stringify([pR, pL]));
  // a hit: he flails, and it does not snap his neck
  json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 }));
  const mo = json(await call('race_motion', { seconds: 1.5 })), pr = Object.fromEntries(mo.probes.map(q => [q.probe, q]));
  assert.ok(pr.handR.travel > 8 && pr.handL.travel > 8, 'hit, his arms flail: ' + JSON.stringify([pr.handR.travel, pr.handL.travel]));
  assert.ok(pr.neck.snaps <= 2, 'and his neck eases through it: ' + pr.neck.snaps);
  // brought to a stop, he stands back up
  let low = 9; for (let i = 0; i < 24 && low > 0.6; i++) { await call('race_drive', { seconds: 0.4, autopilot: false, keys: ['arrowdown'] }); low = Math.min(low, await lean()); }
  assert.ok(low < 0.6, `stopped, he stands up again (${low.toFixed(2)})`);
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('Big Shot Darius keeps his balance: a small shove rocks him and his arms come out against it, ahead of the lean; a big one sends his weight past his rim, and he hops to catch it, then back onto his mark', async () => {
  json(await call('race_setup', { course: 'Victoria', character: 'kingShot', seed: 3 })); json(await call('race_start'));
  await call('race_drive', { seconds: 1.5, autopilot: false, keys: [] });
  const bal = async () => json(await call('race_fx', {})).balance, step = () => call('race_drive', { seconds: 0.06, autopilot: false, keys: [] });
  const hand = async (side) => json(await call('scene_graph', { root: 'ksh-hand-' + side, depth: 0 })).root.position;   // (in his shoulders' frame: y up the case)
  let b = await bal(); assert.ok(b && b.hops === 0 && b.arms < 0.05 && b.off[0] === 0 && b.off[1] === 0, 'standing easy, on his mark: ' + JSON.stringify(b));
  // a small shove to his right: he rocks on his base, no hop; his arms come out by degrees, the right one up against the tip
  json(await call('race_fx', { shove: [1.4, 0] }));
  let arms = 0, roll = 0, against = false, ahead = false;
  for (let i = 0; i < 8; i++) { await step(); b = await bal(); arms = Math.max(arms, b.arms); roll = Math.max(roll, b.lean.roll);
    const r = await hand('right'), l = await hand('left');
    if (b.lean.roll > 0.08 && r[1] > l[1] + 1.5) against = true;               // tipping right, his right hand is up
    if (b.lean.roll > 0 && b.lean.roll < 0.04 && l[1] > r[1] + 1) ahead = true; } // swinging back, the left is up before he is upright
  assert.ok(roll > 0.08 && b.hops === 0, `a small shove rocks him on his base (${roll.toFixed(3)} rad) and he does not hop: ` + JSON.stringify(b));
  assert.ok(arms > 0.6 && against && ahead, 'his arms come out against the tip, and lead it back: ' + JSON.stringify({ arms, against, ahead }));
  for (let i = 0; i < 40 && b.arms > 0.05; i++) { await step(); b = await bal(); }
  assert.ok(b.arms <= 0.05 && Math.abs(b.lean.roll) < 0.03, 'and settled, his fists go back on his hips: ' + JSON.stringify(b));
  // a big shove forward: his weight is headed past his rim, so he hops to where it is going, lands, and hops back onto his mark
  json(await call('race_fx', { shove: [0, 4] }));
  let hop = false, far = 0;
  for (let i = 0; i < 14; i++) { await step(); b = await bal(); hop = hop || b.hopping; far = Math.max(far, b.off[1]); }
  assert.ok(hop && b.hops === 1 && far > 2.5 && far <= 3.61, `a big shove: he hops forward to catch it, no further than 0.6 of his height (${far})`);
  for (let i = 0; i < 40 && (b.hopping || Math.abs(b.off[1]) > 0.01); i++) { await step(); b = await bal(); }
  assert.ok(Math.abs(b.off[0]) < 0.01 && Math.abs(b.off[1]) < 0.01 && b.hops === 1 && Math.abs(b.lean.pitch) < 0.05, 'and then back onto his mark, upright: ' + JSON.stringify(b));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
});

await check('the Neo dragons (Ryū, Chad, Tony, Winston) each stand on four legs, swim with them, and ease their necks', async () => {
  for (const [id, tip] of [['ryuDragonJr', 'ryd-tuft'], ['chadDragonJr', 'chd-fluke'], ['tonyDragonJr', 'tdj-spade'], ['rastaDragonJr', 'wdj-tuft']]) {
    json(await call('race_setup', { course: 'Victoria', character: id, seed: 3 })); json(await call('race_start')); json(await call('race_drive', { seconds: 1 }));
    const gr = json(await call('scene_graph', { depth: 12, maxNodes: 2000 })), found = { leg: 0, tip: 0 };
    const walk = n => { if (n.name === 'ndr-leg') found.leg++; if (n.name === tip) found.tip++; (n.children || []).forEach(walk); }; walk(gr.root);
    assert.ok(found.leg >= 4 && found.tip >= 1, id + ': four legs and the end of a tail: ' + JSON.stringify(found));
    const m = json(await call('race_motion', { seconds: 2 })), P = Object.fromEntries(m.probes.map(q => [q.probe, q]));
    assert.ok(P.footFL && P.footFL.travel > 2 && P.footFR.travel > 2, id + ': his feet swim as he goes: ' + JSON.stringify([P.footFL, P.footFR]));
    assert.ok(P.neck && P.neck.snaps <= 2, id + ': his neck eases: ' + JSON.stringify(P.neck));
    assert.ok(m.skin && m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, id + ': the body keeps its length: ' + JSON.stringify(m.skin));
  }
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'a sheet');
});

await check('Victoria: two laps of the longer lap, twelve poster sets in lap order, the new road drives, and the course record follows a new set', async () => {
  const v = json(await call('race_options')).courses.find(c => c.name === 'Victoria');
  assert.equal(v.laps, 2, 'Victoria is raced over two laps');
  json(await call('race_setup', { course: 'Victoria', character: 'king', difficulty: 'medium', seed: 3 })); json(await call('race_start'));
  const f = json(await call('race_features'));
  assert.equal(f.laps, 2);
  assert.ok(f.lapLength > 15800 && f.lapLength < 16500, `the lap is about a quarter longer than 12,870 (${f.lapLength})`);
  assert.deepEqual(f.sets.map(s => s.id), ['home', 'futurist', 'constructivist', 'mine', 'dawn', 'parks', 'space', 'psychedelic', 'mind', 'memphis', 'zine', 'feed'], 'the sets, in lap order');
  assert.ok(f.sets.every((s, k) => k === 0 || s.at > f.sets[k - 1].at) && f.sets[0].at === 0, 'each begins after the last, and the line is in the home front');
  assert.equal(f.jumps.length, 3, 'the old two jumps and the one in the feed');
  const at = id => f.sets.find(s => s.id === id).at;
  assert.ok(f.jumps[2].at > at('feed'), 'the third jump is in the feed');
  assert.ok(f.boostPads.filter(u => u > at('mind')).length >= 5, 'the new road has its share of boost pads');
  // the new road, from the public mind's curtain to the line and on into the second lap, on autopilot, on the road
  json(await call('race_warp', { to: at('mind') }));
  const d = json(await call('race_drive', { seconds: 34 }));
  assert.ok(d.you.total > 1 && d.you.total < 1.2, `round the new road and over the line (${d.you.total})`);
  assert.ok(d.you.offRoadSeconds < 1.5 && d.you.spins <= 1, `on the road: ${d.you.offRoadSeconds}s off it, ${d.you.spins} spins`);
  // the record: its band is the set the listener is in, by id (it had none for these three)
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'sr-vic-'));
  try {
    for (const id of ['memphis', 'zine', 'feed']) {
      json(await call('race_warp', { to: at(id) + 0.012 })); json(await call('race_drive', { seconds: 0.2 }));
      const au = json(await call('race_audio', { seconds: 2, style: 'courseVictoria', file: path.join(dir, id + '.webm') }));
      assert.equal(au.section, id, `in ${id} the record plays ${au.section}`);
    }
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

await check('Kwon Jun-seo: on the roster with his own rows; the headphones hang round his neck, go up over his ears for a boost and come down again; a pass raises the finger heart; a hit, and the hair flick puts the quiff right', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'junseo');
  assert.ok(me && me.name === 'Kwon Jun-seo', 'he is on the roster');
  // Keep the seed-3 field his check was written against: a racer added to the roster changes the shuffle, and with it when he passes and is hit.
  json(await call('race_setup', { course: 'Victoria', character: 'junseo', seed: 3, rivals: ['vinnyCorvo', 'bead', 'desi', 'tonyGuido', 'rastaDragon'] }));
  try { json(await call('race_start')); }
  finally { json(await call('race_setup', { rivals: null })); }
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['kwn-jacket', 'kwn-phones', 'kwn-cup-l', 'kwn-cup-r', 'kwn-hoop', 'kwn-heart', 'kwn-arm-r', 'kwn-arm-l']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions;
  for (const k of ['flick', 'bowed', 'heart', 'point', 'phones']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // (in the body rig's frame: y up, z ahead; the head's centre is at y 3.2, z 0. The middle of the two cups: over his ears they turn with
  //  his face, so one cup alone swings back when he glances over his shoulder, as he does with another line-up of rivals behind him)
  const cup = async () => { const l = (await node('kwn-cup-l')).position, r = (await node('kwn-cup-r')).position; return [(l[0] - r[0]) / 2, (l[1] + r[1]) / 2, (l[2] + r[2]) / 2]; };
  json(await call('race_drive', { seconds: 3 }));
  const c0 = await cup(); assert.ok(c0[2] < -3.5 && c0[1] < 2.6, 'cruising, the cups hang round his neck: ' + JSON.stringify(c0));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.7 }));
  const c1 = await cup(); assert.ok(c1[2] > -1.6 && c1[1] > c0[1] + 0.8, 'on a boost they are up over his ears: ' + JSON.stringify(c1));
  const hR = (await node('kwn-hand-r')).position; assert.ok(hR[1] > 6.5, 'and his right hand is punched at the sky: ' + JSON.stringify(hR));
  let c2 = await cup(); for (let i = 0; i < 16 && !(c2[2] < -3.5); i++) { json(await call('race_drive', { seconds: 0.5 })); c2 = await cup(); }
  assert.ok(c2[2] < -3.5, 'the boost over, they come back down: ' + JSON.stringify(c2));
  // a pass: the finger heart goes up at his side (either arm: the side whoever he passed is on)
  json(await call('race_pose', { expression: 'pass', hold: 2 }));
  const m1 = json(await call('race_motion', { seconds: 2.5 })), p1 = Object.fromEntries(m1.probes.map(q => [q.probe, q]));
  assert.ok(Math.max(p1.handL.travel, p1.handR.travel) > 6, 'a pass: a hand goes up with the heart: ' + JSON.stringify([p1.handL.travel, p1.handR.travel]));
  // a hit: the quiff is mussed, and on a beat after he has stopped spinning his left hand goes through it (the hair flick)
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 }));
  const m2 = json(await call('race_motion', { seconds: 5 })), p2 = Object.fromEntries(m2.probes.map(q => [q.probe, q]));
  assert.ok(p2.handL.travel > 8, 'after a hit, the hair flick: his left hand through the quiff: ' + JSON.stringify(p2.handL));
  assert.ok(p2.neck.snaps <= 2, 'and his neck eases through it: ' + p2.neck.snaps);
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('Antonio Stallion Jr.: on the roster; his mane, chain, horseshoe, hoop and curl; a pass blows a kiss and flings it back with a heart; a hit turns the lucky horseshoe upside down, and once he has smoothed his hair it rights itself', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'latinJr');
  assert.ok(me && me.name === 'Antonio Stallion Jr.', 'he is on the roster');
  json(await call('race_setup', { course: 'Victoria', character: 'latinJr', seed: 3 })); json(await call('race_start'));
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['neo-tuft', 'lsj-chain', 'lsj-shoe', 'lsj-shoe-gold', 'lsj-hoop', 'lsj-curl', 'lsj-arm', 'lsj-hand', 'lsj-heart']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions;
  for (const k of ['kiss', 'flip', 'smooth', 'luck', 'salsa', 'heart']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // (the horseshoe itself, turned over about its middle when his luck is out: 0 open end up, pi upside down)
  const over = async () => Math.abs(((await node('lsj-shoe-gold')).rotation || [0, 0, 0])[2]);   // (a rotation of zero is left out)
  json(await call('race_drive', { seconds: 3 }));
  assert.ok(await over() < 0.3, 'racing, the horseshoe hangs open end up: ' + await over());
  // a pass: his hand goes to his lips for the kiss, then flings it back over his shoulder
  json(await call('race_pose', { expression: 'pass', hold: 0.3 }));
  const m1 = json(await call('race_motion', { seconds: 2.5 })), p1 = Object.fromEntries(m1.probes.map(q => [q.probe, q]));
  assert.ok(p1.hand && p1.hand.travel > 6, 'a pass: the kiss and the fling: ' + JSON.stringify(p1.hand));
  // a hit: the horseshoe turns over (the luck spills out); out of it, his hand smooths the mane back and the horseshoe rights itself
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 }));
  json(await call('race_drive', { seconds: 0.6 }));
  assert.ok(await over() > 2.6, 'hit, the horseshoe turns upside down: ' + await over());
  const m2 = json(await call('race_motion', { seconds: 6 })), p2 = Object.fromEntries(m2.probes.map(q => [q.probe, q]));
  assert.ok(p2.hand && p2.hand.travel > 6, 'then the smoothing: his hand over the mane: ' + JSON.stringify(p2.hand));
  assert.ok(p2.neck.snaps <= 2, 'and his neck eases through it: ' + p2.neck.snaps);
  assert.ok(await over() < 0.3, 'and his luck is back, open end up: ' + await over());
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('Winston Irie Jr., the sound system: the tam, the locs, the speaker in his back and its rings; on a boost they stream behind him; a pass gets the wave; the winner drops it on the bar and a loser is quiet; his dragon races beside him; ?winston=0 races that cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'rastaJr');
  assert.ok(me && me.name === 'Winston Irie Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaDragonJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'rastaJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  for (const k of ['wij-tam', 'wib-tam', 'neo-tuft', 'wib-speaker', 'wib-rings', 'wij-arm']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  assert.equal((await node('wdj-locks')).name, 'wdj-locks', 'and Wyrmston Irie Jr. is on the grid beside him');
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising: no rings (a pad on the road may have sent some out already); a boost sends them streaming
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let quiet = false; for (let i = 0; i < 30 && !quiet; i++) { json(await call('race_drive', { seconds: 0.3 })); quiet = !(await seen('wib-rings')); }
  assert.ok(quiet, 'no rings while he cruises');
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.6 })); assert.ok(await seen('wib-rings'), 'a boost: rings of sound behind him');
  json(await call('race_drive', { seconds: 4 }));
  // a pass: the wave
  let wave = false; for (const t of [0.8, 0.6, 1.0, 0.8, 0.7, 0.9]) {   // (again, if he was in a spin just then; each in one go, so a slow machine cannot jump the beat)
    json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 1.5 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); json(await call('race_drive', { seconds: t })); if (wave = await seen('wij-arm')) break; }
  json(await call('race_pose', {})); assert.ok(wave, 'a pass gets the wave');
  // the cone moves, the locs swing, the neck eases
  json(await call('race_drive', { seconds: 2 })); const m = json(await call('race_motion', { seconds: 3 })), pb = k => m.probes.find(q => q.probe === k);
  for (const k of ['tam', 'hand', 'locTip', 'cone', 'neck']) assert.ok(pb(k), 'a probe on ' + k); assert.ok(pb('neck').snaps <= 2, 'his neck eases: ' + pb('neck').snaps);
  // the winner drops it, on and off with the bar; a loser is quiet
  const ring = async (n) => { let on = 0, off = 0; for (let i = 0; i < n; i++) { json(await call('race_drive', { seconds: 0.2 })); if (await seen('wib-rings')) on++; else off++; } return { on, off }; };
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 0.8 }));   // (his own party: the fix-up takes over 5.5 s after the line)
  const w = json(await call('race_motion', { seconds: 4 })).probes.find(q => q.probe === 'rings'); assert.ok(w.travel > 170 && await seen('wij-arm'), 'the winner drops it on the bar (the rings out and gone again, watched on every frame), a hand up: ' + JSON.stringify(w));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await ring(12); assert.equal(l.on, 0, 'a loser is quiet: ' + JSON.stringify(l));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?winston=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&winston=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?winston=0 page connected');
    await grid(); assert.equal((await node('wij-tam')).name, 'wij-tam', 'the first cut has its tam');
    assert.ok((await callRaw('scene_graph', { root: 'wib-speaker', depth: 0 })).isError, 'and no speaker');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?winston=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Chad Brody Jr., light: the hair, the flower, the shells, and nothing on his back; on a boost the hair streams, the flower spins and there is no water; a pass gets the shaka; a hit throws the hair and he tosses it back; ?chad=2 has the board and the wave as they were, ?chad=0 the first cut, and all three race the same, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'chadJr');
  assert.ok(me && me.name === 'Chad Brody Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadDragonJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'chadJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false, none = async (k) => !!(await callRaw('scene_graph', { root: k, depth: 0 })).isError;
  for (const k of ['neo-tuft', 'chj-hat', 'cbd-flower', 'chj-puka', 'chj-pineapple', 'chj-arm']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  assert.ok(await none('cbd-board') && await none('cbd-wave'), 'and no board, and no wave');
  // the same two seconds on all three cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), move = async (s) => { const o = {}; for (const q of json(await call('race_motion', { seconds: s })).probes) o[q.probe] = q.travel; return o; };
  // a boost: the flower spins (against the little turn it makes on every beat), the hair is thrown and streams
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let spin = 0, hair = 0; for (let k = 0; k < 4 && (spin < 40 || hair < 3); k++) { json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { boost: 'item' })); const m = await move(1.2); spin = Math.max(spin, m.spin); hair = Math.max(hair, m.hair); }
  assert.ok(spin > 40 && hair > 3, 'a boost: the flower spins, the hair streams: ' + [spin, hair]);
  // a pass: the shaka
  let shaka = false; for (let k = 0; k < 4 && !shaka; k++) {   // (again, if he was in a spin just then)
    json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 1.5 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); for (let i = 0; i < 12 && !shaka; i++) { json(await call('race_drive', { seconds: 0.15 })); shaka = await seen('chj-arm'); } }
  json(await call('race_pose', {})); assert.ok(shaka, 'a pass gets the shaka');
  // a hit: the hair is tossed back after it, and still nothing flies off him
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); const h = await move(5); assert.ok(h.hair > 6, 'a hit, and he tosses it back: ' + h.hair); assert.ok(await none('cbd-board'), 'and no board');
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let up = false; for (let i = 0; i < 10 && !up; i++) { json(await call('race_drive', { seconds: 0.3 })); up = await seen('chj-arm'); } assert.ok(up, 'the winner has a shaka up');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?chad=2 and ?chad=0, each on a page of its own: the cut that was live before, and the first; and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  for (const v of ['2', '0']) { const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    try {
      const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
      await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&chad=${v}`, { waitUntil: 'load', timeout: 180000 });
      for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
      assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?chad=' + v + ' page connected');
      await grid(); assert.equal((await node('chj-hat')).name, 'chj-hat', 'he has his hat, or his flower'); assert.equal(await none('cbd-board'), v === '0', v === '0' ? 'the first cut has no board' : 'the second has it');
      assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step, with ?chad=' + v);
      if (v === '2') { json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let wv = false; for (let k = 0; k < 5 && !wv; k++) { json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.8 })); wv = await seen('cbd-wave') && (await node('cbd-board')).position[1] < -3.5; } assert.ok(wv, 'and with ?chad=2 a boost still puts the board under him and stands the wave up'); }
      assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?chad=' + v);
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500)); }
});

await check('Daryl Diamond Jr., 1987: the jacket and the tape across it, the tie, the phone; a yell goes up on the tape and never over the road ahead; a hit lets the air out of his shoulders; a pass takes the call; the winner closes at a high; ?daryl=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'wallJr');
  assert.ok(me && me.name === 'Daryl Diamond Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'wallJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  const watch = async (seconds) => { const P = json(await call('race_motion', { seconds })).probes, o = {}; for (const q of P) o[q.probe] = q; return o; };   // (every frame of it, in one go)
  for (const k of ['neo-tuft', 'ddj-aviators', 'ddj-cigar', 'ddj-tie', 'ddj-arm', 'ddj-phone', 'ddx-jacket']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  assert.ok((await callRaw('scene_graph', { root: 'ddj-earpiece', depth: 0 })).isError, 'and no earpiece: it is 1987');
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  // passed: he yells SELL! three times: the word goes up on the tape and never over his head (again, if somebody hit him in the middle of it)
  let y = null; for (let k = 0; k < 6; k++) {
    json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.5 })); json(await call('race_pose', { expression: 'passed', hold: 4 })); y = await watch(4); json(await call('race_pose', {}));
    assert.equal(y.burst.travel, 0, 'no burst over the road: ' + JSON.stringify(y.burst)); if (y.shout.travel >= 100) break; }
  assert.ok(y.shout.travel >= 100, 'the yell goes up on the tape: ' + JSON.stringify(y.shout));
  // a hit: the air goes out of his shoulders (again, if he was flat already)
  let h = null; for (let k = 0; k < 4; k++) { json(await call('race_drive', { seconds: 4 })); json(await call('race_fx', { hit: 1 })); h = await watch(1.2); if (h.shoulders.travel > 0.6) break; }
  assert.ok(h.shoulders.travel > 0.6, 'the air goes out of his shoulders: ' + JSON.stringify(h.shoulders)); json(await call('race_drive', { seconds: 3 }));
  // a pass: he is on the phone about it (a finger in the other ear)
  let arm = false; for (let k = 0; k < 4 && !arm; k++) {   // (again, if he was in a spin just then)
    json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 1.5 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); arm = (await watch(2.4)).hand.travel > 2; }
  json(await call('race_pose', {})); assert.ok(arm, 'a pass takes the call');
  const m = await watch(3); assert.ok(m.neck.snaps <= 2, 'his neck eases: ' + m.neck.snaps);
  // the winner: SOLD! over his head now that there is no road to hide, the shoulders beating; a loser's are down and still
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 0.8 }));   // (his own party: the fix-up takes over 5.5 s after the line)
  const w = await watch(4); assert.ok(w.burst.travel >= 100 && w.shoulders.travel > 0.8, 'the winner: SOLD!, and the shoulders going: ' + JSON.stringify([w.burst, w.shoulders]));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await watch(2); assert.ok(l.burst.travel === 0 && l.shoulders.travel < 0.3, 'a loser is closed: ' + JSON.stringify([l.burst, l.shoulders]));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?daryl=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&daryl=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?daryl=0 page connected');
    await grid(); assert.equal((await node('ddj-earpiece')).name, 'ddj-earpiece', 'the first cut has its earpiece');
    assert.ok((await callRaw('scene_graph', { root: 'ddx-jacket', depth: 0 })).isError, 'and no jacket');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?daryl=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Kasi Jr., the second coat: the same man (shades, cans, high-top, arm) with a collar to his jacket and lamps down his tail; a boost sets the lamps off, a hit cuts them, the winner\'s go all the way and a loser\'s stay low; ?kasiJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'kasiJr');
  assert.ok(me && me.name === 'Kasi Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'kasiJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  const watch = async (seconds) => { const P = json(await call('race_motion', { seconds })).probes, o = {}; for (const q of P) o[q.probe] = q; return o; };   // (every frame of it, in one go)
  for (const k of ['neo-tuft', 'kj-shades', 'kj-cans', 'kj-arm', 'kjx-collar']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  // a boost: the lamps go with the beat (again, if somebody had just knocked his power out)
  let b0 = null; for (let k = 0; k < 4; k++) { json(await call('race_drive', { seconds: 3 })); json(await call('race_fx', { boost: 'item' })); b0 = await watch(1.5); if (b0.lamps.travel > 60) break; }
  assert.ok(b0.lamps.travel > 60, 'a boost: the lamps: ' + JSON.stringify(b0.lamps));
  const m = await watch(3); assert.ok(m.neck.snaps <= 2 && m.shades, 'his neck eases: ' + m.neck.snaps);
  // a hit: the power is out at once, before the first frame watched, and comes back on a strong beat about four seconds later: that return is what is seen here (never cut, it would not move at all)
  json(await call('race_fx', { hit: 1 })); const h = await watch(6.5); assert.ok(h.power.travel >= 90, 'a hit cuts his power, and it comes back: ' + JSON.stringify(h.power));
  // the winner's lamps, and a loser's
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 0.8 }));   // (his own party: the fix-up takes over 5.5 s after the line)
  const w = await watch(4); assert.ok(w.lamps.travel > 200, 'the winner: every lamp, every beat: ' + JSON.stringify(w.lamps));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await watch(2); assert.ok(l.lamps.travel < w.lamps.travel / 2, 'a loser has no party: ' + JSON.stringify(l.lamps));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?kasiJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&kasiJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?kasiJr=0 page connected');
    await grid(); assert.equal((await node('kj-shades')).name, 'kj-shades', 'the first cut has its shades');
    assert.ok((await callRaw('scene_graph', { root: 'kjx-collar', depth: 0 })).isError, 'and its painted collar');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?kasiJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Oga Tunde Jr., the great robe: the same man (fila, agbada, coral and its tag, his two arms) in better cloth; his sleeves swing on the road, a hit knocks his fila, the winner\'s hands are up and a loser\'s stay in; ?naijaJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'naijaJr');
  assert.ok(me && me.name === 'Oga Tunde Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'naijaJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  const watch = async (seconds) => { const P = json(await call('race_motion', { seconds })).probes, o = {}; for (const q of P) o[q.probe] = q; return o; };   // (every frame of it, in one go)
  for (const k of ['ntj-fila', 'ntj-agbada', 'ntj-coral', 'ntj-tag', 'ntj-arm-r', 'ntj-arm-l']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  const m = await watch(3); assert.ok(m.sleeves.travel > 4, 'the sleeves swing: ' + JSON.stringify(m.sleeves)); assert.ok(m.neck.snaps <= 2, 'his neck eases: ' + m.neck.snaps);
  // a hit: the cap goes up, comes down over his eyes, and is pushed back
  json(await call('race_fx', { hit: 1 })); const h = await watch(4); assert.ok(h.fila.travel > 1.5, 'a hit knocks the fila: ' + JSON.stringify(h.fila));
  // the winner's hands, pumped in turn, and a loser's
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 0.8 }));   // (his own party: the fix-up takes over 5.5 s after the line)
  const w = await watch(4); assert.ok(w.handR.travel > 10 && w.handL.travel > 10, 'the winner: both hands: ' + JSON.stringify([w.handR, w.handL]));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await watch(2); assert.ok(l.handR.travel < w.handR.travel / 4, 'a loser has no party: ' + JSON.stringify(l.handR));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?naijaJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&naijaJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?naijaJr=0 page connected');
    await grid(); assert.equal((await node('ntj-agbada')).name, 'ntj-agbada', 'the first cut has its robe');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!(await watch(0.2)).sleeves, 'and nothing of the new one');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?naijaJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Sheikh Tariq Jr., the falconer: the same man and the same bird (shemagh, bisht, perch, falcon, gauntlet) better made; when the falcon flies its wings open and its hood comes off to wait on his shoulder; on a win it soars and on a loss it stays; ?sheikhJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'sheikhJr');
  assert.ok(me && me.name === 'Sheikh Tariq Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'sheikhJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  const watch = async (seconds) => { const P = json(await call('race_motion', { seconds })).probes, o = {}; for (const q of P) o[q.probe] = q; return o; };   // (every frame of it, in one go)
  for (const k of ['skj-shemagh', 'skj-bisht', 'skj-perch', 'skj-bird', 'skj-falcon', 'skj-arm']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  const m = await watch(3); assert.ok(m.neck.snaps <= 2, 'his neck eases: ' + m.neck.snaps);
  // a hit: the falcon is knocked up off his shoulder, wings flailing
  json(await call('race_fx', { hit: 1 })); const h = await watch(4); assert.ok(h.wings.travel > 10 && h.falcon.travel > 5, 'a hit: ' + JSON.stringify([h.wings, h.falcon]));
  // a win: it soars over him, wings open, and its hood waits on his shoulder; a loss: it stays where it is
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  json(await call('race_drive', { seconds: 2.5 })); const w = await watch(5);   // (watched across the line, a little over a second on: the wings open and the hood comes off as he crosses it)
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); assert.ok(w.falcon.travel > 15 && w.wings.travel > 10, 'the winner: the falcon soars: ' + JSON.stringify([w.falcon, w.wings])); assert.ok(w.hood.travel >= 9, 'its hood comes off: ' + JSON.stringify(w.hood));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await watch(2); assert.ok(l.falcon.travel < w.falcon.travel / 3, 'a loser\'s falcon keeps him company: ' + JSON.stringify(l.falcon));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?sheikhJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&sheikhJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?sheikhJr=0 page connected');
    await grid(); assert.equal((await node('skj-falcon')).name, 'skj-falcon', 'the first cut has its falcon');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!(await watch(0.2)).wings, 'and nothing of the new one');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?sheikhJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Salty Jr., the tugboat stern: Salty from the front (cap, pipe, telescope, squeeze-box, both arms), the back of his old boat from behind; the screw turns, a boost boils the water and it is gone within the second, a hit rings the bell and knocks the lamp, and he puts it right; ?sailorJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'sailorJr');
  assert.ok(me && me.name === 'Salty Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'sailorJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  const watch = async (seconds) => { const P = json(await call('race_motion', { seconds })).probes, o = {}; for (const q of P) o[q.probe] = q; return o; };   // (every frame of it, in one go)
  for (const k of ['sj-cap', 'sj-pipe', 'sj-scope', 'sj-squeezebox', 'sj-arm-right', 'sj-arm-left', 'stx-stern', 'stx-brass', 'stx-foam']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  const m = await watch(2); assert.ok(m.screw.travel > 8, 'the screw turns: ' + JSON.stringify(m.screw)); assert.ok(m.neck.snaps <= 2, 'his neck eases: ' + m.neck.snaps);
  // a boost: the water boils up (again, if somebody had just knocked him spinning)
  let b0 = null; for (let k = 0; k < 4; k++) { json(await call('race_drive', { seconds: 3 })); json(await call('race_fx', { boost: 'item' })); b0 = await watch(1); if (b0.water.travel > 50) break; }
  assert.ok(b0.water.travel > 50, 'a boost: the water: ' + JSON.stringify(b0.water));
  // and when the boost is over it falls away inside a second (frame by frame: from the moment it starts to go, a second later it has stopped going, and nearly all of it went)
  let gone = null; for (let k = 0; k < 5 && !gone; k++) { json(await call('race_fx', { boost: 'item' })); const s = json(await call('race_motion', { seconds: 5, series: true })).probes.find(q => q.probe === 'water').speedSeries;
    for (let i = 20; i < s.length - 62; i++) if (s[i] > 200 && s.slice(i - 10, i).every(v => v < 60)) { gone = { went: s.slice(i, i + 60).reduce((x, y) => x + y / 60, 0), left: Math.max(...s.slice(i + 58, i + 61)) / s[i] }; if (gone.went > 95 || gone.left > 0.05) gone = null; else break; } }   // (a second boost on top of the first is not a fall: look again)
  assert.ok(gone && gone.went > 60 && gone.left < 0.05, 'the water is gone within the second: ' + JSON.stringify(gone));
  // a hit: the bell swings, the lamp is knocked crooked and put right
  json(await call('race_fx', { hit: 1 })); const h = await watch(9); assert.ok(h.bell.travel > 8 && h.lamp.travel > 8, 'a hit: ' + JSON.stringify([h.bell, h.lamp]));
  assert.ok(Math.abs((await watch(0.1)).lamp.travel) < 1.5, 'and the lamp is still again');
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); const w = await watch(3); assert.ok(w.screw.travel > 8, 'the winner\'s screw: ' + JSON.stringify(w.screw));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?sailorJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&sailorJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?sailorJr=0 page connected');
    await grid(); assert.equal((await node('sj-collar')).name, 'sj-collar', 'the first cut has its collar');
    assert.ok((await callRaw('scene_graph', { root: 'stx-stern', depth: 0 })).isError, 'and no boat');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?sailorJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Director Park Jr., light: the suit, the glasses, the hair, and nothing on his back; he seats his glasses for whoever he passes, a hit has him comb his parting, the winner flicks his card; ?parkExecJr=2 has the checklist as it was and its list is this race, ?parkExecJr=0 is the first cut, and all three race the same, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'parkExecJr');
  assert.ok(me && me.name === 'Director Park Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'parkExecJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false, none = async (k) => !!(await callRaw('scene_graph', { root: k, depth: 0 })).isError;
  for (const k of ['pxj-hair', 'pxj-glasses', 'pxj-tie', 'pxj-badge', 'pxj-arm', 'pxj-card']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  for (const k of ['pkx-board', 'pkx-page', 'pkx-arm-left', 'pkx-clipboard']) assert.ok(await none(k), 'and no ' + k);
  // the same two seconds on all three cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // a hit: his hair is knocked about, and his hand comes out to put it right
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 3 })); json(await call('race_fx', { hit: 1 })); let comb = false; for (let i = 0; i < 30 && !comb; i++) { json(await call('race_drive', { seconds: 0.25 })); comb = await seen('pxj-arm'); } assert.ok(comb, 'after a hit he puts himself right');
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 4, 'his neck eases: ' + neck.snaps);
  // a win: the card, flicked to the camera on the downbeat of every other bar
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let card = false; for (let i = 0; i < 40 && !card; i++) { json(await call('race_drive', { seconds: 0.2 })); card = await seen('pxj-card'); } assert.ok(card, 'and flicks his card');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?parkExecJr=2 and ?parkExecJr=0, each on a page of its own: the cut that was live before, and the first; and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  for (const v of ['2', '0']) { const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    try {
      const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
      await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&parkExecJr=${v}`, { waitUntil: 'load', timeout: 180000 });
      for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
      assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?parkExecJr=' + v + ' page connected');
      await grid(); assert.equal((await node('pxj-glasses')).name, 'pxj-glasses', 'he has his glasses'); assert.equal(await none('pkx-board'), v === '0', v === '0' ? 'the first cut has no clipboard' : 'the second has it');
      assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step, with ?parkExecJr=' + v);
      if (v === '2') { const list = async () => json(await call('scene_graph', { root: 'pkx-ledger', depth: 1 })).root.children[0].name; assert.equal((await list()).split('|').length, 5, 'five names on it: ' + await list()); json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let l = ''; for (let k = 0; k < 14 && !/=1/.test(l); k++) { json(await call('race_drive', { seconds: 1 })); l = await list(); } assert.match(l, /=1/, 'and with ?parkExecJr=2 he still ticks them off: ' + l); }
      assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?parkExecJr=' + v);
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500)); }
});

await check('Wei Long Jr., the brush: the plaited braid and the brush at the end of it, his cap, his palm; on a boost the point goes down to the road once and leaves one stroke, gone within the second though the boost runs on; a pass leaves a dot; the winner bows; ?weiLongJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'weiLongJr');
  assert.ok(me && me.name === 'Wei Long Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'weiLongJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  for (const k of ['wlj-cap', 'wlj-braid', 'wlj-arm', 'wbx-braid', 'wbx-ink']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // a boost: the ink is there (its probe jumps to 100 and falls to nothing), and inside a second and a quarter of the first of it there is none
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let ink = null;
  for (let k = 0; k < 8 && !ink; k++) { json(await call('race_drive', { seconds: 3 })); if (await seen('wbx-ink')) continue; json(await call('race_fx', { boost: 'item' })); let n = 0, first = -1, last = -1; for (; n < 18; n++) { json(await call('race_drive', { seconds: 0.1 })); if (await seen('wbx-ink')) { if (first < 0) first = n; last = n; } } if (first >= 0 && first < 5 && last - first < 14) ink = { first, last }; }
  assert.ok(ink && ink.last - ink.first <= 12, 'one stroke, and it is gone: ' + JSON.stringify(ink));
  // a pass: the palm, and the dot
  let dot = false, palm = false; for (let k = 0; k < 6 && !(dot && palm); k++) { json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.4 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); for (let i = 0; i < 16; i++) { json(await call('race_drive', { seconds: 0.12 })); dot = dot || await seen('wbx-ink'); palm = palm || await seen('wlj-arm'); } }
  json(await call('race_pose', {})); assert.ok(dot && palm, 'a pass: the palm, and the dot: ' + [palm, dot]);
  json(await call('race_fx', { hit: 1 })); const m = json(await call('race_motion', { seconds: 4 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 3, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let bow = false; for (let i = 0; i < 12 && !bow; i++) { json(await call('race_drive', { seconds: 0.25 })); bow = await seen('wlj-arm'); } assert.ok(bow, 'the winner bows, palm up');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?weiLongJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&weiLongJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?weiLongJr=0 page connected');
    await grid(); assert.equal((await node('wlj-cap')).name, 'wlj-cap', 'the first cut has his cap');
    assert.ok(!!(await callRaw('scene_graph', { root: 'wbx-braid', depth: 0 })).isError, 'and no brush');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?weiLongJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Sid Spitfire Jr., the leather jacket: the jacket and the mohawk all race and no guitar; he takes the lead and plays it, three seconds at most, and puts it away; he wins and plays; he loses and smashes it in two swings, his hands staying on his arms; ?punkJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'punkJr');
  assert.ok(me && me.name === 'Sid Spitfire Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'punkJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  for (const k of ['spj-mohawk', 'spj-ears', 'spj-arm-right', 'spj-arm-left', 'spk-jacket', 'spk-guitar']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  assert.ok(await seen('spk-jacket') && await seen('spj-mohawk'), 'the jacket and the crest are on'); assert.ok(!(await seen('spk-guitar')), 'and no guitar in the race');
  // he takes the lead: out it comes, for three seconds at the very most, and then it stays away
  let lick = null; for (let k = 0; k < 4 && !lick; k++) { json(await call('race_warp', { to: 0.2, you: 'back', spread: 80 })); json(await call('race_drive', { seconds: 9 })); json(await call('race_drive', { seconds: 7 })); json(await call('race_warp', { to: 0.3, you: 'front', spread: 80 })); let first = -1, last = -1; for (let n = 0; n < 40; n++) { json(await call('race_drive', { seconds: 0.2 })); if (await seen('spk-guitar')) { if (first < 0) first = n; last = n; } } if (first >= 0) lick = { first, last }; }
  assert.ok(lick && lick.last - lick.first <= 15, 'a lick for the lead, three seconds at most: ' + JSON.stringify(lick));
  // he loses: two swings and no more (the probe steps ten units for each), and neither hand leaves the end of its arm
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  const l = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(l.you.place > 1, 'he loses: ' + l.you.place);
  const m = json(await call('race_motion', { seconds: 7, series: true })), P = n => m.probes.find(q => q.probe === n); assert.equal(P('smash').speedSeries.filter(v => v > 300).length, 2, 'two swings');
  for (const h of ['handR', 'handL']) assert.ok(Math.max(...P(h).speedSeries) < 1200 && P(h).travel < 260, h + ' stays on his arm: ' + [Math.max(...P(h).speedSeries), P(h).travel]);
  // he wins: he plays
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let play = false; for (let i = 0; i < 12 && !play; i++) { json(await call('race_drive', { seconds: 0.25 })); play = await seen('spk-guitar'); } assert.ok(play, 'the winner plays');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?punkJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&punkJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?punkJr=0 page connected');
    await grid(); assert.equal((await node('spj-mohawk')).name, 'spj-mohawk', 'the first cut has his mohawk');
    for (const k of ['spk-jacket', 'spk-guitar']) assert.ok(!!(await callRaw('scene_graph', { root: k, depth: 0 })).isError, 'and no ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?punkJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Kenji Tachibana Jr., the lacquer: his armour, his face guard, his crescent and his sword, and no banner; the plates hang on their silk and settle; a pass is one draw and the blade is home again; hit, the crescent spins and he sets it level; the winner bows; ?samuraiJr=2 has the narrow banner and ?samuraiJr=0 is the first cut, and all three race the same race, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'samuraiJr');
  assert.ok(me && me.name === 'Kenji Tachibana Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'samuraiJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false, gone = async (k) => !!(await callRaw('scene_graph', { root: k, depth: 0 })).isError;
  const own = ['ktj-kabuto', 'ktj-kabuto-mesh', 'ktj-crescent', 'ktj-saya', 'ktj-hilt', 'ktj-blade'];
  for (const k of [...own, 'kzn-armour', 'kzn-guard']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  assert.ok(await gone('kzn-banner'), 'and no banner'); assert.ok(await seen('kzn-armour') && !(await seen('ktj-blade')), 'the armour is on, the blade is in');
  // the same two seconds on all three cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // the plates and the tassels move, and stay by him
  { const m = json(await call('race_motion', { seconds: 6, series: true })); for (const k of ['plates', 'tassels']) { const q = m.probes.find(q => q.probe === k); assert.ok(q.travel > 1 && Math.max(...q.speedSeries) < 60, k + ' hang and settle: ' + [q.travel, Math.max(...q.speedSeries)]); } }
  // a pass: one draw. The blade is out for an instant and home again
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let out = 0, back = false;
  for (let k = 0; k < 5 && !out; k++) { json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.4 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); for (let i = 0; i < 80; i++) { json(await call('race_drive', { seconds: 0.034 })); const b = await seen('ktj-blade'); if (b) out++; else if (out) { back = true; if (i > 70) break; } } }
  json(await call('race_pose', {})); assert.ok(out > 0 && out <= 6 && back, 'one draw, and the blade is home: ' + [out, back]);
  // hit: the crescent goes round on its pin, and he puts it right
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); const m = json(await call('race_motion', { seconds: 7 })), cr = m.probes.find(q => q.probe === 'crescent'), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(cr.travel > 15, 'the crescent spins: ' + cr.travel); assert.ok(neck.snaps <= 3, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let bow = 0; { const w = json(await call('race_motion', { seconds: 4 })).probes.find(q => q.probe === 'neck'); bow = w.travel; } assert.ok(bow > 0.6, 'the winner bows: ' + bow);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // the other two, each on a page of its own
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  for (const q of [2, 0]) {
    const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
    try {
      const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
      await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&samuraiJr=${q}`, { waitUntil: 'load', timeout: 180000 });
      for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
      assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?samuraiJr=' + q + ' page connected');
      await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'it has his ' + k);
      if (q === 2) assert.equal((await node('kzn-banner')).name, 'kzn-banner', 'the banner, when it is asked for'); else for (const k of ['kzn-armour', 'kzn-guard', 'kzn-banner']) assert.ok(await gone(k), 'the first cut has no ' + k);
      assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step, with ?samuraiJr=' + q);
      assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?samuraiJr=' + q);
    } finally { await b.close(); }
    for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500)); }
});

await check('Ankhamun, the goldsmith\'s work: the same racer in better materials, his nemes, his collar and his cobra where they were; his light still follows the music, goes out when he is hit and comes back; the cobra tastes the air; he wins with the crook and the flail; ?pharaoh=0 is the first cut, and both race the same race, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'pharaoh');
  assert.ok(me && me.name === 'Ankhamun', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'pharaoh', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  const own = ['pha-nemes', 'pha-uraeus', 'pha-collar', 'pha-arm-r', 'pha-arm-l', 'pha-ankh', 'pha-crook', 'pha-flail'];
  for (const k of own) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he is made of may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), probe = (m, n) => m.probes.find(q => q.probe === n);
  // his light moves with the beat (ten units for one of light), and the cobra puts its tongue out now and then
  { const m = json(await call('race_motion', { seconds: 10 })); assert.ok(probe(m, 'light').travel > 8, 'his light follows the beat: ' + probe(m, 'light').travel); assert.ok(probe(m, 'tongue').travel > 10, 'the cobra tastes the air: ' + probe(m, 'tongue').travel); }
  // hit: the torches go out and are lit again (all the way down and up), and his neck eases
  json(await call('race_fx', { hit: 1 })); { const m = json(await call('race_motion', { seconds: 6, series: true })), v = probe(m, 'light'); assert.ok(v.travel > 6, 'out, and lit again: ' + v.travel); assert.ok(probe(m, 'uraeus').travel > 2, 'the headcloth is knocked askew and set straight: ' + probe(m, 'uraeus').travel); assert.ok(probe(m, 'neck').snaps <= 3, 'his neck eases: ' + probe(m, 'neck').snaps); }
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let held = false; for (let i = 0; i < 16 && !held; i++) { json(await call('race_drive', { seconds: 0.25 })); held = await seen('pha-crook') && await seen('pha-flail'); } assert.ok(held, 'the crook and the flail');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?pharaoh=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&pharaoh=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?pharaoh=0 page connected');
    await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'the first cut has his ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!probe(json(await call('race_motion', { seconds: 1 })), 'light'), 'it is the first cut: no probe of the new');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?pharaoh=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Nikandros, the armourer\'s work: the same racer in better materials, his helmet, his cuirass and his shield where they were; his bronze still heats with the music; the crest leans back as he gets up to speed; hit, the helmet comes round and he turns it back; he wins with the spear and the shield; ?spartan=0 is the first cut, and both race the same race, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'spartan');
  assert.ok(me && me.name === 'Nikandros', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'spartan', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  const own = ['spa-helmet', 'spa-braids', 'spa-cuirass', 'spa-shield', 'spa-arm-r', 'spa-arm-l', 'spa-spear'];
  for (const k of own) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he is made of may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), probe = (m, n) => m.probes.find(q => q.probe === n);
  // the forge keeps time (ten units for one of heat), and the horsehair is on its springs
  { const m = json(await call('race_motion', { seconds: 8 })); assert.ok(probe(m, 'heat').travel > 8, 'his bronze heats with the beat: ' + probe(m, 'heat').travel); assert.ok(probe(m, 'crest').travel > 6, 'the crest leans and comes back: ' + probe(m, 'crest').travel); }
  json(await call('race_fx', { hit: 1 })); { const m = json(await call('race_motion', { seconds: 6 })); assert.ok(probe(m, 'heat').travel > 4, 'cold, and lit again: ' + probe(m, 'heat').travel); assert.ok(probe(m, 'neck').snaps <= 3, 'his neck eases: ' + probe(m, 'neck').snaps); }
  // (the spear goes up for half a second, on a beat of his record: a quarter second's look can miss it, so he may win up to three times)
  let held = false; for (let n = 0; n < 3 && !held; n++) { await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
    const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); for (let i = 0; i < 20 && !held; i++) { json(await call('race_drive', { seconds: 0.2 })); held = await seen('spa-spear') && await seen('spa-shield'); } }
  assert.ok(held, 'the spear and the shield');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?spartan=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&spartan=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?spartan=0 page connected');
    await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'the first cut has his ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!probe(json(await call('race_motion', { seconds: 1 })), 'heat'), 'it is the first cut: no probe of the new');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?spartan=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Bataar Khan, the court\'s workshops: the same racer in better materials, his hat, his plates, his ribbons and his fiddle where they were; his gold still gallops with the music; his ribbons stream in a gallop; hit, the hat drops over his eyes and he pushes it up; he wins with his arms spread wide; ?khan=0 is the first cut, and both race the same race, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'khan');
  assert.ok(me && me.name === 'Bataar Khan', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'khan', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  const own = ['khn-hat', 'khn-hat-fur', 'khn-strands', 'khn-deel', 'khn-gear', 'khn-fiddle', 'khn-bow', 'khn-arm-r', 'khn-arm-l'];
  for (const k of own) assert.equal((await node(k)).name, k, 'he has his ' + k);
  assert.equal((await node('kbn-fringe')).name, 'kbn-fringe', 'the brim has its fringe');
  // the same two seconds on both cuts, for the end of the check: nothing he is made of may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), probe = (m, n) => m.probes.find(q => q.probe === n);
  // the herd keeps time (ten units for one of light); a gallop throws the ribbons back
  { const m = json(await call('race_motion', { seconds: 8 })); assert.ok(probe(m, 'light').travel > 8, 'his gold follows the beat: ' + probe(m, 'light').travel); }
  json(await call('race_fx', { boost: 'item' })); { const m = json(await call('race_motion', { seconds: 3 })); assert.ok(probe(m, 'ribbon').travel > 5, 'the ribbons stream: ' + probe(m, 'ribbon').travel); }
  json(await call('race_fx', { hit: 1 })); { const m = json(await call('race_motion', { seconds: 6 })); assert.ok(probe(m, 'hat').travel > 1.5, 'the hat drops, and goes back: ' + probe(m, 'hat').travel); assert.ok(probe(m, 'neck').snaps <= 3, 'his neck eases: ' + probe(m, 'neck').snaps); }
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let wide = false; for (let i = 0; i < 16 && !wide; i++) { json(await call('race_drive', { seconds: 0.25 })); wide = await seen('khn-arm-r') && await seen('khn-arm-l'); } assert.ok(wide, 'the eagle dance');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?khan=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&khan=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?khan=0 page connected');
    await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'the first cut has his ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!probe(json(await call('race_motion', { seconds: 1 })), 'light'), 'it is the first cut: no probe of the new');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?khan=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Kwon Jun-seo, the stylist: the same racer in better materials, his jacket, headphones, hoop, heart and arms where they were; knocked, the front of his hair falls over his eyes and the flick throws it back; ?junseo=0 is the first cut, and both race the same race, step for step', async () => {
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'junseo', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, probe = (m, n) => m.probes.find(q => q.probe === n);
  const own = ['neo-tuft', 'kwn-jacket', 'kwn-phones', 'kwn-hoop', 'kwn-hoop-ring', 'kwn-heart', 'kwn-arm-r', 'kwn-arm-l'];
  await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'he has his ' + k);
  for (const k of ['kwb-hair-ink', 'kwb-phones-ink', 'kwb-hoop-ink']) assert.ok((await node(k)).name === k && (await node(k)).visible !== false, 'the Neo line round it: ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he is made of may touch the race
  const mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]), at = mark(json(await call('race_drive', { seconds: 2 })));
  // (how much of the hair is over his eyes, ten for all of it: nothing while he races; down with a knock; back up with the flick)
  const fringe = async () => (await node('kwb-hair-state')).position[0];
  assert.ok(Math.abs(await fringe()) < 0.5, 'racing, his hair is up: ' + await fringe());
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.1 })); { const p = (await node('kwb-hair-state')).position; assert.ok(p[0] > p[1] + 0.8, 'the ends come after the roots: ' + p); }
  let low = 0; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.25 })); low = Math.max(low, await fringe()); } assert.ok(low > 7, 'knocked, it falls over his eyes: ' + low);
  let up = 9; for (let i = 0; i < 24 && Math.abs(up) > 0.6; i++) { json(await call('race_drive', { seconds: 0.5 })); up = await fringe(); } assert.ok(Math.abs(up) < 0.6, 'and the flick puts it back: ' + up);
  { const m = json(await call('race_motion', { seconds: 3 })); assert.ok(probe(m, 'neck').snaps <= 3, 'his neck eases: ' + probe(m, 'neck').snaps); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?junseo=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&junseo=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?junseo=0 page connected');
    await grid(); for (const k of own) assert.equal((await node(k)).name, k, 'the first cut has his ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.ok(!probe(json(await call('race_motion', { seconds: 1 })), 'fringe'), 'it is the first cut: no probe of the new');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?junseo=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});
await check('The pen: Nikandros, Sheikh Tariq, Oga Tunde, Ankhamun and Kenji each have the Neo line round what they wear and carry, and it goes where the thing itself goes', async () => {
  const has = { spartan: ['spa-helmet', 'spa-cuirass', 'neo-tuft', 'spa-shield'], sheikhJr: ['skj-shemagh', 'skj-bisht', 'skj-falcon'], naijaJr: ['ntj-agbada', 'ntj-fila-cloth', 'ntj-coral'], pharaoh: ['pha-nemes', 'pha-collar', 'pha-uraeus'], samuraiJr: ['ktj-crescent', 'ktj-kabuto-mesh', 'kzn-armour', 'kzn-guard', 'ktj-hilt'] };
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const id of Object.keys(has)) {
    json(await call('race_setup', { course: 'Victoria', character: id, seed: 3, rivals: ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'] })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); }
    json(await call('race_drive', { seconds: 1 }));
    for (const k of has[id]) { const p = await node('pen-' + k); assert.equal(p.name, 'pen-' + k, id + ' has the line round his ' + k); assert.ok(p.visible !== false, 'and it is drawn: ' + k); }
  }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors: every shader is one the pen knows');
});
await check('Sledge Ruckus: on the roster with his own rows; his stacks belch fire on the beat and roar into a column on a boost; a pass raises a fist of flame; a hit blows them out in black smoke, soots his face, and he coughs and wipes it off; only the winner plays the air solo', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'sledge');
  assert.ok(me && me.name === 'Sledge Ruckus', 'he is on the roster');
  // Race the field this check was written against (as Kwon Jun-seo's does): a racer added to the roster changes the shuffle, and with it when he passes and is hit.
  const rivals = ['vinnyCorvo', 'bead', 'desi', 'tonyGuido', 'rastaDragon'];
  json(await call('race_setup', { course: 'Victoria', character: 'sledge', seed: 3, rivals }));
  try { json(await call('race_start')); }
  finally { json(await call('race_setup', { rivals: null })); }
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['sdg-jacket', 'sdg-goggles', 'sdg-stacks', 'sdg-flame-l', 'sdg-flame-r', 'sdg-flame-fist', 'sdg-hubcap', 'sdg-lizard', 'sdg-frill', 'sdg-smoke', 'sdg-arm-r', 'sdg-arm-l']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions;
  for (const k of ['horns', 'cough', 'sooty', 'solo', 'rev', 'fist', 'column']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // a stack's fire: its flame's length is the mesh's y scale (and it is hidden when the fire is out)
  const fire = async (k) => { const n = await node('sdg-flame-' + k); return n.visible === false ? 0 : (n.scale ? n.scale[1] : 1); };
  json(await call('race_drive', { seconds: 2 }));
  let lo = 99, hi = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.09 })); const f = await fire('l'); lo = Math.min(lo, f); hi = Math.max(hi, f); }
  assert.ok(hi > 1.2 && hi - lo > 0.6, 'cruising, his left stack belches fire on the beat: ' + JSON.stringify({ lo, hi }));
  // a boost: a column of flame out of both stacks, and the horns thrown at the sky
  json(await call('race_fx', { boost: 'item' }));
  let hR = 0; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.1 })); hR = Math.max(hR, (await node('sdg-hand-r')).position[1]); }
  const col = [await fire('l'), await fire('r')]; assert.ok(col[0] > 5 && col[1] > 5, 'a boost roars into a column of flame: ' + JSON.stringify(col));
  assert.ok(hR > 7, 'and his right hand throws the horns at the sky: ' + hR);
  for (let i = 0; i < 16 && (await fire('l')) > 4; i++) json(await call('race_drive', { seconds: 0.5 }));
  assert.ok((await fire('l')) < 4, 'the boost over, the column dies back');
  // a pass: on the next beat a fist goes up at his side, a flame bursting off it
  // (each pass is driven in one go: between calls a slow machine lets the record run on, and the beat the fist waits for is jumped)
  let fist = 0, up = 0; for (const s of [0.65, 0.5, 0.8]) {
    json(await call('race_pose', { expression: 'pass', hold: 2 })); json(await call('race_drive', { seconds: s }));
    const f = await node('sdg-flame-fist'); if (f.visible !== false) fist = Math.max(fist, f.scale ? f.scale[1] : 0);
    up = Math.max(up, (await node('sdg-hand-l')).position[1], (await node('sdg-hand-r')).position[1]); if (fist > 1.5 && up > 6.5) break;
    json(await call('race_pose', { expression: 'rest', hold: 3.4 })); json(await call('race_drive', { seconds: 3.4 })); }
  assert.ok(fist > 1.5 && up > 6.5, 'a pass: the fist of flame: ' + JSON.stringify({ fist, up }));
  // a hit: the fire blown out and black smoke; then, once he has stopped, the coughing and the soot on his face, and his left hand wipes it off
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 }));
  json(await call('race_drive', { seconds: 0.5 }));
  assert.ok((await fire('l')) === 0 && (await fire('r')) === 0, 'hit, the fire is blown out');
  const d = json(await call('race_drive', { seconds: 3.5 })), faces = d.you.expressions || {};
  assert.ok((faces.cough || 0) > 0.2 && (faces.sooty || 0) > 0.2, 'sooty and coughing: ' + JSON.stringify(faces));
  const m = json(await call('race_motion', { seconds: 4 })), P = Object.fromEntries(m.probes.map(q => [q.probe, q]));
  assert.ok(P.handL.travel > 5, 'then the wipe: his left hand across his face: ' + JSON.stringify(P.handL));
  assert.ok(P.neck.snaps <= 2, 'and his neck eases through it: ' + P.neck.snaps);
  const after = json(await call('race_drive', { seconds: 1.5 })).you.expressions || {};
  assert.ok(!after.sooty && !after.cough, 'and the soot is gone: ' + JSON.stringify(after));
  // the winner plays the air solo, flames on the beat; a loser's fire goes out and his arms stay down
  json(await call('race_setup', { course: 'Victoria', character: 'sledge', seed: 3, rivals }));
  try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); }
  json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins');
  r = json(await call('race_drive', { seconds: 4 }));
  assert.ok((r.you.expressions || {}).solo > 1, 'the winner wails through his air solo: ' + JSON.stringify(r.you.expressions));
  let wf = 0; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.11 })); wf = Math.max(wf, await fire('l'), await fire('r')); }
  assert.ok(wf > 1.5, 'with fire on the beat: ' + wf);
  json(await call('race_setup', { course: 'Victoria', character: 'sledge', seed: 3, rivals }));
  try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); }
  json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place);
  json(await call('race_drive', { seconds: 3 }));
  let lf = 0, arms = false; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.11 })); lf = Math.max(lf, await fire('l'), await fire('r'));
    arms = arms || (await node('sdg-arm-r')).visible !== false || (await node('sdg-arm-l')).visible !== false; }
  assert.ok(lf === 0 && !arms, 'a loser: no fire and no gestures: ' + JSON.stringify({ lf, arms }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('Leif Laserbeard Jr., the laser beard: helm, goggles, plaits and shield; on a boost the goggles come down and the plaits burn like jets; a pass raises the horn; a hit blows the helm off and it lands again; the winner lights the sky and a loser goes dark; ?leif=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'vikingJr');
  assert.ok(me && me.name === 'Leif Laserbeard Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'vikingJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, at0 = n => n.position || [0, 0, 0], seen = async (k) => (await node(k)).visible !== false;
  for (const k of ['vkj-beard', 'vkj-braids', 'vkj-goggles', 'vkj-lens', 'vlb-helm', 'vlb-shield', 'vlb-beam', 'vkj-arm', 'vkj-horn']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions; for (const k of ['goggles', 'skal']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising: the goggles are parked, the beams are out (a pad on the road may have lit them already)
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let up = null; for (let i = 0; i < 30; i++) { json(await call('race_drive', { seconds: 0.3 })); if (!(await seen('vlb-beam'))) { up = at0(await node('vkj-goggles')); if (up[1] > 0.6) break; } }
  assert.ok(up && up[1] > 0.6, 'the goggles parked on the helm: ' + JSON.stringify(up));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.6 }));
  const dn = at0(await node('vkj-goggles')); assert.ok(Math.abs(dn[1]) < 0.25 && await seen('vlb-beam'), 'a boost: the goggles down, the jets lit: ' + JSON.stringify(dn));
  json(await call('race_drive', { seconds: 4 }));
  // a pass: the horn goes up
  // (again, if he was in a spin or busy with one of his own just then; each driven in one go: between calls a slow machine lets the record run on, and the beat he raises it on is jumped)
  let horn = false; for (const t of [0.8, 0.6, 1.0, 0.8, 0.7, 0.9]) {
    json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 1.5 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); json(await call('race_drive', { seconds: t })); if (horn = await seen('vkj-horn')) break; }
  json(await call('race_pose', {})); assert.ok(horn, 'a pass raises the horn');
  // a hit: the helm is off his head, and back on it
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); let top = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.07 })); top = Math.max(top, Math.hypot(...at0(await node('vkj-spin')))); }
  json(await call('race_drive', { seconds: 2.5 })); const sat = Math.hypot(...at0(await node('vkj-spin'))); assert.ok(top > 3 && sat < 0.3, 'the helm blown off, and back: ' + JSON.stringify({ top, sat }));
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  // the winner's lasers, on and off with the beat; a loser has none
  const sky = async (n) => { let on = 0, off = 0; for (let i = 0; i < n && !(on > 4 && off > 3); i++) { json(await call('race_drive', { seconds: 0.12 })); if (await seen('vlb-beam')) on++; else off++; } return { on, off }; };
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 2 }));   // (his own party: the fix-up takes over 5.5 s after the line)
  const w = await sky(28); assert.ok(w.on >= 3 && w.off >= 2, 'the winner lights the sky on the beat: ' + JSON.stringify(w));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await sky(8); assert.equal(l.on, 0, 'a loser is dark: ' + JSON.stringify(l));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?leif=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&leif=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?leif=0 page connected');
    await grid(); for (const k of ['vkj-beard', 'vkj-gear', 'vkj-goggles']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'vlb-helm', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?leif=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Ravi Chandra Jr., the leading man: quiff, aviators, garland, peacock coat and scarf; the aviators come down for a boost and the coat folds; a pass is a hair flip with the coat wide open; a hit shuts it; the winner stands in front of it and a loser is folded; ?ravi=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'desiJr');
  assert.ok(me && me.name === 'Ravi Chandra Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'desiJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, at0 = n => n.position || [0, 0, 0], open = async () => at0(await node('rv2-open'))[1];
  for (const k of ['rvj-quiff', 'rvj-aviators', 'rvj-garland', 'rvj-tassel', 'rv2-coat', 'rv2-scarf']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions; for (const k of ['flip', 'shades', 'comb', 'dance']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // a boost: the aviators down over his eyes, the coat folded back
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let up = null; for (let i = 0; i < 30; i++) { json(await call('race_drive', { seconds: 0.3 })); up = at0(await node('rvj-aviators')); if (up[1] > 6.2) break; }
  assert.ok(up[1] > 6.2, 'the aviators up on the quiff: ' + JSON.stringify(up));
  json(await call('race_fx', { boost: 'item' })); let dn = [0, 9, 0], fold = 1; for (let i = 0; i < 9; i++) { json(await call('race_drive', { seconds: 0.2 })); const q = at0(await node('rvj-aviators')); if (q[1] < dn[1]) { dn = q; fold = await open(); } }
  assert.ok(dn[1] < 4.6 && fold < 0.3, 'a boost: the aviators down, the coat folded: ' + JSON.stringify([dn, fold]));
  // a pass: the hair flip, and the coat stands open behind it for a blink (z of the probe: the most it has stood open lately), and is down again: it may not hide his road
  let pk = 0; for (let k = 0; k < 5 && pk < 0.85; k++) { json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 4 })); json(await call('race_pose', { expression: 'pass', hold: 1 })); json(await call('race_drive', { seconds: 3.4 })); pk = Math.max(pk, at0(await node('rv2-open'))[2]); }
  json(await call('race_pose', {})); assert.ok(pk > 0.85, 'a pass stands the coat up: ' + pk);
  let wide = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.3 })); if (await open() > 0.5) wide++; } assert.ok(wide <= 3, 'and never holds it in front of the road: ' + wide);
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.9 })); assert.ok(await open() < 0.15, 'a hit shuts it: ' + await open());
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let w = 0; for (let i = 0; i < 20 && w < 0.85; i++) { json(await call('race_drive', { seconds: 0.3 })); w = Math.max(w, await open()); }
  assert.ok(w > 0.85, 'the winner, his coat wide open: ' + w);
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  assert.ok(await open() < 0.1, 'a loser, folded: ' + await open());
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?ravi=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&ravi=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?ravi=0 page connected');
    await grid(); for (const k of ['rvj-quiff', 'rvj-aviators', 'rvj-garland']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'rv2-coat', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?ravi=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Lil Pepe Jr., the lowrider: the deck, the slick, the shades, the dice; he takes a corner on three wheels and brakes with his lamps lit; a pass is a hop off the switch box; a hit knocks the shades off; the winner goes side to side; ?pepe=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'choloJr');
  assert.ok(me && me.name === 'Lil Pepe Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'choloJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, at0 = n => n.position || [0, 0, 0], st = async () => at0(await node('pp-state'));   // (his own probe: the lean, the brake lamps, how far the hanging wheel hangs)
  for (const k of ['pp-deck', 'pp-hair', 'pj-shades', 'pj-chain', 'pj-dice', 'pj-arm', 'pj-pick']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions; for (const k of ['hop', 'shades']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // a lap's worth of corners: up on three, the inside wheel hanging
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let lean = 0, hang = 0; for (let i = 0; i < 40 && lean < 0.12; i++) { json(await call('race_drive', { seconds: 0.3 })); const s = await st(); lean = Math.max(lean, Math.abs(s[0])); hang = Math.max(hang, s[2]); }
  assert.ok(lean > 0.12 && hang > 0.25, 'a corner on three wheels: ' + JSON.stringify({ lean, hang }));
  // a pass: he hits the switch
  let arm = false; for (let k = 0; k < 5 && !arm; k++) { json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 3 })); json(await call('race_pose', { expression: 'pass', hold: 2 })); for (let i = 0; i < 8 && !arm; i++) { json(await call('race_drive', { seconds: 0.25 })); arm = (await node('pj-arm')).visible !== false; } }
  json(await call('race_pose', {})); assert.ok(arm, 'a pass is a hop off the switch box');
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.3 })); const fly = at0(await node('pj-shades')); assert.ok(Math.hypot(...fly) > 0.8, 'a hit knocks the shades off: ' + JSON.stringify(fly));
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 0.4 }));
  const w = json(await call('race_motion', { seconds: 4.5 })).probes.find(q => q.probe === 'lean'); assert.ok(w.travel > 45, 'the winner goes side to side, watched on every frame (a hundred times his roll, added up): ' + JSON.stringify(w));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await st(); assert.ok(Math.abs(l[0]) < 0.03 && l[1] < 0.1, 'a loser sits level, his lamps out: ' + JSON.stringify(l));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?pepe=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&pepe=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?pepe=0 page connected');
    await grid(); for (const k of ['pj-shades', 'pj-chain', 'pj-dice']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'pp-deck', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?pepe=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Darius King Jr., in his good clothes: the afro, the crown, the cape, the chain and the medallion; the crown slides in a corner; a hit knocks it askew and his own hand puts it straight; the winner tosses it on the beat and pops the champagne; ?kingJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'kingJr');
  assert.ok(me && me.name === 'Darius King Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'kingJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, at0 = n => n.position || [0, 0, 0], st = async () => at0(await node('kng-state'));   // (his own probe: how far the crown has slid, how high it is off the hair, his hand)
  for (const k of ['neo-tuft', 'dkj-crown', 'dkj-cape', 'dkj-chain', 'dkj-medal', 'dkj-arm', 'dkj-bottle']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let sl = 0; for (let i = 0; i < 40 && sl < 0.25; i++) { json(await call('race_drive', { seconds: 0.3 })); sl = Math.max(sl, Math.abs((await st())[0])); } assert.ok(sl > 0.25, 'the crown slides in a corner: ' + sl);
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 1.4 })); const ask = Math.abs((await st())[0]);
  let hand = 0, end = 9; for (let i = 0; i < 60 && !(hand > 0.5 && end < 0.95); i++) { json(await call('race_drive', { seconds: 0.2 })); const s = await st(); hand = Math.max(hand, s[2]); if (hand > 0.5) end = Math.abs(s[0]); }
  assert.ok(ask > 0.6 && hand > 0.5 && end < 0.95, 'a hit knocks it askew, his hand puts it straight: ' + JSON.stringify({ ask, hand, end }));
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); let up = 0, btl = false, lo = 9, hi = -9;
  for (let i = 0; i < 45 && !(up > 0.7 && btl && hi - lo > 0.3); i++) { json(await call('race_drive', { seconds: 0.11 })); const p = (await node('kng-state')); up = Math.max(up, at0(p)[1]); const w = (p.rotation || [0])[0]; lo = Math.min(lo, w); hi = Math.max(hi, w); btl = btl || (await node('dkj-bottle')).visible !== false; } assert.ok(up > 0.7 && btl, 'the winner tosses his crown and pops the champagne: ' + JSON.stringify([up, btl])); assert.ok(hi - lo > 0.3, 'the hair comes up as the crown leaves it and gives as it lands: ' + JSON.stringify([lo, hi]));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  let lt = 0; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.2 })); lt = Math.max(lt, (await st())[1]); } assert.ok(lt < 0.2 && (await node('dkj-bottle')).visible === false, 'a loser keeps his crown on and his bottle shut: ' + lt);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?kingJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&kingJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?kingJr=0 page connected');
    await grid(); for (const k of ['dkj-crown', 'dkj-cape', 'dkj-chain']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'kng-state', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?kingJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Super Freak Jr., in his stage clothes: the braids, the shades, the collar, the flare; the gold in his hair swings after it; a boost fills the flare and he points; a hit knocks his shades crooked until the one; the winner points; ?rickJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'rickJr');
  assert.ok(me && me.name === 'Super Freak Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'rickJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name, depth = 0) => json(await call('scene_graph', { root: name, depth })).root, st = async () => (await node('sf-state')).position || [0, 0, 0];   // (his own probe: how far the hair has swung, how far the gold after it, how full the flare)
  const arm = async () => ((await node('rkj-arm', 1)).children || []).some(c => c.visible !== false);
  for (const k of ['neo-tuft', 'rkj-collar', 'rkj-shades', 'rkj-chain', 'rkj-medal', 'rkj-arm', 'sf-flare']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  const a = []; for (let i = 0; i < 60; i++) { json(await call('race_drive', { seconds: 0.05 })); a.push(await st()); }
  const mean = k => a.reduce((t, s) => t + s[k], 0) / a.length, m0 = mean(0), m1 = mean(1), cor = L => { let t = 0; for (let i = 14; i < a.length; i++) t += (a[i - L][0] - m0) * (a[i][1] - m1); return t; };
  let lag = 0; for (let L = 1; L < 15; L++) if (cor(L) > cor(lag)) lag = L; assert.ok(lag >= 1, 'the gold swings after the hair, not with it: ' + lag * 50 + ' ms');
  const calm = mean(2); json(await call('race_fx', { boost: 'item' })); let full = 0, pt = false; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.12 })); full = Math.max(full, (await st())[2]); pt = pt || await arm(); }
  for (let i = 0; i < 20 && !pt; i++) { json(await call('race_drive', { seconds: 0.1 })); pt = await arm(); } assert.ok(full > calm + 0.2 && pt, 'a boost fills the flare, and he points: ' + JSON.stringify([calm, full, pt]));
  json(await call('race_drive', { seconds: 3 })); json(await call('race_fx', { hit: 0.8 })); const sk = async () => Math.abs(((await node('rkj-shades')).rotation || [0, 0, 0])[2]);
  let off = 0, back = 9; for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.12 })); off = Math.max(off, await sk()); } for (let i = 0; i < 50 && back > 0.08; i++) { json(await call('race_drive', { seconds: 0.2 })); back = await sk(); }
  assert.ok(off > 0.25 && back < 0.08, 'a hit knocks his shades crooked, and on the one they are straight: ' + JSON.stringify([off, back]));
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins');
  let up = false; for (let i = 0; i < 40 && !up; i++) { json(await call('race_drive', { seconds: 0.11 })); up = await arm(); } assert.ok(up, 'the winner points');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?rickJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&rickJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?rickJr=0 page connected');
    await grid(); for (const k of ['rkj-collar', 'rkj-shades', 'rkj-chain']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'sf-state', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?rickJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Big Shot Darius, in real brass: the case, the belt, the cape, the ermine, and Darius\'s own afro, crown, chain and medallion; a hit knocks the crown askew and his own right hand puts it straight; the winner has his champagne; ?kingShot=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'kingShot');
  assert.ok(me && me.name === 'Big Shot Darius', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'kingShot', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name, depth = 0) => json(await call('scene_graph', { root: name, depth })).root, slid = async () => Math.abs(((await node('kng-state')).position || [0, 0, 0])[0]), pose = async () => json(await call('race_fx', {})).balance.pose[0];
  for (const k of ['ksh-case-mesh', 'ksh-belt', 'ksh-cape', 'ksh-collar', 'ksh-arm-right', 'ksh-arm-left', 'neo-tuft', 'dkj-crown', 'dkj-chain', 'dkj-medal', 'dkj-bottle']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 1 }));
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 1.4 })); const ask = await slid();
  let hand = false, end = 9; for (let i = 0; i < 60 && !(hand && end < 0.95); i++) { json(await call('race_drive', { seconds: 0.2 })); hand = hand || (await pose()) === 'crown'; if (hand) end = await slid(); }
  assert.ok(ask > 0.6 && hand && end < 0.95, 'a hit knocks it askew, his own hand puts it straight: ' + JSON.stringify({ ask, hand, end })); assert.equal((await node('dkj-arm')).visible, false, 'and no third arm');
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  const r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins');
  let btl = false; for (let i = 0; i < 45 && !btl; i++) { json(await call('race_drive', { seconds: 0.11 })); btl = (await node('dkj-bottle')).visible !== false && (await pose()) === 'champagne'; } assert.ok(btl, 'the winner has his champagne, in his own hand');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?kingShot=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&kingShot=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?kingShot=0 page connected');
    await grid(); for (const k of ['ksh-case-mesh', 'ksh-belt', 'ksh-cape', 'dkj-crown']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'kng-state', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?kingShot=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Cleetus Jr. and his still: the lid hops on the beat; a boost slams the needle into the red and blows the lid up; a hit springs a leak till his own hand claps the lid down; the jug hangs off the plank; ?hillbillyJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'hillbillyJr');
  assert.ok(me && me.name === 'Cleetus Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'hillbillyJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, st = async () => { const n = await node('clj-still-state'); return [...(n.position || [0, 0, 0]), (n.rotation || [0])[0]]; };   // (his own probe: the pressure, how high the lid is, whether it leaks, his hand on it)
  for (const k of ['clj-still', 'clj-still-pot', 'clj-still-lid', 'clj-hat', 'clj-jug', 'clj-cork', 'clj-rope', 'clj-stalk', 'clj-arm', 'neo-tuft']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let hops = 0, was = 0, calm = 0; for (let i = 0; i < 40; i++) { json(await call('race_drive', { seconds: 0.07 })); const s = await st(); if (s[1] > 0.03 && was <= 0.03) hops++; was = s[1]; calm += s[0] / 40; } assert.ok(hops >= 3 && calm < 0.85, 'the lid hops as he goes: ' + JSON.stringify([hops, calm]));
  let snaps = 9; for (let i = 0; i < 3 && snaps > 2; i++) snaps = Math.min(snaps, json(await call('race_motion', { seconds: 3 })).probes.find(q => q.probe === 'neck').snaps); assert.ok(snaps <= 2, 'his neck eases under the load: ' + snaps);   // (a bob on a beat clock that a slow machine makes jump can snap once: the best of three)
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { boost: 'item' })); let red = 0, lid = 0; for (let i = 0; i < 10; i++) { json(await call('race_drive', { seconds: 0.05 })); const s = await st(); red = Math.max(red, s[0]); lid = Math.max(lid, s[1]); }
  assert.ok(red > 0.95 && lid > 0.8, 'a boost: the needle in the red, and the lid goes up: ' + JSON.stringify([red, lid]));
  json(await call('race_drive', { seconds: 3 })); json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.3 })); const leak = (await st())[2];
  let hand = false, shut = false; for (let i = 0; i < 90 && !(hand && shut); i++) { json(await call('race_drive', { seconds: 0.12 })); const s = await st(); hand = hand || s[3] > 0.5; shut = hand && s[2] === 0; }
  assert.ok(leak === 1 && hand && shut, 'a hit springs a leak, and his hand claps the lid down on it: ' + JSON.stringify([leak, hand, shut]));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?hillbillyJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&hillbillyJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?hillbillyJr=0 page connected');
    await grid(); for (const k of ['clj-hat', 'clj-jug', 'clj-stalk']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'clj-still', depth: 0 })).isError, 'and no still');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?hillbillyJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Rusty Malone Jr., wanted: the duster and the poster on it; the reward starts low, goes up once for each racer he passes and never drops; a win stamps it, a loss strikes it out, a fresh race starts it low again; ?outlawJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'outlawJr');
  assert.ok(me && me.name === 'Rusty Malone Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'outlawJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, st = async () => { const p = (await node('rmj-state')).position || [0, 0, 0]; return { sum: Math.round(p[0] * 1000), n: p[1], mark: p[2] }; };   // (his own probe: the sum on the poster, how many he has passed, the stamp or the strike)
  for (const k of ['rmj-coat', 'rmj-poster', 'rmj-hat', 'rmj-cigar', 'rmj-knot', 'rmj-arm', 'rmj-bandage', 'rmj-rings', 'neo-tuft']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run); await grid(); const s0 = await st(); assert.deepEqual([s0.sum, s0.n, s0.mark], [50, 0, 0], 'the reward starts low: ' + JSON.stringify(s0));
  json(await call('race_warp', { to: 0.2, you: 'back', spread: 60 })); json(await call('race_drive', { seconds: 1.6 })); const s1 = await st();
  json(await call('race_warp', { to: 0.3, you: 'front', spread: 60 })); json(await call('race_drive', { seconds: 1.2 })); const s2 = await st(); assert.ok(s2.n === 5 && s2.sum === 2500 && s1.sum <= s2.sum, 'up for every racer he has passed: ' + JSON.stringify([s1, s2]));
  json(await call('race_warp', { to: 0.4, you: 'back', spread: 60 })); json(await call('race_drive', { seconds: 1 })); json(await call('race_warp', { to: 0.5, you: 'front', spread: 60 })); json(await call('race_drive', { seconds: 1 })); const s3 = await st(); assert.ok(s3.n === 5 && s3.sum === s2.sum, 'once each, and it never drops: ' + JSON.stringify(s3));
  let sn = 9; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, json(await call('race_motion', { seconds: 3 })).probes.find(q => q.probe === 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 })); let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins');
  let w = 0; for (let i = 0; i < 40 && w !== 1; i++) { json(await call('race_drive', { seconds: 0.12 })); w = (await st()).mark; } assert.equal(w, 1, 'a win is stamped across it');
  await grid(); const s4 = await st(); assert.deepEqual([s4.sum, s4.n, s4.mark], [50, 0, 0], 'a fresh race starts it low: ' + JSON.stringify(s4));
  json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 })); r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place);
  let l = 0; for (let i = 0; i < 40 && l !== -1; i++) { json(await call('race_drive', { seconds: 0.12 })); l = (await st()).mark; } assert.equal(l, -1, 'and the reward is struck out');
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?outlawJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&outlawJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?outlawJr=0 page connected');
    await grid(); for (const k of ['rmj-hat', 'rmj-cigar', 'rmj-knot']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'rmj-coat', depth: 0 })).isError, 'and no coat');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?outlawJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Antonio Stallion Jr., the full mane: from his brow to his tail; a boost lights it for about a second and it cools; a hit drops it over his eyes and he puts it back; a corner goes down it like a whip; ?latinJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'latinJr');
  assert.ok(me && me.name === 'Antonio Stallion Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'latinJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, st = async () => { const q = await node('lsj-mane-state'), p = q.position || [0, 0, 0]; return { run: p[0], hot: p[1], eyes: p[2], whip: (q.rotation || [0])[0] }; };   // (his own probe: how far down him the flare has run, how hot it is, how much of it is over his eyes, the whip at the end of it)
  for (const k of ['neo-tuft', 'lsj-mane', 'lsj-collar', 'lsj-curl', 'lsj-chain', 'lsj-shoe', 'lsj-hoop', 'lsj-arm']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising it is dark; a boost lights it, root to tail, and it is out again soon
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));
  let s = null; for (let i = 0; i < 30; i++) { json(await call('race_drive', { seconds: 0.3 })); s = await st(); if (s.hot < 0.02 && s.eyes < 0.1) break; } assert.ok(s.hot < 0.02, 'cruising, no flare: ' + JSON.stringify(s));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.5 })); s = await st(); assert.ok(s.hot > 0.8 && s.run > 1, 'a boost lights it from end to end: ' + JSON.stringify(s));
  json(await call('race_drive', { seconds: 1.3 })); s = await st(); assert.ok(s.hot < 0.1, 'and it cools: ' + JSON.stringify(s));
  // a hit: over his eyes; then his hand puts it back
  json(await call('race_drive', { seconds: 2.5 })); json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.7 })); s = await st(); assert.ok(s.eyes > 0.7, 'a hit drops it over his eyes: ' + JSON.stringify(s));
  let w = 0, back = false; for (let i = 0; i < 26 && !back; i++) { json(await call('race_drive', { seconds: 0.4 })); s = await st(); w = Math.max(w, Math.abs(s.whip)); back = s.eyes < 0.15; } assert.ok(back, 'and he puts it back: ' + JSON.stringify(s)); assert.ok(w > 0.02, 'it whips: ' + w);
  let sn = 9; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, json(await call('race_motion', { seconds: 3 })).probes.find(q => q.probe === 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?latinJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&latinJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?latinJr=0 page connected');
    await grid(); for (const k of ['neo-tuft', 'lsj-curl', 'lsj-shoe']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'lsj-mane', depth: 0 })).isError, 'and no mane down his back');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?latinJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Tony Dragone Jr., the blowout: the new Tony, whole, on a dragon: the hair and the quiffs of it down his spine, his name at the nape, horns, scales, claws, the spade; he carries his tail low; the original keeps his own; ?tonyDragonJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'tonyDragonJr');
  assert.ok(me && me.name === 'Tony Dragone Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'chadDragonJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'tonyDragonJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['neo-tuft', 'tny-shades', 'tny-chain', 'tny-horn', 'tny-tank', 'tny-name', 'tny-arm', 'tdj-horns', 'tdj-crest', 'tdj-spade', 'ndr-leg']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // he pumps his fist and wags his spade, his feet swim, his neck eases, the body keeps its length
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 2 })); json(await call('race_pose', { expression: 'pass', hold: 2 }));
  const m = json(await call('race_motion', { seconds: 4 })), pb = k => m.probes.find(q => q.probe === k); json(await call('race_pose', {}));
  for (const k of ['footFL', 'footFR', 'spade', 'neck']) assert.ok(pb(k), 'a probe on ' + k); assert.ok(pb('footFL').travel > 2 && pb('footFR').travel > 2, 'his feet swim'); assert.ok(m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, 'the body keeps its length: ' + JSON.stringify(m.skin));
  let sn = pb('neck').snaps; for (let i = 0; i < 2 && sn > 2; i++) sn = Math.min(sn, json(await call('race_motion', { seconds: 3 })).probes.find(q => q.probe === 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?tonyDragonJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&tonyDragonJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?tonyDragonJr=0 page connected');
    await grid(); for (const k of ['tony-shades', 'tony-chain', 'tdj-crest', 'tdj-spade']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?tonyDragonJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Chad Brody Dragon Jr., the sea mane: the new Chad, whole, on a sea dragon: nothing over the hair, the mane down his neck, the hibiscus, the band, fins and fluke; no hat, no board, no wave; on a boost the hair streams and the flower spins; ?chadDragonJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'chadDragonJr');
  assert.ok(me && me.name === 'Chad Brody Dragon Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'tonyDragonJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'chadDragonJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['neo-tuft', 'cbd-flower', 'chj-hat', 'chj-puka', 'chj-pineapple', 'chj-arm', 'chd-mane', 'chd-band', 'chd-fins', 'chd-fluke', 'ndr-leg']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  for (const k of ['cbd-board', 'cbd-wave']) assert.ok((await callRaw('scene_graph', { root: k, depth: 0 })).isError, 'and no ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising, then a boost: the hair streams further out and the flower spins; his feet swim, his neck eases, the body keeps its length
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  const pb = (m, k) => m.probes.find(q => q.probe === k), c = json(await call('race_motion', { seconds: 1.5 })); json(await call('race_fx', { boost: 'item' })); const b1 = json(await call('race_motion', { seconds: 1.5 }));
  for (const k of ['hair', 'spin', 'footFL', 'footFR', 'fluke', 'neck']) assert.ok(pb(b1, k), 'a probe on ' + k); assert.ok(pb(b1, 'spin').travel > pb(c, 'spin').travel * 1.3, 'on a boost the flower spins: ' + JSON.stringify([pb(c, 'spin').travel, pb(b1, 'spin').travel]));
  json(await call('race_drive', { seconds: 2 })); const m = json(await call('race_motion', { seconds: 3 })); assert.ok(pb(m, 'footFL').travel > 2 && pb(m, 'footFR').travel > 2, 'his feet swim'); assert.ok(m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, 'the body keeps its length: ' + JSON.stringify(m.skin));
  let sn = pb(m, 'neck').snaps; for (let i = 0; i < 2 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?chadDragonJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&chadDragonJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?chadDragonJr=0 page connected');
    await grid(); for (const k of ['chj-hat', 'chj-puka', 'chd-fins', 'chd-fluke']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'chd-mane', depth: 0 })).isError, 'and no mane');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?chadDragonJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Wyrmston Irie Jr., the locks: the new Winston, whole, as a dragon in his own brown: the tam, two horns under it, the locks and their beads on down his back, a tail that ends in brass and wood; no speaker, no meter, no rings; the locks swing after him; ?rastaDragonJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'rastaDragonJr');
  assert.ok(me && me.name === 'Wyrmston Irie Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'tonyDragonJr', 'chadDragonJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'rastaDragonJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['neo-tuft', 'wij-tam', 'wib-tam', 'wij-arm', 'wdj-horns', 'wdj-locks', 'wdj-tuft', 'ndr-leg']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  for (const k of ['wib-speaker', 'wib-rings']) assert.ok((await callRaw('scene_graph', { root: k, depth: 0 })).isError, 'and no ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising: his feet swim, the locks on his back swing, his neck eases, the body keeps its length
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 4 }));
  const pb = (m, k) => m.probes.find(q => q.probe === k), m = json(await call('race_motion', { seconds: 3 }));
  for (const k of ['tam', 'locTip', 'locks', 'footFL', 'footFR', 'tuft', 'neck']) assert.ok(pb(m, k), 'a probe on ' + k); for (const k of ['cone', 'rings']) assert.ok(!pb(m, k), 'and none on ' + k);
  { let k = pb(m, 'locks'); assert.ok(k.travel > 0.3, 'the locks swing: ' + JSON.stringify(k)); for (let i = 0; i < 2 && k.snaps > 2; i++) k = pb(json(await call('race_motion', { seconds: 3 })), 'locks'); assert.ok(k.snaps <= 2 && k.jerk < 1500, 'and ease, never cut short at the end of a swing: ' + JSON.stringify(k)); } assert.ok(pb(m, 'footFL').travel > 2 && pb(m, 'footFR').travel > 2, 'his feet swim'); assert.ok(m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, 'the body keeps its length: ' + JSON.stringify(m.skin));
  let sn = pb(m, 'neck').snaps; for (let i = 0; i < 2 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?rastaDragonJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&rastaDragonJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?rastaDragonJr=0 page connected');
    await grid(); for (const k of ['wij-tam', 'wdj-locks', 'wdj-tuft']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'wdj-horns', depth: 0 })).isError, 'and no horns');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?rastaDragonJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Ryū Kenji Jr., the lacquer: the same kabuto, antlers, whiskers, fire and sword, made of what they are made of; the lames hang on their silk, the fire leans with his speed; a pass is one clean cut, the blade held out where it can be seen, and home again; ?ryuKenjiJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'ryuKenjiJr');
  assert.ok(me && me.name === 'Ryū Kenji Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'samuraiJr', 'ryuDragonJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'ryuKenjiJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['ryj-kabuto', 'ryj-kabuto-mesh', 'ryj-antler', 'ryj-whiskers', 'ryj-crest', 'ryj-saya', 'ryj-katana', 'ryj-arm', 'neo-tuft']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  const pb = (m, k) => m.probes.find(q => q.probe === k);
  { const m = json(await call('race_motion', { seconds: 5 })); assert.ok(pb(m, 'lames').travel > 1, 'the lames hang and settle: ' + JSON.stringify(pb(m, 'lames'))); assert.ok(pb(m, 'flames').travel > 0.1, 'the fire leans: ' + JSON.stringify(pb(m, 'flames'))); assert.ok(m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, 'the body keeps its length: ' + JSON.stringify(m.skin)); }
  // a pass: out over the shoulder, held out to his right for a good while (the guard well clear of him), and back in the saya
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let held = 0, home = false, far = 0; const X = async () => { const q = await node('ryj-katana'); far = Math.max(far, Math.hypot(...q.position)); return q.position[0]; };
  for (let k = 0; k < 4 && held < 4; k++) { held = 0; home = false; json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.4 })); json(await call('race_pose', { expression: 'pass', hold: 1 })); json(await call('race_fx', { boost: 'item' })); for (let i = 0; i < 40 && !home; i++) { json(await call('race_drive', { seconds: 0.08 })); const x = await X(); if (x < -5.9) held++; else if (held && Math.abs(x + 4) < 0.02) home = true; } }
  json(await call('race_pose', {})); assert.ok(held >= 4 && home && far < 16, 'one clean cut, held out, and home, and the sword never leaves his hand, on a boost either: ' + [held, home, far]);
  let sn = 99; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?ryuKenjiJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&ryuKenjiJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?ryuKenjiJr=0 page connected');
    await grid(); for (const k of ['ryj-kabuto', 'ryj-crest', 'ryj-katana']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?ryuKenjiJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Ryū Kenji Dragon Jr., the living fire: the new Ryū whole on a scaled dragon, four paws, fire down his back and at the end of his tail that leans with his speed; the clean cut still his; ?ryuDragonJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'ryuDragonJr');
  assert.ok(me && me.name === 'Ryū Kenji Dragon Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGuido', 'samuraiJr', 'ryuKenjiJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'ryuDragonJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['ryj-kabuto', 'ryj-kabuto-mesh', 'ryj-antler', 'ryj-whiskers', 'ryj-crest', 'ryj-saya', 'ryj-katana', 'ryj-arm', 'neo-tuft', 'ryd-tuft', 'ndr-leg']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  const pb = (m, k) => m.probes.find(q => q.probe === k);
  { const m = json(await call('race_motion', { seconds: 5 })); assert.ok(pb(m, 'lames').travel > 1, 'the lames hang and settle: ' + JSON.stringify(pb(m, 'lames'))); assert.ok(pb(m, 'flames').travel > 0.1, 'the fire leans: ' + JSON.stringify(pb(m, 'flames'))); assert.ok(pb(m, 'footFL').travel > 2 && pb(m, 'footFR').travel > 2, 'his feet swim'); assert.ok(m.skin.lengthMin > 0.97 && m.skin.lengthMax < 1.03, 'the body keeps its length: ' + JSON.stringify(m.skin)); }
  // a pass: out over the shoulder, held out to his right for a good while (the guard well clear of him), and back in the saya
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let held = 0, home = false, far = 0; const X = async () => { const q = await node('ryj-katana'); far = Math.max(far, Math.hypot(...q.position)); return q.position[0]; };
  for (let k = 0; k < 4 && held < 4; k++) { held = 0; home = false; json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.4 })); json(await call('race_pose', { expression: 'pass', hold: 1 })); json(await call('race_fx', { boost: 'item' })); for (let i = 0; i < 40 && !home; i++) { json(await call('race_drive', { seconds: 0.08 })); const x = await X(); if (x < -5.9) held++; else if (held && Math.abs(x + 4) < 0.02) home = true; } }
  json(await call('race_pose', {})); assert.ok(held >= 4 && home && far < 16, 'one clean cut, held out, and home, and the sword never leaves his hand, on a boost either: ' + [held, home, far]);
  let sn = 99; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?ryuDragonJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&ryuDragonJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?ryuDragonJr=0 page connected');
    await grid(); for (const k of ['ryj-kabuto', 'ryj-crest', 'ryj-katana', 'ryd-tuft']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?ryuDragonJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Ray Yazzie, silver and velvet: the same hat, shades, bun, shirt and belt, made of what they are made of; a pass is two fingers to the brim; a hit knocks the hat crooked and he sets it straight; ?rayBegay=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'rayBegay');
  assert.ok(me && me.name === 'Ray Yazzie', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['outlawJr', 'samuraiJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'rayBegay', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, seen = async (k) => (await node(k)).visible !== false;
  for (const k of ['rbj-hat', 'rbj-hat-felt', 'rbj-shades', 'rbj-shades-mesh', 'rbj-bun', 'neo-tuft', 'rbj-ties', 'rbj-belt', 'rbj-arm']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), pb = (m, k) => m.probes.find(q => q.probe === k);
  // a pass: the hand comes up to the brim
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); let hand = false;
  for (let k = 0; k < 5 && !hand; k++) { json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 2.4 })); json(await call('race_pose', { expression: 'pass', hold: 3 })); for (let i = 0; i < 24 && !hand; i++) { json(await call('race_drive', { seconds: 0.12 })); hand = await seen('rbj-arm'); } }
  json(await call('race_pose', {})); assert.ok(hand, 'two fingers to the brim');
  // a hit: the hat is knocked, and set straight again (rotation.z of the hat: its crook)
  const crook = async () => { const q = (await node('rbj-hat')).rotation; return Math.abs(Array.isArray(q) ? q[2] : q.z); };
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); let most = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.15 })); most = Math.max(most, await crook()); } let last = 9; for (let i = 0; i < 30 && last > 0.08; i++) { json(await call('race_drive', { seconds: 0.3 })); last = await crook(); }
  assert.ok(most > 0.1 && last <= 0.08, 'knocked crooked, and straight again: ' + [most, last]);
  let sn = 99; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?rayBegay=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&rayBegay=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?rayBegay=0 page connected');
    await grid(); for (const k of ['rbj-hat', 'rbj-shades', 'rbj-bun']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?rayBegay=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Migizi, bead by bead: the same cap, feathers, braids, yoke and arms, in fur, hair and beads; the feathers and the fringe each move a little late; the cap never leaves his head, even on a hit; ?migizi=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'migizi');
  assert.ok(me && me.name === 'Migizi', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['khan', 'rayBegay', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'migizi', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['mgz-cap', 'mgz-cap-fur', 'mzb-fringe', 'mgz-braids', 'mzb-wraps', 'mgz-yoke', 'mgz-arm-r', 'mgz-arm-l']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), pb = (m, k) => m.probes.find(q => q.probe === k);
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 })); json(await call('race_drive', { seconds: 2 }));
  { const m = json(await call('race_motion', { seconds: 4 })); for (const k of ['fringe', 'feather']) assert.ok(pb(m, k).travel > 0.2, k + ' moves: ' + JSON.stringify(pb(m, k))); }
  // a hit: his hand may come up, the braids fly, and the cap is where it always is
  const home = async () => (await node('mgz-cap')).position; const a = await home(); json(await call('race_fx', { hit: 1 })); let far = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.2 })); const b = await home(); far = Math.max(far, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); } assert.ok(far < 0.01, 'the cap does not leave his head: ' + far);
  json(await call('race_drive', { seconds: 3 })); let sn = 99; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, pb(json(await call('race_motion', { seconds: 3 })), 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?migizi=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&migizi=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?migizi=0 page connected');
    await grid(); for (const k of ['mgz-cap', 'mgz-braids', 'mgz-yoke']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k); assert.ok((await callRaw('scene_graph', { root: 'mzb-fringe', depth: 0 })).isError, 'and no fringe of hairs');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?migizi=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Juan Jr., the plaited straw: the same sombrero, moustache and manners, in straw, cord, silk and waxed hair; the hat stays on his head, comes off for a pass and lands again; ?juanJr=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'juanJr');
  assert.ok(me && me.name === 'Juan Jr.', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['khan', 'rayBegay', 'migizi', 'hillbillyJr', 'junseo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'juanJr', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['jj-hat', 'jj-moustache', 'jns-moustache-ink', 'jj-glove']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // (where the hat sits: read on the grid, for in the race he may have it off already)
  const hat = async () => (await node('jj-hat')).position, home = await hat();
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // the hat sits on his head, whatever the road does; a pass takes it off for a spin, and it is back where it was
  const far = p => Math.hypot(p[0] - home[0], p[1] - home[1], p[2] - home[2]);
  let most = 0; for (let n = 0; n < 3 && most <= 1.8; n++) { json(await call('race_pose', { expression: 'pass', hold: 0.3 })); for (let i = 0; i < 24 && most <= 1.8; i++) { json(await call('race_drive', { seconds: 0.2 })); most = Math.max(most, far(await hat())); } }
  assert.ok(most > 1.8, 'the hat comes off for whoever he passes: ' + most.toFixed(2)); let back = 9; for (let i = 0; i < 40 && back > 0.8; i++) { json(await call('race_drive', { seconds: 0.4 })); back = far(await hat()); } assert.ok(back <= 0.8, 'and lands on his head: ' + back.toFixed(2));
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 3 })); let sn = 99; for (let i = 0; i < 3 && sn > 2; i++) sn = Math.min(sn, json(await call('race_motion', { seconds: 3 })).probes.find(q => q.probe === 'neck').snaps); assert.ok(sn <= 2, 'his neck eases: ' + sn);
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?juanJr=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&juanJr=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?juanJr=0 page connected');
    await grid(); for (const k of ['jj-hat', 'jj-moustache', 'jj-glove']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k); assert.ok((await callRaw('scene_graph', { root: 'jns-moustache-ink', depth: 0 })).isError, 'and no line of its own round the moustache');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?juanJr=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Tony Gabbiano, feather by feather: the same gull, his wings, legs, tail, beak, fry, shades, chain, horn and medal under their own names, in feathers, horn, scales and gold; the wings go through their poses; a hit stands his hair on end; ?tonyGull=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'tonyGull');
  assert.ok(me && me.name === 'Tony Gabbiano', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['vinnyCorvo', 'tonyGuido', 'migizi', 'khan', 'juanJr'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'tonyGull', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['tgl-wing-l', 'tgl-wing-r', 'tgl-leg-l', 'tgl-leg-r', 'tgl-beak', 'tgl-beak-ink', 'tgl-fry', 'tony-shades', 'tony-chain', 'tony-horn', 'tony-medal']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), hand = async () => (await node('tgl-hand-l')).position, a = await hand();
  json(await call('race_pose', { expression: 'spread', hold: 0.5 })); let far = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.2 })); const b = await hand(); far = Math.max(far, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); }
  assert.ok(far > 3, 'the wings open, feathers and all: ' + far.toFixed(2));
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 3 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?tonyGull=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&tonyGull=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?tonyGull=0 page connected');
    await grid(); for (const k of ['tgl-wing-l', 'tgl-beak', 'tony-shades']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k); assert.ok((await callRaw('scene_graph', { root: 'tgl-beak-ink', depth: 0 })).isError, 'and no line of its own round the beak');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?tonyGull=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Vinny Corvo, feather by feather: the same crow, his wings, legs, beak, token and scarf under their own names, in black feathers, horn, scales, brass and silk; the wings go through their poses; a hit stands his crest on end; ?vinnyCorvo=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'vinnyCorvo');
  assert.ok(me && me.name === 'Vinny Corvo', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['tonyGull', 'tonyGuido', 'migizi', 'khan', 'juanJr'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'vinnyCorvo', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['vinny-wing-l', 'vinny-wing-r', 'vinny-leg-l', 'vinny-leg-r', 'vinny-beak', 'vinny-beak-ink', 'vinny-token', 'vinny-token-ink', 'vinny-scarf']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run), hand = async () => (await node('vinny-hand-l')).position, a = await hand();
  json(await call('race_pose', { expression: 'spread', hold: 0.5 })); let far = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.2 })); const b = await hand(); far = Math.max(far, Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])); }
  assert.ok(far > 3, 'the wings open, feathers and all: ' + far.toFixed(2));
  json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 3 }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?vinnyCorvo=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&vinnyCorvo=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?vinnyCorvo=0 page connected');
    await grid(); for (const k of ['vinny-wing-l', 'vinny-beak', 'vinny-scarf']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k); assert.ok((await callRaw('scene_graph', { root: 'vinny-beak-ink', depth: 0 })).isError, 'and no line of its own round the beak');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?vinnyCorvo=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Tony the Guido, the boardwalk king: his name on his back spells itself a letter a beat and flashes whole, blazes on a boost as the shades drop, loses its N to a hit; the fist lands with a sunburst; only the winner pumps; ?tony=0 races the first cut, step for step', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'tonyGuido');
  assert.ok(me && me.name === 'Tony the Guido', 'the same racer: ' + JSON.stringify(me));
  const rivals = ['kingJr', 'chadJr', 'rastaJr', 'tonyGull', 'vinnyCorvo'];
  const grid = async () => { json(await call('race_setup', { course: 'Victoria', character: 'tonyGuido', seed: 3, rivals })); try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); } };
  await grid();
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root, at0 = n => n.position || [0, 0, 0];   // (a place at the origin is left out of the graph)
  for (const k of ['tny-name', 'tny-tank', 'tny-chain', 'tny-horn', 'tny-shades', 'tny-arm', 'tny-burst']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions; for (const k of ['shades', 'pump', 'blaze', 'dark']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // how lit T, O, N and Y are (the kit's own probe)
  const lit = async () => { const n = await node('tny-lit'); return [...at0(n), n.scale ? n.scale[0] : 1]; };
  // the same two seconds on both cuts, for the end of the check: nothing he wears may touch the race (two: after that the sound effects' own
  // noise has drawn from the seeded stream, as in the check that a seeded race repeats)
  const run = json(await call('race_drive', { seconds: 2 })), mark = r => JSON.stringify([r.raceTime, r.you.distance, r.standings.map(q => [q.character, q.place, q.total])]);
  const at = mark(run);
  // cruising on the plain beat clock: a bar that spells him, a bar that flashes him whole
  let spelt = 0, whole = 0; for (let i = 0; i < 90 && (spelt < 3 || whole < 1); i++) { json(await call('race_drive', { seconds: 0.19 })); const v = await lit(); if (v[0] > 0.4 && v[3] < 0.3) spelt++; if (Math.min(...v) > 0.8) whole++; }
  assert.ok(spelt >= 3 && whole >= 1, 'the name is spelled, then flashed whole: ' + JSON.stringify({ spelt, whole }));
  // a boost: the shades come down over his eyes and the whole name burns
  let up = at0(await node('tny-shades')); for (let i = 0; i < 20 && up[1] < 0.6; i++) { json(await call('race_drive', { seconds: 0.4 })); up = at0(await node('tny-shades')); }   // (a pad on the road may have dropped them already)
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.7 }));
  const dn = at0(await node('tny-shades')), v = await lit();
  assert.ok(up[1] > 0.5 && Math.abs(dn[1]) < 0.2, 'the shades drop: ' + JSON.stringify([up, dn])); assert.ok(Math.min(...v) > 0.7, 'and the name blazes: ' + JSON.stringify(v));
  json(await call('race_drive', { seconds: 4 }));
  // something to pump about: the fist goes up over his hair and lands with a sunburst
  const pumps = async (n) => { let top = 0, burst = false, arm = false; for (let i = 0; i < n && !(burst && top > 8.5); i++) { json(await call('race_drive', { seconds: 0.07 })); if ((await node('tny-arm')).visible !== false) { arm = true; top = Math.max(top, at0(await node('tny-fist'))[1]); } burst = burst || (await node('tny-burst')).visible !== false; } return { top, burst, arm }; };
  json(await call('race_pose', { expression: 'fire', hold: 2.5 })); const p = await pumps(40); json(await call('race_pose', {}));
  assert.ok(p.top > 8.5 && p.burst, 'the pump, and its sunburst: ' + JSON.stringify(p));
  // a hit shorts the sign: the N is out while the rest stutters, and strikes again
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 })); json(await call('race_drive', { seconds: 0.4 }));
  let n0 = 0, rest = 0; for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.12 })); const q = await lit(); n0 = Math.max(n0, q[2]); rest = Math.max(rest, q[0], q[1], q[3]); }
  assert.ok(n0 < 0.05 && rest > 0.3, 'a hit: TO Y: ' + JSON.stringify({ n0, rest }));
  let back = 0; for (let i = 0; i < 24 && back < 0.5; i++) { json(await call('race_drive', { seconds: 0.15 })); back = Math.max(back, (await lit())[2]); } assert.ok(back > 0.5, 'and the N strikes again: ' + back);
  const m = json(await call('race_motion', { seconds: 3 })), neck = m.probes.find(q => q.probe === 'neck'); assert.ok(neck.snaps <= 2, 'his neck eases: ' + neck.snaps);
  // the winner pumps, his name ablaze; a loser is left with the T, and no arm
  await grid(); json(await call('race_warp', { to: 1.965, you: 'front', spread: 70 }));
  let r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.equal(r.you.place, 1, 'he wins'); json(await call('race_drive', { seconds: 1 }));
  const w = await pumps(70), wl = await lit(); assert.ok(w.top > 8.5 && w.burst && Math.min(...wl) > 0.7, 'the winner: ' + JSON.stringify({ w, wl }));
  await grid(); json(await call('race_warp', { to: 1.94, you: 'back', spread: 45 }));
  r = json(await call('race_drive', { seconds: 30, untilFinish: true })); assert.ok(r.you.place > 1, 'he loses: ' + r.you.place); json(await call('race_drive', { seconds: 3 }));
  const l = await pumps(10), ll = await lit(); assert.ok(!l.arm && ll[1] + ll[2] + ll[3] < 0.05, 'a loser: ' + JSON.stringify({ l, ll }));
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
  // ?tony=0, on a page of its own: the first cut, and the same race to the step
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const sp = json(await call('scene_pages')), n = sp.pages.length, tab = await b.newPage({ viewport: { width: 420, height: 280 } });
    await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}&tony=0`, { waitUntil: 'load', timeout: 180000 });
    for (let k = 0; k < 180 && json(await call('scene_pages')).pages.length <= n; k++) await new Promise(q => setTimeout(q, 1000));
    assert.ok(json(await call('scene_pages')).pages.length > n, 'the ?tony=0 page connected');
    await grid(); for (const k of ['tony-chain', 'tony-medal', 'tony-horn', 'tony-shades']) assert.equal((await node(k)).name, k, 'the first cut has its ' + k);
    assert.ok((await callRaw('scene_graph', { root: 'tny-name', depth: 0 })).isError, 'and none of the second');
    assert.equal(mark(json(await call('race_drive', { seconds: 2 }))), at, 'the same race, step for step');
    assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors with ?tony=0');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

await check('Sledge Ruckus re-forged: the goggles, up on the grid, slam down for a boost and go back up; the trap jaw opens with his own; the collar lies down for a look back; the dust follows him; ?sledge=0 is the racer he was, the same size on the road', async () => {
  const rivals = ['vinnyCorvo', 'bead', 'desi', 'tonyGuido', 'rastaDragon'], setup = { course: 'Seraphina', character: 'sledge', seed: 3, rivals };
  json(await call('race_setup', setup));
  try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); }
  const node = async (name, page) => json(await call('scene_graph', { root: name, depth: 0, ...(page ? { page } : {}) })).root;
  for (const k of ['sdg-goggles', 'sdg-jaw', 'sdg-collar', 'sdg-dust']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  for (const k of ['stare', 'goggles']) assert.ok(json(await call('race_pose')).expressions.includes(k), 'his own pose ' + k);
  const down = async () => ((await node('sdg-state')).position || [0, 0])[1], seen = async (k) => (await node(k)).visible !== false;
  assert.ok(await down() < 0.2, 'on the grid the goggles are up: ' + await down());
  json(await call('race_drive', { seconds: 0.5 })); assert.ok(await down() > 0.8, 'the lights go and they slam down: ' + await down());
  json(await call('race_drive', { seconds: 4 })); assert.ok(await seen('sdg-dust'), 'at speed he drags the dust along');
  // a boost, wherever he is: down again while it burns, his mouth and the trap open together, and up once it is spent
  json(await call('race_warp', { to: 0.2, you: 'front', spread: 70 }));   // (out ahead of the field: a hit would knock them crooked, and he keeps them so while he is sooty)
  for (let i = 0; i < 40 && await down() > 0.05; i++) json(await call('race_drive', { seconds: 0.4 }));
  assert.ok(await down() < 0.1, 'then back up on his brow: ' + await down());
  json(await call('race_pose', { expression: 'rest', hold: 1 })); json(await call('race_drive', { seconds: 0.8 }));
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.5 }));
  assert.ok(await down() > 0.85, 'a boost: they slam down over his eyes: ' + await down());
  const open = ((await node('sdg-jaw')).rotation || [0])[0]; assert.ok(open > 0.08, 'and the trap opens with his grin: ' + open);
  for (let i = 0; i < 40 && await down() > 0.05; i++) json(await call('race_drive', { seconds: 0.4 }));
  json(await call('race_pose', { expression: 'back', hold: 3 })); json(await call('race_drive', { seconds: 1 }));
  const col = ((await node('sdg-state')).position || [0])[0]; assert.ok(col > 0.9, 'a look back: the collar lies down out of its way: ' + col);
  json(await call('race_pose', {}));
  // the switch: the same grid to the last place (his size on the road is what it was), and none of the new gear on him
  json(await call('race_setup', setup));
  try { json(await call('race_start')); } finally { json(await call('race_setup', { rivals: null })); }
  const on = json(await call('race_state')), { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync);
  const br = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const pg = json(await call('scene_pages')), had = new Set(pg.pages.map(p => p.page)), tab = await br.newPage({ viewport: { width: 640, height: 400 } });
    await tab.goto(`http://localhost:${pg.port}/index.html?mcp=${pg.port}&sledge=0`, { waitUntil: 'load', timeout: 180000 });
    let page = null;
    for (let k = 0; k < 180 && !page; k++) { const n = json(await call('scene_pages')).pages.find(p => !had.has(p.page)); if (n) page = n.page; else await new Promise(r => setTimeout(r, 1000)); }
    assert.ok(page, 'the ?sledge=0 page connects');
    json(await call('race_setup', { page, ...setup })); json(await call('race_start', { page }));
    assert.equal((await node('sdg-hubcap', page)).name, 'sdg-hubcap', '?sledge=0: he is there');
    assert.equal((await callRaw('scene_graph', { page, root: 'sdg-jaw', depth: 0 })).isError, true, '?sledge=0: without the trap');
    const off = json(await call('race_state', { page })), at = (s) => JSON.stringify(s.standings.map(r => [r.name, r.x, r.z]));
    assert.equal(at(off), at(on), 'the grid stands the same either way');
    assert.equal(json(await call('page_logs', { page, level: 'error' })).entries.length, 0, 'no page errors with ?sledge=0');
  } finally { await br.close(); }
  assert.equal(json(await call('page_logs', { level: 'error' })).entries.length, 0, 'no page errors');
});

await check('Vinny Corvo can fly alongside Tony Gabbiano with independent bird rigs', async () => {
  const rivals = ['tonyGull', 'kingJr', 'chadJr', 'rastaJr', 'tonyGuido'];
  json(await call('race_setup', { course: 'Victoria', character: 'vinnyCorvo', seed: 3, rivals }));
  try {
    json(await call('race_start'));
    const field = json(await call('race_state')).standings;
    assert.ok(field.some(r => r.you && r.character === 'vinnyCorvo' && r.flier));
    assert.ok(field.some(r => !r.you && r.character === 'tonyGull' && r.flier));
    for (const root of ['vinny-token', 'vinny-scarf', 'vinny-wing-l', 'vinny-wing-r', 'vinny-beak', 'tgl-fry', 'tgl-beak'])
      assert.equal(json(await call('scene_graph', { root, depth: 0 })).root.name, root);
    const drive = async (seconds, key) => json(await call('race_drive', { seconds, autopilot: false, keys: ['arrowup', key] })).you.fly;
    const lift = await drive(0.23, 'i');
    assert.ok(lift.air && lift.height > 0 && lift.flapN === 1);
    const glide = await drive(0.25, 'i');
    assert.ok(glide.glide && glide.flapN === 1);
    assert.ok(!(await drive(0.65, 'arrowdown')).air);
  } finally {
    json(await call('race_setup', { rivals: null, seed: null }));
  }
});

await check('Tony Gabbiano: on the roster; a beak, a fry, two wings, two legs and a tail fan on Tony the Guido; the wings are folded on the grid, go up for the fist-pump, back for a boost and open as it ends, one down and one up in a drift with the low one just clear of the road; his feet are down on the grid, tucked in a boost and in the air, forward for the flare and the landing, and never in the road; his whip is a feather smack at a rival beside him and a kick at one behind, not a tail\'s lash; on the grid he stands tall, his back sloping to his tail; each of his six flapping styles beats in its own measure; a press is one wingbeat, a hold a glide, and he stoops and lands; his neck eases through a hit', async () => {
  const me = json(await call('race_options')).characters.find(c => c.id === 'tonyGull');
  assert.ok(me && me.name === 'Tony Gabbiano', 'he is on the roster');
  // Keep the original seed-3 field. Adding a racer changes the shuffle and when Tony reaches the jump and the glide.
  const rivals = ['rastaJr', 'viking', 'samurai', 'rasta', 'mosaic'];
  json(await call('race_setup', { course: 'Victoria', character: 'tonyGull', seed: 3, rivals }));
  try { json(await call('race_start')); }
  finally { json(await call('race_setup', { rivals: null })); }
  const node = async (name) => json(await call('scene_graph', { root: name, depth: 0 })).root;
  for (const k of ['tgl-beak', 'tgl-fry', 'tgl-wing-l', 'tgl-wing-r', 'tgl-hand-l', 'tgl-hand-r', 'tgl-tip-l', 'tgl-tip-r', 'tgl-leg-l', 'tgl-leg-r', 'tgl-foot-l', 'tgl-foot-r', 'tgl-tail', 'tgl-fan', 'tony-shades', 'tony-chain']) assert.equal((await node(k)).name, k, 'he has his ' + k);
  const ex = json(await call('race_pose')).expressions;
  for (const k of ['pump', 'shades', 'stoop', 'flare', 'bank', 'fly', 'salute', 'slick', 'smack', 'kick', 'tuck', 'land']) assert.ok(ex.includes(k), 'his own pose ' + k);
  // the wrists and the tips of the longest primaries, in the body rig's frame (x his left, y up, z ahead; a shoulder is at |x| 1.9, y 4.2, z -3.9)
  const wings = async () => ({ L: (await node('tgl-hand-l')).position, R: (await node('tgl-hand-r')).position, tL: (await node('tgl-tip-l')).position, tR: (await node('tgl-tip-r')).position });
  const fmt = (w) => JSON.stringify([w.L, w.R].map(p => p.map(v => +v.toFixed(1))));
  // on the grid: folded along his back, the tips over his rump
  const g = await wings();
  assert.ok([g.L, g.R].every(p => Math.abs(p[0]) < 3.2 && p[2] < -8.5) && [g.tL, g.tR].every(p => Math.abs(p[0]) < 2.5 && p[2] < -13), 'on the grid the wings are folded along his back: ' + fmt(g));
  // his feet (the middle of each, in his own frame: a hip is at |x| 1.9, y 0.9, z -7.1; the road is some 2.4 under him) and how far
  // the lower of them is above the road (tgl-road's z; 9 when he is well off it). On the grid: down under him, on the road and not in it
  const feet = async () => ({ L: (await node('tgl-foot-l')).position, R: (await node('tgl-foot-r')).position, clear: (await node('tgl-road')).position[2] });
  const ffmt = (f) => JSON.stringify([f.L, f.R].map(p => p.map(v => +v.toFixed(1)))) + ' clear ' + f.clear.toFixed(2);
  let lowFoot = 9; const seen = (f) => { lowFoot = Math.min(lowFoot, f.clear); return f; };
  json(await call('race_drive', { seconds: 0.1 }));
  const feetDown = (f) => [f.L, f.R].every(p => p[1] < -0.4 && p[2] > -9 && p[2] < -4) && f.clear > 0.03 && f.clear < 1.2;
  let gf = seen(await feet());
  for (let i = 0; i < 8 && !feetDown(gf); i++) { json(await call('race_drive', { seconds: 0.05 })); gf = seen(await feet()); }   // (his feet run and tap on the beat, and where the beat falls in the first steps is not fixed: a foot caught in the air is looked at again)
  assert.ok(feetDown(gf), 'on the grid his feet are down, on the road: ' + ffmt(gf));   // (how far below him the road is depends on how low he is crouched for the start)
  // his stance (tgl-stance: x the slope of his back down to his tail, y how much taller he stands for it, z his height in a demonstration)
  const stance = async () => (await node('tgl-stance')).position || [0, 0, 0];   // (the bridge leaves a place out when it is exactly the origin)
  const sg0 = await stance(); assert.ok(sg0[0] > 0.2 && sg0[1] > 1.8, 'on the grid he stands tall, his back sloping down to his tail: ' + JSON.stringify(sg0));
  assert.ok([gf.L, gf.R].some(p => p[1] < -3), 'on legs long enough to see: ' + ffmt(gf));
  // cruising: half-open at his sides
  json(await call('race_drive', { seconds: 3 }));
  // the fist-pump: Tony's own, on a wing (the laugh's face sets him pumping on the beat): a wrist goes up past his crest
  json(await call('race_pose', { expression: 'fire', hold: 3 }));
  let top = 0; for (let i = 0; i < 14; i++) { json(await call('race_drive', { seconds: 0.2 })); const w = await wings(); top = Math.max(top, w.L[1], w.R[1]); }
  assert.ok(top > 8.5, `the fist-pump: a wing goes up (a wrist at ${top.toFixed(1)}; the shoulder is at 4.2)`);
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 1.5 }));
  // a boost: the wings are swept back into the stoop (the wrists in and back, the tips up past them; a wing on the side he is
  // looking back over is folded onto his back instead); as it ends they are thrown open
  json(await call('race_fx', { boost: 'item' })); json(await call('race_drive', { seconds: 0.55 }));
  const swept = (h, t) => Math.abs(h[0]) < 4.8 && h[2] < -6.6 && t[1] > h[1] + 1 && t[2] < -10, tucked = (h, t) => Math.abs(h[0]) < 3.2 && h[2] < -8.5 && Math.abs(t[0]) < 2.5;
  const raised = (h) => h[1] > 6.5;   // (a wing in a gesture of its own: Tony's fist-pump, a salute)
  const sweptBack = (b) => (swept(b.L, b.tL) || swept(b.R, b.tR)) && (swept(b.L, b.tL) || tucked(b.L, b.tL) || raised(b.L)) && (swept(b.R, b.tR) || tucked(b.R, b.tR) || raised(b.R));
  let b = await wings(); for (let i = 0; i < 4 && !sweptBack(b); i++) { json(await call('race_drive', { seconds: 0.15 })); b = await wings(); }   // (a salute, or a wing on its way to or from a look back, may be caught between two poses: looked at again while the boost lasts)
  assert.ok(sweptBack(b), 'on a boost the wings are swept back: ' + fmt(b) + ' tips ' + JSON.stringify([b.tL, b.tR].map(p => p.map(v => +v.toFixed(1)))));
  const isTucked = (f) => [f.L, f.R].every(p => p[2] < -9.5 && p[1] > -0.8), isForward = (f) => [f.L, f.R].every(p => p[2] > -6.6 && p[1] < -0.6);
  const bf = seen(await feet());
  assert.ok(isTucked(bf), 'on a boost his feet are tucked back under his tail: ' + ffmt(bf));
  let wide = 0, fwd = null, more = 0; for (let i = 0; i < 30 && (wide < 8.2 || (!fwd && more++ < 4)); i++) { json(await call('race_drive', { seconds: wide < 8.2 ? 0.2 : 0.1 })); const w = await wings(), f = seen(await feet()); wide = Math.max(wide, Math.abs(w.L[0]), Math.abs(w.R[0])); if (isForward(f)) fwd = f; }
  assert.ok(wide >= 8.2, `the boost over, the wings are thrown open (a wrist out to ${wide.toFixed(1)})`);
  assert.ok(fwd, 'and his feet are thrown forward with them, his landing gear');
  // a drift round the banked bend (it turns to his right): the inside wing reaches down to the road and never into it, the other is high
  json(await call('race_warp', { to: 0.822 })); json(await call('race_drive', { seconds: 0.6 }));
  let low = 9, inY = 0, outY = 0, n = 0;
  for (let i = 0; i < 6; i++) { json(await call('race_drive', { seconds: 0.25, keys: ['shift', 'arrowright'] })); const w = await wings(), road = (await node('tgl-road')).position;
    low = Math.min(low, road[0], road[1]); if (i >= 2 && Math.min(road[0], road[1]) < 3) { const left = road[0] < road[1]; inY += (left ? w.L : w.R)[1]; outY += (left ? w.R : w.L)[1]; n++; } }
  assert.ok(n >= 2, 'he drifts round the bend with a wing down by the road');
  assert.ok(outY / n > 8 && inY / n < outY / n - 3, `in a drift the inside wing is down and the outside one up (wrists at ${(inY / n).toFixed(1)} and ${(outY / n).toFixed(1)})`);
  assert.ok(low > 0.3 && low < 2, `and its lowest point skims the road without touching it (${low.toFixed(2)} above it)`);
  // the jump: his feet are tucked while he is up, and come forward for the road as he comes down
  json(await call('race_warp', { jump: 0, you: 'front', lead: 120 }));
  let up = 0, down = null;
  for (let i = 0; i < 50 && !down; i++) { json(await call('race_drive', { seconds: 0.1 })); const f = seen(await feet()); if (f.clear > 8.9 && isTucked(f)) up++; else if (up >= 4 && f.clear < 4 && isForward(f)) down = f; }
  assert.ok(up >= 4, 'in the air his feet are tucked (' + up + ' tenths of a second of it)');
  assert.ok(down, 'and they come forward for the landing');
  // his whip. A rival at his side (anywhere but behind him): the wing on that side smacks (its wrist well out past where he carries it), and nothing lashes behind him
  const strike = async () => (await node('tgl-strike')).position, tailX = async () => Math.abs((await node('tgl-tail')).position[0]);
  json(await call('race_drive', { seconds: 2 })); json(await call('race_warp', { to: 0.3, spread: 10 })); json(await call('race_drive', { seconds: 0.02 }));   // (at the back of the field, a length apart: the nearest is in the next lane and not behind him. One step, for the game to see who is near him now)
  const n0 = (await strike())[2]; json(await call('race_drive', { seconds: 0.05, keys: ['j'] }));
  let st = await strike(), out = 0, sway = 0;
  assert.ok(st[2] > n0 && st[0] === 1, 'beside a rival, his whip is a smack: ' + JSON.stringify(st));
  for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.05 })); const w = await wings(); out = Math.max(out, st[1] > 0 ? w.L[0] : -w.R[0]); sway = Math.max(sway, await tailX()); seen(await feet()); }
  assert.ok(out > 8, `the wing on that side lands it (its wrist out to ${out.toFixed(1)})`);
  assert.ok(sway < 1.2, `and no tail lashes (the fan stays behind him: ${sway.toFixed(2)} aside at most)`);
  // a rival behind him: both feet
  json(await call('race_drive', { seconds: 1.5 })); json(await call('race_warp', { to: 0.31, spread: 10, you: 'front' })); json(await call('race_drive', { seconds: 0.02 }));
  const n1 = (await strike())[2]; json(await call('race_drive', { seconds: 0.05, keys: ['j'] }));
  st = await strike(); let back = 0; sway = 0;
  assert.ok(st[2] > n1 && st[0] === 2, 'a rival behind him gets a kick: ' + JSON.stringify(st));
  for (let i = 0; i < 12; i++) { json(await call('race_drive', { seconds: 0.05 })); const f = seen(await feet()); back = Math.min(back, f.L[2], f.R[2]); sway = Math.max(sway, await tailX()); }
  assert.ok(back < -13, `with both feet (out to ${back.toFixed(1)} behind him)`);
  assert.ok(sway < 1.2, `and no tail lashes (${sway.toFixed(2)})`);
  assert.ok(lowFoot > 0.03, `through all of it his feet are never in the road (the lower one ${lowFoot.toFixed(2)} above it at the least)`);
  // THE WING LANGUAGE. A demonstration flies him where he is (forced poses: nothing of the game's physics is written). Each style
  // beats in its own measure (tgl-flight: x the beats his wings have made, y the stroke's depth in radians, z how far the wrist is let in)
  json(await call('race_drive', { seconds: 1.5 }));
  const flight = async () => (await node('tgl-flight')).position, sig = {};
  for (const sty of ['gull', 'raptor', 'pigeon', 'duck', 'swan', 'hummer']) {
    json(await call('race_pose', { expression: sty, hold: 0.1 })); json(await call('race_pose', { expression: 'fly', hold: 6 })); json(await call('race_drive', { seconds: 1.2 }));
    let up = null;
    for (let k = 0; k < 4 && !(sig[sty] && sig[sty].rate > 0.4); k++) {   // (a style that beats and then glides glides for some bars of the music, whose clock is the room's: two seconds may fall wholly in the glide, so it is looked at again)
      if (k) json(await call('race_pose', { expression: 'fly', hold: 6 }));
      const f0 = await flight(); json(await call('race_drive', { seconds: 2 })); const f1 = await flight(); up = await stance();
      sig[sty] = { rate: +((f1[0] - f0[0]) / 2).toFixed(2), depth: +f1[1].toFixed(2), fold: +(1 - f1[2]).toFixed(2) };
    }
    assert.ok(sig[sty].rate > 0.4 && up[2] > 3 && up[0] < 0.08, sty + ': in the air, flat, and beating: ' + JSON.stringify([sig[sty], up]));
  }
  // any two styles are told apart by the beat's rate (by a third), the stroke's depth (by a quarter of a radian) or the wrist's fold (by 0.15)
  { const names = Object.keys(sig); for (let i = 0; i < names.length; i++) for (let j = i + 1; j < names.length; j++) { const a = sig[names[i]], b = sig[names[j]];
      assert.ok(Math.max(a.rate, b.rate) / Math.min(a.rate, b.rate) > 1.33 || Math.abs(a.depth - b.depth) > 0.25 || Math.abs(a.fold - b.fold) > 0.15, names[i] + ' and ' + names[j] + ' are different birds: ' + JSON.stringify([a, b])); } }
  assert.ok(sig.duck.rate > 2 * sig.gull.rate && sig.swan.depth > sig.raptor.depth + 0.5 && sig.pigeon.fold > sig.swan.fold + 0.15, 'a duck whirrs, a swan beats deep, a pigeon folds its wing (how he feels at the moment colours each a little): ' + JSON.stringify(sig));
  json(await call('race_pose', { expression: 'gull', hold: 0.1 })); json(await call('race_pose', { expression: 'land', hold: 4 }));
  for (let i = 0; i < 50 && (await stance())[2] > 0; i++) { json(await call('race_drive', { seconds: 0.1 })); seen(await feet()); }
  assert.equal((await stance())[2], 0, 'he comes down');
  // the flight's fields by hand. A press ('flap') is ONE beat, and the downstroke begins with it
  json(await call('race_drive', { seconds: 1 }));
  let w0 = await wings(); for (let i = 0; i < 60 && !(Math.abs(w0.L[1] - w0.R[1]) < 1.5 && w0.L[1] > 3.5 && w0.L[1] < 7); i++) { json(await call('race_drive', { seconds: 0.1 })); w0 = await wings(); }   // (not from the middle of a drift, where one wing is already down on the road: from his wings carried level)
  const b0 = (await flight())[0]; json(await call('race_pose', { expression: 'flap', hold: 4 })); json(await call('race_drive', { seconds: 0.15 }));
  const w1 = await wings(), b1 = (await flight())[0]; json(await call('race_drive', { seconds: 0.1 }));
  assert.equal(b1 - b0, 1, 'a press is one beat of his wings');
  assert.ok(w1.L[1] < w0.L[1] - 0.6 && w1.R[1] < w0.R[1] - 0.6, 'and the downstroke begins with the press, from wherever each wing is (a moment on, both wrists are lower than they were): ' + fmt(w0) + ' then ' + fmt(w1));
  for (let i = 0; i < 3; i++) { json(await call('race_drive', { seconds: 0.25 })); json(await call('race_pose', { expression: 'flap', hold: 4 })); }
  json(await call('race_drive', { seconds: 0.2 }));
  const b2 = (await flight())[0], s2 = await stance(); assert.ok(b2 - b0 === 4 && s2[2] > 1.5, 'four presses, four beats, and he is up: ' + JSON.stringify([b2 - b0, s2]));
  // held: the glide (both wings spread, and he sinks slowly); the stoop (swept, and he drops); and the landing, feet first
  json(await call('race_pose', { expression: 'glide', hold: 3 })); json(await call('race_drive', { seconds: 0.7 }));
  const g1 = await wings(), s3 = await stance(); json(await call('race_drive', { seconds: 0.5 })); const s4 = await stance();
  { const out = (h) => Math.abs(h[0]) > 7.5;   // (a wing may be busy with a salute at whoever he has just passed: the other is still held out)
    assert.ok((out(g1.L) || out(g1.R)) && (out(g1.L) || raised(g1.L)) && (out(g1.R) || raised(g1.R)) && (await flight())[0] === b2, 'held, his wings are spread and still: ' + fmt(g1)); }
  assert.ok(s4[2] < s3[2] && s3[2] - s4[2] < 1.6, 'and he sinks slowly: ' + JSON.stringify([s3[2], s4[2]]));
  json(await call('race_pose', { expression: 'fly', hold: 2 })); json(await call('race_drive', { seconds: 1.2 })); const s5 = await stance();
  json(await call('race_pose', { expression: 'stoop', hold: 2 })); json(await call('race_drive', { seconds: 0.45 })); const d1 = await wings(), s6 = await stance();
  assert.ok(s5[2] - s6[2] > 1.5 && (swept(d1.L, d1.tL) || swept(d1.R, d1.tR)), 'the stoop: swept back, and dropping: ' + JSON.stringify([s5[2], s6[2]]) + ' ' + fmt(d1));
  json(await call('race_pose', { expression: 'land', hold: 4 })); let reach = false;
  for (let i = 0; i < 50 && (await stance())[2] > 0; i++) { json(await call('race_drive', { seconds: 0.1 })); const f = seen(await feet()); if (isForward(f)) reach = true; }
  json(await call('race_drive', { seconds: 0.2 })); if (isForward(seen(await feet()))) reach = true;
  assert.ok(reach && (await stance())[2] === 0, 'and he lands feet first');
  json(await call('race_pose', {})); json(await call('race_drive', { seconds: 1.5 }));
  { let s7 = await stance(); for (let i = 0; i < 16 && !(s7[0] > 0.2); i++) { json(await call('race_drive', { seconds: 0.25 })); s7 = await stance(); }   // (a boost pad under him on the way crouches him low for as long as it lasts)
    assert.ok(s7[0] > 0.2, 'and stands again: ' + JSON.stringify(s7)); }
  assert.ok(lowFoot > 0.03, `flying, his feet are never in the road either (${lowFoot.toFixed(2)})`);
  // a hit: the wings windmill, and his neck eases through it
  json(await call('race_drive', { seconds: 2 })); json(await call('race_fx', { hit: 1 }));
  const mo = json(await call('race_motion', { seconds: 4 })), pr = Object.fromEntries(mo.probes.map(q => [q.probe, q]));
  assert.ok(pr.wingL.travel > 20 && pr.wingR.travel > 20, 'hit, his wings windmill: ' + JSON.stringify([pr.wingL.travel, pr.wingR.travel]));
  assert.ok(pr.neck.snaps <= 2, 'and his neck eases through it: ' + pr.neck.snaps);
  assert.ok(image(await call('race_sheet', { rest: true, cell: 200 })), 'his sheet');
});

await check('flight: Tony Gabbiano is a flier; on the grid he is on the road; a beat of his wings lifts him and is counted; held, he sinks slower than let go; a stoop is faster down, adds speed and is paid on landing, a hop is not; up HIGH a boost pad and a hazard under him do nothing and LOW they do; he cannot pass the ceiling by flapping nor leave the corridor in the air; hit in the air he comes down; switched off, a press does nothing; a racer that is not a flier ignores the key', async () => {
  const you = async () => json(await call('race_state')).standings.find(r => r.you);
  const drive = async (seconds, keys = [], more = {}) => json(await call('race_drive', { seconds, keys, ...more })).you;
  const byHand = async (seconds, keys = []) => json(await call('race_drive', { seconds, autopilot: false, keys: ['arrowup', ...keys] })).you;   // (straight on: no drift's mini-turbo, no swerve round a hazard)
  const stage = async (fly) => json(await call('race_fx', { fly })).fly;
  json(await call('race_setup', { course: 'Victoria', character: 'tonyGull', difficulty: 'medium', seed: 3 })); json(await call('race_start'));
  await stage({ quiet: true, free: false });   // (the rivals keep their items: a stray shot would end a flight staged for something else. Free flight is switched OFF for this check: it is the corridor flight's, as published; the next check is free flight's)
  let me = await you();
  assert.ok(me.flier === true && me.fly && me.fly.on, 'he is a flier');
  assert.ok(!me.fly.air && me.fly.height === 0 && me.fly.flapN === 0, 'on the grid he is on the road: ' + JSON.stringify(me.fly));
  const BAND = 4;   // (the flight contract's: LOW under 4 above his riding height, HIGH from 4 up)
  // a stretch of open road with nothing on it: the widest gap between the course's pads, boxes, ramps and hazards that is under open sky
  const F = json(await call('race_features'));
  const marks = [0, 1, ...F.jumps.map(j => j.at), ...F.boostPads, ...F.itemBoxes, ...F.hazards.map(h => h.at)].sort((a, b) => a - b);
  const gaps = marks.slice(1).map((m, i) => ({ a: marks[i], len: m - marks[i] })).sort((x, y) => y.len - x.len);
  let at = null, CEIL = 0;
  for (const g of gaps.slice(0, 6)) { json(await call('race_warp', { to: g.a + Math.min(0.012, g.len * 0.15), you: 'front', spread: 60 })); const q = (await you()).fly; if (q.ceiling >= 19.9) { at = g.a + Math.min(0.012, g.len * 0.15); CEIL = q.ceiling; break; } }
  assert.ok(at != null, 'a stretch of open road to fly over');
  const open = async () => { json(await call('race_warp', { to: at, you: 'front', spread: 60 })); };
  // a beat: one press lifts him off the road and is counted
  let d = await drive(0.05, ['i']); me = await you();
  assert.ok(me.fly.air && me.fly.own && me.fly.flapN === 1 && me.fly.flapK > 0.8 && me.fly.launch === 'flap' && me.fly.vy > 20, 'a press is one beat, and lifts him: ' + JSON.stringify(me.fly));
  d = await drive(0.15); me = await you();
  assert.ok(me.fly.height > 3 && me.fly.flapN === 1, 'he is off the road on it: ' + JSON.stringify(me.fly));
  // ...and a hop and a landing is paid nothing
  d = await byHand(1.2, []); me = await you();
  assert.ok(!me.fly.air && d.boosts === 0 && !me.boosting, 'a hop and a landing gives no boost: ' + JSON.stringify({ boosts: d.boosts, fly: me.fly }));
  // held he glides; let go he falls: from the same height over the same road
  await open(); await stage({ height: 12, glide: true }); await byHand(0.4, ['i']); const glide = (await you()).fly;
  await open(); await stage({ height: 12 }); await byHand(0.4, []); const fall = await you();
  assert.ok(glide.glide === 1 && glide.vy > -6.5 && glide.vy < -5, 'held, he glides, sinking slowly: ' + JSON.stringify(glide));
  assert.ok(fall.fly.vy < -30 && glide.height > fall.fly.height + 3, `let go he comes down faster (after 0.4 s he is at ${fall.fly.height}, gliding at ${glide.height})`);
  // the stoop: faster down than a fall, and the height becomes speed; touching down out of it is paid with a boost
  await open(); await stage({ height: 16 }); d = await byHand(0.4, ['arrowdown']); const stoop = await you();   // (a dive of about 13: the speed it makes is 0.4 a unit of height)
  await open(); await stage({ height: 16 }); await byHand(0.4, []); const drop = await you();
  assert.ok(stoop.fly.stoop === 1 && stoop.fly.vy < drop.fly.vy - 10 && stoop.fly.height < drop.fly.height - 1.5, `the stoop is faster down (vy ${stoop.fly.vy} against ${drop.fly.vy})`);
  assert.ok(stoop.speed > drop.speed + 2, `and adds speed (${stoop.speed} against ${drop.speed})`);
  await open(); await stage({ height: 16 }); d = await byHand(0.9, ['arrowdown']); me = await you();
  assert.ok(!me.fly.air && d.boosts >= 1, 'touching down out of a real stoop gives a boost: ' + JSON.stringify({ boosts: d.boosts, fly: me.fly }));
  // the ceiling: beat after beat, he does not pass it
  await open(); let top = 0, beats = 0;
  for (let i = 0; i < 36; i++) { const a = await drive(0.05, ['i']), b = await drive(0.1); top = Math.max(top, a.flight.topHeight, b.flight.topHeight); beats += a.flight.beats; }
  assert.ok(beats >= 30, 'he beat ' + beats + ' times');
  assert.ok(top > CEIL * 0.7 && top <= CEIL + 1, `and cannot pass the ceiling by flapping (he reached ${top}; the ceiling is ${CEIL}, and the road may fall away under him by a little)`);
  // the corridor: full lock in the air, and the walls hold him as they hold a kart; past the road's edge the air is slow
  await open(); await stage({ height: 16, glide: true }); d = await byHand(2.5, ['i', 'arrowleft']);
  assert.ok(d.flight.ownSeconds > 1.2, 'he is in the air for it: ' + JSON.stringify(d.flight));   // (the glide ends where the banking brings the road up to him)
  assert.ok(d.flight.widest > 22 && d.flight.widest <= 22 * 2.2 + 1, `he cannot leave the corridor in the air (${d.flight.widest} from the middle of the road at the most; the wall is at ${(22 * 2.2).toFixed(1)} inside the bend and ${(22 * 1.28).toFixed(1)} outside it)`);
  assert.ok(d.flight.offRoadSeconds > 0.4 && d.minSpeed < 95, `and past the road's edge the air is as slow as the verge (down to ${d.minSpeed})`);
  // up HIGH a hazard under him does nothing; LOW it spins him, and spun in the air he comes down
  await open(); await stage({ height: 11, glide: true, hazard: 60, life: 1.5 }); d = await byHand(0.9, ['i']); me = await you();
  assert.ok(d.spins === 0 && me.fly.air && me.fly.band === 'high', 'up HIGH he passes over a hazard: ' + JSON.stringify({ spins: d.spins, fly: me.fly }));
  await open(); await stage({ height: 3, glide: true, hazard: 30, life: 1.5 }); d = await byHand(0.5, ['i']); me = await you();
  assert.ok(d.spins === 1, 'LOW, the same hazard spins him: ' + JSON.stringify({ spins: d.spins, fly: me.fly }));
  await open(); await stage({ height: 12, glide: true }); json(await call('race_fx', { hit: 1.2 })); d = await drive(0.75, ['i']); me = await you();
  assert.ok(me.spinning && !me.fly.air && me.fly.height === 0 && me.fly.glide === 0, 'hit in the air he comes down to the road, Flap held or not: ' + JSON.stringify(me.fly));
  json(await call('race_drive', { seconds: 1.5 }));
  // a boost pad: up HIGH he is over it, LOW he is on it
  let pad = -1;
  for (let k = 0; k < F.boostPads.length && pad < 0; k++) { json(await call('race_warp', { pad: k, lead: 45, you: 'front', spread: 60 })); if ((await you()).fly.ceiling >= 19.9) pad = k; }
  assert.ok(pad >= 0, 'a boost pad under open sky');
  await stage({ height: 13, glide: true }); d = await byHand(1.0, ['i']); me = await you();
  assert.ok(d.boosts === 0 && !me.boosting && me.fly.height >= BAND, 'up HIGH a boost pad under him does nothing: ' + JSON.stringify({ boosts: d.boosts, fly: me.fly }));
  json(await call('race_warp', { pad, lead: 45, you: 'front', spread: 60 })); await stage({ height: 3.5, glide: true }); d = await byHand(0.6, ['i']);
  assert.ok(d.boosts >= 1 && d.flight.topHeight < BAND, 'LOW, he takes it as a kart does: ' + JSON.stringify({ boosts: d.boosts, flight: d.flight }));
  // the switch: off, he is a kart and a press does nothing
  await open(); let sw = await stage({ on: false }); me = await you();
  assert.ok(sw.on === false && !me.flier, 'flight switched off: he is no flier');
  d = await drive(0.5, ['i', 'f']);
  assert.ok(d.airSeconds === 0, 'and a press does nothing (' + d.airSeconds + ' s in the air)');
  sw = await stage({ on: true }); await drive(0.05); d = await drive(0.2, ['i']);   // (a beat is a press: the key let go first)
  assert.ok(sw.on === true && d.airSeconds > 0, 'switched on again, he flies');
  // a racer that is not a flier ignores the key
  json(await call('race_setup', { course: 'Victoria', character: 'guido', difficulty: 'medium', seed: 3 })); json(await call('race_start'));
  json(await call('race_warp', { to: at, you: 'front', spread: 60 })); d = await drive(0.6, ['i', 'f']); me = await you();
  assert.ok(!me.flier && !me.fly && d.airSeconds === 0 && !d.flight, 'Tony the Guido ignores the key: ' + JSON.stringify({ air: d.airSeconds }));
});

await check('free flight: with it on, a Flap press on the road and a turn carry him over the wall and off the course, and he is not repositioned; his place in the race stops counting while he is away and the marker stands where he left; across the infield to a strand far ahead neither his lap nor his place moves, nor when he lands there; back at the marker the race counts again; he cannot land off the road, nor pass the world\'s ceiling, floor or outer bound, nor a tunnel\'s shell from outside; a rival flier and the autopilot\'s smart stay in the corridor; switched off, the wall holds him as before; a racer that is not a flier is untouched', async () => {
  const HW = 22, WALL = 2.2 * HW + 1;   // (the road's half-width; the corridor's wall at its furthest, inside a bend)
  const you = async () => json(await call('race_state')).standings.find(r => r.you);
  const stage = async (fly) => json(await call('race_fx', { fly })).fly;
  const byHand = async (seconds, keys = []) => json(await call('race_drive', { seconds, autopilot: false, keys: ['arrowup', ...keys] })).you;
  const beats = async (n, keys = [], gap = 0.2) => { let w = 0; for (let i = 0; i < n; i++) { await byHand(0.05, ['i', ...keys]); const q = await byHand(gap, keys); if (q.flight) w = Math.max(w, q.flight.widest); } return w; };   // (a beat is a press: the key let go between them)
  // by hand toward a place (a lap fraction, 'marker', or {x,z}), about `hh` over the floor, until within `near` of it
  const flyTo = async (look, { hh = 14, near = 30, max = 40, until } = {}) => { let flap = false;
    for (let t = 0; t < max; t += 0.15) { const f = await stage({ look }); if (f.look.dist < near || (until && until(f))) break;
      const k = []; if (f.look.turn > 0.06) k.push('arrowleft'); else if (f.look.turn < -0.06) k.push('arrowright');
      if (!f.air) k.push('i'); else if (f.height < hh - 2 && f.vy < 8) { flap = !flap; if (flap) k.push('i'); } else if (f.height < hh + 3) { k.push('i'); flap = true; } else flap = false;
      await byHand(0.15, k); }
    return stage({ look }); };
  const START = 0.10, FAR = 0.72, TUNNEL = 0.51;   // (Seraphina: open road, a strand across the infield, the middle of her tunnel)
  json(await call('race_setup', { course: 'Seraphina', character: 'tonyGull', difficulty: 'medium', seed: 3, rivals: null })); json(await call('race_start'));
  let f = await stage({ quiet: true, free: true });
  assert.ok(f.free.on, 'free flight is on');
  json(await call('race_warp', { to: START, you: 'front', spread: 60 }));
  // a Flap press on the road and a turn: over the wall and off the course
  await byHand(0.3); await beats(10, ['arrowleft'], 0.25);
  let me = await you(); f = me.fly;
  assert.ok(f.free.may && f.air && f.own && f.free.free && Math.abs(f.lat) > WALL + 8, `a press and a turn carry him over the wall (${f.lat} from the middle of the nearest road; the wall was at ${WALL} at the most): ` + JSON.stringify(f.free));
  assert.ok(f.free.offCourse && f.free.marker, 'he is off the course, and the marker stands: ' + JSON.stringify(f.free));
  const t0 = me.total, lap0 = me.lap, mk = f.free.marker;
  // ...and he is not repositioned (the rescue of a kart off the road comes after 3.2 s): four more seconds out there
  await beats(14, [], 0.25); me = await you(); f = me.fly;
  assert.ok(f.air && f.free.free && f.free.offCourse && f.free.away > 4, 'he is not repositioned: ' + JSON.stringify(f.free));
  assert.ok(me.total === t0 && me.lap === lap0 && f.free.marker.x === mk.x && f.free.marker.z === mk.z, `his place in the race has stopped counting (${me.total} against ${t0}) and the marker stands where he left`);
  // across the infield to a strand far ahead: neither his lap nor his place moves
  f = await flyTo(FAR, { hh: 14, near: 16 }); me = await you();
  assert.ok(f.look.dist < 20 && Math.abs(me.fly.lat) < HW && Math.abs(me.fly.free.at - FAR) < 0.03, 'he is over the road far ahead: ' + JSON.stringify({ look: f.look, lat: me.fly.lat, at: me.fly.free.at }));
  assert.ok(me.total === t0 && me.lap === lap0 && me.fly.free.offCourse && Math.abs(me.fly.free.place - me.fly.free.at) > 0.3, `and it has gained him nothing (the race has him at ${me.fly.free.place} of the lap, he is at ${me.fly.free.at})`);
  // ...nor when he lands there and drives on along it
  let d = json(await call('race_drive', { seconds: 4 })).you; me = await you();
  assert.ok(!me.fly.air && me.fly.free.offCourse && me.total === t0 && me.lap === lap0 && d.itemsPicked.length === 0, 'landed on the far strand he is a kart the race is not counting: ' + JSON.stringify({ air: me.fly.air, total: me.total, free: me.fly.free }));
  // back at the marker the race counts again, from where he left
  f = await flyTo('marker', { hh: 12, near: 8, max: 70, until: q => !q.free.offCourse }); me = await you();
  assert.ok(!me.fly.free.offCourse && Math.abs(me.total - t0) < 0.03, `back at the marker the race takes him up where he left (${me.total} against ${t0}): ` + JSON.stringify(me.fly.free));
  d = json(await call('race_drive', { seconds: 2.5 })).you; me = await you();
  assert.ok(me.total > t0 + 0.02 && !me.fly.free.offCourse, `and counts again (${me.total})`);
  // he cannot land off the road: let go over the infield he skims the floor, and a stoop does not take him through it
  let L = (await stage({ look: 0.20 })).look, off = null;
  for (const side of [1, -1]) { f = await stage({ place: { x: L.x + L.n[0] * side * 140, z: L.z + L.n[1] * side * 140, head: Math.atan2(L.t[0], L.t[1]) } });
    await byHand(1.3, []); me = await you(); if (Math.abs(me.fly.lat) > 2 * HW) { off = { side, fly: me.fly }; break; } }
  assert.ok(off, 'a place over the infield to let go at');
  assert.ok(off.fly.air && off.fly.free.free && off.fly.height > 2 && off.fly.height < 4.5 && off.fly.free.y >= off.fly.free.floor, 'let go away from the road he does not land: he skims the floor: ' + JSON.stringify({ height: off.fly.height, y: off.fly.free.y, floor: off.fly.free.floor }));
  f = await stage({ place: { x: L.x + L.n[0] * off.side * 140, z: L.z + L.n[1] * off.side * 140, head: Math.atan2(L.t[0], L.t[1]) } }); await byHand(1.0, ['arrowdown']); me = await you();
  assert.ok(me.fly.air && me.fly.height > 1.5 && me.fly.free.y >= me.fly.free.floor, 'nor does a stoop take him through the floor: ' + JSON.stringify({ height: me.fly.height, vy: me.fly.vy }));
  // the world's ceiling: beat after beat
  const B = me.fly.free.bound;
  await stage({ place: { x: L.x, z: L.z, y: B.top - 30 } }); await beats(22, [], 0.12); me = await you();
  assert.ok(me.fly.free.y <= B.top + 0.5 && me.fly.free.y > B.top - 14, `he cannot pass the world's ceiling by flapping (he is at ${me.fly.free.y}; it is at ${B.top})`);
  // the outer bound: flying straight out at it, he is turned back and never passes it
  await stage({ place: { x: B.x[1] - 280, z: (B.z[0] + B.z[1]) / 2, y: B.top - 60, head: Math.PI / 2 } });
  let turned = 0, most = -1e9; for (let i = 0; i < 9; i++) { await byHand(0.5, ['i']); f = (await you()).fly; turned = Math.max(turned, f.free.turnedBack); most = Math.max(most, f.free.x); }
  assert.ok(most <= B.x[1] + 0.01 && turned > 0.2 && Math.cos(f.free.head - Math.PI / 2) < 0.2, `the outer bound turns him back (he got to ${most} of ${B.x[1]}, and now heads ${f.free.head})`);
  // a tunnel's shell, from outside: flown at from either side he is carried over it, never through it, and is not in its tube
  const Tn = (await stage({ look: TUNNEL })).look;
  for (const side of [1, -1]) { await stage({ place: { x: Tn.x + Tn.n[0] * side * 150, z: Tn.z + Tn.n[1] * side * 150, head: Math.atan2(-Tn.n[0] * side, -Tn.n[1] * side) } });
    let over = 0; for (let i = 0; i < 22; i++) { await byHand(0.1, ['i']); f = (await you()).fly;
      if (f.free.shell && Math.abs(f.lat) < f.free.shell.half) { over++; assert.ok(!f.free.tube && f.free.free && f.free.y >= f.free.road + f.free.shell.top - 0.5, 'over a tunnel he is above its shell, not in it: ' + JSON.stringify({ lat: f.lat, y: f.free.y, road: f.free.road, shell: f.free.shell, tube: f.free.tube })); } }
    assert.ok(over >= 2, 'he crossed the tunnel from side ' + side + ' (' + over + ' looks over it)'); }
  // the autopilot's flight policies keep to the corridor, walls and all
  json(await call('race_warp', { to: START, you: 'front', spread: 60 }));
  for (const fly of ['smart', 'always']) { d = json(await call('race_drive', { seconds: fly === 'smart' ? 12 : 8, fly })).you; me = await you();
    assert.ok(d.flight.widest <= WALL && !me.fly.free.offCourse && (fly !== 'always' || d.flight.ownSeconds > 4), `the autopilot's ${fly} stays in the corridor (${d.flight.widest} from the middle at the most): ` + JSON.stringify(d.flight)); }
  // switched off, the flight is the corridor's: the wall holds him as before
  json(await call('race_drive', { seconds: 1.5 })); json(await call('race_warp', { to: 0.80, you: 'front', spread: 60 })); f = await stage({ free: false });   // (a stretch with no crab in it: at START he would reach the one at 0.14 now that the wall keeps him on the road)
  assert.ok(!f.free.on, 'free flight switched off');
  await byHand(0.3); const widest = await beats(10, ['arrowleft'], 0.25); me = await you();
  assert.ok(widest > HW * 0.5 && widest <= WALL && !me.fly.free.free && !me.fly.free.may && !me.fly.free.offCourse, `switched off, the wall holds him (${widest} from the middle at the most): ` + JSON.stringify(me.fly.free));
  await stage({ free: true });
  // a rival flier stays in the corridor; a racer that is not a flier is untouched
  json(await call('race_setup', { course: 'Victoria', character: 'guido', difficulty: 'medium', seed: 3, rivals: ['tonyGull', 'rickJr', 'fighter', 'ukiyo', 'nerd'] })); json(await call('race_start'));
  let flew = 0, looks = 0;
  for (let i = 0; i < 14; i++) { d = json(await call('race_drive', { seconds: 1.5, keys: ['i', 'r'] }));
    const g = json(await call('race_state')).standings.find(r => r.character === 'tonyGull'); looks++; if (g.fly.air && g.fly.own) flew++;
    assert.ok(g.flier && !g.fly.free.may && !g.fly.free.free && !g.fly.free.offCourse && Math.abs(g.fly.lat) <= WALL, 'the rival gull keeps to the corridor: ' + JSON.stringify({ lat: g.fly.lat, free: g.fly.free })); }
  me = await you();
  assert.ok(!me.flier && !me.fly && !d.you.flight && me.total > 0.05, 'Tony the Guido is untouched: ' + JSON.stringify({ total: me.total }));
  json(await call('race_setup', { rivals: null }));
});

await check('the origin story: the trailer opens from the home deck and by ?origin=1 and plays on the home record\'s bars (the cold open, the leak, the drop with every racer alone under its name, the crew, the countdown, the silence, the title) with none of the earlier cuts\' captions in it; a tap or Skip hands back a working home and frees its scene; ?origincut=2 and ?origincut=1 still play the second and first cuts', async () => {
  // out of whatever race the checks before left running, to the home, and in by the home deck's own button, as a player goes: it plays
  const m0 = json(await call('origin_film', { action: 'state' })).memory;
  const o = json(await call('origin_film', { action: 'open', via: 'button' }));
  assert.equal(o.open, true); assert.equal(o.built, true); assert.equal(o.playing, true, 'opened by its button, it plays'); assert.equal(o.cut, 3, 'the chip opens the trailer');
  assert.equal(o.buttons.length, 1, 'one Origin story button shows on the home deck: ' + o.buttons);
  assert.equal(o.home.state, 'menu'); assert.equal(o.home.shown, true, 'the home is not hidden, only covered'); assert.equal(o.home.inert, true); assert.equal(o.home.covered, true);
  assert.ok(o.length >= 45 && o.length <= 65, 'a trailer\'s length: ' + o.length);
  assert.deepEqual(o.sections.map(s => s.name), ['cold', 'leak', 'drop', 'breakout', 'title']); assert.deepEqual([o.bars.bpm, o.bars.bar], [100, 2.4], 'cut on the home record\'s bars');
  assert.ok(o.memory.geometries > m0.geometries + 40, 'its scene is built when it opens: ' + JSON.stringify([m0, o.memory]));
  await new Promise(r => setTimeout(r, 2500));
  const o2 = json(await call('origin_film', { action: 'state' }));
  assert.ok(o2.t > o.t && o2.sim > 0 && o2.beat === 'cold', 'its clock runs: ' + JSON.stringify([o.t, o2.t, o2.beat]));
  // a tap anywhere ends it: the home as it was, nothing of the film left in the page or on the GPU
  const c = json(await call('origin_film', { action: 'tap' }));
  assert.equal(c.open, false); assert.equal(c.dom, false); assert.equal(c.css, false); assert.equal(c.stats.freed.why, 'tap');
  assert.deepEqual([c.home.shown, c.home.inert, c.home.covered, c.home.state], [true, false, false, 'menu'], 'the home is back as it was');
  assert.ok(c.stats.freed.geometries > 40 && c.stats.freed.textures > 10, 'the tap freed its scene: ' + JSON.stringify(c.stats.freed));
  assert.ok(c.memory.geometries < o.memory.geometries - 40 && c.memory.textures < o.memory.textures - 10, 'its scene is off the GPU: ' + JSON.stringify([o.memory, c.memory]));
  // held on the tool's clock: the movements in order, each picture a function of its time
  json(await call('origin_film', { action: 'open' }));
  const at = async (t) => json(await call('origin_film', { action: 'seek', t }));
  const cast = ['sledge', 'spartan', 'juanJr', 'junseo', 'rayBegay', 'pharaoh', 'hillbillyJr', 'kasiJr', 'kingShot'], names = Object.fromEntries(json(await call('race_options')).characters.map(c => [c.id, c.name]));
  const stars = (f) => f.onStage.filter(id => id !== 'neoProto'), norm = (x) => String(x).replace(/\s+/g, ' ').trim().toLowerCase(), words = [];
  let calls = 0, tris = 0; const say = (f) => { if (f.type) words.push(f.type); calls = Math.max(calls, f.draw.calls); tris = Math.max(tris, f.draw.triangles); return f; };
  let f = say(await at(1.2)); assert.deepEqual([f.beat, f.shot, f.type], ['cold', 'mono', ''], 'it opens on the monolith, and says nothing');
  f = say(await at(3.2)); assert.deepEqual([f.beat, f.shot, f.type], ['cold', 'aisle', '200 VIALS.']); assert.deepEqual(f.onStage, ['neoProto'], 'cold storage: only the plain swimmer, in every vial');
  f = say(await at(6.6)); assert.deepEqual([f.shot, f.type], ['vial', 'NOT ONE NAME.']);
  f = say(await at(8.6)); assert.deepEqual([f.beat, f.shot], ['cold', 'read']);
  f = say(await at(12.6)); assert.deepEqual([f.beat, f.shot, f.type], ['leak', 'crack', 'ONE CRACK.']);
  f = say(await at(16.5)); assert.deepEqual([f.beat, f.shot], ['leak', 'creep']); assert.equal(stars(f).length, 0, 'before the drop nobody is anybody');
  f = say(await at(18.8)); assert.deepEqual([f.shot, f.type], ['void', 'EVERYTHING WOKE.']);
  assert.deepEqual(f.pops.map(p => p.id), cast, 'the cast, in order'); assert.equal(f.pops.filter(p => p.hero).length, 3, 'three of them get a bar of slow motion');
  assert.ok(Math.abs(f.pops[0].t - f.sections[2].t0) < 0.001, 'the first of them on the drop');
  const seen = [];
  for (const [k, p] of f.pops.entries()) {
    assert.ok(p.hero ? p.len > 2 : p.len >= 0.5 && p.len <= 1.3, 'a slam is half a second to a second: ' + JSON.stringify(p));
    const b = say(await at(p.t + (p.hero ? 1.6 : Math.min(0.4, p.len * 0.7))));
    assert.deepEqual([b.beat, b.shot, b.star], ['drop', p.hero ? 'hero' : 'slam', p.id]); assert.deepEqual(stars(b), [p.id], 'each of them alone in its shot: ' + b.onStage);
    assert.ok(norm(b.type).startsWith(norm(names[p.id]).split(' ')[0]), 'its name is the type: ' + b.type);
    const tag = b.tags.find(x => x.id === p.id); assert.ok(tag, 'and the game\'s plate beside it: ' + JSON.stringify(b.tags));
    assert.ok(norm(tag.name).startsWith(norm(names[p.id]).split(' ')[0]) && tag.epithet.length > 3, 'its own name and epithet: ' + JSON.stringify(tag));
    if (k === 1) seen.push(b.draw);
  }
  f = say(await at(f.cardsAt[0] + 0.5)); assert.deepEqual([f.shot, f.type], ['cards', 'EVERY LAST ONE.']); assert.ok(f.cards >= 12 && f.card >= 0, 'the rest of the roster, as the game\'s cards, one at a time: ' + JSON.stringify([f.cards, f.card]));
  f = say(await at(f.crewAt + 0.2)); assert.equal(f.shot, 'crew');
  f = say(await at(f.crewAt + 2.6)); assert.deepEqual([f.beat, f.shot], ['drop', 'crew']); assert.equal(stars(f).length, 9, 'the lot of them walk out: ' + f.onStage);
  f = say(await at(f.crewAt + 4.1)); assert.equal(f.type, 'THEY WALKED OUT.');
  f = say(await at(f.sections[3].t0 + 1)); assert.deepEqual([f.beat, f.shot], ['breakout', 'dive']);
  f = say(await at(f.countAt[1] + 0.25)); assert.deepEqual([f.beat, f.shot, f.count], ['breakout', 'grid', '2'], 'the countdown, on the beat'); assert.equal(stars(f).length, 5, 'five on the line');
  assert.ok(Math.abs((f.countAt[1] - f.countAt[0]) - 0.6) < 0.001, 'a beep a beat');
  f = say(await at(f.countAt[3] + 0.2)); assert.equal(f.count, 'GO');
  f = say(await at(f.titleAt - 0.6)); assert.deepEqual([f.shot, f.type], ['black', ''], 'black before the title');
  f = say(await at(f.titleAt + 3)); assert.deepEqual([f.beat, f.shot, f.title], ['title', 'title', true]); assert.match(f.type, /^RACE WARS/);
  assert.ok(calls < 200 && tris < 300000, 'a phone can draw it: ' + JSON.stringify({ calls, tris }));
  assert.ok(words.length > 15 && !words.some(w => /cold night|small bank|wrong door|carries|every shelf|found a pipe|looked at each other|deposits|isotope/i.test(w)), 'none of the earlier cuts\' captions or signs: ' + words.join(' | '));
  // back in time: the cast is rebuilt and stepped again from nought, to the same picture
  f = await at(f.pops[1].t + Math.min(0.4, f.pops[1].len * 0.7)); assert.deepEqual(stars(f), [cast[1]]); assert.deepEqual(f.draw, seen[0], 'the same frame, drawn the same');
  // its score: the home record's hook under a trailer's weight. No clipping; both silences silent; a sound on every cut the picture makes, within a frame
  const sc = json(await call('origin_film', { action: 'score' })).score;
  assert.equal(sc.clipped, 0); assert.ok(sc.peak < 0.9 && sc.rmsDb > -30 && sc.rmsDb < -14, 'its level: ' + JSON.stringify([sc.peak, sc.rmsDb]));
  assert.ok(sc.silences.length === 2 && sc.silences.every(s => s.rmsDb < -60), 'dead silence before the drop and before the title: ' + JSON.stringify(sc.silences));
  const cold = sc.sections.find(s => s.name === 'cold').rmsDb, drop = sc.sections.find(s => s.name === 'drop').rmsDb; assert.ok(drop > cold + 3, 'it opens quiet and drops loud: ' + JSON.stringify([cold, drop]));
  const must = ['the vault', 'the readout goes', 'ONE CRACK', 'the drop', 'the cards', 'the glass goes', 'into the pipe', 'beep 3', 'beep 2', 'beep 1', 'GO', 'the title'].concat(cast.map(id => (f.pops.find(p => p.id === id).hero ? id + ' lit' : 'slam ' + id)));
  for (const n of must) { const q = sc.cues.find(x => x.name === n); assert.ok(q && q.late >= -0.008 && q.late < 0.034, 'the sound lands on its picture: ' + JSON.stringify(q || n)); }
  // shown again, the same pictures: Skip hands the home back, and nothing more is left behind than the showing before left
  // (what stays after a first showing is what the racers' kits keep for themselves once drawn, as after any race with them in it)
  const m2 = json(await call('origin_film', { action: 'close' })).memory;
  json(await call('origin_film', { action: 'open' }));
  for (const p of f.pops) await at(p.t + 0.3);
  await at(f.crewAt + 2.6); await at(f.countAt[1] + 0.25);
  const e = json(await call('origin_film', { action: 'skip' }));
  assert.equal(e.open, false); assert.equal(e.stats.freed.why, 'tap'); assert.deepEqual([e.home.shown, e.home.inert, e.home.covered], [true, false, false]);
  assert.ok(e.stats.freed.geometries > 40 && e.memory.geometries <= m2.geometries + 5 && e.memory.textures <= m2.textures + 5, 'another showing leaves nothing more behind: ' + JSON.stringify([m2, e.memory, e.stats.freed]));
  // the cuts before it, kept: on the test bridge they are cut 2 and cut 1, each as it was published (its own length, its own shots, its own words)
  const c2 = json(await call('origin_film', { action: 'open', cut: 2 }));
  assert.equal(c2.cut, 2); assert.ok(Math.abs(c2.length - 62.833) < 0.01, 'the second cut is its own length: ' + c2.length);
  const c2b = json(await call('origin_film', { action: 'seek', t: 27.6 }));
  assert.deepEqual([c2b.cut, c2b.shot], [2, 'chain']); assert.ok(c2b.onStage.includes('hillbillyJr')); assert.match((c2b.tags.find(x => x.id === 'hillbillyJr') || {}).carries || '', /carries/i, 'its plates still say what each carries');
  const c2c = json(await call('origin_film', { action: 'close' })); assert.equal(c2c.open, false); assert.deepEqual([c2c.home.shown, c2c.home.inert, c2c.home.covered], [true, false, false]);
  const c1 = json(await call('origin_film', { action: 'open', cut: 1 }));
  assert.equal(c1.cut, 1); assert.ok(Math.abs(c1.length - 74.333) < 0.01, 'the first cut is its own length: ' + c1.length);
  const c1b = json(await call('origin_film', { action: 'seek', t: 27.6 }));
  assert.deepEqual([c1b.cut, c1b.shot, c1b.onStage.join()], [1, 'mut0', 'hillbillyJr']); assert.equal(c1b.readout.name, names.hillbillyJr); assert.equal(c1b.readout.carries.length, 3);
  const c1c = json(await call('origin_film', { action: 'close' })); assert.equal(c1c.open, false); assert.deepEqual([c1c.home.shown, c1c.home.inert, c1c.home.covered], [true, false, false]);
  json(await call('race_setup', { course: 'Ophelia', character: 'kasiJr', difficulty: 'medium', seed: 3 }));
  const r = json(await call('race_start')); assert.equal(r.state, 'race');
  const d = json(await call('race_drive', { seconds: 3 })); assert.ok(d.you.distance > 100, 'and the race runs: ' + d.you.distance);
  // ?origin=1: a visitor's own page opens straight into the trailer (waiting on a tap for its sound where the browser asks for one);
  // ?origincut=2 and ?origincut=1 into the cuts before it; a plain visit into none
  const { chromium } = await import('playwright');
  const exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), at2 = port || json(await call('scene_pages')).port;   // (the server's own port, when this check runs without the one that reads it)
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 780 }, hasTouch: true, isMobile: true });
    await ctx.addInitScript(() => { try { localStorage.setItem('sr_seen_home', '1'); } catch (_) {} });
    const p = await ctx.newPage(), errs = []; p.on('pageerror', x => errs.push(x.message));
    await p.goto(`http://localhost:${at2}/index.html`, { waitUntil: 'load', timeout: 120000 });
    await p.waitForFunction(() => { const s = document.getElementById('start'); return s && !s.classList.contains('hidden') && !document.body.classList.contains('booting'); }, null, { timeout: 120000 });
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => !!document.getElementById('origin')), false, 'a plain visit does not play it');
    const vis = await p.evaluate(() => ['originbtn', 'originbtn2', 'originbtn3'].filter(id => { const x = document.getElementById(id); return x && x.checkVisibility(); }));
    assert.equal(vis.length, 1, 'one door on the home at the owner\'s phone size: ' + vis);
    for (const [q, mark, gone] of [['origin=1', '.og-tc', '.og-low, #origin .og-read'], ['origincut=2', '.og-low', '.og-tc, #origin .og-read'], ['origincut=1', '.og-read', '.og-tc, #origin .og-low']]) {
      await p.goto(`http://localhost:${at2}/index.html?${q}`, { waitUntil: 'load', timeout: 120000 });
      await p.waitForSelector('#origin.og-on, #origin.og-need', { timeout: 180000 });
      assert.deepEqual(await p.evaluate(([m, g]) => [!!document.querySelector('#origin ' + m), !!document.querySelector('#origin ' + g)], [mark, gone]), [true, false], '?' + q + ' opens its own cut');
      if (await p.evaluate(() => document.getElementById('origin').classList.contains('og-need'))) await p.click('#origin .og-play');
      await p.waitForFunction(() => { const x = document.getElementById('origin'); return x && x.classList.contains('og-on') && +x.dataset.t > 0.3; }, null, { timeout: 120000 });
      assert.equal(await p.evaluate(() => document.getElementById('origin').dataset.beat), 'cold');
      await p.waitForTimeout(500);
      await p.click('#origin .og-skip');
      await p.waitForFunction(() => !document.getElementById('origin'), null, { timeout: 30000 });
      assert.deepEqual(await p.evaluate(() => { const s = document.getElementById('start'); return [s.classList.contains('hidden'), s.hasAttribute('inert'), document.body.classList.contains('origin-up')]; }), [false, false, false], 'and Skip hands the home back (?' + q + ')');
    }
    assert.deepEqual(errs, [], 'no page errors on the visitor\'s page');
  } finally { await b.close(); }
});

await check('the winner fixes himself up: first over the line he goes to the glass (his hair, his gear, one look, his hands on them), then down the road to an egg that is there for him, and the results come up; a loser does not, a tap goes to the results, and ?groom=0 is the finish as it was', async () => {
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), sleep = ms => new Promise(q => setTimeout(q, ms));
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  try {
    const open = async (q) => { const sp = json(await call('scene_pages')), had = sp.pages.map(p => p.page), tab = await b.newPage({ viewport: { width: 260, height: 460 } }), bad = []; tab.on('pageerror', e => bad.push(e.message));
      await tab.goto(`http://localhost:${sp.port}/index.html?mcp=${sp.port}${q}`, { waitUntil: 'load', timeout: 180000 });
      for (let k = 0; k < 400; k++) { const p = json(await call('scene_pages')).pages.find(p => !had.includes(p.page)); if (p) return { tab, page: p.page, bad }; await sleep(1000); } throw new Error('the page did not connect: ' + JSON.stringify({ q, bad, title: await tab.title(), at: await tab.evaluate(() => document.readyState + ' ' + (document.getElementById('start') || {}).className) })); };
    const drive = async (P, seconds, more) => json(await call('race_drive', { page: P.page, seconds, ...more })), state = async (P) => json(await call('race_state', { page: P.page }));
    const named = async (P, root) => { const r = await callRaw('scene_graph', { page: P.page, root, depth: 0 }); return !r.isError; };
    const grid = async (P, to, you, spread) => { json(await call('race_setup', { page: P.page, course: 'Victoria', character: 'tonyGuido', difficulty: 'medium', seed: 11, rivals: ['sledge', 'kingJr', 'proto', 'chad', 'juanJr'] })); json(await call('race_start', { page: P.page })); await drive(P, 1);
      json(await call('race_warp', { page: P.page, to, you, spread })); for (let k = 0; k < 40; k++) { const r = await drive(P, 1, { untilFinish: true }); if (r.ended === 'finished') return r.you.place; } throw new Error('never home'); };
    const board = (P) => P.tab.evaluate(() => ({ up: !document.getElementById('finish').classList.contains('hidden'), rows: [...document.querySelectorAll('#board .row')].map(r => r.textContent.trim()), took: getComputedStyle(document.getElementById('finish')).pointerEvents }));
    // the finish as it was, on a page of its own: the results after 7.6 s, and what they say
    const old = await open('&groom=0'); assert.equal(await grid(old, 1.97, 'front', 60), 1, 'he wins');
    assert.ok(!(await state(old)).finish, '?groom=0: no scene'); for (let k = 0; k < 6; k++) await drive(old, 1.2); assert.equal((await state(old)).state, 'race'); await drive(old, 0.8); assert.equal((await state(old)).state, 'done', 'the results after 7.6 s, as ever'); const was = await board(old); assert.equal(was.rows.length, 6);
    assert.equal(old.bad.length, 0, old.bad.join()); await old.tab.close();
    // the same race with it: the party, the glass, the road, the results
    const P = await open(''); assert.equal(await grid(P, 1.97, 'front', 60), 1, 'he wins');
    let f = (await state(P)).finish; assert.ok(f && f.who === 'Tony the Guido' && f.part === 'party' && f.row === 'tonyGuido', JSON.stringify(f)); for (let k = 0; k < 4; k++) await drive(P, 1.3); f = (await state(P)).finish; assert.equal(f.part, 'party', 'the celebration is his own for 5.5 s'); assert.ok(!(await named(P, 'gm-hose')), 'nothing made yet');
    const seen = new Set(), hands = new Set(); let glass = 0, count = -9, egg = null, came = 1e9, at = 5.2, st = null, most = 0;
    for (let i = 0; i < 60; i++) { await drive(P, 0.15); at += 0.15; st = await state(P); if (st.state === 'done') break; f = st.finish; seen.add(f.part); if (f.part === 'at the glass') { glass += 0.15; assert.ok(f.count >= count, 'the counts run on'); count = f.count; most = Math.max(most, f.hands.length); for (const h of f.hands) hands.add(h); assert.ok(await named(P, 'gm-rig')); }
      if (f.part === 'to the egg') { egg = f.egg; came = Math.min(came, f.egg.away); if (glass > 0 && egg.away > 100) assert.ok(await named(P, 'gm-egg'), 'an egg down the road'); } }
    assert.equal(st.state, 'done', 'the results come up by themselves'); assert.ok(at > 10.5 && at < 14, 'about twelve seconds in all: ' + at.toFixed(1));
    for (const k of ['at the glass', 'to the egg']) assert.ok(seen.has(k), k + ': ' + [...seen]); assert.ok(glass > 2.2 && glass < 4.6, 'about three seconds at the glass: ' + glass.toFixed(1)); assert.ok(most === 2 && [...hands].some(h => h === 'right comb') && [...hands].some(h => /pinch/.test(h)), 'a comb, and the chain: ' + [...hands]);
    assert.ok(egg && !egg.ownOfTheCourse && came < 100, 'he goes to it: ' + JSON.stringify({ egg, came }));
    { const now = await board(P), secs = t => { const m = /(\d+):(\d+\.\d)$/.exec(t); return +m[1] * 60 + +m[2]; }, won = secs(now.rows[0]); assert.equal(now.rows.length, 6); assert.ok(/Tony the Guido/.test(now.rows[0]) && now.rows.slice(1).every((r, i) => secs(r) >= secs(now.rows[i])), 'the board: ' + now.rows); assert.equal(now.rows.map(r => r.replace(/^\d\w+|\d+:\d+\.\d$/g, '')).sort().join(), was.rows.map(r => r.replace(/^\d\w+|\d+:\d+\.\d$/g, '')).sort().join(), 'the same six'); assert.ok(won > 0); } assert.ok(!(await named(P, 'gm-hose')) || (await state(P)).finish.hands.length === 0, 'his arms put away');
    // the next race: all of it gone
    assert.ok(await grid(P, 1.95, 'back', 30) > 1, 'he loses'); for (const k of ['gm-egg', 'gm-pool', 'gm-glow', 'gm-rig']) assert.ok(!(await named(P, k)), 'gone: ' + k);
    f = (await state(P)).finish; assert.ok(f && f.who !== 'Tony the Guido', 'it is the winner\'s: ' + JSON.stringify(f)); let cut = false; for (let i = 0; i < 14 && !cut; i++) { await drive(P, 0.25); f = (await state(P)).finish; cut = !!f && f.part === 'at the glass' && f.count > 2.5 && f.hands.length > 0; } assert.ok(cut, 'your film opens on the winner at the glass');
    await drive(P, 1.5); assert.equal((await state(P)).state, 'race'); await P.tab.mouse.click(130, 300); await drive(P, 0.1); assert.equal((await state(P)).state, 'done', 'a tap goes to the results, for a loser too');
    // a tap in the first two seconds does nothing; after them it is the results, and it presses nothing on them
    assert.equal(await grid(P, 1.97, 'front', 60), 1); await drive(P, 1); await P.tab.mouse.click(130, 300); await drive(P, 0.2); assert.equal((await state(P)).state, 'race', 'too soon'); for (let k = 0; k < 5; k++) await drive(P, 1.3); assert.equal((await state(P)).finish.part, 'at the glass');
    await P.tab.mouse.click(130, 300); await drive(P, 0.1); const cutTo = await board(P); assert.equal((await state(P)).state, 'done'); assert.ok(cutTo.up && cutTo.rows.length === 6); assert.ok(!(await named(P, 'gm-rig')) && !(await named(P, 'gm-egg')), 'cut short, nothing is left behind');
    // a key does the same, let go; one held since the race does not
    assert.equal(await grid(P, 1.97, 'front', 60), 1); await drive(P, 3); await P.tab.keyboard.down('x'); await drive(P, 0.1); assert.equal((await state(P)).state, 'race'); await P.tab.keyboard.up('x'); await drive(P, 0.1); assert.equal((await state(P)).state, 'done', 'a key');
    // a course that has its egg: it is that egg, and none is put on the road
    json(await call('race_setup', { page: P.page, course: 'Eve', character: 'sledge', seed: 11, rivals: null })); json(await call('race_start', { page: P.page })); json(await call('race_warp', { page: P.page, to: 0.955, you: 'front', spread: 60 }));
    for (let k = 0; k < 30 && (await drive(P, 1, { untilFinish: true })).ended !== 'finished'; k++); let own = null; for (let k = 0; k < 16 && !own; k++) { await drive(P, 0.8); f = (await state(P)).finish; own = f && f.egg; }
    assert.ok(own && own.ownOfTheCourse && !(await named(P, 'gm-egg')), 'Eve: her own egg: ' + JSON.stringify(f));
    assert.equal(P.bad.length, 0, P.bad.join()); assert.equal(json(await call('page_logs', { page: P.page, level: 'error' })).entries.length, 0, 'no page errors');
  } finally { await b.close(); }
  for (let k = 0; k < 30 && json(await call('scene_pages')).pages.length > 1; k++) await new Promise(q => setTimeout(q, 500));
});

// everybody still out when the race is called is given a time; it has to be the one they would have had
await check('late times: whoever is still out on a one-way course (Eve, Nova as she was and as she is) when the race is called gets the time they would have had, within a second, not two laps more; in a maze it is the shortest way left at 95 a second, right within a second for a racer who is nearly there and does not get lost', async () => {
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-features=LocalNetworkAccessChecks'] });
  try {
    // (pages of our own that answer in the game's own scope, as Penelope's check has)
    const open = async (tag, q) => { const pp = await b.newPage({ viewport: { width: 300, height: 560 } });
      await pp.route(u => /\/index\.html/.test(u.pathname), async rt => { const t = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), anc = "if(new URLSearchParams(location.search).has('mcp')) import("; assert.ok(t.includes(anc)); await rt.fulfill({ status: 200, contentType: 'text/html', body: t.replace(anc, 'window.__ev=s=>eval(s);\n' + anc) }); });
      await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&ltTest=${tag}${q}`, { waitUntil: 'load', timeout: 180000 });
      let P = null; for (let k = 0; k < 120 && !P; k++){ P = json(await call('scene_pages')).pages.find(v => v.url.includes('ltTest=' + tag)); if (!P) await new Promise(s => setTimeout(s, 1000)); } assert.ok(P, 'the page connects: ' + tag); return { pp, page: P.page, ev: s => pp.evaluate(q => window.__ev(q), s) }; };
    // the times are reckoned by the game, at the moment it reckons them; then the results are held back and everybody drives on home
    const late = async (P, course) => { const { page, ev } = P;
      json(await call('race_setup', { course, character: 'king', difficulty: 'easy', seed: 11, rivals: ['junseo', 'rastaJr', 'desiJr', 'vikingJr', 'choloJr'], page })); json(await call('race_start', { page }));
      await ev(`window.__lt={ fp:finProject, er:endRace, us:updateRacer, at:0, L:new Map() }; finProject=(m,end)=>{ const l=__lt; if(l.at) return; l.at=raceTime; const k=racers.map(r=>r._finW); l.fp(m,false); for(const r of racers) if(!r.finished) l.L.set(r,{ n:r.name, total:+r.total.toFixed(3), shown:r._finW, hit:false }); racers.forEach((r,i)=>r._finW=k[i]); };
        endRace=()=>{}; updateRacer=(r,dt)=>{ __lt.us(r,dt); const q=__lt.L.get(r); if(q && !r.finished && (r.spinT>0 || r.glueT>0)) q.hit=true; }; 0`);
      let S = null; for (let k = 0; k < 40; k++){ json(await call('race_drive', { seconds: 10, page })); S = JSON.parse(await ev(`JSON.stringify({ at:__lt.at, home:racers.every(r=>r.finished), won:Math.min(...racers.map(r=>r.finished?r.finishT:1e9)), late:[...__lt.L].map(([r,q])=>({ ...q, real:r.finished?r.finishT:null })) })`)); if (S.home) break; }
      await ev(`finProject=__lt.fp; updateRacer=__lt.us; endRace=__lt.er; 0`); const say = course + ' ' + JSON.stringify(S);
      assert.ok(S.home && S.at > S.won && S.late.length >= 2, 'the times were reckoned with some still out, and then they all came home: ' + say);
      const off = S.late.filter(q => !q.hit).map(q => Math.abs(q.shown - q.real)).sort((x, y) => x - y);   // (whoever was knocked about after it lost time nobody could have reckoned)
      assert.ok(off.length && off[off.length >> 1] <= 1 && off[off.length - 1] <= 1.5, 'the time shown is the one they would have had: within a second, and nobody out by more than a second and a half: ' + say);
      const byRoad = [...S.late].sort((x, y) => y.total - x.total).map(q => q.n), byTime = [...S.late].sort((x, y) => x.shown - y.shown).map(q => q.n); if (new Set(S.late.map(q => q.total)).size === S.late.length) assert.deepEqual(byTime, byRoad, 'in the order they had on the road: ' + say); };
    const now = await open('now', ''); await late(now, 'Eve'); await late(now, 'Nova');
    // the maze: nobody takes a wrong turning (that is chance, and no reckoning can know it); each racer's time is reckoned with 60 to 400 of the way to go, and then they drive it
    const { page, ev } = now; await ev(`mzNextBy.Penelope={no:12,mode:'six'}; mzSeedNext=null; mzSkillP=()=>1; 0`); json(await call('race_setup', { course: 'Penelope', character: 'king', seed: 3, page })); json(await call('race_start', { page }));
    const got = {}; for (let k = 0; k < 400; k++){ json(await call('race_drive', { seconds: 0.5, autopilot: false, page }));
      const a = JSON.parse(await ev(`(()=>{ const m=racers.find(r=>r.you), k=racers.map(r=>r._finW); finProject(m,false); const o=racers.filter(r=>!r.you).map(r=>({n:r.name, R:r._mzR, now:raceTime, t:r._finW, done:r.finished?r.finishT:null, hit:r.spinT>0||r.glueT>0})); racers.forEach((r,i)=>r._finW=k[i]); return JSON.stringify(o); })()`));
      for (const q of a){ const g = got[q.n] = got[q.n] || { s: [] }; if (!q.done && q.R > 60 && q.R < 400){ assert.ok(Math.abs(q.t - q.now - q.R / 95) < 0.01, 'the shortest way left, at 95 a second: ' + JSON.stringify(q)); g.s.push(+(q.t).toFixed(2)); if (q.hit) g.hit = true; } if (q.done) g.real = q.done; }
      if (a.every(q => q.done)) break; }
    const all = Object.values(got).filter(q => q.real && q.s.length && !q.hit), off = all.flatMap(q => q.s.map(t => Math.abs(t - q.real))).sort((x, y) => x - y); assert.ok(all.length >= 3, 'they came to the egg: ' + JSON.stringify(got));
    assert.ok(off[off.length >> 1] <= 1 && off[off.length - 1] <= 1.5, 'the maze: within a second, and nobody out by more than a second and a half: ' + JSON.stringify(got));
    await now.pp.close(); await late(await open('was', '&nova=1'), 'Nova');
  } finally { await b.close(); }
});

// a cup race is called after ten minutes, whoever is still out: what they are given, and what is never kept of it
await check('the called cup race: standing still for ten minutes on Eve you get the time a race\'s end would have given you, no laps she does not have; on Clara, a lap course, what it always was; neither is ever your best or your ghost, the cup counts on as ever, and a cup race you do drive home still leaves its ghost', async () => {
  const { chromium } = await import('playwright'), exe = ['/opt/pw-browsers/chromium'].find(fs.existsSync), port0 = json(await call('scene_pages')).port;
  const b = await chromium.launch({ headless: true, ...(exe ? { executablePath: exe } : {}), args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--mute-audio', '--disable-features=LocalNetworkAccessChecks'] });
  try {
    const pp = await b.newPage({ viewport: { width: 300, height: 560 } });   // (a page of our own that answers in the game's own scope, as Penelope's check has)
    await pp.route(u => /\/index\.html/.test(u.pathname), async rt => { const t = fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), anc = "if(new URLSearchParams(location.search).has('mcp')) import("; assert.ok(t.includes(anc)); await rt.fulfill({ status: 200, contentType: 'text/html', body: t.replace(anc, 'window.__ev=s=>eval(s);\n' + anc) }); });
    await pp.goto(`http://localhost:${port0}/index.html?mcp=${port0}&ceTest=1`, { waitUntil: 'load', timeout: 180000 });
    let P = null; for (let k = 0; k < 120 && !P; k++){ P = json(await call('scene_pages')).pages.find(v => v.url.includes('ceTest')); if (!P) await new Promise(s => setTimeout(s, 1000)); } assert.ok(P, 'the page connects'); const page = P.page, ev = s => pp.evaluate(q => window.__ev(q), s), sleep = ms => new Promise(q => setTimeout(q, ms));
    const kept = async () => { await sleep(1500); return ev(`JSON.stringify(Object.keys(localStorage).filter(k=>/^sr_(best|ghost)_/.test(k)).sort())`).then(JSON.parse); };   // (a ghost is packed a moment after the race)
    const go = async () => { await ev(`SIM.manual=true; SIM.cam=null; SIM.t=performance.now()/1000; cupGo(); 0`); for (let k = 0; k < 180 && await ev('state') !== 'race'; k++) await sleep(1000); assert.equal(await ev('state'), 'race', 'the cup race starts'); };
    // drive a little way, stand still till the others are home, and let the ten minutes be nearly up; what a race's end would give is asked of finProject just before
    const called = async () => { json(await call('race_drive', { seconds: 12, page })); for (let k = 0; k < 40 && !(await ev(`racers.every(r=>r.you||r.finished)`)); k++) json(await call('race_drive', { seconds: 10, autopilot: false, page }));
      assert.ok(await ev(`racers.every(r=>r.finished===!r.you)`), 'five home, you still out'); await ev(`raceTime=CUP_CAP-0.5; 0`); json(await call('race_drive', { seconds: 0.4, autopilot: false, page }));
      const w = JSON.parse(await ev(`(()=>{ const m=racers.find(r=>r.you), k=racers.map(r=>r._finW); finProject(m,false); const end=m._finW; racers.forEach((r,i)=>r._finW=k[i]); return JSON.stringify({ state, end, samples:GH.rec.s.length, won:Math.min(...racers.filter(r=>r.finished).map(r=>r.finishT)), best:Math.max(...racers.map(r=>r.total)) }); })()`)); assert.equal(w.state, 'race'); assert.ok(w.samples > 2, 'the run was being recorded');
      await call('race_drive', { seconds: 0.5, autopilot: false, page }); const d = JSON.parse(await ev(`(()=>{ const m=racers.find(r=>r.you); return JSON.stringify({ state, t:m.finishT, total:m.total, now:raceTime, laps:lapsOf(), place:gpRun.last[0], idx:gpRun.idx, pts:gpRun.pts.slice().sort((a,b)=>b-a), eggs:gpRun.eggs.reduce((a,b)=>a+b,0), mine:[gpRun.pts[0],gpRun.eggs[0]], table:document.querySelectorAll('#board .cr').length, next:document.getElementById('nextgpbtn').textContent }); })()`));
      return { ...w, ...d, state: d.state }; };
    await ev(`localStorage.setItem('sr_seen_home','1'); chosenType=SPERM_TYPES.find(t=>t.id==='king'); cupStart({ id:'c1', name:'Test Cup', courses:['Eve','Clara','Nova'] }); 0`);
    await go(); let r = await called(); const say = () => JSON.stringify(r);
    assert.equal(r.state, 'done', 'the race is called at ten minutes: ' + say()); assert.ok(Math.abs(r.t - r.end) < 0.5, 'Eve: the time a race\'s end would have given: ' + say()); const run = (r.t - r.now) / (0.985 - r.total); assert.ok(run > r.won && run < r.won * 1.2, 'Eve: what is left of one run, at a racer\'s pace: ' + say());
    assert.deepEqual([r.place, r.idx, r.pts, r.eggs, r.mine, r.table, r.next], [6, 1, [6, 4, 2, 1, 0, 0], 1, [0, 0], 7, 'Next: Clara →'], 'the cup counts it as ever: ' + say()); assert.deepEqual(await kept(), [], 'Eve: no best and no ghost of a time nobody drove');
    await ev(`document.getElementById('nextgpbtn').click(); 0`); await go(); r = await called();
    assert.equal(r.state, 'done'); assert.ok(Math.abs((r.t - r.now) - (r.laps - r.total) * r.now / r.best) < 0.5, 'Clara: the laps left at the best racer\'s pace, as it always was: ' + say());
    assert.deepEqual([r.place, r.idx, r.mine], [6, 2, [0, 0]], 'Clara: ' + say()); assert.deepEqual(await kept(), [], 'Clara: no best and no ghost of a time nobody drove');
    await ev(`document.getElementById('nextgpbtn').click(); 0`); await go(); for (let k = 0; k < 30 && await ev('state') === 'race'; k++) await call('race_drive', { seconds: 10, page });
    assert.equal(await ev('state'), 'done', 'Nova, driven home'); const k = await kept(); assert.ok(k.length === 1 && /^sr_ghost_Nova/.test(k[0]), 'a run that was driven leaves its ghost, as ever: ' + JSON.stringify(k)); assert.ok(await ev(`!document.getElementById('cuptrophy').classList.contains('hidden')`), 'and the cup comes to its trophy');
  } finally { await b.close(); }
});

await check('no page errors through all of it', async () => {
  const l = json(await call('page_logs', { level: 'error' }));
  assert.deepEqual(l.entries, []);
});

await client.close();
fs.rmSync(GOLDEN, { recursive: true, force: true });
const passed = results.filter(Boolean).length;
console.log(`\n${passed}/${results.length} passed`);
if (passed !== results.length) console.log('\nserver stderr:\n' + serverLog);
process.exit(passed === results.length ? 0 : 1);
