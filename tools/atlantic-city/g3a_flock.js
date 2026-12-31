  // ---------- BIRDS, SCULPTED: how the Don, his boys, the skuas and the town's pigeons are made and moved ----------
  // One hand for all of them. A body is a skin drawn over a curved spine from the tail to the top of the neck, painted as it
  // goes; wings are made of feathers, laid in rows when folded and fanned when open; an eye has a lid that blinks and
  // droops; a head turns and the neck turns with it (in the drawing itself, so there is no joint to see). bdTick is what
  // moves them: a glance held and then changed, weight shifted, a word made with a wing the way hands are used in talk.
  function bdLoft(R, paint){   // R: rings of points, each the same number, each going round the same way
    const m=R[0].length, n=R.length, P=[], I=[], mid=r=>r.reduce((a,p)=>[a[0]+p[0]/m,a[1]+p[1]/m,a[2]+p[2]/m],[0,0,0]);
    for(const r of R) for(const p of r) P.push(...p); const a=P.length/3; P.push(...mid(R[0]), ...mid(R[n-1])); const F=[];
    for(let j=0;j<m;j++){ const k=(j+1)%m; I.push(a,k,j); F.push([0,(j+.5)/m]); }
    for(let i=0;i+1<n;i++) for(let j=0;j<m;j++){ const k=(j+1)%m, A=i*m+j, B=i*m+k, C=A+m, D=B+m; I.push(A,B,C, B,D,C); const f=[(i+.5)/(n-1),(j+.5)/m]; F.push(f,f); }
    for(let j=0;j<m;j++){ const k=(j+1)%m, o=(n-1)*m; I.push(a+1,o+j,o+k); F.push([1,(j+.5)/m]); }
    let g=new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P,3)); g.setIndex(I); g.computeVertexNormals(); g=g.toNonIndexed(); g.deleteAttribute('uv');
    return bdPaint(g, F, paint); }
  // (a colour to a face: a marking has an edge)
  function bdPaint(g, F, paint){ const p=g.attributes.position, C=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i+=3){ const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3, y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3, z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3, f=F ? F[i/3] : [0,0], c=bwLin(typeof paint==='function' ? paint(f[0],f[1],x,y,z) : paint);
      for(let k=0;k<3;k++){ C[(i+k)*3]=c.r; C[(i+k)*3+1]=c.g; C[(i+k)*3+2]=c.b; } }
    g.setAttribute('color', new T.BufferAttribute(C,3)); return g; }
  const bdCR=(a,b,c,d,t)=>0.5*((2*b)+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t*t*t);
  // a skin over a spine that lies in the middle plane. A station: [y, z, half-width, up, down] (up is the back's side)
  function bdSkin(st, n, per, paint){ const S=[]; for(let i=0;i+1<st.length;i++) for(let k=0;k<per;k++){ const t=k/per, q=j=>st[clamp(j,0,st.length-1)]; S.push(st[0].map((_,c)=>{ const v=bdCR(q(i-1)[c],q(i)[c],q(i+1)[c],q(i+2)[c],t); return c>1 ? Math.max(0.05,v) : v; })); } S.push(st[st.length-1]);
    const R=S.map((s,i)=>{ const p=S[Math.max(0,i-1)], q=S[Math.min(S.length-1,i+1)], dy=q[0]-p[0], dz=q[1]-p[1], l=Math.hypot(dy,dz)||1, uy=dz/l, uz=-dy/l;
      return Array.from({length:n},(_,j)=>{ const a=j/n*Math.PI*2, h=Math.sin(a)*(Math.sin(a)>0 ? s[3] : s[4]); return [s[2]*Math.cos(a), s[0]+uy*h, s[1]+uz*h]; }); });
    return bdLoft(R, paint); }
  // a tube along any path; r by how far along; flat: how much thinner one way
  function bdTube(pts, r, paint, o){ o=o||{}; const c=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))), n=o.seg||12, m=o.n||7, Fr=c.computeFrenetFrames(n,false), R=[];
    for(let i=0;i<=n;i++){ const f=i/n, p=c.getPointAt(f), N=Fr.normals[i], B=Fr.binormals[i], q=typeof r==='function' ? r(f) : r; R.push(Array.from({length:m},(_,j)=>{ const a=j/m*Math.PI*2, u=Math.cos(a)*q, v=Math.sin(a)*q*(o.flat||1); return [p.x+N.x*u+B.x*v, p.y+N.y*u+B.y*v, p.z+N.z*u+B.z*v]; })); }
    return bdLoft(R, paint); }
  // a shell of cloth over the same kind of spine, open at the front: from angle a0 round the back to a1
  function bdShell(st, a0, a1, n, per, th, paint){ const S=[]; for(let i=0;i+1<st.length;i++) for(let k=0;k<per;k++){ const t=k/per, q=j=>st[clamp(j,0,st.length-1)]; S.push(st[0].map((_,c)=>bdCR(q(i-1)[c],q(i)[c],q(i+1)[c],q(i+2)[c],t))); } S.push(st[st.length-1]);
    const at=(s,uy,uz,a,d)=>{ const h=Math.sin(a)*((Math.sin(a)>0 ? s[3] : s[4])+d); return [(s[2]+d)*Math.cos(a), s[0]+uy*h, s[1]+uz*h]; };
    return bdLoft(S.map((s,i)=>{ const p=S[Math.max(0,i-1)], q=S[Math.min(S.length-1,i+1)], dy=q[0]-p[0], dz=q[1]-p[1], l=Math.hypot(dy,dz)||1, uy=dz/l, uz=-dy/l, r=[], w=s[5]||0, A0=a0+w, A1=a1-w;
      for(let j=0;j<=n;j++) r.push(at(s,uy,uz,A0+(A1-A0)*j/n, th*(1+(s[6]||0)*Math.sin(j*2.4)))); for(let j=n;j>=0;j--) r.push(at(s,uy,uz,A0+(A1-A0)*j/n, 0)); return r; }), paint); }
  // one feather: flat, rounded, lying back along -z from its root; its tip may be another colour
  const bdLeaf=(L,w,c,tip,th,pt_)=>bdSkin([[0,0,w*0.5,th||0.32,th||0.32],[0.1,-L*0.3,w*0.94,th||0.34,th||0.34],[0.05,-L*0.68,w,th||0.3,th||0.3],[-0.1,-L*0.92,w*(pt_?0.34:0.66),0.2,0.2],[-0.2,-L,w*0.14,0.1,0.1]], 6, 2, tip==null ? c : f=>f>0.74 ? tip : c);
  // an eye: the ball with its iris and pupil turned outward and forward
  function bdEye(r, dir, iris, white, pup, lo){ const g=new T.SphereGeometry(1,lo?6:12,lo?5:10).toNonIndexed(), ci=Math.cos(0.98), cp=Math.cos(pup||0.52); bdPaint(g, null, (a,b,x,y)=>y>cp ? 0x120e14 : y>ci ? iris : white);
    g.scale(r,r,r); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), new T.Vector3(...dir).normalize()))); return g; }
  function bdHat(prof, c, band, y0, y1){ const g=new T.LatheGeometry(prof.map(p=>new T.Vector2(...p)), 18).toNonIndexed(); return bdPaint(g, null, (a,b,x,y,z)=>y>y0 && y<y1 && Math.hypot(x,z)<prof[Math.floor(prof.length/2)][0]*1.25 ? band : c); }
  // parts to one drawing: [shape] or [shape, where] or [shape, where, colour]
  function bdMerge(parts){ let n=0; const L=parts.filter(Boolean).map(p=>{ let g=p[0]; if(g.index) g=g.toNonIndexed(); if(p[2]!=null || !g.attributes.color) bdPaint(g, null, p[2]!=null ? p[2] : 0xffffff); if(p[1]) g.applyMatrix4(p[1]); n+=g.attributes.position.count; return [g,p[3]||0]; });
    const P=new Float32Array(n*3), N=new Float32Array(n*3), C=new Float32Array(n*3), U=new Float32Array(n*2); let o=0;
    for(const [g,k] of L){ const a=g.attributes, c=a.position.count; P.set(a.position.array,o*3); N.set(a.normal.array,o*3); C.set(a.color.array,o*3); for(let i=0;i<c;i++) U[(o+i)*2]=k; o+=c; g.dispose(); }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('uv',new T.BufferAttribute(U,2)); g.setAttribute('color',new T.BufferAttribute(C,3)); return g; }
  // (the neck: whatever is above y0 turns with the head, more the higher it is)
  const BD_VD='uniform vec4 uNk, uNb;', BD_VX=`{ float k=smoothstep(uNb.x,uNb.y,bp.y); if(k>0.0){ vec3 q=bp-vec3(0.0,uNb.x,uNb.z); float a=uNk.x*k, b=uNk.y*k, ca=cos(a), sa=sin(a), cb=cos(b), sb=sin(b);
      q.yz=vec2(cb*q.y-sb*q.z, sb*q.y+cb*q.z); hn.yz=vec2(cb*hn.y-sb*hn.z, sb*hn.y+cb*hn.z); q.xz=vec2(ca*q.x+sa*q.z, -sa*q.x+ca*q.z); hn.xz=vec2(ca*hn.x+sa*hn.z, -sa*hn.x+ca*hn.z); bp=q+vec3(0.0,uNb.x,uNb.z); }
      float br=uNk.w*smoothstep(uNb.w,uNb.w+3.0,bp.z)*(1.0-smoothstep(uNb.x-2.0,uNb.x+2.0,bp.y)); bp+=hn*br; }`;
  function bdMesh(parts, o){ o=o||{}; const g=bdMerge(parts), nk=o.neck, U=nk ? {uNk:{value:o.uNk}, uNb:{value:new T.Vector4(...nk)}} : {}, k=nk ? {uniforms:U, vdecl:BD_VD, vtx:BD_VX} : {}, m=new T.Mesh(g, mat(Object.assign({key:nk?'bdn':'bd', vc:true}, k)));
    const h=new T.Mesh(hanaHullGeo(g), inkMat(Object.assign({key:nk?'bdn':'bd', inkW:o.ink||0.8}, k))); h.name='ink'; m.add(h); return m; }
  // corners nearer each other than `c` become one, and the triangles that leave nothing of go (seen from where c is under a dot)
  function bdThin(g, c){ const p=g.attributes.position.array, N=g.attributes.normal.array, K=g.attributes.color.array, at=new Map(), id=[], P=[], M=[], C=[];
    for(let i=0;i<p.length;i+=3){ const k=Math.round(p[i]/c)+'_'+Math.round(p[i+1]/c)+'_'+Math.round(p[i+2]/c); let j=at.get(k); if(j===undefined) at.set(k,j=i); id.push(j); }
    for(let t=0;t<id.length;t+=3){ const a=id[t], b=id[t+1], d=id[t+2]; if(a===b || b===d || a===d) continue; [a,b,d].forEach((j,k)=>{ const o=(t+k)*3; for(let q=0;q<3;q++){ P.push(p[j+q]); M.push(N[o+q]); C.push(K[o+q]); } }); }
    const o=new T.BufferGeometry(); o.setAttribute('position',new T.Float32BufferAttribute(P,3)); o.setAttribute('normal',new T.Float32BufferAttribute(M,3)); o.setAttribute('color',new T.Float32BufferAttribute(C,3)); g.dispose(); return o; }
  // From a pier away none of the parts can be told apart, and each is a thing to draw. Whatever stands together (roots, each in
  // `home`) becomes one drawing beyond R, made as they happen to stand, and themselves again nearer. True when far.
  function bdFar(home, key, roots, d, R){ const S=home.userData, L=S.far=S.far||{}, was=L[key]; if(d<=(was ? R*0.92 : R)){ if(was){ home.remove(was); was.geometry.dispose(); was.children[0].geometry.dispose(); L[key]=null; for(const r of roots) r.visible=true; } return false; }
    if(was) return true; home.updateMatrixWorld(true); const inv=new T.Matrix4().copy(home.matrixWorld).invert(), P=[];
    for(const r of roots) r.traverseVisible(o=>{ if(!o.isMesh || o.isInstancedMesh || o.name==='ink' || !o.geometry.attributes.normal || o.material.transparent) return; const m=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld); let g=o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      if(m.determinant()<0) for(const a of Object.values(g.attributes)) for(let i=0;i+2<a.count;i+=3) for(let c=0;c<a.itemSize;c++){ const u=a.array[(i+1)*a.itemSize+c]; a.array[(i+1)*a.itemSize+c]=a.array[(i+2)*a.itemSize+c]; a.array[(i+2)*a.itemSize+c]=u; }   // (mirrored)
      P.push([g, m, g.attributes.color || !o.material.color ? null : o.material.color.clone().convertLinearToSRGB().getHex()]); });
    if(!P.length) return false; const g=bdThin(bdMerge(P), 0.95), m=bdMesh([[g]],{ink:0.8}); m.name='far-'+key; home.add(m); for(const r of roots) r.visible=false; L[key]=m; return true; }

  // ---- a wing folded along the side, in its rows ----
  function bdFold(s, P){ const L=P.L, h=P.h, G=[], row=(n,z0,z1,y0,y1,len,w,x,c,tip,p0,p1)=>{ for(let i=0;i<n;i++){ const f=n>1 ? i/(n-1) : 0; G.push([bdLeaf(len*(0.92+0.16*Math.sin(f*3)), w, typeof c==='function' ? c(i) : c, tip), bwM(s*(x-0.5*f*f),y0+(y1-y0)*f,z0+(z1-z0)*f, 1,1,1, 0,0,0).multiply(new T.Matrix4().makeRotationY(-s*0.05)).multiply(new T.Matrix4().makeRotationX(p0+(p1-p0)*f)).multiply(new T.Matrix4().makeRotationZ(Math.PI/2-s*0.24*(f-0.2)))]); } };
    row(4, -L*0.5,-L*0.5, h*0.16,-h*0.1, L*0.62, h*0.13, 0.1, P.prim, P.primTip, -0.1,0.1);
    row(6, -L*0.2,-L*0.3, h*0.34,-h*0.42, L*0.52, h*0.14, 0.75, P.sec, P.bar2, -0.2,0.2);
    row(5, -L*0.02,-L*0.1, h*0.36,-h*0.44, L*0.4, h*0.16, 1.3, P.cov, P.bar, -0.22,0.18);
    G.push([bdSkin([[-0.4,L*0.12,0.5,h*0.12,h*0.14],[0.2,L*0.05,1.5,h*0.34,h*0.36],[0.2,-L*0.12,1.8,h*0.42,h*0.44],[0,-L*0.28,1.2,h*0.3,h*0.34],[-0.2,-L*0.38,0.4,h*0.12,h*0.14]], 10, 2, P.cap), bwM(s*1.2,0,0,1)]);
    return bdMesh(G, {ink:P.ink}); }
  // ---- and the same wing open: an arm with its feathers, and a hand with its long ones, which lags behind ----
  function bdOpen(s, P){ const sh=new T.Group(), wr=new T.Group(), A=P.A, B=P.B, G=[], H=[]; wr.position.x=s*A; sh.add(wr);
    G.push([bdTube([[0,0,0],[s*A*0.5,0.6,0.6],[s*A,0,0]], f=>P.t*(1.15-0.4*f), P.cap, {seg:6})]);
    for(let i=0;i<6;i++) G.push([bdLeaf(P.w*(1.02-0.04*i), A*0.13, P.sec2||(typeof P.sec==='function' ? P.sec(i) : P.sec), P.bar2), bwM(s*A*(0.06+0.17*i),-0.25-0.05*i,0,1).multiply(new T.Matrix4().makeRotationY(-s*(0.02+0.03*i)))]);
    for(let i=0;i<5;i++) G.push([bdLeaf(P.w*0.52, A*0.15, typeof P.cov==='function' ? P.cov(i) : P.cov, P.bar), bwM(s*A*(0.1+0.2*i),0.35,0.5,1).multiply(new T.Matrix4().makeRotationY(-s*0.05*i))]);
    H.push([bdTube([[0,0,0],[s*B*0.5,0.3,0.4],[s*B,0,-0.6]], f=>P.t*(0.8-0.45*f), P.cap, {seg:5})]);
    for(let i=0;i<7;i++){ const f=i/6; H.push([bdLeaf(P.pL*(0.8+0.3*Math.sin(0.6+f*1.7)), A*0.105, P.prim, P.primTip, 0.3, true), bwM(s*B*(0.02+0.92*f),-0.2-0.05*i,-0.2,1).multiply(new T.Matrix4().makeRotationY(-s*(0.16+1.2*f*f)))]); }
    for(let i=0;i<3;i++) H.push([bdLeaf(P.pL*0.42, A*0.13, typeof P.cov==='function' ? P.cov(i+1) : P.cov, null), bwM(s*B*(0.1+0.28*i),0.3,0.3,1).multiply(new T.Matrix4().makeRotationY(-s*(0.14+0.34*i)))]);
    sh.add(bdMesh(G,{ink:P.ink})); wr.add(bdMesh(H,{ink:P.ink})); sh.visible=false; return {sh, wr, s}; }

  // ---- a whole bird from its parts ----
  function bdBird(o){ const root=new T.Group(), body=new T.Group(), neck=new T.Group(), head=new T.Group(), uNk=new T.Vector4(0,0,0,0); root.add(body); body.add(neck); neck.add(head);
    const [ny,nz]=o.neck; neck.position.set(0,ny,nz); neck.rotation.order='YXZ'; head.position.set(0,o.at[0]-ny,o.at[1]-nz);
    body.add(bdMesh(o.body, {neck:[ny,o.at[0]-1.5,nz,o.chest||0], uNk, ink:o.ink}));
    head.add(bdMesh(o.head, {ink:o.ink}));
    const M={root, body, neck, head, uNk, jaw:null, lids:[], brows:[], fold:[], open:[], P:o, hd:0, x:0, y:0, z:0,
      a:{ yaw:0, pit:0, roll:0, ty:0, tp:0, sacT:0, blT:1+3*Math.random(), bl:0, lid:o.lid||0, gT:0, g:null, gk:[0,0], wk:[0,0], pose:[[0,0,0,0],[0,0,0,0]], act:null, actT:2+5*Math.random(), at:0, sw:0, seed:Math.random()*99, jaw:0, puff:0, fly:0, brow:0, bt:0, beat:0, tr:0 } };
    if(o.jaw){ const j=new T.Group(); j.position.set(...o.jaw.at); j.add(bdMesh(o.jaw.parts,{ink:o.ink})); head.add(j); M.jaw=j; }
    if(o.eye) for(const s of [-1,1]){ const E=o.eye, g=new T.Group(), d=new T.Vector3(s*E.dir[0],E.dir[1],E.dir[2]).normalize(); g.position.set(s*E.x,E.y,E.z); g.lookAt(d.clone().add(g.position)); 
      const l=new T.Group(); l.add(bdMesh([[new T.SphereGeometry(E.r*1.13,10,5,0,Math.PI*2,0,Math.PI/2), null, E.lid]], {ink:0.5})); g.add(l); head.add(g); M.lids.push(l);
      if(E.brow){ const b=new T.Group(); b.position.set(s*(E.x+0.25*E.r), E.y+E.r*1.25, E.z+E.r*0.3); b.add(bdMesh([[bdLeaf(E.r*2.9,E.r*0.42,E.brow,null,E.r*0.3), bwM(0,0,E.r*1.5,1)]],{ink:0.5})); head.add(b); b.userData.s=s; M.brows.push(b); } }
    for(const s of [-1,1]){ if(o.fold){ const f=new T.Group(); f.position.set(s*o.fold.at[0],o.fold.at[1],o.fold.at[2]); f.add(bdFold(s,o.fold)); body.add(f); f.userData.s=s; M.fold.push(f); }
      if(o.open){ const w=bdOpen(s,o.open); w.sh.position.set(s*o.open.at[0],o.open.at[1],o.open.at[2]); w.sh.rotation.order='YZX'; body.add(w.sh); M.open.push(w); } }
    M.legs=[-1,1].map(s=>{ const g=new T.Group(); g.position.set(s*o.leg.x,o.leg.y,o.leg.z); g.add(bdMesh(o.leg.parts(s),{ink:o.ink})); root.add(g); return g; });
    root.scale.setScalar(o.scale||1); return M; }
  // a leg: a feathered thigh, a bent shank, a foot with its toes (web: the skin between them)
  function bdLegParts(h, r, c, o){ o=o||{}; const L=[], t=o.toe||4.6; if(o.thigh) L.push([bdSkin([[1.4,-0.4,o.tw*0.7,1.4,1.4],[-0.6,0,o.tw,1.7,1.7],[-h*0.34,0.5,r*1.25,r*1.3,r*1.3]],8,2,o.thigh)]);
    L.push([bdTube([[0,-h*0.2,0.2],[0,-h*0.52,-0.7],[0,-h+0.5,0.1]], f=>r*(1.05-0.2*f), c, {seg:5,n:6})]);
    for(const a of [-0.5,0,0.5]) L.push([bdTube([[0,-h+0.5,0],[Math.sin(a)*t*0.5,-h+0.55,Math.cos(a)*t*0.5],[Math.sin(a)*t,-h+0.12,Math.cos(a)*t]], f=>r*(0.72-0.42*f), f=>f>0.86 ? 0x1a1418 : c, {seg:4,n:5})]);
    L.push([bdTube([[0,-h+0.4,0],[0,-h+0.2,-t*0.3],[0,-h+0.1,-t*0.42]], r*0.42, c, {seg:3,n:5})]);
    if(o.web) L.push([bdSkin([[-h+0.2,0,r*0.5,0.12,0.12],[-h+0.24,t*0.45,t*0.26,0.12,0.12],[-h+0.16,t*0.92,t*0.46,0.1,0.1]],8,2,o.web)]);
    return L; }
  const bdTail=(n,L,w,c,tip,at,spread,pit,lo)=>Array.from({length:n},(_,i)=>{ const f=n>1 ? i/(n-1)*2-1 : 0; return [lo ? bdSkin([[0,0,w*0.6,0.4,0.4],[0,-L*0.72,w,0.3,0.3],[-0.1,-L,w*0.6,0.15,0.15]],4,1,f=>f>0.5 ? tip : c) : bdLeaf(L*(1-0.12*f*f),w,typeof c==='function' ? c(i) : c,tip), bwM(at[0]+f*w*0.5,at[1]-0.12*Math.abs(f)*3,at[2],1).multiply(new T.Matrix4().makeRotationY(-f*spread)).multiply(new T.Matrix4().makeRotationX(pit||0)).multiply(new T.Matrix4().makeRotationZ(-0.16*f))]; });

  // ---- the Don: an old brown pelican, white in the head, in a camel coat worn over his shoulders ----
  function makeDon(){
    const BR=0x7d6c5c, DK=0x5a4a40, CH=0x6e3522, CR=0xf3ead6, CO=0xc79a5c, CO2=0xa87c44, FUR=0x3b2a26, VE=0x7c2230, HOM=0x1d1b24;
    const st=[[9.5,-16,2.2,1.2,1.2],[11.5,-11.5,5.6,4.2,4.2],[13,-4.5,8.7,8,8.4],[16.4,2.6,8.7,7,8.2],[21.6,6,5.7,5.2,5.4],[26,6.2,3.8,3.7,3.9],[30.4,6.7,3.3,3.3,3.4],[33.4,7.9,1.6,1.6,1.6]];
    const paint=(f,a)=>{ const back=a<0.5 && a>0; if(f>0.62) return back && a>0.09 && a<0.41 ? CH : CR; if(f>0.3 && f<0.6 && a>0.58 && a<0.92) return VE; return back ? BR : DK; };
    const coat=[[24.6,3.2,5.6,5.2,5.4,-0.1],[21.6,0.6,8.7,6.6,7.2,-0.05],[16.4,-2.6,10.4,8.2,9,0,0.1],[9.6,-4.6,11,9.6,9.6,0.04,0.3],[2.2,-5.6,11.8,10.6,10.2,0.06,0.55]].map(s=>s);
    // (the coat's spine runs down from the neck: "up" is then toward the front, so it opens round a = 90 degrees)
    const B=[ [bdSkin(st,16,4,paint)], ...bdTail(5,8,1.9,DK,null,[0,9.6,-14],0.22,-0.1),
      [bdShell(coat, Math.PI*0.5+0.62, Math.PI*2.5-0.62, 18, 3, 0.7, (f,a,x,y,z)=>f>0.93 ? CO2 : Math.abs(x)<0.9 && z<-6 ? CO2 : CO)],
      [bdTube([[-4.6,16.8,11.4],[-6.6,21.4,7.4],[-6,24.6,2.4],[0,26,-0.6],[6,24.6,2.4],[6.6,21.4,7.4],[4.6,16.8,11.4]], f=>1.1+1.25*Math.sin(Math.PI*f)+0.16*Math.sin(f*70), (f,a)=>(Math.floor(f*26)+Math.floor(a*4))%3 ? FUR : 0x54403a, {seg:26,n:8})],
      // empty sleeves, hanging
      ...[-1,1].map(s=>[bdTube([[s*9.6,20,0.5],[s*12.2,14.5,1],[s*12.6,8,2],[s*12,4.6,2.6]], f=>1.9+0.5*f, f=>f>0.86 ? FUR : CO2, {seg:9,n:8})]),
      // the scarf's knot, the buttons, the chain, the flower
      [bdSkin([[23.6,10.2,0.5,0.4,0.4],[22.6,11.3,1.6,1,1],[21,11.6,0.7,0.6,0.6],[18.6,11.9,1.5,0.5,0.5],[16.4,12.1,0.5,0.3,0.3]],8,2,0xe9e2d2)],
      ...[[18.6,11.4],[15.6,11.7],[12.6,11.2]].map(([y,z])=>[new T.SphereGeometry(0.55,7,5), bwM(0,y,z,1), 0xe8c060]),
      [bdTube([[0,15.4,12],[2.2,13.7,11.7],[4.4,14.4,10.7],[5.6,15.6,9.4]], 0.24, 0xe8c060, {seg:8,n:5})],
      ...[0,1,2,3,4,5].map(i=>[new T.SphereGeometry(0.95,7,5), bwM(5.6+Math.cos(i*1.05)*0.75,20+Math.sin(i*1.05)*0.75,9.7,1), i%2 ? 0xd8412f : 0xb82a24]), [new T.SphereGeometry(0.7,6,5), bwM(5.6,20,10.5,1), 0xe8604a], [bdLeaf(2.6,0.6,0x4a8a4a), bwM(5.2,19,9.8,1,1,1,-1.3,0.3,0)] ];
    const H=[ [bdSkin([[1.2,-4,1.4,1.3,1.3],[1.6,-2.2,3.9,3.6,3.6],[1.8,1.2,4.5,4.2,4],[1.3,4.4,3.5,3.1,3.2],[0.8,7,2,1.6,1.7]],14,3,(f,a)=>a>0.12 && a<0.38 && f>0.2 && f<0.8 ? 0xecc766 : CR)],
      // the bill: long, flat, ridged, with a nail at the end
      [bdSkin([[0.9,5,2.3,1.5,0.7],[0.7,11,1.75,0.95,0.45],[0.4,19,1.6,0.75,0.4],[0.2,25,1.75,0.8,0.45],[-0.1,27.4,1.1,0.7,0.7],[-1.1,28.4,0.4,0.4,0.4]],10,3,(f,a)=>f>0.8 ? 0xdf7434 : a>0.16 && a<0.34 ? 0xb99482 : 0xdcc0a8)],
      ...[-1,1].map(s=>[bdEye(1.45,[s*0.86,0.12,0.5],0x9cc4d4,0xf2ead8,0.42), bwM(s*3.55,2.5,3.3,1)]),
      // the bags under his eyes, and the lines of a long life
      ...[-1,1].map(s=>[bdTube([[s*2.9,0.9,5],[s*4.1,0.7,3.7],[s*4.3,1.1,2.2]], f=>0.42*Math.sin(Math.PI*(0.15+0.7*f)), 0xcbb6a4, {seg:6,n:5})]),
      // a tuft at the back of the head
      ...[-0.4,0,0.4].map(x=>[bdLeaf(4.2,0.55,CR), bwM(x*1.6,3,-3,1,1,1,-0.5,x*0.7,0)]),
      // the homburg, a little forward
      [bdHat([[0.01,4.7],[1.5,4.5],[2.9,5],[3.6,4.6],[4,3.2],[4.3,1.75],[4.45,1.7],[4.6,0.4],[6.2,0.3],[7.2,0.9],[7.6,1.5],[7.4,0.7],[6.2,-0.2],[4.4,-0.4]], HOM, 0x9a2c38, 0.42, 1.74), bwM(0,4.5,-0.2, 1,1,1.13, 0.1,0,-0.05)] ];
    const J=[ [bdSkin([[0,0,2.1,0.5,1.2],[-0.8,5,2,0.5,3.6],[-0.9,10,1.9,0.5,3.9],[-0.5,15,1.7,0.45,2.2],[-0.2,20,1.4,0.4,0.7],[-0.1,22.2,0.6,0.3,0.3]],12,3,(f,a)=>a<0.5 ? 0xc8a48c : (Math.floor(f*17)%4===0 ? 0x54443c : 0x6b574a))] ];
    return bdBird({ scale:0.85, ink:0.95, body:B, head:H, neck:[22.5,6], at:[30.5,7.6], chest:2, jaw:{at:[0,0.2,5.4], parts:J},
      eye:{x:3.55,y:2.5,z:3.3,r:1.45,dir:[0.86,0.12,0.5],lid:0xcdb4a2,brow:0xf6f0e2}, lid:0.34,
      open:{at:[5.6,17.6,5.4], A:9.5,B:7,t:1.5,w:7.4,pL:9.4,cap:BR,cov:0x9c8b78,sec:0x6d5c4e,prim:0x3a302c,primTip:null,bar:0xb8a894,ink:0.9},
      leg:{x:3.5,y:6,z:1.6,parts:s=>bdLegParts(6,1.05,0x4a424c,{toe:6.4,web:0x3a343e})},
      kind:'pelican', slow:1 }); }

  // ---- Nicky: a cormorant in an undershirt and braces, all shoulders and neck ----
  function makeNicky(){
    const BK=0x1c2326, GL=0x26403e, GL2=0x1f3034, WH=0xe9e4d6, OR=0xe8963a;
    const st=[[3.4,-8.5,1.5,1,1],[7,-5.6,3.6,3,3.2],[11.6,-1.6,5.6,5,5.2],[16.4,1.2,6,4.9,5.4],[20,2.7,3.9,3.4,3.6],[22.8,2.7,2.3,2.2,2.3],[25.4,2.6,1.95,1.9,2],[27.4,3.5,1.1,1,1]];
    const paint=(f,a)=>{ const back=a>0 && a<0.5; if(f>0.3 && f<0.6){ const up=f>0.52, strap=(a>0.52 && a<0.6)||(a>0.9 && a<0.98)||(a>0.08 && a<0.16)||(a>0.34 && a<0.42); return up ? (strap ? WH : GL) : WH; } return back ? ((Math.floor(f*30)+Math.floor(a*16))%2 ? GL : GL2) : BK; };
    const B=[ [bdSkin(st,16,4,paint)], ...bdTail(5,9.5,1.1,BK,null,[0,4,-7],0.13,-0.55),
      ...[-1,1].map(s=>[bdTube([[s*2.4,8.2,4.3],[s*3.4,13,6],[s*3.5,17.6,5.2],[s*3,20.4,1.6],[s*2.4,17.6,-3.2],[s*1.6,12,-5.4]], 0.5, 0xb03a2e, {seg:14,n:5,flat:0.5})]),
      [bdSkin([[8.6,3.2,4.6,0.7,0.7],[7.4,2.6,5.2,0.9,0.9],[6.4,1.4,4.4,0.8,0.8]],12,1,0x4a4038)] ];
    const H=[ [bdSkin([[0.9,-3,1,0.9,0.9],[1.3,-1.4,2.5,2.2,2.2],[1.5,1,2.8,2.3,2.5],[1.1,3.2,1.9,1.6,1.8],[0.8,4.4,1.1,0.9,1]],12,3,(f,a)=>f>0.55 && a>0.52 ? OR : (Math.floor(a*12)%2 ? BK : 0x232c30))],
      [bdSkin([[0.95,4,1,0.75,0.4],[0.9,7,0.72,0.5,0.3],[0.8,10,0.6,0.45,0.35],[0.3,11.3,0.42,0.4,0.4],[-0.7,11.5,0.16,0.2,0.2]],8,2,(f,a)=>a<0.5 ? 0x3a3a42 : 0x5a5a62)],
      ...[-1,1].map(s=>[bdEye(0.95,[s*0.88,0.1,0.46],0x2fb8a4,0x1c2326,0.4), bwM(s*2.1,2,2,1)]),
      // an old scar, down through the brow
      [bdTube([[2.5,3.6,2.4],[2.95,2.4,2.9],[2.7,0.9,3.3]], 0.17, 0xc88a7a, {seg:5,n:4})] ];
    const J=[ [bdSkin([[0,0,1.1,0.35,1.3],[-0.1,3,0.75,0.3,0.9],[0,6,0.5,0.25,0.35],[0.1,7.4,0.2,0.15,0.15]],8,2,(f,a)=>f<0.45 && a>0.5 ? OR : 0x5a5a62)],
      [bdTube([[0.7,0.5,4.6],[2,0.2,6.6],[3.2,-0.3,8.4]], 0.16, 0xe8d8a8, {seg:3,n:4})] ];
    const M=bdBird({ scale:0.72, ink:0.95, body:B, head:H, neck:[19,2.6], at:[26,3.4], chest:1, jaw:{at:[0,0.2,3.6], parts:J},
      eye:{x:2.1,y:2,z:2,r:0.95,dir:[0.88,0.1,0.46],lid:0x2a3438,brow:0x141a1c}, lid:0.18,
      fold:{at:[5.3,16,-0.4],L:15,h:9.5,cap:GL,cov:i=>i%2?0x2b4a46:0x24403c,sec:0x202c30,prim:0x14181c,bar:null,bar2:null,ink:0.9},
      open:{at:[4.6,17.4,0.2],A:12,B:9,t:1.5,w:8.6,pL:11,cap:GL,cov:i=>i%2?0x2b4a46:0x24403c,sec:0x202c30,prim:0x14181c,ink:0.9},
      leg:{x:2.3,y:5.4,z:0.2,parts:s=>bdLegParts(5.4,0.95,0x1c1c22,{thigh:0x4a4038,tw:2.3,toe:5.4,web:0x141418})}, kind:'cormorant', slow:0.6 });
    const cap=bdMesh([ [bdSkin([[3.2,-3.4,1.6,0.6,0.4],[3.5,-1.6,3.3,1.2,0.5],[3.6,1.2,3.6,1.5,0.5],[3.4,3.6,2.8,1,0.5],[3.2,4.6,1,0.5,0.3]],14,2,(f,a)=>Math.floor(a*8)%2 ? 0x565060 : 0x4a4452)], [bdSkin([[3.1,3.2,2.6,0.3,0.3],[2.9,5,2.5,0.25,0.25],[2.5,6.4,1.4,0.2,0.2]],10,2,0x3a3542)], [new T.SphereGeometry(0.5,6,5), bwM(0,5,0.8,1), 0x3a3542] ]);
    M.head.add(cap); M.cap=cap; return M; }

  // ---- a pigeon: Sal, the crew, and (with nothing on) anybody ----
  // K: body, wing, bars, neck above and below, breast, tail band, legs
  const PIGEON={ blue:[0x98a3b4,0xa9b4c4,0x33343f,0x4f8f7c,0x7d5d94,0x8d95aa,0x2b2c36], check:[0x767f90,0x6a7384,0x2a2b34,0x3f8670,0x74558c,0x6e7488,0x24252e], red:[0xa8765c,0xb68668,0x6a3a2a,0x8a6a5a,0x9a5a6a,0xa07060,0x5a3428], pied:[0xe8e6e0,0xd8d8dc,0x4a4a55,0x6a9a8a,0x8a709a,0xe2ded8,0x3a3a44] };
  function pigeonParts(K, lo){ const [BO,WI,BAR,N1,N2,BR,TB]=K, n=lo ? 9 : 14, per=lo ? 1 : 4;
    const st=[[8.8,-10.5,2,1.1,1.1],[10,-7.4,4.4,3.4,3.4],[11.3,-2,6.5,5.8,5.8],[13.4,2.8,6.4,5.4,6.4],[17,4.9,4.6,4.1,4.5],[19.6,4.7,3.5,3.2,3.4],[21.6,4.9,2.9,2.7,2.8],[23.2,5.7,1.3,1.2,1.2]];
    const skin=(f,a)=>f>0.5 && f<0.94 ? (f<0.62 ? N2 : ((Math.floor(f*22)+Math.floor(a*10))%3 ? N1 : N2)) : f>0.24 && f<=0.5 && a>0.5 ? BR : a>0.5 ? BR : BO;
    return { body:[ [bdSkin(st,n,per,skin)], ...bdTail(lo?3:7,lo?8.5:9.5,lo?2:1.3,BO,TB,[0,9.3,-8.6],0.24,-0.06,lo) ],
      head:[ [bdSkin([[1.2,-2.2,1,0.9,0.9],[1.5,-0.9,2.6,2.4,2.4],[1.7,1.1,2.8,2.5,2.5],[1.2,3.1,1.7,1.4,1.5],[1,4,0.9,0.7,0.8]],lo?8:12,lo?1:3,BO)],
        [bdSkin([[1.05,3.6,0.8,0.6,0.3],[0.9,5.2,0.5,0.4,0.25],[0.4,6.5,0.16,0.2,0.15]],lo?5:6,lo?1:2,0x3c3642)], [bdSkin([[1.5,3.4,0.6,0.35,0.3],[1.55,4.1,0.75,0.5,0.35],[1.35,4.9,0.4,0.25,0.25]],lo?4:6,1,0xf0e8da)],
        ...[-1,1].map(s=>[lo ? bdEye(0.62,[s*0.96,0.06,0.28],0xe8762a,0xe8762a,0.75,1) : bdEye(0.92,[s*0.94,0.08,0.34],0xe8762a,0xd8c8bc,0.46), bwM(s*(lo?2.3:2.15),2,1.5,1)]) ],
      jaw:[ [bdSkin([[0,0,0.62,0.2,0.4],[-0.05,1.6,0.42,0.18,0.3],[0,2.8,0.14,0.12,0.12]],6,2,0x3c3642)] ],
      fold:{at:[5.2,13.2,0.6],L:15,h:8.6,cap:WI,cov:WI,sec:WI,prim:BAR,bar:BAR,bar2:BAR,ink:0.8}, open:{at:[4.4,14.4,1],A:9.5,B:8,t:1.25,w:7.4,pL:10,cap:WI,cov:WI,sec:WI,prim:mixHex(BAR,WI,0.4),primTip:BAR,bar:BAR,bar2:BAR,ink:0.8} }; }
  function mixHex(a,b,f){ const c=k=>Math.round(((a>>k)&255)*(1-f)+((b>>k)&255)*f); return (c(16)<<16)|(c(8)<<8)|c(0); }
  function makePigeon(K, X){ const P=pigeonParts(K);
    return bdBird({ scale:0.5, ink:0.85, body:[...P.body, ...(X.body||[])], head:[...P.head, ...(X.head||[])], neck:[17,4.8], at:[21.4,5.1], chest:1, jaw:{at:[0,0.75,3.7], parts:P.jaw},
      eye:{x:2.15,y:2,z:1.5,r:0.92,dir:[0.94,0.08,0.34],lid:mixHex(K[0],0xf0e0d8,0.4),brow:X.brow||null}, lid:X.lid||0.05, fold:P.fold, open:P.open,
      leg:{x:2,y:5.4,z:0.4,parts:s=>bdLegParts(5.4,0.62,0xcf5f62,{thigh:K[5],tw:2,toe:3.8})}, kind:'pigeon', slow:0 }); }
  // Sal: a derby, a bow tie, a loud waistcoat, and never still
  function makeSal(){ const V=0xd8a83a, V2=0xa8621f, vs=[[11.6,-0.9,6.55,5.8,6],[13.4,2.8,6.4,5.4,6.4],[15.2,4.3,5.5,4.8,5.6],[17,4.9,4.6,4.1,4.5]]; return makePigeon(PIGEON.blue, { lid:0.12, brow:0x4a5262,
      body:[ [bdShell(vs, Math.PI*1.02, Math.PI*1.98, 14, 4, 0.3, (f,a,x,y)=>(Math.floor(y*0.62)+Math.floor(x*0.62+50))%2 ? V : V2)],
        [new T.SphereGeometry(0.7,7,5), bwM(0,17.4,9.5,1), 0xb82a34], ...[-1,1].map(s=>[new T.ConeGeometry(1.35,2.6,5), bwM(s*1.6,17.4,9.3,1,1,0.5,0,0,s*Math.PI/2), 0xd03a44]),
        ...[[14.7,9.6],[12.4,9.9],[10.2,9.2]].map(([y,z])=>[new T.SphereGeometry(0.42,6,4), bwM(0,y,z,1), 0xf0e4c0]) ],
      head:[ [bdHat([[0.01,4.6],[1.4,4.4],[2.5,3.5],[3,2.1],[3.1,0.6],[4.4,0.5],[5,1],[4.9,0.3],[3.8,-0.2],[2.6,-0.3]], 0x1d1b24, 0x7a6644, 0.55, 1.5), bwM(0.2,3.7,0.4,1,1,1.05,0.1,0,-0.14)] ] }); }
  function makeCrewBird(i){ const K=[PIGEON.check,PIGEON.red,PIGEON.pied,PIGEON.blue][i%4], C=[[0x4a4652,0x3a3642],[0x6a3a2a,0x542c20],[0x2f4a3a,0x243a2e],[0x5a5040,0x463e32]][i%4], N=[0xb03a2e,0xd8b04a,0x3a6a9a,0x7a8a4a][i%4];
    return makePigeon(K, { lid:[0.3,0,0.18,0.42][i%4], brow:C[1],
      body:[ [bdTube([[-4.4,17,2.4],[-4,16.2,7.4],[0,15.4,9.9],[4,16.2,7.4],[4.4,17,2.4],[0,18,0.4],[-4.4,17,2.4]], 0.85, N, {seg:16,n:6})], [bdLeaf(3.6,1.2,N), bwM(0.6,15.2,10.2,1,1,1,-1.25,0.2,0)] ],
      head:[ [bdSkin([[3.5,-2.6,1.6,0.6,0.4],[3.8,-1,3,1.2,0.5],[3.9,1.2,3.2,1.4,0.5],[3.7,3.2,2.4,0.9,0.4]],12,2,(f,a)=>Math.floor(a*8)%2 ? C[0] : C[1])], [bdSkin([[3.4,2.8,2.3,0.3,0.3],[3.1,4.5,2.1,0.25,0.25],[2.7,5.6,1.2,0.2,0.2]],10,1,C[1])] ] }); }

  // Augie Gazza, the Don's fence: a magpie, slim and glossy, with a long green tail, a jeweller's glass in one eye, a green
  // eyeshade and a waistcoat with more pockets than he needs
  function makeMagpie(){
    const BK=0x17161e, WH=0xf4f1e8, BL=0x233a66, GN=0x1d5a4e, VE=0x3c2f52, VE2=0x31264a, GO=0xe8b93a;
    const st=[[9.4,-9.5,1.6,1,1],[10.4,-6.6,3.7,3,3],[11.6,-1.6,5.4,5,5],[13.8,2.6,5.3,4.6,5.2],[17.2,4.6,4.1,3.7,4],[20.2,4.7,3.3,3,3.1],[22.4,5,2.7,2.5,2.6],[24,5.8,1.2,1.1,1.1]];
    const vs=[[11,-2.6,5.65,5.2,5.3],[13.4,1.8,5.65,4.9,5.5],[15.6,3.8,4.9,4.3,4.9],[17.6,4.7,4.2,3.8,4.1]];
    const skin=(f,a,x,y,z)=>f<0.4 ? (a>0.5 ? WH : a>0.08 && a<0.42 ? BK : WH) : BK;
    return bdBird({ scale:0.6, ink:0.9,
      body:[ [bdSkin(st,14,4,skin)], ...bdTail(7,19,1.35,i=>i%2?GN:BL,BK,[0,10,-7.8],0.17,-0.2),
        [bdShell(vs, Math.PI*1.04, Math.PI*1.96, 14, 4, 0.3, (f,a,x)=>Math.abs((x*1.1+40)%2-1)<0.28 ? VE2 : VE)],                          // a striped waistcoat, its buttons, a chain
        ...[[15.4,9.05],[13.4,8.9],[11.3,7.7]].map(([y,z])=>[new T.SphereGeometry(0.4,6,4), bwM(0,y,z,1), GO]),
        [bdTube([[-3.6,12.4,6.4],[-1.8,11.4,8.3],[0.2,12.2,8.7]], 0.26, GO, {seg:8,n:5})],
        [new T.SphereGeometry(0.75,7,5), bwM(0,18.1,8.7,1), 0x1f6a58], ...[-1,1].map(s=>[bdLeaf(3.4,1.15,0x1f6a58,null,0.45,true), bwM(s*0.4,17.8,8.7,1,1,1,-1.25,s*0.34,0)]), [new T.SphereGeometry(0.42,6,4), bwM(0,17,9.15,1), GO] ],   // a tie, and a pin in it
      head:[ [bdSkin([[1.2,-2.2,1,0.9,0.9],[1.6,-0.9,2.5,2.3,2.3],[1.8,1.1,2.7,2.4,2.4],[1.3,3,1.7,1.4,1.5],[1.1,3.9,1,0.8,0.8]],12,3,BK)], [bdSkin([[1.25,3.5,1,0.85,0.4],[1.1,5.4,0.8,0.7,0.35],[0.6,7.4,0.42,0.42,0.25],[0,8.4,0.12,0.14,0.12]],8,2,0x24202a)],
        [bdEye(0.86,[-0.94,0.08,0.34],0x3a2418,0x1a1418,0.6), bwM(-2.05,2.1,1.6,1)],
        [new T.CylinderGeometry(1.25,1.02,2.3,14), bwM(2.55,2.05,2.55,1,1,1,Math.PI/2,0,0).multiply(new T.Matrix4().makeRotationZ(-0.55)), 0xc89030], [new T.CylinderGeometry(1.02,1.02,0.3,14), bwM(3.2,2.05,3.6,1,1,1,Math.PI/2,0,0).multiply(new T.Matrix4().makeRotationZ(-0.55)), 0xd8ecf4],   // the glass he looks through
        [bdSkin([[3.6,1.6,2.7,0.35,0.35],[3.7,3.4,3.2,0.24,0.24],[3.2,5.4,2.7,0.2,0.2],[2.7,6.6,1.2,0.16,0.16]],12,2,0x2f8a5c)], [bdTube([[-2.7,3.5,1.8],[-2.4,3.4,-1],[0,3.1,-2.6],[2.4,3.4,-1],[2.7,3.5,1.8]], 0.3, 0x2a2030, {seg:12,n:5})] ],   // a green eyeshade on its band
      neck:[17.4,4.7], at:[22.2,5.2], chest:1, jaw:{at:[0,0.85,3.7], parts:[[bdSkin([[0,0,0.8,0.22,0.5],[-0.05,2,0.6,0.2,0.4],[0.05,3.9,0.16,0.12,0.14]],8,2,0x24202a)]]},
      eye:{x:2.05,y:2.1,z:1.6,r:0.86,dir:[0.94,0.08,0.34],lid:0x2e2a36,brow:0x3a3644}, lid:0.18,
      fold:{at:[4.4,13.4,0.2],L:15.5,h:7.6,cap:WH,cov:i=>i%2?WH:BK,sec:BL,prim:BL,primTip:BK,bar:null,bar2:BK,ink:0.8}, open:{at:[3.8,14.4,0.8],A:9,B:8,t:1.15,w:7,pL:10,cap:BK,cov:i=>i<2?WH:BK,sec:BL,prim:WH,primTip:BK,ink:0.8},
      leg:{x:1.8,y:5.8,z:0.4,parts:s=>bdLegParts(5.8,0.55,0x1c181c,{thigh:BK,tw:1.8,toe:3.9})}, kind:'pigeon', slow:0.25 }); }

  // ---- the skuas: thick-necked, hook-billed, a white flash in the wing, a red neckerchief; their Captain in his cap ----
  function makeSkua(boss){
    const BR=0x5c4635, BR2=0x6e553f, DK=0x35281f, RD=0xb8302a;
    const st=[[9.6,-11.5,2,1.1,1.1],[10.8,-7.6,4.2,3.4,3.4],[12,-1.5,6.1,5.8,5.8],[14.4,3,5.9,5.2,5.9],[17.6,5,4.6,4.2,4.4],[20,5.4,3.8,3.5,3.6],[22,6,2.2,2,2]];
    const B=[ [bdSkin(st,14,4,(f,a)=>a>0.5 ? ((Math.floor(f*26)+Math.floor(a*18))%3 ? 0x7a624c : 0x8c735a) : (Math.floor(f*24)+Math.floor(a*14))%3 ? BR : BR2)], ...bdTail(5,8.6,1.6,DK,null,[0,10.2,-9.6],0.2,-0.04), [bdLeaf(11.5,0.8,DK), bwM(0,10.5,-9.6,1)],
      [bdTube([[-4.6,18.6,2.2],[-4.1,17,8],[0,16,10.4],[4.1,17,8],[4.6,18.6,2.2],[0,19.6,0.6],[-4.6,18.6,2.2]], 0.95, RD, {seg:16,n:6})], [bdLeaf(4.6,1.4,RD), bwM(1.4,15.8,10.4,1,1,1,-1.25,0.35,0)], [bdLeaf(4,1.2,0x96241f), bwM(-0.2,15.8,10.5,1,1,1,-1.3,-0.25,0)] ];
    const H=[ [bdSkin([[1,-3,1.2,1.1,1.1],[1.4,-1.4,3.1,2.8,2.8],[1.6,1,3.3,2.9,3],[1.1,3.4,2.1,1.8,1.9],[0.9,4.6,1.2,1,1.1]],12,3,(f,a)=>a<0.5 && f<0.7 ? DK : 0x4a392c)],
      [bdSkin([[0.95,4.2,1.1,0.85,0.5],[0.9,6.4,0.85,0.7,0.4],[0.5,8,0.6,0.55,0.5],[-0.7,8.6,0.2,0.25,0.25]],8,2,(f,a)=>f>0.6 ? 0x17120f : 0x4a4240)], ...[-1,1].map(s=>[bdEye(0.92,[s*0.86,0.06,0.5],0xe0b848,0x35281f,0.4), bwM(s*2.4,2,2,1)]) ];
    if(boss) H.push([bdHat([[0.01,4.2],[2.6,4.4],[4.7,3.6],[4.4,2.6],[3.5,2],[3.5,0.2],[3.2,-0.1]], 0xf0eee6, 0x1c2240, -0.2, 1.95), bwM(0,3.4,0.2,1,1,1.05,0.06,0,0.1)], [bdSkin([[3.3,3,2.9,0.3,0.3],[2.9,5,2.6,0.25,0.25],[2.4,6.2,1.4,0.2,0.2]],10,1,0x15121a)], [new T.SphereGeometry(0.75,7,5), bwM(0,5,3.8,1,1,0.5), 0xe8c060], [bdTube([[1.2,-0.1,6.4],[2.4,-0.5,8],[3.4,-0.4,9.4]], 0.32, f=>f>0.8 ? 0xf0703a : 0xeadcb8, {seg:3,n:5})]);
    else H.push([bdSkin([[3.3,-2.9,1.8,0.7,0.5],[3.7,-1.2,3.3,1.4,0.6],[3.8,1.2,3.4,1.6,0.6],[3.3,3.1,2.6,0.9,0.7]],12,2,(f,a)=>Math.floor(a*14)%2 ? 0x33303c : 0x3f3b49)]);
    return bdBird({ scale:boss?0.64:0.56, ink:0.95, body:B, head:H, neck:[17.5,5], at:[20.6,5.8], chest:1, jaw:{at:[0,0.4,4.2], parts:[[bdSkin([[0,0,0.9,0.25,0.6],[-0.1,2.2,0.65,0.22,0.5],[0,3.9,0.2,0.15,0.2]],8,2,0x3a302c)]]},
      eye:{x:2.4,y:2,z:2,r:0.92,dir:[0.86,0.06,0.5],lid:0x4a392c,brow:0x17120f}, lid:0.3, angry:1,
      fold:{at:[5,13.8,0],L:16.5,h:9,cap:BR2,cov:i=>i%2?BR:BR2,sec:BR,prim:DK,bar:null,bar2:0x4a392c,ink:0.9}, open:{at:[4.4,15,0.6],A:11.5,B:10,t:1.4,w:7.6,pL:12,cap:BR2,cov:i=>i%2?BR:BR2,sec:BR,prim:0xf0ece2,primTip:DK,ink:0.9},
      leg:{x:2.1,y:5.4,z:0.4,parts:s=>bdLegParts(5.4,0.8,0x2a2226,{thigh:0x7a624c,tw:2.2,toe:4.8,web:0x1e181b})}, kind:'skua', slow:0.3 }); }

  // ---------- how they move ----------
  // The poses a wing makes in talk, as [yaw forward, lift, roll, wrist, how open]: named for what the hand would be doing.
  const BD_G={ open:[1.0,0.35,-0.5,0.5,1], point:[1.35,0.5,0.1,-0.35,0.8], chop:[1.2,-0.1,0.9,0.1,0.9], chest:[1.75,0.15,0.4,1.3,0.8], shrug:[0.55,0.7,-0.8,0.6,1], up:[0.8,1.15,-0.2,0.2,0.9], wave:[0.5,0.9,0,0.4,1], dry:[0.1,0.22,0,0.05,1] };
  const BD_TALK={ pelican:['open','chop','chest','open','point','shrug'], cormorant:['point','shrug','chop','chest'], pigeon:['open','shrug','wave','up','point','chop'], skua:['point','chop','open'], egret:['open','shrug','point','chest'] };
  // o: at (where to look: [x,y,z] or null), bank (whose voice moves the beak), talking (their turn to speak), listening, fly (0 or 1), angry, dry
  function bdTick(M, dt, o){ const A=M.a, P=M.P, t=W.t+A.seed, ex=o.bank ? acSpeech.expression(o.bank) : null, talking=!!ex || !!o.talking, quick=1-P.slow; dt=Math.min(dt,0.1);
    // ---- where he looks: a pigeon's head stops dead and goes on; a pelican's comes round like a gun
    if((A.sacT-=dt)<=0){ A.sacT=(o.at ? 0.5 : 1.1)*(0.4+1.3*Math.random())*(1+2.4*P.slow);
      if(o.at && Math.random()<(talking ? 0.86 : 0.74)){ const p=M.root.position, dx=o.at[0]-p.x, dz=o.at[2]-p.z, d=Math.hypot(dx,dz)||1; A.ty=clamp(wrapA(Math.atan2(dx,dz)-M.root.rotation.y),-1.5,1.5); A.tp=clamp(-Math.atan2(o.at[1]-(p.y+24*(P.scale||1)),d),-0.7,0.6); if(P.kind==='pigeon' && Math.random()<0.4) A.ty+=(Math.random()<0.5?-1:1)*0.35; }
      else { A.ty=(Math.random()-0.5)*(1.1+0.8*quick); A.tp=(Math.random()-0.45)*0.3; }
      A.tr=(Math.random()-0.5)*(P.kind==='pigeon' ? 0.55 : 0.16)*(Math.random()<0.5 ? 1 : 0.3); if(Math.random()<0.3) A.blT=Math.min(A.blT,0.05); }
    let ty=A.ty, tp=A.tp, tr=A.tr||0, dip=0;
    // ---- something of his own to do, now and then, when nobody is talking to him
    if(!o.fly && !talking && !o.listening && !A.act && (A.actT-=dt)<=0){ const L=P.kind==='pelican' ? ['ruffle','yawn','nap','roll','preen'] : P.kind==='cormorant' ? ['crack','ruffle','preen','flex'] : P.kind==='pigeon' ? ['peck','peck','ruffle','preen','strut','peck'] : ['ruffle','crack','preen','flex'], a=L[Math.floor(Math.random()*L.length)];
      A.act={k:a, t:0, n:{ruffle:1,yawn:3.2,nap:4.5,roll:2.2,preen:2.8,crack:1.7,flex:2,peck:1.5,strut:2.2}[a], s:Math.random()<0.5?-1:1}; }
    let ruf=0, jaw=0, lid=P.lid||0, wing=null;
    if(A.act){ const C=A.act, u=(C.t+=dt)/C.n, e=Math.sin(Math.PI*Math.min(1,u)); if(u>=1 || talking || o.fly){ A.act=null; A.actT=(P.kind==='pigeon' ? 1.5 : 4)+7*Math.random(); }
      if(C.k==='ruffle') ruf=e; else if(C.k==='yawn'){ tp=-0.75*e; jaw=0.62*e; lid=0.9*e; ty*=1-e; } else if(C.k==='nap'){ tp=0.42*e; lid=0.98; ty*=1-e; } else if(C.k==='roll'){ tr=0.42*Math.sin(u*6.28); tp=0.1; }
      else if(C.k==='preen'){ ty=C.s*1.5*Math.min(1,e*1.7); tp=0.5*e+0.12*Math.sin(t*17)*e; lid=0.45; } else if(C.k==='crack'){ tr=C.s*0.62*Math.sin(u*6.28); ty*=0.3; } else if(C.k==='flex'){ wing='up'; ruf=0.5*e; }
      else if(C.k==='peck'){ const v=(u*3)%1; dip=Math.sin(Math.PI*Math.min(1,v*1.6))**2; ty*=0.3; } else if(C.k==='strut'){ ruf=0.8*e; tp=-0.15*e; dip=0.12*Math.abs(Math.sin(t*7))*e; } }
    // ---- talk: the beak from the voice; a nod on what matters; and the wings, which will not keep still
    if(ex){ jaw=Math.max(jaw, 0.05+1.15*(ex.jaw||0)); tp+=(ex.head||0)*1.6; A.bt+=dt; } else if(talking) jaw=0.14+0.13*Math.sin(t*15);
    if(talking){ if((A.gT-=dt)<=0){ const G=BD_TALK[P.kind]; A.gT=(0.55+1.1*Math.random())*(1+0.9*P.slow); A.g=Math.random()<0.74 ? {k:G[Math.floor(Math.random()*G.length)], s:Math.random()<0.6 ? 1 : Math.random()<0.6 ? 0 : 2} : null; A.beat=1; } A.beat*=Math.exp(-5*dt); tp+=0.13*A.beat; } else { A.g=null; A.gT=0.12; if(o.listening){ tp+=0.05*Math.max(0,Math.sin(t*2.1))**6*2; lid=Math.max(lid,0.2); } }
    const rate=1-Math.exp(-dt*(P.kind==='pigeon' ? 26 : P.kind==='skua' ? 15 : 5+7*quick)); A.yaw+=(ty-A.yaw)*rate; A.pit+=(tp-A.pit)*rate; A.roll+=(tr-A.roll)*rate; A.jaw+=(jaw-A.jaw)*Math.min(1,dt*26); A.puff+=(ruf-A.puff)*Math.min(1,dt*9);
    const f=A.fly+=((o.fly?1:0)-A.fly)*Math.min(1,dt*7), sh=ruf>0.1 ? 0.03*Math.sin(t*46)*ruf : 0;
    M.neck.rotation.set(A.pit*0.55*(1-0.6*f), A.yaw*0.62*(1-0.8*f), 0); M.uNk.set(A.yaw*0.62*(1-0.8*f), A.pit*0.55*(1-0.6*f), 0, 0.22*Math.sin(t*(1.5+quick))+0.75*A.puff+(ex ? 0.12 : 0));
    M.head.rotation.set(A.pit*0.6-0.22*f, A.yaw*0.42, A.roll+0.09*Math.sin(t*9)*(ex ? (ex.jaw||0) : 0)); if(M.jaw){ M.jaw.rotation.x=A.jaw; M.jaw.scale.set(1+0.14*A.jaw, 1+(P.kind==='pelican' ? 0.35 : 0)*A.jaw, 1); }
    // ---- the lids: a blink, and how far they hang
    if((A.blT-=dt)<=0){ A.bl=1; A.blT=1.6+4.6*Math.random(); } A.bl=Math.max(0,A.bl-dt*6.5); A.lid+=(lid-A.lid)*Math.min(1,dt*9); const cl=Math.max(A.lid, Math.sin(Math.PI*Math.min(1,A.bl)));
    for(const l of M.lids) l.rotation.x=-1.15+2.6*cl;
    A.brow+=(((o.angry ? 0.5 : P.angry ? 0.36 : 0)+(ex ? 0.3*Math.sin(t*3.1) : 0))-A.brow)*Math.min(1,dt*8); for(const b of M.brows) b.rotation.set(-0.15-0.55*A.brow, b.userData.s*0.42, b.userData.s*0.1);
    // ---- the weight from foot to foot, the breath, and the whole of him going down to peck
    A.sw+=((Math.sin(t*0.37)>0 ? 1 : -1)*(0.5+0.5*P.slow)-A.sw)*Math.min(1,dt*1.6); const fl=o.flap||13;
    M.body.position.set(0.28*A.sw*(1-f), (f*Math.sin(t*fl)*0.9)+0.12*Math.sin(t*1.7)-dip*2.2, dip*1.5); M.body.rotation.set((0.2+0.05*Math.sin(t*fl))*f+0.62*dip+sh, 0.03*A.sw, 0.022*A.sw*(1-f)+sh*0.7); if(dip) M.head.rotation.x+=0.75*dip;
    M.legs.forEach((g,i)=>{ g.rotation.x=1.15*f+(o.walk ? 0.6*Math.sin(o.walk*2+i*Math.PI) : 0); g.position.y=P.leg.y+f*1.6; });
    // ---- the wings: folded; or one or both out, for talk, for drying, for flying
    for(let i=0;i<M.open.length;i++){ const w=M.open[i], s=w.s; let g=null; if(!f || f<0.4){ if(o.dry) g='dry'; else if(wing) g=wing; else if(A.g && (A.g.s===2 || A.g.s===i)) g=A.g.k; }
      const want=f>0.4 ? 1 : g ? BD_G[g][4] : 0; A.wk[i]+=(want-A.wk[i])*Math.min(1,dt*(f>0.4 ? 16 : 8+5*quick)); const k=A.wk[i], q=A.pose[i], G=g ? BD_G[g] : null; if(G) for(let c=0;c<4;c++) q[c]+=(G[c]-q[c])*Math.min(1,dt*(6+7*quick)); w.sh.visible=k>0.06; if(M.fold[i]) M.fold[i].visible=k<0.5;
      if(!w.sh.visible){ q[0]=1.1; q[1]=-0.5; q[2]=0.6; q[3]=0.9; continue; } const c=0.35+0.65*k; w.sh.scale.set(c,1,0.55+0.45*k);
      if(f>0.4){ const p=Math.sin(t*fl); w.sh.rotation.set(-0.12, -s*0.05, s*(0.12+0.78*p)); w.wr.rotation.set(0, 0, s*(0.1+0.6*Math.sin(t*fl-0.9))); }
      else { const b=talking ? 0.16*A.beat : 0; w.sh.rotation.set(q[2], -s*q[0], s*(q[1]-b+0.03*Math.sin(t*2.2+i))); w.wr.rotation.set(0, -s*q[3], s*(0.12-b*1.5)); } }
    if(ruf>0.3 && M.fold.length) for(const g of M.fold) g.rotation.z=-g.userData.s*0.12*ruf; else for(const g of M.fold) g.rotation.z=0; }
