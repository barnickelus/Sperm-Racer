// Run with node tools/atlantic-city/check-air.mjs. No packages, browser or sound device needed.
// The air between a sound and the ear, and the sounds of the place. Each rule is
// one sentence; a rule that fails prints its sentence. List them with --rules.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url)).toString();
const source=read('g_air.js'), plain=source.split('\nconst acAir=')[0];
assert(read('../../atlantic-city.html').includes(source.trim()),'Rebuild after editing g_air.js');
const air=vm.runInNewContext(plain+'\n({airEar,airBands,airBed,airWind,airRush,airGain,airCutoff,airChance,airBabble,airWaves,airGull,airMotor,airBurst,airWave,airCry,airStep,airKlaxon,airFoghorn,airHorn,airSlots,airMotorOf,airPatter,airCrack,airClang,airRivet,airThump,airTramChime})',{});
const rules=[];
const rule=(sentence,holds)=>{ rules.push(sentence); assert(holds,'Broken rule: '+sentence); };
const dB=v=>20*Math.log10(v), sr=24000;
const rms=(x,a=0,b=x.length)=>{ let e=0; for(let i=a;i<b;i++) e+=x[i]*x[i]; return Math.sqrt(e/Math.max(1,b-a)); };

// ---- distance. A grown person stands about 40 units tall, so 100 units is about four metres.
const far=Array.from({length:1001},(_,d)=>d);
rule('A voice is at its full strength within arm’s reach and never louder than that.',
  air.airGain(0)===1 && air.airGain(50)===1 && far.every(d=>air.airGain(d)<=1));
rule('The farther a voice, the quieter: it never grows with distance, and it is gone by 820 units.',
  far.slice(1).every(d=>air.airGain(d)<=air.airGain(d-1)) && air.airGain(820)===0 && air.airGain(790)>0);
rule('A voice loses about 6 dB by 120 units and about 14 by 280, close to what open air does.',
  Math.abs(dB(air.airGain(120))+6.2)<.4 && Math.abs(dB(air.airGain(280))+13.8)<.5);
rule('The farther a voice, the duller: the highest pitch that arrives never rises with distance.',
  far.slice(1).every(d=>air.airCutoff(d)<=air.airCutoff(d-1)) && Math.abs(air.airCutoff(40)-16000)<1 && Math.abs(air.airCutoff(900)-650)<1);
const clear=far.find(d=>air.airCutoff(d)<3000), tune=far.find(d=>air.airCutoff(d)<1000);
rule('Words can be made out nearer than about 230 units; from about 390 only the tune of a voice is left.',
  clear>215 && clear<245 && tune>370 && tune<400);
rule('Where a voice is too dull for its words it is still loud enough to hear: the muffled middle exists.',
  dB(air.airGain(clear))>-13 && dB(air.airGain(tune))>-18 && dB(air.airGain(600))>-22);

// ---- the ear. It is not the bird: it rests where the middle of the picture rests.
const H2=Math.SQRT1_2, flat=()=>0;
{ // a lens 100 up and 100 back, looking down at 45 degrees past a bird 60 along its line of sight
  const [x,y,z,past,landed]=air.airEar(0,100,-100,0,-H2,H2,60,1100,flat);
  rule('The ear rests where the line of sight through the middle of the picture meets the ground, at the height of a head.',
    landed && Math.abs(x)<1e-9 && Math.abs(z)<1 && y===34 && Math.abs(past-(100/H2-60))<1);
  const level=air.airEar(0,100,-100,0,-.05,Math.sqrt(1-.0025),60,320,flat);
  rule('It never rests more than its reach past the bird: looking out level, it hangs in the air on the line of sight.',
    !level[4] && level[3]===320 && level[1]>34 && [50,320,1100].every(reach=>[-.9,-.5,-.2,-.05,.3].every(dy=>air.airEar(0,100,-100,0,dy,Math.sqrt(1-dy*dy),60,reach,flat)[3]<=reach+1e-9)));
  // a roof 300 high that ends a step or two past the bird, the street beyond it
  const roof=(x,z)=>z<16 ? 300 : 0, onRoof=air.airEar(0,420,-170,0,-H2,H2,150,1100,roof), atEdge=air.airEar(0,420,-100,0,-H2,H2,150,1100,roof);
  rule('On a wide roof the ear stays on the roof by the bird; from the roof’s edge it goes down to the street the bird is looking at.',
    onRoof[4] && onRoof[1]===334 && onRoof[3]<30 && atEdge[4] && atEdge[1]===34 && atEdge[3]>300);
}
const bands=far.map(d=>air.airBands(d));
rule('Round the ear are three bands that always make up one whole voice: all near within 170 units, all middle from 260 to 420, all far beyond 560.',
  bands.every(b=>Math.abs(b[0]+b[1]+b[2]-1)<1e-9 && b.every(v=>v>=0)) && bands[170][0]===1 && bands[260][1]===1 && bands[420][1]===1 && bands[560][2]===1 &&
  far.slice(1).every(d=>bands[d][0]<=bands[d-1][0] && bands[d][2]>=bands[d-1][2]));
