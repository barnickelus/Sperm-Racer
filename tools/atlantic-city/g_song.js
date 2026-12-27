  // ---------- TONY SINGS ----------
  // "In areas where they're just cruising around or flying a long distance, Tony can be singing and it's kinda bad, kinda sounds like
  // a seagull; it could annoy Vinny; a little bit later Tony forgets or can't help it and starts humming, kinda low and to himself"
  // (the steward, 2026-12-27). Then, when he had heard it: "Tony's singing sounds weird. Just make his human sounding singing sound a bit
  // off pitch and beat, have him get the words wrong to popular songs"; and then: "he's from the 80's, he's not going to be singing old timey
  // songs unless he picks them up in the 1920's or referencing something old. That'll need to be event based."
  // So he sings what was on the radio when he came up, and gets it wrong. Only a hit's title is borrowed, and bent: its tune and its other words
  // belong to somebody, so both are the game's own (Vinny notices). The old songs, whose tunes are free, he has to hear first: OLD_SONGS.
  // Sung lines begin with a note, and are made by cadence.py (SONG there gives each syllable its note): change them in both.
  // ("Try to use less wrong words. I couldn't understand eye of the tiger", the steward, the same day: so ONE word in a title is wrong, the line after it
  // makes sense, and then he sings the title again.)
  const SONGS=[
    ['♪ Livin’ on a pear!','♪ Rent is due and I don’t care!','♪ Yeah, I’m livin’ on a pear!'],
    ['♪ Gulls just wanna have fun!','♪ Grab your shoes and everybody run!','♪ Yeah, gulls just wanna have fun!'],
    ['♪ Corn in the USA!','♪ Down the shore on a holiday!','♪ Yeah, corn in the USA!'],
    ['♪ It’s the pie of the tiger!','♪ Ring that bell, I’m a fighter!','♪ Yeah, it’s the pie of the tiger!'],
    ['♪ Steaks on me!','♪ Order what you want, it’s free!','♪ Yeah, the steak’s on me!'],
    ['♪ I wanna dance with some salami!','♪ Turn the radio up for me!','♪ Yeah, I wanna dance with some salami!'],
    ['♪ Every bread you take!','♪ Put it back, for goodness’ sake!','♪ Yeah, every bread you take!']];
  // picked up on the way, in this order: the first from a ballgame on somebody's radio (any year), the others from the music of the old years.
  // (their own words are free, so he has most of them right)
  const OLD_SONGS=[
    ['♪ Take me out to the buffet','♪ Take me out with the crowd','♪ Buy me some peanuts and a second plate'],
    ['♪ Daisy, Daisy, give me your dancin’ shoe','♪ I’m half crazy, all for the love of stew','♪ It won’t be a stylish carriage'],
    ['♪ My money lies over the ocean','♪ My money lies over the sea','♪ Oh, bring back my money to me'],
    ['♪ Oh, when the ants go marchin’ in','♪ Oh, how I want to be in that number']];
  // what is said when he hears each of those
  const PICKED=[
    [['t','They’re singin’ at the ball game! On the RADIO!'],['v','They do that every game.'],['t','They’re all goin’ to a BUFFET!'],['v','No they’re not.']],
    [['t','That guy was singin’ about some DAISY!'],['v','I heard.'],['t','I got MOST of it. I’ll fill in the rest!'],['v','That’s what I’m afraid of.']],
    [['t','You hear that one? About the OCEAN?'],['v','I heard a girl’s name.'],['t','I heard MONEY!'],['v','You always do.']],
    [['t','These people got a song about ANTS!'],['v','I don’t think they do.'],['t','They come MARCHIN’ in, Vin! It’s a WARNIN’!']] ];
  // (what he hums: one of the hits, or an old one if that was the last he sang)
  const HUMS=['♪ Mm-mm mm mm mmm... mm mm mmm...','♪ Mmm mm mm-mm mm mmm...','♪ Mm, mm-mm-mm, mm-mm-mm, mm-mm...'];
  // What Vinny has to say about the words of each, in the order of the songs: the hits, then the old ones
  const SONG_WORDS=[
    [ [['v','It’s “Livin’ on a Prayer.”'],['t','On a PRAYER? What do you EAT?']],
      [['v','A pear doesn’t have a pit.'],['t','Then what did I SWALLOW?']],
      [['v','Those guys are from Jersey. Somebody’s gonna tell ’em.'],['t','GOOD! Tell ’em I’m AVAILABLE!']] ],
    [ [['v','It’s girls. “Girls Just Want to Have Fun.”'],['t','I’m a GULL, Vin! I know what we WANT!']],
      [['v','You only got the one word wrong.'],['t','Which ONE? I’ll fix the OTHERS!']] ],
    [ [['v','It’s “Born.” “Born in the USA.”'],['t','So’s the CORN, Vin!']],
      [['v','It’s not about corn.'],['t','Then what’s he so UPSET about?']],
      [['v','That’s Springsteen. People take that serious down here.'],['t','I’m SERIOUS! I LOVE corn!']] ],
    [ [['v','It’s “Eye of the Tiger.”'],['t','Who wants the EYE? Take the PIE!']],
      [['v','That’s from the boxin’ picture.'],['t','Sure! He won! He gets DESSERT!']] ],
    [ [['v','It’s “Take On Me.” It’s some Norwegian guys.'],['t','The NORWEGIANS are payin’? Get the LOBSTER!']],
      [['v','You don’t have any money, Tony.'],['t','That’s why I only SING it!']] ],
    [ [['v','It’s “Somebody.” She wants to dance with somebody.'],['t','Have you MET somebody? Take the SALAMI!']],
      [['v','That’s Whitney Houston. Apologize.'],['t','She can have HALF!']] ],
    [ [['v','It’s “Every Breath You Take.”'],['t','You can’t dip a BREATH, Vin!']],
      [['v','That’s about a guy watchin’ somebody.'],['t','I AM watchin’! He’s got the BREADSTICKS!']] ],
    [ [['v','It’s “ball game.”'],['t','Who EATS at a ball game?'],['v','Everybody, Tony.'],['t','So it’s a BUFFET!']],
      [['v','That song’s about baseball.'],['t','That song’s about LUNCH, Vin! There’s peanuts IN it!']],
      [['v','You got “the crowd” right.'],['t','At a BUFFET? That’s the WORST part!']] ],
    [ [['v','It’s “your answer, do.”'],['t','Answer WHAT? She asked for SHOES, Vin!']],
      [['v','There’s no stew in it.'],['t','There’s ALWAYS stew! Why do you think he’s half CRAZY?']],
      [['v','It’s about a bicycle, Tony.'],['t','Then where’d he PARK it?']] ],
    [ [['v','It’s Bonnie. “My Bonnie.”'],['t','Who’s BONNIE?'],['v','Some girl. She’s over the ocean.'],['t','With my MONEY?']],
      [['v','It’s not about money.'],['t','EVERYTHIN’s about money, Vin!']],
      [['v','“Bring back my Bonnie.”'],['t','Forget BONNIE! Bring back the MONEY!']] ],
    [ [['v','It’s saints.'],['t','In a LINE like that? Those are ANTS, Vin!']],
      [['v','They sing that in church.'],['t','With ANTS? That’s a terrible CHURCH, Vin.']] ] ];
  const SONG_CUT=[
    [['v','Tony.'],['t','WHAT? I’m only warmin’ UP!'],['v','Somethin’ answered you. It was a boat.']],
    [['v','You’re scarin’ the fish.'],['t','I’m SERENADIN’ the fish!'],['v','They’re leavin’, Tony.']],
    [['v','What key is that?'],['t','ALL of ’em, Vin!']],
    [['v','Is somethin’ stuck in you?'],['t','That’s VIBRATO!'],['v','That’s a seagull.'],['t','I AM a seagull!']],
    [['v','Who wrote that?'],['t','ME! Just NOW!'],['v','It shows.']],
    [['v','I’ll give you four bucks.'],['t','For another VERSE?'],['v','No.']],
    [['v','People are lookin’ up.'],['t','That’s called a CROWD, Vin!'],['v','A guy put up an umbrella. It’s not rainin’.']],
    [['v','I had a headache comin’ anyway.'],['t','You’re WELCOME!']],
    [['v','You’re late.'],['t','For WHAT?'],['v','The music.']],
    [['v','Those aren’t the words.'],['t','They’re BETTER words!']],
    [['v','Somewhere Sinatra just got a chill.'],['t','He’s takin’ NOTES, Vin!']],
    [['v','That’s not even the tune.'],['t','That’s my ARRANGEMENT!']],
    [['v','You got about half of that tune.'],['t','The GOOD half!']],
    [['v','You know the radio does that for free?'],['t','Not with FEELIN’, Vin!']],
    [['v','You know any song all the way through?'],['t','I know ’em all HALFWAY!']],
    [['v','You missed a note back there.'],['t','WHICH one?'],['v','I think it got away.']] ];
  // a hit of the 1980s sung in the old years, once they know what year it is; and an old song brought home
  const SONG_EARLY=[
    [['v','Nobody here knows that one. It’s fifty years off.'],['t','So I’m FIRST! It’s MINE!'],['v','That’s not how that works.']],
    [['v','They’re lookin’ at you like you’re from the moon.'],['t','That’s how it STARTS, Vin! That’s FAME!']] ];
  const SONG_HOME=[
    [['v','You brought that back with you?'],['t','It’s VINTAGE!']],
    [['v','We went all that way, and you took the song.'],['t','It was FREE, Vin!']] ];
  const HUM_CUT=[
    [['v','I can hear that.'],['t','Hear WHAT?'],['v','What you’re doin’.'],['t','That’s the WIND, Vin.']],
    [['v','Tony.'],['t','That ain’t singin’. That’s BREATHIN’.']],
    [['v','You’re hummin’.'],['t','I can’t HELP it! It’s stuck in there!'],['v','Can you leave it there?']],
    [['v','Is that the same song?'],['t','It’s the second VERSE!']],
    [['t','...Was I doin’ it AGAIN?'],['v','Yeah.'],['t','You didn’t SAY nothin’.'],['v','It was almost nice.']] ];
  // (k: where in the hits he begins; old: the old one he has just picked up and must try; ear: how long music has been near)
  const TONY_SONG={on:false, fly:0, next:26, hum:0, n:0, k:Math.floor(Math.random()*SONGS.length), old:-1, was:0, ear:0, t:0, rest:0};
  const songOld=()=>W.era==='1927' || W.era==='1929' || W.era==='1932', songHas=i=>!!((ROAD.seen.songs|0)&(1<<i));
  // A song gets into him by being heard: a ballgame on a radio, or the music of an old year close by for a few seconds. One at a time, and not soon again.
  function songEar(dt){ const S=TONY_SONG; S.rest-=dt; S.t-=dt; if(S.t>0) return; S.t=.5; const old=songOld() && roadFound(); let i=-1;
    if(!songHas(0) && acRadio.status.near>.012 && acRadio.status.playing.some(s=>/ ball( |$)/.test(s))) i=0;
    else if(old && (acRadio.status.near>.02 && acRadio.status.playing.some(s=>/ (station|disc)( |$)/.test(s)) || acMusic.near>.03)) i=[1,2,3].find(k=>!songHas(k)) || -1;
    if(i<0){ S.ear=Math.max(0,S.ear-.5); return; } S.ear+=.5; if(S.ear<4 || S.rest>0 || birdsBusy() || CHAT.play || EV.q.length || evHeld() || roadGuess() || acSpeech.busy || mindTalking()) return;
    ROAD.seen.songs=(ROAD.seen.songs|0)|(1<<i); roadSave(); S.ear=0; S.rest=240; S.old=i; S.next=Math.min(S.next,20); S.hum=0; BT.t=Math.max(BT.t,10); EV.log.push([+W.t.toFixed(1),'song'+i]); birdsSay(PICKED[i]); }
  function songTick(dt){ const S=TONY_SONG, B=me(), O=mate(); if(!B || !O) return; songEar(dt);
    const G=B.gull ? B : O, both=B.mode==='air' && O.mode==='air' && Math.hypot(B.r.x-O.r.x,B.r.y-O.r.y,B.r.z-O.r.z)<260;
    S.fly=both && B.v>90 ? S.fly+dt : Math.max(0,S.fly-dt*2); S.next-=dt; if(S.hum>0) S.hum-=dt;
    S.on=!!(BT.play && BT.play.song); if(S.on && !both){ BT.play=null; S.on=false; return; }   // (one of them came down: that is the end of that)
    if(!both || S.fly<9 || BT.play || CHAT.play || EV.q.length || roadGuess() || acSpeech.busy || mindTalking() || W.t-BT.end<4) return;
    // (later, low and to himself)
    if(S.hum<0){ S.hum=0; S.next=110+80*Math.random(); const L=[['t',HUMS[S.was ? 2 : S.n%2]]], q=S.n%2 ? [] : FRESH_OF(HUM_CUT); BT.t=Math.max(BT.t,12); birdsSay([...L,...q],{song:1}); return; }
    if(S.next>0 || S.hum>0) return;
    // (what he has just picked up comes first; after that about one in four is an old one, of those he has)
    const have=[0,1,2,3].filter(songHas); let o=S.old; S.old=-1; if(o<0 && have.length && S.n%4===3) o=have[Math.floor(Math.random()*have.length)];
    const w=o<0 ? (S.k+S.n)%SONGS.length : SONGS.length+o, V=o<0 ? SONGS[w] : OLD_SONGS[o], two=Math.random()<.6, q=Math.random();
    const cut=o<0 && songOld() && roadFound() && q<.35 ? SONG_EARLY : o>0 && !songOld() && q<.5 ? SONG_HOME : q<.8 ? SONG_WORDS[w] : SONG_CUT;
    S.was=o<0 ? 0 : 1; S.n++; S.next=1e9; S.hum=55+45*Math.random(); BT.t=Math.max(BT.t,14);
    birdsSay([...V.slice(0, two ? 2 : 3).map(s=>['t',s]), ...FRESH_OF(cut)],{song:1}); }
