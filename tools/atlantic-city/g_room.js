  // ---------- ROOM TO WALK: nobody goes through a bench, a lamp or a wall (the steward's wish, 2026-12-22) ----------
  // The crowd is placed by numbers (e_people.js), before half of the things on the boards are there. So when a year is built, what
  // is solid between the ankle and the head is marked on a map of the whole town in squares of 4 units, from the models themselves
  // (roomBuild: whatever is built later is on it too, without being told); then everybody's walk is tried against it, and whoever
  // would go through something is given another lane, a shorter walk, or another place (roomFit). Who they are stays the same: the
  // number of their own (mh, g_mind.js) goes by where they were first put (r.h0). A step to the side or after a bird asks the map too
  // (mindPath). Checked by overlap-test.mjs, which looks at the town from above and knows nothing of this file.
  const ROOM={ C:4, g:null, nx:0, nz:0, X0:0, Z0:0, ms:0, stat:null };
  // left out: people, birds, what moves along (cars, horses, the rolling chairs), ink lines, and what can be picked up
  const ROOM_SKIP=/^(acw-ppl|tgl-|vinny-|tony-|far-|pgn|tram|trolley|car\b|car-|carnow|jitney|chair|sail|horse|ponycart|kerb|beachmat|shopdoor|avwash|hand|blanket|duneboards)|ink$/, ROOM_OUT=/^acw-(finds|flock|sky|sea|sand|town|land|liner|cruise)/;
  const roomMark=(i,j)=>{ if(i<0||j<0||i>=ROOM.nx||j>=ROOM.nz) return; const q=j*ROOM.nx+i; ROOM.g[q>>3]|=1<<(q&7); };
  function roomAt(x,z){ const R=ROOM; if(!R.g) return false; const i=Math.floor((x-R.X0)/R.C), j=Math.floor((z-R.Z0)/R.C); if(i<0||j<0||i>=R.nx||j>=R.nz) return false; const q=j*R.nx+i; return (R.g[q>>3]>>(q&7)&1)===1; }
  // is there room for somebody of this radius here?
  function roomFor(x,z,r){ const C=ROOM.C; for(let a=-r;a<=r+0.01;a+=Math.min(C,2*r)) for(let b=-r;b<=r+0.01;b+=Math.min(C,2*r)) if(a*a+b*b<=r*r*1.3 && roomAt(x+a,z+b)) return false; return true; }
  // the ground people walk on at (x,z), without what stands on it
  const roomY=(x,z)=>z<MAP.BW_Z0 ? MAP.TOWN_Y : z<=MAP.BW_Z1 || onPier(x,z) ? MAP.DECK_Y : Math.max(-12,sandY(x,z));
  function roomBuild(){ const t0=performance.now(), R=ROOM, C=R.C, m4=new T.Matrix4(), LO=4.2, HI=37;
    R.X0=HF.X0+12*Math.floor((MAP.BW_X0-300-HF.X0)/12); R.Z0=HF.Z0+12*Math.max(0,Math.floor((-2760-HF.Z0)/12)); R.nx=Math.ceil((MAP.INLET_X+200-R.X0)/C); R.nz=Math.ceil((2730-R.Z0)/C); R.g=new Uint8Array((R.nx*R.nz>>3)+1);
    const X1=R.X0+R.nx*C, Z1=R.Z0+R.nz*C, P=new Float64Array(3*8), Q=new Float64Array(3*8);
    // one triangle: the part of it at walking height, seen from above
    const tri=(ax,ay,az,bx,by,bz,cx,cy,cz)=>{ const g=roomY((ax+bx+cx)/3,(az+bz+cz)/3), lo=g+LO, hi=g+HI; if(ay<lo&&by<lo&&cy<lo || ay>hi&&by>hi&&cy>hi) return;
      let n=3, A=P, B=Q; A[0]=ax;A[1]=ay;A[2]=az;A[3]=bx;A[4]=by;A[5]=bz;A[6]=cx;A[7]=cy;A[8]=cz;
      for(const [h,s] of [[lo,1],[hi,-1]]){ let k=0; for(let i=0;i<n;i++){ const u=i*3, v=(i+1)%n*3, du=(A[u+1]-h)*s, dv=(A[v+1]-h)*s; if(du>=0){ B[k++]=A[u];B[k++]=A[u+1];B[k++]=A[u+2]; } if(du>=0!==dv>=0){ const f=du/(du-dv); B[k++]=A[u]+(A[v]-A[u])*f;B[k++]=h;B[k++]=A[u+2]+(A[v+2]-A[u+2])*f; } } n=k/3; if(n<2) return; const t=A; A=B; B=t; }
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,ar=0; for(let i=0;i<n;i++){ const u=i*3, v=(i+1)%n*3; x0=Math.min(x0,A[u]);x1=Math.max(x1,A[u]);z0=Math.min(z0,A[u+2]);z1=Math.max(z1,A[u+2]); ar+=A[u]*A[v+2]-A[v]*A[u+2];
        const L=Math.max(Math.abs(A[v]-A[u]),Math.abs(A[v+2]-A[u+2])), s=Math.min(4000,Math.ceil(L/(C*0.6))); for(let q=0;q<=s;q++){ const f=s?q/s:0; roomMark(Math.floor((A[u]+(A[v]-A[u])*f-R.X0)/C), Math.floor((A[u+2]+(A[v+2]-A[u+2])*f-R.Z0)/C)); } }
      if(Math.abs(ar)<2*C*C) return;   // (a wall is a line from above; a table top or a platform is filled in)
      const sg=Math.sign(ar); for(let j=Math.max(0,Math.floor((z0-R.Z0)/C));j<=Math.min(R.nz-1,(z1-R.Z0)/C);j++) for(let i=Math.max(0,Math.floor((x0-R.X0)/C));i<=Math.min(R.nx-1,(x1-R.X0)/C);i++){ const x=R.X0+(i+.5)*C, z=R.Z0+(j+.5)*C; let ok=true; for(let k=0;k<n&&ok;k++){ const u=k*3, v=(k+1)%n*3; if(((A[v]-A[u])*(z-A[u+2])-(A[v+2]-A[u+2])*(x-A[u]))*sg<0) ok=false; } if(ok) roomMark(i,j); } };
    const model=(geo,M)=>{ const e=M.elements, bb=geo.boundingBox||(geo.computeBoundingBox(),geo.boundingBox), hx=(bb.max.x-bb.min.x)/2, hy=(bb.max.y-bb.min.y)/2, hz=(bb.max.z-bb.min.z)/2, mx=(bb.max.x+bb.min.x)/2, my=(bb.max.y+bb.min.y)/2, mz=(bb.max.z+bb.min.z)/2;
      const x=e[0]*mx+e[4]*my+e[8]*mz+e[12], y=e[1]*mx+e[5]*my+e[9]*mz+e[13], z=e[2]*mx+e[6]*my+e[10]*mz+e[14], rx=Math.abs(e[0])*hx+Math.abs(e[4])*hy+Math.abs(e[8])*hz, ry=Math.abs(e[1])*hx+Math.abs(e[5])*hy+Math.abs(e[9])*hz, rz=Math.abs(e[2])*hx+Math.abs(e[6])*hy+Math.abs(e[10])*hz;
      if(!(rx>=0) || x+rx<R.X0 || x-rx>X1 || z+rz<R.Z0 || z-rz>Z1 || y+ry<-8 || y-ry>MAP.DECK_Y+HI) return; if(rx<150 && rz<150){ const g=roomY(x,z); if(rx<30 && rz<30 && (y+ry<g+LO-4 || y-ry>g+HI+4)) return; if(z-rz>MAP.BW_Z1+900 && !onPier(x,z)) return; }
      const p=geo.attributes.position, a=p.array, st=p.isInterleavedBufferAttribute ? 0 : p.itemSize, I=geo.index&&geo.index.array, n=I?I.length:p.count; if(!st) return; const V=R._v&&R._v.length>=p.count*3 ? R._v : (R._v=new Float32Array(p.count*3));
      for(let i=0;i<p.count;i++){ const X=a[i*st], Y=a[i*st+1], Z=a[i*st+2]; V[i*3]=e[0]*X+e[4]*Y+e[8]*Z+e[12]; V[i*3+1]=e[1]*X+e[5]*Y+e[9]*Z+e[13]; V[i*3+2]=e[2]*X+e[6]*Y+e[10]*Z+e[14]; }
      for(let i=0;i<n;i+=3){ const u=(I?I[i]:i)*3, v=(I?I[i+1]:i+1)*3, w=(I?I[i+2]:i+2)*3, y0=V[u+1], y1=V[v+1], y2=V[w+1]; if(y0>71&&y1>71&&y2>71 || y0<-8&&y1<-8&&y2<-8) continue; tri(V[u],y0,V[u+2],V[v],y1,V[v+2],V[w],y2,V[w+2]); } };
    const walk=o=>{ if(!o.visible || ROOM_OUT.test(o.name)) return; if(o.isMesh && !o.geometry.isInstancedBufferGeometry && !ROOM_SKIP.test(o.name) && !o.material.transparent){
        if(o.isInstancedMesh){ const inst=new T.Matrix4(); for(let i=0;i<o.count;i++){ inst.fromArray(o.instanceMatrix.array,i*16); model(o.geometry, m4.multiplyMatrices(o.matrixWorld,inst)); } } else model(o.geometry,o.matrixWorld); }
      for(const c of o.children) walk(c); };
    W.root.updateMatrixWorld(true); walk(W.root); R._v=null;
    // the story's own people (e4_cast.js: drawn like the crowd, so the models above do not hold them): the ground each one stands or sits on
    castStand().forEach(([x,y,z,r])=>{ if(Math.abs(y-roomY(x,z))<20) for(let a=-r;a<=r;a+=C) for(let b=-r;b<=r;b+=C) if(a*a+b*b<=r*r) roomMark(Math.floor((x+a-R.X0)/C),Math.floor((z+b-R.Z0)/C)); });
    // the inside of whatever is as high as a house, off the sand (its walls are marked already: only squares with a roof all round)
    const tall=(x,z)=>hfSolid(x,z)>MAP.DECK_Y+30; for(let j=0;j<R.nz;j+=3) for(let i=0;i<R.nx;i+=3){ const x=R.X0+i*C+6, z=R.Z0+j*C+6; if(z>MAP.BW_Z1 && !onPier(x,z) || !tall(x,z) || !tall(x-12,z) || !tall(x+12,z) || !tall(x,z-12) || !tall(x,z+12)) continue; for(let a=0;a<3;a++) for(let b=0;b<3;b++) roomMark(i+a,j+b); }
    // what goes round: under the lowest cars of the wheel, and the whole of the carousel
    const patch=(x0,x1,z0,z1,ok)=>{ for(let x=x0;x<=x1;x+=C) for(let z=z0;z<=z1;z+=C) if(!ok || ok(x,z)) roomMark(Math.floor((x-R.X0)/C),Math.floor((z-R.Z0)/C)); };
    if(W.wheelAt){ const [x,,z]=W.wheelAt; patch(x-140,x+140,z-32,z+32); } if(W.carouselAt){ const [x,,z]=W.carouselAt; patch(x-134,x+134,z-134,z+134,(a,b)=>Math.hypot(a-x,b-z)<134); }
    if(W.horseRig){ const h=W.horseRig; patch(h.tx+104,h.tx+144,h.tankZ-20,h.foot[2]+20); patch(h.tx-22,h.tx+144,h.zf,h.foot[2]+20); patch(h.tx+50,h.tx+104,h.tankZ-20,h.tz+10); }   // (the way the diving horse walks back)
    // the roadway of the three avenues: people keep to the pavements, and the traffic to the road
    for(const av of [MAP.PACIFIC,MAP.ATLANTIC,MAP.ARCTIC]) for(let z=av-MAP.AVE_W/2;z<=av+MAP.AVE_W/2;z+=C) for(let i=0;i<R.nx;i++){ const d=R.X0+(i+.5)*C, q=Math.abs(d-Math.round(d/MAP.STREET)*MAP.STREET); if(q>46 && q<72) continue; roomMark(i,Math.floor((z-R.Z0)/C)); }   // (but where the crossings are painted)
    R.ms=Math.round(performance.now()-t0); }
  // the free stretches of a lane (along x, or along z), c its middle, w half its width, from a to b
  function roomRuns(alongX, a, b, c, w, sand){ const R=ROOM, C=R.C, out=[]; let s=null; const A0=alongX?R.X0:R.Z0, B0=alongX?R.Z0:R.X0, n=alongX?R.nx:R.nz, m=alongX?R.nz:R.nx, k0=Math.floor((c-w-B0)/C), k1=Math.floor((c+w-B0)/C); if(k0<0 || k1>=m) return out;
    for(let i=Math.max(0,Math.floor((a-A0)/C)), e=Math.min(n-1,Math.floor((b-A0)/C));i<=e+1;i++){ let hit=i>e || sand && alongX && !!onPier(A0+i*C+2,c); for(let k=k0;k<=k1&&!hit;k++){ const q=alongX ? k*R.nx+i : i*R.nx+k; if(R.g[q>>3]>>(q&7)&1) hit=true; }
      if(!hit){ if(s==null) s=Math.max(a,A0+i*C); } else if(s!=null){ out.push([s,Math.min(b,A0+i*C)]); s=null; } } return out; }
  // somebody's new place, for the page and for the picture
  function roomPut(r){ for(const [g,i] of [[r.gA,r.gi],[r.sA,r.si]]){ if(!g) continue; const P=g.getAttribute('aPose'), M=g.getAttribute('aMove'), f=M.array[i*4+3]%1; P.array.set([r.x,r.z,r.hd,r.y],i*4); M.array.set([r.L,paceOf(r),r.ph,r.pose+f],i*4); P.needsUpdate=M.needsUpdate=true; } }
  function roomFit(){ const t0=performance.now(), keep=rnd, S=ROOM.stat={tried:0, lane:0, short:0, moved:0, stood:0, nudged:0, left:0}; rnd=bwRnd(0x900F+(+W.era||2027)); const A=MAP, moved=new Set();
    const TR=W.trams && W.trams[0], LANES={bw:[A.BW_Z0+26,A.BW_Z1-24], chair:[NOW()?70:150,NOW()?236:236]}, REACH={town:26, shore:48, pier:150};
    // those who walk: one alone, a company, or a rolling chair with its two riders and the one who pushes
    const units=[], seen=new Set(), chairs=new Map(), ck=ph=>Math.round(ph*1e6); for(const r of PPL.rec) if(r.where==='chair'){ const k=ck(r.ph); (chairs.get(k)||(chairs.set(k,[]),chairs.get(k))).push(r); }
    for(const L of chairs.values()) units.push({m:L, chair:(W.chairs||[]).find(c=>ck(c.ph)===ck(L[0].ph)), where:'chair'});
    for(const r of PPL.rec){ if(r.where==='chair' || r.where==='ride' || r.where==='surf' || !(r.L>0.5) || !r.gA || seen.has(r)) continue; const m=r.grp ? r.grp.m : [r]; for(const q of m) seen.add(q); units.push({m, where:r.where}); }
    const set=(U,x,z,hd,L)=>{ for(const r of U.m){ if(!r.h0) r.h0=[r.x,r.z,r.off?r.off[1]:0,r.y]; r.x=x; r.z=z; r.hd=hd; r.L=L; if(!(L>0.5) && r.pose===1){ r.pose=0; if(r.grp) r.grp.still=true; } if(r.where==='shore') r.y=sandY(x,z); roomPut(r); moved.add(r); } if(U.chair) Object.assign(U.chair,{x,z,hd,L}); };
    for(const U of units){ S.tried++; const r=U.m[0], alongX=Math.abs(Math.sin(r.hd))>0.5, dir=alongX ? Math.sign(Math.sin(r.hd)) : Math.sign(Math.cos(r.hd)), p0=alongX?r.x:r.z, c0=alongX?r.z:r.x;
      const wide=()=>U.chair ? 6+17 : 0.5+Math.max(...U.m.map(q=>Math.hypot(q.off[0],Math.abs(q.off[1])+6)+4.8*(q.sc||1))), long=()=>U.chair ? 42 : Math.max(...U.m.map(q=>Math.max(6+Math.abs(q.off[0]), Math.hypot(q.off[0],Math.abs(q.off[1])+6)-3)));   // (they turn in a half circle, and whoever is on the outside swings wide)
      let w=wide(), e=long(); const pp=U.where==='pier' ? onPier(r.x,Math.max(r.z,A.BW_Z1+5)) : null;   // (whose pier it is: beside it nothing is marked, and nothing is there to stand on)
      // (the lanes of the little trams: people step out of a tram's way (tramPart), a rolling chair cannot)
      const lane=(c,x0)=>{ if(U.chair && TR && c>81 && c<223 && x0+r.L>TR.x0-90 && x0-r.L<TR.x0+TR.L+90) return null; const a=dir>0?x0:x0-r.L, lo=pp ? (alongX ? pp.x-pp.w/2+6 : A.BW_Z1+4) : -1e9, hi=pp ? (alongX ? pp.x+pp.w/2-6 : pp.z1-6) : 1e9; if(pp && (alongX ? c-w<A.BW_Z1+4 || c+w>pp.z1-6 : Math.abs(c-pp.x)+w>pp.w/2-6)) return null; const runs=roomRuns(alongX, Math.max(lo,a-e), Math.min(hi,a+r.L+e), c, w, U.where==='shore'); let best=null; for(const q of runs) if(!best || q[1]-q[0]>best[1]-best[0]) best=q; return best && best[1]-best[0]-2*e>0 ? [best[0]+e, best[1]-e] : null; };
      const swing=(c,q)=>{ if(!U.chair) return q; const ok=E=>{ const n=roomRuns(alongX,E-50,E+50,c,47); return n.length===1 && n[0][1]-n[0][0]>=99; }; let [a,b]=q, k=0; while(b-a>160 && k++<14 && !ok(a+9)) a+=20; k=0; while(b-a>160 && k++<14 && !ok(b-9)) b-=20; return [a,b]; };
      const take=(c,q)=>{ q=swing(c,q); const L=Math.min(r.L, q[1]-q[0]), s=dir>0 ? clamp(p0,q[0],q[1]-L) : clamp(p0,q[0]+L,q[1]); set(U, alongX?s:c, alongX?c:s, r.hd, L); };
      const own=lane(c0,p0), full=q=>q && q[1]-q[0]>=r.L-1; if(full(own)){ if(U.chair) take(c0,own); continue; }
      let best=own ? [c0,own,(own[1]-own[0])*0.8] : null; const road=U.where==='town' && !alongX ? Math.round(c0/A.STREET)*A.STREET : null;   // (up a side street: on its pavement, not in the road)
      const offer=(c,k)=>{ if(road!=null && Math.abs(c-road)<47) return false; const q=lane(c,p0); if(!q) return false; const v=(q[1]-q[0])*k; if(!best || v>best[2]) best=[c,q,v]; return full(q); };
      const B=LANES[U.where]; let ok=false;
      const look=()=>{ if(B){ for(let k=0;k<36 && !ok;k++) ok=offer(R1(B[0],B[1]),1); } else { const D=REACH[U.where]||30; for(let d=4;d<=D && !ok;d+=4) ok=offer(c0+d,1-d/400) || offer(c0-d,1-d/400); } }; look();
      if(!ok && (!best || best[1][1]-best[1][0]<Math.min(r.L*0.6,140)) && U.m.length>1 && !U.chair && U.where==='town'){ // (a narrow pavement: one behind the other)
        U.m.forEach((q,k)=>{ if(!q.h0) q.h0=[q.x,q.z,q.off[1],q.y]; if(k){ q.off=[-13*k, q.off[1]<0?-1.2:1.2]; pplOffPut(q); } }); w=wide(); e=long(); best=null; const q=lane(c0,p0); if(full(q)){ take(c0,q); S.lane++; continue; } if(q) best=[c0,q,q[1]-q[0]]; look(); }
      const least=Math.min(r.L, U.chair ? 200 : 90); if(best && best[1][1]-best[1][0]>=least-1){ if(ok) S.lane++; else S.short++; take(best[0],best[1]); continue; }
      // no walk to be had near there: another place of the same kind
      let done=false; const pr=onPier(r.x,Math.max(r.z,A.BW_Z1+5)), pier=U.where==='pier' && pr;
      for(let k=0;k<140 && !done;k++){ const ax=U.where==='pier' ? rnd()<0.5 : alongX, L=Math.max(70, r.L*(1-k/140)*R1(0.4,1)), st=U.where==='town' && !alongX;   // (st: up a side street, another one near by)
        const x=pier ? pier.x+R1(-pier.w/2+16,pier.w/2-16) : st ? (Math.round(r.x/A.STREET)+RI(-3,3))*A.STREET+(rnd()<0.5?-1:1)*R1(48,64) : r.x+R1(-700,700), z=pier ? R1(A.BW_Z1+16,pier.z1-30) : B ? R1(B[0],B[1]) : st ? R1(A.ARCTIC+80,-180) : U.where==='shore' ? shoreZ(x)-shoreZ(r.x)+r.z : U.where==='town' ? r.z+R1(-6,14)*Math.sign(r.z-[A.PACIFIC,A.ATLANTIC,A.ARCTIC].reduce((p,q)=>Math.abs(q-r.z)<Math.abs(p-r.z)?q:p)) : r.z;
        if(pier && (Math.floor(x/2600)!==Math.floor(r.x/2600) || (ax ? x-e<pier.x-pier.w/2+6 || x+L+e>pier.x+pier.w/2-6 : Math.abs(x-pier.x)+w>pier.w/2-6))) continue; const a=ax?x:z, runs=roomRuns(ax, a-e, a+L+e, ax?z:x, w, U.where==='shore'); if(runs.length!==1 || runs[0][1]-runs[0][0]<L+2*e-1) continue; if(!pier && !B && U.where!=='shore' && roomY(x,z)!==roomY(r.x,r.z)) continue;
        const back=rnd()<0.5; set(U, ax&&back?x+L:x, !ax&&back?z+L:z, ax ? (back?-Math.PI/2:Math.PI/2) : (back?Math.PI:0), L); done=true; S.moved++; }
      if(done || U.chair){ if(!done) S.left++; continue; }
      for(let k=0;k<160 && !done;k++){ const x=pier ? pier.x+R1(-pier.w/2+14,pier.w/2-14) : r.x+R1(-60,60)*(1+k/20), z=pier ? R1(A.BW_Z1+14,pier.z1-20) : r.z+(B?R1(-60,60):R1(-14,14)), hd=pier||B ? R1(-0.6,0.6) : r.z<0 ? Math.PI*R1(-1,1) : r.hd; if(pier && Math.floor(x/2600)!==Math.floor(r.x/2600) || roomY(x,z)!==roomY(r.x,r.z)) continue;
        if(U.m.every(q=>(!pier || Math.abs(x+Math.sin(hd)*q.off[0]+Math.cos(hd)*q.off[1]-pier.x)<pier.w/2-8) && roomFor(x+Math.sin(hd)*q.off[0]+Math.cos(hd)*q.off[1], z+Math.cos(hd)*q.off[0]-Math.sin(hd)*q.off[1], k<120 ? 9 : 5.5))){ set(U,x,z,hd,0); done=true; S.stood++; } }
      if(!done) S.left++; }
    // those who stand: a step or two to where there is room
    for(const r of PPL.rec){ if(r.L>0.5 || !r.gA || r.stall || moved.has(r) || r.pose===2 || r.pose===4 || r.pose===6 || r.where==='stand' || r.where==='chair' || r.where==='ride') continue; const R=r.pose===7 ? 4 : 5; if(roomFor(r.x,r.z,R)) continue; const y=roomY(r.x,r.z); let best=null;
      for(let d=4;d<=80 && !best;d+=4) for(let k=0;k<12 && !best;k++){ const a=r.where==='rail' ? (k%2 ? 0 : Math.PI) : r.ph*6.28+k*0.5236, x=r.x+Math.cos(a)*d, z=r.z+Math.sin(a)*d; if(r.where==='rail' && k>1) break; if(Math.abs(roomY(x,z)-y)<4 && !(r.where==='pier' && !onPier(x,z)) && roomFor(x,z,R)) best=[x,z]; }
      if(!best){ S.left++; continue; } r.h0=[r.x,r.z,r.off[1],r.y]; if(r.where==='beach' || r.where==='surf') r.y+=roomY(best[0],best[1])-y; r.x=best[0]; r.z=best[1]; roomPut(r); moved.add(r); S.nudged++; }
    // and two who stand do not stand in one another: one of them goes a step or two along
    { const C=40, H=new Map(), at=(x,z)=>H.get(Math.floor(x/C)+','+Math.floor(z/C)), o={}, put=(r,x,z)=>{ const k=Math.floor(x/C)+','+Math.floor(z/C); (H.get(k)||(H.set(k,[]),H.get(k))).push([r,x,z]); }, near=(r,x,z,d)=>{ for(let i=-1;i<2;i++) for(let j=-1;j<2;j++) for(const q of at(x+i*C,z+j*C)||[]) if(q[0]!==r && !(r.grp && q[0].grp===r.grp) && Math.hypot(q[1]-x,q[2]-z)<d*0.5*((r.sc||1)+(q[0].sc||1))) return true; return false; };
      const up=PPL.rec.filter(r=>!(r.L>0.5) && r.gA && r.pose!==4 && r.pose!==6 && r.where!=='stand' && r.where!=='chair' && r.where!=='ride' && r.where!=='surf'), free=r=>!r.stall && !r.play && (r.pose===0 || r.pose===3) && !(r.grp && r.grp.m) && !r.off[0] && !r.off[1]; for(const r of up) if(!free(r)){ pplPos(r,o); put(r,o.x,o.z); }
      for(const r of up){ if(!free(r)) continue; if(near(r,r.x,r.z,14)){ const y=roomY(r.x,r.z); let b=null; for(let d=3;d<=90 && b==null;d+=3) for(const s of [1,-1]){ const x=r.x+s*d; if(Math.abs(roomY(x,r.z)-y)<2 && roomFor(x,r.z,5) && !near(r,x,r.z,14)){ b=x; break; } } if(b!=null){ if(!r.h0) r.h0=[r.x,r.z,r.off[1],r.y]; r.x=b; if(r.where==='beach') r.y+=roomY(b,r.z)-y; roomPut(r); moved.add(r); S.apart=(S.apart||0)+1; } } put(r,r.x,r.z); } }
    // whoever is drawn by the stretch of shore: its round of sight takes in where they have gone
    const far=new Map(); for(const r of moved){ const k=Math.floor(r.h0[0]/2600), d=Math.hypot(r.x-r.h0[0],r.z-r.h0[1]); far.set(k,Math.max(far.get(k)||0,d)); }
    for(const m of PPL.meshes){ const q=/(?:ppl-\w+:|pplsh-)(-?\d+)/.exec(m.name), b=m.geometry.boundingSphere; if(q && b && far.get(+q[1])) b.radius+=far.get(+q[1])+20; }
    rnd=keep; S.ms=Math.round(performance.now()-t0); W.stats.room=Object.assign({map:ROOM.ms},S); }
