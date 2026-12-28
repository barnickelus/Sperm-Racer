// Can a bird fly where there is nothing?
//   node tools/atlantic-city/air-test.mjs            (every year, two at a time)
//   node tools/atlantic-city/air-test.mjs now 1927   (only these)      --list: all it found, and where
// The birds' map knows, for most of what stands in the town, only how high it goes: a beam, a sign or a roof on posts was solid down
// to the ground, an invisible wall. This looks straight up from the ground, writes down the lowest drawn thing overhead in squares of
// six units, and asks of every square the birds are kept out of whether there is anything there. A square counts when its lowest thing
// hangs 45 or more over the ground, nothing stands within 13 of it at walking height (the map's own squares are 12 wide, so along a wall
// there is always a margin), and one can get to it from the open (so not the inside of a house).
// And the other way round: where the map says a thing hangs, is what is drawn under it out of a bird's way? (An elephant's toes, a shop's
// open door and the like come to a hundred squares or two. Under the carousel's roof its horses go round, and that is no way through:
// the roof is known by the names of its parts.)
// (Written on 28 December 2026: the steward's picture of Tony before the Grand Pier's gate in 2027. "You cant fly through this currently".)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const args=process.argv.slice(2), want=args.filter(a=>!a.startsWith('--')), LIST=args.includes('--list'), YEARS=want.length ? want : ['1987','now','1927','1929','1932'];
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, MAP, LAND, groundAt, groundKind, hfKind, baseAt, renderer, HF, ROOM, roomBuild, roomFor};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';

