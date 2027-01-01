  // ---------- WHAT THEY SAY BECAUSE SOMETHING HAPPENED ----------
  // Most of what Tony and Vinny say is set off by something: a bad landing, a wall, somebody's stomach, the rain, a sight, a
  // crust thrown their way (g_events.js picks and times it). Each entry is a short exchange, [who, what]: 't' Tony, 'v' Vinny.
  // Under 't' it is Tony it happened to, under 'v' Vinny, under 'a' either. Tony makes excuses, denies it, or claims it as a
  // trick; Vinny had it coming and says so. {at:'27 29', L:[...]} is for those years only.
  const EVT={
    // flat against a wall
    wall:{ t:[
      [['t','I meant to do that.'],['v','You meant to hit a building?'],['t','I was testin’ it. It’s solid. You’re welcome.']],
      [['t','Did anybody see that?'],['v','There’s a picture of you on the wall, Tony.'],['t','...Is it a good one?']],
      [['t','That wall moved.'],['v','It’s a wall. It’s got one job.']],
      [['t','I didn’t hit it. I hugged it. Hard.'],['v','With your face.']],
      [['t','Is my hair okay? Don’t lie to me. IS MY HAIR OKAY?'],['v','It’s flat, Tony. All of you is flat.']],
      [['t','I’m fine! I’m good! Nobody call nobody!'],['v','Nobody was callin’.']],
      [['t','Wall one, Tony nothin’. Best of three.'],['v','Please don’t.']],
      [['t','What wall?'],['v','The one with your outline on it.'],['t','I don’t see no wall.']] ],
      v:[
      [['v','Yep. That’s about how I pictured it.'],['t','You didn’t even turn!'],['v','Where was I gonna go?']],
      [['v','They told me I’d hit a wall in my thirties. I thought it was an expression.']],
      [['v','That’s the closest anybody’s held me all year.'],['t','It’s a building, Vin.']],
      [['v','Leave me. I blend in.'],['t','Get up! People are lookin’!'],['v','That’s new.']],
      [['v','I’m okay. My face broke the fall.'],['t','Your face WAS the fall!']],
      [['v','I saw the wall. The wall saw me. Only one of us had plans.']],
      [['v','I’d complain, but I was the one movin’.'],['t','That’s very mature, Vin.'],['v','That’s the concussion.']],
      [['t','You see that wall, Vin? That wall’s FINISHED in this town.'],['v','It’s a wall, Tony.'],['t','Not for long!']],
      [['t','Who put that there? WHO? I want a name!'],['v','A bricklayer. Years ago.'],['t','Then I want his KIDS!']],
      [['t','Hey, WALL! You wanna try that with somebody your own size?'],['v','It’s forty feet tall, Tony.'],['t','So it’s a COWARD!']] ] },
    // down hard on the boards, a roof or the street
    crash:{ t:[
      [['t','And THAT is how you stick a landin’!'],['v','You stuck, all right.']],
      [['t','I was gettin’ a closer look at the floor. It’s a nice floor.'],['v','You got some of it in your beak.']],
      [['t','Nobody move! I dropped a contact.'],['v','You wear sunglasses.'],['t','UNDER the sunglasses, Vin!']],
      [['t','How’d that look? From the front?'],['v','From the front it looked like somebody dropped a sandwich.']],
      [['t','The ground came up. You saw it. It came UP.'],['v','It does that when you go down.']],
      [['t','I land hard. ’Cause I live hard.'],['v','You live in a sign, Tony.']] ],
      v:[
      [['v','Flyin’s just fallin’ with excuses.'],['t','So what’s your excuse?'],['v','I’m out.']],
      [['v','The ground’s always been there for me.'],['t','That’s beautiful, Vin. You got a splinter.']],
      [['v','I’ve landed worse. I’ve landed HERE worse.']],
      [['v','Don’t help me up. I’m finally where I belong.'],['t','Up! Up! You’re makin’ us look bad!']],
      [['v','Somewhere there’s a crow who can do this right. I’d like to meet him.'],['t','You’d land on him.']],
      [['v','One out of ten.'],['t','For the landin’?'],['v','In general.']] ] },
    // beak first in the sand, feet in the air
    plant:{ t:[
      [['t','I was lookin’ for clams.'],['v','Find any?'],['t','They’re hidin’. They heard who it was.']],
      [['t','That’s a move. It’s called the Umbrella. I invented it.'],['v','They put those in the other way up.']],
      [['t','The beach is good. I checked it. All the way down.']],
      [['t','Tell me you got a picture of that.'],['v','I got no pockets, Tony. I got no camera.'],['t','Then it didn’t happen!']] ],
      v:[
      [['v','It was quiet in there. I almost stayed.']],
      [['t','Your feet were up, Vin! They were wavin’!'],['v','I was sayin’ goodbye.']],
      [['v','My ma said keep your head down.'],['t','Not IN it, Vin!']],
      [['v','That’s the most sun my feet ever got.']] ] },
    // a tumble: too fast, but he got away with it
    roll:{ t:[
      [['t','Somersault. On purpose. That’s called style.'],['v','You did one and a half.']],
      [['t','Ten! That’s a ten!'],['v','Who’s judgin’?'],['t','Me! I’m the judge!']],
      [['t','Keep walkin’. Act natural. Nobody saw nothin’.'],['v','I saw it.'],['t','You don’t count.']],
      [['t','I came in a little hot. ’Cause I AM hot.']],
      [['t','That’s how the pros do it. They all roll. Look it up.']] ],
      v:[
      [['v','Knees, beak, pride. In that order.']],
      [['v','That landin’ had a beginnin’, a middle, and another middle.'],['t','I liked the second middle.']],
      [['v','I used to be able to do that on my feet.'],['t','When?'],['v','I said what I said.']],
      [['v','And the crowd goes... home.']],
      [['v','I’m not clumsy. The floor just likes me.']] ] },
    // flat on the water
    flop:{ t:[
      [['t','Water’s hard today. You feel that? Hard water.'],['v','That’s not what that means.']],
      [['t','Cannonball!'],['v','You say it BEFORE, Tony.']],
      [['t','I’m a seabird. That was a sea thing. You wouldn’t get it.']],
      [['t','Belly first. That’s how the old-timers did it.'],['v','The old-timers are all dead, Tony.'],['t','Of NATURAL causes!']],
      [['t','I slapped it and it slapped back. That’s respect.']] ],
      v:[
      [['v','Crows don’t do water. Now everybody knows why.']],
      [['v','I’m wet, I’m cold, and a fish just gave me a look.'],['t','What kind of look?'],['v','Pity.']],
      [['t','Hey, OCEAN! Pick on somebody your own size!'],['v','It’s bigger than everybody, Tony. That’s its whole thing.']],
      [['t','I’m comin’ in after ya! Hold on!'],['v','I’m in two inches of it.'],['t','I’m comin’ in anyway!']],
      [['v','I went in the sea. I’d like to apologize to the sea.']] ] },
    // bounced off somebody
    boop:{ t:[
      [['t','I let that one win. Professional courtesy.'],['v','You bounced, Tony.'],['t','I RICOCHETED.']],
      [['t','I’m all muscle. That’s why I bounce. Muscle bounces.'],['v','You’re thinkin’ of a ball.']],
      [['t','Everybody wants a piece of me.'],['v','That was just their stomach.']],
      [['t','Did you see that? They never knew what hit ’em.'],['v','A gull, Tony. They know. It says it all over ’em.']],
      [['t','I weigh nothin’. It’s all hair.']],
      [['t','I went easy on ’em. You could tell.'],['v','You’re still spinnin’.']] ],
      v:[
      [['v','I weigh a pound. I forget every time.'],['t','It keeps you humble.'],['v','I was humble on the way IN.']],
      [['v','That’s the longest hug I’ve had since Easter.']],
      [['v','Sorry. Sorry. That’s me. Everything’s me.'],['t','Don’t apologize! THEY were just standin’ there!']],
      [['v','I got bounced. Usually I make it to the door first.']],
      [['v','They didn’t even spill. That’s how much I matter.']],
      [['v','I’m basically a scarf with opinions.']] ] },
    // off the top of somebody's head
    boing:{ t:[
      [['t','Boing! Did you see the height on that?'],['v','They saw it. They’re holdin’ their head.']],
      [['t','That’s a good head. Lotta spring in it.']],
      [['t','They were usin’ it as a hat rack. I’m the hat!']],
      [['t','I bounced! You see that? I got BOUNCE!'],['v','So does a dropped roll.']],
      [['t','That’s how you make an entrance, Vin. Off the top.'],['v','You made an exit. Off the top.']] ],
      v:[
      [['v','Excuse me. Pardon me. Was that your good head?']],
      [['v','That’s the highest I’ve got off anybody else’s head.'],['t','That don’t mean nothin’, Vin.'],['v','I know. I heard it too.']],
      [['v','I meant to land on that. I just kept goin’.'],['t','That’s called missin’, Vin.'],['v','It’s called optimism.']],
      [['t','You okay? Who did that? Point ’em out!'],['v','I did that, Tony. To them.'],['t','Then they had it comin’!']] ] },
    // out of a stoop and into somebody, who sat down (g_slam.js)
    slam:{ t:[
      [['t','TIMBER!'],['v','You don’t say it AFTER, Tony.'],['t','I was BUSY!']],
      [['t','Did you SEE that? Two pounds! TWO POUNDS, Vin!'],['v','They had a hundred and fifty on you.'],['t','HAD!']],
      [['t','That’s science. Speed times handsome.'],['v','That’s not the formula.']],
      [['v','They’re sittin’ down, Tony.'],['t','They looked TIRED! I did ’em a FAVOR!']],
      [['t','I didn’t hit ’em. I ARRIVED.']],
      [['t','Did anybody get my license number?'],['v','They got it, Tony. It’s on their forehead.']],
      [['t','That’s how my uncle used to say hello.'],['v','Your uncle got thrown outta three towns.'],['t','THREE! They still TALK about him!']],
      [['v','Are they gonna get up?'],['t','They’re thinkin’ about it. Look. They’re thinkin’ about thinkin’ about it.']],
      [['t','The bigger they are, Vin.'],['v','The harder they fall?'],['t','The more they got to SIT on. I’m a humanitarian.']],
      [['t','You see their face? They went through every feelin’ there is!'],['v','They skipped happy.']],
      [['t','I felt NOTHIN’. ...Vin, is my beak on straight?'],['v','It’s on.'],['t','I said STRAIGHT!']],
      [['t','Put that on a poster! “Tony! Direct from above!”'],['v','One night only?'],['t','EVERY night!']],
      [['v','That was a person, Tony.'],['t','Now it’s a person with a STORY!']],
      [['t','I gave ’em the full Tony. Nobody gets the full Tony.'],['v','They look like they’d give it back.']],
      [['t','They’re seein’ STARS, Vin! In the DAYTIME! You know what people PAY for that?']],
      [['t','I went clean through my own hair. Is it back? Tell me it’s back.'],['v','It’s comin’ in waves.']] ],
      v:[
      [['v','Sorry! SORRY! Oh, that was a big one. SORRY!'],['t','STOP APOLOGIZIN’! That was BEAUTIFUL!']],
      [['v','I was gonna pull up. I was just about to pull up.'],['t','When?'],['v','After.']],
      [['v','I knocked somebody down. Me. I can’t knock down a napkin.'],['t','I’m so PROUD of you I could CRY!']],
      [['t','VIN! You FLATTENED ’em!'],['v','I know. I was there. I was the flattener.']],
      [['v','That’s gonna follow me around the rest of my life.'],['t','THEY’RE gonna follow you QUICKER! FLY!']],
      [['v','All my life I been tryin’ to make an impression on people.'],['t','You made one! It’s in the GROUND!']],
      [['v','I closed my eyes.'],['t','When?'],['v','For all of it.']],
      [['v','You think they’re mad?'],['t','They’re sittin’ there talkin’ to a SHOE, Vin. They’re PAST mad.']],
      [['v','I hit ’em so hard I apologized in the middle.']],
      [['t','Where you been HIDIN’ that?'],['v','Under the self-doubt.'],['t','That’s a LOTTA self-doubt!'],['v','It had momentum.']],
      [['v','My mother said leave people better than you found ’em.'],['t','They were STANDIN’! Now they’re RESTIN’! That’s BETTER!']],
      [['t','Next time yell “FORE!”'],['v','I don’t golf.'],['t','You do NOW!']],
      [['v','I weigh one pound. They weigh all the rest of the pounds. How’d that happen?'],['t','HEART, Vin! You hit ’em with HEART!']],
      [['v','Somewhere tonight they’re gonna tell this story, and I’m the truck.']],
      [['v','Look at ’em. That’s the same look I got every mornin’.']],
      {at:'27 29 32 nw', L:[['v','They wanted to know what year it was. I didn’t have the heart.']]} ] },
    // a good one, for once
    clean:{ t:[
      [['t','Right on the money! Who’s got it? Say it. Who’s got it?'],['v','You got it, Tony.'],['t','I GOT IT!']],
      [['t','Look at that landin’. Look at it! That’s a poster!'],['v','You’re on a pole.'],['t','It’s a poster of me on a POLE!']],
      [['t','Like a feather! You see that? Like a FEATHER!'],['v','You’re covered in ’em.']],
      [['t','Did it wobble? It didn’t wobble. Say it didn’t wobble.'],['v','The pole wobbled.'],['t','That’s RESPECT!']],
      [['t','One foot at a time. Like gettin’ into nice pants.']],
      [['t','Nobody clap! I don’t do it for the clappin’! ...You could clap a LITTLE.']],
      {k:'don', at:'27', L:[['t','Tell the Don about that one. If it comes up. Bring it up.']]} ],
      v:[
      [['v','Huh. I landed. Write down the date.'],['t','See? You’re not all bad!'],['v','Don’t ruin it.']],
      [['v','That went well. I don’t like it.']],
      [['v','I stuck it. Nobody was lookin’. That’s how it goes.'],['t','I was lookin’!'],['v','That’s what I said.']],
      [['v','Two feet, one pole, no blood. I’ll take it.']],
      [['t','Vin! That was PRETTY!'],['v','Don’t tell nobody. They’ll expect it.']],
      [['v','I’m good at small places. I had a small childhood.']] ] },
    // out of a stoop, and still flying
    dive:{ t:[
      [['t','WOO! Did you see that? Tell me you saw that!'],['v','I had my eyes closed.'],['t','I did it for BOTH of us, Vin!']],
      [['t','That’s the fastest anybody ever went. In history. Look it up.'],['v','Look it up where?'],['t','HISTORY!']],
      [['t','You know who can do that? Hawks and me. And I’m prettier.']],
      [['t','You feel that? That’s speed, Vin. That’s what fast FEELS like.'],['v','I felt my lunch change places.']],
      [['t','And he pulls UP! The crowd goes wild!'],['v','There’s no crowd.'],['t','They’re wild on the INSIDE!']],
      [['v','You were screamin’.'],['t','That was the WIND.'],['v','The wind said “Mommy.”']],
      [['t','I left my stomach up there. It’ll catch up. It’s got the address.']],
      [['t','Nobody dives like me. Falcons take notes.'],['v','What falcon?'],['t','They’re very private.']],
      [['v','How close was that?'],['t','I coulda licked the ground.'],['v','Did you?'],['t','A little.']],
      [['t','My eyes are waterin’. It’s from the PRIDE.']],
      [['t','Straight down, straight up. Like a ZIPPER.'],['v','You ever see what gets caught in a zipper?']],
      [['t','That’s the closest I been to the ground without payin’ rent.'],['v','You never paid rent, Tony.']],
      [['v','Your feathers are on backwards.'],['t','It’s a LOOK!']],
      [['t','Time me next time!'],['v','With what?'],['t','Count! Out loud! With FEELIN’!']],
      [['t','I could do that with my eyes closed.'],['v','You did do it with your eyes closed.'],['t','And it was PERFECT!']],
      [['t','You see how I bent it at the bottom? That’s finesse.'],['v','That was panic.'],['t','Finesse is panic with good POSTURE, Vin!']] ],
      v:[
      [['v','My stomach’s still up there.'],['t','We’ll get it on the way back!']],
      [['v','My whole life went by. It was short on highlights.'],['t','Was I in it?'],['v','You were most of it. That’s the problem.']],
      [['v','I pulled up. I want that noted.'],['t','By who?'],['v','Anybody. I’ll wait.']],
      [['t','Look at YOU! Who taught you that?'],['v','Gravity. It does most of it.']],
      [['v','There’s a second in the middle where you stop worryin’. I’m gonna look for it again.']],
      [['t','You were SMILIN’, Vin! I saw it!'],['v','That was the wind holdin’ my face.']],
      [['v','I didn’t hit nothin’. I keep checkin’. I didn’t hit nothin’.']],
      [['v','My heart’s goin’ so fast it’s in front of me.'],['t','Then FOLLOW it!']],
      [['v','For a second there I was graceful. Did you see it?'],['t','I blinked.'],['v','Yeah. That was it.']],
      [['v','Down’s easy. It’s the other directions I got trouble with.']],
      [['t','That was a nine, Vin!'],['v','Outta what?'],['t','Don’t ruin it.']],
      [['v','You ever notice people get bigger all at once?'],['t','That’s called the GROUND, Vin.']],
      [['v','Somebody down there looked up and ducked. For me. I got presence.'],['t','You got WEIGHT comin’ at ’em. It’s the same thing!']],
      [['v','I think I left a feather up there. It was one of the good ones.'],['t','You got good ones?']],
      [['v','That’s the most I ever committed to anything.']] ] },
    high:{ a:[
      [['t','Look at that! All of it! I could run all of it!'],['v','You can’t run a bath.']],
      [['v','From up here you can’t tell what’s wrong with it.'],['t','That’s called a view, Vin.'],['v','I should live up here.']],
      [['t','I bet they can see me from Philly!'],['v','They got enough problems.']],
      [['t','Up here I’m the tallest guy in Jersey!'],['v','You’re the tallest anything in Jersey. It’s very flat.']],
      [['v','It’s quiet up here.'],['t','I KNOW! It’s TERRIBLE!']],
      [['t','You could put a hotel up here. Tony’s. Sky-high. Every room a view.'],['v','And where do they put their feet?']],
      [['v','Everybody looks happy from here.'],['t','They look like PEPPER, Vin.'],['v','Happy pepper.']],
      [['t','If I spit from here, who does it hit?'],['v','Knowin’ us? Us.']],
      [['v','I can’t feel my face.'],['t','You’re not missin’ much.']],
      [['t','Breathe that in! That’s the good air! The rich people’s air!'],['v','It tastes like nothin’.'],['t','That’s how you know it’s EXPENSIVE!']] ] },
    wetter:{ a:[
      [['t','The hair! THE HAIR! Get under somethin’!'],['v','It’s water, Tony.'],['t','It’s PRODUCT, Vin! It RUNS!']],
      [['v','Rain. Good. I was gettin’ too happy.'],['t','When?'],['v','Around noon. It passed.']],
      [['v','Here it comes. I can feel it in my wing.'],['t','You can feel it on your HEAD, Vin. It’s rainin’.']],
      [['t','Who ORDERED this? Send it BACK!'],['v','I think it comes with the ocean.']],
      [['v','You ever notice it only rains when we’re outside?'],['t','We’re ALWAYS outside, Vin.'],['v','See?']],
      [['t','It’s fine. I’m a seabird. I LOVE wet. I love it. I HATE it.']],
      [['v','People run from it. Look at ’em. It’s only sky.'],['t','It’s sky in my EARS, Vin!']],
      [['t','My whiskers! They took an hour!'],['v','You don’t have whiskers.'],['t','NOT ANYMORE!']],
      [['v','Free shower.'],['t','I had one in the spring!']] ] },
    dryer:{ a:[
      [['t','It stopped! Am I puffy? I feel puffy.'],['v','You look like a dandelion.'],['t','Good or bad?']],
      [['v','It stopped. I just got used to it.']],
      [['t','Sun’s comin’ out! It heard I was here!'],['v','It took its time.']],
      [['v','You smell that? Wet boards.'],['t','That’s ME, Vin.']],
      [['t','Shake it off! Shake it off! Not on ME!']],
      [['v','Well. Now I’m damp AND it’s nice out. That’s my whole personality.']],
      [['t','Ha! We outlasted it! Sky one, Tony ONE!'],['v','That’s a tie.'],['t','I don’t LOSE, Vin!']] ] },
    dusk:{ a:[
      [['v','Another day gone.'],['t','It was a good one!'],['v','I wasn’t talkin’ about the day.']],
      [['t','Sun’s goin’ down. You know what that means.'],['v','It’s gonna be dark?'],['t','NIGHTLIFE, Vin! It means NIGHTLIFE!']],
      [['v','The gulls go home about now.'],['t','I’m not a gull who goes HOME, Vin. I’m a gull who goes OUT.']],
      [['v','You ever think the sun’s just tired of lookin’ at us?'],['t','It’ll be BACK. They ALWAYS come back.']],
      [['t','Look at that color! That’s the color of my first shirt!'],['v','You never had a shirt.'],['t','I had a VISION of a shirt!']],
      {at:'nw', L:[['t','Lights are comin’ on! Finally! ...That’s it? That’s ALL of ’em?'],['v','The other half’s for lease.']]},
      {at:'27 29', L:[['t','Look at the lights! That’s all BULBS, Vin! Somebody screwed in every one!'],['v','That’s the job I would’ve got.']]},
      {at:'87', L:[['t','The neon’s comin’ on! Look at it! It’s like the inside of my head!'],['v','I believe that.']]} ] },
    // left standing
    still:{ a:[
      [['t','We gonna stand here? I’m losin’ my audience.'],['v','I like it. Nobody’s expectin’ nothin’.']],
      [['v','I been standin’ here so long I got mail.'],['t','What’d it say?'],['v','“Current resident.”']],
      [['t','You asleep?'],['v','No. This is just my face.']],
      [['t','Somebody’s gonna put a plaque on us.'],['v','What would mine say?'],['t','“And friend.”']],
      [['v','You ever just stand there?'],['t','NO!'],['v','You’re doin’ it now.'],['t','I’m POSIN’!']],
      [['t','Do somethin’! You’re makin’ the place look closed!'],['v','I am doin’ somethin’. I’m bein’ quiet.']],
      [['v','A guy could think, here.'],['t','About what?'],['v','That’s where it falls apart.']],
      [['t','How long we been here?'],['v','Long enough to vote.']],
      [['t','My foot’s asleep.'],['v','At least somebody’s gettin’ some rest.']],
      [['v','If we stand still long enough somebody might feed us.'],['t','If we stand still long enough somebody might PAINT us!']] ] },
    walk:{ a:[
      [['t','Why are we walkin’? We got WINGS.'],['v','Mine are tired. So’s the rest.']],
      [['t','You walk like a guy lookin’ for his keys.'],['v','I am. It’s been years.']],
      [['v','This is nice. A walk. Like people.'],['t','People got destinations, Vin.'],['v','Let me have it.']],
      [['t','Look at me. Look at this walk. This walk’s got SHOULDERS.'],['v','You’re dippin’ on the left.'],['t','It’s SUPPOSED to dip!']],
      [['v','My feet are flat.'],['t','They’re bird feet, Vin. They come flat.']],
      [['t','Slow down! You’re walkin’ like you owe somebody money!'],['v','I do. It’s you.'],['t','Then speed UP!']],
      [['v','You take four steps to my one.'],['t','They’re IMPORTANT steps!']],
      [['t','Walk like you own the place.'],['v','I’m walkin’ like I clean it.']] ] },
    // what people do about them
    fed:{ t:[
      [['t','See that? People bring me things. I got a following.'],['v','It’s a crust, Tony.'],['t','It’s a TRIBUTE!']],
      [['t','They know who I am. Look at that. Free of charge.'],['v','You’re a bird. They were gonna throw it out.']],
      [['t','You see how they gave it to me? With RESPECT!'],['v','They gave it to you overhand, Tony.']],
      [['t','Put it on my tab! I’m gonna own this place!'],['v','It’s half a cracker.'],['t','It’s a DOWN PAYMENT!']],
      [['t','They love me here. I should charge ’em for the feedin’.']],
      [['t','That’s BREAD, Vin! You know what they call money? BREAD! I’m RICH!']] ],
      v:[
      [['v','They gave me bread. I must look terrible.'],['t','You look hungry, Vin.'],['v','That’s what terrible looks like.']],
      [['v','They threw it AT me.'],['t','It still counts.'],['v','I know. I ate it.']],
      [['v','Somebody was nice to me. I’m gonna be thinkin’ about it all week.']],
      [['v','You want half?'],['t','Is it good?'],['v','It’s stale.'],['t','Gimme the good half!']],
      [['v','They said “poor thing.” I heard ’em.'],['t','And you TOOK it?'],['v','I earned it.']],
      [['v','I shoulda said thank you. I just stood there chewin’.']] ] },
    filmed:{ t:[
      [['t','Get my good side! They’re both good. Get both!'],['v','I think they were gettin’ the ocean.']],
      [['t','Finally! Somebody with taste! Vin, get outta the picture!'],['v','I’ve never been in one.']],
      [['t','Wait, wait, wait. Lemme do my serious one. ...Okay. NOW.'],['v','That’s the same face.'],['t','It’s the EYES, Vin!']],
      [['t','They’re gonna show that to their FAMILY! I’m gonna be on a MANTEL!']],
      [['t','Tell ’em I want a copy!'],['v','Where would you put it?'],['t','WHERE WOULDN’T I PUT IT!']] ],
      v:[
      [['v','They’re takin’ my picture. It’s probably for the police.'],['t','Smile, then!']],
      [['v','They got me from the side. The side’s not so bad.'],['t','Which side?'],['v','The far one.']],
      [['v','I blinked. I know I blinked.'],['t','Nobody can TELL, Vin. You’re all one COLOR.']],
      [['v','Somebody’s gonna look at that in twenty years and say, who’s the crow.']],
      {at:'nw', L:[['v','They pointed the glass at me. It’s gonna want its money back.']]} ] },
    chased:{ t:[
      [['t','I wasn’t runnin’! I was LEADIN’!'],['v','You screamed.'],['t','That’s how I lead!']],
      [['t','You see how scared they were?'],['v','They were runnin’ AT us, Tony.'],['t','Scared people do that!']],
      [['t','They couldn’t catch me! Nobody’s EVER caught me!'],['v','They got a feather.'],['t','I GAVE it to ’em!']],
      [['t','I coulda taken ’em. I was bein’ polite.'],['v','You left your lunch.'],['t','That was the POLITE part!']],
      [['t','You see how fast they were? That’s what I DO to people!']] ],
      v:[
      [['v','Nobody’s followed me that far in years.'],['t','That’s not a good thing, Vin.'],['v','Let me have it.']],
      [['v','I didn’t even do nothin’. That’s what they’re mad about, probably.']],
      [['v','I tried to say sorry, but they were so loud.'],['t','Next time say it LOUDER!']],
      [['v','That’s the most exercise I had since the last one.']],
      [['t','They got nothin’ on you, Vin! You’re like SMOKE!'],['v','I’m like smoke. Everybody opens a window.']] ] },
    shooed:{ t:[
      [['t','Shoo? SHOO? You know who I AM?'],['v','They know, Tony. That’s why.']],
      [['t','I was leavin’ anyway! I got places to be!'],['v','Name one.']],
      [['t','They waved at me! See that? They’re WAVIN’!'],['v','That’s the other kind of wave.']],
      [['t','I was here FIRST! My people been here since the FISH!']],
      [['t','Nobody shoos Tony. Tony departs.'],['v','You departed sideways.']] ],
      v:[
      [['v','“Shoo.” That’s what it says on my birth certificate.'],['t','It does not.'],['v','It’s smudged.']],
      [['v','They’re right. I’d shoo me.']],
      [['v','They used both hands. Usually I only rate the one.']],
      [['v','I wasn’t gonna stay. I never stay.'],['t','Then why you look so SAD?'],['v','That’s just the feathers.']],
      [['v','I got shooed by better people than that.'],['t','Who?'],['v','My own mother.']] ] },
    // through a flock of pigeons
    flock:{ a:[
      [['t','Comin’ through! VIP! Comin’ through!'],['v','They’re pigeons, Tony. They don’t know what that is.']],
      [['v','Sorry. Sorry, fellas. Sorry.'],['t','Stop apologizin’ to pigeons!'],['v','Somebody should.']],
      [['t','Like bowlin’! You see ’em go? Like BOWLIN’!'],['v','That’s somebody’s family, Tony.']],
      [['v','One of ’em gave me a dirty look.'],['t','Which one?'],['v','They’re all the same one.']],
      [['t','MOVE! What are you, on a UNION BREAK?'],['v','They’re pigeons. It’s always a break.']],
      [['v','They were just standin’ there. Mindin’ their crumbs.'],['t','Now they’re mindin’ ’em UP HERE!']] ] },
    spray:{ a:[
      [['v','That wave took a swing at us.'],['t','It MISSED! They always miss!']],
      [['t','I’m not wet! This is SHINE!'],['v','You’re drippin’, Tony.']],
      [['v','I got some in my mouth. It tastes like everybody.']],
      [['t','HEY! OCEAN! That’s ONE! You get ONE!'],['v','You said that yesterday.']],
      [['t','Refreshin’! That’s what that was! It was REFRESHIN’!'],['v','Your eyes are shut.']],
      [['v','It got me. It always gets me. I think it knows my name.']] ] },
    // ---- the third crash in a little while, and the ones after it: they have been counting (whose crash: t or v; n: which one) ----
    streak:{ t:[
      {n:3, L:[['v','That’s three.'],['t','Who’s countin’?'],['v','Me. I started a tab.']]},
      {n:3, L:[['t','Third time’s the charm.'],['v','That WAS the third time.'],['t','Then the fourth. The fourth is the charm.']]},
      {n:3, L:[['v','You wanna talk about it?'],['t','About what?'],['v','Okay.']]},
      {n:4, L:[['t','I’m testin’ the town. Structurally.'],['v','And?'],['t','It’s holdin’ up better than me.']]},
      {n:4, L:[['v','Four. I’m startin’ to think it’s personal.'],['t','The ground started it.']]},
      {n:4, L:[['t','Don’t say a word.'],['v','I wasn’t gonna.'],['t','You were THINKIN’ a word.']]},
      {n:5, L:[['v','Five. You get a free one at ten.'],['t','A free what?'],['v','Hat. For the lumps.']]},
      {n:5, L:[['t','I meant every one of those.'],['v','That’s the part that worries me.']]},
      {n:5, L:[['v','You know birds are supposed to be GOOD at this.'],['t','Says who?'],['v','Everybody. The whole sky.']]},
      {n:6, L:[['t','Okay. New plan. I walk.'],['v','You fall down walkin’ too.'],['t','Not as FAR, Vin.']]},
      {n:6, L:[['v','I’m outta jokes, Tony.'],['t','Good.'],['v','No, it’s bad. I had a lot.']]},
      {n:6, L:[['t','Vin. Be honest. Is it the sunglasses?'],['v','It’s the everything.']]} ],
      v:[
      {n:3, L:[['v','Three. I’m consistent. Say that for me.'],['t','You’re consistent.'],['v','Thank you.']]},
      {n:3, L:[['t','That’s three, Vin.'],['v','I know. I was there for all of ’em.']]},
      {n:3, L:[['v','Third time. I’m beginnin’ to see a pattern.'],['t','What pattern?'],['v','Me, and then the floor.']]},
      {n:4, L:[['v','Four. My mother said I’d go far.'],['t','You went down.'],['v','She didn’t say which way.']]},
      {n:4, L:[['t','You okay?'],['v','Define okay.'],['t','Alive.'],['v','Then barely.']]},
      {n:4, L:[['v','I’d like the record to show I tried.'],['t','What record?'],['v','You’re keepin’ one. I can tell.']]},
      {n:5, L:[['v','Five. At this point it’s a hobby.'],['t','Get a better hobby.'],['v','I tried stamps. No thumbs.']]},
      {n:5, L:[['t','Vin, you’re embarrassin’ me in front of the whole city.'],['v','The city’s seen worse.'],['t','Name one.'],['v','You. Tuesday.']]},
      {n:5, L:[['v','Maybe I’m not a bird. Maybe I’m a rock with feathers.'],['t','A rock would’ve landed that.']]},
      {n:6, L:[['v','I’m gonna lie here a minute.'],['t','Take your time.'],['v','I’m gonna lie here a year.']]},
      {n:6, L:[['t','Six!'],['v','Don’t count ’em, Tony.'],['t','Somebody’s gotta. For the insurance.']]},
      {n:6, L:[['v','You go on without me.'],['t','We’re not goin’ anywhere.'],['v','Then stay without me.']]} ] },
    // past counting: a word, now and then, and mostly none
    numb:{ t:[
      [['t','Nothin’. I got nothin’.']],
      [['v','I’m not even lookin’ anymore.']],
      [['t','Same as the last one. Put it on my tab.']],
      [['v','Mm.']] ],
      v:[
      [['v','Yep.']],
      [['t','I didn’t see it. I’m choosin’ not to.']],
      [['v','That one I’m not gonna explain.']],
      [['t','Vin.'],['v','I know.']] ] },
    // ---- somebody shooed Vinny, scolded him for flying into them, or came after him: Tony has his back, to a fault
    //      (the steward, 2026-12-27). He says it to them; Vinny is the one who knows who was in the wrong ----
    backup:{ v:[
      [['t','HEY! You shoo him, you shoo ME, pal!'],['v','Tony. I flew into the guy’s head.'],['t','And the head was in the WAY!']],
      [['t','You got a problem with my partner? You got a problem with ME!'],['v','Tony, you weigh two pounds.'],['t','Two pounds of PROBLEM, Vin!']],
      [['t','Nobody waves a hand at Vinny Corvo! NOBODY!'],['v','Everybody does, Tony. It’s fine.'],['t','It is NOT fine!']],
      [['t','I know where you sit! I know your whole TOWEL!'],['v','Tony. Let it go.'],['t','I’m just sayin’. Nice towel. Be a shame.']],
      [['t','You apologize to the crow! Right now!'],['v','I’ll apologize. I’m sorry, everybody.'],['t','Not YOU, Vin!']],
      [['t','That’s my best friend you’re swingin’ at!'],['v','I’m your only friend.'],['t','So I can’t afford to lose ya!']],
      [['t','One more word to him and I do somethin’ on your hat!'],['v','That’s your whole plan? The hat?'],['t','It’s a classic, Vin.']],
      [['t','You want a piece of him, you go through me!'],['v','They could go around you, Tony. You’re a seagull.'],['t','Then I’ll CIRCLE!']],
      [['t','Say you’re sorry! He’s SENSITIVE!'],['v','I’m not sensitive.'],['t','He’s VERY sensitive!']],
      [['t','Remember this face! This face remembers YOU!'],['v','All seagulls got the same face, Tony.'],['t','That’s what makes us dangerous.']],
      [['t','Vin, you want I should handle this? Say the word.'],['v','The word is no.'],['t','That ain’t the word.']],
      [['t','Touch one feather on him. ONE. See what happens.'],['v','What happens?'],['t','I ain’t decided. But it’s BAD.']],
      [['t','He’s with me! Anybody got somethin’ to say, say it to the gull!'],['v','They’re not sayin’ anything, Tony. They’re eatin’.'],['t','Smart. They’re scared.']],
      [['t','You’re lucky he’s the nice one!'],['v','I’m not that nice.'],['t','He’s VERY nice! And I’m NOT!']] ] },
    // ---- Vinny comes down hard and fast and lands it, as a crow does ----
    stick:{ v:[
      [['t','How do you DO that?'],['v','I don’t know. I get scared and my feet handle it.']],
      [['v','Huh. Stuck it.'],['t','Show-off.'],['v','It was an accident. I was aimin’ for worse.']],
      [['t','Ten! Ten outta ten!'],['v','Don’t.'],['t','From the Jersey judge, a TEN!']],
      [['v','That’s the one thing I’m good at. Stoppin’.'],['t','It’s a skill, Vin.'],['v','It’s my whole personality.']],
      [['t','I coulda done that.'],['v','Sure.'],['t','I CHOOSE not to.']],
      [['v','Feet first. It’s the only thing my father taught me.'],['t','What’d he say?'],['v','“Feet first, Vincent.” Then he left.']],
      [['t','You don’t even slow down!'],['v','I slow down. Right at the end. All at once.']],
      [['v','Nobody clap. It makes me nervous and then I fall off.']] ] },
    // ---- Tony goes into the sea from a height, as a gull does, or ducks under from the top, and comes up with something ----
    plunge:{ t:[
      [['t','THAT is a gull, Vin! Didja see the entry? No splash!'],['v','There was a splash.'],['t','A SMALL splash!']],
      [['t','Got one! Fresh! You want half?'],['v','It’s lookin’ at me, Tony.'],['t','So look back!']],
      [['t','Down, grab, up. Like a professional.'],['v','You came up backwards.'],['t','That’s the advanced way.']],
      [['t','The sea’s my office, Vin. I’m very big down there.'],['v','Who knows you down there?'],['t','Fish. Mostly the ones I ate.']],
      [['v','How’s the water?'],['t','Like a bath! A cold, salty, terrible bath. Get in!'],['v','I’m good.']],
      [['t','You ever see a crow do that? No. ’Cause you can’t.'],['v','I can’t. I got other qualities.'],['t','Name two.'],['v','I’m dry.']],
      [['t','In the water, Vin, I’m a different bird.'],['v','A better one?'],['t','A WETTER one. Which is better.']],
      [['v','You were under a long time.'],['t','You were worried!'],['v','I was countin’. It’s different.']] ] },
    // he went under and came up with nothing
    nofish:{ t:[
      [['t','They saw me comin’. Word gets around down there.'],['v','You got a reputation with fish?'],['t','A BAD one. The best kind.']],
      [['t','Nothin’. The sea’s closed.'],['v','It’s the sea, Tony. It don’t close.'],['t','Then they’re hidin’.']],
      [['t','I was just lookin’. I’m not even hungry.'],['v','Your stomach’s talkin’ louder than you are.']] ] },
    // ---- Vinny sets down where no gull could: on somebody's head, and they let him; on a car, a tram or a rolling chair, and rides ----
    onhead:{ v:[
      [['t','Vin. You’re on a person.'],['v','I know. Don’t make it weird.']],
      [['v','Nice up here. Warm. Smells like shampoo.'],['t','Get down, you’ll get attached.']],
      [['t','How come they let YOU sit there?'],['v','I got a trustworthy weight.']],
      [['v','They didn’t even flinch. I think we’re engaged.'],['t','That’s not how it works, Vin.'],['v','It’s the furthest I ever got.']],
      [['t','You look like a hat.'],['v','I feel like a hat. It’s not bad. Hats got purpose.']],
      [['v','I can see everything from here. It’s all people’s heads.'],['t','So pick a better one!'],['v','I like this one. It’s steady.']],
      [['t','What if they walk off with ya?'],['v','Then I live there now. I’ve had worse landlords.']] ] },
    onride:{ v:[
      [['v','I’m ridin’. Look at me. I’m a passenger.'],['t','You got wings, Vin!'],['v','And now I got wheels too.']],
      [['t','Where’s it goin’?'],['v','Don’t know. That’s the beauty of it.']],
      [['v','No fare, no ticket, no questions. I should’ve done this years ago.'],['t','You’re a stowaway.'],['v','I’m an ornament. There’s a difference.']],
      [['t','That ain’t a perch, Vin.'],['v','It is now. I got low standards and good feet.']],
      [['v','You can land on anything if you don’t think about it.'],['t','That your secret?'],['v','That’s my secret for everything.']],
      [['t','I couldn’t land on that.'],['v','You could. Once.']] ] },
    // ---- Tony comes in fast on a rail or a lamp, and keeps it, just ----
    teeter:{ t:[
      [['t','Whoa. Whoa! I got it. I got it. Nobody breathe.'],['v','I’m breathin’, Tony.'],['t','VIN!']],
      [['t','It’s narrow! Who makes a rail this narrow?'],['v','It’s a rail, Tony. That’s the width they come in.']],
      [['t','Stuck it. Mostly. The wobble’s part of it.']],
      [['t','You do it with the little feet. I got a full-size foot, Vin.'],['v','You got a full-size everything.']] ] },
    // something seen for the first time (by the sight's own name in the book of sights)
    sight:{
      lucy:[['t','It’s LUCY! Look at her! She’s still an ELEPHANT!'],['v','Same tin. Same door in the leg. She’s the only one who never changed for nobody.']],
      nlucy:[['t','Lucy! They blew up everything else, and they kept the ELEPHANT!'],['v','She’s hollow, and people love her. There’s hope.']],
      ylucy:[['t','There she is! Lucy! Best-lookin’ thing on this shore! After me!'],['v','She’s a buildin’, Tony.'],['t','A guy can admire a buildin’!']],
      horse:[['t','That horse just jumped off a TOWER!'],['v','Did he want to?'],['t','Nobody asked!'],['v','I know that horse. I AM that horse.']],
      ballroom:[['t','That’s a real band! Real people, dancin’! They’re TOUCHIN’!'],['v','With gloves on. I could live with that.']],
      hipp:[['t','A circus on a pier! Why don’t we have this?'],['v','We got us.']],
      wheel:[['t','Get on the wheel, Vin! It goes up!'],['v','And then it goes down. I know how it ends.']],
      carousel:[['v','Round and round, and nobody gets nowhere.'],['t','It’s a RIDE, Vin.'],['v','That’s what I told my ma.']],
      ncarousel:[['v','Still goin’ round. Nobody told it.']],
      sultana:[['t','Look at the domes! REAL ones! Before they put the lights on!'],['v','They’re not even sellin’ anything. They’re just up there.']],
      marigold:[['t','Vin. That’s my DOME. That’s my HOUSE, Vin. It ain’t even OLD yet.'],['v','So go sit on it.'],['t','Gimme a minute.']],
      pelican:[['t','I’m gonna stand on top of that thing. Everybody’ll see me.'],['v','That’s a long way to fall in front of people.']],
      gull:[['t','It’s the GULL, Vin! Before the mirrors! It’s like findin’ your ma’s weddin’ picture!'],['v','She looks happy.']],
      chair:[['t','A guy pushes you, and you SIT there! In a CHAIR! This is how I should be livin’!'],['v','You’d make me push.']],
      trolley:[['v','Everybody’s hangin’ off the side of that thing.'],['t','And nobody’s suin’ nobody! What a town!']],
      theatre:[['t','They got a theater just for pictures! It’s got a CEILING! With angels!'],['v','Ours has a sticky floor.']],
      liner:[['v','They dress up to get on a boat.'],['t','They dress up to get on a BENCH, Vin.']],
      rum:[['t','What’re they carryin’ in the dark like that?'],['v','Boxes.'],['t','What’s IN ’em?'],['v','Nobody carries soup like that, Tony.']],
      ngull:[['t','The Gull! It was RIGHT HERE! They blew it UP, Vin!'],['v','It’s a nice lot.'],['t','It’s a LOT, Vin!'],['v','I said it was nice.']],
      nheron:[['t','The Heron’s CLOSED? It was open YESTERDAY!'],['v','“Back soon.” I say that too, when I leave places.']],
      nlease:[['v','For lease. For lease. For lease.'],['t','You could read somethin’ else.'],['v','There is nothin’ else.']],
      nempty:[['v','Grass where the houses were.'],['t','It’s OPEN SPACE! People pay for open space!'],['v','Not here.']],
      nosprey:[['t','They were gonna build a TOWER here! The billboard’s still UP!'],['v','I had plans. I didn’t even get a billboard.']],
      nsultana:[['t','They took the DOMES off! Who takes the domes OFF?'],['v','It’s got guitars now.'],['t','I can’t LIVE in a guitar, Vin.']],
      npelican:[['v','The Pelican. Still standin’.'],['t','What’s its secret?'],['v','Nobody got around to it.']],
      nstatue:[['t','A pelican! In BRONZE! When do I get one?'],['v','When you hold still.']],
      nscreen:[['v','That screen’s been talkin’ all day, and nobody’s listenin’.'],['t','I know. It’s like watchin’ you.']],
      nwheel:[['t','They put lights on it! Every color! That’s class!'],['v','It’s cheaper than fixin’ it.']],
      nchair:[['t','They still got the chairs! See? Some things last!'],['v','It’s the same chair.']],
      nshops:[['v','They had a horse on this pier once, and a band. Now they got sandals.']],
      ysultana:[['t','Look at it! Gold! Domes! ELEPHANTS! It’s a PALACE, Vin!'],['v','It’s very shy.']],
      ygull:[['t','It’s all MIRRORS! Everywhere I look, it’s ME!'],['v','That’s how they get you.']],
      ybus:[['v','They come in on a bus with a roll of quarters.'],['t','And they go home rich!'],['v','They go home, Tony.']],
      yback:[['v','One block back, and it’s boards on the windows.'],['t','Look at the front, Vin! The FRONT!'],['v','Somebody should look at the back.']],
      yplane:[['t','They wrote it in the SKY! That’s how you advertise!']],
      perch:[['t','Best seat in the house. Everybody can see me from here.'],['v','That’s one way to look at it.']] } };

  // ---------- THE ROAD: WHAT HAPPENS TO THEM, IN ORDER (g_road.js) ----------
  // 1987, a pipe that goes one way; the winter of early 2027; Ray and his dumpster; 1927, and some friends; a trunk; 1929, the
  // top and the crash, and a broker's safe; 1932, and an organ pipe; and home. (…In: said on the way in, the first time)
  const ROAD_SAY={
    pipeIn:[['t','It’s dark. I’m not scared. YOU’RE scared.'],['v','I’m always scared. I just don’t advertise.']],
    // (1987, out to the Lady and back: g7b_road roadFarTick)
    // (2027, by the car with the bass on: the waltz, as somebody has it now. Then home, with it in his head)
    beat1:[['t','You hear that? It’s comin’ outta the car. The whole car is a speaker!'],['v','It’s a waltz. Somebody put a waltz on top of an earthquake.'],['t','It’s three beats, Vin. No, four. ...It’s both. How’s it both?'],['v','I don’t know. My feet like it. I didn’t ask ’em.'],['t','I’m takin’ it with me. Boom, boom-boom. That’s mine now.'],['v','You can’t steal a song, Tony.'],['t','I’m not stealin’ it. I’m rememberin’ it. Loud.']],
    beatHome:[['t','Boom, boom-boom. ...Boom.'],['v','You’re still doin’ it.'],['t','Nobody around here’s got this, Vin. Just us. That’s a gold mine!'],['v','You can’t even hum it right. How you gonna sell it?']],
    lady1:[['t','A lady who talks bird. You know what that is, Vin? That’s inside information.'],['v','It’s a lady. With bread.'],['t','Inside. Information.']],
    lady2:[['v','No neon. No nothin’. Just grass.'],['t','It’s too quiet. Where’s the yellin’?'],['v','I kinda like it.'],['t','Don’t get comfortable. We’re city birds.']],
    lady3:[['t','Trees. Real ones. Who’s runnin’ this place?'],['v','Nobody. I think that’s the point.']],
    lady4:[['t','It’s a when. What’s that mean, it’s a when?'],['v','It means we’re goin’ in a pipe, Tony.'],['t','A WHEN. I’m gonna think about that the whole way home.'],['v','Think quiet.']],
    lady5:[['v','There’s the town. From out here it almost looks like it’s doin’ okay.'],['t','That’s ours, Vin. Someday. All of it.'],['v','You said that about the pier.'],['t','The pier’s included!']],
    pipeShut:[['t','Where’s the pipe? The pipe’s SHUT!'],['v','It says “one way.”'],['t','It says that NOW!']],
    pipeKick:[['t','It’s shut! Who shuts a PIPE?'],['v','I’ve had doors closed on me. Never plumbin’.']],
    walk1:[['t','Everybody’s starin’ at him.'],['v','No. They’re lookin’ past him. That’s the problem.'],['t','...I’m gonna walk next to him.'],['v','Yeah. Me too.']],
    walk2:[['t','Where’s he takin’ us?'],['v','Someplace that opens. That’s more than anybody else offered.']],
    dumpIn:[['t','I’m in a DUMPSTER, Vin. With this HAIR.'],['v','I been here before. Emotionally.']],
    pal1:[['t','We know a GUY, Vin! We know a guy in this town!'],['v','Don’t get attached.'],['t','I’m attached!']],
    pal2:[['v','That’s two people who like us.'],['t','That’s a RECORD!']],
    trunk0:[['t','What’s Augie keep in the BIG trunk?'],['v','It’s locked. So, his feelin’s.']],
    trunkLit:[['v','You hear knockin’?'],['t','It’s up on the Pelican’s ROOF!'],['v','Nobody ever knocks from the inside for a good reason.']],
    trunkIn:[['t','We’re goin’ in a SUITCASE, Vin!'],['v','It’s the closest I’ll ever get to a vacation.']],
    trunkShut:[['t','It locked! It LOCKED behind us!'],['v','They all do. I’m startin’ to take it personal.']],
    // 1929: the season turns; the safe, one date at a time; and the year that begins again
    safe0:[['t','It’s a big fat SAFE, Vin! Just SITTIN’ here!'],['v','It wants three numbers.'],['t','I know THREE numbers!'],['v','In the right order, Tony.']],
    safeClick1:[['v','Nine, three. Somethin’ clicked.'],['t','That’s the day we GOT here!'],['v','So it wants dates.']],
    safeClick2:[['v','Ten, twenty-nine. It clicked again.'],['t','That was the BAD day!'],['v','The best one, the worst one. One more to go.'],['t','What comes after the WORST one?'],['v','The last one.']],
    safeOpen:[['v','Eleven, thirteen.'],['t','It OPENED! It’s... EMPTY! Who locks up EMPTY?'],['v','It’s not empty. It hums.']],
    safeWait:[['t','Come ON! OPEN! I’m a very important BIRD!'],['v','It wants a date we haven’t been to yet.'],['t','So what do we do?'],['v','We wait. It’s my best event.']],
    safeIn:[['t','Is there AIR in here?'],['v','Nobody ever locked me up anyplace this nice.']],
    safeShut:[['t','It’s RUSTED shut! We were just IN there!'],['v','Three years, Tony. I’d rust too.']],
    home29:[['t','Everybody’s BROKE! What do we do now?'],['v','The broker put his safe out for sale.'],['t','What’s IN it?'],['v','He can’t remember the numbers.']],
    // the market: wiped out; the machine that knows; a block of their own, and a block sold
    wiped:[ [['t','Where’d it GO? It was RIGHT THERE!'],['v','It was the broker’s. We were just holdin’ it.']],
      [['t','I wanna speak to whoever’s in CHARGE of down!'],['v','I know him. We go back.']],
      [['v','We borrowed money to lose it faster.'],['t','That’s called LEVERAGE, Vin!'],['v','That’s what I said.']] ],
    lookUp:[['t','It just TELLS you? Every DAY of it? For FREE?'],['v','September third. October twenty-ninth. July eighth, ’32.'],['t','Write that DOWN!'],['v','With what? I’m a crow.'],['t','Then REMEMBER it!'],['v','I remember every bad day there ever was. It’s what I got instead of friends.']],
    block:[['t','That’s FOUR! That’s the whole BLOCK! We got a BLOCK, Vin!'],['v','What do we do with it?'],['t','NOTHIN’! That’s the BEAUTY of it!'],['v','I been trainin’ for this.']],
    blocks:[ [['t','ANOTHER one! We’re gonna run outta TOWN!'],['v','That’s usually when they run us out of it.']],
      [['v','All four. The last one cried a little.'],['t','The LADY?'],['v','Me.']],
      [['t','Four lots, side by side by side by SIDE!'],['v','In Monopoly, this is where people stop talkin’ to you.']] ],
    town:[['t','That’s ALL of ’em, Vin! Every STREET! It’s OURS! The whole TOWN!'],['v','I figured we’d get arrested first.'],['t','Two birds and eleven BUCKS!'],['v','Now it’s our problem when it floods.']],
    sold:[ [['t','Did you see that CHECK? It had a COMMA in it! It had TWO!'],['v','I never been in a room with a comma before.']],
      [['v','They’re gonna put a casino on it.'],['t','And we’re gonna put a POOL on it! On what we GOT!'],['v','We’re birds, Tony. It’s a bath.']] ],
    // the land office at home, before they have ever met his father
    wal0:[['t','You hear that? He’s got a FATHER who talks to birds!'],['v','Everybody’s got one crazy relative. I’m yours.']],
    // the two bad days, as they happen: whether they had read the date or not
    crash29:[['t','What’s everybody RUNNIN’ for? Is it FREE?'],['v','It’s the stocks, Tony. This is the day. I never knew which one it was.']],
    crash29k:[['t','It’s TODAY, Vin! This is the BAD one! Look at their FACES!'],['v','I knew the date. It don’t help. Knowin’ never helps.']],
    crash87:[['t','The board’s BROKE, Vin! It says down FIVE HUNDRED!'],['v','It’s not the board that’s broke.'],['t','It’s happenin’ AGAIN? Didn’t they READ about it?'],['v','Nobody reads that part.']],
    crash87k:[['t','Five hundred and EIGHT! Just like the glass SAID!'],['v','I hate it when I’m right. It happens so rarely, and it’s always this.']],
    fall29:[['t','Where’d everybody GO? It was BEACH weather YESTERDAY!'],['v','It’s October. Here it comes.']],
    fall87:[['t','Who took my UMBRELLAS?'],['v','Season’s over. It’s just us and the buses.']],
    again29:[['t','It’s WARM again! It’s SEPTEMBER! We already DID September!'],['v','So we get another try at it.'],['t','NOBODY gets another try at it!'],['v','We came out of a suitcase, Tony.']],
    again87:[['t','It’s AUGUST again! They put the summer BACK!'],['v','So nobody crashed yet.'],['t','Then what are we STANDIN’ here for?']],
    home1:[['t','So how do we get HOME from here?'],['v','The trunk’s shut. There’s no pipe. There’s no Ray.'],['t','So there’s another one! There’s ALWAYS another one!']],
    home2:[['t','Who knows about the holes? Who ALWAYS knows about the holes?'],['v','The lady with the bread.'],['t','She’s gotta be here! She’s ALWAYS here!']],
    home3:[['v','Big. Square. One note.'],['t','That’s my UNCLE.'],['v','They’re still puttin’ somethin’ in that hall, Tony. Somethin’ with pipes.']],
    organLit:[['t','It SANG! I made it SING! Did you SEE that?'],['v','It smells like your head in there.'],['t','That’s HOME, Vin! That’s HAIR SPRAY!']],
    organIn:[['v','After you, A-flat.'],['t','If I come out a TROMBONE, I’m suin’ somebody.']],
    booth:[['t','MONEY! Vin! We’re in a box of flyin’ MONEY!'],['v','Read one, Tony.'],['t','“Two for one. Prime rib.”'],['v','...We’re home.']],
    loop:[['v','So it goes around. The pipe, the dumpster, the trunk, the safe, the big whistle, and home.'],['t','It’s a SUBWAY! It’s a subway for TIME!'],['v','And it only goes the one way. Like every train I ever missed.']] };

  // What Augie Gazza has to say about his big trunk (g9c_ways.js): why he never opens it; and two years later
  // ---------- THE PHONES ----------
  // What two birds from 1987 make of everybody looking at their hand (the steward, 2026-12-23: they "should be a little more
  // surprised about the differences between times and especially the cell phones"). In 2027, one after the other, each when there is
  // somebody with a phone close by; the last one stays with them (phoneTick, g_events.js)
  const PHONES=[
    [['t','Vin. VIN! What’s everybody LOOKIN’ at?'],['v','Their hands.'],['t','What’s WRONG with their hands?'],['v','They’re glowin’, Tony. Everybody’s hand is glowin’.']],
    [['t','I got it! It’s a CALCULATOR! They’re all doin’ their TAXES!'],['v','That one’s laughin’. It’s not taxes.']],
    [['v','It’s a television. In his hand. There’s a ballgame on it.'],['t','Where’s the ANTENNA? Where’s the PLUG? Where’s the REST of it?']],
    [['t','She’s talkin’ to it! And it’s talkin’ BACK!'],['v','It listened to her. The whole time.'],['t','Nobody’s EVER done that for me!']],
    [['v','Tony. It’s a telephone.'],['t','Get OUTTA here! A phone’s the size of a SHOE!'],['v','So somebody shrunk the shoe.'],['t','It’s a phone, and a TV, and a CAMERA? What’s left? Does it make SOUP?']],
    [['v','Three people on one bench. Nobody’s said a word.'],['t','Did they have a FIGHT?'],['v','I think that’s them hangin’ out.']],
    [['t','He asked it where the bathroom is, and it TOLD him! It knows where the BATHROOM is!'],['v','I been here my whole life, and nobody asks me.']],
    [['t','I seen us in it! We’re IN there, Vin! We’re on TELEVISION!'],['v','Somebody put a little hat on me.'],['t','It says four hundred people LIKE us! WHO? I wanna MEET ’em!']],
    [['t','He walked right into a POLE! He was lookin’ at it, and he walked right into a POLE!'],['v','And he said sorry. To the pole.']],
    [['v','Everybody in the whole world’s in that thing.'],['t','So who’s HERE?'],['v','...You and me, Tony.']] ];

  // ---------- THE PRICE BOARD: what Crumb has to say, whichever Crumb it is ----------   (g9f_market.js)
  const MKT_SAY={
    '1927':{ hello:['Step up, step up! The averages, lots, the moon! Cash only.','A gull with a dollar. I’ve had worse clients.'], idle:['Up again! It’s up again!','Everybody’s in the market, friends. My barber’s in the market.','Land! They’re not making any more of it. Well, they are, but it’s marsh.'],
      buy:['Sold! You’re a capitalist.','A fine slice. It only goes up.'], buyDown:['A dip! Dips are for smart birds.'], sellUp:['Selling? Now? It’s only going higher!'], sellDown:['Out already? Cold feet, eh?'], land:['Sign here. A footprint is fine.','A lot of your own! Some of it’s even dry.'] },
    bm:{ hello:['Come in, come in! Everybody’s coming in!','A bird with a dollar! I can make that three.'], idle:['A new high! Again! I’ve stopped looking down.','My barber’s on margin. My barber’s barber’s on margin.','Sell? Nobody’s sold a thing since Easter.'],
      buy:['You’re in! Don’t look down.','Smart bird. It only goes the one way.'], buyDown:['A little breather. Healthy! Very healthy.'], sellUp:['Selling? At the top? How would you know it’s the top?'], sellDown:['You’re leaving the party, my friend.'], land:['Land! How old-fashioned. I like it.'],
      margin:['A third from you, two thirds from me. What could happen?','Borrow! It’s practically patriotic.'], short:['You’re betting it goes DOWN? Today? I’ll take that bet all day long.'], shortWin:['You were right. Don’t tell anybody you know me.'] },
    '1929':{ hello:['Cash? You’ve got actual cash? Come in, come in.','Don’t ask me where the bottom is. I’ve called it four times.'], idle:['The ticker’s behind again.','Margin call for a Mr. Crumb. Oh. That’s me.','I’d sell you the pencil, but I’ve sold the pencil.'],
      buy:['A buyer! Somebody write this down!','You’re buying? On purpose?'], buyDown:['You’re buying? On purpose?','A buyer! Somebody write this down!'], sellUp:['You made money? This week? Don’t say it so loud.'], sellDown:['That’s what everybody said on Tuesday.'], land:['He’ll take it. He’d take a ham.'],
      margin:['You want to borrow? This week? Sure. What’s left to lose?'], short:['Down? You and everybody else.'], shortWin:['You bet against the whole country, and you won. Take your money and walk. Don’t run.'] },
    '1932':{ hello:['Apple? A nickel. A share of the averages? About eight of those.','I used to have a door, you know.'], idle:['Apples! Averages! Both going soft!','I still chalk it up. Somebody ought to.','A man offered me a button for one. I took it.'],
      buy:['You’re buying. At the bottom. Nobody’s done that all year.','That’s my first sale since May.'], buyDown:['You’re buying. At the bottom. Nobody’s done that all year.'], sellUp:['A profit! I’d forgotten what they look like.'], sellDown:['That’s the last one out. Get the lights.'], land:['The city thanks you. The city’s broke.','Sign here. No, there’s nobody behind you.'], block:['The whole block? All of it? ...I need to sit down on my safe.'] },
    '1987':{ hello:['Crumb Discount, can you hold? Hey. Birds. What have you got?','My grandfather started this place. He lost it, too.'], idle:['Buy! No, sell! No, buy! Who is this?','Land, baby. It’s all about the land.','I’ve got a guy who wants the whole block.'],
      buy:['Done. You’re in. Love the beak.','Good for you. Very aggressive.'], buyDown:['Buying the dip. I love it.'], sellUp:['Beautiful. That’s a lobster dinner. That’s a boat.'], sellDown:['Ouch. We don’t talk about that one.'], land:['Nobody’s selling, pal. Everybody’s waiting for a casino.'], block:['A whole block. A whole BLOCK. Hold my calls!'],
      margin:['Half down, half from me. My mother’s doing it.','On margin? Attaboy. Everybody’s on margin.'], short:['Short? In this market? Brave little guy.'], shortWin:['You went short. In this. Who ARE you?'] },
    any:{ limit:['Five thousand’s the house limit, my friend. My own mother gets five thousand.','That’s all of your money I’m allowed to hold. It’s a rule. I made it this morning.'], broke:['That won’t cover it, friend.','Come back with a little more of the green stuff.'], early:['This paper’s dated later than today. I’m not touching that.','Somebody’s pulling my leg. It isn’t that year yet.'], none:['You’ve nothing of that to sell, friend.'], wiped:['That’s the margin, friends. That’s all she wrote.','The market called. You weren’t home.'], no:['Not this year, friend. Nobody’s lending.'] } };

  const AUG_TALK={
    trunk:[['augie','That one? I don’t open that one. I put a ham sandwich in there Tuesday.'],['me','aug1'],['augie','An hour later, it comes out. Wrapped in a newspaper. September, 1929.'],['augie','And the ham was two years old.'],['mate','aug2'],['augie','It only goes the one way. Who am I gonna sell that to? It’s all yours, fellas.']],
    back:[['augie','There yous are! Two YEARS! I put a sandwich in there every Sunday!'],['me','aug3'],['augie','Yous picked some week. Everybody’s rich! The shoeshine kid’s rich! I’m runnin’ outta people to feel sorry for.']] };

  // the first time through a door: the lighthouse, Lucy, the Sultana's lobby (g9_inside.js); and a pawnbroker who wants old things
  const ROOM_SAY={
    lh:{now:['t','Two hundred and twenty-eight steps, Vin! ...We’re birds. Why are we walkin’?'], old:['v','Two hundred and twenty-eight steps. I got wings, and I’m still tired.']},
    lucy:{now:['v','We’re inside an elephant. I’ve been in worse places. I’ve been in better ones, too. Not many.'], old:['t','We’re INSIDE an elephant, Vin! Don’t make her laugh!']},
    sultana:{now:['t','Slot machines! In the LOBBY! They let you lose before you even check IN!'], old:['v','Swanky. Wipe your feet, Tony. Wipe everythin’.']},
    pawn:{now:['v','Old, she says. I been feelin’ old all day. What do I get?'], old:['t','She don’t want YOU, Vin.']},
    arcade:{now:['v','Half of ’em are dead, and the other half are talkin’ to each other.'], old:['t','A whole picture show in a CAN, Vin! For a PENNY!'], 1987:['t','LISTEN to it, Vin! It sounds like the inside of my HEAD!']} };

  // What the two people of the road say (g7b_road.js): Dottie, who feeds the birds and is in every year in the same hat; and
  // Ray, who held the door of the Sultana Palace in 1987 and sleeps rough by 2027, and talks about doors. People walk past
  // both of them, and both of them are right. 'dot', 'ray', and 'ry' (Ray in 1987) speak; ['me','dot1'] is what the bird you
  // fly answers and ['mate','dot2'] the other (BIRD_STORY); 'do' is something that happens. A list of lists: one of them.
  const ROAD_TALK={
    // 1987: the bread, and the tunnel under the boards
    dotCall:[['dot','You two! With the hair! You want bread, or you want to stand there?']],
    // (1987, the Lady: her pigeons at the rail, with no bread these three days; the Deacon, who fishes the meadows back of town;
    //  and the Lady at her own gate, where the pines begin. To the birds she is the one who knows; people see a crazy bird lady)
    pgnCall:[['pga','Three days! Three days and no bread!'],['pgb','Ask them. Go on. They get around.']],
    pgnTell:[['pga','You two. You get around. You seen the Lady?'],['me','lady1'],
      ['pgb','The Lady! Stands right here. With the bread. Three days she’s not come.'],['pga','Gerald’s not eating. Look at him.'],['mate','lady2'],
      ['pgb','She talks bird. Not AT birds. Bird.'],['pga','You ask her a thing, she knows it. Where the fish went. Who’s got your spot on the rail.'],
      ['pgb','She knows a way out of this town. She told Gerald. Gerald didn’t go.'],['me','lady3'],
      ['pga','We don’t leave the boards. Ask the Deacon. Tall, white, stands in the meadows back of town like he’s in church.'],['do','heard'],['mate','lady4']],
    pgnStill:[[['pga','The Deacon! In the meadows! Back of town!'],['pgb','And tell her about the bread!']],[['pgb','Tall. White. Doesn’t blink. You can’t miss him.'],['pga','Gerald missed him. Twice.']]],
    pgnThu:[['pga','Well? You saw her? What did she say?'],['me','lady5'],['pgb','Thursday! Gerald! THURSDAY!']],
    deaCall:[['dea','Slowly. Slowly. You’ll frighten the minnows.']],
    deaMeet:[['dea','You’ve come about the Lady. Everything that lands here has come about the Lady.'],['me','dea1'],
      ['dea','She talks bird. Not pigeon. Not gull. Bird. She told me where the fish were.'],['dea','Under the bridge. Where I wasn’t looking. Eleven years I’d stood here.'],['mate','dea2'],
      ['dea','One question each. That’s the custom. Don’t waste it on the weather.'],['dea','People drive past her gate with the windows up. We go in a line. Even the geese. The geese!'],['me','dea3'],
      ['dea','Over the meadows, the way my bill points. Keep on till the pines begin. A tin roof, with every bird in the county on it.'],['do','guide'],['mate','dea4']],
    deaStill:[[['dea','Still here? The way my bill points. I don’t wave. It’s vulgar.']],[['dea','The pines. A tin roof. Go on. I’m working.'],['me','dea5']]],
    deaBack:[['dea','She answered? She always answers. It’s never the question you asked.'],['me','dea6']],
    deaIdle:['Slowly.','There. No. A leaf.','I am fishing. It only looks like standing.','Patience is hunger with manners.','Eleven years. You get a feel for a spot.'],
    dotMeet:[['dot','You two look hungry. Everybody’s hungry. Nobody says it.'],['do','bread'],['me','dot1'],
      ['dot','You came about money. Somebody always comes about money.'],['mate','dot12'],['dot','It’s not a where, hon. It’s a when.'],['me','dot13'],
      ['dot','I got this loaf down the tunnel. Six dollars! For one loaf! And it’s got seeds in it!'],['mate','dot2'],['dot','Back in town. Under the boards, where it hums. An old pipe. It goes someplace cold.'],['me','dot3'],
      ['dot','They say I’m crazy. They walk right past it to buy a pretzel. So who’s crazy?'],['mate','dot4'],['dot','It’s the one way, mind. You go in, you don’t come back out the same hole. And wipe your feet.'],['do','told'],['me','dot5'],
      ['dot','And tell Gerald Thursday. He used to be a banker. He likes a date.']],
    dotIdleFar:['One question each. That’s the custom, not the law.','The owl was first. Then you. Then the geese.','Let the township write. I can’t read without my glasses anyhow.','Bread! It’s bread! What do you want, a menu?','Not you. You had some.'],
    dotStill:[[['dot','Still here? The tunnel won’t come to you.']],[['dot','How old am I? Depends which pipe.']],[['dot','The pigeons won’t go in. Smart. They’ve got it good here.']],[['dot','Eat! You’re skin and feathers.'],['do','bread'],['me','dot7']]],
    dotBack:[['dot','So? Was it cold? I told you it was cold.'],['me','dot6']],
    dotIdle:['Gerald. GERALD. We talked about this.','Bread! It’s bread! What do you want, a menu?','Not you. You had some.','One at a time. You’re not at the casino.'],
    dotIdle87:['You see that hair? You could land on it.'],
    // 1987: Cora, off till eight, who does to them what they do to everybody (g_cora.js)
    coraCall:'Don’t swoop. I’m not eating anything.',
    coraMeet:[['cora','A gull and a crow. That’s new. Which one of you is the brains?'],['me','cor1'],['cora','I carry drinks at the Sultana. Nights. After that, two birds talking is nothing.'],['mate','cor2'],
      ['cora','I’ve got a guy at table nine who thinks he’s winning.'],['me','cor3'],['cora','You’re the loud one. You talk big so nobody asks. And you, you let him. It saves you the trouble.'],['mate','cor4'],
      ['cora','Relax. I do it all night. It’s how I get tips.'],['me','cor5']],
    coraStill:[[['cora','Everybody goes home Labor Day. That’s when the water gets good. Don’t tell anybody.'],['me','cor7']],
      [['cora','I was twelve when they blew up the big hotel. My mother had cleaned every room in it. People clapped.'],['me','cor6']],
      [['cora','They offered my father good money for the house. He held out for more. Now it’s the only house on the block. And I mean the only one.'],['mate','cor8']],
      [['cora','I wanted to ride the diving horse. My mother said over her dead body. Then the horse retired.'],['me','cor9']]],
    coraIdle:['Twenty minutes. That’s all I want. Twenty minutes with no bells.','The water’s warmer than the air. And look at them all, going home.','I can still hear the slots. I’m on a beach, and I can hear the slots.','If my feet could talk, I’d have to slap them.','Shift starts at eight. Don’t look at me like that.'],
    // the winter of 2027
    dotNow:[['dot','Don’t stand there. Keep moving, or you’ll stick.'],['me','dot8'],['dot','Six dollars a loaf! You see? You SEE?'],['do','bread'],['dot','You want out? Ask the fellow who talks about doors. Nobody else does.']],
    // 1927; 1929, before and after; 1932
    dot27:[['dot','Nine cents a loaf! Look at it! You could cry!'],['me','dot9'],['dot','They don’t slice it yet. Nobody’s perfect.'],['do','bread'],['dot','You think you found the only hole in town?'],['dot','There’s more pipes than the one. You have to know people first. It’s that kind of a town.']],
    dotbm:[['dot','Nine cents a loaf, and they pay with a ten and walk away. They don’t want the change!'],['do','bread'],['me','dot9'],['dot','Everybody’s got a tip. Gerald’s got a tip. Copper.'],['dot','That broker’s got a safe like a battleship. Three days in it. The best one, the worst one, and the one when it’s over. He’ll forget. They always do.']],
    dot29:[['dot','You see? I told Gerald. Gerald was all in copper.'],['do','bread'],['me','dot9'],['dot','That safe on the boards. The best day, the worst day, and the day it’s over. You stick around for the last one.']],
    dot32:[['dot','Seven cents a loaf. It’s the seven cents that’s gone.'],['do','bread'],['me','dot9'],['dot','You’ve got the look. Homesick. It’s in the feathers.'],['me','dot10'],['dot','The way home’s big, and it’s square, and it’s got one note in it. That’s all I know. I only go for the bread.'],['do','clue']],
    dot32b:[['dot','Still here? Big, and square, and one note. Listen for it.']],
    // the man who made the big pipe (1932): Mr. Vogel, who hears everything as a note
    emilCall:[['emil','You there! With the wings! Come here once!']],
    emilMeet:[['emil','Ah. A gull. That is an A-flat. And the crow, he is a rusty hinge.'],['me','emi1'],['emil','You like my pipe? Thirty-two feet. Sugar pine. One note, so low you hear it in the stomach.'],['emil','It is for the new organ, in the hall. The biggest there ever was. If they still have money Friday.'],['mate','emi2'],
      ['emil','Now? Nothing. A pipe with no wind is a box.'],['emil','But at night, she hums. By herself! And out of her comes a smell. Like varnish. And coconuts. And shrimp.'],['me','emi3'],['emil','Wind. That is all she wants. A little wind, at the mouth. But where do I get wind?'],['mate','emi4'],['do','wind']],
    emilIdle:['Somebody pushes on that pipe, I hear it in Philadelphia.','That wave was a B. The next one, also a B.','No wind, no music. No money, no wind.'],
    emilStill:[[['emil','Wind, my friends. She only wants wind.']],[['emil','Flap, flap! You have two each. What are they for?']]],
    emilSang:[['emil','Three years I wait to hear her. And who plays her? A gull.'],['me','emi5'],['emil','A little flat. But she sang.']],
    // Ray in 2027
    rayCall:[['ray','Shut the door behind you! You’re letting the eighties out!']],
    rayCall2:[['ray','You two. You came out of the pipe. I saw you.']],
    rayMeet:[['ray','You came out of the pipe. Nineteen eighty-seven, by the hair.'],['me','ray1'],['ray','Everybody thinks I talk to myself. I’m talking about the doors. Nobody listens to the part about the doors.'],['mate','ray2'],
      ['ray','That pipe only goes the one way. I used to work a door. I know a one-way door when I see one.'],['me','ray3'],['ray','The Sultana Palace. White gloves. I held it open for everybody. I held it for two birds once.'],['mate','ray4'],
      ['ray','You haven’t aged a day. I did it for the both of you.'],['me','ray5'],['ray','They took down the domes. Then they took down the door. A man can’t hold a door that isn’t there.'],
      ['ray','So I went looking for others. There’s one behind the old Heron. It smells, but it opens.'],['mate','ray6'],['ray','Someplace everybody’s happy. I can’t fit. I tried. You two, you’d fit.'],['ray','Come on. Stay close. And don’t mind the looks. You get used to the looks.'],['do','walk']],
    rayWalk:[['ray','Keep up. I’m sixty-eight, and I’ve got one good shoe.']],
    rayWalk2:[['ray','People see a man talking to birds. They never see the birds talking back.']],
    rayWait:[[['ray','I’ll wait. I’m good at waiting. It was the job.']],[['ray','This way, fellas. No rush. There’s been no rush since 2014.']]],
    rayThere:[['ray','There she is.'],['me','ray7'],['ray','Everybody says that. Then they walk away, and they never see it glow.'],['do','lid'],['ray','Gentlemen. Watch your step.'],['mate','ray8'],['me','ray9'],['ray','Somebody’s got to hold the door. Go on. Tell them Ray sent you.'],['do','open']],
    rayOpen:[[['ray','Door’s open, fellas. It’s always open, if I’m here.']],[['ray','Go on in. I’ve got it.']]],
    rayBack:[['ray','You came back. Nobody comes back. How was it?'],['me','ray10'],['ray','I knew it. I could hear the band through the lid.']],
    // Ray in 1987, twenty-eight and in white gloves
    ryMeet:[['ry','Welcome to the Sultana Palace, gentlemen.'],['me','ray11'],['ry','No birds inside. That’s the rule. But nobody said a thing about shrimp.'],['mate','ray12'],['ry','I’ve held a lot of doors, and I never let one slam.']],
    ryKnow:[['ry','Everything all right, gentlemen? You look like you’ve seen a ghost.'],['me','ray13'],['mate','ray14'],['ry','I’ll keep an eye out for you, then. It’s what I do.']],
    ryIdle:['Good afternoon. Watch your step.','Welcome in. Mind the bird.','No bread lady at the rail this week. Folks walk wide of her. She never once walked wide of me.'] };

  // ---------- A NEW YEAR, AND NOBODY TELLS THEM ----------
  // They crawl out of a hole and do not know where they are, let alone when. What they see sets them guessing, and guessing
  // wrong; three or four things in, one of them reads a date, and only then does the game say the year (g_events.js: finding).
  // see: what has to be in sight.
  const FIND={
    now:{ first:[['t','Okay. We’re out. Same beach. Big... Vin? VIN! Where’d the SUMMER go?'],['v','Tony. I can see my breath.'],['t','It was AUGUST! A MINUTE ago! I was SWEATIN’!'],['v','What’s this white stuff?'],['t','It’s SAND! It’s cold, wet... it’s SNOW! Who put SNOW on my BEACH?']],
      clues:[
        {see:'crowd', L:[['t','They’re all lookin’ at their hands, Vin.'],['v','They got little lit-up things in ’em.'],['t','What’s WRONG with ’em? Is it CATCHIN’?']]},
        {see:'deck', L:[['v','Every other store’s empty.'],['t','It was PACKED! I couldn’t get a FRY in there YESTERDAY!'],['v','They’re not redecoratin’, Tony.']]},
        {see:'high', L:[['t','Where’s the Gull? Vin! Where’s the GULL? It was right THERE!'],['v','That’s a parkin’ lot.'],['t','So where’d they PARK it?']]},
        {see:'beach', L:[['v','There’s nobody on the beach.'],['t','It’s a strike! The sunbathers are on STRIKE!']]},
        {see:'town', L:[['v','Somebody took the houses.'],['t','Nobody takes HOUSES, Vin!'],['v','Then where are they?']]},
        {see:'car', L:[['t','Look at these CARS! They all look like the same SNEAKER!'],['v','And nobody’s honkin’. Somethin’s wrong with this place.']]},
        {see:'any', L:[['t','Everybody’s in a hood. It’s a whole town of boxers.'],['v','They look like they lost.']]} ],
      read:[['v','Tony. There’s a date on that poster.'],['t','Twenty... twenty-seven? That’s a room number.'],['v','It’s the YEAR, Tony.'],['t','There’s a TWO in front of it! Years start with a NINETEEN!'],['v','I’m seventy-four. I just turned seventy-four, on a boardwalk.'],['t','VIN! THE BREAD LADY WAS RIGHT!']],
      after:[ [['t','FORTY years! It’s the FUTURE! Where’s the good part?'],['v','I think this is it.'],['t','Where’s the flyin’ CARS, Vin?'],['v','I’d settle for “open.”']],
        [['v','We leave for five minutes, and the whole town looks like me.'],['t','I was gonna be a big shot here!'],['v','There’s still time. There’s nothin’ BUT time.']],
        [['t','So it didn’t last. All that gold.'],['v','I said that. I said it yesterday.'],['t','That was forty years ago, Vin.'],['v','I’m always early.']] ] },
    '1927':{ first:[['t','I smell like a DUMPSTER.'],['v','You always... Tony. It’s warm out.'],['t','The SUMMER’S back! Who put the summer BACK?'],['v','Why’s everybody in a hat?'],['t','Why’s everybody SMILIN’? Vin, I don’t LIKE it!']],
      clues:[
        {see:'car', L:[['t','Look at that car! It’s got WOODEN WHEELS!'],['v','It’s a car show.'],['t','That’s it! Car show! I KNEW it was a car show!']]},
        {see:'crowd', L:[['v','Look at their faces. They’re smilin’.'],['t','What’s wrong with ’em?'],['v','I think they’re happy.'],['t','In PUBLIC?']]},
        {see:'deck', L:[['t','Vin! Hot dogs! A NICKEL!'],['v','What’s wrong with ’em?'],['t','I could be a rich man here!']]},
        {see:'high', L:[['t','Where’s the casinos?'],['v','They took them, too.'],['t','But it looks GOOD! How’s it look GOOD?']]},
        {see:'beach', L:[['v','That guy’s swimmin’ in a sweater.'],['t','He’s got a BELT on, Vin. In the OCEAN.']]},
        {see:'town', L:[['t','Vin! The DOMES! They put the domes BACK!'],['v','In one day?'],['t','They can’t fix a POTHOLE in one day!']]},
        {see:'any', L:[['t','There’s a dime! There’s ANOTHER dime! Who’s droppin’ these?'],['v','Don’t touch ’em. It’s a trap.'],['t','It’s a dime, Vin!'],['v','That’s how they start.']]} ],
      read:[['v','Tony. Look at the date on that newspaper.'],['t','Nineteen twenty-seven. So it’s a typo.'],['v','It’s on all of ’em, Tony.'],['t','My MOTHER’S not born! Vin! My mother’s not BORN! Who’s gonna yell at me?'],['t','RAY WAS RIGHT! Everybody’s right but US!']],
      after:[ [['t','Nobody knows me here! I could be ANYBODY! I could be a big shot!'],['v','I don’t get born for thirty years. Best news I had all week.']],
        [['v','So this is what it was like. When it was good.'],['t','It’s beautiful, Vin. I’m gonna be sick.']],
        [['t','We should make FRIENDS here. Get connected.'],['v','I’ll wait in the car.'],['t','We don’t HAVE a car!']] ] },
    '1929':{ first:[['t','Same TRUNK! Same ROOF! It didn’t WORK, Vin!'],['v','Somethin’s different. Everybody’s got a newspaper.'],['t','Everybody’s got a nicer HAT!']],
      clues:[
        {see:'crowd', L:[['t','Look at these people! Everybody’s RICH!'],['v','Nobody’s lookin’ at the ocean. They’re lookin’ at the numbers.']]},
        {see:'deck', L:[['v','The shoeshine kid just told that guy what to buy.'],['t','So?'],['v','So he wrote it down.']]},
        {see:'high', L:[['t','Look at that big hall! That wasn’t THERE! It’s brand-new! It’s still SHINY!'],['v','Give it time.']]},
        {see:'beach', L:[['t','The water’s PERFECT! I could LIVE here!'],['v','You said that about the last one.']]},
        {see:'any', L:[['v','That guy put down thirty cents for a dollar’s worth of stock.'],['t','That’s GENIUS!'],['v','That’s a guy on a ladder.']]} ],
      read:[['v','September third, 1929. It’s right there on the paper.'],['t','Twenty-NINE! Is that the good one or the BAD one?'],['v','It’s the good one. The bad one’s next month.'],['t','So TODAY we’re rich?'],['v','Today everybody’s rich.']],
      after:[ {k:'-tops', L:[['t','We know how it ENDS, Vin! Nobody ELSE knows! We could clean UP!'],['v','I know there’s a crash. I don’t know the day. I wasn’t listenin’ in that part.']]},
        {k:'tops', L:[['t','We know the DAY, Vin! We read it on the GLASS! TODAY’S the top!'],['v','And October twenty-ninth’s the bad one. I been carryin’ it around like a stone.'],['t','We’re GENIUSES! We’re geniuses who can READ!']]},
        [['v','It’s like watchin’ a guy walk backwards off a roof. And he’s braggin’.'],['t','So do we TELL him?'],['v','He’d sell me a ladder.']] ] },
    '1932':{ first:[['t','I got RUST on me! I got rust in my HAIR!'],['v','It’s warm. It’s quiet.'],['t','Where’s the MUSIC? There was always MUSIC!']],
      clues:[
        {see:'crowd', L:[['v','Same hats. Same coats. More holes.'],['t','Nobody’s buyin’ NOTHIN’! They’re just WALKIN’!']]},
        {see:'deck', L:[['t','“To let.” “To let.” “To let.” Who’s this TOLET guy? He owns the whole STREET!'],['v','It’s two words, Tony.']]},
        {see:'high', L:[['t','They finished the tower! It’s GORGEOUS!'],['v','Count the rooms with a light on.'],['t','...Four.']]},
        {see:'beach', L:[['t','The beach is PACKED! They’re all on VACATION!'],['v','They’re not on vacation. They’re just not at work.']]},
        {see:'any', L:[['t','That man’s sellin’ apples off a SAFE!'],['v','That’s the broker, Tony.'],['t','...That’s the BROKER?']]} ],
      read:[['v','July eighth, 1932.'],['t','What’s it say about the STOCKS?'],['v','Forty-one.'],['t','Forty-one WHAT? It was three EIGHTY-one!'],['v','It was a lot of things.']],
      after:[ [['v','So this is the bottom.'],['t','How do you KNOW?'],['v','I been here. I recognize the carpet.']],
        [['t','Vin! They’re sellin’ whole STREETS! For NOTHIN’!'],['v','Nobody’s got nothin’.'],['t','WE got somethin’!']],
        [['v','Everybody who said buy is sellin’ apples.'],['t','So we do the OPPOSITE of everybody!'],['v','That’s how I got here.']] ] } };
  // down a pipe they have not been down (what is chalked over it is all they have to go on), or one they know
  const PIPE_SAY={ dark:{g:['This one hums louder. I like it. I’m scared of it, but I like it.','Smell that? That’s... I don’t know what that is. Let’s GO!'],v:['No sign on it. That’s how you know it’s for me.','Could be anything down there. Could be worse. Could be us.']},
    '1927':{g:['Back to the hats! They love me there!'],v:['The nickel one. I can almost afford it.']}, '1929':{g:['The rich one! Everybody’s a millionaire till Halloween!'],v:['The top. It’s a long way down from there. I brought a scarf.']}, '1932':{g:['The bottom! Everything’s on SALE!'],v:['The bottom. I know the neighborhood.']},
    '1987':{g:['HOME! Hair spray and shrimp cocktail! Let’s GO!'],v:['Home. The loud one. Bring earplugs.']}, now:{g:['The COLD one? Why would I go back to the COLD one?'],v:['The one that looks like me. Fine.']} };

  // ---------- WHAT PEOPLE SAY WHEN A BIRD HITS A WALL OR THE GROUND ----------   (by nature, as below; k: a child)
  const SAWIT={
    0:['Ooh! That’s gotta hurt.','Did that bird just miss the whole ground?','I’ve seen better landings.','Is it dead? ...No, it’s talking.'],
    1:['Seven yards short, and no signal.','That is not how it’s done.'], 2:['Oh! Oh, the poor thing! Is it all right?','Somebody get it a pillow!'], 3:['Well, that’s embarrassing.','And in front of everybody, too.'],
    4:['I know exactly how that feels.','Beautiful, in a way.'], 5:['He pulled up too late. By about a second.','Interesting. It flattened.'], 6:['I knew it! I knew one of them was going to come down!','That’s it. We’re going inside.'],
    7:['Ha! Again! From higher up!','Ten out of ten!'], 8:['Walk it off, bird!','Ha! The wall won!'], 9:['Hm. He’ll be fine.','Down he goes.'], k:['He went splat!','Mama, the birdie’s flat!'] };

  // ---------- WHAT PEOPLE SAY WHEN A BIRD BOUNCES OFF THEM ----------
  // By their nature (g_mind.js), 0 for anybody; k: a child. The tags are the engine's: 27 (and 1929 too), 29, 87, nw, md.
  const BONK={
    0:['Did a bird just bounce off me?','It bounced! Did you see it bounce?','What is it stuffed with, air?','27|Is it raining gulls now?','29|First the market, now this.','87|Whoa! Bird! Bird!','nw|I just got bonked by a bird.','That’s going to be a hard one to explain.'],
    1:['It did not say excuse me.','Keep to the right! The RIGHT!','There is a whole sky, bird. Use it.','27|Well! In my day birds looked where they were going.'],
    2:['Oh! Oh, sweetheart! Did I hurt you with my stomach?','Are you all right? You’re so light! Are you eating?','I’m sorry! I was just standing here!'],
    3:['Did anybody see that? Good.','I’ve had softer meetings.','87|My hair! That took a whole can!','nw|Did that get on video? Tell me that got on video.'],
    4:['At last. Somebody ran into me.','It’s like being hit by a sad little pillow.','You felt it too, didn’t you?'],
    5:['About a pound. Mostly feathers.','Fascinating. Almost no mass at all.','So that’s what happens.'],
    6:['I’m hit! I’m HIT! ...Was that a pillow?','That’s how it starts! That’s how it STARTS!','It’s got my scent now. It knows my scent.'],
    7:['Ha! Do it again! Do it AGAIN!','Best thing that’s happened to me all day!','I got bonked! Everybody, I got bonked!'],
    8:['Is that all you’ve got?','You weigh NOTHING! Come back when you eat something!','Bounce off somebody your own size!'],
    9:['Oof. ...Soft.','Mm? Did somebody knock?','Bless you.'],
    k:['Again! Again!','It bounced off my daddy!','Boing!'] };

  // ---------- WHAT PEOPLE SAY WHEN A BIRD COMES OUT OF A DIVE INTO THEM ----------
  // "it should crank their personality types' surprise, confusement, bafflement, daze, and subsequent reactions to an extreme state" (the
  // steward, 28 December 2026). By their nature again (g_mind.js), 0 for anybody. hit: as it strikes; daze: sitting there; after: on their feet, and
  // as far as their nature goes; again: the same bird comes near once more; saw: who stood by; help: who runs to them; old: an old one, who staggers and stays up.
  const SLAM={
    hit:{ 0:['WHAT WAS THAT?','WHOA!','OOF! MY BACKSIDE!','LOOK OUT! ...Too late.','27,bm,29,32|GREAT SCOTT!','87|MAYDAY! MAYDAY!','nw|OH MY GOD! A BIRD!'],
      1:['HOW DARE YOU!','OUTRAGEOUS!','That is NOT ALLOWED!','I was STANDING here!'],
      2:['OH! OH, SWEETHEART!','OH, you POOR THING!','LOOK OUT, honey! LOOK OUT!'],
      3:['NOT THE HAIR!','NOT THE FACE!','NOT IN FRONT OF PEOPLE!'],
      4:['AT LAST!','OH! THE TRAGEDY!','So THIS is how it ends!'],
      5:['FASCINATING!','THAT’S TOO FAST!','IMPOSSIBLE!'],
      6:['IT’S HAPPENING!','I KNEW IT!','HELP! HELP! HELP!','TAKE COVER!'],
      7:['YES! WHAT WAS THAT?','HERE WE GO!','WOW!'],
      8:['WHO DID THAT?','OH, THAT’S IT!','WHO WANTS IT?'],
      9:['Oh. Down we go.','Well, that’s new.','Hup. There I go.'] },
    // (said with a bird over the eyes)
    daze:{ 0:['Who turned the town around?','How many birds is that? I count nine.','What year is it?','I can hear the ocean. In my teeth.','My name is... don’t tell me. Don’t tell me.','29|Is it the market? Did the market hit me?','Mother? Is it time for school?','Why is everybody so tall?'],
      1:['There were rules. What were the rules?','I had a list. Where is my list?','Everything is crooked. Somebody straighten the ocean.','Is this the left side? I always keep to the right.','Who put the ground there? That is not where it goes.'],
      2:['Is everybody all right? Has everybody eaten?','I’m fine, dear. Who’s fine? Are you fine?','Somebody’s hurt. I can feel it. Oh. It’s me.','Don’t get up, I’ll get it. What am I getting?','You look pale, darling. Oh, you’re the sky.'],
      3:['And I’d like to thank... who would I like to thank?','Did I win? It feels like I won.','I meant to sit down. I sit down like this all the time.','There are two of you. Both of you: how do I look?','I had a meeting with the floor. It went very well.'],
      4:['So this is the bottom. It’s softer than I imagined.','I can see my whole childhood. It’s mostly wallpaper.','Everything’s gone blue. It was always blue. Nobody listens.','Is that music? Is it for me?','Leave me here. Plant something over me. Something purple.'],
      5:['Sixty miles an hour. No. Sixty birds an hour. No.','Two pounds. Times the speed. Carry the one. Ow.','The ground is rotating. I always suspected it.','I have forgotten my own address. How interesting.','Seven, nine, {bird}, eleven.'],
      6:['Did we lose? Who were we fighting?','Is it over? Don’t tell me. Is it over?','I said this would happen. I said it to my eggs this morning.','Count everybody. One. Where’s the other one?','Nobody move me. Where are my legs? Oh. There they are.'],
      7:['Are we there yet? Where’s there? Let’s go there.','Two oceans! They put in another ocean!','Who wants to go again? Both my hands are up.','I can taste colors. Orange is the best one.','Is it my birthday? It’s everybody’s birthday.'],
      8:['Who hit me? Was it the bench? I’ll fight the bench.','Come here, all four of you.','I’m not down. The ground came up.','Hold my coat. Where’s my coat? Hold me.','I could take it. I’m taking it sitting down.'],
      9:['It’s nice down here. Quiet.','I was going to sit down anyway.','Somebody turned the sky on. It’s very good.','Five more minutes.','Is it Sunday? It feels like Sunday.'] },
    after:{ 1:['RIGHT! I want your NAME! Your name, your number, and your MOTHER!','NEVER! In ALL my life! Have I been SAT DOWN! By a {bird}!','There is a RIGHT way to fly and THAT WAS NOT IT! Do it AGAIN! PROPERLY!','I am writing a LETTER! To the MAYOR! To the NAVY! To whoever RUNS the SKY!','That is FOURTEEN violations! I COUNTED! On the way DOWN!','27,bm,29,32|In MY day a bird KNOCKED before it came in!','md|This is a CITIZEN’S ARREST! Hold STILL! HOLD STILL!'],
      2:['WHERE IS IT? Is it HURT? Somebody get that bird a BLANKET! And SOUP!','Don’t you worry about ME! I’ve got another HIP! How’s your little BEAK?','Come HERE! You need a HUG! You need a hug RIGHT NOW!','It’s MY fault! I was in your WAY! I’m always in everybody’s WAY!','I FORGIVE YOU! Do you HEAR me? I FORGIVE YOU!','Who HURT you, sweetheart, that you’d fly like THAT?'],
      3:['I MEANT to do that! That was on PURPOSE! Ask ANYBODY!','NOBODY saw that! YOU! You didn’t SEE that!','FASTEST sit-down in the whole TOWN! That’s a RECORD! Write that DOWN!','I’ve been hit by BIGGER birds! By BETTER birds! By birds with CONNECTIONS!','Didn’t I go down WELL? Tell me I went down WELL!','nw|Tell me you GOT that! How many VIEWS? HOW MANY VIEWS?','87|Do you know what this HAIR costs? Do you KNOW?'],
      4:['TELL them! Tell them ALL I was STRUCK DOWN! In my PRIME! By BEAUTY!','NOBODY has ever been hit like THIS! NOBODY! This is MY pain!','It came out of the SKY! Like LOVE! And it HURT! Like LOVE!','I shall never WALK again! ...I’m walking. I shall never walk HAPPILY again!','I’m going to write a POEM about this! A LONG one! And you’re ALL going to HEAR it!','DON’T help me up! I was BORN to lie here!'],
      5:['Do it AGAIN! I wasn’t TIMING it! I need a SECOND READING!','TWO POUNDS! At SIXTY MILES AN HOUR! Do you know what that MAKES me? ALIVE!','Get me a PENCIL! Somebody! A PENCIL! Before I FORGET how much it HURT!','EVERYTHING I know about birds is WRONG! EVERYTHING!','That contradicts NEWTON! Somebody tell NEWTON!','I FLEW! For half a SECOND! I have DATA!'],
      6:['RUN! RUN! They’ve gone for the PEOPLE! They’ve gone for the PEOPLE!','That was the FIRST one! They send ONE first! EVERYBODY INSIDE!','I TOLD you! I told EVERYBODY! NOBODY listens to me about BIRDS!','The sky isn’t SAFE! The SKY! ISN’T! SAFE!','It KNEW me! I SAW it! In its EYES!','27,bm,29,32|Call the COAST GUARD! Call my SISTER!','Tell my FAMILY I was RIGHT!'],
      7:['AGAIN! AGAIN! From HIGHER UP! Hit me AGAIN!','BEST! DAY! EVER! Did you SEE me? I FLEW!','They should CHARGE for that! I’d pay a DOLLAR! I’d pay TWO!','EVERYBODY line UP! You’ve GOT to try this!','I saw STARS! In the DAYTIME! For FREE!','COME BACK! Get a RUNNING START this time!'],
      8:['COME BACK HERE! I’ll PLUCK you! I’ll pluck you and I’ll WEAR you!','You want a FIGHT? You’ve GOT a fight! Get DOWN here!','NOBODY! Puts ME! On my BACKSIDE! NOBODY!','I’m going to find out where you LIVE! It’s a TREE! I’ll CHOP IT DOWN!','You and ME, bird! RIGHT NOW! NO WINGS!','THAT’S how you hit somebody! I RESPECT it! Now COME HERE!'],
      9:['I’m not getting up again. This is where I live now.','Most exciting thing that ever happened to me. I’d like it not to happen again.','No, no, it’s all right. I wasn’t using that hip.','Bird, if you needed to come through, you only had to say.','I’m VERY upset. ...There. That’s over.','I have been CALM! For FORTY YEARS! And I am DONE! ...No. No, it passed.'] },
    again:{ 1:['YOU. Stay on your side of the sky.','{Bird}! I see you! I have WITNESSES!','Not one INCH closer. I have a ruler.'],
      2:['There you are! Do you feel better now? You seemed upset.','Slowly this time, sweetheart. Slowly.','I saved you some bread. Please don’t hit me.'],
      3:['I’m standing sideways this time. It’s more flattering.','Knees bent! Look at these knees! I’m READY!','Not today, bird. I have a thing at four.'],
      4:['You came back. They never come back.','We have a history now, you and I.','I still feel it. Here. And here. And in the hip.'],
      5:['Stay at that height. Thank you. That is a good height.','I’ve worked it out. A foot to the left and you’d have missed.','Once is an accident. Twice would be data.'],
      6:['IT’S BACK! IT’S BACK! IT’S BACK!','Not me! Take THEM! They’re BIGGER!','I see you! I see you seeing me!'],
      7:['It’s YOU! Do me! Do my FRIEND! Do my friend FIRST!','My favorite bird! Same as before, please!','I’m ready! I’ve been STRETCHING!'],
      8:['Well, well, well. Look who’s BACK.','Try it. Go on. TRY it.','This time I hit FIRST.'],
      9:['Oh, hello. Shall I sit down first?','It’s you. I’ve been lying down to save time.','Go round, if you don’t mind.'] },
    saw:{ 0:['That bird just FLATTENED somebody!','Did you SEE that? Right off their FEET!','Somebody’s down! SOMEBODY’S DOWN!','That’s no bird. That’s a cannonball with feathers.','They went one way and their lunch went the other.','I felt that from HERE.','nw|Tell me somebody got that on video.','27,bm,29,32|Fetch a chair! And a doctor! And a chair for the doctor!','87|Instant replay! I want the instant replay!'],
      k:['They got BONKED!','Do me! Do ME next!','The birdie WON!','Mama, they fell on their bottom!'] },
    help:{ 0:['Don’t move, dear! How many fingers?','Stand back! Give them air!','I’ve got you! I’ve got you. Who are you?','Somebody get some water! Not the OCEAN!','Can you hear me? Blink once for yes!','You’re all right. You’re all right. Are you all right?'] },
    old:{ 0:['Missed me! ...You didn’t miss me.','27,bm,29,32|I’ve been hit by better. In 1898.','87|I’ve been hit by better. In 1944. By a mule.','nw|I’ve been hit by better. In 1969. At a concert.','Not today, bird! I’ve got a cake in the oven!','Ha! Still standing! STILL STANDING!'] } };
