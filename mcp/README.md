# Sperm-Racer MCP server

Lets Claude **playtest** the game. It can set up a race, start it, drive it,
read the standings, photograph any racer up close, and read the console.

```
Claude ──MCP (stdio)──▶ mcp/server.mjs ──WebSocket──▶ index.html?mcp
                                       └── HTTP: serves this repo to that page
```

## Setup

```
cd mcp
npm install
```

**Claude Code:** the repo's `.mcp.json` registers the server as `sperm-racer`.
Start `claude` from the repo root and approve it when asked.

**Claude Desktop** (or any other MCP client) config:

```json
{ "mcpServers": { "sperm-racer": { "command": "node", "args": ["/absolute/path/to/Sperm-Racer/mcp/server.mjs"] } } }
```

## How driving works

A software-rendered browser draws a few frames a second. Driven in real time,
the race would run in slow motion, and how a run went would depend on the
machine. So `race_start` leaves the race **frozen on the grid**, and
`race_drive` advances it in **fixed 1/60 s steps** through `raceStep()`, the
same function the game's own loop calls. Every result is measured in game
seconds. A full four-lap race takes about 30 seconds of wall time.
While manual, the page also runs on a game-time clock (`SIM.t`), so timed
animation such as an expression held for 2 seconds lasts 2 game seconds, not
2 wall seconds.

Each step is a whole game frame without the drawing: the race, the racers, the
camera and the course's own world (Victoria's posters tearing, Eve's garden
answering the pack), so a drive leaves a course exactly as playing it would.

Your kart is driven through the game's own `keys` set, exactly as a keyboard
drives it. It runs either on **autopilot** (steers for the same look-ahead
point the AI uses, drifts the bends, fires items) or with **held keys**.

## Tools

