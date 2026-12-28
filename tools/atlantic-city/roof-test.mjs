// Does a bird stand on a roof, or in it?
//   node tools/atlantic-city/roof-test.mjs            (every year, two at a time)
//   node tools/atlantic-city/roof-test.mjs now 1927   (only these)      --list: where the worst of it is
// The birds stand on numbers (the height field, a_head.js), and the roofs are drawn from others. This looks straight down on the
// town, writes down how high the topmost drawn thing is in squares of six units, and holds the birds' ground against it.
// (Written on 24 December 2026: the steward's two pictures of the birds up to their bellies in a flat roof. Every flat roof has a
// slab nine units thick on it, and the field knew only of the walls.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const args=process.argv.slice(2), want=args.filter(a=>!a.startsWith('--')), LIST=args.includes('--list'), YEARS=want.length ? want : ['1987','now','1927','1929','1932'];
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, MAP, LAND, groundAt, groundKind, hfKind, baseAt, renderer};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';

function look(){ const {W,MAP:M,groundAt,groundKind,hfKind,baseAt,renderer:R}=window.__acTest, T=window.THREE, root=W.root; root.updateMatrixWorld(true);
  // left out: whatever moves or can be seen through, ink lines, and what is too thin to stand on (wires, bunting, strings of lamps)
  const skip=/^acw-ppl|ink$|^sky|cloud|^sea|surf|foam|water|heat(?!re)|rain|snow|shadow|^gull|pgn|pigeon|flock|windbag|slapmark|wire|bunt|string|bulb|glow|flag|kite|plane|blimp|^acw-land|sigpost|sframe|lamp|lattice|trunk|globe|pole|hydrant|crane|chair|sculpt|^rail|^(tram|car|carnow|jitney|trolley|wheel|gond)(-|$)/i, list=[];
  const nameOf=o=>{ let k=o.name||o.material.name||''; if(!k) try{ k=String(o.material.customProgramCacheKey()).replace(/^acws(n)?-/,'').replace(/^acw-|^bw-/,''); }catch(e){} return k.slice(0,40); };
  for(const g of W.avFar||[]) for(const m of g.ms) m.visible=true;   // (small things of the streets are left undrawn from far away: here all of them count)
  root.traverseVisible(o=>{ if(!o.isMesh || o.geometry.isInstancedBufferGeometry || o.material.side===T.BackSide) return; const n=nameOf(o); if(skip.test(n) || o.material.transparent && !o.material.depthWrite) return;
    for(let k=o;k;k=k.parent) if(/^acw-finds|^acw-air/.test(k.name) || (W.birds||[]).some(b=>b.o===k)) return; list.push([o,n]); });
  const mk=frag=>new T.ShaderMaterial({side:T.DoubleSide, blending:T.NoBlending, uniforms:{uId:{value:0}}, vertexShader:'varying float vY; void main(){ vec4 p=vec4(position,1.0);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p; vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader:'uniform float uId; varying float vY; void main(){ '+frag+' }'});
  const Y='float v=clamp(vY+20.0,0.0,4000.0)*16.0; float a=floor(v/256.0), b=floor(v-a*256.0); gl_FragColor=vec4(b/255.0, mod(a,256.0)/255.0, floor(a/256.0)/255.0, 1.0);', ID='gl_FragColor=vec4(mod(uId,256.0)/255.0, floor(uId/256.0)/255.0, 0.0, 1.0);';
  const sc=new T.Scene(), all=list.map(([o],i)=>{ const my=mk(Y), mi=mk(ID); mi.uniforms.uId.value=i+1; const c=o.isInstancedMesh ? new T.InstancedMesh(o.geometry,my,o.count) : new T.Mesh(o.geometry,my); if(o.isInstancedMesh) c.instanceMatrix=o.instanceMatrix; c.matrixAutoUpdate=false; c.matrix.copy(o.matrixWorld); c.matrixWorld.copy(o.matrixWorld); c.frustumCulled=false; c.userData={my,mi}; sc.add(c); return c; });
  const S=6, N=1024, rt=new T.WebGLRenderTarget(N,N,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}), hy=new Uint8Array(N*N*4), hi=new Uint8Array(N*N*4), out={roofs:0, on:0, sunk:0, high:0, by:{}, worst:[]};
  const cam=new T.OrthographicCamera(0,N*S,0,-N*S,0,4200); cam.up.set(0,0,-1);
  for(let X=M.X0+300;X<M.INLET_X+200;X+=N*S) for(let Z=M.BAY_Z+90;Z<2200;Z+=N*S){ cam.position.set(X,4100,Z); cam.lookAt(X,0,Z); cam.updateMatrixWorld(true); cam.updateProjectionMatrix(); R.setRenderTarget(rt); R.setClearColor(0,0);
    for(const c of all) c.material=c.userData.my; R.clear(); R.render(sc,cam); R.readRenderTargetPixels(rt,0,0,N,N,hy); for(const c of all) c.material=c.userData.mi; R.clear(); R.render(sc,cam); R.readRenderTargetPixels(rt,0,0,N,N,hi); R.setRenderTarget(null);
    const H=new Float32Array(N*N); for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const q=((N-1-j)*N+i)*4; H[j*N+i]=hy[q+3] ? (hy[q]+256*hy[q+1]+65536*hy[q+2])/16-20 : -99; }
    for(let j=2;j<N-2;j++) for(let i=2;i<N-2;i++){ const h=H[j*N+i], x=X+(i+0.5)*S, z=Z+(j+0.5)*S; if(x>M.INLET_X-120 || z>2200) continue; const g=groundAt(x,z), b=baseAt(x,z).y; if(h<b+14 && g<b+14) continue; if(g>b+14 && (groundKind(x,z)!=='roof' || hfKind(x,z)===4)) continue;   // (rails, lamps, trees and poles are perches: a cell each)
      out.roofs++; const d=h-g; if(Math.abs(d)<=3){ out.on++; continue; }
      let edge=false; for(let a=-2;a<=2 && !edge;a++) for(let c=-2;c<=2;c++) if(Math.abs(H[(j+a)*N+i+c]-g)<=10){ edge=true; break; } if(edge && d<0) { out.on++; continue; }   // (within a cell of the roof's edge, or of a slope's eaves)
      const q=((N-1-j)*N+i)*4, n=(list[hi[q]+256*hi[q+1]-1]||[0,'nothing'])[1], k=(d>0 ? 'in ' : 'over ')+n; if(d>0) out.sunk++; else out.high++; const e=out.by[k]=out.by[k]||{n:0,d:0,at:[]}; e.n++; e.d+=d; if(e.n%97===1 && e.at.length<4) e.at.push([Math.round(x),Math.round(z),Math.round(h),Math.round(g)]); } }
  rt.dispose(); return out; }

