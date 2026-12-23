// Run with node tools/atlantic-city/check-shore.mjs. No packages or browser needed.
// The shore's own things (d5_shore.js): where they stand, and that nothing there moves the rest of the town.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'), src=read('d5_shore.js'), head=read('a_head.js'), pier=read('d_piers.js');
assert(read('../../atlantic-city.html').includes(src.trim()),'Rebuild after editing d5_shore.js');
const rules=[], rule=(s,ok,why='')=>{ rules.push(s); assert(ok,'Broken rule: '+s+' '+why); };
const MAP=vm.runInNewContext('('+head.match(/const MAP=(\{[\s\S]*?\});/)[1]+')'), PIERS=vm.runInNewContext(head.match(/const PIERS=(\[[\s\S]*?\]);/)[1]);
const shore=head.match(/const shoreZ=.*/)[0], port=read('g4_now.js').match(/const PORT=(\{[^}]*\})/) || read('a_head.js').match(/PORT=(\{[^}]*\})/);
const S=vm.runInNewContext(shore+src+'\n({RIDES,rideZ,DUNES,THERM,shoreZ})',{MAP,T:{},Math});
const pierAt=x=>PIERS.some(p=>Math.abs(x-p.x)<p.w/2+40);
rule('Nothing here draws from the shuffle that lays out the town, but the riders, who put it back.', !/\b(R1|RI|PICK)\(/.test(src) && (src.match(/\brnd\b/g)||[]).length===3 && /const keep=rnd; rnd=bwRnd\(0x1929B0\);[\s\S]*rnd=keep;/.test(src));
let worst=[0,0], off=[]; for(const r of S.RIDES){ const z=S.rideZ(r); let lo=1e9, hi=-1e9; for(let x=r.x-r.L;x<=r.x+r.L;x+=10){ if(pierAt(x)) off.push(x); const d=S.shoreZ(x)-z; lo=Math.min(lo,d); hi=Math.max(hi,d); } worst=[Math.min(worst[0]||1e9,lo),Math.max(worst[1],hi)]; }
rule('The riders and the pony cart keep to the wet sand, between the water and the boats, and never go under a pier.', !off.length && worst[0]>=10 && worst[1]<64, JSON.stringify(worst)+' '+off.slice(0,3));
rule('Horses are on the beach in fall of 1929 and in no summer (STR-074), and the ropes they would cross are taken in.', /W\.riders=null; if\(!\(Y29\(\) && FALL\(\)\)\) return;/.test(src) && /if\(!OFFS\(\)\) for\(const dx of \[-170,170\]\) lines\.push/.test(pier));
rule('The dunes stand clear of the piers and of the pipe under the boards.', S.DUNES.every(([a,b])=>a>=MAP.BW_X0-1 && b<=MAP.BW_X1 && PIERS.every(p=>b<p.x-p.w/2-40 || a>p.x+p.w/2+40) && (!port || (()=>{ const P=vm.runInNewContext('('+port[1]+')',{MAP}); return P.x<a-60 || P.x>b+60; })())));
rule('The thermometer tells the heat of the real day.', /const F=CAL\.now\.F;/.test(src));
rule('Each thing keeps to its own year.', /if\(NOW\(\)\) return;\n\s*const \{x,z,w,h\}=THERM/.test(src) && /function buildRoofBoard\(\)\{\n\s*if\(!LATER\(\)\) return;/.test(src) && /if\(!TODAY\(\)\) return; W\.dunes/.test(src) && /if\(W\.era!=='1927'\) return;/.test(src) && /W\.crane=null; if\(!Y87\(\)\) return;/.test(src));
if(process.argv.includes('--rules')) console.log(rules.map((r,i)=>(i+1)+'. '+r).join('\n'));
console.log(rules.length+' rules of the shore hold (the thermometer, the riders, the dunes, the lamps, the coach, the crane).');
