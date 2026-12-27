  // ---------- WHAT A ROOM IS FINISHED WITH: skirting, dado rail, cornice, the case round a door or a window, the foot and neck of
  //            a column, pilasters, brackets, the beams of a ceiling ----------
  // "Building interior and accuracy to it in architectural believability" (the steward, 2026-12-27). A wall that meets a floor with
  // nothing between them, a beam that stops at a wall with nothing under it, a column that goes into the floor like a pipe and a
  // door that is a hole in a sheet: a room built so reads as a box. A builder of 1900 to 1930 finished every one of those joints,
  // and each finish has its reason: the skirting takes the kicks and hides the joint of floor and plaster, the dado rail takes the
  // chair backs, the cornice hides the joint of wall and ceiling, the architrave covers the gap between the door frame and the wall,
  // a column stands on a plinth and a moulded base that spread its load, and a beam lands on a pilaster or a bracket. These are the
  // game's own shapes, drawn plainly; nothing here copies one building. They are made only when a room is entered.
  // Every function adds its pieces to `parts` (for bwMerge) in the room's own measure.
  const trimBox=(w,h,d,x,y,z,ry,c)=>({g:new T.BoxGeometry(w,h,d), m:bwM(x,y,z,1,1,1,0,ry||0,0), c});
  // (what is left of lo..hi when the gaps are taken out)
  function trimRuns(lo, hi, gaps){ let R=[[lo,hi]]; for(const [a,b] of gaps||[]){ const N=[]; for(const [p,q] of R){ if(b<=p || a>=q){ N.push([p,q]); continue; } if(a>p) N.push([p,a]); if(b<q) N.push([b,q]); } R=N; } return R.filter(([p,q])=>q-p>1); }
  // a band along the four walls of a room x0..x1, z0..z1: its middle at y, h high, standing d out from the wall.
  // gaps: {s:[[a,b]..], n:.., w:.., e:..} (s is the wall at z0, n at z1, w at x0, e at x1; a and b along the wall)
  function inBand(parts, x0, z0, x1, z1, y, h, d, c, gaps){ gaps=gaps||{};
    for(const [a,b] of trimRuns(x0,x1,gaps.s)) parts.push(trimBox(b-a,h,d,(a+b)/2,y,z0+d/2,0,c));
    for(const [a,b] of trimRuns(x0,x1,gaps.n)) parts.push(trimBox(b-a,h,d,(a+b)/2,y,z1-d/2,0,c));
    for(const [a,b] of trimRuns(z0,z1,gaps.w)) parts.push(trimBox(d,h,b-a,x0+d/2,y,(a+b)/2,0,c));
    for(const [a,b] of trimRuns(z0,z1,gaps.e)) parts.push(trimBox(d,h,b-a,x1-d/2,y,(a+b)/2,0,c)); }
  // the three of them at once. o: {H: the ceiling, y0: the floor, skirt:[h,d,colour], dado:[y,h,d,colour], corn:[h,d,colour,colour of the band under it], gaps, cgaps (for the cornice)}
  function inTrim(parts, x0, z0, x1, z1, o){ const y0=o.y0||0;
    if(o.skirt){ const [h,d,c]=o.skirt; inBand(parts,x0,z0,x1,z1,y0+h/2,h,d,c,o.gaps); inBand(parts,x0,z0,x1,z1,y0+h+0.6,1.2,d+0.9,c,o.gaps); }   // (a board and the bead on top of it)
    if(o.dado){ const [y,h,d,c]=o.dado; inBand(parts,x0,z0,x1,z1,y0+y,h,d,c,o.dgaps||o.gaps); }
    if(o.corn){ const [h,d,c,c2]=o.corn, H=o.H; inBand(parts,x0,z0,x1,z1,H-h*0.26,h*0.52,d,c,o.cgaps); inBand(parts,x0,z0,x1,z1,H-h*0.66,h*0.3,d*0.62,c2==null?c:c2,o.cgaps); inBand(parts,x0,z0,x1,z1,H-h*0.91,h*0.2,d*0.3,c,o.cgaps); } }   // (three steps out to the ceiling)
  // the case round a door or a window in a wall: (x,z) the middle of the opening on the wall, y its foot, ry the way the wall faces,
  // w by h the opening. o: {j: width of the architrave, d: how far it stands out, c, cap: a shelf over it, sill: a window's sill and apron,
  // key: a keystone, plinth: blocks at the foot of the jambs}
  function inCase(parts, x, y, z, ry, w, h, o){ o=o||{}; const j=o.j||5, d=o.d||2.4, c=o.c==null?0xf0e4c8:o.c, cs=Math.cos(ry), sn=Math.sin(ry);
    const at=(lx,ly,lz,bw,bh,bd,col)=>parts.push(trimBox(bw,bh,bd, x+lx*cs+lz*sn, y+ly, z-lx*sn+lz*cs, ry, col==null?c:col));
    at(-(w+j)/2, h/2, d/2, j, h, d); at((w+j)/2, h/2, d/2, j, h, d); at(0, h+j/2, d/2, w+2*j, j, d);
    if(o.plinth){ at(-(w+j)/2, 4, d/2+0.5, j+1.4, 8, d+1); at((w+j)/2, 4, d/2+0.5, j+1.4, 8, d+1); }
    if(o.cap){ at(0, h+j+1.6, d/2, w+2*j+2, 3.2, d); at(0, h+j+4, (d+3)/2, w+2*j+9, 1.8, d+3, o.c2); }
    if(o.key) at(0, h+j/2+0.6, d/2+0.7, j*1.1, j+1.8, d+1.4, o.c2);
    if(o.sill){ at(0, -1.2, (d+3.2)/2, w+2*j+7, 2.4, d+3.2, o.c2); at(0, -5.4, d/2-0.4, w+2*j, 6, d-0.8); } }
  // the foot of a round column, and the bead under its head: (cx,cz), r the shaft's radius at the foot, y0 the floor.
  // o: {ph: plinth height, c: plinth, c2: mouldings, neck:[y, r]}
  function inPlinth(parts, cx, cz, r, o){ o=o||{}; const y0=o.y0||0, ph=o.ph==null?6:o.ph, c=o.c==null?0xe8dcc0:o.c, c2=o.c2==null?c:o.c2, t=r*0.17;
    parts.push(trimBox(r*2.75,ph,r*2.75,cx,y0+ph/2,cz,0,c));
    parts.push({g:new T.TorusGeometry(r*1.14,t*1.25,6,18), m:bwM(cx,y0+ph+t*1.1,cz,1,1,1,Math.PI/2,0,0), c:c2}, {g:new T.CylinderGeometry(r*1.05,r*1.12,t*1.4,16), m:bwM(cx,y0+ph+t*2.9,cz,1), c:c2}, {g:new T.TorusGeometry(r*1.04,t*0.8,6,18), m:bwM(cx,y0+ph+t*4.2,cz,1,1,1,Math.PI/2,0,0), c:c2});
    if(o.neck) parts.push({g:new T.TorusGeometry(o.neck[1]*1.07,1.1,6,18), m:bwM(cx,o.neck[0],cz,1,1,1,Math.PI/2,0,0), c:c2}); }
  // a pilaster: a flat column on a wall under a beam. (x,z) on the wall, ry the way the wall faces, w wide, d out, from y0 up to y1.
  function inPilaster(parts, x, z, ry, w, d, y0, y1, o){ o=o||{}; const c=o.c==null?0xf0e4c8:o.c, c2=o.c2==null?c:o.c2, bh=o.bh==null?9:o.bh, ch=o.ch==null?9:o.ch, cs=Math.cos(ry), sn=Math.sin(ry);
    const at=(ly,lz,bw,bh_,bd,col)=>parts.push(trimBox(bw,bh_,bd, x+lz*sn, ly, z+lz*cs, ry, col));
    at(y0+bh/2, (d+1.6)/2, w+4, bh, d+1.6, o.cb==null?c:o.cb); at((y0+bh+y1-ch)/2, d/2, w, y1-ch-y0-bh, d, c); at(y1-ch+1.2, (d+1)/2, w+2.4, 2.4, d+1, c2); at(y1-ch/2+1.2, (d+2.6)/2, w+6, ch-2.4, d+2.6, c2); }
  // a bracket under the end of a beam, where no pilaster can stand
  function inBracket(parts, x, z, ry, w, y1, o){ o=o||{}; const c=o.c==null?0xe8dcc0:o.c, cs=Math.cos(ry), sn=Math.sin(ry);
    const at=(ly,lz,bw,bh,bd)=>parts.push(trimBox(bw,bh,bd, x+lz*sn, ly, z+lz*cs, ry, c));
    at(y1-2, 4.5, w+3, 4, 9); at(y1-6.5, 3.2, w, 5, 6.4); at(y1-11, 1.9, w-2.4, 4, 3.8); }
  // beams under a ceiling at y (their undersides bh below it): along z at each of xs, along x at each of zs
  function inBeams(parts, xs, zs, x0, x1, z0, z1, y, bw, bh, c){
    for(const x of xs||[]) parts.push(trimBox(bw,bh,z1-z0,x,y-bh/2,(z0+z1)/2,0,c));
    for(const z of zs||[]) parts.push(trimBox(x1-x0,bh,bw,(x0+x1)/2,y-bh/2,z,0,c)); }
  // a bead round a round room, lying flat at y: r its radius, t its thickness; open from a0-g to a0+g (a0 as atan2(x,z) from the middle)
  function inRingBead(parts, cx, cz, r, y, t, c, a0, g){ const arc=g ? Math.PI*2-2*g : Math.PI*2, st=g ? (Math.PI/2-a0)+g : 0;   // (in the torus's own plane the angle runs from +x toward -z once it lies flat)
    parts.push({g:new T.TorusGeometry(r,t,6,g?44:48,arc), m:bwM(cx,y,cz,1,1,1,Math.PI/2,0,st), c}); }
