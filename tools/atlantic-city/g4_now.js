  // ---------- ATLANTIC CITY TODAY: through the old drainpipe under the boards, a hundred years on ----------
  // The same island, the same sea, the same boards. The great hotels are casinos of glass now (the Pelican still stands,
  // lit up like a wedding cake), the piers have shops and rides whose lights chase all night, the trolley is gone and the
  // jitneys run instead, and the people wear T-shirts and hold their telephones up at the birds. The world is built again,
  // whole, for the other year (travel); the haul, the sights, the hour and the bird you fly go through with you.
  // Every name on every sign is the game's own.
  const NOW_YEAR=Math.max(2026, new Date().getFullYear());
  const SHOPS_NOW=(()=>{ const P=[{bg:'#ff4a8a',fg:'#ffffff'},{bg:'#141016',fg:'#6fe8ff'},{bg:'#2a8ad8',fg:'#fff36a'},{bg:'#f8d030',fg:'#141016'},{bg:'#ffffff',fg:'#e8303c'},{bg:'#2fc0a0',fg:'#ffffff'},{bg:'#141016',fg:'#ff5ab4'},{bg:'#8a5ae0',fg:'#ffffff'}];
    return ['T-SHIRTS 3 FOR $10','PIZZA BY THE SLICE','SALT WATER TAFFY','FROZEN YOGURT','ARCADE','PHONE CASES','SUNGLASSES','SMOOTHIES','FUNNEL CAKES','CHEESESTEAKS','GIFT SHOP','TATTOOS',
      'PSYCHIC • TAROT','FUDGE','CRAB SHACK','BUBBLE TEA','ICE CREAM','SUNSCREEN • TOWELS','FRESH-CUT FRIES','HOT DOGS','LEMONADE','CASH FOR GOLD','PRIZE ARCADE','KARAOKE BAR',
      'ICED COFFEE','TACOS','POKE BOWLS','VR ARCADE','SNEAKERS','SURF SHOP','BIKE RENTALS','ROLLING CHAIRS'].map((t,i)=>[t, Object.assign({font:'Anton'}, P[(i*3)%P.length])]); })();
  // what a world leaves on W when it is built, cleared before the next one is (so nothing of one year haunts the other)
  const WORLD_KEYS=['ballroom','horseRig','hipp','anglers','carousel','carouselAt','wheel','wheelAt','lighthouse','beam','lucyP','lucy','umbrellas','guards','sculpts','chairs','chairB',
    'trolleys','trolB','cars','carB','liner','sails','sailB','rum','flock','flockB','planeAt','jitneys','jitB','cruise','jets','jetB','drop','dropAt','screenAt','statue','portal','lamps','benches','flagSpots','horseSplashT','finch','lots','pawnAt','lots89','lotsNow','shutAt','emptyAt'];

  // ---------- what they say today ----------
  const LINES_NOW={
    tony:['Watch your fries! The gulls here are criminals!','Get a picture, he’s posing!','Is that gull wearing sunglasses?','Ma, the seagull has a gold chain!','Don’t feed it, Kevin!','A gull in shades. Going viral.','He’s eyeing your pizza, babe.','Okay, that gull is iconic.','He took my funnel cake!'],
    vinny:['A crow in a scarf? This town, I swear.','He’s looking at my phone!','Crows remember faces, you know.','Is that crow judging me?','Mind your earrings, he likes shiny stuff.','Hey, crow! Smile!','Most stylish crow I ever saw.','Get a video of the crow!'],
    bw:['Where’d we park?','My phone’s at three percent.','Text me when you’re at the casino.','You can still ride the rolling chairs!','Is it hot or is it me?','Taffy for Grandma, don’t forget.','Two-for-one T-shirts!','Did you put on sunscreen?','I’m down twenty bucks already.','Remember when the Golden Gull was right there?','Half these stores are empty now.','My grandma came down on the bus every month in the eighties.','They should build something on that lot.','The Backbeat used to be the Sultana, you know. Domes and everything.','Selfie! Everybody squeeze in!','Fries! Get your fries!','This boardwalk is a hundred years old, you know.','Let’s hit the outlets after.','Free Wi-Fi out here!'],
    rail:['Look, dolphins!','Is that a cruise ship?','The ocean’s so loud.','Smell that sea air!'],
    beach:['Who has the sunscreen?','Keep the gulls off the cooler!','Put the phone down, we’re at the beach!','Who brought the speaker?','I buried the car keys. Again.','Is the water cold?'],
    surf:['It’s freezing!','Wave!','Boogie board race!','Whoa!','Here comes a big one!'],
    shore:['Look, a crab!','Shells!','Watch out for jellyfish!'],
    pier:['The wheel! Let’s go up!','I won a giant banana!','Hold my lemonade.','Look how high that ride goes!','I am NOT going on the drop tower.'],
    stand:['What a crowd!'],
    angler:['Not a bite all morning.','Stripers running yet?','Hey! Beak off the bait, bird!','Shh. You’ll spook ’em.'],
    guard:['Swim near the stand!','Red flag, out of the water!','Everybody out by five!'],
    town:['Jitney’s here!','Two bucks to the other end of town?','Anybody got a charger?','Is this the bus to the casino?','Green light, let’s go!','Another empty lot.','This block used to be all houses.'],
    chair:['Faster, buddy!','My grandma rode in one of these!','Is there a cup holder in this thing?'],
    bench:['Taking a break.','My feet!','Nice day, huh, bird?'],
    night:['Look at all the lights!','Let’s hit the casino!','The wheel’s doing the rainbow thing!','Is the club open yet?','Fireworks tonight!'],
    tonySelf:['Vin, everybody’s got a little TV in their hand!','A hundred years and still fries. Beautiful.','They knocked down the Gull, Vin. MY Gull. It’s a parking lot!','They never look up from them little screens.','Where’d all the hats go?','Half the shops on the boards got FOR LEASE signs.'],
    vinnySelf:['Shiny stuff everywhere, Tony. Everywhere!','Tony, the buildings are made of mirrors!','This the future? Smells like fries.','Nobody wears a hat no more.','The Pelican’s still standing. The Don’d be proud.','The Heron’s all dark, Tony. Somebody lost a fortune.','Look at the empty lots, Tony. Somebody oughta buy ’em.'] };

  // ---------- the sights: 1927's, and today's ----------
  // (and the Junction, the chamber under the boards the pipe comes out in: in the journal of every year, g9c_junction)
  const SIGHT_JN={id:'junction', name:'The Junction', test:()=>false, note:'A round brick chamber under the boards where the old pipes meet, with a year over each one.'};
  SIGHTS.push({id:'portal', name:'The Glowing Drainpipe', test:()=>false, note:'Under the boardwalk, a light in an old pipe. Crawl in, and you come out somewhere else entirely.'}, SIGHT_JN);
  const SIGHTS_1927=SIGHTS.slice();
  const hotelAt=(id,dy)=>()=>{ const h=HOTELS.find(q=>q.id===id); return h&&[h.cx,h.top-(dy||0),h.cz]; };
  const SIGHTS_NOW=[
    {id:'nportal', name:'The Pipe Back to 1927', test:()=>false, note:'The same old pipe under the boards. Crawl back in to the Junction, and home.'},
    SIGHT_JN,
    {id:'ngull', name:'Where the Golden Gull Stood', at:hotelAt('gullLot',110), r:420, note:'Tony’s hotel stood here for ninety-odd years, a casino for the last forty. They blew it up and paved the spot. Twenty dollars to park.'},
    {id:'nsultana', name:'The Backbeat', at:hotelAt('sultana',160), r:420, note:'The Sultana Palace, sold and named for music. Down came the onion domes and the minarets, and the palace was painted black. The 1927 lobby is still inside.'},
    {id:'nheron', name:'The Shut Casino', at:hotelAt('heron',220), r:400, note:'The Heron closed one summer and never opened again. Dull glass, plywood on the doors, two letters gone from the sign. For sale.'},
    {id:'nosprey', name:'The Towers That Never Came', at:hotelAt('ospreyLot',120), r:380, note:'The billboard from 1989 is still up, peeling. Nothing was ever built. Forty years of weeds, and a few trees.'},
    {id:'nlease', name:'For Lease', test:B=>!!W.shutAt && B.r.y<MAP.TOWN_Y+240 && W.shutAt.some(s=>Math.abs(s[0]-B.r.x)<s[1]/2+30 && Math.abs(s[2]-B.r.z)<120), note:'About one shop in four on the boards stands empty behind a roll-down gate.'},
    {id:'nempty', name:'Empty Lots in Town', test:B=>!!W.emptyAt && B.r.y<MAP.TOWN_Y+400 && B.r.z<-150 && W.emptyAt.some(e=>Math.abs(e.x-B.r.x)<e.w/2+20 && Math.abs(e.z-B.r.z)<e.d/2+20), note:'Where houses and shops came down and nothing went up. About sixty-six thousand people lived here in 1930; now it is about thirty-eight thousand.'},
    {id:'npelican', name:'The Old Pelican', at:hotelAt('pelican',60), r:320, note:'Still standing after a hundred years, and lit up at night like a wedding cake.'},
    {id:'nstatue', name:'A Statue of the Don', test:B=>W.statue && Math.hypot(W.statue[0]-B.r.x, W.statue[2]-B.r.z)<110 && Math.abs(W.statue[1]-B.r.y)<120, note:'Bronze, on the Pelican’s terrace: DON PELLICANO, FRIEND OF THE BOARDWALK. Nobody remembers why.'},
    {id:'nscreen', name:'The Big Screen', at:()=>W.screenAt, r:440, note:'A wall of lights as big as a hotel, and it never stops talking.'},
    {id:'nmarigold', name:'The Marigold Casino', at:hotelAt('marigold',120), r:440, note:'Amber glass where the twin domes stood. Two little glass domes, for old times’ sake.'},
    {id:'nwheel', name:'The Light-Up Wheel', at:()=>W.wheelAt, r:460, note:'Where the old wheel turned: lights in every colour, chasing all night.'},
    {id:'ndrop', name:'The Drop Tower', at:()=>W.dropAt, r:300, note:'Up slow, down fast. People pay money for this.'},
    {id:'ncarousel', name:'The Carousel', at:()=>W.carouselAt, r:300, note:'Still going round after all these years.'},
    {id:'nshops', name:'The Pier Shops', at:()=>W.ballroom, r:520, note:'The ballroom pier is all shops and restaurants now. No diving horse.'},
    {id:'nhipp', name:'Hippodrome Hall', at:()=>W.hipp, r:560, note:'The green dome made it. Live music tonight.'},
    {id:'nlucy', name:'Lucy, Still Standing', at:()=>W.lucy, r:700, note:'A hundred years on, she’s still there at Margate. Some things don’t change.'},
    {id:'nlighthouse', name:'The Old Lighthouse', at:()=>W.lighthouse, r:520, note:'Still at the inlet, still turning its light at night.'},
    {id:'nplane', name:'The Banner Plane', test:B=>W.planeAt && Math.hypot(W.planeAt[0]-B.r.x, W.planeAt[1]-B.r.y, W.planeAt[2]-B.r.z)<320, note:'ALL-YOU-CAN-EAT CRAB LEGS, it says. Tony is interested.'},
    {id:'njitney', name:'A Jitney', test:B=>W.jitneys && W.jitneys.some(j=>j.px!=null && Math.hypot(j.px-B.r.x,j.pz-B.r.z)<220 && B.r.y<300), note:'Little blue buses up and down Pacific Avenue, day and night. The trolley’s long gone.'},
    {id:'ncruise', name:'The Cruise Ship', test:B=>W.cruise && Math.hypot(W.cruise.x-B.r.x, 6600-B.r.z)<1200, note:'A floating hotel, bigger than the casinos.'},
    {id:'njets', name:'Jet Skis', test:B=>W.jets && W.jets.some(j=>j.px!=null && Math.hypot(j.px-B.r.x,j.pz-B.r.z)<200 && B.r.y<200), note:'Loud, fast, and no fish anywhere near them.'},
    {id:'nchair', name:'Still Rolling Chairs!', test:B=>W.chairs && W.chairB && W.chairs.some((c,i)=>{ const m=new T.Matrix4(); W.chairB.m.getMatrixAt(i,m); return Math.hypot(m.elements[12]-B.r.x, m.elements[14]-B.r.z)<120 && B.r.y<MAP.DECK_Y+150; }), note:'A hundred years, and they still push these along the boards.'},
    {id:'nselfie', name:'Your Picture Taken', test:B=>B.mode==='ground' && B.gk==='deck' && B.groundT>5, note:'Stand still on the boards and somebody takes your picture with a telephone.'},
    {id:'nnight', name:'The Strip at Night', test:B=>W.night>0.8 && B.r.y>420, note:'Glass towers lit floor by floor, crowns of colour, and the old Pelican glowing.'},
    {id:'nguard', name:'The Beach Patrol', test:B=>W.guards && W.guards.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<140 && B.r.y<s[1]+200), note:'Red suits, a tall chair and a rowboat. Some things never change.'},
    {id:'nsculpt', name:'Sand Sculptures', test:B=>W.sculpts && W.sculpts.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<160 && B.r.y<s[1]+160), note:'Still sculpting the sand by the boards. Tip jar optional.'},
    {id:'nswim', name:'A Swim', test:B=>B.mode==='water' && B.r.z<shoreZ(B.r.x)+300, note:'Tony bobs among the boogie boards. Nobody is sure about this.'},
    {id:'nperch', name:'A Perch on the Rail', test:B=>B.mode==='ground' && (B.gk==='rail' || B.gk==='lamp'), note:'The classic spot, a hundred years on. Still the best seat on the boards.'} ];

  // ---------- the finds today ----------
  const FIND_1927=FIND_KINDS.slice();
  const FIND_NOW=[
    {id:'dog',      food:1, w:5,   name:'a hot dog',            at:['deck','deck','pier','sand']},
    {id:'pizza',    food:1, w:6,   name:'a slice of pizza',     at:['deck','deck','pier']},
    {id:'fries',    food:1, w:6,   name:'boardwalk fries',      at:['deck','pier','sand']},
    {id:'funnel',   food:1, w:3,   name:'a funnel cake',        at:['deck','pier']},
    {id:'taffy',    food:1, w:3,   name:'salt water taffy',     at:['deck','pier']},
    {id:'icecream', food:1, w:3,   name:'a soft-serve cone',    at:['deck','sand']},
    {id:'sandwich', food:1, w:2,   name:'half a cheesesteak',   at:['sand','bench','town']},
    {id:'clam',     food:1, w:2,   name:'a clam',               at:['shore']},
    {id:'fish',     food:1, w:1.5, name:'a fish',               at:['angler','pierEnd']},
    {id:'quarter',  cents:25,    w:9,    name:'a quarter',                  at:['deck','deck','sand','pier','town']},
    {id:'bill',     cents:100,   w:6,    name:'a dollar bill',              at:['deck','sand','pier','bench']},
    {id:'chip5',    cents:500,   w:2.5,  name:'a five-dollar casino chip',  at:['deck','town','roof']},
    {id:'shades',   cents:1500,  w:0.8,  name:'somebody’s sunglasses',      at:['sand','bench']},
    {id:'bill20',   cents:2000,  w:0.8,  name:'a twenty-dollar bill',       at:['bench','sand','pier']},
    {id:'chip100',  cents:10000, w:0.25, name:'a hundred-dollar chip',      at:['roof','pierEnd']},
    {id:'ring',     cents:25000, w:0.15, name:'a diamond ring',             at:['steeple','roof']} ];
  Object.assign(FIND_LOOK, {
    pizza:()=>[{g:new T.CylinderGeometry(9,9,1.2,8,1,false,-0.35,0.7), m:bwM(-4,0.6,0,1), c:0xf2c44a}, {g:new T.CylinderGeometry(9.2,9.2,1.8,8,1,false,-0.35,0.7), m:bwM(-4,0.4,0,1,1,1), c:0xc88a42},
      {g:new T.CylinderGeometry(1.1,1.1,0.6,8), m:bwM(1.2,1.4,0.6,1), c:0xc8302a}, {g:new T.CylinderGeometry(1.1,1.1,0.6,8), m:bwM(3.4,1.4,-0.8,1), c:0xc8302a}],
    funnel:()=>[{g:new T.CylinderGeometry(5.6,5.6,0.6,16), m:bwM(0,0.3,0,1), c:0xf6f6f2}, {g:new T.TorusGeometry(3.2,1.2,6,12), m:bwM(0,1.6,0,1,1,1,Math.PI/2,0,0), c:0xd8a058},
      {g:new T.TorusGeometry(1.6,1.0,6,10), m:bwM(0.4,2.4,0.3,1,1,1,Math.PI/2,0,0), c:0xe0aa62}, {g:new T.SphereGeometry(1.6,8,6), m:bwM(0,3.2,0,1,0.4,1), c:0xfbf8f0}],
    bill:()=>[{g:new T.BoxGeometry(9,0.3,4.2), m:bwM(0,0.4,0,1,1,1,0,0,0.05), c:0x9cc89a}, {g:new T.BoxGeometry(3,0.32,2.4), m:bwM(0,0.45,0,1), c:0x5a8a5a}],
    bill20:()=>[{g:new T.BoxGeometry(9,0.3,4.2), m:bwM(0,0.4,0,1,1,1,0,0,-0.05), c:0xb8d4a8}, {g:new T.BoxGeometry(3,0.32,2.4), m:bwM(0,0.45,0,1), c:0x4a7a5a}, {g:new T.BoxGeometry(9,0.3,4.2), m:bwM(1,0.8,0.6,1,1,1,0,0.4,0), c:0xb8d4a8}],
    chip5:()=>[{g:new T.CylinderGeometry(3.4,3.4,0.9,18), m:bwM(0,0.5,0,1), c:0xd6302a}, {g:new T.CylinderGeometry(2.4,2.4,1.0,18), m:bwM(0,0.55,0,1), c:0xf6f2e8}, {g:new T.CylinderGeometry(1.7,1.7,1.1,18), m:bwM(0,0.6,0,1), c:0xd6302a}],
    chip100:()=>[{g:new T.CylinderGeometry(3.6,3.6,0.9,18), m:bwM(0,0.5,0,1), c:0x18161c}, {g:new T.CylinderGeometry(2.6,2.6,1.0,18), m:bwM(0,0.55,0,1), c:0xe8b93a}, {g:new T.CylinderGeometry(1.8,1.8,1.1,18), m:bwM(0,0.6,0,1), c:0x18161c}],
    shades:()=>[{g:new T.CylinderGeometry(2.2,2.2,0.6,14), m:bwM(-2.6,0.6,0,1,1,0.8), c:0x18161c}, {g:new T.CylinderGeometry(2.2,2.2,0.6,14), m:bwM(2.6,0.6,0,1,1,0.8), c:0x18161c},
      {g:new T.BoxGeometry(1.6,0.5,0.5), m:bwM(0,0.7,0.6,1), c:0xe8b93a}, {g:new T.BoxGeometry(0.5,0.5,6), m:bwM(-4.8,0.7,-2.6,1), c:0xe8b93a}, {g:new T.BoxGeometry(0.5,0.5,6), m:bwM(4.8,0.7,-2.6,1), c:0xe8b93a}] });
  const FIND_SAY_NOW=Object.assign({}, FIND_SAY, {
    people:['Hey! That was my lunch!','That seagull stole my fries!','Somebody film this!','Shoo! Shoo!','Unbelievable.','My pizza!','The gulls here are criminals!','Did you get that on video?'],
    peopleMoney:['Hey, that’s my quarter!','Did that crow just take my chip?','Stop, thief! ...It’s a bird.','There goes my bus fare.'] });
  function eraLists(){ const now=NOW(), y89=Y89();
    SIGHTS.splice(0, SIGHTS.length, ...(y89?SIGHTS_89:now?SIGHTS_NOW:Y29()?sights29():SIGHTS_1927));   // (1929: 1927's, less what is only summer's, and its own: g4c_29)
    FIND_KINDS.splice(0, FIND_KINDS.length, ...(y89?FIND_89:now?FIND_NOW:FIND_1927)); }

  // ---------- the people today: the same places, today's clothes, a telephone in the hand ----------
  // (one draw each, as before, so everyone stands where they stood: in 1989 one in four is off a casino bus, grey and in a windbreaker
  //  or a cardigan with a cup of quarters; today one in three is in a hoodie and joggers, or leggings and sneakers)
  const NOW_KIND={ man:()=>{ const q=rnd(); return Y89() ? (q<0.25?'nsen':q<0.63?'ntee':'nteeh') : (q<0.32?'nhood':q<0.66?'ntee':'nteeh'); },
    woman:()=>{ const q=rnd(); return Y89() ? (q<0.25?'nsenw':q<0.66?'ntank':'nsun') : (q<0.34?'nleg':q<0.7?'ntank':'nsun'); }, kid:()=>'nkid', bather:()=>rnd()<0.5?'ntrunks':'nbikini' };
  const PHONE_KINDS=new Set(['ntee','nteeh','ntank','nsun','nkid','nhood','nleg']);
  function personPartsNow(kind, F){
    if(kind==='nhood'||kind==='nleg'||kind==='nsen'||kind==='nsenw') return personPartsMore(kind, F);
    const fem=kind==='ntank'||kind==='nsun'||kind==='nbikini', bare=kind==='ntrunks'||kind==='nbikini', tee=kind==='ntee'||kind==='nteeh'||kind==='nkid', kid=kind==='nkid';
    // legs: shorts to the knee (and socks and white sneakers), short shorts, board shorts, or bare to sandals or bare feet
    if(kind==='nsun') pplLegs(F, {w:0.8, thigh:0, shin:0, shoe:12});
    else if(kind==='nbikini') pplLegs(F, {w:0.8, thigh:0, shin:0, shoe:-1});
    else if(kind==='ntank') pplLegs(F, {w:0.8, thigh:2, hem:16.8, low:0, shin:0, shoe:7});
    else if(kind==='ntrunks') pplLegs(F, {thigh:2, hem:11.4, low:0, shin:0, shoe:-1, bag:0.35});
    else pplLegs(F, {w:kid?0.95:1, thigh:2, hem:12.6, low:0, shin:0, sock:7, shoe:7, bag:0.2});
    // the body: a loose T-shirt, a tank top, a sundress, bare (and a bikini)
    if(tee){ F.lathe([[0,15.6],[4.15,15.7],[4.1,18.2],[0,18.3]], 0, 2, {sx:1.12}); F.lathe(TORSO_M, 0, 1, {sx:1.12, grow:1.04}); }
    else if(kind==='ntank'){ F.lathe([[0,16.0],[4.0,16.1],[3.85,18.4],[0,18.5]], 0, 2, {sx:1.06}); F.lathe(TORSO_F, 0, 1, {y1:29.8, sx:1.05}); F.lathe(TORSO_F, 0, 0, {y0:29.6, sx:1.05});
      for(const s of [-1,1]) F.box(1.0,3.0,6.6, s*2.2,30.7,0, 0,1); }
    else if(kind==='nsun'){ F.lathe(TORSO_F, 0, 1, {y1:29.9, sx:1.05}); F.lathe(TORSO_F, 0, 0, {y0:29.7, sx:1.05}); F.lathe(SKIRT, 10, 1, {sx:1.06, sz:0.84});
      for(const s of [-1,1]) F.box(0.6,3.0,6.5, s*2.2,30.8,0, 0,1); }
    else if(kind==='ntrunks'){ F.lathe([[0,15.6],[4.2,15.7],[4.15,18.6],[3.95,20.4],[0,20.5]], 0, 2, {sx:1.12}); F.lathe(TORSO_M, 0, 0, {sx:1.08}); }
    else { F.lathe(TORSO_F, 0, 0, {sx:1.04}); F.lathe([[0,16.6],[4.0,16.7],[3.85,19.3],[0,19.4]], 0, 2, {sx:1.07}); F.lathe(TORSO_F, 0, 1, {y0:26.9, y1:29.3, open:true, grow:1.05, sx:1.04}); }
    // arms: short sleeves, or bare
    if(tee) pplArms(F, {w:kid?0.95:1, up:1, hem:27.6, low:0, fore:0, loose:0.2});
    else pplArms(F, {w:fem?0.8:1, x:fem?5.3:5.6, up:0, fore:0});
    F.lim(fem?1.42:1.45, 1.6, 34.6, 32.2, 0,0.1, 0,0);
    if(!bare && !Y89()) phoneNow(F, fem?5.3:5.6);                                                          // the telephone, in the right hand (up it goes, at a bird; not in 1989)
    if(tee) F.box(5.8,7.0,2.6, 0,26.4,-4.25, 0,12, {opt:6});                                            // a backpack, for some
    if(tee) for(const s of [-1,1]) F.box(1.0,0.5,6.2, s*2.5,32.0,-0.2, 0,12, {opt:6});
    // the head, and what is on it
    if(kid) F.at(0,33.6*(1-1.17),0, 0, 1.17);
    pplHead(F, {r:fem?3.4:3.55});
    F.box(fem?3.05:3.2,0.8,0.4, 0,38.0,(fem?3.4:3.55)*0.97, 5,4, {opt:7, nh:1});                         // dark glasses, for some
    if(kind==='ntee'||kind==='nkid'){ pplHair(F, {});
      F.at(0,kid?33.6*(1-1.17)+39.9*1.17:39.9,-0.1, -0.1, kid?1.17:1); F.sph(3.95, 0,-1.2,0, 5,3, {tl:Math.PI*0.5, sy:0.95, w:8, h:3}); F.box(4.6,0.35,3.6, 0,-1.1,4.9, 5,3); F.at(); }   // a ball cap
    else if(kind==='nteeh'||kind==='ntrunks') pplHair(F, {top:0.36, drop:0.58});                          // short hair
    else if(kind==='nsun'){ pplHair(F, {wide:1.06, drop:0.74, gap:0.74, long:1.5});
      F.lim(8.2,8.2, 40.4,39.9, 0,0, 5,3, {seg:12, closed:true}); F.lim(3.85,4.2, 42.6,40.0, 0,0, 5,3, {seg:10, closed:true}); F.lim(4.24,4.24, 40.9,40.2, 0,0, 5,12, {seg:10, nh:1}); }   // a sun hat
    else pplHair(F, {wide:1.06, drop:0.78, gap:0.72, long:1.9});                                          // long hair, down her back
    if(kid) F.at();
  }
  // the telephone: a slab in the hand, its screen lit (it faces the one holding it when the arm comes up)
  function phoneNow(F, x){ F.box(1.8,3.5,0.42, x,17.1,1.4, 9,4); F.pl(1.5,3.1, x,17.1,1.62, 9,14); }
  // the new clothes: a hoodie and joggers, leggings and sneakers (today); a windbreaker, a cardigan, slacks and white sneakers (1989, off the bus)
  function personPartsMore(kind, F){
    const fem=kind==='nleg'||kind==='nsenw', sen=kind==='nsen'||kind==='nsenw', w=fem?0.82:1, ax=fem?5.3:5.6;
    if(kind==='nhood') pplLegs(F, {thigh:2, shin:2, shin1:1.75, shin2:1.2, sock:2, shoe:7});                // joggers, gathered at the ankle; white sneakers
    else if(kind==='nleg') pplLegs(F, {w:0.8, thigh:2, shin:2, shin1:1.55, shin2:1.05, shoe:7});             // leggings to the ankle
    else pplLegs(F, {w:fem?0.85:1, thigh:2, shin:2, shoe:7});                                              // slacks, and the white sneakers of a long day's walking
    if(kind==='nhood'){ F.lathe(TORSO_M, 0, 1, {sx:1.14, grow:1.08}); F.lathe([[0,16.0],[4.45,16.1],[4.35,18.1],[0,18.2]], 0, 1, {sx:1.15});   // the hoodie, baggy
      F.box(5.2,3.2,0.7, 0,21.4,3.3, 0,1); for(const sx of [-1,1]) F.box(0.32,3.4,0.32, sx*0.95,29.0,3.7, 0,7);   // its pocket, its strings
      F.sph(3.5, 0,32.4,-2.5, 0,1, {sx:1.3, sy:0.72, sz:0.95}); }                                          // the hood, down
    else if(kind==='nleg'){ F.lathe([[0,16.9],[3.95,17.0],[3.8,19.8],[0,19.9]], 0, 2, {sx:1.06}); F.lathe(TORSO_F, 0, 1, {y0:19.4, sx:1.04});
      F.box(0.5,14.0,0.4, 0,25.0,3.35, 0,12, {rz:-0.5}); F.box(3.0,2.5,1.2, 3.7,18.9,2.6, 0,12); }          // a bag across the body, on its strap
    else if(kind==='nsen'){ F.lathe(TORSO_M, 0, 1, {sx:1.14, grow:1.07}); F.lathe([[0,17.6],[4.5,17.7],[4.45,19.4],[0,19.5]], 0, 1, {sx:1.15});   // the windbreaker
      F.lim(1.95,2.35, 33.7,32.2, 0,0, 0,1); F.box(0.28,12.5,0.3, 0,25.4,3.4, 0,7); }                    // its collar, its zip
    else { F.lathe([[0,16.9],[4.05,17.0],[3.95,19.6],[0,19.7]], 0, 2, {sx:1.1}); F.lathe(TORSO_F, 0, 1, {y0:19.2, sx:1.1, grow:1.05});   // slacks to the waist, a cardigan
      F.at(0,32.6,0.4, 0.75); F.tor(2.3,0.32, 0,0,0, 0,7, {arc:Math.PI, rx:Math.PI/2, sx:1.1, sy:1.5, opt:4, nh:1}); F.at(); }   // beads, for some
    if(kind==='nleg') pplArms(F, {w:0.8, x:ax, up:1, hem:28.2, low:0, fore:0});                             // a short sleeve
    else pplArms(F, {w, x:ax, up:1, fore:1, cuff:1, loose:kind==='nhood'?0.15:0});                         // long sleeves to the wrist
    F.lim(fem?1.42:1.45, 1.6, 34.6, 32.2, 0,0.1, 0,0);
    if(!sen) phoneNow(F, ax);
    else { F.lim(1.55,1.2, 19.4,15.6, sen&&fem?ax:-ax,1.5, sen&&fem?9:8,7, {seg:8, closed:true});               // a plastic cup of quarters from the slots
      if(fem) F.box(1.2,3.0,3.0, -6.0,18.5,0.3, 8,12); }                                                   // ... and a handbag
    pplHead(F, {r:fem?3.4:3.55, lips:kind==='nsenw'});
    F.box(fem?3.05:3.2,0.8,0.4, 0,38.0,(fem?3.4:3.55)*0.97, 5,4, {opt:7, nh:1});                           // dark glasses, for some
    if(kind==='nhood'){ pplHair(F, {top:0.36, drop:0.58}); for(const sx of [-1,1]) F.sph(0.45, sx*3.45,37.2,0.35, 5,7, {nh:1}); }   // short hair; earbuds
    else if(kind==='nleg'){ pplHair(F, {wide:1.04, drop:0.55, top:0.34}); F.sph(1.5, 0,35.8,-4.2, 5,8, {sx:0.85, sy:2.1, sz:0.8}); F.sph(0.75, 0,38.5,-3.75, 5,12); }   // pulled back, a ponytail
    else if(kind==='nsen'){ pplHair(F, {top:0.28, drop:0.52});
      F.at(0,39.9,-0.1, -0.1, 1); F.sph(3.95, 0,-1.2,0, 5,3, {tl:Math.PI*0.5, sy:0.95, w:8, h:3, opt:6}); F.box(4.6,0.35,3.6, 0,-1.1,4.9, 5,3, {opt:6}); F.at(); }   // thin on top; a cap, for some
    else { pplHair(F, {wide:1.1, drop:0.58, top:0.4, r:1.06}); F.sph(3.7, 0,40.3,-0.9, 5,8, {sx:1.12, sy:0.72, sz:1.04}); }   // a set and a perm
  }
  const NC_TODAY={ TEE:[0xf6f6f2,0xe8303c,0x2a3a6a,0x9aa0a8,0xf8e040,0xff7ab0,0x2fc0a0,0x141418,0x6a9ae8,0xff8a3a,0x8ad060], SHORTS:[0xc8b48a,0x4a6a98,0x2a2a30,0x2c3a6b,0x7a7a80,0xe8e0d0,0x5a7a4a],
    CAPS:[0xe8303c,0x2c3a6b,0x141418,0xf6f6f2,0x2a8ad8,0x3d6a5a,0xf8d030], HAIR:[0x2a1e18,0x3a2a1e,0x5a3a22,0x8a5a32,0xc89a5a,0xe8c888,0x141010,0x7a7a7a,0xa8402a],
    TOPS:[0xff7ab0,0xf6f6f2,0x2fc0a0,0xf8e040,0x8a5ae0,0xe8303c,0x6ac8f0,0x141418,0xffb070], SHORTSW:[0x6a8ac0,0x4a6a98,0xf6f6f2,0x141418,0xe8b0c0],
    DRESS:[0xf8d0e0,0xffe08a,0xb8e8d8,0xf6f6f2,0xff9a7a,0xa8c8f8,0xe0b8f0], HAT:[0xe8d8a8,0xf6f2e8,0x141418,0xd8a8b0], BOARD:[0xff5a3a,0x2a8ad8,0x2fc0a0,0xf8d030,0x141418,0x8a5ae0,0xff4a8a],
    BIKINI:[0xff4a8a,0x141418,0xf8d030,0x2fc0a0,0xe8303c,0x6ac8f0,0xf6f6f2],
    HOOD:[0x9aa0a8,0x1c1c22,0x2a3450,0x5a6248,0x6a2a34,0xe8e2d4,0xc8303a,0x2e4a3a,0x8a7a6a], JOG:[0x2a2a30,0x4a4a52,0x7a7a82,0x1c1c22,0x3a4a5a,0x9aa0a8],
    LTOP:[0xf6f6f2,0x141418,0xff7ab0,0x6ac8f0,0x8a5ae0,0xe8303c,0xf8e040,0x9aa0a8,0xb8e8d8], LEGS:[0x141418,0x2a2a30,0x3a3a48,0x5a6a8a,0x8a5a7a,0x2a4a5a,0x141418] };
  function personColsNow(r, kind, o, C){ const NC=Y89() ? NC89 : NC_TODAY;   // (1989: the eighties' colours, g4b_89)
    if(kind==='ntee'||kind==='nteeh'||kind==='nkid'){ r.c1=C(o.c1||PICK(NC.TEE)); r.c2=C(o.c2||PICK(NC.SHORTS)); r.c3=C(o.c3||(kind==='nteeh'?PICK(NC.HAIR):PICK(NC.CAPS))); }
    else if(kind==='ntank'){ r.c1=C(o.c1||PICK(NC.TOPS)); r.c2=C(PICK(NC.SHORTSW)); r.c3=C(PICK(NC.HAIR)); }
    else if(kind==='nsun'){ r.c1=C(o.c1||PICK(NC.DRESS)); r.c2=C(0xe8c8a8); r.c3=C(PICK(NC.HAT)); }
    else if(kind==='ntrunks'){ r.c1=C(0xffffff); r.c2=C(PICK(NC.BOARD)); r.c3=C(PICK(NC.HAIR)); }
    else if(kind==='nhood'){ r.c1=C(o.c1||PICK(NC_TODAY.HOOD)); r.c2=C(o.c2||PICK(NC_TODAY.JOG)); r.c3=C(PICK(NC_TODAY.HAIR)); }
    else if(kind==='nleg'){ r.c1=C(o.c1||PICK(NC_TODAY.LTOP)); r.c2=C(PICK(NC_TODAY.LEGS)); r.c3=C(PICK(NC_TODAY.HAIR)); }
    else if(kind==='nsen'){ r.c1=C(o.c1||PICK(NC89.WIND)); r.c2=C(o.c2||PICK(NC89.SLACK)); r.c3=C(o.c3||PICK(NC89.SCAP)); }
    else if(kind==='nsenw'){ r.c1=C(o.c1||PICK(NC89.CARD)); r.c2=C(PICK(NC89.SLACKW)); r.c3=C(PICK(NC89.BAG)); }
    else { const b=PICK(NC.BIKINI); r.c1=C(b); r.c2=C(rnd()<0.7?b:PICK(NC.BIKINI)); r.c3=C(PICK(NC.HAIR)); }
  }

  // ---------- the ground of the town today: no rails; lane lines, crossings, and car parks where the yards were ----------
  function townNowFrag(){
    const A=MAP, AV=[A.PACIFIC, A.ATLANTIC, A.ARCTIC].map(v=>v.toFixed(1)), S=A.STREET.toFixed(1), S2=(A.STREET/2).toFixed(1), AW=(A.AVE_W/2).toFixed(1);
    return `{ vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c=${bwG3(0x9c8ca8)};
      if(N.y>0.5){
        float ink=0.0, lh=bwH(floor(p/180.0));
        c=lh<0.42 ? mix(${bwG3(0x6e6a74)}, ${bwG3(0x78747e)}, step(0.5,bwH(floor(p/9.0)))*0.5) : mix(${bwG3(0xa2aa88)}, ${bwG3(0xa8a490)}, step(0.72,lh));
        if(lh<0.42){ float by=fract(p.y/110.0), bay=bwLine((fract(p.x/24.0)-0.5)*24.0,0.5);
          c=mix(c, ${bwG3(0xe6e4dc)}, bay*(step(0.18,by)*step(by,0.46)+step(0.56,by)*step(by,0.84))*0.85*bwRange(p.x)); }
        float av=1e5, az=0.0; for(int i=0;i<3;i++){ float zz=i==0?${AV[0]}:i==1?${AV[1]}:${AV[2]}; float d=abs(p.y-zz); if(d<av){ av=d; az=zz; } }
        float st=abs(mod(p.x+${S2}, ${S})-(${S2})), bw=abs(p.y-(${(A.BW_Z0-30).toFixed(1)}));
        float road=min(av-(${AW}), st-42.0), walk=min(min(av-(${(A.AVE_W/2+30).toFixed(1)}), st-70.0), bw-40.0);
        if(walk<0.0){ c=${bwG3(0xd4d0c8)}; vec2 q=fract(p/22.0); ink=max(bwLine(q.x-0.5,0.02), bwLine(q.y-0.5,0.02))*0.3*bwRange(p.x+p.y); }
        if(road<0.0){ c=mix(${bwG3(0x4a4652)}, ${bwG3(0x524e5a)}, step(0.5,bwH(floor(p/7.0)))*0.6); ink=max(ink, bwLine(road+1.0,0.9));
          float onA=step(av, ${AW}), cross=step(st,42.0), dy=p.y-az;
          float yl=bwLine(abs(dy)-2.4,0.8)*onA*(1.0-cross);
          float wl=bwLine(abs(dy)-(${(A.AVE_W/4).toFixed(1)}),0.8)*step(0.5,fract(p.x/40.0))*onA*(1.0-cross);
          float zb=onA*step(28.0,st)*step(st,42.0)*step(0.5,fract(p.x/7.0))*step(abs(dy), ${(A.AVE_W/2-6).toFixed(1)});
          c=mix(c, ${bwG3(0xf0c838)}, yl); c=mix(c, ${bwG3(0xeeeee8)}, max(wl, zb*0.9)*bwRange(p.x)); }
        c=mix(c, BW_INK, ink*0.8);
      } else { c=${bwG3(0x8a7a6a)}; vec2 q=vec2(p.x+p.y, vSW.y)/vec2(26.0,13.0); c=mix(c, ${bwG3(0x6a5a50)}, max(bwLine(fract(q.y)-0.5,0.04), bwLine(fract(q.x+0.5*floor(q.y))-0.5,0.03))*0.7); }
      diffuseColor.rgb=c; }`;
  }
  // the wheel's rims today: lights in every colour, running round
  function wheelNowFrag(x,hy,z,R){ return `{ float n=smoothstep(0.25,0.75,uNight); vec3 q=vSW-vec3(${x.toFixed(1)},${hy.toFixed(1)},${z.toFixed(1)}); float r=length(q.xy), a=atan(q.y,q.x);
      float rim=(1.0-step(5.5,abs(r-(${R.toFixed(1)}))))+(1.0-step(4.0,abs(r-(${(R*0.55).toFixed(1)}))));
      float h=fract(a/6.2832*2.0-uT*0.15); vec3 rb=clamp(abs(fract(vec3(h)+vec3(0.0,0.6667,0.3333))*6.0-3.0)-1.0, 0.0, 1.0);
      float ch=0.55+0.45*step(0.5,fract(a*64.0/6.2832-uT*1.4));
      diffuseColor.rgb=mix(diffuseColor.rgb, (rb*0.85+0.15)*3.0*ch, rim*n); diffuseColor.rgb=mix(diffuseColor.rgb, rb*0.7+0.45, rim*(1.0-n)*0.35); }`; }

  // ---------- THE CASINOS: a podium of shops and the gaming floor on the boards, towers of glass, crowns that light up ----------
  function towerNow(x, o){
    // (dead: a casino that shut, its glass gone dull, its lights off, its doors boarded and a fence along the boards)
    const L=[], Y=MAP.TOWN_Y, z0=o.z0||-520, z1=o.z1||-60, zc=(z0+z1)/2, w=o.w, pod=ST(o.pod||3), stone=o.stone||0xe8e2d8, dead=!!o.dead, GL=dead?8:5, LT=dead?0:7;
    P_.box(L,x-w/2,x+w/2,Y,pod,z0,z1,stone,dead?0:3);
    P_.box(L,x-w/2-6,x+w/2+6,pod-16,pod-6,z0-6,z1+6,o.led,LT);
    P_.box(L,x-w/2+12,x+w/2-12,Y+86,Y+92,z1,z1+36,o.frame||0xe8e8ec,0);   // (the canopy over the doors)
    let top=pod, front=null;
    for(const t of o.towers){ const tx=x+(t.dx||0), tz=zc+(t.dz||0), hw=t.w/2, hd=(t.d||t.w)/2, g=t.glass||o.glass, h=ST(t.n), led=t.led||o.led;
      P_.box(L,tx-hw,tx+hw,pod,h,tz-hd,tz+hd,g,dead?8:(t.win||5));
      P_.box(L,tx-hw-3,tx+hw+3,h,h+8,tz-hd-3,tz+hd+3,o.frame||0xe8e8ec,0);
      P_.box(L,tx-hw-4,tx+hw+4,h-12,h-5,tz-hd-4,tz+hd+4,led,LT);
      let ct=h+8; const cr=t.crown||'flat';
      if(cr==='slant'){ P_.gable(L,tx,h+8,tz,t.w,t.d||t.w,130,g,0); ct=h+120; }
      else if(cr==='ring'){ P_.cyl(L,tx,h+8,tz,hw*0.78,90,g,GL,24); P_.cyl(L,tx,h+98,tz,hw*0.8,10,led,LT,24); ct=h+108; }
      else if(cr==='deco'){ P_.box(L,tx-hw*0.78,tx+hw*0.78,h+8,h+8+210,tz-hd*0.78,tz+hd*0.78,g,GL); P_.box(L,tx-hw*0.8,tx+hw*0.8,h+210,h+218,tz-hd*0.8,tz+hd*0.8,led,LT);
        P_.box(L,tx-hw*0.52,tx+hw*0.52,h+218,h+218+140,tz-hd*0.52,tz+hd*0.52,g,GL); P_.box(L,tx-hw*0.54,tx+hw*0.54,h+352,h+360,tz-hd*0.54,tz+hd*0.54,led,LT);
        P_.spire(L,tx,h+360,tz,18,170,o.frame||0xe8e8ec); P_.sph(L,tx,h+532,tz,7,led); ct=h+520; }
      else if(cr==='onion'){ P_.cyl(L,tx,h+8,tz,hw*0.62,44,o.frame||0xf2ece0,0,18); P_.onion(L,tx,h+52,tz,hw*0.66,hw*1.9,0xe6a83a); P_.spire(L,tx,h+52+hw*1.85,tz,5,50,0x2f9a92); ct=h+60+hw*1.9; }
      else if(cr==='fin'){ P_.box(L,tx-7,tx+7,h+8,h+250,tz-hd*0.9,tz+hd*0.9,o.frame||0xe8e8ec,0); P_.box(L,tx-8,tx+8,h+8,h+250,tz+hd*0.9,tz+hd*0.9+4,led,LT); ct=h+250; }
      else if(cr==='box'){ P_.box(L,tx-hw*0.7,tx+hw*0.7,h+8,h+60,tz-hd*0.7,tz+hd*0.7,o.frame||0xe8e8ec,0); P_.box(L,tx-hw*0.72,tx+hw*0.72,h+50,h+56,tz-hd*0.72,tz+hd*0.72,led,LT); ct=h+60; }   // (a plain box of machinery, its top edge lit)
      top=Math.max(top,ct); if(!front || h>front.h) front={tx, tz, hd, hw, h}; }
    if(dead){ // plywood over the doors and the shop windows; a fence of chain-link along the boards, hung with green cloth
      for(let px=x-w/2+16; px<x+w/2-40; px+=58) P_.box(L,px,px+50,Y,Y+78,z1-1,z1+1.5,PICK_H([0xc8a070,0xb89060,0xd0aa78],px),0);
      fenceNow(L, x-w/2-20, x+w/2+20, z1+44, Y); }
    if(o.extra) o.extra(L, x, zc, pod);
    winMesh(L,{name:'acw-'+o.id});
    HOTELS.push({x0:x-w/2-40, x1:x+w/2+40, id:o.id, name:o.name, top, cx:x, cz:zc});
    const sg=Object.assign({font:'Anton', bg:'#141016', fg:'#ffffff'}, o.sign||{});
    if(o.name) roofSign(x, pod+44, z1-14, Math.min(w-80, 440), 56, o.signText||o.name, sg, dead);
    if(o.name && o.topSign && front) SIGN_ROWS.push({x:front.tx, y:front.h-70, z:front.tz+front.hd+3, w:front.hw*1.7, h:64, ry:0, slot:signSlot(o.signText||o.name, sg), bulbs:0});
    return {pod, zc, top};
  }
  // the empty lots in the town (1989 a few, today many more): where a house or a shop came down and nothing went up. Cleared, then
  // weeds; a chain-link fence along the street on some, something dumped on a few. And the shut shops on the boards: a roll-down gate.
  function emptyLots(E, G, Y){
    const lr=bwRnd(0xAC1977), Rr=(a,b)=>a+(b-a)*lr(), Pk=a=>a[Math.floor(lr()*a.length)], B=[];
    for(const e of E){
      B.push({x:e.x, y:Y, z:e.z, s:e.w, sy:1.2, sz:e.d, c:Pk([0x9a9a68,0xa49a72,0x8a9458,0xa8a080])});
      for(let k=0, n=2+Math.floor(lr()*4); k<n; k++) B.push({x:e.x+Rr(-e.w/2+12,e.w/2-12), y:Y+1, z:e.z+Rr(-e.d/2+12,e.d/2-12), s:Rr(10,26), sy:Rr(4,14), sz:Rr(10,22), c:Pk([0x6a8a3a,0x7a9a48,0x5a7a32])});
      if(lr()<0.45){ const zf=e.z+e.face*(e.d/2-2), n=Math.max(1,Math.round(e.w/40));
        for(let k=0;k<=n;k++) B.push({x:e.x-e.w/2+k*e.w/n, y:Y, z:zf, s:2.4, sy:32, sz:2.4, c:0x9a9a9c});
        B.push({x:e.x, y:Y+30.5, z:zf, s:e.w, sy:1.4, sz:1.6, c:0xa8a8aa}); }
      if(lr()<0.2) B.push({x:e.x+Rr(-e.w/4,e.w/4), y:Y+1, z:e.z+Rr(-e.d/4,e.d/4), s:Rr(14,24), sy:Rr(6,10), sz:Rr(12,20), c:Pk([0x6a5a4a,0x4a4a50,0x8a7a6a])}); }   // (an old mattress, tyres)
    W.emptyAt=E; if(B.length) batch(bwGeo('box'), B, {key:'lotpatch'});
    if(G.length) batch(bwGeo('box'), G, {key:'gate', frag:`{ diffuseColor.rgb*=1.0-0.24*step(0.55,fract(vSW.y/2.6)); }`}); }   // (the slats of a roll-down gate)
  // a pick by a number, not by the dice (what is new today draws nothing from the shuffle, so the rest of the town stands where it stood)
  function PICK_H(a, v){ return a[Math.floor((Math.abs(Math.sin(v*0.0173+1.7)*43758.5453)%1)*a.length)]; }
  // a chain-link fence: posts, a top rail, and a screen of green cloth (the lots on the boards wear it, banners and all)
  function fenceNow(L, x0, x1, z, Y){
    for(let px=x0; px<=x1+0.5; px+=40) P_.box(L,px-1.2,px+1.2,Y,Y+34,z-1.2,z+1.2,0x9a9a9c,0);
    P_.box(L,x0,x1,Y+33,Y+34.6,z-0.9,z+0.9,0xa8a8aa,0);
    W.noHF=true; P_.box(L,x0,x1,Y+2,Y+31,z-0.4,z+0.4,0x3d6a52,0); W.noHF=false; }
  // an empty lot on the boards today, where a casino was (a car park over the rubble) or was going to be (weeds, and an old billboard)
  function lotNow(x, w, o){ const Y=MAP.TOWN_Y, L=[], z0=-520, z1=-40, hw=w/2, lr=bwRnd(o.seed), Rr=(a,b)=>a+(b-a)*lr(), Pk=a=>a[Math.floor(lr()*a.length)];
    if(o.park){
      P_.box(L,x-hw,x+hw,Y,Y+1.5,z0,z1,0x7a7880,0);                                          // (the old floor slab and its gravel, at the back)
      P_.box(L,x-hw+10,x+hw-10,Y+1.5,Y+2.2,z0+150,z1-10,0x4e4c56,0);                          // (asphalt, laid where the tower stood)
      for(let r=0;r<2;r++){ const zr=z0+250+r*150; for(let xx=x-hw+40; xx<=x+hw-40; xx+=30) P_.box(L,xx-0.9,xx+0.9,Y+2.2,Y+2.6,zr-48,zr+48,0xe8e6de,0); }
      const car=(cx,cz,c,ry)=>{ const ox=-3*Math.sin(ry), oz=-3*Math.cos(ry), y=Y+2.2;   // (parked: today's car, as on the avenues)
        L.push({g:new T.BoxGeometry(21,9,46), m:bwM(cx,y+9.5,cz,1,1,1,0,ry,0), c}, {g:new T.BoxGeometry(19,8,25), m:bwM(cx+ox,y+18,cz+oz,1,1,1,0,ry,0), c:0x485060},
          {g:new T.BoxGeometry(19.4,1.4,21), m:bwM(cx+ox,y+22.4,cz+oz,1,1,1,0,ry,0), c}); hfBox(cx-12,cx+12,cz-24,cz+24,y+23,1); };
      for(let r=0;r<2;r++){ const zr=z0+250+r*150; for(let xx=x-hw+55; xx<=x+hw-55; xx+=30) if(lr()<0.3) car(xx, zr+(lr()<0.5?-24:24), Pk([0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0x1a1a20,0xc8202a,0x2a5ab8,0x3a4a5a]), Math.PI*(lr()<0.5?0:1)); }
      P_.box(L,x+hw-70,x+hw-30,Y,Y+40,z1-40,z1-14,0xe8e2d4,0); P_.box(L,x+hw-74,x+hw-26,Y+40,Y+44,z1-44,z1-10,0x3a3440,0);   // (the attendant's booth by the gate)
      for(const lx of [x-hw*0.5, x+hw*0.3]){ P_.box(L,lx-1.5,lx+1.5,Y,Y+150,z0+325-1.5,z0+325+1.5,0x6a6a70,0); P_.box(L,lx-9,lx+9,Y+146,Y+152,z0+325-3,z0+325+3,0x3a3a40,0); }
      for(let i=0;i<10;i++){ const wx=x+Rr(-hw+20,hw-20), wz=Rr(z0+20,z0+140); P_.box(L,wx-Rr(5,12),wx+Rr(5,12),Y+1,Y+Rr(3,7),wz-Rr(5,10),wz+Rr(5,10),Pk([0x6a8a3a,0x7a9a48,0x8a8a58]),0); }   // (weeds through the gravel)
      P_.box(L,x-hw*0.6,x-hw*0.1,Y,Y+14,z0+20,z0+110,0x8a8478,0); P_.box(L,x-hw*0.5,x-hw*0.25,Y+14,Y+22,z0+40,z0+90,0x9a9488,0);   // (what is left of the rubble)
    } else {
      P_.box(L,x-hw,x+hw,Y,Y+1.5,z0,z1,0x9a9070,0);
      for(let i=0;i<34;i++){ const wx=x+Rr(-hw+16,hw-16), wz=Rr(z0+20,z1-20), r=Rr(6,18); P_.box(L,wx-r,wx+r,Y+1,Y+Rr(6,22),wz-r*Rr(0.6,1.2),wz+r*Rr(0.6,1.2),Pk([0x6a8a3a,0x7a9a48,0x5a7a32,0x8a9a50]),0); }   // (weeds, waist high: forty years of them)
      for(let i=0;i<5;i++){ const tx=x+Rr(-hw+40,hw-40), tz=Rr(z0+60,z1-120), h=Rr(50,90); P_.box(L,tx-1.6,tx+1.6,Y,Y+h*0.6,tz-1.6,tz+1.6,0x5a4038,0); P_.sph(L,tx,Y+h*0.72,tz,h*0.28,0x5a8a42); }   // (and the trees of a vacant lot)
      P_.box(L,x-hw*0.3,x+hw*0.2,Y,Y+12,z0+90,z0+160,0x9a8a6a,0);   // (the old heap of fill, grown over)
    }
    fenceNow(L, x-hw, x+hw, z1+16, Y);
    for(const zz of [z0, (z0+z1)/2]) for(const s of [-1,1]) P_.box(L,x+s*hw-1.2,x+s*hw+1.2,Y,Y+34,zz-1.2,zz+1.2,0x9a9a9c,0);
    P_.box(L,x-hw-0.8,x-hw+0.8,Y+33,Y+34.6,z0,z1+16,0xa8a8aa,0); P_.box(L,x+hw-0.8,x+hw+0.8,Y+33,Y+34.6,z0,z1+16,0xa8a8aa,0); P_.box(L,x-hw,x+hw,Y+33,Y+34.6,z0-0.8,z0+0.8,0xa8a8aa,0);
    let bw=0;
    if(o.board){ bw=Math.min(w*0.8, 440);   // the billboard on its legs, faded and peeling
      for(const s of [-1,1]) P_.box(L,x+s*bw*0.36-3,x+s*bw*0.36+3,Y,Y+190,z1-64,z1-58,0x5a5048,0);
      P_.box(L,x-bw/2-6,x+bw/2+6,Y+120,Y+204,z1-62,z1-58,0x4a4450,0);
      W.noHF=true; for(const [a,b,c,d] of [[0.18,0.34,0.62,0.98],[0.71,0.86,0.1,0.55],[0.42,0.5,0.0,0.3]]) P_.box(L,x-bw/2+bw*a,x-bw/2+bw*b,Y+120+84*c,Y+120+84*d,z1-56.8,z1-56.2,0xb8b4aa,0); W.noHF=false; }
    winMesh(L,{name:'acw-lotnow'});
    if(o.board){ SIGN_ROWS.push({x, y:Y+172, z:z1-57, w:bw, h:56, ry:0, slot:signSlot(o.board[0],{bg:'#e4ded4',fg:'#a898b8',font:'Anton'}), bulbs:0});
      SIGN_ROWS.push({x, y:Y+136, z:z1-57, w:bw*0.8, h:22, ry:0, slot:signSlot(o.board[1],{bg:'#b0a8b8',fg:'#f6f2e8',font:'Anton'}), bulbs:0}); }
    if(o.banner) SIGN_ROWS.push({x:x-hw*0.25, y:Y+18, z:z1+17, w:Math.min(w*0.55,260), h:24, ry:0, slot:signSlot(o.banner[0],{bg:'#f6f2e8',fg:'#1d5f63',font:'Anton'}), bulbs:0});
    if(o.banner && o.banner[1]) SIGN_ROWS.push({x:x+hw*0.42, y:Y+18, z:z1+17, w:Math.min(w*0.3,140), h:24, ry:0, slot:signSlot(o.banner[1],{bg:'#e8303c',fg:'#ffffff',font:'Anton'}), bulbs:0});
    HOTELS.push({x0:x-hw-40, x1:x+hw+40, id:o.id, name:null, top:Y+(o.board?204:150), cx:x, cz:(z0+z1)/2});
    (W.lotsNow=W.lotsNow||[]).push([x, hw, o.id]); }
  function buildHotelsNow(){
    towerNow(-6300, {id:'vic', name:'SANDPIPER CONDOS', w:380, pod:1, stone:0xe8dcc8, led:0x2fd0c0, sign:{bg:'#2fc0a0'}, towers:[{w:320,d:200,n:12,glass:0xe8dcc8,win:1}]});
    towerNow(-5200, {id:'seaglass', name:'SEAGLASS', w:720, pod:3, glass:0x4a9a9c, led:0xff4ab0, sign:{fg:'#6fe8ff'}, topSign:true,
      towers:[{dx:-140,w:280,d:220,n:26,crown:'slant'},{dx:180,w:200,d:180,n:19}]});
    const mg=towerNow(-3600, {id:'marigold', name:'MARIGOLD CASINO', w:780, pod:4, glass:0xc8863a, led:0xffa030, sign:{fg:'#ffb43a'}, topSign:true,
      towers:[{dx:230,w:280,d:230,n:30,crown:'ring'}],
      extra:(L,x,zc,pod)=>{ for(const dx of [-260,-60]){ P_.cyl(L,x+dx,pod,zc-60,62,26,0xf2ece0,0,20); P_.dome(L,x+dx,pod+26,zc-60,64,0.95,0x8ab8c0); } } });
    screenNow(-3600-150, -57, 400, 190, ST(0)+104);
    // the Heron: a casino that shut, dark, fenced off and for sale, two letters gone from its sign (as the shut ones on the real boards stood, some for years)
    towerNow(-1900, {id:'heron', name:'THE HERON', signText:'THE HE ON', dead:true, w:320, pod:2, stone:0x9a968e, glass:0x6a7480, led:0x5a5a62, frame:0xb8b4ac, sign:{bg:'#2a2830', fg:'#8a8690'}, towers:[{w:240,d:200,n:16,crown:'slant'}]});
    SIGN_ROWS.push({x:-1900+60, y:MAP.TOWN_Y+18, z:-15, w:150, h:24, ry:0, slot:signSlot('FOR SALE',{bg:'#e8303c',fg:'#ffffff',font:'Anton'}), bulbs:0});
    // the Golden Gull came down (as the real boards' biggest name did, in 2021: blown up, the rubble carted off, the lot paved and fenced)
    lotNow(-900, 460, {id:'gullLot', seed:0xAC2021, park:true, banner:['PRIME OCEANFRONT • AVAILABLE','PARK $20']});
    // the Sultana Palace was sold and renamed for music: the onion domes and the minarets came down, the palace painted black (as the real
    // domed palace on the boards was, in 2018); the old rotunda stays under a low dome, and the 1927 lobby inside it
    towerNow(300, {id:'sultana', name:'THE BACKBEAT', w:660, pod:4, stone:0x2c2a32, glass:0x3a3448, led:0xff3a5a, frame:0xd8b060, sign:{fg:'#ff3a5a', font:'Monoton'}, topSign:true,
      towers:[{dx:-190,w:180,d:180,n:28,crown:'box'},{dx:190,w:180,d:180,n:28,crown:'box'}],
      extra:(L,x,zc,pod)=>{ P_.cyl(L,x,pod,zc,104,40,0x2c2a32,0,24); P_.dome(L,x,pod+40,zc,108,0.42,0x3a3448); P_.cyl(L,x,pod+36,zc,110,5,0xff3a5a,7,24);
        // a record the size of a house on the front, its label lit
        L.push({g:new T.CylinderGeometry(64,64,5,40), m:bwM(x,MAP.TOWN_Y+198,-58,1,1,1,Math.PI/2,0,0), c:0x141016}, {g:new T.CylinderGeometry(21,21,6,24), m:bwM(x,MAP.TOWN_Y+198,-57.5,1,1,1,Math.PI/2,0,0), c:0xff3a5a, w:7}); } });
    SIGN_ROWS.push({x:300, y:MAP.TOWN_Y+113, z:-56, w:420, h:26, ry:0, slot:signSlot('SLOTS • SPORTSBOOK • LIVE MUSIC',{bg:'#141016',fg:'#f0c050',font:'Anton'}), bulbs:1});
    // the old Pelican: still standing, her setbacks strung with lights, a casino on her ground floor
    hotelPelican(2600);
    { const x=2600, L=[], z0=-500, z1=-60; let zz=0;
      for(const [w,a,b] of [[520,0,6],[380,6,12],[260,12,17],[150,17,20]]){ const zc=(z0+z1)/2-zz*0.4; P_.box(L,x-w/2-7,x+w/2+7,ST(b)-7,ST(b)-1,zc-(z1-z0)/2+zz-7,zc+(z1-z0)/2-zz+7,0x60e8c8,7); zz+=60; }
      W.noHF=true; winMesh(L,{name:'acw-pelican-lights'}); W.noHF=false;
      SIGN_ROWS.push({x, y:MAP.TOWN_Y+150, z:-58, w:300, h:44, ry:0, slot:signSlot('PELICAN CASINO',{bg:'#141016',fg:'#60e8c8',font:'Anton'}), bulbs:1}); }
    towerNow(4600, {id:'tide', name:'TIDEWATER', w:580, pod:3, glass:0x3a6aa8, led:0x40e0ff, sign:{fg:'#40e0ff'}, topSign:true, towers:[{w:250,d:220,n:30,crown:'fin'}]});
    // the Osprey Towers were never built: the lot of 1989, its billboard still up, faded and peeling, and the weeds grown into trees
    lotNow(5600, 400, {id:'ospreyLot', seed:0xAC1989, board:['COMING SOON: OSPREY TOWERS','FOR SALE • OCEANFRONT • ALL OFFERS'], banner:['NO TRESPASSING']});
    towerNow(6250, {id:'vic', name:null, w:300, pod:1, stone:0xd8c0a8, led:0xf8d030, towers:[{w:260,d:200,n:6,glass:0xd8c0a8,win:1}]});
  }
  // the big screen on the Marigold's front: colour that sweeps, a sunburst now and then, words going by
  function screenNow(x, z, w, h, y0){
    const tt=tex('screenwords', 2048, 128, (g,Wd,H)=>{ g.clearRect(0,0,Wd,H); g.fillStyle='#ffffff'; const t='JACKPOT!  •  WIN BIG  •  LIVE MUSIC TONIGHT  •  ';
      let fs=96; g.font='400 '+fs+'px "Anton", Impact, sans-serif'; const w=g.measureText(t).width; fs=Math.min(fs, fs*Wd/w); g.font='400 '+fs+'px "Anton", Impact, sans-serif';
      g.textAlign='left'; g.textBaseline='middle'; g.save(); g.scale(Wd/g.measureText(t).width, 1); g.fillText(t, 0, H/2+4); g.restore(); }, {clamp:false});   // (the words fill the strip exactly, so they go round without a seam)
    const m=new T.Mesh(new T.PlaneGeometry(w,h), mat({key:'screen', cel:false, uniforms:{uTxt:{value:tt}}, fdecl:'uniform sampler2D uTxt;\n', frag:`{
      vec2 uv=(vSW.xy-vec2(${(x-w/2).toFixed(1)},${y0.toFixed(1)}))/vec2(${w.toFixed(1)},${h.toFixed(1)}); float t=uT, ph=mod(t,26.0);
      float sw=fract(uv.x*1.4+uv.y*0.7-t*0.22);
      vec3 c=mix(mix(vec3(1.0,0.18,0.55), vec3(0.1,0.78,1.0), smoothstep(0.0,0.5,sw)), vec3(1.0,0.84,0.2), smoothstep(0.5,1.0,sw));
      vec2 q=uv-0.5; q.x*=2.1; float ang=atan(q.y,q.x), burst=step(0.5,fract(ang*10.0/6.2832+t*0.25));
      c=mix(c, mix(vec3(1.0,0.78,0.12), vec3(1.0,0.3,0.12), burst), step(14.0,ph)*step(ph,20.0));
      float band=step(0.3,uv.y)*step(uv.y,0.7); float a=texture2D(uTxt, vec2(fract(uv.x*0.55+t*0.06), (uv.y-0.3)/0.4)).a;
      c=mix(c, c*0.22, band*0.85); c=mix(c, vec3(1.0,0.96,0.7)*1.3, band*a);
      vec2 px=fract(uv*vec2(140.0,66.0)); c*=0.72+0.28*step(0.22,px.x)*step(0.22,px.y)*(1.0-smoothstep(600.0,1400.0,distance(vSW,cameraPosition)))+0.28*smoothstep(600.0,1400.0,distance(vSW,cameraPosition));
      diffuseColor.rgb=c*mix(1.15,1.7,uNight); }`}));
    m.position.set(x, y0+h/2, z); m.name='acw-screen'; add(m);
    const f=[]; P_.box(f,x-w/2-6,x+w/2+6,y0-6,y0+h+6,z-5,z-1,0x18161c,0); W.noHF=true; winMesh(f,{name:'acw-screen-frame'}); W.noHF=false;
    W.screenAt=[x, y0+h/2, z+20];
  }

  // ---------- THE PIERS TODAY ----------
  function pierArchNow(p, sub){
    const L=[], Y=MAP.DECK_Y, z=MAP.BW_Z1+20, hw=p.w/2-14;
    for(const sx of [-1,1]){ P_.box(L,p.x+sx*hw-14,p.x+sx*hw+14,Y,Y+200,z-14,z+14,0x3a3a44,0); P_.box(L,p.x+sx*hw-15,p.x+sx*hw+15,Y+186,Y+192,z-15,z+15,0x40e0ff,7); }
    P_.box(L,p.x-hw,p.x+hw,Y+150,Y+184,z-8,z+8,0x2a2a32,0); P_.box(L,p.x-hw-6,p.x+hw+6,Y+184,Y+188,z-10,z+10,0x40e0ff,7);
    winMesh(L,{name:'acw-arch'});
    SIGN_ROWS.push({x:p.x, y:Y+167, z:z-9, w:hw*2-50, h:30, ry:Math.PI, slot:signSlot(p.name,{bg:'#141016',fg:'#ffffff',font:'Anton'}), bulbs:0});
    if(sub) SIGN_ROWS.push({x:p.x, y:Y+124, z:z-9, w:hw*1.5, h:22, ry:Math.PI, slot:signSlot(sub,{bg:'#ff4a8a',fg:'#ffffff',font:'Anton'}), bulbs:0});
  }
  function buildPiersNow(){
    if(Y89()) return buildPiers89();
    const Y=MAP.DECK_Y;
    // the Grand Pier: shops and restaurants under glass where the ballroom was; a beach bar where the horse dove
    { const p=PIER('grand'); pierArchNow(p,'SHOPS • DINING • BEACH BAR');
      const L=[], hw=120;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+120,560,1560,0x6ab4c0,5);
      L.push({g:new T.CylinderGeometry(hw+6,hw+6,1000,24,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2), m:bwM(p.x,Y+120,1060,1,0.35,1), c:0xf2f2ee}); hfBox(p.x-hw,p.x+hw,560,1560,Y+164,1);
      P_.box(L,p.x-hw-6,p.x+hw+6,Y+112,Y+120,554,1566,0x40e0ff,7);
      P_.box(L,p.x-140,p.x+140,Y,Y+6,2480,2880,0xd8c8a8,0); P_.pyr(L,p.x,Y+74,2680,300,420,56,0xf6f4ee,0.12);
      for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) P_.box(L,p.x+a*136-3,p.x+a*136+3,Y,Y+74,2680+b*196-3,2680+b*196+3,0xc8c0b0,0);
      winMesh(L,{name:'acw-pier-shops'});
      SIGN_ROWS.push({x:p.x, y:Y+150, z:552, w:220, h:40, ry:Math.PI, slot:signSlot('THE PIER SHOPS',{bg:'#141016',fg:'#ffffff',font:'Anton'}), bulbs:0});
      SIGN_ROWS.push({x:p.x, y:Y+100, z:2474, w:170, h:30, ry:Math.PI, slot:signSlot('BEACH BAR',{bg:'#2fc0a0',fg:'#ffffff',font:'Anton'}), bulbs:0});
      W.ballroom=[p.x, Y+60, 1000]; }
    pierHipp(PIER('hipp'), true);
    // the Ocean Pier: the games, the carousel, a drop tower, the wheel in lights, the anglers at the end
    { const p=PIER('wheel'); pierArchNow(p,'RIDES • GAMES • FISHING');
      const B=[], bc=[0xff4a8a,0x2fc0a0,0xf8d030,0x2a8ad8,0x8a5ae0,0xff7a2a];
      for(let z=420; z<820; z+=80) for(const sx of [-1,1]){ const c=PICK(bc); B.push({x:p.x+sx*90, y:Y, z, s:60, sy:50, sz:70, c}); hfBox(p.x+sx*90-30,p.x+sx*90+30,z-35,z+35,Y+50,1); }
      batch(bwGeo('box'), B, {key:'boothnow', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, step(0.5,fract((vSW.x+vSW.z)/10.0))*step(vSW.y,${(Y+18).toFixed(1)})); }`});
      batch(bwGeo('gable'), B.map(b=>({x:b.x, y:b.y+50, z:b.z, s:b.s+6, sy:22, sz:b.sz+6, c:BW.WHITE})), {key:'roof'});
      buildCarousel(p.x, 960); dropTower(p.x, 1250); buildWheel(p.x, 1580, true); W.anglers=[p.x, p.z1-40]; }
  }
  // the drop tower: a white mast with rings of light; the seats go up slow and come down fast
  function dropTower(x, z){
    const Y=MAP.DECK_Y, H=430, L=[];
    P_.cyl(L,x,Y,z,26,10,0x3a3a44,0,16); P_.cyl(L,x,Y+10,z,10,H-10,0xeeeef0,0,12); P_.cyl(L,x,Y+H,z,16,14,0xff4ab0,7,12); P_.spire(L,x,Y+H+14,z,5,40,0xeeeef0);
    for(let k=1;k<7;k++) P_.cyl(L,x,Y+k*60,z,10.8,4,0x40e0ff,7,12);
    winMesh(L,{name:'acw-drop'});
    const sp=[{g:new T.CylinderGeometry(28,28,8,20), m:bwM(0,0,0,1), c:0xf8d030}];
    for(let i=0;i<10;i++){ const a=i*Math.PI/5; sp.push({g:new T.BoxGeometry(9,12,9), m:bwM(Math.cos(a)*33,-1,Math.sin(a)*33,1,1,1,0,-a,0), c:[0xff4ab0,0x2fc0a0,0x2a8ad8,0xff7a2a,0x8a5ae0][i%5]}); }
    const ring=solid(bwMerge(sp), 0xffffff, {key:'dropring'}); ring.position.set(x, Y+20, z); add(ring);
    W.drop={ring, x, z, Y, H}; W.dropAt=[x, Y+H*0.6, z];
    W.anim.push(dt=>{ const D=W.drop, t=(W.t+7)%22; let h;
      if(t<5) h=0; else if(t<13) h=(t-5)/8; else if(t<15) h=1; else if(t<16.3){ const k=(t-15)/1.3; h=1-k*k; } else { const k=(t-16.3)/5.7; h=Math.max(0, 0.05*Math.sin(k*10)*Math.exp(-k*4)); }
      D.ring.position.y=D.Y+20+h*(D.H-70); if(t>5 && t<15) D.ring.rotation.y+=dt*0.25;
      if(t>15 && t<15.4 && !D.yelled){ D.yelled=true; const r=me()&&me().r; if(r && Math.hypot(r.x-D.x,r.z-D.z)<700) sayAt(()=>[D.x, D.ring.position.y+30, D.z], PICK(['AAAAAH!','WHEEEE!','Mommy!']), 1.4, 'ppl', 'drop'); }
      if(t<15) D.yelled=false; });
  }

  // ---------- THINGS THAT GO TODAY: cars, the jitneys on Pacific, a banner plane, a cruise ship, sailboats, jet skis ----------
  function buildTrafficNow(){
    const A=MAP, Y=A.TOWN_Y, wheel=(a,b,r)=>({g:new T.CylinderGeometry(r,r,3,12), m:bwM(a,r,b,1,1,1,0,0,Math.PI/2), c:0x141016});
    const cg=bwMerge([{g:new T.BoxGeometry(21,9,46), m:bwM(0,9.5,0,1), c:0xffffff}, {g:new T.BoxGeometry(19,8,25), m:bwM(0,18,-3,1), c:0x485060}, {g:new T.BoxGeometry(19.4,1.4,21), m:bwM(0,22.4,-3,1), c:0xffffff},
      wheel(-10.5,14,5.4), wheel(10.5,14,5.4), wheel(-10.5,-14,5.4), wheel(10.5,-14,5.4),
      {g:new T.BoxGeometry(5,2.2,1), m:bwM(-6.5,12,23.2,1), c:0xfff6dc}, {g:new T.BoxGeometry(5,2.2,1), m:bwM(6.5,12,23.2,1), c:0xfff6dc}]);
    W.cars=[]; for(let i=0;i<56;i++){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]), dir=rnd()<0.5?1:-1; W.cars.push({z:av+dir*(rnd()<0.5?20:46), x0:R1(A.X0+1000, A.INLET_X-3000), L:R1(1400,4200), sp:R1(50,85), ph:rnd(), dir,
      c:PICK(Y89() ? [0x8a5a3a,0xc8b48a,0x6a1a2a,0xf4f4f2,0x1a1a20,0x2a4a8a,0xa8a8a0,0x3a5a3a,0xb8783a,0x7a2a4a] : [0xf4f4f2,0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0x1a1a20,0xc8202a,0x2a5ab8,0x3a4a5a,0xe8e0d0])}); }   // (1989: wood-brown, tan, maroon, two-tone)
    W.carB=batch(cg, W.cars.map(c=>({x:0,y:Y,z:c.z,s:1,c:c.c})), {key:'carnow', noCull:true, noChunk:true});
    const jg=bwMerge([{g:new T.BoxGeometry(24,19,54), m:bwM(0,14.5,0,1), c:0xffffff}, {g:new T.BoxGeometry(24.4,7,44), m:bwM(0,18,-2,1), c:0x384858}, {g:new T.BoxGeometry(24.6,2,55), m:bwM(0,24.8,0,1), c:0xf8f8f8},
      wheel(-12,18,5.2), wheel(12,18,5.2), wheel(-12,-18,5.2), wheel(12,-18,5.2)]);
    W.jitneys=[]; for(let i=0;i<10;i++){ const dir=i%2?1:-1; W.jitneys.push({z:A.PACIFIC+dir*26, x0:A.X0+1400, L:A.INLET_X-A.X0-2400, sp:R1(55,72), ph:i/10, dir}); }
    W.jitB=batch(jg, W.jitneys.map(()=>({x:0,y:Y,z:A.PACIFIC,s:1,c:0x9ad8f4})), {key:'jitney', noCull:true, noChunk:true});
    W.anim.push(dt=>{ const d=new T.Object3D(), go=(list, B, bob)=>{ list.forEach((c,i)=>{ const u=((W.t*c.sp/c.L+c.ph)%2+2)%2, s=u<1?u:2-u, dir=(u<1?1:-1)*c.dir;
        d.position.set(c.x0+(c.dir>0?s:1-s)*c.L, MAP.TOWN_Y+Math.abs(Math.sin(W.t*9+i))*bob, c.z); d.rotation.set(0,dir>0?Math.PI/2:-Math.PI/2,0); d.updateMatrix(); B.m.setMatrixAt(i,d.matrix); c.px=d.position.x; c.pz=d.position.z; });
        B.m.instanceMatrix.needsUpdate=true; };
      go(W.cars, W.carB, 0.3); go(W.jitneys, W.jitB, 0.5); });
    // the banner plane: a little white monoplane, towing the crab legs up and down the beach
    { const g=new T.Group(); add(g);
      const pl=solid(bwMerge([{g:new T.BoxGeometry(7,8,34), m:bwM(0,0,0,1), c:0xf6f6f2}, {g:new T.BoxGeometry(72,1.6,10), m:bwM(0,5,2,1), c:0xf6f6f2}, {g:new T.BoxGeometry(7.2,1.6,34.2), m:bwM(0,-1,0,1), c:0xd8303c},
        {g:new T.BoxGeometry(22,1.2,7), m:bwM(0,1,-16,1), c:0xf6f6f2}, {g:new T.BoxGeometry(1.2,11,8), m:bwM(0,6,-16,1), c:0xd8303c}, {g:new T.BoxGeometry(6,4,10), m:bwM(0,5,6,1), c:0x485060},
        {g:new T.CylinderGeometry(0.8,0.8,9,6), m:bwM(-6,-6,3,1), c:0x3a3440}, {g:new T.CylinderGeometry(0.8,0.8,9,6), m:bwM(6,-6,3,1), c:0x3a3440}, {g:new T.SphereGeometry(3.6,10,8), m:bwM(0,0,18,1), c:0x3a3440}]), 0xffffff, {});
      g.add(pl);
      const prop=new T.Mesh(new T.CircleGeometry(10,18), new T.MeshBasicMaterial({color:0xd8d0c0, transparent:true, opacity:0.35, side:T.DoubleSide})); prop.position.set(0,0,22); g.add(prop);
      const bt=tex('banner-'+W.era,1024,128,(c,w,h)=>{ c.fillStyle='#ffffff'; c.fillRect(0,0,w,h); c.strokeStyle='#141016'; c.lineWidth=6; c.strokeRect(3,3,w-6,h-6); c.fillStyle='#d8303c'; c.font='400 76px "Anton", Impact, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(Y89() ? 'ALL-YOU-CAN-EAT BUFFET • $7.95' : 'ALL-YOU-CAN-EAT CRAB LEGS • $29.99', w/2, h/2+4); }, {clamp:true});
      const bn=new T.Mesh(new T.PlaneGeometry(260,32,16,1), mat({key:'bannerw', map:bt, cel:false, side:T.DoubleSide, vdecl:'', vtx:'bp.x+=sin(uT*7.0+bp.z*0.05)*3.0*smoothstep(0.0,260.0,-bp.z);'}));
      bn.geometry.rotateY(Math.PI/2); bn.geometry.translate(0,-6,-190); g.add(bn);
      const rope=new T.Mesh(new T.BoxGeometry(0.6,0.6,60), mat({color:0x3a3440})); rope.position.set(0,-3,-50); g.add(rope);
      W.plane={g, prop, t:0}; }
    // the cruise ship offshore; sailboats; jet skis buzzing outside the surf
    { const L=[]; const H=new T.Group(); add(H); W.noHF=true;
      P_.box(L,-560,560,-30,70,-70,70,0xf6f6f2,4); P_.box(L,-562,562,-30,-4,-72,72,0x1c2448,0);
      P_.box(L,-480,500,70,130,-64,64,0xf6f6f2,1); P_.box(L,-420,440,130,190,-58,58,0xf6f6f2,1); P_.box(L,-340,360,190,240,-50,50,0xf6f6f2,1);
      P_.box(L,-200,260,240,262,-40,40,0x2a8ad8,0); P_.cyl(L,-260,240,0,24,70,0x1c2448,0,14); P_.cyl(L,-260,310,0,25,10,0xd8303c,0,14);
      const ship=winMesh(L,{name:'acw-cruise'}); W.noHF=false; W.root.remove(ship); H.add(ship); H.position.set(9000,0,6600); W.cruise={g:H, x:9000}; if(Y89()) H.visible=false;   // (no cruise ships off the beach in 1989)
      const sb=[]; W.sails=[]; for(let i=0;i<12;i++){ const s={x:R1(MAP.X0,MAP.X1), z:R1(2200,4800), a:rnd()*6, r:R1(200,600), w:R1(0.02,0.05)*(rnd()<0.5?1:-1), c:PICK([BW.WHITE,0xf6f6f2,0xff7ab0,0x6ac8f0])}; W.sails.push(s); }
      const sg=bwMerge([{g:new T.BoxGeometry(14,8,46), m:bwM(0,2,0,1), c:0xf6f6f2}, {g:new T.CylinderGeometry(1,1,70,6), m:bwM(0,40,2,1), c:0xc8ccd2}, {g:new T.ConeGeometry(18,62,3), m:bwM(0,40,-6,0.15,1,1,0,Math.PI/2,0), c:0xffffff}]);
      W.sailB=batch(sg, W.sails.map(s=>({x:s.x,y:0,z:s.z,s:1,c:s.c})), {key:'sailnow', noCull:true, noChunk:true});
      const jg=bwMerge([{g:new T.BoxGeometry(6,3,15), m:bwM(0,2,0,1), c:0xffffff}, {g:new T.BoxGeometry(4,4,5), m:bwM(0,6,-1,1), c:0x2a2a32}, {g:new T.SphereGeometry(1.8,8,6), m:bwM(0,10,-1,1), c:0xf0c8a0}]);
      W.jets=[-5200,-3800,-400,2500,5100,6000].map(cx=>({cx, cz:R1(1650,2250), r:R1(120,240), w:R1(0.5,0.85)*(rnd()<0.5?1:-1), a:rnd()*6, c:PICK([0xff4a8a,0xf8d030,0x2fc0a0,0xe8303c,0x2a8ad8])}));
      W.jetB=batch(jg, W.jets.map(j=>({x:j.cx,y:0,z:j.cz,s:1,c:j.c})), {key:'jetski', noCull:true, noChunk:true});
      W.anim.push(dt=>{ const C=W.cruise; C.x-=dt*26; if(C.x<-14000) C.x=14000; C.g.position.x=C.x; C.g.position.y=Math.sin(W.t*0.35)*1.2;
        const d=new T.Object3D(); W.sails.forEach((s,i)=>{ s.a+=s.w*dt; const x=s.x+Math.cos(s.a)*s.r, z=s.z+Math.sin(s.a)*s.r; d.position.set(x, Math.sin(W.t+i)*1.5, z); d.rotation.set(Math.sin(W.t*0.8+i)*0.05,-s.a+(s.w>0?0:Math.PI),Math.sin(W.t*0.6+i)*0.08); d.updateMatrix(); W.sailB.m.setMatrixAt(i,d.matrix); s.px=x; s.pz=z; });
        W.sailB.m.instanceMatrix.needsUpdate=true;
        W.jets.forEach((j,i)=>{ j.a+=j.w*dt; const x=j.cx+Math.cos(j.a)*j.r*1.6, z=j.cz+Math.sin(j.a)*j.r; d.position.set(x, 1+Math.abs(Math.sin(W.t*6+i))*1.6, z); d.rotation.set(0,-j.a+(j.w>0?0:Math.PI),(j.w>0?-0.35:0.35)); d.updateMatrix(); W.jetB.m.setMatrixAt(i,d.matrix); j.px=x; j.pz=z;
          if(Math.random()<dt*10) emit(x, 2, z, {color:0xeaf6ff, vx:(Math.random()-0.5)*20, vy:14+Math.random()*12, vz:(Math.random()-0.5)*20, life:0.7, s0:5, s1:1, op:0.7, grav:40}); });
        W.jetB.m.instanceMatrix.needsUpdate=true; }); }
    // gulls wheeling over the piers, as ever
    { const fl=[]; W.flock=[]; for(let i=0;i<48;i++){ const p=PICK(PIERS); W.flock.push({cx:p.x+R1(-400,400), cz:R1(600,2600), y:R1(220,700), r:R1(90,300), w:R1(0.3,0.7)*(rnd()<0.5?1:-1), a:rnd()*6}); fl.push({x:0,y:0,z:0,s:1,c:BW.WHITE}); }
      const fg=bwMerge([{g:new T.BoxGeometry(1,1,1), m:bwM(-6,1.6,0,12,1,4,0,0,0.3), c:BW.WHITE}, {g:new T.BoxGeometry(1,1,1), m:bwM(6,1.6,0,12,1,4,0,0,-0.3), c:BW.WHITE}, {g:new T.SphereGeometry(2,6,4), m:bwM(0,0,0,1,1,2.6), c:BW.WHITE}]);
      W.flockB=batch(fg, fl, {key:'flock', noCull:true, noChunk:true, inkW:0.6});
      W.anim.push(dt=>{ const d=new T.Object3D(); W.flock.forEach((f,i)=>{ f.a+=f.w*dt*0.6; d.position.set(f.cx+Math.cos(f.a)*f.r, f.y+Math.sin(W.t*0.5+i)*20, f.cz+Math.sin(f.a)*f.r); d.rotation.set(0,-f.a+(f.w>0?0:Math.PI),(f.w>0?-0.3:0.3)); d.scale.set(1,1+0.8*Math.sin(W.t*6+i*2),1); d.updateMatrix(); W.flockB.m.setMatrixAt(i,d.matrix); }); W.flockB.m.instanceMatrix.needsUpdate=true; }); }
  }

  // ---------- the Don, a hundred years on: bronze, on the Pelican's terrace where his crate stood ----------
  function bronze(o){ const dk=bwLin(0x4a3220), lt=bwLin(0xc89a5a);
    o.traverse(c=>{ const a=c.geometry && c.geometry.attributes.color; if(!a || c.name==='ink') return;
      for(let i=0;i<a.count;i++){ const l=clamp((0.3*a.getX(i)+0.59*a.getY(i)+0.11*a.getZ(i))*1.7,0,1); a.setXYZ(i, lerp(dk.r,lt.r,l), lerp(dk.g,lt.g,l)*0.98, lerp(dk.b,lt.b,l)*0.92); }
      a.needsUpdate=true; }); }
  function buildStatue(){
    const H=HOTELS.find(q=>q.id==='pelican'); if(!H) return;
    const x=H.cx, z=-112, y=groundAt(x,z), L=[];
    P_.box(L,x-17,x+17,y,y+14,z-15,z+15,0xd8d0c0,0); P_.box(L,x-19,x+19,y+14,y+16,z-17,z+17,0xc4bcae,0); winMesh(L,{name:'acw-plinth'});
    const D=makeDon(); bronze(D.root); D.jaw.rotation.x=0.12; D.root.position.set(x, y+16, z); D.root.rotation.y=0.05; add(D.root);
    hfDisc(x,z,9,y+16+40,1);
    const pl=new T.Mesh(new T.PlaneGeometry(28,8), mat({key:'plaque', map:signTex('plaque','DON PELLICANO\nFRIEND OF THE BOARDWALK',{w:512,h:146,bg:'#6a4a2a',fg:'#f0d090',inner:'#c8a060'}), cel:false}));
    pl.position.set(x, y+8, z+15.2); add(pl);
    W.statue=[x, y+30, z];
  }

  // ---------- THE WAY THROUGH: an old drainpipe under the boardwalk's edge, and a light turning in it ----------
  // On the sand at the foot of the boards, a little way along from where the two of them start. Land beside it and walk in:
  // a bird has to crouch to get through. Inside, the light; out the other end, the other year, the same pipe.
  const PORT={ x:760, z:326 };   // (the mouth; the pipe runs back in under the boards)
  function buildPortal(){
    const x=PORT.x, mz=PORT.z, sy=sandY(x, mz), cy=sy+4, R=9;
    const G=new T.Group(); G.name='acw-portal'; add(G);
    const pipe=new T.Mesh(new T.CylinderGeometry(R,R,34,22,1,true).rotateX(Math.PI/2).translate(x,cy,mz-17), mat({key:'pipe', side:T.DoubleSide, frag:`{
      vec3 c=mix(${bwG3(0xb0aaa2)}, ${bwG3(0x6a5e58)}, smoothstep(0.35,1.0,bwN(vec2(vSW.x+vSW.z, vSW.y)*0.22))*0.6);
      c=mix(c, ${bwG3(0x6a7a4a)}, (1.0-smoothstep(${(cy-6).toFixed(1)},${(cy-2).toFixed(1)},vSW.y))*0.6);
      if(!gl_FrontFacing) c*=0.4; diffuseColor.rgb=c; }`}));
    G.add(pipe);
    G.add(solid(new T.TorusGeometry(R+0.4,1.9,8,26).translate(x,cy,mz), 0xb8b2aa, {key:'piperim'}));
    const heap=solid(new T.SphereGeometry(1,16,8,0,Math.PI*2,0,Math.PI/2).scale(24,5,14).translate(x,sy-1.5,mz-6), BW.SAND, {key:'pipeheap', ink:false}); G.add(heap);
    const sw=new T.Mesh(new T.CircleGeometry(R-0.8,40).translate(x,cy,mz-5), mat({key:'swirl', cel:false, fog:false, frag:`{
      vec2 q=(vSW.xy-vec2(${x.toFixed(1)},${cy.toFixed(1)}))/${(R-0.8).toFixed(1)}; float r=length(q), a=atan(q.y,q.x);
      float s1=0.5+0.5*sin(a*3.0+r*11.0-uT*4.2), s2=0.5+0.5*sin(a*5.0-r*17.0+uT*6.5);
      vec3 c=mix(vec3(0.15,0.85,0.8), vec3(0.55,0.25,0.95), s1); c=mix(c, vec3(1.0,0.8,0.25), smoothstep(0.72,1.0,s2)*0.75);
      c=mix(c, vec3(1.0,0.98,0.92), 1.0-smoothstep(0.0,0.3,r));
      diffuseColor.rgb=c*1.25; }`}));
    G.add(sw);
    // its glow on the sand, and a faint column of shimmer over it, so it can be found from the air (light added to what is there)
    const add_=(geo, op)=>{ const m=new T.MeshBasicMaterial({color:0xffffff, vertexColors:true, transparent:true, opacity:op, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false}); const me_=new T.Mesh(geo,m); G.add(me_); return me_; };
    const gg=new T.CircleGeometry(46,32).rotateX(-Math.PI/2).translate(x,sy+0.8,mz+16), gp=gg.attributes.position, gc=new Float32Array(gp.count*3);
    for(let i=0;i<gp.count;i++){ const k=Math.pow(1-Math.min(1,Math.hypot(gp.getX(i)-x, gp.getZ(i)-(mz+16))/46),1.6); gc[i*3]=0.3*k; gc[i*3+1]=0.75*k; gc[i*3+2]=0.72*k; }
    gg.setAttribute('color', new T.BufferAttribute(gc,3)); const glow=add_(gg, 0.6);
    const cg=new T.CylinderGeometry(22,7,300,28,8,true).translate(0,150,0), cp=cg.attributes.position, cc=new Float32Array(cp.count*3);
    for(let i=0;i<cp.count;i++){ const h=cp.getY(i)/300, a=Math.atan2(cp.getZ(i), cp.getX(i)), k=Math.pow(1-h,1.7)*(0.55+0.45*Math.max(0,Math.sin(a*5))); cc[i*3]=lerp(0.25,0.55,h)*k; cc[i*3+1]=lerp(0.85,0.3,h)*k; cc[i*3+2]=lerp(0.8,1.0,h)*k; }
    cg.setAttribute('color', new T.BufferAttribute(cc,3)); const col=add_(cg, 0.3); col.position.set(x, cy+2, mz+12);
    W.portal={x, z:mz, y:sy, G, sw, col, glow, hintT:-99, puffT:0, humT:0};
  }
  const gateCount=()=>{ try{ return +localStorage.getItem('acw_gate')||0; }catch(_){ return 0; } };
  function portalTick(dt){
    const P=W.portal; if(!P) return; const t=W.t;
    P.col.rotation.y+=dt*0.45; P.col.material.opacity=(0.07+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1)); P.glow.material.opacity=(0.18+0.34*W.night)*(0.85+0.15*Math.sin(t*3.1));
    P.puffT-=dt; if(P.puffT<=0){ P.puffT=0.16+Math.random()*0.12; const c=[0x6ff0e0,0xb080ff,0xffd870][Math.floor(Math.random()*3)];
      emit(P.x+(Math.random()-0.5)*12, P.y+6, P.z+2+Math.random()*8, {color:c, vx:(Math.random()-0.5)*8, vy:22+Math.random()*26, vz:4+Math.random()*6, life:1.6+Math.random()*1.2, s0:3.5, s1:0.5, op:0.9}); }
    if(GATE.ph || W.cover || !W.birds.length) return;
    const B=me(), r=B.r, dx=r.x-P.x, dz=r.z-P.z, d=Math.hypot(dx,dz);
    P.humT-=dt; if(P.humT<=0 && d<420){ P.humT=2.3; sfxHum(1-d/420); }
    // in he goes: on his own feet, into the mouth
    if(B.mode==='ground' && Math.abs(dx)<10 && r.z<P.z+7 && r.z>MAP.BW_Z1-2 && W.t>(GATE.coolT||0)){ gateStart(); return; }
    if(B.mode==='air'){
      if(d<170 && r.y<P.y+240 && t-P.hintT>9){ P.hintT=t; hint(isTouch?'A light in the old pipe! Land on the sand beside it: Land':'A light in the old pipe! Land on the sand beside it: E'); }
      else if(!gateCount() && d<900 && t-P.hintT>30){ P.hintT=t; hint('What’s that glowing under the boardwalk?'); } }
    else if(d<120 && t-P.hintT>8){ P.hintT=t; hint(isTouch?'Walk into the pipe to crawl through: push the stick up':'Walk into the pipe to crawl through: W'); }
  }

  // ---------- THE CRAWL: in he goes; the tunnel of light; the years go by; out the other end ----------
  const GATE={ ph:null, t:0, camK:0 };
  const GATE_CSS=`
  #acw .gate{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1a1438;opacity:0;transition:opacity .55s;pointer-events:none;overflow:hidden;}
  #acw .gate.on{opacity:1;}
  #acw .gate .tun{position:absolute;left:50%;top:50%;width:0;height:0;}
  #acw .gate .tun i{position:absolute;left:-60vmax;top:-60vmax;width:120vmax;height:120vmax;border-radius:50%;opacity:0;
    background:conic-gradient(#2fd0c0,#7a4ad8,#f0c050,#e8603c,#2fd0c0);
    -webkit-mask:radial-gradient(circle,transparent 55%,#000 57%,#000 64%,transparent 66%);mask:radial-gradient(circle,transparent 55%,#000 57%,#000 64%,transparent 66%);
    animation:acwTun 1.5s linear infinite;}
  #acw .gate .tun i:nth-child(2){animation-delay:-.3s;} #acw .gate .tun i:nth-child(3){animation-delay:-.6s;} #acw .gate .tun i:nth-child(4){animation-delay:-.9s;} #acw .gate .tun i:nth-child(5){animation-delay:-1.2s;}
  @keyframes acwTun{0%{transform:scale(.04) rotate(0deg);opacity:0;}20%{opacity:1;}100%{transform:scale(1.7) rotate(200deg);opacity:.85;}}
  #acw .gate b{position:relative;font:400 clamp(46px,13vw,124px)/1 Monoton,"Bodoni Moda",serif;color:#f6eee0;text-shadow:0 0 18px #7a4ad8,0 0 42px #2fd0c0;}
  #acw .gate small{position:relative;margin-top:16px;font:italic 700 clamp(15px,2.6vw,20px)/1.3 "Bodoni Moda",serif;color:#f3e3c0;text-shadow:0 2px 0 #1a1438;}
  #acw.now .plate{background:#fdf7ee;} #acw.now .plate i{color:#c8306a;}
  `;
  function gateEl(){ let g=W.hud && W.hud.querySelector('.gate'); if(!g && W.hud){ g=document.createElement('div'); g.className='gate'; g.innerHTML='<div class="tun"><i></i><i></i><i></i><i></i><i></i></div><b></b><small></small>'; W.hud.appendChild(g); } return g || {classList:{add(){},remove(){}}, querySelector:()=>({textContent:''})}; }
  function gateReset(){ GATE.ph=null; GATE.t=0; GATE.camK=0; GATE.coolT=0; const g=W.hud && W.hud.querySelector('.gate'); if(g) g.classList.remove('on'); }
  function gateStart(){
    const B=me(), O=mate(), g=gateEl(); GATE.ph='in'; GATE.t=0; GATE.dim=false; GATE.from=W.era; GATE.to=null;   // (into the pipe: it comes out in the Junction, g9c_junction)
    B.landing=false; W.camFocus=null; GATE.o0=O ? [O.r.x, O.r.y, O.r.z] : null;
    g.querySelector('b').textContent=GATE.from==='now' ? 'today' : GATE.from;
    g.querySelector('small').textContent='Crawling in... somewhere under the boards';
    if(W.au) sfxGate();
    say(B, PICK(B.gull?['Vin, check this out!','What’s that light?','Here goes nothin’...']:['Tony, wait up!','Smells like trouble.','After you, pal.']), 1.6);
  }
  // a bird, set down by the pipe (or in it): on the sand, crouched by k, walking or not
  function crawlSet(B, x, z, hd, k, moving){ const r=B.r, sy=W.portal ? W.portal.y : sandY(x,z);
    r.x=x; r.z=z; r.head=hd; B.crawl=k; r.y=sy+HOVER_H-1.6*k; r.surfY=sy; B.g=sy; B.gk='sand'; B.mode='ground'; B.v=moving?22:0; B.vy=0;
    r.air=false; r._flyOwn=false; r.glide=0; r.stoop=0; r.spd=moving?22:0; r.vy=0; r._bank=0; }
  function gateDrive(dt, B, O){
    const G=GATE, mz=PORT.z, px=PORT.x, g=gateEl(); G.t+=dt;
    if(G.ph==='in'){
      const r=B.r, hd=wrapA(r.head+clamp(wrapA(Math.PI-r.head),-1,1)*6*dt);
      crawlSet(B, r.x+(px-r.x)*Math.min(1,5*dt), r.z-24*dt, hd, Math.min(1,(B.crawl||0)+dt*3), true);
      if(O){ const o0=G.o0, e=Math.min(1,G.t/0.8), ee=e*e*(3-2*e), tz=B.r.z+22, ox=lerp(o0[0],px,ee), oz=lerp(o0[2],tz,ee), sy=W.portal?W.portal.y:16;
        if(e<1){ crawlSet(O, ox, oz, Math.atan2(px-o0[0], tz-o0[2]), 0, true); O.r.y=lerp(o0[1], sy+HOVER_H, ee)+Math.sin(ee*Math.PI)*18; O.r.air=true; O.r._flyOwn=true; O.r.flyLaunch='flap'; if(!(O.flapT>0)){ flap(O,0.8); O.flapT=0.22; } O.flapT-=dt; }
        else crawlSet(O, px, Math.min(O.r.z, tz), Math.PI, Math.min(1,(O.crawl||0)+dt*3), true); }
      if(G.t>0.75 && !G.dim){ G.dim=true; g.classList.add('on'); }
      if(G.t>1.5){ G.ph=null; G.t=0; for(const Q of W.birds) Q.crawl=0; junctionEnter(); g.classList.remove('on'); return true; }
    }
    else if(G.ph==='jin'){ junctionCrawl(dt, B, O); }
    else if(G.ph==='count'){
      const k=sm(0,1,G.t/1.6), y0=eraYear(G.from), y1=eraYear(G.to);
      g.querySelector('b').textContent=(k>=1 && G.to==='now') ? 'today' : String(Math.round(lerp(y0,y1,k)));
      if(G.t>1.75){ if(IN.room) junctionLeave(); travel(G.to); G.ph='settle'; G.n=0; return true; }
    }
    else if(G.ph==='settle'){ G.n++; crawlSet(B, px, mz-24, 0, 1, false); if(O) crawlSet(O, px, mz-46, 0, 1, false);
      if(G.n>=3){ G.ph='out'; G.t=0; g.classList.remove('on'); } }
    else if(G.ph==='out'){
      const lz=mz-24+Math.min(G.t,2.1)*28, oz=mz-46+Math.min(Math.max(0,G.t-0.25)*30,72), side=z=>sm(mz+8,mz+28,z)*24;
      crawlSet(B, px-side(lz), lz, Math.PI*sm(2.1,2.7,G.t), 1-sm(mz,mz+12,lz), G.t<2.1); if(O) crawlSet(O, px+side(oz)*0.8, oz, Math.PI*sm(2.4,2.95,G.t), 1-sm(mz,mz+12,oz), G.t<2.65);
      if(G.t>3.0){ G.ph=null; GATE.coolT=W.t+5; for(const Q of W.birds){ Q.crawl=0; birdPlace(Q, Q.r.x, Q.r.z, Math.PI); }
        if(Y89()){ toast('Atlantic City, 1989','The casino boom. The Sultana Palace opens this summer, and everybody wants a piece of the Boardwalk.'); setTimeout(()=>{ if(W.on && Y89() && me()) say(me(), me().gull?'Vin. Look at the hair on these people.':'Tony, the whole town’s a slot machine!', 2.6); }, 2400); }
        else if(NOW()){ toast('Atlantic City, today','A hundred years on. Same sea, same boards. The boom of the eighties is over: some casinos shut, some came down, and the town is half the size it was.'); setTimeout(()=>{ if(W.on && TODAY() && me()) say(me(), me().gull?'Vinny... where’d all the hats go?':'Tony, the buildings are made of mirrors!', 2.6); }, 2400); }
        else if(Y29()){ toast('Atlantic City, 1929','Late October. The stock market has crashed, and the summer crowds are long gone. Coats on the boards, and a newsboy on every corner.');
          setTimeout(()=>{ if(W.on && Y29() && me()) say(me(), me().gull?'Vin... why’s everybody so glum?':'Tony. The papers. Look at the papers.', 3); }, 2600); }
        else toast('Atlantic City, 1927','Back where it all began.');
        timeArrive(); haulArrive(); if(W.au) sfxChime(); }
    }
    return false;
  }
  // the camera, while he crawls: down on the sand, looking at the mouth of the pipe
  const _gp=new T.Vector3(), _gl=new T.Vector3(), _gs=new T.Vector3(), _gt=new T.Vector3();
  function gateCam(dt){
    const G=GATE; const want=(G.ph==='in' || G.ph==='count' || G.ph==='settle' || (G.ph==='out' && G.t<2.2)) ? 1 : 0;
    G.camK+=(want-G.camK)*Math.min(1,(want>G.camK?3.2:1.4)*dt); if(G.ph==='settle' || (G.ph==='out' && G.t<0.1)) G.camK=1;
    const k=G.camK; if(k<0.002) return; const kk=k*k*(3-2*k), y=W.portal?W.portal.y:16;
    _gs.set(PORT.x+62, y+50, PORT.z+128); _gt.set(PORT.x, y+10, PORT.z-6);
    _gp.copy(camera.position).lerp(_gs, kk); _gl.copy(_cT).lerp(_gt, kk); camera.position.copy(_gp); camera.lookAt(_gl);
  }
  // the other year: the world taken down and built again; the two of them put in the pipe, facing out
  function travel(to){
    const keep=W.me;
    acFocus.reset();
    if(W.root){ scene.remove(W.root); try{ disposeObject(W.root); }catch(e){ console.warn('acw dispose', e); } W.root=null; }
    for(const t of Object.values(W.tex)) try{ t.dispose(); }catch(_){}
    W.era=to || (NOW()?'1927':'now');
    build(); scene.add(W.root);
    W.me=keep<W.birds.length?keep:0;
    const B=me(), O=mate(); crawlSet(B, PORT.x, PORT.z-24, 0, 1, false); if(O) crawlSet(O, PORT.x, PORT.z-46, 0, 1, false);
    W.cam.init=false; W.cam.dyaw=0; W.cam.dpitch=0; if(W.portal) W.portal.hintT=W.t+9;
    W.sights.portal=W.sights.nportal=W.sights.yportal=W.t; try{ localStorage.setItem('acw_sights', JSON.stringify(Object.keys(W.sights))); localStorage.setItem('acw_gate', String(gateCount()+1)); }catch(_){}
    hudEra(); hudWho(); hudSights(); hudHaul(); hudJob(true); donJournal(); timeHud();
  }
  // the HUD follows the year: its plate, the journal's heading, the Don's line and section only in his own time
  function hudEra(){ if(!W.hud) return; const now=NOW(), y89=Y89(), y29=Y29();
    W.hud.classList.toggle('now', now); W.hud.classList.toggle('y89', y89); W.hud.classList.toggle('y29', y29);
    const pi=W.hud.querySelector('.plate i'); if(pi) pi.textContent=y89?'on the wing, summer of 1989':now?'on the wing, these days':y29?'on the wing, autumn of 1929':'on the wing, summer of 1927';
    const h3=W.hud.querySelector('.journal h3'); if(h3) h3.textContent=y89?'Sights in 1989':now?'Sights today':y29?'Sights in 1929':'Sights';
    const f=W.hud.querySelector('.journal .fam'); if(f) f.style.display=W.don?'':'none'; }

  // ---------- the sounds of the way through, and today's music out of the piers and the casinos ----------
  function sfxHum(k){ if(!sfxOK()) return; const t=actx.currentTime; for(const s of [7,14,19]) note(W.au.out,'sine',hz(s),t,2.0,0.022*k+0.001,{att:0.5,vib:true}); }
  function sfxGate(){ if(!sfxOK()) return; const t=actx.currentTime; note(W.au.out,'sine',180,t,2.6,0.08,{slide:1400,att:0.3}); note(W.au.out,'triangle',hz(19),t+0.4,2.0,0.03,{vib:true,att:0.4});
    for(let i=0;i<10;i++) hit(W.au.out, t+0.2+i*0.18, 0.4, 0.03, 900+i*260, 'bandpass'); }
  const NOWB_TODAY={ BPM:118, PROG:[[9,12,16],[5,9,12],[0,4,7],[7,11,14]], ROOT:[-3,-7,0,-5] };   // (A minor, F, C, G: the song every radio plays)
  function bandNowTick(gain){
    const A=W.au; if(!A || !A.on) return;
    if(!A.beat){ A.beat=actx.createGain(); A.beat.gain.value=0; A.beat.connect(A.out); A.bnext=actx.currentTime+0.1; A.bstep=0; }
    A.beat.gain.setTargetAtTime(gain, actx.currentTime, 0.4);
    const NOWB=Y89() ? NOWB89 : NOWB_TODAY, spb=60/NOWB.BPM; if(A.bnext<actx.currentTime-0.5) A.bnext=actx.currentTime+0.05;
    while(A.bnext<actx.currentTime+0.25){ const t=A.bnext, st=A.bstep, half=st%2, beat=Math.floor(st/2)%4, bar=Math.floor(st/8)%4, D=A.beat, ch=NOWB.PROG[bar];
      if(!half){ note(D,'sine',150,t,0.24,0.42,{slide:45}); if(beat%2===1) hit(D,t,0.16,0.12,1700,'bandpass');
        note(D,'triangle',hz(NOWB.ROOT[bar]-24),t,spb*0.42,0.2); }
      else { hit(D,t,0.05,0.04,7000); note(D,'triangle',hz(NOWB.ROOT[bar]-12),t,spb*0.3,0.07); }
      if(st%8===0) for(const s of ch) note(D,'triangle',hz(s),t,spb*3.7,0.028,{att:0.12});
      note(D,'square',hz(ch[(st>>1)%3]+12+(bar===3&&half?2:0)),t,spb*0.32,0.012);
      A.bnext+=spb/2; A.bstep++; }
  }
