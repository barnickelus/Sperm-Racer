  // ---------- THE PEOPLE OF THE ROAD: Dottie, who feeds the birds; Ray, who held a door; and the dumpster behind the Heron ----------
  // Dottie stands by the ocean rail with a loaf and a flock of pigeons, in every one of the five years, in the same hat. In 1987
  // she tells the two of them where she gets the bread (but first they must find her: she is at home, over the meadows; see THE LADY below). Ray was the doorman of the Sultana Palace in 1987, in white gloves; in the
  // winter of 2027 he sleeps rough on the boards, in what is left of the coat, and talks about doors. People look past him. He
  // knows them at once, walks them down the boards to a dumpster beside the dead casino, and holds the lid. What they say is in
  // g_events_lines.js (ROAD_TALK); what is open and what is not, in g_road.js. All of it is the game's own.
  const DOTP={ x:470, z:270 }, RAYP={ x:-420, z:56 };
  // (1987: her own place, where the pines begin on the mainland; and where the Deacon fishes, at the edge of the thorofare back of town)
  const DOT87={ x:2760, z:-16940 }, DEAP={ x:716, z:-8168 };
  // (the dumpster stands on the pavement of the avenue beside the Heron, its back to the building's flank. In 1927 the hotel's ash
  // bin stands on the same spot, and that is where they come out)
  const DUMP={ at:null, x:-1716, z:-236, hd:Math.PI/2, cam:[104,74,96], lid:0, open:0 };
  const RAY_WAY=[[-900,60],[-1560,56],[-1662,56],[-1664,0],[-1666,-120],[-1684,-198]], RAY_WALK=58;
  const BREAD={id:'bread', food:1, w:0, name:'a heel of bread', at:['deck']};
  FIND_KINDS.push(BREAD); FIND_LOOK.bread=()=>[{g:new T.BoxGeometry(6,4.4,2.2), m:bwM(0,1.4,0,1,1,1,-1.2,0,0), c:0xf0dcb0}, {g:new T.CylinderGeometry(3.2,3.2,2.3,12,1,false,-Math.PI/2,Math.PI), m:bwM(0,2.3,-1.9,1,1,0.62,0.37,0,0), c:0xb8743a}];

  // ---- the figures ----
  const makeDot=()=>makeFolk({as:{k:'dot', c1:0xb0763a, c2:0xb0763a, c3:0x2f8a8a, hr:0xece6dc, sk:0xf0c8a8, age:3, vig:3, fem:1, skt:1, size:108, sc:.94, drive:'LR', grip:[.9,.55], who:'dot'}});
  // Ray, sixty-six: the doorman's long coat, gone from wine to brown, two of its brass buttons left; a watch cap, a grey beard,
  // a blanket for a shawl, one good shoe; and one white glove; and round his neck on a bootlace the handle of the door
  const makeRay=young=>makeFolk({as:young ? {k:'ry', c1:0x9a2038, c2:0x2a1a24, c3:0xf0c040, hr:0x1c1418, sk:0x8a5a3c, age:0, vig:3, skt:1, size:102, sc:1.05, who:'rayb'}
    : {k:'ray', c1:0x6e4a42, c2:0x4a4a52, c3:0x2c4a6a, hr:0xb8b2aa, sk:0x8a5a3c, age:2, vig:2, skt:1, size:99, sc:1.03, walk:1, drive:'LR', who:'ray'}});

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
  function buildRoad(){ const Q=W.road={ dot:null, ray:null, ry:null, emil:null, cora:null, dump:null, talk:null, find:null, dea:null, pga:null, pgb:null, fl:null, place:null, far:false, map:()=>{ const L=[]; if(Q.dot && !Q.far) L.push([Q.dot.x,Q.dot.z,'The bread lady','#6a3a78']); if(Q.ray && ROAD.rayMet) L.push([Q.ray.x,Q.ray.z,'Ray','#6e4a42']); if(Q.dump && ROAD.ray && TODAY()) L.push([DUMP.x,DUMP.z,'Ray’s door','#c8803a']); if(Q.cora && !Q.cora.gone && ROAD.met.cora) L.push([Q.cora.x,Q.cora.z,'Cora','#9a1c34']); if(Q.emil && ROAD.met.emil) L.push([Q.emil.x,Q.emil.z,'Mr. Vogel','#7a4e2c']); return L; } };
    ROAD_Q.length=0; const root=Q.root=new T.Group(); root.name='acw-road'; add(root);
    const put=(fig, x, z, hd, key, bank)=>{ const y=groundAt(x,z); fig.root.position.set(x,y,z); fig.root.rotation.y=hd; root.add(fig.root); const P={fig, x, y, z, hd, key, bank, speaking:false, called:0, idleT:8, near:false, still:0, ph:0, v:0, pin:()=>[P.x, P.y+54, P.z]}; return P; };
    Q.dot=put(makeDot(), DOTP.x, DOTP.z, Math.PI, 'road:dot', 'dot');
    if(TODAY()){ const at=ROAD.ray ? [DUMP.x+34, DUMP.z+40, 2.2] : [RAYP.x, RAYP.z, 0.3]; Q.ray=put(makeRay(false), at[0], at[1], at[2], 'road:ray', 'ray'); Q.ray.st=ROAD.ray ? 'hold' : 'stand'; Q.ray.wp=0; }
    if(Y87()){ const h=HOTELS.find(q=>q.id==='sultana'); Q.ry=put(makeRay(true), (h ? h.cx : 300)-54, h ? Math.min(18, (h.z1||-10)+40) : 14, 0.15, 'road:ry', 'rayb'); }
    if(Y32()) Q.emil=put(makeEmil(), EMP.x, EMP.z, 0.1, 'road:emil', 'emil');
    Q.cora=buildCora(root); Q.dump=buildDump(); }

  // ---------- THE LADY, 1987: where she lives, who knows the way, and what her own pigeons have to say about it ----------
  // (the steward, 2026-12-31: "the woman who tells about the tunnel is too close ... they hear about a woman who speaks bird and a
  // bird or birds tell about her as someone who can help ... they have to find someone who can help them find her. They might have
  // to travel across the city over to the pine barrens"; and: "some of the other birds treat her like an oracle. But to humans she
  // still seems like a crazy bird lady".) Until she has told them of the tunnel, she is not at her rail in 1987: her pigeons are,
  // with no bread these three days, and they send the two to the Deacon; the Deacon, an old egret who fishes the meadows back of
  // town, gives the way; and she is at her own gate, over the meadows where the pines begin, with every bird in the county on her
  // tin roof and the township's notice on a post. Once told, the next time the year is built she is back at the rail (Thursday).
  // The land is laid out after the town (h_tail), so all of this is set down then: roadFar().
  function makeDeacon(){ const WH=0xf6f3ea, W2=0xe6e2d6, YL=0xe8b83a, LG=0x1b1c20, LO=0x9fb86a, BK=0x17161c;
    const st=[[15.5,-12,0.7,0.5,0.5],[17,-7.5,2.7,2.3,2.2],[19,-2.4,4.1,3.7,3.9],[21.6,2.4,3.7,3.3,3.7],[25,4.9,1.9,1.7,1.9],[28.6,3.4,1.15,1.1,1.1],[32,1.7,1,1,1],[35.4,2.3,0.95,0.95,0.95],[38.4,3.7,0.9,0.9,0.9],[40.2,4.7,0.8,0.8,0.8]];
    const B=[ [bdSkin(st,12,4,(f,a)=>a>0 && a<0.5 && f<0.42 ? ((Math.floor(f*40)%2) ? WH : W2) : WH)], ...bdTail(4,7,1.2,W2,null,[0,16.2,-10.5],0.14,-0.35),
      // the long plumes of his back, trailing over the tail
      ...[-2,-1,0,1,2].map(i=>[bdLeaf(13+2*(2-Math.abs(i)),0.5,WH,null,0.12,true), bwM(i*1.1,20.6-0.2*Math.abs(i),-3.4, 1,1,1, -0.42-0.04*Math.abs(i),0,0).multiply(new T.Matrix4().makeRotationY(-i*0.09))]),
      // a black ribbon at the root of the neck, in a bow that has come half undone
      [bdTube([[-2,24.9,4.6],[0,24.5,6.9],[2,24.9,4.6],[0,25.5,2.9],[-2,24.9,4.6]], 0.42, BK, {seg:12,n:5})],
      [bdLeaf(3.4,0.7,BK), bwM(-0.5,24.3,6.9, 1,1,1, -1.75,0.25,0)], [bdLeaf(4.4,0.7,BK), bwM(0.6,24.3,6.9, 1,1,1, -1.6,-0.3,0)] ];
    const H=[ [bdSkin([[0.5,-2.3,0.5,0.5,0.5],[0.9,-0.9,1.5,1.35,1.3],[1,0.9,1.7,1.4,1.4],[0.8,2.7,1.25,1,1],[0.6,3.7,0.85,0.6,0.6]],12,3,(f,a)=>f>0.62 && (a<0.08 || a>0.92 || (a>0.42 && a<0.58)) ? LO : WH)],
      [bdSkin([[0.72,3.3,0.85,0.55,0.3],[0.62,6.4,0.58,0.42,0.25],[0.48,9.6,0.34,0.3,0.2],[0.32,12,0.1,0.1,0.1]],8,2,f=>f>0.9 ? 0x3a3020 : YL)],
      ...[-1,1].map(s=>[bdEye(0.62,[s*0.9,0.12,0.42],0xf0d24a,0xf0d24a,0.5), bwM(s*1.42,1.15,1.7,1)]),
      // wire spectacles, low on the bill
      ...[-1,1].map(s=>[new T.TorusGeometry(0.82,0.07,5,14), bwM(s*1.05,1.0,3.15, 1,1,1, 0,s*0.5,0), 0x2a2620]), [bdTube([[-0.5,1.05,3.55],[0,1.2,3.7],[0.5,1.05,3.55]],0.06,0x2a2620,{seg:3,n:4})] ];
    const J=[ [bdSkin([[0,0,0.75,0.25,0.55],[0,3,0.5,0.2,0.38],[0.05,6.1,0.3,0.15,0.22],[0.14,8.5,0.08,0.08,0.08]],8,2,f=>f>0.88 ? 0x3a3020 : 0xd8a830)] ];
    return bdBird({ scale:0.9, ink:0.9, body:B, head:H, neck:[25,4.9], at:[40.8,5.1], chest:0.4, jaw:{at:[0,0.22,3.3], parts:J},
      eye:{x:1.42,y:1.15,z:1.7,r:0.62,dir:[0.9,0.12,0.42],lid:0xe9e5d8}, lid:0.34,
      fold:{at:[3.5,20.6,-0.6],L:15,h:7.4,cap:WH,cov:i=>i%2?WH:W2,sec:W2,prim:WH,bar:null,bar2:null,ink:0.85},
      open:{at:[3.2,21.4,0],A:13,B:11,t:1.2,w:9,pL:12,cap:WH,cov:i=>i%2?WH:W2,sec:W2,prim:WH,ink:0.85},
      leg:{x:1.5,y:17.2,z:-0.6,parts:s=>bdLegParts(17.2,0.5,LG,{thigh:WH,tw:1.5,toe:5.6})}, kind:'egret', slow:0.85 }); }
  // her place: boards gone grey-green, a tin roof with hardly any fall to it (and so a roof a bird can stand on), a porch along the
  // front, feeders on posts, a bath, a fence with the gate left open. It is set on the land's own squares, so its roof is the top of them
  function buildLadyPlace(){ const C=LAND.C, cx=LAND.X0+C*Math.round((DOT87.x-LAND.X0)/C), cz=LAND.Z0+C*Math.round((DOT87.z-LAND.Z0)/C)+C/2, y=groundAt(cx,cz+110), G=new T.Group(); G.name='acw-lady'; G.position.set(cx,y,cz); W.road.root.add(G);
    const P=[], b=(w,h,d,x,yy,z,c,rx,ry,rz)=>P.push(pt(BOX(w,h,d), bwM(x,yy,z,1,1,1,rx||0,ry||0,rz||0), c)), WL=0x8f9a8c, WL2=0x7d887a, TR=0xdcd6c4, TIN=0x9ea8ac, TIN2=0x8a9498, RU=0xa8663a, WD=0x6a5240, top=62, FZ=146;
    b(128,54,96, 0,31,0, WL); for(let i=1;i<6;i++) b(128.6,0.9,96.6, 0,4+i*9,0, WL2); b(128,4,96, 0,2,0, 0x5a554e);
    b(140,2.4,108, 0,top-1.2,0, TIN, 0.03); for(let i=-6;i<=6;i++) b(2.2,1.3,108, i*10.6,top+0.5,0, TIN2, 0.03); b(26,0.5,30, -34,top+0.5,-20, RU, 0.03); b(18,0.5,22, 40,top+0.5,24, RU, 0.03); b(12,0.5,40, 12,top+0.5,-30, RU, 0.03);
    b(128,2.4,28, 0,5,62, WD); for(const x of [-60,-20,20,60]) b(3,40,3, x,26,74, TR); b(134,2,32, 0,47,63, TIN2, 0.12); b(134,3,2.4, 0,44.6,76, TR);
    b(30,2,6, 0,3.4,79, WD); b(30,2,6, 0,1.4,84, WD);
    b(20,40,1.2, 0,26,48.4, 0x5a3a34); b(21.6,41.6,0.8, 0,26,48.2, TR); P.push(pt(SPH(8,6), bwM(7,25,49.4, 1.1,1.1,1.1), 0xd8b04a));
    for(const x of [-40,40]){ b(26,22,1, x,34,48.4, 0x2c3a4a); b(28,24,0.6, x,34,48.2, TR); b(26,1.2,1.4, x,34,48.7, TR); b(1.2,22,1.4, x,34,48.7, TR); b(11,20,0.7, x-7,34,48.6, 0xe8c860); }
    for(const z of [-20,20]) for(const s of [-1,1]){ b(1,20,22, s*64.4,34,z, 0x2c3a4a); b(0.6,22,24, s*64.2,34,z, TR); }
    // the stove pipe; her chair; the bread, by the crate
    P.push(pt(CYL(3,3,30,8), bwM(44,top+13,-30,1), 0x4a4a52), pt(CYL(4.6,3,3,8), bwM(44,top+29,-30,1), 0x3a3a42));
    b(14,2,14, -40,14,62, 0x7a5a3c); b(14,16,2, -40,22,55.5, 0x7a5a3c, -0.15); for(const s of [-1,1]){ b(1.6,8,1.6, -40+s*6,10,67, 0x5a4230); b(2,1.4,20, -40+s*6,6.4,62, 0x5a4230); }
    b(17,11,13, 44,11.8,60, 0xb88a58, 0,0.2); b(17,11,13, 62,11.8,62, 0xb88a58, 0,-0.3); b(17,11,13, 52,22.8,61, 0xb88a58, 0,0.5);
    // the yard
    for(let i=-9;i<=9;i++){ if(Math.abs(i)<2) continue; b(2,15,1.4, i*11,7.5,FZ, TR); } for(const s of [-1,1]){ b(84,1.6,1, s*60.5,11,FZ+0.6, TR); b(84,1.6,1, s*60.5,5,FZ+0.6, TR); } b(1.4,15,20, 18,7.5,FZ+9, TR, 0,0.35);
    for(const [x,z,h] of [[-74,108,26],[70,96,30],[-30,128,22]]){ b(2,h,2, x,h/2,z, WD); b(16,1.4,16, x,h+0.7,z, 0x7a5a3c); for(const s of [-1,1]){ b(16.6,2.4,1, x,h+1.4,z+s*8, WD); b(1,2.4,16, x+s*8,h+1.4,z, WD); } P.push(pt(SPH(8,5), bwM(x,h+1.6,z, 6,1.2,6), 0xe8d29a)); }
    P.push(pt(CYL(2.4,3.6,14,10), bwM(84,7,124,1), 0xb8b4aa), pt(CYL(11,7,3,14), bwM(84,15.5,124,1), 0xc4c0b6), pt(CYL(9.4,9.4,0.6,14), bwM(84,17,124,1), 0x6a9ab0));
    // what the township thinks, on its post by the gate; what she thinks, on the fence; and the letter box, with more in it than fits
    b(2.4,42,2.4, -34,21,FZ+4, 0x6a6a70); b(2.2,24,2.2, 66,12,FZ+6, WD); b(15,8,9, 66,26,FZ+6, 0x8a9aa8); for(const i of [0,1,2,3]) b(11,0.5,7-i, 66+0.6*i,30.4+0.6*i,FZ+7+0.5*i, 0xf0ece0, 0,0.2*i-0.3);
    G.add(mobSolid(P));
    const sg=(key,txt,w,h,x,yy,z,o)=>{ const m=new T.Mesh(new T.PlaneGeometry(w,h), mat({key:'tsign', cel:false, side:T.DoubleSide, map:signTex(key,txt,o)})); m.position.set(x,yy,z); G.add(m); };
    sg('lady87a','DO NOT FEED THE BIRDS\nBY ORDER OF THE TOWNSHIP',36,14,-34,36,FZ+5.4,{w:512,h:200,bg:'#f0f0ea',fg:'#141016',inner:'#c8303a'});
    sg('lady87b','BIRDS WELCOME\nPEOPLE BY APPOINTMENT',36,12,-76,12,FZ+1.6,{w:512,h:170,bg:'#e8dcc0',fg:'#3a2a5a'});
    landTopBox(cx-63,cx+63,cz-47,cz+47,y+top);
    return {G, x:cx, y, z:cz, top:y+top, smokeT:0}; }
  function roadFar(){ const Q=W.road; if(!Q || !Y87() || !LAND.on) return;
    const pl=Q.place=buildLadyPlace(), fl=Q.fl=PGN.flocks.find(f=>f.tame)||null;
    // (the birds she keeps: the yard, the feeders, the roof)
    if(PGN.b){ for(const f of [pgnAdd(pl.x-34, pl.z+112, 13, 24, pl.y, true), pgnAdd(pl.x+62, pl.z+104, 9, 20, pl.y, true), pgnAdd(pl.x, pl.z, 17, 40, pl.top+1, true)]) f.lady=true; }
    { const x=DEAP.x; let z=DEAP.z; for(let i=0;i<40 && groundKind(x,z)!=='sea';i++) z-=5; z-=4;   // (he stands in the water, a step out from the edge of the marsh, over his ankles)
      const y=baseAt(x,z).y-2.5, M=makeDeacon(), hd=Math.atan2(DOT87.x-x, DOT87.z-z); M.root.position.set(x,y,z); M.root.rotation.y=hd; Q.root.add(M.root);
      Q.dea={M, x, y, z, hd, key:'road:dea', bank:'deacon', say:50, tone:'bird', speaking:false, called:0, idleT:8, near:false, still:0, pin:()=>[x, y+70, z]}; }
    if(fl){ const pg=(i,key)=>({ get x(){ return fl.L[i].x; }, get y(){ return fl.L[i].y; }, get z(){ return fl.L[i].z; }, key, say:14, tone:'bird', speaking:false, called:0, near:false, still:0 }); Q.pga=pg(0,'pgn:a'); Q.pgb=pg(1,'pgn:b'); }
    if(!ROAD.told){ const D=Q.dot; Q.far=true; D.x=pl.x+2; D.z=pl.z+116; D.y=groundAt(D.x,D.z); D.hd=0; D.fig.root.position.set(D.x,D.y,D.z); D.fig.root.rotation.y=0; } }
  // the Deacon: he fishes, which looks like standing; he tells whoever lands by him the way, whether the pigeons sent them or not
  function deaTick(dt, r, E, B, busy){ const Q=W.road, t=W.t, L=ROAD_TALK, m=ROAD.met, d=Math.hypot(r.x-E.x, r.z-E.z), vis=Math.hypot(camera.position.x-E.x, camera.position.z-E.z)<2600; E.M.root.visible=vis; if(!vis) return;
    bdTick(E.M, dt, {at:d<420 ? [r.x,r.y+6,r.z] : null, bank:'deacon', talking:E.speaking, listening:!!Q.talk && Q.talk.who==='dea' && !E.speaking});
    const near=B.mode!=='air' && !W.cover && d<96;
    if(near && !E.near && !Q.talk && !busy && t>E.still){ E.near=true; E.still=t+18; E.called=1; let l;
      if(!ROAD.guide && !ROAD.told) l=ROAD.heard ? L.deaMeet : L.deaMeet.map(x=>x[1]==='dea1' ? ['me','dea0'] : x);
      else if(ROAD.told && Q.far && !m.deaBack){ m.deaBack=1; l=L.deaBack; } else if(!ROAD.told){ E.sti=(E.sti||0)+1; l=L.deaStill[E.sti%L.deaStill.length]; } else l=[['dea',FRESH.pick(L.deaIdle)]];
      roadSave(); birdsReset(5); roadTalk(l, {who:'dea'}); }
    if(!near && d>160) E.near=false;
    if(!Q.talk && !busy && !birdsBusy() && !acSpeech.busy){ if(!E.called && d<700 && r.y<E.y+420 && t>6){ E.called=1; E.idleT=t+16; roadSay(E, L.deaCall[0][1], 3.4); } else if(d<300 && t>E.idleT){ E.idleT=t+22+14*Math.random(); roadSay(E, FRESH.pick(L.deaIdle), 3); } } }
  // her pigeons at the rail: no bread these three days. They call out; and to whoever lands among them they tell of the Lady
  function ladyPgnTick(dt, r, B, busy){ const Q=W.road, A=Q.pga, f=Q.fl, t=W.t, L=ROAD_TALK, m=ROAD.met; if(!A || !f || f.up || !Q.far) return; const d=Math.hypot(r.x-f.x, r.z-f.z), near=B.mode==='ground' && !W.cover && d<74;
    if(near && !A.near && !Q.talk && !busy && t>A.still){ A.near=true; A.still=t+18; let l=null;
      if(!ROAD.told){ if(!ROAD.heard) l=L.pgnTell; else { A.sti=(A.sti||0)+1; l=L.pgnStill[A.sti%L.pgnStill.length]; } } else if(!m.pgnThu){ m.pgnThu=1; l=L.pgnThu; }
      if(l){ if(CHAT.play) CHAT.play=null; roadSave(); birdsReset(5); roadTalk(l, {who:'pga'}); } }
    if(!near && d>150) A.near=false;
    if(!ROAD.heard && !ROAD.told && !A.called && !Q.talk && !busy && d<520 && r.y<f.y+320 && t>5 && !birdsBusy() && !acSpeech.busy){ A.called=1; roadSay(A, L.pgnCall[0][1], 3.6); mindLater(4.2, ()=>{ if(W.on && W.road===Q && !Q.talk && !acSpeech.busy && !birdsBusy()) roadSay(Q.pgb, L.pgnCall[1][1], 3); }); } }
  // on the wing, out and back: what the two of them make of it (ROAD_SAY.lady1 to lady5), each once, at the next quiet moment
  function roadFarTick(dt){ const Q=W.road; if(!Q || !Q.far || roadFound('now') || me().mode!=='air') return; const S=ROAD.seen, z=me().r.z, go=k=>{ if(S[k] || storyTalk()) return; S[k]=1; roadSave(); birdsWhen(ROAD_SAY[k], 14); };
    if(!ROAD.told){ if(ROAD.guide){ if(z<-14600) go('lady3'); else if(z<-10500) go('lady2'); } else if(ROAD.heard && z<-1500) go('lady1'); }
    else if(z>-14000 && z<-9000) go('lady4'); else if(z>-5200 && z<-1200) go('lady5'); }

  // ---- talking ----
  const ROAD_WHO=['dot','ray','ry','emil','cora','dea','pga','pgb'], roadAt=who=>{ const Q=W.road; return ROAD_WHO.includes(who) ? Q[who] : null; };
  function roadBread(n){ const D=W.road.dot; for(let i=0;i<(n||1);i++) mindLater(i*0.35, ()=>foodDrop(BREAD, D.x, D.y, D.z, 27, null, 'bread')); D.throwT=W.t; }
  const ROAD_DO={ bread:()=>roadBread(2), told:()=>{ if(ROAD.told) return; ROAD.told=1; roadSave(); hudJob(true); mindLater(3.6, ()=>{ if(W.on && Y87()) toast('★ There’s a tunnel under the boards','Where it hums. She gets her bread there. Six dollars a loaf.'); }); },
    heard:()=>{ if(ROAD.heard) return; ROAD.heard=1; roadSave(); hudJob(true); mindLater(3.4, ()=>{ if(W.on && Y87() && !ROAD.guide) toast('★ The Lady','She talks bird, the pigeons say. The Deacon knows where she lives: a white egret, in the meadows back of town.'); }); },
    guide:()=>{ if(ROAD.guide) return; ROAD.heard=1; ROAD.guide=1; roadSave(); hudJob(true); mindLater(3.4, ()=>{ if(W.on && Y87() && !ROAD.told) toast('★ Where the pines begin','Over the meadows, the way his bill points. A tin roof with every bird in the county on it.'); }); },
    clue:()=>{ if(ROAD.clue.dot) return; ROAD.clue.dot=1; roadSave(); hudJob(true); }, wind:()=>{ if(ROAD.clue.wind) return; ROAD.clue.wind=1; roadSave(); hudJob(true); mindLater(3.4, ()=>{ if(W.on && Y32() && !ROAD.organ) toast('★ It wants wind','Get down by the mouth of the big pipe and beat your wings.'); }); },
    walk:()=>{ const R=W.road.ray; ROAD.rayMet=1; roadSave(); R.st='walk'; R.wp=0; R.said=0; hudJob(true); }, lid:()=>{ DUMP.lidT=1; DUMP.shake=1; if(W.au) sfxBin(1); }, open:()=>{ ROAD.ray=1; W.road.ray.st='hold'; roadSave(); W.sights.nray=W.t; hudJob(true); hudSights(); toast('★ Ray’s door','Someplace everybody’s happy, he says. Over the side and in.'); } };
  // o: {walk: it goes on while they move about; open: nothing waits for the end of it}
  function roadTalk(lines, o){ const Q=W.road; Q.talk=Object.assign({lines, i:-1, t:0, b:null, over:0}, o||{}); if(!(o && o.open)) birdsReset(6); }
  function roadTalkTick(dt){ const Q=W.road, K=Q.talk; if(!K) return; K.t-=dt; if(K.t>0) return; if(K.b && acSpeech.owns(K.b) && K.over<4){ K.over+=dt; return; }
    for(;;){ K.i++; if(K.i>=K.lines.length){ Q.talk=null; for(const w of ROAD_WHO){ const P=roadAt(w); if(P){ P.speaking=false; if(w===K.who && P.idleT!=null) P.idleT=Math.max(P.idleT, W.t+12); } } if(K.done) K.done(); return; }
      const [who, a]=K.lines[K.i]; if(who==='do'){ ROAD_DO[a](); continue; }
      const P=roadAt(who), txt=who==='me' ? bl(a) : who==='mate' ? bm(a) : a, life=clamp(1.9+txt.length*0.05, 2.6, 6.4); K.over=0;
      for(const w of ROAD_WHO){ const q=roadAt(w); if(q) q.speaking=q===P; }
      if(P) K.b=roadSay(P, txt, life); else { const B=who==='me' ? me() : mate() || me(); K.b=say(B, txt, life); B.look=[me().r.x, me().r.z, 0]; }
      K.t=life+0.1; BT.t=Math.max(BT.t, 5); return; } }
  const roadSay=(P, txt, life)=>sayAt(()=>[P.x, P.y+(P.say||42), P.z], txt, life||3, P.tone||'ppl', P.key);

  // ---- each frame ----
  const roadFig=(P, dt, r, o)=>{ const f=P.fig, t=W.t, d=Math.hypot(r.x-P.x, r.z-P.z), h=f.head, want=d<420 ? clamp(wrapA(Math.atan2(r.x-P.x, r.z-P.z)-P.hd),-1.2,1.2) : Math.sin(t*0.3+P.x)*0.4;
    h.rotation.y+=(want-h.rotation.y)*Math.min(1,3.4*dt); h.rotation.x+=((d<420 ? clamp(Math.atan2(P.y+36-r.y, Math.max(20,d)),-0.6,0.5)*0.45 : 0)+(P.speaking ? Math.sin(t*5)*0.06 : 0)-h.rotation.x)*Math.min(1,4*dt);
    f.mouth.scale.y=P.speaking ? 1+1.6*Math.abs(Math.sin(t*12.4)) : 1; f.body.position.y=Math.sin(t*1.3+P.x)*0.2; f.root.visible=Math.hypot(camera.position.x-P.x, camera.position.z-P.z)<2600; return d; };
  function roadFolkTick(dt){ const Q=W.road; if(!Q) return; const B=me(), r=B.r, t=W.t, D=Q.dot, R=Q.ray, Y=Q.ry;
    dumpTick(dt); if(GATE.ph || IN.room){ if(Q.talk) Q.talk=null; return; } roadTalkTick(dt);
    const busy=!!(W.don && W.don.talk) || !!(W.finch && (W.finch.talk || W.finch.panel)) || !!TL.talk || TL.panel || W.cover, ground=B.mode==='ground' && !W.cover;
    if(Q.talk && !Q.talk.walk){ const P=roadAt(Q.talk.who); if(P && (B.mode==='air' || Math.hypot(r.x-P.x,r.z-P.z)>170)){ Q.talk=null; for(const w of ROAD_WHO){ const q=roadAt(w); if(q) q.speaking=false; } }
      else if(P){ if(ground){ W.camFocus=[P.x, P.y+22, P.z]; if(Math.abs(B.v)<1) r.head=wrapA(r.head+clamp(wrapA(Math.atan2(P.x-r.x, P.z-r.z)-r.head),-1,1)*2.2*dt); } } }
    { // Dottie: a crumb for somebody every few seconds
      const d=roadFig(D, dt, r), f=D.fig, a=f.arms[1], th=D.throwT!=null ? t-D.throwT : 9, near=ground && d<88, e=ERA();
      if(th>3.4+1.4*Math.sin(D.x+t*0.11)) D.throwT=t; a.rotation.x=th<0.35 ? -1.7*sm(0,0.35,th) : th<0.6 ? lerp(-1.7,-0.5,(th-0.35)/0.25) : -0.5; f.arms[0].rotation.x=-0.62; f.arms[0].rotation.z=0.1; if(D.speaking) a.rotation.x=-1.1+Math.sin(t*5.5)*0.3;
      if(near && !D.near && !Q.talk && !busy && t>D.still){ const L=ROAD_TALK, m=ROAD.met, k='dot'+e; let l=null;
        if(Y87()){ if(!ROAD.told){ ROAD.heard=ROAD.guide=1; l=L.dotMeet; } else if(ROAD.found.now && !m.dotBack){ m.dotBack=1; l=L.dotBack; } }
        else if(!m[k] || (Y32() && !ROAD.clue.dot)){ m[k]=1; l=TODAY() ? (roadFound() ? L.dotNow : L.dotNow.map(x=>x[1]==='dot8' ? ['me','dot11'] : x)) : W.era==='1927' ? L.dot27 : Y32() ? L.dot32 : CRASH() ? L.dot29 : L.dotbm; } else if(Y32() && !ROAD.organ && !m.dot32b){ m.dot32b=1; l=L.dot32b; }
        if(!l && (TODAY() || Y87())){ D.sti=(D.sti||0)+1; l=L.dotStill[(D.sti-1)%L.dotStill.length]; } else if(!l) l=[['dot',FRESH.pick(L.dotIdle)],['do','bread']];
        if(l){ roadSave(); roadTalk(l, {who:'dot'}); D.still=t+20; D.near=true; } }
      if(!near && d>150) D.near=false;
      if(!Q.talk && !busy && d<520 && r.y<D.y+320 && !birdsBusy() && !acSpeech.busy){ if(Y87() && !ROAD.told && !D.called && t>5){ D.called=1; roadSay(D, ROAD_TALK.dotCall[0][1], 4); D.idleT=t+14; }
        else if(t>D.idleT && d<300){ D.idleT=t+17+12*Math.random(); roadSay(D, FRESH.pick(Q.far ? ROAD_TALK.dotIdleFar : Y87() ? ROAD_TALK.dotIdle.concat(ROAD_TALK.dotIdle87) : ROAD_TALK.dotIdle), 3); } }
      // (smoke from her stove pipe)
      const pl=Q.place; if(pl && (pl.smokeT-=dt)<=0 && Math.hypot(camera.position.x-pl.x, camera.position.z-pl.z)<2400){ pl.smokeT=0.5; emit(pl.x+44, pl.top+32, pl.z-30, {color:0xd4d2cc, vx:5+3*Math.random(), vy:13+5*Math.random(), vz:2*(Math.random()-0.5), life:3.2, s0:3, s1:10, op:0.45}); } }
    if(Q.dea) deaTick(dt, r, Q.dea, B, busy); ladyPgnTick(dt, r, B, busy);
    if(R) rayTick(dt, r, R, ground, busy); if(Q.emil) emilTick(dt, r, Q.emil, ground, busy); if(Q.cora) coraTick(dt, r, Q.cora, ground, busy);
    if(Y){ const d=roadFig(Y, dt, r), f=Y.fig, near=ground && d<88; f.arms[1].rotation.x=Y.speaking ? -1.0+Math.sin(t*4)*0.2 : -0.15; f.arms[0].rotation.x=Y.speaking ? 0 : -0.15; f.arms[1].rotation.z=Y.speaking ? 0.4 : 0;
      if(near && !Y.near && !Q.talk && !busy && t>Y.still){ const m=ROAD.met, k=ROAD.rayMet && !m.ryKnow ? 'ryKnow' : !m.ryMeet && !ROAD.rayMet ? 'ryMeet' : null; Y.near=true; Y.still=t+20; if(k){ m[k]=1; roadSave(); roadTalk(ROAD_TALK[k], {who:'ry'}); } else roadTalk([['ry', FRESH.pick(ROAD_TALK.ryIdle)]], {who:'ry'}); }
      if(!near && d>150) Y.near=false; if(!Q.talk && !busy && d<260 && t>Y.idleT && !birdsBusy() && !acSpeech.busy){ Y.idleT=t+24+16*Math.random(); roadSay(Y, FRESH.pick(ROAD_TALK.ryIdle), 2.6); } } }
  // Mr. Vogel, by the mouth of his pipe (1932): he taps it and listens; he calls to them; he tells them what it wants; and once it has sung, he takes his cap off to them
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
    if(Q.st==='after'){ birdsSay(FRESH_OF(Q.F.after.filter(L=>!L.k || knows(L.k)).map(L=>L.L||L))); W.road.find=null; BT.t=Math.max(BT.t,14); if(W.era==='now' && !ROAD.seen.shut){ ROAD.seen.shut=1; roadSave(); birdsWhen(ROAD_SAY.pipeShut,12); } } }
  const FRESH_OF=L=>L[Math.floor(Math.random()*L.length)];
