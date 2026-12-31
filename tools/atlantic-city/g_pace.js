  // ---------- THE PICTURE'S PACE: how fine the picture is drawn on a phone or tablet, and what gives when it cannot keep up ----------
  // On a tablet the picture went through a sheet with no smoothing of its own but a blur laid over the finished edges, and a pen
  // line came out of it ragged (the steward's screenshot, 2026-12-22). Each point of the sheet now has four samples, as on a
  // computer, on a sheet a little smaller. The engine's own governor belongs to its races and does not run here; this is the
  // town's. It looks at the time between frames, as they really come; if they come slowly for three seconds together it takes
  // one step down, and it never steps up again in the same sitting (a picture that keeps changing its mind is worse than either).
  const PACE={ lv:0, ema:16, slow:0, seen:0, on:typeof isTouch!=='undefined' && isTouch };
  // [the most points in the sheet; how near one must be to be drawn in the fine figure, and at most how many are; from where on
  //  the thin one does. The nearest come first, so the reach costs nothing beyond the number]
  const PACE_STEPS=[[2.0e6,190,9,440,1250],[1.5e6,160,7,390,1100],[1.15e6,130,5,330,950],[0.9e6,110,4,290,820]];   // (the fifth: from where the thumbnail figure; and a fourth step, 31 December 2026)
  function paceSet(){ if(!PACE.on) return; const s=PACE_STEPS[PACE.lv]; LUX.MAXPX=s[0]; crowdView.reach(s[1],s[2],s[3],s[4]); }
  function paceInit(){ if(!PACE.on) return; if(LUX.ok===null && SAFE.level<1 && renderer.capabilities.isWebGL2) LUX.aa='msaa'; paceSet(); }
  // (now: the clock of the frame, in seconds. A gap of a quarter of a second is a page that was put away, not a slow one)
  function paceTick(now){ if(!PACE.on) return; const d=(now-PACE.seen)*1000; PACE.seen=now; if(!(d>4) || d>250 || W.t<6) return;
    PACE.ema+=(d-PACE.ema)*0.05; if(PACE.ema>27){ PACE.slow+=d/1000; if(PACE.slow>3 && PACE.lv<PACE_STEPS.length-1){ PACE.lv++; PACE.slow=-3; paceSet(); } } else PACE.slow=Math.min(0,PACE.slow); }
