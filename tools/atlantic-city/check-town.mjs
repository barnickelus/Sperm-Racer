// Run with node tools/atlantic-city/check-town.mjs. No packages or browser needed.
// The town's own life (g_town.js, from the words of g_town_lines.js): news that travels from mouth to mouth, the
// talk of each year, and what people remember of the birds. Each rule is one sentence; a rule that fails prints
// its sentence. List them with --rules.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import vm from 'node:vm';
import {townLines} from './town-lines.mjs';
import {storyLines} from './story-lines.mjs';
const read=path=>readFileSync(new URL(path,import.meta.url)).toString();
const lines=read('g_town_lines.js'), engine=read('g_town.js'), page=read('../../atlantic-city.html');
assert(page.includes(lines.trim()) && page.includes(engine.trim()),'Rebuild after editing g_town.js or g_town_lines.js');
const rules=[];
const report=process.argv.includes('--report');
const rule=(sentence,holds,why)=>{ rules.push(sentence); if(report){ if(!holds) console.log('BROKEN: '+sentence+(why ? '\n  '+why : '')); return; } assert(holds,'Broken rule: '+sentence+(why ? '\n  '+why : '')); };

// ---- the research records the words were written from
const REC={};
for(const f of readdirSync(new URL('research/records/',import.meta.url))) if(f.endsWith('.jsonl'))
  for(const l of read('research/records/'+f).split('\n')) if(l.trim()){ const r=JSON.parse(l); REC[r.id]=r; }

// ---- a stand-in world: only what the news and the memory look at
let seed=11; const rand=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
const store={};
const W={t:0, era:'1929', hour:6, night:0}, WX={rain:0, kind:'clear', gray:0};
const hash=(r,k)=>{ let h=(r.ix*2654435761+k*40503)>>>0; h^=h>>>13; h=Math.imul(h,1274126177)>>>0; return (h>>>8)/16777216; };
const PPL={rec:[]};
const world={ W, WX, PPL, __rand:rand, MAP:{BW_X0:-8900, BW_X1:6500, BW_Z1:300}, clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),
  ERA:()=>W.tag||({'1927':'27','1929':'29','1932':'32','1987':'87',now:'nw'})[W.era], NOW:()=>W.era==='1987'||W.era==='now', Y87:()=>W.era==='1987', TODAY:()=>W.era==='now', Y29:()=>W.era==='1929', Y32:()=>W.era==='1932', CRASH:()=>W.era==='1929' && W.tag!=='bm',
  mh:hash, mindOf:r=>r.mi, scKid:r=>r.kind==='kid', UMB_KINDS:new Set(), localStorage:{getItem:k=>store[k]??null, setItem:(k,v)=>{ store[k]=String(v); }},
  prep:a=>a.map(s=>{ const i=s.indexOf('|'); return {tg:i>=0 ? s.slice(0,i).split(' ') : [], s:i>=0 ? s.slice(i+1) : s}; }) };
const S=vm.runInNewContext('Math.random=__rand;\n'+lines+'\n'+engine+'\n({TOWN_NEWS,TOWN_SRC,TOWN_L,TOWN_MEET,TOWN_TOPICS,NEWS,FOLK,FK,newsOf,newsTick,newsReset,newsTell,newsGive,newsFill,newsTier,newsBird,newsStatus,folkOf,folkMark,folkSave,townCtx,townBias,townTopics})',world);
const ERAS=['27','bm','29','32','87','nw'], YEAR={'27':'1927',bm:'1929','29':'1929','32':'1932','87':'1987',nw:'now'};   // (bm: 1929 before the 24th of October)
let ids=0;
const person=(x,e)=>({ix:++ids, x, z:200, kind:ids&1 ? 'man' : 'woman', where:'bw', gA:true, mi:{e:e||1+ids%9, name:'Al'}});
const town=(era,per)=>{ W.era=YEAR[era]; W.tag=era; PPL.rec=[]; for(let x=-8800;x<6500;x+=220) for(let i=0;i<per;i++) PPL.rec.push(person(x+10+i)); S.newsReset(); return PPL.rec; };
const tick=(n,hour)=>{ for(let i=0;i<n;i++){ W.t+=0.5; if(hour!=null) W.hour=hour; S.newsTick(0.5); } };

