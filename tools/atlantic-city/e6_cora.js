  // ---------- EVERYBODY FROM CORA ----------
  // The steward, 27 December 2026: "use Cora as a base and modify her to get the other characters." So the near figure is her own
  // surface, the same points joined the same way (1,491, and 65 more where her fingers bend: fit-cora-fingers.mjs), moved to make another body. Cora began as MakeHuman's free body (CC0), so its
  // library of shapes says how each point of her goes in a man, in an older person, in a heavier one (HISTORY.md: how it was measured).
  // The bodies are in e6_base.js, standing as this crowd stands at rest (feet 0, knee 10.5, hip 19, shoulder 31.5, eyes 37.46), so
  // everything that moves people (PPL_VTX) moves these. Clothes are cut from the same surface: the skin is divided along a hem or a
  // neckline, and what is cloth is set off from it. Nothing is hidden under them, so a dressed figure costs no more than a bare one.
  const CB={ on:true, c:{} };
  function cbBody(id){ if(CB.c[id]) return CB.c[id]; const raw=s=>{ const b=atob(s), a=new Uint8Array(b.length); for(let i=0;i<a.length;i++) a[i]=b.charCodeAt(i); return a; }, n=CB_PACK.n, D=CB.d||(CB.d={ I:new Uint16Array(raw(CB_PACK.t).buffer), W:Float32Array.from(raw(CB_PACK.w),v=>v/255), H:raw(CB_PACK.h), L:raw(CB_PACK.l) });
    const P=Float32Array.from(new Int16Array(raw(CB_PACK.B[id]).buffer),v=>v/500), f=id.charAt(0)==='f', px=f?FB_PX_F:FB_PX_M;
    // its light is worked out with the arms held out, where no skin lies on other skin, and is folded down with them
    const Q=P.slice(), turn=(A,i,a,ox,oy)=>{ const x=A[i*3]-ox, y=A[i*3+1]-oy, C=Math.cos(a), S=Math.sin(a); A[i*3]=x*C-y*S+ox; A[i*3+1]=x*S+y*C+oy; };
    for(let i=0;i<n;i++) if(D.W[i]>0){ const s=P[i*3]<0?-1:1; turn(Q,i,FB_TH*D.W[i]*s,px*s,FB_PY); }
    const N=new Float32Array(n*3), I=D.I; for(let t=0;t<I.length;t+=3){ const a=I[t]*3,b=I[t+1]*3,c=I[t+2]*3, u=[0,1,2].map(k=>Q[b+k]-Q[a+k]), v=[0,1,2].map(k=>Q[c+k]-Q[a+k]), m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]; for(const q of [a,b,c]) for(let k=0;k<3;k++) N[q+k]+=m[k]; }
    for(let i=0;i<n;i++){ const l=Math.hypot(N[i*3],N[i*3+1],N[i*3+2])||1; for(let k=0;k<3;k++) N[i*3+k]/=l; if(D.W[i]>0) turn(N,i,-FB_TH*D.W[i]*(P[i*3]<0?-1:1),0,0); }
    return CB.c[id]={ P:Array.from({length:n},(_,i)=>[P[i*3],P[i*3+1],P[i*3+2]]), N:Array.from({length:n},(_,i)=>[N[i*3],N[i*3+1],N[i*3+2]]), W:D.W, H:D.H, L:D.L, I, f }; }
  // a piece of skin: its points, each { p, n, w how far it goes with the arm, h 1 the head 2 the neck, l 26 a finger 27 the thumb }, and its faces
  const cbSkin=(B)=>{ const V=B.P.map((p,i)=>({p:p.slice(),n:B.N[i].slice(),w:B.W[i],h:B.H[i],l:B.L[i]})), T=[]; for(let t=0;t<B.I.length;t+=3) T.push([V[B.I[t]],V[B.I[t+1]],V[B.I[t+2]]]); return cbCut(T,(p,q)=>q.w>.98 ? p[1]-24.85 : 1).flat(); };   // (and a ring of points more where an elbow turns: hers has none just there, and a bent arm came to a spike)
  // cut along f=0, through the faces it crosses: [where f is above it, where it is below]. A point is not split off by a hair's breadth: it is moved onto the line
  const cbCut=(T,f)=>{ const at=new Map(), v=q=>{ let r=at.get(q); if(r===undefined) at.set(q,r=f(q.p,q)); return r; }, E=new Map(), id=new Map(), no=q=>{ let i=id.get(q); if(i===undefined) id.set(q,i=id.size); return i; }, A=[], B=[];
    const mid=(a,b)=>{ const i=no(a), j=no(b), k=i<j ? i*65536+j : j*65536+i; let m=E.get(k); if(m) return m; const t=v(a)/(v(a)-v(b)), mx=(x,y)=>x.map((q,c)=>q+(y[c]-q)*t), n=mx(a.n,b.n), l=Math.hypot(...n)||1; m={p:mx(a.p,b.p),n:n.map(q=>q/l),w:a.w+(b.w-a.w)*t,h:t<.5?a.h:b.h,l:t<.5?a.l:b.l,e:1}; E.set(k,m); return m; };
    for(const t of T){ const s=t.map(q=>v(q)>=0); const n=s.filter(Boolean).length; if(n===3){ A.push(t); continue; } if(!n){ B.push(t); continue; } const k=n===1 ? s.indexOf(true) : s.indexOf(false), a=t[k], b=t[(k+1)%3], c=t[(k+2)%3], p=mid(a,b), q=mid(a,c), one=n===1?A:B, two=n===1?B:A; one.push([a,p,q]); two.push([p,b,c],[p,c,q]); }
    return [A,B]; };
  // each piece with points of its own, moved by g (a point -> where it goes); its edges can be found after
  const cbOwn=(T,g)=>{ const m=new Map(), o=q=>{ let r=m.get(q); if(!r){ r=Object.assign({},q,{p:q.p.slice(),n:q.n.slice()}); m.set(q,r); if(g) g(r); } return r; }; return T.map(t=>t.map(o)); };
  const cbLight=T=>{ const S=new Map(); for(const [a,b,c] of T){ const u=a.p.map((q,k)=>b.p[k]-q), v=a.p.map((q,k)=>c.p[k]-q), m=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]; for(const q of [a,b,c]){ let s=S.get(q); if(!s) S.set(q,s=[0,0,0]); for(let k=0;k<3;k++) s[k]+=m[k]; } } for(const [q,s] of S){ const l=Math.hypot(...s)||1; q.n=s.map(v=>v/l); } return T; };
  const cbRim=T=>{ const E=new Map(), id=new Map(), no=q=>{ let i=id.get(q); if(i===undefined) id.set(q,i=id.size); return i; }; for(const t of T) for(let k=0;k<3;k++){ const a=no(t[k]), b=no(t[(k+1)%3]), e=a<b ? a*65536+b : b*65536+a; if(E.has(e)) E.set(e,null); else E.set(e,[t[k],t[(k+1)%3]]); } return [...E.values()].filter(Boolean); };
  // a hem has a thickness and is closed inside: from its edge in to g(p), with points of its own, lit from below
  const cbHem=(T,on,g)=>{ const m=new Map(), out=[], own=(q,k)=>{ const e=m.get(q)||m.set(q,[]).get(q); return e[k]||(e[k]=Object.assign({},q,{p:k ? g(q.p) : q.p.slice(),n:[0,q.n[1]>.3?.6:-1,0]})); }; for(const [a,b] of cbRim(T)) if(on(a.p,a)&&on(b.p,b)) out.push([own(b,0),own(a,0),own(a,1)],[own(b,0),own(a,1),own(b,1)]); return out; };
  // handed to the builder: one mesh to a colour and a kind of drawing. Which limb a point belongs to is read from where it is
  function cbPut(F,T,slot,o={}){ if(!T.length) return; const at=new Map(), v=[], n=[], ps=[], po=[], ix=[]; for(const t of T) for(const q of t){ let i=at.get(q); if(i===undefined){ at.set(q,i=ps.length); const [x,y]=q.p; v.push(...q.p); n.push(...q.n);
        const part=o.part!=null ? o.part : q.h===1 ? 5 : q.w>.985 ? (y>24.8 ? (x<0?3:4) : (x<0?8:9)) : q.w>.004 || y>21.4 ? 0 : y>10.5 ? (x<0?1:2) : (x<0?6:7); ps.push(part===0 ? .4*q.w : part+(o.ln>25.5&&o.ln<27.5&&q.l!==o.ln&&part>7&&part<10 ? .4 : 0));   // (.4 on a hand: this point is the palm's, where a finger grows from it, and moves as the palm does)
         po.push(o.tag ? o.tag : part===5 ? 18 : part===0&&y>14 || part===3||part===4||part===8||part===9 ? F.armTag : 0); } ix.push(i); }
    F.mesh(v,n,ix,ps,slot,Object.assign({ln:0,kp:1,g1:1},o,{po})); }
  const cbId=(f,o={})=>o.kid ? 'k' : (f?'f':'m')+(o.heavy&&f?'h':o.old?'o':'');
  // Somebody dressed: the same words nfDress has (e3_figure.js). Every outfit of every year is cut from her surface now ("Yes, give
  // everyone the Cora-based figure", the steward, 27 December 2026)
  const cbCan=c=>CB.on && typeof CB_PACK!=='undefined' && (c.top==='bare'||!!NF_CUTS[c.top]);
  function cbDress(F,f,c){ if(!(c.top==='bare'||c.top==='bodice')) return cbWear(F,f,c); const B=cbBody(cbId(f,c)), lx=f?1.88:2.03, S=fbSm, up=c.shoe==='sandal'?.2:0; let T=cbSkin(B); F.cb=B;
    const each=(T,g)=>{ const s=new Set(); for(const t of T) for(const q of t) if(!s.has(q)){ s.add(q); g(q); } }; if(up) each(T,q=>{ q.p[1]+=up*(1-S(1.6,4.6,q.p[1])); });
    // the head goes to cbFace; the neck is skin whatever is worn
    const head=T.filter(t=>t.every(q=>q.h===1)), rest=T.filter(t=>!t.every(q=>q.h===1)), neck=rest.filter(t=>t.some(q=>q.h>0)), body=rest.filter(t=>!t.some(q=>q.h>0)); F.cbHead=head; cbPut(F,cbOwn(neck),0,{ln:20});
    const isArm=t=>(t[0].w+t[1].w+t[2].w)/3>.86, isFin=(t,k)=>t.some(q=>q.l===k), arms=body.filter(isArm), low=body.filter(t=>!isArm(t)), th=arms.filter(t=>isFin(t,27)), fg=arms.filter(t=>!isFin(t,27)&&isFin(t,26)), bare=arms.filter(t=>!isFin(t,27)&&!isFin(t,26));
    cbPut(F,cbOwn(bare),0); cbPut(F,cbOwn(fg),0,{ln:26}); cbPut(F,cbOwn(th),0,{ln:27});
    const wst=c.brief||c.leg ? c.waist : c.hem, [,legs]=cbCut(low,p=>p[1]-wst), [trunk]=cbCut(low,p=>p[1]-wst+(c.leg?.6:0));   // (the skin goes on a little way inside the waistband, for when they bend)
    cbPut(F,cbOwn(trunk),c.slot==null?1:c.slot,{ln:c.ln});
    if(c.brief){ // the bottom of a bathing suit: the skin itself, in another colour, a hair fuller. It cannot crumple into it or stand off it
      // It closes in one piece where the legs part, and the leg line rises from there: nearly straight in front, fuller behind (his picture of how Cora's should sit, 27 December; hers is fit-cora-suit.py)
      let web=99; for(const t of legs) for(let k=0;k<3;k++){ const a=t[k].p, b=t[(k+1)%3].p; if(a[0]<-.02&&b[0]>.02||a[0]>.02&&b[0]<-.02) web=Math.min(web,a[1]+(b[1]-a[1])*a[0]/(a[0]-b[0])); } if(web>19) web=17.4;
      const lo=web-.12, edge=p=>{ const u=Math.max(0,Math.min(1,(Math.abs(p[0])-.4)/(f?4.2:3.8))), b=S(.5,-.8,p[2]); return lo+(c.brief-lo)*((1-b)*Math.pow(u,.92)+b*Math.pow(u,1.5)); }, [suit,skin]=cbCut(legs,p=>p[1]-edge(p)); cbPut(F,cbOwn(skin),0);
      cbPut(F,cbOwn(suit,q=>{ if(q.e) return; const e=.06*S(0,.5,q.p[1]-edge(q.p))*S(0,.4,c.waist-q.p[1]); q.p=q.p.map((v,k)=>v+q.n[k]*e); }),2); }
    else if(c.leg){ // short trousers: set off the leg, more toward the hem, and closed inside it
      const L=c.leg, lo=c.loose==null?.5:c.loose, ax=(p)=>{ const s=p[0]<0?-1:1; return [lx*s*(1-S(17.6,20.5,p[1])),p[1],-.2]; }, [cloth]=cbCut(legs,p=>p[1]-L), [,skin]=cbCut(legs,p=>p[1]-L-1.3); cbPut(F,cbOwn(skin),0);
      const C=cbOwn(cloth,q=>{ const p=q.p, s=p[0]<0?-1:1, a=ax(p), u=Math.max(0,Math.min(1,(18.4-p[1])/(18.4-L))), e=.13+(.06+.5*lo)*u; let x=p[0]-a[0], z=p[2]-a[2]; const l=Math.hypot(x,z)||1; p[0]+=x/l*e*(x*s<0?.55:1); p[2]+=z/l*e*1.1; if(p[1]<17.2) p[0]=s*Math.max(.03,p[0]*s); }); cbLight(C);
      cbPut(F,C,2,{ln:9,g1:0,kp:0}); cbPut(F,cbHem(C,p=>p[1]<L+.05,p=>{ const a=ax(p); return [a[0]+(p[0]-a[0])*.86,p[1]+.5,a[2]+(p[2]-a[2])*.86]; }),2,{ln:9,g1:0,kp:0});
      cbPut(F,cbHem(C,p=>p[1]>c.waist-.05,p=>[p[0]*.95,p[1]+.02,p[2]*.95]),2,{ln:9,g1:0,kp:0}); }
    else { const [,leg]=cbCut(legs,p=>p[1]-18.6); cbPut(F,cbOwn(leg,q=>{ const p=q.p, u=S(11.2,13.6,p[1]), x=lx*(p[0]<0?-1:1); p[0]=x+(p[0]-x)*(1-.16*u); p[2]=-.1+(p[2]+.1)*(1-.16*u); }),0); }   // (under a skirt; a little slimmer above the knee, where nobody sees it, or the thighs of one who sits come through the cloth)
    cbFeet(F,f,c,legs);
    return cbFront(trunk); }
  // (what is laid on a chest: how far forward the cloth is at a place, and a point brought to it to stand e off it)
  function cbFront(faces){ const A=faces.filter(t=>t.every(q=>q.w<.7)), front=(x,y)=>{ let z=-9; for(const t of A){ const a=t[0].p, b=t[1].p, d=t[2].p, D=(b[1]-d[1])*(a[0]-d[0])+(d[0]-b[0])*(a[1]-d[1]); if(Math.abs(D)<1e-9) continue; const u=((b[1]-d[1])*(x-d[0])+(d[0]-b[0])*(y-d[1]))/D, v=((d[1]-a[1])*(x-d[0])+(a[0]-d[0])*(y-d[1]))/D; if(u>=0&&v>=0&&u+v<=1) z=Math.max(z,u*a[2]+v*b[2]+(1-u-v)*d[2]); } return z>-9 ? z : 2.4; };
    front.on=(p,e)=>{ let best=1e9, r=p; for(const [A0,B0,C0] of A){ const a=A0.p, ab=B0.p.map((q,k)=>q-a[k]), ac=C0.p.map((q,k)=>q-a[k]), ap=p.map((q,k)=>q-a[k]), dot=(x,y)=>x[0]*y[0]+x[1]*y[1]+x[2]*y[2];
        const aa=dot(ab,ab), bb=dot(ac,ac), c=dot(ab,ac), d1=dot(ap,ab), d2=dot(ap,ac), D=aa*bb-c*c||1e-9; let v=(d1*bb-d2*c)/D, w=(d2*aa-d1*c)/D;   // (the nearest place on a face; past an edge, the nearest on that edge)
        if(v<0||w<0||v+w>1){ const E=[[Math.max(0,Math.min(1,d1/aa)),0],[0,Math.max(0,Math.min(1,d2/bb))]], t=Math.max(0,Math.min(1,(aa-c-d1+d2)/(aa+bb-2*c||1e-9))); E.push([1-t,t]); let m=1e9; for(const [x,y] of E){ const q=ap.map((h,k)=>h-ab[k]*x-ac[k]*y), l=dot(q,q); if(l<m){ m=l; v=x; w=y; } } }
        const q=a.map((h,k)=>h+ab[k]*v+ac[k]*w), l=(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2; if(l<best){ best=l; const n=A0.n.map((h,k)=>h*(1-v-w)+B0.n[k]*v+C0.n[k]*w), m=Math.hypot(...n)||1; r=q.map((h,k)=>h+n[k]/m*(e||0)); } } return r; };
    return front; }
  // Shoes (nfLeg) or a sandal: its sole, and two straps cut from the skin they lie on, so that they neither sink in nor stand off
  function cbFeet(F,f,c,legs){ if(c.shoe==null && !c.shoes) return; F.cbShoe=c.shoe==='sandal' ? 1 : 2; for(const s of [-1,1]) nfLeg(F,f,s,c); if(c.shoe!=='sandal') return;
    const k=f?.96:1.1, foot=legs.filter(t=>t.every(q=>q.p[1]<4.4)), band=(u,a,b,on)=>{ const [x]=cbCut(foot,p=>u(p)-a), [,y]=cbCut(x,p=>u(p)-b), B=cbOwn(y.filter(on),q=>{ q.p=q.p.map((v,i)=>v+q.n[i]*.09); }); cbPut(F,B,12,{g1:0}); };
    band(p=>p[2]+.25*Math.abs(p[0]-(p[0]<0?-1:1)*(f?1.95:2.1)),1.6*k,2.35*k,t=>t.some(q=>q.n[1]>-.5)); band(p=>p[1]+.16*p[2],2.75,3.2,()=>true); }
  // light worked out with the arms held out, as the skin's was, and folded down with them
  const cbLit=T=>{ const s=new Set(); for(const t of T) for(const q of t) s.add(q); const turn=(v,a,ox,oy)=>{ const x=v[0]-ox, y=v[1]-oy, C=Math.cos(a), S=Math.sin(a); v[0]=x*C-y*S+ox; v[1]=x*S+y*C+oy; }; for(const q of s) if(q.w>0){ q.sd=q.p[0]<0?-1:1; q.q=q.p; q.p=q.p.slice(); turn(q.p,FB_TH*q.w*q.sd,FB_PX_F*q.sd,FB_PY); } cbLight(T); for(const q of s) if(q.w>0){ q.p=q.q; turn(q.n,-FB_TH*q.w*q.sd,0,0); } return T; };
  const cbAll=T=>{ const s=new Set(); for(const t of T) for(const q of t) s.add(q); return s; };
  // cloth does not go into a crease: each point drawn toward the middle of its neighbours, by w(point), so many times
  const cbEase=(T,w,times)=>{ const N=new Map(), R=new Set(); for(const q of cbAll(T)) N.set(q,new Set()); for(const t of T) for(let k=0;k<3;k++){ N.get(t[k]).add(t[(k+1)%3]); N.get(t[k]).add(t[(k+2)%3]); } for(const [a,b] of cbRim(T)){ R.add(a); R.add(b); }
    const L=[...N].map(([q,n])=>[q,[...n],R.has(q)?0:w(q)]).filter(l=>l[2]>0); for(let i=0;i<times;i++){ const P=L.map(([q,n,g])=>q.p.map((v,k)=>v+(n.reduce((a,o)=>a+o.p[k],0)/n.length-v)*g)); L.forEach((l,j)=>{ l[0].p=P[j]; }); } };
  // CLOTHES. The skin is divided along the hems, and what is cloth is set out from it: by so much for its kind (NF_CUTS), and at least to
  // the cut of its cloth, the same tables the plainer figures of the crowd are made to (fbOver, nfLegOf), so nobody changes shape on coming near
  function cbWear(F,f,c){ const B=cbBody(cbId(f,c)), lx=f?1.88:2.03, px=f?FB_PX_F:FB_PX_M, S=fbSm, U=NF_CUTS[c.top], gr=c.grow||0, sl=c.arm, long=c.leg==='long', up=c.shoe==='sandal'?.2:0, shod=(c.shoe!=null&&c.shoe!=='sandal')||!!c.shoes, T=cbSkin(B), side=q=>q.p[0]<0?-1:1; F.cb=B; let q3=[0,0,0], q4=[0,0,0,0];
    if(up){ const s=new Set(); for(const t of T) for(const q of t) if(!s.has(q)){ s.add(q); q.p[1]+=up*(1-S(1.6,4.6,q.p[1])); } }
    const YN=33.9, isH=t=>t.every(q=>q.h===1); F.cbHead=T.filter(isH); const all=T.filter(t=>!isH(t)), [nk,body]=cbCut(all,(p,q)=>q.w>.02 ? -1 : p[1]-YN); cbPut(F,cbOwn(cbCut(all,(p,q)=>q.w>.02 ? -1 : p[1]-YN+.9)[0]),0,{ln:20});
    const sh=sl==='long' ? 19 : sl||99, hem=c.hem, hc=Math.max(hem,18), W=.8;                          // (sh: the height of a sleeve's hem; hc: where the skin is cut for the hem, which must be above where the legs part)
    // what is bare of the arms, and the hands (or what is on them)
    const [,bareA]=cbCut(body,(p,q)=>Math.max(sl ? p[1]-sh-1 : -9,(W-q.w)*6)), fin=(t,k)=>t.some(q=>q.l===k), th=bareA.filter(t=>fin(t,27)), fg=bareA.filter(t=>!fin(t,27)&&fin(t,26)), arm=bareA.filter(t=>!fin(t,27)&&!fin(t,26));
    if(c.hand) for(const s of [-1,1]){ const on=t=>side(t[0])===s, h=c.hand[s<0?0:1]; cbPut(F,cbOwn(arm.filter(on)),h,{ln:0}); cbPut(F,cbOwn(fg.filter(on)),h,{ln:26}); cbPut(F,cbOwn(th.filter(on)),h,{ln:27}); }
    else { cbPut(F,cbOwn(arm),0); cbPut(F,cbOwn(fg),0,{ln:26}); cbPut(F,cbOwn(th),0,{ln:27}); }
    // THE TOP
    const cl=c.cl!=null?c.cl:U.cl, bu=f ? .3+.7*Math.min(1,c.bust||0) : 1, fl=r=>{ if(!f || r[0]<25.6 || r[0]>32.4) return r; const u=(r[0]-25.6)/6.8, q=r.slice(), b0=FB_T_F0(r[0]); q[2]=Math.min(r[2],fbMix(fbMix(2.74,2.2,u)+(r[2]>b0 ? r[2]-b0 : 0),r[2],bu)); return q; };
    const dT=fbTrunk(fbTab(F,fbOver(F,f?FB_T_F:FB_T_M,y=>U.e*(1-S(32.6,34,y))+gr,U.c).map(fl)),f,cl,bu), AT=fbTab(F,fbArmOver(f?FB_A_F:FB_A_M,U.s));
    const low=!c.leg ? null : (()=>{ const L=nfLegOf(F,f,c), o=[0,0,0,0], lo=c.loose==null?.5:c.loose, e=long ? (c.bags?.26:.08+.16*Math.min(1,lo)) : .13+.08*Math.min(1,lo); return fbLowForm(F,{f,cl:long ? .12+.75*Math.max(0,1-lo/.3) : .5-.3*Math.min(1,lo),T:fbOver(F,f?FB_T_F:FB_T_M,e),L:y=>L(y,o)}); })();
    const out=(p,ax,q,g)=>{ const u=Math.hypot(q[0]-ax[0],q[2]-ax[2]), v=Math.hypot(p[0]-ax[0],p[2]-ax[2]); if(u<=v||g<=0) return; for(const k of [0,2]) p[k]+=(q[k]-p[k])*g; };   // (as far out as q, if it is not already)
    const drop=(y,a,b,t)=>y>=t ? y : b+(y-a)*(t-b)/(t-a);                                               // (a hem let down from where the skin was cut, a, to where it hangs, b; from t up nothing is changed)
    const bend=sl==='long' ? [23.7,26].reduce((B,y)=>cbCut(B,(p,q)=>q.w>.98 ? p[1]-y : 1).flat(),body) : body;   // (two rings more, for a sleeve stands out from the arm and turns wider at the elbow)
    const [G0]=cbCut(bend,(p,q)=>Math.min(Math.max(p[1]-sh,(W-q.w)*6),Math.max(p[1]-hc,(q.w-.3)*6)));
    const G=cbOwn(G0,q=>{ const p=q.p, w=q.w, s=side(q), y0=p[1], e=(sl ? U.e*(1-w)+U.s(Math.max(0,FB_PY-y0))*w : U.e*(1-S(.2,.75,w)))*(1-S(32.4,33.9,y0))-(sl==='long' ? .09 : 0)*S(33.3,33.6,y0)*(1-w)+gr*(1-w)+(c.flare||0)*(1-S(20.4,22.8,y0))*(1-w), o=p.slice(); for(let k=0;k<3;k++) p[k]+=q.n[k]*e*(k===1&&w<.3 ? S(17.8,20.5,y0) : 1);   // (a hem hangs level; and at the neck a coat's cloth goes in under the skin, its collar being laid over it, for where the two lay in one place its edge came and went)
      if(w<.6){ if(hem<hc) p[1]=drop(p[1],hc,hem,20.5); const g=(1-S(.1,.55,w))*(1-S(29.4,31,y0)); if(g>0){ const h=Math.max(p[1],18.4), a=[0,h,-.3], t=fbCast(dT,a,[p[0],h,p[2]]);   // (below 18.4 the body itself is drawing in to where the legs part; a coat hangs on from there as it is)
         if(f && bu<.75 && y0>25.6 && p[2]>0 && t[2]<p[2]){ const m=(1-bu)*1.1*g; p[2]+=(t[2]-p[2])*Math.min(1,m); } out(p,a,t,g); } }
      if(sl && w>.6){ const g=S(.6,.95,w)*(1-S(28.4,30,y0)); if(g>0){ AT(Math.min(12.6,Math.max(0,FB_PY-p[1])),q4); const a=[s*(px+q4[2]),p[1],q4[3]], dx=p[0]-a[0], dz=p[2]-a[2], l=Math.hypot(dx,dz)||1, r=.98/Math.hypot(dx/l/q4[0],dz/l/q4[1]); out(p,a,[a[0]+dx/l*r,p[1],a[2]+dz/l*r],g); } }
      if(c.amp && w<.3 && p[1]<(c.from||26)){ const Y=c.from||26, a=Math.atan2(p[0],p[2]), A=7*(a+.25*Math.sin(2*a+1))+.6*Math.sin(p[1]*.22+.4), g=c.amp*Math.pow((Y-p[1])/(Y-hem),1.5)*Math.cos(A); p[0]*=1+g; p[2]*=1+g; }
      if(low && w<.3 && p[1]<22.8){ const g=Math.max(0,(long&&(c.loose==null?.5:c.loose)<.2 ? .07 : .12)+.12-e)*(1-S(21.4,22.8,p[1])); p[0]+=q.n[0]*g; p[2]+=q.n[2]*g; for(let i=0;i<3;i++){ const d=low.sd(p[0],p[1],p[2]); if(d>=.16) break; const l=Math.hypot(p[0],p[2])||1; p[0]+=p[0]/l*(.16-d)*1.08; p[2]+=p[2]/l*(.16-d)*1.08; } } }); if(c.pad) for(const q of cbAll(G)){ const p=q.p, u=Math.abs(p[0]), g=c.pad*S(29.4,31.4,p[1])*(1-S(33.1,33.9,p[1]))*S(1.9,3.5,u); if(g>0){ p[0]+=side(q)*.3*g; p[1]+=.46*g*(1-S(4.6,5.6,u)); } }   // (a jacket with its shoulders built out: 1987)
    if(sl==='long') cbEase(G,q=>q.w>.98 ? .5*S(21.6,23.2,q.p[1])*(1-S(26.6,28.4,q.p[1])) : 0,3); cbLit(G);
    const [slv,trk]=cbCut(G,(p,q)=>q.w-W), slot=c.slot==null?1:c.slot; cbPut(F,trk,slot,{ln:c.ln});
    if(sl){ const ss=c.sslot!=null?c.sslot:c.slot||1, o={ln:c.sln||(c.quilt?25:8)}; cbPut(F,slv,ss,o); cbPut(F,cbHem(G,(p,q)=>q.w>.7&&p[1]<sh+.05,p=>{ AT(FB_PY-p[1],q4); const a=(p[0]<0?-1:1)*(px+q4[2]); return [a+(p[0]-a)*.84,p[1]+.35,q4[3]+(p[2]-q4[3])*.84]; }),ss,o); }
    cbPut(F,cbHem(G,(p,q)=>q.w<.5&&p[1]<hem+.35,p=>[p[0]*.9,p[1]+.5,p[2]*.9]),slot,{ln:c.ln});
    // (a band of the arm in another colour: a cuff, a bracelet; and a longer sleeve that some wear)
    const band=(a,b,e,sl2,o,w0)=>{ const [x]=cbCut(body,(p,q)=>Math.min(p[1]-a,(q.w-w0)*6)), [,y]=cbCut(x,p=>p[1]-b), Q=cbOwn(y,q=>{ const g=w0<.8 ? e-(e+.12)*(1-S(w0,w0+.3,q.w)) : e; for(let k=0;k<3;k++) q.p[k]+=q.n[k]*g*(k===1?.2:1); }); cbLit(Q); const pull=p=>{ AT(FB_PY-p[1],q4); const A=(p[0]<0?-1:1)*(px+q4[2]); return [A+(p[0]-A)*.8,p[1],q4[3]+(p[2]-q4[3])*.8]; }; cbPut(F,Q,sl2,o); cbPut(F,cbHem(Q,p=>p[1]<a+.35||p[1]>b-.05&&b<40,pull),sl2,o); };
    if(c.cuff!=null){ const lo=c.sleeve==null?(f?.12:.16):c.sleeve; if(sl==='long') band(18.7,19.75,Math.max(.36+lo*.5,U.s(12)+.12),c.cuff,{ln:0},.9); else band(18.85,19.6,.12,c.cuff,{ln:0},.9); }
    if(c.over) band(c.over[0],99,U.s(4)+.12,c.over.slot||1,{ln:8,po:null,opt:c.over[1],tag:c.over[1]},.55);
    // BELOW THE WAIST
    const [,legs]=cbCut(body,(p,q)=>Math.max(p[1]-(c.waist||21.9),(q.w-.3)*6)), part=(a,b)=>cbCut(cbCut(legs,p=>p[1]-a)[0],p=>p[1]-b)[1], LT=fbTab(F,f?FB_L_F:FB_L_M);
    const intoShoe=q=>{ const p=q.p, a=lx*side(q); if(!shod||p[1]>3.6) return; p[1]=drop(p[1],2.3,1.6,3.6); LT(p[1],q4); const dx=p[0]-a, dz=p[2]-q4[3], l=Math.hypot(dx,dz)||1, r=(p[1]<2.4?.8:1)/Math.hypot(dx/l/q4[0],dz/l/q4[1]); if(l>r){ p[0]=a+dx/l*r; p[2]=q4[3]+dz/l*r; } };
    const foot=shod?2.3:-1, sockT=c.calf!=null ? 9.4 : c.sock!=null ? 4.6 : null, skinTop=long ? null : c.leg ? c.leg+1.3 : 18.6;
    if(skinTop){ const sk=part(c.slouch!=null?5.4:sockT!=null?sockT-.35:foot,skinTop); cbPut(F,cbOwn(sk,q=>{ const p=q.p; if(!c.leg){ const u=S(11.2,13.6,p[1]), x=lx*side(q); p[0]=x+(p[0]-x)*(1-.16*u); p[2]=-.1+(p[2]+.1)*(1-.16*u); } if(c.leg && p[1]>c.leg+.25){ const x=lx*side(q); p[0]=x+(p[0]-x)*.9; p[2]=-.1+(p[2]+.1)*.9; } intoShoe(q); }),c.legSlot||0,{ln:0});   // (what goes on inside the trouser is drawn in, or it comes through where a face of the cloth spans it)
      if(sockT!=null){ const K=cbOwn(part(foot,sockT),q=>{ const g=c.calf!=null?.07:.12; q.p[0]+=q.n[0]*g; q.p[2]+=q.n[2]*g; intoShoe(q); }); cbPut(F,K,c.calf!=null?c.calf:c.sock,{ln:0}); cbPut(F,cbHem(K,p=>p[1]>sockT-.05,p=>{ const a=lx*(p[0]<0?-1:1); return [a+(p[0]-a)*.9,p[1]-.1,p[2]*.9]; }),c.calf!=null?c.calf:c.sock,{ln:0}); } }
    if(c.slouch!=null){ let P=part(foot,6); if(F.fine) for(const y of [3.2,3.8,4.4,5,5.5]) P=cbCut(P,p=>p[1]-y).flat();   // (socks pushed down in rolls over the ankle: 1987)
      const K=cbOwn(P,q=>{ const p=q.p, s=side(q), y=p[1], a=Math.atan2(p[0]-lx*s,p[2]+.3), g=(F.fine ? .19+.15*Math.cos((y-3.8)*5.24)+.05*Math.sin(a*2+y*2.1+s) : .26)*S(6.1,5.7,y)*S(2.7,3.2,y)+.13; p[0]+=q.n[0]*g; p[2]+=q.n[2]*g; if(y<3) intoShoe(q); }); cbLit(K); cbPut(F,K,c.slouch,{ln:0});
      cbPut(F,cbHem(K,p=>p[1]>5.95,p=>{ const a=lx*(p[0]<0?-1:1); return [a+(p[0]-a)*.86,p[1]-.05,p[2]*.86]; }),c.slouch,{ln:0}); }
    if(low){ // trousers, long or short
      const tuck=long&&c.slouch!=null ? 5.2 : 0, hm=tuck || (long ? (c.gather?1.8:1.42) : c.leg), cut=tuck || (long ? 2.9 : c.leg),   /* (into a rolled sock) */ top=Math.min(c.waist||21.9,hem+1.5), lo=c.loose==null?.5:c.loose, e=long&&lo<.2 ? .07 : .12, QL=nfLegOf(F,f,c), ln=c.lln||(c.crease||c.bags?(f?5:4):9);
      const C=cbOwn(part(cut,top),q=>{ const p=q.p, s=side(q); p[0]+=q.n[0]*e; p[2]+=q.n[2]*e; if(long) p[1]=drop(p[1],cut,hm,6.5); });
      cbEase(C,q=>.6*S(15.2,16.4,q.p[1])*(1-S(19.4,20.6,q.p[1]))*S(.6,-.6,q.p[2]),5); for(const q of cbAll(C)){ const p=q.p, s=side(q), y=p[1];
        if(y<16){ QL(y,q4); const a=[s*(lx+q4[2]),y,q4[3]], dx=p[0]-a[0], dz=p[2]-a[2], l=Math.hypot(dx,dz)||1, r=1/Math.hypot(dx/l/q4[0],dz/l/q4[1]); out(p,a,[a[0]+dx/l*r,y,a[2]+dz/l*r],1); }
        else { const u=S(17.6,20.5,y), a=[s*lx*(1-u),y,-.3], t=fbCast(low.sd,a,p.slice()); out(p,a,t,t[0]*s<-.01 ? 0 : 1-S(.9,1.6,Math.hypot(t[0]-p[0],t[2]-p[2]))); }   // (where the legs part there is no cloth straight out from the middle of the leg: the line would run on into the other one)
        if(shod && long && lo<.2 && y<3.7){ LT(y,q4); const a=lx*s, dx=p[0]-a, dz=p[2]-q4[3], l=Math.hypot(dx,dz)||1, r=(1.02-.1*(1-S(1.5,3,y)))/Math.hypot(dx/l/q4[0],dz/l/q4[1]); if(l>r){ p[0]=a+dx/l*r; p[2]=q4[3]+dz/l*r; } }   // (close trousers go into the shoe)
        if(q.w<.01 && y<17.2) p[0]=s*Math.max(.03,p[0]*s); if(top<(c.waist||21.9)-.5){ const u=.07*S(top-1.4,top,y); p[0]*=1-u; p[2]*=1-u; } } cbLight(C);
      cbPut(F,C,2,{ln,g1:0}); cbPut(F,cbHem(C,p=>p[1]<hm+.1,p=>{ const a=lx*(p[0]<0?-1:1); return [a+(p[0]-a)*.84,p[1]+(long?.25:.5),p[2]*.84-.02]; }),2,{ln,g1:0}); }
    F.cbNk=all.filter(t=>t.some(q=>q.p[1]>32.6) && t.every(q=>q.w<.3)).concat(trk.filter(t=>t.some(q=>q.p[1]>32))); cbFeet(F,f,c,legs); return cbFront(G); }
  // how far out the neck is, or what is worn at it, all round it and at any height: what a collar goes round (nfCollar)
  function cbRound(faces){ const cz=(()=>{ let a=9,b=-9; for(const t of faces) for(const q of t) if(Math.abs(q.p[1]-34)<.5){ a=Math.min(a,q.p[2]); b=Math.max(b,q.p[2]); } return (a+b)/2; })();
    const R=(a,y)=>{ const dx=Math.sin(a), dz=Math.cos(a); let best=0; for(const t of faces){ const c=[]; for(let k=0;k<3;k++){ const p=t[k].p, q=t[(k+1)%3].p; if((p[1]-y)*(q[1]-y)<=0 && p[1]!==q[1]){ const u=(y-p[1])/(q[1]-p[1]); c.push([p[0]+(q[0]-p[0])*u, p[2]+(q[2]-p[2])*u-cz]); } }
        if(c.length<2) continue; const [p,q]=c, ex=q[0]-p[0], ez=q[1]-p[1], D=dx*ez-dz*ex; if(Math.abs(D)<1e-9) continue; const l=(p[0]*ez-p[1]*ex)/D, u=(p[0]*dz-p[1]*dx)/D; if(l>0 && u>=-1e-6 && u<=1+1e-6) best=Math.max(best,l); } return best; };
    const S=(a,y)=>Math.max(R(a-.05,y),R(a,y),R(a+.05,y)); S.z=cz; return S; }   // (three rays a hair apart: one alone could slip out where two faces meet)
  // Her head, for everyone: one skin with the neck, the features painted on it (pplFace, e2_paint.js) and lit with it, as hers are
  function cbFace(F,f,o={}){ const hair={opt:19}; cbPut(F,cbOwn(F.cbHead),0,{ln:21,part:5});
    for(const s of [-1,1]) F.sph(.31,2.14*s,37.1,-.02,5,0,{...hair,sy:1.86,w:5,h:3});
    return true; }
