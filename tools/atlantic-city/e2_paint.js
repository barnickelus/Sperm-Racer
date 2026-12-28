  // ---------- THE PEOPLE'S CLOTHES AND FACES, DRAWN: what is painted on a figure rather than built ----------
  // A neckline, a lapel, a tie, an eye: each is worked out for the point being painted, from where that point is on the figure
  // at rest (vLn: x, y, z, and what is drawn there), so its edge is a curve at any distance and carries a pen's line that swells
  // and thins. Nothing here has a triangle of its own. (The codes: 10 a jacket, 11 a frock, 12 a T-shirt, 13 a tank top, 14 a
  // sundress, 15 a fitted top with a bag's strap across it, 16 a hoodie, 17 a windbreaker, 18 a cardigan over a blouse, 19 a
  // bathing suit; 20 the neck; 21 the face; 22 a bare chest and back, 23 a woman's; 24 a boy's sailor blouse; 25 a quilted winter coat. vFc and vFd carry who it is: PPL_VTX.)
  // THE FLESH. The study's muscles (anatomy/rig.mjs) hang on its bones; where they push the skin out, and how that changes as the arm, the elbow and
  // the knee move, is measured and kept as maps (e3_muscle.js). A person near the eye is the smooth figure with those maps laid on it: every point
  // is moved out or in by them before its joints turn, and the light turns by their slope. So the breast is drawn long when the arm goes back, the
  // cap of the shoulder stands up when it is raised, and the upper arm fills when the elbow bends. (Until 24 December 2026 the muscles were painted on.
  // The steward: "We might want to go back to the original rigging with muscles instead of putting fake muscles and adjusting the simplified version?")
  const FBM_X={T:0,A:2*FBM_AT.T.nu,L:2*FBM_AT.T.nu+2*FBM_AT.A.nu+2,F:2*FBM_AT.T.nu+4*FBM_AT.A.nu+4,K:2*FBM_AT.T.nu+4*FBM_AT.A.nu+4+2*FBM_AT.F.nu}, FBM_W=FBM_X.K+2*FBM_AT.K.nu, FBM_S=2*FBM_AT.F.nv, FBM_H=2*FBM_S;   // (one set of maps; two sets lie side by side, the woman's above the man's; each twice as fine as measured, on a smooth curve)
  const PPL_FLESH=`
    uniform sampler2D uFlesh; varying vec4 vMw; varying vec3 vRN, vTg; vec3 acwTan(float x){ return vec3(0.18*x,-0.7,0.0); } float acwSeam;   // (acwSeam: inside a drawn line above nought, outside it below, in units; the line runs where the sheet over the muscles is tied down)
    vec4 acwFl(float x0, float n, float u, float v, float fem, float k){ return texture2D(uFlesh,vec2((x0+0.5+u*n+k*${FBM_W}.0)/${2*FBM_W}.0,(0.5+clamp(v,0.0,1.0)*${2*(FBM_AT.T.nv-1)}.0+fem*${FBM_S}.0)/${FBM_H}.0)); }
    // (the trunk and shoulders seen from in front, or from behind)
    vec4 acwFv(float back, float u, float v, float fem, float k){ return texture2D(uFlesh,vec2((${FBM_X.F}.5+back*${2*FBM_AT.F.nu}.0+min(u,1.0)*${2*(FBM_AT.F.nu-1)}.0+k*${FBM_W}.0)/${2*FBM_W}.0,(0.5+clamp(v,0.0,1.0)*${2*(FBM_AT.F.nv-1)}.0+fem*${FBM_S}.0)/${FBM_H}.0)); }
    float acwTurn(float a, float b){ return fract(atan(a,b)/6.2831853+1.0); }
    // the pit of the arm, where two skins lie on each other: 1 in it, 0 clear of it
    float acwPit(vec3 p, float fem, float n){ float x=abs(p.x)-mix(3.92,3.2,fem); return smoothstep(24.6,26.4,p.y)*smoothstep(31.0-1.6*n,29.6-1.6*n,p.y)*smoothstep(-2.2+1.2*n,-1.2+0.8*n,x)*smoothstep(1.1-0.4*n,0.2,x); }   // (n: 0 for the points, 1 for the light, which needs less)
    // the trunk and an arm: at rest, and the arm back, forward, out, up (M), and the elbow bent (el). g: how far this place goes with the arm
    float acwFleshU(vec3 p, float g, float fem, float st, vec4 M, float el){ float h=0.0, t=smoothstep(0.55,0.95,g), ax=abs(p.x), o0=ax-mix(3.92,3.2,fem); acwSeam=-0.4;
      // (how squarely the place looks forward or back, from the middle of what it is on: there the maps from in front and behind tell it, at the sides the rings do)
      float zz=mix(p.z/2.2/max(length(vec2(ax/3.6,p.z/2.2)),0.001),(p.z-0.15)/max(length(vec2(o0,p.z-0.15)),0.001),smoothstep(0.5,0.985,g)), cv=smoothstep(0.28,0.58,abs(zz))*(1.0-smoothstep(0.86,0.985,g)*smoothstep(29.4,28.8,p.y));
      if(t<1.0){ vec2 m=vec2(atan(ax,p.z)/3.1415927,((p.y<29.0 ? p.y : 29.0+3.4*atan(p.y-29.0,length(p.xz)))-${FBM_AT.T.v0.toFixed(1)})/${(FBM_AT.T.v1-FBM_AT.T.v0).toFixed(1)}); vec4 a=acwFl(0.0,${2*(FBM_AT.T.nu-1)}.0,m.x,m.y,fem,0.0), b=acwFl(0.0,${2*(FBM_AT.T.nu-1)}.0,m.x,m.y,fem,1.0); h=a.x*st+dot(a.yzw,M.xyz)+b.x*M.w; }
      if(t>0.0){ float o=o0, f=p.z-0.15, s=31.5-p.y; s=s>=1.9 ? s : 1.9-1.6*atan(1.9-s,length(vec2(o,f))); vec2 m=vec2(acwTurn(o,f),(s-(${FBM_AT.A.v0.toFixed(1)}))/${(FBM_AT.A.v1-FBM_AT.A.v0).toFixed(1)}); vec4 a=acwFl(${FBM_X.A}.0,${2*FBM_AT.A.nu}.0,m.x,m.y,fem,0.0), b=acwFl(${FBM_X.A}.0,${2*FBM_AT.A.nu}.0,m.x,m.y,fem,1.0); h=mix(h,a.x*st+dot(a.yzw,M.xyz)+b.x*M.w+b.y*el,t); }
      if(cv>0.0){ float bk=step(zz,0.0), v=(p.y-${FBM_AT.F.v0.toFixed(1)})/${(FBM_AT.F.v1-FBM_AT.F.v0).toFixed(1)}; vec4 a=acwFv(bk,ax/${FBM_AT.F.x1.toFixed(1)},v,fem,0.0), b=acwFv(bk,ax/${FBM_AT.F.x1.toFixed(1)},v,fem,1.0); h=mix(h,a.x*st+dot(a.yzw,M.xyz)+b.x*M.w,cv);
        acwSeam=mix(b.z,b.w,smoothstep(0.14,0.34,M.x))-0.012*(1.0-min(st,1.0))-0.05*M.w-0.4*smoothstep(0.75,0.25,cv)-0.4*fem*smoothstep(0.14,0.34,M.x); }
      return h; }
    float acwFleshL(vec3 p, float fem, float st, float kn){ vec2 m=vec2(acwTurn(abs(p.x)-mix(2.13,1.98,fem),p.z),(p.y-${FBM_AT.L.v0.toFixed(1)})/${(FBM_AT.L.v1-FBM_AT.L.v0).toFixed(1)}); vec2 a=acwFl(${FBM_X.L}.0,${2*FBM_AT.L.nu}.0,m.x,m.y,fem,0.0).xy; acwSeam=-0.4; return a.x*st+a.y*kn; }
    // where the upper arm points, as shares of the ways it was measured in: back, forward, out to the side, up. a, z: the shoulder's two turns (z outward)
    vec4 acwArmWay(float a, float z, float prp){ float c=cos(a), dn=c*cos(z), o=max(c*sin(z),0.0), f=-sin(a), b=max(-f,0.0), th=acos(clamp(dn,-1.0,1.0)), q=max(o*o+f*f,1e-4), up=smoothstep(0.05,-0.9,dn), k=(1.0-up)/q; f=max(f,0.0);
      return mix(vec4(0.7*b*b*k*min(th/0.64,1.2),f*f*k*min(th/1.5,1.0),o*o*k*min(th/1.5,1.0),up),vec4(0.7,0.0,0.0,0.0),prp); }
  `;
  function pplFleshTex(){ const W=2*FBM_W, a=new Uint16Array(W*FBM_H*4), F=new Float32Array(1), I=new Uint32Array(F.buffer), half=v=>{ F[0]=v; const x=I[0], s=(x>>>16)&0x8000, e=((x>>>23)&255)-112; return e<=0 ? s : s|(e<<10)|((x>>>13)&1023); };
    const VW=['rest','back','fwd','side','up'], RG={A:1,L:1}, ch={F:VW,K:VW,T:VW,A:[...VW,'elbow'],L:['rest','knee']}, B=[[0,1/6,2/3,1/6],[1/48,23/48,23/48,1/48]];   // (a smooth curve through four cells, at a cell and halfway to the next)
    [FBM_M,FBM_F].forEach((D,w)=>{ for(const m in ch) ch[m].forEach((n,c)=>{ if(!D[m] || !D[m][n]) return; const M=FBM_AT[m], [sc,b64]=D[m][n], q=atob(b64), wrap=!!RG[m], G=new Float32Array(q.length>>1).map((_,i)=>{ const v=q.charCodeAt(2*i)+256*q.charCodeAt(2*i+1); return (v>32767?v-65536:v)*sc; }); const H=(i,j)=>{ j=Math.max(0,Math.min(M.nv-1,j)); if(wrap) i=((i%M.nu)+M.nu)%M.nu; else { i=Math.abs(i); if(i>=M.nu) i=2*M.nu-2-i; } return G[j*M.nu+i]; };
      const nx=wrap ? 2*M.nu+1 : 2*M.nu-1, x0=FBM_X[m]+(c>3?FBM_W:0), k=c>3?c-4:c, R=new Float32Array(nx*M.nv);
      for(let j=0;j<M.nv;j++) for(let x=0;x<nx;x++){ const i=x>>1, g=B[x&1]; R[j*nx+x]=x&1 ? g[0]*H(i-1,j)+g[1]*H(i,j)+g[2]*H(i+1,j)+g[3]*H(i+2,j) : g[1]*H(i-1,j)+g[2]*H(i,j)+g[3]*H(i+1,j); }
      const V=(x,j)=>R[Math.max(0,Math.min(M.nv-1,j))*nx+x]; for(let y=0;y<2*M.nv-1;y++) for(let x=0;x<nx;x++){ const j=y>>1, g=B[y&1]; a[((y+w*FBM_S)*W+x0+x)*4+k]=half(y&1 ? g[0]*V(x,j-1)+g[1]*V(x,j)+g[2]*V(x,j+1)+g[3]*V(x,j+2) : g[1]*V(x,j-1)+g[2]*V(x,j)+g[3]*V(x,j+1)); } });
      // THE LINES: how far inside a drawn line each cell lies (its half width less how far off its middle is, and round at the ridge, so that it reads smooth between the cells). It runs out toward both ends
      for(const m of ['F','K']) ['rest','back'].forEach((n,c)=>{ const M=FBM_AT[m], L=FBM_SEAM[w][m][n], nx=2*M.nu-1, R=0.07; for(let y=0;y<2*M.nv-1;y++) for(let x=0;x<nx;x++){ const X=x/(nx-1)*M.x1, Y=M.v0+(M.v1-M.v0)*y/(2*M.nv-2); let f=-0.4;
        for(const q of L){ const N=(q.length-4)/2; for(let e=0;e<N;e++){ const ax=q[2+2*e], ay=q[3+2*e], bx=q[4+2*e]-ax, by=q[5+2*e]-ay, t=Math.max(0,Math.min(1,((X-ax)*bx+(Y-ay)*by)/(bx*bx+by*by||1))), d=Math.hypot(X-ax-t*bx,Y-ay-t*by), u=(e+t)/N; if(d<0.6){ const v=Math.pow(Math.max(0,Math.sin(Math.PI*Math.pow(Math.min(1,Math.max(0,u)),q[1]))),0.6); f=Math.max(f,q[0]*v-0.05*Math.max(0,1-v/0.4)+R-Math.sqrt(d*d+R*R)); } } }
        a[((y+w*FBM_S)*W+FBM_X[m]+FBM_W+x)*4+2+c]=half(f); } }); });
    const t=new T.DataTexture(a,W,FBM_H,T.RGBAFormat,T.HalfFloatType); t.magFilter=t.minFilter=T.LinearFilter; t.generateMipmaps=false; t.needsUpdate=true; return t; }
  const PPL_PAINT=`
    varying vec3 vSkn; varying vec3 vTrm; varying vec4 vFc; varying vec4 vFd; uniform float uLip;
    float pfFill(float d, float f){ return 1.0-smoothstep(-f,f,d); }
    float pfSeg(vec2 p, vec2 a, vec2 b){ vec2 q=p-a, e=b-a; return length(q-e*clamp(dot(q,e)/dot(e,e),0.0,1.0)); }
    float pfOval(float x, float y, float rx, float ry){ vec2 q=vec2(x/rx,(y-33.9)/ry), g=vec2(q.x/rx,q.y/ry); float l=length(q); return (l-1.0)*max(l,0.3)/max(length(g),0.05); }
    // the chin's shadow on the neck: one shape with a clean edge
    float acwDrawn=0.0, pfZ;                                                                                             // (how far forward the point is: under the ear the shade runs out upward along the jaw)
    float pfPec(float ax, float y){ vec2 a=abs(vec2((ax-1.78)/(ax<1.78 ? 1.55 : 1.95),(y-30.5)/(y<30.5 ? 2.0 : 2.5))); return pow(pow(a.x,2.3)+pow(a.y,2.3),0.4348); }   // (the breast of a man, a round lobe: 1 at its edge)
    float pfChin(float x, float y, float f){ return pfFill(33.85+0.09*x*x+0.22*x*BW_L.x+1.5*pow(max(0.0,1.0-pfZ),1.5)-y,f+0.42); }
    // skin where a neckline is cut away: the chin's shadow, the collarbones in two fine strokes
    vec3 pfSkin(float x, float y, float fr, float f, inout float ink, float on){ float ax=abs(x);
      ink=max(ink, fr*on*0.55*pplStroke(pfSeg(vec2(ax,y),vec2(0.42,32.62),vec2(2.1,33.12)),0.028,f)*smoothstep(0.3,0.9,ax));
      return vSkn*mix(vec3(1.0),vec3(0.72,0.575,0.49),fr*pfChin(x,y,f)); }
    // the folds of a bodice, as a pen draws them: a few strokes from under the bust, drawing together at the waist; no two dresses alike
    float pfGather(float x, float y, float fr, float h, float f){ if(y>28.6 || y<20.0) return 0.0; h=floor(h*61.0+0.5)/61.0; float r=0.0, sx=x<0.0 ? -1.0 : 1.0, ax=abs(x);
      for(float i=0.0;i<4.0;i+=1.0){ float q=pplHash(i*3.7+sx*1.3+h*17.0), t=clamp((27.5+0.7*q-0.3*i-y)/(3.0+2.6*q),0.0,1.0), xs=(0.42+0.8*i+0.3*q)*mix(1.16,0.86,smoothstep(0.0,0.8,t))+0.08*sin(y*1.1+i);
        r=max(r,pplStroke(ax-xs,0.05*pow(max(sin(3.1416*min(t*1.03,1.0)),0.0),0.7),f)*step(0.001,t)*step(t,0.97)*step(0.18,q)); }
      return r; }
${PPL_87}
    void pplDress(vec4 L, inout vec3 c, inout float ink){ float k=L.w; if(k<9.5 || (k>20.5 && k<21.5) || k>27.5) return; if(pplDress87(L,c,ink)) return;
      float x=L.x, y=L.y, ax=abs(x), f=max(0.7*length(vec2(fwidth(x),fwidth(y))),0.004), fr=step(0.0,L.z), h=vFc.z, P=0.04; pfZ=L.z; vec2 q=vec2(ax,y); vec3 CRM=${bwG3(0xf4eee2)}, tr=vTrm, dk=vTrm*0.42+vec3(0.012);
      if(k>25.5){
        if(y>36.0){ // a straw hat: the plait goes round and round, its rows drawn finer than the edge
          float r=length(vec2(x,(L.z+0.17)/1.08)), cr=step(39.0,y)*step(r,2.95), u=cr>0.5 && r>1.9 ? y*2.6+r*1.2 : r*2.5, g=(fract(u)-0.5)/2.5, w=fwidth(u)/2.5; c*=0.97+0.06*step(0.5,fract(u*0.5)); ink=max(ink,0.42*pplStroke(g,0.022,w)*(1.0-smoothstep(0.12,0.3,w))); return; }
        if(y<17.2 && k<26.5){ // the finger nails, on the backs of the fingers (the thumb has none: it was made for the old hand, and lay halfway down this one)
          float mn=step(4.03,ax), cx=mix(3.66,4.3,mn), hs=mix(1.0,1.16,mn), j=clamp(floor((1.5*hs*0.42+0.08*hs+0.21-L.z)/(0.42*hs)+0.5-0.5+0.0),0.0,3.0);
          float tip=j<0.5 ? 15.2 : j<1.5 ? 14.9 : j<2.5 ? 15.08 : 15.55, zt=((1.5-j)*0.42+0.08)*hs-(1.5-j)*0.02; vec2 n=vec2((L.z-zt)/((j>2.5 ? 0.082 : 0.1)*hs),(y-tip-0.24)/0.2);
          float d=length(n*n)-1.0, on=step(cx-0.09,ax);
          c=mix(c,mix(c,vec3(0.86,0.52,0.47),0.55),pfFill(d*0.12,f)*on); ink=max(ink,0.5*on*pplStroke(d*0.12,0.012,f)); }
        return; }
      if(k>24.5){ // a quilted coat: rolls of down between lines of stitching, lit on top and shaded under; its zip, its pockets
        float v=(y-0.12*sin(x*2.3+y))/2.35, u=fract(v); c*=mix(0.8,1.07,smoothstep(0.02,0.62,u)); ink=max(ink,0.85*pplStroke((min(u,1.0-u))*2.35,P*0.9,f)); ink=max(ink,0.3*pplStroke((u-0.2)*2.35,P*0.5,f)*smoothstep(0.35,0.6,fract(ax*0.9+floor(v)*0.37)));
        if(fr>0.5 && ax<3.2){ c=mix(c,c*0.55,pfFill(ax-0.12,f)); ink=max(ink,0.9*pplStroke(ax-0.14,P*0.6,f)); ink=max(ink,pplStroke(pfSeg(q,vec2(2.2,22.8),vec2(3.0,20.4)),P*1.2,f)); }
        return; }
      if(k>23.5){ // the blouse: a wide collar brought down to a knot, with two tapes along it
        if(fr>0.5){ float o=ax-(y-27.0)*0.62, n=ax-(y-28.9)*0.52, d=max(o,-n), in_=pfFill(d,f)*step(27.0,y); c=mix(c,${bwG3(0x2c3a6b)},in_); c=mix(c,CRM,pfFill(min(abs(o+0.42),abs(o+0.75))-0.075,f)*in_);
          ink=max(ink,step(27.0,y)*max(pplStroke(o,P,f),pplStroke(n,P,f)*step(28.9,y))); float s=pfFill(n,f)*step(28.9,y); c=mix(c,CRM,s); c=mix(c,pfSkin(x,y,fr,f,ink,0.0),s*pfFill(32.2-y,f));
          float g=min(max(abs(y-27.0)-0.42,ax-0.5),max(max(y-26.8,25.0-y),abs(ax-(26.9-y)*0.42)-0.3)); c=mix(c,${bwG3(0xb8363a)},pfFill(g,f)); ink=max(ink,pplStroke(g,P*0.9,f)); }
        return; }
      if(k>21.5){ float w=step(22.5,k), z=0.0;
        if(w>0.5){ // the top of a bathing suit in two pieces: two cups drawn to a point, a band behind, a halter to the neck
          float up=29.75+0.5*exp(-pow((ax-1.75)/0.8,2.0))-0.75*exp(-pow(ax/0.55,2.0)), lo=27.86+0.12*cos(ax*1.7), sdw=smoothstep(2.05,3.0,ax); up=mix(up,28.06,sdw); lo=mix(lo,27.34,sdw); float d=fr>0.5 ? max(y-up,lo-y) : abs(y-27.7)-0.36; if(fr>0.5) d=min(d,pfSeg(q,vec2(1.72,30.0),vec2(1.05,33.3))-0.17); d=max(d,(vFd.x-0.5)*0.8);   // (toward the armpit the cups draw in to the width of the band behind, and it passes under the arm, not onto it)
          float in_=pfFill(d,f); c=mix(vSkn,c,in_); ink=max(ink,max(pplStroke(d,P,f),fr*0.5*in_*pplStroke(ax-0.12,P*0.6,f)*step(y,29.6))); if(in_>0.5) return; }                                                               // bare: the collarbones, the chest, the navel; behind, the spine and the shoulder blades
        if(fr>0.5){ c*=pfSkin(x,y,fr,f,ink,1.0)/max(vSkn,vec3(0.01)); ink=max(ink,(1.0-acwDrawn)*(0.3-0.08*w)*pplStroke(x,0.026,f)*smoothstep(22.9,23.6,y)*smoothstep(31.4,29.0,y)); float n=length(vec2(x/0.13,(y-22.5)/0.2)); c*=1.0-0.55*(1.0-smoothstep(0.7,1.2,n)); ink=max(ink,0.6*pplStroke(pfSeg(q,vec2(0.0,22.78),vec2(0.12,22.62)),0.02,f));
          if(w<0.5){ ink=max(ink,(1.0-acwDrawn)*0.26*pplStroke((pfPec(ax,y)-1.0)*1.9,0.03,f)*smoothstep(30.0,28.9,y)*smoothstep(0.35,1.1,ax)*smoothstep(3.6,2.6,ax)); c=mix(c,c*vec3(0.74,0.58,0.56),pfFill(length(vec2(ax-1.95,y-29.35))-0.17,f)*0.85);
            ink=max(ink,0.3*pplStroke(pfSeg(q,vec2(2.9,20.6),vec2(1.9,18.4)),0.024,f)); }
          c*=1.0-0.1*exp(-pow((y-28.15)/0.5,2.0)-pow((ax-1.7)/1.2,2.0))*(1.0-w); }
        else { ink=max(ink,(1.0-acwDrawn)*0.36*pplStroke(x,0.03,f)*smoothstep(21.0,22.5,y)*smoothstep(32.6,31.0,y)); }
        return; }
      if(k>19.5){ c*=mix(vec3(1.0),vec3(0.72,0.575,0.49),smoothstep(-0.25,0.75,L.z)*pfChin(x,y,f)); ink=max(ink,0.45*fr*pplStroke(pfSeg(q,vec2(0.16,32.9),vec2(0.86,34.9)),0.026,f)); return; }   // the neck: the jaw's shade, and the two cords of it
      if(k<10.5){
        if(fr>0.5){ // a jacket: its opening and the shirt in it, lapels with a notch, a tie or a bow, buttons, pockets
          float up=step(26.8,y), t=clamp((y-26.8)/6.8,0.0,1.0), w=2.05*pow(t,0.9), u=clamp((y-26.8)/4.5,0.0,1.0);
          float e=y<31.3 ? 1.65*pow(u,0.72) : y<31.52 ? mix(1.65,0.85,(y-31.3)*4.5) : mix(1.35,0.95,clamp((y-31.52)*0.5,0.0,1.0)), dO=(ax-w)*0.95, dL=(ax-w-e)*0.95;
          c=mix(c,c*0.84,pfFill(dL,f)*up); float inO=pfFill(dO,f)*up; c=mix(c,CRM,inO);
          ink=max(ink,up*max(pplStroke(dL,P*1.15,f),pplStroke(dO,P,f))); ink=max(ink,pplStroke(pfSeg(q,vec2(1.42,30.95),vec2(2.28,31.42)),P*0.8,f)*(1.0-inO));
          float bow=step(1.5,vFc.x)*step(vFc.x,2.5), kn=max(abs(y-32.28)-0.42,ax-mix(0.28,0.46,clamp((y-31.9)/0.84,0.0,1.0))), bl=max(y-31.95,ax-(0.25+0.38*clamp((31.9-y)/4.2,0.0,1.0)));
          float dT=bow>0.5 ? min(max(ax-1.18,abs(y-32.25)-(0.12+0.36*smoothstep(0.1,0.95,ax))),max(ax-0.2,abs(y-32.25)-0.27)) : min(kn,bl), inT=pfFill(dT,f)*inO;
          if(vFc.y>3.5) tr=mix(tr,tr*0.45+vec3(0.22,0.2,0.16),step(0.6,fract((x+y)*0.8)));
          c=mix(c,tr,inT); ink=max(ink,inO*pplStroke(dT,P*0.8,f)); if(bow>0.5) for(float b=0.0;b<3.0;b+=1.0){ float d=length(vec2(x,y-31.0+1.35*b))-0.1; c=mix(c,CRM*0.55,pfFill(d,f)*inO); }
          ink=max(ink,inO*(1.0-inT)*max(pplStroke(pfSeg(q,vec2(0.3,32.9),vec2(1.08,31.75)),P*0.8,f),pplStroke(pfSeg(q,vec2(1.08,31.75),vec2(1.95,33.6)),P*1.3,f)));
          float x0=0.24+1.8*pow(clamp((21.4-y)/3.0,0.0,1.0),2.0); ink=max(ink,(1.0-up)*pplStroke(x-x0,P,f));
          for(float b=0.0;b<3.0;b+=1.0){ float d=length(vec2(x+0.3,y-26.2+2.25*b))-0.2; c=mix(c,c*0.42,pfFill(d,f)); ink=max(ink,0.8*pplStroke(d,P*0.6,f)); }
          if(h>0.42){ float pk=29.55+0.55*(1.0-abs(fract((x-2.42)*1.05+0.02*y)*2.0-1.0)), d=max(max(2.42-x,x-3.37),max(29.3-y,y-pk)); c=mix(c,CRM,pfFill(d,f)); ink=max(ink,pplStroke(d,P*0.6,f)); }
          ink=max(ink,pplStroke(pfSeg(vec2(x,y),vec2(2.25,29.2),vec2(3.55,29.42)),P*1.3,f));
          ink=max(ink,max(pplStroke(pfSeg(q,vec2(1.8,21.95),vec2(3.75,21.6)),P*1.2,f),0.6*pplStroke(pfSeg(q,vec2(1.88,21.1),vec2(3.75,20.75)),P*0.7,f)));
          ink=max(ink,0.4*pplStroke(pfSeg(q,vec2(2.72,28.3),vec2(2.5,22.4)),P*0.6,f)); }
        else { ink=max(ink,max(0.75*pplStroke(x,P*(y<20.8 ? 1.5 : 0.7),f)*step(y,32.7),pplStroke(y-32.95-0.05*ax*ax,P,f)*step(ax,2.6))); }
        return; }
      if(k<11.5 || (k>14.5 && k<15.5)){ // a frock's round neck with its worked band; a fitted top's
        float fk=step(k,11.5), d=pfOval(x,y,mix(2.55,2.78,fk),mix(0.75,2.2,smoothstep(-0.9,0.9,L.z))), s=pfFill(d,f), band=pfFill(abs(d-0.2)-0.17,f)*fk, a=atan(x/2.78,(33.9-y)/2.2);
        if(h>0.45){ c=mix(c,tr,band); float o=length(vec2((fract(a*7.0)-0.5)*0.42,d-0.2))-0.075; c=mix(c,CRM,pfFill(o,f)*fk*fr); ink=max(ink,0.7*fk*pplStroke(d-0.37,P*0.7,f)); }
        else if(fk>0.5 && fr>0.5){ float g=min(abs(ax-0.32),abs(ax-0.86)); ink=max(ink,0.6*pplStroke(g,P*0.7,f)*smoothstep(27.6,28.6,y)*step(0.0,d)); ink=max(ink,0.6*pplStroke(d-0.3,P*0.6,f)); }
        c=mix(c,pfSkin(x,y,fr,f,ink,s),s); ink=max(ink,pplStroke(d,P*1.1,f)); if(fk<0.5) ink=max(ink,0.4*pfGather(x,y,fr,h,f));
        if(fk<0.5){ float g=abs(dot(vec2(x+2.4,y-33.4),vec2(0.9157,0.4019)))-0.26; c=mix(c,dk,pfFill(g,f)); ink=max(ink,pplStroke(g,P*0.9,f)); }
        return; }
      if(k<12.5){ // a T-shirt: a ribbed neck; stripes, a band or an emblem on some; a pack's straps on others (from far; near to they are made)
        if(h<0.2) c=mix(c,tr,pfFill((abs(fract(y/1.9)-0.5)-0.25)*1.9,f)*step(y,31.6)); else if(h<0.36){ c=mix(c,tr,pfFill(abs(y-28.6)-0.85,f)); c=mix(c,CRM,pfFill(abs(abs(y-28.6)-1.15)-0.1,f)); }
        else if(h<0.56 && fr>0.5){ float r=length(vec2(x,y-28.7)), g=y-28.35-0.22*sin(x*2.6); c=mix(c,tr,pfFill(r-1.75,f)); c=mix(c,CRM,pfFill(max(length(vec2(x,y-28.9))-0.72,-g),f)); c=mix(c,CRM,pfFill(max(r-1.5,min(abs(g+0.25)-0.08,abs(g+0.62)-0.08)),f)); }
        float d=pfOval(x,y,1.95,mix(0.55,1.3,smoothstep(-0.8,0.8,L.z))), s=pfFill(d,f); c=mix(c,c*0.87,pfFill(abs(d-0.17)-0.17,f)); c=mix(c,pfSkin(x,y,fr,f,ink,s),s); ink=max(ink,max(pplStroke(d,P,f),0.6*pplStroke(d-0.34,P*0.6,f)));
        if(vFc.w>0.5 && fr>0.5 && acwDrawn<0.02){ float g=abs(ax-2.58-0.032*pow(max(30.8-y,0.0),2.0))-0.36; g=max(g,25.0-y); c=mix(c,dk,pfFill(g,f)); ink=max(ink,pplStroke(g,P*0.9,f)); }
        return; }
      if(k<14.5 || k>18.5){ // tank top, sundress, bathing suit: cut low, and cut away at the arms
        float sd=step(13.5,k)*step(k,14.5), bt=step(18.5,k), d=pfOval(x,y,sd>0.5 ? 2.2 : 2.12,mix(mix(1.6,2.9,max(sd,bt)),mix(3.05,3.5,bt),smoothstep(-0.7,0.7,L.z))), a=mix(mix(2.76,2.66,sd),3.1,bt)+1.7*pow(clamp((31.4-y)/3.2,0.0,1.0),2.0), g=(a-ax)*0.9*step(28.2,y)+9.0*step(y,28.2);
        float s=max(pfFill(d,f),pfFill(g,f)); c=mix(c,pfSkin(x,y,fr,f,ink,pfFill(d,f)),s); ink=max(ink,max(pplStroke(d,P,f)*step(ax,a),pplStroke(g,P,f)*step(0.0,d)));
        ink=max(ink,0.5*max(pplStroke(d-0.26,P*0.5,f)*step(ax,a-0.2),0.0)); if(bt<0.5) ink=max(ink,(1.0-s)*pfGather(x,y,fr,h,f)*mix(0.45,0.8,sd)); return; }
      if(k<16.5){ // a hoodie: its pocket, its strings, its ribbed hem
        if(fr>0.5){ float d=max(max(y-23.1,19.7-y),ax-mix(2.95,1.5,clamp((y-20.8)/2.3,0.0,1.0))); c=mix(c,c*0.92,pfFill(d,f)); ink=max(ink,pplStroke(d,P,f)); float g=pfSeg(q,vec2(0.5,33.2),vec2(0.74,30.1))-0.085; c=mix(c,CRM,pfFill(g,f)); ink=max(ink,0.8*pplStroke(g,P*0.6,f)); }
        ink=max(ink,0.8*pplStroke(y-19.1,P*0.8,f)); return; }
      if(k<17.5){ // a windbreaker: its zip, a yoke, slanted pockets
        if(fr>0.5){ c=mix(c,CRM,pfFill(ax-0.09,f)); ink=max(ink,0.8*pplStroke(ax-0.13,P*0.6,f)); ink=max(ink,pplStroke(pfSeg(q,vec2(2.1,23.0),vec2(3.0,20.5)),P*1.2,f)); }
        ink=max(ink,max(0.7*pplStroke(y-30.3-0.05*ax*ax,P*0.7,f),0.8*pplStroke(y-19.1,P*0.8,f))); return; }
      if(fr>0.5){ // a cardigan, open over a blouse
        float w=0.6+1.25*smoothstep(27.0,33.4,y)+0.3*smoothstep(24.0,20.0,y), d=(ax-w)*0.96; c=mix(c,c*0.86,pfFill(d-0.36,f)); c=mix(c,CRM,pfFill(d,f)); ink=max(ink,max(pplStroke(d,P,f),0.6*pplStroke(d-0.36,P*0.6,f)));
        float in_=pfFill(d,f); ink=max(ink,in_*max(0.6*pplStroke(x,P*0.6,f)*step(y,31.6),max(pplStroke(pfSeg(q,vec2(0.05,32.3),vec2(0.95,31.3)),P*0.8,f),pplStroke(pfSeg(q,vec2(0.95,31.3),vec2(1.7,32.9)),P*0.8,f))));
        float by=y-22.0, bn=length(vec2(x-w-0.18,(fract(by/2.3)-0.5)*2.3))-0.13; c=mix(c,CRM*0.8,pfFill(bn,f)*step(y,30.5)); ink=max(ink,pplStroke(max(max(q.y-22.6,20.3-q.y),abs(ax-2.7)-0.85),P*0.8,f)); } }

    // A TELEPHONE. Its face: black glass to the edge, and what they are looking at, lit: a page of pictures, a talk in bubbles, a
    // map, or a film; its back: a plain colour, and the lenses on their little island in the corner. (L.y runs across it, L.z up it)
    void pplTel(vec4 L, inout vec3 c, inout float scr){ float ax=abs(L.x), m=step(3.42,ax), fx=ax-mix(3.24,3.88,m), U=L.y-16.55, V=L.z-0.55, f=max(0.7*length(vec2(fwidth(U),fwidth(V))),0.004), h=floor(vFc.z*97.0+0.5)/97.0;
      vec2 q=abs(vec2(U,V))-vec2(0.83-0.3,1.72-0.3); float edge=length(max(q,0.0))+min(max(q.x,q.y),0.0)-0.3;
      if(fx<-0.06){ c=vec3(0.012,0.012,0.016); float in_=pfFill(edge+0.075,f); vec3 s=vec3(0.93,0.95,0.98);
        if(h<0.4){ s=mix(s,vec3(0.99,0.62,0.32),pfFill(abs(V-0.38)-0.62,f)); s=mix(s,vec3(0.96,0.36,0.34),pfFill(abs(V-0.02)-0.26,f)); s=mix(s,vec3(0.12,0.32,0.46),pfFill(abs(V+0.12)-0.13,f)); s=mix(s,vec3(1.0,0.93,0.6),pfFill(length(vec2(U-0.15,V-0.3))-0.2,f)); s=mix(s,vec3(0.9,0.2,0.3),pfFill(length(vec2(U+0.55,V+0.42))-0.08,f)); s=mix(s,vec3(0.45,0.47,0.52),pfFill(max(abs(U+0.1)-0.5,min(abs(V+0.66)-0.035,abs(V+0.82)-0.035)),f)); s=mix(s,vec3(0.3,0.5,0.75),pfFill(length(vec2(U+0.52,V-1.22))-0.11,f)); }
        else if(h<0.72){ float r=floor((V+1.4)/0.42), v=fract((V+1.4)/0.42)*0.42-0.21, sd=mod(r+floor(h*31.0),3.0)<1.5 ? -1.0 : 1.0, w=0.26+0.2*pplHash(r+h*7.0); s=vec3(0.97); s=mix(s,sd>0.0 ? vec3(0.16,0.5,0.96) : vec3(0.62,0.65,0.7),pfFill(max(abs(U-sd*(0.66-w))-w+0.1,abs(v)-0.05)-0.08,f)*step(-1.05,V)*step(V,1.1)); }
        else if(h<0.88){ s=vec3(0.86,0.91,0.84); float a=abs(U*0.8+V*0.35-0.1), b=abs(U*0.4-V*0.7+0.2), d=abs(U*0.9+V*0.12+0.45); s=mix(s,vec3(0.55,0.76,0.95),pfFill(0.9-V-0.4*U,f)*0.0+pfFill(V-U*0.3-1.6,f)*0.0+pfFill(-V-0.85+0.2*sin(U*4.0),f)); s=mix(s,vec3(1.0),pfFill(min(a,min(b,d))-0.055,f)); s=mix(s,vec3(0.16,0.45,0.95),pfFill(a-0.03,f)*step(-0.3,V)); s=mix(s,vec3(0.9,0.2,0.2),pfFill(length(vec2(U-0.1,V-0.5))-0.13,f)); }
        else { s=mix(vec3(0.1,0.13,0.2),vec3(0.9,0.55,0.4),smoothstep(-0.7,0.9,V)); s=mix(s,vec3(0.85,0.6,0.45),pfFill(length(vec2(U*1.15,V-0.25))-0.34,f)); s=mix(s,vec3(0.25,0.14,0.1),pfFill(max(length(vec2(U*1.15,V-0.36))-0.38,0.4-V),f)); s=mix(s,vec3(0.8,0.2,0.25),pfFill(max(length(vec2(U,V+0.75))-0.62,V+0.12),f)); }
        s=mix(s,vec3(0.02),pfFill(max(abs(U)-0.16,abs(V-1.48)-0.045),f)); c=mix(c,s*0.86,in_); scr=in_; }
      else { c=h<0.35 ? vec3(0.05,0.05,0.06) : h<0.6 ? mix(vTrm,vec3(0.8),0.25) : h<0.8 ? vec3(0.62,0.66,0.7) : vec3(0.52,0.3,0.36);
        if(fx>0.06){ vec2 k=vec2(U-0.4,V-1.24), kq=abs(k)-vec2(0.17); float is=length(max(kq,0.0))+min(max(kq.x,kq.y),0.0)-0.13; c=mix(c,c*0.72,pfFill(is,f)); c=mix(c,c*0.3,pplStroke(is,0.02,f)*0.7); vec2 lq=vec2(abs(k.y)-0.14,k.x-(k.y>0.0?0.12:0.12)); float ln=min(length(vec2(k.x-0.12,abs(k.y)-0.145)),length(k+vec2(0.13,0.0))); c=mix(c,vec3(0.015,0.017,0.025),pfFill(ln-0.115,f)); c=mix(c,vec3(0.3,0.42,0.6),pfFill(length(vec2(ln-0.05))-0.02,f)*0.5); } } }

    // (s is brought to a whole number first: a number handed from corner to corner of a triangle comes with a little noise, and a
    //  dice throw made from it would come out different at every point)
    // THE FACE. Drawn as a line drawing over soft planes: the upper lid heaviest, swelling to its outer corner; a fine crease over
    // it; the brow one tapering stroke; the nose told by its wing and nostril and a little of one side; the mouth by the dark
    // line between the lips. Sizes and set differ from one person to the next (vFd.x is theirs). It blinks, it looks about and
    // at the birds (vFc.xy, .z), it speaks (vFc.w), and it takes the feeling of the moment (vFd.w: -1 cross .. 1 glad).
    float pfFaceH(vec4 L){ float ax=abs(L.x), y=L.y; vec2 e=vec2(ax-0.84,y-37.5), m=vec2(L.x,y-35.8), n=vec2(L.x,y-35.4), b=vec2(ax-1.28,y-36.98), o=vec2(ax-0.8,y-38.2);
      return -0.13*exp(-e.x*e.x*4.0-e.y*e.y*10.0)+0.055*exp(-m.x*m.x*4.0-m.y*m.y*45.0)-0.05*exp(-n.x*n.x*5.0-n.y*n.y*60.0)+0.07*exp(-b.x*b.x*4.5-b.y*b.y*9.0)+0.045*exp(-o.x*o.x*2.4-o.y*o.y*22.0); }
    void pplFace(vec4 L, float cd, inout vec3 c, inout float ink){ if(L.w<20.5 || L.w>21.5 || L.z<0.2) return;
      float x=L.x, y=L.y, ax=abs(x), sd=x<0.0 ? -1.0 : 1.0, f=max(0.7*length(vec2(fwidth(x),fwidth(y))),0.004), s=floor(vFd.x*61.0+0.5)/61.0, who=floor(vFd.y+0.5), old=vFd.z, mood=vFd.w, far=1.0-smoothstep(200.0,380.0,cd);
      float fem=step(0.5,who)*step(who,1.5), kid=step(1.5,who)*step(who,2.5), r1=pplHash(s*31.0+1.0), r2=pplHash(s*47.0+2.0), r3=pplHash(s*59.0+3.0), r4=pplHash(s*71.0+4.0), r5=pplHash(s*83.0+5.0); vec3 sk=c, hr=mix(vTrm*0.38,vec3(0.32,0.31,0.31),old*0.6); vec2 q=vec2(ax,y);
      // the planes: a warmth in the cheeks and the tip of the nose, the sockets, under the lip
      { vec2 b=vec2((ax-1.22)/0.52,(y-36.5)/0.46), n=vec2(x/0.34,(y-36.62)/0.26), e=vec2((ax-0.8)/0.62,(y-37.8)/0.3), u=vec2(x/0.42,(y-35.38)/0.1);
        c*=mix(vec3(1.0),vec3(1.1,0.72,0.66),exp(-dot(b,b))*(0.32+0.34*fem+0.3*kid)+0.3*exp(-dot(n,n))); c*=1.0-0.17*exp(-dot(e,e))-0.16*exp(-dot(u,u)); if(who<0.5 && r5>0.62) c*=mix(vec3(1.0),vec3(0.84,0.87,0.92),0.6*smoothstep(36.2,35.5,y)); }
      // the eyes (green and blue ones only in the paler faces; the darker the skin the surer they are brown)
      float ex=0.86+0.05*(r1-0.5), ey=37.46, ew=0.46*(1.0+0.12*(r2-0.5)+0.09*fem+0.1*kid), tilt=0.02+0.08*r3+0.03*fem, shk=step(7.0,vFc.z), dzy=step(3.0,vFc.z)-shk, lid=vFc.z-4.0*dzy-8.0*shk; vec2 e=vec2((ax-ex)/ew,0.0); e.y=y-ey-tilt*e.x; float Q=1.0-e.x*e.x, Qp=max(Q,0.001);
      float A=(0.178+0.055*fem+0.09*kid+0.05*(r4-0.5))*max(lid,0.0), up=A*pow(Qp,0.55)*(1.0-0.1*e.x), lo=-(0.13+0.03*r1)*pow(Qp,0.8)*mix(0.25,1.0,clamp(lid,0.0,1.0))*(1.0+0.9*shk+0.5*dzy), sl=A*1.1*abs(e.x)*pow(Qp,-0.45)/ew, dU=(e.y-up)/sqrt(1.0+sl*sl), on=step(0.0,Q);
      float inE=pfFill(max(dU,lo-e.y),f)*on; if(inE>0.0){ vec2 g=vec2(x-sd*ex-0.17*vFc.x,y-ey-0.015-0.08*vFc.y)*(1.0+0.75*shk); float r=length(g)+9.0*dzy; float lt=smoothstep(0.16,0.42,dot(vSkn,vec3(0.3,0.59,0.11))), bt=mix(1.01,0.5,lt); vec3 ir=r5<bt ? vec3(0.13,0.055,0.025)*(0.75+0.5*r1) : r5<0.5*(1.0+bt) ? vec3(0.12,0.15,0.07) : vec3(0.11,0.155,0.20), w=vec3(0.80,0.76,0.70)*(1.0-0.5*smoothstep(up-0.16,up,e.y))*(1.0-0.2*smoothstep(0.5,1.0,abs(e.x)));
        // (struck out of a dive, g_slam.js: at the blow the eyes are as wide as they go and the iris a dot in them; dazed there is none, only a line that winds inward and goes round, each eye its own way)
        if(dzy>0.5){ vec2 k=vec2(x-sd*ex,y-ey-0.03); w=mix(w*1.12,vec3(0.02,0.018,0.03),pfFill(abs(fract(length(k)/0.12+atan(k.y,k.x*sd)/6.28318-uT*0.85)-0.5)*0.12-0.022,f)); }
        w=mix(w,ir*0.35,pfFill(r-0.205,f)); w=mix(w,ir*(1.0+1.6*smoothstep(0.1,-0.16,g.y)),pfFill(r-0.17,f)); w=mix(w,vec3(0.012,0.01,0.014),pfFill(r-0.085,f)); w=mix(w,vec3(0.95),pfFill(length(g-vec2(-0.075,0.085))-0.045+9.0*dzy,f)); c=mix(c,w,inE); }
      ink=max(ink,on*pplStroke(dU,(0.032+0.036*smoothstep(-0.9,1.0,e.x))*(1.0+0.6*fem),f)); if(fem>0.5) ink=max(ink,pplStroke(pfSeg(vec2(e.x*ew,e.y),vec2(0.92*ew,0.02),vec2(1.2*ew,0.11*max(lid,0.2)+0.03)),0.026,f)*step(0.6,e.x));
      ink=max(ink,far*on*0.6*pplStroke(e.y-up-0.115-0.03*fem,0.013,f)*smoothstep(0.05,0.35,Q)); ink=max(ink,far*on*(0.28+0.25*fem)*pplStroke(e.y-lo,0.011,f)*smoothstep(-0.5,0.7,e.x)); ink=max(ink,far*on*0.5*old*pplStroke(e.y-lo+0.15,0.011,f)*smoothstep(0.1,0.5,Q));
      // the brows
      { float t=(ax-0.34)/(1.14+0.1*r2), T1=clamp(t,0.0,1.0), by=ey+0.56+0.1*fem+0.1*r1+0.17*sin(T1*2.3)-0.1*T1+0.3*(max(lid,1.0)-1.0)-0.16*max(-mood,0.0)*(1.0-1.6*T1)+0.05*max(mood,0.0), th=(0.065+0.05*r4+(who<0.5||who>2.5 ? 0.065 : 0.03)-0.03*kid)*(1.0-0.82*T1)*smoothstep(0.0,0.16,t);
        float b=step(0.0,t)*step(t,1.0)*pfFill(abs(y-by)*0.93-th,f); c=mix(c,hr,b*0.94*(1.0-0.45*kid)); }
      // the nose
      { vec2 n=vec2((ax-0.17)/0.095,(y-36.35-0.2*(ax-0.17))/0.05); c=mix(c,sk*0.24,far*pfFill((length(n)-1.0)*0.05,f)*0.85); ink=max(ink,far*0.75*pplStroke(length(vec2(ax-0.2,y-36.5))-0.165,0.014,f)*smoothstep(0.24,0.34,ax)*smoothstep(36.68,36.5,y));
        ink=max(ink,far*0.26*pplStroke(pfSeg(vec2(x,y),vec2(0.3,37.85),vec2(0.17,37.1)),0.016,f)); }
      // the mouth
      { float o=vFc.w, mw=0.52+0.13*r2+0.04*fem-0.07*kid+0.05*max(mood,0.0)-0.08*o, m=x/mw, Qm=max(1.0-m*m,0.0), b=35.87+0.105*mood*(m*m-0.25)-0.02*o+0.075*dzy*sin(x*6.5+uT*2.6), yu=b+(0.115+0.055*r4+0.03*fem)*pow(Qm,0.7)*(1.0-0.3*exp(-m*m*46.0))+o*0.09*Qm, yl=b-(0.15+0.08*r3+0.03*fem)*pow(Qm,0.75)-o*0.36*Qm, im=step(abs(m),1.0);
        vec3 lp=mix(sk*vec3(0.80,0.56,0.53),fem>0.5 ? mix(sk*vec3(0.78,0.40,0.40),vec3(0.46,0.035,0.055),mix(0.55*r5*r5,0.75+0.25*r5,uLip)) : sk*vec3(0.80,0.56,0.53),0.9); float il=im*pfFill(max(y-yu,yl-y),f);
        vec3 lc=lp*(y<b ? 1.16 : 0.82); lc+=0.12*exp(-pow((x+0.08)/0.2,2.0)-pow((y-b+0.1+0.2*o)/0.035,2.0)); c=mix(c,lc,il);
        float yt=b+o*0.075*Qm, yb=b-o*0.33*Qm, g=im*pfFill(max(y-yt,yb-y),f)*step(0.04,o); c=mix(c,vec3(0.075,0.012,0.02),g); c=mix(c,vec3(0.80,0.76,0.70),g*pfFill(yt-0.11*o*Qm-0.01-y,f)*step(abs(m),0.8));
        ink=max(ink,im*(1.0-g)*pplStroke(y-b,0.012+0.02*pow(Qm,0.5)*(1.0-0.4*exp(-m*m*30.0)),f)*(1.0-smoothstep(0.04,0.3,o))); ink=max(ink,0.7*pplStroke(length(vec2(ax-mw,y-(35.87+0.079*mood-0.02*o)))-0.01,0.02,f));
        ink=max(ink,far*(0.55*old+0.3*max(mood,0.0)+0.4*o)*(0.8-0.35*fem)*pplStroke(pfSeg(q,vec2(0.44,36.42),vec2(0.88,35.86)),0.016,f)*smoothstep(35.8,36.2,y)); }
      ink=max(ink,far*0.4*smoothstep(0.35,1.0,old)*max(pplStroke(y-38.95-0.05*cos(x*2.2),0.013,f),pplStroke(y-39.25-0.05*cos(x*2.0),0.013,f))*smoothstep(1.2,0.7,ax)); ink=max(ink,far*0.5*max(-mood-0.2,0.0)*pplStroke(pfSeg(q,vec2(0.13,37.95),vec2(0.17,38.3)),0.014,f));
      if(who>2.5){ float t=ax/0.74, cu=step(0.6,r3), ym=36.13-0.15*t*t+0.3*cu*smoothstep(0.7,1.15,t)*t, th=(0.1+0.03*r1)*(1.0-0.85*min(t*t,1.0))*smoothstep(0.0,0.09,ax); c=mix(c,hr*0.8,step(t,1.12)*pfFill(abs(y-ym)-th,f)); } }

    // THE FLESH UNDER THE SKIN (the steward's picture of 2026-12-24: the same twelve sitters with their muscles modelled softly). A height
    // for each place on the bare body at rest, laid out by the bones and muscles of the study figure; the light is turned by its slope
    // (pplBump), so it costs no triangles. st: how much of it shows on this person (lean and grown, much; stout, a woman, a child, little).
    float pfG(float v, float w){ v/=w; return exp(-v*v); }
    float pfW(float a, float b, float s, float y){ return smoothstep(a-s,a+s,y)*smoothstep(b+s,b-s,y); }                       // (from a to b, with soft ends)
    // (how far the skin stands out here, for the light to turn on: the same sum the points were moved by, PPL_FLESH. L the place at rest, B: x how
    //  far it goes with the arm, 2 for a leg; y a woman; z how far the elbow or the knee is bent; w how much of the relief shows. M: the arm on this side)
    float pplFlesh(vec4 L, vec4 B, vec4 M){ if(B.w<0.01 || L.w>20.5 && L.w<21.5) return 0.0; float fem=step(0.5,B.y)*step(B.y,1.5);
      return B.x>1.5 ? acwFleshL(L.xyz,fem,B.w,B.z) : acwFleshU(L.xyz,B.x,fem,B.w,M,B.z); }

    // HAIR, in locks: flat ribbons of a few near tones laid side by side, each with its line, all of them running in one long
    // wave from the crown down; a flat plane of light goes across them where the head turns to the sky. (mul: the tone of the lock)
    // (a lock of long hair, e3_figure.js: L.x is how far across it the point is, L.w how light the lock is; strands along it, some of them
    //  fading out, and a gleam where it turns)
    float pplLock(vec4 L, float d, out float mul){ float far=1.0-smoothstep(170.0,300.0,d), j=L.w-28.0, u=L.x+0.16*sin(L.y*1.3+j*2.0), g=sin(L.y*1.05+j*1.7+L.z*0.6); mul=mix(1.0,(0.82+0.10*j)*(1.0+0.42*smoothstep(0.35,1.0,g-0.22*u*u-0.16*sin(u*13.0+j*4.0))),far); if(far<=0.0) return 0.0;
      float w=fwidth(L.x), r=0.0; for(float i=0.0;i<5.0;i+=1.0){ float s=sin(L.y*0.6+i*2.1+j*1.3); r=max(r,pplStroke(u-(i-2.0)*0.34-0.05*sin(L.y*0.9+i*1.7),0.022+0.035*max(s,0.0),w)*smoothstep(-0.8,0.0,s)*(0.55+0.45*sin(i*2.4+j))); }
      return r*far*(1.0-smoothstep(0.25,0.6,w)); }
    // SHORT HAIR ENDS IN TIPS, and not at a ruled edge: at the brow, before the ear in a sideburn, round the ear, at the nape. Each lock
    // comes to a point and leans back a little; between two of them the skin shows. (T: how far down from the crown, d: how far round from the
    // brow. What lies past the end of its lock is cut away.)
    bool pplTips(vec4 L){ float T=(L.w-2.0)*6.5; if(T<0.85) return false; float d=abs(atan(L.x,(L.z+0.04)/1.2)), v=d*4.4-1.15*T+(L.x>0.0 ? 0.37 : 0.0)+0.34*sin(d*6.1+(L.x>0.0 ? 1.3 : 4.0)), g=abs(2.0*fract(v)-1.0), q=pplHash(floor(v)+(L.x>0.0 ? 3.0 : 11.0));
      float brow=1.14-0.09*smoothstep(0.25,0.72,d), side=mix(mix(1.93,1.55,smoothstep(1.20,1.33,d)),2.17,smoothstep(1.62,2.02,d)), burn=smoothstep(-0.012,0.012,d-0.94-0.10*smoothstep(1.15,1.9,T));
      float end=mix(brow,side,burn), amp=mix(0.17,mix(mix(0.2,0.07,smoothstep(1.18,1.33,d)),0.22,smoothstep(1.65,2.0,d)),burn)*(0.2+1.0*q); return T>end-amp*sqrt(g); }
    float pplHair(vec4 L, float d, out float mul){ mul=1.0; float far=1.0-smoothstep(170.0,300.0,d); if(far<=0.0) return 0.0; float u, w, sc, lt;
      if(L.w<2.5){ vec3 q=L.xyz-vec3(0.0,37.6,-0.1); float r=length(q.xz), a=atan(q.x,q.z); if(abs(a)>3.05) return 0.0; sc=6.28318*r/15.0; u=a*15.0/6.28318+0.5+0.34*sin(q.y*1.35+a*1.6)+0.12*sin(q.y*3.3-a*3.0); w=smoothstep(0.35,1.2,r); lt=(q.y-1.35-0.22*sin(a*5.0+1.0))/0.34; }
      else { u=L.x*1.7+0.5+0.42*sin(L.y*0.62+L.x*0.4)+0.15*sin(L.y*1.7+1.0); sc=1.0/1.7; w=1.0; lt=(fract(L.y*0.16+0.1*sin(L.x*2.0))-0.5)/0.13; }
      float c=floor(u), g=fract(u), j=pplHash(c+3.0); float v=u*5.0+0.9*sin(L.y*0.8+c*1.7), vs=pplHash(floor(v)+17.0), fv=fwidth(v), fine=1.0-smoothstep(0.22,0.5,fv);
      mul=mix(1.0,(0.84+0.16*j)*(1.0+0.16*(vs-0.5)*fine)*(1.0+(0.34+0.4*vs*fine)*exp(-1.1*pow(max(abs(lt)-0.35*j,0.0),2.0))),far*w);   // (the gleam lies softly across the locks, stronger on one strand than the next)
      float len=0.55+0.45*sin(c*2.4+L.y*0.9), dist=min(g,1.0-g)*sc, st=smoothstep(0.1,0.75,sin(L.y*(0.9+0.5*vs)+vs*21.0+c));                             // (between two locks a line that swells; within them hairs, each only part of the way)
      return max(pplStroke(dist,0.012+0.034*len,fwidth(u)*sc)*0.85, 0.42*fine*st*pplStroke((fract(v)-0.5)*sc/5.0,0.012,fv*sc/5.0))*w*far; }
  `;
