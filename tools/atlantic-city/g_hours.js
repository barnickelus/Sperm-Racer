  // ---------- THE TOWN KEEPS HOURS ("city details, npc behavioral patterns, and city lighting": the steward, 1 January 2027) ----------
  // Until now the night was one picture from dusk to dawn: the same windows lit at ten and at four, every shop bright, every sign on, and
  // the cars going about with their lamps out. Now the windows come on one by one as it gets dark, in lights of their own, and go out one
  // by one as people go to bed; the shops shut, each at its moment, with a blind in the old years and a roll-down gate later, and open
  // again in the morning; most of the signs go off after them; the cars have lamps, before and behind; the avenues have light from their
  // lamps and their windows; and the fireworks are a show at an hour, with people who stop for it, where they used to go off all night.
  // All of it is a few numbers by the clock that the walls' own paint reads: nothing more is drawn for it, but for the cars' lights (one
  // thing for all of them).
  //   acwHrs: how many of the windows are lit, of the shops open, of the signs on; and the sort of year (0 old, 1 1987, 2 the winter of 2027)
  const HRS={ acwHrs:{value:new T.Vector4(0.6,1,1,0)} };
  const HRS_LINE=(S,h)=>{ let i=0; while(i<S.length-2 && h>=S[i+1][0]) i++; return lerp(S[i][1], S[i+1][1], clamp((h-S[i][0])/(S[i+1][0]-S[i][0]),0,1)); };
  const HRS_WIN=[[0,0.3],[1,0.2],[2,0.13],[3.4,0.07],[4.8,0.09],[5.8,0.2],[7,0.34],[9,0.2],[15.5,0.24],[17.5,0.44],[19.5,0.66],[21.6,0.62],[22.8,0.46],[24,0.3]];
  // when the last shops shut: late on a summer's night, earlier in the fall, early in the winter of 2027 (the errands use the same hours: g_walks.js)
  const shopShuts=()=>TODAY() ? 20.5 : Y87() ? 23 : FALL() ? 22 : 22.6, shopOpens=()=>TODAY() ? 9.4 : 8;
  function shopShare(h){ const C=shopShuts(), O=shopOpens(), lo=Y87() ? 0.2 : TODAY() ? 0.1 : 0.12; return h>=O+0.9 && h<C-0.3 ? 1 : h>=C-0.3 && h<C+0.6 ? lerp(1,lo,(h-C+0.3)/0.9) : h>=O-0.3 && h<O+0.9 ? lerp(lo,1,(h-O+0.3)/1.2) : lo; }
  const shopOpenNow=()=>shopShare(W.hour)>0.55;
  // (is this one shut? by the same number its window goes by, c_build.js: the bay it stands in)
  const bayNo=x=>{ const k=((Math.floor(x/70)+194)%97+97)%97, v=k*k*0.1731+k*0.377; return v-Math.floor(v); };
  // a window of a house or a hotel: is there light in it, and what light. h: its own number, 0 to 1; cell: where it is
  const HRS_GLSL=`uniform vec4 acwHrs;
  float acwBay(float u){ float k=mod(floor(u/70.0)+194.0,97.0); return fract(k*k*0.1731+k*0.377); }
  float acwLitWin(float h, vec2 cell){ float k=h*0.86+0.14*bwH(cell+floor(uT/31.0+h*9.0)*1.7); return smoothstep(-0.004,0.004,acwHrs.x-k)*smoothstep(0.16,0.5,uNight); }
  vec3 acwWinCol(float h, float q){ vec3 w=q<0.52 ? vec3(1.0,0.5,0.15) : q<0.8 ? vec3(1.0,0.66,0.28) : q<0.9 ? vec3(1.0,0.38,0.17) : mix(vec3(1.0,0.76,0.44),vec3(0.72,0.86,1.05),min(acwHrs.w,1.0)*0.9);
    if(acwHrs.w>0.5 && q>0.43 && q<0.52){ float t=floor(uT*2.6+h*31.0); w=vec3(0.36,0.52,1.0)*(0.62+0.5*fract(sin(t*12.9898+h*78.2)*43758.5453)); }   // (a television)
    return w*mix(0.7,1.5,fract(h*7.7+q*3.1)); }
  // a shop's blind (the old years) or its roll-down gate: how far down it is over this bay, and its paint. x, y: from the corner of the glass, in units; hh: the glass's height
  float acwShut(float h, float y, float hh){ return step(hh*(1.0-clamp((h-acwHrs.y)/0.05+1.0,0.0,1.0)), hh-y)*step(0.001,(h-acwHrs.y)/0.05+1.0); }
  vec3 acwShutCol(float h, float x, float y){ float n=smoothstep(0.25,0.8,uNight); vec3 c;
    if(acwHrs.w<0.5){ c=mix(vec3(0.16,0.27,0.2), vec3(0.52,0.44,0.29), step(0.55,fract(h*5.3))); c*=0.94+0.06*sin(x*0.9+h*20.0); return mix(c, c*0.34+vec3(0.1,0.06,0.02)*step(0.5,fract(h*23.0)), n); }   // (here and there a lamp is left on behind it)
    float r=fract(y/3.1), fw=fwidth(y)/3.1; c=mix(vec3(0.36,0.38,0.4), vec3(0.5,0.5,0.49), step(0.5,fract(h*9.1))); c*=mix(mix(0.72,1.12,smoothstep(0.0,0.75,r)*(1.0-smoothstep(0.88,1.0,r))), 0.95, smoothstep(0.25,0.7,fw)); return mix(c, c*0.3, n); }\n`;
  function hoursTick(dt){ const h=W.hour, v=HRS.acwHrs.value, old=!NOW(), C=shopShuts();
    v.set(HRS_LINE(HRS_WIN,h)*(TODAY() ? 0.82 : 1), shopShare(h)*1.06, h>=6 && h<C ? 1 : h>=C && h<C+1.3 ? lerp(1,Y87()?0.42:0.26,(h-C)/1.3) : h<5.4 || h>=C ? (Y87()?0.42:0.26) : 1, old ? 0 : Y87() ? 1 : 2);
    carLightTick(); fireTick(dt); shutLook(dt); dogsTick(dt); stepsTick(); }

  // ---------- THE CARS' LAMPS ----------
  // One thing drawn for everything on wheels: for each, the light its lamps throw on the road before it, a soft glow at each lamp, which
  // is bright for whoever is before the car and gone from behind, and the red ones at the back the other way round. In the old years a pair
  // of yellow lamps and one small red one; in 1987 and after, whiter ones and two red ones, wide apart.
  const CARL={ m:null, L:null };
  function carLights(){ CARL.m=null; const L=[], add_=(a,f)=>{ for(const c of a||[]) L.push([c,f]); }; const old=!NOW();
    add_(W.cars, old ? {x:10.8,y:25,z:38,t:38,s:1,one:1} : {x:14,y:16,z:49,t:50,s:1,one:0}); add_(W.trolleys, {x:0,y:29,z:118,t:0,s:1.1,one:1}); add_(W.jitneys, {x:13,y:17,z:61,t:61,s:1,one:0});
    if(!L.length) return; CARL.L=L; const P=[], K=[], I=[], quad=(k,s)=>{ const n=P.length/3; for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ P.push(a,0,b); K.push(k,s); } I.push(n,n+1,n+2,n,n+2,n+3); };
    quad(0,0); quad(1,-1); quad(1,1); quad(2,-1); quad(2,1);
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('aK',new T.Float32BufferAttribute(K,2)); g.setIndex(I); g.instanceCount=L.length;
    const at=new T.InstancedBufferAttribute(new Float32Array(L.length*4),4), sz=new T.InstancedBufferAttribute(new Float32Array(L.flatMap(([c,f])=>[f.x,f.y,f.z,f.t])),4), ex=new T.InstancedBufferAttribute(new Float32Array(L.flatMap(([c,f])=>[f.one,f.s])),2); at.setUsage(T.DynamicDrawUsage); g.setAttribute('aAt',at); g.setAttribute('aSz',sz); g.setAttribute('aEx',ex); CARL.at=at;
    const warm=old ? [1,0.72,0.34] : Y87() ? [1,0.86,0.6] : [0.86,0.94,1];
    const m=new T.Mesh(g, new T.ShaderMaterial({ uniforms:{uOp:{value:0}, uC:{value:new T.Vector3(...warm)}, uR:{value:old ? 190 : 260}, uY:{value:MAP.TOWN_Y+1.3}}, transparent:true, blending:T.AdditiveBlending, depthWrite:false, fog:false, side:T.DoubleSide,
      vertexShader:`attribute vec2 aK, aEx; attribute vec4 aAt, aSz; uniform float uR, uY; varying vec3 vK; varying vec2 vQ;
        void main(){ float s=sin(aAt.z), c=cos(aAt.z); vec3 f=vec3(s,0.0,c), r=vec3(c,0.0,-s), o=vec3(aAt.x,uY,aAt.y); vQ=position.xz; vec4 mv; float v=aEx.y;
          if(aK.x<0.5){ float u=position.z*0.5+0.5; mv=viewMatrix*vec4(o+f*(aSz.z+u*uR)+r*position.x*mix(aSz.x+9.0,58.0,u),1.0); v*=aAt.w>0.0 ? 1.0 : 0.72; }
          else { bool b=aK.x>1.5; vec3 p=o+f*(b ? -aSz.w : aSz.z)+r*aK.y*(b && aEx.x>0.5 ? 9.4 : aSz.x)+vec3(0.0,b ? aSz.y*0.74 : aSz.y,0.0), e=cameraPosition-p; float d=length(e), a=dot(e/max(d,1.0),f)*(b ? -1.0 : 1.0);
            v*=smoothstep(-0.05,0.75,a)*(b ? 0.8+0.7*step(aAt.w,0.0) : 1.0); if(b && aEx.x>0.5 && aK.y<0.0 || b && aSz.w<1.0) v=0.0;
            mv=viewMatrix*vec4(p,1.0); mv.xyz*=1.0-min(9.0/max(d,10.0),0.5); mv.xy+=position.xz*max(b ? 5.5 : 13.0, d*(b ? 0.0042 : 0.0062))*(v>0.0 ? 1.0 : 0.0); v*=1.0-smoothstep(3200.0,6400.0,d); }
          vK=vec3(aK.x,v,0.0); gl_Position=projectionMatrix*mv; }`,
      fragmentShader:`uniform vec3 uC; uniform float uOp; varying vec3 vK; varying vec2 vQ;
        void main(){ float a; vec3 c=uC; if(vK.x<0.5){ float u=vQ.y*0.5+0.5, x=vQ.x; a=(exp(-pow((x-0.34)*2.9,2.0))+exp(-pow((x+0.34)*2.9,2.0)))*smoothstep(0.0,0.1,u)*pow(1.0-u,1.5)*(1.0-smoothstep(0.75,1.0,abs(x)))*0.62; }
          else { float d=length(vQ); a=(exp(-d*d*7.0)*0.8+exp(-d*d*60.0)*1.7)*(1.0-smoothstep(0.8,1.0,d)); if(vK.x>1.5) c=vec3(1.0,0.07,0.035); else c=mix(c, vec3(1.0), exp(-d*d*50.0)*0.6); }
          gl_FragColor=vec4(c*a*vK.y*uOp,1.0); }`})); m.name='acw-carglow'; m.frustumCulled=false; m.renderOrder=39; m.visible=false; W.root.add(m); CARL.m=m; }
  // (in a room, between the years and by day there is nothing to light)
  function carLightTick(){ const m=CARL.m; if(!m) return; const n=M_OUT() ? sm(0.22,0.6,Math.max(W.night, 0.8*WX.fog, 0.55*WX.rain)) : 0; m.visible=n>0.02; if(!m.visible) return; m.material.uniforms.uOp.value=n; const a=CARL.at.array, L=CARL.L; let k=0;
    for(const [c] of L){ a[k++]=c.px==null ? 0 : c.px; a[k++]=c.px==null ? 1e5 : c.pz; a[k++]=c.ry||0; const v=c.v||0; a[k++]=v<(c.v0==null ? v : c.v0)-0.25 || v<2 ? 0 : 1; c.v0=v; } CARL.at.needsUpdate=true; }   // (slowing, or standing: the red ones burn brighter)

  // ---------- THE FIREWORKS: a show at its hour, off the end of the Grand Pier ----------
  // On a summer's night, and in the fall of 1987; on Saturdays in the fall of 1929; not in the winter of 2027. The clock goes slower while it
  // lasts. Shells of several sorts, one after another, and a good many at once at the end; each lights the boards and everybody on them.
  const FW={ on:false, t:0, n:0, rk:[], fl:0, c:new T.Color(), last:-999, seen:null, oohT:0, crowd:0, flash:{value:new T.Vector4(0,0,0,0)} }, FW_H=[21.55,22.4];
  const fireYear=()=>!TODAY() && !(Y29() && !fireSat()), fireSat=()=>{ const d=CAL.day; if(!d) return false; const [m,q]=d[0].split('-').map(Number); return new Date(Date.UTC(1929,m-1,q)).getUTCDay()===6; };
  const fireTime=()=>W.hour>=FW_H[0] && W.hour<FW_H[1] && fireYear() && W.night>0.6 && WX.rain<0.2 && WX.fog<0.5 && WX.kind!=='storm' && !wlRM();
  const fireAfter=()=>W.t-FW.last<70;
  const FW_COL=()=>NOW() ? [0xff5a4a,0xffc040,0x58b8ff,0xa8ff70,0xff70d8,0xffffff,0xb080ff] : [0xff6a4a,0xffc850,0xffe8b0,0x8ad8ff,0xa8f080,0xffffff];
  // the sparks: a ring of points that fly by themselves once let go (where each is, is worked out from when it left), and the same points
  // once more where the sea would show them to this eye
  const FWP={ n:0, N:0 };
  function fireBuild(){ const N=FWP.N=W.quality<0.8 ? 1300 : 2400, g=new T.BufferGeometry(), A=(k,n)=>{ const a=new T.BufferAttribute(new Float32Array(N*n),n); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k,a); return a; }; FWP.n=0; FWP.o=A('position',3); FWP.v=A('aV',4); FWP.c=A('aC',4); FWP.t=A('aT',3); for(let i=0;i<N;i++) FWP.t.setXYZ(i,-99,1,0);
    const mk=ref=>{ const m=new T.Points(g, new T.ShaderMaterial({uniforms:{uNow:{value:0}, uS:{value:400}}, transparent:true, blending:T.AdditiveBlending, depthWrite:false, fog:false,
      vertexShader:`attribute vec4 aV, aC; attribute vec3 aT; uniform float uNow, uS; varying vec4 vC;
        void main(){ float a=uNow-aT.x, u=a/aT.y; vC=vec4(0.0); gl_Position=vec4(2.0,2.0,2.0,1.0); gl_PointSize=1.0; if(u<0.0 || u>1.0) return; float k=aT.z; vec3 p=position+aV.xyz*(k>0.0 ? (1.0-exp(-k*a))/k : a); p.y-=0.5*aV.w*a*a;
          float fl=u>0.55 ? 0.55+0.45*sin(uNow*31.0+position.x+aV.x*7.0) : 1.0, br=(1.0-smoothstep(0.45,1.0,u))*fl*(1.0+1.6*exp(-a*9.0)); ${ref ? `if(p.y<20.0) return; float q=cameraPosition.y/(cameraPosition.y+p.y); vec3 w=vec3(cameraPosition.x+(p.x-cameraPosition.x)*q, 1.6, cameraPosition.z+(p.z-cameraPosition.z)*q); w.xz+=vec2(sin(uNow*3.1+p.x*0.21),cos(uNow*2.3+p.x*0.17))*(3.0+0.012*distance(w,cameraPosition)); br*=0.34*smoothstep(980.0,1250.0,w.z); p=w;` : ''}
          vec4 mv=viewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mv; gl_PointSize=clamp(aC.w*uS/max(-mv.z,1.0)*${ref ? '2.0' : '1.0'}, 2.0, 0.12*uS); vC=vec4(aC.rgb*br,1.0); }`,
      fragmentShader:`varying vec4 vC; void main(){ vec2 q=gl_PointCoord-0.5; ${ref ? 'q.x*=2.2;' : ''} float d=length(q)*2.0, a=exp(-d*d*5.0)*(1.0-smoothstep(0.8,1.0,d)); gl_FragColor=vec4(vC.rgb*a*${ref ? '1.3' : '2.4'}+vec3(${ref ? '0.0' : '0.5'})*vC.rgb*exp(-d*d*40.0),1.0); }`})); m.name='acw-fire'+(ref?'sea':''); m.frustumCulled=false; m.renderOrder=ref ? 38 : 41; m.visible=false; W.root.add(m); return m; }; FWP.m=[mk(0),mk(1)]; FW.rk.length=0; FW.on=false; FW.end=0; }
  function fireSpark(x,y,z,col,life,vx,vy,vz,sz,g,k){ const P=FWP, i=P.n=(P.n+1)%P.N; _fc.set(col).convertSRGBToLinear(); P.o.setXYZ(i,x,y,z); P.v.setXYZW(i,vx,vy,vz,g); P.c.setXYZW(i,_fc.r,_fc.g,_fc.b,sz); P.t.setXYZ(i,W.t,life,k); P.up=true; }
  const _fc=new T.Color();
  function fireShell(x, y, z, c, k, fin){ const R=Math.random, Q=W.quality<0.8 || PACE.lv>1 ? 0.6 : 1, n=Math.round((k===2||k===4 ? 130 : 124)*Q*(fin ? 0.75 : 1)), C=FW_COL(), c2=C[Math.floor(R()*C.length)], tx=R()*6.28, ty=0.5+R(), big=0.8+0.45*R();
    for(let i=0;i<n;i++){ let a=R()*6.2832, u=2*(i+0.5)/n-1, q=Math.sqrt(1-u*u), vx=q*Math.cos(a), vy=u, vz=q*Math.sin(a), sp=1050, life=1.9+0.6*R(), sz=34, g=60, col=c, dr=1.9;
      if(k===1){ a=i/n*6.2832*1.5; vx=Math.cos(a); vy=Math.sin(a)*Math.cos(ty); vz=Math.sin(a)*Math.sin(ty); sp=1150; if(i%3===0){ vx=q*Math.cos(a); vy=u; vz=q*Math.sin(a); sp=460; col=c2; } }   // (a ring, with a heart)
      else if(k===2){ sp=820*(0.55+0.45*R()); life=3.2+0.9*R(); g=120; col=0xffb040; sz=28; }                                                                                    // (a willow: gold, falling slowly)
      else if(k===3){ sp=i%2 ? 1180 : 580; col=i%2 ? c : c2; }                                                                                                                     // (two colours, one inside the other)
      else if(k===4){ const m=i%9, w=0.35+0.65*i/n; a=m/9*6.2832+tx; vx=Math.cos(a)*0.85; vz=Math.sin(a)*0.85; vy=0.55; sp=1250*w; g=190; life=1.7+w; col=0xffc860; sz=22+18*w; }   // (a palm)
      const j=(k===0 ? 0.95+0.08*R() : 1)*sp*big; fireSpark(x,y,z,col,life,vx*j,vy*j,vz*j,sz*(0.8+0.4*R()),g,dr); }
    FW.c.set(c); FW.fl=Math.min(1.5,FW.fl*0.5+1); FW.at=[x,y,z]; FW.n++; if(W.au) sfxShell(k, fin); }
  // (a thump from out there, a moment behind the light, as it would be; and for some a crackle after it)
  function sfxShell(k, fin){ if(!sfxOK() || fin && FW.n%2) return; const d=Math.hypot(camera.position.x-FW.at[0], camera.position.z-FW.at[2]), t=actx.currentTime+Math.min(0.9,d/2600), v=(fin ? 0.15 : 0.2)*clamp(1.25-d/5200,0.2,1); hit(W.au.out,t,0.75,v,130,'lowpass'); hit(W.au.out,t,0.09,v*0.5,900,'bandpass'); if(k===2||k===4||k===3) for(let i=0;i<9;i++) hit(W.au.out,t+0.35+Math.random()*0.8,0.05,v*0.16,3600+1500*Math.random(),'bandpass'); }
  function fireOoh(n, up){ if(!sfxOK()) return; const t=actx.currentTime+0.35, o=W.au.out; for(let i=0;i<n;i++){ const f=170+230*Math.random(), a=t+0.3*Math.random(), d=0.7+0.5*Math.random(); note(o,'triangle',f,a,d,0.022,{slide:f*(up?1.3:0.82),vib:true,att:0.12}); } }
  function fireCheer(){ if(!sfxOK()) return; const t=actx.currentTime+0.3, o=W.au.out; for(let i=0;i<70;i++) hit(o,t+Math.pow(Math.random(),0.7)*3.2,0.03,0.016+0.014*Math.random(),1500+1400*Math.random(),'bandpass'); fireOoh(7,true); }
  function fireTick(dt){ const F=FW, was=F.on; F.on=M_OUT() && fireTime() && !W.cover; W.fwT=F.on ? 1 : null; F.fl*=Math.exp(-dt*2.6); const v=F.flash.value; v.set(F.c.r*F.fl,F.c.g*F.fl,F.c.b*F.fl, F.fl);
    if(was && !F.on && F.n>6){ F.last=W.t; F.end=W.t+1.6; } if(F.end && W.t>F.end){ F.end=0; fireCheer(); } if(!was && F.on){ F.n=0; F.t=0.6; F.crowd=0; }
    for(let i=F.rk.length-1;i>=0;i--){ const r=F.rk[i]; r.t+=dt; const u=r.t/r.d; if(u>=1){ F.rk.splice(i,1); fireShell(r.x,r.y,r.z,r.c,r.k,r.fin); continue; } const e=1-(1-u)*(1-u), y=lerp(40,r.y,e), x=lerp(r.x0,r.x,e); if((r.s=(r.s||0)-dt)<=0){ r.s=0.03; fireSpark(x,y,r.z,0xffc070,0.55,(Math.random()-0.5)*14,-30,(Math.random()-0.5)*14,22,30,0); } }
    { const live=F.on || F.rk.length || W.t-(F.lastS||-99)<5; if(F.on) F.lastS=W.t; for(const m of FWP.m||[]){ m.visible=live && M_OUT(); m.material.uniforms.uNow.value=W.t; m.material.uniforms.uS.value=renderer.domElement.height; } if(live && FWP.up){ FWP.up=false; for(const k of ['o','v','c','t']) FWP[k].needsUpdate=true; } if(live && FWP.m && PACE.lv>=2) FWP.m[1].visible=false; }
    if(!F.on) return; const left=(FW_H[1]-W.hour)/(FW_H[1]-FW_H[0]), fin=left<0.2; fireCrowd(dt);
    if((F.t-=dt)<=0 && left>0.045){ const p=PIER('grand'), C=FW_COL(), m=fin ? 2 : Math.random()<0.3 ? 2 : 1, k=Math.floor(Math.random()*5), y=900+560*Math.random(); F.t=fin ? 0.26+0.2*Math.random() : 0.7+0.9*Math.random(); if(F.rk.length<7) for(let i=0;i<m;i++){ const x=p.x+(Math.random()-0.5)*(fin ? 1700 : 1200); F.rk.push({x, x0:p.x+(x-p.x)*0.5, y:y+60*i, z:p.z1+140+300*Math.random(), t:0, d:0.85+0.3*Math.random(), c:C[Math.floor(Math.random()*C.length)], k:fin && i ? 2 : k, fin}); }
      if((F.oohT-=1)<=0){ F.oohT=2+Math.floor(Math.random()*3); let n=0; const E=acEar; for(const q of attention.around(E.x,E.z)) if(!q.away && Math.hypot(q.x-E.x,q.z-E.z)<700 && ++n>9) break; if(n>2) fireOoh(Math.min(6,n), Math.random()<0.5); } } }
  // ---- and the people stop for it: who is walking goes to the rail or stands where there is room, who stands or leans turns to it; every head goes back ----
  const fireAt=()=>{ const p=PIER('grand'); return [p.x, p.z1+260]; };
  function fireCrowd(dt){ if((FW.crowd-=dt)>0) return; FW.crowd=0.3; const E=camera.matrixWorld.elements, cx=E[12]-E[8]*150, cz=E[14]-E[10]*150, [fx,fz]=fireAt(), max=W.quality<0.8 ? 14 : 26; let n=0, done=0; for(const p of WK.on) if(p.wk && p.wk.what==='fire') n++; if(n>=max) return;
    const L=attention.around(cx,cz), k0=Math.floor(Math.random()*Math.max(1,L.length)); for(let c=0;c<L.length && c<160 && done<2;c++){ const q=L[(k0+c)%L.length]; if(!walkCan(q) || q.y<MAP.DECK_Y-2 && q.where!=='beach' || Math.hypot(q.x-cx,q.z-cz)>760 || mh(q,61)>0.86) continue;
        const end={lock:true,do(q){ const h=q.wk.home; walkStand(q,h.x,h.z,h.hd,h.y,h.pose); q.do=h.do; roomPut(q); q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; mindPut(q); walkDone(q); }}, look=(x,z)=>({do(q){ walkDwell(q,{n:17,ax:fx,az:fz,t:fireStay(q)}); }, re(q){ walkDwell(q,{n:17,ax:fx,az:fz,t:fireStay(q)}); }});
        if((q.where==='rail' || q.where==='pier' || q.where==='bw') && !(q.L>0.5) && q.pose===0){ walkStart(q,[look(),end],'fire'); done++; continue; }
        if(q.where!=='bw' || !(q.L>140)) continue; pplPos(q,_wp); const x=_wp.x, z=_wp.z, dir=Math.sign(Math.sin(_wp.hd)); if(Math.abs(Math.sin(_wp.hd))<0.98 || tramPart(x,z)!==z) continue;
        for(let k=0;k<6;k++){ const tx=x+dir*(16+70*Math.random()), tz=k<4 ? Math.max(z,150)+(MAP.BW_Z1-22-Math.max(z,150))*Math.random() : z+(Math.random()-0.5)*30; if(nearStair(tx,STAIR_W+6)!=null && tz>MAP.BW_Z1-40 || onPier(tx,MAP.BW_Z1+5) && tz>MAP.BW_Z1-50 || tramPart(tx,tz)!==tz || !roomFor(tx,tz,4.6) || !walkFree(x,z,tx,tz) || WK.on.some(p=>p!==q && p.wk && p.wk.fx!=null && Math.hypot(p.wk.fx-tx,p.wk.fz-tz)<13)) continue;
          walkStart(q,[wkTo(tx,tz,true), look(), wkHome()],'fire'); q.wk.fx=tx; q.wk.fz=tz; q.wk.dir=walkDir(q,dir); done++; break; } } }
  const fireStay=q=>FW.on ? Math.max(2,(FW_H[1]-W.hour)*44+1.5+3*mh(q,62)) : 1+mh(q,62);
  const fireOwn=()=>{ let n=0; for(const p of WK.on) if(p.wk && p.wk.what==='fire') n++; return n; };

  // ---------- SHUTTING UP AND OPENING ----------
  // At closing time, here and there near the lens, whoever keeps the shop comes out, turns to the door, tries the lock, and goes off along the
  // boards like anybody else; in the morning somebody comes along, stands at the door a moment, and goes in. (They are people who were out of
  // the picture at that hour anyhow: nobody is added.)
  const SHUT={ t:0, d:new Map() };
  const shutHid=q=>{ const e=camera.matrixWorld.elements; pplPos(q,_wp); const x=_wp.x-e[12], z=_wp.z-e[14], f=-(x*e[8]+z*e[10]); return f<-30 || Math.hypot(x,z)>560 || Math.abs(x*e[0]+z*e[2])>f*1.5+40; };   // (out of the picture: behind it, off to a side, or far)
  function shutLook(dt){ if((SHUT.t-=dt)>0 || !W.doors || W.cover || IN.room) return; SHUT.t=0.8; const E=camera.matrixWorld.elements, cx=E[12]-E[8]*150, cz=E[14]-E[10]*150, h=W.hour, C=shopShuts(), O=shopOpens(), shutting=h>C-0.3 && h<C+1.2, opening=h>O-0.5 && h<O+0.9; if(!shutting && !opening){ SHUT.d.clear(); return; } if(cz<-60 || WK.on.filter(p=>p.wk && p.wk.what==='shop-keeper').length>=3) return;
    const sh=HRS.acwHrs.value.y; for(const d of W.doors){ if(d.shut || d.busy || d.noin || Math.abs(d.x-cx)>420 || SHUT.d.has(d)) continue; const b=bayNo(d.x); if(shutting ? b<sh-0.02 : b>sh+0.3) continue; if(!roomFor(d.x,12,4.6)) continue;
      const q=PPL.rec.find(q=>q.where==='bw' && q.gA && !q.wk && q.L>140 && !q.say && !(q.grp && q.grp.m) && q.kind!=='kid' && q.kind!=='nkid' && (shutting ? Math.abs(q.x-d.x)<760 && (q.away || walkCan(q,true) && shutHid(q)) : walkCan(q,true) && Math.abs(q.x-d.x)<700) && Math.abs(Math.sin(q.hd))>0.98 && (Math.abs(d.x-q.x-Math.sin(q.hd)*q.L/2)<q.L/2+40) && (shutting || (pplPos(q,_wp), (d.x-_wp.x)*Math.sign(Math.sin(_wp.hd))>20 && (d.x-_wp.x)*Math.sign(Math.sin(_wp.hd))<330))); if(!q) continue;
      SHUT.d.set(d,1); const key={do(q){ walkDwell(q,{n:16,ax:d.x,az:-20,t:1.8+1.4*Math.random()}); }, re(q){ walkDwell(q,{n:16,ax:d.x,az:-20,t:1}); }};
      if(shutting){ d.busy=true; walkStart(q,[{lock:true,do(q){ const K=q.wk; K.hid=true; q.away=true; K.door=d; walkStand(q,d.x,-20,0,MAP.DECK_Y,0); K.at=true; d.want=1; walkDwell(q,{n:0,ax:d.x,az:10,t:0.5}); }}, wkTo(d.x,14,false,{lock:true,do(q,s){ q.wk.hid=false; q.away=false; townShade(q,true); walkLeg(q,s); }}), {do(q){ q.wk.at=false; q.wk.door=null; d.busy=false; walkNext(q); }}, key, wkHome()],'shop-keeper'); q.wk.over=()=>{ d.busy=false; }; return; }
      pplPos(q,_wp); const x=_wp.x, z=_wp.z, dir=Math.sign(Math.sin(_wp.hd)); if(tramPart(x,z)!==z || !walkFree(x,z,d.x,12)){ SHUT.d.delete(d); continue; }
      d.busy=true; walkStart(q,[wkTo(d.x,12,true), key, wkTo(d.x,-20,false,{lock:true,do(q,s){ q.wk.door=d; q.wk.at=true; d.want=1; walkLeg(q,s); }}), {lock:true,do(q){ const h=q.wk.home; q.wk.at=false; d.busy=false; Object.assign(q,{x:h.x,z:h.z,hd:h.hd,y:h.y,L:h.L,do:h.do,pose:h.pose}); q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; q.away=true; townShade(q,false); roomPut(q); mindPut(q); walkDone(q); }}],'shop-keeper'); q.wk.over=()=>{ d.busy=false; }; return; } }
  // ---------- DOGS ----------
  // Here and there somebody has a dog with them, on a lead: along the avenues in every year. (Not on the boards: HISTORY.md, "Hours and lights".)
  // The dog goes at their side and a little ahead, trots when they walk, and sits down when they stop. Two parts are drawn: the dogs, and their legs.
  const DOGS={ L:[], t:0, near:[] }, DOG_N=8;
  const dogCan=q=>q.where==='town' && q.L>120 && q.kind!=='kid' && q.kind!=='nkid' && !q.say && !(q.grp && q.grp.m) && mh(q,63)<0.17;
  function dogsBuild(){ const D=DOGS, W0=0xffffff, sph=(x,y,z,a,b,c,col,fix)=>({g:new T.SphereGeometry(1,10,8), m:bwM(x,y,z,a,b,c), c:col, fix}), cyl=(a,b,h,x,y,z,rx,rz,col,fix)=>({g:new T.CylinderGeometry(a,b,h,8), m:bwM(x,y,z,1,1,1,rx||0,0,rz||0), c:col, fix}), far=n=>Array.from({length:n},()=>({x:0,y:-900,z:0,s:1,c:0xffffff}));
    const body=[sph(0,9.1,-0.6,2.35,2.5,5.6,W0), sph(0,9.5,3.4,2.5,2.9,2.9,W0), cyl(1.5,2.1,4.6,0,12,5.3,0.62,0,W0), sph(0,14.3,7.1,2,1.95,2.3,W0), {g:new T.BoxGeometry(1.9,1.6,2.8), m:bwM(0,13.6,9.4,1), c:0xe4dcd0}, sph(0,14.2,10.8,0.62,0.52,0.5,0x141016,1), sph(-1.72,14.9,8.1,0.34,0.4,0.34,0x141016,1), sph(1.72,14.9,8.1,0.34,0.4,0.34,0x141016,1),
      ...[-1,1].map(s=>({g:new T.BoxGeometry(0.7,2.9,1.7), m:bwM(s*1.95,14.4,6.5,1,1,1,0.1,0,s*0.32), c:0x9a8a80})), cyl(0.35,0.8,5.4,0,12.6,-6.6,-0.75,0,W0), {g:new T.TorusGeometry(1.95,0.34,6,12), m:bwM(0,11.6,5.0,1,1,1,0.62+Math.PI/2,0,0), c:0xb8302a, fix:1},
      {g:new T.BoxGeometry(0.34,0.34,11.5), m:bwM(2.0,14.2,0.2,1,1,1,0.34,-0.42,0), c:0x2a2024, fix:1}];   // (the lead, up to the hand)
    if(TODAY()) body.push({g:new T.CylinderGeometry(2.75,2.75,6.6,10,1,true), m:bwM(0,9.5,0.1,1,1,1,Math.PI/2,0,0), c:0x2a5ab8, fix:1});   // (the winter of 2027: in a coat)
    D.B=batch(carGeo(body), far(DOG_N), Object.assign({key:'dog', inkW:0.7, noCull:true, noChunk:true, side:T.DoubleSide}, CAR_PAINT)); D.G=batch(new T.CylinderGeometry(1.15,0.52,7.4,7).translate(0,-3.7,0), far(DOG_N*4), {key:'dogleg', inkW:0.7, noCull:true, noChunk:true});
    const col=[0xa87848,0x6a4a34,0xe8e0d0,0x3a3236,0xc8a070,0x8a8684,0xf0ece4,0x7a5a3a], c=new T.Color(); D.col=col.map(h=>c.clone().setHex(h).convertSRGBToLinear()); D.L=[]; D.rec=null; D.M=new T.Matrix4(); D.M2=new T.Matrix4(); D.M3=new T.Matrix4(); D.near=[]; D.n=-1; }
  function dogsTick(dt){ const D=DOGS; if(!D.B) return; if(D.rec!==PPL.rec){ if(!PPL.rec.length || !PPL.rec[0].gA) return; D.rec=PPL.rec; D.L=PPL.rec.filter(dogCan); D.near=[]; }
    const e=camera.matrixWorld.elements; if((D.t-=dt)<=0){ D.t=0.5; D.near=D.L.map(q=>[Math.hypot(q.x+(q.L||0)*0.5*Math.sin(q.hd)-e[12],q.z+(q.L||0)*0.5*Math.cos(q.hd)-e[14]),q]).filter(a=>a[0]<1500 && !a[1].away).sort((a,b)=>a[0]-b[0]).slice(0,DOG_N).map(a=>a[1]); }
    let n=0; for(const q of D.near){ if(q.away || q.wk && q.wk.hid || q.act && q.act.body) continue; const p=q.wk ? walkAt(q) : (pplPos(q,_wp),_wp), G=q.dog||(q.dog={x:p.x,z:p.z,hd:p.hd,w:0,sit:0,ph:0,s:0.82+0.34*mh(q,64),c:Math.floor(mh(q,65)*8),b:0.86+0.3*mh(q,66)});
      const s=Math.sin(p.hd), c=Math.cos(p.hd), ps=q.sc||1; if(G.sd==null || Math.abs(wrapA(p.hd-(G.sh||0)))>1){ const off=(x,z)=>Math.min(Math.abs(z-MAP.PACIFIC),Math.abs(z-MAP.ATLANTIC),Math.abs(z-MAP.ARCTIC)), cr=x=>Math.abs(x-Math.round(x/MAP.STREET)*MAP.STREET), m=k=>Math.abs(s)>0.7 ? off(p.x+c*k,p.z-s*k) : cr(p.x+c*k); G.sh=p.hd; G.sd=m(-10.5)>=m(10.5) ? -1 : 1; }   // (on the side away from the road)
      const side=10.5*ps*G.sd, tx=p.x+c*side+s*7, tz=p.z-s*side+c*7; let dx=tx-G.x, dz=tz-G.z; if(Math.hypot(dx,dz)>60){ G.x=tx; G.z=tz; G.hd=p.hd; dx=dz=0; } const k=Math.min(1,dt*5), mx=dx*k, mz=dz*k, v=Math.hypot(mx,mz)/Math.max(dt,1e-3); G.x+=mx; G.z+=mz; G.w+=((v>4 ? 1 : 0)-G.w)*Math.min(1,dt*6); G.ph+=Math.hypot(mx,mz)*0.33/G.s;
      const want=v>4 ? Math.atan2(mx,mz) : p.hd; G.hd=wrapA(G.hd+clamp(wrapA(want-G.hd),-1,1)*Math.min(1,dt*7)); G.still=v>4 ? 0 : (G.still||0)+dt; G.sit+=((G.still>2.2 ? 1 : 0)-G.sit)*Math.min(1,dt*3.2); const y=walkY(G.x,G.z), si=G.sit, S=G.s;
      D.M.makeRotationY(G.hd); D.M2.makeRotationX(-0.5*si); D.M.multiply(D.M2); D.M2.makeScale(S*G.b*(G.sd>0 ? -1 : 1),S,S); D.M.multiply(D.M2); D.M.setPosition(G.x,y-1.6*si*S+0.5*Math.abs(Math.sin(G.ph))*G.w,G.z); dogPut(D.B,n,D.M); if(G.i!==n){ G.i=n; for(const B of [D.B]) if(B.m.setColorAt){ B.m.setColorAt(n,D.col[G.c]); B.m.instanceColor.needsUpdate=true; } for(let j=0;j<4;j++) D.G.m.setColorAt(n*4+j,D.col[G.c]); D.G.m.instanceColor.needsUpdate=true; }
      for(let j=0;j<4;j++){ const f=j<2, sd=j%2 ? 1 : -1, sw=0.62*Math.sin(G.ph+(j===0||j===3 ? 0 : Math.PI))*G.w, lx=sd*1.45, ly=7.5, lz=f ? 3.9 : -4.3; D.M2.makeTranslation(lx,ly,lz); D.M3.copy(D.M).multiply(D.M2); D.M2.makeRotationX(sw+(f ? 0.5*si : -1.0*si)); D.M3.multiply(D.M2); if(!f){ D.M2.makeScale(1,1-0.36*si,1); D.M3.multiply(D.M2); } dogPut(D.G,n*4+j,D.M3); } n++; }
    if(n!==D.n){ for(let i=n;i<Math.max(D.n,DOG_N);i++){ D.M.makeTranslation(0,-900,0); dogPut(D.B,i,D.M); for(let j=0;j<4;j++) dogPut(D.G,i*4+j,D.M); } for(const q of D.L) if(q.dog && !D.near.includes(q)) q.dog.i=-1; D.n=n; } D.B.m.instanceMatrix.needsUpdate=true; D.G.m.instanceMatrix.needsUpdate=true; }
  const dogPut=(B,i,M)=>B.m.setMatrixAt(i,M);
  // ---------- WHO RUNS: in 1987 and after, a few are out on the boards for a run as it gets light, and some again toward evening ----------
  function runCast(){ W.stats.run=0; if(!NOW()) return; const ok=Y87() ? ['ntank','nteeh','ntrunks','ntee'] : ['nhood','nleg','nteeh'], max=Y87() ? 12 : 8; let n=0;
    for(const q of PPL.rec) if(n<max && q.where==='bw' && q.L>260 && q.pose===1 && !q.say && !q.phone && !(q.grp && q.grp.m) && !q.do && ok.includes(q.kind) && mh(q,70)<0.4){ q.sp=52+13*mh(q,71); q.jog=1+Math.floor(3*mh(q,72)); n++; } W.stats.run=n; }
  const runOut=q=>{ const h=W.hour; return WX.rain<0.25 && (h>=5.4+0.3*q.jog && h<8.2+0.3*q.jog || q.jog===2 && h>=17.6 && h<19.4) ? 1 : 0; };

  // ---------- WHAT STANDS ON THE STEPS, BY THE HOUR ----------
  // At first light in the old years two bottles of milk by the house doors, gone in as people get up, and the day's papers tied in bundles before
  // the shops that are still shut; in 1987 the paper on the step in the morning; in the winter of 2027 parcels, left in the afternoon and some of them
  // still there at night. And in that winter steam comes up from the grates in the road, as it does when the street is colder than what runs under it.
  const STEPS={ g:[], n:-1 };
  function stepsBuild(){ const S=STEPS; S.g=[]; const H=[], P=[], old=!NOW(), D=(W.avDoors||[]).filter(d=>!d.bad && !d.shut); D.forEach((d,i)=>{ const h=avH(d.x,d.z,31), sz=d.z+d.s*(d.D+(d.D ? -6 : 5)), y=d.y-1.6, side=avH(d.x,d.z,32)<0.5 ? -1 : 1, at={x:d.x+side*9.4, y:d.D ? MAP.TOWN_Y+d.up : y, z:d.D ? d.z+d.s*5 : sz, s:1, ry:avH(d.x,d.z,33)*6.28, h};
        if(d.kind==='house' ? h<(old ? 0.7 : TODAY() ? 0.3 : 0.5) : old && h<0.5) (d.kind==='house' ? H : P).push(d.kind==='house' ? at : Object.assign(at,{x:d.x+side*13, y:MAP.TOWN_Y+2.2, z:d.z+d.s*13})); });
    const C=MAP.DECK_Y; if(old) for(const d of W.doors||[]) if(avH(d.x,3,34)<0.6) P.push({x:d.x+12, y:C, z:9, s:1, ry:0.4*Math.sin(d.x), h:avH(d.x,3,35)});
    const by=(a,b)=>a.h-b.h, put=(geo,L,key,f)=>{ if(!L.length) return; L.sort(by); const b=batch(geo,L,Object.assign({key, name:'acw-'+key, noChunk:true, noCull:true, inkW:0.6},CAR_PAINT)); S.g.push({b, n:L.length, f}); };
    const bottle=x=>[{g:new T.CylinderGeometry(0.95,1.05,3.6,9), m:bwM(x,1.8,0,1), c:0xfaf6ea},{g:new T.CylinderGeometry(0.5,0.95,1.5,9), m:bwM(x,4.3,0,1), c:0xfaf6ea},{g:new T.CylinderGeometry(0.66,0.6,0.5,9), m:bwM(x,5.2,0,1), c:0xe8d8a8}];
    const line=(h,a,b,c,d)=>h<a||h>d ? 0 : h<b ? (h-a)/(b-a) : h>c ? 1-(h-c)/(d-c) : 1;
    if(old){ put(carGeo([...bottle(-1.3),...bottle(1.5)]), H, 'milk', h=>line(h,3.6,5.4,6.2,8.4)); put(carGeo([{g:new T.BoxGeometry(9,5.4,6.4), m:bwM(0,2.7,0,1), c:0xe8e2d0},{g:new T.BoxGeometry(9.2,0.5,6.6), m:bwM(0,3.6,0,1), c:0xc8c0ac},{g:new T.BoxGeometry(0.5,5.7,6.7), m:bwM(0,2.75,0,1), c:0x6a4a2a},{g:new T.BoxGeometry(5.2,0.3,1.4), m:bwM(0,5.5,1.6,1), c:0x2a2428}]), P, 'papers', h=>line(h,4.2,5.2,6.6,8.4)); }
    else if(Y87()) put(carGeo([{g:new T.CylinderGeometry(1.15,1.15,7,9), m:bwM(0,1.15,0,1,1,1,0,0,Math.PI/2), c:0xe8e4d8},{g:new T.CylinderGeometry(1.24,1.24,0.7,9), m:bwM(0,1.15,0,1,1,1,0,0,Math.PI/2), c:0xc84a3a}]), H, 'daily', h=>line(h,4.6,6,7,9.6));
    else put(carGeo([{g:new T.BoxGeometry(9,5.4,7), m:bwM(0,2.7,0,1), c:0xc09458},{g:new T.BoxGeometry(9.1,5.5,1.1), m:bwM(0,2.72,0,1), c:0xe0c890},{g:new T.BoxGeometry(5.4,3.4,4.4), m:bwM(1.4,7.2,0.3,1,1,1,0,0.3,0), c:0xe8e6e0}]), H, 'parcel', h=>h<1 ? 0.45 : line(h,11,15,18,24.2)*0.55+0.45*(h>=11 ? 1 : 0));
    S.n=-1; if(TODAY()) steam(); }
  function stepsTick(){ for(const s of STEPS.g){ const n=Math.round(s.n*s.f(W.hour)); if(n===s.k) continue; s.k=n; for(const m of [s.b.m,s.b.h]) if(m){ m.count=n; m.visible=n>0; } } if(STEPS.st) STEPS.st.visible=M_OUT() && WX.rain<0.5; }
  // (one drawing for all of it: each grate has seven puffs, one above another, turning to the lens, that lean with the wind and thin out)
  function steam(){ const A=MAP, at=[]; for(const [i,av] of [[0,A.PACIFIC],[1,A.ATLANTIC]]) for(let k=-14;k<15;k++){ const x=k*A.STREET+(avH(k,i,41)<0.5 ? -74 : 74); if(avH(k,i,42)<0.42 && x>A.BW_X0 && x<A.BW_X1) at.push([x,av+(avH(k,i,43)-0.5)*26]); } if(!at.length) return; const P=[],C=[],K=[],I=[]; let n=0; for(const [x,z] of at) for(let j=0;j<7;j++){ for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ P.push(a,b,0); C.push(x,A.TOWN_Y+2,z); K.push(j/7,avH(x,j,44)); } I.push(n,n+1,n+2,n,n+2,n+3); n+=4; }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(P,3)); g.setAttribute('aC',new T.Float32BufferAttribute(C,3)); g.setAttribute('aK',new T.Float32BufferAttribute(K,2)); g.setIndex(I);
    const m=new T.Mesh(g,new T.ShaderMaterial({uniforms:{uT:BW_U.uT,uNight:BW_U.uNight},transparent:true,depthWrite:false,fog:false,vertexShader:`attribute vec3 aC; attribute vec2 aK; uniform float uT; varying vec2 vQ; varying float vA; varying float vH;
      void main(){ float u=fract(uT*0.16+aK.x+aK.y*0.05), r=7.0+30.0*u; vQ=position.xy; vec3 c=aC+vec3(26.0*u*u+4.0*sin(uT*0.9+aK.y*40.0+u*5.0)*u, 92.0*pow(u,0.85), 10.0*u*u); vH=u; float a=aK.y*6.28+uT*0.3*(aK.y-0.5); vec4 mv=viewMatrix*vec4(c,1.0); float d=-mv.z; mv.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*r; vA=smoothstep(0.0,0.08,u)*pow(1.0-u,1.3)*smoothstep(30.0,90.0,d)*(1.0-smoothstep(2200.0,3400.0,d)); gl_Position=projectionMatrix*mv; }`,
      fragmentShader:`uniform float uNight; varying vec2 vQ; varying float vA; varying float vH; void main(){ float d=length(vQ), a=exp(-d*d*2.6)*(1.0-smoothstep(0.75,1.0,d))*vA*0.6; if(a<0.004) discard; gl_FragColor=vec4(mix(vec3(0.94,0.95,0.97), mix(vec3(0.5,0.47,0.46),vec3(0.34,0.36,0.48),vH), uNight), a); }`})); m.name='acw-steam'; m.frustumCulled=false; m.renderOrder=37; W.root.add(m); STEPS.st=m; }
  function buildHours(){ STEPS.st=null; carLights(); fireBuild(); dogsBuild(); stepsBuild(); }
  // ---------- WHAT IS HAPPENING THIS MINUTE, for the talk (the people's: g_scene.js; the birds': BANTER_HOURS) ----------
  function hoursNear(x, z, out){ const h=W.hour, C=shopShuts(), near=(q,r)=>{ pplPos(q,_hp); return Math.hypot(_hp.x-x,_hp.z-z)<r; }; if(fireAfter()) out.push('aft');
    if(h<20.6 && h>15.5 && W.night>0.12 && W.night<0.97) out.push('lamps'); if(h>=C-0.35 && h<C+1) out.push('shut'); if(h>=0.5 && h<4.6) out.push('late'); if(h>=4.9 && h<7.2) out.push('dawn');
    if(DOGS.near.some(q=>!q.away && near(q,230))) out.push('dog'); if(NOW()) for(const q of PPL.rec) if(q.jog && !q.away && near(q,420)){ out.push('runs'); break; } return out; }
  const _hp={};
  // (the birds say it as it happens: when they have been quiet a moment, and not the same thing twice in a long while)
  function hoursTalk(){ const B=me(), r=B.r, T=[], e=ERA(); hoursNear(r.x, r.z, T); if(W.fwT!=null) T.push('fire'); if(r.z<-420 && r.z>-2200 && W.night>0.6) T.push('dark'); if(r.z<-420 && TODAY() && W.hour>13 && W.hour<20) T.push('parcel'); if(STEPS.st && r.z<-380 && r.z>-1600) T.push('steam');
    const fresh=HT.last, L=BANTER_HOURS.filter(b=>T.includes(b.at) && (b.at!=='shut' || r.z>-60 && r.z<330) && (!b.y || roadFound() && b.y.split(' ').includes(e)) && FRESH.age(b.L[b.L.length-1][1])>900 && !(W.t-(fresh[b.at]||-999)<(b.at==='fire' ? 20 : 240))); if(!L.length) return null;
    const P={fire:9,aft:9,shut:4,lamps:3,runs:3,dog:3,steam:2,dawn:2,parcel:1.5,late:1,dark:1}; let sum=0; for(const b of L) sum+=P[b.at]; let v=Math.random()*sum, k=L[0]; for(const b of L){ v-=P[b.at]; if(v<=0){ k=b; break; } } fresh[k.at]=W.t; HT.n++; HT.said=k.id; return k; }
  const HT={ last:{}, n:0, said:null };
  const acHours={ get status(){ return {hour:+W.hour.toFixed(2), win:+HRS.acwHrs.value.x.toFixed(2), shops:+HRS.acwHrs.value.y.toFixed(2), signs:+HRS.acwHrs.value.z.toFixed(2), fire:FW.on, shells:FW.n, crowd:fireOwn(), lights:CARL.L ? CARL.L.length : 0, dogs:DOGS.L.length}; } };
