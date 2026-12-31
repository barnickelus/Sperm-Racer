// What the people of the story say, as takes to record: node story-lines.mjs [> want.json]
// Dottie with her bread and Ray with his doors, Mac and Dee on the sand, Miss Wren, the three generations of Finches, the pawnbroker, the guides, the keeper, the desk clerks
// and the revenue man each have a voice of their own (make-voices.py has the blends, g_voice.js which voice is whose in which
// year). The lines are read out of the game's sources, so none is written down twice. A line with a sum of money or a count in
// it is made up in play and is only read.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const src=f=>readFileSync(new URL(f,import.meta.url),'utf8');
function shut(s,i){ const open=s[i], close={'[':']','(':')'}[open]; let d=0, q=null; for(let j=i;j<s.length;j++){ const c=s[j]; if(q){ if(c==='\\') j++; else if(c===q) q=null; } else if(c==="'") q=c; else if(c===open) d++; else if(c===close && --d===0) return j; } throw Error('not closed: '+s.slice(i,i+60)); }
// the whole sentences written out in a piece of source (not the pieces of one put together with +)
const spoken=t=>[...t.matchAll(/'((?:[^'\\]|\\.)*)'/g)].filter(m=>!/\+\s*$/.test(t.slice(0,m.index)) && !/^\s*\+/.test(t.slice(m.index+m[0].length)) && /[.!?”]$/.test(m[1])).map(m=>m[1]);
// where to look: file, from where, to where, who is named there ('' takes every sentence), and whose voice it is
const PLACES=[
  ['g7_tales.js','function macMeet(','return S.macN','mac','dee'], ['g7_tales.js','return S.macN ? [[','function macWord(','mac','mac'],
  ['g7_tales.js','function macWord(','return L; }','mac','dee'], ['g7_tales.js','if(!TL.done.cher)','function macShow(','mac','mac'],
  ['g7_tales.js',"anyOf(['For me? Aren",']) :','','dee'], ['g7_tales.js',"anyOf(['For me? Well",'])','','mac'],
  ['g7_tales.js',"anyOf(['A whole dollar",']) :','','dee'], ['g7_tales.js',"anyOf(['Two bits!",'])','','mac'], ['g7_tales.js','function macAfter(','each frame','mac','mac'],
  ['g4c_29.js','function macWords29(','\n\n','mac','mac'], ['g4e_32.js','function macWordsBm(','\n  function macWords32','mac','mac'], ['g4e_32.js','function macWords32(','S.macUp ?','mac','mac'], ['g4e_32.js','S.macUp ? [[[',': [])','mac','mac'],
  ['g5_time.js','function leoTalk(','function wrenTalk(','leo','finch'], ['g5_time.js','function wrenTalk(','function robinTalk(','wren','wren'], ['g5_time.js','function robinTalk(','function walterTalk(','robin','robin'],
  ['g5_time.js','const WAL_COLD=','function mkSum(','walter','walter'], ['g5_time.js','function guideTick(','const line=L[F.gi','','guide'],
  ['g9_inside.js',"R.npcs=[{ id:'keeper'",'] : [','npc','host'], ['g9_inside.js',"['npc', me().gull ? 'Well, I",'R.ents','npc','keeper'],
  ['g9_inside.js','if(now) return [[','if(CRASH() || Y32())','npc','guide'], ['g9_inside.js',"if(CRASH() || Y32()) return [['npc','Tour",'// the initials','npc','barker'],
  ['g9_inside.js',"['npc', TODAY() ?",'] : [\n','npc','host'], ['g9_inside.js',"['npc','Good afternoon, and welcome to the Sultana",'R.ents','npc','clerk'], ['g9d_marigold.js',"R.npcs=[{ id:'clerk'",'R.ents','npc','clerk'], ['g9h_arcade.js',"R.npcs=[{ id:'change'",': now ? [ [','npc','barker'], ['g9h_arcade.js',': now ? [ [\'npc\',\'We','R.ents','npc','host'],
  ['g9b_pawn.js','function pawnLines(','function pawnWhy(','npc','pawn'], ['g9b_pawn.js','const KEEP_PAWN={','};','','pawn'], ['g9b_pawn.js','function pawnWhy(','function pawnSell(','npc','pawn'], ['g9b_pawn.js',"anyOf(['Pleasure doing",'])','','pawn'],
  ['g9e_trade.js','const PAWN_BUY={','};','','pawn'], ['g3_mob.js',"sayAt(mobAt.agent, 'Hey! My hat!'",'},','','agent'] ];
