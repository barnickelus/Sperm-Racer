// Every line of the conversations (g_threads_lines.js), as takes to record: node thread-lines.mjs [> want.json]
// Each is recorded in the bank of voices of the sort of person who says it, once by a man and once by a woman
// (or by one of them only, where the line is tagged m or f). check-scenes.mjs reads the same list.
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
const BANK={A:['pier0','pier1'],B:['pier2','pier3'],C:['pier4','pier5']}, FAMILY={1:'A',6:'A',8:'A',4:'B',5:'B',9:'B',2:'C',3:'C',7:'C'};
export function threads(){ return new Function(readFileSync(new URL('g_threads_lines.js',import.meta.url),'utf8')+';return SC_THREADS')().trim().split(/\n\s*\n/).map(b=>b.split('\n').map(r=>{ const i=r.indexOf('|'); return [r.slice(0,i).trim(), r.slice(i+1).trim()]; })); }
export function threadLines(){ const out=new Map(), fam=t=>BANK[t] ? t : /^e[1-9]$/.test(t) ? FAMILY[t[1]] : null;
  for(const T of threads()){ const own=T[0][0].split(',').map(fam).find(Boolean); if(!own) throw Error('whose is it? '+T[0].join('|'));
    T.forEach(([h,text],k)=>{ const tags=h.replace(/^[>+-]+/,'').replace(/[+-]/,'').split(/[,.]/), f=k===0 || h[0]==='>' ? own : tags.map(fam).find(Boolean); if(!f) throw Error('whose is it? '+h+'|'+text);
      BANK[f].forEach((bank,fem)=>{ if((tags.includes('m') && fem) || (tags.includes('f') && !fem)) return; out.set(bank+'|'+text,{bank,text,how:'thread'}); }); }); }
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=threadLines(); console.log(JSON.stringify(L)); console.error(L.length+' takes; '+L.reduce((n,l)=>n+l.text.length,0)+' letters; longest '+Math.max(...L.map(l=>l.text.length))); }
