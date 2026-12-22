  // ---------- THE ROAD: where the two of them have been, and what opens next ----------
  // They are from 1989 (the steward's decision, 2026-12-22). A lady who feeds the birds tells them of a tunnel under the boards;
  // until she has, the pipe on the sand is only a pipe. It goes one way: to the winter of early 2027, where the town has come
  // down in the world, and there it is shut behind them. A man sleeping rough there, who talks about doors and is not believed,
  // walks them to a dumpster behind a dead casino, and that opens on the summer of 1927. The pipe in 1927 is dark until they
  // know a few people; then it lights, and behind it is the chamber where all the pipes meet (g9c_junction). From then on
  // every pipe goes there, and they come and go as they like.
  // Kept in the browser: what has happened (told, ray, jn), and which years they have worked out the date of (found). A year
  // they have not worked out is not named anywhere on the screen.
  const ROAD={ told:0, ray:0, rayMet:0, ry:0, dump:0, jn:0, pipe27:'dark', found:{}, met:{}, t27:0, at:'1989', old:0, seen:{} };
  const ROAD_KEYS=Object.keys(ROAD), ROAD_HOME='1989', ROAD_PALS=3;
  function roadSave(){ try{ const o={}; for(const k of ROAD_KEYS) o[k]=ROAD[k]; localStorage.setItem('acw_road', JSON.stringify(o)); }catch(_){} }
  function roadLoad(){ let o=null, g=0; try{ o=JSON.parse(localStorage.getItem('acw_road')||'null'); g=+localStorage.getItem('acw_gate')||0; }catch(_){}
    if(o && typeof o==='object') for(const k of ROAD_KEYS) if(o[k]!=null && typeof o[k]===typeof ROAD[k]) ROAD[k]=o[k];
    // (whoever played before the road was laid has been everywhere already: every pipe is open to them. The years are still theirs to be surprised by)
    if(!o && g>0){ ROAD.told=1; ROAD.jn=1; ROAD.pipe27='lit'; ROAD.old=1; }
    ROAD.found[ROAD_HOME]=1; if(!/^(1927|1929|1989|now)$/.test(ROAD.at)) ROAD.at=ROAD_HOME; }
  roadLoad();
  const roadFound=e=>!!ROAD.found[e==null ? W.era : e];
  const roadCan=e=>e===ROAD_HOME || !!ROAD.found[e] || !!ROAD.old;   // (the years on the cover)
  const eraName=e=>e==='1927' || e==='1929' || e==='1989' ? e : '2027';
  const eraKnown=e=>roadFound(e) ? eraName(e) : '? ? ?';
  const eraTitle=e=>roadFound(e) ? 'Atlantic City, '+eraName(e) : 'Atlantic City, ? ? ?';
  const ERA_WHEN={'1927':'summer of 1927','1929':'autumn of 1929','1989':'summer of 1989',now:'winter of 2027'};
  // a year they have worked out: its name goes up everywhere. quiet: no word of it on the screen
  function roadFind(e, quiet){ if(ROAD.found[e]) return; ROAD.found[e]=1; roadSave(); if(!W.built) return;
    hudEra(); W.clockS=null; if(typeof amEraName==='function') amEraName(); coverYears();
    if(!quiet){ toast('★ '+eraToast(e)[0], eraToast(e)[1]); if(W.au) sfxChime(); } }
  // what is behind the pipe on the sand just now: 'dark' (nothing yet), 'way' (the one way, to the winter), 'shut' (a plate over it),
  // 'junction' (the chamber where they all meet)
  function pipeState(){ if(ROAD.jn) return 'junction'; return Y89() ? (ROAD.told ? 'way' : 'dark') : TODAY() ? 'shut' : W.era==='1927' ? (ROAD.pipe27==='lit' ? 'junction' : 'dark') : 'junction'; }
  const pipeOpen=()=>{ const s=pipeState(); return s==='way' || s==='junction'; };

  // ---------- friends in 1927: who the two of them have got to know, and the pipe that waits for it ----------
  function roadPals(){ const S=fold(), D=W.don, L=[]; if(W.era!=='1927') return L;
    if(S.open) L.push('finch'); if(S.note) L.push('wren'); if(S.macN || TL.met['1927']) L.push('mac'); if(D && (D.jobs>0 || (D.stage && D.stage!=='new'))) L.push('don'); if(ROAD.met.dot27) L.push('dot');
    return L; }
  function roadNext(){ const S=fold(), L=[], P=new Set(roadPals()), r=me().r;
    if(!P.has('finch') && W.finch) L.push([W.finch.x, W.finch.y+64, W.finch.z]); if(!P.has('mac') && W.mac) L.push([W.mac.x, W.mac.y+50, W.mac.z]); if(!P.has('dot') && W.road && W.road.dot) L.push(W.road.dot.pin());
    if(!P.has('don') && W.don){ const p=pinTarget(); if(p) L.push(p); }
    return L.sort((a,b)=>Math.hypot(a[0]-r.x,a[2]-r.z)-Math.hypot(b[0]-r.x,b[2]-r.z))[0]||null; }
  // the line on the screen (hudJob, g3_mob): the road's own errand, first; then, low, the friends to make
  function roadJob(low){ if(ROAD.jn || !W.built || !W.birds.length) return null; const Q=W.road, pp=[PORT.x, (W.portal ? W.portal.y : 16)+20, PORT.z];
    if(Y89()) return low ? null : !ROAD.told ? (Q && Q.dot ? {key:'dot', text:'A lady by the rail is feeding the birds · land by her', pin:Q.dot.pin()} : null) : {key:'pipe', text:'The old pipe under the boards, where it hums · walk in', pin:pp};
    if(TODAY()){ if(low || !Q || !Q.ray) return null; if(!ROAD.rayMet) return Q.ray.called || roadFound() ? {key:'ray', text:'Somebody down the boards is calling to you · land by him', pin:Q.ray.pin()} : null;
      if(!ROAD.ray) return {key:'walk', text:'Follow him · he knows a door', pin:Q.ray.pin()}; return {key:'dump', text:'The dumpster behind the old Heron · walk in', pin:Q.dump.pin()}; }
    if(W.era==='1927'){ if(ROAD.pipe27==='lit') return low ? null : {key:'lit', text:'The pipe on the sand has lit up · walk in', pin:pp};
      if(!low || !roadFound()) return null; const n=roadPals().length; return {key:'pals'+n, text:'It’s good here · get to know people ('+n+' of '+ROAD_PALS+')', pin:roadNext()}; }
    return null; }
  // each frame: the time spent in 1927, a word as friends are made, and the pipe lighting
  function roadTick(dt){ if(W.cover || GATE.ph || IN.room || W.era!=='1927' || ROAD.jn || ROAD.pipe27==='lit') return;
    ROAD.t27+=dt; const Q=ROAD.seen; Q.t=(Q.t||0)-dt; if(Q.t>0) return; Q.t=1; const n=roadPals().length;
    if(n!==(Q.n|0)){ const up=n>(Q.n|0); Q.n=n; roadSave(); if(up && n===1) birdsWhen(ROAD_SAY.pal1, 5); else if(up && n===2) birdsWhen(ROAD_SAY.pal2, 5); }
    if(!roadFound() || !(n>=ROAD_PALS || (n>=2 && ROAD.t27>300) || (n>=1 && ROAD.t27>480))) return; Q.lw=(Q.lw||0)+1;   // (time enough here, friends enough: it lights at the next quiet moment, or in a quarter of a minute anyhow)
    if((birdsBusy() && Q.lw<15) || storyTalk() || (W.finch && W.finch.panel)) return;
    { ROAD.pipe27='lit'; roadSave(); toast('Something lights up under the boards','The old pipe on the sand. It was dark a minute ago.'); if(W.au) sfxGate(); setTimeout(()=>{ if(W.on && W.era==='1927') birdsWhen(ROAD_SAY.pipeLit, 6); }, 1600); hudJob(true); } }
  // something for the two of them to say, once whatever is going on is over (or not at all, if it takes longer than wait seconds)
  const ROAD_Q=[];
  function birdsWhen(L, wait){ ROAD_Q.push({L, until:W.t+(wait||8)+20}); }
  function roadSayTick(){ if(!ROAD_Q.length) return; if(W.t>ROAD_Q[0].until){ ROAD_Q.shift(); return; } if(birdsBusy() || GATE.ph || W.cover || (W.don && W.don.talk) || TL.talk || (W.road && W.road.talk) || (W.finch && W.finch.talk)) return; birdsSay(ROAD_Q.shift().L); }
