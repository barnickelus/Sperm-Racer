  // ---------- WHERE THEY COME FROM, AND WHAT THEY POINT AT: the words ----------
  // Three more things for Tony and Vinny to talk about at home in 1989 (g_birds.js says when):
  //   LIFE     their two lives and why they mean to own the town, in chapters. Each thread is told in order, a chapter at a
  //            time, and is kept from visit to visit; a chapter with a `w` waits for something to have happened first.
  //   NEWS_89  what everybody was talking about that summer. `on` keeps one to the days it could have been said (month-day).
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
      {id:'porch5', L:[['v','The last club closed three years ago. My ma still looks over there at night.'],['t','At WHAT?'],['v','At where the sign was.']]},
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
      {id:'plan7', w:c=>c.fN, L:[['v','You still wanna own it? After what we saw? In the cold one?'],['t','NOW I wanna own it. Look what happens when nobody DOES.'],['v','Put that on the statue.']]} ] };

  const NEWS_89=[
    {id:'n_bat',    L:[['t','They made a whole movie about a BAT, Vin. A BAT!'],['v','He’s rich, and he’s sad.'],['t','So you got HALF of it.']]},
    {id:'n_bat2',   L:[['v','The bat’s got a car, a cave and a butler.'],['t','What do I gotta do to get a BUTLER?'],['v','Be an orphan, I think.'],['t','My ma’s in MARGATE! She’s FINE!']]},
    {id:'n_harry',  on:'07-21 08-31', L:[['t','There’s this movie, can a guy and a girl just be FRIENDS.'],['v','What’d they decide?'],['t','I dunno. A guy dropped his popcorn.']]},
    {id:'n_indy',   L:[['t','That movie with the guy with the WHIP. His old man shows up. They work it out.'],['v','You okay?'],['t','There was a lotta SALT on that popcorn, Vin.']]},
    {id:'n_shrunk', L:[['t','They got a movie where the kids get SHRUNK.'],['v','And everything’s huge, and it wants to step on ’em.'],['t','That ain’t a movie, Vin. That’s TUESDAY.']]},
    {id:'n_poets',  L:[['v','There’s a movie, a whole class stands up on the desks. Everybody cries.'],['t','I stand on tables every DAY! They call the COPS!']]},
    {id:'n_drivein',L:[['v','Twelve casinos, and there’s no picture house left in this town.'],['t','So go to a drive-in. Sit on a station wagon. You got a ROOF, you got a SHOW, you got a guy with nachos.']]},
    {id:'n_box',    on:'07-31 08-31', L:[['t','Some kid’s got a little gray box. Blocks fall down, and he puts ’em in a ROW.'],['v','What happens when they’re all neat?'],['t','They DISAPPEAR!'],['v','That’s the most honest game I ever heard of.']]},
    {id:'n_turtle', L:[['v','It’s four turtles. They’re named after painters.'],['t','What do they do, PAINT?'],['v','They live in a sewer, and they eat pizza.'],['t','That’s US! That’s our LIFE, Vin! Where’s our LUNCHBOX?']]},
    {id:'n_fight',  on:'07-21 08-20', L:[['v','That big fight at the Hall. Ninety-three seconds.'],['t','I went for a PRETZEL! I come back, the guy’s in the SHOWER!']]},
    {id:'n_wrestle',L:[['t','You see the wrestlin’ at the Hall? Close to nineteen thousand people!'],['v','You know it’s not real, right?'],['t','Neither’s my TAN, Vin. People like a SHOW.']]},
    {id:'n_schmidt',L:[['v','Schmidt quit. Five hundred forty-eight home runs, and he cried like a baby.'],['t','My cousin Carmine caught one of them. In the BLEACHERS.'],['v','With his head.'],['t','He still talks ABOUT it. Kinda.']]},
    {id:'n_lemond', on:'07-23 08-20', L:[['v','A guy won a bike race around the whole of France. By eight seconds.'],['t','EIGHT? It takes me longer than that to LAND!'],['v','I know. I been behind you.']]},
    {id:'n_kids',   L:[['t','Five kids from Boston, Vin. They sing, they dance, and the girls SCREAM.'],['v','Girls scream at you.'],['t','That’s what I’m SAYIN’!']]},
    {id:'n_who',    L:[['t','You hear who’s back on tour? The Who!'],['v','The who?'],['t','The WHO!'],['v','Don’t yell at me. I don’t know either.']]},
    {id:'n_frank',  L:[['t','Sinatra’s still singin’ on the boards, Vin! SINATRA!'],['v','He used to come by Kentucky Avenue after his own show. Four in the mornin’. He’d get up and sing.'],['t','And you HEARD him?'],['v','Heard him? I was tryin’ to sleep.']]},
    {id:'n_train',  L:[['t','They brought the TRAIN back, Vin! Right into town! That’s the FUTURE!'],['v','They had a train here in 1854.'],['t','So it’s a CLASSIC!']]},
    {id:'n_space',  on:'08-01 08-31', L:[['v','There’s a machine way up there. Twelve years it’s been goin’. It’s almost to Neptune.'],['t','What’s it want in NEPTUNE?'],['v','Nothin’. It takes a picture, and it keeps goin’.'],['t','That’s the saddest thing I ever HEARD.'],['v','I kinda like it.']]},
    {id:'n_moon',   on:'07-15 07-31', L:[['v','Twenty years since they walked on the moon.'],['t','And did they put a boardwalk UP there? No!'],['v','Did they need one?'],['t','It’s all SAND, Vin!']]},
    {id:'n_oil',    L:[['t','That tanker up in Alaska. All that oil. All them BIRDS, Vin.'],['v','There’s people up there washin’ ’em. By hand. One at a time.'],['t','What PEOPLE?'],['v','Just people, Tony.'],['t','Huh.']]},
    {id:'n_beach',  L:[['t','The water’s CLEAN this year, Vin!'],['v','Last summer there was needles on the beach.'],['t','Last summer I wore SHOES!']]},
    {id:'n_mayor',  on:'07-27 08-20', L:[['v','They arrested the mayor. Him and thirteen other guys.'],['t','So who’s runnin’ the TOWN?'],['v','Nobody.'],['t','You hear that, Vin? There’s an OPENIN’!']]},
    {id:'n_wage',   L:[['t','Three thirty-five an hour, Vin! It ain’t gone up in EIGHT YEARS!'],['v','What do we get?'],['t','Are we gettin’ PAID?']]},
    {id:'n_quotes', L:[['v','That guy’s doin’ a thing with his fingers when he talks. It means he don’t mean it.'],['t','I ain’t GOT fingers, Vin! Everybody’s gonna think I MEAN it!']]},
    {id:'n_tapes',  L:[['v','They can tape a show now and watch it later.'],['t','My cousin Carmine’s got two hundred TAPES.'],['v','He watch any?'],['t','He’s waitin’ for LATER.']]},
    {id:'n_heads',  L:[['t','They all got headphones on! How’s anybody supposed to HEAR me?'],['v','Now you know why they invented ’em.']]},
    {id:'n_arm',    L:[['v','One slot machine makes two hundred thirty-seven bucks a day.'],['t','It don’t even MOVE!'],['v','It’s only got the one arm.'],['t','I got TWO! What am I doin’ WRONG?']]},
    {id:'n_home',   L:[['v','Thirty-three million people come here every year. You know how many live here?'],['t','How many?'],['v','Thirty-eight thousand.'],['t','So who’s HOME?'],['v','That’s what I been sayin’.']]},
    {id:'n_organ',  L:[['v','The biggest pipe organ in the world’s in the Hall. Thirty-three thousand pipes.'],['t','What’s it PLAY?'],['v','Nothin’. It’s broke.'],['t','So it’s YOU, Vin.'],['v','It’s taller.']]},
    {id:'n_beatle', L:[['t','The Beatles played this town in ’64! My ma heard the whole thing from the ROOF!'],['v','What’d she think?'],['t','She said, “Turn it DOWN.”']]},
    {id:'n_miss',   L:[['t','Every September, fifty girls ride right past my LAMP, Vin. WAVIN’!'],['v','They wave at everybody.'],['t','There’s a LOOK, Vin. You wouldn’t know.']]} ];

  // y: the years it is said in. st: a cross street, by its old name (the mark hangs over its signpost); at: somewhere else;
  // here: said of the boards they are over, wherever that is. r: from how far off.
  const pHotel=id=>()=>{ const h=HOTELS.find(q=>q.id===id); return h && [h.cx, h.top+20, h.cz]; };
  const PLACES=[
    {id:'kent',   y:'89', st:'Kentucky Avenue', L:[['v','That’s my street, down there. Kentucky Avenue.'],['t','It’s QUIET.'],['v','It never used to be. You couldn’t sleep till seven in the mornin’. It was beautiful.']]},
    {id:'illin',  y:'89', st:'Illinois Avenue', L:[['v','That was Illinois Avenue. They named it over. It’s Martin Luther King now.'],['t','In Monopoly it’s still ILLINOIS.'],['v','Monopoly never had to grow up.']]},
    {id:'parkpl', y:'89', st:'Park Place', L:[['t','PARK Place, Vin! In Monopoly that’s a FORTUNE!'],['v','It’s one block long.'],['t','It’s a classy BLOCK.']]},
    {id:'james',  y:'89', st:'St. James Place', L:[['v','St. James. Tennessee. New York. In Monopoly, that’s where the money is.'],['t','Not the BOARDWALK?'],['v','Everybody wants the Boardwalk. Everybody lands on St. James.']]},
    {id:'jersey', y:'89', st:'New Jersey Avenue', L:[['v','The streets to the beach are states. The ones along the beach are oceans.'],['t','So where’s New JERSEY?'],['v','Next to Connecticut.'],['t','That ain’t where New Jersey IS, Vin!']]},
    {id:'charles',y:'89', at:()=>[3990, MAP.DECK_Y+110, -40], L:[['v','There was a St. Charles Place right around here. It’s on the Monopoly board.'],['t','So where’d it GO?'],['v','They put a casino on it. Two years ago.'],['t','You can’t put a casino on a STREET! That’s CHEATIN’!']]},
    {id:'inlet',  y:'89', st:'New Hampshire Avenue', L:[['v','That’s the Inlet. They emptied it out, waitin’ on the casinos.'],['t','When are they COMIN’?'],['v','It’s been thirteen years.'],['t','So any DAY now!']]},
    {id:'baltic', y:'89', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+120, MAP.ARCTIC-120], r:1000, w:()=>me().r.z<-500, L:[['v','Back there’s Baltic and Mediterranean. The cheap ones, in Monopoly.'],['t','Who LIVES there?'],['v','The people who make the beds.'],['t','How come that ain’t on the GAME?']]},
    {id:'melrose',y:'89', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+120, MAP.ARCTIC-120], r:1000, w:()=>me().r.z<-500, L:[['v','The city tried to change Baltic and Mediterranean. They were gonna call it Melrose Avenue.'],['t','MELROSE? What is it, a PERFUME?'],['v','The whole country yelled at ’em. They left it alone.'],['t','See? People CARE about this town!'],['v','They care about Monopoly.']]},
    {id:'milk',   y:'89', at:()=>[clamp(me().r.x,-5000,5000), MAP.TOWN_Y+110, MAP.ATLANTIC], r:800, w:()=>me().r.z<-300, L:[['v','Atlantic Avenue. We got twelve casinos and one supermarket.'],['t','So where do people get MILK?'],['v','Nobody comes here for milk, Tony.']]},
    {id:'ventnor',y:'89', at:()=>[-7420, MAP.DECK_Y+110, -60], r:900, L:[['t','VENTNOR, Vin! Like in Monopoly! It’s REAL!'],['v','They’re all real, Tony. That’s where they got ’em.'],['t','What’s next, there’s a real BOARDWALK?'],['v','You live on it.']]},
    {id:'marven', y:'89', at:()=>[-8400, MAP.TOWN_Y+130, -520], r:1000, L:[['v','That’s Marven Gardens over there. With an E.'],['t','In Monopoly it’s got an I!'],['v','They spelled it wrong. Fifty years, and nobody fixed it.'],['t','That’s what I’m SAYIN’, Vin! This town needs an OWNER!']]},
    {id:'domes',  y:'89', at:pHotel('marigold'), r:1100, L:[['t','See them two little domes? That’s where my house was. The REAL one.'],['v','They kept two. For old times’ sake.'],['t','They kept two LITTLE ones. Like a TIP.']]},
    {id:'mirrors',y:'89', at:pHotel('gull'), r:1100, L:[['t','The Golden GULL, Vin! That’s my FAMILY! You think I see a nickel?'],['v','You see yourself. Thirty floors of it.'],['t','That’s true. I DO see that.']]},
    {id:'says_no',y:'89', at:pHotel('pelican'), r:900, L:[['v','The casino guys keep makin’ offers on the old Pelican. She keeps sayin’ no.'],['t','Who says NO to them guys?'],['v','Somebody who likes her house.'],['t','I like HER.']]},
    {id:'ship',   y:'89', at:()=>W.ballroom && [W.ballroom[0], W.ballroom[1]+160, W.ballroom[2]], r:1000, L:[['v','A ship that don’t go nowhere, full of stuff nobody needs.'],['t','It’s got a FOOD court, Vin!'],['v','I didn’t say I don’t relate.']]},
    {id:'tower',  y:'89', at:()=>W.hipp, r:1000, L:[['t','That’s where they had the HORSE, Vin! Off a TOWER! Into a TANK!'],['v','Four times a day. They quit it in the seventies.'],['t','What’s the horse do NOW?'],['v','I hope he’s lyin’ down.']]},
    {id:'gauge',  y:'89', at:()=>W.hipp, r:1000, L:[['v','They had a gizmo out on that pier to measure the ocean. It said the ocean was comin’ up.'],['t','WAS it?'],['v','No. So many people came to see the horse, the pier went down.'],['t','Now THAT’S an audience!']]},
    {id:'steps',  y:'89', at:()=>W.lighthouse, r:1100, L:[['v','Two hundred twenty-eight steps in that lighthouse. A guy climbed it every night.'],['t','What FOR?'],['v','So nobody’d get hurt.'],['t','And what’d they GIVE him?'],['v','They shut it off.']]},
    {id:'dumped', y:'89', at:()=>W.lighthouse, r:1100, L:[['t','What’s a lighthouse doin’ way back HERE? There’s no WATER!'],['v','There used to be. The ocean left.'],['t','It got DUMPED?'],['v','And it’s still standin’ there, all dressed up.']]},
    {id:'garage', y:'89', at:()=>W.lucy, r:1200, L:[['t','There’s LUCY! And that’s my ma’s garage, right behind her! WAVE, Vin!'],['v','Which one’s your ma?'],['t','The one not WAVIN’.']]},
    {id:'elephant',y:'89',at:()=>W.lucy, r:1200, L:[['v','You know why they built her? To sell lots. A guy took people up top and showed ’em the sand.'],['t','An ELEPHANT? To sell SAND?'],['v','Look around. Somebody bought it.'],['t','Vin. We need an ELEPHANT.']]},
    {id:'mylot',  y:'89', at:()=>{ const x=me().r.x<200 ? -5200 : 5600; return [x, MAP.TOWN_Y+230, -200]; }, r:900, L:[['t','You see that empty lot, Vin? I got it all picked OUT.'],['v','What’re you gonna put on it?'],['t','ME. In LIGHTS.'],['v','That’s some electric bill.']]},
    {id:'doormat',y:'89', here:1, L:[['v','You know why they built the boardwalk? Sand. People tracked it in the hotels.'],['t','So the greatest street in the WORLD is a DOORMAT?'],['v','Since 1870. Wipe your feet.']]},
    {id:'taffy',  y:'89', here:1, L:[['v','Salt water taffy. The ocean flooded some guy’s store, and he sold it anyway.'],['t','Is that TRUE?'],['v','That’s the story.'],['t','It’s the most Atlantic City thing I ever HEARD.']]},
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