function look(){ const {W,MAP:M,groundAt,groundKind,hfKind,baseAt,renderer:R,HF,ROOM,roomBuild,roomFor}=window.__acTest, T=window.THREE, root=W.root; root.updateMatrixWorld(true);
  // left out: whatever moves or can be seen through, ink lines, and what is too thin to stand on (wires, bunting, strings of lamps)
  const skip=/^acw-ppl|ink$|^sky|cloud|^sea|surf|foam|water|heat(?!re)|rain|snow|shadow|^gull|pgn|pigeon|flock|windbag|slapmark|wire|bunt|string|bulb|glow|flag|kite|plane|blimp|^acw-land|sigpost|sframe|lamp|lattice|trunk|globe|pole|hydrant|crane|chair|sculpt|^rail|^(tram|car|carnow|jitney|trolley|wheel|gond)(-|$)/i, list=[];
  const nameOf=o=>{ let k=o.name||o.material.name||''; if(!k) try{ k=String(o.material.customProgramCacheKey()).replace(/^acws(n)?-/,'').replace(/^acw-|^bw-/,''); }catch(e){} return k.slice(0,40); };
  for(const g of W.avFar||[]) for(const m of g.ms) m.visible=true;   // (small things of the streets are left undrawn from far away: here all of them count)
  root.traverseVisible(o=>{ if(!o.isMesh || o.geometry.isInstancedBufferGeometry || o.material.side===T.BackSide) return; const n=nameOf(o); if(skip.test(n) || o.material.transparent && !o.material.depthWrite) return;
    for(let k=o;k;k=k.parent) if(/^acw-finds|^acw-air/.test(k.name) || (W.birds||[]).some(b=>b.o===k)) return; list.push([o,n]); });
  const CUT={value:46};
  const mk=frag=>new T.ShaderMaterial({side:T.DoubleSide, blending:T.NoBlending, uniforms:{uId:{value:0},uCut:CUT}, vertexShader:'varying float vY; void main(){ vec4 p=vec4(position,1.0);\n#ifdef USE_INSTANCING\np=instanceMatrix*p;\n#endif\np=modelMatrix*p; vY=p.y; gl_Position=projectionMatrix*viewMatrix*p; }', fragmentShader:'uniform float uId; uniform float uCut; varying float vY; void main(){ if(vY<uCut) discard; '+frag+' }'});
  const Y='float v=clamp(vY+20.0,0.0,4000.0)*16.0; float a=floor(v/256.0), b=floor(v-a*256.0); gl_FragColor=vec4(b/255.0, mod(a,256.0)/255.0, floor(a/256.0)/255.0, 1.0);', ID='gl_FragColor=vec4(mod(uId,256.0)/255.0, floor(uId/256.0)/255.0, 0.0, 1.0);';
  const sc=new T.Scene(), all=list.map(([o],i)=>{ const my=mk(Y), mi=mk(ID); mi.uniforms.uId.value=i+1; const c=o.isInstancedMesh ? new T.InstancedMesh(o.geometry,my,o.count) : new T.Mesh(o.geometry,my); if(o.isInstancedMesh) c.instanceMatrix=o.instanceMatrix; c.matrixAutoUpdate=false; c.matrix.copy(o.matrixWorld); c.matrixWorld.copy(o.matrixWorld); c.frustumCulled=false; c.userData={my,mi}; sc.add(c); return c; });
  if(!ROOM.g) roomBuild();
  // the open air at walking height: from everywhere the birds may go, through every square nothing stands in
  const C=ROOM.C, rn=ROOM.nx*ROOM.nz, open=new Uint8Array(rn), que=new Int32Array(rn); let qa=0, qb=0; const full=q=>ROOM.g[q>>3]>>(q&7)&1;
  const solid=(x,z)=>{ const g=groundAt(x,z); return g>baseAt(x,z).y+16; }; const col=new Map();
  for(let j=0;j<ROOM.nz;j++) for(let i=0;i<ROOM.nx;i++){ const q=j*ROOM.nx+i; if(full(q)) continue; const x=ROOM.X0+(i+.5)*C, z=ROOM.Z0+(j+.5)*C, k=Math.floor((z-HF.Z0)/HF.C)*HF.nx+Math.floor((x-HF.X0)/HF.C); let s=col.get(k); if(s===undefined){ s=solid(x,z); col.set(k,s); } if(!s){ open[q]=1; que[qb++]=q; } }
  while(qa<qb){ const q=que[qa++], i=q%ROOM.nx; for(const e of [i?-1:0,i<ROOM.nx-1?1:0,-ROOM.nx,ROOM.nx]){ const w=q+e; if(!e || w<0 || w>=rn || open[w] || full(w)) continue; open[w]=1; que[qb++]=w; } }
  const S=6, N=1024, rt=new T.WebGLRenderTarget(N,N,{minFilter:T.NearestFilter,magFilter:T.NearestFilter}), hy=new Uint8Array(N*N*4), hi=new Uint8Array(N*N*4), out={n:0, bad:0, thru:0, by:{}, gone:{}};
  const cam=new T.OrthographicCamera(0,N*S,N*S,0,0,4200); cam.up.set(0,0,1);
  // (looking up, with the shore upward in the picture: x runs the other way)
  for(let X=M.X0+300;X<M.INLET_X+200;X+=N*S) for(let Z=M.BAY_Z+90;Z<2200;Z+=N*S) for(const cut of [46,22]){ CUT.value=cut; cam.left=-N*S; cam.right=0; cam.bottom=0; cam.top=N*S; cam.position.set(X,-100,Z); cam.lookAt(X,4000,Z); cam.updateMatrixWorld(true); cam.updateProjectionMatrix(); R.setRenderTarget(rt); R.setClearColor(0,0);
    const e=new T.Vector3(1,0,0).transformDirection(cam.matrixWorldInverse).x>0; if(e){ cam.left=0; cam.right=N*S; cam.updateProjectionMatrix(); }
    for(const c of all) c.material=c.userData.my; R.clear(); R.render(sc,cam); R.readRenderTargetPixels(rt,0,0,N,N,hy); for(const c of all) c.material=c.userData.mi; R.clear(); R.render(sc,cam); R.readRenderTargetPixels(rt,0,0,N,N,hi); R.setRenderTarget(null);
    for(let j=0;j<N;j++) for(let i=0;i<N;i++){ const x=X+(i+0.5)*S, z=Z+(j+0.5)*S; if(x>M.INLET_X-120 || z>2200) continue; const b=baseAt(x,z).y; if((b>=20)!==(cut===46)) continue; const g=groundAt(x,z); if(g<b+45) continue; const ri=Math.floor((x-ROOM.X0)/C), rj=Math.floor((z-ROOM.Z0)/C); if(ri<0||rj<0||ri>=ROOM.nx||rj>=ROOM.nz) continue; out.n++;
      const hc=Math.floor((z-HF.Z0)/HF.C)*HF.nx+Math.floor((x-HF.X0)/HF.C), u=HF.u.get(hc), q=(j*N+(e?i:N-1-i))*4, h=hy[q+3] ? (hy[q]+256*hy[q+1]+65536*hy[q+2])/16-20 : 9999, name=()=>h>9000 ? 'nothing' : (list[hi[q]+256*hi[q+1]-1]||[0,'?'])[1];
      const put=(K,n)=>{ const E=out[K][n]=out[K][n]||{n:0,at:[]}; E.n++; if(!E.at.some(p=>Math.hypot(p[0]-x,p[1]-z)<260)) E.at.push([Math.round(x),Math.round(z),Math.round(h>9000?-1:h-b),Math.round(g-b),hfKind(x,z)]); };
      if(u && Math.max(b,u.s)<b+16){   // (known to hang: then nothing drawn may be in the way under it)
        const lo=Math.min(...u.L.map(l=>l[1])); if(h<lo-15 && h<9000 || h>=lo-15 && !open[rj*ROOM.nx+ri] && lo>b+44 && hfKind(x,z)!==5 && hfKind(x,z)!==3 && ![M.PACIFIC,M.ATLANTIC,M.ARCTIC].some(a=>Math.abs(z-a)<128)){   // (the roadways are shut to those on foot, not to birds; an umbrella has its people under it)
          const sh=h>=lo-15, n=name(); if(!sh || lo>b+75 && !/^(acw-carousel|cr(lid|crown|ribs|drum|top))$/.test(n)) out.thru++; put('gone',(sh ? 'shut in, under ' : '')+n); } continue; }
      if(!open[rj*ROOM.nx+ri] || !roomFor(x,z,13)) continue; const kd=hfKind(x,z); if(kd===3 || kd===4 || HF.h[hc]<g-1) continue;   // (a lamp and a pole are thinner than what is looked at here; the hills behind the town are not in the map)
      if(h<b+45) continue; out.bad++; put('by',name()); } }
  rt.dispose(); return out; }

