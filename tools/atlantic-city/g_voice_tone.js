// Match levels using active speech. Keep headroom for the tone controls.
  function voiceLevel(samples, sr, free) {
    let energy=0, count=0, peak=0;
    const n=Math.round(sr*.04);
    for(let i=0;i<samples.length;i+=n){
      let sum=0, end=Math.min(i+n,samples.length);
      for(let j=i;j<end;j++){ const x=samples[j]; sum+=x*x; peak=Math.max(peak,Math.abs(x)); }
      if(sum>.0004*(end-i)){ energy+=sum; count+=end-i; }
    }
    // The master bus runs at 0.45 into a limiter, so a peak near full scale is
    // safe here. The old 0.72 ceiling left a third of the takes up to 2.6 dB quiet.
    // free: the level the speech asks for, before the peak rule (voiceHold uses it).
    return Math.min(1.6,free?9:.98/Math.max(.01,peak),.115/Math.sqrt(energy/Math.max(count,1)+1e-7));
  }
// Lean on the stressed syllables: what is louder than the line's middle level is
// made louder still and what is quieter a little quieter, moving no faster than
// a syllable does. An angry line lands harder than the even reading recorded.
function voicePunch(x,sr,amount){
 if(!(amount>1.01)) return x;
 const n=Math.max(1,Math.round(sr*.02)), blocks=Math.ceil(x.length/n), e=new Float32Array(blocks), g=new Float32Array(blocks+1);
 let sum=0,count=0;
 for(let b=0;b<blocks;b++){
  let q=0,c=0;
  for(let i=b*n,end=Math.min(x.length,i+n);i<end;i++){ q+=x[i]*x[i]; c++; }
  e[b]=Math.sqrt(q/Math.max(1,c)); if(e[b]>.012){ sum+=e[b]; count++; }
 }
 if(!count) return x;
 const mid=sum/count; let env=e[0];
 for(let b=0;b<blocks;b++){ env+=(e[b]-env)*(e[b]>env?.6:.25); g[b]=Math.max(.7,Math.min(1.5,(Math.max(env,1e-4)/mid)**(amount-1))); }
 g[blocks]=g[blocks-1];
 for(let i=0;i<x.length;i++){ const f=i/n, b=Math.min(blocks-1,Math.floor(f)); x[i]*=g[b]+(g[b+1]-g[b])*(f-b); }
 return x;
}
// Some voices are peaky: the Don's loudest instants stand so far above his
// speech that the peak rule alone left him about 2 dB quieter than a passer-by.
// Hold only those instants back, by 4 dB at most, so the whole line can come up:
// the gain is worked out ahead of the sound, arrives over a few milliseconds and
// lets go over sixty, which the ear takes for the voice's own evenness.
function voiceHold(x,sr,want){
 const n=Math.max(1,Math.round(sr*.002)), blocks=Math.ceil(x.length/n), need=new Float32Array(blocks+2).fill(1);
 let any=false;
 for(let b=0;b<blocks;b++){
  let peak=0;
  for(let i=b*n,end=Math.min(x.length,i+n);i<end;i++) peak=Math.max(peak,Math.abs(x[i]));
  if(want*peak>.98){ need[b+1]=Math.max(.63,.98/(want*peak)); any=true; }
 }
 if(!any) return x;
 // A block's gain is the least that it or a neighbour needs, so the gain drawn
 // between two block centres never exceeds what the samples under it allow.
 const g=new Float32Array(blocks+2);
 for(let b=1;b<=blocks;b++) g[b]=Math.min(need[b-1],need[b],need[b+1]);
 g[0]=g[1]; g[blocks+1]=g[blocks];
 const go=1-Math.exp(-n/(sr*.06)), come=1-Math.exp(-n/(sr*.004));
 for(let b=1;b<blocks+2;b++) g[b]=Math.min(g[b],g[b-1]+(1-g[b-1])*go);
 for(let b=blocks;b>=0;b--) g[b]=Math.min(g[b],g[b+1]+(1-g[b+1])*come);
 for(let i=0;i<x.length;i++){
  const f=i/n+.5, b=Math.floor(f), k=f-b;
  x[i]*=g[b]+(g[b+1]-g[b])*k;
 }
 return x;
}
// The usual pitch of each recorded voice in hertz (median over its takes), and
// whether it is a woman's (a third number: how high that voice may go, where it is not the usual). measure-voices.mjs prints
// this table from the packs.
const VOICE_HZ={tony:[146,0,195],cora:[190,1],vinny:[121,0],dot:[166,1],ray:[118,0],rayb:[137,0],don:[106,0],sal:[118,0],nicky:[131,0],augie:[126,0],skuaboss:[120,0],crew:[123,0],pgn_a:[143,0],pgn_b:[200,1],finch:[108,0],pawn:[204,1],mac:[124,0],dee:[158,1],wren:[208,1],robin:[206,1],walter:[126,0],guide:[110,0],host:[138,0],keeper:[141,0],barker:[131,0],clerk:[139,0],agent:[151,0],boy:[185,0],emil:[127,0],broker:[119,0],
  local_m:[121,0],pier0:[128,0],pier2:[126,0],pier4:[138,0],local_f:[210,1],pier1:[170,1],pier3:[186,1],pier5:[180,1]};
