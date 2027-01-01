
  // ---------- COMINGS AND GOINGS: people on errands of their own (the steward's wish, 2026-12-22: livelier people) ----------
  // Until now a walker walked their beat for ever and a sitter sat. Here a few of those near the lens, one at a time, leave their
  // beat for something: to look in at a shop window, to go in at a door and come out again, to lean on the rail and look at the
  // sea, to sit down on a bench and get up from it, or from their towel to the water and back. Then they take up their walk where
  // they left it, on the same foot. Each errand is a short list of steps (walk there, do that for so long, sit, rise, go home);
  // the body's part is in the people's shader (e_people.js, acts from 17 up). A bird may interrupt them as it may anybody: they
  // stop, say their piece, and go on with what they were doing (walkHold). Nobody walks through anything: every straight stretch
  // is tried first on the map of what is solid (g_room.js).
  // Besides those, some who stand still are about something, from the day the year is built (walksCast): leaning on the rail,
  // sweeping, eating, reading, taking a photograph, calling custom in, dancing by the music. What they hold is drawn here.
  const WK={ rec:null, on:[], t:0, seat:[], did:{}, last:'', near:[], nT:0, prop:null };
  const WALK_MAX=()=>W.quality<0.8 ? 8 : 14, _wp={};
  // ---- one person's own numbers ----
  // where they are and which way they face, now, without the step aside for a tram
  const walkWait=a=>a.id>18.999 && a.id<21 ? 0.3 : 0;   // (who starts from rest turns to where they are going first, and then goes)
  function walkAt(q){ const a=q.act; pplPos(q,_wp); if(a && a.id>16.5){ const dx=a.ax-q.x, dz=a.az-q.z, dl=Math.hypot(dx,dz), go=a.sp>0 && dl>0.01 ? Math.min(dl,a.sp*Math.max(0,W.t-a.t0-walkWait(a)))/dl : 0; _wp.x=q.x+dx*go; _wp.z=q.z+dz*go; } return _wp; }
  const walkY=(x,z)=>z<-100 ? MAP.TOWN_Y+avY(x,z) : z<0 ? MAP.DECK_Y : roomY(x,z);
  function walkStand(q, x, z, hd, y, pose){ q.x=x; q.z=z; q.hd=wrapA(hd); q.y=y; q.L=0; q.pose=pose||0; roomPut(q); }
  function walkSet(q, id, t0, dl, ax, az, sp){ q.act={id, t0, t1:1e9, dl, ax, az, sp, free:0, wk:true}; mindPut(q); }
  // a straight stretch from here to there. stop: the feet come together at the end; the start is from rest unless they are walking already
  function walkLeg(q, s){ const K=q.wk, p=walkAt(q), x=p.x, z=p.z, moving=!!K.go && q.act && q.act.id>16.5 && q.act.sp>0, hd=p.hd, w=s.w!=null ? s.w : moving ? q.act.dl+Math.hypot(q.act.ax-q.x,q.act.az-q.z) : 0;
    const y0=walkY(x,z), y1=walkY(s.x,s.z), sand=z>MAP.BW_Z1 && s.z>MAP.BW_Z1 && !onPier(x,z); walkStand(q, x, z, hd, y0, 0);
    const f=sand ? 0.992 : clamp((y1-y0+64)/256,0,0.98); walkSet(q, 17+(s.stop?1:0)+(moving?0:2)+f, W.t, w, s.x, s.z, q.sp); K.go=true; K.end=W.t+Math.hypot(s.x-x,s.z-z)/q.sp+(moving ? 0 : 0.3); walkReach(q, s.x, s.z); }
  // they stay where they are, turned to (ax,az), doing n
  function walkDwell(q, s){ const K=q.wk, p=walkAt(q); walkStand(q, p.x, p.z, p.hd, walkY(p.x,p.z), 0); walkSet(q, 24+(s.n||0), W.t, 0, s.ax, s.az, -1); K.go=false; K.end=W.t+s.t; }
  // the pictures of their stretch of shore take in where they are going (its round of sight: e_people.js)
  function walkReach(q, x, z){ const k=q.wk.cell; for(const m of PPL.meshes){ if(m.name!=='acw-pplsh-'+k && !(m.name.startsWith('acw-ppl-'+(q.wear||q.kind)+':'+k) && /:-?\d+(-|$)/.test(m.name))) continue; const b=m.geometry.boundingSphere; if(!b) continue; const d=Math.hypot(x-b.center.x, z-b.center.z)+60; if(d>b.radius) b.radius=d; } }
  // is the straight way free, for somebody of ordinary width?
  function walkFree(x0,z0,x1,z1,r){ const l=Math.hypot(x1-x0,z1-z0), n=Math.ceil(l/4); for(let i=0;i<=n;i++){ const f=n?i/n:0, x=x0+(x1-x0)*f, z=z0+(z1-z0)*f; if(z<5 && z>-100) continue; if(l*f>7 && !roomFor(x,z,r||4.4)) return false; } return true; }
  // ---- setting out, being interrupted, and going home ----
  function walkStart(q, steps, what){ const run=q.L>0.5 && q.pose===1; if(run) steps.unshift({do(q){ const now=W.t, {dl,st}=actBegin(q); q.act={id:15, t0:now, t1:now+st+9, dl, st, tr:0, ax:0, az:0, sp:0, free:0, wk:true}; mindPut(q); q.wk.end=now+st+0.04; }});   // (they finish the step they are in)
    q.wk={ home:{x:q.x, z:q.z, hd:q.hd, y:q.y, L:q.L, pose:q.pose, do:q.do||0}, steps, i:-1, end:0, go:false, held:false, lock:false, cell:Math.floor((q.h0 ? q.h0[0] : q.x)/2600), what }; WK.on.push(q); WK.did[what]=(WK.did[what]||0)+1; WK.last=what;
    // (one walking on, who had stepped aside for somebody, keeps the place that brought them to: the step aside is taken into where
    //  they are, so nobody is snapped back into their lane as they set out. Home is their own lane still, and they come back to it)
    if(run && (q.sd || q.sh)){ pplPos(q,_wp); const x0=_wp.x, z0=_wp.z; q.sd=0; q.sh=0; ASIDE.U.delete(q); pplOffPut(q); pplPos(q,_wp); q.x+=x0-_wp.x; q.z+=z0-_wp.z; roomPut(q); }
    walkNext(q);
    if(q.sd || q.sh){ q.sd=0; q.sh=0; ASIDE.U.delete(q); pplOffPut(q); } }   // (they set out from where they are, the step aside and all)
  function walkNext(q){ const K=q.wk, s=K.steps[++K.i]; K.lock=!!(s && s.lock); if(!s){ walkDone(q); return; } s.do(q, s); }
  function walkDone(q){ const i=WK.on.indexOf(q); if(i>=0) WK.on.splice(i,1); q.wk=null; q.wkT=W.t; }
  // (the clock was moved, or the year is left: whoever is out on something is back where they belong, at once)
  function walkDrop(q){ if(q.wk.over) q.wk.over(); const h=q.wk.home; Object.assign(q,{x:h.x,z:h.z,hd:h.hd,y:h.y,L:h.L,do:h.do}); if(q.pose!==h.pose) q.pose=h.pose; q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; if(q.wk.hid){ q.away=false; } townShade(q, h.pose!==2); roomPut(q); mindPut(q); walkDone(q); }
  // something else wants them (a bird, a shower): they stand where they are, and what they were at is taken up again afterwards.
  // Not in a doorway, nor halfway up from a bench.
  function walkHold(q){ const K=q.wk; if(K.lock || K.hid) return false; if(K.sat || K.held && !(q.act && q.act.wk)){ K.held=true; return true; } const p=walkAt(q); walkStand(q, p.x, p.z, p.hd, walkY(p.x,p.z), 0); q.act=null; K.held=true; K.go=false; K.left=Math.max(1.5,K.end-W.t); return true; }
  function walksTick(dt){ const K=WK; if(K.rec!==PPL.rec){ if(!PPL.rec.length || !PPL.rec[0].gA) return; K.rec=PPL.rec; K.on.length=0; K.near.length=0; K.t=2; walkSeats(); }
    for(let i=K.on.length-1;i>=0;i--){ const q=K.on[i], k=q.wk; if(!k) { K.on.splice(i,1); continue; }
      if(k.held){ if(q.act && W.t<q.act.free) continue; k.held=false; if(k.sat) continue; const s=k.steps[k.i]; if(!s) walkNext(q); else if(s.re) s.re(q,s); else s.do(q,s); continue; }   // (no step yet: they had only just been told to leave the line, and were called away. It stopped the town, 28 December 2026)
      if(W.t>=k.end) walkNext(q); }
    for(const d of W.doors||[]){ if(d.want!==d.o || d.want || d.hook){ let want=d.hook && bayNo(d.x)<HRS.acwHrs.value.y+0.02 ? 1 : 0; for(const q of K.on) if(q.wk && q.wk.door===d && q.wk.at) want=1; d.want=want; if(d.o!==want){ d.o+=clamp(want-d.o,-dt*1.7,dt*2.6); walkDoorPut(d); } } }
    walkProps(dt);
    if((K.t-=dt)>0 || W.cover) return; K.t=0.45; if(K.on.length-walkHomers()-playOwn()-streetOwn()-fireOwn()<WALK_MAX()) walkLook(); }
  // ---- who sets out, and on what ----
  function walkSeats(){ const S=WK.seat=[]; if(!W.benches) return; const z0=W.benchBack?-2:2; for(const [bx,bz] of W.benches) for(const dx of [-11,11]){ const x=bx+dx, z=bz+z0; if(PPL.rec.some(r=>r.where==='bench' && Math.abs(r.x-x)<6 && Math.abs(r.z-z)<8)) continue; S.push({x, z, hd:W.benchBack?Math.PI:0, q:null}); } }
  const walkCan=(q,ph)=>q.gA && !q.jog && !q.wk && !q.away && !q.pl && !q.tw && !q.say && !(q.grp && q.grp.m) && (ph===true || !q.phone) && mindFree(q) && !(q.act && W.t<actHome(q.act)) && !(W.t-(q.wkT||-99)<40) && q.off[0]===0 && q.off[1]===0;
  function walkLook(){ const E=camera.matrixWorld.elements, cx=E[12]-E[8]*150, cz=E[14]-E[10]*150, wet=WX.rain>0.2, h=W.hour, open=shopOpenNow(), list=attention.around(cx,cz), n=list.length; if(!n) return; const k0=Math.floor(Math.random()*n);
    for(let c=0;c<Math.min(n,90);c++){ const q=list[(k0+c)%n]; if(!walkCan(q)) continue; const kid=q.kind==='kid'||q.kind==='nkid';
      if(q.where==='bw' && q.L>140 && !kid){ pplPos(q,_wp); const x=_wp.x, z=_wp.z, dx=Math.sin(_wp.hd), d=Math.hypot(x-cx,z-cz); if(d>620 || Math.abs(dx)<0.98 || tramPart(x,z)!==z) continue;
        if(!wet && Math.random()<0.3 && walkMeet(q,x,z,Math.sign(dx))) return;
        if(!wet && Math.random()<0.5 && walkWatch(q,x,z,Math.sign(dx))) return;
        if(z<104 && open && walkShop(q,x,z,Math.sign(dx),wet)) return; if(z>150 && !wet && h>7 && h<18.4 && Math.random()<(OFFS()?0.2:0.45) && walkSand(q,x,z,Math.sign(dx))) return; if(z>196 && !wet && (Math.random()<0.5 ? walkRail(q,x,z,Math.sign(dx)) || walkBench(q,x,z,Math.sign(dx)) : walkBench(q,x,z,Math.sign(dx)) || walkRail(q,x,z,Math.sign(dx)))) return; }
      else if(q.where==='town' && q.L>120 && !kid){ if(streetErrand(q,cx,cz,wet,open)) return; }
      else if(q.where==='beach' && q.pose===7 && !kid && !wet && !OFFS() && h>8.5 && h<17.6 && WX.ft<4.6 && Math.hypot(q.x-cx,q.z-cz)<700 && WK.on.filter(p=>p.wk && p.wk.what==='water').length<4 && walkWater(q)) return; } }
  // the steps, as they are strung together
  const wkTo=(x,z,stop,o)=>Object.assign({do:walkLeg, x, z, stop}, o||{}), wkDo=(n,ax,az,t,o)=>Object.assign({do:walkDwell, re:(q,s)=>walkDwell(q,Object.assign({},s,{t:q.wk.left||s.t})), n, ax, az, t}, o||{});
  // back to the walk: a little way along it, falling in with the step it will have there; they join it already facing along it
  function wkHome(back){ return {do(q, s){ const K=q.wk, h=K.home, p=walkAt(q), sx=Math.sin(h.hd), cz=Math.cos(h.hd), along=(p.x-h.x)*sx+(p.z-h.z)*cz; let out=(K.dir||1)>0; if(out ? along>h.L-110 : along<110) out=!out;
      let best=null; for(const a of [34,54,20,78,100]){ const at=clamp(along+(out?a:-a), 14, h.L-14), u=out ? at : 2*h.L-at, b=pplBeat(u,h.L,h.hd), x=h.x+b[0], z=h.z+b[1]; if(walkFree(p.x,p.z,x,z)){ best=[u,x,z]; break; } if(!best) best=[u,x,z]; }
      const D=best[0]+24, e=pplBeat(D,h.L,h.hd), x2=h.x+e[0], z2=h.z+e[1], w=D-24-Math.hypot(best[1]-p.x,best[2]-p.z)+2*h.L;
      K.steps.length=K.i+1; K.steps.push({do(q){ K.beat=D; walkLeg(q,{x:x2,z:z2,stop:false}); }, lock:false, re(q){ K.i-=2; walkNext(q); }}, {do(q){ // (on it)
        Object.assign(q,{x:h.x,z:h.z,hd:h.hd,y:h.y,L:h.L,pose:1,do:h.do}); q.act={id:0,t0:W.t,t1:W.t,dl:W.t-(D-q.ph*h.L*2)/q.sp-(W.t-K.end)*1,ax:0,az:0,sp:0,free:0}; roomPut(q); mindPut(q); walkDone(q); }, lock:true});
      walkLeg(q,{x:best[1],z:best[2],stop:false,w}); }}; }
  // to a shop: a look in at the window; and often in at the door, and out again in their own good time
  function walkShop(q, x, z, dir, wet){ let best=null; for(const d of W.doors||[]){ if(d.shut) continue; const a=(d.x-x)*dir; if(a<25 || a>150 || d.busy) continue; if(!best || a<best[1]) best=[d,a]; } if(!best) return false;
    const d=best[0], steps=[], look=!wet && Math.random()<0.7, inn=!d.noin && (wet || Math.random()<0.62); let px=x, pz=z; if(!look && !inn) return false;
    if(look){ const wx=d.x+(Math.random()<0.5?-1:1)*(34+10*Math.random()); if(wx<d.x0+10 || wx>d.x1-10) return false; const wz=8+5*Math.random(); if(!roomFor(wx,wz,4.6) || !walkFree(x,z,wx,wz)) return false; steps.push(wkTo(wx,wz,true), wkDo(1,wx+3*(Math.random()-0.5),wz-20,3.5+6*Math.random())); px=wx; pz=wz; }
    if(inn){ const fz=12; if(!roomFor(d.x,fz,4.6) || !walkFree(px,pz,d.x,fz)) return false; d.busy=true;
      steps.push(wkTo(d.x,fz,false,{do(q,s){ q.wk.door=d; walkLeg(q,s); }}), wkTo(d.x,-20,false,{lock:true,do(q,s){ q.wk.at=true; d.want=1; walkLeg(q,s); }}),
        {lock:true,do(q){ const K=q.wk; K.at=false; K.hid=true; q.away=true; townShade(q,false); walkDwell(q,{n:0,ax:d.x,az:10,t:5+11*Math.random()}); }},
        {lock:true,do(q){ const K=q.wk; K.at=true; d.want=1; walkDwell(q,{n:0,ax:d.x,az:10,t:0.45}); }},
        wkTo(d.x,fz,false,{lock:true,do(q,s){ const K=q.wk; K.hid=false; q.away=false; townShade(q,true); walkLeg(q,s); }}), {do(q){ q.wk.at=false; q.wk.door=null; d.busy=false; walkNext(q); }}); }
    steps.push(wkHome()); walkStart(q, steps, inn ? 'shop' : 'window'); q.wk.dir=walkDir(q,dir); return true; }
  const walkDir=(q,dir)=>Math.sign(Math.sin(q.wk.home.hd))*dir;   // (were they on the way out along their beat, or on the way back?)
  // two who are alone and walking toward each other stop for a word (the steward, 2026-12-27: "npc movement patterns / activity
  // complexity and believability"): a greeting each, in a recorded voice, from the same store as the talk of people in company; a
  // moment more; and each goes on their own way. Whoever gets there first waits for the other, but not for ever.
  function walkMeet(q, x, z, dir){ if(W.t<(WK.meetT||0) || !q.speakerId) return false; let p=null, px=0, pz=0;
    for(const o of attention.around(x+dir*70, z)){ if(o===q || !walkCan(o) || o.where!==q.where || !(o.L>140) || o.kind==='kid' || o.kind==='nkid' || !o.speakerId) continue;
      pplPos(o,_wp); const odx=Math.sin(_wp.hd), a=(_wp.x-x)*dir; if(Math.abs(odx)<0.98 || Math.sign(odx)===dir || a<50 || a>130 || Math.abs(_wp.z-z)>34 || tramPart(_wp.x,_wp.z)!==_wp.z) continue; p=o; px=_wp.x; pz=_wp.z; break; }
    if(!p) return false;
    const mx=(x+px)/2, mz=(z+pz)/2, ax=mx-dir*10.5, bx=mx+dir*10.5; if(!roomFor(ax,mz,4.6) || !roomFor(bx,mz,4.6) || !walkFree(x,z,ax,mz) || !walkFree(px,pz,bx,mz)) return false;   // (an arm's length and a bit between them)
    const M={at:[], t:6+8*Math.random(), end:0}, stand=tx=>{ const S={do(r){ walkDwell(r,{n:0, ax:tx, az:mz, t:12}); M.at.push([r,S]); if(M.at.length<2) return;
        const [a,sa]=M.at[0]; if(!a.wk || a.wk.steps[a.wk.i]!==sa){ r.wk.end=W.t+1; return; }   // (the other one was called away meanwhile)
        M.end=W.t+M.t; a.wk.end=M.end; r.wk.end=M.end+0.6; walkGreet(a, r); mindLater(2.5, ()=>{ if(a.wk && r.wk && r.wk.steps[r.wk.i]===S) walkGreet(r, a); }); },
      re(r){ if(W.t>=M.end-0.4){ r.wk.end=W.t; return; } walkDwell(r,{n:0, ax:tx, az:mz, t:M.end-W.t}); }}; return S; };
    walkStart(q, [wkTo(ax,mz,true), stand(bx), wkHome()], 'meet'); q.wk.dir=walkDir(q,dir);
    walkStart(p, [wkTo(bx,mz,true), stand(ax), wkHome()], 'meet'); p.wk.dir=walkDir(p,-dir); WK.meetT=W.t+12; return true; }
  // (a wave of the hand, which is seen from far off; the words only when the ear is near enough to hear them)
  function walkGreet(a, b){ pplPos(b,_wp); scAct(a, 'call', 2.2, _wp.x, _wp.z);
    const G={m:[a], ad:[a], flags:{}, said:[], where:a.where, bond:null, why:null, kid:false, mood:0}, d=scDist(a), L=d<255 ? scLine(SC_L.extra.greet, scCtx(G), a, b) : null; if(!L) return;
    sayAt(scPos(a), L.s, 2.4, d<175 ? 'ppl' : 'mut', 'sc:'+a.speakerId, a, acSpeech.busy ? {silent:true} : {act:'call', intensity:.3}); }
  // where there is dancing by the music, some who pass stop to watch from a half ring on the sea side; and now and then one of them
  // cannot keep still, and dances a little where they stand before going on
  function walkShows(){ const cold=OFFS(); return cold ? [] : !NOW() ? [WK_DANCE[0],WK_DANCE[1]] : Y87() ? [WK_DANCE[2],WK_DANCE[3]] : []; }
  function walkWatch(q, x, z, dir){ for(const sx of walkShows()){ const a=(sx-x)*dir; if(a<30 || a>190 || WK.on.filter(p=>p.wk && p.wk.wx!=null && Math.abs(p.wk.wx-sx)<80).length>=5) continue;
      for(let k=0;k<4;k++){ const an=(Math.random()-0.5)*1.9, R=44+20*Math.random(), wx=sx+R*Math.sin(an), wz=68+R*Math.cos(an);
        if(!roomFor(wx,wz,4.6) || tramPart(wx,wz)!==wz || !walkFree(x,z,wx,wz) || WK.on.some(p=>p!==q && p.wk && p.wk.wx!=null && Math.hypot(p.wk.wx-wx,p.wk.wz-wz)<12)) continue;
        const steps=[wkTo(wx,wz,true), wkDo(0,sx,68,8+14*Math.random())]; if(Math.random()<0.3) steps.push(wkDo(Y32()||NOW() ? 8 : 4, sx, 68, 5+6*Math.random()), wkDo(0,sx,68,2+3*Math.random()));
        steps.push(wkHome()); walkStart(q, steps, 'watch'); q.wk.wx=wx; q.wk.wz=wz; q.wk.dir=walkDir(q,dir); return true; } } return false; }
  // to the rail, for a look at the sea
  function walkRail(q, x, z, dir){ const Z=MAP.BW_Z1-12.8; for(let k=0;k<5;k++){ const rx=x+dir*(30+90*Math.random()); if(nearStair(rx,STAIR_W+9)!=null || onPier(rx,MAP.BW_Z1+5) || onPier(rx+20,MAP.BW_Z1+5) || onPier(rx-20,MAP.BW_Z1+5) || !roomFor(rx,Z-2,4.2) || !walkFree(x,z,rx,Z-6)) continue;
      if(attention.around(rx,Z).some(p=>p!==q && !p.away && !(p.L>0.5) && Math.abs(p.x-rx)<13 && Math.abs(p.z-Z)<16) || WK.on.some(p=>p!==q && p.wk && p.wk.rx!=null && Math.abs(p.wk.rx-rx)<14)) continue;
      const n=Math.random()<0.8 ? 2 : (NOW() ? 0 : 5); walkStart(q, [wkTo(rx,Z,true), wkDo(n,rx,Z+30,11+20*Math.random()), wkHome()], 'rail'); q.wk.rx=rx; q.wk.dir=walkDir(q,dir); return true; } return false; }
  // to a bench: round in front of it, turn, sit; and when they have sat long enough, up and on
  function walkBench(q, x, z, dir){ for(const S of WK.seat){ if(S.q || (S.x-x)*dir<10 || (S.x-x)*dir>150) continue; const s=q.sc||1, c=Math.cos(S.hd), fz=S.z+c*8.2*s, ap=S.z+c*17; let way=null;
      if(walkFree(x,z,S.x,ap)) way=[]; else for(const sx of [-34,34]) if(walkFree(x,z,S.x+sx,ap) && walkFree(S.x+sx,ap,S.x,ap)){ way=[wkTo(S.x+sx,ap,false)]; break; } if(!way) continue;
      const front=()=>[S.x, S.z+c*60], y1=MAP.DECK_Y+BENCH_H, free=()=>{ if(S.q===q) S.q=null; };
      way.push(wkTo(S.x,ap,false), wkTo(S.x,fz,true,{lock:true}), wkDo(0,...front(),0.6,{lock:true}),
        {lock:true,do(q){ walkStand(q,S.x,S.z,S.hd,y1,2); q.do=FEM_KINDS.has(q.kind) ? 0 : Math.random()<0.35 ? 1 : 0; roomPut(q); townShade(q,false); walkSet(q,23,W.t,0,...front(),-1); q.wk.go=false; q.wk.end=W.t+1.25; }},
        {do(q){ const K=q.wk; K.sat=true; q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; mindPut(q); K.end=W.t+14+24*Math.random(); }},
        {lock:true,do(q){ const K=q.wk; K.sat=false; walkSet(q,22,W.t,0,...front(),-1); K.end=W.t+1.25; }},
        {do(q){ q.do=q.wk.home.do; walkStand(q,S.x,fz,S.hd,MAP.DECK_Y,0); townShade(q,true); walkSet(q,24,W.t,0,...front(),-1); q.wk.end=W.t+0.35; free(); }}, wkHome());
      S.q=q; walkStart(q, way, 'bench'); q.wk.dir=walkDir(q,dir); return true; } return false; }
  // down the steps to the sand, for a look at the sea from nearer, and up again (the steps: d7_stairs.js). Down on the right, up on the right
  const wkSteps=(s,down,o)=>{ const x=s+(down?-1:1)*8.5, top=MAP.BW_Z1-3, foot=MAP.BW_Z1+STAIR_N*STAIR_D+3; return down ? [wkTo(x,top-12,false,o), wkTo(x,top,false,{lock:true}), wkTo(x,foot,false,{lock:true})] : [wkTo(x,foot,false,o), wkTo(x,top,false,{lock:true}), wkTo(x,top-12,false,{lock:true})]; };
  function walkSand(q, x, z, dir){ const top=MAP.BW_Z1-15, foot=MAP.BW_Z1+STAIR_N*STAIR_D+3; for(const s of W.stairs||[]){ if((s-x)*dir<30 || (s-x)*dir>330 || !walkFree(x,z,s-8.5,top)) continue; if(WK.on.filter(p=>p.wk && p.wk.stair===s).length>2) return false;
      for(let k=0;k<8;k++){ const tx=s+(Math.random()-0.5)*220, tz=MAP.BW_Z1+90+150*Math.random(); if(onPier(tx,tz) || !walkFree(s-8.5,foot,tx,tz) || !walkClear(q,s-8.5,foot,tx,tz) || !walkFree(tx,tz,s+8.5,foot) || !walkClear(q,tx,tz,s+8.5,foot)) continue;
        walkStart(q, [...wkSteps(s,true), wkTo(tx,tz,true), wkDo(0,tx+60*(Math.random()-0.5),tz+90,10+14*Math.random()), ...wkSteps(s,false), wkHome()], 'sand'); q.wk.stair=s; q.wk.dir=walkDir(q,dir); return true; } return false; } return false; }
  // home from the beach when the day is over: up from the towel, to the steps, up them, over the boards and in at a door; and in
  // the morning the same way back. (Those far from any steps, or not near enough to be seen, go as they always did: g_town.js)
  const walkHomers=()=>{ let n=0; for(const p of WK.on) if(p.wk && p.wk.what.startsWith('beach')) n++; return n; };
  function walkBeach(q, out){ const sat=q.pose0===7 || q.pose===7; if(!q.gA || q.wk || q.L>0.5 || q.deck || !(sat || q.pose===0) || q.say || q.phone || q.act && q.act.id && W.t<q.act.t1+0.3 && !q.act.town || walkHomers()>=(W.quality<0.8 ? 8 : 14)) return false; const e=camera.matrixWorld.elements; if(Math.hypot(q.x-e[12],q.z-e[14])>760) return false;
    const s=nearStair(q.x,420); if(s==null || !(W.stairs||[]).includes(s)) return false; const sc=q.sc||1, F=sat ? 8.2*sc : 0; if(q.off[0] || q.off[1]){ const a=Math.sin(q.hd), b=Math.cos(q.hd); q.x+=a*q.off[0]+b*q.off[1]; q.z+=b*q.off[0]-a*q.off[1]; q.off=[0,0]; pplOffPut(q); roomPut(q); }   // (their own place, not one beside somebody else's: on the sand nobody walks in step)
    const h={x:q.x,z:q.z,hd:q.hd,y:q.y,do:q.do||0}, fx=q.x+Math.sin(q.hd)*F, fz=q.z+Math.cos(q.hd)*F, sx=s+(out?8.5:-8.5)+5*(mh(q,47)-0.5), foot=MAP.BW_Z1+STAIR_N*STAIR_D+3, top=MAP.BW_Z1-15, ax=q.x+Math.sin(q.hd)*60, az=q.z+Math.cos(q.hd)*60;
    let d=null, bd=1e9; for(const D of W.doors||[]){ if(D.shut || D.busy && !(q.grp && D.co===q.grp)) continue; const u=Math.abs(D.x-s)+30*Math.random()-(q.grp && D.co===q.grp ? 400 : 0);   // (the same door as the rest of their company)
      if(u<bd && u<330 && walkFree(sx,top,D.x,12)){ bd=u; d=D; } } if(!d) return false;
    // (straight from the towel to the steps, or round by a point to one side)
    let via=null; const ok=(a,b,c,e)=>walkFree(a,b,c,e) && walkClear(q,a,b,c,e); if(ok(fx,fz,sx,foot)) via=[]; else for(let k=0;k<16 && !via;k++){ const vx=lerp(fx,sx,0.2+0.6*Math.random())+(Math.random()-0.5)*160, vz=lerp(foot,fz,0.15+0.7*Math.random()); if(!onPier(vx,vz) && ok(fx,fz,vx,vz) && ok(vx,vz,sx,foot)) via=[wkTo(vx,vz,false)]; } if(!via) return false;
    d.busy=true; d.co=q.grp||null; if(q.grp) sceneHeld(q); const sp0=q.sp, sp=13+6*Math.random(), rest={id:0,t0:0,t1:0,dl:0,ax:0,az:0,sp:0,free:0};
    const over=q=>{ d.busy=false; d.co=null; q.sp=sp0; Object.assign(q,{x:h.x,z:h.z,hd:h.hd,y:h.y,L:0,do:h.do}); q.pose=sat?7:0; roomPut(q); q.act=Object.assign({},rest,{t0:W.t,t1:W.t}); mindPut(q); walkDone(q); };
    if(out) walkStart(q, [{lock:sat,do(q){ if(!(q.sp>8)) q.sp=sp; if(!sat){ walkNext(q); return; } walkSet(q,22,W.t,0,ax,az,-1); q.wk.end=W.t+1.25; }}, {do(q){ q.do=0; walkStand(q,fx,fz,h.hd,sandY(fx,fz),0); walkSet(q,24,W.t,0,ax,az,-1); q.wk.end=W.t+0.4; }},
        ...via, ...wkSteps(s,false), wkTo(d.x,12,false,{do(q,s){ q.wk.door=d; walkLeg(q,s); }}), wkTo(d.x,-20,false,{lock:true,do(q,s){ q.wk.at=true; d.want=1; walkLeg(q,s); }}),
        {lock:true,do(q){ q.wk.at=false; over(q); q.away=true; q.pl=2; q.pose0=sat?7:0; townShade(q,false); }}], 'beach-home');
    else { q.away=false; q.pl=0; walkStart(q, [{lock:true,do(q){ if(!(q.sp>8)) q.sp=sp; q.wk.hid=true; q.away=true; q.wk.door=d; q.do=0; walkStand(q,d.x,-20,0,MAP.DECK_Y,0); q.wk.at=true; d.want=1; walkDwell(q,{n:0,ax:d.x,az:10,t:0.45}); }},
        wkTo(d.x,12,false,{lock:true,do(q,s){ q.wk.hid=false; q.away=false; townShade(q,true); walkLeg(q,s); }}), {do(q){ q.wk.at=false; q.wk.door=null; walkNext(q); }}, ...wkSteps(s,true), ...via.reverse(), wkTo(fx,fz,true), wkDo(0,ax,az,0.7),
        {lock:true,do(q){ if(!sat){ walkNext(q); return; } walkStand(q,h.x,h.z,h.hd,h.y,7); q.do=h.do; roomPut(q); walkSet(q,23,W.t,0,ax,az,-1); q.wk.end=W.t+1.25; }}, {lock:true,do(q){ over(q); }}], 'beach-come'); }
    q.wk.over=()=>{ d.busy=false; d.co=null; q.sp=sp0; }; return true; }
  // from the towel to the water's edge, a while in it, and back to the towel
  function walkWater(q){ const h={x:q.x,z:q.z,hd:q.hd,y:q.y,do:q.do||0}, s=q.sc||1, fx=q.x+Math.sin(q.hd)*8.2*s, fz=q.z+Math.cos(q.hd)*8.2*s, sz=shoreZ(q.x); if(sz-q.z>460 || Math.cos(q.hd)<0.5) return false;
    for(let k=0;k<5;k++){ const wx=q.x+(Math.random()-0.5)*160, wz=shoreZ(wx)+34+50*Math.random(); if(onPier(wx,wz) || !walkFree(fx,fz,wx,wz) || !walkClear(q,fx,fz,wx,wz)) continue; const ax=q.x+Math.sin(q.hd)*60, az=q.z+Math.cos(q.hd)*60, sp0=q.sp; if(!(q.sp>8)) q.sp=13+5*Math.random();
      walkStart(q, [{lock:true,do(q){ walkSet(q,22,W.t,0,ax,az,-1); q.wk.end=W.t+1.25; }}, {do(q){ q.do=0; walkStand(q,fx,fz,h.hd,sandY(fx,fz),0); walkSet(q,24,W.t,0,ax,az,-1); q.wk.end=W.t+0.4; }}, wkTo(wx,wz,true), wkDo(Math.random()<0.6?9:0,wx+(Math.random()-0.5)*20,wz+40,9+14*Math.random()), wkTo(fx,fz,true), wkDo(0,ax,az,0.7),
        {lock:true,do(q){ walkStand(q,h.x,h.z,h.hd,h.y,7); q.do=h.do; roomPut(q); walkSet(q,23,W.t,0,ax,az,-1); q.wk.end=W.t+1.25; }}, {lock:true,do(q){ q.sp=sp0; q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; mindPut(q); walkDone(q); }}], 'water'); return true; } return false; }
  // (on the sand: not over anybody's towel)
  function walkClear(q, x0,z0,x1,z1){ const l=Math.hypot(x1-x0,z1-z0)||1, ux=(x1-x0)/l, uz=(z1-z0)/l, L=attention.around((x0+x1)/2,(z0+z1)/2); for(const b of L.concat(W.blankets||[])){ if(b===q || !(b.pose===7||b.pose===6||b.pose===2||b.pose===undefined)) continue; const a=(b.x-x0)*ux+(b.z-z0)*uz; if(a<-6 || a>l+6) continue; const off=Math.abs((b.x-x0)*uz-(b.z-z0)*ux); if(off<(b.pose===undefined ? 18 : 13) && Math.hypot(b.x-q.x,b.z-q.z)>24) return false; } return true; }

  // ---------- SHOP DOORS that open ----------
  // One to a shop along the boards, in the bay of its window nearest the middle (the windows are painted in bays of 70 units:
  // c_build.js): a frame, the dark of the shop behind (lamplight, after dusk), a leaf that swings out over a doorstep level with the
  // boards. In the old years painted wood and brass with a glass in it; later on aluminium and plate glass. In the summer some
  // stand hooked open.
  function buildDoors(){ W.doors=[]; const Y=MAP.DECK_Y, old=!NOW(), frame=[], hole=[], step=[], leaf=[]; const own=bwRnd(0xD00+(+W.era||2027));
    for(const l of W.lots||[]){ if((W.shutAt||[]).some(s=>Math.abs(s[0]-(l.x0+l.x1)/2)<4)) continue; if(W.pawnAt && W.pawnAt.x0===l.x0) continue; const mid=(l.x0+l.x1)/2; let x=Math.round((mid-35)/70)*70+35; if(x-18<l.x0+4 || x+18>l.x1-4) x=mid;
      if((W.doorAt||[]).some(p=>Math.abs(p-x)<46) || W.yards && W.yards.some(D=>x>D[0]&&x<D[1]&&D[3]>-20)) continue;
      const u=own(), v=own(), c=old ? [0x3d5a46,0x7a3028,0x5a3a24,0x2c4a5a,0xa8843c][Math.floor(u*5)] : TODAY() ? [0x8a8e94,0x2a2c30,0x6a4a3a][Math.floor(u*3)] : [0xc8ccd2,0x9a7a4a,0x3a3a40][Math.floor(u*3)];
      if(/ARCADE$|^PINBALL$/.test(l.t) && !l.own){ own(); step.push({x, y:MAP.TOWN_Y, z:-7, s:l.x1-l.x0-10, sy:4.05, sz:14, c:0xa8a49c}); continue; }   // (an arcade has no door: its whole front stands open, g9h_arcade)
      const d={x, x0:l.x0, x1:l.x1, i:leaf.length, o:0, want:0, hook:!OFFS() && v<0.3 ? 1 : 0, side:own()<0.5?-1:1, busy:false}; d.o=d.want=d.hook; W.doors.push(d);
      frame.push({x, y:Y, z:-14, s:1, c}); hole.push({x, y:Y, z:-13.3, s:25, sy:47, sz:0.6, c:0x17131a}); step.push({x, y:MAP.TOWN_Y, z:-7, s:34, sy:4.05, sz:14, c:old?0xb8a88c:0xa8a49c}); leaf.push(Object.assign({s:1, c}, walkDoorAt(d))); }
    if(!leaf.length) return; const g=(L)=>bwMerge(L.map(q=>({g:new T.BoxGeometry(q[3],q[4],q[5]), m:bwM(q[0],q[1],q[2],1), c:q[6]}))), WHT=0xffffff, GL=old?0x56646e:0x6a8694, BR=old?0xd8a848:0xe8e8ec;
    batch(g([[-13.6,25,1.4,2.6,50,3.4,WHT],[13.6,25,1.4,2.6,50,3.4,WHT],[0,49.4,1.6,30.4,3.2,4,WHT]]), frame, {key:'shopdoorf'});
    batch(bwGeo('box'), hole, {key:'shopdoorh', ink:false, uniforms:HRS, fdecl:HRS_GLSL, frag:'{ float op=step(acwBay(vSW.x),acwHrs.y); diffuseColor.rgb=mix(diffuseColor.rgb*(1.0+0.9*smoothstep(36.0,80.0,vSW.y)), vec3(1.25,0.86,0.42)*(0.75+0.4*smoothstep(36.0,84.0,vSW.y))*mix(0.07,1.0,op), smoothstep(0.25,0.7,uNight)); }'});
    batch(bwGeo('box'), step, {key:'shopdoors'});
    // (the leaf, from its hinge: stiles, rails, a panel below in the old ones, the glass, a handle and the plate behind it)
    const L=old ? [[1.6,23,0,3,46,1.6,WHT],[22.4,23,0,3,46,1.6,WHT],[12,44.4,0,18,3.2,1.6,WHT],[12,17.4,0,18,3,1.6,WHT],[12,8.6,0,18,15.4,1,0xd8d8d8],[12,2,0,18,4,1.6,WHT],[12,31,0,18,24.4,0.5,GL],[22.2,20.5,1.2,1.5,6,1,BR],[22.2,20.5,-1.2,1.5,6,1,BR]]
      : [[1,23,0,2,46,1.6,WHT],[23,23,0,2,46,1.6,WHT],[12,45,0,20,2,1.6,WHT],[12,2.2,0,20,4.4,1.6,WHT],[12,24,0,20,40,0.5,GL],[12,20,1.3,20,1.5,1,BR],[12,20,-1.3,20,1.5,1,BR]];
    W.doorB=batch(g(L), leaf, {key:'shopdoorl', noCull:true, noChunk:true}); W.doorM=new T.Matrix4(); W.doorQ=new T.Quaternion(); W.doorE=new T.Euler(); for(const d of W.doors) walkDoorPut(d); }
  const walkDoorAt=d=>({x:d.x-d.side*12, y:MAP.DECK_Y+0.4, z:-11.6, ry:d.side>0 ? -d.o*1.72 : Math.PI+d.o*1.72});
  function walkDoorPut(d){ const B=W.doorB; if(!B) return; const p=walkDoorAt(d), M=W.doorM; M.compose(new T.Vector3(p.x,p.y,p.z), W.doorQ.setFromEuler(W.doorE.set(0,p.ry,0)), new T.Vector3(1,1,1)); const seen=new Set(); for(const m of [B.m,B.h,...(B.all||[])]) if(m && m.isInstancedMesh && !seen.has(m.instanceMatrix)){ seen.add(m.instanceMatrix); m.setMatrixAt(d.i,M); m.instanceMatrix.needsUpdate=true; } }

  // ---------- WHAT THOSE WHO STAND ARE ABOUT ----------
  // (called as the crowd is placed, when it is known who is with whom. Their own draw: nobody else moves)
  function walksCast(){ const keep=rnd, S=W.stats.doing={}, A=MAP, Y=A.DECK_Y, Q=Math.min(1,W.quality); rnd=bwRnd(0x3A11+(+W.era||2027)); const add=(r,k)=>{ r.do=k; S[k]=(S[k]||0)+1; };
    try{ const kid=r=>r.kind==='kid'||r.kind==='nkid', cold=OFFS();
      for(const r of PPL.rec) if(r.where==='rail' && r.z>A.BW_Z1-30){ const s=nearStair(r.x,STAIR_W+9); if(s!=null) r.x=s+(r.x<s?-1:1)*(STAIR_W+24+14*mh(r,46)); }   // (nobody leans on the air where the steps go down)
      for(const r of PPL.rec){ if(r.say || r.L>0.5 || r.do) continue; const v=rnd(), w=rnd();
        if(r.where==='rail' && r.pose===0 && !r.phone && !(r.grp && r.grp.m) && !kid(r)){ if(v<0.52){ r.z=A.BW_Z1-12.8; r.hd=(w-0.5)*0.16; add(r,2); } else if(v<0.6 && !cold) add(r,5); else if(v<0.66 && !TODAY()) add(r,6); else if(v<(FALL()?0.86:0.74) && !TODAY()){ add(r,7); r.hd=Math.PI*(0.8+0.4*w); } }
        else if(r.where==='rail' && r.pose===0 && !r.phone && kid(r) && !cold && v<0.4) add(r,5);
        else if(r.where==='surf' && r.pose===0 && v<0.45) add(r,9);
        else if(r.where==='bench' && !kid(r) && v<(FALL()?0.3:TODAY()?0.04:0.13)) add(r,3); }
      const put=(kind,x,z,hd,k,o)=>{ if(onPier(x,A.BW_Z1+5) && z>A.BW_Z1-40) return null; const r=person(kind,x,z,hd,Y,0,0,0,o); r.where='bw'; add(r,k); return r; };
      // sweepers, early and late and all day; somebody at a shop door calling the crowd in; those who dance where there is music
      for(let i=0,n=Math.round((TODAY()?3:7)*Q);i<n;i++) put('man', A.BW_X0+700+(A.BW_X1-A.BW_X0-1400)*(i+rnd())/n, 20+10*rnd(), Math.PI*(rnd()-0.5), 3, NOW()?{}:{c1:0xe8e4d8,c3:0xe8e4d8});
      const D=(W.lots||[]).filter(l=>!(W.shutAt||[]).some(s=>Math.abs(s[0]-(l.x0+l.x1)/2)<4)); if(!TODAY()) for(let i=0,n=Math.round((FALL()?3:9)*Q);i<n && D.length;i++){ const l=D[Math.floor((i+rnd())*D.length/n)%D.length]; if(l) put('man', (l.x0+l.x1)/2+(rnd()<0.5?-1:1)*Math.min(38,(l.x1-l.x0)/2-8), 12+4*rnd(), (rnd()-0.5)*0.5, 10, NOW()?{}:{c1:PICK([0xb8402c,0x2c3a6b,0xd8b060]),c3:0xe8dcb8}); }
      if(!cold && !NOW()) for(const x of [WK_DANCE[0],WK_DANCE[1]]) for(let i=0;i<Math.round(5*Q);i++) put(i%2?'man':'woman', x+(i-2)*19+3*rnd(), 60+14*(i%2)+4*rnd(), (i%2?Math.PI:0)+(rnd()-0.5)*0.5, Y32()?8:4);   // (by 1932 the Charleston was old hat)
      if(Y87() && !cold) for(const x of [WK_DANCE[2],WK_DANCE[3]]) for(let i=0;i<Math.round(5*Q);i++) put(i%2?'man':'woman', x+(i-2)*18+3*rnd(), 62+16*(i%2)+4*rnd(), (i%2?Math.PI:0)+(rnd()-0.5)*0.7, 8);
    } finally { rnd=keep; } }
  const WK_DANCE=[-900,2600,-520,3300];
  // ---- what is in their hands ----
  // A paper, a broom, a camera, a cone: one small mesh of each, for the few nearest the lens (up to 10 of each). Where the hands
  // are is in e_people.js, by the same numbers. Put away while they are busy with a bird.
  const WK_HAND={3:'broom',5:'cone',6:'cam',7:'paper'}, WK_N=10;
  function walkPropsBuild(){ const box=(x,y,z,w,h,d,c,rx,ry,rz)=>({g:new T.BoxGeometry(w,h,d), m:bwM(x,y,z,1,1,1,rx||0,ry||0,rz||0), c}), cyl=(x,y,z,a,b,h,c,rx)=>({g:new T.CylinderGeometry(a,b,h,8), m:bwM(x,y,z,1,1,1,rx||0,0,0), c}), far=n=>Array.from({length:n},()=>({x:0,y:-900,z:0,s:1,c:0xffffff})), old=!NOW();
    const G={ broom:bwMerge([cyl(0,0,0,0.42,0.42,34,0xb08850), box(0,-18.6,0,8,4.4,2.2,old?0xd8b868:0x3a6ab0), box(0,-15.9,0,5,1.4,1.8,0x5a3a24)]), cone:bwMerge([cyl(0,0,0,1.25,0.25,4.6,0xd8a458), {g:new T.SphereGeometry(1.55,8,6), m:bwM(0,3.1,0,1), c:0xf6ead0}]),
      cam:old ? bwMerge([box(0,0,0.4,5,4,2.6,0x241c1c), box(0,0,2.6,3,3,2.4,0x3a2a24), cyl(0,0,4.2,0.9,0.9,0.8,0xc8ccd0,Math.PI/2)]) : bwMerge([box(0,0,0.4,5.6,3.4,2,0x1c1c22), cyl(0,0,2.2,1.4,1.4,2.2,0x2c2c34,Math.PI/2), box(-1.6,2.2,0.4,1.8,1,1.4,0x3a3a44)]),
      paper:bwMerge([box(-5.6,0,0.4,11.4,15,0.16,0xece6d6,0,0.16), box(5.6,0,0.4,11.4,15,0.16,0xece6d6,0,-0.16), box(-5.6,5.6,0.56,9.6,2.2,0.1,0x2a2628,0,0.16), box(5.6,3.4,0.56,8.8,5,0.1,0x9a948a,0,-0.16), box(-5.6,-1.6,0.56,9.6,9,0.1,0xc4beb0,0,0.16)]) };
    WK.prop={}; for(const k in G) WK.prop[k]={B:batch(G[k], far(WK_N), {key:'hand'+k, noCull:true, noChunk:true}), n:0, M:new T.Matrix4()}; WK.m1=new T.Matrix4(); WK.near.length=0; WK.nT=0; }
  const _we=new T.Euler(0,0,0,'YXZ'), _wq=new T.Quaternion(), _wv=new T.Vector3(), _ws=new T.Vector3();
  const walkEats=q=>!!(q.wk && q.wk.eat==='cone' && !q.wk.held && q.act && q.act.wk && Math.floor(q.act.id+0.004)===29 && W.t-q.act.t0>0.7);   // (served at a counter: g_play.js)
  function walkProps(dt){ const K=WK; if(!K.prop) return; const e=camera.matrixWorld.elements, cx=e[12], cz=e[14];
    if((K.nT-=dt)<=0){ K.nT=0.4; K.near.length=0; const n={}; const L=[]; for(const q of attention.around(cx,cz)){ const k=q.pose===2 ? (q.do%16===3 && (q.where==='bench' || q.where==='stoop') ? 'paper' : null) : q.wk ? (walkEats(q) ? 'cone' : null) : q.pose===0 && !(q.L>0.5) ? WK_HAND[q.do] : null; if(k && !q.away) L.push([Math.hypot(q.x-cx,q.z-cz),q,k]); } L.sort((a,b)=>a[0]-b[0]); for(const [d,q,k] of L){ if(d>640) break; if((n[k]=(n[k]||0)+1)<=WK_N) K.near.push([q,k]); } }
    const used={}; for(const [q,k] of K.near){ const eat=walkEats(q); if(q.away || !eat && (q.act && q.act.id && W.t<actHome(q.act) || q.wk)) continue; const P=K.prop[k], i=used[k]=(used[k]||0), s=q.sc||1, t=W.t, h=q.ph; let x=0, y=0, z=0, rx=0, ry=0, rz=0, g=1; used[k]++;
      if(k==='paper'){ g=0.74; if(q.pose===2){ y=12.25; z=9.4; rx=-0.16; } else { y=29.6; z=9.6; rx=-0.3; } }
      else if(k==='cam'){ g=0.74; y=35.4; z=7.9; }
      else if(k==='broom'){ const a=Math.sin(t*2.7+h*20); y=21.2; z=8.6+1.4*a; rx=-0.16-0.12*a; rz=0.06; }
      else { const b=sm(0.55,0.8,Math.sin(t*0.9+h*30)); x=WK_RIGHT*lerp(3.6,1.4,b); y=lerp(27.4,33.0,b); z=lerp(8.6,6.3,b); rx=lerp(0.1,-0.5,b); }
      const hd=eat ? Math.atan2(q.act.ax-q.x,q.act.az-q.z) : q.hd, c=Math.cos(hd), n=Math.sin(hd); _wv.set(q.x+(x*c+z*n)*s, q.y+y*s, q.z+(-x*n+z*c)*s); K.m1.compose(_wv,_wq.setFromEuler(_we.set(rx,hd+ry,rz)),_ws.set(s*g,s*g,s*g)); walkPropPut(P,i,K.m1); }
    for(const k in K.prop){ const P=K.prop[k], n=used[k]||0; if(P.n===n) continue; for(let i=n;i<P.n;i++){ K.m1.makeTranslation(0,-900,0); walkPropPut(P,i,K.m1); } P.n=n; } }
  const WK_RIGHT=-1;
  function walkPropPut(P, i, M){ const seen=new Set(); for(const m of [P.B.m,P.B.h,...(P.B.all||[])]) if(m && m.isInstancedMesh && !seen.has(m.instanceMatrix)){ seen.add(m.instanceMatrix); m.setMatrixAt(i,M); m.instanceMatrix.needsUpdate=true; } }
  function buildWalks(){ buildDoors(); wdBuild(); walkPropsBuild(); playBuild(); WK.rec=null; WK.on.length=0; }
  const acWalks={ get status(){ const n={}; for(const q of WK.on) n[q.wk.what]=(n[q.wk.what]||0)+1; return {on:WK.on.length, now:n, did:WK.did, doors:(W.doors||[]).length, seats:WK.seat.length, doing:W.stats.doing}; } };
