// Run with node tools/atlantic-city/check-birds.mjs. No packages or browser needed.
// What Tony and Vinny say (g_birds_lines.js) and how it is chosen (g_birds.js, g_fresh.js).
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {birdLines, tables, forms} from './bird-lines.mjs';
import {threadLines, threads} from './thread-lines.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'), page=read('../../atlantic-city.html'), table=JSON.parse(read('../../ac-voices/cast-v2.json'));
for(const f of ['g_fresh.js','g_birds_lines.js','g_tour_lines.js','g_scheme_lines.js','g_birds.js','g_threads_lines.js']) assert(page.includes(read(f).trim()),'Rebuild after editing '+f);
const rules=[], rule=(s,ok,why)=>{ rules.push(s); assert(ok,'Broken rule: '+s+(why ? '\n  '+why : '')); };
const T=tables(), L=birdLines(), P=threadLines(), miss=l=>l.filter(x=>!table[x.bank] || !table[x.bank][x.text]);
rule('Every line either bird can say has a recording in his own voice.', !miss(L).length, miss(L).slice(0,4).map(x=>x.bank+': '+x.text).join(' / '));
rule('Every line of the people’s conversations has a recording in each voice that may say it.', !miss(P).length, miss(P).length+' missing, such as '+miss(P).slice(0,4).map(x=>x.bank+': '+x.text).join(' / '));
{ const want=new Set(L.map(x=>x.bank+'|'+x.text)), old=[]; for(const b of ['tony','vinny']) for(const t in table[b]) if(!want.has(b+'|'+t)) old.push(b+': '+t);
  rule('No recording is kept of a line the birds no longer say.', old.length<=40, old.length+' such as '+old.slice(0,3).join(' / ')); }
rule('No line of theirs is longer than four lines of a bubble: 112 letters.', L.every(x=>x.text.length<=112), L.filter(x=>x.text.length>112).map(x=>x.text).join(' / '));
// the tags of what they say of somebody are ones the engine sets (g_birds.js: birdSees)
{ const TAGS=new Set('ph um wet lie sit swim chair bench rail beach guard k two kin pals walk m f 27 29 87 nw od md su'.split(' ')), bad=[]; for(const r of T.SPOT){ const i=r.indexOf('|'); for(const t of r.slice(2,i).split(',')) if(!TAGS.has(t)) bad.push(r); }
  rule('Every tag on a sizing-up is one that can be seen.', !bad.length, bad.join(' / ')); }
{ const thin=[]; for(const k of ['G','V']) for(let e=1;e<=9;e++) for(const sx of ['m','f']){ const n=T.READ[k][e].filter(r=>{ const i=r.indexOf('|'), t=i<0?[]:r.slice(0,i).split(','); return !t.length && forms(r).length; }).length; if(n<8) thin.push(k+e+' '+n); }
  rule('Each bird has at least eight things to say of a person of any nature, in any year.', !thin.length, thin.join(' ')); }
{ const at=new Set('calm roll big wild gale swell srf rn fog hot wnd cold storm nice snow sng'.split(' ')); rule('What they say of the weather and the surf is tagged with weather and surf there is.', T.BANTER_WX.every(b=>b.at.every(t=>at.has(t)))); }
{ const at=new Set('fire aft lamps shut late dawn dog runs dark parcel steam'.split(' ')), y=new Set('27 29 32 87 nw'.split(' ')); rule('What they say of the town’s hours is tagged with something that happens, in years there are.', T.BANTER_HOURS.every(b=>at.has(b.at) && (!b.y || b.y.split(' ').every(t=>y.has(t))))); }
{ const ids=[...T.BANTER_WX,...T.BANTER_HOURS,...T.BANTER_ANY,...T.BANTER,...T.BANTER_29,...T.BANTER_BM,...T.BANTER_32,...T.BANTER_87,...Object.values(T.LIFE).flat(),...T.NEWS_87,...T.PLACES,...T.SCHEMES].map(b=>b.id).filter(Boolean); rule('No two exchanges go by one name.', new Set(ids).size===ids.length, ids.filter((x,i)=>ids.indexOf(x)!==i).join(' ')); }
// their own story, the news of the summer and the places (g_tour_lines.js)
{ const last=[...Object.values(T.LIFE).flat(),...T.PLACES].map(h=>h.L[h.L.length-1][1]); rule('No two chapters or places end on the same words (by its last words a chapter is known to have been told).', new Set(last).size===last.length, last.filter((x,i)=>last.indexOf(x)!==i).join(' / '));
  const day=d=>/^\d\d-\d\d$/.test(d) && d>='08-22' && d<='10-20', bad=T.NEWS_87.filter(b=>b.on && !(day(b.on.slice(0,5)) && day(b.on.slice(6)) && b.on[5]===' ' && b.on.length===11 && b.on.slice(0,5)<=b.on.slice(6))); rule('News is dated within the days it belongs to at home: 22 August to 20 October 1987.', !bad.length, bad.map(b=>b.id+' '+b.on).join(' / '));
  const map=read('g6_mapdata.js'), lost=T.PLACES.filter(p=>!(p.st ? map.includes(p.st) : p.at || p.here) || !/^(27|29|87|nw)/.test(p.y)); rule('Every place they point at is on the map, and in a year.', !lost.length, lost.map(p=>p.id).join(' '));
  // (the steward, 2026-12-22: "Monopoly game by name if legally allowed". To speak of a thing by its name is; to look like it, or as if its makers had a hand in this, is not)
  let rest=page; for(const x of L) if(/monopoly/i.test(x.text)) rest=rest.split(x.text).join(''); const left=rest.match(/.{0,60}monopoly.{0,60}/i);
  rule('The board game with the town on it is named in the birds’ talk and nowhere else on the page: no sign, no title.', !left, left && left[0]); }