// ---- the words
const items=ERAS.flatMap(e=>S.TOWN_NEWS[e].map(I=>({e, I})));
const tellings=items.flatMap(({e,I})=>I.say.flatMap((t,tier)=>t.map(s=>({e, I, tier, s}))));
rule('Every year has its day of news, and every piece has its hour, the way it enters the town, and three tellings: straight, “they say”, and bent.',
  ERAS.every(e=>S.TOWN_NEWS[e].length>=6) && items.every(({I})=>I.id && I.at>=5 && I.at<24 && ['boys','paper','radio','tv','phone','word'].includes(I.src) && (I.src!=='word' || I.x!=null) && I.say.length===3 && I.say.every(t=>t.filter(s=>s.charAt(0)!=='*').length>=2)),
  items.filter(({I})=>!(I.say.length===3 && I.say.every(t=>t.filter(s=>s.charAt(0)!=='*').length>=2))).map(({I})=>I.id).join(' '));
{ const bad=[]; for(const {I} of items){ const ids=String(I.rec||'').match(/\b[A-Z]{3}-\d{3}\b/g)||[]; if(!ids.length && !['bank','snow','heron','dumpster'].includes(I.id)) bad.push(I.id+': none');   /* (the bankers’ meeting was in the game before the database: HISTORY.md; the snow is the almanac's; the Heron and the dumpster are the game's own story) */ for(const id of ids) if(!REC[id]) bad.push(I.id+': '+id); }
  rule('Every piece of news names the research records it was written from, and each of them is in the database.', !bad.length, bad.join(' / ')); }
{ const bad=[]; for(const {e,I,s} of tellings){ const src=(S.TOWN_SRC[I.src]||S.TOWN_SRC.paper)[e]||'the paper', out=S.newsFill(s.replace(/^\*/,''), I, src); if(/[{}]/.test(out) || out.length>90) bad.push(out); }
  for(const k in S.TOWN_L.rep) for(const t of S.TOWN_L.rep[k]) for(const s of t){ const out=S.newsFill(s.replace(/^\*/,''), {gull:true}, null); if(/[{}]/.test(out) || out.length>90) bad.push(out); }
  rule('Every telling comes out a finished sentence, with nothing left blank, and short enough to fit a bubble: at most 90 letters.', !bad.length, bad.slice(0,6).join(' / ')); }
{ const seen=new Set(), twice=[]; for(const {e,I,s} of tellings){ const k=e+'|'+s; if(seen.has(k)) twice.push(s); seen.add(k); }
  rule('No telling stands twice in one year.', !twice.length, twice.join(' / ')); }

