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
  // the beach: the sand's height by z, from the boardwalk's edge down into the surf
  function sandY(x,z){ const s=shoreZ(x); if(z<MAP.BW_Z1) return 16; if(z>s+120) return -14;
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
    sights:{}, toastT:0, help:true, upd:[], anim:[], tex:{}, mats:[], quiet:false, stats:{}, era:'1989' };   // (they are from 1989: the other years are down the road, g_road)
  // which Atlantic City: '1927', '1929' (the crash: g4c_29), '1989' (the casino boom: g4b_89) or 'now' (a hundred years
  // on). One way leads out of each, from a place of its own, and they go round in a ring (g9c_ways). NOW() is any
  // modern year: 1989 is built as today is, with its own differences (Y89); what is only today's asks TODAY(). 1929 is the
  // old town two years on, built as 1927 is, with its own differences where Y29() asks
  const NOW=()=>W.era==='1989' || W.era==='now', Y89=()=>W.era==='1989', TODAY=()=>W.era==='now', Y29=()=>W.era==='1929';
  const OFFS=()=>W.era==='1929' || W.era==='now';   // (the two years met out of season: late October 1929, and the winter of early 2027)
  const eraYear=e=>e==='1927' ? 1927 : e==='1929' ? 1929 : e==='1989' ? 1989 : NOW_YEAR;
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
      const font=()=>{ g.font=(o.weight||'')+' '+Math.floor(fs)+'px '+(o.font?('"'+o.font+'",'):'')+'"Bodoni Moda", Georgia, serif'; }; font();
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
  const HF={ C:12, X0:MAP.X0, Z0:MAP.Z0, nx:0, nz:0, h:null, k:null };
  function hfInit(){ HF.nx=Math.ceil((MAP.X1-MAP.X0)/HF.C); HF.nz=Math.ceil((MAP.Z1-MAP.Z0)/HF.C); HF.h=new Float32Array(HF.nx*HF.nz); HF.k=new Uint8Array(HF.nx*HF.nz); }
  // a solid's top over a rectangle (axis-aligned), and what it is (1 a roof, 2 a rail or a perch, 3 a lamp, 4 a tree or a pole)
  function hfBox(x0,x1,z0,z1,top,kind){ if(!HF.h || W.noHF) return;
    const i0=clamp(Math.floor((Math.min(x0,x1)-HF.X0)/HF.C),0,HF.nx-1), i1=clamp(Math.floor((Math.max(x0,x1)-HF.X0)/HF.C),0,HF.nx-1);
    const j0=clamp(Math.floor((Math.min(z0,z1)-HF.Z0)/HF.C),0,HF.nz-1), j1=clamp(Math.floor((Math.max(z0,z1)-HF.Z0)/HF.C),0,HF.nz-1);
    for(let j=j0;j<=j1;j++) for(let i=i0;i<=i1;i++){ const q=j*HF.nx+i; if(top>HF.h[q]){ HF.h[q]=top; HF.k[q]=kind||1; } } }
  // a rotated rectangle (centre, half sizes, angle about y)
  function hfRot(cx,cz,hx,hz,a,top,kind){ const c=Math.cos(a), s=Math.sin(a), R=Math.hypot(hx,hz);
    for(let z=cz-R; z<=cz+R; z+=HF.C*0.7) for(let x=cx-R; x<=cx+R; x+=HF.C*0.7){ const dx=x-cx, dz=z-cz, u=dx*c-dz*s, v=dx*s+dz*c; if(Math.abs(u)<=hx && Math.abs(v)<=hz) hfBox(x,x,z,z,top,kind); } }
  function hfDisc(cx,cz,r,top,kind){ for(let z=cz-r; z<=cz+r; z+=HF.C*0.7) for(let x=cx-r; x<=cx+r; x+=HF.C*0.7) if((x-cx)*(x-cx)+(z-cz)*(z-cz)<=r*r) hfBox(x,x,z,z,top,kind); }
  function hfAt(x,z){ const i=Math.floor((x-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i<0||j<0||i>=HF.nx||j>=HF.nz) return 0; return HF.h[j*HF.nx+i]; }
  function hfKind(x,z){ const i=Math.floor((x-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i<0||j<0||i>=HF.nx||j>=HF.nz) return 0; return HF.k[j*HF.nx+i]; }
  // what the ground is, without anything standing on it: its height and its kind ('sea' | 'sand' | 'town' | 'deck' | 'marsh')
  function onPier(x,z){ for(const p of PIERS) if(Math.abs(x-p.x)<=p.w/2 && z>=MAP.BW_Z1-2 && z<=p.z1) return p; return null; }
  const _base={y:0,k:'sea'};
  function baseAt(x,z){
    const B=_base;
    if(x>=MAP.BW_X0 && x<=MAP.BW_X1 && z>=MAP.BW_Z0 && z<=MAP.BW_Z1){ B.y=MAP.DECK_Y; B.k='deck'; return B; }
    if(onPier(x,z)){ B.y=MAP.DECK_Y; B.k='deck'; return B; }
    // (where the town's own ground gives way to the sea, the land around may have ground of its own: g8_land)
    if(x>MAP.INLET_X+120*Math.sin(z*0.002) || x<MAP.X0+300){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; return B; }
    if(z>=MAP.BW_Z1-40 || (z>=MAP.BW_Z0 && (x<MAP.BW_X0 || x>MAP.BW_X1))){ const y=sandY(x,Math.max(z,MAP.BW_Z1)); if(y<=0.5){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; } else { B.y=y; B.k='sand'; } return B; }
    if(z<MAP.BAY_Z+60*Math.sin(x*0.0013)){ if(landBase(x,z,B)) return B; B.y=0; B.k='sea'; return B; }
    B.y=MAP.TOWN_Y; B.k='town'; return B;
  }
  // the top of everything at (x,z): what a bird's feet would stand on
  function groundAt(x,z){ if(IN.room && inBox(IN.room,x,z)) return inGround(IN.room,x,z); const b=baseAt(x,z), h=Math.max(hfAt(x,z), landTop(x,z)); return h>b.y ? h : b.y; }
  function groundKind(x,z){ if(IN.room && inBox(IN.room,x,z)){ inGround(IN.room,x,z); return IN.k ? (IN.k.k||'floor') : 'floor'; } const b=baseAt(x,z), h=hfAt(x,z), l=landTop(x,z); if(l>h && l>b.y) return 'roof'; if(h>b.y) return hfKind(x,z)===2?'rail':hfKind(x,z)===3?'lamp':'roof'; return b.k; }
