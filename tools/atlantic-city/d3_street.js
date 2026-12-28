  // ---------- THE STREET, CLOSE TO: cars by year at the people's scale, the trolley, kerbs and hydrants, the jetties ----------
  // (the people are about 7 units to the foot, so the cars are made to that: a 1927 sedan some 11 feet long and nearly 7 high,
  //  a 1987 sedan 15 feet long and under 5 high, a car of today 14 to 15 feet and an SUV near 6 high. The streets are drawn
  //  narrower than the real ones, so the cars are a little slim for their length, to keep two lanes on a side. Nothing here
  //  draws from the shuffle (rnd): what varies goes by a number from the thing itself)

  // a model from parts; a part marked fix keeps its own colour (tyres, glass, chrome, lamps) whatever the car is painted.
  // (its colour is stored negative, and CAR_PAINT puts it back after the paint is laid on)
  function carGeo(parts){
    const counts=parts.map(p=>{ if(p.g.index) p.g=p.g.toNonIndexed(); return p.g.attributes.position.count; });
    const g=bwMerge(parts), C=g.attributes.color.array; let o=0;
    parts.forEach((p,i)=>{ if(p.fix) for(let q=o*3;q<(o+counts[i])*3;q++) C[q]=-Math.max(C[q],0.002); o+=counts[i]; });
    return g; }
  const CAR_PAINT={ vdecl:'varying vec3 vFix;\n', vtx:'vFix=color;', fdecl:'varying vec3 vFix;\n', frag:'{ if(vFix.r<0.0) diffuseColor.rgb=-vFix; }' };
  const cBox=(w,h,l,x,y,z,c,fix,rx)=>({g:new T.BoxGeometry(w,h,l), m:bwM(x,y,z,1,1,1,rx||0,0,0), c, fix});
  const cWheel=(x,z,r,hub)=>[{g:new T.CylinderGeometry(r,r,3.6,14), m:bwM(x,r,z,1,1,1,0,0,Math.PI/2), c:0x1a1618, fix:1},
    {g:new T.CylinderGeometry(r*0.45,r*0.45,4.2,10), m:bwM(x,r,z,1,1,1,0,0,Math.PI/2), c:hub, fix:1}];

  // the trolley on Atlantic Avenue: a streetcar about 33 feet long and 10 high, green below, cream at the windows
  function trolleyGeo(){ const GL=0x4a5866;
    return carGeo([cBox(42,5,236,0,9,0,0x3a3440,1), cBox(40,26,230,0,25,0,0xffffff), cBox(40.6,20,226,0,48,0,BW.CREAM,1), cBox(41,12,206,0,49,0,GL,1),
      cBox(41.2,2,226,0,38.5,0,0x141016,1), cBox(42,3,234,0,59.5,0,0x5a4a6a,1), cBox(30,6,200,0,64,0,BW.CREAM,1), cBox(32,1.6,202,0,67.6,0,0x5a4a6a,1),
      cBox(34,10,3,0,47,113.6,GL,1), cBox(34,10,3,0,47,-113.6,GL,1), cBox(12,7,2,0,28,116,0xffe0a0,1), cBox(12,7,2,0,28,-116,0xffe0a0,1),
      cBox(36,6,6,0,8,119,0x3a3440,1), cBox(36,6,6,0,8,-119,0x3a3440,1),
      {g:new T.CylinderGeometry(0.8,0.8,66,5), m:bwM(0,84,-72,1,1,1,-1.03,0,0), c:0x141016, fix:1},
      // (the posts between the windows; and the folding doors at both ends, on both sides: it ran either way)
      ...[-85,-68,-51,-34,-17,0,17,34,51,68,85].map(z=>cBox(41.4,12,1.7,0,49,z,BW.CREAM,1)), ...[-1,1].flatMap(q=>[cBox(41.8,44,15,0,34,q*100,0xdedede), cBox(42.2,44,0.6,0,34,q*100,0x141016,1), cBox(42.2,18,4.6,0,45,q*100-3.7,GL,1), cBox(42.2,18,4.6,0,45,q*100+3.7,GL,1)])]); }

  // a car's lane: right-hand traffic (going towards the Inlet, the sea on its right), crossing to the other side at the end of
  // its run in a long U-turn
  function laneZ(av, off, u, dir){ const k=Math.min(1, Math.min(Math.abs(u-1), u, 2-u)/0.02); return av+dir*off*k; }

  // ---------- kerbs and hydrants: granite kerbstones along every avenue and street (STR-049), hydrants near the kerb ----------
  function buildKerbs(){
    const A=MAP, Y=A.TOWN_Y, k0=[], hy=[], half=A.AVE_W/2, AV=[A.PACIFIC, A.ATLANTIC, A.ARCTIC], now=NOW();
    const x0=A.X0+400, x1=A.INLET_X, hsh=v=>Math.abs(Math.sin(v*0.01931+0.77)*43758.5453)%1;
    const skip=(x,z)=>hallHides(x,z) || (!now && x>BRIGHT.x0-60 && x<BRIGHT.x1+60 && z>-560);
    const stone=v=>PICK_H([0xc8c4bc,0xbcb8b2,0xd0ccc4,0xb4b0aa], v);
    for(let k=Math.floor(x0/A.STREET); k*A.STREET<x1; k++){ const xa=k*A.STREET+42, xb=Math.min((k+1)*A.STREET-42, x1-6);   // (none out past the sea wall)
      if(xb<x0+40 || xa>x1-40) continue;
      // along the avenues, both sides
      for(const av of AV) for(const s of [-1,1]){ k0.push({x:(xa+xb)/2, y:Y, z:av+s*(half+1.5), s:xb-xa, sy:3.6, sz:3, c:stone(xa+av*s)});
        if(hsh(xa*3+av+s)<0.45){ const hx=hsh(xa+av*s)<0.5 ? xa+16 : xb-16; hy.push({x:hx, y:Y, z:av+s*(half+7), s:1, c:now ? (TODAY()?0xd8b030:0xc8302a) : 0xa8302a, ry:hsh(hx)*6}); } }
      // along the streets, between the avenues, and from Pacific down to the boards' walk
      const bands=[[A.ARCTIC-half, A.BAY_Z+80], [A.ATLANTIC-half, A.ARCTIC+half], [A.PACIFIC-half, A.ATLANTIC+half], [A.BW_Z0-70, A.PACIFIC+half]];
      for(const xs of xb<x1-7 ? [xa, xb] : [xa]) for(const [za,zb] of bands){ const zc=(za+zb)/2; if(skip(xs, zc)) continue;
        k0.push({x:xs-Math.sign(xs-k*A.STREET-A.STREET/2)*1.5, y:Y, z:zc, s:3, sy:3.6, sz:Math.abs(za-zb), c:stone(xs+zc)}); } }
    batch(bwGeo('box'), k0, {key:'kerb', ink:false, chunk:9000});   // (no ink: the ground's own line at the road's edge draws it)
    // the hydrant: a squat iron post, a dome cap, a nozzle each side (2½ feet: STR-049 gives none of its looks; these are ours)
    const hg=carGeo([{g:new T.CylinderGeometry(3,3.6,13.4,8), m:bwM(0,6.7,0,1), c:0xffffff}, {g:new T.CylinderGeometry(1.6,3.6,3,8), m:bwM(0,14.9,0,1), c:now?0xd8d8d0:0x3a3440, fix:1},
      {g:new T.CylinderGeometry(1.4,1.4,10,6), m:bwM(0,8,0,1,1,1,0,0,Math.PI/2), c:0xffffff}]);
    batch(hg, hy, Object.assign({key:'hydrant', chunk:9000}, CAR_PAINT));   // (few big pieces: small things, cheaper drawn in one go than sorted)
    W.stats.kerbs=k0.length; W.stats.hydrants=hy.length;
  }

  // ---------- the jetties: dark rock groins straight out across the beach into the surf, in 1987 and today (STR-030, STR-032,
  // MAP-035: nine of them, of wood and stone, most 500 to 600 feet; here from the boards' edge to past the waterline) ----------
  function buildGroins(){ W.groinX=[];
    const A=MAP, rocks=[], piles=[], h=v=>Math.abs(Math.sin(v*12.9898+78.233)*43758.5453)%1;
    // (tumbled stone at the foot of the sea wall, at the Inlet, thinning out where the sand of the point begins: in every year)
    { const wall=[]; for(let z=A.BAY_Z-60, i=0; z<130; z+=9.5, i++) for(let k=0;k<2;k++){ const q=z*1.7+k*31, r=(8+7*h(q))*(k?0.75:1)*(z>40?0.7:1); if(z>20 && h(q+9)<z/150) continue;
        wall.push({x:A.INLET_X+3+k*(9+6*h(q+1))+4*h(q+2), y:z>0 ? Math.max(sandY(A.INLET_X+6,z),-4)+r*0.1 : k ? -1.5+r*0.1 : 3+r*0.3, z:z+5*h(q+3), s:r, sy:r*(0.6+0.3*h(q+4)), sz:r*(0.8+0.5*h(q+5)), ry:h(q+6)*6, rx:h(q+7)*0.7, c:PICK_H([0x5a5458,0x6a6262,0x4c474c,0x746c68], q), gy:0}); }
      batch(new T.IcosahedronGeometry(1,0), wall, {key:'groin', inkW:0.8, chunk:6000}); }
    if(!NOW()) return;
    // (each one where the beach is clear: not through a lifeguard's stand or his boat, an umbrella, a pair of chairs, a sand sculpture, a pier or the pipe)
    const busy=[...(W.guards||[]).flatMap(g=>[[g[0],90],[g[0]+60,60]]), ...(W.umbrellas||[]).map(u=>[u[0],40]), ...(W.sculpts||[]).map(u=>[u[0],50]), ...(W.bchairs||[]).map(c=>[c.x,27]), ...PIERS.map(p=>[p.x,p.w/2+50]), ...STAIRS.map(x=>[x,60]), [PORT.x,110]];
    const clear=x=>{ for(let k=0;k<140;k++){ const xx=x+(k%2?1:-1)*Math.ceil(k/2)*10; if(busy.every(([bx,r])=>Math.abs(bx-xx)>r)) return xx; } return x; };
    const XS=[-8200,-6900,-5400,-3900,-600,600,2700,5100,6200].map(clear).filter(x=>x>A.BW_X0+200 && x<A.BW_X1-150);
    let n=0;
    for(const gx of XS){ const z1=shoreZ(gx)+170; W.groinX.push(gx);
      for(let z=A.BW_Z1+10, i=0; z<z1; z+=11, i++){ if(onPier(gx, z)) continue;
        for(const s of [-1,1]){ const q=gx*7+z*3+s, r=7+6*h(q), x=gx+s*(5+4*h(q+1)), y=Math.max(sandY(x,z), -6)+r*0.25;
          rocks.push({x, y, z:z+4*h(q+2), s:r, sy:r*(0.65+0.3*h(q+3)), sz:r*(0.8+0.4*h(q+4)), ry:h(q+5)*6, rx:h(q+6)*0.6, c:PICK_H([0x4a4448,0x55504e,0x3e3a3e,0x5e5854], q), gy:sandY(x,z)}); }
        if(i%3===0) piles.push({x:gx, y:sandY(gx,z)-6, z, s:3.4, sy:Math.max(16, 22-sandY(gx,z)*0.3), c:0x6a5240});
        if(i%3===0) hfBox(gx-11, gx+11, z-6, z+6, Math.max(sandY(gx,z),-6)+9, 1); }
      n++; }
    batch(new T.IcosahedronGeometry(1,0), rocks, {key:'groin', inkW:0.8, chunk:6000});
    if(piles.length) batch(bwGeo('box'), piles, {key:'pile'});
    W.groins=XS; W.stats.groins=n; W.stats.groinRocks=rocks.length;
  }
