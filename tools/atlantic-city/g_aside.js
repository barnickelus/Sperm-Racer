  // ---------- STEPPING ASIDE: people who walk give way to one another ("Work out overlapping issues", the steward, 2026-12-22) ----------
  // Everybody's walk is a line worked out beforehand, so two who met went through each other: about one in ten of the whole crowd was
  // in somebody else at any moment (counted 2026-12-23). Those near the lens now look two seconds ahead. Each, or each company as
  // one, tries a dozen places to the left and to the right of their own line against where everybody will be by then, and eases over
  // to the clearest one as they walk; when the way is free again they drift back. Whoever has chosen counts for those who choose
  // after them, so two who meet do not both dodge the same way. A rolling chair keeps its line and everybody goes round it. Nobody
  // steps into a bench or a wall to do it (roomFor). How far one is over just now is r.sd, to the left, added to their place in
  // their company (pplOffPut, pplPos).
  const ASIDE={ on:true, t:0, rec:null, U:new Map(), MAX:17, V:9, stat:{near:0, over:0} }, ASIDE_T=[0.05,0.5,0.95,1.4,1.9,2.4], ASIDE_W=[1.5,1.25,1,0.8,0.6,0.4], ASIDE_C=[0,2,-2,4,-4,6.5,-6.5,9,-9,12,-12,15,-15];
  const asideR=r=>r.where==='chair' ? 9.5 : 6.6*(r.sc||1);
  function asideLook(){ const A=ASIDE, E=camera.matrixWorld.elements, cx=E[12]-E[8]*140, cz=E[14]-E[10]*140, P=[], now=W.t, units=new Map();
    for(const r of attention.around(cx,cz)){ if(r.away || r.where==='ride' || r.where==='surf' || r.pose===6 || r.pose===4 || !r.gA) continue; const o=r._as||(r._as={}); pplPos(r,o); if(Math.abs(o.x-cx)>330 || Math.abs(o.z-cz)>330) continue;
      const a=r.act, busy=!!(a && now<a.t1+0.05 && now>=a.t0 && a.id), walks=r.L>0.5 && !busy, sp=walks ? r.sp : 0; o.r=r; o.sx=Math.sin(o.hd); o.cx=Math.cos(o.hd); o.vx=o.sx*sp; o.vz=o.cx*sp; o.R=asideR(r); o.go=0;
      if(busy && a.sp>0){ const dx=a.ax-o.x, dz=a.az-o.z, d=Math.hypot(dx,dz)||1; if(d>2){ o.vx=dx/d*a.sp; o.vz=dz/d*a.sp; } }
      P.push(o); if(walks && r.where!=='chair' && !r.wk){ const k=r.grp||r, u=units.get(k); if(u) u.push(o); else units.set(k,[o]); } }
    for(const [key,m] of units){ const sd=m[0].r.sd||0, U=A.U.get(key), near=[];
      for(const p of m) for(const q of P){ if(q===p || p.r.grp && q.r.grp===p.r.grp || Math.abs(q.y-p.y)>20) continue; const dx=q.x-p.x, dz=q.z-p.z; if(dx*dx+dz*dz<130*130) near.push(p,q); }
      let best=0, bc=1e9; if(near.length) for(const c of ASIDE_C){ const to=U && c===0 ? U.to : clamp(sd+c,-A.MAX,A.MAX), go=to-sd; let v=0.02*Math.abs(go)+0.014*Math.abs(to);
        for(let n=0;n<near.length && v<bc;n+=2){ const p=near[n], q=near[n+1], R=p.R+q.R+0.8; for(let k=0;k<ASIDE_T.length;k++){ const t=ASIDE_T[k], g=Math.min(Math.abs(go),A.V*t)*Math.sign(go), h=Math.min(Math.abs(q.go),A.V*t)*Math.sign(q.go); const dx=q.x+q.vx*t+q.cx*h-p.x-p.vx*t-p.cx*g, dz=q.z+q.vz*t-q.sx*h-p.z-p.vz*t+p.sx*g, d=dx*dx+dz*dz; if(d<R*R){ const e=1-Math.sqrt(d)/R; v+=ASIDE_W[k]*e*e*10; } } }
        if(v<bc && m.every(p=>roomFor(p.x+p.cx*go+p.sx*7, p.z-p.sx*go+p.cx*7, 5) && roomFor(p.x+p.cx*go+p.sx*22, p.z-p.sx*go+p.cx*22, 5) || Math.abs(to)<0.1)){ bc=v; best=to; } }
      for(const p of m) p.go=best-sd; if(U){ U.to=best; U.at=now; } else if(Math.abs(best)>0.1) A.U.set(key,{m:key.m||[key], sd, v:0, to:best, at:now}); }
    A.stat.near=P.length; }
  function asideTick(dt){ const A=ASIDE; if(A.rec!==PPL.rec){ A.rec=PPL.rec; A.U.clear(); A.t=0.5; } if(!(dt>0) || !PPL.rec.length) return;
    if((A.t-=dt)<=0){ A.t=0.12; if(A.on) asideLook(); }
    let n=0; for(const [key,U] of A.U){ if(W.t-U.at>0.6 || !A.on) U.to=0; const back=Math.abs(U.to)<0.1, w=back ? 2 : 4.6, lim=back ? 5 : 10.5; U.v+=((U.to-U.sd)*w*w-2*w*U.v)*Math.min(dt,0.05); U.v=clamp(U.v,-lim,lim); const d=U.v*Math.min(dt,0.05);
      if(back && Math.abs(U.sd)<0.05 && Math.abs(U.v)<0.2){ for(const r of U.m){ r.sd=0; pplOffPut(r); } A.U.delete(key); continue; }
      n++; if(Math.abs(d)<0.0015) continue; U.sd+=d; for(const r of U.m) if(r.L>0.5){ r.sd=U.sd; pplOffPut(r); } }
    A.stat.over=n; }
