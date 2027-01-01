
  // ---------- THE TOWN'S OWN LIFE: plans for the day, news that travels, and people who remember ----------
  // Three things the people do whether or not a bird is by.
  //  1. A PLAN FOR THE DAY. Bathers come up off the sand as the sun goes down and when it rains, each at their own moment,
  //     and go back when it is over; the lifeguards keep their hours; the boards thin out late at night and in the wet;
  //     those who brought an umbrella put it up (e_people.js draws it), and the rest hunch and hurry.
  //  2. NEWS THAT TRAVELS. A piece of news starts somewhere (a newsboy, the papers, a wireless in a shop door, a
  //     telephone in every pocket) and goes along the boards from mouth to mouth. Each person who has it holds it with
  //     more or less sureness and can say who told them; the further it has come, the less sure and the more bent.
  //  3. MEMORY. Anyone a bird has had dealings with remembers it (fed, robbed, photographed, chased), tells their company,
  //     and knows the bird again on another day. What the birds do also becomes news of its own and travels like the rest.
  // Nothing new is drawn but the umbrella. Nobody is moved while you are looking unless they walk there: on the boards
  // people come and go only out of sight. The words are written by hand (g_town_lines.js); nothing is generated in play.
  const TOWN={ era:null, rec:null, sand:[], boards:[], t:0, t2:0, wetT:0, dryT:999, hour:null, snap:true, sayT:0, umbT:0, stat:{left:0, back:0, hid:0, shown:0, umb:0} };
  const UMB_SHARE={'1927':0.34, '1929':0.45, '1932':0.3, '1987':0.36, 'now':0.3};
  const _tp={};
  // one number for a whole company, so those who are together come and go together
  const townU=(r,k)=>mh(r.grp && r.grp.m ? r.grp.m[0] : r, k);
  // (called as the crowd is placed, before its pictures are made: who has an umbrella with them. e_people.js)
  function townCast(){ const sh=UMB_SHARE[W.era]||0.3; let n=0;
    for(const r of PPL.rec){ r.umb=0; r.away=false; r.tw=false; r.pl=0;
      if(UMB_KINDS.has(r.kind) && !r.say && (r.where==='bw'||r.where==='rail'||r.where==='pier'||r.where==='town') && r.pose<=1 && mh(r,42)<sh){ r.umb=1; n++; } }
    TOWN.stat.umb=n; }
  // ---- the pictures' own numbers for one person: the pose, the shadow's size ----
  const roomLift=(r, dy)=>{ r.y+=dy; for(const [g,i] of [[r.gA,r.gi],[r.sA,r.si]]) if(g){ const A=g.getAttribute('aPose'); A.array[i*4+3]=r.y; A.needsUpdate=true; } };   // (up out of a canvas chair, and down into it again)
  function townPose(r, p){ if(r.deck && (p===2)!==(r.pose===2)) roomLift(r, p===2 ? 5.6 : -5.6); r.pose=p; const f=(r.phone?0.25:0)+(r.umb?0.0625:0);
    if(r.gA){ const A=r.gA.getAttribute('aMove'); A.array[r.gi*4+3]=p+f; A.needsUpdate=true; }
    if(r.sA){ const A=r.sA.getAttribute('aMove'); A.array[r.si*4+3]=p; A.needsUpdate=true; } }
  function townShade(r, on){ if(r.sA){ const A=r.sA.getAttribute('aSk'); A.array[r.si*4+3]=on ? r.sc : 0; A.needsUpdate=true; } }
  // ---- off the sand, and back ----
  function townLeave(r, run, snap){ const now=W.t, {dl,st}=actBegin(r);
    r.pose0=r.pose; if(r.pose!==1) townPose(r, 1);
    r.act={id:15, t0:now, t1:now, dl, st, tr:0, ax:0, az:0, sp:0, free:1e9, town:true}; pplPos(r,_tp);   // (where they stand, before they set off)
    const u=mh(r,43), ax=_tp.x+(u-0.5)*60, az=MAP.BW_Z1+14+14*mh(r,44), d=Math.hypot(ax-_tp.x, az-_tp.z), sp=run ? 29+9*u : 16+7*u;
    r.act.ax=ax; r.act.az=az; r.act.sp=sp; r.act.t1=1e9; if(snap) r.act.t0=now-d/sp-5;
    mindPut(r); if(r.grp) sceneHeld(r);
    r.pl=1; r.pld=d; r.plT=snap ? now : now+d/sp+0.4; TOWN.stat.left++;
    if(!snap) townWord(r, run ? TOWN_L.rain[TODAY() ? 'nw' : NOW() ? 'md' : 'old'] : WX.ft>4.6 && W.hour<18 ? TOWN_L.rough[NOW() ? 'md' : 'old'] : scKid(r) ? TOWN_L.duskKid : TODAY() ? TOWN_L.dusk.slice(4) : TOWN_L.dusk, 300); }
  // (a word as they go, from whoever is near enough the ear to be heard, and not too many at once)
  function townWord(r, pool, reach){ const T=TOWN; if(W.t<T.sayT || !pool || W.cover) return false; pplPos(r,_tp); const E=acEar; if(Math.hypot(_tp.x-E.x, _tp.z-E.z)>reach) return false;
    T.sayT=W.t+2.5+4*Math.random(); mindSay(r, FRESH.pick(townOwn(r, pool)), 'ppl', 0.2+0.8*Math.random()); return true; }
  function townReturn(r, snap){ const a=r.act, now=W.t; r.away=false; townShade(r, true);
    if(a && a.town){ const back=Math.max(1.6, (r.pld||0)/28); a.t1=snap ? now-999 : now; a.free=1e9; mindPut(r); r.plT=snap ? now : now+back+0.3; }
    else r.plT=now;
    r.pl=3; TOWN.stat.back++; if(!snap && Math.random()<0.5) townWord(r, TOWN_L.back, 300); }
  function townSand(dt, snap){ const T=TOWN, h=W.hour, wet=WX.rain>0.22, storm=WX.kind==='storm' && WX.gray>0.5, now=W.t;
    if(snap) for(const q of WK.on.slice()) walkDrop(q);   // (whoever was out on something is back where they belong: g_walks)
    for(const r of T.sand){ if(r.wk) continue; const u=r.tu, night=h>=18.2+2.0*u || h<6.4+2.6*u;
      if(r.pl===1){ if(now>=r.plT){ r.pl=2; r.away=true; townShade(r, false); } continue; }
      if(r.pl===3){ if(now>=r.plT){ r.pl=0; if(r.pose0!=null && r.pose0!==r.pose) townPose(r, r.pose0); if(r.act && r.act.town) r.act.free=0; } continue; }
      const rough=WX.ft>(r.pose===4 || r.pose0===4 ? 4.6+1.3*u : r.where==='surf' ? 6.6+2*u : 99);   // (a heavy surf: the swimmers come out of it first, and then the waders)
      const out=night || rough || (wet && (snap || T.wetT>(storm ? 0.5+4*u : 1+9*u))) || (!wet && T.dryT<(snap ? 0 : 10+26*u)) || (storm && !wet && T.dryT<40);
      if(r.pl===0 && out){ if(r.act && now<actHome(r.act)+0.4 && !snap) continue; if(!snap && !wet && !storm && walkBeach(r,true)){ if(Math.random()<0.4) townWord(r, scKid(r) ? TOWN_L.duskKid : TOWN_L.dusk, 300); continue; } townLeave(r, wet || storm, snap); if(snap){ r.pl=2; r.away=true; townShade(r, false); } }
      else if(r.pl===2 && !out){ if(!snap && walkBeach(r,false)) continue; townReturn(r, snap); if(snap){ r.pl=0; if(r.pose0!=null && r.pose0!==r.pose) townPose(r, r.pose0); if(r.act) r.act.free=0; } } } }
  // ---- on the boards: how many of those who could be here are, by the hour and the weather ----
  // (each has their own number; whoever's number is above the share goes, and comes back when it rises again: only out of sight)
  const TOWN_WET={stoop:0.35, bw:0.5, rail:0.18, bench:0, pier:0.3, town:0.62, guard:0};
  function townShare(where, dry){ const h=W.hour, late=TODAY() ? 0.2 : Y87() ? 0.42 : Y29() && FALL() ? 0.16 : 0.26;
    let p=h>=7.5 && h<22 ? 1 : h>=22 ? lerp(1, 0.5, (h-22)/2) : h<1 ? lerp(0.5, late, h) : h<5 ? late : lerp(late, 1, (h-5)/2.5);
    if(where==='guard') return h>=(TODAY() ? 10 : 9) && h<18 && WX.rain<0.22 && WX.kind!=='storm' ? 1 : 0;   // (today the patrol guards from ten to six: the city's own notice)
    if(where==='street') return h>=7.5 && h<19.4 && WX.rain<0.2 ? 1 : 0; if(where==='stoop') p*=h>=9 && h<22.3 ? 1 : 0.1;   // (children at their games, sweepers; and those on the porches)
    if(where==='bench' && (h>=23 || h<6)) p*=0.5;
    if(Y87() && (h>=19.6 || h<7.5)) p*=0.78;   // (1987: the bus people came for the day and most went home at sundown)
    const r=sm(0.15, 0.4, WX.rain); if(r>0 && dry!==true) p*=lerp(1, TOWN_WET[where]!=null ? TOWN_WET[where] : 0.5, r)*(WX.kind==='storm' ? 0.7 : 1)*(dry===false ? lerp(1, 0.75, r) : 1);
    return p; }
  // (in the wet, those who brought an umbrella stay out under it, short of a storm; it is the others who go in)
  function townBoards(snap){ const T=TOWN, sh={}, wet=WX.rain>0.15, storm=WX.kind==='storm';
    for(const r of T.boards){ if(r.wk){ r.tw=false; continue; } if(r.jog){ const o=runOut(r)<0.5; if(o!==!!r.away){ if(snap){ r.away=o; r.tw=false; townShade(r,!o); } else r.tw=true; } else r.tw=false; continue; } const k=r.where+(wet ? (r.umb && !storm ? 'u' : 'n') : ''), p=sh[k]!=null ? sh[k] : (sh[k]=townShare(r.where, wet ? (r.umb && !storm ? true : false) : undefined)), want=r.tu>p+(r.away ? -0.03 : 0.03) ? true : r.tu<p-(r.away ? 0.03 : -0.03) ? false : r.away;
      if(want===r.away){ r.tw=false; continue; }
      if(snap){ r.away=want; r.tw=false; townShade(r, !want); } else r.tw=true; } }
  // (e_people.js, as it draws: this one is out of the picture and is due to come or go)
  function townUnseen(q){ if(q.act && W.t<actHome(q.act)+0.4){ return; } const e=camera.matrixWorld.elements; if(Math.hypot(q.x-e[12], q.z-e[14])<(q.L||0)+420) return;
    q.tw=false; q.away=!q.away; townShade(q, !q.away); TOWN.stat[q.away ? 'hid' : 'shown']++; }
  // ---- each frame ----
  function townTick(dt){ const T=TOWN;
    if(PPL.u && PPL.u.uWet) PPL.u.uWet.value=M_OUT() ? WX.rain : 0;
    if(T.rec!==PPL.rec || T.era!==W.era){ if(!PPL.rec.length || !PPL.rec[0].gA) return; T.rec=PPL.rec; T.era=W.era; T.sand.length=0; T.boards.length=0; T.snap=true; T.hour=null; T.wetT=0; T.dryT=999;
      for(const r of PPL.rec){ if(!r.gA) continue; r.tu=townU(r,41);
        if(r.where==='beach'||r.where==='surf'||r.where==='shore') T.sand.push(r);
        else if(r.stall) continue;   // (who sells over a counter keeps the shop's hours: g_play.js)
        else if(r.where==='guard' || (!r.say && (r.where==='bw'||r.where==='rail'||r.where==='bench'||r.where==='pier'||r.where==='town'||r.where==='stoop'||r.where==='street'))) T.boards.push(r); }
      newsReset(); }
    if(WX.rain>0.22){ T.wetT+=dt; T.dryT=0; } else { T.dryT+=dt; if(WX.rain<0.05) T.wetT=0; }
    newsTick(dt);
    T.t-=dt; if(T.t>0) return; T.t=0.5;
    // (the clock was moved by hand, or the world has just been entered: everyone is where they would be by now, at once)
    if(T.hour!=null){ let d=Math.abs(W.hour-T.hour); d=Math.min(d, 24-d); if(d>0.6) T.snap=true; } T.hour=W.hour;
    const snap=T.snap; T.snap=false; if(snap){ T.dryT=999; T.wetT=WX.rain>0.22 ? 99 : 0; }
    townSand(0.5, snap); townBoards(snap);
    if(FOLK.dirty && (FOLK.t-=0.5)<=0){ FOLK.t=3; folkSave(); }
    // (the rain has come on: someone under an umbrella has a word for it)
    if(T.wetT>2 && T.wetT<8 && W.t>T.umbT){ const E=acEar; for(const q of attention.around(E.x,E.z)){ if(q.umb && !q.away && Math.abs(q.x-E.x)<(q.L||0)+260 && townWord(q, TOWN_L.umb, 260)){ T.umbT=W.t+60; break; } } } }
  const acTown={ get status(){ const T=TOWN; let away=0, sandAway=0, walking=0; for(const r of T.boards) if(r.away) away++; for(const r of T.sand){ if(r.away) sandAway++; if(r.pl===1||r.pl===3) walking++; }
      return {sand:T.sand.length, sandAway, walking, boards:T.boards.length, boardsAway:away, wet:+WX.rain.toFixed(2), ...T.stat, news:newsStatus()}; },
    snap(){ TOWN.snap=true; TOWN.t=0; }, get folk(){ return folkDb(); }, knows(r){ return r.kn; }, mark(r, B, kind){ folkMark(r, B, FK[kind]); }, of(r){ return folkOf(r); }, save(){ folkSave(); } };


  // ---------- 2. NEWS THAT TRAVELS ----------
  // The boards are cut into stretches of 220 units. Everyone grown belongs to the stretch they keep to. A piece of
  // news is held by people, one by one: how sure they are of it (1 = as the source had it), who they had it from, and
  // how many mouths it has been through. Twice a second some of those who have it tell someone beside them, or in the
  // next stretch along; each telling loses a little sureness (more across a stretch than within one, more to a doubter
  // than to an eager listener), and anyone who hears it again from someone surer takes the surer version. So news
  // runs along the boards at its own pace (a bird can fly ahead of it), comes out straight near where it began and
  // bent far from it, and is set right from behind. Today it is in every pocket at once, and no two tellings agree.
  const NEWS={ era:null, folk:[], cells:[], boys:[], live:[], by:{}, due:[], d:null, t:0, x0:0, wet:false, said:[], stat:{told:0, fixed:0, said:0, bent:0, scenes:0} };
  const NEWS_CELL=220, NEWS_T={'27':3.4, '29':2.2, bm:3.0, '32':3.6, '87':3.0, nw:4.6};   // (seconds between one person's tellings: fastest in the panic of 1929)
  const newsD=h=>(h+19)%24;   // (the hour counted from five in the morning, when a day's news begins again)
  const newsAble=r=>!r.away && !r.pl, newsTier=s=>s>=0.7 ? 0 : s>=0.42 ? 1 : 2;
  const newsRnd=a=>a[Math.floor(Math.random()*a.length)];
  function newsGive(r, I, s, from, hop){ const c=r.kn && r.kn[I.id];
    if(c){ if(s>c.s+0.08){ c.s=s; c.from=from; NEWS.stat.fixed++; return 2; } return 0; }
    (r.kn||(r.kn={}))[I.id]={s, from, hop:hop||0, t:W.t}; I.kn.push(r); NEWS.stat.told++; return 1; }
  function newsTell(a, p, I){ const k=a.kn && a.kn[I.id]; if(!k || k.s<I.min || p===a || !newsAble(a) || !newsAble(p)) return 0;
    const e=mindOf(p).e, same=a.nc===p.nc, u=Math.random();
    let loss=I.bird ? (same ? 0.04+0.04*u : 0.2+0.1*u)/(1+0.5*(I.count-1)) : same ? 0.006+0.008*u : 0.03+0.03*u;
    loss*=e===5||e===6||e===1 ? 1.5 : e===7||e===3 ? 0.6 : 1;   // (the doubters take it with a pinch of salt; the eager swallow it whole)
    return newsGive(p, I, Math.max(0.12, k.s-loss), a, k.hop+1); }
  // how a piece of news first enters the town
  function newsSeed(I){ const N=NEWS, n=I.n|0;
    const cell=(c, share, s, from)=>{ const L=N.cells[c]; if(L) for(const r of L) if(Math.random()<share && newsAble(r)) newsGive(r, I, s, from); };
    let src=I.src; if(src==='boys'){ if(N.boys.length){ for(const b of N.boys){ newsGive(b, I, 1, 'boys'); cell(b.nc, 0.5, 1, 'boys'); } } else src='paper'; }
    if(src==='paper'){ for(const r of N.folk) if(mh(r,61+n)<(r.where==='bench' ? 0.3 : 0.06) && newsAble(r)) newsGive(r, I, 0.95, 'paper'); }
    else if(src==='radio'){ for(let c=0;c<N.cells.length;c++) if((c+n*3)%8===0) cell(c, 0.3, 0.9, 'radio'); }
    else if(src==='tv'){ for(let c=0;c<N.cells.length;c++) if((c+n)%4===0) cell(c, 0.3, 0.9, 'tv'); }
    else if(src==='phone'){ for(const r of N.folk) if(newsAble(r) && (r.phone || mh(r,61+n)<0.12)) newsGive(r, I, 0.3+0.68*mh(r,62+n), 'phone'); }
    else if(src==='word'){ const c=clamp(Math.floor((I.x-N.x0)/NEWS_CELL), 0, N.cells.length-1); cell(c, 0.7, 1, 'eye'); cell(c+1, 0.25, 1, 'eye'); cell(c-1, 0.25, 1, 'eye'); } }
  // mouth to mouth: mostly from those who have only just heard (the front of it), now and then from anyone
  function newsSpread(I, secs){ const kn=I.kn, N=NEWS; if(!kn.length) return 0; const front=Math.min(kn.length, 240);
    I.acc=Math.min(90, I.acc+front*secs/I.T); let n=Math.floor(I.acc), got=0; I.acc-=n;
    while(n-- > 0){ const a=Math.random()<0.75 ? kn[kn.length-1-Math.floor(Math.random()*front)] : kn[Math.floor(Math.random()*kn.length)];
      const u=Math.random(), L=N.cells[a.nc+(u<0.15 ? -1 : u<0.3 ? 1 : 0)]; if(!L || !L.length) continue;
      if(newsTell(a, L[Math.floor(Math.random()*L.length)], I)) got++; }
    return got; }
  function newsStep(I, secs){ const N=NEWS; if(I.idle>30 && (++I.skip&7)) return;
    if(I.src==='boys' && W.t-I.t0<240) for(const b of N.boys){ const L=N.cells[b.nc+Math.floor(Math.random()*3)-1]; if(L && L.length){ const r=L[Math.floor(Math.random()*L.length)]; if(newsAble(r)) newsGive(r, I, 1, 'boys'); } }
    I.idle=newsSpread(I, secs) ? 0 : I.idle+1; }
  // what is out by this hour (and, when the clock has been moved or the world just entered, how far it has got by now)
  function newsDue(catchUp){ const N=NEWS, d=N.d;
    for(const I of N.due){ if(I.out || I.d>d || (I.wet && !N.wet)) continue;
      I.out=true; const age=catchUp ? Math.min(600, (d-I.d)*38) : 0; I.t0=W.t-age; N.live.push(I); N.by[I.id]=I; newsSeed(I);
      for(let k=0, n=Math.min(200, age/1.5); k<n; k++) newsStep(I, 1.5); } }   // (in long strides, so that moving the clock costs little)
  // The days of the game were real days (g_almanac.js), and so the news has its dates: the arrests of the 27th of July 1987 are
  // news on that day and no other, and the song at the top of the lists changes when it changed. What has no date goes round:
  // some of it each day, never all of it, so that no two days have the same talk. (Before five it is still yesterday's news.)
  const newsDate=()=>{ if(typeof CAL==='undefined' || !CAL.day) return null; const A=ALMANAC[CAL.era]; return W.hour<5 && CAL.i>0 ? A.days[CAL.i-1][0] : CAL.day[0]; };
  function newsOf(era, day){ const L=TOWN_NEWS[era]||[]; if(!day) return L.slice(); const n=parseInt(day.replace('-',''),10);
    const now=L.filter(I=>I.on && (I.on.length>5 ? day>=I.on.slice(0,5) && day<=I.on.slice(6) : day===I.on)), any=L.filter(I=>!I.on && !I.wet), h=i=>{ const x=Math.sin(n*12.9898+i*78.233)*43758.5453; return x-Math.floor(x); };
    const go=any.map((I,i)=>[h(i),I]).sort((a,b)=>a[0]-b[0]).slice(0, clamp(7-now.length, 3, Math.ceil(any.length*0.6))).map(a=>a[1]);
    return L.filter(I=>I.wet || now.includes(I) || go.includes(I)); }
  // whether this one's voice has the words (every line of the town's is recorded, but not by everybody: town-lines.mjs)
  function townHas(r, s){ if(typeof acSpeech==='undefined' || !acSpeech.ready || !r) return true; const m=mindOf(r); return !m || m.kid ? true : acSpeech.has(acCasting.voices[acCasting.actor(r,m).preset][0], s); }
  const townOwn=(r, L)=>{ const own=L.filter(s=>townHas(r, s)); return own.length ? own : L; };
  const townSaid=s=>{ const Q=NEWS.said; Q.push(s); if(Q.length>60) Q.shift(); return s; };
  function newsDay(){ const N=NEWS; for(const r of N.folk) r.kn=null; for(const b of N.boys) b.kn=null; N.live.length=0; N.by={}; N.said.length=0;
    N.due=newsOf(N.era, newsDate()).map((I,i)=>Object.assign(I, {n:i, d:newsD(I.at), kn:[], acc:0, idle:0, skip:0, T:NEWS_T[N.era]||3, min:0, t0:0, out:false, count:1}));
    N.d=newsD(W.hour); N.wet=WX.rain>0.22; newsDue(true); }
  function newsReset(){ const N=NEWS; N.era=ERA(); N.folk.length=0; N.cells.length=0; N.boys.length=0; N.x0=MAP.BW_X0-400;
    const nc=Math.ceil((MAP.BW_X1+400-N.x0)/NEWS_CELL); for(let c=0;c<nc;c++) N.cells.push([]);
    for(const r of PPL.rec){ r.kn=null; r.nc=null; if(!r.gA) continue; const c=clamp(Math.floor((r.x-N.x0)/NEWS_CELL), 0, nc-1);
      if(r.say==='news'){ r.nc=c; N.boys.push(r); continue; }
      if(r.say || scKid(r) || r.where==='chair' || r.where==='stand' || r.where==='guard') continue;
      r.nc=c; N.folk.push(r); N.cells[c].push(r); }
    N.d=null; N.t=0; }
  function newsTick(dt){ const N=NEWS; if(!N.folk.length) return; N.t-=dt; if(N.t>0) return; N.t=0.5;
    const d=newsD(W.hour); if(WX.rain>0.22) N.wet=true;
    if(N.d==null || d<N.d-0.5){ newsDay(); return; }
    const jump=d-N.d; N.d=d;
    if(jump>0.7) for(const I of N.live) for(let k=0, n=Math.min(134, jump*25); k<n; k++) newsStep(I, 1.5);
    newsDue(jump>0.7);
    for(const I of N.live) newsStep(I, 0.5); }
  // ---- saying it ----
  // (what this one would bring up: the freshest thing they know, and sooner something the other has not heard)
  function newsPick(r, other){ const kn=r.kn; if(!kn) return null; const ok=[]; let t=0;
    for(const id in kn){ const I=NEWS.by[id]; if(!I) continue; const w=(Math.exp(-(W.t-I.t0)/200)+0.05)*(I.bird ? 2 : 1)*(other && !(other.kn && other.kn[id]) ? 3 : 1); ok.push([I,w]); t+=w; }
    if(!ok.length) return null; let v=Math.random()*t; for(const [I,w] of ok){ v-=w; if(v<=0) return {I, k:kn[I.id]}; } const I=ok[ok.length-1][0]; return {I, k:kn[I.id]}; }
  function newsFill(s, I, src){ return s.replace('{src}', src||'').replace(/\{bird\}/g, I.gull ? 'gull' : 'crow').replace('{acc}', I.gull ? 'sunglasses' : 'a scarf').replace('{big}', I.gull ? 'great white' : 'great black'); }
  function newsSrc(I, k){ return k.from==='eye' ? TOWN_SRC.eye[NEWS.era] : I.src==='word' ? null : (TOWN_SRC[I.src]||TOWN_SRC.paper)[NEWS.era]||'the paper'; }
  // (only what this one has the voice for, if there is any such line; and if that has just been said, mostly something else is talked of)
  function townPickLine(r, pool, said, I, src, eye){ const N=NEWS; let ok=[];
    for(let raw of pool){ if(raw.charAt(0)==='*'){ if(!eye) continue; raw=raw.slice(1); } if(!src && raw.indexOf('{src}')>=0) continue; const s=I ? newsFill(raw, I, src) : raw; if(said && said.indexOf(s)>=0) continue; ok.push(s); }
    const own=ok.filter(s=>townHas(r, s)); if(own.length) ok=own; if(!ok.length) return null;
    const fresh=ok.filter(s=>N.said.indexOf(s)<0); if(!fresh.length && Math.random()<0.7) return null; return townSaid(newsRnd(fresh.length ? fresh : ok)); }
  function newsText(r, I, k, said, tierMax){ const N=NEWS, tier=Math.min(newsTier(k.s), tierMax==null ? 2 : tierMax); const s=townPickLine(r, I.say[tier], said, I, newsSrc(I, k), k.from==='eye'); if(!s) return null;
    N.stat.said++; if(tier===2) N.stat.bent++; return s; }
  // (g_scene.js, as a company finds something to say: one tells the other what they have heard; or asks; or is put right)
  function townScene(G, sp, c){ const N=NEWS; if(sp.length<2 || !N.folk.length) return null;
    const a=newsRnd(sp), b=newsRnd(sp.filter(r=>r!==a)), script=[], beat=(q, s, to, kind)=>{ script.push({q, s, kind:kind||'news', to, grp:G, sets:[]}); };
    const answer=(q, to)=>{ const W1=scWeigh(SC_STANCE.news, mindOf(q).e); for(let k=0;k<3;k++){ const st=scPickW(W1, Math.random()); if(!st) break; const L=scLine(SC_L.reply[st], c, q, to); if(L){ beat(q, L.s, to, st); return st; } delete W1[st]; } return null; };
    const pa=newsPick(a, b), pb=!pa && newsPick(b, a);
    if(pa){ const I=pa.I, ka=pa.k, kb=b.kn && b.kn[I.id], fresh=W.t-I.t0<260;
      if(!kb){ if(Math.random()<(fresh ? 0.6 : 0.2)){ const s1=newsText(a, I, ka, G.said); if(!s1) return null; beat(a, s1, b);
          let st=null; if(I.crash && mh(b,47)<0.24 && Math.random()<0.6){ const s2=townPickLine(b, N.era==='87' ? TOWN_L.hit87 : TOWN_L.hit29, G.said); if(s2) beat(b, s2, a, 'fret'); } else st=answer(b, a);
          newsGive(b, I, Math.max(0.12, ka.s-0.02-(st==='skeptic' ? 0.2 : 0)), a, ka.hop+1); } }
      else if(kb.s>ka.s+0.22 && newsTier(kb.s)<newsTier(ka.s)){ if(Math.random()<0.55){ const s1=newsText(a, I, ka, G.said); if(!s1) return null; beat(a, s1, b);
          const src=newsSrc(I, kb), s2=townPickLine(b, TOWN_L.fix, G.said, I, src), s3=newsText(b, I, kb, G.said, 0); if(s2) beat(b, s2, a, 'scold'); if(s3) beat(b, s3, a);
          ka.s=kb.s-0.03; ka.from=b; N.stat.fixed++; } }
      else if(I.re && Math.random()<(fresh ? 0.22 : 0.06)){ const s1=townPickLine(a, I.re, G.said); if(s1){ beat(a, s1, b, 'gripe'); if(Math.random()<0.6) answer(b, a); } } }
    else if(pb && W.t-pb.I.t0<400 && Math.random()<0.35){ const s1=townPickLine(a, TOWN_L.ask[N.era]||TOWN_L.ask['27'], G.said); if(!s1) return null; beat(a, s1, b, 'ask');
      const s2=newsText(b, pb.I, pb.k, G.said); if(!s2) return null; beat(b, s2, a); newsGive(a, pb.I, Math.max(0.12, pb.k.s-0.02), b, pb.k.hop+1); if(Math.random()<0.6) answer(a, b); }
    if(script.length){ N.stat.scenes++; return script; }
    // the talk of the year: a picture, a song, a game, a craze
    if(Math.random()<0.13){ const ok=townTopics(false, a).filter(t=>G.said.indexOf(t.L[0])<0); if(!ok.length) return null;
      const L=newsRnd(ok).L; L.forEach((s,i)=>beat(i&1 ? b : a, s, i&1 ? a : b, 'gossip')); townSaid(L[0]);
      if(L.length===1 && L[0].charAt(0)!=='♪' && Math.random()<0.6) answer(b, a); N.stat.topics=(N.stat.topics|0)+1; return script; }
    return null; }
  // (the talk of the year that suits the hour and the weather, and has not just been said)
  function townTopics(solo, r){ const N=NEWS, wet=WX.rain>0.2, nt=W.night>0.6, day=newsDate();
    const on=t=>!t.tg || (t.tg==='wet' ? wet : t.tg==='nt' ? nt : !day || (day>=t.tg.slice(0,5) && (t.tg.length<6 || day<=t.tg.slice(6))));
    const ok=(TOWN_TOPICS[N.era]||[]).filter(t=>(!solo || t.L.length===1) && on(t) && N.said.indexOf(t.L[0])<0), own=r ? ok.filter(t=>t.L[0].charAt(0)==='♪' || townHas(r, t.L[0])) : ok; return own.length ? own : ok; }
  // (g_life.js, as someone alone on the boards finds something to say)
  function townChat(q){ const N=NEWS; if(!N.folk.length) return null;
    if(q.say==='news'){ let I=null; for(const J of N.live) if(J.cry && (!I || J.t0>I.t0)) I=J; return I && Math.random()<0.75 ? newsRnd(I.cry) : null; }
    if(q.say || scKid(q) || q.nc==null) return null; const u=Math.random();
    if(u<0.3){ const p=newsPick(q, null); if(p && (W.t-p.I.t0<300 || Math.random()<0.3)) return newsText(q, p.I, p.k, null); }
    else if(u>0.9){ const T=townTopics(true, q); if(T.length){ const s=townSaid(newsRnd(T).L[0]); N.stat.topics=(N.stat.topics|0)+1; return s; } }
    return null; }
  // ---- what a bird does is news as well: seen by the one it was done to, their company, and whoever stood by ----
  function newsBird(kind, B, q, wit){ const N=NEWS; if(!N.folk.length || !q || !B) return; const id=kind+(B.gull ? 'G' : 'V'); let I=N.by[id];
    if(!I){ I=N.by[id]={id, bird:true, gull:!!B.gull, kind, say:TOWN_L.rep[kind], kn:[], acc:0, idle:0, skip:0, T:2.4, min:0.42, t0:W.t, count:0, src:'word'}; N.live.push(I); }
    I.t0=W.t; I.count++; I.idle=0;   // (the more often it is done, the further the word of it carries)
    const give=r=>{ if(!r || r.nc==null || r.say) return; const c=r.kn && r.kn[id]; if(c){ c.s=1; c.from='eye'; } else newsGive(r, I, 1, 'eye'); };
    give(q); if(q.grp) for(const r of q.grp.m) give(r); for(const r of wit||[]) give(r); }
  function newsStatus(){ const N=NEWS; return {folk:N.folk.length, boys:N.boys.length, d:N.d!=null ? +N.d.toFixed(2) : null, due:N.due.filter(I=>!I.out).length, ...N.stat,
    live:N.live.map(I=>{ let s=0; const t=[0,0,0]; for(const r of I.kn){ const k=r.kn && r.kn[I.id]; if(k){ s+=k.s; t[newsTier(k.s)]++; } } return {id:I.id, n:I.kn.length, s:I.kn.length ? +(s/I.kn.length).toFixed(2) : 0, tiers:t, age:Math.round(W.t-I.t0)}; })}; }

  // ---------- 3. MEMORY: anyone a bird has had dealings with knows it again, today and on another day ----------
  // Kept in the browser (acw_folk), by year and by who they are (where they keep to, and their kind): what each bird
  // has been to them. The last few hundred in each year are kept; the oldest are forgotten first.
  const FK={FED:1, ROB:2, PAID:4, CAUGHT:8, SEEN:16, SAW:32, HIT:64};
  const FOLK={db:null, dirty:false, t:0, seq:0, max:360};
  function folkDb(){ if(FOLK.db) return FOLK.db; let d=null; try{ d=JSON.parse(localStorage.getItem('acw_folk')||'{}'); }catch(_){ d=null; }
    if(!d || typeof d!=='object' || Array.isArray(d)) d={};
    for(const e in d){ if(!d[e] || typeof d[e]!=='object'){ delete d[e]; continue; } for(const k in d[e]){ const v=d[e][k]; if(!Array.isArray(v)){ delete d[e][k]; continue; } FOLK.seq=Math.max(FOLK.seq, v[2]|0); } }
    return FOLK.db=d; }
  const folkKey=r=>Math.round(r.x)+'_'+Math.round(r.z)+'_'+r.kind;
  function folkOf(r){ const m=mindOf(r); if(m.fk) return m.fk; const E=folkDb()[ERA()], v=E && E[folkKey(r)]; return m.fk=v ? {G:v[0]|0, V:v[1]|0, G0:v[0]|0, V0:v[1]|0} : {G:0, V:0, G0:0, V0:0}; }
  function folkMark(r, B, bit){ if(!r || !B) return; const f=folkOf(r), g=B.gull ? 'G' : 'V'; if(f[g]&bit) return; f[g]|=bit;
    const d=folkDb(), e=ERA(), E=d[e]||(d[e]={}); E[folkKey(r)]=[f.G, f.V, ++FOLK.seq]; FOLK.dirty=true; }
  function folkSave(){ FOLK.dirty=false; const d=FOLK.db; if(!d) return;
    for(const e in d){ const ks=Object.keys(d[e]); if(ks.length>FOLK.max){ ks.sort((a,b)=>d[e][a][2]-d[e][b][2]); for(const k of ks.slice(0, ks.length-FOLK.max)) delete d[e][k]; } }
    try{ localStorage.setItem('acw_folk', JSON.stringify(d)); }catch(_){} }
  // (g_mind.js: what this person knows of this bird, for the choice of words)
  function townCtx(q, B, c){ const f=folkOf(q), g=B.gull ? 'G' : 'V', b=f[g], kn=q.kn, met=b&(FK.ROB|FK.FED|FK.PAID|FK.CAUGHT);
    c.rb=!!(b&FK.ROB); c.fr=!c.rb && !!(b&(FK.FED|FK.PAID)); c.ct=!c.rb && !c.fr && !!(b&FK.CAUGHT);
    c.ht=!met && !!((b&FK.SAW) || (kn && kn['th'+g])); c.hp=!met && !c.ht && !!(kn && kn['pl'+g]);
    c.sn=!met && !c.ht && !c.hp && !!(f[g+'0']&FK.SEEN);
    if(met) c.ag=true; c.known=c.rb||c.fr||c.ct||c.ht||c.hp||c.sn; return c; }
  // (g_mind.js: and for the choice of what to do. The robbed guard their food and shoo; the fed come closer and feed again;
  //  those who have only heard do the same, less.)
  function townBias(q, mi, w, stim, B){ if(!B || (stim!=='n' && stim!=='l' && stim!=='b')) return; const f=folkOf(q), g=B.gull ? 'G' : 'V', b=f[g], kn=q.kn, mul=(a,k)=>{ if(w[a]) w[a]*=k; };
    if((b&FK.HIT) || (kn && kn['hit'+g])){ const k=b&FK.HIT ? 1 : 0.5; w.back=(w.back||0)+2.5*k; w.guard=(w.guard||0)+1.2*k; w.flee=(w.flee||0)+(mi.e===6 ? 3 : 1)*k; mul('toss',0.5); mul('closer',mi.e===7 || mi.e===2 ? 1.4 : 0.4); }   // (this is the one that knocks people down)
    const kind=b&(FK.FED|FK.PAID), bad=(b&FK.ROB) || (!kind && ((b&FK.SAW) || (kn && kn['th'+g])));
    if(bad){ const k=b&FK.ROB ? 1 : 0.6; if(!mi.kid) w.guard=(w.guard||0)+2*k; mul('shoo',1+1.5*k); mul('scold',1+k); mul('chase',1+0.6*k); mul('toss', b&FK.ROB ? 0 : 0.4); mul('closer',0.3); mul('clap',0.5); mul('film',0.6); }
    else if(kind || (kn && kn['pl'+g])){ const k=kind ? 1 : 0.6; mul('toss',1+0.9*k); mul('closer',1+0.7*k); mul('clap',1+0.4*k); mul('film',1+0.6*k); mul('shoo',0.3); mul('flee',0.5); mul('scold',0.4); mul('back',0.6); } }
