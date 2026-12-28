/* ACW:BEGIN */
/* ============== ATLANTIC CITY, 1927: Tony and Vinny on the wing ============== *
 * A free-flight world for the two birds, Tony Gabbiano (the gull) and Vinny Corvo (the crow), drawn in the LUCY KIT's
 * cartoon (flat colour, one purple shadow, a drawn line of ink; everything on the beat): the boardwalk at the height of
 * the twenties, the hotels with their domes and towers, three piers (a ballroom and the diving horse; a hippodrome; a
 * wheel and a carousel), the beach and its bathers, the town behind with its trolley, Lucy down the shore at Margate,
 * the lighthouse at the inlet. Nothing here is raced: the birds fly where they like, land where they like (a roof, a
 * rail, a lamp, the sand, the sea, if a gull) and watch the people, who look up at them, talk, and get on with their day.
 * The day turns (afternoon, sunset, night with every bulb lit, dawn). Sights found are kept in a little journal.
 * The birds are the game's own models, rigs and flight kit (makeCell, tglTick): the world drives the kit the way a race
 * does (a free flier: R._free), it only lends them a stage. While the world is open it borrows the game's scene, camera
 * and light pipeline and gives every one of them back as it found them when it closes (ACW.exit).
 * Every sign is the game's own; nothing here names a real business.
 * ---------------------------------------------------------------------------------- */
