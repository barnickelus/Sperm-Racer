  // ---------- INSIDE the Marigold (1927 and 1929): a lobby of marble, and a great stair ----------
  // The game's own hotel; the room is drawn from what a marble trade magazine, Through the Ages, printed under its photographs
  // of a real Boardwalk hotel's lobby and stair (HISTORY.md): columns of Verde Antique, the dark green marble ("all the standing
  // marble"), a stair "severe in line, but richly massive" of Verde Antique and Special Silvestre, floors of Venoso. The lighter
  // Silvestre on the walls and the floor tiles laid with the grain turned a quarter on every other one come from a summary of
  // the article that could not be checked against it; the colours of Silvestre and Venoso are a guess. Everything else (the
  // desk, the chairs, the palms, the lamps, the people) is invented. In 1989 and today the Marigold is a casino, and there is no
  // way in here.
  const MG={ x:-3558 };
  const MGR=inRoom('marigold', -12000, -40000, { title:()=>'The Marigold', line:()=>Y29() ? 'The marble lobby, and half the rooms empty' : 'The marble lobby, and the great stair', fog:[0xeee4cc,420,2600], bg:0xeee4cc, cam:0.66, vk:0.55 });
  // the marbles, drawn on the surfaces: Verde Antique (dark green, pale veins, dark clouds), Silvestre (pale and warm, soft grey-green
  // veins), and the Venoso floor (pale, veined; on every other tile the grain runs the other way)
  const MG_GLSL=`
    vec3 mgVerde(vec3 P){ vec2 q=vec2(P.x+P.z, P.y); float n=bwN(q*0.09)*0.5+bwN(q*0.23)*0.3+bwN(q*0.6)*0.2;
      vec3 c=mix(vec3(0.03,0.09,0.06), vec3(0.11,0.24,0.16), n); c=mix(c, vec3(0.2,0.36,0.27), smoothstep(0.62,0.8,bwN(q*0.14+3.0))*0.6);
      float v1=bwLine(sin(q.x*0.13+q.y*0.09+4.0*bwN(q*0.05)),0.025), v2=bwLine(sin(-q.x*0.07+q.y*0.16+3.0*bwN(q*0.08+11.0)),0.02);
      return mix(c, vec3(0.7,0.8,0.74), max(v1,v2*0.7)*0.75); }
    vec3 mgSilv(vec3 P){ vec2 q=vec2(P.x+P.z, P.y); float v=bwLine(sin(q.x*0.05+q.y*0.035+3.5*bwN(q*0.025)),0.03);
      return mix(vec3(0.9,0.85,0.74)*(0.95+0.08*bwN(q*0.07)), vec3(0.55,0.6,0.52), v*0.5); }
    vec3 mgFloor(vec3 P){ vec2 t=floor(P.xz/30.0); float a=mod(t.x+t.y,2.0); vec2 q=mix(P.xz, P.zx, a);
      float w=bwN(vec2(q.x*0.03,q.y*0.015)+t*5.3);
      float v=bwLine(sin(q.x*0.22+3.0*w+t.x*1.3),0.05)*0.5+bwLine(sin(q.x*0.09+2.0*bwN(vec2(q.x*0.02,q.y*0.01)+t*2.1)),0.03)*0.35;
      vec2 f=abs(fract(P.xz/30.0)-0.5); float jt=bwLine(max(f.x,f.y)-0.5,0.012);
      return mix(vec3(0.9,0.88,0.83), vec3(0.85,0.84,0.8), a)*(0.97+0.04*bwN(t*1.7))*(1.0-0.32*v)*(1.0-0.4*jt); }`;
  const mgMarble=(parts, key, fn)=>solid(bwMerge(parts), 0xffffff, {key:'in-mg'+key, inkW:0.9, fdecl:MG_GLSL, frag:'{ diffuseColor.rgb='+fn+'(vSW); }'});
  MGR.make=function(R){
    const G=R.grp, y29=Y29(), LZ=334, SZ0=330, SZ1=520, SW=210, LW=220, LH=150, SH=262;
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
    G.add(solid(bwMerge(walls), 0xffffff, {key:'in-mgwall', ink:false, fdecl:MG_GLSL, frag:`{ vec3 Q=vSW;
      if(vSN.y>0.5) diffuseColor.rgb=mgFloor(Q);
      else if(vSN.y<-0.5) diffuseColor.rgb=vec3(0.95,0.9,0.78)*(1.0-0.16*bwLine(fract(Q.x/44.0)-0.5,0.03)-0.16*bwLine(fract(Q.z/44.0)-0.5,0.03));
      else { float s=Q.x+Q.z, fs=abs(fract(s/56.0)-0.5), pan=(Q.y>44.0 && Q.y<108.0) || (Q.y>160.0 && Q.y<228.0) ? 1.0 : 0.0;
        if(Q.y<40.0) diffuseColor.rgb=mgVerde(Q);
        else if(pan>0.5 && fs<0.44) diffuseColor.rgb=mgSilv(Q);
        else if((Q.y<112.0) || (Q.y>156.0 && Q.y<232.0)) diffuseColor.rgb=mgVerde(Q);
        else diffuseColor.rgb=vec3(0.94,0.89,0.76)*(1.0-0.12*bwLine(Q.y-(Q.y>150.0?240.0:128.0),1.2)); } }`}));
    // the columns, two rows of four, all verde antique: base, shaft, capital; plaster beams over them
    const VD=[], SV=[], F=[], figs=[];
    for(const cx of [-110,110]) for(const cz of [70,140,210,280]){ rs(R, ibox(cx,cz,13,13,0,LH));
      VD.push({g:new T.BoxGeometry(28,12,28), m:bwM(cx,6,cz,1), c:0xffffff}, {g:new T.CylinderGeometry(10,11.5,100,18), m:bwM(cx,62,cz,1), c:0xffffff}, {g:new T.BoxGeometry(26,8,26), m:bwM(cx,116,cz,1), c:0xffffff}); }
    for(const cx of [-110,110]) F.push({g:new T.BoxGeometry(22,26,300), m:bwM(cx,LH-13,175,1), c:0xf0e6cc});
    for(const cz of [70,140,210,280]) F.push({g:new T.BoxGeometry(2*LW,8,10), m:bwM(0,LH-4,cz,1), c:0xf0e6cc});
    // the two great piers at the mouth of the stair hall
    for(const sx of [-1,1]){ rs(R, ibox(sx*150,SZ0+6,16,14,0,LH)); VD.push({g:new T.BoxGeometry(32,LH,28), m:bwM(sx*150,LH/2,SZ0+6,1), c:0xffffff}); }
    // the stair: broad and plain, fourteen treads up to a landing across the back; solid sides of verde, the treads of the lighter marble
    const TW=70, Z0=362, TD=9, TH=6, NT=14, LY=NT*TH;   // (a bird steps up 7 at most)
    for(let k=0;k<NT;k++){ const z=Z0+k*TD+TD/2, y=(k+1)*TH; rs(R, ibox(0,z,TW,TD/2,0,y)); for(const sx of [-1,1]) rs(R, ibox(sx*(TW+7),z,7,TD/2,0,y+34));
      SV.push({g:new T.BoxGeometry(2*TW,y,TD), m:bwM(0,y/2,z,1), c:0xffffff}); }
    rs(R, ibox(0,(Z0+NT*TD+SZ1)/2,SW,(SZ1-Z0-NT*TD)/2,0,LY)); SV.push({g:new T.BoxGeometry(2*SW,LY,SZ1-Z0-NT*TD), m:bwM(0,LY/2,(Z0+NT*TD+SZ1)/2,1), c:0xffffff});
    for(const sx of [-1,1]){ const sh=new T.Shape(); sh.moveTo(-Z0,0); sh.lineTo(-Z0-NT*TD,0); sh.lineTo(-Z0-NT*TD,LY+34); sh.lineTo(-Z0,34); sh.lineTo(-Z0,0);
      const g=new T.ExtrudeGeometry(sh,{depth:14, bevelEnabled:false}); g.rotateY(Math.PI/2); g.translate(sx>0 ? TW : -TW-14, 0, 0); VD.push({g, m:new T.Matrix4(), c:0xffffff});
      VD.push({g:new T.BoxGeometry(24,54,24), m:bwM(sx*(TW+7),27,Z0-6,1), c:0xffffff}); rs(R, ibox(sx*(TW+7),Z0-6,12,12,0,54)); }
    // the landing's parapet, either side of the head of the stair
    for(const sx of [-1,1]){ const x0=TW+14, x1=SW; rs(R, ibox(sx*(x0+x1)/2, Z0+NT*TD+3, (x1-x0)/2, 3, 0, LY+30)); VD.push({g:new T.BoxGeometry(x1-x0,30,8), m:bwM(sx*(x0+x1)/2, LY+15, Z0+NT*TD+3,1), c:0xffffff}); }
    G.add(mgMarble(VD,'verde','mgVerde')); G.add(mgMarble(SV,'silv','mgSilv'));
    // windows on the sea, either side of the doors; the door itself, open
    const vt=viewTex('mg',{arch:true}); for(const wx of [-150,-75,75,150]) pic(G, 40, 88, vt, wx, 70, 0.8, 0, true);
    pic(G, 36, 66, doorTex('mg','#eee4cc'), 0, 33, 0.8, 0, true);
    // the desk along the left wall, its pigeonholes; armchairs and sofas between the columns and the walls; palms; lamp standards
    F.push({g:new T.BoxGeometry(24,28,100), m:bwM(-188,14,190,1), c:0x5a2e1a}); rs(R, ibox(-188,190,13,51,0,31));
    pic(G, 96, 50, tex('inpigeon',256,128,(g,w,h)=>{ g.fillStyle='#5a3218'; g.fillRect(0,0,w,h); g.fillStyle='#2a1408'; for(let y=0;y<4;y++) for(let x=0;x<10;x++) g.fillRect(6+x*25,6+y*30,19,24); g.fillStyle='#f6eee0'; for(let k=0;k<14;k++){ const x=(k*37)%10, y=(k*3)%4; g.fillRect(9+x*25,14+y*30,12,8); } }, {clamp:true}), -219, 82, 190, Math.PI/2);
    const VT=[{g:new T.BoxGeometry(28,3,104), m:bwM(-188,29.5,190,1), c:0xffffff}]; G.add(mgMarble(VT,'deskt','mgVerde'));
    const chair=(x,z,r,c)=>{ F.push({g:new T.BoxGeometry(24,14,22), m:bwM(x,7,z,1,1,1,0,r,0), c}, {g:new T.BoxGeometry(24,22,5), m:bwM(x-Math.sin(r)*9,18,z-Math.cos(r)*9,1,1,1,0,r,0), c}); rs(R, ibox(x,z,12,12,0,16)); };
    for(const [x,z,r] of [[180,90,-Math.PI/2],[180,150,-Math.PI/2],[180,250,-Math.PI/2],[40,60,Math.PI],[-40,60,Math.PI],[150,300,Math.PI]]) chair(x,z,r,0x2f5a46);
    F.push({g:new T.BoxGeometry(26,12,70), m:bwM(203,6,200,1), c:0x2f5a46}, {g:new T.BoxGeometry(6,20,70), m:bwM(215,20,200,1), c:0x2f5a46}); rs(R, ibox(205,200,15,36,0,14));
    for(const [px,pz] of [[-200,24],[200,24],[-196,316],[196,316],[-105,352],[105,352]]){ F.push({g:new T.CylinderGeometry(10,8,20,12), m:bwM(px,10,pz,1), c:0xc8704a}); for(let k=0;k<7;k++){ const q=k*0.9; F.push({g:new T.ConeGeometry(4,34,4), m:bwM(px+Math.sin(q)*10,36,pz+Math.cos(q)*10,1,1,1,Math.cos(q)*0.9,0,-Math.sin(q)*0.9), c:0x2f7a4a}); } rs(R, ibox(px,pz,10,10,0,20)); }
    R.lamps=[]; for(const [lx,lz] of [[0,105],[0,175],[0,245]]){ F.push({g:new T.CylinderGeometry(0.8,0.8,24,5), m:bwM(lx,LH-12,lz,1), c:0xc89030}, {g:new T.CylinderGeometry(9,6,12,10), m:bwM(lx,LH-30,lz,1), c:0xc89030}); R.lamps.push(glow(G, lx, LH-36, lz, 70, 0.4)); }
    R.lamps.push(glow(G, 0, SH-40, (SZ0+SZ1)/2, 140, 0.35));
    // who is about: a few guests in the chairs, a pair on the landing, the bellhop with a trunk (in 1929: fewer, and a newspaper)
    if(!y29){ figs.push(folkAt(folk(31,false,{woman:true}), 180, 2, 90, -Math.PI/2, 'sit', 14), folkAt(folk(32,false,{woman:false}), 180, 2, 150, -Math.PI/2, 'sit', 14),
        folkAt(folk(33,false,{woman:true}), 40, 2, 60, Math.PI, 'sit', 14), folkAt(folk(34,false,{woman:false}), 200, 2, 188, -Math.PI/2, 'sit', 14), folkAt(folk(35,false,{woman:true}), 200, 2, 212, -Math.PI/2, 'sit', 14),
        folkAt(folk(36,false,{woman:true}), -40, LY, 502, Math.PI), folkAt(folk(37,false,{woman:false}), -24, LY, 502, Math.PI), folkAt(folk(38,false,{woman:false}), 60, 0, 120, 0.4));
      figs.push(folkAt(makeFolk({ top:0xc8203a, bot:0x141016, shoe:0x141016, skin:0x8a5a3e, body:[ pt(SPH(5,4), bwM(-1.4,28,3.1,0.4), 0xe6a83a), pt(SPH(5,4), bwM(1.4,28,3.1,0.4), 0xe6a83a) ],
        head:[ pt(CYL(2.6,2.6,2.6,12), bwM(0.8,7.8,0.4,1,1,1,0,0,-0.2), 0xc8203a), pt(CYL(2.7,2.7,0.5,12), bwM(0.9,9.1,0.4,1,1,1,0,0,-0.2), 0xe6a83a) ] }), -70, 0, 44, 0.6));
      F.push({g:new T.BoxGeometry(30,4,18), m:bwM(-46,10,52,1), c:0xc89030}, {g:new T.BoxGeometry(24,18,15), m:bwM(-46,21,52,1), c:0x6a4a2a}); rs(R, ibox(-46,52,15,9,0,30)); }
    else { figs.push(folkAt(folk(41,false,{woman:false, top:0x3a3440}), 180, 2, 150, -Math.PI/2, 'play', 14), folkAt(folk(42,false,{woman:true, top:0x4a3a4a}), 40, 2, 60, Math.PI, 'sit', 14));
      F.push({g:new T.BoxGeometry(20,14,0.6), m:bwM(166,36,150,1,1,1,0,Math.PI/2,0), c:0xf0ece0});
      F.push({g:new T.BoxGeometry(24,18,15), m:bwM(-150,9,40,1), c:0x6a4a2a}, {g:new T.BoxGeometry(22,14,13), m:bwM(-150,25,40,1), c:0x4a3a2a}); rs(R, ibox(-150,40,13,9,0,32)); }
    G.add(things(F,'mgfurn')); if(figs.length) G.add(inBake(figs,'mgfolk'));
    // the desk clerk: a dark coat, a wing collar, a centre parting
    const cl=makeFolk({ top:0x2a2a34, bot:0x3a3440, shoe:0x141016, body:[ pt(BOX(3,6,0.6), bwM(0,28.4,2.5,1), 0xf6eee0), pt(BOX(1.8,1,0.7), bwM(0,31,2.9,1), 0x2c3a6b) ], head:[ pt(SPH(10,6), bwM(0,5.6,-0.4, 3.85,2.7,3.9), 0x2e2018) ] });
    const cx=-207, cz=190, chd=Math.PI/2; cl.root.position.set(cx,0,cz); cl.root.rotation.y=chd; G.add(cl.root);
    R.npcs=[{ id:'clerk', fig:cl, x:cx+R.ox, y:0, z:cz+R.oz, hd:chd, r:110, lines:()=>y29 ? [
        ['npc','Welcome to the Marigold. ...Oh. Birds.'],['npc','Half the rooms are empty since Thursday. The gentlemen are checking out early.'],
        ['me', me().gull ? 'Still a classy joint, pal.' : 'Nice and quiet, anyhow.'],['npc','The marble is paid for, at least. That much is ours.'],['mate','He’s takin’ it hard.'] ] : [
        ['npc','Good afternoon, and welcome to the Marigold. Have you a reservation?'],['npc','...Birds. On my marble.'],
        ['me', me().gull ? 'Nice floor, pal. Real classy.' : 'We’re just here for the stairs.'],
        ['npc','Verde antique, every column. The dark green, all the way from the quarry.'],['npc','And look at the floor: every other tile turned a quarter, so the veins run crossways.'],
        ['npc','Kindly keep off the stair. The stair is for guests.'],['mate','We’re guests. We’re in the lobby, ain’t we?'] ] }];
    R.ents=[{x:R.ox, y:0, z:R.oz+44, hd:0}];
    R.exits=[{x:R.ox, y:0, z:R.oz+10, r:22, h:60, dir:Math.PI, to:()=>{ const d=R.doors[0]; return [d.x, d.z+34, 0]; }}];
    R.stairAt=rp(R,0,60,420);
  };
  MGR.tick=function(R,dt){ if(R.lamps) for(const l of R.lamps) l.material.opacity=0.25+0.3*W.night; };
  MGR.band=()=>0.12;
  MGR.doorsMake=function(R){ R.doors=[]; if(NOW()) return;
    const Y=MAP.TOWN_Y, x=MG.x, F=[];
    // (the way in: the arcade over the boards is cleared above the ground at the doors, as at the Sultana)
    for(let z=-46; z<=-8; z+=6) for(let xx=x-12; xx<=x+12; xx+=6){ const i=Math.floor((xx-HF.X0)/HF.C), j=Math.floor((z-HF.Z0)/HF.C); if(i>=0 && j>=0 && i<HF.nx && j<HF.nz) HF.h[j*HF.nx+i]=0; }
    F.push({g:new T.BoxGeometry(24,64,2), m:bwM(x,Y+32,-60,1), c:0xe6a83a}, {g:new T.BoxGeometry(19,58,2), m:bwM(x,Y+29,-59.4,1), c:0x2f5a46});
    W.noHF=true; add(things(F,'mgdoor')); W.noHF=false;
    R.doors=[{x, z:-44, y:Y, hd:0, r:14, h:70, ent:0, hint:()=>'The Marigold’s doors, under the arcade. Walk in.'}];
    R.mx=-3600; R.mz=-200; };
  SIGHTS_1927.push({id:'inmarigold', inside:1, name:'The Marigold’s Marble', at:()=>MGR.stairAt, r:180, note:'Columns of dark green verde antique, lighter marble on the walls, and a broad stair, severe in line but richly massive. On every other floor tile the grain runs the other way.'});
