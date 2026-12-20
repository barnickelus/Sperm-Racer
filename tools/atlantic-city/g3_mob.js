  // ---------- THE FAMILY: Don Pellicano and his boys, up on the first terrace of the Hotel Pelican ----------
  // An old pelican in a black homburg runs the boardwalk from a fruit crate on the hotel's terrace, under a striped parasol,
  // with Nicky Cormorano at his side (the muscle: a cormorant in a flat cap, who hangs his wings out to dry) and Sal Piccione
  // on the café table (a pigeon in a derby, who carries the messages). Every name here is the game's own.
  // Their story, one step at a time (kept between visits):
  //   new     - a while after the two of them start flying, Sal comes to find them: the Don wants a word
  //   meet    - up on the roof (land beside him) the Don does them a favor: the fishermen's bucket on the Ocean Pier
  //   feast   - the bucket's fish, five of them, to snatch
  //   owe     - now they owe him one; a while later Sal comes again: he is calling it in
  //   job     - on the roof the Don asks for it: the hat off the head of a revenue man snooping on the boardwalk
  //   hat     - find the man in gray (the red pin) and fly low over his head
  //   carry   - bring the hat back up and land beside the Don
  //   square  - square: friends of the family, and five dollars; now and then after that, another little job of the same kind
  // (summon, call, again, talk1, talk2 and talk3 are the moments in between: Sal on his way, a conversation under way)
  const pt=(g,m,c)=>({g,m,c});
  const SPH=(w,h)=>new T.SphereGeometry(1,w||12,h||8), CYL=(a,b,h,s)=>new T.CylinderGeometry(a,b,h,s||10), BOX=(x,y,z)=>new T.BoxGeometry(x,y,z);
  const mobSolid=parts=>solid(bwMerge(parts), 0xffffff, {key:'mob', inkW:0.9});
  const unparent=o=>{ if(o && o.parent) o.parent.remove(o); };   // (this three.js has no removeFromParent)
  function pivot(parent, x, y, z){ const g=new T.Group(); g.position.set(x,y,z); parent.add(g); return g; }

  // the Don: a brown pelican, white-headed with age, a carnation in his feathers and the beak of a boss
  function makeDon(){
    const root=new T.Group(), body=pivot(root,0,0,0);
    body.add(mobSolid([
      pt(SPH(14,10), bwM(0,14,-1, 8.5,8,12.5), 0x8c7f72), pt(SPH(), bwM(0,11.5,2, 7,6.2,9.5), 0x6f5f54),
      pt(SPH(), bwM(-7,15.5,-2, 3,6,12, 0.1,0,0), 0x6e6258), pt(SPH(), bwM(7,15.5,-2, 3,6,12, 0.1,0,0), 0x6e6258),
      pt(SPH(), bwM(-7.6,18.5,0, 2.4,2.8,8, 0.1,0,0), 0xc4b8a4), pt(SPH(), bwM(7.6,18.5,0, 2.4,2.8,8, 0.1,0,0), 0xc4b8a4),
      pt(BOX(8,2,7), bwM(0,12.5,-14, 1,1,1, 0.35,0,0), 0x5a4e46),
      pt(CYL(1.1,1.1,6,8), bwM(-3.5,3.4,2,1), 0x3a3440), pt(CYL(1.1,1.1,6,8), bwM(3.5,3.4,2,1), 0x3a3440),
      pt(BOX(5,0.9,6), bwM(-3.5,0.45,4,1), 0x3a3440), pt(BOX(5,0.9,6), bwM(3.5,0.45,4,1), 0x3a3440),
      pt(CYL(3.1,3.8,13,10), bwM(0,24,5.5, 1,1,1, 0.3,0,0), 0x5a3e30),
      pt(SPH(10,8), bwM(2.6,19,8.4, 1.7,1.7,1.7), 0xd6452f), pt(BOX(1.4,0.4,2.8), bwM(4,18.2,8.2, 1,1,1, 0.3,0,0.5), 0x4a8a4a) ]));
    const head=pivot(body, 0,30.5,7.6);
    head.add(mobSolid([
      pt(SPH(12,10), bwM(0,1.5,1.5, 4.6,4.4,5.4), 0xf3ead6), pt(SPH(10,8), bwM(0,4.2,0.6, 3.4,1.8,4), 0xf0d27a),
      pt(SPH(8,6), bwM(-3.5,2.6,3.6, 1.4,1.4,1.4), 0xe8e0c8), pt(SPH(8,6), bwM(3.5,2.6,3.6, 1.4,1.4,1.4), 0xe8e0c8),
      pt(SPH(8,6), bwM(-4.1,2.7,4, 0.75,0.75,0.75), 0x141016), pt(SPH(8,6), bwM(4.1,2.7,4, 0.75,0.75,0.75), 0x141016),
      pt(CYL(1.0,2.2,21,8), bwM(0,0.6,15.5, 1.5,1,0.75, Math.PI/2,0,0), 0xd8bca8), pt(SPH(8,6), bwM(0,0.1,26, 1.3,1.1,1.4), 0xe8763a),
      // the hat: a black homburg with a dark red band, cocked a little
      pt(CYL(4.2,4.6,4.6,14), bwM(0,7.1,0.3, 1,1,1.08, -0.12,0,0), 0x1c1a22), pt(CYL(7.4,7.4,0.7,18), bwM(0,4.8,0.6, 1,1,1.12, -0.12,0,0), 0x1c1a22),
      pt(CYL(4.7,4.7,1.2,14), bwM(0,5.6,0.5, 1,1,1.08, -0.12,0,0), 0x8a2a2a) ]));
    const jaw=pivot(head, 0,-0.6,5.5);   // (the pouch: it drops when he talks)
    jaw.add(mobSolid([ pt(SPH(12,8), bwM(0,-1.8,9.5, 2.1,2.4,10), 0x6a564a), pt(CYL(0.8,1.6,19,8), bwM(0,-0.2,10.5, 1.4,1,0.5, Math.PI/2,0,0), 0xc8a894) ]));
    root.scale.setScalar(0.85);
    return {root, body, head, jaw};
  }
  // Nicky: a cormorant, upright on his stiff tail, in a flat cap; between jobs he hangs his wings out to dry
  function makeNicky(){
    const root=new T.Group(), body=pivot(root,0,0,0);
    body.add(mobSolid([
      pt(SPH(12,10), bwM(0,12,0, 5,6.5,8.5, -0.75,0,0), 0x1e2228), pt(SPH(10,8), bwM(0,10,2.5, 4,5,5, -0.75,0,0), 0x2a2e34),
      pt(BOX(4,1,8), bwM(0,4.5,-6, 1,1,1, -0.95,0,0), 0x141418),
      pt(CYL(0.9,0.9,5,8), bwM(-2.2,2.6,0.5,1), 0x141418), pt(CYL(0.9,0.9,5,8), bwM(2.2,2.6,0.5,1), 0x141418),
      pt(BOX(4,0.8,5), bwM(-2.2,0.4,1.8,1), 0x141418), pt(BOX(4,0.8,5), bwM(2.2,0.4,1.8,1), 0x141418),
      pt(CYL(1.9,2.4,10,10), bwM(0,21,2.4, 1,1,1, 0.2,0,0), 0x1e2228) ]));
    const head=pivot(body, 0,26,3.4);
    head.add(mobSolid([
      pt(SPH(10,8), bwM(0,1.4,0.8, 2.8,2.7,3.6), 0x1e2228), pt(SPH(8,6), bwM(0,-0.4,2.6, 1.7,1.5,2.2), 0xe8a23a),
      pt(SPH(8,6), bwM(-2.1,2.1,2.0, 0.85,0.85,0.85), 0x2fa89a), pt(SPH(8,6), bwM(2.1,2.1,2.0, 0.85,0.85,0.85), 0x2fa89a),
      pt(SPH(6,4), bwM(-2.6,2.1,2.3, 0.45,0.45,0.45), 0x141016), pt(SPH(6,4), bwM(2.6,2.1,2.3, 0.45,0.45,0.45), 0x141016),
      pt(CYL(0.45,0.95,7,8), bwM(0,0.9,6.8, 1,1,1, Math.PI/2,0,0), 0x4a4a52), pt(SPH(6,4), bwM(0,0.5,10.3, 0.65,0.75,0.8), 0x3a3440) ]));
    const cap=mobSolid([ pt(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2), bwM(0,3.6,0.9, 3.4,1.5,3.8), 0x4a4652), pt(BOX(4.4,0.45,2.8), bwM(0,3.8,4.4, 1,1,1, 0.12,0,0), 0x3a3640) ]);
    head.add(cap);
    const wings=[-1,1].map(s=>{ const p=pivot(body, s*4.4,18.5,-0.5);
      p.add(mobSolid([ pt(BOX(1.4,15,7.5), bwM(s*0.4,-6.5,-1, 1,1,1, 0.25,0,0), 0x262c30), pt(BOX(1.5,6,6.4), bwM(s*0.5,-2.2,-0.4, 1,1,1, 0.25,0,0), 0x34443c) ])); p.userData.s=s; return p; });
    root.scale.setScalar(0.72);
    return {root, body, head, cap, wings};
  }
  // Sal: a city pigeon in a derby: gray-blue, a green and purple collar, orange eyes; folded wings to sit, spread ones to fly
  function makeSal(){
    const root=new T.Group(), body=pivot(root,0,0,0);
    body.add(mobSolid([
      pt(SPH(12,10), bwM(0,11,0, 6.5,6.5,9.5), 0x9aa4b4), pt(SPH(10,8), bwM(0,10.5,3.5, 5.5,6,6), 0xb4a2b8),
      pt(SPH(10,8), bwM(0,16,3, 4.2,4.6,4.2), 0x5f9a86), pt(SPH(10,8), bwM(0,14.6,3.8, 4.5,2.2,4.3), 0x8a6a9a),
      pt(BOX(5,1,7), bwM(0,9,-10, 1,1,1, 0.25,0,0), 0x7a8494), pt(BOX(5.2,1.1,1.6), bwM(0,8.2,-13.2, 1,1,1, 0.25,0,0), 0x2a2a34),
      pt(CYL(0.6,0.6,4,6), bwM(-1.8,3,0.5,1), 0xd06a6a), pt(CYL(0.6,0.6,4,6), bwM(1.8,3,0.5,1), 0xd06a6a),
      pt(BOX(2.4,0.5,3.2), bwM(-1.8,0.8,1.5,1), 0xd06a6a), pt(BOX(2.4,0.5,3.2), bwM(1.8,0.8,1.5,1), 0xd06a6a) ]));
    const head=pivot(body, 0,19,4);
    head.add(mobSolid([
      pt(SPH(10,8), bwM(0,1.5,1, 3,3,3.4), 0x8a94a4),
      pt(SPH(8,6), bwM(-2.2,2.2,2, 0.9,0.9,0.9), 0xe8762a), pt(SPH(8,6), bwM(2.2,2.2,2, 0.9,0.9,0.9), 0xe8762a),
      pt(SPH(6,4), bwM(-2.6,2.2,2.3, 0.45,0.45,0.45), 0x141016), pt(SPH(6,4), bwM(2.6,2.2,2.3, 0.45,0.45,0.45), 0x141016),
      pt(new T.ConeGeometry(0.75,3.4,6), bwM(0,0.9,5.4, 1,1,1, Math.PI/2,0,0), 0x3a3440), pt(SPH(6,4), bwM(0,1.6,3.8, 0.8,0.6,0.7), 0xf3ead6),
      pt(new T.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2), bwM(0,4.3,0.8, 3,2.8,3), 0x1c1a22), pt(CYL(4.2,4.2,0.5,14), bwM(0,4.3,0.8,1), 0x1c1a22),
      pt(CYL(3.06,3.06,0.8,12), bwM(0,4.8,0.8,1), 0x6a5a40) ]));
    const fold=[-1,1].map(s=>{ const p=pivot(body, s*5.4,13.5,0); p.add(mobSolid([ pt(SPH(10,8), bwM(0,-1.5,-3, 2,4.5,9), 0x8a94a4), pt(BOX(2.3,0.8,4.5), bwM(s*0.4,-1.2,-2, 1,1,1, 0,0,0), 0x3a3a48), pt(BOX(2.3,0.8,4.5), bwM(s*0.5,-3,-4, 1,1,1, 0,0,0), 0x3a3a48) ])); return p; });
    const spread=[-1,1].map(s=>{ const p=pivot(body, s*4.6,14,0); p.add(mobSolid([ pt(BOX(15,0.8,7.5), bwM(s*7.5,0,-1,1), 0x8a94a4), pt(BOX(5,0.9,6), bwM(s*13,0,-2.4,1), 0x6a7484), pt(BOX(1.2,0.95,5), bwM(s*4,0,-1.5,1), 0x3a3a48), pt(BOX(1.2,0.95,5), bwM(s*6.5,0,-1.5,1), 0x3a3a48) ]));
      p.visible=false; p.userData.s=s; return p; });
    root.scale.setScalar(0.5);
    return {root, body, head, fold, spread, x:0, y:0, z:0, hd:0, mode:'perch', flapP:0};
  }
  // the man from the revenue office: a gray suit, a gray fedora, round spectacles, a moustache and a little notebook
  function makeAgent(){
    const SK=0xf2cca6, SU=0x70727c, SH=0x141016;
    const root=new T.Group(), body=pivot(root,0,0,0);
    body.add(mobSolid([ pt(BOX(9,12.5,5.4), bwM(0,26,0,1), SU), pt(BOX(8.6,4,5), bwM(0,20,0,1), SU),
      pt(BOX(3.4,3.2,0.6), bwM(0,30.6,2.75,1), 0xf6eee0), pt(BOX(1.6,7,0.6), bwM(0,27.5,2.8,1), 0x7a2a2a), pt(CYL(1.4,1.6,2.4,6), bwM(0,32.8,0,1), SK) ]));
    const legs=[-1,1].map(s=>{ const p=pivot(body, s*2.1,19,0); p.add(mobSolid([ pt(BOX(3.4,17,3.8), bwM(0,-8.5,0,1), SU), pt(BOX(3.6,2.2,6), bwM(0,-17.9,0.9,1), SH) ])); return p; });
    const arms=[-1,1].map(s=>{ const p=pivot(body, s*5.6,31.5,0), parts=[ pt(BOX(2.5,11.5,2.7), bwM(0,-5.9,0,1), SU), pt(SPH(8,6), bwM(0,-12.3,0, 1.5,1.5,1.5), SK) ];
      if(s>0) parts.push(pt(BOX(3.2,4.4,0.8), bwM(0,-12.6,2,1), 0xf6eee0));
      p.add(mobSolid(parts)); return p; });
    const head=pivot(body, 0,33.5,0);
    head.add(mobSolid([ pt(SPH(10,8), bwM(0,3.5,0, 3.9,4.1,3.9), SK), pt(BOX(2.6,0.7,0.7), bwM(0,2.3,3.7,1), 0x3a2a20),
      pt(new T.TorusGeometry(1.05,0.22,6,12), bwM(-1.5,4.4,3.8,1), 0x141016), pt(new T.TorusGeometry(1.05,0.22,6,12), bwM(1.5,4.4,3.8,1), 0x141016) ]));
    const hat=makeFedora(); hat.position.set(0,6.6,0); head.add(hat);
    return {root, body, legs, arms, head, hat};
  }
  function makeFedora(){ return mobSolid([ pt(CYL(3.6,4.1,3.6,12), bwM(0,2.3,0,1), 0x5c5e66), pt(CYL(6.4,6.4,0.6,16), bwM(0,0.3,0, 1,1,1.12), 0x5c5e66), pt(CYL(4.15,4.15,1.1,12), bwM(0,0.95,0,1), 0x26262c) ]); }
  // the Don's office: a fruit crate to sit on, a café table, and a striped parasol over it all
  function makeOffice(){
    const parts=[ pt(BOX(19,9,15), bwM(0,4.5,0,1), 0x9a6a3a), pt(BOX(19.4,1,15.4), bwM(0,9.2,0,1), 0x7a5028), pt(BOX(19.6,1.2,0.6), bwM(0,4.5,7.7,1), 0x6a4422),
      pt(CYL(0.9,0.9,13,8), bwM(-26,6.5,16,1), 0x3a3440), pt(CYL(3.2,3.2,0.6,12), bwM(-26,0.3,16,1), 0x3a3440), pt(CYL(8,8,0.9,18), bwM(-26,13.4,16,1), 0xf6eee0),
      pt(CYL(3.6,3.6,0.4,14), bwM(-28,14.1,14,1), 0xf6f2ea), pt(SPH(8,6), bwM(-28.5,14.7,14, 2.6,0.7,0.9, 0,0.4,0), 0x9fb8c8), pt(SPH(8,6), bwM(-27.5,14.7,15, 2.6,0.7,0.9, 0,-0.3,0), 0x9fb8c8),
      pt(CYL(0.9,0.7,1.4,10), bwM(-22,14.6,11,1), 0xf6f2ea), pt(CYL(0.6,0.6,52,8), bwM(-12,26,-8,1), 0xf6eee0) ];
    for(let i=0;i<8;i++) parts.push(pt(new T.ConeGeometry(30,10,3,1,false,i*Math.PI/4,Math.PI/4), bwM(-12,55,-8,1), i%2?0xf6eee0:0x1d5f63));
    return mobSolid(parts);
  }
  // the fishermen's bucket, and their catch round it
  function makeBucket(){ return mobSolid([ pt(CYL(5,4.2,8,12), bwM(0,4,0,1), 0x8a5a32), pt(CYL(5.15,5.15,0.8,12), bwM(0,2,0,1), 0x3a3440), pt(CYL(5.15,5.15,0.8,12), bwM(0,6.4,0,1), 0x3a3440),
    pt(new T.ConeGeometry(1.6,3.4,6), bwM(-1.4,9.2,0.6, 1,1,0.4), 0x7a96a8), pt(new T.ConeGeometry(1.6,3.4,6), bwM(1.6,9,-1, 1,1,0.4, 0,0.8,0.3), 0x7a96a8) ]); }
  // the red pin over whatever comes next
  function pinTex(){ return tex('pin', 96, 128, (g,w,h)=>{ g.clearRect(0,0,w,h); const c=w/2;
    const shape=(R,ty)=>{ g.beginPath(); g.arc(c,R+6,R,Math.PI*0.82,Math.PI*0.18); g.lineTo(c,ty); g.closePath(); };
    g.lineJoin='round'; shape(38,122); g.fillStyle='#141016'; g.fill(); shape(31,110); g.fillStyle='#d6452f'; g.fill();
    g.beginPath(); g.arc(c,44,13,0,Math.PI*2); g.fillStyle='#f3e3c0'; g.fill(); }, {clamp:true}); }

  // ---------- where everything is, and the build ----------
  function donLoad(){ try{ const d=JSON.parse(localStorage.getItem('acw_don')||'null'); if(d && typeof d.stage==='string') return d; }catch(_){} return {stage:'new', jobs:0}; }
  function donSave(){ const D=W.don; if(!D) return; try{ localStorage.setItem('acw_don', JSON.stringify({stage:D.stage, jobs:D.jobs})); }catch(_){} }
  // (a moment in between is not kept: coming back, the story picks up at the step before it)
  const DON_RESUME={summon:'new', talk1:'meet', call:'owe', again:'square', talk2:'job', carry:'hat', talk3:'hat'};
  function buildMob(){
    if(NOW()){ W.don=null; buildStatue(); return; }   // (a hundred years on the family is a statue on the terrace: g4_now)
    const H=HOTELS.find(q=>q.id==='pelican'); if(!H){ W.don=null; return; }
    const x=H.cx, z=-112, y=groundAt(x,z);
    const D=W.don={ x, y, z, hd:0.05, stage:'new', jobs:0, waitT:30, talk:null, speaking:null, root:new T.Group(), hats:[], hello:false, hintT:-99, feast:null, agent:null, carrying:null };
    D.root.name='acw-family'; add(D.root);
    const off=makeOffice(); off.position.set(x,y,z); off.rotation.y=D.hd; D.root.add(off);
    D.don=makeDon(); D.don.root.position.set(x, y+9.7, z); D.don.root.rotation.y=D.hd; D.root.add(D.don.root);
    D.nicky=makeNicky(); D.nicky.root.position.set(x+30, y, z+8); D.nicky.root.rotation.y=-0.35; D.root.add(D.nicky.root);
    D.sal=makeSal(); D.salPerch=[x-24, y+13.9, z+20, 0.6]; salHome(true); D.root.add(D.sal.root);
    const pin=new T.Sprite(new T.SpriteMaterial({map:pinTex(), transparent:true, depthWrite:false, depthTest:false, fog:false})); pin.renderOrder=14; pin.visible=false; D.root.add(pin); D.pin=pin;
    const sv=donLoad(); D.jobs=sv.jobs|0; donStage(DON_RESUME[sv.stage]||sv.stage, true);
  }
  function salHome(snap){ const D=W.don, S=D.sal, P=D.salPerch; S.mode='perch'; if(snap){ S.x=P[0]; S.y=P[1]; S.z=P[2]; S.hd=P[3]; } }
  // (the positions things speak from, a little over their heads)
  const mobAt={ don:()=>{ const D=W.don; return [D.x, D.y+44, D.z]; }, nicky:()=>{ const p=W.don.nicky.root.position; return [p.x, p.y+26, p.z]; },
    sal:()=>{ const S=W.don.sal; return [S.x, S.y+14, S.z]; }, agent:()=>{ const A=W.don.agent; return A ? [A.x, A.y+52, A.z] : [0,0,0]; } };

  // ---------- the story: its steps ----------
  const DON_JOB={
    meet:'Don Pellicano wants a word · the roof of the Hotel Pelican', talk1:'Talking with Don Pellicano', talk2:'Talking with Don Pellicano', talk3:'Talking with Don Pellicano',
    feast:'The Don’s gift: a bucket of fish at the end of the Ocean Pier', owe:'You owe Don Pellicano a favor', call:'You owe Don Pellicano a favor',
    job:'The Don wants to see you · the roof of the Hotel Pelican', hat:'Snatch the hat off the revenue man in gray', carry:'Bring the hat up to Don Pellicano' };
  function donStage(st, quiet){
    const D=W.don; if(!D) return; D.stage=st; D.hello=false;
    if(st==='new'){ D.waitT=quiet ? 22 : 30; }
    if(st==='owe') D.waitT=quiet ? 18 : 40;
    if(st==='square') D.waitT=quiet ? 90 : 150;
    if(st==='feast') feastPlace(); else feastClear();
    if(st==='hat') agentSpawn(); else if(st!=='carry' && st!=='talk3') agentGone(true);
    if(st!=='carry' && st!=='talk3' && D.carrying){ unparent(D.carrying); D.carrying=null; }
    donSave(); hudJob(true); donJournal();
  }
  // Sal goes out to find them (summon: the first word; call: the favor called in; again: another little job)
  function salSend(kind){ const D=W.don, S=D.sal; S.mode='out'; S.kind=kind; S.t=0; donStage(kind); sfxCoo(); }
  function salArrived(){ const D=W.don, S=D.sal, k=S.kind, gull=()=>me().gull;
    if(k==='skua' || k==='news'){ tradeSalArrived(k); return; }   // (word of the rivals, and the Don's answers: g9e_trade)
    const L= k==='summon' ? [ ['sal','Psst! Hey, you two. New in town?'], ['sal','Don Pellicano wants a word with yous.'], ['me',()=>gull()?'Don who?':'Uh-oh.'], ['sal','Roof of the Hotel Pelican. Don’t keep him waiting.'] ]
      : k==='call' ? [ ['sal','Hey! The Don’s calling in his favor.'], ['me',()=>gull()?'That was quick.':'Here it comes.'], ['sal','Hotel Pelican. Now.'] ]
      : [ ['sal','The Don’s got another little job for yous.'], ['sal','Hotel Pelican, when you got a minute.'] ];
    talk(L, ()=>{ S.mode='home'; donStage(k==='summon'?'meet':'job');
      if(k==='summon') toast('Don Pellicano wants a word','Up on the roof of the Hotel Pelican. Follow the red pin.');
      else toast(k==='call'?'The Don calls in his favor':'Another little job','Up to the roof of the Hotel Pelican, beside the Don.'); });
  }
  // the three conversations on the roof
  function donTalk(kind){
    const D=W.don, gull=()=>me().gull, again=D.jobs>0;
    let L, next;
    if(kind==='meet'){ next='feast';
      L=[ ['don','So. The gull and the crow.'], ['don','Eating off my boardwalk. Not even a how-do-you-do.'], ['nicky','Want I should toss ’em off the roof, boss?'], ['don','Nicky. Manners. They’re new.'],
        ['me',()=>gull()?'No disrespect, Mr. Pellicano.':'No disrespect, Don. We didn’t know.'], ['don','Respect. I like that.'], ['don','The fishermen on the Ocean Pier keep a bucket for me.'],
        ['don','Today it’s yours. Eat. Enjoy.'], ['sal','On the house... for now.'], ['don','One day I may ask a little something back. Go on.'] ]; }
    else if(kind==='job'){ next='hat';
      L= again ? [ ['don','Another snoop with a notebook on my boards.'], ['don','You know what to do. Bring me his hat.'], ['nicky',PICK(['I’m starting a collection.','Get a nice one this time.','Gray’s my color.'])] ]
        : [ ['don','There’s a revenue man walking my boardwalk.'], ['don','Gray suit. Gray hat. A little notebook.'], ['nicky','Writes down who goes in the back of the Ballroom.'],
            ['don','A man without his hat feels foolish. He goes home.'], ['don','Bring me his hat.'], ['me',()=>gull()?'Just the hat? That’s it?':'Just the hat? Easy.'], ['don','Just the hat. Then we’re square.'] ]; }
    else { next='square';
      L= again ? [ ['don',PICK(['Lovely. Put it with the others.','Another one goes home on the morning train.','Beautiful. Nicky, the shelf.'])], ['act',()=>hatShelve()], ['don','A little something for your trouble. Go. Enjoy.'], ['act',()=>donPay(250, false)] ]
        : [ ['don','Now that... is a nice hat.'], ['act',()=>hatShelve()], ['don','Here, Nicky. It’s your size.'], ['nicky','Fits like a glove, boss.'], ['don','Our friend in gray will be on the morning train.'],
            ['don','You did me a favor. I did you a favor. We’re square.'], ['don','You’re friends of the family now. Here. For your trouble.'], ['act',()=>donPay(500, true)], ['me',()=>gull()?'Thanks, Don!':'Pleasure doing business.'] ]; }
    D.talkOf=kind; donStage(kind==='meet'?'talk1':kind==='job'?'talk2':'talk3');
    if(sfxOK()) sfxDon();
    talk(L, ()=>{ if(kind==='carry') D.jobs++; donStage(next);
      if(next==='feast') toast('A favor from the Don','The fishermen’s bucket at the end of the Ocean Pier is yours. Follow the red pin.');
      else if(next==='hat') toast('The Don’s favor','Snatch the hat off the revenue man in gray, and bring it back up here.'); });
  }
  function donPay(c, first){ const H=W.haul; if(H){ H.cents+=c; oldAdd(H, 'bills', c); haulSave(); hudHaul(true); } if(W.au) sfxCoin(c);
    if(first) timeDeed('square', me());
    if(first) toast('★ Friends of the Family', 'You did the Don a favor, and he did you one. And '+money(c)+' for your trouble.');
    else toast('The Don pays his friends', money(c)+' for your trouble.'); }
  // the hat delivered: the first one on Nicky's head (his cap off), the rest in a pile on the table
  function hatShelve(){ const D=W.don, h=D.carrying; if(!h) return; D.carrying=null; unparent(h);
    if(!D.nicky.hat){ D.nicky.cap.visible=false; D.nicky.hat=h; h.position.set(0,2.9,0.6); h.rotation.set(-0.08,0,0); h.scale.setScalar(0.62); D.nicky.head.add(h); }
    else { D.hats.push(h); const n=D.hats.length-1; h.position.set(D.x+48+Math.sin(n*2.3)*1.6, D.y+n*3.6, D.z+2+Math.cos(n*2.3)*1.2); h.rotation.set(0, n*0.9, 0); h.scale.setScalar(0.85); D.root.add(h);   // (Nicky's collection, in a pile by his feet)
      if(D.hats.length>7){ const o=D.hats.shift(); unparent(o); D.hats.forEach((q,i)=>q.position.y=D.y+i*3.6); } }
    burst(D.x, D.y+30, D.z, 0xf3e3c0, 10, 30, 0.5, 4); }

  // one line at a time, over the speaker's head; 'act' lines do something in between
  function talk(lines, done){ W.don.talk={lines, i:-1, t:0, done}; }
  function talkFinish(){ const D=W.don, K=D.talk; D.talk=null; D.speaking=null; if(!K) return; for(let i=K.i+1;i<K.lines.length;i++) if(K.lines[i][0]==='act') K.lines[i][1](); if(K.done) K.done(); }
  function talkTick(dt){
    const D=W.don, K=D.talk; if(!K) return; K.t-=dt; if(K.t>0) return;
    for(;;){ K.i++; if(K.i>=K.lines.length){ D.talk=null; D.speaking=null; if(K.done) K.done(); return; }
      const [who, txt]=K.lines[K.i]; if(who==='act'){ txt(); continue; }
      const text=typeof txt==='function'?txt():txt, dur=clamp(1.5+text.length*0.052, 2.2, 4.6);
      K.t=dur; D.speaking=who;
      if(who==='me' || who==='mate'){ const B=who==='me'?me():mate(); if(B) say(B, text, dur); }
      else sayAt(mobAt[who], text, dur, who==='agent'?'ppl':'bird', 'mob:'+who);
      if(who==='don' && K.i>0 && Math.random()<0.4) sfxDon();
      return; }
  }

  // ---------- the bucket of fish ----------
  function feastPlace(){
    const D=W.don, F=W.finds; if(!D || !F || D.feast || !W.anglers) return;
    const Y=MAP.DECK_Y, p=PIER('wheel'); let bx=W.anglers[0]+40, bz=W.anglers[1]-26;
    if(Math.abs(groundAt(bx,bz)-Y)>0.5){ bx=p.x; bz=p.z1-60; }
    const b=makeBucket(); b.position.set(bx, Y, bz); D.root.add(b);
    const fish=FIND_KINDS.find(k=>k.id==='fish'), items=[];
    for(let i=0;i<5;i++){ const a=i/5*Math.PI*2+0.4, x=bx+Math.cos(a)*19, z=bz+Math.sin(a)*15;
      const gl=new T.Sprite(F.glFood); gl.renderOrder=12; F.root.add(gl); const m=F.proto.fish.clone(); F.root.add(m);
      const it={gl, m, k:fish, x, y:Y, z, gone:false, ph:Math.random()*6.28, once:true, quiet:true, onTake:feastTake}; m.position.set(x, Y+0.2, z); m.rotation.y=a; F.list.push(it); items.push(it); }
    D.feast={bucket:b, items, at:[bx,Y,bz], n:0};
  }
  function feastClear(){ const D=W.don, F=W.finds; if(!D || !D.feast) return;
    for(const it of D.feast.items){ unparent(it.gl); unparent(it.m); const i=F ? F.list.indexOf(it) : -1; if(i>=0) F.list.splice(i,1); }
    unparent(D.feast.bucket); D.feast=null; }
  function feastTake(it, B){ const D=W.don, E=D.feast; if(!E) return; E.n++;
    // the anglers know whose birds these are
    let best=null, bd=260; for(const q of PPL.rec){ if(q.where!=='angler') continue; const d=Math.hypot(q.x-it.x, q.z-it.z); if(d<bd){ bd=d; best=q; } }
    if(best && (E.n===1 || E.n===3)){ const q=best, rp={}; sayAt(()=>{ pplPos(q,rp); return [rp.x, rp.y+52*q.sc, rp.z]; }, E.n===1?'The Don’s birds! Help yourselves, fellas.':'Tell the Don we said hello.', 3, 'ppl', 'p'); }
    if(E.n>=E.items.length) D.feastDone=B;   // (the step itself is taken in donTick, outside the finds' own loop)
  }

  // ---------- the revenue man ----------
  const AGENT_AT=[[900,150],[-700,110],[1900,190],[-1600,150],[3300,120],[150,80]];
  function agentSpawn(){ const D=W.don; if(D.agent) return;
    const [x,z]=AGENT_AT[D.jobs%AGENT_AT.length], A=makeAgent(); A.x=x; A.z=z; A.y=MAP.DECK_Y; A.x0=x; A.dir=1; A.ph=0; A.write=0; A.hatless=false; A.leaveT=0;
    A.root.position.set(x, A.y, z); D.root.add(A.root); D.agent=A; }
  function agentGone(now){ const D=W.don, A=D&&D.agent; if(!A) return; unparent(A.root); D.agent=null; }
  function agentTick(dt){
    const D=W.don, A=D.agent; if(!A) return;
    const B=me(), r=B.r, near=Math.hypot(r.x-A.x, r.z-A.z);
    let walk=0;
    if(A.hatless){ A.leaveT+=dt;
      if(A.leaveT<4.5){ A.arms[0].rotation.x=-2.6+Math.sin(W.t*12)*0.35; A.arms[1].rotation.x=-0.3; }   // (shaking his fist at the sky)
      else { walk=1; A.hd=Math.PI; A.z-=16*dt; if(A.z<10){ A.z=10; A.hd=-Math.PI/2; A.x-=16*dt; } }
      if(A.leaveT>40 && camera.position.distanceTo(A.root.position)>900) return agentGone(); }
    else if(A.write>0){ A.write-=dt; A.arms[1].rotation.x=-1.25; A.arms[0].rotation.x=-0.9; A.head.rotation.x=0.32; }
    else { walk=1; A.x+=A.dir*15*dt; A.hd=A.dir>0?Math.PI/2:-Math.PI/2; if(Math.abs(A.x-A.x0)>240){ A.dir*=-1; A.write=R1(2.5,4.5); } else if(Math.random()<dt*0.04) A.write=R1(2,4); }
    if(walk){ A.ph+=dt*15*0.42; const s=Math.sin(A.ph); A.legs[0].rotation.x=s*0.55; A.legs[1].rotation.x=-s*0.55; A.arms[0].rotation.x=-s*0.45; A.arms[1].rotation.x=A.hatless?s*0.45:-0.5; A.head.rotation.x=0; A.body.position.y=Math.abs(Math.cos(A.ph))*0.9; }
    else { A.legs[0].rotation.x*=0.8; A.legs[1].rotation.x*=0.8; A.body.position.y=0; }
    // a bird close by: he looks up at it
    const look=near<170 ? clamp(wrapA(Math.atan2(r.x-A.x, r.z-A.z)-A.hd),-1.2,1.2) : 0; A.head.rotation.y+=(look-A.head.rotation.y)*Math.min(1,4*dt); if(near<170 && !A.write) A.head.rotation.x=-0.35;
    A.root.position.set(A.x, A.y, A.z); A.root.rotation.y=A.hd;
    // the snatch: low over his head, in the air
    if(!A.hatless && D.stage==='hat' && B.mode==='air' && !W.cover){ const hx=A.x, hz=A.z, top=A.y+44, feet=r.y-HOVER_H;
      if(Math.hypot(r.x-hx, r.z-hz)<20 && feet-top>-8 && feet-top<32) hatSnatch(A, B);
      else if(near<420 && W.t-D.hintT>12){ D.hintT=W.t; hint('Fly low over his head to snatch the hat'); } }
  }
  function hatSnatch(A, B){ const D=W.don; A.hatless=true; A.leaveT=0; A.write=0;
    const h=A.hat; unparent(h); D.root.add(h); D.carrying=h; h.scale.setScalar(1);
    burst(A.x, A.y+46, A.z, 0xf3e3c0, 10, 34, 0.5, 4); if(W.au){ sfxCoin(100); sfxCoo(); }
    sayAt(mobAt.agent, 'Hey! My hat!', 2.4, 'ppl', 'mob:agent'); setTimeout(()=>{ if(D.agent===A) sayAt(mobAt.agent, PICK(['Come back here with that!','That was a three-dollar hat!','Of all the... a bird!']), 2.8, 'ppl', 'mob:agent'); }, 2600);
    say(B, B.gull?'Got it! Nice hat, too.':'Ha! Got his lid!', 2.2);
    timeDeed('hat', B, A.x, A.y, A.z); donStage('carry'); hint('Now bring it up to the Don'); }

  // ---------- each frame: the family's manners, Sal's errands, the story's checks, the pin and the line on the screen ----------
  function donTick(dt){
    const D=W.don; if(!D) return;
    const B=me(), r=B.r, t=W.t, dx=D.x-r.x, dz=D.z-r.z, d=Math.hypot(dx,dz), onRoof=B.mode!=='air' && Math.abs(B.g-D.y)<14 && d<130;
    mobAnim(dt, B, d); talkTick(dt); salTick(dt); agentTick(dt);
    if(D.feastDone){ const F2=D.feastDone; D.feastDone=null; say(F2, F2.gull?'Best fish in Jersey!':'Nice fella, that Don.', 2.2); timeDeed('feast', F2); donStage('owe'); toast('Fed by the family','Lovely fish. Now you owe Don Pellicano a favor.'); }
    // the hat, carried: under the beak of whichever bird you fly
    if(D.carrying){ const h=D.carrying, s=Math.sin(r.head), c=Math.cos(r.head); h.position.set(r.x+s*5, r.y-(B.mode==='air'?7:4.5), r.z+c*5); h.rotation.set(Math.sin(t*5)*0.15*(B.mode==='air'?1:0), r.head, Math.sin(t*3.3)*0.12); }
    if(!W.cover){
      const st=D.stage, air=B.mode==='air';
      if(st==='new'){ if(onRoof) donTalk('meet'); else { D.waitT-=dt*(air?1:0.5); if(D.waitT<=0) salSend('summon'); } }
      else if(st==='meet' || st==='job' || st==='carry'){ if(onRoof) donTalk(st); else if(air && d<300 && Math.abs(r.y-D.y)<140 && t-D.hintT>10){ D.hintT=t; hint(isTouch?'Land beside the Don: Land':'Land beside the Don: E'); }
        else if(air && d<900 && r.y<D.y-40 && t-D.hintT>12){ D.hintT=t; hint(isTouch?'He’s up on the roof. Flap to climb!':'He’s up on the roof. Hold Space to climb!'); } }
      else if(st==='owe' || st==='square'){ D.waitT-=dt*(air?1:0.5); if(st==='square' && (donCold() || D.sal.mode!=='perch')) D.waitT=Math.max(D.waitT, 20);   // (no jobs while he's cold, nor while Sal is out on the trade's errands: g9e_trade)
        if(D.waitT<=0){ if(onRoof) donStage(st==='owe'?'job':'job'); else salSend(st==='owe'?'call':'again'); }
        if(st==='square'){ if(onRoof && !D.hello && !D.talk){ D.hello=true; sayAt(mobAt.don, donCold() ? PICK(['Look who it is.','Nicky. We got company.','I’m busy.']) : PICK(['My friends! Sit, sit.','The gull and the crow! How’s the boardwalk?','Nicky, a crate for our friends.','You eat yet? Have a sardine.']), 3.2, 'bird', 'mob:don'); }
          if(!onRoof && d>300) D.hello=false; } }
      else if(st==='talk1' || st==='talk2' || st==='talk3'){
        if(d>320 || r.y>D.y+180){ if(D.talkOf==='carry' && !D.carrying) talkFinish();   // (the hat already handed over: the rest of it happens anyway)
          else { D.talk=null; D.speaking=null; donStage(D.talkOf); sayAt(mobAt.don, PICK(['Hey! I’m not finished!','Where you going? I’m talking here!']), 2.6, 'bird', 'mob:don'); } }
        else if(onRoof && Math.abs(B.v)<1){ const want=Math.atan2(dx,dz); r.head=wrapA(r.head+clamp(wrapA(want-r.head),-1,1)*2.2*dt); } }
    }
    W.camFocus=(onRoof && d<140) ? [D.x, D.y+26, D.z] : null;
    pinTick(); hudJob();
  }
  // the pin: over the next place to go (the Don, the bucket, the man in gray), the same size on the screen near or far
  function pinTarget(){ const D=W.don, st=D.stage;
    if(st==='meet' || st==='job' || st==='carry') return [D.x, D.y+46, D.z];
    if(st==='feast' && D.feast) return [D.feast.at[0], D.feast.at[1]+16, D.feast.at[2]];
    if(st==='hat' && D.agent) return [D.agent.x, D.agent.y+56, D.agent.z];
    return null; }
  function pinTick(){ const D=W.don, p=pinTarget(), pin=D.pin;
    if(!p || W.cover){ pin.visible=false; return; }
    const c=camera.position, d=Math.hypot(p[0]-c.x, p[1]-c.y, p[2]-c.z), s=clamp(d*0.06, 12, 900), bob=Math.sin(W.t*3)*s*0.08;
    pin.visible=d>60; pin.scale.set(s*0.75, s, 1); pin.position.set(p[0], p[1]+s*0.5+bob, p[2]); }

  // how they carry themselves: heads after the bird you fly, the Don's pouch when he talks, Nicky's wings out to dry, Sal's bobbing
  function mobAnim(dt, B, d){
    const D=W.don, t=W.t, r=B.r, K=D.don, N=D.nicky;
    const lookAt=(o, root, hd, max)=>{ const p=root.position, want=d<520 ? clamp(wrapA(Math.atan2(r.x-p.x, r.z-p.z)-hd),-max,max) : Math.sin(t*0.23+p.x)*0.5; o.rotation.y+=(want-o.rotation.y)*Math.min(1,3*dt); };
    lookAt(K.head, K.root, D.hd, 1.1);
    const don=acSpeech.expression('don');
    K.jaw.rotation.x = don?.jaw ?? (D.speaking==='don' ? 0.14+0.12*Math.sin(t*15) : K.jaw.rotation.x*0.85);
    K.head.rotation.x = don?.head ?? (D.speaking==='don' ? Math.sin(t*4.5)*0.06 : Math.sin(t*0.6)*0.03);
    K.body.position.y=Math.sin(t*1.3)*0.25;
    lookAt(N.head, N.root, -0.35, 1.3);
    N.head.rotation.x = acSpeech.expression('nicky')?.head ?? (D.speaking==='nicky' ? Math.sin(t*12)*0.1 : 0);
    // (a cormorant's habit: wings held out to dry, a while at a time)
    const dry=!D.talk && ((t%22)>13) ? 1 : 0; N.dry=(N.dry||0)+(dry-(N.dry||0))*Math.min(1,2.5*dt);
    for(const w of N.wings){ const s=w.userData.s; w.rotation.z=s*N.dry*2.0+(N.dry>0.6?Math.sin(t*2+s)*0.05:0); w.rotation.x=-N.dry*0.25; }
  }
  // Sal: sitting on the table; or out, to the bird you fly, and back
  function salTick(dt){
    const D=W.don, S=D.sal, t=W.t, B=me(), r=B.r;
    let fly=false;
    if(S.mode==='perch'){ const P=D.salPerch; S.x=P[0]; S.y=P[1]; S.z=P[2]; S.hd=P[3]; S.head.rotation.x=Math.max(0,Math.sin(t*2.2))*0.25; S.body.position.y=0; }
    else {
      let tx, ty, tz; const side=Math.cos(r.head), sid=-Math.sin(r.head);
      if(S.mode==='home'){ const P=D.salPerch; tx=P[0]; ty=P[1]; tz=P[2]; }
      else if(B.mode==='air'){ tx=r.x+side*26-Math.sin(r.head)*6; tz=r.z+sid*26-Math.cos(r.head)*6; ty=r.y+4; }
      else { tx=r.x+side*20; tz=r.z+sid*20; ty=groundAt(tx,tz)+0.2; }
      const dx=tx-S.x, dy=ty-S.y, dz=tz-S.z, dd=Math.hypot(dx,dz), d3=Math.hypot(dx,dy,dz);
      const sp=Math.min(d3/dt, S.mode==='home' ? 300 : 340*(d3>300?1:0.5+d3/600)+(B.mode==='air'?B.v:0)*0.6);
      if(d3>0.5){ S.x+=dx/d3*sp*dt; S.y+=dy/d3*sp*dt; S.z+=dz/d3*sp*dt; }
      if(dd>2) S.hd+=wrapA(Math.atan2(dx,dz)-S.hd)*Math.min(1,6*dt); else if(B.mode!=='air') S.hd+=wrapA(Math.atan2(r.x-S.x,r.z-S.z)-S.hd)*Math.min(1,4*dt); else S.hd+=wrapA(r.head-S.hd)*Math.min(1,4*dt);
      // (over the roofs, not through them)
      const g=groundAt(S.x,S.z); if(d3>30 && S.y<g+14) S.y=g+14;
      const settled=d3<3 && (S.mode==='home' || B.mode!=='air');
      fly=!settled;
      if(S.mode==='out' && d3<60){ S.mode='with'; salArrived(); }
      if(S.mode==='home' && d3<1.5) salHome(true);
      S.body.position.y=fly ? Math.sin(t*13)*0.8 : 0; S.head.rotation.x=fly ? -0.15 : Math.max(0,Math.sin(t*2.6))*0.2;
    }
    for(const w of S.fold) w.visible=!fly; for(const w of S.spread){ w.visible=fly; if(fly) w.rotation.z=w.userData.s*Math.sin(t*16)*0.75; }
    S.body.rotation.x=fly ? 0.15 : 0;
    S.root.position.set(S.x, S.y, S.z); S.root.rotation.y=S.hd;
    S.head.rotation.x=acSpeech.expression('sal')?.head ?? (D.speaking==='sal' ? Math.sin(t*14)*0.12 : S.head.rotation.x);
  }

  // the line on the screen: what comes next, and an arrow that points the way to it
  const _jf=new T.Vector3();
  function hudJob(force){
    if(!W.hud) return; const D=W.don, el=W.hud.querySelector('.job'); if(!el) return;
    const F=timeJob() || (D && DON_JOB[D.stage] ? null : tradeJob());   // (Mr. Finch's errand first, while one is under way: g5_time; then the Don's; then the trade's: g9e_trade)
    const key=F ? 'f:'+F.key : D ? D.stage : '', text=F ? F.text : D ? (DON_JOB[D.stage]||'') : '';
    if(force || el.dataset.s!==key){ el.dataset.s=key; el.querySelector('span').textContent=text; el.classList.toggle('on', !!text); }
    if(!text) return;
    const p=F ? F.pin : pinTarget(), a=el.querySelector('i');
    if(!p){ a.style.display='none'; return; } a.style.display='';
    camera.getWorldDirection(_jf); const c=camera.position, dx=p[0]-c.x, dz=p[2]-c.z, fl=Math.hypot(_jf.x,_jf.z)||1, fx=_jf.x/fl, fz=_jf.z/fl;
    const ang=Math.atan2(dx*(-fz)+dz*fx, dx*fx+dz*fz); a.style.transform='rotate('+ang.toFixed(3)+'rad)';
  }
  // in the journal: where the story stands, and a way to start it again
  function donJournal(){
    if(!W.hud || !W.don) return; const D=W.don, el=W.hud.querySelector('.journal .fam'); if(!el) return;
    const st=D.stage, line= st==='new' ? 'Somebody up on the roof of the Hotel Pelican has heard about you two.' : st==='square' ? 'Friends of the family. Favors done for the Don: '+D.jobs+'.' : (DON_JOB[st]||'')+(D.jobs ? '. Favors done so far: '+D.jobs+'.' : '.');
    el.querySelector('p').textContent=line; el.querySelector('button').style.display=(st==='new' && !D.jobs) ? 'none' : '';
  }
  function donRestart(){ const D=W.don; if(!D) return; D.talk=null; D.speaking=null; D.jobs=0; salHome(true);
    if(D.nicky.hat){ unparent(D.nicky.hat); D.nicky.hat=null; D.nicky.cap.visible=true; } for(const h of D.hats) unparent(h); D.hats=[];
    donStage('new'); D.waitT=8; toast('The Don’s story, from the start','Somebody will come looking for you two.'); }
  function sfxDon(){ if(!sfxOK()) return; const t=actx.currentTime; note(W.au.out,'triangle',hz(-19),t,0.32,0.06); note(W.au.out,'triangle',hz(-14),t+0.16,0.45,0.05); }
  function sfxCoo(){ if(!sfxOK()) return; const t=actx.currentTime; note(W.au.out,'sine',hz(-3),t,0.22,0.05,{slide:hz(-6)}); note(W.au.out,'sine',hz(-1),t+0.26,0.3,0.05,{slide:hz(-7)}); }
