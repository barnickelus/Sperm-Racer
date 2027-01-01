// Every line Tony and Vinny can say (g_birds_lines.js, g_events_lines.js, and their part in g_flock_lines.js), as takes to record: node bird-lines.mjs [> want.json]
// A line with {he} or {his} in it is recorded once for a man and once for a woman; the check in check-birds.mjs reads the same list.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
import {flockTables} from './flock-lines.mjs';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
export const PRON=vm.runInNewContext('('+/const PRON=(\{[\s\S]*?\n?\s*\});/.exec(read('g_mind.js'))[1]+')');
export function tables(){
  return vm.runInNewContext('const TL={done:{}}, FRESH={pick:a=>a[0]}, me=()=>({gull:true, r:{x:0,z:0}}), mate=me;\n'+read('g_birds_lines.js')+'\n'+read('g_tour_lines.js')+'\n'+read('g_scheme_lines.js')+'\n'+read('g_events_lines.js')+'\n'+/const SONGS=[\s\S]*?(?=\n  const TONY_SONG)/.exec(read('g_song.js'))[0]+
    '\n;({SONGS,OLD_SONGS,PICKED,SONG_EARLY,SONG_HOME,HUMS,SONG_WORDS,SONG_CUT,HUM_CUT,READ,SPOT,RIPOSTE,LASTWORD,BIRD_SELF,BANTER_WX,BANTER_HOURS,BANTER_ANY,BANTER,BANTER_29,BANTER_BM,BANTER_32,BANTER_87,SWELL,FLIRT,LIFE,NEWS_87,PLACES,SCHEMES,BANTER_TRADE,BIRD_LINES,BIRD_ONE,BIRD_STORY,EVT,FIND,PIPE_SAY,ROAD_SAY,ROOM_SAY,PHONES,MKT_SAY})');
}
// a line as it is said of a man, a woman or a child (null: it cannot be said of them)
export const fill=(s,sx)=>{ let ok=true; const P=PRON[sx]||{}; const t=s.replace(/\{(\w+)\}/g,(w,k)=>P[k]!=null?P[k]:(ok=false,w)); return ok?t:null; };
export function forms(raw){
  const i=raw.indexOf('|'), tags=i<0?[]:raw.slice(0,i).split(','), s=i<0?raw:raw.slice(i+1), only=['m','f','k'].filter(t=>tags.includes(t));
  return [...new Set((only.length?only:['m','f','k']).map(sx=>fill(s,sx)).filter(Boolean))]; }
export function birdLines(){
  const T=tables(), out=new Map(), G='tony', V='vinny', add=(bank,text,how)=>{ const k=bank+'|'+text; if(!out.has(k)) out.set(k,{bank,text,how}); };
  for(const [b,k] of [[G,'G'],[V,'V']]) T.READ[k].forEach((a,e)=>{ if(e) for(const r of a) for(const t of forms(r)) add(b,t,'size'); });
  for(const r of T.SPOT){ const g=r[0]==='g', rest=r.slice(2), i=rest.indexOf('|'); for(const t of forms(rest)) add(g?G:V,t,'size'); if(i<0) throw Error('no tags: '+r); }
  for(const [k,b] of [['g',G],['v',V]]){ for(const t of T.RIPOSTE[k]) add(b,t,'back'); for(const t of T.LASTWORD[k]) add(b,t,'back'); for(const w in T.BIRD_SELF) for(const t of T.BIRD_SELF[w][k]) add(b,t.s||t,'self');
    for(const w in T.BIRD_ONE) for(const t of T.BIRD_ONE[w][k]) add(b,t,'one'); }
  const talk=L=>{ for(const [w,t] of L) add(w==='t'?G:V,t,'talk'); };
  for(const L of [T.BANTER_WX,T.BANTER_HOURS,T.BANTER_ANY,T.BANTER,T.BANTER_29,T.BANTER_BM,T.BANTER_32,T.BANTER_87,...Object.values(T.LIFE),T.NEWS_87,T.PLACES,T.SCHEMES]) for(const b of L) talk(b.L);
  for(const b of T.BANTER_TRADE) talk(b.L);
  for(const w of ['t','v']) for(const e of T.FLIRT[w]) talk(e);
  for(const l of Object.values(T.SWELL)) for(const b of l) for(const [w,t,put] of b.L) add(w==='t'?G:V, t, put?'swell':'talk');   // (putting on airs)
  for(const t of [...T.SONGS.flat(),...T.OLD_SONGS.flat(),...T.HUMS]) add(G,t,'talk'); for(const L of [...T.PICKED,...T.SONG_EARLY,...T.SONG_HOME,...T.SONG_WORDS.flat(),...T.SONG_CUT,...T.HUM_CUT]) talk(L);   // (what he sings, and what Vinny says to it: g_song.js)
  for(const k in T.BIRD_LINES) for(const t of T.BIRD_LINES[k]) add(k.endsWith('G')?G:V,t,'one');
  for(const k in T.BIRD_STORY) T.BIRD_STORY[k].forEach((t,i)=>{ for(const s of [].concat(t)) add(i?V:G,s,'talk'); });
  // what is set off by something happening, and the finding out of each year (g_events_lines.js)
  for(const k in T.EVT) for(const w in T.EVT[k]) for(const e of k==='sight' ? [T.EVT.sight[w]] : T.EVT[k][w]) talk(e.L||e);
  for(const y in T.FIND){ const F=T.FIND[y]; for(const L of [F.first,F.read,...F.after.map(L=>L.L||L),...F.clues.map(c=>c.L)]) talk(L); }
  for(const k in T.ROAD_SAY) for(const L of Array.isArray(T.ROAD_SAY[k][0][0]) ? T.ROAD_SAY[k] : [T.ROAD_SAY[k]]) talk(L);
  for(const L of T.PHONES) talk(L);
  for(const k in T.ROOM_SAY) talk(Object.values(T.ROOM_SAY[k]));
  for(const y in T.PIPE_SAY) for(const [k,b] of [['g',G],['v',V]]) for(const t of T.PIPE_SAY[y][k]) add(b,t,'talk');
  // what they say into the talk of the pigeons and the Don's table (g_flock_lines.js; nine of Tony's lines there had lost their recordings before this list knew of them: 30 December 2026)
  { const F=flockTables(); for(const p of [...F.PGN_TALK,...F.FAM_TALK]) for(const [w,t] of p.l) if(w==='t'||w==='v') add(w==='t'?G:V,t,'talk'); }
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=birdLines(); console.log(JSON.stringify(L,null,0)); console.error(L.length+' takes, '+L.filter(l=>l.bank==='tony').length+' of them Tony’s; '+L.reduce((n,l)=>n+l.text.length,0)+' letters; longest '+Math.max(...L.map(l=>l.text.length))); }
