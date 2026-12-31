// Run with node tools/atlantic-city/check-voices.mjs. No packages or network needed.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync,existsSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {mindLines} from './mind-lines.mjs';
const read=path=>readFileSync(new URL(path,import.meta.url));
const assets='../../ac-voices/';
const table=JSON.parse(read(assets+'cast-v2.json'));
const blobs=new Map(), ends=new Map();
let count=0;
// the accents of the old years are a list of their own (cast-old.json; accent-lines.mjs): each of its lines is a line its performer has in the first list too
const past=existsSync(new URL(assets+'cast-old.json',import.meta.url)) ? JSON.parse(read(assets+'cast-old.json')) : {};
const OWN={posh2:'pier2',posh3:'pier3',york0:'pier0',york1:'pier1',phil4:'pier4',phil5:'pier5'};
assert.deepEqual(Object.keys(past).sort(),Object.keys(past).length ? Object.keys(OWN).sort() : []);
for(const [b,lines] of Object.entries(past)) for(const k in lines) assert(table[OWN[b]][k],b+' has a line that '+OWN[b]+' has not: '+k);
for (const [actor,lines] of [...Object.entries(table),...Object.entries(past)]) {
  for (const [line,[pack,start,n]] of Object.entries(lines)){
    assert.ok(line && /^[a-z0-9_-]+$/.test(pack));
    if (!blobs.has(pack)){
      const bytes=read(assets+pack+'.bin');
      assert(pack.endsWith('-'+createHash('sha256').update(bytes).digest('hex').slice(0,8)));
      blobs.set(pack,bytes);
    }
    const bytes=blobs.get(pack);
    assert.equal(start,ends.get(pack)||0);
    assert(n>0 && start+n<=bytes.length && bytes[start]===255 && (bytes[start+1]&224)===224,actor+' '+line);
    ends.set(pack,start+n);count++;
  }
}
for(const [pack,data] of blobs) assert.equal(ends.get(pack),data.length);
assert.equal(readdirSync(new URL(assets,import.meta.url)).filter(p=>p.endsWith('.bin')).length,blobs.size);
// (what a person says of the birds is recorded for a man and for a woman; the town's own talk is shared out: check-town.mjs)
for(const k in JSON.parse(read(assets+'cast-v1.json')).local_m) assert(table.local_m[k] && table.local_f[k],'a man and a woman can both say: '+k);
const drivers=read('g_drives.js').toString().split('// and what the birds')[0];
const lines=vm.runInNewContext(drivers+'\nNPC_LINES');
for(const [who,bank] of Object.entries(lines))
  for(const s of Object.values(bank).flatMap(o=>Object.values(o).flat()))
    assert.ok(table[who][s.replace(/^[^|]{1,12}\|/,'')],who+' '+s);
const game=read('../../atlantic-city.html').toString();
for(const p of ['g_voice_tone.js','g_casting.js','g_cameo.js','g_voice.js','g_air.js','g_noise.js','g_weather.js','g_scene_lines.js','g_scene.js','g_life.js','g_mind.js','g3_mob.js','g_drives.js','h_tail.js'])
  assert(game.includes(read(p).toString().trim()),'Rebuild after editing '+p);
new vm.Script(game.slice(game.lastIndexOf('<script>')+8,game.lastIndexOf('</script>')));
console.log(count+' takes, '+blobs.size+' packs. Dialogue, offsets, hashes and game script checked.');

// Exercise the voice chain without a browser or audio device. Each rule is one
// sentence; a rule that fails prints its sentence.
const tone=read('g_voice_tone.js').toString();
let clock=0,yields=0;
const dsp=vm.runInNewContext(tone+'\n({performanceProfile,voiceRange,voiceContour,voiceSpan,voiceTrack,voicePitch,voiceMouth,voiceLevel,voiceHold,voiceTake,voicePlay,voiceSyllables,voiceShapes,phraseSpeed,voiceCue,voiceExpress,voicePunch,VOICE_HZ,voiceWay,voiceOver,voiceGasps,voicePauses,voiceHusk,voiceBreath,voicePrepare})',{
  setTimeout,
  performance:{now:()=>++clock},scheduler:{yield:async()=>{yields++;}}
});
const rules=[];
const rule=(sentence,holds)=>{ rules.push(sentence); assert(holds,'Broken rule: '+sentence); };
const neutral={size:100,face:100,age:40,mb:'ENTP',shift:0,pace:0,D:Array(8).fill(.5)};
const profile=changes=>dsp.performanceProfile({...neutral,...changes});
const young=profile({age:18}),old=profile({age:85});
rule('A younger voice is higher, quicker and airier than an older one.',
  young.pitch>old.pitch && young.stretch>old.stretch && young.air>old.air);
rule('Age and feeling move the pitch; only the build of the body moves the colour of the vowels.',
  young.tract===1 && old.tract===1 && profile({size:83,face:84}).tract>1.03 && profile({size:121,face:116}).tract<.97 &&
  profile({D:[1,0,0,1,1,0,0,0]}).tract===1);
