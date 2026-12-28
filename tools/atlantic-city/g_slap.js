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
  // THE MARK is his own outline, taken from the bird himself as he hangs there (head up, wings open; 256 to 40 units), pressed a little
  // way into the wall: one even shade, a fine drawn line round it, dark under its upper edge and light along its lower, a few short cracks.
  const SLAP_OUT={ g:'127,70 130,71 133,75 137,83 138,90 143,93 148,99 154,110 156,119 156,130 152,147 154,150 170,153 194,160 199,160 211,167 215,170 220,176 222,181 220,182 218,180 218,183 216,184 212,180 212,183 210,184 207,179 205,181 203,179 194,167 192,169 187,169 178,173 174,173 168,176 165,176 161,174 157,175 153,184 152,187 148,189 147,193 146,196 142,202 143,204 141,208 148,212 151,215 151,217 147,220 149,223 149,227 147,228 142,227 143,232 142,235 140,236 136,235 133,231 132,237 129,240 125,237 123,231 121,235 116,236 114,233 115,228 112,229 108,228 107,224 109,221 106,219 105,217 106,214 108,212 115,209 113,205 114,201 110,197 109,193 105,185 105,176 108,169 113,160 111,160 108,162 101,173 99,175 95,174 91,176 88,176 82,173 78,173 68,169 63,169 62,167 51,180 48,180 46,183 44,183 43,181 40,185 38,184 38,180 36,183 34,182 34,180 36,174 41,169 57,160 62,160 86,153 106,150 102,139 100,130 100,125 104,108 109,99 113,94 102,94 101,93 103,91 117,90 121,77 124,72',
    v:'128,67 132,69 136,75 139,83 141,93 148,100 152,107 155,115 156,121 155,132 154,137 150,149 199,148 201,147 201,145 203,144 214,143 223,144 230,146 235,148 235,150 233,151 220,150 226,153 230,156 236,164 235,165 233,165 226,160 219,158 224,164 229,175 228,176 227,176 218,167 212,163 216,174 216,176 215,176 211,174 200,158 190,165 186,167 181,171 178,172 169,171 164,173 161,172 149,162 151,171 151,185 147,194 146,198 141,204 150,206 155,209 156,212 156,213 154,215 149,216 155,222 155,226 154,227 150,228 143,225 146,233 145,237 143,239 139,238 133,230 132,232 130,240 126,243 122,239 121,229 115,236 110,237 108,236 107,232 112,223 103,226 99,224 100,219 106,214 101,212 99,210 99,208 102,205 104,204 114,203 110,198 109,194 105,187 103,174 97,179 91,189 90,190 88,188 88,184 91,173 87,173 87,171 79,172 76,172 69,166 65,165 55,158 42,175 40,174 40,172 43,163 32,174 30,172 32,167 38,158 34,159 30,164 29,164 28,162 31,156 35,152 39,150 33,151 31,150 31,148 35,144 39,143 44,143 54,144 55,145 55,147 56,148 100,149 102,138 100,127 102,115 107,103 113,95 109,95 108,94 108,92 111,90 116,88 118,81 121,74 125,69' };
  function slapPrintTex(gull){ return tex('slap2:'+(gull?'g':'v'), 512, 512, (g,w,h)=>{ g.clearRect(0,0,w,h); g.save(); g.scale(2,2); g.lineJoin=g.lineCap='round';
      const P=SLAP_OUT[gull?'g':'v'].split(' ').map(q=>q.split(',').map(Number)), n=P.length, path=()=>{ g.beginPath(); for(let i=0;i<=n;i++){ const q=P[i%n], e=P[(i+1)%n], mx=(q[0]+e[0])/2, my=(q[1]+e[1])/2; if(!i) g.moveTo(mx,my); else g.quadraticCurveTo(q[0],q[1],mx,my); } g.closePath(); };
      let sd=gull?7:19; const rn=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
      // (the cracks: from the edge outward, thin and thinner, one or two of them forked)
      const crack=(x,y,a,L,lw)=>{ for(let k=0;k<3;k++){ const b=a+(rn()-0.5)*1.1, l=L*(0.5-0.11*k)*(0.8+0.4*rn()), u=x+Math.cos(b)*l, v=y+Math.sin(b)*l; g.lineWidth=lw*(1-0.28*k); g.strokeStyle='rgba(22,18,26,.62)'; g.beginPath(); g.moveTo(x,y); g.lineTo(u,v); g.stroke(); if(k===0 && L>17) crack(u,v,a+(rn()<0.5?-0.9:0.9),L*0.42,lw*0.6); x=u; y=v; } };
      for(const a0 of [0.35,1.15,2.1,2.85,3.75,4.3,5.25,5.85]){ const a=a0+(rn()-0.5)*0.25, dx=Math.cos(a), dy=Math.sin(a); let far=0, q=[128,148]; for(const c of P){ const d=(c[0]-128)*dx+(c[1]-148)*dy, o=Math.abs((c[0]-128)*dy-(c[1]-148)*dx); if(o<9 && d>far){ far=d; q=c; } } crack(q[0],q[1],a,12+11*rn(),1.5); }
      path(); g.fillStyle='rgba(38,30,42,.34)'; g.fill();
      g.save(); path(); g.clip(); g.translate(0,3.4); g.lineWidth=7; g.strokeStyle='rgba(24,18,30,.34)'; path(); g.stroke(); g.restore();   // (the shade under the upper edge)
      g.save(); path(); g.rect(0,0,256,256); g.clip('evenodd'); g.translate(0,1.9); g.lineWidth=1.7; g.strokeStyle='rgba(255,250,238,.6)'; path(); g.stroke(); g.restore();   // (the light on the lower lip)
      path(); g.lineWidth=1.5; g.strokeStyle='rgba(22,18,26,.86)'; g.stroke();
      g.fillStyle='rgba(22,18,26,.55)'; for(let i=0;i<9;i++){ const a=rn()*6.283, d=70+34*rn(); g.beginPath(); g.arc(128+Math.cos(a)*d,150+Math.sin(a)*d*0.8,0.7+0.8*rn(),0,6.283); g.fill(); }
      g.restore(); }, {clamp:true}); }
  // WHAT IS REALLY THERE. The map of heights is coarse (squares of 12): by a corner, an awning or a sign it says wall where there is
  // air. So at the blow the models themselves are asked: thirteen feelers go straight at the wall over the size of the mark and a little more. Back come
  // how far out from (x,z) the face is under his chest (null: nothing solid there), and whether it is one flat face under all of him
  // (all of one model, and above the shop windows).
  const SLAP_FEEL=[[0,0],[4,0],[-4,0],[0,5],[0,-5],[19,2],[-19,2],[12,12],[-12,12],[12,-13],[-12,-13],[0,17],[0,-17]], SLAP_NOT=/^(acw-ppl|tgl-|vinny-|tony-|far-|pgn)|ink$/;
  function slapFace(x, y, z, ex, ez){ let now=null; const tx=-ez, tz=ex, IN_=-20, OUT=32, D=SLAP_FEEL.map(()=>-1e9), WHO=[], m4=new T.Matrix4(), it=new T.Matrix4(), c=new T.Vector3(), V=[0,0,0,0,0,0,0,0,0], R=44;
    const tri=()=>{ let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9,d0=1e9,d1=-1e9; const Q=[]; for(let i=0;i<9;i+=3){ const a=V[i]-x, b=V[i+1]-y, e=V[i+2]-z, u=a*tx+e*tz, d=a*ex+e*ez; Q.push(u,b,d); if(u<u0)u0=u; if(u>u1)u1=u; if(b<v0)v0=b; if(b>v1)v1=b; if(d<d0)d0=d; if(d>d1)d1=d; } if(u1<-19||u0>19||v1<-17||v0>17||d1<IN_||d0>OUT) return;
      const den=(Q[4]-Q[7])*(Q[0]-Q[6])+(Q[6]-Q[3])*(Q[1]-Q[7]); if(Math.abs(den)<1e-6) return; for(let i=0;i<13;i++){ const [u,v]=SLAP_FEEL[i], a=((Q[4]-Q[7])*(u-Q[6])+(Q[6]-Q[3])*(v-Q[7]))/den, b=((Q[7]-Q[1])*(u-Q[6])+(Q[0]-Q[6])*(v-Q[7]))/den, k=1-a-b; if(a<-1e-4||b<-1e-4||k<-1e-4) continue; const d=a*Q[2]+b*Q[5]+k*Q[8]; if(d>D[i] && d<OUT && d>IN_){ D[i]=d; WHO[i]=now; } } };
    const model=(geo,M)=>{ const e=M.elements, bs=geo.boundingSphere||(geo.computeBoundingSphere(),geo.boundingSphere); c.copy(bs.center).applyMatrix4(M); if(Math.hypot(c.x-x,c.y-y,c.z-z)>bs.radius*M.getMaxScaleOnAxis()+R) return; const p=geo.attributes.position, a=p.array, st=p.isInterleavedBufferAttribute?0:p.itemSize, I=geo.index&&geo.index.array, n=I?I.length:p.count; if(!st) return;
      // (only what comes near him is worked out: first across and up, in the model's own numbers)
      for(let i=0;i<n;i+=3){ let far=0; for(let k=0;k<3;k++){ const j=(I?I[i+k]:i+k)*st, X=a[j], Y=a[j+1], Z=a[j+2], q=k*3; V[q]=e[0]*X+e[4]*Y+e[8]*Z+e[12]; V[q+1]=e[1]*X+e[5]*Y+e[9]*Z+e[13]; V[q+2]=e[2]*X+e[6]*Y+e[10]*Z+e[14]; } if(V[1]>y+R&&V[4]>y+R&&V[7]>y+R || V[1]<y-R&&V[4]<y-R&&V[7]<y-R || V[0]>x+R&&V[3]>x+R&&V[6]>x+R || V[0]<x-R&&V[3]<x-R&&V[6]<x-R || V[2]>z+R&&V[5]>z+R&&V[8]>z+R || V[2]<z-R&&V[5]<z-R&&V[8]<z-R) continue; tri(); } };
    const walk=o=>{ if(!o.visible || ROOM_OUT.test(o.name) && !/^acw-town/.test(o.name)) return; if(o.isMesh && !o.geometry.isInstancedBufferGeometry && o.geometry.attributes.position && !SLAP_NOT.test(o.name) && !o.material.transparent){ now=o; if(o.isInstancedMesh){ for(let i=0;i<o.count;i++) model(o.geometry, m4.multiplyMatrices(o.matrixWorld, it.fromArray(o.instanceMatrix.array,i*16))); } else model(o.geometry,o.matrixWorld); } for(const k of o.children) walk(k); };
    const bs=new Set(W.birds.map(b=>b.o)); for(const o of W.root.children) if(!bs.has(o)) walk(o);
    if(D[0]<-1e8 || D.slice(0,5).filter(d=>Math.abs(d-D[0])<1.5).length<4) return null; return {d:D[0], flat:Math.max(...D)-Math.min(...D)<0.6 && WHO.every(o=>o===WHO[0]) && !(WHO[0].name==='win' && y<groundAt(x+ex*34,z+ez*34)+66), D}; }
  function slapPrint(x, y, z, nx, nz, gull){ let p=SLAP.prints[0];   // (one at a time)
    if(!p || p.m.parent!==W.root){ const m=new T.Mesh(new T.PlaneGeometry(40,40), new T.MeshBasicMaterial({transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-4, polygonOffsetUnits:-4})); m.renderOrder=3; m.name='slapmark'; add(m); p={m, t:0}; SLAP.prints=[p]; }
    p.m.material.map=slapPrintTex(gull); p.m.material.needsUpdate=true; p.t=W.t; p.m.position.set(x+nx*0.5, y, z+nz*0.5); p.m.rotation.y=Math.atan2(nx,nz); p.m.material.opacity=1; p.m.visible=true; }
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
  function slapStand(B, dz){ const r=B.r, g=groundFor(r.x,r.z,r.y-HOVER_H+2), k=kindFor(r.x,r.z,r.y-HOVER_H+2); slapEnd(B, dz); B.vy=0; B.v=0; land(B, g, k); if(B.mode==='water' && !B.gull) B.groundT=0; if(dz>0.5) sfxBirdies(slapVol(B)); }
  function slapFly(B, hd, v, vy){ const r=B.r; slapEnd(B, 0); B.mode='air'; r.head=hd; B.v=v; B.vy=vy; B.airT=0.4; B.noLandT=0.5; flap(B,1); }

  // the top of the awning over (x,z), or -1e9: cloth on a frame, with some spring in it
  function slapAwning(x, z){ for(const a of W.awns||[]) if(x>a.x0 && x<a.x1){ const o=(z-a.z)*a.f; if(o>-6 && o<a.d) return a.y-Math.max(0,o)*a.k; } return -1e9; }
  // ---- INTO A WALL (f_birds). Only when he was really going (faster than he cruises: leaning forward, or in a dive) and nearly head on,
  // into something solid; and not again for a while. Everything less is the soft bump of old: feathers, and he turns away. ----
  const SLAP_V=205, SLAP_REST=28;
  function slapWall(B, nx, nz, hgt){ if(slapOff() || W.t<(B.noSlapT||0) || B.v<(B.gull ? SLAP_V : 268) || W.t<(B.wallT||0)) return false;   // (Vinny turns off a wall where Tony would not: only out of a stoop does he meet it)
    const r=B.r, feet=r.y-HOVER_H, sx=Math.sin(r.head), cz=Math.cos(r.head), blk=(x,z)=>groundFor(x,z,feet)>feet+16;
    let lo=0, hi=Math.max(2, Math.hypot(nx-r.x, nz-r.z)); for(let i=0;i<7;i++){ const m=(lo+hi)/2; if(blk(r.x+sx*m, r.z+cz*m)) hi=m; else lo=m; } const hx=r.x+sx*lo, hz=r.z+cz*lo;
    // which way the wall faces: along x or along z (the town is square to the shore), whichever way alone is open
    const ax=blk(hx+Math.sign(sx||1)*3, hz), az=blk(hx, hz+Math.sign(cz||1)*3); let ex, ez; if(ax && !az){ ex=-Math.sign(sx||1); ez=0; } else if(az && !ax){ ex=0; ez=-Math.sign(cz||1); } else if(Math.abs(sx)>Math.abs(cz)){ ex=-Math.sign(sx); ez=0; } else { ex=0; ez=-Math.sign(cz); }
    if(-(sx*ex+cz*ez)<0.72) return false;   // (a glancing blow)
    const top=groundFor(hx-ex*4, hz-ez*4, feet), low=top-feet<26; let y=Math.min(r.y, top-10); { const a=slapAwning(hx+ex*6.4, hz+ez*6.4); if(y<a+12 && y>a-24) y=a+13; }
    const F=slapFace(hx, y+7, hz, ex, ez); if(!F) return false; const wide=F.flat && !low, at=F.d+6.4, out=Math.max(6.4,at);   // (at: flat against the real face; out: clear of the coarse one, where he comes away)
    slapStart(B, 'wall', {n:[ex,ez], wide, at:[hx+ex*at,hz+ez*at], out:[hx+ex*out,hz+ez*out], y, v:B.v}); B.wallT=W.t+SLAP_REST; r.x=B.slap.at[0]; r.z=B.slap.at[1]; r.y=y; r.head=Math.atan2(-ex,-ez); B.mode='air';
    const fx=hx+ex*F.d, fz=hz+ez*F.d; sfxSplat(slapVol(B)); burst(fx+ex*4, r.y+8, fz+ez*4, B.gull?0xf6f2ea:0x2c3a6b, 16, 60, 0.7, 4); if(wide) slapPrint(fx, r.y+7, fz, ex, ez, B.gull); slapFlash(fx+ex*9, r.y+9, fz+ez*9, 46); if(B===me()) W.cam.jolt=1;
    slapSeen(B, 1.0); birdEvent('wall', {who:B, delay:B.slap.wide?1.7:1.1}); return true; }
  // ---- DOWN TOO HARD: true if it was, and is being seen to (else he lands as he always did) ----
  function slapGround(B, g, kind, I){ if(slapOff() || B.landing || W.t<(B.noSlapT||0)) return false; const vy=B.vy, dive=B.r.stoop===1 || (I && I.dive); if(vy>-95 || kind==='rail' || kind==='lamp') return false;
    // (Tony, a gull, goes into the sea from a stoop as gulls do: clean, under, and up with something. g_perch.js)
    if(kind==='sea' && B.gull && (dive || vy<-150)){ B.r.y=g+HOVER_H; tonyPlunge(B, vy<-220); return true; }
    // (Vinny, a crow, brakes late and comes down on his feet: only a real stoop into the ground is too much for him, and then he rolls out of it)
    if(!B.gull && kind!=='sea'){ if(!(dive && vy<-265)){ if(vy<-150){ flap(B,1); burst(B.r.x,g+3,B.r.z,0x2c3a6b,6,30,0.4,3); if(B===me()) birdEvent('stick',{who:B, delay:0.7}); } return false; }
      B.r.y=g+HOVER_H; B.g=g; B.gk=kind; B.mode='ground'; slapStart(B,'roll',{v:clamp(B.v,70,190)}); sfxSkid(0.4,0.6*slapVol(B)); burst(B.r.x,g+3,B.r.z,kind==='sand'?0xe8d4a8:0xe8dcc0,9,34,0.45,4); birdEvent('roll',{who:B, delay:1.0}); return true; }
    const r=B.r, hard=vy<-200 || dive && vy<-150; r.y=g+HOVER_H; B.g=g; B.gk=kind; const own=B===me();
    if(kind==='sea'){ slapStart(B,'flop',{v:B.v}); B.mode='water'; sfxSplat(slapVol(B)); burst(r.x,2,r.z,0xeaf6ff,26,70,0.8,6); if(own) sfxSplash(); slapFlash(r.x,8,r.z,34); birdEvent('flop',{who:B, delay:1.0}); return true; }
    B.mode='ground';
    if(hard && kind==='sand'){ slapStart(B,'plant',{v:B.v}); sfxSplat(slapVol(B)*0.8); burst(r.x,g+3,r.z,0xe8d4a8,24,62,0.8,6); birdEvent('plant',{who:B, delay:2.2}); slapSeen(B, 1.2); if(own) W.cam.jolt=1; return true; }
    if(hard){ slapStart(B,'crash',{v:Math.min(B.v,260)}); sfxSplat(slapVol(B)); burst(r.x,g+4,r.z,B.gull?0xf6f2ea:0x2c3a6b,18,58,0.7,4); slapFlash(r.x,g+10,r.z,40); birdEvent('crash',{who:B, delay:1.9}); slapSeen(B, 1.2); if(own) W.cam.jolt=1; return true; }
    slapStart(B,'roll',{v:clamp(B.v,70,190)}); sfxSkid(0.4,0.6*slapVol(B)); burst(r.x,g+3,r.z,kind==='sand'?0xe8d4a8:0xe8dcc0,9,34,0.45,4); birdEvent('roll',{who:B, delay:1.0});
    if(own && SLAP.hints<2){ SLAP.hints++; mindLater(0.9, ()=>hint(isTouch ? 'Too fast! Press Land, and he comes down softly' : 'Too fast! Press E to come down softly')); } return true; }

  // ---- each frame of it ----
  // along the ground, as long as it is level and open
  function slapSlide(B, d){ const r=B.r, x=r.x+Math.sin(B.slap.hd)*d, z=r.z+Math.cos(B.slap.hd)*d, g=groundFor(x,z,B.g); if(Math.abs(g-B.g)>7){ B.slap.v=0; return; } r.x=x; r.z=z; B.gk=kindFor(x,z,B.g); B.g=g; }
  function slapStep(B, I, dt){ const S=B.slap, r=B.r; S.t+=dt; const t=S.t, cut=I && I.flapPress && t>0.45; r.spinT=0.5; r.surfY=groundFor(r.x,r.z,r.y-HOVER_H);
    if(S.k==='wall'){ const [ex,ez]=S.n, H=Math.atan2(-ex,-ez), OX=S.f?r.x:S.out[0], OZ=S.f?r.z:S.out[1], aw=slapAwning(OX,OZ), over=!S.aw && r.y>aw, floor=Math.max(over ? aw : -1e9, groundFor(OX+ex*5,OZ+ez*5,r.y-HOVER_H))+HOVER_H; S.hd=Math.atan2(ex,ez);
      if(cut){ if(!S.f){ r.x=S.out[0]; r.z=S.out[1]; } r.x+=ex*8; r.z+=ez*8; return slapFly(B, wrapA(S.hd+S.side*0.5), 95, 70); }
      const stick=S.wide ? 0.62 : 0.3, slide=S.wide ? 0.95 : 0.3; slapAir(B, true, true); B.mode='air'; r.head=H; if(!S.f) r.spinT=0;   // (held flat with his wings wide open; once he falls they whirl)
      if(t<stick){ const w=Math.exp(-t*9)*Math.sin(t*46); S.px=-Math.PI/2; S.sx=1.16+0.1*w; S.sy=0.34-0.08*w; S.sz=1.12+0.1*w; S.ry=0; return; }
      if(t<stick+slide && r.y>floor+3){ if(!S.sq){ S.sq=1; if(S.wide) sfxSqueak(slide, slapVol(B)); } const u=(t-stick)/slide; r.x=S.at[0]+(S.out[0]-S.at[0])*u; r.z=S.at[1]+(S.out[1]-S.at[1])*u; r.y=Math.max(floor, r.y-(8+70*u*u)*dt*1.4); S.px=-Math.PI/2; S.ry=S.side*0.55*u*u; S.sy=0.34+0.2*u; S.sx=1.16; S.sz=1.12+0.12*u; return; }
      if(!S.f){ S.f=t; S.vy=10; r.x=S.out[0]; r.z=S.out[1]; const h=r.y-floor; if(h>40) sfxFall(clamp(Math.sqrt(h/150),0.3,1.1), slapVol(B)); } const f=t-S.f; S.vy-=330*dt; r.y+=S.vy*dt; const mv=(S.aw ? 78 : 26)*dt, bx=r.x+ex*mv, bz=r.z+ez*mv; if(groundFor(bx,bz,r.y-HOVER_H)<r.y+10){ r.x=bx; r.z=bz; } slapAir(B, true, false);
      if(over && !S.aw && r.y<=aw+HOVER_H){ S.aw=1; S.f=t; S.vy=128; r.y=aw+HOVER_H; S.sy=0.4; S.sx=S.sz=1.25; sfxBoing(0.9*slapVol(B), true); burst(r.x,r.y,r.z,0xfff4dc,8,30,0.4,3); return; }   // (onto the awning, and off it)
      S.px=-Math.PI/2-f*(S.aw ? 7.4 : 4.2); S.sx+=(1-S.sx)*Math.min(1,8*dt); S.sy+=(1-S.sy)*Math.min(1,8*dt); S.sz+=(1-S.sz)*Math.min(1,8*dt); S.ry=0;
      const g2=groundFor(r.x,r.z,r.y-HOVER_H)+HOVER_H, h2=r.y-g2; if(f>0.75 && h2>70) return slapFly(B, wrapA(S.hd+S.side*0.4), 90, 40);   // (high up, he comes to himself on the way down)
      if(r.y<=g2){ r.y=g2; B.g=g2-HOVER_H; B.gk=kindFor(r.x,r.z,B.g+1); if(B.gk==='sea'){ burst(r.x,2,r.z,0xeaf6ff,18,56,0.7,5); return slapStand(B,1.2); } sfxSplat(0.6*slapVol(B)); burst(r.x,r.y,r.z,0xe8dcc0,8,30,0.4,4); S.k='flat'; S.t=0; S.px=0; } return; }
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
      const u=Math.min(1,t/0.5); slapAir(B, true, false); B.mode='air'; S.ry=S.side*u*Math.PI*2; S.rl=0.5*S.side*Math.sin(u*Math.PI); S.sx=1+0.2*Math.exp(-t*9)*Math.cos(t*36); S.sy=1-0.25*Math.exp(-t*9)*Math.cos(t*36); S.sz=S.sx; S.vy-=150*dt; const nx=r.x+Math.sin(S.hd)*S.v*dt, nz=r.z+Math.cos(S.hd)*S.v*dt, ny=r.y+S.vy*dt, g=groundFor(nx,nz,r.y-HOVER_H)+HOVER_H; if(g<r.y+14){ r.x=nx; r.z=nz; } r.y=Math.max(g+3, ny); if(u>=1 || cut) slapFly(B, S.hd, Math.max(85,S.v), Math.max(24,S.vy)); return; }
    slapEnd(B,0); }

  // ---- each frame, for all of it: prints fade, stars go round, the camera's jolt ----
  function slapTick(dt){ for(const p of SLAP.prints){ if(!p.m.visible) continue; const a=W.t-p.t; p.m.material.opacity=a<7.5 ? 1 : clamp(1-(a-7.5)/2.5,0,1); if(a>10) p.m.visible=false; }
    const f=SLAP.flash; if(f && f.visible){ const a=(W.t-f.userData.t)/0.15; f.visible=a<1; const s=f.userData.s*(0.55+0.6*Math.min(1,a*2.2)); f.scale.set(s,s,1); f.material.rotation=0.3*a; }
    let any=false; for(const B of W.birds) if(B.dz>0){ any=true; B.dz-=dt; B.r.spinT=B.slap || B.dz>0.25 ? 0.5 : 0; if(B.mode==='air' && !B.slap) B.dz=Math.min(B.dz,0.5); }
    if(any || SLAP.stars) for(const S of slapStars()){ const B=S.B, on=B.dz>0 && !B.slap; S.g.visible=on; if(!on) continue; const r=B.r, a0=W.t*5.2, k=clamp(B.dz*3,0,1); S.g.position.set(r.x, r.y+20, r.z); S.g.children.forEach((c,i)=>{ const a=a0+i*Math.PI/2; c.position.set(Math.cos(a)*8.5*k, 1.3*Math.sin(a*2), Math.sin(a)*8.5*k); if(i===3){ c.rotation.y=W.t*4; } }); }
    bumpTick(dt); slamTick(dt); }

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
    if(SLAP.nearT<=0){ SLAP.nearT=0.12; const L=SLAP.near=[], R=70+B.v*0.2; if(r.y-groundFor(r.x,r.z,r.y-HOVER_H)<90) for(const q of attention.around(r.x,r.z)){ if(q.away || q.pl || !q.gA || q.pose===4 || q.pose===6 || q.where==='chair' || q.where==='stand' || q.where==='guard') continue; if(Math.abs(q.x-r.x)>(q.L||0)+R+40 || Math.abs(q.z-r.z)>(q.L||0)+R+40) continue; pplPos(q,_slq); if(Math.hypot(_slq.x-r.x,_slq.z-r.z)<R) L.push(q); } }
    // (a person is solid to him: he is the lighter, so it is he who is stopped and goes round. Not off the edge of anything)
    if(!B.slap && B.mode==='ground' && !IN.room) for(const q of SLAP.near){ if(q.pose===2) continue; pplPos(q,_slq); if(Math.abs(_slq.y-B.g)>12) continue; const dx=r.x-_slq.x, dz=r.z-_slq.z, d=Math.hypot(dx,dz)||0.01, R=9*(q.sc||1); if(d<R && W.t-(q.bonkT||-9)>0.5 && (W.t<SLAP.walkT || Math.abs(B.v)<12)){ const u=Math.min(R-d,60*dt), x=r.x+dx/d*u, z=r.z+dz/d*u; if(Math.abs(groundFor(x,z,B.g)-B.g)<3){ r.x=x; r.z=z; } } }
    if(B.slap || W.t<SLAP.coolT || B.perch || (!B.gull && B.landing)) return; const air=B.mode==='air'; if(!air && (B.mode!=='ground' || Math.abs(B.v)<12 || W.t<SLAP.walkT)) return;   // (Vinny coming in to land sets down on them, he does not bounce off: g_perch.js)
    for(const q of SLAP.near){ if(q.bonkT && W.t-q.bonkT<5) continue; pplPos(q,_slq); const dx=r.x-_slq.x, dz=r.z-_slq.z, d=Math.hypot(dx,dz), sc=q.sc||1, h=r.y-HOVER_H-_slq.y+(q.pose===2||q.pose===7?10:0), tall=41*sc;
      if(d>9.2*sc+1.5 || h>tall+3 || h<-6) continue; const sn=Math.sin(r.head), cs=Math.cos(r.head); if(-(dx*sn+dz*cs)<0.2*d && h<tall-7) continue;   // (only if he was heading into them)
      q.bonkT=W.t; bumpDo(B, q, d>0.1 ? dx/d : -sn, d>0.1 ? dz/d : -cs, air && h>tall-9 ? 'top' : air ? 'air' : 'foot'); break; } }
  function bumpDo(B, q, nx, nz, how){ const hard=slamOf(B, q, how); if(hard) return slamDo(B, q, nx, nz, how, hard);   // (out of a dive: g_slam.js)
    const r=B.r, fast=B.v>200, was=[Math.sin(r.head),Math.cos(r.head),B.v], hurt=q.pose===2 || q.pose===7 ? false : knockBird(B, q, was[0], was[1], was[2], how, nx, nz);   // (first the person, while the bird is still where it struck and as fast)
    if(how==='foot'){ SLAP.walkT=W.t+3.5; SLAP.coolT=W.t+0.8; B.v=0; const x=r.x+nx*9, z=r.z+nz*9; if(Math.abs(groundFor(x,z,B.g)-B.g)<3){ r.x=x; r.z=z; } B.fall=Math.max(B.fall||0,7); B.fv=0; r.head=wrapA(r.head+(Math.random()<0.5?-1:1)*0.7); sfxBoing(0.4); burst(r.x,r.y+8,r.z,B.gull?0xf6f2ea:0x2c3a6b,4,24,0.4,3); }
    else { SLAP.coolT=W.t+1.6; const away=Math.atan2(nx,nz), hd=how==='top' ? wrapA(r.head+(Math.random()-0.5)*0.8) : wrapA(away+(Math.random()-0.5)*0.7), v=how==='top' ? clamp(B.v*0.8,80,190) : clamp(B.v*0.62,75,190);
      const vy=how==='top' ? 150 : 74; slapStart(B,'spin',{hd, v, vy}); B.mode='air'; r.x+=nx*4; r.z+=nz*4; sfxBoing(how==='top'?1:0.8, how==='top'); burst(r.x-nx*3,r.y+6,r.z-nz*3,B.gull?0xf6f2ea:0x2c3a6b,10,44,0.55,4); slapFlash(r.x-nx*4,r.y+8,r.z-nz*4,26); }
    bumpFelt(B, q, how, fast, hurt);
    // (it was Vinny, and they have had their say: more often than not Tony has his, to them)
    if(!(B===me() && !B.gull && !mindOf(q).kid && Math.random()<0.55 && tonyBacks(q, 2.5))) birdEvent(how==='top'?'boing':'boop',{who:B, delay:2.3, force:1}); }
  function bumpFelt(B, q, how, fast, hurt){ if(!BONK_P) BONK_P=linesP(BONK); const mi=mindOf(q), kid=mi.kid, r=B.r, stuck=q.pose===2 || q.pose===7; acSpeech.stop(); birdsReset(4);
    if(!stuck && !hurt) mindAct(q, 'jump', r.x, r.z); mi.busy=W.t+6; mi.mem[B.gull?'G':'V']++; folkMark(q, B, FK.SEEN); newsBird('pl', B, q);
    mindLater(0.22, ()=>{ const c=mindCtx(q, mi, 'n', {}, B), s=mindLine(kid ? BONK_P.k : Math.random()<0.3 ? BONK_P[0] : BONK_P[mi.e], c) || mindLine(BONK_P[0], c); if(s){ const ref=q, rp={}; sayAt(()=>{ pplPos(ref,rp); return [rp.x, rp.y+52*ref.sc, rp.z]; }, s, 2.9, 'ppl', 'm'+mi.id, ref, {act:'jump',intensity:1.35}); } });
    const then=kid ? 'clap' : {1:'scold',2:'stare',3:'back',4:'stare',5:'none',6:'back',7:'clap',8:'chase',9:'shrug'}[mi.e]; if(!stuck) mindLater(1.6, ()=>{ if(then!=='none' && mindFits(q,then) && !q.away) mindAct(q, then, B.r.x, B.r.z); });
    if((fast || Math.random()<0.34) && !kid){ const F=mindFoods(); if(F.length) mindLater(0.15, ()=>mindDrop(q, F[Math.floor(Math.random()*F.length)], 'drop')); }
    let n=0; for(const [p] of slapNear({x:r.x,y:r.y,z:r.z}, 85)){ if(p===q || n>=2 || !mindFits(p,'clap') || !mindFree(p)) continue; n++; mindLater(0.5+n*0.3, ()=>mindAct(p,'clap',B.r.x,B.r.z)); } }