// Where the words are: the takes carry 0.10 to 0.73 s of silence at the ends.
function voiceSpan(x,sr){
  const n=Math.round(sr*.01); let first=-1,last=-1;
  for(let i=0;i+n<=x.length;i+=n){
    let sum=0; for(let j=0;j<n;j++) sum+=x[i+j]*x[i+j];
    if(sum>.000144*n){ if(first<0) first=i; last=i+n; }
  }
  if(first<0) return [0,x.length];
  return [Math.max(0,first-Math.round(sr*.02)),Math.min(x.length,last+Math.round(sr*.08))];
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
 // Only the build of the body moves the resonances of the mouth and throat
 // (about ±0.6 semitone). Age and feeling move the pitch alone.
 const tract=2**(body/12);
 // Small changes in articulation and silence duration, without forcing every
 // recording through a stretcher. Manual pace still works at either extreme.
 const tempo=.054*fear+.095*greed-.077*trust+.034*anger-.072*wonder-.064*pride+.075*duty-.055*warm-.053*years;
 const stretch=(1+pace/100)*(1+cap(tempo,.092));
 const low=cap(.045*(size-100)+.025*(face-100)+3.3*warm+2.9*trust-2.1*fear+2.5*pride-.85*years,3.8);
 const edge=cap(3.8*anger+2.2*greed+2.4*duty+1.6*pride-2.1*warm-2.35*trust,3.8);
 const air=cap(-4.2*years+2.2*wonder+1.6*fear-.95*pride-1.75*warm,4.4)-1.2;
 const volume=.82+cap(.21*anger+.09*pride-.14*fear-.13*trust+.08*duty,.15);
 return {pitch,tract,stretch,rate:stretch,low,edge,air,volume,years,D};
}
// Keep a voice inside its own register: a man's between 88 and 165 Hz, a woman's
// between 150 and 265, whatever the feelings ask for.
function voiceRange(p,bank){
 const [hz,fem,top=fem?265:165]=VOICE_HZ[bank]||[0,0];
 // A raised voice goes above the speaking range: a shout or a shriek, up to a quarter higher.
 if(hz) p.pitch=Math.max((fem?150:88)/hz,Math.min(top*(1+.25*(p.raised||0))/hz,p.pitch));
 p.hz=hz; return p;
}
// What the words themselves ask of the voice: an exclamation is called out, a
// question rises at its end, a trailing-off or a hush is spoken low.
function voiceCue(text){
 const s=String(text||''), bangs=(s.match(/!/g)||[]).length, caps=(s.match(/\b[A-Z]{3,}\b/g)||[]).length;
 return {loud:Math.min(1,.62*Math.min(bangs,1)+.19*Math.max(0,bangs-1)+.3*caps),
  ask:/\?[\s"'’”)]*$/.test(s)?1:0, soft:/…|\.\.\.|^\s*(shh|mm+|psst|hush)\b/i.test(s)?1:0};
}
// Feeling that can be heard. The recorded takes are read evenly, so the feeling
// has to be put in when they are played: how far the tune of the line swings
// (spread), how high the whole voice sits (raised), how fast, how loud, how
// sharp, whether it shakes, how hard the stressed syllables land (punch).
// kind: 'hot' anger, 'fear', 'joy', 'cool', or none; heat 0 to 1 is how strong
// the moment is; cue comes from voiceCue; lively -1 to 1 is the person's nature.
const VOICE_KIND={shoo:'hot',scold:'hot',chase:'hot',flee:'fear',jump:'fear',back:'fear',guard:'fear',
 clap:'joy',film:'joy',call:'joy',closer:'joy',toss:'joy',stare:'joy',shrug:'cool'};
function voiceExpress(p,{act,heat=0,cue,energy=1,lively=0,strength=1}={}){
 cue=cue||{loud:0,ask:0,soft:0};
 const kind=VOICE_KIND[act]||(cue.soft?'cool':null);
 const u=Math.max(0,Math.min(1,strength*(Math.max(heat,.78*cue.loud)*(.74+.5*(energy-.78))+.1+.1*lively)))*(cue.soft&&!heat?.3:1);
 const k={hot:[.7,2.9,.06,.5,3.6,.4,0,0,.4],fear:[.85,3.6,.14,.25,1.4,2.6,-2,.5,.1],joy:[.9,2.7,.05,.32,2,1.6,0,0,.2],
  cool:[-.2,-.9,-.06,-.16,-.6,-1,1.1,0,0]}[kind]||[.75,2.2,.03,.26,1.6,.8,0,0,.15];
 const m=kind==='cool' ? Math.max(.5,u*1.4) : u;
 p.spread=Math.max(.75,Math.min(1.95,(1.08+.1*lively)*(1+k[0]*m)));
 p.raised=kind==='cool'?0:u;
 p.pitch*=2**(k[1]*m/12);
 p.stretch*=1+k[2]*m;
 p.volume*=1+k[3]*m;
 p.edge+=k[4]*m; p.air+=k[5]*m; p.low+=k[6]*m;
 p.tremor=k[7]*m+.1*Math.max(0,p.years||0);
 p.punch=1+k[8]*m;
 p.ask=cue.ask;
 p.feeling=kind; p.stirred=u;
 return p;
}
// The way one person speaks, whatever they say and however they feel. The recordings are read by clear, even voices; here
// each speaker gets what a life leaves in a voice: roughness (grain: the cycles of the voice uneven, more with age and in
// anger), breath in the tone (husk), a creak as the line runs down (creak), long or short pauses (rest), a tune they fall
// into at the end of a phrase (tune: 1 lifts, -1 drops, 2 sings, 0 none), and an in-breath before a long line or a heated one
// (breath). own: three numbers from 0 to 1 that are this person's for good. now: 1987 and today, when more of the young let a
// plain statement rise at its end.
function voiceWay(p,{age=40,size=100,fem=0,lively=0,own=[.5,.5,.5],text='',now=false}={}){
 const [a,b,c]=own, old=Math.max(0,Math.min(1,(age-48)/30)), hot=p.feeling==='hot'?p.stirred||0:0, afraid=p.feeling==='fear'?p.stirred||0:0;
 const cl=(v,m)=>Math.max(0,Math.min(m,v));
 p.grain=cl(.62*old*(.5+a)+.5*Math.max(0,a-.72)/.28*(fem?.5:1)+.22*hot,.85);
 p.husk=cl(.5*old*b+.75*Math.max(0,b-.66)/.34*(fem?1:.6)+(p.feeling==='cool'?.18:0)+.2*afraid-.25*hot,.8);
 p.creak=cl((.35+.4*old)*Math.max(0,c-.45)/.55*(1-(p.raised||0))-(p.ask?1:0),.7);
 p.rest=Math.max(.5,Math.min(1.75,(1.02+.45*old-.22*lively+.34*(c-.5))*(1-.3*(p.raised||0))));
 const t=(a*7.31+b*3.77)%1, up=now && age<34 ? .34 : .12;
 p.tune=p.ask?0:t<up?1:t<up+.3?-1:t<up+.44?2:0;
 const long=Math.max(0,Math.min(1,(String(text).length-38)/45));
 p.breath=cl(.3*long+.45*old*(.4+a)+.55*Math.max(hot,afraid)+(size>112?.18:0)-.12,1);
 if(p.breath<.16) p.breath=0;
 p.seed=1+Math.floor(1e6*((a+b*17.3+c*5.1)%1));
 return p;
}
// Nobody talks over a wet street or a passing motor as they do in a quiet room: the voice comes up, brighter more than
// louder, a little higher and a little slower. noise: 0 quiet to 1 loud, where the speaker stands.
function voiceOver(p,noise){
 const n=Math.max(0,Math.min(1,noise||0)); if(n<.05) return p;
 p.volume*=1+.32*n; p.edge+=2.4*n; p.low-=1.1*n; p.pitch*=2**(.8*n/12); p.stretch*=1-.045*n; p.husk=(p.husk||0)*(1-.7*n); p.creak=(p.creak||0)*(1-n);
 return p;
}
// How clear each recorded voice is, against its own middle (300 to 1200 Hz), in decibels: the chest (80 to 300), the edge that
// carries the words (2 to 5 kHz) and the air (5 to 9 kHz). measure-voices.mjs --clear prints this table from the packs. Some of
// the blends are dark: on a tablet's small speaker, which gives nothing back under about 300 Hz, there was hardly a voice there.
const VOICE_CLEAR={pawn:[3,-15,-12],finch:[1,-15,-10],local_m:[-1,-11,-13],local_f:[1,-11,-11],pier2:[1,-14,-14],pier5:[-3,-15,-17],pier0:[2,-10,-11],pier3:[-2,-9,-11],pier1:[1,-18,-15],pier4:[-2,-13,-14],tony:[-1,-11,-15],cora:[-3,-12,-14],vinny:[0,-11,-12],pgn_a:[-2,-15,-13],pgn_b:[-2,-13,-16],
  don:[2,-14,-17],nicky:[-3,-13,-16],sal:[-1,-13,-14],augie:[2,-11,-17],skuaboss:[-1,-10,-16],crew:[-1,-13,-11],dee:[0,-17,-16],mac:[-4,-15,-19],
  wren:[1,-10,-10],robin:[-1,-11,-12],walter:[1,-10,-12],guide:[1,-14,-11],host:[3,-9,-13],keeper:[-3,-11,-18],barker:[-2,-12,-11],clerk:[3,-11,-13],agent:[-3,-13,-17],boy:[-3,-11,-15],dot:[0,-14,-13],ray:[-3,-13,-15],rayb:[2,-9,-14],emil:[0,-12,-10],broker:[-2,-13,-15],deacon:[-1,-14,-17]};
// Every voice is brought most of the way to the same clearness, and a heavy chest is lightened.
function voiceClear(p,bank){
 const c=VOICE_CLEAR[bank]; if(!c) return p; const cap=(v,m)=>Math.max(0,Math.min(m,v));
 p.low-=cap(.8*(c[0]+.5),4); p.edge+=cap(.8*(-9.5-c[1]),6.5); p.air+=cap(.6*(-12-c[2]),4.5); return p;
}
// A run of numbers from -1 to 1 that is the same every time for the same seed.
function voiceDice(seed){ let s=(seed||1)>>>0; return ()=>{ s=(Math.imul(s,1664525)+1013904223)>>>0; return s/2147483648-1; }; }
// The pauses inside a line, made longer or shorter; the words are not touched. A pause is 70 ms or more of near silence.
function voicePauses(x,sr,k){
 if(!(Math.abs((k||1)-1)>.04)) return x;
 const n=Math.round(sr*.01), quiet=[], parts=[]; let run=-1, from=0, size=0;
 for(let i=0;i+n<=x.length;i+=n){ let q=0; for(let j=0;j<n;j++) q+=x[i+j]*x[i+j];
  if(q<.0001*n){ if(run<0) run=i; } else { if(run>0 && i-run>=.07*sr) quiet.push([run,i]); run=-1; } }
 if(!quiet.length) return x;
 for(const [a,b] of quiet){ const len=b-a, want=Math.round(Math.max(.05*sr,Math.min(len+.34*sr,len*k))), cut=Math.min(want,len), half=cut>>1;
  // (kept: the quiet's own first and last parts, so nothing clicks; made longer with silence between them)
  parts.push(x.subarray(from,a+half),new Float32Array(Math.max(0,want-len))); from=b-(cut-half); }
 parts.push(x.subarray(from));
 for(const q of parts) size+=q.length;
 const y=new Float32Array(size); let at=0; for(const q of parts){ y.set(q,at); at+=q.length; }
 return y;
}
// Out of breath: the line comes in short runs, with air taken in between. k: how badly (0 to 1). The cuts fall where the line is
// quietest, which is between words or in the shut of a consonant, never in the middle of a vowel; runs of about 1.7 seconds down to 0.75.
function voiceGasps(x,sr,k,seed){
 if(!(k>.05)) return x;
 const n=Math.round(sr*.01), N=Math.floor(x.length/n), e=new Float32Array(N), dice=voiceDice(seed+3);
 for(let i=0;i<N;i++){ let q=0; for(let j=0;j<n;j++) q+=x[i*n+j]*x[i*n+j]; e[i]=Math.sqrt(q/n); }
 const s=e.map((v,i)=>(e[Math.max(0,i-1)]+2*v+e[Math.min(N-1,i+1)])/4), loud=[...s].sort((a,b)=>a-b)[Math.floor(N*.8)]||1e-6;
 const run=1.7-.95*k, cuts=[]; let at=run*(.8+.2*dice());
 while(at*100<N-38){ const a=Math.round(at*100-28), b=Math.min(N-34,Math.round(at*100+34)); let best=-1, low=1e9; for(let i=Math.max(18,a);i<b;i++){ const v=s[i]+.12*loud*Math.abs(i-at*100)/40; if(v<low){ low=v; best=i; } }
  if(best<0) break; if(s[best]<.3*loud){ cuts.push(best); at=best/100+run*(.85+.3*Math.abs(dice())); } else at+=.3; }
 if(!cuts.length) return x;
 const parts=[], fade=Math.round(sr*.012); let from=0, size=0;
 for(const c of cuts){ const to=c*n, w=x.slice(from,to), g=voiceBreath(sr,.15+.45*k,loud*(.34+.3*k),seed+to); for(let i=0;i<Math.min(fade,w.length);i++){ w[w.length-1-i]*=i/fade; if(from) w[i]*=i/fade; }
  parts.push(w,new Float32Array(Math.round(sr*.03)),g); from=to; }
 const w=x.slice(from); for(let i=0;i<Math.min(fade,w.length);i++) w[i]*=i/fade; parts.push(w);
 for(const q of parts) size+=q.length;
 const y=new Float32Array(size); let o=0; for(const q of parts){ y.set(q,o); o+=q.length; }
 return y;
}
// Breath in the tone: a soft hiss that rises and falls with the voice itself.
function voiceHusk(x,sr,amount,seed){
 if(!(amount>.03)) return x;
 const dice=voiceDice(seed), up=1-Math.exp(-1/(sr*.004)), down=1-Math.exp(-1/(sr*.03)), cut=1-Math.exp(-2*Math.PI*1500/sr), top=1-Math.exp(-2*Math.PI*6500/sr);
 let env=0, l1=0, l2=0;
 for(let i=0;i<x.length;i++){ const m=Math.abs(x[i]); env+=(m-env)*(m>env?up:down); const w=dice(); l1+=(w-l1)*cut; l2+=(w-l1-l2)*top; x[i]+=l2*env*.62*amount; }
 return x;
}
// The breath drawn before the words: air through an open mouth, swelling and cut off, then the smallest wait. Peak level given.
function voiceBreath(sr,amount,peak,seed){
 const dice=voiceDice(seed+7), n=Math.round(sr*(.2+.17*amount)), y=new Float32Array(n+Math.round(sr*.05)); let a1=0,a2=0,b1=0,b2=0,most=1e-6;
 const res=(hz,q)=>{ const w=2*Math.PI*hz/sr, r=Math.exp(-w/(2*q)); return [2*r*Math.cos(w),-r*r]; }, [c1,c2]=res(1250,2.2), [d1,d2]=res(2700,2.6);
 for(let i=0;i<n;i++){ const w=dice(), u=i/n, e=Math.min(1,u/.62)**1.4*(u>.86?Math.max(0,(1-u)/.14):1), p=w+c1*a1+c2*a2, q=w+d1*b1+d2*b2; a2=a1; a1=p; b2=b1; b1=q; y[i]=(p+.5*q)*e; most=Math.max(most,Math.abs(y[i])); }
 for(let i=0;i<n;i++) y[i]*=peak/most;
 return y;
}
function voiceTone(ctx,src,level,p){
 let out=src;
 for(const [kind,hz,db] of [['highpass',65,0],['lowshelf',245,p.low],['peaking',2450,p.edge],['highshelf',4900,p.air]]){
  const eq=ctx.createBiquadFilter();eq.type=kind;eq.frequency.value=hz;eq.Q.value=kind==='highpass'?-3:.72;eq.gain.value=db;
  out.connect(eq);out=eq;
 }
 const gain=ctx.createGain();
 gain.gain.value=level*p.volume;
 out.connect(gain);return gain;
}
// The melody of the phrase in semitones, from the feelings: u runs 0 to 1 over
// the line, t is seconds. The same shape whatever the line's length, and level
// on average, so the pitch asked for is the pitch of the whole line.
function voiceContour(p){
 const [fear,greed,trust,anger,wonder,pride,duty,warm]=p.D, years=Math.max(p.years||0,0);
 const mean=.21*anger*(1-Math.exp(-12))/12-.125*trust;
 return (u,t)=>(.83*wonder-.48*pride-.29*duty+.26*greed)*(u-.5)
   +(.13+.36*warm+.39*wonder)*(1-.78*duty)*Math.sin(2*Math.PI*u)
   +(.16*fear*fear+.045*years)*Math.sin(2*Math.PI*4.3*t)
   +.21*anger*Math.exp(-12*u)-.25*trust*u-mean
   +(p.tremor||0)*Math.sin(2*Math.PI*6.3*t)
   // A question lifts over its last quarter (and the rest sits a little lower, to keep the average).
   +(p.ask ? 2.8*Math.max(0,(u-.74)/.26)**1.5-.29 : 0)
   // The tune this person falls into: a lift at the end, a drop, or a sing-song.
   +(p.tune===1 ? 1.7*Math.max(0,(u-.78)/.22)-.187 : p.tune===-1 ? -1.9*Math.max(0,(u-.72)/.28)+.266 : p.tune===2 ? .8*Math.sin(2*Math.PI*2.5*u) : 0);
}
// The length of one cycle of the voice in each 10 ms, 0 where nothing is voiced.
// Searched within an octave either side of the speaker's usual pitch when known.
function voiceTrack(x,sr,hz){
 const D=Math.max(1,Math.round(sr/8000)), n=Math.floor(x.length/D), y=new Float32Array(n);
 for(let i=0;i<n;i++){ let sum=0; for(let k=0;k<D;k++) sum+=x[i*D+k]; y[i]=sum/D; }
 const fs=sr/D, win=Math.round(.032*fs), hop=Math.round(.01*fs);
 const lo=Math.max(2,Math.floor(fs/(hz?hz*1.9:420))), hi=Math.ceil(fs/(hz?hz/1.9:62));
 const frames=Math.max(0,Math.floor((n-win-hi)/hop)+1), period=new Float32Array(frames);
 function match(a,l,e){
  let c=0,e2=0;
  for(let i=0;i<win;i++){ const v=y[a+i+l]; c+=y[a+i]*v; e2+=v*v; }
  return c/Math.sqrt(e*e2+1e-12);
 }
 for(let f=0;f<frames;f++){
  const a=f*hop; let e=0;
  for(let i=0;i<win;i++) e+=y[a+i]*y[a+i];
  if(e<1e-5*win) continue;
  let best=0,lag=0;
  for(let l=lo;l<=hi;l++){ const r=match(a,l,e); if(r>best){ best=r; lag=l; } }
  // An octave too low is the usual mistake. Prefer a shorter cycle that matches nearly as well.
  for(const d of [2,3]){ const l=Math.round(lag/d); if(l>=lo && match(a,l,e)>.88*best){ lag=l; break; } }
  if(best>.5){
   // The true cycle falls between two whole steps: fit a curve through the
   // best match and its neighbours, or the pitch would flutter between them.
   const here=match(a,lag,e), before=lag>lo?match(a,lag-1,e):here, after=match(a,lag+1,e), bend=before-2*here+after;
   period[f]=(lag+(bend<-1e-9 ? Math.max(-.5,Math.min(.5,.5*(before-after)/bend)) : 0))*D;
  }
 }
 // One voiced frame in silence, or one gap inside a voiced run, is noise in the decision.
 for(let f=1;f<frames-1;f++){
  if(period[f] && !period[f-1] && !period[f+1]) period[f]=0;
  else if(!period[f] && period[f-1] && period[f+1]) period[f]=(period[f-1]+period[f+1])/2;
 }
 return {period,hop:hop*D,win:win*D};
}
// Change the pitch and nothing else. Each cycle of the voice is lifted out
// whole under a soft window and laid down closer together or further apart
// (pitch-synchronous overlap-add). The cycles keep their shape, so the vowels
// keep their colour: a raised voice does not turn into a smaller person.
// factor is the pitch ratio; curve(u,t) adds semitones along the phrase.
// spread widens (above 1) or flattens (below 1) the line's own tune about its
// middle pitch: a lively voice swings further than the even reading recorded.
// grain makes the cycles uneven, as a worn voice is: every other one weaker, each a hair early or late. creak lets the voice
// run down at the end of the line: slower cycles, every other one nearly lost.
async function voicePitch(x,sr,factor,curve,valid,hz,spread=1,grain=0,creak=0,seed=1){
 if(!curve && Math.abs(factor-1)<.003 && Math.abs(spread-1)<.01 && !(grain>.02) && !(creak>.02)) return x;
 const N=x.length, T=voiceTrack(x,sr,hz), step=Math.round(.005*sr);
 let middle=0;
 if(Math.abs(spread-1)>=.01){ const v=Array.from(T.period).filter(Boolean).sort((a,b)=>a-b); middle=v.length>4 ? v[v.length>>1] : 0; }
 const cycle=i=>T.period[Math.min(T.period.length-1,Math.max(0,Math.round((i-T.win/2)/T.hop)))]||0;
 let until=performance.now()+3;
 async function rest(){
  // With nobody to ask (the worker), there is nothing to hand the thread back to.
  if(!valid || performance.now()<until) return true;
  if(globalThis.scheduler?.yield) await globalThis.scheduler.yield();
  else await new Promise(resolve=>setTimeout(resolve,0));
  until=performance.now()+3;
  return valid();
 }
 if(!(await rest())) return null;
 // Marks one cycle apart through the voiced runs, each where it best repeats
 // the one before, and 5 ms apart through everything else.
 const at=[],len=[]; let m=0;
 while(m<N){
  const P=cycle(m);
  if(!P){ at.push(m); len.push(0); m+=step; continue; }
  if(!len.length || !len[len.length-1]){
   // Entering a voiced run: start on the strongest point of its first cycle.
   let b=m,peak=-1;
   for(let i=m;i<Math.min(N,m+Math.round(P));i++){ const v=Math.abs(x[i]); if(v>peak){ peak=v; b=i; } }
   m=b;
  }
  at.push(m); len.push(P);
  const W=Math.min(Math.round(P),N-m-1), low=Math.round(P*.8), high=Math.round(P*1.25);
  let best=Math.round(P),value=-2;
  for(let t=low;t<=high && m+t+W<N;t++){
   let c=0,a=0,b=0;
   for(let i=0;i<W;i+=2){ const u=x[m+i],v=x[m+t+i]; c+=u*v; a+=u*u; b+=v*v; }
   const score=c/Math.sqrt(a*b+1e-12)-.08*Math.abs(t-P)/P;
   if(score>value){ value=score; best=t; }
  }
  m+=best;
  if((at.length&31)===0 && !(await rest())) return null;
 }
 const y=new Float32Array(N), w=new Float32Array(N);
 let i=0, ts=at.length?at[0]:N, turn=0; const dice=voiceDice(seed), worn=grain>.02||creak>.02;
 for(let k=0;k<ts && k<N;k++){ y[k]=x[k]; w[k]=1; }
 while(ts<N){
  while(i+1<at.length && Math.abs(at[i+1]-ts)<=Math.abs(at[i]-ts)) i++;
  const P=len[i], h=Math.max(8,Math.round(P||step)), from=at[i], to=Math.round(ts);
  const end=creak>.02 && P ? creak*Math.max(0,Math.min(1,(ts/N-.8)/.14)) : 0, odd=worn && P ? (turn^=1) : 0, loud=worn && P ? 1-odd*Math.min(.8,.34*grain+.85*end)-.16*grain*Math.abs(dice()) : 1;
  for(let j=-h;j<h;j++){
   const a=from+j, b=to+j;
   if(a<0 || a>=N || b<0 || b>=N) continue;
   const g=.5+.5*Math.cos(Math.PI*j/h);
   y[b]+=x[a]*g*loud; w[b]+=g;
  }
  let f=curve ? factor*2**(curve(ts/N,ts/sr)/12) : factor;
  if(P && middle) f*=Math.max(.62,Math.min(1.6,middle/P))**(spread-1);
  if(end) f*=1-.3*end;
  ts+=P ? P/Math.max(.5,Math.min(2,f))*(worn ? 1+.028*(grain+end)*dice() : 1) : step;
 }
 for(let k=0;k<N;k++) y[k]=w[k]>.2 ? y[k]/w[k] : y[k]*5;
 return y;
}
// The shape of the lips for each syllable of a line, read from its spelling:
// 1 spread (ee, eh, ay, i), 2 round (oo, oh, ow), 0 open or at rest (ah, uh, er).
// Two numbers a syllable: how it starts (w starts round, y starts spread) and
// its vowel. Measured on one-word takes of known sound ("Ooooh!", "Whee!",
// "Ha!"), the sound alone told these apart only 6 times in 10, in any voice;
// the spelling is right far more often, and the sound still says when.
// Words whose o, a or e is said flat (uh), and words whose o or u is said round.
const VOICE_FLAT=new Set(('the of love some come one done none son won from other mother brother money nothing month front cover '+
  'above does was what want have are were her').split(' '));
const VOICE_ROUND=new Set('put full pull bull push bush sugar sure truth only both most almost post ghost host folks'.split(' '));
function voiceShapes(text){
 const out=[];
 // Contractions add no syllable; compounds are read as their two words.
 const words=text.toLowerCase().replace(/[’'](s|d|ll|re|ve|m)\b/g,'').replace(/[’']/g,'').replace(/[^a-z ]/g,' ')
  .replace(/\b(some|any|every)(thing|body|one|where)\b|\b(no)(body|where)\b/g,'$1$3 $2$4').replace(/every/g,'evry').replace(/\b([a-z]{3,}e)ly\b/g,'$1 ly');
 for(const word of words.split(/\s+/)){
  if(!word) continue;
  // A final e (or the e of a final es, ed) after a vowel and its consonants is
  // silent: "nope", "comes", "used". It makes a single consonant's vowel long.
  const e=/^(.*[aeiouy][^aeiouy]+)e(s|d)?$/.exec(word);
  const silent=e && !/[^aeiouy]l$/.test(e[1]) && !(e[2]==='s' && /(s|z|x|c|g|ch|sh)$/.test(e[1])) && !(e[2]==='d' && /[td]$/.test(e[1]));
  const w=silent ? e[1]+(e[2]||'') : word, stem=word.replace(/s$/,'');
  const flat=VOICE_FLAT.has(word) || VOICE_FLAT.has(stem), full=VOICE_ROUND.has(word) || VOICE_ROUND.has(stem);
  const groups=[...w.matchAll(/[aeiouy]+/g)];
  if(!groups.length){ out.push([0,0]); continue; }
  groups.forEach((m,k)=>{
   let v=m[0], before=w.slice(0,m.index), start=/wh?$/.test(before) ? 2 : -1;
   const after=w.slice(m.index+v.length), last=k===groups.length-1;
   const closing=silent && last && e[1].length-(m.index+v.length)===1;
   if(/q$/.test(before) && v[0]==='u' && v.length>1){ v=v.slice(1); start=2; }
   if(m.index===0 && v[0]==='y' && v.length>1){ v=v.slice(1); start=1; }
   let lips;
   if(flat && /^([oae]|oe)$/.test(v)) lips=0;
   else if(v==='o' && /w$/.test(before) && after[0]==='r') lips=0;
   else if(full && /^[ou]$/.test(v)) lips=2;
   else if(/oo|ou|oa|oe|oi|oy|ue|eu|eau|ua/.test(v) || (v==='ui' && /[fjsr]$/.test(before)) || (after[0]==='w' && /[oe]$/.test(v))) lips=2;
   else if(v==='o') lips=!after || closing || /^([lrh]|nt)/.test(after) || /^[^aeiouy][aeiouy]/.test(after) ? 2 : 0;
   else if(v==='u') lips=closing && after[0]!=='r' ? 2 : 0;
   else if(v==='a') lips=closing ? 1 : 0;
   else if(/^a[iy]/.test(v)) lips=1;
   else if(v[0]==='a') lips=0;
   else if(/^(e|i|ea)$/.test(v) && /^r[^aeiouy]/.test(after+(v==='ea'?'':' '))) lips=0;
   else if(v==='io' && after[0]==='n') lips=0;
   else if(v==='e' && !after && k>0) lips=0;
   else lips=1;
   out.push([start<0 ? lips : start,lips]);
  });
 }
 return out;
}
// What the mouth does 100 times a second, three bytes a step: how far it opens
// (the loudness of the sound), how far it spreads and how far it rounds. The
// words say which shapes come in which order; the sound says when. Each
// syllable takes an equal share of the sound, so a pause takes none.
function voiceMouth(x,sr,level,text){
 const hop=Math.round(sr*.01), win=Math.round(sr*.024), n=Math.ceil(x.length/hop), track=new Uint8Array(n*3);
 const loud=new Float32Array(n), shapes=text ? voiceShapes(text) : [], count=shapes.length;
 let total=0;
 for(let f=0;f<n;f++){
  const a=Math.max(0,f*hop-(win>>1)), b=Math.min(x.length,a+win);
  let e=0;
  for(let i=a;i<b;i+=2) e+=x[i]*x[i];
  loud[f]=Math.sqrt(2*e/Math.max(1,b-a))*level;
  total+=Math.max(0,loud[f]-.02);
 }
 let open=0, wide=0, round=0, heard=0;
 for(let f=0;f<n;f++){
  let lips=0;
  if(count && total>0){
   const at=Math.min(count-.001,count*heard/total), k=Math.floor(at);
   lips=shapes[k][at-k<.3 ? 0 : 1];
   heard+=Math.max(0,loud[f]-.02);
  }
  // 0.115 is the level every take is matched to, so 1 here is ordinary speech.
  // The jaw drops furthest on ah, less on ee, least on oo.
  const target=Math.min(1,Math.max(0,loud[f]/.115-.12)*.72)*(lips===2 ? .72 : lips===1 ? .84 : 1);
  open+=(target-open)*(target>open?.62:.34);
  const voiced=Math.min(1,loud[f]/.04);
  wide+=(voiced*(lips===1)-wide)*.3;
  round+=(voiced*(lips===2)-round)*.3;
  track[f*3]=Math.round(255*open); track[f*3+1]=Math.round(255*wide); track[f*3+2]=Math.round(255*round);
 }
 return track;
}
// For pace: one syllable for each run of vowels.
function voiceSyllables(text){ return voiceShapes(text).length; }
// Everything done to a recorded line before it is heard, in one place for the
// game and the audition page: trim the silence, move the pitch, set the pace,
// match the level, work out the mouth. Returns null when no longer wanted.
// text (optional) is the line's words: they keep the pace within what a person
// can say and give the lips their shapes.
async function voiceTake(raw,sr,p,valid,text){
 const syllables=text ? voiceSyllables(text) : 0;
 const [a,b]=voiceSpan(raw,sr);
 let x=raw.slice(a,b);
 const tract=p.tract||1;
 // (a line that is sung, p.sung, has its notes and its beat in the recording: neither is touched)
 if(!p.sung) x=await voicePitch(x,sr,p.pitch/tract,voiceContour(p),valid,p.hz,p.spread||1,p.grain||0,p.creak||0,p.seed||1);
 if(!x) return null;
 if(!p.sung){ x=voicePauses(x,sr,p.rest||1); x=voiceGasps(x,sr,p.gasp||0,p.seed||1); }
 let pace=p.stretch;
 if(syllables>=4){
  // Between 2.8 and 6.4 syllables a second once played, when the line allows.
  const rate=syllables/Math.max(.2,(b-a)/sr-.1);
  pace=Math.max(.86,Math.min(1.14,Math.max(2.8/rate,Math.min(6.4/rate,pace))));
 }
 // Playing at the tract rate changes the length as well: give that back here,
 // so the pace heard is the pace asked for and no longer follows the pitch.
 const pcm=await phraseSpeed(x,sr,p.sung ? 1 : pace/tract,valid);
 if(!pcm) return null;
 voicePunch(pcm,sr,p.punch||1);
 voiceHusk(pcm,sr,p.husk||0,p.seed||1);
 const fade=Math.min(pcm.length>>1,Math.round(sr*.02));
 for(let i=0;i<fade;i++) pcm[pcm.length-1-i]*=i/fade;
 // Twice: holding the peaks takes a little off the speech level, and the second
 // pass gives that back.
 voiceHold(pcm,sr,voiceLevel(pcm,sr,true));
 voiceHold(pcm,sr,voiceLevel(pcm,sr,true));
 const level=voiceLevel(pcm,sr), mouth=voiceMouth(pcm,sr,level,text);
 if(!(p.breath>0)) return {pcm,sr,level,tract,pace,trimmed:[a/sr,(raw.length-b)/sr],mouth,duration:pcm.length/sr/tract,breath:0};
 // The breath goes before the words, and the mouth opens a little for it.
 const air=voiceBreath(sr,p.breath,(.022+.03*p.breath)/level,p.seed||1), all=new Float32Array(air.length+pcm.length), hop=Math.round(sr*.01), lead=Math.round(air.length/hop), lips=new Uint8Array(lead*3+mouth.length);
 all.set(air); all.set(pcm,air.length); lips.set(mouth,lead*3);
 for(let f=0;f<lead;f++) lips[f*3]=Math.round(70*p.breath*Math.sin(Math.PI*Math.min(1,f/lead))**.7);
 return {pcm:all,sr,level,tract,pace,trimmed:[a/sr,(raw.length-b)/sr],mouth:lips,duration:all.length/sr/tract,breath:air.length/sr/tract};
}
// The same work on a thread of its own, where the browser has one to give: a
// line costs about 35 ms to prepare on a laptop and four times that on a phone,
// and none of it should come out of the game's frames. Falls back to voiceTake
// here, which hands the frame back every few milliseconds instead.
const voicePrepare=(()=>{
 let worker=null, broken=false, serial=0;
 const waiting=new Map();
 // (the whole profile goes across. For a time only the pitch, the build and the pace did, and the feeling put in by voiceExpress
 //  was never heard where the worker did the work: check-voices.mjs now holds the two ways to the same samples.)
 function start(){
  const source=[voiceDice,voicePauses,voiceGasps,voiceHusk,voiceBreath,voiceLevel,voiceHold,voicePunch,voiceSpan,voiceContour,voiceTrack,voicePitch,voiceShapes,voiceMouth,voiceSyllables,voiceTake,phraseSpeed].join('\n')+
   '\nconst VOICE_FLAT=new Set('+JSON.stringify([...VOICE_FLAT])+'),VOICE_ROUND=new Set('+JSON.stringify([...VOICE_ROUND])+');'+
   '\nonmessage=async e=>{const m=e.data;let take=null;try{take=await voiceTake(m.raw,m.sr,m.p,null,m.text)}catch(_){}'+
   'postMessage({id:m.id,take},take?[...new Set([take.pcm.buffer,take.mouth.buffer])]:[])};';
  worker=new Worker(URL.createObjectURL(new Blob([source],{type:'text/javascript'})));
  worker.onmessage=e=>{ const done=waiting.get(e.data.id); waiting.delete(e.data.id); if(done) done(e.data.take); };
  worker.onerror=()=>{ broken=true; for(const done of waiting.values()) done(undefined); waiting.clear(); };
 }
 async function prepare(raw,sr,p,valid,text){
  if(!broken && typeof Worker==='function' && typeof Blob==='function'){
   let take;
   try{
    if(!worker) start();
    const id=++serial, copy=raw.slice();
    take=await new Promise(done=>{
     waiting.set(id,done);
     worker.postMessage({id,raw:copy,sr,p:{...p,D:[...p.D]},text},[copy.buffer]);
    });
   }catch(_){ broken=true; }
   if(take!==undefined) return take && (!valid || valid()) ? take : null;
  }
  return voiceTake(raw,sr,p,valid,text);
 }
 prepare.where=()=>broken || !worker ? 'main' : 'worker';
 return prepare;
})();
// The source and its tone controls, ready to start. mouth(seconds since the
// start) gives [open, wide, round], each 0 to 1.
function voicePlay(ctx,take,p){
 const src=ctx.createBufferSource();
 src.buffer=ctx.createBuffer(1,take.pcm.length,take.sr);
 src.buffer.copyToChannel(take.pcm,0);
 src.playbackRate.value=take.tract;
 const out=voiceTone(ctx,src,take.level,p), m=take.mouth, shape=[0,0,0];
 return {src,out,duration:take.duration,mouth(time){
  const f=time*100*take.tract, i=Math.floor(f), k=f-i;
  for(let c=0;c<3;c++){
   const u=i<0 || i*3>=m.length ? 0 : m[i*3+c], v=i+1<0 || (i+1)*3>=m.length ? 0 : m[(i+1)*3+c];
   shape[c]=(u+(v-u)*k)/255;
  }
  return shape;
 }};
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
  if(valid && performance.now()>=until){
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
