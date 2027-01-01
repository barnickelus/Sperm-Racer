
  // ---------- THE PEOPLE: the summer of 1927 on the boards, the beach, the piers and the sidewalks ----------
  // Every one is an instance drawn and moved on the graphics card: where it walks (back and forth along a line), how it
  // walks (legs and arms swinging on its stride, knees and elbows bending), its pose (standing, walking, sitting, waving,
  // swimming, playing, lying in the sun, sitting on the sand), its clothes (four colours, a skin tone, the hair) and its
  // shadow on the ground. Everyone near a bird turns to look at it; the ones standing or sitting close by point up at it.
  // The page keeps the same numbers (PPL.rec) to find who is near and what they say.
  const PPL={ types:{}, rec:[], meshes:[] };
  // A person: feet at 0, knees at 10.5, hips at 19, elbows at 24.8, shoulders at 31.5, the head's centre at 37.5 (a hat
  // tops out about 43). Parts: 0 the body, 1/2 thighs, 6/7 shins (hung at the knee), 3/4 upper arms, 8/9 forearms and
  // hands (hung at the elbow), 5 the head and whatever is on it, 10 a skirt (it settles over the knees when she sits).
  // Slots: 0 skin, 1 top, 2 bottom, 3 hat, 4 shoes, 5 band, 6 striped top, 7 white (a shirt front, a collar, pearls),
  // 8 hair, 9 eyes, 10 the mouth, 11 a painted mouth, 12 the hat's colour darkened (a band, a bag), 13 navy.
  // For period adults 8–17 select wardrobe details. 18 is facial skin and
  // marks, 19 a permanent part, 20/21 the two shoulder pivots. Slot 15 is lapel.
  // Some things are carried by some and not others (aPS.z): 1 a straw hat, 2 a felt one, 3 a handbag, 4 pearls, 5 a
  // walking stick, 6 a backpack, 7 dark glasses. The page picks by the person's own number, so nobody's place changes.
  // fine: the same figure with twice the facets round every form and its profiles
  // drawn through as curves, for the few people close enough for corners to show.
  // The trunk, the limbs and long hair are made in e3_figure.js, in one piece each.
  const UMB_KINDS=new Set(['man','woman','nsen','nsenw','ntee','nteeh','nhood','ntank','nsun','nleg','nmul','nblz','ntrk','npol','nswt','nden','nhiw','npow','nfur']), UMB_AT=[5.3,6.2];
  function personGeo(kind, hull, fine, slim){   // (fine: true for the few near the lens; 0 for the plainest, which a phone's crowd is and every crowd far off is made from)
    const lo=fine===0 || W.quality<0.8 && !fine, hi=!!fine, lite=hi && W.quality<0.8 && !slim, parts=[]; let G=null;
    const up=n=>lite?Math.ceil(n*1.4):hi?n*2:n;
    // A profile drawn through as a curve: one new point between each pair, on the
    // curve through its neighbours. A hem or a brim keeps its corner: where the
    // line turns by more than 50 degrees the neighbour beyond is not followed.
    // a and b are which numbers of a point give the outline (radius and height).
    const soft=(pts,a,b)=>{ if(!hi || pts.length<3) return pts;
      const dir=(p,q)=>Math.atan2(q[b]-p[b],q[a]-p[a]), turn=(p,q,r)=>{ if(Math.hypot(q[a]-p[a],q[b]-p[b])<1e-4 || Math.hypot(r[a]-q[a],r[b]-q[b])<1e-4) return 9; let t=Math.abs(dir(q,r)-dir(p,q)); if(t>Math.PI) t=2*Math.PI-t; return t; };
      const out=[];
      for(let i=0;i<pts.length;i++){ const p1=pts[i]; out.push(p1); const p2=pts[i+1]; if(!p2) break;
        const p0=i>0 && turn(pts[i-1],p1,p2)<0.87 ? pts[i-1] : null, p3=pts[i+2] && turn(p1,p2,pts[i+2])<0.87 ? pts[i+2] : null;
        out.push(p1.map((v,k)=>{ const u=p2[k]==null?v:p2[k], v0=p0?(p0[k]==null?v:p0[k]):2*v-u, v3=p3?(p3[k]==null?u:p3[k]):2*u-v; return (-v0+9*v+9*u-v3)/16; })); }
      return out; };
    // An arm is tagged with whose shoulder it hangs from (20 a 1927 woman's, gloved
    // for some; 22 any other woman's; 21 a man's or a child's). Whatever is on the
    // head and has a rule of its own for being worn (under 8) carries 32 more, so
    // the shader tips and sizes it with the face.
    const fem=kind==='woman'||(typeof FEM_KINDS!=='undefined' && FEM_KINDS.has(kind))||kind.charAt(0)==='@' && CAST_FEM.has(kind.slice(1));
    const armTag=kind==='woman'?20:fem?22:21;
    // A surface of rows of points, each row closed on itself (no seam in its shading), wound to face outward whichever
    // way its rows run. end: a point that closes the last row (the underside of a skirt).
    // (on a phone or tablet the near figures have two points round where a computer's have three: lite; o.whole: not this row, it meets another)
    // (o.pt: which part each point belongs to, by its height, for a limb in one piece; o.across: how far across a lock of hair it is, -1 to 1)
    const rings=(P,m,n,part,slot,o)=>{ if(lite && n>=10 && !o.whole){ const n1=n, P0=P; n=Math.round(n*.68); P=(j,k)=>P0(j,k*n1/n); } const v=[], ix=[], ac=o.across ? [] : null;
      for(let j=0;j<m;j++) for(let k=0;k<n;k++){ const q=P(j,k); v.push(q[0],q[1],q[2]); if(ac) ac.push(o.across(j,k)); }
      const jm=Math.max(1,m>>1), ctr=[0,0,0]; for(let k=0;k<n;k++) for(let q=0;q<3;q++) ctr[q]+=v[(jm*n+k)*3+q]/n;
      const V=(i,q)=>v[i*3+q], A=(jm-1)*n, B=(jm-1)*n+1, Cc=jm*n, e1=[0,1,2].map(q=>V(B,q)-V(A,q)), e2=[0,1,2].map(q=>V(Cc,q)-V(A,q));
      const nx=e1[1]*e2[2]-e1[2]*e2[1], ny=e1[2]*e2[0]-e1[0]*e2[2], nz=e1[0]*e2[1]-e1[1]*e2[0], out=nx*(V(Cc,0)-ctr[0])+ny*(V(Cc,1)-ctr[1])+nz*(V(Cc,2)-ctr[2])>=0!==!!o.inv;
      for(let j=1;j<m;j++) for(let k=0;k<n;k++){ const a=(j-1)*n+k, b=(j-1)*n+(k+1)%n, c=j*n+k, d=j*n+(k+1)%n; if(out) ix.push(a,b,c, b,d,c); else ix.push(a,c,b, b,c,d); }
      if(o.end){ const b=v.length/3, c=b+n; for(let k=0;k<n;k++){ const i=((m-1)*n+k)*3; v.push(v[i],v[i+1],v[i+2]); } v.push(o.end[0],o.end[1],o.end[2]);   // (a hem is an edge: what closes it underneath has its own points, so the cloth's light does not turn under there)
        for(let k=0;k<n;k++){ if(out) ix.push(b+k,b+(k+1)%n,c); else ix.push(b+(k+1)%n,b+k,c); } }
      const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(v,3)); g.setIndex(ix); g.computeVertexNormals();
      put(g,new T.Matrix4(),part,slot,ac ? Object.assign({ac},o) : o); };
    // a smooth curve through points [x, y], x rising (for a hairline)
    const curve=pts=>x=>{ const L=pts.length-1; if(x<=pts[0][0]) return pts[0][1]; if(x>=pts[L][0]) return pts[L][1]; let i=0; while(pts[i+1][0]<x) i++;
      const p1=pts[i], p2=pts[i+1], p0=pts[Math.max(0,i-1)], p3=pts[Math.min(L,i+2)], h=p2[0]-p1[0], t=(x-p1[0])/h;
      const m1=(p2[1]-p0[1])/Math.max(1e-6,p2[0]-p0[0])*h, m2=(p3[1]-p1[1])/Math.max(1e-6,p3[0]-p1[0])*h, t2=t*t, t3=t2*t;
      return (2*t3-3*t2+1)*p1[1]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*p2[1]+(t3-t2)*m2; };
    let G0=null;
    const put=(g,m,part,slot,o)=>{
      if(hull && o.nh){ g.dispose(); return; }
      const arm=part===3||part===4||part===8||part===9;
      let opt=o.opt||(arm?armTag:0); if(part===5 && opt<8) opt+=32;
      if(G) m=G.clone().multiply(m); if(G0) m=G0.clone().multiply(m);
      // (what is drawn inside the form, PPL_LINE: 1 the strands of the hair on a head, 2 of hair that hangs, 3 a skirt's
      //  folds, 4 and 5 a trouser's crease, a man's and a woman's, 6 a bodice gathered at the belt, 7 a shirt worn out; it rides on the colour slot,
      //  in thirty-seconds; 8 cloth on an arm and 9 cloth on a leg, which wrinkle at the elbow and the knee; 10 and up are painted
      //  clothes and the face: e2_paint.js)
      const leg=part===1||part===2||part===6||part===7;
      const ln=o.ln!=null ? o.ln : slot===8 && o.opt===19 && part===5 ? 1 : slot===8 && part===0 ? 2 : part===10 ? 3 : arm && (slot===1||slot===6) ? 8 : leg && slot===2 ? 9 : 0;
      parts.push({g,m,part,slot:slot+ln/32,opt,pt:o.pt,ac:o.ac,ps:o.ps,po:o.po,g1:o.g1,kp:o.kp?1:0,nh:o.nh?1:0});
    };
    const F={
      // a group of parts placed together (a hat tipped, a child's bigger head): set, then clear with F.at()
      at:(x,y,z,rx,s)=>{ G=x==null?null:bwM(x,y,z,s||1,s||1,s||1,rx||0,0,0); },
      // everything until F.grow() is made s times the size about the height y (a child's head)
      grow:(s,y)=>{ G0=s==null?null:bwM(0,y*(1-s),0,s,s,s,0,0,0); },
      box:(w,h,d,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.BoxGeometry(w,h,d), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      sph:(r,x,y,z,part,slot,o)=>{ o=o||{}; const w=o.w||(lo?6:8), h=o.h||(lo?4:6);
        put(new T.SphereGeometry(r, lo?Math.max(4,w-2):lite?w+2:hi?(w>=6?w*2:w+3):w, lo?Math.max(3,h-1):lite?h+1:hi?Math.round(h*1.7):h, o.p0||0, o.pl||Math.PI*2, o.t0||0, o.tl||Math.PI), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      // a limb, a column, a brim: radius r1 at the top (y1), r2 at the bottom (y2); open-ended unless closed (a joint hides the ends)
      lim:(r1,r2,y1,y2,x,z,part,slot,o)=>{ o=o||{}; const s=o.seg||6; put(new T.CylinderGeometry(r1,r2,y1-y2,(lo&&s>5)?Math.max(5,s-(s>8?3:1)):up(s),1,!o.closed), bwM(x,(y1+y2)/2,z,o.sx||1,1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      dome:(r,x,y,z,d,part,slot,o)=>{ put(new T.SphereGeometry(r,10,2,0,Math.PI*2,0,Math.PI/2), bwM(x,y,z,1,d/r,1,Math.PI/2,0,0), part, slot, o||{}); },   // (a lens: the front half only)
      dot:(r,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.CircleGeometry(r,up(6)), bwM(x,y,z,1,o.sy||1,1,o.rx||0,0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      curve, rings, fine:hi, slim:!!slim, lite, lo, hull:!!hull, armTag,
      // points, their light and their faces as they are given; ps: the part each belongs to, with how far it goes with the arm (e3_body.js)
      mesh:(v,n,ix,ps,slot,o)=>{ const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(v,3)); g.setAttribute('normal',new T.Float32BufferAttribute(n,3)); g.setIndex(ix); put(g,new T.Matrix4(),0,slot,Object.assign({ps,opt:armTag},o)); },
      pl:(w,h,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.PlaneGeometry(w,h), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      tor:(R,t,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.TorusGeometry(R,t,slim?3:hi?5:3,slim?Math.round((o.ts||7)*1.4):up(o.ts||(lo?5:7)),o.arc||Math.PI*2), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      // Sections [height, half-width, depth, depth offset, lateral offset].
      // Open sections use the same elliptical coordinates for inset panels.
      sections:(rows,part,slot,o={})=>{
        const n=up(o.seg||(lo?8:12)),v=[],ix=[];
        // (the face keeps its own rows: the close-up face is fitted to them)
        for(const [y,w,d,z=0,x=0] of (o.opt===18 ? rows : soft(rows.map(r=>[r[0],r[1],r[2],r[3]||0,r[4]||0]),1,0))){
          const base=v.length/3;
          for(let k=0;k<=n;k++){
            const t=(k/n-.5)*(o.arc||Math.PI*2);
            v.push(x+w*Math.sin(t),y,z+d*Math.cos(t));
            const b=base+k;
            if(base&&k<n)ix.push(b-n-1,b-n,b,b-n,b+1,b);
          }
        }
        const g=new T.BufferGeometry();
        g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
        put(g,new T.Matrix4(),part,slot,o);
      },
      // a turned form, bottom to top ([radius, y]), flattened front to back; cut to the part between y0 and y1
      lathe:(pts,part,slot,o)=>{ o=o||{}; let q=pts;
        if(o.y0!=null || o.y1!=null){ const y0=o.y0!=null?o.y0:-1e9, y1=o.y1!=null?o.y1:1e9, at=(a,b,y)=>{ const t=(y-a[1])/(b[1]-a[1]); return [a[0]+(b[0]-a[0])*t, y]; }; q=[];
          for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[i+1]; if(a[1]>=y0 && a[1]<=y1) q.push(a); if(b){ if(a[1]<y0 && b[1]>y0) q.push(at(a,b,y0)); if(a[1]<y1 && b[1]>y1) q.push(at(a,b,y1)); } }
          if(!o.open){ if(q[0][0]>0) q.unshift([0,q[0][1]-0.05]); if(q[q.length-1][0]>0) q.push([0,q[q.length-1][1]+0.05]); } }
        put(new T.LatheGeometry(soft(q,0,1).map(v=>new T.Vector2(Math.max(0,v[0])*(o.grow||1),v[1])), up(o.seg||(lo?6:8))), bwM(o.x||0,0,o.z||0,o.sx||1.1,1,o.sz||0.74), part, slot, o); },
      // A skirt that falls in folds: rows from the waist down ([height, half-width, half-depth, and its depth behind where that is another]). The folds deepen toward
      // the hem and the hem rises and falls with them. (The line is drawn in the same folds: PPL_LINE, k 3; keep the two alike.)
      // o.from: the height the folds begin at (a shirt hangs smooth from the shoulders and folds only below the chest).
      // A skirt (part 10) is built smooth here and folded in the shader instead (PPL_VTX, "the cloth"), where the folds
      // can pull flat over a thigh and lift in the wind; the same numbers are in three places then: there, here and PPL_LINE.
      // (its points stand closer together in front, where it goes over the thighs of one who sits)
      drape:(rows,part,slot,o={})=>{
        const live=part===10 && o.amp==null, N=7, n=lo?10:(o.n||(hi?live?F.cb?34:slim?44:66:42:21)), amp=lo||live?0:(o.amp==null?.15:o.amp), dip=lo||live?0:(o.dip==null?.3:o.dip), R=(live&&F.cb ? q=>q : soft)(rows.map(r=>[r[0],r[1],r[2],r[3]==null?r[2]:r[3]]),1,0), ex=live&&rows[0][3]!=null?2.5:2, m=R.length, y0=o.from==null?R[0][0]:o.from, y1=R[m-1][0];
        rings((j,k)=>{ const [y,w,df,db]=R[j], a0=(k/n-.5)*2*Math.PI, a=live ? a0-.42*Math.sin(a0) : a0, A=N*(a+.25*Math.sin(2*a+1))+.6*Math.sin(y*.22+.4), c=Math.cos(A), d=Math.cos(a)>0?df:db;
          const r=(1+amp*Math.pow(Math.max(0,(y0-y)/(y0-y1)),1.5)*c)/Math.pow(Math.pow(Math.abs(Math.sin(a))/w,ex)+Math.pow(Math.abs(Math.cos(a))/d,ex),1/ex);
          return [r*Math.sin(a), y-(j===m-1?dip*c:0), r*Math.cos(a)]; }, m,n,part,slot,Object.assign({end:[0,y1+.8,0]},live?{ln:lo?0:3}:{},o)); },
      // Hair as it grows: a cap over the skull whose edge is the hairline. th(d): how far down from the crown it comes, by
      // the way round from the brow (d, 0 to pi); off(d,t): how far it stands off the skull, from crown (t 0) to edge (t 1);
      // from: where it begins, for hair that is thin on top; band: only a ribbon of it, between two heights
      shell:(th,off,part,slot,o={})=>{ const n=lo?10:hi?32:16, m=o.band?2:lo?(th(2)>2.6?6:5):hi?9:(th(2)>2.6?7:6), cy=37.49, cz=-.04, R=2.31; let Tl=0;
        // (between two of its points a flat side cuts in toward the skull: with few points it went under it, and the scalp came through in patches, the steward's
        //  pictures of 2026-12-24. So the points stand out by as much as the sides cut in, but for the hairline, which stays where it is)
        const out=(t,step)=>hi||o.band ? 1 : (1/Math.cos(Math.PI/n)/Math.cos(step/2)-1)*(t<1 ? 1 : .35)+1; if(o.down) o=Object.assign({},o,{across:()=>Tl/2.6});   // (o.down: each point carries how far down from the crown it is)
        rings((j,k)=>{ const a=k/n*2*Math.PI, d=a>Math.PI?2*Math.PI-a:a, t=j/(m-1), t0=o.band?o.band[0]:o.from?o.from(d):0, t1=o.band?o.band[1]:th(d);
          const Tq=Tl=t0+(Math.max(t0,t1)-t0)*t, f=(1+(off?off(d,o.band&&th?Math.min(1,Tq/Math.max(.01,th(d))):t,a):0))*out(t,(t1-t0)/(m-1)), r=R*f*Math.sin(Tq);
          return [r*Math.sin(a), cy+R*1.28*Math.cos(Tq)*(1+(f-1)*.45), cz+r*1.2*Math.cos(a)]; }, m,n,part,slot,o); },
      // A lock of hair: a tapering ribbon along a curve through the given points, ending in a point
      lock:(pts,w,part,slot,o={})=>{ const m=o.m||(lo?5:hi?14:7), n=o.n||(lo?4:hi?7:4), L=pts.length-1, C=[];
        for(let j=0;j<m;j++){ const u=j/(m-1)*L, i=Math.min(L-1,Math.floor(u)), t=u-i, p0=pts[Math.max(0,i-1)], p1=pts[i], p2=pts[i+1], p3=pts[Math.min(L,i+2)];
          C.push([0,1,2].map(q=>.5*(2*p1[q]+(p2[q]-p0[q])*t+(2*p0[q]-5*p1[q]+4*p2[q]-p3[q])*t*t+(3*p1[q]-p0[q]-3*p2[q]+p3[q])*t*t*t))); }
        const turn=o.turn||0, flat=o.flat==null?.55:o.flat, ct=Math.cos(turn), st=Math.sin(turn);
        rings((j,k)=>{ const c=C[j], a=C[Math.max(0,j-1)], b=C[Math.min(m-1,j+1)]; let tx=b[0]-a[0], ty=b[1]-a[1], tz=b[2]-a[2]; const tl=Math.hypot(tx,ty,tz)||1; tx/=tl; ty/=tl; tz/=tl;
          let ux=1-tx*tx, uy=-tx*ty, uz=-tx*tz; const ul=Math.hypot(ux,uy,uz); if(ul<1e-3){ ux=0; uy=0; uz=1; } else { ux/=ul; uy/=ul; uz/=ul; }
          const vx=ty*uz-tz*uy, vy=tz*ux-tx*uz, vz=tx*uy-ty*ux, u=j/(m-1), r=w*Math.pow(Math.sin(Math.PI*(.2+.8*u)),.7)*(j===m-1?0:1);
          const g=k/n*2*Math.PI, e=r*Math.cos(g), f=r*flat*Math.sin(g), eu=e*ct-f*st, ev=e*st+f*ct;
          return [c[0]+ux*eu+vx*ev, c[1]+uy*eu+vy*ev, c[2]+uz*eu+vz*ev]; }, m,n,part,slot,o); } };
    if(kind.charAt(0)==='@') CAST_K[kind.slice(1)](F); else if(WEAR87.has(kind)) personParts87(kind, F); else if(kind.charAt(0)==='n') personPartsNow(kind, F); else person1927(kind, F);
    // An umbrella (24), for the grown people in street clothes: a shaft from the right hand, held before the shoulder, and
    // eight gores over the head. Folded away to nothing until it rains (PPL_VTX, "the rain"). A man's is black; a woman's
    // of the old years takes her hat's colour, darkened; later ones take the colour of the wearer's top.
    if(UMB_KINDS.has(kind)){ const [ux,uz]=UMB_AT, c=kind==='man'||kind==='nsen'||kind==='nhood' ? 4 : kind==='woman' ? 12 : 1;
      F.lim(.2,.2,55.2,24.6,ux,uz,0,4,{opt:24,seg:4,nh:1});
      F.lathe([[12.6,49.4],[10.6,51.7],[7.1,53.5],[3.1,54.5],[0,54.8]],0,c,{opt:24,seg:lo?8:hi?12:8,sx:1,sz:1,x:ux,z:uz,open:true});
      if(!hull){ const d=new T.CircleGeometry(12.5,lo?8:hi?12:8); put(d, bwM(ux,49.45,uz,1,1,1,Math.PI/2,0,0), 0, 4, {opt:24,nh:1}); } }
    // one indexed geometry: position, normal, and per vertex the part, the colour slot and what it hangs on
    // (and, in the fraction of that last one, how much farther out the point lies on a heavy person: fbGrow, e3_body.js)
    const GR=fbGrow(armTag!==21); let nv=0, ni=0, nhFrom=0; if(slim){ const a=parts.filter(p=>!p.nh), b=parts.filter(p=>p.nh); parts.length=0; parts.push(...a,...b); } for(const p of parts){ p.g.applyMatrix4(p.m); nv+=p.nv=p.g.attributes.position.count; ni+=p.g.index.count; if(!p.nh) nhFrom=ni; }
    const P=new Float32Array(nv*3), N=new Float32Array(nv*3), A=new Float32Array(nv*3), I=new Uint16Array(ni); let o=0, oi=0;
    for(const p of parts){ const g=p.g, c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3);
      for(let i=0;i<c;i++){ A[(o+i)*3]=p.ps ? p.ps[i] : p.pt ? p.pt(P[(o+i)*3+1]) : p.part; A[(o+i)*3+1]=p.slot; A[(o+i)*3+2]=(p.po ? p.po[i] : p.opt)+(p.ac ? 0.4*p.ac[i] : p.opt%1 ? 0 : (q=>.94*Math.min(1,(p.slot>=1 && !p.g1 ? 1.06 : 1)*GR(q,P[(o+i)*3],P[(o+i)*3+1],P[(o+i)*3+2],q===0 ? Math.min(1,(A[(o+i)*3]-q)*2.5) : 0)/2.6))(Math.floor(A[(o+i)*3]+.002))); } const ix=g.index.array; for(let i=0;i<ix.length;i++) I[oi+i]=ix[i]+o; o+=c; oi+=ix.length; g.dispose(); }
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('aPS',new T.BufferAttribute(A,3)); g.setIndex(new T.BufferAttribute(I,1));
    if(slim){ g.nhFrom=nhFrom; { g.band=new Uint8Array(nv); let o=0; for(const p of parts){ let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9; for(let i=o;i<o+p.nv;i++){ const x=P[i*3], y=P[i*3+1]; if(y<y0) y0=y; if(y>y1) y1=y; if(x<x0) x0=x; if(x>x1) x1=x; } const q=Math.floor(A[o*3]+.002); if((q===0||q===5) && A[o*3+1]>=1 && y1-y0<1.7 && x1-x0>3.6 && p.nv<260) g.band.fill(1,o,o+p.nv); o+=p.nv; } }   // (what goes round something: pplThree)
      if(F.cb){ g.keep=new Uint8Array(nv); let o=0; for(const p of parts){ const c=p.nv; if(p.kp) g.keep.fill(1,o,o+c); o+=c; } } return pplSlim(g,F.cb?SLIM_CB+(parts.some(p=>Math.floor(p.slot+.01)===3)?430:0)+[F.cbLong?130:0,170,300][F.cbShoe||0]:SLIM_N); } return g;   // (only the points it needs: e5_slim.js)
  }
  // About seven and a half heads tall. Only the face (option 18) has
  // a second resolution. The scalp, ears, costume and limbs never switch.
  // The head everyone has: the face's surface (the close-up face is fitted to
  // it), a nose and ears; spectacles for some, dark glasses for some where they
  // are worn. The rest of the face is painted on it.
  function neoFace(F,f,o={}){
    const face={opt:18,ln:21},hair={opt:19};
    if(!F.cb || !cbFace(F,f,o)){
    F.sections([[34.76,.11,.13,1.28],[34.9,.71,.72,1.13],[35.3,1.07,1.26,.68],
      [35.87,f?1.44:1.54,1.71,.4],[36.91,1.94,2.21,.12],[38.52,1.98,2.34,.04],
      [39.19,1.86,2.05,-.14],[39.84,1.14,1.44,-.14],[40.1,.02,.02,-.11]],5,0,face);
    // the nose: a narrow bridge, a tip, and what is under it (the eyes, brows, nostrils and mouth are painted: e2_paint.js)
    F.sections([[36.3,.06,.05,2.2],[36.36,.24,.33,2.2],[36.5,.31,.47,2.22],[36.66,.27,.53,2.24],[36.95,.19,.4,2.27],[37.4,.14,.26,2.27],[37.85,.12,.12,2.27],[38.1,.05,.03,2.27]],5,0,{...face,seg:8}); }
    for(const s of [-1,1]){
      if(!F.cb) F.sph(.31,2.19*s,37.13,.21,5,0,{...hair,sy:1.86,w:5,h:3});
      F.tor(.63,.044,s*.84,37.47,2.75,5,4,{opt:13,nh:1,ts:10});
      if(o.shades && F.slim) F.dome(.66,s*.84,37.47,2.6,.2,5,4,{opt:7,nh:1}); else if(o.shades) F.sph(.66,s*.84,37.47,2.6,5,4,{opt:7,nh:1,sx:1.0,sy:1.0,sz:.3,w:10,h:5}); if(o.shades && F.fine) F.box(.09,.14,2.6,s*1.86,37.6,1.45,5,4,{opt:7,nh:1,ry:s*-.18});   // (and the arms of the glasses, to the ears)
    }
    F.pl(.42,.064,0,37.54,2.77,5,4,{opt:13});
    if(o.shades) F.pl(.62,.14,0,37.6,2.84,5,4,{opt:7});
  }
  // Hair over the crown and round the back, then by its cut: a man's short back
  // and sides, a bob over the ears, long down the back, drawn back to a tail, a
  // set and a perm, or thin on top. lock: the lock at the brow (9 for the
  // hatless of 1927, 19 for everyone, none under a cap). slot 3 makes the whole
  // of it a tight bathing cap.
  function neoHair(F,cut,o={}){
    const hair={opt:19}, sl=o.slot||8, C=F.curve, S=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); };
    // the hairline of each cut, from the brow round to the nape: a man's comes down before the ear in a sideburn, rises
    // over the ear and falls to the nape; a bob hangs to the jaw in a point on each cheek; long hair goes down behind
    const LINE={ short:C([[0,1.06],[.42,.98],[.78,1.03],[1,1.46],[1.12,1.86],[1.3,1.62],[1.5,1.5],[1.8,1.62],[2.2,2],[2.7,2.12],[3.1416,2.06]]),
      bob:C([[0,1.2],[.5,1.17],[.78,1.3],[.95,2.28],[1.25,2.44],[1.8,2.4],[2.4,2.3],[3.1416,2.16]]),
      long:C([[0,1.1],[.5,1.02],[.8,1.2],[.97,2.3],[1.3,2.7],[2,2.92],[3.1416,2.98]]),
      tail:C([[0,1.06],[.5,.99],[.8,1.05],[1,1.48],[1.3,1.6],[1.8,1.68],[2.4,1.95],[3.1416,2.02]]),
      perm:C([[0,1.12],[.5,1.1],[.8,1.25],[.95,1.98],[1.3,2.14],[2.4,2.1],[3.1416,2]]),
      cap:C([[0,1.14],[.8,1.2],[1.02,1.78],[1.6,1.92],[3.1416,2.06]]) };
    // (near to, short hair is cut in tips: the cap comes a little lower than the hair, and the tips are cut out of it: pplTips, e2_paint.js)
    const near=F.fine && sl===8 && (cut==='short' || cut==='thin'), TIPS=C([[0,1.17],[.6,1.11],[.785,1.32],[.9,1.9],[1,1.98],[1.178,1.98],[1.3,1.9],[1.4,1.76],[1.6,1.67],[1.8,1.96],[2,2.19],[3.1416,2.21]]), SHORT=near ? TIPS : LINE.short;
   
    LINE.tail0=LINE.tail;   // (drawn up, with no tail: a knot is put on it)
    const line=sl!==8 ? LINE.cap : cut==='thin' ? (d=>.95+(SHORT(d)-.95)*S(.72,1,d)) : cut==='short' ? SHORT : LINE[cut]||LINE.short;
    // how it stands off the head: close for a man; a bob is fullest at the ear and turns in at its ends; a perm is all curls
    const off=sl!==8 ? ()=>.035 : cut==='bob' ? (d,t)=>.05+.2*S(.6,1,d)*Math.sin(Math.PI*Math.min(1,t*1.08))+.012*Math.sin(d*9)*t :
      cut==='long' ? (d,t)=>.05+.1*S(.6,1.1,d)*t+.015*Math.sin(d*8)*t : cut==='perm' ? (d,t,a)=>.16+.05*Math.sin(a*7)*Math.sin(t*9+1)+.05*Math.sin(Math.PI*t) :
      cut==='tail' || cut==='tail0' ? (d,t)=>.04+.03*S(1.6,2.6,d)*t : (d,t)=>.035+.03*Math.sin(Math.PI*t)+.01*Math.sin(d*7)*t-.3*S(1.75,2.5,d)*t*t*t;   // (at the nape it lies on the neck)
    F.shell(line,cut==='thin' && sl===8 ? (d,t,a)=>off(d,t,a)-.13*(1-S(.72,.92,d)) : off,5,sl,Object.assign({},hair,cut==='thin'&&sl===8?{from:()=>.95}:{},near?{ln:2,down:1}:{}));
    // (where the hair is thin the top of the head is bare, and has to be a head: the scalp under other people's hair is kept to a few points)
    if(cut==='thin' && sl===8) F.shell(()=>1.14,(d,t)=>.012-.085*S(.62,1,t),5,0,hair);
    // loose curls, a few, that break the line of the head: at the nape, by the temple, and one at the crown of the hatless
    if(F.fine && !F.lite && sl===8){ const cu=(p,w)=>F.lock(p,w,5,8,{...hair,m:8,n:3,flat:.5});
      if(near){ cu([[.95,36.6,-1.66],[1.08,36.2,-1.7],[1.18,35.92,-1.78],[1.3,35.74,-1.92]],.12); cu([[-.35,36.45,-1.8],[-.42,36.1,-1.82],[-.52,35.82,-1.88],[-.66,35.62,-2.0]],.12); cu([[-1.25,36.8,-1.44],[-1.42,36.45,-1.46],[-1.54,36.2,-1.52],[-1.68,36.05,-1.64]],.1);
        if(o.lock && cut==='short'){ cu([[.3,40.3,-.6],[.42,40.5,-1.15],[.5,40.42,-1.7],[.62,40.2,-2.1]],.09); cu([[1.75,38.95,1.35],[2.05,38.65,1.62],[2.12,38.3,1.8],[2.22,38.0,1.8]],.1); } }
      if(cut==='long' || cut==='tail'){ cu([[1.72,38.3,1.45],[2.18,37.2,1.85],[2.0,36.2,2.05],[2.3,35.3,2.1],[2.2,34.75,2.3]],.15); cu([[-1.8,38.2,1.3],[-2.25,37.3,1.6],[-2.2,36.5,1.72],[-2.5,35.9,1.7]],.12); } }
    if(o.lock) F.sph(.82,-.63,39.4,1.73,5,sl,{opt:o.lock,sy:.84,sx:1.75,rz:.19,w:7,h:4});
    if(o.ribbon) F.shell(line,(d,t,a)=>off(d,t,a)+.035,5,3,{opt:o.ribbon,band:[1.0,1.17]});                // a ribbon round the hair, lying on it
    if(sl!==8) return;
    if(cut==='bob') for(const s of [-1,1]) F.lock([[s*1.75,36.9,1.2],[s*1.82,36.1,1.42],[s*1.6,35.45,1.78],[s*1.22,35.2,2.05]],.36,5,8,{...hair,turn:1.2});   // a curl forward onto each cheek
    if(cut==='tail'){ F.sph(.62,0,38.35,-2.85,5,12,{...hair,w:6,h:4});
      F.lock([[0,38.4,-2.7],[0,38.25,-3.55],[.2,37,-4],[-.12,35.4,-3.75],[.22,33.9,-3.5],[0,32.9,-3.8]],.85,5,8,{...hair,flat:.7}); }
    if(cut==='long'){ F.cbLong=1; nfLocks(F,o.locks); }   // (the locks take their points from the same purse as the cap under them: a barefoot woman has no shoes' share to spare, and her cap went thin until the scalp came through at the crown, his pictures of 28 December. So she is given a little for it: 130)
  }
  function neoEarrings(F){ for(const s of [-1,1]) F.sph(.21,s*2.13,36.1,.45,5,7,{opt:16,sy:1.85,w:4,h:3,nh:1}); }
  // what is worn on the head after 1927: a ball cap and its peak, a sun hat
  function neoCap(F,o={}){ F.at(0,38.8,0,-.1);
    F.sph(2.73,0,0,-.18,5,3,{tl:1.63,sy:.86,sz:1.13,w:10,h:4,...o});
    F.sph(1,0,-.02,3.3,5,3,{sx:2.4,sy:.13,sz:1.85,w:8,h:3,...o}); F.at(); }
  // a knitted hat pulled down over the ears, its edge turned up; a bobble on some (0 none, 1 yes); and a scarf wound round
  function neoKnit(F,bob){ F.at(0,38.8,0,-.05);
    F.sph(2.84,0,-.1,-.2,5,3,{tl:1.72,sy:1.02,sz:1.13,w:12,h:5});
    F.lim(2.98,2.94,.42,-.62,0,-.2,5,3,{seg:14,sz:1.13});
    if(bob) F.sph(.92,0,3.15,-.3,5,15,{w:7,h:5}); F.at(); }
  // (a length of knitted cloth: twice round the neck, lower in front, one end thrown over the other and lying down the chest)
  function neoScarf(F,s,chest){ const n=F.fine?22:F.lo?8:12, m=F.fine?8:F.lo?4:6, w=F.fine?9:5;
    for(let t=0;t<(F.fine?2:1);t++) F.rings((j,i)=>{ const a=j/n*2*Math.PI, b=-i/m*2*Math.PI, c=Math.cos(a), hh=(F.fine?.62:1.0)+.1*Math.sin(a*3+t*2), th=.44+.07*Math.sin(a*5+t), r=2.3+(t?-.16:.1)+th*Math.cos(b)*(1+.12*Math.cos(b*2));
      return [r*1.04*Math.sin(a), (F.fine?33.15+t*.86:33.55)-.42*Math.max(0,c)+.12*Math.sin(a*2+t*1.9+s)+hh*Math.sin(b), .12+r*1.04*c]; },n+1,m,0,3,{});
    F.rings((j,i)=>{ const u=j/(w-1), a=i/4*2*Math.PI, y=33.4-6.4*u, x=s*(.85+.5*u+.16*Math.sin(u*5)), hw=(.62+.3*u)*(j===w-1?.96:1), q=[x+hw*Math.cos(a),y+.12*Math.cos(a)*s,1]; const z=Math.max(chest(q[0],y),j?0:2.6)+.3+.3*Math.exp(-u*5)+.1*Math.sin(u*9); return [q[0],q[1],z+.17*Math.sin(a)]; },w,4,0,3,{end:[s*1.27,27,chest(1.27,27)+.3]}); }
  // a small bag of soft leather: its corners round, its front a little full, narrower at the top where it closes
  function neoPurse(F,x,y,z,hw,hh,hd,part,slot,o){ const n=F.fine?14:8, R=F.fine ? [[-1.02,.02,.02],[-1,.62,.5],[-.86,.95,.92],[-.35,1.03,1.06],[.35,.96,.86],[.86,.86,.52],[1,.7,.34]] : [[-1,.05,.05],[-.92,.8,.8],[-.2,1.02,1.02],[1,.8,.42]];
    F.rings((j,i)=>{ const a=i/n*2*Math.PI, p=v=>Math.sign(v)*Math.pow(Math.abs(v),.62), [v,g,e]=R[j]; return [x+hd*e*p(Math.cos(a)), y+hh*v, z-hw*g*p(Math.sin(a))]; },R.length,n,part,slot,Object.assign({end:[x,y+hh,z]},o)); }
  // a hood, up: it follows the head and comes down to the collar, with the face in its opening
  function neoHoodUp(F,slot){ const C=F.curve, line=C([[0,1.02],[.45,1.0],[.8,1.18],[.98,2.35],[1.3,2.8],[2,2.98],[3.1416,3.02]]);
    F.shell(line,(d,t)=>.3+.16*t+.1*Math.sin(d*5)*t,5,slot,{}); }
  // a ring of points round a hat: its radius and height by the way round (a, 0 at the front), deeper front to back (sz)
  function hatRows(F,rows,fn,part,slot,o){ const n=W.quality<0.8&&!o.fine?10:o.fine?24:12, m=rows.length, sz=o.sz||1.13, z0=o.z||0;
    F.rings((j,k)=>{ const a=k/n*2*Math.PI, q=fn(rows[j][0],rows[j][1],a,j/(m-1)); return [q[0]*Math.sin(a), q[1], z0+q[0]*sz*Math.cos(a)]; }, m,n,part,slot,o); }
  function periodHead(F,f){
    const hair={opt:19};
    neoFace(F,f); neoHair(F,f?'bob':'short',f?{lock:9,ribbon:14}:{lock:9});
    if(f){
      neoEarrings(F);
      // a soft hat of 1927, between a cloche and a poke: a bell over the head, its narrow brim a little down in front and rolled up
      // at the back, not pulled down over the eyes (research CLO-005)
      F.at(0,38.8,0,-.1);
      hatRows(F,[[3.22,-.6],[3.02,-.26],[2.82,.15],[2.75,.8],[2.62,1.42],[2.2,1.98],[1.35,2.36],[.5,2.5],[0,2.52]],
        (r,y,a,t)=>{ const e=Math.max(0,1-t*4.5), c=Math.cos(a-.35), up=e*Math.max(0,-c); return [r*(1+.05*e*c+.05*up), y-.16*e*Math.max(0,c)+.6*up]; },5,3,{opt:8,z:-.18,fine:F.fine});
      F.lim(2.82,2.88,.78,.3,0,-.18,5,1,{seg:14,sz:1.13,opt:8,nh:1});F.at();
      F.sph(.42,1.78,38.92,1.66,5,7,{opt:14,sy:1.35,sz:.55,w:5,h:3});                                       // (or a ribbon round her hair: its jewel)
    }else{
      F.at(0,39.1,0,0);
      // a straw boater: flat brim, flat crown. Or a felt hat: its brim curled up at the sides and snapped down in front,
      // its crown creased from front to back and pinched at the front
      F.lim(3.54,3.58,.11,-.07,0,0,5,3,{seg:14,closed:true,sz:1.08,opt:1});
      F.lathe([[2.5,.1],[2.46,1.7],[2.3,1.92],[0,1.95]],5,3,{sx:1,sz:1.19,seg:10,opt:1});
      hatRows(F,[[2.3,.1],[2.9,.02],[3.4,-.02],[3.68,0],[3.6,.1],[2.9,.14],[2.3,.2]],
        (r,y,a,t)=>{ const e=Math.max(0,(r-2.3)/1.38), si=Math.sin(a); return [r, y+e*e*(.42*si*si-.24*Math.max(0,Math.cos(a))+.1*Math.max(0,-Math.cos(a)))]; },5,3,{opt:2,sz:1.1,fine:F.fine});
      hatRows(F,[[2.52,.1],[2.47,.9],[2.36,1.55],[2.05,1.98],[1.3,2.2],[.5,2.14],[0,2.02]],
        (r,y,a,t)=>{ const fr=Math.max(0,Math.cos(a)), si=Math.abs(Math.sin(a)); return [r*(1-.14*fr*fr*t), y-(t>.55?.2*(1-si)*(t-.55)/.45:0)]; },5,3,{opt:2,sz:1.19,fine:F.fine});
      F.lim(2.55,2.63,.56,.1,0,0,5,12,{seg:12,sz:1.19,nh:1,opt:8});
      F.at();
    }
  }
  function periodBody(F,f){
    if(f){
      const chest=nfDress(F,f,{top:'frock',hem:20.8,ln:11,bust:.3,web:1.6,leg:0,legSlot:2,shoe:4,arm:29.2,over:[24.15,15],cuff:3});                                                         // (her neckline and its band are painted: e2_paint.js. A frock of 1927 is cut nearly flat)
      F.drape(NEO_SKIRT(11.2,5.8),10,1);
      F.rings((j,k)=>{ const a=k/(F.fine?28:12)*2*Math.PI, e=[.02,.1,.12,.04][j]; const c=Math.cos(a), r=1/Math.pow(Math.pow(Math.abs(Math.sin(a))/(4.12+e),2.4)+Math.pow(Math.abs(c)/((c>0?3.12:3.28)+e),2.4),1/2.4); return [r*Math.sin(a),[23,22.8,22.2,22][j],r*c]; },4,F.fine?28:12,0,3,{});
      F.sph(.49,1.46,22.53,3.05,0,7,{w:5,h:3,sz:.43,nh:1});
      // Pearls and a drop at the throat, lying on her
      for(let k=-6;k<=6;k++){
        const t=k/6,x=1.74*Math.sin(t*1.39),y=31.92+1.5*t*t;
        F.sph(.15,x,y,chest(x,y)+.06,0,7,{w:4,h:3,nh:1});
      }
      F.sph(.29,0,31.45,chest(0,31.45)+.04,0,3,{sy:1.61,sz:.46,w:5,h:3,nh:1});
      neoPurse(F,-FB_PX_F-1.15,16.6,.34,1.3,1.16,.5,8,12,{opt:3});
    }else{
      nfDress(F,f,{top:'jacket',hem:18.1,ln:10,leg:'long',bags:true,shoe:4,arm:'long',cuff:7});   // (his jacket's opening, lapels, tie and pockets are painted: e2_paint.js)
      nfCollar(F,false,7,[[33.0,.1],[33.35,.17],[34.0,.14],[34.2,.1],[34.1,.02]]);
      // (a man's trousers are the wide ones of the middle and late twenties, Oxford bags: full from the knee to a wide hem over the
      //  shoe, so the leg below the knee is a straight fall of cloth, not a calf. research CLO-068)
    }
    periodHead(F,f);
  }
  // (the same figure in other clothes: nfDress, e3_figure.js)
  // a skirt, from under the bodice (no step where it begins; or, high, sewn to it at the waist) out to its hem
  const NEO_SKIRT=(hem,w,high)=>(high ? [[25.95,3.36,3.02,2.46],[25.1,3.26,2.98,2.3],[24.2,3.34,2.96,2.26],[23.2,3.62,2.94,2.42],[22.2,3.84,2.86,2.72]] : [[24.2,3.7,2.98,2.6],[23.2,3.86,3.0,2.8],[22.2,4.02,3.02,3.12]]).concat([[21.2,4.14,3.02,3.66],[20.2,4.32,3.04,4.3],[19.2,4.48,3.08,4.66]],[.16,.34,.53,.7,.86,1].map(t=>{ const r=4.5+(w-4.5)*Math.pow(t,.9); return [19.2+(hem-19.2)*t, r, Math.max(3.1,r*.78), Math.max(4.7,r*.81)]; }));   // (it falls straight from the belly and the seat: nothing draws it in again under them)
  function person1927(kind, F){
    const woman=kind==='woman', bather=kind==='bather'||kind==='bathw', wet=kind==='bathw', kid=kind==='kid', guard=kind==='guard', kidb=kind==='kidb';   // (kidb: what a child wears in the water; r.wear)
    if(kidb){ nfDress(F,false,{top:'wool',kid:true,hem:18.6,slot:6,ln:19,leg:16.6,loose:.1,arm:0}); F.grow(1.3,35.54); neoFace(F,false,{clean:true}); neoHair(F,'short',{slot:3}); F.grow(); return; }
    if(woman||kind==='man')return periodBody(F,woman);
    if(bather || guard){
      nfDress(F,wet,wet ? {top:'wool',hem:17.5,flare:.16,slot:6,ln:19,leg:15.6,loose:.1,arm:0,bust:.8} : {top:'wool',hem:18.4,slot:guard?1:6,ln:19,leg:16.4,loose:.1,arm:0});                                                  // a wool suit (striped, or a lifeguard's red), bare at the shoulders; a woman's has a short skirt to it
      neoFace(F,wet);
      if(guard){ neoHair(F,'short'); neoCap(F); }                                                         // a lifeguard's cap and its peak
      else neoHair(F,'short',{slot:3});                                                                   // a rubber bathing cap
      return; }
    if(kid){
      const chest=nfDress(F,false,{top:'blouse',kid:true,hem:18.9,amp:.02,dip:.06,ln:24,leg:15.8,loose:.4,calf:7,shoe:4,arm:'long',cuff:13});                                                                         // a sailor's blouse
      { const n=F.fine?9:5; F.rings((j,i)=>{ const u=j/(n-1)*2-1, v=[33.0,31.6,30.0,28.7][Math.min(i,3)], w=i<4 ? 0 : 1, y=i<4 ? v : [28.7,30.0,31.6,33.0][i-4], x=u*(2.3+.75*Math.min(1,(33-y)/2.2)), q=[Math.abs(x),y,-3]; const g=chest.on(q,w?.02:.2); return [Math.sign(x)*g[0],g[1],g[2]]; },n,8,0,13,{inv:!!F.cb}); }           // the square collar, lying down his back
                                                                                                        // (its front, the tapes and the knot are painted: e2_paint.js)
      F.grow(1.3,35.54);                                                                                  // (a child's head is big for the body)
      neoFace(F,false,{clean:true}); neoHair(F,'short');
      F.at(0,39.3,0,-.06); F.lim(2.98,2.56,1.0,.3,0,-.15,5,3,{seg:10,closed:true,sz:1.1}); F.lim(2.58,2.58,.46,.02,0,-.15,5,13,{seg:10,sz:1.1,nh:1}); F.at();   // a sailor's cap
      F.grow(); }
  }
  // where one stands now and which way it faces: its walk, its swim, the crowd parting for the lens, the room it leaves a
  // bird standing on the boards (the figure and its shadow on the ground both ask)
  // (and what one is doing about the bird, when anything: g_mind. aAct: which action, its start and end, the seconds of walk
  //  given up to actions so far; aAim: the mark it walks to and its pace. A walker stops for an action and takes up the beat
  //  again after; one sent to a mark walks there, then back onto the beat when it is over. A pace below zero: the mark is
  //  not walked to but turned to, in place of the bird: whoever they are talking with, or what they are looking at: g_scene.)
  const PPL_WHERE=`uniform vec4 uBod[32]; uniform vec4 uSlam; uniform vec4 uVit[24]; int acwBd; uniform vec4 uBird; uniform vec3 uTr[3];
    float acwOn, acwMv, acwId, acwTa, acwTW, acwGo, acwDy, acwFw, acwLg, acwEz, acwVv, acwTd, acwTx, acwRs, acwSee, acwH0, acwWy, acwJz, acwRz; vec2 acwP0;
    // WEIGHT (24 December 2026: "when they bump into each other they kinda slide", the steward). A body goes nowhere without its feet:
    // acwGo 2: so many whole steps, fitted to the way there is to go, from the feet together to the feet together (acwLg: the way;
    // acwEz: how much of the step there is, nothing only within a finger's breadth of either end). A walker who stops finishes the step they are in, so the feet come together of themselves (acwSt: how
    // long that takes them; the page works it out, actBegin), and sets off again over half a second; acwTr: how long the way home takes
    // after a few steps aside, during which the walk still waits; acwHeld: how long it has waited by now. Nobody is pushed aside by anything any more: acwSee, below.
    float acwTurn(float a, float b, float k){ return a+(mod(b-a+3.14159,6.28318)-3.14159)*k; }
    float acwSt, acwTr;
    float acwHeld(float t, float T){ float B=clamp(acwSt,0.001,0.35), s0=acwSt-B, m=min(t,T), h=m<=s0 ? 0.0 : m<acwSt ? (m-s0)*(m-s0)/(2.0*B) : m-acwSt+0.5*B, u=clamp(t-T,0.0,0.5); return t<=0.0 ? 0.0 : h+u-u*u; }
    // (the sand's height, as a_head.js has it: one who walks up off the beach, or back down to the water, keeps their feet on it)
    float acwSand(vec2 p){ float s=1150.0+40.0*sin(p.x*0.0011)+18.0*sin(p.x*0.0047+1.3); if(p.y<300.0) return 16.0; if(p.y>s+120.0) return -12.0;
      float t=(p.y-300.0)/(s-300.0); return max(-12.0, p.y<=s ? 16.0-14.0*pow(t,1.4)+1.2*sin(p.x*0.013+p.y*0.02)*(1.0-t) : 2.0-16.0*min(1.0,(p.y-s)/120.0)); }
    vec2 acwR(vec2 v, float a){ float c=cos(a), s=sin(a); return vec2(c*v.x-s*v.y, s*v.x+c*v.y); }
    // where their walk is after so much of it, and which way they face there (out along one side of their line and back along the
    // other, walking round in a small half circle at each end: pplBeat), with their place in their company. The feet ask here too.
    vec2 acwBeat(float d, float L, out float h){ h=aPose.z; vec2 dir=vec2(sin(h),cos(h)), at=aPose.xy;
      if(L>0.5){ float u=mod(d, 2.0*L), R=min(6.0,L/3.2), w=1.5708*R, e1=u-L, e0=u<L ? u : u-2.0*L, s, la;
        if(abs(e1)<w){ float q=e1/R; s=L-w+R*cos(q); la=R*sin(q); h+=q+1.5708; }
        else if(abs(e0)<w){ float q=e0/R; s=w-R*cos(q); la=-R*sin(q); h+=q+4.71239; }
        else { s=u<L ? u : 2.0*L-u; la=u<L ? -R : R; if(u>=L) h+=3.14159; }
        at+=dir*s+vec2(dir.y,-dir.x)*la; }
      vec2 dc=vec2(sin(h),cos(h)); return at+dc*aOff.x+vec2(dc.y,-dc.x)*aOff.y; }
    // a turn where they stand: so much of the way (f) round to a heading, x from 0 to 1 of the time it takes. The body goes round
    // evenly; the feet follow one after the other, each lifted and set down anew (acwTd: the turn, acwTx: how far into it)
    void acwFace(inout float hd, float to, float f, float x){ if(x<=0.0) return; x=min(x,1.0); float D=(mod(to-hd+3.14159,6.28318)-3.14159)*f; hd+=D*x*x*(3.0-2.0*x); if(x<1.0){ acwTd=D; acwTx=x; } }
    vec2 pplWhere(out float hd){
      float pose=aMove.w, L=aMove.x, ph=aMove.z; hd=aPose.z; vec2 dir=vec2(sin(hd),cos(hd)), pos=aPose.xy;
      acwId=aAct.x; acwTa=uT-aAct.y; acwSt=0.0; acwTr=0.0; if(acwId>0.5 && acwId<16.5){ float q=floor(fract(acwId)/0.45*4096.0+0.5); acwId=floor(acwId+0.0001); acwTr=floor(q/64.0)*0.1; acwSt=mod(q,64.0)*0.025; } acwMv=0.0; acwGo=0.0; acwDy=0.0; acwFw=1.0; acwLg=0.0; acwEz=1.0; acwVv=aAim.z; acwTd=0.0; acwTx=0.0; acwRs=aAct.z+acwTr; acwSee=0.0; acwWy=0.0; acwJz=1.0; acwRz=0.0; acwBd=-1;
      if(acwId<-0.5){ acwTW=0.0; acwOn=0.0; return pos; }                                                 // (one of the story's own people, who is put where they stand each frame: e4_cast.js)
      acwTW=uT-aAct.w-(acwId>0.5 ? acwHeld(acwTa,aAct.z-aAct.y+acwTr) : 0.0);
      acwOn=acwId>0.5 ? smoothstep(0.0,0.2,acwTa)*(1.0-smoothstep(aAct.z,aAct.z+0.6,uT)) : 0.0;
      float d=acwTW*aMove.y+ph*L*2.0;
      pos=acwBeat(d,L,hd); acwP0=pos; acwH0=hd;
      if(pose>3.5 && pose<4.5) pos+=dir*sin(uT*0.15+ph*50.0)*24.0;
      // (an errand of their own, from 17 up: g_walks.js. 17 to 20 a straight stretch from where they stand to the mark, the floor's
      //  rise along it in the number's fraction (.99 and over: the slope of the sand); from 22 up they stay, turned to the mark.
      //  They turn as people do, over half a second)
      if(acwId>16.5){ vec2 dv=aAim.xy-pos, p0=pos; float dl=length(dv), f=fract(acwId);
        if(aAim.z>0.0){ acwMv=min(dl, aAim.z*max(0.0,acwTa-(acwId>18.999 ? 0.3 : 0.0))); acwGo=1.0; acwLg=dl; if(dl>0.01) pos+=dv/dl*acwMv; acwDy=f>0.985 ? acwSand(pos)-acwSand(p0) : (f*256.0-64.0)*acwMv/max(dl,0.01); }
        if(dl>0.05) acwFace(hd,atan(dv.x,dv.y),1.0,acwTa/(aAim.z>0.0 && acwId>18.999 ? 0.4 : 0.5)); }
      // (one who has been knocked: a body with weight has them, g_body.js, and says where they are)
      else if(acwId>15.5 && acwId<16.5 && aAim.z<-9.5){ acwBd=int(-aAim.z-9.5)*8; vec4 q=uBod[acwBd]; hd=q.z; acwDy=q.w; return q.xy; }
      // (what they do about a bird, or to give way: from 1 to 16. Those who go somewhere for it walk there, stand turned to the bird, and
      //  walk home after; who starts back (2, 11) or is knocked (16) goes backwards, the face to whatever it was)
      else if(acwId>0.5){ vec2 dv=aAim.xy-pos, p0=pos, tb=(aAim.z<-0.5 ? aAim.xy : uBird.xz)-pos; float dl=length(dv), te=uT-aAct.z, h0=hd, own15=step(14.5,acwId)*step(acwId,15.5);
        float fS=own15>0.5 ? 0.0 : acwId>13.5 && acwId<14.5 ? 0.5 : 1.0, hS=own15>0.5 ? h0 : atan(tb.x,tb.y)+(acwId>4.5 && acwId<5.5 ? 2.3 : 0.0); if(aAim.z<-0.5) fS*=0.8*step(1.0,dot(tb,tb));
        if(dl>0.5 && aAim.z>0.0){ float T1=acwSt+dl/aAim.z+(aAim.z>5000.0 || acwId>15.5 ? 0.0 : acwId>10.5 && acwId<11.5 ? 0.12 : 0.3), Tr=max(acwTr,1.0), held=step(5000.0,aAim.z), wt=held>0.5 || acwId>15.5 ? 0.0 : acwId>10.5 && acwId<11.5 ? 0.12 : 0.3, go=min(dl, aAim.z*max(0.0,acwTa-acwSt-wt)), rv=(acwId>1.5 && acwId<2.5) || (acwId>10.5 && acwId<11.5) || (acwId>15.5 || own15>0.5 && dl<24.0) && dv.x*sin(h0)+dv.y*cos(h0)<0.0 ? 1.0 : 0.0;
          acwMv=go*(1.0-smoothstep(0.3,Tr-0.3,te)); acwLg=dl; pos+=dv/dl*acwMv; acwFw=rv>0.5 || te>0.0 ? -1.0 : 1.0; acwVv=te>0.0 || held>0.5 ? dl/Tr*1.4 : aAim.z;
          if(acwMv>0.02 && acwMv<dl-0.02){ acwGo=2.0; acwEz=smoothstep(0.0,1.4,min(acwMv,dl-acwMv)); }
          float hB=atan(-dv.x,-dv.y), hG=rv>0.5 ? hB : hB+3.14159; acwWy=acwFw<0.0 ? hB : hB+3.14159;
          acwFace(hd,hG,1.0,held>0.5 ? 1.0 : (acwTa-acwSt)/(wt>0.2 ? wt : 0.35));
          { float w=held>0.5 ? floor(aAim.z/10000.0+0.5) : own15>0.5 ? 3.0 : (acwId>2.5 && acwId<3.5) || (acwId>8.5 && acwId<9.5) ? 2.0 : 1.0; acwFace(hd,w<1.5 ? hB : w<2.5 ? hG : h0,1.0,held>0.5 ? 1.0 : (acwTa-T1)/0.5); }   // (there: turned back to what they left, or on to what they came for; their eyes follow the bird, their feet do not. A pace of 10000, 20000, 30000: there already, and turned so)
          acwFace(hd,hB,1.0,te/0.4); acwFace(hd,h0,1.0,(te-Tr+0.38)/0.4); }
        else { acwFace(hd,hS,fS,(acwTa-acwSt)/0.5); acwFace(hd,h0,1.0,(te+0.5)/0.5); }
        if(acwId>14.5 && abs(aPose.w-acwSand(p0))<8.0) acwDy=acwSand(pos)-acwSand(p0); }
      // (the crowd parts for the little tram: whoever is in its lane steps out of it as it comes, those nearest its middle the
      //  farthest, and goes back behind it: tramPart is the same sum. uTr: where each tram is, x and z, and its pace, with 1 more, so that 0 is none. One who was
      //  standing turns to it and steps back, and forward again when it has gone by)
      if(pos.y>80.0 && pos.y<225.0){ float ts=floor(fract(aOff.y*32.0)*32.0+0.5); for(int i=0;i<3;i++){ float tk=mod(ts,3.0); ts=floor(ts/3.0); float ax=abs(pos.x-uTr[i].x), k=step(0.5,abs(uTr[i].z))*(1.0-smoothstep(90.0,150.0,ax)), dz=pos.y-uTr[i].y, a=abs(dz); if(k>0.0 && a<38.0){ float sg=tk>0.5 ? tk*2.0-3.0 : dz<0.0 ? -1.0 : 1.0, e=sg*dz, W=e>0.0 ? 24.0*(1.0-e/38.0) : 24.0-e; pos.y=uTr[i].y+sg*(e+k*W);   // (tk: the side they took as it came, and keep: tramSides)
        if((L<0.5 && pose<0.5 || L>0.5 && acwOn>0.98 && pose<1.5 && aAim.z<0.5) && acwGo<0.5 && W>0.5){ acwMv=k*W; acwLg=W; acwFw=-1.0; acwVv=16.0; acwWy=sg>0.0 ? 3.14159 : 0.0; hd=acwTurn(hd,sg>0.0 ? 3.14159 : 0.0,smoothstep(0.0,0.14,k)); if(acwMv>0.02 && acwMv<W-0.02){ acwGo=2.0; acwEz=smoothstep(0.0,1.4,min(acwMv,W-acwMv)); } }
        else { float u=clamp((ax-90.0)/60.0,0.0,1.0); acwJz*=1.0-(e>0.0 ? 24.0/38.0 : 1.0)*k; acwRz-=sg*0.1*W*u*(1.0-u)*(pos.x>uTr[i].x ? 1.0 : -1.0)*(sin(hd)-(uTr[i].z-sign(uTr[i].z))/max(aMove.y,4.0)); } } } }
      // (acwJz, acwRz: how much of the way across the boards is left to who goes there while the tram is beside them, and how fast it moves
      //  them out of its lane, for each step's length. Their feet have to go by it: PPL_VTX)
      // (whoever stands between the lens and the bird is seen through, as a stage hand is: they thin out dot by dot (PPL_THIN), and stay
      //  where they are. Until 24 December 2026 they were pushed off that line, and off the bird, without a step: a crowd on skates.
      //  Who gives way to a bird walks: g_aside.js. Only where the line runs at body height; whoever is right beside the bird stays whole)
      { vec3 ab=uBird.xyz+vec3(0.0,6.0,0.0)-cameraPosition; float L2=max(dot(ab,ab),1.0), sat=pose>5.5 || pose>1.5 && pose<2.5 ? 1.0 : 0.0; vec3 q=vec3(pos.x, aPose.w+22.0, pos.y);
        float t=clamp(dot(q-cameraPosition,ab)/L2,0.0,1.0); vec3 cq=cameraPosition+ab*t; float dd=length(q.xz-cq.xz), hq=cq.y-aPose.w;
        acwSee=0.8*uBird.w*smoothstep(-14.0,-4.0,hq)*(1.0-smoothstep(mix(40.0,20.0,sat),mix(52.0,30.0,sat),hq))*smoothstep(0.04,0.22,1.0-t)*(1.0-smoothstep(8.0,17.0,dd)); }
      return pos; }
  `;
  // THE WALK, worked out from the foot up. A foot comes down on its heel, lies flat while the body passes over it, and rolls off
  // its ball, its toes bent; then it swings through to the next step. On the ground it does not move at all: the hip and the
  // knee are whatever angles reach it there (acwLeg), and the hips ride up over a straight leg and down between steps. The
  // length of a step goes with the pace and the size of the walker, as it does in people (about 22 units for a pair of steps
  // at a stroll, 32 at a brisk walk), so nobody glides. run: past a fast walk, both feet leave the ground.
  const PPL_GAIT=`
    float acwHY=20.4, acwKY=11.3, acwTh=9.1, acwSh=9.6, acwPz=0.0, acwCu=0.0, acwLie=0.0, acwGap=0.0;
    float acwStride(float v, float s, float old){ return s*32.0*pow(max(v,4.0)/(31.0*sqrt(s)),0.6)*(1.0-0.16*old)*(s<0.75 ? 1.0 : acwHY/20.4); }   // (long legs, long steps)
    vec2 acwRoll(float z, float t, float o){ float c=cos(t), s=sin(t); return vec2(z+o+1.7*s-c*o, 1.7*c+s*o); }
    // (f: 0 the heel comes down .. 1; C: a pair of steps, over the walker's size; b: the share of it a foot is down.
    //  Returns the ankle, ahead of the hip and above the ground, the foot's pitch and the bend of its toes)
    // THE LENGTHS OF A BODY. The figure is made with its hips at 19 and its knees at 10.5 (all that is painted on it goes by that);
    // a grown person's are higher, near half the height, and the trunk so much shorter: worked out here once for whoever this is
    // (a child's are as made). acwTall: where a height on the figure as made comes on this one.
    // (lg, -0.5 to 0.5: some are long in the leg and some in the back, by an inch or so either way; everything that walks or sits goes by these)
    void acwBody(float sc, float lg){ if(sc<0.75){ acwHY=19.0; acwKY=10.5; acwTh=8.5; acwSh=8.8; } else { acwHY=20.4+2.4*lg; acwKY=11.3+1.35*lg; acwTh=9.1+1.05*lg; acwSh=9.6+1.35*lg; } }
    float acwTall(float y){ return y<1.7 || y>31.5 ? y : y<10.5 ? 1.7+(y-1.7)*acwSh/8.8 : y<19.0 ? acwKY+(y-10.5)*acwTh/8.5 : acwHY+(y-19.0)*(31.5-acwHY)/12.5; }
    // (The heel is lifted from half way through, the foot rolls over the ball, and at the very last over the tip of the toes, P0: so the knee
    //  has begun to fold when the foot leaves the ground, as a person's has. acwOff: how far behind the middle of its time down the foot
    //  passes under the hip; those who stop go by it too: gaitOf, actBegin, g_knock.js)
    float acwOff(float run){ return mix(1.4,2.0,run); }
    vec4 acwFoot(float f, float C, float b, float run){ float TO=mix(1.05,1.1,run), HS=mix(-0.32,-0.08,run), P0=mix(0.6,0.0,run), z0=C*b*0.5-acwOff(run);
      if(f<b){ float u=f/b, t=TO*pow(smoothstep(0.573,1.15,u)*1.2014,mix(2.0,1.25,run))+HS*(1.0-smoothstep(0.0,0.17,u)), e=P0*smoothstep(0.84,1.0,u); vec2 a=acwRoll(z0-C*f, t, t>0.0 ? 2.1 : -1.35);
        return vec4(a.x+1.9*(1.0-cos(e)), a.y+1.9*sin(e), t, max(t,0.0)-e); }
      float u=(f-b)/(1.0-b), m=-C*(1.0-b)*mix(0.5,0.75,run), u2=u*u, u3=u2*u; vec2 A=acwRoll(z0-C*b,TO,2.1), B=acwRoll(z0,HS,-1.35); A.x+=1.9*(1.0-cos(P0)); A.y+=1.9*sin(P0);
      return vec4((2.0*u3-3.0*u2+1.0)*A.x+(2.0*u3-3.0*u2+u)*m+(3.0*u2-2.0*u3)*B.x, mix(A.y,B.y,smoothstep(0.0,1.0,u))+mix(0.875,3.0,run)*sin(3.14159*pow(u,mix(0.55,0.7,run))),
        mix(TO,HS,smoothstep(-0.05,0.8,u)), (TO-P0)*(1.0-smoothstep(0.0,0.22,u))); }
    // (The hips: up over the foot that stands, down as the weight goes from one to the other, quicker up than down. Fitted on 28 December 2026
    //  so that the knees go as a walker's do: some 5 degrees as the heel lands, 15 to 19 as the weight comes on it, 10 in the middle of the step,
    //  38 as the toes leave the ground, 55 in the swing. Until then the knee gave by 30 as the weight came, and people walked crouched)
    float acwHip(float c, float C, float b, float run){ float z0=C*b*0.5-1.62, z1=C*b*0.5-3.0, L2=(acwTh+acwSh)*(acwTh+acwSh)-2.8, low=2.06+sqrt(max(40.0,L2-z0*z0)), q=min(1.76+sqrt(max(40.0,L2-z1*z1)),acwHY-0.15), p=12.5664*(c-0.023);
      return mix(q+max(0.0,acwHY-0.13-q)*(0.5-0.5*cos(p+0.19*sin(p)-0.077*(1.0-cos(p)))), low+0.55-1.15*(0.5+0.5*cos(12.5664*(c-b*0.5))), run); }
    // (the same for an arm: where the wrist is to be, ahead of the shoulder and above it; the shoulder's angle and the elbow's.
    //  And for one who sits: the wrist's place ahead of the seat and above it, the trunk leaning; hy: how high the hips are)
    vec2 acwArm(float z, float y){ float D=clamp(z*z+y*y,6.0,162.4), k=acos(clamp((D-82.1)/81.74,-1.0,1.0)); return vec2(atan(-z,-y)+atan(6.1*sin(k),6.7+6.1*cos(k)), -k); }
    // THE BACK BENDS ALONG ITS LENGTH. Half of a lean is the pelvis tipping over the hips, the other half is shared out along the small of
    // the back, joint by joint, up to where the ribs begin; those go over in one piece. s: how far up from the hips; what comes back
    // is where that place is now, up and forward, and how far it has tipped. (Until 24 December 2026 the trunk was a sheet that sheared.)
    // And who sits lets the pelvis roll back and the back round over it (cu: how far; the shoulders come out as they would have): nobody
    // sits like a ruler (the steward, 2026-12-24, of a man leaning back on his hands).
    vec3 acwSpine(float s, float ln, float cu){ float u=clamp(s,0.0,7.5), t=(0.5*ln+cu)*u/7.5, r=s-u, h=0.5*ln*smoothstep(-1.8,1.0,s)-cu*smoothstep(-5.0,1.4,s), a=u*(1.0-t*t/6.0)+r*cos(t), b=u*(t*0.5-t*t*t/24.0)+r*sin(t); return vec3(a*cos(h)-b*sin(h),a*sin(h)+b*cos(h),t+h); }
    vec2 acwReach(float z, float y, float ln, float hy){ vec3 c=acwSpine(31.0-acwHY,ln,acwCu); vec2 a=acwArm(z-c.y-cos(ln)*(acwPz+0.8)+0.8, y-hy-0.5-c.x+sin(ln)*(acwPz+0.8)); a.x-=ln; return a; }
    // An arm that props its owner up behind: all but straight (D: the square of shoulder to wrist), and z, ez out from the side, the upper
    // arm a little and the forearm more, as an arm turned palm forward does (its carrying angle): so the hands stand wide of the hips.
    // (0.1, not 0.8: the shoulders have gone back by 0.7, below, "the shoulders lock".)
    vec2 acwProp(float D, float y, float ln, float hy, float z, float ez){ vec3 c=acwSpine(31.0-acwHY,ln,acwCu); float k=0.524*cos(z)+0.476*cos(z+ez), v=(y-hy-0.5-c.x+sin(ln)*(acwPz+0.1))/k; acwGap=max(-v-sqrt(D-1.0),0.0)*k; vec2 a=acwArm(-sqrt(max(D-v*v,1.0)),v); a.x-=ln; return a; }   // (acwGap: how far a straight arm falls short of the ground: by so much less is the shoulder pushed up, in a long back over short legs)
    // A palm laid flat on what is under it: the heel of the hand under a nearly upright arm, the fingers out to the side and turned yw
    // toward the front, the thumb ahead (the steward's own hand, photographed for this, 2026-12-24). For an arm at a (shoulder and elbow
    // together), z out from the side and ez more at the elbow, on a back at ln. x: how far the forearm rolls (hardly), y: the wrist bends back (nearly square),
    // z: and to the side, after that. So it is taken from the thumb, which only the roll and the last of these can move.
    vec3 acwPalm(float a, float z, float ez, float ln, float yw){ vec3 t=vec3(-sin(yw),0.0,cos(yw)), u=vec3(0.0,1.0,0.0), f=vec3(cos(yw),0.0,sin(yw));
      t.yz=acwR(t.yz,-ln); t.xy=acwR(t.xy,-z); t.yz=acwR(t.yz,-a); t.xy=acwR(t.xy,-ez); u.yz=acwR(u.yz,-ln); u.xy=acwR(u.xy,-z); u.yz=acwR(u.yz,-a); u.xy=acwR(u.xy,-ez); f.yz=acwR(f.yz,-ln); f.xy=acwR(f.xy,-z); f.yz=acwR(f.yz,-a); f.xy=acwR(f.xy,-ez);
      return vec3(atan(t.x,t.z),-atan(u.y,-f.y),-asin(clamp(t.y,-1.0,1.0))); }
    vec2 acwLeg(float z, float y){ float D=clamp(z*z+y*y,30.0,(acwTh+acwSh)*(acwTh+acwSh)-2.8), k=acos(clamp((D-acwTh*acwTh-acwSh*acwSh)/(2.0*acwTh*acwSh),-1.0,1.0)); return vec2(atan(-z,-y)-atan(acwSh*sin(k),acwTh+acwSh*cos(k)), k); }
  `;
  const PPL_VDECL=SURF_GLSL+`vec2 acwPA; attribute vec3 aPS; attribute vec4 aPose; attribute vec4 aMove; attribute vec3 aC1; attribute vec3 aC2; attribute vec3 aC3; attribute vec4 aSk; attribute vec4 aOff; attribute vec4 aHr; uniform vec3 uSpeaker; uniform float uTalk; attribute vec4 aAct; attribute vec3 aAim;
    varying vec4 vPC; varying vec3 vGd; varying vec4 vLn; varying vec3 vSkn; varying vec3 vTrm; varying vec4 vFc; varying vec4 vFd; uniform vec3 uWind; uniform float uWet; uniform float uDusk;
  `+PPL_FLESH+PPL_WHERE+PPL_GAIT+`
    // THE AIR. The sea breeze where one stands, now (uWind: the way it blows, x and z, and how hard). It comes in gusts
    // that cross the town with the wind, about sixty metres from one to the next, so skirts and hair lift along the boards
    // in a wave and not all at once.
    float pplGust(vec2 w){ float s=dot(w,uWind.xy), c=dot(w,vec2(-uWind.y,uWind.x));
      return uWind.z*(0.4+0.6*smoothstep(-0.3,1.0,sin(s*0.0045-uT*0.55)+0.5*sin(s*0.0105+c*0.006-uT*0.83))); }
    // A SKIRT ON ONE WHO SITS. It leaves the hips, goes over the two thighs, dips between them, comes down on either side and lies on
    // the seat or the sand in folds, its hem an uneven wave. Worked out as a height over the ground: at each place the thigh and the
    // shin under it, or the floor. (fa: the way round, 0 in front; s: how much cloth lies between here and the hips; G: the thighs'
    // angles and the knees'; fl: the floor's height; seat: 1 on a bench or a chair, where there is less room for it; sd: whose it is)
    float pplLeg(float z, float a, float k){ float sa=max(-sin(a),0.3), zk=acwTh*sa, yk=acwHY-acwTh*cos(a), R=1.8/max(sa,0.62);
      if(z<zk){ float t=z/zk; return mix(acwHY,yk,t)+mix(2.3,R,smoothstep(0.0,1.0,t)); }
      float b=a+k, dn=max(-2.8,-cos(b)/max(-sin(b),0.2)); return yk+R+(dn<0.0 ? dn*max(0.0,z-zk-1.25) : dn*(z-zk)); }      // (it goes on level over the kneecap and falls from there)
    // (a hand laid on the lap, z ahead of the hips: the arm that takes the wrist to just over the thigh there, or over the skirt
    //  that lies on it, and how far the wrist bends back for the palm to lie along it)
    vec3 pplOnLap(float z, float a, float k, float ln, float hy, float over){ vec2 r=acwReach(z,pplLeg(z,a,k)-acwHY+hy+0.45+over,ln,hy); return vec3(r,clamp((z<acwTh*max(-sin(a),0.3)-1.6 ? a : -1.5)-(r.x+ln+r.y),-1.15,0.4)); }
    // (where the middle of a leg is, s below its hip: x how far to the side it hangs, l and k its hip and its knee, f where its foot is, y how far that is turned)
    vec2 acwPost(float x, float l, float k, vec2 f, float y, float s){ float c=max(cos(l),0.3), t=s/c, z=t<acwTh ? -sin(l)*t : -sin(l)*acwTh-tan(clamp(l+k,-1.1,1.1))*(s-acwTh*c); return mix(vec2(x,z),f+acwR(vec2(x,z-f.y),-y),clamp(s/(acwHY-1.7),0.0,1.0)); }
    vec3 pplLap(float fa, float s, vec4 G, float fl, float seat, float sd){ vec2 er=vec2(sin(fa),cos(fa)); float u=clamp(s/8.0,0.0,1.3), e2=er.y*er.y, sm=0.5*(max(-sin(G.x),0.3)+max(-sin(G.y),0.3));
      // (how far the hem reaches: before her along the thighs, square enough at the corners to cover both; at the sides; and behind)
      float sA=mix(0.66,0.24,seat), sB=er.y>0.0 ? mix(0.76,0.87,seat)*mix(0.5,1.0,sm) : mix(0.5,0.08,seat), ad=mix(sA,sB,e2), pw=er.y>0.0 ? 2.0+min(u,1.0)*mix(0.7,1.15,seat) : 2.0;
      float fA=4.0*(fa+0.22*sin(2.0*fa+1.0))+sd*6.0, r=pow(pow(abs(er.x)/(4.2+s*sA),pw)+pow(max(abs(er.y),0.001)/((er.y>0.0 ? 3.28 : 4.3)+s*sB),pw),-1.0/pw)+s*ad*(1.0-0.6*seat)*(0.16*sin(fa+sd*6.28)+0.13*u*cos(fA)); vec2 q=er*r;
      float ax=abs(q.x), z=max(q.y,0.0), hl=pplLeg(z,G.x,G.z), hr=pplLeg(z,G.y,G.w), md=q.x/1.9, top=q.x<-1.9 ? hl : q.x>1.9 ? hr : mix(hl,hr,smoothstep(-1.0,1.0,md))-0.75*(1.0-md*md)*u;
      float f0=fl+0.2*seat-seat*3.6*smoothstep(5.6,7.6,q.y), dx=max(0.0,ax-2.7)/1.9, fall=exp(-dx*dx*dx)*smoothstep(-1.8,1.4,q.y), a=mix(f0,top,fall), k=s/2.3, b=f0+(acwHY+1.25-f0)*exp(-k*k);
      float h=clamp(0.5+0.5*(a-b)/0.9,0.0,1.0), y=mix(b,a,h)+0.225*h*(1.0-h)*4.0;
      y+=u*((0.12+0.42*u)*(0.5+0.5*cos(fA))*(1.0-0.72*fall)*(1.0-0.85*seat*(1.0-smoothstep(3.5,7.0,q.y))));
      return vec3(q.x,max(y,f0+0.32-0.24*seat),q.y); }
  `;
  // (aPose: x, z, heading, ground y; aMove: walk length (0: stays put), speed, phase 0..1, pose; aSk: skin rgb, scale; aHr: hair rgb and one-based speaker ID)
  // Poses: 0 standing, 1 walking, 2 sitting on a seat, 3 waving, 4 swimming, 5 playing, 6 lying in the sun, 7 sitting on the sand
  // Complementary coverage for the two resolutions. Pixel ownership is
  // deterministic, and opaque depth still works under hats and spectacles.
  const PPL_COVERAGE=`
    float faceRank(){
      vec2 ij=mod(floor(gl_FragCoord.xy),4.);
      vec2 a=mod(ij,2.),b=floor(ij*.5);
      return (4.*(2.*abs(a.x-a.y)+a.y)+2.*abs(b.x-b.y)+b.y+.5)/16.;
    }
  `;
  const PPL_THIN='if(vGd.z>faceRank()) discard;';
  // THE TONE of a person: forms turned softly from light to shade, as a painter models a figure against flat ground (the
  // town keeps its hard-edged shadow; a figure cut in two flat planes reads as a block). A little of the edge is kept so
  // the people still sit in the town's light; the form darkens a touch where it turns away from the eye.
  // THE LINE INSIDE THE FORM (L: the place on the figure at rest, and what is drawn there): strands in the hair, the folds of
  // a skirt running up from its hem, the crease of a trouser. Each line begins and ends by itself, swelling in between; it
  // keeps a pen's width on the picture near to, and is left out at a distance, as a draughtsman leaves it out.
  const PPL_LINE=`
    vec3 pplTone(vec3 c, vec3 N, vec3 V){ float nl=dot(N,BW_L);
      float lit=mix(smoothstep(-0.52,0.44,nl), smoothstep(-0.12,-0.02,nl), 0.2);
      lit*=0.84+0.16*smoothstep(0.02,0.5,dot(N,V));
      return mix(c*mix(vec3(0.54,0.49,0.70), vec3(0.3,0.3,0.58), uNight), c*mix(vec3(1.0), vec3(0.56,0.58,0.88), uNight), lit); }
    // (near to, as a poster is coloured: one flat warm colour to a thing, and one shape of shade on it with a soft edge, of the
    //  same colour a little deeper; no modelling round every form)
    // THE LIGHT DRAWS THE FIGURE (the steward's pictures of 2026-12-23): two tones to a thing and one clean edge between them, where the
    // form turns from the sun. The shade is deep and a little cool on cloth, deep and red on skin (skn), and is left flat. Against the
    // light a figure is dark, with a thin warm edge on the sun's side.
    // WHEN THE SUN IS LOW (lo.x: 0 by day, 1 with the sun at the edge of the town; lo.y: the same, but only where its light reaches) the same two tones draw
    // apart: the shade goes deep, hair most of all, which becomes one dark mass (hr), and the light turns orange; and one who stands against
    // the sun has a crisp edge of it down that side. (The steward's film stills of 2026-12-23. By day hair is still the darkest thing there is.)
    vec3 pplFlat(vec3 c, vec3 N, vec3 V, float skn, float soft, float hr, vec2 lo){ float low=lo.x, sun=lo.y; float nl=dot(N,BW_L), w=max(1.2*fwidth(nl),0.028+soft), lit=mix(smoothstep(-w,w,nl-0.03),smoothstep(-0.42,mix(0.62,0.98,skn),nl),mix(0.62,0.9,skn)*(1.0-0.3*hr)*(1.0-0.7*low)), amb=0.5+0.5*N.y, fill=max(dot(N,normalize(vec3(-BW_L.x,0.25,-BW_L.z))),0.0), back=smoothstep(0.3,-0.3,dot(BW_L,V)), r=1.0-max(dot(N,V),0.0);
      vec3 sh=mix(mix(vec3(0.56,0.51,0.54),vec3(0.655,0.465,0.31),skn)*(0.80+0.30*amb+0.22*fill),vec3(0.52,0.45,0.47),hr), lt=vec3(1.02,0.995,0.955)*(0.95+0.08*smoothstep(0.1,0.9,nl));
      // (skin: the shade is a warm brown and turns slowly, the edge that faces away goes a little deeper, and where the sky is mirrored there is a dull shine)
      vec3 sheen=(skn*(1.0-hr)*(1.0-uNight)*(1.0-0.6*low))*0.075*pow(max(dot(N,normalize(BW_L+V)),0.0),22.0)*vec3(1.0,0.9,0.78); c*=1.0-(1.0-hr)*mix(0.2,0.34,skn)*smoothstep(0.4,1.0,r);
      sh=mix(sh,mix(mix(vec3(0.40,0.32,0.42),vec3(0.52,0.35,0.33),skn),vec3(0.24,0.17,0.19),hr),low); lt=mix(lt,vec3(1.18,0.84,0.55),sun);
      vec3 o=mix(c*mix(sh,vec3(0.32,0.32,0.58),uNight), c*mix(lt,vec3(0.56,0.58,0.88),uNight), lit)+sheen; float e=mix(0.62,0.52,sun), rim=lit*back*smoothstep(e,e+mix(0.08,0.05,sun),r)*(1.0-uNight);
      return mix(o, mix(c*vec3(1.16,1.04,0.86)+vec3(0.085,0.05,0.018), c*0.5+vec3(0.60,0.255,0.065)*(1.0-0.62*hr),sun), rim); }
    // THE WRINKLES. Where cloth is gathered by a joint it buckles: inside a bent elbow, behind a knee, at the ankle where a
    // trouser breaks on the shoe, across a lap, across a shirt that is pulled. A height is worked out for the place (L, at
    // rest; b: how far the joint there is bent) and the light is turned by its slope (pplBump), so a wrinkle has a lit side
    // and a shaded one and costs no triangles. The same waves give the lines in the deepest of them (pplInk).
    float pplWave(vec4 L){ return L.w>7.5 && L.w<8.5 ? (L.y-24.8)*3.4+0.9*sin(L.z*1.4+L.x*0.8) : (L.y-10.5)*2.9+0.8*sin(L.z*1.2+L.x*0.9); }   // (a sleeve's rings about the elbow; a trouser's about the knee)
    float pplKind(float k){ return k>5.5 && k<6.5 ? 0.0 : k<9.5 ? k : (k>10.5 && k<11.5) || (k>13.5 && k<14.5) ? 6.0 : (k>11.5 && k<12.5) || (k>15.5 && k<17.5) || (k>23.5 && k<25.5) ? 7.0 : 0.0; }
    float pplWrinkle(vec4 L, float b){ float k=pplKind(L.w), y=L.y;
      if(k>7.5 && k<8.5){ float e=y-24.8; return (0.32+0.68*min(b,1.6))*0.16*exp(-e*e*0.16)*sin(pplWave(L)); }
      if(k>3.5 && k<5.5 || k>8.5 && k<9.5){ float e=y-10.5, w=0.8*sin(L.z*1.2+L.x*0.9);
        return (0.22+0.78*min(b,1.5))*0.14*exp(-e*e*0.11)*sin(pplWave(L))+0.13*(1.0-smoothstep(2.4,6.2,y))*sin(y*3.6+w)+0.07*smoothstep(15.5,18.5,y)*sin((y-0.9*abs(L.x))*1.7+w); }
      if(k>5.5 && k<7.5) return (0.3+0.7*min(b,1.0))*0.09*smoothstep(19.5,22.5,y)*(1.0-smoothstep(27.0,30.5,y))*sin(y*1.5+L.x*0.75*clamp(L.z*0.8,-1.0,1.0)+0.7*sin(L.x*0.8+L.z));
      return 0.0; }
    vec3 pplBump(vec3 N, vec3 P, float h, float s){ vec3 dx=dFdx(P), dy=dFdy(P), r1=cross(dy,N), r2=cross(N,dx); float det=dot(dx,r1);
      return normalize(abs(det)*N-sign(det)*s*(dFdx(h)*r1+dFdy(h)*r2)); }
    float pplStroke(float v, float w, float f){ float a=f*0.9+1e-4; w=max(w,0.55*f); return 1.0-smoothstep(w-a,w+a,abs(v)); }
    float pplHash(float n){ return fract(sin(n*12.9898)*43758.5453); }
    float pplWrLine(vec4 L, float sl){ float sv=L.w>7.5 && L.w<8.5 ? 1.0 : 0.0, e=L.y-(sv>0.5 ? 24.8 : 10.5), fq=sv>0.5 ? 3.4 : 2.9;   // a wrinkle's line, in the two or three deepest at a bent elbow or knee
      float u=pplWave(L)/6.28318+0.25, q=pplHash(floor(u)+sv*5.0), a=atan(L.x-sign(L.x)*(sv>0.5 ? 5.6 : 1.95),sv>0.5 ? L.z : -L.z)-(q-0.5)*1.1, g=smoothstep(0.55,1.2,sl)*exp(-e*e*(sv>0.5 ? 0.3 : 0.22))*smoothstep(0.1,0.5,q+0.4*sl)*pow(max(cos(clamp(a*(1.0+0.35*q),-1.5708,1.5708)),0.0),1.3);   // (a stroke on the inside of the bend, dying out on either side: a line right round the limb cuts it in pieces)
      return pplStroke((fract(u)-0.5)*6.28318/fq, 0.05*g, fwidth(u)*6.28318/fq)*smoothstep(0.0,0.2,g)*0.7; }
    float pplInk(vec4 L, float d, float sl){ float k=pplKind(L.w), far=1.0-smoothstep(140.0,260.0,d);   // (sl: how slack the cloth is there, or how far a joint is bent)
      if(k<0.5 || far<=0.0) return 0.0;
      if(k<2.5) return 0.0;                                                                                // (hair: pplHair, e2_paint.js)
      if(k<3.5){ float a=atan(L.x,L.z), r=length(L.xz), u=(7.0*(a+0.25*sin(2.0*a+1.0))+0.6*sin(L.y*0.22+0.4))/6.28318;   // a skirt: a line in each fold's hollow (the folds: PPL_VTX, "the cloth")
        if(abs(a)>3.08) return 0.0; float top=20.2+1.6*sin(2.0*a+0.7)+0.9*sin(5.0*a+1.9)-2.4*pplHash(floor(u)), g=(1.0-smoothstep(top-6.0,top,L.y))*(0.55+0.45*sin(3.0*a+2.1));
        float fw=fwidth(u)*6.28318*r/7.0, fo=pplStroke((fract(u)-0.5)*6.28318*r/7.0, min(0.085,1.1*fw)*g, fw)*smoothstep(0.0,0.2,g)*far*0.9*smoothstep(0.25,0.8,sl);
        if(sl>1.5 && L.y<20.6){ float un=u*2.0, ci=floor(un), h1=pplHash(ci+11.0), h2=pplHash(ci+29.0), y0=18.6-3.0*h1*h1, y1=12.2+4.6*h2*h2, t=(y0-L.y)/(y0-y1), wv=0.07*sin(L.y*0.55+h1*6.0);   // (sitting: long strokes fanning from the hip to the hem, no two of a length)
          float gg=t>0.0 && t<1.0 ? pow(sin(3.14159*pow(t,0.7)),0.6) : 0.0, f2=fwidth(un)*3.14159*r/7.0; fo=max(fo*0.4, pplStroke((fract(un)-0.5+wv)*3.14159*r/7.0, min(0.075,1.2*f2)*gg, f2)*smoothstep(0.0,0.2,gg)*step(0.16,h2)*far*0.85); }
        if(L.y>23.0){ float hi=25.95, t2=24.9-2.6*pplHash(floor(u*2.0)+5.0), g2=smoothstep(hi,hi-0.35,L.y)*smoothstep(t2-0.2,t2+1.2,L.y);   // (sewn on at the waist: the seam, and the gathers under it)
          fo=max(fo, max(pplStroke((fract(u*2.0)-0.5)*3.14159*r/7.0, 0.05*g2, fwidth(u)*6.28318*r/7.0)*smoothstep(0.0,0.2,g2)*0.75, pplStroke(L.y-hi+0.06,0.035,fwidth(L.y))*0.8)*far); }
        return max(fo, pplStroke(L.x, 0.05, fwidth(L.x))*(1.0-smoothstep(0.42,0.7,sl))*(1.0-smoothstep(15.0,18.0,L.y))*far*0.7); }   // (and where it is pressed on the legs, the hollow between them)
      if(k<5.5){ float v=abs(L.x)-(k<4.5 ? 2.03 : 1.88);                                                   // a trouser: the crease, front and back
        return max(pplWrLine(L,sl)*far, pplStroke(v, 0.04, fwidth(v))*(1.0-smoothstep(16.5,20.4,L.y))*smoothstep(0.7,1.8,L.y)*far*0.6); }
      if(k>6.5 && k<7.5 && L.y<25.5){ float a=atan(L.x,L.z), r=length(L.xz), u=(7.0*(a+0.25*sin(2.0*a+1.0))+0.6*sin(L.y*0.22+0.4))/6.28318;   // a shirt worn out: a stroke up from the hem in some of its folds
        if(abs(a)>3.08) return 0.0; float hh=pplHash(floor(u)+3.0), top=20.6+4.2*hh, g=(1.0-smoothstep(top-3.4,top,L.y))*step(0.3,hh);
        return pplStroke((fract(u)-0.5)*6.28318*r/7.0, 0.06*g, fwidth(u)*6.28318*r/7.0)*smoothstep(0.0,0.2,g)*far*0.75; }
      if(k>7.5 && k<9.5) return pplWrLine(L,sl)*far;                                                       // cloth on an arm or a leg
      if(k>5.5 && k<6.5 && L.y<28.0){ float a=atan(L.x,L.z), r=length(L.xz), u=(7.0*(a+0.25*sin(2.0*a+1.0))+0.6*sin(L.y*0.22+0.4))/6.28318;   // a bodice gathered at the belt
        if(abs(a)>3.08) return 0.0; float top=24.6+2.6*pplHash(floor(u)+7.0), g=smoothstep(22.9,23.5,L.y)*(1.0-smoothstep(top-1.8,top,L.y));
        return pplStroke((fract(u)-0.5)*6.28318*r/7.0, 0.06*g, fwidth(u)*6.28318*r/7.0)*smoothstep(0.0,0.2,g)*far*0.8; }
      return 0.0; }
  `;
  // THE CONTOUR, for the ink pass: a brush's line, not a ruled one. Heavy under a form and on the side turned from the
  // light, fine where the light falls; it swells and thins slowly along a limb (never in nicks); finest at the hands and on
  // the face. Its width is kept to the picture, so a face seen close is not boxed in black. (The kit's own line is set to
  // nothing for the people: inkMat below.)
  // Near to, two lines are drawn, as a poster's figures are: a heavy one round the whole figure (outer: drawn a little behind it, so
  // it shows only where nothing of the figure is behind the line), and a fine one for whatever lies in front of the rest of it, an
  // arm across a coat or a chin over a collar. Far off there is one line, between the two.
  // A LINE MAY CLOSE ROUND A SHAPE ONLY WHERE IT PASSES IN FRONT OF ANOTHER (the steward's rule, 2026-12-23: a finger with a dark
  // crease all round its root looks cut off). Where one form grows out of another, a finger or the thumb out of the hand, a toe out
  // of the foot, the inner line thins as it comes to the root and is gone before it gets there (jn). The line round the whole
  // figure needs none of this: it is drawn behind the figure, and cannot cross it.
  // Near to there is one line for both now, in the manner of Cora's (g_cora.js; the steward's own figure): pushed out only across the
  // look, never toward the lens, so it lies round a form and never on it; a hair where the sun falls, and heavy in the shade. What would
  // close round a root (jn, below) is set back behind the hand or the trunk instead, and hair likewise: there it shows round the figure only.
  const PPL_JN=`float jn=1.0; if(part>7.5 && part<9.5 && vLn.y<18.6 && aPS.z<27.5) jn=lnc>25.5 && lnc<26.5 ? 1.0-smoothstep(16.15,16.95,vLn.y) : lnc>26.5 ? 1.0-smoothstep(17.25,18.05,vLn.y) : lnc<0.5 ? smoothstep(16.68,17.2,vLn.y) : 1.0;
      else if(part>5.5 && part<7.5 && aPS.y<1.0 && vLn.y<1.6) jn=lnc>25.5 ? smoothstep(3.05,3.75,vLn.z) : 1.0-smoothstep(2.7,3.3,vLn.z);
      else if(part>2.5 && part<4.5 && opt<22.5) jn=smoothstep(29.4,27.4,vLn.y);   // (nor has the arm, until it is clear of the trunk)
      else if(part<0.5 && lnc<27.5) jn=1.0-smoothstep(0.04,0.25,(aPS.x-part)*2.5);   // (and where the trunk runs into the arm it has none: it was left as a slit in the cloth beside the armpit)
`;
  // (gd: on the sand the line lies clear of the ground; not a skirt's, which is spread out there and has its line under it, not on it)
  const PPL_ONELINE=PPL_JN+`
      { float il=smoothstep(-0.68,0.64,dot(nn,BW_LV))*(1.0-0.66*hemL), hair=floor(aPS.y+0.01)==8.0 ? 1.0 : 0.0; wd=mix(wd*1.3,min(0.155,cd*0.0042)*mix(1.47,0.105,pow(il,0.87))*sw*tp,nr);
        vec3 vw=normalize(bp-cameraPosition); bp+=(nn-vw*dot(nn,vw))*wd*aSk.w; float gd=pose>5.5 && part<9.5 ? wp0.y+gyL+0.28 : -1e4; bp.y=max(bp.y,gd); bp+=vw*min((0.07+max(1.4*(1.0-jn),5.4*hair))*aSk.w,max(bp.y-gd,0.0)/max(-vw.y,0.02)); }`;
  const PPL_CONTOUR=(outer,one)=>`{ vec3 nn=normalize(n); if(hemL>0.0) nn=normalize(mix(nn,normalize(vec3(p.x,0.0,p.z)+vec3(1e-3)),0.85*hemL)); float sd=max(smoothstep(-0.6,0.7,-dot(nn,BW_LV)),0.66*hemL);   // (a hem that lies on the ground has the dark under it: it is drawn)
      // (outer: set back behind the figure, but never so far that the ground hides it: a hem or a calf that lies on the sand has its line too)
      // (near to, a pen whose weight tells the light: a hair's breadth where the sun falls, and four times that on the side turned
      //  from it and underneath ("weighting linework to indicate shadow or lightening linework to indicate lighted side", the
      //  steward, 2026-12-23). Far off, where a figure is an inch high, the line carries it, and stays as it was)
      float nr=1.0-smoothstep(130.0,330.0,cd), sw=mix(0.82+0.3*sin(vLn.y*0.42+vLn.x*0.55+ph*40.0),0.96+0.1*sin(vLn.y*0.31+vLn.x*0.4+ph*40.0),nr);
      float tp=(part>7.5 && part<9.5 && vLn.y<19.2) ? mix(0.5,0.62,nr) : (part>4.5 && part<5.5) ? (lnc>20.5 && lnc<21.5 && vLn.z>2.0 && vLn.y<37.9 ? mix(1.0,0.5,smoothstep(34.4,35.1,vLn.y)) : 0.7) : 1.0;   // (under the chin, where the head passes before the neck, it is whole)
      float wd=mix(clamp(cd*0.0029,0.032,3.0)*mix(0.55,1.5,sd), cd*0.00115*mix(0.5,1.2,smoothstep(0.12,0.88,sd)), nr)*sw*tp;
      wd*=1.0+0.3*smoothstep(240.0,700.0,cd)-0.4*smoothstep(900.0,1700.0,cd);
      ${one ? PPL_ONELINE : outer ? 'wd*=mix(1.5,1.1,nr); bp+=nn*wd*aSk.w; float gd=pose>5.5 ? wp0.y+gyL+0.28 : -1e4; bp.y=max(bp.y,gd); vec3 vw=normalize(bp-cameraPosition); bp+=vw*min(5.5*aSk.w,max(bp.y-gd,0.0)/max(-vw.y,0.02));' : `wd*=mix(0.7,1.0,smoothstep(150.0,300.0,cd));
      ${PPL_JN}      bp+=nn*(wd*jn-0.03*(1.0-jn))*aSk.w;`} }`;
  // (whatever turns the way a point faces turns the second direction with it: written once, for every joint there is)
  const pplCarry=s=>s.replace(/\bn\.(xy|yz|xz)=acwR\(n\.\1,([^;]*)\);/g,(m,a,b)=>m+` tg.${a}=acwR(tg.${a},${b});`);
  // (the slope of the flesh is worked out on the body at rest, where the maps were measured, and carried round with the joint: vRN is the way the skin
  //  faces at rest, vTg a second direction that turns with it, acwTan at rest. Worked out on the moved body, each small triangle that a swung arm
  //  had squeezed gave a slope of its own, and the breast broke into teeth: the steward's marks, 2026-12-24)
  const PPL_TURN=`vec3 pplTurn(vec3 N, float h){ vec3 R=normalize(vRN), B=pplBump(R,vLn.xyz,h,1.0), d=acwTan(vLn.x), t0=normalize(d-R*dot(d,R)), t=normalize(vTg-N*dot(vTg,N)); return normalize(N*dot(B,R)+t*dot(B,t0)+cross(N,t)*dot(B,cross(R,t0))); }\n`;
  const PPL_VTX=(ink)=>pplCarry(`{
    float hemL=0.0, gyL=0.0, hd; vec2 pos=pplWhere(hd); acwPA=pos; { float q=floor(aOff.w/131072.0); if(q>0.5 && acwBd<0) hd+=(q-32.0)/31.0*0.7*(1.0-acwOn); }
    if(aMove.x>0.5 && acwGo<0.5 && (acwJz<0.999 || abs(acwRz)>0.001)) hd=acwTurn(hd,atan(sin(hd)+0.0001,cos(hd)*acwJz+acwRz),1.0-acwOn);   // (one who walks past the little tram turns their steps the way they are going: out of its lane as it comes, back in behind it)
    // (one who goes over to the side as they walk is turned that way: pplOffPut)
    float pose=aMove.w, L=aMove.x, ph=aMove.z, part=floor(aPS.x+0.002), wA=clamp((aPS.x-part)*2.5,0.0,1.0); acwBody(aSk.w,fract(ph*1699.3)-0.5);   // (wA: how far a point of the trunk goes with the arm on its side; an arm goes wholly: fbTop, e3_body.js)
    // (which part this point is on: a leg works out its own foot, an arm its own habits, and the rest of the figure neither.
    //  Nearly all of what a person costs is here, and it is paid at every point.)
    bool pSk=part>9.5, pLg=(part>0.5 && part<2.5) || (part>5.5 && part<7.5), pLf=part<1.5 || (part>5.5 && part<6.5), pArm=(part>2.5 && part<4.5) || (part>7.5 && part<9.5), pTh=part>0.5 && part<2.5 && bp.y>15.9 || part<0.5 && bp.y<21.85, pLeg=pLg || pTh;   // (pTh: a point of the seat or the groin, or of the shirt or coat that hangs over them, which goes with both thighs)
    wA=pArm ? 1.0 : part<0.5 && wA>0.004 ? wA : 0.0; pArm=wA>0.0; float wA0=wA;   // (wA0: the same as it is at rest, whatever a pose spreads. Paint and light go by the place on the body: by the spread one the red of her suit stopped short at the side when she leaned back)
    float lnc=floor(fract(aPS.y)*32.0+0.5), lk=part>4.5 && part<5.5 && lnc>27.5 ? 1.0-smoothstep(31.0,35.4,bp.y) : 0.0; vLn=vec4(bp,lnc); if(part>4.5 && part<5.5 && lnc>27.5) vLn.x=(aPS.z-19.0)*2.5; if(part>4.5 && part<5.5 && lnc>1.5 && lnc<2.5) vLn.w=2.0+(aPS.z-19.0);   // (lk: how far a lock of long hair lies on the shoulders and not on the head; across it, in place of x)
                                               // (the place on the figure at rest, and what is drawn there: PPL_LINE)
    // (nobody stops dead with a foot in the air: they finish the step, the foot in the air is set down beside the other, and they set
    //  off again from there. ez: how much of the step is left)
    float ez=1.0; if(acwId>0.5 && acwId<16.5) ez=acwTa>=0.0 && uT<acwRs ? 1.0-smoothstep(acwSt-0.1,acwSt+0.15,acwTa) : smoothstep(0.0,0.2,uT-acwRs);
    float d=acwTW*aMove.y+ph*L*2.0, wph=0.0, walk=step(0.5,pose)*step(pose,1.5)*step(0.004,ez)*(acwBd<0 ? 1.0 : 0.0);
    // (the story's own people, e4_cast.js: their walk comes as the way gone so far and the pace; aAct and aAim hold the arms the story
    //  moves, how far into talk they are with the mouth in its fraction, and a nod)
    bool own=acwId<-0.5; if(own){ d=L-1.0; ez=smoothstep(1.0,9.0,aMove.y); if(ez<0.005) walk=0.0; }
    float spk=own ? step(1.0,aAim.y) : aHr.w==uSpeaker.x && uSpeaker.x>0.5 ? 1.0 : 0.0, spT=own ? floor(aAim.y)/31.0 : uTalk, spJ=own ? fract(aAim.y)*0.27 : uSpeaker.z;
    float vv=aMove.y; if(acwGo>0.5){ walk=1.0; ez=acwEz; vv=acwVv; d=acwFw*acwMv;
      if(acwId>16.5){ float k=floor(acwId+0.004)-17.0; d+=aAct.w; if(mod(k,2.0)>0.5) ez=smoothstep(0.0,5.0,acwLg-acwMv); if(k>1.5) ez=min(ez,smoothstep(0.0,0.35,acwTa)); } }
    // who is walking (packed over the figure's details by pplManner): how old, 0 to 1; a woman; how lively, 0 to 1 (the same
    // number their voice has); one who pushes a rolling chair; one in a skirt. A child has none of it, and is lively.
    float mn=floor(aOff.w/1024.0), old=mod(mn,4.0)/3.0, fem=mod(floor(mn/4.0),2.0), vig=aSk.w<0.75 ? 1.0 : mod(floor(mn/8.0),4.0)/3.0, pusher=mod(floor(mn/32.0),2.0), skt=mod(floor(mn/64.0),2.0);
    float h1=fract(ph*53.17), h2=fract(ph*171.31), h3=fract(ph*7.713+0.31);
    // WHOSE BODY THIS IS. No two are built alike: the frame (how long the legs are for the back, acwBody; how wide the shoulders and the
    // hips; how the legs stand, knees in or out), how much flesh there is on it (fat: 0 the study's average, 1 its heavy one, less than 0
    // lean) and where it is carried (pear: above 0 more on the belly, below it more on the hips, thighs and arms). How a person walks follows from these
    float sz=mod(aOff.z,128.0)*0.01, grown=step(0.75,aSk.w), fat=grown*(sz>0.0 ? clamp(-0.5+1.75*(sz-0.83)+50.0*pow(max(sz-0.83,0.0),4.0)+0.2*(fract(h2*9.13)-0.5)+0.12*old,-0.5,1.2) : 0.9*h2*h2-0.3), fatP=max(fat,0.0), pear=fract(h1*23.7)-0.5+0.15-0.25*fem;
    // EVERY WOMAN HER OWN SHAPE (the steward, 2026-12-27, asked if they should be fuller or slimmer: "They should vary amongst characters"). Three numbers of
    // her own, each from -1 to 1: the breast (small to full; fuller, as a rule, on one who carries more), the hips and seat (narrow to broad), the waist (straight
    // to drawn in). Nought is the measured figure. A frock hangs over it and shows about two thirds. The story's own people keep the figure they were drawn with.
    vec3 wsh=vec3(0.0); if(fem>0.5 && grown>0.5 && acwId>-0.5) wsh=clamp(vec3(2.0*fract(h1*61.7)-1.0+0.45*fat,2.0*fract(h2*41.3)-1.0+0.25*fat,2.0*fract(h3*29.3)-1.0-0.5*fatP),-1.0,1.0)*vec3(1.0-0.36*skt,1.0,1.0);
    float limp=old>0.6 ? step(0.8,fract(h2*17.3))*(fract(h3*3.3)>0.5 ? 1.0 : -1.0) : 0.0;                  // (a sore hip, now and then, among the old: which side)
    acwPz=(1.0-step(3.5,pose)*step(pose,6.5))*(0.83*old*old-(1.15+0.3*(h2-0.5))*(1.0-0.35*step(1.5,pose)*step(pose,2.5)));   // (as pz below, at the shoulders)
    // the joints: thighs and knees, shoulders and elbows (positive swings back), the arms' lift out to the side
    float legL=0.0, legR=0.0, knL=0.04, knR=0.04, armL=-0.04, armR=-0.04, hng=0.12+fem*mix(-0.035,0.05,skt), armZL=-hng, armZR=hng, elL=-0.2, elR=-0.2, elZL=0.0, elZR=0.0, bodyY=0.0, lie=0.0, lap=0.0, stnd=1.0;
    armZL-=0.1*skt+0.07*max(wsh.y,0.0); armZR+=0.1*skt+0.07*max(wsh.y,0.0);                                                                       // (in a skirt or a long coat the arms hang a little wider, clear of it)
    // the trunk moves too, not only the limbs: lean (forward is positive), twist (the shoulders against the hips), roll (the
    // shoulders' tilt), sway (the hips over one foot or the other), rise (the chest with the breath), shrug, the head's own tilt
    float lean=0.0, twist=0.0, hipTw=0.0, roll=0.0, sway=0.0, rise=0.0, shrug=0.0, hroll=0.0, swell=0.0;
    // the feet (their pitch, less the leg's; the bend of the toes; how far they turn out) and the hands (the wrist; how far the
    // fingers are closed: 0 at ease, 1 a fist, below 0 spread; pt1: the first finger held straight)
    float ahead=0.0, ftw=0.0;                                                                              // (how far this leg's foot is ahead of the hips; how far it is turned from the way the body faces)
    float ftL=0.0, ftR=0.0, toL=0.0, toR=0.0, frL=0.0, frR=0.0, tout=0.16, wrL=0.0, wrR=0.0, gpL=0.05, gpR=0.05, ptF=0.0, thA=0.0, thM=0.0, fxR=0.0, roR=0.0, fxL=0.0, roL=0.0, prp=0.0;   // (prp: propped on the hands)
    if(walk>0.5){ float run=smoothstep(40.0,62.0,vv), C=acwStride(vv,aSk.w,old)*(1.0-0.08*fatP)*(1.0-0.12*abs(limp))/aSk.w, b=mix(0.62+0.03*old,0.38,run), c=d/(C*aSk.w)+h2;
      if(acwGo>1.5){ float n=max(1.0,floor(acwLg/(0.5*C*aSk.w)+0.75)); C=2.0*acwLg/(n*aSk.w); c=d/(C*aSk.w)+0.5*b-acwOff(run)/C; }   // (so many whole steps: each begins with one foot flat right under the hip, where it stood, and the other passing it)
      wph=6.28318*fract(c)-1.5708; float sw=sin(wph), cw=cos(wph), H=acwHip(c,C,b,run)-0.06*old-0.10*max(0.0,limp*sw)*abs(limp);   // (a hair lower in age and on a sore side: on a leg this straight 0.3 and 0.6, as it was, bent an old knee to 41 degrees, and whole parties went crouched)
      // (setting off and stopping, ez on its way between 0 and 1: the foot that is down stays where it is and only the other one moves, out
      //  of the stand or into it. Both were brought to their places at once until 2026-12-24, and the shoes slid under everyone who started
      //  or stopped. es: those whose steps are not fitted to the way they go, on an errand or in the story, still ease the lot)
      bodyY=(H-acwHY)*ez; tout=0.09+0.08*fatP; stnd=1.0-ez; float es=own || acwGo>0.5 && acwGo<1.5 ? ez : acwGo>1.5 ? 1.0 : smoothstep(0.0,0.3,ez), Hz=acwHY+bodyY, eg=smoothstep(0.0,acwGo>1.5 ? 0.06 : 0.25,ez);
      if(pSk || pTh || (pLeg && pLf)){ float q=fract(c), dn=step(q,b); vec4 f=acwFoot(q,C,b,run); f.x*=mix(ez,es,dn); f.y=mix(1.7,f.y,mix(ez,es,dn)); f.zw*=mix(ez,es,dn); if(pLf) ahead=f.x; vec2 g=acwLeg(f.x,f.y-Hz); legL=g.x*eg; knL=mix(0.04,g.y,eg); ftL=f.z-legL-knL*eg; toL=f.w; frL=0.2*(1.0-dn)*sin(3.14159*clamp((q-b)/(1.0-b),0.0,1.0))*eg; }
      if(pSk || pTh || (pLeg && !pLf)){ float q=fract(c+0.5), dn=step(q,b); vec4 f=acwFoot(q,C,b,run); f.x*=mix(ez,es,dn); f.y=mix(1.7,f.y,mix(ez,es,dn)); f.zw*=mix(ez,es,dn); if(!pLf) ahead=f.x; vec2 g=acwLeg(f.x,f.y-Hz); legR=g.x*eg; knR=mix(0.04,g.y,eg); ftR=f.z-legR-knR*eg; toR=f.w; frR=-0.2*(1.0-dn)*sin(3.14159*clamp((q-b)/(1.0-b),0.0,1.0))*eg; }   // (frL, frR: clear of the ground a foot hangs with its inner edge up, and comes level as it is set down)
      thA=0.0155*C; thM=-0.0055*C;                                                                          // (about how far the thighs go, for the cloth over them)
      // (the arms swing against the legs, the forearm a little after the upper arm and the hand after that; wider the brisker
      //  and the livelier, less in age; the shoulder goes with its arm and the hip with its leg; the weight rides over the foot
      //  on the ground, more in the hips of a woman and the shoulders of a man)
      float A=(0.12+0.0095*min(vv,40.0)/sqrt(aSk.w))*(0.7+0.6*vig)*(1.0-0.4*old)*(1.0+0.5*run), e0=0.16+0.12*h1+0.12*old+1.15*run;
      if(pArm){ armL=-sw*A-0.02; armR=sw*A-0.02; elL=-e0-1.25*A*(0.5+0.5*sin(wph-0.45)); elR=-e0-1.25*A*(0.5-0.5*sin(wph-0.45));
      wrL=-0.45*A*sin(wph-1.0); wrR=0.45*A*sin(wph-1.0); gpL=gpR=mix(0.1+0.12*h3,0.75,run); armZL-=0.05*abs(sw); armZR+=0.05*abs(sw); elZL=0.06; elZR=-0.06; }
      twist=-(0.07+0.24*A)*sw; hipTw=(0.05+0.035*fem)*sw; sway=-(0.5+0.25*fem+0.2*old)*cw; roll=(0.034-0.014*fem+0.02*vig)*cw; lean=0.015+0.0016*vv+0.12*run-0.05*fatP;
      sway*=1.0+0.45*fatP; roll+=0.05*max(0.0,limp*sw)*limp; armZL-=0.05*fatP; armZR+=0.05*fatP;            // (a heavy one rocks from foot to foot, leans back against the belly and carries the arms wide)
      sway*=ez; twist*=ez; hipTw*=ez; roll*=ez; if(pArm){ armL=mix(0.0,armL,ez); armR=mix(0.0,armR,ez); elL=mix(-0.3,elL,ez); elR=mix(-0.3,elR,ez); }
      if(pusher>0.5){ armL=0.18; armR=0.18; armZL=-0.26; armZR=0.26; elL=elR=-1.95; elZL=0.17; elZR=-0.17; gpL=gpR=0.95; wrL=wrR=0.0; twist*=0.3; lean+=0.07; } }
    // (turning where they stand: the foot on that side is lifted, turned and set down, then the other comes after)
    if(abs(acwTd)>0.05 && pose<1.5 && (walk<0.5 || ez<0.3)){ float sd=acwTd>0.0 ? 1.0 : -1.0, x=acwTx, eb=x*x*(3.0-2.0*x), k=min(1.0,abs(acwTd)/0.7), u1=clamp(x/0.52,0.0,1.0), u2=clamp((x-0.48)/0.52,0.0,1.0); k*=walk>0.5 ? 1.0-smoothstep(0.0,0.3,ez) : 1.0; float kl=k*sin(3.14159*(sd>0.0 ? u1 : u2)), kr=k*sin(3.14159*(sd>0.0 ? u2 : u1));
      legL-=0.26*kl; knL+=0.55*kl; ftL-=0.12*kl; legR-=0.26*kr; knR+=0.55*kr; ftR-=0.12*kr; sway-=0.5*(kl-kr); { float u=pLf==(sd>0.0) ? u1 : u2; ftw=clamp((u*u*(3.0-2.0*u)-eb)*acwTd,-1.25,1.25); } }
    float sit=step(1.5,pose)*step(pose,2.5);
    // (what one who stays put is doing: the pace of a walker is no use to them, so it is written there. g_rest.js, g_walks.js)
    float kd=acwId>23.5 ? floor(acwId+0.004)-24.0 : L<0.5 ? aMove.y : 0.0, up=acwId>21.5 && acwId<23.5 ? (acwId<22.5 ? smoothstep(0.0,1.2,acwTa) : 1.0-smoothstep(0.0,1.2,acwTa)) : 0.0, st=acwId>23.5 ? smoothstep(0.05,0.8,acwTa) : 1.0, dP=0.0, dY=1.0;   // (up: getting up from a seat or off the sand, or sitting down; st: settling to it)
    float pitL=0.0, pitR=0.0, rgx=0.0, rgz=0.0, spL=0.0, spR=0.0, ast=0.0;   // (ast: astride, the knees apart round a horse)
    // SITTING ON A SEAT. The hips are where the seat bears them, the feet on what is under it (its height is in kd, in half
    // units over 16; nothing said: a bench's), and the leg between is worked out, as it is for one who walks. The ways of
    // sitting: 0 upright, 1 the legs stretched out, 2 bent forward, the elbows on the knees, 3 behind a newspaper, 4 an arm
    // along the back of the seat, 5 a fan, or something to eat, 6 astride a horse, the hands on its pole or reins
    float layL=0.0, layR=0.0, fdL=0.0, fdR=0.0, over=fem>0.5 ? 0.45 : 0.15;                               // (lay: this hand lies on the lap, palm down; fd: the bend of its wrist)
    if(sit>0.5){ float way=mod(kd,16.0), fl=floor(kd/16.0)*0.5, hy=2.05; fl=(fl<0.1 ? 9.2 : fl)/aSk.w; hy=mix(hy,acwHY-fl,up); bodyY=hy-acwHY; lap=1.0-smoothstep(0.25,0.9,up); gpL=gpR=0.2;
      if(way>0.5 && way<1.5) lean=-0.2; else if(way>1.5 && way<2.5) lean=0.5; else if(way>2.5 && way<3.5) lean=-0.06; else lean=-0.05+0.05*h2; lean=lean*(1.0-up)+0.62*sin(3.14159*up); acwCu=(1.0-up)*(way>0.5 && way<1.5 ? 0.36 : way>1.5 && way<2.5 ? 0.2 : 0.1+0.16*h1+0.12*old);
      if(pLeg || pSk || pArm){ float zl=8.2+0.9*h1, zr=8.0+1.1*h2; if(way>0.5 && way<1.5){ zl=14.6; zr=15.4; } else if(h3<0.22){ zl=5.4; zr=10.2; }
        zl=mix(zl,8.2,up)-8.2*up; zr=mix(zr,8.2,up)-8.2*up;   // (getting up, the feet stay where they are and the hips come forward over them)
        if(fl<13.2){ vec2 a=acwLeg(zl,1.7-fl-hy), b=acwLeg(zr,1.7-fl-hy); legL=a.x; knL=a.y; legR=b.x; knR=b.y; }
        else { legL=legR=-1.5; knL=1.25+0.3*sin(uT*(1.6+h1)+ph*40.0); knR=1.25-0.3*sin(uT*(1.6+h1)+ph*40.0); pitL=pitR=0.35; }
        if(way>5.5 && way<6.5){ legL=-0.92; legR=-0.86; knL=0.86; knR=0.92; pitL=pitR=-0.1; ast=aSk.w<0.75 ? 2.0 : 1.4; } }   // (too short for the seat: the legs hang, and swing)
      if(pArm){ vec2 a=vec2(6.4+0.8*h1,4.6), b=vec2(6.2+1.0*h2,4.6); armZL=-0.1; armZR=0.1; elZL=0.25; elZR=-0.25; wrL=wrR=-0.5;
        if(way>1.5 && way<2.5){ a=vec2(10.4,6.0); b=vec2(10.9,6.0); elZL=0.7; elZR=-0.7; gpL=gpR=0.5; }
        else if(way>5.5 && way<6.5){ a=vec2(9.4,9.4); b=vec2(9.6,12.4); armZL=0.02; armZR=-0.02; elZL=0.5; elZR=-0.5; gpL=gpR=0.95; wrL=wrR=0.1; }
        else if(way>2.5 && way<3.5){ a=vec2(8.6,11.4); b=a; armZL=-0.2; armZR=0.2; elZL=0.05; elZR=-0.05; gpL=gpR=0.95; wrL=wrR=0.2; }
        else if(way>4.5 && way<5.5){ b=vec2(6.4,12.8+0.9*sin(uT*7.0+ph*9.0)); elZR=-0.5; gpR=0.8; }
        a=acwReach(a.x,a.y,lean,hy); b=acwReach(b.x,b.y,lean,hy); armL=a.x; elL=a.y; armR=b.x; elR=b.y;
        if((way<1.5 || way>3.5 && way<5.5) && up<0.5){ vec3 q=pplOnLap(5.3+1.0*h1,legL,knL,lean,hy,over); armL=q.x; elL=q.y; fdL=q.z; layL=1.0-up; wrL=0.0; if(way<1.5){ q=pplOnLap(5.1+1.3*h2,legR,knR,lean,hy,over); armR=q.x; elR=q.y; fdR=q.z; layR=1.0-up; wrR=0.0; } }
        if(way>3.5 && way<4.5){ armR=0.45; armZR=1.35; elR=-0.25; elZR=0.0; wrR=0.0; }
        armL=mix(armL,0.0,up); armR=mix(armR,0.0,up); elL=mix(elL,-0.3,up); elR=mix(elR,-0.3,up); armZL=mix(armZL,-0.08,up); armZR=mix(armZR,0.08,up); elZL*=1.0-up; elZR*=1.0-up; wrL*=1.0-up; wrR*=1.0-up; } }
    // SITTING ON THE SAND: 1 leaning back on the hands, 2 the arms round the knees, 3 one knee up, 4 the legs out, the hands in
    // the lap, 5 a child digging. The heels rest on the sand, and never go into it (they did until 2026-12-22: the steward saw
    // a lady's feet go through her towel). The sand falls toward the sea, and so do they: rgx, rgz.
    if(pose>5.5){ vec2 fw=vec2(sin(hd),cos(hd)), s0=pos-(pose<6.5 ? fw*acwHY*aSk.w : vec2(0.0)); float g0=acwSand(s0); rgz=(acwSand(s0+fw*14.0)-g0)/14.0; rgx=(acwSand(s0+vec2(fw.y,-fw.x)*8.0)-g0)/8.0; }
    if(pose>6.5){ float hy=mix(2.15,acwHY,up), way=kd<0.5 ? (h3<0.4 ? 1.0 : h3<0.6 ? 2.0 : h3<0.8 ? 3.0 : 4.0) : kd; bodyY=hy-acwHY; lap=1.0-smoothstep(0.25,0.9,up); gpL=gpR=0.2; elZL=0.3; elZR=-0.3; armZL=-0.12; armZR=0.12;
      acwCu=(1.0-up)*(way<1.5 ? 0.38 : way<2.5 ? 0.32 : way<4.5 ? 0.24+0.08*h2 : 0.2); if(way<1.5){ shrug+=1.65*(1.0-up); prp=1.0-up;
        if(part<0.5 && wA<1.0){ wA=mix(wA,1.0,0.3*prp*smoothstep(25.0,29.6,bp.y)*smoothstep(32.4,30.4,bp.y)*smoothstep(1.2,4.1,abs(bp.x))); pArm=wA>0.004; } }   // (the side of the ribs and the breast go some way with the arm, so the pull is spread over them and not pinched at the armpit)
      lean=way<1.5 ? -0.4+0.24*(fract(ph*1699.3)*(0.05+0.95*grown)-0.5) : way<2.5 ? 0.12 : way<3.5 ? 0.02 : way<4.5 ? -0.03 : 0.5+0.06*sin(uT*3.0+ph*20.0); lean=lean*(1.0-up)+0.85*sin(3.14159*up);
      // (the shoulder is pushed up only as far as the straight arm reaches the ground: worked out for the trunk as for the arm, or the two part beside the neck)
      if(way<1.5 && (part<0.5 || pArm)){ acwProp(163.4-1.0*h1,-0.65,lean,hy,0.13+0.1*fatP,0.28-0.08*fatP); shrug-=acwGap*(1.0-up); }
      if(pLeg || pSk || pArm){ vec2 l=vec2(17.4,1.95), r=vec2(16.2+1.1*h2,1.95); pitL=pitR=-1.15;
        if(way<1.5){ if(h3<0.4){ r=vec2(9.8+0.8*h1,1.7); pitR=0.0; } } else if(way>1.5 && way<2.5){ l=vec2(10.4,1.7); r=vec2(11.2,1.7); pitL=pitR=0.0; } else if(way>2.5 && way<3.5){ if(h1<0.5){ l=vec2(9.4,1.7); pitL=0.0; } else { r=vec2(9.4,1.7); pitR=0.0; } }
        else if(way>4.5){ l=r=vec2(14.6,1.95); spL=spR=0.3; }
        if(up>0.0){ float uq=(1.0-up)*(1.0-up); l=vec2(l.x*uq,mix(l.y,1.7,min(1.0,up*3.0))); r=vec2(r.x*uq,mix(r.y,1.7,min(1.0,up*3.0))); pitL*=1.0-min(1.0,up*3.0); pitR*=1.0-min(1.0,up*3.0); }
        l=acwLeg(l.x,l.y-hy); r=acwLeg(r.x,r.y-hy); legL=l.x; knL=l.y; legR=r.x; knR=r.y; }
      if(pArm){ vec2 l=vec2(7.0,4.4), r=vec2(6.6,4.4); wrL=wrR=-0.4;
        if(way<1.5){ prp=1.0-up; wrL=wrR=0.0; armZR=0.13+0.1*fatP; armZL=-armZR; elZR=0.28-0.08*fatP; elZL=-elZR; gpL=gpR=-0.24; }
        else if(way<2.5){ l=vec2(10.0,7.4); r=vec2(10.4,6.8); elZL=0.8; elZR=-0.8; gpL=gpR=0.5; }
        else if(way<3.5){ vec2 k=vec2(7.6,9.6); if(h1<0.5) l=k; else r=k; }
        else if(way>4.5){ float q=sin(uT*3.0+ph*20.0); l=vec2(10.4,2.6+1.4*max(0.0,-q)); r=vec2(10.6+1.6*q,2.2+2.2*max(0.0,q)); elZL=0.35; elZR=-0.35; gpL=gpR=0.6; }
        l=acwReach(l.x,l.y,lean,hy); r=acwReach(r.x,r.y,lean,hy);
        if(way<1.5){ l=acwProp(163.4-1.0*h2,-0.65,lean,hy,armZR,elZR); r=acwProp(163.4-1.0*h1,-0.65,lean,hy,armZR,elZR); vec3 q=acwPalm(l.x+l.y,armZR,elZR,lean,0.08+0.4*h2)*(1.0-up); roL=q.x; fxL=q.y; wrL=q.z; q=acwPalm(r.x+r.y,armZR,elZR,lean,0.08+0.4*h1)*(1.0-up); roR=q.x; fxR=q.y; wrR=q.z; }
        if(way>2.5 && way<4.5){ bool kl=way<3.5 && h1<0.5, kr=way<3.5 && !kl; vec3 q=pplOnLap(kl ? 6.6 : 5.6+0.8*h1,legL,knL,lean,hy,over); l=q.xy; fdL=q.z; q=pplOnLap(kr ? 6.6 : 5.4+1.1*h2,legR,knR,lean,hy,over); r=q.xy; fdR=q.z; layL=layR=1.0-up; wrL=wrR=0.0; }   // (on the thighs, or one of them on the raised knee)
        armL=mix(l.x,0.0,up); elL=mix(l.y,-0.3,up); armR=mix(r.x,0.0,up); elR=mix(r.y,-0.3,up); elZL*=1.0-up; elZR*=1.0-up; wrL*=1.0-up; wrR*=1.0-up; } }
    // (an arm goes up from the shoulder to about the level and from there it is the forearm that stands up: held up straight from the shoulder it is a plank. The steward, 2026-12-24)
    if(pose>2.5 && pose<3.5){ float w=sin(uT*7.0+ph*30.0); armZR=1.5+0.35*h1+0.06*w; armR=-0.3; elR=-0.12; elZR=1.25-0.3*h1+0.34*w; roR=1.2; wrR=0.0; fxR=0.22*sin(uT*7.0+ph*30.0-0.9); roll-=0.05; hroll+=0.05; }   // waving: the hand a little after the forearm
    if(pose>3.5 && pose<4.5){ bodyY=-27.0+sin(uT*2.0+ph*40.0)*1.2; armL=sin(uT*2.6+ph*17.0)*2.6; armR=-armL; elL=-0.35; elR=-0.35; legL=sin(uT*6.0+ph*5.0)*0.3; legR=-legL; }   // swimming
    if(pose>4.5 && pose<5.5){ float go=smoothstep(-0.15,0.2,sin(uT*(0.5+0.25*h2)+ph*50.0)), j=go*abs(sin(uT*4.4+ph*31.0)), w=go*sin(uT*8.8+ph*3.0); bodyY=j*4.6-0.9*go*(1.0-j); armZR=0.16+go*(0.62+0.3*w); armZL=-armZR; elL=elR=-0.3; elZR=go*(0.55+0.22*sin(uT*8.8+ph*3.0-0.8)); elZL=-elZR; armL=armR=-0.2*go;
      vec2 g=acwLeg(0.5,1.7-acwHY-min(bodyY,0.0)); legL=g.x+0.22*j*sin(ph*90.0); legR=g.x-0.22*j*sin(ph*90.0); knL=knR=g.y+0.3*j; }       // jumping about, over a wave or for nothing, a few times, and then a rest (until 27 December 2026 for ever on the one spot)
    // lying in the sun: on the back, one knee up or not; or (2) on the front, the face to one side on the hands, the shins up in the air
    float prone=0.0;
    if(pose>5.5 && pose<6.5){ lie=1.0; armZL=-0.35; armZR=0.35; elL=elR=-0.1;
      if(kd>1.5){ prone=1.0; armZL=-1.95; armZR=1.95; elL=elR=0.0; elZL=-1.35; elZR=1.35; if(h3<0.55){ knL=1.5+0.2*sin(uT*1.7+ph*30.0); knR=1.35+0.2*sin(uT*1.4+ph*50.0); } }
      else if(h3<0.5 && skt<0.5){ legR=-0.9; knR=1.8; }                                                       // (not in a skirt: the knee would come through it)
      else if(skt>0.5){ legL=-0.1; knL=0.16; } }
    if(walk<0.5){ ftL=clamp(-legL-knL,-0.9,0.9); ftR=clamp(-legR-knR,-0.9,0.9);                             // (a foot stays flat on what it stands on, whatever the leg above it does)
      if(sit>0.5 || pose>6.5){ ftL=pitL-legL-knL; ftR=pitR-legR-knR; tout=0.12+spL; }
      else if(pose>3.5 && pose<4.5){ ftL=ftR=0.9; gpL=gpR=-0.1; tout=0.0; }                                    // (swimming: the toes pointed, the hands flat)
      else if(pose>4.5 && pose<5.5){ float j=smoothstep(-0.15,0.2,sin(uT*(0.5+0.25*h2)+ph*50.0))*abs(sin(uT*4.4+ph*31.0)); ftL=mix(ftL,0.7,j); ftR=mix(ftR,0.7,j); gpL=gpR=-0.25; }
      else if(lie>0.5){ ftL=legL+knL>0.1 ? ftL : 0.5; ftR=legR+knR>0.1 ? ftR : 0.5; tout=0.5; }
      if(pose>2.5 && pose<3.5) gpR=-0.25; }
    // breathing, always: the chest fills and the shoulders ride on it (each at their own rate, about fourteen a minute)
    // (whoever is near the birds has a breath of their own, worked out from what they are doing: g_vital.js. x whose it is, y the breath
    //  just now, in breaths of one at rest, z how far they are bent over with their hands on their knees, w how high the shoulders are held)
    vec4 vit=vec4(0.0); if(aHr.w>0.5){ vit=uVit[int(mod(aHr.w,24.0)+0.5)]; if(abs(vit.x-aHr.w)>0.5) vit=vec4(0.0); }
    { float br=vit.x>0.5 ? vit.y : sin(uT*(1.3+0.45*h2)+ph*40.0); rise=0.1*br; swell=0.022*br; if(vit.x>0.5){ float up=max(vit.y,0.0); shrug+=0.55*vit.w+0.13*max(0.0,up-1.0); lean-=0.012*max(0.0,up-1.0)*(1.0-vit.z); } }
    // standing still, nobody stands square for long: the weight goes onto one leg, the other knee eases, the shoulders tip
    // the other way and the head stays level; then, after a while, the other leg
    float still=(1.0-walk)*step(pose,0.5);
    if(still>0.5){ float sf=(smoothstep(-0.28,0.28,sin(uT*(0.17+0.12*h1)+ph*23.0))*2.0-1.0)*step(0.15,h3);
      sway+=1.45*sf; roll-=0.1*sf; hroll+=0.07*sf; hipTw+=0.09*sf; twist-=0.05*sf; knL+=0.34*max(0.0,sf); legL-=0.17*max(0.0,sf); knR+=0.34*max(0.0,-sf); legR-=0.17*max(0.0,-sf);
      armL+=0.035*sin(uT*0.71+ph*9.0); armR+=0.035*sin(uT*0.63+ph*5.0);
      // (and the arms hang as arms do: a little forward of the hips, the elbows eased and never both alike, the hands turned in)
      elL-=0.1+0.24*h1; elR-=0.12+0.26*h2; armL-=0.03+0.05*h2; armR-=0.02+0.06*h1; elZL+=0.07+0.08*h3; elZR-=0.07+0.08*h1; }
    // and nobody stands with both arms hanging for long. Each has a way or two of their own of standing (hands behind the
    // back, on the hips, in the pockets, arms folded, hands together in front), takes it up for a while, lets it go, and
    // takes it up again: the shape of a waiting crowd is in this. (The numbers put the wrist and the elbow where they
    // belong on the body: solved once, by a program. A woman's bag hangs from the left hand, so that hand is left alone.)
    if(still>0.5 && aSk.w>0.75 && kd<1.5){ float hs=fract(h1*7.77+h2*3.31+h3*1.7), on=smoothstep(-0.12,0.12,sin(uT*(0.13+0.09*h2)+ph*41.0)+0.45), bag=fem*step(h1,0.34), oL=on*(1.0-bag);
      if(!pArm){ if(hs<0.2-0.12*fem) shrug-=0.12*on; else if(hs>=(fem>0.5 ? 0.46 : 0.64) && hs<0.78) lean-=0.02*oL; }
      else if(hs<0.2-0.12*fem){ armL=mix(armL,0.47,on); armR=mix(armR,0.47,on); armZL=mix(armZL,-0.14,on); armZR=mix(armZR,0.14,on); elL=mix(elL,-0.05,on); elR=mix(elR,-0.08,on); elZL=mix(elZL,0.83,on); elZR=mix(elZR,-0.86,on); gpL=gpR=mix(0.05,0.6,on); shrug-=0.12*on; }
      else if(hs<0.46){ armR=mix(armR,0.19,on); armZR=mix(armZR,0.66,on); elR=mix(elR,-1.52,on); elZR=mix(elZR,-1.2,on); gpR=mix(gpR,0.35,on); wrR=0.5*on;
        if(hs>0.36){ armL=mix(armL,0.19,oL); armZL=mix(armZL,-0.66,oL); elL=mix(elL,-1.52,oL); elZL=mix(elZL,1.2,oL); gpL=mix(gpL,0.35,oL); wrL=0.5*oL; } }
      else if(hs<0.64 && fem<0.5){ armR=mix(armR,0.27,on); armZR=mix(armZR,0.28,on); elR=mix(elR,-0.92,on); elZR=mix(elZR,-0.51,on); gpR=mix(gpR,0.9,on);
        if(hs>0.54){ armL=mix(armL,0.27,on); armZL=mix(armZL,-0.28,on); elL=mix(elL,-0.92,on); elZL=mix(elZL,0.51,on); gpL=mix(gpL,0.9,on); } }
      else if(hs<0.78){ armL=mix(armL,-0.44,oL); armR=mix(armR,-0.37,oL); armZL=mix(armZL,-0.12,oL); armZR=mix(armZR,0.11,oL); elL=mix(elL,-1.91,oL); elR=mix(elR,-1.69,oL); elZL=mix(elZL,0.99,oL); elZR=mix(elZR,-1.09,oL); gpL=gpR=mix(0.05,0.5,oL); lean-=0.02*oL; }
      else if(hs<0.9){ armL=mix(armL,-0.29,oL); armR=mix(armR,-0.29,oL); armZL=mix(armZL,-0.07,oL); armZR=mix(armZR,0.07,oL); elL=mix(elL,-0.34,oL); elR=mix(elR,-0.4,oL); elZL=mix(elZL,0.69,oL); elZR=mix(elZR,-0.69,oL); gpL=gpR=mix(0.05,0.45,oL); } }
    // WHAT THEY ARE ABOUT, standing (kd): 1 looking in at a shop window, 2 leaning on the rail, 3 sweeping, 4 the Charleston, 5 eating
    // something out of the hand, 6 taking a photograph, 7 reading the paper, 8 dancing as people do, 9 waist deep and playing with
    // the water, 10 calling the passers-by in. The hands go to a place in the air, and the arm between is worked out (acwReach).
    // What is in the hands (a paper, a broom, a camera, a cone) is drawn by g_walks.js, which has the same numbers.
    if(still>0.5 && kd>0.5){ float hy=acwHY, ln=0.0, zl=1.0, zr=1.0, sL=0.0, sR=0.0; vec2 l=vec2(1.0,19.0), r=l;
      if(kd<1.5){ lean+=0.07*st*(0.6+0.4*sin(uT*0.31+ph*9.0)); dP=0.12*st; }
      else if(kd<2.5){ ln=0.4; l=vec2(9.6,22.9); r=vec2(9.2,22.9); elZL=0.95*st; elZR=-0.95*st; armZL=mix(armZL,-0.3,st); armZR=mix(armZR,0.3,st); gpL=gpR=0.3; hy=acwHY-0.5; sway*=0.4; roll*=0.4;
        if(pLeg || pSk){ vec2 a=acwLeg(1.6,1.7-hy), b=acwLeg(-4.6,3.7-hy); if(h2<0.5){ vec2 q=a; a=b; b=q; ftL=0.0; } legL=mix(legL,a.x,st); knL=mix(knL,a.y,st); legR=mix(legR,b.x,st); knR=mix(knR,b.y,st); } dP=0.1*st; }
      else if(kd<3.5){ float s=sin(uT*2.7+ph*20.0); ln=0.2+0.05*s; l=vec2(6.4,27.0); r=vec2(7.2+1.1*s,19.5); twist+=0.22*s; elZL=0.5; elZR=-0.4; gpL=gpR=0.95; dP=0.32; dY=0.2; sway*=0.3; }
      else if(kd<4.5){ float q=uT*10.9+floor(h2*2.0)*3.14159, s=sin(q), c=cos(q*0.5); bodyY=-0.7-0.7*abs(cos(q)); sway=0.7*c; twist=0.3*s; hipTw=-0.32*s; roll=0.06*c; armL=0.95*s; armR=-0.95*s; elL=elR=-1.05; armZL=-0.4; armZR=0.4; gpL=gpR=-0.2;
        vec2 g=acwLeg(0.8,1.7-acwHY-bodyY);   // (the leg they stand on takes the bend, so the shoe stays on the boards; the other one kicks)
        legL=g.x-0.62*max(0.0,s)*step(0.0,c)+0.5*max(0.0,s)*step(c,0.0); legR=g.x-0.62*max(0.0,-s)*step(c,0.0)+0.5*max(0.0,-s)*step(0.0,c); knL=g.y+0.55*max(0.0,s); knR=g.y+0.55*max(0.0,-s); dY=0.3; hroll+=0.05*c; }
      else if(kd<5.5){ float b=smoothstep(0.55,0.8,sin(uT*0.9+ph*30.0)); ln=0.02+0.07*b; l=vec2(5.0,19.5); r=mix(vec2(7.6,26.4),vec2(5.3,32.4),b); elZR=-0.55; gpR=0.75; dP=0.12*b; dY=1.0-0.8*b; }
      else if(kd<6.5){ ln=-0.03; l=vec2(7.0,33.6); r=vec2(7.0,33.6); elZL=0.42; elZR=-0.42; armZL=-0.3; armZR=0.3; gpL=gpR=0.6; dY=0.06; sway*=0.3; }
      else if(kd<7.5){ ln=-0.02; l=vec2(8.8,26.6); r=l; elZL=0.03; elZR=-0.03; armZL=-0.26; armZR=0.26; gpL=gpR=0.95; dP=0.24; dY=0.35; }
      else if(kd<8.5){ float q=uT*(5.4+0.8*h1)+ph*30.0, s=sin(q), c=sin(q*0.5); bodyY=-0.45-0.45*s; sway=1.7*c; hipTw=0.16*c; twist=-0.2*c; roll=-0.07*c; vec2 g=acwLeg(0.6,1.7-acwHY-bodyY); knL=g.y+0.34*max(0.0,c); knR=g.y+0.34*max(0.0,-c); legL=g.x-0.17*max(0.0,c); legR=g.x-0.17*max(0.0,-c);
        l=vec2(5.6+1.2*c,25.4+1.6*s); r=vec2(5.6-1.2*c,25.4+1.6*s); elZL=-0.2; elZR=0.2; armZL=-0.35; armZR=0.35; gpL=gpR=0.5; dY=0.4; hroll+=0.05*s; }
      else if(kd<9.5){ float s=sin(uT*1.7+ph*20.0), c=cos(uT*1.7+ph*20.0); l=vec2(5.0+3.0*s,20.5+1.2*max(0.0,c)); r=vec2(5.0-3.0*s,20.5+1.2*max(0.0,-c)); armZL=-0.55; armZR=0.55; gpL=gpR=-0.2; lean+=0.06; twist+=0.12*s; }
      else if(kd<11.0){ float b=smoothstep(-0.2,0.3,sin(uT*0.8+ph*11.0)), w=sin(uT*5.0+ph*3.0); l=mix(vec2(1.0,19.0),vec2(4.6,32.6),b); r=mix(vec2(1.0,19.0),vec2(8.0+1.6*w,24.5+1.6*w),b); elZL=0.5*b; elZR=0.35*b; armZR=mix(0.08,0.45,b); gpL=gpR=0.0; lean+=0.05*b; dY=1.4; }
      // AT PLAY (g_play.js: what flies between them is worked out there from the same clock and the same numbers)
      // skipping: the rope goes round once in 0.62 of a second, and is under the feet as they leave the ground
      else if(kd<12.0){ float a=uT*10.134+ph*40.0, j=smoothstep(0.15,0.95,cos(a)), b=1.0-smoothstep(-0.9,0.5,cos(a-0.5)); bodyY=st*(3.6*j-1.1*b); sway=roll=twist=hipTw=0.0; vec2 g=acwLeg(0.5,1.7-acwHY-min(bodyY,0.0)); legL=legR=g.x-0.1*j; knL=knR=g.y+0.22*j;
        l=vec2(2.6-0.9*sin(a),20.4-1.0*cos(a)); r=l; armZL=-0.3; armZR=0.3; elZL=-0.75; elZR=0.75; gpL=gpR=0.9; dY=0.2; }
      // throwing a ball to and fro, both hands: 3.4 seconds there and back. It leaves these hands at nought and is in them again at 0.87
      else if(kd<13.0){ float q=fract(uT/3.4+fract(kd)), aw=smoothstep(0.02,0.16,q)*(1.0-smoothstep(0.70,0.85,q)), ho=smoothstep(0.87,0.92,q), wi=smoothstep(0.915,0.955,q), th=max(smoothstep(0.96,1.0,q),1.0-smoothstep(0.02,0.16,q)); l=mix(vec2(9.6,28.6),vec2(6.2,21.4),aw); l=mix(l,vec2(6.6,23.0),ho); l=mix(l,vec2(5.0,19.2),wi*(1.0-th)); l=mix(l,vec2(10.6,31.4),th); r=l;
        elZL=0.3*(1.0-0.6*aw); elZR=-elZL; armZL=mix(armZL,-0.3,aw); armZR=mix(armZR,0.3,aw); gpL=gpR=0.12; float dip=0.35+wi*(1.0-th); bodyY=-1.1*dip*st; vec2 g=acwLeg(1.5,1.7-acwHY-bodyY), k=acwLeg(-1.7,1.7-acwHY-bodyY); if(h2<0.5){ vec2 v=g; g=k; k=v; } legL=mix(legL,g.x,st); knL=mix(knL,g.y,st); legR=mix(legR,k.x,st); knR=mix(knR,k.y,st); sway*=0.3; twist*=0.3; lean+=0.05*dip-0.05*th; dY=0.12; dP=-0.1*(1.0-ho); }
      // a flying disc: drawn back across the body, and let go with a turn of the shoulders and the wrist; caught between the two hands
      else if(kd<14.0){ float q=fract(uT/3.4+fract(kd)), aw=smoothstep(0.03,0.2,q)*(1.0-smoothstep(0.70,0.85,q)), wi=smoothstep(0.885,0.945,q), th=max(smoothstep(0.96,1.0,q),1.0-smoothstep(0.03,0.2,q)), w=wi*(1.0-th); l=mix(vec2(9.4,28.0),vec2(4.0,20.0),max(aw,max(wi,th))); r=mix(vec2(9.4,28.0),vec2(4.6,20.6),aw); r=mix(r,vec2(4.4,23.4),w); r=mix(r,vec2(11.0,25.0),th);
        elZL=0.3*(1.0-max(aw,wi)); elZR=-0.3-0.75*w+0.45*th; armZR=mix(armZR,0.4,th); twist+=(0.5*w-0.42*th)*st; hipTw+=(0.22*w-0.16*th)*st; gpR=0.5; bodyY=-0.7*st; vec2 g=acwLeg(1.9,1.7-acwHY-bodyY), k=acwLeg(-1.9,1.7-acwHY-bodyY); legR=mix(legR,g.x,st); knR=mix(knR,g.y,st); legL=mix(legL,k.x,st); knL=mix(knL,k.y,st); sway*=0.3; dY=0.12; dP=-0.06; }
      // flying a kite: the line in one hand, the reel in the other, the head back; now and then a pull
      else if(kd<15.0){ float t=smoothstep(0.6,0.95,sin(uT*0.83+ph*17.0))*sin(uT*3.1); l=vec2(6.2,24.6); r=vec2(7.6-1.3*t,31.0-1.6*t); elZL=0.35; elZR=-0.2; gpL=0.6; gpR=0.8; lean-=0.07; dP=-0.42; dY=0.1; }
      // going over the sand with a finder of metal: the pole swings from side to side, the head is down
      else if(kd<16.0){ float q=sin(uT*1.35+ph*20.0); l=vec2(3.0,19.6); r=vec2(6.6,20.2); twist+=0.3*q*st; armZR=mix(armZR,0.2+0.24*q,st); elZR=0.1; gpR=0.95; ln=0.1; dP=0.4; dY=0.15; sway*=0.3; }
      // looking up at the fireworks: the head back, and now and then an arm goes out to one of them, or both hands to the face (g_hours.js)
      else if(kd>16.5){ float b=smoothstep(0.5,0.72,sin(uT*0.63+ph*37.0))*step(0.45,h1), m=smoothstep(0.55,0.75,sin(uT*0.47+ph*19.0+2.0))*step(h1,0.45); l=mix(mix(vec2(1.0,19.0),vec2(4.6,24.0),step(0.5,h2)),vec2(5.0,32.2),m); r=mix(l,vec2(7.2,37.0),b); elZL=0.3*max(step(0.5,h2),m); elZR=-0.3*max(step(0.5,h2),m)*(1.0-b); gpL=gpR=0.3; lean-=0.06*st; dP=-0.5+0.08*sin(uT*0.37+ph*23.0); dY=0.25; }
      // serving over a counter: the hands are busy at it, and now and then one of them goes out with what was asked for
      else { float b=smoothstep(0.45,0.7,sin(uT*0.7+ph*30.0)), w=sin(uT*5.2+ph*9.0)*(1.0-b); l=vec2(6.0+0.5*w,22.4+0.5*w); r=mix(vec2(6.0-0.5*w,22.4-0.4*w),vec2(11.4,26.2),b); elZL=0.35; elZR=-0.35; gpL=gpR=0.35; ln=0.1; dP=0.22*(1.0-b); dY=0.6; }
      if(kd>1.5 && (kd<3.5 || kd>4.5)){ lean+=ln*st; if(kd<2.5) bodyY-=0.5*st; if(pArm){ l=acwReach(l.x,l.y,lean,hy); r=acwReach(r.x,r.y,lean,hy); armL=mix(armL,l.x,st); elL=mix(elL,l.y,st); armR=mix(armR,r.x,st); elR=mix(elR,r.y,st); } } }
    // age bends the back, eases the knees and keeps the hands near the body
    lean+=0.1*old*old*(1.0-sit)*(1.0-lie)*step(kd,1.5);
    float phn=step(0.12,fract(pose));                                                                     // (today: reading the telephone, held up in front)
    // (a hand can do two things more: the wrist bends to the palm (fx), and the forearm rolls and takes the hand round with it (ro))
    float ptL=0.0, sqr=0.0, thR=0.0, thL=0.0, two=0.0;
    float ucan=step(0.03,fract(fract(pose)*4.0+0.001));                                                   // (one who has an umbrella with them: a sixteenth more on the pose; g_town.js)
    // A TELEPHONE IS READ like this: it lies along the fingers, their tips round its far edge, the thumb over the glass; the
    // forearm comes in before the breastbone, and rolls and bends at the wrist till the glass looks up into the face. Some hold
    // it in one hand and their thumb goes up and down it; some type with two thumbs, the other hand under it as well; some hold
    // it in the one hand and poke at it with a finger of the other (the older ones do).
    float phw=phn<0.5 || aSk.w<0.0 ? 0.0 : walk>0.5 ? 1.0 : old>0.5 || h2>0.72 ? 3.0 : h2<0.34 ? 2.0 : 1.0;
    // (the angles that bring the glass square to the eyes, the elbow by the side, were solved for once by a program, like the ways of standing)
    if(phn>0.5){ layR=0.0; if(phw>1.5) layL=0.0; armR=-0.42+0.05*(h1-0.5); elR=-1.39+0.1*(h3-0.5); armZR=0.28; elZR=-0.65; gpR=0.0; wrR=0.0; fxR=0.3; roR=1.45; sqr=0.06;
      float sw=fract(uT*(0.23+0.1*h3)+ph*9.0); thR=phw<1.5 ? smoothstep(0.0,0.06,sw)*(1.0-smoothstep(0.06,0.3,sw)) : 0.0;                      // (a flick up the glass, and a while of reading)
      if(phw>1.5 && phw<2.5){ two=1.0; layL=0.0; armL=armR=-0.64; elL=elR=-1.12+0.08*(h3-0.5); armZL=-0.45; armZR=0.45; elZL=0.81; elZR=-0.81; fxL=fxR=0.46; roL=roR=1.45; gpL=0.0; wrL=0.0; sqr=0.08; thR=0.5+0.5*sin(uT*9.1+ph*40.0); thL=0.5+0.5*sin(uT*7.3+ph*70.0); }
      else if(phw>2.5){ float tk=fract(uT*(0.5+0.2*h1)+ph*5.0), tp=smoothstep(0.0,0.08,tk)*(1.0-smoothstep(0.12,0.24,tk)); armR=-0.446; elR=-1.257; armZR=0.264; elZR=-0.745; fxR=0.314; sqr=0.11;
        armL=mix(-0.315,-0.404,tp); elL=mix(-1.819,-1.816,tp); armZL=mix(-0.329,-0.44,tp); elZL=mix(0.38,0.5,tp); roL=mix(-0.442,-0.756,tp); fxL=mix(0.424,0.375,tp); gpL=0.95; ptL=1.0; wrL=0.0; } }
    if(fem>0.5 && h1<0.34 && phn<0.5 && prp==0.0) gpL=max(gpL,0.85);                                                              // (the bag's strap is in the hand)
    vec3 wp0=vec3(pos.x, aPose.w+acwDy, pos.y), tb=uBird.xyz-wp0; float bd=length(tb.xz), cd=length(cameraPosition-wp0);
    float look=max(uBird.w*(1.0-smoothstep(170.0,280.0,length(tb))), acwOn*(acwId>14.5 && (acwId<15.5 || acwId>16.5) ? 0.0 : acwId>4.5 && acwId<5.5 ? 0.4 : 1.0)*uBird.w)*(1.0-lie);
    float rel=atan(tb.x,tb.z)-hd; rel=mod(rel+3.14159,6.28318)-3.14159;
    // (left to itself the head glances and rests there a while, then glances elsewhere; it is no pendulum)
    float gz=clamp(1.7*(sin(uT*0.37+ph*13.0)+0.55*sin(uT*0.83+ph*29.0)),-1.0,1.0);
    float headY=mix(0.36*gz*(1.0-walk*0.6)*(1.0-0.8*phn), clamp(rel,-1.35,1.35), look);
    float headP=mix(0.45*phn+0.05*sin(uT*0.23+ph*31.0)*(1.0-phn), -clamp(atan(tb.y-38.0, max(bd,1.0)),-0.2,0.7), look);
    if(acwId>14.5 && acwId<15.5 && aAim.z<-1.5){ float k=acwOn*(1.0-look), c=fract((acwTa-acwSt+0.2)*0.15), lr=smoothstep(0.02,0.08,c)*(1.0-smoothstep(0.24,0.31,c))-smoothstep(0.31,0.39,c)*(1.0-smoothstep(0.55,0.62,c))+0.8*smoothstep(0.62,0.68,c)*(1.0-smoothstep(0.74,0.8,c)); headY=mix(headY,(0.95+0.2*h1)*lr,k); headP=mix(headP,0.05,k); }   // (at the kerb: left, right, and left again: g_street.js)
    if(kd>0.5 && pose<0.5){ float o=(1.0-look)*st; headP+=dP*o+0.55*lean*o*step(2.5,kd); headY*=mix(1.0,dY,o); }
    // one who is speaking talks with the hands: they come up as the line begins (uTalk, eased by pplTalk), beat with the forearm
    // while it lasts, a little more on a loud syllable, and go down after the last word; the trunk a little forward
    // (some with both hands, a few hardly at all)
    if(spk>0.5 && phn<0.5 && (pose<2.5 || own) && lie<0.5){
      float g=spT*spT*(3.0-2.0*spT)*(0.72+0.28*clamp(spJ*5.0,0.0,1.0))*(h3<0.2 ? 0.25 : 1.0)*(1.0-0.65*walk);
      float bt=sin(uT*(4.4+1.5*h1)+ph*17.0), b2=sin(uT*(3.7+1.2*h2)+ph*11.0);
      elR=mix(elR,-1.2-0.38*bt,0.85*g); armR=mix(armR,-0.3-0.1*bt,0.85*g); armZR=mix(armZR,0.34+0.2*bt,g);
      if(h2>0.5){ elL=mix(elL,-1.1-0.34*b2,0.8*g); armL=mix(armL,-0.26-0.1*b2,0.8*g); armZL=mix(armZL,-0.34-0.2*b2,g); }
      elZR=mix(elZR,0.0,g); elZL=mix(elZL,0.0,h2>0.5 ? g : 0.0); gpR=mix(gpR,-0.12+0.2*bt,g); gpL=mix(gpL,-0.1+0.2*b2,h2>0.5 ? g : 0.0); wrR=mix(wrR,-0.35*bt,g); wrL=mix(wrL,-0.3*b2,g);
      layR*=1.0-g; if(h2>0.5) layL*=1.0-g;
      lean+=0.045*g; twist+=0.05*b2*g; hroll+=0.04*bt*g; }
    float pt=look*(1.0-walk)*(1.0-smoothstep(70.0,150.0,length(tb)))*max(step(0.45,fract(ph*7.0)),phn)*step(pose,2.5)*(own ? 0.0 : 1.0);   // (and one reading the telephone holds it up at the bird, filming)
    float acwPA=-1.42-clamp(atan(tb.y-31.0,max(bd,1.0)),-0.6,0.95);                                      // (pointing: the arm at the bird itself, the elbow easy)
    if(pt>0.01 && phn<0.5){ armR=mix(armR,acwPA,pt); elR=mix(elR,-0.24,pt); armZR=mix(armZR,0.12,pt); elZR=mix(elZR,0.0,pt); gpR=mix(gpR,0.95,pt); ptF=pt; wrR=mix(wrR,0.0,pt); layR*=1.0-pt; }
    float flm=phn*max(pt,acwOn*step(7.5,acwId)*step(acwId,8.5));                                           // (filming: the telephone upright before the eyes, its back to the bird, and they turn to it)
    // what one does about the bird (g_mind): 1 shoo, 2 step back, 3 come closer, 4 toss a crumb, 5 hold the food close, 6 call a
    // friend over, 7 walk off, 8 film it (or point), 9 chase it, 10 clap and laugh, 11 jump, 12 wag a finger, 13 a hand to the
    // heart, 14 shrug
    if(acwOn>0.001 && acwId<15.5){ float ta=acwTa, tq=max(ta,0.0), sitn=max(sit,step(6.5,pose)), bY0=bodyY;
      // (a movement starts by gathering itself, goes a little past its mark and comes back to it)
      float kick=exp(-4.0*tq)*sin(tq*13.0), ant=smoothstep(0.0,0.06,ta)*(1.0-smoothstep(0.06,0.24,ta))*(1.0-sitn), o=acwOn*(1.0+0.28*kick), ob=acwOn*(1.0-sitn*0.6);
      float beat=ta*(.82+.38*h3); layL*=1.0-min(o,1.0); layR*=1.0-min(o,1.0);
      bodyY-=0.9*ant; elZL=mix(elZL,0.0,o); elZR=mix(elZR,0.0,o); wrL=mix(wrL,0.0,o); wrR=mix(wrR,0.0,o);
      { float gg=acwId<2.5 ? -0.25 : acwId<3.5 ? 0.1 : acwId<4.5 ? 0.3 : acwId<5.5 ? 0.8 : acwId<8.5 ? 0.1 : acwId<9.5 ? 0.9 : acwId<11.5 ? -0.25 : acwId<12.5 ? 0.95 : acwId<13.5 ? 0.05 : -0.2;
        if(acwId<14.5){ gpL=mix(gpL,gg,o*(acwId>11.5 && acwId<12.5 ? 0.6 : 1.0)); gpR=mix(gpR,gg,o); } if((acwId>7.5 && acwId<8.5 && phn<0.5) || (acwId>11.5 && acwId<12.5)){ gpR=mix(gpR,0.95,o); ptF=max(ptF,o); } }
      if(acwId<1.5){ lean+=0.13*ob; twist+=0.1*sin(beat*6.5)*ob; }                                          // shooing: into it, swinging with the arms
      else if(acwId<2.5){ lean-=0.12*ob; shrug+=0.3*ob; }                                                  // stepping back: away, the shoulders up
      else if(acwId<3.5){ lean+=0.1*ob; hroll+=0.13*(h1>0.5 ? 1.0 : -1.0)*ob; }                            // coming closer: the head on one side
      else if(acwId<4.5){ float s=max(0.0,sin(ta*4.2)); lean+=0.15*s*ob; twist+=0.24*s*ob; }               // tossing a crumb: the shoulder goes with the hand
      else if(acwId<5.5){ lean+=0.12*ob; shrug+=0.35*ob; headP+=0.14*ob; }                                 // holding the food close: hunched over it
      else if(acwId<6.5){ lean-=0.06*ob; twist-=0.22*ob; }                                                 // calling a friend: turned to them
      else if(acwId<7.5){ lean+=0.06*ob; }
      else if(acwId<8.5){ lean+=0.06*ob; }
      else if(acwId<9.5){ lean+=0.2*ob; }                                                                  // chasing: running leans
      else if(acwId<10.5){ lean-=0.08*abs(sin(beat*4.5))*ob; rise+=0.12*abs(sin(beat*9.0))*ob; }           // laughing: back with each laugh
      else if(acwId<11.5){ float k=1.0-smoothstep(0.0,1.2,ta); lean-=0.16*k*ob; shrug+=0.55*k*ob; }        // a start: back, the shoulders to the ears
      else if(acwId<12.5){ lean+=0.11*ob+0.025*sin(beat*14.0)*ob; twist+=0.12*ob; }                        // scolding: the finger's shoulder forward
      else if(acwId<13.5){ lean-=0.05*ob; rise+=0.2*ob; }                                                  // a hand to the heart: the chest lifts
      else if(acwId<14.5){ shrug+=0.75*ob; hroll+=0.14*(h1>0.5 ? 1.0 : -1.0)*ob; }                         // a shrug is in the shoulders
      // (15: going somewhere of their own accord, off the beach at dusk or out of the rain: a walk and nothing else. g_town.js)
      if(acwId<14.5){ headP+=o*(h2-.45)*.31; headY+=o*(h1-.5)*.38; }
      if(acwId<1.5){ float t=beat*11.0; armZL=mix(armZL,-1.15-0.22*sin(t),o); armZR=mix(armZR,1.15+0.22*sin(t+1.3),o); armL=mix(armL,-0.5,o); armR=mix(armR,-0.5,o); elL=mix(elL,-0.35,o); elR=mix(elR,-0.35,o); elZL=mix(elZL,-0.8-0.45*sin(t-0.8),o); elZR=mix(elZR,0.8+0.45*sin(t+0.5),o); fxL=mix(fxL,0.3*sin(t-1.7),o); fxR=mix(fxR,0.3*sin(t-0.4),o); }   // (the forearm late after the arm, the hand late after the forearm)
      else if(acwId<2.5){ armL=mix(armL,-1.25,o); armR=mix(armR,-1.25,o); elL=mix(elL,-1.1,o); elR=mix(elR,-1.1,o); armZL=mix(armZL,-0.25,o); armZR=mix(armZR,0.25,o); }
      else if(acwId<3.5){ armR=mix(armR,-0.95,o); elR=mix(elR,-0.15,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<4.5){ float s=max(0.0,sin(ta*4.2)); armR=mix(armR,0.35-1.5*s,o); elR=mix(elR,-0.5+0.3*s,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<5.5){ armL=mix(armL,-0.85,o); armR=mix(armR,-0.85,o); elL=mix(elL,-2.0,o); elR=mix(elR,-2.0,o); armZL=mix(armZL,0.3,o); armZR=mix(armZR,-0.3,o); }
      else if(acwId<6.5){ float t=sin(beat*8.0); armZL=mix(armZL,-1.7-0.08*t,o); armL=mix(armL,-0.35,o); elL=mix(elL,-0.3-0.2*t,o); elZL=mix(elZL,-0.95-0.4*t,o); roL=mix(roL,1.0,o); }
      else if(acwId<7.5){ }
      else if(acwId<8.5){ if(phn<0.5){ armR=mix(armR,acwPA,o); elR=mix(elR,-0.24,o); armZR=mix(armZR,0.12,o); } }
      else if(acwId<9.5){ float t=beat*14.0; armR=mix(armR,-1.95+0.14*sin(t),o); elR=mix(elR,-1.35+0.4*sin(t-0.7),o); armZR=mix(armZR,0.4,o); }
      else if(acwId<10.5){ float c=abs(sin(beat*9.0)); armL=mix(armL,-1.0,o); armR=mix(armR,-1.0,o); elL=mix(elL,-0.9,o); elR=mix(elR,-0.9,o); armZL=mix(armZL,0.05+0.35*c,o); armZR=mix(armZR,-0.05-0.35*c,o); bodyY-=o*0.9*abs(sin(beat*4.5))*(1.0-sitn); }
      else if(acwId<11.5){ float k=1.0-smoothstep(0.1,0.95,ta);                                             // (the hands fly up and out, then come in before the chest, palms to the bird)
        armZL=mix(armZL,-0.3-1.55*k,o); armZR=mix(armZR,0.3+1.55*k,o); armL=mix(armL,-0.85+0.4*k,o); armR=mix(armR,-0.85+0.4*k,o);
        elL=mix(elL,-1.6+0.8*k,o); elR=mix(elR,-1.6+0.8*k,o); float u=ta-acwSt-0.12; bodyY+=4.0*(1.0-sitn)*sin(clamp(u*11.0,0.0,3.14159))-1.9*(1.0-sitn)*smoothstep(0.26,0.34,u)*exp(-5.0*max(0.0,u-0.34)); }   // (a hop back, and the knees take it)
      else if(acwId<12.5){ armR=mix(armR,-1.55,o); elR=mix(elR,-0.95,o); elZR=mix(elZR,0.4*sin(beat*14.0),o); armZL=mix(armZL,-0.55,o); elL=mix(elL,-1.7,o); armL=mix(armL,0.2,o); }
      else if(acwId<13.5){ armR=mix(armR,-0.43,o); elR=mix(elR,-2.36,o); armZR=mix(armZR,0.05,o); elZR=mix(elZR,-.66,o); }
      else if(acwId<14.5){ armZL=mix(armZL,-0.4,o); armZR=mix(armZR,0.4,o); elL=mix(elL,-1.45,o); elR=mix(elR,-1.45,o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); }
      // (the feet stay on the ground whatever the hips do: when the body comes down, it is the knees that give)
      float dn=min(bodyY-bY0,0.0); if(dn<-0.02 && sitn<0.5 && lie<0.5){ vec2 g=acwLeg(0.02,1.7-acwHY-max(dn,-6.0)); legL+=g.x; legR+=g.x; knL+=g.y; knR+=g.y; ftL-=g.x+g.y; ftR-=g.x+g.y; } }
    if(prone>0.5){ headY=h2<0.5 ? 1.35 : -1.35; headP=0.0; } else if(lie>0.5) headP=0.16;
    // (the shoulders follow the eyes part of the way; the head keeps its own level while the trunk leans and tips; not of those
    //  whose hands are holding something still: the ground, a knee, a newspaper)
    if(flm>0.01){ float am=clamp(atan(tb.y-34.0,max(bd,1.0)),-0.1,0.6); armR=mix(armR,-1.0,flm); elR=mix(elR,-1.61-0.26*am,flm); armZR=mix(armZR,0.6,flm); elZR=mix(elZR,-0.215+0.32*am,flm); gpR*=1.0-flm; wrR*=1.0-flm; fxR=mix(fxR,0.19,flm); roR=mix(roR,1.35-0.62*am,flm); sqr=mix(sqr,0.28+0.3*am,flm); thR*=1.0-flm;
      if(phw>1.5 && phw<2.5 && walk<0.5){ armL=mix(armL,armR,flm); elL=mix(elL,elR,flm); armZL=mix(armZL,-0.6,flm); elZL=mix(elZL,-elZR,flm); fxL=mix(fxL,0.19,flm); roL=mix(roL,roR,flm); thL*=1.0-flm; }
      else if(phw>2.5){ armL=mix(armL,0.08,flm); elL=mix(elL,-0.25,flm); armZL=mix(armZL,-0.12,flm); elZL=mix(elZL,0.0,flm); fxL*=1.0-flm; roL*=1.0-flm; gpL=mix(gpL,0.15,flm); ptL*=1.0-flm; }
      twist-=0.4*headY*flm; hipTw-=0.25*headY*flm; }
    twist-=0.3*headY*(1.0-walk)*(lap>0.5 && phn<0.5 ? 0.35 : 1.0); headP-=0.6*lean; hroll-=0.7*roll;
    // what each one carries: a straw hat or a felt one by its colour; a bag, pearls, a stick, a backpack, dark glasses by its number
    float straw=step(0.35, aC3.r-aC3.b), opt=part>4.5 && part<5.5 ? aPS.z : floor(aPS.z+0.002), gro=part>4.5 && part<5.5 ? 0.0 : (aPS.z-opt)*2.766, worn=step(31.5,opt); opt-=32.0*worn;
    float show=opt<0.5 ? 1.0 : opt<1.5 ? straw : opt<2.5 ? 1.0-straw : opt<3.5 ? step(h1,0.32) : opt<4.5 ? step(h2,0.42) : opt<5.5 ? step(h3,0.16)*walk : opt<6.5 ? step(0.7,h1) : step(0.55,h3);
    // Use two spare components instead of another vertex attribute. The
    // shared Three material is already at the WebGL attribute limit.
    vec2 shape=mod(aOff.zw,128.0)*.01;
    float style=floor(aOff.z/128.0), detail=mod(floor(aOff.w/128.0),8.0), hat=mod(style,2.0);
    if(opt>0.5 && opt<2.5) show*=hat; if(opt>2.5 && opt<3.5 && prp>0.0) show=0.0;            // (no purse in a hand that is leaned on)
    if(opt>7.5) show=opt<8.5 ? hat : opt<9.5 ? 1.0-hat :
      opt<10.5 ? float(style==2.0) : opt<11.5 ? float(style!=2.0) :
      opt<12.5 ? float(detail==1.0 || detail==3.0) : opt<13.5 ? float(detail==2.0 || detail==5.0) :
      opt<14.5 ? float(style==2.0) : opt<15.5 ? float(style!=0.0) :
      opt<16.5 ? 1.0-hat : opt<17.5 ? float(style!=1.0) : 1.0;
    float bw=1.0+0.36*(shape.x>0.0 ? shape.x-1.0 : 0.28*h2*h2-0.08)+0.08*(fract(h3*13.1)-0.5);                                                                              // (stout or slight)
    // (shoulders slope, some more than others, and few men are as broad as a tailor draws them: nar, how far a man's come in)
    float nar=grown>0.5 ? (1.0-0.3*fem)*(0.95*fract(h1*7.31)-0.5) : 0.35; armZL-=0.1*fatP*(1.0-prp); armZR+=0.1*fatP*(1.0-prp); float nkl=0.62-0.5*grown*(fract(h3*9.71)-0.45); shrug-=(0.3*fract(h1*5.17)-0.1)*(1.0-0.35*fem)*step(0.001,shape.x)*(1.0-lie)*(1.0-prp);
    // SMALL THINGS, of no use to anybody, that make a crowd look alive. When a gust comes along the boards a good many put a
    // hand to their hats, and take it down when it has gone by (the same gust that lifts the skirts, so it runs down the
    // crowd). And one who stands with nothing to do will now and then, for a few seconds, shade the eyes and look out, look
    // at the watch, rub the back of the neck, or take hold of the chin: which, and when, is each one's own. (The angles put
    // the wrist and the finger tips where they belong: solved once, by a program, as the ways of standing were. Only within
    // about sixty feet of the eye: farther off nobody could tell, and it would be worked out for nothing.)
    if((pArm || (part>4.5 && part<5.5)) && cd<440.0 && pose<1.5 && aSk.w>0.75 && acwId<0.5 && kd<0.5 && phn<0.5 && pusher<0.5 && spk<0.5){
      float bag=fem*step(h1,0.34), nr=1.0-smoothstep(360.0,440.0,cd), gs=nr*hat*step(0.4,h2)*(1.0-bag)*smoothstep(0.9+0.14*h3,0.98+0.14*h3,pplGust(wp0.xz));
      float fr=0.045+0.02*h3, fc=uT*fr+ph*31.0, fk=fract(floor(fc)*0.618+h2), fu=fract(fc)/fr, ln=fk>0.48 && fk<0.62 ? 6.5 : 3.2;
      float fg=nr*still*(1.0-gs)*smoothstep(0.0,0.75,fu)*(1.0-smoothstep(ln,ln+0.8,fu));
      if(gs>0.0){ armL=mix(armL,-0.2,gs); armZL=mix(armZL,-2.35,gs); elL=mix(elL,-0.46,gs); elZL=mix(elZL,-1.84,gs); gpL=mix(gpL,0.12,gs); headP+=0.12*gs; }
      if(fg>0.0){
        if(fk<0.2){ fg*=1.0-smoothstep(0.2,0.5,uDusk); armR=mix(armR,-0.3,fg); armZR=mix(armZR,2.23,fg); elR=mix(elR,-2.52,fg); elZR=mix(elZR,1.09,fg); gpR=mix(gpR,0.0,fg); headP-=0.06*fg; headY+=(h1-0.5)*0.9*fg; }
        else if(fk<0.34){ if(bag<0.5){ armL=mix(armL,-0.76,fg); armZL=mix(armZL,-0.02,fg); elL=mix(elL,-1.81,fg); elZL=mix(elZL,1.12,fg); gpL=mix(gpL,0.5,fg); headP=mix(headP,0.42,fg); headY=mix(headY,-0.12,fg); } }
        else if(fk<0.48){ armR=mix(armR,-0.25,fg); armZR=mix(armZR,2.55,fg); elR=mix(elR,-0.45,fg); elZR=mix(elZR,2.63+0.1*sin(uT*5.0),fg); gpR=mix(gpR,0.25,fg); headP+=0.2*fg; hroll+=0.1*fg; }
        else if(fk<0.62){ armR=mix(armR,-0.62,fg); armZR=mix(armZR,-0.07,fg); elR=mix(elR,-2.5,fg); elZR=mix(elZR,-0.55,fg); gpR=mix(gpR,0.55,fg); headP+=0.1*fg; } } }
    // THE RAIN (uWet, from g_weather.js). One who has an umbrella puts it up, each at their own moment as it comes on, and
    // holds it in the right hand before the shoulder. The rest pull their shoulders up and their heads down, and some hold a
    // hand over the head. Nobody lying, sitting or swimming does either (they leave the sand instead: g_town.js).
    float uth=0.1+0.4*h1, umb=ucan*smoothstep(uth,uth+0.14,uWet)*step(pose,1.5)*(1.0-lie);
    if(umb>0.01){ armR=mix(armR,0.1,umb); elR=mix(elR,-1.72,umb); armZR=mix(armZR,0.02,umb); elZR=mix(elZR,0.0,umb); gpR=mix(gpR,1.0,umb); wrR=mix(wrR,0.0,umb); ptF*=1.0-umb; fxR*=1.0-umb; roR*=1.0-umb; layR*=1.0-umb; }
    if(layL>0.0){ roL-=1.35*layL; fxL+=fdL*layL; } if(layR>0.0){ roR-=1.35*layR; fxR+=fdR*layR; }
    { float soak=(own ? 0.0 : 1.0)*(1.0-ucan)*smoothstep(0.2,0.55,uWet)*step(pose,1.5)*step(0.001,shape.x)*(acwId>0.5 && acwId<14.5 ? 1.0-acwOn : 1.0);
      shrug+=0.42*soak; lean+=0.07*soak; headP+=0.15*soak;
      if(h3>0.62){ armL=mix(armL,-2.75,soak); elL=mix(elL,-1.85,soak); armZL=mix(armZL,-0.25,soak); elZL=mix(elZL,0.0,soak); gpL=mix(gpL,-0.1,soak); } }
    if(own){ headP+=aAim.z*(1.0-0.5*look);
      // (an arm the story lifts: up to the level of the chest it is the forearm that comes up, past that the whole arm; one that holds a thing hangs at ease)
      float aL=aAct.y, aR=aAct.w, wl=max(smoothstep(0.02,0.2,abs(aL)+abs(aAct.z)),step(0.01,aOff.x)), wr=max(smoothstep(0.02,0.2,abs(aR)+abs(aAim.x)),step(0.01,aOff.y));
      #define ACW_LIFT(A,S,E) S=mix(S,A>0.0 ? A : mix(0.3*A,A,smoothstep(1.35,2.2,-A)),W); E=mix(E,A>0.0 ? -0.22 : mix(1.15*A-0.2,-0.2,smoothstep(1.35,2.2,-A)),W);
      if(wl>0.0){ float W=wl; ACW_LIFT(aL,armL,elL) armZL=mix(armZL,aAct.z-0.09,W); elZL=mix(elZL,0.22*smoothstep(0.2,1.0,-aL),W); layL*=1.0-W; gpL=mix(gpL,max(aOff.x,0.12),W); wrL*=1.0-W; fxL*=1.0-W; roL*=1.0-W; }
      if(aAim.x>5.0){ armR=-1.376; armZR=0.1; elR=-2.49; elZR=-0.02; gpR=0.8; layR=0.0; wrR=fxR=roR=0.0; }    // (a telephone at the ear: solved for once by a program)
      else if(wr>0.0){ float W=wr; ACW_LIFT(aR,armR,elR) armZR=mix(armZR,aAim.x+0.09,W); elZR=mix(elZR,-0.22*smoothstep(0.2,1.0,-aR),W); layR*=1.0-W; gpR=mix(gpR,max(aOff.y,0.12),W); wrR*=1.0-W; fxR*=1.0-W; roR*=1.0-W; } }
    if(opt>23.5 && opt<24.5) show=step(0.01,umb); if(opt>25.5 && opt<27.5) show=phn*(1.0-step(0.01,umb));
    // (knocked: what the forces did to them, in place of what they were doing. g_knock.js says which number is which)
    // out of breath: bent over, the hands on the knees, the back going up and down with every breath and the head up now and then to look
    if(vit.z>0.002 && pose<1.5){ float o=vit.z, hy; lean=mix(lean,0.9-0.05*vit.y,o); twist*=1.0-o; roll*=1.0-0.6*o; sway*=1.0-0.7*o; legL=mix(legL,-0.52,o); legR=mix(legR,-0.56,o); knL=mix(knL,0.8,o); knR=mix(knR,0.84,o); ftL=mix(ftL,-0.28,o); ftR=mix(ftR,-0.28,o); spL=mix(spL,0.12,o); spR=mix(spR,0.12,o); acwCu=max(acwCu,0.45*o);
      bodyY=mix(bodyY,-1.66*(acwTh+acwSh)/18.7,o); hy=bodyY; headP+=(-0.5+0.3*sin(uT*0.7+ph*9.0))*o; headY*=1.0-0.4*o;
      // (each wrist comes to just over the thigh, a little above the knee, heights from the hip as acwReach has them; the hand lies on down over the kneecap)
      if(pArm){ float n=2.25+over, d=acwTh-2.5; vec2 l=acwReach(d*sin(0.52)+n*cos(0.52),hy-d*cos(0.52)+n*sin(0.52),lean,hy), r=acwReach(d*sin(0.56)+n*cos(0.56),hy-d*cos(0.56)+n*sin(0.56),lean,hy);
        armL=mix(armL,l.x,o); elL=mix(elL,l.y,o); armR=mix(armR,r.x,o); elR=mix(elR,r.y,o); armZL=mix(armZL,-0.13,o); armZR=mix(armZR,0.13,o); elZL=mix(elZL,0.1,o); elZR=mix(elZR,-0.1,o); gpL=mix(gpL,0.16,o); gpR=mix(gpR,0.16,o); wrL=mix(wrL,0.0,o); wrR=mix(wrR,0.0,o);
        roL=mix(roL,-1.35,o); roR=mix(roR,-1.35,o); fxL=mix(fxL,clamp(-0.6-(l.x+lean+l.y),-1.15,0.4),o); fxR=mix(fxR,clamp(-0.64-(r.x+lean+r.y),-1.15,0.4),o); } }
    // (who kept their seat at a hard blow: the trunk rocks with it, the arms fly up; then they hang there and sway. g_slam.js)
    if(uSlam.y>0.5 && pose>1.5 && abs(ph-uSlam.x)<0.0000005){ float w=uSlam.w; lean+=uSlam.z; headP+=0.9*max(uSlam.z,0.0); hroll+=0.5*uSlam.z*sin(uT*4.0); shrug+=0.4*w; armL=mix(armL,-1.5,w); armR=mix(armR,-1.25,w); armZL=mix(armZL,-0.75,w); armZR=mix(armZR,0.8,w); elL=mix(elL,-0.55,w); elR=mix(elR,-0.7,w); elZL*=1.0-w; elZR*=1.0-w; layL*=1.0-w; layR*=1.0-w; wrL*=1.0-w; wrR*=1.0-w; fxL*=1.0-w; fxR*=1.0-w; roL*=1.0-w; roR*=1.0-w; }
    vec4 bFt=vec4(0.0,1.7,0.0,0.0), bE=vec4(0.0); float bL=0.0, bFc=0.0; if(acwBd>=0){ vec4 a=uBod[acwBd+1], h=uBod[acwBd+2], l=uBod[acwBd+3], r=uBod[acwBd+4], fl=uBod[acwBd+5], fr=uBod[acwBd+6]; bE=uBod[acwBd+7]; bFc=floor(bE.z*0.1+0.03); bE.z-=10.0*bFc; bL=h.w; float w=h.z;
      lean+=a.x; roll+=a.y; twist+=a.z; { float o=bL*smoothstep(0.6,1.15,abs(a.x)); acwCu=mix(acwCu,clamp(-0.5*lean,-0.9,0.9),o); acwLie=o; } hipTw*=1.0-bL; sway*=1.0-bL; bodyY=mix(bodyY,a.w,bL); headP+=h.x; hroll+=h.y; stnd=mix(stnd,1.0,bL);
      armL=mix(armL,l.x,w); armZL=mix(armZL,l.y,w); elL=mix(elL,l.z,w); elZL=mix(elZL,l.w,w); armR=mix(armR,r.x,w); armZR=mix(armZR,r.y,w); elR=mix(elR,r.z,w); elZR=mix(elZR,r.w,w); layL*=1.0-w; layR*=1.0-w; gpL=mix(gpL,fem>0.5 && h1<0.34 ? gpL : -0.15,w); gpR=mix(gpR,-0.15,w); wrL*=1.0-w; wrR*=1.0-w; fxL*=1.0-w; fxR*=1.0-w; roL*=1.0-w; roR*=1.0-w;
      vec2 u=acwLeg(fl.z,fl.y-acwHY-bodyY), v=acwLeg(fr.z,fr.y-acwHY-bodyY); legL=mix(legL,u.x,bL); knL=mix(knL,u.y,bL); legR=mix(legR,v.x,bL); knR=mix(knR,v.y,bL); ftL=mix(ftL,fl.w-u.x-u.y,bL); ftR=mix(ftR,fr.w-v.x-v.y,bL); toL=mix(toL,bE.z,bL); toR=mix(toR,bE.w,bL);
      bFt=pLf ? fl : fr; }   // (a back laid flat is flat: half the lean at the hips and half along the spine would leave the chest standing up off the ground like the hump of a bridge)
    vec3 p=bp, n=hn, tg=acwTan(bp.x); vRN=hn; float bend=0.0, sgx=bp.x<0.0 ? -1.0 : 1.0;
    // (the muscles, near to: PPL_FLESH. Bare skin takes all of it; cloth lies over the small forms, and only follows half of what the joints change)
    float flS=aSk.w<0.75 ? 0.22 : clamp(0.95-0.8*fatP-0.35*old+0.3*(h3-0.5),0.3,1.1)*(fem>0.5 ? 0.7 : 1.0), flJ=0.0; vMw=vec4(0.0);
    if(cd<300.0 && show>0.5 && (opt<0.5 || opt>19.5 && opt<22.5) && (part<0.5 || pLg || pArm)){ float sl0=floor(aPS.y+0.01), near=1.0-smoothstep(200.0,300.0,cd), bare=sl0<0.5 || lnc>19.5 && lnc<20.5 || lnc>21.5 && lnc<23.5 ? 1.0 : 0.0, q=(aSk.w<0.75 ? 0.4 : 1.0-0.45*fatP), h=0.0;
      if(pLg){ flJ=q*clamp((pLf ? knL : knR)/1.6,0.0,1.1); bare=max(bare,(1.0-smoothstep(6.4,8.0,bp.y))*smoothstep(1.6,2.8,bp.y)); if(bare>0.0) h=bare*acwFleshL(bp,fem,flS,flJ); }   // (a sock goes with the calf in it, or the calf comes through the sock; a shoe does not, or its sole goes into the boards when the knee bends)
      else { float s=part<0.5 ? smoothstep(-1.0,1.0,bp.x) : step(0.0,bp.x); vMw=q*mix(acwArmWay(armL,-armZL,prp),acwArmWay(armR,armZR,prp),s); flJ=q*clamp(acos(clamp(mix(cos(elL)*cos(elZL),cos(elR)*cos(elZR),s),-1.0,1.0))/1.95,0.0,1.1)*(1.0-prp);
        float jo=max(bare,part<0.5 && (lnc>12.5 && lnc<14.5 || lnc>18.5 && lnc<19.5) ? smoothstep(0.55,0.95,wA) : 0.0); h=acwFleshU(bp,part<0.5 ? wA : 1.0,fem,0.8*flS*jo,vMw*vec4(0.6,0.5,0.45,0.45),0.7*flJ)*mix(0.5,1.0,jo); }   // (jo: a tank top, a sundress and a bathing suit have no sleeves: where the bare arm comes out of them the two must agree, or the shoulder has a crack round it)
        // (the points take less of it than the light does: where skin folds on skin the full measure would tear)
      if(!pLg){ h*=(1.0-0.95*acwPit(bp,step(0.5,fem),0.0))*(1.0-0.85*smoothstep(28.6,30.4,bp.y)*smoothstep(1.4,2.6,abs(bp.x))); }   // (in the pit of the arm two skins lie on each other: there the points stay, or one comes through the other. By place alone, never by which piece a point belongs to: the two pieces meet there, and told apart they parted, a slit in his chest. And on top of the shoulder the bones say where the line runs)
      p+=n*h*near; }
    // (a man's arms: the body measured was a slight one, 8 cm through the upper arm where most men have 10; his drawing of the twelve sitters has them fuller. From
    //  person to person more or less; nothing at the wrist)
    if(fem<0.5 && grown>0.0 && (part<0.5 ? wA>0.5 : pArm)){ vec2 v=bp.xz-vec2(sgx*4.02,0.15); float k=grown*(0.14+0.13*fract(h2*17.3))*(1.0-0.6*old)*smoothstep(18.9,21.6,bp.y)*(1.0-0.3*exp(-(bp.y-24.8)*(bp.y-24.8)*1.2))*smoothstep(30.6,28.6,bp.y)*(part<0.5 ? smoothstep(0.5,1.0,wA) : 1.0); p.xz+=v/max(length(v),0.4)*k; }
    // (the flesh on this one: out from the middle of whatever it lies on)
    if(gro>0.0){ bool ar=part>2.5 && part<4.5 || part>7.5 && part<9.5; float aw=ar ? 1.0 : part<0.5 ? wA : 0.0, w=fat*mix(mix(1.0-0.5*pear,1.0+0.7*pear,smoothstep(19.0,23.5,bp.y)),1.0-0.5*pear,aw);
      vec2 v=bp.xz-(pLg ? vec2(sgx*2.3,-1.3*smoothstep(14.5,18.2,bp.y))*(1.0-smoothstep(15.6,18.6,bp.y)) : vec2(0.0)), va=bp.xz-vec2(sgx*(fem>0.5 ? 3.3 : 4.02),0.15); v=mix(v/max(length(v),0.4),va/max(length(va),0.4),aw)*gro*w; p.xz+=v;   // (and where the arm grows out of the trunk, as much from the arm's own middle as the place goes with the arm: taken from one or the other, the two did not meet, and a hair of daylight ran round the shoulder)
      if(pLg) p.x=sgx*max(p.x*sgx,0.02); else if(!ar) n.y+=gro*w*(bp.y-22.8)*0.09*abs(n.z)*(1.0-wA); }
    if(part<0.5 || pLg || pSk){ float hy=(bp.y-18.5)/3.6, ky=(bp.y-10.5)/4.2; p.x*=1.0+(fem>0.5 ? wsh.y*(wsh.y>0.0 ? 0.15 : 0.085) : 0.095*(2.0*fract(h2*41.3)-1.0))*exp(-hy*hy)*(1.0-wA)*grown;
      if(fem>0.5 && grown>0.5 && !pSk){ float sy=(bp.y-19.3)/2.1, wy=(bp.y-24.1)/1.7, by=(bp.y-28.45+0.12*wsh.x)/1.45, bx=(abs(bp.x)-1.6)/1.3;   // (the seat, the waist, the breast: by place alone, so that the cloth goes with what is under it)
        p.z-=wsh.y*(wsh.y>0.0 ? 0.62 : 0.4)*exp(-sy*sy)*smoothstep(0.3,-1.4,bp.z); p.xz*=1.0-0.055*wsh.z*exp(-wy*wy)*(1.0-wA);
        float k=wsh.x*(wsh.x>0.0 ? 0.66 : 0.46)*exp(-by*by-bx*bx)*smoothstep(0.2,1.7,bp.z)*(1.0-wA); p+=vec3(0.22*sign(bp.x),-0.2,1.0)*k; n+=vec3(sign(bp.x)*bx/1.3,by/1.45,0.0)*2.0*k; }
      if(pLg) p.x+=sgx*grown*(0.26*(2.0*fract(h3*5.7)-1.0-fatP)*exp(-ky*ky)+0.3*fatP*(1.0-smoothstep(14.0,19.0,bp.y))); }
    // the air round this one, in its own frame: the breeze, and the air of its own walking (which comes from in front)
    vec2 wdir=vec2(0.0); float wm=0.0; if(pSk || part<0.5 || (part>4.5 && part<5.5)){ vec2 wl=acwR(uWind.xy,hd)*pplGust(wp0.xz)+vec2(0.0,-0.02*aMove.y*walk); float w1=length(wl); wm=min(w1,1.5); wdir=wl/max(w1,1e-4); }
    if(show<0.5) p=vec3(0.0,26.0,0.0);
    else if(opt>23.5 && bp.y>48.6){ vec2 ax=vec2(${UMB_AT[0].toFixed(2)},${UMB_AT[1].toFixed(2)}); float ur=length(bp.xz-ax); p.xz=ax+(bp.xz-ax)*mix(0.12,1.0,umb); p.y-=(1.0-umb)*0.7*ur; }   // (it opens)
    if(part<4.5 || part>5.5){ if(part<0.5 || pArm) p.x=mix(p.x*(1.0-0.2*nar*smoothstep(26.0,31.5,p.y)),p.x-sign(p.x)*nar,wA);
      p.x*=bw; p.z*=1.0+(bw-1.0)*0.6; }
    // the line of the back: nobody stands like a post. From the side a figure is a long S: the hips a little back, the small
    // of the back hollow, the chest forward, the shoulders back again and the head carried over them (the arms hang from
    // the shoulders and the head sits on the neck, so each takes the trunk's place there; below the hips nothing is moved)
    float pz=0.0, py=0.0; { float yy=part>4.5 && part<5.5 ? mix(34.6,clamp(p.y,19.5,34.6),lk) : mix(clamp(p.y,19.5,34.6),31.6,wA);   // (put on below, once the arm has turned at its own shoulder)
      // (as the study has it, anatomy/: the shoulders are carried a hand's breadth behind the hip balls, and the neck brings the head forward again)
      pz=(1.0-lie)*(0.5*smoothstep(31.6,34.6,yy)-(1.15+0.3*(h2-0.5))*(1.0-0.35*sit)*(0.7+0.3*stnd)*(min(yy,31.6)-19.5)*0.0826);
      { float k=smoothstep(26.0,34.6,yy)*old*old; pz+=1.15*k; py=-0.55*k; } }                              // (and in age the upper back rounds and the head goes forward)
    // (a neck is short: from the chin to the point of the shoulder is a twentieth of a person. The head goes down by this below, where it turns)
    if(part<4.5 || part>5.5) p.y-=nkl*smoothstep(32.4,34.7,bp.y)*(1.0-wA);
    // and a back is not a slab: the shoulder blades with the hollow of the spine between them, the small of the back drawn
    // in, the seat; and in front a belly on the stout. (The coat's own panels lie on the front and go with it.)
    if(part<2.5 || part>9.5){ float by=(bp.y-30.1)/1.9, sf2=part>9.5 ? 0.5 : 1.0-wA;
      float bk=smoothstep(0.1,1.7,-bp.z)*sf2, fw=smoothstep(0.1,1.7,bp.z)*sf2;
      if(part<0.5 && lnc>1.5 && lnc<2.5) bk=0.0; if(part>0.5 && part<2.5) fw*=0.35;
      if(part<0.5) n.x+=bk*0.3*exp(-by*by)*sign(bp.x)*(1.0-smoothstep(0.3,1.5,abs(bp.x))); }
    if((part<0.5 && lnc>1.5 && lnc<2.5) || (part>4.5 && part<5.5 && (lnc>0.5 && lnc<1.5 || lnc>27.5) && bp.y<34.6)){     // hair that hangs, and a tail or a curl below the ear: the air carries it downwind and plays in it
      float hg=max(0.0,34.6-bp.y); vec2 hw=wdir*wm; hw.y=min(hw.y,0.25);                                   // (never forward through the face)
      p.xz+=hw*(0.075+0.03*lk)*hg*sqrt(hg)+vec2(1.0,0.6)*lk*wm*0.05*hg*sin(uT*2.6-hg*0.9+lnc*1.9+ph*20.0)+vec2(sin(uT*3.1+ph*37.0+bp.y*0.55), cos(uT*2.6+ph*11.0+bp.y*0.4))*0.016*hg*(0.35+wm); }
    if(part<0.5 && ((lnc>6.5 && lnc<7.5) || (lnc>11.5 && lnc<12.5) || (lnc>15.5 && lnc<17.5) || lnc>23.5)){ float hg=clamp((24.5-bp.y)/6.0,0.0,1.0); hg*=hg;                     // a shirt worn out: its tail goes with the air, and flutters on the side away from it
      float fa=atan(bp.x,bp.z), lee=smoothstep(-0.2,0.8,dot(vec2(sin(fa),cos(fa)),wdir));
      p.xz+=wdir*0.32*wm*hg*(0.4+0.6*lee)+vec2(sin(fa),cos(fa))*0.13*wm*lee*hg*sin(fa*7.0-uT*(9.0+3.0*h1)+ph*17.0+bp.y); }
    if(part<4.5 || part>5.5) p.y+=(acwTall(bp.y)-bp.y)*(1.0-wA);
    if(pLg || (pTh && !pArm)){                                                                             // a leg: the knee, then the hip
      bool lf=part<1.5 || part<6.5 && part>5.5; float a=lf?legL:legR, k=lf?knL:knR;
      if(part>5.5 && bp.y<3.3 && (lnc<3.5 || lnc>25.5)){                                                                  // the foot: its toes, then the ankle (a trouser's hem stays with the leg)
        float fx=(lf?-1.0:1.0)*(1.95*bw+0.3*fatP), tb=lf?toL:toR, ft=lf?ftL:ftR, fz=clamp((bp.z+1.0)/1.6,0.0,1.0), at=1.0-smoothstep(1.4,mix(3.3,2.75,fz),bp.y), fr=lf?frL:frR;   // (no collar round the leg: the bend is drawn out up the heel cord behind, and is shorter over the instep)
        if(fr!=0.0){ p.x-=fx; p.y-=1.3; p.xy=acwR(p.xy,fr*at); n.xy=acwR(n.xy,fr*at); p.x+=fx; p.y+=1.3; }
        if(tb>0.0){ float zz=p.z-2.1; if(zz>0.0){ vec2 q=acwR(vec2(p.y-0.35,zz),-tb*smoothstep(0.0,0.9,zz)); p.y=q.x+0.35; p.z=q.y+2.1; } }
        p.x-=fx; p.xz=acwR(p.xz,(lf?1.0:-1.0)*tout*at); p.x+=fx;
        p.y-=1.7; p.yz=acwR(p.yz,ft*at); n.yz=acwR(n.yz,ft*at); p.y+=1.7; }
      { float w=part<0.5 ? 0.0 : 1.0-smoothstep(9.2,11.8,bp.y); if(w>0.0){ p.y-=acwKY; p.yz=acwR(p.yz,k*w); n.yz=acwR(n.yz,k*w); p.y+=acwKY; } }
      if(pLg) bend=k;
      // (the hip is no hinge: the seat stretches and the groin folds over a hand's breadth, more behind than in front, and in the
      //  middle, where the two legs meet, a point goes half with one and half with the other)
      float zf=smoothstep(-1.8,1.8,bp.z), c2=0.02+1.3*smoothstep(16.0,18.4,bp.y), ah=(pTh ? mix(legR,legL,1.0-smoothstep(-c2,c2,bp.x)) : a)*(1.0-smoothstep(mix(16.2,17.2,zf),mix(21.8,21.0,zf),bp.y));
      p.y-=acwHY; p.yz=acwR(p.yz,ah); n.yz=acwR(n.yz,ah); p.y+=acwHY; if(ast>0.0 && pLg) p.x+=(lf ? -1.0 : 1.0)*ast*4.3*(1.0-smoothstep(acwKY-0.5,acwHY+0.6,bp.y)); }
    else if(pArm){                                                                                         // an arm: the elbow, then the shoulder (and as much of the chest and the back as goes with it)
      bool lf=part<0.5 ? bp.x<0.0 : part<3.5 || part<8.5 && part>7.5; float a=lf?armL:armR, z=lf?armZL:armZR, e=lf?elL:elR, ez=lf?elZL:elZR, sx=(lf?-5.6:5.6)*bw;
      if(opt>=20.0||opt==15.0||opt==3.0)sx=sign(sx)*(opt==21.0||opt==27.0||opt>27.5&&fem<0.5?${FB_PX_M.toFixed(2)}:${FB_PX_F.toFixed(2)})*bw; sx-=sign(sx)*nar*bw;
      bend=-e; vec3 hung=vec3(0.0), hn0=n; if(opt>28.5 && opt<29.5){ hung=vec3(p.x-sx,p.y-17.0,p.z-0.3); p=vec3(sx,17.0,0.3); }   // (28: held fast in the hand; 29: hanging from it, plumb whatever the arm does)
      bool tel=opt>25.5 && opt<27.5; float hdR=phn*(1.0-step(0.01,umb));
      if(part>7.5 && bp.y<18.75 && (tel || opt<22.5 && opt>19.5 || opt>27.5)){                                                    // the hand: the fingers close at two joints toward the palm, which faces the body; then the wrist
        float g=lf?gpL:gpR, wr=lf?wrL:wrR, sg=lf?1.0:-1.0, fz=bp.z; bool plm=aPS.x-part>0.2, thb=lnc>26.5 && lnc<27.5 && !plm;                              // (a finger is told from the thumb by its number, not by its place: a man's first finger lies where a woman's thumb does)
        // (which finger, 0 the first to 3 the little one; where its tip is and its two joints: NF_FGR, e3_figure.js. A joint is a corner)
        float hs=opt==21.0 ? 1.16 : 1.0, held=lf ? two : hdR, j=clamp(floor((0.71-fz/hs)/0.42+0.5),0.0,3.0), tip=j<0.5 ? 15.2 : j<1.5 ? 14.9 : j<2.5 ? 15.08 : 15.55, kb=j<0.5 ? 17.3 : j<1.5 ? 17.38 : j<2.5 ? 17.3 : 17.14; bool fgr=lnc>25.5 && lnc<26.5 && !plm;
        vec2 k2=vec2(sx,mix(kb,tip,0.46)), k3=vec2(sx,mix(kb,tip,0.73));
        vec2 dh=vec2(p.y-bp.y,p.z-bp.z*(1.0+(bw-1.0)*0.6)); p.yz-=dh;                                       // (how a stoop has carried the hand: all that follows is about the hand's own place)
        #define ACW_BEND(K,Q) { float qq=Q; p.xy=acwR(p.xy-K,qq)+K; n.xy=acwR(n.xy,qq); }
        if(tel){ vec2 c=vec2(16.55,0.55); p.yz=acwR(p.yz-c,-0.5*sg)+c; n.yz=acwR(n.yz,-0.5*sg); c=vec2(sx+sg*0.42*bw,17.1); p.xy=acwR(p.xy-c,sg*sqr)+c; n.xy=acwR(n.xy,sg*sqr); }
        else if(held>0.5 && thb){ float d=18.4-bp.y; p.x+=sg*(0.46*smoothstep(0.0,0.85,d)-0.1*smoothstep(1.0,1.75,d)); float mv=(lf?thL:thR)*smoothstep(0.4,1.7,d); p.z+=0.5*mv; p.x+=sg*0.1*mv; }
        else if(held>0.5){ if(fgr){                                                                       // (three of them go round the far edge, bent at two joints; the first lies along the back)
          if(j>0.5){ k2.y=15.5-0.46*((0.08+(1.5-j)*0.42)*hs*(1.0+(bw-1.0)*0.6)-0.3)-0.4*(hs-1.0); k3.y=k2.y-0.4; }
          ACW_BEND(k3,sg*(j<0.5 ? 0.12 : 0.75)*(1.0-smoothstep(k3.y-0.1,k3.y+0.1,bp.y))) ACW_BEND(k2,sg*(j<0.5 ? 0.22 : 0.9)*(1.0-smoothstep(k2.y-0.13,k2.y+0.13,bp.y))) } }
        else if(opt>27.5){}
        else if(!thb && bp.y<17.6){ g=(g<0.0 ? g : g*(1.0-0.92*(lf?ptL:ptF)*step(j,0.5)))+0.26+(0.045*j+0.03*step(2.5,j))*step(0.0,g);
          vec2 k1=vec2(sx,17.35);
          if(fgr){ ACW_BEND(k3,sg*0.8*g*(1.0-smoothstep(k3.y-0.1,k3.y+0.1,bp.y))) ACW_BEND(k2,sg*1.4*g*(1.0-smoothstep(k2.y-0.14,k2.y+0.14,bp.y))) }
          ACW_BEND(k1,sg*1.15*g*(fgr ? 1.0-smoothstep(17.1,17.5,bp.y) : 0.6*(1.0-smoothstep(16.8,17.3,bp.y)))) if(lf?gpL<0.0:gpR<0.0) p.z+=((0.71-0.42*j)*hs-0.1)*0.55*(17.4-bp.y)*-(lf?gpL:gpR)*(1.0+2.6*prp); }
        else if(thb){ float cl=smoothstep(0.3,0.95,g), tb0=1.0-smoothstep(17.3,18.1,bp.y), tb1=1.0-smoothstep(16.8,17.15,bp.y); vec2 tk=vec2(sx,17.75), tj=vec2(sx,17.0); ACW_BEND(tj,sg*0.75*cl*tb1) ACW_BEND(tk,sg*0.7*cl*tb0) p.x+=sg*0.4*max(0.0,min(g,0.4))*(18.4-bp.y);   // (in a fist the thumb folds across the fingers)
          if(prp>0.0){ vec2 c=vec2(18.3,0.2); p.yz=acwR(p.yz-c,-0.5*prp*smoothstep(18.4,17.5,bp.y))+c; n.yz=acwR(n.yz,-0.5*prp); } }
        p.y-=18.7; if(prp==0.0){ p.yz=acwR(p.yz,wr); n.yz=acwR(n.yz,wr); } { float fx=sg*(lf?fxL:fxR); p.x-=sx; p.xy=acwR(p.xy,fx); n.xy=acwR(n.xy,fx); p.x+=sx; } if(prp>0.0){ p.yz=acwR(p.yz,wr); n.yz=acwR(n.yz,wr); } p.y+=18.7; p.yz+=dh; }
      { float ro=lf?roL:roR; if(ro!=0.0 && part>7.5){ float rw=1.0-smoothstep(18.7,23.6,bp.y); ro*=(lf?1.0:-1.0)*rw; vec2 c=vec2(sx,0.1-1.7*rw*(1.0-rw));   // (the forearm does not spin about its middle: the ulna, behind, keeps its line, and the radius rolls over it)
        p.xz=acwR(p.xz-c,ro)+c; n.xz=acwR(n.xz,ro); } }
      if(phn>0.5 && (!lf || two>0.5 || ptL>0.5)) ez+=(lf?0.2:-0.2)*(abs(sx)-3.7);                          // (a broader one's hands come as far in to meet)
      // (a joint is not a hinge between two pipes: the bend is spread over a few inches of the arm, so the flesh goes round the
      //  elbow in one piece and the line along it does not break; the shoulder's share, wA, was worked out when the body was made)
      { float w=part<0.5 ? 0.0 : 1.0-smoothstep(23.7,25.9,bp.y); if(w>0.0){ p.y-=24.8; p.x-=sx; p.xy=acwR(p.xy,ez*w); n.xy=acwR(n.xy,ez*w); p.yz=acwR(p.yz,e*w); n.yz=acwR(n.yz,e*w); p.x+=sx; p.y+=24.8; } }
      // (the cap of the shoulder is the shoulder blade's, not the arm's: the muscle hangs from it, and until the arm is well up its top stays while
      //  the arm swings under it. Turned wholly with the arm it stood up behind as a ledge, and made a corner: the steward's marks, 2026-12-24)
      { float w=wA*(1.0-mix(0.65,0.6,prp)*smoothstep(mix(30.2,28.2,prp),32.2,bp.y+0.5*max(-bp.z,0.0)*clamp(1.6*a,0.0,1.0)*(1.0-prp))*(1.0-smoothstep(1.0,1.9,acos(clamp(cos(a)*cos(z),-1.0,1.0))))); p.y-=31.5; p.x-=sx; vec3 p0=p; p.yz=acwR(p.yz,a*w); n.yz=acwR(n.yz,a*w); p.xy=acwR(p.xy,z*w); n.xy=acwR(n.xy,z*w);
        // (under a lifted arm the skin is drawn tight from the ribs to the arm, by the short way across; carried round the joint at its
        //  full reach, as the top of the shoulder is, it stood out as a web with a corner to it: the steward's raised arms, 2026-12-24)
        { float k=max(0.62*smoothstep(0.2,0.95,1.0-cos(a)*cos(z))*smoothstep(-0.9,-2.6,p0.y),prp*smoothstep(-0.6,-1.6,p0.y))*min(6.0*w*(1.0-w),1.0); if(k>0.0){ vec3 p1=p0; p1.yz=acwR(p1.yz,a); p1.xy=acwR(p1.xy,z); p=mix(p,mix(p0,p1,w),k); } }
        // (THE CAP. The head of the arm bone sits in the shoulder blade like a ball in a cup, and the muscle is stretched over it: whichever way
        //  the arm goes there is a round thing there, and it is the skin round about that gives. The steward, 2026-12-24: "floating scapulas")
        { float k=smoothstep(0.25,0.9,acos(clamp(cos(a)*cos(z),-1.0,1.0)))*smoothstep(0.3,0.75,wA)*step(18.0,bp.y); if(k>0.0){ vec3 r=(fem>0.5 ? vec3(1.12,1.5,1.62) : vec3(1.42,1.6,1.75))*vec3(bw,1.0,1.0+(bw-1.0)*0.6), b=vec3(sign(sx)*0.12,-1.25,0.08), q=(p-b)/r; float l=length(q); if(l<1.0) p=mix(p,b+(p-b)/max(l,0.55),k*(1.0-smoothstep(0.35,0.0,l))); } }
        p.x+=sx; p.y+=31.5;
        // (an arm that goes up past the level takes its shoulder blade and collar bone with it: up and in, toward the ear)
        float up2=smoothstep(0.5,1.7,1.0-cos(a)*cos(z))*wA; p.y+=0.95*up2; p.x-=sign(sx)*0.55*up2; } if(opt>28.5 && opt<29.5){ p+=hung; n=hn0; } }
    else if(part>4.5 && part<5.5){
      if(shape.x>0.0){
        p.x*=mix(1.0+(shape.x-1.0)*.52,max(bw,0.97),lk);
        float base=(opt>=8.0||worn>0.5)?37.45:33.5;
        p.y=base+(p.y-base)*mix(.5+.5*shape.y,1.0,lk);
      }
      if(lk>0.0){ float r0=length(bp.xz); p.xz+=bp.xz/max(r0,0.5)*0.95*fatP*lk*(1.0-smoothstep(29.5,32.5,bp.y)); }   // (long hair lies on the chest and the back under it, whatever their size)
      if(aHr.w==uSpeaker.x){
        headP+=uSpeaker.y;
      }
      float pivot=(opt>=8.0||worn>0.5)?35.54:33.5;
      float hk=1.0-lk; vec3 ha=vec3(headP,-headY,hroll)*hk;                                                // (a lock turns with the head at its root, and lies on the shoulders below)
      p.y-=pivot; p.yz=acwR(p.yz,ha.x); n.yz=acwR(n.yz,ha.x); p.xz=acwR(p.xz,ha.y); n.xz=acwR(n.xz,ha.y); p.xy=acwR(p.xy,ha.z); n.xy=acwR(n.xy,ha.z); p.y+=pivot-nkl*(1.0-0.45*lk);
      if(lk>0.0){ float hb=-0.75*lean*lk*(lean<0.0 ? 1.0-smoothstep(-1.5,0.5,bp.z) : smoothstep(-0.5,1.5,bp.z)); p.y-=33.0; p.yz=acwR(p.yz,hb); n.yz=acwR(n.yz,hb); p.y+=33.0; } }   // (and hangs plumb where the trunk leans away from under it)
    else if(part>9.5){                                                                                     // a skirt: THE CLOTH
      // Nothing is kept from one frame to the next and nothing is simulated. What a simulated cloth does is written
      // out instead, each thing as a rule of its own: it hangs in folds that are not all alike; a thigh coming forward
      // draws it flat; what is lower follows later; the wind presses it to the legs on one side and fills it on the other.
      // (struck down, she sits on the ground like anybody who sat down there: the lower the hips and the higher the thighs, the more it lies as a sitter's
      //  does, over the knees. Until 28 December 2026 it stood under her like a bell, and her legs came out of the front of it)
      if(bL>0.0) lap=max(lap,bL*smoothstep(0.3,0.75,1.0-0.5*(cos(legL)+cos(legR)))*smoothstep(5.0,11.0,-bodyY));
      float fa=atan(bp.x,bp.z), hh=1.07*max(0.0,19.0-bp.y), hang=clamp(hh/8.0,0.0,1.0), fr=smoothstep(0.5,1.5,length(bp.xz));
      vec2 er=vec2(sin(fa),cos(fa));
      // (the thighs carry the cloth: the one in front pushes the front of the skirt out, the one behind pushes the back,
      //  each on its own side, so a knee never comes through on a long stride; and the hem hears of a step a little late)
      //  (late in following a leg that goes away from it, that is: a leg that comes at it moves it at once)
      float lg=thA*sin(wph-0.8*hang), sL=walk>0.5 ? thM+lg : legL, sR=walk>0.5 ? thM-lg : legR, sx=smoothstep(-1.3,1.3,p.x);
      // (at a given height below the hip a leg set at an angle is as far out as the tangent says, not the sine, and it is thicker there, cut aslant: with
      //  the sine a thigh came out through the side of a summer dress on every long stride, until 27 December 2026)
      float al=mix(sL,sR,sx), an=mix(legL,legR,sx), tl=sin(al)/max(cos(al),0.6), tn=sin(an)/max(cos(an),0.6), th0=1.7*smoothstep(0.0,3.0,hh);
      float dzl=-clamp(tl,-1.15,1.15)*(hh+th0*min(abs(tl),1.0)), dzn=-clamp(tn,-1.15,1.15)*(hh+th0*min(abs(tn),1.0)), push=(1.0-lap)*0.96*mix(min(min(dzl,dzn),0.0),max(max(dzl,dzn),0.0),smoothstep(-1.2,1.2,p.z));
      float face=dot(er,wdir), lee=smoothstep(-0.2,0.8,face), wnd=1.0-smoothstep(-0.8,0.2,face), air=wm*(1.0-0.7*lap);
      // how slack the cloth is here: drawn tight over a pushing thigh and where the wind lays it on the legs, full on the side away
      float slack=(1.0-0.85*clamp(abs(push)/2.2,0.0,1.0))*(1.0-0.7*wnd*min(air,1.0))*(1.0+0.3*lee*air), r0=length(p.xz);
      if(lnc>2.5 && lnc<3.5){                                                                              // (its folds: the same numbers as PPL_LINE, k 3)
        float da=7.0*(1.0+0.5*cos(2.0*fa+1.0)), fA=7.0*(fa+0.25*sin(2.0*fa+1.0))+0.6*sin(bp.y*0.22+0.4);
        float onset=21.0+1.6*sin(2.0*fa+0.7)+0.9*sin(5.0*fa+1.9), ff=pow(clamp((onset-bp.y)/(onset-11.5),0.0,1.0),1.5);   // they begin higher on one side than the other
        float am=0.15*ff*(0.72+0.28*sin(3.0*fa+2.1))*slack*fr;                                             // and are not all of a depth
        float fc=cos(fA)+0.22*cos(3.0*fa+0.9), dfc=-sin(fA)*da-0.66*sin(3.0*fa+0.9);
        p.xz+=er*r0*am*fc; p.y-=0.3*ff*ff*(0.72+0.28*sin(3.0*fa+2.1))*fr*(0.4+0.6*slack)*fc; n.xz-=vec2(cos(fa),-sin(fa))*am*dfc; }   // (a hem keeps its uneven edge when the cloth above it is drawn flat)
      bend=slack;
      // (to windward the cloth cannot stand out: in a breeze it falls plumb from the hips, and in a wind it is laid on the
      //  thighs and the light finds the two of them under it. By this one's own size: until 29 December 2026 it was laid on as if everybody were
      //  slim, and in any breeze a heavy woman's thigh came out through her frock: the steward's picture of a 1927 street)
      { float strong=smoothstep(0.45,1.0,air)*smoothstep(0.1,0.6,hang), tgt=mix(1.0/length(vec2(er.x/4.5,er.y/(er.y<0.0 ? 4.6 : 3.4))), 2.3+2.3*abs(er.x), strong)*r0/max(length(bp.xz),0.5), cl=wnd*smoothstep(0.0,0.45,air)*(1.0-lap);
        p.xz*=mix(1.0, min(1.0,tgt/max(r0,0.01)), cl); n.x+=0.75*cl*strong*abs(er.y)*clamp((abs(p.x)-2.0)/1.9,-1.0,1.0)*sign(p.x); }
      p.z+=push*(1.0-bL); p.x+=walk*0.45*hang*sin(wph-1.0*hang);
      // (knocked, the legs go anywhere: the cloth lies round the two of them wherever they are, as a rope pulled round two posts would)
      if(bL>0.0){ float s=max(0.0,acwHY-bp.y); vec2 A=acwPost(-1.95,legL,knL,uBod[acwBd+5].xz,bE.x,s), B=acwPost(1.95,legR,knR,uBod[acwBd+6].xz,bE.y,s); float R=mix(2.7,2.5,clamp(s/8.0,0.0,1.0))*bw, nd=max(dot(A,er),dot(B,er))+R-dot(p.xz,er); p.xz+=er*max(nd,0.0)*bL*smoothstep(0.5,3.0,s)*fr; bend=mix(bend,min(bend,0.45),bL*clamp(nd,0.0,1.0)); }
      // (the wind: laid on the legs to windward, filled out to leeward, all of it carried a little downwind, and the
      //  free edge on the lee side flutters and lifts)
      { float h2w=hang*hang, rip=sin(fa*9.0-uT*(9.0+4.0*h1)+ph*31.0+bp.y*0.8);
        p.xz*=1.0+hang*air*0.2*lee; p.xz+=wdir*air*1.5*h2w*(1.0-wnd)+er*0.3*air*(0.2+0.8*lee)*h2w*rip; p.y+=0.4*air*lee*h2w*(0.5+0.5*rip); }
      if(lap>0.0 && bp.y<20.4){ vec4 G=vec4(legL,legR,knL,knR); float s=1.07*(20.4-bp.y), fl=-bodyY, q0=fr; vec3 a=pplLap(fa,s,G,fl,sit,h1), b=pplLap(fa+0.16,s,G,fl,sit,h1), c=pplLap(fa,s+0.9,G,fl,sit,h1);   // (sitting; the slope is taken over a hand's breadth, so the shade on it is one shape)
        a=mix(vec3(0.0,fl-mix(7.0,0.12,sit),1.0),a,q0); a.x*=bw; p=mix(p,a,lap); hemL=lap*q0*smoothstep(12.6,11.4,bp.y); n=normalize(mix(n,normalize(cross(c-a,b-a))*sign(n.y+0.5+q0),lap*q0)); bend=mix(bend,2.0,lap); } }
    // the trunk: how much of it a part follows (the pelvis hardly, the shoulders, arms and head wholly)
    { bool head=part>4.5 && part<5.5; float act=1.0-lie;
      float up=head ? mix(1.0,smoothstep(19.5,30.5,p.y),lk) : mix(smoothstep(19.5,30.5,bp.y),1.0,wA);
      if(part<0.5) p.z*=1.0+swell*smoothstep(22.5,28.5,bp.y)*(1.0-smoothstep(31.0,33.6,bp.y))*(1.0-wA);
      p.y+=act*(rise*(part>9.5 ? 0.0 : up)+shrug*(head ? mix(0.25*(1.0-prp),0.7*mix(1.0,clamp((abs(bp.x)-1.9)/3.2,0.0,1.0)*smoothstep(35.0,32.0,bp.y),prp),lk) : part<0.5 || pArm ? mix(smoothstep(27.5,32.0,bp.y)*mix(smoothstep(0.6,4.6,abs(bp.x)),clamp((abs(bp.x)-1.6)/3.0,0.0,1.0),prp),1.0,wA) : 0.0));
      // Who leans on straight arms hangs between them: the shoulders lock, up by the chin and back, and the ribs, the neck and the head sag
      // between them like a cloth between two posts; the breastbone comes forward, and the breast muscles are drawn long and flat from it up
      // to the arms (the steward, 2026-12-24: "the shoulders can lock and the ribcage sags and stretch pectorials").
      if(prp>0.0 && (part<0.5 || pArm || head || part>9.5)){ float w=mix(smoothstep(27.5,32.0,bp.y)*clamp((abs(bp.x)-1.6)/3.0,0.0,1.0),1.0,wA), cy=(bp.y-28.4)/2.6;
        p.y-=prp*0.45*(1.0-w)*smoothstep(19.5,27.0,bp.y); p.z-=prp*0.7*w; p.z+=prp*0.4*(1.0-w)*exp(-cy*cy)*smoothstep(4.2,0.6,abs(bp.x))*smoothstep(0.0,1.5,bp.z)*(head ? 0.0 : 1.0);
        if(head) p.z+=prp*lk*0.55*smoothstep(33.0,30.0,bp.y)*smoothstep(0.0,1.5,bp.z);                       // (hair on the breast comes forward with it)
        else if(part<0.5){ float wy=(bp.y-24.4)/2.5; p.z-=prp*(0.2+0.4*fem)*(1.0-0.8*fatP)*exp(-wy*wy)*(1.0-w)*smoothstep(-0.8,1.2,bp.z); } }   // (and the belly, drawn long between the ribs and the hips, goes flat)
      // (and the muscle from the neck to the shoulder fills when the shoulder comes up: the line climbs from the one to the other, as he drew it in blue)
      if(part<0.5 || pArm){ float ax=abs(bp.x); p.y+=act*max(shrug,0.0)*mix(0.45,0.56,prp)*smoothstep(mix(4.6,4.0,prp),mix(2.1,1.3,prp),ax)*max(smoothstep(0.6,1.7,ax),prp*smoothstep(1.4,0.2,bp.z))*smoothstep(31.0,32.6,bp.y)*smoothstep(35.8,34.0,bp.y); }
      float tw=act*(head ? mix(0.35*twist,mix(hipTw,twist,up),lk) : (part<0.5 || part>9.5 || pArm) ? mix(hipTw,twist,up) : mix(hipTw*smoothstep(16.0,20.0,bp.y),twist,up));   // (the top of a thigh turns with the pelvis it is in)
      p.xz=acwR(p.xz,tw); n.xz=acwR(n.xz,tw);
      float rl=roll*up*act; p.y-=24.0; p.xy=acwR(p.xy,rl); n.xy=acwR(n.xy,rl); p.y+=24.0;
      p.z+=pz; p.y+=py; { float s=mix(p.y,31.5,wA)-acwHY-0.5, lw=pLg || part>9.5 ? smoothstep(-1.8,0.4,bp.y-acwHY-0.5) : 1.0; vec3 q=acwSpine(s,lean*act*lw,acwCu*act*(pLg ? mix(smoothstep(-5.0,-2.4,bp.y-acwHY-0.5),lw,smoothstep(-1.5,1.2,bp.z)) : lw));   // (a thigh lying along a seat is no higher than the hip it hangs from, however far the back bends)
        vec2 o=acwR(vec2(p.y-s-acwHY-0.5,p.z+0.8),q.z); p.yz=vec2(acwHY+0.5+q.x,q.y-0.8)+o; n.yz=acwR(n.yz,q.z); }
      if(acwCu>0.0 && (pLg || part<0.5)){ float sq=(bp.y-19.7)/(bp.y>19.7 ? 1.7 : 2.4), bq=mix(acwCu,0.12,acwLie)*exp(-sq*sq)*(1.0-wA); float sh=part<0.5 && aPS.y>=1.0 && abs(lnc-23.0)>0.5 ? 0.5*mix(acwCu,0.12,acwLie)*(1.0-smoothstep(21.0,24.5,bp.y))*(1.0-wA) : 0.0; float sr=max(length(bp.xz),0.5), rz=clamp(-bp.z/sr,0.0,1.0), rx=abs(bp.x)/sr, ro=smoothstep(0.8,2.4,sr); p.z-=(2.7*bq*pow(rz,1.4)+sh*rz)*ro; p.x+=(1.5*bq*rx*rx+sh*rx)*sgx*ro; }   // (and the seat spreads under the weight on it, outward all round, so it stays round: pushed back and sideways each by itself it came out square, like a box; sh: a shirt that hangs over the trousers keeps clear of them)
      if(part<0.5) bend=clamp(abs(lean)*4.0+abs(twist)*2.5+abs(roll)*3.0,0.0,1.5);
      p.x+=sway*act*clamp(p.y/19.0,0.0,1.0); }
    // (the feet, on a turn. Each is where the walk itself was, or will be, when it is under the hips, and faces as they did there; so
    //  on the ground it stays put while the body comes round over it. Until 24 December 2026 the planted foot was swung round with the body)
    if((pLg || pTh) && part>0.5 && !own){ float w=clamp((acwHY-p.y)/(acwHY-1.7),0.0,1.0); if(abs(ftw)>0.01){ p.xz=mix(p.xz,acwR(p.xz,-ftw),w); n.xz=acwR(n.xz,-ftw*w); }
      if(walk>0.5 && L>0.5 && acwGo<0.5 && abs(ahead)>0.05){ float hf; vec2 q=acwBeat(d+ahead*aSk.w,L,hf); float dh=mod(hf-acwH0+3.14159,6.28318)-3.14159; if(abs(dh)>0.004){ vec2 a=acwR(q-acwP0,acwH0)/aSk.w, v=p.xz-vec2(0.0,ahead); p.xz=mix(p.xz,a+acwR(v,-dh),w); n.xz=acwR(n.xz,-dh*w); } }
      if(acwGo>1.5) p.xz+=w*ahead*(acwR(vec2(sin(acwWy),cos(acwWy)*acwJz),hd)-vec2(0.0,1.0)); }   // (a few steps aside, still turning: the feet step along the way they go (acwWy), wherever the body faces by then)
    if(acwBd>=0){ float w=clamp((acwHY-p.y)/(acwHY-1.7),0.0,1.0)*bL;                                        // (a foot where the body set it down, turned as it was set)
      if((pLg || pTh) && part>0.5){ float y=-(pLf ? bE.x : bE.y); vec2 v=p.xz-vec2(0.0,bFt.z); p.xz=mix(p.xz,bFt.xz+acwR(v,y),w); n.xz=acwR(n.xz,y*w); } }
    // (standing, the hips are carried ahead of the ankles, the whole leg leaning a little with them: the study's stance, anatomy/)
    p.z+=(0.7+0.3*(h3-0.5))*stnd*(1.0-lie)*step(pose,3.5)*(1.0-sit)*(1.0-st*step(0.5,kd))*clamp((p.y-1.7)/(acwHY-1.7),0.0,1.0);
    p.y+=bodyY; vGd=vec3(lie>0.5 ? 1.0 : clamp(p.y/14.0,0.0,1.0), bend, own ? 0.0 : acwSee);
    if(lie>0.5){ if(prone>0.5){ p.xz=-p.xz; n.xz=-n.xz; tg.xz=-tg.xz; } p.yz=vec2(p.z, -p.y); n.yz=vec2(n.z,-n.y); tg.yz=vec2(tg.z,-tg.y); p.y+=prone>0.5 ? 3.3 : 3.1; }
    // (and what rests on something gives where it bears on it: nobody goes through a seat, a towel or the sand)
    if(sit>0.5 && p.z<4.4-8.2*up && (part<2.5 || part>9.5 && length(vLn.xz)>0.1)) p.y=max(p.y,0.05);
    if(pose>5.5){ if(part<9.5 || length(vLn.xz)>0.1) p.y=max(p.y,0.05); gyL=(rgx*p.x+rgz*p.z)*aSk.w; p.y+=rgx*p.x+rgz*p.z; }
    if(up>0.0 && sit>0.5) p.z+=8.2*up;
    p*=aSk.w;
    p.xz=acwR(p.xz,-hd); n.xz=acwR(n.xz,-hd); vTg=tg;
    bp=p+wp0; hn=n; if(pose>3.5 && pose<4.5) bp.y+=acwSurf(wp0.x, max(0.0,wp0.z-acwShoreZ(wp0.x))).x;   // (a swimmer goes up and down with the swell: g_surf.js)
    // the colour: by its slot; the face's marks give way to plain skin with distance, as a painter leaves them out
    float sl=floor(aPS.y+0.01), fd=smoothstep(190.0,380.0,cd); vec3 sk=aSk.rgb, c=sk;
    if(sl<0.5) c=sk; else if(sl<1.5) c=aC1; else if(sl<2.5) c=aC2; else if(sl<3.5) c=aC3; else if(sl<4.5) c=vec3(0.03,0.025,0.03);
    else if(sl<5.5) c=aC2*0.6+vec3(0.15,0.02,0.02); else if(sl<6.5) c=aC1; else if(sl<7.5) c=${bwG3(0xf4eee2)}; else if(sl<8.5) c=aHr.rgb;
    else if(sl<9.5) c=mix(vec3(0.035,0.025,0.04),sk,fd); else if(sl<10.5) c=mix(sk*vec3(0.66,0.44,0.42),sk,fd); else if(sl<11.5) c=mix(vec3(0.4,0.035,0.05),sk,fd*0.7);
    else if(sl<12.5) c=aC3*0.42+vec3(0.012); else if(sl<13.5) c=${bwG3(0x2c3a6b)}; else if(sl<14.5)c=vec3(0.72,0.86,1.0); else if(sl<63.5) c=aC1*.48+vec3(.008);
    else { float q=sl-64.0; c=pow(vec3(floor(q/1024.0),mod(floor(q/32.0),32.0),mod(q,32.0))/31.0,vec3(2.2)); }   // (a colour named on the spot: castHex, e4_cast.js)
    vPC=vec4(c, (sl>5.5 && sl<6.5 && distance(aC1,aC2)>0.03) ? 1.0 : opt==20.0 && sl<0.5 && (part==8.0||part==9.0) && style==0.0 ? -1.0 : sl>13.5 && sl<14.5 ? 2.0 : 0.0);   // (-1: a glove, up to the elbow; 14: a telephone's screen, lit; 6: a suit's bands, none on a suit of one colour)
    ${ink ? PPL_CONTOUR(ink===2,ink===3) : `
    // (for what is painted on them, e2_paint.js: the skin and the trimming; on the body their style, detail and a chance of their
    //  own, and a pack; on the face where the eyes look, how open the lids are, the mouth, and who, how old and how they feel)
    vSkn=sk; vTrm=part>4.5 && part<5.5 ? aHr.rgb : aC3;
    if(part>4.5 && part<5.5){ float tk=floor(uT*0.8+ph*13.0), bt=fract(uT*(0.17+0.1*h2)+ph*19.0), lid=0.88+0.2*h3-0.14*old, md=0.85*(h2-0.4)-0.35*uWet;
      if(acwOn>0.001 && (acwId<14.5 || acwId>15.5 && acwId<16.5)){ float cr=acwId<1.5 || (acwId>8.5 && acwId<9.5) || (acwId>11.5 && acwId<12.5) ? 1.0 : 0.0, gl=(acwId>2.5 && acwId<4.5) || acwId>5.5 && acwId<6.5 || (acwId>7.5 && acwId<8.5) || (acwId>9.5 && acwId<10.5) || (acwId>12.5 && acwId<13.5) ? 1.0 : 0.0, wd=(acwId>1.5 && acwId<2.5) || (acwId>10.5 && acwId<11.5) || acwId>15.5 ? 1.0 : 0.0;
        md=mix(md,cr>0.5 ? -1.0 : gl>0.5 ? 0.95 : wd>0.5 ? -0.25 : md,acwOn); lid*=mix(1.0,cr>0.5 ? 0.82 : wd>0.5 ? 1.42 : acwId>9.5 && acwId<10.5 ? 0.6 : 1.0,acwOn); }
      lid*=smoothstep(0.002,0.018,abs(bt-0.02)); if(lie>0.5 && look<0.5 && h1<0.6) lid=0.0;                 // (they blink, each at their own rate; some lying in the sun have their eyes shut)
      vFc=vec4(mix(1.5*(fract(sin(tk*12.9898+ph*78.2)*43758.5453)-0.5)*(1.0-0.7*phn),clamp((rel-headY)*1.3,-1.0,1.0),look), mix(0.9*(fract(sin(tk*7.31+ph*31.7)*24634.6345)-0.55)-0.9*phn,0.2,look), lid, own ? fract(aAim.y) : aHr.w==uSpeaker.x ? clamp(uSpeaker.z*3.7,0.0,1.0) : vit.x>0.5 ? 0.42*smoothstep(1.7,3.4,abs(vit.y))+0.12*vit.z : 0.0);
      // (struck by a bird out of a dive, g_slam.js: 1 the shock, eyes and mouth as wide as they go; 2 dazed, the eyes winding round, each its own way, and the mouth gone slack; 3 the ground: eyes shut tight)
      if(uSlam.y>0.5 && abs(ph-uSlam.x)<0.0000005) bFc=uSlam.y;                                               // (and one who kept their seat, or their feet: whose number, and which look)
      if(bFc>0.5){ float q=uT*5.2+ph*9.0; if(bFc<1.5){ vFc.z=8.0+2.3; vFc.w=max(vFc.w,1.45); vFc.xy=vec2(0.0); md=-0.3; } else if(bFc<2.5) { vFc.z=4.0+1.4+0.25*sin(q*0.6); vFc.w=max(vFc.w,0.5+0.12*sin(uT*1.7)); md=0.35; } else { vFc.z=0.03; vFc.w=max(vFc.w,0.7); md=-1.0; } }
      vFd=vec4(fract(ph*3.17+h1*0.37), aSk.w<0.75 ? 2.0 : fem>0.5 ? 1.0 : detail==1.0 || detail==3.0 ? 3.0 : 0.0, aSk.w<0.75 ? 0.0 : old, md); }
    else { vFc=vec4(style,detail,fract(h1*5.3+h2*3.7),step(0.7,h1)); 
      vFd=vec4(pLg ? 2.0 : part<0.5 ? wA0 : 1.0, aSk.w<0.75 ? 2.0 : fem>0.5 ? 1.0 : 0.0, flJ, flS); if(pSk) vFd.x=3.0; }`}   // (on the body: how far it goes with the arm, or a leg; who; how far the elbow or the knee is bent, and how much of the muscles shows: pplFlesh)
  }`);
  // the shadow on the ground under each one (none under a swimmer, or one up on a seat)
  const PPL_SDECL=`attribute vec4 aPose; attribute vec4 aMove; attribute vec4 aSk; attribute vec2 aOff; attribute vec4 aAct; attribute vec3 aAim; varying float vR; varying float vF;
  `+PPL_WHERE;
  const PPL_TOUCH=typeof isTouch!=='undefined' && isTouch;   // (a phone or tablet: the kit's own flag; checks run without it)
  const PPL_SVTX=`{
    float hd; vec2 pos=pplWhere(hd); float pose=aMove.w, ph=aMove.z;
    vec3 wp0=vec3(pos.x, aPose.w+acwDy, pos.y);
    float lie=step(5.5,pose)*step(pose,6.5), gsit=step(6.5,pose), hide=step(1.5,pose)*step(pose,2.5)+step(3.5,pose)*step(pose,4.5);
    float jump=step(4.5,pose)*step(pose,5.5)*abs(sin(uT*5.0+ph*31.0));
    vec3 p=bp; vR=length(bp.xz);
    p.x*=5.4*(1.0-0.35*jump); p.z*=(4.6+gsit*3.0+lie*15.0)*(1.0-0.35*jump); p.z+=gsit*4.0-lie*18.0;
    p*=aSk.w*(1.0-hide)*(1.0-0.3*acwShK.w*step(distance(wp0,cameraPosition),${PPL_TOUCH?'-1.0':'215.0'}));   // (in a strong sun the near cast their whole shadow: this stays as the dark under the feet)
    p.xz=acwR(p.xz,-hd); p.xz-=normalize(BW_LV.xz+vec2(1e-4))*2.4*aSk.w*(1.0-hide);
    // past the few near the lens (who cast their whole figure: g_sun.js; on a phone or tablet none do), the patch is drawn out along the sun into the
    // figure's shadow: as long as they are tall over the sun's height, from the feet away from the sun
    { float far=${PPL_TOUCH?'1.0':'smoothstep(190.0,240.0,distance(wp0,cameraPosition))'}*(1.0-hide), nk=(1.0-step(0.02,acwShK.w))*acwLampK.x; vec2 k=acwSL.xz/max(acwSL.y,0.18);
      // (by night the same, away from the nearest lamp, as long as that lamp makes it: g_lamps.js)
      if(nk>0.01){ vec4 L=acwLamp(wp0.xz, 17000.0, vec2(1.0,0.0), 0.0, 1.0); vec2 a=L.xz-wp0.xz; k=a/max(L.y-wp0.y-(28.0-10.0*gsit)*aSk.w,14.0); far*=nk*min(1.0,1.9*L.w)*smoothstep(4.0,14.0,length(a))*(1.0-lie); } else far*=acwShK.w; float kl=length(k);
      vec2 u=-k/max(kl,1e-4); float len=(28.0-10.0*gsit)*aSk.w*kl*far*(1.0-lie), r=5.0*aSk.w+0.01, a=dot(p.xz,u);
      p.xz+=u*(a*0.5*len/r+(nk>0.01 ? 0.36 : 0.5)*len); vF=far; }
    p.y=0.3; bp=p+wp0; hn=vec3(0.0,1.0,0.0);
  }`;
  // (hair is one mass: near to, the pen draws strands within it and one line round it, not the edge of every lock. So the inner
  //  line's geometry is the hull's, without the triangles of the hair; everything else is shared with it, how many are drawn too)
  const _noHair=new Map();
  function pplNoHair(g){ const o=new T.InstancedBufferGeometry(), S=g.getAttribute('aPS'); for(const a in g.attributes) o.setAttribute(a, g.attributes[a]);
    if(!_noHair.has(S)){ const I=g.index.array, out=[], hair=i=>{ const l=Math.floor((S.getY(i)%1)*32+.5); return S.getX(i)===5 && (l===1 || l===2 || l>27); };
      for(let i=0;i<I.length;i+=3) if(!hair(I[i])) out.push(I[i],I[i+1],I[i+2]); _noHair.set(S, new T.BufferAttribute(I.constructor.from(out),1)); }
    o.index=_noHair.get(S); o.boundingSphere=g.boundingSphere; Object.defineProperty(o,'instanceCount',{get:()=>g.instanceCount}); return o; }

  function pplMats(){
    if(PPL.mf) return;
    // (three.js gives a plain material no camera position, so the people carry their own: the lens's place, set each frame)
    PPL.u={ uFlesh:{value:pplFleshTex()}, uWind:{value:new T.Vector3(0.447,-0.894,OFFS() ? 1.0 : 0.62)}, uWet:{value:0}, uDusk:BW_U.uNight, uSf:SURFU.uSf, uLip:{value:0}, uEt:{value:0}, uSpeaker:{value:new T.Vector3()}, uTalk:{value:0}, uTr:{value:[new T.Vector3(),new T.Vector3(),new T.Vector3()]}, uBird:{value:new T.Vector4(0,0,0,0)}, uBod:{value:KNOCK.P}, uSlam:{value:SL.look}, uVit:{value:VITAL.P}, cameraPosition:{value:new T.Vector3()} };
    PPL.mf=mat({key:'ppl', cel:false, uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), fdecl:'varying vec4 vPC; varying vec3 vGd; varying vec4 vLn;\n'+PPL_COVERAGE+PPL_LINE+PPL_FLESH+PPL_TURN+PPL_PAINT,
      frag:PPL_THIN+`{ bool glv=vPC.a<-0.5; vec3 pc=glv ? ${bwG3(0xfff4d9)} : vPC.a<0.0 ? vSkn : vPC.rgb, c=pc; float scr=step(1.5,vPC.a); c=mix(c, ${bwG3(BW.CREAM)}, max(0.,vPC.a)*(1.0-scr)*step(0.5,fract(vSW.y/2.6)));
        float cdist=distance(vSW,cameraPosition);
        if(vLn.w>2.01 && vLn.w<2.5 && pplTips(vLn)) discard;                                             // (hair cut short ends in tips)
        float ik=pplInk(pplSewn(vLn),cdist,vGd.y), ik2=0.0;
        if(vLn.w>0.5 && vLn.w<2.5){ float tn; ik=pplHair(vLn,cdist,tn); c*=tn; }
        else if(vLn.w>27.5){ float tn; ik=pplLock(vLn,cdist,tn); c*=tn; }                                 // (the hair, in locks)
        else if(cdist<900.0){ acwDrawn=vFd.w>0.01 ? 1.0-smoothstep(170.0,300.0,cdist) : 0.0; if(vLn.w>5.5 && vLn.w<6.5) pplTel(vLn,c,scr); else pplDress(vLn,c,ik2); pplFace(vLn,cdist,c,ik2); }
        if(vPC.a<0.0) ik2=max(ik2,0.7*(1.0-smoothstep(0.7,1.6,abs(vPC.a+0.5)/max(fwidth(vPC.a),1e-4))));     // (a glove ends in an edge)
        float skn=vLn.w>20.5 && vLn.w<21.5 ? 1.0 : 1.0-smoothstep(0.16,0.30,distance(normalize(c+0.002),normalize(vSkn+0.002))), flB=cdist<300.0 && (vLn.w<0.5 && distance(pc,vSkn)<0.02 || vLn.w>19.5 && vLn.w<23.5) ? 1.0 : 0.0, skB=flB*step(0.5,skn), flH=flB>0.5 ? pplFlesh(vLn,vFd,vMw) : 0.0, seam=flB>0.5 && vFd.w>0.01 && vFd.x<1.5 ? acwSeam : -0.4;   // (skn: is it skin that is painted here, a bare midriff under a bathing suit's top too; flB: or a suit painted on it, which takes the same light, so that no edge shows in the slope between them)
        vec3 Nn=flB>0.5 ? pplTurn(normalize(vSN),1.3*flH*(1.0-smoothstep(170.0,300.0,cdist))*(vFd.x<1.5 ? 1.0-acwPit(vLn.xyz,step(0.5,vFd.y)*step(vFd.y,1.5),1.0-clamp(1.4*(vMw.z+vMw.w),0.0,1.0)) : 1.0)) : pplBump(normalize(vSN),vSW,pplWrinkle(pplSewn(vLn),vGd.y)*(1.0-smoothstep(110.0,210.0,cdist)),1.0);   // (the flesh, or the wrinkles, near to)
        // (THE FORM IS LIT AS A PAINTER LIGHTS IT: from above and from the side the sun is on, as seen from here, so that a muscle has a light side and a
        //  shaded one even when the sun is behind the one who looks. The sun itself falls on the broad form, and so breaks into no patches. His twelve sitters.
        //  The broad light is gentle, l0, and the muscles' own relief, rl, is laid on top of it at full strength and with a ceiling: so they show in the shade as in the sun,
        //  and no one of them goes black. 24 December 2026)
        if(flB>0.5){ vec3 N0=normalize(vSN), V=normalize(cameraPosition-vSW), Lf=normalize(cross(V,vec3(0.0,1.0,0.0))), Tn=BW_L-V*dot(BW_L,V); Tn=Tn/max(length(Tn),0.45)+0.55*Lf*(dot(Tn,Lf)<0.0 ? -1.0 : 1.0);
          vec3 Sd=normalize(vec3(0.0,0.75,0.0)+0.85*Tn+0.42*V); float k=(1.0-smoothstep(170.0,300.0,cdist))*(vFd.x<1.5 ? 1.0-smoothstep(32.6,34.2,vLn.y) : 1.0), l0=dot(N0,Sd), rl=dot(Nn,Sd)-l0;
          // (FLAT COLOUR, ONE SHADE, A FEW LINES. The shade falls by the broad form, which has no small bumps in it, so it lies in one piece; the muscles' own
          //  relief only leans on it, softly)
          float tone=smoothstep(-0.16,0.16,l0-0.02), t=clamp(tone+1.3*rl/(1.0+3.0*abs(rl)),0.0,1.15);
          c*=mix(vec3(1.0),mix(vec3(0.74,0.585,0.50),vec3(1.05,1.03,1.0),t),k);
          // (and the line: where the sheet over the muscles is tied down. Heavier on the side away from the light, lighter in it, and it runs out at both ends. A child has none but the spine, faintly)
          float s1=seam-mix(0.0,0.007,tone)-(vFd.y>1.5 ? 0.036 : 0.0), e2=max(0.012,0.8*fwidth(s1)); ik2=max(ik2,k*mix(0.8,0.5,tone)*smoothstep(-e2,e2,s1));
          Nn=normalize(mix(Nn,N0,k)); }
        float inkL=mix(1.0,mix(0.5,1.0,smoothstep(0.6,-0.1,dot(Nn,BW_L))),1.0-smoothstep(130.0,330.0,cdist)); ik*=inkL; ik2*=vLn.w>20.5 && vLn.w<21.5 ? 1.0 : inkL;   // (a line within the form is lighter where the sun falls on it; the features of a face are not lines of that kind)
        vec3 INKW=mix(BW_INK,${bwG3(0x4a2a22)},(1.0-smoothstep(130.0,330.0,cdist))*(1.0-uNight));     // (near to, a warm brown ink)
        if(ik>0.0){ float lum=dot(c,vec3(0.3,0.5,0.2)); c=mix(c, lum<0.05 ? c*2.3+(vLn.w>27.5 ? vec3(0.026,0.016,0.011) : vec3(0.035,0.03,0.04)) : mix(c*0.34,INKW,0.55), ik); }
        if(ik2>0.0) c=mix(c, mix(c*0.12,INKW,0.75), min(ik2,1.0)*(1.0-0.6*smoothstep(260.0,900.0,cdist)));
        c*=mix(0.84,1.0,smoothstep(0.0,1.0,vGd.x)); c*=mix(vec3(1.0), mix(vec3(0.74,0.64,0.6), vec3(1.6), scr), uNight);
        { vec3 V=normalize(cameraPosition-vSW); float nr=1.0-smoothstep(110.0,260.0,cdist), low=nr*smoothstep(0.55,0.25,BW_L.y)*(1.0-uNight)*acwShK.x, sun=low>0.01 ? low*(1.0-acwShadeRaw(vSW+vec3(0.0,3.0,0.0))) : 0.0; c=nr<0.001 ? pplTone(c,Nn,V) : mix(pplTone(c,Nn,V),pplFlat(c,Nn,V,skn,abs(vLn.w-3.0)<0.5 ? (vGd.y>1.5 ? 0.16 : 0.03) : 0.0,(vLn.w>0.5 && vLn.w<2.5) || vLn.w>27.5 ? 1.0 : 0.0,vec2(0.45*low+0.55*sun,sun)),nr); } diffuseColor.rgb=c; }`});   // (darker toward the feet; at night under the lamps, warm and lower)
    PPL.mi=inkMat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(true), inkW:1, ink:1e-6, inkMax:1e-6, inkMin:1e-6});   // (the people draw their own contour: PPL_CONTOUR)
    PPL.mn=inkMat({key:'ppl', inkCol:0x3a2226, uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(true), inkW:1, ink:1e-6, inkMax:1e-6, inkMin:1e-6});   // (near to, the lines within the figure: a warm dark brown, softer than the line round it)
    PPL.mo=inkMat({key:'pplo', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(2), inkW:1, ink:1e-6, inkMax:1e-6, inkMin:1e-6});
    PPL.ml=inkMat({key:'ppll', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(3), inkW:1, ink:1e-6, inkMax:1e-6, inkMin:1e-6});   // (near to, one line for both, in Cora's manner)
    // (and the ink takes the light too: near to, a warm brown on the sun's side, nearly black in the shade)
    for(const m of [PPL.mi,PPL.mn,PPL.mo,PPL.ml]){ const f=m.onBeforeCompile; m.onBeforeCompile=(sh,r)=>{ f(sh,r); const a='diffuseColor.rgb=mix(diffuseColor.rgb, mix('; sh.fragmentShader=sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vGd;\n'+PPL_COVERAGE).replace('#include <color_fragment>', '#include <color_fragment>\n'+PPL_THIN); if(sh.fragmentShader.split(a).length===2) sh.fragmentShader=sh.fragmentShader.replace(a, `diffuseColor.rgb=mix(diffuseColor.rgb,${bwG3(0x2c1a18)},0.85*(1.0-uNight)*(1.0-smoothstep(130.0,330.0,vInk.x)));\ndiffuseColor.rgb=mix(diffuseColor.rgb,${bwG3(0x7a4630)},(1.0-smoothstep(0.1,0.75,vInk.y))*0.8*(1.0-uNight)*(1.0-smoothstep(130.0,330.0,vInk.x)));\n`+a); }; }
    PPL.ms=mat({key:'pplsh', uniforms:PPL.u, vdecl:PPL_SDECL, vtx:PPL_SVTX, cel:false, transparent:true, depthWrite:false, fdecl:'varying float vR; varying float vF;\n',
      frag:`diffuseColor=vec4(mix(${bwG3(0x2a2040)}, vec3(0.022,0.012,0.018), uNight*min(1.0,vF*3.0)), ((1.0-smoothstep(0.3,1.0,vR))*0.4+(1.0-smoothstep(0.1,0.62,vR))*0.24*(1.0-vF))*(1.0-0.3*uNight*(1.0-vF))*(1.0+0.75*uNight*vF)*(1.0-0.45*acwShK.w*(1.0-vF))*(1.0-vF*min(1.0,acwShK.w*50.0)*acwShadeRaw(vSW+vec3(0.0,2.0,0.0))));`});   // (a long shadow is not laid in a building's shade)
    PPL.ms.polygonOffset=true; PPL.ms.polygonOffsetFactor=-2; PPL.ms.polygonOffsetUnits=-2;
    // the shadow each one casts: the same figure, walking, flattened onto the ground along the sun (g_sun.js)
    PPL.mc=sunCastMat('ppl', {uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), castGround:'aPose.w', castAt:'acwPA'});
  }
  const SKIN=[0xf2cca6,0xe8b890,0xd8a27c,0xb87e5a,0x8a5a3e,0x6a432e];
  // (today: the town as the census has it now, about a third Black, a third Hispanic, one in six Asian and one in five white; a
  //  skin tone is not who anybody is, so this is only a painter's mix, a little of every tone in about those shares: HISTORY.md)
  const SKIN_NOW=[0xf2cca6,0xeec4a0,0xe8b890,0xf0c8a8, 0xe8c49a,0xdcb48a,0xe0ba90, 0xd8a27c,0xc89068,0xb87e5a,0xcc9a70,0xbe8660,0xd4a078,
    0x8a5a3e,0x6a432e,0x7a4e34,0x5a3826,0x9a6a48,0x744a32,0x60402c];
  const DRESS=[0xf0b8a8,0xb8dcc4,0xc8b8e0,0xf6eee0,0xa8c8e8,0xf2d88a,0xe89898,0xf3e3c0,0x9fd8bc];
  const SUIT=[0xf3e3c0,0xe8dcc8,0x2c3a6b,0x6a6a7a,0x8a6a4a,0xf6eee0,0x4a5a7a,0xc8b8a0];
  const TROU=[0xf6eee0,0xe8dcc8,0x6a6a7a,0x2c3a6b,0x8a7a6a,0xf3e3c0];
  // (a woman's hat in 1927: the season's colours as a mail-order catalogue of that spring names them: black, sand, a rose tan, an almond
  //  green, an old rose, a pearl grey, a Copenhagen blue, a castilian red and a wild honey. research CLO-006)
  const CLOCHE=[0x141016,0xcdb48a,0xb98a74,0x9aa878,0xc48a8a,0xa8a8a6,0x5a7a96,0xa8322a,0xc89a4a];
  // (a bather's suit: most of the suits in the surf pictures of 1928 are one dark wool knit, navy or black, and the two-colour
  //  women's suits of the catalogue are powder blue with buff, red with white or black with white; some men wear the
  //  "Life Guard" outfit, a white wool shirt over dark trunks. The first colour is the top, the second the trunks; where the two
  //  differ the top has the second colour's bands. research CLO-001, CLO-003, CLO-016, CLO-017)
  const SUITB=[[0x1c2448,0x1c2448],[0x141016,0x141016],[0x1c2448,0x1c2448],[0x141016,0x141016],[0x2c3a6b,0x2c3a6b],[0x2a2030,0x2a2030],
    [0x8fb0d0,0xd8c49a],[0xa3301f,0xf0ece0],[0x141016,0xf0ece0],[0xf0ece0,0x1c2448],[0xf0ece0,0x141016]];
  // (and a bather's head: white rubber caps on many, black, red or blue ones on some, and a good share bare-headed. CLO-002, CLO-016, CLO-017)
  const CAPW=[0xc48a8a,0x5a7a96,0xd8a83a,0x3f7f78,0xa8322a,0xf0ece0];
  const CAPB=[0xf0ece0,0xf0ece0,0xf0ece0,0x141016,0xa8322a,0x2a4a8a];
  // how one carries oneself, in one small number for the shader (PPL_VTX, "who is walking"): age in four steps, a woman, how
  // lively in four steps (the number their voice has), one who pushes a rolling chair
  function pplManner(r, a){ const g=a.age; return (g<36?0:g<50?1:g<63?2:3)+(FEM_KINDS.has(r.kind)?4:0)+8*Math.round(3*mh(r,34))+(r.where==='chair'&&r.pose===1?32:0)+(r.kind==='woman'||r.kind==='nsun'?64:0); }
  // one record per person; the kind picks the mesh
  function person(kind, x, z, hd, y, L, sp, pose, o){
    o=o||{}; if(NOW() && NOW_KIND[kind]) kind=NOW_KIND[kind]();   // (today's crowd: the same places, today's clothes)
    const r={kind, x, z, hd, y, L:L||0, sp:sp||0, ph:o.ph!=null?o.ph:rnd(), pose:pose||0, sc:o.sc||R1(0.94,1.06)*((kind==='kid'||kind==='nkid')?0.62:1), say:o.say||null, off:o.off||[0,0]};
    const C=(h)=>{ const q=bwLin(h); return [q.r,q.g,q.b]; };
    if(kind.charAt(0)==='n') personColsNow(r, kind, o, C);
    else if(kind==='woman'){ r.c1=C(o.c1||PICK(DRESS)); r.c2=C(0xe8c8a8); r.c3=C(o.c3||PICK(CLOCHE)); }
    else if(kind==='bather'){ const b=PICK(SUITB); rnd(); r.c1=C(b[0]); r.c2=C(b[1]); const u=rnd(); r.bare=u<0.32; r.c3=C(CAPB[Math.min(CAPB.length-1, Math.floor((u-0.32)/0.68*CAPB.length))] || CAPB[0]);   // (as many draws as before, so nobody moves)
      // (and getting on for half of them are women, by their own number, in a cap of rubber or a silk one: until 27 December 2026 everybody in the water in the old years was a man)
      if(Math.abs(Math.sin(r.ph*45.31+x*0.0091)*43758.5453)%1<0.47){ r.kind='bathw'; if(r.bare) r.c3=C(CAPW[Math.floor(u/0.32*CAPW.length)]); r.bare=false; } }
    else if(kind==='guard'){ r.c1=C(0xd6452f); r.c2=C(0xd6452f); r.c3=C(0xf6eee0); }
    else if(kind==='kid'){ r.c1=C(PICK([0xf6eee0,0xf6eee0,0xa8c8e8,0xf0b8a8])); r.c2=C(PICK([0x2c3a6b,0xf6eee0,0x6a6a7a])); r.c3=C(0xf6eee0); }
    else { r.c1=C(o.c1||PICK(SUIT)); r.c2=C(o.c2||PICK(TROU)); r.c3=C(o.c3||(rnd()<0.72?0xe8c878:PICK([0x6a6a7a,0x8a6a4a,0x3a3440]))); }
    r.sk=C(PICK(TODAY()?SKIN_NOW:SKIN)); r.hr=pplHairOf(r, C); if(kind==='woman') r.c2=r.c2.map((q,i)=>q*0.45+r.sk[i]*0.55);   // (sheer stockings: the leg shows through)
    if(r.bare) r.c3=r.hr;   // (bare-headed: the cap drawn in the hair's own colour)
    // (today about half of those standing, strolling or sitting have the telephone up in front of them, reading it; drawn by their own
    //  number, so nobody moves)
    if(TODAY() && PHONE_KINDS.has(r.kind) && (r.pose<=2 || r.pose===7) && Math.abs(Math.sin(r.ph*91.17+r.x*0.0031)*43758.5453)%1<0.48) r.phone=1;
    PPL.rec.push(r); return r;
  }
  // hair: worn under the hat, or for today's crowd often the colour already chosen; otherwise from the person's own number
  // (no new draw from the shuffle, so everyone stands where they stood)
  const HAIR=[0x1c1410,0x2e2018,0x4a3020,0x6e4626,0x9a6a3a,0xc8a060,0x8a3a1e,0x8e8a8a];
  function pplHairOf(r, C){
    if(!TODAY() && (r.kind==='nteeh'||r.kind==='ntank'||r.kind==='ntrunks'||r.kind==='nbikini'||r.kind==='nleg')) return r.c3;   // (in the winter that colour is the knitted hat's)
    const h=Math.abs(Math.sin(r.ph*12.9898+r.x*0.00731)*43758.5453)%1;
    if(r.kind==='nsen'||r.kind==='nsenw') return C([0xb8b4b0,0xd8d4cc,0x9a968e,0xeae6de,0x7a7068][Math.floor(h*5)]);   // (the bus crowd of 1987: grey, or white)
    const i=r.sk[0]<0.3 ? (h<0.75?0:1) : h<0.2?0 : h<0.42?1 : h<0.6?2 : h<0.72?3 : h<0.82?4 : h<0.89?5 : h<0.95?6 : (r.kind==='kid'||r.kind==='nkid')?5:7;
    return C(HAIR[i]); }
  // where everyone is right now (the shader's walk, in the page): for the speech bubbles and the sights
  // The hands of one who is speaking: up over a quarter of a second as the line begins, down over a third of a second after
  // its last word. For that last third the figure is still marked as the speaker, mouth shut, so the hands can come down.
  const TALK={id:0, lv:0};
  function pplTalk(u, dt){ const K=TALK;
    if(u.x>0.5){ if(u.x!==K.id){ K.id=u.x; K.lv=0; } K.lv=Math.min(1, K.lv+dt/0.25); }
    else if(K.lv>0){ K.lv=Math.max(0, K.lv-dt/0.35); if(K.lv>0) u.set(K.id,0,0); else K.id=0; }
    if(PPL.u && PPL.u.uTalk) PPL.u.uTalk.value=K.lv; }
  // where one walks beside the beat (their place in their company), handed to the picture when it changes
  // (and the side they are making way to for each little tram, tramSides, in what is left under a thirty-second of a unit)
  const offSide=(v,ts)=>Math.round(v*32)/32+(ts||0)/1024;
  function pplOffPut(r){ const o0=r.off[0]+(r.dv?r.dv[0]:0), o1=offSide(r.off[1]+(r.dv?r.dv[1]:0)+(r.sd||0),r.ts);
    if(r.gA){ const A=r.gA.getAttribute('aOff'), i=r.gi*4+3; A.array[i-3]=o0; A.array[i-2]=o1; A.array[i]=A.array[i]%131072+(Math.abs(r.sh||0)>0.02 ? 131072*(32+Math.round(clamp(r.sh/0.7,-1,1)*31)) : 0); A.needsUpdate=true; }   // (sh: turned a little to the side they are going over to: g_aside)
    if(r.sA){ const A=r.sA.getAttribute('aOff'); A.array[r.si*2]=o0; A.array[r.si*2+1]=o1; A.needsUpdate=true; } }
  // a walk out and back along a line of length L (d: how far one has walked): out on one side of it, back on the other, and
  // round in a small half circle at each end. Returns [x and z from where the line begins, heading]; the shader's pplWhere
  // has the same sums, and the rolling chairs ask here too.
  const _beat=[0,0,0];
  function pplBeat(d, L, hd){ const P=2*L, u=((d%P)+P)%P, R=Math.min(6,L/3.2), w=1.5708*R, e1=u-L, e0=u<L?u:u-P, sx=Math.sin(hd), cz=Math.cos(hd); let s, la, h=hd;
    if(Math.abs(e1)<w){ const q=e1/R; s=L-w+R*Math.cos(q); la=R*Math.sin(q); h+=q+1.5708; }
    else if(Math.abs(e0)<w){ const q=e0/R; s=w-R*Math.cos(q); la=-R*Math.sin(q); h+=q+4.71239; }
    else { s=u<L?u:P-u; la=u<L?-R:R; if(u>=L) h+=Math.PI; }
    _beat[0]=sx*s+cz*la; _beat[1]=cz*s-sx*la; _beat[2]=h; return _beat; }
  const tramOn=i=>{ const c=W.trams && W.trams[i]; return c && W.tramB && W.tramB.m.visible ? c : null; };
// (ts: the side somebody took for each of the three as it came, 0 none, 1 toward the shops, 2 toward the sea; tramSides, g_aside.js. Without one it goes by where they stand)
  const TS3=[1,3,9];
  function tramPart(x, z, ts){ if(!W.trams || z<=80 || z>=225) return z; for(let i=0;i<3;i++){ const c=tramOn(i); if(!c) continue; const k=1-sm(90,150,Math.abs(x-c.x)), d=z-c.z, a=Math.abs(d); if(k>0 && a<38){ const t=ts ? Math.floor(ts/TS3[i])%3 : 0, g=t ? t*2-3 : d<0?-1:1, e=g*d; z=c.z+g*(e+k*(e>0 ? 24*(1-e/38) : 24-e)); } } return z; }
  // how long a walk has waited for what its walker did meanwhile (the shader's acwHeld). st: how long they take to stop; tr: how long
  // the way home takes, if they went somewhere for it
  const actHold=(t,T,st)=>{ const S=st||0, B=Math.max(0.001,Math.min(S,0.35)), s0=S-B, m=Math.min(t,T), h=m<=s0 ? 0 : m<S ? (m-s0)*(m-s0)/(2*B) : m-S+B/2, u=clamp(t-T,0,0.5); return t<=0 ? 0 : h+u-u*u; };
  const actHeld=a=>a ? a.dl+actHold(W.t-a.t0, a.t1-a.t0+(a.tr||0), a.st) : 0;
  const actWait=a=>a.sp>5000 || a.id>15.5 ? 0 : a.id===11 ? 0.12 : 0.3;                                    // (they turn to where they are going first, and then go)
  const actHome=a=>a.t1+(a.tr||0)+0.55;                                                                     // (from when on they are walking again, or standing where they belong)
  const actBack=l=>Math.ceil(clamp(0.7+l/14,1.7,6.2)*10)/10;                                                    // (how long somebody takes to walk back over l)
  const actCode=a=>a.id>0 && a.id<16.5 ? a.id+(Math.round((a.tr||0)*10)*64+Math.round((a.st||0)*40))/4096*0.45 : a.id;   // (as it is handed to the picture)
  // Somebody is about to do something. How long their walk has waited so far, and how long they take to come to a stop: to the moment
  // the foot in the air passes the one on the ground (the same sums as PPL_GAIT: the length of a step, and where in it they are).
  // (the length of a pair of their steps, C, and the share of it a foot is down, b, by all that the picture goes by: the pace, the years, the
  //  legs, the weight, a limp. Until 2026-12-24 the legs and the weight were missing here, and people stopped with their feet apart)
  const fr32=(f,k)=>{ const x=Math.fround(f*Math.fround(k)); return x-Math.floor(x); };
  function gaitOf(q, v){ const s=q.sc, f=Math.fround(q.ph), A=q.gA && q.gA.getAttribute('aOff'), old=A ? Math.floor((A.array[q.gi*4+3]%131072)/1024)%4/3 : 0, run=sm(40,62,v), b=(0.62+0.03*old)*(1-run)+0.38*run; let C=s*32*Math.pow(Math.max(v,4)/(31*Math.sqrt(s)),0.6)*(1-0.16*old), hy=19, fat=0;
    if(s>=0.75){ const sz=A ? (A.array[q.gi*4+2]%128)*0.01 : 0, h2=fr32(f,171.31); fat=sz>0 ? clamp(-0.5+1.75*(sz-0.83)+50*Math.pow(Math.max(sz-0.83,0),4)+0.2*(fr32(h2,9.13)-0.5)+0.12*old,-0.5,1.2) : 0.9*h2*h2-0.3; hy=20.4+2.4*(fr32(f,1699.3)-0.5);
      C*=hy/20.4*(1-0.08*Math.max(fat,0))*(old>0.6 && fr32(h2,17.3)>=0.8 ? 0.88 : 1); }
    return {C, b, run, old, fat, hy, off:1.4+0.6*run}; }
  function actBegin(q){ const o=q.act, now=W.t, dl=actHeld(o); let st=0;
    if(q.L>0.5 && q.pose===1){ const e=o ? o.t1+(o.tr||0) : 0; if(o && o.id && now>=o.t0 && now<e+0.05) st=Math.max(0, o.t0+(o.st||0)-now);
      else { const v=paceOf(q), s=q.sc, f=Math.fround(q.ph), {C,b,off}=gaitOf(q,v), p=0.5*b-off*s/C;
        const c0=((now-dl)*v+f*q.L*2)/C+fr32(f,171.31), m=0.175*v+0.6, k=Math.ceil((c0+m/C-p)*2)/2+p; st=(k-c0)*C/Math.max(v,1)+0.175; } }
    return {dl, st:Math.round(clamp(st,0,1.55)*40)/40}; }
  function pplPos(r, out){ let x=r.x, z=r.z, hd=r.hd; const a=r.act; if(a && a.body){ out.x=a.px; out.z=a.pz; out.hd=a.phd; out.y=r.y+a.py; return out; }   // (knocked: g_knock.js)
    const tw=a ? W.t-actHeld(a) : W.t;
    if(r.L>0.5){ const q=pplBeat(tw*r.sp+r.ph*r.L*2, r.L, r.hd); x=r.x+q[0]; z=r.z+q[1]; hd=q[2]; }
    { const o0=r.off[0]+(r.dv?r.dv[0]:0), o1=r.off[1]+(r.dv?r.dv[1]:0)+(r.sd||0); if(o0||o1){ const sx=Math.sin(hd), cz=Math.cos(hd); x+=sx*o0+cz*o1; z+=cz*o0-sx*o1; } }   // (dv: how far company has drawn off or come closer just now: g_scene; sd: how far they have stepped aside for somebody: g_aside)
    if(r.pose===4){ x+=Math.sin(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; z+=Math.cos(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; }
    let dy=0;
    if(a && a.id>16.5){ const dx=a.ax-x, dz=a.az-z, dl=Math.hypot(dx,dz); if(a.sp>0 && dl>0.01){ const go=Math.min(dl, a.sp*Math.max(0,W.t-a.t0-walkWait(a))), z0=z, x0=x; x+=dx/dl*go; z+=dz/dl*go; const f=a.id%1; dy=f>0.985 ? Math.max(-12,sandY(x,z))-Math.max(-12,sandY(x0,z0)) : (f*256-64)*go/dl; }
      if(dl>0.05) hd+=wrapA(Math.atan2(dx,dz)-hd)*sm(0,0.5,W.t-a.t0); }
    else if(a && a.sp>0){ const dx=a.ax-x, dz=a.az-z, dl=Math.hypot(dx,dz); if(dl>0.5){ const go=Math.min(dl, a.sp*Math.max(0,W.t-a.t0-(a.st||0)-actWait(a))), back=1-sm(a.t1+0.3, a.t1+Math.max(a.tr||0,1)-0.3, W.t), x0=x, z0=z; x+=dx/dl*go*back; z+=dz/dl*go*back;
      if(a.id>14.5 && Math.abs(r.y-Math.max(-12,sandY(x0,z0)))<8) dy=Math.max(-12,sandY(x,z))-Math.max(-12,sandY(x0,z0)); } }
    z=tramPart(x,z,r.ts);
    out.x=x; out.z=z; out.hd=hd; out.y=dy+r.y+(r.pose===2?-17:r.pose===4?-27:r.pose===6?-34:r.pose===7?-16.8:0)*r.sc; if(r.pose===4) out.y+=surfY(x,z); return out; }
  // the crowd, placed
  // somebody who is carried (on a horse): where they are this moment, for the page and for the picture (reach: how far that goes, for the bounds)
  function pplRide(p, x, y, z, hd){ p.x=x; p.y=y; p.z=z; p.hd=hd; for(const [g,i] of [[p.gA,p.gi],[p.sA,p.si]]){ if(!g) continue; const A=g.getAttribute('aPose'); A.array[i*4]=x; A.array[i*4+1]=z; A.array[i*4+2]=hd; A.array[i*4+3]=y; A.needsUpdate=true; } }
  function buildPeople(){ const r=buildPeopleSteps(); while(!r.next().done); }
  // (it can stop between its pieces, and says how far it is: h_tail.js buildRun. Most of its time goes on the meshes, below)
  function* buildPeopleSteps(){
    const Q=W.quality, A=MAP, Y=A.DECK_Y, K=()=>{ const q=rnd(); return q<0.45?'man':q<0.9?'woman':'kid'; };
    const D=TODAY() ? 0.74 : Y87() ? 1.1 : 1;   // (fewer on the boards today than at the 1987 peak: HISTORY.md; and in the winter most of those stay in too: peopleWinter)
    // (a beat that stays on its own ground: along the heading from where they start, never past lo or hi)
    const fitX=(x,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.sin(e)>0 ? hi-x : x-lo)), fitZ=(z,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.cos(e)>0 ? hi-z : z-lo));
    // the boardwalk: strollers both ways, idlers at the rail, sitters on the benches
    for(let i=0;i<1300*Q*D;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80), z=R1(30,268), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(240,1600),A.BW_X0+40,A.BW_X1-40);
      const r=person(K(), x, z, e, Y, L, R1(13,22), 1); r.where='bw'; }
    for(let i=0;i<260*Q*D;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80); if(onPier(x,A.BW_Z1+5)) continue; const r=person(K(), x, A.BW_Z1-R1(14,24), R1(-0.5,0.5), Y, 0, 0, rnd()<0.08?3:0); r.where='rail'; }
    for(const [bx,bz] of W.benches){ if(rnd()<0.3) continue; for(const dx of [-11,11]) if(rnd()<0.75){ const r=person(K(), bx+dx, W.benchBack?bz-2:bz+2, W.benchBack?Math.PI:0, Y+BENCH_H, 0, 0, 2); r.where='bench'; } }   // (the old years: their backs to the sea; b_world)
    // the rolling chairs: a chair for two under a flat canopy, pushed along the boards; its riders sit in it and go where it goes
    // (in the old years they keep to the lanes on the ocean side, next to the rail and the benches: research TRN-021)
    W.chairs=[]; for(let i=0;i<70*Q;i++){ const x=R1(A.BW_X0+200, A.BW_X1-200), z=NOW()?R1(70,230):R1(178,232), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(600,2400),A.BW_X0+60,A.BW_X1-60), sp=R1(16,22), ph=rnd();
      W.chairs.push({x, z, hd:e, L, sp, ph}); const pu=person('man', x, z, e, Y, L, sp, 1, {ph, c1:0x2c3a6b, c2:0x2c3a6b, c3:0x2c3a6b}); pu.where='chair'; chairMan(pu);
      for(const s of [-5,5]){ const r=person(rnd()<0.5?'woman':'man', x, z, e, Y+18.4, L, sp, 2, {ph, off:[24,s]}); r.where='chair'; } }
    // the beach: under the umbrellas, on the blankets, in the sun; children at play; walkers by the water; bathers in the surf
    for(const U of W.umbrellas){ const [ux,uy,uz]=U, n=RI(0,3); for(let k=0;k<n;k++){ const a=R1(0,6.28), d=R1(8,30), x=ux+Math.cos(a)*d, z=uz+Math.sin(a)*d, q=rnd();
      const kind=q<0.4?'bather':q<0.75?'woman':q<0.9?'man':'kid', pose=kind==='kid'?5:(rnd()<0.6?2:rnd()<0.5?6:0);
      const r=person(kind, x, z, R1(-0.6,0.6), sandY(x,z), 0, 0, pose===2?7:pose); r.where='beach'; r.um=U; } }
    for(let i=0;i<320*Q*D;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=R1(sz-60, sz+180), y=Math.max(-12, sandY(x,z));
      const r=person(rnd()<0.85?'bather':'kid', x, z, R1(-1,1)+(rnd()<0.5?0:Math.PI), y, 0, 0, z>sz+50?4:(rnd()<0.4?5:0)); r.where='surf'; }
    for(let i=0;i<180*Q*D;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=sz-R1(10,60), e=rnd()<0.5?Math.PI/2:-Math.PI/2;
      const r=person(rnd()<0.5?'bather':K(), x, z, e, sandY(x,z), R1(120,320), R1(10,16), 1); r.where='shore'; }
    for(const [gx,gy,gz] of W.guards){ const r=person('guard', gx, gz+3, 0, gy+74, 0, 0, 2); r.where='guard'; r.say='guard'; const r2=person('guard', gx+70, gz+30, 0.3, gy, 0, 0, 0); r2.where='guard'; r2.say='guard'; }
    // the piers: strollers out and back; the grandstand at the diving horse; anglers at the end of the Ocean Pier
    for(const p of PIERS){ for(let i=0;i<(p.z1-A.BW_Z1)/9*Q;i++){ const x=p.x+R1(-p.w/2+30, p.w/2-30), z=R1(A.BW_Z1+20, p.z1-120), e=rnd()<0.5?0:Math.PI;
      const r=person(K(), x, z, e, Y, fitZ(z,e,R1(150,700),A.BW_Z1+10,p.z1-40), R1(12,20), 1); r.where='pier'; } }
    if(!NOW()){ const p=PIER('grand'); for(let row=0;row<3;row++) for(let i=0;i<26;i++){ if(rnd()<0.18) continue; const r=person(K(), p.x-150+i*12, 2255-row*30, 0, Y+12+row*12, 0, 0, 2); r.do=16*24; r.where='stand'; r.say='horse'; } }
    if(W.anglers){ const [ax,az]=W.anglers, p=PIER('wheel'); for(let i=0;i<18;i++){ const x=ax+R1(-p.w/2+20,p.w/2-20), r=person('man', x, az+R1(-10,20), R1(-0.3,0.3), Y, 0, 0, 0, {c1:PICK([0x8a6a4a,0x6a6a7a,0x3d5a6a]), c3:0x6a6a7a}); r.where='angler'; r.say='angler'; } }
    // the town: along the sidewalks of the avenues and up the streets
    for(let i=0;i<520*Q*(TODAY()?0.85:1);i++){ const q=rnd(); let x, z, e, L;
      if(q<0.7){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]); x=R1(A.X0+900, A.INLET_X-400); z=av+(rnd()<0.5?-1:1)*(A.AVE_W/2+14); e=rnd()<0.5?Math.PI/2:-Math.PI/2; L=fitX(x,e,R1(200,900),A.X0+500,A.INLET_X-200); }
      else { const k=RI(Math.floor((A.X0+900)/A.STREET), Math.floor((A.INLET_X-400)/A.STREET)); x=k*A.STREET+(rnd()<0.5?-1:1)*56; z=R1(A.ARCTIC, -190); e=rnd()<0.5?0:Math.PI; L=fitZ(z,e,R1(150,500),A.ARCTIC-200,-170); }
      const r=person(K(), x, z, e, A.TOWN_Y, L, R1(12,20), 1); r.where='town'; }
    yield .04;
    if(Y29()){ if(FALL()){ buildRiders(); people29(); } newsboys29(); }   // (from October 1929: a third of them, in coats; newsboys all along: g4c_29)
    else if(Y32()) people32();   // (as many as before, and less in their pockets: g4e_32)
    else if(Y87() && FALL()) people87();   // (October 1987: the bathers gone: g4b_87)
    else if(TODAY()) peopleWinter();   // (g4_now)
    else if(W.era==='1927') workers27();   // (the men on the hall's building site: g4d_site27)
    yield .06;
    restBeach();   // (those who sit and lie: on their towels, on the seats, and clear of each other: g_rest.js)
    sceneCompany();   // (who is with whom: couples, friends and families fall in together: g_scene)
    walksCast();   // (what those who stand still are about: g_walks)
    runCast();   // (who is out for a run, and when: g_hours.js)
    playCast();   // (who plays, and who stands in line: g_play)
    streetCast();   // (who waits at the stops, sits on a porch, carries the letters: g_street)
    netCast();   // (the net on the Ocean Pier, its men and who looks on: d9_records)
    townCast();   // (who has an umbrella with them: g_town)
    carouselRiders();   // (who is on the painted horses: d_piers.js)
    if(Y87()){ wear87(); boxes87(); }   // (what is in fashion, and the radios on the porches: g4f_wear87)
    yield .1;
    // the meshes: one per kind per stretch of the shore, each with its own bounds so what is out of sight is not drawn
    pplMats(); PPL.u.uLip.value=TODAY() ? .15 : NOW() ? .55 : 1; PPL.u.uEt.value=Y87() ? 1 : 0; const by=new Map(); let speakerId=0;
    for(const r of PPL.rec){ const k=(r.wear||r.kind)+':'+Math.floor(r.x/2600); let a=by.get(k); if(!a){ a=[]; by.set(k,a); } a.push(r); }
    const geos={}, hulls={}, fines={}, fineHulls={}, thins={}, thinHulls={}, specks={}, speckHulls={}; { const kinds=[...new Set(PPL.rec.map(r=>r.wear||r.kind))]; let n=0; for(const kind of kinds){ [[fines[kind],fineHulls[kind]],[geos[kind],hulls[kind]],[thins[kind],thinHulls[kind]],[specks[kind],speckHulls[kind]]]=pplThreeKept(kind); yield .1+.18*(++n/kinds.length); } }
    let done_=0; yield .28;
    for(const [k,list] of by){ yield .28+.7*(done_++/by.size); const kind=k.split(':')[0], base=geos[kind], g=new T.InstancedBufferGeometry(); g.index=base.index;
      for(const a of ['position','normal','aPS']) g.setAttribute(a, base.getAttribute(a));
      const n=list.length, Of=new Float32Array(n*4), Po=new Float32Array(n*4), Mo=new Float32Array(n*4), c1=new Float32Array(n*3), c2=new Float32Array(n*3), c3=new Float32Array(n*3), sk=new Float32Array(n*4), hr=new Float32Array(n*4), Ac=new Float32Array(n*4), Am=new Float32Array(n*3);
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,paceOf(r),r.ph,r.pose+(r.phone?0.25:0)+(r.umb?0.0625:0)],i*4); c1.set(r.c1,i*3); c2.set(r.c2,i*3); c3.set(r.c3,i*3); hr.set(r.hr,i*4); hr[i*4+3]=r.speakerId=++speakerId;
        if(r.kind!=='kid' && r.kind!=='nkid'){
          const a=r.look=acCasting.look(r);
          Of[4*i+2]=a.size+128*a.style; Of[4*i+3]=a.face+128*(a.detail+8*pplManner(r,a));
        }
        sk.set([r.sk[0],r.sk[1],r.sk[2],r.sc],i*4); Of[4*i]=r.off[0]; Of[4*i+1]=offSide(r.off[1],r.ts);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:(r.reach||0), ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:Math.min(r.reach||0,210);
        x0=Math.min(x0,r.x-ex-40); x1=Math.max(x1,r.x+ex+40); z0=Math.min(z0,r.z-ez-40); z1=Math.max(z1,r.z+ez+40); y0=Math.min(y0,r.y-30); y1=Math.max(y1,r.y+50); });
      const IA=(arr,sz)=>new T.InstancedBufferAttribute(arr,sz);
      g.setAttribute('aPose',IA(Po,4)); g.setAttribute('aMove',IA(Mo,4)); g.setAttribute('aC1',IA(c1,3)); g.setAttribute('aC2',IA(c2,3)); g.setAttribute('aC3',IA(c3,3)); g.setAttribute('aSk',IA(sk,4)); g.setAttribute('aOff',IA(Of,4)); g.setAttribute('aHr',IA(hr,4));
      g.setAttribute('aAct',IA(Ac,4)); g.setAttribute('aAim',IA(Am,3)); list.forEach((r,i)=>{ r.gA=g; r.gi=i; });
      g.instanceCount=n; g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2), Math.hypot(x1-x0,y1-y0,z1-z0)/2+60);
      const m=new T.Mesh(g, PPL.mf); m.name='acw-ppl-'+k; add(m);
      const hg=new T.InstancedBufferGeometry(), hb=hulls[kind]; hg.index=hb.index;
      for(const a of ['position','normal','aPS']) hg.setAttribute(a, hb.getAttribute(a)); for(const a of ['aPose','aMove','aC1','aC2','aC3','aSk','aOff','aHr','aAct','aAim']) hg.setAttribute(a, g.getAttribute(a));
      hg.instanceCount=n; hg.boundingSphere=g.boundingSphere.clone();
      // the same people again in the fine figure, for whoever is near the lens: a row is drawn in one or the other
      const [nr0,nr1,fr0,fr1,sp0,sp1]=[fines[kind],fineHulls[kind],thins[kind],thinHulls[kind],specks[kind],speckHulls[kind]].map(b=>{ const f=new T.InstancedBufferGeometry(); f.index=b.index;
        for(const a of ['position','normal','aPS']) f.setAttribute(a, b.getAttribute(a)); f.instanceCount=0; f.boundingSphere=g.boundingSphere.clone(); return f; }), near=[nr0,nr1];
      crowdView.bind(list,g,hg,nr0,nr1,fr0,fr1,sp0,sp1);
      for(const [q,mt,nm] of [[fr0,PPL.mf,'-far'],[fr1,PPL.mi,'-far-ink'],[sp0,PPL.mf,'-spk'],[sp1,PPL.mi,'-spk-ink']]){ const w=new T.Mesh(q,mt); w.name='acw-ppl-'+k+nm; q.M=w; add(w); PPL.meshes.push(w); }
      const h=new T.Mesh(hg, PPL.mi); h.name=m.name+'-ink'; g.M=m; hg.M=h; add(h); PPL.meshes.push(m,h);
      const nf=new T.Mesh(near[0], PPL.mf), ni=new T.Mesh(near[1], PPL.ml); nf.name=m.name+'-near'; ni.name=m.name+'-near-ink'; add(nf); add(ni); PPL.meshes.push(nf,ni); near[0].M=nf; near[1].M=ni;
      if(!PPL_TOUCH){ const c=new T.Mesh(near[0], PPL.mc); c.name=nf.name; add(sunCastAdd(c)); } }   // (a phone or tablet draws every shadow as the drawn-out patch)
    yield .98;
    // their shadows on the ground: one soft patch each, a mesh to a stretch of the shore
    const disc=new T.CircleGeometry(1, W.quality<0.8?8:12).rotateX(-Math.PI/2), byX=new Map();
    for(const r of PPL.rec){ if(r.pose===2 || r.pose===4) continue; const k=Math.floor(r.x/2600); let a=byX.get(k); if(!a){ a=[]; byX.set(k,a); } a.push(r); }
    for(const [k,list] of byX){ const n=list.length, g=new T.InstancedBufferGeometry(); g.index=disc.index; g.setAttribute('position', disc.getAttribute('position'));
      const Po=new Float32Array(n*4), Mo=new Float32Array(n*4), sk=new Float32Array(n*4), Of=new Float32Array(n*2), Ac=new Float32Array(n*4), Am=new Float32Array(n*3); let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,paceOf(r),r.ph,r.pose],i*4); sk.set([0,0,0,r.sc],i*4); Of[2*i]=r.off[0]; Of[2*i+1]=offSide(r.off[1],r.ts);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:(r.reach||0), ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:Math.min(r.reach||0,210);
        x0=Math.min(x0,r.x-ex-40); x1=Math.max(x1,r.x+ex+40); z0=Math.min(z0,r.z-ez-40); z1=Math.max(z1,r.z+ez+40); y0=Math.min(y0,r.y-5); y1=Math.max(y1,r.y+5); });
      g.setAttribute('aPose', new T.InstancedBufferAttribute(Po,4)); g.setAttribute('aMove', new T.InstancedBufferAttribute(Mo,4)); g.setAttribute('aSk', new T.InstancedBufferAttribute(sk,4)); g.setAttribute('aOff', new T.InstancedBufferAttribute(Of,2));
      g.setAttribute('aAct', new T.InstancedBufferAttribute(Ac,4)); g.setAttribute('aAim', new T.InstancedBufferAttribute(Am,3)); list.forEach((r,i)=>{ r.sA=g; r.si=i; });
      g.instanceCount=n; g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2), Math.hypot(x1-x0,y1-y0,z1-z0)/2+60);
      const m=new T.Mesh(g, PPL.ms); m.name='acw-pplsh-'+k; m.renderOrder=-1; add(m); PPL.meshes.push(m); }
    W.stats.people=PPL.rec.length;
  }
  // The figure for a long way off: points of one part that lie within `c` of each other become one, and the triangles that leave
  // nothing of go. What is painted on it (e2_paint.js) goes by where a point is on the body, so clothes, face and hair stay as they are.
  function pplThin(g, c){
    const P=g.getAttribute('position'), N=g.getAttribute('normal'), S=g.getAttribute('aPS'), at=new Map(), id=new Int32Array(P.count), sum=[], I=g.index.array, ix=[];
    for(let i=0;i<P.count;i++){ const k=Math.floor(S.getX(i)+.002)+'|'+S.getY(i)+'|'+S.getZ(i)+'|'+Math.round(P.getX(i)/c)+'|'+Math.round(P.getY(i)/c)+'|'+Math.round(P.getZ(i)/c);
      let j=at.get(k); if(j===undefined){ at.set(k,j=sum.length); sum.push([0,0,0,0,0,0,0,S.getX(i),S.getY(i),S.getZ(i)]); }
      const q=sum[j]; id[i]=j; q[0]+=P.getX(i); q[1]+=P.getY(i); q[2]+=P.getZ(i); q[3]+=N.getX(i); q[4]+=N.getY(i); q[5]+=N.getZ(i); q[6]++; q[10]=(q[10]||0)+S.getX(i); }
    const seen=new Set(); for(let t=0;t<I.length;t+=3){ const a=id[I[t]], b=id[I[t+1]], d=id[I[t+2]]; if(a===b || b===d || a===d) continue; const k=a<b&&a<d ? a+'_'+b+'_'+d : b<d ? b+'_'+d+'_'+a : d+'_'+a+'_'+b; if(seen.has(k)) continue; seen.add(k); ix.push(a,b,d); }
    const o=new T.BufferGeometry(), p=new Float32Array(sum.length*3), n=new Float32Array(sum.length*3), s=new Float32Array(sum.length*3);
    sum.forEach((q,j)=>{ const l=Math.hypot(q[3],q[4],q[5])||1; for(let k=0;k<3;k++){ p[j*3+k]=q[k]/q[6]; n[j*3+k]=q[3+k]/l; s[j*3+k]=k ? q[7+k] : q[10]/q[6]; } });
    o.setAttribute('position',new T.BufferAttribute(p,3)); o.setAttribute('normal',new T.BufferAttribute(n,3)); o.setAttribute('aPS',new T.BufferAttribute(s,3)); o.setIndex(ix); return o; }
  // Keep the placement and action records in their original order. Copy only
  // visible rows into the draw buffers, shared by the colour and ink passes.
  // Whoever is near the lens goes to the fine figure's buffers instead (and
  // stays there until a little farther off, so no one flickers at the border).
  const crowdView=(()=>{
    const batches=[],near=[],frustum=new T.Frustum(),vp=new T.Matrix4(),sphere=new T.Sphere(),p={};
    let NEAR=180, FAR=212, MOST=36, WAY=560, WAY_IN=520, SPK=1500, SPK_IN=1400, DOT=2300, DOT_IN=2150;   // (WAY: from there on the thin figure, till they are back within WAY_IN. SPK: from there the thumbnail figure; DOT: from there it goes without its line, which is thinner there than a dot of the screen)
    const show=(g,n)=>{ if(g && g.M) g.M.visible=n>0; };   // (a figure nobody is drawn in costs nothing: until 31 December 2026 each of them was still made ready to draw, a thousand a picture)
    function reach(near,most,way,spk){ NEAR=near; FAR=near*1.18; MOST=most; WAY=way; WAY_IN=way*0.93; if(spk){ SPK=spk; SPK_IN=spk*0.93; DOT=spk*1.55; DOT_IN=DOT*0.93; } }   // (a phone or tablet: g_pace.js. most: of all the fine figures at once)
    function bind(list,fill,ink,nearFill,nearInk,farFill,farInk,spkFill,spkInk){
      const copies=[],source=new T.InstancedBufferGeometry();
      for(const [key,a] of Object.entries(fill.attributes)){
        if(!a.isInstancedBufferAttribute)continue;
        source.setAttribute(key,a);
        const draw=new T.InstancedBufferAttribute(new Float32Array(a.array.length),a.itemSize);
        draw.setUsage(T.DynamicDrawUsage);fill.setAttribute(key,draw);ink.setAttribute(key,draw);
        const c={src:a,dst:draw};
        if(nearFill){
          // Seldom more than a dozen people are this close; room for 48.
          c.near=new T.InstancedBufferAttribute(new Float32Array(Math.min(list.length,48)*a.itemSize),a.itemSize);
          c.near.setUsage(T.DynamicDrawUsage);nearFill.setAttribute(key,c.near);nearInk.setAttribute(key,c.near);
        }
        if(farFill){ c.far=new T.InstancedBufferAttribute(new Float32Array(a.array.length),a.itemSize); c.far.setUsage(T.DynamicDrawUsage); farFill.setAttribute(key,c.far); farInk.setAttribute(key,c.far); }
        if(spkFill){ c.spk=new T.InstancedBufferAttribute(new Float32Array(a.array.length),a.itemSize); c.spk.setUsage(T.DynamicDrawUsage); spkFill.setAttribute(key,c.spk); spkInk.setAttribute(key,c.spk); }
        copies.push(c);
      }
      for(const q of list)q.gA=source;
      batches.push({list,fill,ink,nearFill,nearInk,farFill,farInk,spkFill,spkInk,spkIds:new Int32Array(list.length).fill(-1),sB:new Int32Array(list.length),farIds:new Int32Array(list.length).fill(-1),copies,ids:new Int32Array(list.length).fill(-1),
        nearIds:new Int32Array(Math.min(list.length,48)).fill(-1),fine:new Uint8Array(list.length)});
    }
    function upload(copies,key,ids,n,changed){
      for(const c of copies){
        const src=c.src,dst=c[key],seen=key+'Version',sent=key+'Sent';
        if(!changed&&c[seen]===src.version&&n<=c[sent])continue;
        if(!n)continue;
        const m=src.itemSize;
        for(let j=0;j<n;j++){
          const offset=ids[j]*m;
          for(let k=0;k<m;k++)dst.array[j*m+k]=src.array[offset+k];
        }
        c[seen]=src.version;c[sent]=n;dst.updateRange.count=n*m;dst.needsUpdate=true;
      }
    }
    function tick(){
      if(!batches.length)return;
      camera.updateMatrixWorld();
      frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      const e=camera.matrixWorld.elements,cx=e[12],cy=e[13],cz=e[14];
      // (the fine figures go to the nearest. Until 24 December 2026 they went to whoever came first in the lists: on a tablet, which has
      //  few of them, somebody right before the lens could be drawn rough while one behind was drawn fine)
      let edge=1e9; { near.length=0; for(const {list,nearFill,fine,fill} of batches){ if(!nearFill || fill.boundingSphere && !frustum.intersectsSphere(fill.boundingSphere)) continue; for(let i=0;i<list.length;i++){ const q=list[i]; if(q.away || Math.abs(q.x-cx)>q.L+900) continue;
            pplPos(q,p); const d=Math.hypot(p.x-cx,p.y+21*q.sc-cy,p.z-cz); if(d>FAR) continue; sphere.center.set(p.x,p.y+21*q.sc,p.z); sphere.radius=60+38*q.sc; if(frustum.intersectsSphere(sphere)) near.push(fine[i]===1 ? d*.9 : d); } }
        if(near.length>MOST){ near.sort((a,b)=>a-b); edge=near[MOST-1]; } }
      for(const {list,fill,ink,nearFill,nearInk,farFill,farInk,spkFill,spkInk,spkIds,sB,farIds,copies,ids,nearIds,fine} of batches){
        let n=0,nn=0,nf=0,ns=0,nb=0,changed=false,nearChanged=false,farChanged=false,spkChanged=false;
        // (a whole batch out of the picture: nobody in it is looked at one by one. Its sphere is the one the drawing itself goes by)
        if(fill.boundingSphere && !frustum.intersectsSphere(fill.boundingSphere)){ for(let i=0;i<list.length;i++) if(list[i].tw) townUnseen(list[i]); continue; }
        for(let i=0;i<list.length;i++){
          const q=list[i];
          pplPos(q,p);
          sphere.center.set(p.x,p.y+21*q.sc,p.z);
          // Both lens and bird separation, the full figure and gesture reach.
          sphere.radius=60+38*q.sc;
          if(q.away){ if(q.tw && !frustum.intersectsSphere(sphere)) townUnseen(q); continue; }
          if(!frustum.intersectsSphere(sphere)){ if(q.tw) townUnseen(q); continue; }
          if(nearFill){
            const d=Math.hypot(p.x-cx,p.y+21*q.sc-cy,p.z-cz);
            fine[i]=d<(fine[i]===1?FAR:NEAR)&&(fine[i]===1 ? d*.9 : d)<=edge&&nn<nearIds.length?1:farFill&&d>(fine[i]>=2?WAY_IN:WAY)?(spkFill&&d>(fine[i]>=3?SPK_IN:SPK)?(d>(fine[i]===4?DOT_IN:DOT)?4:3):2):0;
            if(fine[i]===4){ sB[nb++]=i; continue; }
            if(fine[i]===3){ if(spkIds[ns]!==i){spkIds[ns]=i;spkChanged=true} ns++; continue; }
            if(fine[i]===2){ if(farIds[nf]!==i){farIds[nf]=i;farChanged=true} nf++; continue; }
            if(fine[i]){ if(nearIds[nn]!==i){nearIds[nn]=i;nearChanged=true} nn++; continue; }
          }
          if(ids[n]!==i){ids[n]=i;changed=true}
          n++;
        }
        fill.instanceCount=ink.instanceCount=n; show(fill,n); show(ink,n);
        upload(copies,'dst',ids,n,changed);
        if(nearFill){
          nearFill.instanceCount=nearInk.instanceCount=nn; show(nearFill,nn); show(nearInk,nn);
          upload(copies,'near',nearIds,nn,nearChanged);
        }
        if(farFill){ farFill.instanceCount=farInk.instanceCount=nf; show(farFill,nf); show(farInk,nf); upload(copies,'far',farIds,nf,farChanged); }
        // (the thumbnail figures: first whoever still has a line round them, then whoever is too far off for one)
        if(spkFill){ for(let j=0;j<nb;j++){ if(spkIds[ns+j]!==sB[j]){ spkIds[ns+j]=sB[j]; spkChanged=true; } } spkFill.instanceCount=ns+nb; spkInk.instanceCount=ns; show(spkFill,ns+nb); show(spkInk,ns); upload(copies,'spk',spkIds,ns+nb,spkChanged); }
      }
    }
    return {bind,tick,reach,clear(){batches.length=0},get near(){let n=0;for(const b of batches)if(b.nearFill)n+=b.nearFill.instanceCount;return n}};
  })();
