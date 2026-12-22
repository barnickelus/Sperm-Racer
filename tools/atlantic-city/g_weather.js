  // ---------- THE WEATHER ----------
  // More than fair days. The sea breeze stiffens; a grey lid of cloud comes over; fog comes in off the water; it rains; a
  // storm blows up with thunder; a heat settles that makes the far end of the boards shimmer; in the autumn of 1929 it is
  // cold; and in the winter of 2027 it is colder, and it snows, and the snow lies. It is the weather of real days, hour by hour (g_almanac.js), and so is the surf that comes with it (g_surf.js).
  // Almost nothing new is drawn for it. What it moves was already there: the sky's own colours, the haze, the two lights,
  // the wind in the clothes and the flags (uWind), the sounds of the air (g_air.js) and what people find to say to each
  // other (g_scene.js reads WX.tags). The rain itself is one drawing of thin lines that stays round the camera.
  const WX_KINDS={   // how hard it blows, how grey the sky, how thick the air, how hard it rains, how hot, how dark under it
    clear:   {wind:0.62, gray:0,    fog:0,    rain:0, heat:0, dark:0, name:'',         say:'The sky clears.'},
    breezy:  {wind:1.3,  gray:0.12, fog:0,    rain:0, heat:0, dark:0, name:'windy',    say:'The wind gets up.'},
    overcast:{wind:0.8,  gray:0.8,  fog:0.12, rain:0, heat:0, dark:0.5, name:'overcast', say:'Cloud comes over.'},
    partly:  {wind:0.8,  gray:0.26, fog:0,    rain:0, heat:0, dark:0.1, name:'', say:''},
    fog:     {wind:0.28, gray:0.6,  fog:1,    rain:0, heat:0, dark:0.1, name:'sea fog',  say:'Fog comes in off the water.'},
    rain:    {wind:1.0,  gray:1,    fog:0.4,  rain:0.8, heat:0, dark:0.55, name:'rain',   say:'It starts to rain.'},
    storm:   {wind:1.55, gray:1,    fog:0.5,  rain:1, heat:0, dark:1, name:'storm',    say:'A storm blows up.'},
    heat:    {wind:0.3,  gray:0,    fog:0.07, rain:0, heat:1, dark:0, name:'hot',      say:'The heat settles in.'},
    snow:    {wind:0.7,  gray:0.94, fog:0.34, rain:0, heat:0, dark:0.22, fall:0.9, name:'snow',  say:'It starts to snow.'} };
  const WX={kind:'clear', name:'', wind:0.62, gray:0, fog:0, rain:0, fall:0, snow:0, heat:0, dark:0, flash:0, F:72, ft:2.5, T:7, tags:['clr','dry'], sea:['roll'], n:0, era:null, hold:null, holdFt:null, holdT:null, mesh:null, veil:null, boltT:9, off:[0,0,0],
    // (for the tests, and for anything that wants a certain sky: hold one kind, or let it turn again)
    set(kind){ WX.hold=WX_KINDS[kind] ? kind : null; if(WX.hold){ WX.kind=WX.hold; WX.name=WX_KINDS[kind].name; } } };
  function wxTick(dt){ const X=WX, A=calTick();   // (the day's own record: g_almanac.js)
    const kind=X.hold || CAL_SKY[A.sky] || 'clear';
    // (a real wind in knots stands in for most of what each kind of weather used to blow)
    const wind=k=>X.hold ? WX_KINDS[k].wind : clamp(0.4*WX_KINDS[k].wind+0.6*(0.22+0.072*A.kt), 0.25, 1.75);
    if(X.era!==W.era){ X.era=W.era; X.kind=kind; X.flash=0; X.ft=A.ft; X.T=A.T;
      const K=WX_KINDS[X.kind]; X.wind=wind(kind)+(OFFS() ? 0.25 : 0); X.gray=K.gray; X.fog=K.fog; X.rain=K.rain; X.heat=K.heat; X.dark=K.dark; X.name=K.name; X.fall=K.fall||0; X.snow=wxLies(A); }
    if(X.kind!==kind){ const was=X.kind; X.kind=kind; X.n++; const K=WX_KINDS[kind];
      if(K.say && !X.hold && !(kind==='clear' && was==='partly') && W.on && !W.cover && !IN.room && !(W.don && W.don.talk)) toast(K.say); }
    X.F=A.F; X.ft+=((X.holdFt!=null ? X.holdFt : A.ft)-X.ft)*Math.min(1, dt/5); X.T+=((X.holdT!=null ? X.holdT : A.T)-X.T)*Math.min(1, dt/5);
    // it turns over a quarter of a minute; the rain waits for the cloud, and goes before it does
    const K=WX_KINDS[X.kind], k=Math.min(1, dt/6); X.name=K.name;
    X.wind+=(wind(kind)+(OFFS() ? 0.25 : 0)-X.wind)*k; X.gray+=(K.gray-X.gray)*k; X.fog+=(K.fog-X.fog)*k; X.heat+=(K.heat-X.heat)*k; X.dark+=(K.dark-X.dark)*k;
    X.rain+=((X.gray>0.6 ? K.rain : 0)-X.rain)*Math.min(1, dt/3.5);
    // (the snow the same; and what lies on the ground comes up as it falls, and goes as the record says it went)
    X.fall+=((X.gray>0.6 ? K.fall||0 : 0)-X.fall)*Math.min(1, dt/5); X.snow+=(Math.min(1, Math.max(X.holdLie!=null ? X.holdLie : wxLies(A), X.fall>0.3 ? Math.min(0.5, X.snow+0.02) : 0))-X.snow)*Math.min(1, dt/9);
    SUNU.acwSnow.value.set(M_OUT() ? X.snow : 0, 0.5+0.5*(1-Math.min(1, X.wind-0.4)), 0, 0);
    // lightning: a flicker of the whole sky, and the thunder after it (g_air.js)
    X.flash=Math.max(0, X.flash-dt*5);
    if(X.kind==='storm' && X.rain>0.7){ X.boltT-=dt; if(X.boltT<=0){ X.boltT=7+16*Math.random(); X.flash=1; X.again=Math.random()<0.6 ? 0.16 : 0; acAir.thunder(0.6+2.6*Math.random()); } }
    if(X.again>0){ X.again-=dt; if(X.again<=0) X.flash=0.8; }
    const tg=X.tags; tg.length=0;
    tg.push(X.rain>0.3 ? 'rn' : X.fall>0.3 ? 'snow' : X.fog>0.6 ? 'fog' : X.gray>0.5 ? 'gry' : 'clr');
    if(X.rain<=0.3 && X.fall<=0.3) tg.push('dry'); if(X.snow>0.3) tg.push('sng');
    if(X.wind>1.05) tg.push('wnd'); if(X.heat>0.5) tg.push('hot');
    if(OFFS() || ((X.rain>0.3 || X.wind>1.05) && (W.hour<8 || W.hour>=20.5))) tg.push('cold');
    // the sea, for what people find to say of it and for who goes in: calm, rolling, big, wild; and a hurricane off the coast
    const se=X.sea; se.length=0; se.push(X.ft<1.6 ? 'calm' : X.ft<4.4 ? 'roll' : X.ft<7.6 ? 'big' : 'wild'); if(X.T>=11 && X.ft>=2) se.push('swell'); if(A.gale) se.push('gale');
    // the rain: only while it falls, and never indoors
    const M=X.mesh;
    if(M){ const sn=X.fall>X.rain, on=(X.rain>0.02 || X.fall>0.02) && M_OUT(); M.visible=on;   // (snow is the same drawing: slower, softer, wandering on the wind)
      if(on){ const U=M.material.uniforms, fall=sn ? 84 : 620, sl=sn ? 0.5+0.9*X.wind : 0.16+0.2*(X.wind-0.6), o=X.off; U.uFlake.value=sn ? 1 : 0; U.uT.value=W.t;
        o[1]=(o[1]+dt*fall)%WX_BOX[1]; o[0]=(o[0]+dt*fall*sl*0.447)%WX_BOX[0]; o[2]=(o[2]-dt*fall*sl*0.894+WX_BOX[2])%WX_BOX[2];
        U.uOff.value.set(o[0],o[1],o[2]); U.uSlant.value.set(0.447*sl,-0.894*sl); U.uA.value=sn ? 0.95*Math.min(1, X.fall*1.2) : (0.3+0.16*(1-(W.night||0)))*Math.min(1,X.rain*1.2)*(0.8+0.3*X.rain);
        U.uCam.value.copy(camera.getWorldPosition(_wxV)); U.uPx.value.set(camera.aspect, 0.0042); } } }
  // the sky under it: greyed and flattened by cloud, lost altogether in fog, bleached at the horizon by heat
  const _wxC=new T.Color(), _wxV=new T.Vector3();
  function wxSky(s){ const g=WX.gray, f=WX.fog, h=WX.heat, n=s.night, fl=WX.flash;
    if(g>0.01) for(const k of ['zen','mid','hor','glow','fog']){ const c=s[k], l=(c.r*0.3+c.g*0.59+c.b*0.11)*(k==='glow' ? 0.7 : 0.86)+0.1*(1-n)*(k==='zen' ? 1 : 0.5);
      _wxC.setRGB(l*0.96, l*0.99, l*1.04); c.lerp(_wxC, 0.92*g); }
    if(f>0.01) for(const k of ['zen','mid','hor','glow']) s[k].lerp(s.fog, Math.min(1, f*(k==='zen' ? 0.86 : 0.97)));
    if(h>0.01){ _wxC.setRGB(1,0.95,0.82); s.hor.lerp(_wxC, 0.3*h*(1-n)); s.fog.lerp(_wxC, 0.3*h*(1-n)); s.mid.lerp(_wxC, 0.14*h*(1-n)); }
    if(fl>0.01){ _wxC.setRGB(0.86,0.9,1); for(const k of ['zen','mid','hor','fog']) s[k].lerp(_wxC, 0.6*fl); } }
  // the air and the lights under it (after the day has set them: g_life.js). This world is painted, not lit: what dims it
  // under cloud is its own dusk coming on a little (and with it its lamps and its windows), and what veils it is the kit's
  // depth of the air: a grey that thickens with distance in rain, and in fog a bank that lies low on the sea and the sand,
  // which a bird can climb out of. Where the kit's air is not drawing (a weak device), the plain haze carries more of it.
  function wxAir(n, s){ const X=WX, g=X.gray, f=X.fog, r=X.rain, lx=LUX.on && LUX.ok!==false && !LUX.lite && !LUX.trial, v=Math.max(f, 0.55*r);
    if(PPL.u) PPL.u.uWind.value.z=X.wind;
    if(!M_OUT()){ if(X.veil) X.veil.visible=false; return; }   // (indoors the day's own settings stand)
    if(scene.fog){ scene.fog.near=lerp(1400, 110, v); scene.fog.far=lerp(scene.fog.far, lx ? 3600 : 1900, Math.pow(v, 0.6)); }
    BW_U.uNight.value=Math.max(n, 0.2*g+0.2*r);
    sun.intensity*=1-0.66*g; hemi.intensity*=1+0.2*g*(1-n);
    if(X.flash>0.01 || X.lit){ LUX.flash=0.2*X.flash; X.lit=X.flash>0.01; }
    if(W.moon) W.moon.material.opacity*=1-0.92*Math.max(g, f);
    if(W.clouds) for(const c of W.clouds) c.sp.material.opacity=1-0.9*f;
    // the shade under heavy cloud: one sheet over the whole picture that takes light out of it, most from the reds (less of it
    // at night, which is dark already; none of it in the instant of a flash)
    const dk=X.dark*(1-0.55*n)*(1-X.flash), V=X.veil; if(V){ V.visible=dk>0.01 && M_OUT();
      if(V.visible){ const e=lx ? 2.2 : 1, c=V.material.uniforms.uMul.value; c.set(Math.pow(1-0.36*dk, e), Math.pow(1-0.33*dk, e), Math.pow(1-0.25*dk, e)); } }
    const L=W.lux; if(L){ L.heat=1.1*HEAT.k; L.heatNear=lerp(560, 340, X.heat); L.heatFar=lerp(3000, 2000, X.heat);
      if(LUX.wp>0.001){ L.warp=1; _wxC.copy(s.hor).lerp(_wxW, 0.3); L.warpCol=_wxC.setRGB(0.3+0.7*_wxC.r, 0.3+0.7*_wxC.g, 0.3+0.7*_wxC.b).getHex(); }
      const hex=_wxC.copy(s.fog).lerp(s.hor, 0.3).multiplyScalar(1-0.34*dk).getHex();
      L.aer=Math.max(0.8*f, 0.66*r, 0.34*g); L.aerY=0; L.aerH=lerp(900, 300, f); L.aerDen=0.00022+0.0011*f+0.00055*r; L.aerCol=hex; L.aerZen=hex; L.aerSky=0; L.aerSun=0;
      L.mist=0.9*sm(0.3, 0.9, f); L.mistY=0; L.mistH=170; L.mistDen=0.0026; L.mistAir=0; L.mistCol=hex; L.mistWisp=0.6; L.mistScale=0.0042; L.mistRise=0.5; L.mistGlow=0.5;
      // (in a heat, a thin glare the colour of the sand lies low over the beach, as over the boards at Salt Point by day)
      const gl=0.2*X.heat*(1-n)*(1-sm(0.2, 0.5, f));
      if(gl>L.mist){ L.mist=gl; L.mistH=90; L.mistDen=0.0009; L.mistCol=0xf7e6c2; L.mistWisp=0.3; L.mistScale=0.003; L.mistRise=0.25; L.mistGlow=0.3; } } }

  // ---------- THE AIR'S OTHER TRICKS: the racing courses' own. The kit draws them; nothing here is new drawing ----------
  // THE HEAT OFF THE GROUND, as on the boards at Salt Point. On a warm bright day the far sand, the far end of the boards and
  // the sea's edge swim: bands of bent light that climb. The kit bends only what is far and near level, which is right for
  // someone standing on a road. A bird's lens looks down from anywhere, so here the lens must also be low; and it goes by
  // what lies ahead: most over sand, less over the boards and the streets, least over the water. None in the autumn of
  // 1929 or the winter of 2027, under cloud, in rain or fog, or at night. A breeze thins it. In a heat it is at its most and comes nearer.
  const HEAT={k:0, t:0, want:0, d:new T.Vector3(), off:{sand:1, deck:0.7, town:0.6, rail:0.6, lamp:0.6, roof:0.45, sea:0.3}}, _wxW=new T.Color(1,1,1);
  function heatWant(hour, night, gray, rain, fog, wind, heat, ground, camY, autumn){
    const day=sm(9.5, 12, hour)*(1-sm(16.5, 18.5, hour)), sky=(1-gray)*(1-rain)*(1-fog)*(1-0.5*clamp(wind-0.7, 0, 1));
    return (autumn ? 0 : 1)*day*(1-night)*sky*ground*(1-sm(170, 640, camY))*(0.55+0.45*heat); }
  function heatTick(dt){ const X=WX, H=HEAT; H.t-=dt;
    if(H.t<=0){ H.t=0.3;
      if(!M_OUT()) H.want=0;
      else { const c=camera.position, d=camera.getWorldDirection(H.d), hl=Math.hypot(d.x, d.z)||1; let g=0;
        for(const q of [[450,0.25],[1000,0.4],[1900,0.35]]) g+=q[1]*(H.off[groundKind(c.x+d.x/hl*q[0], c.z+d.z/hl*q[0])]||0.5);
        H.want=heatWant(W.hour, W.night||0, X.gray, X.rain, X.fog, X.wind, X.heat, g, c.y, OFFS()); } }
    H.k+=(H.want-H.k)*Math.min(1, 1.2*dt); }
  // THE STOOP. In the races a boost tears the air open into a tunnel. Here it is the bird folding his wings and dropping:
  // streaks of air run out past the picture's edge from the point he is falling toward, and in a long hard stoop the edges
  // close in a little. Never the whole tunnel: this is a gull, not a rocket. It opens fast and closes slowly, as the kit's
  // does. A player who asked for less motion never sees it, and the kit sees to that too.
  const DIVE={k:0, r:[{you:true, x:0, y:0, z:0, head:0}]};
  function diveWant(stoop, vy, v){ const k=stoop ? clamp((-vy-90)/190, 0, 1)*sm(215, 400, v) : 0; return k>0.05 ? 0.2+0.32*k : 0; }
  function diveTick(dt){ const B=me(), r=B.r, D=DIVE;
    const want=wlRM() || !M_OUT() ? 0 : diveWant(B.mode==='air' && r.stoop, B.vy, B.v); D.k=want;
    if(want>0) LUX.wpPk=Math.max(want, LUX.wp>0.02 ? LUX.wpPk||0 : 0);
    LUX.wp+=(want-LUX.wp)*(1-Math.exp(-(want>LUX.wp ? 5 : 3.4-2*(LUX.wpPk||0.6))*dt));
    if(LUX.wp<0.004 && want===0){ LUX.wp=0; LUX.wpPk=0; }
    LUX.wpT=(LUX.wpT||0)+dt*(0.5+LUX.wp);
    // (its throat is the point he is falling toward. The kit looks 260 ahead of "the racer you drive"; that racer is put there)
    const vx=Math.sin(r.head)*B.v, vz=Math.cos(r.head)*B.v, l=Math.hypot(vx, B.vy, vz)||1, q=D.r[0];
    q.x=r.x+vx/l*700; q.y=r.y+B.vy/l*700-5; q.z=r.z+vz/l*700-260; }
  function airFx(dt){ heatTick(dt); diveTick(dt); }
  // the frame drawn through the kit, which finds the warp's throat from the racer "you drive"
  function airDraw(){ const rc0=racers; if(LUX.wp>0.001) racers=DIVE.r; try{ luxRender(); } finally{ racers=rc0; } }
  // the rain: streaks in a box that is always round the camera (those that leave one side come in at the other). Each is a
  // sliver two triangles wide, widened on the screen so that it is as thin on a phone as on a desk.
  const WX_BOX=[1300, 800, 1300];
  const wxLies=A=>{ const i=A.lie||0; return i<0.4 ? 0 : clamp(0.28+0.72*(i-0.4)/5, 0, 1); };   // (inches lying to how much of the ground is white)
  function wxBuild(){ WX.mesh=null; WX.veil=null; WX.era=null;
    const N=2600, pos=new Float32Array(N*12), end=new Float32Array(N*8), idx=new Uint16Array(N*6);
    for(let i=0;i<N;i++){ const x=Math.random()*WX_BOX[0], y=Math.random()*WX_BOX[1], z=Math.random()*WX_BOX[2];
      for(let k=0;k<4;k++){ pos.set([x,y,z], (i*4+k)*3); end[(i*4+k)*2]=k>>1; end[(i*4+k)*2+1]=(k&1)*2-1; }
      idx.set([i*4,i*4+1,i*4+2, i*4+2,i*4+1,i*4+3], i*6); }
    const geo=new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos,3)); geo.setAttribute('aEnd', new T.BufferAttribute(end,2)); geo.setIndex(new T.BufferAttribute(idx,1));
    const m=new T.ShaderMaterial({transparent:true, depthWrite:false, fog:false, side:T.DoubleSide,
      uniforms:{uOff:{value:new T.Vector3()}, uCam:{value:new T.Vector3()}, uSlant:{value:new T.Vector2()}, uPx:{value:new T.Vector2(1.6,0.0042)}, uA:{value:0}, uFlake:{value:0}, uT:{value:0}, uBox:{value:new T.Vector3(...WX_BOX)}},
      vertexShader:`attribute vec2 aEnd; uniform vec3 uOff, uCam, uBox; uniform vec2 uSlant, uPx; uniform float uA, uFlake, uT; varying float vA; varying vec2 vQ;
        void main(){ vec3 q=position+vec3(uOff.x,-uOff.y,uOff.z); q.xz+=uFlake*7.0*vec2(sin(uT*1.1+position.y*0.7), cos(uT*0.9+position.x*0.7)); q=mod(q-uCam+0.5*uBox, uBox)-0.5*uBox;
          vec3 d=vec3(uSlant.x,-1.0,uSlant.y)*(30.0+26.0*fract(position.x*0.37)); float fs=1.5+1.7*fract(position.x*0.37); if(uFlake>0.5) d=vec3(0.0,-fs,0.0);
          vec4 a=projectionMatrix*viewMatrix*vec4(q+uCam,1.0), b=projectionMatrix*viewMatrix*vec4(q+d+uCam,1.0);
          vec2 dr=(b.xy/max(b.w,0.001)-a.xy/max(a.w,0.001))*vec2(uPx.x,1.0); dr/=max(length(dr),1e-5);
          vec4 p=mix(a,b,aEnd.x); vQ=vec2(aEnd.y,aEnd.x*2.0-1.0); p.xy+=vec2(-dr.y/uPx.x, dr.x)*aEnd.y*(uFlake>0.5 ? 0.5*fs*projectionMatrix[1][1] : uPx.y*p.w);
          vA=uA*(1.0-smoothstep(0.3*uBox.x,0.5*uBox.x,length(q.xz)))*smoothstep(16.0,70.0,a.w)*(uFlake>0.5 ? 1.0 : 0.45+0.55*aEnd.x)*(0.6+0.4*fract(position.z*0.61));
          gl_Position=min(a.w,b.w)<1.0 ? vec4(0.0,0.0,2.0,1.0) : p; }`,
      fragmentShader:`uniform float uFlake; varying float vA; varying vec2 vQ; void main(){ if(uFlake>0.5){ if(dot(vQ,vQ)>1.0) discard; gl_FragColor=vec4(1.0,1.0,1.0,min(1.0,vA*1.3)); } else gl_FragColor=vec4(0.86,0.9,0.96,vA); }`});
    const M=new T.Mesh(geo, m); M.frustumCulled=false; M.visible=false; M.renderOrder=11; WX.mesh=add(M);
    const V=new T.Mesh(new T.PlaneGeometry(2,2), new T.ShaderMaterial({transparent:true, depthTest:false, depthWrite:false, fog:false, blending:T.MultiplyBlending, uniforms:{uMul:{value:new T.Vector3(1,1,1)}},
      vertexShader:`void main(){ gl_Position=vec4(position.xy, 0.0, 1.0); }`, fragmentShader:`uniform vec3 uMul; void main(){ gl_FragColor=vec4(uMul, 1.0); }`}));
    V.frustumCulled=false; V.visible=false; V.renderOrder=10; WX.veil=add(V); }
  const M_OUT=()=>!IN.room && !IN.ph && GATE.ph!=='count' && GATE.ph!=='jin';   // (out of doors, and not between the years: while they crawl in or out the weather is there already)