rule('A bed of voices grows with the crowd and levels off: among a few a hundredfold crowd is under ten times as loud, among many under three; and no crowd is silence.',
  air.airBed(0,1)===0 && [.01,.1,1,10].every(p=>air.airBed(p*4,1)>air.airBed(p,1) && air.airBed(p*100,1)<(p<1?10:3)*air.airBed(p,1)));

// ---- the weather's wind
{ const loud=w=>Math.max(...Array.from({length:400},(_,i)=>air.airWind(w,i*.13)[0])), quiet=w=>Math.min(...Array.from({length:400},(_,i)=>air.airWind(w,i*.13)[0]));
  rule('A light breeze makes no sound; a stiff one is heard and a storm more, in gusts that rise and fall, and never above a third of full loudness.',
    loud(.3)===0 && loud(.55)===0 && loud(1.3)>loud(.8) && loud(1.8)>loud(1.3) && quiet(1.3)<.6*loud(1.3) && [1.3,1.8,3,9].every(w=>loud(w)<=.3) && air.airWind(1.8,1)[1]>air.airWind(.8,1)[1]); }

// ---- the air past a bird, the heat off the ground, and the stoop (the last two live in g_weather.js)
rule('The air rushes past a bird only when he is going fast: nothing at a cruise or in a fast glide down, more and more through a stoop, never louder than a gale, and its pitch rises with it.',
  air.airRush(170,0)[0]===0 && air.airRush(230,-120)[0]===0 && air.airRush(330,-250)[0]>0 && air.airRush(430,-300)[0]>air.airRush(330,-250)[0]
  && [[430,-300],[470,-300],[900,-900]].every(q=>air.airRush(q[0],q[1])[0]<=.3) && air.airRush(430,-300)[1]>air.airRush(330,-250)[1]);
{ const wsrc=read('g_weather.js'), cut=(from,to)=>wsrc.slice(wsrc.indexOf(from),wsrc.indexOf(to));
  const fx=vm.runInNewContext('const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)), sm=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };\n'
    +cut('  function heatWant(','  function heatTick(')+cut('  function diveWant(','  function diveTick(')+'\n({heatWant,diveWant})',{});
  // heatWant(hour, night, gray, rain, fog, wind, heat, ground, camY, autumn)
  const noon=(o={})=>fx.heatWant(o.hour??13,o.night??0,o.gray??0,o.rain??0,o.fog??0,o.wind??.6,o.heat??0,o.ground??1,o.camY??60,o.autumn??false);
  rule('Heat comes off the ground only on a warm bright day with the lens low: none at night, early or late, in the autumn of 1929, under full cloud, in rain, in fog or from high up; most over sand and least over water; more in a heat than on a clear day; and a breeze thins it.',
    noon()>.4 && noon({night:1})===0 && noon({hour:8})===0 && noon({hour:19})===0 && noon({autumn:true})===0 && noon({gray:1})===0 && noon({rain:1})===0 && noon({fog:1})===0
    && noon({camY:700})===0 && noon({camY:300})<noon() && noon({ground:.3})<.5*noon() && noon({heat:1})>1.5*noon() && noon({heat:1})<=1 && noon({wind:1.5})<noon());
  // diveWant(stoop, vy, v)
  const drop=t=>fx.diveWant(true,-300*(1-Math.exp(-1.4*t)),170+260*(1-Math.exp(-.9*t)));
  rule('A stoop opens the air only as far as streaks and closing edges, never the whole tunnel: nothing in level flight or a glide down, nothing in the first quarter of a second, more after one second than after half, most at the bottom of a long one, and never above 0.55 of the races’ full boost.',
    fx.diveWant(false,0,170)===0 && fx.diveWant(false,-120,230)===0 && fx.diveWant(false,-300,430)===0 && drop(.25)===0 && drop(.5)>0 && drop(1)>drop(.5) && drop(3)>drop(1)
    && [1,2,3,6].every(t=>drop(t)<=.55) && fx.diveWant(true,-900,900)<=.55); }

