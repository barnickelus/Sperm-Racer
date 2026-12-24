// to-game.mjs <folder of skins> [out.js] : THE STUDY, CUT INTO SLICES, IN THE GAME'S OWN UNITS.
// Reads the skins made by skin.mjs (sk-m.json, sk-w.json, and the heavy ones, sk-m_2.2_1.json, sk-w_2.1_1.json) and writes
// ../e3_tables.js: for a man and a woman the trunk, the leg and the arm, each as a table (how wide and how deep, by height) and as
// how the true outline differs from an egg of that size, all the way round (FB_SH); and how much farther out each place lies on a
// heavy person (FB_FT). Everything is measured about the skeleton's own joints: the hip ball, the knee, the ankle, the shoulder,
// the elbow and the wrist, which are put where the shader bends the figure.
import {readFileSync,writeFileSync} from 'node:fs';
const DIR=process.argv[2]+'/', OUT=process.argv[3]||new URL('../e3_tables.js',import.meta.url).pathname;
const JN={ m:{H:175,sh:[17.4,138.7,-3.8],el:[23.5,110.1,-2.6],wr:[27.8,84.0,1.6],hip:[8.9,92,3.9],kn:[9.05,49.6,-.6],an:[8.35,7.6,-.7],lx:2.03,lim:3.75}, w:{H:163,sh:[13.2,128.7,-4.0],el:[19.6,102.2,-2.6],wr:[24.0,78.4,1.6],hip:[8.7,84.3,4.9],kn:[7.75,45.6,-1.0],an:[7.0,6.9,-.7],lx:1.88,lim:3.1} };
const lerp=(a,b,t)=>a+(b-a)*t, ss=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); }, sub=(a,b)=>a.map((v,i)=>v-b[i]), dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], one=v=>{ const l=Math.hypot(...v); return v.map(q=>q/l); }, cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
// (the ways round: q goes evenly from 0, straight ahead, by 1, straight out, to 2, straight behind, and for a limb on to 4: dir gives the way)
const dir=q=>{ q=((q%4)+4)%4; const f=q>2, u=f?4-q:q, x=u<=1?u:2-u, z=1-u; return [f?-x:x,z]; };
function slicer(P,T,keep){ const B=new Map(), h=.25; for(const t of T){ if(!keep(t)) continue; const a=Math.min(P[t[0]][1],P[t[1]][1],P[t[2]][1]), b=Math.max(P[t[0]][1],P[t[1]][1],P[t[2]][1]); for(let q=Math.floor(a/h);q<=Math.floor(b/h);q++){ let L=B.get(q); if(!L) B.set(q,L=[]); L.push(t); } }
  return y=>{ const S=[]; for(const t of B.get(Math.floor(y/h))||[]){ const c=[]; for(let e=0;e<3;e++){ const p=P[t[e]], q=P[t[(e+1)%3]]; if((p[1]<y)===(q[1]<y)) continue; const f=(y-p[1])/(q[1]-p[1]); c.push([p[0]+(q[0]-p[0])*f,p[2]+(q[2]-p[2])*f]); } if(c.length===2) S.push([c[0][0],c[0][1],c[1][0],c[1][1]]); } return S; }; }
