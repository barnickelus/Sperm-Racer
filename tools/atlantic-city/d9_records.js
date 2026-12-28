  // ---------- FROM THE RECORDS, FOURTH ROUND: the net haul on the Ocean Pier, the nickel drinks of the boards, a number over every shop
  // door, a licence plate on every car (research FUN-013, FUN-026, STR-005, TRN-023, TRN-024; what is theirs and what is ours: HISTORY.md)
  // Nothing here draws from the shuffle: what varies goes by a number from the thing itself, and the people it brings have their own draw.

  // ---- LICENCE PLATES. New Jersey's: 1927 white on green, 1929 and 1932 white on black; 1987 the buff on blue; today black on yellow running into white.
  // The figures are strokes, seven to a cell, laid on the plate: at a few feet they are read, further off the plate is a chip of colour.
  const PLT_SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcdfg',A:'abcefg',C:'adef',E:'adefg',F:'aefg',H:'bcefg',J:'bcd',L:'def',P:'abefg',U:'bcdef','-':'g'};
  const pltLook=()=>Y87() ? {bg:0x24488c,ed:0x24488c,fg:0xecd9a4,w:7.7,h:3.8} : NOW() ? {bg:0xf2dc8a,ed:0xd8d4c4,fg:0x17171b,w:7.7,h:3.8} : W.era==='1927' ? {bg:0x1f5a38,ed:0x17442a,fg:0xf4f0e4,w:8.8,h:3.6} : {bg:0x15141a,ed:0x2a2830,fg:0xf4f0e4,w:8.8,h:3.6};
  // (dir 1 for the front of the car, -1 for the back. A letter that is not in PLT_SEG leaves a gap; and read a new one aloud before it is used)
  function plateBits(x, y, z, dir, serial){ const K=pltLook(), out=[], ry=dir>0 ? 0 : Math.PI, n=serial.length, cw=Math.min(1.3,(K.w-0.9)/n), ch=1.75, a=cw*0.62, t=0.26, y0=y-0.32;
    out.push(cBox(K.w,K.h,0.35,x,y,z,K.bg,1)); const q=(w,h,dx,dy)=>out.push({g:new T.PlaneGeometry(w,h), m:bwM(x+dir*dx,dy,z+dir*0.3,1,1,1,0,ry,0), c:K.fg, fix:1});
    q(K.w*0.42,0.42,0,y+K.h/2-0.55);   // (the state and the year along the top: too small to read, so a line of it)
    for(let i=0;i<n;i++){ const cx=(i-(n-1)/2)*cw; for(const s of PLT_SEG[serial[i]]||''){ const v='bcef'.includes(s), dx=serial[i]==='1' ? 0 : v ? (s==='b'||s==='c' ? a/2 : -a/2) : 0, dy=v ? (s==='b'||s==='f' ? ch/4 : -ch/4) : s==='a' ? ch/2 : s==='d' ? -ch/2 : 0; q(v ? t : a+t, v ? ch/2+t*0.4 : t, cx+dx, y0+dy); } }
    return out; }

  // ---- THE NET HAUL. Twice a day, the record says, the fishermen on the great pier let a net down into the sea and hauled it up in front of the crowd.
  // Ours comes round oftener, for whoever is passing. A derrick by the rail swings out over the water, the hoop goes down, it is left to
  // lie, the winch brings it up heavy, it swings in over a tray on the deck, and the end of the bag is let go. A bird may help himself.
  const NET={T:98, post:[4010,1700], R:90, tip:150, out:0, tray:[3952,1632], hoop:27};
  function buildNetHaul(){ W.net=null; if(NOW()) return; const p=PIER('wheel'), Y=MAP.DECK_Y, [px,pz]=NET.post, [tx,tz]=NET.tray, WD=BW.WOOD, IR=0x2f3338, L=[], N=W.net={ph:'idle', t:0, fed:-1, k:0, y:0};
    const add1=(g,x,y,z,c,o)=>L.push({g, m:bwM(x,y,z,1,1,1,(o||[0])[0],(o||[0,0])[1]||0,(o||[0,0,0])[2]||0), c}), box=(w,h,d,x,y,z,c,o)=>add1(new T.BoxGeometry(w,h,d),x,y,z,c,o);
    // the post and its two stays; the winch behind it, with its crank; the tray: four boards on legs, and a floor of slats; two fish barrels
    add1(new T.CylinderGeometry(2.6,3.6,154,10),px,Y+77,pz,WD); add1(new T.CylinderGeometry(4.6,5.2,6,12),px,Y+3,pz,IR); add1(new T.CylinderGeometry(3.1,3.1,3,10),px,Y+152,pz,IR);
    box(16,3,14,px-3,Y+3,pz+26,WD); for(const s of [-1,1]) box(2.4,15,3,px-3+s*7,Y+10,pz+26,WD); add1(new T.CylinderGeometry(4.4,4.4,11,12),px-3,Y+14,pz+26,0xb89a68,[0,0,Math.PI/2]);
    for(const s of [-1,1]){ box(46,7,1.6,tx,Y+11,tz+s*17,WD); box(1.6,7,34,tx+s*23,Y+11,tz,WD); for(const u of [-1,1]) box(2.2,9,2.2,tx+s*21,Y+4.5,tz+u*15,WD); } box(45,1,33,tx,Y+8.6,tz,0x8a7a62);
    for(const [bx,bz] of [[tx-36,tz-10],[tx-38,tz+9]]){ add1(new T.CylinderGeometry(7,6,17,12),bx,Y+8.5,bz,0x8a5f3a); for(const h of [3.5,13]) add1(new T.CylinderGeometry(7.15,7.15,1.2,12),bx,Y+h,bz,IR); add1(new T.CylinderGeometry(6.2,6.2,0.6,12),bx,Y+16.9,bz,0xc8d2d8); }
    const m=solid(bwMerge(L),0xffffff,{key:'nethaul',inkW:0.8}); m.material.vertexColors=true; m.name='acw-nethaul'; add(m); hfBox(px-4,px+4,pz-4,pz+4,Y+154,4); hfBox(tx-22,tx+22,tz-16,tz+16,Y+14,1); hfBox(tx-44,tx-30,tz-18,tz+17,Y+17,1);
    batch(bwGeo('boxc'), [bwStick([px,Y+148,pz],[px-34,Y,pz+58],0.7,IR), bwStick([px,Y+148,pz],[px-4,Y,pz+58],0.7,IR)], {key:'pole'});
    SIGN_ROWS.push({x:tx-3, y:Y+58, z:tz+27, w:62, h:15, ry:Math.PI, slot:signSlot('THE NET COMES UP',{bg:'#2c3a6b',fg:'#f3e3c0'}), bulbs:0}); batch(bwGeo('box'), [-1,1].map(s=>({x:tx-3+s*28,y:Y,z:tz+28.4,s:1.8,sy:66,sz:1.8,c:WD})), {key:'pole'});
    // what moves: the arm on the post, its rope, the block, the hoop with its bridle and the bag, and the fish
    const A=N.arm=new T.Group(); A.position.set(px,Y+16,pz); A.name='acw-netarm'; const dy=NET.tip-16, al=Math.atan2(NET.R,dy), len=Math.hypot(NET.R,dy), am=solid(bwMerge([{g:new T.CylinderGeometry(1.5,2.3,len,8), m:bwM(NET.R/2,dy/2,0,1,1,1,0,0,-al), c:WD}, {g:new T.CylinderGeometry(2.6,2.6,2.2,10), m:bwM(NET.R,dy-2,0,1,1,1,Math.PI/2,0,0), c:IR}, {g:new T.CylinderGeometry(0.4,0.4,Math.hypot(NET.R,136-dy),5), m:bwM(NET.R/2,(dy+136)/2,0,1,1,1,0,0,Math.atan2(NET.R,136-dy)), c:IR}]),0xffffff,{key:'netarm',inkW:0.8}); am.material.vertexColors=true; am.name='net-arm'; A.add(am); add(A);
    const dark=mat({key:'netrope',color:0x3a3026,cel:false}); N.rope=new T.Mesh(new T.CylinderGeometry(0.45,0.45,1,5).translate(0,-0.5,0),dark); N.rope.position.set(NET.R,dy-3,0); A.add(N.rope);
    const H=N.bag=new T.Group(); A.add(H); const h=NET.hoop, br=[]; for(let i=0;i<4;i++){ const a=i*Math.PI/2+0.4, x=Math.cos(a)*h, z=Math.sin(a)*h, l=Math.hypot(h,30); const g=new T.CylinderGeometry(0.35,0.35,l,4), q=new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0), new T.Vector3(-x,30,-z).normalize()); g.applyMatrix4(new T.Matrix4().makeRotationFromQuaternion(q)); g.translate(x/2,-15,z/2); br.push({g, m:bwM(0,0,0,1), c:0x6a5a44}); }
    const hm=solid(bwMerge([{g:new T.TorusGeometry(h,1.1,6,30).rotateX(Math.PI/2), m:bwM(0,-30,0,1), c:WD}, ...br]),0xffffff,{key:'nethoop',inkW:0.6}); hm.material.vertexColors=true; hm.name='net-hoop'; H.add(hm);
    const prof=[]; for(let i=0;i<=9;i++){ const u=i/9; prof.push(new T.Vector2(h*(1-u*u*0.62)*(1-0.12*Math.sin(u*3.1))+0.2, -u)); }
    const nt=tex('netmesh',64,64,(g,w,hh)=>{ g.clearRect(0,0,w,hh); g.strokeStyle='rgba(74,58,40,.95)'; g.lineWidth=5; for(const s of [-1,1]) for(let k=-1;k<=2;k++){ g.beginPath(); g.moveTo(s>0 ? k*64 : w-k*64,0); g.lineTo(s>0 ? k*64+64 : w-k*64-64,hh); g.stroke(); } });
    const ng=new T.LatheGeometry(prof,22); { const U=ng.attributes.uv; for(let i=0;i<U.count;i++) U.setXY(i,U.getX(i)*22,U.getY(i)*8); } N.net=new T.Mesh(ng, mat({key:'netmesh',map:nt,transparent:true,side:T.DoubleSide,depthWrite:false,cel:false})); N.net.position.y=-30; H.add(N.net);
    // (one fish: a body like a leaf stood on edge, a tail; three sorts by their colour, and the flat ones by their shape)
    const fg=bwMerge([{g:new T.SphereGeometry(1,8,6), m:bwM(0,0,0,0.55,1.15,2.9), c:0xffffff}, {g:new T.ConeGeometry(1.25,2,4).rotateX(Math.PI/2), m:bwM(0,0,-3.3,0.3,1,1), c:0xd8dce0}]), n=N.n=W.quality<0.8 ? 22 : 40, C=[0xb8c8d2,0x7f98ac,0xc8b89a,0x8aa0a0,0xd2d8dc];
    N.f=[]; for(let i=0;i<n;i++){ const v=k=>Math.abs(Math.sin(i*k+0.7)*43758.5453)%1, flat=v(3.17)<0.18; N.f.push({a:v(1.31)*6.283, r:Math.sqrt(v(2.77)), h:v(5.13), p:v(7.9)*6.283, w:7+6*v(4.4), s:flat?1.5:0.8+0.7*v(6.1), flat, x:(v(8.3)-0.5)*38, z:(v(9.7)-0.5)*26}); }
    N.fish=batch(fg, N.f.map((f,i)=>({x:0,y:-60,z:0,s:0.01,c:f.flat?0x8a7452:C[i%5]})), {key:'netfish', noCull:true, noChunk:true, inkW:0.35}); N.d=new T.Object3D(); netPose(N, 0, true); W.anim.push(netTick); }
  // how the arm, the rope and the bag stand at a moment of the round. a: the arm (0 out over the water, else in over the deck); y: how far the hoop hangs below the arm's end
  function netAt(t){ const IN_A=Math.atan2(NET.post[1]-NET.tray[1],NET.tray[0]-NET.post[0]), s=(a,b)=>sm(a,b,t), up=26, down=166;
    const inn=t<8 ? 1-s(1,8) : s(68,76), y=t<18 ? up+(down-up)*s(8.5,17.5) : t<52 ? down+2*Math.sin(t*1.3) : down+(up-down)*s(52,67);
    return {a:IN_A*inn, y, full:t>30 && t<78 ? (t<77.4 ? 1 : 1-(t-77.4)/0.6) : 0, ph:t<1 ? 'idle' : t<8 ? 'out' : t<18 ? 'down' : t<52 ? 'soak' : t<67.5 ? 'up' : t<77 ? 'in' : t<94 ? 'catch' : 'idle'}; }
  function netPose(N, t, still){ const P=netAt(still ? 0 : t), dy=NET.tip-16, Y=MAP.DECK_Y; N.ph=still ? 'idle' : P.ph; N.arm.rotation.y=P.a; const top=dy-3-P.y; N.rope.scale.y=P.y; N.bag.position.set(NET.R,top,0);
    const wob=P.ph==='in'||P.ph==='out' ? 0.06*Math.sin(W.t*2.1) : 0.02*Math.sin(W.t*1.7); N.bag.rotation.set(wob,0,wob*0.7); const deep=26+17*P.full, thin=1-0.2*P.full; N.net.scale.set(thin,deep,thin); N.y=Y+16+top-30;
    // the fish: in the bag, on their way down, in the tray (turning over less and less), and one after another taken away into the barrels
    const d=N.d, ca=Math.cos(P.a), sa=Math.sin(P.a), hx=NET.post[0]+ca*NET.R, hz=NET.post[1]-sa*NET.R, up=N.y>-14, M=N.fish && N.fish.m; if(!M) return; let any=false;
    N.f.forEach((f,i)=>{ let x=0,y=-60,z=0,s=0.01,rx=0,ry=0,rz=0; if(!still && t>54 && t<94){ const q=t-77-0.9*f.h, flop=Math.sin(W.t*f.w+f.p);
        if(q<0){ const u=0.34+0.6*f.h, rr=NET.hoop*(1-u*u*0.62)*thin*0.72*f.r; x=hx+Math.cos(f.a)*rr; z=hz+Math.sin(f.a)*rr; y=N.y-deep*u; s=up ? f.s : 0.01; rx=flop*0.5+f.p; ry=f.a; }
        else { const lie=Y+9.6+f.s*0.5+(i%4)*0.7, y0=N.y-deep*0.8, fall=y0-55*q*q, k=clamp((y0-lie>0 ? Math.sqrt((y0-lie)/55) : 0),0.05,2), g=Math.min(1,q/k); x=lerp(hx+Math.cos(f.a)*5*f.r,NET.tray[0]+f.x,g); z=lerp(hz+Math.sin(f.a)*5*f.r,NET.tray[1]+f.z,g); y=Math.max(lie,fall);
          const live=Math.max(0,1-(q-k)/(7+6*f.h)); if(g>=1) y+=Math.max(0,Math.sin(W.t*f.w*0.8+f.p))*3.2*live; rz=g<1 ? f.p+q*5 : Math.PI/2+flop*0.5*live; ry=f.a+flop*0.35*live; s=t>84+9*f.h || i<N.k ? 0.01 : f.s; } any=true; }
      d.position.set(x,y,z); d.rotation.set(rx,ry,rz); d.scale.set(s,f.flat?s*1.25:s,f.flat?s*0.9:s); d.updateMatrix(); M.setMatrixAt(i,d.matrix); if(N.fish.h && N.fish.h!==M && N.fish.h.instanceMatrix!==M.instanceMatrix) N.fish.h.setMatrixAt(i,d.matrix); });
    if(any || N.was){ M.instanceMatrix.needsUpdate=true; if(N.fish.h) N.fish.h.instanceMatrix.needsUpdate=true; } N.was=any; }
  function netTick(dt){ const N=W.net; if(!N) return; const e=camera.matrixWorld.elements, far=Math.hypot(NET.post[0]-e[12],NET.post[1]-e[14])>3200; if(far) return;
    // (from morning till the lamps, in the season, and not in the rain; a haul that is begun is finished)
    const on=!OFFS() && W.hour>8.5 && W.hour<19 && WX.rain<0.4; if(!on && (N.t<=0 || N.t>94)){ if(N.ph!=='idle' || N.t){ N.t=0; netPose(N,0,true); } return; }
    const was=N.t; N.t+=dt; if(N.t>=NET.T){ N.t=0; N.k=0; N.fed=-1; } const t=N.t, x=NET.post[0]+NET.R, z=NET.post[1]; netPose(N,t);
    if(was<17 && t>=17 || was<57.5 && t>=57.5) burst(x,3,z,0xeaf6ff,26,60,0.8,6);
    if(t>57.5 && t<66 && Math.random()<dt*9) burst(x+(Math.random()-0.5)*30,Math.max(2,N.y-34),z+(Math.random()-0.5)*30,0xdcecf6,2,10,0.7,2.4);   // (the water running out of it)
    // a bird by the tray while it lies full: one each, the first time
    if(t>79 && t<90) for(const B of W.birds){ const r=B.r, bit=B.gull ? 1 : 2; if(N.fed>0 && (N.fed&bit) || Math.abs(r.x-NET.tray[0])>38 || Math.abs(r.z-NET.tray[1])>32 || r.y>MAP.DECK_Y+34) continue; N.fed=(N.fed>0 ? N.fed : 0)|bit; N.k=Math.min(N.n,N.k+1); netTake(B); } }
  function netTake(B){ const H=W.haul, r=B.r; burst(r.x,r.y+6,r.z,0xc8d8e8,7,26,0.5,3); if(B===me()){ if(H){ H.food++; H.fish=(H.fish|0)+1; haulSave(); hudHaul(true); } if(W.au) sfxMunch(); toast('A fish, straight from the net! Snacks '+(H ? H.food : '')); }
    const q=attention.around(r.x,r.z).find(v=>v.net===2 && mindFree(v) && mindFits(v,'shoo')); if(q) mindAct(q,'shoo',r.x,r.z); }
  // who works it, and who has come to look (their own draw; in the autumn nobody)
  function netCast(){ if(!W.net || OFFS()) return; const keep=rnd, Q=Math.min(1,W.quality), Y=MAP.DECK_Y, [tx,tz]=NET.tray, [px,pz]=NET.post; rnd=bwRnd(0x4E7+(+W.era)); let n=0;
    const one=(kind,x,z,k,o)=>{ const r=person(kind,x,z,Math.atan2(tx-x,tz-z),Y,0,0,0,o); r.where='pier'; r.say='net'; r.net=k; n++; return r; };
    try{ const oil={c1:0xc8a040,c3:0x3a4048}; one('man',px-16,pz+27,2,oil); one('man',tx+31,tz+4,2,{c1:0x5a6a72,c3:0x3a4048}); one('man',tx-37,tz+27,2,oil);
      const seat=[]; for(let i=0;i<Math.round(17*Q);i++){ const row=i%2, a=1.75+(i/16)*3.1, R=44+row*17+3*Math.sin(i*2.1), x=tx+Math.sin(a)*R*1.12, z=tz+Math.cos(a)*R; if(Math.abs(x-PIER('wheel').x)>112 || Math.abs(x-(tx-37))<16 && z<tz+20 && z>tz-34 || seat.some(q=>Math.hypot(q[0]-x,q[1]-z)<14)) continue; seat.push([x,z]); one(rnd()<0.24 ? 'kid' : rnd()<0.5 ? 'woman' : 'man',x,z,1); }
    } finally { rnd=keep; } W.stats.net=n; }

  // ---- A DRINK FOR A NICKEL. Out of the wall of machines a paper cup drops, and a spout fills it to a quarter inch of the brim. The flavours are the
  // record's (less one that was a brand), and so is the card on the champagne: "non-alcoholic". 1929 and 1932, by the years of the record and its book.
  const NICKEL=[['LOGANBERRY','#a8284a'],['CHOCOLATE','#5a3222'],['CHERRY','#c8202c'],['LEMON & LIME','#8aa83a'],['FRUIT PUNCH','#e0703a'],['CHAMPAGNE','#d8b868'],['ROOT BEER','#4a2a1a'],['GINGER ALE','#c89a3a'],['GRAPE','#5a3a7a']];
  function buildNickel(){ W.nickel=[]; if(NOW() || W.era==='1927' || OFFS()) return; const Y=MAP.DECK_Y, L=W.lots||[], doors=L.map(l=>plDoor(l)), V=[], U=[], I=[], cab=[], put=[];
    for(let k=0;k<L.length-1;k++){ const x=L[k].x1; if(Math.abs(L[k+1].x0-x)>8 || W.nickel.length && x-W.nickel[W.nickel.length-1]<1150 || doors.some(d=>Math.abs(d-x)<52) || (W.doorAt||[]).some(d=>Math.abs(d-x)<90) || onPier(x,MAP.BW_Z1+5)) continue; W.nickel.push(x); }
    const at=tex('nickel',768,1152,(g,w,h)=>{ NICKEL.forEach(([t,c],i)=>{ g.save(); g.translate((i%3)*256,Math.floor(i/3)*384); nickelFace(g,t,c); g.restore(); }); });
    W.nickel.forEach((x,j)=>{ for(let m=0;m<3;m++){ const cx=x+(m-1)*18, i=(j*3+m)%9, u=(i%3)/3, v=1-Math.floor(i/3)/3, n=V.length/3, y0=Y+2, y1=Y+49, z=0.62; V.push(cx-8.4,y0,z,cx+8.4,y0,z,cx+8.4,y1,z,cx-8.4,y1,z); U.push(u+0.002,v-0.3323,u+0.3313,v-0.3323,u+0.3313,v-0.001,u+0.002,v-0.001); I.push(n,n+1,n+2,n,n+2,n+3); cab.push({x:cx,y:Y,z:-6.6,s:1,c:0xffffff}); } hfBox(x-27,x+27,-14,1,Y+50,1); });
    if(!cab.length) return; const b=(w,h,d,y,z,c)=>({g:new T.BoxGeometry(w,h,d), m:bwM(0,y,z,1), c});
    batch(bwMerge([b(17.4,49,14,25,0,0xf0ead8), b(17.8,2.2,14.6,1.1,0,0x3a3440), b(17.8,1.4,14.6,49.8,0,0xb8bcc0), b(9,1,3.4,8.4,8,0xb8bcc0)]), cab, {key:'nickelbox', inkW:0.7});
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(V,3)); g.setAttribute('normal',new T.Float32BufferAttribute(V.map((_,i)=>i%3===2?1:0),3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); const m=new T.Mesh(g, mat({key:'nickelface',map:at})); m.name='acw-nickel'; add(m); W.stats.nickel=cab.length; }
  // the front of one: the flavour on a band of its colour, the nickel's slot, the bay where the cup stands under the spout
  function nickelFace(g, t, c){ const F=(s,h,y,col,max)=>{ const f=signFace(s,{}); let k=h*(f.k||1); g.font=f.f.replace('{s}',Math.floor(k)); const w=g.measureText(s).width; if(w>max) g.font=f.f.replace('{s}',Math.floor(k*max/w)); g.fillStyle=col; g.textAlign='center'; g.textBaseline='middle'; g.fillText(s,128,y); };
    g.fillStyle='#f0ead8'; g.fillRect(0,0,256,384); g.strokeStyle='#1d1722'; g.lineWidth=5; g.strokeRect(9,9,238,366); g.fillStyle=c; g.fillRect(14,22,228,74); g.lineWidth=3; g.strokeRect(14,22,228,74); F(t,44,t==='CHAMPAGNE'?50:60,'#fbf4e4',212); if(t==='CHAMPAGNE') F('NON-ALCOHOLIC',17,82,'#3a2414',200);
    F('ICE COLD',26,118,'#1d1722',150); g.fillStyle='#b8bcc0'; g.beginPath(); g.arc(196,158,24,0,6.3); g.fill(); g.stroke(); g.fillStyle='#1d1722'; g.fillRect(193,145,6,26); g.save(); g.translate(-46,0); F('5¢',56,160,'#b8282c',120); g.restore();
    g.fillStyle='#241c28'; g.beginPath(); g.moveTo(48,330); g.lineTo(48,240); g.quadraticCurveTo(48,204,84,204); g.lineTo(172,204); g.quadraticCurveTo(208,204,208,240); g.lineTo(208,330); g.closePath(); g.fill(); g.strokeStyle='#b8862c'; g.lineWidth=6; g.stroke();
    g.fillStyle='#b8bcc0'; g.fillRect(118,206,20,34); g.fillRect(112,236,32,8); g.fillStyle='#f6f2e6'; g.beginPath(); g.moveTo(104,272); g.lineTo(152,272); g.lineTo(146,326); g.lineTo(110,326); g.closePath(); g.fill(); g.strokeStyle='#1d1722'; g.lineWidth=3; g.stroke(); g.fillStyle=c; g.fillRect(107,292,42,9);
    F('ONE NICKEL IN THE SLOT',15,354,'#1d1722',206); }

  // ---- A NUMBER OVER THE DOOR. By an ordinance of 1904 the boards are numbered from Maine Avenue: a new hundred at every street going down the beach, a
  // number to each fifteen feet, the land side odd. (Which street has which hundred is counted from that: Virginia Avenue is the thousand.)
  const NUM_AT={'New Hampshire':2,Vermont:3,'Rhode Island':4,Massachusetts:5,Connecticut:6,'New Jersey':7,Delaware:8,Maryland:9,Virginia:10,Pennsylvania:11,'North Carolina':12,'South Carolina':13,Tennessee:14,'New York':15,Kentucky:16,Illinois:17,Indiana:18,Ohio:19,Michigan:20,Arkansas:21,Missouri:22,Mississippi:23,Florida:25,Texas:26,California:27,Iowa:28,Brighton:29};
  function doorNumber(x){ const S=ACMAP.ank.map(a=>[a[0],NUM_AT[a[9].replace(/ Avenue$/,'')]]).filter(q=>q[1]); let e=null, w=null; for(const s of S){ if(s[0]>=x-0.5) e=s; else { w=s; break; } } if(!e || !w) return 0;
    const k=(e[0]-x)/(e[0]-w[0])*(w[1]-e[1]), h=Math.floor(k); return (e[1]+h)*100+1+2*Math.min(14,Math.floor((k-h)*12)); }
  function buildNumbers(){ const D=(W.doors||[]).map(d=>[d,doorNumber(d.x)]).filter(q=>q[1]), CW=96, CH=32, nx=5; if(!D.length) return; const ny=Math.ceil(D.length/nx), old=!NOW(), Y=MAP.DECK_Y, V=[], U=[], I=[], N=[], used=new Set();
    const bg=old ? '#23407a' : Y87() ? '#1a1a1e' : '#e8e6e0', fg=old ? '#f6f0e0' : Y87() ? '#e0b850' : '#2a2a2e';
    const at=tex('doornum',CW*nx,CH*ny,(g,w,h)=>{ g.fillStyle=bg; g.fillRect(0,0,w,h); g.textAlign='center'; g.textBaseline='middle'; D.forEach((q,i)=>{ let n=q[1]; while(used.has(n)) n+=2; used.add(n); const x=(i%nx)*CW, y=Math.floor(i/nx)*CH, f=signFace('0',{}), s=String(n); if(old){ g.strokeStyle=fg; g.lineWidth=1.6; g.strokeRect(x+3.5,y+3.5,CW-7,CH-7); }
        g.font=(old ? '700 25px Georgia, serif' : Y87() ? '700 26px "Times New Roman", serif' : '700 25px Helvetica, Arial, sans-serif'); g.fillStyle=fg;
        // (the winter of 2027: here and there a figure has come off, and its clean place is left)
        for(let k=0;k<s.length;k++){ g.globalAlpha=TODAY() && Math.abs(Math.sin(n*7.3+k*3.1)*91.7)%1<0.1 ? 0.13 : 1; g.fillText(s[k],x+CW/2+(k-(s.length-1)/2)*16.5,y+CH/2+1.5); } g.globalAlpha=1; }); });
    D.forEach(([d],i)=>{ const x=d.x, y=Y+49.4, z=-10.3, w=4.6, h=1.5, u0=(i%nx)/nx, u1=u0+1/nx, v1=1-Math.floor(i/nx)/ny, v0=v1-1/ny, n=V.length/3; V.push(x-w,y-h,z,x+w,y-h,z,x+w,y+h,z,x-w,y+h,z); U.push(u0,v0,u1,v0,u1,v1,u0,v1); for(let k=0;k<4;k++) N.push(0,0,1); I.push(n,n+1,n+2,n,n+2,n+3); });
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(V,3)); g.setAttribute('normal',new T.Float32BufferAttribute(N,3)); g.setAttribute('uv',new T.Float32BufferAttribute(U,2)); g.setIndex(I); const m=new T.Mesh(g, mat({key:'doornum',map:at})); m.name='acw-doornum'; add(m); W.stats.numbers=D.length; }
