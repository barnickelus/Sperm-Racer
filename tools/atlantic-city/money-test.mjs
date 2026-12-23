// The money, played through the panels a visitor presses: does the crash pay, does it ruin, and does the land come good?
//   node tools/atlantic-city/money-test.mjs        (about 40 seconds, two browsers; a year after it plays only that one)
// 1. 1929: a bet on the fall on 3 September, settled after the crash, pays what the real closes say it should; the same money borrowed
//    for a rise is gone before the end of October; and the house takes no more of their money than it says.
// 2. 1932: Mr. Finch, at his card table, pays what is in the book to the cent; a whole block is bought for the taxes, and cannot be
//    sold again that year.
// 3. 1987: the same block goes to a casino for five times what odd lots fetch.
// After each, every line of the record must add up (nothing set aside), and nothing in the world may have lost its place.
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, me, mate, birdPlace, ROAD, CAL, REC, fold, MKP, MKU, blkPx, BLK, AVERAGES, money, book32, recAdd, jobNow};\n  window.__acRun=(secs,dt)=>{ let T=Math.max(1e4+W.t,W.last); const n=Math.round(secs/dt), keep=renderer.render; renderer.render=()=>{}; try{ for(let i=0;i<n;i++){ T+=dt; frame(T*1000); if(window.__acEach && window.__acEach()) break; } } finally{ renderer.render=keep; } };\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';
// a saved record, as the game writes it (g5_time.js: recHash, recBody)
function hash(s){ let h1=0xdeadbeef^s.length, h2=0x41c6ce57^s.length; for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); h1=Math.imul(h1^c,2654435761); h2=Math.imul(h2^c,1597334677); }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909); return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0'); }
const saved=L=>{ const out=[]; for(const [y,k,d] of L){ const e={n:out.length+1,p:out.length?out[out.length-1].h:'start',y,who:'tony',k,d:d||{}}; e.h=hash([e.n,e.p,e.y,e.who,e.k,JSON.stringify(e.d)].join('|')); out.push(e); } return out; };

async function play(year, rec, name, fn){ const t0=Date.now(), b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}), errs=[], bad=[]; let say='';
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(([y,rec])=>{ if(sessionStorage.x) return; sessionStorage.x=1; localStorage.setItem('acw_record',JSON.stringify(rec)); localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,safe:1,organ:1,at:y,seen:{start:1,tops:1},met:{},found:{'1987':1,now:1,'1927':1,'1929':1,'1932':1}})); },[year,saved(rec)]);
    const p=await c.newPage(); p.setDefaultTimeout(90000); p.on('pageerror',e=>errs.push(String(e.message).slice(0,200))); await p.goto(at,{waitUntil:'domcontentloaded'}); await p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250});
    await p.evaluate(()=>{ const {W}=__acTest; W.mute=true; document.querySelectorAll('#acwcover [data-b]')[0].click(); });
    // (go: stand at the price board until its panel is open; press: a button of it; day: put the calendar on a day at four in the afternoon)
    await p.evaluate(()=>{ const T=__acTest, {W,me,mate,birdPlace,MKP,CAL}=T; T.go=()=>{ birdPlace(me(),MKP.x+10,MKP.z+54,Math.PI); birdPlace(mate(),MKP.x+44,MKP.z+60,Math.PI); window.__acEach=()=>MKP.panel; __acRun(6,1/20); window.__acEach=null; return MKP.panel; };
      T.press=k=>{ const e=document.querySelector('#acw .mkt button[data-m="'+k+'"]'); if(!e) throw Error('no button '+k+' among '+[...document.querySelectorAll('#acw .mkt button')].map(b=>b.dataset.m).join(' ')); if(e.disabled) return false; e.click(); return true; };
      T.has=k=>{ const e=document.querySelector('#acw .mkt button[data-m="'+k+'"]'); return !!e && !e.disabled; };
      T.close=md=>+AVERAGES_[W.era][md]; const AVERAGES_={}; for(const e in T.AVERAGES) AVERAGES_[e]=Object.fromEntries(T.AVERAGES[e].split(' ').map(q=>[q.slice(0,5),Math.round(+q.slice(6)/100)])); });
    const out=await p.evaluate(fn); for(const [s,h] of out.ok) if(!h) bad.push(s); say=out.say;
    const end=await p.evaluate(()=>[__acTest.fold().bad,[...new Set(srWorld.broken)]]); if(end[0].length) bad.push('the record adds up: lines '+end[0].join(' ')+' set aside'); if(end[1].length) bad.push('everything is in its place: '+end[1].slice(0,5).join(' ')); if(errs.length) bad.push('no errors: '+errs[0]); }
  catch(e){ bad.push('it plays through: '+String(e.message).split('\n').slice(0,2).join(' ').slice(0,300)); } finally{ await b.close(); }
  console.log(`  ${bad.length?'FAIL':'ok  '} ${name}: ${say} (${Math.round((Date.now()-t0)/1000)} s)`+bad.map(s=>'\n         Broken: '+s).join('')); return !bad.length; }

