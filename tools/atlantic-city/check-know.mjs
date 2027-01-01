// Run with node tools/atlantic-city/check-know.mjs. No packages or browser needed.
// Nobody speaks of a thing before it has happened to him (g_know.js). Tony and Vinny: every line that names something they can only
// have learned on the road must be out of reach until they have. The people: nobody knows a year later than his own.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {tables} from './bird-lines.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8'), page=read('../../atlantic-city.html');
for(const f of ['g_know.js','g_birds.js','g_birds_lines.js','g_events_lines.js','g_tour_lines.js','g_scheme_lines.js']) assert(page.includes(read(f).trim()),'Rebuild after editing '+f);
const rules=[], all=process.argv.includes('--all'), rule=(s,ok,why)=>{ rules.push(s); if(all && !ok){ console.log('BROKEN: '+s+'\n  '+why); return; } assert(ok,'Broken rule: '+s+(why ? '\n  '+why : '')); };
const T=tables();

// ---- the birds ----
// what gives a fact away when a bird says it, and the years in which it is only what is in front of him
const TELLS=[
  ['up',/\bthe cold\b|\bcold one\b|2027|twenty twenty|\bthe parkin’ lot\b|\bup the line\b|TV in the PHONE|’bout the phones/i,'nw'],
  ['f27',/’27|1927|nineteen twenty-seven/i,'27'], ['f29',/’29|1929|nineteen twenty-nine/i,'29 bm'], ['f32',/’3[0-9]|193\d|nineteen thirty/i,'32'],
  ['tops',/October twenty-ninth|July eighth|twenty-two years/i,''], ['c87',/\bcrash(ed)?\b|\bnobody crashed\b/i,'nw 27 29 bm 32'],
  ['ry',/\bRay\b(?!mond)/,''], ['dot',/\bDottie\b/,''], ['trunk',/\bAugie’s (big )?trunk\b|\bthe trunk\b/i,''], ['safe',/broker’s safe|\bthe safe’s\b/i,''], ['organ',/big (wooden )?pipe|big whistle/i,''],
  ['fin',/\bFinch\b|\bLeo\b/,''], ['wal',/\bWalter\b/,''], ['mac',/\bMac\b/,''], ['dee',/\bDee\b/,''], ['don',/\bthe Don(’s)?\b|\bSal\b|\bAugie\b|\bNicky\b/,''], ['pawn',/\bpawn lady\b/i,''] ];
const FIELD={ up:{fN:false}, f27:{f27:false}, f29:{f29:false}, f32:{f32:false}, tops:{tops:false}, ry:{ray:false}, dot:{told:false}, trunk:{trunk:false}, safe:{safe:false}, organ:{organ:false},
  fin:{open:false,match:false,note:false,claims:0,held:0}, wal:{w89:0}, mac:{macN:0,macUp:0}, dee:{deeN:0}, don:{don:'new',jobs:0}, pawn:{pawnMet:0,pawnSold:0} };
let seed=7; const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647, coin=()=>rnd()<0.5, n=()=>coin() ? 0 : 1+Math.floor(rnd()*4);
const ERA_OF={now:'nw','1927':'27','1929':'29',bm:'bm','1932':'32','1987':'87'};
function ctx(e, off){ const S={deeds:{swim:coin()}}, c={ now:e==='nw', y87:e==='87', y29:e==='29' || e==='bm', S, lots:n(), held:n(), sold:n(), w89:n(), open:coin(), note:coin(), match:coin(), claims:n(), gate:n(), night:coin(), t:9e9*rnd(), told:coin(), ray:coin(), trunk:coin(), organ:coin(), safe:coin(), tops:coin(), blk:n(), fN:coin(), f27:coin(), f29:coin(), f32:coin(),
    pals:n(), warm:coin(), purse:n()*100, sack:n(), calc:coin(), tr:{sold:n(),riv:n(),path:'alone',heat:n()*20,skuaN:n()}, old:n(), keepN:n(), pawnMet:n(), pawnSold:n(), don:coin() ? 'new' : 'work', jobs:n(), macN:n(), macUp:n(), deeN:n(), sea:coin(), bay:coin(), lucy:coin(), inlet:coin(), high:coin() };
  return Object.assign(c, off ? FIELD[off] : null); }
