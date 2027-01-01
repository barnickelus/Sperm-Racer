  // ---------- THE ROAD: where the two of them have been, and what opens next ----------
  // They are from 1987 (the steward's decision, 2026-12-22). A lady who feeds the birds tells them of a tunnel under the boards;
  // until she has, the pipe on the sand is only a pipe. She is not at her rail (the steward, 2026-12-31: she was too close; they
  // hear of a woman who speaks bird from other birds, and must find somebody who can help them find her). Her pigeons at the
  // rail tell of the Lady (heard); the Deacon, an egret in the meadows back of town, knows where she lives (guide); she is over
  // the meadows where the pines begin (g7b_road: roadFar). To the birds she is an oracle; people see a crazy bird lady. It goes one way: to the winter of early 2027, where the town has come
  // down in the world, and there it is shut behind them. A man sleeping rough there, who talks about doors and is not believed,
  // walks them to a dumpster behind a dead casino, and that opens on the summer of 1927. There, once they know a few people, a
  // trunk on the Pelican's roof begins to knock, and it goes to September of 1929, the top of the market. They live through the crash;
  // the broker's safe opens on three dates of it, and that goes to July of 1932, the bottom. The way home from there nobody can tell them;
  // two people each know half of it, and the wind is theirs to bring (the steward's decision, 2026-12-23: every way goes one way,
  // each from a place of its own, and together they reach every year; before that they all met in one chamber). See g9c_ways.
  // Kept in the browser: what has happened (told, ray, trunk, safe, organ; clue: what they have learned of the last two), and which
  // years they have worked out the date of (found). A year they have not worked out is not named anywhere on the screen.
  const ROAD={ told:0, heard:0, guide:0, beat:0, ray:0, rayMet:0, ry:0, dump:0, trunk:0, safe:0, organ:0, clue:{}, found:{}, met:{}, t27:0, t29:0, t32:0, at:'1987', old:0, seen:{} };
  const ROAD_KEYS=Object.keys(ROAD), ROAD_HOME='1987', ROAD_PALS=3;
  function roadSave(){ try{ const o={}; for(const k of ROAD_KEYS) o[k]=ROAD[k]; localStorage.setItem('acw_road', JSON.stringify(o)); }catch(_){} }
  function roadLoad(){ let o=null, g=0; try{ o=JSON.parse(localStorage.getItem('acw_road')||'null'); g=+localStorage.getItem('acw_gate')||0; }catch(_){}
    if(o && typeof o==='object') for(const k of ROAD_KEYS) if(o[k]!=null && typeof o[k]===typeof ROAD[k]) ROAD[k]=o[k];
    // (whoever played before the road was laid has been everywhere already: the years are on the cover for them. And a game saved while
    //  all the pipes met under the boards goes on from where it was: the friends are made, so the trunk is knocking)
    if(!o && g>0){ ROAD.told=1; ROAD.trunk=1; ROAD.old=1; } if(o && (o.jn || o.pipe27==='lit')) ROAD.trunk=1;
    // (saved before 23 December 2026, when home was the summer of 1989 and the big pipe lay in 1929: they have been round, so the safe is open too)
    if(ROAD.at==='1989') ROAD.at=ROAD_HOME; for(const q of [ROAD.found,ROAD.met,ROAD.seen]) if(q['1989']!=null){ q['1987']=q['1989']; delete q['1989']; } if(ROAD.organ && !ROAD.safe && o && o.safe==null) ROAD.safe=1;
    ROAD.found[ROAD_HOME]=1; if(!/^(1927|1929|1932|1987|now)$/.test(ROAD.at)) ROAD.at=ROAD_HOME; }
  roadLoad();
  const roadFound=e=>!!ROAD.found[e==null ? W.era : e];
  const roadCan=e=>e===ROAD_HOME || !!ROAD.found[e] || !!ROAD.old;   // (the years on the cover)
  const eraName=e=>e==='1927' || e==='1929' || e==='1932' || e==='1987' ? e : '2027';
  const eraKnown=e=>roadFound(e) ? eraName(e) : '? ? ?';
  const eraTitle=e=>roadFound(e) ? 'Atlantic City, '+eraName(e) : 'Atlantic City, ? ? ?';
  const ERA_WHEN={'1927':'summer of 1927','1929':'autumn of 1929','1932':'summer of 1932','1987':'summer of 1987',now:'winter of 2027'};
  // a year they have worked out: its name goes up everywhere. quiet: no word of it on the screen
  function roadFind(e, quiet){ if(ROAD.found[e]) return; ROAD.found[e]=1; roadSave(); if(!W.built) return;
    hudEra(); W.clockS=null; if(typeof amEraName==='function') amEraName(); coverYears();
    if(!quiet){ toast('★ '+eraToast(e)[0], eraToast(e)[1]); if(W.au) sfxChime(); } }
  // the pipe on the sand just now: 'dark' (only a pipe, until they are told), 'way' (lit: the one way, to the winter), 'shut' (the other end of it)
  function pipeState(){ return Y87() ? (ROAD.told ? 'way' : 'dark') : 'shut'; }
  const pipeOpen=()=>pipeState()==='way';

  // ---------- friends in 1927: who the two of them have got to know, and the trunk that waits for it ----------
  function roadPals(){ const S=fold(), D=W.don, L=[]; if(W.era!=='1927') return L;
    if(S.open) L.push('finch'); if(S.note) L.push('wren'); if(S.macN || TL.met['1927']) L.push('mac'); if(D && (D.jobs>0 || (D.stage && D.stage!=='new'))) L.push('don'); if(ROAD.met.dot27) L.push('dot');
    return L; }
  function roadNext(){ const S=fold(), L=[], P=new Set(roadPals()), r=me().r;
    if(!P.has('finch') && W.finch) L.push([W.finch.x, W.finch.y+64, W.finch.z]); if(!P.has('mac') && W.mac) L.push([W.mac.x, W.mac.y+50, W.mac.z]); if(!P.has('dot') && W.road && W.road.dot) L.push(W.road.dot.pin());
    if(!P.has('don') && W.don){ const p=pinTarget(); if(p) L.push(p); }
    return L.sort((a,b)=>Math.hypot(a[0]-r.x,a[2]-r.z)-Math.hypot(b[0]-r.x,b[2]-r.z))[0]||null; }
  // the line on the screen (hudJob, g3_mob): the road's own errand, first; then, low, the friends to make
  function roadJob(low){ if(!W.built || !W.birds.length) return null; const Q=W.road, C=ROAD.clue;
    if(Y87()) return low || roadFound('now') ? null : !ROAD.told ? roadLadyJob(Q) : me().r.z<-3000 ? {key:'pipefar', text:'Back in town · the old pipe under the boards, where it hums', pin:wayPin()} : {key:'pipe', text:'The old pipe under the boards, where it hums · walk in', pin:wayPin()};
    if(TODAY()){ if(low || !Q || !Q.ray || ROAD.dump) return null; if(!ROAD.rayMet) return Q.ray.called || roadFound() ? {key:'ray', text:'Somebody down the boards is calling to you · land by him', pin:Q.ray.pin()} : null;
      if(!ROAD.ray) return {key:'walk', text:'Follow him · he knows a door', pin:Q.ray.pin()}; return {key:'dump', text:'The dumpster behind the old Heron · walk in', pin:Q.dump.pin()}; }
    if(W.era==='1927'){ if(roadFound('1929')) return null; if(ROAD.trunk) return low ? null : {key:'lit', text:'Something’s knocking in Augie’s big trunk · on the Pelican’s roof', pin:wayPin()};
      if(!low || !roadFound()) return null; const n=roadPals().length; return {key:'pals'+n, text:'It’s good here · get to know people ('+n+' of '+ROAD_PALS+')', pin:roadNext()}; }
    if(Y29()){ if(!roadFound() || roadFound('1932')) return null; if(ROAD.safe) return low ? null : {key:'safe', text:'The broker’s safe is open, and it hums · walk in', pin:wayPin()};
      const n=ROAD.clue.safe|0; if(low || !n) return null; return n<3 && !safeDue(n) ? null : {key:'dial'+n, text:'The broker’s safe wants another date · go and try it', pin:wayPin()}; }
    // (1932: nobody can tell them the way home. What they have learned of it is on the line; where it is, only once they know what it wants)
    if(!roadFound() || ROAD.seen.goorgan) return null;
    if(ROAD.organ) return low ? null : {key:'organ', text:'The big pipe has a light in it, and it smells like home · walk in', pin:wayPin()};
    if(C.wind) return low ? null : {key:'wind', text:'The big wooden pipe wants wind · beat your wings at its mouth', pin:wayPin()};
    return !low ? null : C.dot ? {key:'big', text:'The way home is big, and square, and has one note in it', pin:null} : {key:'home', text:'There has to be a way home from here · ask around', pin:null}; }
  // (1987, before they are told: the pigeons at her rail; then the Deacon; then the Lady herself. Whoever is at the rail when the year is built)
  function roadLadyJob(Q){ if(!Q || !Q.dot) return null; if(!Q.far) return {key:'dot', text:'A lady by the rail is feeding the birds · land by her', pin:Q.dot.pin()};
    if(ROAD.guide) return {key:'lady', text:'Over the meadows, where the pines begin · a tin roof with every bird on it', pin:Q.dot.pin()};
    if(ROAD.heard) return Q.dea ? {key:'dea', text:'The Deacon knows where the Lady lives · a white egret in the meadows back of town', pin:Q.dea.pin()} : null;
    return {key:'pgn', text:'The pigeons by the rail are in a state about somebody · land by them', pin:[DOTP.x+6, MAP.DECK_Y+30, DOTP.z-34]}; }
  // each frame: the time spent in 1927, a word as friends are made, and the trunk that begins to knock; and the time lost in 1932
  function roadTick(dt){ if(W.cover || GATE.ph || IN.room) return;
    if(Y87()){ roadFarTick(dt); const Q=ROAD.seen;   // (home again with the beat in his head: said once, when there is a quiet moment)
      if(ROAD.beat && ROAD.told && !Q.beatHome){ Q.bh=(Q.bh||0)+dt; if(Q.bh>25 && !birdsBusy() && !storyTalk()){ Q.beatHome=1; roadSave(); birdsSay(ROAD_SAY.beatHome); } } return; }
    if(Y29() && roadFound() && !ROAD.safe){ const Q=ROAD.seen; if(CRASH() && !Q.home29 && !storyTalk()){ Q.home29=1; roadSave(); birdsWhen(ROAD_SAY.home29, 14); } return; }
    if(Y32() && roadFound() && !ROAD.organ){ const Q=ROAD.seen; ROAD.t32+=dt; if(ROAD.t32>50 && !Q.home1){ Q.home1=1; roadSave(); birdsWhen(ROAD_SAY.home1, 10); } else if(ROAD.t32>210 && !Q.home2 && !ROAD.clue.wind){ Q.home2=1; roadSave(); birdsWhen(ROAD.clue.dot ? ROAD_SAY.home3 : ROAD_SAY.home2, 10); } return; }
    if(TODAY()){ beatTick(dt); return; }
    if(W.era!=='1927' || ROAD.trunk) return;
    ROAD.t27+=dt; const Q=ROAD.seen; Q.t=(Q.t||0)-dt; if(Q.t>0) return; Q.t=1; const n=roadPals().length;
    if(n!==(Q.n|0)){ const up=n>(Q.n|0); Q.n=n; roadSave(); if(up && n===1) birdsWhen(ROAD_SAY.pal1, 5); else if(up && n===2) birdsWhen(ROAD_SAY.pal2, 5); }
    if(!roadFound() || !(n>=ROAD_PALS || (n>=2 && ROAD.t27>300) || (n>=1 && ROAD.t27>480))) return; Q.lw=(Q.lw||0)+1;   // (time enough here, friends enough: it starts at the next quiet moment, or in a quarter of a minute anyhow)
    if((birdsBusy() && Q.lw<15) || storyTalk() || (W.finch && W.finch.panel)) return;
    { ROAD.trunk=1; roadSave(); toast('Somebody’s knocking','Up on the Hotel Pelican’s roof. It’s coming from inside Augie’s big trunk.'); if(W.ways && W.ways.trunk){ W.ways.trunk.shake=1; W.ways.trunk.knockT=5; } if(W.au) sfxKnock(1); setTimeout(()=>{ if(W.on && W.era==='1927') birdsWhen(ROAD_SAY.trunkLit, 6); }, 1600); hudJob(true); } }
  // THE BEAT. In the winter of 2027 a car in the car park on the boards has its boot up and the bass on, and what it plays is the game's own
  // waltz as somebody has it now: three beats landing in four, over a drum that shakes the fence (g_music.js, the piece `beatnow`). Until the two
  // have stood within earshot of it they have never heard it, and the theme under everything never wears that dress (g_score.js). Once they
  // have, Tony has it in his head, and it comes at the key places: the steward, 1 January 2027.
  function beatTick(dt){ if(ROAD.beat || !W.beatCar) return; const B=me().r, Q=ROAD.seen, near=Math.hypot(B.x-W.beatCar[0], B.z-W.beatCar[2])<360 && B.y<MAP.TOWN_Y+260;
    Q.bt=near ? (Q.bt||0)+dt : 0; if(Q.bt<1.5 || birdsBusy() || storyTalk()) return;
    ROAD.beat=1; roadSave(); birdsSay(ROAD_SAY.beat1); acScore.cue('picked'); }
  // something for the two of them to say, once whatever is going on is over (or not at all, if it takes longer than wait seconds)
  const ROAD_Q=[];
  function birdsWhen(L, wait){ ROAD_Q.push({L, until:W.t+(wait||8)+20}); }
  function roadSayTick(){ if(!ROAD_Q.length) return; if(W.t>ROAD_Q[0].until){ ROAD_Q.shift(); return; } if(birdsBusy() || GATE.ph || W.cover || (W.don && W.don.talk) || TL.talk || (W.road && W.road.talk) || (W.finch && W.finch.talk)) return; birdsSay(ROAD_Q.shift().L); }