const crash=()=>{ const T=__acTest, {W,CAL,fold,MKU}=T, ok=[], H=W.haul, $=c=>(c/100).toFixed(2); ok.push(['it is the third of September',CAL.day[0]==='09-03']); W.hour=15.5; H.cents=10000; H.old={}; ok.push(['the board opens to a bird that stands by it',T.go()]);
  // the fall, on a hundred dollars: three dollars at stake for one
  const c0=T.close('09-03'); T.press('tab-s'); T.press('lend'); T.press('amt2'); ok.push(['the broker takes a bet that it falls',T.press('down')]); let P=fold().pos.find(q=>!q.done); ok.push(['all they have is at stake, three for one',!!P && P.k==='fb' && P.n===Math.floor(30000/c0) && P.c===c0 && H.cents<c0]);
  T.press('nap10-29'); const c1=T.close('10-29'), want=P.s+P.n*(c0-c1), had=H.cents; ok.push(['they wake on the 29th of October',CAL.day[0]==='10-29']); T.press('pc'+P.ln); const got=H.cents-had; ok.push([`the bet pays what the closes say: ${$(got)}, and it should be ${$(want)}`,got===want && got>20000]);
  // the same money on a rise, borrowed
  for(let k=0;k<90 && CAL.day[0]>'09-05';k++) T.press(T.has('nap11-13') ? 'nap11-13' : 'nap'); ok.push(['the autumn comes round again',CAL.day[0]==='09-03' || CAL.day[0]==='09-04']);
  H.cents=10000; H.old={}; T.press('up'); P=fold().pos.find(q=>!q.done); ok.push(['he lends on a rise, too',!!P && P.k==='mb']); let day=''; for(let k=0;k<80 && !day;k++){ T.press('nap'); const q=fold().pos.find(a=>P && a.ln===P.ln); if(q && q.done) day=CAL.day[0]; if(CAL.day[0]==='11-14') break; } const q=fold().pos.find(a=>P && a.ln===P.ln), left=H.cents; ok.push([`borrowed for a rise, they are sold out by the end of October (${day||'never'}), with ${$(left)} left`,!!q && !!q.done && q.done.w===1 && day>'09-20' && day<='10-29' && left<3000]);
  // a rich bird: five thousand and no more
  H.cents=5000000; T.press('down'); P=fold().pos.filter(q=>!q.done); const s=P.reduce((a,q)=>a+q.s,0), more=T.press('down') && fold().pos.filter(q=>!q.done).length>P.length; ok.push([`the house holds at most $5,000 of theirs: it took ${$(s)}`,s>490000 && s<=500000 && !more]);
  return {ok, say:`$100 on the fall made $${$(got)}; $100 borrowed for a rise was gone on ${day}, with $${$(left)} left; the house limit held at $${$(s)}`}; };

