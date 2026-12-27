// Measure the recordings and what the voice chain does to them. Not a check:
// it needs ffmpeg to decode the takes, and takes a few minutes.
//   node tools/atlantic-city/measure-voices.mjs            every take
//   node tools/atlantic-city/measure-voices.mjs 300        about 300 takes, evenly spread
//   node tools/atlantic-city/measure-voices.mjs 300 out.json   and keep every row
//   node tools/atlantic-city/measure-voices.mjs 300 - mac,dee  only these banks
//   node tools/atlantic-city/measure-voices.mjs --clear    how dark or clear each voice is (a few seconds)
// Each take is played as a different person would say it (build, age and
// feelings drawn the way the crowd's are), through the same code as the game.
import {readFileSync,writeFileSync} from 'node:fs';
import {spawn} from 'node:child_process';
import vm from 'node:vm';
const read=path=>readFileSync(new URL(path,import.meta.url));
const table=JSON.parse(read('../../ac-voices/cast-v2.json')), SR=24000;
const chain=vm.runInNewContext(read('g_voice_tone.js')+'\n'+read('g_casting.js')+
  '\n({voiceTake,voiceRange,performanceProfile,voiceSyllables,VOICE_HZ,acCasting})',
  {performance,setTimeout,clamp:(x,a,b)=>Math.max(a,Math.min(b,x)),mh:()=>.5,NOW:()=>false});
