  // ---------- THE MAP: Atlantic City and around as it really lies (its data: g6_mapdata), with the game's own places on it ----------
  // The game's town is the real one drawn smaller. Each cross street of the game is a real street, in the real order, from New
  // Hampshire Avenue at the Inlet down to Chelsea; past Chelsea, Ventnor and Margate are squeezed into the last few blocks before
  // Lucy. So a place in the game goes on the map by its cross street (x) and how far it is from the sea (z): g2m.
  // One sheet in two hands: an engraver's map in 1927 (no expressway: it was not built yet), a plain street map today.
  // Its frame is metres: u along the shore toward the Inlet (to the right), v inland (up). The sea is at the bottom; north leans
  // a little to the right.
  const AM={ on:false, el:null, mb:null, mo:null, w:0, h:0, dpr:1, k:0, cu:0, cv:0, dirty:true, t:0, P:null, pts:new Map(), pinch:null, boxes:[], fboxes:[] };
  const AM_ST={
    old:{ sea:'#9fb8b4', wl:'rgba(28,58,66,', land:'#efe2c4', marsh:'#b7b98a', tuft:'rgba(66,74,36,.5)', ink:'#5e4430', bw:'#8a5a32', deck:'#c9a06a', own:'#f0c050',
      water:'#2b5260', text:'#3a2a1c', halo:'rgba(239,226,196,.88)', serif:true },
    now:{ sea:'#aad3df', land:'#f2efe9', marsh:'#cfe0b4', tuft:'rgba(76,116,58,.42)', ink:'#8c8478', bw:'#b8865a', deck:'#d6c09a', own:'#f0c050',
      water:'#2c6a8a', text:'#2a2a2a', halo:'rgba(255,255,255,.9)', serif:false } };
  const NORTH=31.5*Math.PI/180;   // (true north, clockwise from the map's up: the shore runs 58.5° east of north)

  // the sheet's lines, read once: each ring or line is a start point and then steps from the point before
  function amPaths(){ if(AM.P) return AM.P; const D=ACMAP, P={ land:new Path2D(), wet:new Path2D(), str:[null, new Path2D(), new Path2D(), new Path2D(), new Path2D()], bw:new Path2D() };
    const run=(p, a, o, close)=>{ let u=a[o], v=a[o+1]; p.moveTo(u,v); for(let i=o+2;i+1<a.length;i+=2){ u+=a[i]; v+=a[i+1]; p.lineTo(u,v); } if(close) p.closePath(); };
    for(const poly of D.land) for(const r of poly) run(P.land, r, 0, true);
    for(const poly of D.wet) for(const r of poly) run(P.wet, r, 0, true);
    for(const s of D.str) if(P.str[s[0]]) run(P.str[s[0]], s, 1, false);
    for(const b of D.bw) run(P.bw, b, 0, false);
    return AM.P=P; }

  // ---------- the game's ground on the real map ----------
  // ank: [game x, u, the waterline, the boards' sea edge, the boards' land edge, Pacific, Atlantic, Arctic, the bay's edge (each a v), ...]
  let AK=null;
  function amAnchors(){ if(AK) return AK; const a=ACMAP.ank.map(r=>r.slice(0,9)).sort((p,q)=>p[0]-q[0]), lo=a[0], hi=a[a.length-1];
    return AK=[[MAP.X0, -4300].concat(lo.slice(2))].concat(a, [[MAP.X1, 6560].concat(hi.slice(2))]); }   // (the ends of the game: the Margate line, and the Inlet itself)
  const _gm=new Float64Array(9);
  function g2m(x, z, out){ const A=amAnchors(); let i=0; while(i<A.length-2 && x>A[i+1][0]) i++;
    const a=A[i], b=A[i+1], t=(x-a[0])/(b[0]-a[0]); for(let j=1;j<9;j++) _gm[j]=a[j]+(b[j]-a[j])*t;   // (past either end it runs straight on)
    _gm[3]=_gm[4]-9; _gm[4]+=9;   // (the game's deck is the boardwalk as drawn: 18 metres wide, on its line)
    const Z0=shoreZ(x), Z=[Z0, MAP.BW_Z1, MAP.BW_Z0, MAP.PACIFIC, MAP.ATLANTIC, MAP.ARCTIC, MAP.BAY_Z]; let v;
    if(z>=Z0) v=_gm[2]-(z-Z0)*0.12;                       // (out to sea)
    else if(z<=Z[6]) v=_gm[8]+(Z[6]-z)*0.3;               // (out over the bay)
    else { let j=0; while(j<5 && z<Z[j+1]) j++; const s=(z-Z[j])/(Z[j+1]-Z[j]); v=_gm[2+j]+(_gm[3+j]-_gm[2+j])*s; }
    out=out||[0,0]; out[0]=_gm[1]; out[1]=v; return out; }
  // a v column of the anchors at a given u (to run an avenue's name along it)
  function amColAt(u, col){ const A=amAnchors(); let i=0; while(i<A.length-2 && u>A[i+1][1]) i++; const a=A[i], b=A[i+1], t=(u-a[1])/((b[1]-a[1])||1); return a[col]+(b[col]-a[col])*t; }
  const amShort=s=>String(s).replace(/Martin Luther King/,'M. L. King').replace(/ Boulevard$/,' Blvd').replace(/ Avenue$/,' Ave').replace(/ Place$/,' Pl').replace(/^North /,'N. ').replace(/^South /,'S. ');
  const amS=(u, v, o)=>{ o[0]=AM.w/2+(u-AM.cu)*AM.k; o[1]=AM.h/2-(v-AM.cv)*AM.k; return o; };

  // ---------- a label: placed only where it does not cover another ----------
  function amFont(S, sz, wt, it){ return (it?'italic ':'')+(wt||400)+' '+sz+'px '+(S.serif ? '"Bodoni Moda", Georgia, serif' : '"Helvetica Neue", Arial, sans-serif'); }
  function amLabel(g, txt, x, y, o, S, boxes){
    const sz=o.sz||11, rot=o.rot||0, sp=o.sp||0; g.font=amFont(S, sz, o.wt, o.it); if('letterSpacing' in g) g.letterSpacing=sp+'px';
    const tw=g.measureText(txt).width-sp, th=sz*1.15, c=Math.abs(Math.cos(rot)), s=Math.abs(Math.sin(rot)), bw=tw*c+th*s, bh=tw*s+th*c;
    let cx=x+(o.dx||0), cy=y+(o.dy||0); if(o.left){ cx+=tw/2*Math.cos(rot); cy+=tw/2*Math.sin(rot); } else if(o.right){ cx-=tw/2*Math.cos(rot); cy-=tw/2*Math.sin(rot); }
    const b=[cx-bw/2-2, cy-bh/2-1, cx+bw/2+2, cy+bh/2+1], m=o.edge==null?4:o.edge;
    if(b[0]<m || b[1]<m || b[2]>AM.w-m || b[3]>AM.h-m){ if('letterSpacing' in g) g.letterSpacing='0px'; return false; }
    if(!o.force) for(const L of (o.also ? [boxes, o.also] : [boxes])) for(const q of L) if(b[0]<q[2] && q[0]<b[2] && b[1]<q[3] && q[1]<b[3]){ if('letterSpacing' in g) g.letterSpacing='0px'; return false; }
    boxes.push(b); if(o.plate){ g.save(); g.fillStyle=o.plate; g.strokeStyle='rgba(20,16,22,.55)'; g.lineWidth=0.8; g.beginPath(); g.rect(b[0], b[1], b[2]-b[0], b[3]-b[1]); g.fill(); g.stroke(); g.restore(); }
    g.save(); g.translate(cx, cy); g.rotate(rot); g.textAlign='center'; g.textBaseline='middle';
    if(o.halo!==false){ g.lineWidth=o.hw||3.2; g.strokeStyle=o.halo||S.halo; g.lineJoin='round'; g.strokeText(txt, sp/2, 0); }
    g.fillStyle=o.col||S.text; g.fillText(txt, sp/2, 0); g.restore(); if('letterSpacing' in g) g.letterSpacing='0px'; return true; }

  // ---------- the sheet itself: drawn again only when it is moved or zoomed ----------
  function amBase(){
    const g=AM.mb.getContext('2d'), w=AM.w, h=AM.h, d=AM.dpr, k=AM.k, px=1/k, now=NOW(), S=now?AM_ST.now:AM_ST.old, P=amPaths(), zf=clamp(Math.sqrt(7/px), 0.55, 2.2), B=[];
    const toM=()=>g.setTransform(k*d, 0, 0, -k*d, (w/2-AM.cu*k)*d, (h/2+AM.cv*k)*d), toS=()=>g.setTransform(d, 0, 0, d, 0, 0), o=[0,0];
    toS(); g.fillStyle=S.sea; g.fillRect(0, 0, w, h);
    if(!now){ g.strokeStyle=S.wl+'.12)'; g.lineWidth=1; g.beginPath(); for(let y=2.5;y<h;y+=5){ g.moveTo(0,y); g.lineTo(w,y); } g.stroke(); }
    toM(); g.lineJoin='round'; g.lineCap='round';
    if(!now){ for(const [p,a] of [[24,.06],[14,.09],[7,.15],[3,.3]]){ g.strokeStyle=S.wl+a+')'; g.lineWidth=p*px; g.stroke(P.land); } }   // (the engraver's water lines round every shore)
    else { g.strokeStyle='rgba(80,130,160,.55)'; g.lineWidth=1.4*px; g.stroke(P.land); }
    g.fillStyle=S.land; g.fill(P.land, 'evenodd');
    g.fillStyle=S.marsh; g.fill(P.wet, 'evenodd');
    g.save(); g.clip(P.wet, 'evenodd'); toS(); g.strokeStyle=S.tuft; g.lineWidth=0.9; g.beginPath();   // (tufts of marsh grass)
    for(let y=4, r=0; y<h; y+=8, r++) for(let x=(r%2)*6; x<w; x+=12){ g.moveTo(x-2.2,y); g.lineTo(x-1.2,y-2.6); g.moveTo(x,y); g.lineTo(x,y-3.4); g.moveTo(x+2.2,y); g.lineTo(x+1.2,y-2.6); }
    g.stroke(); g.restore();
    // the streets
    if(now){ const cas=['','#d6cec2','#cbbfae','#d2a347','#c97a3c'], fil=['','#ffffff','#ffffff','#f8d77e','#f2a96a'], cw=[0,1.7,2.4,3.2,3.8], fw=[0,1.0,1.5,2.1,2.6];
      for(let c=1;c<=4;c++){ g.strokeStyle=cas[c]; g.lineWidth=cw[c]*zf*px; g.stroke(P.str[c]); }
      if(px<12) for(let c=1;c<=4;c++){ g.strokeStyle=fil[c]; g.lineWidth=fw[c]*zf*px; g.stroke(P.str[c]); } }
    else { g.strokeStyle=S.ink; const sw=[0,0.5,0.9,1.3]; for(let c=1;c<=3;c++){ g.lineWidth=sw[c]*zf*px; g.stroke(P.str[c]); } }
    g.strokeStyle=S.bw; g.lineWidth=Math.max(Math.max(2, 3.2*zf)*px, 18); g.stroke(P.bw);   // (never thinner than it really is: about 18 metres)
    // the game's own: its piers, its hotels, and the lots the two of them bought
    const poly=(pts)=>{ const p=new Path2D(); let first=true; for(let i=0;i<pts.length;i++){ const a=pts[i], b=pts[(i+1)%pts.length], n=Math.max(1, Math.ceil(Math.hypot(b[0]-a[0], b[1]-a[1])/150));
        for(let j=0;j<n;j++){ const t=j/n; g2m(a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, o); if(first){ p.moveTo(o[0],o[1]); first=false; } else p.lineTo(o[0],o[1]); } } p.closePath(); return p; };
    g.lineWidth=0.9*px; g.strokeStyle='#141016';
    for(const q of PIERS){ const p=poly([[q.x-q.w/2, MAP.BW_Z1], [q.x+q.w/2, MAP.BW_Z1], [q.x+q.w/2, q.z1], [q.x-q.w/2, q.z1]]); g.fillStyle=S.deck; g.fill(p); g.stroke(p); }
    if(px<9) for(const H of HOTELS){ const m=(H.x1-H.x0)>200 ? 40 : 10, p=poly([[H.x0+m, -520], [H.x1-m, -520], [H.x1-m, -60], [H.x0+m, -60]]); g.fillStyle=now?'rgba(200,190,176,.55)':'rgba(200,160,110,.45)'; g.fill(p); g.stroke(p); }   // (see-through: the real streets show under the game's hotels)
    const lots=fold().lots; for(const L of lots){ const p=poly([[L.x0, -150], [L.x1, -150], [L.x1, -14], [L.x0, -14]]); g.fillStyle=S.own; g.fill(p); g.stroke(p); }
    toS();
    // what sits on top of the sheet (kept clear of labels): the title, the compass and the scale
    amFrame(g, S, now, B); AM.fboxes=B.slice();
    // the names, the most important first; each goes only where it has room
    const L=ACMAP.lab, found=id=>W.sights[id]!=null, lab=(t, u, v, op)=>{ amS(u, v, o); return amLabel(g, t, o[0], o[1], op, S, B); };
    const sea=amS(AM.cu, AM.cv-(h/2-40)/k, [0,0]); if(AM.cv-(h/2-40)/k < amColAt(AM.cu, 2)-500) amLabel(g, now?'Atlantic Ocean':'ATLANTIC OCEAN', w/2, sea[1], {sz:now?15:16, it:true, sp:now?2:6, col:S.water, halo:false}, S, B);
    for(const q of L) if(q[3]===0) lab(now?q[0]:q[0].toUpperCase(), q[1], q[2], {sz:px<12?17:15, wt:700, sp:now?0.5:3, col:S.text});
    for(const q of L) if(q[3]===1) lab(now?q[0]:q[0].toUpperCase(), q[1], q[2], {sz:13, wt:700, sp:now?0.3:2});
    for(const q of L) if(q[3]===5 && (px<10 || !/Basin|Harbor|Channel/.test(q[0]))) lab(q[0], q[1], q[2], {sz:px<12?12:11, it:true, col:S.water, halo:false});
    for(const q of L) if(q[3]===6 || q[3]===7){ if(px>14) continue; const lh=q[3]===6, f=lh ? (found('lighthouse')||found('nlighthouse')) : (found('lucy')||found('nlucy'));
      amS(q[1], q[2], o); g.fillStyle=lh?'#fff4d0':'#9a8a7a'; g.strokeStyle='#141016'; g.lineWidth=1.4; g.beginPath(); g.arc(o[0], o[1], 3.6, 0, 6.2832); g.fill(); g.stroke();
      lab((f?'★ ':'')+(lh?(now?'Absecon Lighthouse':'Absecon Light'):q[0]), q[1], q[2], {sz:11, wt:700, it:true, left:true, dx:7, col:f?'#a3301f':S.text}); }
    if(px<12) for(const q of L) if(q[3]===4) lab(q[0], q[1], q[2], {sz:10, it:true});
    if(px<16) for(const q of L) if(q[3]===2) lab(now?q[0]:q[0].toUpperCase(), q[1], q[2], {sz:10, sp:now?0:1.2});
    if(px<9) for(const q of L) if(q[3]===3) lab(q[0], q[1], q[2], {sz:10, it:true});
    if(px<10){
      // the avenues along the shore, and the boardwalk
      const uc=clamp(AM.cu, 1500, 6000), slope=(col)=>{ const a=amColAt(uc-300, col), b=amColAt(uc+300, col); return -Math.atan2(b-a, 600); };
      for(const [col, nm] of [[5,'Pacific Avenue'], [6,'Atlantic Avenue'], [7,'Arctic Avenue']]) for(const du of [0, -1100, 1100]){ const u=uc+du; if(u<1300 || u>6200) continue; if(lab(nm, u, amColAt(u, col), {sz:10, it:true, rot:slope(col)})) break; }
      for(const du of [0, -900, 900]){ const u=uc+du; if(u<1200 || u>6150) continue; if(lab(now?'Boardwalk':'The Boardwalk', u, amColAt(u, 3)-38, {sz:10.5, wt:700, it:true, col:S.bw, rot:slope(3)})) break; }
      // the cross streets, by their names in this year: up from the boards, as the game's signposts read
      for(const a of ACMAP.ank){ const nm=amShort(now?a[10]:a[9]); amS(a[1], a[4], o); amLabel(g, nm, o[0], o[1]-6, {sz:9.5, rot:-Math.PI/2, left:true, col:S.text, hw:2.6}, S, B); }
    }
    if(px<14) for(const q of PIERS){ g2m(q.x, (MAP.BW_Z1+q.z1)/2+120, o); const nm=now ? ({grand:'Shopping Pier', hipp:'Hippodrome Pier', wheel:'Wheel Pier'}[q.id]||'Pier') : q.name.toLowerCase().replace(/(^|\s)\S/g, m=>m.toUpperCase());
      lab(nm, o[0], o[1], {sz:10, wt:700, rot:-Math.PI/2, col:'#4a2e18'}); }
    if(px<5) for(const H of HOTELS) if(H.name){ g2m(H.cx, -290, o); lab(H.name.toLowerCase().replace(/(^|\s)\S/g, m=>m.toUpperCase()), o[0], o[1], {sz:9, wt:700}); }
    if(lots.length && px<7){ const q=lots[0]; g2m((q.x0+q.x1)/2, -82, o); lab('Tony & Vinny’s', o[0], o[1], {sz:9.5, wt:700, it:true, col:'#7a4a00', dy:-10}); }
    AM.boxes=B;   // (the markers keep clear of these names)
  }
  // the title, the compass and the scale bar, each kept clear of the names
  function amFrame(g, S, now, B){
    const w=AM.w, h=AM.h, k=AM.k;
    // the title: an engraver's cartouche in 1927, a plain plate today (bottom right, out at sea)
    const cw=now?200:226, ch=now?50:72, x0=w-cw-12, y0=h-ch-12;
    if(w>420 && h>300){ g.save(); g.fillStyle=now?'rgba(255,255,255,.92)':S.land; g.strokeStyle='#141016'; g.lineWidth=2; g.fillRect(x0, y0, cw, ch); g.strokeRect(x0, y0, cw, ch);
      if(!now){ g.lineWidth=0.8; g.strokeRect(x0+4, y0+4, cw-8, ch-8); }
      g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=S.text;
      if(now){ g.font=amFont(S, 15, 700); g.fillText('Atlantic City & around', x0+cw/2, y0+19); g.font=amFont(S, 11.5, 400); g.fillText(roadFound() ? 'as it lay in '+eraName(W.era) : 'whenever this is', x0+cw/2, y0+36); }
      else { g.font=amFont(S, 17, 700); if('letterSpacing' in g) g.letterSpacing='2.5px'; g.fillText('ATLANTIC CITY', x0+cw/2+1, y0+21); if('letterSpacing' in g) g.letterSpacing='0px';
        g.font=amFont(S, 12.5, 400, true); g.fillText('and Vicinity', x0+cw/2, y0+39); g.font=amFont(S, 12, 700); g.fillText(roadFound() ? '~ '+eraName(W.era)+' ~' : '~ ? ? ? ~', x0+cw/2, y0+56); }
      g.restore(); B.push([x0-4, y0-4, x0+cw+4, y0+ch+4]); }
    // the compass: north leans to the right
    const cx=34, cy=h-70, r=20; g.save(); g.translate(cx, cy); g.fillStyle=now?'rgba(255,255,255,.85)':'rgba(239,226,196,.9)'; g.strokeStyle='#141016'; g.lineWidth=1.2;
    g.beginPath(); g.arc(0, 0, r, 0, 6.2832); g.fill(); g.stroke(); g.rotate(NORTH);
    if(!now){ g.lineWidth=0.8; g.beginPath(); g.arc(0, 0, r-4, 0, 6.2832); g.stroke(); for(let i=0;i<8;i++){ g.save(); g.rotate(i*Math.PI/4); g.beginPath(); g.moveTo(0, -(i%2?r*0.55:r-2)); g.lineTo(3, 0); g.lineTo(-3, 0); g.closePath(); g.fillStyle=i===0?'#a3301f':'#3a2a1c'; g.fill(); g.restore(); } }
    else { g.beginPath(); g.moveTo(0, -r+3); g.lineTo(6, 6); g.lineTo(0, 2); g.lineTo(-6, 6); g.closePath(); g.fillStyle='#2a2a2a'; g.fill(); }
    g.font=amFont(S, 11, 700); g.textAlign='center'; g.textBaseline='middle'; g.fillStyle=now?'#2a2a2a':'#a3301f'; g.lineWidth=3; g.strokeStyle=S.halo; g.strokeText('N', 0, -r-9); g.fillText('N', 0, -r-9); g.restore();
    B.push([cx-r-4, cy-r-20, cx+r+4, cy+r+4]);
    // the scale: miles in 1927, kilometres today
    const unit=now?1000:1609.344, steps=now?[0.1,0.2,0.5,1,2,5]:[0.1,0.25,0.5,1,2,5]; let n=steps[0]; for(const s of steps) if(s*unit*k<=130) n=s;
    const L=n*unit*k, sx=14, sy=h-24; g.save(); g.fillStyle='#141016'; g.strokeStyle='#141016'; g.lineWidth=1.2;
    for(let i=0;i<4;i++){ g.fillStyle=i%2?(now?'#fff':S.land):'#141016'; g.fillRect(sx+i*L/4, sy, L/4, 5); } g.strokeRect(sx, sy, L, 5);
    const nm=now ? (n<1 ? (n*1000)+' m' : n+' km') : (n===0.25?'¼ mile':n===0.5?'½ mile':n===0.1?'⅒ mile':n+(n===1?' mile':' miles'));
    g.font=amFont(S, 11, 700, !now); g.textAlign='left'; g.textBaseline='bottom'; g.lineWidth=3; g.strokeStyle=S.halo; g.strokeText(nm, sx, sy-2); g.fillStyle=S.text; g.fillText(nm, sx, sy-2); g.restore();
    B.push([sx-4, sy-18, sx+Math.max(L, 60)+4, sy+9]);
  }

  // ---------- what moves on it: the two birds, the next errand, the people they know ----------
  function amJob(){ const F=timeJob(); if(F) return F; const D=W.don; if(D){ const p=pinTarget(); if(p) return {text:DON_JOB[D.stage]||'', pin:p}; } return null; }
  function amOver(){
    const g=AM.mo.getContext('2d'), d=AM.dpr, w=AM.w, h=AM.h, now=NOW(), S=now?AM_ST.now:AM_ST.old, o=[0,0], q=[0,0], t=W.t, B=[], NB=AM.boxes;
    g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h);
    const at=(x, z)=>{ g2m(x, z, q); return amS(q[0], q[1], [0,0]); };
    const dot=(p, fill, r)=>{ g.beginPath(); g.arc(p[0], p[1], r||4.2, 0, 6.2832); g.fillStyle=fill; g.fill(); g.lineWidth=1.6; g.strokeStyle='#141016'; g.stroke(); B.push([p[0]-6, p[1]-6, p[0]+6, p[1]+6]); };
    const SIDES=[{left:true, dx:8}, {right:true, dx:-8}, {dy:13}, {dy:-13}, {left:true, dx:8, dy:-14}, {right:true, dx:-8, dy:-14}, {left:true, dx:8, dy:14}, {right:true, dx:-8, dy:14}];
    const place=(p, txt, base, sides, must)=>{   // (clear of everything; else, if it must show, on a slip of paper over the street names but clear of the other markers)
      for(const v of sides) if(amLabel(g, txt, p[0], p[1], Object.assign({also:NB}, base, v), S, B)) return true;
      if(!must) return false; for(const v of sides) if(amLabel(g, txt, p[0], p[1], Object.assign({plate:S.halo, also:AM.fboxes}, base, v), S, B)) return true;
      return amLabel(g, txt, p[0], p[1], Object.assign({plate:S.halo}, base, sides[0], {force:true}), S, B); };
    const tag=(p, txt, op, must)=>place(p, txt, Object.assign({sz:11, wt:700, edge:2}, op||{}), SIDES, must);
    // first every mark is put down and its room kept, then the names find room among them: Tony's (or Vinny's) first, then the pipe, the errand, the people, the other bird, the sights
    // the two of them: where their arrows go
    const BD=W.birds.map(Bd=>{ const r=Bd.r, mine=Bd===me(), xz=inXZ(Bd), p=at(xz[0], xz[1]); g2m(xz[0]+Math.sin(r.head)*80, xz[1]+Math.cos(r.head)*80, q); const p2=amS(q[0], q[1], [0,0]);
      const m=16, off=p[0]<m || p[0]>w-m || p[1]<m || p[1]>h-m, x=clamp(p[0], m, w-m), y=clamp(p[1], m, h-m), sz=mine?11:8.5;
      B.push([x-sz-2, y-sz-2, x+sz+2, y+sz+2]); return {Bd, mine, x, y, sz, off, rot:off ? Math.atan2(p[1]-y, p[0]-x) : Math.atan2(p2[1]-p[1], p2[0]-p[0])}; });
    // the people they know, and the pipe, glowing
    const F=W.finch, st=F ? fold() : null, P=[];
    { const pul=0.5+0.5*Math.sin(t*4); for(const q of wayMap()){ const p=at(q[0], q[1]); g.beginPath(); g.arc(p[0], p[1], 7+pul*5, 0, 6.2832); g.fillStyle='rgba(120,255,170,'+(0.35-pul*0.2)+')'; g.fill(); dot(p, '#7dffb0', 4.6); P.push([p, q[2], null]); } if(W.road) for(const q of W.road.map()) P.push([at(q[0],q[1]), q[2], q[3]]); }
    if(F){ P.push([at(FIN.x, FIN.z), Y87() ? (st.match ? 'Finch & Wren Land' : 'Finch Land & Title') : now ? (st.match ? 'Finch & Wren Trust' : 'The old savings window') : Y32() ? 'Mr. Finch’s card table' : 'Penny Savings · Mr. Finch', '#2f5a48']); if(!now) P.push([at(FIN.wx, FIN.wz), 'Miss Wren’s taffy cart', '#2f8a8a']); }
    if(W.don) P.push([at(W.don.x, W.don.z), 'Don Pellicano', '#141016']); else if(now && W.statue) P.push([at(W.statue[0], W.statue[2]), 'The Don, in bronze', '#8a6a3a']);
    if(W.mac) P.push([at(W.mac.x, W.mac.z), now ? 'Dee' : 'Mac', '#8a5a32']);
    for(const [p, , c] of P) if(c) dot(p, c);
    // the land: a block is four little squares at its street, gold where the lot is theirs (g9g_land); in 1932 every block that is for sale, in the other years the ones they have a hand in
    const LD=[]; if(F){ const at0=mkNow().at; for(const b of BLOCKS){ const n=blkLots(st, b).filter(l=>lotStamp(l)<=at0).length; if(!n && !Y32()) continue; const p=b.x==null ? at(-900,-7400) : at(b.x, b.a==='b' ? -150 : -210), s=clamp(AM.k*24, 3, 4.6);
      for(let j=0;j<BLK_N;j++){ g.beginPath(); g.rect(p[0]+(j-BLK_N/2)*(s+1.2)+0.6, p[1]-s/2, s, s); g.fillStyle=j<n ? '#f0b820' : S.halo; g.fill(); g.lineWidth=1.1; g.strokeStyle='#141016'; g.stroke(); } B.push([p[0]-2*s-4, p[1]-s/2-2, p[0]+2*s+4, p[1]+s/2+2]); LD.push([p, b.st+(n===BLK_N ? ' · all theirs' : ''), n]); } }
    // sights found (Lucy and the lighthouse are starred where they really stand)
    const SG=[]; for(const s of SIGHTS){ if(W.sights[s.id]==null || !s.at || s.inside || /lucy|lighthouse/.test(s.id)) continue; const a=s.at(); if(!a) continue; const p=at(a[0], a[2]);
      g.font=amFont(S, 13, 700); g.textAlign='center'; g.textBaseline='middle'; g.lineWidth=3; g.strokeStyle=S.halo; g.strokeText('★', p[0], p[1]); g.fillStyle='#d09a20'; g.fillText('★', p[0], p[1]); B.push([p[0]-6, p[1]-6, p[0]+6, p[1]+6]); SG.push([p, s.name]); }
    // the next errand: a red pin, bobbing
    const J=amJob(); let JP=null; if(J && J.pin){ const p=at(J.pin[0], J.pin[2]), y=p[1]-Math.abs(Math.sin(t*3))*4;
      g.beginPath(); g.moveTo(p[0], y); g.bezierCurveTo(p[0]-9, y-11, p[0]-7, y-21, p[0], y-21); g.bezierCurveTo(p[0]+7, y-21, p[0]+9, y-11, p[0], y); g.fillStyle='#d6452f'; g.fill(); g.lineWidth=1.6; g.strokeStyle='#141016'; g.stroke();
      g.beginPath(); g.arc(p[0], y-14, 3, 0, 6.2832); g.fillStyle='#f6eee0'; g.fill(); B.push([p[0]-9, y-23, p[0]+9, y+2]); if(J.text) JP=[p[0], y-12, J.text.split(' · ')[0]]; }
    // the names
    const birdName=b=>place([b.x, b.y], b.Bd.name, {sz:b.mine?12.5:11, wt:700, edge:2, col:b.mine?'#a3301f':S.text}, [{left:true, dx:b.sz+5, dy:-1}, {right:true, dx:-b.sz-5, dy:-1}, {dy:b.sz+11}, {dy:-b.sz-11}], b.mine);
    for(const b of BD) if(b.mine) birdName(b);
    tag(P[0][0], P[0][1], null, true);
    if(JP) tag([JP[0], JP[1]], JP[2], {sz:10.5, wt:700, it:true, col:'#a3301f'}, true);
    for(let i=1;i<P.length;i++) tag(P[i][0], P[i][1]);
    for(const b of BD) if(!b.mine) birdName(b);
    for(const [p, nm, n] of LD.sort((a,b)=>b[2]-a[2])) if(n===BLK_N || AM.k>1/14) tag(p, nm, {sz:10, wt:n ? 700 : 400, col:n ? '#8a5a10' : S.text});
    if(AM.k>1/9) for(const [p, nm] of SG) tag(p, nm, {sz:10, wt:400, it:true});
    // and the arrows on top, pointing the way they face
    for(const b of BD.slice().sort((a, c)=>a.mine-c.mine)){ const {Bd, mine, x, y, sz, off, rot}=b;
      g.save(); g.translate(x, y);
      if(mine && !off){ const pul=0.5+0.5*Math.sin(t*5); g.beginPath(); g.arc(0, 0, 12+pul*5, 0, 6.2832); g.fillStyle='rgba(214,69,47,'+(0.28-pul*0.16)+')'; g.fill(); }
      g.rotate(rot); g.beginPath(); g.moveTo(sz, 0); g.lineTo(-sz*0.75, sz*0.68); g.lineTo(-sz*0.38, 0); g.lineTo(-sz*0.75, -sz*0.68); g.closePath();
      g.fillStyle=Bd.gull?'#ffffff':'#23202a'; g.fill(); g.lineWidth=mine?2.2:1.6; g.strokeStyle=Bd.gull?'#141016':'#f3e3c0'; g.stroke(); if(!Bd.gull){ g.lineWidth=0.8; g.strokeStyle='#141016'; g.stroke(); }
      g.restore(); }
  }

  // ---------- the panel: open, move, zoom ----------
  const amKmin=()=>Math.min(AM.w/(ACMAP.box[2]-ACMAP.box[0]), AM.h/(ACMAP.box[3]-ACMAP.box[1]));
  const amKtown=()=>clamp(Math.max(AM.w, AM.h*1.2)/6500, amKmin(), AM.w/900);
  function amClampV(){ const b=ACMAP.box; AM.cu=clamp(AM.cu, b[0], b[2]); AM.cv=clamp(AM.cv, b[1], b[3]); }
  function amCentre(){ const xz=inXZ(me()), o=g2m(xz[0], xz[1]); AM.cu=o[0]; AM.cv=o[1]+90/AM.k*0.6; amClampV(); AM.dirty=true; }
  function amZoomAt(sx, sy, f){ const k2=clamp(AM.k*f, amKmin()*0.92, AM.w/900); if(Math.abs(k2-AM.k)<1e-9) return;
    const u=AM.cu+(sx-AM.w/2)/AM.k, v=AM.cv-(sy-AM.h/2)/AM.k; AM.k=k2; AM.cu=u-(sx-AM.w/2)/k2; AM.cv=v+(sy-AM.h/2)/k2; amClampV(); AM.dirty=true; }
  function amBtn(m){ if(m==='x'){ mapShow(false); return; }
    if(m==='town'){ AM.k=amKtown(); amCentre(); } else if(m==='shore'){ AM.k=amKmin(); const b=ACMAP.box; AM.cu=(b[0]+b[2])/2; AM.cv=(b[1]+b[3])/2; } else if(m==='me') amCentre();
    AM.dirty=true; }
  function amSize(){ const mc=AM.mb.parentNode, w=mc.clientWidth, h=mc.clientHeight, d=Math.min(window.devicePixelRatio||1, 2); if(!w || !h) return;
    if(w===AM.w && h===AM.h && d===AM.dpr) return; const fresh=!AM.w; AM.w=w; AM.h=h; AM.dpr=d;
    for(const c of [AM.mb, AM.mo]){ c.width=Math.round(w*d); c.height=Math.round(h*d); }
    if(fresh || !AM.k) AM.k=amKtown(); AM.k=clamp(AM.k, amKmin()*0.92, w/900); AM.dirty=true; }
  function amEl(){ if(AM.el && AM.el.isConnected) return AM.el;
    const el=document.createElement('div'); el.className='amap'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-label', 'Map of Atlantic City');
    el.innerHTML='<div class="mh"><b></b><button data-m="town">Town</button><button data-m="shore">Shore</button><button data-m="me">Find me</button><button data-m="x" class="x" aria-label="Close the map">✕</button></div>'
      +'<div class="mc"><canvas></canvas><canvas></canvas></div><div class="mf"><span class="nt"></span><span class="os">Map data © OpenStreetMap contributors (ODbL)</span></div>';
    W.hud.appendChild(el); AM.el=el; AM.w=AM.h=0; const cs=el.querySelectorAll('canvas'); AM.mb=cs[0]; AM.mo=cs[1];
    el.querySelectorAll('.mh button').forEach(b=>b.addEventListener('click', e=>{ e.preventDefault(); amBtn(b.dataset.m); b.blur(); }));
    const mc=el.querySelector('.mc'), rel=e=>{ const r=mc.getBoundingClientRect(); return [e.clientX-r.left, e.clientY-r.top]; };
    mc.addEventListener('pointerdown', e=>{ e.preventDefault(); try{ mc.setPointerCapture(e.pointerId); }catch(_){} AM.pts.set(e.pointerId, {x:e.clientX, y:e.clientY}); AM.pinch=null; mc.classList.add('drag'); });
    mc.addEventListener('pointermove', e=>{ const p=AM.pts.get(e.pointerId); if(!p) return;
      if(AM.pts.size===1){ AM.cu-=(e.clientX-p.x)/AM.k; AM.cv+=(e.clientY-p.y)/AM.k; p.x=e.clientX; p.y=e.clientY; amClampV(); AM.dirty=true; return; }
      p.x=e.clientX; p.y=e.clientY; const [a, b]=[...AM.pts.values()], r=mc.getBoundingClientRect(), dd=Math.hypot(a.x-b.x, a.y-b.y)||1, mx=(a.x+b.x)/2-r.left, my=(a.y+b.y)/2-r.top;
      if(AM.pinch){ AM.cu-=(mx-AM.pinch.mx)/AM.k; AM.cv+=(my-AM.pinch.my)/AM.k; amZoomAt(mx, my, dd/AM.pinch.d); } AM.pinch={d:dd, mx, my}; });
    const up=e=>{ AM.pts.delete(e.pointerId); AM.pinch=null; if(!AM.pts.size) mc.classList.remove('drag'); };
    mc.addEventListener('pointerup', up); mc.addEventListener('pointercancel', up);
    mc.addEventListener('wheel', e=>{ e.preventDefault(); e.stopPropagation(); const p=rel(e); amZoomAt(p[0], p[1], Math.exp(-e.deltaY*0.0016)); }, {passive:false});
    mc.addEventListener('dblclick', e=>{ e.preventDefault(); const p=rel(e); amZoomAt(p[0], p[1], 2); });
    return el; }
  function mapShow(on){ if(!W.hud) return; if(!on && !AM.el) return; const el=amEl(); AM.on=!!on; el.classList.toggle('on', AM.on); W.hud.classList.toggle('mapping', AM.on);
    const b=W.hud.querySelector('[data-a="map"]'); if(b) b.classList.toggle('on', AM.on); if(!AM.on){ AM.pts.clear(); return; }
    W.hud.querySelector('.journal').classList.remove('on');
    el.querySelector('.mh b').textContent=eraTitle(W.era);
    el.querySelector('[data-m="me"]').textContent='Find '+me().name;
    el.querySelector('.nt').textContent='The real streets and shore. The game’s town is drawn smaller: block for block from the Inlet to Chelsea, then Ventnor and Margate squeezed into the last few blocks before Lucy.';
    amSize(); amCentre(); AM.t=0; mapTick(0); }
  const mapToggle=()=>mapShow(!AM.on);
  function mapTick(dt){ if(!AM.on || W.cover || !AM.el) return; AM.t-=dt;
    if(AM.t<=0 || AM.dirty){ if(AM.t<=0){ AM.t=1/15; amSize(); } if(AM.dirty){ AM.dirty=false; amBase(); } amOver(); } }

  // ---------- on the boards: a signpost at the end of each cross street, with its real name in this year ----------
  function buildStreetSigns(){
    const now=NOW(), Y=MAP.DECK_Y, z=22, SW=512, SH=64, NS=64, NR=(NS/2).toFixed(1), names=[], list=[], parts=[];
    for(const a of ACMAP.ank){ let x=a[0]; if(x<MAP.BW_X0+60 || x>MAP.BW_X1-60) continue;
      { const L0=MAP.BW_X0+250, lp=L0+Math.round((x-L0)/260)*260, off=x-lp; if(Math.abs(off)<54) x=lp+(off<0?-54:54); }   // (stood clear of the lamp nearest the street's end: b_world's land-side lamps)
      const nm=now ? String(a[10]).replace(/Martin Luther King/,'M L King').replace(/ Avenue$/,' Ave').replace(/ Place$/,' Pl').replace(/ Boulevard$/,' Blvd') : String(a[9]).replace(/ Avenue$/,' Ave.').replace(/ Place$/,' Pl.').toUpperCase();
      const slot=names.length; names.push(nm); if(slot>=NS) break;
      list.push({x, y:Y+56, z:z+0.45, s:58, sy:7.25, sz:1, ry:0, c:0xffffff, slot}, {x, y:Y+56, z:z-0.45, s:58, sy:7.25, sz:1, ry:Math.PI, c:0xffffff, slot});
      for(const sx of [-30.5, 30.5]){ parts.push(pt(CYL(0.85,1.05,61,6), bwM(x+sx, Y+30.5, z, 1), now?0x2f6a48:0x2f5a48), pt(SPH(6,5), bwM(x+sx, Y+61.5, z, 1.7,1.7,1.7), now?0x9aa4a8:0xc89030)); }
      hfHang(x-29, x+29, z-1.2, z+1.2, Y+59.7, Y+52.3, 2); }   // (a perch: a bird can sit on the board's top edge, and walk or fly under it)
    if(!list.length) return;
    const atlas=tex('streetsigns:'+W.era, SW*2, SH*NS/2, (g)=>{
      names.forEach((t, i)=>{ const ox=(i%2)*SW, oy=Math.floor(i/2)*SH; g.save(); g.translate(ox, oy);
        g.fillStyle=now?'#1f6b45':'#f3e3c0'; g.fillRect(0, 0, SW, SH);
        g.strokeStyle=now?'#f6f4ee':'#2f5a48'; g.lineWidth=3; g.strokeRect(8, 8, SW-16, SH-16); g.strokeStyle='#141016'; g.lineWidth=5; g.strokeRect(2.5, 2.5, SW-5, SH-5);
        g.fillStyle=now?'#f6f4ee':'#1d4a3a'; g.textAlign='center'; g.textBaseline='middle'; const fam=now?'"Helvetica Neue", Arial, sans-serif':'"Bodoni Moda", Georgia, serif';
        let fs=38; g.font='700 '+fs+'px '+fam; while(g.measureText(t).width>SW-44 && fs>12){ fs-=2; g.font='700 '+fs+'px '+fam; }
        g.fillText(t, SW/2, SH/2+2); g.restore(); });
    }, {clamp:true});
    atlas.wrapS=atlas.wrapT=T.ClampToEdgeWrapping; atlas.generateMipmaps=true; atlas.minFilter=T.LinearMipmapLinearFilter;
    try{ atlas.anisotropy=Math.min(8, renderer.capabilities.getMaxAnisotropy()); }catch(_){}
    batch(new T.PlaneGeometry(1,1), list, {key:'stsign', map:atlas, ink:false, cel:false, side:T.DoubleSide, attr:{aSlot:v=>v.slot},
      vdecl:'attribute float aSlot; varying float vSlot;\n', vtx:'vSlot=aSlot;', fdecl:'varying float vSlot;\n',
      frag:`{ float sl=floor(vSlot+0.5), col=mod(sl,2.0), row=floor(sl/2.0);
        vec2 uv=vec2((col+vUv.x)*0.5, 1.0-(row+1.0-vUv.y)/${NR});
        uv.y=clamp(uv.y, 1.0-(row+0.96)/${NR}, 1.0-(row+0.04)/${NR}); vec3 c=mapTexelToLinear(texture2D(map, uv, -0.5)).rgb;
        if(!gl_FrontFacing) c=${bwG3(now?0x1a4a32:0x4a3e32)};
        diffuseColor.rgb=c; }`});
    add(mobSolid(parts));
  }
  function buildMap(){ mapShow(false); AM.dirty=true; buildStreetSigns(); }
  const MAP_CSS=`
  #acw .amap{position:absolute;left:50%;top:60px;bottom:12px;transform:translateX(-50%);width:min(1180px,calc(100vw - 24px));display:none;flex-direction:column;background:#f3e3c0;border:3px solid #141016;border-radius:12px;box-shadow:5px 5px 0 #141016;pointer-events:auto;overflow:hidden;}
  #acw .amap.on{display:flex;}
  #acw .amap .mh{display:flex;align-items:center;gap:6px;padding:6px 8px 6px 12px;border-bottom:2.5px solid #141016;}
  #acw .amap .mh b{flex:1;min-width:0;font:400 17px/1.15 Monoton,serif;color:#a3301f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  #acw .amap .mh button{font-size:12.5px;padding:5px 11px;min-height:30px;box-shadow:2px 2px 0 #141016;}
  #acw .amap .mh button.x{background:#d6452f;color:#f6eee0;}
  #acw .amap .mc{position:relative;flex:1;min-height:0;cursor:grab;touch-action:none;}
  #acw .amap .mc.drag{cursor:grabbing;}
  #acw .amap .mc canvas{position:absolute;left:0;top:0;width:100%;height:100%;display:block;}
  #acw .amap .mf{display:flex;gap:2px 14px;justify-content:space-between;flex-wrap:wrap;padding:4px 10px 5px;border-top:2px solid #141016;font:italic 400 11.5px/1.35 "Bodoni Moda",serif;}
  #acw .amap .mf .os{font-style:normal;white-space:nowrap;}
  #acw .btns button.on{background:#2c3a6b;color:#f3e3c0;}
  @media (max-width:760px), (max-height:520px){ #acw .amap{top:6px;bottom:6px;width:calc(100vw - 12px);} #acw .amap .mh{padding:4px 6px 4px 9px;gap:4px;} #acw .amap .mh b{font-size:12.5px;} #acw .amap .mh button{padding:4px 8px;font-size:11.5px;min-height:28px;} #acw .amap .mf{font-size:10px;padding:3px 8px;} }
  `;
