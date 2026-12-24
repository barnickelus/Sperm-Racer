// fascia.mjs : THE SHEET OVER THE MUSCLES. The steward, 24 December 2026: "I wonder if having some sort of fascia element could help with movement,
// range of motion, and hanging muscles. We still need to ultimately simplify and use the neoproto style linework."
// In the body the fascia is one skin of tendon-stuff round every muscle and over all of them, grown fast to the bone along a few lines. It does three
// things that can be seen, and this does the same three, to the height maps that to-muscle.mjs has measured, before they go into the game:
//   it is taut: it presses the ridges of small muscles down and runs straight across the hollows between them, so that many become one form;
//   it is tied down: along the breastbone, the middle of the belly, under the breast, between breast and shoulder, the arch of the ribs, the spine, the
//     edge of the shoulder blade. There, and only there, two forms meet in a crease. Those creases are what a draughtsman draws;
//   it carries a pull: whatever one place does, its neighbours do a little less of, and theirs less again.
// The game pays nothing for it: the same maps, the same points.
// A tie: the line, in the game's own units, x from the middle outward and y up (as on the maps F and K); how deep it is tied, in the same units (one is
// 4.4 cm of a man); it runs out at both ends (no shape is closed: his rule). `l` is the line that is drawn there: half its width where it is heaviest, and how far along that is; a tie without one
// makes a form turn and is not drawn: few lines, each in its place. `back` is where the line lies, and how deep, when the
// arm is swung back or leaned on: the blade slides toward the spine under the sheet and its edge stands out.
export const TIES={
  m:{ F:[ {n:'under the breast, from the pit of the arm', l:[.065,.27], d:.30, q:[[3.45,29.75],[3.05,29.05],[2.5,28.6],[1.8,28.42],[1.1,28.62],[.58,29.15],[.32,29.9]], back:{d:.24,q:[[3.5,29.95],[3.1,29.2],[2.5,28.7],[1.8,28.5],[1.1,28.7],[.58,29.2],[.32,29.95]]}},
          {n:'breast and shoulder', d:.16, q:[[2.5,32.1],[3.15,31.4],[3.5,30.5],[3.6,29.5]], back:{d:.26}},
          {n:'the breastbone and the middle of the belly', l:[.022,.45], d:.12, q:[[0,31.6],[0,29.5],[0,27],[0,24.5],[0,22]]},
          {n:'the arch of the ribs', l:[.026,.6], d:.11, q:[[.3,27.7],[.95,26.8],[1.6,25.6],[2.0,24.4]], back:{d:.17}},
          {n:'the edge of the straight muscle of the belly', d:.07, q:[[1.72,27.6],[1.78,26],[1.62,24],[1.15,22]]},
          {n:'ribs and flank', l:[.018,.4], d:.10, q:[[3.35,26.6],[2.75,25.5],[2.05,24.2]]} ],
      K:[ {n:'the spine', l:[.042,.5], d:.17, q:[[0,32.6],[0,30],[0,27],[0,24],[0,21.6]], back:{d:.24}},
          {n:'the edge of the blade', l:[.058,.5], d:.15, q:[[1.65,31.4],[1.7,30.2],[1.95,29.2],[2.55,28.5],[3.3,28.45]], back:{d:.32,q:[[1.55,32.0],[1.17,31.0],[1.14,30.0],[1.5,29.1],[2.25,28.5],[3.1,28.55]]}},
          {n:'blade and shoulder', l:[.03,.75], d:.13, q:[[2.7,31.9],[3.35,30.8],[3.7,29.5]], back:{d:.2}},
          {n:'the edge of the broad back muscle', d:.09, q:[[3.3,25.6],[2.4,24.1],[1.3,22.6]]} ] },
  w:{ F:[ {n:'the breastbone and the middle of the belly', l:[.014,.5], d:.07, q:[[0,31.4],[0,29.5],[0,27],[0,24.5],[0,22]]},
          {n:'the arch of the ribs', d:.05, q:[[.35,27.3],[.95,26.4],[1.6,25.2]], back:{d:.08}},
          {n:'breast and shoulder', l:[.045,.8], d:.08, q:[[2.1,31.9],[2.6,31.2],[2.95,30.3],[3.1,29.4]], back:{d:.14}} ],
      K:[ {n:'the spine', l:[.036,.5], d:.14, q:[[0,32.4],[0,30],[0,27],[0,24],[0,21.6]], back:{d:.2}},
          {n:'the edge of the blade', l:[.04,.5], d:.08, q:[[1.35,31.2],[1.4,30.1],[1.65,29.2],[2.2,28.6],[2.8,28.6]], back:{d:.2,q:[[1.35,31.8],[1.02,30.9],[1.0,30.0],[1.3,29.15],[1.95,28.55],[2.7,28.6]]}} ] } };
