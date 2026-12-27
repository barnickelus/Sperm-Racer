  // ---------- TONY SINGS ----------
  // "In areas where they're just cruising around or flying a long distance, Tony can be singing and it's kinda bad, kinda sounds like
  // a seagull; it could annoy Vinny; a little bit later Tony forgets or can't help it and starts humming, kinda low and to himself"
  // (the steward, 2026-12-27). Then, when he had heard it: "Tony's singing sounds weird. Just make his human sounding singing sound a bit
  // off pitch and beat, have him get the words wrong to popular songs". So: his own voice, old songs anybody knows, and the words wrong.
  // Other words do not free a tune that is still protected, so every tune here is old enough to be anybody's: a waltz of 1892 about a
  // bicycle, the ballpark song of 1908, and two that nobody owns. Newer music may be named in the talk, never sung.
  // Sung lines begin with a note, and are made by cadence.py (SONG there gives each syllable its note): change them in both.
  const SONGS=[
    ['♪ Daisy, Daisy, gimme your dancin’ shoe','♪ I’m half lazy, all for a bowl of stew','♪ I won’t pay a parkin’ ticket'],
    ['♪ Take me out to the buffet','♪ Leave me there for a while','♪ Buy me some shrimp and a second plate'],
    ['♪ My money went into the ocean','♪ My money went out with the tide','♪ My mother says get a profession'],
    ['♪ Oh when the ants come marchin’ in','♪ Oh when the ants get in the bread']];
  const HUMS=['♪ Mm... mm... mm... mm... mm-mm-mm mmm-mm mm...','♪ Mm, mm-mm-mm, mm-mm-mm, mm-mm...'];
  // What Vinny has to say about the words of each, in the order of the songs
  const SONG_WORDS=[
    [ [['v','It’s “your answer, do.”'],['t','Answer WHAT? She asked for SHOES, Vin!']],
      [['v','There’s no stew in it.'],['t','There’s ALWAYS stew! Why do you think he’s half LAZY?']],
      [['v','It’s about a bicycle, Tony.'],['t','Then where’d he PARK it?']] ],
    [ [['v','It’s “ball game.”'],['t','Who EATS at a ball game?'],['v','Everybody, Tony.'],['t','So it’s a BUFFET!']],
      [['v','That song’s about baseball.'],['t','That song’s about LUNCH, Vin! There’s peanuts IN it!']],
      [['v','“Take me out with the crowd.”'],['t','To a BUFFET? You go EARLY, Vin!']] ],
    [ [['v','It’s Bonnie. “My Bonnie.”'],['t','Who’s BONNIE?'],['v','Some girl. She’s over the ocean.'],['t','With my MONEY?']],
      [['v','It’s not about money.'],['t','EVERYTHIN’s about money, Vin!']],
      [['v','“Bring back my Bonnie.”'],['t','Forget BONNIE! Bring back the MONEY!']] ],
    [ [['v','It’s saints.'],['t','In the BREAD?'],['v','There’s no bread, Tony.'],['t','Not NOW there ain’t. The ANTS got it!']],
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
    [['v','You do this to every song?'],['t','You should hear my Springsteen! “CORN in the USA”!'],['v','It’s not about corn.'],['t','Then what’s he so UPSET about?']],
    [['v','You missed a note back there.'],['t','WHICH one?'],['v','I think it got away.']] ];
  const HUM_CUT=[
    [['v','I can hear that.'],['t','Hear WHAT?'],['v','What you’re doin’.'],['t','That’s the WIND, Vin.']],
    [['v','Tony.'],['t','That ain’t singin’. That’s BREATHIN’.']],
    [['v','You’re hummin’.'],['t','I can’t HELP it! It’s stuck in there!'],['v','Can you leave it there?']],
    [['v','Is that the same song?'],['t','It’s the second VERSE!']],
    [['t','...Was I doin’ it AGAIN?'],['v','Yeah.'],['t','You didn’t SAY nothin’.'],['v','It was almost nice.']] ];
  const TONY_SONG={on:false, fly:0, next:26, hum:0, n:0, k:Math.floor(Math.random()*4)};   // (k: which song comes first)
  function songTick(dt){ const S=TONY_SONG, B=me(), O=mate(); if(!B || !O) return;
    const G=B.gull ? B : O, both=B.mode==='air' && O.mode==='air' && Math.hypot(B.r.x-O.r.x,B.r.y-O.r.y,B.r.z-O.r.z)<260;
    S.fly=both && B.v>90 ? S.fly+dt : Math.max(0,S.fly-dt*2); S.next-=dt; if(S.hum>0) S.hum-=dt;
    S.on=!!(BT.play && BT.play.song); if(S.on && !both){ BT.play=null; S.on=false; return; }   // (one of them came down: that is the end of that)
    if(!both || S.fly<9 || BT.play || CHAT.play || EV.q.length || roadGuess() || acSpeech.busy || mindTalking() || W.t-BT.end<4) return;
    // (later, low and to himself)
    if(S.hum<0){ S.hum=0; S.next=110+80*Math.random(); const L=[['t',HUMS[S.n%HUMS.length]]], q=S.n%2 ? [] : FRESH_OF(HUM_CUT); BT.t=Math.max(BT.t,12); birdsSay([...L,...q],{song:1}); return; }
    if(S.next>0 || S.hum>0) return;
    const w=(S.k+S.n)%SONGS.length, V=SONGS[w], cut=Math.random()<.65 ? SONG_WORDS[w] : SONG_CUT, two=Math.random()<.6; S.n++; S.next=1e9; S.hum=55+45*Math.random(); BT.t=Math.max(BT.t,14);
    birdsSay([...V.slice(0, two ? 2 : 3).map(s=>['t',s]), ...FRESH_OF(cut)],{song:1}); }
