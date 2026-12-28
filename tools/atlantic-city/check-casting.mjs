// Run from any working directory. Uses the scripts loaded by the audition page.
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const page=read('../../boardwalk-casting.html');
const scripts=[...page.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)];
const W={t:90};
let seed=42;
const math=Object.create(Math);
math.random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const env=vm.createContext({Math:math,W,FIND_KINDS:[],NOW:()=>false,eraTag:()=>'27'});
for(const [,src,inline] of scripts){
  const js=src?read('../../'+src):inline;
  new vm.Script(js);
  vm.runInContext(js.split('const portrait=by(')[0],env);
}
const {acCasting:C,acCameo:P,mindOf,mindChoose,drvFeel,scenarios,palettes}=vm.runInContext(
  '({acCasting,acCameo,mindOf,mindChoose,drvFeel,scenarios,palettes})',env);
const voices=new Set(),looks=new Set(),temperaments=new Set(),banks=new Set();
let baseline=0,repeat=0;
for(let i=0;i<3000;i++){
  const q={kind:i%2?'man':'woman',x:i+1,z:-17,y:1,ph:i*.012,pose:0};
  const other={...q};
  const m=mindOf(q), a=C.actor(q,m);
  assert.deepEqual(a,C.actor(other,mindOf(other)));
  assert.equal(C.actor(q,m),a);
  voices.add(a.preset);temperaments.add(a.temper);
  banks.add(C.voices[a.preset][0]);
  looks.add([a.style,a.hair,a.detail,a.fem].join());
  const first=mindChoose(q,m,'b',{});
  const saved=seed;
  if(first===mindChoose(q,m,'b',{}))baseline++;
  seed=saved;
  m.previousGesture=first;m.reactedAt=88;
  if(first===mindChoose(q,m,'b',{}))repeat++;
  q.pose=4;
  assert.equal(mindChoose(q,m,'b',{}),'none');
}
assert(repeat<baseline*.75);
assert.deepEqual([voices.size,banks.size,temperaments.size,looks.size],[24,8,12,192]);
// Who speaks how in the old years (HISTORY.md, "Who spoke how"): few are posh, more of them in a rolling chair, fewer in 1932, nobody behind a counter, nobody at home or in 2027.
{ const of=(era,extra={})=>{ W.era=era; const n={}; for(let i=0;i<4000;i++){ const q={kind:i%2?'man':'woman',x:i+1,z:-17,y:1,ph:i*.0123,pose:0,...extra}; const t=C.tongue(q,mindOf(q)); const k=t ? t.slice(0,4) : 'as recorded'; n[k]=(n[k]||0)+1/4000; } return n; };
  const a=of('1927'), b=of('1932'), chair=of('1927',{where:'chair',pose:2}), pusher=of('1927',{where:'chair',pose:1}), stall=of('1927',{stall:1});
  assert(a.posh>.03 && a.posh<.08,'posh in 1927: '+a.posh); assert(b.posh<a.posh*.7,'posh in 1932: '+b.posh); assert(chair.posh>2*a.posh); assert(!stall.posh && !pusher.posh);
  assert(a.york>.08 && a.phil>.08 && a['as recorded']>.3,JSON.stringify(a));
  for(const era of ['1987','now']) assert.deepEqual(Object.keys(of(era)),['as recorded']);
  W.era='1927'; for(let i=0;i<500;i++){ const m=[0,1,2].map(k=>({kind:(i+k)%2?'man':'woman',x:i*3+k,z:-17,y:1,ph:i*.031+k*.7,pose:0})), G={m}; for(const q of m) q.grp=G; const t=new Set(m.map(q=>C.tongue(q,mindOf(q))).filter(Boolean).map(t=>t.slice(0,4))); assert(t.size<2,'people who came together speak alike'); }
  W.era=undefined; console.log('Accents of the old years: '+['1927','1929','1932'].map(y=>y+' '+Object.entries(of(y)).sort((p,q)=>q[1]-p[1]).map(([k,v])=>k+' '+Math.round(100*v)+'%').join(', ')).join('; ')+'.'); W.era=undefined; }
