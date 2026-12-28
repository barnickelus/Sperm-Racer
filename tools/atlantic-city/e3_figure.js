  // ---------- THE FIGURE, IN ONE PIECE: trunk, arms, hands, legs, feet and long hair, for whoever is near the lens ----------
  // The people were put together from turned forms, a limb to a length, and the line round them broke wherever two of them met: at
  // the shoulder, the elbow, the knee and the wrist (the steward's screenshot of a lady on a towel, 2026-12-22, beside pictures of
  // how he would have her drawn). Here an arm is one skin from the slope of the shoulder to the knuckles, a leg one skin from the
  // hip to the ankle, a trunk one skin from the hem to the neck with the bust modelled in it; the shader bends them at the joints
  // as it bends everybody (PPL_VTX). Each hand has four fingers and a thumb with a joint in each, each foot its toes, and long hair
  // falls in locks. The figure for the middle distance (e_people.js) keeps its turned forms, cut to the same outline, so nobody
  // changes shape on coming near.
  //   A table of rows is [height, then whatever it says]; nfCurve draws each column through as a curve.
  const nfCurve=(F,rows)=>{ const R=rows.slice().sort((a,b)=>a[0]-b[0]), n=R[0].length, C=[]; for(let k=1;k<n;k++) C.push(F.curve(R.map(r=>[r[0],r[k]]))); return y=>C.map(c=>c(y)); };
  const nfRange=(a,b,n)=>Array.from({length:n},(_,i)=>a+(b-a)*i/(n-1));
  // (the hand below the wrist, for either: half its thickness, half its breadth, forward)
  const NF_PALM=[[18.5,.38,.56,.02],[18.0,.38,.72,.08],[17.5,.33,.83,.09],[17.2,.29,.84,.07],[16.95,.22,.8,.06],[16.75,.08,.6,.06]];
  // (the fingers, from the first to the little one: the knuckle's height, the tip's, how far forward, half its breadth; the same are in
  //  the shader, PPL_VTX, and the nails go by them, e2_paint.js)
  const NF_FGR=[[17.3,15.2,.71,.2],[17.38,14.9,.29,.205],[17.3,15.08,-.13,.195],[17.14,15.55,-.53,.165]];
  // s: -1 left, 1 right. The arm itself is made with the trunk (fbTop: bare to the knuckles, or its sleeve); here is what a sleeve
  // leaves bare, the cuff, and the fingers. c.arm: 'long' for a sleeve to the wrist, a height for a sleeve's hem, 0 for a bare arm
  function nfArm(F, f, s, c, tag){ const AT=fbTab(F, f?FB_A_F:FB_A_M), q4=[0,0,0,0], T1=y=>{ AT(FB_PY-y,q4); return [q4[0],q4[1],-q4[2],q4[3]]; }, x0=s*(f?FB_PX_F:FB_PX_M), MA=fbShape(f,'A'), hs=f?1:1.16, sl=c.arm, long=sl==='long', hsl=c.hand ? c.hand[s<0?0:1] : 0, n=F.fine?16:F.lo?5:8, loose=c.sleeve==null?(f?.12:.16):c.sleeve;
    const part=y=>y>24.8 ? (s<0?3:4) : (s<0?8:9), PT=nfPalmTab(F,f);
    const tube=(ys,fn,slot,o,cl)=>F.rings((j,k)=>{ const y=ys[j], [w,d,m,z]=fn(y), a=k/n*2*Math.PI, e=y<18.6 ? .78 : 1, q=v=>e<1 ? Math.sign(v)*Math.pow(Math.abs(v),e) : v, u=w*q(Math.sin(a)), v=d*q(Math.cos(a)), M=e<1 ? 1 : fbClose(MA(FB_PY-y,u*s,v),cl==null?1:cl); return [x0-s*m+u*M,y,z+v*M]; }, ys.length,n,0,slot,Object.assign({pt:part,opt:tag},o));
    if(sl){ const YS=F.fine ? [30.7,30.0,29.2,28.3,27.4,26.6,25.9,25.4,24.95,24.5,24.05,23.5,22.7,21.8,20.8,19.9,19.2,18.7] : [30.3,28.4,26.4,25.2,24.4,23.2,21.4,19.8,18.7];
      const palm=F.fine?[18.3,17.9,17.5,17.2,16.95,16.75]:[18.1,17.4,16.8], both=y=>{ if(y>18.5) return T1(y); const p=PT(y,[0,0,0]); return [p[0],p[1],0,p[2]]; };
      tube((long ? [19.6,18.9] : [sl+.7].concat(YS.filter(y=>y<sl+.3))).concat(palm), y=>{ const q=both(y); return !long && y>sl+.5 ? [q[0]-.22,q[1]-.22,q[2],q[3]] : q; }, hsl, {ln:0}); }
    if(c.cuff!=null && long) tube(F.fine?[19.75,19.6,18.9,18.72]:[19.7,18.75], y=>{ const [w,d,m,z]=T1(y), e=!F.fine ? .42 : y>19.7||y<18.8 ? .2 : .36; return [w+e+loose*.5,d+e+loose*.5,m,z]; }, c.cuff, {}, .1);
    else if(c.cuff!=null) tube([19.6,19.5,18.95,18.85], y=>{ const [w,d,m,z]=T1(y), e=y>19.55||y<18.9 ? .04 : .13; return [w+e,d+e,m,z]; }, c.cuff, {});
    // THE FINGERS. A finger is no sausage (the steward, 2026-12-23): it is three bones, each shorter than the one before, with a
    // corner at every joint, flat along the back, full in the pads between the joints and narrow to its end; its knuckles lie on
    // an arc. Each row: how far along, half its breadth, its back, its pad (of the finger's own size, NF_FGR); the joints are at .46
    // and .73, where the shader bends them (PPL_VTX: the same numbers).
    const pw=(v,e)=>Math.sign(v)*Math.pow(Math.abs(v),e), dn=F.fine?8:F.lo?3:4, sd=s<0?8:9;
    const FR=F.fine ? [[0,.9,.8,.8],[.2,.96,.86,1.04],[.38,.9,.84,.94],[.46,.98,1.0,.84],[.54,.89,.86,.9],[.64,.85,.78,.98],[.73,.88,.84,.8],[.8,.82,.72,.9],[.9,.75,.6,.88],[.97,.52,.36,.55],[1,.03,.02,.02]]
      : F.lo ? [[0,.95,.9,.9],[.46,.95,.95,.9],[.85,.8,.75,.85],[1,.02,.02,.02]] : [[0,.95,.88,.9],[.46,.97,.98,.9],[.73,.87,.82,.88],[.92,.7,.55,.75],[1,.02,.02,.02]];
    NF_FGR.forEach(([base,tip,z0,w],j)=>{ const zb=z0*hs, zt=zb-(1.5-j)*.02; w*=hs;
      F.rings((i,k)=>{ const [t,br,bk,pd]=FR[i], a=k/dn*2*Math.PI, r=w*(1-.13*t), sn=Math.sin(a); return [x0+s*(.03-.12*t*t)+s*r*(sn>0?bk:pd)*pw(sn,.8), base+(tip-base)*t, zb+(zt-zb)*t+r*br*pw(Math.cos(a),.85)]; }, FR.length,dn,sd,hsl,{opt:tag,ln:26}); });
    // the thumb: its root is flesh of the palm; it narrows, has its joint, and a broad flat pad that leans back a little
    const TC=nfCurve(F,[[0,.06,18.5,.2],[.3,.2,17.92,.66],[.52,.3,17.42,.94],[.74,.37,16.98,1.1],[1,.36,16.5,1.17]].map(r=>[r[0],r[1],r[2],r[3]]));
    const TR=F.fine ? [[0,.42,.34],[.18,.42,.36],[.36,.35,.31],[.5,.27,.245],[.62,.26,.24],[.7,.275,.255],[.8,.265,.215],[.89,.225,.165],[.96,.135,.09],[1,.01,.01]] : [[0,.4,.32],[.5,.27,.25],[.82,.25,.2],[1,.02,.02]];
    F.rings((i,k)=>{ const [t,br,th]=TR[i], [ox,y,z]=TC(t), a=k/dn*2*Math.PI, r=hs*br*pw(Math.cos(a),.85); return [x0-s*ox*hs+s*hs*th*pw(Math.sin(a),.85), y+r*.42, .1+(z-.1)*hs+r*.9]; }, TR.length,dn,sd,hsl,{opt:tag,ln:27}); }
  // the foot, from the heel to the ball: [how far forward, half its breadth, its top, its sole]
  const NF_FOOT=[[-1.4,.06,.95,.75],[-1.3,.42,1.3,.2],[-1.0,.66,1.72,.06],[-.45,.77,2.2,.05],[.2,.79,2.32,.05],[.9,.82,1.9,.05],[1.6,.92,1.45,.05],[2.3,1.02,1.08,.05],[2.9,1.03,.84,.05],[3.25,.92,.7,.05],[3.45,.6,.5,.1]];
  function nfFoot(F, lx, s, sh, slot, k, up, dry){ const zs=F.fine?[-1.4,-1.28,-.95,-.3,.4,1.1,1.8,2.5,3.1,3.45]:[-1.35,-.9,.1,1.2,2.4,3.4], n=F.fine?12:7, C=nfCurve(F, NF_FOOT);
    const sec=(z,a,g)=>{ const [w,t,b]=C(z), c=Math.cos(a), si=Math.sin(a); return [lx+s*.04*z+w*k*g*Math.sign(si)*Math.pow(Math.abs(si),.8), up+(c>0 ? b+(t-b)*.38+(t-b)*.62*g*c : b+(t-b)*.38*(1+c*(.96+.04*g))), z*k]; };
    if(dry) return sec; F.rings((j,i)=>sec(zs[j],i/n*2*Math.PI,1), zs.length,n,sh,slot,{});
    for(let i=0;i<5;i++){ const r=[.33,.215,.205,.195,.185][i]*k, x=lx+s*.12-s*[.64,.13,-.23,-.55,-.83][i]*k, tip=[4.35,4.3,4.1,3.85,3.5][i]*k, L=[1.75,2.6,2.5,2.4,2.2][i];
      F.sph(r,x,up+r*.92+.03,tip-r*L,sh,slot,{sx:1,sy:.92,sz:L,w:5,h:4,ln:26}); }
    return sec; }
  // c.leg: 'long' for cloth to the ankle, a height for a hem there, 0 for a bare leg (c.calf: the slot of a long sock; c.legSlot: of
  // stockings); loose: how freely the cloth hangs (0 leggings .. 1 joggers); gather: drawn in at the ankle; bags: the wide ones of the
  // twenties; sock: the slot of a short one; shoe: a slot, 'sandal', or nothing for bare feet; arm, cuff, quilt: the sleeves (nfArm)
  function nfLeg(F, f, s, c){ const lx=s*(f?1.88:2.03), t=f?1:1.18, th=s<0?1:2, sh=s<0?6:7, part=y=>y>10.5?th:sh, LT=fbTab(F, f?FB_L_F:FB_L_M), shod=(q=>q!=null&&q!=='sandal')(c.shoes ? c.shoes[s<0?0:1] : c.shoe), L=y=>{ const q=LT(y,[0,0,0,0]); if(shod && y<2.2){ q[0]*=.72; q[1]*=.72; } return q; }, n=F.fine?18:F.lo?5:8, long=c.leg==='long', k=f?.96:1.1, ML=fbShape(f,'L');
    const tube=(ys,fn,slot,o)=>F.rings((j,i)=>{ const y=ys[j], [w,d,m,z]=fn(y), a=i/n*2*Math.PI, u=w*Math.sin(a), v=d*Math.cos(a), M=ML(y,u*s,v); return [lx+s*m+u*M,y,z+v*M]; }, ys.length,n,0,slot,Object.assign({pt:part},o));
    const YS=F.fine ? [18.6,17.6,16.6,15.2,13.8,12.6,11.9,11.3,10.8,10.3,9.8,9.2,8.4,7.4,6.3,5.2,4.2,3.3,2.5,1.9,1.5] : [18.4,17.2,14.2,12,11,10,9,7.6,5.6,3.6,1.6];
    const shoe=c.shoes ? c.shoes[s<0?0:1] : c.shoe, bareFoot=shoe==null||shoe==='sandal', up=shoe==='sandal'?.2:0;
    if(F.cb){} else if(long){ if(c.gather) tube([2.1,1.7,1.35], ()=>[.86*t,1.02*t,0,-.05], 2, {ln:9}); if(c.loose<.2 || c.gather) tube([2.6,1.5], L, 0, {ln:0}); }
    else { const cut=c.calf!=null ? 9.4 : -1, top=c.leg ? c.leg+.9 : 0; if(!c.skin) tube((top?[top]:[]).concat(YS.filter(y=>y>cut && (!top || y<top-.5))), y=>{ const q=L(y); if(!top && !c.skin){ const g=1-.24*fbSm(13.4,16.4,y); q[0]*=g; q[1]*=g; } return top && y===top ? [q[0]-(F.fine?.08:.3),q[1]-(F.fine?.08:.3),q[2],q[3]] : q; }, c.legSlot||0, {ln:0});
      if(cut>0) tube(YS.filter(y=>y<cut+.9), y=>{ const q=L(y); return [q[0]+.05,q[1]+.05,q[2],q[3]]; }, c.calf, {}); }
    if(c.sock!=null && !F.cb) tube(F.fine?[4.7,4.5,3.4,2.4,1.5]:[4.6,1.5], y=>{ const q=L(y), e=y>4.6?.05:.12; return [q[0]+e,q[1]+e,q[2],q[3]]; }, c.sock, {});
    if(c.slouch!=null && !F.cb) tube(F.fine?[5.95,5.6,5.2,4.75,4.3,3.85,3.4,2.4,1.5]:[5.95,4.6,3.2,1.6], (y,q=(long?nfLegOf(F,f,c):L)(y,[0,0,0,0]),e=y>5.9?.12:y<3?.16:F.fine?.24+.12*Math.cos((y-3.85)*7):.3)=>[q[0]+e,q[1]+e,q[2],q[3]], c.slouch, {});   // (rolled socks, 1987; the nearest figure's are in e6_cora)
    if(bareFoot){ const sec=nfFoot(F,lx,s,sh,0,k,up,!!F.cb);
      if(shoe==='sandal'){ // a flat sandal: the sole, a strap over the toes and one round the ankle
        const zs=F.fine?[-1.62,-1.45,-.8,.5,1.8,3.0,3.9,4.4]:[-1.6,-.6,1.4,3.2,4.4], S=F.curve([[-1.62,.1],[-1.4,.62],[-.6,.9],[.6,.92],[1.8,1.08],[3,1.14],[3.8,.96],[4.3,.5],[4.4,.08]]), m=F.fine?12:6;
        F.rings((j,i)=>{ const z=zs[j], w=S(z)*k, a=i/m*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+w*Math.sign(si)*Math.pow(Math.abs(si),.45), .13+.13*Math.sign(c1)*Math.pow(Math.abs(c1),.45), z*k]; }, zs.length,m,sh,12,{});
        const nn=F.fine?12:8; if(F.cb) return; F.rings((j,i)=>{ const z=[1.75,1.82,2.3,2.38][j], q=sec(z,i/nn*2*Math.PI,j===1||j===2?1.13:1.02); return [q[0],q[1]+.03,q[2]]; },4,nn,sh,12,{});
        F.rings((j,i)=>{ const a=i/nn*2*Math.PI, y=[2.35,2.4,2.68,2.74][j], q=L(y), e=j===1||j===2?.13:.04; return [lx+(q[0]+e)*Math.sin(a), y+up*.6, q[3]+(q[1]+e)*Math.cos(a)]; },4,nn,sh,12,{}); } }
    else { // a shoe: the foot's own form, rounder at the toe, with a sole under it
      const zs=F.fine?[-1.66,-1.55,-1.25,-.7,-.1,.5,1.1,1.8,2.6,3.3,3.9,4.25,4.4]:[-1.6,-1,.2,1.6,3,4.3], C=nfCurve(F, [[-1.66,.1,1.2,.5],[-1.5,.62,1.75,.08],[-1.0,.86,2.2,.05],[-.3,.94,2.42,.05],[.5,.94,2.2,.05],[1.3,1.02,1.72,.05],[2.2,1.13,1.36,.05],[3.1,1.13,1.16,.05],[3.8,.94,.94,.06],[4.25,.5,.66,.12],[4.4,.08,.42,.3]]), n2=F.fine?16:7;
      F.rings((j,i)=>{ const z=zs[j], [w,tp,b]=C(z), a=i/n2*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+w*k*Math.sign(si)*Math.pow(Math.abs(si),.72), c1>0 ? b+(tp-b)*(.34+.66*c1) : b+(tp-b)*.34*(1-Math.pow(-c1,.4)), z*k*(f?.94:1)]; }, zs.length,n2,sh,shoe,{});
      // (white sneakers, near to: a coloured sole and collar, a stripe down the side and laces, so they part from the white sock)
      if(shoe===7 && !F.lo){ const zk=k*(f?.94:1), S=(z,e)=>{ const [w]=C(z); return w*k+e; }, zz=F.fine?[-1.74,-1.5,-1.0,-.3,.5,1.3,2.2,3.1,3.8,4.25,4.48]:[-1.7,-.6,1.2,3.2,4.4];
        F.rings((j,i)=>{ const z=zz[j], a=i/n2*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+S(Math.max(-1.62,Math.min(4.36,z)),.09)*Math.sign(si)*Math.pow(Math.abs(si),.4), .27+.27*Math.sign(c1)*Math.pow(Math.abs(c1),.4), z*zk]; }, zz.length,n2,sh,12,{});
        const nn=F.fine?16:7; F.rings((j,i)=>{ const a=i/nn*2*Math.PI, y=[1.9,1.98,2.34,2.42][j]-.16*Math.cos(a), q=LT(y,[0,0,0,0]), e=j===1||j===2?.2:.05; return [lx+(q[0]+e)*Math.sin(a), y, q[3]+(q[1]+e)*Math.cos(a)]; },4,nn,sh,12,{});
        if(F.fine) for(let b=0;b<3;b++) F.rings((j,i)=>{ const u=-1+2*j/4, a=i/4*2*Math.PI, z=1.0+b*.5, [w,tp]=C(z); return [lx+s*.04*z+u*w*k*.62, tp-.02+.09*Math.sin(a)-.32*u*u*(tp-.1)*.5+.05, z*zk+.13*Math.cos(a)]; },5,4,sh,12,{}); } } }
  // A pack on the back: square at the base, round at the top, with a pocket on it, a flap, a loop to hang it by, and two straps
  // over the shoulders and under the arms
  function nfPack(F,chest,dz){ dz=dz||0; const n=F.fine?20:F.lo?6:9, box=(w,h,y0,z0,d,rows,slot)=>F.rings((j,i)=>{ const [u,g,e]=rows[j], a=i/n*2*Math.PI, si=Math.sin(a), co=Math.cos(a), p=v=>Math.sign(v)*Math.pow(Math.abs(v),.5), y=co*0; return [w*g*p(si)+y, y0+h*u, z0-d*e*(p(co)*.5+.5)]; }, rows.length,n,0,slot,{opt:6});
    box(2.75,7.4,21.6,-3.05-dz,2.6, F.fine ? [[0,.05,.3],[.01,.9,.94],[.06,1,1],[.4,1,1.04],[.72,.99,.98],[.86,.93,.86],[.95,.76,.66],[.99,.5,.42],[1,.05,.2]] : [[0,.1,.4],[.05,1,1],[.75,.98,.98],[1,.4,.4]],12);
    if(F.lo) return;
    box(2.05,3.1,22.3,-5.45-dz,.95, F.fine ? [[0,.05,.3],[.03,.92,.9],[.12,1,1],[.8,1,.95],[.95,.92,.7],[1,.05,.3]] : [[0,.6,.5],[.2,1,1],[1,.7,.5]],15);
    if(F.fine) F.rings((j,i)=>{ const t=j/8*Math.PI, a=i/5*2*Math.PI, r=.55+.1*Math.cos(a); return [r*Math.cos(t), 28.9+r*1.3*Math.sin(t), -3.5-dz+.1*Math.sin(a)]; },9,5,0,12,{opt:6});
    const P=[[2.0,28.0,-3.5-dz],[2.2,30.6,-3.05],[2.35,32.6,-1.7],[2.45,33.0,-.2],[2.5,32.1,1.75],[2.6,30.6,2.6],[2.75,28.6,3.1],[3.1,26.6,2.8],[3.7,24.9,1.4],[3.8,23.6,-.9],[2.9,22.8,-3.3-dz]].map((p,i)=>i>0&&i<10 ? chest.on(p,.1) : p), C=[0,1,2].map(k=>F.curve(P.map((q,i)=>[i,q[k]]))), m=F.fine?26:10;
    // (each strap lies flat: at every place its width runs across the way it goes, along the cloth under it)
    const at=u=>C.map(c=>c(u)), sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], one=v=>{ const l=Math.hypot(...v)||1; return v.map(q=>q/l); }, X=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
    const S=[]; for(let j=0;j<m;j++){ const u=j/(m-1)*(P.length-1), c=at(u), t=sub(at(Math.min(u+.2,P.length-1)),at(Math.max(u-.2,0))), end=u<.6||u>P.length-1.6, n=end ? null : one(sub(chest.on(c,.4),chest.on(c,0))); S.push([c,n,end ? null : one(X(n,t)),end]); }
    { const a=S.findIndex(q=>q[1]), b=m-1-S.slice().reverse().findIndex(q=>q[1]); S.forEach((q,j)=>{ if(!q[1]){ const o=S[j<a?a:b]; q[1]=o[1]; q[2]=o[2]; } }); }                // (its two ends go straight on to the pack)
    for(const s of [-1,1]) F.rings((j,i)=>{ const a=s*i/4*2*Math.PI, [c,n,w,end]=S[j], h=.5*Math.cos(a), k=.12*Math.sin(a), q=[c[0]+w[0]*h,c[1]+w[1]*h,c[2]+w[2]*h], g=end ? [q[0]+n[0]*k,q[1]+n[1]*k,q[2]+n[2]*k] : chest.on(q,.19+k+.1*Math.exp(-Math.pow((q[1]-32.8)/1.5,2))); return [s*g[0],g[1],g[2]]; },m,4,0,12,{opt:6}); }
  // WHAT IS WORN, on that body. Cloth has its own cut from the hem to the armpits ([height, half its width, depth in front, behind]),
  // or lies `e` off the skin; a sleeve stands off the arm by `s(how far down)`.
  const NF_CUTS={
    tee:   {cl:0.6, e:.13, k:1.15, s:s=>.1+.3*Math.min(1,s/3.6), c:[[18.9,4.32,2.72,4.5],[20.6,4.24,2.72,4.04],[22.5,4.02,2.7,3.34],[24.5,3.86,2.74,2.88],[26.5,3.92,2.86,2.7],[28.4,4.06,3,2.84]]},
    hood:  {cl:0.25, e:.24, k:1.4, s:s=>.2+.12*Math.sin(Math.min(1,s/12)*3)+.1*Math.min(1,s/3), c:[[18.5,4.2,2.75,4.65],[19.2,4.5,2.95,4.57],[21,4.42,3.05,4.02],[23.5,4.16,3.04,3.19],[26,4.12,3.1,2.86],[28.4,4.24,3.2,3.02]]},
    wind:  {cl:0.25, e:.2,  k:1.3, s:s=>.18+.14*Math.min(1,s/4), c:[[18.6,4.12,2.7,4.6],[19.3,4.4,2.9,4.5],[21.5,4.24,3,3.78],[24,4,2.98,3.03],[26.5,4,3.02,2.78],[28.4,4.14,3.1,2.94]]},
    jacket:{cl:0.2, e:.2,  k:.95, s:s=>.2+.02*Math.min(1,s/4)+(s>11?.03:0), c:[[17.9,4.62,2.9,4.41],[19.4,4.5,2.86,4.27],[21.6,4.16,2.74,3.55],[24.2,3.78,2.64,2.84],[26.4,3.86,2.8,2.63],[28.4,4.1,3.02,2.86]]},
    blouse:{cl:0.4, e:.18, k:1.2, s:s=>.14+.2*Math.min(1,s/4), c:[[18.7,4.34,2.86,4.47],[20,4.4,2.95,4.21],[23,4,2.86,3.17],[26,3.92,2.9,2.72],[28.4,4.04,3,2.84]]},
    puff:  {cl:0.1, e:.55, k:1.7, s:s=>.52+.1*Math.sin(s*1.35), c:[[16.9,4.6,3.2,4.9],[17.8,4.86,3.5,4.9],[21,4.7,3.6,4.25],[24,4.56,3.6,3.4],[27,4.6,3.66,3.4],[28.6,4.66,3.66,3.46]]},
    fpuff: {cl:0.12, e:.42, k:1.5, s:s=>.38+.08*Math.sin(s*1.35), c:[[19.2,4.46,2.9,4.56],[20.2,4.62,3.06,4.3],[22.6,4.06,2.96,3.44],[25,3.62,2.84,2.96],[27.4,3.76,2.9,2.83],[28.6,3.9,2.9,2.85]]},
    fcoat: {cl:0.25, e:.36, k:1.4, s:s=>.28, c:[[19.2,4.5,2.8,4.37],[22.6,3.94,2.7,3.28],[25,3.44,2.6,2.8],[27.4,3.62,2.72,2.68],[28.6,3.78,2.76,2.7]]},
    frock: {cl:0.6, e:.1,  k:1.05, s:s=>.1+.2*Math.min(1,s/2.4), c:[[20.6,4.12,2.6,3.05],[22.6,3.94,2.56,2.7],[24.6,3.7,2.44,2.42],[26.6,3.58,2.4,2.36],[28.4,3.62,2.42,2.46]]},
    bodice:{cl:0.95, e:.07, k:1.05, s:s=>0},
    fit:   {cl:0.85, e:.08, k:1.05, s:s=>.05+.08*Math.min(1,s/2.6), c:[[20.2,4.2,2.3,3.0],[22.4,3.72,2.24,2.36],[24.6,3.22,2.16,2.06],[26.4,3.18,2.16,2.06]]},
    tank:  {cl:0.85, e:.08, k:1.05, s:s=>0, c:[[20.0,4.26,2.4,3.1],[22.4,3.84,2.36,2.5],[24.6,3.4,2.28,2.2],[26.4,3.3,2.26,2.14]]},
    cardi: {cl:0.45, e:.17, k:1.2, s:s=>.16+.08*Math.min(1,s/4), c:[[19.3,4.42,2.66,4.28],[21.4,4.24,2.66,3.62],[23.4,3.86,2.6,2.99],[25.4,3.6,2.54,2.68],[27.4,3.62,2.6,2.61]]},
    // (1987: a short denim jacket; a woman's jacket with its shoulders built out; a blouse full above a belt, and the jeans under it drawn up to the waist)
    jean:  {cl:0.35, e:.17, k:1.15, s:s=>.2+.05*Math.min(1,s/4), c:[[21.0,4.5,3.22,3.95],[22.4,4.34,3.18,3.45],[24.4,4.06,3.06,2.9],[26.4,3.98,2.96,2.74],[28.4,4.08,3.02,2.84]]},
    blaz:  {cl:0.3, e:.17, k:1.0, s:s=>.2+.03*Math.min(1,s/4), c:[[18.4,4.62,2.94,4.6],[20.4,4.44,2.88,4.0],[22.4,4.02,2.72,3.2],[24.4,3.66,2.62,2.64],[26.4,3.84,2.82,2.64],[28.4,4.12,3.02,2.86]]},
    belt:  {cl:0.6, e:.1, k:1.1, s:s=>.16+.16*Math.min(1,s/3), c:[[18.6,4.36,2.5,4.4],[20.4,4.26,2.5,3.8],[22.2,3.8,2.38,2.72],[23.2,3.42,2.3,2.34],[24.1,3.34,2.28,2.24],[24.9,3.62,2.56,2.42],[26.6,3.76,2.74,2.54],[28.4,3.9,2.88,2.68]]},
    wool:  {cl:0.9, e:.06, k:1.05, s:s=>0, c:[[18.3,4.16,2.5,3.0],[22,3.9,2.46,2.5],[25,3.6,2.42,2.26]]} };
  // the leg of a pair of trousers or shorts, or a bare one, by height: what fbLow and the outline ask
  function nfLegOf(F,f,c){ const B=fbTab(F,f?FB_L_F:FB_L_M), t=f?1:1.18, loose=c.loose==null?.5:c.loose, bags=c.bags, q=[0,0,0,0], R=[], long=c.leg==='long', tight=Math.max(0,1-loose/.3), w1=bags?2.04:1.0*t+.62*loose, w0=bags?2.16:(c.gather?.92*t:.98*t+.62*loose);
    for(let y=1.3;y<=19.05;y+=.3){ B(y,q); let r;
      if(c.skin) r=[y,q[0],q[1],q[2],q[3]];
      else if(long){ const Q=B(18.2,[0,0,0,0]), top=Q[0]+.1+.2*Math.min(1,loose), td=Q[1]+.1+.2*Math.min(1,loose), u=fbSm(18.6,10.6,y)*.75+.25*Math.min(1,Math.max(0,(18.6-y)/8)), v=Math.max(0,Math.min(1,(10.6-y)/9)), cl=y>10.6 ? Math.max(q[0]+.1,fbMix(top,w1,u)) : Math.max(q[0]+.08,fbMix(w1,w0,v)), cd=y>10.6 ? Math.max(q[1]+.1,fbMix(td,w1*1.14,u)) : Math.max(q[1]+.08,fbMix(w1,w0,v)*1.14);
        r=[y, fbMix(cl,q[0]+.06,tight), fbMix(cd,q[1]+.06,tight), q[2]*Math.max(tight,fbSm(12.5,16.8,y)), fbMix(-.08+.1*fbSm(8,14,y),q[3],Math.max(tight,fbSm(12.5,16.8,y)))]; if(c.gather && y<3.2) r[1]*=.9; }
      else { const u=Math.max(0,Math.min(1,(18.4-y)/(18.4-c.leg))); r=[y,q[0]+.12+(.06+.5*loose)*u,q[1]+.12+(.06+.56*loose)*u,q[2]+.12*loose*u,q[3]]; }
      R.push(r); }
    return fbTab(F,R); }
  // a collar stood round the neck: [height, how far off the neck], from its foot to its turned-in edge; lower in front
  const nfCollar=(F,f,slot,rows)=>{ const n=F.fine?24:F.lo?8:12;
    // (on a figure made from Cora the collar goes round the neck and the cloth that are there; laid by the old neck it came and went through them, and its edge looked torn)
    if(F.cb && F.cbNk){ const R=cbRound(F.cbNk), l=rows.length-1, dip=k=>Math.max(0,Math.cos(k/n*2*Math.PI)), top=[], N=[]; for(let k=0;k<n;k++) top.push(R(k/n*2*Math.PI,34.15-.35*dip(k))); for(let k=0;k<n;k++) top[k]=Math.max(top[k],.5*(top[(k+n-1)%n]+top[(k+1)%n])-.03);
      const even=(A,m)=>{ for(let i=0;i<m;i++) A=A.map((v,k)=>Math.max(v-.05,.25*A[(k+n-1)%n]+.5*v+.25*A[(k+1)%n])); return A; };
      rows.forEach(([y,e],i)=>N.push(even(top.map((t,k)=>i===l ? t+.03 : Math.max(t,Math.min(R(k/n*2*Math.PI,y-.35*dip(k)+.1)||t,t+.72))+e+.1+.14*Math.max(0,-Math.cos(k/n*2*Math.PI+(k*2<n?.5:-.5)))),i===l?0:4)));   // (it stands a finger's breadth off, so that a neck that bends stays inside it; its edge is turned in and down)
      F.rings((j,k)=>{ const a=k/n*2*Math.PI, r=N[j][k%n]; return [r*Math.sin(a),rows[j][0]-.35*dip(k)+(j<l?.1:-.12)-(j?0:.3),R.z+r*Math.cos(a)]; },rows.length,n,0,slot,{}); return; }
    F.rings((j,k)=>{ const a=k/n*2*Math.PI, [y,e]=rows[j], q=nfNeckAt(F,f)(y,[0,0,0]), z=Math.cos(a); return [(q[0]+e)*Math.sin(a),y-.35*Math.max(0,z)+.1,((z>0?q[1]:q[2])+e)*z]; },rows.length,n,0,slot,{}); };
  // Anybody's clothes by a few choices, so every year's people are drawn alike.
  //   top: a cut of NF_CUTS, or 'bare'; hem: how low it comes; slot, ln; arm: 'long', a height for a sleeve's hem, 0 for bare;
  //   low: false for none (a skirt: F.drape), else the trousers by nfLeg's words; waist: how high they come
  function nfDress(F,f,c){ if(F.fine && F.slim && cbCan(c)) return cbDress(F,f,c); const lift=f && c.top!=='bare' ? .3*fbSm(.55,.9,c.bust||0) : 0, bodyT=f?(lift ? FB_T_F.map(r=>[r[0],r[1],r[2]+lift*Math.exp(-Math.pow((r[0]-29.3)/1.1,2)),r[3]]) : FB_T_F):FB_T_M, bodyA=f?FB_A_F:FB_A_M, U=c.top==='bare' ? {e:0,k:1.05,s:()=>0} : NF_CUTS[c.top], sl=c.arm, gr=c.grow||0;
    const T=c.top==='bare' ? bodyT : fbOver(F,bodyT,y=>U.e*(1-fbSm(32.6,34,y))+gr,U.c), A=sl ? fbArmOver(bodyA,U.s) : bodyA, hem=sl==='long' ? 12.5 : sl ? FB_PY-sl : 'palm';
    const cl=c.top==='bare' ? 1 : c.cl!=null ? c.cl : U.cl; let low=null; if(c.leg && !c.skirt){ const L=nfLegOf(F,f,c), out=[0,0,0,0], loose=c.loose==null?.5:c.loose, e=c.leg==='long' ? (c.bags?.26:.08+.16*Math.min(1,loose)) : .13+.08*Math.min(1,loose), hm=c.leg==='long' ? (c.gather?1.8:1.42) : c.leg;
      low={f,cl:c.leg==='long' ? .12+.75*Math.max(0,1-loose/.3) : .5-.3*Math.min(1,loose), T:fbOver(F,bodyT,e),L:y=>L(y,out),top:c.waist||21.9,hem:hm,slot:2,ln:c.lln||(c.crease||c.bags?(f?5:4):9),under:c.top!=='bare' && c.hem<(c.waist||21.9)-1}; low.form=fbLowForm(F,low); }
    const chest=fbTop(F,{f,T,A,cl,k:U.k,pad:/jacket|coat|blaz|suit/.test(c.top),y0:c.hem,slot:c.slot==null?1:c.slot,ln:c.ln,bust:c.bust,amp:F.lo?0:c.amp||0,dip:F.lo?0:c.dip||0,from:c.from,noNeck:c.noNeck,clear:low && c.top!=='bare' ? low.form.sd : null,tuck:low && c.top==='bare' ? c.waist : c.brief ? c.waist-.04 : 0,deep:!!c.brief,
      sl:sl ? {hem,slot:c.sslot!=null?c.sslot:c.slot||1,ln:c.sln||(c.quilt?25:8),in:sl==='long'?.1:.16} : {hem,slot:0,ln:0}, over:c.over ? {hem:FB_PY-c.over[0],opt:c.over[1],e:.05} : null});
    if(low) fbLow(F,low);
    if(c.skin){ const L=nfLegOf(F,f,{skin:true}), out=[0,0,0,0]; fbLow(F,{f,T:bodyT,below:c.brief||0,L:y=>L(y,out),top:c.brief?20.2:c.top==='bare'?21.0:20.4,hem:1.5,slot:0,ln:0});   // (under a pair of briefs both skins lie well in, so that neither comes through when the back rounds; at its edge it lies on the skin, as elastic does: cut a centimetre clear of it, it stood out from the hip like a shelf)
      if(c.brief) fbLow(F,{f,cl:.92,T:fbOver(F,bodyT,y=>.07+.08*fbSm(19.0,19.8,y)),L:y=>{ L(y,out); return [out[0]+.07,out[1]+.07,out[2],out[3]]; },top:c.waist||20.9,brief:c.brief,slot:2,ln:0}); }
    for(const s of [-1,1]){ nfArm(F,f,s,c,F.armTag); nfLeg(F,f,s,c); }
    return chest; }

  // LONG HAIR, IN LOCKS. Each begins under the crown, comes down round the head and lies on the shoulder it meets: over the breast,
  // over the outside of the arm, or down the back, by the way round it grows. Each waves in its own time and ends in a point that
  // turns out a little; neighbours wave nearly together, so that they read as one head of hair. What is on the head turns with it; the rest stays on the shoulders (PPL_VTX: the locks). ln 28 to 31: how
  // light a lock is, so that they stay apart. o.n: how many; o.end: how far down (a height); o.wave.
  // (what falls in front lies on the breast, whatever is worn there, and never goes into it)
  function nfLocks(F, o={}){ const on=[0,0,0], T0=nfNeckAt(F,true), S0=fbShape(true,'T'), over=(x,y)=>{ if(y>32.8||y<24.5) return -9; T0(y,on); const q=Math.min(.9,Math.abs(x)/(on[0]+.6)), z=on[1]*Math.pow(1-Math.pow(q,2.3),1/2.3); return z*Math.max(1,S0(y,x,Math.max(.1,z)))+.62*fbSm(32.8,31.2,y); };
    const n=F.lite?15:o.n||(F.fine?23:9), end=o.end||26.2, wave=o.wave==null?.52:o.wave, m=F.lite?11:F.fine?(F.hull?13:16):11, k=F.fine?4:3, rq=(i,q)=>{ const v=Math.sin(i*127.1+q*311.7+3.3)*43758.5453; return v-Math.floor(v); };
    for(let i=0;i<n;i++){ const u=(i+.5)/n, d=(1.0+u*(2*Math.PI-2.0)), a=d>Math.PI?d-2*Math.PI:d, sd=a<0?-1:1, A=Math.abs(a), r1=rq(i,1), r2=rq(i,2), r3=rq(i,3), front=A<1.55, side=A>=1.55&&A<2.15;
      // (where it lies below the jaw: x out, z forward, at the shoulder, at the breast or the shoulder blade, and at its end)
      const X=front ? [2.1+.45*r1,2.3+1.1*(A-1.0)+.3*r2,2.15+1.5*(A-1.0)+.5*r3] : side ? [3.05+.4*r1,3.75+.45*r2,4.1+.7*r3] : [3.0*Math.sin(A)+.4,3.8*Math.sin(A)+.2+.4*r2,4.2*Math.sin(A)+.5*r3-.1], Z=front ? [1.35,3.05+.35*r1,3.15+.35*r2] : side ? [-1.0-.7*r1,-2.3-.6*r2,-2.7-.5*r3] : [-2.3+.5*Math.sin(A),-3.55-.3*r1,-3.75-.45*r2];
      const E=end+(front?1.7:0)+2.3*(r1-.5), sk=(th,g)=>[2.31*g*Math.sin(th)*Math.sin(a), 37.49+2.31*1.28*Math.cos(th), -.04+2.31*g*1.2*Math.sin(th)*Math.cos(a)];
      const P=[sk(.82,1.06), sk(1.35,1.14+.05*r2), [2.62*Math.sin(a)+sd*.12,35.7,-.04+2.8*Math.cos(a)], [sd*X[0],33.4,Z[0]], [sd*X[1],31.4,Z[1]], [sd*(X[1]+X[2])/2,(31.2+E)/2,(Z[1]+Z[2])/2-.1], [sd*X[2],E+.7,Z[2]], [sd*(X[2]+.45),E,Z[2]+(front?.25:-.2)]], K=P.length-1;
      const at=t=>{ const v=t*K, q=Math.min(K-1,Math.floor(v)), e=v-q, p0=P[Math.max(0,q-1)], p1=P[q], p2=P[q+1], p3=P[Math.min(K,q+2)]; return [0,1,2].map(c=>.5*(2*p1[c]+(p2[c]-p0[c])*e+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*e*e+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*e*e*e)); };
      const tx=Math.cos(a), tz=-Math.sin(a), ph=1.7*a+1.1*r3, fq=1.22+.2*r2, w=(o.w||.78)*(F.lite?1.25:1)*(.8+.4*r1), C=[]; for(let j=0;j<m;j++){ const c=at(j/(m-1)), g=wave*Math.max(0,Math.min(1,(36.4-c[1])/4)), b=Math.sin(c[1]*fq+ph)*g; const hx=c[0]+tx*b, hz=c[2]+tz*b+Math.cos(c[1]*fq+ph)*g*.3*(front||side?1:-1); C.push([hx, c[1], front ? Math.max(hz,over(hx,c[1])) : hz]); }
      F.rings((j,q)=>{ const t=j/(m-1), c=C[j], e=C[Math.max(0,j-1)], h=C[Math.min(m-1,j+1)], dy=h[1]-e[1]||-1, wd=w*(.62+.38*Math.min(1,t*4))*Math.pow(Math.max(0,Math.min(1,(1-t)/.42)),.85), an=q/k*2*Math.PI+(k===3?Math.PI/2:0), x=wd*(k===3?1.4:1)*Math.cos(an), y=wd*.36*Math.sin(an);
        const sl=-((h[0]-e[0])*tx+(h[2]-e[2])*tz)/dy; return [c[0]+tx*x+Math.sin(a)*y, c[1]+sl*x*.9, c[2]+tz*x+Math.cos(a)*y]; }, m,k,5,8,Object.assign({opt:19,ln:28+Math.floor(rq(i,4)*3.99)},F.fine ? {across:(j,q)=>Math.cos(q/k*2*Math.PI)} : {})); } }

  // A straw hat for the beach: one line for its brim, a little lower before and behind than at the sides, a round crown, a band.
  // The rings of straw are painted (e2_paint.js, k 27 on the head); its under side is in its own shade.
  function nfSunHat(F){ const n=F.fine?36:F.lo?10:16; F.at(0,38.75,0,-.08);
    const wavy=(r,a)=>{ const e=Math.max(0,(r-2.9)/2.9); return e*e*(.34*Math.cos(2*a)*-1+.16*Math.sin(3*a+.7)); };
    const B=F.fine?[[2.6,.3],[2.86,.12],[4.1,0],[5.3,-.14],[5.74,-.23],[5.72,-.33],[2.7,.0]]:[[2.6,.3],[3.0,.08],[5.72,-.2],[5.7,-.33],[2.7,0]];
    F.rings((j,k)=>{ const [r,y]=B[j], a=k/n*2*Math.PI; return [r*Math.sin(a), y+wavy(r,a), -.12+r*1.07*Math.cos(a)]; }, B.length,n,5,3,{ln:27});
    const K=F.fine?[[2.84,.06],[2.74,1.0],[2.52,1.62],[2.12,2.06],[1.4,2.38],[.02,2.54]]:[[2.84,.06],[2.7,1.1],[2.0,2.1],[.02,2.54]];
    F.rings((j,k)=>{ const [r,y]=K[j], a=k/n*2*Math.PI; return [r*Math.sin(a), y, -.18+r*1.13*Math.cos(a)]; }, K.length,n,5,3,{ln:27});
    F.rings((j,k)=>{ const [r,y]=[[2.86,.07],[3.01,.14],[2.96,.74],[2.74,.82]][j], a=k/n*2*Math.PI; return [r*Math.sin(a), y+.02*Math.sin(a*3), -.18+r*1.13*Math.cos(a)]; }, 4,n,5,12,{nh:1});
    F.at(); }
