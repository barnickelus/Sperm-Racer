
  // ---------- THE TOWN'S OWN LIFE: the words (g_town.js has the workings) ----------
  // Written by hand; nothing here is made up in play. Each piece of news names the research records it was written
  // from (tools/atlantic-city/research/records), and comes in three tellings: straight (as the source had it), "they say"
  // (the gist, the detail gone), and bent (what it has become after too many mouths). The bent tellings are the game's
  // own inventions and are never true; HISTORY.md lists which is which. {src} is who the teller had it from.
  //   at: the hour it breaks.   src: how it enters the town.
  //     boys: the newsboys' papers (1929)      paper: the morning paper, a few readers everywhere
  //     radio: a loud-speaker here and there    tv: a set in every bar and lobby (1989)
  //     phone: every telephone at once (today)  word: one place on the boards, by mouth from there (x: where)
  //   wet: only on a day of rain or storm.   A telling that begins with * is said only by one who saw it.
  // People of public life in sport, the pictures and flying may be named as the talk of their day; office-holders,
  // racketeers and men of business are not ("the mayor", "that New York developer"), and no business is named.
  const TOWN_NEWS={
    '27':[
      { id:'censor', at:8.0, src:'paper', rec:'FUN-007', say:[
        ['The paper says the mayor has named censors for the Boardwalk shows.', 'Censors for the amusements, by order of the mayor. It’s in {src}.', 'Two men to censor the shops and shows on the boards. The mayor’s own idea.'],
        ['They say there is to be a censor over the amusements.', 'Somebody is going to clean up the Boardwalk, they say. Again.', 'I’m told the shows are to be looked over. By whom, I couldn’t say.'],
        ['I heard they will censor the bathing suits next. With a ruler.', 'They say every show on the boards closes Monday.', 'A woman told me they are banning dancing. On a pier!'] ],
        re:['Clean up the Boardwalk! They’d have nothing left to sell.', 'One of the censors has quit already, I hear.', 'About time somebody looked at those shows.'] },
      { id:'pageant', at:9.0, src:'paper', rec:'FUN-006 TOP-008 TOP-064', say:[
        ['The pageant is set for September sixth. A film test for every girl, the mayor says.', 'Three parades this year, {src} says. Babies, bathers and rolling chairs.', 'September sixth to the tenth, the pageant. And a picture director to speak for the girls.'],
        ['They say every beauty in the pageant gets a try at the pictures.', 'The pageant is after Labor Day again, they say. To keep us all here.', 'I’m told King Neptune leads the bathers’ parade this year.'],
        ['I heard the winner gets a part opposite a film star. All arranged.', 'They say a hundred girls are coming and the hotels have no room.', 'Somebody said the pageant is moving to Florida. Imagine!'] ],
        re:['It brings the crowds, and the crowds bring the money. That’s the whole of it.', 'A film test! Half of them will go home in tears.', 'I’d stay the extra week for the chair parade.'] },
      { id:'slump', at:10.0, src:'paper', rec:'TOP-013 TOP-012', say:[
        ['The real-estate men say business is not nearly so bad as people believe.', 'Over four million dollars of building going up, {src} says. Not counting the hall.', 'They forecast a slump in building in January. It never came, the paper says.'],
        ['They say there is a slump coming in building. Or not coming. One of the two.', 'Business is better than it looks, they say. They would say that.', 'I’m told the lots are still selling. Slowly.'],
        ['I heard the lots on the island will be worth nothing by spring.', 'They say the banks have stopped lending on anything with sand under it.', 'A man told me the new hall is cancelled. He seemed sure.'] ],
        re:['When a real-estate man says it isn’t bad, count your fingers.', 'The foundation alone is costing a million. Somebody believes in the place.', 'Florida, and now here. I keep my money in the bank.'] },
      { id:'flash', at:11.0, src:'word', x:3900, rec:'FUN-001', say:[
        ['The vice squad shut the flash games on the boards this morning. Chief’s orders.', '*They closed the electric flash games. I saw the squad go in.', 'Same games they banned last summer. Shut again this morning.'],
        ['They say the police closed some games down the boards.', 'Somebody said the vice squad is out on the Boardwalk today.', 'I’m told a game or two was shut this morning. For the look of it.'],
        ['I heard they are closing every game on the Boardwalk. The wheel too.', 'They say the police took the money and left the machines.', 'A man told me they arrested forty people. Forty!'] ],
        re:['They shut them every July and they open every August.', 'I never understood those games anyhow. The lights go round and your dime is gone.', 'The chief has to do something. The papers were at him.'] },
      { id:'haul', at:12.15, src:'word', x:1400, rec:'FUN-029', say:[
        ['*They hauled a shark up in the pier’s net at noon. I saw it on the planks.', 'They hauled a shark up in the pier’s net at noon. Laid out on the planks for all to see.', 'The noon net came up full. A shark, rays, and a drumfish as long as a boy.', 'A shark in the fish haul at the pier. Go at four, they do it again.'],
        ['They say something big came up in the net at the pier.', 'A shark off the pier, somebody said. In the net, not in the water.', 'I’m told the fish haul was worth seeing today.'],
        ['A whale, I heard. In the net. A small one.', 'They say a shark got loose on the pier and the crowd ran.', 'Somebody said they caught a sea serpent. I am only telling you what he said.'] ],
        re:['Twice a day they pull that net. I never tire of it.', 'A shark! And the children bathing not a hundred yards off.', 'I like the sea robins. Ugly little fellows.'] },
      { id:'boat', at:14.0, src:'word', x:6200, rec:'TOP-015', say:[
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
        re:['And what goes in the ginger ale is extra, I suppose.', 'People are picking their spots this summer. I don’t blame them.', 'Ten thousand a year in rent. Somebody has to pay it.'] } ],
    '29':[
      { id:'mon', at:7.4, src:'boys', rec:'TOP-019', crash:1, cry:['Extra! Stocks fall thirty-eight points! Read all about it!', 'Paper! Worst day on the Exchange! Paper!', 'Extra! Extra! Wall Street in panic!'], say:[
        ['The market fell thirty-eight points yesterday. Thirty-eight. It’s in {src}.', 'Near thirteen per cent in one day, {src} says. The worst yet.', 'Yesterday was the worst day the Exchange ever had. I read it twice.'],
        ['They say stocks took another bad fall yesterday.', 'The market’s down again, I’m told. A long way down.', 'Somebody said yesterday was worse than Thursday.'],
        ['I heard the Exchange has shut its doors.', 'They say every stock is worth half what it was on Friday.', 'A man told me the banks close at noon. I am going to the bank.'] ],
        re:['Thirty-eight points. I stopped reading after that.', 'It will come back. It always comes back. Doesn’t it?', 'I told him in the summer. I told him.'] },
      { id:'tape', at:10.4, src:'word', x:-900, rec:'TOP-018', crash:1, cry:['Ticker hours behind! Nobody knows the prices!', 'Extra! The tape can’t keep up! Extra!'], say:[
        ['The ticker is running hours behind. A man doesn’t know what he’s worth.', 'On Thursday the tape ran hours late. Near thirteen million shares. Today is worse.', 'They read the prices off the tape and the prices are two hours old.'],
        ['They say the tape can’t keep up with the selling.', 'Nobody knows the real prices, I’m told. Not even the brokers.', 'The ticker’s behind again, somebody said.'],
        ['I heard the ticker broke down altogether.', 'They say the brokers have stopped answering the telephone.', 'A man told me they are making the prices up. Just making them up.'] ],
        re:['Two hours old! You could be ruined and not know till lunch.', 'I stood at the board an hour. I couldn’t look and I couldn’t leave.', 'My broker says hold. He would say hold.'] },
      { id:'bank', at:12.0, src:'boys', rec:'(already in the game: the bankers’ meeting)', crash:1, cry:['Bankers meet to steady the market!', 'Extra! Big banks step in! Extra!'], say:[
        ['The bankers are meeting to steady the market. It’s in the noon paper.', 'The big banks put money in to hold it up, {src} says.', 'The bankers met again this morning. The paper is hopeful. The paper.'],
        ['They say the banks will buy and hold it up.', 'The bankers are doing something, I’m told.', 'Somebody said the big men have it in hand.'],
        ['I heard the bankers have fixed it. All over by supper.', 'They say the bankers sold first and met afterward.', 'A man told me the President is coming to Wall Street himself.'] ],
        re:['They held it up on Thursday. It didn’t hold.', 'When the bankers call a meeting, I count my change.', 'Thank heaven somebody is in charge.'] },
      { id:'women', at:13.5, src:'paper', rec:'TOP-016', crash:1, say:[
        ['Women fainted at the brokers’ boards when their margins went, {src} says.', 'Thousands of women were in the market, the paper says. Teachers, stenographers, society.', 'Women of every class are wiped out, the paper has it. They sat before the boards all day.'],
        ['They say it’s the stenographers who are ruined, as much as the swells.', 'A good many women were in it, I’m told. More than you’d think.', 'Somebody said the ladies crowded the tickers like the men.'],
        ['I heard a society woman lost her house before lunch.', 'They say half the schoolteachers in Philadelphia are ruined.', 'A girl told me her whole office was in the same stock. The whole office.'] ],
        re:['My sister-in-law was in it. Nobody has asked her how deep.', 'Why shouldn’t a woman speculate? She can lose as well as a man.', 'A teacher’s savings. On margin. It doesn’t bear thinking of.'] },
      { id:'close', at:15.6, src:'boys', rec:'TOP-019', crash:1, cry:['Extra! Sixteen million shares! Extra!', 'Extra! Stocks crash! Read all about it!', 'Biggest day of selling in history! Paper!'], say:[
        ['Sixteen million shares today. Sixteen million.', 'Down another thirty points at the close. That is near a quarter gone in two days.', 'Fourteen billion dollars gone, {src} reckons. Billion, with a B.'],
        ['They say it’s the biggest day of selling there ever was.', 'It closed lower again, I’m told. Much lower.', 'Somebody said millions of shares went for whatever they would bring.'],
        ['Sixty million shares, a man told me.', 'I heard nothing was sold at all. No buyers at any price.', 'They say the Exchange will not open tomorrow. Or ever.'] ],
        re:['The paper calls it plain gambling. Investors, they called themselves.', 'Sixteen million. Who is left to sell?', 'I’m glad I never understood it well enough to buy any.', 'We have the most money in the world, and the most gamblers.'] },
      { id:'wire', at:17.1, src:'radio', rec:'TOP-068', crash:1, say:[
        ['The wireless gave the closing prices at five. I wish I had not listened.', 'They read the final prices over the radio at five. Then the usual programmes.', 'Closing prices on the wireless, and comedy at eleven, market or no market.'],
        ['They say the prices were on the radio. All of them bad.', 'There was a market report on the wireless, I’m told.', 'Somebody heard the close on a loud-speaker in a shop door.'],
        ['I heard the announcer wept on the air.', 'They say the radio has stopped giving the prices. Too dreadful.', 'A man told me the wireless said to stay away from the banks.'] ],
        re:['Stock prices, and then the comedians. What a world.', 'I shall listen to the comedy at eleven and think about it tomorrow.'] },
      { id:'egg', at:19.0, src:'word', x:-2000, rec:'TOP-067', crash:1, say:[
        ['You see the show paper? “Wall St. Lays an Egg.” That’s the whole front page.', 'The theatre fellows have a headline for it: Wall Street lays an egg.', '“Wall St. Lays an Egg.” Trust show people to say it plain.'],
        ['Some paper says Wall Street laid an egg. An egg!', 'The show people are making jokes of it already, I’m told.', 'There is a headline going round the piers. Something about an egg.'],
        ['Somebody said Wall Street is selling eggs now. I didn’t follow it.', 'They say the theatres all close by Christmas.', 'I heard the actors lost more than the bankers.'] ],
        re:['Laid an egg. Well, so it did.', 'Half the vaudeville bill was in the market. They’ll be doing two shows a day forever.'] } ],
    '89':[
      { id:'beach', at:8.0, src:'paper', rec:'TOP-050 TOP-051', say:[
        ['Under four miles of beach closed this year, {src} says. Last year it was seventy.', 'The water’s clean this summer. The paper has the numbers.', 'They traced last year’s garbage to a landfill in New York. This year it’s clean.'],
        ['They say the needles are gone from the beaches this summer.', 'The water’s supposed to be okay this year.', 'Somebody said the beach is fine now. Mostly.'],
        ['I heard a needle washed up at the inlet this morning. Don’t go in.', 'They say they closed the whole shore again.', 'A guy told me it’s clean because they dump it further out.'] ],
        re:['Last summer cost the shore a billion dollars. A billion.', 'I’m still not putting my head under.', 'Clean, he says. I’ll watch you go first.'] },
      { id:'mayor', at:9.5, src:'tv', rec:'TOP-021 TOP-037 TOP-046', say:[
        ['They arrested the mayor this morning. And thirteen others. It’s on {src}.', 'Fourteen arrests. The mayor, the council president. Seven months they were watching.', 'The mayor’s been charged. Influence peddling, the state says. It’s all over {src}.'],
        ['They say the mayor got arrested.', 'Something big at City Hall this morning. Arrests.', 'Somebody said the state came for half the council.'],
        ['I heard they arrested the whole council. Every one.', 'They say the state is taking over the city by Friday.', 'A guy told me they closed City Hall and changed the locks.'] ],
        re:['Charged isn’t convicted. Let’s see what sticks.', 'They ought to bring in managers and run it like a business.', 'The state says the casinos had nothing to do with it. Nothing at all.', 'Laughingstock of the country. Again.'] },
      { id:'casino', at:11.0, src:'tv', rec:'TOP-020 FUN-046', say:[
        ['The Commission wouldn’t renew a casino’s licence. First one ever to go under.', 'One of the casinos is closing its floor. First time that’s happened here.', 'A casino failed. Too small, on three levels, {src} says. Nobody could find the tables.'],
        ['They say one of the casinos is going under.', 'A casino’s in trouble with the Commission, I heard.', 'Somebody said a casino lost its licence. Can they do that?'],
        ['I heard three casinos are closing by Labor Day.', 'They say that New York developer is buying all of them.', 'A dealer told me nobody on the Boardwalk is making money. Nobody.'] ],
        re:['A casino that loses money. How do you even do that?', 'That’s a lot of people out of work. Dealers, maids, everybody.', 'The casinos do fine. It’s the city that doesn’t.'] },
      { id:'taj', at:13.0, src:'paper', rec:'TOP-035', say:[
        ['The big new one is up to nine hundred and thirty million dollars, {src} says.', 'Six hundred and seventy-five million borrowed to finish it. At fourteen per cent.', 'It opens next April, they say. Half built, and the budget’s through the roof.'],
        ['They say that New York developer borrowed the whole thing.', 'The new one’s costing more than anybody planned, I heard.', 'Somebody said it’s the biggest casino in the world. Or will be.'],
        ['I heard it’s a billion over and it’ll never open.', 'They say the domes are solid gold.', 'A guy told me a TV game-show man owns half of it.'] ],
        re:['Fourteen per cent! I wouldn’t pay that on a used car.', 'Look at it, though. You have to admit, look at it.', 'Who’s going to fill it? Us?'] },
      { id:'rose', at:15.0, src:'tv', rec:'TOP-057', say:[
        ['Pete Rose is out of baseball. For good. It’s on {src} right now.', 'Rose took the ban. Permanent. They say he bet on ball games.', 'Baseball’s put Pete Rose on the ineligible list. I just saw it.'],
        ['They say Rose is finished in baseball.', 'Something about Pete Rose and betting, I heard.', 'Somebody said they threw Rose out.'],
        ['I heard he’s banned for a year. Maybe two.', 'They say he’s going to manage in Japan.', 'A guy told me it’s only till Christmas.'] ],
        re:['Banned for betting. And look where we’re standing.', 'All those seasons. Doesn’t matter now.', 'He should’ve stuck to the horses.'] },
      { id:'song', at:17.0, src:'radio', rec:'TOP-056', say:[
        ['“Right Here Waiting” is number one again. Third week.', 'The radio says “Batdance” got knocked off the top. By a slow one.', 'Number one this week: “Right Here Waiting.” They just played it. Again.'],
        ['They say that slow one is still number one.', 'It’s the same song at the top again, I heard.', 'Somebody said the Batman song isn’t number one any more.'],
        ['I heard it’s been number one all year.', 'They say the radio only owns three records.', 'A kid told me it’s last year’s song with new words.'] ],
        re:['I liked “Toy Soldiers” better.', 'If I hear it one more time on this boardwalk.', 'My daughter plays it till the tape wears out.'] },
      { id:'bout', at:18.6, src:'word', x:-4350, rec:'TOP-048 FUN-060 FUN-065', say:[
        ['Tyson fights at the Hall tonight. The challenger’s from Absecon, right up the road.', 'Title fight tonight. Eleven million for the champ, they say.', 'Tyson and Williams at Convention Hall tonight. A local guy, the challenger.'],
        ['They say there’s a big fight at the Hall tonight.', 'Tyson’s in town, I heard.', 'Somebody said the fight’s sold out.'],
        ['I heard the fight is off. He hurt his hand.', 'They say tickets are going for a thousand dollars.', 'A guy told me the local kid is going to win it. He had a feeling.'] ],
        re:['I’m rooting for the Absecon guy. Somebody has to.', 'Twenty thousand came for the one last summer.', 'Don’t blink, that’s my advice.'] },
      { id:'fight', at:22.4, src:'word', x:-4350, rec:'TOP-048 FUN-060', say:[
        ['Ninety-three seconds. The referee stopped it in the first round.', 'It’s over. Tyson, in the first. A minute and a half.', 'Ninety-three seconds! They hadn’t finished sitting down.'],
        ['They say the fight was over before people found their seats.', 'Tyson won quick, I heard.', 'Somebody said it didn’t last two minutes.'],
        ['I heard it went the full twelve rounds.', 'They say the local guy won.', 'A guy told me there’s a rematch tomorrow night. Same place.'] ],
        re:['A lot of people think he stopped it too soon.', 'The TV people had to put on a comedy to fill the hour.', 'A million six for ninety-three seconds. I’d take that.'] } ],
    'nw':[
      { id:'wage', at:7.5, src:'phone', rec:'TOP-033', say:[
        ['Minimum wage went to fifteen ninety-two. Since January.', 'Fifteen ninety-two an hour now. Fifteen twenty-three if you’re seasonal.', 'The minimum went up forty-three cents. I looked it up.'],
        ['They say the minimum went up forty cents or so.', 'Wages went up a little, I saw somewhere.', 'Somebody posted that the minimum changed.'],
        ['I heard it’s going to twenty by summer.', 'They say seasonal workers get nothing.', 'Someone online said they’re cutting it back. Can they?'] ],
        re:['Forty-three cents. Rent went up more than that.', 'Seasonal gets less. Guess what this whole town is.', 'It’s something.'] },
      { id:'online', at:9.0, src:'phone', rec:'TOP-024 TOP-025', say:[
        ['Online gambling out-earned the casino floors last year. First time.', 'Two point nine billion on the floors. Two point nine one on phones. The phones won.', 'Internet gaming is up twenty-two per cent. The floors, under three.'],
        ['They say more people gamble on their phones than in the buildings now.', 'The apps are beating the casinos, I read.', 'Somebody said online is bigger than the floors now.'],
        ['I heard they’re closing the floors and keeping the apps.', 'They say nobody comes here any more. Look around, though.', 'Someone posted that the casinos are all for sale.'] ],
        re:['Then what’s all this for? The buildings, I mean.', 'You can lose your shirt on the bus now. Progress.', 'Sports bets alone made over a billion. From couches.'] },
      { id:'smoke', at:11.0, src:'phone', rec:'TOP-070', say:[
        ['There’s a new bill on casino smoking. Keeps a quarter of the floor.', 'Casinos still get to allow smoking on twenty-five per cent of the floor. Since 2006.', 'New bill in the Assembly. Not a ban. A compromise, they’re calling it.'],
        ['They say they’re banning smoking in the casinos. Or not. Again.', 'Something about a smoking bill, I saw.', 'Somebody said the smoking fight is back.'],
        ['I heard smoking’s banned on the whole island from Monday.', 'They say the dealers are walking out over it.', 'Someone posted that vaping counts double. That can’t be right.'] ],
        re:['Every other workplace in the state. But not the dealers.', 'They say it’ll cost jobs. They always say that.', 'Twenty years of “next session”.'] },
      { id:'pageant', at:13.0, src:'phone', rec:'TOP-062', say:[
        ['The pageant’s in Florida this year. West Palm Beach.', 'The pageant hasn’t been at the Hall since 2019. Now it’s a thousand miles away.', 'End of August, in West Palm Beach. It started right here on these boards.'],
        ['They say the pageant’s not coming back.', 'The pageant moved, I read. South somewhere.', 'Somebody said the pageant’s in Florida now.'],
        ['I heard they sold the pageant to a casino in Nevada.', 'They say it’s cancelled for good.', 'Someone posted it’s coming back next year. I’ll believe it when I see it.'] ],
        re:['My grandmother watched the parade from a rolling chair.', 'It left before. It came back before.', 'There she goes.'] },
      { id:'air', at:15.0, src:'phone', rec:'TOP-071 FUN-079', say:[
        ['The airshow’s back. Over the beach, free, noon to three.', 'They brought the airshow back as a festival. You watch from the boards.', 'The old airshow got cancelled. This one’s the new one. Still free.'],
        ['They say there’ll be planes over the beach again.', 'Some kind of airshow’s coming back, I saw.', 'Somebody said the jets are flying again this year.'],
        ['I heard they’re charging fifty dollars to stand on the beach.', 'They say it’s drones now. No pilots.', 'Someone posted the whole thing’s moved to the bay side.'] ],
        re:['You could feel those jets in your teeth.', 'Free, unless you want the tent with the catering.', 'The gulls hate it.'] },
      { id:'storm', at:10.0, wet:1, src:'phone', rec:'TOP-032', say:[
        ['The city says move your car to high ground by five.', 'Flood warning. Free parking in the garage, the city says.', 'The Beach Patrol’s keeping people out of the water. It’s on the alert.'],
        ['They say it’s going to flood on the bay side.', 'There’s some kind of flood alert, I saw.', 'Somebody said to move the cars.'],
        ['I heard they’re closing the bridges.', 'They say the whole island’s being evacuated.', 'Someone posted the Boardwalk’s underwater. We’re standing on it.'] ],
        re:['Every storm, the same streets.', 'Offshore, they said. It’s always offshore until it isn’t.', 'My car’s already on the high ground. I learned.'] },
      { id:'hours', at:21.4, src:'phone', rec:'TOP-028 FUN-076', say:[
        ['Beach closes at ten. The patrol went off at six.', 'Ten o’clock and you’re off the sand. And no sleeping under the boards.', 'The beach is six to ten. It says so on the sign and on the app.'],
        ['They say you can’t be on the beach after ten.', 'The beach closes at night now, I read.', 'Somebody said they ticket you under the Boardwalk.'],
        ['I heard they lock the beach. With what, I don’t know.', 'They say it’s a thousand-dollar fine.', 'Someone posted the beach is closed all week. It’s right there.'] ],
        re:['It used to be you slept on the sand all night in August.', 'No guard after six. Remember that.'] } ] };
  // who it came from, as the teller would name them
  const TOWN_SRC={ boys:{'29':'the extra'}, paper:{'27':'the paper', '29':'the paper', '89':'the paper', nw:'the paper'},
    radio:{'27':'the wireless', '29':'the wireless', '89':'the radio', nw:'the radio'}, tv:{'89':'the TV', nw:'the TV'}, phone:{nw:'my phone'},
    eye:{'27':'my own eyes', '29':'my own eyes', '89':'my own eyes', nw:'my own eyes'} };
  const TOWN_L={
    // the surf has got up: out of the water
    rough:{ old:['That is enough. Out you come.', 'The rope went right out of my hands.', 'It knocked me clean over. I am finished with it for today.', 'The guard is blowing everybody in. Come along.', 'I swallowed half the ocean. No more.', 'They say there is a storm out at sea.', 'It has gone over my head twice. That is plenty.', 'My cap is halfway to Brigantine.'],
      md:['Nope. Nope. I’m out.', 'The guards are pulling everybody in.', 'That last one took my sunglasses.', 'I have sand in places I didn’t know I had.', 'Red flag. Everybody out.', 'It just picked me up and threw me.', 'Kids. Out. Right now.', 'I got tumbled like laundry.'] },
    // the listener had it straighter, and says so (their own straight telling follows)
    fix:['No, no. I had it from {src}.', 'That’s not how {src} had it.', 'You have it crooked. Listen.', 'Who told you that? Listen.'],
    // one who has heard nothing asks one who has
    ask:{ '27':['What is all the talk down the boards?', 'Any news? Everybody looks as if there were news.', 'Did something happen? People are running to tell each other.'],
      '29':['What are the boys shouting about now?', 'What is the news? I am afraid to buy a paper.', 'Has something happened? Everyone has stopped walking.'],
      '89':['What’s going on? Everybody’s talking.', 'Did I miss something? What happened?', 'What’s the big news?'],
      nw:['What’s everybody looking at their phones for?', 'Did something happen? My battery’s dead.', 'What’s the news? I’ve been off my phone all day.'] },
    // autumn 1929: those who are in the market themselves, as it reaches them
    hit29:['I bought on margin in the spring. Dear God.', 'Every cent we had was in it.', 'My broker has not answered the telephone all day.', 'I must get to a telephone.', 'Don’t tell them at home. Not yet.', 'It was a sure thing. Everybody said it was a sure thing.', 'I put Mother’s money in. All of it.'],
    // ---- what the birds do becomes news too ----   {bird}: gull or crow; {acc}: sunglasses or a scarf; {big}: great white or great black
    rep:{ th:[
        ['*A {bird} with {acc} is stealing lunches. I saw it done.', 'A {bird} with {acc} is stealing lunches. In broad daylight.', 'Watch your food. There’s a {bird} about, with {acc}, and no shame at all.', 'That {bird} took a whole lunch. Bold as brass.'],
        ['They say there’s a {bird} robbing people along here.', 'Somebody said a {bird} is after the lunches today.', 'Mind your food. A thieving {bird}, they say.'],
        ['I heard a {bird} carried off a lady’s handbag.', 'They say a {big} bird took a child’s whole dinner. Plate and all.', 'Somebody told me a {bird} bit a policeman.'] ],
      pl:[
        ['There’s a {bird} with {acc} that stands still for pictures. Tame as a dog.', 'A {bird} down here takes food and says thank you, near enough.', 'That {bird} with {acc}? Posed like a film star.'],
        ['They say there’s a tame {bird} about.', 'Somebody has been feeding a {bird} that poses for pictures.', 'There’s a friendly {bird} on the boards today, I’m told.'],
        ['I heard there’s a {bird} that does tricks for money.', 'They say a {bird} down the boards can count to ten.', 'Somebody told me a {big} bird wears a hat and bows to ladies.'] ] },
    // ---- off the sand ----
    dusk:['Come along. It’s getting dark.', 'That’s the sun gone. Up we go.', 'Supper. Everybody up.', 'Shake out the blanket. We’re going.', 'One last look at the water. There.', 'My feet are freezing. Come on.'],
    duskKid:['Five more minutes!', 'But I’m not cold!', 'Can we come back tomorrow?'],
    rain:{ old:['Run for it!', 'It’s coming down! The hamper!', 'Up to the boards, quick!', 'My hat!', 'I said it looked like rain. I said so.', 'The blanket! Never mind the blanket!'],
      md:['Run for it!', 'Grab the cooler!', 'Go, go, go!', 'The towels! Leave the towels!', 'I told you it was going to rain.', 'Get the radio!'] },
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
  // A line alone is a passing remark; a list is said in turn between two who are together. wet| only in rain, nt| only at night.
  // From the research records TOP-073 onward (and a few earlier ones), named after each. THE RULE FOR OTHER PEOPLE'S WORDS:
  // a line of a song, a picture or a catchphrase is quoted only from a work published in 1930 or earlier (out of copyright
  // in the United States), word for word as the record's checked quote has it, and marked here with its record. Sung lines
  // carry the ♪ sign. For 1989 and today the works are still in copyright: people name them and talk about them, and
  // nothing is quoted. Stars of the pictures, of sport and of flying are named; companies and their goods are not.
  const TOWN_TOPICS={
    '27':[
      ['Have you seen the Clara Bow picture?', 'Twice. She has It, all right.'],                                             // TOP-073
      ['What is “It”, anyway?', '“That quality possessed by some which draws all others with its magnetic force.”', 'You read that in a magazine.'],   // TOP-074 (quoted: 1927)
      'They say “Seventh Heaven” is still running in New York. I cried twice.',                                             // TOP-075
      ['Two dollars a seat for the flying picture in New York!', 'For two dollars I should want to fly the machine myself.'],   // TOP-077
      ['Gehrig has passed the Babe.', 'The Babe is only resting. Sixty this year, you watch.'],                              // TOP-080
      ['Dempsey knocked Sharkey out in the seventh.', 'While the man was complaining to the referee! That is Dempsey all over.', 'Now he gets Tunney again. September.'],   // TOP-132 TOP-081
      'No more Tin Lizzies. The plant is shut to build something new, and nobody has seen it.',                // TOP-086
      ['Can you do the Charleston?', 'Not in these shoes. Not on these boards.'],                                           // TOP-082
      '“Day by day, in every way, I am getting better and better.” So the Frenchman says.',                                // TOP-084 (quoted: 1923)
      '♪ Ain’t she sweet, see her coming down the street… ♪',                                                              // TOP-090 (quoted: 1927)
      '♪ Blue skies smiling at me, nothing but blue skies do I see… ♪',                                                    // TOP-092 (quoted: 1927)
      '♪ Yes, Sir, that’s my baby. No, Sir, don’t mean “maybe”… ♪',                                                        // TOP-094 (quoted: 1925)
      ['♪ Yes! We have no bananas, we have no bananas today… ♪', 'Not that one. Anything but that one.'],                   // TOP-093 (quoted: 1923)
      '♪ “Lucky Lindy,” up in the sky. Fair or windy, he’s flying high… ♪',                                                 // TOP-098 (quoted: 1927)
      'nt|♪ Show me the way to go home. I’m tired and I want to go to bed… ♪',                                              // TOP-095 (quoted: 1925)
      ['Sousa’s band is on the pier this afternoon.', 'Then that is where I shall be.'],                                    // TOP-129
      'He thinks he is a regular sheik, that one.',                                                                         // TOP-146
      ['A cross-word? On your holiday?', 'It is the only quiet I get.'],                                                    // TOP-083
      ['One programme, heard in a dozen cities at the same minute.', 'And nothing on it worth hearing in any of them.'],    // TOP-139
      '“Hello, sucker!” That is what she says to them at the door, in New York. And they pay!',                            // TOP-133 (quoted: mid-1920s)
      ['The shoe-box brigade is in.', 'A dollar return from Philadelphia, and their lunch under their arm.'] ],            // TOP-058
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
    '89':[
      ['Did you see “Batman” yet?', 'Twice. My kid has the bat on everything he owns.'],                                   // TOP-112
      'That bat sign is on every T-shirt on this boardwalk.',                                                               // TOP-112
      ['“Batman” or “Ghostbusters II” tonight?', '“Honey, I Shrunk the Kids”. The kids pick.'],                             // TOP-113
      ['We saw “When Harry Met Sally”.', 'So can they be just friends or not?', 'Go see it.'],                              // TOP-114
      'My son says “cowabunga” now. To everything.',                                                                        // TOP-120
      'My daughter says everything is “radical” or “gnarly”. I need a dictionary.',                                        // TOP-121
      ['He wants that new hand-held game for his birthday. Ninety dollars!', 'The one with “Tetris”? Mine too.'],           // TOP-115
      ['Schmidt retired. Just like that.', 'Five hundred forty-eight home runs. I cried when he cried.'],                   // TOP-122
      ['LeMond won the Tour de France by eight seconds.', 'Two years after he got shot. Don’t forget that part.'],          // TOP-123
      ['The Who are back on tour. Twenty-five bucks a ticket.', 'Twenty-five! For twenty-five I’ll hum it for you.'],       // TOP-118
      ['Sinatra’s still singing on the Boardwalk.', 'He’s sung in this town every decade since the thirties.'],             // TOP-144
      ['My girls scream every time those New Kids come on.', 'Mine know all five by name.'],                                // TOP-141
      'Summer reruns. I’ve seen every “Cheers” twice.',                                                                     // TOP-117
      ['Did you watch “Roseanne”?', 'It’s the only family on TV that looks like mine.'],                                    // TOP-117
      'Arsenio’s on late. The kids all do that barking thing now.',                                                         // TOP-143
      ['Bus people. In at ten with a roll of quarters.', 'And gone by sundown.'] ],                                         // CEN-031 CLO-035
    nw:[
      ['What are you watching these days?', 'Whatever the app tells me to.'],                                               // TOP-124
      'Nobody watches the same thing any more. It’s all streaming.',                                                        // TOP-124
      ['My kid keeps saying “six-seven”.', 'What does it mean?', 'Nobody knows. That’s the point.'],                        // TOP-061
      ['There’s a free concert at the plaza tonight. Seven o’clock.', 'Free? In this town?'],                               // TOP-128
      ['The Who played the Hall on their farewell tour.', 'They were a reunion act when my dad saw them.'],                 // TOP-127 TOP-118
      'Every casino has a band from when I was in high school.',                                                            // TOP-126
      ['I bought the record. On vinyl.', 'You don’t own a record player.', 'That’s not the point.'],                        // TOP-147
      ['No big concert on the beach again this year.', 'Again.'],                                                           // TOP-127
      ['Ninety-one per cent of people have a smartphone.', 'And the other nine are happier.'],                              // TOP-125
      'Thursday is the jazz on the plaza. Seven o’clock, and it’s free.',                                                   // TOP-128
      'A hundred million people pay for music on their phones. I’m three of them.',                                         // TOP-147
      'More people stream now than watch cable and broadcast put together.',                                                // TOP-124
      ['Who’s at the casino this weekend?', 'Somebody my mother saw in 1978.'],                                             // TOP-126
      'Everybody on this Boardwalk is looking at a phone. Me too.' ] };                                                     // TOP-125
  // (each made ready: its marks, and its lines)
  for(const e in TOWN_TOPICS) TOWN_TOPICS[e]=TOWN_TOPICS[e].map(t=>{ const L=Array.isArray(t) ? t.slice() : [t], i=L[0].indexOf('|'), tg=i>0 && i<5 ? L[0].slice(0,i) : null; if(tg) L[0]=L[0].slice(i+1); return {tg, L}; });
