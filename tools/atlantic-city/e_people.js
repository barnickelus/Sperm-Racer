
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
  // Some things are carried by some and not others (aPS.z): 1 a straw hat, 2 a felt one, 3 a handbag, 4 pearls, 5 a
  // walking stick, 6 a backpack, 7 dark glasses. The page picks by the person's own number, so nobody's place changes.
  function personGeo(kind, hull){
    const lo=W.quality<0.8, parts=[]; let G=null;
    const put=(g,m,part,slot,o)=>{ if(hull && o.nh){ g.dispose(); return; } parts.push({g, m:G?G.clone().multiply(m):m, part, slot, opt:o.opt||0}); };
    const F={
      // a group of parts placed together (a hat tipped, a child's bigger head): set, then clear with F.at()
      at:(x,y,z,rx,s)=>{ G=x==null?null:bwM(x,y,z,s||1,s||1,s||1,rx||0,0,0); },
      box:(w,h,d,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.BoxGeometry(w,h,d), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      sph:(r,x,y,z,part,slot,o)=>{ o=o||{}; const w=o.w||(lo?6:8), h=o.h||(lo?4:6);
        put(new T.SphereGeometry(r, lo?Math.max(4,w-2):w, lo?Math.max(3,h-1):h, o.p0||0, o.pl||Math.PI*2, 0, o.tl||Math.PI), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      // a limb, a column, a brim: radius r1 at the top (y1), r2 at the bottom (y2); open-ended unless closed (a joint hides the ends)
      lim:(r1,r2,y1,y2,x,z,part,slot,o)=>{ o=o||{}; const s=o.seg||6; put(new T.CylinderGeometry(r1,r2,y1-y2,(lo&&s>5)?Math.max(5,s-(s>8?3:1)):s,1,!o.closed), bwM(x,(y1+y2)/2,z,o.sx||1,1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      dot:(r,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.CircleGeometry(r,6), bwM(x,y,z,1,o.sy||1,1,o.rx||0,0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      pl:(w,h,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.PlaneGeometry(w,h), bwM(x,y,z,1,1,1,o.rx||0,o.ry||0,o.rz||0), part, slot, Object.assign({nh:1},o)); },
      tor:(R,t,x,y,z,part,slot,o)=>{ o=o||{}; put(new T.TorusGeometry(R,t,3,o.ts||(lo?5:7),o.arc||Math.PI*2), bwM(x,y,z,o.sx||1,o.sy||1,o.sz||1,o.rx||0,o.ry||0,o.rz||0), part, slot, o); },
      // a turned form, bottom to top ([radius, y]), flattened front to back; cut to the part between y0 and y1
      lathe:(pts,part,slot,o)=>{ o=o||{}; let q=pts;
        if(o.y0!=null || o.y1!=null){ const y0=o.y0!=null?o.y0:-1e9, y1=o.y1!=null?o.y1:1e9, at=(a,b,y)=>{ const t=(y-a[1])/(b[1]-a[1]); return [a[0]+(b[0]-a[0])*t, y]; }; q=[];
          for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[i+1]; if(a[1]>=y0 && a[1]<=y1) q.push(a); if(b){ if(a[1]<y0 && b[1]>y0) q.push(at(a,b,y0)); if(a[1]<y1 && b[1]>y1) q.push(at(a,b,y1)); } }
          if(!o.open){ if(q[0][0]>0) q.unshift([0,q[0][1]-0.05]); if(q[q.length-1][0]>0) q.push([0,q[q.length-1][1]+0.05]); } }
        put(new T.LatheGeometry(q.map(v=>new T.Vector2(v[0]*(o.grow||1),v[1])), o.seg||(lo?6:8)), bwM(o.x||0,0,o.z||0,o.sx||1.1,1,o.sz||0.74), part, slot, o); } };
    if(kind.charAt(0)==='n') personPartsNow(kind, F); else person1927(kind, F);
    // one indexed geometry: position, normal, and per vertex the part, the colour slot and what it hangs on
    let nv=0, ni=0; for(const p of parts){ p.g.applyMatrix4(p.m); nv+=p.g.attributes.position.count; ni+=p.g.index.count; }
    const P=new Float32Array(nv*3), N=new Float32Array(nv*3), A=new Float32Array(nv*3), I=new Uint16Array(ni); let o=0, oi=0;
    for(const p of parts){ const g=p.g, c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3);
      for(let i=0;i<c;i++){ A[(o+i)*3]=p.part; A[(o+i)*3+1]=p.slot; A[(o+i)*3+2]=p.opt; } const ix=g.index.array; for(let i=0;i<ix.length;i++) I[oi+i]=ix[i]+o; o+=c; oi+=ix.length; g.dispose(); }
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('aPS',new T.BufferAttribute(A,3)); g.setIndex(new T.BufferAttribute(I,1));
    return g;
  }
  // the turned forms of the body: a man's chest, a woman's, a skirt to the knee
  const TORSO_M=[[0,16.9],[4.05,17.0],[3.8,21.5],[4.5,28.6],[4.4,30.8],[3.2,32.3],[1.5,33.0],[0,33.1]];
  const TORSO_F=[[0,17.4],[3.95,17.5],[3.7,21.5],[4.2,27.9],[3.95,30.4],[3.0,31.9],[1.45,32.7],[0,32.8]];
  const SKIRT=[[0,11.2],[5.2,10.2],[4.95,12.6],[4.4,16.4],[4.05,19.4],[0,19.6]];
  // the parts everyone has: legs (to a hem, below it another cloth or skin), shoes or bare feet
  function pplLegs(F, o){ const w=o.w||1, b=o.bag||0;
    for(const s of [-1,1]){ const th=s<0?1:2, sh=s<0?6:7, x=s*(w<0.95?1.9:2.2);
      if(o.hem!=null && o.hem>10){ F.lim(2.4*w+b, 2.3*w+b, 20.6, o.hem, x,0, th, o.thigh); F.lim(2.2*w, 1.85*w, o.hem+0.2, 9.7, x,0, th, o.low); }
      else F.lim(2.4*w+b, 1.9*w+b*0.8, 20.6, 9.7, x,0, th, o.thigh);
      const r1=o.shin1||1.8*w, r2=o.shin2||1.25*w;
      if(o.sock!=null){ F.lim(r1, r2*1.05, 11.5, 4.4, x,0, sh, o.shin); F.lim(r2*1.1, r2*1.0, 4.6, 1.4, x,0, sh, o.sock); }
      else F.lim(r1, r2, 11.5, 1.4, x,0, sh, o.shin);
      if(o.shoe>=0) F.sph(1, x, 1.15, 0.95, sh, o.shoe, {sx:1.5*w+0.12, sy:1.2, sz:2.85*w+0.25, w:6, h:3});
      else F.sph(1, x, 0.75, 0.85, sh, 0, {sx:1.15*w+0.1, sy:0.85, sz:2.4*w+0.2, w:5, h:3}); } }
  // arms: a sleeve to a hem (or none), forearms, hands; a cap at the shoulder
  function pplArms(F, o){ const w=o.w||1;
    for(const s of [-1,1]){ const ua=s<0?3:4, fa=s<0?8:9, x=s*(o.x||5.6);
      F.sph(1.62*w, x-s*0.25, 31.0, 0, ua, o.cap!=null?o.cap:o.up, {w:5, h:3, sy:1.05});
      if(o.hem!=null){ F.lim(1.62*w+(o.loose||0), 1.5*w+(o.loose||0), 31.6, o.hem, x,0, ua, o.up); F.lim(1.38*w, 1.22*w, o.hem+0.2, 24.2, x,0, ua, o.low); }
      else F.lim(1.55*w, 1.3*w, 31.6, 24.2, x,0, ua, o.up);
      F.lim(1.3*w, 1.0*w, 25.5, 19.0, x,0, fa, o.fore);
      if(o.cuff!=null) F.lim(1.08*w, 1.08*w, 19.8, 18.9, x,0, fa, o.cuff, {open:true});
      F.sph(1, x, 17.95, 0.2, fa, 0, {sx:0.82*w+0.1, sy:1.3, sz:0.95, w:5, h:3}); } }
  // the head: an egg, a jaw, a nose and ears; eyes, brows and a mouth that are lost with distance (and have no line)
  function pplHead(F, o){ o=o||{}; const r=o.r||3.55;
    F.sph(r, 0,37.5,0.1, 5,0, {sx:0.93, sy:1.13, w:8, h:6});
    F.sph(r*0.66, 0,35.3,0.85, 5,0, {sx:1.0, sy:0.85, sz:0.95, w:5, h:4});
    F.sph(r*0.17, 0,37.0,r+0.02, 5,0, {sx:0.85, sy:1.45, sz:1.15, w:4, h:3, nh:1});
    for(const s of [-1,1]){ F.sph(r*0.22, s*r*0.92,37.3,-0.1, 5,0, {sx:0.5, sy:1.15, sz:0.85, w:4, h:2, nh:1});
      F.dot(r*0.14, s*r*0.31, 38.0, r*1.005, 5, 7, {sy:.74,rz:s*.1});
      F.dot(r*0.079, s*r*0.31, 38.02, r*1.02, 5, 9, {sy:1.16});
      F.pl(r*.30,.095,s*r*.32,38.25,r*1.025,5,9,{rz:s*.12});
      F.pl(r*0.38, r*0.1, s*r*0.34, 38.9, r*0.93, 5, 8, {rz:-s*0.14, rx:-0.2}); }
    F.pl(r*0.43, r*0.12, 0, 35.55, r*0.98, 5, o.lips?11:10, {rx:0.15}); }
  // hair: a cap over the crown, and round the sides and back to the nape (or to the jaw, or past the shoulders)
  function pplHair(F, o){ o=o||{}; const r=3.72*(o.r||1), wd=o.wide||1, gap=Math.PI*(o.gap||0.9);
    F.sph(r, 0,37.75,-0.12, 5,8, {sx:0.95*wd, sy:1.1, sz:1.02, tl:Math.PI*(o.top||0.34), w:8, h:2});
    F.sph(r, 0,37.75,-0.25, 5,8, {sx:0.97*wd, sy:1.12, sz:1.03, p0:Math.PI/2+gap/2, pl:Math.PI*2-gap, tl:Math.PI*(o.drop||0.6), w:7, h:3});
    if(o.long) F.sph(2.7, 0,33.6,-2.55, 5,8, {sx:1.3*wd, sy:o.long, sz:0.55, w:6, h:4}); }
  function person1927(kind, F){
    const woman=kind==='woman', bather=kind==='bather', kid=kind==='kid', guard=kind==='guard';
    // Optional clothing and face details share the existing instanced draw.
    // 8 hat, 9 bare head, 10 bow, 11 necktie, 12 moustache, 13 glasses,
    // 14 headband, 15 evening sleeves, 16 exposed hair, 17 jacket.
    if(woman || kind==='man'){
      for(const side of [-1,1]){
        F.tor(.81,.075,side*1.09,38,3.77,5,4,{opt:13,nh:1,ts:9});
        if(woman){
          F.sph(.34,side*3.36,35.58,.42,5,7,{opt:16,nh:1,w:4,h:3,sy:1.8});
          F.sph(1.14,side*3.18,37.74,-.28,5,8,{opt:9,sy:1.53,w:5,h:3});
          F.lim(1.51,1.31,31.2,25.7,side*5.3,0,side<0?3:4,1,{opt:15,seg:5});
        }else{
          F.pl(1.05,.31,side*.5,36.14,3.72,5,8,{rz:-side*.26,opt:12});
          F.pl(1.15,4.75,side*1.63,29.52,3.28,0,12,{rz:-side*.28,opt:17,rx:-.11});
          F.pl(1.08,.89,side*.65,30.55,3.64,0,3,{opt:10,rz:side*.14});
        }
      }
      F.pl(.7,.11,0,38.07,3.79,5,4,{opt:13});
    }
    if(woman){
      pplLegs(F, {w:0.8, thigh:2, shin:2, shoe:4});                                                       // stockings, and shoes with a strap
      F.lathe(TORSO_F, 0, 1, {sx:1.05});                                                                  // the dress: a straight bodice
      F.lathe(SKIRT, 10, 1, {sx:1.08, sz:0.86});                                                          // ... a drop waist, a skirt to the knee
      F.lim(4.12,4.18, 19.9, 18.4, 0,0, 0,3, {seg:8, sx:1.08, sz:0.8});                       // the sash at the hip (the hat's colour)
      pplArms(F, {w:0.8, x:5.3, up:0, fore:0, cap:1});
      F.lim(1.42,1.6, 34.6, 32.2, 0,0.1, 0,0);                                                            // the neck
      F.at(0,32.6,0.4, 0.75); F.tor(2.3,0.32, 0,0,0, 0,7, {arc:Math.PI, rx:Math.PI/2, sx:1.1, sy:1.5, opt:4, nh:1}); F.at();   // a long string of pearls
      F.box(1.0,2.4,2.3, -6.1,16.5,0.3, 8,12, {opt:3});                                               // a handbag on her wrist
      pplHead(F, {r:3.4, lips:1});
      pplHair(F, {wide:1.08, drop:0.71, gap:0.74, top:0.3});                                              // bobbed, under the hat
      F.at(0,38.55,-0.05, -0.2); F.sph(4.0, 0,0,0, 5,3, {tl:Math.PI*0.56, sx:0.98, sy:0.97, w:9, h:3, opt:8});   // a cloche, down to the brows
      F.lim(4.18,4.65, 0.15,-0.75, 0,0, 5,3, {seg:10,opt:8}); F.lim(4.06,4.06, 0.95,0.2, 0,0, 5,12, {seg:10, nh:1,opt:8}); F.at();
      F.lim(3.92,4.02,39.76,39.1,0,0,5,3,{seg:10,opt:14});
      F.sph(.8,2.32,39.38,3,5,7,{opt:14,sy:1.24,sz:.4,w:5,h:3});
      F.sph(1.15,-1.56,39.93,2.72,5,8,{opt:9,sy:.84,w:5,h:3});
      return; }
    if(bather || guard){
      pplLegs(F, {w:0.92, thigh:2, hem:16.4, low:0, shin:0, shoe:-1});                                    // the legs of the suit, then bare
      F.lathe([[0,15.9],[4.05,16.0],[4.0,18.6],[3.8,20.8],[0,20.9]], 0, 2, {sx:1.1, sz:0.76});            // the trunks
      F.lathe(TORSO_M, 0, guard?1:6, {y0:16.9, y1:29.4, sx:1.08});                                        // a wool suit (striped, or a lifeguard's red)
      F.lathe(TORSO_M, 0, 0, {y0:29.2, sx:1.08});                                                         // bare shoulders
      for(const s of [-1,1]) F.box(1.1,3.4,7.0, s*2.4,30.6,0, 0, guard?1:6);                             // the straps
      pplArms(F, {up:0, fore:0});
      F.lim(1.42,1.6, 34.6, 32.2, 0,0.1, 0,0);
      pplHead(F, {});
      if(guard){ pplHair(F, {}); F.at(0,40.2,0.2, -0.08); F.lim(3.75,3.95, 1.4,-0.6, 0,0, 5,3, {seg:9, closed:true}); F.box(5.2,0.4,3.4, 0,-0.35,4.6, 5,3, {rx:-0.15}); F.at(); }   // a lifeguard's cap and its peak
      else { F.at(0,37.85,-0.1, -0.5); F.sph(3.95, 0,0,0, 5,3, {tl:Math.PI*0.6, sx:0.98, sy:1.12, sz:1.04, w:8, h:4}); F.at(); }   // a rubber bathing cap, pulled back off the brow
      return; }
    if(kid){
      pplLegs(F, {w:0.95, thigh:2, hem:15.8, low:0, shin:0, sock:7, shoe:4});                            // short trousers, knee socks
      F.lathe(TORSO_M, 0, 1, {sx:1.04, sz:0.8, grow:0.97});                                               // a sailor's blouse
      F.box(6.8,3.6,0.4, 0,30.4,-3.6, 0,13, {rx:0.12});                                                  // the square collar behind
      F.at(0,29.5,3.05, -0.24); F.lim(2.7,0.05,2.3,-2.8, 0,0, 0,13, {seg:3, ry:Math.PI, sz:0.3, closed:true}); F.lim(1.75,0.05,1.9,-1.6, 0,0.12, 0,1, {seg:3, ry:Math.PI, sz:0.3, closed:true}); F.at(); F.box(1.6,0.9,0.6, 0,26.9,3.55, 0,5);   // the collar's V, a knot
      pplArms(F, {up:1, fore:1, cuff:13});
      F.lim(1.42,1.6, 34.6, 32.2, 0,0.1, 0,0);
      F.at(0,33.6*(1-1.17),0, 0, 1.17);                                         // (a child's head is big for the body)
      pplHead(F, {r:3.45}); pplHair(F, {});
      F.lim(4.6,4.6, 40.9,40.3, 0,0, 5,3, {seg:10, closed:true}); F.lim(3.5,3.7, 42.0,40.6, 0,0, 5,3, {seg:9, closed:true}); F.lim(3.72,3.72, 41.05,40.45, 0,0, 5,13, {seg:9, nh:1});   // a sailor's cap
      F.at(); return; }
    // a man: a jacket, a white shirt and a tie, wide trousers; a straw boater, or a felt hat if it is not straw
    pplLegs(F, {thigh:2, shin:2, shin1:1.95, shin2:1.75, shoe:4});
    F.lathe(TORSO_M, 0, 1, {sx:1.12});
    F.at(0,29.6,3.02, -0.22); F.lim(1.65,0.05,2.0,-2.6, 0,0, 0,7, {seg:3, ry:Math.PI, sz:0.3, closed:true}); F.at();   // the shirt front
    F.box(0.95,5.2,0.36, 0,27.9,3.42, 0,5, {rx:-0.1, nh:1,opt:11}); F.pl(1.15,0.9, 0,30.85,3.22, 0,5, {rx:-0.3});   // the tie and its knot
    F.lim(1.78,1.9, 33.7, 32.3, 0,0.15, 0,7, {seg:7, nh:1});                                                    // the collar
    pplArms(F, {up:1, fore:1, cuff:7});
    F.lim(1.45,1.62, 34.6, 32.2, 0,0.1, 0,0);
    F.lim(0.26,0.26, 18.4,0.6, 5.6+0.55,1.3, 9,4, {seg:4, opt:5});                                       // a walking stick
    pplHead(F, {}); pplHair(F, {});
    F.sph(1.5,-1.12,40.32,1.32,5,8,{sx:1.6,sy:.96,rz:.12,opt:9,w:6,h:3});
    F.lim(5.85,5.85, 40.55,40.0, 0,0, 5,3, {seg:10, closed:true,opt:8}); F.lim(4.02,4.02, 41.3,40.45, 0,0, 5,12, {seg:9, nh:1,opt:8});   // the brim and the band
    F.lim(3.85,3.95, 43.0,40.3, 0,0, 5,3, {seg:9, closed:true, opt:1}); F.lim(3.25,4.0, 43.5,40.3, 0,0, 5,3, {seg:7, closed:true, opt:2});   // a boater's crown, or a fedora's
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
  const PPL_VDECL=`attribute vec3 aPS; attribute vec4 aPose; attribute vec4 aMove; attribute vec3 aC1; attribute vec3 aC2; attribute vec3 aC3; attribute vec4 aSk; attribute vec4 aOff; attribute vec4 aHr; uniform vec3 uSpeaker; uniform float uFeatured; attribute vec4 aAct; attribute vec3 aAim;
    varying vec4 vPC; varying float vGd;
  `+PPL_WHERE;
  // (aPose: x, z, heading, ground y; aMove: walk length (0: stays put), speed, phase 0..1, pose; aSk: skin rgb, scale; aHr: hair rgb and one-based speaker ID)
  // Poses: 0 standing, 1 walking, 2 sitting on a seat, 3 waving, 4 swimming, 5 playing, 6 lying in the sun, 7 sitting on the sand
  const PPL_VTX=()=>`{
    float hd; vec2 pos=pplWhere(hd);
    float pose=aMove.w, L=aMove.x, ph=aMove.z;
    float d=acwTW*aMove.y+ph*L*2.0, wph=d/6.5, walk=step(0.5,pose)*step(pose,1.5)*(acwId>0.5 && acwTa>=0.0 && uT<aAct.z ? 0.0 : 1.0);
    if(acwGo>0.5){ walk=1.0; wph=acwMv/(acwId>8.5 && acwId<9.5 ? 9.0 : 6.5); }
    float h1=fract(ph*53.17), h2=fract(ph*171.31), h3=fract(ph*7.713+0.31);
    // the joints: thighs and knees, shoulders and elbows (positive swings back), the arms' lift out to the side
    float legL=0.0, legR=0.0, knL=0.04, knR=0.04, armL=0.03, armR=0.03, armZL=-0.08, armZR=0.08, elL=-0.2, elR=-0.2, elZR=0.0, bodyY=0.0, lie=0.0, lap=0.0;
    if(walk>0.5){ float sw=sin(wph); legL=sw*0.5; legR=-legL; knL=0.06+0.75*pow(max(0.0,-cos(wph)),1.5); knR=0.06+0.75*pow(max(0.0,cos(wph)),1.5);
      armL=-sw*0.42; armR=sw*0.42; elL=-0.22-0.5*max(0.0,sw); elR=-0.22-0.5*max(0.0,-sw); bodyY=0.25-1.5*sw*sw; }
    float sit=step(1.5,pose)*step(pose,2.5);
    if(sit>0.5){ legL=-1.45; legR=-1.45+0.12*(h3-0.5); knL=1.42; knR=1.5; bodyY=-16.5; armL=-0.3; armR=-0.36+0.25*h1; elL=-0.95; elR=-0.8-0.4*h2; armZL=-0.14; armZR=0.14; lap=1.0; }
    if(pose>6.5){ legL=-1.72; legR=-1.66; knL=0.84; knR=0.95; bodyY=-15.3; armL=-0.62; armR=-0.7; elL=-0.75; elR=-0.6; armZL=-0.16; armZR=0.16; lap=1.0; }
    if(pose>2.5 && pose<3.5){ armZR=2.35; armR=-0.15; elR=-0.3; elZR=0.55*sin(uT*9.0+ph*30.0); }                                         // waving
    if(pose>3.5 && pose<4.5){ bodyY=-27.0+sin(uT*2.0+ph*40.0)*1.2; armL=sin(uT*2.6+ph*17.0)*2.6; armR=-armL; elL=-0.35; elR=-0.35; legL=sin(uT*6.0+ph*5.0)*0.3; legR=-legL; }   // swimming
    if(pose>4.5 && pose<5.5){ float j=abs(sin(uT*5.0+ph*31.0)); bodyY=j*7.0-1.4*(1.0-j); armZR=1.1+0.5*sin(uT*10.0+ph*3.0); armZL=-armZR; elL=elR=-0.4;
      legL=sin(uT*10.0+ph*9.0)*0.4; legR=-legL; knL=knR=0.7*(1.0-j); }                                                                  // playing
    if(pose>5.5 && pose<6.5){ lie=1.0; armZL=-0.35; armZR=0.35; elL=elR=-0.1; if(h3<0.5){ legR=-0.9; knR=1.8; } }                         // lying in the sun
    float phn=step(0.12,fract(pose));                                                                     // (today: reading the telephone, held up in front)
    if(phn>0.5){ armR=sit>0.5||pose>6.5 ? -0.3 : 0.12; elR=sit>0.5||pose>6.5 ? -1.45 : -1.72; armZR=0.2; }
    vec3 wp0=vec3(pos.x, aPose.w, pos.y), tb=uBird.xyz-wp0; float bd=length(tb.xz), cd=length(cameraPosition-wp0);
    float look=max(uBird.w*(1.0-smoothstep(170.0,280.0,length(tb))), acwOn*(acwId>4.5 && acwId<5.5 ? 0.4 : 1.0)*uBird.w)*(1.0-lie);
    float rel=atan(tb.x,tb.z)-hd; rel=mod(rel+3.14159,6.28318)-3.14159;
    float headY=mix(0.4*sin(uT*0.37+ph*13.0)*(1.0-walk*0.6)*(1.0-0.8*phn), clamp(rel,-1.35,1.35), look);
    float headP=mix(0.45*phn, -clamp(atan(tb.y-38.0, max(bd,1.0)),-0.2,0.7), look);
    float pt=look*(1.0-walk)*(1.0-smoothstep(70.0,150.0,length(tb)))*max(step(0.45,fract(ph*7.0)),phn)*step(pose,2.5);   // (and one reading the telephone holds it up at the bird, filming)
    if(pt>0.01){ armR=mix(armR,-2.5,pt); elR=mix(elR,-0.05,pt); armZR=mix(armZR,0.12,pt); }
    // what one does about the bird (g_mind): 1 shoo, 2 step back, 3 come closer, 4 toss a crumb, 5 hold the food close, 6 call a
    // friend over, 7 walk off, 8 film it (or point), 9 chase it, 10 clap and laugh, 11 jump, 12 wag a finger, 13 a hand to the
    // heart, 14 shrug
    if(acwOn>0.001){ float o=acwOn, ta=acwTa;
      float beat=ta*(.82+.38*h3);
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
      else if(acwId<11.5){ float k=1.0-smoothstep(0.0,1.2,ta), u=0.35+0.65*k; armZL=mix(armZL,-2.5,o*u); armZR=mix(armZR,2.5,o*u); elL=mix(elL,-0.4,o); elR=mix(elR,-0.4,o); bodyY+=4.0*(1.0-sit)*sin(clamp(ta*7.0,0.0,3.14159)); }
      else if(acwId<12.5){ armR=mix(armR,-1.55,o); elR=mix(elR,-0.95,o); elZR=mix(elZR,0.4*sin(beat*14.0),o); armZL=mix(armZL,-0.55,o); elL=mix(elL,-1.7,o); armL=mix(armL,0.2,o); }
      else if(acwId<13.5){ armR=mix(armR,-0.55,o); elR=mix(elR,-1.95,o); armZR=mix(armZR,-0.25,o); }
      else { armZL=mix(armZL,-0.4,o); armZR=mix(armZR,0.4,o); elL=mix(elL,-1.45,o); elR=mix(elR,-1.45,o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); } }
    // what each one carries: a straw hat or a felt one by its colour; a bag, pearls, a stick, a backpack, dark glasses by its number
    float straw=step(0.35, aC3.r-aC3.b), opt=aPS.z;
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
      opt<16.5 ? 1.0-hat : float(style!=1.0);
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
      if(part>7.5){ p.y-=24.8; p.x-=sx; p.xy=acwR(p.xy,ez); n.xy=acwR(n.xy,ez); p.yz=acwR(p.yz,e); n.yz=acwR(n.yz,e); p.x+=sx; p.y+=24.8; }
      p.y-=31.5; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.x-=sx; p.xy=acwR(p.xy,z); n.xy=acwR(n.xy,z); p.x+=sx; p.y+=31.5; }
    else if(part>4.5 && part<5.5){
      if(shape.x>0.0){
        p.x*=1.0+(shape.x-1.0)*.52;
        p.y=33.5+(p.y-33.5)*(.5+.5*shape.y);
      }
      if(aHr.w==uSpeaker.x){
        headP+=uSpeaker.y;
        if(aPS.y==10.0 || aPS.y==11.0) p.y+=(bp.y-35.55)*uSpeaker.z*5.0;
      }
      p.y-=33.5; p.yz=acwR(p.yz,headP); n.yz=acwR(n.yz,headP); p.xz=acwR(p.xz,-headY); n.xz=acwR(n.xz,-headY); p.y+=33.5; }
    else if(part>9.5){                                                                                     // a skirt: over the knees when she sits; it sways as she walks
      float k=lap*smoothstep(-3.0,3.0,p.z)*clamp((19.6-p.y)/3.0,0.0,1.0), a=0.5*(legL+legR)*k;
      p.z*=1.0-0.5*k; p.y-=19.0; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.y+=19.0;
      p.x+=walk*sin(wph)*0.3*max(0.0,19.0-p.y)/9.0; }
    p.y+=bodyY; vGd=lie>0.5 ? 1.0 : clamp(p.y/14.0,0.0,1.0);
    if(lie>0.5){ p.yz=vec2(p.z, -p.y); n.yz=vec2(n.z,-n.y); p.y+=3.0; }
    p*=aSk.w*smoothstep(32.0,78.0,length(cameraPosition-wp0-vec3(0.0,22.0,0.0)));   // (one who comes right up to the lens steps out of the picture, rather than fill it)
    p.xz=acwR(p.xz,-hd); n.xz=acwR(n.xz,-hd);
    if(aHr.w==uFeatured){ p=vec3(0.0); n=vec3(0.0,1.0,0.0); }
    bp=p+wp0; hn=n;
    // the colour: by its slot; the face's marks give way to plain skin with distance, as a painter leaves them out
    float sl=aPS.y, fd=smoothstep(190.0,380.0,cd); vec3 sk=aSk.rgb, c=sk;
    if(sl<0.5) c=sk; else if(sl<1.5) c=aC1; else if(sl<2.5) c=aC2; else if(sl<3.5) c=aC3; else if(sl<4.5) c=vec3(0.03,0.025,0.03);
    else if(sl<5.5) c=aC2*0.6+vec3(0.15,0.02,0.02); else if(sl<6.5) c=aC1; else if(sl<7.5) c=${bwG3(0xf4eee2)}; else if(sl<8.5) c=aHr.rgb;
    else if(sl<9.5) c=mix(vec3(0.035,0.025,0.04),sk,fd); else if(sl<10.5) c=mix(sk*vec3(0.66,0.44,0.42),sk,fd); else if(sl<11.5) c=mix(vec3(0.4,0.035,0.05),sk,fd*0.7);
    else if(sl<12.5) c=aC3*0.42+vec3(0.012); else if(sl<13.5) c=${bwG3(0x2c3a6b)}; else c=vec3(0.72,0.86,1.0);
    vPC=vec4(c, (sl>5.5 && sl<6.5) ? 1.0 : sl>13.5 ? 2.0 : 0.0);   // (14: a telephone's screen, lit)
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
    p*=aSk.w*smoothstep(32.0,78.0,length(cameraPosition-wp0-vec3(0.0,22.0,0.0)))*(1.0-hide);
    p.xz=acwR(p.xz,-hd); p.xz-=normalize(BW_LV.xz+vec2(1e-4))*2.4*aSk.w*(1.0-hide);
    p.y=0.3; bp=p+wp0; hn=vec3(0.0,1.0,0.0);
  }`;
  function pplMats(){
    if(PPL.mf) return;
    // (three.js gives a plain material no camera position, so the people carry their own: the lens's place, set each frame)
    PPL.u={ uFeatured:{value:0}, uSpeaker:{value:new T.Vector3()}, uBird:{value:new T.Vector4(0,0,0,0)}, cameraPosition:{value:new T.Vector3()} };
    PPL.mf=mat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), fdecl:'varying vec4 vPC; varying float vGd;\n',
      frag:`{ vec3 c=vPC.rgb; float scr=step(1.5,vPC.a); c=mix(c, ${bwG3(BW.CREAM)}, vPC.a*(1.0-scr)*step(0.5,fract(vSW.y/2.6))); c*=mix(0.84,1.0,smoothstep(0.0,1.0,vGd)); c*=mix(vec3(1.0), mix(vec3(0.74,0.64,0.6), vec3(1.6), scr), uNight); diffuseColor.rgb=c; }`});   // (darker toward the feet; at night under the lamps, warm and lower)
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
    const geos={}, hulls={}; for(const kind of new Set(PPL.rec.map(r=>r.kind))){ geos[kind]=personGeo(kind); hulls[kind]=hanaHullGeo(personGeo(kind, true)); }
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
      const h=new T.Mesh(hg, PPL.mi); h.name=m.name+'-ink'; add(h); PPL.meshes.push(m,h); }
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
        d.position.set(c.x+Math.sin(c.hd)*s+Math.sin(hd)*20, MAP.DECK_Y, c.z+Math.cos(c.hd)*s+Math.cos(hd)*20); d.rotation.set(0,hd,0); d.updateMatrix(); B.m.setMatrixAt(i,d.matrix); }); B.m.instanceMatrix.needsUpdate=true; });
  }
