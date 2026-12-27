// Cora's fingers, made to bend: node fit-cora-fingers.mjs (once; it says so and stops if it has been done)
// Her fingers were drawn at rest and with few points: a slanting ring at the middle joint, none at the last one, the little finger with
// neither, all leaning a little back. The game bends a finger at two joints beside the knuckle (PPL_VTX, e_people.js; the places are NF_FGR's,
// e3_figure.js), so here every body in e6_base.js gets its rings just there. The steward, 27 December 2026: "Yes fix hands."
import {readFileSync,writeFileSync} from 'node:fs';
const file=new URL('e6_base.js',import.meta.url), src=readFileSync(file,'utf8'), CB=new Function(src+'\n;return CB_PACK;')(), raw=s=>Uint8Array.from(Buffer.from(s,'base64')), b64=a=>Buffer.from(a.buffer,a.byteOffset,a.byteLength).toString('base64');
if(CB.n!==1491){ console.log('done before: '+CB.n+' points'); process.exit(0); }
const n0=CB.n, B={}; for(const b in CB.B) B[b]=Array.from(new Int16Array(raw(CB.B[b]).buffer),v=>v/500);
const W=[...raw(CB.w)], H=[...raw(CB.h)], L=[...raw(CB.l)]; let I=[...new Uint16Array(raw(CB.t).buffer)];
const K2=[[17.3,15.2],[17.38,14.9],[17.3,15.08],[17.14,15.55]].map(([b,t])=>b+(t-b)*.46), K3=[[17.3,15.2],[17.38,14.9],[17.3,15.08],[17.14,15.55]].map(([b,t])=>b+(t-b)*.73);
// which points are the middle joint's, the last joint's and the tip's, finger by finger, and which belong to the palm; her two hands were made apart
const HANDS=[ [1,{ MID:[[1270,1278,1287,1271],[1306,1310,1288,1291,1296],[1305,1322,1299,1318,1309],[1319]], LAST:[[1281],[1311],[1324],[]], TIP:[[1273,1275,1279],[1302,1304,1294,1303],[1320,1313,1321,1323],[1312,1316,1307,1317]], PALM:[1263,1282,1293,1297] }],
  [-1,{ MID:[[988,982,996],[976,981,960,970],[948,950,971,965],[949,967,961]], LAST:[[999],[962,964],[946],[953]], TIP:[[991,998,987,995],[968,978],[954,956,947,952],[955,966,959,951]], PALM:[985,990,979,973] }] ];
for(const [side,{MID,LAST,TIP,PALM}] of HANDS){ for(const i of PALM) L[i]=0;
  for(let j=0;j<4;j++){ const mid=[...MID[j]], last=[...LAST[j]], tip=TIP[j], all=[...mid,...last,...tip];
    for(const b in B){ const P=B[b]; for(const i of mid) P[i*3+1]=K2[j]; for(const i of last) P[i*3+1]=K3[j]; for(const i of all) P[i*3]-=side*.12*(17.2-P[i*3+1]); }   // (and straight: they leaned back)
    for(const [ring,k,under] of [[mid,K2[j],[...last,...tip]],[last,K3[j],tip]]){ const on=new Set(ring), lo=new Set(under), sg=i=>on.has(i) ? 0 : lo.has(i) ? -1 : 1, made=new Map(), out=[];
      const cut=(a,c)=>{ const e=Math.min(a,c)+'_'+Math.max(a,c); if(made.has(e)) return made.get(e); const m=W.length; for(const b in B){ const P=B[b], t=(k-P[a*3+1])/(P[c*3+1]-P[a*3+1]); if(!(t>.02&&t<.98)) throw new Error(b+' '+e+' '+t); for(let q=0;q<3;q++) P.push(P[a*3+q]+(P[c*3+q]-P[a*3+q])*t); } W.push(W[a]); H.push(0); L.push(26); made.set(e,m); return m; };
      for(let t=0;t<I.length;t+=3){ const T=[I[t],I[t+1],I[t+2]], s=T.map(sg); if(!(s.includes(1)&&s.includes(-1))){ out.push(...T); continue; }
        const z=s.indexOf(0); if(z>=0){ const [a,b,c]=[T[z],T[(z+1)%3],T[(z+2)%3]], m=cut(b,c); out.push(a,b,m,a,m,c); continue; }
        const one=s.filter(v=>v>0).length===1 ? s.indexOf(1) : s.indexOf(-1), [a,b,c]=[T[one],T[(one+1)%3],T[(one+2)%3]], p=cut(a,b), q=cut(a,c); out.push(a,p,q,p,b,c,p,c,q); }
      I=out; for(const m of made.values()) if(ring===last||j===3&&ring===mid) (ring===last?last:mid).push(m); } } }
const n=W.length, set=(s,k,v)=>{ const old=CB[k]; if(s.split(old).length!==2) throw new Error(k); return s.replace(old,()=>v); };
let o=src.replace('"n":1491','"n":'+n); if(o===src) throw new Error('n'); o=set(o,'t',b64(Uint16Array.from(I))); o=set(o,'w',b64(Uint8Array.from(W))); o=set(o,'l',b64(Uint8Array.from(L))); o=set(o,'h',b64(Uint8Array.from(H)));
for(const b in B){ if(o.split(CB.B[b]).length!==2) throw new Error(b); o=o.replace(CB.B[b],()=>b64(Int16Array.from(B[b],v=>Math.round(v*500)))); }
writeFileSync(file,o); console.log(n0+' points, now '+n+'; '+I.length/3+' faces');