// how full the forms between the ties are: a breast is a body of its own, a blade when it stands out; the middle x and y; how far it goes inward, outward, down and up from there; how square it is; how far it stands
const FULL={ m:{F:[{at:[1.78,30.2],r:[1.62,2.15,1.72,2.5],p:2.5,h:.20,back:.17}],K:[{at:[2.6,30.0],r:[1.0,1.3,1.5,1.7],p:2.3,h:.08,back:.18}]}, w:{F:[],K:[{at:[2.15,29.9],r:[.85,1.0,1.3,1.5],p:2.3,h:.04,back:.12}]} };
// the ties that are drawn, for the game: [half its width, the power that puts its heaviest place where it belongs, x, y, x, y ...], at rest and with the arm back
export const seams=()=>Object.fromEntries(['m','w'].map(k=>[k,Object.fromEntries(['F','K'].map(v=>[v,Object.fromEntries(['rest','back'].map(p=>[p,TIES[k][v].filter(t=>t.l).map(t=>[t.l[0],+(Math.log(.5)/Math.log(t.l[1])).toFixed(2),...curve((p==='back'&&t.back&&t.back.q)||t.q,12).flat().map(x=>+x.toFixed(2))])]))]))]));
const ss=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); };
const curve=(q,n=60)=>{ const g=j=>q[Math.max(0,Math.min(q.length-1,j))], L=[]; for(let s=0;s<=n;s++){ const e=s/n*(q.length-1), i=Math.min(q.length-2,Math.floor(e)), t=e-i, a=g(i-1),b=g(i),c=g(i+1),d=g(i+2); L.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t))); } return L; };
// H: a height map (nu across from the middle outward, nv up), laid under the sheet. o.press, o.span: how hard a ridge holds the sheet up, and how little a hollow draws it down
export function sheet(H,M,k,m,pose,o={}){ const {nu,nv}=M, press=o.press??.10, span=o.span??.022, amt=o.amt??1, X=i=>i/(nu-1)*(M.x1||1), Y=j=>M.v0+(M.v1-M.v0)*j/(nv-1), n=nu*nv, S=Float64Array.from(H), tie=new Float64Array(n), at=new Float64Array(n), full=new Float64Array(n), view=m==='F'||m==='K', cx=(M.x1||1)/(nu-1);
  if(view){ for(const f of FULL[k][m]){ const h=pose==='back' ? f.back : f.h; for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ const a=X(i)-f.at[0], b=Y(j)-f.at[1], e=1-Math.abs(a/f.r[a<0?0:1])**f.p-Math.abs(b/f.r[b<0?2:3])**f.p; if(e>0) full[j*nu+i]=Math.max(full[j*nu+i],amt*h*Math.sqrt(e)*ss(0,.35,e)); } }
    for(const t of TIES[k][m]){ const p={...t,...(pose==='back' ? t.back||{} : {})}, L=curve(p.q); for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ let d=9, u=0; for(let s=0;s<L.length-1;s++){ const a=L[s], b=L[s+1], dx=b[0]-a[0], dy=b[1]-a[1], t=Math.max(0,Math.min(1,((X(i)-a[0])*dx+(Y(j)-a[1])*dy)/(dx*dx+dy*dy||1))), e=Math.hypot(X(i)-a[0]-dx*t,Y(j)-a[1]-dy*t); if(e<d){ d=e; u=(s+t)/(L.length-1); } } const w=ss(1.7*cx,.2*cx,d), run=ss(0,.22,u)*ss(1,.74,u); if(w*run>tie[j*nu+i]){ tie[j*nu+i]=w*run; at[j*nu+i]=amt*p.d*run; } } } }
  const G=(i,j)=>{ i=i<0?-i:i>=nu?(o.ring?i-nu:2*nu-2-i):i; if(o.ring&&i<0) i+=nu; j=j<0?0:j>=nv?nv-1:j; return j*nu+i; };
  for(let r=0;r<(o.steps||500);r++) for(let c=0;c<2;c++) for(let j=0;j<nv;j++) for(let i=(j+c)&1;i<nu;i+=2){ const q=j*nu+i, h=H[q]+full[q], a=(S[G(i-1,j)]+S[G(i+1,j)]+S[G(i,j-1)]+S[G(i,j+1)]), w=h>S[q] ? press : span+(full[q]>0 ? .05 : 0), z=2.2*tie[q]; S[q]+=1.5*((a+w*h+z*(H[q]-at[q]))/(4+w+z)-S[q]); }
  return Array.from(S); }
