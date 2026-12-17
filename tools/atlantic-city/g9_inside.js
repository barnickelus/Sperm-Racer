  // ---------- INSIDE: three old buildings to go into, each as it was in 1927 and as it is today ----------
  // The lighthouse at the Inlet (228 iron steps up the wall to the watch room and the lens), Lucy at Margate (a stair up
  // each hind leg, a pink vaulted hall, a stair to the howdah on her back) and the Hotel Sultana on the boards (its lobby
  // of columns and the domed rotunda behind it; today the lobby is a casino floor and the rotunda a bar).
  // Walk or fly in at the door. An inside is built out past the mainland, far from everything else, the first time they
  // go in; while they are in it the town is put away and the room is the whole world. It has its own floors, walls and
  // ceilings: open spaces (vols: an upright cylinder, narrowing as it rises, or a box) with solid things in them (sols:
  // boxes and slices of rings from y0 to y1: a tread, a landing, a counter, a column). Out of a door, or out on top, and
  // the town comes back with the two of them on its doorstep, or its roof.
  const IN={ trail:[], room:null, rooms:[], y:0, k:null, ph:null, t:0, next:null, ent:0, exit:null, grp:null, vk:1, tk:1, coolT:0, talk:null, who:null, hintT:-99, bg:null, keep:[] };
  DEEDS.carve={ name:'The initials in Lucy', t:w=>w+' scratched “T & V 1927” into the woodwork inside Lucy the Elephant' };

  // ---------- the shapes: what is open, what is solid ----------
  const ibox=(x,z,hx,hz,y0,y1,o)=>Object.assign({t:0, x, z, hx, hz, c:1, s:0, y0, y1}, o||{});
  const iring=(x,z,r0,r1,a0,da,y0,y1,o)=>Object.assign({t:1, x, z, r0, r1, a0, da, y0, y1}, o||{});
  function inShape(s, x, z, y){
    const dx=x-s.x, dz=z-s.z;
    if(s.t===0){ const u=dx*s.c-dz*s.s, v=dx*s.s+dz*s.c; return u>=-s.hx && u<=s.hx && v>=-s.hz && v<=s.hz; }
    const r1=s.r2!=null ? s.r1+(s.r2-s.r1)*clamp((y-s.y0)/(s.y1-s.y0),0,1) : s.r1, d2=dx*dx+dz*dz;
    if(d2>r1*r1 || d2<s.r0*s.r0) return false; if(s.da>=6.283) return true;
    let a=Math.atan2(dx,dz)-s.a0; a-=Math.floor(a/6.2832)*6.2832; return a<=s.da; }
  function inVol(R,x,y,z){ for(const v of R.vols) if(y>=v.y0 && y<=v.y1 && inShape(v,x,z,y)) return v; return null; }
  function inSol(R,x,y,z){ for(const s of R.sols) if(y>=s.y0-1 && y<=s.y1+1 && inShape(s,x,z,y)) return s; return null; }
  const inFree=(R,x,y,z)=>!!inVol(R,x,y,z) && !inSol(R,x,y,z);
  const inBox=(R,x,z)=>!!R.bb && x>=R.bb[0] && x<=R.bb[1] && z>=R.bb[2] && z<=R.bb[3];
  // what a bird's feet would stand on at (x,z), for a bird at height IN.y: the highest solid top a step below him; a wall
  // (anything that stands across his body, or the room's own edge) is 1e5, as high as anything
  function inGround(R,x,z){ const f=IN.y-HOVER_H; IN.k=null; if(!inVol(R,x,f+8,z)) return 1e5;
    let fl=R.floor; for(const s of R.sols){ if(!inShape(s,x,z,f)) continue; if(s.y1<=f+18){ if(s.y1>fl){ fl=s.y1; IN.k=s; } } else if(s.y0<f+15) return 1e5; }
    return fl; }
  // the ceiling over him: the top of the open space he is in (and of any opening straight up out of it), or the underside
  // of the first solid above his head
  function inCeil(R,x,z){ const f=IN.y-HOVER_H; let y=f+8, top=-1e9;
    for(let k=0;k<5;k++){ let hit=null; for(const v of R.vols) if(y>=v.y0 && y<=v.y1 && v.y1>top && (!hit || v.y1>hit.y1) && inShape(v,x,z,y)) hit=v; if(!hit) break; top=hit.y1; y=top+0.5; }
    let c=top>-1e9 ? top : f+30; for(const s of R.sols) if(s.y0>=f+15 && s.y0<c && inShape(s,x,z,f)) c=s.y0; return c; }
  function inCeilB(B){ const r=B.r; IN.y=r.y; const c=inCeil(IN.room, r.x, r.z)-14; if(r.y>c){ r.y=Math.max(c, r.y-40); B.vy=Math.min(B.vy,0); } }
  // walking into a wall indoors: he slides along it (a curved wall, a stair's rail) instead of stopping dead
  function inSlide(B, dt){ const r=B.r; for(const d of [0.4,-0.4,0.8,-0.8]){ const h=r.head+d, s=B.v*dt*Math.cos(d), x=r.x+Math.sin(h)*s, z=r.z+Math.cos(h)*s, g=groundAt(x,z);
      if(g<=B.g+7 && g>=B.g-9){ r.x=x; r.z=z; B.g=g; B.gk=groundKind(x,z); return true; } } return false; }
  // the lens, looking back at the bird: pulled in where a wall, a floor or a tread comes between
  // (the spot it looks at is a little ahead of him: if that is inside a counter or a wall, it looks at him instead)
  function inCamT(T0, r){ if(!inFree(IN.room, T0.x, T0.y, T0.z)){ T0.x=r.x; T0.z=r.z; } }
  // the other bird, right in front of the lens (on a stair, in a doorway): not drawn till he is out of the way
  function inMateLens(){ const O=mate(), B=me(); if(!O || !B) return; B.o.visible=true; const c=camera.position, o=O.r, r=B.r, ax=r.x-c.x, ay=r.y-c.y, az=r.z-c.z, L2=ax*ax+ay*ay+az*az||1,
      t=clamp(((o.x-c.x)*ax+(o.y-c.y)*ay+(o.z-c.z)*az)/L2, 0, 1), qx=c.x+ax*t-o.x, qy=c.y+ay*t-o.y, qz=c.z+az*t-o.z, near=Math.hypot(o.x-c.x, o.y-c.y, o.z-c.z), q=Math.hypot(qx,qy,qz);
    O.o.visible=O.o.visible ? !(near<16 || (t<0.5 && q<7)) : (near>22 && (t>=0.6 || q>10)); }
  // blocked behind him (a row of slot machines, a counter, a rail), the lens first climbs to look over it, and only comes
  // in close if that does not clear it; the climb eases in and out, so it does not jump
  function inCamFit(T0, yaw, p, D, dt){ const C=W.cam; let want=0, best=-1;
    for(const l of [0,0.25,0.5,0.75]){ const q=Math.min(1.35,p+l), d=inCamD(T0,yaw,Math.cos(q),Math.sin(q),D); if(d>=D*0.8){ want=l; break; } if(d>best+0.5){ best=d; want=l; } }
    C.lift=(C.lift||0)+(want-(C.lift||0))*Math.min(1,4*dt); const q=Math.min(1.35,p+C.lift); return [inCamD(T0,yaw,Math.cos(q),Math.sin(q),D), q]; }
  function inCamD(T0, yaw, cp, sp, D){ const R=IN.room;
    for(let i=1;i<=12;i++){ const f=i/12, x=T0.x+Math.sin(yaw)*cp*D*f, y=T0.y+sp*D*f, z=T0.z+Math.cos(yaw)*cp*D*f;
      if(!inFree(R,x,y,z) || !inFree(R,x,y+5,z) || !inFree(R,x,y-5,z)) return Math.max(7, D*(f-0.1)); }
    return D; }
  // where the birds are, on the map: at the door they went in by
  const inXZ=B=>IN.room ? [IN.room.mx, IN.room.mz] : [B.r.x, B.r.z];

  // ---------- a few ways of building ----------
  // a slab shaped like a slice of a ring (r0..r1, from angle a0 round through da; angles as the birds' headings: 0 is +z,
  // a quarter turn is +x), from y0 to y1
  function sectorGeo(r0,r1,a0,da,y0,y1,n){
    const S=new T.Shape(), full=da>=6.283, t0=Math.PI/2-a0;
    if(full){ S.absarc(0,0,r1,0,Math.PI*2,false); if(r0>0){ const h=new T.Path(); h.absarc(0,0,r0,0,Math.PI*2,true); S.holes.push(h); } }
    else { S.absarc(0,0,r1,t0,t0-da,true); if(r0>0) S.absarc(0,0,r0,t0-da,t0,false); else S.lineTo(0,0); }
    const g=new T.ExtrudeGeometry(S,{depth:y1-y0, bevelEnabled:false, curveSegments:n||Math.max(3,Math.ceil(da*7))});
    g.rotateX(Math.PI/2); g.translate(0,y1,0); return g; }
  // turned inside out: a wall seen from within (bwMerge's geometry has no index)
  function flipG(g){ if(g.index) g=g.toNonIndexed();
    for(const nm of Object.keys(g.attributes)){ const A=g.attributes[nm], s=A.itemSize, a=A.array; for(let i=0;i<A.count;i+=3) for(let k=0;k<s;k++){ const p=(i+1)*s+k, q=(i+2)*s+k, t=a[p]; a[p]=a[q]; a[q]=t; } }
    const N=g.attributes.normal.array; for(let i=0;i<N.length;i++) N[i]=-N[i]; return g; }
  // the walls of a room, from inside, with a pattern of their own (courses of brick, boards, plaster, carpet)
  function shell(parts, key, frag){ return solid(flipG(bwMerge(parts)), 0xffffff, {key:'in-'+key, ink:false, frag:frag||null}); }
  const things=(parts, key)=>solid(bwMerge(parts), 0xffffff, {key:'in-'+(key||'thing'), inkW:0.9});
  // a painted picture on a wall (a view out of a window, a sign, a door): it keeps its own light, and dims at night only if asked
  function pic(G, w, h, t, x, y, z, ry, night){ const m=new T.Mesh(new T.PlaneGeometry(w,h), mat({key:night?'in-view':'in-pic', map:t, cel:false, fog:false, transparent:true, alphaTest:0.3,
      frag:night?'{ diffuseColor.rgb=mix(diffuseColor.rgb, diffuseColor.rgb*vec3(0.16,0.2,0.42), uNight*0.9); }':null}));
    m.position.set(x,y,z); m.rotation.y=ry||0; G.add(m); return m; }
  function glow(G, x, y, z, s, op){ const sp=new T.Sprite(new T.SpriteMaterial({map:glowTex(), transparent:true, depthWrite:false, blending:T.AdditiveBlending, fog:false, opacity:op==null?1:op}));
    sp.position.set(x,y,z); sp.scale.set(s,s,1); G.add(sp); return sp; }
  // a view out of a window: sky over the sea, a cloud, the horizon (or, from a casino, nothing at all: casinos have no windows)
  function viewTex(key, o){ o=o||{}; return tex('inview:'+key, 128, 256, (g,w,h)=>{
      const hz=h*(o.hz||0.62), s=g.createLinearGradient(0,0,0,hz); s.addColorStop(0,'#8fc8e0'); s.addColorStop(1,'#f3e8cc'); g.fillStyle=s; g.fillRect(0,0,w,hz);
      g.fillStyle='rgba(255,252,240,.9)'; g.beginPath(); g.ellipse(w*0.35,hz*0.4,w*0.22,h*0.03,0,0,7); g.ellipse(w*0.5,hz*0.36,w*0.16,h*0.035,0,0,7); g.fill();
      const sea=g.createLinearGradient(0,hz,0,h); sea.addColorStop(0,'#3d8a9a'); sea.addColorStop(1,'#1d5f63'); g.fillStyle=sea; g.fillRect(0,hz,w,h-hz);
      g.strokeStyle='rgba(246,238,224,.55)'; g.lineWidth=2; for(let i=0;i<6;i++){ const y=hz+8+i*(h-hz)/6; g.beginPath(); g.moveTo(w*0.1+i*9,y); g.lineTo(w*0.4+i*9,y); g.stroke(); }
      if(o.frame!==false){ g.strokeStyle='#141016'; g.lineWidth=10; g.strokeRect(0,0,w,h); g.lineWidth=5; g.beginPath(); g.moveTo(w/2,0); g.lineTo(w/2,h); g.moveTo(0,h*0.5); g.lineTo(w,h*0.5); g.stroke(); }
      if(o.arch){ g.globalCompositeOperation='destination-in'; g.beginPath(); g.moveTo(0,h); g.lineTo(0,h*0.32); g.quadraticCurveTo(0,0,w/2,0); g.quadraticCurveTo(w,0,w,h*0.32); g.lineTo(w,h); g.closePath(); g.fill(); g.globalCompositeOperation='source-over'; }
    }, {clamp:true}); }
  // a door, open: a dark way through with a little of the outside in it
  function doorTex(key, light){ return tex('indoor:'+key, 128, 256, (g,w,h)=>{ g.fillStyle=light||'#f3e8cc'; g.fillRect(0,0,w,h);
      const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'rgba(143,200,224,.9)'); s.addColorStop(0.7,'rgba(243,232,204,.6)'); s.addColorStop(1,'rgba(200,180,140,.9)'); g.fillStyle=s; g.fillRect(10,10,w-20,h-10);
      g.strokeStyle='#141016'; g.lineWidth=10; g.strokeRect(5,5,w-10,h); }, {clamp:true}); }
  // figures who stand still: posed, then merged into one solid with one ink line (they cost one draw, not fourteen)
  function inBake(figs, key){
    const P=[], N=[], C=[], v=new T.Vector3(), nm=new T.Matrix3(), Q={P:[], N:[], C:[], L:[], A:[], M:[]};
    for(const f0 of figs){ const f=f0.root||f0; f.updateMatrixWorld(true); f.traverse(o=>{ if(!o.isMesh || o.name==='ink' || !o.geometry.attributes.color) return; const g=o.geometry, p=g.attributes.position, n=g.attributes.normal, c=g.attributes.color; nm.getNormalMatrix(o.matrixWorld);
      const F=o.name==='folkface' && o.userData.face, X=F ? Q : {P, N, C}, R=F && folkRest(F), U=F && F.U.uFP.value;   // (a face goes into one of its own, painted)
      for(let i=0;i<p.count;i++){ v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld); X.P.push(v.x,v.y,v.z); v.fromBufferAttribute(n,i).applyMatrix3(nm).normalize(); X.N.push(v.x,v.y,v.z); X.C.push(c.getX(i),c.getY(i),c.getZ(i));
        if(F){ Q.L.push(p.getX(i),p.getY(i),p.getZ(i)); Q.A.push(U.x,U.y,U.z,U.w); Q.M.push(R[0],R[1],R[2],R[3]); } } });
      disposeObject(f); }
    const geo=(P,N,C)=>{ const g=new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P,3)); g.setAttribute('normal', new T.Float32BufferAttribute(N,3)); g.setAttribute('color', new T.Float32BufferAttribute(C,3));
      g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2)); return g; };
    const out=solid(geo(P,N,C), 0xffffff, {key:'in-'+(key||'folk'), inkW:0.9});
    if(Q.P.length){ const g=geo(Q.P,Q.N,Q.C); g.setAttribute('aFL', new T.Float32BufferAttribute(Q.L,3)); g.setAttribute('aFP', new T.Float32BufferAttribute(Q.A,4)); g.setAttribute('aFM', new T.Float32BufferAttribute(Q.M,4));
      out.add(solid(g, 0xffffff, {key:'folkfaceB', inkW:0.9, uniforms:{cameraPosition:FOLK_CAM}, vdecl:'attribute vec3 aFL; attribute vec4 aFP, aFM;\nvarying vec4 vHF, vE1, vE2, vE3, vE4, vE5;\n', vtx:FOLK_VTX('aFM','vec4(0.0)','aFP','aFL'), fdecl:FOLK_FD, frag:FOLK_FR})); }
    return out; }
  // a figure placed and posed: standing, sitting (on a seat this high), or with its arms up (dancing, playing)
  function folkAt(f, x, y, z, hd, pose, seat){ f.root.position.set(x,y,z); f.root.rotation.y=hd||0;
    if(pose==='sit'){ f.body.position.y=(seat||16)-17; f.legs.forEach((l,i)=>{ l.rotation.x=-1.45; l.rotation.z=(i?-1:1)*0.06; }); f.arms.forEach(a=>{ a.rotation.x=-0.7; }); }
    else if(pose==='dance'){ f.arms[0].rotation.x=-1.25; f.arms[0].rotation.z=0.3; f.arms[1].rotation.x=-0.9; f.arms[1].rotation.z=-0.5; }
    else if(pose==='play'){ f.arms.forEach((a,i)=>{ a.rotation.x=-1.15; a.rotation.z=(i?-1:1)*0.35; }); }
    return f; }
  const hsh=(i,k)=>{ const s=Math.sin(i*127.1+k*311.7)*43758.5453; return s-Math.floor(s); };   // (a figure's own number: no draw from the town's dice)
  function folk(i, now, o){ o=o||{}; const h=k=>hsh(i,k), pick=(a,k)=>a[Math.floor(h(k)*a.length)], skin=pick([0xf2cca6,0xe8b890,0xd8a27c,0xb87e5a,0x8a5a3e,0x6a432e],1), hair=pick([0x1c1410,0x4a3020,0x9a6a3a,0xc8a060,0x8a3a1e],2);
    const woman=o.woman!=null ? o.woman : h(3)<0.5;
    const face={seed:h(11), lips:woman && !now ? 1 : 0, lash:woman ? 1 : 0};
    if(now) return makeFolk({ face, top:o.top||pick([0xf6f4ee,0x2a2a32,0xd6452f,0x3a6a9a,0xf0c050,0x8a4a8a,0x2fa08a],4), bot:o.bot||pick([0x2a2a32,0x3a5a8a,0xc8b080,0x6a6a72],5), shoe:pick([0xf6f4ee,0x2a2a32,0xd6452f],6), skin,
      skirt:woman && h(7)<0.4 ? pick([0x2a2a32,0xd6452f,0x3a5a8a],8) : null, leg:woman ? skin : null,
      head:[ pt(SPH(10,7), bwM(0,4.9,-0.6, 3.95,3.4,3.95), hair) ].concat(woman ? [ pt(SPH(8,6), bwM(0,2.6,-2.8, 3.2,4.4,1.6), hair) ] : []) });
    if(woman) return makeFolk({ face, top:o.top||pick([0xf0b8a8,0xb8dcc4,0xc8b8e0,0xf6eee0,0xa8c8e8,0xf2d88a,0xe89898],4), skirt:o.top||pick([0xf0b8a8,0xb8dcc4,0xc8b8e0,0xf6eee0,0xa8c8e8],4), bot:0xe8c8a8, leg:0xe8c8a8, shoe:0x3a2a1c, skin,
      body:[ pt(BOX(5.6,0.5,0.6), bwM(0,31.4,2.4,1), 0xf6eee0) ],
      head:[ pt(SPH(10,7), bwM(0,5.6,-0.4, 4.1,3.6,4.1), o.hat||pick([0x2c3a6b,0xd6452f,0x141016,0xf3e3c0,0x7a5a8a,0x1d5f63],9)), pt(CYL(4.6,4.6,0.5,14), bwM(0,5.15,0.5,1), o.hat||pick([0x2c3a6b,0xd6452f,0x141016,0xf3e3c0,0x7a5a8a,0x1d5f63],9)) ] });
    return makeFolk({ face, top:o.top||pick([0xf3e3c0,0xe8dcc8,0x2c3a6b,0x6a6a7a,0x8a6a4a,0x4a5a7a],4), bot:o.bot||pick([0xf6eee0,0x6a6a7a,0x2c3a6b,0x8a7a6a],5), shoe:0x141016, skin,
      body:[ pt(BOX(3,5,0.6), bwM(0,28.6,2.5,1), 0xf6eee0), pt(BOX(1.2,4.4,0.7), bwM(0,28.2,2.8,1), o.tie||pick([0xa3301f,0x2c3a6b,0x1d5f63,0xe6a83a],6)) ],
      head:o.bare ? [ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), hair) ] : [ pt(CYL(3.5,3.7,3.4,12), bwM(0,7.6,0,1), o.hat||0xe8c878), pt(CYL(5.6,5.6,0.5,14), bwM(0,6.1,0,1), o.hat||0xe8c878), pt(CYL(3.75,3.75,0.9,12), bwM(0,6.9,0,1), 0x2c3a6b) ] }); }

  // ---------- the rooms ----------
  // A room: where it stands (ox, oz, out past the mainland), what it is called, its doors in the town (made at each build),
  // and make(R): its floors, walls and things for the year it is, the first time they go in.
  function inRoom(id, ox, oz, o){ const R=Object.assign({id, ox, oz, floor:0, cam:0.62, vk:0.5, tk:1.9, fog:[0xe8dcc0,300,2400], bg:0xe8dcc0, doors:[], vols:null, sols:null, exits:[], ents:[], npcs:[], grp:null, met:{}, band:0}, o);
    IN.rooms.push(R); return R; }
  // into a room's own frame: its shapes and spots, from coordinates of its own
  const rv=(R,s)=>{ s.x+=R.ox; s.z+=R.oz; R.vols.push(s); return s; }, rs=(R,s)=>{ s.x+=R.ox; s.z+=R.oz; R.sols.push(s); return s; };
  const rp=(R,x,y,z)=>[x+R.ox, y, z+R.oz];
  function rbb(R){ let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9; for(const v of R.vols){ const e=v.t===0 ? Math.hypot(v.hx,v.hz) : Math.max(v.r1, v.r2||0); x0=Math.min(x0,v.x-e); x1=Math.max(x1,v.x+e); z0=Math.min(z0,v.z-e); z1=Math.max(z1,v.z+e); } R.bb=[x0-80,x1+80,z0-80,z1+80]; }

  // ===== THE LIGHTHOUSE: 228 steps up the inside of the wall, six landings with a window each, the watch room, the lens =====
  // (lit in 1857; a first-order lens of thirty-six panels, made in Paris; electric from 1925; dark from 1933, when the
  //  hotels had grown tall enough to hide it; a museum today, with the lens lit every night)
  const LH={ x:6150, z:-900, H:860, Rb:96, Rt:66, N:228, ag:Math.PI };
  const LHR=inRoom('lh', 0, -40000, { title:()=>'The Lighthouse', line:()=>NOW() ? '228 steps to the top: a museum now' : 'Two hundred and twenty-eight steps to the lens', fog:[0xefe4cc,320,2600], bg:0xefe4cc });
  LHR.make=function(R){
    const now=NOW(), G=R.grp, H=LH.H, Rb=LH.Rb, Rt=LH.Rt, N=LH.N, rise=H/N, dA=6*6.2832/(N+12), a0=0.5, Rw=y=>Rb+(Rt-Rb)*clamp(y/H,0,1), LANDS=[33,66,99,132,165,198];
    rv(R, iring(0,0,0,Rb,0,7,-2,H+2,{r2:Rt})); rv(R, iring(0,0,0,Rt,0,7,H,H+300)); rv(R, iring(0,0,0,46,0,7,H+299,H+340));
    rs(R, iring(0,0,0,Rb+4,0,7,-10,0));
    // the stair: a tread for every step, a landing every thirty-three (a landing is a step that is three times as long)
    const tr=[], rail=[], post=[], landG=[], wins=[]; let a=a0, gapA=0;
    for(let s=1;s<=N;s++){ const y=s*rise, rw=Rw(y), r0=rw-34, land=LANDS.includes(s), span=land?3*dA:dA;
      if(s===N-9) gapA=a;
      if(land){ rs(R, iring(0,0,rw-50,rw+3,a,span,y-4,y)); landG.push({g:sectorGeo(rw-50,rw+1,a,span,y-4,y), c:0x4a4252}); wins.push({a:a+span/2, y, rw}); }
      else { rs(R, iring(0,0,r0,rw+3,a-0.01,span+0.02,y-3,y)); const rm=(r0+rw)/2; tr.push({x:Math.sin(a+span/2)*rm, y:y-3, z:Math.cos(a+span/2)*rm, s:rm*span*1.08, sy:3, sz:rw-r0+2, ry:a+span/2, c:0x3a3440}); }
      // the handrail on the open side, and a baluster every other step
      const ri=(land?rw-50:r0)+1, p0=[Math.sin(a)*ri, y+26, Math.cos(a)*ri], p1=[Math.sin(a+span)*ri, y+26+(s<N?rise:0), Math.cos(a+span)*ri];
      rail.push(bwStick(p0,p1,1.6,0x2a2438)); if(s%2===0 || land) post.push(bwStick([p0[0],y,p0[2]],p0,1.0,0x2a2438));
      a+=span; }
    const aEnd=a; R.wins=wins;
    batch(bwGeo('box'), tr, {key:'in-tread', parent:G, noChunk:true}); batch(bwGeo('boxc'), rail.concat(post), {key:'in-rail', parent:G, noChunk:true});
    G.add(things(landG,'land'));
    // the watch room's floor: a ring, open in the middle (to fly up through) and over the last flight of the stair
    const fa=aEnd, fda=6.2832-(aEnd-gapA)%6.2832;
    rs(R, iring(0,0,40,Rt+4,fa,fda,H-6,H)); rs(R, iring(0,0,37,41,0,7,H,H+16,{k:'rail'}));
    // the lens on its platform, up in the glass of the lantern
    rs(R, iring(0,0,0,30,0,7,H+130,H+136)); rs(R, iring(0,0,0,25,0,7,H+136,H+226,{k:'lamp'}));
    // the walls: whitewashed brick (the courses drawn), iron for the watch room, glass for the lantern; a dome of iron over it
    G.add(shell([{g:new T.CylinderGeometry(Rt,Rb,H,40,1,true), m:bwM(0,H/2,0,1), c:0xefe4cc}], 'brick', '{ float b=bwLine(fract(vSW.y/9.0)-0.5,0.05)+bwLine(fract((atan(vSW.x-'+R.ox.toFixed(1)+',vSW.z-('+R.oz.toFixed(1)+'))*48.0/6.2832)+0.5*step(0.5,fract(vSW.y/18.0)))-0.5,0.03)*0.6; diffuseColor.rgb*=1.0-0.1*b; }'));
    G.add(shell([{g:new T.CylinderGeometry(Rt,Rt,150,40,1,true), m:bwM(0,H+75,0,1), c:0x5a7a7a}, {g:new T.SphereGeometry(Rt,32,10,0,Math.PI*2,0,Math.PI/2), m:bwM(0,H+300,0,1,0.6,1), c:0x2a2438}], 'iron'));
    G.add(things([{g:sectorGeo(40,Rt+1,fa,fda,H-6,H), c:0x4a4252}, {g:new T.TorusGeometry(39,1.4,4,40), m:bwM(0,H+16,0,1,1,1,Math.PI/2,0,0), c:0x2a2438}].concat(Array.from({length:16},(_,k)=>({g:new T.CylinderGeometry(0.9,0.9,16,5), m:bwM(Math.sin(k*0.3927)*39,H+8,Math.cos(k*0.3927)*39,1), c:0x2a2438}))),'watch'));
    G.add(solid(bwMerge([{g:new T.CircleGeometry(Rb+4,40), m:bwM(0,0,0,1,1,1,-Math.PI/2,0,0), c:0xa8553a}]), 0xffffff, {key:'in-floorb', ink:false, frag:'{ diffuseColor.rgb*=1.0-0.12*bwLine(fract(vSW.x/12.0)-0.5,0.05)-0.12*bwLine(fract(vSW.z/24.0+0.5*step(0.5,fract(vSW.x/24.0)))-0.5,0.03); }'}));
    { const g=new T.Mesh(new T.CylinderGeometry(Rt-1,Rt-1,150,40,1,true), mat({key:'in-lantern', map:tex('inlantern',512,128,(g,w,h)=>{ const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'#8fc8e0'); s.addColorStop(0.58,'#f3e8cc'); s.addColorStop(0.6,'#3d8a9a'); s.addColorStop(1,'#1d5f63'); g.fillStyle=s; g.fillRect(0,0,w,h);
        g.strokeStyle='#2a2438'; g.lineWidth=5; for(let x=0;x<=w;x+=w/8){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,h); g.stroke(); } g.lineWidth=3; for(let k=-8;k<16;k++){ g.beginPath(); g.moveTo(k*w/8,0); g.lineTo(k*w/8+h*0.6,h); g.moveTo(k*w/8+h*0.6,0); g.lineTo(k*w/8,h); g.stroke(); } }), side:T.BackSide, cel:false, fog:false,
        frag:'{ diffuseColor.rgb=mix(diffuseColor.rgb, diffuseColor.rgb*vec3(0.14,0.18,0.42), uNight*0.9); }'}));
      g.material.map.wrapS=T.RepeatWrapping; g.material.map.repeat.set(3,1); g.position.set(0,H+226,0); g.scale.set(1,0.98,1); G.add(g); }
    // the windows, one at each landing: an arch in the thick wall, the sea beyond
    const vt=viewTex('lh',{arch:true});
    for(const w of wins){ const r=w.rw-0.6; pic(G, 30, 52, vt, Math.sin(w.a)*r, w.y+56, Math.cos(w.a)*r, w.a+Math.PI, true); }
    // the door in, and the door out to the gallery at the top
    const dt=doorTex('lh'); pic(G, 34, 50, dt, 0, 25, Rb-1.5, Math.PI, true); pic(G, 30, 50, dt, Math.sin(LH.ag)*(Rt-1.2), H+25, Math.cos(LH.ag)*(Rt-1.2), LH.ag+Math.PI, true);
    // the lens: a beehive of glass rings in a brass frame, a lamp in the middle; its platform of iron grating
    const L=[]; L.push({g:new T.CylinderGeometry(30,30,6,24), m:bwM(0,H+133,0,1), c:0x2a2438});
    for(let k=0;k<4;k++){ const q=k*Math.PI/2+0.4; L.push({g:new T.CylinderGeometry(1.4,1.4,136,6), m:bwM(Math.sin(q)*36,H+66,Math.cos(q)*36,1,1,1, Math.cos(q)*0.05,0,-Math.sin(q)*0.05), c:0x2a2438}); }
    L.push({g:new T.CylinderGeometry(26,28,6,20), m:bwM(0,H+139,0,1), c:0xc89030}, {g:new T.CylinderGeometry(20,26,6,20), m:bwM(0,H+224,0,1), c:0xc89030}, {g:new T.SphereGeometry(8,10,6), m:bwM(0,H+230,0,1,0.6,1), c:0xc89030});
    for(let k=0;k<8;k++){ const q=k*Math.PI/4; L.push({g:new T.CylinderGeometry(0.9,0.9,86,5), m:bwM(Math.sin(q)*25,H+181,Math.cos(q)*25,1), c:0xc89030}); }
    G.add(things(L,'lens'));
    const lens=new T.Mesh(new T.LatheGeometry([[18,0],[24,8],[26,24],[26.5,43],[26,62],[24,78],[18,86]].map(([r,y])=>new T.Vector2(r,y)),24),
      mat({key:'in-glass', color:0xd8f0e8, transparent:true, side:T.DoubleSide, depthWrite:false, frag:'{ float b=bwLine(fract(vSW.y/4.2)-0.5,0.12); diffuseColor.rgb=mix(diffuseColor.rgb, vec3(1.0,0.97,0.86), b*0.6+0.4*uNight); }'}));
    lens.material.opacity=0.55; lens.position.set(0,H+138,0); G.add(lens);
    R.lamp=glow(G, 0, H+181, 0, 70, 0.5);
    // the keeper's things, or the museum's
    const F=[];
    if(now){ F.push({g:new T.BoxGeometry(46,30,14), m:bwM(-Rb+30,15,-6,1,1,1,0,Math.PI/2,0), c:0x6a4a30}, {g:new T.BoxGeometry(48,1.6,16), m:bwM(-Rb+30,30.8,-6,1,1,1,0,Math.PI/2,0), c:0x3a2a20});
      rs(R, ibox(-Rb+30,-6,8,24,0,32)); }
    else { // (in the middle of the floor: the stair's first turn runs low round the wall)
      F.push({g:new T.BoxGeometry(30,26,18), m:bwM(-38,13,-34,1,1,1,0,0.8,0), c:0x6a4a30}, {g:new T.BoxGeometry(14,2,10), m:bwM(-38,27,-34,1,1,1,0,0.8,0), c:0x2a5a3a},
      {g:new T.CylinderGeometry(4,5,12,10), m:bwM(-20,6,-56,1), c:0xc8b060}, {g:new T.CylinderGeometry(9,9,6,14), m:bwM(-Rb+24,3,30,1), c:0xb8a080}, {g:new T.CylinderGeometry(9,9,6,14), m:bwM(-Rb+24,9,30,1), c:0xb8a080});
      rs(R, ibox(-38,-34,15,9,0,28,{c:Math.cos(0.8), s:Math.sin(0.8)})); }
    F.push({g:new T.BoxGeometry(40,24,22), m:bwM(Math.sin(1.9)*54,H+12,Math.cos(1.9)*54,1,1,1,0,1.9,0), c:0x5a3a24});
    rs(R, ibox(Math.sin(1.9)*54,Math.cos(1.9)*54,20,11,H,H+24,{c:Math.cos(1.9), s:Math.sin(1.9)}));
    G.add(things(F,'lhfurn'));
    if(now){ const facts=['FIRST LIT\nJANUARY 15, 1857','A LENS OF 36 PANELS\nMADE IN PARIS','ELECTRIC\nSINCE 1925','SEEN 19 MILES\nOUT TO SEA','DARK FROM 1933:\nTHE HOTELS HID IT','PAINTED YELLOW,\nBLACK, YELLOW'];
      R.facts=['A placard: first lit on January 15, 1857.','A placard: the lens has thirty-six panels of glass, made in Paris.','A placard: electric since 1925. Before that, a lamp to fill every evening.','A placard: on a clear night, seen nineteen miles out to sea.','A placard: dark from 1933. The hotels had grown tall enough to hide the light.','A placard: yellow, black, yellow, the same as in the twenties.'];
      wins.forEach((w,i)=>{ const q=w.a+0.42, r=w.rw-0.8; pic(G, 26, 13, signTex('lhf'+i, facts[i], {w:400,h:200,bg:'#f6f0e2',fg:'#2c3a6b'}), Math.sin(q)*r, w.y+40, Math.cos(q)*r, q+Math.PI); }); }
    R.wins=wins;
    // who is up there: the keeper in 1927, a guide from the museum today
    const fg=now ? makeFolk({ top:0x2a8a7a, bot:0xc8b080, shoe:0x6a4a2a, skin:0xc89070, body:[ pt(BOX(3,3.6,0.6), bwM(-1.9,27.5,2.9,1), 0xf6f4ee) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x2e2018) ] })
      : makeFolk({ top:0x1c2448, bot:0x1c2448, shoe:0x141016, skin:0xe8b890,
        body:[ pt(SPH(5,4), bwM(0,28.6,3.1,0.45), 0xe6a83a), pt(SPH(5,4), bwM(0,25.6,3.1,0.45), 0xe6a83a), pt(SPH(5,4), bwM(0,22.6,3.1,0.45), 0xe6a83a) ],
        arm:s=>s>0 ? [ pt(BOX(3,1,4), bwM(0,-13.6,1.6,1), 0xf6eee0) ] : [],
        head:[ pt(CYL(3.9,3.9,3,14), bwM(0,7.3,0,1), 0x1c2448), pt(CYL(4.2,4.2,0.6,14), bwM(0,8.9,0,1), 0x1c2448), pt(BOX(5,0.5,3), bwM(0,6.2,4.2,1), 0x141016), pt(SPH(5,4), bwM(0,7.4,3.9,0.5), 0xe6a83a), pt(BOX(4,0.9,0.8), bwM(0,2.1,3.75,1), 0x8a8a8a) ] });
    const kq=1.25, kx=Math.sin(kq)*50, kz=Math.cos(kq)*50; fg.root.position.set(kx,H,kz); fg.root.rotation.y=kq+Math.PI; G.add(fg.root);
    R.npcs=[{ id:'keeper', fig:fg, x:kx+R.ox, y:H, z:kz+R.oz, hd:kq+Math.PI, r:90, lines:()=>now ? [
        ['npc','Welcome to the top! Did you climb all two hundred and twenty-eight steps?'],['npc','...Or fly. Fair enough.'],
        ['npc','That lens came from Paris. Thirty-six panels of glass. It’s still lit every night.'],
        ['npc','Ships stopped steering by her in 1933. The hotels grew too tall and hid the light.'],
        ['npc','Back in the twenties there was a keeper up here, polishing that glass every morning.'],
        ['tony','We know. Nice fella. Polished it like it owed him money.'] ] : [
        ['npc', me().gull ? 'Well, I’ll be. A gull, up two hundred and twenty-eight steps.' : 'A crow, all the way up here? You’re a long way from the trash cans.'],
        ['npc','That’s a first-order lens. Made in Paris. Thirty-six panels of glass.'],
        ['npc','They wired her for electric two years back. I still polish every panel, every morning.'],
        ['npc','On a clear night they see her nineteen miles out to sea.'],
        ['vinny','Nineteen miles. I can’t see past the next lamp post.'],['tony','Classy. Like me.'] ] }];
    R.ents=[{x:R.ox, y:0, z:R.oz+60, hd:Math.PI}, {x:R.ox+Math.sin(LH.ag)*44, y:H, z:R.oz+Math.cos(LH.ag)*44, hd:LH.ag+Math.PI}];
    R.exits=[{x:R.ox, y:0, z:R.oz+Rb-8, r:22, h:40, dir:0, to:()=>[LH.x, LH.z+84, 0]},
      {x:R.ox+Math.sin(LH.ag)*(Rt-6), y:H, z:R.oz+Math.cos(LH.ag)*(Rt-6), r:20, h:40, dir:LH.ag, to:()=>[LH.x+Math.sin(LH.ag)*42, LH.z+Math.cos(LH.ag)*42, LH.ag+Math.PI/2], top:true}];   // (out on the gallery he turns along it, so the lens is out in the air, not in the lantern)
    R.lensAt=rp(R,0,H+181,0);
  };
  // on the stair the lens stands out in the open well, looking down at him over the rail
  LHR.onStair=(R,r)=>Math.hypot(R.ox-r.x, R.oz-r.z)>46 && r.y<LH.H-20 && r.y-HOVER_H>2;
  LHR.camYaw=(R,B)=>LHR.onStair(R,B.r) ? Math.atan2(R.ox-B.r.x, R.oz-B.r.z) : null;
  LHR.camP=(R,B)=>LHR.onStair(R,B.r) ? 0.95 : null;
  LHR.tick=function(R,dt){ if(R.lamp) R.lamp.material.opacity=0.35+0.55*W.night+0.05*Math.sin(W.t*3);
    // today: a placard at each landing, read when he stands there
    if(NOW() && R.wins){ const B=me(), r=B.r; if(B.mode!=='ground') return; for(let i=0;i<R.wins.length;i++){ const w=R.wins[i]; if(Math.abs(r.y-HOVER_H-w.y)<6 && !R.met['f'+i]){ R.met['f'+i]=1; hint(R.facts[i]); return; } } } };
  LHR.doorsMake=function(R){
    // (the tower narrows from 60 at the foot to 36 at the gallery; the door is painted on it, and a little door in the lantern up top)
    const Y=MAP.TOWN_Y, L=[{g:new T.CylinderGeometry(58.6,60.6,48,10,1,true,-0.24,0.48), m:bwM(LH.x,Y+24,LH.z,1), c:0x3a2a20}, {g:new T.CylinderGeometry(58.6,59.2,6,10,1,false,-0.3,0.6), m:bwM(LH.x,Y+50,LH.z,1), c:0xf3e3c0},
      {g:new T.CylinderGeometry(30.6,30.6,30,8,1,true,LH.ag-0.3,0.6), m:bwM(LH.x,Y+585,LH.z,1), c:0x3a2a20}];
    W.noHF=true; add(things(L,'lhdoor')); W.noHF=false;
    if(Y89()){ R.mx=LH.x; R.mz=LH.z; return; }   // (in 1989 the lighthouse is dark and locked: it was put right and opened again later)
    R.doors=[{x:LH.x, z:LH.z+66, y:Y, hd:0, r:20, h:48, ent:0, hint:()=>NOW() ? 'The lighthouse is open: a museum now. Walk in at the door.' : 'The keeper’s door stands open. Walk in.'},
      {x:LH.x+Math.sin(LH.ag)*34, z:LH.z+Math.cos(LH.ag)*34, y:Y+570, hd:LH.ag, r:16, h:44, ent:1, hint:()=>'A little door in the lantern. Walk in to the lens.'}];
    R.mx=LH.x; R.mz=LH.z; };

  // ===== LUCY: up the stair in her hind leg, the pink vaulted hall, the closets, the stair to the howdah =====
  // (built in 1881 for $38,000; a spiral stair in each hind leg, one up and one down; the hall about 35 feet long, its
  //  vault in "gastric pink" plaster, beaded wainscot, Gothic woodwork, small pointed doorways, wooden floors; tours at ten
  //  cents in the twenties; a family lived in her in 1902, with a little bathtub in a shoulder closet; her first howdah
  //  blew off in a storm in 1928; moved in 1970, a National Historic Landmark since 1976, restored in 2021-22)
  const LU={ hy:180, sh:[[40,40],[-40,40]], rs:31 };
  const LUR=inRoom('lucy', 5000, -40000, { title:()=>'Lucy the Elephant', line:()=>NOW() ? 'Up the stair in her hind leg' : 'Up the stair in her hind leg: tours ten cents', fog:[0xf0d8d0,260,1600], bg:0xf0d8d0, cam:0.56 });
  LUR.make=function(R){
    const now=NOW(), G=R.grp, hy=LU.hy, rs0=LU.rs, nT=33, rise=hy/nT, dA=(5*Math.PI-1.2)/nT;
    // open spaces: the two legs, the hall (three boxes stepping in under the vault), the hatch up to the howdah
    for(const [sx,sz] of LU.sh) rv(R, iring(sx,sz,0,rs0,0,7,-2,hy+1));
    rv(R, ibox(0,125,70,125,hy,hy+52)); rv(R, ibox(0,125,55,125,hy,hy+92)); rv(R, ibox(0,125,35,125,hy,hy+110)); rv(R, ibox(0,125,15,125,hy,hy+120)); rv(R, ibox(0,225,16,25,hy+100,hy+175));
    // the legs: a floor, a newel post, a spiral of treads, a landing at the top that opens into the hall
    const tr=[], railS=[], leg=[];
    LU.sh.forEach(([sx,sz],li)=>{ const sd=li?-1:1, aS=Math.PI+0.45*sd;
      rs(R, iring(sx,sz,0,rs0+4,0,7,-10,0)); rs(R, iring(sx,sz,0,7,0,7,0,hy+30));
      leg.push({g:new T.CylinderGeometry(7,7,hy+30,12), m:bwM(sx,(hy+30)/2,sz,1), c:0x6a4022});
      let a=aS; for(let s=1;s<=nT;s++){ const y=s*rise, a1=a+sd*dA, lo=Math.min(a,a1);
        { rs(R, iring(sx,sz,9,rs0+3,lo-0.02,dA+0.04,y-3,y)); const am=(a+a1)/2; tr.push({x:sx+Math.sin(am)*20, y:y-3, z:sz+Math.cos(am)*20, s:20*dA*1.1, sy:3, sz:23, ry:am, c:0x8a5a30});
          const p0=[sx+Math.sin(a)*9.5, y+20, sz+Math.cos(a)*9.5], p1=[sx+Math.sin(a1)*9.5, y+20+rise, sz+Math.cos(a1)*9.5]; railS.push(bwStick(p0,p1,1.4,0x4a2a14)); if(s%2) railS.push(bwStick([p0[0],y,p0[2]],p0,0.9,0x4a2a14)); }
        a=a1; }
      // the top: wherever the spiral comes out, a landing toward the hall (+z) and the hall's floor round the stairwell
      R['top'+li]=a; });
    // the hall's floor, with the two stairwells cut out (and the corners round them filled), and the rails round them
    rs(R, ibox(0,161,70,89,hy-8,hy)); rs(R, ibox(0,36,8,36,hy-8,hy)); rs(R, ibox(0,4,70,4,hy-8,hy));
    for(const [sx,sz] of LU.sh){ rs(R, iring(sx,sz,rs0,44,0,7,hy-8,hy)); rs(R, iring(sx,sz,0,rs0+1,-0.75,1.5,hy-6,hy)); rs(R, iring(sx,sz,rs0,rs0+2.5,0.8,4.7,hy,hy+16,{k:'rail'})); }
    // the stair up to the howdah, straight up the middle toward her head
    const hs=[]; for(let k=1;k<=20;k++){ const y=hy+6*k, z=128+5*k; rs(R, ibox(0,z-2.5,12,2.6,y-3,y)); hs.push({x:0, y:y-3, z:z-2.5, s:24, sy:3, sz:5.6, c:0x8a5a30}); }
    rs(R, ibox(0,237,16,11,hy+117,hy+120)); hs.push({x:0, y:hy+117, z:237, s:32, sy:3, sz:22, c:0x8a5a30});
    batch(bwGeo('box'), tr.concat(hs), {key:'in-ltread', parent:G, noChunk:true}); batch(bwGeo('boxc'), railS, {key:'in-lrail', parent:G, noChunk:true});
    const RL=[]; for(const sd of [-1,1]) RL.push({g:new T.BoxGeometry(1.6,2,104), m:bwM(sd*13,hy+84,180,1,1,1,-Math.atan2(6,5)*0.98,0,0), c:0x4a2a14});
    LU.sh.forEach(([sx,sz])=>{ for(let k=0;k<14;k++){ const q=0.8+k*4.7/13; RL.push({g:new T.CylinderGeometry(0.9,0.9,16,5), m:bwM(sx+Math.sin(q)*(rs0+1.2),hy+8,sz+Math.cos(q)*(rs0+1.2),1), c:0x4a2a14}); }
      RL.push({g:new T.TorusGeometry(rs0+1.2,1.3,4,24,4.7), m:bwM(sx,hy+16,sz,1,1,1,Math.PI/2,0,Math.PI/2-0.8), c:0x4a2a14}); });
    G.add(things(leg.concat(RL),'lwood'));
    // her insides: the legs are tin on ribs (painted grey); the hall's floor of boards, the wainscot beaded, the walls and the vault pink
    G.add(shell(LU.sh.map(([sx,sz])=>({g:new T.CylinderGeometry(rs0,rs0,hy,24,1,true), m:bwM(sx,hy/2,sz,1), c:0x9a96a4})), 'tin', '{ diffuseColor.rgb*=1.0-0.14*bwLine(fract(vSW.y/16.0)-0.5,0.06); }'));
    { const fs=new T.Shape(); fs.moveTo(-70,0); fs.lineTo(70,0); fs.lineTo(70,-250); fs.lineTo(-70,-250); fs.lineTo(-70,0); for(const [sx,sz] of LU.sh){ const h=new T.Path(); h.absarc(sx,-sz,rs0,0,Math.PI*2,true); fs.holes.push(h); }
      G.add(things(LU.sh.map(([sx,sz])=>({g:sectorGeo(0,rs0+1,-0.75,1.5,hy-6,hy), m:bwM(sx,0,sz,1), c:0x8a5a30})).concat(LU.sh.map(([sx,sz])=>({g:new T.CircleGeometry(rs0,24), m:bwM(sx,0.2,sz,1,1,1,-Math.PI/2,0,0), c:0x6a6470}))),'llanding'));
      G.add(solid(bwMerge([{g:new T.ShapeGeometry(fs,20), m:bwM(0,hy,0,1,1,1,-Math.PI/2,0,0), c:0x9a6a3a}]), 0xffffff, {key:'in-planks', ink:false, frag:'{ diffuseColor.rgb*=1.0-0.2*bwLine(fract(vSW.x/9.0)-0.5,0.05)-0.12*bwLine(fract(vSW.z/60.0+0.37*floor(vSW.x/9.0))-0.5,0.01); }'})); }
    const wall=[]; for(const sd of [-1,1]) wall.push({g:new T.PlaneGeometry(250,40), m:bwM(sd*70,hy+20,125,1,1,1,0,-sd*Math.PI/2,0), c:0x7a4a26});
    G.add(solid(bwMerge(wall), 0xffffff, {key:'in-wains', ink:false, frag:'{ diffuseColor.rgb*=1.0-0.22*bwLine(fract(vSW.z/5.0)-0.5,0.08); }'}));
    const pink=[]; for(const sd of [-1,1]) pink.push({g:new T.PlaneGeometry(250,12), m:bwM(sd*70,hy+46,125,1,1,1,0,-sd*Math.PI/2,0), c:0xe9a8b0});
    pink.push({g:new T.CylinderGeometry(70,70,250,28,1,true,-Math.PI/2,Math.PI), m:bwM(0,hy+52,125,1,1,1,-Math.PI/2,0,0), c:0xe9a8b0});
    G.add(shell(pink.slice(2), 'vault', '{ diffuseColor.rgb*=1.0-0.06*bwLine(fract(vSW.z/25.0)-0.5,0.02); }'));
    G.add(solid(bwMerge(pink.slice(0,2)), 0xffffff, {key:'in-pinkw', ink:false}));
    // the two ends: her hips and her head, a wall each, round at the top under the vault
    const endS=()=>{ const s=new T.Shape(); s.moveTo(-70,0); s.lineTo(70,0); s.lineTo(70,52); s.absarc(0,52,70,0,Math.PI,false); s.lineTo(-70,0); return s; };
    const ends=[{g:new T.ShapeGeometry(endS(),16), m:bwM(0,hy,0.5,1), c:0xe9a8b0}, {g:new T.ShapeGeometry(endS(),16), m:bwM(0,hy,249.5,1,1,1,0,Math.PI,0), c:0xe9a8b0}];
    G.add(solid(bwMerge(ends), 0xffffff, {key:'in-pinke', ink:false, frag:'{ if(vSW.y<'+(hy+40).toFixed(1)+') diffuseColor.rgb=vec3(0.19,0.07,0.025)*(1.0-0.22*bwLine(fract(vSW.x/5.0)-0.5,0.08)); }'}));
    // the Gothic woodwork: ribs across the vault, a rail along the top of the wainscot, the pointed doorways of the closets
    const W2=[]; for(let z=25;z<250;z+=50) W2.push({g:new T.TorusGeometry(69,2.2,4,20,Math.PI), m:bwM(0,hy+52,z,1), c:0x5a3218});
    for(const sd of [-1,1]) W2.push({g:new T.BoxGeometry(3,3,250), m:bwM(sd*68.5,hy+40,125,1), c:0x5a3218}, {g:new T.BoxGeometry(2.4,52,2.4), m:bwM(sd*68.8,hy+26,0.5,1), c:0x5a3218}, {g:new T.BoxGeometry(2.4,52,2.4), m:bwM(sd*68.8,hy+26,249.5,1), c:0x5a3218});
    G.add(things(W2,'lgoth'));
    const arch=(key, inner)=>tex('inarch:'+key, 128, 256, (g,w,h)=>{ g.clearRect(0,0,w,h); const P=()=>{ g.beginPath(); g.moveTo(8,h); g.lineTo(8,h*0.42); g.quadraticCurveTo(10,h*0.08,w/2,4); g.quadraticCurveTo(w-10,h*0.08,w-8,h*0.42); g.lineTo(w-8,h); g.closePath(); };
      P(); g.fillStyle='#5a3218'; g.fill(); g.save(); g.translate(w*0.12,h*0.08); g.scale(0.76,0.92); P(); g.restore(); g.fillStyle=inner?'#e9d8c0':'#3a1e0e'; g.fill();
      if(inner){ g.fillStyle='#f6f4ee'; g.strokeStyle='#141016'; g.lineWidth=4; g.beginPath(); g.ellipse(w/2,h*0.8,w*0.3,h*0.07,0,0,7); g.fill(); g.stroke(); g.fillRect(w*0.2,h*0.8,w*0.6,h*0.08); g.strokeRect(w*0.2,h*0.8,w*0.6,h*0.08);
        g.fillStyle='#c89030'; for(const fx of [0.25,0.75]){ g.beginPath(); g.arc(w*fx,h*0.9,5,0,7); g.fill(); } }
      g.strokeStyle='#141016'; g.lineWidth=5; P(); g.stroke(); }, {clamp:true});
    for(const [sd,z,open] of [[1,100,0],[-1,100,0],[1,205,0],[-1,205,1]]) pic(G, 22, 40, arch(open?'tub':'shut', open), sd*69.4, hy+20, z, -sd*Math.PI/2);
    R.tubAt=rp(R,-62,hy,205);
    // the windows (a dozen down each side, between the ribs), and her two round eyes looking out to sea
    const vt=viewTex('lucy',{arch:true, hz:0.55});
    for(const sd of [-1,1]) for(let k=0;k<12;k++){ const z=12+k*20.6; if(Math.abs(z-100)<14 || Math.abs(z-205)<14) continue; pic(G, 9, 15, vt, sd*69.6, hy+47, z, -sd*Math.PI/2, true); }
    const eye=tex('ineye',128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'#8fc8e0'); s.addColorStop(0.6,'#f3e8cc'); s.addColorStop(0.62,'#3d8a9a'); s.addColorStop(1,'#1d5f63');
      g.fillStyle=s; g.beginPath(); g.arc(w/2,h/2,w*0.44,0,7); g.fill(); g.strokeStyle='#5a3218'; g.lineWidth=12; g.stroke(); g.strokeStyle='#141016'; g.lineWidth=4; g.beginPath(); g.arc(w/2,h/2,w*0.48,0,7); g.stroke(); }, {clamp:true});
    for(const sd of [-1,1]) pic(G, 16, 16, eye, sd*30, hy+70, 249, Math.PI, true);
    // the doors at the foot of each leg
    const dtx=doorTex('lucy','#9a96a4'); LU.sh.forEach(([sx,sz])=>pic(G, 18, 34, dtx, sx, 17, sz-rs0+0.8, 0, true));
    // the tour: 1927, a man with a ticket box and a sign; today, a case of old pictures, a guide and two visitors
    const F=[], figs=[];
    if(now){ F.push({g:new T.BoxGeometry(40,30,16), m:bwM(46,hy+15,150,1), c:0x5a3218}, {g:new T.BoxGeometry(38,10,14), m:bwM(46,hy+35,150,1), c:0xc8e0e0});
      rs(R, ibox(46,150,20,8,hy,hy+40));
      figs.push(folkAt(folk(41,true), -30, hy, 120, 2.2), folkAt(folk(42,true,{woman:true}), -22, hy, 140, 2.6)); }
    else { F.push({g:new T.BoxGeometry(26,24,14), m:bwM(46,hy+12,96,1), c:0x6a4a30}, {g:new T.BoxGeometry(8,5,6), m:bwM(46,hy+26.5,96,1), c:0x2c3a6b});
      rs(R, ibox(46,96,13,7,hy,hy+24));
      const sg=new T.Mesh(new T.PlaneGeometry(22,11), mat({key:'tsign', map:signTex('lucytour','TOURS 10¢',{w:400,h:200,bg:'#f3e3c0',fg:'#a3301f'}), cel:false})); sg.position.set(46,hy+20,103.1); G.add(sg); }
    if(F.length) G.add(things(F,'lfurn')); if(figs.length) G.add(inBake(figs,'lfolk'));
    const gd=now ? makeGuide() : makeFolk({ top:0xf6eee0, bot:0x3a3440, shoe:0x141016, skin:0xe8b890,
      body:[ pt(BOX(7.2,10.6,0.7), bwM(0,25.2,2.75,1), 0xa3301f), pt(BOX(7.4,10.6,0.7), bwM(0,25.2,-2.75,1), 0xa3301f), pt(BOX(1.4,4.4,0.7), bwM(0,28.2,3,1), 0x2c3a6b) ],
      head:[ pt(CYL(3.6,3.8,2.6,12), bwM(0,7.4,0,1), 0xe8c878), pt(CYL(6,6,0.5,16), bwM(0,6.2,0,1), 0xe8c878), pt(CYL(3.85,3.85,0.8,12), bwM(0,7,0,1), 0xa3301f), pt(BOX(3.6,0.8,0.6), bwM(0,2.2,3.7,1), 0x4a3020) ] });
    const gx=34, gz=110; gd.root.position.set(gx,hy,gz); gd.root.rotation.y=-1.9; G.add(gd.root);   // (out in the hall, clear of the case and the howdah stair)
    R.npcs=[{ id:'guide', fig:gd, x:gx+R.ox, y:hy, z:gz+R.oz, hd:-1.9, r:85, lines:()=>{ const S=fold(), carved=S.deeds && S.deeds.carve && S.deeds.carve.length;
      if(now) return [['npc','Welcome inside Lucy! She’s a National Historic Landmark, you know.'],['npc','In 1970 they moved her down the beach. On rollers!'],['npc','Her first howdah blew off in a storm in 1928. The one up top is a copy.']]
        .concat(carved ? [['npc','And see this, by the stairs? Nobody knows who scratched it. “T and V, 1927.” With little bird feet.'],['tony','Nobody knows, huh.'],['vinny','Heh. Nobody.']] : [['npc','In 1902 a whole family lived in here. There’s a bathtub in her shoulder!']]);
      if(Y29()) return [['npc','Tour of the elephant! Ten cents! ...Five for you. It’s been a slow week.'],['npc','Built in 1881, she was. Cost thirty-eight thousand dollars!'],
        ['npc','A storm took her howdah clean off. What’s up there now is a patch job.'],['npc','And now the stock market. Nobody’s got a dime for an elephant.']]
        .concat(carved ? [['tony','Vin. By the stairs. “T and V, 1927.”'],['vinny','Still there. Two years. We’re history, Tony.']] : []);
      return [['npc','Tour of the elephant! Ten cents, ten cents!'],['npc','Built in 1881, she was. Cost thirty-eight thousand dollars!'],['npc','Up the stairs at the front, there’s the howdah. Finest view in Margate.'],['npc','The pavilion out back? A saloon, till Prohibition. Rooms to let now.'],
        ['vinny','A saloon. Closed. Tragic.']].concat(carved ? [] : [['tony','Vin. Soft wood, by the stairs there. Nobody’s lookin’.'],['vinny','You thinkin’ what I’m thinkin’? Land on it and give me a minute.']]); } }];
    // the initials: a soft spot in the wainscot by the howdah stair
    R.carveAt=rp(R,-60,hy,150); const S=fold(), carved=S.deeds && S.deeds.carve && S.deeds.carve.length;
    R.carve=pic(G, 16, 8, tex('incarve',256,128,(g,w,h)=>{ g.clearRect(0,0,w,h); g.font='700 50px "Bodoni Moda",serif'; g.textAlign='center'; g.fillStyle='rgba(30,12,4,.85)'; g.fillText('T & V',w/2,56); g.font='700 34px "Bodoni Moda",serif'; g.fillText('1927',w/2,100);
      g.strokeStyle='rgba(30,12,4,.8)'; g.lineWidth=3; for(const fx of [0.12,0.88]){ for(const q of [-0.5,0,0.5]){ g.beginPath(); g.moveTo(w*fx,h*0.8); g.lineTo(w*fx+Math.sin(q)*16,h*0.8-Math.cos(q)*16); g.stroke(); } } }, {clamp:true}), -69.4, hy+22, 150, Math.PI/2);
    R.carve.visible=!!carved;
    R.ents=LU.sh.map(([sx,sz],li)=>({x:sx+R.ox+(li?-6:6), y:0, z:sz-rs0+16+R.oz, hd:li?1.07:-1.07}));
    R.exits=LU.sh.map(([sx,sz],li)=>({x:sx+R.ox, y:0, z:sz-rs0+3+R.oz, r:8, h:30, dir:Math.PI, to:()=>{ const d=R.doors[li]; return [d.x+Math.sin(d.hd)*32, d.z+Math.cos(d.hd)*32, d.hd]; }}))
      .concat([{x:R.ox, y:hy+120, z:239+R.oz, r:18, h:30, top:true, to:()=>R.howdah}]);
    R.hallAt=rp(R,0,hy+20,125);
  };
  LUR.inLeg=(R,r)=>r.y-HOVER_H<LU.hy-4 && LU.sh.some(([sx,sz])=>Math.hypot(r.x-R.ox-sx, r.z-R.oz-sz)<LU.rs+3);
  // in a leg the lens looks down the well from a step or two behind him round the stair (where it can't swing into the wall)
  LUR.camP=(R,B)=>LUR.inLeg(R,B.r) ? 1.3 : null;
  LUR.camYaw=(R,B)=>{ const r=B.r; if(!LUR.inLeg(R,r)) return null; for(let li=0;li<2;li++){ const cx=R.ox+LU.sh[li][0], cz=R.oz+LU.sh[li][1]; if(Math.hypot(r.x-cx, r.z-cz)<LU.rs+3){
      const a=Math.atan2(r.x-cx, r.z-cz)-(li?-1:1)*0.7, px=cx+Math.sin(a)*19, pz=cz+Math.cos(a)*19; return Math.atan2(px-r.x, pz-r.z); } } return null; };   // (toward the middle of the treads a step or two back)
  LUR.tick=function(R,dt){ const B=me(), r=B.r;
    // the bathtub, spotted
    if(R.tubAt && !R.met.tub && B.mode==='ground' && Math.hypot(r.x-R.tubAt[0], r.z-R.tubAt[2])<34 && Math.abs(r.y-HOVER_H-R.tubAt[1])<8){ R.met.tub=1; hint('A little bathtub in a closet in her shoulder. In 1902 a family lived in here!'); }
    // 1927: stand at the soft spot a moment and the initials go in
    if(W.era==='1927' && R.carveAt && !R.carve.visible){   // (1927 only: what they do then is what is told of)
      const c=R.carveAt, on=B.mode==='ground' && Math.hypot(r.x-c[0], r.z-c[2])<18 && Math.abs(r.y-HOVER_H-c[1])<8;
      R.carveT=on ? (R.carveT||0)+dt : 0;
      if(on && !R.met.carveH){ R.met.carveH=1; hint('Soft wood. Stand still a moment...'); }
      if(R.carveT>1.8){ R.carve.visible=true; burst(c[0]-8, c[1]+22, c[2], 0xc89060, 12, 30, 0.5, 3); timeDeed('carve', B, c[0], c[1], c[2]); toast('T & V 1927','Scratched into the woodwork inside Lucy, with a beak and two sets of feet.'); if(W.au) sfxChime();
        setTimeout(()=>{ if(W.on && IN.room===R) say(mate()||B, B.gull?'Beautiful work, Tony.':'Art, Vin. Real art.', 2.4); }, 1400); } } };
  LUR.doorsMake=function(R){ const P=W.lucyP; R.doors=[]; if(!P || !P.lucy) return;
    const Bg=P.lucy.B, prof=[[8.3,1.3],[7.3,3.6],[6.3,8],[6.0,10.5]], v=new T.Vector3(), v2=new T.Vector3(), L=[];
    W.root.updateMatrixWorld(true);
    [[10,-17],[-10,-17]].forEach(([lx,lz],li)=>{ const n=Math.hypot(lx,lz), ux=lx/n, uz=lz/n, ph=Math.atan2(ux,uz);
      L.push({g:new T.LatheGeometry(prof.map(([r,y])=>new T.Vector2(r*1.03+0.15,y)), 3, ph-0.32, 0.64), m:bwM(lx,0,lz,1), c:0x3a2a20});
      L.push({g:new T.LatheGeometry([[8.75,1.1],[8.75,1.5]].map(([r,y])=>new T.Vector2(r,y)), 4, ph-0.4, 0.8), m:bwM(lx,0,lz,1), c:0xc89030});
      Bg.localToWorld(v.set(lx+ux*7.6, 1, lz+uz*7.6)); Bg.localToWorld(v2.set(lx+ux*9.6, 1, lz+uz*9.6));
      const hd=Math.atan2(v2.x-v.x, v2.z-v.z), y=sandY(v.x, v.z);
      R.doors.push({x:v.x+Math.sin(hd)*8, z:v.z+Math.cos(hd)*8, y, hd, r:24, h:60, ent:li, hint:()=>NOW() ? 'Lucy’s door is open. Walk in at the foot of her leg.' : 'Tours of the elephant, ten cents! Walk in at the door in her leg.'}); });
    const m=solid(bwMerge(L), 0xffffff, {key:'in-lucydoor', side:T.DoubleSide, inkW:1}); Bg.add(m);
    Bg.localToWorld(v.set(0, 64, -1)); R.howdah=[v.x+18, v.z-30, 3.0];
    R.mx=W.lucy[0]; R.mz=W.lucy[2]; };

  // ===== THE SULTANA: a lobby of lotus columns, a desk, a tiled fireplace; through the arch the rotunda under a flattened dome
  //       ringed with little round windows of coloured glass. Today the lobby is a casino floor and the rotunda a bar. =====
  // (the hotel is the game's own; its rooms follow what is known of the Marlborough-Blenheim's: a low lobby full of columns,
  //  a sea-foam ceiling with a centrepiece of tiny electric bulbs, glazed-tile fireplaces, a round ballroom under a flattened
  //  dome ringed with small round stained-glass windows)
  const SU={ x:300 };
  const SUR=inRoom('sultana', -6000, -40000, { title:()=>TODAY() ? 'The Backbeat' : NOW() ? 'Sultana Palace Casino' : 'Hotel Sultana', line:()=>TODAY() ? 'The old palace lobby: slot machines, and a stage' : NOW() ? 'The old lobby, all slot machines now' : 'The lobby, and dancing in the rotunda', fog:[0xf0e0c0,400,2600], bg:0xf0e0c0, cam:0.7, vk:0.55 });
  SUR.make=function(R){
    const now=NOW(), G=R.grp, CZ=520, RR=190;
    if(now){ R.fog=[0x2a2034,500,3000]; R.bg=0x2a2034; } else { R.fog=[0xf0e0c0,400,2600]; R.bg=0xf0e0c0; }
    // open spaces: the lobby, the arch, the rotunda and its dome in three steps
    rv(R, ibox(0,150,240,150,-2,130)); rv(R, ibox(0,310,56,24,-2,98)); rv(R, iring(0,CZ,0,RR,0,7,-2,200)); rv(R, iring(0,CZ,0,160,0,7,199,232)); rv(R, iring(0,CZ,0,118,0,7,231,256)); rv(R, iring(0,CZ,0,66,0,7,255,268));
    rs(R, ibox(0,150,244,154,-10,0)); rs(R, iring(0,CZ,0,RR+4,0,7,-10,0)); rs(R, ibox(0,310,74,24,-10,0));
    // the columns and the beams across
    const COL=[]; for(const cx of [-120,120]) for(const cz of [60,120,180,240]){ COL.push([cx,cz]); rs(R, ibox(cx,cz,11,11,0,130)); }
    for(const bz of [60,120,180,240]) rs(R, ibox(0,bz,240,4,118,130));
    // the walls and the floor and the ceiling
    const back=new T.Shape(); back.moveTo(-240,0); back.lineTo(240,0); back.lineTo(240,130); back.lineTo(-240,130); back.lineTo(-240,0);
    { const h=new T.Path(); h.moveTo(-64,0); h.lineTo(-64,40); h.absarc(0,40,64,Math.PI,0,true); h.lineTo(64,0); h.lineTo(-64,0); back.holes.push(h); }
    const WC=now?0x3a2a4a:0xf0e4c8, lob=[{g:new T.PlaneGeometry(480,300), m:bwM(0,0,150,1,1,1,-Math.PI/2,0,0), c:WC}, {g:new T.PlaneGeometry(480,300), m:bwM(0,130,150,1,1,1,Math.PI/2,0,0), c:WC},
      {g:new T.PlaneGeometry(300,130), m:bwM(-240,65,150,1,1,1,0,Math.PI/2,0), c:WC}, {g:new T.PlaneGeometry(300,130), m:bwM(240,65,150,1,1,1,0,-Math.PI/2,0), c:WC}, {g:new T.PlaneGeometry(480,130), m:bwM(0,65,0,1), c:WC},
      {g:new T.ShapeGeometry(back,16), m:bwM(0,0,300,1,1,1,0,Math.PI,0), c:WC},
      {g:new T.PlaneGeometry(44,104), m:bwM(-64,52,310,1,1,1,0,Math.PI/2,0), c:WC}, {g:new T.PlaneGeometry(44,104), m:bwM(64,52,310,1,1,1,0,-Math.PI/2,0), c:WC}, {g:new T.PlaneGeometry(128,44), m:bwM(0,104,310,1,1,1,Math.PI/2,0,0), c:WC}, {g:new T.PlaneGeometry(128,44), m:bwM(0,0,310,1,1,1,-Math.PI/2,0,0), c:WC}];
    G.add(solid(bwMerge(lob), 0xffffff, {key:now?'in-casw':'in-lobw', ink:false, frag:now ? '{ if(vSW.y<1.0) diffuseColor.rgb=mix(vec3(0.22,0.08,0.3), vec3(0.85,0.62,0.18), step(0.8,fract(vSW.x/24.0+0.5*step(0.5,fract(vSW.z/24.0))))*step(0.8,fract(vSW.z/24.0+0.25))); else if(vSW.y>129.0) diffuseColor.rgb=vec3(0.07,0.05,0.1); }'
      : '{ if(vSW.y<1.0) diffuseColor.rgb=mix(vec3(0.78,0.7,0.58), vec3(0.32,0.5,0.46), step(0.5,fract(vSW.x/30.0))*step(0.5,fract(vSW.z/30.0))+step(0.5,fract(vSW.x/30.0+0.5))*step(0.5,fract(vSW.z/30.0+0.5))); else if(vSW.y>129.0){ diffuseColor.rgb=vec3(0.62,0.84,0.76)*(1.0-0.12*bwLine(fract(vSW.x/40.0)-0.5,0.04)-0.12*bwLine(fract(vSW.z/40.0)-0.5,0.04)); } else if(vSW.y<34.0) diffuseColor.rgb=vec3(0.36,0.22,0.12); }'}));
    const ga=Math.asin(64/RR), rot=[{g:new T.CylinderGeometry(RR,RR,200,48,1,true,Math.PI+ga,6.2832-2*ga), m:bwM(0,100,CZ,1), c:now?0x3a2a4a:0xf3e8d0}, {g:new T.CylinderGeometry(RR,RR,96,6,1,true,Math.PI-ga,2*ga), m:bwM(0,152,CZ,1), c:now?0x3a2a4a:0xf3e8d0},
      {g:new T.RingGeometry(160,RR,48,1), m:bwM(0,200,CZ,1,1,1,-Math.PI/2,0,0), c:0xe8dcc0}, {g:new T.CylinderGeometry(160,160,32,48,1,true), m:bwM(0,216,CZ,1), c:0xe8dcc0},
      {g:new T.SphereGeometry(160,40,8,0,Math.PI*2,0,Math.PI/2), m:bwM(0,232,CZ,1,0.23,1), c:now?0xd8c8a0:0xb8dcc4}];
    G.add(shell(rot, now?'rotn':'rot'));
    G.add(solid(bwMerge([{g:new T.CircleGeometry(RR,48), m:bwM(0,0,CZ,1,1,1,-Math.PI/2,0,0), c:now?0x4a2a6a:0x9a6a3a}]), 0xffffff, {key:'in-parq', ink:false, frag:'{ diffuseColor.rgb*=1.0-0.25*step(0.5,fract(vSW.x/16.0+step(0.5,fract(vSW.z/16.0))*0.5)); }'}));
    // the ring of little round windows of coloured glass at the foot of the dome
    const sg=tex('instain',128,128,(g,w,h)=>{ g.clearRect(0,0,w,h); const C=['#c8203a','#2a4ac8','#e6a83a','#2fa060','#8a3ad8','#e8603c']; for(let k=0;k<6;k++){ g.fillStyle=C[k]; g.beginPath(); g.moveTo(w/2,h/2); g.arc(w/2,h/2,w*0.44,k*Math.PI/3,(k+1)*Math.PI/3); g.fill(); }
      g.fillStyle='#f6eee0'; g.beginPath(); g.arc(w/2,h/2,w*0.12,0,7); g.fill(); g.strokeStyle='#141016'; g.lineWidth=6; g.beginPath(); g.arc(w/2,h/2,w*0.46,0,7); g.stroke(); g.lineWidth=3; for(let k=0;k<6;k++){ g.beginPath(); g.moveTo(w/2,h/2); g.lineTo(w/2+Math.cos(k*Math.PI/3)*w*0.44,h/2+Math.sin(k*Math.PI/3)*h*0.44); g.stroke(); } }, {clamp:true});
    for(let k=0;k<24;k++){ const q=k*Math.PI/12; pic(G, 18, 18, sg, Math.sin(q)*159, 216, CZ+Math.cos(q)*159, q+Math.PI); }
    // the columns: lotus columns, flaring at the head (gold and mirror today)
    const CL=[]; for(const [cx,cz] of COL){ CL.push({g:new T.CylinderGeometry(9,11,104,14), m:bwM(cx,52,cz,1), c:now?0xd8b060:0xf0e4c8}, {g:new T.CylinderGeometry(17,9,14,14), m:bwM(cx,111,cz,1), c:now?0xf0d080:0x2f8a7a}, {g:new T.BoxGeometry(30,4,30), m:bwM(cx,120,cz,1), c:now?0xd8b060:0xe6a83a}); }
    for(const bz of [60,120,180,240]) CL.push({g:new T.BoxGeometry(480,10,8), m:bwM(0,125,bz,1), c:now?0x2a2034:0xe8dcc0});
    // the arch through to the rotunda
    CL.push({g:new T.TorusGeometry(70,6,6,20,Math.PI), m:bwM(0,40,288,1,1.0,1), c:now?0xd8b060:0x2f8a7a}, {g:new T.BoxGeometry(12,40,12), m:bwM(-70,20,288,1), c:now?0xd8b060:0x2f8a7a}, {g:new T.BoxGeometry(12,40,12), m:bwM(70,20,288,1), c:now?0xd8b060:0x2f8a7a});
    // the chandelier in the rotunda: a cascade of crystal under a gold ring
    rs(R, iring(0,CZ,0,26,0,7,150,190,{k:'lamp'}));
    CL.push({g:new T.CylinderGeometry(0.8,0.8,70,5), m:bwM(0,232,CZ,1), c:0xc89030}, {g:new T.TorusGeometry(26,2.4,6,20), m:bwM(0,188,CZ,1,1,1,Math.PI/2,0,0), c:0xc89030}, {g:new T.ConeGeometry(26,40,16,1,true), m:bwM(0,168,CZ,1,1,1,Math.PI,0,0), c:0xf6f4ee});
    G.add(things(CL,'sucol'));
    R.chand=glow(G, 0, 172, CZ, 90, 0.5);
    const door=doorTex('su', now?'#2a2034':'#f0e4c8'); pic(G, 36, 66, door, 0, 33, 0.8, 0, true);
    const F=[], figs=[];
    if(!now){
      // the desk, the pigeonholes, the bell; the fireplace of glazed tile; armchairs; palms in pots; the bellhop's cart
      F.push({g:new T.BoxGeometry(80,26,24), m:bwM(-190,13,200,1,1,1,0,Math.PI/2,0), c:0x6a4022}, {g:new T.BoxGeometry(84,3,28), m:bwM(-190,27.5,200,1,1,1,0,Math.PI/2,0), c:0x2f8a7a}, {g:new T.CylinderGeometry(2,3,2,10), m:bwM(-184,30,220,1), c:0xe6a83a});
      rs(R, ibox(-190,200,14,42,0,29)); pic(G, 90, 50, tex('inpigeon',256,128,(g,w,h)=>{ g.fillStyle='#5a3218'; g.fillRect(0,0,w,h); g.fillStyle='#2a1408'; for(let y=0;y<4;y++) for(let x=0;x<10;x++) g.fillRect(6+x*25,6+y*30,19,24); g.fillStyle='#f6eee0'; for(let k=0;k<14;k++){ const x=(k*37)%10, y=(k*3)%4; g.fillRect(9+x*25,14+y*30,12,8); } }, {clamp:true}), -239, 80, 200, Math.PI/2);
      F.push({g:new T.BoxGeometry(20,80,70), m:bwM(230,40,150,1), c:0x2f8a7a}, {g:new T.BoxGeometry(26,5,80), m:bwM(228,82,150,1), c:0xe6a83a}, {g:new T.BoxGeometry(4,34,34), m:bwM(219.5,20,150,1), c:0x1a1018});
      rs(R, ibox(230,150,12,40,0,85)); R.fire=glow(G, 222, 16, 150, 34, 0.8);
      for(const [ax,az,ar] of [[180,115,-2.1],[180,185,-1.1],[-40,40,0.5],[40,40,-0.5]]){ F.push({g:new T.BoxGeometry(24,14,22), m:bwM(ax,7,az,1,1,1,0,ar,0), c:0xa3301f}, {g:new T.BoxGeometry(24,22,5), m:bwM(ax-Math.sin(ar)*9,18,az-Math.cos(ar)*9,1,1,1,0,ar,0), c:0xa3301f}); rs(R, ibox(ax,az,12,12,0,16)); }
      for(const [px,pz] of [[-200,30],[200,30],[-90,275],[90,275]]){ F.push({g:new T.CylinderGeometry(10,8,20,12), m:bwM(px,10,pz,1), c:0xc8704a}); for(let k=0;k<7;k++){ const q=k*0.9; F.push({g:new T.ConeGeometry(4,34,4), m:bwM(px+Math.sin(q)*10,36,pz+Math.cos(q)*10,1,1,1,Math.cos(q)*0.9,0,-Math.sin(q)*0.9), c:0x2f7a4a}); } rs(R, ibox(px,pz,10,10,0,20)); }
      F.push({g:new T.BoxGeometry(30,4,18), m:bwM(70,10,46,1), c:0xc89030}, {g:new T.BoxGeometry(22,16,14), m:bwM(70,20,46,1), c:0x8a5a3a}, {g:new T.BoxGeometry(14,10,12), m:bwM(70,33,46,1), c:0x2c3a6b});
      rs(R, ibox(70,46,15,9,0,38));
      // the bandstand, the orchestra, the dancers
      rs(R, iring(0,CZ,120,RR+4,-0.75,1.5,0,14)); F.push({g:sectorGeo(120,RR,-0.75,1.5,0,14,12), m:bwM(0,0,CZ,1), c:0x6a4022});
      figs.push(folkAt(makeFolk({ top:0x141016, bot:0x141016, shoe:0x141016, body:[ pt(BOX(3,6,0.6), bwM(0,28.4,2.5,1), 0xf6eee0), pt(BOX(1.8,1,0.7), bwM(0,31,2.8,1), 0x141016) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x1c1410) ] }), -50, 14, CZ+150, Math.PI, 'sit', 18));
      F.push({g:new T.BoxGeometry(40,30,18), m:bwM(-50,29,CZ+136,1), c:0x141016}, {g:new T.BoxGeometry(40,2,6), m:bwM(-50,38,CZ+129,1), c:0xf6eee0});
      for(const [mx,mz,k] of [[0,CZ+160,1],[50,CZ+150,2],[90,CZ+130,3]]){ const f=makeFolk({ top:0x141016, bot:0x141016, shoe:0x141016, body:[ pt(BOX(3,6,0.6), bwM(0,28.4,2.5,1), 0xf6eee0) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), [0x1c1410,0x4a3020,0x9a6a3a][k-1]) ],
          arm:s=>s<0 ? [ k===1 ? pt(CYL(1.6,3.6,16,8), bwM(0,-14,4,1,1,1,0.5,0,0), 0xe6a83a) : k===2 ? pt(BOX(3,2,12), bwM(0,-13,5,1), 0x8a4a20) : pt(CYL(0.4,0.4,10,4), bwM(0,-13,4,1), 0x6a4a30) ] : [] });
        figs.push(folkAt(f, mx, 14, mz, Math.atan2(-mx, CZ-mz), 'play')); }
      F.push({g:new T.CylinderGeometry(8,8,12,14), m:bwM(90,20,CZ+118,1), c:0xf6eee0});
      R.dance=[]; for(let k=0;k<5;k++){ const pair=[folkAt(folk(100+k,false,{woman:false}), 0, 0, 7, Math.PI, 'dance'), folkAt(folk(200+k,false,{woman:true}), 0, 0, -7, 0, 'dance')]; const m=inBake(pair,'sudance'); m.position.set(0,0,CZ); G.add(m); R.dance.push({m, a:k*1.257, r:70+(k%2)*30}); }
      // guests in the armchairs
      figs.push(folkAt(folk(7,false,{woman:true}), 180, 2, 115, -2.1, 'sit', 14), folkAt(folk(8,false,{woman:false}), 180, 2, 185, -1.1, 'sit', 14), folkAt(folk(9,false,{woman:true}), -40, 2, 40, 0.5, 'sit', 14));
      // the bellhop: a red jacket with brass buttons, a pillbox hat
      figs.push(folkAt(makeFolk({ top:0xc8203a, bot:0x141016, shoe:0x141016, skin:0xd8a27c, body:[ pt(SPH(5,4), bwM(-1.4,28,3.1,0.4), 0xe6a83a), pt(SPH(5,4), bwM(1.4,28,3.1,0.4), 0xe6a83a), pt(SPH(5,4), bwM(-1.4,24,3.1,0.4), 0xe6a83a), pt(SPH(5,4), bwM(1.4,24,3.1,0.4), 0xe6a83a) ],
        head:[ pt(CYL(2.6,2.6,2.6,12), bwM(0.8,7.8,0.4,1,1,1,0,0,-0.2), 0xc8203a), pt(CYL(2.7,2.7,0.5,12), bwM(0.9,9.1,0.4,1,1,1,0,0,-0.2), 0xe6a83a) ] }), 92, 0, 52, -1.4));
    } else {
      // the slot machines: rows of them, back to back, their screens running; stools; the cashier's cage; two card tables
      const SL=[], ST2=[], players=[]; let n=0;
      const rowAt=(x0,x1,z,face)=>{ for(let x=x0;x<=x1;x+=20){ SL.push({x, y:0, z, s:18, sy:46, sz:15, c:[0xc8203a,0x2a4ac8,0xe6a83a,0x8a3ad8][(n++)%4]}); ST2.push({x, y:0, z:z+face*20, s:10, sy:16, sz:10, c:0xc89030}); if(hsh(x,z)<0.32) players.push([x, z+face*20, face>0?Math.PI:0]); } };
      for(const z of [90,150,210]){ rowAt(-90,90,z-9,-1); rowAt(-90,90,z+9,1); rs(R, ibox(0,z,100,17,0,46)); }
      for(const sd of [-1,1]){ rowAt(sd>0?150:-210, sd>0?210:-150, 270, -1); rs(R, ibox(sd*180,270,40,9,0,46)); }
      batch(bwGeo('box'), SL, {key:'in-slot', parent:G, noChunk:true, frag:'{ vec3 N=normalize(vSN); if(abs(N.z)>0.7 && vSW.y>24.0 && vSW.y<38.0){ float f=fract(sin(floor(vSW.x/18.0)*7.1+floor(uT*2.0+vSW.x*0.01))*91.7); diffuseColor.rgb=mix(vec3(0.3,0.9,1.0), vec3(1.0,0.85,0.3), f)*(1.2+0.3*sin(uT*9.0+vSW.x)); } }'});
      batch(bwGeo('cyl'), ST2, {key:'in-stool', parent:G, noChunk:true});
      for(let k=0;k<players.length;k++){ const [px,pz,ph]=players[k]; figs.push(folkAt(folk(300+k,true), px, 0, pz, ph, 'sit', 16)); }
      F.push({g:new T.BoxGeometry(80,40,24), m:bwM(-190,20,200,1,1,1,0,Math.PI/2,0), c:0x2a2034}, {g:new T.BoxGeometry(84,3,28), m:bwM(-190,41.5,200,1,1,1,0,Math.PI/2,0), c:0xd8b060});
      for(let k=0;k<9;k++) F.push({g:new T.CylinderGeometry(0.8,0.8,40,5), m:bwM(-180,62,166+k*8.5,1), c:0xd8b060});
      rs(R, ibox(-190,200,14,42,0,43));
      pic(G, 60, 14, signTex('cashier','CASHIER',{w:512,h:120,bg:'#141016',fg:'#f0c050',font:'Monoton'}), -238, 96, 200, Math.PI/2);
      for(const [tx,tz] of [[-180,70],[180,70]]){ F.push({g:sectorGeo(0,34,-Math.PI/2,Math.PI,0,30,12), m:bwM(tx,0,tz,1), c:0x2f8a5a}); rs(R, ibox(tx,tz+10,34,18,0,30));
        figs.push(folkAt(makeFolk({ top:0xf6f4ee, bot:0x141016, shoe:0x141016, body:[ pt(BOX(7.4,10.6,0.7), bwM(0,25.2,2.75,1), 0x141016), pt(BOX(1.8,1,0.7), bwM(0,31,2.9,1), 0xc8203a) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x2e2018) ] }), tx, 0, tz-8, 0));
        for(const q of [-1.1,0,1.1]) figs.push(folkAt(folk(400+tx+q*10|0,true), tx+Math.sin(q)*44, 0, tz+Math.cos(q)*44, q+Math.PI, 'sit', 16)); }
      // the dome bar: a round bar under the old windows, stools round it, a piano on the old bandstand
      rs(R, iring(0,CZ,48,68,0,7,0,40)); F.push({g:sectorGeo(48,68,0,6.2832,0,40,28), m:bwM(0,0,CZ,1), c:0x5a3218}, {g:sectorGeo(46,70,0,6.2832,40,43,28), m:bwM(0,0,CZ,1), c:0xd8b060});
      for(let k=0;k<12;k++){ const q=k*Math.PI/6; F.push({g:new T.CylinderGeometry(5,5,22,8), m:bwM(Math.sin(q)*82,11,CZ+Math.cos(q)*82,1), c:0xd8b060}); if(k%3===1) figs.push(folkAt(folk(500+k,true), Math.sin(q)*84, 0, CZ+Math.cos(q)*84, q+Math.PI, 'sit', 22)); }
      F.push({g:new T.BoxGeometry(40,30,18), m:bwM(-50,29,CZ+136,1), c:0x141016}); rs(R, iring(0,CZ,120,RR+4,-0.75,1.5,0,14)); F.push({g:sectorGeo(120,RR,-0.75,1.5,0,14,12), m:bwM(0,0,CZ,1), c:0x2a2034});
      figs.push(folkAt(folk(600,true,{top:0x141016}), -50, 14, CZ+150, Math.PI, 'sit', 18));
      // the ceiling's little lights
      const LI=[]; for(let x=-220;x<=220;x+=40) for(let z=30;z<=290;z+=40) LI.push({x, y:129, z, s:6, sy:0.6, sz:6, c:0xfff0c0}); batch(bwGeo('boxc'), LI, {key:'in-clight', parent:G, noChunk:true, ink:false, cel:false});
    }
    if(F.length) G.add(things(F,'sufurn')); if(figs.length) G.add(inBake(figs,'sufolk'));
    // the lobby ceiling's centrepiece of little electric bulbs (1927): rings of them round a rosette
    if(!now){ const BU=[]; for(const [r,n2] of [[14,10],[28,20],[42,28],[56,36]]) for(let k=0;k<n2;k++){ const q=k*6.2832/n2; BU.push({x:Math.sin(q)*r, y:128, z:150+Math.cos(q)*r, s:2.2, c:0xfff0b0}); }
      batch(bwGeo('sphlo'), BU, {key:'in-bulb', parent:G, noChunk:true, ink:false, cel:false}); R.bulbs=glow(G, 0, 120, 150, 150, 0.35); }
    // who greets them: the desk clerk in 1927, the casino's host today
    const cl=now ? makeFolk({ top:0x141016, bot:0x141016, shoe:0x141016, skin:0x8a5a3e, body:[ pt(BOX(3,6,0.6), bwM(0,28.4,2.5,1), 0xf6f4ee), pt(BOX(1.4,4.4,0.7), bwM(0,28.2,2.9,1), 0xb070ff), pt(BOX(2.6,1.2,0.4), bwM(-3,28.5,2.9,1), 0xf0c050) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x141016) ] })
      : makeFolk({ top:0x2c3a6b, bot:0x3a3440, shoe:0x141016, body:[ pt(BOX(3,6,0.6), bwM(0,28.4,2.5,1), 0xf6eee0), pt(BOX(1.8,1,0.7), bwM(0,31,2.9,1), 0x141016) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x2e2018), pt(BOX(3.6,0.7,0.6), bwM(0,2.2,3.7,1), 0x2e2018) ] });
    const cx=now?40:-214, cz=now?40:200, chd=now?-0.6:Math.PI/2; cl.root.position.set(cx,0,cz); cl.root.rotation.y=chd; G.add(cl.root);
    R.npcs=[{ id:'clerk', fig:cl, x:cx+R.ox, y:0, z:cz+R.oz, hd:chd, r:now?80:110, lines:()=>now ? [
        ['npc', TODAY() ? 'Welcome to the Backbeat! Can I get you a players’ card?' : 'Welcome to the Sultana Palace! Can I get you a players’ card?'],['npc','...No pockets. Right. Birds.'],
        ...(TODAY() ? [['npc','This was the Sultana Palace, till the new owners. The domes outside came down. The one in here they kept.']] : []),
        ['npc','Up through the arch is the Dome Bar. That was the hotel’s ballroom, back in the twenties.'],['npc','Those little round windows in the dome? Original. A hundred years old.'],
        ['vinny','Tony, every one of these machines eats quarters. I got a plan.'],['tony','In 1927 this was the lobby, Vin. There was a fella at a desk, right there.'] ] : [
        ['npc','Good afternoon, and welcome to the Sultana. Have you a reservation?'],['npc','...Oh. Birds.'],
        ['me', me().gull ? 'Tell him we’re with the Pellicano party.' : 'We’re just lookin’, pal.'],
        ['npc','The rotunda is through the arch. The orchestra plays every afternoon.'],['npc','Kindly do not perch on the chandelier.'],
        ['mate','He said kindly.'] ] }];
    R.ents=[{x:R.ox, y:0, z:R.oz+44, hd:0}];
    R.exits=[{x:R.ox, y:0, z:R.oz+10, r:22, h:60, dir:Math.PI, to:()=>{ const d=R.doors[0]; return [d.x, d.z+34, 0]; }}];
    R.rotAt=rp(R,0,60,CZ); R.bandAt=rp(R,0,30,CZ+150);
  };
  SUR.tick=function(R,dt){
    if(R.dance) for(const d of R.dance){ d.a+=dt*0.35; const x=Math.sin(d.a)*d.r, z=Math.cos(d.a)*d.r; d.m.position.set(x, 0, 520+z); d.m.rotation.y=d.a*3.1; }
    if(R.fire){ const f=0.8+0.15*Math.sin(W.t*11)+0.08*Math.sin(W.t*27); R.fire.scale.set(34*f,34*f,1); }
    if(R.chand) R.chand.material.opacity=0.35+0.35*W.night;
    // today: now and then a machine pays out, somewhere on the floor
    if(NOW() && W.au && !W.mute){ R.dingT=(R.dingT||2)-dt; if(R.dingT<0){ R.dingT=1.5+Math.random()*3; const t=actx.currentTime, b=[0,4,7,12,16][Math.floor(Math.random()*3)];
      for(let i=0;i<4;i++) note(W.au.out,'triangle',hz(b+i*3+19),t+i*0.07,0.22,0.018); } } };
  SUR.band=R=>{ if(NOW()) return 0.35; const B=me(), d=Math.hypot(B.r.x-R.bandAt[0], B.r.z-R.bandAt[2]); return clamp(1.2-d/700,0.25,1); };
  LUR.band=()=>0.05; LHR.band=()=>0;
  SUR.doorsMake=function(R){ const now=NOW(), Y=MAP.TOWN_Y, x=now?SU.x:SU.x+41, F=[];
    // (the way in: the arcade over the boards, or the casino's canopy, is cleared above the ground at the doors)
    for(let z=-46; z<=-12; z+=6) for(let xx=x-12; xx<=x+12; xx+=6){ const i=Math.floor((xx-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i>=0 && j>=0 && i<HF.nx && j<HF.nz) HF.h[j*HF.nx+i]=0; }
    if(now){ F.push({g:new T.BoxGeometry(56,74,2), m:bwM(x,Y+37,-60,1), c:0xd8b060}, {g:new T.BoxGeometry(50,68,2), m:bwM(x,Y+36,-59.4,1), c:0x2a2034}); }
    else F.push({g:new T.BoxGeometry(22,62,2), m:bwM(x,Y+31,-60,1), c:0xe6a83a}, {g:new T.BoxGeometry(18,56,2), m:bwM(x,Y+28,-59.4,1), c:0x5a3020});
    W.noHF=true; add(things(F,'sudoor')); W.noHF=false;
    if(now){ const m=new T.Mesh(new T.PlaneGeometry(46,64), mat({key:'in-pic', map:doorTex('sun','#f0c050'), cel:false, fog:false, transparent:true, alphaTest:0.3})); m.position.set(x,Y+33,-58.2); add(m); }
    R.doors=[{x, z:-44, y:Y, hd:0, r:now?22:14, h:70, ent:0, hint:()=>NOW() ? 'The casino’s doors are wide open. Walk in under the canopy.' : 'The Sultana’s doors, under the arcade. Walk in.'}];
    R.mx=SU.x; R.mz=-200; };

  // ---------- the journal: a sight in each, in each year ----------
  SIGHTS_1927.push({id:'inlh', inside:1, name:'The Keeper’s Lens', at:()=>LHR.lensAt, r:120, note:'228 iron steps up to a beehive of glass from Paris. Electric since 1925; the keeper still polishes it every morning.'},
    {id:'inlucy', inside:1, name:'Inside Lucy', at:()=>LUR.hallAt, r:150, note:'A pink vaulted hall inside a tin elephant. Ten cents a tour, and a bathtub in her shoulder.'},
    {id:'insultana', inside:1, name:'The Sultana’s Rotunda', at:()=>SUR.rotAt, r:200, note:'Dancing under a flattened dome ringed with little round windows of coloured glass.'});
  SIGHTS_NOW.push({id:'ninlh', inside:1, name:'Top of the Lighthouse', at:()=>LHR.lensAt, r:120, note:'Still 228 steps. The same Paris lens, lit every night, though ships stopped steering by it in 1933.'},
    {id:'ninlucy', inside:1, name:'Inside Lucy, Today', at:()=>LUR.hallAt, r:150, note:'Restored and still pink inside. A tour costs more than a dime now.'},
    {id:'ninsultana', inside:1, name:'The Casino Floor', at:()=>SUR.rotAt, r:200, note:'The old lobby is all slot machines. Up under the dome, the coloured windows are still there.'});
  SIGHTS_89.push({id:'yinlucy', inside:1, name:'Inside Lucy, 1989', at:()=>LUR.hallAt, r:150, note:'Saved from the wreckers and pink inside again. The tours are back.'},
    {id:'yinsultana', inside:1, name:'The New Casino Floor', at:()=>SUR.rotAt, r:200, note:'Brand-new slot machines all through the old lobby, still in their plastic. The coloured windows are still up under the dome.'});

  // ---------- the doors in the town, made with the town ----------
  function buildInside(){ inReset(); for(const R of IN.rooms){ R.doors=[]; try{ R.doorsMake(R); }catch(e){ console.warn('acw door '+R.id, e); } } }
  function inReset(){
    if(IN.grp){ if(IN.grp.parent) IN.grp.parent.remove(IN.grp); try{ disposeObject(IN.grp); }catch(_){} }
    if(W.birds) for(const b of W.birds) if(b.o) b.o.visible=true;
    IN.grp=null; IN.room=null; IN.ph=null; IN.next=null; IN.exit=null; IN.vk=1; IN.tk=1; IN.talk=null; IN.keep=[]; IN.coolT=0;
    for(const R of IN.rooms){ R.grp=null; R.vols=null; R.sols=null; R.met={}; R.npcs=[]; R.dance=null; R.keeps=null; } pawnShow(false);
    const d=W.hud && W.hud.querySelector('.door'); if(d) d.classList.remove('on'); }
  function inMake(R){ R.vols=[]; R.sols=[]; R.exits=[]; R.ents=[]; R.npcs=[]; R.met={};
    R.grp=new T.Group(); R.grp.name='acw-in-'+R.id; R.grp.position.set(R.ox,0,R.oz);
    if(!IN.grp){ IN.grp=new T.Group(); IN.grp.name='acw-inside'; IN.grp.visible=false; scene.add(IN.grp); }
    IN.grp.add(R.grp); W.noHF=true; try{ R.make(R); keepMake(R); } finally { W.noHF=false; } rbb(R); }

  // ---------- going in, coming out ----------
  const INSIDE_CSS=`
  #acw .door{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#141016;opacity:0;transition:opacity .42s;pointer-events:none;}
  #acw .door.on{opacity:1;}
  #acw .door b{font:400 clamp(30px,7vw,64px)/1.1 Monoton,"Bodoni Moda",serif;color:#f0c050;text-align:center;padding:0 4vw;}
  #acw .door small{margin-top:12px;font:italic 700 clamp(14px,2.4vw,19px)/1.3 "Bodoni Moda",serif;color:#f3e3c0;text-align:center;padding:0 4vw;}
  `;
  function doorEl(){ let d=W.hud && W.hud.querySelector('.door'); if(!d && W.hud){ d=document.createElement('div'); d.className='door'; d.innerHTML='<b></b><small></small>'; W.hud.appendChild(d); } return d; }
  function inGo(R, ent){ if(IN.ph) return; IN.ph='dim'; IN.t=0; IN.next=R; IN.ent=ent||0; const d=doorEl(), B=me();
    B.landing=false; W.camFocus=null;
    if(d){ d.querySelector('b').textContent=R ? R.title() : eraTitle(W.era); d.querySelector('small').textContent=R ? R.line() : (IN.exit && IN.exit.top ? 'Out on top' : IN.exit && IN.exit.era ? 'Back up the pipe, onto the sand' : 'Back outside'); d.classList.add('on'); }
    if(W.au && !W.mute){ const t=actx.currentTime; note(W.au.out,'triangle',R?hz(7):hz(12),t,0.3,0.05); note(W.au.out,'triangle',R?hz(12):hz(7),t+0.12,0.4,0.05); } }
  function inPlace(B, x, y, z, hd){ const r=B.r; IN.y=y+HOVER_H+4; const g=inGround(IN.room, x, z), gg=g>1e4 ? y : g;
    r.x=x; r.z=z; r.head=hd; B.g=gg; B.gk='floor'; r.y=gg+HOVER_H; r.surfY=gg; B.mode='ground'; B.v=0; B.vy=0; B.landing=false; B.crawl=0; B.fall=0; B.fv=0;
    r.air=false; r._flyOwn=false; r.glide=0; r.stoop=0; r.spd=0; r.vy=0; r._bank=0; }
  function inSwap(){
    const B=me(), O=mate();
    if(IN.next){ const R=IN.next; if(!R.grp) inMake(R);
      for(const q of IN.rooms) if(q.grp) q.grp.visible=(q===R);
      IN.keep=W.birds.map(b=>b.o).concat(BUB.pool.map(b=>b.sp)); for(const o of IN.keep) IN.grp.add(o);
      W.root.visible=false; IN.grp.visible=true; IN.bg=scene.background.clone();
      IN.room=R; IN.vk=R.vk; IN.tk=R.tk; IN.talk=null; IN.who=null; IN.trail=[]; R.met={}; for(const n of R.npcs) n.done=false; R.carveT=0;
      const e=R.ents[IN.ent]||R.ents[0]; inPlace(B, e.x, e.y, e.z, e.hd);
      if(O) inPlace(O, e.x-Math.sin(e.hd)*16+Math.cos(e.hd)*12, e.y, e.z-Math.cos(e.hd)*16-Math.sin(e.hd)*12, e.hd);
      IN.coolT=W.t+1.2;
      if(!R.said){ R.said=1; const L=NOW() ? {lh:['tony','Two hundred and twenty-eight steps, Vin. Or we fly.'], lucy:['vinny',Y89() ? 'Still pink in here. Sixty years and still pink.' : 'Still pink in here. A hundred years and still pink.'], sultana:['tony','Vin... the lobby’s full of slot machines.']}
          : {lh:['vinny','Two hundred and twenty-eight steps? I got wings, pal.'], lucy:['tony','We’re inside an elephant, Vin. Inside one.'], sultana:['vinny','Swanky. Wipe your feet, Tony.']}; const q=L[R.id]; if(q) setTimeout(()=>{ if(IN.room===R){ const Bq=W.birds.find(b=>b.gull===(q[0]==='tony')); if(Bq) say(Bq, q[1], 2.8); } }, 900); }
    } else { const X=IN.exit, R=IN.room;
      for(const o of IN.keep) W.root.add(o); IN.keep=[];
      if(IN.grp) IN.grp.visible=false; W.root.visible=true; if(IN.bg) scene.background.copy(IN.bg); for(const b of W.birds) b.o.visible=true;
      IN.room=null; IN.vk=1; IN.tk=1; IN.talk=null; IN.who=null; pawnShow(false);
      const [x,z,hd]=X.to(); birdPlace(B, x, z, hd); if(O) birdPlace(O, x-Math.sin(hd)*18+Math.cos(hd)*16, z-Math.cos(hd)*18-Math.sin(hd)*16, hd);
      IN.coolT=W.t+2.5; if(R && X.top) setTimeout(()=>{ if(W.on && !IN.room) say(me(), me().gull ? 'What a view!' : 'Up top, Tony! Look at it all.', 2.4); }, 700); }
    W.cam.init=false; W.cam.dyaw=0; W.cam.dpitch=0; W.cam.lift=0; W.cam.fk=0; W.camFocus=null; }   // (and whatever the lens was watching in there, a counter or a face, it lets go of at once)
  // the companion, indoors: no formation flying in here. He keeps to the way the leader came, twenty-odd steps of it behind
  // him (so up the same stair, through the same door, and out of the lens's way); just in, he waits where he stood
  function inMate(O, L, dt){ const r=O.r, lr=L.r, T=IN.trail, last=T[T.length-1];
    if(!last || Math.hypot(lr.x-last.x, lr.y-last.y, lr.z-last.z)>3){ T.push({x:lr.x, y:lr.y, z:lr.z, g:L.g, air:L.mode==='air'}); if(T.length>60) T.shift(); }
    let d=0, tg=null; for(let i=T.length-1;i>0;i--){ d+=Math.hypot(T[i].x-T[i-1].x, T[i].y-T[i-1].y, T[i].z-T[i-1].z); if(d>=22){ tg=T[i-1]; break; } }
    const k=Math.min(1,5*dt), px=r.x, pz=r.z;
    if(tg){ r.x+=(tg.x-r.x)*k; r.z+=(tg.z-r.z)*k; if(Math.hypot(r.x-tg.x, r.z-tg.z)>90 || Math.abs(r.y-tg.y)>90){ r.x=tg.x; r.z=tg.z; r.y=tg.y; } }
    const mv=Math.hypot(r.x-px, r.z-pz)/Math.max(dt,1e-3);
    if(mv>4) r.head=wrapA(r.head+clamp(wrapA(Math.atan2(r.x-px, r.z-pz)-r.head),-1,1)*6*dt); else r.head=wrapA(r.head+clamp(wrapA(Math.atan2(lr.x-r.x, lr.z-r.z)-r.head),-1,1)*2*dt);
    if(tg && tg.air){ r.y+=(tg.y-r.y)*k; O.mode='air'; r.air=true; r._flyOwn=true; r.flyLaunch='flap'; O.v=Math.max(L.v*0.6, mv); O.vy=L.vy;
      O.flapT=(O.flapT||0)-dt; if(O.flapT<=0 && (L.vy>5 || L.flapT>0)){ flap(O,0.87); O.flapT=FLT.FLAP*1.2; } r.glide=L.r.glide; r.stoop=0; r.spd=clamp(O.v*0.72,20,175); r.vy=O.vy; }
    else { const g=tg ? tg.g : O.g;
      O.mode='ground'; O.g=g; O.gk='floor'; r.y+=((g+HOVER_H)-r.y)*Math.min(1,10*dt); r.surfY=g; r.air=false; r._flyOwn=false; r.glide=0; r.stoop=0; O.v=mv; r.spd=Math.min(mv,40); r.vy=0; } }
  // the people in a room: they look round at a bird; they speak when he comes down near them
  function inTalkTick(dt){ const K=IN.talk; if(!K) return; K.t-=dt; if(K.t>0) return;
    for(;;){ K.i++; if(K.i>=K.lines.length){ IN.talk=null; IN.who=null; return; }
      const [who, txt]=K.lines[K.i], life=clamp(1.9+txt.length*0.05, 2.6, 6);
      if(who==='npc'){ const n=K.npc; IN.who=n; sayAt(()=>[n.x, n.y+46, n.z], txt, life, 'ppl', 'in:'+n.id); }
      else { IN.who=null; const B=who==='me' ? me() : who==='mate' ? mate() : W.birds.find(b=>b.gull===(who==='tony')); if(B) say(B, txt, life); }
      K.t=life+0.3; W.selfT=Math.max(W.selfT||0, 14); return; } }
  function insideTick(dt){
    if(IN.ph==='dim'){ IN.t+=dt; if(IN.t>0.46){ try{ inSwap(); }catch(e){ console.error('acw inside', e); } IN.ph='show'; IN.t=0; const d=doorEl(); if(d) d.classList.remove('on'); } }
    else if(IN.ph==='show'){ IN.t+=dt; if(IN.t>0.5) IN.ph=null; }
    const B=me(); if(!B) return; const r=B.r;
    if(IN.room){ const R=IN.room;
      if(scene.fog){ scene.fog.color.setHex(R.fog[0]); scene.fog.near=R.fog[1]; scene.fog.far=R.fog[2]; } scene.background.setHex(R.bg);
      W.selfT=Math.max(W.selfT||0, 4); inMateLens();
      if(R.tick) R.tick(R, dt); keepTick(R, B); inTalkTick(dt);
      if(IN.talk && IN.talk.npc && B.mode!=='air'){ const n=IN.talk.npc; W.camFocus=[n.x, n.y+30, n.z]; }   // (a conversation: the lens steps back to take in both of them)
      for(const n of R.npcs){ const f=n.fig, d=Math.hypot(r.x-n.x, r.z-n.z), want=d<260 ? clamp(wrapA(Math.atan2(r.x-n.x, r.z-n.z)-n.hd),-1.1,1.1) : Math.sin(W.t*0.3)*0.3;
        f.head.rotation.y+=(want-f.head.rotation.y)*Math.min(1,3*dt); f.mouth.scale.y=IN.who===n ? 1+1.5*Math.abs(Math.sin(W.t*12)) : 1; f.arms[1].rotation.x=IN.who===n ? -0.6+Math.sin(W.t*5)*0.25 : 0;
        if(!n.done && !IN.talk && !IN.ph && B.mode==='ground' && d<n.r && Math.abs(r.y-HOVER_H-n.y)<30){ n.done=true; IN.talk={ lines:n.lines(), i:-1, t:0.3, npc:n }; } }
      if(IN.talk && IN.talk.npc && Math.hypot(r.x-IN.talk.npc.x, r.z-IN.talk.npc.z)>320){ IN.talk=null; IN.who=null; }
      if(!IN.ph && !GATE.ph && W.t>IN.coolT) for(const X of R.exits){ const dx=r.x-X.x, dz=r.z-X.z, dy=r.y-HOVER_H-X.y; if(dx*dx+dz*dz>X.r*X.r || dy<-8 || dy>(X.h||30)) continue;
        if(X.dir!=null){ const tw=Math.sin(r.head)*Math.sin(X.dir)+Math.cos(r.head)*Math.cos(X.dir); if(tw<0.2 || (B.mode==='ground' && Math.abs(B.v)<2)) continue; }
        IN.exit=X; if(X.era && X.era!==W.era) junctionGo(X.era); else inGo(null); break; }   // (in the Junction, a pipe to another year: g9c_junction)
      return; }
    // in the town: a door near, a word about it; walk (or fly low) in through it
    if(IN.ph || GATE.ph || W.cover || W.t<IN.coolT) return;
    let near=null;
    for(const R of IN.rooms) for(const d of R.doors){ const dx=r.x-d.x, dz=r.z-d.z, dist=Math.hypot(dx,dz), f=r.y-HOVER_H;
      if(dist<190 && f<d.y+260 && f>d.y-80 && (!near || dist<near.dist)) near={d, dist};
      if(dist<d.r && f>d.y-10 && f<d.y+d.h){ const tw=-(Math.sin(r.head)*Math.sin(d.hd)+Math.cos(r.head)*Math.cos(d.hd)); if(tw>0.2 && (B.mode==='air' || Math.abs(B.v)>2)) return inGo(R, d.ent); } }
    if(near && W.t-IN.hintT>11){ IN.hintT=W.t; hint(near.d.hint()); } }
