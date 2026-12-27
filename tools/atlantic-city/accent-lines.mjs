// The accents of the old years: which lines to record in them: node accent-lines.mjs > want.json
// (the steward, 27 December 2026: "With the hierarchy of accents, i would try defer to historical accuracy"; what is known: HISTORY.md, "Who spoke how")
//   posh2, posh3   the learned accent of good schools and the stage, for the few who had it: all that a person of that voice can say in the old years
//   york0, york1   New York's and Newark's everyday talk, phil4, phil5 Philadelphia's and the town's own: what the old years' people say among
//                  themselves and of their own day. What is said in every year (a word to a bird) stays in the plain recording
// Then: python3 pack-scenes.py jobs|pack --want want.json --table cast-old.json (VOICES.md, "Who speaks how in the old years").
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {tables,pools,inside,fill,LINES,HINTS} from './town-lines.mjs';
export const TONGUES={ posh2:['pier2','mid',.22], posh3:['pier3','mid',.22], york0:['pier0','york',0], york1:['pier1','york',0], phil4:['pier4','phila',0], phil5:['pier5','phila',0] };
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'), NEW=/87|now|nw|md|people/i;
export function years(){ const old=new Set(), mod=new Set(), T=tables(), put=(k,s)=>(NEW.test(k)?mod:old).add(s);
  for(const e in T.TOWN_NEWS) for(const I of T.TOWN_NEWS[e]){ const src=(T.TOWN_SRC[I.src]||T.TOWN_SRC.paper)[e]||'the paper'; for(const t of I.say) for(const s of t) put(e,fill(s,src)); for(const s of I.re||[]) put(e,s); }
  for(const e in T.TOWN_TOPICS) for(const t of T.TOWN_TOPICS[e]) for(const s of t.L) put(e,s);
  for(const e in T.TOWN_L.ask) for(const s of T.TOWN_L.ask[e]) put(e,s);
  for(const [f,n] of LINES){ const P=pools(f,n); for(const k in P) for(const s of P[k]) put(n,s); }
  for(const [f,n] of HINTS) for(const s of inside(f,n)) put(n,s);
  for(const row of read('g_scene_lines.js').split('\n')){ const m=/^\s+([^|`/]*)\|(.+)$/.exec(row); if(m) put(m[1].split(',').some(t=>t==='nw'||t==='87'||t==='md') ? 'md' : 'old', m[2].trim()); }
  return {old,mod}; }
export function accentLines(){ const cast=JSON.parse(read('../../ac-voices/cast-v2.json')), {old,mod}=years(), out=[];
  for(const b in TONGUES){ const [from,accent,lean]=TONGUES[b]; for(const text in cast[from]) if(text[0]!=='♪' && (old.has(text) || b.startsWith('posh') && !mod.has(text))) out.push({bank:b,text,accent,lean}); }
  return out; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=accentLines(), by={}; for(const l of L) by[l.bank]=(by[l.bank]||0)+1; console.log(JSON.stringify(L)); console.error(L.length+' takes; '+JSON.stringify(by)); }