const ray=(S,cx,cz,d)=>{ const l=Math.hypot(...d), dx=d[0]/l, dz=d[1]/l; let r=NaN; for(const [x1,z1,x2,z2] of S){ const ex=x2-x1, ez=z2-z1, det=dx*ez-dz*ex; if(Math.abs(det)<1e-12) continue; const t=((x1-cx)*ez-(z1-cz)*ex)/det, s=((x1-cx)*dz-(z1-cz)*dx)/det; if(s<-1e-9||s>1+1e-9||t<0) continue; if(!(t<r)) r=t; } return r; };
const toOld=Y=>{ Y-=.42*ss(32.3,33.5,Y); if(Y<1.7) return Y; if(Y<11.3) return 1.7+(Y-1.7)*8.8/9.6; if(Y<20.4) return 10.5+(Y-11.3)*8.5/9.1; if(Y<31.5) return 19+(Y-20.4)*12.5/11.1; let y=Y; for(let i=0;i<30;i++) y=Y+.65*ss(32.4,34.7,y); return y; };
export const YT=[18.6,19.2,19.8,20.4,21.2,22,23,24,25,26,27,28,28.6,29.2,29.8,30.4,31,31.6,32.2,32.8,33.4,34.0,34.5], NT=17, YL=[2.3,3,4,5,6.2,7.4,8.6,9.6,10.5,11.4,12.5,14,15.4,16.4,17.2,17.8,18.4], NL=16, SA=[1.4,2.3,3.3,4.4,5.4,6.1,6.7,7.4,8.3,9.4,10.6,11.7,12.4], NA=12;
export function cut(name,like){ const J=JSON.parse(readFileSync(DIR+'sk-'+name+'.json')), k=name[0], j=JN[k], u=j.H/39.45, V=J.body.V, T=J.body.T, A=J.bodyArm, all3=t=>A[t[0]]&&A[t[1]]&&A[t[2]], any=t=>A[t[0]]||A[t[1]]||A[t[2]];
  const L=[[0,0],[j.an[1],1.7],[j.kn[1],11.3],[j.hip[1],20.4],[j.sh[1],31.5],[j.H*.895,j.H*.895/u],[j.H,39.45]], fY=c=>{ let i=0; while(i<L.length-2&&c>L[i+1][0]) i++; return L[i][1]+(c-L[i][0])*(L[i+1][1]-L[i][1])/(L[i+1][0]-L[i][0]); };
  const P=V.map(p=>[p[0]/u,toOld(fY(p[1])),p[2]/u]), h=[j.hip,j.kn,j.an,j.sh].map(p=>p[2]/u), nk=k==='m'?.3:.5, W=k==='m'?j.lim:j.lim;
  // the trunk, about the line from the hips to the shoulders
  const zT=y=>(y<31.5 ? lerp(h[0],h[3],(y-19)/12.5) : h[3])+nk*ss(31.2,34.6,y), PT=P.map(p=>[p[0],p[1],p[2]-zT(p[1])]), body=slicer(PT,T,t=>!any(t)), whole=slicer(PT,T,()=>true), trunk=[];
  for(const y of YT){ const S=body(y), F=y>32.6 ? whole(y) : S, r=[]; for(let i=0;i<NT;i++) r.push(ray(F,0,0,dir(i/(NT-1)*2)));
    // (round the root of the arm the trunk is what the ribs would be: through what shows before and behind it)
    if(y>27.4&&y<33.1){ const w=(y<31.5?W:W-(y-31.5)*.45), ox=i=>{ const d=dir(i/(NT-1)*2); return d[0]/Math.hypot(...d); }, ok=r.map((v,i)=>Number.isFinite(v)&&v*ox(i)<w-.02); let a=0; while(a<NT-1&&ok[a]) a++; let b=NT-1; while(b>0&&ok[b]) b--; if(a<=b){ const p=r[Math.max(0,a-1)], q=r[Math.min(NT-1,b+1)]; for(let i=a;i<=b;i++) r[i]=Math.min(w/Math.max(.05,ox(i)),lerp(p,q,(i-a+1)/(b-a+2))); } }
    for(let i=0;i<NT;i++) if(!Number.isFinite(r[i])) r[i]=i?r[i-1]:1; trunk.push([y,r]); }
  // the leg, about its own line from joint to joint; where the two are one at the top, each goes to the middle
  const zL=y=>y>10.5 ? lerp(h[1],h[0],(y-10.5)/8.5) : lerp(h[2],h[1],(y-1.7)/8.8), PL=P.map(p=>[p[0],p[1],p[2]-zL(p[1])]), leg=slicer(PL,T,t=>!any(t)), legs=[];
  YL.forEach((y,n)=>{ const S=leg(y).filter(s=>Math.min(s[0],s[2])>=-.02), xs=S.flatMap(s=>[s[0],s[2]]), zs=S.flatMap(s=>[s[1],s[3]]); let x0=Math.min(...xs), x1=Math.max(...xs), z0=Math.min(...zs), z1=Math.max(...zs), cx=(x0+x1)/2, cz=(z0+z1)/2; if(like){ cx=like.leg[n][3]+j.lx; cz=like.leg[n][4]; }
    const r=[]; for(let i=0;i<NL;i++){ const d=dir(i/NL*4), e=Math.hypot(...d); let v=ray(S,cx,cz,d); const m=d[0]<-1e-6 ? cx*e/-d[0] : 1e9; if(!Number.isFinite(v)||v>m) v=m; r.push(v); } legs.push([y,(x1-x0)/2,(z1-z0)/2,cx-j.lx,cz,r]); });
  // the arm, made straight: across its own line at every place
  const a1=one(sub(j.el,j.sh)), a2=one(sub(j.wr,j.el)), L1=Math.hypot(...sub(j.el,j.sh)), L2=Math.hypot(...sub(j.wr,j.el)), fr=a=>{ const x=one([1-a[0]*a[0],-a[0]*a[1],-a[0]*a[2]]); let z=cross(x,a); if(z[2]<0) z=z.map(v=>-v); return [x,z]; }, F1=fr(a1), F2=fr(a2);
  const PA=V.map(p=>{ if(p[0]<0) return [0,-99,0]; const q=sub(p,j.el), up=dot(q,a1), lo=dot(q,a2), w=ss(-4,4,(up+lo)/2); return [lerp(dot(q,F1[0]),dot(q,F2[0]),w)/u,(up+lo)/2<0 ? (L1+up)/L1*6.7 : 6.7+lo/L2*6.1,lerp(dot(q,F1[1]),dot(q,F2[1]),w)/u]; });
  const asl=slicer(PA,T,t=>all3(t)&&t.every(i=>PA[i][1]>-90)), arm=[]; SA.forEach((s,n)=>{ const S=asl(s), xs=S.flatMap(q=>[q[0],q[2]]), zs=S.flatMap(q=>[q[1],q[3]]); let x0=Math.min(...xs), x1=Math.max(...xs), z0=Math.min(...zs), z1=Math.max(...zs); if(s<4) x0=Math.min(x0,-x1+.2);   // (above the armpit the inner half of the arm is in the trunk)
    let cx=(x0+x1)/2, cz=(z0+z1)/2; if(like){ cx=like.arm[n][3]; cz=like.arm[n][4]; } const r=[]; for(let i=0;i<NA;i++){ let v=ray(S,cx,cz,dir(i/NA*4)); if(s<4&&i>NA/2) v=NaN; r.push(v); } arm.push([s,(x1-x0)/2,(z1-z0)/2,cx,cz,r]); });
  return {k,u,trunk,leg:legs,arm}; }
