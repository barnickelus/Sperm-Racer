  // ---------- ATLANTIC CITY TODAY: through the old drainpipe under the boards, a hundred years on ----------
  // The same island, the same sea, the same boards. The great hotels are casinos of glass now (the Pelican still stands,
  // lit up like a wedding cake), the piers have shops and rides whose lights chase all night, the trolley is gone and the
  // jitneys run instead, and the people wear T-shirts and hold their telephones up at the birds. The world is built again,
  // whole, for the other year (travel); the haul, the sights, the hour and the bird you fly go through with you.
  // Every name on every sign is the game's own.
  const NOW_YEAR=2027;   // (the winter of early 2027: the steward's year for it)
  const SHOPS_NOW=(()=>{ const P=[{bg:'#ff4a8a',fg:'#ffffff'},{bg:'#141016',fg:'#6fe8ff'},{bg:'#2a8ad8',fg:'#fff36a'},{bg:'#f8d030',fg:'#141016'},{bg:'#ffffff',fg:'#e8303c'},{bg:'#2fc0a0',fg:'#ffffff'},{bg:'#141016',fg:'#ff5ab4'},{bg:'#8a5ae0',fg:'#ffffff'}];
    return ['T-SHIRTS 3 FOR $10','PIZZA BY THE SLICE','SALT WATER TAFFY','FROZEN YOGURT','ARCADE','PHONE CASES','SUNGLASSES','SMOOTHIES','FUNNEL CAKES','CHEESESTEAKS','GIFT SHOP','TATTOOS',
      'PSYCHIC • TAROT','FUDGE','CRAB SHACK','BUBBLE TEA','ICE CREAM','SUNSCREEN • TOWELS','FRESH-CUT FRIES','HOT DOGS','LEMONADE','CASH FOR GOLD','PRIZE ARCADE','KARAOKE BAR',
      'ICED COFFEE','TACOS','POKE BOWLS','VR ARCADE','SNEAKERS','SURF SHOP','BIKE RENTALS','ROLLING CHAIRS'].map((t,i)=>[t, Object.assign({font:'Anton'}, P[(i*3)%P.length])]); })();
  // what a world leaves on W when it is built, cleared before the next one is (so nothing of one year haunts the other)
  const WORLD_KEYS=['ballroom','horseRig','hipp','anglers','carousel','carouselAt','wheel','wheelAt','lighthouse','beam','lucyP','lucy','umbrellas','guards','sculpts','chairs','chairB',
    'fronts','avDoors','avLeaf','avSeats','avPlates','avMail','avNews','avStops','avGate','avFar','avParked','avFree','inRoad','trolleys','trolB','cars','carB','liner','sails','sailB','rum','flock','flockB','planeAt','jitneys','jitB','cruise','jets','jetB','drop','dropAt','screenAt','statue','portal','ways','booth','lamps','benches','flagSpots','horseSplashT','finch','lots','pawnAt','lots87','lotsNow','shutAt','shutTown','burnt','emptyAt'];

  // ---------- what they say today ----------
  // (the winter of early 2027, since the steward's word of 2026-12-22: before that it was the summer)
  const LINES_NOW={
    tony:['Watch your fries! The gulls here are criminals!','Get a picture, he’s posing!','Is that gull wearing sunglasses? In the winter?','Ma, the seagull has a gold chain!','Don’t feed it, Kevin!','A gull in shades. Going viral.','He’s eyeing your pizza, babe.','Okay, that gull is iconic.','He took my soft pretzel!'],
    vinny:['A crow in a scarf. Same, buddy. Same.','He’s looking at my phone!','Crows remember faces, you know.','Is that crow judging me?','Mind your earrings, he likes shiny stuff.','Hey, crow! Smile!','Most stylish crow I ever saw.','Get a video of the crow!'],
    bw:['Where’d we park?','My phone’s at three percent.','Text me when you’re at the casino.','You can still ride the rolling chairs!','I can’t feel my face.','Taffy for Grandma, don’t forget.','Two-for-one sweatshirts!','Where are your gloves?','I’m down twenty bucks already.','Remember when the Golden Gull was right there?','Half these stores are empty now.','My grandma came down on the bus every month in the eighties.','They should build something on that lot.','The Backbeat used to be the Sultana, you know. Domes and everything.','Selfie! Everybody squeeze in!','Is anything open?','This boardwalk is a hundred years old, you know.','The room was forty bucks. Now I know why.','Why did we come in the winter?','It’s pretty, in a sad way.','This one’s closed too.','Careful, there’s a hole.','They open back up in May. Some of them.','Who’s going to rent all these?'],
    rail:['Look at that gray.','That wind goes right through you.','The ocean’s so loud.','Smell that sea air!'],
    beach:['There’s snow on the sand!','Five more minutes, then coffee.','We’ve got the whole beach!','My ears hurt.'],
    surf:['It’s freezing!','Whoa!','Here comes a big one!'],
    shore:['Look, sea glass!','Shells!','Not another soul out here.'],
    pier:['The rides are shut till spring.','They keep the wheel going. In this!','Hold my coffee.','I am NOT going up in that wind.'],
    stand:['What a crowd. All six of us.'],
    angler:['Not a bite all morning.','The stripers are long gone.','Hey! Beak off the bait, bird!','Shh. You’ll spook ’em.'],
    guard:['See you in May.'],
    town:['Jitney’s here!','Two bucks to the other end of town?','Anybody got a charger?','Is this the bus to the casino?','Green light, let’s go!','Another empty lot.','This block used to be all houses.','Watch the sidewalk there.','New street, old everything else.','You have to take a bus for groceries.'],
    chair:['Faster, buddy! I’m freezing!','My grandma rode in one of these!','Is there a heater in this thing?'],
    bench:['Taking a break.','My feet are ice.','Cold enough for you, bird?'],
    night:['Look at all the lights!','Let’s hit the casino. It’s warm in there.','The wheel’s doing the rainbow thing!','Is the club open yet?','Dark at five. I hate this.'] };


  // ---------- the sights: 1927’s, and those of the winter of 2027 ----------
  // (each year has one way out of it, in the journal of that year: g9c_ways)
  SIGHTS.push({id:'trunk', name:'Augie’s Big Trunk', test:B=>!!(W.ways && W.ways.trunk && ROAD.trunk) && Math.hypot(W.ways.trunk.x-B.r.x, W.ways.trunk.z-B.r.z)<120 && Math.abs(W.ways.trunk.y-B.r.y)<110, note:'A wardrobe trunk on the Pelican’s roof. It knocks. Augie put a sandwich in it once, and it came out two years old.'});
  const SIGHTS_1927=SIGHTS.slice();
  const hotelAt=(id,dy)=>()=>{ const h=HOTELS.find(q=>q.id===id); return h&&[h.cx,h.top-(dy||0),h.cz]; };
  const SIGHTS_NOW=[
    {id:'nportal', name:'The Shut Pipe', test:()=>false, note:'The pipe the two of them came out of. A round steel plate has been over this end since who knows when. It hums anyway.'},
    {id:'ngull', name:'Where the Golden Gull Stood', at:hotelAt('gullLot',110), r:420, note:'Tony’s hotel stood here for ninety-odd years, a casino for the last forty. They blew it up and paved the spot. Twenty dollars to park.'},
    {id:'nsultana', name:'The Backbeat', at:hotelAt('sultana',160), r:420, note:'The Sultana Palace, sold and named for music. Down came the onion domes and the minarets, and the palace was painted black. The 1927 lobby is still inside.'},
    {id:'nheron', name:'The Shut Casino', at:hotelAt('heron',220), r:400, note:'The Heron closed one summer and never opened again. Dull glass, plywood on the doors, two letters gone from the sign. For sale.'},
    {id:'nosprey', name:'The Towers That Never Came', at:hotelAt('ospreyLot',120), r:380, note:'The billboard from 1987 is still up, peeling. Nothing was ever built. Forty years of weeds, and a few trees.'},
    {id:'nlease', name:'For Lease', test:B=>!!W.shutAt && B.r.y<MAP.TOWN_Y+240 && W.shutAt.some(s=>!s[5] && Math.abs(s[0]-B.r.x)<s[1]/2+30 && Math.abs(s[2]-B.r.z)<120), note:'About one shop in four on the boards stands empty behind a roll-down gate.'},
    {id:'nempty', name:'Empty Lots in Town', test:B=>!!W.emptyAt && B.r.y<MAP.TOWN_Y+400 && B.r.z<-150 && W.emptyAt.some(e=>Math.abs(e.x-B.r.x)<e.w/2+20 && Math.abs(e.z-B.r.z)<e.d/2+20), note:'Where houses and shops came down and nothing went up. About sixty-six thousand people lived here in 1930; now it is about thirty-eight thousand.'},
    {id:'npelican', name:'The Old Pelican', at:hotelAt('pelican',60), r:320, note:'Still standing after a hundred years, and lit up at night like a wedding cake.'},
    {id:'nstatue', name:'A Statue of the Don', test:B=>W.statue && Math.hypot(W.statue[0]-B.r.x, W.statue[2]-B.r.z)<110 && Math.abs(W.statue[1]-B.r.y)<120, note:'Bronze, on the Pelican’s terrace: DON PELLICANO, FRIEND OF THE BOARDWALK. Nobody remembers why.'},
    {id:'nscreen', name:'The Big Screen', at:()=>W.screenAt, r:440, note:'A wall of lights as big as a hotel, and it never stops talking.'},
    {id:'nmarigold', name:'The Marigold Casino', at:hotelAt('marigold',120), r:440, note:'Amber glass where the twin domes stood. Two little glass domes, for old times’ sake.'},
    {id:'nwheel', name:'The Light-Up Wheel', at:()=>W.wheelAt, r:460, note:'Where the old wheel turned: lights in every colour, chasing all night.'},
    {id:'ndrop', name:'The Drop Tower', at:()=>W.dropAt, r:300, note:'Up slow, down fast. People pay money for this.'},
    {id:'ncarousel', name:'The Carousel', at:()=>W.carouselAt, r:300, note:'Still going round after all these years.'},
    {id:'nray', name:'Ray’s Door', test:()=>false, note:'A dumpster behind the dark Heron, with a man beside it who used to hold the door at the Sultana Palace. He still does.'},
    {id:'nsnow', name:'Snow on the Beach', test:B=>WX.snow>0.35 && B.r.z>MAP.BW_Z1+20 && B.r.y<400, note:'White down to the tide line. Nobody told the ocean.'},
    {id:'nshops', name:'The Pier Shops', at:()=>W.ballroom, r:520, note:'The ballroom pier is all shops and restaurants now. No diving horse.'},
    {id:'nhipp', name:'Hippodrome Hall', at:()=>W.hipp, r:560, note:'The green dome made it. Live music tonight.'},
    {id:'nlucy', name:'Lucy, Still Standing', at:()=>W.lucy, r:700, note:'A hundred years on, she’s still there at Margate. Some things don’t change.'},
    {id:'nlighthouse', name:'The Old Lighthouse', at:()=>W.lighthouse, r:520, note:'Still at the inlet, still turning its light at night.'},
    {id:'njitney', name:'A Jitney', test:B=>W.jitneys && W.jitneys.some(j=>j.px!=null && Math.hypot(j.px-B.r.x,j.pz-B.r.z)<220 && B.r.y<300), note:'Little blue buses up and down Pacific Avenue, day and night. The trolley’s long gone.'},
    {id:'ncruise', name:'The Cruise Ship', test:B=>W.cruise && Math.hypot(W.cruise.x-B.r.x, 6600-B.r.z)<1200, note:'A floating hotel, bigger than the casinos.'},
    {id:'nchair', name:'Still Rolling Chairs!', test:B=>W.chairs && W.chairs.some(c=>c.px!=null && Math.hypot(c.px-B.r.x, c.pz-B.r.z)<120 && B.r.y<MAP.DECK_Y+150), note:'A hundred years, and they still push these along the boards.'},
    {id:'nselfie', name:'Your Picture Taken', test:B=>B.mode==='ground' && B.gk==='deck' && B.groundT>5, note:'Stand still on the boards and somebody takes your picture with a telephone.'},
    {id:'nnight', name:'The Strip at Night', test:B=>W.night>0.8 && B.r.y>420, note:'Glass towers lit floor by floor, crowns of colour, and the old Pelican glowing.'},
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
  function eraLists(){ const now=NOW(), y87=Y87();
    SIGHTS.splice(0, SIGHTS.length, ...(y87?SIGHTS_87:now?SIGHTS_NOW:Y29()?sights29():Y32()?sights32():SIGHTS_1927));   // (1929: 1927's, less what is only summer's, and its own: g4c_29)
    FIND_KINDS.splice(0, FIND_KINDS.length, ...(y87?FIND_87:now?FIND_NOW:FIND_1927)); }

  // ---------- the people today: the same places, today's clothes, a telephone in the hand ----------
  // (one draw each, as before, so everyone stands where they stood: in 1987 one in four is off a casino bus, grey and in a windbreaker
  //  or a cardigan with a cup of quarters; in the winter of 2027 it is padded coats, long coats, and hoods up)
  const NOW_KIND={ man:()=>{ const q=rnd(); return Y87() ? (q<0.25?'nsen':q<0.63?'ntee':'nteeh') : (q<0.36?'nhood':'ntee'); },
    woman:()=>{ const q=rnd(); return Y87() ? (q<0.25?'nsenw':q<0.66?'ntank':'nsun') : (q<0.56?'nleg':'nsun'); }, kid:()=>'nkid', bather:()=>rnd()<0.5?'ntrunks':'nbikini' };
  const PHONE_KINDS=new Set(['ntee','nteeh','ntank','nsun','nkid','nhood','nleg']);
  // who is out on the boards in the winter: one in three or four of those who would be there in the summer, nobody on the
  // beach but a few walking by the water, no guards. Who stays is drawn from each one's own numbers, never the shuffle.
  const KEEP_WIN={ bw:0.3, rail:0.12, bench:0.16, chair:0.45, ride:1, beach:0, surf:0, shore:0.12, guard:0, pier:0.14, stand:0, angler:0.35, town:0.72 };
  function peopleWinter(){ const cut=new Set();
    PPL.rec=PPL.rec.filter(r=>{ if(r.kind==='ntrunks' || r.kind==='nbikini' || r.kind==='guard') return false;
      if(r.where==='chair'){ const k=Math.round(r.ph*1e6); return h29({ph:r.ph,x:0,z:0},1)<KEEP_WIN.chair || (cut.add(k), false); }   // (a chair goes with the one who pushes it and the two in it)
      const k=KEEP_WIN[r.where]; return h29(r,1) < (k==null ? 1 : k)*(r.kind==='nkid' ? 0.4 : 1); });
    W.chairs=W.chairs.filter(c=>!cut.has(Math.round(c.ph*1e6))); }
  // what is worn that winter: a quilted coat and a knitted hat; a hood up over a coat; a woman's short quilted coat and a
  // bobble hat, or her long one with a scarf. (The same kinds as the summer's, so all that asks what kind someone is stands.)
  function personPartsWinter(kind, F){ let chest; const kid=kind==='nkid', fem=kind==='nleg'||kind==='ntank'||kind==='nsun', hood=kind==='nhood', long=kind==='nsun', ax=fem?FB_PX_F:FB_PX_M;
    if(!fem){ chest=nfDress(F,false,{top:'puff',kid,hem:17.2,ln:hood?17:25,leg:'long',loose:.72,shoe:7,arm:'long',cuff:15,quilt:!hood});
      if(!kid) nfPack(F,chest,.6); }
    else { chest=nfDress(F,true,{top:long?'fcoat':'fpuff',hem:19.4,bust:.45,web:1.8,ln:long?17:25,leg:'long',loose:long?.12:.05,shoe:7,arm:'long',cuff:15,quilt:!long});
      if(long) F.drape(NEO_SKIRT(8.6,5.9).map(q=>[q[0],q[1]*1.08+.3,q[2]*1.1+.3,q[3]*1.05+.3]),10,1);
      }
    if(!Y87()) phoneNow(F, ax);
    if(kid) F.grow(1.3,35.54);
    neoFace(F,fem,{clean:kid});
    if(hood){ neoHair(F,'short',{lock:9}); neoHoodUp(F,1); }
    else if(long){ neoHair(F,'long'); neoScarf(F,-1,chest); }
    else { neoHair(F,kid?'short':fem?'long':'short'); neoKnit(F,kid||fem?1:0); if(!fem) neoScarf(F,1,chest); }
    if(kid) F.grow(); }
  // (everyone is on the one figure of the 1927 pair: the same head and face, hands and feet, in the clothes of the year)
  function personPartsNow(kind, F){
    if(TODAY() && kind!=='ntrunks' && kind!=='nbikini'){ personPartsWinter(kind, F); return; }
    const fem=kind==='ntank'||kind==='nsun'||kind==='nleg'||kind==='nsenw'||kind==='nbikini', kid=kind==='nkid', sen=kind==='nsen'||kind==='nsenw';
    const tee=kind==='ntee'||kind==='nteeh'||kid, bare=kind==='ntrunks'||kind==='nbikini', ax=fem?FB_PX_F:FB_PX_M;                                                            // (ln: what is painted on it, a neckline, a pocket, a print: e2_paint.js)
    if(tee){                                                                                               // a T-shirt worn out over shorts to the knee; socks, white sneakers
      const chest=nfDress(F,false,{top:'tee',kid,hem:18.9,amp:.026,dip:.07,ln:12,leg:12.6,loose:.42,lln:Y87()?25:0,sock:7,shoe:7,arm:27.6});   // (1987: washed denim, or a loud print: e2b_paint87)
      nfPack(F,chest); }                                                                                          // a backpack, for some, and its straps
    else if(kind==='nhood'||kind==='nsen'){                                                                 // a hoodie and joggers (today); a windbreaker and slacks (1987, off the bus)
      const hood=kind==='nhood';
      nfDress(F,false,Object.assign({top:hood?'hood':'wind',old:!hood,hem:18.6,ln:hood?16:17,shoe:7,arm:'long',cuff:15,leg:'long'},hood?{loose:.85,gather:true}:{loose:.62,crease:true}));
      if(hood){                                                                                             // the hood, down
        F.sph(2.35,0,33.35,-2.05,0,1,{sx:1.25,sy:.62,sz:.82,w:8,h:5}); }
      else nfCollar(F,false,1,[[32.7,.12],[33.2,.34],[33.9,.42],[34.4,.36],[34.3,.16]]); }                       // its collar
    else if(kind==='ntrunks'){                                                                               // board shorts, bare feet
      nfDress(F,false,{top:'bare',hem:20.4,slot:0,ln:22,leg:12.2,loose:.5,waist:21.7,arm:0}); }
    else if(kind==='ntank'){                                                                                 // a tank top, short shorts, sneakers
      nfDress(F,true,{top:'tank',hem:20.2,bust:.9,web:1.3,amp:.012,ln:13,leg:16.2,loose:.2,shoe:7,arm:0}); }
    else if(kind==='nsun'){                                                                                  // a sundress to the knee, sandals
      nfDress(F,true,{top:'bodice',hem:23.0,bust:.95,web:1.1,ln:14,leg:0,shoe:'sandal',arm:0});
      F.drape(NEO_SKIRT(12.4,5.6,true),10,1);
 }
    else if(kind==='nleg'){                                                                                  // a fitted top, leggings to the ankle, sneakers; a bag across the body
      nfDress(F,true,{top:'fit',hem:20.4,bust:.95,web:1.4,ln:15,leg:'long',loose:.04,shoe:7,arm:28.3});
      F.sph(1,3.75,19.5,1.9,0,12,{sx:1.45,sy:1.2,sz:.62,w:6,h:4}); }
    else if(kind==='nsenw'){                                                                                 // slacks to the waist, a cardigan over a blouse; beads, for some
      nfDress(F,true,{top:'cardi',old:true,hem:19.5,bust:.7,web:1.8,ln:18,leg:'long',loose:.45,crease:true,shoe:7,arm:'long',cuff:15});
      F.at(0,32.3,.5,.75); F.tor(2.3,.3,0,0,0,0,7,{arc:Math.PI,rx:Math.PI/2,sx:1.1,sy:1.5,opt:4,nh:1}); F.at();
 }
    else {                                                                                                   // a bikini, bare feet
      nfDress(F,true,{top:'bare',hem:20.2,slot:1,bust:.95,web:.7,ln:23,leg:0,skin:true,brief:19.1,waist:20.8,arm:0}); }     // (its top is painted: e2_paint.js, 23)
    // in the hand: the telephone (up it goes, at a bird; not in 1987), or a plastic cup of quarters from the slots and a handbag
    if(!bare && !sen && !Y87()) phoneNow(F, ax);
    if(sen){ F.lim(1.2,.92,19.0,15.9, fem?ax:-ax,1.25, fem?9:8,7, {seg:8, closed:true}); if(fem) F.sph(1,-ax-.9,18.3,.3,8,12,{sx:.62,sy:1.5,sz:1.5,w:6,h:4}); }
    // the head, and what is on it
    if(kid) F.grow(1.3,35.54);
    neoFace(F,fem,{clean:kid,shades:true});
    if(fem) neoEarrings(F);
    if(kind==='ntee'||kid){ neoHair(F,'short'); neoCap(F); }                                                 // a ball cap
    else if(kind==='nteeh'||kind==='ntrunks') neoHair(F,'short',{lock:9});                              // (a lock at the brow for half of them)
    else if(kind==='nhood'){ neoHair(F,'short',{lock:9}); for(const s of [-1,1]) F.sph(.2,s*2.27,37.0,.5,5,7,{opt:19,nh:1}); }   // earbuds
    else if(kind==='nsen'){ neoHair(F,'thin'); neoCap(F,{opt:6}); }                                          // thin on top; a cap, for some
    else if(kind==='nsun'){ neoHair(F,'long'); nfSunHat(F); }
    else if(kind==='nleg') neoHair(F,'tail');                                                                // drawn back to a tail
    else if(kind==='nsenw') neoHair(F,'perm');                                                               // a set and a perm
    else neoHair(F,'long');                                                                                  // long, down her back
    if(kid) F.grow();
  }
  // THE TELEPHONE. Five inches and three quarters by two and three quarters and a third of an inch thick, as they are, its corners round
  // and its edge rolled; it lies along the fingers of the right hand, the glass to the palm's side, so that when the hand turns
  // to the face the glass does (PPL_VTX). What is on the glass, and the lenses on its back, are painted (pplTel, e2_paint.js).
  function phoneNow(F, x){ const n=F.fine?32:F.lo?8:12, cx=x-.42, W=.83, H=1.72, C=.3, out=i=>{ const a=(i+.5)/n*2*Math.PI, q=(i/n*4)|0, sx=[1,1,-1,-1][q], sz=[1,-1,-1,1][q], t=((i/n*4)%1+(F.fine?.0625:0))*Math.PI/2, u=q%2?Math.cos(t):Math.sin(t), v=q%2?Math.sin(t):Math.cos(t); return [sx*(W-C+C*u),sz*(H-C+C*v)]; };
    const R=[[.1,.01],[.1,.9],[.055,.985],[-.045,1],[-.095,.955]];
    F.rings((j,i)=>{ const [d,g]=R[j], [y,z]=out(i), e=g>.5?(1-g)*.8:0; return g<.5 ? [cx+d,16.55+y*g,.55+z*g] : [cx+d,16.55+y-Math.sign(y)*e,.55+z-Math.sign(z)*e]; }, R.length,n,9,4,{opt:F.armTag===21?27:26,ln:6,end:[cx-.095,16.55,.55]}); }
  const NC_TODAY={ TEE:[0xf6f6f2,0xe8303c,0x2a3a6a,0x9aa0a8,0xf8e040,0xff7ab0,0x2fc0a0,0x141418,0x6a9ae8,0xff8a3a,0x8ad060], SHORTS:[0xc8b48a,0x4a6a98,0x2a2a30,0x2c3a6b,0x7a7a80,0xe8e0d0,0x5a7a4a],
    CAPS:[0xe8303c,0x2c3a6b,0x141418,0xf6f6f2,0x2a8ad8,0x3d6a5a,0xf8d030], HAIR:[0x2a1e18,0x3a2a1e,0x5a3a22,0x8a5a32,0xc89a5a,0xe8c888,0x141010,0x7a7a7a,0xa8402a],
    TOPS:[0xff7ab0,0xf6f6f2,0x2fc0a0,0xf8e040,0x8a5ae0,0xe8303c,0x6ac8f0,0x141418,0xffb070], SHORTSW:[0x6a8ac0,0x4a6a98,0xf6f6f2,0x141418,0xe8b0c0],
    DRESS:[0xf8d0e0,0xffe08a,0xb8e8d8,0xf6f6f2,0xff9a7a,0xa8c8f8,0xe0b8f0], HAT:[0xe8d8a8,0xf6f2e8,0x141418,0xd8a8b0], BOARD:[0xff5a3a,0x2a8ad8,0x2fc0a0,0xf8d030,0x141418,0x8a5ae0,0xff4a8a],
    BIKINI:[0xff4a8a,0x141418,0xf8d030,0x2fc0a0,0xe8303c,0x6ac8f0,0xf6f6f2],
    HOOD:[0x9aa0a8,0x1c1c22,0x2a3450,0x5a6248,0x6a2a34,0xe8e2d4,0xc8303a,0x2e4a3a,0x8a7a6a], JOG:[0x2a2a30,0x4a4a52,0x7a7a82,0x1c1c22,0x3a4a5a,0x9aa0a8],
    LTOP:[0xf6f6f2,0x141418,0xff7ab0,0x6ac8f0,0x8a5ae0,0xe8303c,0xf8e040,0x9aa0a8,0xb8e8d8], LEGS:[0x141418,0x2a2a30,0x3a3a48,0x5a6a8a,0x8a5a7a,0x2a4a5a,0x141418] };
  const NC_WIN={ COAT:[0x18181e,0x18181e,0x24262e,0x1e2a48,0x2a3450,0x4a4e58,0x4a5236,0x6a2430,0x8a8e98,0xb8782a,0x1e5a5e,0xa8262e], TROU:[0x1c1c22,0x2a3a5a,0x34466a,0x2a2a30,0x4a4a52,0x5a5038],
    HAT:[0x18181e,0x7a7a84,0x9a2a30,0x24345a,0xe6e0d2,0x3a5a3e,0xc8702a,0x5a5a62], COATW:[0x18181e,0x18181e,0xb48a5a,0xe6dccb,0x7a7e88,0x6a2234,0x2e4a3a,0xc48a94,0x2a3450,0x8a6a9a], HATW:[0xe6e0d2,0xc8a0a8,0x9a2a30,0x18181e,0x8a8e98,0x4a7a86,0xd8a83a] };
  function personColsNow(r, kind, o, C){ const NC=Y87() ? NC87 : NC_TODAY;   // (1987: the eighties' colours, g4b_87)
    if(TODAY() && kind!=='ntrunks' && kind!=='nbikini'){ const f=kind==='nleg'||kind==='ntank'||kind==='nsun'; r.c1=C(o.c1||PICK(f?NC_WIN.COATW:NC_WIN.COAT)); r.c2=C(o.c2||PICK(NC_WIN.TROU)); r.c3=C(o.c3||PICK(f||kind==='nkid'?NC_WIN.HATW:NC_WIN.HAT)); return; }
    if(kind==='ntee'||kind==='nteeh'||kind==='nkid'){ r.c1=C(o.c1||PICK(NC.TEE)); r.c2=C(o.c2||PICK(NC.SHORTS)); r.c3=C(o.c3||(kind==='nteeh'?PICK(NC.HAIR):PICK(NC.CAPS))); }
    else if(kind==='ntank'){ r.c1=C(o.c1||PICK(NC.TOPS)); r.c2=C(PICK(NC.SHORTSW)); r.c3=C(PICK(NC.HAIR)); }
    else if(kind==='nsun'){ r.c1=C(o.c1||PICK(NC.DRESS)); r.c2=C(0xe8c8a8); r.c3=C(PICK(NC.HAT)); }
    else if(kind==='ntrunks'){ r.c1=C(0xffffff); r.c2=C(PICK(NC.BOARD)); r.c3=C(PICK(NC.HAIR)); }
    else if(kind==='nhood'){ r.c1=C(o.c1||PICK(NC_TODAY.HOOD)); r.c2=C(o.c2||PICK(NC_TODAY.JOG)); r.c3=C(PICK(NC_TODAY.HAIR)); }
    else if(kind==='nleg'){ r.c1=C(o.c1||PICK(NC_TODAY.LTOP)); r.c2=C(PICK(NC_TODAY.LEGS)); r.c3=C(PICK(NC_TODAY.HAIR)); }
    else if(kind==='nsen'){ r.c1=C(o.c1||PICK(NC87.WIND)); r.c2=C(o.c2||PICK(NC87.SLACK)); r.c3=C(o.c3||PICK(NC87.SCAP)); }
    else if(kind==='nsenw'){ r.c1=C(o.c1||PICK(NC87.CARD)); r.c2=C(PICK(NC87.SLACKW)); r.c3=C(PICK(NC87.BAG)); }
    else { const b=PICK(NC.BIKINI); r.c1=C(b); r.c2=C(rnd()<0.7?b:PICK(NC.BIKINI)); r.c3=C(PICK(NC.HAIR)); }
  }

  // ---------- the ground of the town today: no rails; lane lines, crossings, and car parks where the yards were ----------
  function townNowFrag(){
    const A=MAP, AV=[A.PACIFIC, A.ATLANTIC, A.ARCTIC].map(v=>v.toFixed(1)), S=A.STREET.toFixed(1), S2=(A.STREET/2).toFixed(1), AW=(A.AVE_W/2).toFixed(1);
    return `{ vec2 p=vSW.xz; vec3 N=normalize(vSN); vec3 c=${bwG3(0x9c8ca8)};
      if(N.y>0.5){
        float ink=0.0, lh=bwH(floor(p/180.0));
        float av=1e5, az=0.0; for(int i=0;i<3;i++){ float zz=i==0?${AV[0]}:i==1?${AV[1]}:${AV[2]}; float d=abs(p.y-zz); if(d<av){ av=d; az=zz; } }
        if(av<130.0${Y87() ? ` || p.y<${(A.ARCTIC-100).toFixed(1)}` : ''}) lh=0.43+0.57*lh;   // (no bays painted at the houses' front steps, nor in the yards with the washing)
        c=lh<0.42 ? mix(${bwG3(0x6e6a74)}, ${bwG3(0x78747e)}, step(0.5,bwH(floor(p/9.0)))*0.5) : mix(${bwG3(0xa2aa88)}, ${bwG3(0xa8a490)}, step(0.72,lh));
        if(lh<0.42){ float by=fract(p.y/110.0), bay=bwLine((fract(p.x/24.0)-0.5)*24.0,0.5);
          c=mix(c, ${bwG3(0xe6e4dc)}, bay*(step(0.18,by)*step(by,0.46)+step(0.56,by)*step(by,0.84))*0.85*bwRange(p.x)); }
        float st=abs(mod(p.x+${S2}, ${S})-(${S2})), bw=abs(p.y-(${(A.BW_Z0-30).toFixed(1)}));
        float road=min(av-(${AW}), st-42.0), walk=min(min(av-(${(A.AVE_W/2+30).toFixed(1)}), st-70.0), bw-40.0);
        if(walk<0.0){ c=${bwG3(0xd4d0c8)}; vec2 q=fract(p/22.0); ink=max(bwLine(q.x-0.5,0.02), bwLine(q.y-0.5,0.02))*0.3*bwRange(p.x+p.y); `+NEAR_WALK+(TODAY() ? WORN_WALK() : '')+` }
        if(road<0.0){ ink=0.0; c=mix(${bwG3(0x4a4652)}, ${bwG3(0x524e5a)}, step(0.5,bwH(floor(p/7.0)))*0.6); `+NEAR_ROAD+(TODAY() ? WORN_ROAD() : '')+` ink=max(ink, bwLine(road+1.0,0.9));
          float onA=step(av, ${AW}), cross=step(st,42.0), dy=p.y-az;
          float yl=bwLine(abs(dy)-2.4,0.8)*onA*(1.0-cross);
          float wl=bwLine(abs(dy)-(${(A.AVE_W/4).toFixed(1)}),0.8)*step(0.5,fract(p.x/40.0))*onA*(1.0-cross);
          c=mix(c, ${bwG3(0xf0c838)}, yl*step(78.0,st)); c=mix(c, ${bwG3(0xeeeee8)}, wl*step(78.0,st)*bwRange(p.x)); }
        `+avGround()+`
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
    W.noHF=true; P_.box(L,x-w/2+12,x+w/2-12,Y+86,Y+92,z1,z1+36,o.frame||0xe8e8ec,0); W.noHF=false; hfHang(x-w/2+12,x+w/2-12,z1+HF.C,z1+36,Y+92,Y+86,1);   // (the canopy over the doors: they can go under it)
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
      fenceNow(L, x-w/2-20, x+w/2+2, z1+44, Y); }   // (it stops at the corner: the street's end beside it is open)
    if(o.extra) o.extra(L, x, zc, pod);
    winMesh(L,{name:'acw-'+o.id});
    HOTELS.push({x0:x-w/2-40, x1:x+w/2+40, id:o.id, name:o.name, top, cx:x, cz:zc});
    const sg=Object.assign({font:'Anton', bg:'#141016', fg:'#ffffff'}, o.sign||{});
    if(o.name) roofSign(x, pod+44, z1-14, Math.min(w-80, 440), 56, o.signText||o.name, sg, dead);
    if(o.name && o.topSign && front) SIGN_ROWS.push({x:front.tx, y:front.h-70, z:front.tz+front.hd+3, w:front.hw*1.7, h:64, ry:0, slot:signSlot(o.signText||o.name, sg), bulbs:0});
    return {pod, zc, top};
  }
  // the empty lots in the town (1987 a few, today many more): where a house or a shop came down and nothing went up. Cleared, then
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
      const bx=o.gate ? (o.gate[0]+o.gate[1])/2 : 1e9;   // (the bay just inside the gate is kept for one car: below)
      const car=(cx,cz,c,ry)=>{ const ox=-3*Math.sin(ry), oz=-3*Math.cos(ry), y=Y+2.2;   // (parked: today's car, as on the avenues)
        L.push({g:new T.BoxGeometry(21,9,46), m:bwM(cx,y+9.5,cz,1,1,1,0,ry,0), c}, {g:new T.BoxGeometry(19,8,25), m:bwM(cx+ox,y+18,cz+oz,1,1,1,0,ry,0), c:0x485060},
          {g:new T.BoxGeometry(19.4,1.4,21), m:bwM(cx+ox,y+22.4,cz+oz,1,1,1,0,ry,0), c}); hfBox(cx-12,cx+12,cz-24,cz+24,y+23,1); };
      for(let r=0;r<2;r++){ const zr=z0+250+r*150; for(let xx=x-hw+55; xx<=x+hw-55; xx+=30) if(lr()<0.3){ const a=[xx, zr+(lr()<0.5?-24:24), Pk([0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0x1a1a20,0xc8202a,0x2a5ab8,0x3a4a5a]), Math.PI*(lr()<0.5?0:1)]; if(!(r===1 && Math.abs(xx-bx)<40)) car(...a); } }
      if(o.gate){   // (one car just inside the gate, its boot up to the boards and the bass on: a sub in the boot, two cones that jump, a glow under the sills. What it plays: g_music.js. It is placed without the lot's dice)
        const cz=z1-46, y=Y+2.2, c=0x6a2aa0;
        L.push({g:new T.BoxGeometry(21,9,46), m:bwM(bx,y+9.5,cz,1), c}, {g:new T.BoxGeometry(19,8,25), m:bwM(bx,y+18,cz-5,1), c:0x20202a}, {g:new T.BoxGeometry(19.4,1.4,21), m:bwM(bx,y+22.4,cz-5,1), c},
          {g:new T.BoxGeometry(19,1.2,11), m:bwM(bx,y+18.6,cz+14.5,1,1,1,-1.0,0,0), c}, {g:new T.BoxGeometry(18,7,8), m:bwM(bx,y+16.5,cz+18,1), c:0x141218},
          {g:new T.BoxGeometry(26,0.5,50), m:bwM(bx,y+0.3,cz,1), c:0xb050ff, w:6});
        hfBox(bx-12,bx+12,cz-24,cz+24,y+23,1);
        const sp=[]; for(const s of [-1,1]) sp.push({g:new T.CylinderGeometry(3,3,0.8,12), m:bwM(s*4.5,0,0,1,1,1,Math.PI/2,0,0), c:0x3c3c48}, {g:new T.CylinderGeometry(1.1,1.1,1.2,8), m:bwM(s*4.5,0,0,1,1,1,Math.PI/2,0,0), c:0xa8a8b8});
        const cone=solid(bwMerge(sp), 0xffffff, {key:'beatcone'}); cone.position.set(bx, y+16.5, cz+22.3); add(cone);
        W.beatCar=[bx, y+16, cz+22];
        W.anim.push(()=>{ if(Math.abs(camera.position.x-bx)>1200){ return; } const q=(W.t*140/120)%1, k=1+0.22*Math.exp(-q*7); cone.scale.set(k,k,1); }); }
      P_.box(L,x+hw-70,x+hw-30,Y,Y+40,z1-40,z1-14,0xe8e2d4,0); P_.box(L,x+hw-74,x+hw-26,Y+40,Y+44,z1-44,z1-10,0x3a3440,0);   // (the attendant's booth by the gate)
      // (the two light standards: drawn as things that cast their own shadow along the sun, onto the asphalt (gy), as the boardwalk's
      //  lamps do; a bird can perch on the lamp head)
      const LP=[]; for(const lx of [x-hw*0.5, x+hw*0.3]){ LP.push({x:lx, y:Y, z:z0+325, s:3, sy:150, sz:3, c:0x6a6a70, gy:Y+2.2}, {x:lx, y:Y+146, z:z0+325, s:18, sy:6, sz:6, c:0x3a3a40, gy:Y+2.2}); hfBox(lx-9,lx+9,z0+322,z0+328,Y+152,4); }
      batch(bwGeo('box'), LP, {key:'lpole'});
      for(let i=0;i<10;i++){ const wx=x+Rr(-hw+20,hw-20), wz=Rr(z0+20,z0+140); P_.box(L,wx-Rr(5,12),wx+Rr(5,12),Y+1,Y+Rr(3,7),wz-Rr(5,10),wz+Rr(5,10),Pk([0x6a8a3a,0x7a9a48,0x8a8a58]),0); }   // (weeds through the gravel)
      P_.box(L,x-hw*0.6,x-hw*0.1,Y,Y+14,z0+20,z0+110,0x8a8478,0); P_.box(L,x-hw*0.5,x-hw*0.25,Y+14,Y+22,z0+40,z0+90,0x9a9488,0);   // (what is left of the rubble)
    } else {
      P_.box(L,x-hw,x+hw,Y,Y+1.5,z0,z1,0x9a9070,0);
      for(let i=0;i<34;i++){ const wx=x+Rr(-hw+16,hw-16), wz=Rr(z0+20,z1-20), r=Rr(6,18); P_.box(L,wx-r,wx+r,Y+1,Y+Rr(6,22),wz-r*Rr(0.6,1.2),wz+r*Rr(0.6,1.2),Pk([0x6a8a3a,0x7a9a48,0x5a7a32,0x8a9a50]),0); }   // (weeds, waist high: forty years of them)
      for(let i=0;i<5;i++){ const tx=x+Rr(-hw+40,hw-40), tz=Rr(z0+60,z1-120), h=Rr(50,90); P_.box(L,tx-1.6,tx+1.6,Y,Y+h*0.6,tz-1.6,tz+1.6,0x5a4038,0); P_.sph(L,tx,Y+h*0.72,tz,h*0.28,0x5a8a42); }   // (and the trees of a vacant lot)
      P_.box(L,x-hw*0.3,x+hw*0.2,Y,Y+12,z0+90,z0+160,0x9a8a6a,0);   // (the old heap of fill, grown over)
    }
    if(o.gate){ fenceNow(L, x-hw, o.gate[0], z1+16, Y); fenceNow(L, o.gate[1], x+hw, z1+16, Y); } else fenceNow(L, x-hw, x+hw, z1+16, Y);   // (the way in, where there is one)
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
    if(o.banner) SIGN_ROWS.push({x:x-hw*(o.gate ? 0.42 : 0.25), y:Y+18, z:z1+17, w:Math.min(w*0.55,260), h:24, ry:0, slot:signSlot(o.banner[0],{bg:'#f6f2e8',fg:'#1d5f63',font:'Anton'}), bulbs:0});
    if(o.banner && o.banner[1]) SIGN_ROWS.push({x:x+hw*(o.gate ? 0.70 : 0.42), y:Y+18, z:z1+17, w:Math.min(w*0.3,140), h:24, ry:0, slot:signSlot(o.banner[1],{bg:'#e8303c',fg:'#ffffff',font:'Anton'}), bulbs:0});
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
    lotNow(-900, 460, {id:'gullLot', seed:0xAC2021, park:true, gate:[-866,-810], banner:['PRIME OCEANFRONT • AVAILABLE','PARK $20']});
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
    // the Osprey Towers were never built: the lot of 1987, its billboard still up, faded and peeling, and the weeds grown into trees
    lotNow(5600, 400, {id:'ospreyLot', seed:0xAC1989, board:['COMING SOON: OSPREY TOWERS','FOR SALE • OCEANFRONT • ALL OFFERS'], banner:['NO TRESPASSING']});
    // the north end: the tallest tower on the boards, its white ball on the roof behind (ARC-022, ARC-023: d2_details sphereNow)
    towerNow(6250, {id:'vic', name:'THE BEACON', w:300, pod:3, stone:0xe4e6ea, glass:0x8aa8c0, led:0xf6f6ff, frame:0xf0f2f6, sign:{fg:'#ffffff'}, topSign:true,
      towers:[{dx:-45, dz:70, w:210, d:190, n:38, crown:'box'}], extra:(L,x,zc,pod)=>sphereNow(L,x,zc,pod)});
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
    if(sub) hfHang(p.x-hw*0.75,p.x+hw*0.75,z-10,z-6,Y+135,Y+113,2);   // (the board hangs under the beam; below it a bird goes through)
    if(sub) SIGN_ROWS.push({x:p.x, y:Y+124, z:z-9, w:hw*1.5, h:22, ry:Math.PI, slot:signSlot(sub,{bg:'#ff4a8a',fg:'#ffffff',font:'Anton'}), bulbs:0});
  }
  function buildPiersNow(){
    if(Y87()) return buildPiers87();
    const Y=MAP.DECK_Y;
    // the Grand Pier: shops and restaurants under glass where the ballroom was; a beach bar where the horse dove
    { const p=PIER('grand'); pierArchNow(p,'SHOPS • DINING • BEACH BAR');
      const L=[], hw=120;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+120,560,1560,0x6ab4c0,5);
      L.push({g:new T.CylinderGeometry(hw+6,hw+6,1000,24,1,false,0,Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2), m:bwM(p.x,Y+120,1060,1,0.35,1), c:0xf2f2ee}); hfBox(p.x-hw,p.x+hw,560,1560,Y+164,1,true);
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
      { const G=B.map(b=>({x:b.x, y:b.y+50, z:b.z, s:b.s+6, sy:22, sz:b.sz+6, c:BW.WHITE})); batch(bwGeo('gable'), G, {key:'roof'}); hfDrawn([[bwGeo('gable'), G]], true); }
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
    const A=MAP, Y=A.TOWN_Y;
    // (the cars themselves, by year, are made in d3_street: 1987's long square sedans and wagons, today's sedans and SUVs)
    W.cars=[]; for(let i=0;i<56;i++){ const av=PICK([A.PACIFIC,A.ATLANTIC,A.ATLANTIC,A.ARCTIC]), dir=rnd()<0.5?1:-1; W.cars.push({av, off:(rnd()<0.5?16.5:48.5), z:av, x0:R1(A.X0+1000, A.INLET_X-3000), L:R1(1400,4200), sp:R1(50,85), ph:rnd(), dir,
      c:PICK(Y87() ? [0x8a5a3a,0xc8b48a,0x6a1a2a,0xf4f4f2,0x1a1a20,0x2a4a8a,0xa8a8a0,0x3a5a3a,0xb8783a,0x7a2a4a] : [0xf4f4f2,0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0x1a1a20,0xc8202a,0x2a5ab8,0x3a4a5a,0xe8e0d0])}); }   // (1987: wood-brown, tan, maroon, two-tone)
    W.cars.push(...sideCars(20,Y87() ? [0x8a5a3a,0xc8b48a,0x6a1a2a,0xf4f4f2,0x1a1a20,0x2a4a8a] : [0xf4f4f2,0xc8ccd2,0x9aa0a8,0x1a1a20,0xc8202a,0x2a5ab8],44,64,19)); W.cars.forEach((c,i)=>{ c.i=i; driveStart(c,52); });
    const CG=carsNow(true), KEYS=['carnow','carnow-b','carnow-c'];
    W.cars.forEach((c,i)=>{ const h=Math.abs(Math.sin(i*12.9898+4.1)*43758.5453)%1; c.k=Y87() ? (h<0.55?0:h<0.75?1:2) : (h<0.46?0:h<0.82?1:2); });
    W.carTop=CG.map(g=>{ g.computeBoundingBox(); return g.boundingBox.max.y; });   // (how high each kind's roof is: Vinny can ride on it, g_perch.js)
    W.carBs=CG.map((g,k)=>{ const L=W.cars.filter(c=>c.k===k); L.forEach((c,j)=>c.j=j); return L.length ? batch(g, L.map(c=>({x:0,y:Y,z:c.z,s:1,c:c.c})), Object.assign({key:KEYS[k], noCull:true, noChunk:true}, CAR_PAINT)) : null; });
    W.jitneys=[]; for(let i=0;i<10;i++){ const dir=i%2?1:-1; W.jitneys.push({av:A.PACIFIC, off:48, z:A.PACIFIC, x0:A.X0+1400, L:A.INLET_X-A.X0-2400, sp:R1(55,72), ph:i/10, dir, j:i}); }
    W.jitB=batch(jitneyGeo(), W.jitneys.map(()=>({x:0,y:Y,z:A.PACIFIC,s:1,c:0x9ad8f4})), Object.assign({key:'jitney', noCull:true, noChunk:true}, CAR_PAINT));
    W.jitneys.forEach((c,i)=>{ c.i=100+i; driveStart(c,62); });
    W.anim.push(dt=>{ drive([W.cars,W.jitneys], dt, W.t); const d=new T.Object3D(), go=(list, bob)=>{ list.forEach((c,i)=>{ const B=list===W.jitneys ? W.jitB : W.carBs[c.k]; if(!B) return;
        d.position.set(c.px, MAP.TOWN_Y+(c.v>3 ? Math.abs(Math.sin(W.t*9+i))*bob : 0), c.pz); d.rotation.set(0,c.ry,0); d.updateMatrix(); B.m.setMatrixAt(c.j,d.matrix); }); };
      go(W.cars, 0.3); go(W.jitneys, 0.5); for(const B of W.carBs.concat([W.jitB])) if(B) B.m.instanceMatrix.needsUpdate=true; });
    // the banner plane: a little white monoplane, towing the crab legs up and down the beach
    { const g=new T.Group(); add(g);
      const pl=solid(bwMerge([{g:new T.BoxGeometry(7,8,34), m:bwM(0,0,0,1), c:0xf6f6f2}, {g:new T.BoxGeometry(72,1.6,10), m:bwM(0,5,2,1), c:0xf6f6f2}, {g:new T.BoxGeometry(7.2,1.6,34.2), m:bwM(0,-1,0,1), c:0xd8303c},
        {g:new T.BoxGeometry(22,1.2,7), m:bwM(0,1,-16,1), c:0xf6f6f2}, {g:new T.BoxGeometry(1.2,11,8), m:bwM(0,6,-16,1), c:0xd8303c}, {g:new T.BoxGeometry(6,4,10), m:bwM(0,5,6,1), c:0x485060},
        {g:new T.CylinderGeometry(0.8,0.8,9,6), m:bwM(-6,-6,3,1), c:0x3a3440}, {g:new T.CylinderGeometry(0.8,0.8,9,6), m:bwM(6,-6,3,1), c:0x3a3440}, {g:new T.SphereGeometry(3.6,10,8), m:bwM(0,0,18,1), c:0x3a3440}]), 0xffffff, {});
      g.add(pl);
      const prop=new T.Mesh(new T.CircleGeometry(10,18), new T.MeshBasicMaterial({color:0xd8d0c0, transparent:true, opacity:0.35, side:T.DoubleSide})); prop.position.set(0,0,22); g.add(prop);
      const bt=tex('banner-'+W.era,1024,128,(c,w,h)=>{ c.fillStyle='#ffffff'; c.fillRect(0,0,w,h); c.strokeStyle='#141016'; c.lineWidth=6; c.strokeRect(3,3,w-6,h-6); c.fillStyle='#d8303c'; c.font='400 76px "Anton", Impact, sans-serif'; c.textAlign='center'; c.textBaseline='middle'; c.fillText(Y87() ? 'ALL-YOU-CAN-EAT BUFFET • $7.95' : 'ALL-YOU-CAN-EAT CRAB LEGS • $29.99', w/2, h/2+4); }, {clamp:true});
      const bn=new T.Mesh(new T.PlaneGeometry(260,32,16,1), mat({key:'bannerw', map:bt, cel:false, side:T.DoubleSide, vdecl:'', vtx:'bp.x+=sin(uT*7.0+bp.z*0.05)*3.0*smoothstep(0.0,260.0,-bp.z);'}));
      bn.geometry.rotateY(Math.PI/2); bn.geometry.translate(0,-6,-190); g.add(bn);
      const rope=new T.Mesh(new T.BoxGeometry(0.6,0.6,60), mat({color:0x3a3440})); rope.position.set(0,-3,-50); g.add(rope);
      W.plane={g, prop, t:0}; }
    // the cruise ship offshore; sailboats; jet skis buzzing outside the surf
    { const L=[]; const H=new T.Group(); add(H); W.noHF=true;
      P_.box(L,-560,560,-30,70,-70,70,0xf6f6f2,4); P_.box(L,-562,562,-30,-4,-72,72,0x1c2448,0);
      P_.box(L,-480,500,70,130,-64,64,0xf6f6f2,1); P_.box(L,-420,440,130,190,-58,58,0xf6f6f2,1); P_.box(L,-340,360,190,240,-50,50,0xf6f6f2,1);
      P_.box(L,-200,260,240,262,-40,40,0x2a8ad8,0); P_.cyl(L,-260,240,0,24,70,0x1c2448,0,14); P_.cyl(L,-260,310,0,25,10,0xd8303c,0,14);
      const ship=winMesh(L,{name:'acw-cruise'}); W.noHF=false; W.root.remove(ship); H.add(ship); H.position.set(9000,0,6600); W.cruise={g:H, x:9000}; if(Y87()) H.visible=false;   // (no cruise ships off the beach in 1987)
      const sb=[]; W.sails=[]; for(let i=0;i<12;i++){ const s={x:R1(MAP.X0,MAP.X1), z:R1(2200,4800), a:rnd()*6, r:R1(200,600), w:R1(0.02,0.05)*(rnd()<0.5?1:-1), c:PICK([BW.WHITE,0xf6f6f2,0xff7ab0,0x6ac8f0])}; W.sails.push(s); }
      const sg=bwMerge([{g:new T.BoxGeometry(14,8,46), m:bwM(0,2,0,1), c:0xf6f6f2}, {g:new T.CylinderGeometry(1,1,70,6), m:bwM(0,40,2,1), c:0xc8ccd2}, {g:new T.ConeGeometry(18,62,3), m:bwM(0,40,-6,0.15,1,1,0,Math.PI/2,0), c:0xffffff}]);
      W.sailB=batch(sg, W.sails.map(s=>({x:s.x,y:0,z:s.z,s:1,c:s.c})), {key:'sailnow', noCull:true, noChunk:true});
      const jg=bwMerge([{g:new T.BoxGeometry(6,3,15), m:bwM(0,2,0,1), c:0xffffff}, {g:new T.BoxGeometry(4,4,5), m:bwM(0,6,-1,1), c:0x2a2a32}, {g:new T.SphereGeometry(1.8,8,6), m:bwM(0,10,-1,1), c:0xf0c8a0}]);
      W.jets=[-5200,-3800,-400,2500,5100,6000].map(cx=>({cx, cz:R1(1650,2250), r:R1(120,240), w:R1(0.5,0.85)*(rnd()<0.5?1:-1), a:rnd()*6, c:PICK([0xff4a8a,0xf8d030,0x2fc0a0,0xe8303c,0x2a8ad8])}));
      W.jetB=batch(jg, W.jets.map(j=>({x:j.cx,y:0,z:j.cz,s:1,c:j.c})), {key:'jetski', noCull:true, noChunk:true});
      W.anim.push(dt=>{ const C=W.cruise; C.x-=dt*26; if(C.x<-14000) C.x=14000; C.g.position.x=C.x; C.g.position.y=Math.sin(W.t*0.35)*1.2;
        const d=new T.Object3D(); W.sails.forEach((s,i)=>{ s.a+=s.w*dt; const x=s.x+Math.cos(s.a)*s.r, z=s.z+Math.sin(s.a)*s.r; d.position.set(x, Math.sin(W.t+i)*1.5, z); d.rotation.set(Math.sin(W.t*0.8+i)*0.05,-s.a+(s.w>0?0:Math.PI),Math.sin(W.t*0.6+i)*0.08); d.updateMatrix(); W.sailB.m.setMatrixAt(i,d.matrix); s.px=x; s.pz=z; });
        W.sailB.m.instanceMatrix.needsUpdate=true;
        if(!TODAY()) W.jets.forEach((j,i)=>{ j.a+=j.w*dt; const x=j.cx+Math.cos(j.a)*j.r*1.6, z=j.cz+Math.sin(j.a)*j.r; d.position.set(x, 1+Math.abs(Math.sin(W.t*6+i))*1.6, z); d.rotation.set(0,-j.a+(j.w>0?0:Math.PI),(j.w>0?-0.35:0.35)); d.updateMatrix(); W.jetB.m.setMatrixAt(i,d.matrix); j.px=x; j.pz=z;
          if(Math.random()<dt*10) emit(x, 2, z, {color:0xeaf6ff, vx:(Math.random()-0.5)*20, vy:14+Math.random()*12, vz:(Math.random()-0.5)*20, life:0.7, s0:5, s1:1, op:0.7, grav:40}); });
        W.jetB.m.instanceMatrix.needsUpdate=true; }); }
    // gulls wheeling over the piers, as ever
    { const fl=[]; W.flock=[]; for(let i=0;i<48;i++){ const p=PICK(PIERS); W.flock.push({cx:p.x+R1(-400,400), cz:R1(600,2600), y:R1(220,700), r:R1(90,300), w:R1(0.3,0.7)*(rnd()<0.5?1:-1), a:rnd()*6}); fl.push({x:0,y:0,z:0,s:1,c:BW.WHITE}); }
      const fg=bwMerge([{g:new T.BoxGeometry(1,1,1), m:bwM(-6,1.6,0,12,1,4,0,0,0.3), c:BW.WHITE}, {g:new T.BoxGeometry(1,1,1), m:bwM(6,1.6,0,12,1,4,0,0,-0.3), c:BW.WHITE}, {g:new T.SphereGeometry(2,6,4), m:bwM(0,0,0,1,1,2.6), c:BW.WHITE}]);
      W.flockB=batch(fg, fl, {key:'flock', noCull:true, noChunk:true, inkW:0.6});
      W.anim.push(dt=>{ const d=new T.Object3D(); W.flock.forEach((f,i)=>{ f.a+=f.w*dt*0.6; d.position.set(f.cx+Math.cos(f.a)*f.r, f.y+Math.sin(W.t*0.5+i)*20, f.cz+Math.sin(f.a)*f.r); d.rotation.set(0,-f.a+(f.w>0?0:Math.PI),(f.w>0?-0.3:0.3)); d.scale.set(1,1+0.8*Math.sin(W.t*6+i*2),1); d.updateMatrix(); W.flockB.m.setMatrixAt(i,d.matrix); }); W.flockB.m.instanceMatrix.needsUpdate=true; }); }
  }

  // ---------- THE WINTER OF 2027: what is put away, what the plough left, and what the wind is blowing about ----------
  function buildWinter(){
    if(W.plane){ W.root.remove(W.plane.g); W.plane=null; W.planeAt=null; }   // (nobody to read a banner)
    for(const b of [W.sailB,W.jetB]) if(b) for(const m of [b.m,b.h,...(b.all||[])]) if(m) m.visible=false;
    const R=bwRnd(0x5A0E), A=MAP, heaps=[], X0=A.BW_X0, X1=A.BW_X1;
    // the ploughed heaps: along both edges of the boards, and at the kerbs of the avenues and the street corners
    const heap=(x,z,y,s)=>heaps.push({x, y:y-1, z, s:s*(0.8+0.5*R()), sy:s*(0.32+0.2*R()), sz:s*(0.55+0.25*R()), ry:(R()-0.5)*0.5, c:0xf3f6fd});
    for(let x=X0+120;x<X1-120;x+=70+R()*190){ const sea=R()<0.62, z=sea ? A.BW_Z1-9-R()*5 : A.BW_Z0+9+R()*5; if(sea && onPier(x,A.BW_Z1+5)) continue; if(Math.abs(x-PORT.x)<60 && sea) continue; heap(x,z,A.DECK_Y,15+13*R()); }
    for(const av of [A.PACIFIC,A.ATLANTIC]) for(let x=A.X0+1200;x<A.INLET_X-500;x+=120+R()*260){ const st=Math.abs((((x+A.STREET/2)%A.STREET)+A.STREET)%A.STREET-A.STREET/2); if(st<60) continue; heap(x, av+(R()<0.5?-1:1)*(A.AVE_W/2-3), A.TOWN_Y, 13+12*R()); }
    // a snowman somebody gave up on, by the ocean rail near the pipe: a traffic cone for a hat, one arm left, leaning
    const sx=612, sz=A.BW_Z1-26, sy=A.DECK_Y;
    const man=solid(bwMerge([{g:new T.SphereGeometry(8.6,14,10), m:bwM(0,6.6,0,1,0.92,1), c:0xf4f7fd}, {g:new T.SphereGeometry(6.2,14,10), m:bwM(1.4,17.2,0.4,1,0.94,1), c:0xf4f7fd}, {g:new T.SphereGeometry(4.6,14,10), m:bwM(3.2,25.6,0.8,1), c:0xf4f7fd},
      {g:new T.ConeGeometry(3.4,9,12), m:bwM(4.6,33.2,0.9,1,1,1,0,0,-0.2), c:0xf0702a}, {g:new T.BoxGeometry(9,1,9), m:bwM(3.9,29.4,0.9,1,1,1,0,0,-0.2), c:0xf0702a}, {g:new T.CylinderGeometry(2.5,2.8,1.8,12), m:bwM(4.6,33,0.9,1,1,1,0,0,-0.2), c:0xf6f6f2},
      {g:new T.SphereGeometry(0.75,6,5), m:bwM(1.7,26.6,-3.7,1), c:0x1a1a20}, {g:new T.SphereGeometry(0.75,6,5), m:bwM(4.7,26.4,-3.6,1), c:0x1a1a20}, {g:new T.ConeGeometry(0.8,4.6,6), m:bwM(3.2,25,-6.2,1,1,1,-1.4,0,0), c:0xe8742a},
      {g:new T.CylinderGeometry(0.4,0.6,13,5), m:bwM(-8.6,20.6,0,1,1,1,0,0,0.95), c:0x5a4030}, {g:new T.CylinderGeometry(0.3,0.4,4,5), m:bwM(-13.4,25.6,0,1,1,1,0,0,0.2), c:0x5a4030}]), 0xffffff, {key:'snowman'});
    man.position.set(sx,sy,sz); man.rotation.set(0,0.25,-0.09); add(man); hfDisc(sx+4,sz,5,sy+36,1); W.snowman={g:man, x:sx, z:sz};
    const hb=batch(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2), heaps, {key:'snowheap', ink:true, inkW:0.5, frag:`{ float k=bwN(vSW.xz*0.16+vSW.y*0.2); diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(0xa9adbd)}, smoothstep(0.55,0.8,k)*0.65); }`});
    // rubbish on the wind: bags, cups' lids, sheets of a paper, tumbling along the boards near whoever is looking
    const bags=[...Array(9)].map((_,i)=>({x:-300+i*70, z:20+R()*260, y:0, v:0, h:R()*6, k:0.7+0.6*R(), s:2.6+2.2*R(), c:[0xf6f6f2,0xf6f6f2,0xd8dce4,0xc8a070,0x9ab8d8][i%5]}));
    const bb=batch(new T.IcosahedronGeometry(1,0), bags.map(b=>({x:0,y:0,z:0,s:1,c:b.c})), {key:'windbag', noCull:true, noChunk:true, inkW:0.6});
    W.anim.push(dt=>{ const lie=WX.snow>0.2; man.visible=WX.snow>0.12; if(hb) for(const m of [hb.m,hb.h,...(hb.all||[])]) if(m) m.visible=lie;
      const c=camera.position, d=new T.Object3D(); bags.forEach((b,i)=>{ b.h+=dt*(2+3*WX.wind)*b.k; const gust=0.35+0.65*Math.max(0,Math.sin(W.t*0.31+i*1.9)); b.x+=dt*46*WX.wind*gust*b.k; b.z+=dt*7*Math.sin(b.h*0.6); b.z=clamp(b.z,8,A.BW_Z1-10);
        if(b.x>c.x+620) b.x-=1240; else if(b.x<c.x-620) b.x+=1240; b.y=A.DECK_Y+b.s*0.6+Math.abs(Math.sin(b.h))*9*gust*WX.wind; const on=b.x>X0 && b.x<X1;
        d.position.set(b.x, on ? b.y : -60, b.z); d.rotation.set(b.h*1.3,b.h*0.7,b.h); d.scale.set(b.s,b.s*0.7,b.s*0.9); d.updateMatrix(); if(bb) bb.m.setMatrixAt(i,d.matrix); if(bb && bb.h) bb.h.setMatrixAt(i,d.matrix); });
      if(bb){ bb.m.instanceMatrix.needsUpdate=true; if(bb.h) bb.h.instanceMatrix.needsUpdate=true; } }); }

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
    const pl=new T.Mesh(new T.PlaneGeometry(28,8), mat({key:'plaque', map:signTex('plaque','DON PELLICANO\nFRIEND OF THE BOARDS',{w:512,h:146,bg:'#6a4a2a',fg:'#f0d090',inner:'#c8a060'}), cel:false}));
    pl.position.set(x, y+8, z+15.2); add(pl);
    W.statue=[x, y+30, z];
  }

  // ---------- THE WAY THROUGH: an old drainpipe under the boardwalk's edge, and a light turning in it ----------
  // On the sand at the foot of the boards, a little way along from where the two of them start. Land beside it and walk in:
  // a bird has to crouch to get through. Inside, the light; out the other end, the same pipe in another year. From 1987 to the
  // winter of 2027, and never back.
  const PORT={ x:760, z:326 };   // (the mouth; the pipe runs back in under the boards)
  function buildPortal(){ if(!NOW()) return;   // (in 1927 and 1929 it is not there: the ways of those years are elsewhere, g9c_ways)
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
    // the plate that shuts it, in the winter of 2027: steel, bolted on, with a sign for anybody who needs telling
    const pl=new T.Group(); pl.add(solid(new T.CylinderGeometry(R+1.2,R+1.2,1.6,24).rotateX(Math.PI/2).translate(x,cy,mz+1.6), 0x8a8e96, {key:'pipeplate'}));
    for(let i=0;i<8;i++){ const a=i/8*6.2832; pl.add(solid(new T.SphereGeometry(0.9,8,6).translate(x+Math.cos(a)*(R-0.6),cy+Math.sin(a)*(R-0.6),mz+2.6), 0x5a5e66, {key:'pipeplate'})); }
    const sg=new T.Mesh(new T.PlaneGeometry(13,5.2), mat({key:'pipesign', cel:false, map:signTex('pipeoneway','ONE WAY',{w:512,h:205,bg:'#f0f0ea',fg:'#141016',inner:'#c8303a',font:'Anton'})})); sg.position.set(x+0.4,cy+0.8,mz+2.7); sg.rotation.z=-0.07; pl.add(sg); G.add(pl);
    W.portal={x, z:mz, y:sy, G, sw, col, glow, plate:pl, hintT:-99, puffT:0, humT:0, k:pipeOpen()?1:0, flash:0, offT:0};
    pipeLook(0); }
  // how the pipe looks: lit or dark, open or shut. (flash: it is lit for as long as they are coming out of it, whatever it is after)
  function pipeLook(dt){ const P=W.portal, st=pipeState(), on=(pipeOpen() || W.t<P.flash) ? 1 : 0; P.k+=(on-P.k)*(dt ? Math.min(1,dt*2.2) : 1);
    P.sw.visible=P.col.visible=P.glow.visible=P.k>0.03; P.sw.scale.set(P.k,P.k,1); P.sw.position.set(P.x*(1-P.k), (P.y+4)*(1-P.k), 0); P.plate.visible=st==='shut' && W.t>=P.flash;
  }
  const gateCount=()=>{ try{ return +localStorage.getItem('acw_gate')||0; }catch(_){ return 0; } };
  function portalTick(dt){
    const P=W.portal; if(!P) return; const t=W.t;
    pipeLook(dt); const open=pipeOpen(), lit=P.k>0.5;
    P.col.rotation.y+=dt*0.45; P.col.material.opacity=P.k*(0.07+0.3*W.night)*(0.8+0.2*Math.sin(t*2.1)); P.glow.material.opacity=P.k*(0.18+0.34*W.night)*(0.85+0.15*Math.sin(t*3.1));
    P.puffT-=dt; if(lit && P.puffT<=0){ P.puffT=0.16+Math.random()*0.12; const c=[0x6ff0e0,0xb080ff,0xffd870][Math.floor(Math.random()*3)];
      emit(P.x+(Math.random()-0.5)*12, P.y+6, P.z+2+Math.random()*8, {color:c, vx:(Math.random()-0.5)*8, vy:22+Math.random()*26, vz:4+Math.random()*6, life:1.6+Math.random()*1.2, s0:3.5, s1:0.5, op:0.9}); }
    if(GATE.ph || W.cover || !W.birds.length) return;
    const B=me(), r=B.r, dx=r.x-P.x, dz=r.z-P.z, d=Math.hypot(dx,dz);
    P.humT-=dt; if(open && P.humT<=0 && d<420){ P.humT=2.3; sfxHum(1-d/420); }
    // in he goes: on his own feet, into the mouth
    if(open && B.mode==='ground' && Math.abs(dx)<10 && r.z<P.z+7 && r.z>MAP.BW_Z1-2 && W.t>(GATE.coolT||0)){ gateStart(); return; }
    if(!open){ pipeOffTick(d); return; }
    if(B.mode==='air'){
      if(d<170 && r.y<P.y+240 && t-P.hintT>9){ P.hintT=t; hint(isTouch?'A light in the old pipe! Land on the sand beside it: Land':'A light in the old pipe! Land on the sand beside it: E'); }
      else if(!roadFound('now') && d<900 && t-P.hintT>30){ P.hintT=t; hint('What’s that glowing under the boardwalk?'); } }
    else if(d<120 && t-P.hintT>8){ P.hintT=t; hint(isTouch?'Walk into the pipe to crawl through: push the stick up':'Walk into the pipe to crawl through: W'); }
  }

  // the pipe in the winter: a plate over it, and it does not open from this side
  function pipeOffTick(d){ const Q=ROAD.seen; if(d>110 || birdsBusy() || me().mode!=='ground') return;
    if(pipeState()==='shut' && !Q.kick && Q.shut && roadFound()){ Q.kick=1; roadSave(); birdsSay(ROAD_SAY.pipeKick); } }

  // ---------- THE CRAWL: in he goes; the tunnel of light; the years go by; out the other end ----------
  const GATE={ ph:null, t:0, camK:0 };
  // The two of them on the way through (1 January 2027: "maybe have an animation of them going through the tunnels of time, so that
  // you can kill some time(pun) while it loads"). They are their own figures, photographed from behind through one wing beat each
  // (Tony's twelve pictures to a beat of .6 s, Vinny's sixteen to .85 s: NOTES, round thirty-nine) and shown as a sheet that the page
  // itself moves, a picture at a time: so they go on flying while the new year is being built, as the rings go on turning.
  const FLY={ t:'ac-people/fly-tony-126b5c67.webp', v:'ac-people/fly-vinny-4c594301.webp' };
  const flyKeys=(n,cols,rows)=>{ let k=''; for(let i=0;i<n;i++) k+=(100*i/n).toFixed(3)+'%{transform:translate('+(-100*(i%cols)/cols).toFixed(4)+'%,'+(-100*Math.floor(i/cols)/rows).toFixed(4)+'%);}'; return k; };
  function flyWarm(){ if(FLY.got) return; FLY.got=[FLY.t, FLY.v].map(u=>{ const im=new Image(); im.decoding='async'; im.src=u; return im; }); }   // (fetched once the town stands, so they are there the first time)
  const GATE_CSS=`
  #acw .gate{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#1a1438;opacity:0;transition:opacity .55s;pointer-events:none;overflow:hidden;}
  #acw .gate.on{opacity:1;pointer-events:auto;}
  #acw .gate s{position:absolute;left:50%;bottom:max(26px,env(safe-area-inset-bottom));width:min(46vw,300px);height:5px;margin-left:calc(min(46vw,300px)/-2);border-radius:99px;background:rgba(246,238,224,.16);overflow:hidden;text-decoration:none;}
  #acw .gate s u{position:absolute;inset:0;background:#f3e3c0;transform-origin:0 50%;transform:scaleX(.02);transition:transform .3s linear;text-decoration:none;}
  #acw .gate .tun{position:absolute;left:50%;top:50%;width:0;height:0;}
  #acw .gate .tun i{position:absolute;left:-60vmax;top:-60vmax;width:120vmax;height:120vmax;border-radius:50%;opacity:0;
    background:conic-gradient(#2fd0c0,#7a4ad8,#f0c050,#e8603c,#2fd0c0);
    -webkit-mask:radial-gradient(circle,transparent 55%,#000 57%,#000 64%,transparent 66%);mask:radial-gradient(circle,transparent 55%,#000 57%,#000 64%,transparent 66%);
    animation:acwTun 1.5s linear infinite;}
  #acw .gate .tun i:nth-child(2){animation-delay:-.3s;} #acw .gate .tun i:nth-child(3){animation-delay:-.6s;} #acw .gate .tun i:nth-child(4){animation-delay:-.9s;} #acw .gate .tun i:nth-child(5){animation-delay:-1.2s;}
  @keyframes acwTun{0%{transform:scale(.04) rotate(0deg);opacity:0;}20%{opacity:1;}100%{transform:scale(1.7) rotate(200deg);opacity:.85;}}
  #acw .gate .fly{position:relative;flex:none;width:84vmin;height:36vmin;margin:-5vmin 0 1vmin;display:none;pointer-events:none;}
  #acw .gate .fly::before{content:"";position:absolute;left:8%;right:8%;top:-22%;bottom:-22%;border-radius:50%;background:radial-gradient(closest-side,rgba(246,238,224,.30),rgba(47,208,192,.13) 52%,rgba(47,208,192,0) 78%);}
  #acw .gate.trip .fly{display:block;animation:acwFlyIn 1.7s cubic-bezier(.2,.7,.2,1) .8s both;}
  #acw .gate .fly i{position:absolute;overflow:hidden;}
  #acw .gate .fly i.t{left:41vmin;top:4.4vmin;width:38vmin;height:30.9vmin;animation:acwBobT 2.3s ease-in-out infinite alternate;}
  #acw .gate .fly i.v{left:7vmin;top:0;width:33vmin;height:26.8vmin;animation:acwBobV 1.7s ease-in-out -.6s infinite alternate;}
  #acw .gate .fly em{position:absolute;left:0;top:0;width:400%;will-change:transform;background:0 0/100% 100% no-repeat;}
  #acw .gate .fly i.t em{height:300%;background-image:url(${FLY.t});animation:acwFlyT .6s step-end infinite;}
  #acw .gate .fly i.v em{height:400%;background-image:url(${FLY.v});animation:acwFlyV .85s step-end -.3s infinite;}
  @keyframes acwFlyIn{0%{transform:translateY(46vmin) scale(1.9);opacity:0;}30%{opacity:1;}100%{transform:none;opacity:1;}}
  @keyframes acwBobT{0%{transform:translate(-1.2vmin,1.6vmin) rotate(-2.5deg);}100%{transform:translate(1.4vmin,-1.8vmin) rotate(2deg);}}
  @keyframes acwBobV{0%{transform:translate(1.6vmin,-1.4vmin) rotate(3deg);}100%{transform:translate(-1.2vmin,2.2vmin) rotate(-2.5deg);}}
  @keyframes acwFlyT{${flyKeys(12,4,3)}}
  @keyframes acwFlyV{${flyKeys(16,4,4)}}
  #acw .gate b{position:relative;font:400 clamp(46px,13vw,124px)/1 Monoton,"Bodoni Moda",serif;color:#f6eee0;text-shadow:0 0 18px #7a4ad8,0 0 42px #2fd0c0;}
  #acw .gate small{position:relative;margin-top:16px;font:italic 700 clamp(15px,2.6vw,20px)/1.3 "Bodoni Moda",serif;color:#f3e3c0;text-shadow:0 2px 0 #1a1438;}
  #acw.now .plate{background:#fdf7ee;} #acw.now .plate i{color:#c8306a;}
  `;
  function gateEl(){ let g=W.hud && W.hud.querySelector('.gate'); if(!g && W.hud){ g=document.createElement('div'); g.className='gate'; g.innerHTML='<div class="tun"><i></i><i></i><i></i><i></i><i></i></div><div class="fly"><i class="v"><em></em></i><i class="t"><em></em></i></div><b></b><small></small><s><u></u></s>'; W.hud.appendChild(g); } return g || {classList:{add(){},remove(){}}, querySelector:()=>({textContent:''})}; }
  function gateReset(){ GATE.ph=null; GATE.job=null; GATE.H=null; GATE.t=0; GATE.camK=0; GATE.coolT=0; const g=W.hud && W.hud.querySelector('.gate'); if(g) g.classList.remove('on'); }
  // via: 'pipe' (on the sand, in 1987), 'dump' (a hop over the side, in 2027: g7b_road), 'trunk' (1927), 'safe' (1929) or 'organ' (1932: all three g9c_ways).
  // Every way goes to one year and comes out in one place (WAY, g9c_ways); the mouth they go into, or come out of, is G.H (holeOf)
  const GATE_SAY={ pipe:'Crawling in... it goes the one way', dump:'Over the side... it smells, but it opens', trunk:'Into the trunk... mind the hangers', safe:'Into the safe... there’s room, it’s empty', organ:'Into the big pipe... it’s all wind in here' };
  function gateStart(via){
    const B=me(), O=mate(), g=gateEl(); g.classList.add('trip'); GATE.ph='in'; GATE.t=0; GATE.dim=false; GATE.from=W.era; GATE.via=via||'pipe'; GATE.to=WAY[W.era].to; GATE.H=GATE.via==='dump' ? null : holeOf(GATE.via); birdsReset(3); acSpeech.stop();
    B.landing=false; W.camFocus=null; GATE.o0=O ? [O.r.x, O.r.y, O.r.z] : null; GATE.b0=[B.r.x, B.r.y, B.r.z]; const known=roadFound(GATE.to), first=!ROAD.seen['go'+GATE.via];
    g.querySelector('b').textContent=eraKnown(GATE.from); g.querySelector('small').textContent=GATE_SAY[GATE.via];
    if(W.au) sfxGate(); if(GATE.via==='dump') ROAD.dump=1; if(GATE.via==='organ') sfxOrgan(1);
    if(first){ ROAD.seen['go'+GATE.via]=1; roadSave(); birdsSay(ROAD_SAY[GATE.via+'In']); return; }
    say(B, FRESH.pick(PIPE_SAY[known ? GATE.to : 'dark'][B.gull?'g':'v']), 2);
  }
  // a bird, set down s out of the mouth M and u to its side: on its floor, crouched by k, walking or not
  function crawlSet(B, M, s, u, hd, k, moving){ const r=B.r, sn=Math.sin(M.hd), c=Math.cos(M.hd);
    r.x=M.x+s*sn+u*c; r.z=M.z+s*c-u*sn; r.head=hd; B.crawl=M.up ? 0 : k; r.y=M.y+HOVER_H-(M.up ? 0 : 1.6*k); r.surfY=M.y; B.g=M.y; B.gk=M.gk; B.mode='ground'; B.v=moving?22:0; B.vy=0;
    r.air=false; r._flyOwn=false; r.glide=0; r.stoop=0; r.spd=moving?22:0; r.vy=0; r._bank=0; if(B.o) B.o.visible=!(M.hide && s<-M.hide); }
  function gateDrive(dt, B, O){
    const G=GATE, g=gateEl(); G.t+=dt;
    if(G.via==='dump' && (G.ph==='in' || G.ph==='settle' || G.ph==='out')) return dumpDrive(dt, B, O, g);
    const M=G.H;
    if(G.ph==='in'){
      const r=B.r, inn=M.hd+Math.PI, hd=wrapA(r.head+clamp(wrapA(inn-r.head),-1,1)*6*dt), l=holeLocal(M, r.x, r.z), s=l[0]-24*dt, u=l[1]*(1-Math.min(1,5*dt));
      crawlSet(B, M, s, u, hd, Math.min(1,(B.crawl||0)+dt*3), true);
      if(O){ const o0=G.o0, e=Math.min(1,G.t/0.8), ee=e*e*(3-2*e), q=holeLocal(M, o0[0], o0[2]), qs=q[0], qu=q[1], ts=s+22;
        if(e<1){ crawlSet(O, M, lerp(qs,ts,ee), lerp(qu,0,ee), Math.atan2(M.x-o0[0], M.z-o0[2]), 0, true); O.r.y=lerp(o0[1], M.y+HOVER_H, ee)+Math.sin(ee*Math.PI)*18; O.r.air=true; O.r._flyOwn=true; O.r.flyLaunch='flap'; if(!(O.flapT>0)){ flap(O,0.8); O.flapT=0.22; } O.flapT-=dt; }
        else crawlSet(O, M, Math.min(holeLocal(M, O.r.x, O.r.z)[0], ts), 0, inn, Math.min(1,(O.crawl||0)+dt*3), true); }
      if(G.t>0.75 && !G.dim){ G.dim=true; g.classList.add('on'); }
      if(G.t>1.5){ G.ph='count'; G.t=0; }
    }
    else if(G.ph==='count'){
      const k=sm(0,1,G.t/1.6), y0=eraYear(G.from), y1=eraYear(G.to), known=roadFound(G.to), say_=BT.play && BT.play.i>=0 && BT.play.lines[BT.play.i];   // (a year they have not been to is not told: the numbers run, and are lost)
      g.querySelector('b').textContent=!known && k>0.45 ? '? ? ?' : String(Math.round(lerp(y0,y1,k)));
      if(say_) g.querySelector('small').textContent=say_[1];
      if(G.job){ if(G.via==='dump' && DUMP.at) dumpIn(B, O); else if(G.H) gateIn(G.H, B, O); G.camK=1; return false; }   // (the new year stands: one whole picture of it, from where they come out, before its materials are shown: travelStep)
      if(G.t>1.75 && !(BT.play && G.t<7)){ travelStart(G.to); return true; }
    }
    else if(G.ph==='settle'){ G.n++; gateIn(M, B, O); if(G.n>=3){ G.ph='out'; G.t=0; g.classList.remove('on'); if(G.via!=='pipe' && W.au) (G.via==='organ' ? sfxOrgan(0.8) : sfxBin(0.6)); } }
    else if(G.ph==='out'){
      const lz=M.s0[0]+Math.min(G.t,2.1)*28, oz=M.s0[1]+Math.min(Math.max(0,G.t-0.25)*30,72), side=s=>sm(8,28,s)*24, u0=M.u0||[0,0], out=Math.PI+M.hd;
      crawlSet(B, M, lz, u0[0]*(1-sm(-4,10,lz))-side(lz), M.hd+Math.PI*sm(2.1,2.7,G.t), 1-sm(0,12,lz), G.t<2.1); if(O) crawlSet(O, M, oz, u0[1]*(1-sm(-4,10,oz))+side(oz)*0.8, M.hd+Math.PI*sm(2.4,2.95,G.t), 1-sm(0,12,oz), G.t<2.65);
      if(G.t>3.0){ G.ph=null; GATE.coolT=W.t+5; for(const Q of W.birds){ Q.crawl=0; if(Q.o) Q.o.visible=true; birdPlace(Q, Q.r.x, Q.r.z, out); }
        const told=wayArrived(G.via); if(roadArrive()) return; toast(...eraToast());
        const k=Y87() ? 'in87' : TODAY() ? 'inNow' : Y32() ? 'in32' : Y29() ? (CRASH() ? 'in29' : 'inbm') : 'in27'; if(!told) setTimeout(()=>{ if(W.on && me() && !birdsBusy()) say(me(), birdOne(me(),k), 3.2); }, 2500);
        timeArrive(); haulArrive(); if(W.au) sfxChime(); }
    }
    return false;
  }
  function gateIn(M, B, O){ crawlSet(B, M, M.s0[0], M.u0 ? M.u0[0] : 0, M.hd, 1, false); if(O) crawlSet(O, M, M.s0[1], M.u0 ? M.u0[1] : 0, M.hd, 1, false); }
  // the camera, while he crawls: down on the sand, looking at the mouth of the pipe
  const _gp=new T.Vector3(), _gl=new T.Vector3(), _gs=new T.Vector3(), _gt=new T.Vector3();
  function gateCam(dt){
    const G=GATE; const want=(G.ph==='in' || G.ph==='count' || G.ph==='settle' || (G.ph==='out' && G.t<2.2)) ? 1 : 0;
    G.camK+=(want-G.camK)*Math.min(1,(want>G.camK?3.2:1.4)*dt); if(G.ph==='settle' || (G.ph==='out' && G.t<0.1)) G.camK=1;
    const k=G.camK; if(k<0.002){ if(!G.ph) G.via=null; return; } const kk=k*k*(3-2*k);
    if(G.via==='dump' && DUMP.at){ const D=DUMP.at; _gs.set(D[0]+DUMP.cam[0], D[1]+DUMP.cam[1], D[2]+DUMP.cam[2]); _gt.set(D[0], D[1]+14, D[2]); }
    else if(G.H){ const M=G.H, sn=Math.sin(M.hd), c=Math.cos(M.hd), [cu,cy,cs]=M.cam; _gs.set(M.x+cs*sn+cu*c, M.y+cy, M.z+cs*c-cu*sn); _gt.set(M.x-6*sn, M.y+10, M.z-6*c); }
    _gp.copy(camera.position).lerp(_gs, kk); _gl.copy(_cT).lerp(_gt, kk); camera.position.copy(_gp); camera.lookAt(_gl);
  }
  // the other year: the world taken down and built again; the two of them put in the pipe, facing out
  function eraDown(to){
    acFocus.reset();
    if(W.root){ scene.remove(W.root); try{ disposeObject(W.root); }catch(e){ console.warn('acw dispose', e); } W.root=null; }
    for(const t of Object.values(W.tex).concat(W.d5tex||[])) try{ t.dispose(); }catch(_){}
    W.d5tex=[];
    W.era=to || ROAD_HOME; ROAD.at=W.era; roadSave(); }
  function eraUp(keep){
    W.fresh=false; scene.add(W.root); flyWarm();
    W.me=keep<W.birds.length?keep:0; W.cam.init=false; W.cam.dyaw=0; W.cam.dpitch=0;
    hudEra(); hudWho(); hudSights(); hudHaul(); hudJob(true); donJournal(); timeHud(); }
  function eraBuild(to, fresh){ const keep=W.me; eraDown(to); W.fresh=!!fresh; build(); eraUp(keep); }
  // Through one of the ways, the new year is built a slice to a picture behind the travel screen, whose rings go on turning
  // (they are the page's own animation, and do not wait for the building). It was built in one go, and the page stood still
  // for seconds: "I think the load is too heavy all at once in each initial time/world level" (the steward, 31 December 2026).
  // Then one whole picture of the new year from where they come out, with nothing shown; then its materials a tenth to a
  // picture, as at the start (h_tail.js loadWarm), so the first sight of it does not stand still either; and then out they come.
  const TRAVEL_MS=28;   // (the building's share of a picture)
  function travelStart(to){ const G=GATE, keep=W.me; mkLeave(to); eraDown(to); W.fresh=CAL_FRESH.has(to); W.built=false;
    G.job={to, keep, run:buildRun(), st:'build', t0:performance.now(), warm:null, wi:0, hum:0}; gateBar(0); }
  function travelLand(J){ const to=J.to; eraUp(J.keep); travelDone(to); }
  function travelDone(to){
    if(to==='1987' || to==='now') acScore.cue(to==='now' ? 'back' : 'home');   // (coming home, or back to where they first heard it: g_score.js)
    if(CAL_FRESH.has(to)) W.hour=CAL_COME[to]||W.hour;   // (1929, 1932 and 1987 begin again at their first day)
    const B=me(), O=mate(); if(GATE.via==='dump' && DUMP.at) dumpIn(B, O); else { GATE.H=holeOf(GATE.via, true); gateIn(GATE.H, B, O); if(GATE.via==='pipe' && W.portal){ W.portal.flash=W.t+4.2; W.portal.k=1; pipeLook(0); } }
    if(W.portal) W.portal.hintT=W.t+9;
    for(const id of {pipe:['yportal','nportal'], dump:['nray'], trunk:['trunk'], organ:['organ','ybooth'], safe:['safe']}[GATE.via]||[]) W.sights[id]=W.t; try{ localStorage.setItem('acw_sights', JSON.stringify(Object.keys(W.sights))); localStorage.setItem('acw_gate', String(gateCount()+1)); }catch(_){}
    hudSights();
  }
  // each picture while it lasts: true while the year is being built, and nothing else in the town moves
  function travelStep(){ const G=GATE, J=G.job;
    if(J.st==='build'){ let up=false;
      try{ up=J.run.step(TRAVEL_MS); if(up) travelLand(J); }
      catch(e){ console.error('acw travel', e);   // (should a piece of it fail: once more, in one go; and if that fails too, it is reported as a failed start is, and the card comes up: not the rings for ever)
        try{ eraBuild(J.to, CAL_FRESH.has(J.to)); travelDone(J.to); up=true; }catch(e2){ console.error('acw travel', e2); try{ fault && fault('world', e2); }catch(_){} G.job=null; gateReset(); W.last=performance.now()/1000; if(W.solo && W.built) coverShow(); else exit(); return true; } }
      gateBar(.86*J.run.at); { const n=performance.now(); if(n>J.hum){ J.hum=n+1900; try{ if(W.au) sfxHum(.8); }catch(_){} } }   // (the way hums for as long as it lasts)
      if(!up) return true;
      J.st='warm'; J.warm=warmHide(); W.stats.travelMs=Math.round(performance.now()-J.t0); W.stats.travelSteps=J.run.steps; W.last=performance.now()/1000; return false; }   // (this one picture is drawn whole)
    const A=J.warm, per=Math.max(1, Math.ceil(A.length/10)); for(let k=0;k<per && J.wi<A.length;k++,J.wi++){ const a=A[J.wi]; for(let j=0;j<a.length;j+=2) a[j].layers.mask=a[j+1]; }
    gateBar(.86+.14*J.wi/Math.max(1,A.length));
    if(J.wi>=A.length){ G.job=null; G.ph='settle'; G.n=0; }
    return false; }   // (and each of these pictures is drawn, with what is shown so far: that is the point of it)
  // everything in the picture put out of sight, by its material: what travelStep shows again, a tenth at a time
  function warmHide(){ const by=new Map(); try{ scene.traverse(o=>{ if(!(o.isMesh||o.isLine||o.isPoints||o.isSprite) || !o.layers.mask) return; const m=Array.isArray(o.material) ? o.material[0] : o.material, k=m ? m.uuid : ''; let a=by.get(k); if(!a){ a=[]; by.set(k,a); } a.push(o,o.layers.mask); o.layers.mask=0; }); }catch(_){} return [...by.values()]; }
  function gateBar(f){ const u=W.hud && W.hud.querySelector('.gate u'); if(u) u.style.transform='scaleX('+Math.max(.02,Math.min(1,f)).toFixed(3)+')'; }
  // the HUD follows the year: its plate, the journal's heading, the Don's line and section only in his own time
  function hudEra(){ if(!W.hud) return; const now=NOW(), y87=Y87();
    W.hud.classList.toggle('now', now); W.hud.classList.toggle('y87', y87); W.hud.classList.toggle('y29', LATER());
    const pi=W.hud.querySelector('.plate i'); if(pi) pi.textContent=roadFound() ? 'on the wing, '+ERA_WHEN[W.era] : 'on the wing, somewhere';
    const h3=W.hud.querySelector('.journal h3'); if(h3) h3.textContent=roadFound() ? 'Sights in '+eraName(W.era) : 'Sights';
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
    const NOWB=Y87() ? NOWB87 : NOWB_TODAY, spb=60/NOWB.BPM; if(A.bnext<actx.currentTime-0.5) A.bnext=actx.currentTime+0.05;
    while(A.bnext<actx.currentTime+0.25){ const t=A.bnext, st=A.bstep, half=st%2, beat=Math.floor(st/2)%4, bar=Math.floor(st/8)%4, D=A.beat, ch=NOWB.PROG[bar];
      if(!half){ note(D,'sine',150,t,0.24,0.42,{slide:45}); if(beat%2===1) hit(D,t,0.16,0.12,1700,'bandpass');
        note(D,'triangle',hz(NOWB.ROOT[bar]-24),t,spb*0.42,0.2); }
      else { hit(D,t,0.05,0.04,7000); note(D,'triangle',hz(NOWB.ROOT[bar]-12),t,spb*0.3,0.07); }
      if(st%8===0) for(const s of ch) note(D,'triangle',hz(s),t,spb*3.7,0.028,{att:0.12});
      note(D,'square',hz(ch[(st>>1)%3]+12+(bar===3&&half?2:0)),t,spb*0.32,0.012);
      A.bnext+=spb/2; A.bstep++; }
  }
