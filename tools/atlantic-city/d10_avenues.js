  // ---------- THE AVENUES: what stands along the streets behind the boards ("Keep enhancing the city details", the steward, 28 December 2026) ----------
  // Until now the house fronts there had no doors, the pavements no lamps, and the corners nothing but a traffic light. Here are: a door to
  // every front, with a step, and porches along the back of the hotel zone where there is room; street lamps of their year, and the pools of
  // light they throw; the plates with the streets' own names; what stands at a kerb (letter box, fire alarm, basket, news boxes, telephone,
  // meters); cars left at the kerb; the stops of the trolley and the jitney; washing in the back yards. (Research records STR-007 to 010,
  // TRN-005, TRN-009, TRN-011, ARC-017, ARC-046, ARC-047, ECO-039, and what HISTORY.md says is ours.)
  // Nothing here draws from the town's dice: what varies goes by a number from the place itself (avH). What people do here: g_street.js.
  const avH=(x,z,k)=>Math.abs(Math.sin(x*0.0173+z*0.0239+(k||0)*1.731+0.37)*43758.5453)%1, avPick=(L,h)=>L[Math.min(L.length-1,Math.floor(h*L.length))];
  const AVN={ LAMP:210, KERB:70 };
  // (the kit's round of sight goes by an instance's scale, and these are whole models at scale 1: H is how far one reaches)
  // (small things are laid down by stretches of the town, and a stretch is not drawn when it is farther off than they can be made out: avFar)
  const AV_FAR={avdoor:3600, avhood:3200, avhedge:3400, avchair:2200, avair:2600, avlamp:4600, avarm:4600, avpost:2600, avalarm:2600, avbask:2200, avnews:2400, avphone:2400, avstop:2600, avpark:4200, avparko:4200, avmeter:2200, avfence:3400, avwash:3400, avleaf:2600};
  function avBatch(geo, list, o, H){ if(!list.length) return null; const far=AV_FAR[o.key]; if(!far || o.noChunk){ const b=batch(geo, list, o); if(b) for(const m of b.all) if(m.geometry.boundingSphere) m.geometry.boundingSphere.radius+=H||0; return b; }
    const cells=new Map(); for(const v of list){ const k=Math.floor(v.x/2400); if(!cells.has(k)) cells.set(k,[]); cells.get(k).push(v); } let n=0, b=null;
    for(const L of cells.values()){ b=batch(n++ ? geo.clone() : geo, L, Object.assign({},o,{noChunk:true})); let x=0,z=0,r=0; for(const v of L){ x+=v.x/L.length; z+=v.z/L.length; } for(const v of L) r=Math.max(r,Math.hypot(v.x-x,v.z-z)); for(const m of b.all) if(m.geometry.boundingSphere) m.geometry.boundingSphere.radius+=H||0; W.avFar.push({ms:b.all, x, z, r, far}); }
    return b; }
  function avFarLook(){ const e=camera.matrixWorld.elements, h=Math.max(0,e[13]-200)*0.7; for(const g of W.avFar||[]){ const on=Math.hypot(g.x-e[12],g.z-e[14])-g.r+h<g.far; if(on!==g.on){ g.on=on; for(const m of g.ms) m.visible=on; } } }
  // of a model, only the faces that look up (for hfDrawn: a hundred parked cars need not be gone through screw by screw)
  function avTops(geo){ const g=geo.index ? geo.toNonIndexed() : geo, P=g.attributes.position.array, out=[]; for(let i=0;i<P.length;i+=9){ const ux=P[i+3]-P[i], uy=P[i+4]-P[i+1], uz=P[i+5]-P[i+2], wx=P[i+6]-P[i], wy=P[i+7]-P[i+1], wz=P[i+8]-P[i+2], nx=uy*wz-uz*wy, ny=uz*wx-ux*wz, nz=ux*wy-uy*wx; if(ny>5 && ny>0.2*Math.hypot(nx,ny,nz)) for(let k=0;k<9;k++) out.push(P[i+k]); }
    const T1=new T.BufferGeometry(); T1.setAttribute('position',new T.Float32BufferAttribute(out,3)); return T1; }
  const AV_GLOW=0xf4deaa, avLit=k=>{ const c=bwLin(AV_GLOW); return `if(vFix.r<0.0 && abs(vFix.r+${c.r.toFixed(4)})<0.003 && abs(vFix.b+${c.b.toFixed(4)})<0.003) diffuseColor.rgb=mix(diffuseColor.rgb*vec3(0.62,0.66,0.72), ${bwG3(0xffd890)}*${(k||2.6).toFixed(1)}, smoothstep(0.25,0.7,uNight));`; };
  const avPaint=()=>Object.assign({}, CAR_PAINT, {frag:CAR_PAINT.frag+avLit()});
  const avCyl=(a,b,h,x,y,z,c,n,rx,rz)=>({g:new T.CylinderGeometry(a,b,h,n||7), m:bwM(x,y,z,1,1,1,rx||0,0,rz||0), c, fix:1});
  // the height of what is stood on there above the pavement: a doorstep, a porch (g_walks: walkY)
  function avY(x, z){ const L=W.avPlates && W.avPlates.get(Math.floor(x/60)); let h=0; if(L) for(const p of L) if(x>=p[0] && x<=p[1] && z>=p[2] && z<=p[3] && p[4]>h) h=p[4]; return h; }
  function avPlate(x0,x1,z0,z1,h){ const M=W.avPlates; for(let k=Math.floor(x0/60);k<=Math.floor(x1/60);k++){ let L=M.get(k); if(!L) M.set(k,L=[]); L.push([x0,x1,Math.min(z0,z1),Math.max(z0,z1),h]); } }

  // the light on the ground under the lamps, and the painted lines where people cross. (Goes into the town's own ground: b_world.js, g4_now.js)
  function avGround(){ const A=MAP, now=NOW(), x0=(A.X0+1200).toFixed(1), wall=(A.AVE_W/2).toFixed(1), f=v=>v.toFixed(1);
    // (the old years: two white lines on each side of a crossing, worn by the wheels; later on broad ones, worn still more by 2027)
    const wear=TODAY() ? 0.5 : now ? 0.8 : 0.62;
    return `{ float cd=mod(p.x+${f(A.STREET/2)}, ${f(A.STREET)})-${f(A.STREET/2)}, cs=abs(cd), on=0.0, wr=mix(1.0,step(${TODAY()?'0.42':'0.2'},bwN(p*0.11+2.0)),${TODAY()?'0.85':'0.6'});
        if(av<${wall} && cs>44.0 && cs<80.0){ on=${now ? `step(46.0,cs)*step(cs,68.0)*step(fract(p.y/${TODAY()?'13.0':'22.0'}+0.25),0.5)` : 'max(1.0-step(0.9,abs(cs-47.0)),1.0-step(0.9,abs(cs-67.0)))'};
          on=max(on, (1.0-step(${now?'1.6':'0.0'},abs(cs-73.0)))); }
        else if(cs<42.0 && av>${wall}-1.0 && av<${f(A.AVE_W/2+34)}) on=${now ? `step(${f(A.AVE_W/2+4)},av)*step(av,${f(A.AVE_W/2+26)})*step(fract(p.x/${TODAY()?'13.0':'22.0'}+0.25),0.5)` : `max(1.0-step(0.9,abs(av-${f(A.AVE_W/2+4)})),1.0-step(0.9,abs(av-${f(A.AVE_W/2+26)})))`};
        c=mix(c, ${now ? bwG3(0xe6e4dc) : bwG3(0xd8d2cc)}, on*wr*${wear.toFixed(2)}*bwRange(p.x*0.4)); }
      { float n=smoothstep(0.3,0.75,uNight); if(n>0.01 && av<${f(A.AVE_W/2+70)}) for(int i=0;i<3;i++){ float zz=i==0?${f(A.PACIFIC)}:i==1?${f(A.ATLANTIC)}:${f(A.ARCTIC)}, dz=p.y-zz; if(abs(dz)>140.0) continue;
          ${now ? `float k=floor(p.x/${f(AVN.LAMP)}), s=mod(k+float(i),2.0)<0.5 ? 1.0 : -1.0; vec2 d=vec2(p.x-(k+0.5)*${f(AVN.LAMP)}, dz-s*23.0); float w=exp(-dot(d,d)/5200.0)${TODAY() ? '*(mod(k+float(i)*3.0,6.0)<0.5 ? 0.0 : 1.0)' : ''}; c*=1.0+n*w*${TODAY() ? '(mod(k+float(i),4.0)<1.5 ? vec3(2.3,2.5,2.9) : vec3(2.9,1.9,0.8))' : 'vec3(3.0,1.95,0.85)'};`
            : `float at=i==1 ? 1.0 : 0.0, sp=mix(${f(AVN.LAMP)},260.0,at), k=floor((p.x-(${x0})*at)/sp+0.5*at), s=at>0.5 ? sign(dz) : mod(k+float(i),2.0)<0.5 ? 1.0 : -1.0; vec2 d=vec2(p.x-(at>0.5 ? ${x0}+k*sp : (k+0.5)*sp), dz-s*mix(71.0,54.0,at)); float w=exp(-dot(d,d)/2600.0); c*=1.0+n*w*vec3(2.7,2.05,1.15);`} } }`; }

  // ---- which fronts there are: the rows as they were laid out (c_build.js keeps them in W.fronts), less those a yard has taken the place of ----
  function avFronts(){ const out=[], A=MAP, inY=(x,z)=>(W.yards||[]).some(D=>x>D[0]-4 && x<D[1]+4 && z>D[2]-4 && z<D[3]+4);
    for(const f of W.fronts||[]){ if(f.boards || inY(f.x,(f.z0+f.z1)/2)) continue;
      if(f.z1>-200){ out.push({x:f.x, w:f.w, z:f.z0, s:-1, top:f.top, shop:0, c:f.c, room:f.z0-(A.PACIFIC+A.AVE_W/2+30), av:A.PACIFIC}); continue; }   // (the hotel zone: its back is on Pacific Avenue)
      const z=f.s>0 ? f.z1 : f.z0, av=[A.PACIFIC,A.ATLANTIC,A.ARCTIC].find(v=>Math.abs(z-v)<120); out.push({x:f.x, w:f.w, z, s:f.s, top:f.top, shop:f.shop, c:f.c, room:av==null ? 60 : 10, av:av==null ? null : av, back:f.s>0 ? f.z0 : f.z1}); }
    return out; }

  // ---- doors: a leaf in its frame, a light over it, one low step on the pavement and the sill above it; and porches where there is room ----
  function buildFronts(){ const A=MAP, Y=A.TOWN_Y, now=NOW(), lite=W.quality<0.8, house=[], shop=[], leaf=[], leafS=[], hood=[], box=[], post=[], chairs=[], hedge=[], air=[];
    W.avPlates=new Map(); W.avDoors=[]; W.avSeats=[]; const F=avFronts(), old=!now, shut=(W.shutTown||[]);
    const WOOD=old ? [0x3d5a46,0x7a3028,0x5a3a24,0x2c4a5a,0x8a6a3a,0x24303c] : TODAY() ? [0x8a8e94,0x6a4a3a,0x4a4e54,0x7a3028] : [0x7a3a2a,0xb8b4a8,0x3a4a5a,0x5a6a4a,0x8a6a4a], TRIM=[0xf0e8d8,0xe8dcc0,0xd8d4cc];
    for(const f of F){ const h=avH(f.x,f.z,1), h2=avH(f.x,f.z,2), h3=avH(f.x,f.z,3), s=f.s, ry=s>0?0:Math.PI;
      if(f.shop && shut.some(q=>Math.abs(q[0]-f.x)<6 && Math.abs(q[2]-f.z)<6)) continue;   // (its gate is down)
      const lo=f.x-f.w/2+19, hi=f.x+f.w/2-19; if(hi<lo) continue;
      let x=f.shop ? Math.round((f.x-35)/70)*70+35 : f.x+(h<0.34?0:h<0.67?-1:1)*Math.max(0,f.w/2-34); if(x<lo || x>hi) x=clamp(f.x,lo,hi);
      const porch=!f.shop && f.room>=34 && f.top>Y+60 && h2<(TODAY()?0.5:0.75), D=porch ? 24 : 0, up=porch ? 7 : 0, c=avPick(WOOD,h3), d={x, z:f.z, s, y:Y+up+(f.shop?3:5.6), up, D, kind:f.shop?'shop':'house', i:0, o:0, want:0, busy:false, av:f.av, f, bad:TODAY() && !f.shop && avH(f.x,f.z,4)<0.13};
      const at={x, y:Y+up, z:f.z, s:1, ry, c:avPick(TRIM,h2)};
      if(f.shop){ d.i=leafS.length; leafS.push({x, y:d.y, z:f.z+s*0.9, s:1, ry, c}); shop.push(at); avPlate(x-16,x+16,f.z,f.z+s*8.4,3); avPlate(x-14,x+14,f.z-s*24,f.z,3); }
      else { d.i=leaf.length; leaf.push({x, y:d.y, z:f.z+s*0.9, s:1, ry, c:d.bad ? 0xc89a68 : c}); house.push(at); avPlate(x-15,x+15,f.z,f.z+s*9,up+4); avPlate(x-14,x+14,f.z-s*24,f.z,up+5.6);
        if(!porch && f.top>Y+58 && avH(f.x,f.z,5)<(now?0.3:0.6)) hood.push({x, y:Y, z:f.z, s:1, ry, c:avPick(old?[0x5a4a6a,0x3d5a46,0x7a3a30,0xe8dcc0]:[0x9aa0a8,0xe8e4dc,0x5a6a5a],h)}); }
      W.avDoors.push(d);
      if(porch){ // a porch: its floor, its roof on turned posts, a rail with a way through at the steps, chairs on it in a season for sitting out
        const w=Math.min(f.w-6, 118), px=clamp(x, f.x-f.w/2+w/2+2, f.x+f.w/2-w/2-2), z1=f.z+s*D, wood=avPick([0xf6eee0,0xe8dcc0,0xc8d8c8,0xf0dcc0],h), n=Math.max(2,Math.round(w/30)), rf=avPick([0x5a4a6a,0x4a5a50,0x7a4a40],h3);
        const B=(x,y,z,w,h,d,c,o)=>box.push(Object.assign({x,y,z,s:w,sy:h,sz:d,c},o||{}));
        B(px,Y,f.z+s*D/2,w,up,D,0xa89a84); B(px,Y+57,f.z+s*(D/2+1),w+6,3.4,D+5,rf); B(px,Y+53,z1-s*1.4,w,4,2.4,wood); B(x,Y,z1+s*4.6,30,3.8,9.2,0xb8ac98); avPlate(x-15,x+15,z1,z1+s*9.2,3.8); avPlate(px-w/2,px+w/2,f.z,z1,up);
        for(let i=0;i<=n;i++) post.push({x:px-w/2+2+i*(w-4)/n, y:Y+up, z:z1-s*1.4, s:2.4, sy:47, c:wood});
        for(let i=0;i<n;i++){ const a=px-w/2+2+i*(w-4)/n, b=px-w/2+2+(i+1)*(w-4)/n; const L=Math.max(a,Math.min(b,x-15)), R=Math.min(b,Math.max(a,x+15)); for(const [q0,q1] of [[a,Math.min(b,x-15)],[Math.max(a,x+15),b]]) if(q1-q0>3){ B((q0+q1)/2,Y+up+13,z1-s*1.4,q1-q0,1.8,1.6,wood); B((q0+q1)/2,Y+up+3.4,z1-s*1.4,q1-q0,1.2,1.2,wood); if(!lite) for(let q=q0+2.4;q<q1-1;q+=4.6) B(q,Y+up+4,z1-s*1.4,1,9.4,1,wood); } }
        hfHang(px-w/2,px+w/2,Math.min(f.z,z1),Math.max(f.z,z1),Y+60.4,Y+57,1); d.gate=[x,z1+s*15];
        if(!OFFS() || !TODAY() && avH(f.x,f.z,7)<0.5) for(const q of [-1,1]){ const cx=x+q*(20+9*h2), cz=f.z+s*8; if(Math.abs(cx-px)>w/2-9 || avH(cx,cz,8)<0.25) continue; chairs.push({x:cx, y:Y+up, z:cz, s:1, ry, c:avPick([0x6a4a2a,0x3d5a46,0xf0e8d8,0x8a3a2a],h3)}); W.avSeats.push({x:cx, z:cz+s*0.6, y:Y+up+BENCH_H, hd:ry, porch:1}); } }
      else if(!f.shop && f.room>=26 && !TODAY()){ const zg=f.z+s*(f.room-5); for(const [a,b] of [[f.x-f.w/2+3,x-13],[x+13,f.x+f.w/2-3]]) if(b-a>8) hedge.push({x:(a+b)/2, y:Y, z:zg, s:b-a, sy:12+4*h, sz:7, c:avPick([0x5a7a48,0x4a6a44,0x6a8450],h2)}); }
      // (a kitchen chair out by the door on a warm day; an air conditioner in the window in the later years)
      else if(!f.shop && !OFFS() && f.av!=null && f.av!==A.ATLANTIC && avH(f.x,f.z,9)<0.4){ const q=x>f.x ? -1 : 1, cx=x+q*24; if(cx>f.x-f.w/2+8 && cx<f.x+f.w/2-8){ const cz=f.z+s*5.4; chairs.push({x:cx, y:Y, z:cz, s:1, ry, c:avPick(now?[0xb8c4c8,0x8ab0a0,0xc8b48a]:[0x6a4a2a,0x8a6a4a,0x3d5a46],h3)}); W.avSeats.push({x:cx, z:cz+s*0.6, y:Y+BENCH_H, hd:ry}); } }
      if(now && !f.shop && f.top>Y+110) for(let k=0;k<3;k++){ if(avH(f.x+k*31,f.z,11)>0.42) continue; const wx=Math.round((f.x+(k-1)*f.w*0.3)/35)*35; if(Math.abs(wx-f.x)<f.w/2-12) air.push({x:wx, y:Y+Math.min(2,Math.floor((f.top-Y)/50)-1)*46+12, z:f.z, s:1, ry, c:0xc8c4bc}); } }
    // the models, each with its back to the wall (z 0) and its face to the street
    const W0=0xffffff, ST=0xb4aca0, DK=0x17131a, b=(w,h,d,x,y,z,c,fix)=>cBox(w,h,d,x,y,z,c,fix===undefined?1:fix), T0=(w,h,d,x,y,z)=>cBox(w,h,d,x,y,z,W0);
    const HG=[b(30,4,9,0,2,4.5,ST), b(25,1.8,2.4,0,4.9,1.2,0x8a8278), T0(2.8,48,2.8,-12,28,1.4), T0(2.8,48,2.8,12,28,1.4), T0(29,4.4,3.4,0,54,1.7), b(21.4,46,0.7,0,28.6,0.35,DK), b(20,5.4,0.9,0,47.8,0.6,AV_GLOW), T0(21.4,1.6,1.8,0,44.2,1)];
    if(!lite) HG.push(T0(4.4,2,4,-12,51,2), T0(4.4,2,4,12,51,2));
    avBatch(carGeo(HG), house, Object.assign({key:'avdoor', inkW:0.8}, avPaint()), 60);
    const SG=[b(32,3,8.4,0,1.5,4.2,ST), T0(2.6,52,2.8,-13.2,28,1.4), T0(2.6,52,2.8,13.2,28,1.4), T0(29,3,3.2,0,55,1.6), b(24,50,0.7,0,28,0.35,DK), b(23.4,5.6,0.9,0,50.4,0.6,AV_GLOW)];
    avBatch(carGeo(SG), shop, Object.assign({key:'avdoor', inkW:0.8}, avPaint()), 60);
    // (the leaf, hung at its left edge; it is drawn narrower as it opens inward: avDoorPut)
    const LG=[T0(20.6,38,1.1,10.3,19,0.55), b(6.6,12,0.5,5.6,10,1.3,0x2a2220), b(6.6,12,0.5,15,10,1.3,0x2a2220), b(15.6,14,0.5,10.3,27,1.3,now?0x5a6a72:0x4a5660), b(1.5,1.5,1.4,18.4,18,1.7,0xd8a848)];
    const LS=old ? [T0(23.4,46,1.1,11.7,23,0.55), b(18,26,0.5,11.7,29,1.3,0x566470), b(18,9,0.5,11.7,8.5,1.3,0x2a2220), b(1.4,6,1.4,21.4,20,1.8,0xd8a848)] : [T0(23.4,46,1.1,11.7,23,0.55), b(19.4,40,0.5,11.7,23.4,1.3,0x6a8694), b(18,1.4,1.2,11.7,20,1.8,0xe0e0e4)];
    W.avLeaf=[avBatch(carGeo(LG), leaf.map(q=>q), Object.assign({key:'avleaf', noChunk:true, noCull:true, ink:false}, CAR_PAINT)), avBatch(carGeo(LS), leafS.map(q=>q), Object.assign({key:'avleaf', noChunk:true, noCull:true, ink:false}, CAR_PAINT))];
    for(const d of W.avDoors) avDoorPut(d);
    // the hoods, a slab on two brackets
    avBatch(carGeo([T0(33,2.2,11,0,60,5.5), T0(29,2,9,0,62,4.5), b(1.8,7,7,-13,55.6,3.5,0x3a3440), b(1.8,7,7,13,55.6,3.5,0x3a3440)]), hood, Object.assign({key:'avhood', inkW:0.8}, CAR_PAINT), 60);
    for(const q of hood) hfHang(q.x-16,q.x+16,Math.min(q.z,q.z+(q.ry?-10:10)),Math.max(q.z,q.z+(q.ry?-10:10)),Y+63,Y+54,1);
    if(box.length) batch(bwGeo('box'), box, {key:'rail', chunk:3200, inkW:0.7}); if(post.length) batch(bwGeo('cyl'), post, {key:'rail', chunk:3200});
    if(hedge.length) batch(bwGeo('box'), hedge, {key:'avhedge', frag:'{ float n=bwN(vSW.xz*0.35+vSW.y*0.3); diffuseColor.rgb*=0.78+0.44*n; }'});
    if(chairs.length){ const c=[T0(11,1.3,10.6,0,BENCH_H-0.7,0), T0(11,1.8,1.2,0,20.6,-5.2), T0(11,1.4,1,0,15.6,-5)]; for(const q of [-1,1]) c.push(T0(1.3,21.4,1.3,q*4.8,10.7,-5), T0(1.3,BENCH_H-1.2,1.3,q*4.8,(BENCH_H-1.2)/2,4.6)); if(!lite) for(const q of [-2.4,0,2.4]) c.push(T0(0.9,10,0.7,q,15,-5)); avBatch(carGeo(c), chairs, Object.assign({key:'avchair', inkW:0.7}, CAR_PAINT), 40); }
    if(air.length) avBatch(carGeo([T0(17,11,8,0,5.5,4), b(14,7,0.6,0,5.6,8.2,0x6a6c70), b(19,1.2,3,0,-0.4,1.5,0x9a9ca0)]), air, Object.assign({key:'avair', inkW:0.7}, CAR_PAINT), 20);
    const S=W.stats.avenue={fronts:F.length, doors:W.avDoors.length, porches:F.length ? W.avDoors.filter(d=>d.D).length : 0, seats:W.avSeats.length}; return S; }
  const _avM={m:null,q:null,e:null,p:null,s:null};
  function avDoorPut(d){ const B=W.avLeaf && W.avLeaf[d.kind==='shop'?1:0]; if(!B) return; const M=_avM; if(!M.m){ M.m=new T.Matrix4(); M.q=new T.Quaternion(); M.e=new T.Euler(); M.p=new T.Vector3(); M.s=new T.Vector3(); }
    const w=d.kind==='shop' ? 11.7 : 10.3; M.m.compose(M.p.set(d.x-d.s*w,d.y,d.z+d.s*0.9), M.q.setFromEuler(M.e.set(0,d.s>0?0:Math.PI,0)), M.s.set(Math.max(0.12,Math.cos(d.o*1.45)),1,1)); B.m.setMatrixAt(d.i,M.m); B.m.instanceMatrix.needsUpdate=true; }

  // ---- the lamps. The old years: a globe on an iron post, on alternate sides of Pacific and Arctic, and on Atlantic, where the trolley's poles
  // stand, a lamp on a bracket from every pole. Later: tall steel poles with an arm out over the road; in 2027 one in six is dead
  function buildLamps(){ const A=MAP, Y=A.TOWN_Y, now=NOW(), posts=[], glob=[], arms=[], glMat={ key:'globe', cel:false, inkW:0.7, chunk:5000, frag:`{ float n=smoothstep(0.25,0.7,uNight), ok=step(0.8,diffuseColor.r); diffuseColor.rgb=mix(mix(diffuseColor.rgb, diffuseColor.rgb*0.4, n), mix(${bwG3(0xf6f0dc)}, ${bwG3(0xffd890)}*3.2, n), ok); }` };
    [A.PACIFIC,A.ATLANTIC,A.ARCTIC].forEach((av,i)=>{ if(!now && i===1) return; for(let k=Math.ceil((A.X0+900)/AVN.LAMP); (k+0.5)*AVN.LAMP<A.INLET_X-120; k++){ const x=(k+0.5)*AVN.LAMP, s=(((k+i)%2)+2)%2<0.5 ? 1 : -1, z=av+s*71; if(!now && Math.abs(x-TOWER.pac)<40 && i===0) continue;
        posts.push({x, y:Y, z, s:1, ry:s>0?0:Math.PI, c:0xffffff});
        if(now){ const dead=TODAY() && (((k+i*3)%6)+6)%6===0; glob.push({x, y:Y+186.5, z:z-s*48, s:9, sy:4, sz:15, c:dead ? 0x8a8678 : 0xffffff}); hfBox(x-3,x+3,z-3,z+3,Y+190,4); hfHang(x-6,x+6,z-s*54,z-s*34,Y+192,Y+184,3); }
        else { glob.push({x, y:Y+87, z, s:8.6, c:0xffffff}); hfBox(x-5,x+5,z-5,z+5,Y+99,3); } } });
    const G=now ? 0x9a9ea2 : 0x24352e; W.lampsAv=glob.filter(g=>g.c===0xffffff).map(g=>[g.x,g.y-(now?4:0),g.z]);   // (each has its halo by night: g_sun.js)
    const geo=now ? [avCyl(2.2,3.6,190,0,95,0,G,8), avCyl(4.6,5,3.8,0,1.9,0,0xa8a49c), avCyl(1.4,1.7,50,0,189,-24,G,6,Math.PI/2-0.05), cBox(6,3.4,17,0,190.4,-48,0x7a7e82,1)]
      : [avCyl(4.4,5.6,3.9,0,2,0,G,8), avCyl(2.6,3.8,9,0,8,0,G,8), avCyl(1.7,2.2,64,0,44,0,G,8), avCyl(3,3,2.4,0,26,0,G,8), avCyl(4.6,2.2,5,0,77,0,G,8), avCyl(0.6,3.6,5,0,97.4,0,0xb89048,8)];
    avBatch(carGeo(geo), posts, Object.assign({key:'avlamp', inkW:0.7}, CAR_PAINT), now?195:100);
    if(!now){ for(let x=A.X0+1200; x<A.INLET_X-300; x+=260) for(const s of [-1,1]){ const z=A.ATLANTIC+s*71; W.lampsAv.push([x,Y+80,z-s*17]); arms.push({x, y:Y, z, s:1, ry:s>0?0:Math.PI, c:0xffffff}); glob.push({x, y:Y+80, z:z-s*17, s:5, sy:5.6, sz:5, c:0xffffff}); hfHang(x-2,x+2,Math.min(z,z-s*18),Math.max(z,z-s*18),Y+88,Y+79,3); }
      avBatch(carGeo([avCyl(0.9,0.9,18,0,87.4,-9,0x24352e,6,Math.PI/2), avCyl(0.6,0.6,14,0,80,-5,0x24352e,5,Math.PI/4), {g:new T.ConeGeometry(9,6,10,1,true), m:bwM(0,86,-17,1), c:0x2f5a48, fix:1}]), arms, Object.assign({key:'avarm', inkW:0.7, side:T.DoubleSide}, CAR_PAINT), 95); }
    avBatch(bwGeo('sph'), glob, glMat, 10); W.stats.avenue.lamps=glob.length; }

  // ---- the streets' own names, on a plate: in the old years enamel on the corner house, white on blue; later on green blades on the signal's pole, or on top of the stop sign's ----
  function buildPlates(){ const A=MAP, Y=A.TOWN_Y, now=NOW(), XS=SIG_STREETS(), nm=new Map(ACMAP.ank.map(a=>[a[0],now ? a[10] : a[9]])), AVS=[[A.PACIFIC,'Pacific Avenue'],[A.ATLANTIC,'Atlantic Avenue'],[A.ARCTIC,'Arctic Avenue']];
    const names=[...AVS.map(a=>a[1]), ...XS.map(x=>nm.get(x)||'')], CW=256, CH=48, nx=4, ny=Math.ceil(names.length/nx);
    const short=t=>now ? t.replace(/ Avenue$/,' Ave').replace(/ Place$/,' Pl') : t.replace(/ Avenue$/,' Ave.').replace(/ Place$/,' Pl.');
    const at=tex('avnames',CW*nx,CH*ny,(g,w,h)=>{ g.fillStyle=now ? (TODAY()?'#1f6a44':'#1c5a34') : '#1f3a70'; g.fillRect(0,0,w,h); g.textAlign='center'; g.textBaseline='middle'; names.forEach((n,i)=>{ const x=(i%nx)*CW, y=Math.floor(i/nx)*CH, s=now ? short(n) : short(n).toUpperCase(); g.strokeStyle=g.fillStyle='#f6f2e6'; g.lineWidth=3; g.strokeRect(x+5.5,y+5.5,CW-11,CH-11); let fs=now?27:23; const font=()=>g.font=now ? `700 ${fs}px Helvetica, Arial, sans-serif` : `700 ${fs}px "Gill Sans", "Trebuchet MS", Arial, sans-serif`; font(); while(g.measureText(s).width>CW-26 && fs>10){ fs--; font(); } g.fillText(s,x+CW/2,y+CH/2+1.5); }); }, {clamp:true});
    const V=[], U=[], N=[], I=[]; const quad=(i,x,y,z,ux,uz,w,h,both)=>{ const u0=(i%nx)/nx, u1=u0+1/nx, v1=1-Math.floor(i/nx)/ny, v0=v1-1/ny; for(const q of both ? [1,-1] : [1]){ const a=ux*q, c=uz*q, n=V.length/3; V.push(x-a*w,y-h,z-c*w, x+a*w,y-h,z+c*w, x+a*w,y+h,z+c*w, x-a*w,y+h,z-c*w); U.push(u0,v0,u1,v0,u1,v1,u0,v1); for(let k=0;k<4;k++) N.push(-c,0,a); I.push(n,n+1,n+2,n,n+2,n+3); } };
    if(!now){ const H=new Map(); for(const f of avFronts()) if(f.av!=null && f.room<26){ for(const e of [-1,1]){ const x=f.x+e*(f.w/2), k=Math.round(x/A.STREET); if(Math.abs(x-k*A.STREET)<80) H.set(k+','+AVS.findIndex(a=>a[0]===f.av)+','+f.s+','+(-e), {x,z:f.z,s:f.s,e,k}); } }
      for(const [key,o] of H){ const ai=+key.split(',')[1], si=XS.indexOf(o.k*A.STREET); if(si<0) continue; quad(ai, o.x-o.e*17, Y+62, o.z+o.s*0.9, o.s, 0, 14, 2.7); quad(3+si, o.x+o.e*0.9, Y+62, o.z-o.s*17, 0, -o.e, 14, 2.7); } }
    else for(const X of XS) AVS.forEach(([av],ai)=>{ for(const q of [-1,1]){ const x=X+q*45.5, z=av+q*(A.AVE_W/2+6), si=XS.indexOf(X); if(SIG.at(av,X)){ quad(ai, x+q*15, Y+97, z, 1, 0, 13, 2.6, true); quad(3+si, x, Y+103.4, z+q*15, 0, 1, 13, 2.6, true); } else { quad(ai, x, Y+65.8, z, 1, 0, 13, 2.6, true); quad(3+si, x, Y+71, z, 0, 1, 13, 2.6, true); } } });
    if(!V.length) return; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(V,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I);
    const m=new T.Mesh(g, mat({key:'avnames',map:at,cel:false})); m.name='acw-avnames'; add(m); W.stats.avenue.plates=I.length/6; }

  // ---- what stands at the kerb near a corner. Everything is in the strip along the kerb, no deeper than the lamps, so there is room to walk behind it.
  // The colours of a letter box are those of its day: olive drab from the First World War till 1955, solid blue from about 1970 (HISTORY.md)
  function buildCorners(){ const A=MAP, Y=A.TOWN_Y, now=NOW(), L={post:[],alarm:[],bask:[],news:[],phone:[],meter:[],stop:[]}, n0=v=>((v-(A.X0+1200))%260+260)%260, pole=x=>!now && (n0(x)<8 || n0(x)>252);
    const T0=(w,h,d,x,y,z)=>cBox(w,h,d,x,y,z,0xffffff), F=(w,h,d,x,y,z,c)=>cBox(w,h,d,x,y,z,c,1); W.avMail=[]; W.avNews=[]; W.avStops=[];
    for(const av of [A.PACIFIC,A.ATLANTIC,A.ARCTIC]) for(const X of SIG_STREETS()) for(const sx of [-1,1]) for(const sz of [-1,1]){ const h=k=>avH(X+sx*3,av+sz*5,k), z=av+sz*69.4, ry=sz>0?0:Math.PI, busy=av!==A.ARCTIC, out=[]; let slot=0;
      const put=(list,o)=>{ for(;slot<3;slot++){ const x=X+sx*(80+8.6*slot); if(av===A.ATLANTIC && pole(x)) continue; slot++; const v=Object.assign({x,y:Y,z,s:1,ry,c:0xffffff},o||{}); list.push(v); return v; } return null; };
      if(h(1)<(busy?0.2:0.12)){ const v=put(L.post,{c:now?0x24468c:0x4e5a38}); if(v){ W.avMail.push(v); hfBox(v.x-4,v.x+4,v.z-3,v.z+3,Y+29,2); } }
      if(h(2)<0.1 && !TODAY()){ const v=put(L.alarm); if(v) hfBox(v.x-2,v.x+2,v.z-2,v.z+2,Y+46,4); }
      if(h(3)<(now?0.34:0.16)){ const v=put(L.bask,{c:now?(TODAY()?0x5a6068:0xc8a040):0x3d5a46}); if(v) hfBox(v.x-4,v.x+4,v.z-4,v.z+4,Y+20,2); }
      if(now && busy && h(4)<(TODAY()?0.1:0.26)) for(let k=0;k<(TODAY()?1:3);k++){ const v=put(L.news,{c:avPick(TODAY()?[0x8a8e94,0x9a4a3a]:[0xf0eee8,0xd8a828,0xc8302a,0x2a5ab8],h(20+k))}); if(v){ if(!TODAY()) W.avNews.push(v); hfBox(v.x-3,v.x+3,v.z-3,v.z+3,Y+27,2); } }
      if(now && h(5)<(TODAY()?0.06:0.16)){ const v=put(L.phone,{c:TODAY()?0x7a7e84:0x3a6ab0, ry:ry+Math.PI}); if(v) hfBox(v.x-4,v.x+4,v.z-4,v.z+4,Y+52,2); } }
    // the letter box: a round-topped iron box on four feet, its mouth to the pavement; in the old years smaller, on a post
    const half=new T.CylinderGeometry(4.2,4.2,10,10,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateX(-Math.PI/2);
    avBatch(carGeo([T0(10,17,8.4,0,12,0), {g:half, m:bwM(0,20.4,0,1), c:0xffffff}, F(8,1.2,0.6,0,19.4,4.4,0x141016), F(5,4.4,0.5,0,14.4,4.4,0xf0ead8), ...[-1,1].flatMap(a=>[-1,1].map(b=>F(1.4,3.9,1.4,a*4,1.95,b*3.2,0x2a2a2c)))]), L.post, Object.assign({key:'avpost', inkW:0.7}, CAR_PAINT), 28);
    avBatch(carGeo([avCyl(1.3,2.4,30,0,15,0,0x8a2420,7), F(8,10,6,0,35,0,0xb82a24), {g:new T.ConeGeometry(6.4,5,4).rotateY(Math.PI/4), m:bwM(0,42.4,0,1), c:0x8a2420, fix:1}, F(4.4,3.4,0.5,0,35.4,3.2,0xf0e8d8)]), L.alarm, Object.assign({key:'avalarm', inkW:0.7}, CAR_PAINT), 46);
    // the basket: wire, open at the top; by 2027 it is full and more is on the ground beside it
    const bk=[{g:new T.CylinderGeometry(4.6,3.8,18,10,1,true), m:bwM(0,9.6,0,1), c:0xffffff}, avCyl(4.9,4.9,1.4,0,18.8,0,0x2a2a2c,10), avCyl(4,4,1,0,0.6,0,0x2a2a2c,10), avCyl(4.4,4.4,1,0,15.6,0,0x8a8478,9)]; if(TODAY()) bk.push({g:new T.IcosahedronGeometry(4.4,1), m:bwM(0.6,19.6,0.4,1,0.7,1), c:0xe8e6e0, fix:1}, {g:new T.IcosahedronGeometry(3.7,1), m:bwM(7.4,2.7,0.6,1,0.8,1), c:0x1c1c22, fix:1});
    avBatch(carGeo(bk), L.bask, Object.assign({key:'avbask', inkW:0.7, side:T.DoubleSide}, CAR_PAINT, {frag:CAR_PAINT.frag+'{ if(vFix.r>0.0) diffuseColor.rgb*=mix(0.35,1.0,step(0.42,fract((vSW.x+vSW.z+vSW.y*0.5)/1.7))); }'}), 24);
    if(L.news.length) avBatch(carGeo([T0(8,11,7,0,20,0), F(6.4,6,0.5,0,21.4,3.8,TODAY()?0x3a3a3e:0xe8e4d4), F(4.6,1,0.6,0,23,3.9,0x141016), F(5.6,0.7,0.6,0,20.8,3.9,0x6a6a6a), F(1.6,14.4,1.6,0,7.2,0,0x3a3a40), F(7,1.2,6,0,0.6,0,0x3a3a40)]), L.news, Object.assign({key:'avnews', inkW:0.7}, CAR_PAINT), 28);
    // the telephone: a hood on a post, open to the pavement (by 2027 the hood is there, and the wires)
    if(L.phone.length) avBatch(carGeo([F(2.4,34,2.4,0,17,2.6,0x8a8e94), T0(12,20,1.2,0,42,3.6), T0(1.2,20,8,-5.6,42,0), T0(1.2,20,8,5.6,42,0), T0(12,1.6,9,0,52,0), ...(TODAY() ? [F(0.5,9,0.5,-1.6,40,1.6,0xc8402a), F(0.5,7,0.5,1,41,1.8,0x2a2a2c)] : [F(7,12,3,0,43,1.6,0x24242a), F(2,9,1.8,-4.4,43,-0.4,0x141016), F(4,4,0.4,0.8,44,-0.1,0xc8ccd0), F(0.5,8,0.5,-4,34.6,0,0x9a9ea2)])]), L.phone, Object.assign({key:'avphone', inkW:0.7}, CAR_PAINT), 54);
    // ---- the stops: where the cars of the line halt, on the near side of the crossing (g_street.js says who waits, and stops them). The trolley's
    // riders stand at the kerb and go out to it when it has stopped; the jitney comes to the kerb
    const line=now ? {av:A.PACIFIC, len:62, off:46, door:51, k:1} : {av:A.ATLANTIC, len:118, off:19, door:100, k:2};
    for(const X of SIG_STREETS()) if((((X/A.STREET)%line.k)+line.k)%line.k===0 && X>-7000 && X<A.INLET_X-420) for(const D of [-1,1]){ const at=X-D*(AVN_STOP.ave+line.len), dx=at+D*line.door; let px=dx+D*10; for(let q=0;q<8 && (pole(px) || Math.abs((((px%AVN.LAMP)+AVN.LAMP)%AVN.LAMP)-AVN.LAMP/2)<8);q++) px-=D*6;
      L.stop.push({x:px, y:Y, z:line.av+D*70, s:1, ry:D>0?0:Math.PI, c:0xffffff}); W.avStops.push({X, D, av:line.av, at, door:dx, z:line.av+D*77, side:line.av+D*(now ? line.off+19 : line.off+23), post:px, n:0}); hfBox(px-2,px+2,line.av+D*70-2,line.av+D*70+2,Y+(now?62:58),4); }
    const wire=L.phone.length>0, plate=tex('avstop',256,wire?170:128,(g,w,hh)=>{ const h=128; if(wire){ g.fillStyle=TODAY()?'#8a8e94':'#f4f6fa'; g.fillRect(0,h,w,hh-h); g.fillStyle=TODAY()?'#5a5e64':'#1f4a9a'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 34px Helvetica, Arial, sans-serif'; g.fillText('TELEPHONE',w/2,h+22); } if(now){ g.fillStyle=TODAY()?'#0f7a4a':'#1f4a9a'; g.fillRect(0,0,w,h); g.fillStyle='#ffffff'; g.fillRect(8,8,w-16,4); g.fillRect(8,h-12,w-16,4); } else { g.fillStyle='#f6f0e0'; g.fillRect(0,0,w,h); g.strokeStyle='#141016'; g.lineWidth=6; g.strokeRect(6,6,w-12,h-12); g.fillStyle='#141016'; }
      g.textAlign='center'; g.textBaseline='middle'; const T1=now ? 'JITNEY' : 'CARS', T2=now ? 'STOP HERE' : 'STOP HERE'; g.font=now ? '700 50px Helvetica, Arial, sans-serif' : '700 52px "Bodoni Moda", Georgia, serif'; g.fillText(T1,w/2,h*0.36); g.font=now ? '700 27px Helvetica, Arial, sans-serif' : '700 29px "Bodoni Moda", Georgia, serif'; g.fillText(T2,w/2,h*0.72); }, {clamp:true});
    avBatch(carGeo([avCyl(1.1,1.1,now?60:56,0,now?30:28,0,now?0x9a9ea2:0xf0ead8,6), F(2.6,8.8,16.6,0,now?54:50,0,0x2a2a2c), ...(now?[]:[avCyl(1.3,1.3,9,0,14,0,0x141016,6)])]), L.stop, Object.assign({key:'avstop', inkW:0.7}, CAR_PAINT), 62);
    { const V=[], U=[], N=[], I=[]; for(const s of L.stop) for(const q of [-1,1]){ const n=V.length/3, y=Y+(now?54:50), x=s.x+q*1.5; V.push(x,y-4,s.z+q*8, x,y-4,s.z-q*8, x,y+4,s.z-q*8, x,y+4,s.z+q*8); U.push(0,0,1,0,1,1,0,1); for(let k=0;k<4;k++) N.push(q,0,0); I.push(n,n+1,n+2,n,n+2,n+3); }
      // (the plate faces along the avenue, so whoever comes can read it; and the word on the back of a telephone's hood)
      const pv=V.length/12; for(const s of L.phone){ const q=Math.cos(s.ry||0), n=V.length/3, y=Y+48.6, z=s.z+q*4.35; V.push(s.x-q*4.6,y-1.7,z, s.x+q*4.6,y-1.7,z, s.x+q*4.6,y+1.7,z, s.x-q*4.6,y+1.7,z); U.push(0,0,1,0,1,0.25,0,0.25); for(let k=0;k<4;k++) N.push(0,0,q); I.push(n,n+1,n+2,n,n+2,n+3); } if(pv*4<V.length/3) for(let k=0;k<pv*4;k++) U[k*2+1]=0.25+0.75*U[k*2+1];
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(V,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); if(V.length){ const m=new T.Mesh(g, mat({key:'avstopp',map:plate,cel:false})); m.name='acw-avstopp'; add(m); } }
    // ---- cars left at the kerb: on the side streets that have no traffic of their own, and in the old years along Arctic Avenue too
    const PK=[], CG=now ? carsNow() : carsOld(), CK=now ? CG : CG.slice(0,2), hl=now ? 52 : 40, used=new Set((W.cars||[]).filter(c=>c.vert).map(c=>c.av)), COL=now ? (Y87() ? [0x8a5a3a,0xc8b48a,0x6a1a2a,0xf4f4f2,0x1a1a20,0x2a4a8a,0xa8a8a0,0x3a5a3a] : [0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0xc8202a,0x2a5ab8,0x3a4a5a]) : [0x141016,0x203a30,0x3a2030,0x2c3a6b,0x6a4a30,0x141016], much=Y32() ? 0.34 : TODAY() ? 0.34 : 0.5;
    const free=W.avFree=SIG_STREETS().filter(x=>!used.has(x) && x!==TOWER.pac && x!==TOWER.atl && x>-7400), step=hl*2+(now?26:22), park=(x,z,ry,k)=>{ if(avH(x,z,31)>much*(k||1)) return; const h=avH(x,z,32), kind=now ? (h<0.5 ? 0 : h<0.78 ? 1 : 2) : h<0.72 ? 0 : 1; PK.push({x:x+(avH(x,z,33)-0.5)*3, y:Y, z:z+(avH(x,z,34)-0.5)*10, s:1, ry:ry+(avH(x,z,35)-0.5)*0.05, c:avPick(COL,avH(x,z,36)), kind}); };
    for(const X of free) for(const [za,zb] of [[A.PACIFIC-A.AVE_W/2-56,A.ATLANTIC+A.AVE_W/2+56],[A.ATLANTIC-A.AVE_W/2-56,A.ARCTIC+A.AVE_W/2+56]]) for(const q of [-1,1]) for(let z=za-hl; z-hl>=zb; z-=step){ park(X+q*28, z, q>0?Math.PI:0); if(Y87() && X>-3000 && X<4300) L.meter.push({x:X+q*44.6, y:Y, z:z+6, s:1, ry:q>0?-Math.PI/2:Math.PI/2, c:0xffffff}); }
    if(!now) for(const X of SIG_STREETS()) for(const q of [-1,1]) for(let x=X+80+hl; x+hl<X+A.STREET-80; x+=step+14) if(X>-7000) park(x, A.ARCTIC+q*51, q>0?Math.PI/2:-Math.PI/2, 0.6);
    CK.forEach((g,k)=>avBatch(g, PK.filter(p=>p.kind===k), Object.assign({key:now?'avpark':'avparko'}, CAR_PAINT), 60));
    hfDrawn(CK.map((g,k)=>[avTops(g), PK.filter(p=>p.kind===k)]), true); W.avParked=PK;
    // (the meters of 1987 stand where the cars do. There were none before the second of August 1937: STR-010)
    if(L.meter.length) avBatch(carGeo([avCyl(1,1.2,30,0,15,0,0x8a8e94,6), F(4.6,7,3.4,0,33.4,0,0x9aa0a6), {g:new T.CylinderGeometry(2.3,2.3,3.4,10,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2).rotateX(0), m:bwM(0,36.8,0,1), c:0x9aa0a6, fix:1}, F(3,2.2,0.4,0,36.8,1.8,0xe8e4d4)]), L.meter, Object.assign({key:'avmeter', inkW:0.7}, CAR_PAINT), 42);
    Object.assign(W.stats.avenue,{mail:L.post.length, alarms:L.alarm.length, baskets:L.bask.length, news:L.news.length, phones:L.phone.length, stops:L.stop.length, parked:PK.length, meters:L.meter.length}); }
  // how far short of the crossing's middle the front of a car stops: before the painted lines, so that people cross in front of it (d4_corners: drive)
  const AVN_STOP={ ave:76, str:MAP.AVE_W/2+34 };

  // ---- the back yards behind Arctic Avenue: board fences between them, and washing on the line (not in the winter) ----
  function buildYards(){ const A=MAP, Y=A.TOWN_Y, fence=[], pole=[], line=[], wash=[]; const mid=-2342;
    for(const f of avFronts()){ if(f.back==null || f.z>-2000 || f.x<-6900) continue; const inl=f.s>0 ? -1 : 1, zb=f.back, room=Math.abs(mid-zb)-4; if(room<40) continue; const h=avH(f.x,f.z,41);
      fence.push({x:f.x-f.w/2-2, y:Y, z:zb+inl*room/2, s:1.6, sy:25, sz:room, c:avPick([0x9a8468,0x8a7a64,0xb0a48c],h)});
      if(f.s>0) fence.push({x:f.x, y:Y, z:mid, s:f.w+4, sy:25, sz:1.6, c:avPick([0x9a8468,0x8a7a64,0xb0a48c],h)});
      if(TODAY() || h>(Y87()?0.4:0.72)) continue; const n=f.w>120 ? 2 : 1; for(let k=0;k<n;k++){ const x=f.x+(n>1 ? (k-0.5)*f.w*0.5 : (h-0.35)*f.w*0.5), L=Math.min(room-12, 78), z0=zb+inl*1, z1=zb+inl*(L+1); pole.push({x, y:Y, z:z1, s:2, sy:52, c:0x6a5240}); line.push({x, y:Y+49.6, z:(z0+z1)/2, s:0.5, sy:0.5, sz:L, c:0xe8e4d8});
        let z=z0+inl*5; for(let j=0;j<9;j++){ const q=avH(x+j*7,z1,42), w=q<0.3 ? 17+6*q : 6+7*q, hh=q<0.3 ? 25 : 9+12*avH(x+j,z1,43); if(Math.abs(z+inl*w-z0)>L-3) break; if(avH(x+j*3,z1,44)>0.14) wash.push({x, y:Y+49.4, z:z+inl*w/2, s:1, sy:hh, sz:w, c:q<0.3 ? 0xfaf8f2 : avPick([0xfaf8f2,0xf4f0e4,0x9ab4d0,0xf0c8b8,0xe8d8a0,0xb8402c,0x3a4a6b],avH(x+j*5,z1,45)), k:0.97}); z+=inl*(w+2.6); } } }
    for(const q of fence) hfBox(q.x-q.s/2,q.x+q.s/2,q.z-q.sz/2,q.z+q.sz/2,Y+25,2);
    if(fence.length) batch(bwGeo('box'), fence, {key:'avfence', inkW:0.7, frag:'{ diffuseColor.rgb*=0.86+0.2*step(0.5,bwH(vec2(floor((vSW.x+vSW.z)/4.0),1.0))); diffuseColor.rgb=mix(diffuseColor.rgb, BW_INK, bwLine((fract((vSW.x+vSW.z)/4.0)-0.5)*4.0,0.25)*0.45*bwRange(vSW.x)); }'});
    if(pole.length) batch(bwGeo('cyl'), pole, {key:'pole', chunk:9000}); if(line.length) batch(bwGeo('boxc'), line, {key:'pole', ink:false, chunk:9000});
    // (each piece hangs from its line and swings from there)
    if(wash.length) avBatch(new T.PlaneGeometry(1,1,1,3).rotateY(Math.PI/2).translate(0,-0.5,0), wash, {key:'avwash', side:T.DoubleSide, ink:false, vtx:'bp.x+=(0.35+0.65*sin(uT*1.9+instanceMatrix[3].z*0.06+instanceMatrix[3].x*0.03))*5.0*(-position.y)*(-position.y);', frag:'{ diffuseColor.rgb*=0.94+0.06*sin(vSW.z*1.3); }'}, 30);
    W.stats.avenue.wash=wash.length; }

  // all of it, after the town, its lights and its traffic are there (h_tail.js)
  // the way in, while one stands at its stop with the doors folded back (g_street: stGate)
  function buildGate(){ W.avGate=null; if(!(W.avStops||[]).length) return; const old=!NOW(), x=old?-21.3:-18.9, z=old?100:51, y0=old?11:9, h=old?44:31, w=old?14:12.4, b=(a,c,d,px,py,pz,col,fix)=>cBox(a,c,d,px,py,pz,col,fix===undefined?1:fix);
    W.avGate=batch(carGeo([b(0.5,h,w,x,y0+h/2+1,z,0x120e14), b(3.6,h,1.1,x-1.8,y0+h/2+1,z-w/2+0.4,0xd8d8d8,0), b(3.6,h,1.1,x-1.8,y0+h/2+1,z+w/2-0.4,0xd8d8d8,0), b(5,1.4,w,x-2.2,y0-3.4,z,0x3a3440), b(0.4,2.6,w-3,x-0.4,y0+h-3,z,AV_GLOW)]), [0,1,2,3].map(()=>({x:0,y:-900,z:0,s:1,c:old?0x2f7a5a:0x9ad8f4})), Object.assign({key:'avgate', noCull:true, noChunk:true, noShadow:true, inkW:0.7}, avPaint())); W.avGate.n=0; }
  // ---- chalk on the side streets where the children are (g_street: the rope and the ball): hopscotch, its ten squares and a bow at the end. Not in the winter
  function buildChalk(){ if(OFFS() || !W.avFree) return; const A=MAP, V=[], U=[], N=[], I=[]; let n=0;
    const t=tex('avchalk',128,384,(g,w,h)=>{ g.clearRect(0,0,w,h); const r=k=>avH(k,7,51)-0.5, c=34, x0=w/2, L=[[0],[1],[2,3],[4],[5,6],[7],[8,9]]; g.lineCap='round'; g.font='700 21px "Comic Sans MS", "Chalkboard", "Trebuchet MS", sans-serif'; g.textAlign='center'; g.textBaseline='middle'; let y=h-12, k=0;
      const ln=(a,b,c2,d)=>{ for(let q=0;q<3;q++){ g.strokeStyle=`rgba(246,242,232,${0.42+0.2*avH(k,q,52)})`; g.lineWidth=2.2+1.4*avH(k+q,q,53); g.beginPath(); g.moveTo(a+2*r(k*3+q),b+2*r(k*5+q)); g.lineTo(c2+2*r(k*7+q),d+2*r(k*11+q)); g.stroke(); k++; } };
      for(const row of L){ const W2=row.length*c; for(const [i,s] of row.entries()){ const a=x0-W2/2+i*c; ln(a,y,a+c,y); ln(a,y-c-6,a+c,y-c-6); ln(a,y,a,y-c-6); ln(a+c,y,a+c,y-c-6); g.save(); g.translate(a+c/2,y-c/2-3); g.rotate(0.3*r(s+40)); g.fillStyle='rgba(246,242,232,0.8)'; g.fillText(s+1,0,1); g.restore(); } y-=c+6; }
      g.strokeStyle='rgba(246,242,232,0.7)'; g.lineWidth=3; g.beginPath(); g.arc(x0,y+4,c*0.98,Math.PI,0); g.stroke(); }, {clamp:true});
    for(const X of W.avFree) for(const [k,m] of [[0,(A.PACIFIC+A.ATLANTIC)/2],[1,(A.ATLANTIC+A.ARCTIC)/2]]){ if(Math.abs(X)>5400 || avH(X,m,54)>0.62) continue; const x=X+(avH(X,m,55)-0.5)*14, z=m+(avH(X,m,56)<0.5?-1:1)*(118+40*avH(X,m,57)), s=avH(X,m,58)<0.5?-1:1, a=(avH(X,m,59)-0.5)*0.16, c=Math.cos(a), e=Math.sin(a), b=V.length/3;
      for(const [p,q,u,v] of [[-14,42,0,0],[14,42,1,0],[14,-42,1,1],[-14,-42,0,1]]){ V.push(x+s*(p*c+q*e),A.TOWN_Y+0.35,z+s*(-p*e+q*c)); U.push(u,v); N.push(0,1,0); } I.push(b,b+1,b+2,b,b+2,b+3); n++; }
    if(!n) return; const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(V,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I);
    const m=mat({key:'avchalk', map:t, cel:false, transparent:true, depthWrite:false, frag:'{ diffuseColor.a*=1.0-smoothstep(500.0,1100.0,distance(cameraPosition,vSW)); if(diffuseColor.a<0.02) discard; }'}); m.polygonOffset=true; m.polygonOffsetFactor=-3; m.polygonOffsetUnits=-4;
    const q=new T.Mesh(g,m); q.name='acw-avchalk'; q.renderOrder=2; add(q); W.stats.avenue.chalk=n; }
  function buildAvenues(){ W.avFar=[]; buildFronts(); buildLamps(); buildPlates(); buildCorners(); buildYards(); buildGate(); buildChalk(); }