// ---- the murmur. Stand-in takes: a buzz that comes and goes, as speech does.
function take(hz,seconds,seed){
  const chance=air.airChance(seed), n=Math.round(sr*seconds), x=new Float32Array(n);
  let on=true, until=0, ph=0, env=0;
  for(let i=0;i<n;i++){
    if(i>=until){ on=!on; until=i+Math.round(sr*(.08+.25*chance())); }
    env+=((on?1:0)-env)*.004; ph+=hz/sr;
    x[i]=.2*env*(2*(ph%1)-1);
  }
  return x;
}
const takes=Array.from({length:12},(_,i)=>take(100+11*i,1.6+.1*i,i+1));
const [L,R]=air.airBabble(takes,sr,8,24,5), [L2,R2]=air.airBabble(takes,sr,8,24,5), [L3]=air.airBabble(takes,sr,8,24,6);
rule('The murmur of a crowd is made the same way twice from the same recordings, and differently from another draw.',
  L.every((v,i)=>v===L2[i]) && R.every((v,i)=>v===R2[i]) && L.some((v,i)=>v!==L3[i]));
rule('The murmur comes out at one fixed strength however many voices are in it.',
  [1,5,24].every(n=>{ const [a,b]=air.airBabble(takes,sr,8,n,3); return Math.abs(Math.sqrt((rms(a)**2+rms(b)**2)/2)-.1)<.002; }));
// How much the loudness comes and goes: the spread of its 50 ms strengths over their average.
const swing=x=>{ const n=sr/20, v=[]; for(let a=0;a+n<=x.length;a+=n) v.push(rms(x,a,a+n)); const m=v.reduce((s,q)=>s+q,0)/v.length;
  return Math.sqrt(v.reduce((s,q)=>s+(q-m)**2,0)/v.length)/m; };
const few=air.airBabble(takes,sr,8,5,5), many=air.airBabble(takes,sr,8,24,5);
const both=([a,b])=>Float32Array.from(a,(v,i)=>v+b[i]);
rule('One voice comes and goes; five are steadier; twenty-four are a steady murmur in which no one voice can be followed.',
  swing(both(air.airBabble(takes,sr,8,1,5)))>swing(both(few)) && swing(both(few))>swing(both(many)) && swing(both(many))<.45);
// A loop must close on itself: the step from its last sample to its first is no bigger than the steps inside it.
const closes=x=>{ let most=0; for(let i=1;i<x.length;i++) most=Math.max(most,Math.abs(x[i]-x[i-1])); return Math.abs(x[0]-x[x.length-1])<=most*1.01; };
rule('The murmur loops without a click, and its two sides differ so it has width.',
  closes(L) && closes(R) && L.some((v,i)=>Math.abs(v-R[i])>.01));
rule('With no recordings yet there is no murmur rather than a noise.',air.airBabble([],sr,2,24,1)[0].every(v=>v===0));

// ---- the sea
const waves=air.airWaves(0,600,4), gaps=waves.slice(1).map((w,i)=>w.t-waves[i].t);
rule('A wave comes in every 6 to 11 seconds, six to nine in a minute, each its own size and place along the sand.',
  gaps.every(g=>g>=6 && g<=11) && waves.length>=60 && waves.length<=90 && waves.every(w=>w.size>=.45 && w.size<=1 && Math.abs(w.side)<=1) &&
  new Set(waves.map(w=>w.size.toFixed(3))).size>50);
rule('The sea keeps its rhythm when asked again: the same waves at the same moments.',
  JSON.stringify(air.airWaves(0,600,4))===JSON.stringify(waves) && JSON.stringify(air.airWaves(100,200,4))===JSON.stringify(waves.filter(w=>w.t>=100&&w.t<200)));

