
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
  const SUN={ on:false, built:false, ks:0, kc:0, castOn:false, casts:[], twins:[], quad:null, hfT:null, maxH:0, res:512, span:5120, nb:4,
    rt:[null,null], win:[new T.Vector4(), new T.Vector4()], front:0, band:-1, bd:new T.Vector3(), bc:new T.Vector2(), lastD:new T.Vector3(0,-1,0), lastC:new T.Vector2(1e9,1e9), age:0,
    mScene:null, mCam:null, mMat:null, el:0, bad:false };
  const SUNU={ acwL:{value:new T.Vector3(-0.42,0.62,0.66).normalize()}, acwSL:{value:new T.Vector3(0,1,0)}, acwCam:{value:new T.Vector3()}, acwShT:{value:null},
    acwShW:{value:new T.Vector4(0,0,1/5120,512)}, acwShK:{value:new T.Vector4(0,0,0,0)} };
  const _sunL=new T.Vector3(), _sunM=new T.Vector3(), _sunV=new T.Vector3(), _sunF=new T.Vector3();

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
  float acwSd(vec2 uv){ vec4 t=texture2D(acwShT,uv); return (t.r*65280.0+t.g*255.0)*0.0625-64.0; }
  float acwShadeRaw(vec3 p){ vec2 uv=(p.xz-acwShW.xy)*acwShW.z;
    if(acwShK.z<0.5 || uv.x<0.0 || uv.y<0.0 || uv.x>1.0 || uv.y>1.0) return 0.0;
    vec2 f=uv*acwShW.w-0.5, i=floor(f); f-=i; vec2 b=(i+0.5)/acwShW.w; float o=1.0/acwShW.w;
    float S=mix(mix(acwSd(b),acwSd(b+vec2(o,0.0)),f.x), mix(acwSd(b+vec2(0.0,o)),acwSd(b+vec2(o,o)),f.x), f.y);
    vec2 e=min(uv,1.0-uv); return smoothstep(-2.5,2.5,S-p.y)*smoothstep(0.0,0.08,min(e.x,e.y)); }
  float acwShade(vec3 p, vec3 N){ if(acwShK.x<0.002) return 0.0; return acwShadeRaw(p+N*vec3(6.0,3.0,6.0))*acwShK.x; }
`;
  // in a shadow (the second drawing of a caster): flattened onto its ground along the sun. g: the ground's height, or for
  // something on the sand -1000 plus its own height (the shadow then lies on the sand where it falls, not level with its foot)
  const SUN_VCAST=SUN_SAND+`vec3 acwCast(vec3 p, float g){ vec2 k=acwSL.xz/max(acwSL.y,0.18); float g0=g<-500.0 ? g+1000.0 : g;
    if(g<-500.0) g0=acwSandY(p.xz-k*max(p.y-g0,0.0));
    p.xz-=k*max(p.y-g0,0.0); p.y=g0+0.6; return p; }
`;
  // ...and only where it lands on the ground it was cast for (a lamp's shadow on the boards ends at their edge; none on the
  // sea), and not where a building's shade already lies
  const SUN_FCAST=()=>`uniform float acwCastK;
  `+SUN_SAND+`float acwBaseY(vec2 p){
    if(p.x>=${MAP.BW_X0.toFixed(1)} && p.x<=${MAP.BW_X1.toFixed(1)} && p.y>=${MAP.BW_Z0.toFixed(1)} && p.y<=${MAP.BW_Z1.toFixed(1)}) return ${MAP.DECK_Y.toFixed(1)};
    ${PIERS.map(q=>`if(abs(p.x-(${q.x.toFixed(1)}))<=${(q.w/2).toFixed(1)} && p.y>=${(MAP.BW_Z1-2).toFixed(1)} && p.y<=${q.z1.toFixed(1)}) return ${MAP.DECK_Y.toFixed(1)};`).join('\n    ')}
    if(p.y>=${(MAP.BW_Z1-40).toFixed(1)} || (p.y>=${MAP.BW_Z0.toFixed(1)} && (p.x<${MAP.BW_X0.toFixed(1)} || p.x>${MAP.BW_X1.toFixed(1)}))) return acwSandY(p);
    return ${MAP.TOWN_Y.toFixed(1)}; }