console.log('3,000 stable identities. Repeat actions on second buzz, before and after suppression:',baseline,repeat);
const q={kind:'woman',x:33,z:1,y:12,ph:20};
const sample=C.actor(q,mindOf(q));
for(const preset of voices)for(const temper of temperaments){
  const a={...sample,preset,temper}, mask=C.ranges[temper][1], readings=new Set();
  for(const [,act] of scenarios){
    const base=drvFeel(a.e,a.mb,null,[]);
    const D=C.feeling(a,base,act,1.6);
    D.forEach((v,i)=>assert(Math.abs(v-.5)<=.05*Number(mask[i])+.05));
    const p=C.profile(a,D);
    // A voice may now be raised or dropped by the moment, inside wider but fixed limits.
    assert(p.pitch>=.707&&p.pitch<=1.5&&p.stretch>=.86&&p.stretch<=1.2&&p.volume>=.6&&p.volume<=1.45);
    assert(p.spread>=.75&&p.spread<=1.95&&p.tract>.9&&p.tract<1.1&&Math.abs(p.low)<=4.5&&p.edge>=-3.6&&p.edge<=6&&p.air>=-5&&p.air<=5.5);
    readings.add(JSON.stringify(p));
    if(preset===0)for(const fem of [true,false]){
      const svg=P.portrait({...a,fem,style:temper%4,hair:temper%4,detail:temper%6},D,palettes[0]);
      assert(!/undefined|NaN|Infinity/.test(svg));
      assert(svg.includes('data-say'));
      for(const [,key] of svg.matchAll(/url\(#([^)]+)\)/g))assert(svg.includes('id="'+key+'"'));
    }
  }
  assert.equal(readings.size,scenarios.length);
}
console.log('Verified 24 deliveries × 12 temperaments × 6 reactions, expression markup and emotional limits.');
// Kinds of voice, and feeling that can be heard.
{
  const semis=r=>12*Math.log2(r), kinds={true:[],false:[]}, lift=[], cool=[];
  for(let i=0;i<3000;i++){
    const q={kind:i%2?'man':'woman',x:i*3+1,z:-17,y:1,ph:i*.012,pose:0}, m=mindOf(q), a=C.actor(q,m);
    kinds[!!a.fem].push(a.voice);
    assert(a.voice>=-4.4 && a.voice<=3.4);
    if(i>=400) continue;
    const base=drvFeel(a.e,a.mb,null,[]), at=(act,heat,text)=>C.profile(a,C.feeling(a,base,act,heat),text);
    const calm=at(undefined,0,'Nice day.'), hot=at('scold',1.6,'Scat!'), shy=at('shrug',1,'Huh.');
    lift.push(semis(hot.pitch/calm.pitch)); cool.push(semis(shy.pitch/calm.pitch));
    assert(hot.volume>calm.volume && hot.spread>=calm.spread-1e-9,'a scolding is louder and swings no less');
    assert.deepEqual(at('scold',1.6,'Scat!'),hot,'the same person in the same moment sounds the same');
  }
  const spread=v=>{ v.sort((x,y)=>x-y); return v[Math.floor(v.length*.95)]-v[Math.floor(v.length*.05)]; };
  const median=v=>v.slice().sort((x,y)=>x-y)[v.length>>1];
  assert(spread(kinds.true)>3 && spread(kinds.false)>3.5,'voices run from low to high within the men and within the women');
  assert(median(lift)>1.4 && median(cool)<0,'a scolding lifts the voice by more than a semitone; a shrug drops it');
  console.log('Voices span '+spread(kinds.false).toFixed(1)+' semitones among men and '+spread(kinds.true).toFixed(1)+
    ' among women (middle nine in ten); a scolding lifts a voice '+median(lift).toFixed(1)+' semitones, a shrug moves it '+median(cool).toFixed(1)+'.');
}
const SAID_WRONG=new Set(['Live and let live.']);   // (recorded again on 2026-12-27: "live" was said as in "live music")
const v2=JSON.parse(read('../../ac-voices/cast-v2.json'));
for(const [actor,clips] of Object.entries(JSON.parse(read('../../ac-voices/cast-v1.json'))))
  // (the birds of the Don's roof were recorded again in December 2026: each of their lines still has a take, a new one)
  if(['don','nicky','sal','augie','skuaboss'].includes(actor)) for(const line in clips) assert(v2[actor][line],actor+' has lost the recording of: '+line);
  else for(const line in clips) assert(v2[actor][line] && (v2[actor][line][2]===clips[line][2] || SAID_WRONG.has(line)),actor+' has another recording of: '+line);   // (more lines may be added; an old one keeps its take, though it may lie in another pack: the same length to the byte)
for(const bank of banks)for(const [,,text] of scenarios)assert(v2[bank][text],bank+' '+text);
console.log('All comparison lines available. Previous cast and local clip references preserved.');

const {createRequire}=await import('node:module');
const T=createRequire(import.meta.url)('../../three.min.js');
const people=read('e_people.js');
assert(read('../../atlantic-city.html').includes(people.trim()),'Rebuild after changing the crowd');
const paint=read('e2_paint.js'); assert(read('../../atlantic-city.html').includes(paint.trim()),'Rebuild after changing the painted clothes');
assert(/\+PPL_LINE\+(PPL_FLESH\+)?(PPL_TURN\+)?PPL_PAINT/.test(people) && /who>2\.5|who==3\.0/.test(paint),'The clothes, faces and moustaches are painted on the people');
const bwM=read('../../atlantic-city.html').match(/const bwM=.*$/m)[0];
const geo=vm.runInNewContext(bwM+'\nconst WEAR87=new Set();\n'+read('e3_tables.js')+'\n'+read('e3_body.js')+'\n'+read('e3_figure.js')+'\n'+people.split('  const PPL_WHERE')[0]+'\npersonGeo',{W,T});
for(W.quality of [1,.55])for(const fine of [undefined,0,1])for(const hull of [false,true])for(const kind of ['woman','man','kid','bather','bathw','guard']){   // (at a middle distance, far off, and near the lens)
  const g=geo(kind,hull,fine),count=g.attributes.position.count;
  for(const a of Object.values(g.attributes))assert(a.array.every(Number.isFinite));
  assert(count<65536 && count>0 && g.index.array.every(i=>i<count));
  if(!hull && (kind==='man'||kind==='woman')){
    const opts=new Set(Array.from(g.attributes.aPS.array).filter((_,i)=>i%3===2));
    for(const opt of [8,9,13,...(kind==='woman'?[14]:[])])assert(opts.has(opt),kind+' lacks part '+opt);   // (a moustache is painted: e2_paint.js)
  }
  g.dispose();
}
// Where the fingers end and where their knuckles are is said three times: in the form, in the shader that bends them, and in the
// painting of the nails. They must say the same, or a finger bends off its joint and a nail sits beside its finger.
{
  const F=eval(read('e3_figure.js').match(/const NF_FGR=(\[\[.*\]\]);/)[1]), four=(src,name)=>{ const m=src.match(new RegExp(name+'=j<0\\.5 \\? ([\\d.]+) : j<1\\.5 \\? ([\\d.]+) : j<2\\.5 \\? ([\\d.]+) : ([\\d.]+)')); assert(m,'no '+name); return m.slice(1).map(Number); };
  assert.deepEqual(four(people,'tip'),F.map(f=>f[1]),'the shader ends the fingers elsewhere'); assert.deepEqual(four(people,'kb'),F.map(f=>f[0]),'the shader has the knuckles elsewhere'); assert.deepEqual(four(paint,'tip'),F.map(f=>f[1]),'the nails are painted elsewhere');
}
console.log('Desktop and touch geometry, near, middle and far, outfit parts, outline indices and finger joints checked.');
// The base material reserves position, normal, uv, aDance and aAtt. Chrome
// rejects a 17th attribute even on the ink pass. Count slots before linking.
const decl=people.split('const PPL_VDECL=SURF_GLSL+`')[1].split('`')[0];
const slots=5+[...decl.matchAll(/attribute\s+(\w+)\s+\w+;/g)]
  .reduce((n,[,type])=>n+(type.startsWith('mat')?Number(type[3]):1),0);
assert(slots<=16,'Crowd shader exceeds the 16-attribute budget');
assert(decl.includes('attribute vec4 aOff;') && people.includes("g.setAttribute('aOff',IA(Of,4))"));
console.log(slots+' crowd vertex attribute slots including shared material declarations.');