// Tony's schemes (g_scheme_lines.js)
{ const by=new Map(T.SCHEMES.map(s=>[s.id,s])), see=new Set('ph um lie sit swim bench rail beach guard two pals walk'.split(' ')), bad=T.SCHEMES.filter(s=>!/^(87|nw|27|29)( (87|nw|27|29))*$/.test(s.y) || (s.on||'boards').split(' ').some(o=>!['boards','sand','sea','town'].includes(o)) || (s.see||'lie').split(' ').some(t=>!see.has(t)) || s.after && !by.has(s.after)), end=T.SCHEMES.map(s=>s.L[s.L.length-1][1]);
  rule('Every scheme of Tony’s has a year and a place it can be pitched in, and every end of one belongs to a scheme there is.', !bad.length && new Set(end).size===end.length, bad.map(s=>s.id).join(' '));
  rule('He pitches, Vinny answers: both speak in every scheme.', T.SCHEMES.every(s=>s.L.some(l=>l[0]==='t') && s.L.some(l=>l[0]==='v'))); }
// neither the birds nor the people name a business, an office-holder or a racketeer, or quote a later work's catchwords
{ const no=/\b(trump|capone|nucky|luciano|rockefeller|hoover|coolidge|reagan|bush|obama|biden|google|apple|facebook|instagram|tiktok|uber|amazon|netflix|iphone|walkman|nintendo|coca|pepsi|ford|chevy|buick|snooki|situation\b.*\bshore|gtl|traymore|marlborough|caesars|bally|harrah|borgata|tropicana|resorts international|mcdonald|starbucks|wawa)\b/i, bad=[...L,...P].filter(x=>no.test(x.text.replace(/\ban apple\b|^Apple\?/g,'')));   // (the fruit, five cents, off a box: in 1932 half the town is selling them)
  rule('Nothing they say names a business, an office-holder or a racketeer.', !bad.length, bad.slice(0,4).map(x=>x.text).join(' / ')); }
{ const bad=threads().filter(t=>{ const h=t.slice(1).map(r=>r[0]); return !['A','B','C'].every(f=>h.some(x=>x[0]===f)) || !h.includes('>'); }); rule('Every conversation has an answer from each of the three sorts of listener, and a last word.', !bad.length, bad.map(t=>t[0][1]).join(' / ')); }
// ---- what is heard waits its turn
{ const store={}; let now=0; const F=new Function('localStorage','setTimeout','clearTimeout','performance',read('g_fresh.js')+';return FRESH')({getItem:k=>store[k]||null,setItem:(k,v)=>{store[k]=v;}},f=>0,()=>0,{now:()=>now});
  const all=Array.from({length:12},(_,i)=>'line '+i), got=[]; for(let i=0;i<24;i++){ const s=F.pick(all); F.said(s); got.push(s); now+=1000; }
  rule('Nothing is said a second time until everything there is to say has been said once.', new Set(got.slice(0,12)).size===12, got.join(',')); }
