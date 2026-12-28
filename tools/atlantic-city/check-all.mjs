// One command, one answer: node tools/atlantic-city/check-all.mjs
// Rebuilds the page, runs every check, and ends in a single PASS or FAIL line.
// Add --rules to list each rule of the voice chain as it is checked.
import {spawn} from 'node:child_process';
import {existsSync,readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const here=p=>fileURLToPath(new URL(p,import.meta.url)), failed=[], LONG=['scenes','birds','voices','attention','figure','corners'];   // (the long ones start first)
// (The page is built first, alone; then the checks, which only read, go three at a time and are told in their own order. One after the other they
//  took 80 seconds. Three, on four processors, so that a check that times something is not crowded.)
const run=(cmd,args)=>new Promise(res=>{ const t=Date.now(), p=spawn(cmd,args); let o='', e=''; p.stdout.on('data',d=>o+=d); p.stderr.on('data',d=>e+=d); p.on('error',x=>e+=x); p.on('close',status=>res({status,stdout:o,stderr:e,ms:Date.now()-t})); });
function tell(name,r){
  const ok=r.status===0, out=r.stdout.trim().split('\n').filter(Boolean);
  console.log((ok?'  ok   ':'  FAIL ')+name.padEnd(22)+String((r.ms/1000).toFixed(1)+' s').padStart(7)+'  '+(ok?out.at(-1)||'':''));
  if(ok && rules && TOLD.includes(name)) for(const line of out.filter(l=>l.startsWith('  '))) console.log('        '+line.trim());
  if(!ok){ failed.push(name); console.log((r.stderr+r.stdout).split('\n').filter(l=>/Broken rule|Error|assert|Rebuild|regenerate/.test(l)).slice(0,4).map(l=>'        '+l.trim()).join('\n')); }
}
const rules=process.argv.includes('--rules'), TOLD=['voices','air','noise','scenes','town'], NAMES=['voices','air','noise','scenes','town','casting','figure','corners','shore','attention','records','birds','know','names','undef','vital'];
tell('build',await run('python3',[here('build.py')]));
{ const got={}, wait=[...NAMES].sort((p,q)=>LONG.indexOf(q)-LONG.indexOf(p)); let told=0; const lane=async()=>{ for(let n; n=wait.shift();){ got[n]=await run(process.execPath,[here('check-'+n+'.mjs'),...(rules&&TOLD.includes(n)?['--rules']:[])]); while(got[NAMES[told]]) tell(NAMES[told],got[NAMES[told++]]); } };
  await Promise.all([lane(),lane(),lane()]); }
// The built page must carry no test hooks and must keep the map's credit.
const page=readFileSync(here('../../atlantic-city.html'),'utf8');
const named=JSON.parse(readFileSync(here('../../ac-edition.json'),'utf8')).edition, castNow=createHash('sha256').update(Buffer.concat(['cast-v2.json','cast-old.json'].map(f=>here('../../ac-voices/'+f)).filter(existsSync).map(f=>readFileSync(f)))).digest('hex').slice(0,8);
const page_ok=!page.includes('__acw') && page.includes('OpenStreetMap') && page.includes("ACW_EDITION='"+named+"'") && page.includes("ACW_CAST='"+castNow+"'");
console.log((page_ok?'  ok   ':'  FAIL ')+'page'.padEnd(22)+'         no test hooks; map credit present; its edition and its list of voices agree');
if(!page_ok) failed.push('page');
console.log(failed.length ? 'FAIL: '+failed.join(', ') : 'PASS: the page builds and all '+(15)+' checks hold.');
process.exit(failed.length?1:0);
