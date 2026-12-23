  // ---------- WORN: the town of the winter of 2027, twenty years past its last good one (the steward's wish, 2026-12-22) ----------
  // What the records say (research/records/ECO.jsonl): new smooth paving on Atlantic Avenue beside sidewalks that crumble, cracked
  // windows, faded signs that were meant to be temporary (039); a casino dark since 2014 and a ten-acre gap where another was (031,
  // 040); a taffy maker that shut its Boardwalk shop after 103 years, and a fire in the row in December (050); part of the boards
  // closed after fires under them (042). And the other side of it: neat blocks stand beside the worn ones. So the wear comes and
  // goes over the town in broad patches (wr, below) and is nowhere everywhere. Nearly all of it is paint, in the surfaces' own
  // shaders under names of their own (…27), so it costs a phone next to nothing; the few things that stand there are batches.
  // Nothing here draws from the world's shuffle.
  const WORN_AT='float wr=smoothstep(0.34,0.62,bwN(vSW.xz*0.0042+vec2(3.7,9.1)));';
  const wornH=(x,k)=>Math.abs(Math.sin(x*0.0171+k*7.31+0.9)*43758.5453)%1;
  // the walls: windows boarded up or put in, the rain's long stains, paint that has let go, all of it a little faded
  const WORN_PANE=()=>`{ ${WORN_AT} float hb=bwH(vec2(cx*1.7+11.0,sto*2.3)+floor(vSW.xz/900.0)*5.1), ws=inW*(1.0-step(2.5,st)*(1.0-step(st,3.5)*step(0.5,sto))), bd=step(hb,0.3*wr)*ws;
      vec3 ply=mix(${bwG3(0xc09a68)}, ${bwG3(0x8a7458)}, fract(hb*41.0)); ply*=0.92+0.08*sin(v*1.3+sin(u*0.2)*2.0); ply=mix(ply, BW_INK, max(bwLine((fy-0.52)*70.0,0.35),bwLine((fx-0.5)*CW,0.3)*step(0.5,fract(hb*17.0)))*0.55*bwRange(u+v));
      c=mix(c, ply, bd); acwGlow*=1.0-bd;
      float br=step(0.93,hb)*step(0.3,wr)*ws; vec2 bp=vec2((fx-0.5)*CW+2.0,(fy-0.55)*70.0); float an=atan(bp.y,bp.x), rr=length(bp);
      c=mix(c, ${bwG3(0x15121c)}, br*step(rr,5.2+2.6*sin(an*5.0+hb*90.0)+1.4*sin(an*9.0))); c=mix(c, ${bwG3(0xe8eef4)}, br*bwLine(sin(an*5.0+hb*90.0)*rr*0.3,0.18)*step(rr,12.0)*0.6*bwRange(u+v)); }`;
  const WORN_WALL=()=>`if(vWin<6.5 && abs(N.y)<0.35){ ${WORN_AT} float u=(abs(N.x)>0.5) ? vSW.z : vSW.x, v=vSW.y-(${MAP.TOWN_Y.toFixed(1)}), lum0=dot(c0,vec3(0.3,0.59,0.11)), k=wr*acwWall*(vWin>4.5 ? 0.3 : 1.0)*smoothstep(0.3,0.5,lum0);
      float s1=bwN(vec2(u*0.11,v*0.006)), s2=bwN(vec2(u*0.42+5.0,v*0.02)), pe=bwN(vec2(u*0.05,v*0.03))*0.42+bwN(vec2(u*0.13,v*0.1)+3.0)*0.3+bwN(vec2(u,v)*0.41)*0.28+0.1*(1.0-smoothstep(0.0,90.0,v))-0.035;
      c=mix(c, c*vec3(0.76,0.73,0.72), smoothstep(0.64,0.65,pe)*k); c=mix(c, c0*0.5, bwLine((pe-0.645)*70.0,0.35)*k*0.4*bwRange(u+v));
      c*=1.0-k*(0.36*smoothstep(0.5,0.82,s1)+0.2*smoothstep(0.6,0.9,s2));
      float lm=dot(c,vec3(0.3,0.59,0.11)); c=mix(c, vec3(lm)*vec3(1.0,0.98,0.96), 0.12+0.26*wr); }`;
  let _win27=null;
  const winNow=()=>!TODAY() ? WIN : _win27 || (_win27=Object.assign({}, WIN, {key:'win27', frag:WIN.frag.split(NEAR_SHOP).join(NEAR_SHOP+WORN_PANE()).split(NEAR_WALL).join(NEAR_WALL+WORN_WALL())}));
  // the boards: gone grey, here and there a patch of new yellow lumber let in, a plank gone soft and dark, old wet
  const WORN_DECK=()=>`{ float big=bwN(vSW.xz*0.011), lm=dot(c,vec3(0.3,0.59,0.11)); c=mix(c, vec3(lm)*vec3(1.06,0.99,0.9), 0.46+0.3*big)*0.93;
      float rep=step(0.89,bwH(floor(vSW.xz/vec2(52.0,31.0))+7.0)), pn=step(0.22,bwH(vec2(row+3.0,col+9.0))); c=mix(c, ${bwG3(0xcbb08c)}*(0.93+0.1*t), rep*pn*0.85);
      c=mix(c, ${bwG3(0x54443c)}, step(0.95,bwH(vec2(row*1.3+17.0,col*2.1)))*smoothstep(0.3,0.6,big)*(1.0-rep)*0.85);
      c*=1.0-0.24*smoothstep(0.62,0.8,bwN(vSW.xz*0.033+vec2(9.0,2.0)))*(1.0-rep*0.6); }`;
  // the streets: the sidewalks cracked, slabs gone, dead weeds in the joints; the roadway patched and holed, but for Atlantic Avenue, which is new
  const WORN_WALK=()=>`{ vec2 sl=floor(p/22.0); float h=bwH(sl+5.0), bad=smoothstep(0.35,0.6,bwN(p*0.0061+2.0)); c*=1.0-0.13*step(0.66,h)*bad;
      ink=max(ink, bwLine((bwN(p*0.06)-0.5)*16.0,0.22)*bad*0.75*bwRange(p.x+p.y)); c=mix(c, ${bwG3(0x8a7c6c)}, step(0.945,h)*bad);
      c=mix(c, ${bwG3(0xa09058)}, max(bwLine((q.x-0.5)*22.0,0.9),bwLine((q.y-0.5)*22.0,0.9))*smoothstep(0.58,0.7,bwN(p*0.05))*bad*0.9); }`;
  const WORN_ROAD=()=>`{ float nw=step(abs(az-(${MAP.ATLANTIC.toFixed(1)})),1.0)*step(av,${(MAP.AVE_W/2).toFixed(1)}), od=1.0-nw; c=mix(c, ${bwG3(0x3a3842)}, nw*0.7);
      vec2 pc=vec2(p.x/58.0,p.y/23.0), pi=floor(pc), pf=fract(pc); float h=bwH(pi+31.0), rc=step(0.12,pf.x)*step(pf.x,0.5+0.4*fract(h*7.0))*step(0.1,pf.y)*step(pf.y,0.86);
      c=mix(c, ${bwG3(0x38363e)}, step(0.7,h)*rc*od*0.85); ink=max(ink, bwLine((bwN(p*0.021)-0.5)*44.0,0.5)*od*0.7*bwRange(p.x));
      vec2 hc=p/84.0, hi=floor(hc); float hh=bwH(hi+77.0); vec2 hq=(fract(hc)-0.3-0.4*vec2(hh,fract(hh*13.0)))*84.0; float ha=atan(hq.y,hq.x), hr=length(hq*vec2(0.75,1.0))-4.4-1.5*sin(ha*3.0+hh*40.0);
      float ho=step(0.74,hh)*od; c=mix(c, ${bwG3(0x8a8490)}, ho*step(hr,1.6)); c=mix(c, ${bwG3(0x2a2830)}, ho*step(hr,0.0)); }`;
  const WORN_AWN=()=>`{ float lm=dot(diffuseColor.rgb,vec3(0.3,0.59,0.11)); diffuseColor.rgb=mix(diffuseColor.rgb, vec3(lm)*vec3(1.05,1.0,0.92)+0.05, 0.5); float a=bwN(vec2(vSW.x*0.07,vSW.z*0.12)), b=bwN(vec2(vSW.x*0.16,vSW.z*0.5)+4.0);
      diffuseColor.rgb*=1.0-0.4*smoothstep(0.5,0.85,a); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0x2a2430)}, step(0.76,b)*step(0.42,a)); }`;
  const WORN_SIGN=()=>`{ float lm=dot(c,vec3(0.3,0.59,0.11)); c=mix(c, vec3(lm)*vec3(1.0,0.98,0.94)+0.05, (0.2+0.3*fract(sl*0.371))*(1.0-n)); vec2 w=vec2((vSW.x+vSW.z)*0.21, vSW.y*0.035);
      float st=step(0.6,fract(sl*0.617)); c*=1.0-(0.1+0.2*st)*smoothstep(0.52,0.85,bwN(w)); c=mix(c, ${bwG3(0x8a5a40)}, smoothstep(0.7,0.85,bwN(w*vec2(2.3,1.4)+8.0))*0.4*st); }`;
  const WORN_TOWN=['CHECKS CASHED','DOLLAR STORE','LIQUORS','PLASMA CENTER','NAILS','CORNER GROCERY','WE BUY PHONES','LAUNDROMAT','BAIL BONDS','LOTTERY • MILK','VAPES','FRIED CHICKEN','THRIFT SHOP','BARBER','STOREFRONT CHURCH','TAX REFUNDS'];
  const WORN_SHUT=['FOR LEASE','FOR LEASE','SPACE FOR RENT','CLOSED FOR THE SEASON','FOR LEASE','100 YEARS • THANK YOU ALL'], WORN_SHUTC=[{bg:'#f6f2e8',fg:'#c0302a',font:'Anton'},{bg:'#f6f2e8',fg:'#c0302a',font:'Anton'},{bg:'#e8d060',fg:'#141016',font:'Anton'},{bg:'#3a6a8a',fg:'#f6f2e8',font:'Anton'},{bg:'#f6f2e8',fg:'#c0302a',font:'Anton'},{bg:'#f0e0d8',fg:'#a03a5a'}];
  const wornShut=x=>{ const i=Math.floor(wornH(x,3)*WORN_SHUT.length); return signSlot(WORN_SHUT[i], WORN_SHUTC[i]); };
  // a letter that has come off a board: its ghost stays, paler, where the sun did not get at the paint, and it hangs by one screw (one board in five)
  function wornLetter(g, t, cx, cy, fs, o, i){ if(wornH(i*3.7,51)>0.2 || t.length<6) return; const L=[...t].map((c,k)=>k).filter(k=>/[A-Z]/.test(t[k]) && k>0), k=L[Math.floor(wornH(i,52)*L.length)]; if(k==null) return;
    const x0=cx-g.measureText(t).width/2+g.measureText(t.slice(0,k)).width, w=g.measureText(t[k]).width; g.fillStyle=o.bg||'#f3e3c0'; g.fillRect(x0-0.5,cy-fs*0.56,w+1,fs*1.06); g.save(); g.textAlign='left'; g.globalAlpha=0.3; g.fillStyle=o.fg||'#141016'; g.fillText(t[k],x0,cy); g.globalAlpha=1;
    g.translate(x0+w*0.5,cy+fs*0.12); g.rotate(wornH(i,53)<0.5?0.5:-0.42); g.fillText(t[k],-w*0.5,0); g.restore(); }
  // when the rows of shops are laid out: which one burned, and what became of the awnings
  function wornTown(gates, awn){ let b=null; for(const s of W.shutAt||[]) if(!s[5] && s[0]>1300 && s[0]<4400 && s[1]>104 && (!b || Math.abs(s[0]-2050)<Math.abs(b[0]-2050))) b=s;
    if(b){ W.burnt={x0:b[0]-b[1]/2+2, x1:b[0]+b[1]/2-2, z:b[2], top:b[4]}; const g=gates.findIndex(q=>Math.abs(q.x-b[0])<2 && q.z>-40); if(g>=0) gates.splice(g,1);
      const r=SIGN_ROWS.find(q=>Math.abs(q.x-b[0])<2 && q.z>-40); if(r) r.slot=signSlot('NUTS • FUDGE • TAFFY',{bg:'#4a3c38',fg:'#a08c78',font:'Anton'}); }
    wornAwnings(awn); wornTags(gates); }
  // the awnings that are down to their bars: taken out of the row, and the bars given back
  function wornAwnings(awn){ const F=[]; for(let i=awn.length-1;i>=0;i--){ const a=awn[i]; if(wornH(a.x+a.z,5)>0.17) continue; awn.splice(i,1); const d=a.ry ? -1 : 1, c=Math.cos(a.rx), s=Math.sin(a.rx), n=Math.max(2,Math.round(a.s/46));
      for(let k=0;k<=n;k++) F.push({x:a.x-a.s/2+k*a.s/n, y:a.y+2, z:a.z, s:1.5, sy:1.5, sz:a.sz, rx:a.rx, ry:a.ry, c:0x8a8a90}); F.push({x:a.x, y:a.y+2-s*a.sz, z:a.z+d*c*a.sz, s:a.s, sy:1.5, sz:1.5, c:0x8a8a90});
      if(wornH(a.x,9)<0.6) F.push({x:a.x-a.s*0.3, y:a.y-s*a.sz*0.5-9, z:a.z+d*c*a.sz*0.62, s:a.s*0.24, sy:11, sz:0.8, rx:0.1, c:a.c}); }   // (a rag of the cloth still on it)
    if(F.length) batch(new T.BoxGeometry(1,1,1).translate(0,0.5,0.5), F.map(f=>f.sz===1.5 || f.sz===0.8 ? Object.assign(f,{z:f.z-f.sz/2}) : f), {key:'awnbar'}); }
  // what is written on a pulled-down gate at night, by somebody with a can of paint and an opinion (the game's own words)
  const WORN_TAGS=['SEE U IN MAY','AC 4 EVER','GONE','sand rat','NOT FOR SALE','WHO TOOK THE BOARDS','HOME','no snow no dough'];
  function wornTags(gates){ const L=[]; for(const g of gates) if(g.z>-40 ? wornH(g.x,7)<0.62 : wornH(g.x+g.z,7)<0.4) L.push({x:g.x+(wornH(g.x,8)-0.5)*g.s*0.2, y:g.y+26+8*wornH(g.x,11), z:g.z+(g.f||1)*1.3, s:Math.min(112,g.s*0.84), sy:Math.min(112,g.s*0.84)/4, sz:1, ry:(g.f||1)>0?0:Math.PI, rz:(wornH(g.x,12)-0.5)*0.16, c:0xffffff, t:Math.floor(wornH(g.x+3,13)*8)}); if(!L.length) return;
    const map=tex('worntags',1024,512,(g)=>{ g.clearRect(0,0,1024,512); WORN_TAGS.forEach((t,i)=>{ const x=(i%2)*512+256, y=Math.floor(i/2)*128+66, C=['#1c1c26','#c8283a','#2a4ab8','#1c1c26','#e8e8ea','#1f7a5a','#c8283a','#5a2a8a'][i]; g.save(); g.translate(x,y); g.transform(1,-0.05,-0.18,1,0,0); g.textAlign='center'; g.textBaseline='middle'; let fs=78; const f=()=>{ g.font=fs+'px "Anton", Impact, sans-serif'; }; f(); while(g.measureText(t).width>440 && fs>20){ fs-=2; f(); }
        g.lineJoin='round'; g.lineWidth=9; g.strokeStyle=i===4?'#1c1c26':'rgba(240,240,244,.85)'; g.strokeText(t,0,0); g.fillStyle=C; g.fillText(t,0,0); g.restore(); g.fillStyle=C; for(let k=0;k<5;k++){ const dx=x-170+k*82+(k*i*17)%30; g.fillRect(dx,y+20,3.4,16+((k*37+i*23)%26)); } }); });
    batch(new T.PlaneGeometry(1,1), L, {key:'worntag', map, ink:false, cel:false, transparent:true, depthWrite:false, side:T.DoubleSide, attr:{aSlot:v=>v.t}, vdecl:'attribute float aSlot; varying float vSlot;\n', vtx:'vSlot=aSlot;', fdecl:'varying float vSlot;\n',
      frag:'{ float s=floor(vSlot+0.5); vec4 k=mapTexelToLinear(texture2D(map, vec2((mod(s,2.0)+vUv.x)*0.5, 1.0-(floor(s/2.0)+1.0-vUv.y)/4.0))); if(k.a<0.35) discard; diffuseColor=vec4(k.rgb,0.92); }'}); }
  // what stands about: dead weeds at the foot of things, bags put out and not fetched, the shop that burned, and the hole in the boards
  const HOLE={ x:1190, z:78 };
  function buildWorn(){ if(!TODAY()) return; const A=MAP, Y=A.DECK_Y, R=bwRnd(0x2027), Rr=(a,b)=>a+(b-a)*R(), W1=[], BG=[], P=[], B=(w,h,d,x,y,z,c,rx,ry,rz)=>P.push(pt(BOX(w,h,d), bwM(x,y,z,1,1,1,rx||0,ry||0,rz||0), c));
    const tuft=(x,z,y,s)=>W1.push({x,y:y-0.4,z,s,sy:s*Rr(0.8,1.5),sz:s,ry:Rr(0,3),c:[0xb8a468,0xa08c54,0xc8b880,0x8a8a50][Math.floor(R()*4)]});
    for(const s of W.shutAt||[]) if(s[2]>-40) for(let k=0;k<3;k++) tuft(s[0]+Rr(-s[1]/2+8,s[1]/2-8), -11+Rr(0,5), Y-0.5, Rr(3,6));
    for(let k=0;k<70;k++){ const x=Rr(A.BW_X0+300,A.BW_X1-300); tuft(x, k%2 ? A.BW_Z0+Rr(1,5) : A.BW_Z1-Rr(1,4), Y, Rr(2.4,5)); }
    for(const e of W.emptyAt||[]) for(let k=0;k<3;k++) tuft(e.x+Rr(-e.w/2,e.w/2), e.z+e.face*(e.d/2+Rr(-6,3)), A.TOWN_Y, Rr(5,10));
    const tf=bwMerge([0,1,2,3,4].map(k=>({g:new T.ConeGeometry(0.1,1.4,4), m:bwM(Math.sin(k*1.9)*0.28,0.6,Math.cos(k*2.3)*0.28,1,1,1,Math.cos(k*2.3)*0.42,0,-Math.sin(k*1.9)*0.42), c:0xffffff}))); if(W1.length) batch(tf, W1, {key:'weed27', inkW:0.35});
    for(const s of (W.shutAt||[]).concat(W.shutTown||[])) if(wornH(s[0],21)<0.42){ const n=2+Math.floor(wornH(s[0],22)*4), x0=s[0]+(wornH(s[0],23)-0.5)*s[1]*0.5, sea=s[2]>-40, y=sea ? Y : A.TOWN_Y; for(let k=0;k<n;k++) BG.push({x:x0+k*7+Rr(-2,2), y:y+2.4, z:s[2]+(s[3]||1)*(sea?22:9)+Rr(-3,3), s:Rr(4.2,5.8), sy:Rr(3.6,5), sz:Rr(4,5), ry:Rr(0,3), c:[0x1e1e26,0x1e1e26,0x2a2a34,0xe8e8ea][Math.floor(R()*4)]}); }
    if(BG.length) batch(new T.SphereGeometry(1,8,6), BG, {key:'trashbag', inkW:0.6});
    // the hole: some of the boards came up, and the barrels have been round it long enough for people to steer by
    const x=HOLE.x, z=HOLE.z, hole=new T.Mesh(new T.PlaneGeometry(46,24).rotateX(-Math.PI/2), mat({key:'hole27', color:0x15121a, cel:false})); hole.position.set(x,Y+0.25,z); add(hole);
    for(let k=0;k<9;k++) B(5,0.9,Rr(5,11), x-20+k*5, Y+0.5, z-12+Rr(0,2), k%3 ? 0x8a7a66 : 0x6a5a4a, 0,Rr(-0.1,0.1),0); for(let k=0;k<9;k++) B(5,0.9,Rr(4,9), x-20+k*5, Y+0.5, z+12-Rr(0,2), k%2 ? 0x8a7a66 : 0x9a8a74, 0,Rr(-0.1,0.1),0);
    B(30,0.9,5, x+4,Y+1.5,z-1, 0xd8b070, 0,0.5,0.03);
    for(const [bx,bz] of [[-32,-19],[-33,17],[32,-18],[33,19]]){ P.push(pt(CYL(4.6,5.6,17,12), bwM(x+bx,Y+8.5,z+bz,1), 0xf07028), pt(CYL(4.95,5.15,3,12), bwM(x+bx,Y+7,z+bz,1), 0xf4f4f0), pt(CYL(4.75,4.95,3,12), bwM(x+bx,Y+12.6,z+bz,1), 0xf4f4f0), pt(CYL(6.6,6.8,1.6,12), bwM(x+bx,Y+0.8,z+bz,1), 0x2a2a30)); }
    for(const [bz,ry] of [[-21,0.05],[21,-0.07]]){ for(const s of [-19,19]) for(const t of [-1,1]) B(2,21,2, x+s,Y+10,z+bz+t*3, 0xe8e4d8, t*0.3,0,0); for(let k=0;k<8;k++) for(const yy of [11,18]) B(5.6,4.2,1.2, x-19.6+k*5.6,Y+yy,z+bz, (k+(yy>12?1:0))%2 ? 0xf4f4f0 : 0xf07028, 0,ry*0,0); }
    const sg=new T.Mesh(new T.PlaneGeometry(38,11), mat({key:'tsign', cel:false, side:T.DoubleSide, map:signTex('hole27','WATCH YOUR STEP\nFIXING IT SINCE 2019',{w:512,h:148,bg:'#f0a030',fg:'#141016',font:'Anton'})})); sg.position.set(x,Y+28,z+21.6); add(sg); B(1.6,10,1.6, x-15,Y+24,z+21,0xe8e4d8); B(1.6,10,1.6, x+15,Y+24,z+21,0xe8e4d8);
    // the shop that burned in December: black up the wall over its windows, a blue tarpaulin on the roof, plywood, and a fence
    const F=W.burnt; if(F){ const w=F.x1-F.x0, cx=(F.x0+F.x1)/2, zf=F.z, ty=A.TOWN_Y;
      const so=new T.Mesh(new T.PlaneGeometry(w-6,F.top-ty-4), mat({key:'soot27', cel:false, transparent:true, depthWrite:false, map:tex('soot27',256,256,(g,a,b)=>{ g.clearRect(0,0,a,b); for(let k=0;k<5;k++){ const px=26+k*51, r=g.createRadialGradient(px,b-70,8,px,b-120,130+20*(k%2)); r.addColorStop(0,'rgba(10,8,12,.95)'); r.addColorStop(0.45,'rgba(16,12,16,.72)'); r.addColorStop(1,'rgba(20,16,20,0)'); g.fillStyle=r; g.fillRect(0,0,a,b); } })})); so.position.set(cx,(ty+F.top)/2,zf+0.7); so.renderOrder=2; add(so);
      for(let k=0,n=Math.round(w/40);k<n;k++) B(w/n-3,50,1.4, F.x0+(k+0.5)*w/n, ty+31, zf+1.4, k%2 ? 0xc09a68 : 0xb08c5c, 0,0,Rr(-0.02,0.02));
      B(w*0.62,1.6,66, cx-w*0.1,F.top+3,zf-32, 0x2a62c8, 0.03,0,0.02); for(let k=0;k<5;k++) B(w*0.125,Rr(11,24),1.4, cx-w*0.35+k*w*0.123,F.top-7+(k%2)*2,zf+1.6+k%2, k%2 ? 0x2a5cb4 : 0x3a70cc, 0,0,Rr(-0.05,0.05)); for(let k=0;k<4;k++) B(7,5,7, cx-w*0.36+k*w*0.17,F.top+7,zf-10-(k%2)*30, 0xd8d0c0);
      for(let k=0;k<4;k++) B(3,Rr(30,54),3, F.x0+18+k*(w-36)/3,F.top+12,zf-60, 0x1a161c, Rr(-0.3,0.3),0,Rr(-0.4,0.4));   // (rafters)
      const L=[]; fenceNow(L,F.x0+4,F.x1-4,14,Y); L.forEach(q=>P.push(q)); }
    G27=mobSolid(P); add(G27); }
  let G27=null;
