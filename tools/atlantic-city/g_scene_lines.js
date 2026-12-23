  // ---------- WHAT PEOPLE SAY TO EACH OTHER ----------
  // The lines g_scene.js puts talk together from. One to a row: the tags that say when it fits, a bar, the words.
  // (The tags are explained where they are read, in g_scene.js. A is the natures 1, 6 and 8, B is 4, 5 and 9, C is 2, 3 and 7:
  // the three banks of voices. Every line a grown person says names whose it is, and is recorded in that bank, a man's
  // take and a woman's: tools/atlantic-city/pack-scenes.py. A child's lines, k, are only read.)
  // Nothing here names a real person or a real business, and none of it is from a film.
  const scL=s=>s.split('\n').map(x=>x.trim()).filter(Boolean);

  // ---- openings ----
  const SC_OPEN={
  // a plan: something to do together (answered yes, no, or later)
  ask:scL(`
    C,bw,rail,bench|Let’s walk out to the end of the pier and back.
    C,+eat|I’m starved. Let’s get something to eat.
    C,dark,dry|Let’s stay out late tonight. Just this once.
    e7,cp,boards|Dance with me. Right here. I mean it.
    A,bw,pier,+sit|Let’s find a bench. I want to sit down.
    A|We should start back soon. Shall we?
    e8,boards,dry|Come on. We’re going down to the water.
    e8,+eat|I’m buying. Pick a place to eat.
    B|Shall we just watch the sea for a while?
    B,dark|Let’s walk down where it’s quiet.
    e9|There’s no hurry, is there? Let’s go the long way.
    su,C,day,dry,boards|Let’s go down on the sand. Shoes off.
    C,rn|Let’s make a run for the arcade. Come on!
    A,rn|We should get in out of this. Shall we?
    B,rn|Let’s stand under the awning and watch it come down.
    B,fog|Let’s walk out into the fog. See how far we get.
    C,hot|Ice cream. Now. Are you with me?
    A,hot|Let’s get out of this sun before we cook.
    A,cold|Let’s get something hot to drink.
    C,n:wheel,+ride|Let’s go up on the big wheel.
    C,n:ride|One turn on the carousel. Come on, be a sport.
    B,n:light|Shall we walk up to the lighthouse?
    e7,n:fire|Let’s get closer to the fireworks!
    A,n:fire|Let’s stop and watch the fireworks properly.
    C,?feet|We’ll get those feet in the sea. Best cure there is.
    C,kn,yg,+eat|Let me get this one. You’ve paid my whole life.
    A,?won|If you’re so flush, you can buy the dinner.
    e7,?won,!lost,+slots|Let’s double it! One more go!
    C,wk,dark|First round’s on me tonight. Coming?
    C,fm,n:ride|Do you want a ride on the painted horses?
    C,fm|Shall we get you a treat? What do you say?
    A,fm|Shall we go and find the others? Come along.
    B,fm,sand|Shall we look for shells, you and I?
    B,fm|Do you want to count the boats with me?
    e7,fm|Race you to that lamp post! Ready?
    e3,fm|Wave at the people. Go on. Big smile.
    e7,fm|Let’s pretend the boards are a ship. You’re the captain.
    27,C,boards|Let’s take a rolling chair. My treat.
    27,C,dark,n:ball|The orchestra’s starting. Let’s go in and dance.
    27,e7,cp,dark|I know a place with a back room. Shall we?
    27,A,day,n:horse|Let’s see the horse dive. Everybody says to.
    27,C|Let’s have our picture taken on the boards.
    27,B,dark|Let’s go to the picture palace tonight.
    27,e3|Let’s dine at the big hotel. Let them see us.
    27,C,y:trip|Let’s miss the train. Stay one more night.
    27,A,y:trip|We ought to be at the station by six. Shall we go?
    27,C,pl,f|Let’s get our hair bobbed. Both of us. Today.
    27,C,sand,day,dry|Let’s go in bathing. I’ll race you.
    27,C,wk,+eat|The firm is paying. Let’s order the lobster.
    29,A|Let’s go in. There’s nothing out here but wind.
    29,C|Let’s get a cup of coffee and not talk about money.
    29,B|Shall we walk to the end and back? It costs nothing.
    29,e8,y:job|Come on. We’ll try the hotels again.
    29,e6,y:bust|Let’s go home tomorrow. While we still have the fare.
    29,C,cp|Let’s go dancing anyway. To blazes with it.
    29,A,wk|Let’s skip the afternoon session. Nobody’s listening anyway.
    29,B,n:hall|Shall we look in at the new hall? They say it’s the biggest anywhere.
    87,C,+slots|Let’s hit the slots. I feel lucky.
    87,C,+eat|The buffet opens at five. Let’s beat the line.
    87,A,?won|Let’s cash out and go. Quit while we’re ahead.
    87,e7,dark|Let’s see the late show. I can get us in.
    87,B,boards|Let’s get out of the noise. Walk on the beach a while.
    87,C,y:bus|The bus leaves at four. One more roll of quarters?
    87,A,y:bus|Let’s go and wait by the bus. I like a window seat.
    87,C,pl|Let’s get a slice. Then the arcade.
    87,C,sw|Let’s get one of those photo booth strips.
    87,e3,y:gamb|Let’s try the high limit room. Just to look.
    nw,C|Let’s get a picture with the ocean behind us.
    nw,C,+eat|I found a place with good reviews. Tacos?
    nw,A|Let’s head back before the parking runs out.
    nw,B|Phones away for ten minutes. Just walk. Deal?
    nw,e7,n:wheel,+ride|The wheel’s open. Come on, we’re doing it.
    nw,C,dark,y:show|Doors are at eight. Drinks first?
    nw,e8|I’ll call a car. We’re not walking back.
    nw,B,eve,dry|Let’s watch it get dark from inside. With soup.
    nw,C,pl,am|Let’s rent those bikes. The whole boardwalk.
    nw,e3|Let’s get a table at the rooftop place. I know the host.
    nw,C,wk|Break’s over in ten. Coffee?
  `),
  // a thing seen or heard just now (answered by agreeing, by going one better, or with a shrug)
  see:scL(`
    A|Look at the size of that sea today.
    e1,boards|They’ve let the paint go on that railing.
    e6,day|That gull has its eye on somebody’s lunch.
    e8,day|Look at that crowd. Like sheep.
    B,day,clr|Look at the light on the water.
    e5,sand,rail|The tide’s turning. See the line of weed?
    e9|Listen. You can hear the whole town from here.
    e4,gry|Look how the sky goes into the sea. No edge at all.
    C,day|Oh, look at the gulls!
    e7|Look, look. Out there. A boat!
    e2,sand,day,dry|Look at that little one with the bucket.
    e3,day|See that coat? That’s money, that is.
    B,dark,clr|Look at the moon on the water.
    A,eve|The lights are coming on. All down the boards.
    C,nt|Look at all the lights!
    B,fog|You can’t see the end of the pier. It’s just gone.
    A,fog|Hear the foghorn? Like a cow lost at sea.
    C,fog|It’s like walking inside a cloud!
    C,rn|Look at them all run!
    B,rn|I like the boards in the rain. They shine.
    A,rn|Look at that sky. It’s not done with us.
    A,wnd|Look at those flags go.
    C,wnd|There goes somebody’s hat!
    e5,wnd,sand|Look at the sand moving. Like smoke.
    A,hot,boards|You could fry an egg on these boards.
    B,hot|Look at the far end. It’s all wobbling.
    C,hot|Even the gulls are sitting down.
    B,n:liner|There’s a ship out there. Going somewhere far.
    C,n:liner|Look at that liner! Wouldn’t you love to be on her?
    A,27,n:plane|There’s that aeroplane again.
    C,md,n:plane|Look, the banner plane. What’s it selling today?
    B,n:light|There’s the lighthouse. Older than any of this.
    e5,n:light,dark|Watch the light come round. Count it.
    C,n:wheel|Look how high that wheel goes!
    e6,n:wheel|You wouldn’t get me up on that wheel.
    C,n:fire|Oh! Look at that one! Gold!
    B,n:fire|I like the ones that fall slowly.
    A,n:fire|That was a loud one.
    B,n:ride|Listen. The carousel organ.
    C,?ride|I can still feel that wheel in my stomach.
    C,?eat|I’m so full I could roll home.
    C,fm,sand|Look, a crab! See him go sideways?
    B,fm|See the gulls? They sleep standing up.
    A,fm|Look at that big wave. Here it comes!
    C,fm,n:wheel|See the big wheel? Look how high!
    B,fm,dark|Look. The first star. Make a wish.
    su,A,fm,day|See the lifeguard? That is who you listen to.
    B,fm|Listen. Do you hear the sea breathing?
    B,fm,rn|Rain is only water, love. We won’t melt.
    C,fm,27,87,nw,day,dry|Look at you! Brown as a berry already.
    27,C,boards|Look at the rolling chairs. Like a parade of prams.
    27,e1,sand,day|That bathing costume is above the knee. I counted.
    27,B,day,dry|Everyone in white. It’s like a regatta.
    27,e3,dark|Look at that hotel lit up. A thousand windows.
    27,e5,n:site|They’re putting up a hall down there. Steel by the truckload.
    27,C,n:horse|There’s the tower the horse jumps from. Look at the height!
    27,e7,n:ball|Listen! That’s the band from the ballroom.
    27,B,dark,n:ball|You can hear the orchestra over the water.
    27,A,town|More motorcars every year. Look at them all.
    27,C,f|Look at her hair. Bobbed right up to the ears.
    29,A,boards|Half the rolling chairs are stacked. Nobody to push them.
    29,B|Look how empty it is. You can hear your own feet.
    29,e5,dark|Count the lit windows in that hotel. Go on. Not many.
    29,C,dark|Look, they’ve still got the lights on at the pier. Bless them.
    29,e6,n:news|Look at that crowd round the newsboy.
    29,A,n:hall|There’s the new hall. Big as a railway station and nobody in it.
    29,e4|The sea doesn’t know a thing about it. Look.
    29,e8|See that one? Fur collar last year. Look at him now.
    29,C,wnd|Look at the spray come over the rail!
    87,A|Look at that. Another tower going up.
    87,e5|Count the cranes. Then count the boarded windows a block back.
    87,B,dark|All that neon. You can’t see a single star.
    87,C,dark|Look at it all lit up! Like a pinball machine.
    87,e3|See that limousine? Somebody’s having a night.
    87,e6|Look at them going in with their cups of quarters.
    87,e8,y:local|See that lot? That was a hotel. A real one.
    87,C,y:bus|Look, three more buses. It’s a convoy.
    87,B,day|Nobody on the beach. They’re all indoors, under the lights.
    87,e7|Look at her hair! How does it stay up?
    nw,A|Look at that. Another empty lot behind a fence.
    nw,e5|That tower’s dark. Has been for years.
    nw,B|Look how the dunes have grown in.
    nw,C,dark,n:wheel|Look at that wheel all lit up!
    nw,e7|Look, that guy’s filming himself walking. Hi, internet!
    nw,e6|Everyone’s looking at their phones. Nobody’s looking where they walk.
    nw,C,am|Look at all the bikes this morning.
    nw,e4,dark|The casinos look almost beautiful from here. Almost.
    nw,e8,y:local|See that corner? That was the best sub shop in town.
    nw,B,n:casino|Listen. You can hear the slot machines from out here.
    nw,e1|Look at that. Scooters on the boardwalk. There’s a sign and everything.
  `),
  // a grumble (answered by soothing, by scolding, or with a joke)
  gripe:scL(`
    A,+feet|My feet are killing me.
    e1,day|Nobody keeps to the right. Look at them.
    e1|The prices here. It’s plain robbery.
    e8|We’ve been walking an hour and seen the same three things.
    e6,day|I don’t like this crowd. Too many elbows.
    A,hot|This heat. I can’t think in it.
    A,rn,y:trip|Of course it rains. The one day we come.
    e1,rn|I told you to bring the umbrella. Did I not?
    A,wnd|This wind goes right through me.
    e8,wnd|I’ve got sand in my teeth.
    A,fog|Can’t see a thing. What did we come for?
    A,cold|I can’t feel my fingers.
    nw,A,cold|This wind has a personal problem with me.
    nw,B,cold|My coffee was hot for about a minute.
    nw,C,cold|I can see my breath! I can see everybody’s breath!
    nw,B,boards|Everything’s shut. It’s like the town’s holding its breath.
    B|It’s too loud. All of it.
    e4,day|Nobody looks at the sea. They look at each other.
    e5|Everything here is built to empty your pockets.
    e7|I’m bored. There, I said it.
    e3|The service here is not what it was.
    su,A,sand|Sand in everything. Everything.
    e1,bench|Somebody’s left their rubbish under this bench.
    A,dark|It’s late and I’m tired and we’re miles from the room.
    A,dn|You’ve been short with me all day.
    B,dn|You haven’t heard a word I’ve said.
    C,dn|Are we going to be like this the whole trip?
    e1,?eat|That meal is sitting on me like a stone.
    A,?eat_no|I still say we should have eaten when I said.
    e1,?lost|We are not going back in there. I want that understood.
    A,wk|Don’t talk shop. Not out here.
    A,fm|How did you get sticky already? We just got here.
    e1,fm|Shoes on, please. I won’t say it again.
    B,fm|Not so loud, love. My head.
    C,fm|You’ve got sand in your hair again. How?
    e1,fm|Stand up straight. There. Much better.
    A,fm|When we get back, it is straight to the bath with you.
    27,A,boards|A dollar for a chair ride. A dollar!
    27,e1|That band plays nothing but jazz. Racket.
    27,e8|You can’t get a decent drink in this country.
    27,e6|This place is full of sharpers. Watch your pocketbook.
    27,e1,sand|Those bathing suits. In my day there were skirts.
    27,A,wk,y:conv|Three days of speeches. My ears have blisters.
    27,e3|The hotel put us at the back. The back!
    27,B|Too many motorcars. You can smell them from the sand.
    27,A,wk|If I hear the word salesmanship once more today.
    29,A|My broker won’t answer the telephone.
    29,e8|Those crooks on the exchange. Every one of them.
    29,e1|I said buy bonds. Bonds. Did anyone listen?
    29,e6,am|The bank had a line out the door this morning.
    29,A|The hotel wants cash now. No more checks.
    29,e3,y:bust|I had to let the car go. For a third of what I paid.
    29,e4|Everything’s shut that was any fun.
    29,e5|The papers say stay calm. That’s how you know.
    29,A,y:job|Six places today. Not hiring. Not hiring. Not hiring.
    29,e7|Nobody laughs any more. Have you noticed?
    87,A|Twelve dollars to park. Twelve.
    87,e1|The buffet line was forty minutes. For rubber chicken.
    87,e8,y:gamb|That machine was rigged. I’m telling you.
    87,e6|This town a block back gives me the creeps.
    87,A,y:local|They built palaces and left us the potholes.
    87,e3|They wouldn’t comp the room. Me!
    87,B|You can’t hear the ocean for the bells.
    87,e5|The odds are printed on the wall and they still line up.
    87,A,y:bus|That bus seat did something to my back.
    87,C,f|My feet! These shoes were a mistake.
    87,e5,?slots|Forty minutes. Thirty dollars. I timed it.
    87,A,wk,y:job|Double shift again. My feet know every inch of that floor.
    87,B,wk|Twenty minutes. Then back under the lights.
    nw,A|Six dollars for a water. A water.
    nw,e1|Nobody says excuse me any more.
    nw,e8|The parking app took my money twice.
    nw,e6|I don’t love how empty that block is.
    nw,A,y:local|Rent went up again. For this.
    nw,e5|Everything’s a subscription now. Even the heat.
    nw,e4|It used to have a soul, this place.
    nw,e3|No signal. How am I supposed to post?
    nw,e7|My phone’s at four percent. I’m not okay.
    nw,e1|They scan a code for the menu. I want a menu.
    nw,A,wk|They cut our hours again.
    nw,e5,wk|We’re not on the clock. Stop checking your mail.
  `),
  // a worry (answered by calming, by brushing it off, or by catching it)
  fret:scL(`
    e6|Did we lock the door? I can’t remember locking it.
    e6|I think we’re being overcharged. Everywhere.
    e6,dark|We shouldn’t be out this late. Not here.
    e6|What if we can’t find the way back?
    A,+tix|I’ve lost my ticket. No, wait. No. I’ve lost it.
    e1|We’re behind. We’re behind on everything today.
    A,gry|Those clouds. I don’t like the look of them.
    e6,wnd|Something’s going to blow down. You watch.
    e6,rn|We’ll catch our deaths in this.
    e6,fog|I don’t like this fog. Anything could be out there.
    e6,hot|You’re red as a lobster. You need shade.
    B|I have a feeling about today. I can’t say what.
    e4|Do you ever think we’re wasting it? All of it?
    e5|I’ve been doing the sums. We’ve overspent.
    e9|I hope I didn’t leave the stove on.
    C,pl|Do you think they liked me? Honestly?
    e2,cold|Are you warm enough? You don’t look warm enough.
    e2|You’re quiet. Did I do something?
    e3|Do I look all right? Tell me the truth.
    e7|What if we’re missing something better down the other end?
    e6,?won|Put the winnings away. Please. While they’re still winnings.
    A,kn,yg|You should sit down more. I mean it.
    e2,kn,yg|Are you eating properly? Don’t look at me like that.
    e6,kd|Keep an eye on the little one near that rail.
    e2,kd|Has that child had anything but sugar today?
    e6,fm|Stay where I can see you. Please.
    e2,fm,cold|Is your coat buttoned? Let me see.
    A,fm|Hold my hand here. It’s crowded.
    B,fm|Don’t go far, love.
    C,fm|Not too near the edge, sweetheart.
    e6,fm,dark|Stay close now. It’s getting dark.
    e2,fm|Are you hungry? Thirsty? Tired? Tell me.
    27,e6|They say there are pickpockets working the piers.
    27,e6,sw|What if somebody from home sees us here?
    27,e1,y:trip|We’ll miss the six o’clock. I know we will.
    27,e6|That drink last night. What do you suppose was in it?
    27,e2,f,sw|What will your mother say about me?
    27,e6,y:hol|I keep thinking the hotel has our bill wrong.
    27,e4,y:moon|Will it always be like this? Us, I mean.
    29,e6|What if the bank doesn’t open Monday?
    29,e6,wd|How do we tell them at home?
    29,A|If they call the loan, we’re done. You know that.
    29,e1|We should have sold in September. I said September.
    29,e2|You haven’t slept. I can see it.
    29,e4|Everything we planned. Was it all on paper?
    29,e6,y:job|What if there’s nothing? Anywhere?
    29,e5|I’ve done the sums three ways. It comes out the same.
    29,e3|If this gets around, I’m finished at the firm.
    29,C,y:hol|Do you think the hotel knows we can’t pay?
    29,e6,wk|Do you think they’ll keep us on? Both of us?
    87,e6|I think that guy has been following us since the casino.
    87,e6|How much have we got left? Don’t round it.
    87,e1,y:bus|If we miss that bus, it’s forty dollars for a cab.
    87,e6,dark|I don’t want to walk past those empty lots at night.
    87,e2|You’ve been at that machine all day. Have you eaten?
    87,e4|Is this it? Is this the big weekend?
    87,e5,+lost|We’re down more than you think. I kept count.
    87,e3|Does this jacket say winner? Or does it say tourist?
    nw,e6|Did you lock the car? I didn’t hear it beep.
    nw,e6|My battery’s dying and the tickets are on my phone.
    nw,e1|We’re going to hit all the traffic going home.
    nw,e6,dark|It gets sketchy two blocks in. Stay on the boards.
    nw,e2,day,dry|You didn’t bring a hat, did you.
    nw,e4|Everyone looks so happy in their pictures. Are they?
    nw,e5,gry|The app says rain in twenty minutes.
    nw,e3|Nobody liked my post. Not one person.
    nw,e6,y:gamb,+lost|We set a limit. We’re past the limit.
  `),
  // a boast (answered with admiration, or with doubt)
  brag:scL(`
    e3|They know me at the hotel now. By name.
    e3|I got us the best table in the house. Don’t ask how.
    e3|Did you see how they looked at us back there?
    e8|Nobody cheats me. They tried. They learned.
    e8|I told that man where to get off.
    e8|I could buy and sell half this boardwalk.
    e7|I’ve been on every ride on this pier. Twice.
    e7,day|I made three friends before breakfast.
    C|Guess who got the last one. Go on, guess.
    e3,+won|I won. Don’t ask how much. All right, ask.
    A,am|I walked the whole length before you were even up.
    e1|I had the whole trip planned to the minute. And it shows.
    e5|I worked out how the wheel game is fixed. It took me ten minutes.
    e4,day|I wrote a whole poem this morning. It isn’t bad.
    e9|I haven’t worried about a thing all day. Not one.
    e8,?lost|I’ll win it back. Watch me.
    e8,fm|I could lift three of you with one arm. Want to see?
    27,e3|My stocks went up again. I don’t even have to do anything.
    27,e3|I shook hands with a senator in the lobby.
    27,e8|I know a man who can get the real stuff. Off the boat.
    27,e7,day|I danced till three and I’m not even tired.
    27,e3,wk,y:conv|They want me to give the big speech tomorrow.
    27,e8,y:conv|I closed the whole deal on a handshake.
    27,e3,f,pl|Three men asked me to dance. Three.
    27,e7|I bought a lot in Florida. Sight unseen!
    27,e3,wk|The old man noticed me. He said so.
    29,e3|I got out in September. Every share.
    29,e8|They can’t touch me. I own my place outright.
    29,e8|I’m buying. Everybody’s selling, so I’m buying.
    29,e3,y:job|The manager said I was the best they’d seen all week.
    29,e7|I’ve still got four dollars and a new idea.
    29,e5|I never trusted it. I kept mine in the mattress.
    87,e3,+won|I’m up four hundred. Four hundred!
    87,e8|The pit boss knows me. They sent over a steak.
    87,e3|They comped the suite. The suite.
    87,e7,+won|I hit three sevens on my last quarter!
    87,e8,y:local|I sold my lot to them for ten times what I paid.
    87,e3,y:show|I got us ringside for the fight. Don’t ask.
    87,e5|I count cards. A little. Enough.
    87,e3,y:job|I deal the high tables now. They asked for me.
    87,C,?slots|It nearly paid! Two cherries and a bell!
    87,C,wk,y:job|Table nine tipped me a black chip. A hundred!
    nw,e3|That picture I posted? Two thousand likes.
    nw,e3|I got us upgraded. I just asked nicely.
    nw,e8|I got my money back and an apology. In writing.
    nw,e7,am|I’ve done fourteen thousand steps and it’s not even noon.
    nw,e3,+won|I’m up two hundred on the app. From the couch.
    nw,e5|I called it. I said that place would close. Look.
    nw,e8,y:local|My family’s been on this island a hundred years.
    nw,e7|I got a selfie with the guy from that show!
  `),
  // a kind word (answered warmly, shyly, or with teasing)
  sweet:scL(`
    C,cp|You look wonderful today. I mean it.
    e2,cp|I’d rather be here with you than anywhere.
    e2,cp|Are you happy? I want you to be happy.
    e7,cp|I’m having the best time. It’s you. It’s all you.
    e3,cp|Everyone’s looking at you. I don’t blame them.
    B,cp|I like the quiet with you.
    e4,cp,dark|I’ll remember tonight when I’m old.
    e4,cp|Nobody sees me the way you do.
    e9,cp|This is nice. Just this. You and the sea.
    A,cp|You’re a good sort. I don’t say it enough.
    e6,cp|I feel safe with you. That’s the truth.
    e8,cp|Anything you want today. Name it.
    C,sw,dark|Stay a while longer. Don’t go in yet.
    e2,wd|All these years, and I’d still pick you.
    e9,wd|We did all right, you and I.
    A,wd|You were right to make us come. There.
    B,sw,n:fire|Fireworks. And you. I’m done for.
    e7,sw,rn|Kiss me in the rain. Go on. Nobody’s looking.
    e2,?lost,cp|It’s only money. You’re still you.
    e2,?made,cp|I don’t like it when we quarrel.
    e9,?made|That’s better. Isn’t that better?
    A,?made|I meant what I said before. The sorry part.
    C,up|I haven’t laughed this much in years.
    B,up|This is a good day. I want to remember that it was.
    A,up|I’ll say it. I’m enjoying myself.
    C,pl|I’m glad you came down with me.
    e2,pl|You’re a good friend. The best I’ve got.
    e7,pl|We should do this every year. Promise me.
    B,pl|It’s easy with you. I don’t have to talk.
    A,pl|You’re all right, you know that?
    C,kn,el|I’m proud of you. I don’t say it. But I am.
    B,kn,yg|I’m glad we did this. Just us.
    B,kn|It’s good to have you to myself for a day.
    A,kn,el|You turned out well. In spite of me.
    e2,kn|You’d tell me if you needed anything? Anything?
    C,wk|You did good work this week. I noticed.
    C,fm|Who’s my favorite person in the whole world?
    B,fm|I love you to the lighthouse and back.
    A,fm|You’ve been very good today. I noticed.
    e9,fm|There’s no rush. Walk as slow as you like.
    27,C,y:moon|Married three days. I keep checking the ring.
    27,e7,sw|You’re the bee’s knees. The whole bee.
    27,B,sw,dark|I’d cross that ocean alone for you. In a rowboat.
    29,e2,cp|We’ve still got each other. That’s not nothing.
    29,B,wd|I’d marry you again. Broke and all.
    29,A,cp|You never once said I told you so. I won’t forget it.
    87,C,cp|Forget the jackpot. I already won.
    87,B,wd|Thirty years. And you still hold the door.
    87,A,cp|You’re the only sure thing in this whole town.
    nw,C,cp|Put the phone down a second. I want to look at you.
    nw,e4,cp|No filter. You look perfect.
    nw,B,wd|Best decision I ever made. You. Not the car.
  `),
  // the news (answered with a nod, with doubt, or with a shrug)
  news:scL(`
    B|They say the tide comes higher every year.
    A,gry,wnd|They say the weather will turn by evening.
    e5,wnd|The fishermen say a storm is due.
    C,day|Did you hear? There’s a big to-do on the pier tonight.
    e5,fm|The sea is salt because the rivers carry it there. It’s true.
    27,B|A man flew the ocean alone. Thirty-three hours. Think of it.
    27,e5|They say pictures will talk by Christmas.
    27,A|The paper says they dumped another boatload of liquor off the inlet.
    27,e3|The market made a new high. Again.
    27,e6|They say that Florida land is under water. Truly under water.
    27,C|The pageant is in September. Girls from every state!
    27,e8,n:site|The city’s putting up the biggest hall in the world. Right here.
    27,e5|You can telephone London now. From New York. Seventy-five dollars.
    27,e1|They fined a girl on the beach for rolled stockings.
    27,e9|They’ve a radio in the lobby. Music from Pittsburgh, clear as anything.
    29,e5|Sixteen million shares in one day. The ticker ran hours late.
    29,A|The bankers put money in to hold it up. It didn’t hold.
    29,e6|A man at our hotel lost everything. He just sits in the lobby.
    29,e3|The paper says the worst is behind us.
    29,e8|They say you can buy a good motorcar for a hundred dollars cash.
    29,B|Steel fell. Radio fell. Everything fell.
    29,C|They’re still holding the dance at the pier. Half price.
    29,e1|They say the brokers slept at their desks.
    29,e9|The fish are still running. A man told me. That’s something.
    29,e6,n:news|Another extra. That’s the third today.
    29,A,wk|Half the delegates went home. The rest are drinking.
    87,e5|They say another casino opens in the spring. The biggest yet.
    87,A|Thirty million visitors a year. And the town’s still broke.
    87,e3|There’s a big fight at the hall on Saturday. Sold out.
    87,e6|The paper says they caught a man with loaded dice.
    87,e8|They want to knock down the whole block for parking.
    87,B|They took the last of the old hotels down. Dynamite.
    87,C|Somebody hit a million on the slots last night!
    87,e1|The market dropped five hundred in a day, two years back. People forget.
    87,e9|They say the dolphins came in close this morning.
    nw,e5|They say that tower’s been sold again. Pennies on the dollar.
    nw,A|They’re talking about closing another one.
    nw,e6|They say the water’s over the back streets every full moon now.
    nw,e3|There’s a big concert on the beach in August. If we live that long.
    nw,e8|They want to put windmills out there. Off the coast.
    nw,B|You can bet on anything from your phone now. Anything.
    nw,C|They’re filming something on the pier this week!
    nw,e1|They moved the sand again. Millions of dollars. The sea takes it back.
    nw,e9|They say the whales are passing early this year.
  `),
  // talk about other people (relished, hushed, or shrugged off). Those marked o: are about the company beside them, who may hear.
  gossip:scL(`
    A|The people at the next table last night. Not married. I’d swear.
    e1,old|That woman has worn the same hat three days running.
    e2|The couple in the room next to ours. Not a word to each other all week.
    e6|I don’t trust that desk clerk. He looks at the keys too long.
    e8|That man over there owes money. You can tell by the walk.
    e7|Guess who I saw coming out of the wrong room this morning.
    e2|She told me everything. I mustn’t repeat it. Well.
    e3|He says he’s in oil. He’s in debt, is what he’s in.
    A,o:tiff|Those two are having words. Don’t stare.
    e2,o:tiff|Oh dear. Those two. Somebody’s sleeping on the sofa.
    e7,o:tiff|Ooh. Trouble over there. Look. Don’t look.
    C,o:sw|Look at those two. Sweet on each other.
    e1,o:sw|Those two could do that at home.
    A,o:sw|Young love. Give it a year.
    B,o:sw|They think nobody can see them. I remember that.
    e2,o:fm|What a dear little thing. Look at those cheeks.
    e1,o:fm,dark|That child is up past its bedtime.
    A,o:fm|They let that child run wild.
    C,o:old|Look at those two. Still holding hands.
    e6,o:old|I hope we’re that spry at their age.
    e8,md,o:close|Get a room, as they say.
    27,e1|She paints her face. In daylight.
    27,e2,f|Her beau gave her a wristwatch. A wristwatch! Before the ring.
    27,e7|That man in the white suit? Bootlegger. Everybody knows.
    27,e6|They say the boss’s man takes a cut of every chair on the boards.
    27,e8|That big hotel? Built on borrowed money. All of it.
    29,e1|They kept their motorcar and let the maid go. Priorities.
    29,e2|She pawned her ring. I saw her come out of the shop.
    29,e6|He told his wife they’re fine. They are not fine.
    29,e8|He was a big man in August. Look at him counting nickels.
    29,e7|They skipped on the hotel bill. Out the window, luggage and all.
    87,e1|She’s been at that same machine since breakfast.
    87,e2|He told her it was a business trip. I heard the whole call.
    87,e7|That’s the guy from the lounge act! He looks shorter.
    87,e8|That one? Card counter. They’ll walk him out by midnight.
    87,e6|They say half these towers are built on borrowed money. Junk, they call it.
    87,e3|Those two came on the bus and dress like they own the place.
    nw,e1|She’s filming her lunch. It’s getting cold.
    nw,e2,o:sw|They met on an app, those two. You can always tell.
    nw,e7|That guy’s famous online. For what, nobody knows.
    nw,e8|He’s on a work call. At the beach. Pretending to be at his desk.
    nw,e6|That one’s been walking up and down with a metal detector for hours.
    nw,e3|They rent that car. And the watch, probably.
  `),
  // something remembered (answered fondly, or drily)
  memory:scL(`
    B|My father brought me here when I was small.
    e4|I had a dream about this place once. Before I ever saw it.
    e4|The smell. Salt and sugar. It takes me straight back.
    e9,cp,pl|We came here the first summer. Do you remember?
    e9,bench,rail|I used to sit right here for hours. Just sit.
    e5|The pier was shorter then. A storm took the end off.
    e2,cp|You were so shy when we met. Do you remember?
    C|Remember the first time we came? We got so lost.
    e7|Remember when you fell in? Fully dressed?
    e1|It was cleaner then. And quieter.
    e6|We always stayed at the same house. Same room. I liked that.
    e8,y:local|I worked these boards as a kid. Every summer.
    B,rn,cp|It rained just like this the day we met.
    B,fog|My grandmother said the fog was the sea coming to look at us.
    e4,dark,clr|I learned the stars from this beach. There were more of them then.
    B,?ride|From the top you could see the whole island. I keep thinking of it.
    B,kn,el|You were this high when I first brought you here.
    C,kn,el|You cried the whole way home. You didn’t want to leave.
    A,kn,el|Your mother loved this place. Every inch of it.
    e4,kn,el|You won’t remember. You fell asleep on my shoulder, right about here.
    B,kn,yg|You used to carry me along here. I remember your shoulders.
    C,kn,yg|You bought me my first taffy right about here.
    A,kn,yg|You never let me near that rail. Not once.
    B,fm|When I was your size, I thought this was the whole world.
    C,fm|Your grandpa taught me to swim right out there.
    A,fm|I wasn’t allowed past that rail at your age. Not one step.
    e4,fm|When you’re grown, will you remember today? I wonder.
    27,B|Before the war it was all parasols and long skirts.
    27,e4|We came by the old steam train. Cinders in my hair.
    27,e9|There were no motorcars on this island when I was small.
    27,e1|You could get a room and three meals for two dollars.
    27,e2|We had our picture made right there. Nineteen and nine.
    29,B|This time last year we had it all planned out.
    29,e4|Remember August? The bands, the crowds? Two months ago.
    29,e9|We were poor before. We were all right.
    29,e2|You bought me that hat the day the stock doubled.
    29,e5|In nineteen seven it was the same. Panic. It passed.
    29,e1|My father never owned a share in his life. Died solvent.
    87,B|There was a grand old hotel right there. They blew it up.
    87,e4|It was all piers and big bands when my mother came.
    87,e9|I saw the diving horse as a kid. Right off that pier.
    87,e2,wd|We honeymooned here. Before any of the casinos.
    87,e5|Before seventy-eight you couldn’t give this land away.
    87,e1|You could leave your door open in this town once.
    nw,B|My grandparents honeymooned here. I have the postcard.
    nw,e4|There was a casino there with a gold dome. I thought it was a palace.
    nw,e9|We came every summer in the station wagon. No air conditioning.
    nw,e2,wd|You proposed about ten feet from here. Wrong knee.
    nw,e5|That whole block was hotels. Then casinos. Now grass.
    nw,e1|You used to dress up to walk on these boards.
  `) };

  // ---- answers, by how they take it ----
  const SC_REPLY={
  yes:scL(`
    A|All right. Lead on.
    A|Fine. But we do it properly.
    e6|If you’re sure it’s all right.
    e8|Now you’re talking.
    B|If you like.
    B|Mm. Why not.
    e9|Whatever you want. I’m easy.
    C|Oh, let’s!
    C|I thought you’d never ask.
    e7|Yes. Yes. A hundred times yes.
    old,C|And how!
    old,B|I should like that.
    md,C|I’m in. Let’s go.
    md,A|Okay. Twist my arm.
    nw,B|Sure. I’m down.
    A,fm|Yes, all right. Just this once.
    e8,fm|Go on, then. Quick.
    C,fm|Of course we can, sweetheart.
    e7,fm|Yes! And I’m having one too.
    B,fm|I don’t see why not.
    e9,fm|All right, little one.
  `),
  no:scL(`
    A|No. And don’t ask me again.
    A|We can’t. You know we can’t.
    e6|I don’t think that’s wise.
    e1|Certainly not. Look at the time.
    B|I’d rather not.
    B|Not for me. You go, if you want.
    e5|No. I’ve seen all I need of it.
    C|Oh, not that again. Something else.
    e3|Can’t. It wouldn’t look right.
    C|Not today. I haven’t got it in me.
    old,A|Not on your life.
    md,A|No way. Not happening.
    nw,C|Hard pass. Sorry.
    A,fm|No. And that’s the end of it.
    e6,fm|No, no. It isn’t safe.
    B,fm|Not now, love.
    e5,fm|No. You know why.
    C,fm|Not today, sweetheart. Next time.
    e3,fm|Not now. We have people to see.
  `),
  later:scL(`
    A|After supper. Not before.
    A|We’ll see. Don’t push.
    e6|Maybe when it’s quieter.
    B|In a while. I like it here.
    B|Later, perhaps.
    e9|There’s no rush, is there?
    C|In a minute! I want to see this first.
    C|Hold that thought. First things first.
    e3|Later. I have a thing or two to see to.
    A,fm|We’ll see. If you’re good.
    e1,fm|When you’ve finished what you started.
    B,fm|In a little while.
    e9,fm|By and by.
    C,fm|Soon, sweetheart. Soon.
    e7,fm|After this! I promise.
  `),
  agree:scL(`
    A|So it is. Well, well.
    A|Now that is something.
    e6|Oh! Yes. I see it.
    B|Mm. Lovely.
    B|I could look at that all day.
    e5|Curious. I hadn’t noticed.
    C|Oh, look at that! Isn’t that grand?
    C|I love it. I love all of it.
    e3|Now that’s worth the trip.
    old,C|Isn’t that the cat’s meow.
    old,A|Well, I’ll be.
    md,C|Wow. Okay. That’s pretty great.
    nw,B|That’s actually really nice.
  `),
  top:scL(`
    A|That’s nothing. You should have seen it years ago.
    e8|I’ve seen bigger. I’ve seen better.
    e1|It wants a coat of paint, if you ask me.
    e5|They have one twice the size up north.
    B|It was better before everyone found out about it.
    C|You think that’s good? Wait till you see what I found.
    e3|We’ve got better than that back home.
    e7|Oh, that’s nothing. Come and see what’s round the corner!
  `),
  shrug:scL(`
    A|If you say so.
    A|Hm.
    e8|So what?
    B|Mm.
    B|I suppose.
    e5|Is that so.
    e9|That’s the way of things.
    C|Oh. Sure. Sure.
    C|Uh huh.
    e3|Is that right.
    md,B|Whatever you say.
    nw,C|Okay. Cool.
  `),
  soothe:scL(`
    A|There, now. It’ll pass.
    A|I know. I know it. We’ll manage.
    e8|Leave it with me. I’ll see to it.
    B|Never mind. Look at the water instead.
    B|It doesn’t matter. Not really.
    e9|Let it go. We’re here, aren’t we?
    C|Oh, you poor thing. Come here.
    C|I’ll make it up to you. I promise.
    e2|Sit. I’ll get you something. What do you need?
    e7|Forget it! Come on, I’ll cheer you up.
  `),
  scold:scL(`
    A|You would complain in heaven.
    e1|If you’d planned it properly we wouldn’t be here.
    e8|Quit bellyaching.
    A|Nobody made you come.
    B|Must you? Every single time?
    e5|Complaining won’t change the arithmetic.
    e4|It isn’t always about you, you know.
    C|Oh, don’t be such a wet blanket.
    e3|Keep your voice down. People can hear.
    old,A|Oh, dry up.
    md,C|Lighten up, would you?
    nw,A|Seriously? This again?
  `),
  joke:scL(`
    A|Write to the mayor.
    e8|Put it on my bill.
    B|We’ll laugh about this. Not soon. But we will.
    e5|Noted. I’ll file it with the others.
    C|That’s the spirit! Misery loves company.
    e7,dry|Cheer up. It could be raining.
    e7,rn|Cheer up. It could be snowing.
    e3|Smile. Someone may be looking.
    C,cp|You’re adorable when you’re furious.
    old,C|Tell it to the marines.
    md,A|You want some cheese with that whine?
  `),
  calm:scL(`
    A|It’ll be all right. I checked. Twice.
    e8|Nothing’s going to happen. Not while I’m here.
    e1|I saw to it myself. It’s done.
    B|It’ll keep. Everything keeps.
    e9|Breathe. Look at the sea. There.
    e5|The odds are with us. I worked it out.
    e4|Whatever happens, we had today.
    C|Don’t you worry. I’ve got it all in hand.
    e2|Give me your hand. There. Better?
    e7|It’ll work out! It always does.
  `),
  dismiss:scL(`
    A|You worry too much.
    e8|Stop that. I won’t hear it.
    e1|We’ve been over this.
    B|You’ve said. Several times.
    e5|That’s not a real thing to worry about.
    C|Oh, pooh. Who cares?
    e7|Later! Worry later!
    e3|Not now. Not in front of people.
    old,C|Applesauce.
    md,C|Relax. Seriously.
  `),
  join:scL(`
    e6|Oh, don’t say that. Now I’m thinking it too.
    e6|I had the very same thought. What’ll we do?
    e1|You’re right. We should have seen to it.
    A|I’ve been thinking it all day and didn’t like to say.
    e4|I’ve felt it all day. Something’s off.
    B|I know. I didn’t want to say.
    e2|Oh no. Oh, I should have thought of that.
    C|You’re right. Now I can’t stop thinking about it.
  `),
  admire:scL(`
    A|Well. Credit where it’s due.
    e6|You did? Oh, that’s a relief. Good for you.
    B|That’s rather wonderful.
    e9|Good for you. I mean it.
    C|You didn’t! Oh, that’s marvelous!
    e2|I always said you had it in you.
    e7|Ha! I knew it. I knew it!
    old,C|Well, aren’t you the bee’s knees.
    md,C|No way! That’s awesome.
  `),
  doubt:scL(`
    A|Sure you did.
    e1|I’ll believe it when I see it.
    e8|Talk is cheap.
    e6|Are you sure? That doesn’t sound right.
    B|Of course you did.
    e5|And the evidence for that is what, exactly?
    e4|It’s always something with you.
    C|Uh huh. And I’m the Queen of Sheba.
    e3|I did better. I just don’t go on about it.
    old,A|Banana oil.
    md,A|Yeah, right.
  `),
  warm:scL(`
    A|That’s good of you to say.
    B|That’s kind. I mean it.
    C|Aw. Right back at you.
    A,cp|Well. I’m fond of you too.
    e6,cp|You mean that? Then so do I.
    e8,cp|Come here.
    B,cp|I was thinking the very same.
    e4,cp|Say it again. Slower.
    e9|I’m happy. Right here. That’s all.
    C,cp|Oh, you. I’m so glad it’s you.
    e2,cp|You’re the best thing that ever happened to me.
    e7,cp|I’m crazy about you. You know that?
    A,fm|And you’re my favorite. Don’t tell the others.
  `),
  shy:scL(`
    A|Oh, stop.
    e1|Not here. People are looking.
    e6|You’re only saying that.
    B|Don’t. I never know what to say.
    e5|Hm. Noted.
    e4|You’ll make me cry, and then where will we be.
    C|Oh, go on with you.
  `),
  tease:scL(`
    A|What do you want?
    e8|What did you break?
    e1|How much did it cost? Tell me straight.
    B|Who are you, and what have you done with the real one?
    e9|Careful. I’ll get used to it.
    C|Flattery will get you everywhere.
    e3|Go on. I’m listening.
    e7|Say that again in front of witnesses.
  `),
  nod:scL(`
    A|So they say.
    e6|I heard it too. I didn’t like to say.
    e8|About time, too.
    B|It’s a strange world.
    e9|Well. Things change.
    C|I know! Everybody’s talking about it.
    e2|Imagine. Just imagine.
    e3|I said as much weeks ago.
    old,B|What times we live in.
    md,C|I heard that. Wild.
  `),
  skeptic:scL(`
    A|Don’t believe all you read.
    e1|They’ll print anything.
    e8|Says who? Somebody selling something.
    e6|I don’t trust it. Not a word.
    B|I’ll wait and see.
    e5|That’s not what the figures say.
    e4|They never tell the real story.
    C|Oh, they say all kinds of things.
    nw,B|Where did you read that? Online?
  `),
  relish:scL(`
    A|No. Go on.
    e6|I knew it. Didn’t I say?
    e8|Ha. Serves them right.
    B|Really. How do you know?
    e4|There’s a story there. I can feel it.
    C|No! Tell me everything.
    e7|Stop it. Stop. Go on.
    e2|Oh, the poor dears. Then what?
    old,C|You don’t say!
    md,C|Shut up. Get out. Really?
  `),
  hush:scL(`
    A|Shh. They’ll hear you.
    e1|It’s not our affair.
    e6|Not so loud. Please.
    B|Leave them be.
    e5|We don’t know that. We don’t know anything.
    e9|Live and let live.
    C|Oh, hush. Be nice.
    e2|Don’t. They may have troubles of their own.
  `),
  fond:scL(`
    A|I remember. I do.
    e6|We were all right then, weren’t we.
    e1|Things were done properly then.
    B|I like it when you tell that.
    e4|It’s still there, somewhere. All of it.
    e9|Those were good days. So is this one.
    C|Oh, I love that story. Tell it again.
    e2|And you haven’t changed a bit.
    e7|We should do it again! Exactly the same.
  `),
  dry:scL(`
    A|You’ve told me. More than once.
    e8|That was then. Look in front of you.
    e1|You have the year wrong. You always do.
    B|Memory improves things.
    e5|That’s not quite how it went.
    e9|A long time ago now.
    C|Ancient history. What’s next?
    e3|Yes, yes. And look at us now.
  `) };

  // ---- the last word ----
  const SC_CLOSE={
  glad:scL(`
    A,a:yes|Good. That’s settled, then.
    A|That’s all I wanted to hear.
    e1|Quite right.
    A|Well, good.
    e6,a:calm,a:soothe,a:yes|That’s a weight off.
    B|I thought you might say that.
    e5|Noted. With thanks.
    C|Aw, you.
    e3|That’s the spirit.
    e6,a:yes,a:calm,a:soothe,a:warm,a:fond|Oh, I’m glad. I am.
    e8|That’s what I like to hear.
    B|Good.
    e4|There. You do understand me.
    e9|Mm. That’s nice.
    C|See? This is why I keep you around.
    e2|You’re a dear. You really are.
    e7,a:yes,a:admire|Ha! I knew it!
    e7|Now you’re talking!
    old,C|You’re a peach.
    md,C,a:yes|Yes! Thank you.
  `),
  huff:scL(`
    A|Fine. Forget I spoke.
    e1|I might have known.
    e8|Suit yourself.
    e6|I only said. There’s no need for that.
    B|Never mind. It doesn’t matter.
    e4|You never listen. Not really.
    e5|As you wish.
    C|Well, excuse me for living.
    e3|I was only making conversation.
  `),
  press:scL(`
    A|I mean it, though.
    e8,a:no,a:doubt,a:skeptic,a:dismiss,a:scold,a:dry|You’ll see I’m right.
    B|Think it over. That’s all I ask.
    C,a:no,a:later|Oh, come on. Just this once!
    e7,a:no,a:later|Come on, come on, come on.
    e3,a:no,a:later,a:doubt,a:skeptic,a:dismiss|Trust me on this. I know what I’m about.
    e2,a:no,a:later|For me? Please?
  `),
  yield:scL(`
    A|All right. All right.
    e6|You’re probably right. You usually are.
    B|Have it your way.
    e9|Maybe so. Maybe so.
    e5|Fair enough.
    C|Okay, okay. You win.
    e2|Whatever makes you happy.
  `),
  wry:scL(`
    A,a:neg,a:mid|Well. That’s me told.
    e8,a:neg,a:mid|Remind me why I bring you along.
    e1,a:neg,a:mid|I’ll make a note of it.
    e6,a:neg,a:mid|I never know with you.
    B,a:neg,a:mid,a:yes|Wonders never cease.
    e5,a:neg,a:mid|Fascinating. Truly.
    e4,a:warm,a:shy,a:tease,a:no,a:dry|And they say romance is dead.
    e9|Well, well.
    B|Imagine that.
    C,a:pos|Look at us, getting along.
    A,a:pos|Miracles do happen.
    C,a:neg,a:mid|I’ll put that in my diary.
    e3,a:joke,a:tease,a:top,a:scold|You should be on the stage.
    e7,a:joke,a:tease,a:top,a:dry|You’re a riot. You know that?
    e2|What would I do without you.
    old,e7,a:joke,a:tease,a:top,a:dry|You slay me. You really do.
  `) };

  // ---- the rest: falling out and making up, the bird noticed, the company beside them, strangers, and the children ----
  const SC_EXTRA={
  tiff_a:scL(`
    A|That’s enough. I’ve had enough of this.
    e1|You never listen. Not once. Not ever.
    e8|Don’t you walk away from me.
    e6|Why do you always do this? Why?
    B|I can’t talk to you when you’re like this.
    e4|You don’t know me at all. Do you?
    e5|I’m going to stop talking now.
    C|You know what? Forget it. Forget the whole day.
    e3|Do you have any idea how this looks?
    e7|You take the fun out of everything!
    e2|After everything I do. Everything!
  `),
  tiff_b:scL(`
    A|Me? That’s rich, coming from you.
    e8|Go on, then. Go.
    e1|Lower your voice.
    e6|I knew this would happen. I knew it.
    B|Fine.
    e5|If that’s how you want it.
    e4|Say what you really mean, for once.
    e9|I’m not doing this. Not here.
    C|Oh, here we go.
    e3|You’re making a scene.
    e7|It’s a holiday! Who fights on a holiday?
    e2|I was only trying to help.
  `),
  mend_a:scL(`
    A|I shouldn’t have said that.
    e8|All right. I was out of line.
    e6|I hate it when we fight. I hate it.
    e1|I was wrong. There. I’ve said it.
    B|Come back. Walk with me.
    e9|Let’s not. Life’s too short.
    e4|I don’t even remember what it was about.
    C|Friends? Come on. Friends.
    e2|I’m sorry. I am. Let me make it up to you.
    e7|Truce! I’ll buy you something sweet.
    e3|We’re better than this, you and I.
  `),
  mend_b:scL(`
    A|No. It was me, too.
    e8|Forget it. It’s done.
    e6|You mean it? Really?
    e1|Apology accepted.
    B|It’s forgotten.
    e9|Come here, you.
    e4|Don’t let’s ever do that again.
    e5|Agreed. Onward.
    C|Oh, I can’t stay cross with you.
    e2|Me too. I’m sorry too.
    e7|Something sweet, you said?
    e3|Fine. But you’re buying.
  `),
  spot:scL(`
    A|Don’t look now. That bird is listening.
    e1|Shoo. This is a private conversation.
    e6|That bird’s been following us. I’m sure of it.
    e8|What are you looking at, feathers?
    B|We have company.
    e4|Look. It’s watching us like it knows.
    C|Oh! Hello, you. Where did you come from?
    e7|Ha! Look at this one. Nosy little thing.
    e2|Aw. Is it hungry, do you think?
    old,A|Say, that bird’s got some nerve.
  `),
  retort:scL(`
    A|I can hear you, you know.
    e8|You got something to say? Say it to my face.
    e1|Mind your own business, if you please.
    e6|Are they talking about us? They are.
    C|I beg your pardon?
    md,e3|Take a picture. It lasts longer.
  `),
  caught:scL(`
    A|I said nothing of the kind.
    e8|So I did. What of it?
    e6|Oh! I didn’t mean. Oh, dear.
    B|We were admiring the view. Weren’t we.
    e5|An observation. Nothing personal.
    C|Oh! We were just saying how nice you look.
    e7|Whoops. Keep walking.
  `),
  hail:scL(`
    A|Excuse me. Is the pier this way?
    B|Sorry to bother you. Which way to the lighthouse?
    C|Say, do you know a good place to eat near here?
    old,A|Pardon me. Which way to the station?
    md,C|Hey, do you know where the bus picks up?
  `),
  hail_r:scL(`
    A|Straight along. You can’t miss it.
    e1|Keep on the way you’re going. Ten minutes.
    e6|I couldn’t tell you. I’m a stranger here myself.
    B|Follow the crowd. That’s what I do.
    e5|That way, I think. Don’t hold me to it.
    C|Oh, sure! Up that way. You’ll see it.
    e7|Up there and ask again. Everybody’s lost here.
  `),
  thanks:scL(`
    A|Much obliged.
    B|Thank you. That’s kind.
    C|Thanks a million!
    md,C|Thanks. Appreciate it.
    old,B|I’m obliged to you.
  `),
  greet:scL(`
    A,am|Morning.
    A,noon,pm|Afternoon.
    A,dark|Evening.
    B|Hello.
    e9,day,dry|Nice day for it.
    C|Hi there!
    e7|Hello, hello!
    old,C|How do you do!
    md,C|Hey. How’s it going.
    A,rn|Some weather, eh?
    B,fog|Can’t see a thing, can you?
    C,hot|Hot enough for you?
    A,cold|Bitter out, isn’t it.
    nw,A,boards|Two places open. Two. I counted.
    nw,B,boards|You can hear the ocean when nobody’s here.
    nw,C,cold,boards|Who comes to the beach in the winter? Us! We do!
  `),
  kid_ask:scL(`
    su,k,27,87,nw,day|Can I have an ice cream? Please?
    k|Carry me. My legs are broken.
    su,k,day,dry|Are we going in the water? When?
    k,n:ride|The horses! Can I ride the horses?
    k,n:wheel|Can we go on the big wheel? Can we?
    k|I’m hungry.
    k,day|Can we stay till it’s dark?
    k,old|Can I have a nickel for the machine?
    k,old|I want taffy. The pink kind.
    k,md|Can I have quarters for the arcade?
    k,nw|Can I play on your phone?
    su,k,sand|Can I dig a hole to the other side?
    k,n:fire|Can we stay for the fireworks? Please, please?
    k,cold|Can we go home now? I’m cold.
    k,rn|Can I jump in that puddle?
    k,n:horse|Can we see the horse jump? Can we?
    k|Can I have a balloon?
    k,n:light|Can we climb the lighthouse?
    su,k,sand|Can I bury your feet?
    k|Piggyback? Please?
    k,nt|I’m not sleepy. Can we stay?
    k,md,n:casino|What’s in there? Can I see?
  `),
  kid_yes:scL(`
    k|Yay!
    k|Really? Really really?
    k|You’re the best.
    k|I knew you’d say yes.
    k|Come on, come on!
  `),
  kid_no:scL(`
    k|But you promised.
    k|That’s not fair.
    k|You always say that.
    k|Fine.
    k|But why?
  `),
  kid_r:scL(`
    k|Okay.
    k|Why?
    k|I know.
    k|Look how fast I can run!
    k|Uh huh.
  `),
  kr_ask:scL(`
    k|Yes! Yes yes yes!
    k|Can we? Now?
    k|Do I have to?
    k|Only if you come too.
  `),
  kr_see:scL(`
    k|Where? Where?
    k|Whoa.
    k|I saw it first.
    k|Can I touch it?
  `),
  kr_gripe:scL(`
    k|It wasn’t me.
    k|Do I have to?
    k|Sorry.
    k|I’m not tired.
  `),
  kr_fret:scL(`
    k|I know. I know.
    k|I’m being careful.
    k|I’m not a baby.
  `),
  kr_sweet:scL(`
    k|I love you too.
    k|I know.
    su,k|Can I have an ice cream, then?
  `),
  kr_news:scL(`
    k|Really?
    k|How do you know?
    k|Is that true?
  `),
  kr_brag:scL(`
    k|No you can’t.
    k|Show me!
    k|Wow.
  `),
  kr_memory:scL(`
    k|Really?
    k|Tell it again.
    k|Were there dinosaurs?
  `) };
