// Is every colour in the picture a colour?
//   node tools/atlantic-city/glow-test.mjs            (every year, two at a time)
//   node tools/atlantic-city/glow-test.mjs 1987 now   (only these)
// The game draws into a picture that can hold more than white and, by mistake, less than black, and its glow spreads both. A stripe
// that comes out below nothing far off, or a hair's tip with no number for a colour, is a blot on the screen. This looks at the town
// from a number of places at four hours of the day, reads that picture dot by dot before the glow, and wants none below nothing and none
// that is no number. (Written on 24 December 2026: the steward's pictures of beach towels shining in blocks from the air.)
import {createServer} from 'node:http'; import {readFile} from 'node:fs/promises'; import {fileURLToPath} from 'node:url'; import {createRequire} from 'node:module'; import {join, normalize, sep} from 'node:path';
const {chromium}=createRequire(import.meta.url)('playwright'), root=fileURLToPath(new URL('../../',import.meta.url));
const want=process.argv.slice(2).filter(a=>!a.startsWith('--')), YEARS=want.length ? want : ['1987','now','1927','1929','1932'];
const AT='  // ---------- read-only, for tests and the curious ----------\n', HOOK='  window.__acTest={W, MAP, LUX, renderer, scene, camera, groundAt, sunTick};\n';
const server=createServer(async(q,a)=>{ const f=normalize(join(root,decodeURIComponent(new URL(q.url,'http://x').pathname))); if(!(f+sep).startsWith(root)){ a.writeHead(403).end(); return; }
  try{ let d=await readFile(f); if(f.endsWith('atlantic-city.html')){ const s=d.toString('utf8'); if(s.split(AT).length!==2) throw Error('no place for the hook'); d=Buffer.from(s.replace(AT,AT+HOOK)); }
    a.writeHead(200,{'content-type':f.endsWith('.html')?'text/html; charset=utf-8':'application/octet-stream'}); a.end(d); }catch(_){ a.writeHead(404).end(); } });
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const at='http://127.0.0.1:'+server.address().port+'/atlantic-city.html';

function look(){ const {W,MAP:M,LUX:L,renderer:R,scene,camera:c,groundAt}=window.__acTest, out={dots:0, below:0, none:0, at:[]}, w=L.w, h=L.h, buf=new Uint16Array(w*h*4);
  // (each of the 65,536 values a dot's colour can have, judged once)
  const half=v=>{ const e=(v>>10)&31, m=v&1023, s=v&32768?-1:1; return e===31 ? NaN : s*(e ? Math.pow(2,e-15)*(1+m/1024) : Math.pow(2,-14)*m/1024); };
  const J=new Uint8Array(65536); for(let v=0;v<65536;v++){ const q=half(v); J[v]=q!==q ? 2 : q<-0.004 ? 1 : 0; }
  // whose dot it is: half of what is drawn is put away, then half of that half, until one thing is left
  const who=(x,y)=>{ let L=[]; scene.traverseVisible(o=>{ if(o.isMesh || o.isPoints || o.isLine || o.isSprite) L.push(o); }); const b4=new Uint16Array(4), bad=()=>{ R.setRenderTarget(L0); R.render(scene,c); R.readRenderTargetPixels(L0,x,y,1,1,b4); R.setRenderTarget(null); return J[b4[0]]||J[b4[1]]||J[b4[2]]; }, L0=window.__acTest.LUX.scene, on=o=>o.layers.enable(0), off=o=>o.layers.disable(0);
    for(let n=0;L.length>1 && n<16;n++){ const a=L.slice(0,L.length>>1), z=L.slice(L.length>>1); a.forEach(off); const still=bad(); a.forEach(on); L=still ? z : a; } const o=L[0]; if(!o) return '?'; let k=o.name, p=o; while(p && !k){ k=p.name; p=p.parent; } let ck=''; try{ ck=String(o.material.customProgramCacheKey()).slice(0,60); }catch(e){} return (k||'-')+' / '+(o.material.name||o.material.type)+' '+ck; };
  const views=[]; for(const x of [-5600,-1200,3200]) views.push([x,420,1500, x-300,0,500],[x,900,700, x+900,0,500],[x+100,75,430, x+700,30,560],[x,260,-1200, x+500,60,-200]);
  const b=W.birds[0].o, p=new window.THREE.Vector3(); b.getWorldPosition(p); for(const [a,d] of [[0,40],[2.1,60],[4.2,90],[1,160]]) views.push([p.x+Math.sin(a)*d,p.y+16,p.z+Math.cos(a)*d, p.x,p.y+4,p.z]);
  for(const v of views){ c.position.set(v[0],v[1],v[2]); c.lookAt(v[3],v[4],v[5]); c.updateMatrixWorld(true); R.setRenderTarget(L.scene); R.render(scene,c); R.readRenderTargetPixels(L.scene,0,0,w,h,buf); R.setRenderTarget(null);
    let bad=0, px=0, one=''; for(let i=0;i<buf.length;i+=4){ const k=Math.max(J[buf[i]],J[buf[i+1]],J[buf[i+2]]); if(k){ bad++; if(k===2) out.none++; else out.below++; if(bad===1) px=i>>2; if(!one) one=((i>>2)%w)+','+(h-1-((i>>2)/w|0))+' = '+[0,1,2].map(c=>half(buf[i+c]).toFixed(3)).join(' '); } } out.dots+=w*h; if(bad) out.at.push(v.map(Math.round).join(' ')+': '+bad+' (dot '+one+', drawn by '+who(px%w,px/w|0)+')'); }
  return out; }

