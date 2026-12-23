  // ---------- THE BODY, AS ONE SKIN: chest, shoulders and arms in one surface; hips, seat and thighs in another ----------
  // The steward, 2026-12-23: the people were "a bit boxy", "the joints seem artificial", "some of the anatomical proportions seem
  // questionable", where Tony and Vinny are "more solid in cohesion and fluid in joint movement and attachment". He was right: a
  // trunk was a tube, the arms and legs were tubes stood against it, and nothing of the trunk moved when a limb did.
  // Here a body is first described as forms that melt into each other (fbSd: the trunk, the upper arm with the cap of the shoulder,
  // the breast; or the pelvis and the two thighs), and one net of points is laid over the whole: rows round the trunk that open at
  // the shoulder, as a shirt opens at its armhole, and go on down the arm; or that part at the crotch and go on down each leg. Every
  // point of the trunk carries how far it goes with the arm (0 to 1: written with its part number, fbTop), and the shader turns it
  // by that much, so the cloth of the shoulder stretches when an arm goes up and the chest and the back go with it. The thighs take
  // the seat and the groin with them in the same way, by where a point is (PPL_VTX).
  // The arms are laid out at about forty degrees from the body when the net is made (FB_TH), as a tailor lays a shirt, and folded
  // down after by the same rule the shader lifts them with.
  // Sizes are those of a grown body about 41 high (one unit is some 4.2 cm): men 1.75 m with shoulders of 47 to 49 cm, chest 32,
  // waist 29, hips 34; women shoulders of 41, waist 25, hips 35. The legs are lengthened in the shader (acwTall), where the hips are
  // raised to half the height, as they are in life: so all here is in the old heights, knee 10.5, hip 19, shoulder 31.5.
  const FB_TH=.72, FB_S=Math.sin(FB_TH), FB_C=Math.cos(FB_TH), FB_PY=31.5, FB_PX_M=4.3, FB_PX_F=3.66;
  // the trunk, neck included: [height, half its width, its depth in front, its depth behind]
  const FB_T_M=[[16.7,2.3,1.2,1.5],[17.3,3.3,1.75,2.3],[18,3.76,2.15,2.75],[19,3.94,2.3,2.9],[20.2,3.92,2.32,2.8],[21.6,3.7,2.3,2.48],[23,3.42,2.28,2.22],[24.6,3.28,2.26,2.1],[26,3.42,2.4,2.2],[27.4,3.7,2.62,2.42],[28.8,3.92,2.8,2.66],[29.9,3.96,2.74,2.76],[30.8,3.86,2.42,2.7],[31.5,3.62,1.98,2.42],[32.0,3.24,1.6,2.1],[32.45,2.72,1.38,1.86],[32.9,2.2,1.27,1.66],[33.4,1.76,1.24,1.5],[34,1.48,1.26,1.37],[35,1.35,1.32,1.3],[36.3,1.38,1.42,1.3]];
  const FB_T_F=[[16.7,2.3,1.1,1.6],[17.3,3.4,1.7,2.5],[18,3.95,2.05,2.95],[19,4.14,2.14,3.02],[20,4.12,2.15,2.92],[21.3,3.92,2.13,2.56],[22.6,3.5,2.08,2.18],[24,3.04,1.98,1.92],[25.2,2.86,1.93,1.82],[26.4,2.96,2.0,1.9],[27.8,3.2,2.12,2.1],[29.2,3.38,2.18,2.34],[30.2,3.38,2.08,2.4],[31.0,3.22,1.84,2.26],[31.6,2.92,1.52,2.0],[32.1,2.46,1.28,1.74],[32.6,1.94,1.12,1.5],[33.1,1.5,1.04,1.32],[33.7,1.2,1.02,1.18],[34.5,1.06,1.05,1.06],[35.5,1.05,1.13,1.05],[36.3,1.15,1.22,1.1]];
  // the arm, by how far down from the shoulder's joint: [down, half its width, half its depth, how far out its middle is, how far forward]
  const FB_A_M=[[0,1.12,1.24,0,0],[.6,1.22,1.35,.06,.02],[1.4,1.26,1.39,.08,.04],[2.3,1.2,1.35,.04,.06],[3.3,1.12,1.3,0,.1],[4.4,1.08,1.26,0,.12],[5.4,.99,1.12,0,.05],[6.2,.95,1.0,0,-.04],[6.7,.93,1.0,0,-.08],[7.4,1.04,1.06,.03,-.02],[8.3,1.1,1.1,.05,.05],[9.4,1.0,.98,.03,.06],[10.6,.8,.8,0,.03],[11.7,.62,.68,0,0],[12.5,.53,.65,0,0],[13,.5,.7,0,.02]];
  const FB_A_F=[[0,.92,.98,0,0],[.6,1.0,1.06,.04,0],[1.4,1.0,1.08,.05,.02],[2.4,.95,1.04,.02,.04],[3.6,.9,1.0,0,.07],[4.8,.85,.94,0,.06],[5.9,.78,.84,0,0],[6.7,.75,.81,0,-.06],[7.5,.81,.84,.03,0],[8.4,.84,.84,.04,.05],[9.5,.76,.74,.02,.05],[10.6,.62,.62,0,.02],[11.7,.5,.55,0,0],[12.5,.43,.53,0,0],[13,.41,.6,0,.02]];
  // the leg: [height, half its width, half its depth, out from its line (1.88 or 2.03 from the middle), forward]
  const FB_L_M=[[19,2.0,2.3,0,-.05],[18,2.05,2.35,0,0],[17,1.98,2.3,.02,.05],[15.6,1.8,2.1,.03,.1],[14,1.6,1.85,0,.12],[12.5,1.4,1.6,-.04,.1],[11.4,1.28,1.5,-.06,.14],[10.5,1.25,1.45,-.06,.15],[9.6,1.15,1.28,-.03,.02],[8.6,1.22,1.38,.03,-.17],[7.4,1.28,1.47,.07,-.27],[6.2,1.16,1.31,.05,-.24],[5.0,.95,1.07,.02,-.18],[3.9,.76,.89,0,-.12],[2.9,.68,.85,0,-.1],[2.2,.73,.94,0,-.1],[1.6,.78,1.08,0,-.02]];
  const FB_L_F=[[19,1.98,2.15,.04,-.1],[18,2.0,2.2,.04,-.05],[17,1.9,2.12,.04,0],[15.6,1.68,1.9,.03,.06],[14,1.46,1.66,0,.08],[12.5,1.24,1.43,-.04,.08],[11.4,1.12,1.3,-.06,.12],[10.5,1.07,1.24,-.06,.13],[9.6,.98,1.09,-.04,.02],[8.6,1.04,1.17,.02,-.14],[7.4,1.1,1.25,.06,-.23],[6.2,.99,1.12,.05,-.2],[5.0,.8,.9,.02,-.15],[3.9,.64,.75,0,-.1],[2.9,.57,.72,0,-.08],[2.2,.62,.8,0,-.08],[1.6,.66,.92,0,-.02]];
  const fbSm=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); }, fbMix=(a,b,t)=>a+(b-a)*t;
  // a table drawn through as curves and kept as a list, eight to the unit: it is asked some tens of thousands of times
  const fbTab=(F,rows)=>{ const R=rows.slice().sort((a,b)=>a[0]-b[0]), a=R[0][0], b=R[R.length-1][0], K=R[0].length-1, n=Math.ceil((b-a)*8)+1, A=new Float32Array((n+1)*K);
    for(let k=0;k<K;k++){ const c=F.curve(R.map(r=>[r[0],r[k+1]||0])); for(let i=0;i<=n;i++) A[i*K+k]=c(a+(b-a)*Math.min(1,i/(n-1))); }
    const t=(y,o)=>{ const u=Math.max(0,Math.min(n-1.0001,(y-a)/(b-a)*(n-1))), i=u|0, q=u-i; for(let k=0;k<K;k++) o[k]=A[i*K+k]+(A[(i+1)*K+k]-A[i*K+k])*q; return o; }; t.a=a; t.b=b; return t; };
  // cloth over a body: its own cut where one is given ([height, width, front, behind]), and never closer to the skin than `ease`
  const fbOver=(F,body,ease,cut)=>{ const B=fbTab(F,body), C=cut ? fbTab(F,cut) : null, o=[0,0,0,0], c=[0,0,0,0], E=typeof ease==='function' ? ease : ()=>ease, R=[];
    for(let y=B.a;y<=B.b+.001;y+=.35){ B(y,o); const e=E(y), r=[y,o[0]+e,o[1]+e,o[2]+e]; if(C && y>=C.a-.4 && y<=C.b+.2){ C(y,c); const k=1-fbSm(C.b-1.2,C.b,y); for(let i=0;i<3;i++) r[i+1]=Math.max(r[i+1],fbMix(r[i+1],c[i],k)); } R.push(r); }
    return R; };
  const fbArmOver=(rows,e)=>rows.map(r=>{ const q=e(r[0]); return [r[0],r[1]+q,r[2]+q*1.05,r[3],r[4]]; });
  const fbEll=(a,b,w,d)=>{ const p=a/w, q=b/d, k0=Math.sqrt(p*p+q*q); return k0<1e-4 ? -Math.min(w,d) : k0*(k0-1)/Math.sqrt(p*p/(w*w)+q*q/(d*d)); };
  const fbBall=(x,y,z,c,r)=>{ const p=(x-c[0])/r[0], q=(y-c[1])/r[1], s=(z-c[2])/r[2], k0=Math.sqrt(p*p+q*q+s*s); return k0<1e-4 ? -Math.min(r[0],r[1],r[2]) : k0*(k0-1)/Math.sqrt(p*p/(r[0]*r[0])+q*q/(r[1]*r[1])+s*s/(r[2]*r[2])); };
  const fbMin=(a,b,k)=>{ const h=Math.max(k-Math.abs(a-b),0)/k; return Math.min(a,b)-h*h*k*.25; };
  // the trunk's own form: a little squarer than an egg across the ribs, round at the neck
  const fbTrunk=T=>{ const t=[0,0,0]; return (x,y,z)=>{ T(y,t); const w=t[0], d=z>0?t[1]:t[2], e=y>33 ? 2 : 2.35-.35*fbSm(30.8,33,y), p=Math.abs(x)/w, q=Math.abs(z)/d, r=e===2 ? Math.sqrt(p*p+q*q) : Math.pow(Math.pow(p,e)+Math.pow(q,e),1/e), l=Math.sqrt(x*x+z*z);
    let v=r<1e-4 ? -Math.min(w,d) : l-l/r; if(y<T.a) v=Math.hypot(Math.max(v,0),T.a-y); return v; }; };
  // a point on a form, looked for along the line from `a` through `p`, the crossing nearest to p
  const fbCast=(sd,a,p)=>{ let dx=p[0]-a[0], dy=p[1]-a[1], dz=p[2]-a[2], u=Math.sqrt(dx*dx+dy*dy+dz*dz)||1; dx/=u; dy/=u; dz/=u; let u0=0, v0=0;
    for(let i=0;i<8;i++){ const v=sd(a[0]+dx*u,a[1]+dy*u,a[2]+dz*u); if(Math.abs(v)<.006) break; let s=1; if(i){ s=(v-v0)/(u-u0||1e-6); s=s>.4 ? Math.min(s,1.3) : .7; } u0=u; v0=v; u-=Math.max(-.6,Math.min(.6,v/s)); if(u<.05) u=.05; }
    return [a[0]+dx*u,a[1]+dy*u,a[2]+dz*u]; };
  // the net: points, and the faces that belong to each piece; the light is worked out over the whole of it, so no seam shows where
  // two pieces meet. (A face is wound to look out by the way its first point does: o, a point inside the form near it.)
  const fbNet=()=>{ const v=[], w=[], q=[]; return { v, w, q, add:(p,wt)=>{ v.push(p); w.push(wt||0); return v.length-1; }, face:(piece,a,b,c,d,o)=>q.push([piece,a,b,c,d,o]) }; };
  const fbLight=(N)=>{ const n=N.v.map(()=>[0,0,0]), V=N.v; N.t=[];
    for(const [piece,a,b,c,d,o] of N.q) for(const [i,j,k] of d==null ? [[a,b,c]] : [[a,b,c],[a,c,d]]){ if(i===j||j===k||i===k) continue; const A=V[i], B=V[j], C=V[k], ux=B[0]-A[0], uy=B[1]-A[1], uz=B[2]-A[2], vx=C[0]-A[0], vy=C[1]-A[1], vz=C[2]-A[2]; let x=uy*vz-uz*vy, y=uz*vx-ux*vz, z=ux*vy-uy*vx;
      const out=x*((A[0]+B[0]+C[0])/3-o[0])+y*((A[1]+B[1]+C[1])/3-o[1])+z*((A[2]+B[2]+C[2])/3-o[2]); if(out<0){ x=-x; y=-y; z=-z; N.t.push([piece,i,k,j]); } else N.t.push([piece,i,j,k]);
      for(const e of [i,j,k]){ n[e][0]+=x; n[e][1]+=y; n[e][2]+=z; } }
    for(const e of n){ const l=Math.hypot(e[0],e[1],e[2])||1; e[0]/=l; e[1]/=l; e[2]/=l; } N.n=n; return N; };
  // (and again, once the points have been moved: which way each face is wound is known by then)
  const fbRelight=(N)=>{ const n=N.v.map(()=>[0,0,0]), V=N.v; for(const [,i,j,k] of N.t){ const A=V[i], B=V[j], C=V[k], ux=B[0]-A[0], uy=B[1]-A[1], uz=B[2]-A[2], vx=C[0]-A[0], vy=C[1]-A[1], vz=C[2]-A[2], x=uy*vz-uz*vy, y=uz*vx-ux*vz, z=ux*vy-uy*vx; for(const e of [i,j,k]){ n[e][0]+=x; n[e][1]+=y; n[e][2]+=z; } }
    for(const e of n){ const l=Math.hypot(e[0],e[1],e[2])||1; e[0]/=l; e[1]/=l; e[2]/=l; } N.n=n; };
  // one piece of the net handed over to be drawn. part(i): the part a point belongs to, with what it carries
  const fbPiece=(F,N,piece,part,slot,o)=>{ const at=new Map(), v=[], n=[], ps=[], ix=[]; for(const t of N.t){ if(t[0]!==piece) continue; for(let k=1;k<4;k++){ let j=at.get(t[k]); if(j===undefined){ at.set(t[k],j=ps.length); const p=N.v[t[k]], m=N.n[t[k]]; v.push(p[0],p[1],p[2]); n.push(m[0],m[1],m[2]); ps.push(part(t[k])); } ix.push(j); } }
    if(ix.length) F.mesh(v,n,ix,ps,slot,o); };

  // THE TOP: trunk, shoulders and arms.
  //   o: f a woman; T, A the tables of what is seen (skin or cloth); y0 the hem; slot, ln; sl {hem: how far down the arm it goes, or
  //   'palm' for a bare arm to the knuckles; slot, ln}; over: the same again for a second sleeve that some wear {e, hem, opt};
  //   bust 0..1, web how far cloth spans between two forms; amp, dip, from: folds, as F.drape has them; k how softly shoulder and trunk melt
  function fbTop(F,o){ const f=o.f, px=f?FB_PX_F:FB_PX_M, T=fbTab(F,o.T), A=fbTab(F,o.A), dT0=fbTrunk(T), ar=[0,0,0,0], tr=[0,0,0], k0=o.k||1.05, bu=o.bust||0, web=o.web||.8, A0=A(0,[0,0,0,0]).slice(), zb=T(28.95,tr)[1];
    const c1=[1.52,28.95,zb-.42], r1=[1.24,1.12,1.16].map((v,i)=>v*(.45+.55*Math.min(1,bu))+(i===2?.14*Math.max(0,bu-.6):0)), c2=[1.72,30.0,zb-.95], r2=[1.15,1.6,1.02].map(v=>v*(.5+.5*Math.min(1,bu)));
    const dT=(x,y,z)=>{ let v=dT0(x,y,z); if(bu && y>26.5 && y<32.5 && z>0) v=fbMin(v,fbMin(fbBall(x,y,z,c1,r1),fbBall(x,y,z,c2,r2),.8),web); else if(o.pec && y>27.4 && y<32 && z>0) v=fbMin(v,fbBall(x,y,z,[1.86,29.75,1.72],[1.74,1.2,1.24]),.5); return v; };
    const dA=(x,y,z)=>{ const rx=x-px, ry=y-FB_PY, s=rx*FB_S-ry*FB_C, u=rx*FB_C+ry*FB_S; if(s<0){ const zz=z*A0[0]/A0[1], ss=s*1.35; return Math.sqrt(u*u+zz*zz+ss*ss)-A0[0]; } A(s,ar); return fbEll(u-ar[2],z-ar[3],ar[0],ar[1]); };
    const sd=(x,y,z)=>{ x=Math.abs(x); return fbMin(dT(x,y,z),dA(x,y,z),k0); };
    // (the same body with its arms hanging. Folding alone would crumple the top of the shoulder, so what lies above the armpit is
    //  then laid on this form, where the slope of the neck runs out over the cap and down the arm in one line)
    // (seen level, from the front, a shoulder is a round thing: the muscle comes off the point of the collar bone in one curve and is
    //  widest a hand's breadth down the arm. It was drawn as wide at the top as there, and that made a corner of it, like a coat on
    //  its hanger, which pictures taken from a bird's height had not shown: the steward, 2026-12-23. A jacket keeps a little of the corner)
    const CS=o.pad ? 1.3 : 1.9, C0=A(CS,[0,0,0,0]).slice(), cc=[C0[2],CS,C0[3]], cr=[C0[0],CS+.5+A0[0]-(f?.92:1.12),C0[1]];
    const dH=(x,y,z)=>{ const ax=Math.abs(x)-px, s=FB_PY-y; let v; if(s<CS){ v=fbBall(ax,s,z,cc,cr); } else { A(s,ar); v=fbEll(ax-ar[2],z-ar[3],ar[0],ar[1]); } return fbMin(dT(Math.abs(x),y,z),v,1.5); };
    const settle=(p,e)=>{ const g=fbSm(28.6,30.4,p[1]); if(g<=0) return p; let [x,y,z]=p; for(let i=0;i<4;i++){ const h=.04, d=dH(x,y,z), gx=dH(x+h,y,z)-dH(x-h,y,z), gy=dH(x,y+h,z)-dH(x,y-h,z), gz=dH(x,y,z+h)-dH(x,y,z-h), l=Math.hypot(gx,gy,gz)||1, t=Math.max(-.5,Math.min(.5,(d-(e||0))*g*.8)); x-=gx/l*t; y-=gy/l*t; z-=gz/l*t; } return [x,y,z]; };
    const m=F.lite?7:F.fine?9:F.lo?3:4, n=4*m, c=F.fine?2:1, R=F.fine?5:F.lo?2:3, L=4*c+2*R, ja=F.fine?12:F.lo?4:7, jb=ja+R, J=jb+(F.fine?6:F.lo?2:4), YN=34, y0=o.y0;
    // the ring round the root of the arm, where a sleeve is set in: from the armpit up over the cap of the shoulder
    const N=fbNet(), ring=[]; const axis=s=>[px+s*FB_S,FB_PY-s*FB_C,0], SP=(()=>{ for(let s=.4;s<4.5;s+=.1){ const q=A(s,[0,0,0,0]), a=axis(s), u=q[2]-q[0]; if(dT0(a[0]+u*FB_C,a[1]+u*FB_S,0)>.05) return Math.max(1.3,s+.5); } return 3; })(), sm=(SP-.1)/2, s0=p=>fbMix(SP,-.1,(1-Math.cos(p))/2);   // (SP: how far down the arm the armpit is: lower in a thick coat)
    const armAt=(s,p,far)=>{ const q=A(Math.max(0,s),[0,0,0,0]), u=q[2]-Math.cos(p)*q[0], z=q[3]+Math.sin(p)*q[1], x=axis(s), P=[x[0]+u*FB_C,x[1]+u*FB_S,z]; return far ? P : fbCast(sd,[x[0],x[1],q[3]],P); };
    const wt=(x,y,z)=>{ x=Math.abs(x); const w=fbSm(-1.25,1.35,dT(x,y,z)-dA(x,y,z)); return w*fbMix(1,fbSm(-1.9,.75,x-px),fbSm(30.2,31.7,y)); };   // (on top, what lies in from the joint stays with the neck: turned with the arm it would ride up)
    for(let i=0;i<L;i++) ring.push(armAt(s0(i/L*2*Math.PI),i/L*2*Math.PI));
    // the trunk's rows, the right half of each (0 in front .. 2m behind), and the left half after it
    const G=[], put=(j,k,p)=>{ G[j][k]=p; };
    for(let j=0;j<=J;j++) G.push([]);
    const rk=(j,k)=>{ if(j===ja && k>=m-c && k<=m+c) return (m-k+L)%L; if(j===jb && k>=m-c && k<=m+c) return c+R+(k-m+c); if(j>ja && j<jb && k===m-c) return c+(j-ja); if(j>ja && j<jb && k===m+c) return 3*c+R+(jb-j); return -1; };
    const yf=fbMix(28.6,28.5,f?1:0), yb=28.7, ang=(p)=>{ T(p[1],tr); return Math.atan2(p[0]/tr[0],p[2]/(p[2]>0?tr[1]:tr[2])); }, ctr=(y,back)=>{ T(y,tr); return back ? [0,y,-tr[2]] : [0,y,tr[1]]; };
    const row=(j)=>{ for(const k of [m-c,m+c]) put(j,k,ring[rk(j,k)]); const t=(j-ja)/R, F0=ctr(fbMix(yf,f?30.9:31.1,t),false), B0=ctr(fbMix(yb,f?31.8:32.0,t),true); for(const P of [F0,B0]){ const q=fbCast(sd,[0,P[1],0],P); P[2]=q[2]; } put(j,0,F0); put(j,2*m,B0);
      for(let k=1;k<m-c;k++){ const u=k/(m-c), a=F0, b=ring[rk(j,m-c)], P=[0,1,2].map(i=>fbMix(a[i],b[i],u)); P[1]-=.3*t*Math.sin(Math.PI*u); put(j,k,fbCast(sd,[P[0]*.8,P[1]-.9*t,-.5],P)); } for(let k=m+c+1;k<2*m;k++){ const u=(k-m-c)/(m-c), a=ring[rk(j,m+c)], b=B0, P=[0,1,2].map(i=>fbMix(a[i],b[i],u)); P[1]-=.15*t*Math.sin(Math.PI*u); put(j,k,fbCast(sd,[P[0]*.8,P[1]-.9*t,.4],P)); } };
    for(let j=ja;j<=jb;j++) row(j); for(const j of [ja,jb]) for(let k=m-c;k<=m+c;k++) put(j,k,ring[rk(j,k)]);
    const vs=F.fine ? [0,.06,.14,.23,.32,.41,.5,.59,.68,.77,.86,.94,1] : F.lo ? [0,.3,.6,.86,1] : [0,.14,.3,.46,.62,.77,.9,1];
    for(let j=0;j<ja;j++) for(let k=0;k<=2*m;k++){ const v=vs[j], e=G[ja][k], side=k>=m-c && k<=m+c, y=y0+v*((side ? Math.min(e[1],29.35) : e[1])-y0), a=fbMix(k/n*2*Math.PI, ang(e), v*v); T(y,tr); const d=Math.cos(a)>0?tr[1]:tr[2], P=[tr[0]*Math.sin(a),y,d*Math.cos(a)]; put(j,k,k===0||k===2*m ? (q=>[0,q[1],q[2]])(fbCast(sd,[0,y,0],P)) : fbCast(dT,[0,y,0],P)); }
    for(let j=jb+1;j<=J;j++) for(let k=0;k<=2*m;k++){ const t=(j-jb)/(J-jb), b=G[jb][k], a=k/n*2*Math.PI; T(YN,tr); const e=[tr[0]*Math.sin(a),YN,(Math.cos(a)>0?tr[1]:tr[2])*Math.cos(a)], P=[0,1,2].map(i=>fbMix(b[i],e[i],Math.pow(t,.85))); put(j,k,j===J ? e : (q=>k===0||k===2*m ? [0,q[1],q[2]] : q)(fbCast(sd,[P[0]*.88,P[1]-1.4,P[2]*.2],P))); }
    // into the net, both halves; the folds of a shirt worn out go on here
    const amp=o.amp||0, dip=o.dip||0, from=o.from||26, id=(j,k)=>{ k=((k%n)+n)%n; const e=G[j][k]; return e==null ? -1 : e; }, ids=G.map(()=>[]);
    const fold=(p,hem)=>{ if(!amp || p[1]>from) return p; const a=Math.atan2(p[0],p[2]), q=7*(a+.25*Math.sin(2*a+1))+.6*Math.sin(p[1]*.22+.4), g=amp*Math.pow((from-p[1])/(from-y0),1.5)*Math.cos(q); return [p[0]*(1+g),p[1]-(hem?dip*Math.cos(q):0),p[2]*(1+g)]; };
    // (what is worn over the waist of something else stands clear of it all round: o.clear, the other's form)
    const cl=F.fine?.13:F.lo?.3:.2, clear=p=>{ if(o.tuck && p[1]<o.tuck-.05) return [p[0]*.92,p[1],p[2]*.9]; if(!o.clear || p[1]>22.6) return p; let [x,y,z]=p; for(let i=0;i<3;i++){ const d=o.clear(x,y,z); if(d>=cl) break; const l=Math.hypot(x,z)||1; x+=x/l*(cl-d)*1.08; z+=z/l*(cl-d)*1.08; } return [x,y,z]; };
    const rid={'1':[], '-1':[]};
    for(let j=0;j<=J;j++) for(let k=0;k<n;k++){ const h=k<=2*m ? k : n-k, p=G[j][h], sg=k<=2*m ? 1 : -1; if(!p){ ids[j][k]=-1; continue; } const r=rk(j,h); if(r>=0 && rid[sg][r]!=null){ ids[j][k]=rid[sg][r]; continue; }
      const q=clear(fold([p[0]*sg,p[1],p[2]],j===0)), w=j===J ? 0 : wt(p[0],p[1],p[2]); ids[j][k]=N.add(q,w); if(r>=0) rid[sg][r]=ids[j][k]; }
    for(let j=0;j<J;j++) for(let k=0;k<n;k++){ const h=k<2*m ? k : n-1-k; if(j>=ja && j<jb && h>=m-c && h<m+c) continue; const k1=(k+1)%n, a=ids[j][k], b=ids[j][k1], d=ids[j+1][k1], e=ids[j+1][k]; if(a<0||b<0||d<0||e<0) continue; const y=N.v[a][1]; N.face(0,a,b,d,e,j>jb-1 ? [N.v[a][0]*.4,y-2.2,0] : [N.v[a][0]*.3,y,0]); }
    // the arm, from the ring on: near the shoulder still on the melted form, below it the arm's own (or its sleeve's)
    const hem=o.sl.hem, palm=hem==='palm', PT=palm ? nfPalmTab(F,f) : null, end=palm ? 13 : hem;
    const run=(S0,cut)=>{ const r=(F.fine ? [1.1,1.95,2.6,3.4,4.3,5.1,5.7,6.2,6.6,7.0,7.4,7.9,8.6,9.4,10.4,11.3,12,12.6] : F.lo ? [2.3,4.4,6.2,7.4,9.6,12] : [2.2,3.6,5.2,6.2,7.1,8.4,10.4,12]).filter(s=>s<cut-.3); r.push(cut); return r; };
    const sleeve=(piece,ringIds,sg,rows,pt,first)=>{ let prev=ringIds; rows.forEach((s,j)=>{ const cur=[], tl=F.fine ? (j ? Math.max(0,1-j/3) : .92) : Math.max(0,1-(j+1)/3); for(let i=0;i<L;i++){ const p=i/L*2*Math.PI, q=pt(s+((s0(p)-sm)*.8+sm-.6)*tl,p,s); cur.push(N.add([q[0]*sg,q[1],q[2]],s>2.8 ? 1 : Math.max(.55,wt(q[0],q[1],q[2])+(1-wt(q[0],q[1],q[2]))*fbSm(.6,2.6,s)))); }
        for(let i=0;i<L;i++){ const i1=(i+1)%L, x=axis(s); N.face(piece,prev[i],prev[i1],cur[i1],cur[i],[x[0]*sg,x[1],0]); } prev=cur; }); return prev; };
    const rowsA=run(0,end), arms=[];
    for(const sg of [1,-1]){ const id0=rid[sg]; let last=sleeve(1,id0,sg,rowsA,(s,p,s1)=>armAt(s,p,s1>2.7),true);
      if(palm){ const pq=v=>Math.sign(v)*Math.pow(Math.abs(v),.78), ys=F.fine?[18.1,17.75,17.45,17.2,16.95,16.75]:[17.8,17.2,16.78]; for(const y of ys){ const q=PT(y,[0,0,0]), cur=[]; for(let i=0;i<L;i++){ const p=i/L*2*Math.PI, s=FB_PY-y, u=-pq(Math.cos(p))*q[0], x=axis(s); cur.push(N.add([(x[0]+u*FB_C)*sg,x[1]+u*FB_S,q[2]+pq(Math.sin(p))*q[1]],1)); } for(let i=0;i<L;i++){ const i1=(i+1)%L, x=axis(FB_PY-y); N.face(1,last[i],last[i1],cur[i1],cur[i],[x[0]*sg,x[1],0]); } last=cur; } }
      else { const cur=[], s=end-.14; for(let i=0;i<L;i++){ const p=i/L*2*Math.PI, q=A(s,[0,0,0,0]), x=axis(s), w=q[0]-(o.sl.in||.18), d=q[1]-(o.sl.in||.18), u=q[2]-Math.cos(p)*w; cur.push(N.add([(x[0]+u*FB_C)*sg,x[1]+u*FB_S,q[3]+Math.sin(p)*d],1)); } for(let i=0;i<L;i++){ const i1=(i+1)%L, x=axis(end+.6); N.face(3,last[i],last[i1],cur[i1],cur[i],[x[0]*sg,x[1],0]); } }   // (the hem of a sleeve, turned in: a piece of its own, so the light keeps its edge)
      arms.push(last); }
    fbLight(N);
    // folded down: what was laid out at FB_TH hangs, each point by as much as it goes with the arm
    const fold1=(p,sg,w)=>{ const a=-FB_TH*w*sg, x=p[0]-px*sg, y=p[1]-FB_PY, C=Math.cos(a), S=Math.sin(a); return [x*C-y*S+px*sg,x*S+y*C+FB_PY,p[2]]; };
    N.v=N.v.map((p,i)=>N.w[i]>0 ? fold1(p,p[0]<0?-1:1,N.w[i]) : p);
    N.v=N.v.map(p=>settle(p)); fbRelight(N);
    const arm=i=>{ const p=N.v[i]; return p[1]>24.8 ? (p[0]<0?3:4) : (p[0]<0?8:9); }, sl=o.sl;
    fbPiece(F,N,0,i=>.4*N.w[i],o.slot,{ln:o.ln});
    // (the arm's points near the shoulder still carry how far they go with it; from there on they are the arm's own)
    const up=i=>N.w[i]>.985 ? arm(i) : .4*N.w[i];
    fbPiece(F,N,1,up,sl.slot,{ln:sl.ln,opt:F.armTag}); fbPiece(F,N,3,arm,sl.slot,{ln:sl.ln,opt:F.armTag});
    if(o.over) fbOverSleeve(F,o,{A,axis,L,s0,sm,armAt,wt,fold1,settle});
    // the hem from below: a hem is an edge, so what closes it underneath has its own points
    if(!o.open){ const v=[], nr=[], ix=[], ps=[]; for(let k=0;k<n;k++){ const p=N.v[ids[0][k]]; v.push(...p); nr.push(0,-1,0); ps.push(0); } v.push(0,y0+.7,0); nr.push(0,-1,0); ps.push(0); for(let k=0;k<n;k++) ix.push((k+1)%n,k,n); F.mesh(v,nr,ix,ps,o.slot,{ln:o.ln}); }
    // the neck goes on up from the trunk in the same points
    if(!o.noNeck) F.rings((j,k)=>{ const y=(F.fine?[34,34.5,35,35.5,36.2]:[34,35,36.2])[j], a=k/n*2*Math.PI, q=nfNeckAt(F,f)(y,[0,0,0]), z=Math.cos(a); return [q[0]*Math.sin(a),y,(z>0?q[1]:q[2])*z]; }, F.fine?5:3,n,0,0,{ln:20,whole:1});
    // (what is laid on it: how far forward the chest is at a place; and a point brought onto the trunk, to stand e off it)
    const front=(x,y)=>fbCast(sd,[x,y,0],[x,y,2.8])[2]; front.on=(p,e)=>{ let [x,y,z]=p; for(let i=0;i<6;i++){ const h=.05, d=dT(Math.abs(x),y,z)-e, gx=dT(Math.abs(x+h),y,z)-dT(Math.abs(x-h),y,z), gy=dT(Math.abs(x),y+h,z)-dT(Math.abs(x),y-h,z), gz=dT(Math.abs(x),y,z+h)-dT(Math.abs(x),y,z-h), l=Math.hypot(gx,gy,gz)||1, t=Math.max(-.6,Math.min(.6,d*.85)); x-=gx/l*t; y-=gy/l*t; z-=gz/l*t; } return [x,y,z]; };
    return front; }
  const nfNeckAt=(F,f)=>{ const k=f?'nkF':'nkM'; return F[k]||(F[k]=fbTab(F,f?FB_T_F:FB_T_M)); };
  const nfPalmTab=(F,f)=>{ const hs=f?1:1.16; return fbTab(F,NF_PALM.map(r=>[r[0],r[1]*hs,r[2]*hs,r[3]])); };
  // a second sleeve over the first, that some wear and some do not (o.over.opt): from just inside the shoulder to its own hem
  function fbOverSleeve(F,o,q){ const {A,axis,L,s0,sm,armAt,wt,fold1,settle}=q, e=o.over.e, N=fbNet(), hem=o.over.hem, rows=(F.fine?[0,1.1,1.95,2.6,3.4,4.3,5.1,5.9,6.6]:F.lo?[0,2.3,4.6]:[0,2.2,3.6,5.2,6.4]).filter(s=>s<hem-.3).concat([hem,hem-.14]);
    for(const sg of [1,-1]){ let prev=null; rows.forEach((s,j)=>{ const cur=[], last=j===rows.length-1, tl=F.fine ? (j>1 ? Math.max(0,1-(j-1)/3) : .92) : Math.max(0,1-j/3); for(let i=0;i<L;i++){ const p=i/L*2*Math.PI, ss=j===0 ? s0(p) : s+((s0(p)-sm)*.8+sm-.6)*tl, b=armAt(ss,p,s>2.7), x=axis(ss), dx=b[0]-x[0], dy=b[1]-x[1], dz=b[2], l=Math.hypot(dx,dy,dz)||1, g=last ? -.06 : j===0 ? .0 : e+.16*Math.min(1,s/hem); const w=j===0 ? wt(...b) : s>2.8 ? 1 : Math.max(.55,wt(...b)+(1-wt(...b))*fbSm(.6,2.6,s)); cur.push(N.add([(b[0]+dx/l*g)*sg,b[1]+dy/l*g,b[2]+dz/l*g],w)); }
        if(prev) for(let i=0;i<L;i++){ const i1=(i+1)%L, x=axis(s); N.face(0,prev[i],prev[i1],cur[i1],cur[i],[x[0]*sg,x[1],0]); } prev=cur; }); }
    fbLight(N); N.v=N.v.map((p,i)=>settle(fold1(p,p[0]<0?-1:1,N.w[i]),e+.03)); fbRelight(N);
    fbPiece(F,N,0,i=>N.w[i]>.985 ? (N.v[i][1]>24.8 ? (N.v[i][0]<0?3:4) : (N.v[i][0]<0?8:9)) : .4*N.w[i],o.over.slot||1,{ln:8,opt:o.over.opt}); }

  // BELOW THE WAIST: hips, seat and both legs, to a hem (or, bare, to the ankle).
  //   o: f a woman; T the hips' table, L the leg's as a function (height -> [half width, half depth, out, forward]); top, hem; slot, ln;
  //   brief: no legs, but an edge cut high at the hip (its height at the side)
  const fbLowForm=(F,o)=>{ const lx=o.f?1.88:2.03, T=fbTab(F,o.T), dT0=fbTrunk(T);
    const lg=(x,y,z)=>{ const q=o.L(Math.min(y,18.4)), dx=x-lx-q[2], dz=z-q[3]; if(y>18.4){ const zz=dz*q[0]/q[1]; return Math.sqrt(dx*dx+zz*zz+(y-18.4)*(y-18.4))-q[0]; } return fbEll(dx,dz,q[0],q[1]); };
    const sd=(x,y,z)=>{ x=Math.abs(x); let v=lg(x,y,z); const kc=1.1*fbSm(15.6,17.4,y); if(kc>.02 && x<2) v=fbMin(v,lg(-x,y,z),kc+.01); if(y>15.6) v=fbMin(v,dT0(x,y,z),.25+.9*fbSm(15.6,18,y)); return v; };
    return {sd,T}; };
  function fbLow(F,o){ const f=o.f, lx=f?1.88:2.03, {sd,T}=o.form||fbLowForm(F,o), t=[0,0,0], hem=o.hem, G0=o.gap==null?.025:o.gap;
    const m=F.fine?7:F.lo?2:4, n=4*m, q=F.fine?3:1, L=2*m+q+1, top=o.top, N=fbNet(), brief=o.brief, Jp=F.fine?(brief?6:9):F.lo?2:brief?3:4;
    const cr=(a)=>{ const p=fbCast(sd,[0,18.9,-.25],[0,18.9-2.0*Math.cos(a),-.25+2.0*Math.sin(a)]); return [0,p[1],p[2]]; }, Cf=cr(.82), Cb=cr(-.9);
    const G=[], S=[]; for(let k=0;k<=2*m;k++){ const a=k/n*2*Math.PI, s=Math.sin(a), base=k<=m ? Cf[1] : Cb[1], side=brief||17.75; S.push(k===0 ? Cf : k===2*m ? Cb : null); const ys=fbMix(base,side,Math.pow(s,brief?1.1:.8)); if(!S[k]) S[k]=ys; }
    const at=(k,y)=>{ const a=k/n*2*Math.PI, sn=Math.sin(a), cs=Math.cos(a), g=o.L(Math.min(y,18.4)); T(y,t); const kl=1-fbSm(18.4,20.5,y), X=fbMix(t[0],Math.max(t[0],lx+g[2]+g[0]),kl), Z=cs>0 ? fbMix(t[1],Math.max(t[1],g[1]+g[3]),kl) : fbMix(t[2],Math.max(t[2],g[1]-g[3]),kl); const p=fbCast(sd,[X*sn*.3,y,0],[X*sn,y,Z*cs]); if(k===0||k===2*m) p[0]=0; return p; };
    for(let j=0;j<=Jp;j++){ G.push([]); const v=Math.pow(j/Jp,.92); for(let k=0;k<=2*m;k++){ const s=S[k]; G[j].push(j===Jp && Array.isArray(s) ? s : at(k,fbMix(top,Array.isArray(s)?s[1]:s,v))); } }
    const ids=G.map((r,j)=>Array.from({length:n},(_,k)=>{ const h=k<=2*m?k:n-k, p=r[h]; return N.add([k<=2*m?p[0]:-p[0],p[1],p[2]]); }));
    for(let j=0;j<Jp;j++) for(let k=0;k<n;k++){ const a=ids[j][k]; N.face(0,a,ids[j][(k+1)%n],ids[j+1][(k+1)%n],ids[j+1][k],[N.v[a][0]*.3,N.v[a][1],0]); }
    // the waist, turned in
    { const cur=[]; for(let k=0;k<n;k++){ const p=N.v[ids[0][k]]; cur.push(N.add([p[0]*.93,p[1]-.12,p[2]*.93])); } for(let k=0;k<n;k++) N.face(2,ids[0][k],ids[0][(k+1)%n],cur[(k+1)%n],cur[k],[0,top-1.5,0]); }
    // between the legs, from behind to the front; then each leg's own rings
    const C=[]; for(let i=1;i<=q;i++) C.push(cr(fbMix(-.9,.82,i/(q+1)))); const cid=C.map(p=>N.add(p));
    const ys=brief ? [] : (F.fine ? [16.2,15.3,14.2,13.2,12.4,11.8,11.3,10.8,10.3,9.8,9.2,8.4,7.4,6.3,5.2,4.2,3.2,2.3] : F.lo ? [15.4,12,10.2,7.6,4] : [15.8,14,12.1,10.9,9.8,7.8,5.4,3.2]).filter(y=>y>hem+.35).concat([hem]);
    for(const sg of [1,-1]){ let prev=[]; for(let i=0;i<L;i++) prev.push(i<=2*m ? ids[Jp][sg>0 ? i : (n-i)%n] : cid[i-2*m-1]);
      const p0=prev.map(i=>N.v[i]), my=p0.reduce((a,p)=>a+p[1],0)/L; let last=-9; const ps0=p0.map((p,i)=>{ let a=Math.atan2(Math.abs(p[0])-lx,p[2]); while(a<last-.02) a+=2*Math.PI; last=a; return a; });
      ys.concat(brief ? [] : [hem+.14]).forEach((y,j)=>{ const inn=!brief && j===ys.length, tl=Math.max(0,1-(j+1)/3), u=fbSm(0,1,(j+1)/3), cur=[]; for(let i=0;i<L;i++){ const a=fbMix(ps0[i],Math.PI/2+(i-m)*2*Math.PI/L,u), yy=y+(p0[i][1]-my)*tl*.7, g=o.L(yy), e=inn ? -.2 : 0; let P=[lx+g[2]+(g[0]+e)*Math.sin(a),yy,g[3]+(g[1]+e)*Math.cos(a)]; if(yy>14.6 && !inn) P=fbCast(sd,[lx+g[2],yy,g[3]],P); P[0]=Math.max(P[0],G0); cur.push(N.add([P[0]*sg,P[1],P[2]])); }
        for(let i=0;i<L;i++) N.face(inn?2:0,prev[i],prev[(i+1)%L],cur[(i+1)%L],cur[i],[lx*sg,y+(inn?.8:0),0]); prev=cur; });
      if(brief){ const cur=prev.map(i=>{ const p=N.v[i]; return N.add([sg*lx+(p[0]-sg*lx)*.9,p[1]+.1,p[2]*.93]); }); for(let i=0;i<L;i++) N.face(2,prev[i],prev[(i+1)%L],cur[(i+1)%L],cur[i],[lx*sg,p0[i][1]+1.2,0]); } }
    fbLight(N); const part=i=>{ const p=N.v[i]; return p[1]>10.5 ? (p[0]<0?1:2) : (p[0]<0?6:7); };
    fbPiece(F,N,0,part,o.slot,{ln:o.ln,opt:0}); fbPiece(F,N,2,part,o.slot,{ln:o.ln,opt:0}); }