// ---- gulls
let gulls=true;
for(let seed=1;seed<=60;seed++){
  const long=air.airGull(0,seed), laugh=air.airGull(1,seed), mew=air.airGull(2,seed);
  gulls=gulls && long.length>=1 && long.length<=3 && laugh.length>=5 && laugh.length<=8 && mew.length===1;
  // Every note rises to its peak and falls away below where it began (the long call) or near it.
  gulls=gulls && [...long,...laugh,...mew].every(([at,len,f0,f1,f2,loud])=>at>=0 && len>.1 && len<.8 && f1>f0 && f1>f2 && f0>600 && f1<1600 && loud>0 && loud<=1);
  gulls=gulls && long.every(n=>n[4]<n[2]);
  // The laughing run gets quicker, lower and quieter as it goes.
  gulls=gulls && laugh.every((n,i)=>!i || (n[1]<laugh[i-1][1] && n[3]<laugh[i-1][3] && n[5]<laugh[i-1][5] && n[0]>laugh[i-1][0]+laugh[i-1][1]));
}
rule('A gull’s long call is one to three falling cries, its laugh five to eight notes that quicken, fall and fade, its mew a single note.',gulls);

// ---- motors
const old=air.airMotor(sr,true,2), late=air.airMotor(sr,false,2);
// How often the loudness repeats in a second (the delay at which its 2 ms strengths best match
// themselves), and how deep its 8 ms strengths swing about their average.
function pulse(x){
  const n=Math.round(sr*.002), e=[]; for(let a=0;a+n<=x.length;a+=n) e.push(rms(x,a,a+n));
  const mean=e.reduce((s,v)=>s+v,0)/e.length; let best=0,lag=0;
  for(let l=8;l<60;l++){ let c=0; for(let i=0;i+l<e.length;i++) c+=(e[i]-mean)*(e[i+l]-mean); if(c>best){ best=c; lag=l; } }
  const m=Math.round(sr*.008), v=[]; for(let a=0;a+m<=x.length;a+=m) v.push(rms(x,a,a+m));
  const mid=v.reduce((s,q)=>s+q,0)/v.length;
  return [1/(lag*.002),Math.sqrt(v.reduce((s,q)=>s+(q-mid)**2,0)/v.length)/mid];
}
const [oldRate,oldDepth]=pulse(old), [,lateDepth]=pulse(late);
rule('A 1920s motor at a walking pace fires 18 to 24 times a second, each firing heard apart: a putt-putt, not a hum.',
  oldRate>=18 && oldRate<=24 && oldDepth>.4);
rule('A later motor is a smooth hum: its loudness swings less than half as far.',lateDepth<.5*oldDepth && lateDepth<.3);
rule('Both motors loop without a click and neither clips.',
  closes(old) && closes(late) && old.every(v=>Math.abs(v)<3) && late.every(v=>Math.abs(v)<1.2) && old.length===Math.round(sr*1.6));

// ---- the later motors by year, and the radio's patter ----
const v8=air.airMotorOf(sr,'v8',3), ev=air.airMotorOf(sr,'ev',3);
const centroid=x=>{ let lo=0,hi=0,p1=0,p2=0; for(let i=1;i<x.length;i++){ const d=x[i]-x[i-1]; hi+=d*d; lo+=x[i]*x[i]; } return Math.sqrt(hi/Math.max(1e-12,lo))*sr/(2*Math.PI); };
const [v8Rate,v8Depth]=pulse(v8);
rule('The 1989 motor is an eight burbling: its 38 firings a second come in uneven groups, so it lopes eight to thirteen times a second, and it is lower in tone than the plain later hum.',
  v8Rate>=8 && v8Rate<=13 && v8Depth>.3 && centroid(v8)<.5*centroid(late));
rule('Today\'s car is hardly a motor: tyres and a whine, smooth, and quieter than the later hum.',
  pulse(ev)[1]<.3 && rms(ev)<.8*rms(late));
rule('Both new motors loop without a click and neither clips.',closes(v8) && closes(ev) && v8.every(v=>Math.abs(v)<1.5) && ev.every(v=>Math.abs(v)<1));
const calm=air.airPatter(sr,8,5,0), hot=air.airPatter(sr,8,5,1);
// syllables: rises of the 10 ms strength out of a dip; pauses: stretches of 150 ms or more near silence
function talk(x){ const n=Math.round(sr*.01), e=[]; for(let a=0;a+n<=x.length;a+=n) e.push(rms(x,a,a+n)); const top=Math.max(...e);
  let syl=0, up=false, quiet=0, run=0, voiced=0; for(const v of e){ if(v>top*.25){ voiced++; if(!up){ syl++; up=true; } run=0; } else { if(v<top*.12) up=false; run++; if(run===15) quiet++; } }
  let peak=0; for(const v of x) peak=Math.max(peak,Math.abs(v)); return {rate:syl/(voiced*.01), pauses:quiet, peak}; }