// (the road goes round one way, so to be in a year is to have been through those before it)
const BEFORE={ '87':'', nw:'dot', '27':'dot up ray ry dump', bm:'dot up ray ry dump f27 trunk', '29':'dot up ray ry dump f27 trunk', '32':'dot up ray ry dump f27 trunk f29 safe c29' };
const SAME={ ry:['ray'], don:['aug'], c87:['tops'], up:['ph'], f32:['shut31'], f27:['shut31'] };
const has=(k,f)=>[f,...(SAME[f]||[])].some(x=>(k||'').split(' ').includes(x)), can=(b,e,off)=>{ if(!b.w) return true; for(let i=0;i<260;i++){ let v=0; try{ v=b.w(ctx(e,off)); }catch(_){ v=1; } if(v>0) return true; } return false; };
const text=L=>L.map(l=>l[1]).join(' / '), bad=[];
function look(name, b, eras){ const s=text(b.L); for(const e of eras) for(const [f,re,here] of TELLS){ if(here.split(' ').includes(e) || BEFORE[e].split(' ').includes(f) || !re.test(s) || has(b.k,f)) continue; if(f==='c87' && /1929|’29/.test(s)) continue;
    if(can(b,e,f==='c87' ? 'tops' : f)) bad.push(name+(b.id ? '/'+b.id : '')+' in '+e+' needs k:'+f+' · '+s.slice(0,110)); } }
const OLD=['27','bm','29','32'];
for(const b of T.BANTER_ANY) look('any',b,['87','nw',...OLD]); for(const b of T.BANTER) look('banter',b,['nw','27']); for(const b of T.BANTER_29) look('29',b,['29']); for(const b of T.BANTER_BM) look('bm',b,['bm']); for(const b of T.BANTER_32) look('32',b,['32']); for(const b of T.BANTER_87) look('87',b,['87']);
for(const b of T.BANTER_WX) look('sky',b,['87','nw',...OLD]); for(const b of T.BANTER_HOURS) look('hours',b,b.y ? b.y.split(' ') : ['87','nw',...OLD]); for(const k in T.LIFE) for(const b of T.LIFE[k]) look('life',b,['87']); for(const b of T.NEWS_87) look('news',b,['87']); for(const b of T.PLACES) look('place',b,b.y.split(' ')); for(const b of T.SCHEMES) look('scheme',b,(b.y||'87 nw 27 29').split(' '));
for(const b of T.BANTER_TRADE) look('trade',b,['27']); for(const y in T.BIRD_SELF) for(const w of ['g','v']) for(const s of T.BIRD_SELF[y][w]) look('self '+y,{L:[[w,s.s||s]], k:s.k}, y==='any' ? ['87','nw',...OLD] : [y==='now' ? 'nw' : y.slice(1)]);
for(const id in T.EVT) for(const w in T.EVT[id]) for(const e of id==='sight' ? [T.EVT.sight[w]] : T.EVT[id][w]) look('event '+id, e.L ? e : {L:e}, (!Array.isArray(e) && e.at||'87 nw 27').split(' ').map(t=>t==='md' ? 'nw' : t==='od' ? '27' : t));
rule('Tony and Vinny name nothing out of another year, and nobody they have not met, before they have learned of it.', !bad.length, [...new Set(bad)].join('\n  '));
{ const K=/const KNOW=\{([\s\S]*?)\};/.exec(read('g_know.js'))[1], F=new Set([...K.matchAll(/\b(\w+):\(\)=>/g)].map(m=>m[1])), un=[]; const see=b=>{ for(const f of (b.k||'').split(' ').filter(Boolean)) if(!F.has(f.replace(/^-/,''))) un.push((b.id||text(b.L).slice(0,40))+': '+f); };
  for(const L of [T.BANTER_ANY,T.BANTER,T.BANTER_29,T.BANTER_BM,T.BANTER_32,T.BANTER_87,T.BANTER_TRADE,T.PLACES,T.SCHEMES,T.NEWS_87,...Object.values(T.LIFE)]) L.forEach(see); for(const y in T.FIND) for(const L of T.FIND[y].after) if(L.k) see(L);
  rule('What a line needs known is a fact there is.', !un.length, un.join(' / ')); }

// ---- the people, each in his own year ----
const YEAR={'27':1927,bm:1929,'29':1929,'32':1932,'87':1987,nw:2027};
const LATER={ '27':/\bthe crash\b|\bDepression\b|\bcasinos?\b(?! royale)|\btelevision\b|\bWorld War (Two|II)\b|\bRepeal\b/i, bm:/\bthe crash\b|\bafter the crash|\bBlack (Thursday|Tuesday)\b|\bDepression\b|\btelevision\b|\bmargin call/i, '29':/\bDepression\b|\bRepeal\b|\bNew Deal\b|\btelevision\b|years more of Prohibition|more years of Prohibition/i,
  '32':/\bNew Deal\b|\bRepeal(ed)?\b|\bWorld War (Two|II)\b|\btelevision\b|\bcasinos?\b/i, '87':/\bthe crash\b(?! of ’?(19)?29)|\bBlack Monday\b|\binternet\b|\bcell ?phones?\b|\bemail\b|\bthe market (fell|crashed)/i, nw:/$^/ };
