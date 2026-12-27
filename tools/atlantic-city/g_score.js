  // ---------- THE MUSIC UNDER EVERYTHING: a theme of the game's own, that makes room ----------
  // One waltz, played in each year by that year's instruments (music/score.py), in two parts that run together: the bed, chords and
  // bass with the band where words live scooped out of it, and the tune. How much of each is heard is worked out all the time:
  //   somebody near speaks  the tune stops at once and the bed sinks; it waits a breath after the last word before it comes back
  //   a place has music     a ballroom, a carousel, a radio, a shop door: this fades right out, so two tunes never play together
  //   it is loud here       a crowd, a street, rain: it gives way a little, it does not try to win
  //   on the wing, high up, a long way to go: that is where the tune comes out
  //   on the ground         the bed, low, and the tune only now and then; and some of the time nothing at all
  // It goes with the music switch in the menu.
  const acScore=(()=>{
    const P={"27":{"L":57.6,"bed":"score27bed-abf08af9.mp3","tune":"score27tune-e8debbe4.mp3"},"29":{"L":76.8,"bed":"score29bed-ffb8b396.mp3","tune":"score29tune-29ae1838.mp3"},"32":{"L":72.0,"bed":"score32bed-b6d9e07c.mp3","tune":"score32tune-8bd14d92.mp3"},"87":{"L":64.0,"bed":"score87bed-e54c763b.mp3","tune":"score87tune-848502b4.mp3"},"now":{"L":80.0,"bed":"scorenowbed-1227e490.mp3","tune":"scorenowtune-315f20e7.mp3"}};
    const LV={bed:.30, tune:.24};   // (how loud each may ever be)
    let N=null, bad=new Set(), busy='', talkT=9, rest=0, turn=0, cruise=0, lp=0; const S={bed:0,tune:0,why:'',year:''};
    const key=()=>W.era==='1987' ? '87' : TODAY() ? 'now' : Y32() ? '32' : Y29() && CRASH() ? '29' : '27';
    let dec=null; const decode=ab=>{ if(dec===null) try{ dec=new (window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,24000,24000); }catch(_){ dec=false; }
      return dec ? new Promise((ok,no)=>{ const p=dec.decodeAudioData(ab.slice(0),ok,no); if(p && p.then) p.then(ok,no); }).catch(()=>actx.decodeAudioData(ab)) : actx.decodeAudioData(ab); };
    const get=f=>fetch('ac-music/'+f).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(decode);
    function drop(fast){ const n=N; N=null; S.bed=S.tune=0; if(!n) return; try{ const t=actx.currentTime; for(const k of ['bed','tune']) n[k].g.gain.setTargetAtTime(0,t,fast?.08:.7); }catch(_){} setTimeout(()=>{ for(const k of ['bed','tune']) try{ n[k].s.stop(); n[k].g.disconnect(); }catch(_){} },fast?400:3500); }
    function open(k){ if(busy===k || bad.has(k)) return; busy=k; Promise.all([get(P[k].bed),get(P[k].tune)]).then(([a,b])=>{ busy=''; if(!W.au || !W.on || key()!==k || N) return; const t=actx.currentTime+.1, n={k, t0:t};
        for(const [q,buf] of [['bed',a],['tune',b]]){ const s=actx.createBufferSource(), g=actx.createGain(); s.buffer=buf; s.loop=true; s.loopStart=.5; s.loopEnd=.5+P[k].L; g.gain.value=0; s.connect(g); g.connect(W.au.out); s.start(t,.5); n[q]={s,g}; } N=n; rest=6; },
      e=>{ busy=''; bad.add(k); console.warn('acw score',k,e&&e.message||e); }); }
    function tick(dt){ if(!W.au || !actx || !W.built) return; const on=(typeof musicOn==='undefined' || musicOn) && W.on && !W.cover, k=key(), t=actx.currentTime; S.year=k;
      if(!on || W.mute){ if(N) drop(); return; }
      if(N && N.k!==k){ drop(); return; } if(!N){ open(k); return; }
      const B=me(), air=B.mode==='air', fast=air && B.v>120, high=air ? sm(120,420,B.r.y-(B.g||0)) : 0;
      cruise=fast ? Math.min(1,cruise+dt/9) : Math.max(0,cruise-dt/5);
      const talk=acSpeech.busy || BT.play || CHAT.play || storyTalk() || IN.talk; talkT=talk ? 0 : talkT+dt;
      // (turn: the tune is let through for one time round, then left out for one or two; aloft it may always come)
      const pos=(t-N.t0)/P[k].L, lap=Math.floor(pos); if(lap!==turn){ turn=lap; } const let_=cruise>.6 || lap%3===1;
      const place=clamp((acMusic.near||0)*14+(acRadio.near||0)*8,0,1), indoors=IN.room || IN.ph || GATE.ph, loud=acPlace.loud||0;
      let bed=.5+.35*cruise+.15*high, tune=let_ ? .35+.65*Math.max(cruise,.4*high) : 0, why=cruise>.6 ? 'aloft' : 'about';
      if(loud){ const q=1-.35*clamp(loud,0,1); bed*=q; tune*=q; }
      if(talk){ bed*=.42; tune=0; why='talk'; } else if(talkT<1.6){ bed*=.42+.58*talkT/1.6; tune=0; why='a breath'; }
      if(place>.05){ bed*=1-place; tune*=1-Math.min(1,place*1.6); why='music here'; }
      if(W.don && W.don.talk){ tune=0; } if(TONY_SONG.on){ bed*=.25; tune=0; why='Tony'; } if(indoors){ bed=IN.room && IN.room.id!=='arcade' ? bed*.5 : 0; tune=0; why='indoors'; }
      const go=(q,v)=>{ const w=LV[q]*v, was=S[q]; S[q]=w; N[q].g.gain.setTargetAtTime(w,t,w<was ? (talk?.09:.5) : 1.4); }; go('bed',bed); go('tune',tune); S.why=why; }
    return {tick, stop(){ drop(true); busy=''; }, get status(){ return {year:S.year, playing:!!N, bed:+S.bed.toFixed(3), tune:+S.tune.toFixed(3), why:S.why, cruise:+cruise.toFixed(2)}; }};
  })();