// a table from the slices: the size at each height (as far as it goes, before, behind and to the side), and the outline as so many hundredths of the egg of that size
const EX=y=>y>33 ? 2 : 2.35-.35*ss(30.8,33,y), egg=(dx,dz,w,d,e)=>{ const l=Math.hypot(dx,dz), p=Math.abs(dx)/l/w, q=Math.abs(dz)/l/d; return 1/Math.pow(Math.pow(p,e)+Math.pow(q,e),1/e); };
const smooth=(R,wrap)=>R.map((r,j)=>r.map((v,i)=>{ const n=r.length, a=R[Math.max(0,j-1)][i], b=R[Math.min(R.length-1,j+1)][i], l=wrap?r[(i+n-1)%n]:r[Math.abs(i-1)], q=wrap?r[(i+1)%n]:r[i+1>n-1?n-2:i+1]; return .56*v+.13*(a+b)+.09*(l+q); }));
const f2=v=>+(Math.round(v*100)/100).toFixed(2), CH="#$%&()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_abcdefghijklmnopqrstuvwxyz{|}~", enc=(v,a,b)=>CH[Math.max(0,Math.min(CH.length-1,Math.round((v-a)/(b-a)*(CH.length-1))))];
const out={}; for(const [k,avg,heavy] of [['M','m','m_2.2_1'],['F','w','w_2.1_1']]){ const A=cut(avg), H=cut(heavy,A), tr=smooth(A.trunk.map(r=>r[1])), hv=smooth(H.trunk.map(r=>r[1])), T=[], ST=[], GT=[];
  A.trunk.forEach(([y],n)=>{ const r=tr[n], xs=r.map((v,i)=>{ const d=dir(i/(NT-1)*2), l=Math.hypot(...d); return [v*d[0]/l,v*d[1]/l]; }), w=Math.max(...xs.map(p=>p[0])), a=Math.max(...xs.map(p=>p[1])), b=-Math.min(...xs.map(p=>p[1])); T.push([y,f2(w),f2(a),f2(b)]); ST.push(r.map((v,i)=>{ const d=dir(i/(NT-1)*2); return v/egg(d[0],d[1],w,d[1]>0?a:b,EX(y)); })); GT.push(r.map((v,i)=>Math.max(0,hv[n][i]-v))); });
  const lr=smooth(A.leg.map(r=>r[5]),true), lh=smooth(H.leg.map(r=>r[5]),true), SL=A.leg.map((q,n)=>lr[n].map((v,i)=>{ const d=dir(i/NL*4); return v/egg(d[0],d[1],q[1],q[2],2); })), GL=A.leg.map((q,n)=>lr[n].map((v,i)=>Math.max(0,lh[n][i]-v)));
  const fill=(R,E)=>R.map((r,n)=>r.map((v,i)=>Number.isFinite(v)?v:E(n,i))), ae=q=>(n,i)=>{ const d=dir(i/NA*4), g=q[n]; return egg(d[0],d[1],g[1],g[2],2); }, ar=smooth(fill(A.arm.map(r=>r[5]),ae(A.arm)),true), ah=smooth(fill(H.arm.map(r=>r[5]),ae(H.arm)),true), SA1=A.arm.map((q,n)=>ar[n].map((v,i)=>{ const d=dir(i/NA*4); return v/egg(d[0],d[1],q[1],q[2],2); })), GA=A.arm.map((q,n)=>ar[n].map((v,i)=>Math.max(0,ah[n][i]-v)));
  out[k]={T,L:A.leg.map(q=>q.slice(0,5).map(f2)),A:A.arm.map(q=>q.slice(0,5).map(f2)),ST,SL,SA:SA1,GT,GL,GA}; }
