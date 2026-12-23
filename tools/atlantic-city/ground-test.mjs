// A bird on foot: is there anything it cannot see that stops it, and do the two of them ever stand in one place?
//   node tools/atlantic-city/ground-test.mjs        (about half a minute, two browsers)
// 1. In 2027, all the way Ray walks to his door: open ground, no step a bird cannot take, and room on either side of him; and then
//    Vinny walks it behind him to the end. (The steward's picture of 23 December 2026: "Theres an invisible boundary where you follow
//    ray between buildings". The house pulled down for the lane was not drawn, but its walls still stood in the birds' ground.)
// 2. At home and in 1927, one bird walks about, stops, turns back and lands, on the boards and on a roof, and the other keeps out of
//    its way: their bodies are never in one place for longer than it takes to hop aside. (His two pictures of the same day.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, me, mate, birdPlace, groundFor, groundKind, kindFor, RAY_WAY, ROAD};\n  window.__acRun=(secs,dt)=>{ let T=1e4+W.t; const n=Math.round(secs/dt), keep=renderer.render; renderer.render=()=>{}; try{ for(let i=0;i<n;i++){ W.last=T; T+=dt; frame(T*1000); if(window.__acEach) window.__acEach(); } } finally{ renderer.render=keep; W.last=performance.now()/1000; } };\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';


async function open(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}), errs=[];
  const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(y=>{ localStorage.setItem('acw_road', JSON.stringify({told:1,ray:y==='now'?0:1,rayMet:y==='now'?0:1,dump:y==='now'?0:1,at:y,seen:{start:1},found:{'1987':1,now:1,'1927':1}})); },y);
  const p=await c.newPage(); p.setDefaultTimeout(90000); p.on('pageerror',e=>errs.push(String(e.message).slice(0,200))); await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250}); await ready();
  if(await p.evaluate(()=>srWorld.year)!==y){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
  await p.evaluate(()=>{ __acTest.W.mute=true; document.querySelectorAll('#acwcover [data-b]')[1].click(); }); await p.waitForFunction(()=>srWorld.view.frames>2,null,{polling:200}); return {b,p,errs}; }

// Ray's way
async function ray(){ const {b,p,errs}=await open('now'); try{ const r=await p.evaluate(()=>{ const {W,me,mate,birdPlace,groundFor,kindFor,RAY_WAY,ROAD}=window.__acTest, R=W.road.ray, way=[[R.x,R.z],...RAY_WAY], bad=[]; let n=0;
    // (a lamp post beside the way is drawn, and a bird walks round it: what counts is anything on the way itself, and any wall or roof beside it)
    for(let i=0;i<way.length-1;i++){ const [a,c]=way[i],[d,e]=way[i+1], L=Math.hypot(d-a,e-c)||1, ux=(d-a)/L, uz=(e-c)/L, k=Math.ceil(L/6);
      for(const off of [0,-12,12,-18,18]){ let was=null; for(let j=0;j<=k;j++){ const x=a+ux*L*j/k+uz*off, z=c+uz*L*j/k-ux*off, feet=was==null ? 34 : was, g=groundFor(x,z,feet), kd=kindFor(x,z,feet); n++; if(was!=null && g-was>7 && (off===0 || kd==='roof')) bad.push([Math.round(x),Math.round(z),'up '+(g-was).toFixed(0),kd].join(' ')); was=Math.min(g,feet+7); } } }
    // and walk it: Vinny keeps a few steps behind, turning toward Ray, as a player would
    const B=me(); birdPlace(B,R.x-40,R.z+20,-1.6); birdPlace(mate(),R.x-60,R.z+34,-1.6); W.road.find=null; ROAD.rayMet=1; R.st='walk'; R.wp=0; R.said=9; let lx=B.r.x, lz=B.r.z, stuck=0, worst=0, at='';
    window.__acEach=()=>{ const r=B.r, dx=R.x-r.x, dz=R.z-r.z, d=Math.hypot(dx,dz); let a=Math.atan2(dx,dz)-r.head; a=Math.atan2(Math.sin(a),Math.cos(a)); r.head+=Math.max(-.12,Math.min(.12,a)); if(B.mode==='ground' && d>36) B.v=Math.min(60,d); };
    let t=0; for(;t<60;t+=.5){ window.__acRun(.5,1/20); const d=Math.hypot(R.x-B.r.x,R.z-B.r.z), mv=Math.hypot(B.r.x-lx,B.r.z-lz); lx=B.r.x; lz=B.r.z; if(d>70 && mv<4){ stuck+=.5; if(stuck>worst){ worst=stuck; at=Math.round(lx)+','+Math.round(lz); } } else stuck=0; if(R.st!=='walk' && d<80) break; }
    window.__acEach=null; return {n,bad,worst,at,t,end:Math.round(Math.hypot(R.x-B.r.x,R.z-B.r.z)),st:R.st}; });
    const ok=!r.bad.length && r.worst<1.6 && r.st!=='walk' && r.end<90 && !errs.length; console.log(`  ${ok?'ok  ':'FAIL'} Ray's way in 2027: ${r.n} places felt for, ${r.bad.length} of them stop a bird; Vinny walked behind him to his door in ${r.t} s and was held up ${r.worst} s at most${r.worst>1?' (at '+r.at+')':''}${r.st==='walk'||r.end>=90?'; they did not both get there ('+r.st+', '+r.end+' apart)':''}`+(r.bad.length?'\n         '+r.bad.slice(0,8).join(' | '):'')+(errs.length?'\n         '+errs[0]:'')); return ok; } finally{ await b.close(); } }