const sr=24000;
// A stand-in voice: a buzz whose pitch may glide, through two mouth resonances.
function vowel(hz,seconds,level=.2,formants=[[650,160],[1250,200]],to=hz){
  const n=Math.round(seconds*sr), x=new Float64Array(n);
  for(let t=0;t<n;t+=sr/(hz+(to-hz)*t/n)) x[Math.round(t)]=1;
  for(const [f,bw] of formants){
    const r=Math.exp(-Math.PI*bw/sr), a1=-2*r*Math.cos(2*Math.PI*f/sr), a2=r*r;
    let y1=0,y2=0;
    for(let i=0;i<n;i++){ const y=x[i]-a1*y1-a2*y2; y2=y1; y1=y; x[i]=y; }
  }
  let e=0; for(const v of x) e+=v*v;
  const g=level/Math.sqrt(e/n), fade=Math.round(.01*sr);
  return Float32Array.from(x,(v,i)=>v*g*Math.min(1,i/fade,(n-1-i)/fade));
}
// The pitch in the middle of a sound: the delay at which it best repeats, looked
// for near the pitch expected.
function heardPitch(x,about){
  const a=Math.round(x.length/2), n=Math.round(.05*sr), score=l=>{
    let c=0,e1=0,e2=0;
    for(let i=0;i<n;i++){ c+=x[a+i]*x[a+i+l]; e1+=x[a+i]**2; e2+=x[a+i+l]**2; }
    return c/Math.sqrt(e1*e2+1e-12);
  };
  let best=-1,lag=0;
  for(let l=Math.floor(sr/about/1.25);l<=Math.ceil(sr/about*1.25);l++){ const r=score(l); if(r>best){ best=r; lag=l; } }
  const before=score(lag-1), after=score(lag+1);
  return sr/(lag+.5*(before-after)/(before-2*best+after));
}
// Where the weight of the sound sits between 300 and 2,400 Hz: the vowel's colour.
function colour(x){
  const n=1024, from=Math.round(.1*x.length), to=Math.round(.9*x.length)-n; let top=0,sum=0;
  for(let f=300;f<=2400;f+=50){
    let m=0; const k=2*Math.cos(2*Math.PI*f/sr);
    for(let a=from;a<=to;a+=n){
      let s1=0,s2=0;
      for(let i=0;i<n;i++){ const v=x[a+i]*(.5-.5*Math.cos(2*Math.PI*i/n))+k*s1-s2; s2=s1; s1=v; }
      m+=s1*s1+s2*s2-k*s1*s2;
    }
    top+=m*Math.log2(f); sum+=m;
  }
  return 2**(top/sum);
}
const rms=x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0)/x.length);
const semis=r=>12*Math.log2(r);
const said=vowel(120,1);
let worstPitch=0, worstColour=0, tapeColour=0, worstLevel=0;
// A man's and a woman's stand-in, each gliding the way a spoken phrase does.
for(const [low,high] of [[105,138],[180,230]]){
  const glide=vowel(low,1.2,.2,undefined,high), middle=(low+high)/2;
  const pitchBefore=heardPitch(glide,middle), colourBefore=colour(glide);
  for(const st of [-2.6,-1.3,1.3,2.6]){
    const f=2**(st/12), out=await dsp.voicePitch(glide,sr,f,null,()=>true,middle);
    assert.equal(out.length,glide.length);
    assert(out.every(Number.isFinite));
    worstPitch=Math.max(worstPitch,Math.abs(semis(heardPitch(out,middle*f)/pitchBefore)-st));
    worstLevel=Math.max(worstLevel,Math.abs(20*Math.log10(rms(out)/rms(glide))));
    if(low>150) continue;   // too few overtones in the high voice to weigh its colour
    worstColour=Math.max(worstColour,Math.abs(semis(colour(out)/colourBefore)));
    const tape=Float32Array.from({length:Math.floor(glide.length/f)},(_,i)=>glide[Math.floor(i*f)]);
    tapeColour=Math.max(tapeColour,Math.abs(semis(colour(tape)/colourBefore)));
  }
}
rule('A pitch change moves the pitch by what was asked, within a tenth of a semitone.',worstPitch<.1);
rule('A pitch change leaves the colour of the vowel where it was, within half a semitone (tape speed would move it 2.6).',
  worstColour<.5 && tapeColour>2.2);
rule('A pitch change keeps the length exactly and the loudness within 3 dB (which the level match then takes up).',worstLevel<3);
rule('No pitch change asked for is no work done.',await dsp.voicePitch(said,sr,1,null,()=>true,120)===said);
const hiss=Float32Array.from({length:sr/2},(_,i)=>.1*Math.sin(i*i*.37)*Math.sin(i*1.7));
const hissed=await dsp.voicePitch(hiss,sr,1.16,null,()=>true,120);
rule('Sounds with no pitch (s, sh, breath) pass through a pitch change at the same strength.',
  Math.abs(20*Math.log10(rms(hissed)/rms(hiss)))<1);