const ACW=(function(){
  // ---------- the map (units: a person is about 40 tall, a bird about 13 standing) ----------
  const MAP={ X0:-9400, X1:7200, Z0:-3000, Z1:5200,
    TOWN_Y:30, DECK_Y:34, BW_Z0:0, BW_Z1:300, BW_X0:-8900, BW_X1:6500, INLET_X:6900, BAY_Z:-2700,
    PACIFIC:-640, ATLANTIC:-1320, ARCTIC:-1960, AVE_W:130, STREET:420, CEIL:2600 };
  // the shoreline: where the sand goes under (z, by x)
  const shoreZ=x=>1150+40*Math.sin(x*0.0011)+18*Math.sin(x*0.0047+1.3);
  // how far out from the land's edge a place is (less than nothing: on the land): along the beach that is the way out to sea; at the
  // Inlet the edge goes round a point and up to the sea wall at the town's end, and the water follows it (the steward's picture of
  // 27 December 2026: there the sand was cut off with a knife and the shallows ended at a ruled line). The same in the drawing: COAST_GLSL.
  const COAST_X=5900, COAST_R=380;
  const inletX=z=>MAP.INLET_X+2+(z>0 ? sm(0,220,z)*(20*Math.sin(z*0.0083)+9*Math.sin(z*0.023+1)) : 0);
  function coastOff(x,z){ const b=z-shoreZ(x); if(x<COAST_X) return b; const i=x-inletX(z), R=COAST_R; return Math.min(Math.max(b,i)+R,0)+Math.hypot(Math.max(b+R,0),Math.max(i+R,0))-R; }
  const COAST_GLSL=`
#ifndef ACW_COAST
#define ACW_COAST
  float acwCoast(vec2 p){ float b=p.y-(1150.0+40.0*sin(p.x*0.0011)+18.0*sin(p.x*0.0047+1.3)); if(p.x<${COAST_X.toFixed(1)}) return b;
    float i=p.x-${(MAP.INLET_X+2).toFixed(1)}-smoothstep(0.0,220.0,p.y)*(20.0*sin(p.y*0.0083)+9.0*sin(p.y*0.023+1.0)); vec2 q=vec2(b,i)+${COAST_R.toFixed(1)};
    return min(max(q.x,q.y),0.0)+length(max(q,0.0))-${COAST_R.toFixed(1)}; }
#endif
`;
  // the beach: the sand's height by z, from the boardwalk's edge down into the surf
  function sandY(x,z){ if(x>COAST_X+300 && z>0){ const o=coastOff(x,z), y=sandY0(x,z); return Math.min(y, o>0 ? 2-16*Math.min(1,o/120) : 16-14*Math.pow(1-Math.min(1,-o/430),1.4)); } return sandY0(x,z); }
  function sandY0(x,z){ const s=shoreZ(x); if(z<MAP.BW_Z1) return 16; if(z>s+120) return -14;
    const t=(z-MAP.BW_Z1)/(s-MAP.BW_Z1); return z<=s ? 16-14*Math.pow(t,1.4)+1.2*Math.sin(x*0.013+z*0.02)*(1-t) : 2-16*Math.min(1,(z-s)/120); }
  const BENCH_H=9.2;   // (the seat of a bench over the boards: the height of a knee)
  const PIERS=[
    { id:'grand', x:1400, z1:2950, w:300, name:'GRAND PIER' },
    { id:'hipp',  x:-2000, z1:2150, w:260, name:'HIPPODROME PIER' },
    { id:'wheel', x:3900, z1:1950, w:260, name:'OCEAN PIER' } ];
  let rnd=bwRnd(0x1927AC);
  const R1=(a,b)=>a+(b-a)*rnd(), RI=(a,b)=>Math.floor(R1(a,b+1)), PICK=a=>a[Math.floor(rnd()*a.length)];
  const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, sm=(a,b,v)=>{ const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t); };
  const wrapA=a=>{ while(a>Math.PI) a-=6.2832; while(a<-Math.PI) a+=6.2832; return a; };
  // ---------- the world's own state ----------
  const W={ on:false, built:false, root:null, t:0, now:0, last:0, birds:[], me:0, saved:null, hud:null, keysDown:new Set(), pressed:new Set(),
    hour:16.5, night:0, dayK:1, cam:{ yaw:0, pitch:0.18, dist:120, dyaw:0, dpitch:0, drag:null, dragT:-9, mode:0, zoom:1, lx:0, ly:0, lz:0, init:false },
    sights:{}, toastT:0, help:true, upd:[], anim:[], tex:{}, mats:[], quiet:false, stats:{}, era:'1987' };   // (they are from 1987: the other years are down the road, g_road)
  // which Atlantic City: '1927', '1929' (the top and the crash: g4c_29), '1932' (the bottom: g4e_32), '1987' (the casino boom:
  // g4b_87) or 'now' (a hundred years on). One way leads out of each, from a place of its own, and they go round in a ring
  // (g9c_ways). NOW() is any modern year: 1987 is built as today is, with its own differences (Y87); what is only today's asks
  // TODAY(). 1929 and 1932 are the old town later on, built as 1927 is: Y29() and Y32() ask for the one or the other, LATER() for
  // what stands in both. A year also has its days (g_almanac): FALL() is whether the season was over when the town was built
  // (from the first of October: 1929 and 1987), CRASH() whether the market has broken (from 24 October 1929)
  const NOW=()=>W.era==='1987' || W.era==='now', Y87=()=>W.era==='1987', TODAY=()=>W.era==='now', Y29=()=>W.era==='1929', Y32=()=>W.era==='1932', LATER=()=>Y29() || Y32();
  const FALL=()=>!!W.fall, OFFS=()=>FALL() || W.era==='now';   // (out of season: the autumn of 1929 and of 1987, and the winter of early 2027)
  const CRASH=()=>Y29() && !!CAL.day && CAL.day[0]>='10-24';
  const eraYear=e=>e==='1927' ? 1927 : e==='1929' ? 1929 : e==='1932' ? 1932 : e==='1987' ? 1987 : NOW_YEAR;
  // the tag a line of talk goes by: 27; bm (September and October 1929, before it broke); 29 (after); 32; 87; nw
  const eraTag=()=>Y87() ? '87' : TODAY() ? 'nw' : Y32() ? '32' : Y29() ? (CRASH() ? '29' : 'bm') : '27';
  // ---------- its own canvas textures (never the kit's BW_TEX: those go when a course is changed) ----------
  function tex(key, w, h, draw, o){
    if(W.tex[key]) return W.tex[key];
    const cv=document.createElement('canvas'); cv.width=w; cv.height=h; draw(cv.getContext('2d'), w, h);
    const t=new T.CanvasTexture(cv); t.encoding=T.sRGBEncoding; o=o||{};
    t.wrapS=t.wrapT=o.clamp?T.ClampToEdgeWrapping:T.RepeatWrapping; t.anisotropy=Math.min(8, renderer.capabilities.getMaxAnisotropy());
    return W.tex[key]=t;
  }
  // a painted sign: cream or coloured board, ink border, period lettering
  function signTex(key, text, o){
    o=o||{}; const w=o.w||512, h=o.h||128;
    return tex('sign:'+key, w, h, (g,W2,H)=>{
      g.fillStyle=o.bg||'#f3e3c0'; g.fillRect(0,0,W2,H);
      if(o.stripe){ g.fillStyle=o.stripe; for(let x=0;x<W2;x+=W2/12) g.fillRect(x,0,W2/24,H*0.12), g.fillRect(x+W2/24,H*0.88,W2/24,H*0.12); }
      g.strokeStyle='#141016'; g.lineWidth=Math.max(4,H*0.06); g.strokeRect(g.lineWidth/2,g.lineWidth/2,W2-g.lineWidth,H-g.lineWidth);
      if(o.inner){ g.strokeStyle=o.inner; g.lineWidth=Math.max(2,H*0.025); g.strokeRect(H*0.11,H*0.11,W2-H*0.22,H-H*0.22); }
      g.fillStyle=o.fg||'#141016'; g.textAlign='center'; g.textBaseline='middle';
      const lines=String(text).split('\n'), n=lines.length; let fs=Math.min(H*0.62/n, W2*1.5/Math.max(...lines.map(l=>l.length))/ (o.font==='Monoton'?1.05:0.82));
      const F=signFace(text, o), low=F.low && n===1, font=()=>{ g.font=F.f.replace('{s}', Math.floor(fs)); }; if(low) lines[0]=letTitle(lines[0]); fs*=Math.min(1.15,F.k); font();   // (a2_letters.js: lettered as its year lettered)
      { const wide=Math.max(...lines.map(l=>g.measureText(l).width)), room=W2-H*0.26; if(wide>room){ fs*=room/wide; font(); } }   // (whatever is written is written whole)
      lines.forEach((l,i)=>{ const y=H/2+(i-(n-1)/2)*fs*1.08; if(o.shadow){ g.fillStyle=o.shadow; g.fillText(l,W2/2+fs*0.05,y+fs*0.05); g.fillStyle=o.fg||'#141016'; } g.fillText(l,W2/2,y); });
    }, {clamp:true});
  }
  // ---------- one patch for this world's own surfaces (the kit's bwPatch, with this world's own program keys) ----------
  function mat(o){ o=o||{}; const m=bwPatch(new T.MeshBasicMaterial({color:o.color!=null?bwLin(o.color):0xffffff, map:o.map||null, side:o.side||T.FrontSide, transparent:!!o.transparent, alphaTest:o.alphaTest||0, vertexColors:!!o.vc, fog:o.fog!==false, depthWrite:o.depthWrite!==false}), o);
    if(o.key) m.customProgramCacheKey=()=>'acw-'+o.key; W.mats.push(m); return sunPatch(m); }   // (sunPatch: the light is the sun's, g_sun.js)
  function inkMat(o){ o=o||{}; const m=bwPatch(new T.MeshBasicMaterial({color:bwLin(o.inkCol||BW.INK), side:T.BackSide}), Object.assign({hull:true}, o));
    if(o.key) m.customProgramCacheKey=()=>'acw-hull-'+o.key; return sunPatch(m); }
  // a solid in this world: its fill and its ink
  function solid(geo, col, o){ o=o||{}; const m=bwSolid(geo, col, o); if(o.key) m.material.customProgramCacheKey=()=>'acw-'+o.key; sunPatchObj(m); for(const c of m.children) sunPatchObj(c); return m; }
  // a batch in this world: the kit's bwBatch into this world's root (big cells: this is a town, not a lap)
  function batch(geo, list, o){ o=Object.assign({chunk:2600}, o||{}); o.parent=o.parent||W.root; const b=bwBatch(geo, list, o);
    if(b && o.key && !o.hull){ for(const m of b.all) m.material.customProgramCacheKey=()=>'acw-'+o.key; }
    if(b && geo.attributes.color) b.m.material.vertexColors=true;   // (a model merged from coloured parts keeps its colours: the kit's batch is one colour an instance)
    if(b){ sunPatchObj(b.m); if(b.h) sunPatchObj(b.h); sunCastBatch(b, o); }   // (the sun's light; and a shadow, for what stands on the ground: g_sun.js)
    return b; }
  const add=(o,p)=>{ (p||W.root).add(o); return o; };

  // ---------- THE GROUND: one height field for everything a bird can stand on or fly into ----------
  // Cells of 12 units over the whole map: the top of whatever stands there (a roof, a rail, a lamp's globe), 0 for nothing.
  // The ground itself (the sea, the sand, the town, the boards, the piers) is worked out exactly (baseAt).
  const HF={ C:12, X0:MAP.X0, Z0:MAP.Z0, nx:0, nz:0, h:null, k:null, s:null };
  function hfInit(){ HF.nx=Math.ceil((MAP.X1-MAP.X0)/HF.C); HF.nz=Math.ceil((MAP.Z1-MAP.Z0)/HF.C); HF.h=new Float32Array(HF.nx*HF.nz); HF.k=new Uint8Array(HF.nx*HF.nz); HF.s=new Uint8Array(HF.nx*HF.nz); HF.u=new Map(); }
  // a solid's top over a rectangle (axis-aligned), and what it is (1 a roof, 2 a rail or a perch, 3 a lamp, 4 a tree or a pole)
  // (rough: the top is only about right, a dome, a pitched roof; what is drawn there settles it afterwards, hfDrawn)
  function hfBox(x0,x1,z0,z1,top,kind,rough){ if(!HF.h || W.noHF) return;
    const i0=clamp(Math.floor((Math.min(x0,x1)-HF.X0)/HF.C),0,HF.nx-1), i1=clamp(Math.floor((Math.max(x0,x1)-HF.X0)/HF.C),0,HF.nx-1);
    const j0=clamp(Math.floor((Math.min(z0,z1)-HF.Z0)/HF.C),0,HF.nz-1), j1=clamp(Math.floor((Math.max(z0,z1)-HF.Z0)/HF.C),0,HF.nz-1);
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++){ const q=j*HF.nx+i; if(HF.u.size){ const o=HF.u.get(q); if(o && top>o.s){ o.s=top; o.k=kind||1; hfFold(q,o); } } if(top>HF.h[q]){ HF.h[q]=top; HF.k[q]=kind||1; HF.s[q]=rough?1:0; } } }
  // WHAT IS DRAWN IS WHAT IS STOOD ON. A building's own faces, those that look up, are laid into the cells where something solid is
  // known to be: a roof gets the slab that lies on it, a gable its slope, a chimney, a tank and a dome their own heights; and a cell the
  // building only just reaches into is let go, so that nobody stands on the air beside a roof. Nothing is made solid here that was not
  // (an arch, a porch, a sign on legs stays as it was given), but for what is said to be. parts: models where they stand, or pairs of
  // one shape and its list of places as batch() takes them. (24 December 2026: two thirds of all the roof there was had the birds in it
  // up to the belly, by the slab's nine units: the field had the walls' height, and nobody had told it of the slabs. roof-test.mjs)
  function hfDrawn(parts, solid){ if(!HF.h || W.noHF) return; const C=HF.C, D=new Map(), S=new Set(), v=new T.Vector3(), d=new T.Object3D(), A=new Float32Array(9); let i0=1e9, i1=-1, j0=1e9, j1=-1;
    const tri=()=>{ const ax=A[0], ay=A[1], az=A[2], ux=A[3]-ax, uy=A[4]-ay, uz=A[5]-az, wx=A[6]-ax, wy=A[7]-ay, wz=A[8]-az, nx=uy*wz-uz*wy, ny=uz*wx-ux*wz, nz=ux*wy-uy*wx, l=Math.hypot(nx,ny,nz); if(!(ny>0.2*l)) return;
      const a0=Math.max(0,Math.floor((Math.min(ax,A[3],A[6])-HF.X0)/C)), a1=Math.min(HF.nx-1,Math.floor((Math.max(ax,A[3],A[6])-HF.X0)/C)), b0=Math.max(0,Math.floor((Math.min(az,A[5],A[8])-HF.Z0)/C)), b1=Math.min(HF.nz-1,Math.floor((Math.max(az,A[5],A[8])-HF.Z0)/C)), k=1/(ux*wz-uz*wx), e=-1e-4, flat=ny>0.985*l;
      for(let j=b0;j<=b1;j++) for(let i=a0;i<=a1;i++){ const q=j*HF.nx+i, mx=HF.X0+(i+0.5)*C-ax, mz=HF.Z0+(j+0.5)*C-az; for(let m=0;m<4;m++){ const px=mx+(m&1?3:-3), pz=mz+(m&2?3:-3), s=(px*wz-pz*wx)*k, t=(ux*pz-uz*px)*k; if(s<e || t<e || s+t>1-e) continue;
          // (on a slope: half way between the cell's middle and the highest spot looked at)
          let y=ay+s*uy+t*wy; if(!flat) y=(y+ay+((mx*wz-mz*wx)*uy+(ux*mz-uz*mx)*wy)*k)/2; const h=D.get(q); if(h==null || y>h+0.01){ D.set(q,y); if(flat) S.delete(q); else S.add(q); } } }
      if(a0<i0) i0=a0; if(a1>i1) i1=a1; if(b0<j0) j0=b0; if(b1>j1) j1=b1; };
    for(const [geo,list] of Array.isArray(parts) ? parts : [[parts]]){ const g=geo.index ? geo.toNonIndexed() : geo, P=g.attributes.position.array, n=P.length;
      if(list) for(const o of list){ d.position.set(o.x,o.y,o.z); if(o.q) d.quaternion.copy(o.q); else d.rotation.set(o.rx||0,o.ry||0,o.rz||0,o.o||'YXZ'); d.scale.set(o.s, o.sy!=null?o.sy:o.s, o.sz!=null?o.sz:o.s); d.updateMatrix(); for(let q=0;q<n;q+=9){ for(let m=0;m<9;m+=3){ v.set(P[q+m],P[q+m+1],P[q+m+2]).applyMatrix4(d.matrix); A[m]=v.x; A[m+1]=v.y; A[m+2]=v.z; } tri(); } }
      else for(let q=0;q<n;q+=9){ for(let m=0;m<9;m++) A[m]=P[q+m]; tri(); }
      if(g!==geo) g.dispose(); }
    const was=new Map(); for(const [q,y] of D){ if(HF.k[q]!==1 && !(solid && !HF.k[q])) continue; const h=HF.h[q]; if(HF.s[q]===1 || y>h){ was.set(q,h); hfLid(q,y); HF.k[q]=1; HF.s[q]=S.has(q)?2:0; } }
    for(let j=Math.max(1,j0-2);j<=Math.min(HF.nz-2,j1+2);j++) for(let i=Math.max(1,i0-2);i<=Math.min(HF.nx-2,i1+2);i++){ const q=j*HF.nx+i; if(HF.s[q]!==1 || D.has(q)) continue; for(const e of [1,-1,HF.nx,-HF.nx,HF.nx+1,HF.nx-1,1-HF.nx,-1-HF.nx]) if(was.has(q+e) && Math.abs(was.get(q+e)-HF.h[q])<0.01){ hfLid(q,0); HF.s[q]=0; break; } } }
  // a thing that hangs or stands on posts, with room under it (a street's name board, a canopy over a door): its top is a perch like any
  // other, and a bird lower than its underside goes beneath it. (Until 23 December 2026 each was a wall down to the ground.)
  // One square can hold several, one over the other (a sign over an awning over a step): HF.u keeps, for a square with air in it, what
  // stands from the ground up (s, of kind k) and each thing that hangs, [top, underside, kind]. HF.h is always the top of it all.
  // (28 December 2026, the steward before the Grand Pier's gate: "You cant fly through this currently, theres an invisible boundary".
  // Until then a square held one hanging thing, a second one over it made the first a wall, and every beam drawn as a box was a wall.)
  const HF_GAP=15;   // (the headroom a bird asks for: less than that under a thing, and it stands on what is below it)
  function hfTop(q, o){ let h=o.s, k=o.k; for(const l of o.L) if(l[0]>h){ h=l[0]; k=l[2]; } HF.h[q]=h; HF.k[q]=k; }
  function hfFold(q, o){ for(let n=1;n;){ n=0; for(let i=o.L.length-1;i>=0;i--){ const l=o.L[i]; if(l[1]-o.s>=HF_GAP) continue; if(l[0]>o.s){ o.s=l[0]; o.k=l[2]; n=1; } o.L.splice(i,1); } } if(!o.L.length) HF.u.delete(q); }
  // (the top of a square turns out to be at y, or, y=0, not to be there at all)
  function hfLid(q, y){ const o=HF.u.get(q); if(!o){ HF.h[q]=y; if(!y) HF.k[q]=0; return; } let t=null; for(const l of o.L) if(l[0]>o.s && (!t || l[0]>t[0])) t=l;
    if(!t){ o.s=y; if(!y) o.k=0; } else if(y>t[1]) t[0]=y; else { o.L.splice(o.L.indexOf(t),1); if(y>o.s || o.k===1) o.s=y || o.s; if(o.s && !o.k) o.k=1; } hfFold(q,o); hfTop(q,o); }
  function hfClear(q){ HF.h[q]=0; HF.k[q]=0; HF.u.delete(q); }
  function hfHang(x0,x1,z0,z1,top,under,kind,rough){ if(!HF.h || W.noHF) return; const c=HF.C, i0=Math.floor((x0-HF.X0)/c), i1=Math.floor((x1-HF.X0)/c), j0=Math.floor((z0-HF.Z0)/c), j1=Math.floor((z1-HF.Z0)/c);
    for(let j=Math.max(0,j0);j<=Math.min(HF.nz-1,j1);j++) for(let i=Math.max(0,i0);i<=Math.min(HF.nx-1,i1);i++){ const q=j*HF.nx+i, o=HF.u.get(q)||{s:HF.h[q],k:HF.k[q],L:[]}, over=top>HF.h[q]; if(top<=o.s) continue;
      // (what touches a thing that hangs there already is one with it)
      const l=o.L.find(l=>under<l[0]+2 && top>l[1]-2); if(l){ if(top>l[0]){ l[0]=top; l[2]=kind||1; } l[1]=Math.min(l[1],under); } else o.L.push([top,under,kind||1]);
      HF.u.set(q,o); hfFold(q,o); if(over){ HF.h[q]=top; HF.k[q]=kind||1; HF.s[q]=rough?1:0; } } }
  // a part of something, drawn from y0 up to y1: from the ground if it starts there, and hanging if there is air under it
  const hfAir=(x,z,y)=>HF.h && !W.noHF && y>=baseAt(x,z).y+44;
  function hfPart(x0,x1,y0,y1,z0,z1,kind,rough){ if(hfAir((x0+x1)/2,(z0+z1)/2,y0)) hfHang(Math.min(x0,x1),Math.max(x0,x1),Math.min(z0,z1),Math.max(z0,z1),y1,y0,kind,rough); else hfBox(x0,x1,z0,z1,y1,kind,rough); }
  // (a shop's awning, sloping down to its edge; a beach umbrella. Kind 5: on the buildings' shade map they are not walls: g_sun.js)
  function hfAwning(a){ for(let x=a.x0+4;x<a.x1;x+=HF.C) for(let o=4;o<a.d+4;o+=HF.C/2){ const e=Math.min(o,a.d-1), z=a.z+a.f*e, y=a.y-e*a.k; hfHang(x,x,z,z,y,y-7,5); } }   // (by half squares, from the wall out, so none under a narrow one is missed; the first to reach a square is the highest)
  function hfUmbrella(x,z,r,y,h){ for(let b=z-r;b<=z+r;b+=HF.C*0.9) for(let a=x-r;a<=x+r;a+=HF.C*0.9){ const d=Math.hypot(a-x,b-z); if(d<=r) hfHang(a,a,b,b,y+h*(1-d/r),y,5); } }
  const hfHung=(x,z)=>{ const i=Math.floor((x-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); return i<0||j<0||i>=HF.nx||j>=HF.nz ? null : HF.u.get(j*HF.nx+i); };
  // (of a square with air in it, what is in the way of one whose feet are at a height: [how high it goes, its kind])
  const _way=[0,0]; function hfWay(o, feet){ _way[0]=o.s; _way[1]=o.k; for(const l of o.L) if(feet>l[1]-HF_GAP && l[0]>_way[0]){ _way[0]=l[0]; _way[1]=l[2]; } return _way; }
  // what stands there from the ground up, whatever hangs over it
  function hfSolid(x,z){ const h=hfAt(x,z); if(!h || !HF.u.size) return h; const o=hfHung(x,z); return o ? o.s : h; }
  // the ground for one whose feet are at a height: what hangs above him is not in his way
  function groundFor(x,z,feet){ const g=groundAt(x,z); if(!HF.u.size || IN.room || feet>=g) return g; const o=hfHung(x,z); if(!o) return g; return Math.max(baseAt(x,z).y, hfWay(o,feet)[0], landTop(x,z)); }
  // how high his feet may go before what hangs over him stops him (1e9: nothing over him)
  function hfCeil(x,z,feet){ const o=HF.u.size && !IN.room ? hfHung(x,z) : null; let c=1e9; if(o) for(const l of o.L){ const u=l[1]-HF_GAP; if(u>=feet && u<c) c=u; } return c; }
  function kindFor(x,z,feet){ const g=groundAt(x,z), q=groundFor(x,z,feet); if(q===g) return groundKind(x,z); const b=baseAt(x,z); if(q<=b.y) return b.k; const k=hfWay(hfHung(x,z),feet)[1]; return k===2 ? 'rail' : k===3 ? 'lamp' : 'roof'; }
  // a rotated rectangle (centre, half sizes, angle about y)
  function hfRot(cx,cz,hx,hz,a,top,kind){ const c=Math.cos(a), s=Math.sin(a), R=Math.hypot(hx,hz);
    for(let z=cz-R; z<=cz+R; z+=HF.C*0.7) for(let x=cx-R; x<=cx+R; x+=HF.C*0.7){ const dx=x-cx, dz=z-cz, u=dx*c-dz*s, v=dx*s+dz*c; if(Math.abs(u)<=hx && Math.abs(v)<=hz) hfBox(x,x,z,z,top,kind); } }
  // (from: the height it starts at, if there is air under it)
  function hfDisc(cx,cz,r,top,kind,rough,from){ const hung=from!=null && hfAir(cx,cz,from); for(let z=cz-r; z<=cz+r; z+=HF.C*0.7) for(let x=cx-r; x<=cx+r; x+=HF.C*0.7) if((x-cx)*(x-cx)+(z-cz)*(z-cz)<=r*r){ if(hung) hfHang(x,x,z,z,top,from,kind,rough); else hfBox(x,x,z,z,top,kind,rough); } }
  function hfAt(x,z){ const i=Math.floor((x-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i<0||j<0||i>=HF.nx||j>=HF.nz) return 0; const q=j*HF.nx+i; return HF.s[q]===2 ? hfSlope(x,z,q) : HF.h[q]; }
  // (a slope runs from one cell to the next, it does not go up in steps)
  function hfSlope(x,z,q){ const u=(x-HF.X0)/HF.C-0.5, v=(z-HF.Z0)/HF.C-0.5, i=Math.floor(u), j=Math.floor(v), a=u-i, b=v-j, h=HF.h[q], w=j*HF.nx+i, f=e=>{ const y=HF.h[w+e]; return Math.abs(y-h)<16 ? y : h; }; return (f(0)*(1-a)+f(1)*a)*(1-b)+(f(HF.nx)*(1-a)+f(HF.nx+1)*a)*b; }
  function hfKind(x,z){ const i=Math.floor((x-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i<0||j<0||i>=HF.nx||j>=HF.nz) return 0; return HF.k[j*HF.nx+i]; }
  // what the ground is, without anything standing on it: its height and its kind ('sea' | 'sand' | 'town' | 'deck' | 'marsh')
  function onPier(x,z){ for(const p of PIERS) if(Math.abs(x-p.x)<=p.w/2 && z>=MAP.BW_Z1-2 && z<=p.z1) return p; return null; }
  const _base={y:0,k:'sea'};
  function baseAt(x,z){
    const B=_base;
    if(x>=MAP.BW_X0 && x<=MAP.BW_X1 && z>=MAP.BW_Z0 && z<=MAP.BW_Z1){ B.y=MAP.DECK_Y; B.k='deck'; return B; }
    if(onPier(x,z)){ B.y=MAP.DECK_Y; B.k='deck'; return B; }
    // (where the town's own ground gives way to the sea, the land around may have ground of its own: g8_land)
    if(x>MAP.INLET_X+(z>0?60:2) || x<MAP.X0+300){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; return B; }
    if(z>=MAP.BW_Z1-40 || (z>=MAP.BW_Z0 && (x<MAP.BW_X0 || x>MAP.BW_X1))){ const y=sandY(x,Math.max(z,MAP.BW_Z1)); if(y<=0.5){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; } else { B.y=y; B.k='sand'; } return B; }
    if(z<MAP.BAY_Z+60*Math.sin(x*0.0013)){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; return B; }
    B.y=MAP.TOWN_Y; B.k='town'; return B;
  }
  // the top of everything at (x,z): what a bird's feet would stand on
  function groundAt(x,z){ if(IN.room && inBox(IN.room,x,z)) return inGround(IN.room,x,z); const b=baseAt(x,z), h=Math.max(hfAt(x,z), landTop(x,z)); return h>b.y ? h : b.y; }
  function groundKind(x,z){ if(IN.room && inBox(IN.room,x,z)){ inGround(IN.room,x,z); return IN.k ? (IN.k.k||'floor') : 'floor'; } const b=baseAt(x,z), h=hfAt(x,z), l=landTop(x,z); if(l>h && l>b.y) return 'roof'; if(h>b.y) return hfKind(x,z)===2?'rail':hfKind(x,z)===3?'lamp':'roof'; return b.k; }