// two birds, two places
async function two(y){ const {b,p,errs}=await open(y); try{ const r=await p.evaluate(()=>{ const {W,me,mate,birdPlace,groundFor,kindFor}=window.__acTest, B=me(), M=mate(), out={n:0,close:0,run:0,most:0,min:99,at:''};
    // (a roof wide enough to walk on, near the boards)
    let roof=null; for(let z=-60;z>-900 && !roof;z-=12) for(let x=-3000;x<3000;x+=24){ const h=groundFor(x,z,900); if(h<70 || h>190) continue; let ok=true; for(let a=-4;a<=4 && ok;a++) for(let c=-3;c<=3;c++) if(kindFor(x+a*12,z+c*12,900)!=='roof' || Math.abs(groundFor(x+a*12,z+c*12,900)-h)>.5){ ok=false; break; } if(ok){ roof=[x,z]; break; } }
    let plan=null, was=0; window.__acEach=()=>{ if(plan) plan(); const a=B.r, c=M.r; if((B.mode!=='ground' && B.mode!=='water') || (M.mode!=='ground' && M.mode!=='water')){ out.run=0; return; } const d=Math.hypot(a.x-c.x,a.z-c.z); if(Math.abs(a.y-c.y)>20) return; out.n++; if(d<out.min) out.min=d; if(d<19){ out.close++; out.run++; if(out.run>out.most){ out.most=out.run; out.at=[was,Math.round(a.x),Math.round(a.z)].join(' '); } } else out.run=0; };
    const walk=(hd,v)=>()=>{ if(B.mode==='ground'){ B.v=v; if(hd!=null){ let e=hd-B.r.head; e=Math.atan2(Math.sin(e),Math.cos(e)); B.r.head+=Math.max(-.14,Math.min(.14,e)); } } };
    for(const [name,x,z] of [['boards',-1500,120],['pier',1400,700],...(roof ? [['roof',roof[0],roof[1]]] : [])]){ was=name; birdPlace(B,x,z,1.5); birdPlace(M,x+40,z+14,1.2); plan=null; window.__acRun(2,1/30);
      // straight at the other one; stop; turn back through where it went; stand; then on, and round and round
      for(let k=0;k<4;k++){ plan=()=>{ const h=Math.atan2(M.r.x-B.r.x,M.r.z-B.r.z); walk(h,46)(); }; window.__acRun(1.6,1/30); plan=()=>{ if(B.mode==='ground') B.v=0; }; window.__acRun(1.2,1/30); } plan=walk(null,40); window.__acRun(1,1/30); plan=()=>{ B.r.head+=.05; if(B.mode==='ground') B.v=34; }; window.__acRun(3,1/30); plan=null; window.__acRun(2,1/30); }
    window.__acEach=null; return Object.assign(out,{roof}); });
    const sh=r.close/Math.max(1,r.n), ok=r.n>500 && !!r.roof && sh<0.02 && r.most<=20 && !errs.length; console.log(`  ${ok?'ok  ':'FAIL'} two birds in ${y}: ${r.n} looks at them both on their feet; in each other's place in ${(100*sh).toFixed(1)}%, for ${(r.most/30).toFixed(1)} s at most${r.most>9?' ('+r.at+')':''}; nearest ${r.min.toFixed(0)}${r.roof?'':'; no roof found to try'}`+(errs.length?'\n         '+errs[0]:'')); return ok; } finally{ await b.close(); } }

const t=Date.now(), jobs=[ray,()=>two('1987'),()=>two('1927')], res=[]; await Promise.all([0,1].map(async()=>{ for(let f; (f=jobs.shift());) try{ res.push(await f()); }catch(e){ console.log('  FAIL '+String(e.message||e).slice(0,300)); res.push(false); } }));
server.close(); const ok=res.length===3 && res.every(Boolean); console.log((ok?'PASS':'FAIL')+' in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(ok?0:1);