| Tool | What it does |
|---|---|
| `scene_open` | Launch the game headless and connect to it |
| `scene_pages` / `scene_close` | List connected pages (and the URL for a live tab) / close a headless one |
| `race_options` | Every course, character and difficulty |
| `race_setup` | Course (index or name), character id, difficulty for the next race. `seed` makes the race repeatable — the same scenery, field, AI and effects on a fixed clock — for exact before/after comparisons. `rivals`: the five racers to race against, by id (`null` hands the field back to the game's own draw) |
| `race_start` | Start a solo race and wait out the countdown. `manual:true` (default) freezes it for `race_drive` |
| `race_drive` | Drive N game seconds on autopilot or held keys. Returns distance, speeds, off-road and airborne time, laps and splits, spins, boosts, place changes, items, **seconds spent in each expression** (for characters with a face rig), and the standings. `untilFinish:true` drives to the line. `fly` drives a flier (a racer whose roster row says `flier:true`, e.g. `tonyGull`) by a policy: `never` (the default), `smart` (as the rivals fly), `always` (holds a height), `stoop` (climbs and dives over and over); the reply's `flight` says what his flight did |
| `race_season` | **Balance and trouble spots from many headless races.** AI rivals don't use character stats, so each character races as you, on the same autopilot, against the same five rivals on the same seeded course. Per character: finishing time against the course median, place, wins. Per course: **hotspots**, where on the lap racers spun, got stuck, hit something solid or ran off the road |
| `race_state` | State, clock, and every racer's place, lap, speed, position, item, off-road and spin status. `music` is the race song's beat clock (bpm, phase in the beat and the bar) when a produced song is playing |
| `race_realtime` | Hand the race back to the page's own clock, or freeze it again |
| `race_camera` | `photo`: orbit one racer (azimuth relative to its heading, elevation, distance, `along` its body). `chase`: the game's camera, settled at once. `free`: from any world point to another, or framing a hazard by index |
| `race_warp` | **Jump the race to any point**: laps on a lap course, a fraction of the way to the egg on a point-to-point one. You go at the back of the field, so the chase camera sees the pack, with laps and checkpoints set as if driven. Eased course state, such as Ophelia's hour, snaps to it. Check a late part of a course without driving there. `jump`/`pad` put you a `lead` short of a jump pad or boost pad, so a shot catches the launch |
| `race_framing` | **Is the racer well shot?** Without returning a picture, it reports how much of the frame the racer fills, how much is hidden behind solid scenery or rivals, its box and centre, whether the edge cuts it, and ok/why. It works from two flat passes, the racer alone and the racer against the scene's depth |
| `race_select` | The character-select screen with a given racer on its 3D stage, plus the stage's build timings, and that racer's roster card as the grid shows it (`card`: name, epithet, emblem, whether both lines fit the plate; `cardNoRow`: the card a racer with no row in `CARD_META` gets) |
| `origin_film` | The origin-story film (how the racing began): open it held on the tool's clock or by the home screen's own button, draw its picture at any second, read its state (shot, beat, who is on stage, the type on screen, draw calls, what it holds), end it as a player does, or measure its score (level, clipping, how late each hit lands after its POP) |
| `race_studio` | One racer alone on a plain backdrop, lit by the course's lights or a studio rig. It uses render layers, so nothing else in the scene can leak into frame |
| `race_pose` | List a character's expressions, or force one (held for N seconds) |
| `race_sheet` | **The engine draws a character reference sheet** and returns it as one image: an 8-view turnaround, every expression, or your own cells. Use it to compare a model against concept art. `rest:true` draws a fresh build in its rest pose at a fixed heading instead of the live racer, so the same character gives the same pixels every time |
| `race_film` | **A filmstrip:** N frames over game time in one image, so motion can be judged. `still:true` keeps the race frozen while the racers' own animation (smoke, cloth, faces) runs |
| `scene_profile` | **Render cost per racer** (draw calls, triangles, materials, textures), the track and the scene. `trackTop` names the course's heaviest pieces and rolls identical ones together. `inView:true` counts only what the camera draws right now, by the piece it belongs to. `roster:true` builds every character off-screen and returns the whole table, build times included. It also counts **shader programs** per racer, for the track and in all: each is a compile the first time it is seen, a cost that does not depend on how fast the machine is |
| `race_palette` | **Which parts of a racer blend together on screen.** It renders the frame and an ID pass from the same camera (wind lines, glows and sprites sit out, and only the parts actually seen count, not what is behind a rival or smoke), then reports each part's share of the pixels, its real on-screen colour, and the closest pairs by CIE ΔE. Under about 10 reads as the same colour at racing distance. `vision` adds the closest pairs as a colour-blind player sees them (protanopia, deuteranopia, tritanopia) |
| `race_motion` | **How fluidly a racer moves.** It steps the race at 1/60 s and tracks the head, the neck's turn, the tail tip and every swaying part in the racer's own space. Per probe it reports RMS speed, acceleration and jerk, and *snaps*: frames whose jerk is far above that probe's median. Low jerk with few snaps reads as fluid; high jerk reads as popping. For a racer on the flow body it also reports the skin as drawn: the gap at the join, the spine's length against its rest length, and the sharpest bend between two rings. `series:true` adds the per-frame speed and the frames each snap fell on |
| `race_regress` | **Visual regression.** It draws a rest-pose turnaround (or the expressions) in studio light and compares it with that character's golden sheet: the share of pixels changed, a heat map of where, and pass/fail. The first run, or `update:true`, saves the golden. `course` snapshots a **course** instead: a seeded race warped to fixed points of the lap, the course alone (no racers, particles or effects) in the chase camera's frame, against its goldens |
| `scene_page` | The whole page as a player sees it (HUD, menus, overlays), not only the canvas. Headless pages only |
| `race_perf` | **Where the frame time goes.** It runs whole frames at a fixed step (or on the page's own clock) and reports: the frame by segment (sim, racers, camera, minimap, world, particles, render) with p50/p95/p99 and the worst frame; the browser's layout and style work; Chrome's CPU profile (top functions, and game functions with their callees); its allocation profile; and every shader compiled mid-race, with the frame it hit. `draw:false` measures the JavaScript alone |
| `race_record` | **Film a shot at an exact frame rate**, however slow the machine. The game is stepped 1/fps of game time per frame, the camera is placed for each frame (the chase cam, the game's own **first-person** lens, or a photo camera eased from one framing to another), and each frame is saved as a JPEG. `encode:true` adds an MP4. Each frame's telemetry (place, speed, boost, air, spin, slingshots) goes to `<name>.events.json`, and the result lists the shot's **moments**: boosts, take-offs and landings, slingshots, overtakes, spins, the finish, by frame, so an edit can cut on them. `qa:true` checks every frame (subject hidden, out of frame, tiny or cut by the edge; blown out, crushed, sudden flashes) and lists the frame ranges with a problem |
| `race_surface` | **What reads as plastic.** An ID pass by material over one racer, the course or the whole view: each material's share of the pixels and what it is made of (relief, colour map, vertex colours or no texture; roughness, clear coat; lit or unlit). An untextured smooth surface is flagged plastic |
| `race_alias` | **Where the picture will shimmer.** The frame at 1x against the same frame supersampled: the difference is detail finer than a pixel, which crawls in motion. Returns the materials responsible and a heat map |
| `race_hud` | **Can the HUD be read here?** Every visible piece of HUD text, as a WCAG contrast ratio against its glass panel blended over the frame (median and worst tenth), against the 4.5:1 or 3:1 minimum |
| `race_soak` | **Memory soak.** Race the courses round and round, seeded, with a garbage collection between races, and record GPU geometries, textures, shader programs, scene objects and the JS heap. Growth from the second round on is a leak |
| `race_audio` | Record the game's music for N seconds as a .webm, with the engine hum muted, for a soundtrack. `style` (and `bar`) plays any produced song from any bar, and the result gives the first downbeat's time in the file, so cuts land on the bar. **It analyses what it records**: loudness, peak and clipping, loudness range, gaps, the low/high balance, and how tightly the onsets sit on the beat grid. `sfxProbe` fires every sound effect over the music and reports how many dB each sits above it. `handover` (seconds in) fires the final lap's song change as the banner does, and the reply says how it went (`cross`: the course record out on its own bar line and your record in on that beat at its final-lap cue; `jump`: your own record to its cue; `wait`; `cut`), when it was asked and when it landed in the file's time, and the level and the share under 250 Hz before it, just before its line and just after |
| `race_features` | **Where the course's set pieces are**: jump pads, boost pads, item boxes, breakables and hazards, each by course position (laps, or the fraction of the way on a point-to-point), lateral offset and heading, the course's **outline** seen from above (96 points in a unit box), for drawing it, a lap's length, and on Victoria her twelve poster `sets` in lap order (id, where each begins, where its set change stands). Plan a shot, or warp to one |
| `race_audit` | **Scenery in the wrong place.** Every piece whose actual vertices reach into the driving corridor (with how far in, and where), and pieces that overlap one another, near-identical twins and clumps of the same thing skipped. Flat decals are ignored, and boost strips and jump wedges are listed apart as the course's own surfaces |
| `race_fx` | Hold a racing effect up on your kart for a look or a film (the slipstream's wind lines), switch Eve's living light off and on for an A/B look, or choose who is built on the flow body (`flowBody`: `false` nobody, `"all"` everybody, to audit). `boost` gives your racer a boost of a kind and `hit: seconds` spins it out as a rival's item does, to look at how a racer takes each. `fly` stages a flier's flight: `{on:false}` switches flight off, `{height, glide, vy}` puts him that high on his own wings, `{hazard: d}` lays a spin hazard d ahead, `{quiet:true}` keeps the rivals' items to themselves; for free flight (the player's flier, free of the road on his own wings) `{free:false}` throws its switch, `{place:{x,z,y,head}}` puts him in the air at a place in the world, and `{look: u \| 'marker' \| {x,z}}` reports where that is from him (how far, how far to turn). The reply's `fly.free` is his free flight as it stands: may he, is he, off course, the marker, the world's bounds. `shove: [sideways, forward]` pushes your racer's body while it stands; a racer with a balance model answers it (Big Shot Darius rocks, puts his arms out, and past his rim hops to catch himself), and the reply's `balance` reports hops, arms and lean |
| `scene_screenshot` / `scene_stats` / `scene_graph` / `page_logs` | Look, measure (draw calls and triangles per frame), inspect the object tree, read the console |

Try asking Claude: *"Race Tex Calloway on Ophelia at hard difficulty on
autopilot, then hold only the gas for 20 seconds. Where does each run lose
time?"* or *"Which racer's neck snaps the most? Measure the roster with
race_motion."*

## The bench: one page kept open, any tool from a shell

`mcp/bench.mjs` is a small daemon that owns one MCP client and one headless
game page, and a command that talks to it. It is for work at a terminal (or an
agent shelling out), where every `node` run would otherwise launch a browser,
load the game and throw it away.

```
node mcp/bench.mjs call race_setup '{"course":"Nova","character":"proto","seed":3}'
node mcp/bench.mjs call race_start
node mcp/bench.mjs call race_film '{"seconds":1,"frames":6}' whip    # -> [image saved: .../003-whip.jpg]
node mcp/bench.mjs json race_motion '{"seconds":4}'                  # the reply's JSON only
node mcp/bench.mjs reload                                            # index.html changed: a fresh page
node mcp/bench.mjs stop
```

`call` starts the daemon if it is not running. Images in a reply are written
to files (`BENCH_SHOTS`, default `mcp/.bench/shots`) and the reply carries
their paths. `BENCH_PORT` runs two benches side by side. From a script,
`import { bench } from './bench.mjs'` gives `t.call(tool, args, tag)` and
`t.json(tool, args)`.

To check one area in a minute instead of the whole suite:
`ONLY=lux,flow node mcp/test/e2e.mjs` runs only the checks whose names contain
one of those words (plus the two that bring the page up).

## Tools for building: compare, measure, review

Three tools that turn "look at it and decide" into something that can be
repeated and checked:

| Tool | What it does |
|---|---|
| `race_ab` | **One frozen frame under two settings**, side by side, with a map of what changed and the numbers (share of pixels changed, mean difference, where, and `bands`: the mean difference in eight bands, top to bottom). `a`, `b` are `race_fx` argument objects: `{lux:{on:false}}` against `{lux:{on:true}}`, `{tail:{}}` against `{tail:{happy:1}}`. |
| `race_light` | **The light, measured**: the share of the picture that is over-bright, how much glow LUX adds and where it is hottest, with a map. Tune a course's light by the numbers. |
| `race_review` | **The whole checklist in one call**, for a `character` (motion, the flow body's skin, a reference sheet, palette, surfaces, render cost) or a `course` (three views, HUD contrast, the light, what stands in the lane, shimmer; `deep:true` also races it to the finish and analyses its music). Every item comes back `{check, ok, value, want}`; `pass` is all of them. |

While a tool is driving the game, the page's own loop draws but adds no time:
what a tool captures is exactly the state its last step left, however long
the call took. (Before, a tail or a spring moved on between two captures of
"the same" frame.)

## LUX: the light pipeline

The game used to draw straight from the scene to the screen: anything brighter
than white clipped, every glow was a painted sprite, and nothing could happen
to the picture as a whole. `LUX` (index.html) draws the scene into an
off-screen target that keeps what is brighter than white, then makes the
picture from it:

- **Bloom from real light.** Over-bright pixels (a lit highlight, stacked
  additive light, a colour pushed past 1) spill into the picture round them: a
  five-level pyramid on a soft knee. What fits under white is not touched, so
  every course keeps its palette and only gains its light.
- **Shockwaves.** `luxRipple(worldPoint, strength)` sends a ring through the
  picture itself. The whip's crack, a boost lighting and a landing throw one.
- **The lens.** Colour fringing while you boost or spin, a soft vignette,
  `luxFlash(k)`.
- **Adaptive resolution.** The scene target drops a step when frames run long
  and climbs back when they do not; if a device cannot hold it at the floor,
  LUX turns itself off and the game draws as it always did.

It is built to fail safe. Each candidate target (half-float or 8-bit,
multisampled or not) is proved at start-up by drawing a known colour through
it and reading it back; a target that reports complete but does not draw is
skipped, and if none passes the old renderer is used. Phones and tablets use a
plain target smoothed in the last pass (FXAA) and capped at 2.4 million
pixels, about a quarter of the memory of the desktop's multisampled one.

It also watches its own pace, and is careful about what it blames itself for.
When frames run long it steps out for under a second and times the game
without it. If the game is as slow without it (a heavy course, or a phone held
to 30 frames a second) nothing is given up. If the pipeline is the cost, the
scene target shrinks a step at a time to half; only if frames are still far
longer than without it do the air and the smoothing go; and only after a
second timing agrees does it stand aside, for that course only. Every
`race_fx` reply carries `lux.pace` (the frame time, the base without the
pipeline, whether it is running lite). `race_fx {lux:{pace:{on, off}}}` runs
the rule on made-up frame times (ms with the pipeline, ms without) and
reports what it would give up, without changing the page; `{lux:{auto:true}}`
switches the rule on under the tools, where it is off by default.

`?lux=0` turns it off. A course asks for its own light with
`TRACKS[i].lux={bloom, thr}` (Nova does; Stacey as she stood, `?stacey=0`, pushes
both further, for her white lines and her neon night). From the tools:
`race_fx {lux:{on, aa, scale, bloom, thr, knee, vig, persist, ripple, flash, reset}}`
(and any key of the air below)
sets it, and every `race_fx` reply reports what the GPU gave it and the light
in force.

### The air: heat and mist

The scene target keeps its depth as a texture (24 bits, proved at start-up
like the colour), so the last pass knows how far away each pixel is and where
in the world it lies. Two things use it, both off unless a course asks:

| key | what it does |
| --- | --- |
| `heat` | bends the picture in climbing bands where the view runs far and near level (1 = a hot road). `heatNear`, `heatFar`: the distance over which it comes in. `heatEl`: how far above the horizon it reaches. Nothing nearer than `heatNear` moves, and a far pixel never borrows from a near one. |
| `mist` | the most opaque a layer of steam or fog lying on the player's road can get (0..1). `mistH` its depth in units, `mistDen` its thickness, `mistAir` a plain distance haze on top, `mistCol` its colour, `mistWisp` how patchy, `mistScale` the wisps' size, `mistRise` how fast they drift and climb, `mistGlow` how much nearby glow it picks up. |

**The depth of the air** (`aer`) is a whole atmosphere over the course,
thinning upward with a scale height `aerH`. What a pixel loses to it is the
light lost along its own line of sight: a look straight up crosses the least
air there is, a look at the horizon the most, a far hill more than a near one.

| key | what it does |
| --- | --- |
| `aer`, `aerDen`, `aerH` | the most opaque it gets, its thickness at the ground, its scale height. `aerY`: its floor as a height in the world (unset: the player's road), so a summit stands in thinner air than the valley. |
| `aerCol`, `aerZen` | the colour deep air goes to, and the colour thin air has (near things go one way, far things the other) |
| `aerSky` | how much of it the sky itself takes (default a half: a painted sky has its own horizon) |
| `aerSun`, `aerSunP`, `aerSunCol` | the air lights up toward the sun: the course's sun light, its direction and colour, unless `sunDir:[x,y,z]` / `aerSunCol` say otherwise |
| `amb` | how far the mist and the air take the colour of the course's ambient light as it stands this frame (a course whose light changes through the lap changes its air with it) |
| `mistY` | the mist's floor as a height in the world (unset: it lies on the player's road): a cloud deck you climb out of |
| `mistSteps`, `mistCell` | the air drawn in that many flat steps (cut paper, a print), and its wisps in square cells that size (blocks, tiles) |
| `lit`, `litCol`, `litR` | **the air's light on the racers**: the scene's low point light rides at the player's side in the air's own colour (or `litCol`), reaching `litR`. Lit materials take it as any light; the cel racers take it as one more band and a sheen along the edge. |

A course's air can follow the race: `TRACKS[i].air=(S,X)=>{...}` is handed the
race as the air feels it every frame and writes the keys it wants into `X`.
`S` has `u` (0..1 through the whole race), `lap`, `laps`, `prog`, `place`,
`beat` / `down` (1 on each beat / each bar's first beat, falling away), `bar`,
`boost`, `speed`, `fly`, `final` (the last lap, eased), `y` (the road's
height), `tunnel`, `near` (how much of the way to the egg), `t`, `still`.

Every course but Delilah, Clara, Bianca, Stacey and Pixie has air of its own. Some of
what the others do with it: Valentina's cloud lies in the valley and the
summit stands above it; Pixie's fog, as she stood (`?pixie=0`; now she has none,
a console has no haze), is blocks and steps and its light cycles a four-colour
palette on the beat; Paige's distance is sheets of tracing paper;
Namie's is a printmaker's three flat tints, with spray by the wave; Aurora
runs from rose mist before the sun to a clear morning; Ophelia's evening mist
rises off the stream; Iris has gusts of hot wind and a cool slot; Seraphina's
air breathes and flushes on the pulse; Nova's fills with the star's light as
you near it; in the two labyrinths the fog warms as the egg gets nearer.

**The warp.** A boost tears the air open: for as long as it lasts the player
drives down a tunnel of the course's own air. Its throat is where they are
headed. Round it the edge of the picture darkens and the distance dissolves
into the air (far things first, by depth), lanes of light and ribs of it run
outward along the walls, the far picture is drawn out toward the throat, and
there is light at the end. Nothing near the lens is touched, so the racer
keeps its edge, and the air's light on the racers comes up with it. Its colour
is the course's air (the light on the racers, or the mist's and the deep
air's), a pad's blue-white on a course with none, or `warpCol`; `warp` scales
it per course (0: never). It opens fast and closes over about a second. A
player who asked for less motion never sees it, nor does a reference sheet.
`race_fx {lux:{warpHold:1}}` holds it open for a look (`reset` lets go), and
every `race_fx` reply says how far open it is (`lux.warp`).

The warp has **degrees**, one for each kind of boost (`BOOST` in the game: how
long each lasts, as it always did, and how far it opens the warp):

| boost | seconds | degree | what you see |
| --- | --- | --- | --- |
| a drift's mini-turbo (short / long) | 0.5 / 0.9 | 0.38 / 0.5 | a flick of streaks at the picture's edge |
| landing a jump | 0.7 | 0.46 | the same, a little more |
| a slingshot out of a rival's tow | 0.7 | 0.6 | streaks reaching in from the edge |
| a boost pad | 0.85 | 0.72 | the walls come in: streaks across the picture, the edge darkens, the distance is drawn out |
| a rocket start | 1.3 | 0.86 | nearly the whole tunnel |
| the boost item | 1.4 | 1.0 | the whole tunnel: ribs passing, light at the end, a flash as it opens |

The higher it opened the slower it closes, so the item's is the longest as
well as the most. `race_fx {boost:'driftS' | 'driftL' | 'land' | 'sling' |
'pad' | 'start' | 'item'}` gives your racer that boost as the game does, and
the reply's `boosts` lists the table.

`persist` (0..1, per 60th of a second) is the AFTERGLOW: the glow layer feeds
back into itself, the brighter of what is lit now and what was lit a moment
ago, so a light moving across the picture leaves a fading trail, as a vector
monitor's phosphor does. Only the glow trails; the picture stays sharp. It
fades on game time, so a frame a tool holds shows no trail. Vera uses it
(0.8), with her lines driven past white so they bloom and a violet haze lit
by them.

Marina (steam on an indoor pool), Lily (dusk mist on the pond), Rosalie
(a hot afternoon on the boards), Felicity (heat and dust at the end of a day on
the loom), Perla (a studio hazer, with dry ice on the board under the plinth)
and Eve (a night mist in the garden's hollows, lit by what glows in it, with
short trails) set them in `TRACKS[i].lux`. Perla's towers also throw BEAMS into
her haze: a soft cone of each gel from the lamps to the road (one draw for all
seven), and on every bar the tower over your set-up fires like a strobe. A course can also
change any of these keys as the race goes: its own tick sets `LUX.live` each
frame (Lucy does: heat off the boards at dusk, a sea mist and a harder glow by
night; Eve's mist takes more of the garden's light as the egg's call swells, and
floods when you reach her). `LUX.live` sits between the course's settings and a tool's, and is
cleared when another course is built. Try values with
`race_fx {lux:{heat:1.4, mist:0.5, ...}}` and compare with `race_ab`;
`{lux:{reset:true}}` goes back to the course's own. The reply's `lux.depth`
says whether the GPU gave a depth texture; without one the air assumes flat
ground at the player's road. A player who asked for reduced motion keeps the
mist, standing still, and gets no heat. Reference sheets have neither. `race_film` runs the lens on the film's clock, so a strip shows a
shockwave travel.

## The flow body (the avatar template)

The stock racer is three parts that meet: a ball for a head, a tube stuck into
the back of it and a ball joint for a neck. The flow body (`FLOW KIT` in
index.html) is one swimmer:

- **one skin** from the nose to the tail's tip, so there is no seam where the
  tail leaves the head;
- **one spine** under it. The head turns about the back of the skull and the
  neck bends with it. The tail keeps its rest length through a swim, a turn
  and a lash, so no skin is pulled long or folded;
- **a sprung head**: the game's look and a kit's own nod are requests that are
  eased and sprung, so a glance starts from rest and settles;
- **follow-through** from what the kart does: the tail tracks round a corner,
  streams out in a drift and trails a jump.

**The tail acts.** On a flow body the tail says what the racer is doing and
feeling, each state its own movement on the one curve (so they blend, and the
tail keeps its length through all of them):

| state | when | the tail |
|---|---|---|
| steady pace | racing | Juan's swim: one broad, flat S sweeping side to side; its beat and reach rise with speed, no two strokes quite alike |
| speed burst | a boost | one big kick with a half-second corkscrew flourish, then the same S, wider and quicker, while the boost burns |
| happy | an overtake, a hit landed, a podium | carried high, tip curled up, wagging |
| frustration | overtaken, after a spin, a poor finish | carried low, the swim nearly stops, slow hard slaps side to side |
| alarm | someone bearing down | straight up and stiff, a shiver running down it |
| knocked out | spinning | limp |
| braking | slowing hard | flares wide and lifts |
| in the air | a jump | streams up behind |
| the whip | the tail-whip | wind-up, strike, then it carries on past the strike with the tip coiled and springs back |

`race_fx {tail:{happy:1}}` holds any of them on your racer to look at or film
(`{tail:null}` hands it back to the race), and `race_fx {}` reports what the
tail is acting now (`tailAct`).

Three racers wear it: `Proto` (the template with no costume, the one to look at
when the body changes), `Kasi` and `Chad Brody`. Everyone else is on the stock
body until moved.

Two 8 s runs of the same seeded race on each body, measured by `race_motion`:

| | neck jerk | neck snaps | gap at the join | tail length vs rest |
|---|---|---|---|---|
| Proto, stock body | 1648, 3120 | 80, 72 | two parts | stretches |
| Proto, flow body | 97, 126 | 1, 0 | 0 | 0.9997 to 1.0004 |
| Kasi, stock body | 1640, 2377 | 80, 110 | two parts | stretches |
| Kasi, flow body | 110, 104 | 0, 0 | 0 | 0.9997 to 1.0004 |

**To move a racer onto it**, add its id to `FLOW_IDS`: `{}` for the template's
teardrop neck, `{neck:null}` if its collar was built round the old junction.
Its kit gets the same handles as before (`head`, `tailMesh`, the neck group),
and the head and tail keep the old UVs, so textures still fit. A kit may need
one of these and nothing else:

- it re-seats a part on a ring of the tail every frame: pin it once with
  `flowRide(g, part, z)` (the Viking's bracer does this);
- what it wears on the body (a collar, a cuff, beads: anything marked
  `bodyPart` behind the skull) needs nothing: those pieces are bound to the
  skin and bend with the neck (`flowBind`);
- it paints the skin: `flowPaint(g, f)` writes vertex colours;
- it re-sculpts the head's surface: call `flowSeal(g)` after (clay does);
- it has a body of its own (the dragons, Tex, the bead, voxel and wire
  racers): it is left as it is.

**To check one before moving it**, `race_fx {flowBody:"all"}` builds every
racer on the flow body and `{flowBody:false}` builds none, so the same seeded
race can be measured both ways. `race_motion` reports the skin as drawn
(`skin.seamGap`, `lengthMin`, `lengthMax`, `maxBendDeg`) beside the jerk and
snaps. Fitted that way, 34 of the 48 racers take the body (the other 14 have
bodies of their own): the neck's median jerk falls from 1171 to 98 and its
snaps from 773 to 29 across them, with no gap and the tail within 0.04% of its
length on every one. Rick is the one to leave: his head twirl is a gag for a
ball on a stick, and a neck only bends so far (`FLOW.BEND`).

## Fluid copies

`Guido Tony · Fluid` and `Sid Spitfire · Fluid` are the same racers with a
motion layer on top (`fluidify()` in index.html). The originals are
unchanged. The layer adds:

- a damped spring in the neck, so a glance eases in and settles;
- springs in every swaying part, driven by what the body actually does, with
  their inputs smoothed so a boost or a bump bends them without a jolt;
- a lagged bank into turns, squash and stretch on boosts and landings, and
  breathing at rest;
- a swim that glides between speeds.

Over four races of 6 s each, `race_motion` measures:

| | neck jerk | neck snaps | sway jerk | sway snaps |
|---|---|---|---|---|
| Guido Tony | 5622 | 60 | 22835 | 485 |
| Guido Tony · Fluid | 91 | 2 | 426 | 15 |
| Sid Spitfire | 3778 | 52 | 9092 | 348 |
| Sid Spitfire · Fluid | 80 | 1 | 254 | 3 |

To give another racer the layer, add `['<newId>', '<originalId>']` to
`FLUID_COPIES`, plus a roster entry, and its `SR_BASE` and `SEL_VARIANTS`
entries.

## A live tab

Open `http://localhost:7458/index.html?mcp` while Claude Code runs on the same
machine. You get real GPU timings, and a small `● MCP :7458` badge appears. The
tools then drive your tab instead of a headless one.

## Safety

- The server binds to `127.0.0.1` only.
- The WebSocket only accepts pages served from localhost. Add more origins
  with `SPERM_RACER_MCP_ORIGINS`.
- The page never dials the bridge without `?mcp`, so the deployed game is
  untouched.
- There is no `eval` tool. An agent gets the verbs the page exposes.

## Environment

| Variable | Default | Meaning |
|---|---|---|
| `SPERM_RACER_MCP_PORT` | `7458` | HTTP and WebSocket port. If it's busy, the next 9 ports are tried. `0` picks any free port. Tesserae-Engine's server uses 7457, so both can run at once |
| `SPERM_RACER_MCP_ORIGINS` | none | Extra page origins allowed on the bridge |
| `CHROMIUM_PATH` | auto | Browser for `scene_open`. Otherwise Playwright's own browser, then your installed Chrome |
| `SPERM_RACER_MCP_IMAGE_MAX` | `800` | Width of the pictures tools return (0 = full size). Pictures cost the agent that looks at them in proportion to their pixels, so tools return a working size; files on disk keep full size. Most image tools also take `maxWidth` |
| `SPERM_RACER_MCP_BASELINES` | `mcp/baselines` | Where `race_regress` keeps golden sheets. They are per machine (a GPU and a software renderer draw differently), so the folder is git-ignored |

## Test

```
npm test          # SHOTS=some/dir npm test  keeps the screenshots
```

The test covers 27 checks over stdio. Among them: the real-time loop still
running the race, a page without `?mcp` staying inert, Rusty Malone's
expression rig, studio and sheets, Guido's Fluid copy measuring smoother
than Guido, and a rest-pose sheet coming out pixel-identical between runs.

The page-side bridge, `bridge.js`, is the same file as Tesserae-Engine's
`examples/lib/mcp-bridge.js`. Keep the two in step.
