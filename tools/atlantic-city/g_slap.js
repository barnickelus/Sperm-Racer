  // ---------- CARTOON CRASHES: what happens when the two of them do not land right ----------
  // Into a wall at speed: flat against it, spread out, a print of himself in it; then he slides down with a squeak, peels off,
  // and falls. Into the sand out of a stoop: beak first, feet in the air. Onto anything hard: flat, a bounce, another, and along
  // on his belly. A little too fast: head over heels. Onto the sea: a slap. Nobody is hurt, ever; a press of Flap cuts any of it
  // short. And off a person he bounces: a bird weighs a pound, and a person does not (the steward's wish, 2026-12-22).
  // B.slap is what is happening to a bird just now: {k, t, ...}; birdStep and companion hand him over to it (f_birds.js), and
  // birdSync asks slapPose how he is turned and squashed. What they say of it: EVT (g_events_lines.js), by g_events.js.
  const SLAP={ prints:[], stars:null, hints:0, near:[], nearT:0, coolT:0, walkT:0 };
  const slapOff=()=>!!(IN.room || IN.ph || GATE.ph || W.cover);
  function sfxSplat(k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; hit(o,t,0.16,0.2*k,240,'lowpass'); hit(o,t,0.05,0.12*k,2400,'bandpass'); note(o,'sine',190,t,0.16,0.2*k,{slide:62}); note(o,'triangle',520,t+0.015,0.07,0.05*k,{slide:180}); }
  function sfxBoing(k, up){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out, f=up ? 210 : 165; for(let i=0;i<5;i++) note(o,'triangle',f*(1+0.16*i),t+i*0.055,0.11,0.11*k*(1-0.15*i),{slide:f*(1.42+0.16*i)}); note(o,'sine',f*0.5,t,0.34,0.1*k,{slide:f*0.72,vib:true}); }
  function sfxSqueak(d, k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; for(let i=0;i<4;i++){ const a=t+i*d/4, f=1500-190*i+80*Math.random(); note(o,'sine',f,a,d/4*0.9,0.026*k,{slide:f*0.8,vib:true}); hit(o,a,d/4*0.8,0.018*k,f*1.6,'bandpass'); } }
  function sfxFall(d, k){ if(!sfxOK()) return; const t=actx.currentTime; note(W.au.out,'sine',1500,t,d,0.045*k,{slide:380,vib:true,att:0.04}); }
  function sfxSkid(d, k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; for(let i=0;i<6;i++) hit(o,t+i*d/6,d/5,0.07*k*(1-i/7),900-70*i,'bandpass'); }
  function sfxPop(k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; note(o,'sine',260,t,0.09,0.17*k,{slide:980}); hit(o,t,0.03,0.09*k,1800,'bandpass'); }
  function sfxBirdies(k){ if(!sfxOK()) return; const t=actx.currentTime+0.1, o=W.au.out; for(let i=0;i<5;i++){ const f=2300+500*Math.random(); note(o,'sine',f,t+i*0.17,0.07,0.022*k,{slide:f*1.35}); } }
  const slapVol=B=>B===me() ? 1 : clamp(1-Math.hypot(B.r.x-me().r.x,B.r.z-me().r.z)/500,0,1)*0.6;

  // ---- the pictures: a print in the wall, a flash at the blow, and what goes round his head ----
  function slapPrintTex(gull){ return tex('slap:'+(gull?'g':'v'), 256, 192, (g,w,h)=>{ g.clearRect(0,0,w,h); g.translate(w/2,h/2+6);
      // (cracks, then the shape: head up, the wings out, the feet, and what he wears on his head)
      g.strokeStyle='rgba(20,16,22,.62)'; g.lineCap='round'; let sd=gull?7:19; const rn=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      for(let i=0;i<15;i++){ const a=i/15*6.283+rn()*0.3; let x=Math.cos(a)*42, y=Math.sin(a)*34; g.lineWidth=2.6; g.beginPath(); g.moveTo(x,y); for(let k=0;k<3;k++){ x+=Math.cos(a+(rn()-0.5)*1.3)*(10+15*rn()); y+=Math.sin(a+(rn()-0.5)*1.3)*(8+11*rn()); g.lineTo(x,y); } g.stroke(); }
      g.fillStyle='rgba(28,22,30,.74)'; g.beginPath(); g.ellipse(0,8,21,31,0,0,6.283); g.fill(); g.beginPath(); g.ellipse(0,-32,17,18,0,0,6.283); g.fill();
      for(const s of [-1,1]){ g.beginPath(); g.moveTo(s*10,-14); g.quadraticCurveTo(s*50,-46,s*98,-30); for(let k=0;k<5;k++){ const u=k/5; g.quadraticCurveTo(s*(99-u*62),-13+u*20,s*(86-u*66),-12+u*28); } g.lineTo(s*10,14); g.closePath(); g.fill();
        g.lineWidth=5; g.strokeStyle='rgba(28,22,30,.74)'; g.beginPath(); g.moveTo(s*8,36); g.lineTo(s*13,52); for(const d of [-7,0,7]){ g.moveTo(s*13,52); g.lineTo(s*13+d,62); } g.stroke(); }
      g.beginPath(); if(gull){ g.moveTo(-15,-42); g.quadraticCurveTo(-8,-68,14,-60); g.quadraticCurveTo(24,-54,15,-40); } else { for(const d of [-9,0,9]){ g.moveTo(d-5,-44); g.lineTo(d*1.7,-66); g.lineTo(d+5,-44); } } g.fill();
      g.fillStyle='rgba(28,22,30,.6)'; g.beginPath(); g.moveTo(-10,24); g.lineTo(0,44); g.lineTo(10,24); g.fill(); }, {clamp:true}); }
  function slapPrint(x, y, z, nx, nz, gull){ const L=SLAP.prints; let p=L.length<3 ? null : L.sort((a,b)=>a.t-b.t)[0];
    if(!p || p.m.parent!==W.root){ if(p) L.splice(L.indexOf(p),1); const m=new T.Mesh(new T.PlaneGeometry(1,1), new T.MeshBasicMaterial({transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4, polygonOffsetUnits:-4, side:T.DoubleSide})); m.renderOrder=3; add(m); p={m, t:0}; L.push(p); }
    p.m.material.map=slapPrintTex(gull); p.m.material.needsUpdate=true; p.t=W.t; p.m.position.set(x+nx*2.6, y, z+nz*2.6); p.m.rotation.y=Math.atan2(nx,nz); p.m.scale.set(46,34.5,1); p.m.material.opacity=1; p.m.visible=true; }
  function slapFlash(x, y, z, s){ let f=SLAP.flash; if(!f || f.parent!==W.root){ const t=tex('slapflash',128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); g.translate(64,64); const star=(R,r,n,c)=>{ g.beginPath(); for(let i=0;i<n*2;i++){ const a=i/n*Math.PI, q=i%2 ? r : R*(i%4 ? 0.8 : 1); g.lineTo(Math.cos(a)*q, Math.sin(a)*q); } g.closePath(); g.fillStyle=c; g.fill(); };
        star(62,30,9,'#141016'); star(56,27,9,'#f0c040'); star(38,17,9,'#fff8e0'); }, {clamp:true}); f=SLAP.flash=new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthTest:false, depthWrite:false, fog:false})); f.renderOrder=17; add(f); }
    f.position.set(x,y,z); f.userData.t=W.t; f.userData.s=s*0.8; f.visible=true; }
  function slapStars(){ let S=SLAP.stars; if(S && S[0].g.parent===W.root) return S; const t=tex('slapstar',64,64,(g)=>{ g.clearRect(0,0,64,64); g.translate(32,33); const p=(R,c)=>{ g.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-Math.PI/2, q=i%2 ? R*0.44 : R; g.lineTo(Math.cos(a)*q,Math.sin(a)*q); } g.closePath(); g.fillStyle=c; g.fill(); }; g.lineJoin='round'; p(30,'#141016'); p(23,'#f0c040'); }, {clamp:true});
    return SLAP.stars=W.birds.map(B=>{ const g=new T.Group(); for(let i=0;i<3;i++){ const s=new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthWrite:false, fog:false})); s.scale.set(4.2,4.2,1); g.add(s); }
      const it=B.gull ? [{g:new T.BoxGeometry(1.1,4.6,1.1), m:bwM(0,0,0,1,1,1,0.3,0,0.5), c:0xf2c446}] : [{g:new T.CylinderGeometry(1.9,1.9,0.5,14), m:bwM(0,0,0,1,1,1,Math.PI/2,0,0), c:0xdfe3e8}]; g.add(solid(bwMerge(it),0xffffff,{key:'find',inkW:0.8})); g.visible=false; add(g); return {B, g}; }); }

  // ---- how he is turned and squashed: local, about the middle of him (birdSync) ----
  const _sv=new T.Vector3(), SLAP_C=7.5;
  function slapPose(B, o){ const S=B.slap; if(!S) return; o.position.y+=SLAP_C; if(S.px) o.rotateX(S.px); if(S.rl) o.rotateZ(S.rl); if(S.ry) o.rotateY(S.ry); o.scale.set(o.scale.x*S.sx, o.scale.y*S.sy, o.scale.z*S.sz); _sv.set(0,SLAP_C,0).applyQuaternion(o.quaternion); o.position.sub(_sv); }
  function slapStart(B, k, o){ B.landing=false; B.liftT=0; B.beatsQ=0; B.fall=0; B.fv=0; B.v=0; B.vy=0; B.look=null; B.slap=Object.assign({k, t:0, px:0, rl:0, ry:0, sx:1, sy:1, sz:1, ph:0, hd:B.r.head, side:Math.random()<0.5?-1:1}, o||{}); B.r.spinT=0.5; if(B===me()) W.camFocus=null; }
  const slapAir=(B, on, open)=>{ const r=B.r; r.air=on; r._flyOwn=on; r.flyLaunch='flap'; r.glide=open?1:0; r.stoop=0; r.spd=on?40:0; r._bank=0; r.vy=0; };
  function slapEnd(B, dz){ B.slap=null; B.dz=dz||0; B.r.spinT=0; B.noSlapT=W.t+1.1; }
  // on his feet again, wherever he has come to
  function slapStand(B, dz){ const r=B.r, g=groundAt(r.x,r.z), k=groundKind(r.x,r.z); slapEnd(B, dz); B.vy=0; B.v=0; land(B, g, k); if(B.mode==='water' && !B.gull) B.groundT=0; if(dz>0.5) sfxBirdies(slapVol(B)); }
  function slapFly(B, hd, v, vy){ const r=B.r; slapEnd(B, 0); B.mode='air'; r.head=hd; B.v=v; B.vy=vy; B.airT=0.4; B.noLandT=0.5; flap(B,1); }

  // the top of the awning over (x,z), or -1e9: cloth on a frame, with some spring in it
  function slapAwning(x, z){ for(const a of W.awns||[]) if(x>a.x0 && x<a.x1){ const o=(z-a.z)*a.f; if(o>-6 && o<a.d) return a.y-Math.max(0,o)*a.k; } return -1e9; }
  // ---- INTO A WALL (f_birds: at more than a walk's pace) ----
  function slapWall(B, nx, nz, hgt){ if(slapOff() || W.t<(B.noSlapT||0) || B.v<118) return false; const r=B.r, feet=r.y-HOVER_H, sx=Math.sin(r.head), cz=Math.cos(r.head), blk=(x,z)=>groundAt(x,z)>feet+16;
    let lo=0, hi=Math.max(2, Math.hypot(nx-r.x, nz-r.z)); for(let i=0;i<7;i++){ const m=(lo+hi)/2; if(blk(r.x+sx*m, r.z+cz*m)) hi=m; else lo=m; } const hx=r.x+sx*lo, hz=r.z+cz*lo;
    // which way the wall faces: along x or along z (the town is square to the shore), whichever way alone is open
    const ax=blk(hx+Math.sign(sx||1)*3, hz), az=blk(hx, hz+Math.sign(cz||1)*3); let ex, ez; if(ax && !az){ ex=-Math.sign(sx||1); ez=0; } else if(az && !ax){ ex=0; ez=-Math.sign(cz||1); } else if(Math.abs(sx)>Math.abs(cz)){ ex=-Math.sign(sx); ez=0; } else { ex=0; ez=-Math.sign(cz); }
    const tx=-ez, tz=ex, wide=blk(hx-ex*4+tx*13, hz-ez*4+tz*13) && blk(hx-ex*4-tx*13, hz-ez*4-tz*13), top=groundAt(hx-ex*4, hz-ez*4), low=top-feet<26;
    slapStart(B, 'wall', {n:[ex,ez], wide:wide && !low, x:hx+ex*6.4, z:hz+ez*6.4, y:Math.min(r.y, top-10), v:B.v}); { const a=slapAwning(B.slap.x, B.slap.z); if(B.slap.y<a+12 && B.slap.y>a-24) B.slap.y=a+13; } r.x=B.slap.x; r.z=B.slap.z; r.y=B.slap.y; r.head=Math.atan2(-ex,-ez); B.mode='air';
    sfxSplat(slapVol(B)); burst(hx+ex*4, r.y+8, hz+ez*4, B.gull?0xf6f2ea:0x2c3a6b, 16, 60, 0.7, 4); if(wide && !low) slapPrint(hx, r.y+8, hz, ex, ez, B.gull); slapFlash(hx+ex*9, r.y+9, hz+ez*9, 46); if(B===me()) W.cam.jolt=1;
    slapSeen(B, 1.0); birdEvent('wall', {who:B, delay:B.slap.wide?1.7:1.1}); return true; }
  // ---- DOWN TOO HARD: true if it was, and is being seen to (else he lands as he always did) ----
  function slapGround(B, g, kind, I){ if(slapOff() || B.landing || W.t<(B.noSlapT||0)) return false; const vy=B.vy, dive=B.r.stoop===1 || (I && I.dive); if(vy>-95 || kind==='rail' || kind==='lamp') return false;
    const r=B.r, hard=vy<-200 || dive && vy<-150; r.y=g+HOVER_H; B.g=g; B.gk=kind; const own=B===me();
    if(kind==='sea'){ slapStart(B,'flop',{v:B.v}); B.mode='water'; sfxSplat(slapVol(B)); burst(r.x,2,r.z,0xeaf6ff,26,70,0.8,6); if(own) sfxSplash(); slapFlash(r.x,8,r.z,34); birdEvent('flop',{who:B, delay:1.0}); return true; }
    B.mode='ground';
    if(hard && kind==='sand'){ slapStart(B,'plant',{v:B.v}); sfxSplat(slapVol(B)*0.8); burst(r.x,g+3,r.z,0xe8d4a8,24,62,0.8,6); birdEvent('plant',{who:B, delay:2.2}); slapSeen(B, 1.2); if(own) W.cam.jolt=1; return true; }
    if(hard){ slapStart(B,'crash',{v:Math.min(B.v,260)}); sfxSplat(slapVol(B)); burst(r.x,g+4,r.z,B.gull?0xf6f2ea:0x2c3a6b,18,58,0.7,4); slapFlash(r.x,g+10,r.z,40); birdEvent('crash',{who:B, delay:1.9}); slapSeen(B, 1.2); if(own) W.cam.jolt=1; return true; }
    slapStart(B,'roll',{v:clamp(B.v,70,190)}); sfxSkid(0.4,0.6*slapVol(B)); burst(r.x,g+3,r.z,kind==='sand'?0xe8d4a8:0xe8dcc0,9,34,0.45,4); birdEvent('roll',{who:B, delay:1.0});
    if(own && SLAP.hints<2){ SLAP.hints++; mindLater(0.9, ()=>hint(isTouch ? 'Too fast! Press Land, and he comes down softly' : 'Too fast! Press E to come down softly')); } return true; }

  // ---- each frame of it ----
  // along the ground, as long as it is level and open
  function slapSlide(B, d){ const r=B.r, x=r.x+Math.sin(B.slap.hd)*d, z=r.z+Math.cos(B.slap.hd)*d, g=groundAt(x,z); if(Math.abs(g-B.g)>7){ B.slap.v=0; return; } r.x=x; r.z=z; B.g=g; B.gk=groundKind(x,z); }
  function slapStep(B, I, dt){ const S=B.slap, r=B.r; S.t+=dt; const t=S.t, cut=I && I.flapPress && t>0.45; r.spinT=0.5; r.surfY=groundAt(r.x,r.z);
    if(S.k==='wall'){ const [ex,ez]=S.n, H=Math.atan2(-ex,-ez), aw=slapAwning(r.x,r.z), over=!S.aw && r.y>aw, floor=Math.max(over ? aw : -1e9, groundAt(r.x+ex*5,r.z+ez*5))+HOVER_H; S.hd=Math.atan2(ex,ez);
      if(cut){ r.x+=ex*8; r.z+=ez*8; return slapFly(B, wrapA(S.hd+S.side*0.5), 95, 70); }
      const stick=S.wide ? 0.62 : 0.3, slide=S.wide ? 0.95 : 0.3; slapAir(B, true, true); B.mode='air'; r.head=H;
      if(t<stick){ const w=Math.exp(-t*9)*Math.sin(t*46); S.px=-Math.PI/2; S.sx=1.16+0.1*w; S.sy=0.34-0.08*w; S.sz=1.12+0.1*w; S.ry=0; return; }
      if(t<stick+slide && r.y>floor+3){ if(!S.sq){ S.sq=1; if(S.wide) sfxSqueak(slide, slapVol(B)); } const u=(t-stick)/slide; r.y=Math.max(floor, r.y-(8+70*u*u)*dt*1.4); S.px=-Math.PI/2; S.ry=S.side*0.55*u*u; S.sy=0.34+0.2*u; S.sx=1.16; S.sz=1.12+0.12*u; return; }
      if(!S.f){ S.f=t; S.vy=10; const h=r.y-floor; if(h>40) sfxFall(clamp(Math.sqrt(h/150),0.3,1.1), slapVol(B)); } const f=t-S.f; S.vy-=330*dt; r.y+=S.vy*dt; const mv=(S.aw ? 78 : 26)*dt, bx=r.x+ex*mv, bz=r.z+ez*mv; if(groundAt(bx,bz)<r.y+10){ r.x=bx; r.z=bz; } slapAir(B, true, false);
      if(over && !S.aw && r.y<=aw+HOVER_H){ S.aw=1; S.f=t; S.vy=128; r.y=aw+HOVER_H; S.sy=0.4; S.sx=S.sz=1.25; sfxBoing(0.9*slapVol(B), true); burst(r.x,r.y,r.z,0xfff4dc,8,30,0.4,3); return; }   // (onto the awning, and off it)
      S.px=-Math.PI/2-f*(S.aw ? 7.4 : 4.2); S.sx+=(1-S.sx)*Math.min(1,8*dt); S.sy+=(1-S.sy)*Math.min(1,8*dt); S.sz+=(1-S.sz)*Math.min(1,8*dt); S.ry=0;
      const g2=groundAt(r.x,r.z)+HOVER_H, h2=r.y-g2; if(f>0.75 && h2>70) return slapFly(B, wrapA(S.hd+S.side*0.4), 90, 40);   // (high up, he comes to himself on the way down)
      if(r.y<=g2){ r.y=g2; B.g=g2-HOVER_H; B.gk=groundKind(r.x,r.z); if(B.gk==='sea'){ burst(r.x,2,r.z,0xeaf6ff,18,56,0.7,5); return slapStand(B,1.2); } sfxSplat(0.6*slapVol(B)); burst(r.x,r.y,r.z,0xe8dcc0,8,30,0.4,4); S.k='flat'; S.t=0; S.px=0; } return; }
    if(S.k==='flat'){ slapAir(B, true, true); B.mode='ground'; r.y=B.g+HOVER_H-1; const w=Math.exp(-t*7)*Math.sin(t*34); S.px=0; S.rl=0; S.ry=0; S.sx=1.22; S.sy=0.42-0.12*w; S.sz=1.14; if(t>0.62 || cut) slapStand(B, 1.7); return; }
    if(S.k==='plant'){ // in the sand to the shoulders; the feet go; and out with a pop
      if(t<1.5 && !cut){ slapAir(B, false, false); B.mode='ground'; r.y=B.g+HOVER_H+3.5-2*sm(0,0.08,t); const w=Math.exp(-t*8)*Math.sin(t*40), tug=t>0.85 ? Math.abs(Math.sin((t-0.85)*11)) : 0; S.px=Math.PI/2+0.12+0.1*w; S.rl=0.2*Math.sin(t*(t>0.85?26:9)); S.sz=1+0.16*tug; S.sx=S.sy=1-0.07*tug; r.spd=30; return; }
      if(!S.pop){ S.pop=t; sfxPop(slapVol(B)); burst(r.x,B.g+4,r.z,0xe8d4a8,16,50,0.6,5); } const u=(t-S.pop)/0.5; slapAir(B, true, false); r.y=B.g+HOVER_H+Math.sin(Math.min(1,u)*Math.PI)*22; S.px=(Math.PI/2+0.12)*(1-u)-u*0.01+(-Math.PI*2)*0; S.rl=0; S.sx=S.sy=S.sz=1; if(u>=1) slapStand(B, 1.6); return; }
    if(S.k==='crash'){ // flat; a bounce; a smaller one; and along on his belly
      if(cut) return slapStand(B, 0.6); slapAir(B, true, true); B.mode='ground'; const b1=0.14, b2=b1+0.46, b3=b2+0.3, b4=b3+0.55, V=S.v*0.4;
      if(t<b1){ r.y=B.g+HOVER_H-1; S.sx=1.3; S.sz=1.25; S.sy=0.3; S.px=0; }
      else if(t<b2){ const u=(t-b1)/(b2-b1); if(!S.b1){ S.b1=1; sfxBoing(0.55*slapVol(B)); } slapSlide(B, V*dt); r.y=B.g+HOVER_H+Math.sin(u*Math.PI)*27; S.px=u*Math.PI*2; S.sx=S.sz=0.94; S.sy=1.1; }
      else if(t<b3){ const u=(t-b2)/(b3-b2); if(!S.b2){ S.b2=1; S.px=0; sfxSplat(0.55*slapVol(B)); burst(r.x,B.g+4,r.z,B.gull?0xf6f2ea:0x2c3a6b,7,34,0.5,3); } slapSlide(B, V*0.7*dt); r.y=B.g+HOVER_H+Math.sin(u*Math.PI)*9; S.px=0.25*Math.sin(u*Math.PI); S.rl=0.35*S.side*u; S.sx=S.sz=S.sy=1; }
      else if(t<b4 && S.v>0){ const u=(t-b3)/(b4-b3); if(!S.b3){ S.b3=1; sfxSkid(0.5,slapVol(B)); } slapSlide(B, V*0.7*(1-u)*dt); r.y=B.g+HOVER_H-1; S.px=0.12; S.rl=0.35*S.side*(1-u); S.ry=S.side*u*0.9; S.sx=1.16; S.sy=0.55; S.sz=1.16; if(Math.random()<dt*22) burst(r.x,B.g+3,r.z,0xe8dcc0,2,24,0.4,3); }
      else { S.end=S.end||t; const u=t-S.end; r.y=B.g+HOVER_H-1; S.px=0.06; S.rl=0; S.sx=1.16; S.sy=0.5+0.03*Math.sin(u*9); S.sz=1.12; if(u>0.45) slapStand(B, 1.9); } return; }
    if(S.k==='roll'){ if(cut) return slapStand(B, 0); slapAir(B, t<0.62, false); B.mode='ground'; const u=Math.min(1,t/0.62); slapSlide(B, S.v*0.5*(1-u*0.7)*dt); r.y=B.g+HOVER_H+Math.sin(u*Math.PI)*7; S.px=u*Math.PI*2; S.sx=S.sz=1-0.08*Math.sin(u*Math.PI); S.sy=1-0.12*Math.sin(u*Math.PI); if(u>=1){ S.px=0; r.head=S.hd; slapStand(B, 0.5); } return; }
    if(S.k==='flop'){ slapAir(B, true, true); B.mode='water'; B.g=0; r.y=HOVER_H-3+surfY(r.x,r.z)*0.8; const w=Math.exp(-t*6)*Math.sin(t*30); S.sx=1.26; S.sy=0.4-0.1*w; S.sz=1.18; if(t>0.8 || cut) slapStand(B, 1.2); return; }
    if(S.k==='spin'){ // off a person: once round, and flying on (no harm done)
      const u=Math.min(1,t/0.5); slapAir(B, true, false); B.mode='air'; S.ry=S.side*u*Math.PI*2; S.rl=0.5*S.side*Math.sin(u*Math.PI); S.sx=1+0.2*Math.exp(-t*9)*Math.cos(t*36); S.sy=1-0.25*Math.exp(-t*9)*Math.cos(t*36); S.sz=S.sx; S.vy-=150*dt; const nx=r.x+Math.sin(S.hd)*S.v*dt, nz=r.z+Math.cos(S.hd)*S.v*dt, ny=r.y+S.vy*dt, g=groundAt(nx,nz)+HOVER_H; if(g<r.y+14){ r.x=nx; r.z=nz; } r.y=Math.max(g+3, ny); if(u>=1 || cut) slapFly(B, S.hd, Math.max(85,S.v), Math.max(24,S.vy)); return; }
    slapEnd(B,0); }

  // ---- each frame, for all of it: prints fade, stars go round, the camera's jolt ----
  function slapTick(dt){ for(const p of SLAP.prints){ if(!p.m.visible) continue; const a=W.t-p.t; p.m.material.opacity=a<7.5 ? 1 : clamp(1-(a-7.5)/2.5,0,1); if(a>10) p.m.visible=false; }
    const f=SLAP.flash; if(f && f.visible){ const a=(W.t-f.userData.t)/0.15; f.visible=a<1; const s=f.userData.s*(0.55+0.6*Math.min(1,a*2.2)); f.scale.set(s,s,1); f.material.rotation=0.3*a; }
    let any=false; for(const B of W.birds) if(B.dz>0){ any=true; B.dz-=dt; B.r.spinT=B.slap || B.dz>0.25 ? 0.5 : 0; if(B.mode==='air' && !B.slap) B.dz=Math.min(B.dz,0.5); }
    if(any || SLAP.stars) for(const S of slapStars()){ const B=S.B, on=B.dz>0 && !B.slap; S.g.visible=on; if(!on) continue; const r=B.r, a0=W.t*5.2, k=clamp(B.dz*3,0,1); S.g.position.set(r.x, r.y+20, r.z); S.g.children.forEach((c,i)=>{ const a=a0+i*Math.PI/2; c.position.set(Math.cos(a)*8.5*k, 1.3*Math.sin(a*2), Math.sin(a)*8.5*k); if(i===3){ c.rotation.y=W.t*4; } }); }
    bumpTick(dt); }

  // ---- somebody saw it ----
  let SAWIT_P=null, BONK_P=null; const linesP=o=>{ const q={}; for(const k in o) q[k]=mindPrep(o[k]); return q; };
  function slapNear(r, R){ const L=[]; for(const q of attention.around(r.x,r.z)){ if(!mindCan(q) || q.pose===4 || Math.abs(q.x-r.x)>(q.L||0)+R || Math.abs(q.z-r.z)>(q.L||0)+R) continue; pplPos(q,_slq); const d=Math.hypot(_slq.x-r.x,_slq.z-r.z); if(d<R && Math.abs(_slq.y+20-r.y)<190) L.push([q,d]); } return L.sort((a,b)=>a[1]-b[1]); }
  const _slq={};
  function slapSeen(B, delay){ if(!SAWIT_P) SAWIT_P=linesP(SAWIT); const L=slapNear(B.r, 210); if(!L.length) return; const [q]=L[Math.floor(Math.random()*Math.min(3,L.length))], mi=mindOf(q), act=mi.kid ? 'clap' : {1:'scold',2:'stare',3:'film',4:'stare',5:'none',6:'jump',7:'clap',8:'clap',9:'shrug'}[mi.e];
    if(Math.random()<0.75) mindLater(delay||0.8, ()=>{ if(acSpeech.busy) return; mindReact(q,'w',{act:mindFits(q,act) ? act : 'none', peer:true, pool:mi.kid ? SAWIT_P.k : Math.random()<0.4 ? SAWIT_P[0] : SAWIT_P[mi.e], sure:1}); });
    for(const [p] of L.slice(0,5)) if(p!==q && Math.random()<0.6){ const a=Math.random()<0.6 ? 'clap' : 'jump'; if(mindFits(p,a) && mindFree(p)) mindLater(0.25+Math.random()*0.5, ()=>mindAct(p,a,B.r.x,B.r.z)); } }

  // ---------- OFF A PERSON ----------
  // Looked for eight times a second among those near; the touch itself, every frame. In the air he glances off and spins; off the
  // top of a head he goes up like a ball; on foot he bumps a shin and hops back. The person reels, says something, may drop their
  // lunch; whoever is beside them laughs.
  function bumpTick(dt){ const B=me(), r=B.r; if(slapOff() || !PPL.rec.length){ SLAP.near.length=0; return; } SLAP.nearT-=dt;
    if(SLAP.nearT<=0){ SLAP.nearT=0.12; const L=SLAP.near=[], R=70+B.v*0.2; if(r.y-groundAt(r.x,r.z)<90) for(const q of attention.around(r.x,r.z)){ if(q.away || q.pl || !q.gA || q.pose===4 || q.pose===6 || q.where==='chair' || q.where==='stand' || q.where==='guard') continue; if(Math.abs(q.x-r.x)>(q.L||0)+R+40 || Math.abs(q.z-r.z)>(q.L||0)+R+40) continue; pplPos(q,_slq); if(Math.hypot(_slq.x-r.x,_slq.z-r.z)<R) L.push(q); } }
    if(B.slap || W.t<SLAP.coolT) return; const air=B.mode==='air'; if(!air && (B.mode!=='ground' || Math.abs(B.v)<12 || W.t<SLAP.walkT)) return;
    for(const q of SLAP.near){ if(q.bonkT && W.t-q.bonkT<5) continue; pplPos(q,_slq); const dx=r.x-_slq.x, dz=r.z-_slq.z, d=Math.hypot(dx,dz), sc=q.sc||1, h=r.y-HOVER_H-_slq.y+(q.pose===2||q.pose===7?10:0), tall=41*sc;
      if(d>9.2*sc+1.5 || h>tall+3 || h<-6) continue; const sn=Math.sin(r.head), cs=Math.cos(r.head); if(-(dx*sn+dz*cs)<0.2*d && h<tall-7) continue;   // (only if he was heading into them)
      q.bonkT=W.t; bumpDo(B, q, d>0.1 ? dx/d : -sn, d>0.1 ? dz/d : -cs, air && h>tall-9 ? 'top' : air ? 'air' : 'foot'); break; } }
  function bumpDo(B, q, nx, nz, how){ const r=B.r, fast=B.v>200;
    if(how==='foot'){ SLAP.walkT=W.t+3.5; SLAP.coolT=W.t+0.8; B.v=0; const x=r.x+nx*9, z=r.z+nz*9; if(Math.abs(groundAt(x,z)-B.g)<3){ r.x=x; r.z=z; } B.fall=Math.max(B.fall||0,7); B.fv=0; r.head=wrapA(r.head+(Math.random()<0.5?-1:1)*0.7); sfxBoing(0.4); burst(r.x,r.y+8,r.z,B.gull?0xf6f2ea:0x2c3a6b,4,24,0.4,3); }
    else { SLAP.coolT=W.t+1.6; const away=Math.atan2(nx,nz), hd=how==='top' ? wrapA(r.head+(Math.random()-0.5)*0.8) : wrapA(away+(Math.random()-0.5)*0.7), v=how==='top' ? clamp(B.v*0.8,80,190) : clamp(B.v*0.62,75,190);
      const vy=how==='top' ? 150 : 74; slapStart(B,'spin',{hd, v, vy}); B.mode='air'; r.x+=nx*4; r.z+=nz*4; sfxBoing(how==='top'?1:0.8, how==='top'); burst(r.x-nx*3,r.y+6,r.z-nz*3,B.gull?0xf6f2ea:0x2c3a6b,10,44,0.55,4); slapFlash(r.x-nx*4,r.y+8,r.z-nz*4,26); }
    bumpFelt(B, q, how, fast); birdEvent(how==='top'?'boing':'boop',{who:B, delay:2.3, force:1}); }
  function bumpFelt(B, q, how, fast){ if(!BONK_P) BONK_P=linesP(BONK); const mi=mindOf(q), kid=mi.kid, r=B.r, stuck=q.pose===2 || q.pose===7; acSpeech.stop(); birdsReset(4);
    if(!stuck) mindAct(q, 'reel', r.x, r.z); mi.busy=W.t+6; mi.mem[B.gull?'G':'V']++; folkMark(q, B, FK.SEEN); newsBird('pl', B, q);
    mindLater(0.22, ()=>{ const c=mindCtx(q, mi, 'n', {}, B), s=mindLine(kid ? BONK_P.k : Math.random()<0.3 ? BONK_P[0] : BONK_P[mi.e], c) || mindLine(BONK_P[0], c); if(s){ const ref=q, rp={}; sayAt(()=>{ pplPos(ref,rp); return [rp.x, rp.y+52*ref.sc, rp.z]; }, s, 2.9, 'ppl', 'm'+mi.id, ref, {act:'jump',intensity:1.35}); } });
    const then=kid ? 'clap' : {1:'scold',2:'stare',3:'back',4:'stare',5:'none',6:'back',7:'clap',8:'chase',9:'shrug'}[mi.e]; if(!stuck) mindLater(1.6, ()=>{ if(then!=='none' && mindFits(q,then) && !q.away) mindAct(q, then, B.r.x, B.r.z); });
    if((fast || Math.random()<0.34) && !kid){ const F=mindFoods(); if(F.length) mindLater(0.15, ()=>mindDrop(q, F[Math.floor(Math.random()*F.length)], 'drop')); }
    let n=0; for(const [p] of slapNear({x:r.x,y:r.y,z:r.z}, 85)){ if(p===q || n>=2 || !mindFits(p,'clap') || !mindFree(p)) continue; n++; mindLater(0.5+n*0.3, ()=>mindAct(p,'clap',B.r.x,B.r.z)); } }
