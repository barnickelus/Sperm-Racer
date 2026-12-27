  // ---------- TONY SINGS ----------
  // "In areas where they're just cruising around or flying a long distance, Tony can be singing and it's kinda bad, kinda sounds like
  // a seagull; it could annoy Vinny; a little bit later Tony forgets or can't help it and starts humming, kinda low and to himself"
  // (the steward, 2026-12-27). The song is the game's own waltz (g_score.js), and the words are the game's own. He sings a line or
  // two before Vinny has had enough; a minute or so on he is humming it, in his chest, and Vinny mostly lets him.
  // Sung lines begin with a note, and are made by cadence.py (SONG there gives each syllable its note): change them in both.
  const SONGS=[
    ['♪ Somebody save me a fry, oh','♪ Somebody leave me the bag','♪ I been in love with a pie, oh','♪ Why don’t you love me back?'],
    ['♪ I got a town and a tan, oh','♪ I got a pier and a view','♪ All that I’m short is a plan, oh','♪ Ten percent is for you!']];
  const HUMS=['♪ Mm-mm-mm, mm-mm-mm, mm... mm...','♪ Mm, mm-mm-mm-mm... mmm...'];
  const SONG_CUT=[
    [['v','Tony.'],['t','WHAT? I’m only warmin’ UP!'],['v','Somethin’ answered you. It was a boat.']],
    [['v','You’re scarin’ the fish.'],['t','I’m SERENADIN’ the fish!'],['v','They’re leavin’, Tony.']],
    [['v','What key is that?'],['t','ALL of ’em, Vin!']],
    [['v','Is somethin’ stuck in you?'],['t','That’s VIBRATO!'],['v','That’s a seagull.'],['t','I AM a seagull!']],
    [['v','Who wrote that?'],['t','ME! Just NOW!'],['v','It shows.']],
    [['v','I’ll give you four bucks.'],['t','For another VERSE?'],['v','No.']],
    [['v','People are lookin’ up.'],['t','That’s called a CROWD, Vin!'],['v','A guy put up an umbrella. It’s not rainin’.']],
    [['v','I had a headache comin’ anyway.'],['t','You’re WELCOME!']],
    [['v','You missed a note back there.'],['t','WHICH one?'],['v','I think it got away.']] ];
  const HUM_CUT=[
    [['v','I can hear that.'],['t','Hear WHAT?'],['v','What you’re doin’.'],['t','That’s the WIND, Vin.']],
    [['v','Tony.'],['t','That ain’t singin’. That’s BREATHIN’.']],
    [['v','You’re hummin’.'],['t','I can’t HELP it! It’s stuck in there!'],['v','Can you leave it there?']],
    [['v','Is that the same song?'],['t','It’s the second VERSE!']],
    [['t','...Was I doin’ it AGAIN?'],['v','Yeah.'],['t','You didn’t SAY nothin’.'],['v','It was almost nice.']] ];
  const TONY_SONG={on:false, fly:0, next:26, hum:0, n:0, k:0};
  function songTick(dt){ const S=TONY_SONG, B=me(), O=mate(); if(!B || !O) return;
    const G=B.gull ? B : O, both=B.mode==='air' && O.mode==='air' && Math.hypot(B.r.x-O.r.x,B.r.y-O.r.y,B.r.z-O.r.z)<260;
    S.fly=both && B.v>90 ? S.fly+dt : Math.max(0,S.fly-dt*2); S.next-=dt; if(S.hum>0) S.hum-=dt;
    S.on=!!(BT.play && BT.play.song); if(S.on && !both){ BT.play=null; S.on=false; return; }   // (one of them came down: that is the end of that)
    if(!both || S.fly<9 || BT.play || CHAT.play || EV.q.length || roadGuess() || acSpeech.busy || mindTalking() || W.t-BT.end<4) return;
    // (later, low and to himself)
    if(S.hum<0){ S.hum=0; S.next=110+80*Math.random(); const L=[['t',HUMS[S.n%HUMS.length]]], q=S.n%2 ? [] : FRESH_OF(HUM_CUT); BT.t=Math.max(BT.t,12); birdsSay([...L,...q],{song:1}); return; }
    if(S.next>0 || S.hum>0) return;
    const V=SONGS[S.n%SONGS.length], two=Math.random()<.6; S.n++; S.next=1e9; S.hum=55+45*Math.random(); BT.t=Math.max(BT.t,14);
    birdsSay([...V.slice(0, two ? 2 : 3).map(s=>['t',s]), ...FRESH_OF(SONG_CUT)],{song:1}); }