const curves=new Set();
for(let k=0;k<8;k++) for(const strength of [0,1]){
  const D=neutral.D.slice(); D[k]=strength;
  const curve=dsp.voiceContour(profile({D}));
  const points=Array.from({length:61},(_,i)=>curve(i/60,i/60*2.2));
  assert(points.every(v=>Number.isFinite(v) && Math.abs(v)<1.7));
  curves.add(points.map(v=>v.toFixed(4)).join(','));
}
rule('Each of the eight feelings bends the melody of a phrase its own way, never by more than 1.7 semitones.',curves.size===16);
for(const [bank,[hz,fem,own]] of Object.entries(dsp.VOICE_HZ)) for(let i=0;i<400;i++){
  const p=dsp.voiceRange({pitch:.7+.6*((i*7919)%400)/399},bank), heard=hz*p.pitch;
  assert(bank==='sal' || fem ? heard>=149.9 && heard<=265.1 || !fem : heard>=87.9 && heard<=(own||165)+.1,bank+' '+heard);
  const raised=(i%5)/4, q=dsp.voiceRange({pitch:.7+.9*((i*7919)%400)/399,raised},bank), top=(own||(fem?265:165))*(1+.25*raised);
  assert(hz*q.pitch<=top+.1 && hz*q.pitch>=(fem?150:88)-.1,bank+' raised '+hz*q.pitch);
}
rule('No man’s speaking voice leaves 88 to 165 Hz (Tony’s: 190) and no woman’s leaves 150 to 265 Hz, whatever the feelings ask.',Object.entries(dsp.VOICE_HZ).filter(([,v])=>v[2]).map(([k])=>k).join()==='tony');
rule('Only a raised voice (a shout, a shriek) goes above that, and never by more than a quarter.',true);
// What the words ask for, and what a feeling does to a voice.
const cue=dsp.voiceCue;
rule('An exclamation is called out, a question asks, and a trailing-off or a hush is soft.',
  cue('Scat!').loud>.6 && cue('Scat! Go on! Git!').loud>cue('Scat!').loud && cue('Nice day.').loud===0 &&
  cue('Where’d he go?').ask===1 && cue('He went where? Oh.').ask===0 && cue('Well…').soft===1 && cue('Shh, he’s listening.').soft===1 && cue('Hot taffy').soft===0);
const felt=(act,heat=1,text='')=>dsp.voiceExpress(profile({}),{act,heat,cue:cue(text)});
const plain=profile({}), calm=felt(undefined,0), hot=felt('scold'), afraid=felt('flee'), glad=felt('clap'), cool=felt('shrug');
rule('With nothing happening a voice keeps within a third of a semitone and 5% of the pace it had.',
  Math.abs(semis(calm.pitch/plain.pitch))<.34 && Math.abs(calm.stretch/plain.stretch-1)<.05 && calm.tremor===0);
rule('Anger is the loudest and the sharpest; fear is the highest, the quickest and the breathiest, and it alone shakes.',
  hot.volume>afraid.volume && hot.volume>glad.volume && hot.edge>afraid.edge && hot.edge>glad.edge &&
  afraid.pitch>hot.pitch && afraid.pitch>glad.pitch && afraid.stretch>hot.stretch && afraid.air>hot.air && afraid.air>glad.air &&
  afraid.tremor>.3 && hot.tremor===0 && glad.tremor===0 && cool.tremor===0);
rule('Delight swings the tune widest; a cool answer is lower, slower, quieter and flatter than a calm one.',
  glad.spread>hot.spread && glad.spread>=afraid.spread && glad.spread>1.6 &&
  cool.pitch<calm.pitch && cool.stretch<calm.stretch && cool.volume<calm.volume && cool.spread<calm.spread);
rule('A strong feeling lifts a voice by two to four semitones, and half the feeling by about half of that.',
  [hot,afraid,glad].every(p=>semis(p.pitch/plain.pitch)>2 && semis(p.pitch/plain.pitch)<4) &&
  Math.abs(semis(felt('scold',.5).pitch/plain.pitch)/semis(hot.pitch/plain.pitch)-.56)<.12);
rule('A line called out with no one provoking it is still lifted: the words alone can raise a voice.',
  semis(felt(undefined,0,'Hot taffy! Get it hot!').pitch/plain.pitch)>1.2 && felt(undefined,0,'Hot taffy.').raised<.2);
