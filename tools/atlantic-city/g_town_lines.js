
  // ---------- THE TOWN'S OWN LIFE: the words (g_town.js has the workings) ----------
  // Written by hand; nothing here is made up in play. Each piece of news names the research records it was written
  // from (tools/atlantic-city/research/records), and comes in three tellings: straight (as the source had it), "they say"
  // (the gist, the detail gone), and bent (what it has become after too many mouths). The bent tellings are the game's
  // own inventions and are never true; HISTORY.md lists which is which. {src} is who the teller had it from.
  //   at: the hour it breaks.   src: how it enters the town.
  //     boys: the newsboys' papers (1929)      paper: the morning paper, a few readers everywhere
  //     radio: a loud-speaker here and there    tv: a set in every bar and lobby (1987)
  //     phone: every telephone at once (today)  word: one place on the boards, by mouth from there (x: where)
  //   on: the day it was news, or the first and the last such day ('07-18 07-31'); without it, any day.
  //   wet: only on a day of rain or storm.   A telling that begins with * is said only by one who saw it.
  // People of public life in sport, the pictures and flying may be named as the talk of their day; office-holders,
  // racketeers and men of business are not ("the mayor", "that New York developer"), and no business is named.
  const TOWN_NEWS={
    '27':[
      { id:'ale', at:21, src:'word', x:2600, rec:'FUN-002', say:[
        ['A dollar and a quarter for a split of ginger ale! It costs them six cents.', 'I paid for the ginger ale and brought my own reason to buy it.', 'At the night clubs they charge you for the glass, the ice and the look you get.'],
        ['They say the clubs make it all on the ginger ale.', 'It’s a dollar and something for a small bottle, I’m told.', 'Somebody said to drink before you go in.'],
        ['I heard they charge you for breathing after midnight.', 'They say one fellow paid with his motorcar.', 'A man told me the ice is rented.'] ],
        re:['Six cents, and it was flat.', 'I’m in the wrong business. I sell shoes.', 'He ordered three. He was showing off.'] },
      { id:'dime', at:8.2, src:'word', x:600, rec:'CEN-010 TRN-011', say:[
        ['The jitney’s still a dime. The drivers voted never to go back to a nickel.', 'It’s ten cents on Pacific Avenue, near or far. You wave and they stop.', 'They won’t have the jitneys on Atlantic Avenue, so they all run on Pacific.'],
        ['They say the jitney used to be a nickel.', 'You just put your hand out and one stops, I’m told.', 'Somebody said the trolley’s slower and no cheaper.'],
        ['I heard it’s going to a dollar on Sundays.', 'They say the drivers all own yachts.', 'A man told me he got on in 1915 and never got off.'] ],
        re:['A dime! My feet are free.', 'He drove as if he were paid by the corner.', 'We sat four in the back. I know those people very well now.'] },
      { id:'ventnor', at:11.2, src:'paper', rec:'FUN-016', say:[
        ['Ventnor is to have its own pier. Three hundred feet of it, open in September.', 'There’ll be two thousand seats on it. In Ventnor! Who’s going to sit in them?', 'A pier of their own, down the beach. The town’s paying for it.'],
        ['They say the next town is building a pier.', 'It’s to open after the season, I’m told.', 'Somebody said no dancing on Sundays.'],
        ['I heard it’ll be longer than all of ours put end to end.', 'They say it’s to have a lighthouse, and a cow.', 'A man told me it’s for smuggling. It’s for concerts.'] ],
        re:['Haven’t we got enough piers? I get lost on the ones we have.', 'It’ll be quiet, I expect. That’s what Ventnor’s for.', 'After the season! That’s when you want a pier, all right.'] },
      { id:'crowd', at:15.2, src:'word', x:1400, rec:'CEN-002 CEN-012', say:[
        ['A hundred thousand in the water on a day like this. So the booklet says.', 'There are more than a thousand hotels, and not one bed. I asked.', 'I couldn’t find the sand. I could see where it had been.'],
        ['They say there’s never been a crowd like it.', 'Every room in town is taken, I’m told.', 'Somebody said they’re sleeping in the bathhouses.'],
        ['I heard the island’s an inch lower.', 'They say you have to book a wave.', 'A man told me he lost his wife on Tuesday and found her on Thursday.'] ],
        re:['And every one of them ahead of me at the lunch counter.', 'Come in October, my mother says. She’s no fool.', 'I’ve been stepped on in four languages.'] },
      { id:'field', at:10.6, src:'paper', rec:'TRN-025', say:[
        ['They’ve given the flying field a new name. After the mayor who died in January.', 'There’s a flying field, over by the marsh. It’s the city’s own.', 'You can watch the aeroplanes come in, over at the field. It costs you nothing.'],
        ['They say the flying field has a new name.', 'Everybody’s going over to look at the aeroplanes, I’m told.', 'Somebody said they’ll take you up, if you sign a paper.'],
        ['I heard you can fly to Paris from there. Thursdays.', 'They say one landed on the trolley.', 'A man told me the pilots are all boys of fifteen.'] ],
        re:['I’ll go up when they put a rail on it.', 'It’s only grass and a shed. But you look at that sky differently.', 'My son wants to be one of them. This week.'] },
      { id:'tent', at:13.6, src:'word', x:1400, rec:'STR-013', say:[
        ['There’s a hospital in a tent, on the sand. It has a wooden floor and all.', 'I had a splinter as long as a pencil. They took it out in the beach hospital.', 'They’ve a doctor for the beach. All he sees is sunburn and splinters.'],
        ['They say there’s a doctor right on the sand.', 'Somebody was carried off to the tent, I’m told. Too much sun.', 'Somebody said it’s mostly jellyfish.'],
        ['I heard they took a crab off a judge.', 'They say a man was in there a week with hiccups.', 'A boy told me they sew you up with fishing line.'] ],
        re:['Never go barefoot on the boards. I tell everyone.', 'He fainted, and it was only the price of lunch.', 'Butter on it, my grandmother said. And vinegar for the rest.'] },
      { id:'censor', on:'08-09 08-16', at:8.0, src:'paper', rec:'FUN-007', say:[
        ['The paper says the mayor has named censors for the Boardwalk shows.', 'Censors for the amusements, by order of the mayor. It’s in {src}.', 'Two men to censor the shops and shows on the boards. The mayor’s own idea.'],
        ['They say there is to be a censor over the amusements.', 'Somebody is going to clean up the Boardwalk, they say. Again.', 'I’m told the shows are to be looked over. By whom, I couldn’t say.'],
        ['I heard they will censor the bathing suits next. With a ruler.', 'They say every show on the boards closes Monday.', 'A woman told me they are banning dancing. On a pier!'] ],
        re:['Clean up the Boardwalk! They’d have nothing left to sell.', 'One of the censors has quit already, I hear.', 'About time somebody looked at those shows.'] },
      { id:'pageant', on:'08-10 08-27', at:9.0, src:'paper', rec:'FUN-006 TOP-008 TOP-064', say:[
        ['The pageant is set for September sixth. A film test for every girl, the mayor says.', 'Three parades this year, {src} says. Babies, bathers and rolling chairs.', 'September sixth to the tenth, the pageant. And a picture director to speak for the girls.'],
        ['They say every beauty in the pageant gets a try at the pictures.', 'The pageant is after Labor Day again, they say. To keep us all here.', 'I’m told King Neptune leads the bathers’ parade this year.'],
        ['I heard the winner gets a part opposite a film star. All arranged.', 'They say a hundred girls are coming and the hotels have no room.', 'Somebody said the pageant is moving to Florida. Imagine!'] ],
        re:['It brings the crowds, and the crowds bring the money. That’s the whole of it.', 'A film test! Half of them will go home in tears.', 'I’d stay the extra week for the chair parade.'] },
      { id:'slump', on:'08-01 08-12', at:10.0, src:'paper', rec:'TOP-013 TOP-012', say:[
        ['The real-estate men say business is not nearly so bad as people believe.', 'Over four million dollars of building going up, {src} says. Not counting the hall.', 'They forecast a slump in building in January. It never came, the paper says.'],
        ['They say there is a slump coming in building. Or not coming. One of the two.', 'Business is better than it looks, they say. They would say that.', 'I’m told the lots are still selling. Slowly.'],
        ['I heard the lots on the island will be worth nothing by spring.', 'They say the banks have stopped lending on anything with sand under it.', 'A man told me the new hall is cancelled. He seemed sure.'] ],
        re:['When a real-estate man says it isn’t bad, count your fingers.', 'The foundation alone is costing a million. Somebody believes in the place.', 'Florida, and now here. I keep my money in the bank.'] },
      { id:'flash', on:'07-05 07-08', at:11.0, src:'word', x:3900, rec:'FUN-001', say:[
        ['The vice squad shut the flash games on the boards this morning. Chief’s orders.', '*They closed the electric flash games. I saw the squad go in.', 'Same games they banned last summer. Shut again this morning.'],
        ['They say the police closed some games down the boards.', 'Somebody said the vice squad is out on the Boardwalk today.', 'I’m told a game or two was shut this morning. For the look of it.'],
        ['I heard they are closing every game on the Boardwalk. The wheel too.', 'They say the police took the money and left the machines.', 'A man told me they arrested forty people. Forty!'] ],
        re:['They shut them every July and they open every August.', 'I never understood those games anyhow. The lights go round and your dime is gone.', 'The chief has to do something. The papers were at him.'] },
      { id:'haul', at:12.15, src:'word', x:1400, rec:'FUN-029', say:[
        ['*They hauled a shark up in the pier’s net at noon. I saw it on the planks.', 'They hauled a shark up in the pier’s net at noon. Laid out on the planks for all to see.', 'The noon net came up full. A shark, rays, and a drumfish as long as a boy.', 'A shark in the fish haul at the pier. Go at four, they do it again.'],
        ['They say something big came up in the net at the pier.', 'A shark off the pier, somebody said. In the net, not in the water.', 'I’m told the fish haul was worth seeing today.'],
        ['A whale, I heard. In the net. A small one.', 'They say a shark got loose on the pier and the crowd ran.', 'Somebody said they caught a sea serpent. I am only telling you what he said.'] ],
        re:['Twice a day they pull that net. I never tire of it.', 'A shark! And the children bathing not a hundred yards off.', 'I like the sea robins. Ugly little fellows.'] },
      { id:'boat', on:'07-26 08-05', at:14.0, src:'word', x:6200, rec:'TOP-015', say:[
        ['A lawyer here has entered his speedboat for the Gold Cup. She won off Brigantine.', 'The Black Bottom is off to the Gold Cup race. A local boat, and a small one.', 'A local boat for the Gold Cup, the sixth of August. Named for her paint, they tell me.'],
        ['They say a local boat is going up for the Gold Cup.', 'Some lawyer’s speedboat won a race off Brigantine, I’m told.', 'There is a fast boat at the inlet everybody is talking of.'],
        ['I heard a local man won the Gold Cup already. By a mile.', 'They say the boat does a hundred miles an hour.', 'Somebody said the boat is named for the dance and the churches are up in arms.'] ],
        re:['Named for her paint, he says. Of course he does.', 'Greenwich, Connecticut. That’s a long way to take a boat to lose.', 'I’d put a dollar on her.'] },
      { id:'haul4', at:16.15, src:'word', x:1400, rec:'FUN-029', say:[
        ['The four o’clock net brought up a ray as wide as a table.', 'Barracuda in the fish haul just now. Teeth like a saw.', 'They pulled the net again at four. A tarpon, silver all over.'],
        ['They say the second haul beat the first.', 'Something with teeth came up at the pier, I’m told.', 'The net was full again at four, somebody said.'],
        ['I heard the net broke and half the ocean got out.', 'They say a man fell in with the fish.', 'A mermaid, a boy told me. He wanted a nickel for the rest.'] ],
        re:['All for one admission. You can’t say it isn’t value.', 'Where do they put them all afterward? That’s what I ask.'] },
      { id:'club', at:20.5, src:'word', x:-2000, rec:'FUN-002 FUN-003', say:[
        ['The night club wants a dollar and a quarter for ginger ale. Six cents’ worth!', 'A dollar fifty for a highball, and a cover charge before you sit down.', 'Ginger ale at a dollar twenty-five the split. The fellow told me so himself.'],
        ['They say the clubs charge a dollar for a glass of nothing.', 'The night clubs are dear this year, I’m told. Very dear.', 'Somebody said you pay just to sit down in those places.'],
        ['I heard a club charged a man ten dollars for water.', 'They say the clubs are all closing. Nobody can afford them.', 'A man told me the ginger ale is the strongest thing in the house. He winked.'] ],
        re:['And what goes in the ginger ale is extra, I suppose.', 'People are picking their spots this summer. I don’t blame them.', 'Ten thousand a year in rent. Somebody has to pay it.'] },
      { id:'flier', on:'07-01 07-09', at:9.2, src:'paper', rec:'TOP-014', say:[
        ['The weekly has the flier’s whole life in it, told by his own mother.', 'Lindbergh’s mother is telling his life story, a piece at a time. It’s in {src}.', 'Every boy on this beach wants to be Lindbergh. It’s all in {src}, how he did it.'],
        ['They say his mother has told the papers everything. Even the measles.', 'There’s a piece about Lindbergh every day, I’m told.', 'Somebody said the flier is coming here. They don’t say when.'],
        ['I heard Lindbergh is landing on the beach on Sunday.', 'They say he has been asked to fly under the pier.', 'A boy told me he sat next to Lindbergh in a rolling chair.'] ],
        re:['Can’t a man cross an ocean without his mother telling on him?', 'I’d have turned back at Newfoundland.', 'What does he do now? That’s what I ask. After that?'] },
      { id:'girls', on:'07-01 07-12', at:19.6, src:'word', x:1400, rec:'FUN-005', say:[
        ['There’s a dance band at the pier ballroom, and every one of them a girl. Redheads!', 'A whole band of girls, and they can play. I danced till eleven.', 'Two weeks they’ve been at the ballroom. Girls, on trombones!'],
        ['They say the dance band on the pier is all girls.', 'The drummer is a girl, I’m told. With red hair.', 'Somebody said it’s the best floor on the boards this week.'],
        ['I heard it’s henna, all but one.', 'They say the men in the town band have walked out.', 'A fellow told me he’s engaged to the saxophone.'] ],
        re:['I don’t care who blows it, if I can dance to it.', 'Red hair and a trombone. My mother would faint.', 'My wife watched me watch the band.'] },
      { id:'clock', at:19.2, src:'word', x:600, rec:'STR-058', say:[
        ['The city keeps daylight time from June to September. My watch won’t have it.', 'There’s an ordinance for it, if you please. They voted us an hour more of evening.', 'It’s an hour earlier than this by the sun. It’s the city that says otherwise.'],
        ['They say the clocks here are an hour off on purpose.', 'It’s the city’s time and not the sun’s, I’m told.', 'Somebody said the farmers won’t have it.'],
        ['I heard they’re moving it two hours next year.', 'They say the cows have stopped giving milk.', 'A man told me you pay for the extra hour at the hotel.'] ],
        re:['I’ll take the hour. I won’t ask where they got it.', 'My stomach keeps the old time.', 'An hour more of daylight, and he spends it asleep in a chair.'] },
      { id:'hall', at:9.7, src:'word', x:-4350, rec:'TOP-012', say:[
        ['A million and seventy-seven thousand dollars, just for the new hall’s foundation.', 'That’s for the new hall, all that digging. The foundation alone is a million.', 'Four million in building going up this summer, and the hall on top of that.'],
        ['They say the new hall will be the biggest thing on the boards.', 'It’s costing a fortune, that hole, I’m told.', 'Somebody said it’ll hold the whole town.'],
        ['I heard they struck water. At the beach! Imagine.', 'They say it’ll be finished by Thanksgiving.', 'A man told me it’s not a hall at all. It’s a tunnel to Philadelphia.'] ],
        re:['I could watch men dig all day.', 'A million dollars, and all of it under the ground.', 'Somebody’s cousin got that contract.'] },
      { id:'jones', on:'07-18 07-31', at:13, src:'word', x:1400, rec:'FUN-004', say:[
        ['Isham Jones and his orchestra are on the pier for a fortnight. Go early.', 'Two weeks of Isham Jones, and then he’s off to New England.', 'That’s Isham Jones’s own band on the pier. Not a substitute. The man himself.'],
        ['They say there’s a big name band on the pier this fortnight.', 'Some orchestra up from Washington is playing, I’m told.', 'Somebody said the pier has a real band this time.'],
        ['I heard the King of England is coming to dance to it.', 'They say the band is paid a thousand dollars a number.', 'A man told me the floor gave way under the dancers. It hasn’t.'] ],
        re:['My feet are sore already, and I haven’t bought the ticket.', 'A fortnight! I shall be dancing in my sleep.', 'A good band covers a poor dancer. I count on it.'] },
      { id:'left', on:'07-21', at:22.2, src:'radio', rec:'TOP-132', say:[
        ['Dempsey, in the seventh! It came over {src} just now.', 'Sharkey turned to complain, and Dempsey hit him. Out cold, in the seventh.', 'A left hook in the seventh round. Dempsey is back.'],
        ['They say Dempsey won it in New York tonight.', 'Somebody got it on the wireless. A knockout, I’m told.', 'The big fight is over, they say. It was Dempsey.'],
        ['I heard Sharkey won on points.', 'They say both of them went down at once.', 'A man told me Dempsey is fighting again tomorrow.'] ],
        re:['He was losing until then. That’s the game for you.', 'A man shouldn’t turn his head in a prize ring.', 'I had two dollars on Sharkey. Had.'] },
      { id:'gate', on:'07-22 07-25', at:8.2, src:'paper', rec:'TOP-132', say:[
        ['Over a million dollars at the gate for the Dempsey fight. It’s in {src}.', 'Dempsey gets another try at Tunney in September, {src} says.', 'Sharkey says the punches were low. The referee says they weren’t.'],
        ['They say the fight took in a million dollars.', 'Dempsey is to fight the champion again, I’m told.', 'Somebody said there was a foul in it.'],
        ['I heard they’re taking the win away from him.', 'They say Dempsey broke his hand and never told a soul.', 'A man told me somebody stole the gate. The whole million.'] ],
        re:['A million dollars, to watch two men hit each other.', 'Low or no, he was asleep on the canvas.', 'September! I’d better start saving.'] },
      { id:'sousa', on:'08-01 08-16', at:14, src:'word', x:1400, rec:'TRN-071 TOP-129', say:[
        ['Sousa is on the pier! He marched the whole band in along the Boardwalk.', 'Sousa’s band, on the pier. Take your dinner guests. Everybody does.', 'They came up the boards in step, all of Sousa’s men, playing. I cried a little.'],
        ['They say Sousa is on the pier this week.', 'There’s a famous band up there, I’m told. The march man.', 'Somebody said to come early for Sousa. The chairs go.'],
        ['I heard Sousa is retiring here. He has bought a house.', 'They say there are two hundred men in that band.', 'A man told me Sousa lost his baton in the sea and conducts with a cane.'] ],
        re:['You can hear the brass from here, if the wind’s right.', 'I’d march, if my corns would let me.', 'He has been at it since before I was born, and look at that back.'] },
      { id:'wings', on:'08-12 08-20', at:10.5, src:'paper', rec:'TOP-077', say:[
        ['“Wings” has opened in New York. Two dollars a seat, {src} says.', 'They have a flying picture at two dollars a seat. Clara Bow is in it.', 'It’s a war-flying picture, {src} says. “Wings,” it’s called. Everybody wants to go.'],
        ['They say there’s a flying picture everybody is mad to see.', 'Some New York theatre is asking two dollars for a picture, I’m told.', 'Somebody said Clara Bow is in a war picture.'],
        ['I heard they fly a real aeroplane through the theatre.', 'They say it’s five dollars, and you bring your own chair.', 'A girl told me Clara Bow did all the flying herself.'] ],
        re:['Two dollars! For two dollars I want to go up in it.', 'It’s the summer for fliers, all right.', 'I’ll wait until it comes to us.'] },
      { id:'finals', on:'08-13 08-19', at:12.6, src:'paper', rec:'FUN-009', say:[
        ['They’ve picked Miss Atlantic City. Eighteen, and works in a drug store.', 'Seven of them, in bathing suits and then in sport clothes. The judges all agreed.', 'A drug-store girl is Miss Atlantic City. Every one of the judges chose her.'],
        ['They say a local girl won it, on the pier.', 'Miss Atlantic City is chosen, I’m told. A girl with curls.', 'Somebody said she sold him his aspirin last week.'],
        ['I heard she has signed for the pictures already.', 'They say the judges came to blows.', 'A man told me she’s a duchess, hiding behind the soda counter.'] ],
        re:['I’ll bet they sell a deal of soda in that shop this week.', 'My niece is prettier. My niece was in a play.', 'Good for her. She was on her feet all summer, I expect.'] },
      { id:'custard', on:'08-17 08-24', at:15, src:'paper', rec:'FUN-008', say:[
        ['The report is in. The custard stands and the auction shops may stay.', 'Dancing, custard and auctions are to be let alone. It’s in {src}.', 'They looked over the whole Boardwalk and found nothing wrong with custard.'],
        ['They say the clean-up is off, more or less.', 'The dancing is to be left alone, I’m told.', 'Somebody said the custard is safe.'],
        ['I heard you need a permit now for two scoops.', 'They say they’ll close everything but the churches.', 'A man told me the auctions are moving out to sea, past the limit.'] ],
        re:['A whole report, to find out that people like custard.', 'I’d have written it for half the price.', 'Good. I have my eye on a lamp at the auction.'] },
      { id:'station', on:'08-21 08-28', at:10.2, src:'radio', rec:'TOP-010', say:[
        ['One of the hotels has its own broadcasting station. The only one in America, they claim.', 'That hotel up the boards sends out on the wireless. From its own studio.', 'They broadcast right out of a hotel here. My sister hears it at home.'],
        ['They say there’s a wireless station in one of the hotels.', 'You can hear the town on a set at home, I’m told.', 'Somebody said the hotel orchestra goes out on the wireless.'],
        ['I heard they broadcast from the bottom of the swimming pool.', 'They say the wireless waves put the milk off.', 'A man told me they can hear us now. This. What we’re saying.'] ],
        re:['So that’s what the wire on the roof is for.', 'Imagine the bill for the electric.', 'Be careful what you say in the elevator.'] },
      { id:'gale', on:'08-24 08-25', at:9.6, src:'paper', rec:'STR-084', say:[
        ['There’s a hurricane out at sea. That’s where this surf comes from.', 'A West Indian hurricane is going by, near two hundred miles off. Not coming in.', 'It’s a big storm, well out to sea, {src} says. We only get the waves.'],
        ['They say there’s a storm out there somewhere. Look at the water.', 'It’s weather from the Indies, I’m told.', 'Somebody said it will miss us.'],
        ['I heard it has taken Florida already.', 'They say it’ll be in the streets by supper.', 'A man told me to tie down my hat and my wife.'] ],
        re:['It’s the quiet before I don’t care for.', 'Keep the children out of it. That’s no bathing sea.', 'Two hundred miles is nothing to a wave.'] },
      { id:'seats', on:'08-28 08-31', at:11.6, src:'paper', rec:'TOP-009', say:[
        ['Seats for the pageant parades, fifty cents to three dollars. It goes by the block.', 'Three dollars from Virginia to Michigan Avenue. Fifty cents down in Chelsea.', 'Five dollars buys you a seat for all three days of the pageant.'],
        ['They say you have to pay to sit for the parades this year.', 'The cheap seats are down in Chelsea, I’m told.', 'Somebody said the good blocks are going fast.'],
        ['I heard they’ll charge you for looking out of your own window.', 'They say it’s ten dollars, and standing is extra.', 'A man told me he has sold the same chair four times.'] ],
        re:['Fifty cents! It’s a parade. It comes to you.', 'I’ll stand on a box. I have the box.', 'Get the end of the block. You see them twice.'] } ],
    // autumn 1929 before the crash: 3 September to 23 October (eraTag 'bm')
    bm:[
      { id:'top', on:'09-03 09-05', at:15.7, src:'boys', rec:'CEN-061', cry:['Extra! Stocks at a new high! Extra!', 'Paper! Best day ever on Wall Street! Paper!'], say:[
        ['Stocks closed higher than they have ever been. It’s in {src}.', 'The averages are at three hundred and eighty-one. Nobody has seen such a number.', 'A new high, the day after Labor Day. {src} has it across the front page.'],
        ['They say the market has never been so high.', 'Everything went up again, I’m told.', 'Somebody said there is no top to it.'],
        ['I heard they are building the Exchange a second floor.', 'They say it will be five hundred by Christmas.', 'A man told me his barber has retired. On shares.'] ],
        re:['I bought in the spring. I feel like a genius.', 'It has to stop somewhere. Hasn’t it?', 'My brother-in-law says buy. That is what worries me.'] },
      { id:'labor', on:'09-03 09-06', at:9, src:'paper', rec:'CEN-020', say:[
        ['Near a million people on the island for Labor Day, the railroad men say.', 'The hotels ran out of beds. They asked for spare rooms in the newspaper.', '{src} had to beg private families to take the visitors in. No rooms anywhere.'],
        ['They say there was never a Labor Day like it.', 'People slept wherever they could, I’m told.', 'Somebody said there were a million here.'],
        ['I heard they rented out the bathtubs.', 'They say one family let the piano. A couple slept on it.', 'A man told me he shared a bed with a brass band.'] ],
        re:['And today you could roll a hoop down the boards and hit nobody.', 'I let my own room and slept at my sister’s. Four dollars!', 'If every weekend were like that I could buy the hotel.'] },
      { id:'zep', on:'09-03 09-09', at:11.2, src:'paper', rec:'TOP-135', say:[
        ['The Zeppelin has been round the world. Twenty-one days and some hours.', 'It came down at Lakehurst last week. That’s just up the road from here.', 'Round the whole world in three weeks, {src} says. No airship ever did it before.'],
        ['They say the airship is back from going round the world.', 'It went the whole way round, I’m told. Three weeks.', 'Somebody said you could see it from the shore.'],
        ['I heard they forgot a man in Tokyo.', 'They say it’s coming here to pick up salt water taffy.', 'A man told me it goes to the moon next. He had a pamphlet.'] ],
        re:['Three weeks! It takes me that long to answer a letter.', 'I should like to see it. From the ground.', 'What do they do up there all day? Cards, I suppose.'] },
      { id:'nocrown', on:'09-05 09-14', at:10.2, src:'word', x:1400, rec:'TOP-063', say:[
        ['No beauty contest again this year. They gave it up after ’twenty-seven.', 'This was the week for the bathing beauties. They don’t hold it any more.', 'They stopped the contest. It lost money, and the ladies’ clubs complained.'],
        ['They say there’s no beauty pageant this year either.', 'It was too fast for some people, I’m told.', 'Somebody said it might come back.'],
        ['I heard the judges ran off with the contestants.', 'They say it’s been moved to Ohio.', 'A man told me his aunt was to have won it.'] ],
        re:['A pity. It filled the hotels for a week.', 'Good. My husband can look at the ocean for once.', 'They will bring it back when the rooms are empty. You watch.'] },
      { id:'margin', at:10.4, src:'word', x:-900, rec:'ECO-044', say:[
        ['You put ten per cent down. The broker lends you the rest. What could be simpler?', 'I have a thousand dollars of shares, and I put down a hundred.', 'If it falls a tenth, you’re wiped out. But it does not fall, my broker says.'],
        ['They say everybody is buying on margin.', 'You hardly need any money at all, I’m told.', 'Somebody said the bootblack is in the market.'],
        ['I heard you can do it with no money whatever.', 'They say a man bought a railroad with a five-dollar bill.', 'A man told me his dog has an account.'] ],
        re:['And who pays back the other nine hundred?', 'I keep mine in a coffee can. Laugh if you like.', 'That’s the way to do it. Use the other fellow’s money.'] },
      { id:'hall', at:11.6, src:'word', x:-1000, rec:'CEN-018', say:[
        ['The new Hall holds forty-one thousand people. I counted the doors and gave up.', 'Over thirteen million dollars, that Hall cost. It opened in May.', 'You could lose a parade in there. Forty-one thousand seats!'],
        ['They say there’s nothing like the new Hall anywhere.', 'It cost millions, I’m told. The city paid.', 'Somebody said you could put a skyscraper in it, lying down.'],
        ['I heard it has its own weather.', 'They say a man went in for the opening and hasn’t been found.', 'A man told me it’s to be a garage.'] ],
        re:['Thirteen million. And my street has no lamp.', 'It’s very fine. My neck hurts.', 'Who is going to fill it in February?'] },
      { id:'pipes', at:13.4, src:'word', x:-1000, rec:'TRN-074', say:[
        ['They’re building a pipe organ in the new Hall. It’ll be the biggest there is.', 'The organ men have been at it since May. They will be years yet.', 'There’s a pipe in there sixty-four feet long. For one note!'],
        ['They say it’ll be the largest organ in the world.', 'You will feel it more than hear it, I’m told.', 'Somebody said they have only begun.'],
        ['I heard one note killed all the fish off Longport.', 'They say a man is living in the big pipe.', 'A man told me it will be played by electricity, from Paris.'] ],
        re:['Years! I may not live to hear it.', 'I hope they know something cheerful.', 'My landlady is worried about her windows.'] },
      { id:'fare', at:8.3, src:'word', x:600, rec:'CEN-011', say:[
        ['It’s only seven cents to Margate now, on the trolley. It was fourteen.', 'They cut the fare in half in the spring. Seven cents, clear to Longport.', 'Seven cents, and you see the whole island. Cheapest show in town.'],
        ['They say the trolley costs less than it did.', 'It’s half what it was, I’m told.', 'Somebody said they were losing people to the jitneys.'],
        ['I heard it’s free if you sing.', 'They say next year they pay you.', 'A man told me he’s been riding since April.'] ],
        re:['Something went down in price! Frame the ticket.', 'Seven cents to Margate. And what do I do in Margate?', 'I still walk. It’s seven cents.'] },
      { id:'streets', at:16.3, src:'word', x:-3400, rec:'ECO-054', say:[
        ['The Friends have a game where you buy up the town. It has our own streets on it!', 'A teacher at the Friends School brought it. They play it every week.', 'You go round the board and buy property. They drew it themselves, on oilcloth.'],
        ['They say there’s a game with our streets on it.', 'Somebody drew it at home, I’m told. You can’t buy one.', 'You pay rent to each other. For fun!'],
        ['I heard a family stopped speaking over it.', 'They say a man lost his real house.', 'A man told me the mayor wants his street made dearer.'] ],
        re:['A real estate game. In this town! Haven’t they had enough?', 'I pay rent all week. I won’t do it on a Saturday night.', 'What does my street cost? Is that all?'] },
      { id:'hop', at:19.6, src:'word', x:2600, rec:'TOP-140', say:[
        ['There’s a new dance. The Lindy Hop. They brought it down from Harlem.', 'He threw her clear over his shoulder, and she landed on the beat.', 'They call it after Lindbergh. You can see why. Nobody’s on the ground.'],
        ['They say the Charleston is finished. It’s all the Lindy now.', 'It comes from New York, I’m told. From Harlem.', 'Somebody said you need a good back for it.'],
        ['I heard a girl went through a skylight.', 'They say you need a pilot’s licence.', 'A man told me it’s good for the liver.'] ],
        re:['I had only just got the hang of the Charleston.', 'Those dancers from Harlem! I never saw anything so quick.', 'I tried it. I’m walking home.'] },
      { id:'pole', at:12.7, src:'paper', rec:'TOP-087', say:[
        ['A fellow sat on a flagpole in Baltimore for twenty-three days. On purpose.', 'Twenty-three days up a pole! They sent his dinner up in a bucket.', 'People paid to stand and look at a man sitting down. It’s in {src}.'],
        ['They say sitting on flagpoles is all the rage.', 'He was up there for weeks, I’m told.', 'Somebody said boys are doing it in the back yard.'],
        ['I heard he got married up there.', 'They say the pole got tired first.', 'A man told me he came down and couldn’t find his house.'] ],
        re:['What for?', 'My husband has sat longer than that. Nobody sent a bucket.', 'There must be an easier way to be quiet.'] },
      { id:'hems', at:10.9, src:'paper', rec:'CLO-071', say:[
        ['Paris says skirts are coming down again. I’ve only just bought these.', 'They’re showing them long in Paris, {src} says. And the waist back where it belongs.', 'Everybody here’s still at the knee. But you wait.'],
        ['They say short skirts are finished.', 'It’s all to be long again, I’m told.', 'Somebody said the waist is coming back.'],
        ['I heard it’s the cloth merchants who thought of it.', 'They say knees will be against the law.', 'A man told me the hems follow the market. He was serious.'] ],
        re:['Down! After all the trouble we had getting them up.', 'I shall let mine out and say nothing.', 'Nobody asks us. They just tell us from Paris.'] },
      { id:'picture', on:'10-05 10-20', at:14.3, src:'paper', rec:'TOP-136', say:[
        ['“Gold Diggers of Broadway” is out. All talking, all singing, and all in colour.', 'You see their dresses in the real colours. Pink! On the screen!', 'It’s about chorus girls after rich men, and every word of it out loud.'],
        ['They say the new picture is all in colour.', 'It talks and it sings, I’m told. The whole way through.', 'Somebody said black and white is finished.'],
        ['I heard the next one will have smells.', 'They say the colours come off on your hands.', 'A man told me he went in at noon and came out Thursday.'] ],
        re:['First they talk, now they’re pink. Where will it end?', 'I liked it when they kept quiet and I could think.', 'I’ve seen it twice. For the dresses.'] },
      { id:'ten', on:'10-12 10-13', at:16.6, src:'radio', rec:'TOP-131', say:[
        ['The Athletics were down eight to nothing. They made ten runs in one inning!', 'Ten runs in the seventh! I heard it on {src} and I didn’t believe it.', 'The fellow in centre field lost it in the sun. Ten runs came in.'],
        ['They say Philadelphia came back from nowhere.', 'It was all in the seventh inning, I’m told.', 'Somebody said the sun got in his eyes.'],
        ['I heard it was thirty runs and they ran out of numbers.', 'They say the ball never came down.', 'A man told me he was there. He wasn’t. He was here.'] ],
        re:['Ten! I had turned it off. I had turned it off!', 'I shall tell my grandchildren I was sitting next to a wireless.', 'Poor fellow. The sun, of all things.'] },
      { id:'champs', on:'10-14 10-18', at:17.2, src:'radio', rec:'TOP-130', say:[
        ['The Athletics are champions of the world! Three runs in the ninth to win it.', 'They won it in the last of the ninth. The first since nineteen thirteen.', 'Three to two. I shouted so loud the landlady came up.'],
        ['They say Philadelphia won the Series.', 'It was in the very last inning, I’m told.', 'Somebody said they rang the church bells.'],
        ['I heard the whole team is coming here to swim.', 'They say they get their shares paid in shares.', 'A man told me he pitched the last inning.'] ],
        re:['Sixteen years I waited for that.', 'I had two dollars on Chicago. Don’t tell my father.', 'Everything’s going up this year. Even the Athletics.'] },
      { id:'guards', on:'10-14 10-19', at:9.2, src:'word', x:600, rec:'STR-012', say:[
        ['The life guards go off for the winter this week. You’re on your own out there.', 'They’re putting the boats away. The guards are finished till May.', 'That’s the last of the guards. If you want to drown, do it by Friday.'],
        ['They say the beach patrol’s gone home.', 'They stay till the middle of October, I’m told, if it’s warm.', 'Somebody said the stands come down on Friday.'],
        ['I heard one of them wouldn’t leave his chair.', 'They say they turn into waiters. I believe that one.', 'A man told me they hibernate.'] ],
        re:['Who would go in? It’s October.', 'I’ll miss them. I don’t swim. I just like them there.', 'My sister will be heartbroken till spring.'] },
      { id:'eleven', on:'10-19 10-20', at:13.8, src:'radio', rec:'TOP-145', say:[
        ['Listen to that crowd. That’s the football, on {src}. Seventy thousand of them.', 'Every college boy in the country is at a game today. With a flask.', 'You can follow every play on {src} and never get your feet cold.'],
        ['They say you can’t get a seat for the football.', 'Everybody’s listening to the game, I’m told.', 'Somebody said the students have gone quite mad.'],
        ['I heard they play with real pigs.', 'They say the band scored.', 'A man told me his nephew’s goal won it. The nephew’s in the band.'] ],
        re:['Twenty-two boys fall over, and seventy thousand cheer.', 'I went once. I saw a hat. It was in front of me the whole time.', 'Turn it up a little, would you?'] },
      { id:'fountain', on:'10-21 10-23', at:18.4, src:'word', x:7060, rec:'FUN-019 STR-006', say:[
        ['They’ve lit the new fountain in the park. Seventy-two different colours!', 'The electric lamp is fifty years old, and that’s its present. Go after dark.', 'Twenty-five thousand dollars’ worth of coloured water. It goes up thirty feet.'],
        ['They say there’s a fountain with lights in it, in the park.', 'It changes colour by itself, I’m told.', 'Somebody said go after supper.'],
        ['I heard it’s champagne on Saturdays.', 'They say it gave a man a colour. He’s still green.', 'A man told me it’s a signal to ships.'] ],
        re:['I sat there an hour. I forgot I was cold.', 'Fifty years! My mother remembers the gas.', 'The purple is the best. Wait for the purple.'] } ],
    // from the first day of selling, 24 October, to the turn, 14 November
    '29':[
      { id:'thursday', on:'10-24', at:11.3, src:'boys', rec:'TOP-018', crash:1, cry:['Extra! Stocks tumble! Extra!', 'Selling wave hits Wall Street! Paper!'], say:[
        ['They’re all selling at once. The tape is an hour behind already.', 'Everybody wants to sell and nobody wants to buy. Since ten o’clock this morning.', 'It’s falling so fast the ticker can’t print it. So {src} says.'],
        ['They say something has gone wrong on Wall Street.', 'Stocks are falling, I’m told. All of them.', 'Somebody said there’s a crowd outside the Exchange.'],
        ['I heard they’ve locked the brokers in.', 'They say the lights went out and somebody sold everything.', 'A man told me it’s a practical joke. He was very pale.'] ],
        re:['It’s only the summer people selling. It will be up by Friday.', 'I have to telephone. Have you a nickel?', 'Say that again. Slowly.'] },
      { id:'behind', on:'10-24', at:15.4, src:'word', x:-900, rec:'TOP-018', crash:1, say:[
        ['The Exchange has shut for the day, and the ticker’s still printing. Hours behind.', 'They’re all standing in there, looking at prices from lunchtime.', 'Nobody will know till tonight what they’re worth. The tape’s that far behind.'],
        ['They say the ticker is still running.', 'Nobody can say what anything closed at, I’m told.', 'Somebody said it came back a little at the end.'],
        ['I heard it’s printing backwards.', 'They say the last price was a question mark.', 'A man told me he’s worth a million, or nothing.'] ],
        re:['Then I shall not look till morning.', 'I was rich at breakfast. What am I now?', 'That’s a cruel thing to do to people. Make them wait.'] },
      { id:'record', on:'10-25', at:7.4, src:'boys', rec:'TOP-018', crash:1, cry:['Record day on the Exchange! Paper!', 'Extra! Thirteen million shares! Extra!'], say:[
        ['Near thirteen million shares yesterday. There was never such a day. It’s in {src}.', 'Twelve million nine hundred thousand shares changed hands. In one day!', 'The worst is over, the paper says. It says so twice.'],
        ['They say yesterday was the biggest day the Exchange ever had.', 'It steadied at the end, I’m told.', 'Somebody said the clever people are buying today.'],
        ['I heard it was a hundred million shares.', 'They say a boy pressed the wrong button.', 'A man told me it was all one man. In Chicago.'] ],
        re:['Then it’s finished. Good. We can eat lunch.', 'Thirteen million sold. And who bought them?', 'I got out in August. Everybody laughed at me.'] },
      { id:'wires', on:'10-24 10-27', at:10.1, src:'word', x:-900, rec:'ECO-044', crash:1, say:[
        ['My broker wired for more money. By noon, he says, or he sells me out.', 'I put down a tenth. The tenth is gone. Now they want another.', 'There’s a line at the telegraph desk clear out to the boards.'],
        ['They say the brokers are all calling for money.', 'You have to pay up or lose the lot, I’m told.', 'Somebody said people are pawning their watches.'],
        ['I heard a broker took a man’s car, with his wife in it.', 'They say you can pay in fish.', 'A man told me he sent them a stern letter.'] ],
        re:['Don’t send it. That’s good money after bad.', 'How much? No. Don’t tell me.', 'That’s the part nobody read. It’s all in the small print.'] },
      { id:'fountain2', on:'10-24 10-26', at:18.4, src:'word', x:7060, rec:'FUN-019', say:[
        ['The fountain in the park’s still going. All seventy-two colours. It doesn’t know.', 'I went to look at the coloured fountain. It was that or the newspaper.', 'They lit it Monday, for the electric lamp. It seems a long time ago.'],
        ['They say the new fountain’s very soothing.', 'People are going to the park to look at it, I’m told.', 'Somebody said the blue one lasts longest.'],
        ['I heard it runs on ticker tape.', 'They say it’s been told to look cheerful.', 'A man told me he threw in a share, for luck.'] ],
        re:['Twenty-five thousand dollars, and it’s still worth it. That’s one thing.', 'I threw a penny in. It’s my best investment.', 'Let’s go again tonight.'] },
      { id:'diggers', on:'10-24 10-28', at:14.3, src:'paper', rec:'TOP-136', say:[
        ['“Gold Diggers” is still on. Chorus girls after rich men. They had better hurry.', 'I went back to the colour picture. For two hours nobody mentioned Wall Street.', 'They sing right through it, and all in colour. I needed that.'],
        ['They say the picture houses are full.', 'It’s the one with the chorus girls, I’m told. In colour.', 'Somebody said it’s good for the nerves.'],
        ['I heard they’ve changed the ending. Nobody’s rich.', 'They say the girls want cash now.', 'A man told me he’s seen it nine times since Thursday.'] ],
        re:['I looked at the dresses and I didn’t think at all.', 'Gold! Whose?', 'It’s warm in there. Nobody can telephone you.'] },
      { id:'gone', on:'10-24 10-28', at:9.2, src:'word', x:600, rec:'STR-012', say:[
        ['The guards’ stands are all empty. I never noticed how big the beach was.', 'Not one life guard left. They went off last week.', 'You could have the whole ocean to yourself this morning.'],
        ['They say the beach is closed for the winter.', 'There’s nobody out there but gulls, I’m told.', 'Somebody said the water’s still warm.'],
        ['I heard the guards all went to Wall Street. To pull people out.', 'They say the ocean’s to be drained till May.', 'A man told me he swam to Ventnor to avoid his broker.'] ],
        re:['We could use a life guard this week.', 'I like it like this. Just the waves going in and out.', 'It’s a comfort, the sea. It has seen worse.'] },
      { id:'sunday', on:'10-26 10-27', at:11, src:'word', x:1400, rec:'TOP-018', crash:1, say:[
        ['It’s shut till Monday. Nobody can lose a cent till Monday.', 'Everyone says it’ll come right on Monday. They all say it a little too fast.', 'They say prayers for it in church, and then they stand about and do sums.'],
        ['They say it’ll all be put right next week.', 'The worst’s behind us, I’m told.', 'Somebody said the big men met over the weekend.'],
        ['I heard Monday’s been cancelled.', 'They say it opens at half price.', 'A man told me to buy everything. He’s eating my sandwich.'] ],
        re:['Then let us have one Sunday without it.', 'I shan’t sleep till ten on Monday morning.', 'You couldn’t sell on Thursday. What makes Monday better?'] },
      { id:'rehearse', on:'10-26 10-28', at:17.4, src:'word', x:2600, rec:'FUN-021', say:[
        ['A new play opens Monday at the playhouse. It hasn’t been to New York yet.', 'They’re rehearsing the new one all weekend. You can hear them shouting.', 'They try the plays on us first. If we laugh in the wrong place, they fix it.'],
        ['They say there’s a new play on Monday.', 'It’s called “White Flame”, I’m told.', 'Somebody said there’s seats. Plenty of seats.'],
        ['I heard they’ve lost the third act.', 'They say the hero’s a broker. They’re changing that.', 'A man told me it’s a comedy. The author says it isn’t.'] ],
        re:['Monday! Who will feel like a play on Monday?', 'I’ll go. The seats are paid for.', 'Something new. Good. I’m tired of the old one.'] },
      { id:'kick', on:'10-26 10-27', at:14, src:'radio', rec:'TOP-145', say:[
        ['They’re all at the football today. Seventy thousand, and not one ticker.', 'That’s the game on {src}. Turn it up. I don’t want to think.', 'You hear them roar? That’s what it sounded like in the brokers’ on Thursday.'],
        ['They say the stadiums are full just the same.', 'Everyone’s listening to the football, I’m told.', 'Somebody said it’s the last good Saturday.'],
        ['I heard they passed a hat at half time. For the coach.', 'They say the referee sold short.', 'A man told me both sides lost.'] ],
        re:['At least somebody’s holding the line.', 'They have flasks. I should like a flask.', 'What’s the score? The football, I mean.'] },
      { id:'longer', on:'10-27 10-28', at:10.6, src:'paper', rec:'CLO-071', say:[
        ['Skirts will be down to the calf by Christmas, {src} says. Down! Everything’s down.', 'Paris has let the hems down. It must be catching.', 'They’re wearing them longer in New York already. It’s in {src}.'],
        ['They say hems are falling too.', 'It’s long skirts for the winter, I’m told.', 'Somebody said the knee’s over.'],
        ['I heard they’ll be to the ankle by Friday.', 'They say you can have your old one stretched.', 'A man told me it’s the brokers’ wives. They want to hide their shoes.'] ],
        re:['I can’t buy a new one. Not this week.', 'I’ll sew a piece on. My mother would know how.', 'Well, it’ll be warmer.'] },
      { id:'monday', on:'10-28', at:15.7, src:'boys', rec:'TOP-019', crash:1, cry:['Extra! Stocks fall again! Worst day yet! Extra!', 'Billions gone in a day! Read all about it!'], say:[
        ['Down thirty-eight points. In one day! It never did that before.', 'It fell from the bell to the bell. Nobody came to hold it up. It’s in {src}.', 'Thursday was only the beginning. Look at that. Thirty-eight.'],
        ['They say today was worse than Thursday.', 'There was nobody buying at all, I’m told.', 'Somebody said tomorrow’s going to be terrible.'],
        ['I heard it’s at zero.', 'They say the bankers have gone fishing.', 'A man told me it’s only the thermometer they’re reading.'] ],
        re:['I’m sold out. That’s all. There isn’t any more to say.', 'I told you to get out. No. I didn’t. I should have.', 'Let’s walk. I don’t want to go up to the room.'] },
      { id:'mon', on:'10-29', at:7.4, src:'boys', rec:'TOP-019', crash:1, cry:['Extra! Stocks fall thirty-eight points! Read all about it!', 'Paper! Worst day on the Exchange! Paper!', 'Extra! Extra! Wall Street in panic!'], say:[
        ['The market fell thirty-eight points yesterday. Thirty-eight. It’s in {src}.', 'Near thirteen per cent in one day, {src} says. The worst yet.', 'Yesterday was the worst day the Exchange ever had. I read it twice.'],
        ['They say stocks took another bad fall yesterday.', 'The market’s down again, I’m told. A long way down.', 'Somebody said yesterday was worse than Thursday.'],
        ['I heard the Exchange has shut its doors.', 'They say every stock is worth half what it was on Friday.', 'A man told me the banks close at noon. I am going to the bank.'] ],
        re:['Thirty-eight points. I stopped reading after that.', 'It will come back. It always comes back. Doesn’t it?', 'I told him in the summer. I told him.'] },
      { id:'tape', on:'10-29', at:10.4, src:'word', x:-900, rec:'TOP-018', crash:1, cry:['Ticker hours behind! Nobody knows the prices!', 'Extra! The tape can’t keep up! Extra!'], say:[
        ['The ticker is running hours behind. A man doesn’t know what he’s worth.', 'On Thursday the tape ran hours late. Near thirteen million shares. Today is worse.', 'They read the prices off the tape and the prices are two hours old.'],
        ['They say the tape can’t keep up with the selling.', 'Nobody knows the real prices, I’m told. Not even the brokers.', 'The ticker’s behind again, somebody said.'],
        ['I heard the ticker broke down altogether.', 'They say the brokers have stopped answering the telephone.', 'A man told me they are making the prices up. Just making them up.'] ],
        re:['Two hours old! You could be ruined and not know till lunch.', 'I stood at the board an hour. I couldn’t look and I couldn’t leave.', 'My broker says hold. He would say hold.'] },
      { id:'bank', on:'10-29', at:12.0, src:'boys', rec:'(already in the game: the bankers’ meeting)', crash:1, cry:['Bankers meet to steady the market!', 'Extra! Big banks step in! Extra!'], say:[
        ['The bankers are meeting to steady the market. It’s in the noon paper.', 'The big banks put money in to hold it up, {src} says.', 'The bankers met again this morning. The paper is hopeful. The paper.'],
        ['They say the banks will buy and hold it up.', 'The bankers are doing something, I’m told.', 'Somebody said the big men have it in hand.'],
        ['I heard the bankers have fixed it. All over by supper.', 'They say the bankers sold first and met afterward.', 'A man told me the President is coming to Wall Street himself.'] ],
        re:['They held it up on Thursday. It didn’t hold.', 'When the bankers call a meeting, I count my change.', 'Thank heaven somebody is in charge.'] },
      { id:'women', on:'10-30', at:13.5, src:'paper', rec:'TOP-016', crash:1, say:[
        ['Women fainted at the brokers’ boards when their margins went, {src} says.', 'Thousands of women were in the market, the paper says. Teachers, stenographers, society.', 'Women of every class are wiped out, the paper has it. They sat before the boards all day.'],
        ['They say it’s the stenographers who are ruined, as much as the swells.', 'A good many women were in it, I’m told. More than you’d think.', 'Somebody said the ladies crowded the tickers like the men.'],
        ['I heard a society woman lost her house before lunch.', 'They say half the schoolteachers in Philadelphia are ruined.', 'A girl told me her whole office was in the same stock. The whole office.'] ],
        re:['My sister-in-law was in it. Nobody has asked her how deep.', 'Why shouldn’t a woman speculate? She can lose as well as a man.', 'A teacher’s savings. On margin. It doesn’t bear thinking of.'] },
      { id:'close', on:'10-29', at:15.6, src:'boys', rec:'TOP-019', crash:1, cry:['Extra! Sixteen million shares! Extra!', 'Extra! Stocks crash! Read all about it!', 'Biggest day of selling in history! Paper!'], say:[
        ['Sixteen million shares today. Sixteen million.', 'Down another thirty points at the close. That is near a quarter gone in two days.', 'Fourteen billion dollars gone, {src} reckons. Billion, with a B.'],
        ['They say it’s the biggest day of selling there ever was.', 'It closed lower again, I’m told. Much lower.', 'Somebody said millions of shares went for whatever they would bring.'],
        ['Sixty million shares, a man told me.', 'I heard nothing was sold at all. No buyers at any price.', 'They say the Exchange will not open tomorrow. Or ever.'] ],
        re:['The paper calls it plain gambling. Investors, they called themselves.', 'Sixteen million. Who is left to sell?', 'I’m glad I never understood it well enough to buy any.', 'We have the most money in the world, and the most gamblers.'] },
      { id:'wire', on:'10-29', at:17.1, src:'radio', rec:'TOP-068', crash:1, say:[
        ['The wireless gave the closing prices at five. I wish I had not listened.', 'They read the final prices over the radio at five. Then the usual programmes.', 'Closing prices on the wireless, and comedy at eleven, market or no market.'],
        ['They say the prices were on the radio. All of them bad.', 'There was a market report on the wireless, I’m told.', 'Somebody heard the close on a loud-speaker in a shop door.'],
        ['I heard the announcer wept on the air.', 'They say the radio has stopped giving the prices. Too dreadful.', 'A man told me the wireless said to stay away from the banks.'] ],
        re:['Stock prices, and then the comedians. What a world.', 'I shall listen to the comedy at eleven and think about it tomorrow.'] },
      { id:'egg', on:'10-30 10-31', at:19.0, src:'word', x:-2000, rec:'TOP-067', crash:1, say:[
        ['You see the show paper? “Wall St. Lays an Egg.” That’s the whole front page.', 'The theatre fellows have a headline for it: Wall Street lays an egg.', '“Wall St. Lays an Egg.” Trust show people to say it plain.'],
        ['Some paper says Wall Street laid an egg. An egg!', 'The show people are making jokes of it already, I’m told.', 'There is a headline going round the piers. Something about an egg.'],
        ['Somebody said Wall Street is selling eggs now. I didn’t follow it.', 'They say the theatres all close by Christmas.', 'I heard the actors lost more than the bankers.'] ],
        re:['Laid an egg. Well, so it did.', 'Half the vaudeville bill was in the market. They’ll be doing two shows a day forever.'] },
      { id:'play', on:'10-29 11-02', at:18.6, src:'word', x:2600, rec:'FUN-021', say:[
        ['There’s a new play trying out here. “White Flame.” New York hasn’t seen it yet.', 'We get them first. If it dies here, it never sees New York.', '“White Flame,” at the playhouse. A new one. It opened Monday.'],
        ['They say there’s a new play on, up the boards.', 'They try them out on us first, I’m told.', 'Somebody said the second act wants work.'],
        ['I heard they’re rewriting it during the intervals.', 'They say the leading man is paid in ginger ale.', 'A man told me everybody dies. He may have meant the audience.'] ],
        re:['A play! This week! Well, it’s warm in there.', 'I want something with a happy ending. I’m not fussy about the rest.', 'Half the house was empty. The other half was reading the stock page.'] },
      { id:'up', on:'10-30', at:15.6, src:'boys', rec:'TOP-149', cry:['Extra! Stocks shoot up! Extra!', 'Market comes back! Twelve per cent! Paper!'], say:[
        ['It came back! Up twenty-eight points. Twelve per cent in a day.', 'Stocks went up today nearly as fast as they came down. It’s in {src}.', 'Twenty-eight points up. I’ve been reading it over and over.'],
        ['They say the market turned around.', 'Stocks are up again, I’m told. A long way up.', 'Somebody said it’s all over. The bad part.'],
        ['I heard it has all come back. Every cent.', 'They say one rich man bought the whole Exchange this morning.', 'A man told me he doubled his money by lunch. He didn’t look it.'] ],
        re:['It’s up twelve. It was down twelve twice. I can do that sum.', 'I told you. Didn’t I tell you? I told you.', 'I’ll believe it when my broker stops crying.'] },
      { id:'gamble', on:'10-30 11-01', at:9.4, src:'paper', rec:'TOP-017', say:[
        ['Plain gambling, {src} calls it. Buying on margin.', 'We have the most money in the world, and the most gamblers. It’s in {src}.', 'They like to call themselves investors. That’s what {src} says. I laughed.'],
        ['They say buying on margin was only gambling all along.', 'The papers are scolding everybody, I’m told.', 'Somebody said it serves us right.'],
        ['I heard they’re going to make it against the law to own a stock.', 'They say the preachers knew in August.', 'A man told me the horses are safer. He may have something there.'] ],
        re:['Easy to say now. Where was he in September?', 'I was an investor on Monday. Now I’m a gambler.', 'At least at the track you get the fresh air.'] },
      { id:'gain', on:'10-31', at:7.4, src:'boys', rec:'TOP-149', cry:['Paper! Stocks up twelve per cent! Paper!', 'Market gains back twenty-eight points! Read about it!'], say:[
        ['Twelve per cent yesterday. The best news in {src} all week.', 'The market gained back twenty-eight points yesterday. That’s something.', 'It closed at two fifty-eight yesterday. It was two thirty on Tuesday.'],
        ['They say yesterday was a good day, for once.', 'The worst is over, I’m told.', 'Somebody said to buy now. Somebody always does.'],
        ['I heard the whole thing was a mistake in the adding.', 'They say it’ll be back where it was by Saturday.', 'A man told me he’s buying a yacht. On margin.'] ],
        re:['One good day. I have one good tooth. It doesn’t help.', 'I’m not looking. Tell me at Christmas.', 'Now they’ll all go and do it again.'] },
      { id:'colour', on:'10-31 11-03', at:13.2, src:'paper', rec:'FUN-020 TOP-136', say:[
        ['“Gold Diggers of Broadway” is on. Talking, singing, and every bit of it in colour.', 'Seven picture houses open, {src} says. And one of them has a picture in colours.', 'There are seven pictures in town, and a stage play. Take your pick.'],
        ['They say there’s a picture in colour on.', 'All the pictures talk now, I’m told. All of them.', 'Somebody said the girl in it is a scream.'],
        ['I heard the pictures are free this week. On account of everything.', 'They say the next ones will smell, too.', 'A man told me the talking is a fellow behind the screen.'] ],
        re:['A show about girls after rich men. They’re a week late.', 'Two hours without a ticker. I’ll take it.', 'I liked them better when they kept quiet.'] },
      { id:'light', on:'10-31 11-04', at:18, src:'word', x:7060, rec:'FUN-019 STR-006', say:[
        ['The new fountain does seventy-two colours. They only lit it the other Monday.', 'A fountain of light, in the park. Thirty feet, the jets go up.', 'It’s fifty years since the electric lamp. That’s what the fountain is for.'],
        ['They say the fountain changes colour all night.', 'There’s a new fountain in the park, I’m told. Electric.', 'Somebody said it cost twenty-five thousand dollars.'],
        ['I heard you get a shock if you drink from it.', 'They say it runs off the tide.', 'A man told me they’ll have to pawn it.'] ],
        re:['Seventy-two colours, and I’m blue.', 'It’s free to look at. That’s my price this week.', 'Fifty years ago it was candles. Some of us are back to candles.'] },
      { id:'shut', on:'11-01', at:7.5, src:'boys', rec:'TOP-150', cry:['Exchange shut today and tomorrow! Paper!', 'No trading till Monday! Read about it!'], say:[
        ['The Exchange is closed, today and tomorrow. To catch up, {src} says.', 'No trading till Monday. The clerks can’t keep up with the paper.', 'They’ve shut it for two days, to count up what happened.'],
        ['They say the Exchange is shut.', 'No prices today, I’m told. None at all.', 'Somebody said they’re only doing the books.'],
        ['I heard it’s shut for good.', 'They say they’ve lost the books and are starting over.', 'A man told me they’re counting it by hand. On their fingers.'] ],
        re:['Closed! I could kiss the man.', 'I went and looked at the board anyway. It was blank. I felt better.', 'You can’t lose money on a day like this. It’s a novelty.'] },
      { id:'wait', on:'11-02 11-03', at:8.5, src:'paper', rec:'TOP-150', say:[
        ['The Exchange doesn’t open again till Monday, {src} says.', 'Still shut. Monday they open again, and we’ll see.', 'They’re still catching up on the paper work. Monday, they open.'],
        ['They say Monday will tell.', 'It opens again on Monday, I’m told.', 'Somebody said the clerks haven’t been home.'],
        ['I heard they won’t open till the New Year.', 'They say Monday will be the worst yet. Or the best.', 'A man told me it’s been sold. The Exchange. The building and all.'] ],
        re:['I dread Monday. I’ve always dreaded Monday, but this one!', 'Two days’ peace. Let’s not talk about it. What did you hear?', 'If they never opened it again, would anybody miss it?'] },
      { id:'skirts', on:'11-02 11-04', at:10.6, src:'paper', rec:'CLO-030 CLO-027', say:[
        ['Skirts are longer, everywhere. And to the floor in the evening, {src} says.', 'Longer skirts and a higher waist. I shall have to buy everything.', 'Choose the modest new lines, {src} says, and not the exaggerated ones.'],
        ['They say the short skirt is finished.', 'It’s all flares and bows now, I’m told.', 'Somebody said the waist has come back.'],
        ['I heard the knee is to be against the law.', 'They say Paris did it to sell cloth.', 'A man told me when stocks fall, skirts fall. He had a chart.'] ],
        re:['Just when nobody can afford the extra yard.', 'I’ll let down the hem and say nothing.', 'My mother never raised hers. She’s in fashion.'] },
      { id:'series', on:'11-03', at:11, src:'word', x:1400, rec:'TOP-130 TOP-131', say:[
        ['They’re playing the Series over again, on that bench. Inning by inning.', 'Ten runs in one inning! They’ll be telling that one when I’m dead.', 'Three weeks since the Athletics won it, and nobody’s talked of anything nicer.'],
        ['They say there’s a fellow on the boards who was at the last game.', 'Philadelphia won it in the ninth, I’m told.', 'Somebody said the sun got in the man’s eyes.'],
        ['I heard the Athletics are being sold to pay for stocks.', 'They say Chicago wants it played over.', 'A man told me he hit the last one himself.'] ],
        re:['Down eight to nothing, and they won it. Somebody tell Wall Street.', 'It’s the only thing in this town that finished up.', 'I’d give a lot to hear that ninth inning again.'] },
      { id:'open', on:'11-04', at:9.9, src:'boys', rec:'TOP-150', cry:['Exchange opens again today! Paper!', 'Wall Street opens this morning! Extra!'], say:[
        ['It opens again this morning. The Exchange. Hold on to something.', 'They’re trading again today, {src} says. First time since Thursday.', 'This is the day. They open the doors and we find out.'],
        ['They say it’s open again.', 'The Exchange is trading, I’m told. I didn’t ask how it’s doing.', 'Somebody said it opened lower.'],
        ['I heard they opened the doors and nobody came.', 'They say it’s all going to be on the level from now on.', 'A man told me he’s selling umbrellas instead.'] ],
        re:['I was better off when it was shut.', 'Don’t tell me. No, tell me. No, don’t.', 'I said I wouldn’t look. I’ve looked twice.'] },
      { id:'eat', on:'11-04 11-07', at:12.4, src:'word', x:2600, rec:'FUN-023', say:[
        ['They want to build a restaurant on the beachfront for four thousand people.', 'Four thousand seats, on the front, and ready by April. Now!', 'There’s a bandleader behind it. Four thousand people at dinner, all at once.'],
        ['They say there’s to be a giant restaurant.', 'Somebody still has money to build with, I’m told.', 'Somebody said it’ll be ready in the spring.'],
        ['I heard it’s to go out over the water, on wheels.', 'They say it’s for feeding the brokers.', 'A man told me it’s one long table.'] ],
        re:['Four thousand! Who’s going to pay the check?', 'That’s what I like. A man who hasn’t read the paper.', 'I’d be glad of one seat at it.'] },
      { id:'roads', on:'11-04', at:17.5, src:'word', x:2600, rec:'FUN-021', say:[
        ['A new play opens tonight. “Cross Roads.” New York hasn’t seen it.', 'Last week’s play is gone and there’s another tonight. “Cross Roads.”', '“Cross Roads” opens tonight at the playhouse. They try it on us first.'],
        ['They say there’s an opening tonight.', 'A new piece at the playhouse, I’m told.', 'Somebody said the girl in it is very good.'],
        ['I heard the author’s hiding in the balcony.', 'They say it closes tomorrow.', 'A man told me it’s about traffic.'] ],
        re:['I’ll go. It’s cheaper than thinking.', 'They open them and they close them. Like banks.', 'New York will only spoil it.'] },
      { id:'drift', on:'11-05 11-06', at:8.1, src:'paper', crash:1, rec:'ECO-044', say:[
        ['Down sixteen points on Monday, {src} says. And they had it going so nicely.', 'Half of what it won back last week went again on Monday. It’s in {src}.', 'A few points a day now. It doesn’t crash any more. It leaks.'],
        ['They say it’s slipping again.', 'It went down some more, I’m told. Quietly.', 'Somebody said the good day was only a day.'],
        ['I heard it can’t go below a hundred. They’ve nailed a board there.', 'They say it’s only down on paper. That’s what a stock is, paper.', 'A man told me it goes up on Fridays. He couldn’t say why.'] ],
        re:['I stopped looking. My feet still walk me to the window.', 'First it falls on you, and then it drips on you.', 'Last week I was frightened. This week I’m tired.'] },
      { id:'coats', on:'11-05 11-08', at:10.2, src:'paper', rec:'CLO-028 CLO-029', say:[
        ['All-wool overcoats, eleven dollars and eighty-five cents, {src} says. Blue or gray.', 'Coats have fur on everything this fall. Collar, cuffs, and down the front.', 'Broadcloth and velour, {src} says, with a great big shawl of fur on top.'],
        ['They say you can get a good overcoat for under twelve dollars.', 'It’s all fur collars this year, I’m told.', 'Somebody said the stores are cutting prices.'],
        ['I heard they’re selling the fur without the coat.', 'They say brokers’ coats are going two for one.', 'A man told me his has a fox on it. He said it was a gift, from the fox.'] ],
        re:['Twelve dollars! I’ll turn the collar on the old one.', 'Fur to the chin, and nothing in the pocket.', 'Buy it now. By January they’ll want it back up to thirty.'] },
      { id:'tower', on:'11-05 11-10', at:11.4, src:'word', x:-1290, rec:'ARC-058', say:[
        ['They’re still putting up that new hotel. Twenty-four floors, right by the boardwalk.', 'The steel’s going up on the new tower. Near four hundred feet, when it’s done.', 'Twenty-four stories, and it opens next year. They’re not stopping for anything.'],
        ['They say the new hotel will be the tallest thing in town.', 'It’s to open next year, I’m told. Crash or no crash.', 'Somebody said you’ll see it from Philadelphia.'],
        ['I heard they’ve run out of money at the ninth floor.', 'They say it leans, but only in the evening.', 'A man told me the top is for the guests who still owe.'] ],
        re:['Who’s going to sleep in it?', 'That’s what I call nerve.', 'At least somebody’s working up there.'] },
      { id:'band', on:'11-05 11-09', at:19.2, src:'word', x:1400, rec:'FUN-022', say:[
        ['There’s a band on the stage before the picture now, and a fellow to run the show.', 'He’s been a whole year at it, that master of ceremonies. They gave him a cake.', 'A picture, a band and a comedian, all on the one ticket. I’d call that a bargain.'],
        ['They say you get a band with your picture.', 'The fellow who tells the jokes has been there a year, I’m told.', 'Somebody said to go for the band and sleep through the picture.'],
        ['I heard the band plays right over the talking.', 'They say he’s told the same joke for a year.', 'A man told me the drummer used to be a banker. Last week.'] ],
        re:['A year of steady work. I’d like to meet him.', 'I went twice. It’s warm, and nobody mentions the market.', 'He got a laugh out of my husband. It’s the first since October.'] },
      { id:'book', on:'11-06 11-11', at:14.2, src:'paper', rec:'TOP-089', say:[
        ['Everybody’s reading that German soldier’s book. “All Quiet on the Western Front.”', 'You can’t get that war book for love or money. The library has a list.', 'It’s written by one of theirs, and it might have been one of ours.'],
        ['They say there’s a war book everyone’s crying over.', 'It’s by a German, I’m told. It’s very good, and very sad.', 'Somebody said not to read it before bed.'],
        ['I heard it’s about the stock market.', 'They say he wrote it in a shell hole, in pencil.', 'A man told me nothing happens in it. It says so on the cover.'] ],
        re:['I was there. I don’t need the book.', 'I finished it, and I sat there. I just sat there.', 'A quiet front. I wish we had one.'] },
      { id:'organ', on:'11-07 11-14', at:13.1, src:'word', x:-1000, rec:'TRN-074', say:[
        ['They’re building the biggest pipe organ in the world in the new Hall.', 'They’ve been at that organ since May. It’ll be years, they say. Thousands of pipes.', 'You can hear them trying one pipe at a time. One was so low I felt it in my hat.'],
        ['They say the Hall is getting an organ.', 'It’s to be the biggest there is, I’m told.', 'Somebody said one of the pipes is as tall as a house.'],
        ['I heard a man climbed in to tune it, and he’s still in there.', 'They say it’ll blow the windows out in Philadelphia.', 'A man told me it runs on sea water.'] ],
        re:['It’s one way to drown out the news.', 'Thousands of pipes! My landlord can’t fix one.', 'I’d like to hear it say one cheerful thing.'] },
      { id:'ball', on:'11-08 11-10', at:15.2, src:'radio', rec:'TOP-145', say:[
        ['Seventy thousand at the big game, and the rest of us round the wireless.', 'They call every play over the radio. You can hear the crowd breathe.', 'My boy knows the name of every halfback in the country. He can’t spell it.'],
        ['They say the stadium was full to the last seat.', 'It was a close one, I’m told.', 'Somebody said it rained on them and nobody left.'],
        ['I heard they played till midnight by lantern.', 'They say the ball went into the river, and so did the fullback.', 'A man told me the coach makes more than the President.'] ],
        re:['Seventy thousand people with money for a ticket!', 'I like the band. I don’t follow the falling down.', 'It’s the one line that’s holding.'] },
      { id:'horses', on:'11-09 11-14', at:8.4, src:'word', x:600, rec:'STR-075', say:[
        ['They’re riding horses on the beach again. They only let them in the cold months.', 'Miles of hard sand at low water, and four people on horses. It was like a painting.', 'You can hire a horse by the pier and ride clear down to the next town.'],
        ['They say there are horses on the beach in the mornings.', 'You have to wait for the tide to go out, I’m told.', 'Somebody said the horses like it better than the riders do.'],
        ['I heard one of them ran away to Cape May.', 'They say it’s the old diving horse, on his holidays.', 'A man told me they’re for sale. By the brokers.'] ],
        re:['Now that’s the way to see the ocean.', 'I’d get on. It’s the getting off.', 'It costs nothing to watch. That’s my sport this year.'] },
      { id:'song', on:'11-10 11-14', at:20.1, src:'word', x:2600, rec:'TOP-137', say:[
        ['The band had a brand-new song last night. “Happy Days Are Here Again.” This week!', 'There’s a new tune called “Happy Days Are Here Again.” Half the room laughed.', 'They’re only just putting it on a record. You mark me, you’ll hear it again.'],
        ['They say there’s a cheerful new song going round.', 'It’s about happy days, I’m told. Whose?', 'Somebody said they played it twice, and people danced.'],
        ['I heard the brokers wrote it.', 'They say you get a nickel back if you sing it.', 'A man told me it’s an old hymn, sped up.'] ],
        re:['Happy days! Well, somebody has to say it.', 'I laughed. Then I hummed it all the way home.', 'They’ve a nerve. It’s a good tune, though.'] },
      { id:'margin', on:'11-11 11-14', at:9.1, src:'paper', crash:1, rec:'ECO-044', say:[
        ['Ten dollars down, ninety on loan. So it only had to drop a tenth, {src} says.', 'That’s how it was done. You put down a tenth, and the broker lent you the rest.', 'My broker telephones every morning. He wants more margin. I want breakfast.'],
        ['They say most of it was bought with borrowed money.', 'You only ever owned a tenth of it, I’m told.', 'Somebody said the calls go out before eight.'],
        ['I heard they come to the door for it now.', 'They say one man paid his margin in canaries.', 'A man told me he’s disconnected his telephone, and his address.'] ],
        re:['So it was never mine. That’s almost a comfort.', 'A tenth down! I wouldn’t buy a hat that way.', 'I did buy a hat that way.'] },
      { id:'slide', on:'11-12', at:15.7, src:'boys', crash:1, cry:['Stocks slide again! Paper!', 'Market at a new low! Read it here!'], rec:'ECO-044', say:[
        ['Down again. Two hundred and nine at the close. It was three eighty-one in September.', 'Another ten points gone today. And sixteen yesterday.', 'It’s lower than it was on the worst day. Nobody even shouted.'],
        ['They say it was down again today.', 'It’s lower than October now, I’m told.', 'Somebody said there’s no floor in it.'],
        ['I heard they’ve stopped printing the numbers. Bad for the ink.', 'They say it falls whether they open or not.', 'A man told me it’ll stop when it gets to him.'] ],
        re:['I’ve nothing left in it, and it still hurts to hear.', 'You get used to it. That’s the awful part.', 'How far down is down?'] },
      { id:'low', on:'11-13', at:15.7, src:'boys', crash:1, cry:['Extra! Stocks under two hundred! Extra!', 'Lowest yet! Half gone since September! Paper!'], rec:'ECO-044', say:[
        ['It closed under two hundred. Almost half of everything, gone since Labor Day.', 'A hundred and ninety-eight. In September it was three hundred and eighty-one.', 'Under two hundred, {src} says. There isn’t a soul left who wants to buy.'],
        ['They say it’s gone under two hundred.', 'Half of it is gone, I’m told. Half!', 'Somebody said it can’t get worse. He said that in October.'],
        ['I heard you can have a railroad for a dollar.', 'They say they’re giving it away with the evening paper.', 'A man told me he’s papering his hall with it.'] ],
        re:['And yet the ocean came in this morning, same as ever.', 'If a fellow had any cash. If.', 'Who would buy now? You’d have to be out of your mind. Or a bird.'] },
      { id:'turn', on:'11-14', at:15.7, src:'boys', crash:1, cry:['Extra! Stocks turn up! Eighteen points! Extra!', 'Market bounces back! Paper!'], rec:'ECO-044', say:[
        ['Up eighteen points today! I’d forgotten it could do that.', 'It turned around, {src} says. Nine per cent, in one day.', 'Up! Two hundred and seventeen at the close. And I sold on Tuesday.'],
        ['They say it went up today.', 'Somebody’s buying again, I’m told.', 'Somebody said yesterday was the bottom. Now he says it.'],
        ['I heard one bird bought the whole lot yesterday.', 'They say it’ll be back at three eighty by Sunday.', 'A man told me he knew it all along. He’s borrowing a dollar.'] ],
        re:['I sold at the bottom. I have a gift.', 'One good day. I’ve met one of those before.', 'I’m not cheering. I’m only standing up.'] } ],
    // the bottom: July and August 1932
    '32':[
      { id:'stamp', on:'07-06 07-10', at:8.6, src:'paper', rec:'TOP-168', say:[
        ['It’s three cents to post a letter now. It went up on the sixth. It’s in {src}.', 'Three cents! It’s been two since I was a girl.', 'I bought stamps on the fifth. Forty of them. That’s my fortune.'],
        ['They say the mail’s gone up.', 'Letters are three cents now, I’m told.', 'Somebody said write smaller and save paper.'],
        ['I heard you pay by the word.', 'They say a kiss on the envelope is a penny extra.', 'A man told me the pigeons are cheaper.'] ],
        re:['Everything else comes down, and that goes up.', 'I’ll walk over and tell her. It’s only Camden.', 'Postcards, then. Everyone can read about my feet.'] },
      { id:'bottom', on:'07-08 07-12', at:16.2, src:'paper', rec:'TOP-170 CEN-061', say:[
        ['The averages closed at forty-one. They were three hundred and eighty-one once.', 'Forty-one! I paid three hundred. I keep the paper to remember.', 'Lowest yet, {src} says. It’s on page nine. Nobody reads it now.'],
        ['They say the market went down again.', 'It’s about a tenth of what it was, I’m told.', 'Somebody said there’s hardly any trading at all.'],
        ['I heard you can buy a railroad for the fare.', 'They say they’re giving shares away with coffee.', 'A man told me it can’t go lower. He’s told me that since nineteen thirty.'] ],
        re:['Is that still going? I’d forgotten about it.', 'If I had a hundred dollars… well. If.', 'It went on the back page the day we all ran out.'] },
      { id:'flyer', on:'07-01 07-09', at:11.1, src:'paper', rec:'TOP-161', say:[
        ['Miss Earhart flew the ocean by herself. All night, alone, from Newfoundland.', 'A woman, alone, clear across the Atlantic. It’s still in {src}.', 'She came down in a field with cows in it. In Ireland! All by herself.'],
        ['They say she did it without anybody to help.', 'It’s never been done by a woman before, I’m told.', 'Somebody said it’s only been done once at all, alone.'],
        ['I heard she stopped for lunch halfway.', 'They say she did it to get away from the photographers.', 'A man told me the cows are famous now.'] ],
        re:['My girl wants goggles. She’s six.', 'All night with nobody to talk to. I’d love it.', 'Good for her. Somebody ought to be going up.'] },
      { id:'bonus', on:'07-10 07-27', at:12.3, src:'paper', rec:'TOP-162', say:[
        ['There are thousands of veterans camped in Washington. They only want their bonus.', 'My brother’s down there with the marchers. He was at the Argonne.', 'They were promised it for nineteen forty-five. They’re hungry now.'],
        ['They say the old soldiers won’t go home till they’re paid.', 'There are whole families in the camp, I’m told.', 'Somebody said they’ve built huts out of crates.'],
        ['I heard they’re all being given farms.', 'They say it’ll be settled by Saturday.', 'A man told me there’s a million of them. There’s plenty.'] ],
        re:['They went when they were called. That’s all I know.', 'Pay them. What’s it for, if it isn’t for that?', 'I sent him two dollars. I wish it were ten.'] },
      { id:'driven', on:'07-28 08-03', at:19.2, src:'radio', rec:'TOP-162', say:[
        ['They drove the veterans out of Washington. With soldiers. It was on {src}.', 'They burned the camp. Their own old soldiers. I can’t get over it.', 'There were women and children in those huts. They used gas on them.'],
        ['They say the marchers are out of Washington.', 'The army was sent in, I’m told.', 'Somebody said a lot of them have nowhere to go.'],
        ['I heard they all went home quietly. They didn’t.', 'They say it was only for one night.', 'A man told me it never happened. He hasn’t a wireless.'] ],
        re:['My brother walked home. He won’t talk about it.', 'I never thought I’d hear that. Not here.', 'If one of them comes to my door, he eats.'] },
      { id:'games', on:'07-30 08-05', at:12.1, src:'paper', rec:'TOP-160', say:[
        ['The Olympic Games are on, out in Los Angeles. Half the countries couldn’t pay to come.', 'They’ve opened the Games, out in California. In this heat!', 'They built a village for the runners, {src} says. Just for the men.'],
        ['They say the Olympic Games are in California this time.', 'Not so many countries came, I’m told. It’s the fare.', 'Somebody said the running is very fast.'],
        ['I heard one team swam.', 'They say the winner gets a job.', 'A man told me he’d have gone, but for his knee.'] ],
        re:['Running about in the sun, for a medal. You can’t eat a medal.', 'I’m glad somebody’s doing something nice.', 'I ran for a trolley this morning. Nobody gave me anything.'] },
      { id:'babe', on:'08-05 08-14', at:13.4, src:'paper', rec:'TOP-160', say:[
        ['That girl from Texas has two gold medals. Didrikson. They call her Babe.', 'She throws, she jumps, she hurdles. Two golds at the Games, {src} says.', 'Babe Didrikson! There’s nothing she can’t do. She sews, too.'],
        ['They say a girl’s the best athlete out there.', 'She’s won two already, I’m told.', 'Somebody said she beat a whole team by herself once.'],
        ['I heard she threw the javelin into the next county.', 'They say she’s going to play for the Yankees.', 'A man told me she’s three sisters.'] ],
        re:['Two golds. My girls have gone out in the yard with a broom handle.', 'They’ll be wanting the vote next. Oh. That’s right.', 'Another Babe! And this one can run.'] },
      { id:'sixty', on:'08-15 08-27', at:17.3, src:'radio', rec:'TOP-165', say:[
        ['Foxx hit another one! He might catch the Babe’s sixty.', 'Listen to {src}. That’s Jimmie Foxx up. The whole of Philadelphia’s holding on.', 'He hits them clear out of the park, that Foxx. Over the roof!'],
        ['They say Foxx is going for the record.', 'He’s ahead of where the Babe was, I’m told.', 'Somebody said they’ll walk him from now on.'],
        ['I heard one came down in Camden.', 'They say he uses a telegraph pole.', 'A man told me he caught one. In Absecon.'] ],
        re:['A bleacher seat’s fifty cents. I listen at the barber’s window.', 'Give us something, Jimmie. We could use it.', 'Sixty. Nobody will ever do that twice.'] },
      { id:'eclipse', on:'08-28 08-31', at:9.4, src:'paper', rec:'TOP-167', say:[
        ['There’s an eclipse on Wednesday. We’ll have most of it here, {src} says.', 'You look at it through smoked glass. Don’t look at it bare. You’ll go blind.', 'They’ll have the whole of it in New England. We get a big bite out of it.'],
        ['They say the sun goes out on Wednesday.', 'It’s in the afternoon, I’m told.', 'Somebody’s selling smoked glass for a dime.'],
        ['I heard it’s to save on electricity.', 'They say it stays dark till Friday.', 'A man told me it’s Wall Street’s doing.'] ],
        re:['It’s free, anyhow. That’s the best kind of show.', 'The gulls will all go to bed. You watch.', 'Even the sun’s cutting its hours.'] },
      { id:'sheriff', at:10, src:'word', x:-900, rec:'ECO-013 ECO-038', say:[
        ['A place that was mortgaged for thirteen thousand went for a hundred dollars. One hundred.', 'The sheriff sold it on the steps. There was only the one bid.', 'They bid twelve thousand in December, and couldn’t pay. Now it’s gone for a hundred.'],
        ['They say you can buy a house at the sheriff’s for next to nothing.', 'Nobody bids, I’m told. Nobody has it.', 'Somebody said there’s a sale every week.'],
        ['I heard one went for a ham.', 'They say the sheriff bought it himself, out of pity.', 'A man told me they’ll pay you to take a hotel.'] ],
        re:['That was somebody’s home.', 'A hundred dollars! And I haven’t got ten.', 'Somebody will be very rich out of this someday. Not us.'] },
      { id:'taxes', at:11.4, src:'word', x:-3400, rec:'ECO-019 ECO-013', say:[
        ['I own three lots, and I can’t give them away. Nobody wants the taxes.', 'Everything on my street’s for sale. There aren’t any signs. You just know.', 'He held out for ten thousand in ’twenty-nine. You should see him now.'],
        ['They say half the town’s behind on its taxes.', 'Land’s worth nothing, I’m told. There’s no one to sell to.', 'Somebody said the city owns more of it every month.'],
        ['I heard you can have the marsh free if you take the mosquitoes.', 'They say a man traded a corner lot for a goat.', 'A man told me he was paid to take one.'] ],
        re:['It’s sand. It was always sand. We forgot.', 'Hold on to it. You never know. No. You do know.', 'The ocean’s still there. That’s what they were paying for.'] },
      { id:'streets', at:16.4, src:'word', x:-3400, rec:'ECO-054', say:[
        ['We play that property game every Friday. It’s the only way I’ll own a hotel.', 'My cousin drew us a board. It has our own streets on it.', 'You buy up the whole street, and then you charge double. Isn’t that wicked?'],
        ['They say everybody’s making their own board.', 'It’s got real streets on it, I’m told. Ours!', 'Somebody said a man’s trying to sell them.'],
        ['I heard the bank in it failed.', 'They say one game’s been going since March.', 'A man told me he paid his real rent with it. Once.'] ],
        re:['I lost everything twice last Friday. It was lovely.', 'It costs nothing, and it goes on for hours. That’s what we want.', 'I was the bank. It’s the only bank I trust.'] },
      { id:'pipes', at:13.4, src:'word', x:-1000, rec:'TRN-074', say:[
        ['The organ’s almost finished. Three years they’ve been at it. By Christmas, they say.', 'They tried the big pipe. You don’t hear it. Your coat hears it.', 'It’ll have more pipes than any in the world. And nobody’s been paid on time.'],
        ['They say it’s nearly ready, the big organ.', 'They’re still working in there, I’m told.', 'Somebody said the money’s run out again.'],
        ['I heard they’re using the pipes to house people.', 'They say it woke up a lighthouse keeper in Delaware.', 'A man told me it only plays one tune.'] ],
        re:['At least it’s work for somebody.', 'Three years! It was a different world when they started it.', 'I hope it’s loud. I’d like something loud.'] },
      { id:'suits', at:10.6, src:'word', x:1400, rec:'CLO-065', say:[
        ['Two-piece bathing suits! The city said yes, in May. You can see their middles.', 'They had a court about it. A propriety court. And the ladies won.', 'Bare in the middle, and it’s allowed. My mother’s gone back to the hotel.'],
        ['They say you can wear a two-piece now.', 'It’s been made legal, I’m told. Just this summer.', 'Somebody said the trunks have to be ten inches.'],
        ['I heard they have a man with a ruler. He’s very happy.', 'They say next year it’s one piece. The bottom one.', 'A man told me it saves cloth.'] ],
        re:['Half a suit. Is it half the price?', 'I’ve waited all my life to be cool. I’m wearing it.', 'Well, times are hard. Everyone’s cutting back.'] },
      { id:'sailors', at:8.4, src:'word', x:600, rec:'CLO-066', say:[
        ['The men who sweep the beach have to wear sailor suits now. By order.', 'They can’t decide what hats to give the police. Helmets or yachting caps.', 'Look at the beach cleaners. All dressed up like the Navy.'],
        ['They say there’s a rule about everything on this beach.', 'The sweepers got new uniforms, I’m told.', 'Somebody said the police want pith helmets.'],
        ['I heard one of them was saluted by an admiral.', 'They say the gulls get little hats next.', 'A man told me it’s a real ship. It’s only parked.'] ],
        re:['It’s a job. I’d wear a grass skirt.', 'They look nice. I’ll say that. They look very nice.', 'No money for the schools, but we have hats.'] },
      { id:'horse', at:15.2, src:'word', x:2600, rec:'FUN-028', say:[
        ['A horse dives off a tower, with a girl on it. Four times a day, on the pier.', 'Up the ramp it goes, and off. Into a tank! The horse likes it, they tell you.', 'Forty-five feet up, and down they come. I looked through my fingers.'],
        ['They say the diving horse is still the best thing on the pier.', 'There’s a girl rides it down, I’m told.', 'Somebody said don’t sit in front. You’ll be soaked.'],
        ['I heard the horse has an agent.', 'They say it’s two men in a suit.', 'A man told me the girl jumps and the horse only watches.'] ],
        re:['One ticket and you stay all day. That’s how we do it.', 'It’s the only thing in this town going up.', 'Nobody asks the horse.'] },
      { id:'jitney', at:9.3, src:'word', x:600, rec:'CEN-010', say:[
        ['The jitney’s a dime. It’s been a dime since nineteen-twenty. God bless it.', 'Everything’s gone up or gone down or gone. The jitney’s still a dime.', 'He took me for a nickel. He said, what’s the use of an empty seat?'],
        ['They say the jitney drivers are barely eating.', 'It’s still ten cents on Pacific, I’m told.', 'Somebody said they wait an hour for a fare.'],
        ['I heard one takes eggs.', 'They say you can ride free if you push.', 'A man told me his driver used to own a bank.'] ],
        re:['A dime’s a dime now. I’ll walk.', 'I walked. My shoes are cardboard, but they’re mine.', 'Four in the back, and nobody said a word.'] },
      { id:'crowd', at:14.6, src:'word', x:1400, rec:'ECO-019 STR-077', say:[
        ['They come for the day now. They bring the sandwich and they take home the paper.', 'There’s a crowd, but it doesn’t buy. It looks.', 'They’ve got those little tents to rent now. Cabanas. Empty, most of them.'],
        ['They say the hotels are half empty and the beach is full.', 'It’s all day trippers, I’m told.', 'Somebody said a room’s a dollar, if you bargain.'],
        ['I heard one hotel gives you breakfast to stay.', 'They say a man lives in a cabana and gets his mail there.', 'A man told me he rents his shadow.'] ],
        re:['The ocean’s free. They haven’t thought of a way yet.', 'I brought my own egg. No shame in it.', 'You can’t be poor with your feet in the water. It doesn’t count.'] },
      { id:'wynn', at:18.8, src:'radio', rec:'TOP-169', say:[
        ['Ed Wynn’s on Tuesdays. The whole street’s quiet, and then they all laugh at once.', 'You don’t need a set. Stand under any window on Tuesday night. It’s Ed Wynn.', 'That silly high voice. I laughed till I forgot what I owed.'],
        ['They say nobody goes out on Tuesday nights now.', 'It’s that comic with the hats, I’m told. On {src}.', 'Somebody said the picture houses are complaining.'],
        ['I heard he does it in costume. On the radio!', 'They say he’s twelve different people.', 'A man told me he’s really very sad. Aren’t they all.'] ],
        re:['It’s free, and it’s funny. That’s two things.', 'We carry the chairs out and the whole block listens.', 'What day’s today? Is it Tuesday?'] } ],
    // home: the top of August 1987 to the day after the crash
    '87':[
      { id:'buses', at:9.2, src:'word', x:1400, rec:'FUN-056', say:[
        ['Thirteen hundred buses a day. A day! I counted about nine hundred on my corner.', 'Thirty-three million people a year come here. The buses never stop.', 'There’s maybe thirty-five thousand of us live here. And thirteen hundred buses.'],
        ['They say there’s more buses than parking spaces.', 'It’s the most visited place in the country, I heard.', 'Somebody said they’re moving the buses off Pacific.'],
        ['I heard one bus has been circling since Friday.', 'They say the buses sleep in Brigantine.', 'A guy told me two of them got married.'] ],
        re:['You can taste it. That’s diesel.', 'They come in, they lose, they go home. Like the tide.', 'Somebody ought to put slots on the buses. Forget I said that.'] },
      { id:'shows', at:15.6, src:'word', x:3000, rec:'FUN-064 FUN-063', say:[
        ['There’s a matinee inside. That’s to give the bus people something to do.', 'They’ve got a show at three. You get a coupon for it, with the roll of quarters.', 'There’s a singer in the lounge from noon on. He’s good. Nobody looks up.'],
        ['They say the afternoon show’s free if you came on the bus.', 'There’s a comic in there, I heard. An old-timer.', 'Somebody said Sinatra’s kid is in town.'],
        ['I heard the comic’s been doing the same show since 1961.', 'They say the singer’s a dealer on his break.', 'A guy told me they lock the doors till you laugh.'] ],
        re:['I had the buffet. That was the show.', 'My mother-in-law got called up on stage. We’re never going to hear the end of it.', 'He sang “My Way.” They all sing “My Way.”'] },
      { id:'organ', at:11.8, src:'word', x:-4350, rec:'TRN-052', say:[
        ['There’s a pipe organ in the Hall as big as a house. Nobody’s played it in years.', 'It’s supposed to be the biggest in the world. It just sits there.', 'They run boxing and trade shows in front of it. Not a note.'],
        ['They say there’s some huge organ in the Hall.', 'It’s broken, I heard. Water got in.', 'Somebody said it’d cost millions to fix.'],
        ['I heard it plays by itself at night.', 'They say pigeons run it.', 'A guy told me they sold the pipes for plumbing.'] ],
        re:['Biggest in the world, and it’s behind a hot dog stand.', 'My grandmother heard it. She said you felt it in your teeth.', 'This town’s got a lot of things like that. Big, and off.'] },
      { id:'bus', at:10.3, src:'word', x:3000, rec:'FUN-047', say:[
        ['Eighteen bucks for the bus, and they hand you fifteen back in coins.', 'You get fifteen in coins and a five-dollar coupon. The bus is eighteen. Do the math.', 'The trip costs nothing, if you don’t play. Nobody doesn’t play.'],
        ['They say you make money just riding the bus down.', 'One of the casinos gives it all back, I heard.', 'Somebody said there’s a coupon for next time.'],
        ['I heard if you stay on the bus they pay you double.', 'They say they’re stopping the coins Monday.', 'A guy told me his mother’s up nine dollars. Since 1984.'] ],
        re:['Free. It’s the most expensive free there is.', 'She comes down twice a week. For the air, she says.', 'They get it back by lunchtime.'] },
      { id:'cups', at:14.4, src:'word', x:3000, rec:'FUN-051', say:[
        ['Look at their hands. Black from the coins. They’ve been in there since nine.', 'They stand there with a plastic cup of coins, hour after hour, pulling that handle.', 'A woman in there eats lunch out of her purse so she won’t lose her machine.'],
        ['They say you can tell a slot player by the fingers.', 'Nobody leaves a machine that’s due, I heard.', 'Somebody said there’s no clocks in there. I looked. There aren’t.'],
        ['I heard one paid off a million at breakfast.', 'They say they pump something in the air.', 'A guy told me it pays better if you kick it.'] ],
        re:['Twos and tens, twos and tens. And then nothing.', 'It’s a job. Only you pay them.', 'My aunt has a favorite. She calls it Harold.'] },
      { id:'sharks', at:12.8, src:'word', x:600, rec:'FUN-048', say:[
        ['Baby sharks in glass jars. Next door to a purse that costs a month’s rent.', 'I bought a mug I can’t show my mother. Four stores had it.', 'Plastic beads, dirty mugs, a shark in a jar. The Boardwalk’s still the Boardwalk.'],
        ['They say the casinos have their own fancy stores.', 'There’s a guy selling sharks in jars, I heard.', 'Somebody said everything’s two for five by dinnertime.'],
        ['I heard one of the sharks woke up.', 'They say the fudge is from last summer.', 'A guy told me the beads come from a wreck. They come from a truck.'] ],
        re:['Who buys a shark? Then I bought a shark.', 'My kid wants the big one. It doesn’t fit in the car.', 'Gold faucets inside, and out here three T-shirts for ten.'] },
      { id:'top', on:'08-25 08-29', at:16.6, src:'tv', rec:'TOP-172', say:[
        ['The market’s at twenty-seven twenty-two. That’s the most it’s ever been.', 'It’s tripled in five years. It’s on {src}. Tripled!', 'Another record today. I’ve stopped being surprised. That’s probably bad.'],
        ['They say the market hit another record.', 'Everybody’s making money in stocks, I heard.', 'Somebody said three thousand by Christmas.'],
        ['I heard it can’t go down any more. They fixed it.', 'They say a kid in his dorm room made a million.', 'A guy told me his parrot picks them.'] ],
        re:['My dentist gives me stock tips. While he’s drilling.', 'What goes up… no. Never mind. Let them have it.', 'I’m in it for the long run. Till Friday.'] },
      { id:'dirty', on:'08-22 09-06', at:14.3, src:'word', x:-900, rec:'TOP-152', say:[
        ['You see “Dirty Dancing” yet? It just opened. My wife wants to go again.', '“Dirty Dancing.” I went for my girlfriend. I cried. Don’t tell anybody.', 'It’s about a girl at a summer place and the dance teacher. Bring a fan.'],
        ['They say that dancing movie’s really good.', 'All the girls have seen it twice, I heard.', 'Somebody said it didn’t cost anything to make.'],
        ['I heard he’s a real dance teacher from Wildwood.', 'They say it was shot at my cousin’s hotel.', 'A girl told me you leave the theater a better dancer.'] ],
        re:['I tried to lift my wife like that. We’re both seeing somebody.', 'My daughter’s practicing with the lamp.', 'Swayze. That’s all she says now. Swayze.'] },
      { id:'bamba', on:'08-29 09-18', at:17, src:'radio', rec:'TOP-151', say:[
        ['“La Bamba” is number one. Nobody knows the words, and everybody’s singing it.', 'Number one in the country, and it’s in Spanish. How about that?', 'It’s from the movie about the kid who died in the plane. It’s on {src} again.'],
        ['They say “La Bamba” is still on top.', 'It’s an old song, I heard. From the fifties.', 'Somebody said it’s a wedding song.'],
        ['I heard it’s about a sandwich.', 'They say it’s the same three chords for an hour.', 'A guy told me it means “the bomb”.'] ],
        re:['I know one word of it, and I sing it very loud.', 'My abuela is so proud you’d think she wrote it.', 'Somebody put it on at the pool. There was a line. A dancing line.'] },
      { id:'bad', on:'08-31 09-06', at:12.2, src:'word', x:-900, rec:'TOP-159', say:[
        ['Michael’s new record’s out. “Bad.” There was a line at the store at nine.', 'Five years since the last one. My kids bought it before breakfast.', '“Bad.” It’s all buckles on the cover. My son wants the buckles.'],
        ['They say the new Michael Jackson’s finally out.', 'It took him two years to make, I heard.', 'Somebody said it isn’t as good as the last one. How could it be?'],
        ['I heard he sleeps in the studio. In a tank.', 'They say the chimp’s singing on it.', 'A kid told me if you play it at the wrong speed it’s his sister.'] ],
        re:['He’s bad. My son’s bad. The whole block’s bad.', 'I’ve heard it through the wall. I know it by heart.', 'That jacket has more buckles than my car.'] },
      { id:'crown', on:'09-13 09-18', at:11.1, src:'word', x:-1000, rec:'TOP-153', say:[
        ['It’s pageant week. There’s fifty-one girls and a hundred and two suitcases.', 'They crown her Saturday night, at the Hall. You can’t get near the place.', 'I saw Idaho buying a hot dog. The sash and everything.'],
        ['They say Miss America’s this Saturday.', 'They’re all staying at the same hotel, I heard.', 'Somebody said the rehearsals are open.'],
        ['I heard one of them juggles fire.', 'They say they already know who it is.', 'A guy told me his cousin’s Rhode Island. The whole state.'] ],
        re:['Fifty-one girls, and they all said good morning to me. I’m not used to it.', 'They tape the swimsuits on. Everybody knows that.', 'My grandmother watched it here when it was on the beach.'] },
      { id:'queen', on:'09-19 09-22', at:22.9, src:'tv', rec:'TOP-153', say:[
        ['It’s Michigan! Miss Michigan’s the new Miss America. It was on {src}.', 'Miss Michigan won. She’s going to be a nurse! She cried, everybody cried.', 'They crowned her at the Hall Saturday night. Michigan. I had Texas.'],
        ['They say Michigan won it.', 'She wants to work in a hospital, I heard.', 'Somebody said she danced in her bare feet.'],
        ['I heard they read the wrong name first.', 'They say she has to live here now.', 'A guy told me it was a tie with Puerto Rico.'] ],
        re:['A nurse. Good. Somebody useful.', 'I lost five bucks on Texas.', 'And tomorrow it’s trade shows again.'] },
      { id:'strike', on:'09-22 10-03', at:10.4, src:'tv', rec:'TOP-155', say:[
        ['The football players walked out. After two games! It’s all over {src}.', 'No football on Sunday. The players are on strike. What am I supposed to do?', 'They’re canceling the whole weekend’s games. My wife made plans. I’m scared.'],
        ['They say there’s no football this week.', 'The players want something, I heard. Free agency.', 'Somebody said they’ll use anybody who can run.'],
        ['I heard the cheerleaders are playing.', 'They say it’s off till next year.', 'A guy told me he got a call. He’s forty-six.'] ],
        re:['I clean hotel rooms. Where’s my strike?', 'It’s a short career. I’d get what I could, too.', 'I talked to my family Sunday. Nice people.'] },
      { id:'subs', on:'10-04 10-14', at:10.4, src:'paper', rec:'TOP-155', say:[
        ['They’re playing with replacements. My bartender knows one. He parks cars.', 'It’s real teams with fake players. And it counts! It says so in {src}.', 'A guy who was selling insurance on Friday caught two touchdowns.'],
        ['They say the replacement games count.', 'They got truck drivers playing, I heard.', 'Somebody said some of the stars are crossing.'],
        ['I heard one of them’s a priest.', 'They say you can try out in the parking lot.', 'A guy told me he’s starting Sunday. He had a hot dog in each hand.'] ],
        re:['You know what? It wasn’t bad. They tried.', 'I bet on it. I didn’t know one name, and I bet on it.', 'They crossed a line. My father would’ve thrown the TV out.'] },
      { id:'biggs', on:'10-13 10-16', at:12.6, src:'word', x:-1000, rec:'TOP-154', say:[
        ['Tyson’s at the Hall Friday night. Tyrell Biggs, from Philly. He won the gold.', 'Biggs beat everybody at the Olympics. That was the Olympics. This is Tyson.', 'You can’t get a room Friday. It’s the fight. You can’t get a sandwich.'],
        ['They say there’s a big fight at the Hall.', 'Tyson’s in town, I heard. Running on the beach at five.', 'Somebody said the Philly guy talked too much.'],
        ['I heard he bites the furniture.', 'They say the other guy already left.', 'A guy told me tickets are a thousand. He’ll take eight hundred.'] ],
        re:['I’m from Philly. I’ve got Biggs. I’ve got a feeling. It isn’t good.', 'He’s twenty-one years old. I had acne.', 'Get there early. Don’t blink.'] },
      { id:'seventh', on:'10-16 10-18', at:23.2, src:'word', x:-1000, rec:'TOP-154', say:[
        ['Tyson stopped him in the seventh. It wasn’t pretty.', 'Seven rounds. Biggs has got heart, I’ll say that. He needs a dentist, too.', 'It went to the seventh. He could’ve done it in three. He said so.'],
        ['They say Tyson won again.', 'It took him seven rounds, I heard.', 'Somebody said the Philly guy hung in there.'],
        ['I heard it went to the judges.', 'They say the ring broke.', 'A guy told me he was in the front row. He was in the bar.'] ],
        re:['Seven rounds. For once I got to finish my beer.', 'He got up, and he got up. That counts.', 'I had the over. First time all year I’m ahead.'] },
      { id:'dome', on:'10-17 10-19', at:20.7, src:'tv', rec:'TOP-156', say:[
        ['They’re playing the World Series indoors. Under a roof! In Minnesota.', 'It’s the first Series game ever played inside. It’s on {src}. Listen to that noise.', 'Everybody’s waving a hanky. In a dome. In October. That’s baseball now.'],
        ['They say it’s so loud in there you can’t think.', 'It’s Minnesota and St. Louis, I heard.', 'Somebody said the ball disappears in the ceiling.'],
        ['I heard they turn the air conditioning up when the other team’s batting.', 'They say it rained in there anyway.', 'A guy told me the roof’s held up by yelling.'] ],
        re:['My father’s spinning. He sat through snow at the ballpark.', 'No sky? How do you play it with no sky?', 'I’ll take St. Louis. I’ll take anything with a hat.'] },
      { id:'slip', on:'10-14 10-15', at:16.6, src:'tv', rec:'TOP-158', say:[
        ['The market dropped ninety-five points on Wednesday. That’s a record. A bad one.', 'Ninety-five points! {src} had a guy on with a chart. It pointed down.', 'It’s a correction, they said on {src}. That’s when you’re wrong and it costs you.'],
        ['They say stocks had a bad day.', 'It’s the most it ever fell in one day, I heard.', 'Somebody said it’s healthy. It didn’t look healthy.'],
        ['I heard a computer did it.', 'They say it’ll bounce. Everything’s got to bounce.', 'A guy told me it’s a great time to buy. He was selling.'] ],
        re:['It’s paper. It’s only paper. It’s my paper, but it’s paper.', 'You didn’t lose it till you sell. That’s what I tell myself at three a.m.', 'I put mine in the slots. I’m about even with you.'] },
      { id:'hundred', on:'10-16 10-18', at:16.6, src:'tv', rec:'TOP-158', crash:1, say:[
        ['Down a hundred and eight. It never lost a hundred in a day before.', 'That’s three bad days in a row. It’s on {src} and nobody’s smiling.', 'The whole week, straight down. Everybody’s waiting for Monday.'],
        ['They say the market had its worst week in years.', 'Everybody wants out on Monday, I heard.', 'Somebody said don’t look at it over the weekend.'],
        ['I heard they won’t open Monday.', 'They say it’s only New York that’s down.', 'A guy told me it’s because of the fight.'] ],
        re:['My broker isn’t picking up. It’s Saturday. But still.', 'I’m going to have a nice weekend. I’m going to have it if it kills me.', 'My grandfather gets very quiet when he hears this stuff.'] },
      { id:'black', on:'10-19', at:16.2, src:'tv', rec:'TOP-158', crash:1, say:[
        ['Five hundred points. Five hundred and eight! It’s on every TV in the place.', 'It’s down more than twenty per cent. Today. In one day!', 'Nobody’s at the tables. They’re all looking up at {src}. I never saw that.'],
        ['They say the market’s crashing.', 'It’s worse than ’twenty-nine, I heard. In one day.', 'Somebody said they can’t get through to sell.'],
        ['I heard they shut the banks.', 'They say it’s at zero and they’re not telling us.', 'A guy told me it’s a TV movie.'] ],
        re:['My whole pension’s in that. My whole pension.', 'I had it all in there. I was going to retire in March.', 'I got forty bucks and a bus ticket. I feel great.', 'My grandmother used to talk about this. We’d roll our eyes.'] },
      { id:'after', on:'10-20', at:7.4, src:'paper', rec:'TOP-158', crash:1, say:[
        ['Five hundred and eight points, {src} says. In letters this big.', 'That’s near twice as bad as the worst day in ’twenty-nine. It says so right here.', 'Half a trillion dollars. Gone in one day. Where does it go?'],
        ['They say it’s the worst day there ever was.', 'They’re waiting to see what happens at nine-thirty, I heard.', 'Somebody said it’s the same all over the world.'],
        ['I heard it’s all back already.', 'They say everybody gets a do-over.', 'A guy told me he bought. With what, I said.'] ],
        re:['And the slots are full again. You believe that?', 'I used to feel dumb for not having any stocks.', 'I’m not opening the envelope. If I don’t open it, it didn’t happen.'] },
      { id:'needles', at:8, src:'paper', rec:'TOP-157', say:[
        ['There was garbage on the beaches this month. Needles in it. It’s in {src}.', 'They closed beaches up the shore. Syringes! In the seaweed.', 'Keep your shoes on by the water. I’m not kidding. They found needles.'],
        ['They say there’s stuff washing up on the beaches.', 'It’s from hospitals, I heard. Off a barge or something.', 'Somebody said it’s fine down at this end.'],
        ['I heard a whole operating table washed up in Margate.', 'They say it’s from the Russians.', 'A guy told me he found a watch. He’s wearing it.'] ],
        re:['I’ve been swimming here my whole life. I’m staying in the pool.', 'Who throws that in an ocean?', 'The town lives off that water. You’d think somebody’d look after it.'] },
      { id:'lots', at:11.7, src:'word', x:-2000, rec:'ECO-053', say:[
        ['A casino paid half a million for a lot the size of my driveway. For a garage!', 'She had a little house in the way of a garage. She got half a million for it.', 'If they need it, it’s worth a fortune. If they don’t, it’s a lot with a dog in it.'],
        ['They say land by the casinos is worth crazy money.', 'Somebody on Pacific got rich off one lot, I heard.', 'You just have to be in their way.'],
        ['I heard one old guy’s holding out for ten million and a parrot.', 'They say they built around a guy. He waves.', 'A guy told me he owns the middle of the casino. He gets a sandwich.'] ],
        re:['Two blocks back you can’t give it away. Two blocks!', 'My grandfather had a lot there. He sold it for a truck.', 'Half a million. And I’d still stay. Where would I go?'] },
      { id:'notrain', at:9.9, src:'word', x:-2000, rec:'TRN-038', say:[
        ['There’s no train. There hasn’t been a train since ’eighty-two.', 'You want to come here, you drive or you get on the bus. They let the tracks rot.', 'My father says there used to be trains all day long. Now it’s none.'],
        ['They say they’re going to bring the train back.', 'They’re fixing the tracks, I heard. Any year now.', 'Somebody said it was so slow you could walk beside it.'],
        ['I heard there’s a train and they’re just not telling us.', 'They say the last one never got here.', 'A guy told me he’s still got his ticket. He’s waiting.'] ],
        re:['Thirty million people a year, and not one train.', 'I’d take a train. I’d sleep on a train.', 'The bus smells like a ham. I like it.'] },
      { id:'hourly', at:13.2, src:'paper', rec:'CEN-057 CEN-026', say:[
        ['It’s been three thirty-five an hour since 1981. Six years!', 'All those people work in the casinos, and half of them can’t live here.', 'They’re fighting about the minimum wage again, {src} says.'],
        ['They say the minimum’s going up.', 'It hasn’t moved in six years, I heard.', 'Somebody said don’t hold your breath.'],
        ['I heard they’re going to pay everybody in chips.', 'They say the robots are cheaper.', 'A guy told me he makes more finding quarters.'] ],
        re:['Three thirty-five. The hot dog’s two and a half.', 'I work two jobs, and I’m tired in both of them.', 'It’s the tips. It’s always the tips.'] },
      { id:'slow', on:'09-26 10-09', at:17, src:'radio', rec:'TOP-151', say:[
        ['Whitney’s number one again. “Didn’t We Almost Have It All.” Get a tissue.', 'That’s Whitney on {src}. Number one. She hits that note and the glasses shake.', 'Number one this week’s a sad one. Whitney Houston. My sister called in sick.'],
        ['They say Whitney’s on top now.', 'It’s a slow one, I heard. About breaking up.', 'Somebody said that’s five in a row for her.'],
        ['I heard she sang it in one breath.', 'They say it’s about the Eagles’ season.', 'A girl told me it’s about her cousin.'] ],
        re:['I almost had it all. In June. At the craps table.', 'Every car at the light’s got it on. We’re all crying.', 'She’s from Newark, you know. Jersey!'] },
      { id:'hair', on:'10-10 10-16', at:17, src:'radio', rec:'TOP-151', say:[
        ['It’s Whitesnake at number one. With the girl on the cars.', '“Here I Go Again” is number one. My husband can’t sing it. He sings it.', 'You hear {src}? Number one. It’s ninety per cent hair.'],
        ['They say a rock band’s number one.', 'It’s the one with the car in the video, I heard.', 'Somebody said it’s an old song. They did it over.'],
        ['I heard she dented the car.', 'They say the hair’s insured.', 'A kid told me it’s about the bus down here.'] ],
        re:['Here I go again. That’s me and the nickel slots.', 'I want one good look at that car.', 'They have better hair than I do. All of them.'] },
      { id:'lisa', on:'10-17 10-20', at:17, src:'radio', rec:'TOP-151', say:[
        ['Lisa Lisa’s number one. “Lost in Emotion.” You can’t stand still to it.', 'There’s a new number one on {src}. Lisa Lisa and Cult Jam. From Brooklyn.', 'Number one. A girl from New York City, with a bounce in it. I like it.'],
        ['They say there’s a new number one.', 'It’s a happy one this time, I heard.', 'Somebody said it sounds like the sixties.'],
        ['I heard there’s two Lisas.', 'They say the Cult Jam’s a kind of sandwich.', 'A kid told me she used to work the taffy counter.'] ],
        re:['Finally. Something you can sweep to.', 'My girls have a routine. It takes up the whole porch.', 'Lost in emotion. I’m lost in the parking garage.'] } ],
    'nw':[
      { id:'smoke', at:11.0, src:'phone', rec:'TOP-070', say:[
        ['There’s a new bill on casino smoking. Keeps a quarter of the floor.', 'Casinos still get to allow smoking on twenty-five per cent of the floor. Since 2006.', 'New bill in the Assembly. Not a ban. A compromise, they’re calling it.'],
        ['They say they’re banning smoking in the casinos. Or not. Again.', 'Something about a smoking bill, I saw.', 'Somebody said the smoking fight is back.'],
        ['I heard smoking’s banned on the whole island from Monday.', 'They say the dealers are walking out over it.', 'Someone posted that vaping counts double. That can’t be right.'] ],
        re:['Every other workplace in the state. But not the dealers.', 'They say it’ll cost jobs. They always say that.', 'Twenty years of “next session”.'] },
      { id:'planks', at:8.6, src:'word', x:600, rec:'STR-050', say:[
        ['They’re replacing the boards, section by section. Six million for one stretch.', 'That piece was over a hundred years old. They’re finally doing it.', 'There’s new ramps going in that can hold a truck.'],
        ['They say they’re rebuilding the whole Boardwalk.', 'Some of these boards are a hundred years old, I read.', 'Somebody said there’s millions more coming for it.'],
        ['I heard they’re paving it.', 'They say it’s all going to be plastic.', 'Someone posted they’re selling the old boards. Fifty bucks each.'] ],
        re:['I tripped on the old one for years. I’ll miss it.', 'Six million, and it still squeaks. Good.', 'My grandfather laid boards here. These exact ones, probably.'] },
      { id:'storm', at:10.0, wet:1, src:'phone', rec:'TOP-032', say:[
        ['The city says move your car to high ground by five.', 'Flood warning. Free parking in the garage, the city says.', 'Stay off the sand. The waves are coming right up under the boards.'],
        ['They say it’s going to flood on the bay side.', 'There’s some kind of flood alert, I saw.', 'Somebody said to move the cars.'],
        ['I heard they’re closing the bridges.', 'They say the whole island’s being evacuated.', 'Someone posted the Boardwalk’s underwater. We’re standing on it.'] ],
        re:['Every storm, the same streets.', 'Offshore, they said. It’s always offshore until it isn’t.', 'My car’s already on the high ground. I learned.'] },
      { id:'wind', at:16.2, src:'phone', rec:'TOP-072', say:[
        ['No windmills out there. That project lost its approval.', 'They were going to put up a hundred and ninety-five turbines. Now, nothing.', 'The company asked to get out of its own contract. So that’s that.'],
        ['They say the wind farm’s dead.', 'There was supposed to be turbines out there, I read.', 'Somebody said you’d have seen them from the wheel.'],
        ['I heard they’re building it in secret.', 'They say the whales voted.', 'Someone posted a picture of a turbine. It was a ceiling fan.'] ],
        re:['I’d have liked something to look at out there.', 'A million homes, they said. I’d have settled for mine.', 'Depends which sign’s on your lawn.'] },
      { id:'online', at:9.0, src:'phone', rec:'TOP-024 TOP-025', say:[
        ['Two point nine billion on the floors. Two point nine one on phones. The phones won.', 'Internet gaming is up twenty-two per cent. The floors, under three.'],
        ['They say more people gamble on their phones than in the buildings now.', 'The apps are beating the casinos, I read.', 'Somebody said online is bigger than the floors now.'],
        ['I heard they’re closing the floors and keeping the apps.', 'They say nobody comes here any more. Look around, though.', 'Someone posted that the casinos are all for sale.'] ],
        re:['Then what’s all this for? The buildings, I mean.', 'You can lose your shirt on the bus now. Progress.', 'Sports bets alone made over a billion. From couches.'] },
      { id:'keys', at:17.2, src:'phone', rec:'TOP-026', say:[
        ['They took it over in 2016, and now they’re staying till 2031.', 'Ten years of the state holding the checkbook. And now six more.'],
        ['They say the state’s still in charge here.', 'The takeover got extended, I saw.', 'Somebody said the city can’t buy a stapler without asking.'],
        ['I heard the state’s selling the beach.', 'They say the whole city’s going to be a county park.', 'Someone posted the casinos are seceding.'] ],
        re:['It’s like having your mother on your bank account.', 'Are we better off? Depends who you ask. Don’t ask my landlord.', 'Everybody’s in charge here, and nobody’s in charge here.'] },
      { id:'engine', at:13.6, src:'word', x:-900, rec:'TRN-067', say:[
        ['They built a fire engine just for the Boardwalk. A light one.', 'A regular fire truck’s too heavy for the boards. So they got a little one.'],
        ['They say there’s a tiny fire truck now.', 'The boards can’t hold a real engine, I read.', 'Somebody said it’s just for up here.'],
        ['I heard a fire truck fell through the boards.', 'They say it runs on a battery and lasts ten minutes.', 'Someone posted you can rent it for parties.'] ],
        re:['It’s adorable. I hope it works.', 'A hundred years of wooden boards, and they just thought of it.', 'Let’s not find out.'] },
      { id:'snow', on:'02-22 02-26', at:7.2, src:'phone', say:[
        ['Sixteen inches at the airport. Sixteen!', 'They closed the schools, the buses and half the casinos’ parking. Not the casinos.', 'It’s the biggest one in ten years, {src} says.'],
        ['They say it’s going to snow all day.', 'There’s a foot out there already, I saw.', 'Somebody said the bridges are shut.'],
        ['I heard they’re plowing the ocean.', 'They say it’s snowing in Florida, too.', 'Someone posted a penguin. On our beach.'] ],
        re:['Snow on a beach. It looks like a mistake.', 'I shoveled out my car, and somebody parked in it.', 'It’s pretty. For about an hour.'] },
      { id:'heron', at:10.6, src:'word', x:-1900, say:[
        ['Somebody’s buying the Heron again. That’s the fourth somebody.', 'There’s a man in a hard hat outside the Heron. He’s been there an hour. He’s just looking.', 'They took the plywood off one window at the Heron and put it on another.'],
        ['They say the Heron’s going to be a water park.', 'Somebody bought it, I read. Somebody always buys it.', 'Somebody said apartments.'],
        ['I heard they’re opening it tomorrow.', 'They say it’s haunted by a slot machine.', 'Someone posted it’s going to be a museum of parking.'] ],
        re:['They’ve been reopening it since they closed it.', 'I got married in there. It was a buffet at the time.', 'I’ll believe it when the lights are on.'] },
      { id:'dumpster', at:15.4, src:'word', x:-1700, say:[
        ['There’s a light in the dumpster behind the Heron. I saw it. I’m not looking twice.', 'It hums. The dumpster behind the Heron. It hums, and it’s warm.', 'That fellow who talks about doors? He’s back there holding the lid open. For nobody.'],
        ['They say there’s something in a dumpster behind the Heron.', 'Some kind of light back there at night, I saw.', 'Somebody said it’s kids.'],
        ['I heard it’s a hot tub.', 'They say the casino left it running.', 'Someone posted that it’s aliens. In a dumpster. Here.'] ],
        re:['He held a door for me once, that man. Years ago. White gloves.', 'I’ve seen worse things in better dumpsters.', 'He says good morning to me every day. I should say it back.'] } ] };
  // who it came from, as the teller would name them
  const TOWN_SRC={ boys:{'29':'the extra', bm:'the extra'}, paper:{'27':'the paper', '29':'the paper', bm:'the paper', '32':'the paper', '87':'the paper', nw:'the paper'},
    radio:{'27':'the wireless', '29':'the wireless', bm:'the wireless', '32':'the radio', '87':'the radio', nw:'the radio'}, tv:{'87':'the TV', nw:'the TV'}, phone:{nw:'my phone'},
    eye:{'27':'my own eyes', '29':'my own eyes', bm:'my own eyes', '32':'my own eyes', '87':'my own eyes', nw:'my own eyes'} };
  const TOWN_L={
    // the surf has got up: out of the water
    rough:{ old:['That is enough. Out you come.', 'The rope went right out of my hands.', 'It knocked me clean over. I am finished with it for today.', 'The guard is blowing everybody in. Come along.', 'I swallowed half the ocean. No more.', 'They say there is a storm out at sea.', 'It has gone over my head twice. That is plenty.', 'My cap is halfway to Brigantine.'],
      md:['Nope. Nope. I’m out.', 'The guards are pulling everybody in.', 'That last one took my sunglasses.', 'I have sand in places I didn’t know I had.', 'Red flag. Everybody out.', 'It just picked me up and threw me.', 'Kids. Out. Right now.', 'I got tumbled like laundry.'] },
    // the listener had it straighter, and says so (their own straight telling follows)
    fix:['No, no. I had it from {src}.', 'That’s not how {src} had it.', 'You have it crooked. Listen.', 'Who told you that? Listen.'],
    // one who has heard nothing asks one who has
    ask:{ '27':['What is all the talk down the boards?', 'Any news? Everybody looks as if there were news.', 'Did something happen? People are running to tell each other.'],
      '29':['What are the boys shouting about now?', 'What is the news? I am afraid to buy a paper.', 'Has something happened? Everyone has stopped walking.'],
      bm:['What’s all the talk down the boards?', 'Any news? You look as if you’d heard something.', 'Is it good news? It’s always good news lately.'],
      '32':['What’s the talk today?', 'Any news? The good kind, I mean.', 'What are they all standing about for? Is there work?'],
      '87':['What’s going on? Everybody’s talking.', 'Did I miss something? What happened?', 'What’s the big news?'],
      nw:['What’s everybody looking at their phones for?', 'Did something happen? My battery’s dead.', 'What’s the news? I’ve been off my phone all day.'] },
    // autumn 1929: those who are in the market themselves, as it reaches them
    hit29:['I bought on margin in the spring. Dear God.', 'Every cent we had was in it.', 'My broker has not answered the telephone all day.', 'I must get to a telephone.', 'Don’t tell them at home. Not yet.', 'It was a sure thing. Everybody said it was a sure thing.', 'I put Mother’s money in. All of it.'],
    // October 1987: the same, at home
    hit87:['I got everything in it. Everything.', 'My broker’s line’s been busy since ten.', 'I need a phone. Where’s a phone?', 'Don’t tell your mother. Not yet.', 'That was the kids’ college.', 'I should’ve sold in August. I said it. I said it out loud.', 'I borrowed to buy that. I borrowed.'],
    // ---- what the birds do becomes news too ----   {bird}: gull or crow; {acc}: sunglasses or a scarf; {big}: great white or great black
    rep:{ th:[
        ['*A {bird} with {acc} is stealing lunches. I saw it done.', 'A {bird} with {acc} is stealing lunches. In broad daylight.', 'Watch your food. There’s a {bird} about, with {acc}, and no shame at all.', 'That {bird} took a whole lunch. Bold as brass.'],
        ['They say there’s a {bird} robbing people along here.', 'Somebody said a {bird} is after the lunches today.', 'Mind your food. A thieving {bird}, they say.'],
        ['I heard a {bird} carried off a lady’s handbag.', 'They say a {big} bird took a child’s whole dinner. Plate and all.', 'Somebody told me a {bird} bit a policeman.'] ],
      pl:[
        ['There’s a {bird} with {acc} that stands still for pictures. Tame as a dog.', 'A {bird} down here takes food and says thank you, near enough.', 'That {bird} with {acc}? Posed like a film star.'],
        ['They say there’s a tame {bird} about.', 'Somebody has been feeding a {bird} that poses for pictures.', 'There’s a friendly {bird} on the boards today, I’m told.'],
        ['I heard there’s a {bird} that does tricks for money.', 'They say a {bird} down the boards can count to ten.', 'Somebody told me a {big} bird wears a hat and bows to ladies.'] ],
      hit:[
        ['*A {bird} with {acc} knocked a grown person flat. I was standing right there.', 'That {bird} with {acc} comes down like a piano.', 'A {bird} with {acc} sat somebody down so hard the ground jumped.', 'Mind the {bird} with {acc}. It doesn’t stop.'],
        ['They say a {bird} is knocking people off their feet.', 'Somebody got flattened by a {bird} today. Flat.', 'I heard a {bird} put somebody on the seat of their pants.'],
        ['They say it was an eagle. With a motor.', 'I heard it knocked down a policeman, his horse, and the man selling peanuts.', 'Somebody told me a {big} bird knocked over a trolley.'] ] },
    // ---- off the sand ----
    dusk:['Come along. It’s getting dark.', 'That’s the sun gone. Up we go.', 'Supper. Everybody up.', 'Shake out the blanket. We’re going.', 'One last look at the water. There.', 'My feet are freezing. Come on.'],
    duskKid:['Five more minutes!', 'But I’m not cold!', 'Can we come back tomorrow?'],
    rain:{ old:['Run for it!', 'It’s coming down! The hamper!', 'Up to the boards, quick!', 'My hat!', 'I said it looked like rain. I said so.', 'The blanket! Never mind the blanket!'],
      md:['Run for it!', 'Grab the cooler!', 'Go, go, go!', 'The towels! Leave the towels!', 'I told you it was going to rain.', 'Get the radio!'], nw:['Run for it!', 'Go, go, go!', 'I told you it was going to rain.'] },
    back:['It’s stopped. Back we go.', 'There, it has blown over.', 'The sand will be wet. I don’t care.', 'Sun’s out! Come on!'],
    umb:['I told you to bring the umbrella.', 'Get under here. There’s room.', 'Lovely weather for gulls.', 'It’s only a shower.'] };
  // ---- a bird they know again, or have heard about (g_mind.js picks by these marks) ----
  //   rb: this bird robbed them      fr: they fed it, or it stood for their picture     ct: they caught it once
  //   ht: they have only heard it is a thief     hp: they have only heard it is friendly     sn: seen on another day
  const TOWN_MEET=prep([
    'rb|You again! Keep away from my lunch.', 'rb|Oh no you don’t. Not twice.', 'rb,G|That’s the gull that robbed me!', 'rb,V|That’s the crow that robbed me!',
    'rb,e1|I have not forgotten, bird.', 'rb,e2|You took my lunch, you know. I forgave you. Mostly.', 'rb,e3|You cost me a lunch and my dignity. In that order.', 'rb,e4|You. Of course it’s you.',
    'rb,e5|Same bird. Same markings. I made a note.', 'rb,e6|Oh no. Not that one again.', 'rb,e7|Ha! The thief returns!', 'rb,e8|Come to try it twice? Try it.', 'rb,e9|Oh. It’s you. Well.', 'rb,k|That’s the bird that took my snack!',
    'fr|Back for more, are you?', 'fr|There’s my friend!', 'fr,G|My gull! I knew you’d come back.', 'fr,V|My crow! I knew you’d come back.',
    'fr,e1|You may have one. One.', 'fr,e2|I saved you a bite, sweetheart.', 'fr,e3|My star! Ready for another picture?', 'fr,e4|You came back. Nobody comes back.', 'fr,e5|The same bird. It remembers me. Interesting.',
    'fr,e6|Oh, it’s only you. Thank goodness.', 'fr,e7|It’s my pal! Look who it is!', 'fr,e8|You again. All right. You’re all right.', 'fr,e9|Hello again, old friend.', 'fr,k|It’s my bird! It’s my bird!',
    'ct|Remember me? I remember you.', 'ct,e8|Back for another round?',
    'ht|Is that the one that’s been robbing people?', 'ht|Hands on your lunch. That’s the one they told me about.', 'ht,G|They told me about a gull with sunglasses.', 'ht,V|They told me about a crow in a scarf.',
    'ht,e1|I have heard about you.', 'ht,e2|They say you steal. I’m sure you were only hungry.', 'ht,e5|You fit the description.', 'ht,e6|That’s the thief! I heard all about it!', 'ht,e7|The famous robber! In person!', 'ht,e8|So you’re the one. Not from me, you don’t.', 'ht,k|That’s the robber bird!',
    'hp|Are you the one that poses for pictures?', 'hp|I heard about you. The friendly one.', 'hp,G|The gull everybody’s feeding! Here it is.', 'hp,V|The crow everybody’s feeding! Here it is.',
    'hp,e3|The famous bird. I want a picture too.', 'hp,e5|So the stories are true.', 'hp,e7|It’s the one they all talk about!', 'hp,k|It’s the nice bird!',
    'sn|Weren’t you here the other day?', 'sn|I know that bird.', 'sn,G|The same gull. I’d know those sunglasses anywhere.', 'sn,V|The same crow. I’d know that scarf anywhere.', 'sn,e5|That is the same bird as before. I am nearly certain.', 'sn,k|I saw that bird before!' ]);
  // ---- the talk of the year: pictures, songs, the wireless, sport, crazes (not news: everybody has it already) ----
  // A line alone is a passing remark; a list is said in turn between two who are together. wet| only in rain, nt| only at night,
  // 07-22| from that day on, 08-01 08-16| between those days.
  // From the research records TOP-073 onward (and a few earlier ones), named after each. THE RULE FOR OTHER PEOPLE'S WORDS:
  // a line of a song, a picture or a catchphrase is quoted only from a work published in 1930 or earlier (out of copyright
  // in the United States), word for word as the record's checked quote has it, and marked here with its record. Sung lines
  // carry the ♪ sign. In 1932 only the older songs are sung. For 1987 and today the works are still in copyright: people name them and talk about them, and
  // nothing is quoted. Stars of the pictures, of sport and of flying are named; companies and their goods are not.
  const TOWN_TOPICS={
    '27':[
      ['Have you seen the Clara Bow picture?', 'Twice. She has It, all right.'],                                             // TOP-073
      ['What is “It”, anyway?', '“That quality possessed by some which draws all others with its magnetic force.”', 'You read that in a magazine.'],   // TOP-074 (quoted: 1927)
      'They say “Seventh Heaven” is still running in New York. I cried twice.',                                             // TOP-075
      ['08-12|Two dollars a seat for the flying picture in New York!', 'For two dollars I should want to fly the machine myself.'],   // TOP-077
      ['Gehrig has passed the Babe.', 'The Babe is only resting. Sixty this year, you watch.'],                              // TOP-080
      ['07-22|Dempsey knocked Sharkey out in the seventh.', 'While the man was complaining to the referee! That is Dempsey all over.', 'Now he gets Tunney again. September.'],   // TOP-132 TOP-081
      'No more Tin Lizzies. The plant is shut to build something new, and nobody has seen it.',                // TOP-086
      ['Can you do the Charleston?', 'Not in these shoes. Not on these boards.'],                                           // TOP-082
      '“Day by day, in every way, I am getting better and better.” So the Frenchman says.',                                // TOP-084 (quoted: 1923)
      '♪ Ain’t she sweet, see her coming down the street… ♪',                                                              // TOP-090 (quoted: 1927)
      '♪ Blue skies smiling at me, nothing but blue skies do I see… ♪',                                                    // TOP-092 (quoted: 1927)
      '♪ Yes, Sir, that’s my baby. No, Sir, don’t mean “maybe”… ♪',                                                        // TOP-094 (quoted: 1925)
      ['♪ Yes! We have no bananas, we have no bananas today… ♪', 'Not that one. Anything but that one.'],                   // TOP-093 (quoted: 1923)
      '♪ “Lucky Lindy,” up in the sky. Fair or windy, he’s flying high… ♪',                                                 // TOP-098 (quoted: 1927)
      'nt|♪ Show me the way to go home. I’m tired and I want to go to bed… ♪',                                              // TOP-095 (quoted: 1925)
      ['08-01 08-16|Sousa’s band is on the pier this afternoon.', 'Then that is where I shall be.'],                                    // TOP-129
      'He thinks he is a regular sheik, that one.',                                                                         // TOP-146
      ['A cross-word? On your holiday?', 'It is the only quiet I get.'],                                                    // TOP-083
      ['One programme, heard in a dozen cities at the same minute.', 'And nothing on it worth hearing in any of them.'],    // TOP-139
      '“Hello, sucker!” That is what she says to them at the door, in New York. And they pay!',                            // TOP-133 (quoted: mid-1920s)
      ['The shoe-box brigade is in.', 'A dollar return from Philadelphia, and their lunch under their arm.'] ],            // TOP-058
    bm:[
      ['Everybody I know is in the market.', 'I’m not.', 'You don’t count.'],                                          // ECO-044
      'My elevator boy gave me a tip on a copper stock. I took it. Isn’t that awful?',                                 // ECO-044
      ['Shall we buy the car this year or next year?', 'Next year. Next year we’ll be rich.'],                         // CEN-061
      ['Have you read the German book about the war?', '“All Quiet on the Western Front”. I was up till three.'],      // TOP-089
      'I’ve had that crooner on the wireless in my head for a week.',                                                  // TOP-134
      '♪ Tiptoe to the window, by the window, that is where I’ll be… ♪',                                               // TOP-103 (quoted: 1929)
      'wet|♪ I’m singin’ in the rain, just singin’ in the rain… ♪',                                                    // TOP-102 (quoted: 1929)
      '♪ Another season, another reason, for makin’ whoopee… ♪',                                                       // TOP-104 (quoted: 1928)
      ['♪ Am I blue? Am I blue? ♪', 'You? You’re up forty dollars.'],                                                  // TOP-108 (quoted: 1929)
      '“Heigh-ho, everybody!” My daughter says it now, coming down to breakfast.',                                     // TOP-134 (quoted: 1928)
      ['“You ain’t heard nothin’ yet!”', 'Two years they’ve been saying that. It was only the one picture.'],          // TOP-079 (quoted: 1927)
      ['Who’s that one-eyed sailor in the funny papers?', 'Popeye. He’s only been in it since the winter. My boy won’t eat till he’s read it.'], // TOP-138
      'They’ve named a dance after Lindbergh. I suppose they’ll name one after everybody.',                            // TOP-140
      ['Tilden won it again. That’s seven.', 'He’s thirty-six! I can’t get up the stairs.'],                           // TOP-089
      ['The hotel wanted to put a cot in the hall for us.', 'In the hall! Did you take it?', 'We took it.'],           // CEN-020
      ['I like it after Labor Day.', 'So does everybody. Don’t tell them.'],                                           // CEN-020
      '10-05 10-20|I’ve seen the colour picture twice. I dream in pink now.',                                          // TOP-136
      '10-14 10-23|The Athletics! I can’t stop saying it. The Athletics!' ],                                           // TOP-130
    '29':[
      ['The Athletics, champions of the world!', 'Ten runs in one inning. I shall tell my grandchildren.'],                 // TOP-130 TOP-131
      ['Eight to nothing down, and they scored ten in the seventh.', 'The fellow lost the ball in the sun. More than once.'],   // TOP-131
      'First title since nineteen-thirteen. At least something went up this month.',                                        // TOP-130
      ['Have you seen the “Gold Diggers” picture? All talking, all singing, all in colour.', 'I can’t think about pictures this week.'],   // TOP-136
      '♪ Tiptoe to the window, by the window, that is where I’ll be… ♪',                                                   // TOP-103 (quoted: 1929)
      'wet|♪ I’m singin’ in the rain, just singin’ in the rain… ♪',                                                        // TOP-102 (quoted: 1929)
      '♪ Oh, we ain’t got a barrel of money, maybe we’re ragged and funny… ♪',                                             // TOP-099 (quoted: 1927)
      '♪ Button up your overcoat, when the wind is free… ♪',                                                               // TOP-107 (quoted: 1928)
      ['♪ Am I blue? Am I blue? ♪', 'Aren’t we all, dear.'],                                                               // TOP-108 (quoted: 1929)
      'nt|♪ Me and my shadow, strolling down the avenue… ♪',                                                               // TOP-100 (quoted: 1927)
      '♪ Another season, another reason, for makin’ whoopee… ♪',                                                           // TOP-104 (quoted: 1928)
      ['“You ain’t heard nothin’ yet!”', 'I have heard quite enough for one week, thank you.'],                            // TOP-079 (quoted: 1927)
      '“Heigh-ho, everybody!” That is how the crooner says it on the wireless.',                                           // TOP-134 (quoted: 1928)
      ['Everybody is reading “All Quiet on the Western Front”.', 'I had enough of the war in the war.'],                    // TOP-089
      ['The Zeppelin went round the world in twenty-one days.', 'And my shares went down the drain in two.'],               // TOP-135
      'A man sat on a flagpole twenty-three days in Baltimore. I begin to see the appeal.',                                 // TOP-087
      '“Check and double check.” That is what they say on the comedy hour.',                                               // TOP-088 (quoted: 1929)
      ['That Popeye in the funny papers. One eye, and afraid of nobody.', 'It is the only page I can bear to read.'],       // TOP-138
      ['Seventy thousand at the football game on Saturday.', 'With a flask in every pocket.'],                              // TOP-145
      'Do you know the Lindy Hop? They brought it down from Harlem.',                                                       // TOP-140
      'Day by day, in every way… no. Not this week.' ],                                                                     // TOP-084
    '32':[
      ['Have you had work this summer?', 'Two days. On the pier. I painted a fence.'],                                 // ECO-013
      'A year ago I’d have taken a chair. Now I walk. It’s good for me, they tell me.',                                // CEN-007
      ['“Grand Hotel” is at the picture house.', 'Garbo, and all those rooms. And somebody pays for every one of them!'], // TOP-163
      ['My boy’s doing the Tarzan yell again.', 'They all are. Weissmuller has a lot to answer for.'],                 // TOP-164
      'That Weissmuller was an Olympic swimmer. He doesn’t need any words. He hasn’t got many.',                       // TOP-164
      ['Gehrig hit four in one game.', 'Against us! In our own park!'],                                                // TOP-166
      ['There’s no Sousa on the pier this year.', 'He died in March. It’s awfully quiet in the afternoons.'],          // TOP-171 TOP-129
      'I still listen for the band at four o’clock. Old habit.',                                                       // TOP-171
      ['Did you hear Ed Wynn on Tuesday?', 'I was under your window. I heard you hear him.'],                          // TOP-169
      ['There’s a room to let at our place.', 'There’s a room to let at everybody’s place.'],                          // ECO-013
      '07-06|I write her every other day now. It’s the three cents.',                                                  // TOP-168
      ['She flew the ocean alone.', 'I can’t get mine to the corner without me.'],                                     // TOP-161
      ['Shall we have a game tonight? The one with the streets?', 'You always buy the railroads.', 'They always pay.'], // ECO-054
      ['How’s the hotel?', 'Which floor? They’ve shut six of them.'],                                                  // ECO-019
      'We bring our own lunch and nobody looks down on you now. They’ve got theirs too.',                              // ECO-019
      '♪ Oh, we ain’t got a barrel of money, maybe we’re ragged and funny… ♪',                                         // TOP-099 (quoted: 1927)
      ['♪ Blue skies smiling at me, nothing but blue skies do I see… ♪', 'Well, he’s right about today.'],             // TOP-092 (quoted: 1927)
      ['Do you remember ’twenty-nine?', 'I remember the first half of it.'] ],                                         // CEN-061
    '87':[
      ['What are you in? Stocks?', 'Me? Shoes. Women’s shoes. Second floor.'],                                         // TOP-172
      ['Everybody at my office is in the market.', 'Everybody at mine is in the slots. Same thing. Ours has drinks.'], // TOP-172
      ['Did you see “Dirty Dancing”?', 'Did I! I went back Tuesday. By myself.'],                                      // TOP-152
      'My daughter wants to learn to dance now. With a watermelon. I didn’t ask.',                                     // TOP-152
      '09-01|My son walks backwards now. It’s the Michael Jackson. He’s hit two people.',                              // TOP-159
      '08-29 09-20|I’ve got “La Bamba” stuck in my head. I don’t even know what I’m saying.',                          // TOP-151
      ['09-22 10-14|No football. What do people do on Sunday?', 'They talk. It’s terrible.'],                          // TOP-155
      ['09-20 09-25|Michigan. I had Texas.', 'It’s a beauty contest. You can’t have Texas.'],                          // TOP-153
      ['Sinatra’s still singing on the Boardwalk.', 'He’s sung in this town every decade since the thirties.'],        // TOP-144
      'Summer reruns. I’ve seen every “Cheers” twice.',                                                                // TOP-117
      ['Bus people. In at ten with a roll of quarters.', 'And gone by sundown.'],                                      // CEN-031 CLO-035
      'My daughter says everything is “radical” or “gnarly”. I need a dictionary.',                                    // TOP-121
      ['Don’t go barefoot down there.', 'Why not?', 'You didn’t read the paper, did you.'],                            // TOP-157
      ['Two blocks from the ocean and it’s boarded up.', 'Turn around. Now it’s chandeliers. Don’t turn around again.'], // ECO-053
      ['How’d you get here?', 'Bus. How’d you get here?', 'Bus. How’s anybody get here?'],                             // TRN-038
      '10-13 10-18|The whole town’s in town for that fight. I sold a guy my umbrella.',                                // TOP-154
      ['10-19 10-20|My grandfather lost everything in ’twenty-nine. He told me every Christmas.', 'And?', 'And I should’ve listened.'], // TOP-158
      'I’ve been coming here since I was four. It was a different town. It was cleaner.' ],                            // CEN-031
    nw:[
      ['What are you watching these days?', 'Whatever the app tells me to.'],                                               // TOP-124
      'Nobody watches the same thing any more. It’s all streaming.',                                                        // TOP-124
      ['My kid keeps saying “six-seven”.', 'What does it mean?', 'Nobody knows. That’s the point.'],                        // TOP-061
      ['The Who played the Hall on their farewell tour.', 'They were a reunion act when my dad saw them.'],                 // TOP-127 TOP-118
      'Every casino has a band from when I was in high school.',                                                            // TOP-126
      ['I bought the record. On vinyl.', 'You don’t own a record player.', 'That’s not the point.'],                        // TOP-147
      ['Ninety-one per cent of people have a smartphone.', 'And the other nine are happier.'],                              // TOP-125
      'A hundred million people pay for music on their phones. I’m three of them.',                                         // TOP-147
      'More people stream now than watch cable and broadcast put together.',                                                // TOP-124
      ['02-01 02-28|Everything’s closed.', 'It’s February.', 'It was closed in July.'],                                     // (the game's own)
      ['01-25 02-14|They plowed the Boardwalk before they plowed my street.', 'You live on the wrong ocean.'],   // (the game's own)
      ['You can park anywhere.', 'That’s how you know.'],                                                                   // (the game's own)
      'The wind chill has a wind chill.',                                                                                   // (the game's own)
      ['I come down every winter. It’s cheaper.', 'It’s cheaper because it’s closed.'],                                                    // (the game's own)
      ['Who’s at the casino this weekend?', 'Somebody my mother saw in 1978.'],                                             // TOP-126
      'Everybody on this Boardwalk is looking at a phone. Me too.' ] };                                                     // TOP-125
  // (each made ready: its marks, and its lines)
  for(const e in TOWN_TOPICS) TOWN_TOPICS[e]=TOWN_TOPICS[e].map(t=>{ const L=Array.isArray(t) ? t.slice() : [t], m=/^(wet|nt|\d\d-\d\d(?: \d\d-\d\d)?)\|/.exec(L[0]), tg=m ? m[1] : null; if(tg) L[0]=L[0].slice(m[0].length); return {tg, L}; });
