
  // ---------- THE PIERS: an arch at each one's foot; the ballroom, the theatre and the diving horse on the Grand; the hippodrome; the wheel and the carousel ----------
  const PIER=k=>PIERS.find(p=>p.id===k);
  function pierArch(p, sub){
    const L=[], Y=MAP.DECK_Y, z=MAP.BW_Z1+20, hw=p.w/2-14, c=BW.CREAM, r=BW.RED;
    P_.box(L,p.x-hw-30,p.x-hw+30,Y,Y+190,z-30,z+30,c,0); P_.box(L,p.x+hw-30,p.x+hw+30,Y,Y+190,z-30,z+30,c,0);
    P_.dome(L,p.x-hw,Y+190,z,34,1.2,r); P_.dome(L,p.x+hw,Y+190,z,34,1.2,r);
    P_.box(L,p.x-hw,p.x+hw,Y+140,Y+176,z-10,z+10,r,0);
    winMesh(L,{name:'acw-arch'});
    SIGN_ROWS.push({x:p.x, y:Y+158, z:z-12, w:hw*2-70, h:34, ry:Math.PI, slot:signSlot(p.name,{bg:'#d6452f',fg:'#f6eee0',font:'Monoton'}), bulbs:1});
    if(sub) hfHang(p.x-hw*0.75,p.x+hw*0.75,z-13,z-9,Y+130,Y+106,2);   // (the board hangs under the beam; below it a bird goes through)
    if(sub) SIGN_ROWS.push({x:p.x, y:Y+118, z:z-12, w:hw*1.5, h:24, ry:Math.PI, slot:signSlot(sub,{bg:'#f3e3c0',fg:'#2c3a6b'}), bulbs:0});
  }
  function buildPiers(){
    if(NOW()) return buildPiersNow();
    const Y=MAP.DECK_Y;
    // the Grand Pier: an arch, the ballroom under its barrel roof, the theatre, and the diving horse at the end
    { const p=PIER('grand'); pierArch(p,'DIVING HORSE TWICE DAILY');
      const L=[], hw=120;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+110,560,1240,BW.WHITE,2);
      L.push({g:new T.CylinderGeometry(hw,hw,680,24,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2), m:bwM(p.x,Y+110,900,1,0.55,1), c:BW.RED}); hfBox(p.x-hw,p.x+hw,560,1240,Y+176,1,true);
      P_.box(L,p.x-hw-10,p.x+hw+10,Y+104,Y+112,550,1250,BW.CREAM,0);
      P_.box(L,p.x-110,p.x+110,Y,Y+100,1420,1920,0xf0dcc0,2); P_.gable(L,p.x,Y+100,1670,230,510,70,0x2c3a6b,0);
      winMesh(L,{name:'acw-ballroom'});
      SIGN_ROWS.push({x:p.x, y:Y+160, z:556, w:200, h:40, ry:Math.PI, slot:signSlot('BALLROOM',{bg:'#141016',fg:'#f0c050',font:'Monoton'}), bulbs:1});
      SIGN_ROWS.push({x:p.x, y:Y+80, z:1418, w:200, h:30, ry:Math.PI, slot:signSlot('VAUDEVILLE • PICTURES',{bg:'#2c3a6b',fg:'#f3e3c0'}), bulbs:1});
      W.ballroom=[p.x, Y+60, 900];
      // the diving horse: a tower with a long cleated ramp up its back, the tank at its foot, a grandstand facing it (d1_horse.js: the horse)
      buildDiveRig(p.x);
      W.horse=diveHorse(); }
    // the Hippodrome Pier: a great domed hall
    pierHipp(PIER('hipp'), false);
    // the Ocean Pier: booths, the carousel, the wheel, the anglers at its end
    { const p=PIER('wheel'); pierArch(p,'RIDES • GAMES • FISHING');
      const B=[], bc=[BW.RED,BW.TEAL,BW.MUST,0x2c3a6b,BW.PINK];
      for(let z=420; z<820; z+=80) for(const sx of [-1,1]){ const c=PICK(bc), L=[]; B.push({x:p.x+sx*90, y:Y, z, s:60, sy:50, sz:70, c}); hfBox(p.x+sx*90-30,p.x+sx*90+30,z-35,z+35,Y+50,1); }
      batch(bwGeo('box'), B, {key:'booth', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5,fract((vSW.x+vSW.z)/10.0))*step(vSW.y,${(Y+18).toFixed(1)})); }`});
      { const G=B.map(b=>({x:b.x, y:b.y+50, z:b.z, s:b.s+6, sy:22, sz:b.sz+6, c:BW.CREAM})); batch(bwGeo('gable'), G, {key:'roof'}); hfDrawn([[bwGeo('gable'), G]], true); }
      buildCarousel(p.x, 960); buildWheel(p.x, 1480); W.anglers=[p.x, p.z1-40]; }
  }
  // the Hippodrome Pier: a great domed hall (today a concert hall, the same dome)
  function pierHipp(p, now){
    const Y=MAP.DECK_Y; if(now) pierArchNow(p,'LIVE MUSIC • COMEDY • SHOWS'); else pierArch(p,'HIPPODROME • CIRCUS & REVUE');
    { const L=[], hw=110;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+130,700,1600,BW.CREAM,2); P_.box(L,p.x-hw-8,p.x+hw+8,Y+130,Y+142,692,1608,0xc4704a,0);
      P_.cyl(L,p.x,Y+142,1150,120,50,BW.CREAM,0,24); P_.dome(L,p.x,Y+192,1150,124,0.9,0x6aa890); P_.cyl(L,p.x,Y+300,1150,20,40,BW.CREAM,4,10); P_.dome(L,p.x,Y+340,1150,22,1.2,0xc4704a);
      for(const sx of [-1,1]){ P_.box(L,p.x+sx*hw-30,p.x+sx*hw+30,Y,Y+210,680,740,BW.CREAM,4); P_.dome(L,p.x+sx*hw,Y+210,710,32,1.3,0x6aa890); }
      winMesh(L,{name:'acw-hipp'}); W.hipp=[p.x,Y+300,1150];
      SIGN_ROWS.push({x:p.x, y:Y+170, z:676, w:180, h:34, ry:Math.PI, slot:signSlot(now?'HIPPODROME HALL':'HIPPODROME',now?{bg:'#141016',fg:'#6fe8ff',font:'Anton'}:{bg:'#1d5f63',fg:'#f0c050',font:'Monoton'}), bulbs:now?0:1}); }
  }
  // the diving horse's stage. A 1939 guide has three horses that "four times a day, gallop up a runway 45 ft. high and dive into a
  // pool of water, a girl rider perched on each back" (FUN-028). Here: 245 over the pier's deck, forty feet over the sea
  function buildDiveRig(tx){ const Y=MAP.DECK_Y, z0=2500, z1=2562, tz=2531, top=Y+245, zf=2896, tank=2398, TR=58, posts=[], red=[], L=[];
    const at=(a,b,k)=>[tx+a*(33-8*k), Y+(top-Y)*k, tz+b*(38-8*k)]; for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) posts.push(bwStick(at(a,b,0),at(a,b,1),4.6,BW.WHITE));
    const side=[[-1,-1,1,-1],[1,-1,1,1],[1,1,-1,1],[-1,1,-1,-1]]; for(let k=1;k<=4;k++) for(const [a,b,c,d] of side) posts.push(bwStick(at(a,b,k/5),at(c,d,k/5),2.6,BW.WHITE)); for(let k=0;k<5;k++) for(const [a,b,c,d] of side){ posts.push(bwStick(at(a,b,k/5),at(c,d,(k+1)/5),1.5,BW.WHITE)); posts.push(bwStick(at(c,d,k/5),at(a,b,(k+1)/5),1.5,BW.WHITE)); }
    // the ramp: planks with a cleat to every step, a solid board on either side, trestles under it
    const run=zf-z1, rise=top-Y, an=Math.atan2(rise,run), LN=Math.hypot(run,rise), py=z=>Y+rise*(zf-z)/run, deck=[], cl=[];
    for(let i=0;i<9;i++){ const z=zf-run*(i+0.5)/9; deck.push({x:tx, y:py(z)-1.6, z, s:33, sy:3, sz:LN/9+0.4, rx:an, c:i%2?0xb98a5c:0xad8054}); }
    for(let i=1;i<34;i++){ const z=zf-run*i/34; cl.push({x:tx, y:py(z)+0.6, z, s:29, sy:1.4, sz:1.8, rx:an, c:0x7a5236}); }
    for(const s of [-1,1]){ for(let i=0;i<3;i++){ const z=zf-run*(i+0.5)/3; deck.push({x:tx+s*16.6, y:py(z)+6.4, z, s:1.6, sy:12, sz:LN/3, rx:an, c:BW.WHITE}); red.push({x:tx+s*16.7, y:py(z)+12.6, z, s:2.6, sy:2, sz:LN/3, rx:an, c:BW.RED}); } }
    for(let i=1;i<8;i++){ const z=zf-run*i/7.6, h=py(z)-3; if(h-Y<14) continue; for(const s of [-1,1]) posts.push(bwStick([tx+s*(15+(h-Y)*0.05),Y,z],[tx+s*15,h,z],3.2,BW.WHITE)); const n=Math.max(1,Math.round((h-Y)/56)); for(let k=0;k<n;k++){ const a=Y+(h-Y)*k/n, b=Y+(h-Y)*(k+1)/n; posts.push(bwStick([tx-15,a,z],[tx+15,b,z],1.5,BW.WHITE)); posts.push(bwStick([tx+15,a,z],[tx-15,b,z],1.5,BW.WHITE)); posts.push(bwStick([tx-15.5,b,z],[tx+15.5,b,z],2.2,BW.WHITE)); } }
    for(const s of [-1,1]) for(let k=1;k<4;k++){ const za=zf-run*k*0.24-6; posts.push(bwStick([tx+s*15,py(za)-4,za],[tx+s*(25+4),Y+(top-Y)*0.02*k,tz+34],1.4,BW.WHITE)); }
    // the platform, its rails, the padded board they slide from, the ladder the girl goes up by
    deck.push({x:tx, y:top-2, z:tz, s:56, sy:4, sz:z1-z0+2, c:0xb98a5c}); red.push({x:tx, y:top-3.4, z:z0-1.4, s:58, sy:5, sz:2, c:BW.RED}); deck.push({x:tx, y:top-8.4, z:z0-7, s:36, sy:2.4, sz:20, rx:-0.92, c:0x2c3a6b}); for(const k of [-1,0,1]) red.push({x:tx+k*12, y:top-7.4, z:z0-8, s:4, sy:1.4, sz:18, rx:-0.92, c:BW.WHITE});
    for(const s of [-1,1]){ for(const h of [15,30]) posts.push(bwStick([tx+s*26.6,top+h,z0+4],[tx+s*26.6,top+h,z1-2],2.2,h>20?BW.RED:BW.WHITE)); for(const z of [z0+4,tz,z1-2]) posts.push(bwStick([tx+s*26.6,top,z],[tx+s*26.6,top+30,z],2.6,BW.WHITE)); for(const z of [z0+4,z1-2]){ posts.push(bwStick([tx+s*26.6,top+30,z],[tx+s*26.6,top+76,z],1.4,BW.WHITE)); red.push({x:tx+s*26.6+8, y:top+71, z, s:15, sy:8, sz:0.8, c:s>0?BW.RED:BW.MUST}); } }
    for(const s of [-1,1]) posts.push(bwStick([tx+42,Y,tz+s*4.6],[tx+29,top+22,tz+s*4.6],1.7,0xd8d0c4)); for(let k=1;k<31;k++){ const u=k/31; posts.push(bwStick([tx+42-13*u,Y+(rise+22)*u,tz-4.6],[tx+42-13*u,Y+(rise+22)*u,tz+4.6],1.2,0xd8d0c4)); }
    batch(bwGeo('boxc'), posts, {key:'lattice'}); batch(bwGeo('boxc'), deck.concat(red), {key:'rampdeck', inkW:0.7}); batch(bwGeo('boxc'), cl, {key:'rampcleat', ink:false}); hfDrawn([[bwGeo('boxc'), deck]], true);
    // the tank: staves and hoops, a rim to look over, eleven feet deep the riders said; boards out of it and down to the deck
    P_.cyl(L,tx,Y,tank,TR,40,0x2c3a6b,0,28); winMesh(L,{name:'acw-horse-tank'});
    const T1=[{g:new T.CylinderGeometry(TR+0.1,TR+0.1,8,28,1,true), m:bwM(tx,Y+42,tank,1), c:0x2c3a6b},{g:new T.CylinderGeometry(TR-2.4,TR-2.4,8,28,1,true).scale(-1,1,1), m:bwM(tx,Y+42,tank,1), c:0x3a7a8c}]; for(const [h,c] of [[9,BW.MUST],[25,BW.MUST],[45,BW.WHITE]]) T1.push({g:new T.TorusGeometry(TR+0.8,h>40?2.4:1.3,6,36).rotateX(Math.PI/2), m:bwM(tx,Y+h,tank,1), c}); for(let k=0;k<28;k++){ const a=k/28*6.28318; T1.push({g:new T.BoxGeometry(1.2,45,0.8), m:bwM(tx+Math.cos(a)*(TR+0.2),Y+22.5,tank+Math.sin(a)*(TR+0.2),1,1,1,0,-a,0), c:0x1e2a52}); }
    for(let k=0;k<7;k++){ const a=Math.PI+k/7*6.28318+0.45, x=tx+Math.cos(a)*(TR+1), z=tank+Math.sin(a)*(TR+1), st=new T.CircleGeometry(6,5); T1.push({g:st, m:bwM(x,Y+17,z,1,1,1,0,Math.PI/2-a,0), c:BW.CREAM}); } const tm=solid(bwMerge(T1),0xffffff,{key:'horse1'}); tm.name='acw-tank-hoops'; add(tm);
    const ex=[]; for(const s of [-1,1]) ex.push({x:tx+TR+34, y:Y+29, z:tank+s*15, s:78, sy:8, sz:1.6, rz:-Math.atan2(46,66), c:BW.WHITE}); ex.push({x:tx+TR+33, y:Y+22, z:tank, s:80, sy:3, sz:29, rz:-Math.atan2(46,66), c:0xb98a5c}); for(let k=1;k<9;k++) ex.push({x:tx+TR+66*k/9, y:Y+46-46*k/9+1.6, z:tank, s:1.8, sy:1.6, sz:26, rz:-Math.atan2(46,66), c:0x7a5236}); for(const x of [22,44]) for(const s of [-1,1]) ex.push({x:tx+TR+x, y:Y+(46-46*x/66)/2-1, z:tank+s*12, s:3, sy:46-46*x/66, sz:3, c:BW.WHITE}); batch(bwGeo('boxc'), ex, {key:'rampdeck', inkW:0.7}); hfDrawn([[bwGeo('boxc'), ex.slice(2,3)]], true);
    const water=new T.Mesh(new T.CircleGeometry(TR-3,28).rotateX(-Math.PI/2), mat({key:'tankw', cel:false, frag:`{ float r=length(vSW.xz-vec2(${tx.toFixed(1)},${tank.toFixed(1)})); diffuseColor.rgb=mix(${bwG3(0x4ab6c2)}, ${bwG3(0x1a3466)}, uNight)*(0.92+0.08*sin(r*0.4-uT*6.0)); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xd8f2f0)}*(1.0-0.5*uNight), 0.55*step(0.93,sin(r*0.33-uT*2.2+2.0*sin(atan(vSW.z-${tank.toFixed(1)},vSW.x-${tx.toFixed(1)})*3.0+uT*0.4)))); }`}));
    water.position.set(tx, Y+43, tank); add(water);
    // the stand: three steps of benches, a rail before the front row, bunting
    const S=[]; P_.box(S,tx-160,tx+160,Y,Y+12,2200,2260,BW.WOOD,0); P_.box(S,tx-160,tx+160,Y+12,Y+24,2170,2230,BW.WOOD,0); P_.box(S,tx-160,tx+160,Y+24,Y+36,2140,2200,BW.WOOD,0); winMesh(S,{name:'acw-horse-stand'});
    const R=[]; for(let i=0;i<=8;i++) R.push(bwStick([tx-160+i*40,Y,2274],[tx-160+i*40,Y+20,2274],2.2,BW.WHITE)); R.push(bwStick([tx-160,Y+20,2274],[tx+160,Y+20,2274],2.4,BW.WHITE)); batch(bwGeo('boxc'), R, {key:'rail'});
    SIGN_ROWS.push({x:tx, y:top-34, z:z0-6, w:118, h:30, ry:Math.PI, slot:signSlot('THE DIVING HORSE',{bg:'#d6452f',fg:'#f6eee0'}), bulbs:1});
    W.horseRig={tx, tz, top, tankY:Y+43, tankZ:tank, TR, zf, z1, z0, py:z=>z>=zf ? Y : z<=z1 ? top : py(z), foot:[tx,Y,2922]}; }
  // the diving horse and his rider (a white horse, a girl in a red bathing suit), who go by the pier's clock (horseTick)
  function diveHorse(){ const K=0x8a2a24, h=hsLive({coat:'white', thin:(B,q)=>{ hsStrap(B,q,3.2,[2.9,2.95],K); hsStrap(B,q,9.6,[2.3,1.95],K); }, also:(B,q)=>{   // a bridle, and the band round him that she holds by
        const u=q.up, st=[]; for(let i=0;i<=12;i++){ const a=i/12*6.28318, c=Math.cos(a); st.push([Math.sin(a)*(6.9-0.7*c),28.6+u+c*(c>0?8.8:10.0),7.4+0.8*c,0.9,0.45,K]); } hbTube(B,st,4); const g=[0,38.4+u,7.6]; hbTube(B,[[-2.4,g[1]-0.4,g[2],0.5,0.5,K],[-1.6,g[1]+1.3,g[2]+0.5,0.5,0.5,K],[1.6,g[1]+1.3,g[2]+0.5,0.5,0.5,K],[2.4,g[1]-0.4,g[2],0.5,0.5,K]],4); }}), r=rgLive();
    h.m.rotation.order='YXZ'; r.m.rotation.order='YXZ'; add(h.m); add(r.m); sunLive(h.m); sunLive(r.m); h.cast=h.m.children.filter(c=>/-cast$/.test(c.name)).concat(r.m.children.filter(c=>/-cast$/.test(c.name))); return {g:h.m, h, r, t:0, ph:'wait', q:new T.Vector3()}; }
  const HORSE_T=72;   // one show: the wait, the gallop up, a pause on top, the dive, the swim, the walk round to the foot of the ramp
  const HS_DIVE={f:[[0.55,0.75,-0.7,-0.5,0],[0.35,0.5,-1.0,-0.5,0]],h:[[-0.85,0.1,0.15,-0.6,-0.2],[-0.65,0.05,0.2,-0.7,-0.2]],neck:-0.42,head:0.42,tail:0.95,sway:0.4}, HS_EDGE={f:[[0.2,0.25,-0.1,0.1,0],[0.05,0.1,-0.05,0,0]],h:[[0.45,-0.55,0.35,-0.1,0],[0.35,-0.5,0.35,-0.1,0]],neck:-0.5,head:-0.15,tail:0.3};
  function horseTick(dt){
    const H=W.horse, R=W.horseRig; if(!H) return; const t=(W.t+20)%HORSE_T, g=H.g, Y=MAP.DECK_Y, cam=camera.position, near=Math.hypot(cam.x-R.tx,cam.z-R.tankZ)<2600; H.fr=(H.fr||0)+1;
    const cl=(a,b)=>clamp((t-a)/(b-a),0,1), sm=(a,b)=>{ const u=cl(a,b); return u*u*(3-2*u); }, wr=a=>((a+Math.PI)%6.28318+6.28318)%6.28318-Math.PI;
    let ph='wait', p, x=R.tx, z=R.foot[2], y=Y, yaw=Math.PI, pit=0, vis=true, cy=null, gait=0;
    if(t<20){ const paw=t>6 && t<9.5 ? Math.max(0,Math.sin((t-6)*5.4)) : 0; p={f:[[0.2*paw,0.55*paw,-1.2*paw,-0.3*paw,0],[0,0,0,0,0]],h:[[0,0,0,0,0],[0.14*sm(10,12),-0.16*sm(10,12),0.34*sm(10,12),-0.7*sm(10,12),0]],neck:-0.1+0.09*Math.sin(t*0.9)-0.55*sm(13,14.5)*(1-sm(17.4,18.6)),head:-0.05+0.08*Math.sin(t*1.7),look:0.35*Math.sin(t*0.5),tail:0.2,sway:0.6}; }
    else if(t<27){ const k=cl(20,27), d=(k*0.25+0.75*k*k*(1.5-0.5*k))*1; ph='climb'; z=lerp(R.foot[2],2548,d); const a=z-11, b=z+14, ya=R.py(a), yb=R.py(b); y=(ya*14+yb*11)/25; pit=-Math.atan2(ya-yb,25); H.w=(H.w||0)+dt*lerp(6,11.5,sm(20,21.6))*(1-0.5*sm(26,27)); const G=hsGait(H.w,0.85,1-0.85*sm(26.4,27)); y+=2.2*Math.max(0,Math.sin(H.w+0.5)); pit+=0.07*Math.sin(H.w+1.4); p=Object.assign(G,{neck:-0.42+0.1*Math.sin(H.w),head:0.2,tail:0.75,sway:0.4}); gait=1; }
    else if(t<33){ const k=sm(28.4,30), e=sm(30.8,32.6); ph='top'; z=lerp(2548,2524,k)-14*e; y=R.top-3*e; pit=0.5*e; const G=hsGait((t-28.4)*5.6,0.1,k>0 && k<1 ? 0.8 : 0); G.neck=-0.05; G.head=0.05; G.tail=0.25; p=hsMix(G,HS_EDGE,e); p.sway=0.4; p.look=0.3*Math.sin(t*1.3)*(1-e); }
    else if(t<34.36){ const u=t-33, k=u/1.36; ph='dive'; z=2510-82*u; cy=R.top+24-111.5*u*u; pit=lerp(0.5,1.32,Math.sin(Math.min(1,k*1.25)*1.5708)); p=hsMix(HS_EDGE,HS_DIVE,Math.min(1,k*2.6)); }
    else if(t<41){ ph='swim'; const k=sm(35.6,41); vis=t>35.6; x=R.tx+lerp(-14,26,k); z=R.tankZ+lerp(-10,0,k); yaw=lerp(Math.PI,Math.PI/2,sm(35.4,38.4)); cy=R.tankY-34+30*sm(35.5,36.6)+0.9*Math.sin(t*2.6); pit=-0.3; p=Object.assign(hsGait(t*5.2,0.35,1.2),{neck:0.22+0.05*Math.sin(t*2.6),head:0.3,tail:0.5,sway:0.8}); }
    else if(t<45.4){ const k=cl(41,45.4); ph='swim'; x=R.tx+lerp(26,124,k); z=R.tankZ; yaw=Math.PI/2; const yy=q=>q<R.TR ? lerp(R.tankY-30,Y+47,sm3(0.5,1,q/R.TR)) : lerp(Y+47,Y,clamp((q-R.TR)/66,0,1)), a=yy(x+11-R.tx), b=yy(x-14-R.tx); y=(a*14+b*11)/25; pit=-Math.atan2(a-b,25); p=Object.assign(hsGait(t*6.4,0.3,1),{neck:0.05+0.06*Math.sin(t*6),head:0.05,tail:0.3,sway:0.9}); }
    else if(t<63.4){ const k=cl(46.2,63.4), T1=sm(45,47); ph='walk'; x=R.tx+124; z=lerp(R.tankZ,R.foot[2],k); yaw=lerp(Math.PI/2,0,T1); const sh=t>47.6 && t<49.4 ? 1 : 0; p=Object.assign(hsGait(t*3.75,0,t>45.6 && t<63.2 ? 1 : 0.3),{neck:-0.12+0.05*Math.sin(t*7.5),head:-0.02,look:sh*0.5*Math.sin(t*17),tail:0.2,sway:0.5+sh}); }
    else { const k=cl(64.4,68.8); ph='walk'; x=R.tx+124*(1-k); z=R.foot[2]; yaw=lerp(lerp(0,-Math.PI/2,sm(63.2,65)),-Math.PI,sm(68,70.4)); p=Object.assign(hsGait(t*3.75,0,t<70.2 ? 1 : 0),{neck:-0.12+0.05*Math.sin(t*7.5),head:-0.02,tail:0.2,sway:0.5}); }
    p.t=W.t; g.rotation.set(pit,yaw,0,'YXZ'); g.updateMatrix();
    if(cy!=null){ const c=Math.cos(pit), s=Math.sin(pit); g.position.set(x-Math.sin(yaw)*27*s, cy-27*c, z-Math.cos(yaw)*27*s); } else g.position.set(x,y,z);
    g.visible=vis; if(ph==='dive'){ if(!H.splash && t>34.0){ H.splash=true; burst(R.tx, R.tankY+4, R.tankZ, 0xeaf6ff, 46, 100, 1.0, 7); burst(R.tx, R.tankY+4, R.tankZ, 0xffffff, 28, 66, 0.8, 5); W.horseSplashT=W.t; } }
    else if(ph!=='swim') H.splash=false; if(ph==='swim' && vis && Math.floor(t*1.6)!==H.rip){ H.rip=Math.floor(t*1.6); if(t<42) burst(g.position.x, R.tankY+2, g.position.z, 0xeaf6ff, 7, 26, 0.5, 4); }
    H.ph=ph; for(const c of H.h.cast) c.layers.mask=ph==='swim' && t<43 || t>34 && t<43 ? 0 : 1; const skip=!near && H.fr%6; if(!skip) H.h.pose(p);
    // the girl: up the ladder, on the rail till he comes, on his back, off again at the foot of the boards, and a wave to the stand
    { const r=H.r, m=r.m, ST=RG.stand; let J=RG.ride, left=null, rx, ry, rz, yw=0, pt=0; const lad=R.tx+42, dive=ph==='dive' || t>=33 && t<36, seat=H.q.set(0,38.6,dive?1.0:0.2);
      const onHorse=t>=28.2 && t<46.4;
      if(onHorse){ seat.applyEuler(g.rotation).add(g.position); rx=seat.x; ry=seat.y; rz=seat.z; yw=yaw; pt=pit; J=ph==='dive' || t>31 && t<33 ? rgMix(RG.ride,RG.dive,ph==='dive'?1:sm(31,32.8)) : t>42.6 && t<45.6 ? RG.ride : RG.ride; if(t>41.6 && t<45.4){ const w=Math.sin(t*9)*2; left=null; J=Object.assign({},RG.ride,{el:[7.4,14.6,1.2],ha:[7.2+w,21.2,2.2]}); left={el:RG.ride.el,ha:RG.ride.ha}; } m.visible=vis; }
      else { m.visible=true; const rail=[R.tx+26.6,R.top+32.4,R.tz-2];
        if(t>=46.4 && t<48){ const k=sm(46.4,48); rx=lerp(R.tx+124,R.tx+108,k); rz=R.tankZ+6; ry=lerp(Y+39,Y+20.4,k*k); yw=lerp(yaw,Math.PI,k); J=rgMix(RG.ride,ST,k); }
        else if(t>=48 && t<53){ const w=t*6.2, s=Math.sin(w), c=Math.max(0,Math.cos(w)), c2=Math.max(0,-Math.cos(w)), leg=(q,h)=>({kn:[2,-9.4+1.6*h,0.7+3.4*q+2.0*h],an:[1.9,-18.9+3.4*h,-0.3+6.2*q-2.6*h],to:[2.3,-20.0+3.6*h,3.0+6.2*q-2.4*h],el:[5.2,6.4,-0.8-3*q],ha:[4.9,1.0,1.6-5*q]}); rx=lerp(R.tx+108,R.tx+70,cl(48,53)); rz=lerp(R.tankZ+6,R.tz-60,cl(48,53)); ry=Y+20.2-0.4*Math.abs(s); yw=-0.36; J=Object.assign({},ST,leg(s,c)); left=leg(-s,c2); }
        else if(t>=53 && t<60){ const w=Math.sin(t*8.4)*2.2, k=sm(53,53.8)*(1-sm(59.2,60)); rx=R.tx+70; rz=R.tz-60; ry=Y+20.2; yw=lerp(-0.36,Math.PI,k); J=rgMix(ST,Object.assign({},RG.wave,{ha:[7+w,21.4,2]}),k); left={el:ST.el,ha:ST.ha}; }
        else if(t>=60 && t<62.4){ const k=cl(60,62.2), w=t*6.2, s=Math.sin(w), c=Math.max(0,Math.cos(w)), c2=Math.max(0,-Math.cos(w)), leg=(q,h)=>({kn:[2,-9.4+1.6*h,0.7+3.4*q+2.0*h],an:[1.9,-18.9+3.4*h,-0.3+6.2*q-2.6*h],to:[2.3,-20.0+3.6*h,3.0+6.2*q-2.4*h],el:[5.2,6.4,-0.8-3*q],ha:[4.9,1.0,1.6-5*q]}); rx=lerp(R.tx+70,lad+7,k); rz=lerp(R.tz-60,R.tz,k); ry=Y+20.2; yw=lerp(-0.36,-Math.PI/2,sm(61.6,62.4)); J=Object.assign({},ST,leg(s,c)); left=leg(-s,c2); }
        else { const T0=t>=62.4 ? t-62.4 : t+HORSE_T-62.4, k=Math.min(1,T0/15.6), e=clamp((T0-15.6)/1.8,0,1);   // (up the ladder, a rung at a time; over the rail; then she sits and waits for him)
          const st=k*13, f=st%1, od=Math.floor(st)%2, u1=od?f:1-f, limb=(a)=>({kn:[2.2,-9+5.2*a,2.6+4.0*a],an:[2.0,-18.4+7.2*a,3.4],to:[2.2,-18.8+7.2*a,6.2],el:[4.6,11.5+4*(1-a),1.0],ha:[2.6,12.6+7*(1-a),6.4]}); const ux=lad-13*k+7.2, uy=Y+20.4+(R.top+30-Y-20.4)*k;
          rx=lerp(ux,rail[0],e); ry=lerp(uy,rail[1],e)+4*Math.sin(e*Math.PI); rz=lerp(R.tz,rail[2],e); yw=-Math.PI/2; const C=Object.assign({},ST,{ch:[0,9,0.6],nk:[0,13.2,1.0],hd:[0,17.4,1.6]},limb(u1)); J=e>0 ? rgMix(C,RG.sit,e) : C; left=e>0 ? rgMix(limb(1-u1),RG.sitL||(RG.sitL={kn:RG.sit.kn,an:RG.sit.an,to:RG.sit.to,el:RG.sit.el,ha:RG.sit.ha}),e) : limb(1-u1);
          if(t>27.2 && t<28.2){ const q=sm(27.2,28.2); seat.applyEuler(g.rotation).add(g.position); rx=lerp(rail[0],seat.x,q); ry=lerp(rail[1],seat.y,q)+5*Math.sin(q*Math.PI); rz=lerp(rail[2],seat.z,q); yw=lerp(-Math.PI/2,-Math.PI,q); J=rgMix(RG.sit,RG.ride,q); left=null; } } }
      m.position.set(rx,ry,rz); m.rotation.set(pt,yw,0,'YXZ'); if(!skip) r.pose(J,left); }
  }
  const sm3=(a,b,v)=>{ const u=clamp((v-a)/(b-a),0,1); return u*u*(3-2*u); };
  // the carousel: carved horses on twisted brass, two abreast, going round as they do in America, against the clock, with the side they
  // were carved for turned to the crowd. Over them the rounding boards with their mirrors and bulbs; in the middle a drum of mirrors
  const CR_POSE=[ {f:[[0.62,0.75,-1.75,-0.7,0],[0.42,0.5,-1.5,-0.7,0]],h:[[0.55,-0.75,0.35,-0.5,0],[0.32,-0.55,0.35,-0.5,0]],neck:0.16,head:-0.32,tail:0.55},      // gathered to leap
    {f:[[0.85,0.55,-0.75,-0.5,0],[0.6,0.75,-1.6,-0.6,0]],h:[[-0.5,-0.15,0.1,-0.5,0],[-0.3,-0.2,0.15,-0.5,0]],neck:-0.12,head:0.18,tail:0.8},                      // stretched out
    {f:[[0.5,0.95,-1.9,-0.6,0],[0.1,0.1,-0.1,0.1,0]],h:[[0.12,-0.1,0.05,0,0],[-0.22,0.02,0.05,0.1,0]],neck:0.3,head:-0.55,tail:0.35},                            // a prancer, one foot up, his chin tucked in
    {f:[[0.72,0.6,-1.5,-0.7,0],[0.72,0.6,-1.5,-0.7,0]],h:[[0.2,-0.45,0.3,-0.4,0],[-0.1,-0.35,0.3,-0.4,0]],neck:0.02,head:0.05,look:-0.4,tail:0.7} ];               // both knees up, looking out at the crowd
  function carouselHorse(i, C){ return hbGeo(hsBuild(CR_POSE[i%4], {coat:C.coat, lo:true, flow:0.35, long:7.6, also:(B,q)=>{ const u=q.up, shell=(z0,z1,g,col,lo)=>{ const st=[]; for(let k=0;k<=8;k++){ const a=(k/8-0.5)*2*lo, c=Math.cos(a), s=Math.sin(a); st.push([s*(7.2+g),28.4+u+c*(8.2+g),(z0+z1)/2,0.55,(z1-z0)/2,col]); } const n=6, i0=B.P.length/3, cc=hbCol(col);
          st.forEach((p,j)=>{ const a=(j/8-0.5)*2*lo, nx=Math.sin(a), ny=Math.cos(a); for(let k=0;k<n;k++){ const b=k/n*6.28318; B.P.push(p[0]+nx*0.5*Math.cos(b),p[1]+ny*0.5*Math.cos(b),p[2]+p[4]*Math.sin(b)); B.C.push(...cc); } }); for(let j=0;j<st.length-1;j++) for(let k=0;k<n;k++){ const k1=(k+1)%n, a=i0+j*n+k, b=i0+j*n+k1; B.I.push(a,b,b+n,a,b+n,a+n); } };
        shell(-9,8,0.35,C.a,1.75); shell(-7.4,6.4,0.8,C.b,1.45); shell(-4.6,4.4,1.25,0x7a3a26,1.15); hbTube(B,[[-3.4,37.4+u,-5.2,2.2,0.9,0x7a3a26],[0,39.4+u,-5.8,2.4,0.9,0x7a3a26],[3.4,37.4+u,-5.2,2.2,0.9,0x7a3a26]],6);
        for(const [z,c,r] of [[13.4,C.a,1.0],[11.4,C.g,0.5]]){ const st=[]; for(let k=0;k<=10;k++){ const a=k/10*6.28318, cs=Math.cos(a); st.push([Math.sin(a)*(6.4-0.4*cs),28.6+u+cs*(cs>0?7.6:8.8),z+2.4*(1-cs)*0.5,r,0.42,c]); } hbTube(B,st,4); }
        for(const s of [-1,1]) for(const [y,z] of [[27,16.4],[24.4,14.6],[30,15.2]]) hbBall(B,s*(y>28?5.6:4.6),y+u,z,0.7,1.5,1.5,s<0?C.g:C.b,6,3);
        const ring=(s,w)=>{ const st=[]; for(let k=0;k<=8;k++){ const a=k/8*6.28318; st.push([...q.at(s,0.2+Math.cos(a)*w[0],Math.sin(a)*w[1]),0.42,0.42,C.b]); } hbTube(B,st,4); }; ring(3.0,[3.0,3.0]); ring(10.0,[2.35,2.0]); }})); }
  const CR_SET=[ {coat:'white',a:0xc23a30,b:0x2c6a8a,g:0xf0c050}, {coat:'bay',a:0x2f8a6a,b:0xf0c050,g:0xf6eee0}, {coat:'cream',a:0x2c3a8a,b:0xd6452f,g:0xf0c050}, {coat:'black',a:0xd6452f,b:0xf0c050,g:0xf6eee0}, {coat:'gold',a:0x7a3a8a,b:0x5ac0b0,g:0xf6eee0}, {coat:'grey',a:0xd87a9a,b:0x2c3a6b,g:0xf0c050} ];
  function buildCarousel(x, z){
    const Y=MAP.DECK_Y, L=[], old=!TODAY() && !Y87(), LOC={vdecl:'varying vec3 vLp;\n', vtx:'vLp=bp;', fdecl:'varying vec3 vLp;\n'}, G=new T.Group(); G.position.set(x,Y,z); add(G); const g3=bwG3;
    P_.cyl(L,x,Y,z,132,3,BW.WOOD,0,32); winMesh(L,{name:'acw-carousel'});
    // what turns: the floor, the drum, the rounding boards and the top
    const floor=solid(new T.CylinderGeometry(124,124,5,32).translate(0,6,0), 0xffffff, Object.assign({key:'crfloor', frag:`{ float r=length(vLp.xz), a=atan(vLp.z,vLp.x); vec3 w=mix(${g3(0xb98a5c)}, ${g3(0xa87a50)}, step(0.5,fract(r/7.0))); w=mix(w, ${g3(0x7a5236)}, step(0.93,fract(r/7.0))); w=mix(w, ${g3(BW.RED)}, step(117.0,r)); diffuseColor.rgb=vLp.y>8.4 ? w : mix(${g3(BW.RED)}, ${g3(BW.GOLD)}, step(0.5,fract(a*32.0/6.28318))); }`},LOC)); G.add(floor);
    // (the drum: twelve sides, a mirror and a painted view in turn, each in a gilt frame. The views: the sea with a sail, and hills)
    const drum=solid(new T.CylinderGeometry(27,29,84,24).translate(0,50,0), 0xffffff, Object.assign({key:'crdrum', frag:`{ float a=atan(vLp.z,vLp.x)*12.0/6.28318, i=floor(a), u=fract(a)-0.5, v=(vLp.y-8.0)/84.0; vec3 c=${g3(BW.CREAM)}; float o=length(vec2(u*2.3,(v-0.55)*2.35)), n=smoothstep(0.3,0.8,uNight);
      vec3 mir=mix(${g3(0x9fc4d0)}, ${g3(0xe8f4f4)}, step(0.5,fract((u*1.4+v*2.2)*1.6+uT*0.12))), view=v<0.5+0.02*sin(u*30.0) ? mix(${g3(0x2f8f9f)}, ${g3(0x57b0b4)}, step(0.6,fract(v*24.0+0.1*sin(u*20.0)))) : ${g3(0xf6d8a8)}; view=mix(view, ${g3(0xfaf4ea)}, step(abs(u-0.05)*3.2,max(0.0,0.72-v))*step(0.5,v)*step(v,0.72));
      c=mix(c, ${g3(BW.GOLD)}, step(o,0.93)); c=mix(c, mod(i,2.0)<0.5 ? mir*(1.0-0.3*n) : view, step(o,0.8)); c=mix(c, ${g3(BW.RED)}, step(0.45,abs(u))); c=mix(c, ${g3(BW.GOLD)}, step(abs(v-0.05),0.03)+step(abs(v-0.95),0.03)); diffuseColor.rgb=c;
      float b=step(0.44,abs(u))*step(length(vec2((abs(u)-0.5)*13.0,fract(v*14.0)-0.5)),0.3); diffuseColor.rgb=mix(diffuseColor.rgb, ${g3(0xffe0a0)}*(1.0+1.6*n), b); }`},LOC)); G.add(drum);
    const PN=16, crown=solid(bwMerge([{g:new T.CylinderGeometry(132,128,22,48,1,true), m:bwM(0,103,0,1), c:0xffffff},{g:new T.TorusGeometry(132,1.8,6,48).rotateX(Math.PI/2), m:bwM(0,114,0,1), c:0xffffff},{g:new T.TorusGeometry(128,1.5,6,48).rotateX(Math.PI/2), m:bwM(0,92,0,1), c:0xffffff}]), 0xffffff, Object.assign({key:'crcrown', side:T.DoubleSide, frag:`{ float a=atan(vLp.z,vLp.x)*${PN.toFixed(1)}/6.28318, i=floor(a), u=fract(a)-0.5, v=(vLp.y-92.0)/22.0, n=smoothstep(0.3,0.8,uNight); vec3 c=mod(i,2.0)<0.5 ? ${g3(0x2c6a6a)} : ${g3(BW.RED)};
      float o=length(vec2(u*3.2,(v-0.52)*2.5)); c=mix(c, ${g3(BW.GOLD)}, step(o,1.0)); c=mix(c, mix(${g3(0xa8ccd6)}, ${g3(0xeef6f4)}, step(0.5,fract((u*2.0+v)*1.5+uT*0.1)))*(1.0-0.3*n), step(o,0.8)); float sc=length(vec2(abs(abs(u)-0.4)*5.0,(v-0.5)*1.6)); c=mix(c, ${g3(0xf6e2a8)}, step(sc,0.5)*step(0.28,sc));
      c=mix(c, ${g3(BW.GOLD)}, step(v,0.09)+step(0.91,v)); c=mix(c, ${g3(BW.CREAM)}, step(0.47,abs(u))); float bu=fract(a*7.0)-0.5, on=0.55+0.45*step(0.5,fract(floor(a*7.0)*0.5+floor(uT*2.0)*0.5)); float b=step(length(vec2(bu*1.0,(v-0.045)*3.0)),0.3)+step(length(vec2(bu*1.0,(v-0.955)*3.0)),0.3); c=mix(c, ${g3(0xffe6b0)}*(1.0+1.7*n*on), min(1.0,b)); diffuseColor.rgb=c; }`},LOC)); G.add(crown);
    // (scallops hanging from the boards, the ribs under the top with their rows of bulbs, the top itself in stripes, a gilt ball and a flag)
    const sw=[]; for(let i=0;i<PN;i++){ const a=(i+0.5)/PN*6.28318; sw.push({g:new T.BoxGeometry(100,3.4,3), m:bwM(Math.cos(a)*78,98,Math.sin(a)*78,1,1,1,0,-a,0), c:BW.WHITE}); for(let k=0;k<5;k++) sw.push({g:new T.SphereGeometry(1.7,6,4), m:bwM(Math.cos(a)*(40+k*18),95.4,Math.sin(a)*(40+k*18),1), c:0xffe0a0}); }
    for(let i=0;i<PN*2;i++){ const a=(i+0.5)/PN/2*6.28318; sw.push({g:new T.SphereGeometry(6.4,8,4,0,6.28318,Math.PI/2,Math.PI/2), m:bwM(Math.cos(a)*128,92,Math.sin(a)*128,0.35,0.9,1,0,-a,0), c:i%2?BW.CREAM:BW.GOLD}); }
    const ribs=solid(bwMerge(sw), 0xffffff, Object.assign({key:'crribs', frag:'{ float n=smoothstep(0.3,0.8,uNight); if(vLp.y<97.0 && vLp.y>93.0 && length(vLp.xz)<118.0) diffuseColor.rgb*=1.0+1.8*n; }'},LOC)); G.add(ribs);
    const lid=new T.Mesh(new T.CircleGeometry(127,32).rotateX(Math.PI/2), mat(Object.assign({key:'crlid', frag:`{ float a=atan(vLp.z,vLp.x); diffuseColor.rgb=mix(${g3(0xf6e6c4)}, ${g3(0xe8b0a0)}, step(0.5,fract(a*${PN.toFixed(1)}/6.28318)))*(0.8-0.2*uNight); }`},LOC))); lid.position.y=101; G.add(lid);
    const top=solid(new T.CylinderGeometry(9,134,62,32,1).translate(0,145,0), 0xffffff, Object.assign({key:'crtop', frag:`{ float a=atan(vLp.z,vLp.x); vec3 c=mix(${g3(BW.RED)}, ${g3(BW.CREAM)}, step(0.5,fract(a*${PN.toFixed(1)}/6.28318))); diffuseColor.rgb=mix(c, ${g3(BW.GOLD)}, step(length(vLp.xz),14.0)); }`},LOC)); G.add(top);
    const fl=solid(bwMerge([{g:new T.CylinderGeometry(6,9,9,12), m:bwM(0,180,0,1), c:BW.GOLD},{g:new T.SphereGeometry(7,10,8), m:bwM(0,190,0,1), c:BW.GOLD},{g:new T.CylinderGeometry(0.9,0.9,34,6), m:bwM(0,212,0,1), c:BW.WHITE},{g:new T.BoxGeometry(22,11,0.8), m:bwM(11.5,222,0,1), c:BW.RED},{g:new T.BoxGeometry(22,3.4,1), m:bwM(11.5,222,0,1), c:BW.CREAM}]), 0xffffff, {}); G.add(fl);
    hfDisc(x,z,120,Y+150,1,false,Y+90); hfDisc(x,z,109,Y+90,1);   // (the horses going round are no way through, nor their riders' feet)
    // the horses: ten outside, eight within, of four carvings and six coats; brass poles; two seats like shells for those who won't ride
    for(let i=0;i<12;i++) rnd();   // (the old carousel's twelve colours: drawn still, or the whole town after it is dealt out anew and people sit in one another)
    const RW=[]; for(let i=0;i<10;i++) RW.push({r:99,a:i/10*6.28318,s:0.8,v:i%6,k:i}); for(let i=0;i<8;i++) if(i%4!==3) RW.push({r:64,a:(i+0.5)/8*6.28318,s:0.68,v:(i*5+2)%6,k:i+3});
    const by=new Map(); for(const h of RW){ const q=h.v; (by.get(q)||by.set(q,[]).get(q)).push(h); } const bs=[]; for(const [v,l] of by) bs.push([batch(carouselHorse(v,CR_SET[v]), l.map(()=>({x,y:Y+8,z,s:0.8,c:0xffffff})), {key:'chorse', noCull:true, noChunk:true, inkW:0.8}), l]);
    const tw=hbNew(), ts=[]; for(let i=0;i<=22;i++) ts.push([0,i/22,0,0.5,0.32,BW.GOLD]); hbTube(tw,ts,4,{twist:0.55}); const poles=batch(hbGeo(tw), RW.map(()=>({x, y:Y+8, z, s:2.6, sy:88, c:0xffffff})), {key:'cpole', noCull:true, noChunk:true, ink:false});
    const ch=[]; for(const i of [3,7]){ const a=(i+0.5)/8*6.28318, M0=new T.Matrix4().makeRotationY(-a+Math.PI).setPosition(Math.cos(a)*64,8.5,Math.sin(a)*64), put=(g,m,c)=>ch.push({g,m:M0.clone().multiply(m),c}); put(new T.BoxGeometry(22,3,30),bwM(0,5,0,1),0x7a3a26); put(new T.BoxGeometry(20,4,9),bwM(0,10,-6,1),BW.RED); put(new T.BoxGeometry(20,15,3),bwM(0,17,-12,1,1,1,-0.18,0,0),BW.RED); for(const s of [-1,1]){ put(new T.CylinderGeometry(15,15,2,18,1,false,0,Math.PI),bwM(s*11.5,6,-1,1,1,1,0,Math.PI,Math.PI/2),BW.GOLD); put(new T.CylinderGeometry(10.5,10.5,2.6,18,1,false,0,Math.PI),bwM(s*11.5,6.6,-1,1,1,1,0,Math.PI,Math.PI/2),s<0?0x2f8a8a:BW.CREAM); put(new T.SphereGeometry(3.2,8,6),bwM(s*11.5,17,12,1),BW.GOLD); } } G.add(solid(bwMerge(ch),0xffffff,{key:'horse1'}));
    const C=W.carousel={x, z, N:RW.length, bs, poles, G, RW, a:0, still:Y29() && FALL(), riders:[]};   // (out of season, autumn 1929, it stands: g_music.js)
    W.anim.push(dt=>{ const d=C.d||(C.d=new T.Object3D()); if(!C.still) C.a-=dt*0.55; G.rotation.y=-C.a; const cam=camera.position, far=Math.hypot(cam.x-x,cam.z-z); if(far>5200) return;
      let j=0; for(const [b,l] of bs){ l.forEach((h,i)=>{ const a=C.a+h.a, hx=x+Math.cos(a)*h.r, hz=z+Math.sin(a)*h.r, up=Y+8.5+7+8*Math.sin((C.still?0:W.t*2.1)+h.k*2.4); h.x=hx; h.z=hz; h.y=up; h.hd=-a+Math.PI; d.position.set(hx, up, hz); d.rotation.set((C.still?0:0.05*Math.cos(W.t*2.1+h.k*2.4)),h.hd,0,'YXZ'); d.scale.setScalar(h.s); d.updateMatrix(); b.m.setMatrixAt(i,d.matrix);
          d.position.set(hx+Math.sin(h.hd)*8.2*h.s, Y+8, hz+Math.cos(h.hd)*8.2*h.s); d.rotation.set(0,-a,0); d.scale.set(2.6,88,2.6); d.updateMatrix(); poles.m.setMatrixAt(j++,d.matrix); }); b.m.instanceMatrix.needsUpdate=true; } poles.m.instanceMatrix.needsUpdate=true;
      if(far<1500) carouselCarry(C); });
    W.carouselAt=[x,Y+60,z]; }
  // those who ride it are people of the crowd, astride (way 6 of sitting: e_people.js), put each beat where their horse has got to
  function carouselRiders(){ const C=W.carousel; if(!C) return; if(C.still) return; const n=TODAY() ? 2 : FALL() ? 5 : 8, keep=rnd; rnd=bwRnd(0xCA2005); const out=C.RW.filter(h=>h.r>80), R0=[]; for(let i=0;i<n && i<out.length;i++){ const h=out[(i*3+1)%out.length]; if(h.p) continue; const kid=i%3!==1, p=person(kid?'kid':'man', C.x+Math.cos(h.a)*h.r, C.z+Math.sin(h.a)*h.r, 0, MAP.DECK_Y+40, 0, 0, 2, {ph:0.11+i*0.117}); p.do=6; p.reach=210; p.where='ride'; p.say='bw'; h.p=p; p.horse=h; R0.push(p); } rnd=keep; C.riders=R0; }
  function carouselCarry(C){ for(const p of C.riders){ const h=p.horse, k=h.s; if(p.gA && h.x!=null) pplRide(p, h.x-Math.sin(h.hd)*1.2*k, h.y+38.4*k-(p.sc<0.75?-0.9:0.6), h.z-Math.cos(h.hd)*1.2*k, h.hd); } }
  // the wheel: two rims of bulbs on white spokes, sixteen cars that hang level as it turns
  function buildWheel(x, z, led){
    const Y=MAP.DECK_Y, R=220, hy=Y+262, G=new T.Group(); G.position.set(x,hy,z); add(G);
    const parts=[]; for(const sz of [-26,26]){ parts.push({g:new T.TorusGeometry(R,4,6,64), m:bwM(0,0,sz,1), c:BW.WHITE}); parts.push({g:new T.TorusGeometry(R*0.55,3,6,48), m:bwM(0,0,sz,1), c:BW.WHITE});
      for(let i=0;i<16;i++){ const a=i*Math.PI/8; parts.push({g:new T.BoxGeometry(3,R,3), m:bwM(Math.cos(a)*R/2, Math.sin(a)*R/2, sz, 1,1,1,0,0,a-Math.PI/2), c:BW.WHITE}); } }
    parts.push({g:new T.CylinderGeometry(14,14,70,12), m:bwM(0,0,0,1,1,1,Math.PI/2,0,0), c:BW.RED});
    const wheel=solid(bwMerge(parts), 0xffffff, led ? {key:'wheel-now', frag:wheelNowFrag(x,hy,z,R)} : {key:'wheel', frag:`{ float n=smoothstep(0.3,0.8,uNight); vec3 q=vSW-vec3(${x.toFixed(1)},${hy.toFixed(1)},${z.toFixed(1)}); float r=length(q.xy);
      float a=atan(q.y,q.x); float bulb=(1.0-step(5.5,abs(r-(${R.toFixed(1)}))))*step(0.55,fract(a*96.0/6.2832))+(1.0-step(4.0,abs(r-(${(R*0.55).toFixed(1)}))))*step(0.55,fract(a*48.0/6.2832));
      float ch=0.6+0.4*step(0.5,fract(a*8.0/6.2832-uT*0.5));
      diffuseColor.rgb=mix(diffuseColor.rgb, mix(${bwG3(0xffd890)},${bwG3(0xff9ac0)},step(0.5,fract(a*4.0/6.2832)))*3.0*ch, bulb*n); }`});
    G.add(wheel);
    const legs=[]; for(const sz of [-40,40]) for(const sx of [-1,1]) legs.push(bwStick([x+sx*150,Y,z+sz*1.6],[x,hy,z+sz],10,BW.WHITE));
    batch(bwGeo('boxc'), legs, {key:'lattice'});
    const cars=[]; for(let i=0;i<16;i++) cars.push({x, y:hy, z, s:1, c:(led?[0xff4ab0,0x2fd0e0,0xf0d040,0x7a5ae8]:[BW.RED,BW.TEAL,BW.MUST,0x2c3a6b])[i%4]});
    const cg=bwMerge([{g:new T.BoxGeometry(30,22,24), m:bwM(0,-26,0,1), c:0xffffff}, {g:new T.BoxGeometry(34,4,28), m:bwM(0,-13,0,1), c:BW.CREAM}, {g:new T.CylinderGeometry(1.2,1.2,14,6), m:bwM(0,-7,0,1), c:0x3a3440}]);
    const cb=batch(cg, cars, {key:'wcar', noCull:true, noChunk:true});
    hfDisc(x,z,40,hy+R+8,1);
    W.wheel={G, x, hy, z, R, cb, a:0}; W.wheelAt=[x,hy,z];
    W.anim.push(dt=>{ const Wh=W.wheel, d=new T.Object3D(); Wh.a+=dt*0.09; wheel.rotation.z=Wh.a;
      for(let i=0;i<16;i++){ const a=Wh.a+i*Math.PI/8; d.position.set(Wh.x+Math.cos(a)*Wh.R, Wh.hy+Math.sin(a)*Wh.R, Wh.z); d.rotation.set(0,0,Math.sin(W.t*1.3+i)*0.05); d.scale.setScalar(1); d.updateMatrix(); Wh.cb.m.setMatrixAt(i,d.matrix); }
      Wh.cb.m.instanceMatrix.needsUpdate=true; });
  }

  // ---------- LANDMARKS on land: the lighthouse at the inlet, Lucy down the shore at Margate ----------
  // its yard, on Pacific Avenue: a lawn, a brick path to the door, a low iron fence along the avenue with a gate in it. Called
  // from the town's blocks, once the row laid over it is left out: the ground there is cleared, then the tower's own put back
  function lighthouseYard(){ const YD=W.lhYard, Y=MAP.TOWN_Y, x=6150, z=-900, now=NOW(); if(!YD || !HF.h) return;
    const i0=Math.max(0,Math.floor((YD[0]-HF.X0)/HF.C)), i1=Math.min(HF.nx-1,Math.floor((YD[1]-HF.X0)/HF.C)), j0=Math.max(0,Math.floor((YD[2]-HF.Z0)/HF.C)), j1=Math.min(HF.nz-1,Math.floor((YD[3]-1-HF.Z0)/HF.C));
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++) hfClear(j*HF.nx+i);
    if(W.lhHF) W.lhHF();
    const L=[{g:new T.BoxGeometry(YD[1]-YD[0]-8,1,YD[3]-YD[2]-6), m:bwM((YD[0]+YD[1])/2,Y+0.5,(YD[2]+YD[3])/2-2,1), c:now?0x8ab070:0x9ab878},
      {g:new T.BoxGeometry(30,1.2,96), m:bwM(x,Y+0.7,-795,1), c:0xb5634a}, {g:new T.CylinderGeometry(70,70,1.1,28), m:bwM(x,Y+0.6,z,1), c:0xb5634a}];
    for(const [a,b] of [[YD[0]+4,x-20],[x+20,YD[1]-4]]){ L.push({g:new T.BoxGeometry(b-a,2,2), m:bwM((a+b)/2,Y+14,-750,1), c:0x2a2438}, {g:new T.BoxGeometry(b-a,2,2), m:bwM((a+b)/2,Y+4,-750,1), c:0x2a2438});
      for(let q=a;q<=b;q+=10) L.push({g:new T.BoxGeometry(1.4,17,1.4), m:bwM(q,Y+8.5,-750,1), c:0x2a2438}); hfBox(a,b,-752,-748,Y+15,2); }
    for(const s of [-1,1]) L.push({g:new T.BoxGeometry(6,24,6), m:bwM(x+s*22,Y+12,-750,1), c:0xf0dcc0}, {g:new T.SphereGeometry(4,8,6), m:bwM(x+s*22,Y+27,-750,1), c:0xf0dcc0});
    add(solid(bwMerge(L), 0xffffff, {key:'lhyard', inkW:0.9})); }
  function buildLighthouse(){
    const x=6150, z=-900, Y=MAP.TOWN_Y, H=560, L=[];
    L.push({g:new T.CylinderGeometry(36,60,H,20,8), m:bwM(x,Y+H/2,z,1), c:0xf2d27a});   // (yellow, a black band, yellow: its colours from the 1900s on, and again today)
    P_.cyl(L,x,Y+H,z,52,10,0x3a3440,0,20); P_.cyl(L,x,Y+H+10,z,30,48,0xfff0c0,0,16); P_.dome(L,x,Y+H+58,z,34,0.8,0x3a3440); P_.spire(L,x,Y+H+84,z,4,26,0x3a3440);
    P_.box(L,x-150,x-40,Y,Y+90,z-60,z+60,0xf0dcc0,1); P_.gable(L,x-95,Y+90,z,120,130,60,0x8a3a3a,0);
    hfDisc(x,z,56,Y+H+10,1);
    const m=winMesh(L,{name:'acw-lighthouse'});
    m.material.onBeforeCompile=(sh=>{ const f=m.material.onBeforeCompile; return s2=>{ f(s2); s2.fragmentShader=s2.fragmentShader.replace('diffuseColor.rgb=c; }', `diffuseColor.rgb=c; }
      if(length(vSW.xz-vec2(${x.toFixed(1)},${z.toFixed(1)}))<62.0 && vSW.y>${(Y+20).toFixed(1)} && vSW.y<${(Y+H).toFixed(1)}){ float b=step(${(Y+H*0.38).toFixed(1)},vSW.y)*step(vSW.y,${(Y+H*0.62).toFixed(1)}); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0x2a2438)}, b); }
      if(vSW.y>${(Y+H+10).toFixed(1)} && vSW.y<${(Y+H+58).toFixed(1)}) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xffe090)}*3.5, smoothstep(0.2,0.8,uNight));`); }; })();
    m.material.customProgramCacheKey=()=>'acw-lighthouse';
    // the beam: two long pale cones turning at night
    const bm=new T.MeshBasicMaterial({color:0xfff0c0, vertexColors:true, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false});
    const beam=new T.Group(); beam.position.set(x, Y+H+34, z); add(beam);
    // (each cone fades out along its length, from the lamp to nothing: added light, so a darker vertex is a fainter beam)
    const beamGeo=sd=>{ const g=new T.ConeGeometry(160,2600,20,8,true).translate(0,-1300,0), P=g.attributes.position, C=new Float32Array(P.count*3);
      for(let i=0;i<P.count;i++){ const k=Math.pow(1-Math.min(1,-P.getY(i)/2600),1.6); C[i*3]=C[i*3+1]=C[i*3+2]=k; }
      g.setAttribute('color', new T.BufferAttribute(C,3)); return g.rotateZ(sd*Math.PI/2); };
    for(const s of [1,-1]){ const c=new T.Mesh(beamGeo(s), bm); beam.add(c); }
    W.beam={g:beam, m:bm}; W.lighthouse=[x,Y+H+30,z];
    W.lhHF=()=>{ hfDisc(x,z,56,Y+H+10,1); hfBox(x-150,x-40,z-60,z+60,Y+90,1); hfBox(x-155,x-35,z-65,z+65,Y+90+36,1,true); hfDrawn(m.geometry); };   // (its own footprint, again, once its yard is cleared)
    W.anim.push(dt=>{ W.beam.g.rotation.y+=dt*0.6; W.beam.m.opacity=0.16*sm(0.35,0.9,W.night); W.beam.g.visible=W.night>0.3 && !Y87(); });   // (dark from 1933 till it was lit again: dark in 1987)
  }
  function buildLucy(){
    const x=-7600, z=640, y=sandY(x,z)-13;
    const G=new T.Group(); G.position.set(x,y,z); G.scale.setScalar(4.6); add(G);
    const P={}, keep=BW_GRP; BW_GRP=G;
    try{ bwLucy(P, 0, 0); } catch(e){ console.warn('acw lucy', e); } finally { BW_GRP=keep; }
    W.lucyP=P; W.lucy=[x, y+330, z];
    // (she stands on four legs: a bird can go between them, under her belly. Measured off her own model)
    if(P.lucy){ const g=P.lucy.G, v=new T.Vector3(), at=(a,b,c)=>v.set(a,b,c).applyMatrix4(g.matrixWorld); g.updateWorldMatrix(true,false);
      const egg=(cx,cy,cz,rx,ry,rz)=>{ for(let a=-1;a<=1;a+=0.11) for(let b=-1;b<=1;b+=0.07){ const h=1-a*a-b*b; if(h<=0) continue; const k=Math.sqrt(h)*ry, lo=at(cx+a*rx,cy-k,cz+b*rz).y, hi=at(cx+a*rx,cy+k,cz+b*rz).y; hfHang(v.x,v.x,v.z,v.z,hi,lo-10,1); } };
      egg(0,43,0,18.5,17,30); egg(0,50,29,15,14.5,14);
      for(const [a,c] of [[-10,-17],[10,-17],[-10,15],[10,15]]){ at(a,35,c); hfDisc(v.x,v.z,33,v.y,1); } { at(0,30,42); hfDisc(v.x,v.z,10,v.y,4); }
      { const lo=at(0,59.6,-1).y, hi=at(0,83,-1).y; hfDisc(v.x,v.z,56,hi,1,false,lo); } }
    W.anim.push(dt=>{ const P=W.lucyP; if(!P || !P.ears) return; const t=W.t; for(const e of P.ears) if(e.g) e.g.rotation.y=e.s*(0.12+0.3*Math.max(0,Math.sin(t*1.9+e.s))); if(P.tail) P.tail.rotation.z=Math.sin(t*2.2)*0.4;
      if(P.lucy && P.lucy.B) P.lucy.B.position.y=Math.abs(Math.sin(t*Math.PI*0.5))*0.8; });
  }

  // ---------- THE BEACH: umbrellas, bathing tents, the lifeguards' stands and boats, the lifelines into the surf, the sand sculptors' work ----------
  function buildBeach(){
    const Y=MAP.DECK_Y, um=[], pole=[], tents=[], tentR=[], stands=[], boats=[], lines=[], blankets=[];
    W.umbrellas=[]; W.guards=[]; W.sculpts=[];
    const now=NOW(), chairs=[];
    const cols=now ? [[0xff4a8a,BW.WHITE],[0x2a8ad8,BW.WHITE],[0xf8d030,BW.WHITE],[0x2fc0a0,BW.WHITE],[0xff7a2a,BW.WHITE],[0x8a5ae0,0xf8d030]]
      : [[BW.RED,BW.CREAM],[0x2c3a6b,BW.CREAM],[BW.MUST,BW.CREAM],[BW.TEAL,BW.CREAM],[BW.PINK,BW.WHITE],[0x3d6a5a,BW.MUST]];
    for(let x=MAP.BW_X0+200; x<MAP.BW_X1-200; x+=R1(40,120)){
      if(onPier(x, 500) || Math.abs(x+7600)<260) continue; const sz=shoreZ(x);
      if(rnd()<0.62){ const z=R1(MAP.BW_Z1+110, sz-170), y=sandY(x,z), c=PICK(cols); um.push({x, y:y+46, z, s:64, sy:20, c:c[0], c2:c[1], rz:R1(-0.15,0.15)}); pole.push({x, y, z, s:2, sy:50, c:BW.WHITE}); W.umbrellas.push([x,y,z]); if(!OFFS()) hfUmbrella(x,z,33,y+46,20);
        if(rnd()<0.7) blankets.push({um:W.umbrellas[W.umbrellas.length-1], x:x+R1(-20,20), y:y+0.6, z:z+R1(10,40), s:R1(30,44), sy:1, sz:R1(22,30), ry:R1(-0.5,0.5), c:PICK([BW.RED,0x2c3a6b,BW.MUST,BW.WHITE,BW.TEAL,0xc0b0d8])}); } }
    for(let x=MAP.BW_X0+260; x<MAP.BW_X1-200; x+=R1(70,160)){ if(onPier(x, 400) || rnd()<0.4 || Math.abs(x+7600)<300) continue; const z=MAP.BW_Z1+R1(40,90), y=sandY(x,z), c=PICK(cols);
      if(now){ for(const dx of [-9,9]) chairs.push({x:x+dx, y, z:z+30, s:1, ry:R1(-0.3,0.3), c:c[0]}); continue; }
      if(W.era!=='1987' && Math.abs(x-MACP.x)<66) continue;   // (Mac's own bit of sand: a tent stood on his feet until 2026-12-23)
      tents.push({x, y, z, s:40, sy:44, sz:40, c:c[0]}); tentR.push({x, y:y+44, z, s:44, sy:26, sz:44, c:c[1]}); if(!OFFS()) hfBox(x-20,x+20,z-20,z+20,y+60,1); }
    // (1927: rows of folding deck chairs, wooden frames and canvas seats, shoulder to shoulder on the sand just outside the rail, facing
    //  the sea, as a photograph of the beach in 1925 shows them: research STR-022. Placed by their own number, not the shuffle, so
    //  nothing else on the beach moves)
    const dch=[]; if(!NOW()){ const hh=k=>Math.abs(Math.sin(k*12.9898+4.1)*43758.5453)%1, CANV=[0xe8dec4,0xe2d6b8,0xd6cba8,0xece4cc];
      for(let x=MAP.BW_X0+320, i=0; x<MAP.BW_X1-320; x+=300, i++){ if(hh(i)>0.55*Math.min(1,W.quality) || Math.abs(x+7600)<320) continue;
        const n=4+Math.floor(hh(i+0.37)*9), c=CANV[Math.floor(hh(i+0.71)*CANV.length)];
        for(let k=0;k<n;k++){ const cx=x+(k-n/2)*15, z=MAP.BW_Z1+15+hh(i*7+k)*2; if(onPier(cx, z+60) || (Math.abs(cx-PORT.x)<60 && z<PORT.z+110) || Math.abs(cx-MACP.x)<48) continue;
          dch.push({x:cx, y:sandY(cx,z), z, s:1, ry:(hh(i*13+k)-0.5)*0.12, c}); } } }
    if(dch.length) batch(bwMerge([{g:new T.BoxGeometry(12,1.2,14), m:bwM(0,5,0,1), c:0xffffff}, {g:new T.BoxGeometry(12,13,1.2), m:bwM(0,10,-7.5,1,1,1,-0.45,0,0), c:0xffffff},
      {g:new T.BoxGeometry(1.3,6,1.3), m:bwM(-5.8,2.5,5,1), c:0x7a5838}, {g:new T.BoxGeometry(1.3,6,1.3), m:bwM(5.8,2.5,5,1), c:0x7a5838}, {g:new T.BoxGeometry(1.3,15,1.3), m:bwM(-5.8,7,-6.5,1,1,1,-0.45,0,0), c:0x7a5838},
      {g:new T.BoxGeometry(1.3,15,1.3), m:bwM(5.8,7,-6.5,1,1,1,-0.45,0,0), c:0x7a5838}]), dch, {key:'dchair'});
    if(OFFS()){ um.length=pole.length=blankets.length=tents.length=tentR.length=chairs.length=0; }   // (out of season: the summer's things put away; g4c_29, g4_now)
    if(chairs.length) batch(bwMerge([{g:new T.BoxGeometry(12,1.2,14), m:bwM(0,5,0,1), c:0xffffff}, {g:new T.BoxGeometry(12,13,1.2), m:bwM(0,10,-7.5,1,1,1,-0.45,0,0), c:0xffffff},
      {g:new T.BoxGeometry(1,5,1), m:bwM(-5.5,2.5,5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(5.5,2.5,5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(-5.5,2.5,-5,1), c:0xc8ccd4}, {g:new T.BoxGeometry(1,5,1), m:bwM(5.5,2.5,-5,1), c:0xc8ccd4}]),
      chairs.filter(q=>(Math.abs(q.x-PORT.x)>46 || q.z>PORT.z+110) && !(TODAY() && q.z<392 && DUNES.some(d=>q.x>d[0]-10 && q.x<d[1]+10))), {key:'bchair', frag:`{ diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, step(0.5,fract((vSW.x+vSW.y)/3.0))*0.5); }`});
    for(let x=MAP.BW_X0+700; x<MAP.BW_X1-300; x+=880){ if(TODAY() || onPier(x,500)) continue; const sz=shoreZ(x), z=sz-150, y=sandY(x,z);   // (no guards in the winter: their chairs are in the city's yard)
      stands.push({x, z, y}); W.guards.push([x,y,z]); boats.push({x:x+60, y:y, z:z+40, s:1, ry:0.2, c:BW.RED});
      if(!OFFS()) for(const dx of [-170,170]) lines.push({x:x+dx, z0:sz-60, z1:sz+260}); }
    // (the umbrellas' stripes: eight gores round each one's own pole, worked out from the cone's own corner, so they turn with it)
    batch(new T.ConeGeometry(0.5,1,16,1).translate(0,0.5,0), um, {key:'umb', vdecl:'varying vec2 vUL;\n', fdecl:'varying vec2 vUL;\n', vtx:'vUL=bp.xz;',
      frag:`{ float a=atan(vUL.y, vUL.x); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5, fract(a/6.2832*8.0))); }`, dance:true, sq:0.05, danceH:1});
    // (a pole's line is as fine as the people's beside it; round one in three a cord is wound, two ways, and crosses itself)
    batch(new T.CylinderGeometry(0.5,0.5,1,18,1).translate(0,0.5,0), pole, {key:'pole', ink:0.0017, inkW:0.85, vdecl:'varying float vPh;\n', fdecl:'varying float vPh;\n',
      vtx:'vPh=fract(sin(dot(instanceMatrix[3].xz,vec2(12.9898,78.233)))*43758.5453);',
      frag:`{ float nk=acwNear(90.0,260.0)*step(vPh,0.36); if(nk>0.01){ vec3 N=normalize(vSN); float a=atan(N.z,N.x)/6.28318, y=vSW.y*0.085, d=1.0;
        for(int i=0;i<2;i++){ float s=i==0?1.0:-1.0, u=a*s+y+vPh*7.0; d=min(d, abs(fract(u)-0.5)*5.4); }
        float w=fwidth(vSW.y)*0.6; diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0x6a4f2c)}, (1.0-smoothstep(0.21,0.21+w,d))*nk); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xd9b870)}, (1.0-smoothstep(0.12,0.12+w,d))*nk); } }`});
    W.blankets=blankets; W.bchairs=chairs; W.dchairs=dch; W.btents=tents;   // (the blankets are laid out when it is known who sits on them: g_rest.js)
    // (a drawn edge as fine as the people's; and close to, the cloth's ribs along its stripes. Far off, where a stripe is less than
    //  a dot wide, the cloth is the one colour its stripes come to: the sum used to go below nothing there, a colour less than black,
    //  and the glow took it up and spread it: the towels shone in blocks from the air, the steward's picture of 2026-12-23)
    W.blanketMat={key:'blanket', ink:0.0017, inkW:0.85, inkMax:0.6, frag:`{ float q=(vSW.x-vSW.z)/9.0, f=fract(q), w=fwidth(q), st=clamp(smoothstep(0.5-w,0.5+w,f)-smoothstep(1.0-w,1.0,f),0.0,1.0); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, mix(st,0.5,smoothstep(0.2,0.55,w))*0.68);
      float nk=acwNear(80.0,240.0); if(nk>0.01){ float r=q*20.0, wr=fwidth(r); diffuseColor.rgb*=1.0-0.16*nk*(1.0-smoothstep(0.05,0.05+wr*1.4,abs(fract(r)-0.5)))*(1.0-smoothstep(0.25,0.6,wr));
        vec3 N=normalize(vSN); if(N.y<0.4) diffuseColor.rgb*=mix(vec3(1.0),vec3(0.8,0.76,0.8),nk); } }`};
    batch(bwGeo('box'), tents, {key:'tent', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5,fract((vSW.x+vSW.z)/9.0))); }`});
    batch(bwGeo('cone'), tentR, {key:'tentr'});
    // the lifeguards' stands: a tall white chair with a red flag; their boat on the sand; lifelines out into the surf
    const sp=[], sl=[]; for(const s of stands){ for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) sp.push(bwStick([s.x+a*14,s.y,s.z+b*14],[s.x+a*9,s.y+70,s.z+b*9],3.2,BW.WHITE));
      sl.push({x:s.x, y:s.y+70, z:s.z, s:22, sy:4, sz:18, c:BW.WOOD}, {x:s.x, y:s.y+63, z:s.z+13, s:20, sy:1.6, sz:7, c:BW.WOOD}, {x:s.x, y:s.y+74, z:s.z-9, s:22, sy:24, sz:3, c:BW.WOOD}); hfBox(s.x-11,s.x+11,s.z-11,s.z+11,s.y+98,1);
      sp.push(bwStick([s.x+10,s.y+74,s.z-9],[s.x+10,s.y+130,s.z-9],1.6,BW.WHITE)); sl.push({x:s.x+18, y:s.y+116, z:s.z-9, s:16, sy:12, sz:1, c:BW.RED}); }
    for(const l of lines){ const y0=sandY(l.x,l.z0); sp.push(bwStick([l.x,y0,l.z0],[l.x,y0+30,l.z0],3,BW.WOODD), bwStick([l.x,-20,l.z1],[l.x,26,l.z1],3,BW.WOODD), bwStick([l.x,y0+26,l.z0],[l.x,14,l.z1],1.0,0xe8dcc0)); }
    if(sp.length) batch(bwGeo('boxc'), sp, {key:'lattice'}); if(sl.length) batch(bwGeo('box'), sl, {key:'stand'});
    const bg=bwMerge([{g:new T.SphereGeometry(1,12,6,0,Math.PI*2,Math.PI/2,Math.PI/2), m:bwM(0,8,0,14,8,38), c:BW.RED}, {g:new T.BoxGeometry(26,2,72), m:bwM(0,8,0,1), c:BW.CREAM}]);
    if(boats.length) batch(bg, boats, {key:'rowboat'});
    // the sand sculptors' work by the boards: a mermaid's head, a castle, a sleeping lion
    const sc=[]; const scSpots=[[-520,360],[2300,350],[-3000,352],[4700,355]];
    for(const [sx,sz] of scSpots){ if(TODAY() || onPier(sx,400)) continue; const y=sandY(sx,sz);
      sc.push({x:sx, y, z:sz, s:44, sy:30, sz:30, c:0xe0c088}, {x:sx, y:y+22, z:sz+4, s:30, sy:34, sz:28, c:0xe8cc94}, {x:sx-26, y, z:sz+14, s:18, sy:14, sz:18, c:0xd8b880}, {x:sx+26, y, z:sz+14, s:18, sy:14, sz:18, c:0xd8b880});
      W.sculpts.push([sx,y+30,sz]); }
    if(sc.length) batch(bwGeo('sph'), sc, {key:'sculpt'});
  }
  // the umbrellas want a stripe each: drawn round their own apex (the instance's position, passed as a varying)
