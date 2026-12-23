  // ---------- THE STEPS DOWN TO THE SAND ----------
  // The boards stand about the height of a man's waist over the beach, and until now there was no way down but to fly. The records
  // have the steps: "it meets the beach stairs", with dark pipe handrails on braced posts and drums for the rubbish by the rail
  // (1985: STR-027), and the city's own rules name "the steps down to the beach" (2020s: STR-042). For 1927 and 1929 there is a
  // picture of the bin (squat and black, against the sea rail: STR-023) and of the white rail; that there were steps then, and
  // where each flight stands in any year, is ours. People use them: g_walks.js.
  const STAIRS=[-7805,-7285,-5735,-4850,-3670,-3125,-1010,1830,2825,3655,4405,5290], STAIR_W=22, STAIR_N=5, STAIR_D=7;   // (half the width; treads; how deep each)
  const nearStair=(x,r)=>{ let b=null; for(const s of STAIRS) if(Math.abs(s-x)<r && (b==null || Math.abs(s-x)<Math.abs(b-x))) b=s; return b; };
  function buildStairs(){ const A=MAP, Y=A.DECK_Y, Z=A.BW_Z1, old=!NOW(), tread=[], side=[], post=[], rail=[], bin=[], H=Y-16, U=H/STAIR_N;
    const wood=old?0xb79a72:TODAY()?0x9a9488:0xa88a64, dark=old?BW.WHITE:TODAY()?0xa8acb0:0x4a3a34, h=v=>Math.abs(Math.sin(v*12.9898+4.1)*43758.5453)%1;
    for(const x of STAIRS){ if(onPier(x,Z+5)) continue;
      for(let i=0;i<STAIR_N-1;i++){ const y=Y-U*(i+1), z=Z+STAIR_D*(i+0.5); tread.push({x, y:y-0.9, z:z+0.4, s:STAIR_W*2, sy:1.8, sz:STAIR_D+0.8, c:h(x+i)<0.5?wood:TODAY()?0x8c867a:old?0xa88a64:0x9a7c58}); hfBox(x-STAIR_W,x+STAIR_W,z-STAIR_D/2,z+STAIR_D/2,y,2);
        tread.push({x, y:y-U/2-0.9, z:Z+STAIR_D*i+0.6, s:STAIR_W*2-1, sy:U, sz:0.8, c:0x6a543e}); }
      const len=Math.hypot(STAIR_N*STAIR_D,H), a=Math.atan2(H,STAIR_N*STAIR_D), mz=Z+STAIR_N*STAIR_D/2, my=16+H/2;
      for(const s of [-1,1]){ const sx=x+s*(STAIR_W+1); side.push({x:sx, y:my-1.6, z:mz, s:1.8, sy:6.4, sz:len, rx:a, c:old?wood:0x7a6450});
        for(const [k,t] of [[0,0.06],[1,0.5],[2,0.94]]){ const z=Z+STAIR_N*STAIR_D*t, y=Y-H*t; post.push({x:sx, y:y-5+13.5, z, s:old?2.6:1.9, sy:27, sz:old?2.6:1.9, c:dark}); if(!old && k<2) rail.push({x:sx, y:y-H*0.22+9, z:z+STAIR_N*STAIR_D*0.22, s:1.2, sy:1.2, sz:STAIR_N*STAIR_D*0.52, rx:a+0.62, c:dark}); }
        rail.push({x:sx, y:my+21.6, z:mz, s:old?3.2:2.2, sy:old?2.6:2.2, sz:len*0.98, rx:a, c:dark}, {x:sx, y:my+11.5, z:mz, s:old?2.2:1.6, sy:old?1.8:1.6, sz:len*0.94, rx:a, c:dark}); }
      // the bin by the rail, on the side away from the lamp
      const bx=x+(h(x)<0.5?-1:1)*(STAIR_W+13); bin.push({x:bx, y:Y, z:Z-13.5, s:1, ry:h(x+3)*6.28, c:0xffffff}); hfBox(bx-5,bx+5,Z-18.5,Z-8.5,Y+(old?15:19),2); }
    batch(bwGeo('boxc'), tread, {key:'stairtread', inkW:0.6}); batch(bwGeo('boxc'), side, {key:'stairside', inkW:0.8}); batch(bwGeo('boxc'), post, {key:'rail', inkW:0.7}); batch(bwGeo('boxc'), rail, {key:'rail', inkW:0.7});
    const cy=(y,a,b,l,c,open)=>({g:new T.CylinderGeometry(a,b,l,14,1,!!open), m:bwM(0,y,0,1), c}), ex=[]; for(let i=0;i<5;i++){ const v=i*1.31; ex.push({g:new T.BoxGeometry(2.6,1.6,2.2), m:bwM(Math.cos(v)*2.4,(old?13.2:17.4)+0.5*Math.sin(i*2.2),Math.sin(v)*2.4,1,1,1,0.3*i,v,0.4), c:[0xf0e6d0,0xd8b060,0xe8e8e8,0xb8402c,0xc8b890][i]}); }
    batch(bwMerge(old ? [cy(7,4.9,4.7,14,0x26262c), cy(14.4,5.3,5.3,1.2,0x3a3a42), cy(1,5.1,5.1,1.6,0x3a3a42), cy(14.9,4.3,4.3,0.4,0x121216), ...ex]
      : Y89() ? [cy(9,5.2,5.2,18,0x3f6a58), cy(6,5.45,5.45,1,0x54806c), cy(12.4,5.45,5.45,1,0x54806c), cy(18.2,5.5,5.5,1,0xe8e4d8), cy(18.6,4.7,4.7,0.4,0x18181c), ...ex]
      : [cy(9,5.2,5.0,18,0x5c6a78), cy(18.2,5.6,5.6,1.4,0x2a2c32), cy(18.8,4.7,4.7,0.4,0x18181c), cy(16,5.35,5.35,3.4,0x22242a), ...ex.slice(0,3)]), bin, {key:'stairbin'}); W.stairs=STAIRS.filter(x=>!onPier(x,Z+5)); }
