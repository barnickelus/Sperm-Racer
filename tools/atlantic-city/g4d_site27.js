  // ---------- 1927: where Convention Hall is going up ----------
  // Late in the summer of 1927 the hall was not yet standing. The West Atlantic City News of August 31, 1927 says steel was
  // arriving for its front section (27 carloads, the great ballroom with it), brought to the site by truck, and that the
  // frame would be started "in the next few days" (HISTORY.md). So in 1927 the block where the hall will stand in 1929
  // (g4c_29: HALL29) is a fenced site: the footings in, piles of steel in red primer, two trucks unloading, a derrick being
  // rigged, a hoist engine in its shed, the foreman's shack, and a gang of men. No frame is up yet.
  // Nothing here draws from the town's dice: its shapes are fixed, and the men are drawn with dice of their own, so every
  // other thing in 1927 stands where it stood.
  const SITE27={ x0:-4688, x1:-4022, z0:-538, z1:-16 };
  const h27=(i,k)=>{ const s=Math.sin(i*91.7+k*47.3)*43758.5453; return s-Math.floor(s); };
  // a steel beam: an I (two flanges and a web), along x or along z
  function ibeam27(L, x, y, z, len, alongZ, c){ const fw=9, h=12, t=1.4, sx=alongZ?fw:len, sz=alongZ?len:fw, wx=alongZ?t:len, wz=alongZ?len:t;
    L.push({g:new T.BoxGeometry(sx,t,sz), m:bwM(x,y+t/2,z,1), c}, {g:new T.BoxGeometry(sx,t,sz), m:bwM(x,y+h-t/2,z,1), c}, {g:new T.BoxGeometry(wx,h-2*t,wz), m:bwM(x,y+h/2,z,1), c}); }
  // a pile of them on timbers: n across, k layers high
  function pile27(L, x, z, len, alongZ, n, k, c){ const Y=MAP.TOWN_Y, TB=0x7a5a3a, step=11;
    for(const s of [-0.32,0.32]){ const tx=alongZ?x:x+s*len, tz=alongZ?z+s*len:z; P_.box(L, tx-(alongZ?n*step/2+6:5), tx+(alongZ?n*step/2+6:5), Y, Y+6, tz-(alongZ?5:n*step/2+6), tz+(alongZ?5:n*step/2+6), TB, 0); }
    for(let j=0;j<k;j++){ const y=Y+6+j*14;
      for(let i=0;i<n;i++){ const o=(i-(n-1)/2)*step; ibeam27(L, alongZ?x+o:x, y, alongZ?z:z+o, len, alongZ, c); } }
    hfBox(alongZ?x-n*step/2:x-len/2, alongZ?x+n*step/2:x+len/2, alongZ?z-len/2:z-n*step/2, alongZ?z+len/2:z+n*step/2, Y+6+k*14, 1); }
  // a truck of the twenties: a bonnet, an open cab, a flat bed with beams on it, solid tyres (heading along +z, or +x)
  function truck27(L, x, z, alongX, load){ const Y=MAP.TOWN_Y, CB=0x2e3a30, BK=0x141016, BED=0x6a4a30, R=(a,b)=>alongX?[x+b, z-a]:[x+a, z+b];
    const bx=(a0,a1,y0,y1,b0,b1,c)=>{ const [p0,q0]=R(a0,b0), [p1,q1]=R(a1,b1); P_.box(L, Math.min(p0,p1), Math.max(p0,p1), y0, y1, Math.min(q0,q1), Math.max(q0,q1), c, 0); };
    bx(-16,16,Y+12,Y+16,-62,58,BK);                 // (the frame)
    bx(-14,14,Y+16,Y+36,34,60,CB); bx(-15,15,Y+16,Y+38,60,62,BK);   // (the bonnet and the radiator)
    bx(-16,16,Y+16,Y+48,14,34,CB); bx(-17,17,Y+48,Y+51,10,36,BK);   // (the cab and its roof)
    bx(-19,19,Y+16,Y+20,-64,14,BED);                // (the bed)
    for(const b of [-50,-30,44]) for(const s of [-1,1]){ const [wx,wz]=R(s*17,b); L.push({g:new T.CylinderGeometry(11,11,7,14).rotateZ(Math.PI/2).rotateY(alongX?Math.PI/2:0), m:bwM(wx,Y+11,wz,1), c:BK}); }
    if(load) for(let i=0;i<load;i++){ const [lx,lz]=R((i-(load-1)/2)*10, -24); ibeam27(L, lx, Y+20, lz, 104, !alongX, 0xa8462c); } }
  function buildSite27(){
    const L=[], S=SITE27, Y=MAP.TOWN_Y, ST_=0xa8462c, WOOD=0x8a6a48, POST=0x5a4430, CON=0xbdb8aa, cx=(S.x0+S.x1)/2, H=HALL29;
    // the ground: fill, tramped flat and rutted
    W.root.add(solid(new T.BoxGeometry(S.x1-S.x0, 1, S.z1-S.z0).translate(cx, Y+0.1, (S.z0+S.z1)/2), 0xb89a70, {key:'site27-dirt', ink:false,
      frag:'{ diffuseColor.rgb*=0.88+0.14*bwN(vSW.xz*0.045)-0.08*bwLine(fract((vSW.x+4355.0)/56.0)-0.5,0.035)*step(-470.0,vSW.z)*step(vSW.z,-120.0); }'}));
    // the board fence: along the boards (a painted sign on it), down both sides, and across the back with a gate for the trucks
    const fence=(x0,x1,z0,z1)=>{ P_.box(L, x0, x1, Y, Y+52, z0, z1, WOOD, 0); hfBox(x0, x1, z0, z1, Y+52, 2); };
    fence(S.x0, S.x1, S.z1-3, S.z1); fence(S.x0, S.x0+3, S.z0, S.z1); fence(S.x1-3, S.x1, S.z0, S.z1);
    fence(S.x0, -4412, S.z0, S.z0+3); fence(-4290, S.x1, S.z0, S.z0+3);
    for(let x=S.x0; x<=S.x1; x+=56) P_.box(L, x-3, x+3, Y, Y+58, S.z1-5, S.z1+1, POST, 0);
    for(const x of [-4412,-4290]) P_.box(L, x-4, x+4, Y, Y+62, S.z0-2, S.z0+5, POST, 0);
    // the footings: in, in rows, ready for the steel (the front block and the walls of the hall behind)
    const FT=[]; for(let x=H.x0+20; x<=H.x1-20; x+=62){ for(const z of [-30,-108]) FT.push([x,z]); }
    for(let z=-170; z>=H.z0; z-=64) for(const x of [H.x0+20, H.x1-20]) FT.push([x,z]);
    for(let x=H.x0+82; x<H.x1-40; x+=124) FT.push([x,H.z0]);
    for(const [fx,fz] of FT){ P_.box(L, fx-11, fx+11, Y, Y+9, fz-11, fz+11, CON, 0); P_.box(L, fx-5, fx+5, Y+9, Y+11, fz-5, fz+5, 0x4a4a52, 0); }
    for(const z of [-30,-108]) P_.box(L, H.x0+20, H.x1-20, Y, Y+4, z-3, z+3, CON, 0);
    // the steel, in its red primer, in piles on timbers
    pile27(L, -4590, -67, 150, false, 4, 3, ST_); pile27(L, -4470, -250, 170, true, 5, 2, ST_); pile27(L, -4205, -310, 180, false, 4, 3, ST_);
    pile27(L, -4590, -315, 120, true, 3, 2, ST_); pile27(L, -4150, -162, 80, true, 3, 3, 0x9a3e28);
    for(let i=0;i<6;i++) P_.box(L, -4330+i*3, -4330+i*3+60, Y+i*2.2, Y+i*2.2+2, -400+i*1.5, -400+i*1.5+40, 0x8a3a26, 0);   // (a stack of plates)
    // two trucks: one in at the gate, unloading; one along the back, waiting
    truck27(L, -4351, -470, false, 4); truck27(L, -4555, -485, true, 3);
    // the derrick, being rigged: a mast, its boom still on the ground, the bull wheel; its guys go up to the mast head
    const MX=-4340, MZ=-170, MH=300;
    P_.box(L, MX-5, MX+5, Y, Y+MH, MZ-5, MZ+5, 0x4a3a2c, 0); hfBox(MX-5, MX+5, MZ-5, MZ+5, Y+MH, 4);
    L.push({g:new T.CylinderGeometry(24,24,5,20), m:bwM(MX,Y+3,MZ,1), c:0x3a3440});
    L.push({g:new T.BoxGeometry(160,7,7), m:bwM(MX+88,Y+4,MZ,1), c:0x4a3a2c}); hfBox(MX+8, MX+168, MZ-4, MZ+4, Y+8, 2);
    const guys=[]; for(const [gx,gz] of [[S.x0+30,S.z1-30],[S.x1-30,S.z1-30],[S.x0+30,S.z0+30],[S.x1-30,S.z0+30]]){ const dx=gx-MX, dy=-MH, dz=gz-MZ, len=Math.hypot(dx,dy,dz), g=new T.CylinderGeometry(0.7,0.7,len,4);
      g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), new T.Vector3(dx,dy,dz).normalize())));
      g.translate(MX+dx/2, Y+MH+dy/2, MZ+dz/2); guys.push(g); P_.box(L, gx-6, gx+6, Y, Y+8, gz-6, gz+6, CON, 0); }
    W.root.add(solid(bwMerge(guys.map(g=>({g, m:new T.Matrix4(), c:0x2a2428}))), 0xffffff, {key:'site27-guys', ink:false}));
    // the hoist engine in its shed, a stack on the roof; the foreman's shack in the back corner, a window to the front
    P_.box(L, -4282, -4232, Y, Y+40, -452, -416, 0x6a5a4a, 0); P_.gable(L, -4257, Y+40, -434, 54, 40, 18, 0x3a3440, 0);
    P_.cyl(L, -4244, Y+40, -426, 4, 44, 0x2a2428, 0, 10);
    P_.box(L, -4100, -4030, Y, Y+36, -522, -482, 0x8a7a5a, 0); P_.gable(L, -4065, Y+36, -502, 74, 44, 16, 0x5a4a6a, 0);
    P_.box(L, -4082, -4050, Y+14, Y+28, -482, -481, 0x2a3442, 0);
    winMesh(L, {name:'acw-site27'});
    // the sign on the fence, facing the boards (its own picture: no place taken on the sheet of shop signs)
    const sg=signTex('site27', 'SITE OF THE NEW\nCONVENTION HALL', {w:512, h:160, bg:'#f3e3c0', fg:'#2c3a6b', inner:'#a3301f'});
    const sm=new T.Mesh(new T.PlaneGeometry(210,64), mat({key:'site27-sign', map:sg, cel:false})); sm.position.set(cx, Y+30, S.z1+1.8); W.root.add(sm);
    const kg=signTex('site27k', 'STEEL ERECTION\nKEEP CLEAR', {w:512, h:160, bg:'#f6eee0', fg:'#a3301f'});
    for(const kx of [S.x0+90, S.x1-90]){ const km=new T.Mesh(new T.PlaneGeometry(90,28), mat({key:'site27-sign', map:kg, cel:false})); km.position.set(kx, Y+32, S.z1+1.8); W.root.add(km); }
    W.site27=[cx, Y+120, (S.z0+S.z1)/2]; }

  // ---------- the men on the site (1927): drawn with dice of their own (the town's dice are put back after) ----------
  function workers27(){
    const keep=rnd; rnd=bwRnd(0x27C011);
    const Y=MAP.TOWN_Y+0.5, OV=[0x3a5a8a,0x4a6a9a,0x6a8ab0,0x5a4a3a], TR=[0x2c3a5a,0x3a3a44,0x4a3a30], CAP=[0x4a4a52,0x6a5a4a,0x3a3440,0x5a5a62];
    const man=(x,z,hd,pose,L,sp,o)=>{ const r=person('man', x, z, hd, Y, L||0, sp||0, pose||0, Object.assign({c1:PICK(OV), c2:PICK(TR), c3:PICK(CAP)}, o||{})); r.where='site'; r.say='site'; return r; };
    // at the truck in the gate, taking the beams off; on the piles; at the derrick; the engineer at his engine; the foreman
    man(-4380, -432, 2.6); man(-4322, -436, -2.5); man(-4351, -400, Math.PI);
    man(-4428, -250, -Math.PI/2); man(-4200, -268, Math.PI);
    man(-4325, -160, -1.2); man(-4352, -140, 2.2);
    man(-4262, -404, Math.PI);
    man(-4118, -466, 2.4, 0, 0, 0, {c1:0x6a6a7a, c2:0x3a3440, c3:0x3a3440});
    man(-4560, -140, Math.PI/2, 1, 110, 9); man(-4250, -220, -Math.PI/2, 1, 90, 8);
    rnd=keep; }

  // the men's talk, and a word or two from the boards (g_life: LINES)
  LINES.site=['Twenty-seven carloads, and that’s just the front end!','Steel for the ballroom. Mind your feet, bird!','The frame goes up any day now.',
    'Once the steel’s up, every trade in town’s in here at once.','Easy with that beam, Sully!','Hey! Get off the derrick, you!','Another truckload. Stack it with the rest.',
    'Biggest hall you ever saw, when she’s done.','Whistle’s at noon, not before.','Don’t you go nesting in my steel.'];
  LINES.bw.push('They’re putting up the new Convention Hall, right there.','Steel trucks since breakfast. What a racket!');
  SIGHTS_1927.push({id:'hallsite', name:'The New Hall, Going Up', at:()=>W.site27, r:420, note:'A fenced lot on the boards, and steel arriving by the truckload for the new Convention Hall. The frame goes up any day now.'});