// The tune of a line: how far apart its quarter and three-quarter points are.
function heardAt(x,part,about){
  const n=Math.round(.25*x.length), a=Math.round(part*x.length-n/2);
  return heardPitch(x.subarray(a,a+n),about);
}
{
  const tune=vowel(105,1.2,.2,undefined,138), was=semis(heardAt(tune,.75,130)/heardAt(tune,.25,113)), mid=heardPitch(tune,121.5);
  const wide=await dsp.voicePitch(tune,sr,1,null,()=>true,121.5,1.6), flat=await dsp.voicePitch(tune,sr,1,null,()=>true,121.5,.75);
  const wideBy=semis(heardAt(wide,.75,135)/heardAt(wide,.25,110))/was, flatBy=semis(heardAt(flat,.75,128)/heardAt(flat,.25,115))/was;
  rule('A stirred voice swings wider and a cool one flatter: the tune of a line widens or narrows by what was asked, within a tenth, about its own middle.',
    Math.abs(wideBy-1.6)<.16 && Math.abs(flatBy-.75)<.08 && Math.abs(semis(heardPitch(wide,121.5)/mid))<.25 &&
    wide.length===tune.length && Math.abs(20*Math.log10(rms(wide)/rms(tune)))<3);
}
{
  const asked=dsp.voiceContour({...profile({}),ask:1}), told=dsp.voiceContour(profile({}));
  let mean=0; for(let i=0;i<=1000;i++) mean+=(asked(i/1000,0)-told(i/1000,0))/1001;
  rule('A question rises by about three semitones over its last quarter, and the line keeps its average pitch.',
    Math.abs((asked(1,0)-asked(.74,0))-(told(1,0)-told(.74,0))-2.8)<.01 && Math.abs(mean)<.02);
  const shake=dsp.voiceContour({...profile({}),tremor:.5});
  rule('A frightened voice shakes about six times a second, by half a semitone at most.',
    Math.abs(shake(.5,.25/6.3)-told(.5,.25/6.3)-.5)<.01 && Math.abs(shake(.5,1/6.3)-told(.5,1/6.3))<.01);
}
{
  // Two stressed syllables with a weak one between.
  const words=new Float32Array(sr); words.set(vowel(120,.25,.22),0); words.set(vowel(120,.25,.07),Math.round(.33*sr)); words.set(vowel(120,.25,.22),Math.round(.66*sr));
  const hit=dsp.voicePunch(words.slice(),sr,1.4), part=(x,a)=>rms(x.subarray(Math.round((a+.05)*sr),Math.round((a+.2)*sr)));
  const before=20*Math.log10(part(words,0)/part(words,.33)), after=20*Math.log10(part(hit,0)/part(hit,.33));
  let most=0,least=9; for(let i=0;i<sr;i++) if(Math.abs(words[i])>.01){ most=Math.max(most,hit[i]/words[i]); least=Math.min(least,hit[i]/words[i]); }
  rule('Anger lands harder on the stressed syllables: the gap between strong and weak grows by 2 to 5 dB, and nothing is moved by more than 3.5 dB.',
    after-before>2 && after-before<5 && most<=1.5001 && least>=.6999 && dsp.voicePunch(words,sr,1)===words);
}
// ---- what a life leaves in a voice (voiceWay), and where the speaker stands (voiceOver)
{
  // How uneven a buzz is from one cycle to the next: the mean step in strength between neighbouring cycles.
  const uneven=x=>{ const tr=dsp.voiceTrack(x,sr,120), e=[]; for(let i=Math.round(.1*sr);i<x.length-.1*sr;){ const P=tr.period[Math.min(tr.period.length-1,Math.round(i/tr.hop))]||200; let q=0; for(let j=0;j<P;j++) q=Math.max(q,Math.abs(x[i+j]||0)); e.push(q); i+=Math.round(P); } let d=0; for(let k=1;k<e.length;k++) d+=Math.abs(e[k]-e[k-1])/((e[k]+e[k-1])/2+1e-9); return d/(e.length-1); };
  const middle=x=>{ const v=Array.from(dsp.voiceTrack(x,sr,120).period).filter(Boolean).sort((a,b)=>a-b); return sr/v[v.length>>1]; };
  const even=await dsp.voicePitch(vowel(120,1.2),sr,1,null,()=>true,120,1,0,0,5), worn=await dsp.voicePitch(vowel(120,1.2),sr,1,null,()=>true,120,1,.6,0,5);
  rule('Age roughens a voice: its cycles come out uneven, and its pitch stays within 3%.',uneven(worn)>uneven(even)+.08 && Math.abs(middle(worn)/120-1)<.03);
  const ran=await dsp.voicePitch(vowel(120,1.2),sr,1,null,()=>true,120,1,0,.6,5), tail=ran.subarray(Math.round(1.12*sr),Math.round(1.19*sr)), head=ran.subarray(Math.round(.3*sr),Math.round(.9*sr));
  rule('A creak comes only as the line runs down: the first three quarters are left as they were.',uneven(head)<uneven(even)+.03 && rms(tail)<rms(head));
  const way=(age,own,more={})=>dsp.voiceWay(dsp.voiceExpress(profile({age}),{cue:dsp.voiceCue('')}),{age,own,text:'',...more});
  rule('The old are rougher, breathier and slower to the next phrase than the young with the same nature.',
    way(76,[.5,.5,.5]).grain>way(24,[.5,.5,.5]).grain+.2 && way(76,[.5,.5,.5]).husk>way(24,[.5,.5,.5]).husk && way(76,[.5,.5,.5]).rest>way(24,[.5,.5,.5]).rest+.2);
  let kinds=new Set(), most=0; for(let i=0;i<400;i++){ const q=way(20+i%60,[(i*.618)%1,(i*.414)%1,(i*.732)%1]); kinds.add(q.tune); most=Math.max(most,q.grain,q.husk,q.creak); }
  rule('People differ: some lift the end of a phrase, some drop it, some sing it and some do none of these; and no voice is all gravel or all air.',kinds.size===4 && most<=.85);
  const two=new Float32Array(Math.round(1.6*sr)); two.set(vowel(120,.6),0); two.set(vowel(120,.6),sr);
  const sound=x=>{ let c=0; for(let i=0;i<x.length;i+=240){ let q=0; for(let j=i;j<Math.min(x.length,i+240);j++) q+=x[j]*x[j]; if(q>.0001*240) c++; } return c; };
  const slow=dsp.voicePauses(two,sr,1.7), fast=dsp.voicePauses(two,sr,.5);
  rule('A pause is stretched or cut and the words on either side of it are not touched.',slow.length>two.length+.15*sr && fast.length<two.length-.1*sr && Math.abs(sound(slow)-sound(two))<=3 && Math.abs(sound(fast)-sound(two))<=3 && dsp.voicePauses(two,sr,1)===two);
  // three words with short gaps between them: whoever is winded draws air in the gaps
  const words=[.75,.6,.8], gap=.12, said=new Float32Array(Math.round((words.reduce((a,b)=>a+b)+gap*2)*sr)), at=[]; let wo=0; for(const w of words){ const v=vowel(120,w); said.set(v,Math.round(wo*sr)); at.push([Math.round(wo*sr),v.length]); wo+=w+gap; }
  const puffed=dsp.voiceGasps(said,sr,.9,5), find=([a,n],from)=>{ const k=a+Math.round(n/2); for(let i=from;i<puffed.length-200;i++){ let same=true; for(let j=0;j<200;j+=7) if(Math.abs(puffed[i+j]-said[k+j])>1e-6){ same=false; break; } if(same) return i; } return -1; };
  const found=[]; for(const w of at) found.push(find(w,found.length ? found[found.length-1]+1 : 0));
  rule('Whoever is winded draws air between the words: the line grows longer, every word is still there, in order, and one who is not winded is left alone.',puffed.length>said.length+.15*sr && found.every(i=>i>=0) && dsp.voiceGasps(said,sr,0,5)===said);
  const loud=vowel(120,1), airy=dsp.voiceHusk(loud.slice(),sr,.8,9), hiss=airy.map((v,i)=>v-loud[i]);
  rule('Breath in the tone lies at least 10 dB under the voice, and there is none where the voice is silent.',20*Math.log10(rms(hiss)/rms(loud))<-10 && rms(dsp.voiceHusk(new Float32Array(sr),sr,.8,9))===0);
  const p=dsp.voiceRange(profile({}),'pier0'), plain=await dsp.voiceTake(two,sr,p,()=>true,'la la la la la la'), drawn=await dsp.voiceTake(two,sr,{...p,breath:.8,seed:4},()=>true,'la la la la la la'), lead=Math.round(drawn.breath*drawn.tract*sr);
  rule('A breath is drawn before the words: under half a second, at least 12 dB below the voice, the mouth a little open for it.',
    drawn.breath>.2 && drawn.breath<.5 && 20*Math.log10(rms(drawn.pcm.subarray(0,lead))/rms(plain.pcm))<-12 && Math.max(...drawn.mouth.subarray(0,60))>20 && Math.max(...drawn.mouth.subarray(0,60))<90 && plain.breath===0);
  const calm=profile({}), over=dsp.voiceOver({...calm},1);
  rule('In noise people speak up: brighter and up to 3 dB louder, and no more than a semitone higher.',over.edge>calm.edge+2 && over.volume/calm.volume<1.42 && over.volume>calm.volume && over.pitch/calm.pitch<=2**(1/12) && dsp.voiceOver({...calm},0).volume===calm.volume);
}
// The worker does the same work as the page. (For a time it was sent only the pitch, the build and the pace, so the feeling never
// reached the ear where a worker was to be had; every number of the profile that voiceTake reads has to make the crossing.)
{
  const Blob=class{ constructor(parts){ this.text=parts.join(''); } }, box={self:null};
  const Worker=class{ constructor(source){ const w=this; this.env=vm.createContext({performance:{now:()=>++clock},Uint8Array,Float32Array,postMessage:data=>w.onmessage({data})}); vm.runInContext(source,this.env); } postMessage(m){ this.env.onmessage({data:structuredClone(m)}); } };
  const other=vm.runInNewContext(tone+'\n({voicePrepare})',{performance:{now:()=>++clock},Worker,Blob,URL:{createObjectURL:b=>b.text}});
  const p=dsp.voiceRange(dsp.voiceWay(dsp.voiceExpress(profile({age:70}),{act:'scold',heat:.9,cue:dsp.voiceCue('What do you want?!'),energy:1.1,lively:1}),{age:70,own:[.9,.8,.7],text:'What do you want from me, bird, at this hour of the day?!'}),'pier0');
  const near=await dsp.voiceTake(vowel(120,1.4),sr,p,()=>true,'What do you want'), far=await other.voicePrepare(vowel(120,1.4),sr,p,()=>true,'What do you want');
  let gap=0; for(let i=0;i<near.pcm.length;i++) gap=Math.max(gap,Math.abs(near.pcm[i]-far.pcm[i]));
  rule('A line comes out of the worker sample for sample as it comes out of the page.',other.voicePrepare.where()==='worker' && near.pcm.length===far.pcm.length && gap<1e-6 && p.spread>1.1 && p.punch>1 && p.grain>.2);
}
const padded=new Float32Array(Math.round(1.8*sr)); padded.set(said.subarray(0,sr),Math.round(.3*sr));
const [from,to]=dsp.voiceSpan(padded,sr);
rule('Silence at the ends of a recording is cut to 20 ms before the first sound and 80 ms after the last.',
  Math.abs(from/sr-.28)<.012 && Math.abs(to/sr-1.38)<.012);
