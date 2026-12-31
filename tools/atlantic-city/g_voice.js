  // Atlantic City speech. No network work at the cover. Bubble text stays authoritative.
  const acSpeech=(()=>{
    const root='ac-voices/', labels=['All voices','Cast only','Voices off'];
    // (build, face, age; and how far the voice is moved from its recording, in semitones: it keeps them apart from each other)
    const sizes={tony:[96,96,29],vinny:[99,100,33],augie:[88,112,52,2.6],don:[126,110,64,-1.2],skuaboss:[122,124,50,-2.4],nicky:[92,92,28,-.2],
                 sal:[90,84,38,2.9],crew:[84,92,24,1.4],pgn_a:[86,84,44,1.2],pgn_b:[88,90,40,.9],pawn:[96,90,57],finch:[87,108,61],
                 mac:[104,104,58,-.6],dee:[100,96,60,-1.2],wren:[86,86,33,.4],robin:[92,92,31],walter:[100,104,61,-.4],guide:[96,96,38,.4],host:[96,98,34],keeper:[96,108,66,-.5],barker:[98,96,44,.6],clerk:[92,106,49,-.3],agent:[110,104,42,-.8],boy:[68,74,14,2.6],dot:[86,92,63,1.5],cora:[92,92,27],ray:[104,110,66,-1],rayb:[100,108,28,.4],emil:[94,108,64,.6],broker:[98,96,46,-.3],deacon:[88,118,70,-.9]};
    const roles={'bird:tonyGull':'tony','bird:vinnyCorvo':'vinny','mob:don':'don','mob:sal':'sal','mob:nicky':'nicky','mob:augie':'augie',
                 'mob:skua':'skuaboss',skua:'skuaboss','pgn:a':'pgn_a','pgn:b':'pgn_b','pgn:crew':'crew',crew:'crew',coop:'crew',snoop:'agent','fin:leo':'finch','in:pawn':'pawn',
                 'fin:wren':'wren','fin:robin':'robin','fin:walter':'walter','fin:guide':'guide','mob:agent':'agent','road:dot':'dot','road:ray':'ray','road:ry':'rayb','road:emil':'emil','road:cora':'cora','road:brok':'broker','road:dea':'deacon'};
    // (these are other people in the old years and the new: Mac on the sand then, Dee now; and who greets a bird indoors)
    const rolesBy={'tl:mac':['mac','dee'],'in:keeper':['keeper','host'],'in:guide':['barker','guide'],'in:clerk':['clerk','host'],'in:change':['barker','host']};
    const roleOf=key=>roles[key] || (rolesBy[key] ? rolesBy[key][NOW()?1:0] : undefined);
    // the natures of the story's people (the birds, the Don's family, the pawnbroker and Mr. Finch have theirs in g_drives.js)
    const natures={mac:{e:9,lt:'ISFP',own:[0,0,0,0,0,0,0,.15]},dee:{e:2,lt:'ESFJ',own:[0,0,.1,0,0,0,0,.15]},wren:{e:2,lt:'ENFJ',own:[0,0,0,0,.1,0,0,.1]},robin:{e:7,lt:'ENFP',own:[0,0,.1,0,.05,0,0,.1]},
      walter:{e:3,lt:'ESTJ',own:[0,.05,.05,0,0,.05,0,.05]},guide:{e:7,lt:'ENTP',own:[0,0,0,0,.1,0,0,0]},host:{e:2,lt:'ESFJ',own:[0,0,.05,0,0,0,.05,.05]},keeper:{e:5,lt:'ISTJ',own:[0,0,0,0,.05,.1,.1,0]},
      barker:{e:7,lt:'ESFP',own:[0,.1,0,0,0,0,0,0]},clerk:{e:1,lt:'ISTJ',own:[0,0,-.1,.05,0,.15,.1,-.05]},agent:{e:8,lt:'ESTJ',own:[0,0,-.1,.25,0,0,.1,-.1]},boy:{e:7,lt:'ESFP',own:[0,.1,0,0,.1,0,0,0]},
      // (Dottie means every word and is sure of all of it; Ray has been sure of one thing for a long time, and is tired and kind; at thirty he was only correct)
      dot:{e:7,lt:'ENFP',own:[0,.1,.1,0,.1,0,0,.1]},ray:{e:5,lt:'INFJ',own:[0,0,0,0,-.05,.05,0,.15]},rayb:{e:1,lt:'ISFJ',own:[0,0,0,0,0,.05,.05,.1]},
      // (Cora has carried drinks to every kind there is: nothing is news, and she is kinder than she lets on)
      cora:{e:8,lt:'ISTP',own:[0,0,-.1,.05,0,0,0,.05]},
      // (Mr. Vogel has listened to one thing at a time all his life, and is glad of company)
      emil:{e:4,lt:'INFP',own:[0,.05,.05,0,.1,0,0,.1]},
      // (the Deacon, an old egret: he has stood in one place a long time, and is exact, and in no hurry at all)
      deacon:{e:5,lt:'INTJ',own:[0,0,0,0,0,.1,.1,.05]},
      // (every Crumb is sure of it today)
      broker:{e:3,lt:'ESTP',own:[0,.1,0,.05,0,.1,0,0]},
      // (of the two pigeons one has seen it all and one has not; the hired hands are young and out for a lark)
      pgn_a:{e:9,lt:'ISTP',own:[0,0,-.05,.05,-.1,0,0,0]},pgn_b:{e:7,lt:'ISFP',own:[.05,.05,.1,0,.1,-.1,0,.05]},crew:{e:7,lt:'ESTP',own:[0,.1,0,.05,.05,.1,0,0]}};
    // (the two birds are recorded as they are to sound: little is done to them)
    // (Tony's tune, his pauses and the lift of his questions are in the recording, the voice maker's own since 27 December 2026 (by rule before, cadence.py): nothing is added to them)
    const ways={tony:{grain:0,husk:0,creak:0,rest:1,tune:0,ask:0,spread:1},vinny:{grain:.03,husk:.03,creak:.04,rest:1.05,tune:-1},don:{grain:.42,husk:.12,creak:.34,rest:1.4,tune:-1},sal:{grain:.12,creak:.05,rest:.75,tune:1},nicky:{grain:.1,husk:0,creak:.12,rest:.8,tune:-1},
                augie:{grain:.16,husk:.06,creak:.18,rest:1.1,tune:2},skuaboss:{grain:.62,creak:.3,rest:1.05,tune:-1},crew:{grain:.05,rest:.8,tune:1},pgn_a:{grain:.2,creak:.12,rest:1,tune:-1},pgn_b:{grain:.08,husk:.04,rest:.85,tune:2},
                pawn:{grain:.22,husk:.1,rest:1.2,tune:0},finch:{grain:.18,husk:.25,creak:.15,rest:1.25,tune:0},
                mac:{grain:.34,husk:.12,creak:.3,rest:1.3,tune:-1},dee:{grain:.2,husk:.12,creak:.16,rest:1.15,tune:1},wren:{husk:.08,rest:.95,tune:2},robin:{rest:.85,tune:2},walter:{grain:.18,creak:.2,rest:1.05,tune:0},guide:{grain:.05,rest:.9,tune:1},host:{husk:.04,rest:.95,tune:1},
                keeper:{grain:.3,creak:.32,rest:1.25,tune:-1},barker:{grain:.22,rest:.8,tune:2},clerk:{creak:.12,rest:1.15,tune:-1},agent:{grain:.4,creak:.1,rest:.85,tune:-1},boy:{grain:.06,rest:.7,tune:2},
                dot:{grain:.16,husk:.06,creak:.12,rest:.8,tune:2},cora:{grain:.04,husk:.1,creak:.08,rest:1.05,tune:-1},ray:{grain:.3,husk:.14,creak:.26,rest:1.35,tune:-1},rayb:{grain:.04,rest:1,tune:0},emil:{grain:.24,husk:.12,creak:.2,rest:1.15,tune:1},broker:{grain:.12,creak:.08,rest:.75,tune:1},deacon:{grain:.2,husk:.1,creak:.24,rest:1.4,tune:-1}};
    let mode=0, table, old=null, oldLoading=null, oldRetry=0, loading, refetched=false, retry=0, active=null, pending=null, lastCrowd=-Infinity, castEnd=-Infinity, played=0;
    try {mode=Number(localStorage.getItem('acVoiceMode'))||0; if(!labels[mode]) mode=0;}catch(_){}
    const VOICE_UP={cast:1.2,crowd:1.15};
    const packs=new Map(), decoded=new Map(), recent=new Map();
    function memo(cache,k,max,read){
      if(cache.has(k)){ const v=cache.get(k); cache.delete(k); cache.set(k,v); return v; }
      const p=read().catch(e=>{if(cache.get(k)===p) cache.delete(k); throw e;});
      cache.set(k,p); if(cache.size>max) cache.delete(cache.keys().next().value);
      return p;
    }
    async function get(name,init){
      const res=await fetch(root+name,init);
      if(!res.ok) throw Error('Speech asset unavailable');
      return res;
    }
    function prime(again){
      if(mode===2 || W.mute || (table && !again) || loading || Date.now()<retry) return loading;
      // (the list is asked for by the edition of this page: a tablet that kept yesterday's list under the same name had no
      // take for any new line, and those speakers were silent)
      loading=get('cast-v2.json?v='+(window.ACW_CAST||''),again?{cache:'reload'}:undefined).then(r=>r.json()).then(data=>{table=data;})
        .catch(()=>{retry=Date.now()+30000;}).finally(()=>{loading=null;});
      return loading;
    }
    // The accents of the old years (g_casting.js, tongue): a list of their own, fetched only there. Without it, or for a line it lacks, a person speaks as recorded in the first list.
    function primeOld(){
      if(old || oldLoading || !table || mode || W.mute || !/^(1927|1929|1932)$/.test(W.era) || Date.now()<oldRetry) return;
      oldLoading=get('cast-old.json?v='+(window.ACW_CAST||'')).then(r=>r.json()).then(data=>{old=data;}).catch(()=>{oldRetry=Date.now()+60000;}).finally(()=>{oldLoading=null;});
    }
    function spoken(who,text,q){
      const t=old && q ? acCasting.tongue(q,mindOf(q)) : null, clip=t && old[t]?.[text];
      return Array.isArray(clip) ? clip : table?.[who]?.[text];
    }
    // A line is about 15 KB of a 270 KB pack, so ask for its bytes alone. A server
    // that ignores the range answers with the whole pack: keep that for its other lines.
    async function bytes(pack,start,length){
      let whole=packs.get(pack);
      if(!whole){
        const res=await get(pack+'.bin',{headers:{Range:'bytes='+start+'-'+(start+length-1)}});
        if(res.status===206){
          const part=await res.arrayBuffer();
          if(part.byteLength!==length) throw Error('Speech asset unavailable');
          return part;
        }
        whole=memo(packs,pack,5,()=>res.arrayBuffer());
      }
      return (await whole).slice(start,start+length);
    }
    // The takes are 24 kHz. Decoded by the page's own audio they come back at 44.1
    // or 48 kHz, twice the samples to work on for nothing: decode at their own rate.
    let decoder=null;
    function decode(data){
      if(!decoder){
        try{ decoder=new OfflineAudioContext(1,1,24000); }catch(_){ decoder=actx; }
      }
      return decoder.decodeAudioData(data);
    }
    function buffer([pack,start,length]){
      return memo(decoded,pack+':'+start,24,async()=>decode(await bytes(pack,start,length)));
    }
    // (a passer-by a bird talks over is not cut off in the middle of a word: he sinks under the bird's first words; soft: a bird is taking the floor)
    function fade(soft){
      const v=active; if(!v) return; active=null; acCameo.hide(v);
      const now=actx.currentTime, slow=soft && !v.named;
      v.gain.gain.cancelScheduledValues(now);
      v.gain.gain.setTargetAtTime(0,now,slow ? .06 : .012);
      v.src.stop(now+(slow ? .32 : .07));
    }
    // ---------- WHO IS HEARD OVER WHOM ----------
    // The steward, 31 December 2026: "The studio is just heavy conversation in the audible foreground. It's too loud. I think there
    // should always be an audible hierarchy or a spherical buffer of the main characters' pace of conversation and background."
    // The order is the one a film's sound is mixed in: what the two birds and the story's people say is on top and every word of it
    // is to be understood; under it the sounds of the place; under those the crowd, whose words are not to be followed while a bird
    // is talking. So: (1) the crowd's own lines are quieter and reach less far (mix, below: the bubble of hearing round the bird);
    // (2) while one of the cast talks, and for a moment after, what is behind steps well back and STAYS back, so that it does not
    // swell up in every gap between a remark and its answer (hush); (3) nobody in the crowd starts a line in that moment: the
    // birds' pace of talk is theirs, and a passer-by speaks into the pause after it, never into the middle of it.
    const HOLD=1.1, LET=.9, CAST_DUCK=.56, CROWD_DUCK=.86;
    const hush=()=>{ if(active) return active.named ? 1 : 0; const d=actx ? actx.currentTime-castEnd : 9; return d<HOLD ? 1 : d<HOLD+LET ? 1-(d-HOLD)/LET : 0; };
    function stop(){pending=null; fade();}
    // (on the way between the years only the two birds are heard: they talk the whole way)
    function allowed(bird){return W.on && W.au && !W.mute && !W.cover && mode!==2 && !document.hidden &&
      (bird || !GATE.ph) && !IN.ph && actx && actx.state==='running';}
    function change(){
      mode=(mode+1)%3; stop();
      try{localStorage.setItem('acVoiceMode',String(mode));}catch(_){}
      prime(); return labels[mode];
    }
    function mix(v){
      // A voice of the crowd is heard from the ear (g_air.js: where the middle of the picture
      // rests), or from the bird if the bird is nearer to it: what is said at his side is
      // never lost. Talk that was not meant for him (a scene, g_scene.js) is heard from the
      // ear alone. The story's cast are heard from the bird.
      const p=typeof v.pos==='function'?v.pos():v.pos, b=me().r, E=acEar;
      const bd=Math.hypot(p[0]-b.x,p[1]-b.y,p[2]-b.z), ed=E.ok?Math.hypot(p[0]-E.x,p[1]-E.y,p[2]-E.z):bd;
      const r=v.named||v.story||!E.ok ? b : v.scene||ed<bd ? E : b;
      const x=p[0]-r.x,y=p[1]-r.y,z=p[2]-r.z,d=Math.hypot(x,y,z);
      const e=camera.matrixWorld.elements;
      const pan=clamp((x*e[0]+y*e[1]+z*e[2])/Math.max(65,d),-.78,.78);
      const gain=v.story || v.aside ? .96 : v.bird ? .9*clamp(1-(d-150)/420,0,1) : v.named ? .86*clamp(1-(d-95)/470,0,1)
        : (v.soft ? .2 : v.fore ? .5 : .34)*clamp(1-(d-45)/215,0,1);   // (fore: said to the bird, or at him; the rest is the crowd's own talk)
      // What is far is dull as well as quiet (g_air.js). The story's talk stays clear.
      const cut=v.story || v.bird ? 16000 : airCutoff(v.named ? d*.55 : d);
      return {pan,gain,cut};
    }
    // The way out for every voice. A voice in a film that is thinking, not speaking, is recorded close to the mouth: heavy in the
    // chest, dull on top, with the world turned down behind it. Out of doors it is the other way about: thrown, light in the
    // chest, clear in the words, and the surf goes on. So out of doors the low end is taken off and the words are lifted (rooms
    // keep the full voice), and a gentle hand holds the loudest syllables so that all of it can stand well over the noise.
    let bus=null;
    function way(which){
      const out=W.au.out, ctx=actx;
      if(!bus || bus.out!==out){
        const eq=(type,hz,q)=>{ const f=ctx.createBiquadFilter(); f.type=type; f.frequency.value=hz; f.Q.value=q; f.gain.value=0; return f; };
        const all=ctx.createGain(), cast=ctx.createGain(), crowd=ctx.createGain(), hp=eq('highpass',70,.5), chest=eq('lowshelf',270,.7), word=eq('peaking',2700,.6), air=eq('highshelf',5600,.7), hold=ctx.createDynamicsCompressor(), up=ctx.createGain();
        hold.threshold.value=-15; hold.knee.value=12; hold.ratio.value=3.2; hold.attack.value=.004; hold.release.value=.16;
        cast.gain.value=VOICE_UP.cast; crowd.gain.value=VOICE_UP.crowd; cast.connect(all); crowd.connect(all);
        all.connect(hp); hp.connect(chest); chest.connect(word); word.connect(air); air.connect(hold); hold.connect(up); up.connect(out);
        bus={out,cast,crowd,hp,chest,word,air,up,open:null};
      }
      const open=!(IN.room||IN.ph||GATE.ph);
      if(open!==bus.open){ const t=ctx.currentTime, k=open?1:0, set=(q,v)=>bus.open===null ? q.setValueAtTime(v,t) : q.setTargetAtTime(v,t,.1);
        set(bus.hp.frequency,70+65*k); set(bus.chest.gain,-4.5*k); set(bus.word.gain,2.5*k); set(bus.air.gain,2*k); bus.open=open; }
      return bus[which];
    }
    function current(v){
      return allowed(v.bird) && v.bubble.take===v.take && v.bubble.life>0 && v.room===IN.room && v.era===W.era &&
        (!v.story || (W.don && W.don.talk===v.story && v.story.i===v.line)) &&
        (v.story || v.aside || !W.don?.talk) && (v.named || !mode);
    }
    function tick(){
      if(!old) primeOld();
      if(pending && !current(pending)) pending=null;
      const v=active; if(!v) return;
      if(!current(v)){fade();return;}
      const now=actx.currentTime;
      if(now<v.next) return;
      v.next=now+.05;
      const {pan,gain,cut}=mix(v);
      v.gain.gain.setTargetAtTime(gain,now,.055);
      v.air.frequency.setTargetAtTime(cut,now,.07);
      if(v.pan) v.pan.pan.setTargetAtTime(pan,now,.07);
    }
    // One voiced rig at a time. The mouth is read off the sound on the audio clock,
    // so a missed frame cannot put it out of step.
    function expression(who){
      const v=active;
      if(!v || v.who!==who) return null;
      // What is scheduled now is heard a little later (more over Bluetooth):
      // the mouth waits for the sound.
      const elapsed=actx.currentTime-v.start-clamp((actx.outputLatency||0)+(actx.baseLatency||0),0,.4);
      const [open,wide,round]=v.play.mouth(elapsed);
      const [fear,,trust,anger,wonder,pride]=v.drives;
      const lean=.05*(anger+trust-wonder-pride);
      const dt=Math.max(0,elapsed-v.poseTime);
      v.poseTime=Math.max(0,elapsed);
      v.nod+=(open-v.nod)*(1-Math.exp(-dt*14));
      v.lips[0]=wide; v.lips[1]=round;
      return {jaw:.27*open,wide,round,head:lean+v.nod*(.08+.06*fear+.06*anger)};
    }
    function performanceDrives(named,text,mi,reaction){
      if(reaction?.feelings) return reaction.feelings;
      const last=named && NPC.last[named];
      if(last && last.text===text) return last.feelings;
      return drvFeel(mi.e,mi.lt,mi.own,CRASH()?[['crash_news',1]]:[]);
    }
    async function speak(b,text,key,q,tone,reaction){
      // The same bubble and position callback can be reused for a different line.
      b.take=null;
      if(pending?.bubble===b) pending=null;
      if(!allowed(/^bird:/.test(key)) || !text || text==='…') return;
      const named=roleOf(key), news=!named && q?.say==='news', now=actx.currentTime;
      const story=named && W.don && W.don.talk && key==='mob:'+W.don.speaking ? W.don.talk : null;
      // (what a bird says in the middle of the Don's talk belongs to that talk: the Don waits for him)
      const bird=named==='tony'||named==='vinny', aside=bird && W.don?.talk || null;
      if(!story && !aside && W.don?.talk) return;
      // (he waits for the Don's people and the story's; he talks right over a pigeon)
      if(bird && !aside && active?.named && !/^(tony|vinny|pgn_a|pgn_b|crew)$/.test(active.named)) return;
      // Story > cast > player reactions > chatter. Protect a speaking local
      // from other locals, but let a reaction displace a pending ambient line.
      const priority=story?3:named?2:key==='p'?0:1;
      // (people talking among themselves, g_scene.js: the answer follows the remark, so there is no wait between their lines)
      const scene=!named && typeof key==='string' && key.startsWith('sc:');
      if(pending && (pending.priority>priority || (!named && pending.priority===priority))) return;
      if(!named && (!q || mode || active || now-lastCrowd<(scene?.12:reaction?.act?1.5:priority?3.2:6.5))) return;   // (the crowd's own talk leaves air between its lines; an answer to the bird does not wait)
      if(!named && now-castEnd<(reaction?.act ? .35 : scene ? HOLD : HOLD+.5)) return;   // (the pause after a bird's line is the birds': whoever he ran into may cry out in it, nobody else)
      const mi=named?NPC_CH[named]||natures[named]:news?natures.boy:mindOf(q);   // (of the children, only the boy who sells the papers is heard)
      if(!mi || mi.kid) return;
      const actor=named || news ? null : acCasting.actor(q,mi);
      const who=named || (news ? 'boy' : 0) || acCasting.voices[actor.preset][0];
      if(!named && !scene && now-(recent.get(text)??-Infinity)<30) return;
      const v={named,story,aside,bird,scene,line:story?.i,who,pos:b.pos,bubble:b,room:IN.room,era:W.era,soft:tone==='mut',
               priority,act:reaction?.act,fore:!!reaction?.act,person:named?null:q,actor,poseTime:0,nod:0,lips:[0,0]};
      if(mix(v).gain<.09) return;
      // (a line of the cast that the list does not know: the list may be an old one, so it is fetched afresh, once)
      if(table && !Array.isArray(table[who]?.[text])){ if(named && !refetched){ refetched=true; prime(true); } return; }
      const base=performanceDrives(named,text,mi,reaction);
      v.drives=actor ? acCasting.feeling(actor,base,reaction?.act,reaction?.intensity) : base;
      let p;
      if(actor) p=voiceOver(vitalVoice(acCasting.profile(actor,v.drives,text),vitalOf(q)),acPlace.loud);   // (out of breath, or at their ease: g_vital.js)
      else {
        const [size,face,age,shift=0]=sizes[who];
        // The story's cast keep their own manner: the words move them, but less than a passer-by.
        p=voiceExpress(performanceProfile({D:v.drives,mb:mi.lt,size,face,age,shift,pace:0}),{cue:voiceCue(text),strength:.6});
        // (and their own voices: the Don's gravel and long pauses, Nicky's quick clean patter, the old men's creak)
        p=voiceRange(voiceOver(Object.assign(voiceWay(p,{age,size,own:[.4,.4,.4],text}),ways[who]),acPlace.loud),who);
      }
      voiceClear(p,who); if(named) p.volume=Math.max(p.volume,.92); if(text[0]==='♪') Object.assign(p,{sung:1,tract:1,breath:0,husk:0,punch:1,volume:text[2]==='M' ? .62 : .92});   // (Tony singing; humming, he keeps it down: g_song.js)
      v.take=b.take={}; pending=v;
      const valid=()=>pending===v && current(v) && actx.currentTime-now<=(named?2.6:scene?1.4:.7);
      try{
        if(!table) await prime();
        const clip=spoken(who,text,named || news ? null : q);
        if(!valid() || !Array.isArray(clip)) return;
        const audio=await buffer(clip);
        if(!valid() || mix(v).gain<.06) return;
        const take=await voicePrepare(audio.getChannelData(0),audio.sampleRate,p,valid,text);
        if(!take || !valid()) return;
        const {pan,gain,cut}=mix(v); if(gain<.06) return;
        const play=v.play=voicePlay(actx,take,p), src=v.src=play.src;
        v.air=actx.createBiquadFilter(); v.air.type='lowpass'; v.air.Q.value=.5; v.air.frequency.value=cut;
        v.gain=actx.createGain(); play.out.connect(v.air); v.air.connect(v.gain);
        if(actx.createStereoPanner){v.pan=actx.createStereoPanner(); v.pan.pan.value=pan; v.gain.connect(v.pan);}
        (v.pan||v.gain).connect(way(named?'cast':'crowd')); acPlace.send(v.pan||v.gain,true);
        const t=v.start=actx.currentTime+.015; v.next=t+.05;
        v.gain.gain.setValueAtTime(0,t); v.gain.gain.linearRampToValueAtTime(gain,t+.009);
        src.onended=()=>{ acCameo.hide(v); if(active===v) active=null; (v.pan||v.gain).disconnect(); };
        fade(!!named); src.start(t); active=v; played++; if(actor) vitalSpeak(q,take.breath,play.duration-take.breath);
        if(!named){
          lastCrowd=t; recent.set(text,t); if(recent.size>20) recent.delete(recent.keys().next().value);
        }
        const duration=play.duration+.165; if(named) castEnd=t+play.duration;
        if(story||aside) (story||aside).t=Math.max((story||aside).t,duration);
        if(bird && !story && !aside) for(const K of [TL.talk,IN.talk,W.finch?.talk]) if(K) K.t=Math.max(K.t,duration+.15);
        b.max+=Math.max(0,duration-b.life); b.life=Math.max(b.life,duration);
        if(actor) acCameo.show(v,actor,q,mi);
      }finally{ if(pending===v) pending=null; }
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    // One shared shader uniform selects the speaking instance, including its ink.
    function crowdPose(out){
      const q=active?.person;
      if(!q || !current(active)){ out.set(0,0,0); return; }
      const pose=expression(active.who);
      out.set(q.speakerId,pose.head,pose.jaw);
      acCameo.move(active,pose.jaw,pose.wide,pose.round);
    }
    return {prime,stop,tick,expression,crowdPose,change,way,
      get performance(){return active?.person?active:null},
      get busy(){return !!(pending || active);},
      get stage(){const v=active||pending; return v ? v.named ? 2 : 1 : hush()>.5 ? 2 : 0;},
      owns(b){return active?.bubble===b || pending?.bubble===b;},
      get label(){return labels[mode];},
      get mode(){return mode;},
      // For the murmur and the overheard talk (g_air.js): which lines a voice has, and one of them.
      lines(who){return table && table[who] ? Object.keys(table[who]) : null;},
      has(who,text){return !!(table && Array.isArray(table[who]?.[text]));},
      get ready(){return !!table;},
      clip(who,text,q){const c=spoken(who,text,q); return Array.isArray(c) ? buffer(c) : Promise.resolve(null);},
      get duck(){const h=hush(); return h>0 ? 1-(1-CAST_DUCK)*h : active ? CROWD_DUCK : 1;}   /* (what is behind a voice steps back: well back behind the cast, a little behind a passer-by; it never leaves) */,
      get status(){return {mode:labels[mode],thread:voicePrepare.where(),speaker:active?.who||null,delivery:active?.actor?acCasting.voices[active.actor.preset][1]:null,played,ready:!!table};},
      say(...args){speak(...args).catch(()=>{});}};
  })();
