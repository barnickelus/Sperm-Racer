  // ---------- THE PEOPLE OF THE ROAD: Dottie, who feeds the birds; Ray, who held a door; and the dumpster behind the Heron ----------
  // Dottie stands by the ocean rail with a loaf and a flock of pigeons, in every one of the four years, in the same hat. In 1989
  // she tells the two of them where she gets the bread. Ray was the doorman of the Sultana Palace in 1989, in white gloves; in the
  // winter of 2027 he sleeps rough on the boards, in what is left of the coat, and talks about doors. People look past him. He
  // knows them at once, walks them down the boards to a dumpster beside the dead casino, and holds the lid. What they say is in
  // g_events_lines.js (ROAD_TALK); what is open and what is not, in g_road.js. All of it is the game's own.
  const DOTP={ x:470, z:270 }, RAYP={ x:-420, z:56 };
  // (the dumpster stands on the pavement of the avenue beside the Heron, its back to the building's flank. In 1927 the hotel's ash
  // bin stands on the same spot, and that is where they come out)
  const DUMP={ at:null, x:-1716, z:-236, hd:Math.PI/2, cam:[104,74,96], lid:0, open:0 };
  const RAY_WAY=[[-900,60],[-1600,52],[-1684,8],[-1690,-70],[-1686,-206]], RAY_WALK=58;
  const BREAD={id:'bread', food:1, w:0, name:'a heel of bread', at:['deck']};
  FIND_KINDS.push(BREAD); FIND_LOOK.bread=()=>[{g:new T.BoxGeometry(6,4.4,2.2), m:bwM(0,1.4,0,1,1,1,-1.2,0,0), c:0xf0dcb0}, {g:new T.CylinderGeometry(3.2,3.2,2.3,12,1,false,-Math.PI/2,Math.PI), m:bwM(0,2.3,-1.9,1,1,0.62,0.37,0,0), c:0xb8743a}];

  // ---- the figures ----
  function makeDot(){ const COAT=0xb0763a, HAT=0x6a3a78, HAIR=0xece6dc;   // (a mustard coat to the shins, a man's muffler, a violet hat with a whole garden on it, and a bird)
    const f=makeFolk({ top:COAT, skirt:COAT, bot:COAT, leg:0x8a6a5a, shoe:0x3a2a2a, skin:0xf0c8a8, sleeve:COAT,
      body:[ pt(CYL(5.2,7.4,14,14), bwM(0,13.2,0, 1,1,0.86), COAT), pt(SPH(12,8), bwM(0,22,0.2, 5.4,6.4,4.4), COAT), pt(new T.TorusGeometry(2.5,1.1,7,14), bwM(0,32,0.2, 1,1,1, Math.PI/2,0,0), 0x2f8a8a), pt(BOX(2.2,8,1), bwM(1.7,27.6,3.5, 1,1,1, 0.06,0,-0.1), 0x2f8a8a),
        pt(SPH(5,4), bwM(-0.6,24.6,4.6,0.6), 0x3a2a1c), pt(SPH(5,4), bwM(-0.6,20.6,4.8,0.6), 0x3a2a1c), pt(SPH(5,4), bwM(-0.6,16.4,5.2,0.6), 0x3a2a1c) ],
      arm:s=>s<0 ? [ pt(CYL(1.8,1.9,1.6,8), bwM(0,-10.6,0,1), 0xf0e4cc), pt(BOX(5.4,8.4,3.6), bwM(0,-17.6,0.4, 1,1,1, 0,0.2,0), 0xc89a62), pt(CYL(1.7,1.7,7.4,9), bwM(0.7,-13.2,0.4, 1,1,1, 0.1,0,0.35), 0xd8a35a), pt(CYL(1.6,1.6,6.4,9), bwM(-1.2,-13.4,0.8, 1,1,1, -0.1,0,-0.3), 0xb8743a) ] : [ pt(CYL(1.8,1.9,1.6,8), bwM(0,-10.6,0,1), 0xf0e4cc), pt(BOX(2.2,1.4,2.2), bwM(0,-14,0.8,1), 0xf0dcb0) ],
      head:SPECS().concat([ pt(SPH(10,7), bwM(0,3.6,-1, 4.5,3.9,4.1), HAIR), pt(SPH(7,5), bwM(-3.9,2.6,0.8, 1.7,2.2,1.9), HAIR), pt(SPH(7,5), bwM(3.9,2.6,0.8, 1.7,2.2,1.9), HAIR),
        pt(CYL(7.2,7.6,0.9,20), bwM(0,6.4,0.2, 1,1,0.94, -0.1,0,0.05), HAT), pt(CYL(4,4.6,3.6,16), bwM(0,8.3,-0.2, 1,1,1, -0.1,0,0.05), HAT), pt(CYL(4.7,4.75,1.2,16), bwM(0,7.3,-0.1, 1,1,1, -0.1,0,0.05), 0xe8b93a),
        pt(SPH(7,5), bwM(-3.2,8.9,3, 1.7,1.5,1.5), 0xe85a7a), pt(SPH(7,5), bwM(-0.6,9.3,3.7, 1.5,1.3,1.3), 0xf6eee0), pt(SPH(7,5), bwM(-4.8,8.4,1, 1.4,1.3,1.3), 0xf0a030), pt(BOX(3,0.4,1.4), bwM(-1.9,8.3,4.6, 1,1,1, 0.3,0.4,0.2), 0x4a8a4a),
        pt(SPH(8,6), bwM(2.7,10.6,1.2, 1.7,1.4,2.3), 0x7a8aa0), pt(SPH(7,5), bwM(2.7,11.9,3, 1.05), 0x7a8aa0), pt(CYL(0,0.42,1.2,6), bwM(2.7,11.8,4.3, 1,1,1, Math.PI/2,0,0), 0xe8b93a), pt(BOX(1.4,0.4,2.6), bwM(2.7,10.9,-1.6, 1,1,1, 0.35,0,0), 0x5a6a80),   // (the bird on the hat is stuffed. Probably)
        pt(SPH(5,4), bwM(-1.7,2.5,3.35, 0.95,0.7,0.35), 0xe88a88), pt(SPH(5,4), bwM(1.7,2.5,3.35, 0.95,0.7,0.35), 0xe88a88) ]) });
    f.root.scale.setScalar(0.94); return f; }
  // Ray, sixty-six: the doorman's long coat, gone from wine to brown, two of its brass buttons left; a watch cap, a grey beard,
  // a blanket for a shawl, one good shoe; and one white glove
  function makeRay(young){ const COAT=young ? 0x9a2038 : 0x6e4a42, GOLD=young ? 0xf0c040 : 0xa88a48, SK=0x8a5a3c, B=[];
    B.push(pt(CYL(4.9,6.4,15,14), bwM(0,14,0, 1,1,0.8), COAT), pt(BOX(0.7,24,0.6), bwM(0.2,19.6,4.1, 1,1,1, -0.05,0,0), young ? 0x7a1428 : 0x54362f));
    for(const [i,y] of [[0,29],[1,25.6],[2,22.2],[3,18.8]]) for(const s of [-1,1]) if(young || (s>0 ? i<2 : i===2)) B.push(pt(SPH(6,5), bwM(s*1.7,y,3.35+i*0.32, 0.55,0.55,0.4), GOLD));
    if(young){ for(const s of [-1,1]){ B.push(pt(BOX(4.2,0.8,3.4), bwM(s*4.5,31.8,0, 1,1,1, 0,0,-s*0.22), GOLD)); for(let i=0;i<4;i++) B.push(pt(CYL(0.22,0.22,1.8,5), bwM(s*(3.4+i*0.9),30.5-i*0.2,1.8,1), GOLD)); } B.push(pt(BOX(6.6,1.1,0.6), bwM(0,32,2.2,1), GOLD), pt(CYL(5.05,5.05,1.2,14), bwM(0,19.4,0, 1,1,0.8), 0x141016)); }
    else { B.push(pt(CYL(4.9,6.6,9,12), bwM(0,28.6,-0.2, 1,1,0.86), 0x5a6a7a), pt(CYL(6.62,6.7,1.1,12), bwM(0,24.6,-0.2, 1,1,0.86), 0xc8b8a0), pt(new T.TorusGeometry(2.3,1.1,7,14), bwM(0,32,0.1, 1,1,1, Math.PI/2,0,0), 0x8a9a5a),
      pt(new T.TorusGeometry(3.1,0.16,5,18), bwM(0,28.4,3.4, 1,1.25,1, -0.12,0,0), 0x3a2a1c), pt(BOX(1.1,3.4,0.7), bwM(0,24.4,4.7, 1,1,1, -0.12,0,0), 0xe8b93a), pt(SPH(6,5), bwM(0,22.4,5, 0.8), 0xe8b93a)); }   // (round his neck on a bootlace: the handle of the door)
    const f=makeFolk({ top:COAT, bot:young ? 0x2a1a24 : 0x4a4a52, leg:young ? 0x2a1a24 : 0x4a4a52, shoe:young ? 0x141016 : 0x3a2a1c, skin:SK, sleeve:COAT, body:B,
      arm:s=>[ pt(CYL(1.75,1.75,1.3,8), bwM(0,-10.4,0,1), young ? GOLD : 0x54362f) ].concat(young || s>0 ? [ pt(SPH(8,6), bwM(0,-12.6,0, 1.75,1.95,1.75), young ? 0xfaf8f2 : 0xdcd6c8) ] : []),
      head:young ? [ pt(SPH(10,7), bwM(0,4.5,-0.6, 3.9,3.7,3.8), 0x1c1418), pt(CYL(4.5,4.1,2.6,16), bwM(0,7.1,-0.1,1), COAT), pt(CYL(4.9,4.6,1.1,16), bwM(0,8.8,-0.1,1), COAT), pt(CYL(4.25,4.25,0.8,16), bwM(0,6.1,-0.1,1), GOLD), pt(BOX(5.4,0.5,2.4), bwM(0,5.7,4.1, 1,1,1, 0.22,0,0), 0x141016), pt(BOX(2.6,0.55,0.5), bwM(0,2.75,3.6,1), 0x1c1418) ]
        : [ pt(SPH(10,7), bwM(0,1.5,0.9, 3.75,2.9,3.5), 0xb8b2aa), pt(SPH(8,6), bwM(0,-0.6,2, 2.3,2.1,1.8), 0xc8c2ba), pt(BOX(3.2,0.8,0.7), bwM(0,2.75,3.7,1), 0xc8c2ba), pt(BOX(1.7,0.5,0.4), bwM(-1.5,5.5,3.5, 1,1,1, 0,0,0.14), 0xb8b2aa), pt(BOX(1.7,0.5,0.4), bwM(1.5,5.5,3.5, 1,1,1, 0,0,-0.14), 0xb8b2aa),
          pt(SPH(10,6,0,Math.PI*2,0,Math.PI/2), bwM(0,5.2,-0.2, 4.3,4,4.3), 0x2c4a6a), pt(new T.TorusGeometry(4.05,0.95,7,18), bwM(0,5.5,-0.2, 1,1,1, Math.PI/2,0,0), 0x23394f) ] });
    if(!young){ f.legs[1].add(mobSolid([ pt(BOX(3.5,2.5,6.2), bwM(0,-17.7,1,1), 0xc8a878), pt(BOX(3.6,0.7,6.3), bwM(0,-17.2,1,1), 0xe8e4dc) ])); f.root.scale.setScalar(1.03); } else f.root.scale.setScalar(1.05);
    return f; }

  // ---- the dumpster (2027), and the ash bin (1927) ----
  function buildDump(){ DUMP.at=null; const now=TODAY(); if(!now && W.era!=='1927') return null;
    DUMP.cam=now ? [104,74,96] : [104,46,3];
    const x=DUMP.x, z=now ? DUMP.z : -132, y=groundAt(x,z), G=new T.Group(); G.name='acw-dump'; G.position.set(x,y,z); G.rotation.y=DUMP.hd; add(G); DUMP.at=[x,y,z];
    const P=[], w=now ? 58 : 42, d=now ? 31 : 27, h=now ? 30 : 23, C=now ? 0x3d6a4a : 0x8a6a48, C2=now ? 0x2f5238 : 0x6a4e34, wall=(a,b,c,e,f,g,col)=>P.push(pt(BOX(a,b,c), bwM(e,f,g,1), col));
    DUMP.h=h;
    wall(w,h,1.6,0,h/2+2,d/2,C); wall(w,h+(now?7:0),1.6,0,h/2+2+(now?3.5:0),-d/2,C); wall(1.6,h+(now?3:0),d,-w/2,h/2+2+(now?1.5:0),0,C); wall(1.6,h+(now?3:0),d,w/2,h/2+2+(now?1.5:0),0,C); wall(w,1.6,d,0,2.8,0,C2);
    if(now){ for(let i=-2;i<=2;i++) wall(2,h-3,2.4,i*w/5.2,h/2+2,d/2+0.6,C2); wall(w+3,2.6,2.6,0,h+2,d/2+0.6,C2); for(const s of [-1,1]){ wall(5,6,d*0.7,s*(w/2+2.6),h*0.66,0,C2); for(const k of [-1,1]) P.push(pt(CYL(2.3,2.3,1.6,10), bwM(s*(w/2-6),1.6,k*(d/2-4), 1,1,1, 0,0,Math.PI/2), 0x2a2a30)); }
      wall(13,9,0.5,-11,h*0.6,d/2+2,0xf0ead8); wall(13.4,1.6,0.6,-11,h*0.6+2.8,d/2+2,0xc8303a); wall(9,1,0.6,-11.6,h*0.6-0.4,d/2+2.1,0x3a3a44); wall(7,1,0.6,-12.4,h*0.6-2.4,d/2+2.1,0x3a3a44);
      for(const [bx,bz,s,c] of [[-41,3,8,0x26262c],[-38,-9,6.4,0x2e2e36],[-47,-7,6,0x26262c]]){ P.push(pt(SPH(9,7), bwM(bx,s*0.78,bz, s,s*0.92,s), c), pt(CYL(0.5,1.5,3,7), bwM(bx+0.4,s*1.75,bz,1), c)); }   // (what would not go in)
      P.push(pt(BOX(15,11,12), bwM(41,5.6,-4, 1,1,1, 0,0.3,0), 0xb88a58), pt(BOX(15.2,1.2,2.4), bwM(41,9.6,-4, 1,1,1, 0,0.3,0), 0xd8c498)); }
    else { for(let i=-3;i<=3;i++) wall(0.5,h,0.5,i*w/7,h/2+2,d/2+1,C2); for(const yy of [6,h-1]) wall(w+1.6,2,0.8,0,yy,d/2+1.2,0x4a3a2a); P.push(pt(CYL(7,6,15,14), bwM(-34,7.6,2,1), 0x9aa0a8), pt(CYL(7.4,7.4,1.2,14), bwM(-34,14.6,2,1), 0x868c94), pt(BOX(13,9,10), bwM(33,4.6,0, 1,1,1, 0,-0.25,0), 0xb08a58)); }
    G.add(mobSolid(P));
    // the lid: hinged along the back
    const L=pivot(G,0,h+(now?9:2.6),-d/2), LP=now ? [ pt(BOX(w/2-0.8,1.5,d+3.4), bwM(-w/4,0,(d+3.4)/2,1), 0x2a2a32), pt(BOX(w/2-0.8,1.5,d+3.4), bwM(w/4,0,(d+3.4)/2,1), 0x2a2a32), pt(BOX(8,1.6,1.4), bwM(-w/4,0.9,d+2,1), 0x4a4a54), pt(BOX(8,1.6,1.4), bwM(w/4,0.9,d+2,1), 0x4a4a54) ]
      : [ pt(BOX(w+2.4,1.8,d+3), bwM(0,0,(d+3)/2,1), 0x7a5a3c), pt(BOX(2.2,1,d+1), bwM(-w/3,1.3,(d+3)/2,1), 0x4a3a2a), pt(BOX(2.2,1,d+1), bwM(w/3,1.3,(d+3)/2,1), 0x4a3a2a) ];
    L.add(mobSolid(LP)); DUMP.lidP=L; DUMP.lidA=now ? 0.19 : 0.02; DUMP.lidT=now && ROAD.ray ? 1 : 0; DUMP.lid=DUMP.lidT;
    // what is inside it: the same light as in the pipe, lying down; and a column of it over the top
    const sw=new T.Mesh(new T.PlaneGeometry(w-3,d-3,1,1).rotateX(-Math.PI/2).translate(0,h*0.72,0), mat({key:'dumpswirl', cel:false, fog:false, frag:`{
      vec2 q=(vSW.xz-vec2(${x.toFixed(1)},${z.toFixed(1)}))/vec2(${(d*0.62).toFixed(1)},${(w*0.62).toFixed(1)}); float r=length(q), a=atan(q.y,q.x);
      float s1=0.5+0.5*sin(a*3.0+r*9.0-uT*4.2), s2=0.5+0.5*sin(a*5.0-r*14.0+uT*6.5);
      vec3 c=mix(vec3(0.95,0.62,0.2), vec3(0.85,0.25,0.35), s1); c=mix(c, vec3(1.0,0.9,0.55), smoothstep(0.7,1.0,s2)*0.8);
      c=mix(c, vec3(1.0,0.98,0.92), 1.0-smoothstep(0.0,0.35,r));
      diffuseColor.rgb=c*1.25; }`})); G.add(sw);
    const cg=new T.CylinderGeometry(26,13,260,26,8,true).translate(0,130,0), cp=cg.attributes.position, cc=new Float32Array(cp.count*3);
    for(let i=0;i<cp.count;i++){ const q=cp.getY(i)/260, a=Math.atan2(cp.getZ(i), cp.getX(i)), k=Math.pow(1-q,1.7)*(0.55+0.45*Math.max(0,Math.sin(a*5))); cc[i*3]=lerp(1,0.9,q)*k; cc[i*3+1]=lerp(0.72,0.35,q)*k; cc[i*3+2]=lerp(0.3,0.4,q)*k; }
    cg.setAttribute('color', new T.BufferAttribute(cc,3)); const col=new T.Mesh(cg, new T.MeshBasicMaterial({color:0xffffff, vertexColors:true, transparent:true, opacity:0.3, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false})); col.position.y=h*0.72; G.add(col);
    return {G, sw, col, k:0, humT:0, puffT:0, pin:()=>[x,y+h+22,z]}; }
  function dumpTick(dt){ const D=W.road && W.road.dump; if(!D) return; const now=TODAY(), t=W.t, on=GATE.via==='dump' && GATE.ph ? 1 : now && ROAD.ray ? 1 : 0;
    if(GATE.via==='dump' && GATE.ph) DUMP.lidT=GATE.ph==='out' && GATE.t>2.3 && !now ? 0 : 1; else if(!now) DUMP.lidT=0; else if(ROAD.ray) DUMP.lidT=1;
    DUMP.lid+=(DUMP.lidT-DUMP.lid)*Math.min(1,dt*(DUMP.lidT ? 5 : 7)); DUMP.lidP.rotation.x=DUMP.lidA*(1-DUMP.lid)-1.92*DUMP.lid+(DUMP.shake>0 ? Math.sin(t*40)*0.06*DUMP.shake : 0); if(DUMP.shake>0) DUMP.shake=Math.max(0,DUMP.shake-dt*2);
    D.k+=(on-D.k)*Math.min(1,dt*2.4); const k=D.k; D.sw.visible=D.col.visible=k>0.02; D.col.material.opacity=k*(0.12+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1)); D.col.rotation.y+=dt*0.45;
    if(k<0.4 || !DUMP.at) return; const [x,y,z]=DUMP.at, r=me().r, d=Math.hypot(r.x-x,r.z-z);
    D.puffT-=dt; if(D.puffT<=0 && d<1800){ D.puffT=0.18+Math.random()*0.14; emit(x+(Math.random()-0.5)*22, y+DUMP.h, z+(Math.random()-0.5)*40, {color:[0xffc060,0xff8a5a,0xffe8a0][Math.floor(Math.random()*3)], vx:(Math.random()-0.5)*8, vy:22+Math.random()*24, vz:(Math.random()-0.5)*8, life:1.6+Math.random(), s0:3.4, s1:0.5, op:0.9}); }
    D.humT-=dt; if(D.humT<=0 && d<420 && !GATE.ph){ D.humT=2.3; sfxHum(1-d/420); }
    // over the side: on foot, up against it; or set down on it; or flown low into it
    if(!GATE.ph && !W.cover && now && ROAD.ray && W.t>(GATE.coolT||0) && !(W.road.talk && !W.road.talk.open)){ const B=me(), air=B.mode==='air', lx=r.x-x, lz=r.z-z; if(Math.abs(lx)<(air ? 24 : 36) && Math.abs(lz)<(air ? 30 : 38) && r.y-y<(air ? DUMP.h+24 : DUMP.h+20)) gateStart('dump'); } }

  // ---- in over the side, and out again ----
  function dumpPose(Q, x, y, z, hd, k, up){ const r=Q.r; r.x=x; r.y=y; r.z=z; r.head=hd; Q.crawl=k; Q.mode='ground'; Q.v=0; Q.vy=up; Q.g=y-HOVER_H; Q.gk='town'; Q.fall=0; r.surfY=y-HOVER_H; r.glide=0; r.stoop=0; r._bank=0; r.vy=up; const a=up!==0; r.air=a; r._flyOwn=a; r.flyLaunch='flap'; r.spd=a?60:0; }
  const _dq=[0,0,0];
  function dumpHop(Q, a, b, k, h){ const e=k*k*(3-2*k); _dq[0]=lerp(a[0],b[0],e); _dq[1]=lerp(a[1],b[1],k)+Math.sin(k*Math.PI)*h; _dq[2]=lerp(a[2],b[2],e); dumpPose(Q, _dq[0], _dq[1], _dq[2], Math.atan2(b[0]-a[0], b[2]-a[2])||0, k>0.7 ? (k-0.7)*2 : 0, k<0.5 ? 60 : -60); if(!(Q.flapT>0) && k<0.6){ flap(Q,0.8); Q.flapT=0.2; } Q.flapT-=0.016; }
  function dumpDrive(dt, B, O, g){ const G=GATE, D=DUMP.at; if(!D){ G.ph=null; return; } const inn=s=>[D[0], D[1]+DUMP.h*0.5, D[2]+s*11];
    if(G.ph==='in'){ dumpHop(B, G.b0, inn(-1), clamp(G.t/0.9,0,1), 34); if(O && G.o0) dumpHop(O, G.o0, inn(1), clamp((G.t-0.35)/1,0,1), 40);
      if(G.t>0.95 && !G.dim){ G.dim=true; DUMP.shake=1; if(W.au) sfxBin(0.8); g.classList.add('on'); }
      if(G.t>1.7){ G.ph='count'; G.t=0; } return; }
    if(G.ph==='settle'){ G.n++; dumpIn(B, O); if(G.n>=3){ G.ph='out'; G.t=0; G.dim=false; g.classList.remove('on'); } return; }
    // out of the ash bin: the lid bangs up, a head, a look, and down onto the pavement
    const pk=s=>[D[0]+4, D[1]+DUMP.h+1+HOVER_H*0.4, D[2]+s*11], dn=s=>[D[0]+38, D[1]+HOVER_H, D[2]+s*15+4], one=(Q,s,t0)=>{ const t=G.t-t0;
      if(t<0.55) dumpPose(Q, D[0], lerp(D[1]+DUMP.h*0.5, pk(s)[1], sm(0,0.55,t)), D[2]+s*11, Math.PI/2+0.7*Math.sin(t*9), 0.5, 0);
      else if(t<1.25){ dumpPose(Q, D[0], pk(s)[1]-1, D[2]+s*11, Math.PI/2+0.8*Math.sin((t-0.55)*7)*s, 0.35, 0); }
      else if(t<2) dumpHop(Q, pk(s), dn(s), clamp((t-1.25)/0.75,0,1), 16); else dumpPose(Q, dn(s)[0], dn(s)[1], dn(s)[2], Math.PI/2, 0, 0); };
    if(!G.dim){ G.dim=true; DUMP.shake=1; if(W.au) sfxBin(1); burst(D[0], D[1]+DUMP.h+6, D[2], 0x9a8a7a, 16, 46, 0.7, 5); }
    one(B,-1,0.1); if(O) one(O,1,0.45); W.cam.dyaw=2.75; W.cam.init=false;   // (seen from the street, their faces to us: from behind, the bin would hide them)
    if(G.t>2.75){ G.ph=null; GATE.coolT=W.t+5; if(W.au) sfxBin(0.6); for(const Q of W.birds){ Q.crawl=0; birdPlace(Q, Q.r.x, Q.r.z, Math.PI/2); } W.cam.init=false; if(roadArrive()) return;
      toast(...eraToast()); setTimeout(()=>{ if(W.on && W.era==='1927' && me()) say(me(), birdOne(me(),'in27'), 3.4); }, 2600); haulArrive(); if(W.au) sfxChime(); } }
  function dumpIn(B, O){ const D=DUMP.at; if(!D) return; dumpPose(B, D[0], D[1]+DUMP.h*0.5, D[2]-11, Math.PI/2, 1, 0); if(O) dumpPose(O, D[0], D[1]+DUMP.h*0.5, D[2]+11, Math.PI/2, 1, 0); DUMP.lid=0; }
  function sfxBin(k){ if(!sfxOK()) return; const t=actx.currentTime, now=TODAY(); hit(W.au.out,t,0.3,0.16*k,now ? 420 : 300,'bandpass'); note(W.au.out,'triangle',now ? 148 : 96,t,now ? 0.9 : 0.25,0.1*k,{slide:now ? 139 : 70}); if(now) note(W.au.out,'sine',311,t,1.1,0.035*k); hit(W.au.out,t+0.09,0.12,0.07*k,900,'bandpass'); }

  // ---- all of it, for this year ----
  function buildRoad(){ const Q=W.road={ dot:null, ray:null, ry:null, emil:null, dump:null, talk:null, find:null, map:()=>{ const L=[]; if(Q.dot) L.push([Q.dot.x,Q.dot.z,'The bread lady','#6a3a78']); if(Q.ray && ROAD.rayMet) L.push([Q.ray.x,Q.ray.z,'Ray','#6e4a42']); if(Q.dump && ROAD.ray && TODAY()) L.push([DUMP.x,DUMP.z,'Ray’s door','#c8803a']); if(Q.emil && ROAD.met.emil) L.push([Q.emil.x,Q.emil.z,'Mr. Vogel','#7a4e2c']); return L; } };
    ROAD_Q.length=0; const root=Q.root=new T.Group(); root.name='acw-road'; add(root);
    const put=(fig, x, z, hd, key, bank)=>{ const y=groundAt(x,z); fig.root.position.set(x,y,z); fig.root.rotation.y=hd; root.add(fig.root); const P={fig, x, y, z, hd, key, bank, speaking:false, called:0, idleT:8, near:false, still:0, ph:0, v:0, pin:()=>[P.x, P.y+54, P.z]}; return P; };
    Q.dot=put(makeDot(), DOTP.x, DOTP.z, Math.PI, 'road:dot', 'dot');
    if(TODAY()){ const at=ROAD.ray ? [DUMP.x+34, DUMP.z+40, 2.2] : [RAYP.x, RAYP.z, 0.3]; Q.ray=put(makeRay(false), at[0], at[1], at[2], 'road:ray', 'ray'); Q.ray.st=ROAD.ray ? 'hold' : 'stand'; Q.ray.wp=0; }
    if(Y89()){ const h=HOTELS.find(q=>q.id==='sultana'); Q.ry=put(makeRay(true), (h ? h.cx : 300)-54, h ? Math.min(18, (h.z1||-10)+40) : 14, 0.15, 'road:ry', 'rayb'); }
    if(Y29()) Q.emil=put(makeEmil(), EMP.x, EMP.z, 0.1, 'road:emil', 'emil');
    Q.dump=buildDump(); }

  // ---- talking ----
  const ROAD_WHO=['dot','ray','ry','emil'], roadAt=who=>{ const Q=W.road; return ROAD_WHO.includes(who) ? Q[who] : null; };
  function roadBread(n){ const D=W.road.dot; for(let i=0;i<(n||1);i++) mindLater(i*0.35, ()=>foodDrop(BREAD, D.x, D.y, D.z, 27, null, 'bread')); D.throwT=W.t; }
  const ROAD_DO={ bread:()=>roadBread(2), told:()=>{ if(ROAD.told) return; ROAD.told=1; roadSave(); hudJob(true); mindLater(3.6, ()=>{ if(W.on && Y89()) toast('★ There’s a tunnel under the boards','Where it hums. She gets her bread there. Six dollars a loaf.'); }); },
    clue:()=>{ if(ROAD.clue.dot) return; ROAD.clue.dot=1; roadSave(); hudJob(true); }, wind:()=>{ if(ROAD.clue.wind) return; ROAD.clue.wind=1; roadSave(); hudJob(true); mindLater(3.4, ()=>{ if(W.on && Y29() && !ROAD.organ) toast('★ It wants wind','Get down by the mouth of the big pipe and beat your wings.'); }); },
    walk:()=>{ const R=W.road.ray; ROAD.rayMet=1; roadSave(); R.st='walk'; R.wp=0; R.said=0; hudJob(true); }, lid:()=>{ DUMP.lidT=1; DUMP.shake=1; if(W.au) sfxBin(1); }, open:()=>{ ROAD.ray=1; W.road.ray.st='hold'; roadSave(); W.sights.nray=W.t; hudJob(true); hudSights(); toast('★ Ray’s door','Someplace everybody’s happy, he says. Over the side and in.'); } };
  // o: {walk: it goes on while they move about; open: nothing waits for the end of it}
  function roadTalk(lines, o){ const Q=W.road; Q.talk=Object.assign({lines, i:-1, t:0, b:null, over:0}, o||{}); if(!(o && o.open)) birdsReset(6); }
  function roadTalkTick(dt){ const Q=W.road, K=Q.talk; if(!K) return; K.t-=dt; if(K.t>0) return; if(K.b && acSpeech.owns(K.b) && K.over<4){ K.over+=dt; return; }
    for(;;){ K.i++; if(K.i>=K.lines.length){ Q.talk=null; for(const w of ROAD_WHO){ const P=roadAt(w); if(P) P.speaking=false; } if(K.done) K.done(); return; }
      const [who, a]=K.lines[K.i]; if(who==='do'){ ROAD_DO[a](); continue; }
      const P=roadAt(who), txt=who==='me' ? bl(a) : who==='mate' ? bm(a) : a, life=clamp(1.9+txt.length*0.05, 2.6, 6.4); K.over=0;
      for(const w of ROAD_WHO){ const q=roadAt(w); if(q) q.speaking=q===P; }
      if(P) K.b=roadSay(P, txt, life); else { const B=who==='me' ? me() : mate() || me(); K.b=say(B, txt, life); B.look=[me().r.x, me().r.z, 0]; }
      K.t=life+0.1; BT.t=Math.max(BT.t, 5); return; } }
  const roadSay=(P, txt, life)=>sayAt(()=>[P.x, P.y+42, P.z], txt, life||3, 'ppl', P.key);

  // ---- each frame ----
  const roadFig=(P, dt, r, o)=>{ const f=P.fig, t=W.t, d=Math.hypot(r.x-P.x, r.z-P.z), h=f.head, want=d<420 ? clamp(wrapA(Math.atan2(r.x-P.x, r.z-P.z)-P.hd),-1.2,1.2) : Math.sin(t*0.3+P.x)*0.4;
    h.rotation.y+=(want-h.rotation.y)*Math.min(1,3.4*dt); h.rotation.x+=((d<420 ? clamp(Math.atan2(P.y+36-r.y, Math.max(20,d)),-0.6,0.5)*0.45 : 0)+(P.speaking ? Math.sin(t*5)*0.06 : 0)-h.rotation.x)*Math.min(1,4*dt);
    f.mouth.scale.y=P.speaking ? 1+1.6*Math.abs(Math.sin(t*12.4)) : 1; f.body.position.y=Math.sin(t*1.3+P.x)*0.2; f.root.visible=Math.hypot(camera.position.x-P.x, camera.position.z-P.z)<2600; return d; };
  function roadFolkTick(dt){ const Q=W.road; if(!Q) return; const B=me(), r=B.r, t=W.t, D=Q.dot, R=Q.ray, Y=Q.ry;
    dumpTick(dt); if(GATE.ph || IN.room){ if(Q.talk) Q.talk=null; return; } roadTalkTick(dt);
    const busy=!!(W.don && W.don.talk) || !!(W.finch && (W.finch.talk || W.finch.panel)) || !!TL.talk || TL.panel || W.cover, ground=B.mode==='ground' && !W.cover;
    if(Q.talk && !Q.talk.walk){ const P=roadAt(Q.talk.who); if(P && (B.mode==='air' || Math.hypot(r.x-P.x,r.z-P.z)>170)){ Q.talk=null; for(const w of [D,R,Y,Q.emil]) if(w) w.speaking=false; }
      else if(P){ if(ground){ W.camFocus=[P.x, P.y+22, P.z]; if(Math.abs(B.v)<1) r.head=wrapA(r.head+clamp(wrapA(Math.atan2(P.x-r.x, P.z-r.z)-r.head),-1,1)*2.2*dt); } } }
    { // Dottie: a crumb for somebody every few seconds
      const d=roadFig(D, dt, r), f=D.fig, a=f.arms[1], th=D.throwT!=null ? t-D.throwT : 9, near=ground && d<88, e=ERA();
      if(th>3.4+1.4*Math.sin(D.x+t*0.11)) D.throwT=t; a.rotation.x=th<0.35 ? -1.7*sm(0,0.35,th) : th<0.6 ? lerp(-1.7,-0.5,(th-0.35)/0.25) : -0.5; f.arms[0].rotation.x=-0.62; f.arms[0].rotation.z=0.1; if(D.speaking) a.rotation.x=-1.1+Math.sin(t*5.5)*0.3;
      if(near && !D.near && !Q.talk && !busy && t>D.still){ const L=ROAD_TALK, m=ROAD.met, k='dot'+e; let l=null;
        if(Y89()){ if(!ROAD.told) l=L.dotMeet; else if(ROAD.found.now && !m.dotBack){ m.dotBack=1; l=L.dotBack; } }
        else if(!m[k] || (Y29() && !ROAD.clue.dot)){ m[k]=1; l=TODAY() ? L.dotNow : W.era==='1927' ? L.dot27 : L.dot29; } else if(Y29() && !ROAD.organ && !m.dot29b){ m.dot29b=1; l=L.dot29b; }
        if(!l && (TODAY() || Y89())){ D.sti=(D.sti||0)+1; l=L.dotStill[(D.sti-1)%L.dotStill.length]; } else if(!l) l=[['dot',FRESH.pick(L.dotIdle)],['do','bread']];
        if(l){ roadSave(); roadTalk(l, {who:'dot'}); D.still=t+20; D.near=true; } }
      if(!near && d>150) D.near=false;
      if(!Q.talk && !busy && d<520 && r.y<D.y+320 && !birdsBusy() && !acSpeech.busy){ if(Y89() && !ROAD.told && !D.called && t>5){ D.called=1; roadSay(D, ROAD_TALK.dotCall[0][1], 4); D.idleT=t+14; }
        else if(t>D.idleT && d<300){ D.idleT=t+17+12*Math.random(); roadSay(D, FRESH.pick(Y89() ? ROAD_TALK.dotIdle.concat(ROAD_TALK.dotIdle89) : ROAD_TALK.dotIdle), 3); } } }
    if(R) rayTick(dt, r, R, ground, busy); if(Q.emil) emilTick(dt, r, Q.emil, ground, busy);
    if(Y){ const d=roadFig(Y, dt, r), f=Y.fig, near=ground && d<88; f.arms[1].rotation.x=Y.speaking ? -1.0+Math.sin(t*4)*0.2 : -0.15; f.arms[0].rotation.x=Y.speaking ? 0 : -0.15; f.arms[1].rotation.z=Y.speaking ? 0.4 : 0;
      if(near && !Y.near && !Q.talk && !busy && t>Y.still){ const m=ROAD.met, k=ROAD.rayMet && !m.ryKnow ? 'ryKnow' : !m.ryMeet && !ROAD.rayMet ? 'ryMeet' : null; Y.near=true; Y.still=t+20; if(k){ m[k]=1; roadSave(); roadTalk(ROAD_TALK[k], {who:'ry'}); } else roadTalk([['ry', FRESH.pick(ROAD_TALK.ryIdle)]], {who:'ry'}); }
      if(!near && d>150) Y.near=false; if(!Q.talk && !busy && d<260 && t>Y.idleT && !birdsBusy() && !acSpeech.busy){ Y.idleT=t+24+16*Math.random(); roadSay(Y, FRESH.pick(ROAD_TALK.ryIdle), 2.6); } } }
  // Mr. Vogel, by the mouth of his pipe (1929): he taps it and listens; he calls to them; he tells them what it wants; and once it has sung, he takes his cap off to them
  function emilTick(dt, r, E, ground, busy){ const Q=W.road, t=W.t, f=E.fig, L=ROAD_TALK, m=ROAD.met, d=roadFig(E, dt, r), near=ground && d<88, tap=(t*0.21)%1;
    f.arms[1].rotation.x=E.speaking ? -1.0+Math.sin(t*4.6)*0.3 : tap<0.16 ? -1.1-0.35*Math.abs(Math.sin(tap*59)) : -0.35; f.arms[1].rotation.z=E.speaking ? 0.2 : 0; f.arms[0].rotation.x=E.speaking ? -0.5+Math.sin(t*3.1)*0.25 : -0.2;
    if(near && !E.near && !Q.talk && !busy && t>E.still && !(Q.find && Q.find.hush)){ E.near=true; E.still=t+16; let l=null; if(!m.emil && !ROAD.organ){ m.emil=1; l=L.emilMeet; } else if(ROAD.organ && !m.emilSang){ m.emil=1; m.emilSang=1; l=L.emilSang; } else if(!ROAD.organ){ if(!ROAD.clue.wind) l=L.emilMeet; else { E.sti=(E.sti||0)+1; l=L.emilStill[E.sti%2]; } } else l=[['emil',FRESH.pick(L.emilIdle)]];
      roadSave(); birdsReset(5); roadTalk(l, {who:'emil'}); }
    if(!near && d>150) E.near=false;
    if(!Q.talk && !busy && !birdsBusy() && !acSpeech.busy && !(Q.find && Q.find.hush)){ if(!m.emil && !E.called && d<900 && t>6){ E.called=1; E.idleT=t+16; roadSay(E, L.emilCall[0][1], 3.4); } else if(d<300 && t>E.idleT){ E.idleT=t+22+14*Math.random(); roadSay(E, FRESH.pick(L.emilIdle), 3); } } }
  // Ray: he waits by a shut shop; he calls to them; he walks, and waits for them when they fall behind; he holds the lid
  function rayTick(dt, r, R, ground, busy){ const Q=W.road, t=W.t, f=R.fig, B=me(), L=ROAD_TALK; let mv=0;
    const d=roadFig(R, dt, r);
    if(R.st==='stand'){
      if(!Q.talk && !busy && !birdsBusy() && !acSpeech.busy && !(Q.find && Q.find.hush)){ if(!R.called && d<1500 && t>9 && (roadFound() || d<620)){ R.called=1; R.callT=t+13; roadSay(R, L.rayCall[0][1], 4); hudJob(true); } else if(R.called===1 && t>R.callT && d<760){ R.called=2; roadSay(R, L.rayCall2[0][1], 3.6); } }
      if(ground && d<88 && !R.near && !Q.talk && !busy && t>R.still){ R.near=true; R.still=t+6; R.called=2; if(Q.find) roadFindEnd(); birdsReset(6); roadTalk(ROAD.rayMet ? [['do','walk']] : L.rayMeet, {who:'ray'}); } if(d>150) R.near=false; }
    else if(R.st==='walk'){ if(R.wp>=RAY_WAY.length-1) BT.t=Math.max(BT.t,5); const w=RAY_WAY[R.wp]; if(!w){ R.st='there'; R.hd=wrapA(R.hd); return; }
      const dx=w[0]-R.x, dz=w[1]-R.z, l=Math.hypot(dx,dz), lost=d>300 && Math.hypot(r.x-w[0], r.z-w[1])>l-20;
      if(lost){ R.waitT=(R.waitT||0)+dt; const wa=Math.atan2(r.x-R.x, r.z-R.z); R.hd=wrapA(R.hd+clamp(wrapA(wa-R.hd),-1,1)*2*dt); if(R.waitT>4 && !Q.talk && d<1400 && !acSpeech.busy){ R.waitT=-11; roadTalk(PICK_H(L.rayWait, Math.floor(t)), {who:'ray', walk:1, open:1}); } }
      else { R.waitT=Math.min(R.waitT||0, 0)+dt*0.2; const want=Math.atan2(dx,dz); R.hd=wrapA(R.hd+clamp(wrapA(want-R.hd),-1,1)*3.4*dt); mv=RAY_WALK*clamp(1.15-Math.abs(wrapA(want-R.hd)),0.1,1); const s=Math.min(l, mv*dt); R.x+=dx/(l||1)*s; R.z+=dz/(l||1)*s; const g=groundAt(R.x,R.z); if(Math.abs(g-R.y)<14) R.y+=(g-R.y)*Math.min(1,10*dt); if(l<8) R.wp++;
        // (what is said on the way)
        const T=1180, gone=RAYP.x-R.x; if(!Q.talk && !birdsBusy()){ if(R.said===0 && gone>60){ R.said=1; roadTalk(L.rayWalk, {who:'ray', walk:1}); } else if(R.said===1 && gone>T*0.3){ R.said=2; birdsSay(ROAD_SAY.walk1); } else if(R.said===2 && gone>T*0.6){ R.said=3; roadTalk(L.rayWalk2, {who:'ray', walk:1}); } else if(R.said===3 && gone>T*0.8){ R.said=4; birdsSay(ROAD_SAY.walk2); } } } }
    else if(R.st==='there'){ if(d<260 && !ROAD.ray) BT.t=Math.max(BT.t,5);   // (he has something to show them: no small talk now)
      const wa=Math.atan2(DUMP.x-R.x, DUMP.z-R.z)+0.5; if(!Q.talk) R.hd=wrapA(R.hd+clamp(wrapA(wa-R.hd),-1,1)*3*dt); if(ground && d<150 && !Q.talk && !birdsBusy()) roadTalk(L.rayThere, {who:'ray'}); else if(!Q.talk && d>=150 && t>R.idleT){ R.idleT=t+15; roadTalk(PICK_H(L.rayWait, Math.floor(t)), {who:'ray', walk:1, open:1}); } }
    else { // (he holds the lid)
      const tx=DUMP.x+4, tz=DUMP.z+41; const dx=tx-R.x, dz=tz-R.z, l=Math.hypot(dx,dz); if(l>3){ mv=30; R.x+=dx/l*mv*dt; R.z+=dz/l*mv*dt; const g=groundAt(R.x,R.z); if(Math.abs(g-R.y)<14) R.y=g; R.hd=wrapA(R.hd+clamp(wrapA(Math.atan2(dx,dz)-R.hd),-1,1)*4*dt); } else R.hd=wrapA(R.hd+clamp(wrapA(Math.PI*0.5-R.hd),-1,1)*3*dt);
      if(ground && d<130 && !R.near && !Q.talk && !busy && t>R.still){ R.near=true; R.still=t+22; const m=ROAD.met, back=ROAD.dump && !m.rayBack; if(back){ m.rayBack=1; roadSave(); } roadTalk(back ? L.rayBack : L.rayOpen[(R.oi=(R.oi|0)+1)%L.rayOpen.length], {who:'ray', open:1}); } if(d>220) R.near=false; }
    f.root.position.set(R.x,R.y,R.z); f.root.rotation.y=R.hd; R.v+=(mv-R.v)*Math.min(1,8*dt); const g=clamp(R.v/40,0,1); R.ph+=dt*R.v*0.105; const s=Math.sin(R.ph);
    f.legs[0].rotation.x=s*0.5*g; f.legs[1].rotation.x=-s*0.42*g; f.body.position.y+=Math.abs(Math.cos(R.ph))*0.8*g-0.4*g; f.body.rotation.z=s*0.045*g; f.body.rotation.x=0.05;   // (the one bad shoe: a short step on that side)
    const hold=R.st==='hold' && R.v<4 || (R.st==='there' && DUMP.lidT>0); f.arms[0].rotation.x+=((hold ? 0 : R.speaking ? -0.9+Math.sin(t*4.4)*0.25 : -s*0.45*g)-f.arms[0].rotation.x)*Math.min(1,8*dt); f.arms[1].rotation.x+=((hold ? -2.5 : s*0.45*g-0.1)-f.arms[1].rotation.x)*Math.min(1,8*dt); f.arms[1].rotation.z+=((hold ? 0.5 : 0)-f.arms[1].rotation.z)*Math.min(1,8*dt); }

  // ---------- A YEAR NOBODY HAS TOLD THEM: what they make of it, thing by thing, until one of them reads the date ----------
  // (FIND, g_events_lines.js. On arriving: a first word; then whatever is in sight sets them guessing, and guessing wrong; after
  // three or four of those, or a minute and a half, the date; and only then does the game itself say the year)
  function roadArrive(){ if(roadFound()) return false; const F=FIND[W.era]; if(!F) return false; toast(...eraToast()); if(W.au) sfxChime(); roadFindStart(1.4); return true; }
  function roadFindStart(wait){ const F=FIND[W.era]; if(!F || !W.road) return; W.road.find={F, left:F.clues.slice(), t:0, next:wait, n:0, st:'first', hush:true}; BT.t=Math.max(BT.t,20); }
  const ROAD_SEE={ car:r=>(W.cars||W.traffic||[]).some ? roadCarNear(r) : false, crowd:r=>{ let n=0; for(const q of attention.around(r.x,r.z)){ if(q.away) continue; if(Math.abs(q.x-r.x)<(q.L||0)+200 && Math.abs(q.z-r.z)<(q.L||0)+200 && ++n>5) return true; } return false; },
    deck:r=>r.z>-10 && r.z<300 && r.y<170, beach:r=>r.z>330 && r.z<1200 && r.y<420, high:r=>r.y>330, town:r=>r.z<-120, any:()=>true };
  function roadCarNear(r){ return r.y<420 && r.z<-420 || (r.z<-560 && r.y<900); }   // (the avenues with traffic run inland, from Pacific on)
  const roadGuess=()=>!!(W.road && W.road.find && W.road.find.t<120);   // (they are still working out where they are: nobody is sized up, and small things go without remark)
  function roadFindEnd(){ const Q=W.road.find; if(!Q) return; W.road.find=null; BT.t=Math.max(BT.t,8); if(!roadFound()) roadFind(W.era); hudJob(true); }
  function roadFindTick(dt){ const R=W.road, Q=R && R.find; if(!Q){ if(R && W.on && !W.cover && !GATE.ph && !IN.room && !roadFound() && FIND[W.era] && W.t>3) roadFindStart(2); return; }
    if(W.cover || GATE.ph || IN.room) return; Q.t+=dt; BT.t=Math.max(BT.t,4); if(BT.play || CHAT.play || R.talk || TL.talk || (W.don && W.don.talk) || (W.finch && W.finch.talk)) { Q.gap=0; return; }
    Q.next-=dt; if(Q.next>0) return; const r=me().r, O=mate(); if(O && Math.hypot(O.r.x-r.x,O.r.z-r.z)>420) return;
    if(Q.st==='first'){ Q.st='clues'; Q.next=5; birdsSay(Q.F.first); return; }
    if(Q.st==='clues'){ if(Q.n>=4 || (Q.n>=3 && Q.t>62) || Q.t>100){ Q.st='read'; } else { const fit=Q.left.filter(c=>c.see!=='any' && ROAD_SEE[c.see](r)), c=fit.length ? fit[0] : Q.t>20+18*Q.n || Q.n===0 && Q.t>14 ? Q.left.find(c=>c.see==='any') : null; if(!c){ Q.next=0.6; return; } Q.left.splice(Q.left.indexOf(c),1); Q.n++; Q.next=6.5; birdsSay(c.L); return; } }
    if(Q.st==='read'){ Q.st='told'; Q.next=0.6; birdsSay(Q.F.read, {done:()=>{ roadFind(W.era); hudJob(true); timeArrive(); haulArrive(); }}); return; }
    if(Q.st==='told'){ if(!roadFound()) roadFind(W.era); Q.st='after'; Q.next=6; Q.hush=false; return; }
    if(Q.st==='after'){ birdsSay(FRESH_OF(Q.F.after)); W.road.find=null; BT.t=Math.max(BT.t,14); if(W.era==='now' && !ROAD.seen.shut){ ROAD.seen.shut=1; roadSave(); birdsWhen(ROAD_SAY.pipeShut,12); } } }
  const FRESH_OF=L=>L[Math.floor(Math.random()*L.length)];
