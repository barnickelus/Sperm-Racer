// Does anybody who sits or lies down go through what is under them, or through somebody else?
//   node tools/atlantic-city/rest-test.mjs            (all five years, two at a time)
//   node tools/atlantic-city/rest-test.mjs 1987       (only this one)
// A person is one figure bent by the graphics card (PPL_VTX in e_people.js), so the code cannot say where a foot ends up. This asks
// the card itself: it runs the figure's own sums and reads every point back. Then: how far each point is under the sand, the towel,
// the seat or the floor; which two people share the same small piece of air; and whether two towels overlap, or a pole stands in one.
// It needs Playwright and its Chromium; it is run by hand before a version goes anywhere, like overlap-test.mjs.
// (The built page carries no test hooks. This server adds one to its own copy as it hands the page out.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const want=process.argv.slice(2).filter(a=>!a.startsWith('--')), YEARS=want.length ? want : ['1987','now','1927','1929','1932'];
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, MAP, PPL, sandY, renderer};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';

// in the page: every point of these people, in the world (x, y, z, which part of the body; 99: the one point in the middle of a skirt's
// underside, which is put deep in the ground on purpose, so that nothing of the underside shows: e_people.js, the cloth)
function points(list){ const {PPL,renderer:R}=window.__acTest, gl=R.getContext(), pr=R.properties.get(PPL.mf), prog=pr.program||pr.currentProgram;
  let vs=gl.getShaderSource(prog.vertexShader); const end=vs.lastIndexOf('}'), top=vs.indexOf('\n',vs.indexOf('#define varying'))+1; vs=vs.slice(0,top)+'out vec4 tfO;\n'+vs.slice(top,end)+'\n tfO=vec4(bp,aPS.x>9.5 && length(vLn.xz)<0.1 ? 99.0 : aPS.x);\n}';
  const mk=(t,s)=>{ const q=gl.createShader(t); gl.shaderSource(q,s); gl.compileShader(q); if(!gl.getShaderParameter(q,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(q).slice(0,300)); return q; };
  const P=gl.createProgram(); gl.attachShader(P,mk(gl.VERTEX_SHADER,vs)); gl.attachShader(P,mk(gl.FRAGMENT_SHADER,'#version 300 es\nprecision highp float; out vec4 c; void main(){ c=vec4(1.0); }')); gl.transformFeedbackVaryings(P,['tfO'],gl.INTERLEAVED_ATTRIBS); gl.linkProgram(P); if(!gl.getProgramParameter(P,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(P));
  gl.useProgram(P); for(let k=0,n=gl.getProgramParameter(P,gl.ACTIVE_UNIFORMS);k<n;k++){ const a=gl.getActiveUniform(P,k), nm=a.name.replace(/\[0\]$/,''), loc=gl.getUniformLocation(P,a.name), v=pr.uniforms[nm]&&pr.uniforms[nm].value; if(v==null) continue;
    if(a.type===gl.FLOAT){ if(typeof v==='number') gl.uniform1f(loc,v); } else if(a.type===gl.FLOAT_VEC2) gl.uniform2f(loc,v.x,v.y); else if(a.type===gl.FLOAT_VEC3){ if(Array.isArray(v)) gl.uniform3fv(loc,v.flatMap(q=>[q.x,q.y,q.z])); else if(v.isColor) gl.uniform3f(loc,v.r,v.g,v.b); else gl.uniform3f(loc,v.x,v.y,v.z); }
    else if(a.type===gl.FLOAT_VEC4 && !Array.isArray(v)) gl.uniform4f(loc,v.x,v.y,v.z,v.w); else if(a.type===gl.FLOAT_MAT4 && v.elements) gl.uniformMatrix4fv(loc,false,v.elements); }
  const by=new Map(), out=new Map(), bufs=[], vao=gl.createVertexArray(); gl.bindVertexArray(vao); for(const r of list){ if(!by.has(r.gA)) by.set(r.gA,[]); by.get(r.gA).push(r); }
  for(const [src,L] of by){ const m=PPL.meshes.find(q=>q.name.startsWith('acw-ppl-'+(L[0].wear||L[0].kind)+':') && /-near$/.test(q.name)); if(!m) continue; const g=m.geometry, n=g.attributes.position.count;
    const A=(name,arr,size,div)=>{ const loc=gl.getAttribLocation(P,name); if(loc<0) return; const b=gl.createBuffer(); bufs.push(b); gl.bindBuffer(gl.ARRAY_BUFFER,b); gl.bufferData(gl.ARRAY_BUFFER,arr,gl.STREAM_DRAW); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc,size,gl.FLOAT,false,0,0); gl.vertexAttribDivisor(loc,div); };
    for(const k of ['position','normal','aPS']){ const a=g.attributes[k]; A(k,Float32Array.from(a.array),a.itemSize,0); }
    for(let c=0;c<L.length;c+=64){ const part=L.slice(c,c+64); for(const k in src.attributes){ const a=src.attributes[k], z=a.itemSize, arr=new Float32Array(part.length*z); part.forEach((r,j)=>{ for(let e=0;e<z;e++) arr[j*z+e]=a.array[r.gi*z+e]; }); A(k,arr,z,1); }
      const tb=gl.createBuffer(), tf=gl.createTransformFeedback(), N=n*part.length*4, res=new Float32Array(N); gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,tb); gl.bufferData(gl.TRANSFORM_FEEDBACK_BUFFER,N*4,gl.STREAM_READ); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,tf); gl.bindBufferBase(gl.TRANSFORM_FEEDBACK_BUFFER,0,tb);
      gl.enable(gl.RASTERIZER_DISCARD); gl.beginTransformFeedback(gl.POINTS); gl.drawArraysInstanced(gl.POINTS,0,n,part.length); gl.endTransformFeedback(); gl.disable(gl.RASTERIZER_DISCARD); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK,null);
      gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,tb); gl.getBufferSubData(gl.TRANSFORM_FEEDBACK_BUFFER,0,res); gl.bindBuffer(gl.TRANSFORM_FEEDBACK_BUFFER,null); gl.deleteBuffer(tb); gl.deleteTransformFeedback(tf); part.forEach((r,j)=>out.set(r,res.subarray(j*n*4,(j+1)*n*4))); } }
  gl.bindVertexArray(null); gl.deleteVertexArray(vao); bufs.forEach(b=>gl.deleteBuffer(b)); gl.deleteProgram(P); R.state.reset(); const e=gl.getError(); if(e) throw Error('the graphics card says '+e); return out; }

