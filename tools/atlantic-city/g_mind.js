
  // ---------- WHO THEY ARE: a nature for everyone on the boards ----------
  // Each person has one of the nine Enneagram types, for what they want, and one of the sixteen Myers-Briggs types, for how they
  // go about it. Both are drawn in proportion to how common each type is said to be (HISTORY.md, "The people's natures"), and
  // apart from how the person looks. Near the birds a person notices what is going on, weighs it by their nature, and answers with
  // a line and a gesture: a step back, a crumb tossed, a camera raised, a chase. The neighbours react to that in turn.
  // (Everything is drawn from the person's own number, never from the build's shuffle, so the town stands where it stood.
  //  The lines are written here, by hand; nothing is generated while you play.)
  const ENN_PCT=[8.9, 8.5, 10.5, 15.0, 4.8, 16.1, 13.7, 6.3, 16.2];
  const MBTI_PCT=[['ISFJ',13.8],['ESFJ',12.3],['ISTJ',11.6],['ISFP',8.8],['ESTJ',8.7],['ESFP',8.5],['ENFP',8.1],['ISTP',5.4],
    ['INFP',4.4],['ESTP',4.3],['INTP',3.3],['ENTP',3.2],['ENFJ',2.5],['INTJ',2.1],['ENTJ',1.8],['INFJ',1.5]];
  // the birds never say a type's number or letters: to them each nature has a name off the street
  const TYPE_NAME=['', 'fussbudget', 'bleeding heart', 'big shot', 'moody type', 'egghead', 'worrywart', 'live wire', 'tough customer', 'cool cucumber'];
  const TYPE_WANT=['', 'wants it done right', 'wants to be needed', 'wants to be admired', 'wants to be understood', 'wants to understand',
    'wants to feel safe', 'wants fun', 'wants control', 'wants peace'];
  const TYPE_NOTE=['',
    'Wants things done right. Scolds birds and people alike.',
    'Wants to be needed. The likeliest to share a snack.',
    'Wants to be admired. Stand still for the picture and you may be paid.',
    'Wants to be understood. Takes everything to heart.',
    'Wants to understand. Watches from a distance and says little.',
    'Wants to feel safe. Spots trouble first, and tells everyone.',
    'Wants fun. Calls friends over to see.',
    'Wants control. Chases you, and knocks a snack loose if you stay on the ground.',
    'Wants peace. Hardly looks up.'];
  const aName=e=>(/^[aeiou]/.test(TYPE_NAME[e])?'an ':'a ')+TYPE_NAME[e];
  const FEM_KINDS=new Set(['woman','ntank','nsun','nleg','nsenw','nbikini']), NAMED_KINDS=new Set(['man','woman','nsen','nsenw','ntee','nteeh','nhood','ntank','nsun','nleg']);
  const NAMES={
    '27':{m:['Harold','Walter','Frank','Earl','Clarence','Herbert','Albert','Leo','Ralph','Howard','Chester','Arthur'],
          f:['Mabel','Edna','Ruth','Hazel','Mildred','Gladys','Irene','Florence','Bernice','Dot','Vera','Ethel']},
    '89':{m:['Gary','Steve','Mike','Rick','Dennis','Larry','Jeff','Kevin','Greg','Mark','Rob','Phil'],
          f:['Linda','Debbie','Karen','Donna','Cheryl','Lisa','Tammy','Patti','Denise','Gina','Robin','Joanne']},
    old:{m:['Irving','Morty','Sid','Herb','Sol','Murray'], f:['Rose','Sylvia','Bea','Estelle','Fran','Ida']},
    nw:{m:['Jay','Tyler','Marcus','Dev','Luis','Kyle','Ethan','Omar','Jordan','Nate','Andre','Ryan'],
        f:['Jess','Ashley','Maya','Brianna','Sofia','Kayla','Priya','Megan','Tasha','Emma','Lauren','Nina']} };
  const ERA=()=>Y89()?'89':TODAY()?'nw':Y29()?'29':'27';   // (1929 says 1927's lines too, all but the summer's: 'su')

  // a number of the person's own, 0..1, for the k-th thing drawn about them
  function mh(r, k){ const v=Math.sin(r.ph*(127.1+k*31.7)+r.x*0.01731+r.z*0.02719+r.y*0.0131+(r.off?r.off[1]:0)*0.37+k*7.13)*43758.5453; return v-Math.floor(v); }
  function byShare(sh, u){ let t=0; for(const s of sh) t+=s; let v=u*t; for(let i=0;i<sh.length;i++){ v-=sh[i]; if(v<=0) return i; } return sh.length-1; }
  const MBTI_SH=MBTI_PCT.map(a=>a[1]);
  let _mindId=0;
  function mindOf(r){ if(r.mi) return r.mi;
    const e=1+byShare(ENN_PCT, mh(r,1)), lt=MBTI_PCT[byShare(MBTI_SH, mh(r,2))][0], kid=r.kind==='kid'||r.kind==='nkid', fem=FEM_KINDS.has(r.kind);
    let name=null; if(NAMED_KINDS.has(r.kind)){ const N=NAMES[(r.kind==='nsen'||r.kind==='nsenw')?'old':ERA()==='29'?'27':ERA()][fem?'f':'m']; /* 1929's names are 1927's */ name=N[Math.floor(mh(r,3)*N.length)]; }
    return r.mi={e, lt, kid, fem, name, id:++_mindId, mem:{G:0,V:0}, read:false, lastNear:-99, nearT:0, lingered:false, buzzT:-99, busy:-99, tossed:false, paid:false, caught:false}; }
  // who takes part: not the riders of the rolling chairs, the lifeguards or the grandstand (they have their own business)
  const mindCan=q=>!!q.gA && !q.away && !q.pl && q.where!=='chair' && q.where!=='guard' && q.where!=='stand';   // (nor anyone who has gone home, or is on the way: g_town)
  const mindFree=q=>!q.act || W.t>=q.act.free || q.act.sp===0;

  // ---------- WHAT THEY DO: the gestures, as the people's shader draws them (e_people.js) ----------
  // id, how long it lasts; and for those who move: away from the bird or towards it, how far, and how fast
  const ACTS={ none:{id:0, d:1.5}, shoo:{id:1, d:2.4}, back:{id:2, d:2.6, mv:'away', lo:12, hi:18, sp:26}, closer:{id:3, d:4.5, mv:'to', stop:34, max:45, sp:14},
    toss:{id:4, d:2.6}, guard:{id:5, d:3.2}, call:{id:6, d:2.6}, flee:{id:7, d:3.0, mv:'away', lo:36, hi:56, sp:26}, film:{id:8, d:5.5},
    chase:{id:9, d:3.2, mv:'to', stop:6, max:140, sp:52}, clap:{id:10, d:2.6}, jump:{id:11, d:1.8, mv:'away', lo:6, hi:9, sp:40},
    scold:{id:12, d:2.6}, stare:{id:13, d:4.0}, shrug:{id:14, d:1.8} };
  const MOVING=new Set(['back','closer','flee','chase','jump']), BIG=new Set(['call','chase','clap','scold','closer','flee','film','toss']), SMALL=new Set(['stare','none','back','shrug','guard']);
  // a path stays on the ground it starts on (the boards, the sand, the pavement), and on the level
  function mindPath(x, z, tx, tz){ const k0=groundKind(x,z), g0=groundAt(x,z);
    for(const f of [0.35, 0.7, 1]){ const px=x+(tx-x)*f, pz=z+(tz-z)*f; if(groundKind(px,pz)!==k0 || Math.abs(groundAt(px,pz)-g0)>=6) return false; } return true; }
  function mindPut(q){ const a=q.act;
    for(const [g,i] of [[q.gA,q.gi],[q.sA,q.si]]){ if(!g) continue; const A=g.getAttribute('aAct'), M=g.getAttribute('aAim');
      A.array[i*4]=a.id; A.array[i*4+1]=a.t0; A.array[i*4+2]=a.t1; A.array[i*4+3]=a.dl; M.array[i*3]=a.ax; M.array[i*3+1]=a.az; M.array[i*3+2]=a.sp;
      A.needsUpdate=true; M.needsUpdate=true; } }
  const _ma={};
  function mindAct(q, name, bx, bz){ const A=ACTS[name]; if(!A || !A.id || !q.gA) return false;
    // (the walk is held while they act: what earlier gestures held back is carried in dl, so the walk picks up where it stopped)
    const o=q.act, now=W.t, dl=o ? o.dl+clamp(Math.min(now,o.t1)-o.t0, 0, o.t1-o.t0) : 0;
    q.act={id:A.id, t0:now, t1:now+A.d, dl, ax:0, az:0, sp:0, free:now+A.d+0.7};
    pplPos(q,_ma); const x=_ma.x, z=_ma.z;
    if(A.mv){ let dx=A.mv==='away' ? x-bx : bx-x, dz=A.mv==='away' ? z-bz : bz-z; const l=Math.hypot(dx,dz)||1; dx/=l; dz/=l;
      let s=A.mv==='away' ? A.lo+(A.hi-A.lo)*Math.random() : Math.max(0, Math.min(A.max, l-A.stop));
      for(let k=0;k<3 && s>2;k++){ if(mindPath(x, z, x+dx*s, z+dz*s)) break; s=k<2 ? s/2 : 0; }
      if(s>2){ q.act.ax=x+dx*s; q.act.az=z+dz*s; q.act.sp=A.sp; q.act.free=q.act.t1+Math.max(1.6, s/28)+0.7; } }
    mindPut(q); if(q.grp) sceneHeld(q);   // (whoever they are walking with will wait for them: g_scene)
    return true; }

  // ---------- THE WORDS: written by hand for each nature, picked to fit the moment ----------
  // Each line may carry tags before a bar. What happened: n (the bird came near), b (it buzzed past), l (it hung about),
  // s (it snatched something). o / w: it was theirs / they saw it. The year: 27, 89, nw (today), md (1989 or today). The
  // person's letters: E I S N T F J P. The bird: G (Tony, the gull), V (Vinny, the crow). C: a friend is beside them.
  // ag: they have met this bird before. fd / mo: it was food / money. fm: today, once the birds are in the history books.
  // e1..e9: for that nature only; k: for a child. Slots: {bird} {Bird} {acc} {food} {thing} {pal}.
  const L={
    1:{ see:['There ought to be a law about birds on the boardwalk.','G|Sunglasses. On a gull. Ridiculous.','V,su|A crow in a scarf. In this heat. Honestly.',
          '27|A bird in costume. Is nothing decent any more?','md|Somebody should report these birds.','J|Birds have a place, and it isn’t here.'],
      scold:['n|Off the boards! This is for people!','n|You’re not supposed to be here!','s,o,fd|That was MY {thing}. That is theft!','s,o,mo|My {thing}! That is theft, plain and simple!',
          's,o,nw|I am filing a complaint with somebody.','s,w|Did you see that? Pure theft!','s,w,T|Somebody should do something about these birds.','b|Watch where you’re flying!',
          'b,27|Mind your manners, bird!','l|You’re still here? Go on.','ag|You again! I told you once already.','T|Rules are rules, bird.','C|{pal}, don’t encourage it.',
          '27|Where is a policeman when you need one?','nw|There’s a sign. No feeding the gulls. It’s right there.','89|They ought to fine these birds like they fine everybody else.'],
      shoo:['Go on! Get!','Shoo! Shoo, I said!','Not here. Not now. Shoo.','G|Take your sunglasses somewhere else.','V|Take your scarf and go.'],
      stare:['Hmph.','Look at the state of that bird.','I’m watching you.'], shrug:['s|Well. Some manners.','Typical.'], none:['Hmph.'],
      chase:['Get away from that!','Out! Out!'], back:['Keep your distance, please.'], jump:['b|Good heavens!','b|How dare you!'] },
    2:{ see:['Oh, look at him! Isn’t he sweet?','G|A little gull in sunglasses! I could just squeeze him.','V,su|Poor crow, all wrapped up in a scarf in summer.','He looks hungry, doesn’t he?',
          'C|{pal}, look, he’s adorable.'],
      toss:['Here you go, sweetheart!','You look starved. Here, have some {food}.','Here, here! Take it, it’s for you.','Share and share alike!',
          'F|I can’t eat with him looking at me like that. Here.','ag|You came back! I saved you some.','G|Here, Mister Sunglasses. Just for you.','V|Here, little crow. Don’t be shy.',
          'nw|Don’t tell anyone I fed you.','s,o|Oh, you poor thing, were you that hungry? Have the rest.','89|Here, honey. Eat something.'],
      closer:['Come here, sweetie. I won’t hurt you.','Aww. Come here, come here.','C|{pal}, look, he likes me!','ag|There’s my little friend!'],
      clap:['Oh, look at him go!','Isn’t he clever!'], jump:['b|Oh! You startled me, sweetheart.'], stare:['Oh, he’s all alone. Where’s his friend?'],
      shrug:['s|Well, he needed it more than me.','s,w|Let him have it. He’s hungry.'], none:['Oh, bless him.'] },
    3:{ see:['That bird has presence. Real presence.','G|Now there’s a gull who knows his angles.','89|That gull dresses better than my boss.','nw|That bird has better branding than I do.',
          '27|That gull’s got the look of a picture star.'],
      film:['Hold that pose! Perfect!','nw|Hold still. This is going to do numbers.','nw|Don’t move. Okay, one more. Content!','nw|Bird in sunglasses. That’s a million views, easy.',
          '89|Honey, get the camcorder! No, I’ll get it.','89|This is going in the vacation tape.','27|Hold still for the Kodak, bird!','27,su|Picture of the summer, this.',
          'G|Sunglasses on a gull. Now that’s a brand.','V|Look this way. Show me the scarf. Yes!','C|{pal}, stand next to it. Closer. For the picture.','ag|You again! You’re a natural.',
          'fm|Wait. Are you the famous birds? From the old stories?','s,o|Ha. Fine. That’s going in the picture anyway.','s,w,nw|Did anybody get that? Please tell me somebody got that.',
          's,w,27|If only I’d had the camera ready!'],
      closer:['Come on, come closer, get in the light.'], scold:['s,o|Excuse me. Do you know who I am?','That is not a good look for you, bird.'],
      jump:['b|Whoa! Not the hair!','b,nw|Not the phone! Not the phone!'], stare:['Interesting. Very marketable.'], shrug:['s|Win some, lose some.'], none:['Busy. Sorry.'] },
    4:{ see:['They’re like us, really. Just trying to be seen.','G|A gull in sunglasses. Hiding something sad, probably.','V|A crow in a scarf. Finally, someone who gets it.',
          'Nobody understands birds.','27,su|What a strange, sad, lovely summer.'],
      stare:['Look at his eyes. He’s been through things.','He’s different. Like me.','Even the birds are lonely here.','n|Do you see me? Really see me?','C|{pal}, don’t you think he looks a bit sad?',
          'ag|You came back. Nobody ever comes back.','nw|This would make a beautiful poem. Nobody would read it.','s,o|Of course. Even the birds take from me.','s,w|He only did it because he was hungry. I understand.',
          '89|All these lights, and everyone so lonely.'],
      closer:['Come here. You’re just misunderstood.','You and me, bird. Outsiders.'], toss:['Here. Something lovely should happen today.'],
      back:['b|Oh! You frightened me.','Please. I need a little space.'], jump:['b|Oh! My heart.'], shrug:['s|It’s fine. Nothing lasts anyway.'], none:['Sigh.'] },
    5:{ see:['G|Herring gull. Adult. Unusual eyewear.','V|A crow. They can tell faces apart, you know.','Interesting.','Hm. Noted.'],
      stare:['Fascinating.','V|Crows remember faces. He’ll remember mine.','G|Gulls can drink seawater. Did you know that?','Don’t mind me. I’m only observing.','n|He’s watching me watch him.',
          's|Stealing food from people. Textbook.','s,o|Noted.','l|He has been standing there a while. Interesting.','27|I read about birds like these in a library book.',
          'nw|There’s a study on this. Gulls watch what you pick up.'],
      back:['Please don’t come closer.','Personal space. Thank you.','b|That was unnecessary.'], shrug:['s|Expected.','Predictable.'], none:['…','Hm.'], jump:['b|!'] },
    6:{ see:['Is that bird following us?','Don’t look at it. Don’t look at it.','G|Why’s a gull wearing sunglasses? What’s he hiding?','V|A crow. That’s a bad sign, you know.',
          'C|{pal}, hold your bag.'],
      guard:['Not my food, not my food!','n|Don’t even think about it.','I knew this would happen.','C|{pal}, hold your food tight. Tight!','l|Why is he still here? What does he want?',
          'ag|It’s the same one. It’s the same one!','nw|I read they’re getting bolder every year.','27|Hold on to your hat, they’ll take anything.'],
      back:['Easy… easy…','Nope. Nope. Nope.','n|Stay right there, bird.','s|They’re getting bolder. I said so.'], jump:['b|Aah! It came right at me!','b|It’s attacking! It’s attacking!','b|Help!','s,o|Aah! It took it right out from under me!','s,w|Did it bite you? Did it bite you?'],
      shoo:['Get away! Go!','Shoo! Shoo! Somebody help!','s|Thief! There’s a thief!','s,o|He took it! Did you see? He took it!','Watch your food, everybody!'],
      flee:['I’m leaving. I’m leaving!','That’s it, I’m going inside.'], scold:['s,o|That was mine! I knew it!'], stare:['Don’t move. Maybe he won’t see us.'], none:['…'] },
    7:{ see:['Ha! Look at that bird!','G|A gull with shades! Best day ever!','V|A crow in a scarf! I love it!','27|Now that’s a sight worth the train fare!','89|Totally radical bird!',
          'nw|Okay, this town is weird. I love it.'],
      call:['C|{pal}! {pal}! Come look at this!','Everybody, come see!','Hey! Over here! You have to see this bird!','G|Over here! A gull in sunglasses!','V|Over here! The crow’s got a scarf!',
          '27|Fellas! Come see this!','89|Dude, get over here!','nw|Guys guys guys, come here!'],
      clap:['Ha! Do it again!','b|Whoa! Again! Again!','s|Ha! Respect!','s,o|Ha! He got me! Fair enough!','s,w|Ha! Did you see that? Legend!','ag|You’re back! My favorite bird!'],
      closer:['Can I pet him? I’m going to pet him.','Hi, buddy! Hi!'], toss:['Here, catch!','Let’s see if he catches it!'], film:['nw|I have to get this.','89|Get the camera!','27|Somebody get a picture!'],
      jump:['b|Woo!'], shrug:['s|Ha! Easy come, easy go.'], none:['Ha!'] },
    8:{ see:['That bird’s got a lot of nerve.','G|Nice shades, tough guy.','V|Something about that crow. I don’t like it.','27|Look at that bird strut. Like he owns the place.'],
      chase:['Get outta here!','Hey! Beat it!','Not on my watch.','You want some? Come on!','s,o|Give that back!','s,o|Nobody takes from me. Nobody!','l|Still here? That’s it.',
          'ag|You again? You never learn.','G|Come here, sunglasses!','V|Come here, scarf!','27|Scram, you mug!','89|Take a hike, bird!'],
      shoo:['Beat it.','Move it.'], scold:['s,w|Somebody ought to teach that bird a lesson.','Don’t look at me like that.'], stare:['Go ahead. Try it.','n|Don’t even think about it, pal.'],
      jump:['b|Hey!'], none:['Hmph.'] },
    9:{ see:['Mm. Nice day.','Huh. A bird.','Whatever makes him happy.'],
      none:['Mm.','Nice day for it.','…','Huh.','Live and let live.','md|Mm-hm.'],
      shrug:['s,o|Eh. I wasn’t that hungry anyway.','s|Let him have it. Everybody’s got to eat.','It’s fine. It’s all fine.','There’s room for everybody.'],
      toss:['Sure, have some.'], jump:['b|Whoa. Okay.'], stare:['Hi, bird.'] } };
  // children, whatever their nature
  const K={ see:['Look! A bird!','G|Mom! The bird has sunglasses!','V|The crow has a scarf!'],
    closer:['Birdie!','G|Mom! Mom! A bird with glasses!','V|Mommy, the crow has a scarf!','Can I keep him?','Here, birdie birdie!'],
    chase:['I’m gonna catch it!','Get him!','Raaaah!'], clap:['Again! Again!','Do a trick!'], toss:['Here, birdie, have my {food}!'],
    jump:['Aah! It flew at me!'], flee:['Mommy!','Daddy!'], none:['…'] };
  // when nothing written for the nature fits
  const GEN={ shoo:['Shoo!','Go on, get!','Scat!'], back:['Whoa, whoa.','Easy there.'], closer:['Well, hello there.','Hey there, bird.'], toss:['Here you go!','Here, have some {food}.'],
    guard:['Not my lunch!','Mine. All mine.'], call:['Hey! Come look!'], flee:['Nope!','I’m out of here!'], film:['Hold still!','27|Hold still for the picture!','md|Smile, bird!'],
    chase:['Get outta here!','Scram!'], clap:['Ha!','Bravo!'], jump:['Whoa!','Yikes!','27|Good gravy!'], scold:['Hey! Cut that out!','Shame on you!'], stare:['Huh.','Well, look at that.'],
    shrug:['Eh.','Oh well.'], none:[] };
  // the neighbours, a moment later: what they make of what someone else just did
  const PR={
    feed:['e1|Don’t feed them! It only encourages them.','e1,nw|There’s a sign. Don’t feed the birds.','e2|Aww, that’s so sweet.','e3,nw|Wait, do that again, I wasn’t filming.',
      'e4|That’s beautiful, actually.','e5|Now they’ll all come.','e6|Now they’ll never leave us alone!','e7|Ooh, can I feed him too?','e8|You’re making it worse.','e9|That’s nice.',
      'k|Can I feed him? Can I?'],
    chase:['e1|Stop that! Leave the poor bird alone.','e2|Leave him be! He’s only hungry!','e3,md|Ha! Somebody film this.','e4|Why does everyone have to be so cruel?','e5|Interesting technique.',
      'e6|Careful! They peck!','e7|Ha! Go get him!','e8|Get him!','e9|Let it go, man.','k|Get him! Get him!'],
    film:['e1|Are you really taking pictures of a bird?','e2|Get one of me with him!','e3,md|Send me that.','e3,27|Get one of me next!','e4|Everyone wants a picture. Nobody really looks.',
      'e5|Hm.','e6|Don’t get too close to it.','e7|Me too! Me too!','e8|It’s a bird. Move on.','e9|Cute.','k|Can I see? Can I see?'],
    alarm:['What happened?','What? What is it?','e1|Stay calm, everyone.','e2|Is everyone all right?','e3|Relax, it’s a bird.','e4|Oh no. Oh no.','e5|It’s just a bird.',
      'e6|Where? Where?!','e7|What? Where? Let me see!','e8|Relax. I got this.','e9|Huh? Oh.','k|Mommy, what’s happening?'],
    call:['Coming!','What? What is it?','Where?','Ooh, let me see!','e5|I’ll look from here.','e9|In a minute.','e8|This better be good.','e1|Don’t get too close.','e2|Oh, how sweet!',
      'e6|Is it safe?','k|Wait for me!'],
    flee:['What happened?','Was it the bird?','e8|Coward.','e7|Ha!','e6|Should we run too?','e9|Huh.','k|Why is he running?'] };
  // and what each nature does about it
  const P_ACT={ feed:['', 'scold','clap','film','stare','stare','guard','clap','stare','none'], chase:['', 'scold','scold','film','stare','stare','back','clap','clap','shrug'],
    film:['', 'shrug','clap','film','stare','stare','stare','closer','shrug','none'], alarm:['', 'stare','stare','shrug','back','stare','jump','stare','stare','none'],
    call:['', 'closer','closer','closer','closer','stare','closer','closer','closer','none'], flee:['', 'stare','stare','shrug','stare','stare','back','clap','shrug','none'] };
  // the giver, as the bird takes what they tossed; and the payer, when a Three has had the picture
  const GIFT=['Enjoy, little guy!','There you go!','e1|Just this once.','e2|There you go, sweetheart!','e2|Good boy!','e3|Pleasure doing business.','e4|At least someone’s happy.','e5|As expected.',
    'e6|Okay. Now go away.','e7|He caught it! Ha!','e8|Don’t get used to it.','e9|Enjoy.','k|He ate it! He ate it!'];
  const PAY=['Perfect. You earned it. Here.','A professional! Here, take this.','27|Here’s something for your trouble, bird.','nw|That’s the shot. Here’s your fee.','89|Beautiful! Here, buy yourself something.'];
  // the chaser, when the bird stayed on the ground too long
  const CAUGHT=['Ha! Gotcha!','That’s mine now.','e8|Who’s the boss? Huh?','e8|And stay out!','e1|That will teach you.','e6|I did it! I actually did it!'];
  const CAUGHT_NONE=['Nothing on you? Get lost.','Empty-handed. Figures.'];
  const BIRD_LINES={
    caughtG:['Hey! My snack!','Okay, okay! Easy!','That’s assault, pal!'], caughtV:['Unhand me!','Fine! Take it!','Every time.'],
    brokeG:['Joke’s on you. I’m broke.'], brokeV:['Nothing to take, pal.'],
    giftG:['Now that’s hospitality.','You’re a sweetheart.','Grazie!'], giftV:['Much obliged.','Don’t mind if I do.','Finally, some manners.'],
    payG:['Pleasure doing business.','I’m a natural.'], payV:['Modeling pays.','Same time tomorrow?'],
    warnG:['Tough customer, Vin. Up, up!','Hothead coming! Fly!','Here comes the muscle! Wings, Vin!'],
    warnV:['Here comes the bruiser. Get off the ground!','Tony! The tough customer! Move!','Heads up. That hothead’s coming.'] };
  // the two of them sizing people up, out loud, the way two wiseguys would: no numbers, no letters, just what kind of a so-and-so.
  // Before a '|': m or f, for a man or a woman only; k, for a child only; 27, 89 or nw, for that time only.
  // {Hes} {Hell} {he} {him} {his} {guy} become He’s or She’s, he or she, guy or gal (and guy becomes kid for a child).
  const READ={
    V:['',
      ['Oh, I know that type of {guy}. Straightens the pictures in other people’s houses.','Fussbudget. Wants the whole world ironed flat.','Hall monitor. Every boardwalk’s got one.',
       'Stickler. {Hes} gonna write us a ticket.','Goody two-shoes. Lives by the rules, and judges the rest of us.','89|Neat freak. Bet {he} irons {his} jeans.','k|Teacher’s pet, that kid.','29|Penny-pincher. Counted every nickel before the crash, and twice since.'],
      ['Bleeding heart over here. Stick close, that kind shares.','{Hes} a sucker for a sad face. Look hungry, Tony.','Soft touch. Give {him} the eyes.',
       'f|Mother hen. She’ll feed the whole flock.','m|Big softie. He’ll feed the whole flock.','Pushover. In the nicest way.','k|Sweet kid. That kind shares.','29|Soft touch. Even this year, that kind shares.'],
      ['Big shot. Everything’s for the picture. Hold still, maybe get paid.','Show-off. All shine.','Glory hound. If nobody sees it, it didn’t happen.',
       '27|A real swell. Look at the shine on them shoes.','89|Yuppie. Corner office or bust.','nw|Influencer. We’re content now, Tony.','m|Mister Big Deal.','f|Miss Big Deal.','29|Paper millionaire. Was, anyway. Till Thursday.'],
      ['Moody type. Feels everything twice.','Tortured soul. Thinks nobody understands {him}. Might be right.','Artistic type. I like {him}.',
       'Sad sack. Don’t take it personal, Tony.','89|Brooding type. Sad records, I bet.','29|Down in the dumps. Can’t blame {him}, this week.'],
      ['Egghead. Watching us more than we’re watching {him}.','Clams up and takes notes. Smart cookie.','Wallflower. Keeps {his} distance.',
       'Brainy type. Don’t try nothing cute.','nw|Lurker. Watches everything, says nothing.','29|Egghead. Probably saw the crash coming and told nobody.'],
      ['Worrywart. Spook that one and the whole boardwalk hears about it.','Nervous Nellie. Checks the exits twice.','Scaredy-cat. Expects the worst, and tells everybody.',
       'Jumpy. Real jumpy. Easy, Tony.','29|Worrywart. Taking the crash personal.'],
      ['Live wire. {Hell} bring the whole gang over.','Party animal. Can’t sit still.','Always after the next good time, that one.',
       'm|Good-time Charlie. Always after the next good time.','27,f|A flapper. Can’t sit still.','f|Life of the party, that one.','29|Live wire. Didn’t hear about the crash, or don’t care.'],
      ['Tough customer. Watch it. That one chases.','Hothead. Don’t get caught on the ground near that one.','m|Bruiser. I know that type of guy. Don’t make eye contact.',
       'f|Tough cookie. Don’t get caught on the ground near her.','Bully. Feet off the ground, Tony.','k|Little hothead. Watch your tail feathers.','29|Tough customer. Lost money this week. Stay clear.'],
      ['Out to lunch. Wouldn’t notice if we landed on {his} head.','Cool cucumber. Peace at any price.','Easy-going. Nothing bothers {him}.',
       'Lights on, nobody home.','nw|Earbuds in, world off.','29|Cool cucumber. Market fell, {he} didn’t notice.']],
    G:['',
      ['Fussbudget. Bet {he} folds {his} napkins.','Goody two-shoes. No crumbs from this one, Vin.','Oh, I know the type. Tsk-tsk-tsk, all day long.',
       'Wet blanket. Straight as a ruler, and twice as much fun.','Stickler. Bet {he} counts the boards.','29|Penny-pincher. No crumbs from this one, Vin. Not this year.'],
      ['Bleeding heart over here! Free lunch, Vin!','{Hes} a sucker for a hungry bird. Watch this.','Soft touch. Heart of gold, and a sandwich, I hope.',
       'Pushover. My kind of people.','f|She’s a sucker for a sad face. Look pitiful, Vin.','m|He’s a sucker for a sad face. Look pitiful, Vin.','k|Nice kid. Bet the kid shares.','29|Bleeding heart. Hard times, and still a sucker for a hungry bird.'],
      ['Big shot. Strike a pose, Vin, there’s money in it.','Show-off. I respect that.','Oh, I know that type. Smile for the camera.',
       'Glory hound. Stick with me, Vin, we’re gonna be famous.','m|Mister Big Deal over here.','f|Miss Big Deal over here.','89|Hotshot. Shoulder pads and all.','nw|Influencer. Get my good side.','29|Big shot. Was. Lost {his} shirt Thursday, I bet.'],
      ['Moody type. Probably writes poems about me.','Sad sack. Heavy, man.','Big feelings on this one. Tread light.',
       'Artistic type. Moody. I dig it.','89|Brooding type. Bet {he} listens to sad records.','29|Sad sack. Lost {his} shirt in the market, looks like.'],
      ['Egghead. Knows too much.','Quiet type. Just watching. Creepy.','Know-it-all. Bet {he} could name every bird on this beach.',
       'Bookworm. Nothing in it for us.','nw|Lurker. Watches everything, never posts.','29|Egghead. Bet {he} sold in September.'],
      ['Nervous Nellie. Make a move and {he} screams the place down.','Jumpy. Nervous as a clam at a chowder party.',
       'Oh, I know that type of {guy}. Sees a bird, thinks it’s the end of the world.','Worrywart. Don’t sneeze, Vin.','Scaredy-cat. Watch this. Boo! Kidding.','29|Nervous Nellie. Checks {his} wallet every two steps.'],
      ['Party animal! Let’s go, Vin!','Live wire. This one’s fun.','Oh, I know that type. Never met a good time {he} didn’t like.',
       'Live wire! Bet {he} brings friends.','89|Party animal! Totally radical.','k|Wild kid. I like this kid.','29|Party animal! Didn’t hear about the crash, I guess.'],
      ['m|Tough guy. I’d keep my distance.','f|Tough cookie. I’d keep my distance.','Hothead. Don’t make eye contact.',
       'Muscle. That one’ll take the food right outta your beak.','Oh, I know that type of {guy}. Fly first, ask questions later.','Tough customer. Not on the ground, Vin.','29|Tough customer. Bad week. Don’t make it worse, Vin.'],
      ['Out to lunch. Asleep with {his} eyes open.','Cool cucumber. Nothing bothers this one.','Lights on, nobody home.',
       'Easy-going. Could land on {his} hat.','Daydreamer. We could steal {his} lunch and {he}’d thank us.','29|Out to lunch. Whole market fell, and {he} slept through it.']] };
  // and now and then a word on how they go about it (one of the four sides of their nature, said in slang). Before a '|', x and a
  // number: not for that nature, where it would fight the line before it (no "Lights on, nobody home. Got the whole day planned.")
  const MANNER={ E:['x5,x9|Loudmouth, too.','x5,x9|And {he} never shuts up.'], I:['x6,x7|Keeps it all bottled up, though.','x2,x3,x7|Clams up around strangers.'],
    S:['x4,x9|Feet on the ground, that one.','x2,x4,x7,x9|No-nonsense.'], N:['x1,x6,x8|Head in the clouds.','x1,x6,x8|Dreamer, too.'],
    T:['x2,x4,x7|Cold fish, though.','x4,x7,x9|All business.'], F:['x1,x5,x8|Heart on {his} sleeve.','Soft as butter underneath.'],
    J:['x7,x9|Runs on a schedule.','x7,x9|Got the whole day planned to the minute.'], P:['x1,x6|Wings it. Like us.','x1,x6|Flies by the seat of {his} pants.'] };
  // the one sized up, overhearing: nobody here speaks bird, but they know squawking aimed at them when they hear it, and answer by
  // their nature as if they had caught every word (r, for 'read', in what each nature tends to do, below)
  const BACK={
    1:{ scold:['Are those birds squawking at me? The nerve.','Excuse me. I heard that. Well, I heard something.','Don’t you take that tone with me, bird.',
          '27|I will not be squawked at on a public boardwalk.','nw|Is that bird judging me? Unbelievable.','89|Somebody ought to fine those birds for noise.'],
        shoo:['Go on. Gossip somewhere else.','Shoo! Go talk about somebody else.'], stare:['I know what you’re saying. I don’t care for it.'] },
    2:{ toss:['Aww, were you calling me? Here you go, honey.','You were talking about me, weren’t you? Here, have some {food}.','Is that a hello? Here, sweetheart.',
          '89|Aw, he’s talking to me! Here, babe.','nw|Okay, okay, I hear you. Here.'],
        closer:['Are you talking to me? Aren’t you sweet!','Hi! Yes, you! I hear you!','You two have a lot to say, don’t you?'], clap:['Oh, they’re chatty today!'] },
    3:{ film:['Even the birds know who I am.','Talking about me? Good. Hold still, I’ll get you in the shot.','nw|They noticed me. Okay, film this.',
          '89|See? Even the birds know a winner.','27|Ha! Fame at last. Hold still for the picture.'],
        clap:['That’s right. Talk me up.'], closer:['Go on, tell me more.'], stare:['Was that about me? It was about me.'] },
    4:{ stare:['Even the birds are talking about me.','They see it too. I knew it.','Go on. Say it. Everybody else does.','Nobody understands me. Not even the gulls.',
          '89|Even the birds can tell.'], back:['Please. Not today.'], closer:['You understand, don’t you? You two understand.'] },
    5:{ stare:['Interesting. They call out at particular people.','That was aimed at me. Curious.','Fascinating. I’m being discussed.','Hm. Noted.',
          'nw|There’s a study on this, you know. Birds that know faces.'], back:['I’d rather not be discussed.'], none:['…'] },
    6:{ back:['Why are they squawking at me? What do they know?','Is something on me? Is there something on me?','They’re talking about me. I knew it.'],
        jump:['Aah! They’re plotting something!','What? What did I do?'], guard:['Not my lunch! I heard you!','They’re planning it. They’re planning it right now.'],
        shoo:['Go away! Go gossip somewhere else!'] },
    7:{ clap:['Ha! Are they talking about me? Say it again!','Ha! I love these birds!','Hey! What are you two saying?'],
        call:['Guys! The birds are talking about me!','C|{pal}! The birds are talking about me!','nw|Guys, the birds are roasting me!','89|Dude! The birds are talking to me!',
          '27|Fellas! The birds have taken a shine to me!'], closer:['Hey, buddy! Was that for me?'] },
    8:{ chase:['You squawking at me? Huh?','What’d you say? Say it again!','Talking about me? Come here!','27|Say that to my face, bird!','89|You got a problem, bird?',
          'nw|Oh, you want to talk? Let’s talk.'], scold:['Watch your mouth, bird.','I heard that.'], stare:['Keep talking. See what happens.'] },
    9:{ none:['Mm?','Huh. Chatty birds.','…'], shrug:['Talk all you like.','Whatever you say, birds.','They’re probably right.'], stare:['Hi, birds.'] } };
  // how likely each nature is to answer at all (the outgoing more, the inward less)
  const BACK_PR=[0, 0.7, 0.6, 0.6, 0.5, 0.35, 0.7, 0.7, 0.75, 0.25];
  const PRON={ m:{Hes:'He’s', Hell:'He’ll', he:'he', him:'him', his:'his', guy:'guy'}, f:{Hes:'She’s', Hell:'She’ll', he:'she', him:'her', his:'her', guy:'gal'}, k:{guy:'kid'} };
  // (each line is read once into its tags and its words)
  const prep=a=>a.map(s=>{ const i=s.indexOf('|'); return i<0 ? {tg:[], s} : {tg:s.slice(0,i).split(','), s:s.slice(i+1)}; });
  const prepAll=o=>{ for(const k in o) o[k]=prep(o[k]); return o; };
  for(const e in L) prepAll(L[e]); prepAll(K); prepAll(GEN); prepAll(PR);
  for(const b in READ) READ[b]=READ[b].map((a,i)=>i?prep(a):a); prepAll(MANNER); for(const e in BACK) prepAll(BACK[e]);
  const PAID_P=prep(['Pleasure doing business.','A natural. Truly.','27|Wait till they see this picture back home.','89|That one’s going on the fridge.','nw|Tagging you. Somehow.']);
  const GIFT_P=prep(GIFT), PAY_P=prep(PAY), CAUGHT_P=prep(CAUGHT), CAUGHT_NONE_P=prep(CAUGHT_NONE);

  // ---------- CHOOSING: what fits the moment, the person and the year ----------
  const ACT_W={   // what each nature tends to do: when the bird lands near (n), buzzes them (b), hangs about (l), takes their food (s), or someone else's (w)
    1:{ n:{scold:3, shoo:3, stare:1, none:1}, b:{scold:3, jump:1, shoo:2}, l:{scold:3, shoo:2}, s:{scold:4, chase:1, shoo:2}, w:{scold:3, stare:2, shrug:1}, r:{scold:4, shoo:2, stare:1} },
    2:{ n:{toss:4, closer:3, clap:1, none:0.5}, b:{jump:1, clap:1, stare:1, closer:1}, l:{toss:4, closer:2}, s:{shrug:2, toss:2, clap:1}, w:{stare:1, shrug:2, toss:1}, r:{toss:3, closer:3, clap:1} },
    3:{ n:{film:4, closer:1, none:1}, b:{film:2, jump:1, stare:1}, l:{film:4, closer:1}, s:{scold:1, film:2, shrug:1}, w:{film:3, clap:1}, r:{film:3, clap:1, closer:1, stare:1} },
    4:{ n:{stare:3, closer:2, none:1}, b:{stare:2, jump:1, back:1}, l:{stare:2, closer:2, toss:1}, s:{stare:2, shrug:1, back:1}, w:{stare:2, shrug:1}, r:{stare:4, back:1, closer:1} },
    5:{ n:{stare:3, back:2, none:2}, b:{back:2, stare:2, jump:1}, l:{stare:2, back:2, none:1}, s:{stare:2, back:1, shrug:2}, w:{stare:3, none:1}, r:{stare:4, back:1, none:1} },
    6:{ n:{back:3, shoo:2, guard:3, stare:1}, b:{jump:3, back:2, guard:2, flee:1}, l:{guard:3, back:2, shoo:2}, s:{shoo:3, jump:2, scold:1}, w:{guard:3, back:2, stare:1}, r:{back:3, jump:2, guard:2, shoo:1} },
    7:{ n:{call:3, clap:2, closer:2, film:1, toss:1}, b:{clap:3, call:2, jump:1}, l:{call:2, closer:2, toss:2}, s:{clap:3, shrug:1}, w:{clap:3, call:1}, r:{clap:3, call:2, closer:2} },
    8:{ n:{chase:3, shoo:2, stare:1, scold:1}, b:{chase:2, shoo:2, scold:1}, l:{chase:4, shoo:1}, s:{chase:5, scold:1}, w:{scold:1, chase:1, stare:1}, r:{chase:4, scold:2, stare:1} },
    9:{ n:{none:5, shrug:1, stare:1, toss:1}, b:{none:3, jump:1, shrug:1}, l:{none:3, toss:1, shrug:1}, s:{shrug:3, none:2}, w:{none:4, shrug:1}, r:{none:4, shrug:2, stare:1} } };
  const KID_W={ n:{closer:3, chase:2, clap:2, toss:1, none:1}, b:{jump:2, clap:2, flee:1, chase:1}, l:{closer:2, chase:2, toss:1}, s:{clap:2, chase:1, none:1}, w:{clap:2, none:1} };
  const KID_ACTS=new Set(['closer','chase','clap','toss','jump','flee','none']);
  function pickW(w){ let t=0; for(const k in w) t+=w[k]; if(!(t>0)) return null; let v=Math.random()*t; for(const k in w){ v-=w[k]; if(v<=0) return k; } return null; }
  function mindFits(q, a){ if(q.pose===4 || q.pose===6) return a==='none'; if((q.pose===2 || q.pose===7) && MOVING.has(a)) return false; return true; }
  function mindChoose(q, mi, stim, o){
    const T=mi.kid ? KID_W : ACT_W[mi.e], w=Object.assign({}, T[stim==='s' ? (o.own?'s':'w') : stim] || T.n), Lt=mi.lt;
    const a0=mi.kid ? null : acCasting.actor(q,mi);
    // In a repeat encounter let quieter alternatives compete, without adding
    // actions that conflict with this situation, pose, or the player's inventory.
    const previous=W.t-mi.reactedAt<90 ? mi.previousGesture : null;
    if(mi.kid && mi.e===6) w.flee=(w.flee||0)+2;   // (a worried child runs to its mother)
    const free=mindFree(q);
    if(typeof townBias==='function') townBias(q, mi, w, stim, me());   // (what they remember of this bird, or have heard of it, tilts what they do: g_town)
    for(const a in w){ let f=a0 ? acCasting.weight(a0,a,previous) : 1;
      if(Lt[0]==='E' && BIG.has(a)) f*=1.5; if(Lt[0]==='I' && SMALL.has(a)) f*=1.5;
      if(Lt[2]==='F'){ if(a==='toss') f*=1.6; if(a==='closer') f*=1.3; if(a==='scold') f*=0.7; }
      if(Lt[2]==='T'){ if(a==='scold') f*=1.3; if(a==='shoo') f*=1.2; if(a==='toss') f*=0.6; }
      if(Lt[3]==='P'){ if(a==='closer') f*=1.3; if(a==='clap') f*=1.2; if(a==='film') f*=1.2; }
      if(Lt[3]==='J'){ if(a==='none') f*=1.4; if(a==='shrug') f*=1.2; }
      if(a==='toss' && (mi.tossed || W.t<MIND.tossT || !mindFoods().length)) f=0;
      if(a==='chase' && mi.caught) f*=0.3;
      if(!mindFits(q, a) || (!free && a!=='none')) f=0;
      w[a]*=f; }
    return pickW(w) || 'none'; }
  let _fameT=-99, _fame=false;
  function mindCtx(q, mi, stim, o, B){ const gl=B.gull, era=ERA();
    if(TODAY() && W.t-_fameT>10){ _fameT=W.t; try{ _fame=fold().claims.length>=3; }catch(_){ _fame=false; } }
    const th=o.thing, nm=th ? String(th.name).replace(/^(a |an |some |half a |somebody’s )/,'') : null;
    const c={ stim, own:!!o.own, era, lt:mi.lt, e:mi.e, kid:mi.kid, gull:gl, ag:mi.mem[gl?'G':'V']>(stim==='n'?1:0) || o.again,
      pal:o.pal || null, fame:TODAY() && _fame, food:o.food ? String(o.food.name).replace(/^(a |an |some |half a )/,'') : (th && th.food ? nm : null),
      thing:nm, isFood:th ? !!th.food : null, marvel:o.marvel||null, price:o.price||null };
    return typeof townCtx==='function' ? townCtx(q, B, c) : c; }   // (and what they remember of this bird, or have heard: g_town)
  function lineOk(tg, c){ let st=0, stOk=false, er=0, erOk=false, en=0;
    for(const t of tg){
      if(t==='n'||t==='b'||t==='l'||t==='s'){ st=1; if(t===c.stim) stOk=true; }
      else if(t==='27'||t==='29'||t==='89'||t==='nw'||t==='md'){ er=1; if(t===c.era || (t==='27' && c.era==='29') || (t==='md' && (c.era==='89' || c.era==='nw'))) erOk=true; }
      else if(t==='su'){ if(c.era==='29') return 0; }
      else if(t.length===1 && 'EISNTFJP'.indexOf(t)>=0){ if(c.lt.indexOf(t)<0) return 0; }
      else if(t==='G'){ if(!c.gull) return 0; } else if(t==='V'){ if(c.gull) return 0; }
      else if(t==='C'){ if(!c.pal) return 0; } else if(t==='ag'){ if(!c.ag) return 0; }
      else if(t==='o'){ if(!c.own) return 0; } else if(t==='w'){ if(c.own) return 0; }
      else if(t==='fd'){ if(c.isFood!==true) return 0; } else if(t==='mo'){ if(c.isFood!==false) return 0; }
      else if(t==='fm'){ if(!c.fame) return 0; }
      else if(t==='rb'||t==='fr'||t==='ct'||t==='ht'||t==='hp'||t==='sn'){ if(!c[t]) return 0; }   // (a bird they know again, or have heard about: g_town)
      else if(t==='k'){ if(!c.kid) return 0; en=2; }
      else if(t.charAt(0)==='e'){ if(c.kid || +t.slice(1)!==c.e) return 0; en=1; } }
    if(c.kid && en!==2 && c.peerish) return 0;
    if((st && !stOk) || (er && !erOk)) return 0;
    return 1+tg.length*0.6+(en?3:0); }
  const _recent=[];
  function mindLine(pool, c){ if(!pool || !pool.length) return null; let t=0; const ok=[];
    for(const l of pool){ let w=lineOk(l.tg, c); if(!w) continue; if(_recent.indexOf(l.s)>=0) w*=0.12; ok.push([l,w]); t+=w; }
    if(!ok.length) return null; let v=Math.random()*t, pick=ok[ok.length-1][0]; for(const [l,w] of ok){ v-=w; if(v<=0){ pick=l; break; } }
    _recent.push(pick.s); if(_recent.length>14) _recent.shift();
    return pick.s.replace(/\{(\w+)\}/g, (m,k)=>k==='bird' ? (c.gull?'gull':'crow') : k==='Bird' ? (c.gull?'Gull':'Crow') : k==='acc' ? (c.gull?'sunglasses':'a scarf')
      : k==='pal' ? (c.pal||'Hey') : k==='food' ? (c.food||'lunch') : k==='thing' ? (c.thing||'lunch') : k==='marvel' ? (c.marvel||'thing') : k==='price' ? (c.price||'a dollar') : m); }

  // ---------- THE ENGINE: who notices, what they do, who answers ----------
  const MIND={ t:0, q:[], lineT:0, tossT:0, readT:0, still:0, talk:[], film:[], chase:[], fly:[], warnT:-99, caughtT:-99 };
  function mindReset(){ MIND.t=0; MIND.q.length=0; MIND.lineT=0; MIND.tossT=0; MIND.readT=0; MIND.still=0; MIND.talk.length=0; MIND.film.length=0; MIND.chase.length=0; MIND.fly.length=0; MIND.caughtT=-99; }
  const mindLater=(dt, fn)=>MIND.q.push({t:W.t+dt, fn});
  const _ms={};
  function mindSay(q, text, tone, delay, reaction){ const M=MIND, t=Math.max(W.t+(delay||0), M.lineT); M.lineT=t+0.5;
    mindLater(t-W.t, ()=>{ M.talk=M.talk.filter(e=>e>W.t); if(M.talk.length>=3) return;
      const life=clamp(1.7+text.length*0.04, 2.2, 4.2), ref=q, mi=mindOf(q), rp={}; M.talk.push(W.t+life);
      sayAt(()=>{ pplPos(ref,rp); return [rp.x, rp.y+52*ref.sc, rp.z]; }, text, life, tone||'ppl', 'm'+mi.id, ref, reaction); }); }
  // a friend beside them, by name, for the lines that call to one
  const _mp={};
  function mindPal(q){ pplPos(q,_mp); const x=_mp.x, z=_mp.z; let best=null, bd=40;
    for(const p of attention.around(x,z)){ if(p===q || Math.abs(p.x-x)>(p.L||0)+40 || Math.abs(p.z-z)>(p.L||0)+40) continue; const m=mindOf(p); if(!m.name) continue;
      pplPos(p,_ms); const d=Math.hypot(_ms.x-x,_ms.z-z); if(d<bd){ bd=d; best=m.name; } }
    return best; }
  function mindFoods(){ return FIND_KINDS.filter(k=>k.food && k.id!=='clam' && k.id!=='fish' && W.finds && W.finds.proto[k.id]); }
  function mindReact(q, stim, o){ o=o||{};
    if(o.delay){ const d=o.delay; o.delay=0; mindLater(d, ()=>mindReact(q, stim, o)); return null; }
    const M=MIND, B=me(), mi=mindOf(q), gl=B.gull?'G':'V';
    if(stim==='n') mi.mem[gl]++;
    // a sack of marvels on the boards: felt by their nature's drives first (g_drives), else the usual
    let act=o.act || null; const mv=!act ? marvelSeen(q, mi, stim) : null; if(mv){ act=mv.act; o.pool=mv.pool; o.marvel=mv.marvel; o.price=mv.price; }
    if(!act) act=mindChoose(q, mi, stim, o);
    const casting=mi.kid ? null : acCasting.actor(q,mi);
    const familiar=mi.mem[gl]>1;
    if(casting){mi.previousGesture=act; mi.reactedAt=W.t;}
    if(act==='toss'){ const F=mindFoods(); let t=0; for(const k of F) t+=k.w; let v=Math.random()*t; o.food=F[F.length-1]; for(const k of F){ v-=k.w; if(v<=0){ o.food=k; break; } } }
    o.pal=mindPal(q);
    const c=mindCtx(q, mi, stim, o, B); c.peerish=!!o.peer;
    // (they know this bird: from another day, from what it did to them, or from what they have been told)
    const meet=!o.pool && !mv && !o.peer && (stim==='n' || stim==='l') && c.known && W.t-(mi.metT||-99)>45 && Math.random()<(c.sn ? 0.4 : 0.8);
    if(meet){ o.pool=TOWN_MEET; mi.metT=W.t; }
    if(!o.peer && ((stim==='n' && mi.mem[gl]>=2) || stim==='l' || stim==='r')) folkMark(q, B, FK.SEEN);
    const did=act!=='none' ? mindAct(q, act, B.r.x, B.r.z) : false;
    mi.busy=W.t+(ACTS[act]||ACTS.none).d+2.5;
    // the words, more often from the outgoing (and the inward ones now and then only mutter)
    let pr=mi.e===9 && act==='none' ? 0.35 : mi.lt[0]==='E' ? 0.9 : 0.55; if((stim==='s' && o.own) || stim==='r' || mv) pr=mv && mi.lt[0]==='I' ? 0.8 : 1; if(o.peer) pr*=0.75; if(meet) pr=1;
    if(Math.random()<pr){ const pool=o.pool || (stim==='r' && !mi.kid && BACK[mi.e][act]) || (mi.kid ? K[act] : L[mi.e][act]); let line=mindLine(pool, c);
      if(!line && !o.pool) line=mindLine(GEN[act], c);
      if(line) mindSay(q, line, mi.lt[0]==='I' && !mi.kid && Math.random()<0.5 ? 'mut' : 'ppl', o.peer ? 0 : .08+(casting?.delay||0)+Math.random()*.18,
        {act,feelings:mv?.feelings,intensity:stim==='b'||stim==='s'?1.3:familiar?1.12:1}); }
    // and what follows from it
    if(mv) marvelAfter(q, mi, mv);
    if(act==='toss' && did && o.food){ mi.tossed=true; M.tossT=W.t+7; const k=o.food; mindLater(0.7, ()=>mindDrop(q, k, 'gift')); }
    if(act==='film' && did && mi.e===3 && !mi.kid && !mi.paid && !M.film.some(f=>f.q===q)) M.film.push({q, still:0, t0:q.act.t0});
    if(act==='chase' && did && !mi.kid){ M.chase.push({q, t0:q.act.t0}); mindWarn(q, mi, B); }
    if(!o.peer){ const alarm=mi.e===6 && !mi.kid && stim!=='l' && (act==='jump'||act==='shoo'||act==='back'||act==='flee'||act==='guard');
      const cat=act==='toss'?'feed' : act==='chase'?'chase' : act==='film'?'film' : act==='flee'?'flee' : null;
      if(alarm) mindPeers(q, 'alarm', 5, 80);
      else if(act==='call') mindPeers(q, 'call', 2, 90);
      else if(cat && Math.random()<0.6) mindPeers(q, cat, 2, 55); }
    return act; }
  // the neighbours: those close by, free, and not already busy with the bird
  function mindPeers(src, cat, n, rad){ pplPos(src,_mp); const x=_mp.x, z=_mp.z, list=[];
    for(const p of attention.around(x,z)){ if(p===src || Math.abs(p.x-x)>(p.L||0)+rad || Math.abs(p.z-z)>(p.L||0)+rad || !mindCan(p)) continue; const m=mindOf(p); if(W.t<m.busy) continue;
      pplPos(p,_ms); const d=Math.hypot(_ms.x-x,_ms.z-z); if(d<rad) list.push([p,d]); }
    list.sort((a,b)=>a[1]-b[1]); let k=0;
    for(const [p] of list){ if(k>=n) break; const m=mindOf(p); if(cat==='alarm' && m.e===9 && Math.random()>0.25) continue; k++; m.busy=W.t+3;
      mindLater(1.1+k*0.35+Math.random()*0.3, ()=>mindPeer(p, cat)); } }
  function mindPeer(p, cat){ const m=mindOf(p); let act=m.kid ? (cat==='call'||cat==='feed' ? 'closer' : cat==='alarm' ? 'jump' : 'clap') : P_ACT[cat][m.e];
    if(!mindFits(p, act) || !mindFree(p)) act=mindFits(p,'stare') && mindFree(p) ? 'stare' : 'none';
    mindReact(p, cat==='alarm'||cat==='call' ? 'n' : 'w', {act, peer:true, pool:PR[cat]}); }
  // a snack tossed: it flies from the hand and lands between them and the bird, for the bird to take
  function mindDrop(q, k, why){ const F=W.finds, B=me(); if(!F || !k || !F.proto[k.id]) return false;
    pplPos(q,_ms); const hx=_ms.x, hz=_ms.z, hy=_ms.y; let dx=hx-B.r.x, dz=hz-B.r.z; const l=Math.hypot(dx,dz)||1; dx/=l; dz/=l;
    const k0=groundKind(hx,hz); let p=null;
    for(const s of [30, 26, l*0.55, l-8]){ if(s<4 || s>l-4) continue; const x=B.r.x+dx*s, z=B.r.z+dz*s, g=groundAt(x,z); if(groundKind(x,z)===k0 && Math.abs(g-hy)<8){ p=[x,g,z]; break; } }
    if(!p){ const x=hx-dx*8, z=hz-dz*8, g=groundAt(x,z); if(groundKind(x,z)!==k0 || Math.abs(g-hy)>=8) return false; p=[x,g,z]; }
    // (one of the finds lying about is used: one already taken, or else the farthest from the bird)
    let it=null, far=-1; for(const o of F.list){ if(o.once || o.onTake || o.quiet || o.fly) continue; if(o.gone){ it=o; break; } const d=Math.hypot(o.x-B.r.x,o.z-B.r.z); if(d>far){ far=d; it=o; } }
    if(!it) return false;
    if(it.m && it.k!==k){ F.root.remove(it.m); it.m=null; }
    it.k=k; it.x=p[0]; it.y=p[1]; it.z=p[2]; it.gone=false; it.ph=Math.random()*6.28; it.gift=q; it.giftWhy=why;
    if(!it.m){ it.m=F.proto[k.id].clone(); F.root.add(it.m); }
    it.m.position.set(it.x, it.y+0.2, it.z); it.m.rotation.y=Math.random()*6.28; it.m.visible=true; it.gl.material=k.food ? F.glFood : F.glMoney; it.gl.visible=true;
    it.fly={x0:hx, y0:hy+40*q.sc, z0:hz, t0:W.t}; MIND.fly.push(it); return true; }
  function flyTick(){ const M=MIND; for(let i=M.fly.length-1;i>=0;i--){ const it=M.fly[i], f=it.fly; if(!f || it.gone){ it.fly=null; M.fly.splice(i,1); continue; }
      const u=Math.min(1,(W.t-f.t0)/0.6); it.m.position.set(f.x0+(it.x-f.x0)*u, f.y0+(it.y+0.2-f.y0)*u+Math.sin(u*Math.PI)*16, f.z0+(it.z-f.z0)*u); it.m.rotation.x=u*9;
      if(u>=1){ it.m.rotation.x=0; it.fly=null; M.fly.splice(i,1); } } }
  // the bird takes it: the giver is pleased (from g2_finds.js)
  function mindGift(q, it, B){ const m=mindOf(q), paid=it.giftWhy==='pay', c=mindCtx(q, m, 'n', {}, B);
    folkMark(q, B, paid ? FK.PAID : FK.FED); newsBird('pl', B, q);   // (remembered, and talked of: g_town)
    const line=mindLine(paid ? PAID_P : GIFT_P, c); if(line) mindSay(q, line, 'ppl', 0.2);
    if(Math.random()<0.5) mindLater(1.2, ()=>say(B, PICK_M(BIRD_LINES[(paid?'pay':'gift')+(B.gull?'G':'V')]), 2));
    if(q.gA && mindFree(q) && mindFits(q,'clap')) mindAct(q, m.kid ? 'clap' : (m.e===2||m.e===7) ? 'clap' : 'shrug', B.r.x, B.r.z); }
  // the bird takes something lying by someone: it was theirs, and a neighbour or two saw (from g2_finds.js)
  function mindSnatch(it, B){ let best=null, bd=60; const wit=[];
    for(const q of attention.around(it.x,it.z)){ if(Math.abs(q.x-it.x)>(q.L||0)+100 || Math.abs(q.z-it.z)>(q.L||0)+100 || !mindCan(q)) continue; pplPos(q,_ms); if(Math.abs(_ms.y-it.y)>30) continue;
      const d=Math.hypot(_ms.x-it.x,_ms.z-it.z); if(d<bd){ if(best) wit.push([best,bd]); best=q; bd=d; } else if(d<90) wit.push([q,d]); }
    if(!best) return false;
    mindReact(best, 's', {own:true, thing:it.k}); wit.sort((a,b)=>a[1]-b[1]);
    folkMark(best, B, FK.ROB); for(const [q] of wit.slice(0,4)) folkMark(q, B, FK.SAW); newsBird('th', B, best, wit.slice(0,4).map(w=>w[0]));   // (remembered, and talked of: g_town)
    for(const [q] of wit.slice(0,2)) if(W.t>=mindOf(q).busy) mindReact(q, 's', {own:false, thing:it.k, delay:0.6+Math.random()*0.6});
    return true; }
  const PICK_M=a=>a[Math.floor(Math.random()*a.length)];
  // a Three with the camera up: stand still for it, close by, and they pay
  const _mf={};
  function filmTick(dt){ const M=MIND, B=me(); for(let i=M.film.length-1;i>=0;i--){ const f=M.film[i], q=f.q, m=mindOf(q); if(!q.act || q.act.t0!==f.t0 || W.t>q.act.t1 || m.paid){ M.film.splice(i,1); continue; }
      pplPos(q,_mf); const d=Math.hypot(_mf.x-B.r.x,_mf.z-B.r.z); if(B.mode!=='air' && Math.abs(B.v)<6 && d<80) f.still+=dt; else f.still=Math.max(0, f.still-dt*0.5);
      if(f.still>=2.5){ m.paid=true; M.film.splice(i,1);
        const coins=FIND_KINDS.filter(k=>k.cents && k.cents<=25 && W.finds && W.finds.proto[k.id]).sort((a,b)=>a.cents-b.cents), k=coins.length ? coins[Math.min(1,coins.length-1)] : mindFoods()[0];
        if(!k) continue; const c=mindCtx(q, m, 'n', {}, B), line=mindLine(PAY_P, c); if(line) mindSay(q, line, 'ppl', 0);
        mindLater(0.3, ()=>{ mindAct(q, 'toss', B.r.x, B.r.z); mindLater(0.7, ()=>mindDrop(q, k, 'pay')); }); } } }
  // an Eight on the run: caught on the ground, the bird loses a snack
  function chaseTick(){ const M=MIND, B=me(); for(let i=M.chase.length-1;i>=0;i--){ const c=M.chase[i], q=c.q; if(!q.act || q.act.t0!==c.t0 || W.t>q.act.t1+0.3){ M.chase.splice(i,1); continue; }
      if(B.mode==='air' || W.t<M.caughtT) continue; pplPos(q,_mf); if(Math.hypot(_mf.x-B.r.x,_mf.z-B.r.z)<30){ M.chase.splice(i,1); mindCaught(q, B); } } }
  function mindCaught(q, B){ const m=mindOf(q), H=W.haul; if(marvelGrabbed(q, m, B)) return; const c=mindCtx(q, m, 'n', {}, B); m.caught=true; MIND.caughtT=W.t+6; folkMark(q, B, FK.CAUGHT);
    const had=H && H.food>0; if(had){ H.food--; haulSave(); hudHaul(true); burst(B.r.x, B.r.y+4, B.r.z, 0xe8c890, 10, 34, 0.5, 3); }
    const line=mindLine(had ? CAUGHT_P : CAUGHT_NONE_P, c); if(line) mindSay(q, line, 'ppl', 0.15);
    say(B, PICK_M(BIRD_LINES[(had?'caught':'broke')+(B.gull?'G':'V')]), 2);
    if(had && !W.caughtOnce){ W.caughtOnce=true; toast('Caught on the ground!', 'A tough customer got hold of you and knocked a snack loose. When one comes at you, take off.'); } }
  function mindWarn(q, m, B){ if(m.e!==8 || !m.read || W.t<MIND.warnT) return; const O=mate(); if(!O || Math.hypot(O.r.x-B.r.x,O.r.z-B.r.z)>260) return;
    MIND.warnT=W.t+20; mindLater(0.4, ()=>say(O, PICK_M(BIRD_LINES[O.gull?'warnG':'warnV']), 2)); }

  // ---------- SIZING UP: stand still near someone, and the other bird reads them out loud ----------
  function kindsLoad(){ if(W.kinds) return W.kinds; let k={}; try{ k=JSON.parse(localStorage.getItem('acw_kinds')||'{}'); }catch(_){ k={}; }
    const K={}; if(k && typeof k==='object') for(let e=1;e<=9;e++) if((k[e]|0)>0) K[e]=k[e]|0; return W.kinds=K; }
  function kindsAdd(e){ const K=kindsLoad(), first=!K[e]; K[e]=(K[e]|0)+1; try{ localStorage.setItem('acw_kinds', JSON.stringify(K)); }catch(_){}
    if(first){ const n=Object.keys(K).length; toast('★ Sized up: '+aName(e), TYPE_NOTE[e]+(n===9 ? ' That makes all nine kinds.' : ' ('+n+' of 9 kinds so far.)')); }
    mindJournal(); }
  // a line that fits the person (man, woman, child; a 1927 bather in a wool suit could be either, so no he or she), in their time
  const readOk=(o, sx, e)=>{ for(const t of o.tg){ if(t==='m'||t==='f'||t==='k'){ if(t!==sx) return false; } else if(t==='27'||t==='29'||t==='89'||t==='nw'){ const E=ERA(); if(t!==E && !(t==='27' && E==='29')) return false; }
      else if(t.charAt(0)==='x'){ if(+t.slice(1)===e) return false; } }
    const P=PRON[sx]||{}; return !/\{(\w+)\}/.test(o.s.replace(/\{(\w+)\}/g, (w,k)=>P[k]!=null?'':w)); };
  const READ_SAID=[];
  function readPick(pool, sx, e){ const ok=pool.filter(o=>readOk(o, sx, e)); if(!ok.length) return null; const fresh=ok.filter(o=>READ_SAID.indexOf(o.s)<0);
    const o=PICK_M(fresh.length ? fresh : ok); READ_SAID.push(o.s); if(READ_SAID.length>12) READ_SAID.shift(); const P=PRON[sx]||{};
    return o.s.replace(/\{(\w+)\}/g, (w,k)=>P[k]); }
  function mindRead(q, B){ const m=mindOf(q); m.read=true; MIND.readT=W.t+7; const O=mate(), R=O && Math.hypot(O.r.x-B.r.x,O.r.z-B.r.z)<220 ? O : B;
    const sx=m.kid ? 'k' : q.kind==='bather' ? '' : m.fem ? 'f' : 'm';
    let line=readPick(READ[R.gull?'G':'V'][m.e], sx, m.e) || 'Oh, I know that type.';
    // (one of their four sides that sits well with what was just said, if any does)
    if(Math.random()<0.35){ const fit=m.lt.split('').filter(c=>MANNER[c].some(o=>readOk(o, sx, m.e)));
      const add=fit.length ? readPick(MANNER[PICK_M(fit)], sx, m.e) : null; if(add) line+=' '+add; }
    say(R, line, clamp(2.2+line.length*0.035, 2.6, 4.6)); mindLater(0.6, ()=>kindsAdd(m.e));
    // and they may have heard it
    if(!m.kid && Math.random()<BACK_PR[m.e]*(m.lt[0]==='E' ? 1.2 : 0.8)) mindReact(q, 'r', {delay:1.5+Math.random()*0.7}); }
  function mindJournal(){ if(!W.hud) return; const el=W.hud.querySelector('.journal .kinds'); if(!el) return; const K=kindsLoad(); let n=0, h='';
    for(let e=1;e<=9;e++){ if(K[e]) n++; h+=K[e] ? `<span>${TYPE_NAME[e].charAt(0).toUpperCase()+TYPE_NAME[e].slice(1)}<small>${TYPE_WANT[e]}</small></span>` : `<span class="no">? ? ?</span>`; }
    el.querySelector('b').textContent='People, sized up: '+n+' of 9 kinds';
    el.querySelector('p').textContent=n ? 'Everyone here has a nature: what they want, and how they go about it.' : 'Land near someone and stand still: the other bird will size them up.';
    el.querySelector('.kl').innerHTML=h; }
  const mindTalking=()=>MIND.talk.some(e=>e>W.t+0.4);
  // a remark about the bird going by, in the person's own voice (for the chatter in g_life.js)
  function mindRemark(q, B){ if(!mindCan(q) || Math.random()<0.5) return null; const m=mindOf(q), c=mindCtx(q, m, 'n', {pal:mindPal(q)}, B);
    const line=mindLine(m.kid ? K.see : L[m.e].see, c); return line ? [line] : null; }

  // ---------- EACH FRAME ----------
  function mindTick(dt){ const M=MIND;
    for(let i=0;i<M.q.length;i++){ const e=M.q[i]; if(e.t<=W.t){ M.q.splice(i--,1); e.fn(); } }
    flyTick(); filmTick(dt); chaseTick();
    M.t-=dt; if(M.t>0) return; M.t=0.25;
    if(!W.on || W.cover || IN.room || GATE.ph || IN.ph || !PPL.rec.length){ attention.pause(); return; }
    const B=me(), r=B.r, gnd=B.mode!=='air', fast=B.mode==='air' && B.v>110;
    attention.observe(B);
    if(gnd && Math.abs(B.v)<6) M.still+=0.25; else M.still=0;
    const near=[];
    for(const q of attention.around(r.x,r.z)){ if(Math.abs(q.x-r.x)>(q.L||0)+130 || Math.abs(q.z-r.z)>(q.L||0)+130 || !mindCan(q)) continue;
      pplPos(q,_ms); const d=Math.hypot(_ms.x-r.x,_ms.z-r.z); if(d<120) near.push([q, d, r.y-(_ms.y+26*q.sc)]); }
    if(!near.length) return;
    near.sort((a,b)=>a[1]-b[1]); if(near.length>30) near.length=30;
    let started=0, readDone=false;
    for(const [q,d,dy] of near){ const m=mindOf(q); let stim=null;
      if(gnd && d<62 && Math.abs(dy)<40){ if(W.t-m.lastNear>20) stim='n'; m.nearT+=0.25; if(m.nearT>6 && !m.lingered){ m.lingered=true; stim=stim||'l'; } m.lastNear=W.t; }
      else { m.nearT=0; if(W.t-m.lastNear>20) m.lingered=false; }
      if(!stim && fast && d<50 && dy>-12 && dy<45 && W.t-m.buzzT>6){ m.buzzT=W.t; stim='b'; }
      // (a few at a time: not the whole crowd in one breath)
      if(stim && started<2 && W.t>=m.busy && (stim!=='n' || Math.random()<(d<40?0.85:0.55))){ started++; mindReact(q, stim); }
      if(!readDone && M.still>=1 && W.t>=M.readT && !m.kid && !m.read && d<50 && q.pose!==4){ readDone=true; mindRead(q, B); } } }
