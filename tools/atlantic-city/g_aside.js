  // ---------- STEPPING ASIDE: people who walk give way to one another ("Work out overlapping issues", the steward, 2026-12-22) ----------
  // Everybody's walk is a line worked out beforehand, so two who met went through each other: about one in ten of the whole crowd was
  // in somebody else at any moment (counted 2026-12-23). Those near the lens now look two seconds ahead. Each, or each company as
  // one, tries a dozen places to the left and to the right of their own line against where everybody will be by then, and eases over
  // to the clearest one as they walk; when the way is free again they drift back. Whoever has chosen counts for those who choose
  // after them, so two who meet do not both dodge the same way. A rolling chair keeps its line and everybody goes round it. Nobody
  // steps into a bench or a wall to do it (roomFor). How far one is over just now is r.sd, to the left, added to their place in
  // their company (pplOffPut, pplPos).
  const ASIDE={ on:true, t:0, rec:null, U:new Map(), MAX:17, V:9, give:[], stat:{near:0, over:0, gave:0} }, ASIDE_T=[0.05,0.5,0.95,1.4,1.9,2.4,3.1], ASIDE_W=[1.5,1.25,1,0.8,0.6,0.4,0.25], ASIDE_C=[0,2,-2,4,-4,6.5,-6.5,9,-9,12,-12,15,-15];
  const asideR=r=>r.where==='chair' ? 9.5 : 6.6*(r.sc||1);
  function asideLook(){ const A=ASIDE, E=camera.matrixWorld.elements, cx=E[12]-E[8]*140, cz=E[14]-E[10]*140, P=A.P=[], now=W.t, units=new Map();
    for(const r of attention.around(cx,cz)){ if(r.away || r.where==='ride' || r.where==='surf' || r.pose===6 || r.pose===4 || !r.gA) continue; const o=r._as||(r._as={}); pplPos(r,o); if(Math.abs(o.x-cx)>330 || Math.abs(o.z-cz)>330) continue;
      const a=r.act, busy=!!(a && now<a.t1+0.05 && now>=a.t0 && a.id), walks=r.L>0.5 && !busy, sp=walks ? r.sp : 0; o.r=r; o.busy=busy; o.sx=Math.sin(o.hd); o.cx=Math.cos(o.hd); o.vx=o.sx*sp; o.vz=o.cx*sp; o.R=a && a.body && a.body.fell ? 13 : asideR(r); o.go=0;   // (who sits on the ground has legs, too)
     
      if(busy && a.sp>0){ const dx=a.ax-o.x, dz=a.az-o.z, d=Math.hypot(dx,dz)||1; if(d>2){ o.vx=dx/d*a.sp; o.vz=dz/d*a.sp; } }
      P.push(o); if(walks && r.where!=='chair' && !r.wk){ const k=r.grp||r, u=units.get(k); if(u) u.push(o); else units.set(k,[o]); } }
    // (a bird on the ground is somebody too: they walk round him. Until 24 December 2026 the people's shader pushed them off him, without a step)
    for(const B of W.birds||[]) if(B.mode==='ground' && Math.abs(B.r.x-cx)<330 && Math.abs(B.r.z-cz)<330){ const v=Math.abs(B.v)>6 ? B.v : 0; P.push({r:{}, x:B.r.x, z:B.r.z, y:B.g, hd:B.r.head, sx:Math.sin(B.r.head), cx:Math.cos(B.r.head), vx:Math.sin(B.r.head)*v*0.6, vz:Math.cos(B.r.head)*v*0.6, R:13.5, go:0}); }
    { const C=W.road && W.road.cora; if(C && !C.gone && Math.abs(C.x-cx)<330 && Math.abs(C.z-cz)<330){ const s=Math.sin(C.hd), c=Math.cos(C.hd); P.push({r:{}, x:C.x, z:C.z, y:C.y, hd:C.hd, sx:s, cx:c, vx:s*C.v, vz:c*C.v, R:7.5, go:0}); } }   // (and Cora, who is not of the crowd: g_cora.js)
    asideGive(P);
    for(const [key,m] of units){ const sd=m[0].r.sd||0, U=A.U.get(key), near=[];
      for(const p of m) for(const q of P){ if(q===p || p.r.grp && q.r.grp===p.r.grp || Math.abs(q.y-p.y)>20) continue; const dx=q.x-p.x, dz=q.z-p.z; if(dx*dx+dz*dz<130*130) near.push(p,q); }
      let best=0, bc=1e9; if(near.length) for(const c of ASIDE_C){ const to=U && c===0 ? U.to : clamp(sd+c,-A.MAX,A.MAX), go=to-sd; let v=0.02*Math.abs(go)+0.014*Math.abs(to);
        for(let n=0;n<near.length && v<bc;n+=2){ const p=near[n], q=near[n+1], R=p.R+q.R+0.8; for(let k=0;k<ASIDE_T.length;k++){ const t=ASIDE_T[k], g=Math.min(Math.abs(go),A.V*t)*Math.sign(go), h=Math.min(Math.abs(q.go),A.V*t)*Math.sign(q.go); const dx=q.x+q.vx*t+q.cx*h-p.x-p.vx*t-p.cx*g, dz=q.z+q.vz*t-q.sx*h-p.z-p.vz*t+p.sx*g, d=dx*dx+dz*dz; if(d<R*R){ const e=1-Math.sqrt(d)/R; v+=ASIDE_W[k]*e*e*10; } } }
        if(v<bc && m.every(p=>roomFor(p.x+p.cx*go+p.sx*7, p.z-p.sx*go+p.cx*7, 5) && roomFor(p.x+p.cx*go+p.sx*22, p.z-p.sx*go+p.cx*22, 5) || Math.abs(to)<0.1)){ bc=v; best=to; } }
      for(const p of m) p.go=best-sd; if(U){ U.to=best; U.at=now; } else if(Math.abs(best)>0.1) A.U.set(key,{m:key.m||[key], sd, v:0, to:best, at:now}); }
    A.stat.near=P.length; }
  // who stands where a bird is coming makes room for him: a pace or two to where there is some, on their feet, and back when he has gone by
  function asideGive(P){ const G=ASIDE.give, now=W.t; for(let i=G.length-1;i>=0;i--){ const q=G[i], a=q.act; if(!a || a.id!==15 || a.town || now>a.t1){ G.splice(i,1); continue; }
      if(a.t1-now<0.5 && W.birds.some(B=>B.mode==='ground' && Math.hypot(B.r.x-q.x-q.off[0]*Math.sin(q.hd), B.r.z-q.z-q.off[0]*Math.cos(q.hd))<27)){ a.t1+=1.2; a.free+=1.2; mindPut(q); } }   // (he is still there: they stay where they went)
    if(G.length>3) return;
    for(const B of W.birds||[]){ if(B.mode!=='ground' || B.slap) continue; const r=B.r, sn=Math.sin(r.head), cs=Math.cos(r.head), go=B.v>8;
      for(const o of P){ const q=o.r, dx=o.x-r.x, dz=o.z-r.z, d=Math.hypot(dx,dz); if(d>34 || !q.gA || q.L>0.5 || q.wk || q.say || q.tw || (q.pose!==0 && q.pose!==3) || q.where==='rail' && d>15 || Math.abs(o.y-B.g)>9 || !mindCan(q) || !mindFree(q) || now<(q.giveT||0) || q.act && now<q.act.t1) continue;
        const to=(dx*sn+dz*cs)/(d||1); if(!(d<15 || go && to>0.72 && d<(16+B.v*0.28))) continue;
        const side=dx*cs-dz*sn>=0 ? 1 : -1, a0=go && to>0.5 ? r.head+side*1.25 : Math.atan2(dx,dz); let ok=false;
        for(const da of [0,0.5,-0.5,1,-1,1.6,-1.6]){ const a=a0+da*side, s=clamp(27-d*0.6,9,15), x=o.x+Math.sin(a)*s, z=o.z+Math.cos(a)*s; if(!mindPath(o.x,o.z,x,z) || P.some(p=>p!==o && Math.hypot(p.x+p.vx*0.6-x,p.z+p.vz*0.6-z)<p.R+7)) continue;
          if(mindAct(q,'give',o.x-Math.sin(a)*9,o.z-Math.cos(a)*9)){ const A=q.act; if(A.id===15 && A.sp>0 && A.sp<5e3){ A.ax=x; A.az=z; A.tr=actBack(s); mindPut(q); } G.push(q); ASIDE.stat.gave++; ok=true; } break; }
        q.giveT=now+(ok ? 7 : 1.5); if(G.length>3) return; } } }
  // Who is about to be passed by a little tram takes a side, the one they are on when it is still some way off, and keeps it until it has
  // gone by. Until 27 December 2026 the side went by where they were at each moment, and one who was drifting over the middle of its lane
  // just then was put across it in a single picture. (r.ts, a figure in threes, one place to each tram: tramPart)
  const TRSIDE=new Set();
  function tramSides(){ for(const r of TRSIDE){ let ts=r.ts||0; for(let i=0;i<3;i++){ const t=Math.floor(ts/TS3[i])%3; if(!t) continue; const c=tramOn(i); if(c){ pplPos(r,_ta); if(Math.abs(_ta.x-c.x)<153) continue; } ts-=t*TS3[i]; }
      if(ts!==(r.ts||0)){ r.ts=ts; pplOffPut(r); } if(!ts) TRSIDE.delete(r); }
    for(let i=0;i<3;i++){ const c=tramOn(i); if(!c) continue; for(const r of attention.around(c.x,c.z)){ if(r.away || !r.gA || Math.floor((r.ts||0)/TS3[i])%3) continue; const ts=r.ts||0; r.ts=0; pplPos(r,_ta); r.ts=ts; const d=_ta.z-c.z;
        if(Math.abs(_ta.x-c.x)>176 || Math.abs(d)>60 || Math.abs(Math.cos(_ta.hd))>0.6 && r.L>0.5) continue; r.ts=ts+(d<0 ? 1 : 2)*TS3[i]; TRSIDE.add(r); pplOffPut(r); } } }   // (who is crossing the boards goes on by where they are)
  const _ta={x:0,z:0,y:0,hd:0};
  function asideTick(dt){ const A=ASIDE; if(A.rec!==PPL.rec){ A.rec=PPL.rec; A.U.clear(); A.give.length=0; TRSIDE.clear(); A.t=0.5; } if(!(dt>0) || !PPL.rec.length) return;
    if((A.t-=dt)<=0){ A.t=0.12; tramSides(); if(A.on) asideLook(); waitLook(); }
    let n=0; for(const [key,U] of A.U){ if(W.t-U.at>0.6 || !A.on) U.to=0; const back=Math.abs(U.to)<0.1, w=back ? 1.8 : 3.6, lim=Math.min(back ? 4 : 9.5, 0.5*U.m[0].sp); if(U.m.some(r=>r.act && r.act.id && W.t<r.act.t1+(r.act.tr||0)+0.1 && W.t>=r.act.t0)){ U.v=0; for(const r of U.m) if(r.sh){ r.sh*=Math.max(0,1-6*dt); if(Math.abs(r.sh)<0.02) r.sh=0; pplOffPut(r); } n++; continue; }   // (nobody who has stopped goes over to the side)
      U.v+=((U.to-U.sd)*w*w-2*w*U.v)*Math.min(dt,0.05); U.v=clamp(U.v,-lim,lim); const d=U.v*Math.min(dt,0.05);
      if(back && Math.abs(U.sd)<0.05 && Math.abs(U.v)<0.2){ for(const r of U.m){ r.sd=0; r.sh=0; pplOffPut(r); } A.U.delete(key); continue; }
      n++; if(Math.abs(d)<0.0015 && !U.m[0].sh) continue; U.sd+=d; for(const r of U.m) if(r.L>0.5){ r.sd=U.sd; r.sh=Math.abs(U.v)>0.15 ? Math.atan2(U.v,r.sp) : 0; pplOffPut(r); } }   // (sh: they go there the way they face, not crabwise)
    A.stat.over=n; }

  // ---------- NOBODY IS RUN OVER: a rolling chair and a little tram wait for whoever is in their way ----------
  // (A woman sat dazed on the boards, and a rolling chair went through her: a film of 28 December 2026.) A chair is three people and a
  // thing on wheels, all going by the same clock. The same act holds them all, "making room" (15, which moves neither hand nor foot), for
  // as long as it takes, and the chair's own place is reckoned with the same wait (chairHeld, d6_chairs.js). It waits for who is down, for
  // who has stopped in its lane over something, and for a bird on the boards. A tram has a wait of its own (d2_details.js: hold), and
  // waits for who is down; everybody else steps out of its way.
  const WAITS={O:[], n:0, k:0}, chairHeld=c=>c.mem && c.mem[0].act ? actHeld(c.mem[0].act) : 0;
  function waitLook(){ const O=WAITS.O, now=W.t; O.length=0; if(!W.chairs && !W.trams) return;
    for(const q of KNOCK.S){ const a=q && q.act, b=a && a.body; if(b) O.push({x:a.px+(b.fell ? 7*Math.sin(a.phd) : 0), z:a.pz+(b.fell ? 7*Math.cos(a.phd) : 0), y:q.y+a.py, R:b.fell ? 15 : 8, down:1}); }
    for(const o of ASIDE.P||[]){ const a=o.r.act; if(o.busy && !a.body && o.r.where!=='chair' && (o.r.L>0.5 || a.sp>0) && Math.hypot(o.vx,o.vz)<6) O.push({x:o.x, z:o.z, y:o.y, R:6}); }
    for(const B of W.birds||[]) if(B.mode==='ground' && !B.perch && !B.slap && Math.abs(B.v)<30) O.push({x:B.r.x, z:B.r.z, y:B.g, R:8});
    for(const c of W.chairs||[]) if(c.on) O.push({x:c.px-8*Math.sin(c.ph_), z:c.pz-8*Math.cos(c.ph_), y:MAP.DECK_Y, R:24, S:11, c});   // (and a chair that waits, for the one behind it)
    WAITS.k=0; for(const c of W.chairs||[]){ if(c.px==null || !(c.L>0.5)) continue; if(!c.mem){ c.mem=PPL.rec.filter(r=>r.where==='chair' && r.ph===c.ph).sort((a,b)=>a.pose-b.pose); if(!c.mem.length) c.mem=[{}]; }
      const M=c.mem, a=M[0].act, on=c.on=!!(a && a.chair && now<a.t1); if(!M[0].gA || M[0].away || !on && !O.length) continue; const s=Math.sin(c.ph_), k=Math.cos(c.ph_); let u0=1e9;
      for(const o of O){ const dx=o.x-c.px, dz=o.z-c.pz, u=dx*s+dz*k-o.R; if(o.c && (o.c===c || u+o.R<4 || Math.cos(o.c.ph_-c.ph_)<0.7)) continue; if(Math.abs(o.y-MAP.DECK_Y)<20 && Math.abs(dx*k-dz*s)<16+(o.S||o.R) && u+o.R>-14 && u<u0) u0=u; } u0-=20;   // (how far its front is from them)
      if(u0>(on ? 13 : 6+1.4*c.sp)) continue; WAITS.k++;
      if(!on){ let {dl,st}=actBegin(M[0]); if(c.sp*(st-0.17)>Math.max(u0,0)+3) st=Math.round(clamp(u0/c.sp+0.17,0.2,Math.max(st,0.2))*40)/40; const t1=now+st+0.8; for(const r of M){ r.act={id:15, t0:now, t1, dl, st, tr:0, ax:0, az:0, sp:0, free:t1, chair:1}; mindPut(r); } WAITS.n++; }
      else if(a.t1-now<0.45) for(const r of M){ r.act.t1=r.act.free=now+0.7; mindPut(r); } } }   // (they stop on their own foot where there is room for it, at once where there is none)
  const tramWaits=c=>WAITS.O.some(o=>{ const u=(o.x-c.x)*(c.east ? 1 : -1); return o.down && Math.abs(o.z-c.z)<15+o.R && u>-50 && u-o.R<84; });
  // who is down and half under a chair or a tram: which way is out, and how far (a unit vector and a length). Whatever is on wheels is a solid thing, and
  // pushes them off to its side (knockTick). m: how much room they take
  function wheelsOff(x, z, m){ const out=(px,pz,s,k,v,w)=>{ const d=w+m-Math.abs(v); for(const g of v<0 ? [-1,1] : [1,-1]){ const X=x+k*g*(g*v<0 ? w+m-g*v : d), Z=z-s*g*(g*v<0 ? w+m-g*v : d); if(roomFor(X,Z,5)) return [k*g,-s*g,g*v<0 ? w+m-g*v : d]; } return null; };
    for(const c of W.chairs||[]){ if(c.px==null) continue; const dx=x-c.px, dz=z-c.pz; if(Math.abs(dx)>50 || Math.abs(dz)>50) continue; const s=Math.sin(c.ph_), k=Math.cos(c.ph_), u=dx*s+dz*k, v=dx*k-dz*s; if(Math.abs(v)<16+m && u>-30-m && u<21+m) return out(c.px,c.pz,s,k,v,16); }
    for(let i=0;i<3;i++){ const c=tramOn(i); if(!c || Math.abs(x-c.x)>63+m || Math.abs(z-c.z)>=15+m) continue; const s=c.east ? 1 : -1; return out(c.x,c.z,s,0,-(z-c.z)*s,15); } return null; }
  // is there a chair or a tram here, or will there be in so many seconds? (m: how near) So that nobody is thrown under one
  function wheelsAt(x, z, m, soon){ for(const c of W.chairs||[]){ const dx=x-c.px, dz=z-c.pz; if(c.px==null || Math.abs(dx)>70 || Math.abs(dz)>70) continue; const s=Math.sin(c.ph_), k=Math.cos(c.ph_), u=dx*s+dz*k; if(Math.abs(dx*k-dz*s)<16+m && u>-28-m && u<20+m+(soon && !c.on && c.L>0.5 ? c.sp*soon : 0)) return true; }
    for(let i=0;i<3;i++){ const c=tramOn(i); if(!c || Math.abs(z-c.z)>=15+m) continue; const u=(x-c.x)*(c.east ? 1 : -1); if(u>-63-m && u<63+m+(soon||0)*c.sp) return true; } return false; }
