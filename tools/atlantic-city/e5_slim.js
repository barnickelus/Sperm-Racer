  // ---------- THE CLOSE-UP FIGURE WITH ONLY THE POINTS IT NEEDS ----------
  // The steward, 27 December 2026, on Cora beside the crowd: she reads well with 1,816 points, where a woman of the crowd had 8,724
  // near to (728 of them in spectacles hardly anybody wears, 860 in the fingers, 720 in the toes). The figure is still built as
  // finely as before (e3_body.js, e3_figure.js), and then a point at a time is taken away, always the one whose going changes the
  // form least; what stays keeps its place, its light and what it belongs to, so clothes, face and muscles lie as they did. Points are
  // kept closer where a joint bends, where the face is looked at, and in the hands. The line is drawn from the same points.
  const SLIM_N=2800, SLIM_CB=620;   // (SLIM_CB, 430 more for a hat and 170 for sandals, which fray without them: for what is added to Cora's own surface, hair and hat and shoes; the surface itself is as light as it should be: e6_cora.js)
  // (a point's worth: how much a change of form counts there; and how far apart two points may lie up and down a limb)
  const SLIM_W=(p,s,ln,o,y)=>o>23.5 && o<24.5 ? .12 : p===5 ? (ln===21 ? 5 : s===3 ? 4 : ln>27 ? .3 : 1) : p===8||p===9 ? (ln===26||ln===27 ? 2.2 : 1.7) : p===6||p===7 ? (ln===26 ? 1.7 : y<4 ? 1.5 : 1.15) : (p===1||p===2||p===0) && y>14.8 && y<21.8 ? 2 : p===3||p===4 ? 1.4 : 1;   // (15 to 22 high, one thing lies close over another: the suit on the skin, the shirt on the trousers)
  const SLIM_L=(p,s,ln,w,y)=>{ if(p===5) return ln===21 ? 1.3 : ln>27 ? 2.4 : 2.2; if(p===3||p===4||p===8||p===9) return ln===26||ln===27 ? .8 : Math.abs(y-24.8)<2.3 ? 1.35 : y<19.6 ? 1.2 : 2.6;
    if(p===1||p===2||p===6||p===7) return Math.abs(y-10.5)<2.4 ? 1.35 : y<3 ? 1.4 : y>15 ? 1.7 : 2.8; if(p===0) return w>.02 ? 1.3 : y>32.5 ? 1.3 : 2.1; return 1e9; };
  function pplSlim(g, want, far=1){
    const P0=g.getAttribute('position').array, N0=g.getAttribute('normal').array, S0=g.getAttribute('aPS').array, I0=g.index.array, n0=P0.length/3, nh0=g.nhFrom==null ? I0.length : g.nhFrom, R=Math.round;
    // points that are the same point twice (where a turned form closes on itself) become one; points that only lie in one place (where
    // two colours meet) keep each its own, and go or stay together
    const at=new Map(), place=new Int32Array(n0), same=new Int32Array(n0), next=new Int32Array(n0).fill(-1), first=[], num=[];
    for(let i=0;i<n0;i++){ const a=i*3, k=(R(P0[a]*1e3)+65536)*17179869184+(R(P0[a+1]*1e3)+65536)*131072+R(P0[a+2]*1e3)+65536; let q=at.get(k); if(q===undefined){ q=first.length; at.set(k,q); first.push(-1); num.push(0); } place[i]=q; same[i]=i;
      for(let j=first[q];j>=0;j=next[j]){ const b=j*3; if(Math.abs(S0[b]-S0[a])<.004 && S0[b+1]===S0[a+1] && Math.abs(S0[b+2]-S0[a+2])<.02 && N0[b]*N0[a]+N0[b+1]*N0[a+1]+N0[b+2]*N0[a+2]>.8){ same[i]=j; break; } } if(same[i]===i){ next[i]=first[q]; first[q]=i; num[q]++; } }
    const m=first.length, X=new Float64Array(m*3); for(let i=0;i<n0;i++) for(let k=0;k<3;k++) X[place[i]*3+k]=P0[i*3+k];
    const tn=I0.length/3, C3=new Int32Array(tn*3), T3=new Int32Array(tn*3), quiet=new Uint8Array(tn), live=new Uint8Array(tn), around=Array.from({length:m},()=>[]); let nt=0;   // (T3 the points of a face, C3 their places)
    for(let t=0;t<I0.length;t+=3){ const a=same[I0[t]], b=same[I0[t+1]], c=same[I0[t+2]], A=place[a], B=place[b], C=place[c]; if(A===B||B===C||A===C) continue; const o=nt*3; T3[o]=a; T3[o+1]=b; T3[o+2]=c; C3[o]=A; C3[o+1]=B; C3[o+2]=C; quiet[nt]=t>=nh0?1:0; live[nt]=1; around[A].push(nt); around[B].push(nt); around[C].push(nt); nt++; }
    // what each point stands for: its worth, how near its neighbours must stay, and whether it is one that must not go (cloth that is folded later: a skirt)
    const W=new Float64Array(m), D=new Float64Array(m), hold=new Uint8Array(m), gone=new Uint8Array(m);
    for(let q=0;q<m;q++){ let w=0,d=1e9; for(let i=first[q];i>=0;i=next[i]){ const p=Math.floor(S0[i*3]+.002), s=Math.floor(S0[i*3+1]+.01), ln=R((S0[i*3+1]-s)*32), o=Math.floor(S0[i*3+2]+.002); w=Math.max(w,SLIM_W(p,s,ln,o,X[q*3+1])); d=Math.min(d,o>23.5&&o<24.5 ? 1e9 : far*SLIM_L(p,s,ln,S0[i*3]-p,X[q*3+1])); if(far===1 && (p===10 || p===5 && s===4 || g.keep && g.keep[i]) || far>1 && far<2 && (p===5 && s===8 || g.band && g.band[i])) hold[q]=1; }   // (and spectacles, which are made with as few as they need)
      W[q]=w*w; D[q]=d; }
    // the form about each point, as the planes that meet there (Garland and Heckbert's measure); an edge of cloth, or of a colour, is a plane of its own
    const Q=new Float64Array(m*10), plane=(q,a,b,c,d,w)=>{ const o=q*10; Q[o]+=w*a*a; Q[o+1]+=w*a*b; Q[o+2]+=w*a*c; Q[o+3]+=w*a*d; Q[o+4]+=w*b*b; Q[o+5]+=w*b*c; Q[o+6]+=w*b*d; Q[o+7]+=w*c*c; Q[o+8]+=w*c*d; Q[o+9]+=w*d*d; };
    let nx=0, ny=0, nz=0, nl=0; const nrm=(a,b,c)=>{ a*=3; b*=3; c*=3; const x0=X[a],y0=X[a+1],z0=X[a+2],ux=X[b]-x0,uy=X[b+1]-y0,uz=X[b+2]-z0,vx=X[c]-x0,vy=X[c+1]-y0,vz=X[c+2]-z0; nx=uy*vz-uz*vy; ny=uz*vx-ux*vz; nz=ux*vy-uy*vx; nl=Math.sqrt(nx*nx+ny*ny+nz*nz); };
    const edges=new Map(), en=new Int32Array(nt*3), ea=new Int32Array(nt*3), eb=new Int32Array(nt*3), et=new Int32Array(nt*3), rim=new Uint8Array(m), isRim=new Set(); let ne=0;
    for(let t=0;t<nt;t++){ const o=t*3; nrm(C3[o],C3[o+1],C3[o+2]); if(nl>1e-9){ const x=nx/nl,y=ny/nl,z=nz/nl,a=C3[o]*3,d=-(x*X[a]+y*X[a+1]+z*X[a+2]),w=nl*.5+.01; for(let k=0;k<3;k++) plane(C3[o+k],x,y,z,d,w); }
      for(let k=0;k<3;k++){ const k1=k===2?0:k+1, I=C3[o+k], J=C3[o+k1], up=I<J, e=up ? I*m+J : J*m+I, i=T3[o+(up?k:k1)], j=T3[o+(up?k1:k)], h=edges.get(e); if(h===undefined){ edges.set(e,ne); en[ne]=1; ea[ne]=i; eb[ne]=j; et[ne++]=t; } else { en[h]++; if(ea[h]!==i||eb[h]!==j) en[h]+=100; } } }
    for(const [k,h] of edges) if(en[h]!==2){ const I=place[ea[h]], J=place[eb[h]], a=I*3, b=J*3, o=et[h]*3; isRim.add(k); rim[I]=rim[J]=1; nrm(C3[o],C3[o+1],C3[o+2]); if(nl<1e-9) continue; const x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],l=Math.sqrt(x*x+y*y+z*z)||1; let p=y*nz-z*ny,q=z*nx-x*nz,r=x*ny-y*nx; const s=Math.sqrt(p*p+q*q+r*r)||1; p/=s; q/=s; r/=s; const d=-(p*X[a]+q*X[a+1]+r*X[a+2]); plane(I,p,q,r,d,l*1.5); plane(J,p,q,r,d,l*1.5); }
    const cost=(u,v)=>{ const p=v*3,x=X[p],y=X[p+1],z=X[p+2],a=u*10,b=v*10,dx=X[u*3]-x,dy=X[u*3+1]-y,dz=X[u*3+2]-z; return (Math.max(0,(Q[a]+Q[b])*x*x+2*(Q[a+1]+Q[b+1])*x*y+2*(Q[a+2]+Q[b+2])*x*z+2*(Q[a+3]+Q[b+3])*x+(Q[a+4]+Q[b+4])*y*y+2*(Q[a+5]+Q[b+5])*y*z+2*(Q[a+6]+Q[b+6])*y+(Q[a+7]+Q[b+7])*z*z+2*(Q[a+8]+Q[b+8])*z+Q[a+9]+Q[b+9])+1e-4*(dx*dx+dy*dy+dz*dz))*Math.max(W[u],W[v]); };
    // may u go to v? the faces between must not turn over, nobody's neighbours lie too far apart, and every colour at u must have its own at v
    const mark=new Int32Array(m), from=[], to=[]; let stamp=0;
    const may=(u,v)=>{ const Au=around[u], Av=around[v], s=++stamp; let n=0; for(const t of Av) if(live[t]) for(let k=0;k<3;k++) mark[C3[t*3+k]]=s; const s2=++stamp; let common=0, shared=0; from.length=to.length=0;
      for(const t of Au) if(live[t]){ let a=-1,b=-1; for(let k=0;k<3;k++){ const r=C3[t*3+k]; if(r===u) a=T3[t*3+k]; else if(r===v) b=T3[t*3+k]; else if(mark[r]===s){ common++; mark[r]=s2; } } if(b>=0){ shared++; const h=from.indexOf(a); if(h<0){ from.push(a); to.push(b); } else if(to[h]!==b) return false; } }
      if(!shared || common>shared) return false; const lim=Math.min(D[u],D[v]);
      for(const t of Au) if(live[t]){ const o=t*3, a=C3[o], b=C3[o+1], c=C3[o+2]; if(a===v||b===v||c===v) continue; if(from.indexOf(T3[o+(a===u?0:b===u?1:2)])<0) return false; nrm(a,b,c); const x=nx,y=ny,z=nz,l=nl, A=a===u?v:a, B=b===u?v:b, C=c===u?v:c; nrm(A,B,C); if(nl<1e-7 || x*nx+y*ny+z*nz<.35*l*nl) return false;
        let L2=0; for(let k=0;k<3;k++){ const p=k===0?A:k===1?B:C, q=k===0?B:k===1?C:A, i=p*3, j=q*3, dx=X[i]-X[j],dy=X[i+1]-X[j+1],dz=X[i+2]-X[j+2], d=dx*dx+dy*dy+dz*dz; if(d>L2) L2=d; if(Math.abs(dy)>Math.min(lim,D[p],D[q])) return false; } if(nl<L2*.09 && nl<l*.6) return false; }
      return true; };
    // in rounds: in each the cheapest go first, and nobody beside one that has just gone
    let left=0, kept=0; for(let q=0;q<m;q++) if(around[q].length){ left+=num[q]; if(hold[q]) kept+=num[q]; } want+=(g.keep?1:.8)*kept;   // (a skirt's folds, on top of what the figure under it is given)
    const done=new Int32Array(m), cu=new Int32Array(nt*3), cv=new Int32Array(nt*3), cc=new Float64Array(nt*3);
    for(let round=1; round<60 && left>want; round++){ let nc=0;
      for(let t=0;t<nt;t++) if(live[t]) for(let k=0;k<3;k++){ const a=C3[t*3+k], b=C3[t*3+(k===2?0:k+1)]; let onRim=false; if(rim[a]&&rim[b]) onRim=isRim.has(a<b ? a*m+b : b*m+a); if(a>b && !onRim) continue; const f=!hold[a]&&num[a]<=num[b]&&(!rim[a]||onRim), h=!hold[b]&&num[b]<=num[a]&&(!rim[b]||onRim); if(!f&&!h) continue; const x=f ? cost(a,b) : 1e99, y=h ? cost(b,a) : 1e99; cu[nc]=x<=y?a:b; cv[nc]=x<=y?b:a; cc[nc++]=Math.min(x,y); }
      if(!nc) break; const st=nc>4000 ? 13 : 1, few=new Float64Array(Math.ceil(nc/st)); for(let i=0;i<few.length;i++) few[i]=cc[i*st]; few.sort(); const nw=Math.min(few.length-1,Math.floor(((left-want)*(1.2+round*.35)+20)/st)), cap=few[nw], last=nw===few.length-1, L=[]; for(let i=0;i<nc;i++) if(last || cc[i]<=cap) L.push(i); const od=new Float64Array(L.length); for(let i=0;i<L.length;i++) od[i]=Math.floor(Math.max(0,Math.log2(cc[L[i]]+1e-30)+100)*1e4)*65536+i; od.sort(); let went=0;
      for(let y=0;y<od.length;y++){ if(left<=want) break; const i=L[od[y]%65536]; const u=cu[i], v=cv[i]; if(gone[u]||gone[v]||done[u]===round||done[v]===round||!may(u,v)) continue;
        if(rim[u]) for(const t of around[u]) if(live[t]) for(let k=0;k<3;k++){ const r=C3[t*3+k]; if(r!==u && r!==v && isRim.has(r<u ? r*m+u : u*m+r)) isRim.add(r<v ? r*m+v : v*m+r); }
        done[v]=round; for(const t of around[u]) if(live[t]){ const o=t*3; let hit=false; for(let k=0;k<3;k++){ const r=C3[o+k]; done[r]=round; if(r===v) hit=true; } if(hit){ live[t]=0; continue; } for(let k=0;k<3;k++) if(C3[o+k]===u){ T3[o+k]=to[from.indexOf(T3[o+k])]; C3[o+k]=v; } around[v].push(t); }
        for(let k=0;k<10;k++) Q[v*10+k]+=Q[u*10+k]; gone[u]=1; left-=num[u]; went++; }
      if(!went && last) break; }
    // what is left, packed; what throws no line (spectacles, ear-rings) stays at the end of the list of faces
    const id=new Int32Array(n0).fill(-1), v=[], ix=[]; let end=0; for(const pass of [0,1]){ if(pass) end=ix.length; for(let t=0;t<nt;t++) if(live[t] && quiet[t]===pass) for(let k=0;k<3;k++){ const i=T3[t*3+k]; if(id[i]<0){ id[i]=v.length; v.push(i); } ix.push(id[i]); } }
    const o=new T.InstancedBufferGeometry(), take=a=>{ const r=new Float32Array(v.length*3); v.forEach((i,j)=>{ r[j*3]=a[i*3]; r[j*3+1]=a[i*3+1]; r[j*3+2]=a[i*3+2]; }); return new T.BufferAttribute(r,3); };
    o.setAttribute('position',take(P0)); o.setAttribute('normal',take(N0)); o.setAttribute('aPS',take(S0)); o.setIndex(new T.BufferAttribute(new Uint16Array(ix),1)); o.nhFrom=end; if(g.band) o.band=Uint8Array.from(v,i=>g.band[i]); return o; }
  // THREE DISTANCES, ONE FIGURE (the steward, 29 December 2026: "the original cora sample should have three viewing distances to choose from": it
  // has 1,816 points near, 1,017 in the middle distance and 599 far off). The one near to is thinned once more for the middle distance and
  // once more for far off, so whoever comes near is the same person all the way. (Until then only the near figure was made from Cora, and the
  // two behind her were the older, plainer one, with half as many points again as this in the middle distance.) far: how many times farther
  // apart two points of a limb may lie than near to; a skirt's rings and a pair of spectacles are thinned here like everything else.
  // Far off, though, the head is the plain one of before: hair drawn in locks and sheets cannot be thinned to a cap, it tears and the skin shows through
  // (his bald spots again), and at that distance a head is four dots across.
  const SLIM_FAR=[[1500,1.7],[570,3.2],[230,6]];   // (and a fourth, for a figure a thumbnail high: the steward, 31 December 2026, "The game seems to be getting a little laggy": most of whoever is in the picture stands that far off)
  // (a kind's figures are the same in every year but the winter of 2027, which dresses 1987's kinds in coats: kept under one name, whoever came
  //  there through the pipe found the whole town in its shorts and sundresses, the steward's picture of 1 January 2027. Making them was most of the wait between two years: a second and more
  //  for the 1927 crowd, three for 1987's wardrobe, on the machine it was measured on. So they are made once and kept. Nothing
  //  changes them afterwards: every stretch of the shore takes their points into a mesh of its own)
  const PPL3=new Map();
  function pplThreeKept(kind){ const k=kind+'|'+W.quality+(TODAY() ? '|winter' : ''); let g=PPL3.get(k); if(!g){ g=pplThree(kind); PPL3.set(k,g); } return g; }
  function pplThree(kind){ const near=personGeo(kind,false,true,true), mid=pplSlim(near,...SLIM_FAR[0]), far=pplSlim(pplCut(mid,false),...SLIM_FAR[1]);
    // (what goes round something, a belt, a cuff, lies a hair's breadth over it: with fewer corners it would dip under. So it keeps all its points in the middle distance, as the hair does, and stands off a little far away)
    { const P=far.getAttribute('position'), N=far.getAttribute('normal'); for(let i=0;i<P.count;i++) if(far.band[i]){ const x=N.getX(i), z=N.getZ(i), l=Math.hypot(x,z); if(l>.3) P.setXYZ(i,P.getX(i)+.24*x/l,P.getY(i),P.getZ(i)+.24*z/l); } }
    const old=personGeo(kind,false,0), oldH=hanaHullGeo(personGeo(kind,true,0)), spk=pplSlim(far,...SLIM_FAR[2]);
    return [[near,pplSlimHull(near)],[mid,pplSlimHull(mid)],[pplJoin(far,pplCut(pplThin(old,1.0),true)),pplJoin(pplSlimHull(far),pplCut(pplThin(oldH,1.2),true))],[pplJoin(spk,pplCut(pplThin(old,2.0),true)),pplJoin(pplSlimHull(spk),pplCut(pplThin(oldH,2.2),true))]]; }
  // only the head of a figure and what is on it, or all the rest; and two such halves put together
  function pplCut(g, head){ const S=g.getAttribute('aPS'), I=g.index.array, id=new Int32Array(S.count).fill(-1), v=[], ix=[]; let end=0; const nh=g.nhFrom==null ? I.length : g.nhFrom;
    for(let t=0;t<I.length;t+=3){ if((Math.floor(S.getX(I[t])+.002)===5)!==head) continue; for(let k=0;k<3;k++){ const i=I[t+k]; if(id[i]<0){ id[i]=v.length; v.push(i); } ix.push(id[i]); } if(t<nh) end=ix.length; }
    const o=new T.BufferGeometry(); for(const a of ['position','normal','aPS']){ const A=g.getAttribute(a), r=new Float32Array(v.length*3); v.forEach((i,j)=>{ r[j*3]=A.getX(i); r[j*3+1]=A.getY(i); r[j*3+2]=A.getZ(i); }); o.setAttribute(a,new T.BufferAttribute(r,3)); }
    o.setIndex(new T.BufferAttribute(new Uint16Array(ix),1)); o.nhFrom=end; if(g.band) o.band=Uint8Array.from(v,i=>g.band[i]); return o; }
  function pplJoin(a, b){ const o=new T.InstancedBufferGeometry(), n=a.getAttribute('position').count; for(const k of ['position','normal','aPS']) o.setAttribute(k,new T.BufferAttribute(Float32Array.from([...a.getAttribute(k).array,...b.getAttribute(k).array]),3));
    o.setIndex(new T.BufferAttribute(Uint16Array.from([...a.index.array,...Array.from(b.index.array,i=>i+n)]),1)); return o; }
  // the line's own figure: the same points and faces, without what throws no line, its light evened where two colours meet
  function pplSlimHull(g){ const h=new T.InstancedBufferGeometry(); for(const a of ['position','normal','aPS']) h.setAttribute(a,g.getAttribute(a)); h.setIndex(new T.BufferAttribute(g.index.array.slice(0,g.nhFrom),1)); return hanaHullGeo(h); }
