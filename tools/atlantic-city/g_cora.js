  // ---------- CORA: a figure of the steward's own (assets/cora-in-ink, 26 December 2026), on the sand at home in 1987 ----------
  // She carries drinks at the Sultana Palace at night and has the afternoons to herself: she walks along above the water, between the
  // strollers and the umbrellas, stops, and looks at the water. She sizes the two of them up as they do everybody else. What she says
  // is in g_events_lines.js (ROAD_TALK.cora...). Her figure, skeleton, movements and painted picture come as they are, in one file
  // fetched when the summer of 1987 is built (pack-cora.mjs). Her light and her line are those of her own shader (CoraInk.mjs):
  // the line round her falls to a hair where the sun is on her and grows in the shade. Here the sun is the town's, and so are
  // the night, the buildings' shade and the shadow she throws. One person: 3,527 faces near to, 1,915 and 1,102 further off.
  const CORA={ file:'ac-people/cora-0c707a78.bin', S:25.3, a:735, b:1145, out:95, pack:null, ask:null, mats:null };
  function coraLoad(){ if(CORA.ask) return CORA.ask; return CORA.ask=fetch(CORA.file).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(b=>{
      const n=new DataView(b).getUint32(0,true), H=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))), o=4+n, A=(C,p)=>new C(b, o+p[0], p[1]), P={ up:H.up, rest:H.rest, ibm:A(Float32Array,H.ibm), clips:{}, tiers:[], at:{} }; H.joints.forEach((k,i)=>P.at[k]=i);
      for(const k in H.clips){ const c=H.clips[k]; P.clips[k]={ n:c.frames, dur:c.dur, q:A(Int16Array,c.q), h:A(Float32Array,c.hips) }; }
      for(const t of H.tiers){ const g=new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(Float32Array.from(A(Int16Array,t.pos), v=>v/32767*t.S),3)); g.setAttribute('normal', new T.BufferAttribute(Float32Array.from(A(Int8Array,t.nor), v=>v/127),3));
        g.setAttribute('uv', new T.BufferAttribute(A(Uint16Array,t.uv),2,true)); g.setAttribute('aJ', new T.BufferAttribute(Float32Array.from(A(Uint8Array,t.j)),4)); g.setAttribute('aW', new T.BufferAttribute(A(Uint8Array,t.w),4,true)); g.setIndex(new T.BufferAttribute(A(Uint16Array,t.ix),1)); g.boundingSphere=new T.Sphere(new T.Vector3(0,0.86,0),1.25); P.tiers.push(g); }
      const url=URL.createObjectURL(new Blob([A(Uint8Array,H.img)],{type:'image/jpeg'})), im=new Image(); return new Promise((ok,no)=>{ im.onload=ok; im.onerror=no; im.src=url; }).then(()=>{ URL.revokeObjectURL(url); const t=P.map=new T.Texture(im); t.flipY=false; t.encoding=T.sRGBEncoding; t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy()); t.needsUpdate=true; return CORA.pack=P; }); })
    .catch(e=>{ CORA.ask=null; throw e; }); }
  // ---- how she is drawn: bent by her own bones, then lit and lined ----
  const CORA_VD=`attribute vec4 aJ; attribute vec4 aW; uniform vec4 uB[81]; varying vec2 vCo;\n`;
  const CORA_VX=`{ vec4 q=vec4(bp,1.0); vec3 P=vec3(0.0), M=vec3(0.0); for(int k=0;k<4;k++){ float w=aW[k]; if(w<0.001) continue; int j=int(aJ[k]+0.5)*3; vec4 a=uB[j], b=uB[j+1], c=uB[j+2]; P+=w*vec3(dot(a,q),dot(b,q),dot(c,q)); M+=w*vec3(dot(a.xyz,hn),dot(b.xyz,hn),dot(c.xyz,hn)); } bp=P; hn=normalize(M); vCo=vec2(position.y,0.0); }\n`;
  // (the line, in her own measure: metres. uEye, uSl: the lens and the sun as she sees them)
  const CORA_HULL=CORA_VX+`{ vec3 V=uEye-bp; float far=length(V); V/=far; float il=smoothstep(-0.68,0.64,dot(hn,uSl)); vCo.y=il;
      float face=step(0.624,uv.x)*(1.0-step(0.5,uv.y)), hand=smoothstep(0.374,0.445,abs(position.x)); vCuv=uv; vCn=dot(hn,V);
      bp+=(hn-V*vCn)*0.0061*mix(1.47,0.105,pow(il,0.87))*(1.0-0.31*face-0.53*hand)*min(1.0,1.85*far*uLens); bp-=V*0.0028; }\n`;
  const CORA_FD=`uniform float uBlink; varying vec2 vCo;\n`;
  const CORA_FR=`{ vec3 N=normalize(vSN), V=normalize(acwCam-vSW); vec2 st=vUv; float f=step(0.624,st.x)*(1.0-step(0.5,st.y)), h=step(0.624,st.x)*step(0.62,st.y); vec3 al=diffuseColor.rgb;
      if(f>0.5 && st.y>0.172 && st.y<0.23 && uBlink>0.001){ vec3 up=mapTexelToLinear(texture2D(map,vec2(st.x,clamp(0.204+(st.y-0.204)/(1.0-0.72*uBlink),0.174,0.23)))).rgb, shut=mapTexelToLinear(texture2D(map,st+vec2(0.0,0.34))).rgb;
        al=mix(al,mix(up,shut,smoothstep(0.52,0.93,uBlink)),smoothstep(0.172,0.183,st.y)*(1.0-smoothstep(0.213,0.23,st.y))); }
      float nl=dot(N,BW_L), nv=max(0.0,dot(N,V)), sun=1.0-acwShade(vSW,N), key=smoothstep(-0.11,0.005,nl)*sun, hf=smoothstep(0.38,0.76,nl)*sun, day=1.0-uNight;
      vec3 lo=vec3(0.48,0.305,0.365)*(0.90+0.18*nl)+vec3(0.033,0.014,0.029)+vec3(0.29,0.17,0.145)*smoothstep(-0.72,-0.18,nl)*(1.0-key), hi=vec3(0.86,0.75,0.715)+vec3(0.285,0.27,0.23)*hf;
      vec3 c=al*mix(mix(lo,hi,key), mix(vec3(0.3,0.3,0.58),vec3(0.56,0.58,0.88),key), uNight);
      float rim=1.0-smoothstep(0.07,0.39,nv), sk=dot(N,normalize(V+BW_L)); c+=day*rim*(0.12+0.48*smoothstep(0.04,0.78,nl)*sun)*vec3(0.45,0.24,0.113)*(0.72-0.37*f);
      c+=day*sun*vec3(0.045,0.019,0.009)*smoothstep(0.78,0.99,sk)*smoothstep(0.64,0.73,st.y)*(1.0-smoothstep(0.765,0.81,st.y))*h; c+=day*sun*vec3(0.064,0.037,0.021)*smoothstep(0.965,0.986,sk)*(1.0-f)*(1.0-h);
      c=mix(c,vec3(0.032,0.012,0.031),0.69*(1.0-smoothstep(0.016,0.15,nv))*(1.0-smoothstep(-0.32,0.17,nl)));
      if(st.x<0.624) c*=mix(vec3(1.0),vec3(0.56,0.37,0.4),smoothstep(1.43,1.48,vCo.x)*step(vCo.x,1.521)); diffuseColor.rgb=c; }`;
  function coraMats(){ const P=CORA.pack, u={ uB:{value:new Float32Array(324)}, uBlink:{value:0}, uEye:{value:new T.Vector3()}, uSl:{value:new T.Vector3(0,1,0)}, uLens:{value:1}, uGy:{value:0} };
    const fill=mat({key:'ppl-cora', cel:false, map:P.map, uniforms:u, vdecl:CORA_VD, vtx:CORA_VX, fdecl:CORA_FD, frag:CORA_FR});
    const ink=inkMat({key:'ppl-cora', uniforms:u, vdecl:CORA_VD+'uniform vec3 uEye, uSl; uniform float uLens; varying vec2 vCuv; varying float vCn;\n', vtx:CORA_HULL, inkW:1, ink:1e-6, inkMax:1e-6, inkMin:1e-6}), f=ink.onBeforeCompile;
    // (her ink: near black in the shade, a warm brown in the light; none within the hair)
    ink.onBeforeCompile=(sh,r)=>{ f.call(ink,sh,r); sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vCo, vCuv; varying float vCn;\n').replace('#include <color_fragment>','#include <color_fragment>\n if(vCuv.x>0.624 && vCuv.y>0.62 && vCn>0.055) discard; diffuseColor.rgb=mix(vec3(0.018,0.007,0.023),vec3(0.19,0.052,0.04),vCo.y*vCo.y*(1.0-uNight));\n'); };
    const cast=sunCastMat('cora', {uniforms:u, vdecl:CORA_VD+'uniform float uGy;\n', vtx:CORA_VX, castGround:'uGy'});
    const fk={value:1}, foot=mat({key:'corafoot', cel:false, transparent:true, depthWrite:false, uniforms:{acwFk:fk}, vdecl:'varying vec2 vFt;\n', vtx:'vFt=position.xz;', fdecl:'varying vec2 vFt; uniform float acwFk;\n', frag:`{ float r=length(vFt); diffuseColor=vec4(${bwG3(0x2a2040)}, ((1.0-smoothstep(0.25,1.0,r))*0.36+(1.0-smoothstep(0.05,0.6,r))*0.24)*acwFk); }`});
    foot.polygonOffset=true; foot.polygonOffsetFactor=-2; foot.polygonOffsetUnits=-2; return {u, fill, ink, cast, foot, fk}; }
  // ---- how she moves: one movement flowing into the next, and the head, the jaw and the lids on top ----
  const _coQ=new Float32Array(108), _coR=new Float32Array(108), _coG=new Float32Array(27*12);
  function coraClip(c, t, Q, H){ const f=(((t/c.dur)%1+1)%1)*(c.n-1), i=Math.floor(f), k=f-i, a=i*108, b=Math.min(c.n-1,i+1)*108; for(let q=0;q<108;q+=4){ const s=c.q[a+q]*c.q[b+q]+c.q[a+q+1]*c.q[b+q+1]+c.q[a+q+2]*c.q[b+q+2]+c.q[a+q+3]*c.q[b+q+3]<0 ? -1 : 1; for(let m=q;m<q+4;m++) Q[m]=(c.q[a+m]*(1-k)+s*c.q[b+m]*k)/32767; }
    for(let m=0;m<3;m++) H[m]=c.h[i*3+m]*(1-k)+c.h[Math.min(c.n-1,i+1)*3+m]*k; }
  const _coH=[0,0,0], _coI=[0,0,0], coraTurn=(Q,j,x,y)=>{ const o=j*4, a=Q[o], b=Q[o+1], c=Q[o+2], d=Q[o+3], sx=Math.sin(x/2), cx=Math.cos(x/2), sy=Math.sin(y/2), cy=Math.cos(y/2), X=cy*sx, Y=sy*cx, Z=-sy*sx, W4=cy*cx; Q[o]=W4*a+X*d+Y*c-Z*b; Q[o+1]=W4*b-X*c+Y*d+Z*a; Q[o+2]=W4*c+X*b-Y*a+Z*d; Q[o+3]=W4*d-X*a-Y*b-Z*c; };
  function coraPose(C){ const P=CORA.pack, U=C.m.u.uB.value, Q=_coQ, R=_coR, k=C.mix; coraClip(P.clips[C.clip], C.t, Q, _coH);
    if(k<1){ coraClip(P.clips[C.was], C.wt, R, _coI); const e=k*k*(3-2*k); for(let q=0;q<108;q+=4){ const s=Q[q]*R[q]+Q[q+1]*R[q+1]+Q[q+2]*R[q+2]+Q[q+3]*R[q+3]<0 ? -1 : 1; for(let m=q;m<q+4;m++) Q[m]=Q[m]*e+s*R[m]*(1-e); } for(let m=0;m<3;m++) _coH[m]=_coH[m]*e+_coI[m]*(1-e); }
    coraTurn(Q,P.at.Neck,C.nod*0.4,C.yaw*0.4); coraTurn(Q,P.at.Head,C.nod*0.6,C.yaw*0.6); coraTurn(Q,P.at.Jaw,C.jaw*0.2,0);
    const G=_coG, I=P.ibm; for(let j=0;j<27;j++){ const o=j*4, l=1/Math.hypot(Q[o],Q[o+1],Q[o+2],Q[o+3]), x=Q[o]*l, y=Q[o+1]*l, z=Q[o+2]*l, w=Q[o+3]*l, t=j ? P.rest[j] : _coH, u=P.up[j]*12, g=j*12;
      const a=1-2*(y*y+z*z), b=2*(x*y-z*w), c=2*(x*z+y*w), d=2*(x*y+z*w), e=1-2*(x*x+z*z), f=2*(y*z-x*w), h=2*(x*z-y*w), i=2*(y*z+x*w), n=1-2*(x*x+y*y);
      if(u<0){ G[g]=a; G[g+1]=b; G[g+2]=c; G[g+3]=t[0]; G[g+4]=d; G[g+5]=e; G[g+6]=f; G[g+7]=t[1]; G[g+8]=h; G[g+9]=i; G[g+10]=n; G[g+11]=t[2]; }
      else for(let r=0;r<12;r+=4){ const p=G[u+r], q=G[u+r+1], s=G[u+r+2]; G[g+r]=p*a+q*d+s*h; G[g+r+1]=p*b+q*e+s*i; G[g+r+2]=p*c+q*f+s*n; G[g+r+3]=p*t[0]+q*t[1]+s*t[2]+G[u+r+3]; }
      const v=j*16; for(let r=0;r<12;r+=4){ const p=G[g+r], q=G[g+r+1], s=G[g+r+2]; U[g+r]=p*I[v]+q*I[v+1]+s*I[v+2]; U[g+r+1]=p*I[v+4]+q*I[v+5]+s*I[v+6]; U[g+r+2]=p*I[v+8]+q*I[v+9]+s*I[v+10]; U[g+r+3]=p*I[v+12]+q*I[v+13]+s*I[v+14]+G[g+r+3]; } } }
  const coraPlay=(C,k,t)=>{ if(C.clip===k) return; C.was=C.clip; C.wt=C.t; C.clip=k; C.t=t||0; C.mix=0; };
  // ---- her afternoon ----
  const coraZ=x=>shoreZ(x)-CORA.out;
  function buildCora(root){ if(!Y87()) return null; const x=CORA.a+70, z=coraZ(x), C={ x, z, y:sandY(x,z), hd:0.3, key:'road:cora', bank:'cora', speaking:false, near:false, still:0, idleT:16, called:0, sti:0, G:null, m:null, clip:'Look', was:'Look', t:0, wt:0, mix:1, yaw:0, nod:0, jaw:0, blinkT:2, to:1, st:'look', stT:9, v:0, gone:false, pin:()=>[C.x, C.y+54, C.z] };
    const make=()=>{ if(!W.on || !W.road || W.road.cora!==C || C.G) return; const P=CORA.pack, M=C.m=coraMats(), G=C.G=new T.Group(); G.name='acw-cora'; C.L=P.tiers.map((g,i)=>{ const a=new T.Mesh(g,M.fill), b=new T.Mesh(g,M.ink); a.name='ppl-cora'; b.name='ink'; const L=new T.Group(); L.add(a,b); L.visible=false; G.add(L); return L; });
      C.sh=new T.Mesh(P.tiers[2],M.cast); C.sh.frustumCulled=false; G.add(C.sh); sunCastAdd(C.sh); G.scale.setScalar(CORA.S); const f=C.ft=new T.Mesh(new T.PlaneGeometry(2,2).rotateX(-Math.PI/2),M.foot); f.name='acw-cora-foot'; f.scale.set(8.5,1,10); root.add(G,f); };
    if(CORA.pack) setTimeout(make,0); else coraLoad().then(make).catch(()=>{}); return C; }
  function coraWalk(C, x, z, dt, v){ const dx=x-C.x, dz=z-C.z, d=Math.hypot(dx,dz); if(d<3){ C.v=0; return true; } const h=Math.atan2(dx,dz), off=wrapA(h-C.hd); C.hd=wrapA(C.hd+clamp(off,-1,1)*Math.min(1,3*dt)); C.v+=((Math.abs(off)>1 ? 0 : v)-C.v)*Math.min(1,4*dt); C.x+=Math.sin(C.hd)*C.v*dt; C.z+=Math.cos(C.hd)*C.v*dt; coraPlay(C,'Walk'); return false; }
  function coraTick(dt, r, C, ground, busy){ const Q=W.road, t=W.t, L=ROAD_TALK, m=ROAD.met, d=Math.hypot(r.x-C.x,r.z-C.z), cx=camera.position.x-C.x, cz=camera.position.z-C.z, cd=Math.hypot(cx,camera.position.y-C.y,cz), talk=Q.talk && Q.talk.who==='cora', near=ground && d<92 && !C.gone;
    // evenings, and when it rains, she is not here: along the water to where the sand is clear, straight up to the boards, and off to
    // work (the jetty and the pier shut her stretch in on both sides; she is gone when nobody is looking)
    const home=W.night>0.45 || WX.rain>0.3; if(home && !talk && C.st!=='gone' && C.st!=='off') C.st='off';
    if(C.st==='off' && !talk){ const top=Math.abs(C.x-CORA.a)<6; if(coraWalk(C, CORA.a, top ? MAP.BW_Z1+62 : coraZ(CORA.a), dt, 26) && top){ coraPlay(C,'Idle'); const e=camera.matrixWorld.elements; if(cd>900 || cx*e[8]+cz*e[10]<-20){ C.st='gone'; C.gone=true; } } }
    else if(C.st==='gone'){ if(!home && cd>700){ C.gone=false; C.st='look'; C.stT=8; C.x=(CORA.a+CORA.b)/2; C.z=coraZ(C.x); } }
    else if(talk || near){ C.v=0; C.hd=wrapA(C.hd+clamp(wrapA(Math.atan2(r.x-C.x,r.z-C.z)-C.hd),-1,1)*Math.min(1,2.6*dt)); if(C.clip!=='Greet' || C.t>2.75) coraPlay(C,'Idle'); C.st='look'; C.stT=5; }
    else if(C.st==='walk'){ const x=C.to>0 ? CORA.b : CORA.a, e=clamp(C.x+C.to*30,CORA.a,CORA.b); if(Math.abs(x-C.x)<4){ C.st='look'; C.stT=9+8*Math.random(); C.to=-C.to; } else coraWalk(C, e, coraZ(e), dt, 21); }
    else { C.v=0; C.hd=wrapA(C.hd+clamp(wrapA(0.25*C.to-C.hd),-1,1)*Math.min(1,1.8*dt)); coraPlay(C, C.stT>3 ? 'Look' : 'Idle'); C.stT-=dt; if(C.stT<0) C.st='walk'; }
    C.y=sandY(C.x,C.z);
    // the head to the bird, the jaw to the words, the lids of themselves
    const see=d<260 && !C.gone, wy=see ? clamp(wrapA(Math.atan2(r.x-C.x,r.z-C.z)-C.hd),-1,1) : 0, wn=see ? clamp(Math.atan2(C.y+38-r.y,Math.max(24,d)),-0.5,0.6) : 0, k=Math.min(1,4*dt); C.yaw+=((Math.abs(wy)>0.98 && !near ? 0 : wy)-C.yaw)*k; C.nod+=(wn-C.nod)*k;
    const ex=acSpeech.expression('cora'); C.jaw+=((ex ? clamp(ex.jaw*3.7,0,1) : C.speaking ? 0.5*Math.abs(Math.sin(t*12)) : 0)-C.jaw)*Math.min(1,22*dt); C.blinkT-=dt; if(C.blinkT<-0.16) C.blinkT=2+3.6*Math.random();
    if(!C.gone){ if(near && !C.near && !Q.talk && !busy && t>C.still){ let l; if(!m.cora){ m.cora=1; roadSave(); l=L.coraMeet; coraPlay(C,'Greet'); } else l=L.coraStill[C.sti++%L.coraStill.length]; roadTalk(l,{who:'cora'}); C.still=t+18; C.near=true; } if(!near && d>150) C.near=false;
      if(!Q.talk && !busy && d<420 && r.y<C.y+260 && !birdsBusy() && !acSpeech.busy){ if(!m.cora && !C.called && t>8){ C.called=1; roadSay(C,L.coraCall,3); C.idleT=t+15; } else if(t>C.idleT && d<280 && !home){ C.idleT=t+20+14*Math.random(); roadSay(C,FRESH.pick(L.coraIdle),3.2); } } }
    // drawn: which of her three figures, and where the sun and the lens are
    if(!C.G) return; const on=!C.gone && cd<2600; C.G.visible=on; C.ft.visible=on && cd<1200; if(!on) return;
    C.lv=cd<(C.lv===0 ? 250 : 220) ? 0 : cd<(C.lv===1 ? 760 : 680) ? 1 : 2; C.L.forEach((o,i)=>o.visible=i===C.lv); C.sh.visible=SUN.castOn && cd<900;
    C.t+=C.clip==='Walk' ? dt*C.v/(1.16*CORA.S)*CORA.pack.clips.Walk.dur : dt; C.wt+=C.was==='Walk' ? 0 : dt; C.mix=Math.min(1,C.mix+dt/0.35); coraPose(C);
    const u=C.m.u, s=Math.sin(C.hd), c=Math.cos(C.hd), S=SKYU.uSun.value; const l=SUNU.acwL ? SUNU.acwL.value : S; u.uEye.value.set((cx*c-cz*s)/CORA.S,(camera.position.y-C.y)/CORA.S,(cx*s+cz*c)/CORA.S); u.uSl.value.set(l.x*c-l.z*s,l.y,l.x*s+l.z*c).normalize(); u.uLens.value=1/camera.projectionMatrix.elements[5];
    u.uBlink.value=C.blinkT<0 ? Math.sin(-C.blinkT/0.16*Math.PI) : 0; u.uGy.value=-1000+C.y; C.m.fk.value=(1-0.4*W.night)*(1-0.4*SUN.kc);
    C.G.position.set(C.x,C.y,C.z); C.G.rotation.y=C.hd; C.ft.position.set(C.x,C.y+0.45,C.z); C.ft.rotation.y=C.hd; }
