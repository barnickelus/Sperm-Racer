  // ---------- WHAT THE TWO OF THEM KNOW, AND WHAT TAUGHT IT TO THEM ----------
  // Nobody speaks of a thing before it has happened to him (the steward, 2026-12-23: "Make sure the characters don't know things
  // from time travel before they're supposed to. Event driven dialogue?"). Every fact that comes of the road is here once, with the
  // event that teaches it. A line that leans on one carries its name (k:'f27 fin'), and is not picked until it is known; and for a few
  // minutes after something has been learned, what there is to say about it comes first. What they know from home, as two birds of
  // 1987 who listen, needs no fact: that there was a crash in 1929, that casinos came in 1978. check-know.mjs reads every line there is
  // against this list, and the people's lines against their own year.
  const KNOW={
    yr:()=>roadFound(),                          // which year this is: they have read a date
    up:()=>!!ROAD.found.now,                     // the winter of 2027: they have been there
    f27:()=>!!ROAD.found['1927'], f29:()=>!!ROAD.found['1929'], f32:()=>!!ROAD.found['1932'],
    ph:()=>(ROAD.seen.ph|0)>0,                   // the telephones of 2027: they have looked at one
    dot:()=>!!ROAD.told, ry:()=>!!(ROAD.met.ryMeet || ROAD.rayMet), ray:()=>!!ROAD.rayMet, dump:()=>!!ROAD.ray, trunk:()=>!!ROAD.trunk, safe:()=>!!ROAD.safe, organ:()=>!!ROAD.organ,   // the bread lady’s tunnel; Ray at his door in 1987; Ray in 2027; his dumpster; the trunk; the safe; the big pipe
    tops:()=>!!ROAD.seen.tops,                   // the days the market broke: looked up in 2027
    c29:()=>!!(ROAD.seen.c29 || ROAD.seen.tops), c87:()=>!!(ROAD.seen.c87 || ROAD.seen.tops),   // ... or lived through
    fin:()=>!!fold().open, wal:()=>!!fold().w89, shut31:()=>!!ROAD.seen.shut31,   // Mr. Finch; his son; and that his window closed in 1931 with their money behind it
    mac:()=>fold().macN>0 || !!ROAD.met.mac27, dee:()=>fold().deeN>0, pawn:()=>!!(W.haul && W.haul.pawn && W.haul.pawn.met),
    don:()=>!!(W.don && W.don.stage!=='new') || !!ROAD.met.don, aug:()=>!!(W.haul && W.haul.tr && W.haul.tr.sold) || !!ROAD.met.don };
  const KNOWN={ t:0, at:{}, was:null, tick:0 };
  const knows=k=>!k || k.split(' ').every(f=>f[0]==='-' ? !KNOW[f.slice(1)]() : KNOW[f]());   // ('-tops': only while they do not know it)
  // how much more a line is wanted just now, for what it is about having only just been learned
  const knowNew=k=>{ if(!k) return 1; let w=1; for(const f of k.split(' ')){ const t=KNOWN.at[f]; if(t!=null && KNOWN.t-t<260) w=Math.max(w, 6-4*(KNOWN.t-t)/260); } return w; };
  // once a second: what have they learned? And the two bad days, lived through
  function knowTick(dt){ KNOWN.t+=dt; KNOWN.tick-=dt; if(KNOWN.tick>0 || !W.built || W.cover || GATE.ph) return; KNOWN.tick=1;
    const d=CAL.day && CAL.day[0], S=ROAD.seen; if(d && roadFound()){ if(Y29() && d>='10-29' && !S.c29){ S.c29=1; roadSave(); if(d==='10-29') birdsWhen(S.tops ? ROAD_SAY.crash29k : ROAD_SAY.crash29, 20); } if(Y87() && d>='10-19' && !S.c87){ S.c87=1; roadSave(); if(d==='10-19') birdsWhen(S.tops ? ROAD_SAY.crash87k : ROAD_SAY.crash87, 20); } }
    if(TL.met['1927'] && !ROAD.met.mac27){ ROAD.met.mac27=1; roadSave(); } if(W.don && W.don.stage!=='new' && !ROAD.met.don){ ROAD.met.don=1; roadSave(); }
    const now={}; for(const f in KNOW) now[f]=KNOW[f](); if(KNOWN.was) for(const f in now) if(f!=='yr' && now[f] && !KNOWN.was[f]){ KNOWN.at[f]=KNOWN.t; BT.t=Math.min(BT.t, 7+4*Math.random()); } KNOWN.was=now; }
