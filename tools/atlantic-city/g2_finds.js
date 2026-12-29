
  // ---------- THE FINDS: food for Tony, money for Vinny, dropped all along the shore ----------
  // Frankfurters, taffy, fries and the like on the boards, the sand and the piers; nickels to silver dollars underfoot;
  // and now and then something better left where only a bird gets to it (a pocket watch on a hotel roof, pearls at a
  // pier's end, a diamond ring on a steeple). Each one glints, so it can be seen from the air; fly low over it (or walk
  // onto it) and it is his. Whichever bird you fly, the haul is the pair's: snacks counted, money in dollars and cents.
  // A find taken turns up again somewhere else a little later. The haul is kept between visits.
  const FIND_KINDS=[
    // food: a snack each
    {id:'dog',      food:1, w:6,   name:'a frankfurter',      at:['deck','deck','pier','sand']},
    {id:'taffy',    food:1, w:5,   name:'salt water taffy',   at:['deck','deck','pier']},
    {id:'fries',    food:1, w:5,   name:'a cone of fries',    at:['deck','pier','sand']},
    {id:'popcorn',  food:1, w:4,   name:'a box of popcorn',   at:['deck','pier']},
    {id:'pretzel',  food:1, w:3,   name:'a pretzel',          at:['deck','town']},
    {id:'icecream', food:1, w:3,   name:'an ice cream cone',  at:['deck','sand']},
    {id:'sandwich', food:1, w:2,   name:'a sandwich',         at:['sand','sand','bench']},
    {id:'clam',     food:1, w:2,   name:'a clam',             at:['shore']},
    {id:'fish',     food:1, w:1.5, name:'a fish',             at:['angler','pierEnd']},
    // money, in cents
    {id:'nickel',   cents:5,    w:9,   name:'a nickel',             at:['deck','deck','sand','pier','town']},
    {id:'dime',     cents:10,   w:7,   name:'a dime',               at:['deck','sand','pier','bench']},
    {id:'quarter',  cents:25,   w:5,   name:'a quarter',            at:['deck','pier','town','bench']},
    {id:'dollar',   cents:100,  w:2,   name:'a silver dollar',      at:['deck','sand','pier','roof']},
    {id:'wallet',   cents:200,  w:1.2, name:'somebody’s wallet',    at:['bench','sand','pier']},
    {id:'watch',    cents:500,  w:0.7, name:'a gold pocket watch',  at:['roof']},
    {id:'pearls',   cents:1000, w:0.5, name:'a string of pearls',   at:['roof','pierEnd']},
    {id:'ring',     cents:2500, w:0.3, name:'a diamond ring',       at:['steeple','roof']} ];
  const FIND_SAY={
    people:['Hey! That was mine!','That bird stole my lunch!','Harold! The gull took your frankfurter!','Shoo! Shoo!','Well, I never!','My taffy!','Of all the nerve!'],
    peopleMoney:['Hey, that’s my nickel!','Did that crow just take my change?','Stop, thief! ...It’s a bird.'] };
  const FIND_LOOK={
    dog:()=>[{g:new T.SphereGeometry(1,10,6), m:bwM(0,1.6,0,6.5,2,2.6), c:0xe2a95e}, {g:new T.CylinderGeometry(1.15,1.15,15,8), m:bwM(0,3.1,0,1,1,1,0,0,Math.PI/2), c:0xb4442c}, {g:new T.BoxGeometry(11,0.5,0.7), m:bwM(0,4.3,0,1), c:0xf0c419}],
    taffy:()=>[{g:new T.CylinderGeometry(1.8,1.8,5,10), m:bwM(0,1.8,0,1,1,1,0,0,Math.PI/2), c:0xf29bb2}, {g:new T.ConeGeometry(1.8,2.6,8), m:bwM(3.6,1.8,0,1,1,1,0,0,Math.PI/2), c:0xfaf2e6}, {g:new T.ConeGeometry(1.8,2.6,8), m:bwM(-3.6,1.8,0,1,1,1,0,0,-Math.PI/2), c:0xfaf2e6}],
    fries:()=>[{g:new T.ConeGeometry(3.2,8,10), m:bwM(0,4,0,1,1,1,Math.PI,0,0), c:0xf6eee0}, {g:new T.BoxGeometry(0.8,5,0.8), m:bwM(-1,8.5,0.3,1,1,1,0,0,0.25), c:0xf2c446}, {g:new T.BoxGeometry(0.8,5,0.8), m:bwM(0.9,8.7,-0.4,1,1,1,0.15,0,-0.2), c:0xf2c446}, {g:new T.BoxGeometry(0.8,5,0.8), m:bwM(0,9,0.8,1,1,1,-0.2,0,0.05), c:0xf2c446}],
    popcorn:()=>[{g:new T.BoxGeometry(5,7,5), m:bwM(0,3.5,0,1), c:0xd6452f}, {g:new T.BoxGeometry(5.2,1.2,5.2), m:bwM(0,5.2,0,1), c:0xfaf2e6}, {g:new T.SphereGeometry(1,8,6), m:bwM(-1,7.4,0.6,1.6), c:0xfff6d8}, {g:new T.SphereGeometry(1,8,6), m:bwM(1.2,7.6,-0.6,1.5), c:0xfff6d8}, {g:new T.SphereGeometry(1,8,6), m:bwM(0,8.2,0,1.4), c:0xf8e7b0}],
    pretzel:()=>[{g:new T.TorusGeometry(2.6,0.9,6,14), m:bwM(-1.6,1,0,1,1,1,Math.PI/2,0,0), c:0x9a5a2a}, {g:new T.TorusGeometry(2.6,0.9,6,14), m:bwM(1.6,1,0,1,1,1,Math.PI/2,0,0), c:0x9a5a2a}],
    icecream:()=>[{g:new T.ConeGeometry(2,6.5,10), m:bwM(0,3.3,0,1,1,1,Math.PI,0,0), c:0xd8a35a}, {g:new T.SphereGeometry(2.4,10,8), m:bwM(0,7.4,0,1), c:0xf4b6c8}],
    sandwich:()=>[{g:new T.BoxGeometry(8,1.4,6), m:bwM(0,0.7,0,1), c:0xe8c890}, {g:new T.BoxGeometry(8.6,0.7,6.4), m:bwM(0,1.7,0,1), c:0x6fae4f}, {g:new T.BoxGeometry(8,1.4,6), m:bwM(0,2.7,0,1), c:0xe8c890}],
    clam:()=>[{g:new T.SphereGeometry(3,10,6,0,Math.PI*2,0,Math.PI/2), m:bwM(0,0,0,1,0.55,0.8), c:0xeadcc4}],
    fish:()=>[{g:new T.SphereGeometry(1,10,6), m:bwM(0,1.6,0,6,1.6,2), c:0x9fb8c8}, {g:new T.ConeGeometry(2.2,3.2,6), m:bwM(-7,1.6,0,1,1,0.4,0,0,Math.PI/2), c:0x7a96a8}],
    nickel:()=>[{g:new T.CylinderGeometry(3,3,0.7,16), m:bwM(0,0.4,0,1), c:0xc8ccd0}],
    dime:()=>[{g:new T.CylinderGeometry(2.6,2.6,0.6,16), m:bwM(0,0.4,0,1), c:0xdfe3e8}],
    quarter:()=>[{g:new T.CylinderGeometry(3.4,3.4,0.7,16), m:bwM(0,0.4,0,1), c:0xd4d8dc}],
    dollar:()=>[{g:new T.CylinderGeometry(4.4,4.4,0.9,18), m:bwM(0,0.5,0,1), c:0xeef0f2}, {g:new T.CylinderGeometry(3.2,3.2,1,18), m:bwM(0,0.6,0,1), c:0xc9cdd2}],
    wallet:()=>[{g:new T.BoxGeometry(8,1.8,5.5), m:bwM(0,0.9,0,1), c:0x6a3a22}, {g:new T.BoxGeometry(5,0.3,3.2), m:bwM(0.6,1.95,0,1), c:0x7cae6a}],
    watch:()=>[{g:new T.CylinderGeometry(3.4,3.4,1.2,18), m:bwM(0,0.6,0,1), c:0xe8b93a}, {g:new T.CylinderGeometry(2.7,2.7,1.3,18), m:bwM(0,0.7,0,1), c:0xfaf6e8}, {g:new T.TorusGeometry(1,0.35,6,10), m:bwM(0,0.6,-4.2,1,1,1,Math.PI/2,0,0), c:0xe8b93a}],
    pearls:()=>{ const a=[]; for(let i=0;i<14;i++){ const t=i/14*Math.PI*2; a.push({g:new T.SphereGeometry(0.95,8,6), m:bwM(Math.cos(t)*4.4,0.9,Math.sin(t)*3.4,1), c:0xf6f0e4}); } return a; },
    ring:()=>[{g:new T.TorusGeometry(2.6,0.6,8,18), m:bwM(0,2.8,0,1), c:0xe8b93a}, {g:new T.OctahedronGeometry(1.5), m:bwM(0,5.8,0,1,1.2,1), c:0xe4f6ff}] };

  // where one may lie: a spot of that kind, or null (the caller tries again)
  function findSpot(at){
    const Y=MAP.DECK_Y;
    if(at==='deck'){ const x=R1(MAP.BW_X0+160, MAP.BW_X1-160), z=R1(28,272); return groundAt(x,z)<=Y+0.5 ? [x,Y,z] : null; }
    if(at==='pier'){ const p=PICK(PIERS), x=p.x+R1(-p.w/2+26, p.w/2-26), z=R1(MAP.BW_Z1+60, p.z1-50); return Math.abs(groundAt(x,z)-Y)<0.5 ? [x,Y,z] : null; }
    if(at==='pierEnd'){ const p=PICK(PIERS), x=p.x+R1(-p.w/2+20, p.w/2-20), z=p.z1-R1(14,44); return Math.abs(groundAt(x,z)-Y)<0.5 ? [x,Y,z] : null; }
    if(at==='angler'){ if(!W.anglers) return null; const x=W.anglers[0]+R1(-60,60), z=W.anglers[1]+R1(-30,14); return Math.abs(groundAt(x,z)-Y)<0.5 ? [x,Y,z] : null; }
    if(at==='sand'){ const x=R1(MAP.BW_X0+300, MAP.BW_X1-300), z=R1(MAP.BW_Z1+50, shoreZ(x)-70); return groundKind(x,z)==='sand' ? [x,groundAt(x,z),z] : null; }
    if(at==='shore'){ const x=R1(MAP.BW_X0+300, MAP.BW_X1-300), z=shoreZ(x)-R1(4,36); return groundKind(x,z)==='sand' ? [x,groundAt(x,z),z] : null; }
    if(at==='town'){ const x=R1(-6400,5400), z=R1(MAP.ARCTIC-200,-40); return groundKind(x,z)==='town' ? [x,MAP.TOWN_Y,z] : null; }
    if(at==='bench'){ if(!W.benches || !W.benches.length) return null; const b=PICK(W.benches), x=b[0]+R1(-8,8), z=b[1]+R1(-3,3); const g=groundAt(x,z); return g>Y+2 && g<Y+20 ? [x,g,z] : null; }
    if(at==='roof'){ const x=R1(-6400,6000), z=R1(-700,-20); if(groundKind(x,z)!=='roof') return null; const g=groundAt(x,z); return g>110 ? [x,g,z] : null; }
    if(at==='steeple'){ if(!W.steeples || !W.steeples.length) return null; const s=PICK(W.steeples); return [s[0], Math.max(groundAt(s[0],s[2]), s[1]-40), s[2]]; }
    return null;
  }
  function findKind(){ let t=0; for(const k of FIND_KINDS) t+=k.w; let v=Math.random()*t; for(const k of FIND_KINDS){ v-=k.w; if(v<=0) return k; } return FIND_KINDS[0]; }
  // put a find down: a kind by weight (or the one given), at one of its spots (near a point, when asked)
  function findPlace(it, kind, near){
    const F=W.finds; let k=kind||findKind(), p=null;
    for(let n=0;n<40 && !p;n++){ p=findSpot(PICK(k.at)); if(p && near && Math.hypot(p[0]-near[0], p[2]-near[1])>near[2]) p=null;
      if(p && F.list.some(o=>o!==it && !o.gone && Math.hypot(o.x-p[0],o.z-p[2])<60)) p=null; }
    if(!p){ k=FIND_KINDS[0]; for(let n=0;n<40 && !p;n++) p=findSpot('deck'); }
    if(!p) p=[0,MAP.DECK_Y,150];
    if(it.m && it.k!==k){ W.finds.root.remove(it.m); it.m=null; }
    it.k=k; it.x=p[0]; it.y=p[1]; it.z=p[2]; it.gone=false; it.ph=Math.random()*6.28; it.gift=null;
    if(!it.m){ it.m=F.proto[k.id].clone(); F.root.add(it.m); }
    it.m.position.set(it.x, it.y+0.2, it.z); it.m.rotation.y=Math.random()*6.28; it.m.visible=true;
    it.gl.material=k.food ? F.glFood : F.glMoney; it.gl.visible=true;
  }
  function buildFinds(){
    const F=W.finds={ list:[], proto:{}, root:new T.Group() }; F.root.name='acw-finds'; add(F.root);
    for(const k of FIND_KINDS){ F.proto[k.id]=solid(bwMerge(FIND_LOOK[k.id]()), 0xffffff, {key:'find', inkW:0.8}); }
    // the glint: a four-pointed star with an ink edge (gold over money, coral over food), always about the same size on the screen
    const star=(key, fill, core)=>tex('glint:'+key, 128, 128, (g,w,h)=>{ g.clearRect(0,0,w,h); const c=w/2;
      const pts=(R,r)=>{ g.beginPath(); for(let i=0;i<8;i++){ const a=i*Math.PI/4-Math.PI/2, q=i%2?r:R; g.lineTo(c+Math.cos(a)*q, c+Math.sin(a)*q); } g.closePath(); };
      g.lineJoin='round'; pts(58,20); g.fillStyle='#141016'; g.fill(); g.lineWidth=9; g.strokeStyle='#141016'; g.stroke();
      pts(50,15); g.fillStyle=fill; g.fill(); g.beginPath(); g.arc(c,c,9,0,Math.PI*2); g.fillStyle=core; g.fill(); }, {clamp:true});
    const gm=t=>new T.SpriteMaterial({map:t, transparent:true, depthWrite:false, depthTest:false, fog:false});   // (over everything: what stands in the way is worked out in findsTick)
    F.glMoney=gm(star('money','#f0c040','#fff8d8')); F.glFood=gm(star('food','#e8603c','#fff3d8'));
    const N=Math.round((64*(W.quality||1)+6)*(TODAY() ? 0.55 : 1));   // (in the winter there is little to pick up)
    for(let i=0;i<N;i++){ const gl=new T.Sprite(F.glMoney); gl.renderOrder=12; F.root.add(gl); const it={gl, m:null}; F.list.push(it); }
    // a few close to where the two of them start, so the first glints are in sight at once
    const start=[196,232];
    F.list.forEach((it,i)=>findPlace(it, i<3 ? FIND_KINDS[i===1?9:i] : null, i<6 ? [start[0], start[1], 700] : null));
  }
  function haulLoad(){ try{ const h=JSON.parse(localStorage.getItem('acw_haul')||'null'); if(h && isFinite(h.food) && isFinite(h.cents)){ const H={food:h.food|0, cents:h.cents|0, cents87:(h.cents87|0)+(h.cents89|0), centsNow:h.centsNow|0, best:h.best||null,
      old:h.old && typeof h.old==='object' ? Object.assign({}, h.old) : {}, keep:Array.isArray(h.keep) ? h.keep.filter(k=>KEEPS[k]) : [], sack:Array.isArray(h.sack) ? h.sack.filter(k=>MARVELS[k]).slice(0,8) : [], tr:h.tr && typeof h.tr==='object' ? h.tr : {}, pawn:h.pawn && typeof h.pawn==='object' ? {n:h.pawn.n|0, sold:h.pawn.sold|0, met:h.pawn.met|0} : {}};
      oldFix(H); return H; } }catch(_){} return {food:0, cents:0, cents87:0, centsNow:0, best:null, old:{}, keep:[], pawn:{}, sack:[], tr:{}}; }
  function haulSave(){ if(W.haul) oldFix(W.haul); try{ localStorage.setItem('acw_haul', JSON.stringify(W.haul)); }catch(_){} }

  // ---------- what the 1927 money is, piece by piece, and what it fetches a hundred years on ----------
  // The 1927 purse is counted in cents, and beside it the pieces it is made of: so many nickels, dimes, quarters and silver
  // dollars, so much in paper (the big bills of before July 1929), and the watch, the pearls, the ring. Whenever the purse
  // goes down (put by at the bank, a coin for Mac) the pieces go with it, the small change first; cents not counted out as
  // pieces (an old saved game, change from a bill) are loose change. Over the pipe a collector pays for each piece: the
  // coins of 1927 were silver (all but the nickel), and these are as good as new. The prices are the game's own.
  const OLD={
    nickel: {face:5,    buy:150,    one:'a Buffalo nickel',                   many:'Buffalo nickels'},
    dime:   {face:10,   buy:400,    one:'a Mercury dime (silver)',            many:'Mercury dimes (silver)'},
    quarter:{face:25,   buy:1100,   one:'a Standing Liberty quarter (silver)', many:'Standing Liberty quarters (silver)'},
    bills:  {face:1,    buy:30,     one:'big old paper money'},
    b5:     {face:500,  buy:6000,   one:'a big old five-dollar bill',          many:'big old five-dollar bills', paper:1},
    b10:    {face:1000, buy:8000,   one:'a big old ten-dollar bill',           many:'big old ten-dollar bills', paper:1},
    b20:    {face:2000, buy:10000,  one:'a big old twenty-dollar bill',        many:'big old twenty-dollar bills', paper:1},
    dollar: {face:100,  buy:5000,   one:'a Peace dollar (silver)',            many:'Peace dollars (silver)'},
    watch:  {face:500,  buy:65000,  one:'a gold pocket watch',                many:'gold pocket watches'},
    pearls: {face:1000, buy:30000,  one:'a string of pearls',                 many:'strings of pearls'},
    ring:   {face:2500, buy:150000, one:'a diamond ring, old cut',            many:'diamond rings, old cut'},
    gold:   {face:2000, buy:320000, one:'a twenty-dollar gold piece',          many:'twenty-dollar gold pieces', gold:1} };   // (nearly an ounce of gold: $20.67 an ounce then, some $3,700 now; she pays $3,200 for two a week: g9e_trade)
  const OLD_ORDER=['nickel','dime','quarter','bills','b5','b10','b20','dollar','watch','pearls','ring','gold'], LOOSE_BUY=20;   // (loose change: twenty times its face)
  // the keepsakes: three old things in the three old buildings, in 1927 only; not money, so the bank won't take them
  const KEEPS={
    spyglass:{room:'lh',      buy:12000, name:'a brass spyglass',            note:'Somebody climbed 228 steps for the view and left this on the sill.'},
    spoon:   {room:'lucy',    buy:4500,  name:'a silver souvenir spoon',     note:'An elephant on the handle. Ten cents a tour, and somebody dropped this.'},
    record:  {room:'sultana', buy:3500,  name:'a dance record, 78 rpm',      note:'Fresh from the bandstand, still in its paper sleeve.'} };
  function oldFace(O){ let f=0; for(const k of OLD_ORDER) f+=(O[k]|0)*OLD[k].face; return f; }
  function oldAdd(H, id, c){ const O=H.old||(H.old={}); if(id==='wallet') O.bills=(O.bills|0)+c; else if(OLD[id]) O[id]=(O[id]|0)+(id==='bills' ? c : 1); }
  function oldFix(H){ const O=H.old && typeof H.old==='object' ? H.old : (H.old={}); for(const k of Object.keys(O)) if(!OLD[k] || !((O[k]|0)>0)) delete O[k]; else O[k]|=0;
    let over=oldFace(O)-Math.max(0, H.cents|0), broke=false;
    for(const k of OLD_ORDER){ if(over<=0) break; if(k==='bills'){ const t=Math.min(O.bills|0, Math.ceil(over/100)*100); O.bills=(O.bills|0)-t; over-=t; } else while(over>0 && (O[k]|0)>0){ O[k]--; over-=OLD[k].face; broke=true; } }
    if(broke && over<=-100) O.bills=(O.bills|0)+Math.floor(-over/100)*100;   // (a piece broken to pay: the change comes back in ones, not loose coin)
    for(const k of Object.keys(O)) if(!(O[k]>0)) delete O[k]; }
  // what the collector sees on the counter: a line for each kind, with the offer (cents of today's money)
  // (paper: she pays the full collector price for so much face value a week; past that she has a drawer full, and pays less: g9e_trade)
  function oldLots(H){ oldFix(H); const L=[], O=H.old; let pf=paperWeek(), gw=goldWeek();
    for(const k of OLD_ORDER){ const n=O[k]|0; if(!n) continue; const q=OLD[k], paper=k==='bills' || q.paper, face=k==='bills' ? n : n*q.face;
      let full=n*q.buy, c=paper ? Math.round(full*paperRate(pf, face)) : full; if(paper) pf+=face;
      let held=0; if(q.gold){ c=0; let ns=0; for(let i=0;i<n;i++){ const r=goldRate(gw+i); if(r>0){ c+=Math.round(q.buy*r); ns++; } } gw+=ns; held=n-ns; if(!ns) continue; full=ns*q.buy; }
      const m=n-held; L.push(k==='bills' ? {k, n:1, name:'Big old paper money, '+money(n)+' of it', c, face, paper:1, low:c<full} : {k, n:m, name:m>1 ? m+' '+q.many : q.one.charAt(0).toUpperCase()+q.one.slice(1), c, face:m*q.face, paper:paper?1:0, gold:q.gold?m:0, held, low:c<full}); }
    const loose=(H.cents|0)-oldFace(O); if(loose>0) L.push({k:'loose', n:1, name:'Old loose change, '+money(loose), c:loose*LOOSE_BUY});
    for(const id of H.keep||[]){ const q=KEEPS[id]; if(q) L.push({k:id, n:1, name:q.name.charAt(0).toUpperCase()+q.name.slice(1), c:q.buy, keep:1}); }
    return L; }
  const money=c=>'$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});   // (with commas: a lot sold in 1987 fills a purse with millions)
  // ---------- money belongs to its year: three pockets ----------
  // Old money (1927's coins and big bills) spends in 1927 and 1929. 1987's money spends in 1987, and is still good money
  // today: carried through, it goes in with today's. Today's money spends only today: in 1987 the bills look like play money
  // (big off-centre portraits, colours, a ribbon that moves), and in the twenties nobody has seen a small bill at all, let
  // alone one dated sixty years on. Money from later than the year they are in is carried, held, and good for nothing there.
  const purse=()=>TODAY() ? (W.haul.centsNow|0) : Y87() ? (W.haul.cents87|0) : (W.haul.cents|0);
  const heldLater=()=>{ const H=W.haul||{}; return TODAY() ? 0 : Y87() ? (H.centsNow|0) : (H.centsNow|0)+(H.cents87|0); };   // (later money, carried where it is no good)
  function haulArrive(){ const H=W.haul; if(!H) return; const B=me();
    if(TODAY() && (H.cents87|0)>0){ const c=H.cents87|0; H.centsNow=(H.centsNow|0)+c; H.cents87=0; haulSave(); hudHaul(true);
      setTimeout(()=>{ if(W.on && TODAY()) toast('1987 money still spends', money(c)+' from 1987 still spends here. A dollar’s a dollar, even an old one.'); }, 5600); return; }
    const held=heldLater(); if(!held || !B) return;
    setTimeout(()=>{ if(!W.on || !me()) return; const b=me(), O=mate(), y87=Y87();
      say(b, birdTxt(BIRD_STORY[y87 ? 'fund1' : 'fund2'], b), 3.2);
      if(O) setTimeout(()=>{ if(W.on && O) say(O, birdTxt(BIRD_STORY.fund3, O), 2.6); }, 3400); }, 7800); }
  function findTake(it, B){
    const k=it.k, r=B.r, gift=it.gift; it.gift=null; it.gone=true; it.back=it.once ? Infinity : W.t+R1(24,48); it.m.visible=false; it.gl.visible=false;
    const H=W.haul; if(k.food) H.food++; else { if(TODAY()) H.centsNow=(H.centsNow|0)+k.cents; else if(Y87()) H.cents87=(H.cents87|0)+k.cents; else { H.cents+=k.cents; oldAdd(H, k.id, k.cents); } if(!H.best || k.cents>H.best.cents) H.best={name:k.name, cents:k.cents}; }
    haulSave(); hudHaul(true);
    if(k.food){ burst(it.x, it.y+4, it.z, 0xe8c890, 9, 30, 0.45, 3); if(W.au) sfxMunch(); }
    else { burst(it.x, it.y+4, it.z, 0xf0c040, 12, 46, 0.55, 4); if(W.au) sfxCoin(k.cents); }
    // what he says, and what the people nearby say about it
    const FS=NOW()?FIND_SAY_NOW:FIND_SAY;
    if(k.cents>=100) toast('★ '+k.name.charAt(0).toUpperCase()+k.name.slice(1)+'!', money(k.cents)+'. The haul so far: '+H.food+' snacks and '+money(purse())+'.');
    else if(k.food && H.food%10===0) toast(H.food+' snacks!', B.gull ? 'Tony is a gull with an appetite.' : 'Vinny’s eating like a gull.');
    if(k.cents>=100 || Math.random()<0.5) say(B, birdOne(B, k.food ? 'eat' : 'cash'), 2.4);
    else if(Math.random()<0.3){ const O=mate(); if(O && Math.hypot(O.r.x-r.x,O.r.z-r.z)<200) say(O, birdOne(O,'mate'), 2.4); }
    if(it.onTake) it.onTake(it, B);
    if(k.cents>=500) timeDeed('prize', B, it.x, it.y, it.z, {name:k.name});   // (a rich find is talked about: g5_time)
    if(gift) mindGift(gift, it, B);   // (tossed to him: g_mind.js)
    else if(!it.quiet && !mindSnatch(it, B) && Math.random()<0.7){ let best=null, bd=140; const rec={};
      for(const q of attention.around(it.x,it.z)){ if(Math.abs(q.x-it.x)>(q.L||0)+150 || Math.abs(q.z-it.z)>(q.L||0)+150) continue; pplPos(q,rec); const d=Math.hypot(rec.x-it.x, rec.z-it.z); if(d<bd && Math.abs(rec.y-it.y)<30){ bd=d; best=q; } }
      if(best){ const q=best, rp={}; sayAt(()=>{ pplPos(q,rp); return [rp.x, rp.y+52*q.sc, rp.z]; }, FRESH.pick(k.food?FS.people:FS.peopleMoney), 2.8, 'ppl', 'find:local', q); } }
  }
  // 1927 is the year when money is easy (the steward's wish): there is always some of it lying about near the birds. What has
  // been left far behind is put down again nearer, ahead of him, where he is not looking just then; no more of it than elsewhere
  // in all, so nothing is added to what is drawn.
  const EASY={t:0, near:8, r:620};
  function easyMoney(F, r, t){ if(W.era!=='1927' || W.cover || IN.room || t<EASY.t) return; EASY.t=t+3; let n=0, far=null, fd=2300;
    for(const it of F.list){ if(it.gone || it.once || it.gift || !it.k) continue; const d=Math.hypot(it.x-r.x,it.z-r.z); if(!it.k.food && d<EASY.r) n++; else if(d>fd){ fd=d; far=it; } }
    if(n>=EASY.near || !far) return; const K=FIND_KINDS.filter(k=>!k.food && k.w>0); let s=0; for(const k of K) s+=k.w; let v=Math.random()*s, k=K[0]; for(const q of K){ v-=q.w; if(v<=0){ k=q; break; } }
    const a=r.head+(Math.random()-0.5)*2.4, x=clamp(r.x+Math.sin(a)*330, MAP.BW_X0+100, MAP.BW_X1-100), z=clamp(r.z+Math.cos(a)*200, 40, 700); const ox=far.x, oz=far.z; findPlace(far, k, [x,z,260]); if(Math.hypot(far.x-r.x,far.z-r.z)<120 && far.x!==ox) EASY.t=t+1.5; }
  function findsTick(dt){
    const F=W.finds; if(!F) return; const B=me(), r=B.r, c=camera.position, t=W.t, feet=r.y-HOVER_H; easyMoney(F, r, t);
    for(const it of F.list){
      if(it.gone){ if(t>=it.back) findPlace(it); continue; }
      const dx=it.x-c.x, dy=it.y-c.y, dz=it.z-c.z, d=Math.sqrt(dx*dx+dy*dy+dz*dz);
      it.m.visible=d<1400; if(it.m.visible) it.m.rotation.y+=dt*0.5;
      // its glint: about the same size on the screen near or far; hidden when a building stands between it and the lens
      // (looked at a few times a second, in turn: the ground's heights along the line of sight)
      if(d<3800){ const s=clamp(d*0.05,10,170)*(0.85+0.22*Math.sin(t*4.2+it.ph)), gy=it.y+8+s*0.4;
        if(!(it.seeT>t)){ it.seeT=t+0.25+Math.random()*0.1; it.hid=false;
          for(let q=1;q<=7;q++){ const f=q/8, x=c.x+(it.x-c.x)*f, z=c.z+(it.z-c.z)*f, y=c.y+(gy-c.y)*f; if(groundAt(x,z)>y+2){ it.hid=true; break; } } }
        it.gl.visible=!it.hid && !SL.shot;   // (nothing glints before a blow that is being looked at: g_slam.js)
        it.gl.scale.set(s,s,1); it.gl.position.set(it.x, gy, it.z); }
      else it.gl.visible=false;
      // the bird over it, low enough to snatch it (or walking onto it)
      const bx=it.x-r.x, bz=it.z-r.z; if(bx*bx+bz*bz<22*22 && feet-it.y>-8 && feet-it.y<34 && !W.cover) findTake(it, B);
    }
  }
  function sfxCoin(c){ if(!sfxOK()) return; const t=actx.currentTime, k=c>=100?1.4:1; note(W.au.out,'triangle',hz(31),t,0.12,0.07*k); note(W.au.out,'triangle',hz(36),t+0.07,0.35,0.07*k); if(c>=100) note(W.au.out,'sine',hz(43),t+0.16,0.7,0.05); }
  function sfxMunch(){ if(!sfxOK()) return; const t=actx.currentTime; for(let i=0;i<3;i++) hit(W.au.out, t+i*0.09, 0.06, 0.09, 1300+i*320, 'bandpass'); }
