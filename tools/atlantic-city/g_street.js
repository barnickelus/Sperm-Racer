
  // ---------- THE STREET: people mind the road, wait at the stops, and have business at the doors ("npc movements", the steward, 28 December 2026) ----------
  // Behind the boards people walked up and down their own piece of pavement and through whatever drove there. Now: who comes to a kerb looks
  // at the light, which is the same light the cars go by (d4_corners); if it is against them they come to a stand on the step they are in, a
  // little short of the kerb, look left, look right, look left again, and go when it changes, each a moment after the other. A few of the
  // bold ones cross against it when nothing is coming. Cars stop for whoever is in the road. At the stops of the trolley (the old years) and
  // of the jitney (1987 and later) people wait; it halts for them; they go out to it and get on, others get off and go in at a door near by,
  // and come out again later to wait for the next. A letter carrier goes from door to door; people sit on their porches; a sweeper has the
  // gutter; children have the streets where no cars go. All of it near the lens only. What the record says and what is ours: HISTORY.md.
  const STR={ rec:null, t:0, ride:[], post:[], done:new Set(), stat:{} };
  const stLens=()=>{ const e=camera.matrixWorld.elements; return [e[12]-e[8]*150, e[14]-e[10]*150]; };
  const stAve=z=>[MAP.PACIFIC,MAP.ATLANTIC,MAP.ARCTIC].reduce((p,q)=>Math.abs(q-z)<Math.abs(p-z)?q:p);
  // ---- who: called when the crowd is placed, with a draw of its own (e_people.js) ----
  function streetCast(){ const keep=rnd, A=MAP, Y=A.TOWN_Y, Q=Math.min(1,W.quality), S=W.stats.street={}; rnd=bwRnd(0x57E7+(+W.era||2027)); STR.rec=null; STR.ride=[]; STR.post=[];
    const put=(kind,x,z,hd,where,o,y,pose)=>{ const r=person(kind,x,z,hd,y==null?Y:y,0,0,pose||0,o); r.where=where; r.phone=pose===2 ? 0 : r.phone; S[where]=(S[where]||0)+1; return r; }, grown=()=>rnd()<0.5?'man':'woman';
    try{
      // more people about in the middle of the town, on Atlantic Avenue above all, where the shops were (one by one; the winter of 2027 stays thin)
      for(let i=0,n=Math.round((TODAY()?50:Y32()?110:FALL()?120:150)*Q);i<n;i++){ const u=rnd(); let x,z,e,L; if(u<0.76){ const av=PICK([A.ATLANTIC,A.ATLANTIC,A.ATLANTIC,A.PACIFIC,A.ARCTIC]); x=R1(-3300,3300); z=av+(rnd()<0.5?-1:1)*(A.AVE_W/2+14); e=rnd()<0.5?Math.PI/2:-Math.PI/2; L=R1(300,800); } else { x=RI(-7,7)*A.STREET+(rnd()<0.5?-1:1)*56; z=R1(A.ARCTIC+100,-300); e=rnd()<0.5?0:Math.PI; L=e===0 ? Math.min(R1(300,700),-172-z) : Math.min(R1(300,700),z-A.ARCTIC+200); }
        const r=person(rnd()<0.1?'kid':grown(), x, z, e, Y, Math.max(90,L), R1(13,20), 1); r.where='town'; }
      // those who wait at the stops: none, one, two or three; more by the middle of the town than at its ends
      const stops=W.avStops||[], share=TODAY() ? 0.55 : FALL() ? 0.8 : 1; for(const s of stops){ s.riders=[]; const n=Math.round((Math.abs(s.X)<3400 ? 1.2+2.4*rnd() : 1.7*rnd())*share*Q*(NOW()?0.75:1)); for(let k=0;k<n;k++){ const x=s.post-s.D*(9+13*k+3*rnd()), z=s.z+(rnd()-0.3)*5, r=put(grown(), x, z, -s.D*(Math.PI/2+(s.z>s.av?0.45:-0.45))+(rnd()-0.5)*0.9, 'stop')   /* (looking the way the car comes from) */; r.sp=R1(14,19); r.rd={s, st:rnd()<0.62 ? 'wait' : 'ride', t:-99-30*rnd(), d:null, x, z, hd:r.hd}; s.riders.push(r); STR.ride.push(r); } }
      // on the porches and by the doors, in the warm months
      const seats=W.avSeats||[]; if(seats.length) for(const q of seats){ if(rnd()>(FALL()?0.12:0.42)*Math.min(1,Q*1.1)) continue; const r=put(grown(), q.x, q.z, q.hd+(rnd()-0.5)*0.25, 'stoop', null, q.y, 2); if(rnd()<0.3 && !FEM_KINDS.has(r.kind)) r.do=3; }
      // the letter carrier, from door to door along one side of an avenue: a blue-grey uniform and a bag
      const rows=new Map(); for(const d of W.avDoors||[]) if(d.av!=null && !d.bad){ const k=d.av+','+d.s; (rows.get(k)||(rows.set(k,[]),rows.get(k))).push(d); }
      const R=[...rows.values()].map(L=>L.sort((a,b)=>a.x-b.x)).filter(L=>L.length>8), nP=Math.round((TODAY()?4:7)*Q); for(let i=0;i<nP && R.length;i++){ const L=R[i%R.length], k=Math.floor(L.length*(0.2+0.6*rnd())), d=L[k], r=put('man', d.x+22, d.z+d.s*(d.D+19), d.s>0?Math.PI/2:-Math.PI/2, 'post', {c1:NOW()?0x7a9ac0:0x5a6a84, c2:NOW()?0x3a4a6a:0x4a5872, c3:NOW()?0x3a4a6a:0x4a5872}); r.sp=R1(15,18); STR.post.push({q:r, L, i:k, dir:rnd()<0.5?-1:1, t:0}); }
      // a sweeper at the gutter
      for(let i=0,n=Math.round((TODAY()?2:5)*Q);i<n;i++){ const av=[A.ATLANTIC,A.PACIFIC,A.ATLANTIC,A.ARCTIC][i%4], x=(Math.round(lerp(-3600,4200,(i+rnd())/n)/A.STREET)+0.5)*A.STREET+R1(-46,46), s=rnd()<0.5?-1:1; put('man', x, av+s*(A.AVE_W/2+13), (s>0?Math.PI:0)+(rnd()-0.5)*1.2, 'street', NOW()?{}:{c1:0xe8e4d8,c3:0xe8e4d8}).do=3; }
      // children, on the side streets that have no traffic: a rope, and a ball to and fro along the street (not in the winter)
      if(!OFFS() && W.avFree){ const kid=plKid(), F=W.avFree.filter(x=>Math.abs(x)<5200), n=Math.min(F.length, Math.round((Y87()?4:8)*Q)); for(let i=0;i<n;i++){ const X=F[Math.floor((i+0.5)*F.length/n)], zm=(i%2 ? (A.ATLANTIC+A.ARCTIC) : (A.PACIFIC+A.ATLANTIC))/2+R1(-70,70);
          const one=(x,z,hd,k)=>{ const r=put(kid,x,z,hd,'street'); r.do=k; r.play=1; return r; };
          if(i%3!==1){ const q=one(X+R1(-4,4), zm, rnd()<0.5?0:Math.PI, 11); PLAY.rope.push({q}); one(X-15, zm+R1(24,32)*(q.hd>1?-1:1), q.hd+Math.PI, 0); if(rnd()<0.6) one(X+9, zm+R1(26,34)*(q.hd>1?-1:1), q.hd+Math.PI, 0); }
          else { const d=R1(74,96), o=0.97*rnd(), L=[]; for(const s of [-1,1]) L.push(one(X+s*3, zm+s*d/2, s<0?0:Math.PI, 12+Math.min(0.98,s<0?o:(o+0.5)%1))); for(const [p,q] of [[0,1],[1,0]]) L[p].hd=Math.atan2(L[q].x-L[p].x, L[q].z-L[p].z); PLAY.toss.push({q:L, disc:false, street:1, c:PICK([0xb8402c,0x2c4a7a,0xc89a4a])}); } } }
    } finally { rnd=keep; } }
  // Nobody's walk ends in the middle of a road, and nobody walks up and down in one. (Two or three abreast found no lane on the pavements of
  // the avenues, which are 32 wide between the poles and the walls, so g_room.js put them where there was one: to and fro in the mouths of
  // the side streets, among the cars. Now they go one a little behind the other, along the pavement and over the crossings like the rest.)
  // Called once everybody has a place (h_tail.js, after roomFit).
  function streetEnds(){ const seen=new Set(), S=W.stats.street||(W.stats.street={}), A=MAP; let n=0, file=0; const far=new Map();
    for(const r of PPL.rec){ if(r.where!=='town' || !r.gA || seen.has(r)) continue; const m=r.grp && r.grp.m ? r.grp.m : [r]; for(const q of m) seen.add(q);
      if(!(r.L>0.5)){ // (who stands about does so on the corner, not in the road)
        const X=Math.round(r.x/A.STREET)*A.STREET, av=stAve(r.z), dz=r.z-av, dx=r.x-X; if(Math.abs(dx)>=46 || Math.abs(dz)<66 || Math.abs(dz)>112) continue; for(const s of dx<0?[-1,1]:[1,-1]){ let to=null; for(const e of [58,64,70,90,98,106]) if(m.every(q=>roomFor(X+s*e+Math.sin(q.hd)*q.off[0]+Math.cos(q.hd)*q.off[1], r.z+Math.cos(q.hd)*q.off[0]-Math.sin(q.hd)*q.off[1], 4.6))){ to=X+s*e; break; } if(to==null) continue; for(const q of m){ if(!q.h0) q.h0=[q.x,q.z,q.off[1],q.y]; q.x=to; roomPut(q); const k=Math.floor(q.h0[0]/2600); far.set(k,Math.max(far.get(k)||0,Math.abs(q.x-q.h0[0]))); } S.stand=(S.stand||0)+1; break; } continue; }
      const ax=Math.abs(Math.sin(r.hd))>0.5, dir=Math.sign(ax ? Math.sin(r.hd) : Math.cos(r.hd)), c=v=>ax ? Math.round(v/A.STREET)*A.STREET : stAve(v), H=ax ? 58 : 82; let p=ax ? r.x : r.z, lo=Math.min(p,p+dir*r.L), hi=Math.max(p,p+dir*r.L), lat=null; const lo0=lo, hi0=hi, mid=(lo+hi)/2;
      const trim=()=>{ if(Math.abs(lo-c(lo))<H) lo=c(lo)+H; if(Math.abs(hi-c(hi))<H) hi=c(hi)-H; return hi-lo>=60; };
      if(!trim()){ // up and down over the crossing: another lane, for the rest of the block and as much farther as is free
        if(!ax){ S.odd=(S.odd||0)+1; for(const q of m) q.noKerb=true; continue; }
        const av=stAve(r.z), side=Math.sign(r.z-av)||1, want=170+430*mh(m[0],74); let best=null;
        for(const f of m.length>1 ? [3.5,1.2] : [0]){ const w=0.5+6+f+4.8*Math.max(...m.map(q=>q.sc||1)); for(const o of [88,86,90,84,92,82,94,80]) for(const u of roomRuns(true,mid-520,mid+520,av+side*o,w)){ const l=Math.min(u[1]-u[0]-34,want), v=l-Math.max(0,u[0]-mid,mid-u[1])*0.5; if(l>110 && (!best || v>best.v+24)) best={v,u,o,f,l}; } if(best) break; }
        if(!best){ S.odd=(S.odd||0)+1; for(const q of m) q.noKerb=true; continue; }
        lo=clamp(mid-best.l*(0.2+0.6*mh(m[0],75)), best.u[0]+17, best.u[1]-17-best.l); hi=lo+best.l; lat=av+side*best.o; if(!trim()){ S.odd=(S.odd||0)+1; for(const q of m) q.noKerb=true; continue; }
        m.forEach((q,k)=>{ if(k){ q.off=[-12.5*k, (q.off[1]<0?-1:1)*best.f]; pplOffPut(q); } }); file++; }
      // (a walk goes somewhere: over a crossing or two, where the lane is free so far)
      if(mh(m[0],76)<0.8){ const l0=lat!=null ? lat : ax ? r.z : r.x, w=0.5+Math.max(...m.map(q=>Math.abs(q.off[1])+6+4.8*(q.sc||1))), e=16+Math.max(...m.map(q=>Math.abs(q.off[0]))), want=(ax?420:480)+(ax?420:360)*mh(m[0],77); if(hi-lo<want) for(const u of roomRuns(ax,lo-700,hi+700,l0,w)){ if(u[0]>lo+1 || u[1]<hi-1) continue; const a=Math.max(u[0]+e,ax?A.X0+620:-2200), b=Math.min(u[1]-e,ax?A.INLET_X-260:-186); if(b-a<=hi-lo) break; const more=Math.min(want,b-a)-(hi-lo); let up=clamp(more*mh(m[0],78), more-(lo-a), b-hi); up=clamp(up,0,more); const lo1=lo, hi1=hi; lo=lo1-(more-up); hi=hi1+up; if(!trim() || hi-lo<hi1-lo1){ lo=lo1; hi=hi1; } else S.longer=(S.longer||0)+1; break; } }
      if(lo===lo0 && hi===hi0) continue;
      // (they turn in a half circle, and whoever is behind swings out to the side by as much as he is behind: an end is where there is room for that)
      { const l0=lat!=null ? lat : ax ? r.z : r.x, side=ax ? Math.sign(l0-stAve(l0))||1 : 0, w=0.5+Math.max(...m.map(q=>Math.abs(q.off[1])+6+4.8*(q.sc||1))), out=(at,b,L,c)=>{ for(let d=-10;d<=10;d+=4){ const p=pplBeat(b+d,L,r.hd), s=Math.sin(p[2]), k=Math.cos(p[2]); for(const q of m) if(!roomFor((ax?at:c)+p[0]+s*q.off[0]+k*q.off[1], (ax?c:at)+p[1]+k*q.off[0]-s*q.off[1], 4.8*(q.sc||1))) return true; } return false; };
        let good=false; for(const o of [0,-2,-4,-6,2,-8,4]){ const n=l0+o*(side||1); if(o){ const u=roomRuns(ax,lo-5,hi+5,n,w); if(u.length!==1 || u[0][1]-u[0][0]<hi-lo+9) continue; } let a=lo, b=hi, k=0; const near=v=>Math.abs(v-c(v))<H;
          while(k<9 && b-a>70 && (near(a) || out(dir>0?a:b, dir>0?0:b-a, b-a, n))){ a+=6; k++; } if(k===9 || b-a<=70) continue; k=0; while(k<9 && b-a>70 && (near(b) || out(dir>0?a:b, dir>0?b-a:0, b-a, n))){ b-=6; k++; } if(k===9 || b-a<=70) continue;
          lo=a; hi=b; if(o){ lat=n; S.aside=(S.aside||0)+1; } good=true; break; }
        if(!good){ let at=null; const s=Math.sin(r.hd), k=Math.cos(r.hd), md=(lo+hi)/2; for(let d=0;d<=(hi-lo)/2 && at==null;d+=6) for(const v of [md+d,md-d]) if(Math.abs(v-c(v))>=H && m.every(q=>roomFor((ax?v:l0)+s*q.off[0]+k*q.off[1], (ax?l0:v)+k*q.off[0]-s*q.off[1], 5))){ at=v; break; }   /* (no room to turn: they have stopped there, and stand) */
          if(at!=null){ for(const q of m){ if(!q.h0) q.h0=[q.x,q.z,q.off[1],q.y]; q.L=0; if(q.pose===1) q.pose=0; if(q.grp) q.grp.still=true; q[ax?'x':'z']=at; q[ax?'z':'x']=l0; roomPut(q); const z=Math.floor(q.h0[0]/2600); far.set(z,Math.max(far.get(z)||0,Math.hypot(q.x-q.h0[0],q.z-q.h0[1]))); } S.stand=(S.stand||0)+1; continue; } } }
      for(const q of m){ if(!q.h0) q.h0=[q.x,q.z,q.off[1],q.y]; q.L=hi-lo; if(ax) q.x=dir>0?lo:hi; else q.z=dir>0?lo:hi; if(lat!=null) q[ax?'z':'x']=lat; roomPut(q); const k=Math.floor(q.h0[0]/2600); far.set(k,Math.max(far.get(k)||0,Math.hypot(q.x-q.h0[0],q.z-q.h0[1])+q.L)); } n++; }
    for(const m of PPL.meshes){ const q=/(?:ppl-\w+:|pplsh-)(-?\d+)/.exec(m.name), b=m.geometry.boundingSphere; if(q && b && far.get(+q[1])) b.radius+=far.get(+q[1])+20; }
    S.ends=n; S.file=file; }

  // ---- at the kerb ----
  // is anything on wheels coming at whoever would step out here? (along: they walk along an avenue, and cross the street at X)
  function stClear(along, X, av, x, z, near){ for(const L of [W.cars,W.trolleys,W.jitneys]) for(const c of L||[]){ if(c.px==null) continue; if(along){ if(!c.vert || c.av!==X) continue; const d=(z-c.pz)*c.hd; if(d>-50 && d<330 && c.v>1 || Math.abs(d)<c.len+9) return false; } else { if(c.vert || c.av!==av) continue; const d=(x-c.px)*c.hd; if(d>-140 && d<(near ? 230 : 520) && c.v>1) return false; } } return true; }
  const _st={}, _sr={};
  function kerbLook(){ const [cx,cz]=stLens(), now=W.t, S=STR.stat, road=[], done=STR.done; done.clear(); W.inRoad=road; if(cz>120) return;
    for(const r of attention.around(cx,cz)){ if(r.where!=='town' && r.where!=='stop' && r.where!=='post' || r.away || !r.gA) continue; pplPos(r,_st); const x=_st.x, z=_st.z; if(Math.abs(x-cx)>520 || Math.abs(z-cz)>520) continue; const av=stAve(z), dz=z-av, X=Math.round(x/MAP.STREET)*MAP.STREET, dx=x-X, h=MAP.AVE_W/2;
      const act=r.act && r.act.id && now<r.act.t1, s=Math.sin(_st.hd), c=Math.cos(_st.hd), goes=(r.L>0.5 && !act) || r.wk && r.act && r.act.sp>0;
      if(Math.abs(dz)<h && Math.abs(dx)<90 || Math.abs(dx)<42 && Math.abs(dz)<h+34 || r.wk && Math.abs(dz)<h){ road.push({x, z, vx:goes ? s*r.sp : 0, vz:goes ? c*r.sp : 0}); }
      // (no light here: they stay until nothing is coming; and whoever has stood a good while goes when there is room enough for a car to stop)
      if(act && r.act.gap){ const a=r.act, g=a.gap, m=r.grp ? r.grp.m : [r], k=r.grp||r; if(a.t1-now<0.5 && !done.has(k)){ done.add(k); if(!stClear(g[0],g[1],g[2],x,z,now-a.t0>g[3])) for(const q of m) if(q.act && q.act.gap){ q.act.t1+=0.7; mindPut(q); } } continue; }
      if(r.where!=='town' || !(r.L>0.5) || r.pose!==1 || r.wk || act || r.noKerb) continue; const G=r.grp && r.grp.m, key=G ? r.grp : r; if(done.has(key)) continue; const along=Math.abs(s)>0.985, up=Math.abs(c)>0.985; if(!along && !up) continue;
      // which road is ahead, how far to where they would stand before it, and does their walk go over it at all
      let D, line, far, wait, ok, X1=X, a1=av; const dir=along ? Math.sign(Math.sin(r.hd)) : Math.sign(Math.cos(r.hd));
      if(along){ D=Math.sign(s); X1=Math.round((x+D*52)/MAP.STREET)*MAP.STREET; line=X1-D*52; far=X1+D*42; if(Math.abs(dz)>h+40 || X1<MAP.X0+900 || X1>MAP.INLET_X-200) continue; }
      else { D=Math.sign(c); a1=stAve(z+D*78); line=a1-D*78; far=a1+D*h; if(Math.abs(z+D*78-a1)>70 || Math.abs(dx)>74 || Math.abs(dx)<43) continue; }
      const p0=along ? x : z, b=along ? r.x : r.z, end=D===dir ? b+dir*r.L : b; if((end-far)*D<4) continue;
      const m=G || [r]; let lead=r, best=-1e9; if(m.some(q=>q!==r && q.act && (q.act.body || q.act.id && now<q.act.t1))) continue;   // (one of them is down, or busy with a bird: nobody stands up to wait for a car)
      for(const q of m){ pplPos(q,_sr); const v=(along ? _sr.x : _sr.z)*D; if(v>best){ best=v; lead=q; } } const rem=(line-best*D)*D; if(rem<-13 || rem>64) continue; done.add(key); if(now<(r.kerbT||0)) continue;
      const T=SIG.T, lit=SIG.at(a1,X1), p=((now+SIG.off(a1,X1))%T+T)%T; if(!lit){ ok=stClear(along,X1,a1,x,z); wait=0.9; } else if(along){ ok=p<clamp(19.5-104/lead.sp,8,12); wait=T-p; } else { ok=p>=SIG.C && p<clamp(31-150/lead.sp,18.6,23); wait=((SIG.C-p)%T+T)%T; }   // (there is time enough to get over)
      if(ok || lit && wait<Math.max(0.6,rem/lead.sp)){ if(rem<8) for(const q of m) q.kerbT=now+9; continue; }
      if(lit && mh(m[0],71)<(NOW()?0.3:0.2) && WX.rain<0.4 && stClear(along,X1,a1,x,z)){ if(rem<8){ for(const q of m) q.kerbT=now+9; S.bold=(S.bold||0)+1; } continue; }
      // the last step that still ends short of the line
      const v=paceOf(lead), st0=actBegin(lead).st, stop=v*Math.max(0,st0-0.175), C=gaitOf(lead,v).C; if(rem-stop>C/2+v*0.17) continue; if(rem-stop<-7){ for(const q of m) q.kerbT=now+9; continue; }   // (too late: they are off the kerb already)
      const until=now+wait+0.2; for(const q of m){ const {dl,st}=actBegin(q); q.act={id:15, t0:now, t1:Math.max(now+st+0.3, until+0.9*mh(q,Math.floor(now/T)%7+72)*(G?0.4:1)), dl, st, tr:0, ax:0, az:0, sp:-2, free:0, kerb:true, gap:lit ? null : [along,X1,a1,9+7*mh(m[0],79)]}; mindPut(q); }
      if(r.grp) sceneHeld(r); S.wait=(S.wait||0)+1; } }

  // ---- the traffic's part (d4_corners.js, drive): whoever is in the road is stopped for; a car does not pass a trolley that stands; and
  // the trolley and the jitney halt where somebody waits
  function carMind(c, D, want, t){ const P=W.inRoad; if(P && c.px!=null) for(const p of P){ const a=((c.vert ? p.z-c.pz : p.x-c.px))*D-c.len; if(a<-3 || a>100) continue; const q=c.vert ? p.x-c.px : p.z-c.pz, u=q+(c.vert ? p.vx : p.vz)*1.1; if(Math.min(Math.abs(q),Math.abs(u))>21 && q*u>0) continue; want=Math.min(want, a<15 ? 0 : (a-11)*0.9); }
    if(c.vert) return want;
    if(!c.line){ if(W.trolleys && c.av===MAP.ATLANTIC) for(const o of W.trolleys){ if(!o.halt || !o.open || o.hd!==D) continue; const gap=(o.at-c.at)*D-c.len-o.len-9; if(gap>-8 && gap<130) want=Math.min(want, gap<2 ? 0 : gap*0.8); } return want; }
    if(!c.halt){ const [cx]=stLens(); for(const s of W.avStops||[]){ if(s.D!==D || s.av!==c.av || s===c.done || s.here || Math.abs(s.X-cx)>1300) continue; const d=(s.at-c.at)*D; if(d<0 || d>150 || d<c.v*c.v/230) continue; if((s.riders||[]).some(q=>!q.wk && (q.rd.st==='wait' && !q.away || q.rd.st==='ride' && t-q.rd.t>24))){ c.halt=s; c.open=0; } break; } }
    const s=c.halt; if(!s) return want; const d=(s.at-c.at)*D;
    if(s.D!==D || d<-14){ c.halt=null; c.open=0; if(s.here===c) s.here=null; c.done=s; return want; }
    // (a few steps short of its place, and held there by whoever waits before it at the light: it opens where it stands. Its doors were shut for
    //  twelve seconds, with people waiting beside it: seen on the film of 28 December 2026)
    if(!c.open){ c.stood=c.v<1 && d<34 ? c.stood||t : 0; if(d<2.2 || c.stood && t-c.stood>0.8){ if(c.v<1){ c.open=t; c.stood=0; s.here=c; s.n=0; s.slip=Math.max(0,d); } return 0; } return Math.min(want, Math.max(4,d*0.75)); }
    if(t-c.open>3 && s.n<=0 && !(s.riders||[]).some(q=>q.rd.st==='wait' && !q.wk && !q.away && t-c.open<4.5) || t-c.open>17){ s.here=null; c.halt=null; c.open=0; c.done=s; return want; }
    return 0; }

  // ---- doors: from the pavement in, over the step, and over the porch where there is one ----
  function stWay(d){ const s=d.s, z=d.z, L=[]; if(d.D) L.push([d.x,z+s*(d.D+17)],[d.x,z+s*(d.D+5)],[d.x,z+s*(d.D-5)],[d.x,z+s*14]); else L.push([d.x,z+s*16]); L.push([d.x,z+s*5],[d.x,z-s*17]); return L; }
  // in at a door and gone (then: what follows, once inside), and out of it on to the pavement
  const stIn=(d,then)=>{ const w=stWay(d), n=w.length; return [...w.map((p,i)=>wkTo(p[0],p[1],false,{lock:i>0, do(q,s){ q.wk.door=d; if(i>=n-2){ q.wk.at=true; d.want=1; } walkLeg(q,s); }})), {lock:true,do(q){ q.wk.at=false; q.wk.hid=true; q.away=true; townShade(q,false); then(q); }}]; };
  const stOut=d=>{ const w=stWay(d).reverse(), h=w[0]; return [{lock:true,do(q){ const K=q.wk; K.door=d; K.hid=true; q.away=true; walkStand(q,h[0],h[1],d.s>0?0:Math.PI,walkY(h[0],h[1]),0); K.at=true; d.want=1; walkDwell(q,{n:0,ax:h[0],az:h[1]+d.s*60,t:0.5}); }},
      ...w.slice(1).map((p,i)=>wkTo(p[0],p[1],false,{lock:true,do(q,s){ if(i===0){ q.wk.hid=false; q.away=false; townShade(q,true); } walkLeg(q,s); }})), {do(q){ q.wk.at=false; q.wk.door=null; walkNext(q); }}]; };
  const stRest=q=>{ q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; mindPut(q); };
  const stBusy=d=>d.busy || d.bad || W.doorsOff;
  // the leaf of each door eases to where it is wanted
  function stDoors(dt){ for(const d of W.avDoors||[]){ if(!d.want && !d.o) continue; let want=0; for(const q of WK.on) if(q.wk && q.wk.door===d && q.wk.at){ want=1; break; } d.want=want; if(d.o!==want){ d.o+=clamp(want-d.o,-dt*1.6,dt*2.8); avDoorPut(d); } } }

  // ---- the stops ----
  function rideOver(q){ const R=q.rd; Object.assign(q,{L:0,pose:0,do:0}); R.t=W.t; if(R.off){ R.off=false; R.s.n=Math.max(0,R.s.n-1); } if(R.d && R.st!=='in'){ R.d.busy=false; R.d=null; } }
  function rideBoard(q, s, k){ const R=q.rd, x=s.door-s.D*(s.slip||0)+s.D*(k%2?6:-6), side=Math.sign(s.z-s.av), kerb=s.av+side*(MAP.AVE_W/2+7); s.n++; R.off=true;
    walkStart(q,[wkTo(x,kerb,false,{lock:true}), wkTo(x,s.side+side*7,false,{lock:true}), wkTo(x,s.side-side*13,false,{lock:true}), {lock:true,do(q){ R.st='ride'; q.wk.hid=true; q.away=true; townShade(q,false); rideOver(q); walkDone(q); }}],'ride'); q.wk.over=()=>{ R.st='wait'; rideOver(q); }; STR.stat.on=(STR.stat.on||0)+1; }
  function rideAlight(q, s, k){ const R=q.rd, x=s.door-s.D*(s.slip||0)+s.D*(k%2?6:-6), side=Math.sign(s.z-s.av), z=s.av+side*(MAP.AVE_W/2+16); let d=null, bd=1e9; for(const D of W.avDoors||[]){ if(D.av!==s.av || D.s!==-side || stBusy(D)) continue; const u=Math.abs(D.x-x); if(u<bd && u>18 && u<300 && walkFree(x,z,D.x,D.z+D.s*(D.D+17))){ bd=u; d=D; } }
    s.n++; R.off=true; if(d){ d.busy=true; R.d=d; } R.st='busy'; Object.assign(q,{x, z:s.side-side*13, y:MAP.TOWN_Y});
    walkStart(q,[{lock:true,do(q){ q.wk.hid=true; walkStand(q,x,s.side-side*13,side>0?0:Math.PI,MAP.TOWN_Y,0); walkDwell(q,{n:0,ax:x,az:z,t:0.2+0.9*k}); }}, wkTo(x,s.side+side*7,false,{lock:true,do(q,o){ q.wk.hid=false; q.away=false; townShade(q,true); walkLeg(q,o); }}), wkTo(x,z,false,{lock:true}), {do(q){ R.off=false; s.n--; walkNext(q); }},
      ...(d ? stIn(d,q=>{ R.st='in'; rideOver(q); walkDone(q); }) : [wkTo(R.x,R.z,true), {do(q){ rideWait(q); }}])],'ride'); q.wk.home={x:R.x,z:R.z,hd:R.hd,y:MAP.TOWN_Y,L:0,pose:0,do:0}; q.wk.over=()=>{ if(R.d) R.d.busy=false; R.d=null; R.st='wait'; rideOver(q); q.away=false; townShade(q,true); }; STR.stat.off=(STR.stat.off||0)+1; }
  function rideWait(q){ const R=q.rd; walkStand(q,R.x,R.z,R.hd,MAP.TOWN_Y,0); R.st='wait'; rideOver(q); stRest(q); walkDone(q); }
  function rideBack(q){ const R=q.rd, d=R.d, w=stWay(d)[0]; if(!walkFree(w[0],w[1],R.x,R.z)){ R.t=W.t; return; } R.st='busy'; walkStart(q,[...stOut(d), {do(q){ d.busy=false; R.d=null; walkNext(q); }}, wkTo(R.x,R.z,true), wkDo(0,R.x+Math.sin(R.hd)*60,R.z+Math.cos(R.hd)*60,0.6), {do(q){ rideWait(q); }}],'ride'); q.wk.home={x:R.x,z:R.z,hd:R.hd,y:MAP.TOWN_Y,L:0,pose:0,do:0}; q.wk.over=()=>{ d.busy=false; R.d=null; R.st='wait'; rideOver(q); q.away=false; townShade(q,true); }; }
  function stopsLook(){ const [cx,cz]=stLens(), t=W.t; if(cz>400) return; const late=W.hour<6 || W.hour>23.2; for(const s of W.avStops||[]){ if(Math.abs(s.X-cx)>1000 || Math.abs(s.av-cz)>900) continue; const c=s.here;
      if(c && c.open && t-c.open>0.5 && t-c.open<9){ let k=0; for(const q of s.riders) if(!q.wk && q.rd.st==='ride' && t-q.rd.t>24 && k<2) rideAlight(q,s,k++); if(!k || t-c.open>2.4) for(const q of s.riders) if(!q.wk && q.rd.st==='wait' && !q.away && mindFree(q) && !(q.act && q.act.id && t<q.act.t1) && t-q.rd.t>4 && k<4) rideBoard(q,s,k++); }
      else if(!c) for(const q of s.riders){ if(q.wk || q.rd.st!=='in' || t-q.rd.t<16+14*mh(q,77) || late) continue; if(q.rd.d) rideBack(q); else { q.rd.st='ride'; q.rd.t=t; } break; } } }
  // far from anybody who could see it, they are where a day would have them: some waiting, some gone
  function rideStart(){ for(const q of STR.ride){ q.wk=null; const R=q.rd; if(R.st==='ride'){ q.away=true; townShade(q,false); } } }

  // ---- the letter carrier's round ----
  function postLook(){ const [cx,cz]=stLens(), work=W.hour>8 && W.hour<17.4 && WX.rain<0.5; for(const P of STR.post){ const q=P.q; if(q.wk || W.t<P.t || q.away || !work || Math.hypot(q.x-cx,q.z-cz)>640 || !mindFree(q) || q.act && q.act.id && q.act.id<16.5 && W.t<actHome(q.act)) continue;
      let d=null; for(let k=0;k<2 && !d;k++){ const n=P.L[P.i+P.dir], c=P.L[P.i], hop=n && Math.abs(n.x-c.x)<330 && Math.floor(n.x/MAP.STREET)===Math.floor(c.x/MAP.STREET); if(hop){ P.i+=P.dir; d=n; } else P.dir=-P.dir; } if(!d){ P.t=W.t+9; continue; }
      const w=stWay(d), n=w.length-1, side=-d.s, zp=d.av+side*88, legs=[[q.x,zp],[d.x,zp]], all=[[q.x,q.z],...legs,w[0]]; if(stBusy(d) || all.some((p,i)=>i && !walkFree(all[i-1][0],all[i-1][1],p[0],p[1]))){ P.t=W.t+1.5; continue; }   // (out to the pavement, along it, and in at the next)
      const up=[...legs,...w.slice(0,n)], back=w.slice(0,n-1).reverse(); if(!back.length) back.push([d.x+P.dir*9,w[0][1]]);
      const steps=[...up.map((p,i)=>wkTo(p[0],p[1],i===up.length-1,{lock:i>2})), wkDo(16,d.x,d.z-d.s*30,1.5+1.4*Math.random()), ...back.map(p=>wkTo(p[0],p[1],false)), {do(q){ const p=walkAt(q); walkStand(q,p.x,p.z,p.hd,MAP.TOWN_Y,0); stRest(q); walkDone(q); P.t=W.t+0.05; }}];
      walkStart(q,steps,'post'); STR.stat.post=(STR.stat.post||0)+1; } }

  // ---- what people walking along an avenue stop for (g_walks.js, walkLook): one they know, a letter to post, a paper, a shop, their own door ----
  function streetErrand(q, cx, cz, wet, open){ pplPos(q,_wp); const x=_wp.x, z=_wp.z, dx=Math.sin(_wp.hd), dir=Math.sign(dx), av=stAve(z), side=Math.sign(z-av), dz=Math.abs(z-av); if(Math.abs(dx)<0.98 || dz<66 || dz>104 || Math.hypot(x-cx,z-cz)>560 || Math.abs(x-Math.round(x/MAP.STREET)*MAP.STREET)<76) return false;
    if(!wet && Math.random()<0.3 && walkMeet(q,x,z,dir)) return true;
    for(const [L,what] of [[W.avMail,'letter'],[W.avNews,'news']]) if(Math.random()<0.4) for(const b of L||[]){ const a=(b.x-x)*dir, bz=b.z+side*12; if(a<22 || a>140 || Math.sign(b.z-av)!==side || Math.abs(b.z-av)>90 || !roomFor(b.x,bz,4.4) || !walkFree(x,z,b.x,bz) || WK.on.some(p=>p.wk && p.wk.box===b)) continue;
        walkStart(q,[wkTo(b.x,bz,true), wkDo(16,b.x,b.z-side*30,what==='letter' ? 1.8 : 2.8), wkHome()],what); q.wk.box=b; q.wk.dir=walkDir(q,dir); return true; }
    let best=null; for(const d of W.avDoors||[]){ if(d.av!==av || d.s!==-side || stBusy(d) || d.shut) continue; const a=(d.x-x)*dir; if(a<24 || a>150) continue; if(!best || a<best[1]) best=[d,a]; } if(!best) return false; const d=best[0], shop=d.kind==='shop', w=stWay(d);
    if(shop && !open) return false; const steps=[]; let px=x, pz=z; const look=shop && !wet && Math.random()<0.6, inn=wet || Math.random()<(shop?0.6:0.35); if(!look && !inn) return false;
    if(look){ const wx=d.x+(Math.random()<0.5?-1:1)*(32+8*Math.random()), wz=d.z+d.s*(11+3*Math.random()); if(Math.abs(wx-d.f.x)>d.f.w/2-10 || !roomFor(wx,wz,4.6) || !walkFree(x,z,wx,wz)) return false; steps.push(wkTo(wx,wz,true), wkDo(1,wx+3*(Math.random()-0.5),d.z-d.s*12,3.5+6*Math.random())); px=wx; pz=wz; }
    if(inn){ if(!walkFree(px,pz,w[0][0],w[0][1])) return false; d.busy=true; steps.push(...stIn(d,q=>walkDwell(q,{n:0,ax:d.x,az:d.z+d.s*60,t:shop ? 5+11*Math.random() : 9+16*Math.random()})), ...stOut(d), {do(q){ d.busy=false; walkNext(q); }}); }
    steps.push(wkHome()); walkStart(q,steps,inn ? (shop?'store':'home') : 'window'); q.wk.dir=walkDir(q,dir); if(inn) q.wk.over=()=>{ d.busy=false; }; return true; }
  // (how many are out on what the streets themselves send them on: they do not count against the errands of the rest)
  const streetOwn=()=>{ let n=0; for(const p of WK.on) if(p.wk && (p.wk.what==='ride' || p.wk.what==='post')) n++; return n; };

  function stGate(){ const G=W.avGate; if(!G) return; let n=0; for(const c of W.trolleys||W.jitneys||[]){ if(!c.open || !c.halt || n>3 || W.t-c.open<0.25 || c.px==null) continue; WK.m2.makeRotationY(c.ry); WK.m2.setPosition(c.px,MAP.TOWN_Y,c.pz); walkPropPut({B:G},n++,WK.m2); } for(let i=n;i<G.n;i++){ WK.m2.makeTranslation(0,-900,0); walkPropPut({B:G},i,WK.m2); } G.n=n; }
  function streetTick(dt){ const S=STR; if(!W.avDoors) return; if(S.rec!==PPL.rec){ if(!PPL.rec.length || !PPL.rec[0].gA) return; S.rec=PPL.rec; S.stat={}; S.t=1; S.t2=2; rideStart(); for(const s of W.avStops||[]){ s.here=null; s.n=0; } for(const L of [W.trolleys,W.jitneys]) for(const c of L||[]) c.line=1; }
    if((S.t3=(S.t3||0)-(dt||0.05))<=0){ S.t3=0.25; avFarLook(); }
    if(!(dt>0)) return; stDoors(dt); if(WK.m2) stGate(); if(W.cover) return;
    if((S.t-=dt)<=0){ S.t=0.14; kerbLook(); } if((S.t2-=dt)<=0){ S.t2=0.5; stopsLook(); postLook(); } }
  const acStreet={ get status(){ return Object.assign({riders:STR.ride.length, post:STR.post.length, road:(W.inRoad||[]).length}, STR.stat, W.stats.street); }, get stops(){ return W.avStops; } };
