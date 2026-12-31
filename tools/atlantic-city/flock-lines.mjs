// Every line the other birds can say, as takes to record: node flock-lines.mjs [> want.json]
// The Don, Nicky, Sal, Augie and the Captain: what they have in ac-voices/cast-v2.json already, what the story's code gives them
// (g3_mob.js, g9e_trade.js, g_drives.js), and the talk in g_flock_lines.js; and the pigeons of the boards and of the crew.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
export const WHO={don:'don',nicky:'nicky',sal:'sal',augie:'augie',skua:'skuaboss',a:'pgn_a',b:'pgn_b',crew:'crew',t:'tony',v:'vinny'};
export const FAMILY=['don','nicky','sal','augie','skuaboss'];
export function flockTables(){ return vm.runInNewContext(read('g_flock_lines.js')+'\n;({PGN_TALK,LADY_TALK,PGN_UP,PGN_DOWN,FAM_TALK,SKUA_TALK,CREW_TALK})'); }
export function flockLines(){ const T=flockTables(), out=new Map(), add=(bank,text,how)=>{ const k=bank+'|'+text; if(text && !/“$/.test(text) && !out.has(k)) out.set(k,{bank,text,how}); };
  for(const p of [...T.PGN_TALK,...T.LADY_TALK,...T.FAM_TALK]) for(const [w,t] of p.l) add(WHO[w],t,'talk');
  for(const t of [...T.PGN_UP,...T.PGN_DOWN]) for(const b of ['pgn_a','pgn_b']) add(b,t,T.PGN_UP.includes(t)?'up':'talk');
  for(const t of T.SKUA_TALK) add('skuaboss',t,'talk'); for(const t of T.CREW_TALK) add('crew',t,'talk');
  const src=read('g3_mob.js')+read('g9e_trade.js');
  // (a line in a conversation: ['don','...'] or ['don',PICK([...])]; a line called out: sayAt(mobAt.don, '...' or a list of them)
  const str=/'((?:[^'\\]|\\.)*)'/g, all=s=>[...s.matchAll(str)].map(m=>m[1].replace(/\\'/g,"'"));
  for(const m of src.matchAll(/\['(don|nicky|sal|augie|skua)',\s*(?:'((?:[^'\\]|\\.)*)'|(?:PICK|anyOf)\(\[(.*?)\]\)|[^\]]*?\?\s*'((?:[^'\\]|\\.)*)'\s*:\s*'((?:[^'\\]|\\.)*)')/g)) for(const t of [m[2],...(m[3]?all(m[3]):[]),m[4],m[5]]) if(t) add(WHO[m[1]],t,'story');
  for(const m of src.matchAll(/sayAt\((?:mobAt\.(\w+)|at|\(\)=>[^;]*?),\s*(.*?),\s*[\d.]+,\s*'bird',\s*'([\w:]+)'\)/g)){ const w=({'mob:don':'don','mob:nicky':'nicky','mob:sal':'sal','mob:augie':'augie','mob:skua':'skuaboss',skua:'skuaboss',crew:'crew'})[m[3]]; if(w) for(const t of all(m[2])) if(t.length>3 && /[A-Z]/.test(t[0])) add(w,t,'call'); }
  for(const m of src.matchAll(/coopSayAt\(anyOf\(\[(.*?)\]\)/g)) for(const t of all(m[1])) add('crew',t,'call');
  { const T=vm.runInNewContext(read('g_events_lines.js')+'\n;AUG_TALK'); for(const k in T) for(const [w,t] of T[k]) if(w==='augie') add('augie',t,'story'); }   // (his big trunk: g9c_ways)
  const cast=JSON.parse(readFileSync(new URL('../../ac-voices/cast-v2.json',import.meta.url))); for(const b of FAMILY) for(const t in cast[b]||{}) add(b,t,'story');
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=flockLines(); console.log(JSON.stringify(L)); const n={}; for(const l of L) n[l.bank]=(n[l.bank]||0)+1; console.error(L.length+' takes', n); }