`;
  const SUN_CAST_FRAG=`{ float g=vSW.y-0.6, b=acwBaseY(vSW.xz);
    float s=acwShK.y*acwCastK*(1.0-smoothstep(2.0,4.0,abs(b-g)))*step(0.5,b)*(1.0-acwShadeRaw(vSW+vec3(0.0,2.4,0.0)));
    diffuseColor=vec4(0.0,0.0,0.0,1.0-s); }`;

  // ---------- THE PATCH: the kit's fixed light swapped for the sun's ----------
  function sunShader(sh, m){
    const re=/const vec3 BW_LV=vec3\([^)]*\);/, rf=/const vec3 BW_L=vec3\([^)]*\);/;
    if(!re.test(sh.vertexShader) || !rf.test(sh.fragmentShader)) return;
    Object.assign(sh.uniforms, SUNU);
    const cast=m.userData && m.userData.acwCast;
    sh.vertexShader=sh.vertexShader.replace(re, 'uniform vec3 acwL, acwSL; uniform vec4 acwShK;\n#define BW_LV acwL\n'+(cast?SUN_VCAST:''));
    if(cast) sh.vertexShader=sh.vertexShader.replace('vec4 hw=modelMatrix*hp;', 'vec4 hw=modelMatrix*hp; hw.xyz=acwCast(hw.xyz, '+cast+');');
    // (the light's edge on a face is a little wider than the kit's, so a wall turning from the sun fades over some seconds
    //  instead of going over at once)
    sh.fragmentShader=sh.fragmentShader.replace(rf, SUN_FDECL+(cast?SUN_FCAST():''))
      .replace('lit=smoothstep(-0.07-aa,-0.07+aa,nl);', 'lit=smoothstep(-0.105-aa,-0.035+aa,nl)*(1.0-acwShade(vSW,N));')
      .replace('float lit=mix(smoothstep(-0.52,0.44,nl), smoothstep(-0.12,-0.02,nl), 0.2);', '$& lit*=1.0-0.9*acwShade(vSW,N);');
  }
  // patch one material (once): its program keeps the kit's key with this world's mark in front
  function sunPatch(m){
    if(!m || m._acwSun || typeof m.onBeforeCompile!=='function') return m;
    const ok=m.customProgramCacheKey; if(!ok || ok===T.Material.prototype.customProgramCacheKey) return m;
    const k=String(ok.call(m)); if(!/^(bw-|acw-)/.test(k)) return m;
    const ob=m.onBeforeCompile; m._acwSun=true;
    m.onBeforeCompile=(sh,r)=>{ ob.call(m,sh,r); sunShader(sh,m); };
    m.customProgramCacheKey=()=>'acws-'+ok.call(m);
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
    const m=mat(o); m.userData.acwCast=o.castGround; m.userData.k=ck;   // (mat has patched it: the shadow's own lines go in when it is compiled)
    m.blending=T.CustomBlending; m.blendEquation=T.AddEquation; m.blendSrc=T.ZeroFactor; m.blendDst=T.OneFactor;
    m.blendEquationAlpha=T.MinEquation; m.blendSrcAlpha=T.OneFactor; m.blendDstAlpha=T.OneFactor;
    m.polygonOffset=true; m.polygonOffsetFactor=-2; m.polygonOffsetUnits=-4;
    return m;
  }
  function sunCastAdd(mesh){ mesh.renderOrder=-30; mesh.name=(mesh.name||'acw')+'-cast'; mesh.visible=SUN.castOn; SUN.casts.push(mesh); return mesh; }
  // what stands on the ground and is drawn in batches: lamps, benches, poles, rails, umbrellas, tents, stands, boats, chairs,
  // booths, cars. Each instance keeps the ground it stands on (aGnd).
  const SUN_CASTERS=new Set(['lamp','lpole','bench','benchold','pole','rail','umb','tent','tentr','stand','lattice','rowboat','chair','bchair','dchair','booth','boothnow','stsign','cpole','car','car-t','car-v','carnow','carnow-b','jitney','trolley','groin','wcar','gate','sculpt']);   // (not the land's woods: their ground is not the town's)
  // (one shadow material for each height things sway from: the kit's lean grows as (height/danceH) squared, so a shadow
  //  drawn with another batch's danceH sways that much more. A lamp's, at 1 in place of 88, swung its shadow's tip some
  //  190 units across the ground on every beat.)
  let _sunInst=null;
  function sunCastBatch(b, o){
    if(!b || !o || !SUN_CASTERS.has(o.key) || o.hull) return;
    const dh=o.danceH||1; if(!_sunInst) _sunInst={};
    const sm=_sunInst[dh] || (_sunInst[dh]=sunCastMat('inst'+(dh===1?'':'-h'+dh), {vdecl:'attribute float aGnd;\n', castGround:'aGnd', danceH:dh}));
    for(const m of b.all){ const L=m.userData.list||[], g=new Float32Array(m.count);
      for(let i=0;i<m.count;i++){ const v=L[i]; if(!v){ g[i]=MAP.TOWN_Y; continue; } if(v.gy!=null){ g[i]=v.gy; continue; } const B=baseAt(v.x, v.z); g[i]=B.k==='sand' ? -1000+B.y : B.y; }
      m.geometry.setAttribute('aGnd', new T.InstancedBufferAttribute(g,1));
      const c=new T.InstancedMesh(m.geometry, sm, m.count); c.instanceMatrix=m.instanceMatrix; c.frustumCulled=m.frustumCulled; c.name=m.name;
      (m.parent||W.root).add(c); sunCastAdd(c); }
  }
  // the birds: each part drawn again, flat on the ground under the sun; the shadow fades as the bird climbs
  function sunBirdTwins(B){
    if(!B || !B.o) return;
    const u={acwBG:{value:MAP.DECK_Y}}, m=sunCastMat('bird', {vdecl:'uniform float acwBG;\n', castGround:'acwBG', uniforms:u});
    const tw={B, m, u, parts:[]};
    B.o.updateMatrixWorld(true);
    B.o.traverse(s=>{ if(!s.isMesh || !s.geometry || !s.material || Array.isArray(s.material)) return; if(s.material.side===T.BackSide || s.name==='ink' || s.material.transparent) return;
      const c=new T.Mesh(s.geometry, m); c.matrixAutoUpdate=false; c.updateMatrixWorld=function(){}; c.frustumCulled=false; c.name='acw-bird';
      c.matrixWorld.copy(s.matrixWorld); add(c); sunCastAdd(c); tw.parts.push([s,c]); });
    SUN.twins.push(tw);
  }
  function sunVisible(o){ for(let p=o; p; p=p.parent){ if(!p.visible) return false; if(p===W.root || p===scene) return true; } return true; }

  // ---------- SHADE: how high the buildings' shade reaches over each spot ----------
  // The town's roofs (the ground's height field, roofs only: the beach's umbrellas, tents and stands cast their own shapes) go
  // up to the graphics card once. A pass then walks from every spot of a square ahead of the lens toward the sun, and keeps the
  // highest line of sight over a roof: below that line the spot is in shade. The square (512 by 512 spots of 10 units) is
  // worked out again when the sun has moved a quarter of a degree or the lens has gone well on, a quarter of it each frame, into
  // a second map that takes over when it is whole.
  const SUN_MARCH_VS='varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
  const SUN_MARCH_FS=`precision highp float;
  uniform sampler2D tH; uniform vec4 uHF, uWin; uniform vec3 uD; uniform float uMax; varying vec2 vUv;
  float H(vec2 p){ vec2 uv=(p-uHF.xy)*uHF.zw; if(uv.x<0.0 || uv.y<0.0 || uv.x>1.0 || uv.y>1.0) return 0.0; vec4 t=texture2D(tH,uv); return (t.r*65280.0+t.g*255.0)*0.0625; }
  void main(){ vec2 p=uWin.xy+vUv*uWin.z; float S=-64.0, t=10.0, dt=5.0;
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
    SUN.res=W.quality<0.8 ? 384 : 512;
    for(let i=0;i<2;i++){ const r=SUN.rt[i]; if(r && r.width===SUN.res) continue; if(r) r.dispose();
      const n=new T.WebGLRenderTarget(SUN.res, SUN.res, {format:T.RGBAFormat, type:T.UnsignedByteType, minFilter:T.NearestFilter, magFilter:T.NearestFilter, depthBuffer:false, stencilBuffer:false});
      n.texture.generateMipmaps=false; SUN.rt[i]=n; }
    if(!SUN.mScene){ SUN.mScene=new T.Scene(); SUN.mCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
      SUN.mMat=new T.ShaderMaterial({vertexShader:SUN_MARCH_VS, fragmentShader:SUN_MARCH_FS, depthTest:false, depthWrite:false,
        uniforms:{tH:{value:null}, uHF:{value:new T.Vector4()}, uWin:{value:new T.Vector4()}, uD:{value:new T.Vector3()}, uMax:{value:0}}});
      const q=new T.Mesh(new T.PlaneGeometry(2,2), SUN.mMat); q.frustumCulled=false; SUN.mScene.add(q); }
    const U=SUN.mMat.uniforms; U.tH.value=t; U.uHF.value.set(HF.X0, HF.Z0, 1/(nx*HF.C), 1/(nz*HF.C)); U.uMax.value=mx+8;
    SUNU.acwShT.value=null; SUNU.acwShK.value.z=0; SUN.band=-1; SUN.lastC.set(1e9,1e9); SUN.age=99;
  }
  // a quarter of the next map, this frame
  function sunMarch(){
    const R=renderer, rt=SUN.rt[1-SUN.front], n=SUN.res, h=n/SUN.nb, U=SUN.mMat.uniforms;
    U.uWin.value.set(SUN.bc.x-SUN.span/2, SUN.bc.y-SUN.span/2, SUN.span, 0);
    const tanE=Math.max(SUN.bd.y,0.02)/Math.max(Math.hypot(SUN.bd.x,SUN.bd.z),1e-4), hl=Math.hypot(SUN.bd.x,SUN.bd.z)||1;
    U.uD.value.set(SUN.bd.x/hl, SUN.bd.z/hl, tanE);
    const prev=R.getRenderTarget(), ac=R.autoClear;
    try{ rt.scissor.set(0, SUN.band*h, n, h); rt.scissorTest=true; R.autoClear=false; R.setRenderTarget(rt); R.render(SUN.mScene, SUN.mCam); }
    catch(e){ SUN.bad=true; }
    finally{ rt.scissorTest=false; R.setRenderTarget(prev); R.autoClear=ac; }
    if(++SUN.band>=SUN.nb){ SUN.band=-1; SUN.front=1-SUN.front; const w=SUN.win[SUN.front]; w.set(SUN.bc.x-SUN.span/2, SUN.bc.y-SUN.span/2, 1/SUN.span, n);
      SUNU.acwShT.value=SUN.rt[SUN.front].texture; SUNU.acwShW.value.copy(w); SUNU.acwShK.value.z=1; }
  }

  // ---------- EACH FRAME ----------
  function sunReset(){ SUN.casts.length=0; SUN.twins.length=0; SUN.quad=null; SUN.built=false; SUN.castOn=false; _sunInst=null; SUNU.acwShT.value=null; SUNU.acwShK.value.set(0,0,0,0); SUN.ks=SUN.kc=0; }
  function sunBuild(){
    W.root.traverse(sunPatchObj);   // (what the kit built for this world directly: the birds, and anything not made through mat)
    for(const B of W.birds) sunBirdTwins(B);
    const gm=new T.ShaderMaterial({vertexShader:'void main(){ gl_Position=vec4(position.xy,0.0,1.0); }', fragmentShader:'uniform vec3 uC; void main(){ gl_FragColor=vec4(uC,1.0); }',
      uniforms:{uC:{value:new T.Vector3(0.11,0.07,0.24)}}, transparent:true, depthTest:false, depthWrite:false,
      blending:T.CustomBlending, blendEquation:T.AddEquation, blendSrc:T.OneMinusDstAlphaFactor, blendDst:T.DstAlphaFactor,
      blendEquationAlpha:T.AddEquation, blendSrcAlpha:T.OneFactor, blendDstAlpha:T.ZeroFactor});
    const q=new T.Mesh(new T.PlaneGeometry(2,2), gm); q.frustumCulled=false; q.renderOrder=-29; q.name='acw-sun-glaze'; q.visible=false; add(q); SUN.quad=q;
    try{ sunMaps(); SUN.built=true; }catch(e){ SUN.bad=true; console.warn('sun: no shade map', e); }
  }
  function sunTick(dt){
    camera.getWorldPosition(SUNU.acwCam.value);
    if(!SUN.built) return;
    const d=SKYU.uSun.value, el=Math.asin(clamp(d.y,-1,1))*180/Math.PI, out=M_OUT();
    SUN.el=el;
    // how strong: full in a clear day's sun; less under cloud and in rain, none in fog, at night or indoors
    const k=out ? sm(0.5,7,el)*(1-W.night)*(1-0.85*WX.gray)*(1-WX.fog)*(1-0.7*WX.rain) : 0, a=Math.min(1, dt*1.5);
    SUN.ks+=(k-SUN.ks)*a; SUN.kc+=(k-SUN.kc)*a; if(!out){ SUN.ks=SUN.kc=0; }
    // the light on the faces: the sun's way, never lower than 12 degrees; the moon's by night; the kit's own lamp indoors
    const hl=Math.hypot(d.x,d.z)||1, e=Math.max(el,12)*Math.PI/180;
    _sunL.set(d.x/hl*Math.cos(e), Math.sin(e), d.z/hl*Math.cos(e));
    const nk=sm(0.25,0.75,W.night); _sunM.copy(SKYU.uMoon.value);
    if(out) SUNU.acwL.value.copy(_sunL).lerp(_sunM, nk).normalize(); else SUNU.acwL.value.copy(BW_L);
    SUNU.acwSL.value.copy(d);
    SUNU.acwShK.value.x=SUN.ks; SUNU.acwShK.value.y=SUN.kc*0.4; SUNU.acwShK.value.w=SUN.kc;
    // the shadows on, or off
    const castOn=SUN.kc>0.01 && LUX.on && LUX.ok===true && !SUN.bad;
    if(castOn!==SUN.castOn){ SUN.castOn=castOn; for(const c of SUN.casts) c.visible=castOn; if(SUN.quad) SUN.quad.visible=castOn; }
    // the birds' shadows follow them, on the ground under the sun from where they are
    if(castOn) for(const tw of SUN.twins){ const B=tw.B, r=B.r; B.o.updateMatrixWorld(true);
      const g0=baseAt(r.x,r.z).y, kx=d.x/Math.max(d.y,0.18), kz=d.z/Math.max(d.y,0.18), hh=Math.max(0,r.y-g0), b=baseAt(r.x-kx*hh, r.z-kz*hh);
      tw.u.acwBG.value=b.k==='sand' ? -1000+b.y : b.y;
      const fade=1-sm(250,900,r.y-b.y), vis=sunVisible(B.o) && fade>0.01; tw.m.userData.k.value=fade;
      for(const [s,c] of tw.parts){ c.visible=vis && sunVisible(s); c.matrixWorld.copy(s.matrixWorld); } }
    // the shade map: start a new one when the sun or the lens has moved on; go on with one begun
    if(SUN.bad || SUN.ks<0.002 && SUN.band<0) return;
    if(SUN.band<0){
      camera.getWorldDirection(_sunF); _sunF.y=0; if(_sunF.lengthSq()<1e-6) _sunF.set(0,0,-1); _sunF.normalize();
      const cx=Math.round((camera.position.x+_sunF.x*SUN.span*0.3)/10)*10, cz=Math.round((camera.position.z+_sunF.z*SUN.span*0.3)/10)*10;
      SUN.age+=dt;
      const moved=Math.hypot(cx-SUN.lastC.x, cz-SUN.lastC.y)>SUN.span*0.125, turned=d.dot(SUN.lastD)<0.9999905;
      if(moved || turned || SUN.age>12){ SUN.bc.set(cx,cz); SUN.bd.copy(d); SUN.lastC.set(cx,cz); SUN.lastD.copy(d); SUN.age=0; SUN.band=0; }
    }
    if(SUN.band>=0) sunMarch();
  }
