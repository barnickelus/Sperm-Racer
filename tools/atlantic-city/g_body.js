  // ================= A BODY WITH WEIGHT =================
  // "I think youre trying to puppet the look of gravity when a force needs to be applied and force the skeletal framework to hold to
  // look natural" (the steward, 24 December 2026, of people a bird knocks into). Until then a knock played a movement written by hand.
  // Here it is a force. The body is weights at its joints (the hips, the two shoulders, the head, the elbows, the hands), in the
  // shares of a body's weight that Dempster's and Winter's tables give, joined by bones that keep their length. Gravity pulls at every
  // one of them. The bird's blow is a push, at the height and on the side where it struck. The muscles are turning forces at the
  // joints, each with a limit, and what a joint pushes one way pushes back the other; they answer a tenth of a second late, as ours do.
  // The feet push back at the ground through the legs, within the length of a foot and what a sole can hold. When the weight goes
  // past the feet a foot has to go out and catch it: nobody wrote the step, it is taken because they would fall.
  // A leg can push, never pull: when it is too short for where the hips have gone, its foot leaves the ground and comes along until the
  // other one has landed.
  // (What is simplified, honestly: the legs weigh nothing of their own, so a foot in the air is carried to its place, not swung there;
  // and who is past what any step could catch is held back a little, as by a hand at the collar. Only a bird out of a dive takes that hand away: fall, below.)
  // Metres, kilograms, seconds. One unit of the game is 0.044 m. BODY knows nothing of the game: body-test.mjs runs it alone.
  const BODY=(()=>{
    const G=9.81, U=0.044, DT=1/600, LAG=0.09, AH=0.7, REST=0.95;   // AH: standing, the drawn figure's hips are so many of its units ahead of its ankles; REST: where they come to rest
    const cl=(x,a,b)=>x<a?a:x>b?b:x, ss=(a,b,x)=>{ x=cl((x-a)/(b-a),0,1); return x*x*(3-2*x); }, wr=a=>{ a=(a+Math.PI)%(2*Math.PI); return (a<0?a+2*Math.PI:a)-Math.PI; };
    const pt=(x,y,z,m)=>({x,y,z,vx:0,vy:0,vz:0,fx:0,fy:0,fz:0,m,ox:x,oy:y,oz:z});
    const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]], dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]), unit=a=>{ const l=len(a)||1; return [a[0]/l,a[1]/l,a[2]/l]; };
    // (a foot rolls over the ball, or over the heel: where its ankle is then, ahead of where it stood flat, and how high. The figure's own numbers: acwRoll)
    const roll=(t,k)=>{ const o=t>0 ? 2.1 : -1.35, c=Math.cos(t), s=Math.sin(t); return [(o+1.7*s-c*o)*k, (1.7*c+s*o)*k]; };

    // o: sc (size, 1 a grown person), hy (hips' height on the figure, 20.4), fat, old (0 to 1), hd (which way they face), v (their pace, units a
    // second), feet: [[ahead, up, pitch, in the air], the other] on the figure, dip (hips lower than standing), home [x, z, hd] of where they belong, less where they are (units)
    // open(x, z): may a person be there (units, from where they are); floor(x, z): the ground's height there, less that here
    function make(o){
      const sc=o.sc||1, k=U*sc, hy=o.hy||20.4, fat=Math.max(o.fat||0,0), kid=sc<0.75, M=74*Math.pow(sc,2.4)*(1+0.34*fat), old=o.old||0;
      const y0=(hy+(o.dip||0))*k, tr=(31-hy)*k, sh=4.1*k, f=[Math.sin(o.hd),0,Math.cos(o.hd)], r=[Math.cos(o.hd),0,-Math.sin(o.hd)], v=(o.v||0)*U;
      const b={sc,k,M,kid,hy,y0:hy*k,tr,sh,ts:Math.sqrt(hy*k/0.9),nk:5*k,ua:6.7*k,fa:6.6*k,hw:1.95*k,lmax:o.lmax ? o.lmax*k : (hy-1.7)*k*1.0005,str:(1-0.3*old)*(kid?0.9:1),yaw:o.hd,yv:0,t:0,acc:0,hist:[],push:[],home:o.home||[0,0,o.hd],open:o.open||null,floor:o.floor||null,face:null,ref:null,calm:0,aw:0,steps:0,done:false,share:0.5,wob:0,stat:{tilt:0,low:1,bone:0,mu:0}};
      b.P=pt(0,y0,0,0.459*M); b.S=[-1,1].map(s=>pt(r[0]*s*sh,y0+tr,r[2]*s*sh,0.157*M)); b.H=pt(0,y0+tr+b.nk,0,0.081*M);
      b.E=[-1,1].map((s,i)=>pt(b.S[i].x+r[0]*s*0.03*sc,y0+tr-b.ua,b.S[i].z+r[2]*s*0.03*sc,0.022*M)); b.W=[-1,1].map((s,i)=>pt(b.E[i].x+f[0]*0.05*sc,y0+tr-b.ua-b.fa,b.E[i].z+f[2]*0.05*sc,0.014*M));
      b.twist=0; b.all=[b.P,...b.S,b.H,...b.E,...b.W]; for(const p of b.all){ p.x+=f[0]*AH*k; p.z+=f[2]*AH*k; p.ox=p.x; p.oz=p.z; } b.mt=b.all.reduce((a,p)=>a+p.m,0); for(const p of b.all){ p.vx=f[0]*v; p.vz=f[2]*v; }
      b.F=[-1,1].map((s,i)=>{ const q=(o.feet||[])[i]||[0,1.7,0,0], a=roll(q[2]||0,k), ah=q[0]*k-a[0]; return {s,x:r[0]*s*b.hw+f[0]*ah,z:r[2]*s*b.hw+f[2]*ah,y:q[3]?q[1]*k-a[1]:0,pit:q[2]||0,yaw:o.hd,on:!q[3],since:0,ax:0,ay:0,az:0}; });
      { const i=b.F.findIndex(q=>!q.on); if(i>=0){ const q=b.F[i]; if(!b.F[1-i].on){ q.on=true; q.y=0; b.F[1-i].on=true; b.F[1-i].y=0; } else b.go={i,t:0,T:0.24,x:q.x,z:q.z,h:q.y,yaw:q.yaw,p0:q.pit,kind:'catch',tx:q.x+f[0]*0.15,tz:q.z+f[2]*0.15,ty:o.hd}; } }
      b.gy=(x,z)=>b.floor ? b.floor(x/U,z/U)*U : 0; ankles(b); return b; }

    // a push: so many newton-seconds, spread over a twentieth of a second, at a height (units above the ground) and so far to one side of the middle (units, + to the figure's x)
    function hit(b, jx, jy, jz, h, off, T){ b.push.push({jx,jy,jz,h:h*U,off:(off||0)*U,t:0,T:T||0.05}); b.calm=0; b.ref=null; b.done=false; b.end=0; b.wake=b.t; }

    function ankles(b){ for(const q of b.F){ const a=roll(q.pit,b.k); q.ax=q.x+Math.sin(q.yaw)*a[0]; q.az=q.z+Math.cos(q.yaw)*a[0]; q.ay=q.y+a[1]+b.gy(q.x,q.z); } }

    // a turning force t (a vector, newton-metres) on the bone from a to c, taken as two equal and opposite pushes at its ends
    const turn=(a,c,t,w)=>{ const d=[c.x-a.x,c.y-a.y,c.z-a.z], l2=dot(d,d)||1e-6, F=cross(t,d); c.fx+=F[0]/l2; c.fy+=F[1]/l2; c.fz+=F[2]/l2; a.fx-=F[0]/l2; a.fy-=F[1]/l2; a.fz-=F[2]/l2; };
    const cap=(t,m)=>{ const l=len(t); return l>m ? [t[0]*m/l,t[1]*m/l,t[2]*m/l] : t; };
    // the turning force that brings a bone's direction d to the direction w, against how fast it turns (om); I: how hard it is to turn; n: how briskly; lim: all the muscle has
    const muscle=(d,w,om,I,n,z,lim)=>{ const c=cross(d,w), s=len(c), a=Math.atan2(s,dot(d,w)), g=s>1e-6 ? a/s : 0, kk=I*n*n, kc=2*z*I*n; return cap([kk*g*c[0]-kc*om[0],kk*g*c[1]-kc*om[1],kk*g*c[2]-kc*om[2]],lim); };
    const spin=(a,c)=>{ const d=[c.x-a.x,c.y-a.y,c.z-a.z], l2=dot(d,d)||1e-6, w=cross(d,[c.vx-a.vx,c.vy-a.vy,c.vz-a.vz]); return [w[0]/l2,w[1]/l2,w[2]/l2]; };
    const rod=(a,c,l)=>{ const dx=c.x-a.x, dy=c.y-a.y, dz=c.z-a.z, d=Math.hypot(dx,dy,dz)||1e-6, wa=1/a.m, wc=1/c.m, e=(d-l)/d/(wa+wc); a.x+=dx*e*wa; a.y+=dy*e*wa; a.z+=dz*e*wa; c.x-=dx*e*wc; c.y-=dy*e*wc; c.z-=dz*e*wc; };

    // where the feet can hold the weight: the line between the two that stand, and a foot's length and breadth about it. Returns the nearest place to
    // (x, z) that they reach, how far off it is, and how much of the weight is on the second foot
    function hold(b, x, z, slack){ const k=b.k, on=b.F.filter(q=>q.on); if(!on.length) return null; const c=on.map(q=>[q.x+Math.sin(q.yaw)*1.25*k,q.z+Math.cos(q.yaw)*1.25*k]); let a=0, cx=c[0][0], cz=c[0][1];
      if(on.length>1){ const dx=c[1][0]-cx, dz=c[1][1]-cz, l2=dx*dx+dz*dz||1e-6; a=cl(((x-cx)*dx+(z-cz)*dz)/l2,0,1); cx+=dx*a; cz+=dz*a; }
      const y=on.length>1 ? on[0].yaw+wr(on[1].yaw-on[0].yaw)*a : on[0].yaw, s=Math.sin(y), co=Math.cos(y), ex=x-cx, ez=z-cz, u=ex*s+ez*co, w=ex*co-ez*s, u1=cl(u,-(2.45-slack)*k,(2.45-slack)*k), w1=cl(w,-(0.85-0.4*slack)*k,(0.85-0.4*slack)*k);
      return {x:cx+u1*s+w1*co,z:cz+u1*co-w1*s,out:Math.hypot(u-u1,w-w1),a:on.length>1 ? a : on[0]===b.F[1] ? 1 : 0,n:on.length}; }

    function plan(b, c, xi, om){ // which foot goes, and where to: under where the weight will be when it gets there
      const f=[Math.sin(b.yaw),Math.cos(b.yaw)], r=[f[1],-f[0]], k=b.k; let best=null;
      for(let i=0;i<2;i++){ const q=b.F[i], st=b.F[1-i]; if(!st.on || st.trail) continue; const T0=0.2*b.ts, g=Math.exp(om*T0), px=st.x+f[0]*1.25*k, pz=st.z+f[1]*1.25*k, X=px+(xi[0]-px)*g, Z=pz+(xi[1]-pz)*g, L=aim(b,i,X,Z,T0), d=Math.hypot(L[0]-q.x,L[1]-q.z), share=i ? b.share : 1-b.share;
        const cost=L[2]*2.2+d*0.5+share*0.22+(b.last===i ? 0.45 : 0); if(!best || cost<best.cost) best={i,cost,L,d}; }
      return best; }
    function aim(b, i, X, Z, T){ const q=b.F[i], st=b.F[1-i], k=b.k, f=[Math.sin(b.yaw),Math.cos(b.yaw)], r=[f[1],-f[0]], s=q.s; let ex=X-b.cx, ez=Z-b.cz; const e=Math.hypot(ex,ez)||1; { const a=(0.03+0.1*b.sp)*b.y0/0.9; X+=ex/e*a; Z+=ez/e*a; }
      let x=X+r[0]*s*b.hw*0.7-f[0]*1.25*k, z=Z+r[1]*s*b.hw*0.7-f[1]*1.25*k, miss=0; const lat=((x-st.x)*r[0]+(z-st.z)*r[1])*s, mn=2.6*k; if(lat<mn){ x+=r[0]*s*(mn-lat); z+=r[1]*s*(mn-lat); miss+=mn-lat; }   // (one leg does not go through the other)
      const hx=b.P.x+b.P.vx*T*1.15+r[0]*s*b.hw, hz=b.P.z+b.P.vz*T*1.15+r[1]*s*b.hw, far=Math.sqrt(b.lmax*b.lmax-Math.pow(0.88*b.y0-1.7*b.k,2)), dx=x-hx, dz=z-hz, d=Math.hypot(dx,dz); if(d>far){ x=hx+dx*far/d; z=hz+dz*far/d; miss+=d-far; }
      { const ex=x-st.x, ez=z-st.z, e=Math.hypot(ex,ez), m=0.92*b.y0; if(e>m){ x=st.x+ex*m/e; z=st.z+ez*m/e; miss+=e-m; } }
      if(b.open){ for(let n=0;n<6 && !b.open(x/U,z/U);n++){ x+=(st.x-x)*0.3; z+=(st.z-z)*0.3; } }
      return [x,z,miss]; }

    function reach1(b, q){ const {P,k}=b, a=roll(q.pit,k), s=Math.sin(b.yaw), c=Math.cos(b.yaw), sy=Math.sin(q.yaw), cy=Math.cos(q.yaw), hx=P.x+c*q.s*b.hw, hz=P.z-s*q.s*b.hw, y=P.y-b.gy(P.x,P.z)-q.y-a[1], far=Math.sqrt(Math.max(0.01,b.lmax*b.lmax*0.998-y*y)), dx=q.x+sy*a[0]-hx, dz=q.z+cy*a[0]-hz, d=Math.hypot(dx,dz); if(d>far){ q.x-=dx*(1-far/d); q.z-=dz*(1-far/d); } }

    function trunk(b){ const {P,S,H}=b, side=Math.hypot(b.tr,b.sh); rod(P,S[0],side); rod(P,S[1],side); rod(S[0],S[1],2*b.sh);
        { const mx=(S[0].x+S[1].x)/2, my=(S[0].y+S[1].y)/2, mz=(S[0].z+S[1].z)/2, dx=H.x-mx, dy=H.y-my, dz=H.z-mz, d=Math.hypot(dx,dy,dz)||1e-6, wh=1/H.m, ws=0.25/S[0].m+0.25/S[1].m, e=(d-b.nk)/d/(wh+ws); H.x-=dx*e*wh; H.y-=dy*e*wh; H.z-=dz*e*wh; for(const s of S){ const w=0.5/s.m; s.x+=dx*e*w; s.y+=dy*e*w; s.z+=dz*e*w; } } }
    function blow(b, h, gy, f){ const {P,S,H,M}=b;
      for(let i=b.push.length;i--;){ const p=b.push[i]; p.t+=h; const w=Math.min(h,Math.max(0,p.T-p.t+h))/p.T/h*2*Math.pow(Math.sin(Math.PI*cl(p.t/p.T,0,1)),2), l=(p.h-(P.y-gy))/b.tr, hd=0.4*ss(1.05,1.35,l), up1=cl(l,0,1)*(1-hd), lo=(1-cl(l,0,1))*(1-hd), sd=cl(0.5+0.5*p.off/b.sh,-0.25,1.25);
        for(const [q,a] of [[H,hd],[S[0],up1*(1-sd)],[S[1],up1*sd],[P,lo]]){ q.fx+=p.jx*w*a; q.fy+=p.jy*w*a; q.fz+=p.jz*w*a; } b.yt=(b.yt||0)+0; b.yv+=-(p.off*(p.jx*f[0]+p.jz*f[2]))*w*lo*h/(0.012*M); if(p.t>=p.T) b.push.splice(i,1); } }
    // the head on its neck: the muscles hold it level and over the trunk (ox, oz: or that much off it)
    function neck(b, m, td, tw, late, ox, oz, limp){ const {P,H,M}=b, hd=unit([H.x-m.x,H.y-m.y,H.z-m.z]), hw=spin(m,H), a=Math.acos(cl(dot(hd,td),-1,1)), lv=0.55*(1-(limp||0)), t=muscle(hd,unit([td[0]*(1-lv)+ox,lv+td[1]*(1-lv),td[2]*(1-lv)+oz]),[hw[0]-tw[0]*0.6,hw[1]-tw[1]*0.6,hw[2]-tw[2]*0.6],0.081*M*b.nk*b.nk,a>0.55 ? 26 : 13*(0.45+0.55*late),0.55,(a>0.55 ? 1.2 : 0.42)*M*b.sc); turn(m,H,t); turn(P,m,[-t[0],-t[1],-t[2]]); }
    // an arm: the upper one is brought to the direction w, the forearm to g (or as it hangs), so far braced (e), within what the joints let it
    function arm(b, i, w, g, e, n, td, tw, bar, fw, react){ const {S,E,W,M,F}=b, s=F[i].s, a=S[i], el=E[i], ha=W[i], ud=unit([el.x-a.x,el.y-a.y,el.z-a.z]), fd=unit([ha.x-el.x,ha.y-el.y,ha.z-el.z]), uw=spin(a,el), fv=spin(el,ha), Iu=(0.022+0.022)*M*b.ua*b.ua, If=0.014*M*b.fa*b.fa;
        const tf=muscle(fd,g ? g : unit([ud[0]*(1-0.25*e)+fw[0]*(0.16+0.5*e),ud[1]*(1-0.25*e)+fw[1]*(0.16+0.5*e)+0.25*e,ud[2]*(1-0.25*e)+fw[2]*(0.16+0.5*e)]),[fv[0]-uw[0]*0.7,fv[1]-uw[1]*0.7,fv[2]-uw[2]*0.7],If,8+6*e,0.5,0.2*M*b.sc), tu=muscle(ud,w,[uw[0]-tw[0]*0.5,uw[1]-tw[1]*0.5,uw[2]-tw[2]*0.5],Iu,n,0.45,0.62*M*b.str*b.sc);
        { const x=dot(ud,bar)*s, z=dot(ud,fw); if(x<0.02){ const q=cross(ud,[bar[0]*s,bar[1]*s,bar[2]*s]), g=Iu*900*(0.02-x); for(let j=0;j<3;j++) tu[j]+=q[j]*g-uw[j]*Iu*12; } if(z<-0.75){ const q=cross(ud,fw), g=Iu*700*(-0.75-z); for(let j=0;j<3;j++) tu[j]+=q[j]*g; } }   // (an arm does not go into the ribs, nor farther back than a shoulder lets it)
        { const x=dot(fd,fw)-dot(ud,fw), z=dot(fd,ud); if(x<0 && z<0.995){ const q=cross(fd,unit([ud[0]+fw[0]*0.15,ud[1]+fw[1]*0.15,ud[2]+fw[2]*0.15])), g=If*900; for(let j=0;j<3;j++) tf[j]+=q[j]*g-(fv[j]-uw[j])*If*18; } }   // (nor does an elbow bend the wrong way)
        turn(el,ha,tf); turn(a,el,[tu[0]-tf[0],tu[1]-tf[1],tu[2]-tf[2]]); for(let j=0;j<3;j++) react[j]-=tu[j]; }

    function tick(b, h){ if(b.fl) return fallTick(b,h);
      const {P,S,H,E,W,F,k,M,all}=b, f=[Math.sin(b.yaw),0,Math.cos(b.yaw)], r=[f[2],0,-f[0]], up=[0,1,0]; b.t+=h;
      // the weight, where it is and where it is going (a tenth of a second ago is what the muscles know of it)
      let cx=0, cy=0, cz=0, vx=0, vy=0, vz=0; for(const p of all){ cx+=p.x*p.m; cy+=p.y*p.m; cz+=p.z*p.m; vx+=p.vx*p.m; vy+=p.vy*p.m; vz+=p.vz*p.m; p.fx=0; p.fy=-G*p.m; p.fz=0; } const mt=b.mt; cx/=mt; cy/=mt; cz/=mt; vx/=mt; vy/=mt; vz/=mt; b.cx=cx; b.cz=cz; b.sp=Math.hypot(vx,vz);
      const gy=b.gy(P.x,P.z), om=Math.sqrt(G/Math.max(0.4*b.y0,cy-gy)), now=[cx+vx/om,cz+vz/om]; b.hist.push(now); const xi=b.hist.length>LAG*b.ts/h ? b.hist.shift() : b.hist[0];
      // the blow
      blow(b,h,gy,f);
      // the feet: do they still hold it? If not, one has to go
      const need=hold(b,xi[0],xi[1],0.35), out=need ? need.out : 0; b.wob+=(cl(out*9+Math.hypot(xi[0]-(b.ref?b.ref[0]:(F[0].x+F[1].x)/2),xi[1]-(b.ref?b.ref[1]:(F[0].z+F[1].z)/2))*2.2-0.2,0,1)-b.wob)*h*(b.wob<0.5 ? 14 : 5);
      const tr=F.find(q=>q.trail); if((!b.go || b.go.wait) && !b.end && need && (tr || out>0.004 && b.t-(b.wake||0)>0.1*b.ts && b.t-Math.max(F[0].since,F[1].since)>0.05*b.ts)){ b.go=null; const p=plan(b,[cx,cz],xi,om); if(p){ const q=F[p.i]; b.go={i:p.i,t:0,T:(0.17+0.12*Math.min(1,p.d/0.5))*b.ts,x:q.x,z:q.z,h:q.y,yaw:q.yaw,p0:q.pit,kind:'catch',tx:p.L[0],tz:p.L[1],ty:b.yaw}; q.on=false; q.trail=false; b.last=p.i; b.steps++; b.calm=0; b.ref=null; } }
      if(b.go && b.go.wait){ const g=b.go, st=F[1-g.i], w=b.k; b.ref=[st.x+Math.sin(st.yaw)*1.1*w-Math.cos(st.yaw)*st.s*0.35*w,st.z+Math.cos(st.yaw)*1.1*w+Math.sin(st.yaw)*st.s*0.35*w]; g.wait+=h; if(b.share*(st===F[1]?1:-1)+(st===F[1]?0:1)>0.6 && Math.hypot(xi[0]-b.ref[0],xi[1]-b.ref[1])<0.09*b.sc || g.wait>0.7) g.wait=0; }
      if(b.go && !b.go.wait){ const g=b.go, q=F[g.i], st=F[1-g.i]; g.t+=h*(st.trail ? 1.7 : 1); const u=cl(g.t/g.T,0,1);
        if(g.kind==='catch' && u<0.7){ const T=Math.max(0,g.T-g.t), e=Math.exp(om*T), px=st.x+f[0]*1.25*k, pz=st.z+f[2]*1.25*k, L=aim(b,g.i,px+(xi[0]-px)*e,pz+(xi[1]-pz)*e,T), a=1-Math.exp(-h*30); g.tx+=(L[0]-g.tx)*a; g.tz+=(L[1]-g.tz)*a; g.ty=b.yaw; }
        const s=u*u*u*(10-15*u+6*u*u), D=Math.hypot(g.tx-g.x,g.tz-g.z), fw=((g.tx-g.x)*f[0]+(g.tz-g.z)*f[2])/Math.max(D,0.02), big=Math.min(1,D/0.35); q.on=false; q.x=g.x+(g.tx-g.x)*s; q.z=g.z+(g.tz-g.z)*s; q.yaw=g.yaw+wr(g.ty-g.yaw)*s;
        q.y=g.h*(1-ss(0,0.7,u))+(0.028+0.06*big)*b.sc*Math.sin(Math.PI*Math.pow(u,0.8)); q.pit=g.p0*(1-ss(0,0.5,u))+0.5*big*Math.sin(Math.PI*cl(u*1.35,0,1))*(0.4+0.6*Math.abs(fw))+(fw>0 ? -0.2 : 0.3)*big*Math.abs(fw)*ss(0.65,1,u);
        reach1(b,q);   // (a foot in the air goes no farther than its leg)
        if(u>=1){ if(g.kind==='tidy' && b.tid) b.ref=[b.tid.x+Math.sin(b.tid.y)*REST*k,b.tid.z+Math.cos(b.tid.y)*REST*k]; q.on=true; q.y=0; q.since=b.t; q.lp=q.pit; b.go=null; } }
      if(tr && tr.trail){ tr.y+=(0.022*b.sc-tr.y)*h*20; tr.pit+=(0.8-tr.pit)*h*10; reach1(b,tr); }   // (the foot that was left behind comes along, toe down)
      // the legs: they push the hips up and away from where the feet bear on the ground, never pull
      const on=F.filter(q=>q.on); let reach=9; for(const q of on){ const hx=P.x+r[0]*q.s*b.hw, hz=P.z+r[2]*q.s*b.hw, a=roll(cl(q.pit,-0.2,0.9),k), d2=(hx-q.ax)**2+(hz-q.az)**2; reach=Math.min(reach,Math.sqrt(Math.max(0.05,b.lmax*b.lmax-d2))+a[1]+b.gy(q.x,q.z)-gy); }
      const give=(0.055*b.wob+(b.go && b.go.kind==='catch' ? 0.015 : 0))*b.y0, want=Math.min(b.y0-give,reach-0.004);
      if(on.length){ const n=14/b.ts, Fy=cl(mt*(G+n*n*(want+gy-P.y)-2*0.75*n*P.vy),0,(b.sure ? 3.4 : 2.3*b.str)*M*G), rx=b.ref ? b.ref[0] : (F[0].x+F[1].x)/2+f[0]*REST*k, rz=b.ref ? b.ref[1] : (F[0].z+F[1].z)/2+f[2]*REST*k, g=b.go ? b.go.kind==='catch' ? 0.35 : b.go.wait ? 1.7 : 0.8 : 0.8, ux=(xi[0]-rx)*g, uz=(xi[1]-rz)*g, ul=Math.hypot(ux,uz), um=b.go && b.go.kind==='tidy' ? Math.min(1,0.17*b.y0/(ul||1)) : 1, c=hold(b,xi[0]+ux*um,xi[1]+uz*um,0);
        const a=1-Math.exp(-h*26/b.ts); b.share+=(c.a-b.share)*a; b.qx=b.qx==null ? c.x : b.qx+(c.x-b.qx)*a; b.qz=b.qz==null ? c.z : b.qz+(c.z-b.qz)*a; const at=hold(b,b.qx,b.qz,-0.05); b.qx=at.x; b.qz=at.z;
        const hh=Math.max(0.3*b.y0,P.y-gy); b.Fy=Fy; b.lx=Fy*(P.x-b.qx)/hh; b.lz=Fy*(P.z-b.qz)/hh; P.fy+=Fy; } else { b.Fy=0; b.lx=b.lz=0; b.qx=b.qz=null; }
      // the back: the muscles about the hips hold the trunk up; it tips into a fall to throw the hips the other way. What turns the trunk turns the legs the other way, and the ground takes it
      const m={x:(S[0].x+S[1].x)/2,y:(S[0].y+S[1].y)/2,z:(S[0].z+S[1].z)/2,vx:(S[0].vx+S[1].vx)/2,vy:(S[0].vy+S[1].vy)/2,vz:(S[0].vz+S[1].vz)/2,fx:0,fy:0,fz:0}, td=unit([m.x-P.x,m.y-P.y,m.z-P.z]), tw=spin(P,m), late=b.t-(b.wake||0)>LAG*b.ts ? 1 : 0.35, It=0.118*M*Math.pow(b.tr/0.47,2);
      { const qx=need ? xi[0]-need.x : 0, qz=need ? xi[1]-need.z : 0, q=Math.hypot(qx,qz)||1, a=Math.min(0.3,q*1.3)*(b.go ? 0.5 : 1), t=muscle(td,unit([qx/q*a+f[0]*0.02,1,qz/q*a+f[2]*0.02]),tw,It,9.5*late/b.ts,0.8,2.6*M*b.str*b.sc); b.tt=t; turn(P,m,t);
        if(on.length){ const c=[P.x-b.qx,P.y-gy,P.z-b.qz], l2=dot(c,c), R=cross([-t[0],-t[1],-t[2]],c); b.lx+=R[0]/l2; b.lz+=R[2]/l2; } }
      { const l=Math.hypot(b.lx,b.lz), mx=0.75*b.Fy; b.stat.mu=Math.max(b.stat.mu,b.Fy>1 ? l/b.Fy : 0); if(l>mx && l>0){ b.lx*=mx/l; b.lz*=mx/l; } P.fx+=b.lx; P.fz+=b.lz;
        // (the hand at the collar: the one force here that is not theirs, nor the ground's)
        const h0=(b.sure ? 0.1 : 0.3)*b.y0; if(b.sure && b.sp>1.3){ const e=Math.min(1.6,(b.sp-1.3)*2.2)/b.sp; for(const p of all){ p.fx-=vx*e*p.m; p.fz-=vz*e*p.m; } }   // (sure: whoever is to stagger and keep their feet, g_slam.js, is steadied sooner, and does not run away with it across the boards; and the leg they come down on holds, old as it may be)
        if(need && out>h0){ const e=(out-h0)*mt*10, x=xi[0]-need.x, z=xi[1]-need.z, q=Math.hypot(x,z)||1; b.stat.hand=Math.max(b.stat.hand||0,e/M/G); for(const p of all){ p.fx-=x/q*e*p.m/mt; p.fz-=z/q*e*p.m/mt; } } }   // (a sole holds three quarters of what presses on it, no more)
      // the head on its neck: it is left behind, and then held level
      neck(b,m,td,tw,late,0,0);
      // the arms hang, and are thrown about; then they go out, to the side and against the fall, to hold the balance
      const bar=unit([S[1].x-S[0].x,S[1].y-S[0].y,S[1].z-S[0].z]), fw=cross(bar,td), fall=need && out>0 ? [xi[0]-need.x,0,xi[1]-need.z] : [vx*0.12,0,vz*0.12], fl=Math.min(1,len(fall)*5), fu=unit(fall); let react=[0,0,0];
      for(let i=0;i<2;i++){ const s=F[i].s, e=b.wob*(late>0.5 ? 1 : 0), side=dot(fu,bar)*s*fl, fwd=dot(fu,fw)*fl, ou=0.09+e*(0.75-0.55*side), fo=0.02+e*(0.32-0.5*fwd), n=4.5+7.5*e, w=unit([-td[0]+bar[0]*s*ou+fw[0]*fo,-td[1]+bar[1]*s*ou+fw[1]*fo+e*Math.max(0,0.5-0.8*side)*0.9,-td[2]+bar[2]*s*ou+fw[2]*fo]);
        // (mill: the arms go round and round, one behind the other, to pull the rest of them back; paw: both hands to the face, where something is. g_slam.js)
        let g=null, e1=e, n1=n; if(b.mill>0){ const a=b.t*15+i*Math.PI, q=unit([fw[0]*Math.cos(a)+bar[0]*s*0.45+td[0]*Math.sin(a),fw[1]*Math.cos(a)+td[1]*Math.sin(a),fw[2]*Math.cos(a)+bar[2]*s*0.45+td[2]*Math.sin(a)]); for(let j=0;j<3;j++) w[j]+=(q[j]-w[j])*b.mill; e1=e*(1-b.mill)+0.1; n1=n+16*b.mill; }
        if(b.paw>0){ const c=Math.sin(b.t*13+i*2.2)*0.16, q=unit([fw[0]*0.8+bar[0]*s*0.5,0.35+c,fw[2]*0.8+bar[2]*s*0.5]), to=unit([H.x+bar[0]*s*1.6*k+fw[0]*2.6*k-E[i].x,H.y+(1+5*c)*k-E[i].y,H.z+bar[2]*s*1.6*k+fw[2]*2.6*k-E[i].z]); for(let j=0;j<3;j++) w[j]+=(q[j]-w[j])*b.paw; g=unit([-td[0]+(to[0]+td[0])*b.paw,-td[1]+(to[1]+td[1])*b.paw,-td[2]+(to[2]+td[2])*b.paw]); e1=0.6; n1=13; }
        arm(b,i,w,g,e1,n1,td,tw,bar,fw,react); }
      turn(P,m,react); for(const s of S){ s.fx+=m.fx/2; s.fy+=m.fy/2; s.fz+=m.fz/2; }
      // the twist of the shoulders over the hips, and the hips over the feet
      { const ys=Math.atan2(-bar[2],bar[0]), a=wr(ys-b.yaw), w=spin(S[0],S[1])[1], I=2*0.157*M*b.sh*b.sh, ax=dot(react,up), T=cl(-I*81*a-2*0.6*I*9*(w-b.yv),-0.8*M*b.sc,0.8*M*b.sc), q=(T+ax*0.8)/(2*b.sh); S[1].fx+=bar[2]*q; S[1].fz-=bar[0]*q; S[0].fx-=bar[2]*q; S[0].fz+=bar[0]*q;
        const Ip=0.012*M*b.sc*b.sc, my=on.length>1 ? on[0].yaw+wr(on[1].yaw-on[0].yaw)/2 : on.length ? on[0].yaw : b.yaw, to=b.face!=null ? my+cl(wr(b.face-my),-0.45,0.45) : my, tq=on.length ? cl(Ip*90*wr(to-b.yaw)-2*Ip*9*b.yv,-0.45*M*b.sc,0.45*M*b.sc) : 0; b.yv+=(-T+tq)*h/Ip; b.yaw+=b.yv*h; b.twist=a; }
      // they go where the forces take them, and the bones hold
      for(const p of all){ p.ox=p.x; p.oy=p.y; p.oz=p.z; p.vx+=p.fx/p.m*h; p.vy+=p.fy/p.m*h; p.vz+=p.fz/p.m*h; p.x+=p.vx*h; p.y+=p.vy*h; p.z+=p.vz*h; }
      for(let n=0;n<5;n++){ trunk(b);
        for(let i=0;i<2;i++){ rod(S[i],E[i],b.ua); rod(E[i],W[i],b.fa); }
        // (a leg is no longer than it is. First the heel comes up, or the toe; then the hips have to go down to it)
        for(const q of F){ if(!q.on) continue; const hx=P.x+r[0]*q.s*b.hw, hz=P.z+r[2]*q.s*b.hw; if(n===0){ const ahead=(hx-q.x)*Math.sin(q.yaw)+(hz-q.z)*Math.cos(q.yaw); let t=0, d=0; for(;t<1.0;t+=0.04){ const a=roll(t,k); d=Math.hypot(hx-q.x-Math.sin(q.yaw)*a[0],P.y-a[1]-b.gy(q.x,q.z),hz-q.z-Math.cos(q.yaw)*a[0]); if(d<=b.lmax*0.999 || ahead<-0.02) break; } q.lp=(q.lp||0)*Math.exp(-h*22); const w=Math.abs(q.lp)>t ? q.lp : t; q.pit+=(w-q.pit)*(1-Math.exp(-h*60)); }
          const a=roll(q.pit,k), ax=q.x+Math.sin(q.yaw)*a[0], ay=a[1]+b.gy(q.x,q.z), az=q.z+Math.cos(q.yaw)*a[0], dx=hx-ax, dy=P.y-ay, dz=hz-az, d=Math.hypot(dx,dy,dz); if(n===0) q.over=d-b.lmax;  } }
      if(b.open && b.t>0 && !b.open(P.x/U,P.z/U) && b.open(P.ox/U,P.oz/U)){ for(const p of all){ p.x-=P.x-P.ox; p.z-=P.z-P.oz; } const dx=0; for(const p of all){ p.vx*=0; p.vz*=0; } }
      for(const p of all){ p.vx=(p.x-p.ox)/h; p.vy=(p.y-p.oy)/h; p.vz=(p.z-p.oz)/h; } for(let i=0;i<2;i++){ const q=F[i]; if(q.on && q.over>0.012*b.y0 && (!F[1-i].on || (i ? b.share : 1-b.share)<0.5)){ q.on=false; q.trail=true; } }
      // stepped down off something, or shoved again in the middle of a step, they may have neither foot on the ground and none on its way there: then the nearer one goes under them at once
      b.air=F[0].on || F[1].on || b.go && !b.go.wait ? 0 : (b.air||0)+h; if(b.air>0.03){ b.air=0; const s=Math.sin(b.yaw), c=Math.cos(b.yaw), X=P.x+P.vx*0.12-s*AH*k, Z=P.z+P.vz*0.12-c*AH*k, d=F.map(q=>Math.hypot(q.x-X-c*q.s*b.hw,q.z-Z+s*q.s*b.hw)), i=d[0]<=d[1] ? 0 : 1, q=F[i]; b.go={i,t:0,T:0.1,x:q.x,z:q.z,h:q.y,yaw:q.yaw,p0:q.pit,kind:'catch',tx:X+c*q.s*b.hw,tz:Z-s*q.s*b.hw,ty:b.yaw}; q.trail=false; b.last=i; b.steps++; b.calm=0; b.ref=null; }
      // and whose hips are down where a seat would be is sitting, whatever their feet were about. (A child is stood on both feet, and so is whoever was only to stagger, b.keep: a child is never knocked down, nor the old)
      if(P.y-b.gy(P.x,P.z)<0.42*b.y0){ if(b.kid || b.keep){ const s=Math.sin(b.yaw), c=Math.cos(b.yaw), up=b.gy(P.x,P.z)+0.8*b.y0-P.y; for(const p of all){ p.y+=up; p.vy=0; } F.forEach(q=>{ q.x=P.x-s*AH*k+c*q.s*b.hw; q.z=P.z-c*AH*k-s*q.s*b.hw; q.y=0; q.on=true; q.trail=false; q.since=b.t; }); b.go=null; b.ref=null; } else sitDown(b); }
      ankles(b);   // (a leg pushes, it cannot pull: when it is too short the foot leaves the ground)
      b.stat.tilt=Math.max(b.stat.tilt,Math.acos(cl(td[1],-1,1))); b.stat.low=Math.min(b.stat.low,(P.y-gy)/b.y0);
      settle(b,h,out,xi); }

    // ---- KNOCKED OFF THEIR FEET ----
    // "I want the impact a high speed to be more impactful" (the steward, 28 December 2026). Out of a dive the blow is more than any step can
    // catch: the legs give way, they go back and down as they are thrown, turned to where it came from, and the ground stops them: the seat first,
    // then the hands behind them, and the heels fly up. They sit there with the head going round. Then they lean forward, draw the feet in
    // under them and push themselves up; from there on they stand and step like anybody (settle).
    //   st 0 going down, 1 sitting, 2 getting up; daze: how long they sit; thud: how fast they met the ground (metres a second), for who listens
    // how: the ways of going down that people film each other for ("kinda comedic", the steward, 31 December 2026). None is a movement written out:
    // each is where they hold themselves, or let go, and the weight does the rest.
    //   seat    as above          sweep  the feet are taken from under them: they fly up, and the back lands first
    //   timber  they stand a moment, stiff as a post, all well; and go over like one, slowly, then not slowly
    //   spin    caught on one side they go round and round on one foot, the arms flung out by it, till it lets them go, dizzy
    //   plant   struck from behind: out flat along the ground, nose first; then the seat comes up, then the rest
    // slip: half way up again they lose it, and are down once more (so many times)
    function sitDown(b){ fall(b,{how:'seat',daze:0.9}); }
    function fall(b, o){ o=o||{}; if(b.fl){ if(b.fl.st===1) b.fl.daze=Math.max(b.fl.daze,b.fl.t+(o.daze||1.5)); else if(b.fl.st===2){ b.fl.st=0; b.fl.t=0; b.fl.how='seat'; } return b; }
      b.fl={st:0,t:0,daze:o.daze==null ? 2 : o.daze,to:o.to==null ? b.yaw : o.to,sd:o.sd||1,ph:o.ph||0,kick:o.kick==null ? 1 : o.kick,thud:0,thudT:0,vy:0,how:o.how||'seat',slip:o.slip||0,falls:0,flat:0,hold:o.hold==null ? 0.55 : o.hold,turn:o.turn||0,wide:o.wide||0,ax:(b.F[0].x+b.F[1].x)/2,az:(b.F[0].z+b.F[1].z)/2}; { const L=b.fl; if(L.how==='timber' || L.how==='spin') L.st=-1; } b.fell=(b.fell||0)+1; b.go=null; b.ref=null; b.tid=null; b.end=0; b.done=false; for(const q of b.F){ q.trail=false; q.on=false; } return b; }
    const SEAT=3.35;   // (sitting on the ground, the hips' balls are so many of the figure's units over it)
    function fallTick(b, h){ const {P,S,H,E,W,F,k,M,all}=b, L=b.fl, how=L.how, f=[Math.sin(b.yaw),0,Math.cos(b.yaw)], r=[f[2],0,-f[0]], gy=b.gy(P.x,P.z), Rp=(how==='plant' ? 4.2 : SEAT)*k; b.t+=h; L.t+=h; b.wob+=(0.6-b.wob)*h*8; b.aw+=(1-b.aw)*h*20;
      let cx=0, cz=0; for(const p of all){ cx+=p.x*p.m; cz+=p.z*p.m; p.fx=0; p.fy=-G*p.m; p.fz=0; } b.cx=cx/b.mt; b.cz=cz/b.mt; b.sp=Math.hypot(P.vx,P.vz); blow(b,h,gy,f);
      const m={x:(S[0].x+S[1].x)/2,y:(S[0].y+S[1].y)/2,z:(S[0].z+S[1].z)/2,vx:(S[0].vx+S[1].vx)/2,vy:(S[0].vy+S[1].vy)/2,vz:(S[0].vz+S[1].vz)/2,fx:0,fy:0,fz:0}, td=unit([m.x-P.x,m.y-P.y,m.z-P.z]), tw=spin(P,m), It=0.118*M*Math.pow(b.tr/0.47,2), hgt=P.y-gy, t=L.t;
      let lean=0, tilt=0, str=1, nx=0, nz=0, zz=[0,0], fy=[0,0], fp=[0,0], rate=12, dir=null, limp=0, mu=0.5, hang=1;
      const down=()=>{ L.thud=Math.max(-L.vy,0.5); L.thudT=b.t; L.falls++; L.st=1; L.t=0; L.vy=0; L.flat=how==='timber' ? 0.85 : how==='sweep' ? 0.5 : how==='plant' ? 0.75 : 0; L.daze+=L.flat; };
      if(L.st===-1){ // still on their feet: held up over the place they stand on, by legs as stiff as a post
        const spun=how==='spin', T=spun ? 1.25 : L.hold, ax=P.x-L.ax-f[0]*AH*k, az=P.z-L.az-f[2]*AH*k, l=Math.hypot(ax,P.y-gy,az), n=13, C=b.y0;
        if(t<T){ const back=spun ? 0 : -0.075*C*ss(T-0.28,T,t), q=cap([b.mt*(n*n*(f[0]*back-ax)-1.3*n*P.vx),b.mt*(G+n*n*(C-(P.y-gy))-1.5*n*P.vy),b.mt*(n*n*(f[2]*back-az)-1.3*n*P.vz)],3*M*G); P.fx+=q[0]; P.fy+=Math.max(0,q[1]); P.fz+=q[2]; if(spun) str=1.6; else { lean=0.05*Math.sin(t*17)*Math.exp(-3*t)-0.075*ss(T-0.28,T,t); str=2.2; } }
        else if(!spun && t>T+1.7){ L.st=0; L.t=0; L.how='seat'; }   // (something is behind them and they lean on it, stiff as they are: then they fold up)
        else if(spun){ L.st=0; L.t=0; L.to=b.yaw+0.5*Math.sign(L.turn); L.how='seat'; b.yv*=0.5; }
        else { const u=[ax/l,(P.y-gy)/l,az/l], rv=P.vx*u[0]+P.vy*u[1]+P.vz*u[2], N=Math.max(0,b.mt*(G*u[1]+900*(C-l)-40*rv)); P.fx+=u[0]*N; P.fy+=u[1]*N; P.fz+=u[2]*N; dir=u; str=4; L.vy=Math.min(m.vy*0.8,L.vy); if(hgt<Rp*1.25 || m.y-gy<4*k) down(); }
        if(spun){ zz=[1.4,-3.5]; fy=[0.3,7]; fp=[0.75,1.0]; if(L.turn<0){ zz.reverse(); fy.reverse(); fp.reverse(); } rate=45; }
        else { const a=t<T ? 0 : Math.max(0,Math.atan2(-(ax*f[0]+az*f[2]),P.y-gy)); zz=null; F.forEach(q=>{ q.x=L.ax+r[0]*q.s*b.hw; q.z=L.az+r[2]*q.s*b.hw; q.y=0; q.pit=-Math.min(1.25,a); q.yaw=b.yaw; }); } }
      else if(L.st===0 && how==='sweep'){ const low=1-cl((hgt-Rp)/(b.y0-Rp),0,1), a=ss(0,0.3,t); P.fy+=b.mt*G*(1.5*(1-ss(0.05,0.17,t))+0.2*ss(0.5,0.8,low)); lean=-1.42*a; dir=1; str=0.7+1.6*a; zz=[14,11.5]; fy=[b.hy*(1-low)*a*0.75+15*L.kick*a,b.hy*(1-low)*a*0.75+11*L.kick*a]; fp=[-0.2,-0.5]; rate=17; L.vy=Math.min(m.vy,L.vy); if(hgt<Rp*1.05 || m.y-gy<2.8*k) down(); }
      else if(L.st===0 && how==='plant'){ const low=1-cl((hgt-Rp)/(b.y0-Rp),0,1), a=ss(0.02,0.4,t); P.fy+=b.mt*G*0.75*(1-ss(0.05,0.2,t)); lean=1.5*a; dir=1; str=0.8+1.4*a; zz=[-3-14.5*a,-8-10*a]; fy=[2*a+5*low*L.kick,5*a+8*low*L.kick]; fp=[0.9,1.2]; rate=12; limp=1; L.vy=Math.min(P.vy,m.vy,L.vy); if(hgt<Rp*1.05 || m.y-gy<2.8*k) down(); }
      else if(L.st===1 && how==='plant'){ // flat, and along; the seat comes up; then the hands; and there they are on all fours, the head going round
        const c=t-L.flat, up=ss(0,0.55,c), on=ss(0.75,1.25,c), kick=L.kick*Math.sin(Math.PI*cl(t/0.5,0,1)), a=t*3.7+L.ph, w=ss(1,1.6,c), Hh=(4.2+6.3*up)*k; dir=1; lean=1.5+0.52*up*(1-on)-0.08*on; mu=0.16+0.5*ss(0.35,0.7,t); str=1.7; limp=1-0.75*on;
        if(up>0){ const q=cl(b.mt*(G*0.62+150*(Hh-hgt)-18*P.vy),0,2*M*G); P.fy+=q*up; }
        zz=[-17.6+8.3*up,-17.9+9.2*up]; fy=[9*kick,12*kick]; fp=[1.25,1.35]; nx=0.5*w*Math.sin(a*1.15)*on; nz=0.1*on; rate=18; hang=on;
        if(t>L.daze){ L.st=2; L.t=0; L.p0=[P.x,P.z]; L.h0=hgt; L.T=1.35*b.ts; L.f=F.map(q=>((q.x-P.x)*f[0]+(q.z-P.z)*f[2])/k); } }
      else if(L.st===1 && t<L.flat){ // flat on their back, arms and legs all ways
        const kick=how==='sweep' ? 1-ss(0.05,0.5,t) : 0.45*Math.sin(Math.PI*cl(t/0.35,0,1)); dir=1; lean=-1.5; str=1.4; limp=1; zz=[17.5-2.5*kick,17.8-4*kick]; fy=[13*kick*L.kick,(how==='sweep' ? 17 : 9)*Math.pow(kick,0.7)*L.kick]; fp=[-0.1,-0.2]; rate=how==='sweep' ? 13 : 22; }
      else if(L.st===0){ const low=1-cl((hgt-Rp)/(b.y0-Rp),0,1); P.fy+=b.mt*G*(0.8*(1-ss(0.0,0.14,t))+0.28*ss(0.35,0.7,low)); lean=0.25-0.45*low; str=0.35+0.5*ss(0.1,0.35,t)+3.2*ss(0.34,0.75,t);   /* (whose hips a wall has stopped goes down head first: the back brings them round, or they hang there, seat in the air) */  zz=[14.4*low-1,14.4*low-1.6]; fy=[1.5*low*L.kick,2.6*low*L.kick]; fp=[-0.5*low,-0.6*low]; rate=9+10*low; L.vy=Math.min(P.vy,L.vy);
        if(hgt<Rp*1.05) down(); }
      else if(L.st===1){ const t=L.t-L.flat, c=ss(0.45,1.1,t), a=t*3.7+L.ph, w=0.15*c*Math.exp(-0.12*t), up=L.flat ? 0 : L.kick*Math.sin(Math.PI*cl(t/0.55,0,1))*Math.exp(-1.4*t); if(L.flat) str=1+1.3*(1-ss(0.3,0.7,t)); lean=-0.5*Math.exp(-3*t)-0.1+0.12*c+w*Math.cos(a); tilt=w*Math.sin(a); nx=0.42*c*Math.sin(a-0.7)*Math.exp(-0.1*t); nz=0.34*c*Math.cos(a-0.7)*Math.exp(-0.1*t)+0.12*c; zz=[14.6,13.4]; fy=[7*up,9.5*up]; fp=[-0.32-0.3*up,-0.26-0.4*up]; rate=20; if(L.wide){ zz=[14.6+1.6*L.wide,13.4+3.2*L.wide]; fp=[fp[0]-0.25*L.wide,fp[1]-0.3*L.wide]; }
        if(L.t>L.daze){ L.st=2; L.t=0; L.p0=[P.x,P.z]; L.h0=Rp; L.T=(1.25+0.5*(1-b.str)/0.3+0.35*(M/Math.pow(b.sc,2.4)/74-1)/0.34)*b.ts; L.f=F.map(q=>((q.x-P.x)*f[0]+(q.z-P.z)*f[2])/k); } }
      else { const u=t/L.T; if(L.slip>0 && u>0.74){ L.slip--; L.st=0; L.t=0.2; L.how='seat'; L.daze=0.75; L.kick=1.35; L.vy=0; return fallTick(b,h); } lean=0.72*(how==='plant' ? 1 : ss(0,0.3,u))*(1-ss(0.5,1,u)); nz=0.1; const a0=ss(0,0.24,u), a1=ss(0.14,0.4,u); if(u<0.42){ zz=[L.f[0]+(4.3-L.f[0])*a0,L.f[1]+(6.4-L.f[1])*a1]; fy=[1.6*Math.sin(Math.PI*a0),1.6*Math.sin(Math.PI*a1)]; fp=[-0.3*(1-a0),-0.26*(1-a1)]; rate=26; } else zz=null;
        const tx=(F[0].x+F[1].x)/2+f[0]*REST*k, tz=(F[0].z+F[1].z)/2+f[2]*REST*k, s=ss(0.3,0.92,u), sv=ss(0.34,1,u), n=15, go=u<0.3 ? ss(0.05,0.3,u) : 1, w=[L.p0[0]+(tx-L.p0[0])*s,gy+L.h0+(b.y0-L.h0)*sv,L.p0[1]+(tz-L.p0[1])*s], q=cap([b.mt*(n*n*(w[0]-P.x)-1.7*n*P.vx),b.mt*(n*n*(w[1]-P.y)-1.7*n*P.vy+G*ss(0.3,0.42,u)),b.mt*(n*n*(w[2]-P.z)-1.7*n*P.vz)],3*M*G); P.fx+=q[0]*go; P.fy+=q[1]*go; P.fz+=q[2]*go;
        if(u>=1.12 && Math.abs(P.y-gy-b.y0)<(u<1.6 ? 0.03 : 0.12)*b.y0){ b.fl=null; b.rose=b.t; b.wake=b.t-1; b.hist.length=0; b.calm=0; b.share=0.5; b.qx=b.qz=null; b.steps=Math.max(1,b.steps); b.wob=0.1; for(const q of F){ q.on=true; q.trail=false; q.y=0; q.since=b.t; q.lp=q.pit; } return; } }
      // the feet: carried to where the legs want them (a leg weighs nothing here), never farther than it is long
      if(zz){ const a=1-Math.exp(-h*rate); F.forEach((q,i)=>{ const s=q.s, sp=L.st===1 && how!=='plant' && L.t>L.flat ? L.wide : 0, wd=L.st===2 ? 1.1 : 1.45+2.2*sp, tx=P.x+f[0]*zz[i]*k+r[0]*s*b.hw*wd, tz=P.z+f[2]*zz[i]*k+r[2]*s*b.hw*wd; q.x+=(tx-q.x)*a; q.z+=(tz-q.z)*a; q.y+=(fy[i]*k-q.y)*a; q.pit+=(fp[i]-q.pit)*a; q.yaw+=wr(b.yaw+s*0.42*sp-q.yaw)*a; reach1(b,q); }); } else for(const q of F){ q.y*=Math.exp(-h*20); q.pit*=Math.exp(-h*12); }
      // the back
      { const sl=Math.sin(lean), w=Array.isArray(dir) ? dir : dir ? [f[0]*sl,Math.cos(lean),f[2]*sl] : unit([f[0]*lean+r[0]*tilt,1,f[2]*lean+r[2]*tilt]), T=muscle(td,w,tw,It,9.5*str,0.8,2.6*M*b.str*b.sc*str); turn(P,m,T); const back=dot(td,f), over=dir ? -1 : Math.abs(back)-0.72-0.27*(how==='plant' || L.flat ? 1-ss(0,0.5,L.st===2 ? t : t-L.flat) : 0); if(over>0){ const q=cross(td,[-f[0]*Math.sign(back),0,-f[2]*Math.sign(back)]), g=It*1400*over; turn(P,m,[q[0]*g-tw[0]*It*14,q[1]*g-tw[1]*It*14,q[2]*g-tw[2]*It*14]); } }
      neck(b,m,td,tw,L.st===0 && t<0.2 ? 0.2 : L.st===1 ? 0.75 : 1,f[0]*nz+r[0]*nx,f[2]*nz+r[2]*nx,limp);
      // the arms: thrown up as they go, then back and down to the ground behind them; one hand comes to the head to see whether it is still there
      const bar=unit([S[1].x-S[0].x,S[1].y-S[0].y,S[1].z-S[0].z]), fw=cross(bar,td), react=[0,0,0];
      for(let i=0;i<2;i++){ const s=F[i].s, hold=L.st===1 && how!=='plant' && t>L.flat && s===L.sd ? ss(0.75,1.15,t-L.flat)*(1-ss(L.daze-0.35,L.daze,t)) : 0; let w, g=null, n=11, e=0.4;
        if(L.st===-1 && how==='spin'){ w=unit([bar[0]*s-td[0]*0.05,0.08,bar[2]*s-td[2]*0.05]); n=9; e=0.35; }
        else if(L.st===-1){ w=unit([-td[0]+bar[0]*s*0.1,-td[1]+bar[1]*s*0.1,-td[2]+bar[2]*s*0.1]); n=15; e=0; }
        else if(L.how==='plant' && L.st<2){ const a=hang<1 || L.st===0 ? (L.st===0 ? 0 : hang) : 1; w=unit([td[0]*(1-a)+bar[0]*s*0.45*(1-0.5*a),td[1]*(1-a)+0.12*(1-a)-a,td[2]*(1-a)+bar[2]*s*0.45*(1-0.5*a)]); n=12; e=0.2*(1-a); g=a>0.6 ? unit([bar[0]*s*0.1,-1,bar[2]*s*0.1]) : null; }
        else if(L.how==='sweep' && L.st===0){ w=unit([bar[0]*s*0.8+td[0]*0.5,bar[1]*s+td[1]*0.5+0.5,bar[2]*s*0.8+td[2]*0.5]); n=10; e=0.3; }
        else if(L.st===1 && t<L.flat){ w=unit([bar[0]*s*0.9-td[0]*0.25-fw[0]*0.15,-0.12,bar[2]*s*0.9-td[2]*0.25-fw[2]*0.15]); n=9; e=0.15; }
        else if(L.st===0 && t<0.26){ w=unit([fw[0]*0.9+bar[0]*s*0.75,0.55,fw[2]*0.9+bar[2]*s*0.75]); n=9; e=0.8; } else if(L.st===2){ const u=t/L.T, a=1-ss(0.3,0.7,u); w=unit([-td[0]+bar[0]*s*(0.12+0.25*a)+fw[0]*(0.05+0.55*a),-td[1],-td[2]+bar[2]*s*(0.12+0.25*a)+fw[2]*(0.05+0.55*a)]); e=0.25*a; n=8; } else { w=unit([-fw[0]*0.42+bar[0]*s*0.42,-1,-fw[2]*0.42+bar[2]*s*0.42]); g=unit([-fw[0]*0.12+bar[0]*s*0.12,-1,-fw[2]*0.12+bar[2]*s*0.12]); }
        if(hold>0){ const q=unit([fw[0]*0.72+bar[0]*s*0.62,0.28,fw[2]*0.72+bar[2]*s*0.62]), to=unit([H.x+bar[0]*s*2.4*k+fw[0]*0.9*k-E[i].x,H.y+2.2*k-E[i].y,H.z+bar[2]*s*2.4*k+fw[2]*0.9*k-E[i].z]); w=unit([w[0]+(q[0]-w[0])*hold,w[1]+(q[1]-w[1])*hold,w[2]+(q[2]-w[2])*hold]); g=unit([g[0]+(to[0]-g[0])*hold,g[1]+(to[1]-g[1])*hold,g[2]+(to[2]-g[2])*hold]); e=0.6; n=12; }
        arm(b,i,w,g,e,n,td,tw,bar,fw,react); }
      turn(P,m,react); for(const s of S){ s.fx+=m.fx/2; s.fy+=m.fy/2; s.fz+=m.fz/2; }
      // they are turned as they go down; the shoulders come round with the hips
      { const ys=Math.atan2(-bar[2],bar[0]), a=wr(ys-b.yaw), w=spin(S[0],S[1])[1], I=2*0.157*M*b.sh*b.sh, q=cl(-I*150*a-1.4*I*12*(w-b.yv),-1.6*M*b.sc,1.6*M*b.sc)/(2*b.sh); S[1].fx+=bar[2]*q; S[1].fz-=bar[0]*q; S[0].fx-=bar[2]*q; S[0].fz+=bar[0]*q; const spun=L.st===-1 && how==='spin'; b.yv+=((spun ? L.turn*Math.exp(-0.55*t) : L.st<=0 ? cl(wr(L.to-b.yaw)*8,-8.5,8.5) : 0)-b.yv)*(1-Math.exp(-h*(L.st===0 ? 22 : 12))); b.yaw+=b.yv*h; b.twist=a; }
      // the ground: it holds up whatever comes down on it, gives a little, and rubs
      const touch=(p,R,me,w,z,mu)=>{ const d=R-(p.y-b.gy(p.x,p.z)); if(d<=0) return; const N=Math.max(0,me*(w*w*d-2*z*w*p.vy)), v=Math.hypot(p.vx,p.vz); p.fy+=N; if(v>1e-4){ const q=Math.min(mu*N,me*v*40); p.fx-=p.vx/v*q; p.fz-=p.vz/v*q; } };
      touch(P,Rp,0.8*M,62,0.42,mu); for(const p of S) touch(p,2.6*k,p.m*2,80,0.5,mu+0.1); touch(H,3.1*k,H.m*2,80,0.5,mu+0.1); for(const p of E) touch(p,1.1*k,p.m*3,90,0.6,0.7); for(const p of W) touch(p,0.7*k,p.m*4,90,0.6,0.9);
      for(const p of all){ p.ox=p.x; p.oy=p.y; p.oz=p.z; p.vx+=p.fx/p.m*h; p.vy+=p.fy/p.m*h; p.vz+=p.fz/p.m*h; p.x+=p.vx*h; p.y+=p.vy*h; p.z+=p.vz*h; }
      for(let n=0;n<5;n++){ trunk(b); for(let i=0;i<2;i++){ rod(S[i],E[i],b.ua); rod(E[i],W[i],b.fa); } }
      if(b.open && !b.open(P.x/U,P.z/U) && b.open(P.ox/U,P.oz/U)){ const dx=P.x-P.ox, dz=P.z-P.oz; for(const p of all){ p.x-=dx; p.z-=dz; p.ox=p.x-(p.x-p.ox+dx)*0.2; p.oz=p.z-(p.z-p.oz+dz)*0.2; } }   // (against a bench, a wall or the edge they stop)
      for(const p of all){ p.vx=(p.x-p.ox)/h; p.vy=(p.y-p.oy)/h; p.vz=(p.z-p.oz)/h; } ankles(b); }

    // when it has been caught: the feet are put under the hips again, one after the other, and they turn, a step at a time, to where they mean to face
    function settle(b, h, out, xi){ const F=b.F, k=b.k; b.aw+=((b.wob>0.04 || b.t-(b.wake||0)<0.7 ? 1 : 0)-b.aw)*h*(b.wob>0.04 || b.t-(b.wake||0)<0.7 ? 20 : 4.5);
      if(b.end && !b.push.length){} else if(b.go || out>0.002 || b.sp>(b.tid && b.ref ? 0.4 : 0.22) || F[0].trail || F[1].trail || b.push.length || b.t-(b.wake||0)<0.45){ if(!b.go || b.go.kind==='catch') b.calm=0; if(out>0.002) b.ref=null; if(!b.go) return; if(b.go.kind==='catch') return; } else b.calm+=h;
      if(b.go || b.calm<(b.steps ? 0.06 : 0.25)) return;
      if(!b.ref || !b.tid){ const hx=b.home[0]*U, hz=b.home[1]*U, d=Math.hypot(b.cx-hx,b.cz-hz); b.tid=d<0.15 ? {x:hx,z:hz,y:b.home[2],home:true} : (q=>{ const y=Math.atan2(hx-b.cx,hz-b.cz); return {x:q.x-Math.cos(q.yaw)*q.s*b.hw,z:q.z+Math.sin(q.yaw)*q.s*b.hw,y,home:false}; })(F[Math.hypot(F[0].x-F[1].x,F[0].z-F[1].z)>0.42*b.y0 && b.last!=null ? b.last : b.share>0.5 ? 1 : 0]);   // (after a long step the weight goes on to the foot that caught it, and the other is brought up)
      b.ref=[b.tid.x+Math.sin(b.tid.y)*REST*k,b.tid.z+Math.cos(b.tid.y)*REST*k]; b.face=b.tid.y; }
      let bi=-1, bd=0; const T=b.tid, ty=[0,0]; for(let i=0;i<2;i++){ const q=F[i], st=F[1-i], y=st.yaw+cl(wr(T.y-st.yaw),-1.15,1.15), x=T.x+Math.cos(y)*q.s*b.hw, z=T.z-Math.sin(y)*q.s*b.hw, d=Math.hypot(x-q.x,z-q.z)+0.25*Math.abs(wr(y-q.yaw)); ty[i]=y; if(d>bd+(b.last===i ? 0.03 : 0)){ bd=d; bi=i; } }
      if(bi>=0 && bd>0.012){ const q=F[bi], y=ty[bi]; b.go={i:bi,t:0,T:(0.24+0.1*Math.min(1,bd/0.4))*b.ts,x:q.x,z:q.z,h:0,yaw:q.yaw,p0:q.pit,kind:'tidy',wait:1e-6,tx:T.x+Math.cos(y)*q.s*b.hw,tz:T.z-Math.sin(y)*q.s*b.hw,ty:y}; b.last=bi; return; }
      const q=Math.hypot(b.P.x-b.ref[0],b.P.z-b.ref[1]); if(b.calm>0.12 && b.sp<0.12 && q<0.05*b.sc && Math.abs(wr(b.yaw-T.y))<0.06 || b.end){ b.end=(b.end||0)+h; if(b.end>=0.3) b.done=true; } }

    function step(b, dt){ b.acc+=Math.min(dt,0.12); while(b.acc>=DT){ b.acc-=DT; tick(b,DT); } return b; }

    // as the figure's joints want it (body units and radians; the figure's x and which way is plus: PPL_VTX)
    function pose(b, o){ o=o||{}; const {P,S,H,E,W,F,k}=b, s=Math.sin(b.yaw), c=Math.cos(b.yaw), loc=v=>[v[0]*c-v[2]*s,v[1],v[0]*s+v[2]*c], gy=b.gy(P.x,P.z);
      const X=P.x-s*AH*k, Z=P.z-c*AH*k; o.x=X/U; o.z=Z/U; o.hd=b.yaw; o.gy=gy/U; o.dip=(P.y-gy)/k-b.hy; const M=[(S[0].x+S[1].x)/2,(S[0].y+S[1].y)/2,(S[0].z+S[1].z)/2], t=unit(loc([M[0]-P.x,M[1]-P.y,M[2]-P.z]));
      o.lean=Math.atan2(t[2],t[1]); o.roll=-Math.asin(cl(t[0],-1,1)); o.twist=-b.twist;
      // (into the trunk's own frame: undo the lean and the tilt, then the twist)
      const R=(v)=>{ v=loc(v); let [x,y,z]=v; { const a=-o.lean, C=Math.cos(a), Q=Math.sin(a); [y,z]=[C*y-Q*z,Q*y+C*z]; } { const a=-o.roll, C=Math.cos(a), Q=Math.sin(a); [x,y]=[C*x-Q*y,Q*x+C*y]; } { const a=-o.twist, C=Math.cos(a), Q=Math.sin(a); [x,z]=[C*x-Q*z,Q*x+C*z]; } return [x,y,z]; };
      const hv=unit(R([H.x-M[0],H.y-M[1],H.z-M[2]])); o.nod=Math.atan2(hv[2],hv[1]); o.tip=-Math.asin(cl(hv[0],-1,1)); o.arm=[0,1].map(i=>{ const u=unit(R([E[i].x-S[i].x,E[i].y-S[i].y,E[i].z-S[i].z])), z=Math.asin(cl(Math.hypot(u[0],u[1])>1e-6 ? 0 : 0,-1,1));
        // the upper arm hangs down (0,-1,0), is swung by a (fore and aft) and then by z (out to the side)
        const a=-Math.asin(cl(u[2],-1,1)), zz=Math.atan2(u[0],-u[1]); let v=unit(R([W[i].x-E[i].x,W[i].y-E[i].y,W[i].z-E[i].z])); { const C=Math.cos(-zz), Q=Math.sin(-zz); v=[C*v[0]-Q*v[1],Q*v[0]+C*v[1],v[2]]; } { const C=Math.cos(-a), Q=Math.sin(-a); v=[v[0],C*v[1]-Q*v[2],Q*v[1]+C*v[2]]; }
        return [a,zz,Math.min(-0.05,-Math.atan2(v[2],-v[1])),Math.asin(cl(v[0],-0.9,0.9))]; });
      o.foot=F.map(q=>{ const dy=wr(q.yaw-b.yaw), v=loc([q.ax-X,0,q.az-Z]), ex=Math.cos(dy)*q.s*b.hw, ez=-Math.sin(dy)*q.s*b.hw; return [(v[0]-ex)/k,(q.ay-gy)/k,(v[2]-ez)/k,q.pit,dy,q.on ? Math.max(q.pit,0) : Math.max(q.pit,0)*0.25]; });
      o.w=b.aw; if(b.end){ const e=1-ss(0,0.3,b.end), T=b.tid; o.w*=e; o.x=T.x/U+(o.x-T.x/U)*e; o.z=T.z/U+(o.z-T.z/U)*e; o.hd=T.y+wr(o.hd-T.y)*e; o.dip*=e; o.lean*=e; o.roll*=e; o.twist*=e; o.nod*=e; o.tip*=e; for(const f of o.foot){ f[0]*=e; f[1]=1.7+(f[1]-1.7)*e; for(const j of [2,3,4,5]) f[j]*=e; } }
      return o; }
    // who stumbles and keeps their feet: the shoves that follow the blow, a little less each time. Not when they are already reeling as fast as their feet go, nor toward a bench or a rail
    const STAG=[0.4,0.28,0.15], STAG_T=n=>0.42+0.36*n;
    function stagger(b, n, x, z, h, off){ const o=b.P.y-b.gy(b.P.x,b.P.z)>0.92*b.y0 && (!b.open || [12,24].every(d=>b.open(b.P.x/U+x*d,b.P.z/U+z*d))) ? cl((2.1-b.sp)/0.9,0,1) : 0, j=b.M*STAG[n]*o; if(j) hit(b,x*j,0,z*j,h,off); }
    return {make, hit, fall, step, pose, stagger, STAG_T, U}; })();
