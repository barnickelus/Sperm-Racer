  // ---------- WHERE THEY COME FROM, AND WHAT THEY POINT AT: the words ----------
  // Three more things for Tony and Vinny to talk about at home in 1987 (g_birds.js says when):
  //   LIFE     their two lives and why they mean to own the town, in chapters. Each thread is told in order, a chapter at a
  //            time, and is kept from visit to visit; a chapter with a `w` waits for something to have happened first.
  //   NEWS_87  what everybody was talking about, late August to October 1987. `on` keeps one to the days it could have been said (month-day).
  //   PLACES   a street or a building, said when it is there in front of them: they turn to it, and the gold mark hangs over it.
  // What happened is from the records (HISTORY.md, "What the birds know"); the two of them, and their families, are the game's own.
  //
  // The story so far. Tony was hatched on a dome of the old Marigold. It was blown up in 1972 (as the real domed hotel on the
  // boards was, and in four goes), and nobody asked his old man. Vinny is from a fire escape behind the clubs of Kentucky
  // Avenue, where the music stopped in 1986. They met on the bricks. That winter they found a board game in the trash with the
  // whole town on it, and shook on owning it for real: Tony so that nobody can ever take a roof from anybody again, and Vinny
  // to put the lights back on in one street. (The board game is named in their talk, at the steward's word, and nowhere else: check-birds.mjs.)
  const LIFE={
    roof:[
      {id:'roof1', L:[['t','You know where I was hatched, Vin? On top of the Marigold. The OLD one. With the domes.'],['v','You tell everybody that.'],['t','On the DOME, Vin! Other guys got a tree!']]},
      {id:'roof2', L:[['t','You could see the whole town from my nest. The piers, the lights. I thought it was OURS.'],['v','How old were you?'],['t','Nine days.'],['v','That explains a lot.']]},
      {id:'roof3', L:[['v','What ever happened to the old Marigold?'],['t','They blew it UP, Vin. In ’72. Four times they hadda do it. It didn’t wanna go.'],['v','I know. I was there.'],['t','I know you were there. I’m TELLIN’ it.']]},
      {id:'roof4', L:[['t','My old man wouldn’t get off the roof. They sent up a guy with a BROOM.'],['v','What’d he say?'],['t','He said, “Nobody asked me.” And nobody DID, Vin. That’s what gets me.']]},
      {id:'roof5', L:[['t','That’s why I’m gonna own this town. You own the roof, they gotta ASK ya.'],['v','And what do you tell ’em?'],['t','I tell ’em no! Anybody’s got a nest up there, it STAYS up!'],['v','That’s the smartest thing you ever said, and nobody heard it but me.']]},
      {id:'roof6', L:[['v','Where’s your old man now?'],['t','Margate. On a garage. He says it’s QUIET.'],['v','You ever tell him? About ownin’ the city?'],['t','When it’s done. I’m gonna fly him over it, real slow, and not say NOTHIN’.']]},
      {id:'roof7', w:c=>c.f27, L:[['t','I saw my house, Vin. In ’27. It was just STANDIN’ there.'],['v','I know. You didn’t talk for a whole minute.'],['t','We buy the block. And when the guy with the broom shows up, I’m the LANDLORD!']]},
      {id:'roof8', w:c=>c.held, L:[['t','We own a piece of it, Vin. Real sand. With a PAPER.'],['v','You gonna tell your old man?'],['t','Not yet. First I wanna get him a ROOF.']]} ],
    porch:[
      {id:'porch1', L:[['t','Where’d you grow up, Vin? You never SAY.'],['v','Kentucky Avenue. On a fire escape, behind a nightclub.'],['t','That sounds LOUD.'],['v','I was four before I found out people sleep.']]},
      {id:'porch2', L:[['v','They had a show back there at six in the mornin’. The breakfast show.'],['t','Who goes to a show at SIX?'],['v','Everybody who got there at midnight.']]},
      {id:'porch3', L:[['v','My old man used to lean out to see the dancers. That’s how he fell out of the nest.'],['t','Every NIGHT?'],['v','Twice on Saturdays.']]},
      {id:'porch4', L:[['v','The drummer taught me how to count. He didn’t know it.'],['t','How high can you GO?'],['v','Four. Then it starts over. It’s all I ever needed.']]},
      {id:'porch5', L:[['v','The last club closed last year. My ma still looks over there at night.'],['t','At WHAT?'],['v','At where the sign was.']]},
      {id:'porch6', L:[['t','Say you owned the whole town, Vin. What do you do FIRST?'],['v','I’d put the lights back on Kentucky Avenue.'],['t','That’s IT?'],['v','And a bench. My ma’s got bad feet.']]},
      {id:'porch7', w:c=>c.f27, L:[['v','I heard it, Tony. Back in ’27. A piano, on my street.'],['t','Was it GOOD?'],['v','I couldn’t tell. I had somethin’ in my eye. Both eyes.']]} ],
    us:[
      {id:'us1', L:[['t','You remember the day we met, Vin?'],['v','You were sittin’ on a pile of bricks.'],['t','That was my HOUSE!'],['v','I know. I said, “Nice bricks.”']]},
      {id:'us2', L:[['v','I only came for the doorknobs. They were brass.'],['t','I just lost my HOUSE, and this guy’s lookin’ for DOORKNOBS.'],['v','I gave you half a pretzel.'],['t','The SMALL half!']]},
      {id:'us3', L:[['t','You still got that tile? Off my dome? The yellow one?'],['v','I might.'],['t','Where? Where IS it?'],['v','Why do you think I wear the scarf?']]},
      {id:'us4', L:[['v','Remember the winter we found the Monopoly set? In the trash, behind the motel?'],['t','The whole TOWN, Vin! On a piece of cardboard! With PRICES!'],['v','You bought the Boardwalk every time. You went broke every time.'],['t','But I OWNED it! Ten minutes! Best ten minutes of my life!']]},
      {id:'us5', L:[['v','I always bought the cheap ones. Baltic. Mediterranean.'],['t','And you always WON. It made me SICK.'],['v','Nobody looks at the cheap ones. It’s a strategy. It’s also my personality.']]},
      {id:'us6', L:[['t','And that’s the night I said it, Vin. Someday we’re gonna own it for REAL.'],['v','You spit in your wing, and we shook on it.'],['t','And what’d you say?'],['v','I said sure. I figured you’d forget.'],['t','Do I look like I FORGOT?']]},
      {id:'us7', L:[['v','You know who thought up Monopoly? A lady. To show everybody how bad landlords are.'],['t','And what’d people DO?'],['v','They all wanted to be the landlord.'],['t','I LIKE that lady.']]},
      {id:'us8', L:[['t','What’s that word? When one guy owns the WHOLE town?'],['v','Lonely.'],['t','No. It’s a LONGER word.']]} ],
    years:[
      {id:'years1', L:[['t','You remember ’76, Vin? The night they voted the casinos IN?'],['v','They said now everybody’s gonna get rich.'],['t','And SOMEBODY did!'],['v','Yeah. I been lookin’ for the guy.']]},
      {id:'years2', L:[['v','When the first casino opened, there was a line down the boards. They had signs up, how long the wait was.'],['t','And the first BET, Vin? The very first one?'],['v','Ten bucks. He lost it.'],['t','What a TOWN!']]},
      {id:'years3', L:[['t','I tried out for the lounge in ’80. I got a standin’ OVATION, Vin.'],['v','They stood up to leave, Tony.'],['t','They were STANDIN’!']]},
      {id:'years4', L:[['t','Tell ’em how you got thrown out of the blackjack, Vin. For COUNTIN’!'],['v','They can’t throw you out for countin’. The judge said. In this state you’re allowed.'],['t','So what’d they throw you out FOR?'],['v','Bein’ a crow.']]},
      {id:'years5', L:[['t','The umbrella business, in ’83. “Nice umbrella, lady. Shame if somethin’ LANDED on it.”'],['v','We made eleven bucks.'],['t','And a SANDWICH!']]},
      {id:'years6', L:[['v','When we were kids there was old ladies on every porch back there.'],['t','Now it’s all LOTS.'],['v','Some guy’s sittin’ on every lot, waitin’ on a price. Nobody’s sittin’ on a porch.']]},
      {id:'years7', L:[['t','I love this town, Vin. And it never calls me BACK.'],['v','It’s busy. It’s got thirty-three million people comin’ over.'],['t','I’d CLEAN, if I had thirty-three million people comin’ over!']]} ],
    plan:[
      {id:'plan1', L:[['t','When I own this town, everybody gets free fries. FRIDAYS.'],['v','How do you pay for that?'],['t','With the OTHER fries.']]},
      {id:'plan2', L:[['t','I’m puttin’ up a statue. Right on the boards. Me, with my wings OUT.'],['v','Where am I?'],['t','You’re on the PLAQUE, Vin.'],['v','What’s it say?'],['t','“Vin was here, too.”']]},
      {id:'plan3', L:[['v','You know what a landlord does, Tony? He fixes toilets.'],['t','I’ll get a GUY for that.'],['v','Who?'],['t','How are you with TOILETS, Vin?']]},
      {id:'plan4', L:[['v','How much we got saved up? For buyin’ the city?'],['t','Eleven bucks and a BUTTON.'],['v','What’s a city go for?'],['t','It’s a NICE button, Vin.']]},
      {id:'plan5', L:[['t','I’m gonna name the streets after people we KNOW. Carmine Avenue!'],['v','What’s on Carmine Avenue?'],['t','Nothin’. He owes EVERYBODY.']]},
      {id:'plan6', L:[['v','Why the whole city, Tony? Why not just one nice lamp?'],['t','’Cause they TAKE the lamp, Vin. They always take the lamp. You gotta own what it’s BOLTED to.'],['v','Huh. I never thought of that.']]},
      {id:'plan7', w:c=>c.fN, L:[['v','You still wanna own it? After what we saw? In the cold one?'],['t','NOW I wanna own it. Look what happens when nobody DOES.'],['v','Put that on the statue.']]} ],
    // what they have been up to since, and how they got to 1987 ("maybe some talk about their situations and what they've been up to to get to 87", the steward, 2026-12-27)
    jobs:[
      {id:'jobs1', L:[['t','In ’84 we had the TOUR, Vin! “See Atlantic City with the guys who KNOW it!”'],['v','We got one lady. She wanted the bathroom.'],['t','And we FOUND it for her!']]},
      {id:'jobs2', L:[['v','’85, you were in the fight game.'],['t','A hundred and forty-two shows that year! And I was in the CORNER!'],['v','You were on the bucket.'],['t','The bucket’s IN the corner, Vin!']]},
      {id:'jobs3', L:[['t','Last summer they put a million yards of sand on this beach. And who SUPERVISED?'],['v','A guy with a clipboard.'],['t','And who was SITTIN’ on the clipboard?']]},
      {id:'jobs4', L:[['v','Then you sold the sand.'],['t','By the BAG! “Genuine Inlet sand!” To people standin’ ON it!'],['v','We sold two.'],['t','We sold ONE. I know it was you, Vin.']]},
      {id:'jobs5', L:[['v','That was some winter, after. We split a french fry for Christmas.'],['t','You gave me the end with the SALT.'],['v','You were shakin’. I figured it’d fall off anyway.']]},
      {id:'jobs6', L:[['t','And this spring I got us a CAR!'],['v','It was a shoppin’ cart, Tony.'],['t','It had WHEELS!'],['v','It had three.']]},
      {id:'jobs7', L:[['v','So that’s the last four years. A lady, a bucket, some sand and a cart.'],['t','That’s called EXPERIENCE, Vin. You can’t BUY that!'],['v','Nobody’s tryin’ to.']]} ],
    home:[
      {id:'home1', L:[['t','You still in that AWNIN’, Vin?'],['v','It’s a nice awnin’. It’s got a stripe.'],['t','What do you do when they roll it UP?'],['v','I get thin.']]},
      {id:'home2', L:[['v','How’s the lamp?'],['t','Ocean view. Third from the stairs. HEATED!'],['v','It’s a bulb, Tony.'],['t','It’s heated by a BULB!']]},
      {id:'home3', L:[['v','Your bulb went out in March. You moved in with me for a week.'],['t','I was CHECKIN’ on ya!'],['v','You kick.'],['t','It’s a small AWNIN’!']]},
      {id:'home4', L:[['t','My ma calls me every mornin’. From MARGATE!'],['v','I know. She don’t use a phone.'],['t','“ANTHONY! You EATIN’?”'],['v','I started answerin’ her. It’s faster.']]},
      {id:'home5', L:[['v','My ma wants to know when I’m gettin’ a tree.'],['t','So what do you TELL her?'],['v','I said they made ’em all into parkin’.'],['t','What’d she SAY?'],['v','She said, “Then get a car.”']]},
      {id:'home6', L:[['t','You ever think we shoulda LEFT? My brother Richie left. He’s in PHILLY.'],['v','How’s he doin’?'],['t','He’s on a COURTHOUSE!'],['v','On it, or in it?'],['t','...I didn’t ASK.']]},
      {id:'home7', L:[['v','Thirty-four years old, and what’ve I got? A scarf and a stripe.'],['t','You got ME, Vin!'],['v','I was gettin’ to that. I was goin’ from good to bad.']]} ],
    ways:[
      {id:'ways1', L:[['v','Why do you fix your hair before you hit the wall?'],['t','’Cause AFTER’S too late, Vin!']]},
      {id:'ways2', L:[['t','You COUNT things. At night. I HEAR you.'],['v','One, two, three, four. Then I know the lamps are all there.'],['t','And if you only get THREE?'],['v','Then I come and check on you.']]},
      {id:'ways3', L:[['t','There’s one lamp I don’t LAND on, and I don’t TALK about it.'],['v','Which one?'],['t','Vin! I just SAID!']]},
      {id:'ways4', L:[['v','You give names to your french fries.'],['t','Only the BIG ones.'],['v','And then you feel bad.'],['t','I feel bad AND full, Vin. It’s complicated.']]},
      {id:'ways5', L:[['t','How many doorknobs you got NOW?'],['v','Nineteen.'],['t','You don’t got a DOOR, Vin!'],['v','I’m workin’ up to it.']]},
      {id:'ways6', L:[['v','You know you sing when you fly?'],['t','It’s a GIFT, Vin!'],['v','I know. I been lookin’ for the receipt.']]} ] };

  const NEWS_87=[
    {id:'n_dirty', L:[['t','That dance movie, Vin! The guy lifts the girl right over his HEAD!'],['v','You tried that at the pool.'],['t','She was HEAVIER than she looked.'],['v','She was a pelican, Tony.']]},
    {id:'n_boards', L:[['t','There’s a movie with a BOARDWALK, Vin, and it’s full of VAMPIRES!'],['v','What do they do?'],['t','They come out at night, they get you inside, and they suck you DRY!'],['v','Tony. That’s a casino.']]},
    {id:'n_robo', L:[['t','They got a movie, a cop gets killed, and they turn him into a ROBOT!'],['v','Does he still get the free coffee?'],['t','He don’t DRINK coffee, Vin. He’s a ROBOT.'],['v','Then what’s he do it for?']]},
    {id:'n_date', on:'09-18 10-20', L:[['v','There’s a movie where a guy has one date, and it wrecks his whole life.'],['t','What’d she COOK?'],['v','You don’t wanna know.']]},
    {id:'n_bride', on:'10-09 10-20', L:[['t','This movie’s got a GIANT, it’s got a pirate, it’s got sword FIGHTS!'],['v','How’s it end?'],['t','Kissin’.'],['v','You cried.'],['t','A guy in front of me had an ONION!']]},
    {id:'n_trek', on:'09-28 10-20', L:[['v','That spaceship show’s back. All new guys. The captain’s bald.'],['t','A BALD captain? Who’s gonna LISTEN to him?'],['v','What about the eagle?'],['t','Everybody’s gotta bring up the EAGLE!']]},
    {id:'n_bamba', on:'08-29 09-18', L:[['t','I know ALL the words to “La Bamba”, Vin!'],['v','What’s it mean?'],['t','It means, “The BAMBA”!']]},
    {id:'n_bad', on:'08-31 09-25', L:[['t','Michael’s got a new record. He’s BAD now. It says so on the FRONT.'],['v','He’s got buckles all over him.'],['t','What’s he think’s gonna fall OFF?']]},
    {id:'n_crown', on:'09-13 09-19', L:[['t','Fifty-one girls, Vin, and ONE crown!'],['v','What do the other fifty get?'],['t','A bus ride. Same as EVERYBODY.']]},
    {id:'n_queen', on:'09-20 10-04', L:[['v','Michigan won the crown. She’s gonna be a nurse.'],['t','I could USE a nurse!'],['v','You could use a doctor.']]},
    {id:'n_strike', on:'09-22 10-03', L:[['t','The football guys QUIT, Vin! The whole league! They walked OUT!'],['v','Can we do that?'],['t','From WHAT?']]},
    {id:'n_subs', on:'10-04 10-15', L:[['t','They’re lettin’ ANYBODY play football now! I’m gonna try OUT!'],['v','You’d have to grab a ball outta the air.'],['t','See? There’s always a CATCH.']]},
    {id:'n_tyson', on:'10-12 10-16', L:[['t','Tyson’s at the Hall, FRIDAY! I’m watchin’ from the RAFTERS!'],['v','You got a ticket?'],['t','I got WINGS, Vin. It’s the same THING.']]},
    {id:'n_seven', on:'10-17 10-20', L:[['v','Seven rounds with Tyson. And the guy won a gold medal once.'],['t','So he had somethin’ to hold ON to!'],['v','He was holdin’ on to Tyson.']]},
    {id:'n_dome', on:'10-17 10-20', L:[['t','They’re playin’ the World Series INDOORS! Under a ROOF!'],['v','So there’s no gulls.'],['t','Who do you think it’s AIMED at?']]},
    {id:'n_top', on:'08-25 09-12', L:[['v','It says here stocks never been so high. Everybody’s rich.'],['t','I ain’t RICH!'],['v','Everybody that’s people.']]},
    {id:'n_braces', on:'08-22 10-13', L:[['t','Them guys in the SUSPENDERS, Vin. They buy a company at breakfast and sell it at lunch!'],['v','What do they make?'],['t','They make LUNCH, Vin!']]},
    {id:'n_slip', on:'10-14 10-18', L:[['v','The market fell a hundred points.'],['t','Is that BAD?'],['v','You ever fall a hundred of anything?'],['t','I fell off the HALL once. The first ninety-nine are FINE.']]},
    {id:'n_black', on:'10-19 10-20', L:[['t','Five hundred points! In one DAY! There’s guys in SUITS cryin’ on the boards!'],['v','Are they finishin’ their sandwiches?'],['t','VIN!'],['v','I’m only askin’.']]},
    {id:'n_shoes', L:[['v','There’s needles washin’ up on the beach. It’s in the paper.'],['t','So put SHOES on!'],['v','We don’t got shoes, Tony.'],['t','So don’t LAND!']]},
    {id:'n_lot', L:[['v','A casino gave a lady half a million bucks for one little lot.'],['t','What’d they PUT on it?'],['v','Cars.'],['t','I been SLEEPIN’ on a lot! For FREE! Like a JERK!']]},
    {id:'n_norail', L:[['t','There’s no TRAIN, Vin! How’s a big shot supposed to ARRIVE in this town?'],['v','On the bus. They give you fifteen bucks in quarters.'],['t','What TIME’S the bus?']]},
    {id:'n_wage', L:[['t','Three thirty-five an hour, Vin! It ain’t gone up in SIX YEARS!'],['v','What do we get?'],['t','Are we gettin’ PAID?']]},
    {id:'n_drivein',L:[['v','Twelve casinos, and there’s no picture house left in this town.'],['t','So go to a drive-in. Sit on a station wagon. You got a ROOF, you got a SHOW, you got a guy with nachos.']]},
    {id:'n_frank',  L:[['t','Sinatra’s still singin’ on the boards, Vin! SINATRA!'],['v','He used to come by Kentucky Avenue after his own show. Four in the mornin’. He’d get up and sing.'],['t','And you HEARD him?'],['v','Heard him? I was tryin’ to sleep.']]},
    {id:'n_tapes',  L:[['v','They can tape a show now and watch it later.'],['t','My cousin Carmine’s got two hundred TAPES.'],['v','He watch any?'],['t','He’s waitin’ for LATER.']]},
    {id:'n_heads',  L:[['t','They all got headphones on! How’s anybody supposed to HEAR me?'],['v','Now you know why they invented ’em.']]},
    {id:'n_arm',    L:[['v','One slot machine makes two hundred thirty-seven bucks a day.'],['t','It don’t even MOVE!'],['v','It’s only got the one arm.'],['t','I got TWO! What am I doin’ WRONG?']]},
    {id:'n_home',   L:[['v','Thirty-three million people come here every year. You know how many live here?'],['t','How many?'],['v','Thirty-eight thousand.'],['t','So who’s HOME?'],['v','That’s what I been sayin’.']]},
    {id:'n_organ',  L:[['v','The biggest pipe organ in the world’s in the Hall. Thirty-three thousand pipes.'],['t','What’s it PLAY?'],['v','Nothin’. It’s broke.'],['t','So it’s YOU, Vin.'],['v','It’s taller.']]},
    {id:'n_beatle', L:[['t','The Beatles played this town in ’64! My ma heard the whole thing from the ROOF!'],['v','What’d she think?'],['t','She said, “Turn it DOWN.”']]},
    {id:'n_miss',   L:[['t','Every September, fifty girls ride right past my LAMP, Vin. WAVIN’!'],['v','They wave at everybody.'],['t','There’s a LOOK, Vin. You wouldn’t know.']]},
    // (more of the town as it was that year: research/ TOP-054, FUN-055, MAP-040, BRD-036, BRD-037, TRN-048, TRN-051)
    {id:'n_shoobie',L:[['v','What’s a shoobie, anyhow?'],['t','Somebody from outta town! Brings his lunch in a SHOE box!'],['v','So he’s got lunch.'],['t','...I LOVE them people, Vin!']]},
    {id:'n_pier',   L:[['v','They’re fixin’ up that big pier. It’s been shut since the seventies, all but the front.'],['t','What’s in the BACK?'],['v','They keep stuff in it.'],['t','Ocean on three SIDES, Vin! And it’s a CLOSET!']]},
    {id:'n_copter', L:[['v','They land helicopters on that old pier now. For the big gamblers.'],['t','I been landin’ out there for YEARS!'],['v','Nobody runs out with a carpet.'],['t','They run out with a BROOM, Vin. It’s a START.']]},
    {id:'n_billion',L:[['t','Five BILLION in jackpots, Vin! It’s on the BILLBOARD!'],['v','It don’t say what they put in to get it.'],['t','What’d they put IN?'],['v','I don’t know. They ran outta billboard.']]},
    {id:'n_hands',  L:[['t','All the stars put their hands in the cement out front of that casino! I’m in there TOO!'],['v','You landed in it.'],['t','I made an IMPRESSION, Vin!'],['v','It was your face.']]},
    {id:'n_tram',   L:[['t','They got a little yellow BUS on the boards now! I RACED it, Vin!'],['v','I saw. A lady with a cane beat you both.']]},
    {id:'n_cab',    L:[['v','You know how to read a cab? If the light’s on, there’s nobody in there.'],['t','So it’s the opposite of YOU!'],['v','...That was good, Tony.'],['t','I KNOW! Did anybody HEAR it?']]} ];

  // y: the years it is said in. st: a cross street, by its old name (the mark hangs over its signpost); at: somewhere else;
  // here: said of the boards they are over, wherever that is. r: from how far off.
  const pHotel=id=>()=>{ const h=HOTELS.find(q=>q.id===id); return h && [h.cx, h.top+20, h.cz]; };
  const PLACES=[
    {id:'kent',   y:'87', st:'Kentucky Avenue', L:[['v','That’s my street, down there. Kentucky Avenue.'],['t','It’s QUIET.'],['v','It never used to be. You couldn’t sleep till seven in the mornin’. It was beautiful.']]},
    {id:'illin',  y:'87', st:'Illinois Avenue', L:[['v','That was Illinois Avenue. They named it over. It’s Martin Luther King now.'],['t','In Monopoly it’s still ILLINOIS.'],['v','Monopoly never had to grow up.']]},
    {id:'parkpl', y:'87', st:'Park Place', L:[['t','PARK Place, Vin! In Monopoly that’s a FORTUNE!'],['v','It’s one block long.'],['t','It’s a classy BLOCK.']]},
    {id:'james',  y:'87', st:'St. James Place', L:[['v','St. James. Tennessee. New York. In Monopoly, that’s where the money is.'],['t','Not the BOARDWALK?'],['v','Everybody wants the Boardwalk. Everybody lands on St. James.']]},
    {id:'jersey', y:'87', st:'New Jersey Avenue', L:[['v','The streets to the beach are states. The ones along the beach are oceans.'],['t','So where’s New JERSEY?'],['v','Next to Connecticut.'],['t','That ain’t where New Jersey IS, Vin!']]},
    {id:'charles',y:'87', at:()=>[3990, MAP.DECK_Y+110, -40], L:[['v','There was a St. Charles Place right around here. It’s on the Monopoly board.'],['t','So where’d it GO?'],['v','They put a casino on it. In the spring.'],['t','You can’t put a casino on a STREET! That’s CHEATIN’!']]},
    {id:'inlet',  y:'87', st:'New Hampshire Avenue', L:[['v','That’s the Inlet. They emptied it out, waitin’ on the casinos.'],['t','When are they COMIN’?'],['v','It’s been eleven years.'],['t','So any DAY now!']]},
    {id:'baltic', y:'87', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+120, MAP.ARCTIC-120], r:1000, w:()=>me().r.z<-500, L:[['v','Back there’s Baltic and Mediterranean. The cheap ones, in Monopoly.'],['t','Who LIVES there?'],['v','The people who make the beds.'],['t','How come that ain’t on the GAME?']]},
    {id:'melrose',y:'87', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+120, MAP.ARCTIC-120], r:1000, w:()=>me().r.z<-500, L:[['v','The city tried to change Baltic and Mediterranean. They were gonna call it Melrose Avenue.'],['t','MELROSE? What is it, a PERFUME?'],['v','The whole country yelled at ’em. They left it alone.'],['t','See? People CARE about this town!'],['v','They care about Monopoly.']]},
    {id:'milk',   y:'87', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+110, MAP.ATLANTIC], r:800, w:()=>me().r.z<-300, L:[['v','Atlantic Avenue. We got twelve casinos and one supermarket.'],['t','So where do people get MILK?'],['v','Nobody comes here for milk, Tony.']]},
    {id:'ventnor',y:'87', at:()=>[-7420, MAP.DECK_Y+110, -60], r:900, L:[['t','VENTNOR, Vin! Like in Monopoly! It’s REAL!'],['v','They’re all real, Tony. That’s where they got ’em.'],['t','What’s next, there’s a real BOARDWALK?'],['v','You live on it.']]},
    {id:'marven', y:'87', at:()=>[-8400, MAP.TOWN_Y+130, -520], r:1000, L:[['v','That’s Marven Gardens over there. With an E.'],['t','In Monopoly it’s got an I!'],['v','They spelled it wrong. Fifty years, and nobody fixed it.'],['t','That’s what I’m SAYIN’, Vin! This town needs an OWNER!']]},
    {id:'domes',  y:'87', at:pHotel('marigold'), r:1100, L:[['t','See them two little domes? That’s where my house was. The REAL one.'],['v','They kept two. For old times’ sake.'],['t','They kept two LITTLE ones. Like a TIP.']]},
    {id:'mirrors',y:'87', at:pHotel('gull'), r:1100, L:[['t','The Golden GULL, Vin! That’s my FAMILY! You think I see a nickel?'],['v','You see yourself. Thirty floors of it.'],['t','That’s true. I DO see that.']]},
    {id:'says_no',y:'87', at:pHotel('pelican'), r:900, L:[['v','The casino guys keep makin’ offers on the old Pelican. She keeps sayin’ no.'],['t','Who says NO to them guys?'],['v','Somebody who likes her house.'],['t','I like HER.']]},
    {id:'ship',   y:'87', at:()=>W.ballroom && [W.ballroom[0], W.ballroom[1]+160, W.ballroom[2]], r:1000, L:[['v','A ship that don’t go nowhere, full of stuff nobody needs.'],['t','It’s got a FOOD court, Vin!'],['v','I didn’t say I don’t relate.']]},
    {id:'tower',  y:'87', at:()=>W.hipp, r:1000, L:[['t','That’s where they had the HORSE, Vin! Off a TOWER! Into a TANK!'],['v','Four times a day. They quit it in the seventies.'],['t','What’s the horse do NOW?'],['v','I hope he’s lyin’ down.']]},
    {id:'gauge',  y:'87', at:()=>W.hipp, r:1000, L:[['v','They had a gizmo out on that pier to measure the ocean. It said the ocean was comin’ up.'],['t','WAS it?'],['v','No. So many people came to see the horse, the pier went down.'],['t','Now THAT’S an audience!']]},
    {id:'steps',  y:'87', at:()=>W.lighthouse, r:1100, L:[['v','Two hundred twenty-eight steps in that lighthouse. A guy climbed it every night.'],['t','What FOR?'],['v','So nobody’d get hurt.'],['t','And what’d they GIVE him?'],['v','They shut it off.']]},
    {id:'dumped', y:'87', at:()=>W.lighthouse, r:1100, L:[['t','What’s a lighthouse doin’ way back HERE? There’s no WATER!'],['v','There used to be. The ocean left.'],['t','It got DUMPED?'],['v','And it’s still standin’ there, all dressed up.']]},
    {id:'garage', y:'87', at:()=>W.lucy, r:1200, L:[['t','There’s LUCY! And that’s my ma’s garage, right behind her! WAVE, Vin!'],['v','Which one’s your ma?'],['t','The one not WAVIN’.']]},
    {id:'elephant',y:'87',at:()=>W.lucy, r:1200, L:[['v','You know why they built her? To sell lots. A guy took people up top and showed ’em the sand.'],['t','An ELEPHANT? To sell SAND?'],['v','Look around. Somebody bought it.'],['t','Vin. We need an ELEPHANT.']]},
    {id:'mylot',  y:'87', at:()=>{ const x=me().r.x<200 ? -5200 : 5600; return [x, MAP.TOWN_Y+230, -200]; }, r:900, L:[['t','You see that empty lot, Vin? I got it all picked OUT.'],['v','What’re you gonna put on it?'],['t','ME. In LIGHTS.'],['v','That’s some electric bill.']]},
    {id:'doormat',y:'87', here:1, L:[['v','You know why they built the boardwalk? Sand. People tracked it in the hotels.'],['t','So the greatest street in the WORLD is a DOORMAT?'],['v','Since 1870. Wipe your feet.']]},
    {id:'taffy',  y:'87', here:1, L:[['v','Salt water taffy. The ocean flooded some guy’s store, and he sold it anyway.'],['t','Is that TRUE?'],['v','That’s the story.'],['t','It’s the most Atlantic City thing I ever HEARD.']]},
    // the old town: his house, and his street
    {id:'m27',    y:'27', at:pHotel('marigold'), r:1200, L:[['t','Vin. That’s my DOME. That’s my HOUSE, Vin. It ain’t even OLD yet.'],['v','So go sit on it.'],['t','Gimme a minute.']]},   // (as at the first sight of it: g_events_lines)
    {id:'k27',    y:'27', st:'Kentucky Avenue', L:[['v','Kentucky Avenue. You hear that? That’s a piano. That’s my street.'],['t','You okay, Vin?'],['v','My ma’s not even an egg yet. And it already sounds like her.']]},
    {id:'g27',    y:'27', here:1, L:[['t','It’s MONOPOLY, Vin! You pay the man, you get the LOT! It’s the game, only it’s REAL!'],['v','They didn’t even make the game yet.'],['t','So nobody knows the RULES!'],['v','You never did.']]},
    {id:'l27',    y:'27 29', at:()=>W.lighthouse, r:1200, L:[['v','The lighthouse is lit, Tony. There’s somebody up there.'],['t','It’s the guy with the STEPS!'],['v','Don’t wave. He’s workin’.']]},
    {id:'m29',    y:'29', at:pHotel('marigold'), r:1000, L:[['t','That’s my HOUSE, Vin. Half the windows are DARK.'],['v','It makes it. It’s got forty-three years yet.'],['t','Don’t do the MATH, Vin.']]},
    // the winter of 2027: what is left of them
    {id:'know',   y:'nw', st:'Kentucky Avenue', L:[['v','That’s my street. Kentucky Avenue.'],['t','There’s nothin’ THERE, Vin.'],['v','There’s the pole. My ma’s nest was right over that pole.'],['t','We’re gonna get it BACK.'],['v','Sure, Tony.'],['t','I MEAN it, Vin.']]},
    {id:'mnow',   y:'nw', at:pHotel('marigold'), r:1100, L:[['t','They still got my two little domes, Vin. Now they’re GLASS.'],['v','You can see right through ’em.'],['t','You always COULD, Vin.']]},
    {id:'cheap',  y:'nw', here:1, L:[['t','You know what this is, Vin? This is when you BUY.'],['v','It’s cheap ’cause nobody wants it.'],['t','I want it.'],['v','Yeah. Me too.']]},
    // and how it wears its twenty lean years (d8_worn.js; the steward, 2026-12-23: "a little more ragged and collapsed economically")
    {id:'w_burnt', y:'nw', at:()=>W.burnt && [(W.burnt.x0+W.burnt.x1)/2, W.burnt.top+14, W.burnt.z], r:620, L:[['v','That one had a fire.'],['t','The TAFFY place? Aw, NO! I ate outta that garbage can!'],['v','Best can on the boards.'],['t','It was like a second HOME, Vin.']]},
    {id:'w_hole',  y:'nw', at:()=>[HOLE.x, MAP.DECK_Y+44, HOLE.z], r:560, L:[['t','There’s a HOLE in the Boardwalk! A HOLE!'],['v','They been fixin’ it since 2019. There’s a sign.'],['t','What are they usin’? SPOONS?']]},
    {id:'w_lease', y:'nw', here:1, L:[['v','For lease. For lease. Closed. For lease.'],['t','Who’s this LEASE guy? He owns EVERYTHING!'],['v','...Yeah, Tony. He’s doin’ great.']]},
    {id:'w_heron', y:'nw', at:pHotel('heron'), r:1000, L:[['t','That’s the HERON! They turned it OFF!'],['v','There’s a letter gone. It says THE HE ON.'],['t','The he on WHAT?'],['v','I don’t think they ever found out.']]},
    {id:'w_gull',  y:'nw', at:pHotel('gullLot'), r:900, L:[['t','Where’s the Golden GULL? There was a whole casino there THIS MORNIN’!'],['v','It’s twenty bucks to park on it.'],['t','They knocked down a PALACE for a parkin’ spot?'],['v','It’s got four cars in it. It’s the busiest place in town.']]},
    {id:'w_pave',  y:'nw', at:()=>me().r.z<-1000 && me().r.z>-1700 ? [me().r.x+(Math.sin(me().r.head||0)<0?-1:1)*330, MAP.TOWN_Y+30, MAP.ATLANTIC] : null, r:700, L:[['v','Somebody put down a nice new street.'],['t','FINALLY! That’s what I’m TALKIN’ about!'],['v','Now look at the sidewalk.'],['t','...They ran outta money at the CURB?']]},
    {id:'w_patch', y:'nw', here:1, L:[['v','The boards are all different colors.'],['t','It’s a PATCH job! I knew a guy with a toupee like that!'],['v','Did it work?'],['t','From very far AWAY.']]},
    {id:'w_may',   y:'nw', here:1, L:[['t','They’re all closed till MAY! What do people DO here in the winter?'],['v','Same as us. They wait for somebody to drop somethin’.']]},
    {id:'w_slots', y:'nw', here:1, w:()=>(ROAD.seen.ph|0)>5, L:[['v','They got the slot machines in the phones now. You don’t even gotta come here.'],['t','So you can lose your house from your own HOUSE?'],['v','You save on parkin’.']]},
    {id:'w_then',  y:'nw', here:1, L:[['t','It was PACKED here, Vin! This mornin’! You couldn’t land without steppin’ on a GUY!'],['v','I miss the guy.']]},
    {id:'w_porch', y:'nw', at:()=>me().r.z<-1700 ? [me().r.x+(Math.sin(me().r.head||0)<0?-1:1)*330, MAP.TOWN_Y+90, MAP.ARCTIC-120] : null, r:700, L:[['v','This block’s nice, though. Somebody paints that porch every year.'],['t','That’s who I’d give the KEYS to, Vin.'],['v','Of the city?'],['t','Of the whole THING.']]} ];
