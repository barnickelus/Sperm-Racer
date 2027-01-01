  // ---------- BY NIGHT: SHADOWS FROM THE LAMPS, AND THE LAMPS IN THE WET ----------
  // The steward, 1 January 2027: "Keep working on shadows and reflections from lights at night time". Since 31 December a pool of light lies under
  // each lamp (LAMP_GL, g_sun.js), but nothing that stood in it stopped the light: nobody had a shadow after dark, and everybody was lit by the
  // moon, also right under a lamp. Three things here, all worked out from where the lamps stand (they stand in rows at even steps), with
  // nothing added to draw at night that is not drawn by day:
  //  1. what casts a shadow in the sun casts one by the lamp nearest to it (acwLampCast): away from the lamp's foot, longer the further off, gone where its light is;
  //  2. whoever is in a lamp's light is lit from the lamp's side (acwLN, in LAMP_GL);
  //  3. ground that is wet (rain, and a while after; the sand the sea has just left) mirrors the lamps and the lit shop fronts (acwWetOn).
  // acwLmG: where the row along the rail hangs (z, height), and the piers' two rows (how far in from the edge, height): 1987's have arms. acwWet: how
  // wet it is; how far into night, lamps and shops.
  const LAMPU={ acwLmG:{value:new T.Vector4(0,0,0,0)}, acwWet:{value:new T.Vector4(0,0,0,0)} };
  // the lamp nearest to a place q: where it hangs, and how much of its light comes there (r2: how far it reaches, squared). The one next to it is taken
  // off, so that a shadow fades out and in where one lamp gives over to the next, and does not jump. u, sq: for a mirror, the way the picture is
  // drawn out, and how much (1: a round pool)
  const LAMP_AT=()=>{ const A=MAP, f=v=>v.toFixed(1), Y=A.DECK_Y, ax0=f(A.X0+1200);
    const piers=PIERS.map(p=>`if(abs(q.x-(${f(p.x)}))<${f(p.w/2+120)} && q.y<${f(p.z1+60)}){ float ja=floor((q.y-${f(A.BW_Z1+160)})/240.0), jb=floor((q.y-${f(A.BW_Z1+280)})/240.0); for(int j=0;j<2;j++){ float a=clamp(ja+float(j),0.0,${f(Math.floor((p.z1-60-A.BW_Z1-160-0.01)/240))}), b=clamp(jb+float(j),0.0,${f(Math.floor((p.z1-40-A.BW_Z1-280-0.01)/240))});
        ACWL(${f(p.x-p.w/2)}+acwLmG.z, acwLmG.w, ${f(A.BW_Z1+160)}+240.0*a) ACWL(${f(p.x+p.w/2)}-acwLmG.z, acwLmG.w, ${f(A.BW_Z1+280)}+240.0*b) } }`).join('\n      ');
    return `uniform vec4 acwLmG;
  #define ACWL(X,Y,Z) { vec2 d=q-vec2(X,Z); float al=dot(d,u); d-=u*al*sq; float g=exp(-dot(d,d)/r2); if(g>B.w){ S=B.w; B=vec4(X,Y,Z,g); } else S=max(S,g); }
  vec4 acwLamp(vec2 q, float r2, vec2 u, float sq, float next){ vec4 B=vec4(0.0); float S=0.0;
    if(q.y>-200.0){ if(q.x<${f(A.BW_X0-200)} || q.x>${f(A.BW_X1+200)} || q.y>3100.0) return B;
      if(q.y<${f(A.BW_Z1+420)}){ float ka=floor((q.x-(${f(A.BW_X0+120)}))/260.0), kb=floor((q.x-(${f(A.BW_X0+250)}))/260.0); for(int j=0;j<2;j++){ float a=(ka+float(j))*260.0+(${f(A.BW_X0+120)}), b=(kb+float(j))*260.0+(${f(A.BW_X0+250)});
        ACWL(a, acwLmG.y, acwLmG.x) ACWL(b, ${f(Y+76)}, ${f(A.BW_Z0+34)}) } }
      if(q.y>${f(A.BW_Z1-120)}){
      ${piers} } }
    else if(q.y<-330.0 && q.y>-2110.0){ float i=q.y>-980.0 ? 0.0 : q.y>-1640.0 ? 1.0 : 2.0, zz=i<0.5 ? ${f(A.PACIFIC)} : i<1.5 ? ${f(A.ATLANTIC)} : ${f(A.ARCTIC)}, dz=q.y-zz;
      if(abs(dz)<170.0){ if(acwLampA.x>0.5){ float k0=floor(q.x/${f(AVN.LAMP)}-0.5); for(int j=0;j<2;j++){ float k=k0+float(j), s=mod(k+i,2.0)<0.5 ? 1.0 : -1.0; if(acwLampA.w*step(mod(k+i*3.0,6.0),0.5)<0.5) ACWL((k+0.5)*${f(AVN.LAMP)}, ${f(A.TOWN_Y+182)}, zz+s*23.0) } }
        else if(i>0.5 && i<1.5){ float k=floor((q.x-(${ax0}))/260.0+0.5); ACWL(${ax0}+k*260.0, ${f(A.TOWN_Y+80)}, zz+(dz<0.0 ? -54.0 : 54.0)) }
        else { float k0=floor(q.x/${f(AVN.LAMP)}-0.5); for(int j=0;j<2;j++){ float k=k0+float(j), s=mod(k+i,2.0)<0.5 ? 1.0 : -1.0; ACWL((k+0.5)*${f(AVN.LAMP)}, ${f(A.TOWN_Y+87)}, zz+s*71.0) } } } }
    B.w=max(B.w-S*next,0.0); return B; }
`; };
  // in a shadow (SUN_VCAST, g_sun.js), by night: flattened onto its ground away from the lamp. o: the place the whole thing stands at, so that all of it is
  // thrown by one lamp. What no lamp reaches is folded up to nothing, and costs nothing to fill
  const LAMP_VCAST=`varying vec4 vLm;
  vec3 acwLampCast(vec3 p, float g, vec2 o){ float g0=g<-500.0 ? g+1000.0 : g; vec4 L=acwLamp(o, 17000.0, vec2(1.0,0.0), 0.0, 1.0); float H=L.y-g0, far=length(o-L.xz);
    float w=L.w*acwLampK.x*(L.z>-200.0 ? acwLampK.z : acwLampA.z)*smoothstep(4.0,14.0,far); if(w<0.02 || H<20.0) return vec3(0.0,-9000.0,0.0);
    vec2 q=L.xz+(p.xz-L.xz)*(H/max(H-max(p.y-g0,0.0), 0.24*H)); if(g<-500.0) g0=acwSandY(q); vLm=vec4(L.xz, L.y>${(MAP.TOWN_Y+150).toFixed(1)} ? 30000.0 : 24000.0, min(1.0,1.9*w)); return vec3(q.x, g0+0.6, q.y); }
`;
  // the wet: what it mirrors. The place on the lamps' own height that the eye sees in the ground here, and how near a lamp is to it, drawn out toward whoever
  // looks as a light is on a wet street; and for the boards the row of lit shop fronts along them. Wet boards are darker by day too
  const LAMP_WET=sand=>{ const A=MAP, f=v=>v.toFixed(1); return (sand ? COAST_GLSL : '')+`uniform vec4 acwWet;
  float acwWN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1.0,0.0),vec2(127.1,311.7)),dot(i+vec2(0.0,1.0),vec2(127.1,311.7)),dot(i+1.0,vec2(127.1,311.7))))*43758.5453); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
  vec3 acwWetOn(vec3 c, vec3 N){ vec3 p=vSW; float w=acwWet.x;${sand ? ` { float sz=p.z-acwCoast(p.xz); w=max(w*0.45, smoothstep(sz-70.0, sz-30.0, p.z)); }` : ''} if(w<0.01 || N.y<0.8) return c;
    float pud=smoothstep(0.38,0.66,0.65*acwWN(p.xz*0.021)+0.35*acwWN(p.xz*0.083+5.0)), k=w*${sand ? '0.8' : 'mix(0.42,1.0,pud)'}; c*=1.0-${sand ? '0.0' : '0.26'}*k; if(acwWet.y<0.01) return c;
    vec3 C=acwCam; float hy=C.y-p.y; if(hy<2.0) return c; vec2 v=(p.xz-C.xz)/hy; float D=length(p-C), vl=length(v); vec2 u=v/max(vl,1e-3);
    // (the ground is not a looking-glass: what it shows is pulled about a little, less in a puddle)
    vec2 j=vec2(acwWN(p.xz*0.31)-0.5, acwWN(p.xz*0.27+7.0)-0.5)*mix(26.0,9.0,pud)*smoothstep(1500.0,300.0,D);
    bool town=p.z<-200.0; float top=(town ? (acwLampA.x>0.5 ? ${f(A.TOWN_Y+182)} : ${f(A.TOWN_Y+85)}) : p.z>${f(A.BW_Z1)} ? acwLmG.w : p.z>${f((A.BW_Z0+A.BW_Z1)/2)} ? acwLmG.y : ${f(A.DECK_Y+76)})-p.y;
    vec2 q=p.xz+v*top+j; vec4 L=acwLamp(q, 260.0, u, 0.9, 0.0); float fr=mix(0.34,1.0,smoothstep(0.5,4.0,vl))*k*(1.0-smoothstep(1400.0,2600.0,D));
    vec3 add=vec3(0.0); if((L.z<-200.0)==town && (!town || abs(L.z-p.z)<170.0)) add+=vec3(1.5,1.02,0.46)*L.w*(town ? acwWet.w : acwWet.y);
    if(!town && v.y<-0.02 && p.z<${f(A.BW_Z1)}){ float h=-(p.z+j.y*0.5)/v.y, x=p.x+v.x*h+j.x*0.5, on=smoothstep(3.0,9.0,h)*(1.0-smoothstep(52.0,66.0,h)), b=fract(x/35.0), gl=smoothstep(0.04,0.12,b)*(1.0-smoothstep(0.88,0.96,b)); add+=vec3(0.95,0.66,0.34)*on*(0.35+0.65*gl)*(0.55+0.45*sin(floor(x/70.0)*2.4))*acwWet.z; }
    return c+add*fr; }
`; };
  const LAMP_GROUND=/(^|-)(sand|herring|herring27|planks|town|town27|town-now)$/;   // (the surfaces that are ground)
  // what stands about all day casts by day only: a rail or a fence is hundreds of feet long and has no one lamp; a lamp post has its own over its head
  const LAMP_NOCAST=new Set(['lamp','lpole','lamptall','rail','lattice','rampdeck','groin','dunefence','gate','stsign']);
  function lampRows(){ const L=W.lamps||[], A=MAP, v=LAMPU.acwLmG.value; v.set(A.BW_Z1-26, A.DECK_Y+76, 22, A.DECK_Y+76);
    const r=L.find(l=>l[2]>A.BW_Z1-100 && l[2]<A.BW_Z1+20); if(r){ v.x=r[2]; v.y=r[1]; } const P=PIERS[0], q=P && L.find(l=>l[2]>A.BW_Z1+100 && l[0]<P.x && Math.abs(l[0]-P.x)<P.w/2+60); if(q){ v.z=q[0]-(P.x-P.w/2); v.w=q[1]; } }
  // how wet the ground is: within seconds of the rain, dry again some minutes after; at once when the hour or the year is changed
  function lampTick(dt, n, out){ const r=out && !(TODAY() && WX.snow>0.5) ? sm(0.1,0.35,WX.rain) : 0, v=LAMPU.acwWet.value; v.x+=clamp(r-v.x, -dt/100, dt/6); if(!out) v.x=0;
    const op=SUNU.acwLampK.value; v.y=n*op.z; v.z=n*op.y*1.3; v.w=n*SUNU.acwLampA.value.z; }
