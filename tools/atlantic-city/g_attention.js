  // Crowd queries stay in placement order. Index the full path once per era,
  // including offsets, swimmers, and the longest excursion in ACTS (chase).
  const attention=(()=>{
    const cells=new Map(), empty=[], point=new T.Vector3();
    const cell=x=>Math.floor(x/400), key=(i,j)=>i*65536+j;
    let queries=0, candidates=0, previous=null;
    // Learn how long this player tends to hold a turn. A bank can be a
    // sustained circle or a brief correction. Score only completed forecasts.
    let sample=null, cross=.24, power=.25, learned=0;
    // Compare against the live choice on the same opportunity. This shadow
    // evaluation has no authority over lines, gestures, audio or the RNG.
    let pending=null, compared=0, different=0, fixedWins=0, learnedWins=0;
    function held(q,r){
      const p=pplPos(q,{});
      return inFrame(p.x,p.y+38*q.sc,p.z) && Math.hypot(p.x-r.x,p.y+52*q.sc-r.y,p.z-r.z)<230;
    }
    function pause(){ sample=pending=null; }
    function observe(B){
      if(pending && W.t-pending.t>=.8){
        const a=pending; pending=null;
        if(B===a.bird && W.t-a.t<=1.15 && !W.don?.talk){
          compared++;
          if(a.fixed!==a.alt){
            different++;
            const live=held(a.fixed,B.r), shadow=held(a.alt,B.r);
            if(live && !shadow) fixedWins++;
            if(shadow && !live) learnedWins++;
          }
        }
      }
      if(B.mode!=='air'){ sample=null; return; }
      if(sample && W.t-sample.t<.8 && B===sample.bird) return;
      if(sample && B===sample.bird && W.t-sample.t<=1.1 && Math.abs(sample.bank)>.08){
        const change=wrapA(B.r.head-sample.head);
        cross=.88*cross+sample.bank*change;
        power=.88*power+sample.bank*sample.bank;
        learned++;
      }
      sample={bird:B,head:B.r.head,t:W.t,bank:B.r._bank||0};
    }
    function reset(){
      cells.clear(); queries=candidates=0; previous=null;
      pause(); compared=different=fixedWins=learnedWins=0; cross=.24; power=.25; learned=0;
    }
    function build(){
      reset();
      const reach=Math.max(...Object.values(ACTS).map(a=>a.max||a.hi||0));
      for(const q of PPL.rec){
        const pad=320+reach+Math.hypot(...q.off)+(q.pose===4?24:0);
        const x=q.x+Math.sin(q.hd)*q.L, z=q.z+Math.cos(q.hd)*q.L;
        const i1=cell(Math.max(x,q.x)+pad), j1=cell(Math.max(z,q.z)+pad);
        for(let i=cell(Math.min(x,q.x)-pad);i<=i1;i++)
          for(let j=cell(Math.min(z,q.z)-pad);j<=j1;j++){
            const k=key(i,j);
            if(!cells.has(k)) cells.set(k,[]);
            cells.get(k).push(q);
          }
      }
    }
    // Only use for point queries within 320. Callers still check live positions.
    function around(x,z){
      const list=cells.get(key(cell(x),cell(z)))||empty;
      queries++; candidates+=list.length;
      return list;
    }
    // Estimate whether the head is in frame. Buildings can still occlude it.
    function inFrame(x,y,z){
      point.set(x,y,z).project(camera);
      return Math.abs(point.x)<.95 && Math.abs(point.y)<.90 && point.z>=-1 && point.z<=1;
    }
    function choose(near,B,roll,lead=.85,gain=clamp(cross/power,0,2)){
      const r=B.r, step=clamp(B.v*lead,-40,200);
      const turn=B.mode==='air' ? (r._bank||0)*gain : 0;
      const dx=Math.sin(r.head+turn/2)*step, dz=Math.cos(r.head+turn/2)*step;
      const c=Math.cos(turn), s=Math.sin(turn);
      let best=null, highest=-Infinity;
      for(let i=0;i<near.length;i++){
        const a=near[i], [q,d,x,y,z]=a, h=y+38*q.sc;
        const visible=inFrame(x,h,z);
        const u=x-dx-r.x, v=z-dz-r.z;
        const next=inFrame(r.x+c*u-s*v,h,r.z+s*u+c*v);
        const distance=Math.hypot(u,h-r.y,v);
        // A seeded rotation breaks ties without consuming a draw per person.
        const score=+visible+.85*next-.003*d-.004*distance
          -(previous===q ? .65 : 0)+.18*((roll+i*.618034)%1);
        if(score>highest){ best=a; highest=score; }
      }
      previous=best[0];
      return best;
    }
    function pick(near,B,roll){
      const before=previous;
      const fixed=choose(near,B,roll,.85,2);
      if(B.mode==='air' && !pending){
        previous=before;
        const alt=choose(near,B,roll);
        previous=fixed[0];
        pending={t:W.t,bird:B,fixed:fixed[0],alt:alt[0]};
      }
      return fixed;
    }
    return {build,reset,pause,around,observe,choose,pick,get status(){
      return {population:PPL.rec.length,queries,candidates,learned,turnGain:clamp(cross/power,0,2),
              compared,different,fixedWins,learnedWins};
    }};
  })();