rule('A recording of nothing is left alone.',dsp.voiceSpan(new Float32Array(sr),sr).join()===[0,sr].join());
const lengths=[];
for(const [size,face] of [[83,84],[100,100],[121,116]]) for(const pace of [-8,0,8]){
  const p=dsp.voiceRange(profile({size,face,pace}),'pier0');
  const take=await dsp.voiceTake(padded,sr,p,()=>true,'');
  lengths.push(take.duration*p.stretch/((to-from)/sr));
  assert(Math.abs(take.pcm.length/sr/take.tract-take.duration)<1e-9);
}
rule('A line lasts its trimmed length divided by the pace asked for, within 4%, whatever the pitch and build.',
  lengths.every(v=>Math.abs(v-1)<.04));
// 12 syllables in a second is a gabble; 4 in two seconds is a drawl.
const quick=await dsp.voiceTake(padded,sr,dsp.voiceRange(profile({pace:9}),'pier0'),()=>true,'la la la la la la la la la la la la');
const slow=await dsp.voiceTake(vowel(120,2),sr,dsp.voiceRange(profile({pace:-9}),'pier0'),()=>true,'la la la la');
const even=await dsp.voiceTake(padded,sr,dsp.voiceRange(profile({pace:9}),'pier0'),()=>true,'la la la la la');
rule('A line recorded faster than 6.4 syllables a second is slowed, one slower than 2.8 is quickened, and neither by more than 14%.',
  Math.abs(quick.pace-.86)<1e-9 && Math.abs(slow.pace-1.14)<1e-9 && Math.abs(even.pace-profile({pace:9}).stretch)<1e-9);