// ---- the talk of the year, and what is quoted in it
const topicSrc=lines.slice(lines.indexOf('const TOWN_TOPICS='));
const tl=topicSrc.split('\n').filter(l=>/^\s+(\[|')/.test(l) && !/^\s+(?:'\d\d'|nw|bm):\[/.test(l));
{ const bad=[]; let own=0; for(const l of tl){ const ids=l.match(/\b[A-Z]{3}-\d{3}\b/g); if(!ids){ if(/\(the game's own\)/.test(l)) own++; else bad.push(l.trim().slice(0,60)); } else for(const id of ids) if(!REC[id]) bad.push(id); }
  rule('Every thing people talk of (a picture, a song, a game, a craze) names the research record it came from, and each is in the database; half a dozen small jokes about the winter are the game’s own, and say so.', tl.length>=60 && own<=6 && !bad.length, bad.slice(0,8).join(' / ')); }
{ const norm=s=>s.toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9']+/g,' ').replace(/\s+/g,' ').trim();
  const bad=[]; let n=0, era=null;
  for(const l of topicSrc.split('\n')){ const m=l.match(/^\s+(?:'(\d\d)'|(nw|bm)):\[/); if(m) era=m[1]||m[2];
    const q=l.match(/\(quoted: ([^)]*)\)/), sung=l.includes('♪');
    if(!q){ if(sung) bad.push('sung but not marked as quoted: '+l.trim().slice(0,50)); continue; }
    n++; const year=+(q[1].match(/\d{4}/)||[9999])[0], ids=l.match(/\b[A-Z]{3}-\d{3}\b/g)||[];
    if(year>1930) bad.push('too late to quote ('+q[1]+'): '+l.trim().slice(0,50));
    if(era==='87' || era==='nw') bad.push('quoted in a modern year: '+l.trim().slice(0,50));
    // the quoted words: what is sung between the notes, or what stands between quotation marks (else the whole first line)
    const strs=(l.split('//')[0].match(/'[^']*'/g)||[]).map(s=>s.slice(1,-1).replace(/^(wet|nt)\|/,''));
    const parts=sung ? strs.filter(s=>s.includes('♪')).map(s=>s.replace(/♪/g,'')) : (strs.join(' ').match(/“[^”]{8,}”/g)||[]);
    if(!parts.length) bad.push('marked as quoted, but nothing stands between quotation marks: '+l.trim().slice(0,50));
    const hay=norm(ids.map(id=>REC[id] ? REC[id].quote+' '+REC[id].claim+' '+JSON.stringify(REC[id].data||'') : '').join(' '));
    for(const p of parts) for(const piece of p.split(/[….!?]+/).map(norm).filter(s=>s.split(' ').length>=2)) if(!hay.includes(piece)) bad.push(ids.join(' ')+' does not have: '+piece); }
  rule('A line of a song, a picture or a catchphrase is quoted only from a work of 1930 or earlier, only in the old years, and word for word as its record has it.', n>=15 && !bad.length, bad.slice(0,8).join(' / ')); }
{ const thin=[]; for(const e of ERAS){ W.era=YEAR[e]; S.NEWS.era=e; S.NEWS.said.length=0; const all=S.TOWN_TOPICS[e]; if(all.length<12 || all.filter(t=>t.L.length===1 && !t.tg).length<4) thin.push(e); if(!all.every(t=>t.L.every(s=>s.length<=90))) thin.push(e+' too long'); }
  rule('Each year has at least twelve things to talk of, some of them for a person alone, and none longer than 90 letters.', !thin.length, thin.join(' ')); }
{ // what may not be named: office-holders, racketeers, men of business, companies and their goods
  const banned=/\b(Trump|Nucky|Capone|Kuehnle|Bader|Usry|Whelan|Nintendo|Game ?Boy|Walkman|Sony|Ford\b|Chevrolet|Coca|Pepsi|Netflix|Spotify|TikTok|iPhone|Apple|Google|Facebook|Instagram|Twitter|Amazon|Resorts|Caesars|Bally|Harrah|Borgata|Tropicana|Showboat|Trump Plaza|Steel Pier|Traymore|Ritz|Hoover|Coolidge|Reagan|Bush|Biden)\b/;
  const all=[...tellings.map(t=>t.s), ...items.flatMap(({I})=>[...(I.re||[]), ...(I.cry||[])]), ...ERAS.flatMap(e=>S.TOWN_TOPICS[e].flatMap(t=>t.L)), ...S.TOWN_MEET.map(L=>L.s), ...JSON.stringify(S.TOWN_L).split('"')];
  const bad=all.filter(s=>banned.test(s));
  rule('No remark, cry or greeting is longer than a bubble either.', all.every(x=>x.length<=92), all.filter(x=>x.length>92).slice(0,5).join(' / '));
  rule('Nothing people say names an office-holder, a racketeer, a man of business, a company or its goods, or a real place of business.', !bad.length, bad.slice(0,6).join(' / ')); }

// ---- the days: news has its dates (the game's days are real ones: g_almanacdata.js)
{ const A=vm.runInNewContext(read('g_almanacdata.js')+'\nALMANAC'), few=[], same=[], bad=[]; let least=99, most=0;
  for(const e of ERAS){ const days=A[YEAR[e]].days.map(d=>d[0]).filter(d=>e==='bm' ? d<'10-24' : e==='29' ? d>='10-24' : true); let was='';
    for(const {e:e2,I} of items) if(e2===e && I.on && !(days.includes(I.on.slice(0,5)) && days.includes(I.on.slice(-5)) && I.on.slice(0,5)<=I.on.slice(-5))) bad.push(e+' '+I.id);
    for(const t of S.TOWN_TOPICS[e]) if(/^\d/.test(t.tg||'') && !(days.includes(t.tg.slice(0,5)) && days.includes(t.tg.slice(-5)))) bad.push(e+' '+t.L[0]);
    for(const d of days){ const L=S.newsOf(e,d).filter(I=>!I.wet), n=L.length, now=L.map(I=>I.id).join(' '); least=Math.min(least,n); most=Math.max(most,n); if(n<5) few.push(e+' '+d+': '+n); if(now===was) same.push(e+' '+d); was=now; } }
  rule('News that has a date falls within the days the game has.', !bad.length, bad.join(' / '));
  rule('Every one of those days has at least five pieces of news, and no day has the same ones as the day before.', !few.length && !same.length, [...few,...same].slice(0,12).join(' / '));
  const on=(e,d,id)=>S.newsOf(e,d).some(I=>I.id===id);
  rule('The fight, the crown and both crashes are news on their own days and no others.', on('87','10-14','biggs') && !on('87','10-17','biggs') && on('87','09-19','queen') && !on('87','09-18','queen') && on('87','10-19','black') && !on('87','10-18','black') && on('87','08-25','top') && !on('87','09-01','top') && on('29','10-24','thursday') && !on('29','10-25','thursday') && on('29','10-29','tape') && !on('29','10-30','tape') && on('32','07-08','bottom') && !on('32','07-07','bottom'));
  { const early=[]; for(const e of ['bm','87']) for(const I of S.TOWN_NEWS[e]) if(I.crash && !(e==='87' && I.on>='10-16')) early.push(e+' '+I.id); rule('Nobody speaks of a crash before there is one.', !early.length, early.join(' ')); } }
// ---- the voices: every line of the town's talk and of the story's people is recorded
let takes=0;
{ const cast=JSON.parse(read('../../ac-voices/cast-v2.json')), want=[...townLines(),...storyLines()], missing=want.filter(w=>!(cast[w.bank]||{})[w.text]); takes=want.length;
  rule('Every line of the town’s talk, of the passers-by of every year, and of the people of the story is recorded in the voices that say it (town-lines.mjs, story-lines.mjs).', !missing.length, missing.length+' of '+want.length+' takes missing, such as '+missing.slice(0,4).map(m=>m.bank+': '+m.text).join(' / ')); }

// ---- how news travels
{ town('29',14); tick(4,6); tick(2,10.35); tick(1,10.41);   // (the tape: one place on the boards, a little before half past ten)
  const I=S.NEWS.by.tape, x0=S.NEWS.x0, c0=Math.floor((I.x-x0)/220), first=I.kn.length, cells0=new Set(I.kn.map(r=>r.nc));
  rule('News that breaks in one place is known at first only to those standing there.', first>0 && first<60 && [...cells0].every(c=>Math.abs(c-c0)<=2), first+' people in stretches '+[...cells0].join(','));
  tick(120,10.6); const mid=I.kn.length, reach1=Math.max(...I.kn.map(r=>Math.abs(r.nc-c0)));
  tick(360,10.7); const reach2=Math.max(...I.kn.map(r=>Math.abs(r.nc-c0)));
  rule('It goes along the boards from mouth to mouth, further every minute, and not all at once.', mid>first*2 && reach2>reach1 && reach1<30, [first,mid,I.kn.length,reach1,reach2].join(' '));
  const near=I.kn.filter(r=>Math.abs(r.nc-c0)<=3), far=I.kn.filter(r=>Math.abs(r.nc-c0)>=12), avg=L=>L.reduce((s,r)=>s+r.kn.tape.s,0)/Math.max(1,L.length);
  rule('Near where it began people have it straight; far off they are less sure of it.', near.length>10 && far.length>10 && avg(near)>avg(far)+0.1 && I.kn.every(r=>r.kn.tape.s<=1 && r.kn.tape.s>=0.12), avg(near).toFixed(2)+' '+avg(far).toFixed(2));
  rule('Everyone who has it second hand can say who told them.', I.kn.every(r=>r.kn.tape.from==='eye' || (r.kn.tape.from && r.kn.tape.from.kn && r.kn.tape.from.kn.tape)));
  const a=person(0,2), b=person(5,2), J={id:'zz', kn:[], min:0, count:1}; a.nc=b.nc=3; S.newsGive(a,J,0.9,'eye'); let never=true;
  for(let i=0;i<200;i++){ const p=person(5); p.nc=3+(i%2); S.newsTell(a,p,J); if(!(p.kn.zz.s<a.kn.zz.s)) never=false; }
  rule('A telling never leaves the hearer surer than the teller.', never);
  S.newsGive(b,J,0.3,a); const kept=S.newsGive(b,J,0.33,a), took=S.newsGive(b,J,0.85,a);
  rule('Someone who hears it again from a surer mouth takes the surer version, and is not shaken by a weaker one.', kept===0 && took===2 && b.kn.zz.s===0.85);
  tick(2,15.7); rule('Later news comes out at its own hour.', !!S.NEWS.by.close && S.NEWS.by.close.kn.length>0);
  tick(2,4.9); tick(2,5.1); rule('At five in the morning yesterday’s news is forgotten and the day begins again.', S.NEWS.live.length===0 && PPL.rec.every(r=>!r.kn)); }
{ town('nw',14); tick(4,8); tick(2,9.1); const I=S.NEWS.by.online, t=[0,0,0]; for(const r of I.kn) t[S.newsTier(r.kn.online.s)]++;
  rule('Today news is in pockets all along the boards at once, and no two tellings agree.', I.kn.length>40 && new Set(I.kn.map(r=>r.nc)).size>30 && t[0]>0 && t[1]>0 && t[2]>0, t.join(' ')); }
{ town('27',14); tick(4,10); const dry=!S.NEWS.by.storm; rule('Each year has only its own news.', dry && !S.NEWS.by.tape && !!S.NEWS.by.censor); }

// ---- what a bird does is news, and is remembered
{ const R=town('27',14); tick(4,10); const G={gull:true}, V={gull:false}, q=R[300], w=R[301], far=R[900];
  S.folkMark(q,G,S.FK.ROB); S.newsBird('th',G,q,[w]); tick(240,10.2);
  const I=S.NEWS.by.thG, c0=q.nc, reach=Math.max(...I.kn.map(r=>Math.abs(r.nc-c0)));
  rule('A robbery is seen by the one robbed and those beside them, and the word of it goes round, but not the whole length of the boards.', I.kn.length>20 && reach>=2 && reach<25 && I.kn.length<PPL.rec.length*0.5, I.kn.length+' people, '+reach+' stretches');
  const c=S.townCtx(q,G,{}), cv=S.townCtx(q,V,{}), cw=S.townCtx(w,G,{});
  rule('The one robbed knows that bird again, and does not blame the other bird.', c.rb && c.known && !c.fr && !cv.known);
  rule('One who only saw it, or was only told, has heard of the thief.', cw.ht && cw.known && !cw.rb);
  const w0={guard:1, shoo:1, toss:1, closer:1}, w1={...w0}; S.townBias(q,q.mi,w1,'n',G);
  rule('The robbed guard what they have and shoo, and feed that bird no more.', w1.guard>w0.guard && w1.shoo>w0.shoo && w1.toss===0 && w1.closer<w0.closer);
  const f=R[320]; S.folkMark(f,V,S.FK.FED); const w2={...w0}; S.townBias(f,f.mi,w2,'n',V);
  rule('The one who fed a bird comes closer and feeds it again.', S.townCtx(f,V,{}).fr && w2.toss>w0.toss && w2.closer>w0.closer && w2.shoo<w0.shoo);
  S.folkSave(); S.FOLK.db=null; for(const r of R) delete r.mi.fk;   // (another day: the page is opened again)
  rule('It is all still remembered on another day.', S.townCtx(q,G,{}).rb && S.townCtx(f,V,{}).fr && !S.townCtx(far,G,{}).known);
  for(let i=0;i<500;i++) S.folkMark(R[i],G,S.FK.SEEN); S.folkSave();
  const kept=Object.keys(JSON.parse(store.acw_folk)['27']).length;
  rule('No more than 360 people’s memories are kept for a year; the oldest are let go first.', kept===360, String(kept)); }

if(process.argv.includes('--rules')) for(const r of rules) console.log('  '+r);
console.log(rules.length+' rules of the town hold ('+items.length+' pieces of news in '+tellings.length+' tellings; '+ERAS.reduce((n,e)=>n+S.TOWN_TOPICS[e].length,0)+' things to talk of; '+takes+' takes; '+Object.keys(REC).length+' research records).');
