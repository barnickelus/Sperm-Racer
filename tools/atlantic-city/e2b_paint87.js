  // THE CLOTHES OF 1987, PAINTED ON (the steward, 28 December 2026: "Work on 87's clothing, hairstyles and locational music"; the shapes are in
  // g4f_wear87.js, the records in HISTORY.md). Every number of the paint was taken, so in that year (uEt) six of them mean something else:
  //   11 a big sweatshirt, off one shoulder on a woman    15 a blouse, a wide belt and jeans that come up to the waist
  //   16 a jacket open over a T-shirt or a blouse         17 (sleeves and legs only) the stripes of a tracksuit
  //   (where a jacket's side runs over from the body to the leg the number for the part goes from 0 to 2 by way of 1, a sleeve's: there no stripe is a sleeve's)
  //   24 denim washed pale with acid: jeans, skirt, sleeve, and on the trunk the short jacket
  //   25 a man's collared shirt, plain or loud, and shorts that are loud on some; on a woman, a fur coat
  const PPL_87=`
    uniform float uEt;
    vec3 p87Hue(float n){ n=fract(n)*5.0; return n<1.0 ? ${bwG3(0xff3aa0)} : n<2.0 ? ${bwG3(0x22c8d8)} : n<3.0 ? ${bwG3(0xf4e43a)} : n<4.0 ? ${bwG3(0xff7a2a)} : ${bwG3(0x7a3ad8)}; }
    // (washed with stones and bleach: the blue eaten away in small pale flecks, drawn out a little along the leg; from far off, only pale)
    float p87N(vec2 q){ vec2 i=floor(q), g=fract(q); g=g*g*(3.0-2.0*g); return mix(mix(pplHash(i.x*1.7+i.y*13.1),pplHash((i.x+1.0)*1.7+i.y*13.1),g.x),mix(pplHash(i.x*1.7+(i.y+1.0)*13.1),pplHash((i.x+1.0)*1.7+(i.y+1.0)*13.1),g.x),g.y); }
    vec3 p87Acid(vec3 p, vec3 c){ float go=vFd.x, ax=abs(p.x), u=go>2.5 ? atan(p.x,p.z)*4.6 : go>1.5 ? atan(ax-1.95,p.z)*1.7+ax*0.01*sign(p.x)+7.0*step(0.0,p.x) : go>0.8 ? atan(ax-4.02,p.z)*1.25+9.0*step(0.0,p.x) : atan(p.x,p.z)*3.4; vec2 q=vec2(u,p.y*0.78); float w=1.2*fwidth(p.y)+0.5*(fwidth(p.x)+fwidth(p.z)), a=p87N(q*2.3+4.0)*0.62+p87N(q*5.1+vec2(9.0,2.0))*0.38, big=p87N(q*0.55+20.0), l=dot(c,vec3(0.3,0.6,0.1)), s=0.10+1.2*w;
      a=mix(a+0.22*(big-0.5),0.5,smoothstep(0.25,0.7,w)); return mix(c*0.92,mix(c,vec3(0.80,0.85,0.92),mix(0.34,0.60,smoothstep(0.01,0.12,l))),smoothstep(0.5-s,0.5+s,a)); }
    vec3 p87Fur(vec3 p, vec3 c){ float a=atan(p.x,p.z), v=fract(a*2.2+0.12*sin(p.y*0.8)), g=sin(p.y*7.0+a*31.0+3.0*sin(p.y*2.3+a*9.0))+sin(p.y*11.0-a*23.0); return c*(0.62+0.5*smoothstep(0.02,0.5,min(v,1.0-v)))*(1.0+0.16*g); }
    // a loud print: saw's teeth, or flowers as big as a hand
    vec3 p87Print(vec2 q, float h, vec3 c, float f, inout float ink){ vec3 CRM=${bwG3(0xf4eee2)}, t1=p87Hue(h*17.0), t2=p87Hue(h*17.0+0.42);
      if(fract(h*13.0)<0.42){ float b=fract(q.y/2.4+0.8*abs(fract(q.x/1.8)-0.5)), d=(abs(b-0.5)-0.2)*2.4; c=mix(CRM,t2,step(0.5,fract(h*29.0))); c=mix(c,t1,pfFill(d,f)); c=mix(c,vec3(0.02),pfFill(abs(d)-0.07,f)); return mix(c,CRM,pfFill((abs(b-0.5)-0.05)*2.4,f)); }
      vec2 g=q/vec2(2.3,2.5); g.x+=0.5*mod(floor(g.y),2.0); vec2 e=(fract(g)-0.5)*vec2(2.3,2.5); float n=pplHash(floor(g.x)*3.1+floor(g.y)*7.7+floor(h*50.0)), a=atan(e.y,e.x)+n*6.0, r=length(e), d=r-(0.66+0.22*cos(a*5.0))*(0.8+0.4*n);
      c=mix(c,n<0.5 ? t1 : n<0.8 ? CRM : t2,pfFill(d,f)); c=mix(c,n<0.5 ? t2 : t1,pfFill(r-0.2,f)); ink=max(ink,0.35*pplStroke(d,0.03,f)); return c; }
    // (what the folds and wrinkles go by: a leg is a leg and a sleeve a sleeve, whatever is painted on it)
    vec4 pplSewn(vec4 L){ if(uEt<0.5 || L.w<10.5 || L.w>25.5) return L; float k=L.w, go=vFd.x; bool dn=k>23.5, bz=k>14.5 && k<17.5, fk=k<11.5; if(!(dn||bz||fk)) return L;
      return vec4(L.xyz, go>2.5 ? 0.0 : go>1.5 ? 9.0 : go>0.8 ? 8.0 : fk ? 12.0 : k<15.5 ? 14.0 : k<16.5 ? 0.0 : k); }
    bool pplDress87(vec4 L, inout vec3 c, inout float ink){ float k=L.w; if(uEt<0.5 || k<10.5 || k>25.5 || (k>11.5 && k<14.5) || (k>17.5 && k<23.5)) return false;
      float x=L.x, y=L.y, ax=abs(x), f=max(0.7*length(vec2(fwidth(x),fwidth(y))),0.004), fy=0.7*fwidth(y)+0.003, fr=step(0.0,L.z), h=vFc.z, P=0.04, go=vFd.x, fem=step(0.5,vFd.y)*step(vFd.y,1.5); vec2 q=vec2(ax,y); vec3 CRM=${bwG3(0xf4eee2)}, tr=vTrm; bool leg=go>1.5 && go<2.5, slv=go>0.8 && go<1.5, skt=go>2.5; pfZ=L.z;
      if(k>16.5 && k<17.5){ if((!leg || y>18.4) && (!slv || fwidth(go)>0.0004)) return false; float u=L.z+(leg ? 0.2 : -0.1), d=max(abs(abs(u)-0.36)-0.17,(leg ? 2.15 : 4.2)-ax); c=mix(c,CRM,pfFill(d,0.7*fwidth(L.z)+0.004)); if(slv) ink=max(ink,0.7*pplStroke(y-20.0,P*0.7,fy)); return true; }
      if(k>24.5){
        if(fem>0.5){ c=p87Fur(L.xyz,c); if(!slv && !skt && fr>0.5){ ink=max(ink,0.8*pplStroke(x-0.2,P,f)); } return true; }
        if(leg && y<19.25){ if(h>0.56) c=p87Print(vec2(atan(ax-2.0,L.z)*2.0,y),h,c,fy*1.4,ink); else c=p87Acid(L.xyz,c); return true; }
        if(h>0.58) c=p87Print(vec2(slv ? atan(ax-4.02,L.z)*1.3 : atan(x,L.z)*3.5,y),h,c,fy*1.4,ink); else if(h<0.24) c=mix(c,CRM,pfFill((abs(fract(y/1.5)-0.5)-0.16)*1.5,fy));
        if(slv) return true;
        if(fr>0.5){ float v=(ax-(y-31.2)*0.6)*0.86, s=pfFill(v,f)*step(31.2,y); c=mix(c,pfSkin(x,y,fr,f,ink,s),s); ink=max(ink,pplStroke(v,P,f)*step(31.2,y)); float lo=h>0.58 ? 19.0 : 28.6; ink=max(ink,0.7*pplStroke(ax-0.3*step(h,0.58),P*0.7,f)*step(lo,y)*step(y,31.3)*(h>0.58 ? step(0.0,x) : 1.0));
          float bn=length(vec2(x,(fract((y-29.0)/1.7)-0.5)*1.7))-0.12; c=mix(c,CRM*0.8,pfFill(bn,f)*step(lo,y)*step(y,31.2)); ink=max(ink,0.6*pplStroke(bn,P*0.5,f)*step(lo,y)*step(y,31.2));
          float o=max(max(ax-(y-29.9)*0.95,-v),30.6-y); c=mix(c,c*0.86,pfFill(o,f)); ink=max(ink,pplStroke(o,P*0.9,f)); if(h<0.58 && fract(h*41.0)>0.5){ float pk=max(abs(x-2.35)-0.68,abs(y-28.4)-0.8); ink=max(ink,0.8*pplStroke(pk,P*0.7,f)); } }
        return true; }
      if(k>23.5){ c=p87Acid(L.xyz,c); float st=0.0;
        if(leg){ ink=max(ink,0.6*pplStroke(L.z+0.15,P*0.8,0.7*fwidth(L.z)+0.003)*step(2.4,ax)); ink=max(ink,0.8*pplStroke(y-3.0,P,fy)); if(y<3.0) c=mix(c,vec3(0.72,0.77,0.84),0.5);
          if(h>0.84 && fr>0.5){ float d=(length(vec2((ax-2.05)/0.95,(y-10.9)/0.42))-1.0)*0.42; float s=pfFill(d,f); c=mix(c,mix(vSkn*0.92,CRM,pfFill(abs(fract(y*4.0)-0.5)*0.25-0.045,f)),s); ink=max(ink,0.8*pplStroke(d,P*0.7,f)); } return true; }
        if(skt){ if(fr>0.5) ink=max(ink,0.7*pplStroke(x,P*0.8,f)); return true; }
        if(slv){ ink=max(ink,0.8*pplStroke(y-20.1,P*0.8,fy)); return true; }
        ink=max(ink,0.8*pplStroke(y-22.3,P*0.8,fy));                                                                            // the short jacket: the band at its hem
        if(fr>0.5){ float w=0.7+1.4*smoothstep(24.0,32.8,y), d=(ax-w)*0.96, inO=pfFill(d,f); c=mix(c,tr,inO); float nk=pfOval(x,y,1.95,1.35), s=pfFill(nk,f); c=mix(c,pfSkin(x,y,fr,f,ink,s),s*inO); ink=max(ink,inO*pplStroke(nk,P,f)); ink=max(ink,pplStroke(d,P*1.1,f));
          float co=max(ax-w-1.15*smoothstep(30.1,30.9,y)*smoothstep(33.6,32.0,y),30.1+0.4*(ax-w)-y); co=max(co,-d); c=mix(c,c*0.84,pfFill(co,f)*(1.0-inO)); ink=max(ink,pplStroke(co,P,f)*(1.0-inO));
          float fl=max(abs(ax-2.72)-0.74,max(y-29.35,28.75-0.28*(1.0-abs(ax-2.72)/0.74)-y)); ink=max(ink,pplStroke(fl,P*0.9,f)); c=mix(c,CRM,pfFill(length(vec2(ax-2.72,y-28.85))-0.11,f));
          st=min(abs(pfSeg(q,vec2(2.05,28.6),vec2(1.6,22.4))),abs(pfSeg(q,vec2(3.4,28.6),vec2(3.0,22.4)))); ink=max(ink,0.7*pplStroke(st,P*0.6,f)*step(y,28.7)); float bt=length(vec2(ax-w-0.2,(fract((y-22.0)/1.9)-0.5)*1.9))-0.12; c=mix(c,CRM*0.85,pfFill(bt,f)*step(y,30.2)*step(0.0,x)); }
        else { ink=max(ink,0.8*max(pplStroke(y-29.5+0.02*ax*ax,P*0.8,f),pplStroke(pfSeg(q,vec2(2.3,29.4),vec2(1.5,22.4)),P*0.6,f))); ink=max(ink,pplStroke(y-32.7-0.05*ax*ax,P,f)*step(ax,2.6)); } { float s=pfFill((fr>0.5 ? 33.3 : 32.7+0.05*ax*ax)-y,f); c=mix(c,pfSkin(x,y,fr,f,ink,s),s); }
        return true; }
      if(k<11.5){                                                                                                              // the sweatshirt
        float sd=h>0.5 ? 1.0 : -1.0, X=x*sd, d; vec3 t1=p87Hue(h*11.0+0.3), t2=p87Hue(h*11.0+0.75); float v=fract(h*5.3);
        if(!slv && fr>0.5){ if(v>0.72){ c=mix(c,t1,pfFill((y-25.6-0.55*x*sd)*0.87,f)); float ed=abs(y-25.6-0.55*x*sd)*0.87-0.16; c=mix(c,vec3(0.02),pfFill(ed,f)); }                                    // (in two colours, cut across)
          else if(v>0.3){ vec2 a=vec2(X+1.35,y-27.6); float tri=max(-a.y-0.95,abs(a.x)*0.87+a.y*0.5-0.85), ci=length(vec2(X-1.6,y-25.4))-0.95, sq=abs(y-23.3-0.42*(abs(fract(x*0.62)*2.0-1.0)*2.0-1.0))*0.8-0.15; c=mix(c,t1,pfFill(tri,f)); c=mix(c,t2,pfFill(ci,f)); c=mix(c,vec3(0.02),pfFill(max(sq,ax-2.7),f)); ink=max(ink,0.5*max(pplStroke(tri,P*0.7,f),pplStroke(ci,P*0.7,f))); } }   // (shapes: a triangle, a ball, a zigzag; no words)
        ink=max(ink,0.8*pplStroke(y-(slv ? 21.9 : 18.9),P*0.8,fy));
        if(fem>0.5){ float E=(X<0.0 ? 31.7-0.8*X : 31.7-0.41*X)+0.5-0.5*smoothstep(-1.6,1.6,L.z); d=(E-y)*0.92+(slv && X<0.0 ? 9.0 : 0.0); } else d=slv ? 9.0 : pfOval(x,y,1.98,mix(0.55,1.2,smoothstep(-0.8,0.8,L.z)));
        float s=pfFill(d,f); c=mix(c,c*0.84,pfFill(abs(d-0.22)-0.22,f)); vec3 sk=pfSkin(x,y,fr,f,ink,s); if(fem>0.5 && X>0.0){ float str=abs(X-2.25+0.08*(y-31.0))-0.2; sk=mix(sk,vec3(0.025),pfFill(str,f)); ink=max(ink,s*0.5*pplStroke(str,P*0.6,f)); } c=mix(c,sk,s); ink=max(ink,max(pplStroke(d,P*1.1,f),0.6*pplStroke(d-0.44,P*0.6,f))); return true; }
      if(k<15.5){                                                                                                              // blouse, belt, and the jeans drawn up to the waist
        if(y<23.05){ c=p87Acid(L.xyz,tr); if(fr>0.5){ ink=max(ink,0.7*pplStroke(x-0.28*smoothstep(21.4,20.2,y),P*0.8,f)*step(19.3,y)); ink=max(ink,0.8*pplStroke(pfSeg(q,vec2(1.35,22.95),vec2(1.75,21.5)),P*0.8,f)); ink=max(ink,0.8*pplStroke(pfSeg(q,vec2(1.75,21.5),vec2(3.3,20.9)),P*0.8,f)); }
          else { float pk=max(abs(ax-1.95)-0.85,max(y-21.4,19.5-0.3*(1.0-abs(ax-1.95)/0.85)-y)); ink=max(ink,0.8*pplStroke(pk,P*0.8,f)); ink=max(ink,0.7*pplStroke(y-22.0-0.25*ax*0.4,P*0.7,f)); ink=max(ink,0.7*pplStroke(x,P*0.8,f)); } return true; }
        if(y<24.2){ c=h<0.4 ? vec3(0.02,0.018,0.022) : h<0.62 ? CRM : p87Hue(h*7.0); ink=max(ink,max(pplStroke(y-23.05,P,fy),pplStroke(y-24.2,P,fy)));
          if(fr>0.5){ float b=max(ax-0.72,abs(y-23.62)-0.46), g=abs(b+0.12)-0.12; c=mix(c,${bwG3(0xd8b04a)},pfFill(g,f)); ink=max(ink,0.8*pplStroke(g,P*0.7,f)); } return true; }
        if(fr>0.5){ float v=(ax-(y-30.6)*0.55)*0.88, s=pfFill(v,f)*step(30.6,y); c=mix(c,pfSkin(x,y,fr,f,ink,s),s); ink=max(ink,pplStroke(v,P,f)*step(30.6,y)); float o=max(max(ax-(y-29.3)*0.82,-v),30.1-y); c=mix(c,c*0.88,pfFill(o,f)); ink=max(ink,0.9*pplStroke(o,P*0.9,f)); ink=max(ink,0.7*pplStroke(ax-0.26,P*0.6,f)*step(y,30.6)); ink=max(ink,0.4*pfGather(x,y+0.8,fr,h,f)); }
        return true; }
      // the jacket, open: lapels, what is under it, one button low down, pockets; its sleeves pushed up, the lining turned out
      if(slv || leg || skt){ if(slv && fem<0.5){ c=mix(c,mix(c,CRM,0.62),pfFill(y-22.5,fy)); ink=max(ink,0.8*pplStroke(y-22.5,P*0.8,fy)); } return true; }
      if(fr>0.5){ float t=clamp((y-22.6)/10.6,0.0,1.0), w=2.25*pow(t,0.86), u=clamp((y-24.6)/5.6,0.0,1.0), up=step(22.6,y), e=y<30.9 ? 1.32*pow(u,0.72) : y<31.12 ? mix(1.32,0.7,(y-30.9)*4.5) : mix(1.1,0.85,clamp((y-31.12)*0.5,0.0,1.0)), dO=(ax-w)*0.95, dL=(ax-w-e)*0.95, inO=pfFill(dO,f)*up;
        c=mix(c,c*0.86,pfFill(dL,f)*up); vec3 un=fem>0.5 ? mix(tr,CRM,step(0.55,h)) : tr; float nk=fem>0.5 ? (ax-(y-29.9)*0.5)*0.9+9.0*step(y,29.9) : pfOval(x,y,1.95,1.25), s=pfFill(nk,f); c=mix(c,un,inO); c=mix(c,pfSkin(x,y,fr,f,ink,s*inO),s*inO); ink=max(ink,inO*max(pplStroke(nk,P,f),fem>0.5 ? 0.0 : 0.6*pplStroke(nk-0.32,P*0.6,f)));
        ink=max(ink,up*max(pplStroke(dL,P*1.1,f),pplStroke(dO,P*1.1,f))); ink=max(ink,(1.0-up)*pplStroke(x-0.24-1.6*pow(clamp((21.8-y)/3.4,0.0,1.0),2.0),P,f)); ink=max(ink,pplStroke(pfSeg(q,vec2(w+0.72,30.75),vec2(w+1.3,31.05)),P*0.8,f)*(1.0-inO));
        float bn=length(vec2(x+0.28,y-21.9))-0.2; c=mix(c,fem>0.5 ? ${bwG3(0xd8b04a)} : c*0.45,pfFill(bn,f)); ink=max(ink,0.8*pplStroke(bn,P*0.6,f)); ink=max(ink,max(pplStroke(pfSeg(q,vec2(1.9,21.4),vec2(3.75,21.1)),P*1.2,f),pplStroke(pfSeg(vec2(x,y),vec2(2.35,29.0),vec2(3.5,29.2)),P*1.1,f)*(1.0-fem))); }
      else { float nb=32.9+0.05*ax*ax, s=pfFill(nb-y,f); ink=max(ink,max(0.75*pplStroke(x,P*0.8,f)*step(y,32.6),pplStroke(y-nb,P,f)*step(ax,2.6))); c=mix(c,pfSkin(x,y,fr,f,ink,s),s); }
      { float s=pfFill(33.3-y,f)*fr; c=mix(c,pfSkin(x,y,fr,f,ink,s),s); }                                                      // (above the collar it is the neck)
      return true; }
  `;
