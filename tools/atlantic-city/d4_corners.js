  // ---------- THE CORNERS: traffic lights and the cars that mind them, the signal towers, the fire engine, the granite church, the bell buoy ----------
  // (from the research records TRN-017, TRN-018, TRN-019 and ARC-030, ARC-031; HISTORY.md says what is theirs and what is ours.
  //  Nothing here draws from the shuffle: what varies goes by a number from the thing itself)

  // ---- the lights. One crossing in four has them (the game's blocks are a sixth as long as the city's: with a light at every one, as it was until
  // 28 December 2026, they hung one behind another like beads), the towers' own two among them; at the others the side street has a stop sign.
  // In the old years all the lights of one avenue change together, as they were made to from 1925 (worked at once from a tower); in 1987 and
  // today each comes 17 seconds after the one before it, a good half round, so that up the avenue one sees green, amber and red. In
  // between, the side streets have their turn. 0 go, 1 change, 2 stop. (The shader below says the same thing.)
  const SIG={ T:30, G:14, C:17.5, S:26.5, K:4, at:(av,X)=>{ const k=Math.round(X/MAP.STREET)-(av===MAP.PACIFIC ? 3 : 0); return (k%SIG.K+SIG.K)%SIG.K===0; },
    off:(av,X)=>(av===MAP.PACIFIC ? 0 : av===MAP.ATLANTIC ? 11 : 20)-(NOW() ? 17*X/(SIG.K*MAP.STREET) : 0),
    ave:(av,t,X)=>{ const p=((t+SIG.off(av,X))%SIG.T+SIG.T)%SIG.T; return p<SIG.G ? 0 : p<SIG.C ? 1 : 2; },
    str:(av,t,X)=>{ const p=((t+SIG.off(av,X))%SIG.T+SIG.T)%SIG.T; return p<SIG.C ? 2 : p<SIG.S ? 0 : 1; } };
  const SIG_STREETS=()=>{ const out=[]; for(let k=Math.ceil((MAP.X0+900)/MAP.STREET); k*MAP.STREET<MAP.INLET_X-200; k++) out.push(k*MAP.STREET); return out; };
  function buildSignals(){
    const A=MAP, Y=A.TOWN_Y, now=NOW(), posts=[], poles=[], heads=[], stops=[], lamps=[], half=A.AVE_W/2, IR=0x2a3a34;
    const lamp=(x,y,z,ry,kind,side,av,X)=>lamps.push({x,y,z,ry,s:now?3.6:3.3,c:0xffffff,kind,side,ph:SIG.off(av,X)});
    for(const av of [A.PACIFIC,A.ATLANTIC,A.ARCTIC]) for(const X of SIG_STREETS()) for(const q of [-1,1]){
      // (two to a crossing, on opposite corners, each on the right hand of one stream)
      const x=X+q*45.5, z=av+q*(half+6);
      if(!SIG.at(av,X)){ stops.push({x,y:Y,z,s:1,ry:q>0?0:Math.PI,c:0xffffff}); hfBox(x-2,x+2,z-2,z+2,Y+(now?74:53),4); continue; }
      // the old years: a lantern with four faces hung on a wire over the middle of the crossing, between poles on two of its corners. The
      // city hung its lights over the roadway from the first (STR-007). Where the tower stands in the middle they are on the corners
      if(!now && !(av===A.PACIFIC && X===TOWER.pac)){ poles.push({x,y:Y,z,s:1,ry:0,c:0xffffff}); hfBox(x-2,x+2,z-2,z+2,Y+107,4); if(q>0) continue; heads.push({x:X,y:Y,z:av,s:1,ry:0,c:0xffffff});
        for(const a of [0,1,2,3]){ const ry=a*Math.PI/2, dx=Math.sin(ry)*5.2, dz=Math.cos(ry)*5.2, side=a%2 ? 0 : 1; lamp(X+dx,Y+86.5,av+dz,ry,0,side,av,X); lamp(X+dx,Y+78.5,av+dz,ry,2,side,av,X); } continue; }
      posts.push({x,y:Y,z,s:1,ry:q>0?0:Math.PI,c:0xffffff}); hfBox(x-2,x+2,z-2,z+2,Y+(now?122:72),4);
      if(!now){ for(const a of [0,1,2,3]){ const ry=a*Math.PI/2, dx=Math.sin(ry)*5.2, dz=Math.cos(ry)*5.2, side=a%2 ? 0 : 1; lamp(x+dx,Y+65.5,z+dz,ry,0,side,av,X); lamp(x+dx,Y+57.5,z+dz,ry,2,side,av,X); } }
      // (the later kind: one head out on the arm over the lanes, one on the pole for the side street)
      else { const hz=z-q*50; for(const s of [-1,1]) for(let i=0;i<3;i++){ lamp(x+s*3.8,Y+114-i*8,hz,s*Math.PI/2,i,0,av,X); lamp(x,Y+78-i*8,z+s*3.8,s>0?0:Math.PI,i,1,av,X); } } }
    const cyl=(r,h,x,y,z,c,rx)=>({g:new T.CylinderGeometry(r,r,h,7), m:bwM(x,y,z,1,1,1,rx||0,0,0), c, fix:1});
    const g=carGeo(now ? [cyl(2,122,0,61,0,0x8a9094), cyl(1.3,56,0,120,-27,0x8a9094,Math.PI/2), cBox(7,27,7,0,106,-50,TODAY()?0x1c1c20:0xd8a828,1), cBox(7,27,7,0,70,0,TODAY()?0x1c1c20:0xd8a828,1), cBox(6,3,6,0,1.5,0,0x9a9ca0,1)]
      : [cyl(2,54,0,27,0,IR), cyl(3.4,3.9,0,2,0,IR), cyl(2.8,2,0,40,0,IR), cBox(10,18,10,0,61.5,0,IR,1), {g:new T.ConeGeometry(7,5,8), m:bwM(0,73,0,1), c:0x3a4a42, fix:1}, {g:new T.SphereGeometry(1.4,6,5), m:bwM(0,76.5,0,1), c:0xc8a040, fix:1}]);
    if(posts.length) batch(g, posts, Object.assign({key:'sigpost', inkW:0.7, chunk:5000}, CAR_PAINT));
    if(poles.length){ const wire=k=>({g:new T.BoxGeometry(0.7,0.7,84.5).translate(0,0,42.2).rotateX(-0.06).rotateY(Math.atan2(45.5,71)+k*Math.PI), m:bwM(0,99.5,0,1), c:0x141016, fix:1});   // (it hangs a little)
      batch(carGeo([cyl(1.9,106,0,53,0,IR), cyl(3.4,3.9,0,2,0,IR), cyl(2.7,2,0,40,0,IR), {g:new T.SphereGeometry(2.4,7,5), m:bwM(0,107,0,1), c:0xc8a040, fix:1}]), poles, Object.assign({key:'sigpole', inkW:0.7, chunk:5000}, CAR_PAINT));
      batch(carGeo([wire(0), wire(1), cyl(0.5,6,0,97,0,0x141016), cBox(10,18,10,0,82.5,0,IR,1), {g:new T.ConeGeometry(7.4,4.4,8), m:bwM(0,93.6,0,1), c:0x3a4a42, fix:1}, cBox(5,1.6,5,0,72.8,0,0x3a4a42,1)]), heads, Object.assign({key:'sighead', inkW:0.7, chunk:5000}, CAR_PAINT)); }
    batch(new T.CircleGeometry(1,10), lamps, {key:'siglamp', ink:false, cel:false, chunk:5000, attr:{aLamp:v=>v.kind+4*v.side, aSigP:v=>v.ph},
      vdecl:'attribute float aLamp; attribute float aSigP; varying float vLamp; varying float vSigP;\n', vtx:'vLamp=aLamp; vSigP=aSigP;', fdecl:'varying float vLamp; varying float vSigP;\n',
      frag:`{ float l=floor(vLamp+0.5), sd=step(3.5,l), k=l-4.0*sd, p=mod(uT+vSigP,${SIG.T.toFixed(1)}), st;
        if(sd<0.5) st=p<${SIG.G.toFixed(1)} ? 2.0 : p<${SIG.C.toFixed(1)} ? ${now?'1.0':'0.0'} : 0.0;
        else st=p<${SIG.C.toFixed(1)} ? 0.0 : p<${SIG.S.toFixed(1)} ? 2.0 : ${now?'1.0':'0.0'};
        vec3 c=k<0.5 ? vec3(1.0,0.09,0.06) : k<1.5 ? vec3(1.0,0.6,0.05) : vec3(0.08,0.95,0.42);
        diffuseColor.rgb=abs(st-k)<0.5 ? c*mix(1.5,3.4,uNight) : c*0.13; }`});
    W.stats.signals=posts.length+heads.length; stopSigns(stops, now, cyl); W.stats.stops=stops.length;
  }
  // the stop signs, on the right hand of whoever comes down the side street: eight-sided, yellow with black letters in the old years (red would not
  // last on a sign then), red with white ones from 1954 (HISTORY.md)
  function stopSigns(L, now, cyl){ if(!L.length) return; const R=now?8.6:7, h=now?53:45.5, oct=(r,z,b)=>new T.CircleGeometry(r,8,Math.PI/8).rotateY(b?Math.PI:0).translate(0,h,z);
    batch(carGeo([cyl(now?0.8:1,h+(now?10.2:5),0,(h+(now?10.2:5))/2,0,now?0x8a9094:0x3a4a42), {g:oct(R,1.05,1), m:bwM(0,0,0,1), c:0x9a9ca0, fix:1}]), L, Object.assign({key:'stoppost', inkW:0.6, chunk:5000}, CAR_PAINT));
    const face=tex(now?'stop':'stopold',256,256,(g,w)=>{ const bg=now ? (TODAY()?'#b3262a':'#b8242a') : '#d9a520', fg=now ? '#f6f2e6' : '#141016', P=r=>{ g.beginPath(); for(let i=0;i<8;i++) g.lineTo(w/2+r*Math.cos((i+0.5)*Math.PI/4), w/2+r*Math.sin((i+0.5)*Math.PI/4)); g.closePath(); }; g.fillStyle=bg; g.fillRect(0,0,w,w); P(w*0.468); g.lineWidth=w*0.022; g.strokeStyle=fg; g.stroke(); g.fillStyle=fg; g.textAlign='center'; g.textBaseline='middle'; let f=112; const font=()=>g.font=(now ? '700 '+f+'px "Arial Narrow", Helvetica, Arial, sans-serif' : '700 '+f+'px "Gill Sans", "Trebuchet MS", Arial, sans-serif'); font(); while(g.measureText('STOP').width>w*0.76){ f--; font(); } g.fillText('STOP',w/2,w/2+4); }, {clamp:true});
    batch(oct(R,1.3), L, {key:'stopface', map:face, ink:false, cel:false, chunk:5000}); }

  // ---- the driving. A car goes at its own pace, stops for the light and for the car in front, and starts again; at the end of its
  // run it turns round. (Before, each car's place was read off the clock, and they went through each other and never stopped.)
  // c: av the line it keeps to, off its lane, x0 and L its run, sp its pace, dir, ph where it began; vert: it goes up a side street.
  function driveStart(c, half){ c.q=(((c.dir>0?c.ph:c.ph+1)%2)+2)%2; c.v=c.sp; c.len=half; c.pull=0; }
  function drive(sets, dt, t){ dt=Math.min(dt,.1); const all=sets.flat(), F=W.fire && W.fire.on ? W.fire : null;
    for(const c of all){ const u=c.q, s=u<1?u:2-u; c.hd=u<1?1:-1; c.at=c.x0+s*c.L; }
    for(const c of all){ let want=c.sp; const D=c.hd;
      // the next crossing: the front of the car stops short of it
      const lines=c.vert ? [MAP.ATLANTIC,MAP.ARCTIC] : null, reach=(c.vert ? AVN_STOP.str : AVN_STOP.ave)+c.len;   // (short of the painted lines, where people cross: d10_avenues)
      const stopFor=(cross,red)=>{ const d=(cross-c.at)*D-reach; if(d>-9 && d<150 && red) want=Math.min(want, d<3 ? 0 : Math.max(5,d*.9)); };
      // (no light: the side street has the sign. They stop, look, and go when nothing is coming; whoever is in the avenue waits for a car that is over it already)
      const sign=av=>{ const d=(av-c.at)*D-reach; if(d<=-9 || d>=150){ if(c.go===av) c.go=null; return; } if(c.go===av){ c.hs=c.v<1 && d>-6 ? (c.hs||0)+dt : 0; if(c.hs>0.6) c.go=null; return; } c.look=d<4 && c.v<1 ? (c.look||0)+dt : 0;
        if(c.look>0.9 && !all.some(o=>{ if(o.vert || o.av!==av) return false; const u=(c.av-o.at)*o.hd, w=54+o.len, far=o.v>1 ? o.sp*6.5+o.len : 0; return u>-w ? u<Math.max(w,far) : 2*(o.hd>0 ? o.x0+o.L-o.at : o.at-o.x0)-u<far; })) c.go=av; else stopFor(av,true); };
      if(c.vert) for(const av of lines){ if(SIG.at(av,c.av)) stopFor(av, SIG.str(av,t,c.av)!==0 || all.some(o=>!o.vert && o.av===av && Math.abs(o.at-c.av)<50+o.len)); else sign(av); }   // (the last ones over are let go first)
      else { const k=D>0 ? Math.ceil((c.at+reach-9)/MAP.STREET) : Math.floor((c.at-reach+9)/MAP.STREET), X=k*MAP.STREET; if(X>MAP.X0+900 && X<MAP.INLET_X-200) stopFor(X, SIG.at(c.av,X) && SIG.ave(c.av,t,X)!==0 || all.some(o=>o.vert && o.av===X && Math.abs(o.at-c.av)<MAP.AVE_W/2+6+o.len)); }
      // whoever is in front, in the same lane, going the same way
      for(const o of all){ if(o===c || o.av!==c.av || !!o.vert!==!!c.vert || o.hd!==D || Math.abs(o.off-c.off)>20) continue; const d=(o.at-c.at)*D; if(d<0 || d>c.len+o.len+120 || (d===0 && o.i>c.i)) continue; const gap=d-c.len-o.len-12; want=Math.min(want, gap<1 ? 0 : o.v+gap*.8); }
      want=carMind(c, D, want, t);   // (people in the road, a trolley standing, their own stop: g_street.js)
      // a fire engine: over to the kerb, and stand until it is by (TRN-019)
      let pull=0; if(F && c.av===MAP.PACIFIC && !c.vert){ const d=(c.at-F.x)*F.dir; if(d>-200 && d<1200){ pull=1; if(c.pull>.8) want=0; else want=Math.min(want,28); } }
      c.pull+=clamp(pull-c.pull,-dt*.6,dt*.9);
      c.v+=clamp(want-c.v,-120*dt,30*dt); if(c.v<.4 && want===0) c.v=0; }
    for(const c of all){ c.q=(c.q+c.v*dt/c.L)%2; const u=c.q, s=u<1?u:2-u, D=u<1?1:-1, along=c.x0+s*c.L, lat=laneZ(0, lerp(c.off,Math.max(c.off,49),c.pull), u, D); c.hd=D;
      if(c.vert){ c.px=c.av-lat; c.pz=along; c.ry=D>0?0:Math.PI; } else { c.px=along; c.pz=c.av+lat; c.ry=D>0?Math.PI/2:-Math.PI/2; } } }
  // cars on the side streets, up from Pacific Avenue to the bay and back; not on the streets the two towers stand in
  function sideCars(n, colours, sp0, sp1, off){ const h=v=>Math.abs(Math.sin(v*78.233+1.7)*43758.5453)%1, S=SIG_STREETS().filter(x=>x!==TOWER.pac && x!==TOWER.atl && x>-8000), out=[];
    for(let i=0;i<n;i++) out.push({av:S[Math.floor((i+.5)*S.length/n)], off, vert:1, z:0, x0:-2540, L:1720, sp:sp0+(sp1-sp0)*h(i), ph:h(i+40)*2, dir:1, c:colours[Math.floor(h(i+90)*colours.length)]}); return out; }

  // ---- the two signal towers of 1927 and 1929, an officer in each: Pacific Avenue's in the roadway at Tennessee Avenue,
  // Atlantic Avenue's at South Carolina Avenue. (Atlantic's stood in the middle of the street; there the game's trolleys leave no room, so it is
  // at the mouth of the side street.) On the roof the lamp that flashes when the engines are out.
  const TOWER={pac:1260, atl:1680};   // (Tennessee Avenue and South Carolina Avenue, by the game's map: g6_mapdata)
  function buildTowers(){ W.fire=null; if(NOW()) return;
    const A=MAP, Y=A.TOWN_Y, GR=0x2f5a48, spots=[[TOWER.pac,A.PACIFIC],[TOWER.atl,A.ATLANTIC-A.AVE_W/2-13]], lampM=[];
    for(const [x,z] of spots){ const L=[], b=(w,h,d,dx,y,dz,c)=>L.push({g:new T.BoxGeometry(w,h,d), m:bwM(x+dx,Y+y,z+dz,1), c});
      L.push({g:new T.CylinderGeometry(3.2,4,74,8), m:bwM(x,Y+37,z,1), c:GR}, {g:new T.CylinderGeometry(6,8,4,10), m:bwM(x,Y+2,z,1), c:0xc8c4bc});
      for(let i=0;i<9;i++) b(.8,.8,6,-4.4,10+i*7.4,0,0x8a8a84); for(const s of [-1,1]) b(.8,66,.8,-4.4,38,s*3,0x8a8a84);   // (the ladder up the post)
      b(30,3,30,0,75,0,GR); b(28,19,28,0,86,0,GR); b(29,1.6,29,0,96,0,0xf0dcc0);
      for(const sx of [-1,1]) for(const sz of [-1,1]) b(2.4,25,2.4,sx*12.8,108,sz*12.8,0xf0dcc0);
      b(35,2.6,35,0,121.5,0,GR); L.push({g:new T.ConeGeometry(24,13,4).rotateY(Math.PI/4), m:bwM(x,Y+129,z,1), c:0x8a3a30});
      hfHang(x-15,x+15,z-15,z+15,Y+124,Y+73,1); hfBox(x-3,x+3,z-3,z+3,Y+74,4);   // (the box is up on its post: a bird goes under it)
      const m=solid(bwMerge(L), 0xffffff, {key:'sigtower', inkW:0.9}); m.material.vertexColors=true; add(m);
      // the officer: summer blues, a cap; he turns to look up and down the avenue
      const O=[], o=(g,dx,y,dz,c)=>O.push({g, m:bwM(dx,y,dz,1), c}); o(new T.CylinderGeometry(4.6,5.2,19,10),0,9.5,0,0x24305a); o(new T.SphereGeometry(3.4,12,9),0,23,0,0xe0b090); o(new T.CylinderGeometry(4.2,3.6,2.8,12),0,26.4,0,0x1c2448); o(new T.BoxGeometry(4.6,.6,3),0,25.2,3.4,0x101018);
      for(const s of [-1,1]) o(new T.CylinderGeometry(1.4,1.3,13,7).rotateX(-.5),s*5.4,12.5,1.6,0x24305a); o(new T.BoxGeometry(1.4,1.4,.6),1.8,15.5,4.9,0xe8c860);
      const off=solid(bwMerge(O), 0xffffff, {key:'sigtower', inkW:0.7}); off.material.vertexColors=true; off.position.set(x,Y+80,z); add(off);
      const lm=new T.MeshBasicMaterial({color:0x4a1410, fog:false}), l=new T.Mesh(new T.SphereGeometry(4.2,12,9), lm); l.position.set(x,Y+139,z); add(l); lampM.push(lm); W.anim.push(()=>{ off.rotation.y=Math.PI/2*Math.sin(W.t*.21+x)*1.2+Math.PI/2; }); }
    fireEngine(lampM); }

  // the engine: a long red motor pumper, brass and ladders, two men on the step behind. Now and then it comes the length of Pacific
  // Avenue with its bell and its siren going; the towers flash, and everything on wheels stands at the kerb.
  function fireEngine(lamps){ const A=MAP, Y=A.TOWN_Y, RD=0xb81e1a, BR=0xd8a840, P=[cBox(20,5,112,0,11,0,0x1a1618,1), cBox(20,16,28,0,24,42,RD,1), cBox(21,18,2.4,0,24,57,BR,1), cBox(26,12,18,0,24,20,RD,1), cBox(25,9,4,0,35,14,0x2a1c18,1), cBox(27,15,54,0,27,-28,RD,1),
      cBox(24,2,48,0,35.5,-28,0x3a2a26,1), cBox(30,1.6,64,0,12.5,-16,0x2a2428,1), cBox(26,3,3,0,12,60,0x2a2428,1), {g:new T.CylinderGeometry(7,7,13,14), m:bwM(0,32,-4,1,1,1,0,0,Math.PI/2), c:BR, fix:1},
      {g:new T.SphereGeometry(4,10,7), m:bwM(0,39,34,1), c:BR, fix:1}, {g:new T.SphereGeometry(3.6,9,7), m:bwM(-9,31,58,1), c:0xfff0c0, fix:1}, {g:new T.SphereGeometry(3.6,9,7), m:bwM(9,31,58,1), c:0xfff0c0, fix:1},
      ...[-1,1].flatMap(s=>[cBox(1.4,1.4,70,s*15,38,-20,0xc89858,1), cBox(1.4,1.4,70,s*15,33,-20,0xc89858,1), ...Array.from({length:8},(_,i)=>cBox(1,5,1,s*15,35.5,-50+i*9,0xc89858,1))]),
      ...cWheel(-14,40,10,RD), ...cWheel(14,40,10,RD), ...cWheel(-14,-34,10,RD), ...cWheel(14,-34,10,RD)];
    const man=(x,y,z,c)=>[{g:new T.CylinderGeometry(4,4.8,20,8), m:bwM(x,y+10,z,1), c:0x1c2030, fix:1}, {g:new T.SphereGeometry(3.3,9,7), m:bwM(x,y+23,z,1), c:0xe0b090, fix:1}, {g:new T.SphereGeometry(3.9,9,5,0,6.3,0,1.6), m:bwM(x,y+24,z,1), c, fix:1}, {g:new T.CylinderGeometry(5.4,5.4,.8,10), m:bwM(x,y+24,z-1,1), c, fix:1}];
    P.push(...man(-6,24,12,0x141016), ...man(6,24,12,0xe8e0d0), ...man(-7,13,-60,0x141016), ...man(7,13,-60,0x141016));
    const g=new T.Group(), m=solid(carGeo(P), 0xffffff, Object.assign({key:'engine', inkW:1}, CAR_PAINT)); m.material.vertexColors=true; g.add(m); g.visible=false; add(g);
    const F=W.fire={on:false, g, x:0, z:0, dir:1, sp:150, next:55, runs:0, at:[0,Y+30,0]}, dull=new T.Color(0x4a1410), hot=new T.Color(0xff3018).multiplyScalar(3);
    W.anim.push(dt=>{ dt=Math.min(dt,.1);
      if(!F.on){ F.next-=dt; if(F.next<0){ const r=me() ? me().r : {x:0}; F.on=true; F.runs++; F.dir=F.runs%2 ? 1 : -1; F.x=clamp(r.x-F.dir*2600, A.X0+1000, A.INLET_X-500); F.end=clamp(r.x+F.dir*3400, A.X0+900, A.INLET_X-400); if((F.end-F.x)*F.dir<1500) F.x=clamp(F.end-F.dir*4000, A.X0+900, A.INLET_X-400); g.visible=true; for(const l of lamps) l.color.copy(dull); } }
      else { F.x+=F.dir*F.sp*dt; F.z=A.PACIFIC+F.dir*20; g.position.set(F.x,Y+Math.abs(Math.sin(W.t*13))*.8,F.z); g.rotation.y=F.dir*Math.PI/2; F.at[0]=F.x; F.at[2]=F.z;
        const lit=(W.t*2.2)%1<.5; for(const l of lamps) l.color.copy(lit?hot:dull);
        if((F.end-F.x)*F.dir<0){ F.on=false; g.visible=false; F.next=190+110*(Math.abs(Math.sin(F.runs*12.9898)*43758.5453)%1); for(const l of lamps) l.color.copy(dull); } } }); }

  // ---- the granite church on Pacific Avenue at Tennessee Avenue: two towers, three round doors, a red tile roof; built in 1905 and standing still
  // (ARC-030). The real one is 76 feet by 150 with towers of 120; the game's blocks are narrower than the real ones, and it is made to them.
  const CHURCH=[906,1194,-1046,-745];
  function graniteChurch(){ yardClear(CHURCH);
    const Y=MAP.TOWN_Y, x=1050, zf=-776, S=0xd8d2c4, S2=0xc8c0b0, TL=0xa8432e, DK=0x241c28, L=[], box=(x0,x1,y0,y1,z0,z1,c,w)=>P_.box(L,x0,x1,Y+y0,Y+y1,z0,z1,c,w);
    const arch=(ax,y,w,h,z,c)=>{ L.push({g:new T.BoxGeometry(w,h-w/2,1.6), m:bwM(ax,Y+y+(h-w/2)/2,z,1), c, w:0}, {g:new T.CylinderGeometry(w/2,w/2,1.6,18), m:bwM(ax,Y+y+h-w/2,z,1,1,1,Math.PI/2,0,0), c, w:0}); };
    const side=(X,s,y,w,h,zc,c)=>{ L.push({g:new T.BoxGeometry(1.6,h-w/2,w), m:bwM(X+s*.8,Y+y+(h-w/2)/2,zc,1), c, w:0}, {g:new T.CylinderGeometry(w/2,w/2,1.6,18), m:bwM(X+s*.8,Y+y+h-w/2,zc,1,1,1,0,0,Math.PI/2), c, w:0}); };
    box(910,1190,0,3,-1042,-748,0xb8b4aa,0);                                                    // the ground it stands on
    box(x-70,x+70,0,170,-1030,zf-10,S,0); P_.gable(L,x,Y+170,(zf-1040)/2+4,152,252,96,TL,0);        // the nave under its tiles
    box(x-108,x+108,0,150,-990,-912,S,0); L.push({g:bwGeo('gable'), m:bwM(x,Y+150,-951,88,72,226,0,Math.PI/2,0), c:TL});   // the crossing's two arms
    box(x-62,x+62,0,212,zf-12,zf,S,0); P_.gable(L,x,Y+212,zf-6,130,14,84,S2,0);                   // the front, and its gable
    for(let i=0;i<3;i++) box(x-66+i*4,x+66-i*4,3+i*3,6+i*3,zf,zf+24-i*7,0xc8c4bc,0);               // the steps
    for(const s of [-1,0,1]){ arch(x+s*40,12,31,72,zf+.5,S2); arch(x+s*40,12,24,66,zf+1.4,0x5a2a20); }   // three doors, each in its arch
    L.push({g:new T.CylinderGeometry(33,33,2,28), m:bwM(x,Y+142,zf+.4,1,1,1,Math.PI/2,0,0), c:S2, w:0}, {g:new T.CylinderGeometry(27,27,2,28), m:bwM(x,Y+142,zf+1.2,1,1,1,Math.PI/2,0,0), c:0x2c3a6b, w:0});
    for(let i=0;i<8;i++){ const a=i*Math.PI/4; L.push({g:new T.CylinderGeometry(6.4,6.4,2,12), m:bwM(x+Math.cos(a)*18,Y+142+Math.sin(a)*18,zf+2,1,1,1,Math.PI/2,0,0), c:[0xb83a30,0xd8a838,0x3a7a6a,0x6a4a9a][i%4], w:0}); }
    L.push({g:new T.CylinderGeometry(7,7,2,14), m:bwM(x,Y+142,zf+2,1,1,1,Math.PI/2,0,0), c:0xe8c860, w:0});
    for(const s of [-1,1]){ const tx=x+s*93, z0=zf-58, z1=zf+4;                                      // the towers
      box(tx-31,tx+31,0,396,z0,z1,S,0); for(const y of [92,196,296,392]) box(tx-33.5,tx+33.5,y,y+6,z0-2.5,z1+2.5,S2,0);
      for(const [y,w,h] of [[24,15,54],[112,15,66],[214,17,66]]) arch(tx,y,w,h,z1+.6,DK);
      for(const d of [-1,1]){ arch(tx+d*13,310,17,68,z1+.6,DK); arch(tx+d*13,310,17,68,z0-.6,DK); side(tx+d*31,d,310,17,68,(z0+z1)/2-13,DK); side(tx+d*31,d,310,17,68,(z0+z1)/2+13,DK); }   // the belfry, open on four sides
      P_.pyr(L,tx,Y+398,(z0+z1)/2,74,74,72,TL,0); L.push({g:new T.BoxGeometry(2.4,26,2.4), m:bwM(tx,Y+482,(z0+z1)/2,1), c:BW.GOLD, w:0}, {g:new T.BoxGeometry(13,2.4,2.4), m:bwM(tx,Y+487,(z0+z1)/2,1), c:BW.GOLD, w:0});
      for(let i=0;i<5;i++) side(x+s*70,s,60,20,84,-1016+i*(i<1?0:44)+(i>1?44:0),i%2?0x3a4a7a:0x6a3a4a);
      W.steeples.push([tx,Y+470,(z0+z1)/2]); }
    winMesh(L,{name:'acw-granite'}); }
  // a yard is cleared of the row laid out over it: the ground goes back to bare, to be built on again
  function yardClear(YD){ if(!HF.h) return; const i0=Math.max(0,Math.floor((YD[0]-HF.X0)/HF.C)), i1=Math.min(HF.nx-1,Math.floor((YD[1]-HF.X0)/HF.C)), j0=Math.max(0,Math.floor((YD[2]-HF.Z0)/HF.C)), j1=Math.min(HF.nz-1,Math.floor((YD[3]-1-HF.Z0)/HF.C));
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++) hfClear(j*HF.nx+i); }

  // ---- the bell buoy off the inlet: a red can with a cage on it, a bell in the cage, a lamp on top; the swell rings it (g_noise.js)
  function buildBuoy(){ const L=[], IRN=0x8a2a24, c=(r0,r1,h,y,col)=>L.push({g:new T.CylinderGeometry(r0,r1,h,14), m:bwM(0,y,0,1), c:col});
    c(26,26,16,4,IRN); c(20,26,5,14.5,0x6a201c); for(let i=0;i<4;i++){ const a=i*Math.PI/2+.78; L.push({g:new T.CylinderGeometry(1.4,1.4,62,6), m:bwM(Math.cos(a)*10,46,Math.sin(a)*10,1,1,1,-Math.sin(a)*.2,0,Math.cos(a)*.2), c:IRN}); }
    c(7,13,16,42,0xc89a40); c(12,12,2,76,IRN); c(4,4,9,81,0xfff0c0); c(5.5,5.5,2,86.5,IRN);
    const g=new T.Group(), m=solid(bwMerge(L), 0xffffff, {key:'buoy', inkW:1}); m.material.vertexColors=true; g.add(m); const X=7050, Z=2050; g.position.set(X,0,Z); add(g); W.buoyAt=[X,50,Z];
    const lm=new T.MeshBasicMaterial({color:0xffffff, fog:false}), l=new T.Mesh(new T.SphereGeometry(5,10,8), lm); l.position.y=81; g.add(l);
    W.anim.push(()=>{ const t=W.t, w=.6+WX.wind; g.position.y=2.6*w*Math.sin(t*.9)+1.2*Math.sin(t*1.7); g.rotation.set(.1*w*Math.sin(t*.8+1),0,.12*w*Math.sin(t*.63)); const on=W.night>.3 && t%4<.7; lm.color.setRGB(on?5:.6,on?1.1:.5,on?.8:.4); }); }