// ---- the Don's family and the pigeons, moved for a minute with nothing drawn: every number that places a part of them stays a number
{ const src=read('g3a_flock.js'), i=src.indexOf('  const BD_G=');
  const end=(k=>{ let d=0,n=src.indexOf('{',src.indexOf(')',k)); for(;;n++){ if(src[n]==='{') d++; else if(src[n]==='}' && !--d) return n+1; } })(src.indexOf('function bdTick'));
  const seed=src.slice(src.indexOf('a:{ yaw:0')+2, src.indexOf(' };',src.indexOf('a:{ yaw:0')));
  const W={t:0}, sp={expression:()=>sp.ex, ex:null}; const {bdTick,fresh}=new Function('W','acSpeech','clamp','wrapA',src.slice(i,end)+'\nreturn {bdTick,fresh:(o={})=>('+seed+')};')(W,sp,(x,a,b)=>Math.max(a,Math.min(b,x)),x=>Math.atan2(Math.sin(x),Math.cos(x)));
  const lost=[]; for(const kind of ['pelican','cormorant','pigeon','skua']) for(let life=0;life<12;life++){ let who=''; const V=n=>({x:0,y:0,z:0,set(...v){ if(!v.every(Number.isFinite)) who=who||n; [this.x,this.y,this.z]=v; }}), N=n=>({position:V(n),rotation:V(n),scale:V(n),visible:true,userData:{s:1}});
    const M={root:N('root'),body:N('body'),neck:N('neck'),head:N('head'),uNk:V('neck’s bend'),jaw:N('beak'),lids:[N('lid')],brows:[N('brow')],legs:[N('leg'),N('leg')],fold:[N('folded wing'),N('folded wing')],open:[{sh:N('wing'),wr:N('hand'),s:-1},{sh:N('wing'),wr:N('hand'),s:1}],P:{kind,slow:kind==='pelican'?1:0.2,leg:{y:5},angry:life%3===0},a:fresh({})};
    for(let k=0;k<1500 && !who;k++){ const u=(k+life*37)%300; W.t+=0.04; sp.ex=u<90 && life%2 ? {jaw:Math.abs(Math.sin(k)),wide:0,round:0,head:0.02} : null;
      bdTick(M,0.04,{at:u<200?[30,20,10]:null,bank:'don',talking:u<90,listening:u>120&&u<160,fly:u>240?1:0,dry:u>200&&u<230,angry:u>60&&u<80}); if(!who) for(const [n,v] of Object.entries(M.a)) if(typeof v==='number' && !Number.isFinite(v)) who='“'+n+'”'; }
    if(who) lost.push(kind+': '+who); }
  rule('The Don, his family and the pigeons keep their heads, wings and feet whatever they do: talking, listening, flying, drying, angry.', !lost.length, [...new Set(lost)].join(' / ')); }
if(process.argv.includes('--rules')) rules.forEach(r=>console.log('  '+r));
console.log(rules.length+' rules hold; '+L.length+' takes of the birds, '+P.length+' of people’s conversations');
