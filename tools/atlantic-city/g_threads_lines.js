  // ---------- CONVERSATIONS: one remark, and what each sort of person says back ----------
  // Every piece is one opening, the answers it gets from the three sorts of listener (A, B, C, as in g_scene_lines.js: the
  // natures 1 6 8, 4 5 9 and 2 3 7, each with voices of its own), and one or more last words for the first speaker. So an answer
  // is always about the thing that was said, and the same opening goes another way with another listener.
  //   tags|the opening     (tags as in g_scene_lines.js; also the sea: calm roll big wild swell gale srf; and a date: d:10-30, or d:10-30+ from then on)
  //   A+|an answer         (+ kindly, - coldly, nothing: in between; m or f if only a man or a woman would say it: A-.f)
  //   >|a last word        (>A only after the answer A)
  // A company says one of these more often than anything else; what has been heard before waits its turn (g_fresh.js).
  //   su: only in a summer (1927, 1987)
  // Nobody and nothing real is named here, bar two or three stars of the day, and nothing is quoted.
  const SC_THREADS=`
nw,A,boards|There used to be a line out that door. Every summer, around the corner.
A|My brother worked that counter for six summers.
B|It still smells like sugar if you stand close.
C+|So open it back up! You and me! Taffy!
>|It would cost more than both our houses.
>B|...It does. Oh, that’s not fair.

nw,B|They finally paved Atlantic Avenue. It’s beautiful.
A-|The street is. Did you see the sidewalk?
B|One thing at a time, I guess.
C+|See? It’s coming back!
>|It’s been coming back since I was born.

nw,C|You can play the same slots on your phone now. The same ones!
A-|Then why did we drive two hours?
B-|That’s the saddest thing I’ve heard all day.
C+|I’m up eleven dollars since the parking lot.
>|I’m down forty. Don’t tell anyone.

nw,A,boards|Every one of those gates is somebody’s whole life, you know.
A|Rent, heat, insurance. Do the math. I did.
B|My cousin locked hers in October. She left a light on.
C+|Some of them open again in May. You’ll see.
>|I hope so. I liked the lady with the fudge.

nw,B|There used to be twenty families in my building. Now it’s four.
A|And the taxes went up, I bet.
B+|At least you know everybody.
C|So you get the good parking spot!
>|I’d trade the spot for the neighbors.

nw,C|My block’s doing fine, by the way. We sweep. We wave.
A+|That’s how you do it. One block at a time.
B|I didn’t know there were blocks like that left.
C+|Invite me! I can wave!
>|People come for the casinos. Nobody ever looks behind them.

C,boards,day|That gull took a whole roll out of that man’s hand. The whole roll!
A-|Somebody ought to write to the city about those birds.
B|Did you see its face, though? Not a trace of guilt.
C+|I’d have paid to see that twice.
>|He’s still holding his hand out. Look at him.

A,boards|My feet have been sore since Tuesday.
A-|It’s those shoes. I told you about those shoes.
B+|Sit. The ocean isn’t going anywhere.
C|Then take them off! Who’s looking?
>|I’m not taking my shoes off in front of the whole boardwalk.
>B|Five minutes. Then I want to see the other pier.

B,boards|Do you ever pick one person and wonder where they’re going?
A-|To lunch. They’re all going to lunch.
B+|The one in the hat. Meeting someone they shouldn’t.
C+|All the time! I give them names.
>|I like yours better than mine.

C|I’ve decided. I’m going to live here.
A-|With what money?
B|You said that about the mountains.
C+|I’ll take the room next door!
>|Don’t spoil it. I’d just picked out the curtains.

A,cp,kn,pl|You left the window open in the room.
A-|I left it shut. You opened it.
B+|It’s sea air. Let it in.
C|Then the room will smell wonderful.
>|If there’s a bird in there tonight, it’s your bird.

B|I dreamed the whole town was under water, and nobody minded.
A|That’s what comes of eating at ten o’clock.
B+|Was it sad, or was it pretty?
C|Was I in it? What was I wearing?
>|You were selling tickets.
>A|It was only a sandwich.

C|Tell me the truth. Does this hat say something?
A-|It says you paid too much.
B|It says you’re on vacation.
C+|It says good evening from across the street!
>|Good. That’s what I told it to say.

A,+eat|I counted the change. She gave us a dime too much.
A+|Take it back. I won’t sleep otherwise.
B|She’ll never know. But you will.
C|Then dessert is on her!
>|I’m going back. Don’t look at me like that.

C,boards|I waved at someone I didn’t know. They waved back. We talked ten minutes.
A|What did they want?
B+|You make it look so easy.
C+|I love that! Did you get a name?
>|I know about the knee, the son and the operation. No name.

B,bench,rail,beach|If you half close your eyes, it’s all just stripes.
A|Half close your eyes and you’ll walk off the edge.
B+|Sand, then green, then that long blue one.
C|I tried it. I only got sleepy.
>|That’s all a painter does, I suppose. Then he goes and spoils it with people.

A,wd|You told them the story about the boat again.
A-|I tell it because it’s true.
B|They laughed. They always laugh.
C+|It gets better every time! It was a rowboat to start with.
>|It gets longer every time.

C,cp|Do you remember what you said to me the first time we came here?
A|I said the hotel had lost our bags.
B+|I said nothing at all. I couldn’t think of a thing.
C+|I said you had ketchup on your chin.
>|And I married you anyway. Or near enough.

B,cp|You’ve gone quiet.
A-|I’m adding up the bill.
B+|I’m not quiet. I’m happy. It looks the same on me.
C|Me? I’m saving it up. Wait till supper.
>|All right. I just like to know which it is.

A,cp|Were you looking at that one in the blue?
A-|I was looking at the pier behind the blue.
B|I was looking at nothing. I’m good at it.
C|I was looking at the shoes! I want those shoes.
>|Hm. It’s a very interesting pier, I’m sure.

C,pl|You have to help me. I’m supposed to be somewhere else today.
A-|I’m not lying for you again.
B|Where are you supposed to be?
C+|You were with me, you were ill, and I was a saint.
>|If anyone asks, I have a cough.

A,pl,wk|He said he’d pay me back by the first.
A-|The first of what?
B|He means it when he says it. That’s the trouble.
C|Forget it and call it a present. You’ll feel rich.
>|It isn’t the money. No. It’s the money.

B,pl|I wrote the letter. I haven’t sent it.
A+|Good. Read it again in a week.
B+|I’ve got a whole drawer of those.
C-|Send it! What’s the worst that happens?
>|It’s in my pocket. It gets heavier every day.

C,pl|Guess who I saw with who. Go on. Guess.
A-|I don’t want to know. Who?
B|Were they happy, at least?
C+|No! With HIM?
>|Hand in hand, by the taffy. As if it were nothing.

A,kn|You sound just like your mother when you say that.
A-|Somebody has to.
B|I know. I heard it come out of me.
C|Take that back! Take that back right now.
>|She’d have been proud. She’d have corrected the end of it.

C,kn|Remember when you got lost here? You were this high.
A|I wasn’t lost. You were. I stayed where I was.
B+|I remember the policeman’s ice cream.
C|I remember! I’d joined another family. They were lovely.
>|I aged ten years on this very spot.

B,kn|He always stood just there, by the rail, with his hat off.
A+|He’d say the same thing every year. “Well. There it is.”
B+|I looked for him just now. Isn’t that foolish?
C+|He’d be buying us something by now.
>|Well. There it is.

A,wk|Two days of speeches, and nobody has said a thing.
A+|I could have put it on a postcard.
B|I drew a very good horse on my program.
C+|That’s why I sit by the door.
>|There’s a second part tomorrow. It’s called “Questions.”

su,C,wk|The boss is in the water. In the actual water.
A|I didn’t know he had knees.
B|He looks like somebody’s uncle.
C+|Wave! Quick, before he’s important again.
>|I’ll never be able to be afraid of him now.

B,wk|If I didn’t have to go back, I wouldn’t know what to do with myself.
A-|You’d go back. People like us go back.
B+|I’d sit here. I’d be very good at it.
C|I’d know! Ask me. I have a list.
>|I’d last a week. Maybe two.

C,+eat|I’m not hungry. I just want something in my hand.
A-|You said that yesterday, and you ate mine.
B|Something hot, or something cold?
C+|Then we need one each and one to share!
>|If it comes on a stick, I want it.

A,+eat|The soup was cold and the butter was hot.
A-|Did you say something? You should have said something.
B|The bread was good. I’ll remember the bread.
C|The waiter was a dream, though.
>|I left a tip. I don’t know why I left a tip.

B,+eat|There’s nothing better than a bad sandwich by the sea.
A|There’s a good sandwich. That’s better.
B+|It’s the sand. It wants a little sand.
C+|Give me a bite. Oh. You’re right!
>|I had one like this when I was nine. I’ve been looking for it since.

C,boards,!lost|I can guess anybody’s weight. Go on. Try me.
A-|You’ll guess mine and walk home alone.
B|What does the scale over there say about you?
C+|Him! The big one! Two hundred and forty.
>|It’s all in how they lean.

A,boards|Somebody painted this rail and nobody hung a sign.
A-|Typical. Is it on my sleeve?
B|It’s a good green, though.
C|I leaned on it! I’m striped!
>|There ought to be a sign. There ought always to be a sign.

B,dark|The lights come on one string at a time. I always miss the first.
A|It’s a man with a switch. I’ve seen him.
B+|I saw it once. I didn’t tell anybody.
C+|There! No. There! Oh, I missed it too.
>|Tomorrow I’ll watch for it properly.

C,dark|Everybody looks better at this hour. Have you noticed?
A-|It’s because you can’t see them.
B+|It’s the light. It forgives people.
C+|Even you! Especially you.
>|I may never go out in daylight again.

A,dark|Stay on the lit side. I don’t like the look of that street.
A+|I’ve got my hand on my wallet already.
B|It’s only a street. It’s tired, that’s all.
C-|That’s the street with the music!
>|I didn’t say you were wrong. I said stay on the lit side.

B,am|I like it before anybody’s up. It’s like seeing someone asleep.
A|I like it because there’s a bench.
B+|Listen. You can hear the ropes.
C|Is this what morning is? Every day?
>|In an hour it will have its face on.

C,am|I haven’t been to bed. Do I look like I haven’t been to bed?
A-|You look like the bed won.
B|You look like the end of a very good story.
C+|Neither have I! Breakfast!
>|I’ll sleep when it rains.

A,noon,hot|Who comes out at noon? Nobody with any sense comes out at noon.
A|We came out at noon.
B|The shadows have all gone home, look.
C|I do! It’s when the frying starts.
>|I’m going to find a wall and stand behind it.

B,eve|This is the hour I’d keep, if they let you keep one.
A|I’d keep eight in the morning. Things get done.
B+|Just before the lamps. Yes.
C|I’d keep midnight, and I’d want it catered.
>|You can’t. That’s what makes it worth looking at.

A|I was right about the train. I don’t say it to be right.
A-|You say it every time.
B|I know you were. I liked the station.
C|You were right! There. Now buy me something.
>|I only want it noted.

C|I’m going to start being nicer to people. Starting now.
A-|You said that at New Year’s.
B+|You’re nicer than you think.
C+|Me too! I’ll race you!
>|Out of the way, you. Sorry. Starting now.

B|I keep thinking I’ve forgotten something.
A|The stove. Tell me it isn’t the stove.
B+|I always feel that by the sea. I think it’s everything.
C|You’ve forgotten to have fun! There. Found it.
>|It’ll come to me at three in the morning.

A|I said to the man, “Is that your best price?” And he went and got a worse one.
A|Never ask twice. You nod and you walk.
B|He was enjoying himself, I expect.
C+|Send me in! I cry. It works every time.
>|I bought it anyway. Don’t tell anyone what I paid.

C,!lost|I won a prize! I threw three balls and I won a prize!
A|How much did the three balls cost you?
B|What is it? Is it a dog or a pig?
C+|Let me hold it! What’s its name?
>|I’m never letting go of it. It’s hideous.

B|There’s a man on the pier who’s been fishing there all day with no bait.
A|Then he’s a fool.
B+|Then he isn’t fishing. I understand him completely.
C|Did he catch anything?
>|He said it saves an awful lot of trouble.

su,C,sand,day|I’ve got sand in places I didn’t know I had.
A-|That’s why I sit on the bench like a civilized person.
B|You’ll find it in your shoes at Christmas.
C+|Jump up and down! Shake!
>|Half this beach is going home with me.

A,beach,day|They’ve put their blanket on the edge of our blanket.
A-|Say something. Or I will.
B|It’s a big beach. Let them have an inch.
C|Maybe they’re lonely. Offer them a peach.
>|An inch. That’s how it starts.

B,beach|I’ve read the same page four times.
A|You can’t read out here. It’s all glare and shrieking.
B+|Is it a bad book, or a good beach?
C|Skip to the end and tell me who did it!
>|I know this page very well now. It’s about a horse.

su,C,beach,day|Bury me. Go on. Up to the neck.
A-|And when the tide comes in?
B|I’ll do the feet. I like doing the feet.
C+|Somebody take a picture!
>|If a crab comes, I’m trusting you.

A,rail,bench|That fellow has walked past us four times.
A|I counted five. Watch your bag.
B|Maybe he’s forgotten where he was going.
C|Maybe he likes me!
>|There he goes again. Same hat. Same face.

C,rail,bench|Let’s play a game. Honeymoon, or divorce?
A|Those two? Business partners.
B|Neither. They’re still deciding.
C+|Honeymoon! No, wait. Look at how he’s holding the ice cream.
>|He dropped it. She laughed. Honeymoon.

B,rail,bench|Everybody sits facing the water. Nobody ever turns round.
A|What’s behind us? Bills.
B+|I’d like to see all the faces at once, from out there.
C|I turn round! That’s where the food is.
>|If I were the sea, I’d be flattered.

B,town|You go two streets back and you can’t hear it any more.
A|This is where people live. Nobody photographs it.
B+|I like it here. It isn’t trying to sell me anything.
C|Then why are we here? Everything’s back there!
>|Somebody is frying onions. That’s a real town.

A,town|That’s a good porch. Somebody looks after that porch.
A+|You can tell a street by its steps.
B+|Same chair, same cat. Twenty years, I’d bet.
C|Wave! They’re waving. Wave!
>|Paint every other spring. That’s all it takes.

C,town|Somebody’s playing the piano up there. Listen.
A|Somebody’s learning the piano up there.
B+|They always stop at the same place. It’s a hard bar.
C+|I know this one! Come here, give me your hand.
>|There. They got through it!

C,pier|You can see right down between the boards. It’s a long way.
A-|Don’t look. Look at something that’s nailed down.
B|It’s like the floor has a secret.
C+|I dropped a dime once. I still think of it.
>|My stomach went down there and it hasn’t come back.

B,pier|Out here you can look back and see the whole thing. Like a stage.
A|And look at the price of the seats.
B+|It looks like it was put up this morning.
C+|And we’re in it! Take a bow.
>|It’s smaller than it feels when you’re in it.

A,pier|How long do you suppose these legs last, standing in salt?
A|I’d want to see the man who checks them.
B|Longer than us. They don’t worry.
C-|Why would you ask that out HERE?
>|I’m only asking. I’ll walk near the middle, that’s all.

C,big,boards,sand|Look at that one coming! Oh, look at it!
A-|Stand back from the rail, would you?
B|It’s come all that way, just to do that.
C+|Here it comes. Here it comes. Oh!
>|I got wet and I don’t even care.

su,A,big,sand,boards|The guards are calling them all in. Listen to that whistle.
A+|Good. There’s a pull out there that will take your legs.
B|You’d think the sea kept office hours.
C-|And I’d only just got wet!
>|Nobody ever drowned on a bench.

B,calm,sand,boards|Not a wave on it. It looks ironed.
A|Give it a day. It’s only resting.
B+|You can hear the little stones turn over.
C|Good! Then I can float and not get slapped.
>|I could look at it till supper.

C,calm,sand|Today’s the day I learn to float.
A|In water that cold? You first.
B+|You just stop trying. That’s all floating is.
C+|Hold my hands and don’t let go!
>|I’ll know if you let go. I’ll know.

A,roll,sand,boards|Every seventh wave is a big one. I’ve counted.
A-|I counted nine. You skipped two.
B|I always heard it was the ninth.
C+|Then we jump on the seventh!
>|Wait for it. No. The next one.

B,swell,sand,boards|There’s hardly any wind, and look at the size of them.
A|Something’s out there. Something big.
B+|They’ve come a long way from somebody’s bad day.
C+|I don’t care who sent them. They’re gorgeous!
>|It makes you feel small. I don’t mind it.

A,gale,boards|There’s a hurricane out there somewhere, they say.
A-|Then what are we doing on the boardwalk?
B|And this is all we get of it. Long, slow waves.
C|Out there! Let it stay out there.
>|I’m sleeping in my clothes tonight.

C,gale,boards,sand|Out past where you can see, it’s the end of the world. And here, ice cream.
A|It can turn. They turn, you know.
B+|That’s most days, if you think about it.
C+|Then get the big one!
>|It does make it taste better.

C,wild,boards,sand|It’s throwing spray right over the jetty!
A-|And there’s a fool standing on it.
B|It sounds like doors slamming in a big house.
C+|Closer! Let’s go closer!
>|One more and we’ll go in. One more.

B,wild,boards|You can feel it in the boards when one lands.
A-|That’s what worries me.
B+|Like somebody moving furniture downstairs.
C|I thought that was my heart!
>|Put your hand on the rail. There.

A,wild,sand,boards|It’s taken ten feet of the beach since breakfast.
A|And who pays to put it back? We do.
B|It’s only moving it somewhere else.
C|Did it take my towel?
>|Ten feet. I paced it off.

su,A,roll,day,sand|I put one toe in. That’s my swim for the year.
A+|Sensible. I didn’t even take my socks off.
B|It’s cold for a minute. Then you forget there’s anything else.
C-|One toe! We came all this way for one toe?
>|It was a very thorough toe.

C,hot,sand|Is it cold? Don’t lie to me.
A|It’s cold.
B|Only until it isn’t.
C+|It’s like a bath! Get in!
>|I don’t believe you. I’m coming.

B,big,calm,roll,bench,rail,pier|I could tell you what time it is by the sound of that.
A|You could look at your watch.
B+|It gets lower when the tide turns. Have you noticed?
C|What time is it, then? Is it supper?
>|It’s a little after now.

A,fog|I can’t see the pier. There’s a whole pier there.
A|Keep to the rail. One hand on it.
B|Maybe they took it in for the day.
C+|Shout at it! See if it shouts back.
>|It’s there. I can hear it creaking.

B,fog|It’s like being inside a letter nobody’s opened.
A|It’s like being inside a cold wet sock.
B+|Let’s not say anything for a minute.
C|Boo! Did I get you?
>|There goes somebody. And there they’ve gone.

B,rn|Everybody runs from it, and it’s only water.
A-|It’s only water in my shoes.
B+|Look. We have the whole place.
C|My hair isn’t only water!
>|Stay a minute. Hear it on the awnings.

C,rn|We’ve brought the wrong clothes for the whole trip.
A-|I said bring a coat. I said it twice.
B|Wet is wet. We’ll dry.
C+|Then we’ll have to buy the right ones!
>|It was lovely when we packed!

A,rn|My father’s knee knew about this yesterday.
A|Mine too. Better than the newspaper.
B+|What does it say about tomorrow?
C|Ask it about the horses!
>|Clearing by five. The knee says by five.

C,wnd|There goes a hat!
A|Hold on to yours.
B|It looks happier without him.
C+|Run, mister! Run!
>|He’s got it. No. He hasn’t got it.

B,wnd|I like it when it blows. It blows everything out of your head.
A-|It’s blowing sand into mine.
B+|Lean on it. It holds you up.
C|What? I can’t hear you! What?
>|I SAID I LIKE IT.

A,hot|You could fry an egg on these boards.
A|You’d have to pay somebody for the sand in it.
B|There’s a breeze, if you stop talking and wait for it.
C|Don’t say egg. I’m starving.
>|I’m going to go and stand under that awning till Labor Day.

B,hot|I’ve stopped having opinions. It’s too warm.
A|I’ve still got mine. I’m just not standing up for them.
B+|It’s the first day this year I’ve felt my shoulders.
C|Then you won’t mind if I choose where we eat!
>|Ask me again when there’s a breeze.

A,clr,day,sand,boards|You’re going to burn. You’re pink already.
A-|I never burn.
B+|I feel like a loaf of bread. It’s not unpleasant.
C|Pink’s a color! I like a color.
>|Tomorrow you’ll tell me I was right. Through your teeth.

B,gry|It’s a gray day, and nobody told the lights.
A|They charge the same, gray or not.
B+|I like it better. It isn’t showing off.
C|Then we’ll have to be the weather!
>|Look at the water. It’s gone the color of a spoon.

C,gry|Is that a bit of blue? There. No. There.
A-|That’s another cloud.
B|It’s somebody else’s blue. It’s over Delaware.
C+|That counts! Everybody back on the sand!
>|I’m counting it.

old,A|The boy hasn’t written in a month. Not one line.
A-|I’d write to HIM. And I’d use the word “inheritance.”
B|When they’re happy, they forget. It’s when they write that you worry.
C|He’s met a girl. I’d bet you a dollar he’s met a girl.
>|One line. It costs him two cents.

old,C|My sister’s got a machine that washes the clothes by itself. By itself!
A-|And what does your sister do while it washes?
B|What does it sound like? I’d want to know that first.
C+|I want one! What does it cost?
>|She stands there and watches it. She says she can’t help it.

old,B|They were lighting gas lamps here when I was small.
A|And they broke every winter. I don’t miss them.
B+|There was a smell. I’d know it anywhere.
C|When you were small? You must have been very cute.
>|You could see the stars from the boards then.

old,A,m|I’ve worn the same style of collar for twenty years.
A+|A man ought to look finished.
B|Does it hurt?
C|I can tell!
>|It’s not comfortable. It’s not supposed to be comfortable.

old,C,f|My mother says a lady doesn’t whistle.
A+|Your mother’s right.
B|What does she say about humming?
C+|My mother says that too. Louder!
>|I only do it when she isn’t here. She’s never here.

old,B,pl|I’m learning French from a book. I can order a fish.
A|What will you do if they’re out of fish?
B+|Say it. Say the fish.
C+|Take me with you! I’ll carry the book.
>|I practice on the ocean. It hasn’t corrected me yet.

old,A,+eat|Seventy-five cents for a fish dinner! I asked if the fish was famous.
A-|They saw you coming with your watch chain out.
B|With the potatoes?
C|I’d have paid it for the look on your face.
>|It was a good fish. I won’t say famous.

old,C,boards|Let’s sit up in one of those rolling chairs and be looked at.
A-|Pay a man to push me? I’ve got two legs.
B|You see more when somebody else is steering.
C+|Yes! And don’t smile at anybody. Just nod.
>|One hour. We’ll be very grand for one hour.

old,B,bw,pier|There’s a fellow makes a whole castle out of wet sand, and it’s gone by dark.
A-|And people throw good money at him.
B+|He told me he likes the going part best.
C|I threw him a nickel! He gave me a tower.
>|Then he sweeps up and does it again.

old,A,wk|The hotel charged me for a bath I didn’t take.
A-|I’d have gone back up and taken it.
B|Did you think about it? Perhaps that counts.
C|I took two! You must have paid for mine.
>|Forty cents. It’s the principle, and it’s the forty cents.

old,C,dark|I heard there’s a place where you knock twice and ask for Uncle.
A-|I heard there’s a place where they lock you up for it.
B|What do they give you, if you’re his nephew?
C+|Twice fast, or twice slow?
>|Cold tea. That’s what I’ll tell your mother.

old,A,dark|It’s supposed to be a dry country. Look at him.
A-|I’m looking at the policeman looking at him.
B|He’s walking very carefully. It’s almost beautiful.
C|It’s ginger ale! He’s allergic to ginger ale.
>|Dry. I’ve seen drier fish.

old,B|My grandmother came over on a boat for two weeks. She never looked at the sea again.
A|Mine kept the ticket. It’s in the Bible.
B+|Did she ever come down here?
C|Mine danced the whole way, she said!
>|She’d sit in the hotel with her back to the window.

old,C,cp|If we had our own machine we could drive home along the shore.
A|And change a tire in every town.
B|With the top down. And no hurry.
C+|Yellow. It has to be yellow.
>|We’ll put a jar on the shelf. We’ll write “motor” on it.

old,A,town|Everybody’s buying on the installment plan. Even the ironing board.
A-|If I can’t pay for it, I don’t sit on it.
B|You never own it and you never forget it.
C|A dollar down! That’s nearly free!
>|Ask them how it feels in February.

old,B,am|The ice man’s horse knows the whole street. He stops by himself.
A|The horse has more sense than the driver.
B+|He waits longest at the house with the apples.
C|I want to ride him!
>|They’ll put a truck on it one of these days. It won’t know anybody.

old,C|I had my fortune told. I’m going to cross water.
A-|You crossed it on the train. It’s an island.
B|Did she say whether you come back?
C+|What did she say about ME?
>|She said I’d meet somebody tall. Stand up straight.

old,A,f|He’s asked my father. He asked my father before he asked me.
A|That’s how it ought to be done.
B+|And what did you want to say?
C-|The nerve! Is he handsome?
>|My father said, “Take it up with her. I always have to.”

27,C,boards|Everybody’s got their knees out this year. Everybody!
A-|I’ve seen better on a table.
B|Every ten years they discover the leg again.
C+|I roll mine down at the station.
>|Paris says they’re going up again. There isn’t much up left.

27,A|My daughter cut off all her hair. She kept it in a box.
A-|Whose idea was that? Some picture actress.
B|What will she do with the box?
C+|I bet she looks wonderful. Does she look wonderful?
>|She does. I haven’t told her.

27,B|He flew all that way with five sandwiches. I think about the sandwiches.
A|He hardly touched them, I read. That’s a careful man.
B+|I think about the dark part. In the middle.
C+|I’d have eaten all five over New Jersey!
>|And nobody to say “look at that” to.

27,C|I could fly the ocean. You sit down, and you don’t fall asleep.
A-|You fell asleep on the trolley.
B|It’s thirty-three hours with your own thoughts. That’s the brave part.
C+|I’ll go too! Who brings the lunch?
>|I’d want a window that opens.

27,A,m,wk|I’m in the market. Everybody’s in the market. My barber’s in the market.
A|When the barber’s in it, I start counting the scissors.
B|What is it you actually own?
C+|What’s he buying? I’ll have what he’s having!
>|I bought at sixty, and it’s eighty-one. I haven’t done a thing!

27,C,dark,n:ball|My shoes are gone. I danced right through them.
A-|You’ll be paying for that at forty.
B|It’s the slow ones I like. You can hear them breathe.
C+|Take them off! They’re playing it again!
>|One more. Then you can carry me.

27,B,dark|We’ve got a radio at home now. I sit up with it.
A-|All that whistling. I’d send it back.
B+|Late at night I got Chicago. It was snowing there.
C+|What’s on? Is it dance music?
>|My wife says it’s like having a very polite burglar.

27,A,sand|They measured her bathing suit. With a tape measure. On the beach.
A|There’s a rule, and she knew the rule.
B|What an odd job for a man. What does he tell his wife?
C-|I hope she measured him back!
>|They fined the suit. The girl went free.

27,C,sand|I let go of the rope one second, and I came back without my cap.
A-|That’s what the rope is for.
B|Somewhere a fish is very well dressed.
C+|Again! Hold my hand this time.
>|It was a good cap, too. It was yours.

27,A,sand,roll,big|They tell you to hold the rope. Then the rope hits you.
A|Stand to the side of it, not over it.
B|There’s a sermon in that somewhere.
C|I saw it! It was better than the show on the pier.
>|Laugh. I’m striped like a convict.

27,B,gale,boards|They know about the storm from the ships. Imagine being the ship.
A-|I’d sooner imagine being home.
B+|Some boy tapping it out in the dark, with the deck going up and down.
C-|Don’t! I’m eating.
>|I only mean that somebody had to be there.

27,C,n:horse|The girl rides the horse right off the tower. In a bathing suit!
A-|Somebody ought to ask the horse.
B|What do they think about, on the way down?
C+|I’d do it! Would you hold my purse?
>|She waved. Dripping wet, and she waved.

27,A,n:site|Look at the size of that hole. They say it’s to be the biggest hall there is.
A|And we’ll be paying for it when we’re ninety.
B|I like it now. While it could still be anything.
C+|I’ll be at the opening! What do you suppose I’ll wear?
>|You could put the whole of my home town in there. It would improve it.

27,C,cp|Talking pictures, they say! The mouths will move and words will come out.
A-|I go to the pictures for the quiet.
B|Half of them must be worrying about their voices.
C+|I hope they sing!
>|I liked it when I could make up what they said.

29,B,boards|I’ve never seen the boards this empty. You can hear your own feet.
A|There’s a reason. It’s in all the papers.
B+|I like it. I feel like I ought to whisper.
C-|I don’t like it. It’s like a party after the party.
>|Even the gulls look like they’re wondering what they did.

29,A,m|The margin clerk telephoned at breakfast. I let it ring.
A-|You can’t let it ring. It rings louder tomorrow.
B+|Finish the walk. The telephone will be there.
C|Good! Let it think you’re in Florida.
>|I counted. It rang thirty-one times.

29,C|We came down before it happened. We went to bed rich.
A-|You went to bed on paper.
B+|What did you do first, when you heard?
C+|You’re rich in friends! Oh, that’s awful. I’m sorry.
>|The hotel hasn’t asked. We haven’t mentioned it.

29,B|My uncle kept it all in a coffee can. The whole family laughed at him.
A|Nobody’s laughing now. How big is the can?
B+|What did he say when he heard?
C+|Is he married? The uncle.
>|He said, “Pass the potatoes.” That’s all he ever said about it.

29,A,wk|They let four men go from my floor. By telegram.
A-|By telegram! You couldn’t say it to a man’s face?
B|What do the rest of you say to each other now?
C|And they paid for the telegram! That’s the part that gets me.
>|I keep my hat on my desk. So I look like I’m on my way somewhere.

29,C,cp|You can take back the ring. Until things pick up. I mean it.
A|They’d give us half. We’ll keep it.
B+|I’d sooner sell my shoes.
C-|Over my dead body! It took me a year to get you to wear it.
>|I only said it so you’d say that.

29,A,cold,boards|The arcade’s shut, the ride’s shut, and the wind’s open.
A|And the hotel still wants the summer rate.
B+|It’s ours, then. The whole of it.
C|There’s one light on. There! I smell coffee.
>|Come on. It’s warmer on the town side.

29,B,cold,sand,boards|Nobody in the water. Not one.
A|It would stop your heart.
B+|It has the beach to itself. I think it likes it.
C+|I’ll go in if you go in!
>|In August you couldn’t see the sand.

29,A,big,wild,roll,boards|The sea doesn’t know there’s been a crash.
A|It has crashes of its own. One every ten seconds.
B+|That’s why I came down to look at it.
C+|Well, let’s not tell it.
>|No. It just goes on with its business.

29,C|You’d think they’d stop the music. They haven’t stopped the music.
A|They’ve been paid through Saturday.
B|It’s the same tunes. They sound different, that’s all.
C+|Thank heaven! Come on, one time round.
>|Louder, if anything. Have you noticed?

29,B,wk|A man in the lobby was giving away his golf clubs.
A-|I’d want to know who’s giving away the bill.
B|Was he sad? Or was he glad to be rid of them?
C|Are there any left?
>|He kept the putter. He said a man has to have something.

29,A|People say it’s good for us. The people who say it still have cooks.
A+|Moral fibre. I’d like to see him eat it.
B|Every hard thing is good for somebody else.
C|I had enough character last week!
>|Good for us! Like a cold bath in somebody else’s tub.

29,C|I’ve worked it out. If nobody has any money, then nobody’s poor.
A-|Try that on the landlord.
B|It’s nearly right. That’s what’s sad about it.
C+|Then drinks are on nobody!
>|I didn’t say it was finished. I said I’d worked it out.

29,B,n:hall|All that hall, and tonight you could seat the crowd in one row.
A|Forty thousand seats. Somebody’s nephew has the broom.
B+|Stand in the middle and hum. It hums back.
C+|Then we’ll have our pick of the seats!
>|They built it for the good years. They’ll come round again.

29,A,d:10-31|Up twelve per cent yesterday. In one day. I don’t trust it.
A|A thing that falls down the stairs bounces.
B|People heard one kind word, that’s all. They’d been thirsty.
C+|See? What did I tell everybody? It’s over!
>|I’ll believe it when my broker smiles with his eyes.

29,C,d:10-30,d:10-31|Some rich old man says he’s buying. Buying! So it must be all right.
A-|He can afford to be wrong. Can you?
B|It’s kind of him to say so. I wonder who asked him to.
C+|That’s what I said! Who’s got a dime for the telephone?
>|He’s ninety if he’s a day. He’s seen a few of these.

29,B,d:10-31+|They’ve given the clerks a holiday. They were falling asleep in the paper.
A|Three days’ sleep, and they’ll wake up to the same sums.
B+|I hope somebody makes them a proper breakfast.
C|I’d take the holiday and I’d keep going!
>|Boys, most of them. Asleep on the ledgers with their boots on.

29,C,d:10-31,dark|It’s Hallowe’en, and I’ve nothing to go as.
A-|Go as a stockholder. Frighten everybody.
B|I like the ones who only put on a sheet. It’s honest.
C+|Turn your coat inside out! There. You’re a bear.
>|I’ll go as last month. I looked wonderful last month.

29,A,d:10-31,dark|Some child soaped our window. Drew a face on it.
A-|In my day we took the gate off.
B+|Was it a good face?
C|I did that when I was ten! The whole street!
>|It looked like my brother-in-law. I left it.

29,A,d:11-01,d:11-02|The Exchange is shut today, and I slept like a baby.
A|I woke up every two hours and cried. Like a baby.
B+|You could hear it, almost. The not-ringing.
C+|Then shut it for good! We’ll all come here.
>|They ought to try it more often.

29,B,d:11-03+|Nobody talks about it now. You notice? They talk around it.
A|What’s there to say? The figures are the figures.
B+|Like somebody ill in the next room.
C|Good! Let’s talk about hats.
>|“How are you?” “Oh, you know.” And you do.

29,C|The ball team scored ten runs in one inning, and it’s all I want to talk about.
A|I had the other side. Naturally.
B+|Tell me again. Start with the fly ball in the sun.
C+|TEN! I threw my hat on the roof!
>|Three weeks ago. It feels like another country.

md,C|I’m not old. I’m vintage.
A-|Vintage is what they call it when it’s stopped working.
B|You’re a good year. I’ll say that.
C+|We’re collectible!
>|Handle with care. Do not put me near a window.

md,A|I got a splinter. Hundred-something years of boards, and I got the splinter.
A|They’re supposed to sand it. Whose job is that?
B|A little piece of history. In your foot.
C|Hold still! I’ve got tweezers. I’ve got everything in here.
>|I want it saved. I want it in a little bag.

md,B|My grandmother used to come here in gloves.
A|People had standards.
B+|I’ve got a picture. She’s squinting. She’s about my age.
C+|Gloves! In this heat? I love her.
>|She’d stand right here. She’d say, “What happened to everybody’s clothes?”

md,C,+slots|The machine knows me. I walked by, and it lit up.
A-|It lights up for everybody. That’s its whole job.
B|It’s lonely. It’s been a slow night.
C+|That’s a sign! Go back!
>|I’m going to walk by it again. Just walk by.

md,A,n:casino|There’s no clock in there. There’s no window in there. Think about that.
A|I thought about it. For six hours, apparently.
B|It’s always the same time in there. It’s about two in the morning.
C|That’s what I like about it!
>|I went in for the bathroom. I came out with a parking problem.

md,B,rn|They’re all in there under the lights, and they don’t know it’s raining.
A|They don’t know it’s Tuesday.
B+|It’s nice, knowing something they don’t.
C|I want to go tell them!
>|It’s beautiful out here. Nobody’s charging for it.

md,A,town|One block. You go one block back and it’s a different planet.
A-|They built it facing the other way. On purpose.
B|The people here watched every one of those go up. And a few go down.
C|There’s a sub place back here that’ll change your life.
>|All that money, and it can’t cross a street.

md,C,+eat|I don’t want a whole funnel cake. I want your funnel cake.
A-|There it is. I knew it. I knew it when you said “I’m good.”
B|Take it. It’s mostly air and regret.
C+|Two forks! I already got two forks.
>|There’s sugar on your whole shirt. You look like a crime scene.

md,A|Forty dollars to park. FORTY. To park a car.
A-|For forty dollars, I want it washed.
B|I took the bus. I read a whole book.
C|Forget it! It’s gone! You’re at the beach!
>|I’m going to sit in the car for an hour. I paid for it.

md,C,srf,sand,boards|That one’s up! That one’s up! Oh. That one’s down.
A|Break their neck on that jetty one of these days.
B+|An hour of sitting, for four seconds of that.
C+|Go again! They can’t hear me. GO AGAIN!
>|Four seconds. But what a four seconds.

md,B,srf,sand,boards|They just sit out there and look at nothing.
A|Some of them have jobs, you know. Allegedly.
B+|It isn’t nothing. They’re waiting for one good one.
C|I’d be out there too, if it weren’t for the water.
>|I never waited for anything that calmly in my life.

su,md,A,big,sand|The guard whistled at me. Me! I was up to my knees.
A|It’s always the knees. Then it’s the news.
B|They whistle at everybody. It’s their instrument.
C|You were up to your neck, and you were singing.
>|I was swimming here before that kid was born.

md,C,big,swell,srf,boards,sand|They’re saying it’s head high and clean.
A|Is that good, or is that a warning?
B|I like that they have their own words for it.
C+|It means somebody’s calling in sick!
>|I don’t know what it means. I just like saying it.

md,B,calm,srf,sand,boards|No waves, and they’re all still out there. Just floating.
A|At least they’re getting their money’s worth out of the wetsuit.
B+|I think that’s the real reason they go.
C|One of them’s asleep! Look! That one’s asleep.
>|It’s the best meeting in town. Nobody says anything.

87,C|I’ve got the machine at home answering my phone. It’s got my voice on it.
A-|I don’t talk to machines. I hang up.
B|I call mine just to hear if I sound all right.
C+|What did you say? Did you put music on it?
>|My mother argued with it. It lost.

87,A|He’s got a beeper. He’s nineteen. Who’s beeping him?
A-|Doctors have beepers. He sells sneakers.
B|He just likes to be wanted. It’s a very small box of that.
C+|I want one! What do they cost?
>|It went off at dinner. It was his mother. She was at the table.

87,C|My hair took an hour. If it rains, I’m suing.
A-|I can smell the spray from here. Nobody light a match.
B|It’s very tall. It’s very well built.
C+|It’s gorgeous! Don’t anybody touch it!
>|It doesn’t move. I went on the coaster, and it didn’t move.

87,B|I rented three movies and I watched the first ten minutes of each.
A-|And they’ll charge you if you don’t rewind.
B+|That’s the best part of most of them.
C|Which three? Tell me there was a car chase.
>|They’re due back at noon. They’re under the bed.

87,A,+slots,y:bus,y:gamb|The bus gives you ten dollars in quarters, and the casino wants twenty back.
A-|I keep the roll in my purse and I sit in the lobby.
B|It’s a long way to come to break even.
C+|Ten free dollars! I’m already up!
>|I had soup. The quarters are for the laundry.

87,C,+slots|The lady beside me won, and she didn’t even look up.
A|They don’t. They feed it right back in.
B|I saw that. It scared me a little.
C|I’d have kissed the machine! I’d have kissed the guard!
>|Bells, lights, the whole thing. And she just reached for the cup.

87,B,n:casino|All those mirrors. I said excuse me to myself.
A|It’s so you don’t notice who’s leaving.
B+|Did you let yourself go first?
C|I fixed my hair in one, and there was a guy behind it, I swear.
>|I looked like somebody having a better time than me.

87,A,town|Another lot. There was a church there. There was a whole family of houses.
A|They said it was for parking. I don’t see a car.
B|The steps are still there. Steps to nothing.
C|Something’ll go up. Something’s got to go up. Right?
>|I could tell you every name on this block.

87,C,pl|I did the aerobics tape. I made it to the part where she says “and breathe.”
A-|I tried it. The people downstairs called the landlord.
B|I just watch it. It’s relaxing.
C+|Feel this! Feel my leg! Go on!
>|I’m sore in places that aren’t even on the tape.

87,A|My kid’s been in the arcade since ten this morning. He’s got the whole thing memorized.
A-|Mine too. He can’t remember to take out the trash.
B|I watched him. He’s so calm in there.
C+|What’s his score? I’ll go hold his quarters!
>|Forty dollars in quarters. I could’ve sent him to camp.

87,B|He wore the headphones the whole way down. Two hours. Nodding.
A-|I’d take the batteries out.
B+|I tried them once. It’s like having your own weather.
C|What’s he got on? Is it loud? Let me hear!
>|I said, “Look, the ocean.” He said, “What?”

87,C,wk|They gave us all name tags. Mine says “Hello.” Just “Hello.”
A|Fill it in. There’s a reason for the line.
B+|Leave it. I think that’s perfect.
C+|I wrote “Duchess” on mine!
>|Four people have said hello back.

nw,C|My phone says I’ve walked nine miles. I’ve been to two snack bars.
A-|You were holding it while you danced.
B|It counts the ones you think about.
C+|Then we’ve earned the third one!
>|It sent me little fireworks. My own children don’t send me fireworks.

nw,A|Our kid hasn’t called in a month. I get a thumbs up.
A-|Mine sends one letter. K. One letter!
B|A thumb is a kind of hello. It’s a small one.
C|Send a picture of the dog. They come running.
>|I pay for that thumb.

nw,B|I turned my phone off an hour ago. It’s very loud, not having it.
A|What if somebody needs you?
B+|Give it a day. Your hands forget.
C-|OFF off? Are you all right?
>|I reached for it twice just to tell people how well I was doing.

nw,C|I’m working from the beach today. See? This is my office.
A-|Your office has sand in the keyboard.
B|What do you do when they turn the cameras on?
C+|I have a shirt for that! Just the shirt.
>|I’m on a call right now. Say hi. No. Don’t say hi.

nw,A,boards|A bicycle with a motor. On the boardwalk. With no bell.
A-|I felt the wind of it. On my ear!
B|It doesn’t make a sound. That’s what I don’t like.
C|They’re so fun! I rented one! That wasn’t me.
>|If you want to go fast, there’s a road. It’s right there. It’s called a road.

nw,C,boards|That dog’s in a stroller. That dog’s got sunglasses.
A-|That dog has a better life than I do.
B|He looks embarrassed. Doesn’t he look embarrassed?
C+|Can I pet him? Excuse me! Can I pet your baby?
>|He nodded at me. I swear to you, he nodded.

nw,B|I asked it to write my wedding toast. It was perfect. I didn’t use it.
A|Then what did you say?
B+|Because it was perfect. I know.
C|What did it say about me?
>|I said the thing about the canoe. Everybody cried.

nw,A|Everything’s a subscription. I subscribe to my own doorbell.
A-|I canceled one. It took me four phone calls and a survey.
B|You never own it, and you never forget it either.
C|Which one has the baking show?
>|If I stop paying, I don’t know who’s at the door.

nw,C,dark|Wait. Don’t eat it yet. I have to take a picture.
A-|It’s a French fry. It’s going cold.
B|You’ll have a thousand pictures of supper and none of us.
C+|Get my good side. Get the fry’s good side.
>|Okay. Now you can eat it. It got nine hearts.

nw,A,+slots,n:casino|I don’t have to go in. I can lose money from right here on the bench.
A-|My brother-in-law did it from a funeral.
B|They took out the walking. The walking was the good part.
C|What’s it say? Did you win? Go again!
>|It asks if I’m still there. I ask myself the same thing.

nw,B,town|The house on the corner sold for what my whole street used to cost.
A-|And nobody lives in it. It’s got a keypad.
B|A different suitcase every Friday. I wave at the suitcases.
C|Did you see inside? They’ve got the light with all the bulbs!
>|There used to be a guy on that porch who knew everybody.

nw,C|I told the kid we used to share one phone. On a wall. With a string.
A|With a cord. And you got off it when your father said so.
B+|I still know the number. I don’t know anybody’s number now.
C+|Did he believe you? Mine wanted to know who won.
>|He asked if it was made of wood.

nw,A,hot|It was never this hot. I’m telling you. It was never this hot.
A|They have a chart. The chart agrees with you.
B|The water’s warm in October now. It’s lovely. I don’t like it.
C|You say that every year!
>|Every year I’m right.

nw,B,big,wild,gale,boards|That street floods now when it isn’t even raining. The sea just comes up.
A|They raised the house next door. It’s on legs, like a pier.
B+|It’s so quiet when it does it. Just comes up the drain.
C|I drove through it! It was up to the doors!
>|It’s very polite about it. It comes in, it looks around, it leaves.

nw,C,pl|I met somebody online, and it’s a real person. With elbows and everything.
A-|How do you know? Did you check the elbows?
B+|What’s it like, when they turn the corner and it’s them?
C+|Show me! Show me the picture! Oh. OH.
>|He’s two inches shorter than his picture, and I don’t even care.

nw,A,wk|We had a meeting to plan the meeting. I drove three hours for that.
A-|That could have been an e-mail. The e-mail could have been nothing.
B|I turned my camera off in 2020, and I never really came back.
C|But we got tote bags! Did you get the tote bag?
>|We’ve agreed to circle back. I’ve been circling since March.

nw,C,srf,boards,sand|Look at the size of that board! There’s a whole dog on it!
A|Is that allowed? The dog doesn’t have a leash.
B+|The dog is better at it than any of them.
C+|He’s up! He’s up! GOOD BOY!
>|I’m going to think about that dog for a month.

nw,A,srf,sand,boards|He checks the waves on his phone. He lives on the beach!
A-|There’s a window right there! It’s free!
B|He says the phone’s right and the window’s wrong.
C|Does it say where to eat?
>|He missed a wedding over a good swell. It was his wedding.

C,n:fire|Oh! Oh, that one! Did you see that one?
A|I saw it. I felt it in my teeth.
B+|It hung there so long. I forgot to breathe.
C+|There’s another! Look! LOOK!
>|I’ll be ninety and I’ll still say ooh.

A,old,n:fire|That’s somebody’s whole pay envelope, going up in one bang.
A|Two of them. I’ve been counting.
B-|Couldn’t you just look at it?
C|Best money anybody ever burned!
>|All right. That red one was worth it.

B,n:fire|Look at the faces, not the sky. Everybody turns into a child.
A|Somebody has to watch the bags.
B+|You’re missing the whole show for the people.
C+|You’re right! Look at HIM! His mouth’s wide open!
>|That’s the part I came for.

A,87,n:fire|I can hear every car alarm in the garage.
A|One of those is mine. I know that sound.
B|It almost goes with it.
C|It’s part of the show!
>|Every dog in Ventnor is under a bed right now.

B,cp,n:fire|You took my hand at the first bang.
A|I was checking you were there.
B+|I wasn’t going to mention it.
C+|And I’m not giving it back!
>|Good. There’s a big one coming.

C,n:aft|That’s all? Nobody move. Maybe there’s one more.
A|That was the finish. They always end it like that.
B|I like this bit. When the smoke goes by.
C|One more! ONE MORE!
>|My ears are still clapping.

B,n:aft|Now it’s so dark. I never notice how dark, until it’s over.
A+|Mind your step. Give me your arm.
B+|And you can hear the water again. It was there the whole time.
C|So let’s find some light! Who’s hungry?
>|Give me a minute. I’m still seeing green.

A,n:shut,boards|They’re shutting. I said we should have gone in first.
A|You did say it. You said it at dinner, too.
B|It’ll be there tomorrow. So will we.
C|Run! There’s still a light on!
>|They saw me coming, and they locked it.

B,n:shut,boards|I like it when the shops go dark, one after another. Like somebody turning down a bed.
A|I like it when they’re open. I needed thread.
B+|Then it’s just the lamps, and us, and the sea.
C|You’re making me sleepy! The night’s young!
>|Let it be young. I’m going to walk slowly.

C,old,n:shut,boards|Quick, before he pulls the shade! I promised my sister taffy!
A-|You’ve had all day to buy your sister taffy.
B|She’ll forgive you. She always has.
C+|I’ll hold the door! You do the talking!
>|If he shuts, I’m telling her you ate it.

A,87,n:shut,boards|Hear that? That’s the gates coming down. That’s what this town sounds like at night.
A|My father never had a gate. He had a broom and a temper.
B|It always makes me walk a little faster.
C|The casino doesn’t have a gate! It never shuts!
>|No, and it doesn’t have a clock, either.

B,nw,n:shut,boards|She’s counting the drawer. It didn’t take her long.
A|Two customers since lunch. I was one of them.
B|Did you see? She waved at us.
C|So we come back tomorrow, and we buy the big one.
>|Tomorrow, then. I’ll bring my sister-in-law. She buys things.

C,32,n:shut|They give away what’s left of the rolls when they close. If you’re nice about it.
A|Nobody should have to be nice for a roll. He’s just a decent man.
B|He puts them in a bag, so it looks like you bought them.
C+|I’m always nice! Watch me be nice!
>|Take two. There’s a family on our landing.

B,n:lamps|There. The lamps just came on. I always try to catch it.
A|There’s a man with a switch somewhere. That’s all it is.
B+|I saw the last one. It thinks about it first.
C+|I missed it! Make them do it again!
>|Tomorrow, then. I’ll keep my eye on that one by the steps.

C,n:lamps,boards|Now it’s starting! Look at it! The whole place lights up!
A|I hope somebody else pays the bill.
B|It’s like a ship that never leaves.
C+|Left or right? Don’t think! Left!
>|Nobody ever went home early from this.

A,old,n:lamps|When I was small there was a fellow with a ladder who lit every one on our street by hand.
A|And knew every front door, I expect.
B+|I used to follow ours. He’d let me carry the rag.
C|And now it’s just, click! I like click!
>|He’d tip his hat to the last one. Every night.

A,nw,n:lamps|One in every six of those lights is dead. I counted.
A|I called the city about it. I was number thirty-one.
B|The ones that are left are pretty, though.
C|So it’s mostly romantic! We can work with that!
>|I’ll call, too. I’ll be thirty-two.

B,n:late|One window still lit, all the way up there. I wonder who it is.
A|Somebody with a bill to pay.
B+|Somebody like us, looking down at somebody like us.
C|Wave! Everybody wave!
>|It went out. ...I think they saw us.

C,n:late|What time is it? No, don’t tell me. Don’t tell me!
A-|It’s so late that it’s early.
B|I can hear the clock in my head. It’s tutting.
C+|It’s still yesterday! I decided!
>|I’ll pay for this at nine. I know it, and I don’t care.

A,wk,n:late|I start at six. I don’t know why I’m still standing here.
A|Because if you lie down now you’ll never get up.
B|Because it’s quiet. It’s the one hour nobody wants anything.
C|Because I’m good company!
>|All right. Five more minutes. Then I’m a wreck.

B,n:dawn|This is the best of it. Before anybody’s used it.
A|It’s clean, too. You can see they swept.
B+|It’s like being let in early.
C|I’ve never been up this early! Is it always here?
>|By noon you’d never know it had been like this.

A,old,n:dawn|There’s the milk, and there’s the paper, and I’m still in last night’s shoes.
A-|Your mother would have something to say.
B|You look like the end of a very good story.
C+|Then it still counts as last night!
>|Walk on the outside of me. The milkman knows my mother.

C,md,n:runs|They’re running! On purpose! At this hour!
A|Doctor’s orders, I’d bet. I got the same orders.
B|I like the sound of it. The feet on the boards.
C+|Let’s run! Just to the lamp! Okay. Okay, that’s enough.
>|I ran for a bus in March. I’m still tired.

B,n:dawn,dry,boards|Here it comes. Don’t talk. Here it comes.
A|Right on time.
B+|...I always think it won’t, and then it does.
C|It’s so BIG! Why is it so big?
>|It does that every day, and we sleep through it.

C,n:dog|Hello! Hello, you! Who’s that? Who’s a good dog?
A|It isn’t even looking at you. It’s working.
B+|It knows. Look at that tail.
C+|Ask if we can pet it! You ask!
>|Best conversation I’ve had all day.

A,n:dog|That dog has better manners than my brother-in-law.
A|It walks better, too.
B|Dogs just listen. That’s the whole secret.
C+|Does your brother-in-law sit?
>|He sits. He sits in my chair.

B,old,n:dog|We had one like that. He used to wait for the streetcar with me.
A|Mine bit the iceman. Twice. Same iceman.
B+|What was his name?
C|A dog that took the trolley! Did he pay?
>B|Biscuit. He’d see me off, and walk home by himself.
>|He’d see me off, and walk home by himself.

A,nw,n:dog|That dog’s coat cost more than mine. I can tell from here.
A|Mine came from a bin by the register.
B|He looks warm. Somebody thought about him.
C+|What if it had pockets? What would a dog keep in pockets?
>|I’d wear it. If it came in large, I’d wear it.

C,nw,n:dog,boards|They can’t come up here in the summer, you know. So in the winter it’s all theirs.
A|It’s in the rules. I read the sign.
B+|No wonder they look so pleased.
C|So January is DOG month!
>|Everybody ought to get one month.

A,old,town,dark|Those headlamps! Coming at you like two moons.
A|They ought to dim them. Some do.
B|I rather like it. The whole wall lights up, and then it’s gone.
C+|Wave him down! Maybe he’ll give us a ride!
>|I can’t see a thing now. Hold on to me.

B,town,dark|I can’t help it. I look in every lit window.
A|Everybody does. Nobody says so.
B+|That one’s got a piano. And that one’s only got a chair.
C|They’re having cake! In there! Look!
>|I don’t want what they have. I just like that they have it.

A,87,town,dark|Every one of those blue windows is watching the same show.
A|I know how it ends, too. My sister told me.
B|All those people, laughing at the same second. And nobody knows it.
C+|What’s on? Can you see what’s on?
>|And we’re out here watching them watch it.

C,nw,town,dark|All those blue windows. I’m three shows behind! Don’t tell me anything!
A|They’re all watching something different now. Nobody can tell you anything.
B|We used to all laugh at the same time.
C|I never even finished the last one!
>|Remember when we had to wait a whole week?

B,nw,town,cold|I love it when the street steams. It looks like it’s breathing.
A|That’s a leak. Somebody’s paying for that.
B|I stood over one for a whole red light once. Heaven.
C|Walk through it! Like a movie star! Do the collar!
>|I’m standing in it till the light changes.

A,wk,noon,boards|Ten minutes left on my lunch, and I’ve spent five of them on that bird.
A-|And you haven’t eaten a thing.
B|That’s what lunch is for.
C+|What’s it doing? What did it do?
>|Nothing. It’s just better at it than I am.

B,am,boards|They just hosed it down. It smells like wet wood and coffee.
A|Watch your shoes. That side’s still wet.
B+|If they bottled that, I’d wear it.
C|Coffee! Where? Which way?
>|Every place has one hour when it’s itself. This is that one.

C,eve,boards,cp|Let’s pick which window’s ours. If we lived here. Go on, pick!
A|Third floor. You don’t carry groceries past three.
B+|That one, on the end. You’d hear the water all night.
C|The top! The very top! With the flag!
>|Fine. But I get the side with the sea.

A,eve,kn|Mother would have had us home by now.
A|She’d have had us home an hour ago.
B|She’d say it, and then she’d stay.
C+|She’s not here! We’re grown! Who wants ice cream?
>|I still look over my shoulder when the lamps come on.

B,nt,pl|Tell me something you’d only say this late.
A|I don’t like half the people I eat lunch with.
B+|I think I’m happy. I didn’t want to jinx it.
C|I’ve never once finished a crossword!
>|It’s safe with me. Nobody’d believe it in the morning anyway.

A,87,n:late,boards|There’s no clocks in there. I walked out, and it was tomorrow.
A|That’s no accident. Somebody thought about that.
B|I always look for a window. There aren’t any of those, either.
C+|So did you win? Tomorrow, did you win?
>|I’m up one free breakfast, and I’m missing a Tuesday.
`;
