// Packs Cora (assets/cora-in-ink, the steward's figure, 26 December 2026) into the one small file the game fetches when it needs
// her: ac-people/cora-<hash>.bin. Her three figures (Near, Mid, Far), her skeleton, her four movements and the Near picture.
// Nothing of her is changed: places are kept to a fortieth of a millimetre, turns to a fifteen-thousandth.
//   node pack-cora.mjs          writes the file and prints its name (g_cora.js names it)
import { readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs'; import { createHash } from 'node:crypto'; import { fileURLToPath } from 'node:url';
const here=p=>fileURLToPath(new URL(p, import.meta.url));
function glb(name){ const b=readFileSync(here('assets/cora-in-ink/Cora-Ink-'+name+'.glb')), n=b.readUInt32LE(12), j=JSON.parse(b.subarray(20,20+n)), d=b.subarray(28+n);
  const acc=i=>{ const a=j.accessors[i], v=j.bufferViews[a.bufferView], w={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT4:16}[a.type], C={5126:Float32Array,5121:Uint8Array,5123:Uint16Array}[a.componentType], o=(v.byteOffset||0)+(a.byteOffset||0), m=a.count*w; return new C(d.buffer.slice(d.byteOffset+o, d.byteOffset+o+m*C.BYTES_PER_ELEMENT)); };
  return { j, d, acc }; }
const parts=[]; let at=0; const put=A=>{ const b=Buffer.from(A.buffer,A.byteOffset,A.byteLength), o=at; parts.push(b); at+=b.length; const p=(4-at%4)%4; if(p){ parts.push(Buffer.alloc(p)); at+=p; } return [o,A.length]; };
const N=glb('Near'), J=N.j.skins[0].joints, of=new Map(J.map((n,i)=>[n,i])), up=J.map(()=>-1); N.j.nodes.forEach((n,i)=>(n.children||[]).forEach(c=>{ if(of.has(c) && of.has(i)) up[of.get(c)]=of.get(i); }));
const head={ joints:J.map(i=>N.j.nodes[i].name), up, rest:J.map(i=>(N.j.nodes[i].translation||[0,0,0]).map(v=>+v.toFixed(5))), ibm:null, tiers:[], clips:{}, img:null };
up.forEach((u,i)=>{ if(u>=i) throw new Error('a joint before the one it hangs on'); });
head.ibm=put(N.acc(N.j.skins[0].inverseBindMatrices));
for(const n of ['Near','Mid','Far']){ const g=glb(n), P=g.j.meshes[0].primitives[0], A=P.attributes, p=g.acc(A.POSITION), nn=g.acc(A.NORMAL), uv=g.acc(A.TEXCOORD_0), w=g.acc(A.WEIGHTS_0), S=1.75;
  const q=(a,k,C)=>C.from(a, v=>Math.round(Math.max(-1,Math.min(1,v))*k)), W=Uint8Array.from(w, v=>Math.round(v*255)); for(let i=0;i<W.length;i+=4){ let s=W[i]+W[i+1]+W[i+2]+W[i+3], m=i; for(let k=1;k<4;k++) if(W[i+k]>W[m]) m=i+k; W[m]+=255-s; }
  head.tiers.push({ n:p.length/3, pos:put(q(p.map(v=>v/S),32767,Int16Array)), S, nor:put(q(nn,127,Int8Array)), uv:put(Uint16Array.from(uv, v=>Math.round(v*65535))), j:put(g.acc(A.JOINTS_0)), w:put(W), ix:put(g.acc(P.indices)) }); }
for(const a of N.j.animations){ const frames=Math.max(...a.samplers.map(s=>N.acc(s.input).length)), dur=Math.max(...a.samplers.map(s=>{ const t=N.acc(s.input); return t[t.length-1]; })), Q=new Int16Array(J.length*4*frames), H=new Float32Array(3*frames);
  for(let i=0;i<J.length*frames;i++) Q[i*4+3]=32767; for(let f=0;f<frames;f++) H.set(head.rest[0],f*3);
  for(const c of a.channels){ const s=a.samplers[c.sampler], o=N.acc(s.output), k=N.acc(s.input).length, i=of.get(c.target.node); if(k!==1 && k!==frames) throw new Error('keys'); for(let f=0;f<frames;f++){ const e=k===1?0:f; if(c.target.path==='rotation') for(let m=0;m<4;m++) Q[(f*J.length+i)*4+m]=Math.round(o[e*4+m]*32767); else { if(i!==0) throw new Error('only the hips move'); for(let m=0;m<3;m++) H[f*3+m]=o[e*3+m]; } } }
  head.clips[a.name]={ frames, dur:+dur.toFixed(4), q:put(Q), hips:put(H) }; }
{ const v=N.j.bufferViews[N.j.images[0].bufferView], o=v.byteOffset||0; head.img=put(new Uint8Array(N.d.subarray(o,o+v.byteLength))); }
let h=JSON.stringify(head); h+=' '.repeat((4-(Buffer.byteLength(h)+4)%4)%4); const L=Buffer.alloc(4); L.writeUInt32LE(Buffer.byteLength(h)); const out=Buffer.concat([L,Buffer.from(h),...parts]), name='cora-'+createHash('sha256').update(out).digest('hex').slice(0,8)+'.bin', dir=here('../../ac-people/');
for(const f of readdirSync(dir)) if(/^cora-[0-9a-f]{8}\.bin$/.test(f) && f!==name) unlinkSync(dir+f);
writeFileSync(dir+name,out); console.log(name, out.length+' bytes');