rule('Syllables are counted by their vowels, and a silent e is not one.',
  dsp.voiceSyllables('Swell day for a stroll!')===5 && dsp.voiceSyllables('Relax, it’s a bird.')===5 &&
  dsp.voiceSyllables('Nope! He comes and goes.')===5 && dsp.voiceSyllables('Somebody’s lovely little people')===9);
// Lips by spelling: E spread, O round, a dot for open or at rest; two letters when a syllable starts one way and ends another.
const lips=words=>dsp.voiceShapes(words).map(([start,vowel])=>(start===vowel?'':'·EO'[start])+'·EO'[vowel]).join(' ');
const known={'Ooooh!':'O','Shoo!':'O','Nope!':'O','Whoa!':'O','Oh no':'O O','Good boy':'O O','Hold out':'O O','You two':'EO O',
  'Whee!':'OE','Eh.':'E','Hey!':'E','Beat it.':'E E','Easy':'E E','See me':'E E','Nice day':'E E','We will':'OE OE',
  'Ha!':'·','Scat!':'·','Huh.':'·','Hot taffy':'· · E','What was that':'O· O· ·','Love some of the others':'· · · · · ·',
  'Mister bird':'E · ·','Bravo':'· O','Only money':'O E · E','Mm. Shh.':'· ·','Who’s there? Where’d he go?':'O · O· E O'};
const wrong=Object.entries(known).filter(([words,shapes])=>lips(words)!==shapes).map(([words])=>words+' → '+lips(words));
rule('Words whose lip shapes are known come out right: round for oo and oh, spread for ee and ay, open for ah and uh.'+
  (wrong.length?' Wrong: '+wrong.join('; '):''),!wrong.length);
const levels=[];
for(const loud of [.08,.14,.22]){
  const take=await dsp.voiceTake(vowel(120,1,loud),sr,dsp.voiceRange(profile({}),'pier0'),()=>true,'');
  levels.push(20*Math.log10(take.level*rms(take.pcm)/.115));
  assert(take.level*take.pcm.reduce((m,v)=>Math.max(m,Math.abs(v)),0)<=.981);
}
rule('Recordings made at different strengths come out within 1 dB of each other, and none clips.',
  Math.max(...levels)-Math.min(...levels)<1);
// A peaky voice: the same vowel with a hard knock every third of a second.
const peaky=vowel(120,1.2,.07);
for(let at=.2;at<1.1;at+=.3) for(let i=0;i<60;i++) peaky[Math.round(at*sr)+i]+=.62*Math.sin(i*.9)*Math.exp(-i/14);
const knocked=await dsp.voiceTake(peaky,sr,dsp.voiceRange(profile({}),'pier0'),()=>true,'');
const knockedLevel=20*Math.log10(knocked.level*rms(knocked.pcm)/.115);
rule('A voice with sharp peaks comes out as loud as a smooth one, within 1 dB, with its peaks under full scale.',
  Math.abs(knockedLevel-levels[1])<1 && knocked.level*knocked.pcm.reduce((m,v)=>Math.max(m,Math.abs(v)),0)<=.981);
const steady=Float32Array.from({length:sr},(_, i)=>.1*Math.sin(i*.2)+(i>=sr*.5 && i<sr*.503 ? .8 : 0));
const held=dsp.voiceHold(steady.slice(),sr,3), dip=i=>Math.abs(steady[i])>.02 ? held[i]/steady[i] : 1;
let least=1, early=1, late=1;
for(let i=0;i<sr;i++){
  least=Math.min(least,dip(i));
  if(i<sr*.48) early=Math.min(early,dip(i));
  if(i>sr*.75) late=Math.min(late,dip(i));
}
rule('A peak is turned down by 4 dB at most, beginning no more than 20 ms early, and let go within a quarter of a second.',
  least>.629 && least<.64 && early>.99 && late>.98);
// "Whee! Ooooh!": two sounds with a pause between.
const spoken=new Float32Array(sr*2);
spoken.set(vowel(120,.5),Math.round(.3*sr));
spoken.set(vowel(120,.5),Math.round(1.2*sr));
const mouth=dsp.voiceMouth(spoken,sr,dsp.voiceLevel(spoken,sr),'Whee! Ooooh!');
const at=(t,c)=>mouth[Math.round(t*100)*3+c]/255;
rule('The mouth is shut in silence and open in speech.',at(.1,0)<.03 && at(.55,0)>.3 && at(1.0,0)<.05 && at(1.45,0)>.3 && at(1.98,0)<.05);
rule('The words give the lips their shapes in order and the sound gives the moment: round for the w, spread through "ee", at rest in the pause, round through "ooooh".',
  at(.36,2)>.5 && at(.65,1)>.8 && at(.65,2)<.1 && at(1.0,1)<.1 && at(1.0,2)<.1 && at(1.5,2)>.8 && at(1.5,1)<.1);
