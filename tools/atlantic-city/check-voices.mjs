// Run with node tools/atlantic-city/check-voices.mjs. No packages or network needed.
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url));
const assets='../../ac-voices/';
const table=JSON.parse(read(assets+'cast-v2.json'));
const blobs=new Map(), ends=new Map();
let count=0;
for (const [actor,lines] of Object.entries(table)) {
  for (const [line,[pack,start,n]] of Object.entries(lines)){
    assert.ok(line && /^[a-z0-9-]+$/.test(pack));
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
assert.deepEqual(Object.keys(table.local_m),Object.keys(table.local_f));
const drivers=read('g_drives.js').toString().split('// and what the birds')[0];
const lines=vm.runInNewContext(drivers+'\nNPC_LINES');
for(const [who,bank] of Object.entries(lines))
  for(const s of Object.values(bank).flatMap(o=>Object.values(o).flat()))
    assert.ok(table[who][s.replace(/^[^|]{1,12}\|/,'')],who+' '+s);
const game=read('../../atlantic-city.html').toString();
for(const p of ['g_voice_tone.js','g_casting.js','g_cameo.js','g_voice.js','g_life.js','g_mind.js','g3_mob.js','g_drives.js','h_tail.js'])
  assert(game.includes(read(p).toString().trim()),'Rebuild after editing '+p);
new vm.Script(game.slice(game.lastIndexOf('<script>')+8,game.lastIndexOf('</script>')));
console.log(count+' takes, '+blobs.size+' packs. Dialogue, offsets, hashes and game script checked.');

// Exercise the performance controls and timing without a browser or audio device.
const tone=read('g_voice_tone.js').toString();
let clock=0,yields=0;
const dsp=vm.runInNewContext(tone+'\n({performanceProfile,directPhrase,phraseSpeed})',{
  performance:{now:()=>++clock},scheduler:{yield:async()=>{yields++;}}
});
const neutral={size:100,face:100,age:40,mb:'ENTP',shift:0,pace:0,D:Array(8).fill(.5)};
const profile=changes=>dsp.performanceProfile({...neutral,...changes});
const young=profile({age:18}),old=profile({age:85});
assert(young.pitch>old.pitch && young.stretch>old.stretch && young.air>old.air);
const sr=24000,pcm=Float32Array.from({length:sr},(_,i)=>.2*Math.sin(i*.05));
const curves=new Set();
for(let k=0;k<8;k++) for(const strength of [0,1]){
  const D=neutral.D.slice(); D[k]=strength;
  const p=profile({D});
  let duration;
  const src={buffer:{sampleRate:sr},playbackRate:{setValueCurveAtTime(rates,start,t){
    assert.equal(start,3);
    assert(rates.every(x=>x>.7 && x<1.4));
    curves.add(rates.join(','));
    duration=t;
  }}};
  const position=dsp.directPhrase(src,pcm,p,3);
  assert.equal(position(-1),0);
  for(let i=1;i<=60;i++) assert(position(i*duration/60)>position((i-1)*duration/60));
  assert(Math.abs(position(duration)-pcm.length)<1);
}
assert.equal(curves.size,16);
for(const speed of [.92,1.08]){
  const out=await dsp.phraseSpeed(pcm,sr,speed,()=>true);
  assert(Math.abs(out.length/sr-1/speed)<.04 && out.every(Number.isFinite));
}
assert(yields>0);
assert.equal(await dsp.phraseSpeed(pcm,sr,1.05,()=>false),null);
assert.equal(await dsp.phraseSpeed(pcm,sr,1,()=>true),pcm);

// Force several requests into the same loading window. A late decode must
// never replace a newer line, including after a bubble has been recycled.
const pendingReads=[];
let staleReads=0;
const W={on:true,au:{},don:{},era:'27'},IN={},actx={state:'running',currentTime:1,
  decodeAudioData:bytes=>new Promise(resolve=>pendingReads.push({n:bytes.byteLength,resolve}))};
const env={W,IN,actx,GATE:{},document:{addEventListener(){}},camera:{matrixWorld:{elements:[1,0,0]}},
  me:()=>({r:{x:0,y:0,z:0}}),mh:()=>.5,mindOf:q=>q.mi,Y29:()=>false,
  clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),fetch:async url=>({
    ok:true,json:async()=>table,arrayBuffer:async()=>blobs.get(url.slice(10,-4))
  })};
const speech=vm.runInNewContext(drivers+'\n'+tone+'\n'+read('g_casting.js')+'\n'+read('g_cameo.js')+'\n'+read('g_voice.js')+'\nacSpeech',env);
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
console.log('Age, eight drives, phrase timing, cancellation and dialogue priority checked.');
