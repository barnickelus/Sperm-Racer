
  // ---------- BUILDINGS: one merge with colour and a window style per part (0 none, 1 sash, 2 arched, 3 shop front, 4 porthole) ----------
  function mergeW(parts){
    let n=0; for(const p of parts){ if(p.g.index) p.g=p.g.toNonIndexed(); n+=p.g.attributes.position.count; }
    const P=new Float32Array(n*3), N=new Float32Array(n*3), UV=new Float32Array(n*2), C=new Float32Array(n*3), WI=new Float32Array(n); let o=0;
    for(const p of parts){ const g=p.g; if(p.m) g.applyMatrix4(p.m); const a=g.attributes, cnt=a.position.count;
      P.set(a.position.array,o*3); N.set(a.normal.array,o*3); if(a.uv) UV.set(a.uv.array,o*2);
      const c=bwLin(p.c==null?0xffffff:p.c); for(let q=0;q<cnt;q++){ C[(o+q)*3]=c.r; C[(o+q)*3+1]=c.g; C[(o+q)*3+2]=c.b; WI[o+q]=p.w||0; }
      o+=cnt; g.dispose(); }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(P,3)); g.setAttribute('normal',new T.BufferAttribute(N,3)); g.setAttribute('uv',new T.BufferAttribute(UV,2));
    g.setAttribute('color',new T.BufferAttribute(C,3)); g.setAttribute('aWin',new T.BufferAttribute(WI,1)); g.computeBoundingSphere(); return g;
  }
  // the windows, drawn on any upright face by its world position: a storey every 70 units over the town's ground; lit at night
  // (styles 5 to 7 are today's: 5 a curtain wall of glass, its panes lit at random by night; 6 a parking garage's open decks;
  //  7 a band of coloured lights, its own colour by day and lit and chasing by night, on every face)
  const WIN={ key:'win', uniforms:HRS, vdecl:'attribute float aWin; varying float vWin;\n', vtx:'vWin=aWin;', fdecl:HRS_GLSL+'varying float vWin; float acwGlow=0.0; float acwH=0.0; float acwWall=1.0; vec3 acwGC=vec3(0.0);\n',
    frag:`{ vec3 N=normalize(vSN); vec3 c=diffuseColor.rgb, c0=c;
      if(vWin>6.5 && vWin<7.5){ float ch=0.62+0.38*sin((vSW.x+vSW.z)*0.03-uT*2.5); acwGC=c*mix(2.2,3.4,ch); acwGlow=smoothstep(0.2,0.7,uNight); }
      else if(vWin>7.5 && abs(N.y)<0.35){   // dead glass, on a casino that shut: dull panes, a few gone, nothing lit at night
        float u=(abs(N.x)>0.5) ? vSW.z : vSW.x, v=vSW.y-(${MAP.TOWN_Y.toFixed(1)}), CW=24.0, FL=35.0, gx=fract(u/CW), gy=fract(v/FL);
        float pane=bwH(vec2(floor(u/CW), floor(v/FL))+floor(vSW.xz/900.0)*3.1);
        vec3 g=c*mix(0.6,0.86,pane); g=mix(g, c*0.95, (1.0-smoothstep(0.2,0.26,gy))*0.6); g=mix(g, vec3(0.05,0.05,0.06), step(0.93,pane));
        c=mix(g, g*0.55, bwLine(min(gx,1.0-gx)*CW,0.6)*bwRange(u+v)); c=mix(c, c*0.4, uNight*0.6); acwWall=0.0; }
      else if(vWin>4.5 && abs(N.y)<0.35){
        float u=(abs(N.x)>0.5) ? vSW.z : vSW.x, v=vSW.y-(${MAP.TOWN_Y.toFixed(1)});
        if(vWin<5.5){ float CW=24.0, FL=35.0, gx=fract(u/CW), gy=fract(v/FL);
          // curtain-wall glass: a pale panel band at every floor, mullions, each pane catching the sky a little differently;
          // far off it settles to the average (no shimmer), and at night the offices light up floor by floor
          float fw=clamp(max(fwidth(u/CW), fwidth(v/FL)),0.0,1.0), near=1.0-smoothstep(0.22,0.6,fw), w=max(fwidth(v/FL),0.002);
          float pane=bwH(vec2(floor(u/CW), floor(v/FL))+floor(vSW.xz/900.0)*3.1);
          vec3 g=c*mix(0.84,1.16,smoothstep(0.0,2400.0,v))*mix(1.0, 0.86+0.28*pane, near);
          float band=fract((u*0.55+v)/620.0); g+=vec3(0.15,0.16,0.18)*smoothstep(0.0,0.06,band)*(1.0-smoothstep(0.12,0.24,band));   // (a slant of the sky)
          g=mix(g, g*0.16+vec3(0.01,0.014,0.035), uNight);
          vec3 spc=mix(c, vec3(0.82,0.82,0.8), 0.5)*mix(1.0,0.22,uNight);
          float sp=1.0-smoothstep(0.26-w,0.26+w,gy);
          vec3 gl=mix(mix(g,spc,0.26), mix(g,spc,sp), near);
          float mu=bwLine(min(gx,1.0-gx)*CW,0.6)*near*(1.0-sp);
          c=mix(gl, gl*0.5, mu); acwWall=0.0;
          float bay=bwH(vec2(floor(u/(CW*3.0)), floor(v/FL))+floor(vSW.xz/900.0)*1.7), lit=step(bay,0.06+0.5*acwHrs.x)*(0.7+0.3*step(0.25,pane));   // (g_hours.js: fewer as the night goes on)
         
          acwH=pane; vec3 wc=mix(vec3(1.0,0.86,0.62), vec3(0.84,0.92,1.0), step(0.62, bwH(vec2(floor(v/FL), floor(u/(CW*3.0))*0.37+floor(vSW.x/900.0)))));
          acwGC=mix(vec3(1.0,0.9,0.72)*1.5, wc*mix(1.3,1.9,pane), near);
          acwGlow=mix(0.05+0.33*acwHrs.x, lit*(1.0-sp)*(1.0-mu), near)*smoothstep(0.25,0.8,uNight); }
        else { float fy=fract(v/46.0), op=step(0.38,fy)*step(fy,0.86);
          c=mix(c, vec3(0.045,0.042,0.05), op); acwWall=1.0-op; c=mix(c, BW_INK, max(bwLine((fy-0.38)*46.0,0.5),bwLine((fy-0.86)*46.0,0.5))*0.6*bwRange(u+v));
          acwGC=vec3(1.5,1.25,0.7); acwGlow=op*smoothstep(0.3,0.8,uNight)*0.3; }
      }
      else if(vWin>0.5 && abs(N.y)<0.35){
        float u=(abs(N.x)>0.5) ? vSW.z : vSW.x, v=vSW.y-(${MAP.TOWN_Y.toFixed(1)});
        float st=floor(vWin+0.5), CW=st>2.5 && st<3.5 ? 70.0 : st>3.5 ? 40.0 : 36.0, sto=floor(v/70.0), fy=fract(v/70.0), cx=floor(u/CW), fx=fract(u/CW);
        float wx=0.27, y0=0.26, y1=0.8;
        if(st>2.5 && st<3.5){ if(sto<0.5){ wx=0.43; y0=0.08; y1=0.78; } }
        if(st>1.5 && st<2.5){ wx=0.25; y0=0.18; y1=0.84; }
        float inW=step(abs(fx-0.5),wx)*step(y0,fy)*step(fy,y1);
        if(st>1.5 && st<2.5){ float ar=length(vec2((fx-0.5)/wx, (fy-(y1-0.16))/0.16)); inW*=step(fy,y1-0.16)+step(y1-0.16,fy)*step(ar,1.0); }
        if(st>3.5){ inW=step(length(vec2((fx-0.5)*CW, (fy-0.55)*70.0)),9.0); }
        acwH=bwH(vec2(cx, sto)+floor(vSW.xz/900.0)*7.31);
        vec3 glass=mix(mix(${bwG3(0x3a4a78)}, ${bwG3(0x6a8ab8)}, step(0.6,acwH)), ${bwG3(0x1a1838)}, uNight);
        float shade=step(fy, y1-(y1-y0)*mix(0.15,0.6,bwH(vec2(cx+3.0,sto))))*step(0.25,bwH(vec2(cx,sto+9.0)));
        glass=mix(glass, mix(${bwG3(0xe8d8b0)}, ${bwG3(0x584a68)}, uNight), (1.0-shade)*0.85*inW*step(st,2.5));
        float shop=step(2.5,st)*step(st,3.5)*step(sto,0.5), bay=acwBay(u), wq=bwH(vec2(cx+11.0,sto+5.0)+floor(vSW.xz/900.0)*3.7);   // (who has light, and what light, by the hour: g_hours.js)
        float lit=mix(acwLitWin(acwH,vec2(cx,sto)), smoothstep(0.2,0.7,uNight), shop);
        c=mix(c, glass, inW); acwWall=1.0-inW;
        `+NEAR_WINDOW+`
        // the frame round each window, the sill under it, the storey's line
        float fr=max(bwLine((abs(fx-0.5)-wx)*CW,0.7)*step(y0-0.02,fy)*step(fy,y1+0.02), max(bwLine((fy-y0)*70.0,0.7),bwLine((fy-y1)*70.0,0.6))*step(abs(fx-0.5),wx+0.02));
        if(st>3.5) fr=bwLine(length(vec2((fx-0.5)*CW, (fy-0.55)*70.0))-9.0,0.8);
        c=mix(c, c*1.18+0.05, bwLine((fy-y0+0.035)*70.0,1.5)*step(abs(fx-0.5),wx+0.06)*step(st,2.5));
        c=mix(c, BW_INK, fr*0.75*bwRange(u+v));
        if(st<2.5 && sto>0.5) c*=1.0-0.18*bwLine(fy*70.0-1.0,1.0);
        acwGlow=inW*lit; acwGC=mix(acwWinCol(acwH,wq), vec3(1.0,0.68,0.32)*mix(1.25,1.9,fract(bay*3.3)), shop);
        if(shop<0.5){ float fyl=(fy-y0)/(y1-y0); acwGC*=mix(0.72,1.14,smoothstep(0.1,0.9,fyl)); acwGC=mix(acwGC, acwGC*vec3(0.62,0.5,0.4), (1.0-shade)*step(st,2.5));   // (brighter toward the ceiling; through a drawn blind, dimmer and browner)
          if(lit>0.0 && wq>0.36 && wq<0.44 && st<2.5){ vec2 b=vec2((fx-0.5)*CW-sin(uT*0.21+acwH*40.0)*9.0, (fy-y0)*70.0-17.0); float fg=max(step(length(b*vec2(1.0,0.86)),3.1), step(length((b-vec2(0.0,-10.5))*vec2(1.0,0.62)),5.6)); acwGC*=1.0-0.72*fg*(1.0-smoothstep(0.35,0.9,fwidth(u))); } }   // (somebody going about in there)
        `+NEAR_SHOP+`
        if(shop>0.5){ float sy=(fy-y0)*70.0, dn=acwShut(bay,sy,49.0)*inW; if(dn>0.5){ c=acwShutCol(bay,(fx-0.5)*70.0,sy); acwGlow*=0.0; } }
      }
      if(N.y>0.9 && vWin<8.5){ float fw=max(fwidth(vSW.x),fwidth(vSW.z)), rh=fract(sin(floor(vSW.y+0.5)*12.9898)*43758.5453);   // (its roof, where it has no slab of its own: g_near.js)
        `+ROOF_FIELD('vSW.xz','rh','9.0')+` c=mix(q, c, 0.3); }
      `+NEAR_WALL+`
      diffuseColor.rgb=c; }`,
    post:`diffuseColor.rgb=mix(diffuseColor.rgb, acwGC, acwGlow);` };
  function winMesh(parts, o){ o=o||{}; const g=mergeW(parts); hfDrawn(g);
    const m=new T.Mesh(g, mat(Object.assign({vc:true}, winNow()))); m.name=o.name||'acw-bld';
    m.add(new T.Mesh(hanaHullGeo(g), inkMat({inkW:o.inkW||1.2, ink:0.0022, inkMax:6}))); add(m); return m; }
  // the parts: boxes, drums, domes, onions, mansards, pyramids (dimensions in world units, base at y)
  // (a post thinner than the shade map's squares, a lamp standard, a fence post, a veranda's column, goes into the ground as a
  //  pole: a bird can still stand on it, but the buildings' shade leaves it out. The map's squares are 10 units, so a post 3 wide
  //  was shading as a block 10 wide, a broad stepped band across the ground and up the wall next to it: g_sun.js)
  const P_={
    box:(L,x0,x1,y0,y1,z0,z1,c,w)=>{ L.push({g:new T.BoxGeometry(x1-x0,y1-y0,z1-z0), m:bwM((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,1), c, w}); hfPart(x0,x1,y0,y1,z0,z1,(Math.abs(x1-x0)<8 && Math.abs(z1-z0)<8)?4:1, Math.abs(x1-x0)>=8 && Math.abs(z1-z0)>=8); },
    cyl:(L,x,y,z,r,h,c,w,seg,r2)=>{ L.push({g:new T.CylinderGeometry(r2==null?r:r2,r,h,seg||16), m:bwM(x,y+h/2,z,1), c, w}); hfDisc(x,z,r,y+h,r<4?4:1,r>=6,y); },
    dome:(L,x,y,z,r,sy,c)=>{ L.push({g:new T.SphereGeometry(r,20,10,0,Math.PI*2,0,Math.PI/2), m:bwM(x,y,z,1,sy||1,1), c}); hfDisc(x,z,r*0.7,y+r*(sy||1)*0.8,1,true,y); },
    onion:(L,x,y,z,r,h,c)=>{ const p=[]; for(let i=0;i<=18;i++){ const t=i/18, rr=Math.sin(Math.PI*Math.min(1,t*1.16))*(1-0.5*t)+0.03*(1-t); p.push(new T.Vector2(Math.max(0.002,rr)*r*1.25, t*h)); }
      L.push({g:new T.LatheGeometry(p,18), m:bwM(x,y,z,1), c}); hfDisc(x,z,r*0.8,y+h*0.6,1,true,y); },
    pyr:(L,x,y,z,w,d,h,c,top)=>{ const g=new T.CylinderGeometry((top||0)*0.7071,0.7071,1,4,1); g.rotateY(Math.PI/4); L.push({g, m:bwM(x,y+h/2,z,w,h,d), c}); hfPart(x-w/2,x+w/2,y,y+h*0.5,z-d/2,z+d/2,1,true); },
    gable:(L,x,y,z,w,d,h,c,ry)=>{ L.push({g:bwGeo('gable'), m:bwM(x,y,z,w,h,d,0,ry||0,0), c}); hfPart(x-w/2,x+w/2,y,y+h*0.6,z-d/2,z+d/2,1,true); },
    sph:(L,x,y,z,r,c)=>L.push({g:new T.SphereGeometry(r,10,8), m:bwM(x,y,z,1), c}),
    spire:(L,x,y,z,r,h,c)=>L.push({g:new T.ConeGeometry(r,h,10), m:bwM(x,y+h/2,z,1), c}) };
  // a storey count to a height over the town's ground
  const ST=n=>MAP.TOWN_Y+n*70;

  // ---------- the six great hotels along the boards (every name the game's own) ----------
  const HOTELS=[];
  function hotelSultana(x){   // a Moorish palace: buff and terracotta, arched windows, a gold onion dome and four minarets
    const L=[], z0=-520, z1=-60, w=620, Y=MAP.TOWN_Y, B=0xe8c89a, TR=0xc4704a, CR=BW.CREAM, D=0xe6a83a;
    P_.box(L,x-w/2,x+w/2,Y,ST(9),z0,z1,B,2);
    P_.box(L,x-w/2-10,x+w/2+10,ST(9),ST(9)+16,z0-10,z1+10,CR,0);
    P_.box(L,x-180,x+180,ST(9)+16,ST(12),z0+60,z1-60,B,2);
    P_.box(L,x-190,x+190,ST(12),ST(12)+14,z0+50,z1-50,TR,0);
    P_.cyl(L,x,ST(12)+14,(z0+z1)/2,120,70,CR,0,24);
    P_.onion(L,x,ST(12)+84,(z0+z1)/2,120,300,D);
    P_.spire(L,x,ST(12)+380,(z0+z1)/2,10,70,0x2f9a92);
    for(const [mx,mz] of [[x-w/2,z1],[x+w/2,z1],[x-w/2,z0],[x+w/2,z0]]){ P_.cyl(L,mx,Y,mz,32,ST(11)-Y,TR,4,12); P_.box(L,mx-40,mx+40,ST(11),ST(11)+10,mz-40,mz+40,CR,0); P_.onion(L,mx,ST(11)+10,mz,34,110,D); }
    for(let i=-3;i<=3;i++) P_.box(L,x+i*82-30,x+i*82+30,Y,Y+120,z1,z1+40,TR,0);   // (the arcade on the boards)
    P_.box(L,x-w/2,x+w/2,Y+120,Y+134,z1-4,z1+46,CR,0);
    winMesh(L,{name:'acw-sultana'}); HOTELS.push({x0:x-w/2-40,x1:x+w/2+40, id:'sultana', name:'HOTEL SULTANA', top:ST(12)+450, cx:x, cz:(z0+z1)/2}); }
  function hotelMarigold(x){  // twin domes over a long cream Spanish block, red tile roofs, a tall chimney
    const L=[], z0=-500, z1=-60, w=760, Y=MAP.TOWN_Y, B=BW.CREAM, R=0xc8553a, D=0xd8dcc8;
    P_.box(L,x-w/2,x+w/2,Y,ST(7),z0,z1,B,1);
    for(const sx of [-1,1]){ const cx=x+sx*230; P_.box(L,cx-110,cx+110,ST(7),ST(9),z0+60,z1-40,B,2); P_.box(L,cx-120,cx+120,ST(9),ST(9)+12,z0+50,z1-30,R,0);
      P_.cyl(L,cx,ST(9)+12,(z0+z1)/2+10,90,40,B,0,24); P_.dome(L,cx,ST(9)+52,(z0+z1)/2+10,92,1.05,D); P_.cyl(L,cx,ST(9)+142,(z0+z1)/2+10,16,40,B,0,10); P_.dome(L,cx,ST(9)+182,(z0+z1)/2+10,18,1.3,R); }
    P_.gable(L,x,ST(7),(z0+z1)/2,220,z1-z0-20,90,R,0);
    P_.box(L,x-30,x+30,ST(7),ST(12),z0+40,z0+110,0xb5634a,0); P_.box(L,x-38,x+38,ST(12),ST(12)+14,z0+32,z0+118,B,0);
    for(let i=-4;i<=4;i++) P_.box(L,x+i*84-6,x+i*84+6,Y,Y+110,z1,z1+46,B,0);
    P_.box(L,x-w/2+20,x+w/2-20,Y+110,Y+122,z1-2,z1+52,R,0);
    winMesh(L,{name:'acw-marigold'}); HOTELS.push({x0:x-w/2-40,x1:x+w/2+40, id:'marigold', name:'THE MARIGOLD', top:ST(9)+220, cx:x, cz:(z0+z1)/2}); }
  function hotelGull(x){      // a tall brick slab under a copper mansard and a lit sign on the roof
    const L=[], z0=-470, z1=-60, w=380, Y=MAP.TOWN_Y, B=0xb5634a, CR=BW.CREAM, CU=0x6aa890;
    P_.box(L,x-w/2,x+w/2,Y,ST(2),z0,z1,CR,3); P_.box(L,x-w/2,x+w/2,ST(2),ST(15),z0+20,z1-20,B,1);
    for(const sx of [-1,1]) P_.box(L,x+sx*(w/2-30)-30,x+sx*(w/2-30)+30,ST(2),ST(15),z1-26,z1-8,CR,0);
    P_.box(L,x-w/2-8,x+w/2+8,ST(15),ST(15)+14,z0+10,z1-10,CR,0);
    P_.pyr(L,x,ST(15)+14,(z0+z1)/2,w-10,z1-z0-50,120,CU,0.6);
    P_.box(L,x-140,x+140,ST(15)+134,ST(15)+140,z0+100,z1-100,CU,0);
    winMesh(L,{name:'acw-gull'}); HOTELS.push({x0:x-w/2-40,x1:x+w/2+40, id:'gull', name:'HOTEL GOLDEN GULL', top:ST(15)+300, cx:x, cz:(z0+z1)/2});
    roofSign(x, ST(15)+60, (z0+z1)/2+40, 340, 110, 'GOLDEN GULL', {font:'Monoton', bg:'#203a6b', fg:'#f0c050', inner:'#f0c050'}); }
  function hotelPelican(x){   // a wedding cake of setbacks in cream and mint, a spire on top
    const L=[], z0=-500, z1=-60, Y=MAP.TOWN_Y, B=0xf0dcc0, M=0x9fd8bc, CR=0xf6eee0;
    const tiers=[[520,0,6],[380,6,12],[260,12,17],[150,17,20]]; let zz=0;
    for(const [w,a,b] of tiers){ const zc=(z0+z1)/2-zz*0.4; P_.box(L,x-w/2,x+w/2,ST(a),ST(b),zc-(z1-z0)/2+zz,zc+(z1-z0)/2-zz,B,a===0?3:1);
      P_.box(L,x-w/2-6,x+w/2+6,ST(b),ST(b)+10,zc-(z1-z0)/2+zz-6,zc+(z1-z0)/2-zz+6,M,0); zz+=60; }
    P_.spire(L,x,ST(20)+10,(z0+z1)/2-72,26,200,M); P_.sph(L,x,ST(20)+220,(z0+z1)/2-72,9,BW.GOLD);
    winMesh(L,{name:'acw-pelican'}); HOTELS.push({x0:x-300,x1:x+300, id:'pelican', name:'HOTEL PELICAN', top:ST(20)+230, cx:x, cz:(z0+z1)/2});
    roofSign(x, ST(6)+40, z1-100, 300, 80, 'HOTEL PELICAN', {bg:'#f3e3c0', fg:'#1d5f63', inner:'#2f9a92'}); }
  function hotelCormorant(x){ // a long brick hotel with white porches, gables and dormers
    const L=[], z0=-460, z1=-70, w=940, Y=MAP.TOWN_Y, B=0xa85a48, CR=BW.WHITE, R=0x5a4a6a;
    P_.box(L,x-w/2,x+w/2,Y,ST(6),z0,z1,B,1);
    for(let i=0;i<5;i++){ const gx=x-w/2+94+i*188; P_.gable(L,gx,ST(6),z1-60,150,120,110,R,0); P_.gable(L,gx,ST(6),z0+60,150,120,110,R,0); }
    P_.box(L,x-w/2,x+w/2,ST(6),ST(6)+50,z0+40,z1-40,R,0);
    for(let k=0;k<3;k++){ const yy=Y+k*70; P_.box(L,x-w/2+10,x+w/2-10,yy+62,yy+68,z1,z1+50,CR,0); for(let i=0;i<=12;i++) P_.box(L,x-w/2+14+i*(w-28)/12-3,x-w/2+14+i*(w-28)/12+3,yy,yy+62,z1+44,z1+50,CR,0); }
    winMesh(L,{name:'acw-cormorant'}); HOTELS.push({x0:x-w/2-40,x1:x+w/2+40, id:'cormorant', name:'HOTEL CORMORANT', top:ST(6)+120, cx:x, cz:(z0+z1)/2});
    roofSign(x, ST(6)+70, z1-80, 380, 90, 'HOTEL CORMORANT', {bg:'#f3e3c0', fg:'#a3301f'}); }
  function hotelTide(x){      // red brick with white trim and a white cupola
    const L=[], z0=-480, z1=-60, w=520, Y=MAP.TOWN_Y, B=0xb0584a, CR=BW.WHITE;
    P_.box(L,x-w/2,x+w/2,Y,ST(10),z0,z1,B,1); P_.box(L,x-w/2-8,x+w/2+8,ST(10),ST(10)+16,z0-8,z1+8,CR,0);
    P_.box(L,x-w/2,x+w/2,Y,Y+70,z1,z1+10,CR,3);
    P_.box(L,x-70,x+70,ST(10)+16,ST(10)+90,(z0+z1)/2-70,(z0+z1)/2+70,CR,4); P_.dome(L,x,ST(10)+90,(z0+z1)/2,80,1.2,0x2f9a92); P_.spire(L,x,ST(10)+186,(z0+z1)/2,6,60,BW.GOLD);
    winMesh(L,{name:'acw-tide'}); HOTELS.push({x0:x-w/2-40,x1:x+w/2+40, id:'tide', name:'THE TIDEWATER', top:ST(10)+250, cx:x, cz:(z0+z1)/2});
    roofSign(x, ST(10)+30, z1+30, 260, 60, 'THE TIDEWATER', {bg:'#141016', fg:'#f3e3c0', inner:'#e6a83a'}); }
  function hotelVictorian(x, w, n, col, name){  // an older wooden hotel: porches all round, a turret with a witch's hat
    const L=[], z0=-360, z1=-70, Y=MAP.TOWN_Y, CR=BW.WHITE, R=PICK([0x5a4a6a,0x3d6a5a,0x8a3a3a]);
    P_.box(L,x-w/2,x+w/2,Y,ST(n),z0,z1,col,1); P_.pyr(L,x,ST(n),(z0+z1)/2,w+10,z1-z0+10,90,R,0.35);
    P_.cyl(L,x+w/2-30,Y,z1-10,44,ST(n+1)-Y,col,1,10); L.push({g:new T.ConeGeometry(52,120,10), m:bwM(x+w/2-30,ST(n+1)+60,z1-10,1), c:R});
    for(let k=0;k<2;k++){ const yy=Y+k*70; P_.box(L,x-w/2,x+w/2-60,yy+62,yy+68,z1,z1+46,CR,0); for(let i=0;i<=8;i++) P_.box(L,x-w/2+4+i*(w-70)/8-3,x-w/2+4+i*(w-70)/8+3,yy,yy+62,z1+40,z1+46,CR,0); }
    winMesh(L,{name:'acw-vic'}); HOTELS.push({x0:x-w/2-30,x1:x+w/2+30, id:'vic', name, top:ST(n)+90, cx:x, cz:(z0+z1)/2});
    if(name) roofSign(x, Y+150, z1+48, Math.min(w-80,300), 50, name, {bg:'#f3e3c0', fg:'#3a2a4a'}); }

  // ---------- signs: one atlas of 128 painted boards, each a plane batch instance picking its own slot ----------
  const SIGNS={ list:[], n:0, NS:128, over:0, miss:0 };   // (the sheet has NS places: see buildSigns for a town with more signs than that)
  function signSlot(text, o){ const k=text+'|'+JSON.stringify(o||{}); let i=SIGNS.list.findIndex(s=>s.k===k); if(i>=0) return i;
    SIGNS.list.push({k,text,o:o||{}}); return SIGNS.list.length-1; }
  const SIGN_ROWS=[];   // {x,y,z,w,h,ry,slot}
  function roofSign(x,y,z,w,h,text,o,dark){ const s=signSlot(text,o); SIGN_ROWS.push({x,y,z,w,h,ry:0,slot:s,bulbs:dark?0:1});   // (dark: its bulbs out, on a casino that shut)
    // its frame: two legs and a bar behind
    W.signFrames.push({x:x-w*0.4, y:y-h/2-40, z:z-8, s:5, sy:h+40, c:0x3a3440},{x:x+w*0.4, y:y-h/2-40, z:z-8, s:5, sy:h+40, c:0x3a3440}); hfPart(x-w/2,x+w/2,y-h/2,y+h/2,z-8,z+2,2); for(const s of [-1,1]) hfPart(x+s*w*0.4-2.5,x+s*w*0.4+2.5,y-h/2-40,y+h/2,z-9,z-7,2); }
  // a blade sign: a board standing out from a corner building over the sidewalk, its word reading down (BRD-014: blade signs on
  // the corner towers of the 1926 Boardwalk fronts; the town's corners had them as well). Its words are its trade, by year
  const BLADE_WORDS={ old:['HOTEL','ROOMS','DRUGS','LUNCH','BILLIARDS','CAFE','DANCING','BARBER','TAILOR','BAKERY','GARAGE','SHOES','JEWELER','FURS'],
    y87:['LIQUORS','HOTEL','MOTEL','DELI','PIZZA','BAR','CHECKS CASHED','DINER','SHOES','BAKERY'],
    now:['PIZZA','NAILS','LIQUORS','HOTEL','TATTOO','PHONES','DELI','BAR','LAUNDROMAT','CHECKS CASHED'] };
  const BLADE_COLS=[{bg:'#141016',fg:'#f0c050',font:'Anton'},{bg:'#a3301f',fg:'#f6eee0',font:'Anton'},{bg:'#f3e3c0',fg:'#2c3a6b',font:'Anton'},{bg:'#1d5f63',fg:'#f6eee0',font:'Anton'}];
  function bladeSign(x, w, x0, x1, zf, face, top){
    const Y=MAP.TOWN_Y, h=Math.abs(Math.sin(x*0.0371+zf*0.0213+5.1)*43758.5453)%1, corner=x<=x0+1 || x+w>=x1-1, len=Math.min(110, top-Y-120);
    if(len<60 || h>(corner?0.7:0.12)) return;
    const L=NOW() ? (Y87()?BLADE_WORDS.y87:BLADE_WORDS.now) : BLADE_WORDS.old, wi=Math.floor((Math.abs(Math.sin(x*0.0517+zf*0.031)*43758.5453)%1)*L.length), word=L[wi];
    const bx=(x+w>=x1-1 && !(x<=x0+1)) ? x+w-12 : x+12, bz=zf+face*14, yc=Y+122+len/2, slot=signSlot(word, BLADE_COLS[wi%BLADE_COLS.length]);
    for(const s of [-1,1]) SIGN_ROWS.push({x:bx+s*0.7, y:yc, z:bz, w:18, h:len, ry:s*Math.PI/2, slot, bulbs:NOW()?0:1, vert:1});
    W.signFrames.push({x:bx, y:yc+len/2+1, z:zf+face*15, s:2, sy:2, sz:30, c:0x3a3440}, {x:bx, y:yc-len/2-3, z:zf+face*15, s:2, sy:2, sz:30, c:0x3a3440});
    W.stats.blades=(W.stats.blades||0)+1; }
  function buildSigns(){
    const NS=SIGNS.NS, SW=512, SH=64;
    // (more signs than places: every set of words gets a place first, then the colours they come in, as many as fit, in the
    //  order they were hung; a sign whose colours did not fit wears its words in colours that did. Once, every sign past the
    //  64th wore the first one on the sheet: a row of taffy shops all called HOTEL CORMORANT)
    SIGNS.over=SIGNS.miss=0;
    if(SIGNS.list.length>NS){ const L0=SIGNS.list, first=new Map(); L0.forEach((s,i)=>{ if(!first.has(s.text)) first.set(s.text,i); });
      const words=[...first.values()], put=new Set(words.slice(0,NS));
      for(let i=0;i<L0.length && put.size<NS;i++) put.add(i);
      const order=[...put].sort((a,b)=>a-b), at=new Map(order.map((i,j)=>[i,j]));
      const to=L0.map((s,i)=>{ if(at.has(i)) return at.get(i); SIGNS.over++; const f=first.get(s.text); if(at.has(f)) return at.get(f); SIGNS.miss++; return 0; });
      for(const r of SIGN_ROWS) r.slot=to[r.slot]; if(W.hallSlot!=null) W.hallSlot=to[W.hallSlot];
      SIGNS.list=order.map(i=>L0[i]); }
    const atlas=tex('signs', SW*2, SH*NS/2, (g)=>{
      SIGNS.list.forEach((s,i)=>{ g.save(); g.translate((i%2)*SW, Math.floor(i/2)*SH); g.beginPath(); g.rect(0,0,SW,SH); g.clip(); signPaint(g, s.text, s.o, i, 1, false); g.restore(); });   // (a2_letters.js)
    }, {clamp:true});
    atlas.wrapS=atlas.wrapT=T.ClampToEdgeWrapping; atlas.generateMipmaps=true; atlas.minFilter=T.LinearMipmapLinearFilter;
    try{ atlas.anisotropy=Math.min(8, renderer.capabilities.getMaxAnisotropy()); }catch(_){}   // (a board seen slant from a bird's height would otherwise take a mip where its row runs into the next)
    const NR=(NS/2).toFixed(1);
    W.stats.signs=SIGNS.list.length; W.stats.signsOver=SIGNS.over;
    const inYd=s=>(W.yards||[]).some(YD=>s.x>YD[0]-30 && s.x<YD[1]+30 && s.z>YD[2]-2 && s.z<YD[3]+30);   // (a yard's signs go with its row, the blades on the corners too)
    const L0=SIGN_ROWS.filter(s=>!inYd(s)).map(s=>({x:s.x, y:s.y, z:s.z, s:s.w, sy:s.h, sz:1, ry:s.ry, c:0xffffff, slot:s.slot, bulbs:s.bulbs||0, vert:s.vert}));
    // (two batches: the boards that read across, and the blade signs that read down, their plane turned a quarter)
    for(const [g,L] of [[new T.PlaneGeometry(1,1), L0.filter(v=>!v.vert)], [new T.PlaneGeometry(1,1).rotateZ(-Math.PI/2), L0.filter(v=>v.vert)]]) if(L.length)
    batch(g, L, {key:TODAY() ? 'sign27' : 'sign', map:atlas, ink:false, cel:false, side:T.DoubleSide, attr:{aSlot:v=>v.slot, aBulb:v=>v.bulbs},
      vdecl:'attribute float aSlot; attribute float aBulb; varying float vSlot; varying float vBulb;\n', vtx:'vSlot=aSlot; vBulb=aBulb;', uniforms:HRS, fdecl:'uniform vec4 acwHrs; varying float vSlot; varying float vBulb;\n',
      frag:`{ float sl=floor(vSlot+0.5), col=mod(sl,2.0), row=floor(sl/2.0);   // (rounded: a varying arrives as 35.99999 as often as 36)
        vec2 uv=vec2((col+vUv.x)*0.5, 1.0-(row+1.0-vUv.y)/${NR});
        uv.y=clamp(uv.y, 1.0-(row+0.96)/${NR}, 1.0-(row+0.04)/${NR}); vec3 c=mapTexelToLinear(texture2D(map, uv, -0.5)).rgb; float n=smoothstep(0.3,0.8,uNight);
        float lon=max(step(0.5,vBulb), smoothstep(0.0,0.01,acwHrs.z-fract(sl*0.377+0.13)*0.985)); c*=mix(1.0, mix(0.3,1.35,lon), n);   // (most go off some time after the shops shut; what has bulbs round it stays on)
        `+(TODAY() ? WORN_SIGN() : '')+`
        // a border of bulbs that chase at night
        vec2 q=vUv; float e=min(min(q.x,1.0-q.x)*8.0, min(q.y,1.0-q.y)); float per=(q.y<0.08||q.y>0.92) ? q.x*40.0 : q.y*5.0+40.0;
        float bulb=vBulb*step(e,0.06)*(1.0-smoothstep(0.2,0.45,length(vec2(fract(per)-0.5, 0.0))));
        float on=step(0.5, fract(per*0.25-uT*2.0));
        c=mix(c, mix(${bwG3(0xf6eee0)}, ${bwG3(0xffd890)}*3.0*mix(0.6,1.0,on), n), bulb);
        if(!gl_FrontFacing) c=mix(${bwG3(0x4a3e52)}, ${bwG3(0x1c1626)}, n);   // (its back: the bare board, not its lettering backwards)
        diffuseColor.rgb=c; }`});
    batch(bwGeo('box'), W.signFrames.filter(s=>!inYd(s)), {key:'sframe'});
    nearSignsBuild();   // (the nearest of them painted again, larger: a2_letters.js)
  }

  // ---------- the town: shop rows along the boards, and the blocks behind, every one a box with windows and a roof ----------
  function buildTownBlocks(){
    const A=MAP, Y=A.TOWN_Y, bodies=[], flats=[], gables=[], awn=[], tanks=[], chims=[], hvac=[], now=NOW();
    // (today: the old brick between concrete and stucco, flat roofs with their machinery, garages, signs in the bright colours)
    const BR=now?[0xb5634a,0x9a5a4a,0xd8d4cc,0xc8c4bc,0xe8e4dc,0xa8b0b8]:[0xb5634a,0xa85a48,0xc07a5a,0x9a5a4a], ST_=now?[0xe8e0d0,0xf0ece4,0xd8d0c0,0xc0c4c8]:[0xe6c79a,0xf0dcc0,0xe8d0a8,0xd8c0a0],
      PA=now?[0xf0c8b8,0xb8e0d0,0xd0c8e8,0xa8c8e0,0xf8e0a0,0xf6f4ee,0xe8a8b8]:[0xf0b8a8,0xb8dcc4,0xc0b0d8,0x9eb0c8,0xf2d88a,0xe8a890];
    const SHOPS_M=Y87() ? SHOPS_87 : SHOPS_NOW, shopTexts=now?SHOPS_M.map(q=>q[0]):['SALT WATER TAFFY','FORTUNE TELLER','FROZEN CUSTARD','HOT FRANKFURTERS 5¢','AUCTION TODAY','PHOTOGRAPHS','BATHING SUITS FOR HIRE','PEANUTS • POPCORN','CANDY KITCHEN','SOUVENIRS','ORANGE JUICE 5¢','PALM READING','SHOOTING GALLERY','ROLLING CHAIRS','CIGARS','OYSTER BAR','LUNCHEONETTE','PENNY ARCADE','KEWPIE DOLLS','LEMONADE','SALT WATER BATHS','FUDGE','TEA ROOM','ICE CREAM SODAS','CAMERAS • FILM','BOOTBLACK','SAND ART','ART NEEDLEWORK','LINENS','ROASTED PEANUTS','CLAMS • CHOWDER','DOUGHNUTS'];
    const shopCols=now?SHOPS_M.map(q=>q[1]):[{bg:'#f3e3c0',fg:'#a3301f'},{bg:'#2c3a6b',fg:'#f3e3c0'},{bg:'#d6452f',fg:'#f6eee0'},{bg:'#1d5f63',fg:'#f0c050'},{bg:'#f6eee0',fg:'#2c3a6b'},{bg:'#e6a83a',fg:'#141016'}];
    let si=0, si2=0; W.fronts=[];   // (every front as it is laid out, for what stands before it: d10_avenues.js)
    // (lots: the row may have empty lots in it, later on. A building that is gone is still laid out, dice and all, and only left
    //  undrawn, so every other one stands where it stood; on the boards a shop stands empty instead, FOR LEASE behind a gate)
    // (2027: at the end of Ohio Avenue, beside the shut hotel, the shop on the corner has been pulled down: that is the way Ray takes them to his door)
    const RAY_LANE=[-1700,-1612];
    const empties=[], gates=[], vacant=(x,z)=>{ const h=Math.abs(Math.sin(x*0.01731+z*0.02417+0.5)*43758.5453)%1; return h<(TODAY()?0.24:Y87()?0.09:0); };
    const block=(x0,x1,z0,z1,face,nMin,nMax,pal,roofs,shops,lots)=>{   // a row of buildings along x, fronts facing face (+1 the sea side, -1 inland)
      let x=x0; while(x<x1-40){ let w=Math.min(x1-x, R1(90,200)); if(x1-x-w<60) w=x1-x; const n=RI(nMin,nMax), top=ST(n)+(rnd()<0.5?0:R1(8,24)), d=R1(z1-z0-80,z1-z0)*1, zc=face>0 ? z1-d/2 : z0+d/2;
        const c=PICK(pal), win=shops ? 3 : 1, way=TODAY() && x<RAY_LANE[1] && x+w>RAY_LANE[0] && zc>-160, hall=way || hallHides(x+w/2, zc) || brightHides(x+w/2, zc, x, x+w, zc-d/2, zc+d/2), gone=(!!lots && vacant(x+w/2, zc)) || hall, put=(L,o)=>{ if(!gone) L.push(o); }, hb=(a,b,c,d,e)=>{ if(!gone) hfBox(a,b,c,d,e,1,true); };
        put(bodies, {x:x+w/2, y:Y, z:zc, s:w-4, sy:top-Y, sz:d, c, win}); if(!gone) W.fronts.push({x:x+w/2, w:w-4, z0:zc-d/2, z1:zc+d/2, s:face, shop:shops?1:0, top, c, boards:z1===-14}); hb(x+2,x+w-2,zc-d/2,zc+d/2,top);
        if(roofs && rnd()<(now?0.2:0.55)){ put(gables, {x:x+w/2, y:top, z:zc, s:w-2, sy:R1(40,70), sz:d+4, c:PICK([0x5a4a6a,0x8a3a3a,0x3d5a6a,0x6a5a4a])}); hb(x+2,x+w-2,zc-d/2,zc+d/2,top+30); }
        else { put(flats, {x:x+w/2, y:top, z:zc, s:w+6, sy:9, sz:d+6, c:BW.CREAM}); if(rnd()<0.22 && n>2){ put(now?hvac:tanks, {x:x+w/2+R1(-w/4,w/4), y:now?top+9:top+22, z:zc+R1(-d/4,d/4), s:R1(30,42), sy:now?R1(12,20):R1(34,50), c:now?0xa8acb4:0x8a6a4a}); } }
        if(rnd()<0.4 && !now) put(chims, {x:x+R1(20,w-20), y:top, z:zc+R1(-d/3,d/3), s:12, sy:R1(26,46), sz:12, c:0x8a4a3a});
        if(gone && !hall) empties.push({x:x+w/2, z:zc, w:w-4, d, face});
        if(shops){ const zf=face>0 ? z1 : z0, P2=shops===2, hx=Math.abs(Math.sin(x*0.0293+zf*0.0117+2.3)*43758.5453)%1, pk=a=>P2 ? PICK_H(a, x*1.7+zf) : PICK(a);   // (shops 2: the row added later, every choice by a number from its place)
          // (on an avenue the awning ends over the pavement, short of the lamps, the trolley's poles and the stop signs along the kerb: it ran out over the
          //  roadway, the poles stood up through it, and it cut CARS STOP HERE in half: seen on the film of 28 December 2026)
          const over=z1===-14 ? 99 : Math.min(...[A.PACIFIC,A.ATLANTIC,A.ARCTIC].map(v=>Math.abs(zf-v)))-79, near=over>12 && over<43, aw={x:x+w/2, y:Y+66, z:zf, s:w-14, sy:6, sz:near?over/Math.cos(0.44):46, rx:near?0.44:0.32, ry:face>0?0:Math.PI, c:pk([BW.RED,BW.TEAL,0x2c3a6b,BW.MUST,0x3d6a5a,BW.PINK])};
          const ti=(P2 ? si2++ : si++)%shopTexts.length, front=z1===-14, own=now && front && timeOwned(x+w/2), kit=now && front && !own && macShop(x, x+w), pawn=TODAY() && front && !own && !kit && !W.pawnAt && x+w>PAWNP.x, t=own?OWN_SIGN[0]:kit?KIT_SIGN[0]:pawn?PAWN_SIGN[0]:shopTexts[ti], sc=pk(shopCols); if(front && !hall) (W.lots=W.lots||[]).push({x0:x, x1:x+w, t:shopTexts[ti], own});
          if(pawn) W.pawnAt={x0:x, x1:x+w, z:zf};   // (today, the first shop along from the pipe that is nobody else's is the pawn shop: g9b_pawn)   // (the shops along the boards are lots; one they bought in 1927 has their names over the door today: g5_time)
          const shut=TODAY() && !way && front && !own && !kit && !pawn && Math.abs(Math.sin(x*0.0137+3.1)*43758.5453)%1<0.27;   // (today a shop on the boards in four stands empty)
          // (and one in five of the rest is shut until the spring, its gate down and its own name still over it; so are a good many in the town)
          const rest=TODAY() && !way && !own && !kit && !pawn && !shut && wornH(x*1.3+zf,front?41:42)<(front?0.2:0.3), down=shut || rest;
          if(front && down) (W.shutAt=W.shutAt||[]).push([x+w/2, w, zf, face, top, rest?1:0]); else if(down && !gone) (W.shutTown=W.shutTown||[]).push([x+w/2, w, zf, face, top]);
          if(!down) put(awn, aw); else if(shut || !gone) gates.push({x:x+w/2, y:Y, z:zf+face*1.2, s:w-26, sy:64, sz:2, f:face, c:PICK_H([0xa8acb0,0x9a9ea4,0xb8bcc0,0xc89a68],x)});
          const bl=((P2 ? hx<0.5 : rnd()<0.5) && !now)?1:0;
          // (where the brokers' price board stands, g9f_market, the board is the sign)
          if(!gone && !(front && !own && !TODAY() && x<=MKP.x && MKP.x<x+w)) SIGN_ROWS.push({x:x+w/2, y:Y+100, z:zf+face*1.5, w:Math.min(w-20,190), h:28, ry:face>0?0:Math.PI, slot:shut || (rest && !front && wornH(x,44)<0.5) ? wornShut(x) : TODAY() && !front ? signSlot(PICK_H(WORN_TOWN,x*1.3+zf), PICK_H(shopCols,x+zf*0.7)) : signSlot(t, own?OWN_SIGN[1]:kit?KIT_SIGN[1]:pawn?PAWN_SIGN[1]:now?shopCols[ti]:sc), bulbs:bl});
          if(!gone && !down) bladeSign(x, w, x0, x1, zf, face, top); }
        x+=w; } };
    // the shops along the boards, between the hotels (and the hotel zone behind them: rooming houses and small hotels)
    const H=HOTELS.slice().sort((a,b)=>a.x0-b.x0); let xa=A.BW_X0+60;
    const gaps=[]; for(const h of H){ if(h.x0>xa+120) gaps.push([xa,h.x0]); xa=Math.max(xa,h.x1); } if(A.BW_X1-60>xa+120) gaps.push([xa,A.BW_X1-60]);
    for(const [g0,g1] of gaps){ const marg=g0<-6600;
      block(g0,g1,-150,-14,1,marg?1:2,marg?2:3,marg?PA:PA.concat(ST_),true,!marg);
      block(g0,g1,-540,-180,1,marg?2:4,marg?3:8,marg?PA:BR.concat(ST_),true,false,true); }
    // the blocks behind: along the avenues, on both sides; taller along Atlantic, houses further back
    const bands=[[A.PACIFIC-A.AVE_W/2-40, A.ATLANTIC+A.AVE_W/2+40, 3,6,BR.concat(ST_),3],[A.ATLANTIC-A.AVE_W/2-40, A.ARCTIC+A.AVE_W/2+40, 2,4,ST_.concat(PA),2],[A.ARCTIC-A.AVE_W/2-40, A.BAY_Z+80, 1,3,PA,1]];
    for(let k=Math.floor((A.X0+700)/A.STREET); k*A.STREET<A.INLET_X-300; k++){ const x0=k*A.STREET+72, x1=(k+1)*A.STREET-72;
      for(const [zt,zb,n0,n1,pal,kind] of bands){ const marg=x0<-6800, mid=(zt+zb)/2;
        if(marg && rnd()<0.45) continue;
        if(now && kind<3 && rnd()<0.16){ const gx=(x0+x1)/2, gw=x1-x0-16, gd=Math.min(300,(zt-zb)-60), gt=Y+46*RI(4,7);   // (a parking garage: open decks)
          bodies.push({x:gx, y:Y, z:mid, s:gw, sy:gt-Y, sz:gd, c:PICK([0xc8c4bc,0xd8d2c4,0xb8bcc0]), win:6}); hfBox(gx-gw/2,gx+gw/2,mid-gd/2,mid+gd/2,gt,1);
          flats.push({x:gx, y:gt, z:mid, s:gw+4, sy:5, sz:gd+4, c:0xa8a8a8}); continue; }
        if(kind===3 && rnd()<0.06){ W.specials.push({k:'church', x:(x0+x1)/2, z:mid}); continue; }
        if(kind===3 && rnd()<0.05){ W.specials.push({k:'theatre', x:(x0+x1)/2, z:zt-24}); block(x0,x1,zb,zb+170,-1,n0,n1,pal,false,true); continue; }
        block(x0,x1,zt-Math.min(170,(zt-zb)/2-10),zt,1,marg?1:n0,marg?2:n1,pal,true,kind===3 ? true : kind===2 && !marg ? 2 : false,true);
        block(x0,x1,zb,zb+Math.min(170,(zt-zb)/2-10),-1,marg?1:n0,marg?2:n1,pal,true,kind===3 || kind===2&&rnd()<0.3,true); } }
    // the lighthouse stands in its own yard on Pacific Avenue, as it did: the row of shops laid out over it is left undrawn, and
    // the ground there cleared (the row is still laid out exactly as before, dice and all, so the rest of the town is the same;
    // its signs are left out where they are drawn)
    // (and so with the block the granite church stands on: d4_corners)
    W.lhYard=[5952,6228,-936,-745]; W.yards=[W.lhYard,CHURCH]; const inYd=o=>W.yards.some(YD=>o.x>YD[0] && o.x<YD[1] && o.z>YD[2] && o.z<YD[3]+2);
    for(const L of [bodies,flats,gables,awn,tanks,chims,hvac,empties,gates]) for(let i=L.length-1;i>=0;i--) if(inYd(L[i])) L.splice(i,1);
    lighthouseYard(); graniteChurch();
    // the hotel zone's back (Pacific's sea side)
    const bodiesW=batch(bwGeo('box'), bodies, Object.assign({}, winNow(), {attr:{aWin:v=>v.win}, inkW:1.1}));
    batch(bwGeo('box'), flats, Object.assign({key:'flatroof'}, ROOFTOP)); batch(bwGeo('gable'), gables, {key:'roof'});
    // (the slabs, the slopes, and what stands on the roofs are what a bird stands on)
    batch(bwGeo('cyl'), tanks, {key:'tank', frag:`{ diffuseColor.rgb=mix(diffuseColor.rgb, BW_INK, bwLine((fract(vSW.y/9.0+0.5)-0.5)*9.0,0.5)*0.5); }`});
    const tanktops=tanks.map(t=>({x:t.x, y:t.y+t.sy, z:t.z, s:t.s, sy:t.s, c:0x5a4a6a}));
    batch(new T.ConeGeometry(0.62,0.4,10).translate(0,0.2,0), tanktops, {key:'tanktop'});
    hfDrawn([[bwGeo('box'),flats],[bwGeo('gable'),gables],[bwGeo('cyl'),tanks],[new T.ConeGeometry(0.62,0.4,10).translate(0,0.2,0),tanktops],[bwGeo('boxc'),chims],[bwGeo('box'),hvac]], true);
    batch(bwGeo('box'), tanks.flatMap(t=>[-1,1].flatMap(a=>[-1,1].map(b=>({x:t.x+a*t.s*0.32, y:t.y-22, z:t.z+b*t.s*0.32, s:2.4, sy:22, c:0x3a3440})))), {key:'pile'});
    batch(bwGeo('boxc'), chims, {key:'chim'}); batch(bwGeo('box'), hvac, {key:'hvac'});
    if(TODAY()) wornTown(gates, awn);
    if(empties.length || gates.length) emptyLots(empties, gates, Y);
    W.awns=awn.map(a=>({x0:a.x-a.s/2, x1:a.x+a.s/2, z:a.z, f:a.ry ? -1 : 1, y:a.y+a.sy/2, d:a.sz*Math.cos(a.rx), k:Math.tan(a.rx)})); W.awns.forEach(hfAwning);   // (what a bird who has hit the wall comes down on: g_slap.js)
    batch(new T.BoxGeometry(1,1,1).translate(0,0,0.5), awn, {key:TODAY() ? 'awning27' : 'awning', frag:`{ diffuseColor.rgb=mix(diffuseColor.rgb, ${bwG3(BW.CREAM)}, step(0.5,fract((vSW.x+vSW.z)/16.0))); }`+(TODAY() ? WORN_AWN() : '')});
    W.stats.buildings=bodies.length;
  }
  // specials: churches with steeples, a picture theatre with a marquee
  function buildSpecials(){
    for(const s of W.specials){ const L=[], Y=MAP.TOWN_Y;
      if(s.k==='church'){ const c=PICK([0xd8c8b0,0xb5634a,0xe8e0d0]);
        P_.box(L,s.x-70,s.x+70,Y,Y+170,s.z-140,s.z+120,c,2); P_.gable(L,s.x,Y+170,s.z-10,150,270,110,0x5a4a6a,0);
        P_.box(L,s.x-36,s.x+36,Y,Y+300,s.z+120,s.z+190,c,2); P_.spire(L,s.x,Y+300,s.z+155,44,260,0x5a4a6a); P_.sph(L,s.x,Y+566,s.z+155,6,BW.GOLD);
        winMesh(L,{name:'acw-church'}); W.steeples.push([s.x,Y+570,s.z+155]); }
      if(s.k==='theatre'){ const c=0xd6452f;
        P_.box(L,s.x-130,s.x+130,Y,Y+220,s.z-200,s.z+20,0xe6c79a,0); P_.box(L,s.x-40,s.x+40,Y+60,Y+320,s.z+20,s.z+44,c,0);
        P_.box(L,s.x-120,s.x+120,Y+70,Y+86,s.z+20,s.z+80,0x2c3a6b,0);
        winMesh(L,{name:'acw-theatre'});
        SIGN_ROWS.push({x:s.x, y:Y+190, z:s.z+45, w:70, h:240, ry:0, slot:signSlot(NOW()?'CINEMA':'PICTURES',{bg:'#d6452f',fg:'#f6eee0',font:'Anton'}), bulbs:1});
        SIGN_ROWS.push({x:s.x, y:Y+104, z:s.z+81, w:230, h:34, ry:0, slot:signSlot(NOW()?'NOW SHOWING • 3 SCREENS':'TALKING PICTURES TONIGHT',{bg:'#141016',fg:'#f0c050'}), bulbs:1});
        W.theatres.push([s.x, Y+80, s.z+60]); }
    }
  }
