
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
    const lo=W.quality<0.8, parts=[]; let G=null, Gs=1;
    // (a part of the head carries the head's own frame, packed: its scale about the neck in hundredths, and its radius over
    //  ten: the face is painted in that frame, and the nose and the ears are sized about their own centres in it)
    const put=(g,m,part,slot,o)=>{ if(hull && o.nh){ g.dispose(); return; } parts.push({g, m:G?G.clone().multiply(m):m, part, slot, opt:o.opt||0, fh:o.fh ? Math.round(Gs*100)+o.fh/10 : 0}); };
    const F={
      // a group of parts placed together (a hat tipped, a child's bigger head): set, then clear with F.at()
      at:(x,y,z,rx,s)=>{ G=x==null?null:bwM(x,y,z,s||1,s||1,s||1,rx||0,0,0); Gs=x==null?1:(s||1); },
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
    const P=new Float32Array(nv*3), N=new Float32Array(nv*3), A=new Float32Array(nv*4), I=new Uint16Array(ni); let o=0, oi=0;
    for(const p of parts){ const g=p.g, c=g.attributes.position.count; P.set(g.attributes.position.array,o*3); N.set(g.attributes.normal.array,o*3);
      for(let i=0;i<c;i++){ A[(o+i)*4]=p.part; A[(o+i)*4+1]=p.slot; A[(o+i)*4+2]=p.opt; A[(o+i)*4+3]=p.fh; } const ix=g.index.array; for(let i=0;i<ix.length;i++) I[oi+i]=ix[i]+o; o+=c; oi+=ix.length; g.dispose(); }
    const g=new T.InstancedBufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('aPS',new T.BufferAttribute(A,4)); g.setIndex(new T.BufferAttribute(I,1));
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
      if(o.shoe>=0) F.sph(1, x, 1.2, 1.15, sh, o.shoe, {sx:1.68*w+0.14, sy:1.32, sz:3.1*w+0.3, w:7, h:4});   // (round-toed, a size big)
      else F.sph(1, x, 0.75, 0.85, sh, 0, {sx:1.15*w+0.1, sy:0.85, sz:2.4*w+0.2, w:5, h:3}); } }
  // arms: a sleeve to a hem (or none), forearms, hands; a cap at the shoulder
  function pplArms(F, o){ const w=o.w||1;
    for(const s of [-1,1]){ const ua=s<0?3:4, fa=s<0?8:9, x=s*(o.x||5.6);
      F.sph(1.62*w, x-s*0.25, 31.0, 0, ua, o.cap!=null?o.cap:o.up, {w:5, h:3, sy:1.05});
      if(o.hem!=null){ F.lim(1.62*w+(o.loose||0), 1.5*w+(o.loose||0), 31.6, o.hem, x,0, ua, o.up); F.lim(1.38*w, 1.22*w, o.hem+0.2, 24.2, x,0, ua, o.low); }
      else F.lim(1.55*w, 1.3*w, 31.6, 24.2, x,0, ua, o.up);
      F.lim(1.3*w, 1.0*w, 25.5, 19.0, x,0, fa, o.fore);
      if(o.cuff!=null) F.lim(1.08*w, 1.08*w, 19.8, 18.9, x,0, fa, o.cuff, {open:true});
      F.sph(1, x, 17.75, 0.25, fa, 0, {sx:1.0*w+0.14, sy:1.5, sz:1.18, w:6, h:4}); } }   // (a cartoon's mitt of a hand)
  // THE HEAD, on the Neo template: a round head and a jaw that carry the painted face (slot 15: the eyes, the lids, the brows and
  // the mouth are not modelled but painted by the shader, PPL_FACE, as the race game paints Neo Proto's), a button of a nose
  // (16) and the ears (17), each sized for the person by the shader. What the face wears goes in its slot's option: 8, and 1
  // for a painted mouth, 2 for lashes, 4 for dark glasses (worn by some: the shader decides who)
  function pplHead(F, o){ o=o||{}; const r=o.r||3.55, fo=8+(o.lips?1:0)+(o.lash?2:0)+(o.glasses?4:0);
    F.sph(r, 0,37.5,0.1, 5,15, {sx:0.97, sy:1.06, w:12, h:9, opt:fo, fh:r});
    F.sph(r*0.72, 0,35.5,0.75, 5,15, {sx:1.06, sy:0.86, sz:0.95, w:9, h:5, opt:fo, fh:r});
    F.sph(r*0.2, 0,37.0,r*0.96, 5,16, {sx:1.0, sy:0.92, sz:1.05, w:6, h:4, nh:1, fh:r});
    for(const s of [-1,1]) F.sph(r*0.24, s*r*0.93,37.3,-0.1, 5,17, {sx:0.5, sy:1.15, sz:0.85, w:5, h:3, nh:1, fh:r}); }
  // hair: a cap over the crown, and round the sides and back to the nape (or to the jaw, or past the shoulders)
  function pplHair(F, o){ o=o||{}; const r=3.72*(o.r||1), wd=o.wide||1, gap=Math.PI*(o.gap||0.9);
    F.sph(r, 0,37.75,-0.12, 5,8, {sx:0.95*wd, sy:1.1, sz:1.02, tl:Math.PI*(o.top||0.34), w:8, h:2});
    F.sph(r, 0,37.75,-0.25, 5,8, {sx:0.97*wd, sy:1.12, sz:1.03, p0:Math.PI/2+gap/2, pl:Math.PI*2-gap, tl:Math.PI*(o.drop||0.6), w:7, h:3});
    if(o.long) F.sph(2.7, 0,33.6,-2.55, 5,8, {sx:1.3*wd, sy:o.long, sz:0.55, w:6, h:4}); }
  function person1927(kind, F){
    const woman=kind==='woman', bather=kind==='bather', kid=kind==='kid', guard=kind==='guard';
    if(woman){
      pplLegs(F, {w:0.8, thigh:2, shin:2, shoe:4});                                                       // stockings, and shoes with a strap
      F.lathe(TORSO_F, 0, 1, {sx:1.05});                                                                  // the dress: a straight bodice
      F.lathe(SKIRT, 10, 1, {sx:1.08, sz:0.86});                                                          // ... a drop waist, a skirt to the knee
      F.lim(4.12,4.18, 19.9, 18.4, 0,0, 0,3, {seg:8, sx:1.08, sz:0.8});                       // the sash at the hip (the hat's colour)
      pplArms(F, {w:0.8, x:5.3, up:0, fore:0, cap:1});
      F.lim(1.42,1.6, 34.6, 32.2, 0,0.1, 0,0);                                                            // the neck
      F.at(0,32.6,0.4, 0.75); F.tor(2.3,0.32, 0,0,0, 0,7, {arc:Math.PI, rx:Math.PI/2, sx:1.1, sy:1.5, opt:4, nh:1}); F.at();   // a long string of pearls
      F.box(1.0,2.4,2.3, -6.1,16.5,0.3, 8,12, {opt:3});                                               // a handbag on her wrist
      pplHead(F, {r:3.4, lips:1, lash:1});
      pplHair(F, {wide:1.08, drop:0.71, gap:0.74, top:0.3});                                              // bobbed, under the hat
      F.at(0,38.55,-0.05, -0.2); F.sph(4.0, 0,0,0, 5,3, {tl:Math.PI*0.56, sx:0.98, sy:0.97, w:9, h:3});   // a cloche, down to the brows
      F.lim(4.18,4.65, 0.15,-0.75, 0,0, 5,3, {seg:10}); F.lim(4.06,4.06, 0.95,0.2, 0,0, 5,12, {seg:10, nh:1}); F.at();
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
    F.box(0.95,5.2,0.36, 0,27.9,3.42, 0,5, {rx:-0.1, nh:1}); F.pl(1.15,0.9, 0,30.85,3.22, 0,5, {rx:-0.3});   // the tie and its knot
    F.lim(1.78,1.9, 33.7, 32.3, 0,0.15, 0,7, {seg:7, nh:1});                                                    // the collar
    pplArms(F, {up:1, fore:1, cuff:7});
    F.lim(1.45,1.62, 34.6, 32.2, 0,0.1, 0,0);
    F.lim(0.26,0.26, 18.4,0.6, 5.6+0.55,1.3, 9,4, {seg:4, opt:5});                                       // a walking stick
    pplHead(F, {}); pplHair(F, {});
    F.lim(5.85,5.85, 40.55,40.0, 0,0, 5,3, {seg:10, closed:true}); F.lim(4.02,4.02, 41.3,40.45, 0,0, 5,12, {seg:9, nh:1});   // the brim and the band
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
  const PPL_VDECL=`attribute vec4 aPS; attribute vec4 aPose; attribute vec4 aMove; attribute vec4 aC1; attribute vec4 aC2; attribute vec4 aC3; attribute vec4 aSk; attribute vec4 aOff; attribute vec4 aHr; attribute vec4 aAct; attribute vec3 aAim;
    varying vec4 vPC; varying float vGd; varying vec4 vHF, vE1, vE2, vE3, vE4, vE5;
  `+PPL_WHERE;
  // (aPose: x, z, heading, ground y; aMove: walk length (0: stays put), speed, phase 0..1, pose; aSk: skin rgb, scale; aHr: hair, and
  //  the smirk; aC1..3: the clothes' colours, and the face at rest in their spare places: how glad, how stern, how wide awake;
  //  aOff: the offset from the beat, and the time their line ends. The card takes sixteen inputs a figure, and these are all)
  // ---------- THE NEO FACE: Neo Proto's face, as the race game paints it, on every head in the crowd ----------
  // The rules are the race game's own (its Neo template): flat colour and one shadow, inked in a warm near-black. The eyes are
  // pie-cut: a black pupil with a slice of light cut out of it, under lids that slide; the brows float free above them; the
  // mouth opens on teeth and a tongue, smiles up into round cheeks and frowns down. Nothing on the face is modelled: it is
  // painted on the head's own skin, so it turns, squashes and shades with the head, and gives way to plain skin with distance.
  // What it does comes from three places (PPL_FACE_V): the person's nature at rest (aC1.w, aC2.w, aC3.w, aHr.w: how glad or
  // sour, how stern or worried, how wide awake, how smug; neoRest from their drives), what they are doing about the birds
  // (aAct: a scold, a fright, an O of wonder, a laugh), and talking (aOff.z: the mouth goes while their line is up). They blink.
  // Who they are shows too: the spacing and size of the eyes, the brows' weight, the mouth's width, the nose and the ears,
  // each person's own (from their number, so nobody changes from visit to visit).
  // The people of the story wear the same face, painted by the same code (g5_time: folkFace; NEO_H and NEO_CORE below).
  const NEO_HS=1.32;   // the head, big for the body as a cartoon's is (about the neck)
  // (the face's own numbers, from the person's: shared with the story's people, g5_time folkFace)
  const NEO_H=`float h4=fract(ph*91.73+0.17), h5=fract(ph*233.9+0.61), h6=fract(ph*17.31+0.43), h7=fract(ph*409.1+0.29), h8=fract(ph*61.7+0.77);`;
  // (the face from what moves it: va glad, ti stern, al wide awake, sk smug; mo the mouth open, te teeth shown, rd an O; kd a
  //  child; fl what the face wears; sp the eyes' spacing; look the gaze up. Into vE1..vE5 for PPL_FACE_F)
  const NEO_CORE=`
      float P=2.6+2.8*h5, tb=fract(uT/P+h6)*P, bl=1.0-smoothstep(0.0,0.07,abs(tb-0.08));            // a blink, to its own clock
      float lidU=mix(clamp(0.92+0.32*al-0.42*max(0.0,ti)-0.18*max(0.0,va)+0.2*rd, -0.1, 1.2), -0.12, bl);   // (a blink: the lids meet across the middle)
      vE1=vec4(lidU, 0.5*ti*(1.0-bl), mix(-1.2+0.55*max(0.0,va)*(1.0-rd), -0.2, bl), 1.0-0.4*max(0.0,-ti)*max(0.0,al)-0.25*rd);   // upper lid, slant, lower lid, pupil
      vE2=vec4(0.28*al+0.12*max(0.0,va)-0.2*max(0.0,ti)+0.25*rd, ti, (0.9+0.25*h4)*(1.0+0.1*al+0.12*rd)*(kd>0.5 ? 1.18 : 1.0), sp);   // brows up, brows' tilt, eye size, eye spacing
      vE3=vec4((0.85+0.35*h5)*(1.0+0.22*va-0.3*rd), clamp(mo,0.0,1.2), 0.85*va-0.25*max(0.0,ti)*(1.0-te), max(te, smoothstep(0.35,0.9,va)*0.8));   // mouth: width, open, smile, teeth
      vE4=vec4(max(0.0,va)*0.9, sk, rd, fl);                                                   // cheeks, smirk, an O, what the face wears
      vE5=vec4(0.75+0.6*h8, 0.1+0.06*h6, -0.5-0.06*h4, look*0.3);                              // the brows' weight, the eyes' height, the mouth's, the gaze
  `;
  const PPL_FACE_V=`
    ${NEO_H}
    vHF=vec4(0.0); vE1=vec4(0.0); vE2=vec4(0.0); vE3=vec4(0.0); vE4=vec4(0.0); vE5=vec4(0.0);
    if(aPS.y>14.5 && aPS.y<15.5){
      float hs=floor(aPS.w)/100.0, hr=fract(aPS.w)*10.0; vec3 l=vec3(bp.x/hs, 33.6+(bp.y-33.6)/hs, bp.z/hs);   // (the head's own frame)
      vHF=vec4(l.x/hr, (l.y-37.5)/hr, l.z/hr, 1.0-smoothstep(150.0,300.0,cd));
      // the nature at rest, then what they are doing about the birds
      float va=aC1.w, ti=aC2.w, al=aC3.w, sk=aHr.w, mo=0.0, te=0.0, rd=0.0;
      if(acwOn>0.001){ vec4 R=vec4(va,ti,al,sk); float m=0.0, t=0.0, d=0.0, id=acwId;
        if(id<1.5 || (id>4.5 && id<5.5) || (id>8.5 && id<9.5) || (id>11.5 && id<12.5)){ R=vec4(-0.9,1.0,0.35,0.0); m=(id<1.5 || id>11.5) ? 0.55 : 0.25; t=1.0; }   // shoo, guard, chase, scold: cross
        else if(id<2.5 || (id>6.5 && id<7.5) || (id>10.5 && id<11.5)){ R=vec4(-0.7,-1.0,1.0,0.0); m=0.5; t=0.35; }   // step back, flee, jump: a fright
        else if(id<3.5){ R=vec4(0.55,-0.1,0.55,0.45); m=0.15; }                              // come closer: sly interest
        else if(id<4.5){ R=vec4(1.0,-0.45,0.1,0.0); m=0.35; t=0.6; }                          // toss a crumb: kindly
        else if(id<6.5){ R=vec4(0.8,-0.3,0.9,0.0); m=0.85; t=0.5; }                           // call a friend: excited
        else if(id<8.5){ R=vec4(0.45,0.1,0.35,0.35); m=0.1; }                                 // film it: pleased with themselves
        else if(id<10.5){ R=vec4(1.0,-0.25,0.6,0.0); m=0.95; t=1.0; }                         // clap and laugh
        else if(id<13.5){ R=vec4(0.0,-0.5,1.0,0.0); m=0.7; d=1.0; }                           // stare: an O of wonder
        else { R=vec4(-0.25,0.25,-0.85,0.7); }                                                 // shrug: so what
        float o=acwOn; va=mix(va,R.x,o); ti=mix(ti,R.y,o); al=mix(al,R.z,o); sk=mix(sk,R.w,o); mo=m*o; te=t*o; rd=d*o; }
      if(uT<aOff.z) mo=max(mo, 0.16+0.34*abs(sin(uT*10.5+ph*20.0))*(0.6+0.4*sin(uT*3.1+ph*9.0)));   // talking
      float fl=aPS.z-8.0; if(fl>3.5 && h3<0.55) fl-=4.0;                                     // (dark glasses: for some of those who might)
      float kd=aSk.w<0.8 ? 1.0 : 0.0, sp=0.29+0.07*h7;
      ${NEO_CORE} }
  `;
  const PPL_FACE_F=`
    vec4 nfC=vec4(0.0);
    void nfLay(vec3 c, float d, float aa){ float a=1.0-smoothstep(-aa,aa,d); nfC=vec4(c*a+nfC.rgb*(1.0-a), a+nfC.a*(1.0-a)); }
    float nfE(vec2 p, vec2 r){ vec2 q=p/r; float l=length(q); vec2 g=q/(r*max(l,1e-4)); return (l-1.0)/max(length(g),1e-4); }
    float nfSeg(vec2 p, vec2 a, vec2 b){ vec2 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0); return length(pa-ba*h); }
    vec3 neoFace(vec3 skin, float fw){
      vec2 f=vHF.xy; nfC=vec4(0.0);
      float iw=max(0.026, fw*1.1), fl=floor(vE4.w+0.5), lips=mod(fl,2.0), lash=step(1.5,mod(fl,4.0)), gl=step(3.5,fl);
      vec3 INK=vec3(0.035,0.025,0.04), WHT=${bwG3(0xf4eee2)};
      if(vHF.z<0.15) return skin;
      // the mouth (in its own units: a third of the head)
      { float ms=0.3; vec2 m=(f-vec2(0.0,vE5.z))/ms; float W=vE3.x, O=vE3.y, C=vE3.z, S=vE4.y*0.6, aa=fw/ms, xn=clamp(m.x/W,-1.0,1.0), miw=max(0.085,aa*1.1);
        float yl=C*0.45*xn*xn+S*0.34*xn, top=yl+O*0.16*(1.0-xn*xn), bot=yl-O*0.95*pow(max(1.0-xn*xn,0.0),0.62);
        float sl=(C*0.9*xn+S*0.34)/W, kk=inversesqrt(1.0+sl*sl), dB=max(bot-m.y,m.y-top)*kk, ye=C*0.45+S*0.34*sign(m.x);
        float dM=abs(m.x)<W ? dB : length(vec2(abs(m.x)-W,m.y-ye));
        vec2 rr=vec2(W*0.5,max(0.11,O*0.55+0.05)), rc=vec2(0.0,-O*0.4);
        dM=mix(dM, nfE(m-rc,rr), vE4.z);                                                       // (an O of wonder)
        nfLay(${bwG3(0x4a1418)}, dM, aa);
        vec2 tc=mix(vec2(S*0.25*W,-O*0.62), rc-vec2(0.0,rr.y*0.55), vE4.z);
        nfLay(${bwG3(0xd0505a)}, max(dM, length((m-tc)/vec2(1.0,0.8))-W*0.5), aa);              // the tongue
        nfLay(WHT, max(dM, (top-0.34*vE3.w*min(1.0,O*1.6+0.25))-m.y+(1.0-step(0.01,vE3.w))*9.0), aa);   // the teeth
        nfLay(mix(INK, ${bwG3(0xb8283a)}, lips), abs(dM)-mix(miw, miw*1.8, lips), aa);           // its line (a painted mouth, red)
        if(vE4.x>0.05){ for(int s=0;s<2;s++){ float sx=s==0 ? -1.0 : 1.0; vec2 d=m-vec2(sx*(W+0.12), C*0.45+S*0.34*sx+0.3);   // cheeks, round when it smiles
          float dd=max(abs(length(d)-0.28-0.14*vE4.x)-miw*0.85, -(d.x*sx*0.6+d.y)); nfLay(INK, dd+(1.0-vE4.x)*0.25, aa); } } }
      // the eyes (or dark glasses), and the brows over them
      for(int i=0;i<2;i++){ float sd=i==0 ? -1.0 : 1.0; vec2 A=vec2(0.155,0.205)*vE2.z, q=f-vec2(sd*vE2.w, vE5.y);
        float ct=cos(0.12), st=-sin(0.12)*sd; q=vec2(ct*q.x-st*q.y, st*q.x+ct*q.y);           // (their tops lean in, a little)
        if(gl>0.5){ vec2 b=abs(q-vec2(sd*0.02,0.0))-vec2(0.17,0.105); float dL=length(max(b,0.0))+min(max(b.x,b.y),0.0)-0.05;
          nfLay(${bwG3(0x1c1c26)}, dL, fw); nfLay(WHT, max(dL+0.03, abs(q.x+q.y*0.7+0.06)-0.022), fw); nfLay(INK, abs(dL)-iw, fw);
          if(i==1) nfLay(INK, nfSeg(f, vec2(-vE2.w+0.19,vE5.y+0.04), vec2(vE2.w-0.19,vE5.y+0.04))-iw*0.9, fw); }
        else { float dE=nfE(q,A);
          if(dE<0.15){ nfLay(WHT, dE, fw);
            vec2 pr=A*vec2(0.7,0.74)*vE1.w, pc=vec2(0.0, (vE5.w-0.12)*A.y); float dP=max(nfE(q-pc,pr),dE);
            nfLay(INK, dP, fw);
            vec2 w=q-pc; float a=atan(w.y,w.x), da=abs(mod(a-2.2+3.14159,6.28318)-3.14159);      // the pie cut: a slice of light out of the pupil
            nfLay(WHT, max(max(length(w)*sin(clamp(da-0.42,-1.5,1.5)), 0.2*pr.y-length(w)), dP+0.006), fw);
            float yu=vE1.x*A.y+vE1.y*q.x*sd, yd=vE1.z*A.y+vE4.x*A.y*0.42*(1.0-q.x*q.x/(A.x*A.x));
            nfLay(skin, max(yu-q.y,dE), fw); nfLay(INK, max(abs(q.y-yu)-iw*0.9, dE-iw), fw);       // the upper lid
            nfLay(skin, max(q.y-yd,dE), fw); nfLay(INK, max(abs(q.y-yd)-iw*0.8, dE-iw), fw);       // the lower
            nfLay(INK, max(abs(dE)-iw, (max(q.y-yu, yd-q.y)-iw)*step(yu,yd+0.01)), fw); }   // (shut: only the line where the lids meet)
          if(lash>0.5){ for(int k=0;k<3;k++){ float th=0.42+0.42*float(k), cx=A.x*cos(th)*sd, cy=A.y*sin(th), yu=vE1.x*A.y+vE1.y*cx*sd;   // three lashes
            vec2 an=vec2(cx,min(cy,yu+0.01)), dir=normalize(vec2(cos(th)*sd*1.3+0.25*sd, sin(th)+0.35)); float L=0.085, t=clamp(dot(q-an,dir)/L,0.0,1.0);
            nfLay(INK, nfSeg(q,an,an+dir*L)-mix(0.022,0.008,t), fw); } } }
        // the brow, floating: arched, tilted (inner end down when cross, up when worried), one raised by a smirk
        { vec2 b=f-vec2(sd*vE2.w, vE5.y+0.205*vE2.z+0.1+0.09*vE2.x+(sd>0.0 ? vE4.y*0.05 : 0.0)); float bx=clamp(b.x*sd/0.15,-1.0,1.0);
          float yb=0.03*(1.0-bx*bx)+vE2.y*0.055*bx, th=0.026*vE5.x*(1.0-0.45*bx*bx);
          nfLay(INK, max(abs(b.y-yb)-th, (abs(b.x*sd/0.15)-1.0)*0.15), fw); } }
      return mix(skin, nfC.rgb/max(nfC.a,1e-4), nfC.a*vHF.w); }
  `;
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
      if(acwId<1.5){ float w=sin(uT*13.0); armZL=mix(armZL,-2.2-0.35*w,o); armZR=mix(armZR,2.2+0.35*sin(uT*13.0+1.3),o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); elL=mix(elL,-0.5,o); elR=mix(elR,-0.5,o); }
      else if(acwId<2.5){ armL=mix(armL,-1.25,o); armR=mix(armR,-1.25,o); elL=mix(elL,-1.1,o); elR=mix(elR,-1.1,o); armZL=mix(armZL,-0.25,o); armZR=mix(armZR,0.25,o); }
      else if(acwId<3.5){ armR=mix(armR,-0.95,o); elR=mix(elR,-0.15,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<4.5){ float s=max(0.0,sin(ta*4.2)); armR=mix(armR,0.35-1.5*s,o); elR=mix(elR,-0.5+0.3*s,o); armZR=mix(armZR,0.1,o); }
      else if(acwId<5.5){ armL=mix(armL,-0.85,o); armR=mix(armR,-0.85,o); elL=mix(elL,-2.0,o); elR=mix(elR,-2.0,o); armZL=mix(armZL,0.3,o); armZR=mix(armZR,-0.3,o); }
      else if(acwId<6.5){ armZL=mix(armZL,-2.1,o); armL=mix(armL,-0.3,o); elL=mix(elL,-0.6-0.5*(0.5+0.5*sin(uT*9.0)),o); }
      else if(acwId<7.5){ }
      else if(acwId<8.5){ armR=mix(armR,-2.5,o); elR=mix(elR,-0.05,o); armZR=mix(armZR,0.12,o); }
      else if(acwId<9.5){ armR=mix(armR,-2.6,o); elR=mix(elR,-0.9+0.4*sin(uT*14.0),o); armZR=mix(armZR,0.15,o); }
      else if(acwId<10.5){ float c=abs(sin(uT*9.0)); armL=mix(armL,-1.0,o); armR=mix(armR,-1.0,o); elL=mix(elL,-0.9,o); elR=mix(elR,-0.9,o); armZL=mix(armZL,0.05+0.35*c,o); armZR=mix(armZR,-0.05-0.35*c,o); bodyY+=o*0.8*abs(sin(uT*4.5))*(1.0-sit); }
      else if(acwId<11.5){ float k=1.0-smoothstep(0.0,1.2,ta), u=0.35+0.65*k; armZL=mix(armZL,-2.5,o*u); armZR=mix(armZR,2.5,o*u); elL=mix(elL,-0.4,o); elR=mix(elR,-0.4,o); bodyY+=4.0*(1.0-sit)*sin(clamp(ta*7.0,0.0,3.14159)); }
      else if(acwId<12.5){ armR=mix(armR,-1.55,o); elR=mix(elR,-0.95,o); elZR=mix(elZR,0.4*sin(uT*14.0),o); armZL=mix(armZL,-0.55,o); elL=mix(elL,-1.7,o); armL=mix(armL,0.2,o); }
      else if(acwId<13.5){ armR=mix(armR,-0.55,o); elR=mix(elR,-1.95,o); armZR=mix(armZR,-0.25,o); }
      else { armZL=mix(armZL,-0.4,o); armZR=mix(armZR,0.4,o); elL=mix(elL,-1.45,o); elR=mix(elR,-1.45,o); armL=mix(armL,-0.2,o); armR=mix(armR,-0.2,o); } }
    // the face: what it is doing (PPL_FACE_V)
    ${PPL_FACE_V}
    // what each one carries: a straw hat or a felt one by its colour; a bag, pearls, a stick, a backpack, dark glasses by its number
    float straw=step(0.35, aC3.r-aC3.b), opt=aPS.z;
    float show=opt<0.5 || opt>7.5 ? 1.0 : opt<1.5 ? straw : opt<2.5 ? 1.0-straw : opt<3.5 ? step(h1,0.32) : opt<4.5 ? step(h2,0.42) : opt<5.5 ? step(h3,0.16)*walk : opt<6.5 ? step(0.7,h1) : step(0.55,h3);
    float bw=0.92+0.28*h2*h2;                                                                              // (stout or slight)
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
      if(aPS.y>15.5 && aPS.w>0.5){ float hs=floor(aPS.w)/100.0, hr=fract(aPS.w)*10.0; vec3 l=vec3(p.x/hs, 33.6+(p.y-33.6)/hs, p.z/hs);   // the nose, the ears: the person's own
        bool nose=aPS.y<16.5; vec3 c=nose ? vec3(0.0,37.0,hr*0.96) : vec3(sign(l.x)*hr*0.93,37.3,-0.1);
        float k=nose ? 0.75+0.8*h4*h4+0.25*h6 : 0.85+0.45*h5; vec3 ks=nose ? vec3(k*(0.85+0.35*h8), k*(0.9+0.3*h7), k*(0.9+0.45*h6)) : vec3(k);
        l=c+(l-c)*ks; p=vec3(l.x*hs, 33.6+(l.y-33.6)*hs, l.z*hs); }
      { float sq=uBeat.x*1.8*(1.0-lie); p.y-=33.8; p*=${NEO_HS.toFixed(2)}; p.y*=1.0-sq; p.xz*=1.0+0.5*sq; p.y+=33.8; }   // big for the body; it squashes on the band's beat
      p.y-=33.5; p.yz=acwR(p.yz,headP); n.yz=acwR(n.yz,headP); p.xz=acwR(p.xz,-headY); n.xz=acwR(n.xz,-headY); p.y+=33.5; }
    else if(part>9.5){                                                                                     // a skirt: over the knees when she sits; it sways as she walks
      float k=lap*smoothstep(-3.0,3.0,p.z)*clamp((19.6-p.y)/3.0,0.0,1.0), a=0.5*(legL+legR)*k;
      p.z*=1.0-0.5*k; p.y-=19.0; p.yz=acwR(p.yz,a); n.yz=acwR(n.yz,a); p.y+=19.0;
      p.x+=walk*sin(wph)*0.3*max(0.0,19.0-p.y)/9.0; }
    p.y+=bodyY; vGd=lie>0.5 ? 1.0 : clamp(p.y/14.0,0.0,1.0);
    if(lie>0.5){ p.yz=vec2(p.z, -p.y); n.yz=vec2(n.z,-n.y); p.y+=3.0; }
    p*=aSk.w*smoothstep(32.0,78.0,length(cameraPosition-wp0-vec3(0.0,22.0,0.0)));   // (one who comes right up to the lens steps out of the picture, rather than fill it)
    p.xz=acwR(p.xz,-hd); n.xz=acwR(n.xz,-hd);
    bp=p+wp0; hn=n;
    // the colour: by its slot; the face's marks give way to plain skin with distance, as a painter leaves them out
    float sl=aPS.y, fd=smoothstep(190.0,380.0,cd); vec3 sk=aSk.rgb, c=sk;
    if(sl<0.5) c=sk; else if(sl<1.5) c=aC1.rgb; else if(sl<2.5) c=aC2.rgb; else if(sl<3.5) c=aC3.rgb; else if(sl<4.5) c=vec3(0.03,0.025,0.03);
    else if(sl<5.5) c=aC2.rgb*0.6+vec3(0.15,0.02,0.02); else if(sl<6.5) c=aC1.rgb; else if(sl<7.5) c=${bwG3(0xf4eee2)}; else if(sl<8.5) c=aHr.rgb;
    else if(sl<9.5) c=mix(vec3(0.035,0.025,0.04),sk,fd); else if(sl<10.5) c=mix(sk*vec3(0.66,0.44,0.42),sk,fd); else if(sl<11.5) c=mix(vec3(0.4,0.035,0.05),sk,fd*0.7);
    else if(sl<12.5) c=aC3.rgb*0.42+vec3(0.012); else if(sl<13.5) c=${bwG3(0x2c3a6b)}; else if(sl<14.5) c=vec3(0.72,0.86,1.0); else c=sk;
    vPC=vec4(c, (sl>5.5 && sl<6.5) ? 1.0 : (sl>13.5 && sl<14.5) ? 2.0 : 0.0);   // (14: a telephone's screen, lit; 15 the face, 16 the nose, 17 the ears: skin)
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
    PPL.u={ uBird:{value:new T.Vector4(0,0,0,0)}, cameraPosition:{value:new T.Vector3()} };
    PPL.mf=mat({key:'ppl', uniforms:PPL.u, vdecl:PPL_VDECL, vtx:PPL_VTX(), fdecl:'varying vec4 vPC; varying float vGd; varying vec4 vHF, vE1, vE2, vE3, vE4, vE5;\n'+PPL_FACE_F,
      frag:`{ vec3 c=vPC.rgb; float scr=step(1.5,vPC.a), nfw=length(fwidth(vHF.xy))*0.75+1e-4; if(vHF.w>0.01) c=neoFace(c, nfw); c=mix(c, ${bwG3(BW.CREAM)}, vPC.a*(1.0-scr)*step(0.5,fract(vSW.y/2.6))); c*=mix(0.84,1.0,smoothstep(0.0,1.0,vGd)); c*=mix(vec3(1.0), mix(vec3(0.74,0.64,0.6), vec3(1.6), scr), uNight); diffuseColor.rgb=c; }`});   // (darker toward the feet; at night under the lamps, warm and lower)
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
  // A FACE AT REST: the person's nature (g_mind's nine and the four letters) read through their eight drives at rest (g_drives),
  // against the town's average, as four numbers for the face: how glad (+) or sour (-), how stern (+) or worried (-), how wide
  // awake (+) or sleepy (-), how smug (0 to 1). Warmth and trust make a smile; anger and fear sour it. Anger and duty set the
  // brows down at the middle, fear lifts them there. Wonder and fear open the eyes, warmth softens them. Pride and greed make
  // the smirk. A child is brighter and wider-eyed; after the crash, everyone is a little sourer and more worried. A person's
  // own number nudges all four, so two of a kind are never quite the same face.
  let NEO_MEAN=null;
  function neoRest(r){ const mi=mindOf(r), j=k=>(Math.abs(Math.sin(r.ph*(37.1+k*11.3)+r.x*0.0017)*43758.5453)%1-0.5)*0.3;
    return neoRestOf(mi.e, mi.lt, null, j, mi.kid); }
  // (a face at rest from a nature: e and lt, own leanings if any, a little jitter j(k) of each person's own; the story's people too)
  function neoRestOf(e, lt, own, j, kid){
    if(!NEO_MEAN){ NEO_MEAN=[0,0,0,0,0,0,0,0]; for(let e=1;e<=9;e++){ const E=drvFeel(e,'',null,[]); for(let i=0;i<8;i++) NEO_MEAN[i]+=E[i]/9; } }
    const E=drvFeel(e, lt, own, []), d=i=>E[i]-NEO_MEAN[i]; j=j||(()=>0);
    // (the eight: fear, greed, trust, anger, wonder, pride, duty, warmth)
    let va=0.7*(1.5*d(7)+0.6*d(2)+0.35*d(1)-1.3*d(3)-0.9*d(0)-0.3*d(6))+j(0), ti=0.7*(1.4*d(3)+0.8*d(6)-1.6*d(0)-0.4*d(7))+j(1);
    let al=0.7*(1.2*d(4)+0.9*d(0)-0.6*d(7)-0.5*d(2))+j(2), sm=1.6*d(5)+0.8*d(1)-0.4*d(7);
    if(kid){ va+=0.3; al+=0.3; sm*=0.3; }
    if(Y29()){ va-=0.4; ti-=0.3; }
    return [clamp(va,-1,1), clamp(ti,-1,1), clamp(al,-1,1), clamp(sm,0,1)*0.8]; }
  // their mouth goes while their line is up (the shader reads the time it ends)
  function pplTalk(q, life){ const g=q && q.gA; if(!g) return; const A=g.getAttribute('aOff'); if(!A || A.itemSize<4) return; A.array[q.gi*4+2]=W.t+(life||2.5); A.needsUpdate=true; }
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
    pplMats(); const by=new Map();
    for(const r of PPL.rec){ const k=r.kind+':'+Math.floor(r.x/2600); let a=by.get(k); if(!a){ a=[]; by.set(k,a); } a.push(r); }
    const geos={}, hulls={}; for(const kind of new Set(PPL.rec.map(r=>r.kind))){ geos[kind]=personGeo(kind); hulls[kind]=hanaHullGeo(personGeo(kind, true)); }
    for(const [k,list] of by){ const kind=k.split(':')[0], base=geos[kind], g=new T.InstancedBufferGeometry(); g.index=base.index;
      for(const a of ['position','normal','aPS']) g.setAttribute(a, base.getAttribute(a));
      const n=list.length, Of2=new Float32Array(n*4), Po=new Float32Array(n*4), Mo=new Float32Array(n*4), c1=new Float32Array(n*4), c2=new Float32Array(n*4), c3=new Float32Array(n*4), sk=new Float32Array(n*4), hr=new Float32Array(n*4), Ac=new Float32Array(n*4), Am=new Float32Array(n*3);
      let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9,y0=1e9,y1=-1e9;
      list.forEach((r,i)=>{ Po.set([r.x,r.z,r.hd,r.y],i*4); Mo.set([r.L,r.sp,r.ph,r.pose+(r.phone?0.25:0)],i*4); sk.set([r.sk[0],r.sk[1],r.sk[2],r.sc],i*4);
        const f=neoRest(r); c1.set([r.c1[0],r.c1[1],r.c1[2],f[0]],i*4); c2.set([r.c2[0],r.c2[1],r.c2[2],f[1]],i*4); c3.set([r.c3[0],r.c3[1],r.c3[2],f[2]],i*4); hr.set([r.hr[0],r.hr[1],r.hr[2],f[3]],i*4); Of2.set([r.off[0],r.off[1],0,0],i*4);
        const ex=r.L>0.5?Math.abs(Math.sin(r.hd))*r.L:0, ez=r.L>0.5?Math.abs(Math.cos(r.hd))*r.L:0;
        x0=Math.min(x0,r.x-ex-40); x1=Math.max(x1,r.x+ex+40); z0=Math.min(z0,r.z-ez-40); z1=Math.max(z1,r.z+ez+40); y0=Math.min(y0,r.y-30); y1=Math.max(y1,r.y+50); });
      const IA=(arr,sz)=>new T.InstancedBufferAttribute(arr,sz);
      g.setAttribute('aPose',IA(Po,4)); g.setAttribute('aMove',IA(Mo,4)); g.setAttribute('aC1',IA(c1,4)); g.setAttribute('aC2',IA(c2,4)); g.setAttribute('aC3',IA(c3,4)); g.setAttribute('aSk',IA(sk,4)); g.setAttribute('aOff',IA(Of2,4)); g.setAttribute('aHr',IA(hr,4));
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
