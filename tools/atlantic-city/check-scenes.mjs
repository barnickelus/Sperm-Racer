// Run with node tools/atlantic-city/check-scenes.mjs. No packages or browser needed.
// The talk people have among themselves (g_scene.js, from the lines of g_scene_lines.js). Each rule is one
// sentence; a rule that fails prints its sentence. List them with --rules; print some talk with --show.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url)).toString();
const lines=read('g_scene_lines.js'), threads=read('g_threads_lines.js'), fresh=read('g_fresh.js'), engine=read('g_scene.js'), page=read('../../atlantic-city.html');
assert([lines,threads,fresh,engine].every(f=>page.includes(f.trim())),'Rebuild after editing g_scene.js, g_scene_lines.js, g_threads_lines.js or g_fresh.js');
const rules=[];
const report=process.argv.includes('--report');   // (--report: say what is broken and go on, instead of stopping at the first)
const rule=(sentence,holds,why)=>{ rules.push(sentence); if(report){ if(!holds) console.log('BROKEN: '+sentence+(why ? '\n  '+why : '')); return; } assert(holds,'Broken rule: '+sentence+(why ? '\n  '+why : '')); };

// ---- a stand-in world: only what putting talk together looks at
let seed=7; const rand=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
const W={t:0, era:'1927', hour:15, night:0}, WX={tags:['clr','dry'], sea:['roll'], ft:2.5}, SURF={riders:[]}, CAL={day:['10-29']};
const world={ W, WX, SURF, CAL, __rand:rand, clamp:(v,a,b)=>Math.max(a,Math.min(b,v)), R1:(a,b)=>a+(b-a)*rand(), FEM_KINDS:new Set(),
  hoursNear:(x,z,out)=>out,   // (the town's hours: g_hours.js)
  townScene:()=>null,   // (news and the talk of the year are g_town.js: check-town.mjs)
  mindOf:r=>r.mi, acCasting:{look:r=>({age:r.age})}, pplPos:(r,o)=>{ o.x=r.x; o.y=0; o.z=r.z; return o; }, wlRM:()=>false,
  NOW:()=>W.era==='1987'||W.era==='now', Y87:()=>W.era==='1987', TODAY:()=>W.era==='now', Y29:()=>W.era==='1929', Y32:()=>W.era==='1932', CRASH:()=>W.era==='1929' && CAL.day[0]>='10-24', FALL:()=>W.era==='1929' && CAL.day[0]>='10-01', OFFS:()=>W.era==='now' || (W.era==='1929' && CAL.day[0]>='10-01'),
  eraTag:()=>({'1927':'27','1932':'32','1987':'87',now:'nw'})[W.era]||(CAL.day[0]>='10-24' ? '29' : 'bm') };
const S=vm.runInNewContext('Math.random=__rand;\n'+fresh+'\n'+lines+'\n'+threads+'\n'+engine+'\n({SC_L,SC_FAM,SC_STANCE,SC_LAST,SC_KIND,SC_CHEM,SC_VAL,SC_CUE,SC_TH,FRESH,scFit,scCtx,scCompose,scPickW,SCN})',world);
const ERAS=['1927','1929','1932','1987','now'], BONDS=['sweet','wed','pals','kin','work'];
const WHY={'1927':['moon','trip','hol','local','conv'], '1929':['local','bust','job','conv','hol'], '1932':['local','bust','job','conv','hol'], '1987':['gamb','hol','local','job','show','bus'], now:['local','trip','hol','gamb','show','job']};
const HOURS=[8,12.5,15.5,19,22.5], SKIES=[['clr','dry'],['rn'],['fog','dry'],['gry','dry','wnd'],['clr','dry','hot']];
const LT=['ESTJ','INFP','ENTP','ISFJ'];
let ids=0;
const person=(e,fem,kid)=>({kind:kid?'kid':fem?'woman':'man', age:kid?7:20+Math.floor(rand()*45), gA:true, x:0, z:200, pose:1, ix:++ids, speakerId:ids, mi:kid?null:{e,fem,lt:LT[ids%4]}});
world.FEM_KINDS.add('woman');
const company=(bond,why,where,a,b,kid)=>({id:++ids, m:kid?[a,b,kid].filter(Boolean):[a,b], ad:[a,b].filter(Boolean), kid:kid||null, where, bond, why, mood:0, base:0, arc:'easy', flags:{}, said:[], n:0});
const all=[...S.SC_L.open, ...Object.values(S.SC_L.reply).flat(), ...Object.values(S.SC_L.close).flat(), ...Object.values(S.SC_L.extra).flat()], told=S.SC_TH.flatMap(t=>[t.o,...t.r,...t.l]), every=[...all,...told];   // (told: the conversations of g_threads_lines.js)
const famOf=e=>Object.keys(S.SC_FAM).find(k=>S.SC_FAM[k].includes(e));