async function year(y){ const b=await chromium.launch({args:['--no-sandbox','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  try{ const c=await b.newContext({viewport:{width:320,height:200},hasTouch:true}); await c.addInitScript(()=>{ if(!localStorage.getItem('acw_road')) localStorage.setItem('acw_road', JSON.stringify({told:1,ray:1,rayMet:1,dump:1,trunk:1,organ:1,safe:1,at:'1987'})); });
    const p=await c.newPage(), errs=[]; p.on('pageerror',e=>errs.push(String(e).slice(0,200))); p.on('console',m=>{ if(/shader|program/i.test(m.text()) && /error/i.test(m.text())) errs.push(m.text().slice(0,300)); }); p.setDefaultTimeout(90000); await p.goto(at,{waitUntil:'domcontentloaded'});
    const ready=()=>p.waitForFunction(()=>window.srWorld && srWorld.built && document.getElementById('acwcover').classList.contains('ready'),null,{polling:250}); await ready();
    if(y!=='1987'){ await p.evaluate(y=>document.querySelector('#acwcover [data-y="'+y+'"]').click(),y); await p.waitForFunction(y=>srWorld.year===y,y,{polling:250}); await ready(); }
    await p.waitForFunction(()=>window.__acTest.LUX.ok===true && window.__acTest.LUX.w>8,null,{polling:250});
    const all={dots:0,below:0,none:0,at:[]}; for(const t of [7,13,18.7,23]){ await p.evaluate(t=>{ window.__acTest.W.hour=t; },t); await p.waitForTimeout(400); const r=await p.evaluate(look); all.dots+=r.dots; all.below+=r.below; all.none+=r.none; for(const a of r.at) all.at.push(t+' h, from '+a); }
    const ok=all.dots>1e6 && all.below<all.dots/2e5   // (a dot or two at a lamp's edge: the guard before the glow, luxGuard, has those)
       && !all.none && !errs.length; return {ok, text:'  '+(ok?'ok':'FAIL')+' '+y+'  '+all.dots+' dots looked at: '+all.below+' colours below nothing, '+all.none+' that are no number'+(errs.length?'  '+errs.join(' | '):'')+all.at.slice(0,12).map(a=>'\n         '+a).join('')};
  }finally{ await b.close(); } }
const t0=Date.now(), todo=YEARS.slice(), res=[]; const hand=async()=>{ while(todo.length){ const y=todo.shift(); let r; try{ r=await year(y); }catch(e){ r={ok:false,text:'  FAIL '+y+'  '+String(e).slice(0,300)}; } console.log(r.text); res.push(r.ok); } };
await Promise.all([hand(),hand()]); server.close(); const bad=res.filter(x=>!x).length; console.log((bad?'FAIL':'PASS')+': '+res.length+' years looked at in '+Math.round((Date.now()-t0)/1000)+' s'); process.exit(bad?1:0);
