
  // ---------- THINGS THAT GO: the trolleys on Atlantic Avenue, the motor cars, a banner plane, the liner offshore, sailboats, a rum runner by night ----------
  function buildTraffic(){
    if(NOW()) return buildTrafficNow();
    const A=MAP, Y=A.TOWN_Y;
    // the overhead wire and its poles down Atlantic Avenue (the poles at the kerb, the wire over each track)
    const wp=[]; for(let x=A.X0+1200; x<A.INLET_X-300; x+=260) for(const s of [-1,1]) wp.push({x, y:Y, z:A.ATLANTIC+s*71, s:3, sy:104, c:0x3a3440});
    batch(bwGeo('box'), wp, {key:'pole'});
    for(const s of [-1,1]){ const w=new T.Mesh(new T.BoxGeometry(A.INLET_X-A.X0-1500, 0.8, 0.8), mat({color:0x141016, cel:false})); w.position.set((A.X0+A.INLET_X)/2+600, Y+100, A.ATLANTIC+s*19); add(w); }
    const span=[]; for(let x=A.X0+1200; x<A.INLET_X-300; x+=520) span.push({x, y:Y+101, z:A.ATLANTIC, s:0.7, sy:0.7, sz:142, c:0x141016});
    batch(bwGeo('boxc'), span, {key:'pole'});
    W.trolleys=[{s:-1, ph:0}, {s:1, ph:0.5}, {s:-1, ph:0.27}, {s:1, ph:0.77}, {s:-1, ph:0.14}, {s:1, ph:0.64}, {s:-1, ph:0.4}, {s:1, ph:0.9}].map(t=>Object.assign(t,{L:A.INLET_X-A.X0-2200, x0:A.X0+1300, sp:55}));
    W.trolB=batch(trolleyGeo(), W.trolleys.map(()=>({x:0,y:Y,z:A.ATLANTIC,s:1,c:0x2f7a5a})), Object.assign({key:'trolley', noCull:true, noChunk:true}, CAR_PAINT));
    // motor cars: black and bottle-green, up and down the avenues; sedans, touring cars and a few trucks (d3_street)
    W.cars=[]; for(let i=0;i<46;i++){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]), dir=rnd()<0.5?1:-1; W.cars.push({av, off:av===A.ATLANTIC?50:26, z:av, x0:R1(A.X0+1000, A.INLET_X-3000), L:R1(1400,4200), sp:R1(40,70), ph:rnd(), dir, c:PICK([0x141016,0x141016,0x203a30,0x3a2030,0x2c3a6b,0x6a4a30])}); }
    W.cars.push(...sideCars(16,[0x141016,0x141016,0x203a30,0x3a2030,0x2c3a6b,0x6a4a30],38,56,18)); W.trolleys.forEach(t=>{ t.av=A.ATLANTIC; t.off=19; t.dir=1; driveStart(t,118); }); W.cars.forEach((c,i)=>{ c.i=i; driveStart(c,40); });
    const CG=carsOld(true), KEYS=['car','car-t','car-v'];
    W.cars.forEach((c,i)=>{ const h=Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1; c.k=h<(Y32()?0.76:0.6)?0:h<(Y32()?0.88:0.86)?1:2; });   // (by 1932 most are closed)
    W.carTop=CG.map(g=>{ g.computeBoundingBox(); return g.boundingBox.max.y; });   // (how high each kind's roof is: Vinny can ride on it, g_perch.js)
    W.carBs=CG.map((g,k)=>{ const L=W.cars.filter(c=>c.k===k); L.forEach((c,j)=>c.j=j); return L.length ? batch(g, L.map(c=>({x:0,y:Y,z:c.z,s:1,c:c.c})), Object.assign({key:KEYS[k], noCull:true, noChunk:true}, CAR_PAINT)) : null; });
    W.anim.push(dt=>{ const d=new T.Object3D();
      drive([W.cars,W.trolleys], dt, W.t);   // (they mind the lights and each other: d4_corners)
      W.trolleys.forEach((t,i)=>{ d.position.set(t.px, MAP.TOWN_Y, t.pz); d.rotation.set(0,t.ry,0); d.updateMatrix(); W.trolB.m.setMatrixAt(i,d.matrix); });
      W.trolB.m.instanceMatrix.needsUpdate=true;
      W.cars.forEach((c,i)=>{ const B=W.carBs[c.k]; if(!B) return;
        d.position.set(c.px, MAP.TOWN_Y+Math.abs(Math.sin(W.t*(c.v>3?9:21)+i))*(c.v>3?0.6:0.2), c.pz); d.rotation.set(0,c.ry,0); d.updateMatrix(); B.m.setMatrixAt(c.j,d.matrix); });
      for(const B of W.carBs) if(B) B.m.instanceMatrix.needsUpdate=true; });
    // the banner plane: a yellow biplane up and down the beach, towing the Grand Pier's message
    { const g=new T.Group(); add(g);
      const pl=solid(bwMerge([{g:new T.BoxGeometry(8,8,40), m:bwM(0,0,0,1), c:BW.MUST}, {g:new T.BoxGeometry(70,1.6,11), m:bwM(0,6,3,1), c:BW.RED}, {g:new T.BoxGeometry(64,1.6,10), m:bwM(0,-4,3,1), c:BW.RED},
        {g:new T.BoxGeometry(22,1.4,7), m:bwM(0,1,-18,1), c:BW.RED}, {g:new T.BoxGeometry(1.4,10,8), m:bwM(0,6,-18,1), c:BW.RED},
        {g:new T.CylinderGeometry(1,1,10,6), m:bwM(-20,1,3,1), c:0x3a3440}, {g:new T.CylinderGeometry(1,1,10,6), m:bwM(20,1,3,1), c:0x3a3440}, {g:new T.SphereGeometry(4.6,10,8), m:bwM(0,0,21,1), c:0x3a3440}]), 0xffffff, {});
      g.add(pl);
      const prop=new T.Mesh(new T.CircleGeometry(11,18), new T.MeshBasicMaterial({color:0xd8d0c0, transparent:true, opacity:0.35, side:T.DoubleSide})); prop.position.set(0,0,24); g.add(prop);
      const bt=tex('banner',1024,128,(c,w,h)=>{ c.fillStyle='#f6eee0'; c.fillRect(0,0,w,h); c.strokeStyle='#141016'; c.lineWidth=6; c.strokeRect(3,3,w-6,h-6); c.fillStyle='#d6452f'; c.font='700 70px "Bodoni Moda", Georgia, serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText('SEE THE DIVING HORSE • GRAND PIER', w/2, h/2+4); }, {clamp:true});
      const bn=new T.Mesh(new T.PlaneGeometry(260,32,16,1), mat({key:'bannerw', map:bt, cel:false, side:T.DoubleSide, vdecl:'', vtx:'bp.x+=sin(uT*7.0+bp.z*0.05)*3.0*smoothstep(0.0,260.0,-bp.z);'}));
      bn.geometry.rotateY(Math.PI/2); bn.geometry.translate(0,-6,-190); g.add(bn);
      const rope=new T.Mesh(new T.BoxGeometry(0.6,0.6,60), mat({color:0x3a3440})); rope.position.set(0,-3,-50); g.add(rope);
      W.plane={g, prop, t:0}; }
    // the liner offshore, three red funnels and her smoke; sailboats; the rum runner, out after dark
    { const L=[]; const H=new T.Group(); add(H); W.noHF=true;
      P_.box(L,-450,450,-30,60,-50,50,0x1c2448,0); P_.box(L,-450,450,-30,-8,-51,51,0xa3301f,0); P_.box(L,-330,330,60,120,-40,40,BW.WHITE,4); P_.box(L,-220,220,120,160,-34,34,BW.WHITE,4);
      for(const fx of [-120,0,120]){ P_.cyl(L,fx,160,0,24,80,BW.RED,0,14); P_.cyl(L,fx,240,0,24.5,18,0x141016,0,14); }
      const ship=winMesh(L,{name:'acw-liner'}); W.noHF=false; W.root.remove(ship); H.add(ship); H.position.set(0,0,6200); W.liner={g:H, x:-9000};
      const sb=[]; W.sails=[]; for(let i=0;i<12;i++){ const s={x:R1(MAP.X0,MAP.X1), z:R1(2200,4800), a:rnd()*6, r:R1(200,600), w:R1(0.02,0.05)*(rnd()<0.5?1:-1), c:PICK([BW.WHITE,BW.CREAM,0xf0b8a8])}; W.sails.push(s); }
      const sg=bwMerge([{g:new T.BoxGeometry(14,8,46), m:bwM(0,2,0,1), c:0x6a4a30}, {g:new T.CylinderGeometry(1,1,70,6), m:bwM(0,40,2,1), c:0x6a4a30}, {g:new T.ConeGeometry(18,62,3), m:bwM(0,40,-6,0.15,1,1,0,Math.PI/2,0), c:0xffffff}]);
      W.sailB=batch(sg, W.sails.map(s=>({x:s.x,y:0,z:s.z,s:1,c:s.c})), {key:'sail', noCull:true, noChunk:true});
      const rr=solid(bwMerge([{g:new T.BoxGeometry(18,8,60), m:bwM(0,4,0,1), c:0x2a2438}, {g:new T.BoxGeometry(14,8,14), m:bwM(0,12,-10,1), c:0x6a4a30}, {g:new T.BoxGeometry(10,6,10), m:bwM(0,10,12,1), c:0x8a6a4a}]), 0xffffff, {});
      add(rr); W.rum={g:rr};
      W.anim.push(dt=>{ const Ln=W.liner; Ln.x+=dt*34; if(Ln.x>14000) Ln.x=-14000; Ln.g.position.x=Ln.x; Ln.g.position.y=Math.sin(W.t*0.4)*1.5;
        if(Math.random()<dt*3) for(const fx of [-120,0,120]) emit(Ln.x+fx-10, 270, 6200, {color:0x6a6478, vx:-20, vy:18+Math.random()*10, vz:0, life:4, s0:40, s1:150, op:0.35});
        const d=new T.Object3D(); W.sails.forEach((s,i)=>{ s.a+=s.w*dt; const x=s.x+Math.cos(s.a)*s.r, z=s.z+Math.sin(s.a)*s.r; d.position.set(x, Math.sin(W.t+i)*1.5, z); d.rotation.set(Math.sin(W.t*0.8+i)*0.05,-s.a+(s.w>0?0:Math.PI),Math.sin(W.t*0.6+i)*0.08); d.updateMatrix(); W.sailB.m.setMatrixAt(i,d.matrix); s.px=x; s.pz=z; });
        W.sailB.m.instanceMatrix.needsUpdate=true;
        const R=W.rum, k=(W.t*0.012)%2, s=k<1?k:2-k; R.g.visible=W.night>0.55; R.g.position.set(MAP.INLET_X+380+Math.sin(W.t*0.2)*80, 0, -1500+s*3600); R.g.rotation.y=k<1?0:Math.PI; R.g.position.y=Math.abs(Math.sin(W.t*3))*1.5; }); }
    // a flock of gulls wheeling over the piers and the beach, far off
    { const fl=[]; W.flock=[]; for(let i=0;i<48;i++){ const p=PICK(PIERS); W.flock.push({cx:p.x+R1(-400,400), cz:R1(600,2600), y:R1(220,700), r:R1(90,300), w:R1(0.3,0.7)*(rnd()<0.5?1:-1), a:rnd()*6}); fl.push({x:0,y:0,z:0,s:1,c:BW.WHITE}); }
      const fg=bwMerge([{g:new T.BoxGeometry(1,1,1), m:bwM(-6,1.6,0,12,1,4,0,0,0.3), c:BW.WHITE}, {g:new T.BoxGeometry(1,1,1), m:bwM(6,1.6,0,12,1,4,0,0,-0.3), c:BW.WHITE}, {g:new T.SphereGeometry(2,6,4), m:bwM(0,0,0,1,1,2.6), c:BW.WHITE}]);
      W.flockB=batch(fg, fl, {key:'flock', noCull:true, noChunk:true, inkW:0.6});
      W.anim.push(dt=>{ const d=new T.Object3D(); W.flock.forEach((f,i)=>{ f.a+=f.w*dt*0.6; d.position.set(f.cx+Math.cos(f.a)*f.r, f.y+Math.sin(W.t*0.5+i)*20, f.cz+Math.sin(f.a)*f.r); d.rotation.set(0,-f.a+(f.w>0?0:Math.PI),(f.w>0?-0.3:0.3)); d.scale.set(1,1+0.8*Math.sin(W.t*6+i*2),1); d.updateMatrix(); W.flockB.m.setMatrixAt(i,d.matrix); }); W.flockB.m.instanceMatrix.needsUpdate=true; }); }
  }
  function planeTick(dt){
    const P=W.plane; if(!P) return; P.t+=dt; const L=13000, u=(P.t*120/L)%2, s=u<1?u:2-u, dir=u<1?1:-1, x=-6500+s*L, z=1750+(dir>0?0:600)+Math.sin(P.t*0.1)*60, y=560+Math.sin(P.t*0.35)*40;
    P.g.position.set(x,y,z); P.g.rotation.set(0, dir>0?Math.PI/2:-Math.PI/2, Math.sin(P.t*0.35)*0.06); P.prop.rotation.z+=dt*40; W.planeAt=[x,y,z];
  }

  // ---------- THE DAY: the hour, the sky's colours, the lights, the air ----------
  const _sky={}, _sd=new T.Vector3(), _fogC=new T.Color();
  const HOURS=[16.2, 19.0, 21.8, 5.6];   // N steps through: afternoon, sunset, night, dawn
  // (the sky's colours are a summer day's. In the winter of 2027 the sun is up after seven and gone soon after five, so each
  //  hour of that day takes the colours of the summer hour that has its light)
  const SKY_WIN=[[0,0],[6.2,4.6],[7.2,5.9],[9,8.4],[12,12],[14.6,16.2],[16.6,18.4],[17.3,19.2],[18.1,20.1],[19.1,21.3],[24,24]];
  // (in 1929 and 1987 the days draw in from September to November: the sky's sunrise and sunset keep to the sun's)
  function skyHour(h){ if(Y29() || Y87()){ const H=sunHalf(), k=clamp((7.22-H)/2.22,0,1.2), n=sunNoon(), a=n-H, b=n+H, S=[[0,0],[a-1,4.3+0.6*k],[a,5.28+0.62*k],[n,12.5],[b,19.72-0.52*k],[b+1.2,20.95-0.4*k],[24,24]]; let i=0; while(i<S.length-2 && h>=S[i+1][0]) i++; return lerp(S[i][1], S[i+1][1], (h-S[i][0])/(S[i+1][0]-S[i][0])); }
    if(!TODAY()) return h; const S=SKY_WIN; let i=0; while(i<S.length-2 && h>=S[i+1][0]) i++; return lerp(S[i][1], S[i+1][1], (h-S[i][0])/(S[i+1][0]-S[i][0])); }
  function dayTick(dt){
    const eve=TODAY() ? 19.2 : Y29() || Y87() ? sunNoon()+sunHalf()+1.5 : 21.2, rate=(W.hour>=eve || W.hour<5.0) ? 1/11 : (W.hour>=(TODAY() ? 16.4 : eve-3.2) && W.hour<eve) ? 1/26 : 1/38;
    W.hour=(W.hour+dt*rate*(W.timeStop?0:1))%24;
    skyAt(skyHour(W.hour), _sky); if(OFFS()) sky29(_sky); wxSky(_sky); const n=_sky.night; W.night=n; BW_U.uNight.value=n;
    sunDir(W.hour, _sd); SKYU.uSun.value.copy(_sd);
    SKYU.uZen.value.copy(_sky.zen).convertSRGBToLinear(); SKYU.uMid.value.copy(_sky.mid).convertSRGBToLinear(); SKYU.uHor.value.copy(_sky.hor).convertSRGBToLinear(); SKYU.uGlow.value.copy(_sky.glow).convertSRGBToLinear();
    _fogC.copy(_sky.fog); SKYU.uFogC.value.copy(_fogC).convertSRGBToLinear();
    if(scene.fog){ scene.fog.color.copy(_fogC); scene.fog.near=1400; scene.fog.far=lerp(16000,9000,n); }
    hemi.intensity=0.72-0.3*n; hemi.color.setRGB(1,0.97,0.92).lerp(_c.setRGB(0.55,0.6,0.9),n); hemi.groundColor.setRGB(0.55,0.47,0.4).lerp(_c.setRGB(0.18,0.16,0.3),n);
    sun.intensity=1.0-0.55*n; sun.color.copy(_sky.glow).lerp(_c.setRGB(1,1,1),0.45); sun.position.copy(_sd).multiplyScalar(600); if(_sd.y<0.15) sun.position.y=Math.max(90, sun.position.y);
    // the moon over the sea, up after sunset
    const ma=clamp((W.hour>=18 ? W.hour-18 : W.hour+6)/12,0,1), mel=Math.sin(ma*Math.PI)*0.75;
    SKYU.uMoon.value.set(0.25-0.7*ma, Math.max(0.05,Math.sin(mel)), 0.9).normalize();
    W.moon.position.copy(camera.position).addScaledVector(SKYU.uMoon.value, 7600); W.moon.material.opacity=sm(0.2,0.6,n);
    W.sky.position.copy(camera.position); W.sea.position.set(camera.position.x, 0, camera.position.z);
    for(const c of W.clouds){ c.x+=c.v*dt; if(c.x>MAP.X1+3000) c.x=MAP.X0-3000; c.sp.position.set(c.x, c.y, c.z); c.sp.material.color.copy(_sky.hor).lerp(_c.setRGB(1,1,1), 0.5-0.3*n).multiplyScalar(1-0.55*n); }
    // the air: bloom comes up as the bulbs take over; a little sea mist lies low at night
    const X=W.lux||(W.lux={});
    Object.assign(X, {bloom:0.85+0.55*n, thr:0.98-0.18*n, knee:0.3, vig:0.16+0.06*n, persist:0, heat:0, warp:0, mist:0, aer:0, lit:0});
    LUX.force=X;
    wxAir(n, _sky);   // (the weather has the last word on the haze, the lights and the wind: g_weather.js)
    // the beat: the band's, everything dances on it (the kit's squash and lean)
    const bt=W.t*BAND.BPM/60, ph=bt%1, bar=Math.floor(bt/4)%4, still=wlRM();
    BW_U.uBeat.value.set(still?0:(0.05+0.025*(bar<1?1:0))*Math.exp(-ph*6.5)*Math.cos(ph*9.5), still?0:Math.cos(Math.PI*bt)*0.9, Math.floor(bt*2), bar);
    BW_U.uT.value=W.t;
    // the night's fireworks off the Grand Pier's end
    if(n>0.7 && !still && WX.rain<0.2 && WX.fog<0.5){ W.fwT=(W.fwT||0)-dt; if(W.fwT<=0){ W.fwT=R1(1.2,3.2); const p=PIER('grand'), c=PICK([0xff6a5a,0xffd060,0x80d0ff,0xb8ff9a,0xff9ad8,0xffffff]);
      burst(p.x+R1(-300,300), R1(700,1100), p.z1+R1(100,500), c, 40, 160, 1.4, 14); if(W.au) sfxBoom(); } }
  }
  function dayNext(){ let i=HOURS.findIndex(h=>Math.abs(h-W.hour)<0.6); i=(i<0 ? HOURS.findIndex(h=>h>W.hour) : i+1)%HOURS.length; if(i<0) i=0; W.hour=HOURS[i]; toast(['Afternoon','Sunset','Night on the boards','Dawn'][i]); }

  // ---------- WHAT THEY SAY: speech bubbles over the people near the bird, and the birds' own asides ----------
  const LINES={
    tony:['Look, Mabel! A gull in sunglasses!','Is that bird wearing a gold chain?','Shoo! Not my frankfurter!','That gull’s got a French fry!','Mama, the birdie has sunglasses!','Watch your taffy, Harold!','Some bird, eh? Real smooth.','The cat’s pajamas, that gull!','What a swell pompadour!','He’s eyeing my popcorn!'],
    vinny:['A crow in a scarf? Now I’ve seen everything.','That crow’s eyeing my wallet!','Keep your nickels in your pocket, dear.','Shoo, you rascal!','Look at the dapper crow!','He likes your earrings, Edna!','That bird’s the bee’s knees!','Is he... winking at me?','Mind your purse, Agnes!'],
    bw:['Swell day for a stroll!','Salt water taffy! Ten cents a box!','Lindy did it! Clear across to Paris!','Have you seen the diving horse?','Let’s take a rolling chair, darling.','Twenty-three skidoo!','The ocean air does wonders.','The Babe hit another one, they say!','Dancing at the ballroom tonight!','My feet are killing me.','Ice cream! Get your ice cream!','Ain’t we got fun?','This is the berries!','Hotsy-totsy!','Don’t forget your hat, Harold.','Oh, look at the Sultana’s dome!'],
    rail:['Look at those waves!','Can you see the steamer?','Smell that sea air!','A ship! Way out there!'],
    beach:['The water’s swell!','Don’t go past the lifeline, Junior!','I’m getting a sunburn!','Pass the cold cream, will you?','Build me a castle, Daddy!','Whose bathing cap is this?','Isn’t this heaven?'],
    surf:['Brrr! It’s cold!','Whee!','Here comes a big one!','Hold the rope, Sadie!','Splash!','Race you to the line!'],
    shore:['Look, a starfish!','Mind the jellyfish!','What a swell day!'],
    pier:['Look how far out we are!','Let’s ride the wheel!','I won a kewpie doll!','The carousel! Again, again!','You can see the whole town from here!'],
    net:['Here she comes up!','What’s in it? What’s in it?','They’re all alive, Harold!','That flat one’s looking at me.','I’m never going in past my knees again.','Mind your shoes, dear.','Is that one a shark? It’s a small shark!','That’s Friday’s supper, right there.'],
    stand:['When does the horse dive?','I hear she never misses!','What a crowd!'],
    angler:['Not a nibble all day.','The blues are running!','Keep your beak off my bait, bird!','Shh! You’ll scare the fish.'],
    guard:['Stay between the lines!','No swimming past the rope!','Everybody in by six!'],
    town:['Extra! Extra! Lindy lands in Paris!','Trolley’s late again.','Hot peanuts!','Shine, mister?','Read all about it!','Fill ’er up?'],
    chair:['Faster, driver!','Isn’t this grand?','Mind the bump, mister!'],
    bench:['Pull up a seat, bird.','Lovely afternoon.','My, what a view.'],
    night:['What a night!','The lights! Look at all the lights!','One more dance, darling.','Let’s see the fireworks!','Shh! The speakeasy’s round the back.','Isn’t it romantic?'],
    horseTop:['Here she goes!','Oh, I can’t look!','Hold on tight, girl!'], horseDive:['Ooooh!','Look out below!'], horseAfter:['Bravo! Bravo!','She did it!','What a show!'] };
  const BUB={ pool:[], N:7 };
  function bubInit(){
    for(let i=0;i<BUB.N;i++){ const cv=document.createElement('canvas'); cv.width=FRAME.W*FRAME.S; cv.height=FRAME.H*FRAME.S;   // (its frame: g_frame.js)
      const t=new T.CanvasTexture(cv); t.encoding=T.sRGBEncoding;
      const sp=new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthTest:false, depthWrite:false, fog:false})); sp.visible=false; sp.renderOrder=20; add(sp);
      // its twin draws no colour: it only marks the bubble's shape as close to the lens, so the fog, the rain's haze and the
      // heat shimmer (which the kit lays over the picture by distance) leave the words clear to read
      const dm=new T.SpriteMaterial({map:t, alphaTest:0.5, colorWrite:false, depthTest:true, depthFunc:T.AlwaysDepth, depthWrite:true, fog:false});
      dm.onBeforeCompile=sh=>{ sh.vertexShader=sh.vertexShader.replace('#include <fog_vertex>', '#include <fog_vertex>\n\tgl_Position.z=-0.999*gl_Position.w;'); };
      const dp=new T.Sprite(dm); dp.renderOrder=19; sp.add(dp);
      BUB.pool.push({sp, dp, cv, t, life:0, who:null}); }
  }
  function sayAt(pos, text, life, tone, key, person, reaction){
    if(!BUB.pool.length) return; FRESH.said(text); let b=BUB.pool.find(q=>q.key===key && q.life>0) || BUB.pool.find(q=>q.life<=0);
    if(!b){
      // Evict an idle caption before the line currently being spoken.
      for(const candidate of BUB.pool)
        if(!acSpeech.owns(candidate) && (!b || candidate.life<b.life)) b=candidate;
      if(!b) return;
    }
    const bird=String(key).startsWith('bird:') && W.birds.find(B=>'bird:'+B.id===key);
    b.key=key; b.life=life||3.6; b.max=b.life; b.pos=pos; bubDraw(b, text, tone, bird ? {bird:bird.gull ? 'gull' : 'crow', swell:SWELLS.has(text)} : null); b.sp.visible=true;
    if(reaction && reaction.silent){ b.take=null; return b; }   // (words to read only: their sound, if any, comes by the air: g_scene, g_air)
    acSpeech.say(b,text,key,person,tone,reaction);
    // One voice at a time has the full stage. Anyone else who speaks just then is heard as well, a little under it, as in any crowd:
    // their words used to be shown and not heard. (Overheard talk sees to its own: g_scene.)
    if(person && !acSpeech.owns(b) && !String(key).startsWith('sc:') && b.sp.visible) acAir.say(person,text,reaction && reaction.act,reaction && reaction.intensity);
    return b;
  }
  function say(B, text, life){ B.sayT=life||2.2; return sayAt(()=>[B.r.x,B.r.y+16,B.r.z], text, life||2.4, 'bird', 'bird:'+B.id); }
  const _pp={}, _bR=new T.Vector3(), JOBR={t:-9, r:null};
  // where the errand's panel lies on the screen (left edge, bottom, top; looked up a few times a second): a card is kept out from under it
  function jobRect(){ if(W.t-JOBR.t>0.35 || W.t<JOBR.t){ JOBR.t=W.t; const el=W.hud && W.hud.querySelector('.job.on'), q=el && el.getBoundingClientRect(), w=window.innerWidth, h=window.innerHeight; JOBR.r= q && q.width>0 ? [q.left/w*2-1, 1-q.bottom/h*2, 1-q.top/h*2] : null; } return JOBR.r; }
  function bubTick(dt){
    // (on a small screen the frames are larger, so that the words can be read; and where two would lie over each other, the later
    //  one stands above the earlier)
    const small=clamp(700/Math.max(300,window.innerHeight),1,1.75), put=[], jr=jobRect();
    for(const b of BUB.pool){ if(b.life<=0 || SL.shot && b.life>0.2 && String(b.key).startsWith('bird:')){ b.sp.visible=false; continue; } b.life-=dt; const p=typeof b.pos==='function'?b.pos():b.pos;
      _cL.set(p[0],p[1],p[2]); const d=camera.position.distanceTo(_cL), s=clamp(d*0.12*small,9,150), pop=Math.min(1,(b.max-b.life)/0.15), fade=Math.min(1,b.life/0.4);
      b.sp.position.set(p[0], p[1]+s*0.21, p[2]); if(SL.shot) slamCard(b.sp.position, s); b.sp.scale.set(s*2.82*pop, s*1.11*pop, 1);
      // (one whose top would run up under the buttons along the top of the screen fades there, so the buttons stay clear)
      _cL.set(p[0], p[1]+s*0.68, p[2]).project(camera); const top=_cL.y>1 ? 0 : 1-sm(0.6,0.78,_cL.y);
      b.sp.material.opacity=fade*top; b.dp.material.opacity=fade*top;
      _cL.copy(b.sp.position).project(camera); if(_cL.z<1 && top>0){ const hh=s*0.36/(d*Math.tan(camera.fov*Math.PI/360)), hw=s*1.1/(d*Math.tan(camera.fov*Math.PI/360)*camera.aspect); let up=0;
        for(let k=0;k<3;k++) for(const q of put) if(Math.abs(q[0]-_cL.x)<(q[2]+hw)*q[4] && Math.abs(q[1]-(_cL.y+up))<q[3]+hh) up=q[1]+q[3]+hh-_cL.y+.01;
        b.up=(b.up||0)+(Math.min(up,.6)-(b.up||0))*Math.min(1,dt*9); b.sp.position.y+=b.up*d*Math.tan(camera.fov*Math.PI/360); put.push([_cL.x,_cL.y+Math.min(up,.6),hw,hh,.85]);
        // (the words of one that would run in under the errand's panel are moved left, clear of it; never further than its own half)
        const cy=_cL.y+Math.min(up,.6), over=jr && cy+hh>jr[1] && cy-hh<jr[2] && _cL.x-hw<jr[0] ? clamp(_cL.x+hw*1.3-jr[0]+.015, 0, hw*1.3) : 0;
        b.sx=(b.sx||0)+(over-(b.sx||0))*Math.min(1,dt*9); if(b.sx>1e-3){ _bR.setFromMatrixColumn(camera.matrixWorld,0); b.sp.position.addScaledVector(_bR, -b.sx*d*Math.tan(camera.fov*Math.PI/360)*camera.aspect); } } }
    for(const B of W.birds) if(B.sayT>0) B.sayT-=dt;
    // a new remark now and then, from someone near the bird you fly (and in sight), or, when the ear rests away from the
    // bird (g_air.js), from someone near the ear. Those in company have their own talk (g_scene.js) and are left to it.
    W.chatT=(W.chatT||0)-dt; if(W.chatT>0) return; W.chatT=R1(0.9,1.9);
    if(W.cover || IN.room || IN.ph || GATE.ph || storyTalk() || mindTalking() || acSpeech.busy || birdsBusy()) return;
    const Bm=me(), away=acEar.ok && acEar.landed && acEar.far>90 && Bm.mode!=='air', r=away ? acEar : Bm.r, ry=away ? acEar.y-34 : r.y, near=[]; let n=0;
    for(const q of attention.around(r.x,r.z)){ if(q.away || q.pl) continue; const dx=q.x-r.x, dz=q.z-r.z; if(Math.abs(dx)>(q.L||0)+340 || Math.abs(dz)>(q.L||0)+340) continue; pplPos(q,_pp); const d=Math.hypot(_pp.x-r.x,_pp.z-r.z,(_pp.y+30)-ry); if(d<320 && !(q.grp && (away || d>=150))){ near.push([q,d,_pp.x,_pp.y,_pp.z]); if(++n>80) break; } }
    if(!near.length) return;
    near.sort((a,b)=>a[1]-b[1]);
    const [q,d]=attention.pick(near,Bm,rnd());
    let L=null; const LS=NOW()?(Y87()?LINES_87:LINES_NOW):Y32()?LINES_32:CRASH()?LINES_29:FALL()?LINES_29F:Y29()?LINES_BM:LINES;
    if(d<150 && !away && rnd()<0.6) L=mindRemark(q, Bm) || LS[Bm.gull?'tony':'vinny'];   // (g_mind.js)
    else if(q.say==='horse' && W.horse){ const ph=W.horse.ph; L=ph==='top'||ph==='climb' ? LINES.horseTop : ph==='dive' ? LINES.horseDive : (W.t-(W.horseSplashT||-99)<8) ? LINES.horseAfter : LINES.stand; }
    else if(W.night>0.6 && rnd()<0.5 && q.where!=='surf' && q.where!=='site') L=LS.night;
    else L=LS[q.say||q.where]||LS.bw;
    if(q.say==='guard' && townShare('guard')<=0) return;   // (off duty, though still on the stand while you watch: nothing to call out. g_town)
    const tale=townChat(q) || (NOW() && rnd()<0.1 ? timeGossip() : null) || (Math.random()<0.12 ? peopleHint(q) : null);   // (now and then, today, a tale of 1927: g5_time; or a word that points somewhere: g7_tales)
    const line=tale || FRESH.pick(townOwn(q, L)); const ref=q, rec={}; sayAt(()=>{ pplPos(ref,rec); return [rec.x, rec.y+52*ref.sc, rec.z]; }, line, R1(3,4.2), 'ppl', 'p', ref);
    if(q.say==='guard' && W.au) sfxWhistle();
  }


  // ---------- THE SIGHTS: a little journal of what the two of them have found ----------
  const SIGHTS=[
    {id:'lucy', name:'Lucy the Elephant', at:()=>W.lucy, r:700, note:'Six storeys of tin elephant on the sand at Margate. You can go up inside her.'},
    {id:'horse', name:'The Diving Horse', at:()=>W.horseRig&&[W.horseRig.tx,W.horseRig.top,W.horseRig.tz], r:520, note:'Four times a day a horse and his rider dive forty feet into a tank. The crowd goes wild.'},
    {id:'ballroom', name:'The Ballroom', at:()=>W.ballroom, r:520, note:'Under the red barrel roof the band plays till midnight.'},
    {id:'hipp', name:'The Hippodrome', at:()=>W.hipp, r:560, note:'The circus, a revue, and a great green dome over the sea.'},
    {id:'wheel', name:'The Big Wheel', at:()=>W.wheelAt, r:460, note:'Sixteen cars, round and round, lit up like a necklace at night.'},
    {id:'carousel', name:'The Carousel', at:()=>W.carouselAt, r:300, note:'Painted horses up and down, round and round.'},
    {id:'nethaul', name:'The Net Haul', at:()=>W.net&&[NET.tray[0],MAP.DECK_Y+40,NET.tray[1]], r:300, note:'Down goes the net off the Ocean Pier, and up it comes full. One for the barrel, one for the bird.'},
    {id:'lighthouse', name:'The Inlet Lighthouse', at:()=>W.lighthouse, r:520, note:'Its beam sweeps the sea all night for the ships coming in.'},
    {id:'sultana', name:'The Sultana’s Dome', at:()=>{ const h=HOTELS.find(q=>q.id==='sultana'); return h&&[h.cx,h.top-120,h.cz]; }, r:360, note:'A palace from a storybook, gold dome and all.'},
    {id:'marigold', name:'The Marigold’s Twin Domes', at:()=>{ const h=HOTELS.find(q=>q.id==='marigold'); return h&&[h.cx,h.top-80,h.cz]; }, r:420, note:'Two domes and a chimney like a bell tower.'},
    {id:'pelican', name:'The Pelican’s Spire', at:()=>{ const h=HOTELS.find(q=>q.id==='pelican'); return h&&[h.cx,h.top-60,h.cz]; }, r:300, note:'The tallest perch on the shore. What a view!'},
    {id:'gull', name:'The Golden Gull Sign', at:()=>{ const h=HOTELS.find(q=>q.id==='gull'); return h&&[h.cx,h.top-200,h.cz]; }, r:320, note:'A hotel named for Tony, he says. Nobody can prove otherwise.'},
    {id:'chair', name:'A Rolling Chair', test:B=>W.chairs && W.chairs.some(c=>c.px!=null && Math.hypot(c.px-B.r.x, c.pz-B.r.z)<120 && B.r.y<MAP.DECK_Y+150), note:'Pushed along the boards in wicker, like a king.'},
    {id:'trolley', name:'The Atlantic Avenue Trolley', test:B=>W.trolleys && W.trolleys.some(t=>t.px!=null && Math.hypot(t.px-B.r.x,t.pz-B.r.z)<220 && B.r.y<300), note:'Clang, clang! All the way down the island.'},
    {id:'plane', name:'The Banner Plane', test:B=>W.planeAt && Math.hypot(W.planeAt[0]-B.r.x, W.planeAt[1]-B.r.y, W.planeAt[2]-B.r.z)<320, note:'SEE THE DIVING HORSE, it says. Subtle.'},
    {id:'liner', name:'The Ocean Liner', test:B=>W.liner && Math.hypot(W.liner.x-B.r.x, 6200-B.r.z)<1100, note:'Bound for Europe, three funnels smoking.'},
    {id:'sculpt', name:'The Sand Sculptures', test:B=>W.sculpts && W.sculpts.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<160 && B.r.y<s[1]+160), note:'Sculpted from sand by the boardwalk. Toss a coin!'},
    {id:'guard', name:'The Beach Patrol', test:B=>W.guards && W.guards.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<140 && B.r.y<s[1]+200), note:'Red suits, a tall chair and a rowboat. Stay between the lines!'},
    {id:'anglers', name:'Anglers at the Pier’s End', test:B=>W.anglers && Math.hypot(W.anglers[0]-B.r.x, W.anglers[1]-B.r.z)<220 && B.r.y<300, note:'Lines in the water and bait in the bucket. Tempting...'},
    {id:'theatre', name:'The Picture Palace', test:B=>W.theatres && W.theatres.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<260), note:'Talking pictures! Whatever next?'},
    {id:'steeple', name:'A Steeple Top', test:B=>W.steeples && W.steeples.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<80 && Math.abs(s[1]-B.r.y)<90), note:'The best seat in town, and quiet on a Tuesday.'},
    {id:'night', name:'The Boardwalk by Night', test:B=>W.night>0.8 && B.r.y>420, note:'The whole shore strung with lights like pearls.'},
    {id:'rum', name:'The Rum Runner', test:B=>W.rum && W.rum.g.visible && W.rum.g.position.distanceTo(B.o.position)<300, note:'Out past the inlet after dark, no lights, crates aboard. Not a word, Vinny.'},
    {id:'swim', name:'A Swim with the Bathers', test:B=>B.mode==='water' && B.r.z<shoreZ(B.r.x)+300, note:'Tony bobs among the bathers. They are not sure about this.'},
    {id:'perch', name:'A Perch on the Rail', test:B=>B.mode==='ground' && (B.gk==='rail' || B.gk==='lamp'), note:'The classic spot. Every gull on the shore wants it.'} ];
  function sightNear(B, landed){
    for(const s of SIGHTS){ if(W.sights[s.id]) continue; let ok=false;
      if(s.test) ok=s.test(B); else { const p=s.at&&s.at(); if(p) ok=Math.hypot(p[0]-B.r.x, p[1]-B.r.y, p[2]-B.r.z)<s.r; }
      if(ok){ W.sights[s.id]=W.t; try{ localStorage.setItem('acw_sights', JSON.stringify(Object.keys(W.sights))); }catch(_){}
        toast('★ '+s.name, s.note); hudSights(); if(W.au) sfxChime(); sightEvent(s.id); break; } }
  }

  // ---------- THE SOUND: the surf, the crowd, the wind in his feathers, gulls, and a little dance band from the piers ----------
  const BAND={ BPM:120 };   // (the ballroom's foxtrot is at 120, and keeps time with this: g_music.js)
  // (C major: I, VI7, II7, V7, the oldest turnaround on the boards. Notes as semitones from C4)
  const CHORDS=[[0,4,7,12],[9,13,16,19],[2,6,9,12],[7,11,14,17],[0,4,7,12],[9,13,16,19],[2,5,9,14],[7,11,14,17]];
  const ROOT=[0,-3,2,-5,0,-3,2,-5];
  const MEL=[[7,0],[9,0.75],[12,1.5],[9,2.5],[7,3]],  MEL2=[[13,0],[12,0.5],[9,1],[7,2],[4,3]], MEL3=[[14,0],[12,0.75],[9,1.5],[6,2.5],[9,3]], MEL4=[[11,0],[14,1],[17,1.5],[14,2.5],[11,3]];
  const MELS=[MEL, MEL2, MEL3, MEL4, MEL, MEL2, MEL3, [[12,0],[7,1],[4,2],[0,3]]];
  function audInit(){
    if(W.au || !actx || !masterGain) return; try{
    const A=W.au={}; A.out=actx.createGain(); A.out.gain.value=0; A.out.connect(masterGain);
    const nb=actx.createBuffer(1, actx.sampleRate*2, actx.sampleRate), d=nb.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=Math.random()*2-1; A.nb=nb;
    const loop=(f)=>{ const s=actx.createBufferSource(); s.buffer=nb; s.loop=true; s.connect(f); s.start(); return s; };
    const chain=(type,freq,q,g)=>{ const f=actx.createBiquadFilter(); f.type=type; f.frequency.value=freq; if(q) f.Q.value=q; const gn=actx.createGain(); gn.gain.value=g||0; f.connect(gn); gn.connect(A.out); return {f,gn}; };
    A.surf=chain('lowpass',520,0.7,0); A.srcs=[loop(A.surf.f)];
    A.crowd=chain('bandpass',850,0.9,0); A.srcs.push(loop(A.crowd.f));
    A.wind=chain('highpass',900,0.5,0); A.srcs.push(loop(A.wind.f));
    // the band, through a gramophone's horn: no deep bass, no top, a little bump in the middle
    A.band=actx.createGain(); A.band.gain.value=0; const hp=actx.createBiquadFilter(); hp.type='highpass'; hp.frequency.value=140; const lp=actx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=3400;
    const pk=actx.createBiquadFilter(); pk.type='peaking'; pk.frequency.value=1200; pk.gain.value=4; A.band.connect(hp); hp.connect(pk); pk.connect(lp); lp.connect(A.out);
    A.next=actx.currentTime+0.1; A.step=0; A.on=true;
    acAir.init();
    }catch(e){ console.warn('acw audio', e); W.au=null; }
  }
  function note(dest, type, f, t, dur, g, o){ const os=actx.createOscillator(), gn=actx.createGain(); os.type=type; os.frequency.setValueAtTime(f,t);
    if(o && o.vib){ const l=actx.createOscillator(), lg=actx.createGain(); l.frequency.value=5.5; lg.gain.value=f*0.012; l.connect(lg); lg.connect(os.frequency); l.start(t); l.stop(t+dur+0.1); }
    if(o && o.slide) os.frequency.exponentialRampToValueAtTime(o.slide, t+dur);
    gn.gain.setValueAtTime(0.0001,t); gn.gain.exponentialRampToValueAtTime(g, t+(o&&o.att||0.008)); gn.gain.exponentialRampToValueAtTime(0.0001, t+dur);
    os.connect(gn); gn.connect(dest); os.start(t); os.stop(t+dur+0.05); }
  function hit(dest, t, dur, g, freq, type){ const s=actx.createBufferSource(); s.buffer=W.au.nb; const f=actx.createBiquadFilter(); f.type=type||'highpass'; f.frequency.value=freq||3000; const gn=actx.createGain();
    gn.gain.setValueAtTime(g,t); gn.gain.exponentialRampToValueAtTime(0.0001,t+dur); s.connect(f); f.connect(gn); gn.connect(dest); s.start(t, Math.random()*1.5); s.stop(t+dur+0.05); }
  const hz=s=>261.63*Math.pow(2,s/12);
  function bandTick(){
    const A=W.au; if(!A || !A.on) return; const spb=60/BAND.BPM;
    if(A.next<actx.currentTime-0.5) A.next=actx.currentTime+0.05;
    while(A.next<actx.currentTime+0.25){ const t=A.next, st=A.step, beat=Math.floor(st/2)%4, bar=Math.floor(st/8)%8, half=st%2, ch=CHORDS[bar], D=A.band;
      if(!half){ if(beat%2===0) note(D,'triangle',hz(ROOT[bar]+(beat===2?7:0)-24), t, spb*0.9, 0.34);             // the tuba: root, fifth
        else { for(const s of ch.slice(0,3)) note(D,'square',hz(s), t, spb*0.32, 0.035); hit(D,t,0.12,0.07,2800); } // the banjo's chop, the brushes
        for(const [s,at] of MELS[bar]) if(Math.abs(at-beat)<0.01) note(D,'sawtooth',hz(s+12), t, spb*(at%1?0.7:1.3), 0.05, {vib:true, att:0.03}); }
      else { for(const [s,at] of MELS[bar]) if(Math.abs(at-(beat+0.5))<0.01 || Math.abs(at-(beat+0.75))<0.01) note(D,'sawtooth',hz(s+12), t+(at%1===0.75?spb*0.25:0), spb*0.6, 0.05, {vib:true, att:0.03}); hit(D,t,0.06,0.03,4000); }
      A.next+=spb/2; A.step++; }
  }
  function audTick(dt){
    const A=W.au; if(!A) return; const t=actx.currentTime, B=me(), r=B.r, on=!W.mute;
    A.out.gain.setTargetAtTime(on?1:0, t, 0.3);
    acSpeech.tick(); acAir.tick(dt);
    const sz=shoreZ(r.x), dShore=Math.hypot(Math.max(0,Math.abs(r.z-sz)-60), Math.max(0,r.y-20)*0.6), surf=clamp(1-dShore/1600,0.05,1);
    const swell=0.55+0.45*Math.pow(0.5+0.5*Math.sin(W.t*0.85),3);
    A.surf.gn.gain.setTargetAtTime((acAir.on?0.13:0.32)*surf*swell*(0.65+0.13*Math.min(WX.ft,9)), t, 0.2);   // (with the waves of g_air.js over it, this is the roar far out)
    const bw=Math.hypot(Math.max(0,Math.abs(r.z-150)-200), Math.max(0,r.y-40)), crowd=clamp(1-bw/900,0,1)*(1-0.6*W.night);
    A.crowd.gn.gain.setTargetAtTime((acAir.murmur?0.018:0.07)*crowd*acSpeech.duck, t, 0.3);   // (a hiss until the murmur of real voices is ready: g_air.js)
    A.crowd.f.frequency.setTargetAtTime(700+300*Math.sin(W.t*1.3), t, 0.2);
    A.wind.gn.gain.setTargetAtTime(B.mode==='air' ? 0.012+0.05*clamp((B.v-80)/300,0,1) : 0.004, t, 0.2);
    const near=(p)=>p ? clamp(1-Math.hypot(p[0]-r.x,p[1]-r.y,p[2]-r.z)/1400,0,1) : 0;
    acRadio.tick(dt);   // the radios in doorways and on the sand, and the town's machines (g_radio.js)
    acNoise.tick(dt);   // the noises of the place, and how the place throws a sound back (g_noise.js)
    acScore.tick(dt);   // the music under everything (g_score.js)
    acMusic.tick(dt);   // out of doors the music comes from its places (g_music.js); the old band only if those files cannot be had
    let bandK=(typeof musicOn==='undefined'||musicOn) && !acMusic.placed ? Math.max(0, near(W.ballroom)*1.0, near(W.hipp)*0.7, near(W.carouselAt)*0.8)*(0.7+0.3*W.night) : 0;
    if(IN.room) bandK=(typeof musicOn==='undefined'||musicOn) ? IN.room.band(IN.room) : 0;
    bandK*=acSpeech.duck;
    if(NOW()){ A.band.gain.setTargetAtTime(0, t, 0.3); if(bandK>0.001) bandNowTick(0.42*bandK); else if(A.beat) A.beat.gain.setTargetAtTime(0, t, 0.3); }
    else { A.band.gain.setTargetAtTime(0.5*bandK, t, 0.4); if(A.beat) A.beat.gain.setTargetAtTime(0, t, 0.3); if(bandK>0.001) bandTick(); }
    // gulls cry over the beach now and then; the trolley's bell when it is near
    A.gullT=(A.gullT||0)-dt; if(A.gullT<0){ A.gullT=R1(3,8); if(!acAir.on && surf>0.2 && W.night<0.7) sfxGull(0.5*surf); }
    if(W.trolleys){ for(const tr of W.trolleys){ if(tr.px==null) continue; const d=Math.hypot(tr.px-r.x, tr.pz-r.z); if(d<500 && (!tr.bell || W.t-tr.bell>6)){ tr.bell=W.t; sfxBell(1-d/500); } } }
    if(W.horseSplashT && W.horseSplashT>(A.lastSplash||0)){ A.lastSplash=W.horseSplashT; const d=Math.hypot(W.horseRig.tx-r.x, W.horseRig.tankZ-r.z); if(d<1600){ const k=1-d/1600; for(let i=0;i<14;i++) hit(A.out, t+0.3+i*0.07+Math.random()*0.05, 0.18, 0.12*k, 1200, 'bandpass'); hit(A.out, t, 0.6, 0.3*k, 400, 'lowpass'); } }
  }
  const sfxOK=()=>W.au && !W.mute;
  function sfxWing(k){ if(!sfxOK()) return; hit(W.au.out, actx.currentTime, 0.16, 0.05*(k||1), 600, 'bandpass'); }
  function sfxBump(){ if(!sfxOK()) return; note(W.au.out,'triangle',180,actx.currentTime,0.18,0.2,{slide:90}); }
  function sfxLand(){ if(!sfxOK()) return; hit(W.au.out, actx.currentTime, 0.1, 0.06, 900, 'bandpass'); }
  function sfxSplash(){ if(!sfxOK()) return; hit(W.au.out, actx.currentTime, 0.5, 0.18, 1500, 'lowpass'); }
  function sfxGull(k){ if(!sfxOK()) return; const t=actx.currentTime, f=actx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=1500; f.Q.value=2; f.connect(W.au.out);
    for(let i=0;i<RI(2,4);i++){ const tt=t+i*0.32; note(f,'sawtooth',1700,tt,0.26,0.05*k,{slide:1050, att:0.02}); } }
  function sfxBell(k){ if(!sfxOK()) return; const t=actx.currentTime; for(const dt of [0,0.22]) { note(W.au.out,'sine',1760,t+dt,0.8,0.08*k); note(W.au.out,'sine',2637,t+dt,0.5,0.03*k); } }
  function sfxWhistle(){ if(!sfxOK()) return; note(W.au.out,'sine',2300,actx.currentTime,0.35,0.05,{vib:true}); }
  function sfxChime(){ if(!sfxOK()) return; const t=actx.currentTime; [0,4,7,12].forEach((s,i)=>note(W.au.out,'triangle',hz(s+12),t+i*0.08,0.6,0.08)); }
  function sfxBoom(){ if(!sfxOK()) return; const t=actx.currentTime+0.4; hit(W.au.out, t, 0.9, 0.12, 180, 'lowpass'); for(let i=0;i<8;i++) hit(W.au.out, t+0.3+Math.random()*0.5, 0.08, 0.03, 4000); }
  function audStop(){ acSpeech.stop(); acAir.stop(); acMusic.stop(); acRadio.stop(); acNoise.stop(); acScore.stop(); const A=W.au; if(!A) return; try{ A.out.gain.setTargetAtTime(0, actx.currentTime, 0.05); for(const s of A.srcs) s.stop(actx.currentTime+0.3); setTimeout(()=>{ try{ A.out.disconnect(); }catch(_){} }, 500); }catch(_){} W.au=null; }