rule('The jaw drops less on a round sound than on an open one.',
  dsp.voiceMouth(spoken,sr,dsp.voiceLevel(spoken,sr),'Ooh! Ooh!')[165*3]<.8*dsp.voiceMouth(spoken,sr,dsp.voiceLevel(spoken,sr),'Ha! Ha!')[165*3]);
rule('With no words given the lips keep still and the jaw still follows the sound.',
  dsp.voiceMouth(spoken,sr,dsp.voiceLevel(spoken,sr)).every((v,i)=>i%3===0 || v===0) && dsp.voiceMouth(spoken,sr,dsp.voiceLevel(spoken,sr))[55*3]>80);
const live=dsp.voicePlay({createBufferSource:()=>({playbackRate:{},connect(){}}),createBuffer:()=>({copyToChannel(){}}),
  createBiquadFilter:()=>({frequency:{},Q:{},gain:{},connect(){}}),createGain:()=>({gain:{},connect(){}})},
  {...quick,tract:1.03},profile({}));
rule('Before a line starts and after it ends the mouth is shut; between, it follows the sound on the sound’s own clock.',
  live.mouth(-.2).join()==='0,0,0' && live.mouth(live.duration+.2).join()==='0,0,0' && live.mouth(live.duration/2)[0]>.3 &&
  live.src.playbackRate.value===1.03);
for(const speed of [.92,1.08]){
  const out=await dsp.phraseSpeed(said,sr,speed,()=>true);
  assert(Math.abs(out.length/sr-1/speed)<.04 && out.every(Number.isFinite));
}
rule('Long work hands the frame back to the game every few milliseconds.',yields>0);
rule('A line no longer wanted stops being worked on at once.',
  await dsp.phraseSpeed(said,sr,1.05,()=>false)===null && await dsp.voicePitch(said,sr,1.1,null,()=>false,120)===null &&
  await dsp.voiceTake(padded,sr,dsp.voiceRange(profile({age:20}),'pier0'),()=>false,'')===null);
assert.equal(await dsp.phraseSpeed(said,sr,1,()=>true),said);
const pcm=said;

// Force several requests into the same loading window. A late decode must
// never replace a newer line, including after a bubble has been recycled.
const pendingReads=[];
let staleReads=0;
const W={on:true,au:{},don:{},era:'27'},IN={},actx={state:'running',currentTime:1,
  decodeAudioData:bytes=>new Promise(resolve=>pendingReads.push({n:bytes.byteLength,resolve}))};
const env={window:{},W,IN,actx,GATE:{},NOW:()=>false,acPlace:{loud:0,send(){}},vitalOf:()=>null,vitalVoice:p=>p,vitalSpeak(){},document:{addEventListener(){}},camera:{matrixWorld:{elements:[1,0,0]}},
  me:()=>({r:{x:0,y:0,z:0}}),mh:()=>.5,mindOf:q=>q.mi,Y29:()=>false,TODAY:()=>false,Y87:()=>false,Y32:()=>false,CRASH:()=>false,eraTag:()=>'27',acEar:{ok:false,x:0,y:0,z:0},
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),fetch:async(url,init)=>{
    // Three kinds of server: one that sends the bytes asked for (as the live
    // site does), one that ignores the range, and one that sends the wrong part.
    const range=/^bytes=(\d+)-(\d+)$/.exec(init?.headers?.Range||''), pack=blobs.get(url.slice(10,-4));
    fetched.push([url,range&&[+range[1],+range[2]]]);
    if(range && server!=='whole'){
      const part=pack.subarray(+range[1],+range[2]+(server==='short'?0:1));
      sent+=part.length;
      return {ok:true,status:206,arrayBuffer:async()=>part.buffer.slice(part.byteOffset,part.byteOffset+part.length)};
    }
    if(pack) sent+=pack.length;
    return {ok:true,status:200,json:async()=>table,arrayBuffer:async()=>pack};
  }};
const fetched=[]; let sent=0, server='ranges';
const air=read('g_air.js').toString().split('\nconst acAir=')[0];
const speech=vm.runInNewContext(drivers+'\n'+tone+'\n'+air+'\n'+read('g_casting.js')+'\n'+read('g_cameo.js')+'\n'+read('g_voice.js')+'\nacSpeech',env);
const bubble=()=>({pos:[0,0,0],life:3,max:3});
const local={sc:1,kind:'man',mi:{e:3,lt:'ENTP',fem:false}};
const line='Swell day for a stroll!',don=Object.keys(table.don)[0];
const flush=()=>new Promise(resolve=>setImmediate(resolve));
await speech.prime();
speech.say(bubble(),line,'p',local);
const reaction=bubble();
speech.say(reaction,line,'m1',local,'ppl',{act:'scold'});
assert(reaction.take,'a direct reaction wins over pending chatter');
W.don.talk={i:0}; W.don.speaking='don';
const cast=bubble();
speech.say(cast,don,'mob:don');
assert(cast.take);
const other=bubble();
speech.say(other,Object.keys(table.sal)[0],'mob:sal');
assert(!other.take);
await flush();
assert(pendingReads.some(r=>r.n===table.don[don][2]),'story reached decode');
const staleAudio={getChannelData(){staleReads++;return pcm;},sampleRate:sr};
speech.say(cast,'…','mob:don');
for(const r of pendingReads) r.resolve(staleAudio);
await flush();
assert.equal(staleReads,0,'skip work after bubble reuse or preemption');
speech.say(bubble(),don,'mob:don');
speech.stop();
await flush();
assert.equal(staleReads,0,'skip work after cancellation');
assert.equal(speech.status.speaker,null);
const asked=fetched.filter(([url])=>url.endsWith('.bin'));
rule('A line downloads its own bytes and no more: about 15 KB, where the whole pack is about 270.',
  asked.length>0 && asked.every(([,range])=>range) && sent===asked.reduce((sum,[,[from,to]])=>sum+to-from+1,0));
