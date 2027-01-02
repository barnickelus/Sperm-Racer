
  // ---------- THE DAY: one table of the sky's colours by the hour, read every frame (dayTick) ----------
  // [hour, zenith, middle, horizon, sun's glow, the air (fog), how far into night (uNight)]
  const SKY=[
    [ 4.6, 0x0e1440, 0x1c2860, 0x30386a, 0x2a2a60, 0x262c58, 1.0],
    [ 5.6, 0x2a3470, 0x6a6aa0, 0xd8909a, 0xf08a70, 0x9a8aa8, 0.6],
    [ 6.6, 0x4078b0, 0x98c2d0, 0xf6d2a8, 0xffc890, 0xd6d6d0, 0.12],
    [ 9.0, 0x3c86c2, 0x8ecbd8, 0xe8eedf, 0xfff0c8, 0xd2e2e4, 0.0],
    [16.0, 0x3c80ba, 0x8cc6d0, 0xf0e2bc, 0xffe0a0, 0xdcdcc8, 0.0],
    [18.2, 0x3a6ea4, 0x88b4c0, 0xf6c48e, 0xffa060, 0xe4c4a0, 0.08],
    [19.2, 0x2c4a86, 0x8a7aa8, 0xf4946a, 0xf0603a, 0xc08890, 0.42],
    [20.1, 0x18205a, 0x3a3a7a, 0x8a5a8a, 0x8a4a86, 0x4a3e6a, 0.85],
    [21.3, 0x0e1440, 0x1c2860, 0x30386a, 0x2a2a60, 0x262c58, 1.0] ];
  const SKYC=SKY.map(r=>r.slice(1,6).map(h=>new T.Color(h)));
  const _c=new T.Color();
  function skyAt(h, out){   // out: {zen, mid, hor, glow, fog} (Colors, sRGB) and .night
    let a=SKY.length-1, b=0, t=0;
    for(let i=0;i<SKY.length;i++){ const j=(i+1)%SKY.length; let h0=SKY[i][0], h1=SKY[j][0]; if(h1<=h0) h1+=24; let hh=h; if(hh<h0) hh+=24; if(hh>=h0 && hh<h1){ a=i; b=j; t=(hh-h0)/(h1-h0); break; } }
    t=t*t*(3-2*t); const A=SKYC[a], B=SKYC[b];
    ['zen','mid','hor','glow','fog'].forEach((k,i)=>{ out[k]=out[k]||new T.Color(); out[k].copy(A[i]).lerp(B[i],t); });
    out.night=lerp(SKY[a][6], SKY[b][6], t); return out;
  }
  // the sun by the hour, as it goes over Atlantic City (39.4 degrees north): in summer up out of the sea in the north-east
  // before half past five, 72 degrees high in the south at half past twelve, down over the town in the west-north-west
  // toward eight; in late October (1929, 1987) up in the east-south-east after seven, 38 degrees at noon, down before six;
  // at the end of January (2027) up after seven, 33 degrees at noon, down soon after five.
  // (The game's clock keeps the sky's own colours: summer's noon is put at 12.5 so the sun is down as the sky's sunset
  // comes.) East is (0.707, 0.707) in x and z, north (0.707, -0.707); the sea is to the south-east.
  // (how far north the sun stands goes by the day of the year; the two summers, 1927 and 1932, keep one midsummer sun, and 2027 one winter's)
  function sunDec(){ if(TODAY()) return -17.5; if(!(Y29() || Y87()) || !CAL.day) return 21; const [m,d]=CAL.day[0].split('-').map(Number); return 23.44*Math.sin((284+(m-1)*30.4+d)/365*6.2832); }
  const sunNoon=()=>TODAY() ? 12.2 : FALL() ? 12.4 : 12.5;
  const sunHalf=()=>Math.acos(clamp(-Math.tan(39.36*Math.PI/180)*Math.tan(sunDec()*Math.PI/180),-1,1))*12/Math.PI;   // (half the day's length, in hours)
  function sunDir(h, out){ const lat=39.36*Math.PI/180, dec=sunDec()*Math.PI/180, H=(h-sunNoon())*Math.PI/12;
    const e=-Math.cos(dec)*Math.sin(H), n=Math.sin(dec)*Math.cos(lat)-Math.cos(dec)*Math.cos(H)*Math.sin(lat), u=Math.sin(dec)*Math.sin(lat)+Math.cos(dec)*Math.cos(H)*Math.cos(lat);
    return out.set(0.7071*(e+n), u, 0.7071*(e-n)); }
  const SKYU={ uSun:{value:new T.Vector3(0,1,0)}, uMoon:{value:new T.Vector3(0.3,0.4,0.8).normalize()}, uZen:{value:new T.Color()}, uMid:{value:new T.Color()}, uHor:{value:new T.Color()}, uGlow:{value:new T.Color()}, uFogC:{value:new T.Color()} };
  const SKY_DECL='uniform vec3 uSun, uMoon, uZen, uMid, uHor, uGlow, uFogC;\n';

  function buildSky(){
    const S=new T.Mesh(new T.SphereGeometry(9000,48,24), mat({key:'sky', cel:false, side:T.BackSide, fog:false, depthWrite:false, uniforms:SKYU, fdecl:SKY_DECL, frag:`{
      vec3 d=normalize(vSW-cameraPosition); float h=d.y;
      vec3 c=mix(uHor, uMid, smoothstep(0.0,0.2,h)); c=mix(c, uZen, smoothstep(0.2,0.75,h));
      float sd=max(dot(d,uSun),0.0), up=smoothstep(-0.25,0.05,uSun.y);
      c=mix(c, uGlow, pow(sd,6.0)*0.6*(1.0-smoothstep(0.0,0.5,h))*up);
      // painted bands of cloud along the horizon, coloured by the light
      float az=atan(d.z,d.x), bd=sin(h*80.0+sin(az*3.0)*2.0+uT*0.01);
      c=mix(c, mix(uHor*1.08, uGlow, 0.35+0.4*pow(sd,2.0)), smoothstep(0.84,0.92,bd)*smoothstep(0.02,0.05,h)*(1.0-smoothstep(0.09,0.15,h))*0.75
        *smoothstep(-0.1,0.7,dot(normalize(d.xz+vec2(1e-4)), normalize(uSun.xz+vec2(1e-4)))));   // (they lie along the sun's side of the sky, as the kit's do)
      // the sun: a disc in two warm colours inside a broken ring of ink
      float a=acos(clamp(dot(d,uSun),-1.0,1.0)), R=0.055;
      float disc=1.0-smoothstep(R-0.002,R+0.002,a), core=1.0-smoothstep(R*0.6-0.002,R*0.6+0.002,a), ring=bwLine(a-R,0.003);
      vec3 sc=mix(mix(${bwG3(0xffb050)}*1.4, ${bwG3(0xfff2c0)}*1.6, core), mix(${bwG3(0xf06a2a)}*1.25, ${bwG3(0xffc070)}*1.35, core), smoothstep(0.35,0.05,uSun.y));
      c=mix(c, sc, disc*step(-0.02,h)); c=mix(c, ${bwG3(0x8a5a6a)}, ring*step(-0.02,h)*0.7*step(fract(atan(d.y-uSun.y, dot(d.xz,vec2(-uSun.z,uSun.x)))*6.366),0.62)*up);
      // stars, out with the night, twinkling
      if(h>0.04){ vec2 sp=vec2(az*110.0, h*190.0); vec2 ci=floor(sp), cf=fract(sp)-0.5; float r=bwH(ci);
        if(r>0.958){ float tw=0.6+0.4*sin(uT*3.0+r*40.0), st=1.0-smoothstep(0.06,0.2,length(cf));
          c+=vec3(1.0,0.95,0.8)*st*tw*smoothstep(0.04,0.3,h)*smoothstep(0.3,0.85,uNight)*1.5; } }
      if(h<0.0) c=mix(uHor, uFogC, smoothstep(0.0,-0.05,h));
      diffuseColor.rgb=c; }`}));
    S.renderOrder=-10; S.frustumCulled=false; S.name='acw-sky'; add(S); W.sky=S;
    // clouds: the period's puffs, cream on top and rose beneath, inked round in dashes; they drift and take the light
    const ct=tex('cloud',512,256,(g,Wd,H)=>{
      const P=[[150,150,62],[230,112,78],[320,124,70],[395,156,54],[100,176,40],[268,170,60],[350,178,46],[200,176,52]];
      g.clearRect(0,0,Wd,H); g.strokeStyle='#8676a8'; g.lineWidth=7; g.lineCap='round'; g.setLineDash([20,15]);
      P.forEach(([x,y,r],i)=>{ g.lineDashOffset=i*9; g.beginPath(); g.arc(x,y,r+4,0,7); g.stroke(); }); g.setLineDash([]);
      g.fillStyle='#fbefd8'; for(const [x,y,r] of P){ g.beginPath(); g.arc(x,y,r,0,7); g.fill(); }
      g.save(); g.beginPath(); for(const [x,y,r] of P){ g.moveTo(x+r,y); g.arc(x,y,r,0,7); } g.clip();
      g.fillStyle='#f0c8c0'; g.fillRect(0,168,Wd,H); g.fillStyle='#fffaf0'; for(const [x,y,r] of P){ g.beginPath(); g.arc(x-r*0.3,y-r*0.35,r*0.28,0,7); g.fill(); }
      g.restore(); }, {clamp:true});
    W.clouds=[]; const cr=bwRnd(0xC10D);
    for(let i=0;i<26;i++){ const sp=new T.Sprite(new T.SpriteMaterial({map:ct, fog:false, depthWrite:false, transparent:true}));
      const s=1100+cr()*1400; sp.scale.set(s, s*0.5, 1); sp.renderOrder=-9;
      const c={sp, x:MAP.X0-2000+cr()*(MAP.X1-MAP.X0+4000), z:-4000+cr()*11000, y:1900+cr()*1600, v:6+cr()*10}; W.clouds.push(c); add(sp); }
    // the moon: a crescent with a sleepy face, up over the sea at night
    const mt=tex('moon',256,256,(g,Wd,H)=>{
      g.clearRect(0,0,Wd,H); g.fillStyle='#fbe9a8'; g.beginPath(); g.arc(128,128,100,0,7); g.fill();
      g.strokeStyle='#8676a8'; g.lineWidth=7; g.lineCap='round'; g.setLineDash([16,13]); g.beginPath(); g.arc(128,128,103,0,7); g.stroke(); g.setLineDash([]);
      g.globalCompositeOperation='destination-out'; g.beginPath(); g.arc(178,104,92,0,7); g.fill(); g.globalCompositeOperation='source-over';
      g.lineWidth=7; g.strokeStyle='#5c4e80'; g.beginPath(); g.arc(70,96,16,0.2,Math.PI-0.2); g.stroke(); g.beginPath(); g.arc(84,150,26,0.3,Math.PI*0.75); g.stroke();
      g.fillStyle='#f4a0a0'; g.beginPath(); g.arc(58,128,10,0,7); g.fill(); }, {clamp:true});
    W.moon=new T.Sprite(new T.SpriteMaterial({map:mt, fog:false, depthWrite:false, transparent:true, color:new T.Color(1.3,1.25,1.05)}));
    W.moon.scale.set(900,900,1); W.moon.renderOrder=-9; add(W.moon);
  }

  // ---------- THE SEA: the kit's two blues and its cartoon wave marks, the surf in three foam lines, the sun's road ----------
  // LIGHT ON THE WATER. The steward, 1 January 2027, with two pictures of the piers by night: "Should be reflections of the pier lights off
  // on to the water"; and with two of a low sun and a young moon over the sea: "A bit more for the sun and moon". A light's road on
  // water is where the ripples can turn it to the eye: worked out here from where the eye, the light and the place on the water are, so
  // it runs from under the light toward whoever looks, long that way and narrow across, and breaks into dashes as ripples do (rings of
  // ripple round the light's foot: they stay where they are as the eye moves). Nothing new is drawn: it is the sea's own colour (and the
  // breakers', g_surf.js). Lights stand in rows at even steps (the piers' lamps, the windows of a lit wall, the lamps along the rail of
  // the boardwalk), so at any place only the two or four of a row that can show there are asked. The rows are filled in by seaLights
  // (g_sun.js): acwSeaR where a row is (x, its first light's z, height, how many), acwSeaC its colour and the side it is seen from (0:
  // both), acwSeaE its step and its road (how short, how narrow, how far the light carries). acwSeaB: the boardwalk's row (z, first x,
  // height, how many). acwSeaK: the lamps (how far into night, by the year), the boardwalk's, the sun's road, the moon's.
  const SEAL={ acwSeaK:{value:new T.Vector4(0,0,0,0)}, acwSeaB:{value:new T.Vector4(0,0,0,0)}, acwSeaR:{value:Array.from({length:12},()=>new T.Vector4())}, acwSeaC:{value:Array.from({length:12},()=>new T.Vector4())}, acwSeaE:{value:Array.from({length:12},()=>new T.Vector4())} };
  const SEAL_GLSL=`uniform vec4 acwSeaK, acwSeaB, acwSeaR[12], acwSeaC[12], acwSeaE[12]; float acwSeaQ, acwSeaY=0.0; vec2 acwSeaS=vec2(0.0);   // (acwSeaS, acwSeaY: how the swell leans here and how high it stands, where there is one: g_surf.js)
    // (acwSeaQ: how flat the water lies to the eye here. Where it is too flat for dashes to be told apart they run together: no shimmer of fine lines)
    // (w: the ripples' lean at this place; k: how short the road is, how narrow, and how far the light carries)
    float acwSeaG(vec3 p, vec3 C, vec3 L, vec2 w, vec3 k){ vec3 V=normalize(C-p), l=L-p; float dl=length(l.xz); l=normalize(l); vec3 H=V+l; vec2 h=H.xz/max(H.y,0.08)+w+acwSeaS, u=(p.xz-L.xz)/max(dl,1.0);
      float hr=dot(h,u), ht=dot(h,vec2(-u.y,u.x)), g=exp(-(hr*hr*k.x+ht*ht*k.y)), dash=sin((dl+acwSeaY)*0.42-uT*1.6+w.x*90.0+w.y*60.0+1.5*sin(dot(p.xz,vec2(0.071,0.053))));
      return g*mix(mix(1.0, smoothstep(0.05,0.5,dash), 0.88*smoothstep(20.0,110.0,dl)), 0.42, acwSeaQ)/(1.0+dl*dl/(k.z*k.z)); }
    // (a row of lights along z: the two that lie the eye's way from here and, where they stand far apart, the two a still sea would show)
    float acwSeaRow(vec3 p, vec3 C, vec2 w, vec4 R, vec4 E, float face){ float reach=E.w*2.6; if(R.w<0.5 || abs(p.x-R.x)>reach || p.z>R.y+E.x*R.w+reach || p.z<R.y-reach) return 0.0;
      if(face!=0.0 && ((p.x-R.x)*face<0.0 || (C.x-R.x)*face<0.0)) return 0.0;
      vec3 k=E.yzw; float top=R.w-1.0; if(top<0.5) return acwSeaG(p,C,vec3(R.x,R.z,R.y),w,k);
      float den=p.x-C.x; den=abs(den)<1.0 ? 1.0 : den; float za=floor((C.z+(p.z-C.z)/den*(R.x-C.x)-R.y)/E.x);
      float g=max(acwSeaG(p,C,vec3(R.x,R.z,R.y+E.x*clamp(za,0.0,top)),w,k), acwSeaG(p,C,vec3(R.x,R.z,R.y+E.x*clamp(za+1.0,0.0,top)),w,k));
      if(E.x>200.0){ float cy=max(C.y,6.0), zi=floor((C.z+(p.z-C.z)*(cy+R.z)/cy-R.y)/E.x);
        g=max(g, max(acwSeaG(p,C,vec3(R.x,R.z,R.y+E.x*clamp(zi,0.0,top)),w,k), acwSeaG(p,C,vec3(R.x,R.z,R.y+E.x*clamp(zi+1.0,0.0,top)),w,k))); }
      return g; }
    // (the road of a light too far off to have a place: the sun's, the moon's. k: how narrow across. Its dashes keep their size to the eye: two sizes, one fading into the next)
    // (and its ripples keep their size to the eye as its dashes do. They were one size on the water, and from high up they bent every dash into arrowheads: the steward's picture of 1 January 2027)
    vec2 acwSeaR2(vec2 p){ return vec2(sin(p.x*0.11+uT*1.1+2.0*sin(p.y*0.031+uT*0.3)), sin(p.y*0.13-uT*0.9+2.0*sin(p.x*0.027-uT*0.2)))*0.028; }
    float acwSeaFar(vec3 p, vec3 C, vec3 S, float k, float D){ vec3 V=normalize(C-p), H=V+S; vec2 h0=H.xz/max(H.y,0.06)+acwSeaS*1.7, u=normalize(S.xz+vec2(1e-4)), n=vec2(-u.y,u.x); if(abs(dot(h0,n))>2.4/sqrt(k)+0.05) return 0.0;
      float lg=log2(max(D,80.0)/80.0), sc=exp2(floor(lg)), f=fract(lg); vec2 w1=acwSeaR2(p.xz/sc), w2=acwSeaR2(p.xz*0.5/sc), h=h0+mix(w1,w2,f)*1.6;
      float hr=dot(h,u), ht=dot(h,n), g=exp(-(hr*hr*3.2+ht*ht*k)), a=dot(p.xz,u)+acwSeaY*1.5, b=dot(p.xz,n), t=uT*1.2;
      float d1=sin(a*0.8/sc+1.7*sin(b*0.09/sc+uT*0.5)+t+w1.x*40.0), d2=sin(a*0.4/sc+1.7*sin(b*0.045/sc+uT*0.5)+t+w2.x*40.0);
      return g*mix(smoothstep(0.0,0.45,mix(d1,d2,f)), 0.45, max(smoothstep(2600.0,6000.0,D), smoothstep(14.0,32.0,D/max(C.y,6.0)))); }
    vec3 acwSeaLit(vec3 c, vec3 p, float D){ vec3 C=cameraPosition; p.y=0.0; vec3 add=vec3(0.0); acwSeaQ=smoothstep(0.45,1.1,D*D/(max(C.y,6.0)*2800.0));
      // glints: where the sun, or the moon, stands in the water (past white: they glow). On the swell too, on the side of it that leans to the light: they used to stop at its edge
      { vec3 Rf=reflect(normalize(p-C), normalize(vec3(-acwSeaS.x,1.0,-acwSeaS.y)));
        float gs=pow(max(dot(Rf, uSun),0.0), 60.0)*smoothstep(-0.05,0.1,uSun.y), gm=pow(max(dot(Rf, uMoon),0.0), 90.0)*smoothstep(0.3,0.8,uNight);
        if(gs+gm>0.004){ vec2 q=p.xz+vec2(0.0,acwSeaY), gc=floor(q/10.0), gf=fract(q/10.0)-0.5; float tw=step(0.5, fract(bwH(gc)*7.0+uT*(0.5+bwH(gc+3.0))))*step(0.45,bwH(gc+9.0))*(1.0-smoothstep(0.1,0.42,length(gf*vec2(0.5,1.0))));
          add+=(uGlow*vec3(2.2,1.7,1.1)*gs+vec3(1.3,1.5,2.1)*gm)*tw; } }
      vec2 w=acwSeaR2(p.xz);
      if(acwSeaK.z>0.004 && uSun.y>-0.06) add+=uGlow*vec3(2.0,1.5,0.95)*acwSeaFar(p,C,normalize(vec3(uSun.x,max(uSun.y,0.03),uSun.z)),90.0,D)*acwSeaK.z*smoothstep(-0.06,0.05,uSun.y)*mix(1.0,0.4,smoothstep(0.2,0.6,uSun.y));
      if(acwSeaK.w>0.004) add+=vec3(0.95,1.1,1.5)*acwSeaFar(p,C,normalize(vec3(uMoon.x,min(uMoon.y,0.2),uMoon.z)),150.0,D)*acwSeaK.w;   // (the moon's road is drawn as from a low moon, so that it lies out toward the horizon where it can be seen)
      if(acwSeaK.x>0.004 && D<5200.0){ vec3 lit=vec3(0.0);
        for(int i=0;i<12;i++){ vec4 K=acwSeaC[i]; lit+=K.rgb*acwSeaRow(p,C,w,acwSeaR[i],acwSeaE[i],K.w); }
        // (the lamps along the rail of the boardwalk, seen from out on the water: the same, with the row running the other way)
        acwSeaS=acwSeaS.yx; if(acwSeaK.y>0.004) lit+=vec3(1.2,0.78,0.3)*acwSeaK.y*acwSeaRow(p.zyx,C.zyx,w.yx,acwSeaB,vec4(260.0,26.0,900.0,900.0),1.0);
        add+=lit*acwSeaK.x*(1.0-smoothstep(3600.0,5200.0,D)); }
      return c+add; }
`;
  const SEA_GLSL=COAST_GLSL+`vec3 acwSea(vec2 p, float off, float D){ float bay=1.0-smoothstep(-2700.0,-1300.0,p.y+160.0*sin(p.x*0.004)), side=smoothstep(6350.0,6800.0,p.x); off=acwCoast(p);
      vec3 deep=mix(${bwG3(0x2a8a9c)}, ${bwG3(0x1a3466)}, uNight), shal=mix(${bwG3(0x5ec6b6)}, ${bwG3(0x2a6488)}, uNight);
      deep=mix(deep, uMid*0.75, 0.22); vec3 c=mix(deep, shal, (1.0-smoothstep(60.0, mix(520.0,330.0,side), off+side*26.0*(bwN(p*0.012)-0.5)*2.0))*(1.0-bay));   // (the shallows off this island's beach, round the point and along the sea wall; past them the Inlet's channel and the open sea)
      c=mix(c, mix(${bwG3(0x5a9a8a)}, ${bwG3(0x22405a)}, uNight), bay*0.7);                    // (the bay: greener, stiller)
      vec2 cs=p/80.0, ci=floor(cs), f=fract(cs)-0.5; float r=bwH(ci);
      f+=(vec2(bwH(ci+3.1),bwH(ci+7.7))-0.5)*0.45; f.y+=0.07*sin(uT*2.2+r*6.28);
      float arc=abs(length(f*vec2(1.0,2.6)+vec2(0.0,0.22))-0.26);
      float mk=(1.0-smoothstep(0.022,0.05,arc))*step(-0.04,f.y)*step(r,0.45)*(1.0-smoothstep(1400.0,4200.0,D));
      mk*=mix(1.0, step(fract((p.x+p.y*0.7)/exp2(floor(log2(max(D,8.0))))*26.0),0.5), smoothstep(500.0,1200.0,D));
      c=mix(c, mix(${bwG3(0xeaf4ea)}, ${bwG3(0x9ab4d8)}, uNight), mk*0.8);
      // at the Inlet, out of the swell: small water that laps up the edge and draws back, a pale band, and a thread or two of foam behind it
      if(side>0.001 && off<90.0 && off>-20.0){ float a=p.x*0.6-p.y, w=3.0*sin(a*0.031+uT*0.35)+2.0*sin(a*0.083-uT*0.5)+1.4*abs(sin(a*0.12)), o=off-3.0-3.5*sin(uT*0.55+a*0.004)-w, k=side*(1.0-bay);
        c=mix(c, mix(${bwG3(0x9adcca)}, ${bwG3(0x3a6a8c)}, uNight), (1.0-smoothstep(4.0,48.0,o))*0.55*k);
        float z1=16.0+22.0*fract(uT*0.05), fm=max(1.0-smoothstep(1.6,3.2,abs(o)), (1.0-smoothstep(0.8,2.0,abs(o-z1+w*0.6)))*step(0.42,bwN(vec2(a*0.03,z1*0.1)))*(1.0-smoothstep(26.0,38.0,z1)));
        c=mix(c, mix(${bwG3(0xfbf3e2)}, ${bwG3(0xb8c4e0)}, uNight), fm*k); }
      return c; }
`;
  function buildSea(){
    const g=new T.PlaneGeometry(90000,90000,1,1); g.rotateX(-Math.PI/2);   // (wide enough to lie under all the land around, out to the haze)
    const m=new T.Mesh(g, mat({key:'sea', cel:false, uniforms:Object.assign({}, SKYU, SEAL), fdecl:SKY_DECL+SEA_GLSL+SEAL_GLSL, frag:`{
      vec2 p=vSW.xz; float D=length(vSW-cameraPosition);
      float sz=1150.0+40.0*sin(p.x*0.0011)+18.0*sin(p.x*0.0047+1.3), off=p.y-sz;            // (how far out from the sand)
      float bay=max(step(p.y,-2000.0), smoothstep(6350.0,6750.0,p.x));   // (no surf in the bay, nor inside the Inlet)
      vec3 c=acwSea(p, off, D);
      // the surf where it is too far along the beach to be drawn in the round (g_surf.js): foam lines running in, a lip at the edge (none in the bay)
      float sc=4.0*abs(sin(p.x*0.05)), sh=sz+6.0*sin(p.x*0.013+uT*0.9);
      float foam=bwLine(off-(sh-sz)-sc*0.4, 4.0);
      for(int i=0;i<3;i++){ float z=8.0+mod(uT*16.0+float(i)*30.0, 92.0); foam=max(foam, bwLine(off-(sh-sz)-z-sc, 1.8)*(1.0-smoothstep(20.0, 95.0, z))); }
      c=mix(c, mix(${bwG3(0xfbf3e2)}, ${bwG3(0xb8c4e0)}, uNight), foam*step(-8.0,off)*(1.0-bay));
      c=acwSeaLit(c, vSW, D);   // (the roads of light: the sun's, the moon's, the piers' lamps and lit walls)
      c=mix(c, uFogC, smoothstep(3000.0, 14000.0, D)*0.85);
      diffuseColor.rgb=c; }`}));
    m.renderOrder=-5; m.frustumCulled=false; m.name='acw-sea'; add(m); W.sea=m;
  }

  // ---------- THE SAND: from under the boards to the surf; wet and dark at the edge; shaded under the piers ----------
  function buildSand(){
    const x0=MAP.X0+300, x1=MAP.INLET_X+200, z0=MAP.BW_Z0-40, z1=1500, nx=260, nz=44;
    const g=new T.PlaneGeometry(x1-x0, z1-z0, nx, nz); g.rotateX(-Math.PI/2); g.translate((x0+x1)/2, 0, (z0+z1)/2);
    const p=g.attributes.position, XF=6150, UF=1-60/nx;   // (the last sixty columns stand closer together: the point at the Inlet is round)
    for(let i=0;i<p.count;i++){ const u=(p.getX(i)-x0)/(x1-x0), z=p.getZ(i), x=u<UF ? x0+(XF-x0)*u/UF : XF+(x1-XF)*(u-UF)/(1-UF); p.setX(i,x); p.setY(i, Math.max(-16,sandY(x,x>XF ? Math.max(z,1) : Math.max(z,MAP.BW_Z1)))); }   // (at the Inlet the sand goes under; past Lucy the beach runs on: g8_land)
    g.computeVertexNormals();
    const P=PIERS.map(q=>`step(abs(p.x-(${q.x.toFixed(1)})),${(q.w/2+10).toFixed(1)})*step(p.y,${q.z1.toFixed(1)})`).join('+');
    const m=new T.Mesh(g, mat({key:'sand', fdecl:COAST_GLSL, frag:`{
      vec2 p=vSW.xz; vec3 c=${bwG3(BW.SAND)};
      float sz=p.y-acwCoast(p);
      c=mix(c, ${bwG3(BW.SANDD)}, smoothstep(sz-110.0, sz-40.0, p.y));                                   // the wet sand
      float rp=sin(p.y*0.21+sin(p.x*0.03)*2.2+bwN(p*0.025)*3.0); c=mix(c, ${bwG3(0xc49a64)}, smoothstep(0.93,0.99,rp)*0.5*step(p.y,sz-60.0)*bwRange(p.x));
      c*=0.955+0.05*bwN(p*0.11);                                                                       // (the sheet's own tone: paper, not tiles)
      `+NEAR_SAND+`
      float sh=clamp(${P},0.0,1.0); c=mix(c, c*vec3(0.55,0.5,0.7), sh*0.85);                         // (under the piers)
      c=mix(c, c*vec3(0.62,0.58,0.74), (1.0-smoothstep(${(MAP.BW_Z1-2).toFixed(1)}, ${(MAP.BW_Z1+30).toFixed(1)}, p.y)));   // (under the boards' edge)
      diffuseColor.rgb=c; }`}));
    m.name='acw-sand'; add(m);
  }

  // ---------- THE TOWN'S GROUND: the avenues and the streets across them, sidewalks, the trolley's rails, the yards ----------
  function buildTown(){
    const x0=MAP.X0+400, x1=MAP.INLET_X, z0=MAP.BAY_Z-120, z1=MAP.BW_Z0+2;
    const g=new T.BoxGeometry(x1-x0, 40, z1-z0, 1,1,1); g.translate((x0+x1)/2, MAP.TOWN_Y-20, (z0+z1)/2);
    const A=MAP, AV=[A.PACIFIC, A.ATLANTIC, A.ARCTIC].map(v=>v.toFixed(1));
    const m=new T.Mesh(g, mat(NOW() ? {key:TODAY() ? 'town27' : 'town-now', frag:townNowFrag()} : {key:'town', frag:`{
      vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c=${bwG3(0x9c8ca8)};
      if(N.y>0.5){
        float ink=0.0;
        // yards and lots: a dusty green-grey, patched
        c=mix(${bwG3(0xa6b08c)}, ${bwG3(0x9c9a84)}, step(0.5,bwH(floor(p/180.0))));
        // the sidewalks and the streets: avenues along the shore, streets across them every ${A.STREET} units
        float ds=1e5; float av=1e5; for(int i=0;i<3;i++){ float zz=i==0?${AV[0]}:i==1?${AV[1]}:${AV[2]}; av=min(av, abs(p.y-zz)); }
        float st=abs(mod(p.x+${(A.STREET/2).toFixed(1)}, ${A.STREET.toFixed(1)})-(${(A.STREET/2).toFixed(1)}));
        float bw=abs(p.y-(${(A.BW_Z0-30).toFixed(1)}));
        float road=min(av-(${(A.AVE_W/2).toFixed(1)}), st-42.0), walk=min(av-(${(A.AVE_W/2+30).toFixed(1)}), st-70.0);
        walk=min(walk, bw-40.0);
        if(walk<0.0){ c=${bwG3(0xd8ccb8)}; vec2 q=fract(p/22.0); ink=max(bwLine(q.x-0.5,0.02), bwLine(q.y-0.5,0.02))*0.35*bwRange(p.x+p.y); `+NEAR_WALK+` }
        if(road<0.0){ ink=0.0; c=mix(${bwG3(0x6c6478)}, ${bwG3(0x746a7e)}, step(0.5,bwH(floor(p/7.0)))*0.6); `+NEAR_ROAD+`
          ink=max(ink, bwLine(road+1.0,0.9)); }
        // the trolley's rails down the middle of Atlantic Avenue
        { float d=abs(p.y-(${AV[1]})); c=mix(c, ${bwG3(0xb8b0c0)}, (1.0-step(1.1,abs(d-12.0)))+(1.0-step(1.1,abs(d-26.0))) ); }
        `+avGround()+`
        c=mix(c, BW_INK, ink*0.8);
      } else { c=${bwG3(0x8a7a6a)}; vec2 q=vec2(p.x+p.y, vSW.y)/vec2(26.0,13.0); c=mix(c, ${bwG3(0x6a5a50)}, max(bwLine(fract(q.y)-0.5,0.04), bwLine(fract(q.x+0.5*floor(q.y))-0.5,0.03))*0.7); }
      diffuseColor.rgb=c; }`}));
    m.name='acw-town'; add(m);
    // (the bay's marshes and the island across the Inlet are the real ones now: g8_land. The painted ones that stood here
    //  drew 32 numbers from the town's dice; they still do, so the town is laid out exactly as it always was)
    for(let i=0;i<32;i++) rnd();
  }

  // ---------- THE BOARDWALK: the deck in herringbone, its pilings, the sea rail, the lamps, the benches ----------
  function herring(scale){ return `{ vec2 pq=vSW.xz; vec3 N=normalize(vSN); vec3 c;
      if(N.y>0.5){ float al=pq.x, ac=pq.y, q=(al+ac)*0.7071, r=(al-ac)*0.7071, Wd=${(2.2*scale).toFixed(2)}, L=${(11.0*scale).toFixed(2)}, row=floor(r/Wd), jo=row*3.7*${scale.toFixed(2)}, col=floor((q+jo)/L), t=bwH(vec2(row,col));
        c=mix(${bwG3(BW.WOOD)}, ${bwG3(BW.WOOD2)}, step(0.5,t)); c=mix(c, ${bwG3(0xd9a46a)}, step(0.84,t)); c*=0.95+0.05*sin(q*0.5+t*30.0);
        float ink=max(bwLine((fract(r/Wd+0.5)-0.5)*Wd, 0.12*${scale.toFixed(2)}), bwLine((fract((q+jo)/L+0.5)-0.5)*L, 0.12*${scale.toFixed(2)}))*bwRange(al+ac*0.6);
        c=mix(c, BW_INK, ink*0.7);
        `+NEAR_DECK+(TODAY() ? WORN_DECK() : '')+`
      } else { c=${bwG3(BW.WOODD)}; c=mix(c, BW_INK, bwLine((fract(vSW.y/5.0+0.5)-0.5)*5.0, 0.3)*0.6); }
      diffuseColor.rgb=c; }`; }
  function planks(){ return `{ vec3 N=normalize(vSN); vec3 c;
      if(N.y>0.5){ float v=vSW.z/9.0, row=floor(v), t=bwH(vec2(row,floor((vSW.x+row*21.0)/60.0)));
        c=mix(${bwG3(0xc6a078)}, ${bwG3(0xb08a62)}, step(0.5,t)); c*=0.95+0.05*sin(vSW.x*0.4+t*20.0);
        c=mix(c, BW_INK, max(bwLine((fract(v+0.5)-0.5)*9.0,0.35), bwLine((fract((vSW.x+row*21.0)/60.0+0.5)-0.5)*60.0,0.35))*0.75*bwRange(vSW.x+vSW.z*0.6));
      } else { c=${bwG3(BW.WOODD)}; c=mix(c, BW_INK, bwLine((fract(vSW.y/5.0+0.5)-0.5)*5.0, 0.3)*0.6); }
      diffuseColor.rgb=c; }`; }
  function buildBoardwalk(){
    const A=MAP, Y=A.DECK_Y;
    // the deck
    const dg=new T.BoxGeometry(A.BW_X1-A.BW_X0, 8, A.BW_Z1-A.BW_Z0); dg.translate((A.BW_X0+A.BW_X1)/2, Y-4, (A.BW_Z0+A.BW_Z1)/2);
    const deck=solid(dg, 0xffffff, {key:TODAY() ? 'herring27' : 'herring', frag:herring(2.2)}); add(deck);
    // the piers' decks: planks across
    for(const p of PIERS){ const g=new T.BoxGeometry(p.w, 8, p.z1-A.BW_Z1); g.translate(p.x, Y-4, (A.BW_Z1+p.z1)/2); add(solid(g, 0xffffff, {key:'planks', frag:planks()})); }
    // pilings: under the boards' sea edge and under every pier, in rows, braced
    const pil=[], brace=[];
    for(let x=A.BW_X0+20; x<A.BW_X1; x+=60){ if(onPier(x, A.BW_Z1+5)) continue; pil.push({x, y:-10, z:A.BW_Z1-8, s:7, sy:Y-8+10, c:BW.WOODD}); }
    for(const p of PIERS){ for(let z=A.BW_Z1+60; z<p.z1; z+=80){ for(const sx of [-0.45,-0.15,0.15,0.45]) pil.push({x:p.x+sx*p.w, y:-20, z, s:9, sy:Y-8+20, c:BW.WOODD});
      brace.push({x:p.x, y:Y-16, z, s:p.w*0.92, sy:5, sz:5, c:BW.WOODD}); } }
    batch(bwGeo('box'), pil, {key:'pile'}); batch(bwGeo('box'), brace, {key:'pile'});
    // the sea rail: white posts and two rails along the boards' sea edge and down both sides of every pier
    const posts=[], rails=[];
    const run=(x0,z0,x1,z1)=>{ const L=Math.hypot(x1-x0,z1-z0), n=Math.max(1,Math.round(L/44)), a=Math.atan2(x1-x0,z1-z0);
      for(let i=0;i<=n;i++){ const t=i/n; posts.push({x:lerp(x0,x1,t), y:Y, z:lerp(z0,z1,t), s:3.4, sy:24, c:BW.WHITE}); }
      for(const [yy,hh] of [[Y+21,3.4],[Y+11,2.2]]) rails.push({x:(x0+x1)/2, y:yy, z:(z0+z1)/2, s:3.0, sy:hh, sz:L, ry:a, c:BW.WHITE});
      // (its top a perch)
      const c=Math.cos(a), s=Math.sin(a); for(let d=0; d<=L; d+=8){ const px=x0+s*d, pz=z0+c*d; hfBox(px-3,px+3,pz-3,pz+3, Y+24.4, 2); } };
    let xa=A.BW_X0+6;
    const gaps=[...PIERS.map(p=>[p.x-p.w/2, p.x+p.w/2]), ...STAIRS.filter(x=>!onPier(x, A.BW_Z1+5)).map(x=>[x-STAIR_W-1, x+STAIR_W+1])].sort((a,b)=>a[0]-b[0]);
    for(const [g0,g1] of gaps){ run(xa, A.BW_Z1-4, g0, A.BW_Z1-4); xa=g1; }
    run(xa, A.BW_Z1-4, A.BW_X1-6, A.BW_Z1-4);
    for(const p of PIERS){ run(p.x-p.w/2+4, A.BW_Z1, p.x-p.w/2+4, p.z1-4); run(p.x+p.w/2-4, A.BW_Z1, p.x+p.w/2-4, p.z1-4); run(p.x-p.w/2+4, p.z1-4, p.x+p.w/2-4, p.z1-4); }
    batch(bwGeo('box'), posts, {key:'rail'}); batch(bwGeo('boxc'), rails, {key:'rail', noCull:false});
    // the lamps: fluted green posts, a crook and a white globe each side, lit at night
    const lp=[], gl=[];
    const tall=Y87() ? swanLamp() : null, lt=[], gt=[];   // (1987: along the rail and out on the piers, tall grey poles; the globes stay by the doors: d5_shore.js)
    const lamp=(x,z,ry)=>{ if(tall && z>MAP.BW_Z0+60){ const P=ry ? onPier(x,z) : null, a=ry ? (P && x>P.x ? 1 : -1)*Math.PI/2 : 0, hx=x+Math.sin(a)*tall.z, hz=z+Math.cos(a)*tall.z; lt.push({x, y:Y, z, s:1, ry:a, c:0xffffff}); gt.push({x:hx, y:Y+tall.y, z:hz, s:10, sy:5, sz:10, c:0xffffff}); hfBox(x-6,x+6,z-6,z+6,Y+102,3); W.lamps.push([hx,Y+tall.y-4,hz]); return; }
      lp.push({x, y:Y, z, s:1, ry, c:0xffffff}); const gd=k=>TODAY() ? wornH(x+z*0.31,k) : 1;   // (today a globe in five is out, and one in twelve is gone: d8_worn.js)
      for(const sd of [-1,1]) if(gd(30+sd)>0.08) gl.push({x:x+Math.cos(ry)*sd*15, y:Y+62, z:z-Math.sin(ry)*sd*15, s:10, c:gd(30+sd)<0.3 ? 0x8a8678 : 0xffffff});
      gl.push({x, y:Y+82, z, s:7, c:gd(33)<0.25 ? 0x8a8678 : 0xffffff}); hfBox(x-6,x+6,z-6,z+6, Y+96, 3); W.lamps.push([x,Y+76,z]); };
    W.lamps=[];
    for(let x=A.BW_X0+120; x<A.BW_X1; x+=260){ if(!onPier(x, A.BW_Z1+5)) lamp(x, A.BW_Z1-26, 0); lamp(x+130, A.BW_Z0+34, 0); }
    for(const p of PIERS) for(let z=A.BW_Z1+160; z<p.z1-60; z+=240){ lamp(p.x-p.w/2+22, z, Math.PI/2); if(z+120<p.z1-40) lamp(p.x+p.w/2-22, z+120, Math.PI/2); }
    const LC=NOW()?0x2a2a32:0x2f5a48, LG=NOW()?0xc4c6cc:BW.GOLD;
    const lgeo=bwMerge([
      {g:new T.CylinderGeometry(4.5,6.5,8,10), m:bwM(0,4,0,1), c:LC}, {g:new T.CylinderGeometry(2.0,2.8,70,10), m:bwM(0,43,0,1), c:LC},
      {g:new T.CylinderGeometry(3.4,3.4,4,10), m:bwM(0,30,0,1), c:LG}, {g:new T.BoxGeometry(34,2.6,2.6), m:bwM(0,77,0,1), c:LC},
      {g:new T.CylinderGeometry(3.4,2.4,5,10), m:bwM(0,80,0,1), c:LG},
      {g:new T.CylinderGeometry(1.2,1.2,6,6), m:bwM(-15,75,0,1), c:LC}, {g:new T.CylinderGeometry(1.2,1.2,6,6), m:bwM(15,75,0,1), c:LC} ]);
    if(tall){ batch(tall.g, lt, {key:'lamptall'}); }
    batch(lgeo, lp, {key:'lamp', dance:true, sw:0.4, danceH:88});   // (danceH: its height, so the lean is a sway at the crook)
    const glMat={ key:'globe', cel:false, frag:`{ float n=smoothstep(0.25,0.7,uNight), ok=step(0.8,diffuseColor.r); diffuseColor.rgb=mix(mix(diffuseColor.rgb, diffuseColor.rgb*0.4, n), mix(${bwG3(0xf6f0dc)}, ${bwG3(0xffd890)}*3.2, n), ok); }` };
    batch(bwGeo('sph'), gl, Object.assign({}, glMat, {inkW:0.7})); if(gt.length) batch(bwGeo('sph'), gt, Object.assign({}, glMat, {inkW:0.7}));
    // benches between the lamps. In the old years their backs are to the sea rail, so whoever sits looks along the boards at the
    // crowd going by, not out to sea: wooden slats on black cast-iron ends, as a photograph of the boards in 1925 shows them
    // (research STR-017). In 1987 and today they stay as they were: green, facing the sea.
    const old=!NOW(), SEAT=old?0xa88458:0x6a8a5a, END=old?0x1c1c20:0x2f3a40;
    const bn=[]; for(let x=A.BW_X0+190; x<A.BW_X1; x+=260){ if(onPier(x, A.BW_Z1+5)) continue; bn.push({x, y:Y, z:A.BW_Z1-48, s:1, ry:old?Math.PI:0, c:0xffffff}); }
    const bgeo=bwMerge([{g:new T.BoxGeometry(44,2.0,12), m:bwM(0,BENCH_H-1,0,1), c:SEAT}, {g:new T.BoxGeometry(44,10,2.0), m:bwM(0,BENCH_H+6.4,-6.6,1,1,1,-0.18,0,0), c:SEAT},
      {g:new T.BoxGeometry(2.4,BENCH_H-0.4,12), m:bwM(-20,BENCH_H/2-0.2,0,1), c:END}, {g:new T.BoxGeometry(2.4,BENCH_H-0.4,12), m:bwM(20,BENCH_H/2-0.2,0,1), c:END}]);
    // (the old slats: a dark gap every few inches across the seat and up the back)
    batch(bgeo, bn, old ? {key:'benchold', frag:`{ diffuseColor.rgb*=1.0-0.45*step(0.8,fract((vSW.y*0.97+vSW.z)/3.1)); }`} : {key:'bench'}); W.benches=bn.map(b=>[b.x,b.z]); W.benchBack=old;
    // flags on tall poles along the boards
    const fp=[]; for(let x=A.BW_X0+400; x<A.BW_X1; x+=780){ if(onPier(x,A.BW_Z1+5)) continue; fp.push({x, y:Y, z:A.BW_Z1-12, s:2.4, sy:150, c:BW.WHITE}); hfBox(x-5,x+5,A.BW_Z1-17,A.BW_Z1-7, Y+152, 4); }
    batch(bwGeo('cyl'), fp, {key:'pole'});
    W.flagSpots=fp.map(f=>[f.x, Y+140, f.z]);
  }
