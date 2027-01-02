  // ---------- THE SURF: swells that come in, stand up, throw their lip and break, as high as that day's were ----------
  // A strip of water along the beach, one drawing, that goes with the lens. Each swell travels in from the open sea; over
  // the shallows it stands up; where the water is too thin for its height its crest pitches over; and it runs on as white
  // water to the sand, up the slope and back. How high and how far apart comes from the almanac (WX.ft, WX.T: feet at the
  // beach, seconds between swells). Drawn as a print would have it: ribs of two blues running up the face, a white crest with
  // a scalloped edge, an ink line under it, and lace behind.
  // The same sum is done here (surfAt) for whatever floats on it: the birds, the bathers, the surfers.
  const SURFU={ uSf:{value:new T.Vector4(0,290,18,30)}, uSg:{value:new T.Vector2(0,0)} };   // (how far the swells have come in, in swells; the way between two; their height; how far they run up the sand / where the strip is; whether it is there)
  const SURF={ m:null, P:0, lam:290, H:18, run:30, riders:[], X:[], brk:0, nb:null };
  const SURF_C=55;   // (how fast a swell comes in, units a second)
  const SURF_GLSL=`uniform vec4 uSf;
  float acwShoreZ(float x){ return 1150.0+40.0*sin(x*0.0011)+18.0*sin(x*0.0047+1.3); }
  // at x along the beach and s out from the sand's edge: the height; how far from the crest, in its own widths (before it is less than nothing); how near to breaking (1: it breaks here); the crest's height
  vec4 acwSurf(float x, float s){ float lam=uSf.y, ph=s/lam+uSf.x+0.16*sin(x*0.0021+uSf.x*0.15)+0.07*sin(x*0.0083-uSf.x*0.3), n=floor(ph), d=(ph-n-0.5)*lam;
    float a=(0.8+0.3*sin(n*2.4))*(0.92+0.1*sin(n*0.71))*(0.84+0.28*sin(x*0.0043+n*2.1)*sin(x*0.0019-n*1.3)), A=uSf.z*a, b=max(0.0,(s-d)/(58.0+3.2*A));
    float q=1.0-smoothstep(1.0,1.7,b), br=1.0-smoothstep(0.6,0.96,b), h=A*mix(mix(0.42,1.0,1.0-smoothstep(1.0,3.4,b)), 0.64*sqrt(min(b,1.0)), br);
    float w=d<0.0 ? mix(mix(2.6,0.85,q),0.62,br)*A+5.0 : mix(2.8,1.9,q)*A+12.0, e=d/w;
    return vec4(h*exp(-e*e)*(1.0-smoothstep(0.36,0.5,abs(ph-n-0.5))), e, b, h); }
`;
  function surfAt(x, s, o){ const F=SURF, lam=F.lam, ph=s/lam+F.P+0.16*Math.sin(x*0.0021+F.P*0.15)+0.07*Math.sin(x*0.0083-F.P*0.3), n=Math.floor(ph), u=ph-n-0.5, d=u*lam;
    const a=(0.8+0.3*Math.sin(n*2.4))*(0.92+0.1*Math.sin(n*0.71))*(0.84+0.28*Math.sin(x*0.0043+n*2.1)*Math.sin(x*0.0019-n*1.3)), A=F.H*a, b=Math.max(0,(s-d)/(58+3.2*A));
    const q=1-sm(1,1.7,b), br=1-sm(0.6,0.96,b), h=A*lerp(lerp(0.42,1,1-sm(1,3.4,b)), 0.64*Math.sqrt(Math.min(b,1)), br), w=d<0 ? lerp(lerp(2.6,0.85,q),0.62,br)*A+5 : lerp(2.8,1.9,q)*A+12, e=d/w;
    const y=h*Math.exp(-e*e)*(1-sm(0.36,0.5,Math.abs(u))); if(o){ o.d=d; o.n=n; o.b=b; o.h=h; o.br=br; o.w=w; } return y; }
  // how high the water stands at a place (0 where the strip is not: the bay, the inlet, far out)
  function surfY(x, z){ const s=z-shoreZ(x); return s<0 || s>900 || x>MAP.INLET_X-200 || x<MAP.X0+500 ? 0 : surfAt(x, s)*(1-sm(700, 900, s)); }
  function surfBuild(){ SURF.m=null; SURF.riders=[];
    // columns: close together before the lens, wide apart far along the beach; rows: close together where it breaks
    const X=[], S=[]; for(let i=-64;i<=64;i++) X.push(Math.sign(i)*(18*Math.abs(i)+0.178*Math.pow(Math.abs(i),2.5)));
    for(let i=0;i<18;i++) S.push(-170+170*i/18); for(let s=0;s<400;s+=6) S.push(s); for(let s=400, k=8;s<960;s+=k, k*=1.22) S.push(s); S.push(1000);
    const nx=X.length, ns=S.length, pos=new Float32Array(nx*ns*3), nor=new Float32Array(nx*ns*3), idx=[];
    for(let j=0;j<ns;j++) for(let i=0;i<nx;i++){ const k=(j*nx+i)*3; pos[k]=X[i]; pos[k+2]=S[j]; nor[k+1]=1; if(i<nx-1 && j<ns-1){ const a=j*nx+i; idx.push(a,a+nx,a+1, a+1,a+nx,a+nx+1); } }
    const g=new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos,3)); g.setAttribute('normal', new T.BufferAttribute(nor,3)); g.setIndex(idx);
    const m=new T.Mesh(g, mat({key:'surf', cel:false, side:T.DoubleSide, uniforms:Object.assign({}, SKYU, SURFU, SEAL),
      vdecl:'uniform vec2 uSg; varying vec4 vSf; varying vec4 vSh;\n'+SURF_GLSL+`
  float acwSand0(float x, float z){ float t=clamp((z-300.0)/(acwShoreZ(x)-300.0),0.0,1.0); return 16.0-14.0*pow(t,1.4)+1.2*sin(x*0.013+z*0.02)*(1.0-t); }\n`,
      vtx:`{ float s=bp.z, x=bp.x+uSg.x, zz=acwShoreZ(x)+s, edge=(1.0-smoothstep(5600.0,6900.0,abs(bp.x)))*(1.0-smoothstep(700.0,900.0,s))*(1.0-smoothstep(6250.0,6750.0,x));   // (the swell goes past the point: it does not turn in at the Inlet)
        vec4 v=acwSurf(x,s); float g=v.x/max(v.w,0.01), c=smoothstep(0.64,0.84,v.z)*(1.0-smoothstep(1.0,1.2,v.z));
        // the sheet that runs up the sand after each one, and draws back
        float p0=uSf.x+0.16*sin(x*0.0021+uSf.x*0.15)+0.07*sin(x*0.0083-uSf.x*0.3)-0.5, tau=fract(p0), nn=floor(p0);
        float run=uSf.w*(0.7+0.3*sin(nn*2.4+2.4))*(0.8+0.2*sin(x*0.009+nn*3.0))*sin(3.1416*pow(tau,0.55));
        float y=0.7+v.x*edge; bp.z=zz;
        if(s>0.0){ y-=c*pow(g,8.0)*v.w*0.12*edge; bp.z-=c*pow(g,2.5)*v.w*1.25*edge; y=max(y, s<18.0 ? 2.6-0.11*s : 0.7); }
        else y=acwSand0(x,zz)+0.5+0.9*clamp(1.0+s/max(run,1.0),0.0,1.0);
        bp.y=y; vSf=vec4(g*edge, v.y, v.z, v.w); vSh=vec4(x, s, run, c); }`,
      fdecl:SKY_DECL+'varying vec4 vSf; varying vec4 vSh;\n'+SURF_GLSL+SEA_GLSL+SEAL_GLSL,
      frag:`{ float x=vSh.x, s=vSh.y, E=1.0-smoothstep(6250.0,6750.0,x+60.0*(bwN(vSh.xy*0.02)-0.5)), g=vSf.x, e=vSf.y, b=vSf.z, D=length(vSW-cameraPosition), n=floor(x*0.0031);
        vec3 white=mix(${bwG3(0xfbf3e2)}, ${bwG3(0xb8c4e0)}, uNight), ink=mix(${bwG3(0x1d3a5a)}, ${bwG3(0x0c1430)}, uNight);
        vec3 c;
        if(s<0.0){ float sc=5.0*abs(sin(x*0.043))+3.0*sin(x*0.017), edge=vSh.z*E+sc*E+s; if(edge<0.0 || vSh.z*E<2.0) discard;
          vec3 wet=mix(${bwG3(BW.SANDD)}, ${bwG3(0x3a4a6a)}, uNight*0.7), sh=mix(${bwG3(0x9adcca)}, ${bwG3(0x3a6a8c)}, uNight);
          c=mix(sh, wet, 0.62*smoothstep(0.0,0.9,-s/max(vSh.z,1.0))); float la=bwN(vec2(x*0.09, s*0.16)+vec2(0.0,uT*0.4)); c=mix(c, white, step(0.62,la)*0.75);
          c=mix(c, white, 1.0-smoothstep(2.2,3.6,edge)); }
        else { vec3 sea=acwSea(vSW.xz, s, D); c=mix(mix(${bwG3(0x8accba)}, ${bwG3(0x36648a)}, uNight), sea, max(1.0-E,smoothstep(-6.0,46.0,s)));
          float q=1.0-smoothstep(1.0,1.7,b), br=1.0-smoothstep(0.6,0.96,b), up=smoothstep(0.1,0.5,g)*step(e,0.25);
          // the face: ribs of a second blue running up it and leaning over with the crest; the light comes through near the top
          vec3 f0=mix(${bwG3(0x2f8f9e)}, ${bwG3(0x1c3f6e)}, uNight), f1=mix(${bwG3(0x1f6c86)}, ${bwG3(0x142f58)}, uNight), f2=mix(${bwG3(0x9fe6cc)}, ${bwG3(0x4a86ae)}, uNight);
          float rib=fract(x*0.058+1.5*g*g+0.35*sin(x*0.013)+0.12*sin(g*9.0+x*0.02)), aa=fwidth(rib)+0.02, near=1.0-smoothstep(500.0,1600.0,D);
          vec3 fc=mix(f0, f1, smoothstep(0.42-aa,0.42+aa,rib)*(1.0-smoothstep(1.0-aa,1.0,rib))*near); fc=mix(fc, f2, smoothstep(0.55,0.95,g)*0.65); fc=mix(fc, f1*0.7, vSh.w*(1.0-smoothstep(0.2,0.75,g))*0.8);
          c=mix(c, fc, up*mix(0.45,1.0,q));
          c=mix(c, ink, (1.0-smoothstep(0.0,0.07,abs(rib-0.42)))*up*q*(1.0-br)*0.35*near);
          c=mix(c, f0, smoothstep(0.25,0.7,g)*step(0.25,e)*0.5);
          // the white: a scalloped crest as it stands up, all the front of it once it has broken, and lace behind
          float sc=0.07*abs(sin(x*0.11+b*3.0))+0.05*sin(x*0.29-uT*2.0)+0.03*sin(x*0.61+uT*3.0), th=mix(1.12,0.8,q)-0.62*br+sc+(e>0.0?0.05:0.0);
          float cap=step(th,g), body=bwN(vec2(x*0.07,s*0.09+uT*0.5));
          vec3 foam=mix(white, mix(${bwG3(0xbfdcd8)}, ${bwG3(0x6a84b4)}, uNight), step(0.6,body)*0.8*br+vSh.w*0.35*step(e,0.0));
          c=mix(c, ink, (1.0-smoothstep(0.0,0.05,th-g))*step(g,th)*q*step(e,0.6)*(1.0-smoothstep(300.0,1400.0,D))*0.8);
          c=mix(c, foam, cap);
          float back=step(0.0,e)*(1.0-cap)*smoothstep(0.02,0.4,br+0.5*step(b,0.7))*(1.0-smoothstep(1.0,9.0,e)), lace=bwN(vec2(x*0.045,s*0.075)+3.1);
          c=mix(c, white, back*step(0.52+0.05*e,lace)*0.9);
          float wash=(1.0-smoothstep(10.0,110.0,s))*step(0.6,bwN(vec2(x*0.06,s*0.1-uT*0.7))); c=mix(c, white, wash*0.7); c=mix(sea, c, E);
          // the light on the water (b_world.js), last, for it lies on the swell itself: how this one leans, and how high it stands here. (It was laid on a flat sea and the swell painted over it: "It looks like
          // the reflection is layered over the waves, rather than layered on the water which the waves roll through", the steward, 1 January 2027)
          { float ed=E*(1.0-smoothstep(700.0,900.0,s)), y0=acwSurf(x,s-5.0).x, y1=acwSurf(x,s+5.0).x, sl=(y1-y0)*0.1*ed;
            acwSeaS=vec2(sl*uSf.y*(0.000336*cos(x*0.0021+uSf.x*0.15)+0.000581*cos(x*0.0083-uSf.x*0.3)), sl); acwSeaY=0.5*(y0+y1)*ed;
            c+=acwSeaLit(vec3(0.0), vSW, D)*(1.0-0.85*cap*E); }
          c+=uGlow*0.16*smoothstep(0.6,1.0,g)*step(e,0.0)*(1.0-uNight)*(1.0-cap);
          c=mix(c, uFogC, smoothstep(3000.0, 14000.0, D)*0.85); }
        diffuseColor.rgb=c; }`}));
    m.frustumCulled=false; m.renderOrder=-4; m.name='acw-surf'; SURF.m=add(m); surfersBuild(); }
  // where the crest of swell n stands, off the sand at x; and where one breaks
  const surfCrest=(x,n)=>(n+0.5-SURF.P-0.16*Math.sin(x*0.0021+SURF.P*0.15)-0.07*Math.sin(x*0.0083-SURF.P*0.3))*SURF.lam;
  const surfSet=n=>(0.8+0.3*Math.sin(n*2.4))*(0.92+0.1*Math.sin(n*0.71));
  function surfTick(dt){ const F=SURF, ft=WX.ft, lam=SURF_C*0.75*clamp(WX.T,4,16);
    F.lam=lam; F.P=(F.P+dt*SURF_C/lam)%4096; F.H=7*ft; F.run=13+6.4*ft;
    SURFU.uSf.value.set(F.P, F.lam, F.H, F.run); const cx=Math.round(clamp(camera.position.x, MAP.X0+400, MAP.INLET_X-200)/18)*18; SURFU.uSg.value.set(cx, 1);
    if(F.m){ F.m.position.x=cx; F.m.visible=M_OUT(); }
    // the next one to break before the lens: its sound starts two seconds ahead, as it gathers (g_air.js)
    { const n=F.nb==null || Math.abs(F.nb-F.P)>9 ? (F.nb=Math.ceil(F.P)) : F.nb, A=F.H*surfSet(n)*0.84; if(surfCrest(cx,n)<1.25*(58+3.2*A)+2.1*SURF_C){ F.nb=n+1; F.brk=clamp(0.3+0.16*Math.pow(A/7,0.95),0.25,1.7); } }
    if(!M_OUT() || !W.on) return;
    // spray, where a big one meets a pier's legs or the end of a jetty
    if(ft>3.2 && dt<0.2){ const hit=(x,s0,w)=>{ if(Math.abs(x-camera.position.x)>1500) return; const n=Math.round(s0/lam+F.P-0.5+0.16*Math.sin(x*0.0021+F.P*0.15)), sc=surfCrest(x,n); if(sc<=s0 && sc+dt*SURF_C>s0){ const h=F.H*surfSet(n);
        burst(x+(Math.random()-0.5)*w, 6+h*0.7, shoreZ(x)+s0, 0xf4fbff, Math.round(8+h*0.35), 30+h*1.1, 0.7+h*0.006, 5+h*0.04); } };
      for(const p of PIERS){ for(let s=110;s<520 && shoreZ(p.x)+s<p.z1;s+=100){ hit(p.x-p.w/2,s,20); hit(p.x+p.w/2,s,20); } }
      for(const g of W.groinX||[]) hit(g,150,24); }
    surfersTick(dt); }

  // ---------- THE SURFERS (1987): they sit out past the break, go for a good one, ride along it, and paddle back ----------
  // (the city keeps beaches for them; none when it is flat, and none in a storm sea or in the dark)
  function surfersBuild(){ SURF.riders=[]; if(!Y87()) return;   // (nor in the winter of 2027)
    const COL=Y87() ? [[0xff4f8a,0x2ad0c0],[0xf2e23a,0x7a3ad0],[0x38c8f0,0xff6a3a],[0xf6f0e0,0xe23a4a],[0x9af04a,0x2a3a8a]] : [[0xf6f0e0,0x2a6a8a],[0xe8c878,0x3a2a24],[0x8ac8c0,0xf6f0e0],[0xf0a088,0x2a3a5a],[0xdfe8e4,0x9a3a2a]];
    const SK=[0xe8b890,0xc88a5e,0x8a5a3c,0xf0c8a4], cap=(r,l)=>new T.CylinderGeometry(r*0.8,r,l,8,1).translate(0,-l/2,0);
    const limb=(g,a,b,r,c)=>{ const A=new T.Vector3(...a), B=new T.Vector3(...b), d=B.clone().sub(A), q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,-1,0), d.clone().normalize()); g.push({g:cap(r,d.length()), m:new T.Matrix4().compose(A,q,new T.Vector3(1,1,1)), c}, {g:new T.SphereGeometry(r*0.84,8,6), m:bwM(b[0],b[1],b[2],1), c}); };
    const fig=(pose,sk,tr)=>{ const g=[], hip=pose===0?[0,9,0]:pose===1?[0,3.4,0]:[0,2.6,-6], ch=pose===0?[1.5,17,2.5]:pose===1?[0,12,0.6]:[0,4.4,4], hd=pose===0?[2.6,22.4,4.6]:pose===1?[0,17.4,1.2]:[0,7.6,9.5];
      const v=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z];
      limb(g,ch,hip,2.7,sk); g.push({g:new T.SphereGeometry(3.3,10,8), m:bwM(hip[0],hip[1],hip[2],1,0.85,1), c:tr}, {g:new T.SphereGeometry(3.1,10,8), m:bwM(ch[0],ch[1],ch[2],1.15,0.95,0.8), c:sk}, {g:new T.SphereGeometry(2.7,10,8), m:bwM(hd[0],hd[1],hd[2],0.88,1.12,0.95), c:sk}, {g:new T.SphereGeometry(2.85,10,8), m:bwM(hd[0],hd[1]+0.9,hd[2]-0.6,0.95,1,1), c:[0x3a2a20,0xc8a050,0x201814][(sk>>3)%3]});
      if(pose===0){ limb(g,hip,[-1,6.4,8],2,tr); limb(g,[-1,6.4,8],[0,1.2,7],1.5,sk); limb(g,hip,[1,5.4,-6.5],2,tr); limb(g,[1,5.4,-6.5],[0,1.2,-9],1.5,sk); limb(g,v(ch,0,1.4,2),[2.2,15.6,10.5],1.2,sk); limb(g,[2.2,15.6,10.5],[1.2,17.4,16],1,sk); limb(g,v(ch,0,1.4,-2),[2,18.6,-6],1.2,sk); limb(g,[2,18.6,-6],[0.6,21,-11],1,sk); }
      else if(pose===1){ for(const s of [-1,1]){ limb(g,v(hip,1.4*s,0,0),[5.4*s,2.2,5],2,tr); limb(g,[5.4*s,2.2,5],[5.8*s,-6,4.4],1.5,sk); limb(g,v(ch,2.8*s,1,0),[4.6*s,7,2.6],1.2,sk); limb(g,[4.6*s,7,2.6],[2*s,3.4,6],1,sk); } }
      else for(const s of [-1,1]){ limb(g,v(hip,1.2*s,0,0),[1.6*s,2,-14],1.7,tr); limb(g,[1.6*s,2,-14],[1.8*s,1.4,-21],1.3,sk); limb(g,v(ch,2.8*s,0.6,0.6),[6.4*s,1.4,8+3*s],1.2,sk); limb(g,[6.4*s,1.4,8+3*s],[7*s,-2.4,10+5*s],1,sk); }
      return g; };
    const nR=7; let k=0; const spots=[600,-3600];   // (between the jetties, a few together)
    for(let i=0;i<nR;i++){ const [bc,tr]=COL[i%COL.length], sk=SK[(i*3)%4], o=new T.Group(), P=[];
      const bd=()=>[{g:new T.SphereGeometry(1,14,8), m:bwM(0,0,0,5.4,1.1,23), c:bc},{g:new T.BoxGeometry(1.2,0.3,40), m:bwM(0,1.05,0,1), c:tr},{g:new T.ConeGeometry(1.4,5,6), m:bwM(0,-2.4,-17,0.4,1,1,Math.PI), c:tr}];
      for(let p=0;p<3;p++){ const m=solid(bwMerge(bd().concat(fig(p,sk,tr))), 0xffffff, {key:'surfer', vc:true}); m.material.vertexColors=true; m.visible=false; o.add(m); P.push(m); }
      o.visible=false; add(o); SURF.riders.push({o, P, x0:spots[k++%spots.length]+((i*173)%420)-210, x:0, s:300, st:'sit', t:i*2.1, dir:i%2?1:-1, n:0, u:(i*0.618)%1, y:0, out:false}); } }
  const _su={};
  function surfersTick(dt){ if(!SURF.riders.length) return; const F=SURF, fit=WX.ft>1.8 && WX.ft<9.5 && W.hour>6.5 && W.hour<19 && WX.kind!=='storm';
    for(const r of F.riders){ if(!fit){ if(r.out && r.st==='sit' && Math.random()<dt*0.2){ r.out=false; r.o.visible=false; } if(!r.out) continue; } else if(!r.out){ r.out=true; r.x=r.x0; r.s=0; r.st='sit'; }
      const A=F.H*0.9, line=1.35*(58+3.2*A)+26+40*r.u; r.t+=dt; if(!r.s) r.s=line;
      if(r.st==='sit'){ r.s+=clamp(line-r.s,-1,1)*9*dt; r.x+=clamp(r.x0-r.x,-1,1)*6*dt;
        if(r.t>5+16*r.u){ const n=Math.round(r.s/F.lam+F.P-0.5), d=surfCrest(r.x,n)-r.s; if(d>2 && d<16 && surfSet(n)>0.84){ r.st='ride'; r.n=n; r.t=0; r.dir=Math.random()<0.5?-1:1; } } }
      else if(r.st==='ride'){ const c=surfCrest(r.x,r.n); surfAt(r.x,Math.max(1,c),_su); r.s=c-0.42*_su.w; r.x+=r.dir*(30+34*Math.min(1,r.t))*dt;
        if(r.s<46 || r.t>9+4*r.u || onPier(r.x+r.dir*90, shoreZ(r.x)+20) || (W.groinX||[]).some(g=>Math.abs(g-r.x-r.dir*30)<26)){ r.st='paddle'; r.t=0; if(M_OUT() && Math.abs(r.x-camera.position.x)<1500) burst(r.x,5,shoreZ(r.x)+r.s,0xf4fbff,16,34,0.6,5); } }
      else { r.s+=16*dt; r.x+=clamp(r.x0-r.x,-1,1)*13*dt; if(r.s>=line){ r.st='sit'; r.t=2*r.u; } }
      const near=Math.abs(r.x-camera.position.x)<3200; r.o.visible=near && M_OUT(); if(!near) continue;
      const p=r.st==='ride'?0:r.st==='sit'?1:2; for(let i=0;i<3;i++) r.P[i].visible=i===p;
      const z=shoreZ(r.x)+r.s, y=surfAt(r.x,r.s), dy=(surfAt(r.x,r.s+8)-surfAt(r.x,r.s-8))/16, o=r.o; o.position.set(r.x, 1.6+y, z);
      // (which way he points: along the wave and down it, sat facing out to sea, or paddling out)
      const hd=r.st==='ride' ? (r.dir>0 ? 2.15 : -2.15) : 0; r.hd=r.hd==null ? hd : r.hd+wrapA(hd-r.hd)*Math.min(1,3*dt);
      o.rotation.set(0,0,0); o.rotateY(r.hd); o.rotateX(-Math.atan(dy*Math.cos(r.hd))*0.8); o.rotateZ(r.st==='ride' ? r.dir*(0.22+0.1*Math.sin(r.t*2.6)) : Math.atan(dy*Math.sin(r.hd))*0.6); } }
