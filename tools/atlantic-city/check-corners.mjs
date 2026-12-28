// Run with node tools/atlantic-city/check-corners.mjs. No packages or browser needed.
// The corners (d4_corners.js): the lights and the cars that mind them, run for twenty minutes of the game's time in each year.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const src=read('d4_corners.js'), street=read('d3_street.js'), life=read('g_life.js'), now=read('g4_now.js');
assert(read('../../atlantic-city.html').includes(src.trim()),'Rebuild after editing d4_corners.js');
const rules=[], rule=(s,ok)=>{ rules.push(s); assert(ok,'Broken rule: '+s); };
const MAP=vm.runInNewContext('('+read('a_head.js').match(/const MAP=(\{[\s\S]*?\});/)[1]+')');
const lane=street.match(/function laneZ[^\n]*/)[0]+'\n'+read('d10_avenues.js').match(/const AVN_STOP=[^\n]*/)[0]+'\n', clampLerp='const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;';
// what they do for whoever is in the road, a trolley that stands, and their own stop (g_street.js), looked at from (0,-1320)
const sts=read('g_street.js'), mind='const stLens=()=>[0,-1320];\n'+sts.slice(sts.indexOf('  function carMind('),sts.indexOf('  // ---- doors:'))+'\n';
const W={fire:null, inRoad:[], avStops:[], trolleys:[]}; let late=false; const NOW=()=>late;
const {SIG,SIG_STREETS,TOWER,CHURCH,drive,driveStart,sideCars}=vm.runInNewContext(clampLerp+lane+mind+src+'\n({SIG,SIG_STREETS,TOWER,CHURCH,drive,driveStart,sideCars})',{MAP,W,Math,NOW});
const AVS=[MAP.PACIFIC,MAP.ATLANTIC,MAP.ARCTIC], LIT=av=>SIG_STREETS().filter(X=>SIG.at(av,X)); let both=false, every=true, one=0, all1=0, mix=0, all2=0;
for(late of [false,true]) for(const av of AVS){ const L=LIT(av); for(const X of L){ let a=0,s=0; for(let t=0;t<SIG.T*3;t+=.1){ const x=SIG.ave(av,t,X)===0, y=SIG.str(av,t,X)===0; both||=x&&y; a+=x; s+=y; } every&&=a>0&&s>0; }
  for(let t=0;t<SIG.T;t+=.5) for(let i=2;i<L.length;i++){ const c=new Set([0,1,2].map(k=>SIG.ave(av,t,L[i-k]))).size; if(late){ all2++; mix+=c>1; } else { all1++; one+=c===1; } } }
