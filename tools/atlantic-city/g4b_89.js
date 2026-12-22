  // ---------- ATLANTIC CITY, 1989: the casino boom, through the middle pipe in the Junction ----------
  // Gambling came in by a vote in 1976 and the first casino opened in 1978; by 1989 casinos stand all along the boards, and
  // the biggest yet, all onion domes and minarets, is about to open (here it is the Sultana Palace, the game's own). Land on
  // the boards is worth a fortune: speculators sit on empty lots behind a fence and a billboard promising a casino, and the
  // casino men pay anything for a lot in their way (Walter Finch passes their offers on: g5_time). The people wear the
  // eighties, neon and big hair and acid-wash, with a camera on a strap and no telephone in anybody's hand. The world is the
  // modern one (NOW), built with its own differences where Y89() asks. Every name on every sign is the game's own.
  const SHOPS_89=(()=>{ const P=[{bg:'#ff3aa0',fg:'#ffffff'},{bg:'#141016',fg:'#30e8e0'},{bg:'#30c8d8',fg:'#141016'},{bg:'#f8e040',fg:'#7a2ad8'},{bg:'#ffffff',fg:'#ff3aa0'},{bg:'#7a2ad8',fg:'#f8e040'},{bg:'#141016',fg:'#ff70c0'},{bg:'#ff7a3a',fg:'#ffffff'}];
    return ['AIRBRUSHED T-SHIRTS','PIZZA BY THE SLICE','SALT WATER TAFFY','FROZEN YOGURT','VIDEO ARCADE','SUNGLASSES','FUNNEL CAKES','CHEESESTEAKS','GIFT SHOP','PSYCHIC • TAROT','FUDGE','ICE CREAM',
      'HOT DOGS','LEMONADE','CASH FOR GOLD','ROLL-A-BALL','1-HOUR PHOTO','CASINO BUS TICKETS','POSTCARDS','SOUVENIRS','FRESH-CUT FRIES','RECORDS • TAPES','RADIOS • TAPE PLAYERS','SURF SHOP',
      'ROLLING CHAIRS','PINBALL','MINI GOLF','CHECK CASHING','NEON • POSTERS','DISCOUNT SHOES','SOFT PRETZELS','BINGO'].map((t,i)=>[t, Object.assign({font:'Anton'}, P[(i*3)%P.length])]); })();

  // ---------- what they say in 1989 ----------
  const LINES_89={
    tony:['Look at the gull! He wants your fries!','Get the camera, hon, the seagull’s posing!','Is that gull wearing sunglasses? Totally rad.','Don’t feed it, Kevin!','That gull’s got more gold chains than my brother.','He’s eyeing your pizza, babe.','Somebody get the camcorder!','He took my funnel cake!'],
    vinny:['A crow in a scarf? This town, I swear.','He’s looking at my bucket of quarters!','Crows remember faces, you know.','Mind your earrings, he likes shiny stuff.','Hey, crow! Say cheese!','Most stylish crow I ever saw.','Is that crow giving me the eye?'],
    bw:['Where’d we park the bus?','I’m down to my last roll of quarters.','Meet you at the buffet at six.','The Sultana opens this summer! Domes and everything!','Did you set the VCR?','Free roll of quarters with the bus ticket!','I won forty dollars on the slots!','My feet are killing me.','Taffy for Grandma, don’t forget.','Two-for-one T-shirts!','Did you put on suntan oil?','Fries! Get your fries!','Hold my wine cooler.','Who’s got the boom box?','They’re paying millions for a lot on the boards now. Millions!','My uncle could have bought on the boards for nothing.'],
    rail:['Look, dolphins!','Smell that sea air!','See the ship on the pier? It’s a mall!','The ocean’s so loud.'],
    beach:['Who has the suntan oil?','Keep the gulls off the cooler!','Turn up the radio!','I buried the car keys. Again.','Is the water cold?','Frisbee! Heads up!'],
    surf:['It’s freezing!','Wave!','Boogie board race!','Whoa!','Here comes a big one!'],
    shore:['Look, a crab!','Shells!','Watch out for jellyfish!'],
    pier:['The wheel! Let’s go up!','I won a stuffed banana!','Hold my lemonade.','Let’s eat in the ship. They got a food court.'],
    stand:['What a crowd!'],
    angler:['Not a bite all morning.','Bluefish running yet?','Hey! Beak off the bait, bird!','Shh. You’ll spook ’em.'],
    guard:['Swim near the stand!','Red flag, out of the water!','Everybody out by five!'],
    town:['Jitney’s here!','A buck to the other end of town?','Is this the bus to the casino?','Green light, let’s go!','Look at all the empty lots.'],
    chair:['Faster, buddy!','My grandma rode in one of these!','To the Sultana, please. We wanna see the domes.'],
    bench:['Taking a break.','My feet!','Nice day, huh, bird?'],
    night:['Look at the neon!','Let’s hit the casino!','The searchlights! Over at the Sultana!','Who’s in the showroom tonight?','Fireworks tonight!'],
    tonySelf:['Vin, everybody’s carryin’ a bucket of quarters!','Sixty years and still fries. Beautiful.','The Gull’s a casino now! Told ya. Class.','Look at the hair on these people. Look at it!','Them domes, Vin. The Sultana went big.'],
    vinnySelf:['Shiny stuff everywhere, Tony. Quarters by the bucket!','Every lot on these boards is worth a fortune now.','Gold glass, Tony. Gold glass!','Nobody wears a hat no more. They wear hair.','The Pelican’s still standing. The Don’d be proud.'] };

  // ---------- the sights in 1989 ----------
  const SIGHTS_89=[
    {id:'yportal', name:'The Pipe Under the Boards', test:()=>false, note:'The same old pipe, sixty-odd years on. Crawl in, and it’s the Junction again.'},
    SIGHT_JN,
    {id:'ysultana', name:'The Sultana Palace Opens', at:hotelAt('sultana',160), r:460, note:'Onion domes and minarets, the biggest casino on the boards. It opens this summer, and the whole town wants a ticket.'},
    {id:'ysearch', name:'Searchlights over the Domes', test:B=>W.night>0.6 && W.searchAt && Math.hypot(W.searchAt[0]-B.r.x, W.searchAt[2]-B.r.z)<1100 && B.r.y>260, note:'Two great beams sweep the sky over the Sultana every night of the opening.'},
    {id:'ygull', name:'The Golden Gull Casino', at:hotelAt('gull',150), r:420, note:'Tony’s hotel is a casino now: twenty-odd floors of gold mirror glass.'},
    {id:'ymarigold', name:'The Marigold Casino', at:hotelAt('marigold',100), r:440, note:'Bronze glass and a marquee of bulbs where the twin domes stood. Two little domes kept, for old times’ sake.'},
    {id:'ypelican', name:'The Old Pelican', at:hotelAt('pelican',60), r:320, note:'Still standing, strung with neon. The casino men keep making offers. She keeps saying no.'},
    {id:'ybus', name:'The Casino Buses', at:()=>[-5200, MAP.TOWN_Y+40, -300], r:380, note:'Bus after bus from Philadelphia and New York, a roll of quarters with every ticket. They park on the lot where the next casino is coming.'},
    {id:'yback', name:'Behind the Casinos', test:B=>!!W.emptyAt && B.r.y<MAP.TOWN_Y+400 && B.r.z<-150 && W.emptyAt.some(e=>Math.abs(e.x-B.r.x)<e.w/2+20 && Math.abs(e.z-B.r.z)<e.d/2+20), note:'Two blocks back from the glitter, empty lots and boarded houses. The money stays on the boards.'},
    {id:'ylot', name:'An Empty Lot on the Boards', test:B=>!!W.lots89 && W.lots89.some(l=>Math.abs(l[0]-B.r.x)<l[1] && B.r.z<-30 && B.r.z>-540 && B.r.y<MAP.TOWN_Y+300), note:'Weeds, a fence and a billboard promising a casino. Somebody is sitting on this lot, waiting for the price to go up.'},
    {id:'yship', name:'The Ship on the Pier', at:()=>W.ballroom, r:560, note:'A shopping mall built like an ocean liner, on the pier where the ballroom was. It never sails.'},
    {id:'ywheel', name:'The Old Wheel', at:()=>W.wheelAt, r:460, note:'Still turning on the Ocean Pier, bulbs and all.'},
    {id:'ycarousel', name:'The Carousel', at:()=>W.carouselAt, r:300, note:'Still going round.'},
    {id:'yhipp', name:'Hippodrome Hall', at:()=>W.hipp, r:560, note:'The green dome made it to 1989. Shows every night.'},
    {id:'ylucy', name:'Lucy, Saved', at:()=>W.lucy, r:700, note:'They moved her down the beach and fixed her up. A landmark now, and open for tours.'},
    {id:'ylighthouse', name:'The Dark Lighthouse', at:()=>W.lighthouse, r:520, note:'Dark since 1933 and locked up, the paint peeling. Somebody ought to fix it.'},
    {id:'yplane', name:'The Banner Plane', test:B=>W.planeAt && Math.hypot(W.planeAt[0]-B.r.x, W.planeAt[1]-B.r.y, W.planeAt[2]-B.r.z)<320, note:'ALL-YOU-CAN-EAT BUFFET, $7.95, it says. Tony has questions about the shrimp.'},
    {id:'yjitney', name:'A Jitney', test:B=>W.jitneys && W.jitneys.some(j=>j.px!=null && Math.hypot(j.px-B.r.x,j.pz-B.r.z)<220 && B.r.y<300), note:'Little buses up and down Pacific Avenue, day and night. The trolley’s long gone.'},
    {id:'ychair', name:'Still Rolling Chairs!', test:B=>W.chairs && W.chairB && W.chairs.some((c,i)=>{ const m=new T.Matrix4(); W.chairB.m.getMatrixAt(i,m); return Math.hypot(m.elements[12]-B.r.x, m.elements[14]-B.r.z)<120 && B.r.y<MAP.DECK_Y+150; }), note:'Sixty years on, and they still push these along the boards.'},
    {id:'ysnap', name:'Your Picture Taken', test:B=>B.mode==='ground' && B.gk==='deck' && B.groundT>5, note:'Stand still on the boards and somebody snaps you with a camera. Flash and all.'},
    {id:'ynight', name:'The Boards in Neon', test:B=>W.night>0.8 && B.r.y>420, note:'Gold glass and tubes of neon from one end of the boards to the other, and searchlights over the domes.'},
    {id:'yguard', name:'The Beach Patrol', test:B=>W.guards && W.guards.some(s=>Math.hypot(s[0]-B.r.x,s[2]-B.r.z)<140 && B.r.y<s[1]+200), note:'Red suits, a tall chair and a rowboat. Some things never change.'},
    {id:'yswim', name:'A Swim', test:B=>B.mode==='water' && B.r.z<shoreZ(B.r.x)+300, note:'Tony bobs among the boogie boards. Nobody is sure about this.'},
    {id:'yperch', name:'A Perch on the Rail', test:B=>B.mode==='ground' && (B.gk==='rail' || B.gk==='lamp'), note:'The classic spot. Still the best seat on the boards.'} ];

  // ---------- the finds in 1989: quarters from the slots, by the roll and by the cup ----------
  const FIND_89=[
    {id:'dog',      food:1, w:5,   name:'a hot dog',            at:['deck','deck','pier','sand']},
    {id:'pizza',    food:1, w:6,   name:'a slice of pizza',     at:['deck','deck','pier']},
    {id:'fries',    food:1, w:6,   name:'boardwalk fries',      at:['deck','pier','sand']},
    {id:'funnel',   food:1, w:3,   name:'a funnel cake',        at:['deck','pier']},
    {id:'taffy',    food:1, w:3,   name:'salt water taffy',     at:['deck','pier']},
    {id:'pretzel',  food:1, w:3,   name:'a soft pretzel',       at:['deck','town','bench']},
    {id:'icecream', food:1, w:3,   name:'a soft-serve cone',    at:['deck','sand']},
    {id:'sandwich', food:1, w:2,   name:'half a cheesesteak',   at:['sand','bench','town']},
    {id:'clam',     food:1, w:2,   name:'a clam',               at:['shore']},
    {id:'fish',     food:1, w:1.5, name:'a fish',               at:['angler','pierEnd']},
    {id:'quarter',  cents:25,    w:12,   name:'a quarter from the slots',          at:['deck','deck','sand','pier','town']},
    {id:'qroll',    cents:1000,  w:2.2,  name:'a roll of quarters',                at:['deck','town','bench']},
    {id:'bill',     cents:100,   w:6,    name:'a dollar bill',                     at:['deck','sand','pier','bench']},
    {id:'chip5',    cents:500,   w:2.5,  name:'a five-dollar casino chip',         at:['deck','town','roof']},
    {id:'qcup',     cents:2000,  w:0.9,  name:'a cup of quarters somebody forgot', at:['bench','deck','pier']},
    {id:'bill20',   cents:2000,  w:0.6,  name:'a twenty-dollar bill',              at:['bench','sand','pier']},
    {id:'chip100',  cents:10000, w:0.25, name:'a hundred-dollar chip',             at:['roof','pierEnd']},
    {id:'chain',    cents:15000, w:0.15, name:'a gold chain',                      at:['steeple','roof','sand']} ];
  Object.assign(FIND_LOOK, {
    pretzel:()=>[{g:new T.TorusGeometry(3.2,1.1,6,14), m:bwM(-1.6,1.1,0,1,1,1,Math.PI/2,0,0), c:0xa8642a}, {g:new T.TorusGeometry(3.2,1.1,6,14), m:bwM(1.6,1.1,0,1,1,1,Math.PI/2,0,0), c:0xa8642a},
      {g:new T.SphereGeometry(0.5,4,3), m:bwM(-1,2.3,1,1), c:0xfbf8f0}, {g:new T.SphereGeometry(0.5,4,3), m:bwM(1.4,2.3,-0.8,1), c:0xfbf8f0}],
    qroll:()=>[{g:new T.CylinderGeometry(1.5,1.5,9,12), m:bwM(0,1.5,0,1,1,1,0,0,Math.PI/2), c:0xc87a3a}, {g:new T.CylinderGeometry(1.45,1.45,9.6,12), m:bwM(0,1.5,0,1,1,1,0,0,Math.PI/2), c:0xc8ccd2},
      {g:new T.CylinderGeometry(1.55,1.55,6,12), m:bwM(0,1.5,0,1,1,1,0,0,Math.PI/2), c:0xd8883a}],
    qcup:()=>[{g:new T.CylinderGeometry(3.6,2.8,7,14,1,true), m:bwM(0,3.5,0,1), c:0xf6f2e8}, {g:new T.CylinderGeometry(3.62,3.5,2,14,1,true), m:bwM(0,5.4,0,1), c:0xd6302a},
      {g:new T.CylinderGeometry(3.3,3.3,1.4,14), m:bwM(0,6.6,0,1), c:0xc8ccd2}, {g:new T.CylinderGeometry(1.2,1.2,0.5,10), m:bwM(1,7.6,0.6,1,1,1,0.4,0,0), c:0xd8dce0}, {g:new T.CylinderGeometry(1.2,1.2,0.5,10), m:bwM(-1.2,7.5,-0.5,1,1,1,-0.3,0,0.2), c:0xd8dce0}],
    chain:()=>[{g:new T.TorusGeometry(4,0.7,6,20), m:bwM(0,0.7,0,1,1,1,Math.PI/2,0,0), c:0xe8b93a}, {g:new T.TorusGeometry(3.2,0.6,6,18), m:bwM(1.2,1.3,0.6,1,1,1,Math.PI/2+0.3,0,0), c:0xf0c850}, {g:new T.SphereGeometry(1.2,8,6), m:bwM(0,1,4,1), c:0xf0c850}] });

  // ---------- the crowd in 1989: the same clothes as today's, in the eighties' colours ----------
  const NC89={ TEE:[0xff3aa0,0x30d0e0,0x7a3ad8,0xe8f040,0xf6f6f2,0x141418,0xff7060,0x2a48c8,0x30c890,0xff9a2a],
    SHORTS:[0x8aa8c8,0x6a88b0,0xf0f0ea,0xc8b48a,0x141418,0x2a2a30],   // (acid-wash, stone-wash, white, khaki)
    CAPS:[0xff3aa0,0x30d0e0,0xf6f6f2,0x141418,0x7a3ad8,0xe8f040], HAIR:[0x2a1e18,0x3a2a1e,0x5a3a22,0x8a5a32,0xd8b070,0xf0d898,0x141010,0xa8402a],
    TOPS:[0xff3aa0,0x30d0e0,0xe8f040,0x7a3ad8,0xf6f6f2,0xff7060,0x141418], SHORTSW:[0x8aa8c8,0xf6f6f2,0xff3aa0,0x141418,0x30d0e0],
    DRESS:[0xff8ac8,0xf8f0a0,0x80e8d8,0xf6f6f2,0xff9a7a,0xb898f8], HAT:[0xf6f6f2,0xff3aa0,0x141418,0x30d0e0],
    BOARD:[0xff3aa0,0x30d0e0,0xe8f040,0xff7a2a,0x7a3ad8,0x141418], BIKINI:[0xff3aa0,0xe8f040,0x30d0e0,0xff7a2a,0x7a3ad8,0xf6f6f2,0x141418],
    // (off the casino buses: windbreakers in teal, navy, red and tan; slacks; pastel cardigans and blouses)
    WIND:[0x2a9a9a,0x2c3a6b,0xc83a3a,0xc8b48a,0xd8ccb0,0x6a4a9a,0xf0f0ea,0x3a6a4a], SLACK:[0x8a8a80,0x5a5a60,0xc8b48a,0x2c3a6b,0x6a5a4a,0xe8e2d4], SCAP:[0xf6f6f2,0x2c3a6b,0xc83a3a,0x3a6a4a],
    CARD:[0xf0c8d8,0xb8d8f0,0xf6f0e0,0xd8c8f0,0xf8e0b0,0xe8b8a8,0xc8e8d0,0xc83a5a], SLACKW:[0xf6f2e8,0xc8b8a8,0x8a8a90,0x2c3a6b,0xd8c8e0,0xb8a8c8], BAG:[0xf6f2e8,0x8a5a3a,0x141418,0xc8302a,0x6a3a2a] };
  const NOWB89={ BPM:124, PROG:[[0,4,7],[9,12,16],[5,9,12],[7,11,14]], ROOT:[0,-3,-7,-5] };   // (C, A minor, F, G: a synthesizer on every radio)

  // ---------- THE BOARDS IN 1989: casinos of gold and bronze glass, two empty lots, and the Sultana's grand opening ----------
  function buildHotels89(){
    const Y=MAP.TOWN_Y;
    towerNow(-6300, {id:'vic', name:'SANDPIPER MOTOR INN', w:380, pod:1, stone:0xe8d8b8, led:0xff5ab4, sign:{bg:'#ff3aa0'}, towers:[{w:320,d:200,n:5,glass:0xe8d8b8,win:1}]});
    lot89(-5200, 640, 'FUTURE HOME OF THE SEAGLASS CASINO HOTEL', 'OPENING 1991 • ANOTHER FINE PROPERTY', 5);   // (rented out meanwhile, to park the casino buses)
    towerNow(-3600, {id:'marigold', name:'MARIGOLD CASINO', w:780, pod:4, glass:0x9a6a3a, led:0xff9a2a, frame:0xd8c8a8, sign:{fg:'#ffb43a'}, topSign:true,
      towers:[{dx:230,w:280,d:230,n:24}],
      extra:(L,x,zc,pod)=>{ for(const dx of [-260,-60]){ P_.cyl(L,x+dx,pod,zc-60,62,26,0xf2ece0,0,20); P_.dome(L,x+dx,pod+26,zc-60,64,0.95,0x8ab8c0); } } });
    SIGN_ROWS.push({x:-3600-150, y:Y+150, z:-57, w:380, h:56, ry:0, slot:signSlot('SLOTS • BLACKJACK • SHOWROOM',{bg:'#141016',fg:'#ffb43a',font:'Anton'}), bulbs:1});   // (a marquee of bulbs: no screens yet)
    towerNow(-1900, {id:'vic', name:'HERON MOTEL', w:320, pod:1, stone:0xf0e0c8, led:0x30e8e0, sign:{fg:'#30e8e0'}, towers:[{w:240,d:200,n:3,glass:0xf0e0c8,win:1}]});
    towerNow(-900, {id:'gull', name:'GOLDEN GULL', w:460, pod:3, glass:0xc89a40, led:0xffd040, frame:0xf0e0b0, sign:{bg:'#203a6b', fg:'#f0c050', font:'Monoton'}, topSign:true,
      towers:[{dx:-90,w:260,d:240,n:24},{dx:140,w:170,d:200,n:30,glass:0xf2c6c8,led:0xffb8d0,crown:'box'}]});   // (and its new tower of this year in pale pink glass, the tallest on the boards for a year: ARC-044)
    // the Sultana Palace, opening this summer: domes on its two towers, the great dome between, minarets at the corners
    const su=towerNow(300, {id:'sultana', name:'SULTANA PALACE', w:660, pod:4, stone:0xf2ece0, glass:0x6a5aa8, led:0xff5ab4, frame:0xf2ece0, sign:{fg:'#f0c050', font:'Monoton'},
      towers:[{dx:-190,w:180,d:180,n:28,crown:'onion'},{dx:190,w:180,d:180,n:28,crown:'onion'}],
      extra:(L,x,zc,pod)=>{ P_.cyl(L,x,pod,zc,104,56,0xf2ece0,0,24); P_.onion(L,x,pod+56,zc,104,260,0xe6a83a); P_.spire(L,x,pod+312,zc,8,60,0x2f9a92);
        for(const sx of [-1,1]){ const mx=x+sx*345; P_.cyl(L,mx,Y,-70,24,ST(6)-Y,0xc4704a,4,12); P_.onion(L,mx,ST(6),-70,26,84,0xe6a83a); }
        // pennants strung from the minarets to the canopy, in the domes' colours
        for(const sx of [-1,1]) for(let i=1;i<12;i++){ const t=i/12, px=x+sx*(345-t*230), py=ST(6)-10-(ST(6)-Y-110)*t+Math.sin(t*Math.PI)*-30, c=[0xff3aa0,0x2fc0a0,0xe6a83a,0x7a3ad8][i%4];
          L.push({g:new T.ConeGeometry(5,14,3), m:bwM(px,py,-62,1,1,0.3,Math.PI,0,0), c}); } } });
    SIGN_ROWS.push({x:300, y:Y+176, z:-58, w:440, h:52, ry:0, slot:signSlot('GRAND OPENING',{bg:'#ff3aa0',fg:'#ffffff',font:'Monoton'}), bulbs:1});
    SIGN_ROWS.push({x:300, y:Y+132, z:-58, w:300, h:26, ry:0, slot:signSlot('THIS SUMMER • THE JEWEL OF THE BOARDS',{bg:'#141016',fg:'#f0c050',font:'Anton'}), bulbs:0});
    searchlights89(300, su.zc+90, ST(4)+4);
    // the old Pelican: still standing, her setbacks strung with neon, a casino on her ground floor
    hotelPelican(2600);
    { const x=2600, L=[], z0=-500, z1=-60; let zz=0;
      for(const [w,a,b] of [[520,0,6],[380,6,12],[260,12,17],[150,17,20]]){ const zc=(z0+z1)/2-zz*0.4; P_.box(L,x-w/2-7,x+w/2+7,ST(b)-7,ST(b)-1,zc-(z1-z0)/2+zz-7,zc+(z1-z0)/2-zz+7,0xff5ab4,7); zz+=60; }
      W.noHF=true; winMesh(L,{name:'acw-pelican-lights'}); W.noHF=false;
      SIGN_ROWS.push({x, y:Y+150, z:-58, w:300, h:44, ry:0, slot:signSlot('PELICAN CASINO',{bg:'#141016',fg:'#ff5ab4',font:'Anton'}), bulbs:1}); }
    towerNow(4600, {id:'tide', name:'TIDEWATER', w:580, pod:3, glass:0x5a4a3a, led:0x40e0ff, sign:{fg:'#40e0ff'}, topSign:true, towers:[{w:250,d:220,n:22}]});
    lot89(5600, 400, 'COMING SOON: OSPREY TOWERS', 'LUXURY CONDOMINIUMS FROM $189,900');
    towerNow(6250, {id:'vic', name:null, w:300, pod:1, stone:0xd8c0a8, led:0xf8d030, towers:[{w:260,d:200,n:4,glass:0xd8c0a8,win:1}]});
  }
  // an empty lot on the boards: bare fill and weeds behind a fence, and a billboard on legs promising what is coming
  function lot89(x, w, a, b, buses){ const Y=MAP.TOWN_Y, L=[], z0=-520, z1=-40, hw=w/2;
    P_.box(L,x-hw,x+hw,Y,Y+1.5,z0,z1,0xa89a78,0);
    for(let i=0;i<14;i++){ const wx=x+R1(-hw+20,hw-20), wz=R1(z0+30,z1-30); P_.box(L,wx-R1(6,16),wx+R1(6,16),Y+1,Y+R1(4,10),wz-R1(6,14),wz+R1(6,14),PICK([0x6a8a3a,0x7a9a48,0x5a7a32]),0); }   // (weeds)
    P_.box(L,x-hw*0.4,x+hw*0.1,Y,Y+18,z0+80,z0+170,0x9a8a6a,0);   // (a heap of fill)
    const post=(px,pz)=>P_.box(L,px-1.4,px+1.4,Y,Y+26,pz-1.4,pz+1.4,0x8a8a88,0);
    for(let xx=x-hw; xx<=x+hw+1; xx+=40){ post(xx,z1); post(xx,z0); }
    for(let zz=z0; zz<=z1+1; zz+=40){ post(x-hw,zz); post(x+hw,zz); }
    for(const y of [Y+12,Y+24]){ P_.box(L,x-hw,x+hw,y,y+1.2,z1-0.8,z1+0.8,0x9a9a98,0); P_.box(L,x-hw-0.8,x-hw+0.8,y,y+1.2,z0,z1,0x9a9a98,0); P_.box(L,x+hw-0.8,x+hw+0.8,y,y+1.2,z0,z1,0x9a9a98,0); }
    const bw=Math.min(w*0.8, 440);
    for(const s of [-1,1]) P_.box(L,x+s*bw*0.36-3,x+s*bw*0.36+3,Y,Y+190,z1-64,z1-58,0x5a5048,0);
    P_.box(L,x-bw/2-6,x+bw/2+6,Y+120,Y+204,z1-62,z1-58,0x3a3440,0);
    if(buses){ const br=bwRnd(0xB05), Pk=a=>a[Math.floor(br()*a.length)];   // the casino buses, nose to the fence: millions came by bus in the eighties (HISTORY.md)
      for(let k=0;k<buses;k++){ const bx=x-hw+110+k*(w-220)/(buses-1), bz=-300, st=Pk([0x2a9a9a,0xc83a3a,0x2a48c8,0x6a4a9a,0xe89a2a]);
        P_.box(L,bx-13,bx+13,Y+4,Y+38,bz-62,bz+62,0xf4f2ec,0); P_.box(L,bx-11,bx+11,Y,Y+4,bz-56,bz+56,0x2a2830,0);
        P_.box(L,bx-13.3,bx+13.3,Y+13,Y+19,bz-62.3,bz+62.3,st,0); P_.box(L,bx-13.2,bx+13.2,Y+23,Y+33,bz-58,bz+50,0x2a3442,0);
        P_.box(L,bx-12,bx+12,Y+18,Y+35,bz+61.6,bz+62.6,0x2a3442,0); } }
    winMesh(L,{name:'acw-lot89'});
    SIGN_ROWS.push({x, y:Y+172, z:z1-57, w:bw, h:56, ry:0, slot:signSlot(a,{bg:'#f6f2e8',fg:'#7a2ad8',font:'Anton'}), bulbs:0});
    SIGN_ROWS.push({x, y:Y+136, z:z1-57, w:bw*0.8, h:22, ry:0, slot:signSlot(b,{bg:'#7a2ad8',fg:'#ffffff',font:'Anton'}), bulbs:0});
    HOTELS.push({x0:x-hw-40, x1:x+hw+40, id:'lot', name:null, top:Y+204, cx:x, cz:(z0+z1)/2});
    (W.lots89=W.lots89||[]).push([x, hw]); }
  // two searchlights on the podium roof, sweeping the sky after dark
  function searchlights89(x, z, y){ const S=[];
    for(const sx of [-1,1]){ const g=new T.CylinderGeometry(70,7,2600,18,1,true).translate(0,1300,0);
      const m=new T.MeshBasicMaterial({color:0xfff2d6, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false});
      const b=new T.Mesh(g,m); b.position.set(x+sx*130, y, z); b.name='acw-searchlight'; add(b); S.push(b); }
    const L=[]; for(const sx of [-1,1]){ P_.cyl(L,x+sx*130,y,z,12,10,0x3a3440,0,10); P_.cyl(L,x+sx*130,y+10,z,9,6,0xfff2d6,7,10); } W.noHF=true; winMesh(L,{name:'acw-searchlamps'}); W.noHF=false;
    W.searchAt=[x, y, z];
    W.anim.push(()=>{ const n=sm(0.35,0.85,W.night); S.forEach((b,i)=>{ b.visible=n>0.01; b.material.opacity=0.075*n; b.rotation.z=Math.sin(W.t*0.33+i*2.1)*0.55; b.rotation.x=Math.cos(W.t*0.27+i*1.3)*0.38-0.12; }); }); }

  // ---------- THE PIERS IN 1989: a ship that never sails, the hippodrome, the old wheel ----------
  function buildPiers89(){
    const Y=MAP.DECK_Y;
    // the Grand Pier: the ballroom gone; a shopping mall built like an ocean liner in its place, bow out to sea
    { const p=PIER('grand'); pierArchNow(p,'SHOPS • FOOD COURT • SHOWS');
      const L=[], hw=118, z0=560, zs=1640, r=hw/0.866, k=1.7, zc=zs+0.5*r*k;
      P_.box(L,p.x-hw,p.x+hw,Y,Y+42,z0,zs,0x1c2a5a,0); P_.box(L,p.x-hw,p.x+hw,Y+42,Y+124,z0,zs,0xf6f4ee,5);
      for(const [y0,h,c,w] of [[Y,42,0x1c2a5a,0],[Y+42,82,0xf6f4ee,5]]){ L.push({g:new T.CylinderGeometry(r,r,h,3,1), m:bwM(p.x,y0+h/2,zc,1,1,k), c, w}); }   // (the bow, coming to a point)
      hfBox(p.x-hw*0.6,p.x+hw*0.6,zs,zs+r*k*0.8,Y+124,1);
      P_.box(L,p.x-hw,p.x+hw,Y+124,Y+128,z0,zs,0xd8303c,0);
      P_.box(L,p.x-hw+22,p.x+hw-22,Y+128,Y+176,z0+60,zs-260,0xf6f4ee,5);
      P_.box(L,p.x-hw+44,p.x+hw-44,Y+176,Y+214,z0+160,zs-380,0xf6f4ee,5);
      P_.box(L,p.x-hw+30,p.x+hw-30,Y+214,Y+242,zs-480,zs-400,0xf6f4ee,5);   // (the bridge)
      for(const fz of [900,1130]){ P_.cyl(L,p.x,Y+214,fz,24,74,0xd8303c,0,16); P_.cyl(L,p.x,Y+288,fz,24.6,14,0x141016,0,16); }
      for(const mz of [z0+40, zs+60]) P_.box(L,p.x-2,p.x+2,Y+124,Y+330,mz-2,mz+2,0x3a3440,0);
      winMesh(L,{name:'acw-pier-ship'});
      SIGN_ROWS.push({x:p.x, y:Y+152, z:z0+58, w:200, h:36, ry:Math.PI, slot:signSlot('S.S. SEA QUEEN',{bg:'#1c2a5a',fg:'#ffffff',font:'Monoton'}), bulbs:1});
      for(const s of [-1,1]) SIGN_ROWS.push({x:p.x+s*(hw+1.5), y:Y+84, z:(z0+zs)/2, w:520, h:44, ry:s*Math.PI/2, slot:signSlot('SEA QUEEN • SHOPS & DINING',{bg:'#f6f4ee',fg:'#1c2a5a',font:'Anton'}), bulbs:0});
      W.ballroom=[p.x, Y+110, 1100]; }
    pierHipp(PIER('hipp'), true);
    // the Ocean Pier: the games, the carousel, the old wheel, the anglers at the end
    { const p=PIER('wheel'); pierArchNow(p,'RIDES • GAMES • FISHING');
      const B=[], bc=[0xff3aa0,0x30d0e0,0xe8f040,0x2a48c8,0x7a3ad8,0xff7a2a];
      for(let z=420; z<820; z+=80) for(const sx of [-1,1]){ const c=PICK(bc); B.push({x:p.x+sx*90, y:Y, z, s:60, sy:50, sz:70, c}); hfBox(p.x+sx*90-30,p.x+sx*90+30,z-35,z+35,Y+50,1); }
      batch(bwGeo('box'), B, {key:'boothnow', frag:`{ vec3 N=normalize(vSN); if(N.y<0.5) diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.WHITE)}, step(0.5,fract((vSW.x+vSW.z)/10.0))*step(vSW.y,${(Y+18).toFixed(1)})); }`});
      batch(bwGeo('gable'), B.map(b=>({x:b.x, y:b.y+50, z:b.z, s:b.s+6, sy:22, sz:b.sz+6, c:BW.WHITE})), {key:'roof'});
      buildCarousel(p.x, 960); buildWheel(p.x, 1580, false); W.anglers=[p.x, p.z1-40]; }
  }

  // ---------- what the two of them say to each other in 1989 ----------
  const BANTER_89=[
    {id:'y0',     w:c=>!c.lots ? 4 : 0, L:[['v','Every lot on these boards is worth millions now, Tony.'],['t','And we got none.'],['v','In ’27 they went for two bucks.'],['t','Then we go back to ’27.']]},
    {id:'yheld',  w:c=>c.held && !c.w89 ? 4 : 0, L:[['v','Tony. We OWN lots on these boards.'],['t','Since 1927.'],['v','And the casino men are payin’ millions.'],['t','Finch’s name is on an office by the boards. Let’s go see.']]},
    {id:'ysell',  w:c=>c.held && c.w89 ? 3 : 0, L:[['t','Walter says the casino men want our lots.'],['v','Sell now, at the top?'],['t','Or hang on and see what they’re worth later.'],['v','Tony. The top’s the top.']]},
    {id:'ysold',  w:c=>c.sold ? 3 : 0, L:[['v','We sold a strip of sand for a fortune, Tony.'],['t','Bought for two bucks.'],['v','I love this game.']]},
    {id:'ysold2', w:c=>c.sold && c.held ? 2 : 0, L:[['t','We still got lots on the boards.'],['v','Sell ’em, or keep ’em?'],['t','Prices don’t stay up forever, Vin.'],['v','Says the gull who never sold nothin’.']]},
    {id:'ydomes', w:()=>1.5, L:[['t','Look at them domes on the Sultana, Vin.'],['v','In ’27 it had one dome. Now look at it.'],['t','Class.']]},
    {id:'ybus',   w:()=>1.4, L:[['v','Bus after bus, Tony. From Philly, from New York.'],['t','A roll of quarters with every ticket, and they put it all back in the slots.'],['v','The house always wins.']]},
    {id:'yback',  w:()=>1.2, L:[['t','Two blocks back from the boards, Vin. Look. Empty lots. Boarded houses.'],['v','The money stays on the boards.']]},
    {id:'yalmanac',w:c=>c.sold || c.held ? 1.5 : 0, L:[['t','A guy goes back in time, buys up the town, builds a big gold casino...'],['v','That’s us, Tony.'],['t','Except we got taste.']]},
    {id:'yhair',  w:()=>1.2, L:[['v','Tony. The hair on these people.'],['t','I seen nests smaller than that.']]},
    {id:'yquart', w:()=>1.2, L:[['t','Everybody’s carryin’ a bucket of quarters.'],['v','And they put ’em all in the machines.'],['t','We should be the machines.']]},
    {id:'ycrash', w:c=>c.gate ? 1.5 : 0, L:[['v','In ’27 everybody bought stocks. Then came ’29.'],['t','And here everybody’s buyin’ land.'],['v','What goes up, Tony...']]},
    {id:'yfinch', w:c=>c.open && !c.w89 ? 2.5 : 0, L:[['t','Finch’s name is still on an office by the boards, Vin. Land and title.'],['v','His kid, maybe?'],['t','Let’s find out.']]},
    {id:'ywren',  w:c=>c.match ? 2 : 0, L:[['v','Finch and Wren. Says so right on the window.'],['t','We did that, Vin.'],['v','Our best deal yet.']]},
    {id:'yalone', w:c=>c.open && !c.match ? 1.5 : 0, L:[['t','Just Finch on the window. No Wren.'],['v','Back in ’27 we coulda helped that fella.']]},
    {id:'ynight', w:c=>c.night ? 1.5 : 0, L:[['t','Look at the neon, Vin.'],['v','In ’27 it was bulbs. Now it’s tubes of fire.']]},
    {id:'ymid',   w:c=>c.gate>1 ? 1 : 0, L:[['v','This ain’t even the future yet, Tony.'],['t','It’s the middle. The future’s got the little TVs.']]},
    {id:'idle',   w:()=>0.6, L:[['t','You ever think about settlin’ down, Vin?'],['v','With what? A pension of bread crusts?']]},
    {id:'idle2',  w:()=>0.6, L:[['v','Tony. Your feathers are a mess.'],['t','It’s called windswept. Look it up.']]} ];
  // ---------- and what people let slip ----------
  function hints89(S){ const L=['They paid two million for a lot on the boards last week. Two million! For sand!', 'My uncle could have bought on the boards for nothing in the old days.',
      'The Sultana opens this summer. They say it cost a fortune.', 'Every lot on the boards has a casino man after it.', 'Buy land, they say. They aren’t making any more of it.',
      'The casino buses come in from all over. Fifty a day.', 'Gambling came in in ’78. Before that you couldn’t give this town away.'];
    if(S.open) L.push(S.match ? 'Finch & Wren have sold land here since 1927. The old man bought from birds, they say!' : 'Finch Land & Title, by the boards since 1927. Old family. Knows every lot.');
    if(S.held.length) L.push('Somebody’s holding lots on the boards in the names of a gull and a crow. The casino men are going crazy.');
    if(S.soldN) L.push('A gull and a crow sold a lot to the casino men! It was in the paper.');
    return L; }