function look(){ const {W,MAP:M,PPL,sandY,renderer}=window.__acTest, T=window.THREE, L=PPL.rec.filter(r=>r.gA && !r.away && r.L<=0.5 && (r.pose===2 || r.pose===6 || r.pose===7) && r.where!=='ride'), pts=points(L);
  const out={rest:L.length, kinds:{}, deep:[], share:[], cloth:0, clothBad:[]};
  // how deep: under the sand (or the towel on it), under the boards, or into the seat
  const cells=new Map(), SZ=1.5; for(const r of L){ const P=pts.get(r); if(!P) continue; const k=r.where+(r.deck?' chair':'')+' '+(r.pose===2?'sitting':r.pose===6?'lying':'on the ground'); out.kinds[k]=(out.kinds[k]||0)+1; let worst=0, what='';
    const sand=r.where==='beach', up=sand && !r.deck ? r.y-sandY(r.x,r.z) : 0, fl=16<=(r.do||0) ? Math.floor(r.do/16)*0.5 : 9.2, s=Math.sin(r.hd), c=Math.cos(r.hd), mine=new Set();
    for(let i=0;i<P.length;i+=4){ const x=P[i], y=P[i+1], z=P[i+2], part=Math.round(P[i+3]); if(part>10) continue; const floor=sand ? sandY(x,z)+up : r.pose===2 ? r.y-fl : r.y; let d=floor-y, on='under'; if(r.pose===2 && part===0){ const ahead=(x-r.x)*s+(z-r.z)*c; if(ahead<3 && r.y-y>d && y>r.y-6){ d=r.y-y; on='in the seat'; } }
      if(d>worst){ worst=d; what=(part===6||part===7?'foot':part===8||part===9?'hand':part===10?'skirt':part===1||part===2?'leg':part===0?'body':'arm')+' '+on; }
      mine.add(Math.floor(x/SZ)+','+Math.floor(y/SZ)+','+Math.floor(z/SZ)); }
    if(worst>1.3) out.deep.push([k,r.kind,what,+worst.toFixed(1),Math.round(r.x),Math.round(r.z)]);
    for(const q of mine){ if(!cells.has(q)) cells.set(q,[]); cells.get(q).push(r); } }
  const pair=new Map(), id=new Map(L.map((r,i)=>[r,i])); for(const a of cells.values()) if(a.length>1) for(let i=0;i<a.length;i++) for(let j=i+1;j<a.length;j++){ const k=id.get(a[i])+','+id.get(a[j]); pair.set(k,(pair.get(k)||0)+1); }
  for(const [k,n] of pair) if(n>14){ const [i,j]=k.split(',').map(q=>L[+q]); out.share.push([i.where,i.kind+' and '+j.kind,n+' places',Math.round(i.x),Math.round(i.z)]); }
  // the towels: none over another, and no umbrella's pole through one
  const m4=new T.Matrix4(), B=[]; W.root.traverse(o=>{ if(!o.isInstancedMesh || !/^blanket$/.test(o.name)) return; for(let i=0;i<o.count;i++){ o.getMatrixAt(i,m4); const e=m4.elements, u=[e[0],e[2]], v=[e[8],e[10]], hx=Math.hypot(...u)/2, hz=Math.hypot(...v)/2; if(hx<4 || hz<4) continue; B.push({x:e[12],z:e[14],hx,hz,ax:[u[0]/hx/2,u[1]/hx/2],az:[v[0]/hz/2,v[1]/hz/2]}); } });
  out.cloth=B.length; const hit=(a,b)=>{ const dx=b.x-a.x, dz=b.z-a.z; if(Math.hypot(dx,dz)>80) return false; for(const q of [a.ax,a.az,b.ax,b.az]){ const w=k=>k.hx*Math.abs(k.ax[0]*q[0]+k.ax[1]*q[1])+k.hz*Math.abs(k.az[0]*q[0]+k.az[1]*q[1]); if(Math.abs(dx*q[0]+dz*q[1])>w(a)+w(b)-0.4) return false; } return true; };
  for(let i=0;i<B.length;i++){ for(let j=i+1;j<B.length;j++) if(hit(B[i],B[j])) out.clothBad.push(['two towels',Math.round(B[i].x),Math.round(B[i].z)]); for(const u of W.umbrellas) if(hit(B[i],{x:u[0],z:u[2],hx:1.2,hz:1.2,ax:[1,0],az:[0,1]})) out.clothBad.push(['a pole in a towel',Math.round(u[0]),Math.round(u[2])]); }
  out.deep.sort((a,b)=>b[3]-a[3]); return out; }