// ---- the lines themselves
rule('Every line a grown person says names whose nature would say it, and all of them share one bank of voices; a child’s line names none.',
  all.every(L=>L.kid ? !L.e.length : L.e.length>0 && new Set(L.e.map(famOf)).size===1), all.filter(L=>L.kid ? L.e.length : !L.e.length || new Set(L.e.map(famOf)).size!==1).map(L=>L.s).slice(0,5).join(' / '));
rule('No line is longer than a breath: at most 90 letters.', all.every(L=>L.s.length<=90), all.filter(L=>L.s.length>90).map(L=>L.s).join(' / '));
{ const seen=new Map(), twice=[]; for(const L of all){ if(L.kid) continue; if(seen.has(L.s) && seen.get(L.s)!==L.kind) twice.push(L.s); seen.set(L.s,L.kind); }
  rule('No grown person’s line stands in two places.', !twice.length, twice.join(' / ')); }
rule('Every way of answering has what it does to the two of them, and a gesture and a feeling to go with it.',
  Object.values(S.SC_STANCE).every(st=>Object.keys(st).every(k=>S.SC_VAL[k]!=null && S.SC_CUE[k] && S.SC_L.reply[k])) && Object.values(S.SC_LAST).every(t=>Object.keys(t).every(k=>S.SC_VAL[k]!=null && S.SC_L.close[k])));

// ---- is there always something to say?
const thin=[];
let least=1e9;
for(const era of ERAS) for(const bond of BONDS) for(const hour of HOURS) for(const sky of SKIES) for(let e=1;e<=9;e++) for(const fem of [false,true]){
  W.era=era; W.hour=hour; W.night=hour>20||hour<5 ? 1 : 0; WX.tags=sky;
  const a=person(e,fem), b=person(1+(e+3)%9,!fem), G=company(bond,WHY[era][(e+hour|0)%WHY[era].length],'bw',a,b), c=S.scCtx(G,null);
  const n=S.SC_L.open.filter(L=>S.scFit(L,c,a,b)>0).length; least=Math.min(least,n);
  if(n<8) thin.push([era,bond,hour,sky.join('+'),e,fem?'f':'m',n].join(' ')); }
rule('Whoever they are to each other, in any year, at any hour and in any weather, a person of any nature has at least eight things to open with.', !thin.length, thin.slice(0,8).join(' / '));
{ const gaps=[];
  for(const era of ERAS) for(let e=1;e<=9;e++) for(const fem of [false,true]){ W.era=era; W.hour=15; WX.tags=['clr','dry'];
    const a=person(e,fem), b=person(5,!fem), G=company('pals','local','bw',a,b), c=S.scCtx(G,null);
    for(const kind in S.SC_STANCE) for(const st in S.SC_STANCE[kind]) if(S.SC_STANCE[kind][st][e-1]>0 && !S.SC_L.reply[st].some(L=>S.scFit(L,c,a,b)>0)) gaps.push(era+' '+st+' '+e);
    for(const cls in S.SC_LAST){ c.after=[cls];   // (a last word of some kind after a kind answer, a middling one and a cold one)
      if(!Object.keys(S.SC_LAST[cls]).some(cl=>S.SC_LAST[cls][cl][e-1]>0 && S.SC_L.close[cl].some(L=>S.scFit(L,c,a,b)>0))) gaps.push(era+' last word after '+cls+' '+e); }
    delete c.after;
    for(const k of ['tiff_a','tiff_b','mend_a','mend_b','spot','caught','hail_r','greet','thanks']) if(!S.SC_L.extra[k].some(L=>S.scFit(L,c,a,b)>0)) gaps.push(era+' '+k+' '+e); }
  rule('Every nature has an answer of each kind it is given to, a last word, words for falling out and for making up, and something to say to a stranger or about a bird.', !gaps.length, gaps.slice(0,10).join(' / ')); }
{ const gaps=[];
  for(const era of ERAS) for(let e=1;e<=9;e++) for(const fem of [false,true]){ W.era=era; W.hour=15; WX.tags=['clr','dry'];
    const a=person(e,fem), k=person(0,false,true), G=company('par','hol','bw',a,null,k), c=S.scCtx(G,null);
    const n=S.SC_L.open.filter(L=>S.scFit(L,c,a,k)>0).length; if(n<4) gaps.push(era+' '+e+' '+n);
    for(const st of ['yes','no','later']) if(S.SC_STANCE.ask[st][e-1]>0 && !S.SC_L.reply[st].some(L=>S.scFit(L,c,a,k)>0)) gaps.push(era+' '+st+' '+e);
    if(!S.SC_L.extra.kid_ask.some(L=>S.scFit(L,c,k,a)>0)) gaps.push(era+' kid'); }
  rule('A grown person out with a child has at least four things to say to it, and an answer when it asks for something.', !gaps.length, gaps.slice(0,10).join(' / ')); }