const slump=()=>{ const T=__acTest, {W,CAL,fold,birdPlace,me,mate,blkPx,BLK,book32}=T, ok=[], H=W.haul, F=W.finch, $=c=>(c/100).toFixed(2); H.cents=0; H.old={};
  const job=()=>(T.jobNow()||{}).key||''; ok.push(['the errand is Mr. Finch’s: '+job(),job()==='tin']);
  birdPlace(me(),F.x+4,F.z+22+(F.tz||0)+12,Math.PI); birdPlace(mate(),F.x-28,F.z+22+(F.tz||0)+18,Math.PI); let heard=[]; const tick=()=>{ const K=F.talk; if(K && K.i>=0){ const l=K.lines[K.i]; if(l && l[0]==='leo'){ const s=typeof l[1]==='function' ? l[1]() : l[1]; if(heard[heard.length-1]!==s) heard.push(s); } K.t=Math.min(K.t,.3); } return F.panel; }; window.__acEach=tick; __acRun(12,1/20); window.__acEach=null;
  const owed=book32(fold()); ok.push(['Mr. Finch tells them where the money is',heard.some(s=>/tin box|this box/.test(s))]); ok.push(['and opens his book',F.panel]); const b=document.querySelector('#acw .bank button[data-k="2"]'); if(b) b.click(); ok.push([`he pays what is in it: ${$(owed)}`,H.cents===owed && owed>4000 && fold().bal27===0]); ok.push(['nothing can be put in',!document.querySelector('#acw .bank button[data-k="1"]')]);
  H.cents=200000; H.old={}; F.panel && document.querySelector('#acw .bank button[data-k="x"]')?.click(); ok.push(['with money, the errand is the price board: '+job(),job()==='cheap']); ok.push(['the board opens',T.go()]); ok.push(['and the errand is done',job()!=='cheap']); T.press('tab-l'); T.press('blk-vt'); const k='1932', want=[0,1,2,3].reduce((a,j)=>a+blkPx(k,BLK.vt,j),0), had=H.cents; ok.push(['the whole block can be had at once',T.press('bl.vt')]); const paid=had-H.cents, S=fold(); ok.push([`it costs what the four lots cost: ${$(paid)}`,paid===want]); ok.push(['all four are theirs',S.plots.filter(l=>l.k==='vt' && !l.sold).length===4 && S.blocks===1]); ok.push(['nobody buys it back',!T.has('bs.vt')]);
  T.press('tab-s'); ok.push(['nobody lends, and nobody takes a bet',!document.querySelector('#acw .mkt button[data-m="lend"]') && !document.querySelector('#acw .mkt button[data-m="down"]')]);
  return {ok, say:`Mr. Finch paid $${$(owed)}; four lots on Vermont Avenue for $${$(paid)}`}; };

const top=()=>{ const T=__acTest, {W,CAL,fold,blkPx,BLK}=T, ok=[], H=W.haul, $=c=>'$'+Math.round(c/100).toLocaleString('en-US'); ok.push(['they own the block',fold().blocks===1]); H.cents87=0; const j0=T.jobNow(); ok.push(['the errand says so: '+(j0&&j0.text),!!j0 && j0.key==='wholevt' && /Vermont Avenue/.test(j0.text)]); ok.push(['the board opens',T.go()]); T.press('tab-l'); T.press('blk-vt'); const odd=blkPx('1987',BLK.vt,0), whole=blkPx('1987',BLK.vt,0,true)*4; ok.push(['nobody sells land in 1987',!document.querySelector('#acw .mkt button[data-m^="lb"]')]);
  ok.push(['a casino wants the block',T.press('bs.vt')]); ok.push([`it pays five times the price of odd lots: ${$(H.cents87)}`,H.cents87===whole && Math.abs(whole/(odd*4)-5)<.3]); ok.push(['and it is sold',fold().blocks===0 && fold().blk87===1]);
  return {ok, say:`the block fetched ${$(whole)}, where four odd lots fetch ${$(odd*4)}`}; };

const block=[[1932,'lb'],[1932,'lb'],[1932,'lb'],[1932,'lb']];
const t=Date.now(), f=async()=>{ const {blkPx}=await prices(); return block.map(([y,k],j)=>[y,k,{a:'i',k:'vt',j,c:blkPx(j),d:'07-08'}]); };
// (what the four lots of Vermont Avenue go for in 1932, from the source: a middling Inlet lot, times how the block stands to it, and four times that for the one who will not sell)
async function prices(){ const s=await readFile(new URL('g9f_market.js',import.meta.url),'utf8'), l=await readFile(new URL('g9g_land.js',import.meta.url),'utf8'), px=+/'1932':\{m:\d+, i:(\d+)/.exec(s)[1], fv=+/id:'vt',[^}]*?f:([\d.]+)/.exec(l)[1], nice=c=>{ const m=c>=1e7 ? 5e5 : c>=1e6 ? 1e5 : c>=1e5 ? 5000 : c>=1e4 ? 500 : c>=1000 ? 100 : 25; return Math.round(c/m)*m; }; return {blkPx:j=>nice(px*fv*(j===3 ? 4 : 1))}; }
const owned=await f(), acct=[[1927,'open'],[1927,'dep',{c:4000}],[1927,'note'],[1927,'match']];
const only=process.argv[2], line=[()=>play('1929',acct,'the crash of 1929',crash),()=>play('1932',acct,'July 1932',slump),()=>play('1987',owned,'home, 1987',top)].filter((f,i)=>!only || only===['1929','1932','1987'][i]), res=[];
await Promise.all([0,1].map(async()=>{ for(let q; (q=line.shift());) res.push(await q()); }));
server.close(); const good=res.every(Boolean); console.log((good?'PASS':'FAIL')+': the money, in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(good?0:1);
