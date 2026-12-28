  // ---------- details from the research records: each names the record it comes from (research/records) ----------
  // (all of it is added after the town is laid out and draws nothing from the shuffle (rnd), so every other thing stands where it
  //  stood; what varies goes by a number from the place itself, PICK_H)

  // --- Brighton Park: the open plot on the boards between Indiana Avenue and Park Place (MAP-030, ARC-059), in the old years. The
  //     shops along the boards there are left undrawn, as Convention Hall's are later on; from 1929 the rooming houses behind it are
  //     gone too, for the steel of a new tower hotel going up behind the park (ARC-058)
  const BRIGHT={ x0:-1430, x1:-1130 };
  function brightHides(x, z, x0, x1, z0, z1){
    if(NOW() || x<=BRIGHT.x0 || x>=BRIGHT.x1 || z<-560) return false;
    if(z<-160 && !LATER()) return false;
    (W.brightL=W.brightL||[]).push([x0, x1, z0, z1]); return true; }
  function buildBrighton(){
    if(NOW() || !W.brightL || !W.brightL.length) return;
    const Y=MAP.TOWN_Y, F=W.brightL.filter(b=>b[2]>-160), x0=Math.min(...F.map(b=>b[0])), x1=Math.max(...F.map(b=>b[1])), xc=(x0+x1)/2, z0=-150, z1=-14, zc=(z0+z1)/2;
    const L=[], GR=FALL()?0x8a9a5a:0x6a9a4a;   // (the grass: late October's is tired)
    P_.box(L,x0,x1,Y,Y+1.2,z0,z1,GR,0);
    W.noHF=true;
    P_.box(L,x0+4,x1-4,Y+1.2,Y+1.8,zc-7,zc+7,0xe6d6b4,0); P_.box(L,xc-7,xc+7,Y+1.2,Y+1.8,z0+4,z1-4,0xe6d6b4,0);   // (gravel paths, crossing at the middle)
    for(const [a,b] of [[x0+2,xc-28],[xc+28,x1-2]]) P_.box(L,a,b,Y+1.2,Y+9,z1-5,z1-1,0x3d6a3a,0);                // (a clipped hedge along the boards, open at the path)
    for(const [a,b] of [[z0+2,zc-24],[zc+24,z1-6]]) for(const xe of [x0+1,x1-5]) P_.box(L,xe,xe+4,Y+1.2,Y+9,a,b,0x3d6a3a,0);
    W.noHF=false;
    for(const [tx,tz] of [[x0+34,z0+30],[x1-34,z0+30],[x0+34,z1-34],[x1-34,z1-34]]){ P_.box(L,tx-1.8,tx+1.8,Y,Y+44,tz-1.8,tz+1.8,0x5a4038,0); P_.sph(L,tx,Y+52,tz,20,FALL()?0xb08a3a:0x4a7a3a); }   // (four trees; in October they have turned)
    for(const [bx,bz,ry] of [[xc-60,zc-16,0],[xc+60,zc-16,0],[xc-60,zc+16,Math.PI],[xc+60,zc+16,Math.PI]]){   // (park benches along the cross path)
      L.push({g:new T.BoxGeometry(30,2,7), m:bwM(bx,Y+8,bz,1,1,1,0,ry,0), c:0x3d5a3a}, {g:new T.BoxGeometry(30,8,1.6), m:bwM(bx,Y+13,bz-Math.cos(ry)*4,1,1,1,0,ry,0), c:0x3d5a3a}); }
    W.noHF=true; for(const lx of [x0+10,x1-10]){ P_.box(L,lx-1.2,lx+1.2,Y,Y+56,z1-10,z1-7.6,0x2a2830,0); P_.sph(L,lx,Y+58,z1-8.8,4,0xf6eee0); } W.noHF=false;   // (lamp standards at the corners)
    if(Y32() || (Y29() && CAL.day[0]>='10-21')) fountainOfLight(xc, zc, L);
    winMesh(L,{name:'acw-brighton'});
    W.brighton={x0, x1, z0, z1, xc, zc};
    if(Y29()) tower29(); else if(Y32()) tower32(); }

  // --- the Fountain of Light (from 1929): handed to the city on Monday 21 October 1929 for the electric lamp's fiftieth year, a
  //     basin 18 feet wide and 10 feet high, jets of 15, 20 and 30 feet, and 30 lamps behind colour screens for 72 colour effects
  //     (STR-006, MAP-030; the game's own drawing of it: no picture of it was read). Here a foot is about six units.
  function fountainOfLight(x, z, L){
    const Y=MAP.TOWN_Y, ST_=0xe8e0d0;
    P_.cyl(L,x,Y,z,64,6,ST_,0,28);                 // (the pool's rim, at the grass)
    P_.cyl(L,x,Y+1,z,58,4.4,0x3a6a7a,0,28);        // (its water)
    P_.cyl(L,x,Y,z,16,26,ST_,0,16);                // (the pedestal)
    P_.cyl(L,x,Y+26,z,46,8,ST_,0,28,54);           // (the great basin: 18 feet across)
    P_.cyl(L,x,Y+34,z,12,20,ST_,0,14);             // (the stem)
    P_.cyl(L,x,Y+54,z,20,6,ST_,0,20,26);           // (the upper bowl: 10 feet up, the whole)
    // the water: three sets of jets (30, 20 and 15 feet), each its own colour after dark, white by day; streaks run up them
    const streak=tex('fountainwater', 32, 128, (g,Wd,H)=>{ g.clearRect(0,0,Wd,H);
      for(let i=0;i<14;i++){ const sx=(i*7.3)%Wd, gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'rgba(255,255,255,0)'); gr.addColorStop(0.25,'rgba(255,255,255,0.9)'); gr.addColorStop(1,'rgba(255,255,255,0.5)');
        g.fillStyle=gr; g.fillRect(sx,((i*37)%H)*0.3,2+(i%3),H); } }, {clamp:false});
    streak.wrapS=streak.wrapT=T.RepeatWrapping;
    const mk=(geo)=>{ const m=new T.Mesh(geo, new T.MeshBasicMaterial({color:0xffffff, map:streak, transparent:true, opacity:0.62, depthWrite:false, side:T.DoubleSide, fog:true}));
      m.name='acw-fountain-water'; add(m); return m; };
    const jet=(h,r)=>new T.CylinderGeometry(r*0.35,r,h,10,1,true).translate(0,h/2,0);
    const merge=(list)=>bwMerge(list.map(([px,py,pz,g,tilt,ry])=>({g, m:bwM(px,py,pz,1,1,1,tilt||0,ry||0,0), c:0xffffff})));
    const J=[];
    J.push(mk(merge([[x,Y+60,z,jet(154,3.2)], [x,Y+214,z,new T.SphereGeometry(18,12,6,0,Math.PI*2,0,Math.PI/2).scale(1,1.9,1).rotateX(Math.PI)]])));   // (the tall one: 30 feet over the basin, falling back from its top as a crown)
    J.push(mk(merge([...Array(6)].map((_,i)=>{ const a=i/6*6.2832; return [x+Math.cos(a)*36,Y+34,z+Math.sin(a)*36,jet(120,2.4),0.16,-a+Math.PI/2]; }))));   // (six of 20 feet, leaning out)
    J.push(mk(merge([...Array(10)].map((_,i)=>{ const a=(i+0.5)/10*6.2832; return [x+Math.cos(a)*54,Y+6,z+Math.sin(a)*54,jet(90,2),-0.22,-a+Math.PI/2]; }))));   // (ten of 15 feet from the pool, leaning in)
    // the thirty lamps in the base: a ring that glows with the colour of the moment
    const ring=new T.Mesh(new T.TorusGeometry(52,2.4,6,30).rotateX(Math.PI/2), new T.MeshBasicMaterial({color:0xffffff, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, fog:false}));
    ring.position.set(x, Y+33, z); ring.name='acw-fountain-lamps'; add(ring);
    const C=[new T.Color(), new T.Color(), new T.Color()], DAY=new T.Color(0xeaf4ff);
    // (seventy-two colour effects: here, the three sets of jets go through a wheel of colours at their own pace, now and then all
    //  one colour together; the game's own sequence, since the order of the effects was not found)
    W.anim.push(()=>{ const n=sm(0.25,0.75,W.night), t=W.t;
      for(let k=0;k<3;k++){ const ph=Math.floor(t/4.5)%72, same=(ph%9)===0, h=same ? (ph/72) : ((ph*0.137+k*0.31)%1);
        C[k].setHSL(h, 0.85, 0.55); J[k].material.color.copy(DAY).lerp(C[k], n); J[k].material.opacity=0.5+0.25*n;
        J[k].scale.y=1+0.06*Math.sin(t*(1.7+k*0.6)+k); }
      ring.material.color.copy(C[0]); ring.material.opacity=0.9*n; ring.visible=n>0.02;
      streak.offset.y=-(t*0.9)%1; });
    W.fountain=[x, Y+120, z]; }

  // --- the new tower hotel rising behind Brighton Park in late October 1929 (ARC-058: 24 storeys, about 370 feet, opened 1930, so
  //     in October 1929 its steel is up and its brick is climbing; how far, no source says): brick to the tenth floor, bare steel to
  //     the twenty-second, a derrick on top. The game's own; it carries no name.
  function tower29(){
    const Y=MAP.TOWN_Y, x=-1290, z=-400, hw=110, hd=90, L=[], S=[], BR=0xd8b890, STL=0x7a3a2e;
    P_.box(L,x-hw,x+hw,Y,ST(10),z-hd,z+hd,BR,1);
    W.noHF=true;
    const cols=[-1,-0.5,0,0.5,1];
    for(const a of cols) for(const b of [-1,0,1]) S.push({x:x+a*(hw-3), y:ST(10), z:z+b*(hd-3), s:5, sy:ST(22)-ST(10), sz:5, c:STL});
    for(let k=11;k<=22;k++){ const y=ST(k)-4; for(const b of [-1,0,1]) S.push({x, y, z:z+b*(hd-3), s:hw*2, sy:4, sz:4, c:STL}); for(const a of cols) S.push({x:x+a*(hw-3), y, z, s:4, sy:4, sz:hd*2, c:STL}); }
    for(let k=11;k<=17;k+=3) S.push({x, y:ST(k)-1, z, s:hw*2-6, sy:2, sz:hd*2-6, c:0x8a8478});   // (plank floors, every third)
    // the derrick: a mast and a long boom over the street side
    S.push({x:x+40, y:ST(22), z, s:6, sy:150, sz:6, c:0x3a3440});
    W.noHF=false;
    batch(bwGeo('box'), S, {key:'steel29'});
    const boom=bwStick([x+40,ST(22)+20,z],[x-90,ST(22)+120,z+60],3,0x3a3440), guy=bwStick([x+40,ST(22)+150,z],[x-90,ST(22)+120,z+60],0.8,0x141016);
    batch(bwGeo('boxc'), [boom, guy], {key:'derrick29'});
    hfBox(x-hw,x+hw,z-hd,z+hd,ST(10),1); hfBox(x+37,x+43,z-3,z+3,ST(22)+150,4);
    // a hoarding along the boards' side of the site, behind the park
    P_.box(L,x-hw-30,x+hw+30,Y,Y+30,z+hd+40,z+hd+44,0x8a7a62,0);
    winMesh(L,{name:'acw-tower29'});
    SIGN_ROWS.push({x, y:Y+20, z:z+hd+45, w:220, h:18, ry:0, slot:signSlot('OPENING 1930 • 24 STORIES BY THE SEA',{bg:'#f3e3c0',fg:'#2c3a6b',font:'Anton'}), bulbs:0});
    W.steel29=[x, ST(22), z]; }

  // --- steamer decks: a 1928 booklet says the hotel fronts had many 'steamer decks' at the second storey, set with steamer chairs,
  //     looking over the boards and the sea (ARC-046; ARC-007 for the first of them, a solarium above the shops). Rows of long chairs
  //     on the hotels' porch and arcade roofs, in the old years. In late October 1929 most are stacked away: a few are left out.
  function buildSteamerDecks(){
    if(NOW()) return;
    const Y=MAP.TOWN_Y, rows=[], H=id=>HOTELS.filter(h=>h.id===id);
    for(const h of H('sultana')) rows.push([h.cx-270, h.cx+270, Y+134, -14, true]);   // (clear of the minarets at its corners)
    for(const h of H('marigold')) rows.push([h.cx-350, h.cx+350, Y+122, -10, true]);
    for(const h of H('cormorant')) for(const yy of [Y+68, Y+138]) rows.push([h.cx-450, h.cx+450, yy, -22, false]);
    for(const h of H('vic')){ const w=h.x1-h.x0-60; rows.push([h.cx-w/2+6, h.cx+w/2-66, Y+68, -26, false]); }
    const list=[], rail=[], cush=[0xf3e3c0,0x2c3a6b,0xa3301f,0x1d5f63,0xf0c050,0xf6eee0];
    for(const [a,b,y,zf,open] of rows){
      for(let x=a+14, i=0; x<b-10; x+=26, i++){ const u=Math.abs(Math.sin(x*0.0713+y*0.31)*43758.5453)%1;
        if(FALL() && u>0.22) continue;   // (off-season: most chairs stacked away)
        if(!FALL() && u<0.12) continue;  // (a gap where one was moved)
        list.push({x, y, z:zf-16, s:1, ry:(u-0.5)*0.3, c:PICK_H(cush, x+y)}); }
      if(open){ rail.push({x:(a+b)/2, y:y+8, z:zf-1, s:b-a+2, sy:1.6, sz:2.4, c:0xf6eee0}, {x:(a+b)/2, y:y+4, z:zf-1, s:b-a, sy:1, sz:1.2, c:0xf6eee0});   // (an open rail: the chairs show over it)
        for(let x=a; x<=b+0.5; x+=26) rail.push({x, y, z:zf-1, s:1.6, sy:8, sz:1.6, c:0xf6eee0}); } }
    // a steamer chair: a long slatted seat, a raised back, the foot down, its cushion in a colour (the per-chair tint)
    const g=bwMerge([{g:new T.BoxGeometry(10,1.6,20), m:bwM(0,5,-2,1), c:0xffffff}, {g:new T.BoxGeometry(10,1.6,11), m:bwM(0,10,-15,1,1,1,0.95,0,0), c:0xffffff},
      {g:new T.BoxGeometry(11,1,30), m:bwM(0,3,-6,1,1,1,0.05,0,0), c:0x8a6a4a}, ...[[-5,6],[5,6],[-5,-14],[5,-14]].map(([px,pz])=>({g:new T.BoxGeometry(1.2,5,1.2), m:bwM(px,2.5,pz,1), c:0x6a4a30}))]);
    if(list.length) batch(g, list, {key:'steamer'});
    if(rail.length) batch(bwGeo('box'), rail, {key:'deckrail'});
    W.steamers=list.length; }

  // --- the electric 'spectacular' on the Ocean Pier (the old years): in 1926 a giant lit sign went up on a pier, read from the
  //     boards and miles of beach, 26,000 bulbs and then 1,000 more (BRD-001); toothpaste was among the things such signs sold
  //     (BRD-003). On a steel frame over the booths, facing the boards. Its words are the game's own; no real brand.
  function buildSpectacular(){
    if(NOW()) return;
    const p=PIER('wheel'), Y=MAP.DECK_Y, z=830, w=400, y0=Y+110, y1=Y+300, S=[];
    for(const lx of [-120,-40,40,120]){ S.push(bwStick([p.x+lx,Y,z+12],[p.x+lx,y1,z+12],4,0x3a3440)); S.push(bwStick([p.x+lx,Y,z+44],[p.x+lx,y1-30,z+12],2.4,0x3a3440)); }   // (its legs stand on the pier; the board overhangs it)
    for(let k=0;k<4;k++){ const y=y0+(y1-y0)*k/3; S.push(bwStick([p.x-w*0.47,y,z+12],[p.x+w*0.47,y,z+12],2,0x3a3440)); }
    batch(bwGeo('boxc'), S, {key:'specframe'});
    hfHang(p.x-w/2,p.x+w/2,z+4,z+14,y1,y0,2); for(const lx of [-120,-40,40,120]) hfBox(p.x+lx-2,p.x+lx+2,z+10,z+14,y1,4);
    SIGN_ROWS.push({x:p.x, y:Y+250, z:z+4, w, h:92, ry:Math.PI, slot:signSlot('SURFWHITE DENTAL CREAM',{bg:'#141016',fg:'#fff6d8',inner:'#f0c050',font:'Anton'}), bulbs:1});
    SIGN_ROWS.push({x:p.x, y:Y+165, z:z+4, w:w*0.86, h:50, ry:Math.PI, slot:signSlot('FOR TEETH AS WHITE AS THE SURF',{bg:'#a3301f',fg:'#fff6d8',font:'Anton'}), bulbs:1});
    W.spectacular=[p.x, Y+220, z]; }

  // --- trams on the boards (1987 and today). 1987: yellow-and-white motor trams of two coupled cars with canopy roofs and big
  //     windows, among the strollers (STR-028, BRD-047, TRN-048); a casino ran its own, and riders paid (BRD-034). Today: a power
  //     car that carries riders and one more coach, 16 riders each, held to 4 miles an hour, only between Connecticut and Albany
  //     Avenues, never passing each other, and none from 6 to 10 in the morning (TRN-031, STR-040). In 2015 they were neon green
  //     (TRN-062); what they look like now no source says, so the green is kept. Their hours past that, and 1987's, are the game's.
  function buildTrams(){
    if(!NOW()) return;
    const now=TODAY(), Y=MAP.DECK_Y, BODY=now?0x5ae03a:0xf0c020, TRIM=now?0x1c2a24:0xf6f2e8, ROOF=now?0x1c2a24:0xf6f2e8;
    const car=(dz, power)=>[
      {g:new T.BoxGeometry(30,10,62), m:bwM(0,9,dz,1), c:BODY}, {g:new T.BoxGeometry(31,3,63), m:bwM(0,15,dz,1), c:TRIM},
      {g:new T.BoxGeometry(32,2,66), m:bwM(0,44,dz,1), c:ROOF}, {g:new T.BoxGeometry(33,3,67), m:bwM(0,41.5,dz,1), c:BODY},   // (the canopy roof)
      ...[[-14,-29],[14,-29],[-14,29],[14,29],[-14,0],[14,0]].map(([px,pz])=>({g:new T.BoxGeometry(1.6,26,1.6), m:bwM(px,29,dz+pz,1), c:TRIM})),
      ...[-18,0,18].map(s=>({g:new T.BoxGeometry(26,6,3), m:bwM(0,17,dz+s,1), c:0x3a3440})),   // (bench backs)
      ...[[-13,-20],[13,-20],[-13,20],[13,20]].map(([px,pz])=>({g:new T.CylinderGeometry(4.5,4.5,3,10), m:bwM(px,4.5,dz+pz,1,1,1,0,0,Math.PI/2), c:0x141016})),
      ...(power ? [{g:new T.BoxGeometry(28,16,14), m:bwM(0,12,dz+38,1), c:BODY}, {g:new T.BoxGeometry(24,12,1.4), m:bwM(0,30,dz+31,1), c:0x9ab8c8},
        {g:new T.BoxGeometry(5,3,1), m:bwM(-9,13,dz+45.2,1), c:0xfff2c0}, {g:new T.BoxGeometry(5,3,1), m:bwM(9,13,dz+45.2,1), c:0xfff2c0}] : [])];
    const g=bwMerge([...car(34,true), ...car(-38,false), {g:new T.BoxGeometry(3,3,12), m:bwM(0,8,-2,1), c:0x3a3440}]);
    const XA=now?MAP.STREET*12:MAP.STREET*5, XB=now?-7980:-MAP.STREET*10, n=now?3:2, sp=24;   // (Connecticut is 5,040; Albany about -7,980; in 1987 the game's own stretch)
    W.trams=[...Array(n)].map((_,i)=>({ph:i/n, L:XA-XB, x0:XB, sp, x:0, z:0, on:true}));
    W.tramB=batch(g, W.trams.map(()=>({x:0, y:Y, z:150, s:1, c:0xffffff})), {key:'tram', noCull:true, noChunk:true});
    const d=new T.Object3D(), open=h=>now ? (h>=10 || h<2) : (h>=9 && h<24);
    W.anim.push(()=>{ const B=W.tramB, on=open(W.hour); B.m.visible=on; if(B.h) B.h.visible=on;   // (its ink too, or a parked tram shows as a shadow)
      if(!on) return;
      W.trams.forEach((c,i)=>{ const dt=clamp(W.t-(c.tl||W.t),0,0.1); c.tl=W.t; c.go=clamp((c.go==null ? 1 : c.go)+(c.x && tramWaits(c) ? -1.4 : 0.8)*dt,0,1); c.hold=(c.hold||0)+dt*(1-c.go);   // (it waits for who is down in its way: g_aside)
        const P=2*c.L, u=(((W.t-c.hold)*c.sp+c.ph*P)%P+P)%P, east=u<c.L, s=east?u:P-u, slow=Math.min(1, s/60, (c.L-s)/60);   // (they ease in at the ends)
        c.x=c.x0+s; c.z=east?122:182; c.east=east; c.slow=slow*c.go;   // (eastbound on the town side, westbound on the sea side: they never meet head on)
        d.position.set(c.x, Y, c.z); d.rotation.set(0, east?Math.PI/2:-Math.PI/2, 0); d.updateMatrix(); B.m.setMatrixAt(i,d.matrix); });
      B.m.instanceMatrix.needsUpdate=true; }); }

  // --- today: the tallest tower on the boards at the north end, with an LED sphere set back on its roof (ARC-022: 710 feet, the
  //     tallest structure in the city; ARC-023: a white sphere that shows colours and designs; BRD-024). The game's own building.
  function sphereNow(L, x, zc, pod){
    const r=84, sx=x+70, sz=zc-150, sy=pod+46+r*0.86;   // (beside and behind the tower, on a drum, so it shows past the tower's edge from the sea)
    const m=new T.Mesh(new T.SphereGeometry(r,28,18), mat({key:'ledball', cel:false, frag:`{
      vec3 p=normalize(vSW.xyz-vec3(${sx.toFixed(1)},${sy.toFixed(1)},${sz.toFixed(1)})); float t=uT, ph=mod(t,42.0), n=smoothstep(0.3,0.8,uNight);
      vec3 a=0.5+0.5*cos(6.2832*(vec3(0.0,0.33,0.67)+p.y*0.5+t*0.06));
      vec3 b=mix(vec3(1.0,0.18,0.55), vec3(0.15,0.75,1.0), step(0.5,fract(p.y*3.0-t*0.4)));
      float ang=atan(p.z,p.x); vec3 c3=mix(vec3(1.0,0.82,0.25), vec3(1.0,0.32,0.1), step(0.5,fract(ang*4.0/6.2832+t*0.15)));
      vec3 led=ph<14.0 ? a : (ph<28.0 ? b : c3);
      float lit=0.82+0.18*p.y; diffuseColor.rgb=mix(vec3(0.9,0.91,0.93)*lit, led*1.5, n); }`}));
    m.position.set(sx, sy, sz); m.name='acw-ledball'; add(m);
    P_.cyl(L,sx,pod,sz,46,46+r*0.3,0xd8d8dc,0,16);   // (the drum it sits on)
    hfDisc(sx,sz,r*0.7,sy+r*0.9,1);
    W.ledBall=[sx, sy, sz, r]; }
