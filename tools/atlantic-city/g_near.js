
  // ---------- NEAR: WHAT THE EYE FINDS CLOSE TO ----------
  // Close to, a wall is brick in courses or stucco with its grain and its weather; a window has its sashes, a curtain drawn
  // back, a cool gleam on the glass; the boards have their grain and their nails and a pale track worn down the middle;
  // the sand has footprints and bits of shell; a sidewalk has its kerb and its cracked slabs; a street its grit and tar.
  // All of it comes in as the bird draws near and is gone by the middle distance (and wherever it would be finer than the
  // picture can hold), so far off the town keeps its flat colours and nothing shimmers. It is laid in under the light, so
  // the sun and the shade fall over it. (acwNear and acwCam are in every surface: g_sun.js.)

  // a wall, by its own colour: strong red-brown is brick; pale is dressed stone or terra cotta in blocks; the rest stucco.
  // u: along the wall, v: up it (units), c0: the wall's colour, wall: 1 on the wall, 0 on glass
  const NEAR_WALL=`{ float nk=acwNear(150.0,480.0), u=(abs(N.x)>0.5) ? vSW.z : vSW.x, v=vSW.y-(${MAP.TOWN_Y.toFixed(1)});
    if(nk>0.01 && abs(N.y)<0.35 && acwWall>0.01){
      float lum=dot(c0,vec3(0.3,0.59,0.11)), k=nk*acwWall;
      if(c0.r>1.9*c0.g && lum<0.36){   // brick: courses of 2.4, bricks of 6.6, each a little its own colour, in pale mortar
        float bc=v/2.4, row=floor(bc), bu=u/6.6+0.5*mod(row,2.0), fw=fwidth(bc), kk=k*(1.0-smoothstep(0.22,0.5,fw));
        float h=bwH(vec2(floor(bu),row));
        c*=mix(1.0, 0.86+0.26*h-0.14*step(0.93,h), kk);
        float mo=max(bwLine((fract(bc+0.5)-0.5)*2.4,0.2), bwLine((fract(bu+0.5)-0.5)*6.6,0.2));
        c=mix(c, c0*1.25+vec3(0.05,0.045,0.04), mo*0.55*kk); }
      else if(lum>0.5){   // stone: blocks in courses, the joints faint
        float bc=v/11.0, bu=u/23.0+0.5*mod(floor(bc),2.0), fw=fwidth(bc), kk=k*(1.0-smoothstep(0.25,0.5,fw));
        c*=mix(1.0, 0.95+0.07*bwH(vec2(floor(bu),floor(bc))), kk);
        c=mix(c, c*0.8, max(bwLine((fract(bc+0.5)-0.5)*11.0,0.18), bwLine((fract(bu+0.5)-0.5)*23.0,0.18))*0.5*kk); }
      else {   // stucco: a grain, and its weather
        float g=bwN(vec2(u,v)*0.45)*0.6+bwN(vec2(u,v)*1.9)*0.4;
        c*=mix(1.0, 0.94+0.11*g, k); }
      // everything: the rain's streaks down the wall, and the dark of the splash along its foot
      float st=bwN(vec2(u*0.5, v*0.018)); c*=1.0-0.08*k*smoothstep(0.58,0.86,st);
      c*=1.0-0.14*k*(1.0-smoothstep(0.0,12.0,v))*step(0.0,v); } }`;

  // a flat roof, which is where a bird spends half its life: a pale coping round it, and inside that the roofing, each house its own
  // (tar, gravel, silver paint, old green felt), with the rain's stains and a shade along the coping at any distance. Close to, the
  // felt lies in strips with tar along the laps, there is a mended patch or two, and grit. (Until 24 December 2026 every flat roof in
  // town was one blank cream sheet, and birds on it looked cut out and laid on paper: the steward's pictures of the 23rd.)
  // vRf: where on the roof (x, z from its middle), and half its size; vRh: this roof's own number
  // (the roofing itself. a: where on the roof, along it and across; h: the roof's own number; e: how far in from the edge. Leaves q; needs fw)
  const ROOF_FIELD=(a,h,e)=>`
      vec3 q=${h}<0.24 ? ${bwG3(0x9c94a0)} : ${h}<0.46 ? ${bwG3(0xb9ac98)} : ${h}<0.62 ? ${bwG3(0xc4c4c8)} : ${h}<0.76 ? ${bwG3(0x93a294)} : ${h}<0.88 ? ${bwG3(0xa89084)} : ${bwG3(0x7c7484)};
      float n=bwN(vSW.xz*0.023+${h}*19.0), n2=bwN(vSW.xz*0.071+${h}*7.0);
      q*=0.93+0.14*n; q*=1.0-0.13*smoothstep(0.6,0.66,n)*smoothstep(0.25,0.4,n2);   // (where the rain stands and dries)
      float nk=acwNear(190.0,560.0)*(1.0-smoothstep(0.5,1.4,fw));
      if(nk>0.01){ vec2 a=${a}; float wb=(bwN(vSW.xz*0.11)-0.5)*0.9, s=a.y/22.0+${h}*3.0, id=floor(s), len=74.0+20.0*bwH(vec2(id,${h})), t=a.x/len+bwH(vec2(id,3.0+${h}))*5.0;
        float lap=max(bwLine((fract(s)-0.5)*22.0+wb,0.55), bwLine((fract(t)-0.5)*len+wb,0.5)*step(0.08,abs(fract(s)-0.0)));
        q*=mix(1.0, 0.95+0.09*bwH(vec2(id,floor(t))), nk); q=mix(q, q*0.66, lap*0.8*nk);
        // (a mended patch: a square of new felt, tarred round its edge)
        vec2 pc=floor(vSW.xz/86.0), pf=(fract(vSW.xz/86.0)-0.5)*86.0-(vec2(bwH(pc+1.7),bwH(pc+5.1))-0.5)*44.0; float ph=bwH(pc+${h}*31.0);
        if(ph>0.62){ vec2 ps=vec2(8.0+9.0*fract(ph*17.0), 7.0+7.0*fract(ph*41.0)), d2=abs(pf+wb)-ps; float pd=max(d2.x,d2.y)+0.8*wb; q=mix(q, q*0.8, (1.0-smoothstep(-0.4,0.4,pd))*nk*step(3.0,${e})); q=mix(q, q*0.55, bwLine(pd,0.7)*nk*0.8*step(3.0,${e})); }
        vec2 gp=mod(vSW.xz,vec2(211.0,197.0)); q*=1.0+nk*(1.0-smoothstep(0.08,0.26,fw))*(0.12*bwN(gp*1.7)-0.06+0.1*step(0.985,bwH(floor(gp*0.8)+9.0))); }`;
  const ROOFTOP={ vdecl:'varying vec4 vRf; varying float vRh;\n', fdecl:'varying vec4 vRf; varying float vRh;\n',
    vtx:'#ifdef USE_INSTANCING\n { vec2 rs=vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[2].xyz)); vRf=vec4(position.xz*rs, rs*0.5); vRh=fract(sin(dot(floor(instanceMatrix[3].xz),vec2(12.9898,78.233)))*43758.5453); }\n #else\n vRf=vec4(0.0); vRh=0.0;\n #endif\n',
    frag:`if(normalize(vSN).y>0.9 && vRf.z>1.0){ vec2 e=vRf.zw-abs(vRf.xy); float ed=min(e.x,e.y), fw=max(fwidth(vRf.x),fwidth(vRf.y)), rim=6.5, on=smoothstep(rim-0.3-fw,rim+0.3+fw,ed);
      `+ROOF_FIELD('(vRf.z>=vRf.w ? vRf.xy : vRf.yx)','vRh','ed-rim')+`
      q*=1.0-0.3*(1.0-smoothstep(0.0,11.0,ed-rim));   // (the coping's own shade)
      diffuseColor.rgb=mix(diffuseColor.rgb, q, on); diffuseColor.rgb=mix(diffuseColor.rgb, BW_INK, bwLine(ed-rim,0.5)*0.55*bwRange(vSW.x+vSW.z)*(1.0-smoothstep(0.8,2.4,fw))); }` };

  // a window close to: the sashes' meeting rail and the bar down the middle, painted; a curtain drawn back in about half of
  // them, a blind half down in some; the sky's gleam on the upper glass by day
  const NEAR_WINDOW=`{ float nkw=acwNear(140.0,420.0)*step(st,2.5)*inW;
    if(nkw>0.01){ float fxl=(fx-0.5)/wx, fyl=(fy-y0)/(y1-y0), ht=(y1-y0)*70.0;
      float cur=bwH(vec2(cx*1.7,sto+4.0)), side=1.0-abs(fxl), cw=0.16+0.22*fract(cur*7.0);
      vec3 cc=mix(vec3(0.84,0.78,0.62), mix(vec3(0.62,0.2,0.16), vec3(0.3,0.42,0.3), step(0.88,cur)), step(0.76,cur));
      cc*=0.82+0.18*sin(fxl*38.0+cur*9.0);
      vec3 g=c;
      g=mix(g, cc*mix(1.0,0.4,uNight), step(0.45,cur)*step(side,cw)*0.9);
      g+=vec3(0.07,0.08,0.1)*smoothstep(0.55,1.0,fyl)*(1.0-step(side,cw)*step(0.45,cur))*(1.0-uNight);
      float rail=max(bwLine((fyl-0.5)*ht,0.5), bwLine(fxl*wx*CW,0.4)*step(fyl,0.5)+bwLine(fxl*wx*CW,0.4)*step(0.5,fyl));
      g=mix(g, mix(vec3(0.86,0.8,0.68), vec3(0.18,0.26,0.2), step(0.8,bwH(vec2(floor(u/700.0),3.0)))), rail*0.9);
      c=mix(c, g, nkw); } }`;

  // a shop's window close to: goods on their shelves, by the bay (rounds and shells, boxes tied with ribbon, bottles and jars, hats
  // on stands, clothes on forms), a price card here and there, and one bay in four the door. By day the sky lies across the glass;
  // at night the goods stand in the shop's own light.
  const NEAR_SHOP=`if(st>2.5 && st<3.5 && sto<0.5){ float px=(fx-0.5)*70.0, py=(fy-y0)*70.0, fwp=max(fwidth(u),fwidth(v)), nks=acwNear(200.0,560.0)*inW*(1.0-smoothstep(1.0,2.6,fwp));
    if(nks>0.01){ float row0=floor((abs(N.x)>0.5 ? vSW.x : vSW.z)/40.0), hk=bwH(vec2(cx+row0*3.7,17.0)), kd=floor(fract(hk*9.7)*5.0);
      vec3 g=mix(vec3(0.2,0.15,0.13),vec3(0.34,0.27,0.2),py/49.0); float item=0.0;
      if(hk<0.27){   // the door: a panel below, glass above, a brass plate, its frame
        float ax=abs(px); g=mix(g, vec3(0.3,0.38,0.44), 0.5);
        vec3 dc=mix(vec3(0.2,0.3,0.25),mix(vec3(0.4,0.16,0.12),vec3(0.3,0.2,0.12),step(0.5,fract(hk*31.0))),step(0.4,fract(hk*13.0)));
        float inD=step(ax,12.5), gl=step(ax,8.5)*step(17.0,py)*step(py,42.0); g=mix(g, mix(dc, vec3(0.36,0.42,0.46), gl), inD); g=mix(g, dc*0.55, step(ax,8.5)*inD*(bwLine(py-4.0,0.6)+bwLine(py-14.0,0.6)));
        g=mix(g, vec3(0.8,0.62,0.26), step(length(vec2(px-10.4,(py-21.0)*0.45)),1.5)); g=mix(g, dc*0.5, step(12.5,ax)*step(ax,14.2)); }
      else {
        float rows=kd<2.5 ? 4.0 : kd<3.5 ? 2.0 : 1.0, rh=49.0/rows, ry=mod(py,rh), rn=floor(py/rh), cw=kd<2.5 ? 6.7 : kd<3.5 ? 15.0 : 15.0, ci=floor(px/cw), ix=px-(ci+0.5)*cw, h=bwH(vec2(ci+cx*13.0,rn+row0)), h2=fract(h*17.3);
        vec3 ic=mix(mix(vec3(0.82,0.72,0.5),vec3(0.7,0.24,0.18),step(0.35,h)),mix(vec3(0.24,0.4,0.42),vec3(0.86,0.62,0.24),step(0.8,h)),step(0.58,h));
        if(kd<0.5) item=step(length(vec2(ix,ry-2.9)),2.1+0.8*h2);
        else if(kd<1.5){ float bh=5.0+5.0*h2; item=step(abs(ix),2.9)*step(0.7,ry)*step(ry,bh); ic=mix(ic, vec3(0.93,0.88,0.76), step(abs(ix),0.45)+step(abs(ry-bh*0.5),0.45)); }
        else if(kd<2.5){ item=max(step(abs(ix),2.1)*step(ry,6.2+h2), step(abs(ix),0.85)*step(ry,8.8+h2)); ic=mix(ic, vec3(0.92,0.88,0.78), step(abs(ry-3.4),1.1)); }
        else if(kd<3.5){ float hy=ry-(11.0+3.0*h2); item=max(step(length(vec2(ix/4.3,max(hy,0.0)/5.0)),1.0)*step(0.0,hy), max(step(abs(ix),6.6)*step(abs(hy),0.7), step(abs(ix),0.4)*step(ry,12.0))); ic=mix(ic, vec3(0.16,0.12,0.13), step(abs(hy-1.6),0.8)); }
        else { float t=(py-9.0)/28.0, hw=t<0.5 ? mix(6.2,3.1,smoothstep(0.0,0.5,t)) : mix(3.1,3.9,smoothstep(0.5,0.85,t))-2.6*smoothstep(0.9,1.0,t), fr=step(length(vec2(ix,py-39.5)),2.3)+step(abs(ix),0.55)*step(py,9.0)+step(abs(ix),3.4)*step(py,1.2);   // (a dress on a form: skirt, waist, shoulders; its stand)
          item=max(step(abs(ix),hw)*step(0.0,t)*step(t,1.0), min(fr,1.0)); ic*=0.92+0.1*sin(ix*1.9)*step(t,0.5); ic=mix(ic, ic*0.5, bwLine(t*28.0-14.0,0.9)); ic=mix(ic, vec3(0.93,0.9,0.82), step(0.86,t)*step(abs(ix),1.6)); ic=mix(ic, vec3(0.78,0.66,0.5), min(fr,1.0)*(1.0-step(0.0,t)*step(t,1.0))); }
        ic*=0.88+0.16*step(0.0,-ix); g=mix(g, ic, item);
        g=mix(g, vec3(0.12,0.09,0.08), max(bwLine(ry-0.3,0.5)*step(rows,3.0+2.0)*step(1.5,rows), 0.0));
        g=mix(g, vec3(0.95,0.92,0.84), step(0.7,h2)*step(abs(ix-1.0),1.7)*step(ry,2.6)*step(0.4,ry)); }
      vec3 day=g*0.95+vec3(0.1,0.12,0.15)*smoothstep(0.52,0.6,fract((u*0.6+v)/88.0))*(1.0-smoothstep(0.7,0.78,fract((u*0.6+v)/88.0)));
      c=mix(c, mix(day, g*0.3, uNight), nks); acwGC=mix(acwGC, g*vec3(1.5,1.2,0.82)+vec3(0.1,0.07,0.03), nks); } }`;

  // the boards close to: each board's grain, two nails at its ends; (at any distance) a paler track worn down the middle of
  // the walk and the boards darker toward the edges
  const NEAR_DECK=`{ float nk=acwNear(130.0,400.0)*(1.0-smoothstep(0.25,0.6,fwidth(r/Wd)));
    float pr=fract(r/Wd), pl=fract((q+jo)/L);
    if(vSW.z>${MAP.BW_Z0.toFixed(1)} && vSW.z<${MAP.BW_Z1.toFixed(1)}){ float m=1.0-smoothstep(25.0,115.0,abs(vSW.z-${((MAP.BW_Z0+MAP.BW_Z1)/2).toFixed(1)}));
      c=mix(c, c*1.1+vec3(0.025,0.02,0.012), m*(0.25+0.2*bwN(vSW.xz*0.03)));
      c*=1.0-0.12*smoothstep(110.0,148.0,abs(vSW.z-${((MAP.BW_Z0+MAP.BW_Z1)/2).toFixed(1)})); }
    if(nk>0.01){
      float gr=sin(pr*Wd*6.0+sin(q*0.3+t*40.0)*1.8+t*21.0)+0.5*sin(pr*Wd*17.0+q*0.08);
      c*=1.0-0.09*nk*smoothstep(0.7,1.4,gr);
      vec2 nd=vec2(min(pl,1.0-pl)*L-0.95, (abs(pr-0.5)-0.27)*Wd);
      c=mix(c, vec3(0.05,0.045,0.05), (1.0-smoothstep(0.16,0.3,length(nd)))*0.75*nk); } }`;

  // the sand close to, drawn as a pen draws it on toned paper: the wind's ripples as fine lines that wander, part and close
  // round a hollow; a fine grain; a few flecks; and footprints, soft ovals going this way and that
  const NEAR_SAND=`{ float nk=acwNear(130.0,380.0);
    if(nk>0.01){
      float n1=bwN(p*0.021+4.0), n2=bwN(p*0.057+vec2(9.0,2.0)), fld=(p.y*0.34+p.x*0.05)*0.16+n1*2.6+n2*0.75, fq=fld*3.2, ff=fwidth(fq);
      float ln=abs(fract(fq)-0.5), kl=(1.0-smoothstep(0.16,0.45,ff))*smoothstep(0.42,0.70,bwN(p*0.034+17.0))*smoothstep(0.18,0.5,bwN(p*vec2(0.16,0.3)+41.0));   // (they come and go: ripples, not the grain of a board)
      c=mix(c, c*vec3(0.80,0.73,0.62), (1.0-smoothstep(0.02+ff*0.35,0.03+ff*1.25,ln))*0.62*kl*nk);
      float gr=bwN(p*5.1)*0.6+bwN(p*2.3+5.0)*0.4; c*=1.0+nk*0.075*(gr-0.5);
      c=mix(c, c*vec3(0.74,0.68,0.6), smoothstep(0.80,0.86,bwN(p*vec2(2.1,3.4)+31.0))*0.38*nk);
      vec2 cell=floor(p/vec2(11.0,17.0)), f=fract(p/vec2(11.0,17.0))-0.5; float h=bwH(cell+3.3);
      if(h<0.42){ float a=h*40.0, s=sin(a), co=cos(a); vec2 q2=vec2(f.x*11.0, f.y*17.0); q2=vec2(co*q2.x-s*q2.y, s*q2.x+co*q2.y);
        q2.x+=(fract(h*13.0)<0.5?1.6:-1.6);
        float d=length(q2/vec2(1.3,2.9))+0.16*(n2-0.5); c*=mix(vec3(1.0), vec3(0.885,0.855,0.82), nk*(1.0-smoothstep(0.8,0.97,d))); } } }`;

  // the sidewalk close to: each slab its own grey, a crack across some; the kerb's stone along the street
  const NEAR_WALK=`{ float nk=acwNear(150.0,450.0);
    if(nk>0.01){ vec2 sl=floor(p/22.0), sf=fract(p/22.0); float h=bwH(sl+1.7);
      c*=1.0+nk*0.1*(h-0.5);
      if(h>0.78){ float cr=abs((sf.y-0.5)-(sf.x-0.5)*(h-0.85)*6.0-0.1*sin(sf.x*17.0+h*30.0)); c=mix(c, c*0.6, bwLine(cr*22.0,0.12)*nk); }
      c=mix(c, vec3(0.74,0.72,0.7), step(-5.0,walk)*0.6*nk); } }`;
  const NEAR_ROAD=`{ float nk=acwNear(150.0,450.0);
    if(nk>0.01){ c*=1.0+nk*0.14*(bwH(floor(p*2.6))-0.5);
      float tar=bwN(p*vec2(0.02,0.05)+3.0); c=mix(c, c*0.7, bwLine(tar-0.5,0.012)*0.8*nk);
      c=mix(c, c*0.6, step(-2.0,road)*0.7*nk); } }`;
