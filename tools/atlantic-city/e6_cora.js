  // ---------- EVERYBODY FROM CORA ----------
  // The steward, 27 December 2026: "use Cora as a base and modify her to get the other characters." So the near figure is her own
  // surface, the same 1,491 points joined the same way, moved to make another body. Cora began as MakeHuman's free body (CC0), so its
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
  const cbSkin=(B)=>{ const V=B.P.map((p,i)=>({p:p.slice(),n:B.N[i].slice(),w:B.W[i],h:B.H[i],l:B.L[i]})), T=[]; for(let t=0;t<B.I.length;t+=3) T.push([V[B.I[t]],V[B.I[t+1]],V[B.I[t+2]]]); return T; };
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
  const cbHem=(T,on,g)=>{ const m=new Map(), out=[], own=(q,k)=>{ const e=m.get(q)||m.set(q,[]).get(q); return e[k]||(e[k]=Object.assign({},q,{p:k ? g(q.p) : q.p.slice(),n:[0,q.n[1]>.3?.6:-1,0]})); }; for(const [a,b] of cbRim(T)) if(on(a.p)&&on(b.p)) out.push([own(b,0),own(a,0),own(a,1)],[own(b,0),own(a,1),own(b,1)]); return out; };
  // handed to the builder: one mesh to a colour and a kind of drawing. Which limb a point belongs to is read from where it is
  function cbPut(F,T,slot,o={}){ if(!T.length) return; const at=new Map(), v=[], n=[], ps=[], po=[], ix=[]; for(const t of T) for(const q of t){ let i=at.get(q); if(i===undefined){ at.set(q,i=ps.length); const [x,y]=q.p; v.push(...q.p); n.push(...q.n);
        const part=o.part!=null ? o.part : q.h===1 ? 5 : q.w>.985 ? (y>24.8 ? (x<0?3:4) : (x<0?8:9)) : q.w>.004 || y>21.4 ? 0 : y>10.5 ? (x<0?1:2) : (x<0?6:7); ps.push(part===0 ? .4*q.w : part+(o.ln>25.5&&o.ln<27.5&&q.l!==o.ln&&part>7&&part<10 ? .4 : 0));   // (.4 on a hand: this point is the palm's, where a finger grows from it, and moves as the palm does)
         po.push(part===5 ? 18 : part===0&&y>14 || part===3||part===4||part===8||part===9 ? F.armTag : 0); } ix.push(i); }
    F.mesh(v,n,ix,ps,slot,Object.assign({po,ln:0,kp:1,g1:1},o)); }
  const cbId=(f,o={})=>(f?'f':'m')+(o.old?'o':'');
  // Somebody dressed: the same words nfDress has (e3_figure.js), for those whose clothes are cut from her surface so far
  const cbCan=c=>CB.on && typeof CB_PACK!=='undefined' && (c.top==='bare'||c.top==='bodice') && !c.shoes && (c.shoe==null||c.shoe==='sandal');
  function cbDress(F,f,c){ const B=cbBody(cbId(f,c)), lx=f?1.88:2.03, S=fbSm, up=c.shoe==='sandal'?.2:0; let T=cbSkin(B); F.cb=B;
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
    if(c.shoe==='sandal') F.cbShoe=1; if(c.shoe==='sandal') for(const s of [-1,1]) nfLeg(F,f,s,c);
    const front=(x,y)=>{ let z=2.4; for(const t of trunk){ const [a,b,d]=t.map(q=>q.p), D=(b[1]-d[1])*(a[0]-d[0])+(d[0]-b[0])*(a[1]-d[1]); if(Math.abs(D)<1e-9) continue; const u=((b[1]-d[1])*(x-d[0])+(d[0]-b[0])*(y-d[1]))/D, v=((d[1]-a[1])*(x-d[0])+(a[0]-d[0])*(y-d[1]))/D; if(u>=0&&v>=0&&u+v<=1) z=Math.max(z,u*a[2]+v*b[2]+(1-u-v)*d[2]); } return z; }; front.on=p=>p; return front; }
  // Her head, for everyone: one skin with the neck, the features painted on it (pplFace, e2_paint.js) and lit with it, as hers are
  function cbFace(F,f,o={}){ const hair={opt:19}; cbPut(F,cbOwn(F.cbHead),0,{ln:21,part:5});
    for(const s of [-1,1]) F.sph(.31,2.14*s,37.1,-.02,5,0,{...hair,sy:1.86,w:5,h:3});
    return true; }