const stub=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive ? ()=>0 : stub, apply:()=>stub, construct:()=>stub});
const env=vm.createContext(new Proxy({Math,Object,Array,Set,Map,JSON,String,Number,console,RegExp,Date},{has:()=>true,get:(t,k)=>k in t ? t[k] : k===Symbol.unscopables ? undefined : stub,set:(t,k,v)=>(t[k]=v,true)}));
const grab=(f,re)=>{ const s=read(f), m=re.exec(s); assert(m,'not found in '+f+': '+re); let i=m.index+m[0].length-1, d=0, q=null, j=i; for(;;j++){ const c=s[j]; if(q){ if(c==='\\') j++; else if(c===q) q=null; continue; } if(c==="'" || c==='"' || c==='`') q=c; else if(c==='/' && s[j+1]==='/'){ j=s.indexOf('\n',j); } else if(c==='{' || c==='[') d++; else if((c==='}' || c===']') && !--d) break; } return vm.runInContext('('+s.slice(i,j+1)+')',env); };
const words=(v,out=[])=>{ if(typeof v==='string') out.push(v); else if(Array.isArray(v)) v.forEach(x=>words(x,out)); else if(v && typeof v==='object') Object.entries(v).forEach(([k,x])=>{ if(!['id','on','rec','src','at'].includes(k)) words(x,out); }); return out; };
const SAY=[], put=(e,where,L)=>{ for(const s of L) SAY.push([e,where,s]); };
put('27','LINES',words(grab('g_life.js',/const LINES=\{/))); put('29','LINES_29',words(grab('g4c_29.js',/const LINES_29=\{/))); put('32','LINES_32',words(grab('g4e_32.js',/const LINES_32=\{/))); put('87','LINES_87',words(grab('g4b_87.js',/const LINES_87=\{/)));
{ const N=grab('g_town_lines.js',/const TOWN_NEWS=\{/), P=grab('g_town_lines.js',/const TOWN_TOPICS=\{/); for(const [w,X] of [['news',N],['topics',P]]) for(const e in X) for(const y of YEAR[e] ? [e] : ['27','87']) put(y,w,words(X[e])); }
{ const M=T.MKT_SAY; for(const y in M) put(y==='any' ? '27' : ERA_OF[y]||y,'broker '+y,words(M[y])); }
{ const src={ '27':[['g7_tales.js','if(!now){\n      if(!S.open) L.push(','} else {']], bm:[['g4e_32.js','function hintsBm','return L; }'],['g4e_32.js','function macWordsBm','}\n']], '29':[['g4c_29.js','function hints29','return L; }'],['g4c_29.js','function macWords29','\n\n']], '32':[['g4e_32.js','function hints32','return L; }'],['g4e_32.js','function macWords32','\n\n']], '87':[['g4b_87.js','function hints87','return L; }']] };
  for(const e in src) for(const [f,a,z] of src[e]){ const s=read(f), i=s.indexOf(a); assert(i>=0,a+' not in '+f); let j=s.indexOf(z,i+a.length); if(j<0) j=s.length; put(e,a.replace(/\W+/g,' ').trim(),[...s.slice(i,j).matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1])); } }
{ const tag=/^\s*([^|\n]*)\|(.*)$/; for(const f of ['g_scene_lines.js','g_threads_lines.js']) for(const row of read(f).split('\n')){ const m=tag.exec(row.replace(/^\s*[>ABC]\s*\|?/,x=>x.includes('|') ? '' : x)); if(!m) continue; const t=m[1].split(',').map(x=>x.trim()); for(const e of ['27','bm','29','32','87']) if(t.includes(e)) put(e,f.slice(2,-3),[m[2]]); } }
{ const odd=[...new Set(SAY.map(x=>x[0]))].filter(e=>!YEAR[e]); assert(!odd.length,'no year for '+odd.join(' ')); }
const ahead=[]; for(const [e,where,s] of SAY){ const y=YEAR[e]; let m; const re=/\b(1[89]\d\d|20\d\d)\b/g; while((m=re.exec(s))) if(+m[1]>y && s.length>4 && !/\b(till|until|by) 20/.test(s)) ahead.push(e+' '+where+': '+s); const r2=/’(\d\d)\b(?!s? (cents|dollars))/g; while((m=r2.exec(s))) if(1900+ +m[1]>y) ahead.push(e+' '+where+': '+s); if(LATER[e].test(s)) ahead.push(e+' '+where+': '+s); }
rule('Nobody in the town speaks of a year later than his own, or of what it brought.', !ahead.length, [...new Set(ahead)].join('\n  '));
if(process.argv.includes('--rules')) rules.forEach(r=>console.log('  '+r));
console.log(rules.length+' rules hold; '+SAY.length+' lines of the town’s read against their own year');
