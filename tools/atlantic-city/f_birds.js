
  // ---------- THE BIRDS: Tony and Vinny themselves (makeCell), flown on this world's own physics and drawn by their kit ----------
  // The kit (tglTick) reads a racer record the way the race fills it: in the air or not, how fast, climbing or sinking,
  // gliding or stooping, how many wingbeats, how high over the ground; it never writes. A free flier (r._free) has no road.
  const FLT={ CRUISE:170, SLOW:85, FAST:230, DIVE:430, CLIMB:95, DROP:-120, TURN:1.35, WALK:30, PADDLE:18, FLAP:0.34, GRAV:150 };
  // NO COLOUR THAT IS NONE. At a shape's very edge the smoothing of edges reads its colour a little way outside it, and on the thin
  // bleached tips of Tony's hair that is far below nothing (or no number at all): a black speck, and the glow made a dark blot of each
  // (the steward's pictures of 2026-12-23, on an iPad). So: the painted colour is held between none and full, and what is written is a
  // number, or the hair's own colour. The same guard stands before the glow (luxGuard), for whatever else comes.
  const OK_FN='\n#if __VERSION__ >= 300\nbool acwBad(vec3 c){ uvec3 b=floatBitsToUint(c)&uvec3(0x7f800000u); return b.x==0x7f800000u || b.y==0x7f800000u || b.z==0x7f800000u; }\n#else\nbool acwBad(vec3 c){ return !(c.r+c.g+c.b<1e6); }\n#endif\n';
  function birdGuard(o){ const seen=new Set(); o.traverse(c=>{ const m=c.material; if(!c.isMesh || !m || Array.isArray(m) || seen.has(m) || m._acwOk) return; seen.add(m); m._acwOk=true;
      const ob=m.onBeforeCompile, ok=m.customProgramCacheKey ? m.customProgramCacheKey.bind(m) : ()=>'';
      m.onBeforeCompile=(sh,r)=>{ ob.call(m,sh,r); let f=sh.fragmentShader; const i=f.lastIndexOf('}'), v=/varying vec3 vColor|<color_pars_fragment>/.test(f) && m.vertexColors && !m.isShaderMaterial;
        f=f.slice(0,i)+'  if(acwBad(gl_FragColor.rgb)) gl_FragColor=vec4('+(v?'clamp(vColor,0.0,1.0)*0.5':'vec3(0.02)')+',1.0); gl_FragColor.rgb=clamp(gl_FragColor.rgb,0.0,16.0);\n}'+f.slice(i+1);
        if(v) f=f.replace('vec3 tplBase=vColor;','vec3 tplBase=clamp(vColor,0.0,1.0);').replace('emissive*vColor','emissive*clamp(vColor,0.0,1.0)').replace('#include <color_fragment>','#include <color_fragment>\n  diffuseColor.rgb=clamp(diffuseColor.rgb,0.0,1.0);');
        const j=f.search(/void\s+main\s*\(/); sh.fragmentShader=f.slice(0,j)+OK_FN+f.slice(j); };
      m.customProgramCacheKey=()=>ok()+'-ok'; m.needsUpdate=true; }); }
  function luxGuard(){ for(const [m,a,b] of [[LUX.mDown,'if(uFirst>0.5){','if(uFirst>0.5){ if(acwBad(c)) c=vec3(0.0); c=max(c,vec3(0.0));'],[LUX.mOut,'vec3 c=smoothed(uv);','vec3 c=smoothed(uv); if(acwBad(c)) c=vec3(0.0); c=max(c,vec3(0.0));']]){ if(!m || m._acwOk) continue; m._acwOk=true;
      if(m.fragmentShader.split(a).length!==2) continue; const f=m.fragmentShader.replace(a,b), j=f.search(/void\s+main\s*\(/); m.fragmentShader=f.slice(0,j)+OK_FN+f.slice(j); m.needsUpdate=true; } }
  function makeBird(id){
    const t=SPERM_TYPES.find(q=>q.id===id); if(!t) return null;
    const o=makeCell(t.hue, t.id); o.traverse(c=>{ c.frustumCulled=false; });
    const r={id:t.id, name:t.name, hue:t.hue, you:false, spd:0, boostT:0, drift:0, driftDir:0, driftCharge:0, hop:0, slip:0, spinT:0, megaT:0, celebT:0, item:null,
      phase:0, wob:1.3, x:0, y:0, z:0, head:0, idx:null, prog:null, lap:0, total:0, air:false, _li:id==='vinnyCorvo'?1:0, _bank:0, finished:false, place:1, skill:1, _glance:0, flick:0,
      flier:true, _free:true, _fedge:0, vy:0, glide:0, stoop:0, flapN:0, flapK:1, flyLaunch:'flap', _flyOwn:false, surfY:0, loseT:0, obj:o};
    birdGuard(o); add(o);
    const B={id, o, r, name:id==='tonyGull'?'Tony':'Vinny', full:t.name, gull:id==='tonyGull', mode:'ground', v:0, vy:0, flapT:0, gk:'deck', g:MAP.DECK_Y, airT:0, groundT:0, ai:{}, wet:0, bob:Math.random()*6};
    return B;
  }
  function birdPlace(B, x, z, hd){ const g=groundAt(x,z); B.r.x=x; B.r.z=z; B.r.head=hd||0; B.g=g; B.gk=groundKind(x,z); B.r.y=g+HOVER_H+(B.gk==='sea'?-5:0); B.r.surfY=g; B.mode=B.gk==='sea'?'water':'ground'; B.v=0; B.vy=0; B.fall=0; B.fv=0; }
  function flap(B, k){ B.r.flapN=(B.r.flapN|0)+1; B.r.flapK=k==null?1:k; B.flapT=FLT.FLAP; if(B===me()){ sfxWing(0.5); wayFlap(B); } }
  // the stroke the kit is drawing (its clock is W.kit, in seconds: the game's own steps added up, so it never runs backwards, which breaks the wings, and it slows when the game does). Each beat starts a stroke from wherever the
  // wing is; asked for again before that stroke is done, beat after beat, the wing never gets back up and only trembles. So
  // a run of beats (Flap held, the take-off, the glide's rhythm, the flare, the companion's) waits for the last stroke to
  // finish, and every beat is a whole one, up and down. A press of Flap never waits: it is the player's, and shows at once
  function strokeDone(B){ const N=B.o && B.o.userData.neo, S=N && N.tgl && N.tgl.sk; return !S || !(S.T>0) || !(S.n>0) || W.kit>=S.t0+S.T*S.n-0.02; }
  const me=()=>W.birds[W.me], mate=()=>W.birds[1-W.me];
  // one step of one bird under an input {turn, pitch, flapHeld, flapPress, dive, landPress} (a player's or the companion's)
  // ON FOOT: the player's keys and stick, shaped for walking (the companion's own steering, with no stick, goes straight through).
  // The stick has a rest in the middle and then the whole of its travel; its turn is gentle near the middle and full at the rim,
  // so pushing it forward walks him straight. A key's turn comes on over a moment: a tap nudges him round, held it turns him.
  const WALK_DZ=0.15, WALK_BACK=14, WALK_HOP=24, _wIn=[0,0];
  function walkInput(B, I, dt){
    if(I.sx==null){ _wIn[0]=I.turn; _wIn[1]=I.pitch; return _wIn; }
    const m=Math.hypot(I.sx, I.sy), k=m>WALK_DZ ? Math.min(1,(m-WALK_DZ)/(1-WALK_DZ))/m : 0, sx=I.sx*k, sy=I.sy*k;
    B.kt=(B.kt||0)+(I.kTurn-(B.kt||0))*Math.min(1,(I.kTurn ? 7 : 14)*dt);
    _wIn[0]=clamp(B.kt-sx*Math.abs(sx),-1,1); _wIn[1]=clamp(I.kWalk+sy,-1,1); return _wIn;
  }
  // (outdoors, met at an angle: the part of his step that runs along a wall's face, as the town's walls run, east-west or north-south)
  function walkSlide(B, dt){ const r=B.r, dx=Math.sin(r.head)*B.v*dt, dz=Math.cos(r.head)*B.v*dt;
    for(const q of Math.abs(dx)>Math.abs(dz) ? [[dx,0],[0,dz]] : [[0,dz],[dx,0]]){ if(Math.abs(q[0])+Math.abs(q[1])<0.02) continue;
      const x=r.x+q[0], z=r.z+q[1], g=groundFor(x,z,B.g); if(g<=B.g+7 && g>=B.g-9){ if(B.g-g>2) B.fall=(B.fall||0)+(B.g-g); r.x=x; r.z=z; B.g=g; B.gk=kindFor(x,z,B.g+1); return true; } }
    return false; }
  function birdStep(B, I, dt){
    if(B.slap) return slapStep(B, I, dt);   // (flat on a wall, or upside down in the sand: g_slap)
    const r=B.r, F=FLT; IN.y=r.y;   // (indoors, the floors and walls he meets are the ones at his own height)
    if(B.mode==='air'){
      B.airT+=dt; B.groundT=0;
      const slow=1+0.6*(1-clamp((B.v-F.SLOW)/(F.CRUISE-F.SLOW),0,1));
      r.head=wrapA(r.head+I.turn*F.TURN*slow*IN.tk*dt);
      if(I.landPress && !B.landing && B.airT>0.3){ B.landing=true; if(B===me()) hint(B.gull?'Coming down...':'Coming in to land...'); }
      r._bank+=(I.turn*0.62*(I.dive?0.5:1)-r._bank)*Math.min(1,4*dt);
      // up and down. Left alone he holds his height (the wings do it for him, the way a gull does: a few beats, then a long
      // glide). Height is bought with wingbeats and nothing else: a tap of Flap is one beat and a lift; holding it beats on and
      // climbs (steeper with the nose up). Up on the stick without beating only trades speed for a little height, and the stall
      // wants beats. Down he glides down, Shift is the stoop. Land (E) takes him down to whatever is below and sets him on it.
      if(B.landing && (I.pitch>0.1 || I.flapPress || I.flapHeld || I.dive)) B.landing=false;   // (he changes his mind)
      const below=groundFor(r.x,r.z,r.y-HOVER_H), hgt=r.y-HOVER_H-below;
      if(B.landing && !B.gull && groundKind(r.x,r.z)==='sea' && hgt<90){ B.landing=false; if(B===me()) say(B, birdOne(B,'noSwim'), 2.4); }
      const zoom=I.pitch>0.1 && !I.flapHeld && B.liftT<=0;   // (nose up, wings still: a short swoop up on his speed, and no more)
      let tvy=I.dive ? -300 : I.pitch<-0.1 ? F.DROP*-I.pitch : zoom ? (B.v>128 ? 34*I.pitch : B.v<104 ? -14 : 0) : 0;
      if(B.landing) tvy=-clamp(hgt*1.3, 34, 240);
      if(B.liftT>0){ B.liftT-=dt; if(!I.dive && !(I.pitch<-0.1) && !B.landing) tvy=Math.max(tvy, 48); }
      if(I.flapHeld && !I.dive) tvy=Math.max(tvy, I.pitch<-0.1 ? tvy*0.5 : I.pitch>0.1 ? F.CLIMB+30*I.pitch : F.CLIMB);
      B.vy+=(tvy-B.vy)*Math.min(1,(I.dive?1.4:2.4)*dt);
      if(I.flapPress && !I.dive){ B.vy=Math.max(B.vy,0)+34; B.v+=24; B.liftT=0.25; flap(B,1); B.flapT=FLT.FLAP*1.1; }
      if(zoom && B.v<112 && B===me()){ B.stallT=(B.stallT||0)+dt; if(B.stallT>1.2 && (!W.flapHintT || W.t-W.flapHintT>14)){ W.flapHintT=W.t; hint(isTouch?'Beat your wings to climb: Flap':'Beat your wings to climb: Space'); } } else B.stallT=0;
      let tv=I.dive ? F.DIVE : zoom ? 100 : I.pitch>0.1 ? 140 : I.pitch<-0.1 ? F.FAST : F.CRUISE;
      if(I.flapHeld) tv+=55; if(I.slow) tv=F.SLOW; if(B.landing) tv=hgt<70 ? F.SLOW*0.75 : 130;
      B.v+=(tv-B.v)*Math.min(1,(B.v>tv?(B.landing?1.6:0.7):0.9)*dt); B.v=clamp(B.v,40,F.DIVE+40);
      // the wings. Climbing, lifting or slow: steady beats. Holding his height: the bird's own rhythm (Tony: two or three beats
      // and a long glide; Vinny, a crow, rows along on slower beats with short glides). Going down: held open. The stoop: folded.
      B.flapT-=dt; const beat=B.gull ? F.FLAP*1.1 : F.FLAP*1.25;
      const climbing=!I.dive && (I.flapHeld || B.liftT>0 || (B.v<96 && !zoom));
      const down=I.dive || B.landing || I.pitch<-0.1 || B.vy<-20;
      if(!climbing && !down && !zoom){ B.rhythmT=(B.rhythmT||0)-dt; if(B.rhythmT<=0){ B.beatsQ=B.gull ? 2+(Math.random()<0.5?1:0) : 4+Math.floor(Math.random()*3); B.rhythmT=B.gull ? 2.8+Math.random()*1.8 : 2+Math.random()*0.8; } }
      let working=false;
      if(climbing){ working=true; if(B.flapT<=0 && strokeDone(B) && (I.flapHeld || B.airT<0.7 || !(B.liftT>0))) flap(B, I.flapHeld?1:0.87), B.flapT=beat; }
      else if(!down && !zoom && (B.beatsQ||0)>0){ working=true; if(B.flapT<=0 && strokeDone(B)){ flap(B, 0.8); B.flapT=beat; B.beatsQ--; } }
      else if(B.landing && hgt<26 && hgt>4){ working=true; if(B.flapT<=0 && strokeDone(B)) flap(B, 0.7), B.flapT=beat*0.8; }   // (the flare: a few beats as his feet come down)
      r.glide=(!I.dive && !working)?1:0; r.stoop=I.dive?1:0;
      // move, and meet what is there
      const nx=r.x+Math.sin(r.head)*B.v*dt*IN.vk, nz=r.z+Math.cos(r.head)*B.v*dt*IN.vk; let ny=r.y+B.vy*dt;
      if(slamSweep(B, nx, ny, nz)) return;   // (somebody is in the way: g_slam.js)
      const was=r.y-HOVER_H, g=groundFor(nx,nz,was); let feet=ny-HOVER_H; { const lid=hfCeil(nx,nz,was); if(feet>lid){ feet=lid; ny=lid+HOVER_H; B.vy=Math.min(B.vy,0); } }   // (a roof or a beam over his head: he goes no higher)
      if(B.noLandT>0) B.noLandT-=dt;
      // (Vinny, coming in to land, can set down on what the map of heights does not know: a head, a tram, a car. g_perch.js)
      if(!B.gull && B.landing && feet<was){ const P=perchUnder(B, nx, nz, was, feet); if(P){ perchLand(B, P); return; } }
      // (skimming the sea: he lifts over a swell that stands up in front of him, and a crest that catches him wets him)
      if(g<=0 && feet<60 && !B.landing && !I.dive){ const wv=surfY(nx,nz); if(feet<wv+5){ ny=wv+5+HOVER_H; B.vy=Math.max(B.vy,wv>10 ? 26 : 0); if(wv>14 && (!B.sprayT || W.t-B.sprayT>1.2)){ B.sprayT=W.t; if(B===me()) birdEvent('spray',{delay:0.6}); burst(nx,wv+2,nz,0xeaf6ff,12,36,0.5,4); if(B===me()) sfxSplash(); } } }
      if(feet<g && B.noLandT>0 && g-was<=16){ r.x=nx; r.z=nz; r.y=g+HOVER_H+0.5; B.vy=Math.max(B.vy,40); }
      else if(feet<g){
        if(g-was>16 && slapWall(B, nx, nz, g-was)) return;
        if(g-was>16){ // a wall: he hits it and turns off it, in a puff of feathers
          const gl=groundFor(r.x+Math.sin(r.head-1)*40, r.z+Math.cos(r.head-1)*40, was), gr=groundFor(r.x+Math.sin(r.head+1)*40, r.z+Math.cos(r.head+1)*40, was);
          r.x-=Math.sin(r.head)*3; r.z-=Math.cos(r.head)*3;   // (he backs off it, turns away, and can still beat up and over it)
          r.head=wrapA(r.head+(gl<gr?-1.1:1.1)); B.v=Math.max(60, B.v*0.45); B.vy=Math.max(B.vy,30); r.y=Math.min(r.y+B.vy*dt, hfCeil(r.x,r.z,was)+HOVER_H);
          if(!B.bumpT || W.t-B.bumpT>0.6){ B.bumpT=W.t; burst(r.x,r.y+6,r.z,B.gull?0xf6f2ea:0x2c3a6b,10,40,0.5,4); if(B===me()){ sfxBump(); if(!(W.t-B.ouchT<14) && !BT.play){ B.ouchT=W.t; say(B, birdOne(B,'bump'), 2.4); } } }
        } else { // down: on a roof, a rail, a lamp, the boards, the sand, or the sea
          r.x=nx; r.z=nz; const gk=kindFor(nx,nz,was); if(slapGround(B, g, gk, I)) return; if(B===me()) landEvent(B, gk); land(B, g, gk); return; }
      } else { r.x=nx; r.z=nz; r.y=ny; }
      if(r.y>MAP.CEIL){ r.y=MAP.CEIL; B.vy=Math.min(B.vy,0); }
      if(IN.room) inCeilB(B);   // (indoors: the ceiling)
      // the world's edge: the air turns him gently back toward the shore
      // (with the land around built, the edge is the land's: the mainland's towns and the far end of Brigantine)
      const E=LAND.on ? LAND.ext : null, ex=r.x<(E?E[0]+1200:MAP.X0+600) ? 1 : r.x>(E?E[1]-1200:MAP.X1+1800) ? -1 : 0, ez=r.z<(E?E[2]+1200:MAP.Z0-800) ? 1 : r.z>MAP.Z1-400 ? -1 : 0;
      if((ex||ez) && !IN.room){ const want=Math.atan2(ex||(-Math.sin(r.head)*0.1), ez||(-Math.cos(r.head)*0.1)); r.head=wrapA(r.head+clamp(wrapA(want-r.head),-1,1)*1.6*dt); if(B===me() && (!W.edgeT || W.t-W.edgeT>8)){ W.edgeT=W.t; toast(B.name+' won’t go further: the boardwalk is this way.'); } }
      r.surfY=groundFor(r.x,r.z,r.y-HOVER_H); r.air=true; r._flyOwn=true; r.flyLaunch='flap';
      r.spd=clamp(B.v*0.72,20,175)*(I.dive?1.15:1);
    } else {
      B.groundT+=dt; B.airT=0; r._bank*=Math.max(0,1-6*dt); r.glide=0; r.stoop=0; r.air=false; r._flyOwn=false;
      // (on a head or a roof that moves: he goes where it goes, and looks about; a beat of the wings and he is off it)
      if(B.perch){ if(!perchHold(B, dt)){ B.mode='air'; B.vy=14; B.v=50; B.airT=0.4; flap(B,0.87); return; } if(I.flapPress || I.landPress){ B.perch=null; B.noPerchT=W.t+1.5; takeOff(B); return; } if(B.perch.k==='head') r.head=wrapA(r.head+walkInput(B, I, dt)[0]*2.1*dt); return; }
      const water=B.mode==='water', W2=walkInput(B, I, dt), tn=W2[0], wk=W2[1], fw=clamp(Math.abs(B.v)/FLT.WALK,0,1);
      r.head=wrapA(r.head+tn*(water ? (B.gull ? 2 : 1.2) : 2.1-0.6*fw)*dt);   // (on the water Tony is at home: g_perch.js)   // (he turns briskly on the spot, more steadily on the move)
      const tv=B.duck ? 0 : wk>0.05 ? (water ? FLT.PADDLE*(B.gull ? 1.8 : 1) : FLT.WALK)*wk : wk<-0.05 ? -WALK_BACK*Math.min(1,-wk) : 0;
      B.v+=(tv-B.v)*Math.min(1,(Math.abs(tv)>Math.abs(B.v) ? 6 : 10)*dt);   // (he gets going in a moment, and stops a little quicker)
      if(water && I.dive) tonyDuck(B);   // (Dive, on the water: he goes under for a fish)
      if(!B.duck && (I.flapPress || I.landPress || (water && !B.gull && B.groundT>0.6))){ takeOff(B); if(water && !B.gull && B===me()) say(B, birdOne(B,'wet'), 2.4); return; }
      if(Math.abs(B.v)>0.5){ const nx=r.x+Math.sin(r.head)*B.v*dt, nz=r.z+Math.cos(r.head)*B.v*dt, g2=groundFor(nx,nz,B.g), k2=kindFor(nx,nz,B.g);
        if(g2>B.g+7){ if(!(IN.room ? inSlide(B, dt) : walkSlide(B, dt) || inSlide(B, dt))) B.v=0; }   // a step too high: he slides along it where he can (a kerb, a bench, a wall), or stops at it
        else if(g2<B.g-WALK_HOP && !(water && k2==='sea')){ r.x=nx; r.z=nz; B.mode='air'; B.vy=0; B.v=Math.max(Math.abs(B.v),60); flap(B,0.87); B.fall=0; return; }   // off a real edge: he spreads his wings
        else { if(B.g-g2>2) B.fall=(B.fall||0)+(B.g-g2);                    // (a step or a kerb down: he hops down it, still on his feet)
          r.x=nx; r.z=nz; B.g=g2; B.gk=k2; if(k2==='sea' && B.mode!=='water'){ B.mode='water'; splash(B); } else if(k2!=='sea' && water) B.mode='ground'; } }
      if(B.fall>0){ B.fv=(B.fv||0)+420*dt; B.fall=Math.max(0, B.fall-B.fv*dt); if(!B.fall) B.fv=0; }
      B.bob+=dt*1.7; { const wv=B.mode==='water' ? surfY(r.x,r.z) : 0; r.y=B.g+HOVER_H+(B.mode==='water'?-5.2+Math.sin(B.bob)*0.9+wv:0)+(B.fall||0)+(B.duck ? duckY(B, dt) : 0); r.surfY=B.g+wv; }   // (he rides up and down on the swells: g_surf.js)
      r.spd=Math.abs(B.v)*(water?0.6:1); r.vy=0;
    }
    r.vy=B.mode==='air'?B.vy:0;
  }
  function land(B, g, k){ const r=B.r, hard=B.vy<-140; B.landing=false; B.liftT=0; B.beatsQ=0; B.fall=0; B.fv=0;
    B.g=g; B.gk=k; B.mode=k==='sea'?'water':'ground'; r.y=g+HOVER_H+(B.mode==='water'?-5:0); r.surfY=g; B.v=Math.min(B.v*0.15, 20); B.vy=0; r.air=false; r._flyOwn=false;
    if(B.mode==='water') splash(B); else if(hard) burst(r.x,r.y-1,r.z,0xe8dcc0,8,30,0.4,4);
    if(B===me()){ sfxLand(); if(k==='rail'||k==='lamp') hint('Perched. Watch the people; Space to fly on.'); }
    sightNear(B, true); }
  function takeOff(B){ const r=B.r, wet=B.mode==='water'; B.mode='air'; B.fall=0; B.fv=0; B.vy=62; B.v=Math.max(B.v,95); r.air=true; r._flyOwn=true; r.flyLaunch='flap'; flap(B,1);
    r.y=Math.max(r.y, B.g+HOVER_H)+3; B.airT=0; B.liftT=0.6; B.noLandT=0.6; B.landing=false; B.flapT=FLT.FLAP; if(wet) splash(B); }   // (two or three beats lift him clear of the hats; higher than that he must beat for)   // (from the water too: up out of it, never straight back in)
  function splash(B){ const r=B.r; burst(r.x,1,r.z,0xeaf6ff,14,40,0.6,5); if(B===me()) sfxSplash(); }

  // two birds are never in one place: he keeps a body's length off, and if the other walks, lands or comes sliding into him he hops
  // out of the way, a beat of the wings and down again (the steward's pictures of 23 December 2026: one lay across the other)
  const birdOn=(x,z,g)=>PPL.rec.length>0 && attention.around(x,z).some(q=>!q.away && !(q.L>0.5) && q.off && Math.abs(q.x-x)<13 && Math.abs(q.z-z)<13);
  function birdHop(B, L, dt){ const r=B.r, l=L.r, A=B.ai, H=A.hop;
    if(H){ H.t+=dt; const u=Math.min(1,H.t/H.T); r.x=H.x0+(H.x1-H.x0)*u; r.z=H.z0+(H.z1-H.z0)*u; r.y=H.g0+(H.g1-H.g0)*u+HOVER_H+Math.sin(Math.PI*u)*8; r.head=wrapA(H.h0+wrapA(H.h1-H.h0)*sm(0,0.5,u)); r.surfY=groundFor(r.x,r.z,r.y-HOVER_H); r.air=u<0.9; r._flyOwn=u<0.9; r.flyLaunch='flap'; r.spd=40; r.vy=0; r._bank=0;
      if(u>=1){ A.hop=null; B.g=H.g1; B.gk=kindFor(r.x,r.z,B.g+1); B.v=0; r.air=false; r._flyOwn=false; r.y=B.g+HOVER_H; A.spot=[r.x,r.z]; A.spotT=W.t; } return true; }
    const dx=r.x-l.x, dz=r.z-l.z, d=Math.hypot(dx,dz), near=26+(L.slap ? 6 : 0); if(d>near || Math.abs(r.y-l.y)>22 || L.mode==='air' && !L.slap) return false;
    const a0=d>1 ? Math.atan2(dx,dz) : l.head+2; for(let k=0;k<15;k++){ const a=a0+(k%2?1:-1)*0.42*Math.ceil(k/2), s=k<9 ? 40 : 34, x=l.x+Math.sin(a)*s, z=l.z+Math.cos(a)*s, g=groundFor(x,z,B.g); if(Math.abs(g-B.g)>7 || k<12 && birdOn(x,z,g)) continue; const xm=(x+r.x)/2, zm=(z+r.z)/2; if(groundFor(xm,zm,B.g)>B.g+7) continue;
      const w=Math.hypot(x-r.x,z-r.z); A.hop={t:0, T:clamp(w/85,0.24,0.6), x0:r.x, z0:r.z, x1:x, z1:z, g0:B.g, g1:g, h0:r.head, h1:Math.atan2(x-r.x,z-r.z)}; flap(B,0.8); return true; }
    if(d<near-8 && W.t-(A.offT||0)>2){ A.offT=W.t; takeOff(B); return true; } return false; }   // (no room at all: up, and round again)

  // the companion: on the leader's wing in the air; down beside him when he lands, and pottering about; up again when he goes
  const _ci={turn:0,pitch:0,flapHeld:false,flapPress:false,dive:false,landPress:false,slow:false};
  function companion(B, L, dt){
    if(B.slap) return slapStep(B, null, dt);
    if(B.ai.buzz && buzzStep(B, dt)) return;   // (Tony round somebody's head, on Vinny's account: g_perch.js)
    const r=B.r, A=B.ai, I=_ci; I.turn=0; I.pitch=0; I.flapHeld=false; I.flapPress=false; I.dive=false; I.landPress=false; I.slow=false;
    const lr=L.r, dx0=lr.x-r.x, dz0=lr.z-r.z, dist=Math.hypot(dx0,dz0);
    if(L.mode==='air' && !L.slap && A.hop) A.hop=null;
    if(dist>3200 || !isFinite(r.x)){ birdPlace(B, lr.x-Math.sin(lr.head)*60+Math.cos(lr.head)*40, lr.z-Math.cos(lr.head)*60-Math.sin(lr.head)*40, lr.head); if(L.mode==='air'){ B.mode='air'; r.y=lr.y+10; B.v=L.v; } return; }
    if(L.mode==='air'){
      if(B.mode!=='air'){ A.wait=(A.wait||0)+dt; if(A.wait>0.5 || dist>120){ A.wait=0; takeOff(B); } return birdStep(B,I,dt); }
      // a wingman's slot: off his left shoulder, a little behind and above; he flies to it
      const s=Math.sin(lr.head), c=Math.cos(lr.head), side=A.side||(A.side=1);
      let tx=lr.x-s*36+c*side*44, tz=lr.z-c*36-s*side*44, ty=lr.y+8+Math.sin(W.t*0.7)*6;
      const far=SL.shot && SL.shot.B===L ? SL.shot.yaw+Math.PI : null; if(far!=null){ tx=lr.x+Math.sin(far)*95; tz=lr.z+Math.cos(far)*95; ty=lr.y+42; }   // (his leader is flat against somebody: he goes round behind, out of the picture's way)
      const dx=tx-r.x, dz=tz-r.z, d=Math.hypot(dx,dz), fwd=dx*Math.sin(r.head)+dz*Math.cos(r.head);
      const want=d>8 ? Math.atan2(dx,dz) : lr.head;
      r.head=wrapA(r.head+clamp(wrapA(want-r.head)*2.2,-2.2,2.2)*dt); r._bank+=(clamp(wrapA(want-r.head),-1,1)*0.6-r._bank)*Math.min(1,4*dt);
      B.v+=((L.v+clamp(fwd*1.2,-70,160))-B.v)*Math.min(1,2.5*dt); B.v=clamp(B.v,50,FLT.DIVE+60);
      B.vy+=(clamp((ty-r.y)*2.2,-320,140)-B.vy)*Math.min(1,3*dt);
      B.flapT-=dt; const working=L.r.stoop?false:(B.vy>10 || B.v<130 || L.flapT>0); if(working && B.flapT<=0 && strokeDone(B)) flap(B,0.87);
      r.glide=(!working && !L.r.stoop)?1:0; r.stoop=L.r.stoop && B.vy<-60 ? 1 : 0;
      const nx=r.x+Math.sin(r.head)*B.v*dt, nz=r.z+Math.cos(r.head)*B.v*dt, was=r.y-HOVER_H, ny=Math.min(r.y+B.vy*dt, hfCeil(nx,nz,was)+HOVER_H), g=groundFor(nx,nz,was), low=Math.min(was,lr.y-HOVER_H);
      // (what is in his way he goes over; but under it, if it hangs and his leader went under)
      if(ny-HOVER_H<g){ if(g-was>16){ if(groundFor(nx,nz,low)<g-16){ r.y=Math.max(r.y-70*dt, groundFor(r.x,r.z,was)+HOVER_H+2); B.vy=Math.min(B.vy,-60); } else { r.y+=40*dt; B.vy=Math.max(B.vy,60); } } else { r.x=nx; r.z=nz; r.y=g+HOVER_H+0.5; B.vy=Math.max(B.vy,30); } }
      else { r.x=nx; r.z=nz; r.y=ny; }
      r.air=true; r._flyOwn=true; r.surfY=groundFor(r.x,r.z,r.y-HOVER_H); r.spd=clamp(B.v*0.72,20,175); r.vy=B.vy; B.mode='air'; return;
    }
    // the leader is down: find a spot beside him (where the ground is as high as his: the same roof, the same rail) and go to it
    if(!A.spot || W.t-(A.spotT||0)>6 || Math.hypot(A.spot[0]-lr.x, A.spot[1]-lr.z)>70){
      A.spotT=W.t; let best=null;
      for(let k=0;k<20;k++){ const w=SL.shot && SL.shot.B===L, a=(w ? SL.shot.yaw+Math.PI : lr.head)+(k%2?1:-1)*((w ? 0.3 : 0.9)+0.24*(k%10)), d=(k<10 ? 36 : 50)+(k%10)*1.5+(w ? 14 : 0), x=lr.x+Math.sin(a)*d, z=lr.z+Math.cos(a)*d; if(Math.abs(groundFor(x,z,L.g)-L.g)<3 && !birdOn(x,z,L.g)){ best=[x,z]; break; } }
      A.spot=best||[lr.x-Math.sin(lr.head)*34, lr.z-Math.cos(lr.head)*34]; }
    const dx=A.spot[0]-r.x, dz=A.spot[1]-r.z, d=Math.hypot(dx,dz), gs=groundFor(A.spot[0],A.spot[1],L.g);
    if(B.mode==='air'){
      const want=Math.atan2(dx,dz); r.head=wrapA(r.head+clamp(wrapA(want-r.head)*2.4,-2.6,2.6)*dt);
      B.v+=(clamp(d*1.1,40,220)-B.v)*Math.min(1,2*dt);
      const ty=gs+HOVER_H+clamp(d*0.35,0,200); B.vy+=(clamp((ty-r.y)*2,-160,120)-B.vy)*Math.min(1,3*dt);
      B.flapT-=dt; if((B.vy>5 || B.v<100) && B.flapT<=0 && strokeDone(B)) flap(B,0.87);
      r.glide=1; r.stoop=0;
      let nx=r.x+Math.sin(r.head)*B.v*dt, nz=r.z+Math.cos(r.head)*B.v*dt; if(d<B.v*dt){ nx=A.spot[0]; nz=A.spot[1]; }
      const was=r.y-HOVER_H, ny=Math.min(r.y+B.vy*dt, hfCeil(nx,nz,was)+HOVER_H), g=groundFor(nx,nz,was);
      if(ny-HOVER_H<=g+0.5 && (d<30 || Math.abs(g-gs)<3)){ r.x=nx; r.z=nz; { const gk=kindFor(nx,nz,r.y-HOVER_H); if(mateFlub(B, g, gk)) return; land(B,g,gk); } return; }
      if(ny-HOVER_H<g){ if(g-was>16){ if(groundFor(nx,nz,Math.min(was,gs+2))<g-16){ r.y=Math.max(r.y-70*dt, groundFor(r.x,r.z,was)+HOVER_H+2); B.vy=Math.min(B.vy,-60); } else { r.y+=50*dt; B.vy=Math.max(B.vy,60); } } else { r.x=nx; r.z=nz; r.y=g+HOVER_H; } } else { r.x=nx; r.z=nz; r.y=ny; }
      r.air=true; r._flyOwn=true; r.surfY=groundFor(r.x,r.z,r.y-HOVER_H); r.spd=clamp(B.v*0.72,20,175); r.vy=B.vy; return;
    }
    // on the ground: walk to the spot; there, look about (at the leader now and then), peck, preen
    if(birdHop(B, L, dt)) return;
    if(Math.abs(gs-B.g)>12 || d>260){ takeOff(B); return; }
    if(d>10){ I.turn=clamp(wrapA(Math.atan2(dx,dz)-r.head)*2,-1,1); I.pitch=Math.abs(wrapA(Math.atan2(dx,dz)-r.head))<0.8?1:0.2; }
    else { A.idle=(A.idle||0)+dt; if(A.idle>2.5+Math.random()*3){ A.idle=0; A.look=wrapA(Math.atan2(lr.x-r.x,lr.z-r.z)+(Math.random()-0.5)*1.6); }
      if(A.look!=null) I.turn=clamp(wrapA(A.look-r.head)*1.5,-1,1); }
    birdStep(B, I, dt);
  }

  // ---------- the rig: what the race's syncObjects does for one racer, for these two (their kit thinks it is in a race) ----------
  const _oFwd2=new T.Vector3(), _oUp2=new T.Vector3(), _oRt2=new T.Vector3(), _oTU2=new T.Vector3(), _oB2=new T.Matrix4(), _wUp2=new T.Vector3(0,1,0);
  function birdSync(B, dt, now){
    const r=B.r, o=B.o, ud=o.userData;
    o.position.set(r.x, r.y, r.z);
    const lk=(socialLook(r,o,dt,true), r._lk);
    const headAngle=r.head+(r.slip||0)+(lk ? lk.tw : 0)+birdTurn(B, dt), rollAngle=-(r.slip||0)*0.5-(r._bank||0)*0.85;
    if(lk){ const p=lk.pp; o.scale.set(1-0.5*p, 1+p, 1-0.5*p); if(lk.hy>0 && !r.air) o.position.y+=lk.hy; } else o.scale.setScalar(1);
    if(B.crawl>0){ const k=B.crawl; o.scale.set(o.scale.x*(1+0.12*k), o.scale.y*(1-0.32*k), o.scale.z*(1+0.1*k)); }   // (crouched, to get through the pipe)
    _oFwd2.set(Math.sin(headAngle),0,Math.cos(headAngle)); _oUp2.copy(_wUp2).applyAxisAngle(_oFwd2, rollAngle);
    _oRt2.crossVectors(_oUp2,_oFwd2).normalize(); _oTU2.crossVectors(_oFwd2,_oRt2).normalize(); _oB2.makeBasis(_oRt2,_oTU2,_oFwd2); o.quaternion.setFromRotationMatrix(_oB2);
    if(B.slap) slapPose(B, o);
    if(lk && !B.slap) poseLook(o, lk);
    r.phase+=dt*(4+Math.abs(r.spd)*0.06); let amp=2.4+Math.min(4.5,Math.abs(r.spd)*0.035);
    { const F=ud.flow; if(F){ flowDrive(o, r, dt); F.ampS=F.ampS==null?amp:F.ampS+(amp-F.ampS)*Math.min(1,dt*5); amp=F.ampS; } }
    wiggleTail(o, r.phase, amp, 0, null);
    const h=ud.head && ud.head.material, be=ud.baseEmissive; if(h && h.emissive && be) h.emissive.copy(be);
    const mo=ud.mouth, mb=ud.mouthBase;
    if(mo && mb){ let fx=1, fy=1; if(lk){ fx=lk.mx; fy=lk.my; } const ex=acSpeech.expression(birdBank(B)); if(ex){ fx=1-0.25*ex.round+0.12*ex.wide; fy=0.9+4.6*ex.jaw; } else if(B.sayT>0 && acSpeech.mode===2){ fx=0.9; fy=1.3+0.3*Math.sin(W.t*18); }
      mo.scale.x+=(mb.x*fx-mo.scale.x)*Math.min(1,12*dt); mo.scale.y+=(mb.y*fy-mo.scale.y)*Math.min(1,12*dt);
      if(lk){ if(ud._mrz0===undefined) ud._mrz0=mo.rotation.z; mo.rotation.z=ud._mrz0+lk.mrz; } mouthClear(o, mo, mb); }
    const pu=ud.pupils; if(pu){ pu[0].rotation.z=0; pu[1].rotation.z=0; if(lk) lkPupils(ud, lk); }
    const ey=ud.eyes; if(ey && lk){ const k=Math.min(1,26*dt); ey[1].scale.y+=(((lk.wk>0)?0.12:lk.lidR*lk.blink)-ey[1].scale.y)*k; ey[0].scale.y+=((lk.lidL*lk.blink)-ey[0].scale.y)*k; }
    try{ if(ud.tick) ud.tick(o, r, now); if(ud.sway) updateSway(o, r, now); if(ud.scarf) updateScarf(o, r, now); if(ud.flow) flowFlush(o, dt); }
    catch(e){ if(!B.fault){ B.fault=true; console.warn('acw bird', e); } }
    const gl=ud.glow; if(gl){ gl.visible=false; } if(ud.flame) for(const f of ud.flame){ f.visible=false; }
  }
  // the kit, run as if in a race: it reads the game's state and its racers (the two of them, for the moment)
  function birdsTick(dt, now){
    const st0=state, rc0=racers, rt0=raceTime; state='race'; racers=W.birds.map(b=>b.r); raceTime=100;
    try{ for(const B of W.birds) birdSync(B, dt, now); }
    finally{ state=st0; racers=rc0; raceTime=rt0; }
  }

  // ---------- THE CAMERA: behind and above the bird you fly; drag to look round; nearer on the ground, to watch ----------
  const _cT=new T.Vector3(), _cP=new T.Vector3(), _cL=new T.Vector3();
  function camTick(dt, snap){
    const C=W.cam, B=me(), r=B.r, air=B.mode==='air', idle=(W.t-(C.dragT||-9))>2.2; IN.y=r.y; if(SL.slow>0 && !snap) dt=SL.raw||dt;
    // (out of a dive into somebody: the lens comes round to the side of the two of them, near and level, and stays there till he is up. g_slam.js)
    if(SL.shot && (SL.shot.S!==B.slap || snap)) SL.shot=null; const SH=SL.shot; if(SH) C.sh=SH; C.sk=(C.sk||0)+((SH && idle && !C.drag && !C.mode ? 1 : 0)-(C.sk||0))*Math.min(1,(SH ? 4.2 : 1.7)*dt); const sk=C.sk>0.004 && C.sh ? C.sk : 0;
    const tall=Math.max(0, 1-camera.aspect);   // (a phone held upright: the lens stands further back and a little higher, and sees wider)
    // (ON THE GROUND the lens is level with the middle of the people, and further back with a longer lens, so that they are seen from
    //  the front as they are built. It used to look down from over their hats through a wide lens: all shoulders and no legs; from the
    //  boards it would be all legs. The steward, 2026-12-23. On the run it rises a little, to show the way; dragging still goes anywhere)
    const low=!air && !IN.room && !C.mode && !B.perch, run=low ? clamp((Math.abs(B.v)-8)/40,0,1) : 0;
    const baseD=(C.mode===1 ? 260 : C.mode===2 ? 46 : air ? 118 : low ? 116 : 86)*C.zoom*(1+0.35*tall), baseP=C.mode===1 ? 0.42 : C.mode===2 ? 0.06 : air ? 0.2+clamp(-B.vy/400,-0.1,0.25) : low ? 0.13+0.12*run+0.03*tall : 0.56+0.1*tall;
    // (a conversation on a roof: the lens steps back and comes down level, to take in him and whoever he is talking to)
    const FC=W.camFocus; if(FC) C.fp=FC; C.fk=(C.fk||0)+(((FC && !air)?1:0)-(C.fk||0))*Math.min(1,1.8*dt); const fk=C.fk>0.002 && C.fp ? C.fk : 0;
    const BD=lerp(lerp(baseD, ((fk && C.fp[3])||150)*(1+0.3*tall), fk), 80*(1+0.35*tall)*Math.max(1,(C.sep||0)/85), sk)*(IN.room?IN.room.cam:1), BP0=IN.room && IN.room.camP ? IN.room.camP(IN.room, B) : null, BP=BP0!=null ? BP0 : lerp(lerp(baseP, fk && C.fp[4]!=null ? C.fp[4] : 0.12, fk), 0.17, sk);   // (in a narrow stair, the lens looks down the well)
    if(air && idle && !C.drag){ C.dyaw*=Math.max(0,1-1.6*dt); C.dpitch*=Math.max(0,1-1.6*dt); }
    else if(!air && idle && !C.drag && Math.abs(B.v)>4) C.dyaw*=Math.max(0,1-1.2*dt);   // (walking, the lens comes back round behind him, so forward is into the picture; standing, it stays where it was dragged)
    const cy=IN.room && IN.room.camYaw ? IN.room.camYaw(IN.room, B) : null, yaw0=(cy==null ? r.head+Math.PI : cy)+C.dyaw, yawT=SH && sk ? yaw0+wrapA(C.sh.yaw-yaw0)*Math.min(1,sk*1.6) : yaw0;   // (on a spiral stair, the lens stands out in the open well)
    if(snap || !C.init){ C.yaw=yawT; C.pitch=BP; C.dist=BD; C.init=true; C.lx=r.x; C.ly=r.y; C.lz=r.z; }
    C.yaw+=wrapA(yawT-C.yaw)*Math.min(1,(air ? 2.6 : cy!=null ? 4 : 3)*dt); C.pitch+=((BP+C.dpitch)-C.pitch)*Math.min(1,3*dt); C.pitch=clamp(C.pitch,-0.35,1.35);
    C.dist+=(BD-C.dist)*Math.min(1,(SH ? 5 : 2.5)*dt);
    const ty=B.duck ? Math.max(r.y, (r.surfY||0)+2) : r.y;   // (Tony under the sea: the lens stays up, on the place he went in. g_perch.js)
    const k=Math.min(1,(SH ? 12 : air ? 7 : 5)*dt); C.lx+=(r.x-C.lx)*k; C.ly+=(ty-C.ly)*k; C.lz+=(r.z-C.lz)*k;
    if(snap){ C.lx=r.x; C.ly=ty; C.lz=r.z; }
    const ahead=air ? 18 : 6; _cT.set(C.lx+Math.sin(r.head)*ahead, C.ly+(air?6:9), C.lz+Math.cos(r.head)*ahead);
    if(fk){ const F=C.fp; _cT.set(lerp(_cT.x,(C.lx+F[0])/2,fk), lerp(_cT.y,F[1],fk), lerp(_cT.z,(C.lz+F[2])/2,fk)); }
    if(sk){ const V=C.sh.S, o=slamHeld(V), y=Math.min(o[1]+5,C.ly+30), w=0.5; C.sep=Math.hypot(o[0]-C.lx,o[2]-C.lz);   /* (the further they stagger from the bird, the further back the lens stands: both stay in the picture) */ _cT.set(lerp(_cT.x,lerp(C.lx,o[0],w),sk), lerp(_cT.y,lerp(C.ly+6,y,w),sk), lerp(_cT.z,lerp(C.lz,o[2],w),sk)); }   // (half way between the two of them)
    // (and it is held in somebody's hand, like a holiday film: it is never quite still, it jumps at the thud, and then it goes in for a better look)
    const hb=sk ? W.t-(SL.bumpT==null ? -99 : SL.bumpT) : 99, hz=hb<6 ? Math.min(1,hb/0.14)*Math.exp(-hb*0.75)*sk : 0;
    if(sk>0.3 && !IN.room){ const g=groundFor(_cT.x,_cT.z,_cT.y+18), u=g+7-_cT.y; C.tu=(C.tu||0)+((u>0 && u<16 ? u : 0)-(C.tu||0))*Math.min(1,8*dt); _cT.y+=C.tu; } else C.tu=0;   // (a table stands between the two of them: over it, not into it; a beach umbrella is looked under, not climbed over)
    let D=C.dist*(1-0.2*hz), cp=Math.cos(C.pitch), sp=Math.sin(C.pitch);
    // (that close to the ground, a rise of the sand or a rail in the lens's way is looked over, rather than the lens pulled in to their feet)
    if(sk>0.3 && !IN.room){ let up=sp; for(let i=1;i<=6;i++){ const d=D*i/6, x=_cT.x+Math.sin(C.yaw)*d, z=_cT.z+Math.cos(C.yaw)*d, h=groundFor(x,z,_cT.y+12)+6-_cT.y, e=h/d; if(e<1.7 && h<18) up=Math.max(up,e<0.45 ? e : e/Math.hypot(1,e)+0.05); } C.up=(C.up||0)+(up-sp-(C.up||0))*Math.min(1,6*dt); sp+=C.up; cp=Math.sqrt(1-Math.min(0.9,sp*sp)); } else C.up=0;
    // pull in where a building stands between the lens and the bird
    if(IN.room){ inCamT(_cT, r); const q=inCamFit(_cT, C.yaw, C.pitch, D, dt||0.016); D=q[0]; cp=Math.cos(q[1]); sp=Math.sin(q[1]); }
    else { let hit=false; for(let i=1;i<=8;i++){ const f=i/8, x=_cT.x+Math.sin(C.yaw)*cp*D*f, y=_cT.y+sp*D*f, z=_cT.z+Math.cos(C.yaw)*cp*D*f; if(groundFor(x,z,y)+4>y){ hit=true; if(!(sk>0.3) || C.ht>0.4) D=Math.max(14, D*(f-0.13)); break; } } C.ht=hit ? (C.ht||0)+dt : 0; }   // (filming a fall, it does not dive in for something that is in the way for a blink)
    _cP.set(_cT.x+Math.sin(C.yaw)*cp*D, _cT.y+sp*D, _cT.z+Math.cos(C.yaw)*cp*D);
    if(!IN.room){ const gy=groundFor(_cP.x,_cP.z,_cP.y)+5; if(_cP.y<gy) _cP.y=gy; if(_cP.y<3) _cP.y=3; }
    if(C.jolt>0){ C.jolt=Math.max(0,C.jolt-dt*3.2); const j=C.jolt*C.jolt*4.5; _cP.y+=Math.sin(W.t*61)*j; _cP.x+=Math.sin(W.t*47)*j*0.7; }   // (a crash is felt)
    camera.position.copy(_cP); camera.lookAt(_cT);
    if(sk){ const t=W.t, j=hb<1 ? Math.exp(-hb*8)*Math.sin(hb*36) : 0; camera.rotateX(sk*(0.006*Math.sin(t*2.3)+0.004*Math.sin(t*5.1+1)-0.035*j)); camera.rotateY(sk*(0.008*Math.sin(t*1.7+2)+0.004*Math.sin(t*4.3))); camera.rotateZ(sk*(0.014*Math.sin(t*1.1+0.5)+0.02*j)); }
    const want=lerp(air ? 62+clamp((B.v-FLT.CRUISE)/40,0,12) : low ? 45 : 58, 46, sk)+24*tall; if(Math.abs(camera.fov-want)>0.05){ camera.fov+=(want-camera.fov)*Math.min(1,3*dt); camera.updateProjectionMatrix(); }
  }
