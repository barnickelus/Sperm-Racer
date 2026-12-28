  // ---------- INSIDE the Marigold (1927 and 1929): a lobby of marble, and a great stair ----------
  // The game's own hotel; the room is drawn from an article in a marble trade magazine, Through the Ages (January 1924), and
  // its two photographs of a real Boardwalk hotel's lobby (HISTORY.md). From the words: "all the standing marble" is Verde
  // Antique, the dark green, "arranged in plain massive fashion, lightened ... by panels of Special Sylvestre"; the floor's
  // field is Venoso, "a sharply veined marble", its tiles "laid with the veining at right angles"; plants and shrubbery. From
  // the photographs: pale round columns with flared tops on dark bases, square piers with dark panelled bases, bands of dark
  // and light squares in the floor, a fountain with a globe, globe lamps hanging, iron railings above, an arched way under
  // the stair, figs in wicker baskets. The room's size and plan, the desk, the clerk and the people are invented. In 1987
  // and today the Marigold is a casino, and there is no way in here.
  const MG={ x:-3558 };
  const MGR=inRoom('marigold', -12000, -40000, { title:()=>'The Marigold', line:()=>FALL() || Y32() ? 'The marble lobby, and half the rooms empty' : 'The marble lobby, and the great stair', fog:[0xeee4cc,420,2600], bg:0xeee4cc, cam:0.66, vk:0.55 });
  // the marbles, drawn on the surfaces: Verde Antique (dark green, pale veins, dark clouds), Sylvestre (pale and warm, soft grey-green
  // veins), and the Venoso floor (pale, veined; on every other tile the grain runs the other way)
  const MG_GLSL=`
    vec3 mgVerde(vec3 P){ vec2 q=vec2(P.x+P.z, P.y); float n=bwN(q*0.09)*0.5+bwN(q*0.23)*0.3+bwN(q*0.6)*0.2;
      vec3 c=mix(vec3(0.03,0.09,0.06), vec3(0.11,0.24,0.16), n); c=mix(c, vec3(0.2,0.36,0.27), smoothstep(0.62,0.8,bwN(q*0.14+3.0))*0.6);
      float v1=bwLine(sin(q.x*0.13+q.y*0.09+4.0*bwN(q*0.05)),0.025), v2=bwLine(sin(-q.x*0.07+q.y*0.16+3.0*bwN(q*0.08+11.0)),0.02);
      return mix(c, vec3(0.7,0.8,0.74), max(v1,v2*0.7)*0.75); }
    vec3 mgSilv(vec3 P){ vec2 q=vec2(P.x+P.z, P.y); float v=bwLine(sin(q.x*0.05+q.y*0.035+3.5*bwN(q*0.025)),0.035), v2=bwLine(sin(-q.x*0.08+q.y*0.06+2.5*bwN(q*0.04+7.0)),0.025);
      vec3 c=vec3(0.89,0.85,0.76)*(0.93+0.1*bwN(q*0.07)); c=mix(c, vec3(0.78,0.8,0.72), smoothstep(0.55,0.8,bwN(q*0.05+2.0))*0.5);
      return mix(c, vec3(0.45,0.52,0.46), max(v*0.75, v2*0.5)); }
    vec3 mgFloor(vec3 P){ vec2 t=floor(P.xz/30.0); float a=mod(t.x+t.y,2.0); vec2 q=mix(P.xz, P.zx, a);
      float w=bwN(vec2(q.x*0.03,q.y*0.015)+t*5.3);
      float v=bwLine(sin(q.x*0.22+3.0*w+t.x*1.3),0.05)*0.5+bwLine(sin(q.x*0.09+2.0*bwN(vec2(q.x*0.02,q.y*0.01)+t*2.1)),0.03)*0.35;
      vec2 f=abs(fract(P.xz/30.0)-0.5); float jt=bwLine(max(f.x,f.y)-0.5,0.012);
      return mix(vec3(0.9,0.88,0.83), vec3(0.85,0.84,0.8), a)*(0.97+0.04*bwN(t*1.7))*(1.0-0.32*v)*(1.0-0.4*jt); }
    vec3 mgPier(vec3 P){ if(P.y>60.0) return vec3(0.94,0.9,0.8)*(0.97+0.04*bwN(vec2(P.x+P.z,P.y)*0.05)); if(P.y>55.0) return mgSilv(P);
      float f=fract((P.x+P.z)/14.0); return (P.y>9.0 && P.y<49.0 && f>0.2 && f<0.8) ? mgSilv(P) : mgVerde(P); }`;
  // (the lobby floor: the Venoso field, and bands of dark and light squares along the rows of columns, across the front and
  //  across the back, edged with a dark line; o is the room's corner in the world)
  const mgLobbyGLSL=(ox,oz)=>`
    vec3 mgLobby(vec3 P){ vec2 L=P.xz-vec2(${ox.toFixed(1)},${oz.toFixed(1)}); vec3 c=mgFloor(P); if(L.y>330.0) return c;
      float bx=abs(abs(L.x)-110.0), band=(bx<22.5 || L.y<30.0 || (L.y>285.0 && L.y<315.0)) ? 1.0 : 0.0;
      if(band>0.5){ vec2 u=vec2(abs(L.x)-87.5, L.y)/15.0, t=floor(u), f=abs(fract(u)-0.5); vec3 Q=vec3(P.x,P.z,0.0);
        c=(mod(t.x+t.y,2.0)>0.5 ? mgVerde(Q) : mgSilv(Q))*(1.0-0.35*bwLine(max(f.x,f.y)-0.5,0.02)); }
      float e=min(abs(bx-22.5), min(abs(L.y-30.0), min(abs(L.y-285.0), abs(L.y-315.0))));
      return mix(c, vec3(0.04,0.1,0.07), bwLine(e,1.4)*0.9); }`;
  const mgMarble=(parts, key, fn, frag)=>solid(bwMerge(parts), 0xffffff, {key:'in-mg'+key, inkW:0.9, fdecl:MG_GLSL, frag:frag||'{ diffuseColor.rgb='+fn+'(vSW); }'});
  MGR.make=function(R){
    const G=R.grp, y29=FALL() || Y32(), LZ=334, SZ0=330, SZ1=520, SW=210, LW=220, LH=150, SH=262;
    // open spaces: the lobby, and the stair hall behind it, taller
    rv(R, ibox(0,LZ/2,LW,LZ/2,-2,LH)); rv(R, ibox(0,(SZ0+SZ1)/2,SW,(SZ1-SZ0)/2,-2,SH));
    rs(R, ibox(0,LZ/2,LW+4,LZ/2+4,-10,0)); rs(R, ibox(0,(SZ0+SZ1)/2,SW+4,(SZ1-SZ0)/2+4,-10,0));
    // the walls, the floor and the ceilings: verde antique below, panels of the lighter marble framed in verde, plaster above
    const P=(w,h,x,y,z,rx,ry)=>({g:new T.PlaneGeometry(w,h), m:bwM(x,y,z,1,1,1,rx||0,ry||0,0), c:0xffffff});
    const walls=[ P(2*LW,LZ,0,0,LZ/2,-Math.PI/2), P(2*SW,SZ1-SZ0,0,0,(SZ0+SZ1)/2,-Math.PI/2),
      P(2*LW,LZ,0,LH,LZ/2,Math.PI/2), P(2*SW,SZ1-SZ0,0,SH,(SZ0+SZ1)/2,Math.PI/2),
      P(LZ,LH,-LW,LH/2,LZ/2,0,Math.PI/2), P(LZ,LH,LW,LH/2,LZ/2,0,-Math.PI/2), P(2*LW,LH,0,LH/2,0),
      P(SZ1-SZ0,SH,-SW,SH/2,(SZ0+SZ1)/2,0,Math.PI/2), P(SZ1-SZ0,SH,SW,SH/2,(SZ0+SZ1)/2,0,-Math.PI/2), P(2*SW,SH,0,SH/2,SZ1,0,Math.PI),
      P(2*SW,SH-LH,0,(SH+LH)/2,SZ0+0.5), P(LW-SW,LH,-(LW+SW)/2,LH/2,SZ0,0,Math.PI), P(LW-SW,LH,(LW+SW)/2,LH/2,SZ0,0,Math.PI) ];
    G.add(solid(bwMerge(walls), 0xffffff, {key:'in-mgwall', ink:false, fdecl:MG_GLSL+mgLobbyGLSL(R.ox,R.oz), frag:`{ vec3 Q=vSW;
      if(vSN.y>0.5) diffuseColor.rgb=mgLobby(Q);
      else if(vSN.y<-0.5) diffuseColor.rgb=vec3(0.95,0.9,0.78)*(1.0-0.16*bwLine(fract(Q.x/44.0)-0.5,0.03)-0.16*bwLine(fract(Q.z/44.0)-0.5,0.03));
      else { float s=Q.x+Q.z, fs=abs(fract(s/56.0)-0.5), pan=(Q.y>44.0 && Q.y<108.0) || (Q.y>160.0 && Q.y<228.0) ? 1.0 : 0.0;
        if(Q.y<40.0) diffuseColor.rgb=mgVerde(Q);
        else if(pan>0.5 && fs<0.44) diffuseColor.rgb=mgSilv(Q);
        else if((Q.y<112.0) || (Q.y>156.0 && Q.y<232.0)) diffuseColor.rgb=mgVerde(Q);
        else diffuseColor.rgb=vec3(0.94,0.89,0.76)*(1.0-0.12*bwLine(Q.y-(Q.y>150.0?240.0:128.0),1.2)); } }`}));
    // the columns, two rows of four: pale round shafts flaring at the top, on bases of verde antique; plaster beams over them
    const VD=[], SV=[], PR=[], F=[], figs=[], PALE=0xeee6d2;
    for(const cx of [-110,110]) for(const cz of [70,140,210,280]){ rs(R, ibox(cx,cz,13,13,0,LH));
      VD.push({g:new T.BoxGeometry(30,4,30), m:bwM(cx,2,cz,1), c:0xffffff}, {g:new T.CylinderGeometry(13,14,14,18), m:bwM(cx,11,cz,1), c:0xffffff});
      F.push({g:new T.CylinderGeometry(10,11,90,18), m:bwM(cx,63,cz,1), c:PALE}, {g:new T.CylinderGeometry(17,10.5,14,18), m:bwM(cx,115,cz,1), c:PALE}, {g:new T.BoxGeometry(36,3,36), m:bwM(cx,123.5,cz,1), c:PALE}); }
    for(const cx of [-110,110]) F.push({g:new T.BoxGeometry(22,26,300), m:bwM(cx,LH-13,175,1), c:0xf0e6cc});
    for(const cz of [70,140,210,280]) F.push({g:new T.BoxGeometry(2*LW,8,10), m:bwM(0,LH-4,cz,1), c:0xf0e6cc});
    // the two great piers at the mouth of the stair hall
    for(const sx of [-1,1]){ rs(R, ibox(sx*150,SZ0+6,16,14,0,LH)); PR.push({g:new T.BoxGeometry(32,LH,28), m:bwM(sx*150,LH/2,SZ0+6,1), c:0xffffff}); }   // (dark below, panelled in the lighter marble; pale above)
    // the stair: broad and plain, fourteen treads up to a landing across the back; treads and solid sides of verde, the newels of
    // the lighter marble (in the photograph the steps are dark)
    const TW=70, Z0=362, TD=9, TH=6, NT=14, LY=NT*TH;   // (a bird steps up 7 at most)
    for(let k=0;k<NT;k++){ const z=Z0+k*TD+TD/2, y=(k+1)*TH; rs(R, ibox(0,z,TW,TD/2,0,y)); for(const sx of [-1,1]) rs(R, ibox(sx*(TW+7),z,7,TD/2,0,y+34));
      VD.push({g:new T.BoxGeometry(2*TW,y,TD), m:bwM(0,y/2,z,1), c:0xffffff}); }
    rs(R, ibox(0,(Z0+NT*TD+SZ1)/2,SW,(SZ1-Z0-NT*TD)/2,0,LY)); const LD=[{g:new T.BoxGeometry(2*SW,LY,SZ1-Z0-NT*TD), m:bwM(0,LY/2,(Z0+NT*TD+SZ1)/2,1), c:0xffffff}];
    for(const sx of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-Z0,0); sh.lineTo(-Z0-NT*TD,0); sh.lineTo(-Z0-NT*TD,LY+34); sh.lineTo(-Z0,34); sh.lineTo(-Z0,0);
      const g=new T.ExtrudeGeometry(sh,{depth:14, bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(sx>0 ? TW : -TW-14, 0, 0); VD.push({g, m:new T.Matrix4(), c:0xffffff});
      SV.push({g:new T.BoxGeometry(24,54,24), m:bwM(sx*(TW+7),27,Z0-6,1), c:0xffffff}); rs(R, ibox(sx*(TW+7),Z0-6,12,12,0,54)); }
    // the landing's railing of iron, either side of the head of the stair
    const IRON=0x1c1626;
    for(const sx of [-1,1]){ const x0=TW+14, x1=SW, zr=Z0+NT*TD+3; rs(R, ibox(sx*(x0+x1)/2, zr, (x1-x0)/2, 3, 0, LY+30));
      F.push({g:new T.BoxGeometry(x1-x0,2.4,3), m:bwM(sx*(x0+x1)/2, LY+29, zr,1), c:IRON}, {g:new T.BoxGeometry(x1-x0,1.6,1.6), m:bwM(sx*(x0+x1)/2, LY+4, zr,1), c:IRON});
      for(let x=x0+3; x<x1; x+=7) F.push({g:new T.BoxGeometry(1.1,26,1.1), m:bwM(sx*x, LY+16, zr,1), c:IRON}); }
    G.add(mgMarble(VD,'verde','mgVerde')); G.add(mgMarble(SV,'silv','mgSilv')); G.add(mgMarble(PR,'pier','mgPier'));
    G.add(mgMarble(LD,'land',null,'{ diffuseColor.rgb = vSN.y>0.5 ? mgFloor(vSW) : mgVerde(vSW); }'));
    // the arched way under the landing at either side of the stair hall: dark marble round a bright room beyond
    const arch=tex('inmgarch',128,256,(g,w,h)=>{ g.fillStyle='#16301f'; g.fillRect(0,0,w,h); g.strokeStyle='rgba(190,215,200,.55)'; g.lineWidth=1.5;
      for(let k=0;k<9;k++){ g.beginPath(); g.moveTo((k*37)%w,0); g.bezierCurveTo((k*53)%w,h*0.3,(k*71+20)%w,h*0.6,(k*29+50)%w,h); g.stroke(); }
      const s=g.createLinearGradient(0,0,0,h); s.addColorStop(0,'#f6eedc'); s.addColorStop(1,'#d8c49a'); g.fillStyle=s;
      g.beginPath(); g.moveTo(18,h); g.lineTo(18,h*0.42); g.quadraticCurveTo(18,h*0.18,w/2,h*0.18); g.quadraticCurveTo(w-18,h*0.18,w-18,h*0.42); g.lineTo(w-18,h); g.closePath(); g.fill();
      g.fillStyle='rgba(60,90,70,.5)'; g.fillRect(28,h*0.78,22,h*0.22); g.fillRect(w-52,h*0.8,26,h*0.2);
      g.strokeStyle='#141016'; g.lineWidth=6; g.strokeRect(3,3,w-6,h-6); }, {clamp:true});
    for(const sx of [-1,1]) pic(G, 56, 84, arch, sx*(SW-0.6), 42, 410, -sx*Math.PI/2);
    // the fountain in the middle of the lobby: an eight-sided basin of verde, a pale stem, a glass globe
    const FZ=178; G.add(mgMarble([{g:new T.CylinderGeometry(28,30,10,8), m:bwM(0,5,FZ,1), c:0xffffff}],'fount','mgVerde'));
    F.push({g:new T.CylinderGeometry(25,25,1,8), m:bwM(0,10.2,FZ,1), c:0x6a9ea4}, {g:new T.CylinderGeometry(4,7,24,10), m:bwM(0,20,FZ,1), c:PALE}, {g:new T.CylinderGeometry(9,5,4,12), m:bwM(0,33,FZ,1), c:PALE},
      {g:new T.SphereGeometry(11,16,12), m:bwM(0,45,FZ,1), c:0xd6e6e2}); rs(R, ibox(0,FZ,28,28,0,12));
    // windows on the sea, either side of the doors; the door itself, open
    const vt=viewTex('mg',{arch:true}); for(const wx of [-150,-75,75,150]) pic(G, 40, 88, vt, wx, 70, 0.8, 0, true);
    pic(G, 36, 66, doorTex('mg','#eee4cc'), 0, 33, 0.8, 0, true);
    // what finishes the room (g9a_trim.js): a plaster cornice round the lobby and the stair hall, a foot of the dark marble along the
    // walls, a case of the pale marble round the door, and a sill under each window
    { const TR=[], TV=[], TS=[];
      inTrim(TR, -LW, 0, LW, SZ0, {H:LH, corn:[11,8,0xf0e6cc,0xe2d4b0], cgaps:{n:[[-SW,SW]]}});
      inTrim(TR, -SW, SZ0, SW, SZ1, {H:SH, corn:[13,9,0xf0e6cc,0xe2d4b0]});
      inBand(TV, -LW, 0, LW, SZ0, 3.5, 7, 2.4, 0xffffff, {s:[[-25,25]], n:[[-SW,SW]]});
      inCase(TS, 0, 0, 0, 0, 36, 66, {j:6.5, d:3, c:0xffffff, cap:true, plinth:true});
      for(const wx of [-150,-75,75,150]) TS.push(trimBox(50,2.6,6,wx,24.7,3,0,0xffffff), trimBox(44,5,2.6,wx,20.9,1.3,0,0xffffff));
      G.add(things(TR,'mgtrim')); G.add(mgMarble(TV,'foot','mgVerde')); G.add(mgMarble(TS,'case','mgSilv')); }
    // the desk along the left wall, its pigeonholes; armchairs and sofas between the columns and the walls; palms; lamp standards
    F.push({g:new T.BoxGeometry(24,28,100), m:bwM(-188,14,190,1), c:0x5a2e1a}); rs(R, ibox(-188,190,13,51,0,31));
    pic(G, 96, 50, tex('inpigeon',256,128,(g,w,h)=>{ g.fillStyle='#5a3218'; g.fillRect(0,0,w,h); g.fillStyle='#2a1408'; for(let y=0;y<4;y++) for(let x=0;x<10;x++) g.fillRect(6+x*25,6+y*30,19,24); g.fillStyle='#f6eee0'; for(let k=0;k<14;k++){ const x=(k*37)%10, y=(k*3)%4; g.fillRect(9+x*25,14+y*30,12,8); } }, {clamp:true}), -219, 82, 190, Math.PI/2);
    const VT=[{g:new T.BoxGeometry(28,3,104), m:bwM(-188,29.5,190,1), c:0xffffff}]; G.add(mgMarble(VT,'deskt','mgVerde'));
    const chair=(x,z,r,c)=>{ F.push({g:new T.BoxGeometry(24,14,22), m:bwM(x,7,z,1,1,1,0,r,0), c}, {g:new T.BoxGeometry(24,22,5), m:bwM(x-Math.sin(r)*9,18,z-Math.cos(r)*9,1,1,1,0,r,0), c}); rs(R, ibox(x,z,12,12,0,16)); };
    for(const [x,z,r] of [[180,90,-Math.PI/2],[180,150,-Math.PI/2],[180,250,-Math.PI/2],[40,60,Math.PI],[-40,60,Math.PI],[150,300,Math.PI]]) chair(x,z,r,0x2f5a46);
    F.push({g:new T.BoxGeometry(26,12,70), m:bwM(203,6,200,1), c:0x2f5a46}, {g:new T.BoxGeometry(6,20,70), m:bwM(215,20,200,1), c:0x2f5a46}); rs(R, ibox(205,200,15,36,0,14));
    for(const [px,pz] of [[-200,24],[200,24]]){ F.push({g:new T.CylinderGeometry(13,10,22,14), m:bwM(px,11,pz,1), c:0xc8a060}, {g:new T.CylinderGeometry(1.4,2,62,6), m:bwM(px,52,pz,1), c:0x6a4a2a});
      for(let k=0;k<16;k++){ const q=k*2.4, y=48+k*3, d=5+(k%3)*3; F.push({g:new T.SphereGeometry(1,7,5), m:bwM(px+Math.sin(q)*d,y,pz+Math.cos(q)*d,6,0.6,9,Math.cos(q)*0.5,q,0), c:k%2?0x2f6a3a:0x3d7a48}); }
      rs(R, ibox(px,pz,13,13,0,22)); }   // (fiddle-leaf figs in wicker baskets)
    for(const [px,pz] of [[-196,316],[196,316],[-105,352],[105,352]]){ F.push({g:new T.CylinderGeometry(10,8,20,12), m:bwM(px,10,pz,1), c:0xc8704a}); for(let k=0;k<7;k++){ const q=k*0.9; F.push({g:new T.ConeGeometry(4,34,4), m:bwM(px+Math.sin(q)*10,36,pz+Math.cos(q)*10,1,1,1,Math.cos(q)*0.9,0,-Math.sin(q)*0.9), c:0x2f7a4a}); } rs(R, ibox(px,pz,10,10,0,20)); }
    R.lamps=[]; for(const [lx,lz] of [[0,105],[0,245],[-110,178],[110,178]]){ F.push({g:new T.CylinderGeometry(0.8,0.8,26,5), m:bwM(lx,LH-13,lz,1), c:0xc89030}, {g:new T.SphereGeometry(8,14,10), m:bwM(lx,LH-34,lz,1), c:0xf6eee0}); R.lamps.push(glow(G, lx, LH-34, lz, 70, 0.4)); }   // (globes hanging, as in the photograph)
    R.lamps.push(glow(G, 0, SH-40, (SZ0+SZ1)/2, 140, 0.35));
    // who is about: a few guests in the chairs, a pair on the landing, the bellhop with a trunk (in 1929: fewer, and a newspaper)
    if(!y29){ figs.push(folkAt(folk(31,false,{woman:true}), 180, 2, 90, -Math.PI/2, 'sit', 14), folkAt(folk(32,false,{woman:false}), 180, 2, 150, -Math.PI/2, 'sit', 14),
        folkAt(folk(33,false,{woman:true}), 40, 2, 60, Math.PI, 'sit', 14), folkAt(folk(34,false,{woman:false}), 200, 2, 188, -Math.PI/2, 'sit', 14), folkAt(folk(35,false,{woman:true}), 200, 2, 212, -Math.PI/2, 'sit', 14),
        folkAt(folk(36,false,{woman:true}), -40, LY, 502, Math.PI), folkAt(folk(37,false,{woman:false}), -24, LY, 502, Math.PI), folkAt(folk(38,false,{woman:false}), 60, 0, 120, 0.4));
      figs.push(folkAt(makeFolk({as:{k:'bell', c1:0xc8203a, c2:0x1a161e, c3:0xe6a83a, hr:0x141016, sk:0x8a5a3e, age:0, vig:3, size:94}}), -70, 0, 44, 0.6));
      F.push({g:new T.BoxGeometry(30,4,18), m:bwM(-46,10,52,1), c:0xc89030}, {g:new T.BoxGeometry(24,18,15), m:bwM(-46,21,52,1), c:0x6a4a2a}); rs(R, ibox(-46,52,15,9,0,30)); }
    else { figs.push(folkAt(folk(41,false,{woman:false, top:0x3a3440}), 180, 2, 150, -Math.PI/2, 'play', 14), folkAt(folk(42,false,{woman:true, top:0x4a3a4a}), 40, 2, 60, Math.PI, 'sit', 14));
      F.push({g:new T.BoxGeometry(20,14,0.6), m:bwM(166,36,150,1,1,1,0,Math.PI/2,0), c:0xf0ece0});
      F.push({g:new T.BoxGeometry(24,18,15), m:bwM(-150,9,40,1), c:0x6a4a2a}, {g:new T.BoxGeometry(22,14,13), m:bwM(-150,25,40,1), c:0x4a3a2a}); rs(R, ibox(-150,40,13,9,0,32)); }
    G.add(things(F,'mgfurn')); if(figs.length) castCrowd(G,figs);
    // the desk clerk: a dark coat, a wing collar, a centre parting
    const cl=makeFolk({as:{k:'suit', c1:0x2a2a34, c2:0x3a3440, c3:0x2c3a6b, hr:0x2e2018, sk:0xf0c8a8, style:2, age:1, vig:1, who:'clerk'}});
    const cx=-207, cz=190, chd=Math.PI/2; cl.root.position.set(cx,0,cz); cl.root.rotation.y=chd; G.add(cl.root);
    R.npcs=[{ id:'clerk', fig:cl, x:cx+R.ox, y:0, z:cz+R.oz, hd:chd, r:110, lines:()=>y29 ? [
        ['npc','Welcome to the Marigold. ...Oh. Birds.'],['npc','Half the rooms are empty since Thursday. The gentlemen are checking out early.'],
        ['me', bl('mar1')],['npc','The marble is paid for, at least. That much is ours.'],['mate', bm('mar2')] ] : [
        ['npc','Good afternoon, and welcome to the Marigold. Have you a reservation?'],['npc','...Birds. On my marble.'],
        ['me', bl('mar3')],
        ['npc','Verde antique, all the standing marble. The dark green, all the way from Vermont.'],['npc','And the floor: every tile laid with its veins at right angles to the next.'],
        ['npc','Kindly keep off the stair. The stair is for guests.'],['mate', bm('mar4')] ] }];
    R.ents=[{x:R.ox, y:0, z:R.oz+44, hd:0}];
    R.exits=[{x:R.ox, y:0, z:R.oz+10, r:22, h:60, dir:Math.PI, to:()=>{ const d=R.doors[0]; return [d.x, d.z+34, 0]; }}];
    R.stairAt=rp(R,0,60,420);
  };
  MGR.tick=function(R,dt){ if(R.lamps) for(const l of R.lamps) l.material.opacity=0.25+0.3*W.night; };
  MGR.band=()=>0.12;
  MGR.doorsMake=function(R){ R.doors=[]; if(NOW()) return;
    const Y=MAP.TOWN_Y, x=MG.x, F=[];
    // (the way in: the arcade over the boards is cleared above the ground at the doors, as at the Sultana)
    for(let z=-46; z<=-8; z+=6) for(let xx=x-12; xx<=x+12; xx+=6){ const i=Math.floor((xx-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i>=0 && j>=0 && i<HF.nx && j<HF.nz) hfClear(j*HF.nx+i); }
    F.push({g:new T.BoxGeometry(24,64,2), m:bwM(x,Y+32,-60,1), c:0xe6a83a}, {g:new T.BoxGeometry(19,58,2), m:bwM(x,Y+29,-59.4,1), c:0x2f5a46});
    W.noHF=true; add(things(F,'mgdoor')); W.noHF=false;
    R.doors=[{x, z:-44, y:Y, hd:0, r:14, h:70, ent:0, hint:()=>'The Marigold’s doors, under the arcade. Walk in.'}];
    R.mx=-3600; R.mz=-200; };
  SIGHTS_1927.push({id:'inmarigold', inside:1, name:'The Marigold’s Marble', at:()=>MGR.stairAt, r:180, note:'All the standing marble is verde antique, the dark green, lightened by panels of a paler marble. The floor tiles are laid with their veins at right angles; there are palms and figs, a fountain, and a broad stair, severe in line but richly massive.'});