// ---- putting it together: many companies, a dozen pieces of talk each
const show=process.argv.includes('--show'), openers=new Set(), whole=new Set(), samples=[];
let pieces=0, empty=0, answered=0, three=0, repeats=0, tiffs=0, mends=0, wrongVoice=0, toChild=0;
for(let n=0;n<600;n++){
  const era=ERAS[n%4], bond=n%11===0 ? 'par' : BONDS[n%5], e1=1+Math.floor(rand()*9), e2=1+Math.floor(rand()*9), fem=rand()<.5;
  W.era=era; W.hour=HOURS[Math.floor(rand()*5)]; W.night=W.hour>20 ? 1 : 0; WX.tags=SKIES[Math.floor(rand()*5)]; W.t=0;
  const a=person(e1,fem), b=bond==='par' ? null : person(e2,bond==='sweet'||bond==='wed' ? !fem : rand()<.5), kid=bond==='par' || (bond==='wed' && rand()<.3) ? person(0,false,true) : null;
  if(bond==='kin' && Math.abs(a.age-b.age)<18) b.age=a.age>42 ? a.age-22 : a.age+22;
  if(bond==='sweet'){ a.age=20+Math.floor(rand()*18); b.age=20+Math.floor(rand()*18); }
  const G=company(bond, WHY[era][Math.floor(rand()*WHY[era].length)], ['bw','bw','pier','bench','rail','beach'][Math.floor(rand()*6)], a, b, kid), mine=new Set();
  for(let k=0;k<12;k++){ W.t+=25;
    const script=S.scCompose(G,null); pieces++;
    if(!script || !script.length){ empty++; if(G.said.length>6) G.said.splice(0, G.said.length>>1); continue; }   // (as the game does: the oldest may be said again)
    if(script.length>1) answered++; if(script.length>2) three++;
    if(script.arc==='tiff') tiffs++; if(script.arc==='mend') mends++;
    if(mine.has(script[0].s)) repeats++; mine.add(script[0].s);
    openers.add(script[0].s); whole.add(script.map(x=>x.s).join(' / '));
    for(const x of script){ if(x.q.kind==='kid') continue; if(x.to && x.to.kind==='kid') toChild++;
      const L=every.filter(l=>l.s===x.s && !l.kid); if(!L.some(l=>l.e.includes(x.q.mi.e) && (!l.sex || (l.sex==='f')===x.q.mi.fem))) wrongVoice++; }
    // what the engine does with it afterwards (scEnd), so that moods move and stories run on
    for(const x of script){ if(!G.said.includes(x.s)) G.said.push(x.s); for(const f of x.sets||[]) G.flags[f]=W.t; G.last=x.q; }
    if(script.arc==='tiff'){ G.arc='mend'; G.mood=-1.2; }
    else if(script.arc==='mend'){ G.arc='easy'; G.mood=.5; G.flags.made=W.t; }
    else { let dm=0; for(const x of script) dm+=(S.SC_VAL[x.kind]||0)*.55; G.mood=Math.max(-2,Math.min(2,(G.mood+dm)*.9+.1*G.base)); if(G.ad.length>1 && bond!=='work' && G.mood<-1.05) G.arc='tiff'; }
    if(samples.length<400 && n%9===k%9) samples.push({era, bond, why:G.why, where:G.where, hour:W.hour, sky:WX.tags.join('+'), script}); } }
rule('Put together six hundred companies’ talk, a dozen pieces each: fewer than one time in fifty is there nothing to say, and nine times in ten there is an answer.',
  empty<pieces*.02 && answered>pieces*.9, empty+' empty, '+answered+' answered of '+pieces);
