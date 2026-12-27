
  // ---------- LOW TIDE PAWN & COIN: today, a pawn shop on the boards right over the pipe ----------
  // Everything the two of them carry out of 1927 is old over here: the nickels and dimes off the boards, the Don's big
  // paper money, a gold watch off a roof. The woman behind the counter buys it for collector money, in today's dollars
  // (the coins of 1927 were silver, all but the nickel, and these look as good as new; the bills are the big kind, from
  // before the smaller ones came out in July 1929). She doesn't speak bird. She talks to them the way people talk to cats,
  // and pays them anyway. And in each of the three old buildings, in 1927, somebody has left something behind.
  // The shop, its name and the woman are the game's own, and so are the prices.
  const PAWNP={ x:745 };   // (the pipe's mouth is at x 760: the shop is the first one along from here that is nobody else's)
  const PAWN_SIGN=['LOW TIDE PAWN & COIN', {bg:'#17382c', fg:'#f0c050', inner:'#f0c050'}];
  const PW={ W:110, D:200, H:104, CZ:150, NZ:174 };   // the room's half-width, depth, ceiling; the counter's line; where she stands
  const PAWN={ panel:false };
  const PWR=inRoom('pawn', 10000, -40000, { title:()=>'Low Tide Pawn & Coin', line:()=>'Gold, coins and antiques, bought and sold', fog:[0x3a3026,500,2400], bg:0x3a3026, cam:0.64, vk:0.5 });

  PWR.make=function(R){
    const G=R.grp, w=PW.W, D=PW.D, H=PW.H, CZ=PW.CZ, F=[];
    rv(R, ibox(0,D/2,w,D/2,-2,H)); rs(R, ibox(0,D/2,w+4,D/2+4,-10,0));
    // the floor of little black and white tiles, a pressed-tin ceiling, the walls green to the dado and cream above
    const C=0xf0e4c8, P=[{g:new T.PlaneGeometry(2*w,D), m:bwM(0,0,D/2,1,1,1,-Math.PI/2,0,0), c:C}, {g:new T.PlaneGeometry(2*w,D), m:bwM(0,H,D/2,1,1,1,Math.PI/2,0,0), c:C},
      {g:new T.PlaneGeometry(D,H), m:bwM(-w,H/2,D/2,1,1,1,0,Math.PI/2,0), c:C}, {g:new T.PlaneGeometry(D,H), m:bwM(w,H/2,D/2,1,1,1,0,-Math.PI/2,0), c:C},
      {g:new T.PlaneGeometry(2*w,H), m:bwM(0,H/2,0,1), c:C}, {g:new T.PlaneGeometry(2*w,H), m:bwM(0,H/2,D,1,1,1,0,Math.PI,0), c:C}];
    G.add(solid(bwMerge(P), 0xffffff, {key:'in-pawnw', ink:false, frag:'{ if(vSW.y<1.0) diffuseColor.rgb=mix(vec3(0.93,0.89,0.8), vec3(0.12,0.1,0.11), mod(floor(vSW.x/12.0)+floor(vSW.z/12.0),2.0));'
      +' else if(vSW.y>'+(H-1)+'.0){ vec2 q=fract(vSW.xz/20.0)-0.5; diffuseColor.rgb=vec3(0.8,0.76,0.64)*(1.0-0.2*bwLine(length(q)-0.28,0.04)-0.12*bwLine(abs(q.x)-0.47,0.03)-0.12*bwLine(abs(q.y)-0.47,0.03)); }'
      +' else if(vSW.y<34.0) diffuseColor.rgb=vec3(0.15,0.3,0.24)*(1.0-0.22*bwLine(fract((vSW.x+vSW.z)/10.0)-0.5,0.06));'
      +' else if(vSW.y<37.0) diffuseColor.rgb=vec3(0.55,0.36,0.18); else diffuseColor.rgb*=1.0-0.06*bwLine(fract((vSW.x+vSW.z)/30.0)-0.5,0.02); }'}));
    // the counter across the back: a wooden base and a glass case on it, the till, the scale, the velvet tray
    F.push({g:new T.BoxGeometry(150,18,22), m:bwM(0,9,CZ,1), c:0x5a3218}, {g:new T.BoxGeometry(152,2,24), m:bwM(0,18.5,CZ,1), c:0x8a5a30},
      {g:new T.BoxGeometry(150,10,22), m:bwM(0,24.5,CZ,1), c:0xbfe0dc}, {g:new T.BoxGeometry(152,1.6,24), m:bwM(0,30.2,CZ,1), c:0x8a5a30},
      {g:new T.BoxGeometry(36,1.2,15), m:bwM(0,31.6,CZ-2,1), c:0x7a1a2a});
    rs(R, ibox(0,CZ,76,12,0,31));
    for(let k=0;k<9;k++) F.push({g:new T.CylinderGeometry(1.6,1.6,0.6,10), m:bwM(-60+k*15,26,CZ-8,1), c:k%3 ? 0xdfe3e8 : 0xe8b93a}, {g:new T.TorusGeometry(1.4,0.4,5,10), m:bwM(-54+k*15,25,CZ-6,1,1,1,Math.PI/2,0,0), c:0xe8b93a});
    // the till: an old brass cash register
    F.push({g:new T.BoxGeometry(24,14,16), m:bwM(-52,38,CZ+2,1), c:0xc89030}, {g:new T.BoxGeometry(24,4,9), m:bwM(-52,33.5,CZ-9,1,1,1,0.5,0,0), c:0x2a2034}, {g:new T.BoxGeometry(14,7,4), m:bwM(-52,48.5,CZ+5,1), c:0xf6eee0}, {g:new T.BoxGeometry(2,6,2), m:bwM(-38,40,CZ+2,1), c:0xc89030});
    rs(R, ibox(-52,CZ+1,13,10,31,52));
    // the scale: two brass pans on a beam
    F.push({g:new T.CylinderGeometry(4,5,2,12), m:bwM(48,32,CZ+2,1), c:0xc89030}, {g:new T.CylinderGeometry(0.8,0.8,14,6), m:bwM(48,39,CZ+2,1), c:0xc89030}, {g:new T.BoxGeometry(22,1,1), m:bwM(48,46,CZ+2,1), c:0xc89030},
      {g:new T.CylinderGeometry(4.5,3,1,12), m:bwM(38,39,CZ+2,1), c:0xc89030}, {g:new T.CylinderGeometry(4.5,3,1,12), m:bwM(58,40,CZ+2,1), c:0xc89030},
      {g:new T.CylinderGeometry(0.2,0.2,7,3), m:bwM(38,42.5,CZ+2,1), c:0x2a2034}, {g:new T.CylinderGeometry(0.2,0.2,6,3), m:bwM(58,43,CZ+2,1), c:0x2a2034});
    // along the left wall, a long glass case of rings and watches; above it, a board of old coins and a picture of the boardwalk
    F.push({g:new T.BoxGeometry(22,18,90), m:bwM(-97,9,90,1), c:0x5a3218}, {g:new T.BoxGeometry(22,10,90), m:bwM(-97,23,90,1), c:0xbfe0dc}, {g:new T.BoxGeometry(24,1.6,92), m:bwM(-97,28.8,90,1), c:0x8a5a30});
    for(let k=0;k<8;k++) F.push({g:new T.TorusGeometry(1.5,0.45,5,10), m:bwM(-99,24,52+k*11,1,1,1,0,0.4*k,0), c:0xe8b93a}, {g:new T.CylinderGeometry(2,2,0.7,12), m:bwM(-92,24,57+k*11,1,1,1,Math.PI/2,0,0), c:k%2?0xe8b93a:0xdfe3e8});
    rs(R, ibox(-97,90,12,46,0,30));
    const coins=tex('inpawncoins',256,128,(g,W2,H2)=>{ g.fillStyle='#1d2a4a'; g.fillRect(0,0,W2,H2); g.strokeStyle='#c89030'; g.lineWidth=8; g.strokeRect(4,4,W2-8,H2-8);
      const cl=['#dfe3e8','#e8b93a','#b87333','#dfe3e8']; for(let y=0;y<3;y++) for(let x=0;x<7;x++){ const r=8+((x+y)%3)*2; g.fillStyle=cl[(x*3+y)%4]; g.beginPath(); g.arc(24+x*35,28+y*36,r,0,7); g.fill(); g.strokeStyle='rgba(0,0,0,.35)'; g.lineWidth=2; g.stroke(); } }, {clamp:true});
    pic(G, 64, 32, coins, -w+0.8, 62, 70, Math.PI/2);
    const photo=tex('inpawnphoto',192,128,(g,W2,H2)=>{ g.fillStyle='#e8d8b0'; g.fillRect(0,0,W2,H2); g.fillStyle='#b89a6a'; g.fillRect(12,12,W2-24,H2-24);
      g.fillStyle='#d8c498'; g.fillRect(12,12,W2-24,48); g.fillStyle='#6a5034'; for(let k=0;k<6;k++) g.fillRect(16+k*28,40-(k%3)*8,22,28+(k%3)*8); g.fillStyle='#8a6a44'; g.fillRect(12,74,W2-24,10);
      g.fillStyle='#4a3424'; for(let k=0;k<9;k++){ g.fillRect(20+k*17,84,3,12); g.beginPath(); g.arc(21.5+k*17,82,2.6,0,7); g.fill(); } g.strokeStyle='#3a2a1c'; g.lineWidth=7; g.strokeRect(3,3,W2-6,H2-6); }, {clamp:true});
    pic(G, 36, 24, photo, -w+0.8, 64, 122, Math.PI/2);
    // along the right wall, a low cabinet with a gramophone and a radio on it, and three guitars hung over it
    F.push({g:new T.BoxGeometry(22,24,90), m:bwM(97,12,90,1), c:0x6a4022}, {g:new T.BoxGeometry(24,1.6,92), m:bwM(97,24.8,90,1), c:0x8a5a30});
    rs(R, ibox(97,90,12,46,0,26));
    F.push({g:new T.BoxGeometry(14,8,14), m:bwM(97,29.6,62,1), c:0x5a3218}, {g:new T.CylinderGeometry(0.8,0.8,10,6), m:bwM(97,38,62,1,1,1,0,0,0.5), c:0xc89030}, {g:new T.ConeGeometry(9,16,14), m:bwM(91,45,62,1,1,1,0,0,-2.36), c:0xc89030}, {g:new T.CylinderGeometry(7.6,7.6,0.4,14), m:bwM(85.3,50.7,62,1,1,1,0,0,-2.36), c:0x2a1c14},
      {g:new T.CylinderGeometry(5.5,5.5,0.5,16), m:bwM(97,33.8,64,1), c:0x141016});
    F.push({g:new T.BoxGeometry(12,18,22), m:bwM(97,34.6,112,1), c:0x8a5a30}, {g:new T.CylinderGeometry(5,5,0.5,14), m:bwM(90.8,37,112,1,1,1,0,0,Math.PI/2), c:0x3a2a1c}, {g:new T.BoxGeometry(0.6,4,16), m:bwM(90.8,29,112,1), c:0xc89030});
    for(const [gz,gc] of [[52,0xc87a3a],[86,0x8a2a1a],[120,0x2a2034]]) F.push(
      {g:new T.SphereGeometry(1,12,8), m:bwM(107,48,gz,2,9,8.5), c:gc}, {g:new T.SphereGeometry(1,12,8), m:bwM(107,59,gz,2,6.5,6.5), c:gc},
      {g:new T.CylinderGeometry(2.6,2.6,0.6,12), m:bwM(105,53,gz,1,1,1,0,0,Math.PI/2), c:0x141016}, {g:new T.BoxGeometry(1.4,22,2.6), m:bwM(107.2,75,gz,1), c:0x3a2a1c}, {g:new T.BoxGeometry(1.6,6,3.4), m:bwM(107.2,88,gz,1), c:0x2a1c14});
    // the back wall: a shelf of odds and ends, clocks all telling different times, a framed big old dollar bill, the sign
    F.push({g:new T.BoxGeometry(200,2,12), m:bwM(0,40,D-6,1), c:0x6a4022});
    F.push({g:new T.CylinderGeometry(3,4,6,10), m:bwM(-80,44,D-6,1), c:0xe8b93a}, {g:new T.SphereGeometry(4,10,6,0,Math.PI*2,0,Math.PI/2), m:bwM(-80,51,D-6,1,1,1,Math.PI,0,0), c:0xe8b93a},
      {g:new T.BoxGeometry(16,8,10), m:bwM(-34,45,D-6,1), c:0x2a2034}, {g:new T.BoxGeometry(14,4,4), m:bwM(-34,50,D-8,1), c:0x2a2034},
      {g:new T.BoxGeometry(10,8,7), m:bwM(30,45,D-6,1), c:0x141016}, {g:new T.CylinderGeometry(2.5,2.5,4,10), m:bwM(30,45,D-11,1,1,1,Math.PI/2,0,0), c:0x3a3440},
      {g:new T.BoxGeometry(6,12,6), m:bwM(78,47,D-6,1), c:0x2f5a48}, {g:new T.BoxGeometry(4,3,4), m:bwM(78,54.5,D-6,1), c:0xc89030});
    rs(R, ibox(0,D-6,100,6,38,56));
    const ck=tex('inclock',128,128,(g,W2,H2)=>{ g.clearRect(0,0,W2,H2); g.fillStyle='#f6eee0'; g.beginPath(); g.arc(64,64,56,0,7); g.fill(); g.strokeStyle='#5a3218'; g.lineWidth=10; g.stroke();
      g.strokeStyle='#141016'; g.lineWidth=4; for(let k=0;k<12;k++){ const a=k*Math.PI/6; g.beginPath(); g.moveTo(64+Math.sin(a)*40,64-Math.cos(a)*40); g.lineTo(64+Math.sin(a)*48,64-Math.cos(a)*48); g.stroke(); }
      g.lineWidth=6; g.beginPath(); g.moveTo(64,64); g.lineTo(64,34); g.stroke(); g.lineWidth=4; g.beginPath(); g.moveTo(64,64); g.lineTo(88,72); g.stroke(); g.fillStyle='#a3301f'; g.beginPath(); g.arc(64,64,4,0,7); g.fill(); }, {clamp:true});
    [[-88,64,18],[-62,78,13],[-86,86,11],[62,78,13],[88,64,18],[86,86,11],[-40,66,10],[40,66,10]].forEach(([x,y,s],k)=>{ const m=pic(G, s, s, ck, x, y, D-0.8, Math.PI); m.rotation.z=k*1.37; });
    const bill=tex('inpawnbill',256,112,(g,W2,H2)=>{ g.fillStyle='#3a2a1c'; g.fillRect(0,0,W2,H2); g.fillStyle='#e8e4cc'; g.fillRect(10,10,W2-20,H2-20); g.strokeStyle='#2f5a48'; g.lineWidth=4; g.strokeRect(16,16,W2-32,H2-32);
      g.fillStyle='#2f5a48'; g.font='700 30px "Bodoni Moda", Georgia, serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('1',36,38); g.fillText('1',W2-36,H2-38);
      g.font='700 17px "Bodoni Moda", Georgia, serif'; g.fillText('ONE DOLLAR',W2/2,H2-30); g.font='italic 400 12px "Bodoni Moda", Georgia, serif'; g.fillText('series of 1923',W2/2,30);
      g.strokeStyle='#2f5a48'; g.lineWidth=3; g.beginPath(); g.ellipse(W2/2,H2/2-4,22,16,0,0,7); g.stroke(); }, {clamp:true});
    pic(G, 44, 19, bill, 0, 70, D-0.8, Math.PI);
    pic(G, 128, 15, signTex('pawnbuy','WE BUY · GOLD · COINS · ANTIQUES',{w:1024,h:120,bg:'#17382c',fg:'#f0c050'}), 0, 94, D-0.8, Math.PI);
    // the front: the door, a window each side of it, and PAWN in red neon in one of them (read backwards, from in here)
    pic(G, 30, 58, doorTex('pawn','#3a3026'), 0, 29, 0.8, 0, true);
    const vt=viewTex('pawn',{hz:0.5}); pic(G, 56, 44, vt, -62, 52, 0.8, 0, true); pic(G, 56, 44, vt, 62, 52, 0.8, 0, true);
    // what finishes the room (g9a_trim.js): skirting, the rail on the dado, a cornice under the tin ceiling, and cases of dark wood
    // round the door and the two shop windows, with their sills
    { const TR=[], WD=0x3a2416;
      inTrim(TR, -w, 0, w, D, {H, skirt:[5,1.8,0x10201a], dado:[35.5,3,1.7,0x8a5a2a], corn:[7,5,0xd8cca8,0xb8a880], gaps:{s:[[-21,21]]}, dgaps:{s:[[-96,96]]}});
      inCase(TR, 0, 0, 0, 0, 30, 58, {j:4.5, d:2.4, c:WD, cap:true});
      for(const wx of [-62,62]) inCase(TR, wx, 30, 0, 0, 56, 44, {j:4, d:2.2, c:WD, c2:WD, sill:true});
      G.add(things(TR,'pawntrim')); }
    const neon=tex('inpawnneon',256,96,(g,W2,H2)=>{ g.clearRect(0,0,W2,H2); g.save(); g.translate(W2,0); g.scale(-1,1); g.font='400 64px Monoton, "Bodoni Moda", serif'; g.textAlign='center'; g.textBaseline='middle';
      g.shadowColor='#ff3a3a'; g.shadowBlur=14; g.fillStyle='#ff6a5a'; g.fillText('PAWN',W2/2,H2/2+4); g.restore(); }, {clamp:true});
    pic(G, 36, 14, neon, -62, 60, 1.4, 0); R.neon=glow(G, -62, 60, 3, 40, 0.35);
    // the lights and the fan
    for(const lx of [-50,50]) F.push({g:new T.CylinderGeometry(0.4,0.4,16,4), m:bwM(lx,H-8,96,1), c:0x141016}, {g:new T.ConeGeometry(8,7,12,1,true), m:bwM(lx,H-18,96,1), c:0x2f5a48});
    G.add(things(F,'pawnfurn'));
    for(const lx of [-50,50]) glow(G, lx, H-22, 96, 46, 0.45);
    R.fan=things([{g:new T.CylinderGeometry(2.5,2.5,4,10), m:bwM(0,0,0,1), c:0x5a3218}].concat([0,1,2,3].map(k=>({g:new T.BoxGeometry(5,0.6,26), m:bwM(Math.sin(k*Math.PI/2)*15,-1,Math.cos(k*Math.PI/2)*15,1,1,1,0,k*Math.PI/2,0), c:0x6a4022}))), 'pawnfan');
    R.fan.position.set(0,H-10,72); G.add(R.fan); F.length=0; F.push({g:new T.CylinderGeometry(0.5,0.5,8,4), m:bwM(0,H-4,72,1), c:0x141016}); G.add(things(F,'pawnrod'));
    // on the tray, while she looks at what they've brought: a little heap of it
    R.tray=things([{g:new T.CylinderGeometry(1.7,1.7,0.6,10), m:bwM(-6,0,0,1), c:0xdfe3e8}, {g:new T.CylinderGeometry(2.2,2.2,0.7,12), m:bwM(-1,0.6,2,1), c:0xeef0f2}, {g:new T.CylinderGeometry(1.5,1.5,0.6,10), m:bwM(3,0,-2,1), c:0xc8ccd0},
      {g:new T.BoxGeometry(10,0.4,5), m:bwM(7,0.4,2,1,1,1,0,0.3,0), c:0x7cae6a}, {g:new T.CylinderGeometry(1.8,1.8,0.6,10), m:bwM(-9,0.3,3,1), c:0xe8b93a}], 'pawntray');
    R.tray.position.set(0,32.4,CZ-2); R.tray.visible=false; G.add(R.tray);
    // the woman behind the counter: a cardigan, her glasses on a chain, grey hair in a bun, a jeweller's loupe in one eye
    const pb=makeFolk({as:{k:'pawn', c1:0x6a2a4a, c2:0x2a2a32, c3:0xf6eee0, hr:0xc8c8c8, sk:0xe8b890, age:3, vig:1, fem:1, skt:1, who:'pawn'}});
    pb.root.position.set(0,5,PW.NZ); pb.root.rotation.y=Math.PI; G.add(pb.root);   // (on a step behind the counter, as they are)
    F.length=0; F.push({g:new T.BoxGeometry(70,5,20), m:bwM(0,2.5,PW.NZ,1), c:0x3a2a1c}); G.add(things(F,'pawnstep'));
    R.npcs=[{ id:'pawn', fig:pb, x:R.ox, y:5, z:R.oz+PW.NZ, hd:Math.PI, r:84, lines:pawnLines }];
    R.ents=[{x:R.ox, y:0, z:R.oz+40, hd:0}];
    R.exits=[{x:R.ox, y:0, z:R.oz+10, r:20, h:60, dir:Math.PI, to:()=>{ const d=R.doors[0]; return d ? [d.x, d.z+40, 0] : [PAWNP.x, 40, 0]; }}];
    R.counterAt=rp(R,0,40,CZ);
  };
  PWR.tick=function(R,dt){ const B=me(), r=B.r;
    if(R.fan) R.fan.rotation.y+=dt*2.6;
    if(R.neon) R.neon.material.opacity=0.3+0.05*Math.sin(W.t*31)+(Math.sin(W.t*0.7)>0.97 ? -0.2 : 0);
    // the book of offers: open while one of them stands at the counter, with nothing being said
    const n=R.npcs[0], near=Math.hypot(r.x-R.ox, r.z-(R.oz+PW.CZ))<74 && r.y-HOVER_H<40 && B.mode==='ground';
    const want=!!(n && n.done && near && !IN.talk && !IN.ph);
    if(want!==PAWN.panel) pawnShow(want); else if(want && (PAWN.dt=(PAWN.dt||0)-dt)<0){ PAWN.dt=.5; pawnDraw(); }   // (what they carry can change while she looks on)
    const L=W.haul ? oldLots(W.haul) : []; if(R.tray) R.tray.visible=want && L.length>0;
    if(want) W.camFocus=[R.ox, 34, R.oz+PW.CZ+6];
  };
  PWR.band=()=>0.12;
  // the shop front, today: the three gold balls on a bracket over the sign, the windows, the door
  PWR.doorsMake=function(R){ R.doors=[]; const P=W.pawnAt; if(!TODAY() || !P) return;
    const Y=MAP.TOWN_Y, x=(P.x0+P.x1)/2, zf=P.z, bx=P.x0+14, F=[];
    F.push({g:new T.BoxGeometry(2.4,2.4,30), m:bwM(bx,Y+140,zf+15,1), c:0x2a2034}, {g:new T.BoxGeometry(1.6,12,1.6), m:bwM(bx,Y+133,zf+3,1,1,1,0.9,0,0), c:0x2a2034},
      {g:new T.BoxGeometry(16,1.6,1.6), m:bwM(bx,Y+138,zf+28,1), c:0x2a2034});
    for(const [dx,dy] of [[-5.5,0],[5.5,0],[0,-9]]) F.push({g:new T.CylinderGeometry(0.3,0.3,10-dy,4), m:bwM(bx+dx,Y+138-(10-dy)/2,zf+28,1), c:0x2a2034}, {g:new T.SphereGeometry(4.6,14,10), m:bwM(bx+dx,Y+128+dy,zf+28,1), c:0xf0c040});
    F.push({g:new T.BoxGeometry(34,62,2), m:bwM(x,Y+31,zf+0.6,1), c:0x17382c});
    W.noHF=true; add(things(F,'pawnfront')); W.noHF=false;
    const dm=new T.Mesh(new T.PlaneGeometry(28,56), mat({key:'in-pic', map:doorTex('pawnout','#f0c050'), cel:false, fog:false, transparent:true, alphaTest:0.3})); dm.position.set(x,Y+29,zf+1.8); add(dm);
    const wt=tex('pawnwin',256,192,(g,W2,H2)=>{ g.fillStyle='#2a2420'; g.fillRect(0,0,W2,H2); g.strokeStyle='#17382c'; g.lineWidth=12; g.strokeRect(0,0,W2,H2);
      g.fillStyle='#f0c050'; g.textAlign='center'; g.textBaseline='middle'; g.font='700 30px "Bodoni Moda", Georgia, serif'; g.fillText('WE BUY',W2/2,34); g.font='700 22px "Bodoni Moda", Georgia, serif'; g.fillText('GOLD · COINS',W2/2,70); g.fillText('ANTIQUES',W2/2,98);
      g.fillStyle='#c87a3a'; g.beginPath(); g.ellipse(52,150,16,22,0,0,7); g.fill(); g.fillRect(48,104,8,30); g.fillStyle='#e8b93a'; for(let k=0;k<5;k++){ g.beginPath(); g.arc(110+k*24,160-(k%2)*8,9,0,7); g.fill(); }
      g.fillStyle='#dfe3e8'; g.beginPath(); g.arc(214,150,14,0,7); g.fill(); }, {clamp:true});
    for(const sd of [-1,1]){ const m=new T.Mesh(new T.PlaneGeometry(34,26), mat({key:'in-pic', map:wt, cel:false, fog:false, transparent:true, alphaTest:0.3})); m.position.set(x+sd*34,Y+30,zf+1.6); add(m); }
    R.doors=[{x, z:zf, y:Y, hd:0, r:18, h:64, ent:0, hint:()=>'Three gold balls: a pawn shop. Low Tide Pawn & Coin. Walk in.'}];
    R.mx=x; R.mz=zf-40; };

  // ---------- what she says ----------
  function pawnLines(){ const H=W.haul||{}, L=oldLots(H), P=H.pawn||(H.pawn={}), first=!P.met, has=k=>L.some(l=>l.k===k); P.met=1; haulSave();
    if(!L.length) return first ? [
        ['npc','Welcome to Low Tide. Gold, coins, antiques. We buy, we sell.'], ['npc','...Birds. Sure. Why not.'],
        ['npc','Unless you got something old, sweetheart, I got nothing for you. Old money. Old gold.'],
        ...(roadFound('1927') ? [['mate', bm('pawn1')]] : [['vinny', ROOM_SAY.pawn.now[1]], ['tony', ROOM_SAY.pawn.old[1]]]) ]
      : [ ['npc', anyOf(['Back again? Nothing old, nothing doing.','No old money, no deal, birds.','You two again. Empty-handed?'])], ['mate', bm('pawn1')] ];
    const S=[['npc', first ? 'Welcome to Low Ti... hold on. What’s that you got there?' : anyOf(['My favorite birds! What did you bring me?','Again? Where do you two FIND this stuff?'])], ['npc','Put it on the tray, honey. Let me get my loupe.']];
    if(has('dollar')) S.push(['npc','A Peace dollar. Not a scratch on it. That’s real silver.']);
    else if(has('quarter') || has('dime')) S.push(['npc','Silver! Dimes and quarters were real silver, all the way till 1964.']);
    else if(has('nickel')) S.push(['npc','Buffalo nickels. Shiny as the day they were minted.']);
    if(has('bills')) S.push(['npc','And a big old bill! Before July of ’29 the money was bigger. Horse blankets, we call ’em.']);
    if(has('watch')) S.push(['npc','A gold pocket watch... and it’s still ticking.']);
    if(has('pearls')) S.push(['npc','Pearls. Real ones. My grandmother had a string just like this.']);
    if(has('ring')) S.push(['npc','An old-cut diamond. They don’t cut them like this anymore.']);
    if(has('gold')) S.push(['npc','A twenty-dollar gold piece. Nearly an ounce of gold, honey. Do you know what gold costs?'], ['npc','Two a week. I’m a small shop. More than that, I pay what I can.']);
    if(has('b5') || has('b10') || has('b20')) S.push(['npc','Big old fives and tens and twenties. The higher the number, the more common they are.']);
    for(const id of H.keep||[]) if(KEEPS[id]) S.push(['npc', KEEP_PAWN[id]]);
    S.push(['npc', first ? 'A hundred years old and brand new. That’s not possible.' : 'Mint condition. Again. I’ve stopped asking.']);
    if(first) S.push(['tony','Don’t ask, lady.'], ['vinny','So what’ll you give us?']);
    return S; }
  const KEEP_PAWN={ spyglass:'A brass spyglass, the old kind that folds up. The lighthouse crowd used to carry these.',
    spoon:'A souvenir spoon with the elephant from Margate on it. Sterling, too.', record:'A 78! Dance music, on shellac. Collectors go crazy for these.' };
  function pawnWhy(){ const n=PWR.npcs[0]; if(!n || IN.talk) return;
    IN.talk={ npc:n, i:-1, t:0.2, lines:[
      ['npc','Two things, honey. Silver, and size.'],
      ['npc','Back then dimes and quarters and dollars were real silver. Now they’re sandwiches: copper and nickel.'],
      ['npc','And the paper money was bigger. In July of 1929 they switched to the little bills we use now.'],
      ['npc','So a big old bill from before ’29? Collectors love ’em.'],
      ['npc','Gold is gold. And a watch like that, somebody made it by hand.'],
      ...(roadFound('1927') ? [['vinny','Tony. Everything in 1927 is from before ’29.'], ['tony','Vin, I think we just found our business plan.']] : []) ] }; }
  function pawnSell(){ const H=W.haul, n=PWR.npcs[0]; if(!H || IN.talk) return; const L=oldLots(H), c=L.reduce((a,l)=>a+l.c,0); if(!c) return;
    const pw0=paperWeek(), pf=L.reduce((a,l)=>a+(l.paper ? l.face : 0),0), low=L.some(l=>l.low); paperSold(pf); goldSold(L.reduce((a,l)=>a+(l.gold|0),0));   // (her appetite this week: g9e_trade)
    const pr=pf>0 && pw0>0 ? npcRespond('pawn', 'bills', {full:!low}) : null, pl=pr ? npcLine('pawn', pr) : null;   // (bills again this week: her nature picks the words, the rule the price)
    const keepG=((H.old && H.old.gold)|0)-L.reduce((a,l)=>a+(l.gold|0),0);   // (gold she can't take this week stays in the pocket)
    H.centsNow=(H.centsNow|0)+c; H.cents=0; H.old={}; H.keep=[]; if(keepG>0){ H.old={gold:keepG}; H.cents=keepG*2000; } const P=H.pawn||(H.pawn={}); P.n=(P.n|0)+1; P.sold=(P.sold|0)+c;
    haulSave(); hudHaul(true); timeHud(); if(W.au){ sfxCoin(500); sfxChime(); }
    burst(PWR.ox, 38, PWR.oz+PW.CZ-2, 0x7cae6a, 16, 34, 0.7, 3);
    if(n) sayAt(()=>[n.x, n.y+46, n.z], pl || anyOf(['Pleasure doing business, birds.','Cash. Don’t spend it all on fries.','Don’t tell anybody I paid a crow.','Come back any time. Bring more of that.']), 3, 'ppl', 'in:pawn');
    toast(P.n===1 ? '★ Sold, to Low Tide Pawn' : 'Sold, to Low Tide Pawn', cash(c)+' in this year’s money, for things from 1927.');
    const B=me(); setTimeout(()=>{ if(IN.room===PWR && W.on) say(B, birdOne(B,'pawn'), 3); }, 2600);
    pawnDraw(); }

  // ---------- the offers, on the screen ----------
  function pawnShow(on){ if(!W.hud) return; let el=W.hud.querySelector('.pawn');
    if(!on){ if(el) el.classList.remove('on'); PAWN.panel=false; return; }
    if(!el){ el=document.createElement('div'); el.className='pawn'; W.hud.appendChild(el);
      el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-k]'); if(!b || b.disabled) return; e.preventDefault(); pawnAct(+b.dataset.k); }); }
    PAWN.panel=true; pawnDraw(); el.classList.add('on'); }
  function pawnDraw(){ const el=W.hud && W.hud.querySelector('.pawn'); if(!el || !W.haul) return; const H=W.haul, P=H.pawn||{}, L=oldLots(H), tot=L.reduce((a,l)=>a+l.c,0), key=k=>isTouch?'':'<kbd>'+k+'</kbd> ';
    let h='<h3>Low Tide Pawn &amp; Coin</h3><i>What she’ll give you for it, in this year’s money</i>';
    h+=L.length ? '<ul>'+L.map(l=>'<li><span>'+esc(l.name)+'</span><b>'+cash(l.c)+'</b></li>').join('')+'</ul>' : '<p class="bal">You’ve nothing old on you to sell.</p><small>'+(fold().bal27>0 ? 'Your old money is in the bank, back in 1927, and nobody can bring it here for you. Next time take some out at Mr. Finch’s window and carry it: a 1927 nickel fetches $1.50 here.' : !roadFound('1927') ? 'She buys old money and old things. The older, the better.' : 'She buys anything from 1927 or 1929: a nickel fetches $1.50, a silver dollar $50.')+'</small>';
    h+='<button data-k="1"'+(tot?'':' disabled')+'>'+key(1)+(tot ? 'Sell her all of it · '+cash(tot) : 'Nothing to sell yet')+'</button>';
    h+='<button data-k="2">'+key(2)+'“Why’s old money worth so much?”</button>';
    if(L.some(l=>l.low)) h+='<small>She’s bought a lot of this lately: big bills and gold fetch less this week.</small>';
    if(goldFace(H) && !L.some(l=>l.gold)) h+='<small>She’s bought all the gold she can this week. Keep it for another week.</small>';
    h+=pawnStockHtml(key);   // (the odds and ends: g9e_trade)
    h+='<small>'+(P.sold ? 'Sold here so far: '+cash(P.sold)+'. ' : '')+'You carry '+money(H.centsNow|0)+' of today’s money.</small>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; } }
  function pawnAct(k){ if(!PAWN.panel) return false; if(k===1) pawnSell(); else if(k===2) pawnWhy(); else if(k>=3 && k<=6){ const id=stockToday()[k-3]; if(id) pawnBuy(id); } else return false; return true; }
  const PAWN_CSS=`
  #acw .pawn{position:absolute;left:12px;top:104px;width:min(330px,86vw);background:#f3ead2;border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:9px 13px 10px;pointer-events:auto;display:none;}
  #acw .pawn.on{display:block;}
  #acw .pawn h3{margin:0;font:400 16px/1.2 Monoton,serif;color:#17382c;}
  #acw .pawn i{display:block;font:italic 400 13px/1.3 "Bodoni Moda",serif;margin-bottom:6px;}
  #acw .pawn .bal{margin:0 0 7px;font:700 14px/1.4 "Bodoni Moda",serif;}
  #acw .pawn ul{margin:0 0 8px;padding:0;} #acw .pawn li{list-style:none;display:flex;justify-content:space-between;gap:10px;font:400 11.5px/1.45 "Space Mono",monospace;border-top:1px dashed rgba(20,16,22,.3);padding:2px 0;}
  #acw .pawn li b{color:#a3301f;white-space:nowrap;}
  #acw .pawn button{display:block;width:100%;margin:0 0 6px;text-align:left;border-radius:9px;font-size:13px;line-height:1.25;padding:7px 10px;min-height:0;box-shadow:2px 2px 0 #141016;}
  #acw .pawn button[disabled]{opacity:.45;cursor:default;}
  #acw .pawn kbd{font:700 11px/1 "Space Mono",monospace;background:#141016;color:#f3e3c0;border-radius:4px;padding:2px 5px;margin-right:3px;}
  #acw .pawn small{display:block;margin-top:5px;font:italic 400 12px/1.3 "Bodoni Moda",serif;opacity:.8;}
  #acw.touch .pawn{left:50%;transform:translateX(-50%);top:58px;}
  @media (max-width:560px) and (orientation:portrait){ #acw .pawn, #acw.touch .pawn{left:50%;transform:translateX(-50%);top:212px;} }
  `;

  // ---------- the keepsakes: something left behind in each of the three old buildings, in 1927 ----------
  // A spyglass on the sill of the lighthouse's top landing, a souvenir spoon on the floor of Lucy's hall, a dance record on
  // the Sultana's bandstand. Walk onto one and it is theirs (one of each at a time); it is not money, so only the pawn shop
  // will take it. Sold, another turns up in its place the next time they are back in 1927.
  const KEEP_SPOT={
    spyglass:R=>{ const w=R.wins && R.wins[R.wins.length-1]; return w ? [Math.sin(w.a)*(w.rw-16), w.y, Math.cos(w.a)*(w.rw-16), w.a+Math.PI/2] : null; },
    spoon:R=>[-48, LU.hy, 172, 0.6],
    record:R=>[-14, 14, 520+128, 0.3] };
  const KEEP_LOOK={
    spyglass:()=>[{g:new T.CylinderGeometry(1.5,2.0,14,10), m:bwM(0,2,0,1,1,1,0,0,Math.PI/2), c:0xc89030}, {g:new T.CylinderGeometry(2.2,2.2,1.6,10), m:bwM(-4,2,0,1,1,1,0,0,Math.PI/2), c:0x8a5a30}, {g:new T.CylinderGeometry(2.0,2.0,0.4,10), m:bwM(7.1,2,0,1,1,1,0,0,Math.PI/2), c:0xbfe0f0}],
    spoon:()=>[{g:new T.BoxGeometry(1.4,0.5,10), m:bwM(0,0.6,-2,1), c:0xdfe3e8}, {g:new T.SphereGeometry(1,10,6), m:bwM(0,0.8,4.6,2.8,0.7,3.6), c:0xeef0f2}, {g:new T.SphereGeometry(1.7,8,6), m:bwM(0,1.4,-7.4,1), c:0xdfe3e8}],
    record:()=>[{g:new T.BoxGeometry(13,0.5,13), m:bwM(0,0.3,0,1), c:0xf0e4c8}, {g:new T.CylinderGeometry(6.2,6.2,0.4,24), m:bwM(4,0.7,0,1), c:0x141016}, {g:new T.CylinderGeometry(2,2,0.45,12), m:bwM(4,0.8,0,1), c:0xc8203a}] };
  const KEEP_SAY={
    spyglass:B=>birdTxt(BIRD_STORY.glass, B),
    spoon:B=>birdTxt(BIRD_STORY.spoon, B),
    record:B=>birdTxt(BIRD_STORY.disc, B) };
  function keepMake(R){ R.keeps=[]; if(NOW()) return;
    for(const id of Object.keys(KEEPS)){ if(KEEPS[id].room!==R.id) continue; let p=null; try{ p=KEEP_SPOT[id](R); }catch(_){} if(!p) continue;
      const m=things(KEEP_LOOK[id](), 'keep'); m.position.set(p[0], p[1]+0.2, p[2]); m.rotation.y=p[3]||0; R.grp.add(m);
      const gl=glow(R.grp, p[0], p[1]+7, p[2], 16, 0.7); R.keeps.push({id, m, gl, x:p[0]+R.ox, y:p[1], z:p[2]+R.oz}); } }
  function keepTick(R, B){ if(!R.keeps || !R.keeps.length || !W.haul) return; const H=W.haul, r=B.r;
    for(const k of R.keeps){ const have=(H.keep||[]).includes(k.id); k.m.visible=!have; k.gl.visible=!have; if(have) continue;
      k.gl.material.opacity=0.45+0.35*Math.sin(W.t*4+k.x*0.01);
      if(Math.hypot(r.x-k.x, r.y-HOVER_H-k.y, r.z-k.z)<15){ (H.keep=H.keep||[]).push(k.id); haulSave(); hudHaul(true); const q=KEEPS[k.id];
        if(W.au) sfxChime(); burst(k.x, k.y+4, k.z, 0xf0c040, 10, 30, 0.5, 3);
        toast('★ '+q.name.charAt(0).toUpperCase()+q.name.slice(1), q.note); say(B, KEEP_SAY[k.id](B), 2.6); } } }

  // ---------- the journal ----------
  SIGHTS_NOW.push({id:'npawn', inside:1, name:'Low Tide Pawn & Coin', at:()=>PWR.counterAt, r:150, note:'Three gold balls over the door, by the pipe. She pays collector money for anything old.'});
