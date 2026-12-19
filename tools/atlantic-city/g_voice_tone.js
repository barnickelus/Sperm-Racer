// Match levels using active speech. Keep headroom for the tone controls.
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
// Profiles describe a stylized performance of the same recorded line.
// Preserve a character's starting color and leave the manual pitch knob independent.
function performanceProfile({D,size,face,age,mb,shift,pace}) {
 const [fear,greed,trust,anger,wonder,pride,duty,warm]=D.map(x=>x-.5);
 const years=(age-40)/45;
 const cap=(v,m)=>m*Math.tanh(v/m);
 const body=(100-size)*.019+(100-face)*.013;
 const feel=1.32*fear+.66*greed-.65*trust+.85*anger+1.36*wonder-.86*pride-.53*duty+.53*warm+(mb[0]==='E'?.12:-.12);
 const semis=cap(body+feel-1.95*years,3.3)+shift;
 const pitch=2**(semis/12);
 // Small changes in articulation and silence duration, without forcing every
 // recording through a stretcher. Manual pace still works at either extreme.
 const tempo=.054*fear+.095*greed-.077*trust+.034*anger-.072*wonder-.064*pride+.075*duty-.055*warm-.053*years;
 const stretch=(1+pace/100)*(1+cap(tempo,.092));
 const low=cap(.045*(size-100)+.025*(face-100)+3.3*warm+2.9*trust-2.1*fear+2.5*pride-.85*years,3.8);
 const edge=cap(3.8*anger+2.2*greed+2.4*duty+1.6*pride-2.1*warm-2.35*trust,3.8);
 const air=cap(-4.2*years+2.2*wonder+1.6*fear-.95*pride-1.75*warm,4.4)-1.2;
 const volume=.82+cap(.21*anger+.09*pride-.14*fear-.13*trust+.08*duty,.15);
 return {pitch,stretch,rate:pitch*stretch,low,edge,air,volume,years,D};
}
function voiceTone(ctx,src,samples,p){
 let out=src;
 for(const [kind,hz,db] of [['highpass',65,0],['lowshelf',245,p.low],['peaking',2450,p.edge],['highshelf',4900,p.air]]){
  const eq=ctx.createBiquadFilter();eq.type=kind;eq.frequency.value=hz;eq.Q.value=kind==='highpass'?-3:.72;eq.gain.value=db;
  out.connect(eq);out=eq;
 }
 const gain=ctx.createGain();
 gain.gain.value=voiceLevel(samples,src.buffer.sampleRate)*p.volume;
 out.connect(gain);return gain;
}
// Match expression to the phrase, independent of its duration. Integrate rate
// over time so the speaker follows exactly the same playback curve.
function directPhrase(src,pcm,p,start) {
 const sr=src.buffer.sampleRate, duration=pcm.length/sr/p.pitch;
 const [fear,greed,trust,anger,wonder,pride,duty,warm]=p.D;
 const steps=Math.max(16,Math.ceil(duration*60)),dt=duration/steps;
 const rates=new Float32Array(steps+1),positions=new Float64Array(steps+1);
 let sum=0;
 for(let i=0;i<=steps;i++){
  const u=i/steps,t=u*duration;
  const contour=(.83*wonder-.48*pride-.29*duty+.26*greed)*(u-.5)
     +(.13+.36*warm+.39*wonder)*(1-.78*duty)*Math.sin(2*Math.PI*u)
     +(.16*fear*fear+.045*Math.max(p.years,0))*Math.sin(2*Math.PI*4.3*t)
     +.21*anger*Math.exp(-12*u)-.25*trust*u;
  rates[i]=2**(contour/12);
  sum+=rates[i]*((i===0||i===steps)?.5:1);
 }
 for(let i=0;i<=steps;i++){
  rates[i]*=p.pitch*steps/sum;
  if(i)positions[i]=positions[i-1]+(rates[i]+rates[i-1])*.5*dt*sr;
 }
 src.playbackRate.setValueCurveAtTime(rates,start,duration);
 return time=>{const n=Math.max(0,Math.min(steps,time/dt)),i=Math.floor(n);return i>=steps?pcm.length:positions[i]+(positions[i+1]-positions[i])*(n-i)};
}

// Match overlapping waveform segments before cross-fading to keep the pitch intact.
async function phraseSpeed(x,sr,speed,valid){
 if(Math.abs(speed-1)<.002)return x;
 const hop=Math.round(.035*sr), overlap=Math.round(.017*sr), reach=Math.round(.013*sr);
 const y=new Float32Array(Math.ceil(x.length/speed)+hop+overlap);
 y.set(x.subarray(0,hop+overlap));
 let end=Math.min(x.length,hop+overlap);
 // Return the main thread to rendering and input during longer searches.
 let until=performance.now()+2;
 for(let at=hop;at*speed<x.length;at+=hop){
  if(performance.now()>=until){
   if(globalThis.scheduler?.yield) await globalThis.scheduler.yield();
   else await new Promise(resolve=>setTimeout(resolve,0));
   if(!valid()) return null;
   until=performance.now()+2;
  }
  const ideal=Math.round(at*speed);
  const low=Math.max(0,ideal-reach),high=Math.min(x.length-overlap,ideal+reach);
  if(low>high)break;
  let best=Math.min(ideal,high),value=-Infinity;
  function search(start,stop,step,stride){
   for(let i=start;i<=stop;i+=step){
    let corr=0,norm=1e-8;
    for(let j=0;j<overlap;j+=stride){
     const a=y[at+j],b=x[i+j];corr+=2*a*b;norm+=a*a+b*b
    }
    const score=corr/norm-.045*Math.abs(i-ideal)/reach;
    if(score>value){value=score;best=i}
   }
  }
  search(low,high,4,6);value=-Infinity;
  search(Math.max(low,best-5),Math.min(high,best+5),1,2);
  for(let j=0;j<overlap;j++){
   const f=.5-.5*Math.cos(Math.PI*j/overlap);
   y[at+j]+=(x[best+j]-y[at+j])*f
  }
  const n=Math.min(x.length-best,hop+overlap);
  y.set(x.subarray(best+overlap,best+n),at+overlap);end=at+n;if(best+n>=x.length)break;
 }
 return y.subarray(0,end)
}
