  // ---------- THE JUNCTION: where the old drainpipe goes, under the boards ----------
  // Crawl into the pipe on the sand and it comes out in a round brick chamber, an old storm cistern, with water standing on
  // the floor and pipes coming in all round the wall. Each open pipe has a light turning in it and a plate over it with a
  // year: 1927, 1929, 1989, today. Walk into one and crawl through, and that is the year that comes out the pipe on the sand.
  // One more is bricked up, with something chalked on the bricks: a time for later. The pipe you came in by takes you back
  // out to the year you left. Nothing here is history; it is the game's own.
  const JN={ R:190, H:118, DOME:72, PR:34 };   // (the chamber's radius, the wall's height, the dome over it, a pipe's mouth)
  const JN_MOUTHS=[
    { era:'1927', a:-1.25, label:'1927', sub:'THE ROARING TWENTIES', c1:[1.0,0.78,0.35], c2:[0.62,0.34,0.14], hi:[1.0,0.95,0.78], css:'#f0c050' },
    { era:'1989', a:0,     label:'1989', sub:'THE CASINO BOOM',      c1:[1.0,0.22,0.68], c2:[0.1,0.85,0.95],  hi:[1.0,1.0,0.6],  css:'#ff4ab0' },
    { era:'now',  a:1.25,  label:'TODAY', sub:'A HUNDRED YEARS ON',  c1:[0.3,0.62,1.0],  c2:[0.82,0.9,1.0],   hi:[1.0,1.0,1.0],  css:'#6ac8f0' },
    { era:'1929', a:-2.5,  label:'1929', sub:'THE CRASH',           c1:[0.6,0.78,0.6],  c2:[0.14,0.24,0.2],  hi:[0.94,1.0,0.86], css:'#9ad0a0' },
    { era:null,   a:2.5,   chalk:'?' } ];
  const JUN=inRoom('junction', 15000, -40000, { title:()=>'The Junction', line:()=>'Under the boards, where the old pipes meet', fog:[0x16202a,500,2200], bg:0x16202a, cam:0.7, vk:0.55 });
  JUN.doorsMake=R=>{ R.doors=[]; R.mx=PORT.x; R.mz=PORT.z; };   // (no door in the town: the way in is the pipe on the sand)
  JUN.band=()=>0;

  // the light turning in a pipe: the drainpipe's own swirl, in the colours of its year
  function jnSwirl(G, m, wx, wz, wy, ta, tz, r){
    const v3=c=>'vec3('+c.map(q=>q.toFixed(2)).join(',')+')';
    const sw=new T.Mesh(new T.CircleGeometry(r,40), mat({key:'jnswirl-'+m.era, cel:false, fog:false, frag:`{
      vec3 d=vSW-vec3(${wx.toFixed(1)},${wy.toFixed(1)},${wz.toFixed(1)}); vec2 q=vec2(d.x*${ta.toFixed(4)}+d.z*${tz.toFixed(4)}, d.y)/${r.toFixed(1)};
      float rr=length(q), a=atan(q.y,q.x);
      float s1=0.5+0.5*sin(a*3.0+rr*11.0-uT*4.2), s2=0.5+0.5*sin(a*5.0-rr*17.0+uT*6.5);
      vec3 c=mix(${v3(m.c1)}, ${v3(m.c2)}, s1); c=mix(c, ${v3(m.hi)}, smoothstep(0.72,1.0,s2)*0.7);
      c=mix(c, vec3(1.0,0.98,0.94), 1.0-smoothstep(0.0,0.32,rr));
      diffuseColor.rgb=c*1.3; }`}));
    return sw; }

  JUN.make=function(R){
    const G=R.grp, RJ=JN.R, H=JN.H, F=[];
    rv(R, iring(0,0,0,RJ,0,7,-2,H+JN.DOME-16)); rs(R, ibox(0,0,RJ+10,RJ+10,-10,0));
    // the wall: old brick, black with damp at the foot, and the dome over it in courses; the floor of worn bricks, wet
    const wall=new T.CylinderGeometry(RJ,RJ,H,48,1,true).translate(0,H/2,0), dome=new T.SphereGeometry(RJ,48,12,0,Math.PI*2,0,Math.PI/2).scale(1,JN.DOME/RJ,1).translate(0,H,0);
    G.add(shell([{g:wall, m:bwM(0,0,0,1), c:0xffffff}, {g:dome, m:bwM(0,0,0,1), c:0xffffff}], 'jnwall', `{
      vec2 p=vec2(atan(vSW.z-(${R.oz.toFixed(1)}), vSW.x-(${R.ox.toFixed(1)}))*${RJ.toFixed(1)}, vSW.y); float row=floor(p.y/7.0);
      vec2 b=vec2(fract((p.x+mod(row,2.0)*8.0)/16.0), fract(p.y/7.0)); float mortar=max(step(0.92,b.y), step(0.94,abs(b.x*2.0-1.0)));
      vec3 c=mix(vec3(0.42,0.24,0.18), vec3(0.3,0.17,0.14), bwN(floor(vec2(p.x/16.0, row))*1.7)); c=mix(c, vec3(0.62,0.58,0.5), mortar*0.6);
      c*=mix(0.45, 1.0, smoothstep(0.0, 26.0, vSW.y)); c=mix(c, vec3(0.2,0.3,0.26), (1.0-smoothstep(0.0,14.0,vSW.y))*0.5);
      diffuseColor.rgb=c; }`));
    G.add(solid(new T.CircleGeometry(RJ,48).rotateX(-Math.PI/2), 0xffffff, {key:'in-jnfloor', ink:false, frag:`{
      vec2 p=(vSW.xz-vec2(${R.ox.toFixed(1)},${R.oz.toFixed(1)})); float rr=length(p);
      vec2 b=fract(vec2(p.x/14.0+floor(p.y/7.0)*0.5, p.y/7.0)); float mortar=max(step(0.93,b.y), step(0.95,abs(b.x*2.0-1.0)));
      vec3 c=mix(vec3(0.3,0.18,0.14), vec3(0.24,0.14,0.11), bwN(floor(vec2(p.x/14.0+floor(p.y/7.0)*0.5, p.y/7.0))*1.3)); c=mix(c, vec3(0.34,0.32,0.28), mortar*0.7);
      c*=mix(0.62, 0.9, smoothstep(${(RJ*0.95).toFixed(1)}, 40.0, rr));   // (darker toward the wall, where the light from above does not reach)
      float wet=1.0-smoothstep(54.0,70.0,rr); c=mix(c, vec3(0.08,0.16,0.2)+0.06*sin(uT*1.3+rr*0.2), wet*0.85);
      diffuseColor.rgb=c; }`}));
    // the pipes, all round the wall: a short length of each sticks out of the brick, a lip of iron round its mouth
    for(const m of JN_MOUTHS){ const s=Math.sin(m.a), c=Math.cos(m.a), cy=JN.PR+1, mr=RJ-22;
      const px=s*mr, pz=c*mr, pipe=new T.CylinderGeometry(JN.PR,JN.PR,48,24,1,true).rotateX(Math.PI/2).rotateY(m.a).translate(s*(RJ+2),cy,c*(RJ+2));
      G.add(new T.Mesh(pipe, mat({key:'in-jnpipe', side:T.DoubleSide, frag:'{ vec3 c=vec3(0.54,0.51,0.47); if(!gl_FrontFacing) c*=0.35; diffuseColor.rgb=c; }'})));
      F.push({g:new T.TorusGeometry(JN.PR+0.5,2.6,8,28), m:bwM(px,cy,pz,1,1,1,0,m.a,0), c:0x6a625a});
      for(const k of [-1,1]) F.push({g:new T.BoxGeometry(4,4,4), m:bwM(px+Math.cos(m.a)*k*(JN.PR+2), cy+JN.PR*0.4, pz-Math.sin(m.a)*k*(JN.PR+2), 1), c:0x4a4440});   // (the bolts)
      if(m.era){
        const sw=jnSwirl(G, m, R.ox+px+s*6, R.oz+pz+c*6, cy, Math.cos(m.a), -Math.sin(m.a), JN.PR-1.5); sw.position.set(px+s*6, cy, pz+c*6); sw.rotation.y=m.a+Math.PI; G.add(sw);
        glow(G, px-s*8, cy, pz-c*8, 120, 0.42);
        // the plate over it: bronze, the year cast in it, and what the year was
        pic(G, 56, 22, signTex('jnplate:'+m.label, m.label, {w:512,h:200,bg:'#6a4422',fg:'#f6e0a0',inner:'#c89a5a'}), (RJ-4.5)*s, cy+JN.PR+20, (RJ-4.5)*c, m.a+Math.PI);   // (off the wall: flat plates on a round wall would sink their ends into the brick)
        pic(G, 62, 7.2, signTex('jnsub:'+m.label, m.sub, {w:1024,h:118,bg:'#2a2422',fg:m.css}), (RJ-4.5)*s, cy+JN.PR+6, (RJ-4.5)*c, m.a+Math.PI);
      } else {
        // bricked up, with a guess chalked on it
        F.push({g:new T.CircleGeometry(JN.PR-1,24), m:bwM(px+s*4,cy,pz+c*4,1,1,1,0,m.a+Math.PI,0), c:0x5a3428});
        const ch=tex('jnchalk:'+m.chalk, 128, 128, (g,w,h)=>{ g.beginPath(); g.arc(w/2,h/2,w/2-1,0,7); g.clip(); g.fillStyle='#5a3428'; g.fillRect(0,0,w,h); g.strokeStyle='rgba(30,16,12,.8)'; g.lineWidth=3;
          for(let y=0;y<h;y+=16){ g.beginPath(); g.moveTo(0,y); g.lineTo(w,y); g.stroke(); for(let x=((y/16)%2)*16;x<w;x+=32){ g.beginPath(); g.moveTo(x,y); g.lineTo(x,y+16); g.stroke(); } }
          g.font='italic 700 '+(m.chalk.length>2?40:76)+'px "Bodoni Moda", Georgia, serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='rgba(246,240,226,.82)'; g.fillText(m.chalk, w/2, h/2+4); }, {clamp:true});
        const disc=pic(G, (JN.PR-2)*2, (JN.PR-2)*2, ch, px+s*3.4, cy, pz+c*3.4, m.a+Math.PI); disc.renderOrder=2;
        rs(R, ibox(px, pz, 30, 30, 0, cy*2, {c:Math.cos(m.a), s:Math.sin(m.a)}));
      } }
    // a ladder up the back wall to a grating in the dome, and the daylight coming down through it
    const ba=Math.PI, bs=Math.sin(ba), bc=Math.cos(ba);
    for(const k of [-1,1]) F.push({g:new T.BoxGeometry(2,H+40,2), m:bwM(bs*(RJ-6)+bc*k*10, (H+40)/2, bc*(RJ-6)-bs*k*10, 1), c:0x3a3632});
    for(let y=12;y<H+30;y+=14) F.push({g:new T.BoxGeometry(22,1.6,1.6), m:bwM(bs*(RJ-6), y, bc*(RJ-6), 1,1,1,0,ba,0), c:0x3a3632});
    F.push({g:new T.TorusGeometry(26,3,6,22), m:bwM(0,H+JN.DOME-4,0,1,1,1,Math.PI/2,0,0), c:0x3a3632});
    for(let k=-2;k<=2;k++) F.push({g:new T.BoxGeometry(50,1.6,2), m:bwM(0,H+JN.DOME-4,k*9,1), c:0x3a3632});
    const beam=new T.Mesh(new T.CylinderGeometry(24,46,H+JN.DOME-6,20,1,true), new T.MeshBasicMaterial({color:0xfff2d0, transparent:true, opacity:0.08, blending:T.AdditiveBlending, depthWrite:false, side:T.DoubleSide, fog:false}));
    beam.position.set(0,(H+JN.DOME-6)/2,0); G.add(beam); R.beam=beam;
    // stepping stones across the water, and an old work lamp hung from a hook on the wall
    for(const [sx,sz,sr] of [[-30,10,9],[-8,-14,8],[16,6,9],[34,-18,7],[0,30,8]]){ F.push({g:new T.CylinderGeometry(sr,sr+1.5,3,10), m:bwM(sx,1.5,sz,1), c:0x6a625a}); }
    for(const la of [-0.62,0.62,1.88,-1.88]){ const lx=Math.sin(la)*(RJ-8), lz=Math.cos(la)*(RJ-8);
      F.push({g:new T.CylinderGeometry(3,4,7,8), m:bwM(lx,H-24,lz,1), c:0x2a2a2a}, {g:new T.SphereGeometry(3.4,8,6), m:bwM(lx,H-29,lz,1), c:0xffe8a0}, {g:new T.BoxGeometry(1,10,1), m:bwM(lx,H-16,lz,1), c:0x2a2a2a});
      glow(G, lx, H-29, lz, 70, 0.5); }
    G.add(things(F,'jnthings'));
    // where they come in (out of the pipe of the year they left) and the ways out (into any open pipe)
    R.ents=JN_MOUTHS.filter(m=>m.era).map(m=>({ era:m.era, x:R.ox+Math.sin(m.a)*(RJ-58), y:0, z:R.oz+Math.cos(m.a)*(RJ-58), hd:m.a+Math.PI }));
    R.exits=JN_MOUTHS.filter(m=>m.era).map(m=>({ era:m.era, x:R.ox+Math.sin(m.a)*(RJ-30), y:0, z:R.oz+Math.cos(m.a)*(RJ-30), r:24, h:70, dir:m.a, to:()=>[PORT.x, PORT.z+40, 0] }));
    R.drip=0;
  };
  JUN.tick=function(R, dt){
    if(R.beam) R.beam.material.opacity=0.05+0.05*(1-W.night)+0.015*Math.sin(W.t*0.8);
    const B=me(), r=B.r; if(IN.ph || GATE.ph || IN.talk) return;
    // a word on the way in, and over a pipe's mouth what it leads to
    if(W.t-(R.hintT||-99)>9){ let near=null, nd=1e9; for(const X of R.exits){ const d=Math.hypot(r.x-X.x, r.z-X.z); if(d<nd){ nd=d; near=X; } }
      if(near && nd<90){ R.hintT=W.t; hint(near.era===W.era ? 'Back the way you came: '+eraName(near.era)+'. Walk in.' : 'A pipe to '+eraName(near.era)+'. Walk in to crawl through.'); } }
  };
  const eraName=e=>e==='1927' || e==='1929' || e==='1989' ? e : 'today';
  const eraTitle=e=>e==='now' ? 'Atlantic City, today' : 'Atlantic City, '+eraName(e);

  // ---------- in, and on: the crawl from the sand ends here; a pipe from here starts the crawl to another year ----------
  function junctionEnter(){
    const R=JUN, i=Math.max(0, JN_MOUTHS.filter(m=>m.era).findIndex(m=>m.era===W.era));
    IN.next=R; IN.ent=i; inSwap(); IN.ph=null; IN.next=null; GATE.camK=0;
    W.sights.portal=W.sights.nportal=W.sights.yportal=W.sights.junction=W.t; try{ localStorage.setItem('acw_sights', JSON.stringify(Object.keys(W.sights))); }catch(_){} hudSights();
    let n=0; try{ n=+localStorage.getItem('acw_junction')||0; localStorage.setItem('acw_junction', String(n+1)); }catch(_){}
    if(!n){ toast('★ The Junction', 'The old drainpipe comes out in a chamber under the boards, and pipes come in from every side. Each one has a year over it.');
      setTimeout(()=>{ if(IN.room===R) say(me(), me().gull ? 'Vin... there’s more than one pipe.' : 'Tony. Read the plates. Every pipe’s a different year.', 3.2); }, 1600);
      setTimeout(()=>{ const O=mate(); if(IN.room===R && O) say(O, O.gull ? 'Nineteen eighty-nine? What happens in ’89?' : 'Eighty-nine, Tony. The casinos. Let’s go see.', 3.2); }, 5200); }
  }
  // the town put back (still the year they left: travel builds the next one) and the room put away
  function junctionLeave(){
    for(const o of IN.keep) W.root.add(o); IN.keep=[];
    if(IN.grp) IN.grp.visible=false; W.root.visible=true; if(IN.bg) scene.background.copy(IN.bg); for(const b of W.birds) b.o.visible=true;
    IN.room=null; IN.vk=1; IN.tk=1; IN.talk=null; IN.who=null; IN.exit=null; }
  function junctionGo(era){
    const B=me(), g=gateEl(), X=IN.exit; GATE.ph='jin'; GATE.t=0; GATE.dim=false; GATE.from=W.era; GATE.to=era; GATE.dir=X ? X.dir : 0; B.landing=false; W.camFocus=null;
    g.querySelector('b').textContent=eraName(W.era)==='today' ? 'today' : eraName(W.era);
    g.querySelector('small').textContent=eraYear(era)>eraYear(W.era) ? 'Crawling through... the years go by' : 'Crawling back... the years roll back';
    if(W.au) sfxGate();
    say(B, PICK(era==='1929' ? (B.gull?['October ’29, Vin. Hold onto your wallet.','To the crash! ...Wait, why are we goin’ to the crash?']:['Buy low, Tony. Here we go.','Twenty-nine. Bring a coat.']) : era==='1989' ? (B.gull?['Big hair, here we come!','Eighty-nine, Vin!']:['To the boom, Tony.','Casinos. Finally.']) : era==='1927' ? (B.gull?['Home sweet home!','Back to the good old days!']:['Back to 1927, pal.','Hold your hat, Tony.']) : (B.gull?['Here goes nothin’...','To the future!']:['After you, pal.','Today, Tony. Mind the phones.'])), 1.6);
  }
  // the crawl into a pipe in the Junction: both of them, heads down, into the light
  function junctionCrawl(dt, B, O){
    const G=GATE, s=Math.sin(G.dir), c=Math.cos(G.dir);
    for(const [Q,lag] of [[B,0],[O,0.25]]){ if(!Q) continue; const r=Q.r, k=Math.min(1, Math.max(0, G.t-lag)*2.2);
      r.head=wrapA(r.head+clamp(wrapA(G.dir-r.head),-1,1)*6*dt); r.x+=s*26*dt*(G.t>lag?1:0); r.z+=c*26*dt*(G.t>lag?1:0);
      Q.crawl=k; r.y=HOVER_H-1.6*k; r.surfY=0; Q.g=0; Q.mode='ground'; Q.v=G.t>lag?22:0; Q.vy=0; r.air=false; r._flyOwn=false; r.glide=0; r.stoop=0; r.spd=Q.v; r.vy=0; r._bank=0; }
    if(G.t>0.7 && !G.dim){ G.dim=true; gateEl().classList.add('on'); }
    if(G.t>1.4){ G.ph='count'; G.t=0; }
  }