const packs=new Map(), pack=p=>packs.get(p)||packs.set(p,read('../../ac-voices/'+p+'.bin')).get(p);
function decode(bytes){
  return new Promise((done,fail)=>{
    const f=spawn('ffmpeg',['-v','error','-f','mp3','-i','pipe:0','-f','f32le','-ac','1','-ar',String(SR),'pipe:1']), parts=[];
    f.stdout.on('data',d=>parts.push(d)); f.on('error',fail); f.stdin.on('error',()=>{});
    f.on('close',()=>{ const b=Buffer.concat(parts); done(new Float32Array(b.buffer,b.byteOffset,b.length>>2).slice()); });
    f.stdin.end(bytes);
  });
}
// A measuring stick of its own, not the chain's tracker: the pitch every 15 ms
// from 40 ms windows at 8 kHz, and how well each window repeats.
function pitches(x){
  const D=3, n=Math.floor(x.length/D), y=new Float32Array(n), sr=SR/D;
  for(let i=0;i<n;i++) y[i]=(x[i*D]+x[i*D+1]+x[i*D+2])/3;
  const win=Math.round(.04*sr), hop=Math.round(.015*sr), lo=Math.floor(sr/420), hi=Math.ceil(sr/60), hz=[], strength=[];
  const at=(a,l,e)=>{ let c=0,e2=0; for(let i=0;i<win;i++){ c+=y[a+i]*y[a+i+l]; e2+=y[a+i+l]**2; } return c/Math.sqrt(e*e2+1e-12); };
  for(let a=0;a+win+hi<n;a+=hop){
    let e=0; for(let i=0;i<win;i++) e+=y[a+i]**2;
    if(e/win<.0004) continue;
    let best=0,lag=0;
    for(let l=lo;l<=hi;l++){ const r=at(a,l,e); if(r>best*1.03 || (r>best && l<lag*1.4)){ if(r>best){ best=r; lag=l; } } }
    if(best<=.55) continue;
    const p=at(a,lag-1,e), q=at(a,lag+1,e);
    hz.push(sr/(lag+Math.max(-1,Math.min(1,(p-q)/(2*(p-2*best+q)||1))))); strength.push(best);
  }
  return {hz,strength};
}
// The power at each of the 512 steps of the scale (23.4 Hz each), over all of the take that is not silent.
function spectrum(x){
  const n=1024, S=new Float64Array(n/2), re=new Float64Array(n), im=new Float64Array(n);
  for(let a=0;a+n<=x.length;a+=n/2){
    let en=0; for(let i=0;i<n;i++){ re[i]=x[a+i]*(.5-.5*Math.cos(2*Math.PI*i/n)); im[i]=0; en+=re[i]**2; }
    if(en/n<1e-5) continue;
    for(let i=1,j=0;i<n;i++){ let bit=n>>1; for(;j&bit;bit>>=1) j^=bit; j^=bit; if(i<j){ let t=re[i]; re[i]=re[j]; re[j]=t; t=im[i]; im[i]=im[j]; im[j]=t; } }
    for(let len=2;len<=n;len<<=1){ const ang=-2*Math.PI/len, wr=Math.cos(ang), wi=Math.sin(ang);
      for(let i=0;i<n;i+=len){ let cr=1,ci=0; for(let k=0;k<len/2;k++){ const ur=re[i+k], ui=im[i+k], vr=re[i+k+len/2]*cr-im[i+k+len/2]*ci, vi=re[i+k+len/2]*ci+im[i+k+len/2]*cr;
        re[i+k]=ur+vr; im[i+k]=ui+vi; re[i+k+len/2]=ur-vr; im[i+k+len/2]=ui-vi; const t=cr*wr-ci*wi; ci=cr*wi+ci*wr; cr=t; } } }
    for(let k=1;k<n/2;k++) S[k]+=re[k]**2+im[k]**2;
  }
  return S;
}
// The colour of the voice: energy in 24 bands from 200 Hz to 8 kHz.
function colour(x){
  const bands=24, lo=200, hi=8000, e=new Float64Array(bands); spectrum(x).forEach((p,k)=>{ const f=k*SR/1024; if(f>=lo && f<hi) e[Math.floor(bands*Math.log(f/lo)/Math.log(hi/lo))]+=p; });
  const total=e.reduce((s,v)=>s+v,0);
  return Array.from(e,v=>10*Math.log10(v/total+1e-12));
}
// How far one colour must slide along the scale (in semitones) to lie on another.
function slide(a,b){
  const n=a.length, per=12*Math.log2(8000/200)/n; let best=0,least=1e9;
  for(let s=-4;s<=4;s+=.125){
    let d=0,c=0;
    for(let i=3;i<n-3;i++){ const j=i+s/per, j0=Math.floor(j), t=j-j0; if(j0<0 || j0+1>=n) continue; d+=(a[i]-(b[j0]*(1-t)+b[j0+1]*t))**2; c++; }
    if(d/c<least){ least=d/c; best=s; }
  }
  return best;
}
const median=a=>a.length ? [...a].sort((p,q)=>p-q)[a.length>>1] : NaN;
const part=(a,p)=>a.length ? [...a].sort((x,y)=>x-y)[Math.min(a.length-1,Math.floor(a.length*p))] : NaN;
const ends=x=>{ const n=240; let first=-1,last=-1; for(let i=0;i+n<=x.length;i+=n){ let s=0; for(let j=0;j<n;j++) s+=x[i+j]**2; if(s>.000144*n){ if(first<0) first=i; last=i+n; } }
  return first<0 ? [0,0] : [first/SR,(x.length-last)/SR]; };
