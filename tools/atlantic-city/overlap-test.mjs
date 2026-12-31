// Does anybody stand in, or walk through, a bench, a lamp, a wall?
//   node tools/atlantic-city/overlap-test.mjs            (all five years, two at a time)
//   node tools/atlantic-city/overlap-test.mjs now 1927   (only these)
// It knows nothing of how the people are given room (g_room.js). It looks straight down on the town from chest height, writes down
// what is solid there in squares of one unit, and tries every person's whole walk against that, ten units at a time.
// It needs Playwright and its Chromium; it is run by hand before a version goes anywhere, like play-test.mjs.
// (The built page carries no test hooks. This server adds one to its own copy as it hands the page out.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const want=process.argv.slice(2).filter(a=>!a.startsWith('--')), YEARS=want.length ? want : ['1987','now','1927','1929','1932'];
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, MAP, PPL, CASTS, pplBeat, pplPos, onPier, renderer};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';

// in the page: who touches what
function look(){ const {W,MAP:M,PPL,CASTS,pplBeat,pplPos,onPier,renderer:R}=window.__acTest, T=window.THREE, root=W.root; root.updateMatrixWorld(true);
  // left out: people, birds, ink lines, the sky and the sea, what can be picked up or is carried, umbrellas, what can be seen through, and
  // the traffic (a car that goes by as somebody crosses is a matter for d4_corners.js, not for where people are put)
  const skip=/^(acw-)?ppl|ink$|sky|cloud|sea|surf|foam|water|heat|air|rain|snow|shadow|gull|pgn|pigeon|flock|^umb$|windbag|slapmark|satchel|^(tram|car|carnow|jitney|trolley)(-|$)/i, list=[];
  for(const g of W.avFar||[]) for(const m of g.ms) m.visible=true;   // (small things of the streets are left undrawn from far away: here all of them count)
  root.traverseVisible(o=>{ if(!o.isMesh || skip.test(o.name) || skip.test(o.material.name||'') || o.geometry.isInstancedBufferGeometry || o.material.transparent && !o.material.depthWrite) return; for(let k=o;k;k=k.parent) if(k.name==='acw-finds' || W.birds.some(b=>b.o===k)) return; list.push(o); });
  const mat=id=>new T.ShaderMaterial({side:T.DoubleSide, blending:T.NoBlending, uniforms:{uId:{value:id}}, vertexShader:'varying float vY; void main(){ vec4 p=vec4(position,1.0);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p; vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }',
    fragmentShader:'uniform float uId; varying float vY; void main(){ gl_FragColor=vec4(mod(uId,256.0)/255.0, floor(uId/256.0)/255.0, clamp((vY+30.0)/160.0,0.0,1.0), gl_FrontFacing?1.0:0.5); }'});
  const sc=new T.Scene(), all=[]; list.forEach((o,i)=>{ const m=mat(i+1), c=o.isInstancedMesh ? new T.InstancedMesh(o.geometry,m,o.count) : new T.Mesh(o.geometry,m); if(o.isInstancedMesh) c.instanceMatrix=o.instanceMatrix; c.matrixAutoUpdate=false; c.matrix.copy(o.matrixWorld); c.matrixWorld.copy(o.matrixWorld); c.frustumCulled=false;
    if(!o.geometry.boundingBox) o.geometry.computeBoundingBox(); const b=o.geometry.boundingBox, h=b.max.y-b.min.y; c.userData.flat=h<3 && Math.min(b.max.x-b.min.x,b.max.z-b.min.z)>150 && !o.isInstancedMesh || h<4 && /deck|sand|street|ground|road|walk|kerb|curb|board/i.test(o.name); sc.add(c); all.push(c); }); sc.autoUpdate=false;
  // a square of the town, 1024 by 1024: what stands on each unit of it (0: nothing). Twice: with the floors, and without them
  const N=1024, rt=new T.WebGLRenderTarget(N,N,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}), buf=new Uint8Array(N*N*4), tiles=new Map();
  const tile=(i,j)=>{ const k=i+','+j; let t=tiles.get(k); if(t) return t; const x0=i*N, z0=j*N, gy=z0+N/2<0 ? M.TOWN_Y : M.DECK_Y, cam=new T.OrthographicCamera(0,N,0,-N,0,400); cam.position.set(x0,gy+24,z0); cam.up.set(0,0,-1); cam.lookAt(x0,gy,z0); cam.updateMatrixWorld(true); t=new Uint16Array(N*N);
    for(const bare of [false,true]){ for(const c of all) c.visible=!(bare && c.userData.flat); R.setRenderTarget(rt); R.setClearColor(0,0); R.clear(); R.render(sc,cam); R.readRenderTargetPixels(rt,0,0,N,N,buf); R.setRenderTarget(null);
      for(let q=0;q<N*N;q++){ const a=buf[q*4+3]; if(!a) continue; const y=buf[q*4+2]/255*160-30; if(a>200 ? y>gy+4 : y>gy-40){ const p=(N-1-Math.floor(q/N))*N+q%N; if(!t[p]) t[p]=buf[q*4]+256*buf[q*4+1]; } } } tiles.set(k,t); return t; };
  const hit=(x,z,s)=>{ for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){ const X=x+a*5*s, Z=z+b*5*s, i=Math.floor(X/N), j=Math.floor(Z/N), id=tile(i,j)[Math.floor(Z-j*N)*N+Math.floor(X-i*N)]; if(id) return id; } return 0; };
  // the story's own people (Dottie, Ray, Mac, those behind the counters) are drawn like the crowd, so the map does not hold them: where each stands
  const v=new T.Vector3(), folk=[...CASTS.wait,...CASTS.sets.flatMap(S=>S.figs)].map(f=>{ f.root.updateWorldMatrix(true,false); v.setFromMatrixPosition(f.root.matrixWorld); return [v.x,v.z,v.y,f.as.k]; }).filter(q=>q[2]>-20 && q[2]<60); if(W.road && W.road.cora) folk.push([W.road.cora.x,W.road.cora.z,W.road.cora.y,'cora']);
  const out={people:0, sat:0, story:folk.length, cramped:[], touch:[]}, o={}; for(const q of folk){ const id=hit(q[0],q[1],0.64); if(id) out.cramped.push(q[3]+' stands in '+(list[id-1].name||'?')+' '+Math.round(q[0])+' '+Math.round(q[1])); }
  for(const r of PPL.rec){ const w=r.where||'?'; if(r.away || w==='surf' || w==='ride') continue; out.people++; let n=0, b=0; const by={}, see=(x,z)=>{ n++; const id=hit(x,z,r.sc||1), f=id ? null : folk.find(q=>Math.hypot(q[0]-x,q[1]-z)<9); if(id||f){ b++; const m=f ? 'the story\'s '+f[3] : list[id-1].name||'?'; by[m]=(by[m]||0)+1; } };
    if(r.L>0.5) for(let i=0,m=Math.ceil(r.L/5);i<m;i++){ const q=pplBeat(i*10,r.L,r.hd), s=Math.sin(q[2]), c=Math.cos(q[2]), u=r.off[0]+(r.dv?r.dv[0]:0), v=r.off[1]+(r.dv?r.dv[1]:0); see(r.x+q[0]+s*u+c*v, r.z+q[1]+c*u-s*v); } else { pplPos(r,o); see(o.x,o.z); }
    if(!b) continue; if(r.L<=0.5 && (r.pose===2 || r.pose===7 || w==='bench' || w==='stand')){ out.sat++; continue; }   // (sitting on a bench, on a grandstand, in the saddle: as it should be)
    out.touch.push([w, +(b/n).toFixed(3), Object.keys(by).join('+'), Math.round(r.x), Math.round(r.z)]); }
  // the little trams of 1987 and today go through the crowd, and it steps out of their way (tramPart): nobody is in one just now
  out.trams=0; out.run=0; if(W.trams && W.tramB && W.tramB.m.visible) for(const c of W.trams){ out.trams++; for(const r of PPL.rec){ if(r.away || r.where==='ride') continue; pplPos(r,o); if(o.z>90 && o.z<215 && Math.abs(o.x-c.x)<80 && Math.abs(o.z-c.z)<19) out.run++; } }
  // and nobody walks on the air beside a pier: everybody at forty moments of five minutes (the steward's picture of 27 December 2026)
  out.air=[]; { const t0=W.t, seen=new Set(); for(let k=0;k<40;k++){ W.t=t0+k*7.3; for(const r of PPL.rec){ if(r.where==='guard' || seen.has(r)) continue; pplPos(r,o); if(o.z>M.BW_Z1+3 && o.y>M.DECK_Y-10 && !onPier(o.x,o.z)){ seen.add(r); out.air.push([r.where,Math.round(o.x),Math.round(o.z)]); } } } W.t=t0; }
  out.touch.sort((a,b)=>b[1]-a[1]); out.room=W.stats.room; return out; }

