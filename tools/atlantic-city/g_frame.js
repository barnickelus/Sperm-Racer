  // ---------- THE CARD ROUND WHAT IS SAID: each year's people speak in that year's own graphic design, and the two birds, who
  // come from the eighties, speak in theirs wherever they are ("the speech dialogue boxes for the people should match their
  // historical era graphic design. Vin and Tony, being from the 80's should remain an 80's graphic design style, unless they
  // are doing a transatlantic accent and trying to fit in": the steward, 2026-12-27). All the drawing is the game's own.
  //   1927  a silent picture's title card: near-black, cream rules, a small diamond at each corner
  //   1929  deco: ivory, stepped corners, a sunburst over the top
  //   1932  streamline: a long rounded card with three speed lines and a band along the bottom
  //   1987  (its people) white, a hard pink shadow, a squiggle and a triangle
  //   2027  a message on a telephone
  //   the birds  indigo, two neon lines and a sunset's stripes; putting on airs, they borrow the year's card, and a little of the neon shows
  const FRAME={ W:564, H:222, S:1.5 };
  const F_STYLE={
    silent:{ font:'400 {s}px "Goudy Bookletter 1911", "Bodoni Moda", Georgia, serif', size:35, ink:'#f4ead2', pad:[86,46], lift:1.02 },
    deco:  { font:'600 {s}px "Josefin Sans", "Bodoni Moda", sans-serif', size:31, ink:'#17130f', pad:[88,48], lift:1.0, drop:3 },
    stream:{ font:'600 {s}px "Jost", "Bodoni Moda", sans-serif', size:31, ink:'#1b2444', pad:[104,46], lift:1.0 },
    memphis:{ font:'600 {s}px "Fredoka", "Bodoni Moda", sans-serif', size:31, ink:'#231a3a', pad:[82,44], lift:1.0 },
    phone: { font:'500 {s}px system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", sans-serif', size:30, ink:'#15161a', pad:[64,40], lift:1.0 },
    neon:  { font:'400 {s}px "Righteous", "Bodoni Moda", sans-serif', size:31, ink:'#fff6fb', pad:[78,44], lift:1.0 } };
  const F_INK='#141016';
  function frameStyle(era){ return era==='1927' ? 'silent' : era==='1929' ? 'deco' : era==='1932' ? 'stream' : era==='1987' ? 'memphis' : 'phone'; }

  // a box with its tail: rounded (r), or with its corners cut in one step (step), the tail let down from the middle of its foot
  function framePath(g, k){
    const {x0,y0,x1,y1,r,step,tail,cx}=k; g.beginPath();
    const foot=()=>{ if(!tail) return; const [w,d,lean]=tail; g.lineTo(cx+w,y1); g.lineTo(cx+lean,y1+d); g.lineTo(cx-w,y1); };
    if(step){ const s=step; g.moveTo(x0+s*2,y0); g.lineTo(x1-s*2,y0); g.lineTo(x1-s*2,y0+s); g.lineTo(x1-s,y0+s); g.lineTo(x1-s,y0+s*2); g.lineTo(x1,y0+s*2);
      g.lineTo(x1,y1-s*2); g.lineTo(x1-s,y1-s*2); g.lineTo(x1-s,y1-s); g.lineTo(x1-s*2,y1-s); g.lineTo(x1-s*2,y1); foot();
      g.lineTo(x0+s*2,y1); g.lineTo(x0+s*2,y1-s); g.lineTo(x0+s,y1-s); g.lineTo(x0+s,y1-s*2); g.lineTo(x0,y1-s*2);
      g.lineTo(x0,y0+s*2); g.lineTo(x0+s,y0+s*2); g.lineTo(x0+s,y0+s); g.lineTo(x0+s*2,y0+s); }
    else { g.moveTo(x0+r,y0); g.arcTo(x1,y0,x1,y1,r); g.arcTo(x1,y1,x0,y1,r); foot(); g.arcTo(x0,y1,x0,y0,r); g.arcTo(x0,y0,x1,y0,r); }
    g.closePath();
  }
  const F_DRAW={
    silent(g, k){ const {x0,y0,x1,y1,cx,mut,story}=k, rule=story ? '#e8bc5a' : '#e9ddc0';
      const o=Object.assign({}, k, {r:5, tail:mut ? null : [13,26,0]});
      framePath(g,o); g.fillStyle=mut ? '#3a3430' : '#17120f'; g.fill(); g.lineWidth=3; g.strokeStyle='#050403'; g.stroke();
      g.strokeStyle=rule; g.lineWidth=2; g.strokeRect(x0+7,y0+7,x1-x0-14,y1-y0-14);
      if(!mut){ g.lineWidth=.9; g.strokeRect(x0+11.5,y0+11.5,x1-x0-23,y1-y0-23);
        const dm=(x,y,a)=>{ g.beginPath(); g.moveTo(x,y-a); g.lineTo(x+a,y); g.lineTo(x,y+a); g.lineTo(x-a,y); g.closePath(); g.fillStyle=rule; g.fill(); g.lineWidth=1.4; g.strokeStyle='#17120f'; g.stroke(); };
        for(const X of [x0+9,x1-9]) for(const Y of [y0+9,y1-9]) dm(X,Y,7);
        if(x1-x0>210){ dm(cx,y0+9,8); g.strokeStyle=rule; g.lineWidth=1.6; g.beginPath(); for(const s of [-1,1]){ g.moveTo(cx+s*13,y0+9); g.lineTo(cx+s*34,y0+9); } g.stroke(); } } },
    deco(g, k){ const {x0,y0,x1,y1,cx,mut,story}=k, gold=story ? '#d99a1f' : '#c79a3c';
      const o=Object.assign({}, k, {step:6, tail:mut ? null : [20,30,0]});
      framePath(g,o); g.fillStyle=mut ? '#e4dccb' : '#f7eed8'; g.fill();
      if(!mut && x1-x0>190){ g.save(); g.beginPath(); g.rect(cx-52,y0-20,104,21); g.clip();   // (the sunburst sits on the top edge)
          for(let i=0;i<9;i++){ const a=Math.PI+(i+.5)*Math.PI/9; g.beginPath(); g.moveTo(cx,y0+2); g.lineTo(cx+Math.cos(a-.13)*46,y0+2+Math.sin(a-.13)*22); g.lineTo(cx+Math.cos(a+.13)*46,y0+2+Math.sin(a+.13)*22); g.closePath(); g.fillStyle=i%2 ? gold : F_INK; g.fill(); }
          g.beginPath(); g.arc(cx,y0+2,9,Math.PI,0); g.fillStyle=gold; g.fill(); g.lineWidth=1.6; g.strokeStyle=F_INK; g.stroke(); g.restore(); }
      framePath(g,o); g.lineWidth=3.4; g.strokeStyle=mut ? '#5a544a' : F_INK; g.stroke();
      if(!mut){ const p={x0:x0+7,y0:y0+7,x1:x1-7,y1:y1-7,step:5,cx}; framePath(g,p); g.lineWidth=2.2; g.strokeStyle=gold; g.stroke();
        for(const s of [-1,1]) for(const i of [0,1,2]){ g.fillStyle=F_INK; g.fillRect(cx+s*(x1-x0)/2-s*(17+i*5)-1.2, (y0+y1)/2-13+i*4, 2.4, 26-i*8); } } },
    stream(g, k){ const {x0,y0,x1,y1,cx,mut,story}=k, band=story ? '#e0952a' : '#c8503a', r=Math.min(34,(y1-y0)/2);
      const o=Object.assign({}, k, {r, tail:mut ? null : [17,28,-20]});
      framePath(g,o); g.fillStyle=mut ? '#dcdccf' : '#ece8d6'; g.fill();
      if(!mut){ g.save(); framePath(g,o); g.clip(); g.fillStyle=band; g.fillRect(x0,y1-13,x1-x0,6); g.fillStyle='#2f6a68'; g.fillRect(x0,y1-6,x1-x0,6); g.restore();
        g.strokeStyle='#1b2444'; g.lineWidth=3; g.lineCap='round'; const my=(y0+y1)/2-4;
        for(const [i,len] of [[0,26],[1,36],[2,22]]){ const yy=my-10+i*10; g.beginPath(); g.moveTo(x0+12,yy); g.lineTo(x0+12+len,yy); g.stroke(); g.beginPath(); g.moveTo(x1-12,yy); g.lineTo(x1-12-len*.55,yy); g.stroke(); } g.lineCap='butt'; }
      framePath(g,o); g.lineWidth=3.4; g.strokeStyle=mut ? '#55586a' : '#1b2444'; g.stroke(); },
    memphis(g, k){ const {x0,y0,x1,y1,cx,mut,story}=k, o=Object.assign({}, k, {r:14, tail:mut ? null : [18,27,-9]});
      if(!mut){ const sh={x0:x0+8,y0:y0+8,x1:x1+8,y1:y1+8,r:14,tail:[18,27,-9],cx:cx+8}; framePath(g,sh); g.fillStyle=story ? '#ffb02e' : '#ff4f9a'; g.fill(); g.lineWidth=2.4; g.strokeStyle=F_INK; g.stroke(); }
      framePath(g,o); g.fillStyle=mut ? '#e8e6ee' : '#fffdf6'; g.fill(); g.lineWidth=3.4; g.strokeStyle=mut ? '#55505e' : F_INK; g.stroke();
      if(!mut){ g.lineCap='round'; g.lineJoin='round';
        const sq=(w,c)=>{ g.beginPath(); g.moveTo(x0+2,y0+19); g.bezierCurveTo(x0+9,y0-2,x0+20,y0+22,x0+27,y0+5); g.bezierCurveTo(x0+33,y0-9,x0+43,y0+12,x0+52,y0-1); g.lineWidth=w; g.strokeStyle=c; g.stroke(); };
        sq(8.5,F_INK); sq(4.6,'#18c3b0');
        g.beginPath(); g.moveTo(x1-33,y1+9); g.lineTo(x1-4,y1+9); g.lineTo(x1-10,y1-18); g.closePath(); g.fillStyle='#ffd23c'; g.fill(); g.lineWidth=2.6; g.strokeStyle=F_INK; g.stroke();
        g.fillStyle='#6a4ae0'; for(const [dx,dy] of [[-12,-4],[-24,6],[-35,-2]]){ g.beginPath(); g.arc(x1+dx,y0+dy+4,3.6,0,7); g.fill(); }
        g.lineCap='butt'; } },
    phone(g, k){ const {x0,y0,x1,y1,cx,mut}=k, o=Object.assign({}, k, {r:30, tail:mut ? null : [12,18,-12]});
      g.save(); g.shadowColor='rgba(10,12,20,.34)'; g.shadowBlur=14; g.shadowOffsetY=6; framePath(g,o); g.fillStyle=mut ? '#d7dade' : '#f6f7f9'; g.fill(); g.restore();
      framePath(g,o); g.lineWidth=1.6; g.strokeStyle='#8c9099'; g.stroke(); },
    neon(g, k){ const {x0,y0,x1,y1,cx,mut,crow}=k, A=crow ? '#27d9f5' : '#ff3fa4', B=crow ? '#b060ff' : '#ffc23c';
      const o=Object.assign({}, k, {r:14, tail:[19,29,-11]});
      framePath(g,o); const gr=g.createLinearGradient(0,y0,0,y1); gr.addColorStop(0,'#2a1c5e'); gr.addColorStop(1,'#120c2c'); g.fillStyle=gr; g.fill();
      g.save(); framePath(g,o); g.clip();   // the sunset's stripes, low in one corner, thinner as they rise
      const C=crow ? ['#3a2a9a','#6a3ad0','#27a9f5','#27d9f5'] : ['#7a2a8a','#e0388a','#ff7a3c','#ffc23c'];
      C.forEach((c,i)=>{ g.fillStyle=c; g.beginPath(); const h=5.5-(3-i)*.9, y=y1-27+i*7.5; g.moveTo(x0,y); g.lineTo(x0+44+i*16,y); g.lineTo(x0+40+i*16,y+h); g.lineTo(x0,y+h); g.closePath(); g.fill(); });
      g.restore();
      g.save(); g.shadowColor=A; g.shadowBlur=13; framePath(g,o); g.lineWidth=4.2; g.strokeStyle=A; g.stroke(); g.restore();
      framePath(g,o); g.lineWidth=1.3; g.strokeStyle='#ffffff'; g.stroke();
      const p={x0:x0+8,y0:y0+8,x1:x1-8,y1:y1-8,r:8,cx}; framePath(g,p); g.lineWidth=2; g.strokeStyle=B; g.stroke(); }
  };
  // what sits over a bird's card: a feather, in his colour
  function frameFeather(g, x, y, c){
    g.save(); g.translate(x,y); g.rotate(-.34); g.lineWidth=1.4; g.strokeStyle=F_INK; g.lineJoin='round';
    g.beginPath(); g.moveTo(-26,2); g.bezierCurveTo(-12,-10,12,-13,27,-4); g.bezierCurveTo(13,8,-9,9,-26,2); g.closePath(); g.fillStyle=c; g.fill(); g.stroke();
    g.beginPath(); g.moveTo(-32,4); g.quadraticCurveTo(-4,-1,24,-4); g.stroke();
    for(let i=0;i<4;i++){ g.beginPath(); g.moveTo(-14+i*10,0-i*.9); g.lineTo(-7+i*10,-7-i*.4); g.stroke(); }
    g.restore();
  }
  // text: what is said. tone: 'bird' (stands out), 'ppl', 'mut' (overheard). who: {bird:'gull'|'crow', swell:true} for one of the two.
  function bubDraw(b, text, tone, who){
    const g=b.cv.getContext('2d'), W2=FRAME.W, H=FRAME.H, S=FRAME.S; g.setTransform(S,0,0,S,0,0); g.clearRect(0,0,W2,H); g.lineCap='butt'; g.lineJoin='round';
    const bird=who && who.bird, swell=bird && who.swell, mut=tone==='mut', name=bird && !swell ? 'neon' : frameStyle(W.era), Y=F_STYLE[name];
    const long=String(text).length>66, fs=Y.size-(long ? 5 : 0)-(mut ? 3 : 0), row=Math.round(fs*1.2*Y.lift), top=long ? 448 : 420;
    g.font=Y.font.replace('{s}', fs); const words=String(text).split(' ');
    const brk=m=>{ const L=[]; let cur=''; for(const w of words){ const t=cur?cur+' '+w:w; if(g.measureText(t).width>m && cur){ L.push(cur); cur=w; } else cur=t; } if(cur) L.push(cur); return L; };
    let lines=brk(top); for(let m=top-24, n=lines.length; n>1 && m>150; m-=24){ const L=brk(m); if(L.length>n) break; lines=L; }   // (as narrow as it goes without another line: no word left alone at the end)
    const [px,py]=Y.pad, lw=Math.min(W2-16, Math.max(...lines.map(l=>g.measureText(l).width), 100)+(mut ? px*.7 : px)), lh=lines.length*row+(mut ? py*.7 : py);
    const x0=(W2-lw)/2, y1=172, y0=Math.max(8,y1-lh), k={x0, y0, x1:x0+lw, y1, cx:W2/2, mut, story:!bird && tone==='bird', crow:bird==='crow', r:14};
    F_DRAW[name](g, k);
    if(bird){ const c=bird==='crow' ? '#27d9f5' : '#ffc23c';
      if(swell){ g.save(); g.shadowColor='#ff3fa4'; g.shadowBlur=8; g.strokeStyle=bird==='crow' ? '#27d9f5' : '#ff3fa4'; g.lineWidth=4; g.lineCap='round';   // (the eighties showing at one corner)
          g.beginPath(); g.moveTo(k.x1+4,y1-30); g.lineTo(k.x1+4,y1+4); g.lineTo(k.x1-30,y1+4); g.stroke(); g.restore(); }
      frameFeather(g, x0+30, y0+1, c); }
    g.font=Y.font.replace('{s}', fs); g.fillStyle=Y.ink; g.textAlign='center'; g.textBaseline='middle';
    const my=(y0+y1)/2+2+(Y.drop||0);
    lines.forEach((l,i)=>{ const x=k.cx, y=my+(i-(lines.length-1)/2)*row;
      if(name==='neon'){ g.fillStyle=bird==='crow' ? '#1aa8d0' : '#d0307a'; g.fillText(l, x+2, y+2); g.fillStyle=Y.ink; }
      g.fillText(l, x, y); });
    b.t.needsUpdate=true;
  }
