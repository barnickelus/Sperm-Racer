  // Shared with the Voice Lab. Use active speech for level matching so a dramatic
  // pause doesn't make the rest of that sentence louder. Leave room for the EQ.
  function voiceLevel(samples, sr) {
    let energy=0, count=0, peak=0;
    const n=Math.round(sr*.04);
    for(let i=0;i<samples.length;i+=n){
      let sum=0, end=Math.min(i+n,samples.length);
      for(let j=i;j<end;j++){ const x=samples[j]; sum+=x*x; peak=Math.max(peak,Math.abs(x)); }
      if(sum>.0004*(end-i)){ energy+=sum; count+=end-i; }
    }
    return Math.min(1.28,.72/Math.max(.01,peak),.115/Math.sqrt(energy/Math.max(count,1)+1e-7));
  }
  function voiceTone(ctx, src, samples, drives, size, face, age) {
    const [fear,greed,trust,anger,wonder,pride,duty,warm]=drives;
    const bound=(x,m)=>Math.max(-m,Math.min(x,m));
    const bass=bound(.035*(size-100)+.018*(face-100)+warm+trust-fear-.35,1.9);
    const focus=bound(1.45*anger+.55*pride+.75*wonder-.75*warm-.013*(age-38)-.85,1.5);
    let out=src;
    for(const [type,freq,db] of [['highpass',65,0],['lowshelf',225,bass],['peaking',2500,focus],['highshelf',6100,-1.25]]){
      const eq=ctx.createBiquadFilter(); eq.type=type; eq.frequency.value=freq;
      eq.Q.value=type==='highpass'?-3:.72; eq.gain.value=db;
      out.connect(eq); out=eq;
    }
    const level=ctx.createGain();
    level.gain.value=voiceLevel(samples,src.buffer.sampleRate)*(.88+.07*anger-.055*fear);
    out.connect(level); return level;
  }
  function voiceInflection(drives, letters, size, face, age) {
    const [fear,greed,trust,anger,wonder,pride,duty,warm]=drives;
    const body=(100-size)*.012+(100-face)*.007+(40-age)*.006;
    const feel=.52*fear+.26*warm+.35*wonder-.25*pride+.33*anger+.18*greed-.22*duty-.16*trust+(letters[0]==='E'?.11:-.11)-.45;
    return Math.min(1.35,Math.max(-1.35,body+feel));
  }