async function year(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,safe:1,organ:1,at:'1987',found:{1987:1,now:1,1927:1,1929:1,1932:1},seen:{}})); });
    const p=await c.newPage(); p.setDefaultTimeout(90000); await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250}); await ready();
    if(y!=='1987'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
    await p.evaluate(()=>document.querySelector('#acwcover [data-b="0"]').click()); await p.waitForTimeout(600); return await p.evaluate(look); } finally{ await b.close(); } }

// what is let pass: a few who brush something at one point of a long walk
const t=Date.now(), line=[...YEARS]; let failed=0; await Promise.all([0,1].map(async()=>{ for(let y; (y=line.shift());){ let s, ok=false; try{ const r=await year(y), full=r.touch.filter(q=>q[1]>0.05); ok=r.people>100 && r.story>2 && !r.cramped.length && !r.air.length && !r.run && !full.length && r.touch.length<=Math.ceil(r.people*0.01);
      s=`${r.people} people and ${r.story} of the story's own; ${r.touch.length} brush something on their way, ${full.length} stand in it or keep walking through it; ${r.air.length} on the air beside a pier; ${r.sat} sit on a bench or a stand${r.trams ? '; '+r.run+' in the way of '+r.trams+' trams' : ''}`+(ok ? '' : r.cramped.map(q=>'\n        '+q).join('')+r.air.slice(0,4).map(q=>'\n        on the air: '+q.join(' ')).join('')+r.touch.slice(0,6).map(q=>'\n        '+q.join(' ')).join('')); }catch(e){ s='it could not be looked at: '+e.message.split('\n')[0].slice(0,200); }
    if(!ok) failed++; console.log((ok?'  ok   ':'  FAIL ')+y+'  '+s); } }));
server.close(); console.log((failed?'FAIL':'PASS')+': '+YEARS.length+' year'+(YEARS.length>1?'s':'')+' looked at in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(failed?1:0);
