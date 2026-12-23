  // ---------- THE FRAME ROUND WHAT IS SAID: a cream field, a band of three fine lines, and at each corner a stem that runs in
  // from the two sides, crosses over itself and ends in a curl, with a leaf or two. It is the game's own drawing, in the manner
  // of the turned lines of 1900. The birds' own words have it in gold with a feather at the top, people's in sage with a bud.
  // Words overheard from people talking to each other ('mut') have a plain quiet frame, so the eye goes to what is said to you.
  const FRAME={ W:564, H:222, S:1.5, corner:{} };
  // one corner, drawn once for each colour and used four times, turned over (54 units a side)
  function frameCorner(tone){
    if(FRAME.corner[tone]) return FRAME.corner[tone];
    const cv=document.createElement('canvas'), k=4; cv.width=cv.height=58*k; const g=cv.getContext('2d'); g.scale(k,k); g.lineCap='round'; g.lineJoin='round';
    const INK='#1a141c', bird=tone==='bird', F=bird ? '#e2b04c' : '#a9b48c', D=bird ? '#c4862e' : '#7f8f6c', L='#fbf1d6';
    const leaf=(x,y,a,l,w,c)=>{ g.save(); g.translate(x,y); g.rotate(a); g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(l*.45,-w,l,0); g.quadraticCurveTo(l*.5,w*.7,0,0); g.closePath(); g.fillStyle=c; g.fill(); g.lineWidth=.8; g.strokeStyle=INK; g.stroke(); g.restore(); };
    // the ground of the corner, scooped so that the field of the words is nearly an oval
    g.beginPath(); g.moveTo(3,3); g.lineTo(55,3); g.lineTo(55,8.5); g.bezierCurveTo(42,9.5,35,14,30,22); g.bezierCurveTo(26,28,14,33,8.5,55); g.lineTo(3,55); g.closePath(); g.fillStyle=F; g.fill();
    g.beginPath(); g.moveTo(55,8.5); g.bezierCurveTo(42,9.5,35,14,30,22); g.bezierCurveTo(26,28,14,33,8.5,55); g.lineWidth=1.5; g.strokeStyle=INK; g.stroke();
    leaf(14,15,-.36,34,6.4,D); leaf(15,14,1.93,34,-6.4,D); leaf(16,16,.785,21,3.6,bird ? '#a3301f' : '#e2b04c');
    // the two stems: a pale line with an ink line each side of it
    const stem=()=>{ g.beginPath(); g.moveTo(55,5.8); g.bezierCurveTo(36,6,20,8,13,17); g.bezierCurveTo(7,26,13,35,21.5,33); g.bezierCurveTo(29,31,28.5,21.5,21.5,22); g.bezierCurveTo(17.5,22.4,17.8,27.4,21.6,27);
      g.moveTo(5.8,55); g.bezierCurveTo(6,36,8,20,17,13); g.bezierCurveTo(26,7,35,13,33,21.5); };
    stem(); g.lineWidth=4.3; g.strokeStyle=INK; g.stroke(); stem(); g.lineWidth=2.3; g.strokeStyle=L; g.stroke();
    g.beginPath(); g.arc(33.2,22.6,2.5,0,7); g.fillStyle=bird ? '#a3301f' : D; g.fill(); g.lineWidth=1; g.strokeStyle=INK; g.stroke();
    return FRAME.corner[tone]=cv;
  }
  function bubDraw(b, text, tone){
    const g=b.cv.getContext('2d'), W2=FRAME.W, H=FRAME.H, S=FRAME.S; g.setTransform(S,0,0,S,0,0); g.clearRect(0,0,W2,H); g.lineCap='butt'; g.lineJoin='round';
    const mut=tone==='mut', bird=tone==='bird', INK='#141016', long=String(text).length>66, fs=(mut ? 31 : 34)-(long ? 6 : 0), row=long ? 33 : 40;
    g.font=(mut ? 'italic 400 ' : 'italic 600 ')+fs+'px "Bodoni Moda", Georgia, serif'; const words=String(text).split(' '), top=long ? 452 : 424;
    const brk=m=>{ const L=[]; let cur=''; for(const w of words){ const t=cur?cur+' '+w:w; if(g.measureText(t).width>m && cur){ L.push(cur); cur=w; } else cur=t; } if(cur) L.push(cur); return L; };
    let lines=brk(top); for(let m=top-24, n=lines.length; n>1 && m>150; m-=24){ const L=brk(m); if(L.length>n) break; lines=L; }                 // (as narrow as it goes without another line: no word left alone at the end)
    const lw=Math.min(W2-8, Math.max(...lines.map(l=>g.measureText(l).width), mut ? 60 : 96)+(mut ? 48 : 82)), lh=lines.length*row+(mut ? 30 : 42), x0=(W2-lw)/2, y1=172, y0=Math.max(4,y1-lh), h=y1-y0, x1=x0+lw, cx=W2/2;
    // the outline, with the tail let down from it like a curl of smoke
    const tail=()=>{ g.lineTo(cx+26,y1); g.bezierCurveTo(cx+9,y1+3,cx+2,y1+13,cx+5,y1+24); g.bezierCurveTo(cx+7,y1+33,cx-1,y1+41,cx-15,y1+44); g.bezierCurveTo(cx-6,y1+36,cx-7,y1+30,cx-9,y1+22); g.bezierCurveTo(cx-12,y1+11,cx-14,y1+4,cx-26,y1); };
    const r=mut ? 24 : 18; g.beginPath(); g.moveTo(x0+r,y0); g.arcTo(x1,y0,x1,y1,r); g.arcTo(x1,y1,x0,y1,r); tail();
    g.arcTo(x0,y1,x0,y0,r); g.arcTo(x0,y0,x1,y0,r); g.closePath(); g.fillStyle=mut ? '#e6e0d4' : bird ? '#fff4d8' : '#fbf4e4'; g.fill();
    if(!mut){ // the band down the sides, its middle line, and the four corners
      const F=bird ? '#e2b04c' : '#a9b48c', q=Math.min(1,(h/2-1)/58), c=58*q;
      g.fillStyle=F; g.fillRect(x0+3,y0+c*.9,5.5*q,h-c*1.8); g.fillRect(x1-3-5.5*q,y0+c*.9,5.5*q,h-c*1.8); g.fillRect(x0+c*.9,y0+3,lw-c*1.8,5.5*q); g.fillRect(x0+c*.9,y1-3-5.5*q,lw-c*1.8,5.5*q);
      g.strokeStyle=INK; g.lineWidth=1.5*q; const m=8.5*q; g.beginPath(); g.moveTo(x0+c*.9,y0+m); g.lineTo(x1-c*.9,y0+m); g.moveTo(x0+c*.9,y1-m); g.lineTo(x1-c*.9,y1-m); g.moveTo(x0+m,y0+c*.9); g.lineTo(x0+m,y1-c*.9); g.moveTo(x1-m,y0+c*.9); g.lineTo(x1-m,y1-c*.9); g.stroke();
      const th=()=>{ const u=5.8*q; g.beginPath(); g.moveTo(x0+c*.9,y0+u); g.lineTo(x1-c*.9,y0+u); g.moveTo(x0+c*.9,y1-u); g.lineTo(x1-c*.9,y1-u); g.moveTo(x0+u,y0+c*.9); g.lineTo(x0+u,y1-c*.9); g.moveTo(x1-u,y0+c*.9); g.lineTo(x1-u,y1-c*.9); };
      th(); g.lineWidth=4*q; g.stroke(); th(); g.lineWidth=2.1*q; g.strokeStyle='#fbf1d6'; g.stroke(); g.strokeStyle=INK;
      const k=frameCorner(bird ? 'bird' : 'folk'); for(const [X,Y,sx,sy] of [[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]]){ g.save(); g.translate(X,Y); g.scale(sx,sy); g.drawImage(k,0,0,c,c); g.restore(); }
      // what sits in the middle of the top: a feather for a bird, a bud for a person
      if(lw>200){ g.save(); g.translate(cx,y0+6*q); g.scale(q,q); g.lineWidth=1.3; g.strokeStyle=INK; for(const s of [-1,1]){ g.beginPath(); g.moveTo(0,1); g.bezierCurveTo(s*8,-5,s*20,-4,s*30,2.5); g.bezierCurveTo(s*20,6,s*9,7,0,1); g.closePath(); g.fillStyle=bird ? '#c4862e' : '#7f8f6c'; g.fill(); g.stroke();
          if(bird) for(let i=1;i<4;i++){ g.beginPath(); g.moveTo(s*(4+i*5),-2.4); g.lineTo(s*(8+i*5),4.2); g.stroke(); } } g.beginPath(); g.arc(0,1,3.6,0,7); g.fillStyle=bird ? '#a3301f' : '#e2b04c'; g.fill(); g.stroke(); g.restore(); }
    }
    g.beginPath(); g.moveTo(x0+r,y0); g.arcTo(x1,y0,x1,y1,r); g.arcTo(x1,y1,x0,y1,r); tail(); g.arcTo(x0,y1,x0,y0,r); g.arcTo(x0,y0,x1,y0,r); g.closePath();
    g.strokeStyle=mut ? '#6a6468' : INK; g.lineWidth=mut ? 2.6 : 3.4; g.stroke();
    if(!mut){ g.beginPath(); g.moveTo(cx+10,y1+3); g.bezierCurveTo(cx-1,y1+9,cx-5,y1+17,cx-1,y1+26); g.bezierCurveTo(cx+1,y1+32,cx-1,y1+36,cx-6,y1+39); g.lineWidth=1.3; g.stroke(); }
    g.fillStyle=bird ? '#a3301f' : mut ? '#4a4448' : INK; g.textAlign='center'; g.textBaseline='middle';
    lines.forEach((l,i)=>g.fillText(l, cx, y0+h/2+2+(i-(lines.length-1)/2)*row)); b.t.needsUpdate=true;
  }
