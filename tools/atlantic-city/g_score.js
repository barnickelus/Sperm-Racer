  // ---------- THE MUSIC UNDER EVERYTHING: a theme of the game's own, that makes room ----------
  // One waltz, played in each year by that year's instruments (music/score.py), in two parts that run together: the bed, chords and
  // bass with the band where words live scooped out of it, and the tune. How much of each is heard is worked out all the time:
  //   somebody near speaks  the tune stops at once and the bed sinks; it waits a breath after the last word before it comes back
  //   a place has music     a ballroom, a carousel, a radio, a shop door: this fades right out, so two tunes never play together
  //   it is loud here       a crowd, a street, rain: it gives way a little, it does not try to win
  //   on the wing, high up, a long way to go: that is where the tune comes out
  //   on the ground         the bed, low, and the tune only now and then; and some of the time nothing at all
  // The waltz as it was written stays the theme. Another dress of the same waltz (ALT; music/variations.py) is played once through in its
  // place, with its own beginning and end, and then the theme comes back; the same rules hold for it: its tune stops for talk, and it
  // gives way to a place's music. The hip-hop dress is not heard at all until the two have picked it up, from a car in the winter of 2027
  // (ROAD.beat: g_road.js). After that it comes at the key places, each asked for by name (cue): when they fly off from that car; when
  // they come home to 1987; when they come back to 2027; and when a whole block is sold to the casino men. It waits for them to be on the
  // wing (the first time, only to be out of earshot of the car) with nobody talking, for WAIT seconds at most, and but for the sale not within GAP seconds of the last time.
  // It goes with the music switch in the menu.
  const acScore=(()=>{
    const P={"27":{"L":57.6,"bed":"score27bed-abf08af9.mp3","tune":"score27tune-e8debbe4.mp3"},"29":{"L":76.8,"bed":"score29bed-ffb8b396.mp3","tune":"score29tune-29ae1838.mp3"},"32":{"L":72.0,"bed":"score32bed-b6d9e07c.mp3","tune":"score32tune-8bd14d92.mp3"},"87":{"L":64.0,"bed":"score87bed-e54c763b.mp3","tune":"score87tune-848502b4.mp3"},"now":{"L":80.0,"bed":"scorenowbed-1227e490.mp3","tune":"scorenowtune-315f20e7.mp3"}};
    const ALT={"87":[{"n":"hiphop","L":143.07,"bed":"scorehipbed-9ae705ec.mp3","tune":"scorehiptune-669cd93c.mp3"}],"now":[{"n":"hiphop","L":143.07,"bed":"scorehipbed-9ae705ec.mp3","tune":"scorehiptune-669cd93c.mp3"}]};
    const LV={bed:.30, tune:.24}, LVA={bed:.30, tune:.30}, WAIT=240, GAP=240;   // (how loud each may ever be; how long a key place waits for its chance; how far apart the dress is worn)
    let N=null, bad=new Set(), busy='', talkT=9, rest=0, turn=0, cruise=0, lp=0, laps=0, alt=-1, nalt=0, want=null, wore=-1e9; const S={bed:0,tune:0,why:'',year:''};
    const key=()=>W.era==='1987' ? '87' : TODAY() ? 'now' : Y32() ? '32' : Y29() && CRASH() ? '29' : '27';
    let dec=null; const decode=ab=>{ if(dec===null) try{ dec=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,24000,24000); }catch(_){ dec=false; }
      return dec ? new Promise((ok,no)=>{ const p=dec.decodeAudioData(ab.slice(0),ok,no); if(p && p.then) p.then(ok,no); }).catch(()=>actx.decodeAudioData(ab)) : actx.decodeAudioData(ab); };
    const get=f=>fetch('ac-music/'+f).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(decode);
    function drop(fast){ const n=N; N=null; S.bed=S.tune=0; if(!n) return; try{ const t=actx.currentTime; for(const k of ['bed','tune']) n[k].g.gain.setTargetAtTime(0,t,fast?.08:.7); }catch(_){} setTimeout(()=>{ for(const k of ['bed','tune']) try{ n[k].s.stop(); n[k].g.disconnect(); }catch(_){} },fast?400:3500); }
    function open(k,a){ const id=k+(a<0 ? '' : '#'+a), F=a<0 ? P[k] : ALT[k][a]; if(busy===id) return; if(bad.has(id)){ if(a>=0){ alt=-1; laps=0; } return; } busy=id;
      Promise.all([get(F.bed),get(F.tune)]).then(([x,y])=>{ busy=''; if(!W.au || !W.on || key()!==k || N || alt!==a) return; const t=actx.currentTime+.1, n={k, a, t0:t, L:F.L};
        for(const [q,buf] of [['bed',x],['tune',y]]){ const s=actx.createBufferSource(), g=actx.createGain(); s.buffer=buf; if(a<0){ s.loop=true; s.loopStart=.5; s.loopEnd=.5+F.L; } g.gain.value=0; s.connect(g); g.connect(W.au.out); s.start(t,a<0 ? .5 : 0); n[q]={s,g}; } N=n; turn=0; rest=6; },
      e=>{ busy=''; bad.add(id); if(a>=0){ alt=-1; laps=0; } console.warn('acw score',id,e&&e.message||e); }); }
    function tick(dt){ if(!W.au || !actx || !W.built) return; const on=(typeof musicOn==='undefined' || musicOn) && W.on && !W.cover, k=key(), t=actx.currentTime; S.year=k;
      if(!on || W.mute){ if(N) drop(); return; }
      if(alt>=0 && !(ALT[k] && ALT[k][alt])) alt=-1;
      if(N && (N.k!==k || N.a!==alt)){ drop(); return; } if(!N){ open(k,alt); return; }
      const B=me(), air=B.mode==='air', fast=air && B.v>120, high=air ? sm(120,420,B.r.y-(B.g||0)) : 0;
      cruise=fast ? Math.min(1,cruise+dt/9) : Math.max(0,cruise-dt/5);
      const talk=acSpeech.busy || BT.play || CHAT.play || storyTalk() || IN.talk; talkT=talk ? 0 : talkT+dt;
      // (turn: the tune is let through for one time round, then left out for one or two; aloft it may always come)
      const place=clamp((acMusic.near||0)*14+(acRadio.near||0)*8,0,1), indoors=IN.room || IN.ph || GATE.ph, loud=acPlace.loud||0;
      const pos=(t-N.t0)/N.L, lap=Math.max(0,Math.floor(pos)), let_=N.a>=0 || cruise>.6 || lap%3===1;
      if(N.a>=0){ if(pos>=1){ alt=-1; laps=0; drop(); return; } }                 // (another dress has been once through: back to the theme)
      else { if(lap!==turn){ turn=lap; laps++; } const A=ALT[k]; if(want && t>want.until) want=null;
        if(want && A && ROAD.beat && (air || want.why==='picked') && place<.05 && !indoors && !talk && talkT>2){ S.cue=want.why; want=null; wore=t; alt=nalt++%A.length; drop(); return; } }
      let bed=.5+.35*cruise+.15*high, tune=let_ ? .35+.65*Math.max(cruise,.4*high) : 0, why=cruise>.6 ? 'aloft' : 'about';
      if(loud){ const q=1-.35*clamp(loud,0,1); bed*=q; tune*=q; }
      if(talk){ bed*=.42; tune=0; why='talk'; } else if(talkT<1.6){ bed*=.42+.58*talkT/1.6; tune=0; why='a breath'; }
      if(place>.05){ bed*=1-place; tune*=1-Math.min(1,place*1.6); why='music here'; }
      if(W.don && W.don.talk){ tune=0; } if(TONY_SONG.on){ bed*=.25; tune=0; why='Tony'; } if(indoors){ bed=IN.room && IN.room.id!=='arcade' ? bed*.5 : 0; tune=0; why='indoors'; }
      const go=(q,v)=>{ const w=(N.a<0 ? LV : LVA)[q]*v, was=S[q]; S[q]=w; N[q].g.gain.setTargetAtTime(w,t,w<was ? (talk?.09:.5) : 1.4); }; go('bed',bed); go('tune',tune); S.why=why; }
    return {tick, stop(){ drop(true); busy=''; }, get status(){ return {year:S.year, playing:!!N, bed:+S.bed.toFixed(3), tune:+S.tune.toFixed(3), why:S.why, cruise:+cruise.toFixed(2), dress:N && N.a>=0 ? ALT[N.k][N.a].n : '', cue:S.cue||'', want:want ? want.why : '', laps, pos:N ? +((actx.currentTime-N.t0)/N.L).toFixed(3) : 0}; },
      cue(why){ if(!actx || !ROAD.beat) return false; const t=actx.currentTime; if(why!=='sale' && why!=='picked' && t-wore<GAP) return false; want={why, until:t+WAIT}; return true; },   // (a key place asks for the other dress)
      skip(s){ if(N) N.t0-=s; }};   // (for the tests: time passed)
  })();