// A second line from the same server kind, then the other two kinds.
async function fetchLine(kind,text){
  server=kind; pendingReads.length=0; fetched.length=0; sent=0; W.don.talk={i:0}; actx.currentTime+=5;
  speech.say(bubble(),text,'mob:don');
  await flush(); await flush();
  const read=pendingReads.map(r=>r.n);
  speech.stop(); for(const r of pendingReads) r.resolve(staleAudio); await flush();
  return read;
}
const dons=Object.keys(table.don), size=text=>table.don[text][2];
// Two of the Don's lines that share a pack, neither of them asked for above.
const pair=dons.slice(1).flatMap((one,i)=>dons.slice(i+2).filter(two=>table.don[two][0]===table.don[one][0]).map(two=>[one,two]))[0];
const first=await fetchLine('whole',pair[0]), firstFetches=fetched.length;
const second=await fetchLine('whole',pair[1]);
{ // (the lists inside the engine, read from its source)
  const src=read('g_voice.js').toString(), grab=n=>{ const i=src.indexOf('const '+n+'={')+('const '+n+'=').length; let d=0,j=i; for(;;j++){ if(src[j]==='{')d++; if(src[j]==='}' && !--d) break; } return vm.runInNewContext('('+src.slice(i,j+1)+')'); };
  const sizes=grab('sizes'),ways=grab('ways'),natures=grab('natures'),story=vm.runInNewContext(drivers+'\nNPC_CH'),cast=Object.keys(table).filter(k=>!/^(local_|pier)/.test(k));
  const mute=cast.filter(k=>!sizes[k] || !ways[k] || !(story[k]||natures[k]) || (k!=='boy' && !src.includes("'"+k+"'")));
  rule('Everybody who has recorded lines has a build, a manner, a nature and a part: without any one of them they would be silent.',cast.length>15 && !mute.length,mute.join(' ')); }
{ // Tony's tune is in the recording (the voice maker's own since 27 December 2026, cadence.py's before): the steward chose it by ear as it was recorded, so the game adds nothing
  const src=read('g_voice.js').toString();
  rule('Tony’s own tune, pauses and questions are left as they were recorded.',/tony:\{grain:0,husk:0,creak:0,rest:1,tune:0,ask:0,spread:1\}/.test(src)); }
{ // what the steward could not hear on 2026-12-22, so that it stays heard
  const missing=mindLines().filter(l=>!table[l.bank][l.text]), src=read('g_voice.js').toString(), duck=/CAST_DUCK=(\.\d+), CROWD_DUCK=(\.\d+);/.exec(src);
  rule('What people say to a bird is recorded for everybody who may say it.',!missing.length,missing.length+' '+(missing[0]?.text||''));
  const {VOICE_CLEAR,voiceClear}=vm.runInNewContext(tone+'\n({VOICE_CLEAR,voiceClear})',{}), lift=k=>{ const p={low:0,edge:0,air:0}; voiceClear(p,k); return p; };
  rule('Every recorded voice has been measured for how clear it is, and the dark ones are lifted where the words are.',Object.keys(table).every(k=>VOICE_CLEAR[k]) && lift('don').edge>2.5 && lift('pgn_a').edge>3 && Math.abs(lift('pier3').edge)<1);
  rule('When somebody speaks the sea and the town step back and never leave: well back behind the two birds and the story\'s people, and they stay back for a moment after; a little behind a passer-by.',+duck?.[1]>=.5 && +duck?.[1]<=.7 && +duck?.[2]>=.8 && /get duck\(\)\{const h=hush\(\); return h>0 \? 1-\(1-CAST_DUCK\)\*h : active \? CROWD_DUCK : 1;\}/.test(src) && /if\(!named && now-castEnd<\(reaction\?\.act \? \.35 : scene \? HOLD : HOLD\+\.5\)\) return;/.test(src));
  rule('The accents of the old years are fetched only in those years, and whatever is missing there is spoken as recorded in the first list.',/1927\|1929\|1932\)\$\/\.test\(W\.era\)/.test(src) && /Array\.isArray\(clip\) \? clip : table/.test(src));
rule('The list of recordings is asked for by its edition, and a list that lacks a line of the cast is asked for afresh.',/cast-v2\.json\?v='\+\(window\.ACW_CAST/.test(src) && /refetched=true; prime\(true\)/.test(src)); }
rule('From a server that ignores the range the line is cut from the whole pack, and the pack is kept for its other lines.',
  first.join()===String(size(pair[0])) && firstFetches===1 && second.join()===String(size(pair[1])) && fetched.length===0);
rule('A server that sends the wrong bytes is not believed: nothing is played.',(await fetchLine('short',dons.find(text=>table.don[text][0]!==table.don[pair[0]][0] && text!==dons[0]))).length===0);
console.log(rules.length+' rules of the voice chain hold'+(process.argv.includes('--rules')?':\n  '+rules.join('\n  '):
  ' (age, feeling, expression, pitch, colour, pace, level, mouth, delivery, cancellation, priority). List them with --rules.'));
