  // ---------- THE ROLLING CHAIRS ----------
  // The boards' own carriage, since 1884. In 1927 and 1929 a boxy chair with a rounded front under a flat cloth roof on four slim
  // posts (research TRN-021, STR-020); in 1989 white wicker, navy plaid cushions, a dark brown roof with a fringe and a small dark
  // red plaque (TRN-047, BRD-050); today white wicker still, a red seat, a red and white striped roof on black poles, a number and
  // the card of fares in front (TRN-069, STR-035). The city's own size for one is 50 inches by 60 by 78 (TRN-026):
  // this one is about that, and some six inches higher for the hats.
  // The near ones are made whole, on wheels that turn as they roll; from across the boards a plainer one does.
  const CHAIR_R=8.6;
  function chairLook(){ const e=W.era;
    return e==='now' ? {wa:0xf4f1e8, wb:0xe2dccd, rim:0xffffff, seat:0xc22a32, seat2:null, roofA:0xd23a3a, roofB:0xfaf5ea, hang:null, crown:2.4, post:0x26242c, iron:0x2c2a33, spoke:0xb9bac4, plaque:0xffffff, card:1}
      : e==='1989' ? {wa:0xf1ede2, wb:0xdfd8c8, rim:0xfbf8ef, seat:0x27346a, seat2:0xe8e6ee, roofA:0x4a3228, roofB:0x4a3228, hang:0xf3ead8, crown:2.0, post:0x4a3a30, iron:0x35323b, spoke:0x77737f, plaque:0x7a1f28, card:1}
      : {wa:0xd9b274, wb:0xc79e60, rim:0x8a5e34, seat:0x3f5a48, seat2:null, roofA:0xf0e6cc, roofB:0xf0e6cc, hang:0x2c3a6b, crown:0.7, post:0x3a3440, iron:0x3a3440, spoke:0x9a6b3c, plaque:null, card:0}; }
  // (a skin wound the other way round is inside out: its room comes to less than nothing, and it is turned)
  function chairMerge(parts){ return bdMerge(parts.map(q=>{ let g=q[0]; if(g.index) g=g.toNonIndexed(); const p=g.attributes.position.array, N=g.attributes.normal.array; let v=0;
      for(let i=0;i<p.length;i+=9) v+=p[i]*(p[i+4]*p[i+8]-p[i+5]*p[i+7])-p[i+1]*(p[i+3]*p[i+8]-p[i+5]*p[i+6])+p[i+2]*(p[i+3]*p[i+7]-p[i+4]*p[i+6]);
      if(v<0){ for(let i=0;i<p.length;i+=9) for(const A of [p,N]) for(let k=0;k<3;k++){ const t=A[i+3+k]; A[i+3+k]=A[i+6+k]; A[i+6+k]=t; } for(let i=0;i<N.length;i++) N[i]=-N[i]; }
      return [g,q[1],q[2],q[3]]; })); }
  // who pushes it: navy in the old years; a white shirt and dark trousers in 1989 (TRN-047); today the city's rule, a collared shirt
  // and khaki, and a plain navy jacket over it when there is one (TRN-029, TRN-069)
  function chairMan(r){ if(!NOW()) return; const C=h=>{ const q=bwLin(h); return [q.r,q.g,q.b]; }, e=Y89(), over=r.kind==='nhood'||r.kind==='nsen';
    r.c1=C(over ? 0x22305c : e ? 0xf6f2e8 : 0xc22a32); r.c2=C(e ? 0x2b2a35 : 0xc8ae82); if(r.kind==='ntee') r.c3=C(e ? 0x2b2a35 : 0xc22a32); }
  // a cushion: a slab whose edges fall away
  function chairPad(w, h, d, nx, nz, paint){ const g0=new T.BoxGeometry(w,h,d,nx,1,nz), p=g0.attributes.position; for(let i=0;i<p.count;i++){ const x=p.getX(i)/(w/2), z=p.getZ(i)/(d/2), e=Math.max(0,1-0.55*(x**6+z**6)); if(p.getY(i)>0) p.setY(i,-h/2+h*(0.45+0.55*e)); }
    const g=g0.toNonIndexed(); g.computeVertexNormals(); return bdPaint(g, null, paint); }
  // a woven wall along a path on the floor: [x, z] points, and how high it stands at each; over and under in two tones
  function chairWall(path, n, rows, y0, top, th, L){ const c=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(p[0],0,p[1]))), R=[];
    for(let i=0;i<=n;i++){ const p=c.getPointAt(i/n), t=c.getTangentAt(i/n), nx=-t.z*th, nz=t.x*th, y1=top(p.x,p.z), r=[]; for(let k=0;k<=rows;k++){ const y=y0+(y1-y0)*k/rows; r.push([p.x-nx,y,p.z-nz]); } for(let k=rows;k>=0;k-=rows){ const y=y0+(y1-y0)*k/rows; r.push([p.x+nx,y,p.z+nz]); } R.push(r); }
    const m=R[0].length; return bdLoft(R, (f,a)=>(Math.floor(f*n)+Math.floor(a*m))%2 ? L.wa : L.wb); }
  function chairBody(L){ const old=W.era==='1927'||W.era==='1929', P=[], M=bwM, top=(x,z)=>24+13*Math.pow(clamp((5-z)/16,0,1),1.25)*(old ? 0.86 : 1);
    const U=[[-13.4,12],[-14.4,6],[-14.4,-3],[-11.4,-9.6],[0,-11.6],[11.4,-9.6],[14.4,-3],[14.4,6],[13.4,12]], c=new T.CatmullRomCurve3(U.map(p=>new T.Vector3(p[0],0,p[1])));
    P.push([chairWall(U, 28, 7, 9, top, 0.6, L)]);
    { const E=[]; for(let i=0;i<=10;i++){ const p=c.getPointAt(i/10); E.push([p.x, top(p.x,p.z)+0.4, p.z]); } P.push([bdTube(E, 1.05, L.rim, {seg:18,n:5})]); }   // (the rolled edge)
    // the rounded front, the floor, the step
    P.push([chairWall([[-13.4,12],[-11,16.4],[0,19],[11,16.4],[13.4,12]], 14, 3, 6, ()=>old ? 18.5 : 15.5, 0.5, L)]); P.push([bdTube([[-13.4,old?18.9:15.9,12],[-11,old?18.9:15.9,16.4],[0,old?18.9:15.9,19],[11,old?18.9:15.9,16.4],[13.4,old?18.9:15.9,12]], 0.8, L.rim, {seg:10,n:5})]);
    P.push([new T.BoxGeometry(24,1.4,21), M(0,8,1.5,1), old ? 0x7a5230 : 0x8a7a66]);
    // the cushions
    const plaid=L.seat2!=null, cloth=(a,b,x,y,z)=>!plaid ? L.seat : (Math.abs((x+50)%6-3)<0.9 || Math.abs((z+y+50)%6-3)<0.9) ? L.seat2 : L.seat;
    P.push([chairPad(26,4.4,13, plaid?12:6, plaid?6:4, cloth), M(0,16.4,0,1)], [chairPad(20,3.6,14, plaid?10:6, plaid?7:4, cloth), M(0,25.5,-7.6,1,1,1,Math.PI/2-0.16,0,0)]);
    // the roof on its posts: rows across, so its stripes run from front to back
    { const n=10, R=[], z0=-12.5, z1=14, k=8, w=15; for(let i=0;i<=k;i++){ const z=z0+(z1-z0)*i/k, e=1-0.5*Math.pow(Math.abs(i/k*2-1),4), r=[[-w,44.6,z],[-w,46.2,z]]; for(let j=0;j<=n;j++){ const x=-w+2*w*j/n; r.push([x, 47.6+L.crown*e*(1-(x/w)**2), z]); } r.push([w,46.2,z],[w,44.6,z],[w-0.8,44.6,z],[w-0.8,46.8,z],[0,46.8+L.crown*0.8*e,z],[-w+0.8,46.8,z],[-w+0.8,44.6,z]); R.push(r); }
      const m=R[0].length; P.push([bdLoft(R, (f,a)=>{ const j=Math.floor(a*m), i=Math.floor(f*k); if(f<=0 || f>=1) return L.hang!=null ? L.hang : L.roofB; if(j===0 || j===n+4) return L.hang!=null ? (old || i%2 ? L.hang : L.roofA) : i%2 ? L.roofA : L.roofB; if(j===1 || j===n+3) return L.roofA; return j>=2 && j<n+2 ? ((j-2)%2 ? L.roofB : L.roofA) : L.roofB; })]); }
    // (the cloth that hangs from its front and back edge, in its own stripes)
    for(const z of [-12.6,14.1]) for(let j=0;j<10;j++) P.push([new T.BoxGeometry(3,2.7,0.5), M(-13.5+3*j,45.6-(L.crown>1 && j%2 ? 0.5 : 0),z,1), L.hang!=null ? (old || j%2 ? L.hang : L.roofA) : j%2 ? L.roofB : L.roofA]);
    for(const x of [-13.2,13.2]) for(const z of [-9.4,10.6]) P.push([new T.CylinderGeometry(0.5,0.5,47-(z<0?30:23),5), M(x*(z<0?0.9:1),(47+(z<0?30:23))/2,z,1), L.post]);
    // the frame under it, up behind to the bar he pushes by
    for(const s of [-1,1]) P.push([bdTube([[s*11,25.6,-16.4],[s*11.6,19,-14.6],[s*11.8,9.4,-10],[s*11.8,6.8,2],[s*10.6,6.4,13]], 0.75, L.iron, {seg:9,n:5})]);
    P.push([new T.CylinderGeometry(0.9,0.9,24,6), M(0,25.8,-16.4,1,1,1,0,0,Math.PI/2), old ? 0x6a4a30 : L.post], [new T.CylinderGeometry(0.7,0.7,32,5), M(0,CHAIR_R,-1,1,1,1,0,0,Math.PI/2), L.iron], [new T.CylinderGeometry(0.6,0.6,6,5), M(0,6.4,13.4,1), L.iron]);
    if(L.plaque!=null) P.push([new T.BoxGeometry(7.4,3.4,0.5), M(0,old?13:11.6,19.6,1), L.plaque], [new T.BoxGeometry(5,0.7,0.3), M(0,11.9,19.9,1), L.plaque===0xffffff ? 0x26242c : 0xf3e2b0]);
    if(L.card){ P.push([new T.BoxGeometry(7,4.8,0.4), M(-7.6,18.6,17,1,1,1,-0.3,-0.42,0), 0xfdfbf4]); for(let i=0;i<3;i++) P.push([new T.BoxGeometry(i?4.6:5.4,0.6,0.3), M(-7.68,19.9-i*1.4,17.3+0.42*(i-1),1,1,1,-0.3,-0.42,0), i===1 ? 0xc22a32 : 0x26242c]); }
    return chairMerge(P); }
  // a wheel: a rim, eight spokes, a hub. (It lies in the plane across the axle: x is the axle.)
  function chairWheel(L){ const P=[[new T.TorusGeometry(CHAIR_R-0.7,0.75,5,20), bwM(0,0,0,1,1,1,0,Math.PI/2,0), L.iron], [new T.CylinderGeometry(1.5,1.5,2,8), bwM(0,0,0,1,1,1,0,0,Math.PI/2), L.iron]];
    for(let i=0;i<4;i++) P.push([new T.CylinderGeometry(0.3,0.3,2*(CHAIR_R-1),4,1,true), bwM(0,0,0,1,1,1,i*Math.PI/4,0,0), L.spoke]); return chairMerge(P); }
  function chairFar(L){ const P=[[new T.BoxGeometry(29,13,22), bwM(0,15.5,1,1), L.wa], [new T.BoxGeometry(27,18,4), bwM(0,28,-9,1), L.wb], [new T.BoxGeometry(26,3,18), bwM(0,21.6,2,1), L.seat], [new T.BoxGeometry(30,1.6,26.5), bwM(0,48,0.7,1), L.roofA===L.roofB ? L.roofA : 0xe88a80], [new T.BoxGeometry(30.4,2.4,26.9), bwM(0,45.9,0.7,1), L.hang!=null ? L.hang : L.roofB]];
    for(const x of [-13,13]) for(const z of [-9,10]) P.push([new T.CylinderGeometry(0.55,0.55,24,4), bwM(x,34.5,z,1), L.post]);
    for(const s of [-1,1]) P.push([new T.TorusGeometry(CHAIR_R-0.7,0.9,3,12), bwM(s*16.2,CHAIR_R,-1,1,1,1,0,Math.PI/2,0), L.iron], [new T.CylinderGeometry(1.6,1.6,2,6), bwM(s*16.2,CHAIR_R,-1,1,1,1,0,0,Math.PI/2), L.spoke]); return chairMerge(P); }
  function buildChairs(){
    if(!W.chairs || !W.chairs.length) return; const C=W.chairs, L=chairLook(), K=Math.min(C.length, W.quality<0.8 ? 6 : 10), REACH=620;
    const at=c=>({x:c.x, y:MAP.DECK_Y, z:c.z, s:1, ry:c.hd, c:0xffffff}), near=C.slice(0,K), wh=near.flatMap(c=>[at(c),at(c),at(c)]);
    const O={key:'chair', noCull:true, noChunk:true}, far=W.chairB=batch(chairFar(L), C.map(at), O), full=batch(chairBody(L), near.map(at), Object.assign({ink:0.0016,inkMax:0.7},O)), wheel=batch(chairWheel(L), wh, Object.assign({ink:0.0012,inkMax:0.45},O,{key:'chairw'}));
    // (whatever is drawn from one list of places: the shape, its ink, its shadow)
    const all=B=>{ const o=[]; W.root.traverse(q=>{ if(q.isInstancedMesh && q.instanceMatrix===B.m.instanceMatrix) o.push(q); }); return o; }, D=[far,full,wheel].map(B=>({B, L:all(B)}));
    const d=new T.Object3D(), w=new T.Object3D(), m=new T.Matrix4(), show=(k,n)=>{ D[k].B.m.instanceMatrix.needsUpdate=true; for(const q of D[k].L) q.count=n; }; w.rotation.order='YXZ';
    W.anim.push(()=>{ const E=camera.position; let nf=0;
      for(const c of C){ const q=c.L>0.5 ? pplBeat(W.t*c.sp+c.ph*c.L*2, c.L, c.hd) : [0,0,c.hd], hd=q[2], x=c.x+q[0]+Math.sin(hd)*20, z=c.z+q[1]+Math.cos(hd)*20;
        if(c.px!=null){ const s=(x-c.px)*Math.sin(hd)+(z-c.pz)*Math.cos(hd); if(Math.abs(s)<30) c.roll=((c.roll||0)+s/CHAIR_R)%(Math.PI*2); } c.px=x; c.pz=z; c.ph_=hd; c.d2=(x-E.x)**2+(z-E.z)**2+(MAP.DECK_Y+25-E.y)**2; c.nr=false; }
      const N=C.filter(c=>c.d2<REACH*REACH).sort((a,b)=>a.d2-b.d2).slice(0,K); N.forEach((c,i)=>{ c.nr=true; d.position.set(c.px,MAP.DECK_Y,c.pz); d.rotation.set(0,c.ph_,0); d.updateMatrix(); full.m.setMatrixAt(i,d.matrix);
        [[-16.2,CHAIR_R,-1,1],[16.2,CHAIR_R,-1,1],[0,3.6,13.6,0.42]].forEach(([wx,wy,wz,s],j)=>{ w.position.set(wx,wy,wz); w.rotation.set((c.roll||0)/s,0,0); w.scale.setScalar(s); w.updateMatrix(); m.multiplyMatrices(d.matrix,w.matrix); wheel.m.setMatrixAt(i*3+j,m); }); });
      for(const c of C) if(!c.nr){ d.position.set(c.px,MAP.DECK_Y,c.pz); d.rotation.set(0,c.ph_,0); d.updateMatrix(); far.m.setMatrixAt(nf++,d.matrix); }
      show(0,nf); show(1,N.length); show(2,N.length*3); }); }