async function year(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,organ:1,safe:1,at:'1987',found:{now:1,'1927':1,'1929':1,'1932':1}})); });
    const p=await c.newPage(); p.setDefaultTimeout(90000); await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250}); await ready();
    if(y!=='1987'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
    return await p.evaluate(look); } finally{ await b.close(); } }

const t=Date.now(), line=[...YEARS], MAX=80, THRU=400; let failed=0; await Promise.all([0,1].map(async()=>{ for(let y; (y=line.shift());){ let s, ok=false; try{ const r=await year(y); ok=r.n>20000 && r.bad<MAX && r.thru<THRU;
      s=`${r.n} squares the birds are kept out of: ${r.bad} with nothing there; and ${r.thru} where they can go through what is drawn`;
      if(LIST || !ok) s+='\n'+[...Object.entries(r.by).map(([k,e])=>['nothing there, under '+k,e]), ...Object.entries(r.gone).map(([k,e])=>['goes through '+k,e])].sort((a,b)=>b[1].n-a[1].n).slice(0,LIST?60:14).map(([k,e])=>`         ${String(e.n).padStart(6)}  ${k}   ${e.at.slice(0,LIST?9:4).map(q=>q.join(' ')).join(' | ')}`).join('\n'); }catch(e){ s=String(e.message||e).slice(0,300); }
    if(!ok) failed++; console.log((ok?'  ok   ':'  FAIL ')+y+'  '+s); } }));
server.close(); console.log((failed?'FAIL':'PASS')+': '+YEARS.length+' year'+(YEARS.length>1?'s':'')+' looked at in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(failed?1:0);