rule('A company hardly ever opens twice with the same thing in a dozen pieces of talk (not one time in two hundred), and every line is said by someone whose nature and voice it suits.', repeats<pieces*.005 && wrongVoice===0, repeats+' repeats, '+wrongVoice+' in the wrong voice');
rule('More than three hundred different openings are heard across the boardwalk.', openers.size>300, openers.size+' openings');
// one listener, who stays in one year and hears a hundred pieces of other people's talk
{ const bad=[]; for(const e of ERAS){ const first=new Set(), piece=new Set(); let again=0, same=0, n=0;
    for(let i=0;n<100&&i<60;i++){ const bond=i%11===0 ? 'par' : BONDS[i%5]; W.era=e; W.hour=HOURS[Math.floor(rand()*5)]; W.night=0; WX.tags=SKIES[Math.floor(rand()*5)];
      const a=person(1+Math.floor(rand()*9),rand()<.5), b=bond==='par' ? null : person(1+Math.floor(rand()*9),rand()<.5), G=company(bond,WHY[e][Math.floor(rand()*WHY[e].length)],['bw','bw','pier','bench','rail','beach'][Math.floor(rand()*6)],a,b,bond==='par' ? person(0,false,true) : null);
      for(let k=0;k<6&&n<100;k++){ W.t+=25; const t=S.scCompose(G,null); if(!t || !t.length) continue; n++; const w=t.map(x=>x.s).join('/'); if(first.has(t[0].s)) again++; if(piece.has(w)) same++; first.add(t[0].s); piece.add(w); for(const x of t){ S.FRESH.said(x.s); G.said.push(x.s); } } }
    if(again>20 || same>6) bad.push(e+': '+again+' openings and '+same+' whole pieces heard before'); }
  rule('Of a hundred pieces of talk heard in one year, at most one in five opens as another did, and at most six are another over again.', !bad.length, bad.join('; ')); }
{ const made=new Set([...readFileSync(new URL('g_scene.js',import.meta.url),'utf8').matchAll(/'(\w+)'/g), ...readFileSync(new URL('g_hours.js',import.meta.url),'utf8').matchAll(/out\.push\('(\w+)'\)/g)].map(m=>m[1]));
  const asked=[...readFileSync(new URL('g_threads_lines.js',import.meta.url),'utf8').matchAll(/^[^|\n]*\bn:(\w+)/gm)].map(m=>m[1]), none=[...new Set(asked.filter(t=>!made.has(t)))];
  rule('A conversation that waits for something near waits for something the town can say is near.', asked.length>20 && !none.length, none.join(' ')); }
rule('Some companies fall out and make it up again, but not many.', tiffs>3 && mends>3 && tiffs<pieces*.05, tiffs+' fallings-out, '+mends+' makings-up');
// (a company's 'live' holds the scene it is in, or nothing: a bird can interrupt any company, and stopping it sets .stop on what
//  'live' holds. Once a company spoken across to held 'true', and the live page threw: 'Attempted to assign to readonly property')
{ const set=[...engine.matchAll(/\.live\s*=\s*([^;=][^;]*);/g)].map(m=>m[1].trim()), bad=set.filter(v=>!/^(sc|null)$/.test(v));
  rule('A company in a scene holds the scene itself (or nothing), so a bird interrupting it can always stop it.', set.length>=2 && !bad.length, 'set to: '+set.join(', ')); }
{ const t=read('./h_tail.js'), f=t.slice(t.indexOf('function frame('), t.indexOf('THE GAME OF ITS OWN')), fin=f.indexOf('} finally {');
  const after=fin<0 ? '' : f.slice(fin);
  rule('Each frame puts the picture together even if the town\'s life fails in it, so people and their shadows stay in step.', fin>0 && f.indexOf('mindTick(dt)')<fin && f.indexOf('sceneTick(dt)')<fin && ['crowdView.tick()','sunTick(dt)'].every(k=>after.includes(k)), fin<0 ? 'no finally in frame()' : 'drawing steps: '+['crowdView.tick()','sunTick(dt)'].filter(k=>after.includes(k)).join(', ')); }
if(show) for(const s of samples.filter((_,i)=>i%4===0).slice(0,60)){
  console.log('\n'+[s.era,s.bond,s.why,s.where,s.hour+'h',s.sky].join(' · ')+(s.script.arc ? ' · '+s.script.arc : ''));
  for(const x of s.script) console.log('   '+(x.q.kind==='kid' ? 'child' : (x.q.mi.fem?'woman ':'man ')+x.q.mi.e).padEnd(9)+' ['+x.kind+'] '+x.s); }

// ---- the recordings: every line, in the bank of each nature that says it, a man's take and a woman's
{ const cast=JSON.parse(read('../../ac-voices/cast-v2.json')), bank={A:['pier0','pier1'], B:['pier2','pier3'], C:['pier4','pier5']}, missing=[];
  let takes=0;
  for(const L of all){ if(L.kid) continue; const f=famOf(L.e[0]);
    for(const fem of [0,1]){ if(L.sex && (L.sex==='f')!==!!fem) continue; takes++; if(!(cast[bank[f][fem]]||{})[L.s]) missing.push(bank[f][fem]+': '+L.s); } }
  rule('Every line is recorded in the voices that say it: the bank of its natures, a man’s take and a woman’s.', !missing.length, missing.length+' of '+takes+' takes missing, such as '+missing.slice(0,3).join(' / '));
  console.log(rules.length+' rules of the talk hold ('+all.length+' lines, '+takes+' takes; '+openers.size+' openings heard in '+(pieces-empty)+' pieces of talk, '+whole.size+' of them different; least to open with '+least+')'+
    (process.argv.includes('--rules') ? ':\n  '+rules.join('\n  ') : '.')); }
