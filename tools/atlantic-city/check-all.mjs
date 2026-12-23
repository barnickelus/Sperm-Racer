// One command, one answer: node tools/atlantic-city/check-all.mjs
// Rebuilds the page, runs every check, and ends in a single PASS or FAIL line.
// Add --rules to list each rule of the voice chain as it is checked.
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const here=p=>fileURLToPath(new URL(p,import.meta.url)), failed=[];
function step(name,cmd,args){
  const t=Date.now(), r=spawnSync(cmd,args,{encoding:'utf8',maxBuffer:1<<26});
  const ok=r.status===0, out=(r.stdout||'').trim().split('\n').filter(Boolean);
  console.log((ok?'  ok   ':'  FAIL ')+name.padEnd(22)+String(((Date.now()-t)/1000).toFixed(1)+' s').padStart(7)+'  '+(ok?out.at(-1)||'':''));
  if(ok && process.argv.includes('--rules') && (name==='voices' || name==='air' || name==='noise' || name==='scenes' || name==='town')) for(const line of out.filter(l=>l.startsWith('  '))) console.log('        '+line.trim());
  if(!ok){ failed.push(name); console.log(((r.stderr||'')+(r.stdout||'')).split('\n').filter(l=>/Broken rule|Error|assert|Rebuild|regenerate/.test(l)).slice(0,4).map(l=>'        '+l.trim()).join('\n')); }
}
step('build','python3',[here('build.py')]);
for(const name of ['voices','air','noise','scenes','town','casting','figure','corners','shore','attention','records','birds','know','names'])
  step(name,process.execPath,[here('check-'+name+'.mjs'),...((name==='voices'||name==='air'||name==='noise'||name==='scenes'||name==='town')&&process.argv.includes('--rules')?['--rules']:[])]);
// The built page must carry no test hooks and must keep the map's credit.
const page=readFileSync(here('../../atlantic-city.html'),'utf8');
const named=JSON.parse(readFileSync(here('../../ac-edition.json'),'utf8')).edition, castNow=createHash('sha256').update(readFileSync(here('../../ac-voices/cast-v2.json'))).digest('hex').slice(0,8);
const page_ok=!page.includes('__acw') && page.includes('OpenStreetMap') && page.includes("ACW_EDITION='"+named+"'") && page.includes("ACW_CAST='"+castNow+"'");
console.log((page_ok?'  ok   ':'  FAIL ')+'page'.padEnd(22)+'         no test hooks; map credit present; its edition and its list of voices agree');
if(!page_ok) failed.push('page');
console.log(failed.length ? 'FAIL: '+failed.join(', ') : 'PASS: the page builds and all '+(15)+' checks hold.');
process.exit(failed.length?1:0);
