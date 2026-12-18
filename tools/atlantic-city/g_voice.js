  // Atlantic City speech. No network work at the cover. Bubble text stays authoritative.
  const acSpeech=(()=>{
    const root='ac-voices/', labels=['All voices','Cast only','Voices off'];
    const sizes={augie:[90,117,38],don:[120,99,64],skuaboss:[115,128,53],nicky:[86,90,31],
                 sal:[108,102,41],pawn:[96,90,57],finch:[87,108,61]};
    const roles={'mob:don':'don','mob:sal':'sal','mob:nicky':'nicky','mob:augie':'augie',
                 'mob:skua':'skuaboss',skua:'skuaboss','fin:leo':'finch','in:pawn':'pawn'};
    let mode=0, table, loading, retry=0, active=null, pending=null, lastCrowd=-Infinity, played=0;
    try {mode=Number(localStorage.getItem('acVoiceMode'))||0; if(!labels[mode]) mode=0;}catch(_){}
    const packs=new Map(), decoded=new Map(), recent=new Map();
    function memo(cache,k,max,read){
      if(cache.has(k)){ const v=cache.get(k); cache.delete(k); cache.set(k,v); return v; }
      const p=read().catch(e=>{if(cache.get(k)===p) cache.delete(k); throw e;});
      cache.set(k,p); if(cache.size>max) cache.delete(cache.keys().next().value);
      return p;
    }
    async function get(name){
      const res=await fetch(root+name);
      if(!res.ok) throw Error('Speech asset unavailable');
      return res;
    }
    function prime(){
      if(mode===2 || W.mute || table || loading || Date.now()<retry) return loading;
      loading=get('cast-v1.json').then(r=>r.json()).then(data=>{table=data;})
        .catch(()=>{retry=Date.now()+30000;}).finally(()=>{loading=null;});
      return loading;
    }
    function buffer([pack,start,length]){
      return memo(decoded,pack+':'+start,12,async()=>{
        const bytes=await memo(packs,pack,5,async()=>(await get(pack+'.bin')).arrayBuffer());
        return actx.decodeAudioData(bytes.slice(start,start+length));
      });
    }
    function fade(){
      const v=active; if(!v) return; active=null;
      const now=actx.currentTime;
      v.gain.gain.cancelScheduledValues(now);
      v.gain.gain.setTargetAtTime(0,now,.012);
      v.src.stop(now+.07);
    }
    function stop(){pending=null; fade();}
    function allowed(){return W.on && W.au && !W.mute && !W.cover && mode!==2 && !document.hidden &&
      !GATE.ph && !IN.ph && actx && actx.state==='running';}
    function change(){
      mode=(mode+1)%3; stop();
      try{localStorage.setItem('acVoiceMode',String(mode));}catch(_){}
      prime(); return labels[mode];
    }
    function mix(v){
      const p=typeof v.pos==='function'?v.pos():v.pos, r=me().r;
      const x=p[0]-r.x,y=p[1]-r.y,z=p[2]-r.z,d=Math.hypot(x,y,z);
      const e=camera.matrixWorld.elements;
      const pan=clamp((x*e[0]+y*e[1]+z*e[2])/Math.max(65,d),-.78,.78);
      const gain=v.story ? .96 : v.named ? .86*clamp(1-(d-95)/470,0,1)
        : (v.soft ? .32 : .58)*clamp(1-(d-50)/260,0,1);
      return {pan,gain};
    }
    function current(v){
      return allowed() && v.room===IN.room && v.era===W.era &&
        (!v.story || (W.don && W.don.talk===v.story && v.story.i===v.line)) &&
        (v.named || (!mode && !(W.don && W.don.talk)));
    }
    function tick(){
      if(pending && !current(pending)) pending=null;
      const v=active; if(!v) return;
      if(!current(v)){fade();return;}
      const now=actx.currentTime;
      if(now<v.next) return;
      v.next=now+.05;
      const {pan,gain}=mix(v);
      v.gain.gain.setTargetAtTime(gain,now,.055);
      if(v.pan) v.pan.pan.setTargetAtTime(pan,now,.07);
    }
    function jaw(){
      const v=active;
      if(!v || v.who!=='don') return null;
      const pcm=v.src.buffer.getChannelData(0);
      const start=Math.max(0,Math.floor((actx.currentTime-v.start)*v.speed)),end=Math.min(start+1000,pcm.length);
      let energy=0;
      for(let i=start;i<end;i+=4) energy+=pcm[i]*pcm[i];
      return .27*clamp(Math.sqrt(energy*4/Math.max(1,end-start))*5.5,0,1);
    }
    async function speak(b,text,key,q,tone){
      if(!allowed() || !text || text==='…') return;
      const named=roles[key], now=actx.currentTime;
      const story=named && W.don && W.don.talk && key==='mob:'+W.don.speaking ? W.don.talk : null;
      if(!named && (!q || mode || pending || active || now-lastCrowd<3.6 || W.don?.talk)) return;
      const mi=named?NPC_CH[named]:mindOf(q);
      if(!mi || mi.kid) return;
      const who=named || (mi.fem?'local_f':'local_m');
      if(!named && now-(recent.get(text)??-Infinity)<30) return;
      const v={named,story,line:story?.i,who,pos:b.pos,room:IN.room,era:W.era,soft:tone==='mut'};
      if(mix(v).gain<.09) return;
      if(!table) await prime();
      const clip=table?.[who]?.[text];
      if(!Array.isArray(clip) || !current(v) || b.pos!==v.pos || (!story && (active?.story || pending?.story))) return;
      if(!named && (pending || active)) return;
      pending=v;
      try{
        const audio=await buffer(clip);
        if(pending!==v || !current(v) || b.pos!==v.pos || b.life<=0 || actx.currentTime-now>(named?1.4:.7)) return;
        const {pan,gain}=mix(v); if(gain<.06) return;
        const [size,face,age]=named?sizes[who]:[clamp(100*q.sc,75,125),78+mh(q,17)*46,
          /^(nsen|nsenw)$/.test(q.kind)?68:19+mh(q,18)*36];
        const last=named && NPC.last[who];
        const drives=last && last.text===text ? last.feelings : drvFeel(mi.e,mi.lt,mi.own,Y29()?[['crash_news',1]]:[]);
        const shift=voiceInflection(drives,mi.lt,size,face,age)+(named?0:(mh(q,19)-.5)*1.4);
        const src=v.src=actx.createBufferSource(); src.buffer=audio;
        src.playbackRate.value=2**(shift/12);
        const level=voiceTone(actx,src,audio.getChannelData(0),drives,size,face,age);
        v.gain=actx.createGain(); level.connect(v.gain);
        if(actx.createStereoPanner){v.pan=actx.createStereoPanner(); v.pan.pan.value=pan; v.gain.connect(v.pan);}
        (v.pan||v.gain).connect(W.au.out);
        const t=v.start=actx.currentTime; v.next=t+.05; v.speed=audio.sampleRate*src.playbackRate.value;
        v.gain.gain.setValueAtTime(0,t); v.gain.gain.linearRampToValueAtTime(gain,t+.018);
        src.onended=()=>{ if(active===v) active=null; (v.pan||v.gain).disconnect(); };
        fade(); src.start(); active=v; played++;
        if(!named){
          lastCrowd=t; recent.set(text,t); if(recent.size>20) recent.delete(recent.keys().next().value);
        }
        const duration=audio.duration/src.playbackRate.value+.15;
        if(story) story.t=Math.max(story.t,duration);
        b.max+=Math.max(0,duration-b.life); b.life=Math.max(b.life,duration);
      }finally{ if(pending===v) pending=null; }
    }
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    return {prime,stop,tick,jaw,change, get label(){return labels[mode];},
      get duck(){return active ? active.named ? .44 : .72 : 1;},
      get status(){return {mode:labels[mode],speaker:active?.who||null,played,ready:!!table};},
      say(...args){speak(...args).catch(()=>{});}};
  })();