async function year(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,safe:1,organ:1,at:'1987',found:{1987:1,now:1,1927:1,1929:1,1932:1},seen:{}})); });
    const p=await c.newPage(); p.setDefaultTimeout(90000); await p.goto(at,{waitUntil:'domcontentloaded'}); const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready') && !document.getElementById('acwcover').classList.contains('busy'),null,{polling:250}); await ready();
    if(y!=='1987'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
    await p.evaluate(()=>document.querySelector('#acwcover [data-b="0"]').click()); await p.waitForTimeout(900); await p.addScriptTag({content:points.toString()}); return await p.evaluate(look); } finally{ await b.close(); } }

const t=Date.now(), line=[...YEARS]; let failed=0; await Promise.all([0,1].map(async()=>{ for(let y; (y=line.shift());){ let s, ok=false; try{ const r=await year(y), bad=[...r.deep,...r.share,...r.clothBad]; ok=r.rest>3 && !bad.length;   // (in the winter of 2027 hardly anybody sits down)
      s=`${r.rest} people at rest (${Object.entries(r.kinds).map(q=>q[1]+' '+q[0]).join(', ')}): ${r.deep.length} go through what is under them, ${r.share.length} pairs through each other; ${r.cloth} towels and blankets, ${r.clothBad.length} badly laid`+bad.slice(0,12).map(q=>'\n        '+q.join(' ')).join(''); }catch(e){ s='it could not be looked at: '+e.message.split('\n')[0].slice(0,300); }
    if(!ok) failed++; console.log((ok?'  ok   ':'  FAIL ')+y+'  '+s); } }));
server.close(); console.log((failed?'FAIL':'PASS')+': '+YEARS.length+' year'+(YEARS.length>1?'s':'')+' looked at in '+Math.round((Date.now()-t)/1000)+' s'); process.exit(failed?1:0);