const active=x=>{ let e=0,c=0; for(let i=0;i<x.length;i+=960){ let s=0,end=Math.min(i+960,x.length); for(let j=i;j<end;j++) s+=x[j]**2; if(s>.0004*(end-i)){ e+=s; c+=end-i; } } return Math.sqrt(e/Math.max(c,1)); };
const click=x=>{ let m=0; for(let i=2;i<x.length;i++) m=Math.max(m,Math.abs(x[i]-2*x[i-1]+x[i-2])); return m; };
// --clear: how much of each bank's voice is chest, edge and air (the VOICE_CLEAR table of g_voice_tone.js), from 16 takes of each.
if(process.argv.includes('--clear')){
  const part=async bank=>{ const keys=Object.keys(table[bank]).sort(), S=new Float64Array(512), n=Math.min(16,keys.length);
    for(let i=0;i<n;i++){ const [p,a,l]=table[bank][keys[Math.floor((i+.5)*keys.length/n)]]; spectrum(await decode(pack(p).subarray(a,a+l))).forEach((v,k)=>S[k]+=v); }
    const sum=(a,b)=>{ let s=0; S.forEach((v,k)=>{ const f=k*SR/1024; if(f>=a && f<b) s+=v; }); return s; }, mid=sum(300,1200);
    return bank+':['+[[80,300],[2000,5000],[5000,9000]].map(r=>Math.round(10*Math.log10(sum(...r)/mid))).join()+']'; };
  const banks=Object.keys(table), out=[]; for(let i=0;i<banks.length;i+=3) out.push(...await Promise.all(banks.slice(i,i+3).map(part)));
  console.log('{'+out.join(',')+'}'); process.exit(0);
}
// A seeded draw, so two runs measure the same people.
let seed=20261220; const roll=()=>(seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
const sizes={tony:[96,96,29],vinny:[99,100,33],cora:[92,92,27],dot:[86,92,63,1.5],ray:[104,110,66,-1],rayb:[100,108,28,.4],emil:[94,108,64,.6],broker:[98,96,46,-.3],augie:[88,112,52,2.6],don:[126,110,64,-1.2],skuaboss:[122,124,50,-2.4],nicky:[92,92,28,-.2],sal:[90,84,38,2.9],crew:[84,92,24,1.4],pgn_a:[86,84,44,1.2],pgn_b:[88,90,40,.9],pawn:[96,90,57],finch:[87,108,61],
  mac:[104,104,58,-.6],dee:[100,96,60,-1.2],wren:[86,86,33,.4],robin:[92,92,31],walter:[100,104,61,-.4],guide:[96,96,38,.4],host:[96,98,34],keeper:[96,108,66,-.5],barker:[98,96,44,.6],clerk:[92,106,49,-.3],agent:[110,104,42,-.8],boy:[68,74,14,2.6]};   // (as in g_voice.js)
// Half the lines are said in a moment that stirs the speaker (a scolding, a fright,
// delight, a shrug), as strongly as the game ever asks, so the measurements cover
// the raised and the widened voice as well as the calm one.
const moments=['scold','shoo','flee','jump','clap','closer','shrug'];
function person(who,text){
  const D=Array.from({length:8},()=>.5+.6*(roll()-.5));
  if(sizes[who]){ const [size,face,age,shift=0]=sizes[who]; return chain.voiceRange(chain.performanceProfile({D,mb:'ENTP',size,face,age,shift,pace:0}),who); }
  const presets=chain.acCasting.voices.map((v,i)=>[v,i]).filter(([v])=>v[0]===who), preset=presets[Math.floor(roll()*presets.length)][1];
  const fem=!!chain.VOICE_HZ[who][1], a={preset,size:83+Math.round(38*roll()),face:84+Math.round(32*roll()),age:19+Math.floor(49*roll()**1.4),mb:roll()<.5?'ENTP':'ISFJ',
    temper:Math.floor(roll()*chain.acCasting.ranges.length),energy:.78+.38*roll(),voice:(fem?-3.3:-4.4)+(fem?6.6:7.8)*(roll()+roll())/2};
  const act=roll()<.5 ? moments[Math.floor(roll()*moments.length)] : undefined;
  return chain.acCasting.profile(a,chain.acCasting.feeling(a,D,act,1.3),text);
}
const want=+process.argv[2]||Infinity, jobs=[];
const only=(process.argv[4]||'').split(',').filter(Boolean);
for(const [who,lines] of Object.entries(table)){
  if(only.length && !only.includes(who)) continue;
  const list=Object.entries(lines), step=Math.max(1,Math.round(list.length*Object.keys(table).length/want/1.6));
  for(let i=0;i<list.length;i+=Number.isFinite(want)?step:1) jobs.push([who,...list[i]]);
}
const rows=[]; let next=0;
async function worker(){
  while(next<jobs.length){
    const [who,text,[p,start,n]]=jobs[next++], raw=await decode(pack(p).subarray(start,start+n)), prof=person(who,text);
    const t0=performance.now(), take=await chain.voiceTake(raw,SR,prof,()=>true,text), ms=performance.now()-t0;
    // As heard: the source plays at the tract rate.
    const heard=Float32Array.from({length:Math.floor(take.pcm.length/take.tract)},(_,i)=>{ const at=i*take.tract, a=Math.floor(at); return take.pcm[a]+((take.pcm[a+1]||0)-take.pcm[a])*(at-a); });
    const before=pitches(raw), after=pitches(heard), [lead,trail]=ends(raw), [lead2,trail2]=ends(heard), syll=chain.voiceSyllables(text), speech=raw.length/SR-lead-trail;
    const peak=heard.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
    rows.push({who,text,feeling:prof.feeling||'',spread:prof.spread||1,seconds:raw.length/SR,lead,trail,lead2,trail2,hzBefore:median(before.hz),hzAfter:median(after.hz),
      asked:12*Math.log2(prof.pitch),got:12*Math.log2(median(after.hz)/median(before.hz)),
      colourAsked:12*Math.log2(take.tract),colourGot:slide(colour(raw),colour(heard)),
      steadyBefore:before.strength.reduce((s,v)=>s+v,0)/Math.max(1,before.strength.length),steadyAfter:after.strength.reduce((s,v)=>s+v,0)/Math.max(1,after.strength.length),
      click:click(heard)*take.level/(click(raw)*take.level+1e-9),level:20*Math.log10(active(heard)*take.level/.115),peakAfter:peak*take.level,
      syll,rateBefore:syll/Math.max(.2,speech),rateAfter:syll/Math.max(.2,take.duration-lead2-trail2),pace:take.pace,paceAsked:prof.stretch,
      lengthError:take.duration/((raw.length/SR-take.trimmed[0]-take.trimmed[1])/take.pace)-1,ms,msPerSecond:ms/(raw.length/SR)});
    if(rows.length%250===0) console.error(rows.length+' of '+jobs.length);
  }
}
await Promise.all([0,1,2,3].map(worker));
const f=(v,d=2)=>Number.isFinite(v)?v.toFixed(d):'—', pad=(s,n)=>String(s).padStart(n);
console.log('voice     takes  usual pitch Hz (table)  silence cut s   pace before → after (syll/s, p10–p90)   level spread dB');
const out=[];
for(const who of Object.keys(table)){
  const R=rows.filter(r=>r.who===who); if(!R.length) continue;
  const hz=median(R.map(r=>r.hzBefore).filter(Number.isFinite)), known=chain.VOICE_HZ[who][0], long=R.filter(r=>r.syll>=4);
  out.push([who,Math.round(hz),known]);
  console.log(who.padEnd(9),pad(R.length,5),pad(Math.round(hz),8),'('+known+')'+(Math.abs(hz-known)>4?' ≠':'  '),pad(f(median(R.map(r=>r.lead+r.trail-r.lead2-r.trail2))),14),
    pad(f(part(long.map(r=>r.rateBefore),.1),1)+'–'+f(part(long.map(r=>r.rateBefore),.9),1)+' → '+f(part(long.map(r=>r.rateAfter),.1),1)+'–'+f(part(long.map(r=>r.rateAfter),.9),1),30),
    pad(f(part(R.map(r=>r.level),.95)-part(R.map(r=>r.level),.05)),12));
}
const all=rows, moved=all.filter(r=>Math.abs(r.asked)>.5 && Number.isFinite(r.got)), long=all.filter(r=>r.syll>=4);
const lines=[
  ['Takes measured',all.length],
  ['Silence at the ends, before → after (median s)',f(median(all.map(r=>r.lead+r.trail)))+' → '+f(median(all.map(r=>r.lead2+r.trail2)))],
  ['Wait before the first sound, before → after (median, worst s)',f(median(all.map(r=>r.lead)))+', '+f(Math.max(...all.map(r=>r.lead)))+' → '+f(median(all.map(r=>r.lead2)))+', '+f(Math.max(...all.map(r=>r.lead2)))],
  ['Pitch moved by what was asked: median miss, 9 in 10 within (semitones)',f(median(moved.map(r=>Math.abs(r.got-r.asked))))+', '+f(part(moved.map(r=>Math.abs(r.got-r.asked)),.9))],
  ['Vowel colour moved beyond the body’s share: median, 9 in 10 within (semitones)',f(median(all.map(r=>Math.abs(r.colourGot-r.colourAsked))))+', '+f(part(all.map(r=>Math.abs(r.colourGot-r.colourAsked)),.9))],
  ['Old way would have moved the colour by the whole pitch change: median, 9 in 10 within',f(median(all.map(r=>Math.abs(r.asked))))+', '+f(part(all.map(r=>Math.abs(r.asked)),.9))],
  ['Steadiness of the voice, before → after (1 is perfectly even)',f(median(all.map(r=>r.steadyBefore)),3)+' → '+f(median(all.map(r=>r.steadyAfter)),3)],
  ['Sharpest edge in the sound, after ÷ before (clicks would show as well over 1): median, worst',f(median(all.map(r=>r.click)))+', '+f(Math.max(...all.map(r=>r.click)))],
  ['Loudness of speech after matching: 9 in 10 takes within (dB)',f(part(all.map(r=>r.level),.95)-part(all.map(r=>r.level),.05))],
  ['Loudest peak after matching (1 is full scale)',f(Math.max(...all.map(r=>r.peakAfter)))],
  ['Lines of 4 syllables or more outside 2.8–6.4 syllables a second, before → after',Math.round(100*long.filter(r=>r.rateBefore<2.8||r.rateBefore>6.4).length/long.length)+'% → '+Math.round(100*long.filter(r=>r.rateAfter<2.8||r.rateAfter>6.4).length/long.length)+'%'],
  ['Length heard against length asked: worst miss',f(100*Math.max(...all.map(r=>Math.abs(r.lengthError))),1)+'%'],
  ['Work to prepare a line here: median, worst (ms); per second of recording',f(median(all.map(r=>r.ms)),0)+', '+f(Math.max(...all.map(r=>r.ms)),0)+'; '+f(median(all.map(r=>r.msPerSecond)),0)],
];
console.log(); for(const [k,v] of lines) console.log(k+': '+v);
// The same measures for the lines said in each kind of moment: a stirred voice must not cost clarity.
console.log('\nmoment      takes  lifted (semitones, median)  swing asked (median)  pitch miss  steadiness before → after  sharpest edge (median, worst)');
for(const kind of ['','hot','fear','joy','cool']){
  const R=rows.filter(r=>r.feeling===kind && !sizes[r.who]); if(!R.length) continue;
  const M=R.filter(r=>Math.abs(r.asked)>.5 && Number.isFinite(r.got));
  console.log((kind||'calm').padEnd(10),pad(R.length,6),pad(f(median(R.map(r=>r.asked))),18),pad(f(median(R.map(r=>r.spread))),22),pad(f(median(M.map(r=>Math.abs(r.got-r.asked)))),14),
    pad(f(median(R.map(r=>r.steadyBefore)),3)+' → '+f(median(R.map(r=>r.steadyAfter)),3),22),pad(f(median(R.map(r=>r.click)))+', '+f(Math.max(...R.map(r=>r.click))),22));
}
const off=out.filter(([,hz,known])=>Math.abs(hz-known)>4);
console.log('\nconst VOICE_HZ table '+(off.length?'needs updating for '+off.map(o=>o[0]+' ('+o[1]+')').join(', '):'matches the recordings')+'.');
if(process.argv[3] && process.argv[3]!=='-') writeFileSync(process.argv[3],JSON.stringify(rows));
