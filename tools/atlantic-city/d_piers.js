
  // ---------- THE PIERS: an arch at each one's foot; the ballroom, the theatre and the diving horse on the Grand; the hippodrome; the wheel and the carousel ----------
  const PIER=k=>PIERS.find(p=>p.id===k);
  function pierArch(p, sub){
    const L=[], Y=MAP.DECK_Y, z=MAP.BW_Z1+20, hw=p.w/2-14, c=BW.CREAM, r=BW.RED;
    P_.box(L,p.x-hw-30,p.x-hw+30,Y,Y+190,z-30,z+30,c,0); P_.box(L,p.x+hw-30,p.x+hw+30,Y,Y+190,z-30,z+30,c,0);
    P_.dome(L,p.x-hw,Y+190,z,34,1.2,r); P_.dome(L,p.x+hw,Y+190,z,34,1.2,r);
    P_.box(L,p.x-hw,p.x+hw,Y+140,Y+176,z-10,z+10,r,0);
    winMesh(L,{name:'acw-arch'});
    SIGN_ROWS.push({x:p.x, y:Y+158, z:z-12, w:hw*2-70, h:34, ry:Math.PI, slot:signSlot(p.name,{bg:'#d6452f',fg:'#f6eee0',font:'Monoton'}), bulbs:1});
    if(sub) hfHang(p.x-hw*0.75,p.x+hw*0.75,z-13,z-9,Y+130,Y+106,2);   // (the board hangs under the beam; below it a bird goes through)
    if(sub) SIGN_ROWS.push({x:p.x, y:Y+118, z:z-12, w:hw*1.5, h:24, ry:Math.PI, slot:signSlot(sub,{bg:'#f3e3c0',fg:'#2c3a6b'}), bulbs:0});
  }
  function buildPiers(){
    if(NOW()) return buildPiersNow();
    const Y=MAP.DECK_Y;
    // the Grand Pier: an arch, the ballroom under its barrel roof, the theatre, and the diving horse at the end
    { const p=PIER('grand'); pierArch(p,'DIVING HORSE TWICE DAILY');
      const L=[], hw=120;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+110,560,1240,BW.WHITE,2);
      L.push({g:new T.CylinderGeometry(hw,hw,680,24,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2), m:bwM(p.x,Y+110,900,1,0.55,1), c:BW.RED}); hfBox(p.x-hw,p.x+hw,560,1240,Y+176,1,true);
      P_.box(L,p.x-hw-10,p.x+hw+10,Y+104,Y+112,550,1250,BW.CREAM,0);
      P_.box(L,p.x-110,p.x+110,Y,Y+100,1420,1920,0xf0dcc0,2); P_.gable(L,p.x,Y+100,1670,230,510,70,0x2c3a6b,0);
      winMesh(L,{name:'acw-ballroom'});
      SIGN_ROWS.push({x:p.x, y:Y+160, z:556, w:200, h:40, ry:Math.PI, slot:signSlot('BALLROOM',{bg:'#141016',fg:'#f0c050',font:'Monoton'}), bulbs:1});
      SIGN_ROWS.push({x:p.x, y:Y+80, z:1418, w:200, h:30, ry:Math.PI, slot:signSlot('VAUDEVILLE • PICTURES',{bg:'#2c3a6b',fg:'#f3e3c0'}), bulbs:1});
      W.ballroom=[p.x, Y+60, 900];
      // the diving horse: a lattice tower, a ramp up its back, the tank at its foot, a grandstand facing it
      const tz=2830, tx=p.x, top=Y+170, posts=[];
      for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) posts.push(bwStick([tx+a*22,Y,tz+b*22],[tx+a*14,top,tz+b*14],5,BW.WHITE));
      for(let k=1;k<6;k++){ const yy=Y+k*top/6-Y*k/6; for(const [a,b,c2,d] of [[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]){ const s1=22-8*k/6; posts.push(bwStick([tx+a*s1,Y+(top-Y)*k/6,tz+b*s1],[tx+c2*s1,Y+(top-Y)*k/6,tz+d*s1],2.4,BW.WHITE)); } }
      posts.push(bwStick([tx+80,Y,2940],[tx+18,top,tz+16],8,BW.WOOD));
      batch(bwGeo('boxc'), posts, {key:'lattice'});
      const TL=[]; P_.box(TL,tx-26,tx+26,top,top+5,tz-26,tz+30,BW.WOOD,0); P_.cyl(TL,tx,Y,tz-150,52,46,0x2c3a6b,0,24);
      P_.box(TL,tx-160,tx+160,Y,Y+12,2460,2520,BW.WOOD,0); P_.box(TL,tx-160,tx+160,Y+12,Y+24,2430,2490,BW.WOOD,0); P_.box(TL,tx-160,tx+160,Y+24,Y+36,2400,2460,BW.WOOD,0);
      winMesh(TL,{name:'acw-horse-tank'});
      const water=new T.Mesh(new T.CircleGeometry(48,24).rotateX(-Math.PI/2), mat({key:'tankw', cel:false, frag:`{ diffuseColor.rgb=mix(${bwG3(0x4ab6c2)}, ${bwG3(0x1a3466)}, uNight)*(0.92+0.08*sin(length(vSW.xz-vec2(${tx.toFixed(1)},${(tz-150).toFixed(1)}))*0.4-uT*6.0)); }`}));
      water.position.set(tx, Y+44, tz-150); add(water);
      SIGN_ROWS.push({x:tx, y:top+40, z:tz-30, w:110, h:30, ry:Math.PI, slot:signSlot('THE DIVING HORSE',{bg:'#d6452f',fg:'#f6eee0'}), bulbs:1});
      W.horseRig={tx, tz, top, tankY:Y+44, tankZ:tz-150, foot:[tx+80,Y,2940]};
      W.horse=diveHorse(); add(W.horse.g); }
    // the Hippodrome Pier: a great domed hall
    pierHipp(PIER('hipp'), false);
    // the Ocean Pier: booths, the carousel, the wheel, the anglers at its end
    { const p=PIER('wheel'); pierArch(p,'RIDES • GAMES • FISHING');
      const B=[], bc=[BW.RED,BW.TEAL,BW.MUST,0x2c3a6b,BW.PINK];
      for(let z=420; z<820; z+=80) for(const sx of [-1,1]){ const c=PICK(bc), L=[]; B.push({x:p.x+sx*90, y:Y, z, s:60, sy:50, sz:70, c}); hfBox(p.x+sx*90-30,p.x+sx*90+30,z-35,z+35,Y+50,1); }
      batch(bwGeo('box'), B, {key:'booth', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5,fract((vSW.x+vSW.z)/10.0))*step(vSW.y,${(Y+18).toFixed(1)})); }`});
      { const G=B.map(b=>({x:b.x, y:b.y+50, z:b.z, s:b.s+6, sy:22, sz:b.sz+6, c:BW.CREAM})); batch(bwGeo('gable'), G, {key:'roof'}); hfDrawn([[bwGeo('gable'), G]], true); }
      buildCarousel(p.x, 960); buildWheel(p.x, 1480); W.anglers=[p.x, p.z1-40]; }
  }
  // the Hippodrome Pier: a great domed hall (today a concert hall, the same dome)
  function pierHipp(p, now){
    const Y=MAP.DECK_Y; if(now) pierArchNow(p,'LIVE MUSIC • COMEDY • SHOWS'); else pierArch(p,'HIPPODROME • CIRCUS & REVUE');
    { const L=[], hw=110;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+130,700,1600,BW.CREAM,2); P_.box(L,p.x-hw-8,p.x+hw+8,Y+130,Y+142,692,1608,0xc4704a,0);
      P_.cyl(L,p.x,Y+142,1150,120,50,BW.CREAM,0,24); P_.dome(L,p.x,Y+192,1150,124,0.9,0x6aa890); P_.cyl(L,p.x,Y+300,1150,20,40,BW.CREAM,4,10); P_.dome(L,p.x,Y+340,1150,22,1.2,0xc4704a);
      for(const sx of [-1,1]){ P_.box(L,p.x+sx*hw-30,p.x+sx*hw+30,Y,Y+210,680,740,BW.CREAM,4); P_.dome(L,p.x+sx*hw,Y+210,710,32,1.3,0x6aa890); }
      winMesh(L,{name:'acw-hipp'}); W.hipp=[p.x,Y+300,1150];
      SIGN_ROWS.push({x:p.x, y:Y+170, z:676, w:180, h:34, ry:Math.PI, slot:signSlot(now?'HIPPODROME HALL':'HIPPODROME',now?{bg:'#141016',fg:'#6fe8ff',font:'Anton'}:{bg:'#1d5f63',fg:'#f0c050',font:'Monoton'}), bulbs:now?0:1}); }
  }
  // the diving horse and his rider (a white horse, a girl in a red bathing suit), animated on the pier's clock (horseTick)
  function horseGeo(col, mane){
    return bwMerge([{g:new T.SphereGeometry(1,14,10), m:bwM(0,30,0,10,10,20), c:col},
      {g:new T.CylinderGeometry(4.5,6.5,22,10), m:bwM(0,41,18,1,1,1,-0.7,0,0), c:col}, {g:new T.BoxGeometry(8,8,17), m:bwM(0,50,27,1,1,1,0.35,0,0), c:col},
      {g:new T.BoxGeometry(3,12,4), m:bwM(0,48,13,1,1,1,-0.7,0,0), c:mane},
      ...[[-5,-12],[5,-12],[-5,12],[5,12]].map(([lx,lz])=>({g:new T.CylinderGeometry(2.2,1.8,24,8), m:bwM(lx,12,lz,1), c:col})),
      ...[[-5,-12],[5,-12],[-5,12],[5,12]].map(([lx,lz])=>({g:new T.CylinderGeometry(2.4,2.4,3,8), m:bwM(lx,1.5,lz,1), c:0x3a3440})),
      {g:new T.CylinderGeometry(1.4,3,16,6), m:bwM(0,26,-22,1,1,1,0.6,0,0), c:mane}]);
  }
  function diveHorse(){
    const g=new T.Group(); g.add(solid(horseGeo(0xf6eee0,0x9c93b4), 0xffffff, {}));
    const r=solid(bwMerge([{g:new T.CylinderGeometry(3.5,4,13,8), m:bwM(0,46.5,4,1), c:BW.RED}, {g:new T.SphereGeometry(4,10,8), m:bwM(0,57,4,1), c:0xf0c8a0}, {g:new T.SphereGeometry(4.3,10,6,0,Math.PI*2,0,Math.PI/2), m:bwM(0,58,4,1), c:BW.WHITE},
      {g:new T.CylinderGeometry(1.5,1.5,14,6), m:bwM(-5,38,6,1,1,1,1.2,0,0.3), c:0xf0c8a0}, {g:new T.CylinderGeometry(1.5,1.5,14,6), m:bwM(5,38,6,1,1,1,1.2,0,-0.3), c:0xf0c8a0}]), 0xffffff, {});
    g.add(r); g.scale.setScalar(1.1); return {g, t:0, ph:'wait'};
  }
  const HORSE_T=72;   // one show: wait, the climb, a pause up top, the dive, the swim out, the walk back
  function horseTick(dt){
    const H=W.horse, R=W.horseRig; if(!H) return; const t=(W.t+20)%HORSE_T, g=H.g, Y=MAP.DECK_Y;
    let ph='wait';
    if(t<22){ g.position.set(R.foot[0]+20, Y, R.foot[2]-10); g.rotation.set(0, Math.PI+0.3, 0); }
    else if(t<34){ const k=(t-22)/12; g.position.set(lerp(R.foot[0],R.tx+16,k), lerp(Y,R.top+5,k), lerp(R.foot[2],R.tz+16,k)); g.rotation.set(-0.5, Math.atan2(R.tx-R.foot[0], R.tz-R.foot[2]), 0); ph='climb'; g.position.y+=Math.abs(Math.sin(t*9))*2; }
    else if(t<41){ g.position.set(R.tx, R.top+5, R.tz-6); g.rotation.set(0, Math.PI, 0); ph='top'; }
    else if(t<42.8){ const k=(t-41)/1.8; g.position.set(R.tx, lerp(R.top+5, R.tankY-30, k*k), lerp(R.tz-10, R.tankZ, Math.sin(k*1.5708))); g.rotation.set(-0.3-1.0*k, Math.PI, 0); ph='dive';
      if(!H.splash && k>0.97){ H.splash=true; burst(R.tx, R.tankY+4, R.tankZ, 0xeaf6ff, 40, 90, 0.9, 7); burst(R.tx, R.tankY+4, R.tankZ, 0xffffff, 24, 60, 0.7, 5); W.horseSplashT=W.t; } }
    else if(t<50){ g.position.set(R.tx+30, R.tankY-26+Math.min(1,(t-42.8)/3)*20, R.tankZ); g.rotation.set(0, Math.PI*0.5, 0); ph='swim'; }
    else { const k=Math.min(1,(t-50)/18); g.position.set(lerp(R.tx+60,R.foot[0]+20,k), Y, lerp(R.tankZ,R.foot[2]-10,k)); g.rotation.set(0, Math.atan2(R.foot[0]-R.tx, R.foot[2]-R.tankZ), 0); g.position.y+=Math.abs(Math.sin(t*7))*1.5; ph='walk'; }
    if(ph!=='dive') H.splash=false; H.ph=ph;
  }
  // the carousel: a striped tent of a roof over a turning ring of horses that ride up and down
  function buildCarousel(x, z){
    const Y=MAP.DECK_Y, L=[];
    P_.cyl(L,x,Y,z,120,8,BW.CREAM,0,28); P_.cyl(L,x,Y+8,z,14,82,BW.GOLD,0,12); P_.cyl(L,x,Y+90,z,128,14,BW.RED,0,28);
    winMesh(L,{name:'acw-carousel'});
    const roof=solid(new T.ConeGeometry(134,70,28,1).translate(0,35,0), 0xffffff, {key:'stripes', frag:`{ float a=atan(vSW.z-(${z.toFixed(1)}), vSW.x-(${x.toFixed(1)})); diffuseColor.rgb=mix(${bwG3(BW.RED)}, ${bwG3(BW.CREAM)}, step(0.5,fract(a*14.0/6.2832))); }`});
    roof.position.set(x, Y+104, z); add(roof); hfDisc(x,z,120,Y+150,1,false,Y+90); hfDisc(x,z,104,Y+90,1);   // (the horses going round are no way through)
    const fl=new T.Mesh(new T.SphereGeometry(6,8,6), mat({color:BW.GOLD})); fl.position.set(x,Y+176,z); add(fl);
    const N=12, list=[]; for(let i=0;i<N;i++) list.push({x, y:Y+8, z, s:0.7, c:PICK([BW.WHITE,0xf0c050,0xc8a0e0,0x9fd8bc,0xf0b8a8])});
    const b=batch(horseGeo(0xffffff,0x6a5a4a), list, {key:'chorse', noCull:true, noChunk:true});
    const poles=batch(bwGeo('cyl'), list.map(()=>({x, y:Y+8, z, s:2.2, sy:82, c:BW.GOLD})), {key:'cpole', noCull:true, noChunk:true, ink:false});
    W.carousel={x, z, N, b, poles, a:0}; W.anim.push(dt=>{ const C=W.carousel, d=new T.Object3D(); C.a+=dt*0.55;
      for(let i=0;i<C.N;i++){ const a=C.a+i*6.2832/C.N, r=86, hx=C.x+Math.cos(a)*r, hz=C.z+Math.sin(a)*r;
        d.position.set(hx, Y+14+Math.sin(W.t*2.4+i*1.7)*9, hz); d.rotation.set(0,-a,0); d.scale.setScalar(0.7); d.updateMatrix(); C.b.m.setMatrixAt(i,d.matrix);
        d.position.set(hx, Y+8, hz); d.rotation.set(0,0,0); d.scale.set(2.2,82,2.2); d.updateMatrix(); C.poles.m.setMatrixAt(i,d.matrix); }
      C.b.m.instanceMatrix.needsUpdate=true; C.poles.m.instanceMatrix.needsUpdate=true; });
    W.carouselAt=[x,Y+60,z];
  }
  // the wheel: two rims of bulbs on white spokes, sixteen cars that hang level as it turns
  function buildWheel(x, z, led){
    const Y=MAP.DECK_Y, R=220, hy=Y+262, G=new T.Group(); G.position.set(x,hy,z); add(G);
    const parts=[]; for(const sz of [-26,26]){ parts.push({g:new T.TorusGeometry(R,4,6,64), m:bwM(0,0,sz,1), c:BW.WHITE}); parts.push({g:new T.TorusGeometry(R*0.55,3,6,48), m:bwM(0,0,sz,1), c:BW.WHITE});
      for(let i=0;i<16;i++){ const a=i*Math.PI/8; parts.push({g:new T.BoxGeometry(3,R,3), m:bwM(Math.cos(a)*R/2, Math.sin(a)*R/2, sz, 1,1,1,0,0,a-Math.PI/2), c:BW.WHITE}); } }
    parts.push({g:new T.CylinderGeometry(14,14,70,12), m:bwM(0,0,0,1,1,1,Math.PI/2,0,0), c:BW.RED});
    const wheel=solid(bwMerge(parts), 0xffffff, led ? {key:'wheel-now', frag:wheelNowFrag(x,hy,z,R)} : {key:'wheel', frag:`{ float n=smoothstep(0.3,0.8,uNight); vec3 q=vSW-vec3(${x.toFixed(1)},${hy.toFixed(1)},${z.toFixed(1)}); float r=length(q.xy);
      float a=atan(q.y,q.x); float bulb=(1.0-step(5.5,abs(r-(${R.toFixed(1)}))))*step(0.55,fract(a*96.0/6.2832))+(1.0-step(4.0,abs(r-(${(R*0.55).toFixed(1)}))))*step(0.55,fract(a*48.0/6.2832));
      float ch=0.6+0.4*step(0.5,fract(a*8.0/6.2832-uT*0.5));
      diffuseColor.rgb=mix(diffuseColor.rgb, mix(${bwG3(0xffd890)},${bwG3(0xff9ac0)},step(0.5,fract(a*4.0/6.2832)))*3.0*ch, bulb*n); }`});
    G.add(wheel);
    const legs=[]; for(const sz of [-40,40]) for(const sx of [-1,1]) legs.push(bwStick([x+sx*150,Y,z+sz*1.6],[x,hy,z+sz],10,BW.WHITE));
    batch(bwGeo('boxc'), legs, {key:'lattice'});
    const cars=[]; for(let i=0;i<16;i++) cars.push({x, y:hy, z, s:1, c:(led?[0xff4ab0,0x2fd0e0,0xf0d040,0x7a5ae8]:[BW.RED,BW.TEAL,BW.MUST,0x2c3a6b])[i%4]});
    const cg=bwMerge([{g:new T.BoxGeometry(30,22,24), m:bwM(0,-26,0,1), c:0xffffff}, {g:new T.BoxGeometry(34,4,28), m:bwM(0,-13,0,1), c:BW.CREAM}, {g:new T.CylinderGeometry(1.2,1.2,14,6), m:bwM(0,-7,0,1), c:0x3a3440}]);
    const cb=batch(cg, cars, {key:'wcar', noCull:true, noChunk:true});
    hfDisc(x,z,40,hy+R+8,1);
    W.wheel={G, x, hy, z, R, cb, a:0}; W.wheelAt=[x,hy,z];
    W.anim.push(dt=>{ const Wh=W.wheel, d=new T.Object3D(); Wh.a+=dt*0.09; wheel.rotation.z=Wh.a;
      for(let i=0;i<16;i++){ const a=Wh.a+i*Math.PI/8; d.position.set(Wh.x+Math.cos(a)*Wh.R, Wh.hy+Math.sin(a)*Wh.R, Wh.z); d.rotation.set(0,0,Math.sin(W.t*1.3+i)*0.05); d.scale.setScalar(1); d.updateMatrix(); Wh.cb.m.setMatrixAt(i,d.matrix); }
      Wh.cb.m.instanceMatrix.needsUpdate=true; });
  }

  // ---------- LANDMARKS on land: the lighthouse at the inlet, Lucy down the shore at Margate ----------
  // its yard, on Pacific Avenue: a lawn, a brick path to the door, a low iron fence along the avenue with a gate in it. Called
  // from the town's blocks, once the row laid over it is left out: the ground there is cleared, then the tower's own put back
  function lighthouseYard(){ const YD=W.lhYard, Y=MAP.TOWN_Y, x=6150, z=-900, now=NOW(); if(!YD || !HF.h) return;
    const i0=Math.max(0,Math.floor((YD[0]-HF.X0)/HF.C)), i1=Math.min(HF.nx-1,Math.floor((YD[1]-HF.X0)/HF.C)), j0=Math.max(0,Math.floor((YD[2]-HF.Z0)/HF.C)), j1=Math.min(HF.nz-1,Math.floor((YD[3]-1-HF.Z0)/HF.C));
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++) hfClear(j*HF.nx+i);
    if(W.lhHF) W.lhHF();
    const L=[{g:new T.BoxGeometry(YD[1]-YD[0]-8,1,YD[3]-YD[2]-6), m:bwM((YD[0]+YD[1])/2,Y+0.5,(YD[2]+YD[3])/2-2,1), c:now?0x8ab070:0x9ab878},
      {g:new T.BoxGeometry(30,1.2,96), m:bwM(x,Y+0.7,-795,1), c:0xb5634a}, {g:new T.CylinderGeometry(70,70,1.1,28), m:bwM(x,Y+0.6,z,1), c:0xb5634a}];
    for(const [a,b] of [[YD[0]+4,x-20],[x+20,YD[1]-4]]){ L.push({g:new T.BoxGeometry(b-a,2,2), m:bwM((a+b)/2,Y+14,-750,1), c:0x2a2438}, {g:new T.BoxGeometry(b-a,2,2), m:bwM((a+b)/2,Y+4,-750,1), c:0x2a2438});
      for(let q=a;q<=b;q+=10) L.push({g:new T.BoxGeometry(1.4,17,1.4), m:bwM(q,Y+8.5,-750,1), c:0x2a2438}); hfBox(a,b,-752,-748,Y+15,2); }
    for(const s of [-1,1]) L.push({g:new T.BoxGeometry(6,24,6), m:bwM(x+s*22,Y+12,-750,1), c:0xf0dcc0}, {g:new T.SphereGeometry(4,8,6), m:bwM(x+s*22,Y+27,-750,1), c:0xf0dcc0});
    add(solid(bwMerge(L), 0xffffff, {key:'lhyard', inkW:0.9})); }
  function buildLighthouse(){
    const x=6150, z=-900, Y=MAP.TOWN_Y, H=560, L=[];
    L.push({g:new T.CylinderGeometry(36,60,H,20,8), m:bwM(x,Y+H/2,z,1), c:0xf2d27a});   // (yellow, a black band, yellow: its colours from the 1900s on, and again today)
    P_.cyl(L,x,Y+H,z,52,10,0x3a3440,0,20); P_.cyl(L,x,Y+H+10,z,30,48,0xfff0c0,0,16); P_.dome(L,x,Y+H+58,z,34,0.8,0x3a3440); P_.spire(L,x,Y+H+84,z,4,26,0x3a3440);
    P_.box(L,x-150,x-40,Y,Y+90,z-60,z+60,0xf0dcc0,1); P_.gable(L,x-95,Y+90,z,120,130,60,0x8a3a3a,0);
    hfDisc(x,z,56,Y+H+10,1);
    const m=winMesh(L,{name:'acw-lighthouse'});
    m.material.onBeforeCompile=(sh=>{ const f=m.material.onBeforeCompile; return s2=>{ f(s2); s2.fragmentShader=s2.fragmentShader.replace('diffuseColor.rgb=c; }', `diffuseColor.rgb=c; }
      if(length(vSW.xz-vec2(${x.toFixed(1)},${z.toFixed(1)}))<62.0 && vSW.y>${(Y+20).toFixed(1)} && vSW.y<${(Y+H).toFixed(1)}){ float b=step(${(Y+H*0.38).toFixed(1)},vSW.y)*step(vSW.y,${(Y+H*0.62).toFixed(1)}); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0x2a2438)}, b); }
      if(vSW.y>${(Y+H+10).toFixed(1)} && vSW.y<${(Y+H+58).toFixed(1)}) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xffe090)}*3.5, smoothstep(0.2,0.8,uNight));`); }; })();
    m.material.customProgramCacheKey=()=>'acw-lighthouse';
    // the beam: two long pale cones turning at night
    const bm=new T.MeshBasicMaterial({color:0xfff0c0, vertexColors:true, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false});
    const beam=new T.Group(); beam.position.set(x, Y+H+34, z); add(beam);
    // (each cone fades out along its length, from the lamp to nothing: added light, so a darker vertex is a fainter beam)
    const beamGeo=sd=>{ const g=new T.ConeGeometry(160,2600,20,8,true).translate(0,-1300,0), P=g.attributes.position, C=new Float32Array(P.count*3);
      for(let i=0;i<P.count;i++){ const k=Math.pow(1-Math.min(1,-P.getY(i)/2600),1.6); C[i*3]=C[i*3+1]=C[i*3+2]=k; }
      g.setAttribute('color', new T.BufferAttribute(C,3)); return g.rotateZ(sd*Math.PI/2); };
    for(const s of [1,-1]){ const c=new T.Mesh(beamGeo(s), bm); beam.add(c); }
    W.beam={g:beam, m:bm}; W.lighthouse=[x,Y+H+30,z];
    W.lhHF=()=>{ hfDisc(x,z,56,Y+H+10,1); hfBox(x-150,x-40,z-60,z+60,Y+90,1); hfBox(x-155,x-35,z-65,z+65,Y+90+36,1,true); hfDrawn(m.geometry); };   // (its own footprint, again, once its yard is cleared)
    W.anim.push(dt=>{ W.beam.g.rotation.y+=dt*0.6; W.beam.m.opacity=0.16*sm(0.35,0.9,W.night); W.beam.g.visible=W.night>0.3 && !Y87(); });   // (dark from 1933 till it was lit again: dark in 1987)
  }
  function buildLucy(){
    const x=-7600, z=640, y=sandY(x,z)-13;
    const G=new T.Group(); G.position.set(x,y,z); G.scale.setScalar(4.6); add(G);
    const P={}, keep=BW_GRP; BW_GRP=G;
    try{ bwLucy(P, 0, 0); } catch(e){ console.warn('acw lucy', e); } finally { BW_GRP=keep; }
    W.lucyP=P; W.lucy=[x, y+330, z];
    // (she stands on four legs: a bird can go between them, under her belly. Measured off her own model)
    if(P.lucy){ const g=P.lucy.G, v=new T.Vector3(), at=(a,b,c)=>v.set(a,b,c).applyMatrix4(g.matrixWorld); g.updateWorldMatrix(true,false);
      const egg=(cx,cy,cz,rx,ry,rz)=>{ for(let a=-1;a<=1;a+=0.11) for(let b=-1;b<=1;b+=0.07){ const h=1-a*a-b*b; if(h<=0) continue; const k=Math.sqrt(h)*ry, lo=at(cx+a*rx,cy-k,cz+b*rz).y, hi=at(cx+a*rx,cy+k,cz+b*rz).y; hfHang(v.x,v.x,v.z,v.z,hi,lo-10,1); } };
      egg(0,43,0,18.5,17,30); egg(0,50,29,15,14.5,14);
      for(const [a,c] of [[-10,-17],[10,-17],[-10,15],[10,15]]){ at(a,35,c); hfDisc(v.x,v.z,33,v.y,1); } { at(0,30,42); hfDisc(v.x,v.z,10,v.y,4); }
      { const lo=at(0,59.6,-1).y, hi=at(0,83,-1).y; hfDisc(v.x,v.z,56,hi,1,false,lo); } }
    W.anim.push(dt=>{ const P=W.lucyP; if(!P || !P.ears) return; const t=W.t; for(const e of P.ears) if(e.g) e.g.rotation.y=e.s*(0.12+0.3*Math.max(0,Math.sin(t*1.9+e.s))); if(P.tail) P.tail.rotation.z=Math.sin(t*2.2)*0.4;
      if(P.lucy && P.lucy.B) P.lucy.B.position.y=Math.abs(Math.sin(t*Math.PI*0.5))*0.8; });
  }

  // ---------- THE BEACH: umbrellas, bathing tents, the lifeguards' stands and boats, the lifelines into the surf, the sand sculptors' work ----------
  function buildBeach(){
    const Y=MAP.DECK_Y, um=[], pole=[], tents=[], tentR=[], stands=[], boats=[], lines=[], blankets=[];
    W.umbrellas=[]; W.guards=[]; W.sculpts=[];
    const now=NOW(), chairs=[];
    const cols=now ? [[0xff4a8a,BW.WHITE],[0x2a8ad8,BW.WHITE],[0xf8d030,BW.WHITE],[0x2fc0a0,BW.WHITE],[0xff7a2a,BW.WHITE],[0x8a5ae0,0xf8d030]]
      : [[BW.RED,BW.CREAM],[0x2c3a6b,BW.CREAM],[BW.MUST,BW.CREAM],[BW.TEAL,BW.CREAM],[BW.PINK,BW.WHITE],[0x3d6a5a,BW.MUST]];
    for(let x=MAP.BW_X0+200; x<MAP.BW_X1-200; x+=R1(40,120)){
      if(onPier(x, 500) || Math.abs(x+7600)<260) continue; const sz=shoreZ(x);
      if(rnd()<0.62){ const z=R1(MAP.BW_Z1+110, sz-170), y=sandY(x,z), c=PICK(cols); um.push({x, y:y+46, z, s:64, sy:20, c:c[0], c2:c[1], rz:R1(-0.15,0.15)}); pole.push({x, y, z, s:2, sy:50, c:BW.WHITE}); W.umbrellas.push([x,y,z]); if(!OFFS()) hfUmbrella(x,z,33,y+46,20);
        if(rnd()<0.7) blankets.push({um:W.umbrellas[W.umbrellas.length-1], x:x+R1(-20,20), y:y+0.6, z:z+R1(10,40), s:R1(30,44), sy:1, sz:R1(22,30), ry:R1(-0.5,0.5), c:PICK([BW.RED,0x2c3a6b,BW.MUST,BW.WHITE,BW.TEAL,0xc0b0d8])}); } }
    for(let x=MAP.BW_X0+260; x<MAP.BW_X1-200; x+=R1(70,160)){ if(onPier(x, 400) || rnd()<0.4 || Math.abs(x+7600)<300) continue; const z=MAP.BW_Z1+R1(40,90), y=sandY(x,z), c=PICK(cols);
      if(now){ for(const dx of [-9,9]) chairs.push({x:x+dx, y, z:z+30, s:1, ry:R1(-0.3,0.3), c:c[0]}); continue; }
      if(W.era!=='1987' && Math.abs(x-MACP.x)<66) continue;   // (Mac's own bit of sand: a tent stood on his feet until 2026-12-23)
      tents.push({x, y, z, s:40, sy:44, sz:40, c:c[0]}); tentR.push({x, y:y+44, z, s:44, sy:26, sz:44, c:c[1]}); if(!OFFS()) hfBox(x-20,x+20,z-20,z+20,y+60,1); }
    // (1927: rows of folding deck chairs, wooden frames and canvas seats, shoulder to shoulder on the sand just outside the rail, facing
    //  the sea, as a photograph of the beach in 1925 shows them: research STR-022. Placed by their own number, not the shuffle, so
    //  nothing else on the beach moves)
    const dch=[]; if(!NOW()){ const hh=k=>Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1, CANV=[0xe8dec4,0xe2d6b8,0xd6cba8,0xece4cc];
      for(let x=MAP.BW_X0+320, i=0; x<MAP.BW_X1-320; x+=300, i++){ if(hh(i)>0.55*Math.min(1,W.quality) || Math.abs(x+7600)<320) continue;
        const n=4+Math.floor(hh(i+0.37)*9), c=CANV[Math.floor(hh(i+0.71)*CANV.length)];
        for(let k=0;k<n;k++){ const cx=x+(k-n/2)*15, z=MAP.BW_Z1+15+hh(i*7+k)*2; if(onPier(cx, z+60) || (Math.abs(cx-PORT.x)<60 && z<PORT.z+110) || Math.abs(cx-MACP.x)<48) continue;
          dch.push({x:cx, y:sandY(cx,z), z, s:1, ry:(hh(i*13+k)-0.5)*0.12, c}); } } }
    if(dch.length) batch(bwMerge([{g:new T.BoxGeometry(12,1.2,14), m:bwM(0,5,0,1), c:0xffffff}, {g:new T.BoxGeometry(12,13,1.2), m:bwM(0,10,-7.5,1,1,1,-0.45,0,0), c:0xffffff},
      {g:new T.BoxGeometry(1.3,6,1.3), m:bwM(-5.8,2.5,5,1), c:0x7a5838}, {g:new T.BoxGeometry(1.3,6,1.3), m:bwM(5.8,2.5,5,1), c:0x7a5838}, {g:new T.BoxGeometry(1.3,15,1.3), m:bwM(-5.8,7,-6.5,1,1,1,-0.45,0,0), c:0x7a5838},
      {g:new T.BoxGeometry(1.3,15,1.3), m:bwM(5.8,7,-6.5,1,1,1,-0.45,0,0), c:0x7a5838}]), dch, {key:'dchair'});
    if(OFFS()){ um.length=pole.length=blankets.length=tents.length=tentR.length=chairs.length=0; }   // (out of season: the summer's things put away; g4c_29, g4_now)
    if(chairs.length) batch(bwMerge([{g:new T.BoxGeometry(12,1.2,14), m:bwM(0,5,0,1), c:0xffffff}, {g:new T.BoxGeometry(12,13,1.2), m:bwM(0,10,-7.5,1,1,1,-0.45,0,0), c:0xffffff},
      {g:new T.BoxGeometry(1,5,1), m:bwM(-5.5,2.5,5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(5.5,2.5,5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(-5.5,2.5,-5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(5.5,2.5,-5,1), c:0xc8ccd4}]),
      chairs.filter(q=>(Math.abs(q.x-PORT.x)>46 || q.z>PORT.z+110) && !(TODAY() && q.z<392 && DUNES.some(d=>q.x>d[0]-10 && q.x<d[1]+10))), {key:'bchair', frag:`{ diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, step(0.5,fract((vSW.x+vSW.y)/3.0))*0.5); }`});
    for(let x=MAP.BW_X0+700; x<MAP.BW_X1-300; x+=880){ if(TODAY() || onPier(x,500)) continue; const sz=shoreZ(x), z=sz-150, y=sandY(x,z);   // (no guards in the winter: their chairs are in the city's yard)
      stands.push({x, z, y}); W.guards.push([x,y,z]); boats.push({x:x+60, y:y, z:z+40, s:1, ry:0.2, c:BW.RED});
      if(!OFFS()) for(const dx of [-170,170]) lines.push({x:x+dx, z0:sz-60, z1:sz+260}); }
    // (the umbrellas' stripes: eight gores round each one's own pole, worked out from the cone's own corner, so they turn with it)
    batch(new T.ConeGeometry(0.5,1,16,1).translate(0,0.5,0), um, {key:'umb', vdecl:'varying vec2 vUL;\n', fdecl:'varying vec2 vUL;\n', vtx:'vUL=bp.xz;',
      frag:`{ float a=atan(vUL.y, vUL.x); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5, fract(a/6.2832*8.0))); }`, dance:true, sq:0.05, danceH:1});
    // (a pole's line is as fine as the people's beside it; round one in three a cord is wound, two ways, and crosses itself)
    batch(new T.CylinderGeometry(0.5,0.5,1,18,1).translate(0,0.5,0), pole, {key:'pole', ink:0.0017, inkW:0.85, vdecl:'varying float vPh;\n', fdecl:'varying float vPh;\n',
      vtx:'vPh=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);',
      frag:`{ float nk=acwNear(90.0,260.0)*step(vPh,0.36); if(nk>0.01){ vec3 N=normalize(vSN); float a=atan(N.z,N.x)/6.28318, y=vSW.y*0.085, d=1.0;
        for(int i=0;i<2;i++){ float s=i==0?1.0:-1.0, u=a*s+y+vPh*7.0; d=min(d, abs(fract(u)-0.5)*5.4); }
        float w=fwidth(vSW.y)*0.6; diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0x6a4f2c)}, (1.0-smoothstep(0.21,0.21+w,d))*nk); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xd9b870)}, (1.0-smoothstep(0.12,0.12+w,d))*nk); } }`});
    W.blankets=blankets; W.bchairs=chairs; W.dchairs=dch; W.btents=tents;   // (the blankets are laid out when it is known who sits on them: g_rest.js)
    // (a drawn edge as fine as the people's; and close to, the cloth's ribs along its stripes. Far off, where a stripe is less than
    //  a dot wide, the cloth is the one colour its stripes come to: the sum used to go below nothing there, a colour less than black,
    //  and the glow took it up and spread it: the towels shone in blocks from the air, the steward's picture of 2026-12-23)
    W.blanketMat={key:'blanket', ink:0.0017, inkW:0.85, inkMax:0.6, frag:`{ float q=(vSW.x-vSW.z)/9.0, f=fract(q), w=fwidth(q), st=clamp(smoothstep(0.5-w,0.5+w,f)-smoothstep(1.0-w,1.0,f),0.0,1.0); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, mix(st,0.5,smoothstep(0.2,0.55,w))*0.68);
      float nk=acwNear(80.0,240.0); if(nk>0.01){ float r=q*20.0, wr=fwidth(r); diffuseColor.rgb*=1.0-0.16*nk*(1.0-smoothstep(0.05,0.05+wr*1.4,abs(fract(r)-0.5)))*(1.0-smoothstep(0.25,0.6,wr));
        vec3 N=normalize(vSN); if(N.y<0.4) diffuseColor.rgb*=mix(vec3(1.0),vec3(0.8,0.76,0.8),nk); } }`};
    batch(bwGeo('box'), tents, {key:'tent', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5,fract((vSW.x+vSW.z)/9.0))); }`});
    batch(bwGeo('cone'), tentR, {key:'tentr'});
    // the lifeguards' stands: a tall white chair with a red flag; their boat on the sand; lifelines out into the surf
    const sp=[], sl=[]; for(const s of stands){ for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) sp.push(bwStick([s.x+a*14,s.y,s.z+b*14],[s.x+a*9,s.y+70,s.z+b*9],3.2,BW.WHITE));
      sl.push({x:s.x, y:s.y+70, z:s.z, s:22, sy:4, sz:18, c:BW.WOOD}, {x:s.x, y:s.y+63, z:s.z+13, s:20, sy:1.6, sz:7, c:BW.WOOD}, {x:s.x, y:s.y+74, z:s.z-9, s:22, sy:24, sz:3, c:BW.WOOD}); hfBox(s.x-11,s.x+11,s.z-11,s.z+11,s.y+98,1);
      sp.push(bwStick([s.x+10,s.y+74,s.z-9],[s.x+10,s.y+130,s.z-9],1.6,BW.WHITE)); sl.push({x:s.x+18, y:s.y+116, z:s.z-9, s:16, sy:12, sz:1, c:BW.RED}); }
    for(const l of lines){ const y0=sandY(l.x,l.z0); sp.push(bwStick([l.x,y0,l.z0],[l.x,y0+30,l.z0],3,BW.WOODD), bwStick([l.x,-20,l.z1],[l.x,26,l.z1],3,BW.WOODD), bwStick([l.x,y0+26,l.z0],[l.x,14,l.z1],1.0,0xe8dcc0)); }
    if(sp.length) batch(bwGeo('boxc'), sp, {key:'lattice'}); if(sl.length) batch(bwGeo('box'), sl, {key:'stand'});
    const bg=bwMerge([{g:new T.SphereGeometry(1,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2), m:bwM(0,8,0,14,8,38), c:BW.RED}, {g:new T.BoxGeometry(26,2,72), m:bwM(0,8,0,1), c:BW.CREAM}]);
    if(boats.length) batch(bg, boats, {key:'rowboat'});
    // the sand sculptors' work by the boards: a mermaid's head, a castle, a sleeping lion
    const sc=[]; const scSpots=[[-520,360],[2300,350],[-3000,352],[4700,355]];
    for(const [sx,sz] of scSpots){ if(TODAY() || onPier(sx,400)) continue; const y=sandY(sx,sz);
      sc.push({x:sx, y, z:sz, s:44, sy:30, sz:30, c:0xe0c088}, {x:sx, y:y+22, z:sz+4, s:30, sy:34, sz:28, c:0xe8cc94}, {x:sx-26, y, z:sz+14, s:18, sy:14, sz:18, c:0xd8b880}, {x:sx+26, y, z:sz+14, s:18, sy:14, sz:18, c:0xd8b880});
      W.sculpts.push([sx,y+30,sz]); }
    if(sc.length) batch(bwGeo('sph'), sc, {key:'sculpt'});
  }
  // the umbrellas want a stripe each: drawn round their own apex (the instance's position, passed as a varying)
