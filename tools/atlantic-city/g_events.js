  // ---------- SOMETHING HAPPENED: the two of them talk about it ----------
  // Their talk is led by events (the steward's wish, 2026-12-22). Whatever happens to them is handed here as birdEvent(id): a
  // crash, a bounce, a crust thrown their way, a shoo, the rain, the dark, a sight seen for the first time. If there are words
  // for it (EVT, g_events_lines.js) and it has not been talked of lately, the exchange follows a beat later, before any idle
  // remark; the idle ones (g_birds.js: chatterTick) fill the long gaps between. A crash or a bounce breaks into whatever was
  // being said; a sight or the weather waits its turn, and is dropped if the moment has gone.
  //   rest: how many seconds before the same thing may be talked of again; loud: it breaks in
  const EV_RULE={ wall:{rest:9,loud:1}, crash:{rest:9,loud:1}, plant:{rest:8,loud:1}, roll:{rest:16,loud:1}, flop:{rest:9,loud:1}, boop:{rest:9,loud:1}, boing:{rest:9,loud:1}, slam:{rest:9,loud:1}, clean:{rest:150,p:0.5}, dive:{rest:75,p:0.8},
    streak:{rest:0,loud:1}, numb:{rest:0,loud:1}, backup:{rest:18, loud:1}, stick:{rest:45,p:0.75}, plunge:{rest:30,p:0.9}, nofish:{rest:30,p:0.7}, onhead:{rest:50}, onride:{rest:60}, teeter:{rest:50,p:0.85},
    fed:{rest:40,p:0.85}, filmed:{rest:70,p:0.8}, chased:{rest:35}, shooed:{rest:50,p:0.75}, high:{rest:220}, wetter:{rest:120}, dryer:{rest:120}, dusk:{rest:200}, still:{rest:110}, walk:{rest:160}, flock:{rest:70,p:0.8}, spray:{rest:60} };
  // a hard knock: these are counted. The third inside a minute and a half is not talked of like the first (EVT.streak); past the sixth
  // there is little left to say, and mostly they say nothing (EVT.numb). And nothing that was said a moment ago is said again: better silence
  const EV_HARD=new Set(['wall','crash','plant','roll','flop','boop','boing']);
  const EV={ hits:[], q:[], last:{}, any:-99, t:0, wet:null, dark:null, still:0, walked:0, wx:0, stoop:0, log:[] };
  // which year an entry belongs to
  const evFits=e=>Array.isArray(e) || knows(e.k) && (!e.at || roadFound() && e.at.split(' ').some(t=>t==='27' ? W.era==='1927' : t==='29' ? CRASH() : t==='bm' ? Y29() && !CRASH() : t==='32' ? Y32() : t==='87' ? Y87() : t==='nw' ? TODAY() : t==='md' ? NOW() : !NOW()));
  function birdEvent(id, o){ o=o||{}; const R=EV_RULE[id]; if(!R || !W.on || W.cover) return; if(W.t-(EV.last[id]||-999)<R.rest && !o.force) return;
    if(EV_HARD.has(id)){ const now=W.t, H=EV.hits=EV.hits.filter(t=>now-t<90); H.push(now); if(H.length>=3){ EV.last[id]=now; if(H.length>6){ if(H.length%3!==1) return; return birdEvent('numb', Object.assign({}, o, {force:1})); } return birdEvent('streak', Object.assign({}, o, {force:1, n:H.length})); } }
    if(R.p && Math.random()>R.p) return;
    const S=EVT[id], who=o.who || me(), L=S.a || S[who.gull ? 't' : 'v']; if(!L) return; const fit=L.filter(evFits).filter(e=>!o.n || e.n===o.n); if(!fit.length) return;
    let e=null, sum=0; const c=fit.map(x=>{ const l=x.L||x, w=FRESH.weight(l[0][1]); sum+=w; return [l,w]; }); let v=Math.random()*sum; for(const [l,w] of c){ v-=w; if(v<=0){ e=l; break; } } e=e||c[0][0];
    if(FRESH.age(e[0][1])<(R.loud ? 24 : 240)) return;   // (the one longest ago, and still fresh in the ear: better nothing than that one again)
    EV.last[id]=W.t; EV.q=EV.q.filter(x=>x.loud && !R.loud); EV.q.push({q:o.q, go:o.go, id, L:e, at:W.t+(o.delay==null ? 0.5 : o.delay), until:W.t+(o.delay||0.5)+(R.loud ? 5 : 9), loud:!!R.loud}); if(R.loud) BT.t=Math.max(BT.t,8); }
  function sightEvent(id){ const L=EVT.sight[id]; if(!L || W.cover) return; EV.q=EV.q.filter(x=>x.loud); EV.q.push({id:'sight:'+id, L, at:W.t+1.1, until:W.t+16, loud:false}); }
  const evHeld=()=>GATE.ph || W.cover || IN.ph || (W.don && W.don.talk) || TL.talk || (W.finch && W.finch.talk) || (W.road && W.road.talk && !W.road.talk.walk);
  function eventsTick(dt){ const B=me(), O=mate(); if(!B) return; const r=B.r, t=W.t; roadFindTick(dt);   // (a year they do not know yet: g7b_road)
    // whatever is waiting to be said
    if(EV.q.length){ EV.q=EV.q.filter(x=>x.until>t && (x.loud || !roadGuess())); const x=EV.q[0]; if(x && t>=x.at && !evHeld()){ const near=!O || Math.hypot(O.r.x-r.x,O.r.y-r.y,O.r.z-r.z)<420, talk=acSpeech.busy && !BT.play;
        // (somebody has just been bounced off, or saw it: they have their word first, up to a point)
        if(x.loud ? !(talk && t<x.at+2.2) && !W.birds.some(b=>b.slap && b.slap.k!=='spin' && b.slap.t<0.6) : near && !birdsBusy() && !acSpeech.busy && !mindTalking()){ EV.q.shift(); if(x.loud) birdsReset(6); if(W.road && W.road.find) W.road.find.next=Math.max(W.road.find.next, 3.5); BT.t=Math.max(BT.t, 6+4*Math.random()); EV.any=t; EV.log.push([+t.toFixed(1),x.id]); if(EV.log.length>60) EV.log.shift(); birdsSay(near ? x.L : x.L.slice(0,1), x.q && !x.q.away ? {q:x.q} : undefined); if(x.go) x.go(); } } }
    // what is going on, looked at a few times a second
    EV.t-=dt; const still=B.mode==='ground' && Math.abs(B.v)<1; EV.still=still && !BT.play ? EV.still+dt : still ? EV.still : 0; if(B.mode==='ground' && B.v>8) EV.walked+=dt*Math.abs(B.v); else if(B.mode==='air') EV.walked=0;
    if(B.mode==='air' && r.stoop===1) EV.stoop+=dt; else { if(EV.stoop>0.9 && B.mode==='air' && !B.slap && B.v>260) EV.pull=t; EV.stoop=0; }
    if(EV.pull && t-EV.pull>0.7){ if(B.mode==='air' && !B.slap) birdEvent('dive',{delay:0.2}); EV.pull=0; }
    if(EV.t>0) return; EV.t=0.22; if(evHeld() || IN.room) return;
    const wet=WX.rain>0.3; if(EV.wet!=null && wet!==EV.wet && t-EV.wx>4) birdEvent(wet ? 'wetter' : 'dryer',{delay:1.2}); if(EV.wet!==wet){ EV.wet=wet; EV.wx=t; }
    if(TODAY()) phoneTick(B, r, t);
    const dark=W.night>0.35; if(EV.dark!=null && dark && !EV.dark) birdEvent('dusk',{delay:1}); EV.dark=dark;
    if(r.y>940 && B.mode==='air') birdEvent('high',{delay:0.4}); if(EV.still>24+8*Math.sin(t)){ EV.still=0; birdEvent('still'); } if(EV.walked>420){ EV.walked=0; birdEvent('walk'); } }
  // the phones: one stage after another, when somebody close by has one in the hand, and the two of them are near enough to look
  function phoneTick(B, r, t){ const n=ROAD.seen.ph|0; if(n>=PHONES.length || t<(EV.phT||9) || birdsBusy() || r.y>MAP.DECK_Y+150 || EV.q.length) return; const Q=W.road; if(Q && (Q.talk || (Q.find && (Q.find.hush || Q.find.st==='first')))) return;
    let near=0; for(const q of attention.around(r.x,r.z)){ if(!q.phone || q.away) continue; const p=pplPos(q,_php); if(Math.hypot(_php.x-r.x,_php.z-r.z)<170) near++; } if(!near) return;
    ROAD.seen.ph=n+1; roadSave(); EV.phT=t+(n<3 ? 26 : 45)+20*Math.random(); if(Q && Q.find) Q.find.next=Math.max(Q.find.next, 9); BT.t=Math.max(BT.t,8); EV.log.push([+t.toFixed(1),'phone'+n]); birdsSay(PHONES[n]); }
  const _php={};
  // a year begun anew: nothing has changed yet, there is only what is
  function eventsReset(){ EV.q=[]; EV.hits=[]; for(const B of W.birds||[]){ B.perch=null; B.duck=null; if(B.ai) B.ai.buzz=null; } EV.wet=EV.dark=null; EV.still=EV.walked=EV.stoop=0; EV.pull=0; EV.phT=9; ROAD_Q.length=0; for(const B of W.birds||[]){ B.slap=null; B.dz=0; } SLAP.near=[]; }
  // set down softly on a hard mark (a rail, a lamp, a post) with the Land key: worth a word now and then
  function landEvent(B, k){ if(k==='rail' || k==='lamp'){ if(B.vy>-90) birdEvent('clean',{who:B, delay:0.5}); else if(B.gull) birdEvent('teeter',{who:B, delay:0.6}); } }
  // the other one does not always get it right either
  function mateFlub(B, g, k){ const L=me(); if(slapOff() || W.t<(EV.flub||40) || k==='rail' || k==='lamp' || k==='sea' || (W.road && W.road.talk) || TL.talk || (W.don && W.don.talk) || Math.hypot(B.r.x-L.r.x,B.r.z-L.r.z)>160) return false; if(Math.random()>(B.gull ? 0.2 : 0.03)) return false; EV.flub=W.t+75;   // (the one following comes down badly now and then: Tony one time in five, Vinny hardly ever)
    const r=B.r; B.g=g; B.gk=k; r.y=g+HOVER_H; B.mode='ground'; const hard=Math.random()<0.45; r.head=Math.atan2(L.r.x-r.x,L.r.z-r.z)+0.9; slapStart(B, hard ? 'crash' : 'roll', {v:hard ? 90 : 80}); sfxSplat(0.6*slapVol(B)); burst(r.x,g+4,r.z,B.gull?0xf6f2ea:0x2c3a6b,12,44,0.6,4); if(hard) slapFlash(r.x,g+10,r.z,30); birdEvent(hard ? 'crash' : 'roll',{who:B, delay:hard ? 1.9 : 1.1}); return true; }
