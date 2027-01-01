  // ---------- music from places ----------
  // 1927: the dance band in the Grand Pier's ballroom, the carousel's band organ, the circus band in the Hippodrome, a coin piano in
  // every penny arcade. 1929: the ballroom at night, a radio on the lunch counter, someone practising the violin upstairs.
  // 1987: the casino lounges, the video arcades, the record shops. Today: a band in the club on the boards, the casinos' pop,
  // the karaoke bars, the arcades, and one car in the car park with the bass on. Each piece is the game's own, written by rules and a seed (tools/atlantic-city/music), a loop
  // with half a second to spare at each end; it is fetched only when the birds come near, and heard from where it is: fainter
  // and duller with distance, duller still through a hall's walls, left or right as it lies. Indoors the rooms keep their own band.
  const acMusic=(()=>{
    const root='ac-music/', M0=0.5, XF=0.06;
    const PIECES={"ballroom27":{"f":"ballroom27-e1143b60.mp3","L":32.0,"bpm":120,"beats":64},"carousel27":{"f":"carousel27-01a0489e.mp3","L":36.0,"bpm":160,"beats":96},"hipp27":{"f":"hipp27-63e94b60.mp3","L":32.0,"bpm":120,"beats":64},"arcade27":{"f":"arcade27-0d66efb2.mp3","L":38.4,"bpm":100,"beats":64},"radio29":{"f":"radio29-cc7a625f.mp3","L":25.6,"bpm":75,"beats":32},"violin29":{"f":"violin29-89732053.mp3","L":28.8,"bpm":75,"beats":36},"lounge87":{"f":"lounge87-9f62f198.mp3","L":30.0,"bpm":96,"beats":48},"arcade87":{"f":"arcade87-3b26de96.mp3","L":25.6,"bpm":150,"beats":64},"records87":{"f":"records87-c704ab9e.mp3","L":30.72,"bpm":125,"beats":64},"venue":{"f":"venue-e7f6caad.mp3","L":30.0,"bpm":128,"beats":64},"popnow":{"f":"popnow-4cc63863.mp3","L":30.0,"bpm":96,"beats":48},"jump87":{"f":"jump87-a3b1b8ef.mp3","L":36.0,"bpm":160,"beats":96},"trio87":{"f":"trio87-b32941bb.mp3","L":32.0,"bpm":120,"beats":64},"dance87":{"f":"dance87-338dffde.mp3","L":32.0,"bpm":120,"beats":64},"beat87":{"f":"beat87-61ddaf8c.mp3","L":38.4,"bpm":100,"beats":64},"shore87":{"f":"shore87-749969ac.mp3","L":26.88,"bpm":142.857142857,"beats":64},"slow87":{"f":"slow87-32c00188.mp3","L":38.4,"bpm":75,"beats":48},"mall87":{"f":"mall87-7b2cfb2e.mp3","L":38.4,"bpm":100,"beats":64},"oldies87":{"f":"oldies87-79b88d69.mp3","L":36.0,"bpm":80,"beats":48},"salsa87":{"f":"salsa87-f4db3c69.mp3","L":30.0,"bpm":192,"beats":96},"show87":{"f":"show87-be830d5e.mp3","L":30.72,"bpm":125,"beats":64},"sax87":{"f":"sax87-36c015f2.mp3","L":38.4,"bpm":75,"beats":48},"beatnow":{"f":"beatnow-12854cc6.mp3","L":27.4286,"bpm":140,"beats":64}};
    const raw=new Map(), bufs=new Map(), wantT=new Map(), busy=new Set(), bad=new Set();
    let srcs=null, bus=null, got=0, tried=0;
    const stat={live:0, fetched:0, decoded:0, failed:0};
    // where each year's music is: [piece, place, level, reach, hall (the walls' muffling, Hz), hours [from, to], louder at night]
    const TY=()=>MAP.TOWN_Y, DY=()=>MAP.DECK_Y;
    function shops(sign, y, z){   // the shops along the boards with this sign over the door (not one that is empty, shut, owned, or the pawn shop)
      const out=[]; for(const L of W.lots||[]){ if(L.t!==sign || L.own) continue; const x=(L.x0+L.x1)/2;
        if((W.shutAt||[]).some(s=>Math.abs(s[0]-x)<2) || (W.emptyAt||[]).some(e=>Math.abs(e.x-x)<2) || (W.pawnAt && Math.abs(W.pawnAt.x0-L.x0)<1)) continue;
        out.push([x, y, z]); }
      return out; }
    function places(){
      const P=[], at=(piece,p,o)=>{ if(p) P.push(Object.assign({piece, x:p[0], y:p[1], z:p[2], lvl:1, R:600, hall:0, h:[0,24], night:1, sync:false}, o)); };
      const shopY=TY()+30, shopZ=-34;
      if(W.era==='1927' || (Y29() && !FALL())){
        if(W.ballroom) at('ballroom27', [W.ballroom[0], DY()+50, W.ballroom[2]], {lvl:1, R:1500, hall:1700, h:[10,24.75], night:1.3, sync:true});
        at('carousel27', W.carouselAt, {lvl:0.85, R:1000, h:[9,23.5]});
        if(W.hipp) at('hipp27', [W.hipp[0], DY()+50, W.hipp[2]], {lvl:0.9, R:1300, hall:1500, h:[13,23.5], night:1.2});
        for(const p of shops('PENNY ARCADE', shopY, shopZ)) at('arcade27', p, {lvl:0.6, R:440, h:[9,23.75]});
      } else if(W.era==='1929'){   // (from October, out of season: the arcades are shut, the carousel is still, the Hippodrome dark)
        if(W.ballroom) at('ballroom27', [W.ballroom[0], DY()+50, W.ballroom[2]], {lvl:0.6, R:1300, hall:1500, h:[19,24.5], night:1.2, sync:true});
        // (the radio on the lunch counter is the radios' own now: g_radio.js)
        for(const p of shops('ART NEEDLEWORK', TY()+100, -18)) at('violin29', p, {lvl:0.5, R:480, h:[10,18.5]});   // upstairs, the window open
      } else if(W.era==='1932'){   // (July 1932: the ballroom of an evening, the carousel with nobody much on it, one arcade; and the fiddle still upstairs)
        if(W.ballroom) at('ballroom27', [W.ballroom[0], DY()+50, W.ballroom[2]], {lvl:0.75, R:1300, hall:1600, h:[19,24.5], night:1.2, sync:true});
        at('carousel27', W.carouselAt, {lvl:0.7, R:900, h:[11,22]});
        for(const p of shops('PENNY ARCADE', shopY, shopZ)) at('arcade27', p, {lvl:0.45, R:400, h:[10,22.5]});
        for(const p of shops('ART NEEDLEWORK', TY()+100, -18)) at('violin29', p, {lvl:0.5, R:480, h:[10,18.5]});
      } else if(W.era==='1987'){
        // (each place has its own tune: the steward, 28 December 2026. The casinos' lounges have a band all day from half past eleven (research FUN-064), each its own kind, and are heard through the doors)
        const door=x=>[x, TY()+40, -70];
        at('jump87', door(-3600), {lvl:1.05, R:640, hall:2600, h:[11.5,28]});                                     // the Marigold: a jump band with a tenor saxophone in front
        at('trio87', door(-900), {lvl:1.0, R:600, hall:2600, h:[11.5,27]});                                      // the Golden Gull: a piano trio
        at('show87', door(300), {lvl:0.55, R:760, hall:2200, h:[11,28], night:1.4});                              // the Sultana Palace: the showroom's band
        at('lounge87', door(4600), {lvl:0.7, R:620, hall:2600, h:[11.5,28]});                                     // the Tidewater: a saxophone and an electric piano
        at('oldies87', door(2600), {lvl:0.7, R:560, hall:2200, h:[12,26]});                                       // the old Pelican's bar: the slow ones from when its people were young
        at('shore87', door(-6300), {lvl:0.85, R:640, hall:2300, h:[16,26.5], night:1.25});                        // the Sandpiper's bar: a bar band, guitars and a saxophone
        if(W.ballroom) at('mall87', W.ballroom, {lvl:0.8, R:1000, hall:1700, h:[10,22]});                         // the ship of shops: what is played to people who shop
        if(W.hipp) at('slow87', [W.hipp[0], DY()+50, W.hipp[2]], {lvl:0.8, R:1000, hall:900, h:[19.5,23.25]});    // the Hippodrome of an evening: a slow number, through the walls
        at('carousel27', W.carouselAt, {lvl:0.75, R:900, h:[10,23]});                                             // the carousel still has its band organ
        for(const [sign,piece,lvl,h] of [['VIDEO ARCADE','arcade87',0.5,[10,26]],['RECORDS • TAPES','records87',0.55,[10,22]],['RADIOS • TAPE PLAYERS','dance87',0.4,[10,22]],['AIRBRUSHED T-SHIRTS','beat87',0.48,[10,24]],['PIZZA BY THE SLICE','shore87',0.36,[11,26]],['NEON • POSTERS','slow87',0.32,[11,23]],['ICE CREAM','oldies87',0.34,[11,23.5]],['SURF SHOP','shore87',0.38,[9.5,21]],['DISCOUNT SHOES','dance87',0.34,[10,21]]])
          for(const p of shops(sign, shopY, shopZ)) at(piece, p, {lvl, R:440, h});                                // the shops, each with a tape or a station of its own by the door
        for(const p of shops('PSYCHIC • TAROT', TY()+100, -18)) at('sax87', p, {lvl:0.34, R:620, h:[20.5,26.5]}); // upstairs, the window open: somebody with a saxophone, at night, by himself
      } else if(W.era==='now'){
        if(W.beatCar) at('beatnow', W.beatCar, {lvl:1.0, R:780, hall:2400});                                            // a car in the car park on the boards, its boot up and the bass on: the waltz, as they have it now (g_road.js: the two pick it up here)
        at('venue', [300, TY()+40, -70], {lvl:0.9, R:850, hall:1500, h:[12,26.5], night:1.35});                         // the club on the boards
        for(const x of [-5200, -3600, 4600]) at('popnow', [x, TY()+40, -70], {lvl:0.45, R:520, hall:3000});           // the casinos still open play the hits
        for(const p of shops('KARAOKE BAR', shopY, shopZ)) at('popnow', p, {lvl:0.55, R:440, h:[15,26]});
        for(const p of shops('ARCADE', shopY, shopZ)) at('arcade87', p, {lvl:0.45, R:400, h:[10,26]});
      }
      // two tunes must not play over each other: of two places closer than this, the one named first keeps its music
      return P.filter((q,i)=>!P.slice(0,i).some(o=>Math.hypot(o.x-q.x, o.z-q.z)<320));
    }
    function hourK(h){ if(Array.isArray(h[0])) return Math.max(...h.map(hourK)); const t=W.hour||12, e=0.25, k=x=>sm(h[0],h[0]+e,x)*(1-sm(h[1]-e,h[1],x)); return Math.max(k(t), k(t+24)); }
    function fall(d,R){ const r=R*0.16; return Math.pow(r/(r+Math.max(0,d-40)),1.1)*(1-sm(R*0.72,R,d)); }
    function cutoff(d,R,hall){ const c=clamp(1-d/R,0,1); return Math.min(hall ? hall*(1+2*sm(320,90,d)) : 16000, 450*Math.pow(16000/450, Math.pow(c,1.3))); }   // (close by, the doors are open)

    function load(piece){
      if(bufs.has(piece) || busy.has(piece) || bad.has(piece) || !actx) return;
      busy.add(piece); tried++;
      const go=raw.has(piece) ? Promise.resolve(raw.get(piece)) :
        fetch(root+PIECES[piece].f).then(r=>{ if(!r.ok) throw new Error(r.status); return r.arrayBuffer(); }).then(ab=>{ raw.set(piece, ab); stat.fetched++; return ab; });
      go.then(ab=>actx.decodeAudioData(ab.slice(0))).then(b=>{ bufs.set(piece, b); got++; stat.decoded++; busy.delete(piece); },
        e=>{ busy.delete(piece); bad.add(piece); stat.failed++; console.warn('acw music', piece, e&&e.message||e); });
    }
    function chain(s){
      const au=W.au; if(!bus){ bus=actx.createGain(); bus.gain.value=1; bus.connect(au.out); }
      s.g=actx.createGain(); s.g.gain.value=0; s.lp=actx.createBiquadFilter(); s.lp.type='lowpass'; s.lp.Q.value=0.6; s.lp.frequency.value=cutoff(s.d,s.R,s.hall);
      s.pn=actx.createStereoPanner ? actx.createStereoPanner() : actx.createGain();
      s.g.connect(s.lp); s.lp.connect(s.pn); s.pn.connect(bus); s.nodes=[]; s.live=true; s.quiet=0;
      const P=PIECES[s.piece], now=actx.currentTime;
      // where to come in: the ballroom keeps time with the beat everything dances to; the rest come in anywhere
      if(s.sync){ const beats=(W.t+0.05)*P.bpm/60; s.off=((beats%P.beats)+P.beats)%P.beats*60/P.bpm; }
      else s.off=Math.random()*P.L;
      s.next=now+0.05;
    }
    function sched(s){
      const P=PIECES[s.piece], buf=bufs.get(s.piece), now=actx.currentTime; if(!buf) return;
      let n=0;
      while(s.next<now+0.6 && n++<3){
        const t=Math.max(s.next, now+0.02), off=Math.min(s.off, P.L-0.1), len=P.L-off;
        const src=actx.createBufferSource(), e=actx.createGain(); src.buffer=buf; e.gain.value=0; src.connect(e); e.connect(s.g);
        e.gain.setValueAtTime(0,t); e.gain.linearRampToValueAtTime(1,t+XF); e.gain.setValueAtTime(1,t+len); e.gain.linearRampToValueAtTime(0,t+len+XF);
        src.start(t, M0+off); src.stop(t+len+XF+0.05);
        src.onended=()=>{ try{ e.disconnect(); }catch(_){} };
        s.nodes.push(src); if(s.nodes.length>3) s.nodes.shift();
        s.next=t+len; s.off=0;
      }
    }
    function quit(s, hard){
      if(!s.live) return; s.live=false; const g=s.g, lp=s.lp, pn=s.pn, nodes=s.nodes, now=actx.currentTime;
      try{ g.gain.cancelScheduledValues(now); g.gain.setTargetAtTime(0, now, hard?0.03:0.25); }catch(_){}
      setTimeout(()=>{ for(const n of nodes){ try{ n.stop(); }catch(_){} } try{ g.disconnect(); lp.disconnect(); pn.disconnect(); }catch(_){} }, hard?200:1500);
      s.g=s.lp=s.pn=null; s.nodes=[];
    }
    function tick(dt){
      const au=W.au; if(!au || !actx || !W.built) return;
      if(!srcs) srcs=places();
      const E=acEar.ok ? acEar : me().r, now=actx.currentTime, T=W.t;
      const on=(typeof musicOn==='undefined' || musicOn) && !IN.room && !IN.ph && !GATE.ph;
      const ce=camera.matrixWorld.elements, duck=acSpeech.duck, night=W.night||0;
      let live=0, loudest=0;
      for(const s of srcs){
        const dx=s.x-E.x, dy=s.y-E.y, dz=s.z-E.z, d=Math.hypot(dx,dy,dz); s.d=d;
        const k=on && d<s.R ? s.lvl*hourK(s.h)*fall(d,s.R)*(1+(s.night-1)*night) : 0;
        if(on && d<s.R*1.2 && hourK(s.h)>0){ wantT.set(s.piece, T); load(s.piece); }
        loudest=Math.max(loudest,k); if(!s.live && k>0.002 && bufs.has(s.piece)) chain(s);
        if(!s.live) continue;
        live++;
        s.quiet=k>0.001 ? 0 : s.quiet+dt;
        if(s.quiet>2.5){ quit(s); continue; }
        s.g.gain.setTargetAtTime(1.6*k*duck, now, 0.25);
        s.lp.frequency.setTargetAtTime(cutoff(d,s.R,s.hall), now, 0.2);
        if(s.pn.pan) s.pn.pan.setTargetAtTime(clamp((dx*ce[0]+dy*ce[1]+dz*ce[2])/Math.max(65,d),-0.8,0.8), now, 0.1);
        sched(s);
      }
      stat.live=live; stat.near=loudest;   // (near: how loud the loudest of them is here, for g_score.js)
      // a decoded piece nobody has wanted for half a minute is let go (the file itself is kept, small)
      for(const [p,t] of wantT) if(T-t>30 && bufs.has(p) && !(srcs||[]).some(s=>s.live && s.piece===p)){ bufs.delete(p); wantT.delete(p); }
    }
    function reset(){ if(srcs) for(const s of srcs) quit(s, true); srcs=null; }
    // ---- old records (1927 and 1929): American 78s of 1920 to 1925, out of copyright, heard from radios and phonographs ----
    // (the steward's leave, 2026-12-21; who played them and where they come from: ac-music/pd/records.json and HISTORY.md.)
    // A record is three minutes or more, so it is fetched only when a set is about to play it, decoded at a low rate (the 78s
    // hold nothing above seven thousand cycles) to keep a phone's memory small, and let go as soon as no set plays it.
    const REC=(()=>{
      const RECORDS={"whispering":{"f":"whispering-d9fa047d.mp3","L":199.55,"k":"dance"},"aprilshowers":{"f":"aprilshowers-cbffeb41.mp3","L":197.49,"k":"dance"},"charleston":{"f":"charleston-9259e198.mp3","L":244.61,"k":"dance"},"copenhagen":{"f":"copenhagen-37969404.mp3","L":153.03,"k":"jazz"},"tinroof":{"f":"tinroof-d910fb0b.mp3","L":181.60,"k":"jazz"},"panama":{"f":"panama-414ab6aa.mp3","L":159.63,"k":"jazz"},"chattanooga":{"f":"chattanooga-11256651.mp3","L":178.65,"k":"jazz"},"margie":{"f":"margie-86f025d7.mp3","L":196.10,"k":"dance"},"thunderer":{"f":"thunderer-6d91d1a1.mp3","L":198.58,"k":"band"},"hawaiiandreams":{"f":"hawaiiandreams-a23769c4.mp3","L":182.96,"k":"hawaii"},"kamehameha":{"f":"kamehameha-7754bb77.mp3","L":174.32,"k":"hawaii"},"allalone":{"f":"allalone-af7e3501.mp3","L":193.83,"k":"waltz"},"waltzlongago":{"f":"waltzlongago-6694807c.mp3","L":196.94,"k":"waltz"},"merrywidow":{"f":"merrywidow-44fcfa4b.mp3","L":186.51,"k":"waltz"},"midnightwaltz":{"f":"midnightwaltz-243c5589.mp3","L":192.73,"k":"waltz"},"herbertwaltzes":{"f":"herbertwaltzes-ab99ffdc.mp3","L":181.21,"k":"waltz"},"songsofyesterday":{"f":"songsofyesterday-81b4fbc7.mp3","L":233.72,"k":"waltz"},"adoration":{"f":"adoration-ea17d0b7.mp3","L":181.92,"k":"waltz"},"avalon":{"f":"avalon-649fd70a.mp3","L":244.53,"k":"dance"},"songofindia":{"f":"songofindia-82acc8c5.mp3","L":171.44,"k":"dance"},"tootsie":{"f":"tootsie-69f3d1ab.mp3","L":200.93,"k":"dance"},"lazydaisies":{"f":"lazydaisies-f309db0c.mp3","L":176.35,"k":"dance"},"sugarwalks":{"f":"sugarwalks-ddd82f35.mp3","L":187.35,"k":"dance"},"loosefeet":{"f":"loosefeet-cc83674b.mp3","L":196.31,"k":"dance"}};
      const rb=new Map(), rbusy=new Set(), rbad=new Set(), rwant=new Map(), rst={fetched:0, decoded:0, failed:0, freed:0};
      let dec=null;
      function decoder(){ if(dec!==null) return dec;
        try{ const O=window.OfflineAudioContext||window.webkitOfflineAudioContext; dec=new O(1, 16000, 16000); }catch(_){ dec=false; }
        return dec; }
      function decode(ab){ const d=decoder();
        if(d) return new Promise((ok,no)=>{ const p=d.decodeAudioData(ab.slice(0), ok, no); if(p && p.then) p.then(ok,no); }).catch(()=>actx.decodeAudioData(ab));
        return actx.decodeAudioData(ab); }
      function load(id){
        if(rb.has(id) || rbusy.has(id) || rbad.has(id) || !actx || !RECORDS[id]) return;
        rbusy.add(id);
        fetch(root+'pd/'+RECORDS[id].f).then(r=>{ if(!r.ok) throw new Error(r.status); rst.fetched++; return r.arrayBuffer(); }).then(decode)
          .then(b=>{ rbusy.delete(id); if(rwant.has(id)){ rb.set(id,b); rst.decoded++; } }, e=>{ rbusy.delete(id); rbad.add(id); rst.failed++; console.warn('acw record', id, e&&e.message||e); });
      }
      // a station's or a phonograph's running order: each record once, in a shuffled order fixed by the seed, a gap between
      function order(ids, seed){ const a=ids.filter(i=>RECORDS[i]); let h=seed*9301+49297;
        for(let i=a.length-1;i>0;i--){ h=(h*9301+49297)%233280; const j=Math.floor(h/233280*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
      function at(list, gap, T){   // what is on at time T (seconds): {id, off} or {id:null, off: seconds into the gap}
        const tot=list.reduce((s,i)=>s+RECORDS[i].L+gap, 0); if(!tot) return {id:null, off:0};
        let t=((T%tot)+tot)%tot;
        for(const i of list){ const L=RECORDS[i].L; if(t<L) return {id:i, off:t, left:L-t}; t-=L; if(t<gap) return {id:null, off:t, next:i}; t-=gap; }
        return {id:null, off:0}; }
      return {
        ids:Object.keys(RECORDS), kind:id=>RECORDS[id]&&RECORDS[id].k, order, at,
        need(id){ if(!RECORDS[id]) return null; rwant.set(id, W.t); load(id); return rb.get(id)||null; },
        // (a record no set has wanted for some seconds is let go: the buffers are large)
        tidy(){ for(const [id,t] of rwant) if(W.t-t>8 || W.t<t){ rwant.delete(id); if(rb.delete(id)) rst.freed++; } },
        get failed(){ return rbad.size; },
        get status(){ return Object.assign({held:[...rb.keys()]}, rst); } };
    })();
    function stop(){ reset(); try{ bus && bus.disconnect(); }catch(_){} bus=null; }
    return { tick, reset, stop, shops, hourK, get near(){ return stat.near||0; },
      // (for the radios, g_radio.js: a piece is fetched when wanted and kept while it is)
      need(piece){ if(!PIECES[piece]) return null; wantT.set(piece, W.t); load(piece); return bufs.get(piece)||null; },
      length(piece){ return PIECES[piece] ? PIECES[piece].L : 0; },
      rec: REC,
      // the placed music takes over from the old band out of doors, unless the files cannot be had (opened from disk, or offline)
      get placed(){ return !(tried>=2 && got===0 && bad.size>=2); },
      get status(){ return Object.assign({sources:srcs?srcs.length:0, pieces:bufs.size, heard:(srcs||[]).filter(s=>s.live).map(s=>s.piece+' '+Math.round(s.d))}, stat); },
      get places(){ return (srcs||[]).map(s=>({piece:s.piece, x:Math.round(s.x), y:Math.round(s.y), z:Math.round(s.z), R:s.R, h:s.h})); } };
  })();
