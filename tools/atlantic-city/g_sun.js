
  // ---------- THE SUN AND ITS SHADOWS ----------
  // The sun goes over the town as it really does at this latitude (sunDir, b_world.js): up out of the sea in the north-east on
  // a summer morning, high in the south at midday, down over the town in the west in the evening; lower all day in October
  // 1929. Three things follow it:
  //  THE LIGHT on every surface: the cel light is the sun's direction (the moon's by night, a fixed lamp indoors), so a face
  //   turns from light to shade as the day goes;
  //  THE SHADE of the buildings: a map of how high the shade reaches over each spot, worked out on the graphics card from the
  //   town's roofs (SHADE, below) and read by every lit surface and by the people: the boardwalk goes into the hotels' shadow
  //   in the evening, and someone walking out of it comes into the light;
  //  THE SHADOWS that people, birds and things cast: each is drawn a second time, flattened onto its ground along the sun, and
  //   the flattened shapes are laid on as one glaze (SHADOWS, below): long in the morning and the evening, short at noon,
  //   moving with whoever casts them; gone under cloud, in fog, at night and indoors.
  // The shaders are this world's own: every surface the kit patched for this world is patched again here, with a program key
  // of its own ('acws-'), so the kit and the race game are untouched.
  const SUN={ on:false, built:false, ks:0, kc:0, castOn:false, casts:[], twins:[], quad:null, hfT:null, maxH:0, nx:0, nz:0, nb:12,
    rt:[null,null], front:0, band:-1, bd:new T.Vector3(), lastD:new T.Vector3(0,-1,0), age:0,
    mScene:null, mCam:null, mMat:null, el:0, bad:false, nite:false, glz:new T.Vector3(0.11,0.07,0.24) };
  const SUNU={ acwL:{value:new T.Vector3(-0.42,0.62,0.66).normalize()}, acwSL:{value:new T.Vector3(0,1,0)}, acwCam:{value:new T.Vector3()}, acwShT:{value:null},
    acwShW:{value:new T.Vector4(0,0,1,1)}, acwShK:{value:new T.Vector4(0,0,0,0)}, acwSnow:{value:new T.Vector4(0,1,0,0)}, acwLampK:{value:new T.Vector4(0,0,0,0)}, acwLampA:{value:new T.Vector4(0,0,0,0)}, acwFlash:FW.flash, acwLmG:LAMPU.acwLmG, acwWet:LAMPU.acwWet };
  const _sunL=new T.Vector3(), _sunM=new T.Vector3(), _sunV=new T.Vector3();

  // the sand's height (sandY, a_head.js) in a shader
  const SUN_SAND=`float acwSandY(vec2 p){ if(p.y<${MAP.BW_Z1.toFixed(1)}) return 16.0;
    float s=1150.0+40.0*sin(p.x*0.0011)+18.0*sin(p.x*0.0047+1.3), t=(p.y-${MAP.BW_Z1.toFixed(1)})/(s-${MAP.BW_Z1.toFixed(1)});
    return p.y<=s ? 16.0-14.0*pow(t,1.4)+1.2*sin(p.x*0.013+p.y*0.02)*(1.0-t) : p.y>s+120.0 ? -14.0 : 2.0-16.0*min(1.0,(p.y-s)/120.0); }
`;
  // in every lit surface: the light, and the buildings' shade over the place (the map is read between its texels, so the
  // shade's edge is a line, not a staircase; at the map's border the shade gives out softly)
  // (acwCam: where the lens is. Three.js tells a plain material nothing of it, so the kit's distance (its line breaking into
  //  dashes, then dots, then going) was measured from the middle of the map, and away from it the windows lost their frames
  //  and the sand its ripples. Here every surface is told, and the line is drawn by its distance from the eye, as meant.)
  const SUN_FDECL=`uniform vec3 acwL, acwCam; uniform sampler2D acwShT; uniform vec4 acwShW, acwShK;
  #define BW_L acwL
  #define cameraPosition acwCam
  float acwNear(float a, float b){ return 1.0-smoothstep(a,b,distance(vSW,acwCam)); }
  // (acwShW: the map's corner, x and z, and its size in spots; a spot is one cell of the height field)
  float acwSd(vec2 i){ vec4 t=texture2D(acwShT,(i+0.5)/acwShW.zw); return (t.r*65280.0+t.g*255.0)*0.0625-64.0; }
  float acwShadeRaw(vec3 p){ vec2 q=(p.xz-acwShW.xy)/${HF.C.toFixed(1)}, e=min(q,acwShW.zw-q);
    if(acwShK.z<0.5 || e.x<1.0 || e.y<1.0) return 0.0;
    vec2 f=q-0.5, i=floor(f), o=vec2(1.0,0.0); f-=i;
    float S=mix(mix(acwSd(i),acwSd(i+o.xy),f.x), mix(acwSd(i+o.yx),acwSd(i+o.xx),f.x), f.y);
    return smoothstep(-2.5,2.5,S-p.y)*smoothstep(1.0,20.0,min(e.x,e.y)); }
  float acwShade(vec3 p, vec3 N){ if(acwShK.x<0.002) return 0.0; return acwShadeRaw(p+N*vec3(6.0,3.0,6.0))*acwShK.x; }
`;
  // in a shadow (the second drawing of a caster): flattened onto its ground along the sun. g: the ground's height, or for
  // something on the sand -1000 plus its own height (the shadow then lies on the sand where it falls, not level with its foot)
  const SUN_VCAST=()=>SUN_SAND+'uniform vec4 acwLampK, acwLampA;\n'+LAMP_AT()+LAMP_VCAST+`vec3 acwCast(vec3 p, float g, vec2 o){ vLm=vec4(0.0); if(acwShK.w<0.02) return acwLampCast(p,g,o); vec2 k=acwSL.xz/max(acwSL.y,0.18); float g0=g<-500.0 ? g+1000.0 : g;
    if(g<-500.0) g0=acwSandY(p.xz-k*max(p.y-g0,0.0));
    p.xz-=k*max(p.y-g0,0.0); p.y=g0+0.6; return p; }
`;
  // ...and only where it lands on the ground it was cast for (a lamp's shadow on the boards ends at their edge; none on the
  // sea), and not where a building's shade already lies
  // THE SNOW, in the winter of 2027 only: on whatever faces up and is out of doors. Thin, it lies in patches with the ground
  // showing; deep, it covers. Where people walk and cars drive it is trodden and ploughed away: a grey track down the middle
  // of the boards, the wheel lanes of the avenues; and the sea has taken it off the wet sand. (acwSnow.x: how much lies.)
  const SUN_SNOW=()=>{ const A=MAP, S2=(A.STREET/2).toFixed(1); return COAST_GLSL+`uniform vec4 acwSnow;
  // (its own noise: the kit's is not yet known where this is put in)
  float acwSH(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
  float acwSN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(acwSH(i),acwSH(i+vec2(1.0,0.0)),f.x), mix(acwSH(i+vec2(0.0,1.0)),acwSH(i+vec2(1.0,1.0)),f.x), f.y); }
  vec3 acwSnowOn(vec3 c, vec3 N){ float k=acwSnow.x; if(k<0.01 || N.y<0.42) return c;
    vec2 p=vSW.xz; float y=vSW.y, n=0.62*acwSN(p*0.017)+0.38*acwSN(p*0.071+3.1), w=0.0, slush=0.0;
    if(p.y>${(A.BW_Z0-4).toFixed(1)} && abs(y-${A.DECK_Y.toFixed(1)})<2.5){ float u=p.y<${(A.BW_Z1+4).toFixed(1)} ? min(p.y-${A.BW_Z0.toFixed(1)}, ${A.BW_Z1.toFixed(1)}-p.y)/(${(A.BW_Z1-A.BW_Z0).toFixed(1)}*0.5) : 0.55;
      w=0.85*smoothstep(0.16,0.42,u+0.16*(n-0.5)); slush=w; }
    else if(p.y<=${(A.BW_Z0-4).toFixed(1)} && abs(y-${A.TOWN_Y.toFixed(1)})<3.0){ float av=min(min(abs(p.y-(${A.PACIFIC.toFixed(1)})),abs(p.y-(${A.ATLANTIC.toFixed(1)}))),abs(p.y-(${A.ARCTIC.toFixed(1)}))), st=abs(mod(p.x+${S2},${A.STREET.toFixed(1)})-${S2});
      w=0.95*max(1.0-smoothstep(${(A.AVE_W/2-14).toFixed(1)},${(A.AVE_W/2-3).toFixed(1)},av+6.0*(n-0.5)), 1.0-smoothstep(28.0,38.0,st+6.0*(n-0.5))); slush=w; }
    else if(y<20.0 && (p.y>${A.BW_Z1.toFixed(1)} || p.x>${(A.INLET_X-420).toFixed(1)})){ float sz=p.y-acwCoast(p); w=smoothstep(sz-240.0,sz-150.0,p.y+70.0*(n-0.5)); }
    float on=smoothstep(0.0,0.035,k*1.25-w-n*0.98+0.04)*smoothstep(0.42,0.62,N.y);
    vec3 s=mix(${bwG3(0xe4eaf6)}, ${bwG3(0xfbfcff)}, smoothstep(0.35,0.62,n));
    c=mix(c, mix(c,${bwG3(0xb8b8c4)},0.45), slush*k*0.7*smoothstep(0.5,0.75,acwSN(p*0.05+9.0)));
    return mix(c, s, on); }
`; };
  const SUN_FCAST=()=>`uniform float acwCastK; varying vec4 vLm;
  `+SUN_SAND+`float acwBaseY(vec2 p){
    if(p.x>=${MAP.BW_X0.toFixed(1)} && p.x<=${MAP.BW_X1.toFixed(1)} && p.y>=${MAP.BW_Z0.toFixed(1)} && p.y<=${MAP.BW_Z1.toFixed(1)}) return ${MAP.DECK_Y.toFixed(1)};
    ${PIERS.map(q=>`if(abs(p.x-(${q.x.toFixed(1)}))<=${(q.w/2).toFixed(1)} && p.y>=${(MAP.BW_Z1-2).toFixed(1)} && p.y<=${q.z1.toFixed(1)}) return ${MAP.DECK_Y.toFixed(1)};`).join('\n    ')}
    if(p.y>=${(MAP.BW_Z1-40).toFixed(1)} || (p.y>=${MAP.BW_Z0.toFixed(1)} && (p.x<${MAP.BW_X0.toFixed(1)} || p.x>${MAP.BW_X1.toFixed(1)}))) return acwSandY(p);
    return ${MAP.TOWN_Y.toFixed(1)}; }
`;
  const SUN_CAST_FRAG=`{ float g=vSW.y-0.6, b=acwBaseY(vSW.xz);
    vec2 lq=vSW.xz-vLm.xy;
    float s=(vLm.w>0.0 ? 0.8*vLm.w*exp(-dot(lq,lq)/vLm.z) : acwShK.y*(1.0-acwShadeRaw(vSW+vec3(0.0,2.4,0.0))))*acwCastK*(1.0-smoothstep(2.0,4.0,abs(b-g)))*step(0.5,b);
    diffuseColor=vec4(0.0,0.0,0.0,1.0-s); }`;

  // ---------- BY NIGHT: THE LAMPS' LIGHT ON THE BOARDS ----------
  // The steward, 31 December 2026: "I want to really be able to see the glow of light from the street lamps and building lights on the
  // boardwalk around dusk and through the night." Until then night was the day's picture a little dimmer and bluer, the same from end
  // to end; a lamp was a bright globe that lit nothing. Now what the moon alone lights is darker and bluer, and under each lamp of the
  // boardwalk and the piers lies a warm pool, and the shop fronts spill theirs across the near half of the boards. The lamps stand in
  // rows at even steps (b_world.js), so a pool is worked out from where a point is, at no cost in things to draw. What shines by itself
  // (a globe, a lit window, a sign of bulbs) is left as it is. acwLampK: how far into night; the shops; the lamps; how dark the rest.
  // (acwLN: the side the light comes from at this place: the lamps' together, each by how much of it comes here; out of their light the moon's. The ground keeps the moon's)
  const LAMP_GL=(mild,grd)=>{ const A=MAP, f=v=>v.toFixed(1), Y=A.DECK_Y, R2='5600.0';
    const piers=PIERS.map(p=>`{ float dx=p.x-(${f(p.x)}); if(abs(dx)<${f(p.w/2+100)} && p.z<${f(p.z1)}){ float za=mod(p.z-(${f(A.BW_Z1+40)}),240.0)-120.0, zb=mod(p.z-(${f(A.BW_Z1+160)}),240.0)-120.0, xa=dx+${f(p.w/2-22)}, xb=dx-(${f(p.w/2-22)}); float ea=exp(-(xa*xa+za*za)/${R2}), eb=exp(-(xb*xb+zb*zb)/${R2}); P+=ea+eb;${grd ? '' : ` G+=ea*normalize(vec3(-xa,${f(Y+84)}-p.y,-za))+eb*normalize(vec3(-xb,${f(Y+84)}-p.y,-zb));`} } }`).join('\n      ');
    const ax0=f(A.X0+1200);
    return `uniform vec4 acwLampK, acwLampA, acwFlash;
  float acwLl=0.0;${grd ? '' : ' vec3 acwLN=vec3(0.0,1.0,0.0);\n  #undef BW_L\n  #define BW_L acwLN'}
  void acwLampAt(){ ${grd ? '' : 'acwLN=acwL; vec3 G=vec3(0.0);'} float n=acwLampK.x; if(n<0.004) return;
    vec3 p=vSW; float L=0.0, P=0.0, deck=smoothstep(${f(Y-14)},${f(Y-4)},p.y), yk=1.0-smoothstep(${f(Y+70)},${f(Y+170)},p.y);
    if(yk>0.0 && p.z>-160.0 && p.z<3100.0 && p.x>${f(A.BW_X0-300)} && p.x<${f(A.BW_X1+300)}){
      if(p.z<${f(A.BW_Z1+260)}){ float a=mod(p.x-(${f(A.BW_X0+120-130)}),260.0)-130.0, b=mod(p.x-(${f(A.BW_X0+250-130)}),260.0)-130.0, za=p.z-(${f(A.BW_Z1-40)}), zb=p.z-(${f(A.BW_Z0+34)});
        float ea=exp(-(a*a+za*za)/${R2}), eb=exp(-(b*b+zb*zb)/${R2}), es=acwLampK.y*exp(-max(p.z-(${f(A.BW_Z0)}),0.0)/80.0)*step(-70.0,p.z)*(0.7+0.3*sin(p.x*0.0242)*sin(p.x*0.0071+1.3))*deck;
        L=acwLampK.z*(ea+eb)*(p.z>${f(A.BW_Z1)} ? 0.8 : deck)+es;${grd ? '' : ` G+=ea*normalize(vec3(-a,${f(Y+84)}-p.y,-za))+eb*normalize(vec3(-b,${f(Y+84)}-p.y,-zb))+es*vec3(0.0,0.35,-0.94)*step(4.0,p.z);`} }
      if(p.z>${f(A.BW_Z1+30)}){
      ${piers}
        L+=acwLampK.z*P*deck; } }
    // (behind the boards: the lamps of the three avenues, where d10_avenues.js stands them, and what the shop windows and lit doors throw on the
    //  pavement and on whoever goes by. acwLampA: the later years' tall lamps or not; the windows; the lamps; one in six of them dead)
    else if(p.z<-330.0 && p.z>-2110.0 && p.y<${f(A.TOWN_Y+230)}){ float i=p.z>-980.0 ? 0.0 : p.z>-1640.0 ? 1.0 : 2.0, zz=i<0.5 ? ${f(A.PACIFIC)} : i<1.5 ? ${f(A.ATLANTIC)} : ${f(A.ARCTIC)}, dz=p.z-zz, ad=abs(dz), h=p.y-${f(A.TOWN_Y)}; vec2 d; float R=3600.0, on=1.0;
      if(ad<150.0){ if(acwLampA.x>0.5){ float k=floor(p.x/${f(AVN.LAMP)}), s=mod(k+i,2.0)<0.5 ? 1.0 : -1.0; d=vec2(p.x-(k+0.5)*${f(AVN.LAMP)},dz-s*23.0); R=6400.0; on=1.0-acwLampA.w*step(mod(k+i*3.0,6.0),0.5); }
        else { float at=i>0.5 && i<1.5 ? 1.0 : 0.0, sp=mix(${f(AVN.LAMP)},260.0,at), k=floor((p.x-(${ax0})*at)/sp+0.5*at), s=at>0.5 ? sign(dz) : mod(k+i,2.0)<0.5 ? 1.0 : -1.0; d=vec2(p.x-(at>0.5 ? ${ax0}+k*sp : (k+0.5)*sp), dz-s*mix(71.0,54.0,at)); }
        float ea=acwLampA.z*on*exp(-dot(d,d)/R);${grd ? '' : ` G+=ea*normalize(vec3(-d.x,(acwLampA.x>0.5 ? 182.0 : 85.0)-h,-d.y))+acwLampA.y*exp(-max(101.0-ad,0.0)/24.0)*step(ad,98.0)*vec3(0.0,0.35,0.94*sign(dz));`}
        L=ea*(1.0-smoothstep(acwLampA.x>0.5 ? 165.0 : 80.0, acwLampA.x>0.5 ? 200.0 : 130.0, h));
        L+=acwLampA.y*exp(-max(101.0-ad,0.0)/24.0)*step(ad,100.5)*(0.72+0.28*sin(p.x*0.0242)*sin(p.x*0.0071+1.3))*(1.0-smoothstep(55.0,95.0,h)); yk=1.0; } }
    acwLl=clamp(L*yk,0.0,1.0); acwLl*=acwLl*(3.0-2.0*acwLl);${grd ? '' : `
    { float gl=length(G); if(gl>1e-4) acwLN=normalize(mix(acwL, G/gl, 0.92*n*smoothstep(0.03,0.4,acwLl))); }`} }
  vec3 acwLampOn(vec3 c){ float n=acwLampK.x; if(n<0.004) return c; vec3 p=vSW;
    float em=smoothstep(2.0,3.0,max(c.r,max(c.g,c.b))), l=acwLl, tz=mix(0.9,1.0,smoothstep(-420.0,-160.0,p.z));
    vec3 dark=c*${mild ? 'vec3(0.74,0.78,0.92)' : 'mix(vec3(0.6,0.64,0.84),vec3(0.3,0.36,0.62),tz*acwLampK.w)'}, lit=c*${mild ? 'vec3(1.12,1.04,0.9)' : 'vec3(1.5,1.22,0.82)'};
    vec3 o=mix(c, mix(dark,lit,l), n*(1.0-em)); if(acwFlash.w>0.01){ float fd=length(p.xz-vec2(${f(PIER('grand').x)},${f(PIER('grand').z1+300)})); o+=c*acwFlash.rgb*(0.75*exp(-fd/1500.0)*(1.0-em)); }   // (a shell going off over the sea: g_hours.js)
    return o; }\n`; };
  // (mild: what the kit made itself, the two birds first of all, stays readable in the dark)
  // (the sea and the sky have their own night; and what is drawn over the picture is not a thing the lamps light)
  const LAMP_NOT=/(^|-)(sea$|surf|swirl|dumpswirl|sky|cloud|star|moon|wx|rain$|fog$|heat|pplsh|bub|cast|glow|globe|siglamp|ark-lit|ark-scr|screen|ledball|neon|bulb|sign$|nearsign|sframe)/;
  // the glow round each lamp's head: one soft point each, all of them in one go
  function lampGlow(){ SUN.glow=null; if(!W.lamps || !W.lamps.length) return; const avn=W.lampsAv||[]; const c=document.createElement('canvas'); c.width=c.height=64; const g=c.getContext('2d'), r=g.createRadialGradient(32,32,0,32,32,32);
    r.addColorStop(0,'rgba(255,240,204,1)'); r.addColorStop(0.14,'rgba(255,222,160,0.6)'); r.addColorStop(0.4,'rgba(255,204,128,0.2)'); r.addColorStop(1,'rgba(255,200,120,0)'); g.fillStyle=r; g.fillRect(0,0,64,64);
    const geo=new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(W.lamps.concat(avn).flat(),3));
    // (its own small program: a halo neither swells past a size close by nor piles into a streak far down the boards; and it is drawn after the sky, which would paint over it)
    const P=new T.Points(geo, new T.ShaderMaterial({uniforms:{map:{value:new T.CanvasTexture(c)}, uOp:{value:0}, uScale:{value:400}}, transparent:true, blending:T.AdditiveBlending, depthWrite:false, fog:false,
      vertexShader:'uniform float uScale; varying float vA; void main(){ vec4 mv=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mv; float d=max(-mv.z,1.0); gl_PointSize=clamp(150.0*uScale/d, 3.0, 0.6*uScale); vA=1.0-0.8*smoothstep(500.0,2400.0,d); }',
      fragmentShader:'uniform sampler2D map; uniform float uOp; varying float vA; void main(){ vec4 t=texture2D(map, gl_PointCoord); gl_FragColor=vec4(t.rgb, t.a*uOp*vA); }'}));
    P.name='acw-lampglow'; P.frustumCulled=false; P.visible=false; P.renderOrder=40; W.root.add(P); SUN.glow=P; }
  // the lights that lie on the water by night (b_world.js, LIGHT ON THE WATER): each pier's two rows of lamps, as they were stood; the
  // lit windows of what stands on the piers in this year, a row of them down each side; the wheel and the tower, a light each; and
  // the lamps along the rail of the boardwalk
  // (a tablet that has twice had to draw less to keep its pace, g_pace.js, goes without the lamps' roads and keeps the sun's and the moon's)
  function seaLights(){ const R=SEAL.acwSeaR.value, C=SEAL.acwSeaC.value, E=SEAL.acwSeaE.value, Y=MAP.DECK_Y, A=MAP; let n=0; for(const v of R) v.set(0,0,0,0);
    const row=(x,z0,y,cnt,c,k,face,step,kr,kt,far)=>{ if(n>=12 || cnt<1) return; R[n].set(x,z0,y,cnt); const q=new T.Color(c).convertSRGBToLinear(); C[n].set(q.r*k,q.g*k,q.b*k,face); E[n++].set(step,kr,kt,far); };
    const L=W.lamps||[];
    for(const p of PIERS) for(const sd of [-1,1]){ const l=L.filter(l=>l[2]>A.BW_Z1+100 && Math.abs(l[0]-p.x)<p.w/2+40 && (l[0]-p.x)*sd>0).sort((a,b)=>a[2]-b[2]); if(l.length) row(l[0][0], l[0][2], l[0][1], l.length, 0xffd098, 1.25, 0, 240, 26, 900, 560); }
    const both=(p,hw,z0,z1,y,c,k)=>{ const st=72, cnt=Math.floor((z1-z0)/st); for(const sd of [-1,1]) row(p.x+sd*hw, z0+(z1-z0-(cnt-1)*st)/2, y, cnt, c, k, sd, st, 44, 800, 400); }, one=(x,z,y,c,k)=>row(x,z,y,1,c,k,0,1,20,260,700);
    const G=PIER('grand'), H=PIER('hipp'), O=PIER('wheel'), warm=0xffd890;
    both(H,110,700,1600,Y+70,warm,0.7);
    if(TODAY()){ both(G,120,560,1560,Y+70,0xbfeaff,0.6); one(O.x,1250,Y+250,0x60d8ff,0.8); one(O.x,1580,Y+262,0xff7ad0,1.0); }
    else if(Y87()){ both(G,118,560,1640,Y+90,0xfff0cc,0.7); one(O.x,1580,Y+262,0xffb8a0,1.0); }
    else { both(G,120,560,1240,Y+60,warm,0.7); one(O.x,1480,Y+262,0xffb8a0,1.0); }
    { const l=L.filter(l=>l[2]>A.BW_Z1-60 && l[2]<A.BW_Z1+20).sort((a,b)=>a[0]-b[0]); if(l.length) SEAL.acwSeaB.value.set(l[0][2], l[0][0], l[0][1], Math.round((l[l.length-1][0]-l[0][0])/260)+1); else SEAL.acwSeaB.value.set(0,0,0,0); } }
  // ---------- THE PATCH: the kit's fixed light swapped for the sun's ----------
  function sunShader(sh, m){
    const re=/const vec3 BW_LV=vec3\([^)]*\);/, rf=/const vec3 BW_L=vec3\([^)]*\);/;
    if(!re.test(sh.vertexShader) || !rf.test(sh.fragmentShader)) return;
    Object.assign(sh.uniforms, SUNU);
    const cast=m.userData && m.userData.acwCast;
    sh.vertexShader=sh.vertexShader.replace(re, 'uniform vec3 acwL, acwSL; uniform vec4 acwShK;\n#define BW_LV acwL\n'+(cast?SUN_VCAST():/(^|-)pplsh$/.test(m.customProgramCacheKey()) ? 'uniform vec4 acwLampK, acwLampA;\n'+LAMP_AT() : ''));
    if(cast) sh.vertexShader=sh.vertexShader.replace('vec4 hw=modelMatrix*hp;', 'vec4 hw=modelMatrix*hp; hw.xyz=acwCast(hw.xyz, '+cast+', '+(m.userData.acwAt||(m.userData.acwInst ? '(modelMatrix*vec4(instanceMatrix[3].xyz,1.0)).xz' : 'modelMatrix[3].xz'))+');');
    // (the light's edge on a face is a little wider than the kit's, so a wall turning from the sun fades over some seconds
    //  instead of going over at once)
    sh.fragmentShader=sh.fragmentShader.replace(rf, SUN_FDECL+(cast?SUN_FCAST():'')+(m._acwSnow && !cast ? SUN_SNOW() : ''))
      .replace('lit=smoothstep(-0.07-aa,-0.07+aa,nl);', 'lit=smoothstep(-0.105-aa,-0.035+aa,nl)*(1.0-acwShade(vSW,N));')
      .replace('float lit=mix(smoothstep(-0.52,0.44,nl), smoothstep(-0.12,-0.02,nl), 0.2);', '$& lit*=1.0-0.9*acwShade(vSW,N);');
    // (what is solid is solid: the glaze below reads the picture's alpha as shade, and a solid surface used to write its
    //  picture's own alpha there. Half of the sheet the signs are painted on is empty, so the lower half of every sign in town
    //  was taken for the deepest shade and glazed over. The steward's screenshots of 2026-12-22.)
    sh.fragmentShader=sh.fragmentShader.replace('#include <dithering_fragment>', '$&\n  gl_FragColor.rgb=max(gl_FragColor.rgb,vec3(0.0));'+(!cast && !m.transparent ? ' gl_FragColor.a=1.0;' : ''));   // (and no colour is less than black: glow-test.mjs)
    sh.fragmentShader=sh.fragmentShader.replace('#include <encodings_fragment>', 'gl_FragColor=max(gl_FragColor,vec4(0.0));\n$&');   // (and before the display's curve, which has no answer for less than nothing)
    farLine(sh);
    if(m._acwSnow && !cast) sh.fragmentShader=sh.fragmentShader.replace('if(uCelOn>0.5) diffuseColor.rgb=bwCel(', 'if(uCelOn>0.5) diffuseColor.rgb=acwSnowOn(diffuseColor.rgb, normalize(vSN)); $&');
    { const key=String(m.customProgramCacheKey ? m.customProgramCacheKey() : ''), at='if(uCelOn>0.5) diffuseColor.rgb=bwCel(';   // (the lamps' light by night: on the colour itself, before the light and shade of the form, and after the snow, which the lamps light as they do the boards)
      if(!cast && !LAMP_NOT.test(key) && sh.fragmentShader.split(at).length===2) { const grd=LAMP_GROUND.test(key), cl=at+'diffuseColor.rgb, normalize(vSN));';
        sh.fragmentShader=sh.fragmentShader.replace(SUN_FDECL, SUN_FDECL+LAMP_GL(/^(acwsn?-)?bw-/.test(key), grd)+(grd ? LAMP_AT()+LAMP_WET(/sand$/.test(key)) : '')).replace('void main() {', 'void main() { acwLampAt();').replace(at, 'diffuseColor.rgb=acwLampOn(diffuseColor.rgb); '+at);
        if(grd) sh.fragmentShader=sh.fragmentShader.replace(cl, cl+' diffuseColor.rgb=acwWetOn(diffuseColor.rgb, normalize(vSN));'); } }   // (and what is wet mirrors the lamps: g_lamps.js)
  }
  // THE LINE FAR OFF. The race game's kit breaks its line into dashes and then dots as it goes away, and draws the pieces bolder. Over a
  // town, against the sky, that came out as purple blocks down the edges of buildings and round every lamp ("some strange outlining
  // effect": the steward, 28 December 2026). Here it stays whole: it thins as it goes away, takes the haze's colour, and is gone where
  // the haze has the thing itself.
  const FAR_W='(1.0+0.6*(1.0-smoothstep(30.0,240.0,dd))-0.55*smoothstep(240.0,900.0,dd)-0.43*smoothstep(900.0,2500.0,dd))*mix(0.7+0.6*wob,1.0,smoothstep(100.0,500.0,dd))';
  function farLine(sh){ const v=/\(1\.0\+0\.6\*\(1\.0-smoothstep\(30\.0,240\.0,dd\)\)\+0\.3\*[^;]*?\*\(0\.7\+0\.6\*wob\)/, f=/\{ float d=vInk\.x, oct=[\s\S]*?\) discard;/;
    if(!v.test(sh.vertexShader) || !f.test(sh.fragmentShader)) return; sh.vertexShader=sh.vertexShader.replace(v,FAR_W); sh.fragmentShader=sh.fragmentShader.replace(f,'{ float d=vInk.x;'); SUN.lines=(SUN.lines||0)+1; }
  // A plain material of three's own (a beam of light, a glow) whose colour fades to nothing at an edge: worked out at a sliver of a face
  // the colour can come a hair below nothing, the display's curve has no number for that, and an iPad draws a black speck (his
  // picture of the light over the drainpipe, the same day).
  function colourGuard(o){ for(const m of Array.isArray(o.material)?o.material:[o.material]){ if(!m || m._acwSun || m._acwOk || !(m.isMeshBasicMaterial||m.isSpriteMaterial) || m.onBeforeCompile!==T.Material.prototype.onBeforeCompile) continue; m._acwOk=true;
    m.onBeforeCompile=acwNotBelow; m.needsUpdate=true; } }
  const acwNotBelow=sh=>{ sh.fragmentShader=sh.fragmentShader.replace('#include <encodings_fragment>','gl_FragColor=max(gl_FragColor,vec4(0.0));\n#include <encodings_fragment>'); };
  // (what goes about, or is lit, or is under a roof, has no snow lie on it)
  const SUN_DRY=/^acw-(sea|surf|swirl|dumpswirl|ppl|pgn|flock|bd|mob|find|chair|chorse|cpole|horse1|crfloor|crdrum|crcrown|crribs|crlid|dropring|wcar|tram|train|car|jitney|sail|jetski|buoy|globe|siglamp|win$|screen|ledball|cast|in-)/;
  // patch one material (once): its program keeps the kit's key with this world's mark in front
  function sunPatch(m){
    if(!m || m._acwSun || typeof m.onBeforeCompile!=='function') return m;
    const ok=m.customProgramCacheKey; if(!ok || ok===T.Material.prototype.customProgramCacheKey) return m;
    const k=String(ok.call(m)); if(!/^(bw-|acw-)/.test(k)) return m;
    const ob=m.onBeforeCompile; m._acwSun=true; m._acwSnow=TODAY() && !m._acwDry && !SUN_DRY.test(k) && k.indexOf('hull')<0 && m.side!==T.BackSide;
    m.onBeforeCompile=(sh,r)=>{ ob.call(m,sh,r); sunShader(sh,m); };
    m.customProgramCacheKey=()=>(m._acwSnow ? 'acwsn-' : 'acws-')+ok.call(m);
    m.needsUpdate=true; return m;
  }
  function sunPatchObj(o){ const ms=Array.isArray(o.material)?o.material:[o.material]; for(const m of ms) sunPatch(m); }

  // ---------- SHADOWS: what casts, drawn again flat on its ground ----------
  // The flat shapes mark the picture's alpha (the least wins, so two shadows over one place darken it once), and then one
  // pass over the whole picture lays the glaze where they marked. It needs the kit's pipeline (a target with alpha): without
  // it nothing is cast, and nothing is wrong.
  function sunCastMat(kind, extra){
    const o=Object.assign({key:'cast-'+kind, cel:false, transparent:true, depthWrite:false, fog:false, frag:SUN_CAST_FRAG}, extra||{});
    const ck={value:1}; o.uniforms=Object.assign({}, o.uniforms||{}, {acwCastK:ck});
    const m=mat(o); m.userData.acwCast=o.castGround; m.userData.acwAt=o.castAt; m.userData.acwInst=!!o.castInst; m.userData.k=ck;   // (mat has patched it: the shadow's own lines go in when it is compiled)
    m.blending=T.CustomBlending; m.blendEquation=T.AddEquation; m.blendSrc=T.ZeroFactor; m.blendDst=T.OneFactor;
    m.blendEquationAlpha=T.MinEquation; m.blendSrcAlpha=T.OneFactor; m.blendDstAlpha=T.OneFactor;
    m.polygonOffset=true; m.polygonOffsetFactor=-2; m.polygonOffsetUnits=-4;
    return m;
  }
  function sunCastAdd(mesh){ mesh.renderOrder=-30; mesh.name=(mesh.name||'acw')+'-cast'; mesh.visible=SUN.castOn; SUN.casts.push(mesh); return mesh; }
  // what stands on the ground and is drawn in batches: lamps, benches, poles, rails, umbrellas, tents, stands, boats, chairs,
  // booths, cars. Each instance keeps the ground it stands on (aGnd).
  const SUN_CASTERS=new Set(['lamp','lpole','bench','benchold','pole','rail','umb','tent','tentr','stand','lattice','rampdeck','rowboat','chair','chairw','bchair','dchair','booth','boothnow','stsign','cpole','car','car-t','car-v','carnow','carnow-b','carnow-c','jitney','trolley','groin','wcar','gate','sculpt','ponycart','coach','lamptall','dunefence']);   // (not the land's woods: their ground is not the town's)
  // (one shadow material for each height things sway from: the kit's lean grows as (height/danceH) squared, so a shadow
  //  drawn with another batch's danceH sways that much more. A lamp's, at 1 in place of 88, swung its shadow's tip some
  //  190 units across the ground on every beat.)
  let _sunInst=null;
  function sunCastBatch(b, o){
    if(!b || !o || !SUN_CASTERS.has(o.key) || o.hull) return;
    const dh=o.danceH||1; if(!_sunInst) _sunInst={};
    const sm=_sunInst[dh] || (_sunInst[dh]=sunCastMat('inst'+(dh===1?'':'-h'+dh), {vdecl:'attribute float aGnd;\n', castGround:'aGnd', castInst:true, danceH:dh}));
    for(const m of b.all){ const L=m.userData.list||[], g=new Float32Array(m.count);
      for(let i=0;i<m.count;i++){ const v=L[i]; if(!v){ g[i]=MAP.TOWN_Y; continue; } if(v.gy!=null){ g[i]=v.gy; continue; } const B=baseAt(v.x, v.z); g[i]=B.k==='sand' ? -1000+B.y : B.y; }
      m.geometry.setAttribute('aGnd', new T.InstancedBufferAttribute(g,1));
      const c=new T.InstancedMesh(m.geometry, sm, m.count); c.instanceMatrix=m.instanceMatrix; c.frustumCulled=m.frustumCulled; c.name=m.name;
      (m.parent||W.root).add(c); sunCastAdd(c); c.userData.day=LAMP_NOCAST.has(o.key); }
  }
  // one thing that is worked out again as it moves (a horse, a rider): what comes back holds the height of the ground under it (on sand: -1000 and the height)
  function sunLive(m){ const u={value:MAP.DECK_Y}, c=new T.Mesh(m.geometry, sunCastMat('live', {vdecl:'uniform float acwBG;\n', castGround:'acwBG', uniforms:{acwBG:u}})); c.frustumCulled=false; m.add(c); sunCastAdd(c); return u; }
  // the birds: each part drawn again, flat on the ground under the sun; the shadow fades as the bird climbs
  function sunBirdTwins(B){
    if(!B || !B.o) return;
    const u={acwBG:{value:MAP.DECK_Y}, acwTop:{value:0}, acwAt:{value:new T.Vector2()}}, m=sunCastMat('bird', {vdecl:'uniform float acwBG; uniform vec2 acwAt;\n', castAt:'acwAt', fdecl:'uniform float acwTop;\n', castGround:'acwBG', uniforms:u, frag:SUN_CAST_FRAG.replace('b=acwBaseY(vSW.xz);','b=acwTop>0.5 ? acwTop : acwBaseY(vSW.xz);')});
    const tw={B, m, u, parts:[]};
    B.o.updateMatrixWorld(true);
    B.o.traverse(s=>{ if(!s.isMesh || !s.geometry || !s.material || Array.isArray(s.material)) return; if(s.material.side===T.BackSide || s.name==='ink' || s.material.transparent) return;
      const c=new T.Mesh(s.geometry, m); c.matrixAutoUpdate=false; c.updateMatrixWorld=function(){}; c.frustumCulled=false; c.name='acw-bird';
      c.matrixWorld.copy(s.matrixWorld); add(c); sunCastAdd(c); tw.parts.push([s,c]); });
    birdFoot(tw); SUN.twins.push(tw);
  }
  // under every bird, near the ground, a soft shade where it stands: at any hour, on the boards, the sand or a roof
  let _footG=null;
  function birdFoot(tw){
    if(!_footG) _footG=new T.PlaneGeometry(2,2).rotateX(-Math.PI/2);
    tw.fk={value:0}; const m=mat({key:'bfoot', cel:false, transparent:true, depthWrite:false, uniforms:{acwFk:tw.fk}, vdecl:'varying vec2 vFt;\n', vtx:'vFt=position.xz;', fdecl:'varying vec2 vFt; uniform float acwFk;\n',
      frag:`{ float r=length(vFt); diffuseColor=vec4(${bwG3(0x2a2040)}, ((1.0-smoothstep(0.25,1.0,r))*0.4+(1.0-smoothstep(0.05,0.6,r))*0.24)*acwFk); }`});
    m.polygonOffset=true; m.polygonOffsetFactor=-2; m.polygonOffsetUnits=-2;
    const f=new T.Mesh(_footG, m); f.name='acw-bd-foot'; f.frustumCulled=false; f.visible=false; add(f); tw.foot=f; }
  function birdFeet(){ for(const tw of SUN.twins){ const B=tw.B, r=B.r, f=tw.foot; if(!f) continue; const g=groundFor(r.x,r.z,r.y), up=Math.max(0,r.y-g-2.4), sea=groundKind(r.x,r.z)==='sea';
    const k=(1-sm(3,60,up))*(1-0.4*W.night)*(1-0.4*SUN.kc); f.visible=k>0.02 && !sea && B.mode!=='water' && sunVisible(B.o); if(!f.visible) continue;
    const S=(r.scale||1)*(1+up/60); tw.fk.value=k; f.position.set(r.x-7*Math.sin(r.head)*S, g+0.5, r.z-7*Math.cos(r.head)*S); f.rotation.y=r.head; f.scale.set(9.5*S,1,14*S); } }
  function sunVisible(o){ for(let p=o; p; p=p.parent){ if(!p.visible) return false; if(p===W.root || p===scene) return true; } return true; }

  // ---------- SHADE: how high the buildings' shade reaches over each spot ----------
  // The town's roofs (the ground's height field, roofs only: the beach's umbrellas, tents and stands cast their own shapes) go
  // up to the graphics card once. A pass then walks from every spot of the town toward the sun, and keeps the highest line of
  // sight over a roof: below that line the spot is in shade. It is worked out again when the sun has moved a quarter of a
  // degree, a strip of it each frame, into a second map that takes over when it is whole.
  // The map is the whole town's and lies still, its spots the height field's own cells. It was once a square that went along
  // with the lens: its border swept over the town, and on a tablet, whose spots (13.3 units) did not fit the 10 it moved by,
  // the walls were read from other places each time, so that sun and shade flashed over them as the bird flew.
  const SUN_MARCH_VS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
  const SUN_MARCH_FS=`precision highp float;
  uniform sampler2D tH; uniform vec4 uHF, uWin; uniform vec3 uD; uniform float uMax; varying vec2 vUv;
  float H(vec2 p){ vec2 uv=(p-uHF.xy)*uHF.zw; if(uv.x<0.0 || uv.y<0.0 || uv.x>1.0 || uv.y>1.0) return 0.0; vec4 t=texture2D(tH,uv); return (t.r*65280.0+t.g*255.0)*0.0625; }
  void main(){ vec2 p=uWin.xy+vUv*uWin.zw; float S=-64.0, t=10.0, dt=5.0;
    for(int i=0;i<110;i++){ float tt=t*uD.z; if(tt>uMax) break; float h=H(p+uD.xy*t); if(h>0.0) S=max(S,h-tt); t+=dt; dt=min(dt*1.04,60.0); }
    float e=clamp((S+64.0)*16.0,0.0,65535.0), hi=floor(e/256.0); gl_FragColor=vec4(hi/255.0,(e-hi*256.0)/255.0,0.0,1.0); }`;
  function sunMaps(){
    const nx=HF.nx, nz=HF.nz, a=new Uint8Array(nx*nz*4); let mx=0;
    for(let j=0;j<nz;j++){ const z=HF.Z0+(j+0.5)*HF.C;
      for(let i=0;i<nx;i++){ const q=j*nx+i; if(HF.k[q]!==1) continue; const h=HF.h[q]; if(!(h>0.5)) continue;
        const x=HF.X0+(i+0.5)*HF.C; if(z>MAP.BW_Z1+6 && !onPier(x,z)) continue;
        const e=Math.min(65535, Math.round(h*16)); a[q*4]=e>>8; a[q*4+1]=e&255; a[q*4+3]=255; if(h>mx) mx=h; } }
    if(SUN.hfT) SUN.hfT.dispose();
    const t=new T.DataTexture(a, nx, nz, T.RGBAFormat); t.magFilter=t.minFilter=T.NearestFilter; t.generateMipmaps=false; t.needsUpdate=true;
    SUN.hfT=t; SUN.maxH=mx;
    SUN.nx=nx; SUN.nz=Math.min(nz, Math.ceil((3600-HF.Z0)/HF.C)); SUN.nb=W.quality<0.8 ? 20 : 12;   // (past the piers' ends is only sea)
    for(let i=0;i<2;i++){ const r=SUN.rt[i]; if(r && r.width===SUN.nx && r.height===SUN.nz) continue; if(r) r.dispose();
      const n=new T.WebGLRenderTarget(SUN.nx, SUN.nz, {format:T.RGBAFormat, type:T.UnsignedByteType, minFilter:T.NearestFilter, magFilter:T.NearestFilter, depthBuffer:false, stencilBuffer:false});
      n.texture.generateMipmaps=false; SUN.rt[i]=n; }
    if(!SUN.mScene){ SUN.mScene=new T.Scene(); SUN.mCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
      SUN.mMat=new T.ShaderMaterial({vertexShader:SUN_MARCH_VS, fragmentShader:SUN_MARCH_FS, depthTest:false, depthWrite:false,
        uniforms:{tH:{value:null}, uHF:{value:new T.Vector4()}, uWin:{value:new T.Vector4()}, uD:{value:new T.Vector3()}, uMax:{value:0}}});
      const q=new T.Mesh(new T.PlaneGeometry(2,2), SUN.mMat); q.frustumCulled=false; SUN.mScene.add(q); }
    const U=SUN.mMat.uniforms; U.tH.value=t; U.uHF.value.set(HF.X0, HF.Z0, 1/(nx*HF.C), 1/(nz*HF.C)); U.uMax.value=mx+8; U.uWin.value.set(HF.X0, HF.Z0, SUN.nx*HF.C, SUN.nz*HF.C); SUNU.acwShW.value.set(HF.X0, HF.Z0, SUN.nx, SUN.nz);
    SUNU.acwShT.value=null; SUNU.acwShK.value.z=0; SUN.band=-1; SUN.age=99;
  }
  // a strip of the next map, this frame
  function sunMarch(){
    const R=renderer, rt=SUN.rt[1-SUN.front], y0=Math.floor(SUN.band*SUN.nz/SUN.nb), y1=Math.floor((SUN.band+1)*SUN.nz/SUN.nb), U=SUN.mMat.uniforms;
    const tanE=Math.max(SUN.bd.y,0.02)/Math.max(Math.hypot(SUN.bd.x,SUN.bd.z),1e-4), hl=Math.hypot(SUN.bd.x,SUN.bd.z)||1;
    U.uD.value.set(SUN.bd.x/hl, SUN.bd.z/hl, tanE);
    const prev=R.getRenderTarget(), ac=R.autoClear;
    try{ rt.scissor.set(0, y0, SUN.nx, y1-y0); rt.scissorTest=true; R.autoClear=false; R.setRenderTarget(rt); R.render(SUN.mScene, SUN.mCam); }
    catch(e){ SUN.bad=true; }
    finally{ rt.scissorTest=false; R.setRenderTarget(prev); R.autoClear=ac; }
    if(++SUN.band>=SUN.nb){ SUN.band=-1; SUN.front=1-SUN.front; SUNU.acwShT.value=SUN.rt[SUN.front].texture; SUNU.acwShK.value.z=1; }
  }

  // ---------- EACH FRAME ----------
  function sunReset(){ SUN.casts.length=0; SUN.twins.length=0; SUN.quad=null; SUN.built=false; SUN.castOn=false; _sunInst=null; SUNU.acwShT.value=null; SUNU.acwShK.value.set(0,0,0,0); SUN.ks=SUN.kc=0; }
  function sunBuild(){
    lampGlow(); seaLights(); lampRows();
    W.root.traverse(o=>{ sunPatchObj(o); colourGuard(o); });   // (what the kit built for this world directly: the birds, and anything not made through mat)
    for(const B of W.birds) sunBirdTwins(B);
    const gm=new T.ShaderMaterial({vertexShader:'void main(){ gl_Position=vec4(position.xy,0.0,1.0); }', fragmentShader:'uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,1.0); }',
      uniforms:{uC:{value:SUN.glz}}, transparent:true, depthTest:false, depthWrite:false,
      blending:T.CustomBlending, blendEquation:T.AddEquation, blendSrc:T.OneMinusDstAlphaFactor, blendDst:T.DstAlphaFactor,
      blendEquationAlpha:T.AddEquation, blendSrcAlpha:T.OneFactor, blendDstAlpha:T.ZeroFactor});
    const q=new T.Mesh(new T.PlaneGeometry(2,2), gm); q.frustumCulled=false; q.renderOrder=-29; q.name='acw-sun-glaze'; q.visible=false; add(q); SUN.quad=q;
    try{ sunMaps(); SUN.built=true; }catch(e){ SUN.bad=true; console.warn('sun: no shade map', e); }
  }
  function sunTick(dt){
    camera.getWorldPosition(SUNU.acwCam.value);
    if(!SUN.built) return;
    birdFeet();
    const d=SKYU.uSun.value, el=Math.asin(clamp(d.y,-1,1))*180/Math.PI, out=M_OUT();
    SUN.el=el;
    // how strong: full in a clear day's sun; less under cloud and in rain, none in fog, at night or indoors
    // (and never quite none by day: under a grey sky or in rain a thing still has its soft shadow. The steward, 31 December 2026:
    //  "there seem to be times where there was an umbrella or person shadow": there were, and times without; until then cloud took 85% of it and fog all)
    const day=sm(0.5,7,el)*(1-W.night), k=out ? Math.max(day*(1-0.85*WX.gray)*(1-WX.fog)*(1-0.7*WX.rain), 0.34*day*(1-0.7*WX.fog)) : 0, a=Math.min(1, dt*1.5);
    { const n=out ? sm(0.3,0.8,W.night) : 0; const op=HRS.acwHrs.value.y; SUNU.acwLampK.value.set(n, (TODAY() ? 0.3 : 0.6)*(0.12+0.88*op), TODAY() ? 0.75 : 1, 1); SUNU.acwLampA.value.set(NOW() ? 1 : 0, (TODAY() ? 0.5 : 0.8)*(0.12+0.88*op), TODAY() ? 0.85 : 1, TODAY() ? 1 : 0); { const clear=(1-0.85*WX.gray)*(1-WX.fog)*(1-0.7*WX.rain); SEAL.acwSeaK.value.set(PACE.lv>=2 ? 0 : n*(TODAY() ? 0.75 : 1), 1, out ? clear : 0, out ? sm(0.2,0.6,W.night)*clear : 0); } if(SUN.glow){ SUN.glow.visible=n>0.02; SUN.glow.material.uniforms.uOp.value=0.85*n; SUN.glow.material.uniforms.uScale.value=renderer.domElement.height/2; } }
    SUN.ks+=(k-SUN.ks)*a; SUN.kc+=(k-SUN.kc)*a; if(!out){ SUN.ks=SUN.kc=0; }
    // the light on the faces: the sun's way, never lower than 12 degrees; the moon's by night; the kit's own lamp indoors
    const hl=Math.hypot(d.x,d.z)||1, e=Math.max(el,12)*Math.PI/180;
    _sunL.set(d.x/hl*Math.cos(e), Math.sin(e), d.z/hl*Math.cos(e));
    const nk=sm(0.25,0.75,W.night); _sunM.copy(SKYU.uMoon.value);
    if(out) SUNU.acwL.value.copy(_sunL).lerp(_sunM, nk).normalize(); else SUNU.acwL.value.copy(BW_L);
    SUNU.acwSL.value.copy(d);
    SUNU.acwShK.value.x=SUN.ks; SUNU.acwShK.value.y=SUN.kc*0.4; SUNU.acwShK.value.w=SUN.kc;
    // the shadows on, or off
    const ln=SUNU.acwLampK.value.x, nite=SUN.kc<0.02 && ln>0.02; lampTick(dt, ln, out);
    const castOn=(nite || SUN.kc>=0.02) && LUX.on && LUX.ok===true && !SUN.bad && !(nite && PACE.lv>=3);   // (a tablet that has had to draw less three times over goes without them by night: g_pace.js)
    if(castOn!==SUN.castOn || nite!==SUN.nite){ SUN.castOn=castOn; SUN.nite=nite; for(const c of SUN.casts) c.visible=castOn && !(nite && c.userData.day); if(SUN.quad) SUN.quad.visible=castOn; if(nite) SUN.glz.set(0.02,0.022,0.075); else SUN.glz.set(0.11,0.07,0.24); }
    // the birds' shadows follow them, on the ground under the sun from where they are
    if(castOn) for(const tw of SUN.twins){ const B=tw.B, r=B.r; B.o.updateMatrixWorld(true);
      const g0=baseAt(r.x,r.z).y, kx=d.x/Math.max(d.y,0.18), kz=d.z/Math.max(d.y,0.18), hh=Math.max(0,r.y-g0), b=baseAt(r.x-kx*hh, r.z-kz*hh);
      tw.u.acwBG.value=b.k==='sand' ? -1000+b.y : b.y;
      // (over a roof, on the roof, if that is where the sun lays it. acwTop: the roof it is on, which the ground's own heights do not know)
      const top=groundFor(r.x,r.z,r.y), h2=Math.max(0,r.y-top), roof=top>g0+6 && Math.abs(groundFor(r.x-kx*h2, r.z-kz*h2, r.y)-top)<2; tw.u.acwTop.value=roof ? top : 0; if(roof) tw.u.acwBG.value=top;
      if(nite){ const n=baseAt(r.x,r.z); tw.u.acwTop.value=0; tw.u.acwBG.value=n.k==='sand' ? -1000+n.y : n.y; tw.u.acwAt.value.set(r.x,r.z); }   // (by night the lamp nearest to the bird throws it, and only while it is well under the lamp: g_lamps.js)
      const fade=nite ? (top>g0+6 ? 0 : 1-sm(24,58,r.y-g0)) : 1-sm(250,900,r.y-(roof ? top : b.y)), vis=sunVisible(B.o) && fade>0.01; tw.m.userData.k.value=fade;
      for(const [s,c] of tw.parts){ c.visible=vis && sunVisible(s); c.matrixWorld.copy(s.matrixWorld); } }
    // the shade map: start a new one when the sun has moved on; go on with one begun
    if(SUN.bad || SUN.ks<0.002 && SUN.band<0) return;
    if(SUN.band<0){ SUN.age+=dt; if(d.dot(SUN.lastD)<0.9999905 || SUN.age>12){ SUN.bd.copy(d); SUN.lastD.copy(d); SUN.age=0; SUN.band=0; } }
    if(SUN.band>=0) sunMarch();
  }
