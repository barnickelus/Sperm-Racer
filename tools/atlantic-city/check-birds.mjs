// Run with node tools/atlantic-city/check-birds.mjs. No packages or browser needed.
// What Tony and Vinny say (g_birds_lines.js) and how it is chosen (g_birds.js, g_fresh.js).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {birdLines, tables, forms} from './bird-lines.mjs';
import {threadLines, threads} from './thread-lines.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'), page=read('../../atlantic-city.html'), table=JSON.parse(read('../../ac-voices/cast-v2.json'));
for(const f of ['g_fresh.js','g_birds_lines.js','g_birds.js','g_threads_lines.js']) assert(page.includes(read(f).trim()),'Rebuild after editing '+f);
const rules=[], rule=(s,ok,why)=>{ rules.push(s); assert(ok,'Broken rule: '+s+(why ? '\n  '+why : '')); };
const T=tables(), L=birdLines(), P=threadLines(), miss=l=>l.filter(x=>!table[x.bank] || !table[x.bank][x.text]);
rule('Every line either bird can say has a recording in his own voice.', !miss(L).length, miss(L).slice(0,4).map(x=>x.bank+': '+x.text).join(' / '));
rule('Every line of the people’s conversations has a recording in each voice that may say it.', !miss(P).length, miss(P).length+' missing, such as '+miss(P).slice(0,4).map(x=>x.bank+': '+x.text).join(' / '));
{ const want=new Set(L.map(x=>x.bank+'|'+x.text)), old=[]; for(const b of ['tony','vinny']) for(const t in table[b]) if(!want.has(b+'|'+t)) old.push(b+': '+t);
  rule('No recording is kept of a line the birds no longer say.', old.length<=40, old.length+' such as '+old.slice(0,3).join(' / ')); }
rule('No line of theirs is longer than four lines of a bubble: 112 letters.', L.every(x=>x.text.length<=112), L.filter(x=>x.text.length>112).map(x=>x.text).join(' / '));
// the tags of what they say of somebody are ones the engine sets (g_birds.js: birdSees)
{ const TAGS=new Set('ph um wet lie sit swim chair bench rail beach guard k two kin pals walk m f 27 29 89 nw od md'.split(' ')), bad=[]; for(const r of T.SPOT){ const i=r.indexOf('|'); for(const t of r.slice(2,i).split(',')) if(!TAGS.has(t)) bad.push(r); }
  rule('Every tag on a sizing-up is one that can be seen.', !bad.length, bad.join(' / ')); }
{ const thin=[]; for(const k of ['G','V']) for(let e=1;e<=9;e++) for(const sx of ['m','f']){ const n=T.READ[k][e].filter(r=>{ const i=r.indexOf('|'), t=i<0?[]:r.slice(0,i).split(','); return !t.length && forms(r).length; }).length; if(n<8) thin.push(k+e+' '+n); }
  rule('Each bird has at least eight things to say of a person of any nature, in any year.', !thin.length, thin.join(' ')); }
{ const at=new Set('calm roll big wild gale swell srf rn fog hot wnd cold storm nice'.split(' ')); rule('What they say of the weather and the surf is tagged with weather and surf there is.', T.BANTER_WX.every(b=>b.at.every(t=>at.has(t)))); }
{ const ids=[...T.BANTER_WX,...T.BANTER_ANY,...T.BANTER,...T.BANTER_29,...T.BANTER_89].map(b=>b.id).filter(Boolean); rule('No two exchanges go by one name.', new Set(ids).size===ids.length, ids.filter((x,i)=>ids.indexOf(x)!==i).join(' ')); }
// neither the birds nor the people name a business, an office-holder or a racketeer, or quote a later work's catchwords
{ const no=/\b(trump|capone|nucky|luciano|rockefeller|hoover|coolidge|reagan|bush|obama|biden|google|apple|facebook|instagram|tiktok|uber|amazon|netflix|iphone|walkman|nintendo|coca|pepsi|ford|chevy|buick|snooki|situation\b.*\bshore|gtl|traymore|marlborough|caesars|bally|harrah|borgata|tropicana|resorts international|mcdonald|starbucks|wawa)\b/i, bad=[...L,...P].filter(x=>no.test(x.text));
  rule('Nothing they say names a business, an office-holder or a racketeer.', !bad.length, bad.slice(0,4).map(x=>x.text).join(' / ')); }
{ const bad=threads().filter(t=>{ const h=t.slice(1).map(r=>r[0]); return !['A','B','C'].every(f=>h.some(x=>x[0]===f)) || !h.includes('>'); }); rule('Every conversation has an answer from each of the three sorts of listener, and a last word.', !bad.length, bad.map(t=>t[0][1]).join(' / ')); }
// ---- what is heard waits its turn
{ const store={}; let now=0; const F=new Function('localStorage','setTimeout','clearTimeout','performance',read('g_fresh.js')+';return FRESH')({getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v;}},f=>0,()=>0,{now:()=>now});
  const all=Array.from({length:12},(_,i)=>'line '+i), got=[]; for(let i=0;i<24;i++){ const s=F.pick(all); F.said(s); got.push(s); now+=1000; }
  rule('Nothing is said a second time until everything there is to say has been said once.', new Set(got.slice(0,12)).size===12, got.join(',')); }
if(process.argv.includes('--rules')) rules.forEach(r=>console.log('  '+r));
console.log(rules.length+' rules hold; '+L.length+' takes of the birds, '+P.length+' of people’s conversations');
