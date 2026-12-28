  // ---------- HORSES: one horse, drawn from its bones outward, for the dive, the carousel and the beach ----------
  // (until 28 December 2026 a horse here was a ball, some cylinders and a box for a head. The steward: "Keep working on details like
  //  the cars and carousel and diving horse")
  // It looks along +z, its feet at 0, 37 units to the withers: sixteen hands beside a person of 40. Every form is a tube through
  // stations; a leg is its joints, turned one after the other, so the same horse walks, gallops, dives, swims, and stands carved
  // on a pole. The same counts of points in every pose: a living one is worked out again in place.
  const hbNew=()=>({P:[],C:[],I:[]});
  const _hbC=new Map(); const hbCol=h=>{ let c=_hbC.get(h); if(!c){ const q=bwLin(h); _hbC.set(h,c=[q.r,q.g,q.b]); } return c; };
  // st: [x,y,z, a,b, colour, a2] in order along the path: a its half-width in the upright plane (a2: that on the lower side), b sideways
  function hbTube(B, st, n, o){ o=o||{}; const m=st.length, i0=B.P.length/3, tw=o.twist||0;
    for(let i=0;i<m;i++){ const s=st[i], p=st[Math.max(0,i-1)], q=st[Math.min(m-1,i+1)]; let tx=q[0]-p[0], ty=q[1]-p[1], tz=q[2]-p[2], l=Math.hypot(tx,ty,tz)||1; tx/=l; ty/=l; tz/=l;
      let ux=0, uy=tz, uz=-ty; l=Math.hypot(uy,uz); if(l<0.12){ ux=0; uy=1; uz=0; const d=ty; ux=-d*tx; uy=1-d*ty; uz=-d*tz; l=Math.hypot(ux,uy,uz)||1; } ux/=l; uy/=l; uz/=l;   // (u = the path x the side: up on a back, forward on a leg)
      const sx=uy*tz-uz*ty, sy=uz*tx-ux*tz, sz=ux*ty-uy*tx, c=hbCol(s[5]);
      for(let k=0;k<n;k++){ const a=k/n*6.28318+tw*i, ca=Math.cos(a), sa=Math.sin(a), ru=ca*(ca<0 && s[6]!=null ? s[6] : s[3]), rs=sa*s[4]*(1-(o.egg||0)*ca);
        B.P.push(s[0]+ux*ru+sx*rs, s[1]+uy*ru+sy*rs, s[2]+uz*ru+sz*rs); B.C.push(c[0],c[1],c[2]); } }
    for(let i=0;i<m-1;i++) for(let k=0;k<n;k++){ const k1=(k+1)%n, a=i0+i*n+k, b=i0+i*n+k1, c=a+n, d=b+n; B.I.push(a,c,d,a,d,b); }
    for(const e of [0,m-1]){ const s=st[e], c=hbCol(s[5]), q=B.P.length/3, r=i0+e*n; B.P.push(s[0],s[1],s[2]); B.C.push(c[0],c[1],c[2]); for(let k=0;k<n;k++){ const k1=(k+1)%n; if(e) B.I.push(q,r+k1,r+k); else B.I.push(q,r+k,r+k1); } } }
  // a round thing: centre, three half-sizes
  function hbBall(B, x,y,z, a,b,c, col, n, h){ n=n||7; h=h||4; const st=[]; for(let i=0;i<=h;i++){ const t=(i+0.12*(i===0)-0.12*(i===h))/h*Math.PI, r=Math.sin(t); st.push([x,y-b*Math.cos(t),z,c*r,a*r,col]); } hbTube(B,st,n); }
  function hbNormals(P, I, W0){ const N=new Float32Array(P.length); for(let t=0;t<I.length;t+=3){ const a=I[t]*3, b=I[t+1]*3, c=I[t+2]*3, ux=P[b]-P[a], uy=P[b+1]-P[a+1], uz=P[b+2]-P[a+2], vx=P[c]-P[a], vy=P[c+1]-P[a+1], vz=P[c+2]-P[a+2], x=uy*vz-uz*vy, y=uz*vx-ux*vz, z=ux*vy-uy*vx; for(const q of [a,b,c]){ N[q]+=x; N[q+1]+=y; N[q+2]+=z; } }
    for(const g of W0){ let x=0,y=0,z=0; for(const i of g){ x+=N[i*3]; y+=N[i*3+1]; z+=N[i*3+2]; } for(const i of g){ N[i*3]=x; N[i*3+1]=y; N[i*3+2]=z; } }   // (two stations at one place, for a sharp change of colour, share their light)
    for(let i=0;i<N.length;i+=3){ const l=Math.hypot(N[i],N[i+1],N[i+2])||1; N[i]/=l; N[i+1]/=l; N[i+2]/=l; } return N; }
  function hbWeld(P){ const M=new Map(); for(let i=0;i<P.length/3;i++){ const k=Math.round(P[i*3]*500)+','+Math.round(P[i*3+1]*500)+','+Math.round(P[i*3+2]*500), a=M.get(k); if(a) a.push(i); else M.set(k,[i]); } return [...M.values()].filter(a=>a.length>1); }
  function hbGeo(B){ const g=new T.BufferGeometry(), W0=hbWeld(B.P); g.setAttribute('position',new T.BufferAttribute(new Float32Array(B.P),3)); g.setAttribute('color',new T.BufferAttribute(new Float32Array(B.C),3)); g.setAttribute('normal',new T.BufferAttribute(hbNormals(B.P,B.I,W0),3)); g.setAttribute('uv',new T.BufferAttribute(new Float32Array(B.P.length/3*2),2));
    g.setIndex(B.I); g.userData.weld=W0; return g; }
  // a coat: the body, its darker lower legs, mane and tail, the soft of the nose, the hoof
  const HS_COATS={ white:{c:0xf6efe2,l:0xe6dcd2,m:0xcfc6cc,n:0xcfa99c,h:0x5a4c50}, bay:{c:0x8a4a2c,l:0x2c2024,m:0x1e171c,n:0x4a3430,h:0x2a2228}, black:{c:0x3a3440,l:0x2c2832,m:0x1a161e,n:0x54484c,h:0x1c181e}, gold:{c:0xd8a050,l:0xf0e2c4,m:0xf6ecd4,n:0xc89a80,h:0x5a4638},
    grey:{c:0xa8a6b0,l:0x7c7a88,m:0xe8e4e0,n:0x6e6670,h:0x3a343e}, chest:{c:0xa85a30,l:0xf0e6da,m:0xc87840,n:0xc89080,h:0x4a3a34}, cream:{c:0xf0dcb4,l:0xf0dcb4,m:0xfaf2e2,n:0xd8a890,h:0x7a5c44}, white7:{c:0xffffff,l:0xffffff,m:0xffffff,n:0xd8c8c0,h:0x201820} };
  // a leg's joints: from the top one, each bone in turn by its own bend on what is above it (forward is +)
  const HS_F=[[25,10],[[-4.2,-1.8],[-9.2,1.0],[-7.2,-0.3],[-2.4,1.7],[-2.0,0.8]]], HS_H=[[28,-12.5],[[-6.8,3.5],[-7.8,-8.4],[-8.8,0.8],[-2.5,1.7],[-2.1,0.7]]];
  function hsJoints(L, ang, up){ let a=0, y=L[0][0]+(up||0), z=L[0][1]; const o=[[y,z]]; L[1].forEach((v,i)=>{ a+=ang[i]||0; const c=Math.cos(a), s=Math.sin(a); y+=v[0]*c+v[1]*s; z+=v[1]*c-v[0]*s; o.push([y,z]); }); return o; }
  // a leg's forms on its joints; sd: which side; J: the joints
  function hsLeg(B, J, sd, front, K, n, lo){ const mx=(a,b,t)=>[a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t], st=[], put=(p,x,a,b,c)=>st.push([sd*x,p[0],p[1],a,b,c]);
    if(front){ if(!lo){ put(J[0],3.3,4.6,2.3,K.c); put(J[1],4.2,3.7,2.8,K.c); put(mx(J[1],J[2],0.34),4.0,2.9,2.4,K.c); put(mx(J[1],J[2],0.78),3.7,1.85,1.75,K.c); }
      if(lo!==0){ put(J[2],3.6,2.0,1.85,K.l); put(mx(J[2],J[3],0.24),3.5,1.4,1.3,K.l); put(mx(J[2],J[3],0.74),3.45,1.3,1.2,K.l); put(J[3],3.45,1.75,1.6,K.l); put(mx(J[3],J[4],0.6),3.5,1.35,1.3,K.l); } }
    else { if(!lo){ put(J[0],2.7,6.2,2.7,K.c); put(J[1],4.6,5.2,3.3,K.c); put(mx(J[1],J[2],0.42),4.4,3.5,2.6,K.c); put(mx(J[1],J[2],0.84),3.9,1.95,1.7,K.c); }
      if(lo!==0){ put(J[2],3.8,2.35,1.85,K.l); put(mx(J[2],J[3],0.24),3.7,1.65,1.4,K.l); put(mx(J[2],J[3],0.76),3.6,1.45,1.3,K.l); put(J[3],3.6,1.85,1.65,K.l); put(mx(J[3],J[4],0.6),3.6,1.4,1.35,K.l); } }
    if(lo!==0){ const x=front?3.5:3.6; put(J[4],x,1.85,1.8,K.l); put(J[4],x,1.9,1.85,K.h); put(J[5],x,2.65,2.3,K.h); }
    hbTube(B,st,n); }
  // the horse. p: the pose {f:[left,right], h:[left,right] (each a leg's bends), neck, head, look (to the side), tail, sway, up (body off its legs), open};
  // o: {coat, lo (fewer points), legs:false, mane:false (left off), flow: how the mane and tail are blown back}
  function hsBuild(p, o){ o=o||{}; const B=hbNew(), K=HS_COATS[o.coat||'white'], lo=!!o.lo, up=p.up||0, nb=lo?10:14, nl=lo?6:8, fl=o.flow||0;
    // the barrel: rump, croup, loin, back, withers, shoulder, breast
    const S=[[-20.2,30.0,1.6,2.2,1.8],[-18.8,29.6,5.6,6.4,4.8],[-15.4,29.2,7.6,7.4,6.6],[-10.4,29.0,7.8,7.6,7.0],[-5,28.6,7.4,8.2,6.8],[0,28.2,7.5,8.9,7.1],[5,28.4,8.0,9.6,7.0],[9.2,28.8,8.4,9.8,6.3],[13,28.6,7.2,8.6,6.1],[16.4,27.4,5.4,6.2,5.0],[18.4,26.8,2.4,3.0,2.8]];
    const tail0=S[0]; hbTube(B, S.map(s=>[0,s[1]+up,s[0],s[2],s[4],K.c,s[3]]), nb, {egg:0.1});
    // the neck, an arch from the breast to the poll; the head from there
    const na=0.88+(p.neck||0), lk=p.look||0, by=30.4+up, bz=10.4, NL=22.5, nk=t=>{ const a=na-0.24*(t-0.5), r=NL*t; return [Math.sin(lk)*r*0.5*t, by+Math.sin(a)*r, bz+Math.cos(a)*r]; };
    const ns=[[-0.16,8.0,4.0],[0.12,7.6,4.1],[0.36,6.0,3.2],[0.6,4.7,2.7],[0.82,3.9,2.4],[1.0,3.3,2.1]]; hbTube(B, ns.map(s=>{ const q=nk(s[0]); return [q[0],q[1],q[2],s[1]*0.92,s[2],K.c,s[1]*1.02]; }), lo?8:10);
    const P0=nk(1), ha=-0.86+(p.head||0), hy=Math.sin(ha), hz=Math.cos(ha)*Math.cos(lk), hx=Math.sin(lk)*Math.cos(ha), fy=Math.cos(ha), fz=-Math.sin(ha);   // (f: across the face, out from it)
    const at=(s,d,x)=>[P0[0]+hx*s+x*Math.cos(lk), P0[1]+0.6+hy*s+fy*d, P0[2]+hz*s+fz*d-x*Math.sin(lk)];
    const HS=[[-1.4,1.0,1.2],[0.4,2.7,2.2],[3.0,3.6,2.75],[6.0,3.15,2.35],[9.0,2.3,1.75],[11.8,1.95,1.55]]; const head=HS.map(s=>[...at(s[0],2.0-s[1],0),s[1],s[2],K.c]); for(const s of [[11.8,1.95,1.55],[13.8,2.0,1.75],[15.2,1.5,1.4],[15.8,0.6,0.7]]) head.push([...at(s[0],1.9-s[1],0),s[1],s[2],K.n]); hbTube(B,head,lo?8:10);
    for(const s of [-1,1]){ const e=at(-0.3,1.5,s*1.35), t=at(-2.6+(p.ears||0),4.6,s*1.75), m=[0,1,2].map(i=>(e[i]+t[i])/2); hbTube(B,[[...e,1.0,0.75,K.c],[...m,0.95,0.6,K.c],[...t,0.1,0.1,K.c]],5);
      const y=at(4.3,0.2,s*2.42), q=at(14.0,-0.2,s*1.55); hbBall(B,y[0],y[1],y[2],0.42,0.72,0.8,0x1c161e,6,3); if(!lo) hbBall(B,q[0],q[1],q[2],0.35,0.5,0.55,0x3a2a30,5,3); }
    if(o.legs!==false){ for(const s of [0,1]){ hsLeg(B, hsJoints(HS_F,p.f[s],up), s?-1:1, true, K, nl, o.lo2); hsLeg(B, hsJoints(HS_H,p.h[s],up), s?-1:1, false, K, nl, o.lo2); } }
    // the mane falls on its right side (on a carousel, the side the crowd sees), in locks; a forelock; the tail
    if(o.mane!==false){ const M=o.maneCol!=null?o.maneCol:K.m, nL=lo?6:9; { const c=[]; for(const t of [0.1,0.35,0.6,0.85,1.02]){ const q=nk(t), a=na-0.24*(t-0.5), w=[8.0,6.0,4.7,3.8,3.2][c.length]*0.92; c.push([q[0]-0.3,q[1]+Math.cos(a)*(w-0.2),q[2]-Math.sin(a)*(w-0.2),0.9,0.9,M]); } hbTube(B,c,5); }
      for(let i=0;i<nL;i++){ const t=0.14+0.86*i/(nL-1), q=nk(t), a=na-0.24*(t-0.5), w=fbMix3(8.0,3.3,t)*0.92, cy=q[1]+Math.cos(a)*w, cz=q[2]-Math.sin(a)*w, L=(o.long||6.4)*(0.85+0.3*((i*0.618)%1)), b=-(2.2+fl*3)*(0.7+0.6*((i*0.37)%1)), sw=(p.sway||0)*0.6*Math.sin(i*1.9+(p.t||0)*7);
        hbTube(B,[[q[0]-0.2,cy+0.3,cz,1.3,0.7,M],[q[0]-fbMix3(3.4,2.2,t),cy-L*0.32+fl*L*0.16,cz+b*0.4,1.5,0.6,M],[q[0]-fbMix3(4.3,2.7,t)+sw*0.3,cy-L*0.75+fl*L*0.4,cz+b+sw,1.0,0.5,M],[q[0]-fbMix3(4.4,2.7,t)+sw*0.5,cy-L+fl*L*0.55,cz+b*1.8+sw,0.12,0.12,M]],lo?4:5); }
      { const e=at(-0.6,2.3,0), m=at(2.2,2.7,-0.3), t=at(4.8,2.2,-0.6); hbTube(B,[[...e,0.8,1.0,M],[...m,0.55,0.9,M],[...t,0.1,0.15,M]],5); }
      const tl=p.tail==null?0.25:p.tail, ts=[[0,0,1.0],[3,0.3,1.4],[8,1.1,2.1],[14,1.5,2.3],[19,1.2,1.7],[23,0.8,0.2]], c=[]; let y=34.4+up, z=-19.4, pd=0; for(const s of ts){ const d=s[0]-pd; pd=s[0]; const a=-1.42+tl*2.2*Math.exp(-s[0]*0.09)+fl*0.9, sw=(p.sway||0)*Math.sin((p.t||0)*2.2-s[0]*0.12)*s[0]*0.12; y+=Math.sin(a)*d; z-=Math.cos(a)*d; c.push([sw,y,z,s[2]*0.95,s[2]*0.8,M]); } hbTube(B,c,lo?5:7); }
    if(o.also) o.also(B,{nk,at,na,up,lk}); B.ink=B.I.length; if(o.thin) o.thin(B,{nk,at,na,up,lk}); return B; }   // (thin: straps and reins, which have no line round them)
  // a strap round the face, s down from the poll
  function hsStrap(B, q, s, w, c){ const st=[]; for(let i=0;i<=8;i++){ const a=i/8*6.28318; st.push([...q.at(s,0.2+Math.cos(a)*w[0],Math.sin(a)*w[1]),0.35,0.35,c]); } hbTube(B,st,4); }
  const fbMix3=(a,b,t)=>a+(b-a)*t;
  // THE WAYS A HORSE GOES. w: where it is in its stride, 0..2 pi; k: 0 a walk .. 1 a gallop. The four feet: left and right in front, left and right behind
  function hsGait(w, k, go){ const A=(0.3+0.36*k)*go, f=ph=>{ const s=Math.sin(ph), c=Math.max(0,Math.cos(ph)); return [A*s*0.55+0.1*c*k*go, A*s*0.75+c*(0.22+0.5*k)*go, -c*(0.8+0.75*k)*go, -c*(0.35+0.3*k)*go+0.22*Math.max(0,-s)*go,0]; },
      h=ph=>{ const s=Math.sin(ph), c=Math.max(0,Math.cos(ph)); return [A*s*0.8+c*(0.2+0.24*k)*go, -c*(0.42+0.3*k)*go+0.1*s*go*k, c*(0.34+0.25*k)*go-0.16*Math.max(0,-s)*k*go, -c*(0.4+0.3*k)*go+0.2*Math.max(0,-s)*go,0]; };
    const o=[0,Math.PI-1.9*k,4.71-0.5*k,1.57+1.5*k]; return {f:[f(w+o[0]),f(w+o[1])], h:[h(w+o[2]),h(w+o[3])]}; }
  const HS_STAND={f:[[0,0,0,0,0],[0,0,0,0,0]], h:[[0,0,0,0,0],[0,0,0,0,0]]};
  const hsMixLeg=(a,b,t)=>a.map((l,i)=>l.map((v,j)=>v+(b[i][j]-v)*t));
  const hsMix=(a,b,t)=>{ const o={f:hsMixLeg(a.f,b.f,t), h:hsMixLeg(a.h,b.h,t)}; for(const k of ['neck','head','look','tail','sway','up','ears']) o[k]=(a[k]||0)+((b[k]||0)-(a[k]||0))*t; return o; };
  // a living one: its points worked out again in the buffers it has (the line round it uses the same)
  function hsLive(o){ const B0=hsBuild(Object.assign({tail:0.25},HS_STAND),o), g=hbGeo(B0), m=solid(g,0xffffff,{key:'horse1'}), ink=m.children.find(c=>c.name==='ink'); if(ink){ ink.geometry.dispose(); const k=ink.geometry=new T.BufferGeometry(); for(const a in g.attributes) k.setAttribute(a,g.attributes[a]); k.setIndex(B0.I.slice(0,B0.ink)); k.boundingSphere=new T.Sphere(new T.Vector3(0,26,4),60); } g.boundingSphere=new T.Sphere(new T.Vector3(0,26,4),60); m.name='acw-horse';
    return {m, pose(p){ const B=hsBuild(p,o), P=g.getAttribute('position'), N=g.getAttribute('normal'); if(B.P.length!==P.array.length) return; P.array.set(B.P); N.array.set(hbNormals(B.P,B.I,g.userData.weld)); P.needsUpdate=N.needsUpdate=true; }}; }

  // THE GIRL who rides the diving horse: her joints by place, from her hips; the other side mirrored where nothing is said
  const RG={ ride:{ch:[0,8.8,1.4],nk:[0,13.0,2.2],hd:[0,17.2,3.0],kn:[6.4,-3.4,7.4],an:[6.2,-12.4,4.6],to:[6.9,-13.4,8.0],el:[4.6,7.6,5.8],ha:[2.0,6.4,10.4]},
    dive:{ch:[0,8.4,-3.0],nk:[0,12.0,-5.4],hd:[0,15.6,-7.6],kn:[6.2,-1.2,8.2],an:[6.0,-9.6,11.6],to:[6.6,-10.0,15.0],el:[3.8,8.2,3.6],ha:[2.0,5.4,9.6]},
    stand:{ch:[0,9.0,0.3],nk:[0,13.4,0.1],hd:[0,17.7,0.6],kn:[2.0,-9.6,0.7],an:[1.9,-19.0,-0.3],to:[2.4,-20.2,3.2],el:[5.4,6.4,-0.8],ha:[5.2,0.6,1.4]},
    sit:{ch:[0,8.9,0.3],nk:[0,13.2,0.6],hd:[0,17.4,1.4],kn:[2.4,-0.9,9.0],an:[2.2,-10.2,8.0],to:[2.6,-11.4,11.4],el:[5.6,6.0,-1.0],ha:[4.6,0.4,1.0]},
    wave:{ch:[0,9.0,0.2],nk:[0,13.4,0.1],hd:[0,17.7,0.6],kn:[2.0,-9.6,0.7],an:[1.9,-19.0,-0.3],to:[2.4,-20.2,3.2],el:[7.6,15.4,0.8],ha:[7.0,21.6,2.0]} };
  const rgMix=(a,b,t)=>{ const o={}; for(const k in a) o[k]=a[k].map((v,i)=>v+(b[k][i]-v)*t); return o; };
  // (l: the left side's joints, where they are not the right's mirrored)
  function rgBuild(R, l, lo){ const B=hbNew(), SK=0xf0c8a0, SU=0xd6452f, CP=0xf6eee0, n=lo?6:8, mid=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
    hbTube(B,[[0,-3.0,-0.2,1.4,1.6,SU],[0,-1.6,-0.4,2.6,3.3,SU],[0,1.0,-0.3,2.5,3.4,SU],[...mid([0,0,0],R.ch,0.5),1.9,2.45,SU],[...R.ch,2.5,3.0,SU],[...mid(R.ch,R.nk,0.55),2.1,3.1,SU],[...mid(R.ch,R.nk,0.55),2.1,3.1,SK],[...mid(R.ch,R.nk,0.86),1.3,2.2,SK],[...R.nk,0.95,1.0,SK],[...mid(R.nk,R.hd,0.4),0.95,0.95,SK]],lo?8:12);
    for(const s of [-1,1]){ const b=mid(R.ch,R.nk,0.12), f=[0,1,2].map(i=>b[i]); hbBall(B,s*1.35,f[1],f[2]+1.9,1.25,1.3,1.15,SU,7,4); }
    { const h=R.hd, d=[0,1,2].map(i=>h[i]-R.nk[i]), l=Math.hypot(...d)||1, u=d.map(v=>v/l), f=[0,-u[2],u[1]], q=(a,b,x)=>[x,h[1]+u[1]*a+f[1]*b,h[2]+u[2]*a+f[2]*b];   // (u: up through the head; f: out of the face)
      hbTube(B,[[...q(-2.1,0.9,0),0.7,0.8,SK],[...q(-1.4,0.5,0),1.7,1.45,SK],[...q(0,0.2,0),2.1,1.9,SK],[...q(0.9,0.1,0),2.15,1.95,SK]],lo?8:10); hbTube(B,[[...q(0.7,-0.1,0),2.45,2.25,CP],[...q(1.7,-0.15,0),2.3,2.1,CP],[...q(2.6,-0.2,0),1.4,1.3,CP],[...q(2.95,-0.2,0),0.3,0.3,CP]],lo?8:10); hbBall(B,...q(-1.0,-1.5,0),1.7,1.5,1.1,0x4a2c1c,6,4);
      for(const s of [-1,1]) hbBall(B,...q(-0.05,2.1,s*0.8),0.3,0.42,0.2,0x1c161e,5,3); hbBall(B,...q(-1.15,2.05,0),0.55,0.18,0.2,0xb03a30,5,3); }
    for(const s of [1,-1]){ const J=s>0 ? R : Object.assign({},R,l||{}), m=a=>[s*a[0],a[1],a[2]]; const hp=[2.0,-0.6,0], kn=J.kn, an=J.an, to=J.to; hbTube(B,[[...m(hp),2.5,2.1,SU],[...m(mid(hp,kn,0.14)),2.4,2.1,SU],[...m(mid(hp,kn,0.14)),2.35,2.05,SK],[...m(mid(hp,kn,0.55)),1.9,1.75,SK],[...m(kn),1.45,1.4,SK],[...m(mid(kn,an,0.3)),1.45,1.35,SK],[...m(mid(kn,an,0.75)),0.95,0.95,SK],[...m(an),0.85,0.85,SK]],n); hbTube(B,[[...m(mid(an,to,-0.3)),0.7,0.7,SK],[...m(mid(an,to,0.3)),0.85,0.85,SK],[...m(to),0.4,0.8,SK]],6);
      const sh=mid(R.ch,R.nk,0.68), S=[s*3.3,sh[1],sh[2]]; hbTube(B,[[...S,1.25,1.2,SK],[...mid(S,m(J.el),0.5),1.05,1.0,SK],[...m(J.el),0.8,0.8,SK],[...mid(m(J.el),m(J.ha),0.45),0.78,0.75,SK],[...m(J.ha),0.55,0.55,SK]],n); hbBall(B,s*J.ha[0],J.ha[1],J.ha[2],0.7,0.85,0.8,SK,6,3); }
    return B; }
  function rgLive(){ const g=hbGeo(rgBuild(RG.stand)), m=solid(g,0xffffff,{key:'horse1'}), ink=m.children.find(c=>c.name==='ink'); if(ink){ ink.geometry.dispose(); ink.geometry=g; } g.boundingSphere=new T.Sphere(new T.Vector3(0,0,0),30); m.name='acw-rider';
    return {m, pose(R,l){ const B=rgBuild(R,l), P=g.getAttribute('position'), N=g.getAttribute('normal'); if(B.P.length!==P.array.length) return; P.array.set(B.P); N.array.set(hbNormals(B.P,B.I,g.userData.weld)); P.needsUpdate=N.needsUpdate=true; }}; }
