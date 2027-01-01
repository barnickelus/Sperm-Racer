  // ---------- LETTERING: what a sign is lettered in, by its year; and the nearest boards painted again, larger, as the bird comes up to them ----------
  // "Font variety and historical accuracy to them, on signs or other areas around ... Higher resolution of details when closer to them"
  // (the steward, 2026-12-27). Every face here is a free one (ac-fonts/, each with its licence) that stands for a kind of lettering of the
  // time; HISTORY.md says which, and from when. A sign's face is drawn by a number made from its words, so a shop keeps its lettering.
  const FACE={
    bodoni:{f:'700 {s}px "Bodoni Moda", Georgia, serif', k:1},                                   // a modern roman, as cut in metal since the 1790s
    fat:   {f:'400 {s}px "Abril Fatface", "Bodoni Moda", serif', k:.98},                          // the poster fat face
    slab:  {f:'400 {s}px "Alfa Slab One", "Bodoni Moda", serif', k:.9},                           // the sign painter's block "Egyptian"
    tuscan:{f:'400 {s}px "Rye", "Bodoni Moda", serif', k:.92},                                    // wood type of the show bill
    roman: {f:'700 {s}px "Cinzel", "Bodoni Moda", serif', k:.95, sp:.04},                         // cut capitals: hotels, banks
    goudy: {f:'400 {s}px "Goudy Bookletter 1911", "Bodoni Moda", serif', k:1.08, sp:.03},         // an old-style of 1911
    gothic:{f:'400 {s}px "League Gothic", "Anton", sans-serif', k:1.22, sp:.03},                  // a condensed gothic of 1903
    deco:  {f:'400 {s}px "Limelight", "Bodoni Moda", serif', k:.98},                              // the theatre face of the late twenties
    geo:   {f:'600 {s}px "Josefin Sans", "Bodoni Moda", sans-serif', k:1.02, sp:.06, dy:.07},     // the new geometric sans, 1927
    futura:{f:'600 {s}px "Jost", "Bodoni Moda", sans-serif', k:1, sp:.04},
    italic:{f:'italic 700 {s}px "Bodoni Moda", Georgia, serif', k:1.04},                          // the sign painter's italic (Kelly, 1922, lists it with the romans)
    script:{f:'400 {s}px "Yellowtail", cursive', k:1.22, low:1},                                  // a quick brush script: of the thirties and after, so not before 1987 here
    helv:  {f:'700 {s}px "Helvetica Neue", Helvetica, Arial, sans-serif', k:.96},                 // the one face the vinyl cutter of 1983 came with (the device's own)
    times: {f:'700 {s}px "Times New Roman", Times, serif', k:1},                                  // and the other the early vinyl signs wore
    brush: {f:'400 {s}px "Mr Dafoe", cursive', k:1.16, low:1},                                    // a brush script, left over from the fifties
    racing:{f:'400 {s}px "Racing Sans One", "Anton", sans-serif', k:1},                           // leaning "speed" letters
    round: {f:'600 {s}px "Fredoka", sans-serif', k:1},                                            // the rounded sans of the seventies and eighties
    right: {f:'400 {s}px "Righteous", sans-serif', k:1},                                          // deco come back, as the casinos had it
    impact:{f:'400 {s}px "Anton", Impact, sans-serif', k:1},                                      // the heavy condensed sans of 1965
    neon:  {f:'400 {s}px "Monoton", "Bodoni Moda", serif', k:1} };                                // letters of several lines: tubes, or rows of bulbs
  // by year: what a sign with no face named is lettered in; what a bold one is (those that ask for 'Anton'); what a lit one is ('Monoton')
  // (1927: no deco face yet, the theatre face came out in 1928; the lit signs are bulbs on block letters, not tubes. 1929: the deco face
  //  and the first of the geometric sans, new that year in the magazines. 1932: letters of several lines, cut about 1930. 1987: plastic
  //  boxes lit from behind in the vinyl cutter's Helvetica, neon come back, rub-down rounded letters. 2027: channel letters and boxes)
  const FACE_BY={
    '1927':[['bodoni','fat','goudy','slab','roman','gothic','tuscan','bodoni','italic'], ['gothic','slab','gothic','fat'], ['fat','tuscan','slab']],
    '1929':[['bodoni','fat','goudy','slab','roman','gothic','deco','geo','italic'], ['gothic','slab','gothic','deco'], ['deco','fat']],
    '1932':[['bodoni','deco','geo','futura','gothic','slab','goudy','italic'], ['gothic','futura','slab','deco'], ['neon','deco']],
    '1987':[['helv','futura','right','round','times','brush','fat','helv','script','slab'], ['helv','impact','futura','helv','right','round','racing'], ['neon','right']],
    'now': [['helv','futura','gothic','helv','round','impact','geo','slab'], ['helv','impact','gothic','futura','helv'], ['neon','gothic']] };
  const letH=s=>{ let h=2166136261; for(let i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); } return (h>>>0); };
  const letTitle=t=>t.toLowerCase().replace(/(^|[\s•·\-&/(“"])([a-z])/g, (m,a,b)=>a+b.toUpperCase());
  function signFace(text, o){ o=o||{}; if(o.face && FACE[o.face]) return FACE[o.face];
    const P=(FACE_BY[W.era]||FACE_BY['1927'])[o.font==='Anton' ? 1 : o.font==='Monoton' ? 2 : 0], h=letH(String(text)); let F=FACE[P[h%P.length]];
    if(F.low && (String(text).length>20 || /\n|\d{3}/.test(text))) F=FACE[P[(h+1)%P.length]];   // (a script is for a few words)
    return F.low && (String(text).length>20) ? FACE.bodoni : F; }
  const letSpace=(g,px)=>{ if('letterSpacing' in g) g.letterSpacing=px.toFixed(1)+'px'; };
  const letLum=c=>{ const n=parseInt(c.slice(1),16); return ((n>>16&255)*.3+(n>>8&255)*.59+(n&255)*.11)/255; };
  const letMix=(c,d,k)=>{ const a=parseInt(c.slice(1),16), b=parseInt(d.slice(1),16), m=s=>Math.round((a>>s&255)*(1-k)+(b>>s&255)*k); return 'rgb('+m(16)+','+m(8)+','+m(0)+')'; };
  // one board of the sheet (512 by 64, times K), at the origin. fine: what only a board seen close has: the grain or the panel's seams, the
  // painter's shade under the letters, a second line inside the border, a mark at each end of the words, the screws
  function signPaint(g, text, o, i, K, fine){
    const SW=512*K, SH=64*K, F=signFace(text,o), bg=o.bg||'#f3e3c0', fg=o.fg||'#141016', old=!NOW(), rule=o.inner||'#141016', hh=letH(text+'|'+i);
    g.fillStyle=bg; g.fillRect(0,0,SW,SH);
    if(fine && old){ g.strokeStyle=letLum(bg)>.5 ? 'rgba(60,40,20,.10)' : 'rgba(255,240,210,.07)'; g.lineWidth=K*.6;   // boards, and the brush along them
      for(const yy of [SH/3,SH*2/3]){ g.beginPath(); g.moveTo(0,yy); g.lineTo(SW,yy); g.stroke(); }
      for(let k=0;k<26;k++){ const x=((hh>>>(k%13))*37+k*211)%SW, y=10*K+((hh>>>(k%7))*13+k*29)%(SH-20*K), w=(30+((hh>>>k%5)&63))*K; g.beginPath(); g.moveTo(x,y); g.lineTo(Math.min(SW,x+w),y+K*.4); g.stroke(); } }
    if(fine && !old){ const gr=g.createLinearGradient(0,0,0,SH); gr.addColorStop(0,'rgba(255,255,255,.16)'); gr.addColorStop(.35,'rgba(255,255,255,0)'); gr.addColorStop(1,'rgba(0,0,0,.10)'); g.fillStyle=gr; g.fillRect(0,0,SW,SH);   // a lit panel
      g.strokeStyle='rgba(0,0,0,.13)'; g.lineWidth=K*.7; for(const xx of [SW/3,SW*2/3]){ g.beginPath(); g.moveTo(xx,9*K); g.lineTo(xx,SH-9*K); g.stroke(); } }
    g.strokeStyle=rule; g.lineWidth=3*K; g.strokeRect(7*K,7*K,SW-14*K,SH-14*K);
    g.strokeStyle='#141016'; g.lineWidth=5*K; g.strokeRect(2.5*K,2.5*K,SW-5*K,SH-5*K);
    if(fine && old){ g.strokeStyle=rule; g.lineWidth=K*.9; const a=11.5*K, c=4.5*K;   // the second line, its corners cut in as a sign painter cuts them
      g.beginPath(); g.moveTo(a+c,a); g.lineTo(SW-a-c,a); g.arc(SW-a,a,c,Math.PI,Math.PI/2,true); g.lineTo(SW-a,SH-a-c); g.arc(SW-a,SH-a,c,-Math.PI/2,Math.PI,true); g.lineTo(a+c,SH-a); g.arc(a,SH-a,c,0,-Math.PI/2,true); g.lineTo(a,a+c); g.arc(a,a,c,Math.PI/2,0,true); g.stroke(); }
    const t=F.low ? letTitle(String(text)) : String(text); let fs=Math.min(52, Math.round(40*F.k))*K;
    const font=()=>{ g.font=F.f.replace('{s}',fs); letSpace(g, (F.sp||0)*fs); }; font();
    while(g.measureText(t).width>SW-40*K && fs>12*K){ fs-=2*K; font(); }
    g.textAlign='center'; g.textBaseline='middle'; const y=SH/2+2*K+(F.dy||0)*fs, tw=g.measureText(t).width;
    if(fine && old){ g.fillStyle=letLum(bg)>.5 ? letMix(bg,'#000000',.3) : letMix(bg,'#ffffff',.2); g.fillText(t, SW/2+fs*.05, y+fs*.055); }   // the shade
    if(fine && !old && F===FACE.neon){ g.save(); g.shadowColor=fg; g.shadowBlur=7*K; g.fillStyle=fg; g.fillText(t,SW/2,y); g.restore(); }       // the tubes' glow
    g.fillStyle=fg; g.fillText(t, SW/2, y);
    if(TODAY() && typeof wornLetter==='function') wornLetter(g, t, SW/2, y, fs, o, i);
    letSpace(g, 0);
    if(fine){ const room=(SW-tw)/2-22*K;
      if(old && room>16*K) for(const s of [-1,1]){ const x=SW/2+s*(tw/2+Math.min(room*.5,22*K)), a=4.2*K; g.beginPath(); g.moveTo(x,y-a); g.lineTo(x+a,y); g.lineTo(x,y+a); g.lineTo(x-a,y); g.closePath(); g.fillStyle=rule==='#141016' ? fg : rule; g.fill(); }
      g.fillStyle=old ? 'rgba(20,16,22,.55)' : 'rgba(40,40,48,.5)'; for(const [cx,cy] of [[16*K,SH/2],[SW-16*K,SH/2]]){ g.beginPath(); g.arc(cx,cy,1.7*K,0,7); g.fill(); } }   // the screws
  }
  // ---- the nearest boards, painted again three times the size and laid over their own places ----
  const NEARS={ pool:[], N:6, K:3, R:430, t:0 };
  function nearSignsBuild(){ NEARS.pool=[]; NEARS.rows=SIGN_ROWS.filter(s=>!(W.yards||[]).some(YD=>s.x>YD[0]-30 && s.x<YD[1]+30 && s.z>YD[2]-2 && s.z<YD[3]+30));
    const gs=[new T.PlaneGeometry(1,1), new T.PlaneGeometry(1,1).rotateZ(-Math.PI/2)];
    for(let i=0;i<NEARS.N;i++){ const cv=document.createElement('canvas'); cv.width=512*NEARS.K; cv.height=64*NEARS.K; const t=new T.CanvasTexture(cv); t.encoding=T.sRGBEncoding; t.wrapS=t.wrapT=T.ClampToEdgeWrapping;
      try{ t.anisotropy=Math.min(8, renderer.capabilities.getMaxAnisotropy()); }catch(_){}
      (W.d5tex=W.d5tex||[]).push(t);
      const U={uOp:{value:0}, uBulb:{value:0}, uSl:{value:0}, acwHrs:HRS.acwHrs};
      const m=mat({key:TODAY() ? 'nearsign27' : 'nearsign', map:t, cel:false, transparent:true, depthWrite:false, uniforms:U, fdecl:'uniform vec4 acwHrs; uniform float uOp, uBulb, uSl;\n',
        frag:`{ vec3 c=mapTexelToLinear(texture2D(map, vUv)).rgb; float n=smoothstep(0.3,0.8,uNight), sl=uSl, lon=max(step(0.5,uBulb), smoothstep(0.0,0.01,acwHrs.z-fract(sl*0.377+0.13)*0.985)); c*=mix(1.0, mix(0.3,1.35,lon), n);`+(TODAY() ? WORN_SIGN() : '')+`
          vec2 q=vUv; float e=min(min(q.x,1.0-q.x)*8.0, min(q.y,1.0-q.y)); if(uBulb>0.5 && e<0.075) discard;   // (the bulbs round it are the board's own, and go on chasing)
          diffuseColor.rgb=c; diffuseColor.a=uOp; }`});
      m.polygonOffset=true; m.polygonOffsetFactor=-2; m.polygonOffsetUnits=-2;
      const flat=new T.Mesh(gs[0], m), down=new T.Mesh(gs[1], m); for(const q of [flat,down]){ q.visible=false; q.renderOrder=3; q.frustumCulled=false; add(q); }
      NEARS.pool.push({cv, t, U, flat, down, r:null}); }
    W.anim.push(nearSignsTick); }
  function nearSignsTick(dt){ const P=NEARS.pool, cp=camera.position; if(!P.length) return;
    NEARS.t-=dt; if(NEARS.t<=0){ NEARS.t=0.2; const C=[];
      for(const r of NEARS.rows){ const dx=cp.x-r.x, dy=cp.y-r.y, dz=cp.z-r.z; if(Math.abs(dx)>NEARS.R+220 || Math.abs(dz)>NEARS.R+220) continue;
        const d=Math.hypot(dx,dy,dz)-Math.max(r.w,r.h)*.3; if(d>NEARS.R) continue; if(dx*Math.sin(r.ry)+dz*Math.cos(r.ry)<2) continue;   // (seen from the back, a bare board)
        C.push([d,r]); }
      C.sort((a,b)=>a[0]-b[0]); const want=C.slice(0,P.length).map(c=>c[1]);
      for(const p of P) if(p.r && !want.includes(p.r)){ p.r=null; p.flat.visible=p.down.visible=false; p.U.uOp.value=0; }
      const r=want.find(r=>!P.some(p=>p.r===r)), p=r && P.find(p=>!p.r);   // (one board painted at a time: it takes a moment)
      if(p){ const s=SIGNS.list[r.slot], g=p.cv.getContext('2d'); g.setTransform(1,0,0,1,0,0); if(s){ signPaint(g, s.text, s.o, r.slot, NEARS.K, true); p.t.needsUpdate=true; p.r=r;
          const m=r.vert ? p.down : p.flat; m.position.set(r.x+Math.sin(r.ry)*.3, r.y, r.z+Math.cos(r.ry)*.3); m.rotation.set(0,r.ry,0); m.scale.set(r.w,r.h,1); m.visible=true; (r.vert ? p.flat : p.down).visible=false;
          p.U.uBulb.value=r.bulbs ? 1 : 0; p.U.uSl.value=r.slot; p.U.uOp.value=0; } } }
    for(const p of P) if(p.r){ const r=p.r, d=Math.hypot(cp.x-r.x,cp.y-r.y,cp.z-r.z)-Math.max(r.w,r.h)*.3, to=1-sm(NEARS.R*.72,NEARS.R,d); p.U.uOp.value+=(to-p.U.uOp.value)*Math.min(1,dt*6); }
    W.stats.nearSigns=P.filter(p=>p.r).length; }
