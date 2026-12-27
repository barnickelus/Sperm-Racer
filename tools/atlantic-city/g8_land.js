
  // ---------- THE LAND AROUND THE TOWN ----------
  // The rest of the island past Lucy (Margate, Longport at its point) and past the Inlet's end; the city's north side
  // behind Arctic Avenue down to the bay; the meadows and their channels; Brigantine across the Inlet; the mainland's towns
  // along the Shore Road and the rail lines. From real map data (g8_landdata: ACLAND, made by make_land.py), set out in the
  // game's units around the game's own town, which is cut out of it. Built up as it was in 1927 (from the 1930 census and
  // the histories: Margate about a third of today, Longport a few hundred souls, Brigantine a street grid and a few
  // cottages by its new bridge, the mainland villages strung along the Shore Road) or as it is today.
  // Its ground is a grid of cells (LAND): the town's ground (baseAt) asks it wherever it would otherwise be sea, and what
  // stands on it (a house, a tree, a hangar) is in it too, so a bird can stand on a Brigantine roof or in the meadows.
  // Nothing here uses the town's own dice (rnd): the town is laid out exactly as it always was.
  const LAND={ on:false, C:32, X0:0, Z0:0, nx:0, nz:0, k:null, top:null, d:null, occ:null, west:0, polys:null };
  const LK_WATER=0, LK_DRY=1, LK_BEACH=2, LK_MARSH=3, LK_DECK=4, LK_WOOD=8;
  const LY_DRY=28, LY_MARSH=3;
  function ldRing(r){ const out=[]; let x=0, z=0; for(let i=0;i<r.length;i+=2){ x+=r[i]; z+=r[i+1]; out.push(x,z); } return out; }
  function landCell(x,z){ const i=Math.floor((x-LAND.X0)/LAND.C), j=Math.floor((z-LAND.Z0)/LAND.C); return (i<0||j<0||i>=LAND.nx||j>=LAND.nz) ? -1 : j*LAND.nx+i; }
  function landKind(x,z){ const q=landCell(x,z); return q<0 ? 0 : LAND.k[q]&7; }
  // how far a point is from open water (units, smoothed): the beach slopes up from the waterline by it
  function landDist(x,z){ const C=LAND.C, fx=(x-LAND.X0)/C-0.5, fz=(z-LAND.Z0)/C-0.5, i=Math.floor(fx), j=Math.floor(fz), tx=fx-i, tz=fz-j, nx=LAND.nx, nz=LAND.nz;
    const g=(a,b)=>LAND.d[clamp(b,0,nz-1)*nx+clamp(a,0,nx-1)];
    return C/3*lerp(lerp(g(i,j),g(i+1,j),tx), lerp(g(i,j+1),g(i+1,j+1),tx), tz); }
  const beachY=(x,z)=>2+14*sm(0,700,landDist(x,z));
  // the ground out there, where the town's own would be sea: fills B and says so
  function landBase(x,z,B){ if(!LAND.on) return false; const q=landCell(x,z); if(q<0) return false; const k=LAND.k[q]&7;
    if(k===LK_DRY){ B.y=LY_DRY; B.k='town'; return true; }
    if(k===LK_BEACH){ B.y=beachY(x,z); B.k='sand'; return true; }
    if(k===LK_MARSH){ B.y=LY_MARSH; B.k='marsh'; return true; }
    if(k===LK_DECK){ B.y=MAP.DECK_Y; B.k='deck'; return true; }
    return false; }
  // the top of whatever stands out there (0 for nothing)
  // what is taken already, while the land is laid out (streets, houses, the field): a finer grid, let go after the build
  function occCell(x,z){ const i=Math.floor((x-LAND.X0)*2/LAND.C), j=Math.floor((z-LAND.Z0)*2/LAND.C), n=LAND.nx*2; return (i<0||j<0||i>=n||j>=LAND.nz*2) ? -1 : j*n+i; }
  function occDisc(x,z,r,v){ for(let zz=-r; zz<=r+0.1; zz+=8) for(let xx=-r; xx<=r+0.1; xx+=8){ if(xx*xx+zz*zz>r*r+1) continue; const q=occCell(x+xx,z+zz); if(q>=0 && !LAND.occ[q]) LAND.occ[q]=v; } }
  function landTop(x,z){ if(!LAND.on) return 0; const q=landCell(x,z); return q<0 ? 0 : LAND.top[q]; }
  function landTopBox(x0,x1,z0,z1,top){ const C=LAND.C;
    for(let z=Math.min(z0,z1); z<=Math.max(z0,z1)+C*0.5; z+=C*0.5) for(let x=Math.min(x0,x1); x<=Math.max(x0,x1)+C*0.5; x+=C*0.5){
      const q=landCell(Math.min(x,Math.max(x0,x1)), Math.min(z,Math.max(z0,z1))); if(q>=0 && top>LAND.top[q]) LAND.top[q]=Math.min(65000,top); } }
  function landTopDisc(cx,cz,r,top){ landTopBox(cx-r*0.8,cx+r*0.8,cz-r*0.8,cz+r*0.8,top); }
  // the town's own ground (its blocks and its sand): never open water, wherever the land's cells say so
  const townGround=(x,z)=>x>=MAP.X0+300 && x<=MAP.INLET_X+120 && z>=MAP.BAY_Z-120 && z<=shoreZ(x);
  // a point in a polygon (its rings, even-odd), and how far it is from the nearest edge
  function ldInside(P,x,z){ let c=false; for(const r of P){ const n=r.length/2; for(let i=0,j=n-1;i<n;j=i++){ const xi=r[i*2], zi=r[i*2+1], xj=r[j*2], zj=r[j*2+1];
    if((zi>z)!==(zj>z) && x<(xj-xi)*(z-zi)/(zj-zi)+xi) c=!c; } } return c; }
  function ldEdgeDist(P,x,z){ let m=1e9; for(const r of P){ const n=r.length/2; for(let i=0,j=n-1;i<n;j=i++){ const ax=r[j*2], az=r[j*2+1], bx=r[i*2], bz=r[i*2+1], dx=bx-ax, dz=bz-az, L=dx*dx+dz*dz;
    const t=L>0 ? clamp(((x-ax)*dx+(z-az)*dz)/L,0,1) : 0, ex=ax+dx*t-x, ez=az+dz*t-z; m=Math.min(m, ex*ex+ez*ez); } } return Math.sqrt(m); }

  // ---------- the cells: what the ground is, cell by cell (painted on a canvas and read back), and the distance to water ----------
  function landCells(){
    const A=ACLAND, C=LAND.C, dec=L=>L.map(p=>p.map(ldRing));
    const wall=L=>{ for(const p of L) for(const r of p) for(let i=0;i<r.length;i+=2) if(r[i]>MAP.INLET_X && r[i]<7110 && r[i+1]>-1600 && r[i+1]<0) r[i]=MAP.INLET_X; return L; };   // (the slivers of the map's ground in front of the sea wall: the water comes up to it)
    const P=LAND.polys={ dry:wall(dec(A.dry)), beach:dec(A.beach).filter(p=>!p.every(r=>r.every((v,i)=>i%2 ? v>-1600 && v<0 : v>MAP.INLET_X-1 && v<7110))), marsh:dec(A.marsh), wood:dec(A.wood) };
    // Bader Field: the city's flying field on the meadows behind Chelsea (opened 1919; closed 2006), on its own made ground
    const bd=A.spots.bader; if(bd){ const bx0=bd[0]-780, bx1=bd[0]+900, bz0=-4700, bz1=MAP.BAY_Z-126; P.dry.push([[bx0,bz0, bx1,bz0, bx1,bz1, bx0,bz1]]); LAND.bader=[(bx0+bx1)/2,(bz0+bz1)/2]; LAND.baderBox=[bx0,bx1,bz0,bz1]; }
    let x0=1e9, x1=-1e9, z0=1e9, z1=-1e9;
    for(const k in P) for(const p of P[k]) for(const r of p) for(let i=0;i<r.length;i+=2){ x0=Math.min(x0,r[i]); x1=Math.max(x1,r[i]); z0=Math.min(z0,r[i+1]); z1=Math.max(z1,r[i+1]); }
    LAND.X0=Math.floor(x0/C)*C-4*C; LAND.Z0=Math.floor(z0/C)*C-4*C; LAND.nx=Math.ceil((x1-LAND.X0)/C)+4; LAND.nz=Math.ceil((z1-LAND.Z0)/C)+4;
    LAND.ext=[x0,x1,z0,z1];
    const nx=LAND.nx, nz=LAND.nz, n=nx*nz, cv=document.createElement('canvas'); cv.width=nx; cv.height=nz; const g=cv.getContext('2d', {willReadFrequently:true});
    const fill=(L,col)=>{ g.fillStyle=col; for(const p of L){ g.beginPath(); for(const r of p){ for(let i=0;i<r.length;i+=2){ const px=(r[i]-LAND.X0)/C, pz=(r[i+1]-LAND.Z0)/C; if(i) g.lineTo(px,pz); else g.moveTo(px,pz); } g.closePath(); } g.fill('evenodd'); } };
    g.fillStyle='#000'; g.fillRect(0,0,nx,nz); fill(P.marsh,'#0000ff'); fill(P.dry,'#ff0000'); fill(P.beach,'#00ff00');
    // (a cell on the seam between two kinds is partly each: it is land if it is mostly painted, and the kind it has most of)
    let D=g.getImageData(0,0,nx,nz).data; const K=LAND.k=new Uint8Array(n);
    for(let q=0;q<n;q++){ const r=D[q*4], gg=D[q*4+1], b=D[q*4+2]; K[q]=r+gg+b<110 ? LK_WATER : gg>=r && gg>=b ? LK_BEACH : r>=b ? LK_DRY : LK_MARSH; }
    g.fillStyle='#000'; g.fillRect(0,0,nx,nz); fill(P.wood,'#ff0000'); D=g.getImageData(0,0,nx,nz).data;
    for(let q=0;q<n;q++) if(D[q*4]>127 && K[q]===LK_DRY) K[q]|=LK_WOOD;
    LAND.top=new Uint16Array(n); LAND.occ=new Uint8Array(n*4);
    if(LAND.baderBox){ const [a,b,c,d]=LAND.baderBox; for(let z=c; z<=d; z+=C*0.25) for(let x=a; x<=b; x+=C*0.25){ const q=occCell(x,z); if(q>=0) LAND.occ[q]=3; } }   // (the field: no street, no house)
    // the distance to open water, in thirds of a cell (a chamfer: two sweeps)
    const DD=LAND.d=new Uint16Array(n);
    for(let j=0;j<nz;j++) for(let i=0;i<nx;i++){ const q=j*nx+i, x=LAND.X0+(i+0.5)*C, z=LAND.Z0+(j+0.5)*C; DD[q]=(K[q]===LK_WATER && !townGround(x,z)) ? 0 : 60000; }
    for(let j=0;j<nz;j++) for(let i=0;i<nx;i++){ const q=j*nx+i; let d=DD[q]; if(!d) continue;
      if(i>0) d=Math.min(d,DD[q-1]+3); if(j>0){ d=Math.min(d,DD[q-nx]+3); if(i>0) d=Math.min(d,DD[q-nx-1]+4); if(i<nx-1) d=Math.min(d,DD[q-nx+1]+4); } DD[q]=d; }
    for(let j=nz-1;j>=0;j--) for(let i=nx-1;i>=0;i--){ const q=j*nx+i; let d=DD[q]; if(!d) continue;
      if(i<nx-1) d=Math.min(d,DD[q+1]+3); if(j<nz-1){ d=Math.min(d,DD[q+nx]+3); if(i<nx-1) d=Math.min(d,DD[q+nx+1]+4); if(i>0) d=Math.min(d,DD[q+nx-1]+4); } DD[q]=d; }
  }

  // ---------- the ground's surfaces: the tops (cut into triangles) and a bank down each edge into the water ----------
  function ldSurface(L, yAt, o){
    const pos=[], V2=T.Vector2, BOT=-6;
    for(const P of L){
      const rings=P.map(r=>{ const a=[]; for(let i=0;i<r.length;i+=2) a.push(new V2(r[i], r[i+1])); return a; });
      const holes=rings.slice(1);
      if(o.steiner){ let bx0=1e9,bx1=-1e9,bz0=1e9,bz1=-1e9; const r=P[0]; for(let i=0;i<r.length;i+=2){ bx0=Math.min(bx0,r[i]); bx1=Math.max(bx1,r[i]); bz0=Math.min(bz0,r[i+1]); bz1=Math.max(bz1,r[i+1]); }
        const S=o.steiner; for(let z=bz0+S*0.5; z<bz1; z+=S) for(let x=bx0+S*0.5; x<bx1; x+=S){ const jx=x+(ldHash(x,z)-0.5)*S*0.4, jz=z+(ldHash(z,x)-0.5)*S*0.4;
          if(ldInside(P,jx,jz) && ldEdgeDist(P,jx,jz)>S*0.3) holes.push([new V2(jx,jz)]); } }
      let tris; try{ tris=T.ShapeUtils.triangulateShape(rings[0], holes); }catch(e){ continue; }
      const V=[].concat(rings[0], ...holes);
      for(const t of tris){ const a=V[t[0]], b=V[t[1]], c=V[t[2]]; if(!a||!b||!c) continue;
        const up=(b.y-a.y)*(c.x-a.x)-(b.x-a.x)*(c.y-a.y)>0;   // (its face to the sky)
        const Q=up?[a,b,c]:[a,c,b]; for(const p of Q) pos.push(p.x, yAt(p.x,p.y), p.y); }
      // the banks: each edge down to under the water, faced away from the land
      for(const r of P){ const n=r.length/2; if(n<3) continue;
        let vote=0; for(let s=0;s<Math.min(n,7);s++){ const i=Math.floor(s*n/Math.min(n,7)), j=(i+1)%n, ax=r[i*2], az=r[i*2+1], dx=r[j*2]-ax, dz=r[j*2+1]-az, l=Math.hypot(dx,dz)||1;
          vote+=ldInside(P, ax+dx*0.5+dz/l*4, az+dz*0.5-dx/l*4) ? -1 : 1; }
        const side=vote>=0?1:-1;   // (1: the right of each edge, walking it, is outside)
        for(let i=0;i<n;i++){ const j=(i+1)%n, ax=r[i*2], az=r[i*2+1], bx=r[j*2], bz=r[j*2+1], ya=yAt(ax,az), yb=yAt(bx,bz);
          if(ya<=BOT+1 && yb<=BOT+1) continue;
          // (the quad a-top, b-top, b-bottom, a-bottom, wound so that its face looks out: so wound, it faces (dz, -dx))
          if(side>0) pos.push(ax,ya,az, bx,yb,bz, bx,BOT,bz,  ax,ya,az, bx,BOT,bz, ax,BOT,az);
          else pos.push(ax,ya,az, bx,BOT,bz, bx,yb,bz,  ax,ya,az, ax,BOT,az, bx,BOT,bz); } }
    }
    const g=new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos,3)); g.computeVertexNormals(); g.computeBoundingSphere();
    const m=new T.Mesh(g, mat({key:o.key, frag:o.frag})); m.name='acw-land-'+o.key; add(m); return m;
  }
  const ldHash=(a,b)=>{ const s=Math.sin(a*12.9898+b*78.233)*43758.5453; return s-Math.floor(s); };

  // ---------- the streets: a ribbon each, on the ground, on a causeway over the meadows, a bridge over a channel ----------
  function ldGroundY(x,z){ const k=landKind(x,z); return k===LK_DRY?LY_DRY : k===LK_BEACH?beachY(x,z) : k===LK_MARSH?LY_MARSH : k===LK_DECK?MAP.DECK_Y : 0; }
  function ldRibbon(pos, col, pts, w, yAt, c, lift){
    for(let i=0;i+3<pts.length;i+=2){ const ax=pts[i], az=pts[i+1], bx=pts[i+2], bz=pts[i+3], dx=bx-ax, dz=bz-az, l=Math.hypot(dx,dz); if(l<1) continue;
      const nx=-dz/l*w/2, nz=dx/l*w/2, ya=yAt(ax,az)+lift, yb=yAt(bx,bz)+lift;
      pos.push(ax+nx,ya,az+nz, bx+nx,yb,bz+nz, bx-nx,yb,bz-nz,  ax+nx,ya,az+nz, bx-nx,yb,bz-nz, ax-nx,ya,az-nz);
      for(let k=0;k<6;k++) col.push(c.r,c.g,c.b); } }
  function ldFlatMesh(pos, col, key, frag, o){ o=o||{};
    const g=new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos,3)); g.setAttribute('color', new T.Float32BufferAttribute(col,3));
    g.computeVertexNormals(); g.computeBoundingSphere();
    const mt=mat({key, vc:true, frag:frag||'{ }'}); mt.polygonOffset=true; mt.polygonOffsetFactor=o.pf||-2; mt.polygonOffsetUnits=o.pu||-6;
    const m=new T.Mesh(g, mt); m.name='acw-land-'+key; add(m); return m; }
  const ldRoadY=(x,z)=>Math.max(ldGroundY(x,z), 12);   // (over water and the meadows: a causeway, a bridge)
  // which part of the country a point is in: 'city' (the island's north side behind the town), 'west' (Margate past Lucy,
  // Longport), 'brig' (Brigantine), or 'main' (the mainland)
  function ldPart(x,z){ if(x<MAP.X0+300 && z>-4200) return 'west'; if(x>MAP.INLET_X+600) return z>-9800 ? 'brig' : 'main'; if(z>-9200 && x>-7000) return 'city'; return 'main'; }

  function buildLandStreets(){
    const now=NOW(), pos=[], col=[], piles=[], C=new T.Color();
    const COL27=[0,0xc8b896,0xb0a48e,0x948c98,0x5c5866], COLN=[0,0x8a8690,0x7c7884,0x6c6878,0x5c5866];
    for(const s of ACLAND.str){ const c0=s[0], old=c0>=10, c=c0%10, h27=s[1], hn=s[2];
      if(!now && !old && h27===0) continue;
      let pts=ldRing(s.slice(3)); const w=[0,22,30,40,70][c];
      C.setHex((now?COLN:COL27)[c]).convertSRGBToLinear();
      if(LAND.baderBox){ const [a,b,cc,d]=LAND.baderBox, out=(x,z)=>x<a-20||x>b+20||z<cc-20||z>d+20;   // (none across the flying field)
        if(!out(pts[0],pts[1]) || !out(pts[pts.length-2],pts[pts.length-1]) || !out((pts[0]+pts[pts.length-2])/2,(pts[1]+pts[pts.length-1])/2)) continue; }
      ldRibbon(pos, col, pts, w, ldRoadY, C, 1.2);
      // (its ground is taken: no house stands in the road)
      for(let i=0;i+3<pts.length;i+=2){ const ax=pts[i], az=pts[i+1], bx=pts[i+2], bz=pts[i+3], l=Math.hypot(bx-ax,bz-az), n=Math.ceil(l/10);
        for(let k=0;k<=n;k++){ const x=ax+(bx-ax)*k/n, z=az+(bz-az)*k/n; occDisc(x,z,w/2,1);
          if(k<n && (k%4)===0 && ldGroundY(x,z)<6) for(const sd of [-1,1]) piles.push({x:x+(-(bz-az)/l)*sd*(w/2-4), y:-8, z:z+((bx-ax)/l)*sd*(w/2-4), s:6, sy:20.5, c:now?0x9a96a0:BW.WOODD}); } } }
    ldFlatMesh(pos, col, 'lstreet');
    if(piles.length) batch(bwGeo('box'), piles.slice(0, 9000), {key:'pile', chunk:5000, ink:false});
  }

  // ---------- the railways across the meadows: ballast and two rails, on trestles over the water; a train on the main line ----------
  function buildLandRail(){
    const now=NOW(), pos=[], col=[], bents=[], C=new T.Color(), RC=new T.Color(), lines=[];
    C.setHex(0x5a5058).convertSRGBToLinear(); RC.setHex(0xc8c4cc).convertSRGBToLinear();
    const ry=(x,z)=>Math.max(ldGroundY(x,z), 14);
    for(const r of ACLAND.rail){ const live=r[0]===1; if(now && !live) continue;   // (in 1927 every line ran: the two railroads' parallel lines, the trolley to the mainland towns)
      const pts=ldRing(r.slice(1)); lines.push(pts);
      ldRibbon(pos, col, pts, 30, ry, C, 1.6);
      for(const sd of [-1,1]){ const off=[]; for(let i=0;i<pts.length;i+=2){ const j=Math.min(i+2,pts.length-2), k=Math.max(i-2,0), dx=pts[j]-pts[k], dz=pts[j+1]-pts[k+1], l=Math.hypot(dx,dz)||1; off.push(pts[i]-dz/l*7*sd, pts[i+1]+dx/l*7*sd); }
        ldRibbon(pos, col, off, 2.6, ry, RC, 2.6); }
      for(let i=0;i+3<pts.length;i+=2){ const ax=pts[i], az=pts[i+1], bx=pts[i+2], bz=pts[i+3], l=Math.hypot(bx-ax,bz-az), n=Math.ceil(l/70);
        for(let k=0;k<n;k++){ const x=ax+(bx-ax)*k/n, z=az+(bz-az)*k/n; if(ldGroundY(x,z)<6) bents.push({x, y:-8, z, s:34, sy:23.6, sz:5, ry:Math.atan2(bx-ax,bz-az)+Math.PI/2, c:BW.WOODD}); } } }
    ldFlatMesh(pos, col, 'lrail', null, {pf:-3, pu:-8});
    if(bents.length) batch(bwGeo('box'), bents.slice(0, 6000), {key:'pile', chunk:5000, ink:false});
    // the train: the longest line, back and forth (in 1927 the railroads raced each other into town)
    let best=null, bl=0; for(const p of lines){ let l=0; for(let i=0;i+3<p.length;i+=2) l+=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]); if(l>bl){ bl=l; best=p; } }
    if(!best || bl<1500) return;
    const S=[0]; for(let i=0;i+3<best.length;i+=2) S.push(S[S.length-1]+Math.hypot(best[i+2]-best[i],best[i+3]-best[i+1]));
    const at=s=>{ s=clamp(s,0,bl); let i=0; while(i<S.length-2 && S[i+1]<s) i++; const t=(s-S[i])/Math.max(1e-6,S[i+1]-S[i]), ax=best[i*2], az=best[i*2+1], bx=best[i*2+2], bz=best[i*2+3];
      return [ax+(bx-ax)*t, az+(bz-az)*t, Math.atan2(bx-ax,bz-az)]; };
    const cars=[], N=now?4:5;
    for(let i=0;i<N;i++){ const loco=i===0, L=[];
      const body=now ? 0xc8ccd4 : loco ? 0x2a2630 : 0x7a3a34, roof=now ? 0x5a6a8a : 0x3a3440;
      L.push({g:new T.BoxGeometry(30,26,64), m:bwM(0,22,0,1), c:body}); L.push({g:new T.BoxGeometry(32,5,66), m:bwM(0,37,0,1), c:roof});
      if(loco && !now){ L.push({g:new T.CylinderGeometry(4,5,14,8), m:bwM(0,46,20,1), c:0x2a2630}); }
      const g=bwMerge(L), m=solid(g, 0xffffff, {key:'train', inkW:0.9}); m.material.vertexColors=true; add(m); cars.push(m); }
    const T_={s:0, dir:1, sp:now?150:130, wait:0};
    W.trainAt=[0,20,0]; W.anim.push(dt=>{ W.trainAt.moving=!(T_.wait>0); if(T_.wait>0){ T_.wait-=dt; return; } T_.s+=T_.dir*T_.sp*dt; if(T_.s>bl-10 || T_.s<10){ T_.dir*=-1; T_.s=clamp(T_.s,10,bl-10); T_.wait=12; }
      for(let i=0;i<cars.length;i++){ const p=at(T_.s-T_.dir*i*70); cars[i].position.set(p[0], Math.max(ldGroundY(p[0],p[1]),14)+4, p[1]); cars[i].rotation.y=p[2]; if(!i){ W.trainAt[0]=p[0]; W.trainAt[2]=p[1]; } } });
  }

  // ---------- the houses along the streets, as built up as their place was; trees in the woods and the yards; salt hay ----------
  function buildLandHouses(){
    const now=NOW(), lr=bwRnd(now?0x2024AC:0x1927AD), Rr=(a,b)=>a+(b-a)*lr(), Pk=a=>a[Math.floor(lr()*a.length)];
    const bodies=[], gables=[], flats=[], chims=[], cand=[];
    const CL27=[0xf0e8d8,0xe8dcc0,0xd8d0c0,0xc8d0c8,0xf0dcb0,0xb8c4c8,0xe8d0c0], CLN=[0xf0ece4,0xe8e0d0,0xd8d4cc,0xc8ccd0,0xf0d8c0,0xb8c8d0,0xe8e4dc,0xd0c0b0];
    const BR=[0xb5634a,0xa85a48,0xc07a5a,0x9a5a4a], RF27=[0x5a4a6a,0x8a3a3a,0x3d5a6a,0x6a5a4a], RFN=[0x4a4a52,0x6a5a5a,0x5a6a7a,0x7a7a80];
    for(const s of ACLAND.str){ const c0=s[0], old=c0>=10, c=c0%10, dens=(now?s[2]:s[1])/9; if(c===4 || dens<=0.02) continue;
      const pts=ldRing(s.slice(3)), w=[0,22,30,40,70][c];
      for(let i=0;i+3<pts.length;i+=2){ const ax=pts[i], az=pts[i+1], bx=pts[i+2], bz=pts[i+3], dx=bx-ax, dz=bz-az, l=Math.hypot(dx,dz); if(l<40) continue;
        const ux=dx/l, uz=dz/l, mx=(ax+bx)/2, mz=(az+bz)/2, part=ldPart(mx,mz), row=part==='city' && (!now || lr()<0.6);
        const lot=row ? Rr(38,48) : part==='main' ? Rr(110,170) : Rr(84,124);   // (the streets out here are at their true spacing: the houses are drawn near true size)
        for(let t=lot*0.5; t<l-lot*0.4; t+=lot){ for(const sd of [-1,1]){ if(lr()>dens) continue;
          const hw=row ? lot-2 : Rr(50,78)*(part==='main'?1:1.08), hd=row ? Rr(62,80) : Rr(56,80), off=w/2+(row?12:Rr(16,34))+hd/2;
          const x=ax+ux*t-uz*off*sd, z=az+uz*t+ux*off*sd;
          // (its whole footprint must be free dry ground, clear of every street and every house already standing)
          const cells=[]; let ok=!townGround(x,z);
          for(let a=-0.45; ok && a<=0.46; a+=0.225) for(let b=-0.35; ok && b<=0.51; b+=0.2125){ const px=x+ux*a*hw-uz*b*hd, pz=z+uz*a*hw+ux*b*hd, q=occCell(px,pz), k=landKind(px,pz);
            if(q<0 || k!==LK_DRY || LAND.occ[q]) ok=false; else cells.push(q); }
          if(!ok) continue;
          for(const q of cells) LAND.occ[q]=2; cand.push({x, z, hw, hd, ry:Math.atan2(ux,uz), part, row, r:lr()}); } } } }
    // (as many as a phone can carry: a sample, evenly, if there are too many)
    const cap=Math.round((now?15000:11000)*W.quality); let keep=cand;
    if(cand.length>cap){ const p=cap/cand.length; keep=cand.filter(h=>h.r<p); }
    // (the rows of the city's own streets thin out with the years: a few gone by 1987, about one in five today, each one by its
    //  own place, so a house gone in 1987 is gone today as well; where it stood, a lot of weeds. HISTORY.md)
    const vac=h=>{ const q=Math.abs(Math.sin(h.x*0.0123+h.z*0.0191+0.7)*43758.5453)%1; return h.part==='city' && h.row && q<(TODAY()?0.2:Y87()?0.08:0); }, lotsL=[];
    for(const h of keep){ if(now && vac(h)){ lotsL.push({x:h.x, y:LY_DRY, z:h.z, s:h.hd-4, sy:1.2, sz:h.hw-4, ry:h.ry, c:Pk([0x9a9a68,0xa49a72,0x8a9458])}, {x:h.x+Rr(-8,8), y:LY_DRY+1, z:h.z+Rr(-8,8), s:Rr(10,20), sy:Rr(4,10), sz:Rr(10,18), ry:h.ry, c:Pk([0x6a8a3a,0x7a9a48])}); continue; }
      const Y=LY_DRY, n=h.row ? (lr()<0.18?3:2) : (lr()<(now?0.55:0.4)?2:1), top=Y+n*70-2+(h.row?0:2);
      const pal=h.row ? (now?BR.concat(CLN):BR) : (now?CLN:CL27);
      // (the box's own x across the street, its z along it: the frontage along the street, the ridge too)
      bodies.push({x:h.x, y:Y, z:h.z, s:h.hd, sy:top-Y, sz:h.hw, ry:h.ry, c:Pk(pal), win:1});
      if(h.row || (now && lr()<0.25)){ flats.push({x:h.x, y:top, z:h.z, s:h.hd+4, sy:8, sz:h.hw+4, ry:h.ry, c:Pk([BW.CREAM,0x8a8094,0x9a8a7a,0x7a7484])}); landTopDisc(h.x,h.z,Math.min(h.hw,h.hd)*0.6,top+8); }
      else { const rh=Rr(36,58); gables.push({x:h.x, y:top, z:h.z, s:h.hd+6, sy:rh, sz:h.hw+8, ry:h.ry, c:Pk(now?RFN:RF27)}); landTopDisc(h.x,h.z,Math.min(h.hw,h.hd)*0.6,top+rh*0.6); }
      if(!now && lr()<0.35) chims.push({x:h.x+Rr(-h.hw/4,h.hw/4), y:top, z:h.z, s:10, sy:Rr(24,40), sz:10, ry:h.ry, c:0x8a4a3a}); }
    if(bodies.length) batch(bwGeo('box'), bodies, Object.assign({}, WIN, {attr:{aWin:v=>v.win}, inkW:1.0, chunk:6000}));
    if(lotsL.length) batch(bwGeo('box'), lotsL, {key:'lotpatch', chunk:6000, ink:false});
    if(flats.length) batch(bwGeo('box'), flats, Object.assign({key:'flatroof', chunk:6000}, ROOFTOP));
    if(gables.length) batch(bwGeo('gable'), gables, {key:'roof', chunk:6000});
    if(chims.length) batch(bwGeo('boxc'), chims.map(c=>Object.assign(c,{y:c.y+c.sy/2})), {key:'chim', chunk:6000, ink:false});
    W.stats.landHouses=bodies.length; W.stats.landCand=cand.length;
    // the woods: pines (the mainland's "dense growth of Jersey pine", as the guidebook of 1939 has it), and trees in the yards
    const trees=[], tcap=Math.round(4800*W.quality), C=LAND.C; let nw=0;
    for(let q=0;q<LAND.k.length;q++) if(LAND.k[q]&LK_WOOD) nw++;
    const per=Math.min(1.2, tcap/Math.max(1,nw));
    for(let q=0;q<LAND.k.length;q++){ if(!(LAND.k[q]&LK_WOOD)) continue; let k=per; while(k>0){ if(lr()<k){
        const x=LAND.X0+((q%LAND.nx)+lr())*C, z=LAND.Z0+(Math.floor(q/LAND.nx)+lr())*C, h=Rr(70,120), oq=occCell(x,z); if(oq>=0 && LAND.occ[oq]){ k-=1; continue; } trees.push({x, y:LY_DRY, z, s:h*0.42, sy:h, c:0xffffff, d:[0, 0.25, lr()<0.5?1:-1]}); landTopDisc(x,z,10,LY_DRY+h*0.85); } k-=1; } }
    for(const h of keep) if(lr()<(now?0.3:0.22) && !h.row){ const a=h.ry+(lr()<0.5?1:-1)*Math.PI/2, d=h.hw*0.5+26, x=h.x+Math.sin(a)*d, z=h.z+Math.cos(a)*d, q=landCell(x,z);
      if(q>=0 && (LAND.k[q]&7)===LK_DRY){ const hh=Rr(60,95); trees.push({x, y:LY_DRY, z, s:hh*0.55, sy:hh, c:0xffffff, round:1, d:[0,0.3,1]}); landTopDisc(x,z,12,LY_DRY+hh*0.8); } }
    const pine=bwMerge([{g:new T.CylinderGeometry(0.05,0.07,0.3,4,1,true), m:bwM(0,0.15,0,1), c:0x5a4038}, {g:new T.ConeGeometry(0.5,0.55,6), m:bwM(0,0.5,0,1), c:0x3d6a4a}, {g:new T.ConeGeometry(0.38,0.45,6), m:bwM(0,0.8,0,1), c:0x4a7a52}]);
    const round=bwMerge([{g:new T.CylinderGeometry(0.06,0.08,0.4,4,1,true), m:bwM(0,0.2,0,1), c:0x5a4038}, {g:new T.SphereGeometry(0.5,7,5), m:bwM(0,0.62,0,1,0.75,1), c:0x6a9058}]);
    const tp=trees.filter(t=>!t.round), tr=trees.filter(t=>t.round);
    if(tp.length) batch(pine, tp, {key:'ltree', chunk:6000, dance:true, sw:0.25, danceH:1, inkW:0.8});
    if(tr.length) batch(round, tr, {key:'ltree', chunk:6000, dance:true, sw:0.25, danceH:1, inkW:0.8});
    // salt hay on the meadows, cut and stacked (1927: "meadow grass was cut for cattle bedding")
    if(!now){ const hay=[]; let tries=0; while(hay.length<120 && tries++<40000){ const q=Math.floor(lr()*LAND.k.length); if((LAND.k[q]&7)!==LK_MARSH) continue;
        const x=LAND.X0+((q%LAND.nx)+0.5)*C, z=LAND.Z0+(Math.floor(q/LAND.nx)+0.5)*C; if(Math.abs(x)>16000 || z<-12000) continue;
        hay.push({x, y:LY_MARSH-2, z, s:Rr(34,48), sy:Rr(28,38), c:Pk([0xc8a860,0xb89a58,0xd0b070])}); landTopDisc(x,z,14,LY_MARSH+30); }
      batch(bwGeo('sphlo'), hay, {key:'hay', chunk:5000, inkW:0.8}); }
  }

  // ---------- the places: Bader Field, Brigantine's lighthouse, the boardwalk on to Longport (1927), the bay's casinos (today) ----------
  function buildLandPlaces(){
    const now=NOW(), A=ACLAND.spots, L0=[];
    W.noHF=true;   // (all of it out past the town's own cells: its tops go in the land's)
    // Bader Field: 1927, a grass field with a hangar, a windsock and two biplanes; today, closed and gone to weeds
    if(LAND.bader){ const [x,z]=LAND.bader, L=[];
      const rw=[]; rw.push({x, y:LY_DRY, z:z-150, s:1450, sy:2, sz:90, ry:0.1, c:now?0x9a968c:0xb8a878}); rw.push({x:x+80, y:LY_DRY, z:z-120, s:90, sy:2, sz:1500, ry:0.95, c:now?0x9a968c:0xb8a878});
      const rb=batch(bwGeo('box'), rw, {key:'runway', ink:false}); if(rb) for(const m of rb.all){ m.material.polygonOffset=true; m.material.polygonOffsetFactor=-2; m.material.polygonOffsetUnits=-6; }
      const hx=x-560, hz=z+560;   // the hangar: a barrel roof on a long shed
      L.push({g:new T.BoxGeometry(300,70,200), m:bwM(hx,LY_DRY+35,hz,1), c:now?0xa8a8a0:0xd8d0c0, w:0});
      L.push({g:new T.CylinderGeometry(100,100,300,14,1,false,0,Math.PI), m:bwM(hx,LY_DRY+70,hz,0.6,1,1,0,0,Math.PI/2), c:now?0x8a8680:0x8a3a3a, w:0});
      landTopBox(hx-150,hx+150,hz-100,hz+100,LY_DRY+130);
      if(!now){ L.push({g:new T.CylinderGeometry(2,2,90,6), m:bwM(x+500,LY_DRY+45,z-500,1), c:0xe8e4dc});
        L.push({g:new T.ConeGeometry(9,40,8,1,true), m:bwM(x+500+18,LY_DRY+84,z-500,1,1,1,0,0,Math.PI/2), c:0xe86a30});
        for(const [px,pz,a] of [[x-240,z+340,0.4],[x-60,z+380,0.2]]){   // (two biplanes on the grass)
          L.push({g:new T.BoxGeometry(12,12,58), m:bwM(px,LY_DRY+14,pz,1,1,1,0.1,a,0), c:0xe6c040});
          L.push({g:new T.BoxGeometry(86,2.4,16), m:bwM(px,LY_DRY+12,pz+6,1,1,1,0,a,0), c:0xe8e0c8}); L.push({g:new T.BoxGeometry(86,2.4,16), m:bwM(px,LY_DRY+28,pz+6,1,1,1,0,a,0), c:0xe8e0c8});
          L.push({g:new T.BoxGeometry(28,2,10), m:bwM(px-Math.sin(a)*26,LY_DRY+16,pz-Math.cos(a)*26,1,1,1,0,a,0), c:0xe8e0c8});
          landTopDisc(px,pz,30,LY_DRY+30); } }
      winMesh(L,{name:'acw-bader'}); W.bader=[x,LY_DRY+60,z]; }
    // Brigantine's lighthouse (1926): built to sell the island's lots, too low and too far back ever to be a working light
    if(A.briglight){ const [x,z]=A.briglight, L=[], Y=LY_DRY, H=190;
      L.push({g:new T.CylinderGeometry(22,30,H,8), m:bwM(x,Y+H/2,z,1), c:0xf2ece0, w:0});
      L.push({g:new T.CylinderGeometry(34,34,8,8), m:bwM(x,Y+H+4,z,1), c:0x2a2630, w:0}); L.push({g:new T.CylinderGeometry(17,17,26,8), m:bwM(x,Y+H+21,z,1), c:0xfff0c0, w:0});
      L.push({g:new T.ConeGeometry(21,22,8), m:bwM(x,Y+H+45,z,1), c:0x2a2630, w:0});
      L.push({g:new T.BoxGeometry(70,46,60), m:bwM(x+44,Y+23,z,1), c:0xf2ece0, w:1}); L.push({g:bwGeo('gable'), m:bwM(x+44,Y+46,z,74,24,64), c:0x3a3440, w:0});
      winMesh(L,{name:'acw-brig-light'}); landTopDisc(x,z,30,Y+H+56); W.brigLight=[x,Y+H+40,z]; }
    // the bay's casinos today: a gold glass tower and its neighbours by the channel (nothing was there in 1927 but the meadows)
    if(now && A.marina){ const [x,z]=A.marina, L=[];
      const tw=(tx,tz,w,d,n,g)=>{ const h=LY_DRY+n*70; L.push({g:new T.BoxGeometry(w,h-LY_DRY,d), m:bwM(tx,(h+LY_DRY)/2,tz,1), c:g, w:5}); L.push({g:new T.BoxGeometry(w+6,10,d+6), m:bwM(tx,h+5,tz,1), c:0xe8e8ec, w:0}); landTopBox(tx-w/2,tx+w/2,tz-d/2,tz+d/2,h+10); };
      L.push({g:new T.BoxGeometry(900,180,520), m:bwM(x,LY_DRY+90,z,1), c:0xe8e2d8, w:6}); landTopBox(x-450,x+450,z-260,z+260,LY_DRY+180);
      tw(x-180,z,300,190,40,0xd8aa48); tw(x+260,z+60,220,170,30,0x3a6aa8); tw(x+40,z-560,240,200,24,0x5a8a7a);
      winMesh(L,{name:'acw-marina'}); W.marina=[x,LY_DRY+40*70,z]; }
    // 1927: the boards ran on unbroken past Lucy to Longport (the hurricane of 1944 took that stretch, and it was never rebuilt)
    // (as far as the beach still lies in front of it: past that the island bends away, and so did the boards, out of this picture)
    if(!now){ let xw=MAP.X0+200; while(xw>LAND.ext[0] && landKind(xw-40,330)===LK_BEACH && landKind(xw-40,150)!==LK_WATER && landKind(xw-40,40)!==LK_WATER) xw-=40;
      if(xw<MAP.BW_X0-400){ xw+=80; LAND.west=xw; const A2=MAP, Y=A2.DECK_Y, x0=xw, x1=A2.BW_X0+2, zb0=A2.BW_Z0+40, zb1=A2.BW_Z1-60;
        const dg=new T.BoxGeometry(x1-x0, 8, zb1-zb0); dg.translate((x0+x1)/2, Y-4, (zb0+zb1)/2); add(solid(dg, 0xffffff, {key:'herring', frag:herring(2.2)}));
        const pil=[], posts=[], rails=[];
        for(let x=x0+20; x<x1; x+=60) pil.push({x, y:-10, z:zb1-8, s:7, sy:Y-8+10, c:BW.WOODD});
        for(let x=x0+6; x<x1; x+=44) posts.push({x, y:Y, z:zb1-4, s:3.4, sy:24, c:BW.WHITE});
        for(const [yy,hh] of [[Y+21,3.4],[Y+11,2.2]]) rails.push({x:(x0+x1)/2, y:yy, z:zb1-4, s:x1-x0, sy:hh, sz:3.0, c:BW.WHITE});
        batch(bwGeo('box'), pil, {key:'pile'}); batch(bwGeo('box'), posts, {key:'rail'}); batch(bwGeo('boxc'), rails, {key:'rail', noCull:false});
        for(let z=zb0; z<=zb1; z+=LAND.C*0.5) for(let x=x0; x<=x1; x+=LAND.C*0.5){ const q=landCell(x,z); if(q>=0 && (LAND.k[q]&7)!==LK_WATER) LAND.k[q]=(LAND.k[q]&LK_WOOD)|LK_DECK; }
        landTopBox(x0,x1,zb1-8,zb1,Y+24.4); } }
    W.noHF=false;
  }

  // ---------- BUILD: the cells, the ground, the streets and rails, the houses and trees, the places; then the ground knows it ----------
  function buildLand(){
    LAND.on=false; LAND.west=0; W.landKids=[]; if(typeof ACLAND==='undefined') return;
    const t0=performance.now(), k0=W.root.children.length; landCells();
    const P=LAND.polys, now=NOW();
    ldSurface(P.marsh, ()=>LY_MARSH, {key:'lmarsh', frag:`{ vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c;
      if(N.y>0.5){ c=mix(${bwG3(0x8aa070)}, ${bwG3(0x9cac7a)}, bwN(p*0.004));
        float s=sin(p.x*0.045+bwN(p*0.01)*6.0)*sin(p.y*0.028+bwN(p*0.013)*4.0); c=mix(c, ${bwG3(0x76905e)}, smoothstep(0.55,0.95,s)*0.55);   // (the grass, combed by the tide)
        float pool=smoothstep(0.74,0.78,bwN(p*0.0032+3.0)); c=mix(c, mix(${bwG3(0x5a9a8a)}, ${bwG3(0x22405a)}, uNight), pool*0.85);       // (pools left by the tide)
        c=mix(c, ${bwG3(0xb0a070)}, step(0.93,bwN(p*0.02+7.0))*0.5);
      } else c=${bwG3(0x6a6a50)};
      diffuseColor.rgb=c; }`});
    ldSurface(P.dry, ()=>LY_DRY, {key:now?'ldry-now':'ldry', frag:`{ vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c;
      if(N.y>0.5){ float h=bwH(floor(p/240.0)), h2=bwH(floor(p/95.0)+7.0);
        c=mix(${bwG3(0xa6b08c)}, ${bwG3(0xb4ae8a)}, step(0.5,h)); c=mix(c, ${bwG3(0x98a47e)}, step(0.8,h2)*0.6);
        ${now?`c=mix(c, ${bwG3(0xb0aca4)}, step(0.72,bwH(floor(p/160.0)+3.0))*0.7);`:''}
        c*=0.95+0.06*bwN(p*0.01);
      } else { c=${bwG3(0x8a7a6a)}; c=mix(c, ${bwG3(0x6a5a50)}, bwLine(fract(vSW.y/7.0)-0.5,0.04)*0.5); }
      diffuseColor.rgb=c; }`});
    ldSurface(P.beach, beachY, {key:'lbeach', steiner:130, frag:`{ vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c=${bwG3(BW.SAND)};
      c=mix(c, ${bwG3(BW.SANDD)}, 1.0-smoothstep(3.0,6.5,vSW.y));
      c*=0.94+0.06*step(0.86,bwH(floor(p*0.8)));
      if(N.y<0.5) c=${bwG3(BW.SANDD)}*0.92;
      diffuseColor.rgb=c; }`});
    buildLandStreets(); buildLandRail(); buildLandHouses(); buildLandPlaces();
    LAND.occ=null; LAND.on=true; W.stats.landMs=Math.round(performance.now()-t0); W.landKids=W.root.children.slice(k0);
  }
