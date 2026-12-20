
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
  // (On a telephone "fine" is the desktop's ordinary figure.)
  function personGeo(kind, hull, fine){
    const lo=W.quality<0.8 && !fine, hi=!!fine && W.quality>=0.8, parts=[]; let G=null;
    const up=n=>hi?n*2:n;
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
    const fem=kind==='woman'||(typeof FEM_KINDS!=='undefined' && FEM_KINDS.has(kind));
    const armTag=kind==='woman'?20:fem?22:21;
    let G0=null;
    const put=(g,m,part,slot,o)=>{
      if(hull && o.nh){ g.dispose(); return; }
      const arm=part===3||part===4||part===8||part===9;
      let opt=o.opt||(arm?armTag:0); if(part===5 && opt<8) opt+=32;
      if(G) m=G.clone().multiply(m); if(G0) m=G0.clone().multiply(m);
      parts.push({g,m,part,slot,opt});
    };
    const F={
      // a group of parts placed together (a hat tipped, a child's bigger head): set, then clear with F.at()
      at:(x,y,z,rx,s)=>{ G=x==null?null:bwM(x,y,z,s||1,s||1,s||1,rx||0,0,0); },
      // everything until F.grow() is made s times the size about the height y (a child's head)
      grow:(s,y)=>{ G0=s==null?null:bwM(0,y*(1-s),0,s,s,s,0,0,0); },
      box:(w,h,d,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.BoxGeometry(w,h,d), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      sph:(r,x,y,z,part,slot,o)=>{ o=o||{}; const w=o.w||(lo?6:8), h=o.h||(lo?4:6);
        put(new T.SphereGeometry(r, lo?Math.max(4,w-2):hi?(w>=6?w*2:w+3):w, lo?Math.max(3,h-1):hi?Math.round(h*1.7):h, o.p0||0, o.pl||Math.PI*2, o.t0||0, o.tl||Math.PI), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      // a limb, a column, a brim: radius r1 at the top (y1), r2 at the bottom (y2); open-ended unless closed (a joint hides the ends)
      lim:(r1,r2,y1,y2,x,z,part,slot,o)=>{ o=o||{}; const s=o.seg||6; put(new T.CylinderGeometry(r1,r2,y1-y2,(lo&&s>5)?Math.max(5,s-(s>8?3:1)):up(s),1,!o.closed), bwM(x,(y1+y2)/2,z,o.sx||1,1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      dot:(r,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.CircleGeometry(r,up(6)), bwM(x,y,z,1,o.sy||1,1,o.rx||0,0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      pl:(w,h,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.PlaneGeometry(w,h), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      tor:(R,t,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.TorusGeometry(R,t,hi?5:3,up(o.ts||(lo?5:7)),o.arc||Math.PI*2), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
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
        put(new T.LatheGeometry(soft(q,0,1).map(v=>new T.Vector2(Math.max(0,v[0])*(o.grow||1),v[1])), up(o.seg||(lo?6:8))), bwM(o.x||0,0,o.z||0,o.sx||1.1,1,o.sz||0.74), part, slot, o); } };
    if(kind.charAt(0)==='n') personPartsNow(kind, F); else person1927(kind, F);
    // one indexed geometry: position, normal, and per vertex the part, the colour slot and what it hangs on
    let nv=0, ni=0; for(const p of parts){ p.g.applyMatrix4(p.m); nv+=p.g.attributes.position.count; ni+=p.g.index.count; }
    const P=new Float32Array(nv*3), N=new Float32Array(nv*3), A=new Float32Array(nv*3), I=new Uint16Array(ni); let o=0, oi=0;
    for(const p of parts){ const g=p.g, c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3);
      for(let i=0;i<c;i++){ A[(o+i)*3]=p.part; A[(o+i)*3+1]=p.slot; A[(o+i)*3+2]=p.opt; } const ix=g.index.array; for(let i=0;i<ix.length;i++) I[oi+i]=ix[i]+o; o+=c; oi+=ix.length; g.dispose(); }
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('aPS',new T.BufferAttribute(A,3)); g.setIndex(new T.BufferAttribute(I,1));
    return g;
  }
  // About seven and a half heads tall. Only the face (option 18) has
  // a second resolution. The scalp, ears, costume and limbs never switch.
  // The head everyone has: the face's surface (the close-up face is fitted to
  // it), a nose, ears, eyes with lids and brows, a mouth; spectacles for some, a
  // moustache for some men, dark glasses for some where they are worn.
  function neoFace(F,f,o={}){
    const face={opt:18},mark={opt:18,nh:1},hair={opt:19};
    F.sections([[34.76,.11,.13,1.28],[34.9,.71,.72,1.13],[35.3,1.07,1.26,.68],
      [35.87,f?1.44:1.54,1.71,.4],[36.91,1.94,2.21,.12],[38.52,1.98,2.34,.04],
      [39.19,1.86,2.05,-.14],[39.84,1.14,1.44,-.14],[40.1,.02,.02,-.11]],5,0,face);
    F.sph(.27,0,36.68,2.29,5,0,{...mark,sy:1.68,sz:1.5,w:5,h:3});
    for(const s of [-1,1]){
      F.sph(.31,2.19*s,37.13,.21,5,0,{...hair,sy:1.86,w:5,h:3});
      F.sph(.46,s*.84,37.47,2.29,5,7,{...mark,sy:.53,sz:.31,rz:s*.12,w:8,h:4});
      F.dot(.171,s*.84,37.48,2.44,5,9,mark);
      F.dot(.05,s*.84-.06,37.55,2.45,5,7,mark);
      F.tor(.46,.05,s*.84,37.46,2.45,5,9,{...mark,rz:s*.08,sy:.51,ts:6,arc:Math.PI});
      F.sph(.13,s*.84,38.14,2.42,5,8,{...mark,sx:4,sy:.61,sz:.58,rz:s*.04,w:6,h:3});
      F.tor(.63,.044,s*.84,37.47,2.75,5,4,{opt:13,nh:1,ts:10});
      if(!f && !o.clean) F.pl(.76,.17,s*.36,36.12,2.49,5,8,{rz:-s*.21,opt:12});
      if(o.shades) F.sph(.64,s*.88,37.47,2.58,5,4,{opt:7,nh:1,sx:1.2,sy:.72,sz:.34,w:8,h:4});
    }
    F.pl(.42,.064,0,37.54,2.77,5,4,{opt:13});
    if(o.shades) F.pl(.62,.14,0,37.6,2.84,5,4,{opt:7});
    F.sph(.19,0,35.89,2.24,5,f?11:10,{...mark,sx:3.43,sz:.59,sy:f?1:.64,w:8,h:4});
  }
  // Hair over the crown and round the back, then by its cut: a man's short back
  // and sides, a bob over the ears, long down the back, drawn back to a tail, a
  // set and a perm, or thin on top. lock: the lock at the brow (9 for the
  // hatless of 1927, 19 for everyone, none under a cap). slot 3 makes the whole
  // of it a tight bathing cap.
  function neoHair(F,cut,o={}){
    const hair={opt:19}, sl=o.slot||8, f=cut!=='short' && cut!=='thin';
    if(cut!=='thin') F.sections([[38.83,2.16,2.53,-.07],[39.28,2.04,2.39,-.15],[39.96,1.62,1.97,-.23],
      [40.38,.86,1.16,-.26],[40.53,0,0,-.26]],5,sl,hair);
    F.sph(2.31,0,37.49,-.04,5,sl,{...hair,sy:1.28,sz:1.2,p0:2.46,pl:4.5,t0:cut==='thin'?.95:0,tl:cut==='thin'?1.0:f?2.36:1.97,w:11,h:6});
    if(o.lock) F.sph(.82,-.63,39.4,1.73,5,sl,{opt:o.lock,sy:.84,sx:1.75,rz:.19,w:7,h:4});
    if(!f) return;
    const k=cut==='perm'?1.22:1;
    if(cut!=='tail') for(const s of [-1,1]){
      F.sph(.85*k,s*2,37.72,-.12,5,8,{...hair,sy:1.75,sz:1.93,w:6,h:4});
      F.sph(.73*k,s*1.9,36.74,-.69,5,8,{...hair,sz:1.92,w:6,h:4});
    }
    if(cut==='perm') F.sph(2.45,0,39.55,-.45,5,8,{...hair,sy:.66,sz:1.08,w:9,h:5});
    if(cut==='tail'){ F.sph(.62,0,38.35,-2.85,5,12,{...hair,w:6,h:4}); F.sph(1,0,36.2,-3.3,5,8,{...hair,sx:.78,sy:2.3,sz:.66,w:6,h:5}); }
    if(cut==='long') F.sph(1,0,33.9,-2.75,0,8,{sx:2.15,sy:3.5,sz:.9,w:8,h:5});          // (it lies on her back: the head turns, it stays)
  }
  function neoEarrings(F){ for(const s of [-1,1]) F.sph(.21,s*2.13,36.1,.45,5,7,{opt:16,sy:1.85,w:4,h:3,nh:1}); }
  // what is worn on the head after 1927: a ball cap and its peak, a sun hat
  function neoCap(F,o={}){ F.at(0,38.8,0,-.1);
    F.sph(2.73,0,0,-.18,5,3,{tl:1.63,sy:.86,sz:1.13,w:10,h:4,...o});
    F.sph(1,0,-.02,3.3,5,3,{sx:2.4,sy:.13,sz:1.85,w:8,h:3,...o}); F.at(); }
  function neoSunHat(F){ F.at(0,38.75,0,-.08);
    F.sph(2.73,0,0,-.18,5,3,{tl:1.63,sy:.86,sz:1.13,w:10,h:4});
    F.lim(5.3,5.65,.12,-.14,0,-.1,5,3,{seg:14,closed:true,sz:1.06});
    F.lim(2.76,2.8,.62,.14,0,-.18,5,12,{seg:12,sz:1.13,nh:1}); F.at(); }
  function periodHead(F,f){
    const hair={opt:19};
    neoFace(F,f); neoHair(F,f?'bob':'short',{lock:9});
    if(f){
      neoEarrings(F);
      F.at(0,38.8,0,-.1);
      F.sph(2.73,0,0,-.18,5,3,{tl:1.63,sy:.86,sz:1.13,w:10,h:4,opt:8});
      F.lim(2.69,3.05,.15,-.25,0,0,5,3,{seg:10,sz:1.11,opt:8});
      F.lim(2.65,2.76,.61,.22,0,0,5,1,{seg:10,sz:1.15,opt:8,nh:1});F.at();
      F.lim(2.72,2.75,39.07,38.72,0,0,5,3,{seg:12,sz:1.09,opt:14});
      F.sph(.46,1.92,38.94,2.15,5,7,{opt:14,sy:1.43,sz:.55,w:5,h:3});
    }else{
      F.at(0,39.1,0,0);
      F.lim(3.54,3.58,.11,-.07,0,0,5,3,{seg:12,closed:true,sz:1.08,opt:8});
      F.lim(2.46,2.53,.54,.09,0,0,5,12,{seg:10,sz:1.19,nh:1,opt:8});
      F.lim(2.39,2.48,1.93,.12,0,0,5,3,{seg:10,sz:1.19,closed:true,opt:1});
      F.lim(2.03,2.48,2.14,.12,0,0,5,3,{seg:10,sz:1.19,closed:true,opt:2});
      F.at();
    }
  }
  function periodBody(F,f){
    // The neckline overlaps the oscillating jaw. The costume is continuous
    // through the waist, and each joint has a rounded end inside its sleeve.
    F.lathe([[2.92,32],[1.66,33.37],[1.07,34.22],[1.17,36.14]],0,0,{sx:1,sz:1.02});
    if(f){
      F.lathe([[3.97,20.6],[4.01,22.9],[3.06,26.21],[3.38,27.91],[3.88,30.26],[4.04,31.16],[4.29,32.69],[2.49,33.51],[1.35,33.71]],0,1,{sx:1,sz:.76,seg:10});
      F.lathe([[0,11.15],[5.62,11.26],[5.02,15.47],[4.2,20.67],[4.12,22.89],[3.81,23.23]],10,1,{sx:1,sz:.78,seg:12});
      F.lim(4.08,4.26,23,22,0,0,0,3,{sz:.8,seg:12});
      F.sph(.49,1.46,22.53,3.09,0,7,{w:5,h:3,sz:.43,nh:1});
      // A shallow inset yoke, pearls and a drop at the throat.
      F.sections([[31.64,.04,.04,3.16],[32.08,1.71,.33,3.01],[32.74,2.59,.61,2.77],
        [33.46,2.91,.63,1.61],[33.72,1.36,.65,.61]],0,0,{arc:2,seg:6,nh:1});
      for(let k=-6;k<=6;k++){
        const t=k/6,x=2.42*Math.sin(t*1.39),y=31.62+1.79*t*t;
        F.sph(.17,x,y,3.28-1.16*t*t,0,7,{w:4,h:3,nh:1});
      }
      F.sph(.31,0,31.21,3.17,0,3,{sy:1.61,sz:.46,w:5,h:3,nh:1});
      F.box(1,2.32,2.24,-6.09,16.79,.34,8,12,{opt:3});
    }else{
      F.lathe([[0,18.31],[4.83,18.42],[4.27,24.41],[4.31,27.2],[4.88,31],[5.01,32.41],[2.91,33.49],[1.4,33.8]],0,1,{sx:1,sz:.71,seg:10});
      F.sections([[26.88,.04,.01,3.18],[30.98,1.52,.35,3.27],[32.43,2.08,.39,3.34],
        [33.57,1.97,.35,1.98]],0,7,{arc:2.25,seg:6,nh:1});
      for(const s of [-1,1]){
        F.sections([[26.58,.06,.02,3.28,s*.09],[30.83,.76,.23,3.35,s*1.73],
          [31.41,.31,.13,3.45,s*1.86],[31.63,.78,.11,3.56,s*2.04],
          [33.45,.81,.17,2.17,s*2.34]],0,15,{arc:2.86,seg:4,opt:19,nh:1});
        F.pl(.83,.71,s*.58,32.12,3.87,0,3,{opt:10,rz:s*.22});
      }
      F.box(.56,4.56,.21,0,29.73,3.52,0,3,{rx:.096,nh:1,opt:11});
      F.sph(.47,0,32.25,3.91,0,3,{sy:1.18,w:6,h:4,nh:1});
      for(const s of [-1,1])F.sections([[31.72,.04,.02,3.87,s*1.16],[32.31,.51,.12,3.86,s*1.02],
        [33.57,.63,.16,2.46,s*.96]],0,7,{arc:2.67,seg:4,nh:1});
      F.lim(1.42,1.79,34.14,33,0,0,0,7,{seg:8,closed:true});
      for(const y of [22,24.3,26.6])F.dot(.17,0,y,3.38,0,3);
    }
    for(const s of [-1,1]){
      const th=s<0?1:2,sh=s<0?6:7,ua=s<0?3:4,fa=s<0?8:9,x=s*(f?4.42:5.04),leg=s*(f?1.88:2.03);
      F.lim(f?1.55:2.16,f?1.08:1.84,20.92,9.93,leg,0,th,2,{sz:1.19});
      const calf=f?[[.67,1.36],[.65,3.7],[1.18,7.61],[1,10.42],[1.12,11.44]]:
        [[1.77,1.55],[1.92,1.97],[1.76,4.56],[1.87,10.63],[1.77,11.33]];
      F.lathe(calf,sh,2,{sx:1,sz:1.19,x:leg,z:-.11,seg:6});
      F.sections([[.1,1.02,2.56,1.05,leg],[.32,f?1.15:1.32,2.75,1.05,leg],
        [1.03,1.14,2.66,1,leg],[1.53,.93,1.72,.38,leg],[1.98,.68,1.05,-.24,leg]],
        sh,4,{seg:8});
      F.sph(1,leg,1.53,-.24,sh,4,{sx:1,sy:1.22,sz:1.24,w:5,h:3});
      const r=f?1.04:1.37;
      // Carry the sleeve over the deltoid without a separate ball joint.
      F.sections([[f?29.41:24.4,r*(f?1.13:.85),r*.99,0,x],
        [30.48,r*1.14,r*1.16,0,x],[31.79,r*1.14,r*1.19,0,x-s*.11],
        [32.73,r*.94,r*.95,0,x-s*.38],[33.23,r*.47,r*.49,0,x-s*.8],
        [33.33,0,0,0,x-s*1.16]],ua,1,{seg:8});
      if(f){
        F.lim(r*1.01,r*.85,30.13,24.4,x,0,ua,0);
        F.lim(1.19,1.04,30.13,24.52,x,0,ua,1,{opt:15});
      }
      F.sph(.88*r,x,24.8,0,fa,f?0:1,{w:5,h:3});
      F.lathe([[f?.6:1,18.79],[f?.63:1.11,20.48],[r*.96,23.2],[r*.88,25.31]],fa,f?0:1,{x,sx:1,sz:1,seg:6});
      F.lim(f?.8:.95,f?.8:.93,19.51,18.79,x,0,fa,f?3:7);
      // Thenar mound, thumb and four tapered fingers follow the forearm.
      F.sph(.83,x,17.99,.15,fa,0,{sy:1.51,sx:.76,w:5,h:3});
      F.lim(.37,.19,18.39,16.94,x-s*.38,1,fa,0,{seg:4,rx:-.39,rz:-s*.23,closed:true,nh:1});
      for(let j=0;j<4;j++)F.lim(.24,.145,17.36,15.11+.22*Math.abs(j-1),x-s*.13,(1.5-j)*.396+.09,fa,0,{seg:4,rz:-s*.129,closed:true,nh:1});
    }
    periodHead(F,f);
  }
  // The same figure in other clothes: the 1927 pair's bones, hands and feet,
  // dressed by a few choices, so every year's people are drawn alike.
  //   leg: 'long' for cloth to the ankle, a height for a hem there, 0 for bare;
  //   loose: how freely the cloth hangs (0 leggings .. 1 joggers); gather: drawn in
  //   at the ankle; calf: the slot of a knee sock; sock: the slot of a short one;
  //   shoe: a slot, 'sandal', or nothing for bare feet;
  //   arm: 'long', a height for a sleeve's hem, 0 for bare; cuff: a slot.
  const NEO_NECK=[[2.92,32],[1.66,33.37],[1.07,34.22],[1.17,36.14]];
  const NEO_F=[[3.97,20.6],[4.01,22.9],[3.06,26.21],[3.38,27.91],[3.88,30.26],[4.04,31.16],[4.29,32.69],[2.49,33.51],[1.35,33.71]];   // her bodice
  const NEO_M=[[0,18.5],[4.6,18.6],[4.3,24.4],[4.35,27.2],[4.85,31],[4.98,32.41],[2.91,33.49],[1.75,33.8]];                            // his shirt, worn out
  const NEO_M_BARE=[[0,18.2],[4.15,18.3],[3.95,22],[4.05,25],[4.5,29.4],[4.86,31.5],[4.98,32.41],[2.91,33.49],[1.5,33.75]];
  const NEO_SEAT_F=[[0,17.0],[3.8,17.1],[4.15,19.4],[4.06,21.3],[0,21.4]], NEO_SEAT_M=[[0,16.3],[4.4,16.4],[4.5,19.3],[0,19.4]];
  function neoLimbs(F,f,c){
    const ax=f?4.42:5.04, lx=f?1.88:2.03, t=f?1:1.18, loose=c.loose==null?.5:c.loose;
    const longA=c.arm==='long', r=f?(longA?1.12:1.04):(longA?1.37:1.14);
    for(const s of [-1,1]){
      const th=s<0?1:2,sh=s<0?6:7,ua=s<0?3:4,fa=s<0?8:9,x=s*ax,leg=s*lx;
      if(c.leg==='long'){
        const a=1.55*t+.5*loose, b=1.08*t+.62*loose;
        F.lim(a,b,20.92,9.93,leg,0,th,2,{sz:1.19});
        F.lathe([[c.gather?.84*t:b*.95,1.55],[c.gather?b*.78:b*.98,c.gather?2.9:1.97],[b*.9,4.56],[b,10.63],[b*.96,11.33]],sh,2,{sx:1,sz:1.19,x:leg,z:-.11,seg:6});
      }else{
        F.lim(1.55*t,1.08*t,20.92,9.93,leg,0,th,0,{sz:1.19});
        if(c.leg) F.lim(1.55*t+.2+.5*loose,(1.08+.47*(c.leg-9.93)/10.99)*t+.14+.5*loose,20.92,c.leg,leg,0,th,2,{sz:1.19});
        F.lathe([[.67*t,1.36],[.65*t,3.7],[1.18*t,7.61],[t,10.42],[1.12*t,11.44]],sh,c.calf||0,{sx:1,sz:1.19,x:leg,z:-.11,seg:6});
      }
      if(c.sock!=null) F.lim(.82*t,.76*t,4.5,1.4,leg,-.11,sh,c.sock,{sz:1.19});
      const foot=(slot,k)=>{ F.sections([[.1,1.02*k,2.56*k,1.05,leg],[.32,(f?1.15:1.32)*k,2.75*k,1.05,leg],
          [1.03*k,1.14*k,2.66*k,1,leg],[1.53*k,.93*k,1.72*k,.38,leg],[1.98*k,.68*k,1.05*k,-.24,leg]],sh,slot,{seg:8});
        F.sph(1,leg,1.53*k,-.24,sh,slot,{sx:k,sy:1.22,sz:1.24*k,w:5,h:3}); };
      if(c.shoe==='sandal'){ foot(0,.84); F.box(2.1,.28,5.3,leg,.14,1.0,sh,12); F.box(2.3,.3,.55,leg,1.22,2.0,sh,12); }
      else if(c.shoe==null) foot(0,.84); else foot(c.shoe,1);
      // the sleeve carried over the shoulder (or the bare shoulder), the arm, the hand
      F.sections([[longA?24.4:(c.arm||29.41),r*(longA?.85:c.arm?1.2:1.13),r*(c.arm&&!longA?1.2:.99),0,x],
        [30.48,r*1.14,r*1.16,0,x],[31.79,r*1.14,r*1.19,0,x-s*.11],
        [32.73,r*.94,r*.95,0,x-s*.38],[33.23,r*.47,r*.49,0,x-s*.8],
        [33.33,0,0,0,x-s*1.16]],ua,c.arm?1:0,{seg:8});
      if(!longA) F.lim(r*1.01,r*.85,30.13,24.4,x,0,ua,0);
      F.sph(.88*r,x,24.8,0,fa,longA?1:0,{w:5,h:3});
      F.lathe([[longA?(f?.78:1):(f?.6:.74),18.79],[longA?(f?.84:1.11):(f?.63:.8),20.48],[r*.96,23.2],[r*.88,25.31]],fa,longA?1:0,{x,sx:1,sz:1,seg:6});
      if(longA && c.cuff!=null) F.lim(f?.88:1.02,f?.86:1.0,19.51,18.79,x,0,fa,c.cuff);
      F.sph(.83,x,17.99,.15,fa,0,{sy:1.51,sx:.76,w:5,h:3});
      F.lim(.37,.19,18.39,16.94,x-s*.38,1,fa,0,{seg:4,rx:-.39,rz:-s*.23,closed:true,nh:1});
      for(let j=0;j<4;j++)F.lim(.24,.145,17.36,15.11+.22*Math.abs(j-1),x-s*.13,(1.5-j)*.396+.09,fa,0,{seg:4,rz:-s*.129,closed:true,nh:1});
    }
  }
  // bare skin at the throat of a top with no collar: a scoop, laid on the chest
  function neoScoop(F,f,deep){
    if(f) F.sections((deep?[[30.2,.05,.05,3.03],[31.0,1.5,.3,2.98]]:[[31.64,.04,.04,3.16]]).concat([[32.08,deep?2.1:1.71,deep?.4:.33,3.01],[32.74,deep?2.75:2.59,.61,2.77],
      [33.46,2.91,.63,1.61],[33.72,1.36,.65,.61]]),0,0,{arc:2,seg:6,nh:1});
    else F.sections([[deep?28.9:30.6,.05,.02,deep?3.33:3.4],[31.0,deep?1.75:.9,.32,3.33],[32.43,deep?2.55:2.0,.39,3.36],[33.57,deep?2.35:1.97,.35,2.0]],0,0,{arc:2.25,seg:6,nh:1});
  }
  function person1927(kind, F){
    const woman=kind==='woman', bather=kind==='bather', kid=kind==='kid', guard=kind==='guard';
    if(woman||kind==='man')return periodBody(F,woman);
    F.lathe(NEO_NECK,0,0,{sx:1,sz:1.02});
    F.lathe(NEO_SEAT_M,0,2,{sx:1,sz:.72});
    if(bather || guard){
      F.lathe(NEO_M,0,guard?1:6,{sx:1,sz:.72,seg:10});                                                   // a wool suit (striped, or a lifeguard's red), bare at the shoulders
      neoScoop(F,false,true);
      neoLimbs(F,false,{leg:16.4,loose:.1,arm:0});
      neoFace(F,false);
      if(guard){ neoHair(F,'short'); neoCap(F); }                                                         // a lifeguard's cap and its peak
      else neoHair(F,'short',{slot:3});                                                                   // a rubber bathing cap
      return; }
    if(kid){
      F.lathe(NEO_M,0,1,{sx:1,sz:.76,seg:10});                                                            // a sailor's blouse
      F.box(6.4,3.3,0.4, 0,31.1,-3.75, 0,13, {rx:0.12});                                                 // the square collar behind
      F.at(0,29.7,3.5, -0.12); F.lim(2.7,0.05,2.3,-2.8, 0,0, 0,13, {seg:3, ry:Math.PI, sz:0.3, closed:true}); F.lim(1.75,0.05,1.9,-1.6, 0,0.12, 0,1, {seg:3, ry:Math.PI, sz:0.3, closed:true}); F.at(); F.box(1.6,0.9,0.6, 0,27.1,3.75, 0,5);   // the collar's V, a knot
      neoLimbs(F,false,{leg:15.8,loose:.4,calf:7,shoe:4,arm:'long',cuff:13});                             // short trousers, knee socks
      F.grow(1.3,35.54);                                                                                  // (a child's head is big for the body)
      neoFace(F,false,{clean:true}); neoHair(F,'short');
      F.at(0,39.3,0,-.06); F.lim(2.98,2.56,1.0,.3,0,-.15,5,3,{seg:10,closed:true,sz:1.1}); F.lim(2.58,2.58,.46,.02,0,-.15,5,13,{seg:10,sz:1.1,nh:1}); F.at();   // a sailor's cap
      F.grow(); }
  }
  // where one stands now and which way it faces: its walk, its swim, the crowd parting for the lens, the room it leaves a
  // bird standing on the boards (the figure and its shadow on the ground both ask)
  // (and what one is doing about the bird, when anything: g_mind. aAct: which action, its start and end, the seconds of walk
  //  given up to actions so far; aAim: the mark it walks to and its pace. A walker stops for an action and takes up the beat
  //  again after; one sent to a mark walks there, then back onto the beat when it is over.)
  const PPL_WHERE=`uniform vec4 uBird;
    float acwOn, acwMv, acwId, acwTa, acwTW, acwGo;
    vec2 acwR(vec2 v, float a){ float c=cos(a), s=sin(a); return vec2(c*v.x-s*v.y, s*v.x+c*v.y); }
    vec2 pplWhere(out float hd){
      float pose=aMove.w, L=aMove.x, ph=aMove.z; hd=aPose.z; vec2 dir=vec2(sin(hd),cos(hd)), pos=aPose.xy;
      acwId=aAct.x; acwTa=uT-aAct.y; acwMv=0.0; acwGo=0.0;
      acwTW=uT-aAct.w-(acwId>0.5 ? clamp(acwTa,0.0,aAct.z-aAct.y) : 0.0);
      acwOn=acwId>0.5 ? smoothstep(0.0,0.2,acwTa)*(1.0-smoothstep(aAct.z,aAct.z+0.6,uT)) : 0.0;
      float d=acwTW*aMove.y+ph*L*2.0;
      if(L>0.5){ float u=mod(d, 2.0*L); float s=u<L ? u : 2.0*L-u; pos=aPose.xy+dir*s; if(u>=L) hd+=3.14159; }
      { vec2 dc=vec2(sin(hd),cos(hd)); pos+=dc*aOff.x+vec2(dc.y,-dc.x)*aOff.y; }
      if(pose>3.5 && pose<4.5) pos+=dir*sin(uT*0.15+ph*50.0)*24.0;
      if(acwId>0.5){ vec2 dv=aAim.xy-pos; float dl=length(dv), back=1.0-smoothstep(aAct.z, aAct.z+max(1.6,dl/28.0), uT), fc=0.0, tg=0.0;
        if(dl>0.5 && aAim.z>0.0){ float go=min(dl, aAim.z*max(0.0,acwTa)); acwMv=go*back; pos+=dv/dl*acwMv;
          if(go<dl-0.5 && back>0.999){ acwGo=1.0; tg=atan(dv.x,dv.y); fc=1.0; } else if(back<0.999 && acwMv>1.0){ acwGo=1.0; tg=atan(-dv.x,-dv.y); fc=1.0; } }
        if(fc<0.5){ vec2 tb=uBird.xz-pos; tg=atan(tb.x,tb.y)+(acwId>4.5 && acwId<5.5 ? 2.3 : 0.0); fc=acwOn*(acwId>13.5 ? 0.5 : 1.0); }
        hd+=(mod(tg-hd+3.14159,6.28318)-3.14159)*fc; }
      // (the crowd parts for the lens: whoever stands on the line from the camera to the bird steps aside off it, only where
      //  that line runs at body height, so from the air nobody moves)
      { vec3 ab=uBird.xyz+vec3(0.0,6.0,0.0)-cameraPosition; float L2=max(dot(ab,ab),1.0); vec3 q=vec3(pos.x, aPose.w+22.0, pos.y);
        float t=clamp(dot(q-cameraPosition,ab)/L2,0.0,1.0); vec3 cq=cameraPosition+ab*t; vec2 dxz=q.xz-cq.xz; float dd=length(dxz);
        float hq=cq.y-aPose.w, R=26.0*uBird.w*smoothstep(-14.0,-4.0,hq)*(1.0-smoothstep(44.0,58.0,hq));
        if(dd<R){ vec2 side=dd>0.05 ? dxz/dd : normalize(vec2(-ab.z,ab.x)+vec2(1e-4)); pos+=side*(R-dd); }
        vec2 fb=pos-uBird.xz; float fd=length(fb), RB=30.0*uBird.w*(1.0-smoothstep(8.0,20.0,abs(uBird.y-aPose.w)));
        if(fd<RB) pos+=(fd>0.05 ? fb/fd : vec2(1.0,0.0))*(RB-fd); }
      return pos; }
  `;
  const PPL_VDECL=`attribute vec3 aPS; attribute vec4 aPose; attribute vec4 aMove; attribute vec3 aC1; attribute vec3 aC2; attribute vec3 aC3; attribute vec4 aSk; attribute vec4 aOff; attribute vec4 aHr; uniform vec3 uSpeaker; uniform float uTalk; uniform float uFaceId; attribute vec4 aAct; attribute vec3 aAim;
    varying vec4 vPC; varying float vGd;
  `+PPL_WHERE;
  // (aPose: x, z, heading, ground y; aMove: walk length (0: stays put), speed, phase 0..1, pose; aSk: skin rgb, scale; aHr: hair rgb and one-based speaker ID)
  // Poses: 0 standing, 1 walking, 2 sitting on a seat, 3 waving, 4 swimming, 5 playing, 6 lying in the sun, 7 sitting on the sand
  // Complementary coverage for the two resolutions. Pixel ownership is
  // deterministic, and opaque depth still works under hats and spectacles.
  const PPL_COVERAGE=`
    uniform float uFaceMix;
    float faceRank(){
      vec2 ij=mod(floor(gl_FragCoord.xy),4.);
      vec2 a=mod(ij,2.),b=floor(ij*.5);
      return (4.*(2.*abs(a.x-a.y)+a.y)+2.*abs(b.x-b.y)+b.y+.5)/16.;
    }
  `;
  const PPL_FACE_MASK='if(vPC.a<0. && faceRank()<uFaceMix)discard;';
  const PPL_VTX=()=>`{
    float hd; vec2 pos=pplWhere(hd);
    float pose=aMove.w, L=aMove.x, ph=aMove.z;
    float d=acwTW*aMove.y+ph*L*2.0, wph=d/6.5, walk=step(0.5,pose)*step(pose,1.5)*(acwId>0.5 && acwTa>=0.0 && uT<aAct.z ? 0.0 : 1.0);
    if(acwGo>0.5){ walk=1.0; wph=acwMv/(acwId>8.5 && acwId<9.5 ? 9.0 : 6.5); }
    float h1=fract(ph*53.17), h2=fract(ph*171.31), h3=fract(ph*7.713+0.31);
    // the joints: thighs and knees, shoulders and elbows (positive swings back), the arms' lift out to the side
    float legL=0.0, legR=0.0, knL=0.04, knR=0.04, armL=0.03, armR=0.03, armZL=-0.08, armZR=0.08, elL=-0.2, elR=-0.2, elZR=0.0, bodyY=0.0, lie=0.0, lap=0.0;
    // the trunk moves too, not only the limbs: lean (forward is positive), twist (the shoulders against the hips), roll (the
    // shoulders' tilt), sway (the hips over one foot or the other), rise (the chest with the breath), shrug, the head's own tilt
    float lean=0.0, twist=0.0, hipTw=0.0, roll=0.0, sway=0.0, rise=0.0, shrug=0.0, hroll=0.0, swell=0.0;
    if(walk>0.5){ float sw=sin(wph), cw=cos(wph); legL=sw*0.5; legR=-legL; knL=0.06+0.75*pow(max(0.0,-cw),1.5); knR=0.06+0.75*pow(max(0.0,cw),1.5);
      armL=-sw*0.42; armR=sw*0.42; elL=-0.22-0.5*max(0.0,sw); elR=-0.22-0.5*max(0.0,-sw); bodyY=0.25-1.5*sw*sw;
      // (the shoulder goes forward with its arm and the hip with its leg; the weight rides over the foot on the ground; a brisk
      //  walker leans into it; the arms clear the hips)
      twist=-0.17*sw; hipTw=0.06*sw; sway=-0.62*cw; roll=0.028*cw; lean=0.03+0.0022*aMove.y; armZL-=0.05*abs(sw); armZR+=0.05*abs(sw); }
    float sit=step(1.5,pose)*step(pose,2.5);
    if(sit>0.5){ legL=-1.45; legR=-1.45+0.12*(h3-0.5); knL=1.42; knR=1.5; bodyY=-16.5; armL=-0.3; armR=-0.36+0.25*h1; elL=-0.95; elR=-0.8-0.4*h2; armZL=-0.14; armZR=0.14; lap=1.0; }
    if(pose>6.5){ legL=-1.72; legR=-1.66; knL=0.84; knR=0.95; bodyY=-15.3; armL=-0.62; armR=-0.7; elL=-0.75; elR=-0.6; armZL=-0.16; armZR=0.16; lap=1.0; }
    if(pose>2.5 && pose<3.5){ armZR=2.35; armR=-0.15; elR=-0.3; elZR=0.55*sin(uT*9.0+ph*30.0); }                                         // waving
    if(pose>3.5 && pose<4.5){ bodyY=-27.0+sin(uT*2.0+ph*40.0)*1.2; armL=sin(uT*2.6+ph*17.0)*2.6; armR=-armL; elL=-0.35; elR=-0.35; legL=sin(uT*6.0+ph*5.0)*0.3; legR=-legL; }   // swimming
    if(pose>4.5 && pose<5.5){ float j=abs(sin(uT*5.0+ph*31.0)); bodyY=j*7.0-1.4*(1.0-j); armZR=1.1+0.5*sin(uT*10.0+ph*3.0); armZL=-armZR; elL=elR=-0.4;
      legL=sin(uT*10.0+ph*9.0)*0.4; legR=-legL; knL=knR=0.7*(1.0-j); }                                                                  // playing
    if(pose>5.5 && pose<6.5){ lie=1.0; armZL=-0.35; armZR=0.35; elL=elR=-0.1; if(h3<0.5){ legR=-0.9; knR=1.8; } }                         // lying in the sun
    // breathing, always: the chest fills and the shoulders ride on it (each at their own rate, about fourteen a minute)
    { float br=sin(uT*(1.3+0.45*h2)+ph*40.0); rise=0.1*br; swell=0.022*br; }
    // standing still, nobody stands square for long: the weight goes onto one leg, the other knee eases, the shoulders tip
    // the other way and the head stays level; then, after a while, the other leg
    float still=(1.0-walk)*step(pose,0.5);
    if(still>0.5){ float sf=(smoothstep(-0.28,0.28,sin(uT*(0.17+0.12*h1)+ph*23.0))*2.0-1.0)*step(0.15,h3);
      sway+=1.1*sf; roll-=0.05*sf; hroll+=0.036*sf; knL+=0.26*max(0.0,sf); legL-=0.13*max(0.0,sf); knR+=0.26*max(0.0,-sf); legR-=0.13*max(0.0,-sf);
      armL+=0.035*sin(uT*0.71+ph*9.0); armR+=0.035*sin(uT*0.63+ph*5.0); }
    float phn=step(0.12,fract(pose));                                                                     // (today: reading the telephone, held up in front)
    if(phn>0.5){ armR=sit>0.5||pose>6.5 ? -0.3 : 0.12; elR=sit>0.5||pose>6.5 ? -1.45 : -1.72; armZR=0.2; }
    vec3 wp0=vec3(pos.x, aPose.w, pos.y), tb=uBird.xyz-wp0; float bd=length(tb.xz), cd=length(cameraPosition-wp0);
    float look=max(uBird.w*(1.0-smoothstep(170.0,280.0,length(tb))), acwOn*(acwId>4.5 && acwId<5.5 ? 0.4 : 1.0)*uBird.w)*(1.0-lie);
    float rel=atan(tb.x,tb.z)-hd; rel=mod(rel+3.14159,6.28318)-3.14159;
    // (left to itself the head glances and rests there a while, then glances elsewhere; it is no pendulum)
    float gz=clamp(1.7*(sin(uT*0.37+ph*13.0)+0.55*sin(uT*0.83+ph*29.0)),-1.0,1.0);
    float headY=mix(0.36*gz*(1.0-walk*0.6)*(1.0-0.8*phn), clamp(rel,-1.35,1.35), look);
    float headP=mix(0.45*phn+0.05*sin(uT*0.23+ph*31.0)*(1.0-phn), -clamp(atan(tb.y-38.0, max(bd,1.0)),-0.2,0.7), look);
    // one who is speaking talks with the hands: they come up as the line begins (uTalk, eased by pplTalk), beat with the forearm
    // while it lasts, a little more on a loud syllable, and go down after the last word; the trunk a little forward
    // (some with both hands, a few hardly at all)
    if(aHr.w==uSpeaker.x && uSpeaker.x>0.5 && phn<0.5 && pose<2.5 && lie<0.5){
      float g=uTalk*uTalk*(3.0-2.0*uTalk)*(0.72+0.28*clamp(uSpeaker.z*5.0,0.0,1.0))*(h3<0.2 ? 0.25 : 1.0)*(1.0-0.65*walk);
      float bt=sin(uT*(4.4+1.5*h1)+ph*17.0), b2=sin(uT*(3.7+1.2*h2)+ph*11.0);
      elR=mix(elR,-1.2-0.38*bt,0.85*g); armR=mix(armR,-0.3-0.1*bt,0.85*g); armZR=mix(armZR,0.34+0.2*bt,g);
      if(h2>0.5){ elL=mix(elL,-1.1-0.34*b2,0.8*g); armL=mix(armL,-0.26-0.1*b2,0.8*g); armZL=mix(armZL,-0.34-0.2*b2,g); }
      lean+=0.045*g; twist+=0.05*b2*g; hroll+=0.04*bt*g; }
    float pt=look*(1.0-walk)*(1.0-smoothstep(70.0,150.0,length(tb)))*max(step(0.45,fract(ph*7.0)),phn)*step(pose,2.5);   // (and one reading the telephone holds it up at the bird, filming)
    if(pt>0.01){ armR=mix(armR,-2.5,pt); elR=mix(elR,-0.05,pt); armZR=mix(armZR,0.12,pt); }
    // what one does about the bird (g_mind): 1 shoo, 2 step back, 3 come closer, 4 toss a crumb, 5 hold the food close, 6 call a
    // friend over, 7 walk off, 8 film it (or point), 9 chase it, 10 clap and laugh, 11 jump, 12 wag a finger, 13 a hand to the
    // heart, 14 shrug
    if(acwOn>0.001){ float ta=acwTa, tq=max(ta,0.0), sitn=max(sit,step(6.5,pose));
      // (a movement starts by gathering itself, goes a little past its mark and comes back to it)
      float kick=exp(-4.0*tq)*sin(tq*13.0), ant=smoothstep(0.0,0.06,ta)*(1.0-smoothstep(0.06,0.24,ta))*(1.0-sitn), o=acwOn*(1.0+0.28*kick), ob=acwOn*(1.0-sitn*0.6);
      float beat=ta*(.82+.38*h3);
      bodyY-=0.9*ant;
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
      else { shrug+=0.75*ob; hroll+=0.14*(h1>0.5 ? 1.0 : -1.0)*ob; }                                       // a shrug is in the shoulders
      headP+=o*(h2-.45)*.31;
      headY+=o*(h1-.5)*.38;
      if(acwId<1.5){ float w=sin(beat*13.0); armZL=mix(armZL,-2.2-0.35*w,o); armZR=mix(armZR,2.2+0.35*sin(beat*13.0+1.3),o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); elL=mix(elL,-0.5,o); elR=mix(elR,-0.5,o); }
      else if(acwId<2.5){ armL=mix(armL,-1.25,o); armR=mix(armR,-1.25,o); elL=mix(elL,-1.1,o); elR=mix(elR,-1.1,o); armZL=mix(armZL,-0.25,o); armZR=mix(armZR,0.25,o); }
      else if(acwId<3.5){ armR=mix(armR,-0.95,o); elR=mix(elR,-0.15,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<4.5){ float s=max(0.0,sin(ta*4.2)); armR=mix(armR,0.35-1.5*s,o); elR=mix(elR,-0.5+0.3*s,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<5.5){ armL=mix(armL,-0.85,o); armR=mix(armR,-0.85,o); elL=mix(elL,-2.0,o); elR=mix(elR,-2.0,o); armZL=mix(armZL,0.3,o); armZR=mix(armZR,-0.3,o); }
      else if(acwId<6.5){ armZL=mix(armZL,-2.1,o); armL=mix(armL,-0.3,o); elL=mix(elL,-0.6-0.5*(0.5+0.5*sin(beat*9.0)),o); }
      else if(acwId<7.5){ }
      else if(acwId<8.5){ armR=mix(armR,-2.5,o); elR=mix(elR,-0.05,o); armZR=mix(armZR,0.12,o); }
      else if(acwId<9.5){ armR=mix(armR,-2.6,o); elR=mix(elR,-0.9+0.4*sin(beat*14.0),o); armZR=mix(armZR,0.15,o); }
      else if(acwId<10.5){ float c=abs(sin(beat*9.0)); armL=mix(armL,-1.0,o); armR=mix(armR,-1.0,o); elL=mix(elL,-0.9,o); elR=mix(elR,-0.9,o); armZL=mix(armZL,0.05+0.35*c,o); armZR=mix(armZR,-0.05-0.35*c,o); bodyY+=o*0.8*abs(sin(beat*4.5))*(1.0-sit); }
      else if(acwId<11.5){ float k=1.0-smoothstep(0.1,0.95,ta);                                             // (the hands fly up and out, then come in before the chest, palms to the bird)
        armZL=mix(armZL,-0.3-1.55*k,o); armZR=mix(armZR,0.3+1.55*k,o); armL=mix(armL,-0.85+0.4*k,o); armR=mix(armR,-0.85+0.4*k,o);
        elL=mix(elL,-1.6+0.8*k,o); elR=mix(elR,-1.6+0.8*k,o); bodyY+=4.0*(1.0-sit)*sin(clamp(ta*7.0,0.0,3.14159)); }
      else if(acwId<12.5){ armR=mix(armR,-1.55,o); elR=mix(elR,-0.95,o); elZR=mix(elZR,0.4*sin(beat*14.0),o); armZL=mix(armZL,-0.55,o); elL=mix(elL,-1.7,o); armL=mix(armL,0.2,o); }
      else if(acwId<13.5){ armR=mix(armR,-0.43,o); elR=mix(elR,-2.36,o); armZR=mix(armZR,0.05,o); elZR=mix(elZR,-.66,o); }
      else { armZL=mix(armZL,-0.4,o); armZR=mix(armZR,0.4,o); elL=mix(elL,-1.45,o); elR=mix(elR,-1.45,o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); } }
    // (the shoulders follow the eyes part of the way; the head keeps its own level while the trunk leans and tips)
    twist-=0.3*headY*(1.0-walk); headP-=0.6*lean; hroll-=0.7*roll;
    // what each one carries: a straw hat or a felt one by its colour; a bag, pearls, a stick, a backpack, dark glasses by its number
    float straw=step(0.35, aC3.r-aC3.b), opt=aPS.z, worn=step(31.5,opt); opt-=32.0*worn;
    float show=opt<0.5 ? 1.0 : opt<1.5 ? straw : opt<2.5 ? 1.0-straw : opt<3.5 ? step(h1,0.32) : opt<4.5 ? step(h2,0.42) : opt<5.5 ? step(h3,0.16)*walk : opt<6.5 ? step(0.7,h1) : step(0.55,h3);
    // Use two spare components instead of another vertex attribute. The
    // shared Three material is already at the WebGL attribute limit.
    vec2 shape=mod(aOff.zw,128.0)*.01;
    float style=floor(aOff.z/128.0), detail=floor(aOff.w/128.0), hat=mod(style,2.0);
    if(opt>0.5 && opt<2.5) show*=hat;
    if(opt>7.5) show=opt<8.5 ? hat : opt<9.5 ? 1.0-hat :
      opt<10.5 ? float(style==2.0) : opt<11.5 ? float(style!=2.0) :
      opt<12.5 ? float(detail==1.0 || detail==3.0) : opt<13.5 ? float(detail==2.0 || detail==5.0) :
      opt<14.5 ? float(style==2.0) : opt<15.5 ? float(style!=0.0) :
      opt<16.5 ? 1.0-hat : opt<17.5 ? float(style!=1.0) : 1.0;
    float bw=shape.x>0.0 ? shape.x : 0.92+0.28*h2*h2;                                                                              // (stout or slight)
    vec3 p=bp, n=hn; float part=aPS.x;
    if(show<0.5) p=vec3(0.0,26.0,0.0);
    if(part<4.5 || part>5.5){ p.x*=bw; p.z*=1.0+(bw-1.0)*0.6; }
    if((part>0.5 && part<2.5) || (part>5.5 && part<7.5)){                                                  // a leg: the knee, then the hip
      bool lf=part<1.5 || part<6.5 && part>5.5; float a=lf?legL:legR, k=lf?knL:knR;
      if(part>5.5){ p.y-=10.5; p.yz=acwR(p.yz,k); n.yz=acwR(n.yz,k); p.y+=10.5; }
      p.y-=19.0; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.y+=19.0; }
    else if((part>2.5 && part<4.5) || (part>7.5 && part<9.5)){                                             // an arm: the elbow, then the shoulder
      bool lf=part<3.5 || part<8.5 && part>7.5; float a=lf?armL:armR, z=lf?armZL:armZR, e=lf?elL:elR, ez=lf?0.0:elZR, sx=(lf?-5.6:5.6)*bw;
      if(opt>=20.0||opt==15.0||opt==3.0)sx=sign(sx)*(opt==21.0?5.04:4.42)*bw;
      if(part>7.5){ p.y-=24.8; p.x-=sx; p.xy=acwR(p.xy,ez); n.xy=acwR(n.xy,ez); p.yz=acwR(p.yz,e); n.yz=acwR(n.yz,e); p.x+=sx; p.y+=24.8; }
      p.y-=31.5; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.x-=sx; p.xy=acwR(p.xy,z); n.xy=acwR(n.xy,z); p.x+=sx; p.y+=31.5; }
    else if(part>4.5 && part<5.5){
      if(shape.x>0.0){
        p.x*=1.0+(shape.x-1.0)*.52;
        float base=(opt>=8.0||worn>0.5)?37.45:33.5;
        p.y=base+(p.y-base)*(.5+.5*shape.y);
      }
      if(aHr.w==uSpeaker.x){
        headP+=uSpeaker.y;
        if(aPS.y==10.0 || aPS.y==11.0) p.y+=(bp.y-(opt==18.0?35.89:35.55))*uSpeaker.z*5.0;
      }
      float pivot=(opt>=8.0||worn>0.5)?35.54:33.5;
      p.y-=pivot; p.yz=acwR(p.yz,headP); n.yz=acwR(n.yz,headP); p.xz=acwR(p.xz,-headY); n.xz=acwR(n.xz,-headY); p.xy=acwR(p.xy,hroll); n.xy=acwR(n.xy,hroll); p.y+=pivot; }
    else if(part>9.5){                                                                                     // a skirt: over the knees when she sits; it sways as she walks
      float k=lap*smoothstep(-3.0,3.0,p.z)*clamp((19.6-p.y)/3.0,0.0,1.0), a=0.5*(legL+legR)*k;
      p.z*=1.0-0.5*k; p.y-=19.0; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.y+=19.0;
      // (the thighs carry the cloth: the one in front pushes the front of the skirt out, the one behind pushes the back, each
      //  on its own side, so a knee never comes through the cloth on a long stride)
      { float h=max(0.0,19.0-p.y), dz=-h*sin(mix(legL,legR,smoothstep(-2.4,2.4,p.x)));
        p.z+=(1.0-lap)*0.8*mix(min(dz,0.0),max(dz,0.0),smoothstep(-1.2,1.2,p.z)); }
      p.x+=walk*sin(wph)*0.3*max(0.0,19.0-p.y)/9.0; }
    // the trunk: how much of it a part follows (the pelvis hardly, the shoulders, arms and head wholly)
    { bool arm=(part>2.5 && part<4.5) || (part>7.5 && part<9.5), head=part>4.5 && part<5.5; float act=1.0-lie;
      float up=(arm||head) ? 1.0 : part<0.5 ? smoothstep(19.5,30.5,p.y) : 0.0;
      if(part<0.5) p.z*=1.0+swell*smoothstep(22.5,28.5,p.y)*(1.0-smoothstep(31.0,33.6,p.y));
      p.y+=act*(rise*up+shrug*(arm ? 1.0 : head ? 0.25 : part<0.5 ? 0.55*smoothstep(27.5,33.0,p.y) : 0.0));
      float tw=act*(head ? 0.35*twist : part<0.5 ? mix(hipTw,twist,up) : arm ? twist : part>9.5 ? hipTw : 0.0);
      p.xz=acwR(p.xz,tw); n.xz=acwR(n.xz,tw);
      float rl=roll*up*act; p.y-=24.0; p.xy=acwR(p.xy,rl); n.xy=acwR(n.xy,rl); p.y+=24.0;
      float ln=lean*up*act; p.y-=19.5; p.yz=acwR(p.yz,ln); n.yz=acwR(n.yz,ln); p.y+=19.5;
      p.x+=sway*act*clamp(p.y/19.0,0.0,1.0); }
    p.y+=bodyY; vGd=lie>0.5 ? 1.0 : clamp(p.y/14.0,0.0,1.0);
    if(lie>0.5){ p.yz=vec2(p.z, -p.y); n.yz=vec2(n.z,-n.y); p.y+=3.0; }
    p*=aSk.w;   // Lens avoidance moves people sideways. Never scale them with camera distance.
    p.xz=acwR(p.xz,-hd); n.xz=acwR(n.xz,-hd);
    bp=p+wp0; hn=n;
    // the colour: by its slot; the face's marks give way to plain skin with distance, as a painter leaves them out
    float sl=aPS.y, fd=smoothstep(190.0,380.0,cd); vec3 sk=aSk.rgb, c=sk;
    if(sl<0.5) c=sk; else if(sl<1.5) c=aC1; else if(sl<2.5) c=aC2; else if(sl<3.5) c=aC3; else if(sl<4.5) c=vec3(0.03,0.025,0.03);
    else if(sl<5.5) c=aC2*0.6+vec3(0.15,0.02,0.02); else if(sl<6.5) c=aC1; else if(sl<7.5) c=${bwG3(0xf4eee2)}; else if(sl<8.5) c=aHr.rgb;
    else if(sl<9.5) c=mix(vec3(0.035,0.025,0.04),sk,fd); else if(sl<10.5) c=mix(sk*vec3(0.66,0.44,0.42),sk,fd); else if(sl<11.5) c=mix(vec3(0.4,0.035,0.05),sk,fd*0.7);
    else if(sl<12.5) c=aC3*0.42+vec3(0.012); else if(sl<13.5) c=${bwG3(0x2c3a6b)}; else if(sl<14.5)c=vec3(0.72,0.86,1.0); else c=aC1*.48+vec3(.008);
    if(opt==20.0 && sl<0.5 && (part==8.0||part==9.0) && style==0.0)c=${bwG3(0xfff4d9)};
    vPC=vec4(c, (sl>5.5 && sl<6.5) ? 1.0 : sl>13.5 && sl<14.5 ? 2.0 : 0.0);   // (14: a telephone's screen, lit)
    if(opt==18.0 && aHr.w==uFaceId)vPC.a=-1.;
  }`;
  // the shadow on the ground under each one (none under a swimmer, or one up on a seat)
  const PPL_SDECL=`attribute vec4 aPose; attribute vec4 aMove; attribute vec4 aSk; attribute vec2 aOff; attribute vec4 aAct; attribute vec3 aAim; varying float vR;
  `+PPL_WHERE;
  const PPL_SVTX=`{
    float hd; vec2 pos=pplWhere(hd); float pose=aMove.w, ph=aMove.z;
    vec3 wp0=vec3(pos.x, aPose.w, pos.y);
    float lie=step(5.5,pose)*step(pose,6.5), gsit=step(6.5,pose), hide=step(1.5,pose)*step(pose,2.5)+step(3.5,pose)*step(pose,4.5);
    float jump=step(4.5,pose)*step(pose,5.5)*abs(sin(uT*5.0+ph*31.0));
    vec3 p=bp; vR=length(bp.xz);
    p.x*=5.4*(1.0-0.35*jump); p.z*=(4.6+gsit*3.0+lie*15.0)*(1.0-0.35*jump); p.z+=gsit*4.0-lie*18.0;
    p*=aSk.w*(1.0-hide);
    p.xz=acwR(p.xz,-hd); p.xz-=normalize(BW_LV.xz+vec2(1e-4))*2.4*aSk.w*(1.0-hide);
    p.y=0.3; bp=p+wp0; hn=vec3(0.0,1.0,0.0);
  }`;
  function pplMats(){
    if(PPL.mf) return;
    // (three.js gives a plain material no camera position, so the people carry their own: the lens's place, set each frame)
    PPL.u={ uFaceId:{value:0}, uFaceMix:{value:0}, uSpeaker:{value:new T.Vector3()}, uTalk:{value:0}, uBird:{value:new T.Vector4(0,0,0,0)}, cameraPosition:{value:new T.Vector3()} };
    PPL.mf=mat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), fdecl:'varying vec4 vPC; varying float vGd;\n'+PPL_COVERAGE,
      frag:PPL_FACE_MASK+`{ vec3 c=vPC.rgb; float scr=step(1.5,vPC.a); c=mix(c, ${bwG3(BW.CREAM)}, max(0.,vPC.a)*(1.0-scr)*step(0.5,fract(vSW.y/2.6))); c*=mix(0.84,1.0,smoothstep(0.0,1.0,vGd)); c*=mix(vec3(1.0), mix(vec3(0.74,0.64,0.6), vec3(1.6), scr), uNight); diffuseColor.rgb=c; }`});   // (darker toward the feet; at night under the lamps, warm and lower)
    PPL.mi=inkMat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), inkW:0.85, ink:0.0021, inkMax:3.0, inkMin:0.11});
    PPL.ms=mat({key:'pplsh', uniforms:PPL.u, vdecl:PPL_SDECL, vtx:PPL_SVTX, cel:false, transparent:true, depthWrite:false, fdecl:'varying float vR;\n',
      frag:`diffuseColor=vec4(${bwG3(0x2a2040)}, (1.0-smoothstep(0.3,1.0,vR))*0.4*(1.0-0.6*uNight));`});
    PPL.ms.polygonOffset=true; PPL.ms.polygonOffsetFactor=-2; PPL.ms.polygonOffsetUnits=-2;
  }
  const SKIN=[0xf2cca6,0xe8b890,0xd8a27c,0xb87e5a,0x8a5a3e,0x6a432e];
  // (today: the town as the census has it now, about a third Black, a third Hispanic, one in six Asian and one in five white; a
  //  skin tone is not who anybody is, so this is only a painter's mix, a little of every tone in about those shares: HISTORY.md)
  const SKIN_NOW=[0xf2cca6,0xeec4a0,0xe8b890,0xf0c8a8, 0xe8c49a,0xdcb48a,0xe0ba90, 0xd8a27c,0xc89068,0xb87e5a,0xcc9a70,0xbe8660,0xd4a078,
    0x8a5a3e,0x6a432e,0x7a4e34,0x5a3826,0x9a6a48,0x744a32,0x60402c];
  const DRESS=[0xf0b8a8,0xb8dcc4,0xc8b8e0,0xf6eee0,0xa8c8e8,0xf2d88a,0xe89898,0xf3e3c0,0x9fd8bc];
  const SUIT=[0xf3e3c0,0xe8dcc8,0x2c3a6b,0x6a6a7a,0x8a6a4a,0xf6eee0,0x4a5a7a,0xc8b8a0];
  const TROU=[0xf6eee0,0xe8dcc8,0x6a6a7a,0x2c3a6b,0x8a7a6a,0xf3e3c0];
  const CLOCHE=[0x2c3a6b,0xd6452f,0x141016,0xf3e3c0,0x7a5a8a,0x1d5f63,0xe6a83a];
  const SUITB=[0x1c2448,0x141016,0xa3301f,0x1d5f63,0x2c3a6b];
  // one record per person; the kind picks the mesh
  function person(kind, x, z, hd, y, L, sp, pose, o){
    o=o||{}; if(NOW() && NOW_KIND[kind]) kind=NOW_KIND[kind]();   // (today's crowd: the same places, today's clothes)
    const r={kind, x, z, hd, y, L:L||0, sp:sp||0, ph:o.ph!=null?o.ph:rnd(), pose:pose||0, sc:o.sc||R1(0.94,1.06)*((kind==='kid'||kind==='nkid')?0.62:1), say:o.say||null, off:o.off||[0,0]};
    const C=(h)=>{ const q=bwLin(h); return [q.r,q.g,q.b]; };
    if(kind.charAt(0)==='n') personColsNow(r, kind, o, C);
    else if(kind==='woman'){ r.c1=C(o.c1||PICK(DRESS)); r.c2=C(0xe8c8a8); r.c3=C(o.c3||PICK(CLOCHE)); }
    else if(kind==='bather'){ r.c1=C(PICK(SUITB)); r.c2=C(PICK(SUITB)); r.c3=C(PICK([0xd6452f,0xf6eee0,0xe6a83a,0x2f9a92,0x141016])); }
    else if(kind==='guard'){ r.c1=C(0xd6452f); r.c2=C(0xd6452f); r.c3=C(0xf6eee0); }
    else if(kind==='kid'){ r.c1=C(PICK([0xf6eee0,0xf6eee0,0xa8c8e8,0xf0b8a8])); r.c2=C(PICK([0x2c3a6b,0xf6eee0,0x6a6a7a])); r.c3=C(0xf6eee0); }
    else { r.c1=C(o.c1||PICK(SUIT)); r.c2=C(o.c2||PICK(TROU)); r.c3=C(o.c3||(rnd()<0.72?0xe8c878:PICK([0x6a6a7a,0x8a6a4a,0x3a3440]))); }
    r.sk=C(PICK(TODAY()?SKIN_NOW:SKIN)); r.hr=pplHairOf(r, C);
    // (today about half of those standing, strolling or sitting have the telephone up in front of them, reading it; drawn by their own
    //  number, so nobody moves)
    if(TODAY() && PHONE_KINDS.has(r.kind) && (r.pose<=2 || r.pose===7) && Math.abs(Math.sin(r.ph*91.17+r.x*0.0031)*43758.5453)%1<0.48) r.phone=1;
    PPL.rec.push(r); return r;
  }
  // hair: worn under the hat, or for today's crowd often the colour already chosen; otherwise from the person's own number
  // (no new draw from the shuffle, so everyone stands where they stood)
  const HAIR=[0x1c1410,0x2e2018,0x4a3020,0x6e4626,0x9a6a3a,0xc8a060,0x8a3a1e,0x8e8a8a];
  function pplHairOf(r, C){
    if(r.kind==='nteeh'||r.kind==='ntank'||r.kind==='ntrunks'||r.kind==='nbikini'||r.kind==='nleg') return r.c3;
    const h=Math.abs(Math.sin(r.ph*12.9898+r.x*0.00731)*43758.5453)%1;
    if(r.kind==='nsen'||r.kind==='nsenw') return C([0xb8b4b0,0xd8d4cc,0x9a968e,0xeae6de,0x7a7068][Math.floor(h*5)]);   // (the bus crowd of 1989: grey, or white)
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
  function pplPos(r, out){ let x=r.x, z=r.z, hd=r.hd; const a=r.act;
    const tw=a ? W.t-a.dl-clamp(W.t-a.t0,0,a.t1-a.t0) : W.t;
    if(r.L>0.5){ const d=tw*r.sp+r.ph*r.L*2, u=((d%(2*r.L))+2*r.L)%(2*r.L), s=u<r.L?u:2*r.L-u; x=r.x+Math.sin(r.hd)*s; z=r.z+Math.cos(r.hd)*s; if(u>=r.L) hd+=Math.PI; }
    if(r.off[0]||r.off[1]){ const sx=Math.sin(hd), cz=Math.cos(hd); x+=sx*r.off[0]+cz*r.off[1]; z+=cz*r.off[0]-sx*r.off[1]; }
    if(r.pose===4){ x+=Math.sin(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; z+=Math.cos(r.hd)*Math.sin(W.t*0.15+r.ph*50)*24; }
    if(a && a.sp>0){ const dx=a.ax-x, dz=a.az-z, dl=Math.hypot(dx,dz); if(dl>0.5){ const go=Math.min(dl, a.sp*Math.max(0,W.t-a.t0)), back=1-sm(a.t1, a.t1+Math.max(1.6,dl/28), W.t); x+=dx/dl*go*back; z+=dz/dl*go*back; } }
    out.x=x; out.z=z; out.hd=hd; out.y=r.y+(r.pose===2?-16.5:r.pose===4?-27:r.pose===6?-34:r.pose===7?-15.3:0)*r.sc; return out; }
  // the crowd, placed
  function buildPeople(){
    const Q=W.quality, A=MAP, Y=A.DECK_Y, K=()=>{ const q=rnd(); return q<0.45?'man':q<0.9?'woman':'kid'; };
    const D=TODAY() ? 0.74 : Y89() ? 1.1 : 1;   // (fewer on the boards today than at the 1989 peak: HISTORY.md)
    // (a beat that stays on its own ground: along the heading from where they start, never past lo or hi)
    const fitX=(x,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.sin(e)>0 ? hi-x : x-lo)), fitZ=(z,e,L,lo,hi)=>Math.max(0, Math.min(L, Math.cos(e)>0 ? hi-z : z-lo));
    // the boardwalk: strollers both ways, idlers at the rail, sitters on the benches
    for(let i=0;i<1300*Q*D;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80), z=R1(30,268), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(240,1600),A.BW_X0+40,A.BW_X1-40);
      const r=person(K(), x, z, e, Y, L, R1(13,22), 1); r.where='bw'; }
    for(let i=0;i<260*Q*D;i++){ const x=R1(A.BW_X0+80, A.BW_X1-80); if(onPier(x,A.BW_Z1+5)) continue; const r=person(K(), x, A.BW_Z1-R1(14,24), R1(-0.5,0.5), Y, 0, 0, rnd()<0.08?3:0); r.where='rail'; }
    for(const [bx,bz] of W.benches){ if(rnd()<0.3) continue; for(const dx of [-11,11]) if(rnd()<0.75){ const r=person(K(), bx+dx, bz+2, 0, Y+9, 0, 0, 2); r.where='bench'; } }
    // the rolling chairs: a wicker chair for two, pushed along the boards; its riders sit in it and go where it goes
    W.chairs=[]; for(let i=0;i<70*Q;i++){ const x=R1(A.BW_X0+200, A.BW_X1-200), z=R1(70,230), e=rnd()<0.5?Math.PI/2:-Math.PI/2, L=fitX(x,e,R1(600,2400),A.BW_X0+60,A.BW_X1-60), sp=R1(16,22), ph=rnd();
      W.chairs.push({x, z, hd:e, L, sp, ph}); const pu=person('man', x, z, e, Y, L, sp, 1, {ph, c1:0x2c3a6b, c2:0x2c3a6b, c3:0x2c3a6b}); pu.where='chair';
      for(const s of [-5,5]){ const r=person(rnd()<0.5?'woman':'man', x, z, e, Y+17, L, sp, 2, {ph, off:[24,s]}); r.where='chair'; } }
    // the beach: under the umbrellas, on the blankets, in the sun; children at play; walkers by the water; bathers in the surf
    for(const [ux,uy,uz] of W.umbrellas){ const n=RI(0,3); for(let k=0;k<n;k++){ const a=R1(0,6.28), d=R1(8,30), x=ux+Math.cos(a)*d, z=uz+Math.sin(a)*d, q=rnd();
      const kind=q<0.4?'bather':q<0.75?'woman':q<0.9?'man':'kid', pose=kind==='kid'?5:(rnd()<0.6?2:rnd()<0.5?6:0);
      const r=person(kind, x, z, R1(-0.6,0.6), sandY(x,z), 0, 0, pose===2?7:pose); r.where='beach'; } }
    for(let i=0;i<320*Q*D;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=R1(sz-60, sz+180), y=Math.max(-12, sandY(x,z));
      const r=person(rnd()<0.85?'bather':'kid', x, z, R1(-1,1)+(rnd()<0.5?0:Math.PI), y, 0, 0, z>sz+50?4:(rnd()<0.4?5:0)); r.where='surf'; }
    for(let i=0;i<180*Q*D;i++){ const x=R1(A.BW_X0+300, A.BW_X1-300); if(onPier(x,600)) continue; const sz=shoreZ(x), z=sz-R1(10,60), e=rnd()<0.5?Math.PI/2:-Math.PI/2;
      const r=person(rnd()<0.5?'bather':K(), x, z, e, sandY(x,z), R1(120,320), R1(10,16), 1); r.where='shore'; }
    for(const [gx,gy,gz] of W.guards){ const r=person('guard', gx, gz, 0, gy+71, 0, 0, 2); r.where='guard'; r.say='guard'; const r2=person('guard', gx+70, gz+30, 0.3, gy, 0, 0, 0); r2.where='guard'; r2.say='guard'; }
    // the piers: strollers out and back; the grandstand at the diving horse; anglers at the end of the Ocean Pier
    for(const p of PIERS){ for(let i=0;i<(p.z1-A.BW_Z1)/9*Q;i++){ const x=p.x+R1(-p.w/2+30, p.w/2-30), z=R1(A.BW_Z1+20, p.z1-120), e=rnd()<0.5?0:Math.PI;
      const r=person(K(), x, z, e, Y, fitZ(z,e,R1(150,700),A.BW_Z1+10,p.z1-40), R1(12,20), 1); r.where='pier'; } }
    if(!NOW()){ const p=PIER('grand'); for(let row=0;row<3;row++) for(let i=0;i<26;i++){ if(rnd()<0.18) continue; const r=person(K(), p.x-150+i*12, 2490-row*30, 0, Y+9.5+row*12, 0, 0, 2); r.where='stand'; r.say='horse'; } }
    if(W.anglers){ const [ax,az]=W.anglers, p=PIER('wheel'); for(let i=0;i<18;i++){ const x=ax+R1(-p.w/2+20,p.w/2-20), r=person('man', x, az+R1(-10,20), R1(-0.3,0.3), Y, 0, 0, 0, {c1:PICK([0x8a6a4a,0x6a6a7a,0x3d5a6a]), c3:0x6a6a7a}); r.where='angler'; r.say='angler'; } }
    // the town: along the sidewalks of the avenues and up the streets
    for(let i=0;i<520*Q*(TODAY()?0.85:1);i++){ const q=rnd(); let x, z, e, L;
      if(q<0.7){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]); x=R1(A.X0+900, A.INLET_X-400); z=av+(rnd()<0.5?-1:1)*(A.AVE_W/2+14); e=rnd()<0.5?Math.PI/2:-Math.PI/2; L=fitX(x,e,R1(200,900),A.X0+500,A.INLET_X-200); }
      else { const k=RI(Math.floor((A.X0+900)/A.STREET), Math.floor((A.INLET_X-400)/A.STREET)); x=k*A.STREET+(rnd()<0.5?-1:1)*56; z=R1(A.ARCTIC, -190); e=rnd()<0.5?0:Math.PI; L=fitZ(z,e,R1(150,500),A.ARCTIC-200,-170); }
      const r=person(K(), x, z, e, A.TOWN_Y, L, R1(12,20), 1); r.where='town'; }
    if(Y29()) people29();   // (late October 1929: a third of them, in coats, and newsboys: g4c_29)
    else if(W.era==='1927') workers27();   // (the men on the hall's building site: g4d_site27)
    // the meshes: one per kind per stretch of the shore, each with its own bounds so what is out of sight is not drawn
    pplMats(); const by=new Map(); let speakerId=0;
    for(const r of PPL.rec){ const k=r.kind+':'+Math.floor(r.x/2600); let a=by.get(k); if(!a){ a=[]; by.set(k,a); } a.push(r); }
    const geos={}, hulls={}, fines={}, fineHulls={}; for(const kind of new Set(PPL.rec.map(r=>r.kind))){ geos[kind]=personGeo(kind); hulls[kind]=hanaHullGeo(personGeo(kind, true));
      fines[kind]=personGeo(kind, false, true); fineHulls[kind]=hanaHullGeo(personGeo(kind, true, true)); }
    for(const [k,list] of by){ const kind=k.split(':')[0], base=geos[kind], g=new T.InstancedBufferGeometry(); g.index=base.index;
      for(const a of ['position','normal','aPS']) g.setAttribute(a, base.getAttribute(a));
      const n=list.length, Of=new Float32Array(n*4), Po=new Float32Array(n*4), Mo=new Float32Array(n*4), c1=new Float32Array(n*3), c2=new Float32Array(n*3), c3=new Float32Array(n*3), sk=new Float32Array(n*4), hr=new Float32Array(n*4), Ac=new Float32Array(n*4), Am=new Float32Array(n*3);
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,r.sp,r.ph,r.pose+(r.phone?0.25:0)],i*4); c1.set(r.c1,i*3); c2.set(r.c2,i*3); c3.set(r.c3,i*3); hr.set(r.hr,i*4); hr[i*4+3]=r.speakerId=++speakerId;
        if(r.kind!=='kid' && r.kind!=='nkid'){
          const a=r.look=acCasting.look(r);
          Of[4*i+2]=a.size+128*a.style; Of[4*i+3]=a.face+128*a.detail;
        }
        sk.set([r.sk[0],r.sk[1],r.sk[2],r.sc],i*4); Of.set(r.off,i*4);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:0, ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:0;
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
      const near=[fines[kind],fineHulls[kind]].map(b=>{ const f=new T.InstancedBufferGeometry(); f.index=b.index;
        for(const a of ['position','normal','aPS']) f.setAttribute(a, b.getAttribute(a)); f.instanceCount=0; f.boundingSphere=g.boundingSphere.clone(); return f; });
      crowdView.bind(list,g,hg,near[0],near[1]);
      const h=new T.Mesh(hg, PPL.mi); h.name=m.name+'-ink'; add(h); PPL.meshes.push(m,h);
      const nf=new T.Mesh(near[0], PPL.mf), ni=new T.Mesh(near[1], PPL.mi); nf.name=m.name+'-near'; ni.name=m.name+'-near-ink'; add(nf); add(ni); PPL.meshes.push(nf,ni); }
    // their shadows on the ground: one soft patch each, a mesh to a stretch of the shore
    const disc=new T.CircleGeometry(1, W.quality<0.8?8:12).rotateX(-Math.PI/2), byX=new Map();
    for(const r of PPL.rec){ if(r.pose===2 || r.pose===4) continue; const k=Math.floor(r.x/2600); let a=byX.get(k); if(!a){ a=[]; byX.set(k,a); } a.push(r); }
    for(const [k,list] of byX){ const n=list.length, g=new T.InstancedBufferGeometry(); g.index=disc.index; g.setAttribute('position', disc.getAttribute('position'));
      const Po=new Float32Array(n*4), Mo=new Float32Array(n*4), sk=new Float32Array(n*4), Of=new Float32Array(n*2), Ac=new Float32Array(n*4), Am=new Float32Array(n*3); let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,r.sp,r.ph,r.pose],i*4); sk.set([0,0,0,r.sc],i*4); Of.set(r.off,i*2);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:0, ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:0;
        x0=Math.min(x0,r.x-ex-40); x1=Math.max(x1,r.x+ex+40); z0=Math.min(z0,r.z-ez-40); z1=Math.max(z1,r.z+ez+40); y0=Math.min(y0,r.y-5); y1=Math.max(y1,r.y+5); });
      g.setAttribute('aPose', new T.InstancedBufferAttribute(Po,4)); g.setAttribute('aMove', new T.InstancedBufferAttribute(Mo,4)); g.setAttribute('aSk', new T.InstancedBufferAttribute(sk,4)); g.setAttribute('aOff', new T.InstancedBufferAttribute(Of,2));
      g.setAttribute('aAct', new T.InstancedBufferAttribute(Ac,4)); g.setAttribute('aAim', new T.InstancedBufferAttribute(Am,3)); list.forEach((r,i)=>{ r.sA=g; r.si=i; });
      g.instanceCount=n; g.boundingSphere=new T.Sphere(new T.Vector3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2), Math.hypot(x1-x0,y1-y0,z1-z0)/2+60);
      const m=new T.Mesh(g, PPL.ms); m.name='acw-pplsh-'+k; m.renderOrder=-1; add(m); PPL.meshes.push(m); }
    W.stats.people=PPL.rec.length;
  }
  // Keep the placement and action records in their original order. Copy only
  // visible rows into the draw buffers, shared by the colour and ink passes.
  // Whoever is near the lens goes to the fine figure's buffers instead (and
  // stays there until a little farther off, so no one flickers at the border).
  const crowdView=(()=>{
    const batches=[],frustum=new T.Frustum(),vp=new T.Matrix4(),sphere=new T.Sphere(),p={};
    const NEAR=190, FAR=225;
    function bind(list,fill,ink,nearFill,nearInk){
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
        copies.push(c);
      }
      for(const q of list)q.gA=source;
      batches.push({list,fill,ink,nearFill,nearInk,copies,ids:new Int32Array(list.length).fill(-1),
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
      for(const {list,fill,ink,nearFill,nearInk,copies,ids,nearIds,fine} of batches){
        let n=0,nn=0,changed=false,nearChanged=false;
        for(let i=0;i<list.length;i++){
          const q=list[i];
          pplPos(q,p);
          sphere.center.set(p.x,p.y+21*q.sc,p.z);
          // Both lens and bird separation, the full figure and gesture reach.
          sphere.radius=60+38*q.sc;
          if(!frustum.intersectsSphere(sphere))continue;
          if(nearFill){
            const d=Math.hypot(p.x-cx,p.y+21*q.sc-cy,p.z-cz);
            fine[i]=d<(fine[i]?FAR:NEAR)&&nn<nearIds.length?1:0;
            if(fine[i]){ if(nearIds[nn]!==i){nearIds[nn]=i;nearChanged=true} nn++; continue; }
          }
          if(ids[n]!==i){ids[n]=i;changed=true}
          n++;
        }
        fill.instanceCount=ink.instanceCount=n;
        upload(copies,'dst',ids,n,changed);
        if(nearFill){
          nearFill.instanceCount=nearInk.instanceCount=nn;
          upload(copies,'near',nearIds,nn,nearChanged);
        }
      }
    }
    return {bind,tick,clear(){batches.length=0},get near(){let n=0;for(const b of batches)if(b.nearFill)n+=b.nearFill.instanceCount;return n}};
  })();
  // the rolling chairs themselves (wicker, a hood, two wheels and a push bar), moved along with the people in them
  function buildChairs(){
    if(!W.chairs || !W.chairs.length) return;
    const g=bwMerge([{g:new T.BoxGeometry(22,12,14), m:bwM(0,14,0,1), c:0xd8b070}, {g:new T.BoxGeometry(22,22,3), m:bwM(0,25,-7,1), c:0xd8b070},
      {g:new T.SphereGeometry(12,10,6,0,Math.PI,0,Math.PI/2), m:bwM(0,36,-4,1,1,1,0,Math.PI/2,0), c:0x2c3a6b},
      {g:new T.CylinderGeometry(9,9,2,12), m:bwM(-12,9,0,1,1,1,0,0,Math.PI/2), c:0x3a3440}, {g:new T.CylinderGeometry(9,9,2,12), m:bwM(12,9,0,1,1,1,0,0,Math.PI/2), c:0x3a3440},
      {g:new T.CylinderGeometry(4,4,2,8), m:bwM(0,4,12,1,1,1,0,0,Math.PI/2), c:0x3a3440}, {g:new T.BoxGeometry(18,2,2), m:bwM(0,26,-16,1), c:0x6a4a30}]);
    const list=W.chairs.map(c=>({x:c.x, y:MAP.DECK_Y, z:c.z, s:1, ry:c.hd, c:0xffffff}));
    W.chairB=batch(g, list, {key:'chair', noCull:true, noChunk:true});
    W.anim.push(()=>{ const d=new T.Object3D(), B=W.chairB; W.chairs.forEach((c,i)=>{ const u=((W.t*c.sp+c.ph*c.L*2)%(2*c.L)+2*c.L)%(2*c.L), s=u<c.L?u:2*c.L-u, hd=c.hd+(u>=c.L?Math.PI:0);
        d.position.set(c.x+Math.sin(c.hd)*s+Math.sin(hd)*20, MAP.DECK_Y, c.z+Math.cos(c.hd)*s+Math.cos(hd)*20); d.rotation.set(0,hd,0); d.updateMatrix(); B.m.setMatrixAt(i,d.matrix); c.px=d.position.x; c.pz=d.position.z; }); B.m.instanceMatrix.needsUpdate=true; });
  }