const EXTRA=[['finch','Psst! You two! The gull and the crow!'],['robin','He never closed your account. 99 years of interest.'],
  ['walter','Walter Finch. Leopold was my father. Mother sold taffy up the boards.'],['walter','Walter Finch. Leopold was my father. He sold you land, once.'],
  ...['One lot','2 lots','3 lots','4 lots'].flatMap(n=>['sixty','fifty-eight','fifty-five'].map(y=>['walter','He kept your deeds in the safe '+y+' years. '+n+' on the Boardwalk, in your names.']))];
export function storyLines(){ const out=new Map(), add=(bank,text)=>{ out.set(bank+'|'+text,{bank,text,how:'thread'}); };
  for(const [file,from,to,who,bank] of PLACES){ if(!bank) continue; const s=src(file), a=s.indexOf(from), b=a<0 ? -1 : s.indexOf(to,a+from.length); if(a<0||b<0) throw Error('not found in '+file+': '+(a<0?from:to)); const t=s.slice(a,b);
    if(!who){ for(const l of spoken(t)) add(bank,l); continue; }
    for(let i=t.indexOf("['"+who+"'"); i>=0; i=t.indexOf("['"+who+"'",i+1)) for(const l of spoken(t.slice(i, shut(t,i)+1))) add(bank,l);
    for(let i=t.indexOf('sayAt(F.at.'+who); i>=0; i=t.indexOf('sayAt(F.at.'+who,i+1)) for(const l of spoken(t.slice(i, shut(t,i+5)+1))) add(bank,l); }
  { const s=src('g5_time.js'); for(const [who,bank] of [['leo','finch'],['robin','robin'],['walter','walter']]) for(let i=s.indexOf('sayAt(F.at.'+who); i>=0; i=s.indexOf('sayAt(F.at.'+who,i+1)) for(const l of spoken(s.slice(i, shut(s,i+5)+1))) add(bank,l); }
  // the bread lady and the doorman; and, of 1987, her two pigeons at the rail and the Deacon (g_events_lines.js)
  { const T=vm.runInNewContext(src('g_events_lines.js')+'\n;ROAD_TALK'), VO={dot:'dot',ray:'ray',ry:'rayb',emil:'emil',cora:'cora',dea:'deacon',pga:'pgn_a',pgb:'pgn_b'};
    const walk=(k,a)=>{ if(typeof a==='string') add(VO[Object.keys(VO).find(w=>k.startsWith(w) && !(w==='ray' && k.startsWith('ry')))],a); else if(Array.isArray(a[0])) for(const b of a) walk(k,b); else if(VO[a[0]]) add(VO[a[0]],a[1]); else if(!['me','mate','do'].includes(a[0])) for(const b of a) walk(k,b); };
    for(const k in T) walk(k,T[k]); }
  // the Crumbs at the price board (g9f_market.js)
  { const T=vm.runInNewContext(src('g_events_lines.js')+'\n;MKT_SAY'); for(const y in T) for(const k in T[y]) for(const t of T[y][k]) add('broker',t); }
  for(const [b,t] of EXTRA) add(b,t);
  for(const t of ['Mother sold taffy up the boards.','He sold you land, once.']) out.delete('walter|'+t);   // (the ends of a line that is recorded whole)
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=storyLines(); console.log(JSON.stringify(L)); const by={}; for(const l of L) by[l.bank]=(by[l.bank]||0)+1; console.error(L.length+' takes; '+JSON.stringify(by)); }