const tc=talk(calm), th=talk(hot);
rule('The announcer on the radio is a voice without words: four to eight syllables a second in runs with breaths between, quicker when the play is on, never clipping.',
  tc.rate>=3.5 && tc.rate<=8.5 && th.rate>tc.rate && tc.pauses>=2 && tc.peak<=.81 && th.peak<=.81);

// ---- sounds made on the spot. A stand-in for the browser's sound engine that
// writes down what was started, stopped and joined.
function engine(){
  const log={started:[],stopped:0,toDest:0,nodes:0,longest:0};
  const param=()=>({value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(v){ assert(v>0,'an exponential ramp cannot reach zero'); },setTargetAtTime(){}});
  const dest={dest:true};
  const node=extra=>({connect(to){ if(to===dest) log.toDest++; return to; },...extra});
  const source=()=>{ let at=null; log.nodes++; return node({frequency:param(),detune:param(),playbackRate:param(),
    start(t){ assert(Number.isFinite(t)); at=t; log.started.push(t); },
    stop(t){ assert(at!==null && t>at,'a sound stops after it starts'); log.stopped++; log.longest=Math.max(log.longest,t-at); }}); };
  const ctx={currentTime:0,createBufferSource:source,createOscillator:source,
    createBiquadFilter:()=>node({frequency:param(),Q:param(),gain:param()}),createGain:()=>node({gain:param()}),
    createStereoPanner:()=>node({pan:param()})};
  return {ctx,dest,log,noise:{duration:3}};
}
const made={};
for(const [name,play] of Object.entries({
  wave:e=>air.airWave(e.ctx,e.dest,e.noise,1,.8,.3),
  cry:e=>air.airCry(e.ctx,e.dest,1,air.airGull(1,9),.2,-.4,4000),
  step:e=>air.airStep(e.ctx,e.dest,e.noise,1,.2,.1,1,3000),
  klaxon:e=>air.airKlaxon(e.ctx,e.dest,1,.2,0),
  foghorn:e=>air.airFoghorn(e.ctx,e.dest,1,.07,.5),
  horn:e=>air.airHorn(e.ctx,e.dest,1,.2,0),
  slots:e=>air.airSlots(e.ctx,e.dest,1,.1,.5),
  crack:e=>air.airCrack(e.ctx,e.dest,e.noise,1,.3,0),
  clang:e=>air.airClang(e.ctx,e.dest,1,.1,0),
  rivet:e=>air.airRivet(e.ctx,e.dest,e.noise,1,.1,0,2.5),
  thump:e=>air.airThump(e.ctx,e.dest,1,.1,0),
  chime:e=>air.airTramChime(e.ctx,e.dest,1,.1,0,true)})){
  const e=engine(); play(e); made[name]=e.log;
}
rule('Every sound that is started is also stopped, so none is left running: a wave within 12 seconds, the foghorn within three, a footfall, horn or coin within one and a half.',
  Object.values(made).every(l=>l.started.length>0 && l.started.length===l.stopped && l.toDest>0) &&
  made.wave.longest<12 && made.foghorn.longest<=3 && ['step','klaxon','horn','slots'].every(k=>made[k].longest<=1.5));
rule('The radio\'s and the town\'s new sounds stop as surely: a bat\'s crack, a stereo\'s thump and a tram\'s chime within a second, steel\'s ring within three, a riveter\'s rattle within its own three seconds.',
  ['crack','thump','chime','clang','rivet'].every(k=>made[k].started.length>0 && made[k].started.length===made[k].stopped && made[k].toDest>0) &&
  made.crack.longest<=1 && made.thump.longest<=1 && made.chime.longest<=1 && made.clang.longest<=3 && made.rivet.started.length>=30 && Math.max(...made.rivet.started)-1<=3);
rule('A wave is three sounds in turn (the swell, the break, the foam drawing back); a leather heel adds a click to the plank’s knock.',
  made.wave.started.length===3 && made.wave.started[0]<made.wave.started[1] && made.wave.started[1]<made.wave.started[2] && made.step.started.length===3);

console.log(rules.length+' rules of the air and the place hold'+(process.argv.includes('--rules')?':\n  '+rules.join('\n  '):
  ' (distance, the ear and its bands, wind, murmur, sea, gulls, motors, no sound left running). List them with --rules.'));
