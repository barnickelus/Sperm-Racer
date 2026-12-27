  // ---------- WHERE VINNY CAN SET DOWN AND TONY CANNOT; WHAT TONY CAN DO IN THE SEA; AND TONY AT VINNY'S BACK ----------
  // "Vin's landing agility should be much higher than Tony's. Vin should have a wider range of things he can land on and range of
  // motion/ability to do it. Tony is more competent in water" (the steward, 2026-12-27).
  // A crow comes down where he likes: late, steep, and on his feet (g_slap.js: slapGround, slapWall). And he can stand on what the
  // map of heights does not know: somebody's head, the roof of a tram, the roof of a car, and ride there. Whoever's head it is takes
  // it as their nature takes it: some let him stay, some wave him off. And whoever waves Vinny off hears from Tony, who has his
  // back to a fault: he is round their head in a moment, telling them so.
  // A gull is at home on the sea: Tony paddles nearly twice as fast, goes in from a stoop without a slap, and with Dive, on the
  // water, ducks under and (more often than not) comes up with a fish.
  const PERCH={ duckT:-9 };
  const _pch={};
  // the top of a thing to stand on, just now: [x, y, z], or null if it has gone
  function perchTop(k, o){
    if(k==='head'){ if(o.away || o.pl || !o.gA || o.pose===4 || o.pose===6 || o.where==='chair' || o.where==='stand' || o.where==='guard') return null; pplPos(o,_pch); const sc=o.sc||1, y=_pch.y+(41-(o.pose===2 || o.pose===7 ? 10 : 0))*sc+0.6; return isFinite(_pch.x+y+_pch.z) ? [_pch.x, y, _pch.z] : null; }
    if(k==='tram') return W.tramB && W.tramB.m.visible ? [o.x, MAP.DECK_Y+45, o.z] : null;
    return o.px!=null ? [o.px, MAP.TOWN_Y+((W.carTop && W.carTop[o.k])||19), o.pz] : null; }
  // is (x,z) over it?  (a head: within a wing of it, for he reaches for it with his feet; a tram: its two cars' roofs; a car: its cabin)
  function perchOver(k, o, P, x, z){ const dx=x-P[0], dz=z-P[2];
    if(k==='head') return Math.hypot(dx,dz)<16*(o.sc||1);
    if(k==='tram') return Math.abs(dx)<70 && Math.abs(dz)<15;
    const s=Math.sin(o.ry||0), c=Math.cos(o.ry||0); return Math.abs(dx*s+dz*c)<32 && Math.abs(dx*c-dz*s)<14; }   // (wider than the cabin: he goes for it, and his feet find the roof. perchLand)
  // coming down, Vinny's feet pass from `was` to `feet` over (x,z): what did they come to?
  function perchUnder(B, x, z, was, feet){ if(B.gull || IN.room || slapOff() || W.t<(B.noPerchT||0)) return null; let best=null;
    // (a roof that is moving he reaches for with his feet: a wing's length down, or it would be gone from under him)
    const tryIt=(k,o)=>{ const P=perchTop(k,o); if(!P || P[1]>was+3 || P[1]<feet-(k==='head' ? 1 : 11) || !perchOver(k,o,P,x,z)) return; if(!best || P[1]>best.P[1]) best={k,o,P}; };
    if(PPL.rec.length && feet<groundFor(x,z,was)+70) for(const q of attention.around(x,z)){ if(Math.abs(q.x-x)>(q.L||0)+14 || Math.abs(q.z-z)>(q.L||0)+14 || !q.speakerId || mindOf(q).kid) continue; tryIt('head',q); }
    if(W.trams && z>80 && z<225) for(const c of W.trams) tryIt('tram',c);
    if(W.cars && z<-20 && feet<MAP.TOWN_Y+60) for(const c of W.cars){ if(c.px==null || Math.abs(c.px-x)>36 || Math.abs(c.pz-z)>36) continue; tryIt('car',c); }
    return best; }
  function perchLand(B, p){ const r=B.r; B.perch={k:p.k, o:p.o, dx:clamp(r.x-p.P[0],-50,50), dz:clamp(r.z-p.P[2],p.k==='car' ? -50 : -12,p.k==='car' ? 50 : 12), t:0}; if(p.k==='head'){ B.perch.dx=0; B.perch.dz=0; }
    // (a car: wherever over it he came down, his feet end on the cabin roof; perchHold draws him in over a quarter of a second)
    if(p.k==='car'){ const P_=B.perch, s=Math.sin(p.o.ry||0), c=Math.cos(p.o.ry||0), al=clamp(P_.dx*s+P_.dz*c,-9,9), ac=clamp(P_.dx*c-P_.dz*s,-4,4); P_.tx=al*s+ac*c; P_.tz=al*c-ac*s; }
    r.x=p.P[0]+B.perch.dx; r.z=p.P[2]+B.perch.dz; B.vy=Math.max(B.vy,-60); land(B, p.P[1], 'perch'); flap(B,0.7);
    if(B!==me()) return;
    if(p.k==='head') perchHead(B, p.o); else { hint('Riding. Flap to fly on.'); birdEvent('onride',{who:B, delay:2.2}); } }
  // on somebody's head: they take it as they are. Those who wave him off (or come after him) have Tony to answer to
  const PERCH_ACT={1:'scold', 2:'none', 3:'stare', 4:'stare', 5:'none', 6:'jump', 7:'clap', 8:'shoo', 9:'shrug'};
  function perchHead(B, q){ const mi=mindOf(q), act=NOW() && mi.e===3 ? 'film' : PERCH_ACT[mi.e]||'none', off=act==='scold' || act==='jump' || act==='shoo';
    mi.mem.V++; folkMark(q, B, FK.SEEN); vitalJolt(q, 0.5);
    mindReact(q, 'l', {act, sure:1, delay:0.5});
    if(off) mindLater(1.5, ()=>{ if(B.perch && B.perch.o===q) perchOff(B); tonyBacks(q, 0.9); });
    else { hint('On a hat. Flap to fly on.'); birdEvent('onhead',{who:B, delay:2.6, q}); } }
  // waved off: a flutter up and down again a few steps on, where he can watch what Tony makes of it
  function perchOff(B){ const r=B.r; B.perch=null; B.noPerchT=W.t+3; B.noSlapT=W.t+2.5; B.mode='air'; B.fall=0; B.fv=0; B.v=44; B.vy=46; B.airT=0.5; B.liftT=0; r.air=true; r._flyOwn=true; r.flyLaunch='flap'; r.y+=2; B.landing=true; B.noLandT=0; B.flapT=FLT.FLAP; flap(B,1); }
  // the lens: while Tony is round somebody's head on Vinny's account and Vinny is down, it takes in the two of them (after
  // everybody else has had their say about the lens: h_tail.js)
  function perchTick(dt){ const B=me(); if(!B || IN.room || GATE.ph) return; const p=B.perch;
    if(p) return;   // (on a hat or a roof the lens is the old one, over the hats and looking down through a wide glass: f_birds.js, camTick)
    const T_=mate(), Z=T_ && T_.ai && T_.ai.buzz; if(Z && B.mode!=='air' && isFinite(T_.r.x+T_.r.y+T_.r.z)) W.camFocus=[T_.r.x, T_.r.y-6, T_.r.z, 140, 0.24]; }
  // every frame he is on it: he goes where it goes. false: it has gone from under him
  function perchHold(B, dt){ const p=B.perch, P=perchTop(p.k, p.o); if(!P || (p.k==='head' && p.o.act && p.o.act.body)){ B.perch=null; return false; }
    const r=B.r; p.t+=dt; if(p.tx!=null){ const k=Math.min(1,9*dt); p.dx+=(p.tx-p.dx)*k; p.dz+=(p.tz-p.dz)*k; } r.x=P[0]+p.dx; r.z=P[2]+p.dz; B.g=P[1]; r.y=P[1]+HOVER_H; r.surfY=P[1]; B.v=0; r.spd=0; r.vy=0;
    if(p.k!=='head'){ const h=p.k==='tram' ? (p.o.east ? Math.PI/2 : -Math.PI/2) : (p.o.ry||0); r.head=wrapA(r.head+clamp(wrapA(h-r.head),-1,1)*2.5*dt); }   // (he faces the way he is going)
    return true; }

  // ---- TONY AT HIS BACK. He says it (EVT.backup), and if he is the one following he says it to their face ----
  function tonyBacks(q, delay){ const V=W.birds.find(b=>!b.gull), T_=W.birds.find(b=>b.gull); if(!V || !T_ || V!==me() || W.t<(PERCH.backT||0)){ return false; } PERCH.backT=W.t+20;
    mindLater(0.5, ()=>tonyBuzz(T_, q));   // (he does not wait to be asked: he is off at them while the words are still coming)
    birdEvent('backup', {who:V, delay:delay==null ? 2.4 : delay, q, force:1}); return true; }
  function tonyBuzz(B, q){ if(B===me() || B.slap || IN.room || !q || q.away) return; pplPos(q,_pch); if(Math.hypot(_pch.x-B.r.x,_pch.z-B.r.z)>330) return;
    B.ai.buzz={q, t:0, T:4.6, a:Math.atan2(B.r.x-_pch.x, B.r.z-_pch.z), did:false}; B.ai.hop=null; if(B.mode!=='air'){ B.mode='air'; B.fall=0; flap(B,1); } }
  // (the companion's step while he is at it: out to them, round their head at arm's length, and off)
  function buzzStep(B, dt){ const A=B.ai, Z=A.buzz, q=Z.q, r=B.r; Z.t+=dt; if(Z.t>Z.T || q.away || !q.gA || B.slap){ A.buzz=null; B.v=70; B.vy=20; B.airT=1; return false; }
    pplPos(q,_pch); if(!isFinite(_pch.x+_pch.y+_pch.z)){ A.buzz=null; return false; } const sc=q.sc||1, hy=_pch.y+(44-(q.pose===2 || q.pose===7 ? 10 : 0))*sc+HOVER_H, R=17, a=Z.a+Math.max(0,Z.t-0.5)*3.3, tx=_pch.x+Math.sin(a)*R, tz=_pch.z+Math.cos(a)*R, ty=hy+3+Math.sin(Z.t*8)*1.6, k=Math.min(1,(Z.t<0.5 ? 7 : 12)*dt);
    const g=groundFor(tx,tz,r.y-HOVER_H); r.x+=(tx-r.x)*k; r.z+=(tz-r.z)*k; r.y+=(Math.max(ty,g+HOVER_H+4)-r.y)*k;
    r.head=wrapA(r.head+clamp(wrapA(a+Math.PI/2+0.5-r.head),-1,1)*9*dt); r._bank+=(0.5-r._bank)*Math.min(1,4*dt);
    B.mode='air'; B.v=62; B.vy=0; r.air=true; r._flyOwn=true; r.flyLaunch='flap'; r.glide=0; r.stoop=0; r.spd=62; r.vy=0; r.surfY=g; B.airT+=dt; B.groundT=0;
    B.flapT-=dt; if(B.flapT<=0 && strokeDone(B)){ flap(B,0.9); B.flapT=FLT.FLAP*0.8; }
    if(!Z.did && Z.t>1.1){ Z.did=true; const mi=mindOf(q), act=mi.kid ? 'clap' : {1:'scold',2:'back',3:'stare',4:'back',5:'none',6:'reel',7:'clap',8:'shoo',9:'shrug'}[mi.e]; if(act && act!=='none' && mindFits(q,act) && mindFree(q)) mindAct(q, act, r.x, r.z); }
    return true; }

  // ---- TONY IN THE SEA ----
  // from the air, in a stoop: in clean, under, and up again a moment later (g_slap.js hands him here in place of the slap)
  function tonyPlunge(B, deep){ const r=B.r; B.landing=false; B.vy=0; B.v=Math.min(B.v*0.2, 26); land(B, 0, 'sea'); burst(r.x,2,r.z,0xeaf6ff,20,60,0.7,5);
    B.duck={t:0, T:deep ? 1.9 : 1.5, d:deep ? 20 : 13, air:true}; PERCH.duckT=W.t; }
  // on the water, with Dive: he tips up and goes under
  function tonyDuck(B){ if(!B.gull || B.mode!=='water' || B.duck || B.slap || W.t-PERCH.duckT<2.2) return false; PERCH.duckT=W.t; B.duck={t:0, T:1.7, d:13}; B.v*=0.4; splash(B); return true; }
  // what he comes up with: by where he is (more over deep water and by the piers, where the anglers are), and never twice running for nothing
  function duckDone(B){ const r=B.r, D=B.duck; B.duck=null; burst(r.x,2,r.z,0xeaf6ff,12,36,0.5,4); if(B===me()) sfxSplash();
    const p=(D.air ? 0.8 : 0.6)+(PERCH.miss ? 0.3 : 0), got=Math.random()<p; PERCH.miss=!got;
    if(got){ const H=W.haul; if(H){ H.food++; H.fish=(H.fish|0)+1; haulSave(); hudHaul(true); } burst(r.x,r.y+6,r.z,0xc8d8e8,7,26,0.5,3); if(W.au) sfxMunch(); if(B===me()) toast('A fish! Snacks '+(H ? H.food : '')); }
    if(B===me() || Math.hypot(r.x-me().r.x,r.z-me().r.z)<300) birdEvent(got ? 'plunge' : 'nofish', {who:B, delay:0.9}); }
  // (how far under he is just now, for birdStep)
  function duckY(B, dt){ const D=B.duck; D.t+=dt; const u=D.t/D.T; if(u>=1){ duckDone(B); return 0; } return -Math.sin(Math.PI*Math.min(1,u*1.12))*D.d-(u<0.9 ? 3 : 0); }
