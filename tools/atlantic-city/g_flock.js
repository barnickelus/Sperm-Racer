  // ---------- THE PIGEONS OF THE BOARDS, AND THE TALK OF THE OTHER BIRDS ----------
  // Flocks of ordinary pigeons, by the benches, on the piers and at the feet of the avenues. They walk with their heads held
  // still and then thrown forward, peck at what is there, turn to look, give way to people's feet, and go up in a cloud with a
  // clatter when a bird comes in low among them; they wheel round and come down again a little way off. One drawing for all
  // of them, moved in the shader from two numbers a bird; only the flocks near the eye are thought about or drawn.
  // And whoever is near enough hears what they have to say, and what is said at the Don's table when there is no business on it.
  const PGN={ flocks:[], b:null, n:0, up:0, sayT:8, list:null, st:null, tn:null };
  const PGN_S=0.36;
  function pgnGeo(){ const K=PIGEON.blue, P=pigeonParts(K, true), L=[]; let k=0; const put=(parts,part,m)=>{ for(const p of parts){ let M=p[1]||null; if(m) M=M ? m.clone().multiply(M) : m; L.push([p[0], M, p[2], part]); } };
    put(P.body,0); put(P.head,1,bwM(0,21.4,5.1,1));
    for(const s of [-1,1]){ L.push([bdSkin([[13.4,3.4,0.5,1.6,1.8],[13.4,1.4,1.7,3.4,3.6],[13,-3,1.9,3.7,3.9],[12,-8.6,1.1,2,2],[11,-12.4,0.4,0.9,0.9]],7,1,(f,a,x,y,z)=>f>0.82 ? K[2] : z<-3.2 && z>-5.4 ? K[2] : K[1]), bwM(s*5,0,0,1), null, 2]);
      const q=(L_,w,x,z,ry,c,t)=>L.push([bdSkin([[0,0,w*0.6,0.3,0.3],[0,-L_*0.6,w,0.25,0.25],[0,-L_,w*0.4,0.1,0.1]],4,1,t ? f=>f>0.6 ? t : c : c), bwM(s*x,14.4,z,1).multiply(new T.Matrix4().makeRotationY(-s*ry)), null, 3]);
      q(8,1.9,6.2,2.6,0,K[1],K[2]); q(8,1.9,9,2.8,0.05,K[1],K[2]); q(8,1.9,11.8,2.6,0.12,K[1],K[2]); q(9,1.6,14,2.2,0.3,K[1],K[2]); q(9.6,1.5,16,1.4,0.62,K[1],K[2]); q(9.4,1.4,17.6,0.6,0.98,K[1],K[2]);
      L.push([bdTube([[s*0.4,0,0],[s*0.9,-3,-0.3],[s*0.9,-5.4,1.6]],0.55,0xcf5f62,{seg:3,n:4}), bwM(s*1.6,5.6,0.2,1), null, s<0 ? 4 : 5]); }
    return bdMerge(L); }
  // aSt: how far down the neck is, how far forward the head, how much it is flying, the beat of legs or wings; aTn: the turn of the head, how high the chest
  const PGN_VD='attribute vec4 aSt; attribute vec2 aTn;', PGN_VX=`{ float pt=uv.x, fy=aSt.z, dn=aSt.x; vec3 p=bp, n=hn;
      float k=pt>0.5&&pt<1.5 ? 1.0 : pt<0.5 ? smoothstep(15.0,21.0,p.y)*step(0.0,p.z) : 0.0;
      if(k>0.0){ vec3 q=p-vec3(0.0,16.0,4.6); float c=cos(1.25*dn*k), s=sin(1.25*dn*k); q.yz=vec2(c*q.y-s*q.z, s*q.y+c*q.z); n.yz=vec2(c*n.y-s*n.z, s*n.y+c*n.z);
        c=cos(aTn.x*k); s=sin(aTn.x*k); q.xz=vec2(c*q.x+s*q.z, -s*q.x+c*q.z); n.xz=vec2(c*n.x+s*n.z, -s*n.x+c*n.z); p=q+vec3(0.0,16.0,4.6); p.z+=aSt.y*k; p.y-=2.5*fy*k; }
      if(pt>1.5&&pt<2.5 && fy>0.5) p=vec3(0.0,12.0,0.0);
      if(pt>2.5&&pt<3.5){ if(fy<=0.5) p=vec3(0.0,12.0,0.0); else { float sd=sign(p.x), x=abs(p.x)-4.4, a=0.15+0.95*sin(aSt.w), e=0.75*sin(aSt.w-0.9), xi=min(x,8.0), xo=max(0.0,x-8.0); float y=p.y-14.4;
        p.x=sd*(4.4+xi*cos(a)+xo*cos(a+e)-y*sin(a)); p.y=14.4+xi*sin(a)+xo*sin(a+e)+y*cos(a); float t=x>8.0?a+e:a; n.xy=vec2(cos(t)*n.x-sd*sin(t)*n.y, sd*sin(t)*n.x+cos(t)*n.y); } }
      if(pt>3.5){ float w=(pt<4.5?1.0:-1.0)*sin(aSt.w)*0.55*(1.0-fy)+1.3*fy; vec3 q=p-vec3(0.0,5.6,0.2); float c=cos(w), s=sin(w); q.yz=vec2(c*q.y-s*q.z, s*q.y+c*q.z); p=q+vec3(0.0,5.6,0.2); }
      else { float w=0.62*dn*(1.0-fy)-aTn.y; vec3 q=p-vec3(0.0,8.0,0.0); float c=cos(w), s=sin(w); q.yz=vec2(c*q.y-s*q.z, s*q.y+c*q.z); n.yz=vec2(c*n.y-s*n.z, s*n.y+c*n.z); p=q+vec3(0.0,8.0,0.0); }
      bp=p; hn=n; }`;
  function buildFlocks(){ PGN.flocks=[]; PGN.b=null; PGN.said=0;
    let sd=ERA_SEED(); const rn=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; }, F=PGN.flocks, Y=MAP.DECK_Y, Q=W.quality, put=(x,z,n,R)=>F.push({x, z, R, n, L:[], y:0, up:0, home:[x,z], quiet:0, busy:false});
    // (by the benches, where somebody may be eating; on the piers; at the feet of the avenues)
    const B=W.benches||[], nb=Math.round(16*Q); for(let i=0;i<nb && B.length;i++){ const b=B[Math.floor((i+0.2+0.6*rn())/nb*B.length)]; put(b[0]+40*(rn()-0.5), clamp(b[1]-34+20*(rn()-0.5),40,262), 7+Math.floor(7*rn()), 46); }
    for(const p of PIERS) if(rn()<0.8) put(p.x+(rn()-0.5)*p.w*0.4, MAP.BW_Z1+80+260*rn(), 6+Math.floor(5*rn()), 34);
    for(let i=0;i<Math.round(9*Q);i++){ const k=Math.round((MAP.X0+1400+rn()*(MAP.INLET_X-MAP.X0-2200))/MAP.STREET); put(k*MAP.STREET+46*(rn()<0.5?-1:1), -60-240*rn(), 6+Math.floor(5*rn()), 26); }
    if(typeof DOTP!=='undefined'){ put(DOTP.x+6, DOTP.z-34, 13, 26); F[F.length-1].tame=true; }   // (Dottie's own, at her feet; they do not get up for a gull while there is bread: g7b_road)
    const list=[]; for(const f of F){ for(let i=0;i<f.n;i++){ const a=rn()*6.28, d=Math.sqrt(rn())*f.R, x=f.x+Math.cos(a)*d, z=f.z+Math.sin(a)*d; f.L.push({x, z, y:groundFor(x,z,baseAt(x,z).y+4), hd:rn()*6.28, m:'stand', t:rn()*2, tx:x, tz:z, ph:rn()*6, dn:0, hb:0, fy:0, yaw:0, ty:0, pf:0, sp:9+4*rn(), k:rn()}); list.push(0); } f.y=groundFor(f.x,f.z,baseAt(f.x,f.z).y+4); }
    if(!list.length) return; PGN.max=Math.min(list.length, Math.round(90*Math.max(0.5,Q)));
    const g=pgnGeo(), o={key:'pgn', vdecl:PGN_VD, vtx:PGN_VX, noCull:true, noChunk:true, inkW:0.75, noShade:true};
    PGN.st=new T.InstancedBufferAttribute(new Float32Array(PGN.max*4),4); PGN.tn=new T.InstancedBufferAttribute(new Float32Array(PGN.max*2),2); g.setAttribute('aSt',PGN.st); g.setAttribute('aTn',PGN.tn);
    const b=batch(g, Array.from({length:PGN.max},()=>({x:0,y:-500,z:0,s:PGN_S,c:0xffffff})), o); if(!b) return; PGN.b=b;
    // (its ink: the kit's own does not know the shapes a bird goes through, so it has one that does)
    if(b.h){ const im=inkMat({key:'pgn', vdecl:PGN_VD, vtx:PGN_VX, inkW:0.7}); b.h.material=im; b.h.geometry.setAttribute('aSt',PGN.st); b.h.geometry.setAttribute('aTn',PGN.tn); }
    for(const m of [b.m,b.h]) if(m){ m.count=0; m.instanceMatrix.setUsage(T.DynamicDrawUsage); } PGN.st.setUsage(T.DynamicDrawUsage); PGN.tn.setUsage(T.DynamicDrawUsage); }
  // a flock set down after the land is laid out (the Lady's yard and her roof: g7b_road); it has dice of its own
  function pgnAdd(x,z,n,R,y,tame){ const f={x, z, R, n, L:[], y, up:0, home:[x,z], quiet:0, busy:false, tame:!!tame}; let sd=Math.abs(Math.round(x*7+z*13))%2147483646+1; const rn=()=>{ sd=(sd*16807)%2147483647; return sd/2147483647; };
    for(let i=0;i<n;i++){ const a=rn()*6.28, d=Math.sqrt(rn())*R, px=x+Math.cos(a)*d, pz=z+Math.sin(a)*d; f.L.push({x:px, z:pz, y, hd:rn()*6.28, m:'stand', t:rn()*2, tx:px, tz:pz, ph:rn()*6, dn:0, hb:0, fy:0, yaw:0, ty:0, pf:0, sp:9+4*rn(), k:rn()}); } PGN.flocks.push(f); return f; }
  const ERA_SEED=()=>({'1927':19270701,'1929':19291029,'1932':19320708,'1987':19890701}[W.era]||20260701);
  // (blue bars mostly, some dark, a red one, a pied one: how much of the painted colour is kept)
  const PGN_COL=k=>k<0.55 ? [1,1,1] : k<0.78 ? [0.66,0.67,0.72] : k<0.9 ? [1.12,0.78,0.64] : [1.7,1.62,1.5];
  function pgnFlush(f, by){ if(f.up>0) return; f.up=0.01; f.quiet=W.t+5; birdEvent('flock',{delay:0.9}); const B=me(), ang=Math.random()*6.28; let nx=f.home[0], nz=f.home[1]; const away=Math.sign((f.x-(by ? by.x : B.r.x))||1);
    if(Math.random()<0.7){ nx=clamp(f.x+away*(70+120*Math.random()), MAP.BW_X0+80, MAP.BW_X1-80); if(Math.abs(groundFor(nx,f.z,f.y+4)-f.y)>1) nx=f.home[0]; else nz=f.z; }
    f.x=nx; f.z=nz; f.L.forEach((p,i)=>{ const a=Math.random()*6.28, d=Math.sqrt(Math.random())*f.R; let tx=nx+Math.cos(a)*d, tz=nz+Math.sin(a)*d; if(Math.abs(groundFor(tx,tz,f.y+4)-f.y)>1.5){ tx=nx; tz=nz; }
      p.f={t:-0.25*Math.random()*(1+i*0.06), T:5.5+3.5*Math.random(), x0:p.x, z0:p.z, y0:p.y, tx, tz, h:44+60*Math.random(), R:34+50*Math.random(), a:ang+0.8*(Math.random()-0.5), w:(ang>3.14?1:-1)*(5.2+1.2*Math.random())}; p.m='fly'; });
    PGN.up=W.t; pgnClap(f); }
  // the clatter of a flock getting up: wings that meet over the back, a dozen quick claps running into one another
  function pgnClap(f){ if(!W.au || W.mute || !actx || actx.state!=='running' || IN.room) return; const r=acEar.ok ? acEar : me().r, d=Math.hypot(f.x-r.x,f.y-r.y,f.z-r.z), lv=0.16*clamp(1-d/520,0,1)**1.4; if(lv<0.004) return;
    const e=camera.matrixWorld.elements, pan=clamp(((f.x-r.x)*e[0]+(f.z-r.z)*e[2])/Math.max(60,d),-0.8,0.8), t=actx.currentTime+0.02, n=16+2*f.L.length; for(let i=0;i<n;i++){ const u=i/n, a=t+0.9*Math.pow(u,1.2)+0.03*Math.random(); airBurst(actx,W.au.out,W.au.nb,a,'bandpass',900+1500*Math.random(),1.1,lv*(1-0.75*u)*(0.5+0.5*Math.random()),0.004,0.045,clamp(pan+0.5*(Math.random()-0.5),-1,1)); } }
  const _pgp={x:0,z:0,hd:0,y:0}, _pgd=new T.Object3D(), _pgc=new T.Color();
  function pgnTick(dt){ const b=PGN.b; if(!b) return; const c=camera.position, me_=me(), r=me_.r, air=me_.mode==='air'; let n=0; const show=!IN.room && !GATE.ph; if(!show){ b.m.count=0; if(b.h) b.h.count=0; return; }
    const near=[]; for(const f of PGN.flocks){ const d=Math.hypot(f.x-c.x,f.z-c.z); if(d<1500 || f.up>0) near.push([d,f]); } near.sort((a,b)=>a[0]-b[0]);
    // (people's feet: one flock looked at in each frame, turn about)
    const lk=near.length ? near[(PGN.turn=(PGN.turn||0)+1)%Math.min(4,near.length)][1] : null; if(lk && !lk.up){ lk.feet=[]; for(const q of attention.around(lk.x,lk.z)){ if(q.away || Math.abs(q.x-lk.x)>q.L+lk.R+40) continue; pplPos(q,_pgp); if(Math.abs(_pgp.x-lk.x)<lk.R+26 && Math.abs(_pgp.z-lk.z)<lk.R+26) lk.feet.push([_pgp.x,_pgp.z]); } }
    PGN.near=near.length ? near[0] : null;
    for(const [d,f] of near){ if(n>=PGN.max) break; const bd=Math.hypot(r.x-f.x,r.z-f.z), low=r.y-f.y;
      if(!f.up && !f.tame && W.t>f.quiet && !W.cover){ if(air && bd<f.R+34 && low<70 && me_.v>60) pgnFlush(f,r); else for(const O of W.birds) if(O!==me_ && O.mode==='air' && O.v>90 && Math.hypot(O.r.x-f.x,O.r.z-f.z)<f.R && O.r.y-f.y<40) { pgnFlush(f,O.r); break; }
        if(!f.up && W.trams && W.tramB && W.tramB.m.visible) for(const q of W.trams) if(Math.hypot(q.x-f.x,q.z-f.z)<f.R*0.7){ pgnFlush(f,q); break; } }
      let flying=0;
      for(const p of f.L){ if(n>=PGN.max) break; let hop=0;
        if(p.m==='fly'){ const F=p.f; F.t+=dt; if(F.t<0){ flying++; } else { const u=Math.min(1,F.t/F.T), s=u*u*(3-2*u), up=Math.sin(Math.PI*Math.pow(u,0.72)), wh=Math.sin(Math.PI*u), a=F.a+F.w*u*1.15, ox=p.x, oz=p.z, oy=p.y;
            p.x=F.x0+(F.tx-F.x0)*s+Math.cos(a)*F.R*wh; p.z=F.z0+(F.tz-F.z0)*s+Math.sin(a)*F.R*wh; const g=f.y; p.y=F.y0+(g-F.y0)*s+F.h*up; const vx=p.x-ox, vz=p.z-oz; if(vx*vx+vz*vz>1e-5) p.hd+=wrapA(Math.atan2(vx,vz)-p.hd)*Math.min(1,9*dt);
            p.fy=1; p.ph+=dt*(u<0.18 ? 44 : u>0.86 ? 40 : 25+3*Math.sin(F.t*2+p.k*9)); p.pf=u>0.8 ? 0.75*(u-0.8)/0.2 : u<0.15 ? 0.6 : 0.06; p.dn=0; p.hb=0; p.yaw*=0.9; if(u>=1){ p.m='stand'; p.t=0.4+Math.random(); p.y=groundFor(p.x,p.z,f.y+4); p.fy=0; p.pf=0; } else flying++; } }
        else { p.t-=dt; let mv=0; p.pf*=1-Math.min(1,4*dt);
          // out of the way of feet, and of the bird you walk among them
          if(!hop){ let fx=0, fz=0; for(const q of f.feet||[]){ const dx=p.x-q[0], dz=p.z-q[1], e=dx*dx+dz*dz; if(e<460){ const l=Math.sqrt(e)||1; fx+=dx/l*(1-l/21.5); fz+=dz/l*(1-l/21.5); } } if(!air){ const dx=p.x-r.x, dz=p.z-r.z, e=dx*dx+dz*dz; if(e<520){ const l=Math.sqrt(e)||1; fx+=dx/l*(1-l/23); fz+=dz/l*(1-l/23); } }
            if(fx||fz){ p.m='walk'; p.run=1; const l=Math.hypot(fx,fz)||1; p.tx=p.x+fx/l*16; p.tz=p.z+fz/l*16; p.t=1; } }
          if(p.m==='walk'){ const dx=p.tx-p.x, dz=p.tz-p.z, l=Math.hypot(dx,dz); if(l<1.5 || p.t<=0){ p.m=Math.random()<0.62 ? 'peck' : 'stand'; p.run=0; p.t=p.m==='peck' ? 0.9+1.8*Math.random() : 0.6+2.2*Math.random(); }
            else { p.hd+=wrapA(Math.atan2(dx,dz)-p.hd)*Math.min(1,dt*(p.run ? 11 : 6)); mv=p.sp*(p.run ? 2.1 : 1); const nx=p.x+Math.sin(p.hd)*mv*dt, nz=p.z+Math.cos(p.hd)*mv*dt; if(Math.abs(baseAt(nx,nz).y-f.y)<2){ p.x=nx; p.z=nz; } else p.t=0; } }
          else if(p.t<=0){ if(Math.random()<0.6){ const a=Math.random()*6.28, q=Math.sqrt(Math.random())*f.R; p.tx=f.x+Math.cos(a)*q; p.tz=f.z+Math.sin(a)*q; p.m='walk'; p.t=6; } else { p.m=Math.random()<0.6 ? 'peck' : 'stand'; p.t=0.8+2*Math.random(); } }
          if(mv){ p.ph+=dt*mv*1.05; const u=(p.ph/Math.PI)%1; p.hb=1.9*(u<0.72 ? 1-2*u/0.72 : -1+2*(u-0.72)/0.28); p.dn+=(0-p.dn)*Math.min(1,12*dt); }
          else { p.hb*=1-Math.min(1,10*dt); p.ph+=(Math.round(p.ph/Math.PI)*Math.PI-p.ph)*Math.min(1,8*dt); const pk=p.m==='peck' ? Math.pow(Math.max(0,Math.sin(W.t*(5.5+2*p.k)+p.k*20)),1.6)*(0.72+0.28*Math.sin(W.t*0.9+p.k*7)) : 0; p.dn+=(pk-p.dn)*Math.min(1,24*dt); }
          if(p.m==='stand'){ if(Math.random()<dt*1.4) p.ty=(Math.random()-0.5)*2.4; } else p.ty=0; p.yaw+=(p.ty-p.yaw)*Math.min(1,22*dt); p.y=f.y; }
        _pgd.position.set(p.x,p.y,p.z); _pgd.rotation.set(0,p.hd,p.fy ? clamp(p.f ? p.f.w*0.07 : 0,-0.4,0.4) : 0,'YXZ'); _pgd.scale.setScalar(PGN_S*(0.92+0.16*p.k)); _pgd.updateMatrix(); b.m.setMatrixAt(n,_pgd.matrix);
        const C=PGN_COL(p.k); b.m.setColorAt(n,_pgc.setRGB(C[0],C[1],C[2])); PGN.st.setXYZW(n,p.dn,p.hb,p.fy,p.ph%6.2832); PGN.tn.setXY(n,p.yaw,p.pf); n++; }
      if(f.up){ f.up+=dt; if(!flying){ f.up=0; f.quiet=W.t+4; f.down=W.t; } } }
    b.m.count=n; if(b.h) b.h.count=n; b.m.instanceMatrix.needsUpdate=true; if(b.m.instanceColor) b.m.instanceColor.needsUpdate=true; PGN.st.needsUpdate=true; PGN.tn.needsUpdate=true; }

  // ---------- overheard: a piece of talk among birds, a line at a time, each waiting for the voice before it ----------
  const CHAT={ play:null, t:14, famT:9, log:[] };
  const CHAT_KEY={a:'pgn:a', b:'pgn:b', don:'mob:don', nicky:'mob:nicky', sal:'mob:sal', augie:'mob:augie', skua:'mob:skua', crew:'pgn:crew'};
  function chatPick(L){ const T_=birdSky(), y={'27':'27','29':'29',bm:'27','32':'29','87':'87'}[eraTag()]||'26'; if(W.night>0.55) T_.add('nt');
    let sum=0; const c=[]; for(const p of L){ if(p.y && !p.y.includes(y)) continue; if(p.w && !p.w.some(t=>T_.has(t))) continue; const v=FRESH.weight(p.l[0][1])*(p.w ? 2.2 : p.y ? 1.8 : 1); c.push([p,v]); sum+=v; }
    let v=Math.random()*sum; for(const [p,x] of c){ v-=x; if(v<=0) return p; } return c.length ? c[c.length-1][0] : null; }
  const chatFree=()=>!CHAT.play && !BT.play && !W.cover && !IN.room && !IN.ph && !GATE.ph && !storyTalk() && !mindTalking() && !acSpeech.busy;
  // at: where each of them speaks from (functions); keep: whether the bird is still near enough to be told the rest
  function chatStart(piece, at, keep){ if(!piece) return false; CHAT.play={L:piece.l, i:-1, t:0, gap:0.05, b:null, at, keep}; return true; }
  function chatTick(dt){ const P=CHAT.play; if(!P) return; P.t+=dt; if((P.keep && !P.keep()) || W.cover || IN.ph || GATE.ph || (W.don && W.don.talk)){ CHAT.play=null; if(W.don && !W.don.talk) W.don.speaking=null; return; }
    if(P.b){ const own=acSpeech.owns(P.b); if(own) P.heard=true; if(P.t<0.35 || (own ? P.t<11 : !P.heard && P.t<P.read)) return; P.b=null; P.t=0; }
    if(P.t<P.gap) return; P.i++; if(P.i>=P.L.length){ CHAT.play=null; if(W.don && !W.don.talk) W.don.speaking=null; return; }
    const [k,s]=P.L[P.i]; P.read=clamp(1.5+s.length*0.055,1.8,5.6); P.heard=false; P.t=0; P.gap=0.12+0.25*Math.random()+(P.i>=P.L.length-2 ? 0.2 : 0);
    if(k==='t'||k==='v'){ const B=birdOf(k); if(!B){ P.gap=0; return; } P.b=say(B,s,P.read+0.5); } else { const at=P.at[k]; if(!at){ P.gap=0; return; } if(W.don) W.don.speaking=mobAt[k] ? k : null; P.b=sayAt(at,s,P.read+0.5,'bird',CHAT_KEY[k]); }
    CHAT.log.push([+W.t.toFixed(1),k,s]); if(CHAT.log.length>80) CHAT.log.shift(); }
  // who has something to say now
  function flockTick(dt){ pgnTick(dt); chatTick(dt); if(W.cover) return; const B=me(), r=B.r, D=W.don; CHAT.t-=dt; CHAT.famT-=dt;
    // a flock sent up, and come down again
    const N=PGN.near; if(N){ const f=N[1], bd=Math.hypot(f.x-r.x,f.z-r.z), p=f.L[0], at=()=>[p.x,p.y+13,p.z];
      if(f.up>0 && !f.cry){ f.cry=1; if(bd<420 && chatFree() && Math.random()<0.75){ const q=f.L[Math.floor(Math.random()*f.L.length)]; chatStart({l:[[Math.random()<0.5?'a':'b', FRESH.pick(PGN_UP)]]}, {a:()=>[q.x,q.y+13,q.z], b:()=>[q.x,q.y+13,q.z]}); } }
      else if(!f.up && f.cry){ f.cry=0; if(bd<260 && chatFree() && Math.random()<0.6){ chatStart({l:[[Math.random()<0.5?'a':'b', FRESH.pick(PGN_DOWN)]]}, {a:at,b:at}); CHAT.t=Math.max(CHAT.t,7); } }
      else if(CHAT.t<=0 && !f.up && bd<150 && r.y-f.y<90 && chatFree()){ CHAT.t=16+16*Math.random(); let q=f.L[1]||p; for(const o of f.L) if(o!==p && Math.hypot(o.x-p.x,o.z-p.z)<Math.hypot(q.x-p.x,q.z-p.z)) q=o; chatStart(chatPick(f.lady ? LADY_TALK : PGN_TALK), {a:at, b:()=>[q.x,q.y+13,q.z]}, ()=>!f.up && Math.hypot(f.x-r.x,f.z-r.z)<260); } }
    // the Don's table, with nothing on it
    if(D && CHAT.famT<=0 && chatFree() && D.sal.mode==='perch' && !/^talk|^(meet|job|carry)$/.test(D.stage) && Math.hypot(D.x-r.x,D.z-r.z)<240 && Math.abs(r.y-D.y)<120){ CHAT.famT=13+14*Math.random(); chatStart(chatPick(FAM_TALK), mobAt, ()=>Math.hypot(D.x-r.x,D.z-r.z)<330); }
    // the Captain, to nobody; and the hired hands along for the ride
    const TR=W.trade; if(TR && TR.boss && CHAT.famT<=0 && chatFree() && Math.hypot(TR.boss.x-r.x,TR.boss.z-r.z)<260){ CHAT.famT=14+14*Math.random(); chatStart({l:[['skua',FRESH.pick(SKUA_TALK)]]}, mobAt); }
    if(TR && TR.crew.length && CHAT.famT<=0 && chatFree()){ const L=TR.crew.filter(M=>M.hired); if(L.length){ CHAT.famT=22+22*Math.random(); const M=L[Math.floor(Math.random()*L.length)]; chatStart({l:[['crew',FRESH.pick(CREW_TALK)]]}, {crew:()=>[M.x,M.y+16,M.z]}); } } }
