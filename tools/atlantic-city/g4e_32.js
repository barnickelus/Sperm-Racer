  // ---------- ATLANTIC CITY, JULY 1932: the bottom, through a broker's safe ----------
  // The steward, 2026-12-23, on moving the dates to the peaks and the busts: "I want them to play the crash on the market but the
  // atlantic city acquiring land … theme is important also. So they need to buy up properties at some point." This is that
  // point. On 8 July 1932 the averages closed at 41.22, a ninth of what they had been at the top. The banks of the town were still
  // open, just; the city could not collect its taxes, and sold the lots that owed them (what a lot fetched is a guess: HISTORY.md).
  // It is a summer: the beach is full on a hot Sunday, because sand is free. The clothes are three years old. One shop in six on the
  // boards is to let. Convention Hall stands, and the tower behind Brighton Park is finished. The people are not the joke here.
  // Built as 1927 is (Y32: whatever is not asked about is 1927's). The land and the tax sale are in g9g_land.js.

  // ---------- what they say in 1932 ----------
  const LINES_32={
    tony:['Look, a gull with sunglasses. Somebody’s doing all right.','Is that a real gold chain? On a bird?','Shoo! That’s dinner!','He’s fatter than last summer. The only one who is.','Mama, the birdie’s rich!'],
    vinny:['That crow looks like my landlord.','A crow in a scarf. In July. I know how he feels.','Shoo, you! We’re eating every crumb this year.','Look at him counting the change on the ground.','You’re late, bird. I already looked there.'],
    bw:['The sand’s free. That’s why we came.','We brought our own sandwiches.','He’s back to work two days a week. It’s something.','I’m wearing the same hat since ’29.','Half those hotels would take a chicken for a room.','They say it’s turning the corner. Which corner?',
      'The hall’s lovely. I wonder who’s paying for it.','A nickel for coffee, and you can sit an hour.','They’re selling lots for the back taxes. Who’s got the taxes?','My brother’s in the motor works. Was.','Let’s just walk. Walking’s free.','We had a car. It was a nice car.'],
    rail:['The ocean doesn’t know a thing about it.','It’s the same sea. I checked.','Look at that. Not one penny to look at it.','You could forget, standing here.'],
    beach:['Best thing in town, and it’s free.','Did you bring the eggs?','We’ll stay till dark. The room’s an oven.','Don’t get sand in the sandwiches. That’s supper, too.','He swims like he’s got somewhere to be.'],
    surf:['Oh! It’s cold!','Hold my hand!','Again! Again!','Here comes a big one!'],
    shore:['Look, a whole one!','If we find ten, we’ll make a necklace.','My feet have never been so clean.'],
    pier:['Three people for one ticket. They didn’t blink.','You can see the new tower from here. They finished it, anyway.','The band’s smaller. It’s still a band.','They cut the price in half. We could stay all day.'],
    net:['Here she comes up!','That’s supper for forty, that is.','Do they sell the small ones?','What do they do with the ugly ones?','I’d eat the ugly ones.','You could feed a street with that.'],
    stand:['One, and two forks.','Just the one. We’ll share.','Is that all it costs? Now?'],
    angler:['If I catch it, we eat it. That’s the plan.','I used to do this for fun.','Not that one, bird. That one’s Tuesday.','Two flounder. We’re rich.'],
    guard:['Stay between the flags!','Everybody out past the bar, come in!'],
    town:['Any work today?','Try the ice plant. They took on two men Monday.','Paper! Two cents!','The bank’s still open. I walked by and looked.','Shine? A nickel. A penny, then.','That house was full last year.'],
    chair:['A whole dollar’s worth of boardwalk. Happy anniversary.','Slower. Make it last.'],
    bench:['Sit down, bird. It’s the one thing they’re not charging for.','I was in lumber. You?','I come every day. It’s better than the kitchen table.','You eat today? Me neither. Here.'],
    night:['They still turn on the lights.','Half the letters are out on that one.','Listen. They’re still dancing.','A cool breeze, and it’s free.'],
    news:['Paper! Stocks at the bottom! Two cents!','Paper! They say it can’t go lower! They said it Tuesday!','Paper, mister? Read it and give it back, a penny!'] };
  // (September and the first weeks of October 1929: the summer of 1927's own lines, and a few of the top's; and once the season is over, these)
  const LINES_BM=(()=>{ const o={}; for(const k in LINES) o[k]=LINES[k].slice(); o.bw=o.bw.concat(['My barber gave me a tip. On copper.','I bought it at ten and it’s forty. I don’t even know what they make.','Everybody ought to be rich. It said so in a magazine.','He put his whole pay on margin. He’s a genius.','The averages went up again. They always go up again.','The new hall’s open! You could park a fleet in it.','Labor Day’s over, and nobody’s gone home.']);
    o.bench=o.bench.concat(['I’ve retired. As of this morning. My broker called.','I made more sitting here than I did all of last year.']); o.town=o.town.concat(['The elevator boy’s in the market. So’s the elevator.']);
    o.news=['Paper! Averages at the top of the world! Two cents!','Extra! Stocks up again! Read all about it!','Paper! Another record on Wall Street!','Paper, mister? Everybody’s rich in this one!']; return o; })();
  const LINES_29F=(()=>{ const o={}; for(const k in LINES_29) o[k]=LINES_29[k].slice();
    o.tony=['Look, a gull in sunglasses! In October!','Keep your hat on, Harold. There’s a gull.','Shoo! Not my sandwich!','Is that bird wearing a gold chain?'];
    o.vinny=['A crow in a scarf. Smart bird. It’s cold.','Shoo, you rascal!','Look at the dapper crow.'];
    o.bw=['It’s a dip. My broker says it’s a dip.','He says buy more when it’s down. So we did.','The season’s over. It’s nicer, isn’t it? You can hear the sea.','Bitter wind off the sea today.','Let’s get a coffee. A nickel’s still a nickel.','Half the hotels are shut till spring.','The new hall’s a wonder, isn’t it?','Not a soul on the beach.','I only borrowed what I could make back.','Hold onto your hat.'];
    o.pier=['Half the pier’s shut for the winter.','Let’s ride the wheel while it’s still running.','Cold out here!']; o.town=['Trolley’s late again.','Hot chestnuts!','Shine, mister? Two cents.','Read all about it!'];
    o.bench=['Pull up a seat, bird. Plenty of room.','Not much of a crowd.','My, what a grey day.']; o.night=['The lights look better in the cold.','Shh! The speakeasy’s round the back.','One more dance.']; o.chair=['Isn’t this grand?','Mind the bump, mister!'];
    o.angler=['The blues are running, at least.','Keep your beak off my bait, bird.','Not a nibble all day.']; o.news=['Paper! Market slips a little! Experts say buy!','Paper, mister? Two cents!','Paper! Prices off, bankers calm!']; return o; })();

  // ---------- the sights of 1932: 1927's, and what has gone up since ----------
  const SIGHTS_32X=[
    {id:'hall29', name:'Convention Hall', at:()=>W.hall29, r:560, note:'Three years old, and the biggest room in the country. In 1932 it’s mostly echo. They’re still building the organ.'},
    {id:'tower32', name:'The Tower by the Park', at:()=>W.tower32, r:620, note:'Twenty-four stories, and it opened at Christmas of 1930, the last of the great hotels for a very long time. There was money for it when they started.'},
    {id:'organ', name:'Thirty-Two Feet of Sugar Pine', test:()=>false, note:'A pipe for the great organ of the hall, lying in the lane beside it. It has one note, and it wants wind. Give it some.'},
    {id:'safe', name:'The Broker’s Safe', test:()=>false, note:'The best day, the worst day, and the day it was over. It opened on that one, and there was nothing in it but the way out.'},
    {id:'taxpost', name:'The Tax Sale', at:()=>W.taxpost, r:200, note:'Lots the city took for unpaid taxes, a street at a time. Nobody’s bidding. Nobody but two birds.'},
    {id:'tolet', name:'To Let', test:B=>!!W.tolet && W.tolet.length>0 && B.r.y<MAP.TOWN_Y+240 && W.tolet.some(x=>Math.abs(x-B.r.x)<90) && B.r.z>-60 && B.r.z<260, note:'One shop in six along the boards stands empty in the summer of 1932, whitewash on the glass.'} ];
  const sights32=()=>SIGHTS_1927.filter(s=>s.id!=='hallsite' && s.id!=='taffy').concat(SIGHTS_32X);

  // ---------- the crowd: as many as came in 1927, near enough, in what they already had ----------
  // (nobody is taken away by the shuffle: who is missing is drawn from each one's own numbers. The colours are 1927's, washed three summers)
  const KEEP_32={ bw:0.84, rail:0.95, bench:1, chair:0.4, ride:0.6, beach:1, surf:1, shore:1, guard:1, pier:0.7, stand:0.6, angler:1, town:0.8 };
  function people32(){
    // (a rolling chair and its three go together: two in five are hired, one in five more goes up and down empty, its pusher looking for a fare,
    //  and the rest are not out. Until 28 December 2026 only the people were taken away, and their chairs rolled on by themselves)
    const out=new Set(), ck=ph=>Math.round(ph*1e6);
    PPL.rec=PPL.rec.filter(r=>{ const k=KEEP_32[r.where], h=h29(r,1); if(r.where==='chair'){ if(h<k) return true; if(h<k+0.2) return r.pose===1; out.add(ck(r.ph)); return false; } return h<(k==null ? 1 : k); });
    W.chairs=W.chairs.filter(c=>!out.has(ck(c.ph)));
    const fade=(c,k)=>{ if(!c) return c; const l=c[0]*0.3+c[1]*0.59+c[2]*0.11, w=[0.95,0.93,0.86]; return [0,1,2].map(i=>lerp(lerp(c[i],l*w[i],k), 0.36*w[i], k*0.35)); };
    for(const r of PPL.rec){ if(r.kind==='guard' || (r.where==='chair' && r.pose===1)) continue; const k=0.18+0.3*h29(r,2), b=r.kind==='bather' || r.kind==='bathw' ? 0.5 : 1; r.c1=fade(r.c1,k*b); r.c2=fade(r.c2,k*b); }
    newsBoys([PORT.x+160, PORT.x-1300, 2400]); }

  // ---------- the tower hotel, finished: brick to the top, stepped twice, a lantern and a flag ----------
  // (ARC-058: 24 storeys, about 370 feet, opened in December 1930. The game's own drawing of it; it carries no name.)
  function tower32(){
    const Y=MAP.TOWN_Y, x=-1290, z=-400, L=[], BR=0xd8b890, CR=0xf0e4c8, CU=0x6a9a86;
    P_.box(L,x-140,x+140,Y,ST(3),z-112,z+112,CR,1); P_.box(L,x-146,x+146,ST(3),ST(3)+8,z-118,z+118,CR,0);
    P_.box(L,x-104,x+104,ST(3)+8,ST(19),z-84,z+84,BR,1); for(const s of [-1,1]) P_.box(L,x+s*104-9,x+s*104+9,ST(3)+8,ST(19)+10,z-90,z+90,CR,0);
    P_.box(L,x-110,x+110,ST(19),ST(19)+8,z-90,z+90,CR,0); P_.box(L,x-78,x+78,ST(19)+8,ST(22),z-66,z+66,BR,1); P_.box(L,x-84,x+84,ST(22),ST(22)+7,z-72,z+72,CR,0);
    P_.box(L,x-48,x+48,ST(22)+7,ST(24),z-44,z+44,BR,1); P_.box(L,x-53,x+53,ST(24),ST(24)+6,z-49,z+49,CR,0);
    P_.cyl(L,x,ST(24)+6,z,30,40,CR,0,8); P_.dome(L,x,ST(24)+46,z,32,0.9,CU); P_.cyl(L,x,ST(24)+72,z,3,46,CR,0,8);
    winMesh(L,{name:'acw-tower32'}); W.tower32=[x, ST(14), z]; }

  // ---------- one shop in six to let: whitewash on the glass, a board over the sign ----------
  function toLet32(){ W.tolet=[]; const B=[], Y=MAP.TOWN_Y, S=fold(); let n=0;
    for(const l of W.lots||[]){ const x=(l.x0+l.x1)/2, w=l.x1-l.x0, h=Math.sin(x*0.7131+4.2)*43758.5453; if(h-Math.floor(h)>0.17 || Math.abs(x-FIN.x)<150 || S.lots.some(o=>!o.sold && o.x0<l.x1 && l.x0<o.x1)) continue;
      W.tolet.push(x); (W.shutAt=W.shutAt||[]).push([x, w, -14, 1, Y+60, 0]); const z=-12.4;
      B.push({x, y:Y+27, z, s:w*0.72, sy:30, sz:1, c:0xe8e4d8}); for(let i=0;i<3;i++) B.push({x:x+(i-1)*w*0.2, y:Y+27+(i%2)*5, z:z+0.6, s:w*0.16, sy:2.4, sz:0.5, c:0xcfcabb, rz:0.5}); n++;
      const m=new T.Mesh(new T.PlaneGeometry(Math.min(46,w*0.5),15), mat({key:'tolet', cel:false, map:signTex('tolet','TO LET',{w:256,h:84,bg:'#f0e8d0',fg:'#a3301f'})})); m.position.set(x+(n%3-1)*w*0.1, Y+31, z+1.3); m.rotation.z=(n%2?1:-1)*0.03; add(m); }
    if(B.length) batch(bwGeo('box'), B, {key:'tolet32'}); }

  // ---------- what people tell each other in 1932 (g7_tales: peopleHint) ----------
  function hints32(S){ const L=['The city’s selling lots for the back taxes. Look for the yellow posts, at the corners in the Inlet.','You could own a street, they say, for what a car costs. If you had what a car costs.','Nobody’s bid on a lot since spring.',
      'One lot’s no good to anybody. My father always said: get the whole block, or get nothing.','He bought at the top and sold at the bottom. He says he’s learned a lot.','That new tower by the park? Beautiful. You can have any room you like.',
      'They’re still building the organ for the hall. The man sleeps next to it.','Mr. Finch pays people back off a card table now. Same bow tie.','The broker’s selling apples. Nicer man than he used to be.','Don’t look up at the Pelican’s roof. The birds up there are eating fine.'];
    if(S.bk && S.bk.lots) L.push('Somebody’s buying up the Inlet. You won’t believe who.','I saw a crow sign for a lot. He dotted the i.'); if(S.macUp) L.push('The old soldier’s got a line out the door, and he feeds every one of them.'); else L.push('The old soldier on the sand looks after the new fellows. Shows them where it’s dry.');
    return L; }
  // ---------- and in September of 1929 ----------
  function hintsBm(S){ const L=['The averages have never stood so high. Never. In all of history.','My brother-in-law bought on margin. He’s bought a boat with it.','Radio stock! I don’t own a radio, but I own Radio.','They can’t build the hotels fast enough. There’s a tower going up by the park.',
      'The big hall opened in May. You could lose a circus in it.','Lots are down a little. Who wants a lot? It just sits there.','The broker’s got a new safe out on the boards. For show! He can’t remember the numbers.','A fellow told me to sell everything. We’ve stopped inviting him.',
      'Don’t look up at the Pelican’s roof. The birds up there are buying steel.']; if(!S.open) L.push('Old Finch at the Penny Savings won’t touch the market. Four and a half per cent! Poor man.'); else L.push('Finch at the savings window says he doesn’t like it. A banker who doesn’t like money!');
    if(S.match) L.push('Mrs. Finch still sells her taffy on Saturdays. Married life suits them both.'); if(S.macN) L.push('That old soldier on the sand says he’s seen it before. Seen what?'); return L; }
  function macWordsBm(S){ return [
    [['mac','A fella gave me a stock tip this morning. Me!'],['mac','I told him mine: keep your socks dry.']],
    [['mac','They all look up at that board. Nobody looks up at the weather.']],
    [['mac','When the man who shines the shoes is rich, somebody’s lying about something.']] ]; }
  function macWords32(S){ return [
    [['mac','Lots of new neighbors on the sand this year. Engineers. A dentist.'],['mac','I show ’em where it’s dry.']],
    [['mac','The city’s selling off whole streets for the taxes.'],['mac','If I had a dollar, I’d buy the corner and put a stove on it.']],
    [['mac','You want to know when it’s the bottom?'],['mac','When a man stops saying it’ll be over by spring. They stopped in March.']] ]
    .concat(S.macUp ? [[['mac','Two hundred bowls on Sunday, birds. I ran out of spoons.'],['mac','Nobody minded.']]] : []); }

