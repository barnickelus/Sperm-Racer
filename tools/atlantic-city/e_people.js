
  // ---------- THE PEOPLE: the summer of 1927 on the boards, the beach, the piers and the sidewalks ----------
  // Every one is an instance drawn and moved on the graphics card: where it walks (back and forth along a line), how it
  // walks (legs and arms swinging on its stride), its pose (standing, walking, sitting, waving, swimming, playing, lying in
  // the sun) and its clothes (four colours and a skin tone). Everyone near a bird turns to look at it; the ones standing
  // or sitting close by point up at it. The page keeps the same numbers (PPL.rec) to find who is near and what they say.
  const PPL={ types:{}, rec:[], meshes:[] };
  // a person: feet at 0, hips at 19, shoulders at 31.5, the head's centre at 37 (about 41 with a hat). Parts: 0 body,
  // 1/2 legs, 3/4 arms, 5 the head and whatever is on it. Slots: 0 skin, 1 top, 2 bottom, 3 hat, 4 shoes, 5 band, 6 striped top
  function personGeo(kind){
    const parts=[], box=(w,h,d,x,y,z,part,slot,rx)=>parts.push({g:new T.BoxGeometry(w,h,d), m:bwM(x,y,z,1,1,1,rx||0,0,0), part, slot}),
      sph=(r,x,y,z,part,slot,sx,sy,sz,w,h)=>parts.push({g:new T.SphereGeometry(r,w||8,h||6), m:bwM(x,y,z,sx||1,sy||1,sz||1), part, slot}),
      cyl=(r1,r2,h,x,y,z,part,slot,seg)=>parts.push({g:new T.CylinderGeometry(r1,r2,h,seg||8), m:bwM(x,y,z,1), part, slot});
    const bather=kind==='bather', woman=kind==='woman', kid=kind==='kid', guard=kind==='guard';
    if(kind.charAt(0)==='n') personPartsNow(kind, box, sph, cyl); else {
    // legs (bare on a bather), shoes
    for(const s of [-1,1]){ const part=s<0?1:2; box(woman?2.6:3.4, 17, woman?2.8:3.8, s*2.1, 10.5, 0, part, (bather||guard)?0:2); if(!(bather||guard)) box(3.6,2.2,6, s*2.1,1.1,0.9, part, 4); else box(3,1.6,4.6, s*2.1,0.8,0.6, part, 0); }
    if(woman){ cyl(4.4,7.6,15, 0,15.5,0, 0,1,10); }                              // the dress: a drop waist and a pleated skirt to the knee
    else if(bather||guard) box(8.6,5,5.2, 0,20.5,0, 0,2);                     // the trunks
    else box(8.6,4,5, 0,20,0, 0,2);
    box(woman?8:9, 12.5, woman?4.8:5.4, 0, 26, 0, 0, bather?6:1);              // the body
    if(!woman && !bather && !guard && !kid) box(1.6,7,0.6, 0,27.5,2.75, 0,5);  // a tie
    for(const s of [-1,1]){ const part=s<0?3:4; box(2.5, 11.5, 2.7, s*5.6, 25.6, 0, part, (bather||guard||woman)?0:1); sph(1.5, s*5.6,19.2,0, part, 0); }
    cyl(1.4,1.6,2.4, 0,32.8,0, 0,0,6);
    sph(3.9, 0,37,0, 5,0, 1,1.05,1, 10,8);                                       // the head
    if(woman){ sph(4.4, 0,38.2,0, 5,3, 1,0.95,1, 10,6); cyl(4.8,5.2,0.8, 0,36.6,0.4, 5,3,12); box(4.4,0.9,0.4, 0,38,4.4, 5,5); }   // a cloche, its band
    else if(bather){ sph(4.15, 0,37.6,0, 5,3, 1,0.85,1, 10,6); }                 // a bathing cap
    else if(guard){ cyl(3.5,3.9,2.2, 0,40.8,0, 5,3,10); }                         // the lifeguard's cap
    else if(kid){ cyl(4.6,4.6,0.7, 0,40.4,0, 5,3,10); cyl(3.4,3.6,1.6, 0,41.4,0, 5,3,10); }   // a sailor's cap
    else { cyl(6,6,0.7, 0,40.3,0, 5,3,12); cyl(3.7,3.9,2.8, 0,41.9,0, 5,3,12); cyl(3.95,3.95,0.9, 0,41.0,0, 5,5,12); }   // a straw boater, its band
    }
    // one indexed geometry: position, normal, the part and the colour slot per vertex
    let nv=0, ni=0; for(const p of parts){ p.g.applyMatrix4(p.m); nv+=p.g.attributes.position.count; ni+=p.g.index.count; }
    const P=new Float32Array(nv*3), N=new Float32Array(nv*3), A=new Float32Array(nv*2), I=new Uint16Array(ni); let o=0, oi=0;
    for(const p of parts){ const g=p.g, c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3);
      for(let i=0;i<c;i++){ A[(o+i)*2]=p.part; A[(o+i)*2+1]=p.slot; } const ix=g.index.array; for(let i=0;i<ix.length;i++) I[oi+i]=ix[i]+o; o+=c; oi+=ix.length; g.dispose(); }
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('aPS',new T.BufferAttribute(A,2)); g.setIndex(new T.BufferAttribute(I,1));
    return g;
  }
  const PPL_VDECL=`attribute vec2 aPS; attribute vec4 aPose; attribute vec4 aMove; attribute vec3 aC1; attribute vec3 aC2; attribute vec3 aC3; attribute vec4 aSk; attribute vec2 aOff;
    uniform vec4 uBird; varying vec4 vPC;
    vec2 acwR(vec2 v, float a){ float c=cos(a), s=sin(a); return vec2(c*v.x-s*v.y, s*v.x+c*v.y); }
  `;
  // (aPose: x, z, heading, ground y; aMove: walk length (0: stays put), speed, phase 0..1, pose; aSk: skin rgb, scale)
  const PPL_VTX=`{
    float pose=aMove.w, L=aMove.x, ph=aMove.z, hd=aPose.z; vec2 dir=vec2(sin(hd),cos(hd)), pos=aPose.xy;
    float d=uT*aMove.y+ph*L*2.0, walk=step(0.5,pose)*step(pose,1.5);
    if(L>0.5){ float u=mod(d, 2.0*L); float s=u<L ? u : 2.0*L-u; pos=aPose.xy+dir*s; if(u>=L) hd+=3.14159; }
    { vec2 dc=vec2(sin(hd),cos(hd)); pos+=dc*aOff.x+vec2(dc.y,-dc.x)*aOff.y; }
    float wph=d/6.5, legA=0.0, armA=0.0, armZ=0.0, armZL=0.0, bodyY=0.0, lie=0.0;
    if(walk>0.5){ legA=sin(wph)*0.6; armA=-sin(wph)*0.5; bodyY=abs(cos(wph))*0.9; }
    float sit=step(1.5,pose)*step(pose,2.5);
    if(sit>0.5){ legA=-1.45; bodyY=-16.5; armA=-0.35; }
    if(pose>2.5 && pose<3.5){ armZ=2.5+0.35*sin(uT*9.0+ph*30.0); }                                       // waving
    if(pose>3.5 && pose<4.5){ bodyY=-27.0+sin(uT*2.0+ph*40.0)*1.2; armA=sin(uT*2.6+ph*17.0)*2.6; pos+=dir*sin(uT*0.15+ph*50.0)*24.0; }   // swimming
    if(pose>4.5 && pose<5.5){ bodyY=abs(sin(uT*5.0+ph*31.0))*7.0; armZ=1.1+0.5*sin(uT*10.0+ph*3.0); armZL=-armZ; legA=sin(uT*10.0+ph*9.0)*0.4; }   // playing
    if(pose>5.5){ lie=1.0; }                                                                                // lying in the sun
    // the bird: everyone near turns to it; the ones standing or sitting close by point up at it
    // the crowd parts for the lens: whoever stands on the line from the camera to the bird steps aside off it (only where that
    // line runs at body height, so from the air nobody moves)
    { vec3 ab=uBird.xyz+vec3(0.0,6.0,0.0)-cameraPosition; float L2=max(dot(ab,ab),1.0); vec3 q=vec3(pos.x, aPose.w+22.0, pos.y);
      float t=clamp(dot(q-cameraPosition,ab)/L2,0.0,1.0); vec3 cq=cameraPosition+ab*t; vec2 dxz=q.xz-cq.xz; float dd=length(dxz);
      float hq=cq.y-aPose.w, R=26.0*uBird.w*smoothstep(-14.0,-4.0,hq)*(1.0-smoothstep(44.0,58.0,hq));
      if(dd<R){ vec2 side=dd>0.05 ? dxz/dd : normalize(vec2(-ab.z,ab.x)+vec2(1e-4)); pos+=side*(R-dd); }
      // and nobody treads on a bird standing on the boards: they leave it a ring of room
      vec2 fb=pos-uBird.xz; float fd=length(fb), RB=30.0*uBird.w*(1.0-smoothstep(8.0,20.0,abs(uBird.y-aPose.w)));
      if(fd<RB) pos+=(fd>0.05 ? fb/fd : vec2(1.0,0.0))*(RB-fd); }
    vec3 wp0=vec3(pos.x, aPose.w, pos.y), tb=uBird.xyz-wp0; float bd=length(tb.xz);
    float look=uBird.w*(1.0-smoothstep(170.0,280.0,length(tb)))*(1.0-lie);
    float rel=atan(tb.x,tb.z)-hd; rel=mod(rel+3.14159,6.28318)-3.14159;
    float headY=mix(0.4*sin(uT*0.37+ph*13.0)*(1.0-walk*0.6), clamp(rel,-1.35,1.35), look);
    float headP=-clamp(atan(tb.y-38.0, max(bd,1.0)),-0.2,0.7)*look;
    float pt=look*(1.0-walk)*(1.0-smoothstep(70.0,150.0,length(tb)))*step(0.45,fract(ph*7.0))*step(pose,2.5);
    if(pt>0.01){ armA=mix(armA,-2.5,pt); }
    vec3 p=bp, n=hn; float part=aPS.x;
    if(part>0.5 && part<2.5){ float a=sit>0.5 ? legA : (part<1.5 ? legA : -legA); p.y-=19.0; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.y+=19.0; }
    else if(part>2.5 && part<4.5){ float a=part<3.5 ? -armA : armA; float z=part<3.5 ? armZL : armZ; if(pt>0.01 && part>3.5) a=armA;
      p.y-=31.5; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); float sx=part<3.5?-5.6:5.6; p.x-=sx; p.xy=acwR(p.xy,z); n.xy=acwR(n.xy,z); p.x+=sx; p.y+=31.5; }
    else if(part>4.5){ p.y-=33.5; p.yz=acwR(p.yz,headP); p.xz=acwR(p.xz,-headY); n.xz=acwR(n.xz,-headY); p.y+=33.5; }
    p.y+=bodyY;
    if(lie>0.5){ p.yz=vec2(p.z, -p.y); n.yz=vec2(n.z,-n.y); p.y+=3.0; }
    p*=aSk.w*smoothstep(32.0,78.0,length(cameraPosition-wp0-vec3(0.0,22.0,0.0)));   // (one who comes right up to the lens steps out of the picture, rather than fill it)
    p.xz=acwR(p.xz,-hd); n.xz=acwR(n.xz,-hd);
    bp=p+wp0; hn=n;
    float sl=aPS.y; vec3 sk=aSk.rgb;
    vPC=vec4(sl<0.5 ? sk : sl<1.5 ? aC1 : sl<2.5 ? aC2 : sl<3.5 ? aC3 : sl<4.5 ? vec3(0.03,0.025,0.03) : sl<5.5 ? aC2*0.6+vec3(0.15,0.02,0.02) : aC1, sl>5.5 ? 1.0 : 0.0);
  }`;
  function pplMats(){
    if(PPL.mf) return;
    PPL.u={ uBird:{value:new T.Vector4(0,0,0,0)} };
    PPL.mf=mat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX, fdecl:'varying vec4 vPC;\n', frag:`{ vec3 c=vPC.rgb; c=mix(c, ${bwG3(BW.CREAM)}, vPC.a*step(0.5,fract(vSW.y/2.6))); c*=mix(vec3(1.0), vec3(0.74,0.64,0.6), uNight); diffuseColor.rgb=c; }`});   // (at night: under the lamps, warm and lower)
    PPL.mi=inkMat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX, inkW:0.9, ink:0.0022, inkMax:3.2, inkMin:0.12});
  }
  const SKIN=[0xf2cca6,0xe8b890,0xd8a27c,0xb87e5a,0x8a5a3e,0x6a432e];
  const DRESS=[0xf0b8a8,0xb8dcc4,0xc8b8e0,0xf6eee0,0xa8c8e8,0xf2d88a,0xe89898,0xf3e3c0,0x9fd8bc];
  const SUIT=[0xf3e3c0,0xe8dcc8,0x2c3a6b,0x6a6a7a,0x8a6a4a,0xf6eee0,0x4a5a7a,0xc8b8a0];
  const TROU=[0xf6eee0,0xe8dcc8,0x6a6a7a,0x2c3a6b,0x8a7a6a,0xf3e3c0];
  const CLOCHE=[0x2c3a6b,0xd6452f,0x141016,0xf3e3c0,0x7a5a8a,0x1d5f63,0xe6a83a];
  const SUITB=[0x1c2448,0x141016,0xa3301f,0x1d5f63,0x2c3a6b];
  // one record per person; the kind picks the mesh
  function person(kind, x, z, hd, y, L, sp, pose, o){
    o=o||{}; if(NOW() && NOW_KIND[kind]) kind=NOW_KIND[kind]();   // (today's crowd: the same places, today's clothes)
    const r={kind, x, z, hd, y, L:L||0, sp:sp||0, ph:o.ph!=null?o.ph:rnd(), pose:pose||0, sc:o.sc||R1(0.94,1.06)*((kind==='kid'||kind==='nkid')?0.62:1), say:o.say||null, off:o.off||[0,0]};
    const C=(h)=>{ const q=bwLin(h); return [q.r,q.g,q.b]; };
    if(kind.charAt(0)==='n') personColsNow(r, kind, o, C);
    else if(kind==='woman'){ r.c1=C(o.c1||PICK(DRESS)); r.c2=C(0xe8c8a8); r.c3=C(o.c3||PICK(CLOCHE)); }
    else if(kind==='bather'){ r.c1=C(PICK(SUITB)); r.c2=C(PICK(SUITB)); r.c3=C(PICK([0xd6452f,0xf6eee0,0xe6a83a,0x2f9a92,0x141016])); }
    else if(kind==='guard'){ r.c1=C(0xd6452f); r.c2=C(0xd6452f); r.c3=C(0xf6eee0); }
    else if(kind==='kid'){ r.c1=C(PICK([0xf6eee0,0xf6eee0,0xa8c8e8,0xf0b8a8])); r.c2=C(PICK([0x2c3a6b,0xf6eee0,0x6a6a7a])); r.c3=C(0xf6eee0); }
    else { r.c1=C(o.c1||PICK(SUIT)); r.c2=C(o.c2||PICK(TROU)); r.c3=C(o.c3||(rnd()<0.72?0xe8c878:PICK([0x6a6a7a,0x8a6a4a,0x3a3440]))); }
    r.sk=C(PICK(SKIN)); PPL.rec.push(r); return r;
  }
  // where everyone is right now (the shader's walk, in the page): for the speech bubbles and the sights
  function pplPos(r, out){ let x=r.x, z=r.z, hd=r.hd;
    if(r.L>0.5){ const d=W.t*r.sp+r.ph*r.L*2, u=((d%(2*r.L))+2*r.L)%(2*r.L), s=u<r.L?u:2*r.L-u; x=r.x+Math.sin(r.hd)*s; z=r.z+Math.cos(r.hd)*s; if(u>=r.L) hd+=Math.PI; }
    if(r.off[0]||r.off[1]){ const sx=Math.sin(hd), cz=Math.cos(hd); x+=sx*r.off[0]+cz*r.off[1]; z+=cz*r.off[0]-sx*r.off[1]; }
    if(r.pose===4){ x+=Math.sin(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; z+=Math.cos(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; }
    out.x=x; out.z=z; out.hd=hd; out.y=r.y+(r.pose===2?-16.5:r.pose===4?-27:r.pose===6?-34:0)*r.sc; return out; }
  // the crowd, placed
  function buildPeople(){
    const Q=W.quality, A=MAP, Y=A.DECK_Y, K=()=>{ const q=rnd(); return q<0.45?'man':q<0.9?'woman':'kid'; };
    // (a beat that stays on its own ground: along the heading from where they start, never past lo or hi)
    const fitX=(x,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.sin(e)>0 ? hi-x : x-lo)), fitZ=(z,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.cos(e)>0 ? hi-z : z-lo));
    // the boardwalk: strollers both ways, idlers at the rail, sitters on the benches
    for(let i=0;i<1300*Q;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80), z=R1(30,268), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(240,1600),A.BW_X0+40,A.BW_X1-40);
      const r=person(K(), x, z, e, Y, L, R1(13,22), 1); r.where='bw'; }
    for(let i=0;i<260*Q;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80); if(onPier(x,A.BW_Z1+5)) continue; const r=person(K(), x, A.BW_Z1-R1(14,24), R1(-0.5,0.5), Y, 0, 0, rnd()<0.08?3:0); r.where='rail'; }
    for(const [bx,bz] of W.benches){ if(rnd()<0.3) continue; for(const dx of [-11,11]) if(rnd()<0.75){ const r=person(K(), bx+dx, bz+2, 0, Y+9, 0, 0, 2); r.where='bench'; } }
    // the rolling chairs: a wicker chair for two, pushed along the boards; its riders sit in it and go where it goes
    W.chairs=[]; for(let i=0;i<70*Q;i++){ const x=R1(A.BW_X0+200, A.BW_X1-200), z=R1(70,230), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(600,2400),A.BW_X0+60,A.BW_X1-60), sp=R1(16,22), ph=rnd();
      W.chairs.push({x, z, hd:e, L, sp, ph}); const pu=person('man', x, z, e, Y, L, sp, 1, {ph, c1:0x2c3a6b, c2:0x2c3a6b, c3:0x2c3a6b}); pu.where='chair';
      for(const s of [-5,5]){ const r=person(rnd()<0.5?'woman':'man', x, z, e, Y+17, L, sp, 2, {ph, off:[24,s]}); r.where='chair'; } }
    // the beach: under the umbrellas, on the blankets, in the sun; children at play; walkers by the water; bathers in the surf
    for(const [ux,uy,uz] of W.umbrellas){ const n=RI(0,3); for(let k=0;k<n;k++){ const a=R1(0,6.28), d=R1(8,30), x=ux+Math.cos(a)*d, z=uz+Math.sin(a)*d, q=rnd();
      const kind=q<0.4?'bather':q<0.75?'woman':q<0.9?'man':'kid', pose=kind==='kid'?5:(rnd()<0.6?2:rnd()<0.5?6:0);
      const r=person(kind, x, z, R1(-0.6,0.6), sandY(x,z), 0, 0, pose); r.where='beach'; } }
    for(let i=0;i<320*Q;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=R1(sz-60, sz+180), y=Math.max(-12, sandY(x,z));
      const r=person(rnd()<0.85?'bather':'kid', x, z, R1(-1,1)+(rnd()<0.5?0:Math.PI), y, 0, 0, z>sz+50?4:(rnd()<0.4?5:0)); r.where='surf'; }
    for(let i=0;i<180*Q;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=sz-R1(10,60), e=rnd()<0.5?Math.PI/2:-Math.PI/2;
      const r=person(rnd()<0.5?'bather':K(), x, z, e, sandY(x,z), R1(120,320), R1(10,16), 1); r.where='shore'; }
    for(const [gx,gy,gz] of W.guards){ const r=person('guard', gx, gz, 0, gy+71, 0, 0, 2); r.where='guard'; r.say='guard'; const r2=person('guard', gx+70, gz+30, 0.3, gy, 0, 0, 0); r2.where='guard'; r2.say='guard'; }
    // the piers: strollers out and back; the grandstand at the diving horse; anglers at the end of the Ocean Pier
    for(const p of PIERS){ for(let i=0;i<(p.z1-A.BW_Z1)/9*Q;i++){ const x=p.x+R1(-p.w/2+30, p.w/2-30), z=R1(A.BW_Z1+20, p.z1-120), e=rnd()<0.5?0:Math.PI;
      const r=person(K(), x, z, e, Y, fitZ(z,e,R1(150,700),A.BW_Z1+10,p.z1-40), R1(12,20), 1); r.where='pier'; } }
    if(!NOW()){ const p=PIER('grand'); for(let row=0;row<3;row++) for(let i=0;i<26;i++){ if(rnd()<0.18) continue; const r=person(K(), p.x-150+i*12, 2490-row*30, 0, Y+9.5+row*12, 0, 0, 2); r.where='stand'; r.say='horse'; } }
    if(W.anglers){ const [ax,az]=W.anglers, p=PIER('wheel'); for(let i=0;i<18;i++){ const x=ax+R1(-p.w/2+20,p.w/2-20), r=person('man', x, az+R1(-10,20), R1(-0.3,0.3), Y, 0, 0, 0, {c1:PICK([0x8a6a4a,0x6a6a7a,0x3d5a6a]), c3:0x6a6a7a}); r.where='angler'; r.say='angler'; } }
    // the town: along the sidewalks of the avenues and up the streets
    for(let i=0;i<520*Q;i++){ const q=rnd(); let x, z, e, L;
      if(q<0.7){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]); x=R1(A.X0+900, A.INLET_X-400); z=av+(rnd()<0.5?-1:1)*(A.AVE_W/2+14); e=rnd()<0.5?Math.PI/2:-Math.PI/2; L=fitX(x,e,R1(200,900),A.X0+500,A.INLET_X-200); }
      else { const k=RI(Math.floor((A.X0+900)/A.STREET), Math.floor((A.INLET_X-400)/A.STREET)); x=k*A.STREET+(rnd()<0.5?-1:1)*56; z=R1(A.ARCTIC, -190); e=rnd()<0.5?0:Math.PI; L=fitZ(z,e,R1(150,500),A.ARCTIC-200,-170); }
      const r=person(K(), x, z, e, A.TOWN_Y, L, R1(12,20), 1); r.where='town'; }
    // the meshes: one per kind per stretch of the shore, each with its own bounds so what is out of sight is not drawn
    pplMats(); const by=new Map();
    for(const r of PPL.rec){ const k=r.kind+':'+Math.floor(r.x/2600); let a=by.get(k); if(!a){ a=[]; by.set(k,a); } a.push(r); }
    const geos={}; for(const kind of new Set(PPL.rec.map(r=>r.kind))) geos[kind]=personGeo(kind);
    for(const [k,list] of by){ const kind=k.split(':')[0], base=geos[kind], g=new T.InstancedBufferGeometry(); g.index=base.index;
      for(const a of ['position','normal','aPS']) g.setAttribute(a, base.getAttribute(a));
      const n=list.length, Of=new Float32Array(n*2), Po=new Float32Array(n*4), Mo=new Float32Array(n*4), c1=new Float32Array(n*3), c2=new Float32Array(n*3), c3=new Float32Array(n*3), sk=new Float32Array(n*4);
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,r.sp,r.ph,r.pose],i*4); c1.set(r.c1,i*3); c2.set(r.c2,i*3); c3.set(r.c3,i*3); sk.set([r.sk[0],r.sk[1],r.sk[2],r.sc],i*4); Of.set(r.off,i*2);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:0, ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:0;
        x0=Math.min(x0,r.x-ex-40); x1=Math.max(x1,r.x+ex+40); z0=Math.min(z0,r.z-ez-40); z1=Math.max(z1,r.z+ez+40); y0=Math.min(y0,r.y-30); y1=Math.max(y1,r.y+50); });
      const IA=(arr,sz)=>new T.InstancedBufferAttribute(arr,sz);
      g.setAttribute('aPose',IA(Po,4)); g.setAttribute('aMove',IA(Mo,4)); g.setAttribute('aC1',IA(c1,3)); g.setAttribute('aC2',IA(c2,3)); g.setAttribute('aC3',IA(c3,3)); g.setAttribute('aSk',IA(sk,4)); g.setAttribute('aOff',IA(Of,2));
      g.instanceCount=n; g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2), Math.hypot(x1-x0,y1-y0,z1-z0)/2+60);
      const m=new T.Mesh(g, PPL.mf); m.name='acw-ppl-'+k; add(m);
      const hg=new T.InstancedBufferGeometry(); hg.index=base.index; const hb=PPL.hullBase&&PPL.hullBase[kind] || (PPL.hullBase=PPL.hullBase||{}, PPL.hullBase[kind]=hanaHullGeo(base));
      for(const a of ['position','normal','aPS']) hg.setAttribute(a, hb.getAttribute(a)); for(const a of ['aPose','aMove','aC1','aC2','aC3','aSk','aOff']) hg.setAttribute(a, g.getAttribute(a));
      hg.instanceCount=n; hg.boundingSphere=g.boundingSphere.clone();
      const h=new T.Mesh(hg, PPL.mi); h.name=m.name+'-ink'; add(h); PPL.meshes.push(m,h); }
    W.stats.people=PPL.rec.length;
  }
  // the rolling chairs themselves (wicker, a hood, two wheels and a push bar), moved along with the people in them
  function buildChairs(){
    if(!W.chairs || !W.chairs.length) return;
    const g=bwMerge([{g:new T.BoxGeometry(22,12,14), m:bwM(0,14,0,1), c:0xd8b070}, {g:new T.BoxGeometry(22,22,3), m:bwM(0,25,-7,1), c:0xd8b070},
      {g:new T.SphereGeometry(12,10,6,0,Math.PI,0,Math.PI/2), m:bwM(0,36,-4,1,1,1,0,Math.PI/2,0), c:0x2c3a6b},
      {g:new T.CylinderGeometry(9,9,2,12), m:bwM(-12,9,0,1,1,1,0,0,Math.PI/2), c:0x3a3440}, {g:new T.CylinderGeometry(9,9,2,12), m:bwM(12,9,0,1,1,1,0,0,Math.PI/2), c:0x3a3440},
      {g:new T.CylinderGeometry(4,4,2,8), m:bwM(0,4,12,1,1,1,0,0,Math.PI/2), c:0x3a3440}, {g:new T.BoxGeometry(18,2,2), m:bwM(0,26,-16,1), c:0x6a4a30}]);
    const list=W.chairs.map(c=>({x:c.x, y:MAP.DECK_Y, z:c.z, s:1, ry:c.hd, c:0xffffff}));
    W.chairB=batch(g, list, {key:'chair', noCull:true, noChunk:true});
    W.anim.push(()=>{ const d=new T.Object3D(), B=W.chairB; W.chairs.forEach((c,i)=>{ const u=((W.t*c.sp+c.ph*c.L*2)%(2*c.L)+2*c.L)%(2*c.L), s=u<c.L?u:2*c.L-u, hd=c.hd+(u>=c.L?Math.PI:0);
        d.position.set(c.x+Math.sin(c.hd)*s+Math.sin(hd)*20, MAP.DECK_Y, c.z+Math.cos(c.hd)*s+Math.cos(hd)*20); d.rotation.set(0,hd,0); d.updateMatrix(); B.m.setMatrixAt(i,d.matrix); }); B.m.instanceMatrix.needsUpdate=true; });
  }
