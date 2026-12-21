  // ---------- ATLANTIC CITY, 1929: the crash, through the pipe that was bricked up in the Junction ----------
  // Late October 1929, the week of the crash: Black Thursday (the 24th), when the ticker ran hours behind, and Black Tuesday
  // (the 29th). It is the old town two years on, built as 1927 is (Y29: everything that is not asked about is 1927's), with
  // the summer gone out of it: a third of the crowd, in overcoats and felt hats; nobody in the water, no umbrellas, no
  // lifeguards, no diving horse; a grey sky. Convention Hall, opened that May, stands on the boards (a block off its real
  // spot, beside the game's own Marigold, which stands where the hall stood). Newsboys cry the headlines. At the Penny
  // Savings Mr. Finch has the news, and land on the boards at half price (g5_time). What is known and what is the game's
  // own is in HISTORY.md, under 1929.

  // ---------- what they say in 1929 ----------
  const LINES_29={
    tony:['Look, a gull in sunglasses!','Is that bird wearing a gold chain? In this market?','Shoo! Not my sandwich!','That gull’s doing better than my broker.','Mama, the birdie has sunglasses!',
      'Keep your hat on, Harold. There’s a gull.','A gold chain on a gull. Must have sold before Thursday.'],
    vinny:['A crow in a scarf. Smart bird. It’s cold.','That crow’s eyeing my wallet. There’s nothing in it.','Keep your nickels in your pocket, dear. We need every one.','Shoo, you rascal!',
      'Look at the dapper crow.','A crow. Bad luck, that is. As if we needed more.'],
    bw:['Did you see the paper?','My broker won’t answer the telephone.','It’ll come back. It always comes back.','Billions, gone in a day, they say.','We were rich on Monday. On paper.',
      'Bitter wind off the sea today.','Let’s get a coffee. A nickel’s still a nickel.','Half the hotels are shut till spring.','Hold onto your hat. And your wallet.',
      'The big bankers will hold it up. They did Thursday.','I told him not to buy on margin.','The new hall’s a wonder, though, isn’t it?','Not a soul on the beach.','Everybody’s selling something.'],
    rail:['Grey old sea today.','Not a bather in sight.','Look at those waves. Winter’s coming.','A ship. Somebody’s leaving town.'],
    beach:['Brrr!'], surf:['Brrr!'],
    shore:['Look, a starfish.','Nobody out here but us and the gulls.','Bracing, isn’t it?'],
    pier:['Half the pier’s shut for the winter.','Let’s ride the wheel while it’s still running.','You can see the whole town from here. Half of it’s dark.','Cold out here!'],
    stand:['Not today.'],
    angler:['Not a nibble all day. Story of the week.','The blues are running, at least.','Keep your beak off my bait, bird.','Fish don’t read the papers.'],
    guard:['See you in June.'],
    town:['Extra! Extra! Stocks in panic!','Trolley’s late again.','Hot chestnuts!','Shine, mister? Two cents. Times are hard.','Read all about it!','Fill ’er up? ...Just a gallon, then.'],
    chair:['Isn’t this grand? While it lasts.','Mind the bump, mister!','Slow down. There’s no hurry anymore.'],
    bench:['Pull up a seat, bird. Plenty of room.','Not much of a crowd.','My, what a grey day.','Feed the birds? I can hardly feed myself.'],
    night:['The lights look sad tonight.','Half the hotels are dark.','Shh! The speakeasy’s round the back. Still open, crash or no.','One more dance. Then home, and the budget.'],
    news:['Extra! Extra! Wall Street in panic!','Extra! Stocks crash! Read all about it!','Bankers meet to steady the market!','Paper, mister? Two cents! All the news, most of it bad!',
      'Extra! Ticker hours behind!','Read all about it! Brokers call for cash!','Extra! Prices tumble again!'],
    tonySelf:['Vin, why’s everybody so gloomy?','Not a bathing suit on the whole beach.','This town’s still got class, Vinny. Cold class.','Smell that? Chestnuts.','Where’d everybody go?'],
    vinnySelf:['Tony, they’re sellin’ everything. Cheap.','Buy low, Tony. Buy low.','Watch it, wise guy.','Nobody’s droppin’ nickels this year, Tony.','Keep your eyes peeled. Bargains everywhere.'] };

  // ---------- the sights of 1929: 1927's, less what is only summer's, and the new hall ----------
  const SIGHTS_29X=[
    {id:'hall29', name:'Convention Hall', at:()=>W.hall29, r:560, note:'Opened on the Boardwalk in May of 1929: one great hall under one arched roof, built to bring the whole country’s conventions to town. Then came October.'},
    {id:'news29', name:'The Newsboys’ Cry', at:()=>W.news29, r:260, note:'“Extra! Extra!” A boy on the boards with a bundle of papers, and every one of them bad news.'} ];
  const SUMMER_ONLY=new Set(['horse','guard','swim','sculpt','hallsite']);   // (and the hall's building site of 1927: it is built by now)
  const sights29=()=>SIGHTS_1927.filter(s=>!SUMMER_ONLY.has(s.id)).concat(SIGHTS_29X);

  // ---------- what people tell each other in 1929 (g7_tales: peopleHint) ----------
  function hints29(S){ const L=[];
    if(!S.open) L.push('Old Finch at the Penny Savings still talks to the gulls. Somebody ought to.');
    else L.push('Finch at the savings window says his money’s safe. First banker I’ve heard say it all week.');
    if(S.match) L.push('Mrs. Finch has shut the taffy cart till spring. They’re a sweet pair, those two.');
    else L.push('Poor Mr. Finch. Two years sweet on the taffy girl, and she’s shut up for the winter.');
    L.push('Lots on the boards going for half what they fetched two years ago. Nobody’s buying.', 'My brother-in-law bought on margin. Now the broker wants the rest. Today.',
      'Radio stock’s down by half. Half!', 'The ticker ran hours behind on Thursday. Men didn’t know they were broke till supper.', 'They say it’ll all come back by spring.',
      'The big hall opened in May. Built for conventions. Let’s hope somebody can still afford one.', 'Four more years of Prohibition, and now this.',
      'Don’t look up at the Pelican’s roof. The birds up there run this town. Crash or no crash.');
    if(S.lots.length) L.push('Somebody holds a lot on the boards for a gull and a crow. Bought it in a boom, held it in a bust. Smart birds.');
    if(!S.macN) L.push('That old soldier on the sand. Hard winter coming for him.');
    else L.push('Somebody’s been feeding the old soldier on the sand. Birds, he says!');
    return L; }

  // ---------- Mac in 1929 (g7_tales: macWord) ----------
  function macWords29(S){ return [
    [['mac','Stock market went bust Thursday. Fellas who never looked at me last week are looking now.'],['mac','Like they’re wondering how it’s done.']],
    [['mac','Lots on the boards going for a song. Two years ago I said buy. Now I say it louder.']],
    [['mac','Breadlines will be long this winter. I saw hard times in ’21. This smells worse.']],
    [['mac','The big hall up the boards. Biggest room I ever saw.'],['mac','Warm in there, too, I bet. They don’t let my kind in.']] ]
    .concat(S.macUp ? [[['mac','The kitchen, birds. Soup for anybody who’s hungry.'],['mac','This winter there’ll be plenty of anybody.']]] : []); }

  // ---------- the banter in 1929 (g7_tales: banterPick) ----------
  const BANTER_29=[
    {id:'c_glum',  w:()=>3, L:[['v','Tony. Everybody on these boards looks like they lost a dog.'],['t','They lost more than a dog, Vin. Thursday the market fell down the stairs.']]},
    {id:'c_buy',   w:c=>c.open ? 3 : 0, L:[['v','Remember what I said in ’27? Sell before, buy after.'],['t','Finch says lots are half price.'],['v','Then let’s go shopping.']]},
    {id:'c_buy0',  w:c=>!c.open ? 2.5 : 0, L:[['t','Everybody’s sellin’, Vin. Lots on the boards, for nothin’.'],['v','We need a fella to do the paperwork. One who talks bird.'],['t','The clerk at the Penny Savings!']]},
    {id:'c_margin',w:()=>2, L:[['t','That fella bought stocks on credit. A dime on the dollar.'],['v','On margin, Tony. Now the broker wants the other ninety cents.'],['t','Ouch.']]},
    {id:'c_ticker',w:()=>1.5, L:[['v','The ticker ran hours behind, they say. Nobody knew what they was worth.'],['t','We know, Vin. Not much.']]},
    {id:'c_coats', w:()=>2, L:[['t','Where’d all the bathing suits go?'],['v','It’s October, Tony. Off season. Just us and the gulls.'],['t','I AM the gulls.']]},
    {id:'c_hall',  w:()=>1.5, L:[['v','That new hall’s the size of a ballpark.'],['t','Built for conventions. Every crowd in the country’s gonna come here.'],['v','If anybody can still afford the train.']]},
    {id:'c_safe',  w:c=>c.open && !c.match ? 2.5 : 0, L:[['t','Our money’s safe with Finch, right?'],['v','“Safe as houses,” he says.'],['t','Vin... over the pipe, that window says “closed 1931.”'],['v','Then we fix it. Back in ’27. Finch needs a wife with a taffy business.']]},
    {id:'c_mrs',   w:c=>c.match ? 2 : 0, L:[['v','Mrs. Finch, Tony. We did that.'],['t','With one note and a box of taffy.'],['v','Best deal we ever made.']]},
    {id:'c_lots',  w:c=>c.lots ? 2.5 : 0, L:[['t','Our lot on the boards ain’t worth what we paid.'],['v','Today. Hold it till ’89.'],['t','Sixty years is a long time to hold a strip of sand.'],['v','We got a pipe, Tony.']]},
    {id:'c_dry',   w:()=>1, L:[['v','Rum’s still against the law.'],['t','Four more years.'],['v','And now nobody can afford it anyway.']]},
    {id:'c_paper', w:()=>1.5, L:[['t','We were rich on Monday, that fella said. On paper.'],['v','Paper burns, Tony.']]},
    {id:'map',     w:c=>c.t>120 && !TL.done.map ? 1 : 0, once:true, L:[['v','Where’s that big new hall again?'],['t','Look at the map, Vin. Real streets and everything.']]},
    {id:'idle',    w:()=>0.6, L:[['t','You ever think about settlin’ down, Vin?'],['v','In this economy?']]},
    {id:'idle2',   w:()=>0.6, L:[['v','Tony. Your feathers are a mess.'],['t','It’s called windswept. There’s a lot of wind this year.']]} ];

  // ---------- the crowd in 1929: the summer's gone; a third of them stay, in coats (e_people: buildPeople, before the meshes) ----------
  // (who stays is drawn from each one's own numbers, never the shuffle: and only in 1929, so 1927 is exactly as it was)
  const KEEP_29={ bw:0.4, rail:0.3, bench:0.4, chair:1, beach:0, surf:0, shore:0.22, guard:0, pier:0.3, stand:0, angler:1, town:0.85 };
  // (the colours from that autumn's mail-order catalogue: men's overcoats in dark Oxford grey or dark blue, and a dark brown; snap-brim
  //  felts in medium grey, sand tan, dark grey, medium brown or black; women's coats in black, tan, natural tan and tweeds; their
  //  hats in a rose tan, a royal blue, navy, an autumn brown or black. research CLO-020, CLO-021, CLO-023, CLO-026)
  const COAT_M=[0x34343c,0x3a3a42,0x1e2640,0x2a3246,0x3e2e22,0x8a6e4e,0x46464a], COAT_W=[0x1a1a1e,0x1a1a1e,0x8a6a4a,0xa88a64,0x6a5e50,0x5a5048,0x2a3246],
    FELT=[0x6a6a70,0x9a8466,0x3e3e44,0x6a4a30,0x18181c], CLOCHE29=[0xa87a66,0x2a3e8a,0x18181c,0x1e2848,0x5a3a24,0x18181c], KNIT=[0x6a2a2a,0x2a3a5a,0x4a5a3a,0x5a4a3a];
  const h29=(r,k)=>{ const v=Math.sin(r.ph*(97.13+k*13.7)+r.x*0.01371+r.z*0.00917+k)*43758.5453; return v-Math.floor(v); };
  const lin29=h=>{ const q=bwLin(h); return [q.r,q.g,q.b]; };
  function people29(){
    PPL.rec=PPL.rec.filter(r=>{ if(r.kind==='bather' || r.kind==='guard') return false; const k=KEEP_29[r.where]; const keep=k==null ? 1 : k;
      return h29(r,1) < keep*(r.kind==='kid' ? 0.45 : 1); });   // (and fewer children: it is a school day)
    for(const r of PPL.rec){ if(r.where==='chair' && r.pose===1) continue;   // (the chairmen keep their blue)
      const pick=(a,k)=>a[Math.floor(h29(r,k)*a.length)];
      if(r.kind==='man'){ r.c1=lin29(pick(COAT_M,2)); r.c3=lin29(pick(FELT,3)); if(h29(r,4)<0.5) r.c2=lin29(pick([0x34343c,0x3a3a44,0x4a4036],5)); }
      else if(r.kind==='woman'){ r.c1=lin29(pick(COAT_W,2)); r.c3=lin29(pick(CLOCHE29,3)); }
      else if(r.kind==='kid'){ r.c1=lin29(pick(KNIT,2)); r.c2=lin29(pick([0x2a3246,0x46464a,0x4e4032],3)); r.c3=r.c1; } }
    // the newsboys: a boy with a bundle of papers every few blocks along the boards, crying the headlines
    W.news29=null; const Y=MAP.DECK_Y;
    for(const x of [PORT.x+160, PORT.x-1300, PORT.x+1500, -3400, -900, 2400, 4300]){ if(x<MAP.BW_X0+200 || x>MAP.BW_X1-200 || onPier(x, MAP.BW_Z1+5)) continue;
      const r=person('kid', x, 22, Math.PI*0.08, Y, 0, 0, 0); r.where='bw'; r.say='news'; r.sc=0.74; r.c1=lin29(0x5a4a3a); r.c2=lin29(0x3a3a44); r.c3=lin29(0x46464e);
      if(!W.news29) W.news29=[x, Y+40, 22]; } }

  // ---------- Convention Hall (opened May 1929): a long front on the boards, and a great arched roof behind ----------
  const HALL29={ x0:-4672, x1:-4038, z0:-390, z1:-18 };   // (the gap between the Cormorant and the Marigold: c_build leaves its shops undrawn in 1929, and
                                                          //  in 1927, when it is a building site: g4d_site27)
  // (its name has a place kept for it on the sheet of signs before the shops fill it: h_tail, at the start of the build)
  const hall29Slot=()=>{ W.hallSlot=signSlot('CONVENTION HALL', {bg:'#efe2c4', fg:'#5a3422', inner:'#a8845a'}); };
  // (only the two rows between the boards and Pacific Avenue: the blocks along the avenues behind stand as they stood)
  const hallHides=(x,z)=>(Y29() || W.era==='1927') && z>-560 && x>HALL29.x0-10 && x<HALL29.x1+10;
  function buildHall29(){
    const L=[], H=HALL29, Y=MAP.TOWN_Y, cx=(H.x0+H.x1)/2, w=H.x1-H.x0, BU=0xe6d6b4, CR=0xf3ead6, GL=0x2a3442, RF=0x7a8a84, zf=H.z1, zb=H.z0;
    // the front block along the boards: lobbies, with a pavilion at each end and a cornice over all
    P_.box(L, H.x0, H.x1, Y, ST(4), zf-96, zf, BU, 1);
    for(const sx of [H.x0, H.x1-84]) P_.box(L, sx, sx+84, Y, ST(5), zf-104, zf+4, BU, 1);
    P_.box(L, H.x0+84, H.x1-84, ST(4), ST(4)+14, zf-100, zf+4, CR, 0);
    for(const sx of [H.x0, H.x1-84]) P_.box(L, sx-4, sx+88, ST(5), ST(5)+12, zf-108, zf+8, CR, 0);
    // five tall arched windows in the middle of the front, and the doors under them
    for(let i=-2;i<=2;i++){ const wx=cx+i*84; P_.box(L, wx-26, wx+26, Y+70, ST(3)+10, zf+0.5, zf+2, GL, 0);
      L.push({g:new T.CircleGeometry(26,16,0,Math.PI), m:bwM(wx, ST(3)+10, zf+1.6, 1), c:GL});
      P_.box(L, wx-34, wx+34, ST(3)+38, ST(3)+46, zf, zf+5, CR, 0);
      P_.box(L, wx-18, wx+18, Y, Y+62, zf+0.5, zf+3, 0x5a3a22, 0); }
    // the hall itself, behind: brick walls and the arched roof, its ends closed
    P_.box(L, H.x0+18, H.x1-18, Y, ST(4)+4, zb, zf-96, 0xc8a07a, 1);
    const r=(w-36)/2, len=(zf-96)-zb;
    L.push({g:new T.CylinderGeometry(r, r, len, 28, 1, false, 0, Math.PI).rotateZ(Math.PI/2).rotateY(Math.PI/2), m:bwM(cx, ST(4)+4, (zb+zf-96)/2, 1, 0.62, 1), c:RF});
    hfBox(H.x0+18, H.x1-18, zb, zf-96, ST(4)+4+r*0.62*0.85, 1);
    for(const k of [0.04,0.3,0.55,0.8]) L.push({g:new T.TorusGeometry(r+1.5, 3, 6, 28, Math.PI), m:bwM(cx, ST(4)+4, zb+len*k, 1, 0.62, 1), c:0x66766f});   // (ribs over the roof)
    winMesh(L, {name:'acw-hall29'});
    SIGN_ROWS.push({x:cx, y:ST(4)-22, z:zf+5.5, w:400, h:40, ry:0, slot:W.hallSlot, bulbs:0});
    W.hall29=[cx, ST(4)+120, (zb+zf)/2]; }

  // ---------- the grey of late October: the sky drawn toward grey, every hour (g_life: dayTick) ----------
  const _g29=new T.Color();
  function sky29(s){ for(const k of ['zen','mid','hor','glow','fog']){ const c=s[k], l=c.r*0.3+c.g*0.59+c.b*0.11; _g29.setRGB(l*0.97, l*0.99, l*1.03); c.lerp(_g29, 0.45); } }

  // ---------- once the town is built: what does not run in October ----------
  function build29(){
    if(W.horse){ W.horse.g.visible=false; W.horse=null; }   // (the diving horse is a summer act)
  }
