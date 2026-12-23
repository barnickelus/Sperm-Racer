// Every line of the town's own talk (g_town_lines.js), as takes to record: node town-lines.mjs [> want.json]
// A telling, a reply, a word at the water's edge: each is recorded by a man and a woman of one of the three banks of voices, the
// banks in turn, so that of any three lines each person has one in their own voice. The answer in a talk of two, and what is
// said to a bird that is known again, may fall to anyone and is recorded in every bank. With them go the passing remarks of 1929,
// 1932, 1987 and today (LINES_29, LINES_BM, LINES_29F, LINES_32, LINES_87 and LINES_NOW) and the words that point somewhere (peopleHint). Sung lines are only read (nobody here
// can sing), and so is what a child says; the boy who sells the papers has a voice of his own.
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import {fileURLToPath} from 'node:url';
const ABC=[['pier0','pier1'],['pier2','pier3'],['pier4','pier5']], LOCAL=['local_m','local_f'], FAMILY=[0,0,2,2,1,1,0,2,0,1];
export function tables(){ return vm.runInNewContext('const prep=a=>a;\n'+readFileSync(new URL('g_town_lines.js',import.meta.url),'utf8')+'\n({TOWN_NEWS,TOWN_SRC,TOWN_L,TOWN_MEET,TOWN_TOPICS})'); }
const src=f=>readFileSync(new URL(f,import.meta.url),'utf8');
// a table of lines written in one of the game's sources, by its name; and the lines written out in one of its functions
// (before the crash of 1929 the crowd says 1927's lines and some more: those tables are made in g4e_32.js out of the others, and what 1927 has had recorded elsewhere is left out here)
const made=name=>{ const s=src('g4e_32.js'), a=s.indexOf('  const '+name+'='), b=s.indexOf('return o; })();',a), old=pools('g_life.js','LINES'), all=vm.runInNewContext(s.slice(a,b)+'return o; })(); '+name,{LINES:old, LINES_29:pools('g4c_29.js','LINES_29')}), o={};
  for(const k in all) o[k]=all[k]; return o; };
export function pools(file,name){ if(name==='LINES_BM' || name==='LINES_29F') return made(name); const s=src(file), a=s.indexOf('const '+name+'={'), b=s.indexOf(' };\n',a); if(a<0||b<0) throw Error(name+' was not found in '+file); return vm.runInNewContext('('+s.slice(a+7+name.length,b+2)+')'); }
export function inside(file,name){ const s=src(file), a=s.indexOf('function '+name+'('), b=s.indexOf('return L',a); if(a<0||b<0) throw Error(name+' was not found in '+file);
  return [...s.slice(a,b).matchAll(/'((?:[^'\\]|\\.)*)'/g)].map(m=>m[1]).filter(t=>/ .* /.test(t)); }
export const LINES=[['g4c_29.js','LINES_29'],['g4e_32.js','LINES_32'],['g4b_87.js','LINES_87'],['g4_now.js','LINES_NOW'],['g4e_32.js','LINES_BM'],['g4e_32.js','LINES_29F']], HINTS=[['g4c_29.js','hints29'],['g4e_32.js','hints32'],['g4e_32.js','hintsBm'],['g4b_87.js','hints87'],['g7_tales.js','peopleHint']];
export const fill=(s,src,gull)=>s.replace(/^\*/,'').replace('{src}',src||'').replace(/\{bird\}/g,gull?'gull':'crow').replace('{acc}',gull?'sunglasses':'a scarf').replace('{big}',gull?'great white':'great black');
export function townLines(){
  const T=tables(), out=new Map(), add=(banks,text,how)=>{ if(text.charAt(0)==='♪') return; for(const bank of banks) out.set(bank+'|'+text,{bank,text,how}); };
  const pool=(L,how,forms)=>L.forEach((s,i)=>{ for(const f of forms ? forms(s) : [s]) add(ABC[i%3],f,how); });
  for(const e in T.TOWN_NEWS) for(const I of T.TOWN_NEWS[e]){ const src=(T.TOWN_SRC[I.src]||T.TOWN_SRC.paper)[e]||'the paper';
    I.say.forEach(t=>pool(t,'news',s=>[fill(s,src)])); pool(I.re||[],'thread'); for(const s of I.cry||[]) add(['boy'],s,'cry'); }
  const srcs=new Set(); for(const e in T.TOWN_NEWS) for(const I of T.TOWN_NEWS[e]) if(I.src!=='word') srcs.add((T.TOWN_SRC[I.src]||T.TOWN_SRC.paper)[e]||'the paper');
  pool(T.TOWN_L.fix,'thread',s=>s.includes('{src}') ? [...srcs].map(x=>fill(s,x)) : [s]);
  for(const e in T.TOWN_L.ask) pool(T.TOWN_L.ask[e],'thread'); pool(T.TOWN_L.hit29,'thread'); pool(T.TOWN_L.hit87,'thread');
  for(const k in T.TOWN_L.rep) T.TOWN_L.rep[k].forEach(t=>pool(t,'news',s=>[fill(s,'',true),fill(s,'',false)]));
  for(const L of [T.TOWN_L.rough.old,T.TOWN_L.rough.md,T.TOWN_L.dusk,T.TOWN_L.rain.old,T.TOWN_L.rain.md,T.TOWN_L.back,T.TOWN_L.umb]) L.forEach((s,i)=>add([...ABC[i%3],LOCAL[i&1]],s,'call'));
  for(const e in T.TOWN_TOPICS) T.TOWN_TOPICS[e].forEach((t,i)=>t.L.forEach((s,k)=>add(k&1 ? ABC.flat() : ABC[i%3],s,'thread')));
  for(const r of T.TOWN_MEET){ const i=r.indexOf('|'), tg=r.slice(0,i).split(','), n=tg.find(t=>/^e\d$/.test(t)); if(!tg.includes('k')) add([...(n ? ABC[FAMILY[+n[1]]] : ABC.flat()),...LOCAL],r.slice(i+1),'back'); }
  for(const [file,name] of LINES){ const P=pools(file,name); for(const k in P) if(k==='news') for(const s of P[k]) add(['boy'],s,'cry'); else P[k].forEach((s,i)=>add([...ABC[i%3],LOCAL[(i/3|0)&1]],s,'call')); }
  for(const [file,name] of HINTS) pool(inside(file,name),'thread');
  return [...out.values()]; }
if(process.argv[1]===fileURLToPath(import.meta.url)){ const L=townLines(); console.log(JSON.stringify(L)); const by={}; for(const l of L) by[l.bank]=(by[l.bank]||0)+1; console.error(L.length+' takes; '+L.reduce((n,l)=>n+l.text.length,0)+' letters; '+JSON.stringify(by)); }
