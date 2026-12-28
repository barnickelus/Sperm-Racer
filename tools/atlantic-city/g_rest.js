  // ---------- AT REST: nobody sits through a towel, a chair or another person (the steward's wish, 2026-12-22) ----------
  // The crowd is put down by numbers (e_people.js) and the blankets by others (d_piers.js), and neither knew of the other: a lady
  // could sit half on the edge of a towel with her feet through it. When a year is built, each umbrella's own people and its
  // blanket are laid out together here: the blanket flat on the slope of the sand and clear of the pole; whoever can share it,
  // on it and square to it; the others beside it, each on their own piece of beach (a towel, in 1987), and nobody's legs in
  // anybody's lap. How each one sits (r.do: PPL_VTX has the ways, by number) is theirs, by their own number. Some of the canvas
  // chairs that stood empty get somebody to sit in them. No draw is taken from the world's shuffle: everything else stays put.
  // Checked by rest-test.mjs, which asks the graphics card where every point of every sitter is.
  const paceOf=r=>r.L>0.5 ? r.sp : (r.do||0);   // (a walker's pace; one who stays put has none, and what they are doing is written there)
  const restBox=(x,z,a,hx,hz)=>({x,z,s:Math.sin(a),c:Math.cos(a),hx,hz});
  // do two boxes on the ground touch? (turned by a about the upright: their own z axis is sin a, cos a)
  function restHit(A,B){ const dx=B.x-A.x, dz=B.z-A.z; if(Math.hypot(dx,dz)>Math.hypot(A.hx,A.hz)+Math.hypot(B.hx,B.hz)) return false;
    for(const q of [A,B]) for(const [ux,uz] of [[q.c,-q.s],[q.s,q.c]]){ const w=b=>b.hx*Math.abs(b.c*ux-b.s*uz)+b.hz*Math.abs(b.s*ux+b.c*uz); if(Math.abs(dx*ux+dz*uz)>w(A)+w(B)) return false; } return true; }
  // the ground one takes up, from where their figure stands: sitting, the legs are ahead; lying, the figure's feet are at its place and the head behind
  function restOf(r, x, z, a){ const s=r.sc||1, f=(b,hz,hx)=>restBox(x+Math.sin(a)*b*s, z+Math.cos(a)*b*s, a, hx*s, hz*s); return r.pose===7 ? f(r.do===1 ? 3.6 : 6.4, r.do===1 ? 15 : 12.4, r.do===1 ? REST_ARMS : 6.2) : r.pose===6 ? f(-19.5, 23, r.do===2 ? 9 : 7.6) : f(0, 6, 6); }
  // a flat thing laid on the sand where it is, on its slope
  function restLay(b, up){ const y=sandY(b.x,b.z), s=Math.sin(b.ry), c=Math.cos(b.ry); b.y=y+up-b.sy; b.rx=-Math.atan((sandY(b.x+s*12,b.z+c*12)-sandY(b.x-s*12,b.z-c*12))/24); b.rz=Math.atan((sandY(b.x+c*12,b.z-s*12)-sandY(b.x-c*12,b.z+s*12))/24); b.o='YXZ'; return b; }
  const REST_ARMS=11.2;   // (how far to either side the fingers of one who leans back on the hands come: e_people.js, acwProp)
  const REST_TOP=0.5;   // (how high the cloth's upper side is over the sand)
  function restBeach(){
    const keep=rnd, own=bwRnd(0x7E57+(+W.era||2027)), S=W.stats.rest={blankets:0, shared:0, sand:0, towels:0, chairs:0, left:0}; rnd=own; const u01=k=>r=>{ const v=Math.sin(r.ph*(311.7+k*74.7)+k*9.1)*43758.5453; return v-Math.floor(v); }, h1=u01(1), h2=u01(2);
    try{
      const frock=r=>r.kind==='woman' || r.kind==='nsun', kid=r=>r.kind==='kid' || r.kind==='nkid';
      // on a bench: a good many lean back with their legs out, some of the men sit bent forward; somebody has a paper (g_walks.js gives it to them)
      for(const r of PPL.rec){ if(r.pose!==2 || r.do || r.L>0.5) continue; const v=h1(r); if(r.where==='bench' && !kid(r)) r.do=v<0.2 && !frock(r) ? 1 : v<0.42 && !frock(r) && !FEM_KINDS.has(r.kind) ? 2 : 0; else if(r.where==='stand') r.do=16*24; }
      // the grandstand: a full bench of people has room for everybody's elbows
      { const rows=new Map(); for(const r of PPL.rec) if(r.where==='stand'){ if(!rows.has(r.z)) rows.set(r.z,[]); rows.get(r.z).push(r); }
        for(const R of rows.values()){ const x0=PIER('grand').x-150, d=300/R.length; R.sort((a,b)=>a.x-b.x).forEach((r,i)=>{ r.x=x0+(i+0.5)*d+R1(-0.4,0.4); }); } }
      if(OFFS() || !W.umbrellas.length){ if(W.blankets && W.blankets.length) batch(bwGeo('box'), W.blankets, W.blanketMat); return; }
      for(const r of PPL.rec) if(r.where==='beach' && r.um){ const v=h1(r); if(r.pose===7) r.do=kid(r) ? 5 : frock(r) ? (v<0.7 ? 4 : 1) : v<0.38 ? 1 : v<0.58 ? 2 : v<0.8 ? 3 : 4; else if(r.pose===6) r.do=v<0.36 && !frock(r) ? 2 : 0; else if(r.pose===5 && kid(r) && v<0.55){ r.pose=7; r.do=5; } }   // (and some of the children dig)
      const fixed=[]; for(const q of W.bchairs||[]) fixed.push(restBox(q.x,q.z+2,q.ry,8,13)); for(const q of W.btents||[]) fixed.push(restBox(q.x,q.z,0,22,22)); for(const g of W.guards||[]) fixed.push(restBox(g[0],g[2],0,18,18), restBox(g[0]+60,g[2]+40,0.2,18,40)); for(const q of W.sculpts||[]) fixed.push(restBox(q[0],q[2]+4,0,40,24));
      for(const x of W.groinX||[]) for(let z=MAP.BW_Z1+60;z<shoreZ(x)+170;z+=60) fixed.push(restBox(x,z,0,19,31));   // (the jetties' rocks)
      if(!Y87()) fixed.push(restBox(MACP.x-3,MACP.z+4,-0.2,32,22));   // (Mac, or Dee, and what is theirs)
      for(const x of W.stairs||[]) fixed.push(restBox(x,MAP.BW_Z1+22,0,STAIR_W+4,30));
      for(const u of W.umbrellas) fixed.push(restBox(u[0],u[2],0,2.5,2.5)); if(Y87()) for(const b of beachBoxes87()) fixed.push(restBox(b.x,b.z,b.ry,8,3.4));
      const cells=new Map(), key=x=>Math.floor(x/160), putBox=b=>{ for(let i=key(b.x-64);i<=key(b.x+64);i++){ if(!cells.has(i)) cells.set(i,[]); cells.get(i).push(b); } }, free=b=>!(cells.get(key(b.x))||[]).some(q=>restHit(b,q)); fixed.forEach(putBox);
      const by=new Map(); for(const r of PPL.rec) if(r.um){ if(!by.has(r.um)) by.set(r.um,[]); by.get(r.um).push(r); }
      const laid=[], put=(r,x,z,a,up)=>{ if(!r.h0) r.h0=[r.x,r.z,r.off?r.off[1]:0,r.y]; r.x=x; r.z=z; r.hd=a; r.y=sandY(x,z)+(up||0); };
      const blank=new Map(); for(const b of W.blankets) blank.set(b.um,b);
      for(const u of W.umbrellas){ const M=(by.get(u)||[]).filter(r=>r.pose===6||r.pose===7), up=(by.get(u)||[]).filter(r=>!M.includes(r)), b=blank.get(u);
        if(b){ // the blanket: where it was meant to be if it is clear there, or as near as it can be
          b.sy=1; let ok=false; const sits=M.filter(r=>r.pose===7), lies=M.filter(r=>r.pose===6), lie=lies.length && !sits.length || lies.length && b.s>40 && sits.length<2; if(lie){ b.s=Math.max(b.s,44); b.sz=Math.min(b.sz,24); }
          for(let k=0;k<60 && !ok;k++){ const x=k?u[0]+R1(-34,34):b.x, z=k?u[2]+R1(-6,44):b.z, a=k?R1(-0.45,0.45):b.ry, q=restBox(x,z,a,b.s/2+0.6,b.sz/2+0.6); if(!free(q)) continue; b.x=x; b.z=z; b.ry=a; ok=true; }
          if(ok){ S.blankets++; laid.push(restLay(b,REST_TOP)); const s=Math.sin(b.ry), c=Math.cos(b.ry), on=(r,lx,lz,a)=>{ put(r, b.x+c*lx+s*lz, b.z-s*lx+c*lz, a, REST_TOP); M.splice(M.indexOf(r),1); S.shared++; };
            if(lie){ const r=lies[0], d=h2(r)<0.5?1:-1; on(r, d*19.5*(r.sc||1), 0, b.ry+d*Math.PI/2); }
            else { const n=Math.min(sits.length, b.s>=30 ? 2 : 1); if(n>1) for(const r of sits.slice(0,2)) if(r.do===1 && b.s*0.48<REST_ARMS+6.4) r.do=3;   // (two on one blanket: nobody leans back on a hand that would come down on the other)
              for(let k=0;k<n;k++) on(sits[k], n>1 ? (k?1:-1)*b.s*0.24 : R1(-0.12,0.12)*b.s, -b.sz/2+(sits[k].do===1 ? 9.5 : 6.5), b.ry); }
            putBox(restBox(b.x,b.z+(lie?0:1.5),b.ry,b.s/2+0.6,b.sz/2+(lie?0.6:3))); } }
        for(const r of M){ let ok=false; const wide=NOW() && (r.pose===6 || h2(r)<0.75);   // (later on nearly everybody brings a towel of their own)
          for(let k=0;k<90 && !ok;k++){ const d=k?R1(12,34+k*0.5):0, e=R1(0,6.28), x=k?u[0]+Math.cos(e)*d:r.x, z=k?u[2]+Math.sin(e)*d:r.z, a=k?(r.pose===6?R1(-0.9,0.9)+(k%3?0:Math.PI):R1(-0.55,0.55)):r.hd, q=restOf(r,x,z,a); if(z<MAP.BW_Z1+60) continue; if(wide){ const s=r.sc||1, off=r.pose===6 ? -19.5*s : 5.2*s; q.x=x+Math.sin(a)*off; q.z=z+Math.cos(a)*off; q.hx=Math.max(q.hx,9.4); q.hz=Math.max(q.hz, (r.pose===6 ? 22.5*s : 17)+0.6); } if(!free(q)) continue; ok=true; putBox(q);
            put(r,x,z,a,wide?REST_TOP:0); if(wide){ const s=r.sc||1, off=r.pose===6 ? -19.5*s : 5.2*s, b=restLay({x:x+Math.sin(a)*off, z:z+Math.cos(a)*off, s:17.5, sy:1, sz:r.pose===6?45*s:34, ry:a, c:PICK(TOWEL_C)},REST_TOP); laid.push(b); S.towels++; } else S.sand++; }
          if(!ok) S.left++; }
        for(const r of up){ let ok=false; for(let k=0;k<60 && !ok;k++){ const d=k?R1(16,40+k*0.6):0, e=R1(0,6.28), x=k?u[0]+Math.cos(e)*d:r.x, z=k?u[2]+Math.sin(e)*d:r.z, q=restOf(r,x,z,0); if(z<MAP.BW_Z1+60 || !free(q)) continue; ok=true; putBox(q); put(r,x,z,r.hd,0); } if(!ok) S.left++; } }
      // the canvas chairs: about two in five have somebody in them (their own draw; nobody else is moved)
      const C=C_=>{ const q=bwLin(C_); return [q.r,q.g,q.b]; }, seats=(!NOW() ? W.dchairs : W.bchairs)||[], most=Math.round((!NOW()?46:54)*Math.min(1,W.quality)); let n=0;
      for(const q of seats){ if(n>=most || rnd()>0.42) continue; const x=q.x-Math.sin(q.ry)*0.8, z=q.z-Math.cos(q.ry)*0.8, k=rnd(), kind=!NOW() ? (k<0.5?'woman':'man') : k<0.6 ? 'bather' : k<0.85 ? 'woman' : 'man';
        const r=person(kind, x, z, q.ry, sandY(q.x,q.z)+5.6, 0, 0, 2); r.do=16*Math.round(2*(r.y-sandY(x+Math.sin(q.ry)*14, z+Math.cos(q.ry)*14)))+1; r.where='beach'; r.deck=1; n++; S.chairs++; }
      if(laid.length) batch(bwGeo('box'), laid, W.blanketMat);
    } finally { rnd=keep; } }
  const TOWEL_C=[0xe85a7a,0x2a8ad8,0xf0b830,0x2fb090,0xf07a3a,0x7a5ae0,0xe8e0d0,0x3a5aa0];
