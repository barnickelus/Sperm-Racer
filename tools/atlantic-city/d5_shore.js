  // ---------- THE SHORE'S OWN THINGS: a roof thermometer, a painted roof board, riders on the wet sand, dunes, the lamps of 1987, a coach, a crane ----------
  // (from the research records BRD-002, BRD-004, BRD-006, STR-026, STR-074 to STR-076, STR-082, STR-083, MAP-066, TRN-022 and ARC-020;
  //  HISTORY.md says what is theirs and what is ours. Nothing here draws from the shuffle: what varies goes by a number from the thing
  //  itself, or by a generator of its own)
  const d5n=(x,z)=>{ const i=Math.floor(x/40), j=Math.floor(z/26), u=x/40-i, v=z/26-j, h=(a,b)=>d5h(a*31.7+b*7.9), p=u*u*(3-2*u), q=v*v*(3-2*v); return lerp(lerp(h(i,j),h(i+1,j),p),lerp(h(i,j+1),h(i+1,j+1),p),q); };
  const d5h=k=>Math.abs(Math.sin(k*12.9898+7.3)*43758.5453)%1;
  // a flat picture painted for the game on a canvas of its own
  function d5Pic(w,h,draw){ const c=document.createElement('canvas'); c.width=w; c.height=h; draw(c.getContext('2d'),w,h); const t=new T.CanvasTexture(c); t.anisotropy=4; W.d5tex=(W.d5tex||[]); W.d5tex.push(t); return t; }

  // --- the great thermometer on a roof (1927 and 1929): fifty feet of it, with lamps all the way up its column (BRD-002: a tooth-powder
  //     firm's, put up in 1922). It tells the day's real heat, hour by hour: g_almanac.js.
  const THERM={x:-1480, z:-78, w:58, h:330};
  function buildTherm(){
    W.therm=null; if(NOW()) return;
    const {x,z,w,h}=THERM; let y=0; for(let dx=-24;dx<=24;dx+=12) for(const dz of [-14,0]) y=Math.max(y, groundAt(x+dx,z+dz)); const y0=y+22, IR=0x3a3440, S=[];
    for(const s of [-1,1]){ S.push(bwStick([x+s*w*0.42,y-4,z-3],[x+s*w*0.42,y0+h,z-3],4,IR), bwStick([x+s*w*0.42,y-4,z-64],[x+s*w*0.42,y0+h*0.72,z-3],2.6,IR));
      for(let k=0;k<4;k++) S.push(bwStick([x+s*w*0.42,y0+h*(0.1+k*0.17),z-3],[x+s*w*0.42,Math.max(y,y0+h*(0.1+k*0.17)-26),z-64+Math.min(58,(y0+h*(0.1+k*0.17)-y)*0.22)],1.8,IR)); }
    for(let k=0;k<6;k++) S.push(bwStick([x-w*0.42,y0+h*k/5.4,z-4],[x+w*0.42,y0+h*(k+(k<5?1:0))/5.4,z-4],1.8,IR));
    batch(bwGeo('boxc'), S, {key:'thermframe'});
    const f=F=>0.135+0.75*(F-0)/110, tex=d5Pic(128,1024,(g,W_,H)=>{ g.fillStyle='#f4ecd6'; g.fillRect(0,0,W_,H); g.strokeStyle='#8a2a22'; g.lineWidth=7; g.strokeRect(6,6,W_-12,H-12);
      g.fillStyle='#24304e'; g.textAlign='center'; g.textBaseline='middle';
      for(let F=0;F<=110;F+=2){ const yy=H*(1-f(F)), big=F%10===0; g.fillRect(big?26:34, yy-(big?2.5:1.2), big?20:12, big?5:2.4); g.fillRect(W_-26-(big?20:12)-(big?0:8), yy-(big?2.5:1.2), big?20:12, big?5:2.4); }
      g.font='700 25px Oswald, Arial Narrow, sans-serif'; for(let F=0;F<=100;F+=20){ const yy=H*(1-f(F)); g.fillStyle='#f4ecd6'; g.fillRect(10,yy-31,30,24); g.fillRect(W_-40,yy-31,30,24); g.fillStyle='#8a2a22'; g.fillText(String(F),26,yy-18); g.fillText(String(F),W_-26,yy-18); }
      g.fillStyle='#dcd2b8'; g.beginPath(); g.arc(W_/2,H*(1-0.075),40,0,7); g.fill(); g.fillRect(W_/2-15,H*(1-0.92),30,H*0.86); g.beginPath(); g.arc(W_/2,H*0.08,15,0,7); g.fill(); });
    const u={value:0.5}, m=mat({key:'therm', map:tex, uniforms:{uTherm:u}, vdecl:'varying vec2 vTh;\n', fdecl:'varying vec2 vTh; uniform float uTherm;\n', vtx:'vTh=uv;', cel:false, frag:`{
      vec2 q=vTh; float ax=abs(q.x-0.5)*${w.toFixed(1)}, yy=q.y*${h.toFixed(1)}, bulb=length(vec2(ax,yy-${(h*0.075).toFixed(1)}));
      float red=max(step(ax,4.6)*step(q.y,uTherm)*step(${(h*0.075).toFixed(1)},yy), step(bulb,15.0));
      // (its lamps: a row up the tube and a ring in the bulb; by night the red ones that are on carry it, by day it is paint)
      float bl=smoothstep(2.3,1.5,length(vec2(ax, mod(yy,6.0)-3.0))); if(yy<${(h*0.115).toFixed(1)}) bl=smoothstep(2.4,1.5,abs(bulb-9.0))*step(0.0,sin(atan(yy-${(h*0.075).toFixed(1)},q.x-0.5)*9.0));
      float n=smoothstep(0.25,0.75,uNight); vec3 c=diffuseColor.rgb; c=mix(c, vec3(0.70,0.05,0.04), red); c=mix(c, vec3(0.93,0.55,0.42), red*bl*0.7);
      c=mix(c, c*0.42+red*vec3(0.9,0.12,0.06)*(0.5+2.6*bl), n); diffuseColor.rgb=c; }`});
    const p=new T.Mesh(new T.PlaneGeometry(w,h).translate(x,y0+h/2,z), m); p.name='acw-therm'; add(p);
    add(solid(new T.BoxGeometry(w+7,h+7,4).translate(x,y0+h/2,z-2.4), 0x2c3a52, {key:'thermback'}));
    SIGN_ROWS.push({x, y:y0+h+20, z:z+0.5, w:132, h:30, ry:0, slot:signSlot('DR. PLOVER’S TOOTH POWDER',{bg:'#2c3a52',fg:'#f6eee0',inner:'#d6a03a',font:'Anton'}), bulbs:1});
    SIGN_ROWS.push({x, y:y0-9, z:z+0.5, w:104, h:17, ry:0, slot:signSlot('HOW HOT IS IT?',{bg:'#8a2a22',fg:'#f6eee0',font:'Anton'}), bulbs:0});
    hfBox(x-w/2-4,x+w/2+4,z-7,z+3,y0+h+36,2);
    W.therm={x, y:y0+h/2, z, F:null};
    W.anim.push(()=>{ const F=CAL.now.F; W.therm.F=W.therm.F==null || Math.abs(F-W.therm.F)>6 ? F : W.therm.F+(F-W.therm.F)*0.02; u.value=f(W.therm.F); }); }

  // --- the painted roof board of 1929, still up in 1932: a wide board of pasted sheets in a lattice frame, with a walk along its foot for the bill-posters
  //     and a price in a disc at each end (BRD-004, BRD-006: the real one sold a headache powder that July). The picture is the game's own.
  function buildRoofBoard(){
    if(!LATER()) return; const x=-3010, z=-92, w=330, h=118; let y=0; for(let dx=-w/2+10;dx<=w/2-10;dx+=24) y=Math.max(y, groundAt(x+dx,z)); const y0=y+26, IR=0x3a3440, S=[];
    for(let k=0;k<=6;k++){ const px=x-w/2+w*k/6; S.push(bwStick([px,y-6,z-4],[px,y0+h+6,z-4],3,IR), bwStick([px,y-6,z-46],[px,y0+h*0.8,z-4],2.2,IR)); if(k<6){ S.push(bwStick([px,y0-22,z-4],[px+w/6,y0,z-4],1.8,IR), bwStick([px,y0,z-4],[px+w/6,y0-22,z-4],1.8,IR)); } }
    S.push(bwStick([x-w/2-6,y0-4,z+7],[x+w/2+6,y0-4,z+7],2.4,0x8a6a4a), bwStick([x-w/2-6,y0-4,z+3],[x+w/2+6,y0-4,z+3],2.4,0x8a6a4a), bwStick([x-w/2-6,y0+10,z+9],[x+w/2+6,y0+10,z+9],1,IR));
    batch(bwGeo('boxc'), S, {key:'thermframe'});
    const tex=d5Pic(1024,366,(g,W_,H)=>{ const sky=g.createLinearGradient(0,0,0,H); sky.addColorStop(0,'#e9d9ae'); sky.addColorStop(1,'#d9b887'); g.fillStyle=sky; g.fillRect(0,0,W_,H);
      g.lineJoin=g.lineCap='round'; const ink='#1c1826';
      // the heron, an ice bag on his head, one eye shut
      g.strokeStyle=ink; g.lineWidth=9; g.fillStyle='#8fa3b4'; g.beginPath(); g.moveTo(70,366); g.bezierCurveTo(60,300,150,280,140,220); g.bezierCurveTo(132,170,120,130,165,112); g.bezierCurveTo(215,96,250,130,238,164); g.bezierCurveTo(222,200,205,210,214,262); g.bezierCurveTo(222,310,250,330,262,366); g.closePath(); g.fill(); g.stroke();
      g.fillStyle='#e0a23c'; g.beginPath(); g.moveTo(236,136); g.quadraticCurveTo(300,146,372,190); g.quadraticCurveTo(300,176,232,168); g.closePath(); g.fill(); g.stroke();
      g.lineWidth=6; g.beginPath(); g.arc(205,144,11,0.15*Math.PI,0.85*Math.PI); g.stroke(); g.beginPath(); g.moveTo(186,122); g.lineTo(222,130); g.stroke();
      g.lineWidth=9; g.fillStyle='#4f7fb0'; g.beginPath(); g.moveTo(140,122); g.bezierCurveTo(120,86,160,52,196,58); g.bezierCurveTo(240,62,252,96,236,118); g.bezierCurveTo(205,102,170,104,140,122); g.fill(); g.stroke(); g.fillStyle='#efe6cf'; g.fillRect(180,40,30,20); g.strokeRect(180,40,30,20);
      // the stars round his head, going out one by one
      for(const [sx,sy,r] of [[96,92,13],[286,70,11],[270,232,9],[92,190,8]]){ g.fillStyle='#b8332a'; g.beginPath(); for(let i=0;i<10;i++){ const a=i*Math.PI/5-1.57, q=i%2?r*0.45:r; g.lineTo(sx+Math.cos(a)*q,sy+Math.sin(a)*q); } g.closePath(); g.fill(); }
      g.fillStyle='#b8332a'; g.textAlign='left'; g.textBaseline='alphabetic'; g.font='400 92px Anton, Impact, sans-serif'; g.fillText('BAD DAY?',392,128); g.fillStyle=ink; g.font='400 76px Anton, Impact, sans-serif'; g.fillText('HERON POWDERS',392,222); g.font='400 40px Limelight, Georgia, serif'; g.fillText('for the head, and what is in it',394,280);
      for(const [dx,t] of [[W_-66,'10¢'],[W_-66,'25¢']].map((q,i)=>[q[0],q[1],i])){ const i=t==='10¢'?0:1; g.fillStyle='#b8332a'; g.beginPath(); g.arc(dx,72+i*222,46,0,7); g.fill(); g.lineWidth=5; g.strokeStyle='#f4ecd6'; g.stroke(); g.fillStyle='#f4ecd6'; g.textAlign='center'; g.font='400 44px Anton, Impact, sans-serif'; g.fillText(t,dx,88+i*222); }
      // the seams of the sheets
      g.strokeStyle='rgba(60,44,30,.22)'; g.lineWidth=2; for(let i=1;i<8;i++){ g.beginPath(); g.moveTo(W_*i/8,0); g.lineTo(W_*i/8,H); g.stroke(); } g.beginPath(); g.moveTo(0,H/2); g.lineTo(W_,H/2); g.stroke(); });
    const p=new T.Mesh(new T.PlaneGeometry(w,h).translate(x,y0+h/2,z), mat({key:'roofboard', map:tex, frag:'{ diffuseColor.rgb*=1.0-0.35*uNight; }'})); p.name='acw-roofboard'; add(p);
    add(solid(new T.BoxGeometry(w+8,h+8,3).translate(x,y0+h/2,z-2), 0x5a4030, {key:'thermback'})); hfBox(x-w/2,x+w/2,z-6,z+3,y0+h+5,2); W.roofBoard=[x,y0+h/2,z]; }

  // --- late October 1929: riders and a pony cart on the hard wet sand by the water. No horse was let on the beach from June to
  //     September (STR-074); with the summer over they had it to themselves (STR-075), and the pony carts with them (STR-076).
  // (each keeps to a straight line, as the crowd's walks are: so a run is where the water's edge is nearly straight, clear of the piers,
  //  and as near the sea as the driest point of it allows. in: how far up the sand from that)
  const RIDES=[{x:-4760,in:12,L:700,sp:64,s:1,c:0},{x:-4850,in:26,L:700,sp:64,s:0.98,c:2},{x:2280,in:16,L:450,sp:31,s:1,c:1},{x:-1080,in:18,L:600,sp:27,s:0.74,c:3,cart:1}];
  const rideZ=r=>{ let z=1e9; for(let x=r.x-r.L;x<=r.x+r.L;x+=20) z=Math.min(z,shoreZ(x)); return z-r.in; };
  function buildRiders(){
    W.riders=null; if(!(Y29() && FALL())) return;
    const COAT=[0x6a4128,0x3a2a24,0x9a6a40,0x8a8078], MANE=[0x1c1418,0x14101a,0xe0cfa8,0x4a4448];
    const leg=(up)=>{ const g=up ? bwMerge([{g:new T.CylinderGeometry(3.7,1.9,14,7), m:bwM(0,-5.6,0,1,1,1.15), c:0xffffff}, {g:new T.SphereGeometry(2.05,7,5), m:bwM(0,-12.4,0.2,1), c:0xffffff}]) : bwMerge([{g:new T.CylinderGeometry(1.75,1.25,11,6), m:bwM(0,-5,0,1), c:0xffffff}, {g:new T.SphereGeometry(1.75,7,5), m:bwM(0,-10.2,0.2,1), c:0xffffff}, {g:new T.CylinderGeometry(1.6,2.5,2.6,7), m:bwM(0,-12,0.8,1), c:0x201820}]); return g; };
    const parts=[], put=(c,g,m)=>parts.push({g,m,c}), WHT=0xffffff, B=0x2a2230;
    put(WHT,new T.SphereGeometry(1,12,9),bwM(0,37,-1,8.2,9.2,21)); put(WHT,new T.SphereGeometry(1,10,8),bwM(0,38.5,-15,8.6,9.6,9.5)); put(WHT,new T.SphereGeometry(1,10,8),bwM(0,38,13,7.6,10,9));
    put(WHT,new T.CylinderGeometry(3.6,6.6,24,8),bwM(0,50,20.5,0.9,1,1.25,0.72,0,0)); put(WHT,new T.SphereGeometry(1,10,8),bwM(0,59.5,30.5,3.6,4.6,5.2)); put(WHT,new T.CylinderGeometry(3.4,2.3,12,8),bwM(0,55.5,36,0.95,1,1.1,2.25,0,0));
    for(const s of [-1,1]) put(WHT,new T.ConeGeometry(1.3,4.6,5),bwM(s*2.1,64.6,28.6,1,1,0.7,-0.2,0,-s*0.2));
    const mg=[{g:new T.BoxGeometry(1.8,22,6), m:bwM(0,54,16.6,1,1,1,0.72,0,0), c:WHT}, {g:new T.ConeGeometry(2.1,7,5), m:bwM(0,63,33.6,1,1,0.6,2.5,0,0), c:WHT}, {g:new T.ConeGeometry(3.2,25,7), m:bwM(0,30,-26.5,0.9,1,1,0.24,0,0), c:WHT}];
    // the saddle, and the rider's own legs astride (the rider above is one of the crowd's, sitting)
    const tack=[{g:new T.BoxGeometry(15.5,2,13), m:bwM(0,46,-1,1), c:0x5a3420}], rein=[-1,1].flatMap(s=>[{g:new T.CylinderGeometry(0.32,0.32,30,4), m:bwM(s*4.9,55,21,1,1,1,1.52,0,s*0.05), c:B}, {g:new T.CylinderGeometry(0.42,0.42,8.6,4), m:bwM(s*3.7,58.6,31.6,1,1,1,0.62,0,0), c:B}]);
    for(const s of [-1,1]) tack.push({g:new T.CylinderGeometry(2.7,2.1,15,7), m:bwM(s*8.2,41.5,3.4,1,1,1,-0.85,0,s*0.16), c:0xcdbb98}, {g:new T.CylinderGeometry(2.1,1.7,15,7), m:bwM(s*9.6,30.5,4.6,1,1,1,0.24,0,s*0.05), c:0x2a1c18}, {g:new T.BoxGeometry(3,2.6,7.4), m:bwM(s*9.8,23.4,4.8,1), c:0x2a1c18});
    const RUNS=RIDES.map(r=>Object.assign({},r));
    const n=RUNS.length, U=()=>({x:0,y:0,z:0,s:1,c:0xffffff,gy:-998}), col=(L,A)=>L.map((_,i)=>Object.assign(U(),{c:A[RUNS[i].c]}));
    const o={noCull:true,noChunk:true}, body=batch(bwMerge(parts), col(RUNS,COAT), Object.assign({key:'horse'},o)), mane=batch(bwMerge(mg), col(RUNS,MANE), Object.assign({key:'horsemane'},o)),
      rn=batch(bwMerge(rein), RUNS.filter(r=>!r.cart).map(U), Object.assign({key:'horserein',ink:false},o)), tk=batch(bwMerge(tack), RUNS.filter(r=>!r.cart).map(U), Object.assign({key:'horsetack'},o));
    const legs4=[]; for(const r of RUNS) for(let k=0;k<4;k++) legs4.push(Object.assign(U(),{c:COAT[r.c]})); const thigh=batch(leg(1), legs4, Object.assign({key:'horseleg'},o)), shin=batch(leg(0), legs4.map(q=>Object.assign({},q)), Object.assign({key:'horseleg'},o));
    const cart=batch(bwMerge([{g:new T.BoxGeometry(24,2.4,26), m:bwM(0,19,-46,1), c:0x7a4a30}, {g:new T.BoxGeometry(24,9,2), m:bwM(0,24,-59,1), c:0xa8362a}, {g:new T.BoxGeometry(2,8,26), m:bwM(-12,23.5,-46,1), c:0xa8362a}, {g:new T.BoxGeometry(2,8,26), m:bwM(12,23.5,-46,1), c:0xa8362a}, {g:new T.BoxGeometry(22,2,8), m:bwM(0,26,-50,1), c:0x5a3420},
      ...[-1,1].flatMap(s=>[{g:new T.TorusGeometry(13,1.1,6,22), m:bwM(s*15,13.5,-46,1,1,1,0,Math.PI/2,0), c:0x2a2228}, ...[0,1,2,3].map(k=>({g:new T.BoxGeometry(0.9,25,0.9), m:bwM(s*15,13.5,-46,1,1,1,k*Math.PI/4,0,0), c:0xa8362a})), {g:new T.CylinderGeometry(0.9,0.9,52,5), m:bwM(s*8,22,-12,1,1,1,Math.PI/2+0.12,0,0), c:0x5a3420}])]), [U()], Object.assign({key:'ponycart'},o));
    for(const b of [body,mane,rn,tk,thigh,shin,cart]) if(b){ b.m.frustumCulled=false; if(b.h) b.h.frustumCulled=false; }
    // the riders: people of the crowd, who go exactly where the horse goes (the same beat, read off the same clock)
    const keep=rnd; rnd=bwRnd(0x1929B0); RUNS.forEach((r,i)=>{ const zz=rideZ(r); Object.assign(r,{hd:Math.PI/2, ph:0.13+i*0.23, wz:zz}); if(i===1) r.ph=RUNS[0].ph;
      const seat=r.cart ? 26+3 : 47*r.s+1, y=sandY(r.x,zz);
      const p=person(i===1?'woman':'man', r.x, zz, r.hd, y+seat, r.L, r.sp, 2, {ph:r.ph, off:r.cart?[-37,-5]:[-2*r.s,0]}); p.where='ride'; p.say='bw';
      if(r.cart){ const k=person('kid', r.x, zz, r.hd, y+seat, r.L, r.sp, 2, {ph:r.ph, off:[-37,6]}); k.where='ride'; } }); rnd=keep;
    PPL.rec=PPL.rec.filter(q=>q.where!=='shore' || !RUNS.some(r=>Math.abs(q.x-r.x)<r.L+q.L+30 && q.z>r.wz-60));   // (whoever walks there goes elsewhere: nobody is ridden over)
    W.riders=RUNS; const d=new T.Object3D(), M=new T.Matrix4(), Q=new T.Matrix4(), HIP=[[-4.6,13.5],[4.6,13.5],[-4.8,-16],[4.8,-16]];
    const set=(b,i,m)=>{ if(!b) return; b.m.setMatrixAt(i,m); if(b.h && b.h.setMatrixAt && b.h.instanceMatrix!==b.m.instanceMatrix) b.h.setMatrixAt(i,m); };
    W.anim.push(()=>{ const t=W.t; let ti=0; RUNS.forEach((r,i)=>{ const q=pplBeat(t*r.sp+r.ph*r.L*2, r.L, r.hd), x=r.x+q[0], z=r.wz+q[1], y=sandY(x,z); r.px=x; r.pz=z;
        // (a walk to 40, a canter past it: the fore pair and the hind pair closer together, and the back rocks)
        const can=r.sp>45, w=t*(can?7.6:r.sp/(9.5*r.s))+i, rock=can?Math.sin(w+0.6)*0.055:Math.sin(w*2)*0.012, up=(can?1.5+1.5*Math.sin(w):0.4*Math.sin(w*2))*r.s;
        d.position.set(x,y+up,z); d.rotation.set(0,q[2],0); d.rotateX(rock); d.scale.setScalar(r.s); d.updateMatrix(); M.copy(d.matrix); set(body,i,M); set(mane,i,M); if(!r.cart){ set(rn,ti,M); set(tk,ti++,M); } else { d.position.y=y; d.rotation.set(0,q[2],0); d.scale.setScalar(1); d.updateMatrix(); set(cart,0,d.matrix); }
        HIP.forEach(([hx,hz],k)=>{ const off=can ? [0,0.7,2.9,3.6][k] : [0,3.14,4.7,1.57][k], a=w+off, amp=can?0.62:0.36, sw=Math.sin(a)*amp, lift=Math.max(0,Math.cos(a)), front=k<2, kn=front?lift*(can?1.25:0.8):-lift*(can?1.0:0.6), h0=30;
          d.position.set(hx,h0,hz); d.rotation.set(-sw,0,0); d.scale.setScalar(1); d.updateMatrix(); Q.multiplyMatrices(M,d.matrix); set(thigh,i*4+k,Q);
          const S1=Math.sin(-sw), C1=Math.cos(-sw); d.position.set(hx,h0-12.5*C1,hz-12.5*S1); d.rotation.set(-sw+kn,0,0); d.updateMatrix(); d.matrix.scale(new T.Vector3(1,1.36,1)); Q.multiplyMatrices(M,d.matrix); set(shin,i*4+k,Q); }); });
      for(const b of [body,mane,rn,tk,thigh,shin,cart]) if(b){ b.m.instanceMatrix.needsUpdate=true; if(b.h) b.h.instanceMatrix.needsUpdate=true; } }); }

  // --- today: a low line of dunes at the quiet ends of the beach, planted with beach grass behind a slatted fence, with board walks over
  //     them, as the government's engineers laid out for the island (STR-083, MAP-066: which stretches have one the records do not say,
  //     so where they stand is ours); and mats rolled out over the soft sand at a few street ends, for wheels (STR-082).
  const DUNES=[[-8860,-8010],[4980,6440]];
  function buildDunes(){
    W.dunes=null; if(!TODAY()) return; W.dunes=DUNES; const R=bwRnd(0xD07E), grass=[], slat=[], wire=[], boards=[], Z0=306, Z1=364;
    const cross=x=>{ const k=Math.round((x-210)/420)*420+210; return Math.abs(x-k); };
    const top=(x,z)=>{ const e=DUNES.find(d=>x>=d[0]&&x<=d[1]); if(!e || z<=Z0 || z>=Z1) return 0; const u=(z-Z0)/(Z1-Z0), ends=sm(0,150,Math.min(x-e[0],e[1]-x)), gap=sm(16,58,cross(x));
      return ends*gap*(19+4*Math.sin(x*0.021)+3*Math.sin(x*0.057+1.7))*Math.pow(Math.sin(Math.PI*Math.pow(u,0.8)),1.25); };
    for(const [a,b] of DUNES){ const nx=Math.round((b-a)/14), nz=9, g=new T.PlaneGeometry(b-a,Z1-Z0,nx,nz).rotateX(-Math.PI/2).translate((a+b)/2,0,(Z0+Z1)/2), P=g.attributes.position;
      for(let i=0;i<P.count;i++){ const x=P.getX(i), z=P.getZ(i); P.setY(i, sandY(x,z)-0.8+top(x,z)); } g.computeVertexNormals();
      const m=new T.Mesh(g, mat({key:'dune', frag:`{ vec3 c=mix(${bwG3(0xf0dcae)}, ${bwG3(0xdcc28a)}, bwN(vSW.xz*vec2(0.05,0.11))); c=mix(c, ${bwG3(0xb8b070)}, smoothstep(0.52,0.8,bwN(vSW.xz*0.045+7.0))*smoothstep(22.0,32.0,vSW.y)*0.55); diffuseColor.rgb=c*(0.97+0.05*sin(vSW.z*0.7+vSW.x*0.09)); }`})); m.name='acw-dune'; add(m);
      for(let x=a+4;x<b;x+=12) for(let z=Z0+6;z<Z1;z+=12){ const h=top(x,z); if(h>4) hfBox(x-5,x+5,z-5,z+5,sandY(x,z)+h-0.6,1); }
      const n=Math.round((b-a)*0.62*(isTouch?0.6:1)); for(let i=0;i<n;i++){ const x=a+R()*(b-a), z=Z0+8+R()*(Z1-Z0-16), h=top(x,z); if(h<8 || d5n(x,z)<0.32) continue; grass.push({x, y:sandY(x,z)+h-1.6, z, s:0.75+R()*0.7, ry:R()*6.28, c:[0x7f9a4c,0x93a558,0xb0a860,0x6d8a48][Math.floor(R()*4)]}); }
      // the fence: thin slats wired to posts, leaning as they do after a winter
      for(let x=a+20;x<b-20;x+=5){ if(cross(x)<22) continue; const z=Z1+5+3*Math.sin(x*0.013), i=Math.round(x/5), lean=0.16*Math.sin(x*0.031)+0.05*(d5h(i)-0.5), y=sandY(x,z); if(d5h(i+0.4)<0.03) continue; const post=i%12===0;
        slat.push({x, y:y+(post?10:8.4), z, s:post?2.2:1.7, sy:post?23:17+2*d5h(i+0.7), sz:post?2.2:0.7, rz:lean, rx:0.05*Math.sin(x*0.07), c:post?0x9a7a56:0xb86a4c}); }
      for(let k=Math.ceil((a-210)/420);;k++){ const x=k*420+210; if(x>b) break; if(x<a+60 || x>b-60) continue;
        for(let z=302;z<384;z+=5.2) boards.push({x, y:sandY(x,z)+1.4, z, s:24, sy:1.2, sz:4.4, ry:0.03*(d5h(z+x)-0.5), c:d5h(z)<0.5?0xb79a72:0xa88a64}); for(const s of [-1,1]) for(const z of [312,336,360]) slat.push({x:x+s*13, y:sandY(x,z)+8, z, s:2, sy:18, sz:2, c:0x9a7a56}); for(const s of [-1,1]) wire.push({x:x+s*13, y:sandY(x,336)+16, z:336, s:1.6, sy:1.6, sz:52, c:0x9a7a56}); } }
    const blade=(a,l,b)=>({g:new T.ConeGeometry(0.62,l,3).translate(0,l/2,0), m:bwM(Math.sin(a)*0.9,0,Math.cos(a)*0.9,1,1,0.5,Math.cos(a)*b,0,-Math.sin(a)*b), c:0xffffff});
    batch(bwMerge([blade(0.3,13,0.35),blade(1.5,16,0.22),blade(2.6,12,0.5),blade(3.9,15,0.28),blade(5.1,11,0.55),blade(5.8,17,0.1)]), grass, {key:'dunegrass', ink:false, dance:true, sw:0.5, danceH:16});
    batch(bwGeo('boxc'), slat, {key:'dunefence', ink:false}); if(wire.length) batch(bwGeo('boxc'), wire, {key:'dunefence', ink:false}); batch(bwGeo('box'), boards, {key:'duneboards', inkW:0.5});
    // the mats, a weave of blue, from the foot of the boards most of the way to the wet sand
    const mats=[]; for(const k of [-16,-11,-4,2,8]){ const x=k*420+34; if(onPier(x,500)) continue; const zE=shoreZ(x)-210; for(let z=304;z<zE;z+=40){ const z2=Math.min(zE,z+40), y0=sandY(x,z), y1=sandY(x,z2); mats.push({x, y:(y0+y1)/2+0.5, z:(z+z2)/2, s:22, sy:0.8, sz:z2-z+0.6, rx:Math.atan2(y0-y1,z2-z), c:0x3f7fb8}); } }
    batch(bwGeo('boxc'), mats, {key:'beachmat', inkW:0.5, frag:'{ diffuseColor.rgb*=0.9+0.16*step(0.5,fract(vSW.z/3.0))-0.12*step(9.6,abs(mod(vSW.x-34.0+210.0,420.0)-210.0)); }'}); W.mats5=mats.length; }

  // --- 1927: a double-decked parlor coach from Washington, stood at the kerb with the town's name on its roof (TRN-022)
  function buildCoach(){
    if(W.era!=='1927') return; const Y=MAP.TOWN_Y, B=0x2a4a3e, L=0xe6dcc0, GL=0x4a5866, NK=0xb8b4a8, at=[[-9,-1],[-5,1],[6,1]].map(([k,s])=>({x:k*420+s*27, y:Y, z:-330, s:1, ry:s>0?0:Math.PI, c:0xffffff}));
    const g=bwMerge([{g:new T.BoxGeometry(38,24,128), m:bwM(0,26,-8,1), c:B}, {g:new T.BoxGeometry(38.6,2,128.6), m:bwM(0,39,-8,1), c:0xd6a03a}, {g:new T.BoxGeometry(37,15,126), m:bwM(0,47,-9,1), c:GL}, {g:new T.BoxGeometry(39,3,130), m:bwM(0,56,-9,1), c:L}, {g:new T.BoxGeometry(35,13,104), m:bwM(0,64,-19,1), c:GL}, {g:new T.BoxGeometry(39,4,112), m:bwM(0,73,-18,1), c:L},
      ...[-1,1].flatMap(s=>[...[-66,-50,-34,-18,-2,14,30,46].map(z=>({g:new T.BoxGeometry(1.4,16,3), m:bwM(s*18.6,47,z,1), c:B})), ...[-68,-54,-40,-26,-12,2,16,30].map(z=>({g:new T.BoxGeometry(1.4,14,3), m:bwM(s*17.7,64,z,1), c:L})), {g:new T.BoxGeometry(5,3,30), m:bwM(s*17,22,55,1), c:0x141016}]),
      {g:new T.BoxGeometry(26,20,30), m:bwM(0,24,68,1), c:B}, {g:new T.BoxGeometry(22,21,2), m:bwM(0,25,84,1), c:NK}, {g:new T.BoxGeometry(17,16,1), m:bwM(0,24,85.4,1), c:0x34343c}, {g:new T.BoxGeometry(1.2,16,1.4), m:bwM(0,24,85.6,1), c:NK}, {g:new T.BoxGeometry(34,2.4,3), m:bwM(0,14,87,1), c:NK},
      ...[-1,1].flatMap(s=>[{g:new T.SphereGeometry(3.6,8,6), m:bwM(s*13,32,84,1), c:0xf4ecd0}, ...[62,-46].flatMap(z=>[{g:new T.CylinderGeometry(11,11,5,14), m:bwM(s*17,11,z,1,1,1,0,0,Math.PI/2), c:0x1a1618}, {g:new T.CylinderGeometry(5,5,5.6,10), m:bwM(s*17,11,z,1,1,1,0,0,Math.PI/2), c:0xc83a2a}])])]);
    batch(g, at, {key:'coach', chunk:9000}); for(const q of at){ hfBox(q.x-19,q.x+19,q.z-76,q.z+76,Y+76,1); const s=q.ry?-1:1;
      SIGN_ROWS.push({x:q.x, y:Y+82, z:q.z+s*38, w:46, h:12, ry:q.ry, slot:signSlot('ATLANTIC CITY',{bg:'#f6eee0',fg:'#141016',font:'Anton'}), bulbs:0}); } W.coaches=at; }

  // --- 1987: the last summer of building at the Sultana (ARC-020: the real one's builder spent four hundred million dollars in fifteen
  //     months): a tower crane behind the domes, its arm going round with a load, and red lights on it at night
  function buildCrane(){
    W.crane=null; if(!Y87()) return; const x=590, z=-560, Y=MAP.TOWN_Y, H=1540, C=0xe8b820, S=[], w=11;
    for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]) S.push(bwStick([x+a*w,Y,z+b*w],[x+a*w,Y+H,z+b*w],3.2,C));
    for(let k=0;k<30;k++){ const y0=Y+H*k/30, y1=Y+H*(k+1)/30, f=k%2?1:-1; for(const s of [-1,1]) S.push(bwStick([x-f*w,y0,z+s*w],[x+f*w,y1,z+s*w],1.8,C), bwStick([x+s*w,y0,z-f*w],[x+s*w,y1,z+f*w],1.8,C)); }
    batch(bwGeo('boxc'), S, {key:'crane'}); hfBox(x-w,x+w,z-w,z+w,Y+H,2);
    const J=[], j=(a,b,t)=>J.push(bwStick(a,b,t,C)); for(const s of [-1,1]) j([-170,0,s*8],[520,0,s*8],2.6); j([-20,24,0],[500,18,0],2.6); for(let k=0;k<20;k++){ const a=-10+k*26, f=k%2?1:-1; j([a,0,f*8],[a+13,22,0],1.5); j([a+13,22,0],[a+26,0,-f*8],1.5); } j([0,0,0],[0,86,0],6); j([0,86,0],[400,20,0],1.4); j([0,86,0],[-160,2,0],1.4);
    J.push({x:-150,y:-24,z:0,s:46,sy:34,sz:22,c:0x8a8a90}, {x:14,y:-20,z:14,s:22,sy:24,sz:18,c:0xf2ece0});
    const G=new T.Group(); G.name='acw-crane'; G.position.set(x,Y+H,z); add(G); batch(bwGeo('boxc'), J, {key:'crane', parent:G, noChunk:true});
    const hook=new T.Group(); G.add(hook); batch(bwGeo('boxc'), [bwStick([0,0,0],[0,-240,0],1.2,0x2a2a30), {x:0,y:-256,z:0,s:54,sy:7,sz:16,c:0xb86a4c}, {x:0,y:-248,z:0,s:46,sy:6,sz:14,c:0xc8785a}], {key:'crane', parent:hook, noChunk:true});
    const lamp=new T.Mesh(new T.SphereGeometry(7,10,8), mat({key:'cranelamp', cel:false, frag:'{ diffuseColor.rgb=vec3(1.0,0.08,0.05)*(0.4+3.0*smoothstep(0.3,0.7,uNight)*step(0.5,fract(uT*0.5))); }'})); lamp.position.set(0,92,0); G.add(lamp);
    W.crane={x,z,y:Y+H,G}; W.anim.push(()=>{ const t=W.t*0.016; G.rotation.y=0.1+0.75*Math.sin(t)+0.2*Math.sin(t*2.3); hook.position.x=300+130*Math.sin(t*1.7+1); hook.rotation.z=0.03*Math.sin(W.t*0.9); }); }

  // --- the lamps along the rail in 1987: tall plain grey steel, a long curved arm out over the walk (STR-026). The globes by the doors stay.
  const swanLamp=()=>{ const G1=0x8c9298, P=[]; P.push({g:new T.CylinderGeometry(4,5,5,8), m:bwM(0,2.5,0,1), c:G1}, {g:new T.CylinderGeometry(1.7,2.6,98,8), m:bwM(0,49,0,1), c:G1});
    let py=97, pz=0; for(let k=1;k<=6;k++){ const a=k/6*2.5, y=97+17*Math.sin(a), z=-(17-17*Math.cos(a)), l=Math.hypot(y-py,z-pz); P.push({g:new T.CylinderGeometry(1.4,1.4,l+0.6,6), m:bwM(0,(y+py)/2,(z+pz)/2,1,1,1,Math.atan2(z-pz,y-py),0,0), c:G1}); py=y; pz=z; }
    P.push({g:new T.CylinderGeometry(3.2,6.4,6,10), m:bwM(0,py-1,pz,1,1,1,-0.35,0,0), c:0x6c7278}); return {g:bwMerge(P), y:py-4, z:pz}; };

  function buildShore5(){ buildStairs(); buildTherm(); buildRoofBoard(); buildDunes(); buildCoach(); buildCrane(); }
