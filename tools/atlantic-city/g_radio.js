  // ---------- radios, and the town's machines ----------
  // RADIOS. In 1927 radio was new: a set in the doorway of a cigar store or a tea room, the dance music and, of an afternoon, a
  // ballgame, the crowd rising under the announcer when the ball is hit (research TOP-139: network radio brand new that summer;
  // TOP-080: the home-run race everyone talked of). In late October 1929 the set on the lunch counter has the college game of an
  // afternoon and the closing markets at five (TOP-145, TOP-068). In 1987 a transistor radio or a box on a beach blanket, the
  // ballgame or the hits; today a telephone's speaker on the sand. The announcer is never words, only a voice's patter
  // (airPatter). In 1927 and 1929 the music is the station's records: American 78s of 1920 to 1925, out of copyright (the steward's
  // leave, 2026-12-21; ac-music/pd/records.json), one after another with the announcer between, and every set in town is on the
  // same station, so the same record is heard from door to door down the boards. A tea room or a soda fountain has a phonograph
  // instead, its own pile of records (waltzes, Hawaiian guitars and sweet bands; or the hot dance bands), a needle set down on each. Later years play the game's own
  // pieces (g_music.js) through the set's small speaker; so do the old ones if the records cannot be fetched. Heard only near the set.
  // THE MACHINES. In 1927 the hall's site takes delivery of steel: a beam set down rings, and hammers knock (g4d_site27.js); in
  // 1929 riveters rattle on the new tower's frame (d2_details.js). The great wheel's motor hums on its pier in summer. In 1987
  // and today the casinos' air-conditioning drones along their walls on the land side of the boards. Worksites by day only.
  const acRadio=(()=>{
    let A=null, era='', spots=null, hums=null, M=null;
    const stat={live:0, ball:0, foot:0, news:0, music:0, records:0, needles:0, cracks:0, roars:0, clangs:0, rivets:0, knocks:0};
    // the station's records and the phonographs' piles (old years only), and the gap between records, in seconds. The station
    // plays the dance bands, with a waltz now and then; a tea room's pile is the waltzes, the Hawaiian guitars and the sweet
    // bands; a soda fountain's is the hot dance bands
    const STATION=['whispering','aprilshowers','charleston','copenhagen','tinroof','panama','chattanooga','margie','thunderer',
      'avalon','songofindia','tootsie','lazydaisies','sugarwalks','loosefeet','allalone','midnightwaltz','merrywidow'], ON_AIR_GAP=7;
    const PILES={tea:['hawaiiandreams','kamehameha','allalone','waltzlongago','merrywidow','midnightwaltz','herbertwaltzes','songsofyesterday','adoration','whispering','margie','songofindia'],
      soda:['tootsie','lazydaisies','sugarwalks','loosefeet','avalon','charleston','aprilshowers','copenhagen','whispering']}, PILE_GAP=10;
    const SR=24000, EVEN={dance87:.7, slow87:.6, shore87:.7, oldies87:.66, beat87:.86, salsa87:.86};   // (the game's pieces are not all as loud as each other: brought to the record shop's)
    // the patter, made once: a calm run and a hot one (the play is on), each a loop of some seconds
    function patter(){ if(M) return M;
      const mk=(sec,seed,heat)=>{ const x=airPatter(SR,sec,seed,heat), b=actx.createBuffer(1,x.length,SR); b.copyToChannel(x,0); return b; };
      return M={calm:mk(9,31,0.1), hot:mk(6,32,0.95)}; }
    const gain=v=>{ const g=actx.createGain(); g.gain.value=v; return g; };
    const filt=(type,hz,q)=>{ const f=actx.createBiquadFilter(); f.type=type; f.frequency.value=hz; f.Q.value=q||0.7; return f; };
    // what each set is, by its speaker: the old cabinet set (narrow, a little broken up, with static), a transistor (thin, bright),
    // a telephone (thinnest, no bass at all)
    // and a phonograph: a horn, fuller than the radio, no static (the record's own surface hiss is enough)
    const SETS={am:{hp:330, lp:2600, drive:2.2, hiss:0.035}, tiny:{hp:520, lp:4200, drive:1.4, hiss:0.012}, box:{hp:150, lp:7200, drive:1.5, hiss:0.006}, phone:{hp:900, lp:6500, drive:1.1, hiss:0}, horn:{hp:190, lp:4600, drive:1.15, hiss:0}};
    function shaper(k){ const n=512, c=new Float32Array(n); for(let i=0;i<n;i++){ const x=i/(n-1)*2-1; c[i]=Math.tanh(k*x)/Math.tanh(k); } const w=actx.createWaveShaper(); w.curve=c; return w; }

    // ---- where the sets are, and what each plays by the hour ----
    function place(){
      const out=[], E=W.era, sh=(t,y,z)=>acMusic.shops(t,y,z), TY=MAP.TOWN_Y, DY=MAP.DECK_Y;
      const spot=(p,set,prog,o)=>{ if(p) out.push(Object.assign({x:p[0], y:p[1], z:p[2], set, prog, R:340, lvl:1, k:0, live:false}, o)); };
      if(E==='1927' || E==='1932' || (E==='1929' && !FALL())){   // (1932: the same records, five years old by then)
        for(const p of sh('CIGARS', TY+28, -30)) spot(p, 'am', h=>h>=13.5 && h<17 ? 'ball' : h>=9 && h<23 ? 'station' : null);
        for(const p of sh('TEA ROOM', TY+28, -30)) spot(p, 'horn', h=>h>=10 && h<18.5 ? 'disc' : null, {lvl:0.75, R:300, pk:'tea'});
        for(const p of sh('ICE CREAM SODAS', TY+28, -30)) spot(p, 'horn', h=>h>=11 && h<22 ? 'disc' : null, {lvl:0.7, R:280, pk:'soda'});
        for(const p of sh('OYSTER BAR', TY+28, -30)) spot(p, 'am', h=>h>=14 && h<16.5 ? 'ball' : h>=11 && h<23 ? 'station' : null, {lvl:0.85});
      } else if(E==='1929'){
        for(const p of sh('LUNCHEONETTE', TY+28, -30)) spot(p, 'am', h=>h>=13.5 && h<16.5 ? 'foot' : h>=17 && h<17.5 ? 'news' : h>=7 && h<22 ? 'station' : null, {lvl:0.9});
        for(const p of sh('CIGARS', TY+28, -30)) spot(p, 'am', h=>h>=13.5 && h<16.5 ? 'foot' : h>=17 && h<17.5 ? 'news' : h>=9 && h<19 ? 'station' : null);
        for(const p of sh('TEA ROOM', TY+28, -30)) spot(p, 'horn', h=>h>=11 && h<17.5 ? 'disc' : null, {lvl:0.7, R:280, pk:'tea'});   // (an autumn afternoon's waltzes)
      } else {
        // on the sand, by the umbrellas, by day and dry: a radio among every few dozen
        const hs=(x,z,k)=>{ const v=Math.sin(x*0.01731+z*0.02719+k*7.13)*43758.5453; return v-Math.floor(v); };
        const U=(W.umbrellas||[]).filter(u=>hs(u[0],u[2],61)<(Y87() ? 0.07 : 0.05));
        for(const u of U.slice(0,14)){ const x=u[0], z=u[2], ball=hs(x,z,62)<0.35;
          if(Y87()) continue; spot([x+8, sandY(x+8,z+6)+4, z+6], 'phone', h=>h>=9.5 && h<18.5 ? (ball && h>=13 && h<16.5 ? 'ball' : 'popnow') : null, {R:300, lvl:0.75, beach:true}); }
        // (1987: a radio with two speakers and a handle, to be seen as well as heard, each on a station of its own; on the sand by day, on a porch in the avenues till late: g4f_wear87.js)
        if(Y87()) for(const b of W.boxes||[]) spot([b.x, b.y+4, b.z], b.sand ? 'tiny' : 'box', h=>b.sand ? (h>=9.5 && h<18.5 ? (b.ball && h>=13 && h<16.5 ? 'ball' : b.prog) : null) : h>=11 && h<22.5 ? b.prog : null, {R:b.sand ? 300 : 380, lvl:b.sand ? 1 : 0.9, beach:b.sand});
      }
      // (a set too near a place with its own music is left quiet, so two tunes are not heard over each other)
      const mus=acMusic.places||[];
      return out.filter(s=>!mus.some(m=>Math.hypot(m.x-s.x, m.z-s.z)<180));
    }

    // ---- one set, sounding ----
    function open(s){
      const S=SETS[s.set], au=W.au;
      s.in=gain(1); s.hp=filt('highpass',S.hp,0.8); s.lp=filt('lowpass',S.lp,0.9); s.sh=shaper(S.drive); s.vol=gain(0); s.air=filt('lowpass',8000,0.5);
      s.pan=actx.createStereoPanner ? actx.createStereoPanner() : gain(1);
      s.in.connect(s.hp); s.hp.connect(s.lp); s.lp.connect(s.sh); s.sh.connect(s.vol); s.vol.connect(s.air); s.air.connect(s.pan); s.pan.connect(au.out);
      s.nodes=[]; s.live=true; s.now=null; s.evT=0;
      if(S.hiss){ const n=actx.createBufferSource(); n.buffer=au.nb; n.loop=true; const f=filt('highpass',2600,0.5), g=gain(S.hiss); n.connect(f); f.connect(g); g.connect(s.vol); n.start(0, Math.random()*1.5); s.nodes.push(n); }
    }
    function stopProg(s){ for(const n of s.prog_||[]){ try{ n.stop(); }catch(_){} } s.prog_=[]; s.calm=s.hot=s.crowd=null; s.rid=null; s.talk=false; }
    function close(s){ if(!s.live) return; s.live=false; stopProg(s); for(const n of s.nodes){ try{ n.stop(); }catch(_){} }
      const v=s.vol; try{ v.gain.setTargetAtTime(0, actx.currentTime, 0.05); }catch(_){}
      const all=[s.in,s.hp,s.lp,s.sh,s.vol,s.air,s.pan]; setTimeout(()=>{ for(const x of all){ try{ x.disconnect(); }catch(_){} } }, 400); s.nodes=[]; }
    // start what the set plays now: a piece of music, or a broadcast of a game or the news
    function tune(s, what){
      stopProg(s); s.now=what; if(!what) return;
      const t=actx.currentTime, P=[];
      if(what==='station' || what==='disc'){   // (the records themselves are put on by spin(), each tick)
        if(what==='disc' && !s.pile){ const k=Math.abs(Math.round(s.x*0.37+s.z*1.3)); s.pile=acMusic.rec.order(PILES[s.pk]||PILES.tea, 11+k%97); s.toff=(k*7.31)%600; }
        stat.records++;
      } else if(what==='ball' || what==='foot' || what==='news'){
        const pm=patter(), loop=(buf,lvl)=>{ const b=actx.createBufferSource(); b.buffer=buf; b.loop=true; const g=gain(lvl); b.connect(g); g.connect(s.in); b.start(t+0.05, Math.random()*buf.duration); P.push(b); return g; };
        s.calm=loop(pm.calm, 0.9); s.hot=loop(pm.hot, 0);
        if(what!=='news'){ const n=actx.createBufferSource(); n.buffer=W.au.nb; n.loop=true; const f=filt('bandpass', 900, 0.55); s.crowd=gain(0.12); n.connect(f); f.connect(s.crowd); s.crowd.connect(s.in); n.start(t+0.05, Math.random()*1.5); P.push(n); }
        s.evT=t+R1(3,9); stat[what]++;
      } else {
        const buf=acMusic.need(what); if(!buf){ s.now=null; return; }   // (not fetched yet: tried again on a later tick)
        const b=actx.createBufferSource(); b.buffer=buf; b.loop=true; b.loopStart=0.5; b.loopEnd=0.5+acMusic.length(what); { const g=gain(EVEN[what]||1); b.connect(g); g.connect(s.in); } b.start(t+0.05, 0.5+Math.random()*acMusic.length(what)); P.push(b); stat.music++;
      }
      s.prog_=P;
    }
    // what the station (or this phonograph) has on now, by the clock: put that record on at the right place in it, or between
    // records let the announcer talk (a phonograph is quiet while the record is changed, then the needle goes down)
    function spin(s, t){
      const REC=acMusic.rec, disc=s.now==='disc', list=disc ? s.pile : (s.stn||(s.stn=REC.order(STATION, Y29() || Y32() ? 29 : 27)));
      const a=REC.at(list, disc ? PILE_GAP : ON_AIR_GAP, W.t+(disc ? s.toff : 0));
      const ahead=a.id ? (a.left<20 ? list[(list.indexOf(a.id)+1)%list.length] : null) : a.next;
      if(ahead) REC.need(ahead);   // (fetch the next a little before it is due)
      if(a.id){
        const buf=REC.need(a.id);
        if(s.rid===a.id) return;
        if(!buf || a.off>buf.duration-1){ if(!disc) talk(s, t); return; }   // (not here yet: the announcer fills in)
        for(const n of s.prog_||[]){ try{ n.stop(t+0.05); }catch(_){} }
        s.prog_=[]; s.talk=false; s.rid=a.id;
        const b=actx.createBufferSource(); b.buffer=buf; b.connect(s.in); b.start(t+0.05, a.off); s.prog_.push(b);
        if(disc && a.off<1.2){ airBurst(actx, s.in, W.au.nb, t+0.03, 'bandpass', 2400, 1.2, 0.5, 0.001, 0.03); stat.needles++; }   // (the needle set down)
      } else {
        if(s.rid){ for(const n of s.prog_||[]){ try{ n.stop(t+0.05); }catch(_){} } s.prog_=[]; s.rid=null; }
        if(!disc) talk(s, t);
      }
    }
    function talk(s, t){ if(s.talk) return; s.talk=true;
      const b=actx.createBufferSource(); b.buffer=patter().calm; b.loop=true; const g=gain(0.9); b.connect(g); g.connect(s.in); b.start(t+0.05, Math.random()*b.buffer.duration);
      (s.prog_=s.prog_||[]).push(b); }
    // a game's moments: a hit (the crack, in a ballgame), the crowd up, the announcer up with it, and down again
    function moment(s, t){
      const foot=s.now==='foot', big=Math.random()<0.3, hold=R1(1.2,2.6)*(big?1.5:1);
      if(!foot && s.set){ airCrack(actx, s.in, W.au.nb, t, 0.5, 0); stat.cracks++; }
      const at=t+(foot?0:0.25), top=big ? 0.95 : 0.5;
      s.crowd.gain.setTargetAtTime(top, at, 0.25); s.crowd.gain.setTargetAtTime(0.12, at+hold, 0.9);
      s.hot.gain.setTargetAtTime(0.95, at, 0.15); s.calm.gain.setTargetAtTime(0, at, 0.15);
      s.hot.gain.setTargetAtTime(0, at+hold+0.6, 0.4); s.calm.gain.setTargetAtTime(0.9, at+hold+0.6, 0.4);
      stat.roars++;
      s.evT=at+hold+R1(5,14);
    }

    // ---- the machines ----
    function machines(){
      const out=[], E=W.era;
      if(E==='1927' && W.site27) out.push({kind:'site', x:W.site27[0], y:MAP.TOWN_Y+20, z:W.site27[2], R:900, h:[7,18], t:0});
      if(E==='1929' && FALL() && W.steel29) out.push({kind:'rivet', x:W.steel29[0], y:MAP.TOWN_Y+400, z:W.steel29[2], R:1400, h:[7,17.5], t:0});
      if((E==='1927' || E==='1932' || (E==='1929' && !FALL())) && W.wheelAt) out.push({kind:'wheel', x:W.wheelAt[0], y:MAP.DECK_Y+40, z:W.wheelAt[2], R:520, h:[9,23.5], t:0, hum:true});
      if(E==='1987' || E==='now') for(const x of (E==='1987' ? [300,-900,-3600,4600,2600] : [-5200,-3600,4600,6250,300])) out.push({kind:'cool', x, y:MAP.TOWN_Y+60, z:-80, R:420, h:[0,24], t:0, hum:true});
      return out;
    }
    function humOpen(m){
      const g=gain(0), lp=filt('lowpass', m.kind==='wheel' ? 700 : 520, 0.6), pn=actx.createStereoPanner ? actx.createStereoPanner() : gain(1); g.connect(lp); lp.connect(pn); pn.connect(A.bus);
      const src=[], t=actx.currentTime;
      if(m.kind==='wheel'){ const b=actx.createBufferSource(); b.buffer=A.motor; b.loop=true; b.playbackRate.value=0.42; b.connect(g); b.start(t); src.push(b); }
      else { for(const [hz,a] of [[60,0.5],[120,0.32],[180,0.08]]){ const o=actx.createOscillator(); o.frequency.value=hz*(1+0.004*(Math.random()-0.5)); const og=gain(a); o.connect(og); og.connect(g); o.start(t); src.push(o); }
        const n=actx.createBufferSource(); n.buffer=W.au.nb; n.loop=true; const f=filt('bandpass', 420, 0.6), ng=gain(0.9); n.connect(f); f.connect(ng); ng.connect(g); n.start(t, Math.random()*1.5); src.push(n); }
      m.g=g; m.lp=lp; m.pn=pn; m.src=src; m.live=true; }
    function humClose(m){ if(!m.live) return; m.live=false; for(const s of m.src){ try{ s.stop(); }catch(_){} } const all=[m.g,m.lp,m.pn]; setTimeout(()=>{ for(const x of all){ try{ x.disconnect(); }catch(_){} } }, 300); m.src=[]; }

    function init(){ if(A || !W.au || !actx) return;
      try{ A={bus:gain(1)}; A.bus.connect(W.au.out);
        const x=airMotorOf(SR,'new',21), b=actx.createBuffer(1,x.length,SR); b.copyToChannel(x,0); A.motor=b;
      }catch(e){ console.warn('acw radio', e); A=null; } }
    function reset(){ if(spots) for(const s of spots) close(s); if(hums) for(const m of hums) humClose(m); spots=hums=null; }
    function tick(dt){
      if(!W.au || !actx || !W.built) return; if(!A) init(); if(!A) return;
      if(era!==W.era){ era=W.era; reset(); }
      if(!spots){ spots=place(); hums=machines(); }
      const E=acEar.ok ? acEar : me().r, t=actx.currentTime, h=W.hour||12, ce=camera.matrixWorld.elements, duck=acSpeech.duck;
      const out=!(IN.room || IN.ph || GATE.ph), wet=WX.rain>0.22;
      const panOf=(dx,dy,dz,d)=>clamp((dx*ce[0]+dy*ce[1]+dz*ce[2])/Math.max(65,d),-0.8,0.8);
      let live=0, loudest=0;
      for(const s of spots){
        const dx=s.x-E.x, dy=s.y-E.y, dz=s.z-E.z, d=Math.hypot(dx,dy,dz), want0=out && d<s.R && !(s.beach && wet) ? s.prog(h) : null;
        const want=(want0==='station' || want0==='disc') && acMusic.rec.failed>=2 ? (want0==='station' ? 'radio29' : 'ballroom27') : want0;   // (no records to be had: the game's own tunes)
        if(!want){ if(s.live){ s.vol.gain.setTargetAtTime(0,t,0.2); s.quiet=(s.quiet||0)+dt; if(s.quiet>1.5) close(s); } continue; }
        s.quiet=0; if(!s.live) open(s); if(s.now!==want) tune(s, want); live++;
        // (through an open door or across the sand: loud enough to catch going by, gone a few dozen yards on; a little fading in and out, the old sets)
        const fade=s.set==='am' ? 0.82+0.18*Math.sin(W.t*0.37+s.x*0.01) : 1, k=s.lvl*airGain(d*1.9)*(1-sm(s.R*0.7,s.R,d))*fade;
        loudest=Math.max(loudest,0.26*k); s.vol.gain.setTargetAtTime(0.26*k*duck, t, 0.2); s.air.frequency.setTargetAtTime(airCutoff(d*1.2), t, 0.2);
        if(s.pan.pan) s.pan.pan.setTargetAtTime(panOf(dx,dy,dz,d), t, 0.15);
        if(s.set==='am' && Math.random()<dt*1.6) airBurst(actx, s.vol, W.au.nb, t+0.02, 'bandpass', R1(1500,4000), 2, 0.25*Math.random(), 0.001, 0.008);   // (the static's crackle)
        if((s.now==='ball' || s.now==='foot') && s.crowd && t>s.evT) moment(s, t+0.05);
        if(s.now==='station' || s.now==='disc') spin(s, t);
      }
      stat.live=live; stat.near=loudest; acMusic.rec.tidy();
      for(const m of hums){
        const dx=m.x-E.x, dy=m.y-E.y, dz=m.z-E.z, d=Math.hypot(dx,dy,dz), on=out && d<m.R && acMusic.hourK(m.h)>0.5, pn=panOf(dx,dy,dz,d);
        if(m.hum){ if(on && !m.live) humOpen(m); if(!m.live) continue;
          const k=on ? (m.kind==='wheel' ? 0.16 : 0.07)*airGain(d*(m.kind==='cool' ? 1.4 : 0.9))*(1-sm(m.R*0.7,m.R,d)) : 0;
          m.g.gain.setTargetAtTime(k, t, 0.3); if(m.pn.pan) m.pn.pan.setTargetAtTime(pn, t, 0.2); m.off=k>0 ? 0 : (m.off||0)+dt; if(m.off>3) humClose(m);
          if(m.kind==='wheel' && on && Math.random()<dt*0.25) airBurst(actx, A.bus, W.au.nb, t+0.03, 'bandpass', R1(500,800), 6, 0.05*airGain(d), 0.02, 0.25, pn);   // (a creak in the spokes)
          continue; }
        if(!on){ m.t=0; continue; }
        m.t-=dt; if(m.t>0) continue;
        const lv=airGain(d*0.6);
        if(m.kind==='rivet'){ airRivet(actx, A.bus, W.au.nb, t+0.05, 0.08*lv, pn, R1(0.8,2.6)); stat.rivets++; if(Math.random()<0.2){ airClang(actx, A.bus, t+R1(0.5,2), 0.05*lv, pn); stat.clangs++; } m.t=R1(2.5,7); }
        else { if(Math.random()<0.45){ airClang(actx, A.bus, t+0.05, 0.07*lv, pn); stat.clangs++; }
          else { const n=3+Math.floor(Math.random()*4); for(let i=0;i<n;i++) airBurst(actx, A.bus, W.au.nb, t+0.05+i*0.55, 'bandpass', 1100, 2.2, 0.09*lv, 0.002, 0.06, pn); stat.knocks++; }
          m.t=R1(3,9); }
      }
    }
    function stop(){ reset(); try{ A && A.bus.disconnect(); }catch(_){} A=null; M=null; era=''; }
    return { tick, reset, stop, get near(){ return stat.near||0; },
      get spots(){ return (spots||[]).map(s=>({x:Math.round(s.x), y:Math.round(s.y), z:Math.round(s.z), set:s.set, pk:s.pk||null, now:s.now, live:s.live})); },
      get machines(){ return (hums||[]).map(m=>({kind:m.kind, x:Math.round(m.x), y:Math.round(m.y), z:Math.round(m.z)})); },
      get status(){ return Object.assign({sets:spots?spots.length:0, playing:(spots||[]).filter(s=>s.live).map(s=>s.set+' '+(s.now||'-')+(s.rid?' '+s.rid:'')), machines:(hums||[]).map(m=>m.kind), recs:acMusic.rec.status}, stat); } };
  })();