const str=(R,a,b)=>JSON.stringify(R.map(r=>r.map(v=>enc(v,a,b)).join('')).join('')), rows=R=>'['+R.map(r=>'['+r.join(',')+']').join(',')+']';
const big=R=>Math.max(...R.flat()).toFixed(2), sml=R=>Math.min(...R.flat()).toFixed(2);
for(const k of ['M','F']) for(const q of ['ST','SL','SA','GT','GL','GA']) console.log(k,q,sml(out[k][q]),big(out[k][q]));
export const S0=.5, S1=1.6, G1=2.6;
// (to-game.mjs <folder> <out.js> <height>: only the trunk below that height is cut anew, and over the next three units it goes over into what stands in the file: the hips
//  and the waist put right without the shoulders, which are fitted to it by hand, being touched)
const LOW=+process.argv[4]||0; if(LOW){ const O=new Function(readFileSync(new URL('../e3_tables.js',import.meta.url),'utf8')+'; return {FBQ,M:FBT_M,F:FBT_F};')(), un=(q,n,a,b)=>{ const c=O.FBQ.CH, R=[]; for(let i=0;i<q.length;i+=n) R.push([...q.slice(i,i+n)].map(v=>a+(b-a)*c.indexOf(v)/(c.length-1))); return R; };
  for(const k of ['M','F']){ const o=O[k], w=y=>1-ss(LOW,LOW+3,y), mix=(A,B)=>A.map((r,j)=>r.map((v,i)=>lerp(B[j][i],v,w(YT[j])))); out[k]={T:mix(out[k].T,o.T).map((r,j)=>[YT[j],...r.slice(1).map(f2)]),L:o.L,A:o.A,ST:mix(out[k].ST,un(o.ST,NT,S0,S1)),GT:mix(out[k].GT,un(o.GT,NT,0,G1)),SL:un(o.SL,NL,S0,S1),GL:un(o.GL,NL,0,G1),SA:un(o.SA,NA,S0,S1),GA:un(o.GA,NA,0,G1)}; } }
let js='  // ---------- THE BODY, MEASURED: made by anatomy/to-game.mjs from the study\'s skins (anatomy/README in NOTES.md); do not edit by hand ----------\n  // The study is built up from the skeleton (bones, then muscle, fat and skin); its bones were measured from BodyParts3D, (c) The Database\n  // Center for Life Science, CC BY 4.0, and from TotalSegmentator\'s small set, Wasserthal et al., CC BY 4.0: numbers only, no mesh of theirs.\n';
js+=`  const FBQ={ YT:[${YT}], NT:${NT}, YL:[${YL}], NL:${NL}, SA:[${SA}], NA:${NA}, S0:${S0}, S1:${S1}, G1:${G1}, CH:${JSON.stringify(CH)} };\n`;
for(const k of ['M','F']){ const o=out[k]; js+=`  const FBT_${k}={ T:${rows(o.T)},\n    L:${rows(o.L)},\n    A:${rows(o.A)},\n    ST:${str(o.ST,S0,S1)},\n    SL:${str(o.SL,S0,S1)},\n    SA:${str(o.SA,S0,S1)},\n    GT:${str(o.GT,0,G1)},\n    GL:${str(o.GL,0,G1)},\n    GA:${str(o.GA,0,G1)} };\n`; }
writeFileSync(OUT,js); console.log('wrote',OUT,js.length,'bytes');
