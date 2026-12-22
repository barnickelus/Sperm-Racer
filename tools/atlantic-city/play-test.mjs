// Plays the built page for a moment in each of the four years, as a visitor would, and looks at what is drawn.
//   node tools/atlantic-city/play-test.mjs            (all four years, two at a time: about a minute and a half)
//   node tools/atlantic-city/play-test.mjs now 1927   (only these)
// The page opens on 1989, where the two of them are from, and shows no other year until they have found it; the other three are
// played as somebody would who has been there (the road's own record, g_road.js, is put in place before the page opens).
// It needs Playwright and its Chromium, which the other checks do not; it is run by hand before a version goes anywhere.
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const want=process.argv.slice(2).filter(a=>!a.startsWith('--')), YEARS=want.length ? want : ['1989','now','1927','1929'];
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); const r=/^bytes=(\d+)-(\d+)$/.exec(q.headers.range||''); if(r){ const n=d.length; d=d.subarray(+r[1],+r[2]+1); a.writeHead(206,{'content-range':`bytes ${r[1]}-${+r[1]+d.length-1}/${n}`}); } else a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';
async function play(year){ const bad=[], ok=(s,h)=>{ if(!h) bad.push(s); };
  const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:400,height:260},hasTouch:true}), errs=[]; if(year!=='1989') await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,jn:1,pipe27:'lit',at:'1989',found:{1989:1,now:1,1927:1,1929:1},seen:{}})); });
    const p=await c.newPage(); p.setDefaultTimeout(60000);
    p.on('pageerror',e=>errs.push(e.message.slice(0,200))); p.on('console',m=>{ if(m.type()==='error' || /^acw /.test(m.text())) errs.push(m.text().slice(0,200)); });
    await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250});
    await ready(); const open=await p.evaluate(()=>[srWorld.year,[...document.querySelectorAll('#acwcover [data-y]')].filter(e=>e.offsetParent && getComputedStyle(e).visibility!=='hidden').map(e=>e.dataset.y).join(' ')]); ok('it opens on 1989: '+open[0], open[0]==='1989'); if(year==='1989') ok('no year is shown that has not been found: '+open[1], !/now|1927|1929/.test(open[1]));
    if(year!=='1989'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),year); await p.waitForFunction(y=>srWorld.year===y,year,{polling:250}); await ready(); }
    await p.evaluate(()=>document.querySelector('#acwcover [data-b="0"]').click());
    const frames=async n=>{ const f=await p.evaluate(()=>srWorld.view.frames); await p.waitForFunction(k=>srWorld.view.frames>=k,f+n,{polling:50}); }, see=()=>p.evaluate(()=>({b:srWorld.birds,x:srWorld.broken,y:srWorld.year,s:srWorld.badShaders.length,c:srWorld.view.cam}));
    const whole=(s,when)=>{ for(const q of s.b){ ok(`${when}, ${q.id} is drawn where he is`, q.drawn && Math.hypot(q.drawn[0]-q.x,q.drawn[1]-q.y,q.drawn[2]-q.z)<12); } ok(`${when}, nothing is lost: ${[...new Set(s.x)].slice(0,4).join(', ')}`, !s.x.length); };
    await frames(6); const s0=await see(), y0=s0.b.find(q=>q.you).y; ok('the year is '+year, s0.y===year); whole(s0,'standing');
    await p.keyboard.down('Space'); await frames(26); await p.keyboard.up('Space'); const s1=await see(), me=s1.b.find(q=>q.you); ok('flapping lifts him: '+y0+' to '+me.y, me.y>y0+15 && me.mode==='air'); whole(s1,'flying');
    ok('the lens follows him', Math.hypot(s1.c[0]-me.x,s1.c[2]-me.z)<400); await p.keyboard.down('w'); await frames(16); await p.keyboard.up('w'); whole(await see(),'farther on');
    ok('every shader is accepted', !s1.s); ok('no errors: '+errs.slice(0,2).join(' / '), !errs.length); }
  catch(e){ bad.push('it plays through ('+e.message.split('\n')[0].slice(0,160)+')'); } finally{ await b.close(); } return bad; }
const t=Date.now(); let failed=0; const line=[...YEARS]; await Promise.all([0,1].map(async()=>{ for(let y; (y=line.shift());){ const bad=await play(y); failed+=bad.length; console.log((bad.length?'  FAIL ':'  ok   ')+y+bad.map(s=>'\n        Broken: '+s).join('')); } }));
server.close(); console.log((failed?'FAIL':'PASS')+': '+YEARS.length+' year'+(YEARS.length>1?'s':'')+' played in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(failed?1:0);
