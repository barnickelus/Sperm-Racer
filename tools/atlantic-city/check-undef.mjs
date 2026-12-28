// Run with node tools/atlantic-city/check-undef.mjs [page.html]. No packages or browser needed.
// Every name the world uses is a name somebody made. A note begun in the middle of a line ("// so ...") swallows whatever code stands
// after it on that line; the file still reads as good grammar, and the game stops only when a bird comes to that very spot: on
// 27 December 2026 "const r=B.r" had gone that way, and whoever dived into a wall was told "Can't find variable: r" and stood still.
// So the page is read as a program reads it (with the parser that comes inside node), and every name is looked for where it can be seen.
import {readFileSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
if(!process.execArgv.includes('--expose-internals')){ const r=spawnSync(process.execPath,['--expose-internals',fileURLToPath(import.meta.url),...process.argv.slice(2)],{stdio:'inherit'}); process.exit(r.status==null?1:r.status); }
const acorn=createRequire(import.meta.url)('internal/deps/acorn/acorn/dist/acorn');
const page=readFileSync(process.argv[2]||new URL('../../atlantic-city.html',import.meta.url),'utf8');
const at=page.indexOf('const ACW=(function(){'), a=page.lastIndexOf('<script',at), i=page.indexOf('>',a)+1, j=page.indexOf('</script>',at), b0=page.indexOf('/* ACW:BEGIN */')>=0 ? page.indexOf('/* ACW:BEGIN */') : at, b1=page.indexOf('/* ACW:END */',at);
if(at<0 || a<0 || j<0 || b1<0) throw new Error('Rebuild: the world was not found in the page');
const body=page.slice(i,j), line0=page.slice(0,i).split('\n').length, notes=[], tree=acorn.parse(body,{ecmaVersion:'latest',sourceType:'script',locations:true,allowReturnOutsideFunction:true,onComment:(b,t,s,e,l)=>{ if(!b) notes.push([t,s,l.line]); }});
// what is there without anybody having made it: the language's own, the browser's, and three.js (a script of its own before this one)
const GIVEN=new Set([...Object.getOwnPropertyNames(globalThis),'arguments','undefined','window','document','navigator','location','screen','history','self','top','parent','localStorage','sessionStorage','indexedDB','caches','requestAnimationFrame','cancelAnimationFrame','devicePixelRatio','innerWidth','innerHeight','matchMedia','addEventListener','removeEventListener','getComputedStyle','alert','confirm','prompt','open','close','scrollTo','Image','Audio','AudioContext','webkitAudioContext','OfflineAudioContext','webkitOfflineAudioContext','AudioWorkletNode','AudioBuffer','MediaRecorder','MediaStream','MediaSource','XMLHttpRequest','FileReader','Path2D','OffscreenCanvas','ImageData','ImageBitmap','createImageBitmap','HTMLElement','HTMLCanvasElement','HTMLImageElement','Element','Node','DOMParser','XMLSerializer','MutationObserver','ResizeObserver','IntersectionObserver','PointerEvent','TouchEvent','MouseEvent','KeyboardEvent','FontFace','CSS','speechSynthesis','SpeechSynthesisUtterance','THREE','visualViewport','ClipboardItem','DeviceOrientationEvent','DeviceMotionEvent','WebGLRenderingContext','WebGL2RenderingContext','requestIdleCallback','DOMMatrix','DOMPoint','isSecureContext','getSelection','CustomEvent','Worker','process']);
const scope=(up,fn)=>({up,fn:fn||(up&&up.fn),names:new Set(),own:new Map()}), kids=n=>{ const o=[]; for(const k in n){ if(k==='loc'||k==='start'||k==='end'||k==='type') continue; const v=n[k]; if(Array.isArray(v)){ for(const q of v) if(q && q.type) o.push(q); } else if(v && v.type) o.push(v); } return o; };
const uses=[], calls=[], asked=new Set();   // (asked: names first asked after with typeof, which may well not be there)
// the names a pattern makes, and what is worked out inside it (its defaults, its keys)
const bind=(p,S,inner)=>{ if(!p) return; if(p.type==='Identifier') S.names.add(p.name); else if(p.type==='ObjectPattern') for(const q of p.properties){ if(q.type==='RestElement') bind(q.argument,S,inner); else { if(q.computed) inner.push(q.key); bind(q.value,S,inner); } } else if(p.type==='ArrayPattern') for(const q of p.elements) bind(q,S,inner); else if(p.type==='AssignmentPattern'){ inner.push(p.right); bind(p.left,S,inner); } else if(p.type==='RestElement') bind(p.argument,S,inner); };
// first what each block makes, wherever in it; then what it uses
const hoist=(n,F)=>{ if(!n) return; if(/Function/.test(n.type)) return; if(n.type==='VariableDeclaration' && n.kind==='var') for(const d of n.declarations) bind(d.id,F,[]); if(n.type==='ClassBody') return; for(const k of kids(n)) hoist(k,F); };
const block=(list,S)=>{ for(const n of list) if(n.type==='FunctionDeclaration'||n.type==='ClassDeclaration') S.names.add(n.id.name); else if(n.type==='VariableDeclaration' && n.kind!=='var') for(const d of n.declarations){ bind(d.id,S,[]); if(n.kind==='const' && d.id.type==='Identifier' && d.init && d.init.type==='ObjectExpression') S.own.set(d.id.name, d.init.properties.some(q=>q.type!=='Property' || q.computed) ? null : new Set(d.init.properties.map(q=>q.key.name ?? String(q.key.value)))); } };
const func=(n,S)=>{ const F=scope(S); if(n.type==='FunctionExpression' && n.id) F.names.add(n.id.name); if(n.type!=='ArrowFunctionExpression') F.names.add('arguments'); const inner=[]; for(const p of n.params) bind(p,F,inner); hoist(n.body,F); for(const q of inner) walk(q,F); if(n.body.type==='BlockStatement'){ block(n.body.body,F); for(const q of n.body.body) walk(q,F); } else walk(n.body,F); };
function walk(n,S){ if(!n) return; switch(n.type){
  case 'Identifier': uses.push([n,S]); return;
  case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression': func(n,S); return;
  case 'ClassDeclaration': case 'ClassExpression': { const C=scope(S); if(n.id) C.names.add(n.id.name); walk(n.superClass,C); for(const m of n.body.body){ if(m.computed) walk(m.key,C); if(m.type==='StaticBlock'){ const B=scope(C); block(m.body,B); for(const q of m.body) walk(q,B); } else walk(m.value,C); } return; }
  case 'VariableDeclaration': for(const d of n.declarations){ const inner=[]; bind(d.id,{names:new Set()},inner); for(const q of inner) walk(q,S); walk(d.init,S); } return;
  case 'BlockStatement': { const B=scope(S); block(n.body,B); for(const q of n.body) walk(q,B); return; }
  case 'SwitchStatement': { walk(n.discriminant,S); const B=scope(S); for(const c of n.cases) block(c.consequent,B); for(const c of n.cases){ walk(c.test,B); for(const q of c.consequent) walk(q,B); } return; }
  case 'ForStatement': { const B=scope(S); if(n.init) block([n.init],B); walk(n.init,B); walk(n.test,B); walk(n.update,B); walk(n.body,B); return; }
  case 'ForInStatement': case 'ForOfStatement': { const B=scope(S); block([n.left],B); walk(n.right,B); walk(n.left,B); walk(n.body,B); return; }
  case 'CatchClause': { const B=scope(S), inner=[]; bind(n.param,B,inner); for(const q of inner) walk(q,B); block(n.body.body,B); for(const q of n.body.body) walk(q,B); return; }
  // (what a thing written out as {a:…, b:…} can be asked to do: what stands in it, and what is put into it later)
  case 'CallExpression': { const c=n.callee; if(c.type==='MemberExpression' && !c.computed && c.object.type==='Identifier') calls.push([c.object.name,c.property.name,S,c]); if(c.type==='MemberExpression' && c.object.name==='Object' && c.property.name==='assign' && n.arguments[0] && n.arguments[0].type==='Identifier') calls.push([n.arguments[0].name,null,S,c]); for(const k of kids(n)) walk(k,S); return; }
  case 'AssignmentExpression': { const l=n.left; if(l.type==='MemberExpression' && l.object.type==='Identifier') calls.push([l.object.name,l.computed ? null : '='+l.property.name,S,l]); for(const k of kids(n)) walk(k,S); return; }
  case 'MemberExpression': walk(n.object,S); if(n.computed) walk(n.property,S); return;
  case 'Property': if(n.computed) walk(n.key,S); walk(n.value,S); return;
  case 'LabeledStatement': walk(n.body,S); return; case 'BreakStatement': case 'ContinueStatement': case 'MetaProperty': return;
  case 'UnaryExpression': if(n.operator==='typeof' && n.argument.type==='Identifier'){ asked.add(n.argument.name); return; } walk(n.argument,S); return;
  default: for(const k of kids(n)) walk(k,S); } }
const G=scope(null); hoist(tree,G); block(tree.body,G); for(const n of tree.body) walk(n,G);
const bad=new Map(); let seen=0; for(const [n,S] of uses){ const p=i+n.start; if(p<b0 || p>b1) continue; seen++; let q=S; while(q && !q.names.has(n.name)) q=q.up; if(q || GIVEN.has(n.name) || asked.has(n.name)) continue; if(!bad.has(n.name)) bad.set(n.name,[]); bad.get(n.name).push(line0+n.loc.start.line-1); }
if(bad.size){ console.error('Broken rule: Every name the world uses is made somewhere it can be seen from.'); for(const [k,L] of bad) console.error('  '+k+' at line '+L.slice(0,6).join(', ')+(L.length>6?' and '+(L.length-6)+' more':'')+' of the page: '+page.split('\n')[L[0]-1].trim().slice(0,140)); process.exit(1); }
// ---- nothing is asked to do what it cannot
{ const find=(name,S)=>{ let q=S; while(q && !q.names.has(name)) q=q.up; return q && q.own.has(name) ? q : null; }, no=[]; let n=0;
  for(const [name,m,S] of calls){ const q=find(name,S); if(!q) continue; if(m===null) q.own.set(name,null); else if(m[0]==='=' && q.own.get(name)) q.own.get(name).add(m.slice(1)); }
  for(const [name,m,S,c] of calls){ if(m===null || m[0]==='=' || i+c.start<b0 || i+c.start>b1) continue; const q=find(name,S), k=q && q.own.get(name); if(!k) continue; n++; if(!k.has(m) && !(m in Object.prototype)) no.push('  '+name+'.'+m+'() at line '+(line0+c.loc.start.line-1)+' of the page'); }
  if(no.length){ console.error('Broken rule: Nothing is asked to do a thing it cannot do.\n'+no.join('\n')); process.exit(1); } seen+=n; }
// ---- no code stands behind a note: "// (the note) const r=B.r;"
{ const no=[]; for(const [t,at,l] of notes){ const p=i+at; if(p<b0 || p>b1) continue; let c=t.trim(), rest=''; if(c[0]==='('){ let d=0; for(let k=0;k<c.length;k++){ if(c[k]==='(') d++; else if(c[k]===')' && !--d){ rest=c.slice(k+1).replace(/^[\s.]+/,''); break; } } } else rest=c;
    if(c[0]==='(' ? /^([;}\])]|const |let |var |if\s*\(|for\s*\(|return\b|[A-Za-z_$][\w$.[\]]*\s*(=[^=]|\([^)]|[+\-*/]=|\+\+|--))/.test(rest) && /=|\)\s*[;{]|\breturn\b.*;/.test(rest) : /;\s*(const|let|if|for|return)\b.*[;}]|=>\{/.test(rest)) no.push('  at line '+(line0+l-1)+' of the page: '+rest.slice(0,110)); }
  if(no.length){ console.error('Broken rule: No code stands on a line behind a note, where nobody runs it.\n'+no.join('\n')); process.exit(1); } }
console.log('every one of the '+seen+' names the world uses is made somewhere it can be seen from, and no code stands behind a note');
