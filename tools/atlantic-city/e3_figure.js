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
  // how a trunk narrows from the chest over the shoulders to the neck: [height, half-width, depth in front, depth behind]
  const NF_SLOPE_F=[[30.4,3.8,2.62,2.75],[31.2,3.82,2.5,2.68],[31.9,3.62,2.2,2.42],[32.45,3.1,1.86,2.08],[32.9,2.45,1.56,1.76],[33.3,1.86,1.36,1.52],[33.8,1.3,1.12,1.26],[34.4,.8,.8,.9]];
  const NF_SLOPE_M=[[30.4,4.8,3.2,3.2],[31.2,4.86,3.02,3.12],[31.9,4.6,2.66,2.86],[32.4,4.02,2.26,2.5],[32.85,3.18,1.92,2.16],[33.25,2.42,1.68,1.9],[33.7,1.72,1.44,1.56],[34.3,1.0,1.0,1.1]];
  // A trunk. pts: the outline of what is worn, as for a turned form ([radius, height], from the hem up), sz its depth to its width:
  // followed to the armpits, and from there the slope of the shoulders, stood off by the thickness of the cloth. o.bust: how full
  // (0 for a man, or a frock of 1927, cut flat); o.amp, o.dip, o.from: the folds a shirt hangs in, as F.drape has them.
  function nfTrunk(F, pts, slot, o={}){
    const f=o.f, S=nfCurve(F, f ? NF_SLOPE_F : NF_SLOPE_M), P=pts.filter(q=>q[0]>0), sz=o.sz||.74, W0=F.curve(P.filter((q,i)=>!i||q[1]>P[i-1][1]+.01).map(q=>[q[1],q[0]*(o.grow||1)]));
    const Y0=P[0][1], TOP=o.top||34.35, J=30.4, b0=S(J), add=Math.max(-.25,W0(J)-b0[0]), bust=o.bust||0, amp=o.amp||0, dip=o.dip||0, from=o.from||26.5, belly=o.belly||0;
    const sm=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); };
    const low=y=>{ const w=W0(y), d=w*sz*(1+belly*Math.max(0,Math.min(1,(25-y)/6))); return [w,d*(f?.97:1),d*(f?1.0:.98)]; };
    const at=y=>{ const k=sm(J-2.4,J+.4,y), s=S(Math.max(J,y)), hi=[s[0]+add*(1-.35*sm(32,33.5,y)), s[1]+add*.8, s[2]+add*.8], a=low(Math.min(y,J)); return hi.map((v,i)=>a[i]+(v-a[i])*k); };
    // (the bust is part of the cloth: full just under its middle, longer above than below)
    const breast=(x,y)=>{ if(!bust) return 0; const e=y-29.05, g=Math.exp(-e*e/(e>0 ? 3.0 : .72)), h=Math.exp(-Math.pow((Math.abs(x)-1.62)/1.12,2)); return .92*bust*g*h; };
    const cut=o.y0!=null, n=F.fine?(f?40:44):F.lo?8:14, ys=cut ? nfRange(o.y0,o.y1,F.fine?8:4) : [Y0].concat(F.fine ? nfRange(Y0+.5,J-3.4,5).concat(nfRange(J-2.9,J+.4,bust?9:5),nfRange(J+.9,TOP,9)) : [Y0+(J-Y0)*.42,J-2.6,J-1.2,J+.6,32.1,32.8,33.4,TOP]).filter((y,i,a)=>!i||y>a[i-1]+.05).reverse(), hem=ys.length-1;   // (from the neck down: what closes the last row is the underside of the hem)
    const N=7, front=(x,y)=>{ const q=at(y), u=Math.min(1,Math.abs(x)/q[0]); return q[1]*Math.sqrt(1-u*u)+breast(x,y); };
    F.rings((j,k)=>{ const y=ys[j], a=(k/n-.5)*2*Math.PI, q=at(y), c=Math.cos(a), s=Math.sin(a), sh=Math.pow(Math.abs(s),.9)*Math.sign(s); let x=q[0]*sh, z=c>0 ? q[1]*c : q[2]*c;
      if(c>0) z+=breast(x,y)*Math.min(1,c*3);
      if(o.out){ x+=o.out*s; z+=o.out*c; }
      if(amp){ const A=N*(a+.25*Math.sin(2*a+1))+.6*Math.sin(y*.22+.4), g=amp*Math.pow(Math.max(0,(from-y)/(from-Y0)),1.5)*Math.cos(A); x*=1+g; z*=1+g; if(j===hem) return [x,y-dip*Math.cos(A),z]; }
      return [x,y,z]; }, ys.length,n,0,slot,cut ? {ln:o.ln} : {ln:o.ln,end:[0,Y0+.7,0]});
    return front; }
  // (the neck goes down inside the trunk, which makes the slope of the shoulder up to it by itself: the neck never comes out through it)
  function nfNeck(F, f){ const C=nfCurve(F, f ? [[32.6,1.2,1.12,-.3],[33.2,1.15,1.1,-.27],[33.9,1.07,1.07,-.16],[34.7,1.01,1.05,0],[35.5,1.05,1.12,.08],[36.3,1.2,1.3,.05]] : [[32.4,1.56,1.4,-.3],[33.1,1.48,1.38,-.26],[33.8,1.38,1.34,-.14],[34.6,1.27,1.28,0],[35.5,1.24,1.3,.08],[36.3,1.32,1.4,.05]]);
    const ys=F.fine?nfRange(32.6,36.2,8):[32.6,33.6,34.6,36.2], n=F.fine?18:F.lo?6:9;
    F.rings((j,k)=>{ const [w,d,z]=C(ys[j]), a=k/n*2*Math.PI; return [w*Math.sin(a),ys[j],z+d*Math.cos(a)]; }, ys.length,n,0,0,{ln:20}); }
  // an arm: [height, half its width, half its depth, how far its middle lies toward the neck, how far forward]
  const NF_ARM_F=[[32.6,.05,.05,1.3,-.1],[32.45,.5,.6,.96,-.1],[32.1,.82,.92,.6,-.08],[31.6,1.0,1.08,.3,-.05],[30.9,1.09,1.14,.1,0],[30.0,1.08,1.13,.02,.02],[29.0,1.0,1.07,0,.05],[27.8,.94,1.03,0,.08],[26.6,.88,.97,0,.06],[25.6,.8,.86,0,0],[24.8,.77,.83,0,-.06],[24.0,.82,.85,-.03,0],[23.1,.85,.85,-.04,.05],[22.0,.77,.75,-.02,.05],[20.9,.63,.63,0,.02],[19.8,.5,.56,0,0],[19.0,.43,.54,0,0],[18.5,.41,.6,0,.02]];
  const NF_ARM_M=[[32.55,.05,.05,1.35,-.1],[32.35,.7,.75,.95,-.1],[31.95,1.12,1.18,.52,-.06],[31.3,1.36,1.42,.2,0],[30.5,1.42,1.5,.04,.03],[29.6,1.34,1.46,0,.05],[28.6,1.22,1.36,0,.06],[27.6,1.2,1.38,0,.12],[26.6,1.13,1.27,0,.1],[25.6,1.0,1.08,0,0],[24.8,.97,1.05,0,-.08],[24.0,1.08,1.1,-.05,0],[23.1,1.14,1.12,-.06,.06],[22.0,1.02,1.0,-.03,.06],[20.9,.82,.82,0,.03],[19.8,.64,.7,0,0],[19.0,.54,.66,0,0],[18.5,.5,.7,0,.02]];
  // (the hand below the wrist, for either: half its thickness, half its breadth, forward)
  const NF_PALM=[[18.5,.41,.6,.02],[18.0,.41,.74,.08],[17.5,.38,.84,.1],[17.1,.33,.86,.08],[16.85,.24,.78,.06],[16.7,.05,.5,.06]];
  // s: -1 left, 1 right; c.arm: 'long' for a sleeve to the wrist, a height for a sleeve's hem, 0 for a bare arm
  function nfArm(F, f, s, c, tag){ const T1=nfCurve(F, f?NF_ARM_F:NF_ARM_M), x0=s*(f?4.42:5.04), hs=f?1:1.16, sl=c.arm, long=sl==='long', q=c.quilt?1.22:1, loose=c.sleeve==null?(f?.12:.16):c.sleeve, n=F.fine?16:F.lo?5:8;
    const part=y=>y>24.8 ? (s<0?3:4) : (s<0?8:9), P=nfCurve(F, NF_PALM.map(r=>[r[0],r[1]*hs,r[2]*hs,r[3]]));
    const tube=(ys,fn,slot,o)=>F.rings((j,k)=>{ const y=ys[j], [w,d,m,z]=fn(y), a=k/n*2*Math.PI; return [x0-s*m+w*Math.sin(a),y,z+d*Math.cos(a)]; }, ys.length,n,0,slot,Object.assign({pt:part,opt:tag},o));
    const YS=F.fine ? [32.6,32.48,32.28,32.0,31.65,31.25,30.7,30.0,29.2,28.3,27.4,26.6,25.9,25.4,24.95,24.5,24.05,23.5,22.7,21.8,20.8,19.9,19.2,18.7] : [32.6,32.2,31.5,30.3,28.4,26.4,25.2,24.4,23.2,21.4,19.8,18.7];
    // the skin: all of the arm, or what a sleeve leaves bare
    const palm=F.fine?[18.3,17.9,17.5,17.15,16.9,16.7]:[18.1,17.4,16.8], both=y=>y>18.5 ? T1(y) : (([w,d,z])=>[w,d,0,z])(P(y)), bare=long ? [19.3,18.8].concat(palm) : YS.filter(y=>!sl||y<sl+1.2).concat(palm);
    tube(bare, both, 0, {ln:26});
    if(long){ // a sleeve to the wrist, wider than the arm by what the cloth takes, drawn in at the cuff
      const add=y=>((y<20.5 ? .22 : .3)+loose*.6)*(y>31.6 ? Math.max(0,(32.6-y)) : 1);
      tube(YS.filter(y=>y>19.1).concat([18.95]), y=>{ const [w,d,m,z]=T1(y), e=add(y); return [w*q+e,d*q+e,m,z]; }, 1, {ln:c.quilt?25:8});
      if(c.cuff!=null) tube(F.fine?[19.75,19.6,18.9,18.72]:[19.7,18.75], y=>{ const [w,d,m,z]=T1(y), e=y>19.7||y<18.8 ? .16 : .28; return [w*q+e+loose*.4,d*q+e+loose*.4,m,z]; }, c.cuff, {}); }
    else { // a short sleeve: it opens toward its hem and stands off the arm there (c.over: another over it, that some wear: [its hem, the number it goes by])
      const short=(hem,op,more)=>{ const Y=(F.fine?[32.62,32.42,32.1,31.6,31.0,30.3,29.4,28.5,27,25.6]:[32.6,32.2,31.5,30.3,27]).filter(y=>y>hem+.4).concat([hem,hem+.13]);   // (a hem is turned in to the arm: nobody looks up a sleeve)
        tube(Y, y=>{ const [w,d,m,z]=T1(Math.max(y,24)), u=(32.6-y)/(32.6-hem), e=y===hem+.13 ? -.04 : .05+more+(.2+loose)*u; return [w+e,d+e*1.1,m,z]; }, 1, {opt:op,ln:8}); };
      if(sl) short(sl,tag,0); if(c.over) short(c.over[0],c.over[1],.06);
      if(c.cuff!=null) tube([19.6,19.5,18.95,18.85], y=>{ const [w,d,m,z]=T1(y), e=y>19.55||y<18.9 ? .04 : .13; return [w+e,d+e,m,z]; }, c.cuff, {}); }
    // the fingers, each with its joints, the middle one longest and the little one short; and the thumb, on the front of the hand
    const fx=x0-s*.02, dn=F.fine?7:4, ft=F.fine?[0,.14,.3,.42,.55,.72,.86,.955,1]:[0,.42,.85,1], fr=t=>t>.94 ? (t>.98 ? .004 : .62) : 1-.17*t+.07*Math.exp(-Math.pow((t-.42)/.08,2));
    for(let j=0;j<4;j++){ const tip=14.86+[.34,0,.2,.74][j], zb=((1.5-j)*.42+.08)*hs, zt=zb+(1.5-j)*.05, w=[.205,.21,.2,.17][j]*hs;
      F.rings((i,k)=>{ const t=ft[i], y=17.2+(tip-17.2)*t, a=k/dn*2*Math.PI, r=w*fr(t); return [fx-s*.2*t*t+r*.94*Math.sin(a), y, zb+(zt-zb)*t+r*Math.cos(a)]; }, ft.length,dn,s<0?8:9,0,{opt:tag,ln:26}); }
    const tt=F.fine?[0,.2,.4,.58,.72,.86,.96,1]:[0,.45,.85,1];
    F.rings((i,k)=>{ const t=tt[i], a=k/dn*2*Math.PI, r=hs*(t>.95 ? (t>.98?.002:.15) : .33-.12*t+.03*Math.exp(-Math.pow((t-.58)/.1,2))), y=18.35-1.75*t, z=(.42+1.0*t-.22*t*t)*hs, tl=.5; return [x0-s*(.12+.3*t)+r*Math.sin(a), y+r*tl*Math.cos(a), z+r*(1-tl*.3)*Math.cos(a)]; }, tt.length,dn,s<0?8:9,0,{opt:tag,ln:27}); }
  // a leg: [height, half its width, half its depth, out from the middle, forward]
  const NF_LEG_F=[[20.95,1.42,1.62,0,-.05],[19.9,1.6,1.84,.02,-.05],[18.6,1.63,1.88,.05,0],[17.2,1.55,1.8,.06,.05],[15.6,1.42,1.64,.05,.08],[14,1.28,1.47,.03,.08],[12.5,1.14,1.32,0,.08],[11.4,1.08,1.27,-.02,.12],[10.5,1.05,1.23,-.03,.13],[9.6,.97,1.08,-.02,.02],[8.6,1.03,1.16,.02,-.14],[7.4,1.08,1.23,.05,-.22],[6.2,.98,1.1,.04,-.2],[5.0,.8,.9,.02,-.15],[3.9,.64,.75,0,-.1],[2.9,.57,.72,0,-.08],[2.2,.62,.8,0,-.08],[1.6,.66,.92,0,-.02]];
  const nfLegRow=t=>NF_LEG_F.map(r=>[r[0],r[1]*t,r[2]*t,r[3],r[4]]);
  // the foot, from the heel to the ball: [how far forward, half its breadth, its top, its sole]
  const NF_FOOT=[[-1.4,.06,.95,.75],[-1.3,.42,1.3,.2],[-1.0,.66,1.72,.06],[-.45,.77,2.2,.05],[.2,.79,2.32,.05],[.9,.82,1.9,.05],[1.6,.92,1.45,.05],[2.3,1.02,1.08,.05],[2.9,1.03,.84,.05],[3.25,.92,.7,.05],[3.45,.6,.5,.1]];
  function nfFoot(F, lx, s, sh, slot, k, up){ const zs=F.fine?[-1.4,-1.3,-1.05,-.6,-.1,.4,.95,1.5,2.05,2.6,3.05,3.3,3.45]:[-1.35,-.9,.1,1.2,2.4,3.4], n=F.fine?14:7, C=nfCurve(F, NF_FOOT);
    const sec=(z,a,g)=>{ const [w,t,b]=C(z), c=Math.cos(a), si=Math.sin(a); return [lx+s*.04*z+w*k*g*Math.sign(si)*Math.pow(Math.abs(si),.8), up+(c>0 ? b+(t-b)*.38+(t-b)*.62*g*c : b+(t-b)*.38*(1+c*(.96+.04*g))), z*k]; };
    F.rings((j,i)=>sec(zs[j],i/n*2*Math.PI,1), zs.length,n,sh,slot,{});
    for(let i=0;i<5;i++){ const r=[.33,.215,.205,.195,.185][i]*k, x=lx+s*.12-s*[.64,.13,-.23,-.55,-.83][i]*k, tip=[4.35,4.3,4.1,3.85,3.5][i]*k, L=[1.75,2.6,2.5,2.4,2.2][i];
      F.sph(r,x,up+r*.92+.03,tip-r*L,sh,slot,{sx:1,sy:.92,sz:L,w:5,h:4}); }
    return sec; }
  // c.leg: 'long' for cloth to the ankle, a height for a hem there, 0 for a bare leg (c.calf: the slot of a long sock; c.legSlot: of
  // stockings); loose: how freely the cloth hangs (0 leggings .. 1 joggers); gather: drawn in at the ankle; bags: the wide ones of the
  // twenties; sock: the slot of a short one; shoe: a slot, 'sandal', or nothing for bare feet; arm, cuff, quilt: the sleeves (nfArm)
  function nfLeg(F, f, s, c){ const lx=s*(f?1.88:2.03), t=f?1:1.18, th=s<0?1:2, sh=s<0?6:7, part=y=>y>10.5?th:sh, L=nfCurve(F, nfLegRow(t)), loose=c.loose==null?.5:c.loose, n=F.fine?18:F.lo?5:8, long=c.leg==='long', bags=c.bags, k=f?.96:1.1;
    const tube=(ys,fn,slot,o)=>F.rings((j,i)=>{ const y=ys[j], [w,d,m,z]=fn(y), a=i/n*2*Math.PI; return [lx+s*m+w*Math.sin(a),y,z+d*Math.cos(a)]; }, ys.length,n,0,slot,Object.assign({pt:part},o));
    const YS=F.fine ? [20.95,20.1,19.2,18.0,16.6,15.2,13.8,12.6,11.9,11.3,10.8,10.3,9.8,9.2,8.4,7.4,6.3,5.2,4.2,3.3,2.5,1.9,1.5] : [20.95,19.4,17.2,14.2,12,11,10,9,7.6,5.6,3.6,1.6];
    const shoe=c.shoe, bareFoot=shoe==null||shoe==='sandal', up=shoe==='sandal'?.2:0;
    if(long){ // trousers: full at the hip, straight from the knee, breaking on the shoe (c.bags: the wide ones of the twenties); or, close (loose under .2), leggings
      const w1=bags?2.04:1.02*t+.62*loose, w0=bags?2.14:(c.gather?.92*t:1.0*t*(loose<.2?.72:1)+.62*loose), hem=c.gather?1.75:1.42, tight=Math.max(0,1-loose/.3), ln=c.crease||bags?(f?5:4):9;
      tube(YS.filter(y=>y>hem+.2).concat([hem]), y=>{ const q=L(y), u=Math.max(0,Math.min(1,(20.95-y)/10)), v=Math.max(0,Math.min(1,(10.95-y)/9.4)), g=q[0]+.14, cl=y>10.95 ? Math.max(g,(1.55*t+.5*loose)*(1-u)+w1*u) : Math.max(q[0]+.06,w1*(1-v)+w0*v)*(c.gather&&y<3?.86:1);
        const w=g*tight+cl*(1-tight), d=(q[1]+.14)*tight+cl*1.14*(1-tight); return [w,d,q[2]*tight,q[3]*tight-(1-tight)*.08]; }, 2, {ln});
      if(c.gather) tube([2.1,1.7,1.35], ()=>[.86*t,1.02*t,0,-.05], 2, {ln:9}); }
    else { const cut=c.calf!=null ? 9.4 : -1; tube(YS.filter(y=>y>cut), L, c.legSlot||0, {ln:0});
      if(cut>0) tube(YS.filter(y=>y<cut+.9), y=>{ const q=L(y); return [q[0]+.05,q[1]+.05,q[2],q[3]]; }, c.calf, {});
      if(c.leg){ const h=c.leg, Y=(F.fine?[20.95,20,19,18,17,16,15,14,13]:[20.9,18.8,16]).filter(y=>y>h+.4).concat([h,h+.13]);                     // shorts: a leg of cloth, a little wider at its hem, and the hem turned in
        tube(Y, y=>{ const q=L(y), u=(20.95-y)/(20.95-h), e=y===h+.13 ? -.05 : .12+(.16+.42*loose)*u; return [q[0]+e,q[1]+e,q[2],q[3]]; }, 2, {ln:9}); } }
    if(c.sock!=null) tube(F.fine?[4.7,4.5,3.4,2.4,1.5]:[4.6,1.5], y=>{ const q=L(y), e=y>4.6?.05:.12; return [q[0]+e,q[1]+e,q[2],q[3]]; }, c.sock, {});
    if(bareFoot){ const sec=nfFoot(F,lx,s,sh,0,k,up);
      if(shoe==='sandal'){ // a flat sandal: the sole, a strap over the toes and one round the ankle
        const zs=F.fine?[-1.62,-1.5,-1.1,-.4,.5,1.4,2.3,3.1,3.8,4.2,4.4]:[-1.6,-.6,1.4,3.2,4.4], S=F.curve([[-1.62,.1],[-1.4,.62],[-.6,.9],[.6,.92],[1.8,1.08],[3,1.14],[3.8,.96],[4.3,.5],[4.4,.08]]), m=F.fine?12:6;
        F.rings((j,i)=>{ const z=zs[j], w=S(z)*k, a=i/m*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+w*Math.sign(si)*Math.pow(Math.abs(si),.45), .13+.13*Math.sign(c1)*Math.pow(Math.abs(c1),.45), z*k]; }, zs.length,m,sh,12,{});
        const nn=F.fine?16:8; F.rings((j,i)=>{ const z=[1.75,1.82,2.3,2.38][j], q=sec(z,i/nn*2*Math.PI,j===1||j===2?1.13:1.02); return [q[0],q[1]+.03,q[2]]; },4,nn,sh,12,{});
        F.rings((j,i)=>{ const a=i/nn*2*Math.PI, y=[2.35,2.4,2.68,2.74][j], q=L(y), e=j===1||j===2?.13:.04; return [lx+(q[0]+e)*Math.sin(a), y+up*.6, q[3]+(q[1]+e)*Math.cos(a)]; },4,nn,sh,12,{}); } }
    else { // a shoe: the foot's own form, rounder at the toe, with a sole under it
      const zs=F.fine?[-1.66,-1.55,-1.25,-.7,-.1,.5,1.1,1.8,2.6,3.3,3.9,4.25,4.4]:[-1.6,-1,.2,1.6,3,4.3], C=nfCurve(F, [[-1.66,.1,1.2,.5],[-1.5,.62,1.75,.08],[-1.0,.86,2.2,.05],[-.3,.94,2.42,.05],[.5,.94,2.2,.05],[1.3,1.02,1.72,.05],[2.2,1.13,1.36,.05],[3.1,1.13,1.16,.05],[3.8,.94,.94,.06],[4.25,.5,.66,.12],[4.4,.08,.42,.3]]), n2=F.fine?16:7;
      F.rings((j,i)=>{ const z=zs[j], [w,tp,b]=C(z), a=i/n2*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+w*k*Math.sign(si)*Math.pow(Math.abs(si),.72), c1>0 ? b+(tp-b)*(.34+.66*c1) : b+(tp-b)*.34*(1-Math.pow(-c1,.4)), z*k*(f?.94:1)]; }, zs.length,n2,sh,shoe,{});
      // (white sneakers, near to: a coloured sole and collar, a stripe down the side and laces, so they part from the white sock)
      if(shoe===7 && !F.lo){ const zk=k*(f?.94:1), S=(z,e)=>{ const [w]=C(z); return w*k+e; }, zz=F.fine?[-1.74,-1.5,-1.0,-.3,.5,1.3,2.2,3.1,3.8,4.25,4.48]:[-1.7,-.6,1.2,3.2,4.4];
        F.rings((j,i)=>{ const z=zz[j], a=i/n2*2*Math.PI, si=Math.sin(a), c1=Math.cos(a); return [lx+s*.04*z+S(Math.max(-1.62,Math.min(4.36,z)),.09)*Math.sign(si)*Math.pow(Math.abs(si),.4), .27+.27*Math.sign(c1)*Math.pow(Math.abs(c1),.4), z*zk]; }, zz.length,n2,sh,12,{});
        const nn=F.fine?16:7; F.rings((j,i)=>{ const a=i/nn*2*Math.PI, y=[2.02,2.1,2.5,2.58][j]-.16*Math.cos(a), q=L(y), e=j===1||j===2?.27:.1; return [lx+(q[0]+e)*Math.sin(a), y, q[3]+(q[1]+e)*Math.cos(a)]; },4,nn,sh,12,{});
        if(F.fine) for(let b=0;b<3;b++) F.rings((j,i)=>{ const u=-1+2*j/4, a=i/4*2*Math.PI, z=1.0+b*.5, [w,tp]=C(z); return [lx+s*.04*z+u*w*k*.62, tp-.02+.09*Math.sin(a)-.32*u*u*(tp-.1)*.5+.05, z*zk+.13*Math.cos(a)]; },5,4,sh,12,{}); } } }
  // A pack on the back: square at the base, round at the top, with a pocket on it, a flap, a loop to hang it by, and two straps
  // over the shoulders and under the arms
  function nfPack(F){ const n=F.fine?20:F.lo?6:9, box=(w,h,y0,z0,d,rows,slot)=>F.rings((j,i)=>{ const [u,g,e]=rows[j], a=i/n*2*Math.PI, si=Math.sin(a), co=Math.cos(a), p=v=>Math.sign(v)*Math.pow(Math.abs(v),.5), y=co*0; return [w*g*p(si)+y, y0+h*u, z0-d*e*(p(co)*.5+.5)]; }, rows.length,n,0,slot,{opt:6});
    box(2.75,7.4,21.6,-3.05,2.6, F.fine ? [[0,.05,.3],[.01,.9,.94],[.06,1,1],[.4,1,1.04],[.72,.99,.98],[.86,.93,.86],[.95,.76,.66],[.99,.5,.42],[1,.05,.2]] : [[0,.1,.4],[.05,1,1],[.75,.98,.98],[1,.4,.4]],12);
    if(F.lo) return;
    box(2.05,3.1,22.3,-5.45,.95, F.fine ? [[0,.05,.3],[.03,.92,.9],[.12,1,1],[.8,1,.95],[.95,.92,.7],[1,.05,.3]] : [[0,.6,.5],[.2,1,1],[1,.7,.5]],15);
    if(F.fine) F.rings((j,i)=>{ const t=j/8*Math.PI, a=i/5*2*Math.PI, r=.55+.1*Math.cos(a); return [r*Math.cos(t), 28.9+r*1.3*Math.sin(t), -3.5+.1*Math.sin(a)]; },9,5,0,12,{opt:6});
    const P=[[2.0,28.0,-3.5],[2.35,30.6,-3.05],[2.65,32.6,-1.7],[2.85,33.1,-.2],[2.95,32.1,1.75],[3.1,29.6,3.15],[3.5,27.0,3.1],[4.45,24.9,1.6],[4.6,23.6,-.9],[3.0,22.8,-3.3]], C=[0,1,2].map(k=>F.curve(P.map((q,i)=>[i,q[k]]))), m=F.fine?26:10;
    for(const s of [-1,1]) F.rings((j,i)=>{ const u=j/(m-1)*(P.length-1), a=i/4*2*Math.PI, q=C.map(c=>c(u)); return [s*(q[0]+.52*Math.cos(a)), q[1]+.12*Math.sin(a)*(u>1.5&&u<4?1:.2), q[2]+.16*Math.sin(a)]; },m,4,0,15,{opt:6}); }
  // The limbs of anybody, by a few choices, so every year's people are drawn alike.
  function nfLimbs(F, f, c){ for(const s of [-1,1]){ nfArm(F,f,s,c,F.armTag); nfLeg(F,f,s,c); } }

  // LONG HAIR, IN LOCKS. Each begins under the crown, comes down round the head and lies on the shoulder it meets: over the breast,
  // over the outside of the arm, or down the back, by the way round it grows. Each waves in its own time and ends in a point that
  // turns out a little; neighbours wave nearly together, so that they read as one head of hair. What is on the head turns with it; the rest stays on the shoulders (PPL_VTX: the locks). ln 28 to 31: how
  // light a lock is, so that they stay apart. o.n: how many; o.end: how far down (a height); o.wave.
  function nfLocks(F, o={}){ const n=o.n||(F.fine?24:9), end=o.end||26.2, wave=o.wave==null?.52:o.wave, m=F.fine?(F.hull?17:25):8, k=F.fine?(F.hull?4:6):4, rq=(i,q)=>{ const v=Math.sin(i*127.1+q*311.7+3.3)*43758.5453; return v-Math.floor(v); };
    for(let i=0;i<n;i++){ const u=(i+.5)/n, d=(1.0+u*(2*Math.PI-2.0)), a=d>Math.PI?d-2*Math.PI:d, sd=a<0?-1:1, A=Math.abs(a), r1=rq(i,1), r2=rq(i,2), r3=rq(i,3), front=A<1.55, side=A>=1.55&&A<2.15;
      // (where it lies below the jaw: x out, z forward, at the shoulder, at the breast or the shoulder blade, and at its end)
      const X=front ? [2.35+.5*r1,2.5+1.2*(A-1.0)+.3*r2,2.3+1.6*(A-1.0)+.5*r3] : side ? [3.5+.4*r1,4.2+.5*r2,4.5+.8*r3] : [3.3*Math.sin(A)+.5,4.3*Math.sin(A)+.2+.4*r2,4.7*Math.sin(A)+.5*r3-.1], Z=front ? [1.35,3.05+.35*r1,3.15+.35*r2] : side ? [-1.0-.7*r1,-2.3-.6*r2,-2.7-.5*r3] : [-2.3+.5*Math.sin(A),-3.55-.3*r1,-3.75-.45*r2];
      const E=end+(front?1.7:0)+2.3*(r1-.5), sk=(th,g)=>[2.31*g*Math.sin(th)*Math.sin(a), 37.49+2.31*1.28*Math.cos(th), -.04+2.31*g*1.2*Math.sin(th)*Math.cos(a)];
      const P=[sk(.82,1.06), sk(1.35,1.14+.05*r2), [2.62*Math.sin(a)+sd*.12,35.7,-.04+2.8*Math.cos(a)], [sd*X[0],33.4,Z[0]], [sd*X[1],31.4,Z[1]], [sd*(X[1]+X[2])/2,(31.2+E)/2,(Z[1]+Z[2])/2-.1], [sd*X[2],E+.7,Z[2]], [sd*(X[2]+.45),E,Z[2]+(front?.25:-.2)]], K=P.length-1;
      const at=t=>{ const v=t*K, q=Math.min(K-1,Math.floor(v)), e=v-q, p0=P[Math.max(0,q-1)], p1=P[q], p2=P[q+1], p3=P[Math.min(K,q+2)]; return [0,1,2].map(c=>.5*(2*p1[c]+(p2[c]-p0[c])*e+(2*p0[c]-5*p1[c]+4*p2[c]-p3[c])*e*e+(3*p1[c]-p0[c]-3*p2[c]+p3[c])*e*e*e)); };
      const tx=Math.cos(a), tz=-Math.sin(a), ph=1.7*a+1.1*r3, fq=1.22+.2*r2, w=(o.w||.78)*(.8+.4*r1), C=[]; for(let j=0;j<m;j++){ const c=at(j/(m-1)), g=wave*Math.max(0,Math.min(1,(36.4-c[1])/4)), b=Math.sin(c[1]*fq+ph)*g; C.push([c[0]+tx*b, c[1], c[2]+tz*b+Math.cos(c[1]*fq+ph)*g*.3*(front||side?1:-1)]); }
      F.rings((j,q)=>{ const t=j/(m-1), c=C[j], e=C[Math.max(0,j-1)], h=C[Math.min(m-1,j+1)], dy=h[1]-e[1]||-1, wd=w*(.62+.38*Math.min(1,t*4))*Math.pow(Math.max(0,Math.min(1,(1-t)/.42)),.85), an=q/k*2*Math.PI, x=wd*Math.cos(an), y=wd*.36*Math.sin(an);
        const sl=-((h[0]-e[0])*tx+(h[2]-e[2])*tz)/dy; return [c[0]+tx*x+Math.sin(a)*y, c[1]+sl*x*.9, c[2]+tz*x+Math.cos(a)*y]; }, m,k,5,8,Object.assign({opt:19,ln:28+Math.floor(rq(i,4)*3.99)},F.fine ? {across:(j,q)=>Math.cos(q/k*2*Math.PI)} : {})); } }

  // A straw hat for the beach: one line for its brim, a little lower before and behind than at the sides, a round crown, a band.
  // The rings of straw are painted (e2_paint.js, k 27 on the head); its under side is in its own shade.
  function nfSunHat(F){ const n=F.fine?52:F.lo?10:16; F.at(0,38.75,0,-.08);
    const wavy=(r,a)=>{ const e=Math.max(0,(r-2.9)/2.9); return e*e*(.34*Math.cos(2*a)*-1+.16*Math.sin(3*a+.7)); };
    const B=F.fine?[[2.6,.3],[2.86,.12],[3.6,.04],[4.5,-.04],[5.3,-.14],[5.72,-.22],[5.78,-.29],[5.68,-.33],[4.4,-.16],[2.7,.0]]:[[2.6,.3],[3.0,.08],[5.72,-.2],[5.7,-.33],[2.7,0]];
    F.rings((j,k)=>{ const [r,y]=B[j], a=k/n*2*Math.PI; return [r*Math.sin(a), y+wavy(r,a), -.12+r*1.07*Math.cos(a)]; }, B.length,n,5,3,{ln:27});
    const K=F.fine?[[2.84,.06],[2.8,.5],[2.72,1.1],[2.52,1.62],[2.12,2.06],[1.5,2.36],[.8,2.5],[.02,2.54]]:[[2.84,.06],[2.7,1.1],[2.0,2.1],[.02,2.54]];
    F.rings((j,k)=>{ const [r,y]=K[j], a=k/n*2*Math.PI; return [r*Math.sin(a), y, -.18+r*1.13*Math.cos(a)]; }, K.length,n,5,3,{ln:27});
    F.rings((j,k)=>{ const [r,y]=[[2.83,.12],[2.92,.16],[2.87,.72],[2.76,.76]][j], a=k/n*2*Math.PI; return [r*Math.sin(a), y+.02*Math.sin(a*3), -.18+r*1.13*Math.cos(a)]; }, 4,n,5,12,{nh:1});
    F.at(); }