late=false; rule('The lights are three blocks apart and more, and the towers have theirs.',AVS.every(av=>{ const L=LIT(av); return L.length>6 && L.every((x,i)=>!i || x-L[i-1]>=4*MAP.STREET); }) && SIG.at(MAP.PACIFIC,TOWER.pac) && SIG.at(MAP.ATLANTIC,TOWER.atl));
rule('In the old years the lights of an avenue change as one; in 1987 and 2027 three in a row hardly ever show the same colour.',one===all1 && mix/all2>.9);
rule('The avenue and the side street never have the go at once, and each has its turn.',!both && every);
const ank=JSON.parse(read('g6_mapdata.js').match(/"ank":(\[\[[\s\S]*?\]\])/)[1]), at=n=>ank.find(a=>a[9]===n)[0];
rule('The towers stand at Tennessee Avenue and South Carolina Avenue, and the church on the block beside Tennessee.',TOWER.pac===at('Tennessee Avenue') && TOWER.atl===at('South Carolina Avenue') && Math.abs(CHURCH[1]+66-TOWER.pac)<2);
// the cars as each year lays them out (the numbers from g_life.js and g4_now.js; any spread will do)
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, R1=(a,b)=>a+(b-a)*rnd(), PICK=a=>a[Math.floor(rnd()*a.length)];
const AV=[MAP.PACIFIC,MAP.ATLANTIC,MAP.ATLANTIC,MAP.ARCTIC];
assert(/i<46;i\+\+/.test(life) && /i<56;i\+\+/.test(now) && /sideCars\(16,/.test(life) && /sideCars\(20,/.test(now),'the number of cars has changed: change it here too');
const years={old(){ const cars=[]; for(let i=0;i<46;i++){ const av=PICK(AV), dir=rnd()<.5?1:-1; cars.push({av,off:av===MAP.ATLANTIC?50:26,x0:R1(MAP.X0+1000,MAP.INLET_X-3000),L:R1(1400,4200),sp:R1(40,70),ph:rnd(),dir}); } cars.push(...sideCars(16,[1],38,56,18)); cars.forEach((c,i)=>{ c.i=i; driveStart(c,40); });
    const tr=[{ph:0},{ph:.5},{ph:.27},{ph:.77}].map((t,i)=>({...t,av:MAP.ATLANTIC,off:19,dir:1,L:MAP.INLET_X-MAP.X0-2200,x0:MAP.X0+1300,sp:55,i})); tr.forEach(t=>driveStart(t,118)); return [cars,tr]; },
  late(){ const cars=[]; for(let i=0;i<56;i++){ const av=PICK(AV), dir=rnd()<.5?1:-1; cars.push({av,off:rnd()<.5?18:48,x0:R1(MAP.X0+1000,MAP.INLET_X-3000),L:R1(1400,4200),sp:R1(50,85),ph:rnd(),dir}); } cars.push(...sideCars(20,[1],44,64,19)); cars.forEach((c,i)=>{ c.i=i; driveStart(c,52); });
    const j=[]; for(let i=0;i<10;i++) j.push({av:MAP.PACIFIC,off:46,x0:MAP.X0+1400,L:MAP.INLET_X-MAP.X0-2400,sp:R1(55,72),ph:i/10,dir:i%2?1:-1,i:100+i}); j.forEach(c=>driveStart(c,62)); return [cars,j]; }};
const seen={}, half=c=>c.len, NM={old:40,late:52};
for(const y in years){ const sets=years[y](), all=sets.flat(), S=seen[y]={ran:0,passes:0,touch:0,pairs:0,still:0,far:new Map(all.map(c=>[c,0])),jump:0,wait:0,n:0,signs:0,rolled:0,cross:0}, dt=1/20; late=y==='late';
  for(let k=0;k<20*60*20;k++){ const t=k*dt, was=all.map(c=>[c.px,c.pz,c.hd,c.vert?c.pz:c.px]); drive(sets,dt,t);
    all.forEach((c,i)=>{ if(!k) return; const p=c.vert?c.pz:c.px, [ox,oz,oh,op]=was[i]; S.far.set(c,S.far.get(c)+Math.abs(p-op)); S.jump=Math.max(S.jump,Math.abs(p-op)); S.n++; S.wait+=c.v<1; if(oh!==c.hd) return;
      // the front of the car over the line: was it the avenue's turn, or had it only just changed?
      const W2=c.vert?MAP.AVE_W/2:42, f0=op+c.hd*c.len, f1=p+c.hd*c.len, lines=c.vert?[MAP.ATLANTIC,MAP.ARCTIC]:[Math.round((f1+c.hd*W2)/MAP.STREET)*MAP.STREET];
      if(c.v<1) c.stood=t;
      for(const X of lines){ const L=X-c.hd*W2; if((L-f0)*c.hd>0 && (L-f1)*c.hd<=0 && (c.vert || (X>MAP.X0+900 && X<MAP.INLET_X-200))){ if(!SIG.at(c.vert?X:c.av,c.vert?c.av:X)){ if(c.vert){ S.signs++; if(!(t-c.stood<4)) S.rolled++; } continue; } S.passes++; const go=u=>(c.vert?SIG.str(X,u,c.av):SIG.ave(c.av,u,X))===0; if(!go(t) && !go(t-2)) S.ran++; } } });
    if(k%5===0 && t>40) for(const a of all) if(a.vert) for(const b of all) if(!b.vert && Math.abs(a.px-b.px)<b.len+16 && Math.abs(a.pz-b.pz)<a.len+16) S.cross++;
    if(k%10===0 && t>40) for(let i=0;i<all.length;i++) for(let j=i+1;j<all.length;j++){ const a=all[i], b=all[j]; if(a.av!==b.av || !!a.vert!==!!b.vert || a.hd!==b.hd || Math.abs(a.off-b.off)>20) continue; const d=Math.abs((a.vert?a.pz:a.px)-(b.vert?b.pz:b.px)); if(d<700) S.pairs++; if(d<a.len+b.len-2) S.touch++; } }
  S.least=Math.min(...[...S.far].map(([c,v])=>v/(20*60*c.sp))); }
console.log(JSON.stringify(Object.fromEntries(Object.entries(seen).map(([k,s])=>[k,{passes:s.passes,ran:s.ran,touch:+(s.touch/s.pairs).toFixed(4),slowest:+s.least.toFixed(2),waiting:+(s.wait/s.n).toFixed(2),jump:+s.jump.toFixed(1),signs:s.signs,rolled:s.rolled,cross:s.cross}]))));
rule('Cars cross on the go: of a thousand crossings, fewer than five are later than two seconds after the light has changed (it is amber for three and a half, and the line is well back).',Object.values(seen).every(s=>s.passes>1500 && s.ran/s.passes<.005));
rule('Cars in one lane keep behind each other: they touch in under 1 look in 50, where one turns round into the lane.',Object.values(seen).every(s=>s.touch/s.pairs<.02));
rule('Whoever comes to a stop sign stops, and goes over when the avenue is clear: no two cars are ever in one place on a crossing.',Object.values(seen).every(s=>s.signs>100 && s.rolled===0 && s.cross===0));
rule('Nobody is stuck: in twenty minutes every car covers at least a fifth of the way it could.',Object.values(seen).every(s=>s.least>.2));
rule('No car leaps: it never moves further in a step than its pace allows.',Object.values(seen).every(s=>s.jump<6));
// the engine comes through
{ const sets=years.old(), all=sets.flat(); for(let k=0;k<20*60;k++) drive(sets,.05,k*.05); W.fire={on:true,x:-3000,dir:1}; let near=1e9, moved=0; for(let k=0;k<20*30;k++){ W.fire.x+=150*.05; drive(sets,.05,60+k*.05); if(k>100) for(const c of all) if(c.av===MAP.PACIFIC && !c.vert && Math.abs(c.px-W.fire.x)<90 && c.off===26){ const z=Math.abs(c.pz-(MAP.PACIFIC+20)); near=Math.min(near,z); if(c.v>1) moved++; } } W.fire.on=false;
  rule('When the fire engine comes, what is beside it stands at the kerb and out of its way.',near>28 && moved===0); }
// somebody in the road before a car
{ const sets=years.late(), all=sets.flat(); for(let k=0;k<20*60;k++) drive(sets,.05,k*.05); let t=60, asked=0, hit=0, stood=0, on=0;
  for(const c of [...all,...all,...all,...all]){ if(asked>9) break; if(c.vert || c.v<20) continue; const D=c.hd, x=c.px+D*(c.len+70), z=c.pz+6; if(Math.abs(x-MAP.STREET*Math.round(x/MAP.STREET))<135 || Math.abs(x)>6000) continue; asked++; W.inRoad=[{x,z,vx:0,vz:0}]; let least=1e9; const hd=c.hd;
    for(let k=0;k<20*8;k++){ t+=.05; drive(sets,.05,t); if(c.hd===hd) least=Math.min(least,(x-c.px)*D-c.len); } if(least<4) hit++; if(c.v<1) stood++; W.inRoad=[]; const p=c.px; for(let k=0;k<20*25;k++){ t+=.05; drive(sets,.05,t); } if(Math.abs(c.px-p)>40 || c.v>20) on++; }
  rule('A car stops for whoever is in the road before it, short of them, and goes on when they are over.',asked>5 && hit===0 && stood===asked && on===asked); }
if(process.argv.includes('--rules')) console.log(rules.map((r,i)=>(i+1)+'. '+r).join('\n'));
console.log(rules.length+' rules of the corners hold (the lights, the cars that mind them, the towers, the fire engine).');
