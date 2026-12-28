// Every line a grown person says to a bird, or of one, as it happens (g_mind.js), as takes to record: node mind-lines.mjs [> want.json]
// A line written for one of the nine natures is recorded by the voices that nature has (g_casting.js: a man's and a woman's of one
// bank, and of the locals); a line anyone may say is recorded by all eight. What a child says is only read, and so is a line with
// somebody's name or the thing in hand in it ({pal}, {thing}, {food}). With them go the words of a few who had no voice: the
// pigeons for hire at the coop, and the revenue man.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const read=f=>readFileSync(new URL(f,import.meta.url),'utf8');
const ABC=[['pier0','pier1'],['pier2','pier3'],['pier4','pier5']], LOCAL=['local_m','local_f'], FAMILY=[0,0,2,2,1,1,0,2,0,1];
export function tables(){ const s=read('g_mind.js'), a=s.indexOf('  const L={\n    1:'), b=s.indexOf('\n',s.indexOf('  const PUFF=')), back=/\n  const BACK=\{[\s\S]*?\n[^\n]*\};/.exec(s);
  if(a<0||b<0) throw Error('the words were not found in g_mind.js');
  return vm.runInNewContext(s.slice(a,b)+(back && (back.index<a||back.index>b) ? back[0] : '')+'\n({L,GEN,PR,GIFT,PAY,CAUGHT,CAUGHT_NONE,PUFF,BACK:typeof BACK==="undefined"?{}:BACK})'); }
export function mindLines(){
  const T=tables(), out=new Map(), add=(e,raw)=>{ const i=raw.indexOf('|'), tg=i<0?[]:raw.slice(0,i).split(','), s=i<0?raw:raw.slice(i+1), own=tg.find(t=>/^e\d$/.test(t)); if(own) e=+own[1];
    if(tg.includes('k') || /\{(pal|thing|food|marvel|price)\}/.test(s) || !/[a-z]{2}/i.test(s)) return;
    for(const g of /\{(bird|Bird|acc)\}/.test(s) ? [1,0] : [1]){ const t=s.replace(/\{bird\}/g,g?'gull':'crow').replace(/\{Bird\}/g,g?'Gull':'Crow').replace(/\{acc\}/g,g?'sunglasses':'a scarf');
      for(const b of [...(e ? ABC[FAMILY[e]] : ABC.flat()),...LOCAL]) out.set(b+'|'+t,{bank:b,text:t,how:'call'}); } };
  for(const e in T.L) for(const k in T.L[e]) for(const s of T.L[e][k]) add(+e,s);
  for(const e in T.BACK) for(const k in T.BACK[e]) for(const s of [].concat(T.BACK[e][k])) add(+e,s);
  for(const P of [T.GEN,T.PR]) for(const k in P) for(const s of P[k]) add(0,s);
  for(const A of [T.GIFT,T.PAY,T.CAUGHT,T.CAUGHT_NONE,T.PUFF]) for(const s of A) add(0,s);
  // (what they say when a bird bounces off them, or hits a wall in front of them)
  { const B=vm.runInNewContext(read('g_events_lines.js')+'\n;[BONK,SAWIT,...Object.values(SLAM)]'); for(const W of B) for(const e in W) if(e!=='k') for(const s of W[e]) add(+e,s); }
  const quoted=t=>[...t.matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).filter(t=>/[a-z] .*[.!?]$/.test(t));
  for(const row of read('g9e_trade.js').split('\n')){ for(const m of row.matchAll(/coopSay\(((?:[^()]|\([^()]*\))*)\)/g)) for(const s of quoted(m[1])) out.set('crew|'+s,{bank:'crew',text:s,how:'call'});
    if(row.includes("'snoop')")) for(const s of quoted(row.slice(0,row.indexOf("'snoop')")))) out.set('agent|'+s,{bank:'agent',text:s,how:'call'}); }
  for(const s of quoted(read('g_drives.js').split('\n').find(l=>l.includes('Finders keepers, bird.')))) for(const b of [...ABC.flat(),...LOCAL]) out.set(b+'|'+s,{bank:b,text:s,how:'call'});
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=mindLines(); console.log(JSON.stringify(L)); const T=JSON.parse(read('../../ac-voices/cast-v2.json')); console.error(L.length+' takes, '+L.filter(l=>!(T[l.bank]||{})[l.text]).length+' of them not recorded'); }