async function year(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,organ:1,safe:1,at:'1987',found:{now:1,'1927':1,'1929':1,'1932':1}})); });
    const p=await c.newPage(); p.setDefaultTimeout(90000); await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250}); await ready();
    if(y!=='1987'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
    return await p.evaluate(look); } finally{ await b.close(); } }

const t=Date.now(), line=[...YEARS]; let failed=0; await Promise.all([0,1].map(async()=>{ for(let y; (y=line.shift());){ let s, ok=false; try{ const r=await year(y), f=(r.sunk+r.high)/r.roofs; ok=r.roofs>20000 && f<0.03;
      s=`${r.roofs} squares of roof: right on ${(100*r.on/r.roofs).toFixed(1)}%, stands in it on ${(100*r.sunk/r.roofs).toFixed(1)}%, over it on ${(100*r.high/r.roofs).toFixed(1)}%`;
      if(LIST || !ok) s+='\n'+Object.entries(r.by).sort((a,b)=>b[1].n-a[1].n).slice(0,LIST?40:10).map(([k,e])=>`         ${String(e.n).padStart(6)}  ${k}  by ${(e.d/e.n).toFixed(1)}   ${e.at.map(q=>q.join(' ')).join(' | ')}`).join('\n'); }catch(e){ s=String(e.message||e).slice(0,300); }
    if(!ok) failed++; console.log((ok?'  ok   ':'  FAIL ')+y+'  '+s); } }));
server.close(); console.log((failed?'FAIL':'PASS')+': '+YEARS.length+' year'+(YEARS.length>1?'s':'')+' looked at in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(failed?1:0);
