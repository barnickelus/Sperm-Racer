  // ================= KNOCKED BY A BIRD =================
  // Who is knocked is handed over to a body with weight (g_body.js) for as long as it takes them to catch themselves, put their feet
  // together and turn round to see who it was; then they are the crowd's again. Four at once: more than two birds can knock over.
  // The picture has it as numbers, eight fours for each of the four (uBod): 0 where they are, which way, how the ground rises; 1 the
  // trunk's lean, tilt and twist, and how far the hips are down; 2 the head's nod and tilt, how much of the arms and of the legs is
  // the body's; 3 and 4 the arms (fore and aft, out to the side, the elbow, the forearm to the side); 5 and 6 the feet (across, up,
  // ahead, pitch); 7 how far each foot is turned from the hips, and the bend of its toes.
  const KN_N=4, KNOCK={S:[null,null,null,null], P:new Float32Array(KN_N*32), rec:null}, _kn={}, _kq={};
  // where a walker's feet are now, on the figure: the same sums as PPL_GAIT
  function gaitFeet(q, c, g){ const s=q.sc, C=g.C/s, b=g.b, run=g.run, old=g.old, kid=s<0.75, lg=fr32(Math.fround(q.ph),1699.3)-0.5, Th=kid ? 8.5 : 9.1+1.05*lg, Sh=kid ? 8.8 : 9.6+1.35*lg, mx=(a,b,t)=>a+(b-a)*t;
    const TO=mx(1.05,1.1,run), HS=mx(-0.32,-0.08,run), P0=mx(0.6,0,run), z0=C*b*0.5-g.off, rl=(z,t,o)=>[z+o+1.7*Math.sin(t)-Math.cos(t)*o, 1.7*Math.cos(t)+Math.sin(t)*o], tip=(a,e)=>[a[0]+1.9*(1-Math.cos(e)), a[1]+1.9*Math.sin(e)];
    const foot=f=>{ if(f<b){ const u=f/b, t=TO*Math.pow(sm(0.573,1.15,u)*1.2014,mx(2,1.25,run))+HS*(1-sm(0,0.17,u)), a=tip(rl(z0-C*f,t,t>0 ? 2.1 : -1.35),P0*sm(0.84,1,u)); return [a[0],a[1],t,0]; }
      const u=(f-b)/(1-b), m=-C*(1-b)*mx(0.5,0.75,run), u2=u*u, u3=u2*u, A=tip(rl(z0-C*b,TO,2.1),P0), B=rl(z0,HS,-1.35); return [(2*u3-3*u2+1)*A[0]+(2*u3-3*u2+u)*m+(3*u2-2*u3)*B[0], mx(A[1],B[1],sm(0,1,u))+mx(0.875,3,run)*Math.sin(Math.PI*Math.pow(u,mx(0.55,0.7,run))), mx(TO,HS,sm(-0.05,0.8,u)), 1]; };
    const z1=C*b*0.5-1.62, z2=C*b*0.5-3, L2=(Th+Sh)*(Th+Sh)-2.8, low=2.06+Math.sqrt(Math.max(40,L2-z1*z1)), hy=g.hy, qh=Math.min(1.76+Math.sqrt(Math.max(40,L2-z2*z2)),hy-0.15), p=12.5664*(c-0.023), H=mx(qh+Math.max(0,hy-0.13-qh)*(0.5-0.5*Math.cos(p+0.19*Math.sin(p)-0.077*(1-Math.cos(p)))), low+0.55-1.15*(0.5+0.5*Math.cos(12.5664*(c-b*0.5))), run)-0.3*old, w=x=>x-Math.floor(x);
    return {feet:[foot(w(c)),foot(w(c+0.5))], dip:H-hy}; }
  // (fall: harder than any step can catch, they go down. {to: which way they then sit, daze: for how long, sd, ph, kick}: g_slam.js, BODY.fall)
  // q is struck: a push of j (newton-seconds, a vector), at a height h over the ground they stand on, off to one side of their middle (all in the game's units and axes)
  function knock(q, jx, jy, jz, h, off, fall, soon){ const K=KNOCK, now=W.t; if(!q.gA || q.pose>1 && q.pose!==3) return false;
    if(q.act && q.act.body){ if(fall){ BODY.fall(q.act.body,fall); if(!q.act.body.fl.thud) q.act.body.fl.to=fall.to; } BODY.hit(q.act.body,jx,jy,jz,h,off); return true; }
    let s=K.S.findIndex(x=>!x);
    // (all four places taken, by a bird who strikes faster than they get up: whoever is farthest off, and well out of the way, is on their feet again)
    if(s<0 && fall){ let best=null, bd=260; pplPos(q,_kn); const x=_kn.x, z=_kn.z; for(const p of K.S){ const d=p.act && p.act.body ? Math.hypot(p.act.px-x, p.act.pz-z) : 1e9; if(d>bd){ bd=d; best=p; } } if(best){ s=K.S.indexOf(best); if(best.act && best.act.body) knockEnd(best); K.S[s]=null; } }
    if(s<0 || q.wk && !walkHold(q)) return false;
    pplPos(q,_kn); const x=_kn.x, z=_kn.z, y=_kn.y; let hd=_kn.hd; const o=q.act, g=gaitOf(q,paceOf(q)), A=q.gA.getAttribute('aOff'), tw=A ? Math.floor(A.array[q.gi*4+3]/131072) : 0; if(tw>0.5 && !(o && now<o.t1)) hd+=(tw-32)/31*0.7;
    // (a walker is struck in the middle of a step: the body starts with the feet where they are and the pace they have. Their walk waits at the next moment when the feet pass each other, to be taken up again from there)
    let dl=actHeld(o), v=0, feet=null, dip=0; const walking=q.L>0.5 && q.pose===1 && !(o && o.id && now<actHome(o)-0.3);
    if(walking){ v=paceOf(q); const f=Math.fround(q.ph), c=((now-dl)*v+f*q.L*2)/g.C+fr32(f,171.31), p=0.5*g.b-g.off*q.sc/g.C, e=gaitFeet(q,c,g); feet=e.feet; dip=e.dip; dl-=((Math.ceil((c-p)*2)/2+p)-c)*g.C/Math.max(v,1); }
    const a={id:16, t0:now, t1:now+99, dl, st:0, tr:0, ax:x, az:z, sp:0, free:now+99, x0:x, z0:z}; q.act=a; pplPos(q,_kn); const sand=Math.abs(q.y-Math.max(-12,sandY(q.x,q.z)))<8, y0=sand ? Math.max(-12,sandY(x,z)) : 0, seen=new Map(), fy=y+4, k0=kindFor(x,z,fy), g0=groundFor(x,z,fy), wide=(fall || soon ? [6,4.6,3.6] : [3]).find(r=>roomFor(x,z,r))||3, clear=!roomFor(x,z,wide);   // (who sits down leans back: it takes more room than a step; who stood close to a rail to begin with keeps at least the room they had)
    // (they do not step through a bench, nor off the edge of anything: g_room, mindPath)
    const open=(u,w)=>{ const U=Math.round(u+a.x0-x), V=Math.round(w+a.z0-z), k=U*4096+V; let t=seen.get(k); if(t===undefined){ const X=x+U, Z=z+V; t=(clear || roomFor(X,Z,wide)) && kindFor(X,Z,fy)===k0 && Math.abs(groundFor(X,Z,fy)-g0)<6; seen.set(k,t); } return t; };
    const b=BODY.make({sc:q.sc, hy:g.hy, fat:g.fat, old:g.old, hd, v, feet, dip, home:[_kn.x-x,_kn.z-z,_kn.hd], open, floor:sand ? (u,w)=>Math.max(-12,sandY(a.x0+u,a.z0+w))-y0 : null});
    a.sp=-(10+s); a.body=b; a.slot=s; a.y0=y-q.y; K.S[s]=q; if(fall) BODY.fall(b,fall); BODY.hit(b,jx,jy,jz,h,off); vitalJolt(q,0.85); knockShow(q); mindPut(q); if(q.grp) sceneHeld(q); return true; }
  function knockShow(q){ const a=q.act, b=a.body, o=BODY.pose(b,_kq), P=KNOCK.P, i=a.slot*32, f=o.foot; a.px=a.x0+o.x; a.pz=a.z0+o.z; a.phd=o.hd; a.py=a.y0+o.gy;
    P.set([a.px,a.pz,o.hd,a.py, o.lean,o.roll,o.twist,o.dip, o.nod,o.tip,o.w,b.end ? 1-sm(0,0.3,b.end) : sm(0,0.09,b.t), ...o.arm[0], ...o.arm[1], f[0][0],f[0][1],f[0][2],f[0][3], f[1][0],f[1][1],f[1][2],f[1][3], f[0][4],f[1][4],f[0][5]+10*(a.face||0),f[1][5]], i); }   // (with the bend of the toes goes the look on the face: 1 the shock of it, 2 dazed, 3 ow: PPL_VTX)
  // caught: from here on the crowd's own ways do for them. Some steps from home they stay a moment, and go back; what they meant to do about it, they do now
  function knockEnd(q){ const a=q.act, b=a.body, now=W.t, dl=a.dl+actHold(now-a.t0,1e9,0), n=a.next; KNOCK.S[a.slot]=null; pplPos(q,_kn); const x=_kn.x, z=_kn.z; q.act={id:16, t0:now-1, t1:now, dl:dl-actHold(1,1,0), st:0, tr:0, ax:0, az:0, sp:0, free:now+0.5}; pplPos(q,_kn); const l=Math.hypot(x-_kn.x,z-_kn.z);
    if(b.tid && !b.tid.home && l>0.6){ const e=q.act; e.t1=now+0.7; e.ax=x; e.az=z; e.sp=1e4; e.tr=actBack(l); e.dl=dl-actHold(1,1.7+e.tr,0); e.free=e.t1+e.tr+0.6; } mindPut(q); if(n && mindFits(q,n[0])) mindAct(q,...n); }
  function knockTick(dt){ const K=KNOCK; if(K.rec!==PPL.rec){ K.rec=PPL.rec; K.S.fill(null); } if(!(dt>0)) return; for(const q of K.S){ if(!q) continue; if(!q.act || !q.act.body || q.away){ K.S[K.S.indexOf(q)]=null; continue; } const b=q.act.body; BODY.step(b,dt); if(b.fl && b.fl.st<2){ const a=q.act, o=wheelsOff(a.px,a.pz,6); if(o){ const d=Math.min(o[2],(b.fl.st ? 45 : 70)*dt); a.x0+=o[0]*d; a.z0+=o[1]*d; b.home[0]-=o[0]*d; b.home[1]-=o[1]*d; } } knockShow(q); if(b.done || b.t>(b.fell ? 30 : 12) || b.fell && !b.fl && b.t-(b.rose||0)>9) knockEnd(q); } }
  // a bird runs into somebody: how hard, by its weight and its pace. (Three kilograms and a bit: the birds of this story are big ones. A real gull is one.)
  function knockBird(B, q, sn, cs, v, how, nx, nz){ pplPos(q,_kn); const r=B.r, sc=q.sc||1, M=74*Math.pow(sc,2.4), J=clamp((B.gull ? 3.4 : 3.0)*1.5*Math.abs(v)*0.044, 13*sc*sc, 0.66*M*Math.sqrt(sc)), h=r.y-HOVER_H-_kn.y+(how==='foot' ? 6 : 3), c=Math.cos(_kn.hd), s=Math.sin(_kn.hd);
    let x=sn*0.75-nx*0.5, z=cs*0.75-nz*0.5; const l=Math.hypot(x,z)||1, off=clamp(((r.x-_kn.x)*c-(r.z-_kn.z)*s)*0.6,-4*sc,4*sc); x/=l; z/=l; return how==='top' ? knock(q,x*J*0.45,-J*1.1,z*J*0.45,Math.max(h,36*sc),off*0.4) : knock(q,x*J,how==='foot' ? 0 : -J*0.08,z*J,Math.max(h,5*sc),off); }
