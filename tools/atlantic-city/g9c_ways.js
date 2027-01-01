
  // ---------- THE WAYS BETWEEN THE YEARS: one hole in each year, in a place of its own, and each goes one way ----------
  // (The steward, 2026-12-23: "All the tunnels will be one way and in different locations but collectively allow the ability to get
  // to wherever you need to go"; the way back to 1987 "should be somewhere else, they'll have to figure it out some way".)
  // They run in a ring, and nothing goes back the way it came:
  //     1987   the old pipe on the sand (g4_now)                      -> the winter of 2027
  //     2027   the dumpster behind the dark Heron (g7b_road)          -> the summer of 1927
  //     1927   Augie's wardrobe trunk, on the Pelican's roof          -> September of 1929, the top of the market
  //     1929   the broker's safe, on the boards beside his board      -> July of 1932, the bottom of it
  //     1932   a thirty-two-foot organ pipe beside the big hall       -> home, out of a booth of flying coupons on the boards
  // The trunk starts to knock once they know a few people. The safe wants three dates, and they have to have been there for each:
  // the 3rd of September, the 29th of October, the 13th of November. Nobody tells them the last one. Dottie knows it is big and square and
  // has one note in it; the man who made the pipe knows what it smells of, and what it wants; and the wind is theirs to bring: three
  // beats of the wings at its mouth, and it speaks, and lights. (The great organ of the hall was built from 1929 and finished in
  // December of 1932; that a pipe of it lay outside that summer is the game's own.)
  // This file: the four new holes, the man, and what the holes do. The crawl itself is in g4_now (gateDrive).
  const WAY={ '1987':{via:'pipe', to:'now'}, now:{via:'dump', to:'1927'}, '1927':{via:'trunk', to:'1929'}, '1929':{via:'safe', to:'1932'}, '1932':{via:'organ', to:'1987'} };
  const TRK={ x:2446, z:-122 }, ORG={ x:-4009, z:8, w:30, len:250 }, CSB={ x:-4092, z:38, w:46, h:78 }, EMP={ x:-4058, z:26 }, SFE={ x:838, z:20, w:44, h:54, d:34 };
  const wayOpen=()=>Y87() ? !!ROAD.told : TODAY() ? !!ROAD.ray : W.era==='1927' ? !!ROAD.trunk : Y29() ? !!ROAD.safe : !!ROAD.organ;
  // where the hole of this year is, for the arrow and the map
  function wayPin(){ if(Y87()) return [PORT.x, (W.portal ? W.portal.y : 16)+20, PORT.z]; if(TODAY()) return DUMP.at ? [DUMP.at[0], DUMP.at[1]+DUMP.h+22, DUMP.at[2]] : [DUMP.x, 80, DUMP.z];
    return W.era==='1927' ? [TRK.x, (W.ways && W.ways.trunk ? W.ways.trunk.y : 460)+56, TRK.z] : Y29() ? [SFE.x, MAP.DECK_Y+SFE.h+14, SFE.z] : [ORG.x, MAP.DECK_Y+44, ORG.z]; }
  // the holes they know of in this year, by name (g6_map)
  function wayMap(){ const o=wayOpen(), L=[]; if(Y87()) L.push([PORT.x, PORT.z, o ? 'The glowing pipe' : 'An old pipe']); else if(TODAY()) L.push([PORT.x, PORT.z, 'The shut pipe']);
    else if(W.era==='1927'){ if(o) L.push([TRK.x, TRK.z, 'Augie’s big trunk']); } else if(Y29()){ if(o || ROAD.clue.safe) L.push([SFE.x, SFE.z, 'The broker’s safe']); } else if(o || ROAD.clue.wind) L.push([ORG.x, ORG.z, 'The big pipe']);
    return L; }

  // ---- a mouth to crawl into, or out of: where it is, which way it looks, the floor of it, and how deep they start ----
  function holeOf(via, out){ const Y=MAP.DECK_Y, Q=W.ways;
    if(via==='trunk') return {x:TRK.x, z:TRK.z, y:(Q && Q.trunk ? Q.trunk.y : 460)+2, hd:0, gk:'roof', s0:[-10,-16], hide:7, cam:[52,46,112], w:12};
    if(via==='safe') return {x:SFE.x, z:SFE.z, y:Y+5, hd:0, gk:'deck', s0:[-14,-24], hide:9, cam:[62,42,122], w:13};
    if(via==='organ') return out ? {x:CSB.x, z:CSB.z, y:Y+3, hd:0, gk:'deck', s0:[-20,-26], u0:[-9,9], up:1, cam:[74,44,150], w:14} : {x:ORG.x, z:ORG.z, y:Y+5, hd:0, gk:'deck', s0:[-24,-46], cam:[-66,46,124], w:14};
    return {x:PORT.x, z:PORT.z, y:W.portal ? W.portal.y : sandY(PORT.x,PORT.z), hd:0, gk:'sand', s0:[-24,-46], cam:[62,50,128], w:10}; }
  // (s: how far out of the mouth; u: how far to its side)
  const _hl=[0,0]; function holeLocal(M, x, z){ const dx=x-M.x, dz=z-M.z, s=Math.sin(M.hd), c=Math.cos(M.hd); _hl[0]=dx*s+dz*c; _hl[1]=dx*c-dz*s; return _hl; }

  // the light turning in a hole: the drainpipe's own swirl, flat across the mouth, in two colours and a bright one
  function waySwirl(G, key, geo, x, y, z, rx, ry, c1, c2, hi){ const v3=c=>'vec3('+c.map(q=>q.toFixed(2)).join(',')+')';
    const m=new T.Mesh(geo.translate(x,y,z), mat({key:'way-'+key, cel:false, fog:false, frag:`{
      vec2 q=vec2((vSW.x-(${(G.position.x+x).toFixed(1)}))/${rx.toFixed(1)}, (vSW.y-(${(G.position.y+y).toFixed(1)}))/${ry.toFixed(1)}); float r=length(q), a=atan(q.y,q.x);
      float s1=0.5+0.5*sin(a*3.0+r*11.0-uT*4.2), s2=0.5+0.5*sin(a*5.0-r*17.0+uT*6.5);
      vec3 c=mix(${v3(c1)}, ${v3(c2)}, s1); c=mix(c, ${v3(hi)}, smoothstep(0.72,1.0,s2)*0.75);
      c=mix(c, vec3(1.0,0.98,0.92), 1.0-smoothstep(0.0,0.3,r));
      diffuseColor.rgb=c*1.25; }`})); G.add(m); return m; }
  // and a faint column of it over the place, to be found by from the air
  function wayColumn(G, x, y, z, a, b, r0, r1){ const g=new T.CylinderGeometry(r1,r0,280,26,8,true).translate(0,140,0), p=g.attributes.position, c=new Float32Array(p.count*3);
    for(let i=0;i<p.count;i++){ const q=p.getY(i)/280, k=Math.pow(1-q,1.7)*(0.55+0.45*Math.max(0,Math.sin(Math.atan2(p.getZ(i),p.getX(i))*5))); for(let j=0;j<3;j++) c[i*3+j]=lerp(a[j],b[j],q)*k; }
    g.setAttribute('color', new T.BufferAttribute(c,3)); const m=new T.Mesh(g, new T.MeshBasicMaterial({color:0xffffff, vertexColors:true, transparent:true, opacity:0.3, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false})); m.position.set(x,y,z); G.add(m); return m; }

  // ---- 1927 and 1929: the wardrobe trunk, stood on its end against the Pelican's wall, with labels from everywhere ----
  function buildWardrobe(){ const x=TRK.x, z=TRK.z, y=groundAt(x, z), G=new T.Group(); G.name='acw-way-trunk'; G.position.set(x,y,z); add(G);
    const L1=0x7a3a2a, L2=0x5a2a20, BR=0xd8a040, w=32, h=48, d=24, P=[], bx=(a,b,c,X,Y,Z,col)=>P.push(pt(BOX(a,b,c), bwM(X,Y,Z,1), col));
    bx(w,h,1.6,0,h/2,-d,L1); bx(1.6,h,d,-w/2,h/2,-d/2,L1); bx(1.6,h,d,w/2,h/2,-d/2,L1); bx(w,1.6,d,0,0.9,-d/2,L2); bx(w,1.6,d,0,h-0.8,-d/2,L2);
    for(const s of [-1,1]) for(const yy of [2,h-2]) for(const zz of [-1.6,-d+0.6]) bx(3.4,3.4,3.4,s*(w/2-0.6),yy,zz,BR);   // (brass corners)
    for(const s of [-1,1]){ bx(0.6,h,2.4,s*(w/2+0.8),h/2,-d*0.35,0xc8a878); bx(0.6,h,2.4,s*(w/2+0.8),h/2,-d*0.75,0xc8a878); }   // (wooden slats)
    G.add(mobSolid(P));
    // its two doors, each hinged at its own side, with what Augie has stuck on them
    const doors=[-1,1].map(s=>{ const D=pivot(G, s*w/2, 0, 0), q=[ pt(BOX(w/2-0.3,h-1,2), bwM(-s*w/4,h/2,1,1), L1), pt(BOX(1.4,h-1,2.4), bwM(-s*(w/2-0.9),h/2,1.1,1), BR), pt(BOX(w/2-1,2,2.3), bwM(-s*w/4,h*0.36,1.1,1), 0xc8a878), pt(BOX(w/2-1,2,2.3), bwM(-s*w/4,h*0.74,1.1,1), 0xc8a878) ];
      const st=s<0 ? [[7,5,-0.12,h*0.86,0xe8d8a0,0xa3301f],[6,6,0.2,h*0.55,0x3a7a9a,0xf6eee0],[8,5,0.06,h*0.18,0xf0b040,0x2c3a6b]] : [[8,4.6,0.1,h*0.6,0xf6eee0,0x2f7a4a],[6,5,-0.2,h*0.22,0xc85a4a,0xf3e3c0]];
      for(const [a,b,r,Y,c1,c2] of st) q.push(pt(BOX(a,b,0.4), bwM(-s*w*0.24,Y,2.3,1,1,1,0,0,r), c1), pt(BOX(a*0.7,b*0.2,0.5), bwM(-s*w*0.24,Y+b*0.12,2.35,1,1,1,0,0,r), c2), pt(BOX(a*0.5,b*0.14,0.5), bwM(-s*w*0.24,Y-b*0.18,2.35,1,1,1,0,0,r), c2));
      D.add(mobSolid(q));
      if(s>0){ const t=new T.Mesh(new T.PlaneGeometry(12,6), mat({key:'trunklabel', cel:false, map:signTex('trunklabel','ATLANTIC CITY\nSEPT. 1929',{w:256,h:128,bg:'#e8d8a0',fg:'#a3301f',inner:'#2c3a6b'})})); t.position.set(-s*w*0.24,h*0.86,2.6); t.rotation.z=-0.08; D.add(t); }
      return D; });
    const lock=mobSolid([ pt(BOX(5,5.4,1.6), bwM(0,h*0.5,3.2,1), BR), pt(new T.TorusGeometry(1.7,0.5,6,12,Math.PI), bwM(0,h*0.5+2.6,3.2,1), 0x8a8e96), pt(BOX(0.8,1.8,1.8), bwM(0,h*0.5-0.4,3.3,1), 0x141016) ]); G.add(lock);
    // a rail of hangers in it, and the light at the back
    G.add(mobSolid([ pt(CYL(0.5,0.5,w-3,6), bwM(0,h-5,-d*0.5,1,1,1,0,0,Math.PI/2), 0x8a8e96) ].concat([-9,-5,6,10].map(q=>pt(BOX(0.5,2.4,8), bwM(q,h-6.6,-d*0.5,1,1,1,0,0.1*q,0), 0xc8a878)))));
    const sw=waySwirl(G, 'trunk', new T.PlaneGeometry(w-3,h-9), 0, h/2-2, -d*0.72, w*0.52, h*0.5, [0.95,0.72,0.3], [0.28,0.36,0.5], [1,0.96,0.8]);
    const col=wayColumn(G, 0, h, -d/2, [1,0.75,0.35], [0.5,0.55,0.8], 12, 24);
    hfBox(x-w/2+6, x+w/2-6, z-d, z-d+4, y+h, 1);
    return {G, x, y, z, doors, lock, sw, col, k:0, a:0, knockT:3, shake:0, puffT:0, pin:()=>[x,y+h+8,z]}; }

  // ---- 1932: the pipe of the great organ, on its side in the lane by the hall: thirty-two feet of sugar pine, and one note ----
  function buildOrganPipe(){ const x=ORG.x, z=ORG.z, y=MAP.DECK_Y, G=new T.Group(); G.name='acw-way-organ'; G.position.set(x,y,z); add(G);
    const w=ORG.w, n=ORG.len, t=2.6, y0=3.2, A=0xd09a5a, B=0xb8804a, IR=0x4a4a52, P=[], bx=(a,b,c,X,Y,Z,col)=>P.push(pt(BOX(a,b,c), bwM(X,Y,Z,1), col)), wood='{ float g=bwN(vec2(vSW.z*0.03, (vSW.x+vSW.y)*0.9)); diffuseColor.rgb*=0.82+0.3*g; diffuseColor.rgb=mix(diffuseColor.rgb, vec3(0.42,0.24,0.12), smoothstep(0.62,0.9,bwN(vec2(vSW.z*0.012+3.0, (vSW.x-vSW.y)*0.5)))*0.4); vec2 q=abs(vec2(vSW.x-('+x.toFixed(1)+'), vSW.y-'+(y+y0+w/2-t/2).toFixed(1)+')); if(max(q.x,q.y)<'+(w/2-t+0.12).toFixed(2)+') diffuseColor.rgb*=mix(0.62, 0.1, smoothstep(1.0, 42.0, '+z.toFixed(1)+'-vSW.z)); }';
    const Q=[]; const wd=(a,b,c,X,Y,Z,col)=>Q.push({g:new T.BoxGeometry(a,b,c), m:bwM(X,Y,Z,1), c:col});
    wd(w,t,n,0,y0,-n/2,B); wd(w,t,n,0,y0+w-t,-n/2,A); for(const s of [-1,1]) wd(t,w,n,s*(w/2-t/2),y0+w/2-t/2,-n/2,s<0 ? A : B);
    wd(w,w,t,0,y0+w/2-t/2,-n,B);
    G.add(solid(bwMerge(Q), 0xffffff, {key:'organwood', frag:wood}));
    for(const k of [0.02,0.27,0.52,0.77,0.97]) for(const [a,b,X,Y] of [[w+1.4,1.2,0,y0+w-t/2],[w+1.4,1.2,0,y0-t/2],[1.2,w+1,-w/2-0.2,y0+w/2-t/2],[1.2,w+1,w/2+0.2,y0+w/2-t/2]]) bx(a,b,4,X,Y,-n*k-2,IR);   // (iron straps)
    // the far end is the foot of it: the block, the lip it speaks with, the toe the wind goes in at
    bx(w*0.72,7,2.4,0,y0+w+1,-n+34,0x2a2028); bx(w*0.8,2.4,6,0,y0+w+1.4,-n+27,A); P.push(pt(CYL(5,3.4,16,12), bwM(0,y0+w*0.4,-n-9,1,1,1,Math.PI/2,0,0), B));
    for(const zz of [-26,-n*0.5,-n+26]) { const g=zz>-18 ? 0 : MAP.TOWN_Y-y; for(const s of [-1,1]) bx(4,y0-g-1.2,5,s*w*0.36,(y0+g)/2-0.8,zz,0x8a6a48); bx(w+10,3,6,0,y0-2.6,zz,0x8a6a48); }   // (on trestles: the lane is a step lower than the boards)
    G.add(mobSolid(P));
    // stencilled on its side, toward the boards from the Marigold's end; and a card tied to the mouth
    const st=new T.Mesh(new T.PlaneGeometry(96,17), mat({key:'organstencil', cel:false, map:signTex('organstencil','LOW C • 32 FEET',{w:1024,h:180,bg:'#c8935a',fg:'#3a2418',font:'Anton'})})); st.position.set(w/2+0.9, y0+w/2, -74); st.rotation.y=Math.PI/2; G.add(st);
    const cd=new T.Mesh(new T.PlaneGeometry(13,8), mat({key:'organcard', cel:false, map:signTex('organcard','NO WIND\nYET',{w:256,h:158,bg:'#f3e3c0',fg:'#a3301f'})})); cd.position.set(-4, y0+w+4.6, 0.6); cd.rotation.z=0.06; G.add(cd);
    const sw=waySwirl(G, 'organ', new T.PlaneGeometry(w-2*t,w-2*t), 0, y0+w/2-t/2, -9, w*0.42, w*0.42, [1,0.22,0.68], [0.1,0.85,0.95], [1,1,0.6]);
    const dk=new T.Mesh(new T.PlaneGeometry(w-2*t,w-2*t).translate(0,y0+w/2-t/2,-60), new T.MeshBasicMaterial({color:0x1a0f12})); G.add(dk);
    const col=wayColumn(G, 0, y0+w, -14, [1,0.35,0.75], [0.2,0.8,1], 13, 26);
    hfBox(x-w/2+4, x+w/2-4, z-n, z-26, y+y0+w-t/2, 1);
    return {G, x, y, z, sw, col, card:cd, k:0, wind:0, windT:-99, n:0, humT:0, puffT:0, pin:()=>[x,y+w+10,z]}; }

  // ---- 1987: the Cash Storm, a glass booth of coupons in a gale outside the Marigold. They come out of it, and nobody is surprised ----
  function buildCashBooth(){ const x=CSB.x, z=CSB.z-CSB.w/2, y=MAP.DECK_Y, w=CSB.w, h=CSB.h, G=new T.Group(); G.name='acw-way-booth'; G.position.set(x,y,z); add(G);
    const P=[], GD=0xf0b83a, PK=0xff3aa0, bx=(a,b,c,X,Y,Z,col)=>P.push(pt(BOX(a,b,c), bwM(X,Y,Z,1), col));
    bx(w+5,3,w+5,0,1.5,0,0x2a1c3a); for(const s of [-1,1]) for(const q of [-1,1]) bx(3,h-20,3,s*w/2,(h-20)/2+3,q*w/2,GD); bx(w+5,3,w+5,0,h-16,0,GD); bx(w+9,20,w+9,0,h-4,0,PK); bx(w+11,2,w+11,0,h+6.6,0,GD); bx(w+11,2,w+11,0,h-14.6,0,GD);
    P.push(pt(CYL(11,14,9,16), bwM(0,h+11,0,1), 0xc8ccd4), pt(CYL(8,8,3,16), bwM(0,h+16,0,1), 0x5a5e66));   // (the blower, on the roof)
    G.add(mobSolid(P));
    const sg=(ry,Z)=>{ const m=new T.Mesh(new T.PlaneGeometry(w+7,17), mat({key:'cashstorm', cel:false, map:signTex('cashstorm','CASH STORM',{w:512,h:160,bg:'#ff3aa0',fg:'#fff36a',font:'Anton'})})); m.rotation.y=ry; m.position.set(Math.sin(ry)*(w/2+4.8),h-4,Math.cos(ry)*(w/2+4.8)); G.add(m); }; for(let k=0;k<4;k++) sg(k*Math.PI/2);
    const fl=new T.Mesh(new T.PlaneGeometry(w-6,8), mat({key:'cashstorm2', cel:false, map:signTex('cashstorm2','30 SECONDS • GRAB WHAT YOU CAN',{w:512,h:100,bg:'#141016',fg:'#6fe8ff',font:'Anton'})})); fl.position.set(0,7.5,w/2+2.2); G.add(fl);
    // the panes: three that stay, and the door, hinged at its left
    const pane=new T.MeshBasicMaterial({color:0xbfeaf6, transparent:true, opacity:0.2, depthWrite:false, side:T.DoubleSide}), pg=()=>new T.PlaneGeometry(w-3,h-22).translate(0,(h-22)/2+3.5,0);
    for(let k=1;k<4;k++){ const m=new T.Mesh(pg(), pane); m.rotation.y=k*Math.PI/2; m.position.set(Math.sin(k*Math.PI/2)*w/2,0,Math.cos(k*Math.PI/2)*w/2); G.add(m); }
    const door=pivot(G,-w/2+1.5,0,w/2), dm=new T.Mesh(pg().translate((w-3)/2,0,0), pane); door.add(dm); door.add(mobSolid([ pt(BOX(1,h-22,1), bwM(w-3,(h-22)/2+3.5,0,1), GD), pt(BOX(1,9,1.6), bwM(w-7,34,1,1), 0xc8ccd4) ]));
    // the coupons, going round: two swarms, one each way
    const r=bwRnd(0xCA54), sw=[0,1].map(s=>{ const L=[]; for(let i=0;i<22;i++){ const a=r()*6.283, q=6+r()*13; L.push({g:new T.BoxGeometry(6.4,0.18,3), m:bwM(Math.sin(a)*q, 8+r()*(h-34), Math.cos(a)*q, 1,1,1, r()*3,r()*6,r()*3), c:[0x7cc88a,0x9ad8a0,0xf0f0d8,0x7cc88a,0xf8d86a][i%5]}); } const m=mobSolid(L); G.add(m); return m; });
    hfBox(x-w/2+4, x+w/2-4, z-w/2+4, z+w/2-4, y+h+8, 1); W.booth=[x, y+h+20, z];
    return {G, x, y, z, door, sw, a:0, out:0, sayT:6, humT:0}; }

  // ---- the man who made the pipe: Mr. Emil Vogel, in a leather apron, who hears everything as a note ----
  const makeEmil=()=>makeFolk({as:{k:'emil', c1:0xe8e0d0, c2:0x4a4238, c3:0x7a4e2c, hr:0xd8d2c8, sk:0xf0c8a8, age:3, vig:2, drive:'R', grip:[0,.95], who:'emil'}});

  // ---------- all of it, for this year ----------
  function buildWays(){ const Q=W.ways={ trunk:null, safe:null, organ:null, booth:null, emil:null }; W.booth=null;
    if(!NOW()) Q.trunk=buildWardrobe(); if(LATER()) Q.safe=buildSafe(); if(Y32()) Q.organ=buildOrganPipe(); if(Y87()) Q.booth=buildCashBooth();
    wayLook(0, true); }

  // ---- how they look: the light in a hole that is open; the trunk's doors; the booth's ----
  const wayGoing=v=>GATE.ph && GATE.via===v;
  function wayLook(dt, snap){ const Q=W.ways; if(!Q) return; const t=W.t, e=(k,to,r)=>snap ? to : k+(to-k)*Math.min(1,dt*r);
    if(Q.trunk){ const P=Q.trunk, going=wayGoing('trunk'), on=going ? 1 : W.era==='1927' && ROAD.trunk ? 1 : 0, out=going && GATE.ph==='out';
      P.k=e(P.k, on, 2.6); P.a=e(P.a, going ? (out && GATE.t>2.4 ? 0 : 1) : on ? 0.5 : 0, going ? 5 : 2.4); P.sw.visible=P.k>0.03; P.col.visible=P.k>0.03 && W.era==='1927'; P.col.material.opacity=P.k*(0.09+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1)); P.lock.visible=P.a<0.03;
      const j=P.shake>0 ? Math.sin(t*46)*0.02*P.shake : 0; P.shake=Math.max(0,P.shake-dt*2.4); P.doors[0].rotation.y=-2.0*P.a+j*2; P.doors[1].rotation.y=2.0*P.a-j*2; P.G.rotation.z=j*0.7; }
    if(Q.safe){ const P=Q.safe, going=wayGoing('safe'), on=going || (Y29() && ROAD.safe) ? 1 : 0, out=going && GATE.ph==='out'; P.k=e(P.k, on, 2.2); P.a=e(P.a, going ? (out && GATE.t>2.4 ? 0 : 1) : on ? 0.62 : 0, going ? 4 : 1.7); P.door.rotation.y=-1.95*P.a; P.sw.visible=P.k>0.03; P.col.visible=P.k>0.03 && Y29(); P.col.material.opacity=P.k*(0.1+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1));
      P.turn+=((P.want||0)-P.turn)*Math.min(1,dt*3.2); P.dial.rotation.z=P.turn; const lit=Y29() ? ROAD.safe ? 3 : ROAD.clue.safe|0 : 0; P.lamps.forEach((m,i)=>{ m.visible=i<lit; }); }
    if(Q.organ){ const P=Q.organ; P.k=e(P.k, ROAD.organ || wayGoing('organ') ? 1 : 0, 1.6); P.sw.visible=P.col.visible=P.k>0.03; P.card.visible=P.k<0.03; P.col.material.opacity=P.k*(0.1+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1)); }
    if(Q.booth){ const P=Q.booth, out=wayGoing('organ'); P.a=e(P.a, out && !(GATE.ph==='out' && GATE.t>2.5) ? 1 : 0, 6); P.door.rotation.y=-1.9*P.a; const v=out ? 2.4 : 1; P.sw[0].rotation.y+=dt*3.1*v; P.sw[1].rotation.y-=dt*2.3*v; P.sw[0].position.y=Math.sin(t*2.3)*3; P.sw[1].position.y=Math.sin(t*1.7+2)*3; } }

  // ---- the wind: every beat of the wings at the pipe's mouth is a breath in it. Three, and it speaks ----
  function wayFlap(B){ const P=W.ways && W.ways.organ; if(!P || GATE.ph || W.cover || IN.room) return; const r=B.r, d=Math.hypot(r.x-ORG.x, r.z-(ORG.z+26)); if(d>78 || r.z<ORG.z-6 || r.y>MAP.DECK_Y+90) return;
    if(W.t-P.flapT<0.16) return; P.flapT=W.t; if(W.t-P.windT>6) P.wind=0; P.windT=W.t;
    for(let i=0;i<5;i++) emit(ORG.x+(Math.random()-0.5)*20, MAP.DECK_Y+8+Math.random()*20, ORG.z+4, {color:0xd8b88a, vx:(Math.random()-0.5)*18, vy:6+Math.random()*10, vz:(ROAD.organ ? 20 : -10)+Math.random()*22, life:0.9+Math.random()*0.6, s0:3, s1:6, op:0.6});
    if(ROAD.organ){ if(W.t-(P.noteT||-9)>1.4){ P.noteT=W.t; sfxOrgan(0.7); } return; }
    P.wind++; sfxOrgan(0.3+0.25*P.wind);
    if(P.wind<3){ hint(P.wind===1 ? 'It breathed. More wind!' : 'It’s humming. Once more!'); return; }
    ROAD.organ=1; ROAD.clue.wind=1; roadSave(); W.sights.organ=W.t; hudSights(); hudJob(true); burst(ORG.x, MAP.DECK_Y+20, ORG.z+6, 0xff5ab4, 26, 70, 1, 5); burst(ORG.x, MAP.DECK_Y+20, ORG.z+6, 0x6fe8ff, 18, 60, 1, 4);
    toast('★ The big pipe speaks','One note, so low the windows shake, and a light comes on inside it. It smells like hair spray.'); GATE.coolT=Math.max(GATE.coolT||0, W.t+1.2); mindLater(1.2, ()=>{ if(W.on && Y32()) birdsWhen(ROAD_SAY.organLit, 8); }); }
  // ---- the safe: a black office safe as tall as a man's chest, its feet on the boards; three lamps over the dial. In 1932 the same one, rusted, with apples on it ----
  function buildSafe(){ const x=SFE.x, z=SFE.z, y=MAP.DECK_Y, G=new T.Group(); G.name='acw-way-safe'; G.position.set(x,y,z); add(G);
    const w=SFE.w, h=SFE.h, d=SFE.d, old=Y32(), BK=old ? 0x5a3a2e : 0x20242c, B2=old ? 0x7a4a34 : 0x2e343e, GD=old ? 0x9a6a3a : 0xe0b040, IN_=0x6a2a2a, P=[], bx=(a,b,c,X,Y,Z,col)=>P.push(pt(BOX(a,b,c), bwM(X,Y,Z,1), col));
    bx(w,h-4,2.4,0,h/2+2,-d,BK); for(const s of [-1,1]) bx(5,h-4,d,s*(w/2-2.5),h/2+2,-d/2,BK); bx(w,5,d,0,6.5,-d/2,BK); bx(w,5,d,0,h-2.5,-d/2,BK); bx(w+3,2.4,d+3,0,h+0.8,-d/2,B2); bx(w+3,2.4,d+3,0,4.4,-d/2,B2);
    bx(w-10,0.8,d-6,0,h*0.56,-d*0.62,IN_); for(const s of [-1,1]) for(const q of [-4,-d+4]) P.push(pt(CYL(2.6,2.6,3,12), bwM(s*(w/2-6),2,q,1,1,1,0,0,Math.PI/2), 0x141418));   // (a shelf in it, and its four wheels)
    G.add(mobSolid(P));
    const door=pivot(G,-w/2+4.6,0,0.6), dw=w-9.6, D=[ pt(BOX(dw,h-14,4.6), bwM(dw/2,h/2+1.6,0,1), BK), pt(BOX(dw-5,h-20,0.8), bwM(dw/2,h/2+1.6,2.6,1), B2), pt(BOX(1.8,7,1.6), bwM(dw-5,h*0.36,3.4,1), GD), pt(BOX(7,1.8,1.6), bwM(dw-7.6,h*0.36,4,1), GD) ];
    for(const [X,Y,a,b] of [[dw/2,h-9.2,dw-7,0.7],[dw/2,12.4,dw-7,0.7],[3.4,h/2+1.6,0.7,h-22],[dw-3.4,h/2+1.6,0.7,h-22]]) D.push(pt(BOX(a,b,0.5), bwM(X,Y,3.1,1), GD));   // (the gold line round it)
    for(const s of [0.3,0.7]) D.push(pt(CYL(1.3,1.3,7,10), bwM(-0.6,h*s,1.4,1), GD)); door.add(mobSolid(D));
    const dial=pivot(door, dw/2, h*0.56, 3.4), DL=[ pt(CYL(6,6.6,1.6,24), bwM(0,0,0.6,1,1,1,Math.PI/2,0,0), GD), pt(CYL(2.4,2.8,3.4,14), bwM(0,0,2,1,1,1,Math.PI/2,0,0), 0xf0e0b0) ]; for(let i=0;i<12;i++){ const a=i/12*6.2832; DL.push(pt(BOX(0.5,i%3 ? 1 : 1.8,0.4), bwM(Math.sin(a)*4.9,Math.cos(a)*4.9,1.5,1,1,1,0,0,-a), 0x141018)); } dial.add(mobSolid(DL));
    const lamps=[-1,0,1].map(i=>{ const m=new T.Mesh(new T.SphereGeometry(1.7,10,8), new T.MeshBasicMaterial({color:0x8affa0, fog:false})); m.position.set(dw/2+i*6, h*0.76, 3.6); door.add(m); door.add(mobSolid([ pt(CYL(2.2,2.2,0.8,12), bwM(dw/2+i*6,h*0.76,3,1,1,1,Math.PI/2,0,0), GD) ])); return m; });
    const nm=new T.Mesh(new T.PlaneGeometry(w-1,6.4), mat({key:'safename'+(old?32:29), cel:false, map:signTex('safename'+(old?32:29), old ? 'APPLES 5¢' : 'TWILLEY & CRUMB',{w:512,h:78,bg:old ? '#efe2c4' : '#20242c',fg:old ? '#a3301f' : '#e0b040'})})); nm.position.set(0,h+6.4,-2); nm.rotation.x=-0.06; G.add(nm); G.add(mobSolid([ pt(BOX(w,7.4,1), bwM(0,h+6.2,-2.8,1), old ? 0x8a6a48 : 0x20242c) ]));
    if(old){ const A=[], r=bwRnd(0x1932); A.push(pt(BOX(w-4,1.4,d-7), bwM(0,h+2.8,-d/2-1,1), 0x8a6a48)); for(let i=0;i<5;i++) for(let j=0;j<3;j++) if(r()<0.86) A.push(pt(SPH(3.1,10), bwM(-15+i*7.4+r(),h+6,-9.5-j*7.2+r(),1,0.92,1), r()<0.7 ? 0xc02a26 : 0x9a9a3a)); G.add(mobSolid(A)); }
    const sw=waySwirl(G, 'safe', new T.PlaneGeometry(w-10,h-13), 0, h/2+1.6, -d*0.8, w*0.42, h*0.45, [0.4,0.95,0.6], [0.85,0.62,0.2], [1,1,0.75]);
    const col=wayColumn(G, 0, h, -d/2, [0.5,1,0.6], [0.9,0.75,0.35], 13, 26);
    hfBox(x-w/2+5, x+w/2-5, z-d, z-d+5, y+h, 1);
    return {G, x, y, z, door, dial, lamps, sw, col, k:0, a:0, turn:0, want:0, puffT:0, humT:0, tryT:-99, pin:()=>[x,y+h+12,z]}; }
  // the three dates, and what each does. They have to have come to the day: the top of the market, its worst day, and the day it was over
  const SAFE_DAYS=['09-03','10-29','11-13'], safeDue=n=>n<3 && !!CAL.day && CAL.day[0]>=SAFE_DAYS[n];
  function safeTry(P){ const n=ROAD.clue.safe|0, C=ROAD.clue; P.tryT=W.t; if(!safeDue(n)){ if(W.t-(P.noT||-99)>40){ P.noT=W.t; P.want+=1.1; sfxDial(1); birdsSay(ROAD_SAY.safeWait); } return; }
    let k=n; const L=[ROAD_SAY.safeClick1, ROAD_SAY.safeClick2, ROAD_SAY.safeOpen]; while(k<3 && safeDue(k)){ k++; } C.safe=k; P.want+=2.6*(k-n); sfxDial(k-n+1); roadSave(); hudJob(true);
    if(k<3){ birdsSay(k===1 && !n ? ROAD_SAY.safe0.concat(L[0]) : L[k-1]); toast('★ '+['','One number','Two numbers'][k]+' of three', k===1 ? 'September 3. The best day there ever was. The safe wants two more.' : 'October 29. The worst day. The safe wants one more.'); return; }
    ROAD.safe=1; roadSave(); W.sights.safe=W.t; hudSights(); GATE.coolT=Math.max(GATE.coolT||0, W.t+3); burst(P.x,P.y+30,P.z+6,0x8affa0,22,60,1,4); if(W.au) sfxChime(); birdsSay(ROAD_SAY.safeOpen); toast('★ The safe is open','September 3, October 29, November 13. The best day, the worst day, and the day it was over. There’s nothing in it but a light.'); hudJob(true); }
  function sfxDial(n){ if(!sfxOK()) return; const o=W.au.out, t=actx.currentTime; for(let i=0;i<n*5;i++) hit(o,t+i*0.07,0.02,0.05,2600,'bandpass'); hit(o,t+n*0.36,0.08,0.16,420,'bandpass'); note(o,'triangle',196,t+n*0.36,0.12,0.06,{slide:120}); }
  function sfxOrgan(k){ if(!sfxOK()) return; const o=W.au.out, t=actx.currentTime, d=0.9+1.9*k; for(const [f,v] of [[32.7,0.12],[65.4,0.12],[98.1,0.05],[130.8,0.075],[196.2,0.03],[261.6,0.03],[392.4,0.012]]) note(o,f<80 ? 'triangle' : 'sine',f,t,d,v*k,{att:0.16,vib:f>90}); hit(o,t,0.5,0.03*k,480,'bandpass'); }
  function sfxKnock(k){ if(!sfxOK() || k<=0.02) return; const o=W.au.out, t=actx.currentTime; for(const q of [0,0.17,0.42]){ hit(o,t+q,0.09,0.2*k,260,'bandpass'); note(o,'triangle',118,t+q,0.13,0.14*k,{slide:74}); } }

  // ---------- each frame ----------
  function waysTick(dt){ const Q=W.ways; if(!Q) return; wayLook(dt); if(!W.birds.length) return; const B=me(), r=B.r, t=W.t;
    const M=Y87() || TODAY() || !wayOpen() ? null : holeOf(WAY[W.era].via), free=!GATE.ph && !W.cover && !IN.room;
    const puff=(P, cs, x, y, z)=>{ P.puffT-=dt; if(P.puffT<=0 && Math.hypot(r.x-x,r.z-z)<1800){ P.puffT=0.18+Math.random()*0.14; emit(x+(Math.random()-0.5)*18, y+4+Math.random()*16, z+3, {color:cs[Math.floor(Math.random()*cs.length)], vx:(Math.random()-0.5)*8, vy:18+Math.random()*24, vz:5+Math.random()*8, life:1.5+Math.random(), s0:3.4, s1:0.5, op:0.9}); } };
    // the trunk: it knocks when it has something to say, and Augie explains
    if(Q.trunk && free && W.era==='1927'){ const P=Q.trunk, d=Math.hypot(r.x-P.x, r.y-P.y-20, r.z-P.z), n=ROAD.trunk;
      P.knockT-=dt; if(P.knockT<=0){ P.knockT=n ? (roadFound('1929') ? 24 : 5.5)+4*Math.random() : 40; if(n){ P.shake=1; sfxKnock(clamp(1.05-d/2600,0,1)*(roadFound('1929') ? 0.4 : 1)); } }
      if(n){ if(P.k>0.4) puff(P, [0xffc868,0xd8c8a0,0x9ab0d8], P.x, P.y, P.z);
        if(!ROAD.seen.aug27 && W.don && !W.don.talk && B.mode==='ground' && d<118 && !birdsBusy()){ ROAD.seen.aug27=1; roadSave(); birdsReset(6); talk(augSays(AUG_TALK.trunk)); } }
      else if(B.mode==='ground' && d<46 && !ROAD.seen.trunk0 && !birdsBusy()){ ROAD.seen.trunk0=1; roadSave(); birdsSay(ROAD_SAY.trunk0); } }
    else if(Q.trunk && free && B.mode==='ground' && !ROAD.seen.trunk29 && roadFound() && Math.hypot(r.x-Q.trunk.x, r.z-Q.trunk.z)<56 && Math.abs(r.y-Q.trunk.y)<40 && t>(GATE.coolT||0)+6 && !birdsBusy()){ ROAD.seen.trunk29=1; roadSave(); birdsSay(ROAD_SAY.trunkShut); }
    // the safe: on their feet in front of it, the dial turns for them, if the day has come
    if(Q.safe && free && Y29()){ const P=Q.safe, d=Math.hypot(r.x-P.x, r.z-P.z-16); if(ROAD.safe){ if(P.k>0.4) puff(P, [0x8affa0,0xf0d060,0xc8ffd8], P.x, P.y+4, P.z); P.humT-=dt; if(P.humT<=0 && d<420){ P.humT=2.3; sfxHum(1-d/420); } }
      else if(roadFound() && B.mode==='ground' && d<44 && Math.abs(B.v)<30 && t-P.tryT>7 && !birdsBusy() && !storyTalk() && !MKP.panel) safeTry(P); }
    else if(Q.safe && free && Y32() && B.mode==='ground' && !ROAD.seen.safe32 && roadFound() && Math.hypot(r.x-SFE.x, r.z-SFE.z-14)<60 && t>(GATE.coolT||0)+6 && !birdsBusy()){ ROAD.seen.safe32=1; roadSave(); birdsSay(ROAD_SAY.safeShut); }
    // the pipe: a hum when the sea wind blows; the light, once it has spoken
    if(Q.organ){ const P=Q.organ, d=Math.hypot(r.x-P.x, r.z-P.z); P.humT-=dt; if(free && P.humT<=0 && d<520){ P.humT=ROAD.organ ? 3.2 : 6+3*Math.random(); sfxOrgan((1-d/520)*(ROAD.organ ? 0.3 : 0.16)); }
      if(ROAD.organ && P.k>0.4) puff(P, [0xff6ac0,0x6fe8ff,0xfff36a], P.x, P.y+4, P.z);
      if(free && !ROAD.organ && d<150 && r.z>ORG.z-30 && t-(P.hintT||-99)>12){ P.hintT=t; hint(ROAD.clue.wind ? (B.mode==='ground' ? 'Beat your wings at it: Flap, three times' : 'Get down by its mouth and beat your wings') : 'A wooden pipe as big as a truck. Something hums in it.'); } }
    if(Q.booth){ const P=Q.booth, d=Math.hypot(r.x-P.x, r.z-P.z); P.humT-=dt; if(free && P.humT<=0 && d<260 && sfxOK()){ P.humT=1.1; hit(W.au.out, actx.currentTime, 1.5, 0.018*(1-d/260), 620, 'bandpass'); } }
    if(!M || !free || t<=(GATE.coolT||0)) return;
    // in they go: on their own feet, into the mouth
    const L=holeLocal(M, r.x, r.z), s=L[0], u=L[1], via=WAY[W.era].via, owed=donHot();   // (a favor owed to the Don is done first: nobody leaves the year with his errand half run)
    if(!owed && B.mode==='ground' && Math.abs(u)<M.w && s<9 && s>-26 && Math.abs(r.y-HOVER_H-M.y)<14 && !(W.don && W.don.talk)){ gateStart(via); return; }
    if(owed){ if(s>-26 && s<150 && Math.abs(u)<120 && Math.abs(r.y-M.y)<200 && t-(Q.hintT||-99)>9){ Q.hintT=t; hint(W.don.stage==='hat' ? 'First the Don’s favor: the hat off the man in gray' : 'First the Don’s favor: the hat goes up to him'); } return; }
    if(s>0 && s<150 && Math.abs(u)<120 && Math.abs(r.y-M.y)<200 && t-(Q.hintT||-99)>9){ Q.hintT=t; const w=via==='trunk' ? 'the trunk' : via==='safe' ? 'the safe' : 'the big pipe'; hint(B.mode==='air' ? (isTouch ? 'Land by '+w+': Land' : 'Land by '+w+': E') : isTouch ? 'Walk into '+w+': push the stick up' : 'Walk into '+w+': W'); } }

  // ---- what is said on coming out ----
  const augSays=L=>L.map(([w,x])=>w==='me' ? ['me',()=>bl(x)] : w==='mate' ? ['mate',()=>bm(x)] : [w,x]);
  function wayArrived(via){ if(via==='trunk' && Y29() && W.don && !W.don.talk && !ROAD.seen.aug29){ ROAD.seen.aug29=1; roadSave(); talk(augSays(AUG_TALK.back)); }
    if(via==='organ' && Y87()){ const P=W.ways.booth; if(P) burst(P.x, P.y+30, P.z+34, 0x9ad8a0, 24, 60, 1.2, 5);
      if(!ROAD.seen.booth){ ROAD.seen.booth=1; ROAD.loop=1; roadSave(); mindLater(1.4, ()=>{ if(W.on && Y87()) birdsSay(ROAD_SAY.booth); }); mindLater(24, ()=>{ if(W.on && Y87()) birdsWhen(ROAD_SAY.loop, 20); }); return true; } }
    return false; }
