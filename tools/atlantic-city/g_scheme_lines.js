  // ---------- TONY'S SCHEMES: the words (the steward, 2026-12-22: "Tony's always coming up with get rich quick schemes") ----------
  // He pitches whatever is in front of him, and Vinny, who has eleven bucks and a button to look after, takes it apart. A good many
  // come back: a scheme that was tried has a flop to tell of later, and some of the ones Vinny laughed at in 1987 turn out to be
  // what the whole world is doing in 2027, without Tony. In 1927 and 1929 he is a bird who knows what comes next, which is worse.
  //   y      the years it can be said in (only when they have worked out where they are)
  //   on     where they have to be: boards, sand, sea, town          see   what somebody near has to be doing (birdSees, g_birds.js)
  //   after  the scheme it is the end of: said some minutes after that one, or in another year
  // No company, brand or person of business is named (check-birds.mjs). What is true in them: HISTORY.md, "Tony's schemes".
  const SCHEMES=[
    // 1987, at home
    {id:'s_sand',  y:'87', on:'sand', L:[['t','Sand, Vin! It’s just LYIN’ here! We bag it, five bucks a bag!'],['v','Who buys sand?'],['t','OHIO!']]},
    {id:'s_air',   y:'87', on:'boards sea', L:[['t','Salt air in a CAN. You open it, you’re down the shore!'],['v','What’s in the can?'],['t','Nothin’! That’s the beauty of it! No OVERHEAD!']]},
    {id:'s_water', y:'87', L:[['t','Picture this, Vin. Water. In a BOTTLE. A buck fifty.'],['v','It comes out of the wall for free.'],['t','Not in a BOTTLE it don’t!'],['v','That’s the dumbest one yet.']]},
    {id:'s_phone', y:'87', L:[['t','A telephone with no WIRE. You carry it around in your pocket!'],['v','Who wants to get called at the beach?'],['t','Everybody! It’s the FUTURE!'],['v','Then the future can leave a message.']]},
    {id:'s_self',  y:'87', L:[['t','A camera that points at YOU. You take your OWN picture!'],['v','Who wants forty pictures of himself?'],['t','I do!'],['v','Okay. So that’s one customer.']]},
    {id:'s_couch', y:'87', L:[['t','We rent out the couch. To STRANGERS.'],['v','We don’t have a couch.'],['t','So first we get a COUCH!']]},
    {id:'s_ride',  y:'87', on:'town boards', L:[['t','You need a ride? You pay a guy. A REGULAR guy. In his own CAR.'],['v','That’s called gettin’ kidnapped.'],['t','It’s called TRANSPORTATION!']]},
    {id:'s_bus',   y:'87', on:'town boards', L:[['t','Vin! They give you a roll of quarters just for gettin’ off the BUS!'],['v','So?'],['t','So we get off the bus. All DAY.'],['v','We never got on, Tony.'],['t','That’s how they CATCH ya.']]},
    {id:'s_park',  y:'87', on:'town', L:[['t','People pay to leave their car on NOTHIN’, Vin! We GOT nothin’!'],['v','We got less than that.'],['t','So we start SMALL!']]},
    {id:'s_payph', y:'87', on:'boards town', L:[['t','One pay phone outta ten, somebody left a quarter in it. Say there’s forty phones. Do the MATH!'],['v','I did. It’s a dollar.']]},
    {id:'s_cards', y:'87', L:[['t','Baseball cards, Vin! Grown men are payin’ fifty bucks for a piece of CARDBOARD!'],['v','I live in cardboard.'],['t','So you’re SITTIN’ on a fortune!']]},
    {id:'s_shade', y:'87', see:'lie', L:[['t','Shade! We stand over ’em and charge by the MINUTE!'],['v','You’re nine inches wide.'],['t','So we start with the FACE.']]},
    {id:'s_umb',   y:'87', on:'sand', L:[['t','Umbrella insurance! Two bucks. It blows away, we COVER it.'],['v','And when it blows away?'],['t','I’m a BIRD, Vin! What are they gonna do?']]},
    {id:'s_spot',  y:'87', on:'sand', L:[['t','We save you a spot on the beach. You tip the BIRD.'],['v','How do we save it?'],['t','I stand on it and look CRAZY.'],['v','Finally. Somethin’ you trained for.']]},
    {id:'s_fort',  y:'87', see:'bench', L:[['t','I tell fortunes. They hold out a hand, I look DEEP.'],['v','What do you see?'],['t','A french fry.'],['v','That ain’t the future.'],['t','It’s the NEAR future!']]},
    {id:'s_car',   y:'87', on:'town', L:[['t','Nice car, right? We tell the guy, five bucks, nothin’ LANDS on it.'],['v','That’s a shakedown.'],['t','That’s a CAR WASH! It’s just EARLIER!']]},
    {id:'s_dive',  y:'87', on:'sea boards', L:[['t','They had a divin’ HORSE here, Vin. Crowds! What’s better than a divin’ horse?'],['v','Don’t say it.'],['t','A divin’ GULL!'],['v','You dive for chips every day. Nobody claps.']]},
    {id:'s_fries', y:'87', on:'boards', L:[['t','Pre-owned french fries. Half PRICE!'],['v','Where do we get ’em?'],['t','From people.'],['v','While they’re eatin’ them.'],['t','That’s how you know they’re FRESH!']]},
    {id:'s_tour',  y:'87 nw', on:'boards town', L:[['t','Walkin’ tours! I show ’em where everything USED to be!'],['v','That’s the whole town.'],['t','So it’s a LONG tour!']]},
    {id:'s_splin', y:'87', on:'boards', L:[['t','Genuine Boardwalk SPLINTERS! Every one’s a piece of history!'],['v','They’re free. I got two in my foot.'],['t','See? You’re a COLLECTOR!']]},
    {id:'s_jar',   y:'87', L:[['t','How much we got in the jar?'],['v','Eleven bucks and a button.'],['t','What KINDA button?'],['v','Four holes.'],['t','That’s a GOOD button, Vin. That’s COLLATERAL!']]},
    {id:'s_floor', y:'87 nw', L:[['t','I’m lettin’ you in on the ground floor, Vin.'],['v','I been on your ground floor. It floods.']]},
    {id:'s_getin', y:'87 27', L:[['t','Get in NOW, Vin! Before it takes OFF!'],['v','I’d love to. But I know me. I’d sell the day before.']]},
    {id:'s_list',  y:'87 nw 27 29', L:[['v','You write these down anywhere? The ideas?'],['t','It’s all in my HEAD, Vin.'],['v','So there’s plenty of room.']]},
    // how they went
    {id:'f_sand',  after:'s_sand',  y:'87', L:[['t','Sand’s out.'],['v','What happened?'],['t','Ohio called. They GOT sand.']]},
    {id:'f_air',   after:'s_air',   y:'87', L:[['t','Guy wants his money back. He says he opened the can and there was nothin’ IN it.'],['v','What’d you tell him?'],['t','That’s how you know it’s REAL!']]},
    {id:'f_shade', after:'s_shade', y:'87', L:[['t','The shade thing? I did forty minutes. I got a SUNBURN.'],['v','What’d he pay you?'],['t','A pretzel.'],['v','That’s your best year.']]},
    {id:'f_umb',   after:'s_umb',   y:'87', L:[['v','A lady’s umbrella blew away. She’s askin’ for the insurance man.'],['t','Tell her he’s at LUNCH.'],['v','She’s big, Tony.'],['t','Tell her he DIED.']]},
    {id:'f_spot',  after:'s_spot',  y:'87', L:[['v','You still savin’ that spot on the beach?'],['t','The tide came IN, Vin.'],['v','So it’s gone.'],['t','It’s got a WATER view!']]},
    {id:'f_fort',  after:'s_fort',  y:'87', L:[['t','I told a guy he was gonna lose his lunch.'],['v','And did he?'],['t','I TOOK it! I’m NEVER wrong, Vin!']]},
    {id:'f_car',   after:'s_car',   y:'87', L:[['v','How’d it go with the guy and the car?'],['t','He wouldn’t pay.'],['v','So what’d you do?'],['t','I got nervous, Vin. You KNOW what happens when I get nervous.']]},
    {id:'f_fries', after:'s_fries', y:'87', L:[['t','I sold out of the fries!'],['v','Who bought ’em?'],['t','ME! I’m a GREAT customer!']]},
    {id:'f_tour',  after:'s_tour',  y:'87 nw', L:[['v','How’d the tour go?'],['t','I showed ’em a parkin’ lot and I started CRYIN’.'],['v','They tip?'],['t','They cried TOO.']]},
    {id:'f_worst', after:'s_jar',   y:'87 nw', L:[['t','Name ONE idea of mine that didn’t work!'],['v','You want ’em by the alphabet, or by the damage?']]},
    // 2027: what came true without him, and what is left
    {id:'t_water', after:'s_water', y:'nw', L:[['t','Vin! That guy’s drinkin’ water! Out of a BOTTLE!'],['v','Don’t.'],['t','I SAID water! I said it in EIGHTY-SEVEN!'],['v','Three dollars. He gave ’em three dollars for it.']]},
    {id:'t_phone', after:'s_phone', y:'nw', see:'ph', L:[['t','Look at ’em ALL! That’s my PHONE! I SAID no wire!'],['v','You did say it.'],['t','What’d YOU say?'],['v','I said leave a message. That one came true too.']]},
    {id:'t_self',  after:'s_self',  y:'nw', L:[['t','They’re all takin’ pictures of THEMSELVES, Vin!'],['v','I said one customer. I was off by a few billion.']]},
    {id:'t_couch', after:'s_couch', y:'nw', L:[['v','People rent their couch to strangers now. It’s a whole business.'],['t','They say who THOUGHT of it?'],['v','They did not.'],['t','Get me a LAWYER!']]},
    {id:'t_ride',  after:'s_ride',  y:'nw', L:[['t','She just got in a stranger’s CAR, Vin! On PURPOSE!'],['v','And he gave her a mint.'],['t','I woulda THOUGHT of the mint!']]},
    {id:'t_cards', after:'s_cards', y:'nw', L:[['t','Them baseball cards, Vin! What are they worth NOW?'],['v','You know what the cardboard’s worth?'],['t','No.'],['v','That.']]},
    {id:'s_coin',  y:'nw', L:[['t','They got money now you can’t SEE, Vin! It’s all in the AIR!'],['v','We already got that kind.'],['t','So we’re RICH!']]},
    {id:'s_famous',y:'nw', L:[['t','You get PAID to be looked at now! For nothin’! Just for your FACE!'],['v','I’d owe ’em.']]},
    {id:'s_store', y:'nw', on:'boards town', L:[['t','Look at all these empty stores! We got our PICK, Vin!'],['v','So did everybody else. They picked no.']]},
    {id:'s_museum',y:'nw', L:[['t','We open a MUSEUM. Of what used to be here!'],['v','Where you gonna put it?'],['t','Where it USED to be!']]},
    {id:'s_fog',   y:'nw', L:[['t','Winter tours! We point at the FOG!'],['v','I could do that. I been pointin’ at fog my whole life.']]},
    {id:'s_line',  y:'nw', L:[['t','They sell everything “on line” now. So where’s the LINE, Vin?'],['v','I don’t know. But I bet I’m at the back of it.']]},
    // 1927, with what they know
    {id:'s_bread', y:'27', L:[['t','Sliced BREAD, Vin! They don’t have it yet! We just gotta CUT it!'],['v','With what?'],['t','Okay. So we need a guy with HANDS.']]},
    {id:'s_series',y:'27', L:[['t','I know who wins the World SERIES, Vin! New York! In FOUR!'],['v','How much are you puttin’ down?'],['t','Eleven bucks!'],['v','And the button?'],['t','And the BUTTON!']]},
    {id:'s_stock', y:'27', L:[['t','Stocks, Vin! They go up two more YEARS! We get out the day BEFORE!'],['v','You couldn’t get out of a screen door.'],['t','It was a very CLEAN door!']]},
    {id:'s_talkie',y:'27', L:[['t','Movies that TALK, Vin! It’s this OCTOBER! Nobody knows but US!'],['v','And what do we do about it?'],['t','We stand outside and say TOLD ya!'],['v','What’s that pay?']]},
    {id:'s_wx27',  y:'27', L:[['t','We sell ’em the WEATHER! We know what HAPPENS!'],['v','We know what happens in sixty years.'],['t','So it’s a LONG-range forecast!']]},
    {id:'s_beach', y:'27', on:'sand', L:[['t','We buy the BEACH, Vin! The whole thing! Nobody’s USIN’ it!'],['v','There’s a family of nine usin’ it.'],['t','So they’re our first TENANTS!']]},
    {id:'s_shades',y:'27', L:[['t','Nobody here’s got SUNGLASSES, Vin! I’m the only one in TOWN!'],['v','They think you’re blind.'],['t','I’m AHEAD!'],['v','That lady gave you a nickel.']]},
    // 1929
    {id:'t_series',after:'s_series',y:'29', L:[['t','New York took it in FOUR! Just like I SAID! Where’s the guy with our bet?'],['v','Philadelphia.'],['t','He COMIN’ back?'],['v','That was two years ago, Tony.']]},
    {id:'t_stock', after:'s_stock', y:'29', L:[['v','You said we’d get out the day before.'],['t','Which day WAS it?'],['v','See, that’s the whole trick.']]},
    {id:'s_sale',  y:'29', L:[['t','Everything’s on SALE, Vin! Hotels! Lots! A whole PIER!'],['v','We got eleven bucks.'],['t','And a BUTTON!'],['v','In this market, the button’s the safe part.']]},
    {id:'s_hope',  y:'29', L:[['t','We sell HOPE, Vin. Nickel a cup.'],['v','What’s in the cup?'],['t','Coffee.'],['v','That might be the first good one you ever had.']]},
    {id:'s_turn',  y:'29', L:[['t','We tell ’em when it turns AROUND! They’d pay for that! When’s it turn around?'],['v','You don’t wanna know.'],['t','Okay. So we sell BLANKETS.']]},
    {id:'t_shades',after:'s_shades',y:'29', L:[['t','They’re sellin’ sunglasses on the BOARDS, Vin! Ten CENTS!'],['v','So you’re not ahead anymore.'],['t','I’m a PIONEER!']]},
  ];
