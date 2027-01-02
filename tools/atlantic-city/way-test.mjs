// Does a year look the same whether one comes to it through the ways or opens it straight?
//   node tools/atlantic-city/way-test.mjs        (once round: 1987, 2027, 1927, 1929, 1932 and home; about four minutes)
// Every other test opens its year from nothing, and a player comes to it from the year before. Figures kept from one year to the next
// came to the winter of 2027 in the shorts and sundresses of 1987 ("People on 2027 should be dressed for winter", the steward, 1 January
// 2027), and no test saw it. This one goes through all five ways in one sitting and compares everybody's figure with the same year opened fresh.
// And nothing in the tunnel may tell where it goes, or when ("we shouldn't know they are traveling back in time and shouldnt know to when").
// (The built page carries no test hooks. This server adds one to its own copy as it hands the page out.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, PPL, GATE, WAY, gateStart, frame, renderer};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';
const RING=['now','1927','1929','1932','1987'], NAME=y=>y==='now' ? '2027' : y, t0=Date.now(); let bad=0; const say=(ok,s)=>{ if(!ok) bad++; console.log((ok ? '  ok   ' : '  FAIL ')+s); };
const browser=()=>chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
async function open(b, year, errs){ const c=await b.newContext({viewport:{width:360,height:240}}), p=await c.newPage(); p.setDefaultTimeout(180000); p.on('pageerror',e=>errs.push(NAME(year)+': '+(e.stack||e.message).slice(0,300))); p.on('console',m=>{ if(/^acw /.test(m.text())) errs.push(NAME(year)+': '+m.text().slice(0,300)); });
  await c.addInitScript(y=>{ localStorage.setItem('acw_road',JSON.stringify({told:1,heard:1,guide:1,at:y,found:{1987:1,[y]:1},seen:{start:1,far:1},trunk:1,safe:1,organ:1,rayMet:1})); },year);
  await p.goto(at,{waitUntil:'domcontentloaded'}); await p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready'),null,{polling:250}); return p; }
// every kind's figure in a few numbers: how many points, and where they are
const figures=p=>p.evaluate(()=>{ const o={}; for(const m of __acTest.PPL.meshes){ if(!/^acw-ppl-/.test(m.name)) continue; const a=m.geometry.attributes.position, k=m.name.replace(/^acw-ppl-/,'').replace(/:[^-]*/,''); if(o[k]) continue; let h=0; for(let i=0;i<a.count*3;i++) h=(h*31+Math.round(a.array[i]*(a.array instanceof Float32Array ? 100 : 1)))|0; o[k]=a.count+'/'+h; } return o; });

const errs=[], A=await browser(), B=await browser(), fresh={};
const straight=(async()=>{ for(const y of RING){ const p=await open(A,y,errs); if(await p.evaluate(()=>__acTest.W.era)!==y) errs.push(NAME(y)+' did not open'); fresh[y]=await figures(p); await p.context().close(); } })();
const round=(async()=>{ const p=await open(B,'1987',errs), out=[];
  await p.evaluate(()=>{ const b=document.querySelector('#acwcover [data-fly], #acwcover button'); if(b) b.click(); __acTest.W.mute=true; __acTest.renderer.render=()=>{}; }); await p.waitForFunction(()=>__acTest.W.on && __acTest.W.birds.length>1);
  for(const y of RING){ const r=await p.evaluate(async y=>{ const {W,GATE,WAY,gateStart,frame}=__acTest, said=new Set(); let t=W.last, n=0; gateStart(WAY[W.era].via);
      while(GATE.ph && n++<6000){ t+=0.05; frame(t*1000); const g=document.querySelector('#acw .gate'); if(g && g.classList.contains('on')) said.add(g.innerText.replace(/\s+/g,' ').trim()); if(n%20===0) await new Promise(r=>setTimeout(r,0)); }
      return {era:W.era, done:!GATE.ph, said:[...said]}; },y); out.push([y,r,await figures(p)]); if(r.era!==y) break; }
  return out; })();
const [,R]=await Promise.all([straight,round]); await A.close(); await B.close(); server.close();
for(const [y,r,f] of R){ say(r.done && r.era===y, 'the way into '+NAME(y)+' comes out there');
  const told=r.said.filter(s=>/\d{2}|\?\s*\?|\b(back in time|year|century|home|future|past)\b/i.test(s)); say(r.said.length>0 && !told.length, 'the tunnel into '+NAME(y)+' does not tell where it goes: '+(told.length ? told.join(' | ') : r.said.join(' | ').slice(0,160)));
  const K=Object.keys(f).filter(k=>fresh[y][k]), off=K.filter(k=>f[k]!==fresh[y][k]), miss=Object.keys(fresh[y]).filter(k=>!f[k]); say(K.length>3 && !off.length && miss.length<=K.length/2, 'everybody in '+NAME(y)+' is dressed as they are when it is opened straight: '+K.length+' figures'+(off.length ? ', not so: '+off.join(', ') : '')+(miss.length ? ' (not about today: '+miss.join(', ')+')' : '')); }
say(R.length===RING.length,'all five ways gone through'); say(!errs.length,'no errors'+(errs.length ? ': '+[...new Set(errs)].slice(0,5).join('\n') : ''));
console.log(bad ? bad+' FAILED' : 'PASS', Math.round((Date.now()-t0)/1000)+' s'); process.exit(bad ? 1 : 0);
