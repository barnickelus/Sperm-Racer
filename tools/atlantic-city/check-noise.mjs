// Run with node tools/atlantic-city/check-noise.mjs. No packages, browser or sound device needed.
// The noises of the place (g_noise.js): each belongs to something in the picture, at its own hours and in its own years, ends by
// itself, and costs little. Each rule is one sentence; a rule that fails prints its sentence.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=read('g_noise.js'), air=read('g_air.js').split('\nconst acAir=')[0];
assert(read('../../atlantic-city.html').includes(src.trim()),'Rebuild after editing g_noise.js');
const rules=[], rule=(s,ok)=>{ rules.push(s); assert(ok,'Broken rule: '+s); };
// A sound desk that only takes notes: what was made, when it starts and stops, and the strongest level asked for.
function desk(){
  const log={nodes:0,starts:[],stops:[],peak:0,live:0}, param=(v=0)=>({value:v,setValueAtTime(x,t){ assert(Number.isFinite(x)&&Number.isFinite(t)); return this; },linearRampToValueAtTime(x,t){ assert(Number.isFinite(x)&&Number.isFinite(t)); return this; },exponentialRampToValueAtTime(x,t){ assert(x>0&&Number.isFinite(t)); return this; },setTargetAtTime(x,t,k){ assert(Number.isFinite(x)&&Number.isFinite(t)&&k>0); return this; }});
  const node=more=>{ log.nodes++; return {connect(){},disconnect(){},gain:param(1),frequency:param(),Q:param(),pan:param(),delayTime:param(),playbackRate:param(1),...more}; };
  const src=()=>node({start(t){ log.starts.push(t); log.live++; },stop(t){ log.stops.push(t); log.live--; }});
  return {log,currentTime:10,destination:{},createGain:()=>node(),createBiquadFilter:()=>node(),createStereoPanner:()=>node(),createDelay:()=>node(),createOscillator:src,createBufferSource:src,createBuffer:(c,n,sr)=>({duration:n/sr,copyToChannel(){}})};
}
const sm=(a,b,x)=>{ const t=Math.max(0,Math.min(1,(x-a)/(b-a))); return t*t*(3-2*t); }, clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const SHOPS=new Set([...read('c_build.js').match(/shopTexts=now\?[^:]*:\[([^\]]*)\]/)[1].matchAll(/'([^']+)'/g)].map(m=>m[1]));
for(const [f,k] of [['g4_now.js','SHOPS_NOW'],['g4b_87.js','SHOPS_87']]){ const t=read(f), i=t.indexOf('const '+k), b=t.indexOf('return [',i); for(const m of t.slice(b,t.indexOf('].map',b)).matchAll(/'([^']+)'/g)) SHOPS.add(m[1]); }
const asked=new Set(), W={era:'1927',built:true,au:{nb:{duration:2},out:{}},night:0,hour:12,lots:Array.from({length:12},(_,i)=>({x0:i*90,x1:i*90+80,t:'x'})),flagSpots:[[0,140,0]],steeples:[[60,590,-200]],guards:[[0,20,500]],umbrellas:[[0,60,480]],trainAt:Object.assign([200,20,-300],{moving:true}),
  buoyAt:[0,8,900],spectacular:[0,200,300],marina:[0,60,-500],fountain:[40,120,-60],trolleys:[{v:10,px:40,pz:-60},{v:55,px:0,pz:0}],planeAt:[0,500,1700],plane:{g:{visible:true}},rum:{g:{visible:true,position:{x:0,z:900}}},jets:[{px:0,pz:1000}], arkAt:()=>[[30,64,-30]]};
const ctx=desk(), WX={wind:.62,rain:0,fog:0}, ear={ok:true,x:0,y:60,z:0};
const env=vm.createContext({W,WX,PGN:{flocks:[]},actx:ctx,clamp,sm,R1:(a,b)=>(a+b)/2,MAP:{DECK_Y:40,TOWN_Y:12,BW_X0:-8900,BW_X1:6500,BW_Z1:300},IN:{},GATE:{},acEar:ear,me:()=>({r:ear}),camera:{matrixWorld:{elements:[1,0,0,0]}},acSpeech:{duck:1,mode:0},acAir:{road:0,crowd:0},acMusic:{shops(n){ asked.add(n); return SHOPS.has(n) ? [[0,40,-30]] : []; }},PIERS:[{x:1400,w:300,z1:2950}],shoreZ:()=>1150,baseAt:(x,z)=>({k:z>90&&z<260?'deck':'town'}),hfAt:(x,z)=>Math.abs(z)<140&&Math.abs(z)>40?300:0,hfSolid:(x,z)=>Math.abs(z)<140&&Math.abs(z)>40?300:0,console,setTimeout:f=>0});
Object.assign(env,{fall:true}); vm.runInContext("var NOW=()=>W.era==='1987'||W.era==='now', TODAY=()=>W.era==='now', Y29=()=>W.era==='1929', FALL=()=>fall && (W.era==='1929'||W.era==='1987'), OFFS=()=>FALL()||NOW();",env);
const {acNoise,acPlace,noiCrickets}=vm.runInContext(air+'\n'+src+'\n({acNoise,acPlace,noiCrickets})',env);
const {MAKERS,LOOPS}=acNoise, everything=[...MAKERS,...LOOPS,acNoise.STRIKE];
rule('Every noise says what it belongs to, and no two have the same name.',everything.every(m=>m.of && m.of.length>5) && new Set(everything.map(m=>m.id)).size===everything.length);
rule('Every noise is of the five years, or of some of them.',everything.every(m=>!m.eras || (m.eras.length && m.eras.every(e=>['1927','1929','1932','1987','now'].includes(e)))));
rule('Every noise has a place it comes from, a reach, and a level.',everything.every(m=>m.at && m.R>0 && m.lv>0 && m.lv<=.3));
acNoise.tick(.3); for(const m of MAKERS) m.at(ear);
const none=[...asked].filter(n=>!SHOPS.has(n)); rule('A shop’s noise is of a shop that is there, by the name over its door.'+(none.length?' Not there: '+none.join(', '):''),asked.size>20 && !none.length);
rule('With nothing there to sound, nothing sounds.',(()=>{ const keep={...W}; for(const k of ['flagSpots','steeples','guards','umbrellas','buoyAt','spectacular','marina','fountain','planeAt','rum','jets','trolleys']) W[k]=null; W.trainAt=null; W.lots=[]; const ok=MAKERS.filter(m=>!m.of.includes('shop')&&!m.of.includes('counters')&&!m.of.includes('arcades')&&!m.of.includes('rooms')&&!m.of.includes('galleries')).every(m=>!(m.at({x:0,y:200,z:0})||[]).length); Object.assign(W,keep); return ok; })());
// each noise, played: it ends, it is over in good time, it costs few parts
let dearest=['',0];
for(const m of MAKERS) for(let k=0;k<12;k++){ const d=desk(); env.actx=d; const L=d.log; m.go({},5,m.lv,.2,1500); const end=Math.max(...L.stops);
  assert(L.starts.length===L.stops.length && L.starts.every(t=>t>=5-1e-9) && end<5+24,m.id+' does not end'); if(L.nodes>dearest[1]) dearest=[m.id,L.nodes]; }
rule('Each noise ends by itself, inside twenty-four seconds (a bell rings long).',true);
rule('No noise takes more than 120 parts of the browser’s sound desk ('+dearest.join(' ')+').',dearest[1]<=120);
env.actx=ctx;
// a day beside the shops, a quarter of a second at a time, in each year
const heard={}; for(const era of ['1927','1929','1932','1987','now']){ W.era=era; ear.z=0; ear.y=60; let made=0, most=0; const by={};
  for(let h=0;h<24;h+=.25/38){ W.hour=h; W.night=h<5||h>21?1:0; ctx.currentTime+=.25; const before=ctx.log.starts.length; acNoise.tick(.25); }
  const s=acNoise.status; heard[era]={...s}; }
rule('The church strikes every hour of the day once.',heard['1927'].strike>=14 && heard['1927'].strike<=16);
rule('The auctioneer and the shooting gallery are of the old years, an arcade of every one, with a second machine over the first until today.',heard['1929'].gavel>0 && heard['1929'].gallery>0 && heard['1929'].gong>0 && heard['1927'].arcade>0 && heard['1932'].arcade>heard['1929'].arcade && heard['1987'].games>heard['1932'].games && heard.now.arcade>heard['1987'].arcade && heard.now.games===heard['1987'].games && heard.now.gavel===heard['1932'].gavel);
rule('Crickets sing on the warm nights of summer, and not from October 1929 on, nor in the winter of 2027.',(()=>{ const c=LOOPS.find(l=>l.id==='crickets'), e0=W.era, n0=W.night; W.night=1; const q=(e,f)=>{ W.era=e; env.fall=f; return c.at(ear).length>0; }; const ok=q('1927') && q('1929',false) && !q('1929',true) && q('1932') && q('1987',false) && !q('now'); W.era=e0; W.night=n0; env.fall=true; return ok; })());
rule('Nobody blows a whistle on the beach at night, and nobody sweeps in the rain.',MAKERS.find(m=>m.id==='whistle').when(23)===0 && (()=>{ WX.rain=1; const q=MAKERS.find(m=>m.id==='broom').when(7); WX.rain=0; return q===0; })() && MAKERS.find(m=>m.id==='broom').when(7)===1);
// how busy it is: the noises of a whole day, against its length
{ const {place,going,chuff,flasher,...n}=heard['1927'], total=Object.values(n).reduce((a,b)=>a+b,0); const perMinute=total/(24*38/60); rule('It is not a rattle: under 45 of these a minute even with everything in reach at once, the train’s chuffing and the sign’s ticking aside ('+Math.round(perMinute)+').',perMinute<45); }
// the place
ear.y=60; ear.z=0; for(let i=0;i<30;i++){ ctx.currentTime+=.3; acPlace.tick(ctx.currentTime); } const street=acPlace.status;
ear.y=22; ear.z=360; for(let i=0;i<30;i++){ ctx.currentTime+=.3; acPlace.tick(ctx.currentTime); } const beside=acPlace.status;
ear.y=22; ear.z=304; for(let i=0;i<30;i++){ ctx.currentTime+=.3; acPlace.tick(ctx.currentTime); } const under=acPlace.status, pier=MAKERS.find(m=>m.id==='slosh').at({x:1590,y:20,z:1300}), dry=MAKERS.find(m=>m.id==='slosh').at({x:1590,y:20,z:500});
rule('Water slaps among the piles of a pier where the sea is, and not up the dry sand.',pier.length===1 && Math.abs(pier[0][0]-1550)<40 && !dry.length);
ear.y=30; ear.z=2000; for(let i=0;i<30;i++){ ctx.currentTime+=.3; acPlace.tick(ctx.currentTime); } const beach=acPlace.status;
rule('A sound comes back between buildings, comes back a little and at once in among the piles, and does not come back on the open sand, not even close by the boards.',street.street>.4 && street.close<.05 && under.close>.1 && under.close<.3 && beside.close<.02 && beach.street<.02 && beach.close<.02);
const c=noiCrickets(24000,5,5), peak=c.reduce((m,v)=>Math.max(m,Math.abs(v)),0);
rule('The crickets’ loop is under full scale and closes on itself without a click.',peak>.05 && peak<1 && Math.abs(c[0]-c[c.length-1])<.12);
if(process.argv.includes('--rules')) console.log(rules.map((r,i)=>(i+1)+'. '+r).join('\n'));
console.log(rules.length+' rules of the place’s noises hold ('+MAKERS.length+' noises, '+LOOPS.length+' that go on, and the church clock). List them with --rules.');
