
  // ---------- PLAY, AND STANDING IN LINE (the steward, 2026-12-27: "npc movement patterns / activity complexity and believability") ----------
  // On the sand: children who chase each other, dig a castle, fly a kite; grown people who throw a ball (in 1987 a flying disc too); on the
  // boards, in the old years, a skipping rope. At a dozen counters along the shops something to eat or drink is sold over the board, by
  // somebody who stands behind it, to a line of people that moves up as each is served; who has been served stands aside and eats, and
  // goes on. Out of season there are no games, and the lines are short; in the winter of 2027 a man goes over the sand with a metal finder.
  // The figures' part is in the people's shader (e_people.js, doings 11 to 16), by the same clock and the same numbers as what flies
  // between them here. What moves (the chase, the line) moves only near the lens; far off they stand where they were put.
  // What the record says, and what is only ordinary, or our guess: HISTORY.md, "Play and lines".
  const PLAY={ rec:null, tag:[], toss:[], rope:[], kite:[], find:[], bunch:[], stands:[], bal:[], t:0, bt:0, P:{}, n:{} };
  const plNear=(x,z,d)=>{ const e=camera.matrixWorld.elements; return Math.hypot(x-e[12],z-e[14])<d; };
  const plFine=()=>WX.rain<0.15 && W.hour>8 && W.hour<18.1;
  const plKid=()=>NOW() ? 'nkid' : 'kid';
  // (Cora has her own walk along the water at home, and her way up to the boards: no game stands in it)
  const coraWay=(x,z,hx,hz)=>Y87() && (x+hx>CORA.a-30 && x-hx<CORA.b+30 && Math.abs(z-shoreZ(x)+CORA.out)<hz+24 || Math.abs(x-CORA.a)<hx+24);
  // ---- who and where: called when the crowd has been placed and it is known who is with whom. Their own draw: nobody else moves ----
  function playCast(){ const keep=rnd, A=MAP, Q=Math.min(1,W.quality); rnd=bwRnd(0x91A7+(+W.era||2027)); const S=W.stats.play={}; for(const k of ['tag','toss','rope','kite','find','bunch','stands','bal']) PLAY[k]=[]; PLAY.rec=null; W.castles=[];
    try{
      // (in the water and on the sand the children of the old years are not in their sailor suits)
      for(const r of PPL.rec) if(r.kind==='kid' && (r.where==='beach' || r.where==='surf' || r.where==='shore')) plSuit(r);
      if(!OFFS()){ const X0=A.BW_X0+500, X1=A.BW_X1-500, boxes=[]; for(const u of W.umbrellas) boxes.push([u[0],u[2],26]); for(const q of (W.bchairs||[]).concat(W.btents||[],W.blankets||[])) boxes.push([q.x,q.z,24]); for(const g of W.guards||[]) boxes.push([g[0]+35,g[2]+20,66]); for(const q of W.sculpts||[]) boxes.push([q[0],q[2],52]); boxes.push([MACP.x,MACP.z,50]);
        const lies=PPL.rec.filter(r=>r.where==='beach' || r.where==='guard' || (r.where==='surf' || r.where==='shore') && !(r.L>0.5)); let taken=[];
        // a clear piece of beach, x by z, about there
        const spot=(x0,hx,hz,lo,hi)=>{ for(let k=0;k<60;k++){ const x=x0+R1(-160,160)*(1+k/20), sz=shoreZ(x), z=sz-R1(lo,hi); if(x<X0||x>X1||z-hz<A.BW_Z1+80) continue; if(coraWay(x,z,hx,hz) || [-1,0,1].some(s=>onPier(x+s*(hx+16),z)) || (W.groinX||[]).some(g=>Math.abs(g-x)<hx+26)) continue;
            const hit=(q,r)=>Math.abs(q[0]-x)<hx+r && Math.abs(q[1]-z)<hz+r; if(boxes.some(b=>hit(b,b[2])) || lies.some(r=>hit([r.x,r.z],13)) || taken.some(t=>Math.abs(t[0]-x)<hx+t[2]+14 && Math.abs(t[1]-z)<hz+t[3]+10)) continue; taken.push([x,z,hx,hz]); return [x,z]; } return null; };
        const row=(n,f)=>{ n=Math.max(1,Math.round(n*Q)); for(let i=0;i<n;i++) f(lerp(X0,X1,(i+0.2+0.6*rnd())/n), i); };
        const one=(kind,x,z,hd,k,o)=>{ const r=person(kind,x,z,hd,sandY(x,z),0,0,0,o); r.where='beach'; if(k) r.do=k; r.play=1; if(kind==='kid') plSuit(r); return r; };
        // a chase, down where the sand is hard: three children, one of them is it
        row(6, x=>{ const c=spot(x,92,30,58,92); if(!c) return; const G={x:c[0],z:c[1],hx:84,hz:24,q:[]}; for(let i=0;i<3;i++) G.q.push(one(plKid(), c[0]+(i-1)*34+R1(-8,8), c[1]+R1(-18,18), R1(-3,3), 0)); for(const q of G.q) q.game=G; PLAY.tag.push(G); });
        // a ball to and fro, and in 1987 a disc
        row(Y87()?10:7, (x,i)=>{ const disc=Y87() && i%2===1, d=disc ? R1(120,150) : R1(66,86), c=spot(x,d/2+10,14,60,150); if(!c) return; const a=R1(-0.12,0.12), o=0.97*rnd(), kids=rnd()<0.25, k1=kids ? plKid() : 'bather', L=[]; for(const s of [-1,1]){ const u=s<0 ? o : (o+0.5)%1; L.push(one(k1, c[0]+s*d/2, c[1]+s*a*d/2, s<0 ? Math.PI/2+a : -Math.PI/2+a, (disc?13:12)+Math.min(0.98,u))); }
          for(const [p,q] of [[0,1],[1,0]]) L[p].hd=Math.atan2(L[q].x-L[p].x, L[q].z-L[p].z); PLAY.toss.push({q:L, disc, c:PICK(disc ? [0xf0f0ea,0xff5a4a,0x4ad0e8,0xf0e040] : [0xb8402c,0x2c4a7a,0xc89a4a])}); });
        // a castle, and two who are at it, on their knees
        row(6, x=>{ const c=spot(x,32,24,95,240); if(!c) return; const [cx,cz]=c, sc=R1(0.8,1.15), t0=R1(-0.5,0.5); W.castles.push({x:cx, z:cz, s:sc, ry:R1(0,6.28)}); for(const s of [-1,1]){ const a=t0+s*1.25, x=cx+Math.sin(a)*21*sc, z=cz-Math.cos(a)*21*sc, r=one(plKid(), x, z, Math.atan2(cx-x,cz-z), 5); r.pose=7; } });
        // a kite: down by the water with the wind coming in off it, the line going up over the beach
        row(3, x=>{ const c=spot(x,16,14,66,110); if(!c) return; const w=PPL.u ? PPL.u.uWind.value : {x:0.447,y:-0.894}, r=one(rnd()<0.6 ? plKid() : NOW() ? 'ntrunks' : 'man', c[0], c[1], Math.atan2(w.x,w.y), 14); PLAY.kite.push({q:r, u:rnd(), c:PICK([0xd8402c,0xf0c030,0x2c6ab0,0x3f9f78])}); });
      }
      // on the boards: a rope (the old years), balloons on strings and somebody who sells them
      const still=PPL.rec.filter(r=>r.where==='bw' && !(r.L>0.5)), clear=(x,z,d)=>!still.some(r=>Math.hypot(r.x-x,r.z-z)<d) && !(W.lots||[]).some(l=>Math.abs(plDoor(l)-x)<d*0.7+14) && !onPier(x,A.BW_Z1+5);
      const onB=(kind,x,z,hd,k,o)=>{ const r=person(kind,x,z,hd,A.DECK_Y,0,0,0,o); r.where='bw'; r.do=k; r.play=1; still.push(r); return r; }, along=(n,z,d,f)=>{ n=Math.max(1,Math.round(n*Q)); for(let i=0;i<n;i++) for(let k=0;k<30;k++){ const x=lerp(A.BW_X0+600,A.BW_X1-600,(i+rnd())/n); if(!clear(x,z,d)) continue; f(x,z); break; } };
      if(!OFFS() && !NOW()) along(4, 20, 34, (x,z)=>{ const r=onB('kid',x,z,rnd()<0.5?Math.PI/2:-Math.PI/2,11); PLAY.rope.push({q:r}); if(rnd()<0.6) onB('kid', x+(rnd()<0.5?-1:1)*30, z+4, 0, 0).hd=Math.PI/2*(PPL.rec[PPL.rec.length-1].x<x ? 1 : -1); });
      if(!OFFS()){ along(2, 24, 24, (x,z)=>{ const r=onB('man',x,z,R1(-0.4,0.4),14,NOW()?{}:{c1:0xf0ece0,c3:0xf0ece0}); PLAY.bunch.push({q:r}); }); for(const r of PPL.rec) if((r.where==='bw'||r.where==='pier') && r.L>0.5 && (r.kind==='kid'||r.kind==='nkid') && mh(r,61)<0.16) PLAY.bal.push({q:r, c:[0xe04030,0x3a7ad8,0xf0c030,0x3fae6a,0xe87ab0][Math.floor(mh(r,62)*5)]}); }
      // the metal finder
      if(NOW()){ const n=TODAY() ? 3 : 2; for(let i=0;i<n;i++){ let x=0; for(let k=0;k<40;k++){ x=lerp(A.BW_X0+900,A.BW_X1-900,(i+rnd())/n); if(!coraWay(x,shoreZ(x)-118,150,26) && !onPier(x,900) && !onPier(x-150,900) && !onPier(x+150,900) && !(W.groinX||[]).some(g=>Math.abs(g-x)<170)) break; } const z=shoreZ(x)-R1(96,140), r=person('man',x,z,rnd()<0.5?Math.PI/2:-Math.PI/2,sandY(x,z),0,0,0); r.where='beach'; r.phone=0; r.do=15; r.play=1; PLAY.find.push({q:r, dir:Math.sin(r.hd)>0?1:-1, x0:x-140, x1:x+140}); } }
      playStands(still, Q);
      for(const k of ['tag','toss','rope','kite','find','bunch','stands','bal']) S[k]=PLAY[k].length;
    } finally { rnd=keep; } }
  // a child's bathing suit, before the war: one piece of dark wool like the grown ones', bare feet
  function plSuit(r){ r.wear='kidb'; const h=Math.floor(mh(r,63)*SUITB.length), C=v=>{ const q=bwLin(v); return [q.r,q.g,q.b]; }; r.c1=C(SUITB[h][0]); r.c2=C(SUITB[h][1]); r.c3=mh(r,64)<0.3 ? C(CAPB[h%CAPB.length]) : r.hr; return r; }
  // where a shop's door will be (g_walks.js, buildDoors, which comes later, puts it there)
  const plDoor=l=>{ const mid=(l.x0+l.x1)/2, x=Math.round((mid-35)/70)*70+35; return x-18<l.x0+4 || x+18>l.x1-4 ? mid : x; };

  // ---------- THE COUNTERS, AND THE LINES IN FRONT OF THEM ----------
  // what is sold over a counter, by the shop's own sign: what the customer has in the hand afterwards, and what is on the board behind
  const STAND_OF=[[/FROZEN CUSTARD|ICE CREAM|FROZEN YOGURT/,'cone'],[/ORANGE JUICE|LEMONADE|SMOOTHIES|ICED COFFEE/,'cup'],[/FRANKFURTERS|HOT DOGS|CHEESESTEAKS|PIZZA|FUNNEL|FRIES|PRETZELS|DOUGHNUTS|PEANUTS|TAFFY/,'bag']];
  const STAND_WINTER=/PIZZA|FRIES|HOT DOGS|ICED COFFEE|CHEESESTEAKS|FRANKFURTERS|PEANUTS|DOUGHNUTS|TAFFY/, QUE_D=17, QUE_Z=16;
  function playStands(still, Q){ const A=MAP, Y=A.DECK_Y, most=Math.round((TODAY()?5:FALL()?8:14)*(Q<0.8?0.7:1)); let n=0; const lots=(W.lots||[]).filter(l=>!l.own && !(W.shutAt||[]).some(s=>Math.abs(s[0]-(l.x0+l.x1)/2)<4) && !(W.pawnAt && W.pawnAt.x0===l.x0));
    for(const l of lots){ if(n>=most) break; const w=STAND_OF.find(q=>q[0].test(l.t)); if(!w || OFFS() && !STAND_WINTER.test(l.t) || l.x1-l.x0<104 || (W.nickel||[]).some(x=>x>l.x0-30 && x<l.x1+30)) continue; const d=plDoor(l); let bx=null, dir=1;
      for(const s of rnd()<0.5?[1,-1]:[-1,1]){ const x=s>0 ? (d+15+l.x1-3)/2 : (l.x0+3+d-15)/2, room=s>0 ? l.x1-d-18 : d-15-l.x0-3; if(room<37) continue; const len=k=>x+s*QUE_D*k, doors=lots.map(plDoor), ok=k=>!doors.some(v=>v!==d && (v-x)*s>0 && (v-x)*s<QUE_D*k+18) && !still.some(r=>Math.abs(r.z-QUE_Z)<16 && (r.x-x)*s>-30 && (r.x-x)*s<QUE_D*k+14) && !onPier(len(k),A.BW_Z1+5); if(!ok(3)) continue; bx=x; dir=s; l.most=ok(5)?6:ok(4)?5:4; break; }
      if(bx==null) continue; n++;
      const s={x:bx, w:36, dir, sells:w[1], t:l.t, line:[], cast:[], most:Math.min(l.most, W.quality<0.8 ? 5 : 6), T:null, join:0, on:false}; PLAY.stands.push(s);
      const old=!NOW(), c=old ? {c1:0xf4f0e6,c3:0xf4f0e6} : {c1:PICK([0xf4f0e6,0xe04030,0x2c6ab0,0xf0c030]),c3:0xf4f0e6}, r=person(old && rnd()<0.6 || rnd()<0.5 ? 'man' : 'woman', bx+R1(4,6), -7.4, 0, Y, 0, 0, 0, c); r.where='bw'; r.stall=1; r.phone=0; r.do=16; s.who=r; still.push(r);
      const len=TODAY() ? RI(0,2) : OFFS() || Y32() ? RI(1,2) : RI(2,Math.min(4,s.most-1)); for(let k=0;k<len;k++){ const [x,z]=quePlace(s,k), kid=rnd()<0.2, q=person(kid ? plKid() : rnd()<0.5 ? 'woman' : 'man', x, z, k ? -dir*Math.PI/2 : Math.PI, Y, 0, R1(13,17), 0); q.where='bw'; q.que=s; q.play=1; s.cast.push(q); still.push(q); } } }
  // the k-th place in the line: the first at the counter, the others along the front of the shops, one behind the other
  const quePlace=(s,k)=>[s.x+(k ? s.dir*(QUE_D*k+3) : 0), k ? QUE_Z+1.5+1.6*Math.sin(k*2.3+s.x) : QUE_Z];
  // in line: at their place they stand and wait, turned to whoever is before them; when the place moves up, so do they
  function queStep(s){ const st={do(q){ const K=q.wk, i=s.line.indexOf(q); K.que=s; K.steps=[st,st]; K.i=0; if(i<0){ K.end=W.t+0.5; return; } const [x,z]=quePlace(s,i), p=walkAt(q); if(Math.hypot(x-p.x,z-p.z)>2.5){ K.here=-1; walkLeg(q,{x,z,stop:true}); return; }
      K.here=i; const b=i ? quePlace(s,i-1) : [s.x,-20]; walkDwell(q,{n:0, ax:b[0], az:b[1], t:1e5}); }}; return st; }
  const queUp=(s,i)=>{ for(let k=i;k<s.line.length;k++){ const q=s.line[k]; if(q.wk && q.wk.here>=0) q.wk.end=W.t+0.3+0.42*(k-i)+0.25*Math.random(); } };
  function queServe(s){ const q=s.line.shift(), cast=s.cast.includes(q), K=q.wk; s.T=null; s.sold=(s.sold||0)+1; queUp(s,0); let ex=null, ez=0; const near=attention.around(s.x,QUE_Z);
    for(let k=0;k<14;k++){ const x=s.x-s.dir*(26+(8+5*k)*Math.random()), z=k<9 ? 14+10*Math.random() : 26+30*Math.random(); if(!roomFor(x,z,4.6) || !walkFree(s.x,QUE_Z,x,z) || (W.doors||[]).some(d=>Math.abs(d.x-x)<17 && z<24) || near.some(p=>p!==q && !p.away && !(p.L>0.5) && Math.hypot(p.x-x,p.z-z)<14)) continue; ex=x; ez=z; break; }
    K.eat=s.sells; K.here=-1; const steps=[null]; if(ex!=null) steps.push(wkTo(ex,ez,true), wkDo(5, ex+60*(Math.random()-0.5), ez+80, 11+13*Math.random()));
    if(cast){ const back={do(q){ if(s.line.length>=s.most || !s.on){ q.wk.end=W.t+3; q.wk.i--; return; } s.line.push(q); st.do(q); }}, st=queStep(s); steps.push(back); } else steps.push(wkHome());
    K.steps=steps; K.i=0; if(!cast) K.dir=walkDir(q,-s.dir); q.wk.end=W.t+0.15; }
  // somebody who is walking by gets in line
  function queJoin(s){ const i=s.line.length; if(i>=s.most) return; const [x,z]=quePlace(s,i); for(const q of attention.around(x,60)){ if(q.where!=='bw' || !(q.L>140) || !walkCan(q)) continue; pplPos(q,_wp); const px=_wp.x, pz=_wp.z, dx=Math.sin(_wp.hd); if(pz>112 || Math.hypot(px-x,pz-z)>120 || Math.abs(dx)<0.98 || (x-px)*Math.sign(dx)<10 || tramPart(px,pz)!==pz || !walkFree(px,pz,x,z)) continue;
      s.line.push(q); walkStart(q,[queStep(s)],'queue'); q.wk.dir=walkDir(q,Math.sign(dx)); return; } }
  function queTick(s){ const h=W.hour, open=h>=(NOW()?9:8) && h<(TODAY()?19:22.3) && WX.rain<0.3, near=plNear(s.x,20,s.on?1080:940);
    if(s.who && s.who.away===open){ if(!open || !plNear(s.x,0,300) || W.t<3){ s.who.away=!open; townShade(s.who,open); } }
    if(!open || !near){ if(s.on){ s.on=false; for(const q of PPL.rec) if(q.wk && q.wk.que===s || s.line.includes(q)) if(q.wk && !q.wk.hid) queLeave(q, s, near); s.line.length=0; s.T=null; } return; }
    if(!s.on){ s.on=true; s.T=null; s.join=W.t+3+8*Math.random(); s.line=s.cast.filter(q=>!q.away && !q.wk && mindFree(q)); for(const q of s.line){ walkStart(q,[queStep(s)],'queue'); q.wk.que=s; } }
    for(let i=s.line.length-1;i>=0;i--){ const q=s.line[i]; if(!q.wk || q.wk.what!=='queue'){ s.line.splice(i,1); queUp(s,i); } else q.wk.que=s; }
    for(const q of s.cast) if(!q.wk && !q.away && !s.line.includes(q) && s.line.length<s.most && mindFree(q)){ s.line.push(q); walkStart(q,[queStep(s)],'queue'); q.wk.que=s; }   // (called away by something, and back)
    const a=s.line[0]; if(a && a.wk.here===0 && !a.wk.held){ if(s.T==null) s.T=W.t+5+6*Math.random(); else if(W.t>s.T) queServe(s); }
    if(W.t>s.join){ s.join=W.t+(TODAY()?30:Y32()?16:8)+16*Math.random(); queJoin(s); } }
  // (the shop shuts, or it rains, or the lens has gone: a walker goes on with the walk, and those who belong to the line go back to where they stood)
  function queLeave(q, s, seen){ const K=q.wk; if(seen && !s.cast.includes(q)){ K.steps=[null,wkHome()]; K.i=0; K.here=-1; K.end=W.t+Math.random(); return; } walkDrop(q); }

  // ---------- THE CHASE ----------
  // One is it. Somebody runs; the one who is it goes after them, and gets near enough to touch them or does not; the third keeps out of the
  // way. After a good many runs they stand and get their breath, and it starts again.
  const tagStay={do(q){ const K=q.wk, G=q.game; K.steps=[tagStay,tagStay]; K.i=0; K.idle=true; const o=G.q[G.it]===q ? G.q[G.fly] : G.q[G.it]; pplPos(o||q,_wp); walkDwell(q,{n:0, ax:o&&o!==q ? _wp.x : q.x+30, az:o&&o!==q ? _wp.z : q.z+30, t:1e5}); }};
  function tagRun(q, x, z, v){ const K=q.wk; if(!K || K.held || K.lock) return false; q.sp=v; K.steps=[tagStay,tagStay]; K.i=0; K.idle=false; walkLeg(q,{x,z,stop:true}); return true; }
  // (nobody ends up in somebody who stands there, or runs through them)
  const plThrough=(q,x0,z0,x1,z1)=>{ const l=Math.hypot(x1-x0,z1-z0)||1, ux=(x1-x0)/l, uz=(z1-z0)/l; return attention.around((x0+x1)/2,(z0+z1)/2).some(p=>{ if(p===q || p.away || p.L>0.5 || p.wk && p.game!==q.game) return false; const o=p.wk ? walkAt(p) : p, a=(o.x-x0)*ux+(o.z-z0)*uz; return a>-2 && a<l+8 && Math.abs((o.x-x0)*uz-(o.z-z0)*ux)<9; }); };
  const tagSpot=(G,q,ax,az,d)=>{ let b=null, bd=-1; const p=walkAt(q), px=p.x, pz=p.z; for(let k=0;k<9;k++){ const x=G.x+(Math.random()*2-1)*G.hx, z=G.z+(Math.random()*2-1)*G.hz, a=Math.hypot(x-ax,z-az), l=Math.hypot(x-px,z-pz); if(l<26 || !walkFree(px,pz,x,z) || !walkClear(q,px,pz,x,z) || plThrough(q,px,pz,x,z)) continue; const w=Math.min(a,d)-0.15*l; if(w>bd){ bd=w; b=[x,z]; } } return b; };
  function tagTick(G){ const near=plNear(G.x,G.z,G.on?1000:820), go=near && plFine() && !G.q.some(q=>q.away || q.pl);
    if(!go){ if(G.on){ G.on=false; for(const q of G.q) if(q.wk && q.wk.what==='play'){ if(!near){ walkDrop(q); continue; } const h=q.wk.home; q.sp=18; q.wk.steps=[null, wkTo(h.x,h.z,true), {do(q){ q.sp=0; Object.assign(q,{x:h.x,z:h.z,hd:h.hd,y:h.y,L:0,do:0}); roomPut(q); q.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; mindPut(q); walkDone(q); }}]; q.wk.i=0; q.wk.end=W.t+Math.random(); } } return; }
    if(!G.on){ if(!G.q.every(q=>q.gA && !q.wk && mindFree(q))) return; G.on=true; G.it=Math.floor(Math.random()*3); G.fly=(G.it+1)%3; G.n=0; G.t=W.t+1; G.ph='set'; for(const q of G.q){ q.sp=50; walkStart(q,[tagStay],'play'); } return; }
    if(W.t<G.t) return; const it=G.q[G.it], fly=G.q[G.fly], o3=G.q[3-G.it-G.fly]; if(G.q.some(q=>!q.wk || q.wk.held)){ G.t=W.t+1; for(const q of G.q) if(!q.wk && mindFree(q)){ G.on=false; for(const r of G.q) if(r.wk) walkDrop(r); return; } return; }
    if(G.ph==='set'){ if(!it.wk.idle) return; if(Math.random()<0.4) G.fly=3-G.it-G.fly; const f=G.q[G.fly], p=walkAt(it), b=tagSpot(G,f,p.x,p.z,90); if(!b){ G.t=W.t+0.5; return; } G.to=b; tagRun(f,b[0],b[1],50+8*Math.random()); G.ph='after'; G.t=W.t+0.25+0.3*Math.random(); return; }
    if(G.ph==='after'){ const p=walkAt(it), x=p.x, z=p.z, l=Math.hypot(G.to[0]-x,G.to[1]-z)||1, k=Math.max(0.2,(l-11)/l), tx=x+(G.to[0]-x)*k, tz=z+(G.to[1]-z)*k; if(!walkFree(x,z,tx,tz) || plThrough(it,x,z,tx,tz) || !tagRun(it,tx,tz,55+8*Math.random())){ G.ph='set'; G.t=W.t+0.6; return; }
      if(o3.wk.idle && Math.random()<0.5){ const b=tagSpot(G,o3,G.to[0],G.to[1],70); if(b) tagRun(o3,b[0],b[1],34+10*Math.random()); } G.ph='near'; return; }
    if(G.ph==='near'){ if(!it.wk.idle) return; G.n++; if(Math.random()<0.45){ PLAY.n.tag=(PLAY.n.tag||0)+1; const f=G.fly; G.fly=G.it; G.it=f; G.t=W.t+0.9+0.6*Math.random(); } else G.t=W.t+0.1; if(G.n>9+6*Math.random()){ G.n=0; G.t=W.t+7+8*Math.random(); } G.ph='set'; } }

  // ---------- the man with the metal finder: some paces along the sand, a while over one place ----------
  function findTick(F){ const q=F.q, near=plNear(q.x,q.z,F.on?1000:820), go=near && WX.rain<0.3 && !q.away && !q.pl; if(!go){ if(F.on){ F.on=false; if(q.wk) walkDrop(q); } return; } if(F.on && q.wk) return; if(!q.gA || q.wk || !mindFree(q)) return; F.on=true; if(!(q.sp>8)) q.sp=11;
    const st={do(q){ const K=q.wk; K.steps=[st,st]; K.i=0; const p=walkAt(q); if(!(K.k=!K.k)){ let x=p.x+F.dir*(16+16*Math.random()); if(x<F.x0||x>F.x1){ F.dir=-F.dir; x=p.x+F.dir*18; } const z=clamp(p.z+(Math.random()-0.5)*14, shoreZ(x)-170, shoreZ(x)-80); if(walkFree(p.x,p.z,x,z)){ walkLeg(q,{x,z,stop:true}); return; } F.dir=-F.dir; } walkDwell(q,{n:15, ax:p.x+F.dir*40, az:p.z+(Math.random()-0.5)*30, t:4+7*Math.random()}); }};
    walkStart(q,[st],'find'); }
  const playOwn=()=>{ let n=0; for(const q of WK.on) if(q.wk && (q.wk.what==='queue'||q.wk.what==='play'||q.wk.what==='find')) n++; return n; };

  // ---------- THE THINGS: castles and pails, the counters; what flies, turns and is held on a string ----------
  function playBuild(){ const far=n=>Array.from({length:n},()=>({x:0,y:-900,z:0,s:1,c:0xffffff})), old=!NOW(), Y=MAP.DECK_Y, WHT=0xffffff, lite=W.quality<0.8;
    const box=(x,y,z,w,h,d,c,rx,ry,rz)=>({g:new T.BoxGeometry(w,h,d), m:bwM(x,y,z,1,1,1,rx||0,ry||0,rz||0), c}), cyl=(x,y,z,a,b,h,c,n,rx)=>({g:new T.CylinderGeometry(a,b,h,n||8), m:bwM(x,y,z,1,1,1,rx||0,0,0), c}), ball=(x,y,z,r,c,o)=>({g:new T.SphereGeometry(r,10,7,...(o||[])), m:bwM(x,y,z,1), c});
    const P=PLAY.P={}, mk=(k,g,n,w)=>{ P[k]={B:batch(g, far(n), {key:'play'+k, noCull:true, noChunk:true, noShadow:true, inkW:w||0.6}), n:0, max:n}; };
    // a ball: rubber, one colour and a band; in 1987 the blown-up kind in stripes. (The blown-up beach ball is said to be of 1938)
    if(PLAY.toss.length){ if(PLAY.toss.some(g=>g.street)) mk('sball', bwMerge(old ? [ball(0,0,0,2,WHT)] : [ball(0,0,0,2.75,0xd0702c), cyl(0,0,0,2.79,2.79,0.22,0x2a1a14,14), {g:new T.CylinderGeometry(2.79,2.79,0.22,14).rotateX(Math.PI/2), m:bwM(0,0,0,1), c:0x2a1a14}]), 4);   // (in the street a small rubber ball; in 1987 a basketball)
      mk('ball', old ? bwMerge([ball(0,0,0,3.1,WHT), cyl(0,0,0,3.16,3.16,1.2,0xe8dcc0,14)]) : bwMerge([0,1,2,3,4,5].map(i=>({g:new T.SphereGeometry(4.6,4,9,i*Math.PI/3,Math.PI/3), m:bwM(0,0,0,1), c:[0xf4f0ea,0xe03a2c,0xf4f0ea,0x2c6ad0,0xf4f0ea,0xf0c030][i]}))), 8); if(!old) mk('disc', bwMerge([cyl(0,0,0,2.5,2.75,0.62,WHT,16), cyl(0,0.36,0,1.7,1.7,0.1,0xd8d8d8,14)]), 6); }
    // the letter carrier's bag on its strap over the other shoulder (g_street)
    if(STR.post.length) mk('satchel', bwMerge([box(6.9,19.4,-0.4,3,7.4,9,old?0x6e4828:0x59647a), box(8.5,20.6,-0.4,0.6,5.2,9.3,old?0x5a3a20:0x48526a), box(8.9,18.6,-0.4,0.5,1.2,1.4,0xc8a860), {g:new T.TorusGeometry(1,0.052,4,lite?14:20).scale(8.1,4.0,9).rotateX(Math.PI/2).rotateZ(-0.98), m:bwM(0.9,26.3,0.1,1), c:old?0x5a3a20:0x48526a}]), 7, 0.5);
    if(PLAY.rope.length){ const pts=[]; for(let i=0;i<=16;i++){ const a=i/16*Math.PI, c=Math.cos(a), s=Math.sin(a); pts.push(new T.Vector3(8.6*Math.sign(c)*Math.pow(Math.abs(c),0.75), -19.4*Math.pow(s,0.62), 0)); } mk('rope', bwMerge([{g:new T.TubeGeometry(new T.CatmullRomCurve3(pts),lite?18:26,0.34,4,false), m:bwM(0,0,0,1), c:0xd8b880}, box(9,0,0,3,0.9,0.9,0x8a3a28), box(-9,0,0,3,0.9,0.9,0x8a3a28)]), 4, 0.22); }
    if(PLAY.kite.length){ const tri=(p)=>{ const g=new T.BufferGeometry(), v=[], q=(a,b,c)=>v.push(...a,...b,...c); for(const [a,b,c] of p){ q(a,b,c); q(a,c,b); } g.setAttribute('position',new T.Float32BufferAttribute(v,3)); g.computeVertexNormals(); g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(v.length/3*2),2)); return g; };
      mk('kite', old ? bwMerge([{g:tri([[[0,17,0],[-12,6,-1.6],[0,-17,0]]]), m:bwM(0,0,0,1), c:WHT}, {g:tri([[[0,17,0],[0,-17,0],[12,6,-1.6]]]), m:bwM(0,0,0,1), c:0xf4ead2}, box(0,0,0.3,0.7,34,0.5,0x6a4a2a), box(0,6,-0.8,24,0.7,0.5,0x6a4a2a), ...[0,1,2,3,4,5].map(i=>box(Math.sin(i*1.3)*2.6,-21-6*i,0,4.4,1.3,0.4,i%2?0xf4ead2:0xc84a3a,0,0,0.5*Math.cos(i*1.3)))])
        : bwMerge([{g:tri([[[0,13,0],[-24,-9,-3],[0,-7,0]]]), m:bwM(0,0,0,1), c:WHT}, {g:tri([[[0,13,0],[0,-7,0],[24,-9,-3]]]), m:bwM(0,0,0,1), c:0xf0d040}, {g:tri([[[0,8,0],[0,-8,0],[0,-2,6]]]), m:bwM(0,0,0,1), c:0x2a2a34}, box(-5,-22,0,1.6,28,0.3,0xf05a3a,0,0,0.1), box(5,-22,0,1.6,28,0.3,0x3a9ae0,0,0,-0.1)]), 3);
      P.line={B:batch(new T.BoxGeometry(0.42,0.42,1), far(3), {key:'playline', noCull:true, noChunk:true, ink:false, noShadow:true}), n:0, max:3}; }
    if(PLAY.find.length) mk('find', bwMerge([cyl(0,0,0,0.5,0.5,31,0x3a3c44,8), box(0,14.4,1.2,2.6,3.2,4,0x22242a), cyl(0,-15.6,2.2,5.4,5.4,0.9,0x26282e,14,0.62), box(0,9,0,1.2,1.2,3,0x101014)]), 3);
    if(PLAY.bal.length) mk('bal', bwMerge([{g:new T.SphereGeometry(4.6,10,8), m:bwM(0,31,0,1,1.18,1), c:WHT}, {g:new T.ConeGeometry(0.8,1.3,6), m:bwM(0,25.2,0,1), c:WHT}, box(0,12.2,0,0.26,25,0.26,0x5a5048)]), lite?5:9, 0.3);
    if(PLAY.bunch.length){ const L=[], C=[0xe04030,0x3a7ad8,0xf0c030,0x3fae6a,0xe87ab0,0xf4f0ea], R=bwRnd(77); for(let i=0;i<11;i++){ const a=i*2.4, r=2+7*Math.sqrt(i/11)*1.2, y=28+9*R()+(i%3)*5; L.push({g:new T.SphereGeometry(4.5,9,7), m:bwM(Math.cos(a)*r,y,Math.sin(a)*r,1,1.16,1), c:C[i%6]}); const l=Math.hypot(r,y-4); L.push({g:new T.BoxGeometry(0.22,l,0.22), m:bwM(Math.cos(a)*r/2,(y-4)/2,Math.sin(a)*r/2,1,1,1, Math.atan2(Math.sin(a)*r,y-4), 0, -Math.atan2(Math.cos(a)*r,y-4)), c:0x5a5048}); } mk('bunch', bwMerge(L), 2, 0.3); }
    // what is eaten: a paper with something in it, a paper cup and a straw (the cone is in g_walks.js)
    if(PLAY.stands.length){ mk('bag', bwMerge([box(0,0,0,3.4,2,6.4,0xf0e8d6,0.1), box(0,1.1,0.2,1.7,1.5,6.9,old?0xa85a34:0xc87038,0.1)]), 8); mk('cup', bwMerge([cyl(0,0,0,1.75,1.3,4.6,0xf4efe2,10), cyl(0,0.4,0,1.74,1.54,1.4,old?0xd86a2c:0xd0342c,10), cyl(0.5,3.2,0.2,0.18,0.18,3.6,0xf0d040,5,0.16)]), 8); }
    // sand castles, and a pail and a spade by each: tin with a painted band in the old years, plastic later
    if(W.castles.length){ const S1=0xd8bc88, S2=0xc8a870, tow=(x,z,r,h)=>[cyl(x,h/2,z,r*0.8,r,h,S1,10), cyl(x,h+0.35,z,r*0.94,r*0.86,0.9,S2,10)], g=bwMerge([cyl(0,0.9,0,11.4,13.4,2.4,S2,16), box(0,3.2,7.4,12,4.4,2,S1), box(0,3.2,-7.4,12,4.4,2,S1), box(7.4,3.2,0,2,4.4,12,S1), box(-7.4,3.2,0,2,4.4,12,S1), ...tow(7.4,7.4,2.5,7.4), ...tow(-7.4,7.4,2.5,7.4), ...tow(7.4,-7.4,2.5,7.4), ...tow(-7.4,-7.4,2.5,7.4), cyl(0,4.4,0,3.6,4.8,7.6,S1,12), cyl(0,9.4,0,2.3,3,5,S1,10), box(0,14,0,0.3,5.2,0.3,0x7a5a3a), box(1.6,15.6,0,3,1.7,0.2,0xc84a3a), box(0,2.6,8.6,2.6,3.2,0.4,0x7a6040)]);
      batch(g, W.castles.map(q=>({x:q.x, y:sandY(q.x,q.z)-0.4, z:q.z, s:q.s, ry:q.ry, c:WHT})), {key:'castle'}); const pc=old ? [0xb8342c,0x2c5a9a,0x3f7f58] : [0xf0c020,0xe8402c,0x2c8ae0];
      const pail=bwMerge([cyl(0,2.4,0,2.7,2,4.8,WHT,12), cyl(0,3.1,0,2.72,2.4,1.1,old?0xf0e0b0:0xffffff,12), cyl(0,4.84,0,2.4,2.4,0.1,0xb89a68,12), {g:new T.TorusGeometry(2.6,0.2,4,10,Math.PI), m:bwM(0,4.6,0,1), c:0x8a8a90}, box(6,0.5,1.4,1.6,0.4,7.4,0x9a6a3a,0,0.5), box(4,0.6,-2.4,3,0.4,3.2,old?0x8a8e94:0xe8402c,0,0.5)]);
      batch(pail, W.castles.map((q,i)=>{ const a=q.ry+0.6+i, x=q.x+Math.sin(a)*2+(i%2?-1:1)*19, z=q.z+13; return {x, y:sandY(x,z)-0.2, z, s:1, ry:a*3, c:pc[i%3]}; }), {key:'pail'}); }
    // the counters: enamelled boards in the old years, laminate and a steel rim later; an urn or a machine, a jar, napkins
    const C=PLAY.stands; if(C.length){ const top=old?0xe8e2d4:0xc8ccd2, g=old ? bwMerge([box(0,9.2,3.4,36,18.4,6.4,WHT), box(0,19,3.4,38,1.3,8.4,top), box(0,2,6.7,36,1,0.4,0x3a3440), box(0,16,6.8,36,1.6,0.3,0xf4ead2), ...[-12,0,12].map(x=>box(x,9,6.75,9.6,10,0.3,0xf4ead2)), cyl(14.6,24.4,2.6,2.6,2.9,9.6,0xc8ccd0,12), cyl(14.6,29.8,2.6,1.1,2.4,1.4,0xb8862c,10), box(14.6,22,5.6,0.7,0.7,1.6,0xb8862c), cyl(-13.6,21.8,3,1.7,1.7,4.2,0xd8e4e0,10), cyl(-13.6,24.2,3,1.4,1.4,0.7,0xb8862c,10)])
        : bwMerge([box(0,9.2,3.4,36,18.4,6.4,WHT), box(0,19,3.4,38,1.3,8.4,top), box(0,17.4,7.4,38,1.1,0.5,0xe8ecf0), box(0,2,6.7,36,3,0.4,0x2a2a30), box(14,24.2,2.2,7,9,5.6,0xd8dce0), box(14,25.4,5.1,4.8,3.6,0.4,0x2a2c34), box(-13,21.4,3.4,4.4,3.4,3.4,0x3a3c44), cyl(-8.6,21.8,3.6,1.3,1.3,4.2,0xd0342c,8)]);
      const cc=old ? [0x2f6a5c,0x9a342c,0x2c4a7a,0xc8963a] : [0xe85a2c,0x2ca0a8,0xe0a020,0xc83a5a]; batch(g, C.map((s,i)=>({x:s.x, y:Y, z:0, s:1, c:cc[i%4]})), {key:'counter'}); for(const s of C) hfBox(s.x-18,s.x+18,0.2,6.6,Y+19.7,1);
      C.forEach((s,i)=>{ const tx=standBoard(s), m=new T.Mesh(new T.PlaneGeometry(20,18), mat({map:tx, key:'standboard'})); m.position.set(s.x-7.6,Y+34.5,-12.9); m.name='acw-standboard'; add(m); }); }
    WK.m2=new T.Matrix4(); }
  // the board behind the counter: what there is, lettered as the year lettered. No prices: those that are known are on the shops' own signs
  const STAND_MENU=[[/CUSTARD/,['VANILLA','CHOCOLATE','ORANGE']],[/YOGURT/,['VANILLA','CHOCOLATE','STRAWBERRY']],[/ICE CREAM/,['VANILLA','CHOCOLATE','STRAWBERRY','CONES • SODAS']],[/ORANGE JUICE/,['PURE ORANGE JUICE','FRESH FRUIT','ICE COLD']],[/LEMONADE/,['FRESH LEMONADE','ICE COLD','LIMEADE']],[/SMOOTHIES/,['MANGO','BERRY','BANANA']],[/COFFEE/,['ICED COFFEE','HOT COFFEE','HOT CHOCOLATE']],[/FRANKFURTERS|HOT DOGS/,['RED HOTS','MUSTARD • RELISH','SAUERKRAUT']],[/CHEESESTEAK/,['CHEESESTEAK','ONIONS','PEPPERS']],[/PIZZA/,['PLAIN SLICE','PEPPERONI','COLD SODA']],[/FUNNEL/,['FUNNEL CAKE','POWDERED SUGAR','COLD SODA']],[/FRIES/,['SMALL','LARGE','VINEGAR • SALT']],[/PRETZEL/,['SOFT PRETZELS','MUSTARD','COLD SODA']],[/DOUGHNUTS/,['PLAIN','SUGARED','COFFEE']],[/PEANUTS/,['HOT ROASTED','POPCORN','BY THE BAG']],[/TAFFY/,['MOLASSES','VANILLA','PEPPERMINT']]];
  function standBoard(s){ const L=(STAND_MENU.find(q=>q[0].test(s.t))||[0,['OPEN']])[1], old=!NOW(); return signTex('stand:'+(+W.era||2027)+':'+s.t, L.join('\n'), old ? {w:224,h:200,bg:'#1f2a28',fg:'#f3e3c0',inner:'#c89a4a'} : Y87() ? {w:224,h:200,bg:'#f4f0ea',fg:'#c0202c',inner:'#2c6ab0'} : {w:224,h:200,bg:'#16181c',fg:'#f0f0ec'}); }

  // ---- each frame ----
  const _plQ=new T.Quaternion(), _plE=new T.Euler(0,0,0,'YXZ'), _plV=new T.Vector3(), _plS=new T.Vector3(), _plC=new T.Color(), _plP={}, _plP2={}, _plZ=new T.Vector3(0,0,1), _plW=new T.Vector3();
  function playPut(k, i, x,y,z, rx,ry,rz, sx,sy,sz){ _plV.set(x,y,z); _plS.set(sx,sy==null?sx:sy,sz==null?sx:sz); WK.m2.compose(_plV,_plQ.setFromEuler(_plE.set(rx,ry,rz)),_plS); walkPropPut(PLAY.P[k],i,WK.m2); }
  function playTint(k, i, c){ const P=PLAY.P[k], C=P.c||(P.c=[]); if(C[i]===c) return; C[i]=c; const m=P.B.m; if(!m || !m.instanceColor) return; const q=bwLin(c); m.setColorAt(i,_plC.setRGB(q.r,q.g,q.b)); m.instanceColor.needsUpdate=true; }
  // the hand of somebody who stands: from the numbers of the figure to the place in the world
  const plHand=(q,x,y,z,o)=>{ const s=q.sc||1, c=Math.cos(q.hd), n=Math.sin(q.hd); o.x=q.x+(x*c+z*n)*s; o.y=q.y+y*s; o.z=q.z+(-x*n+z*c)*s; return o; };
  const plBusy=q=>q.away || q.pl || q.act && q.act.id && W.t<actHome(q.act)+0.3 || q.wk;
  function playDraw(){ const P=PLAY.P, n={}, t=W.t, take=k=>{ const i=n[k]||0; if(!P[k] || i>=P[k].max) return -1; n[k]=i+1; return i; };
    for(const g of PLAY.toss){ const [a,b]=g.q; if(a.away && b.away || !plNear(a.x,a.z,900)) continue; const k=g.disc ? 'disc' : g.street ? 'sball' : 'ball', i=take(k); if(i<0) continue; playTint(k,i,g.disc || !NOW() ? g.c : 0xffffff);
      if(plBusy(a) || plBusy(b)){ const q=plBusy(a) ? b : a; plHand(q,4,0,9,_plP); playPut(k,i,_plP.x,roomY(_plP.x,_plP.z)+(g.disc?0.5:NOW()?4.4:3),_plP.z,0,1,0.1,1); continue; }   // (somebody is busy with a bird: it lies on the sand)
      const u=((t/3.4+(a.do%1))%1+1)%1, half=u>=0.5, v=(half ? u-0.5 : u)*3.4, F=half ? b : a, G=half ? a : b, Ty=1.25;   // (from whoever has just thrown it, to the other)
      const hold=(q,w)=>{ const c=smoothstepJ(0.87,0.92,w), wi=smoothstepJ(g.disc?0.885:0.915,g.disc?0.945:0.955,w), th=smoothstepJ(0.96,1,w); let z=9.5, y=28.4, x=0; if(!g.disc){ z=lerp(z,7,c); y=lerp(y,23.2,c); z=lerp(z,5.6,wi*(1-th)); y=lerp(y,19.6,wi*(1-th)); z=lerp(z,10.8,th); y=lerp(y,31.6,th); } else { const m=wi*(1-th); z=lerp(z,4.8,m); y=lerp(y,23.6,m); x=lerp(0,4.4,m); z=lerp(z,11.6,th); y=lerp(y,25.2,th); x=lerp(x,-3,th); } return plHand(q,x,y,z+(g.disc?1.5:NOW()?3.4:2),_plP2); };
      if(v<Ty){ const f=v/Ty; plHand(F,g.disc?-3:0,g.disc?25.2:31.6,(g.disc?13:NOW()?14.2:12.8),_plP); plHand(G,0,28.4,(g.disc?11:NOW()?12.9:11.5),_plP2); const hi=g.disc ? 7 : 0.5*150*Ty*Ty/4*0.55; playPut(k,i,lerp(_plP.x,_plP2.x,f)+(g.disc ? Math.sin(f*Math.PI)*7*Math.cos(F.hd) : 0),lerp(_plP.y,_plP2.y,f)+4*hi*f*(1-f),lerp(_plP.z,_plP2.z,f), g.disc?0.12:t*5, F.hd, g.disc?0.16:0, 1); }
      else { const h=hold(G, 0.5+v/3.4); playPut(k,i,h.x,h.y,h.z,g.disc?0.25:0,G.hd,0,1); } }
    for(const g of PLAY.rope){ const q=g.q; if(plBusy(q) || !plNear(q.x,q.z,760)) continue; const i=take('rope'); if(i<0) continue; const s=q.sc||1, a=(t*10.134+q.ph*40)%6.28318; plHand(q,0,20.4-Math.cos(a),2.6-0.9*Math.sin(a),_plP); playPut('rope',i,_plP.x,_plP.y,_plP.z,a,q.hd,0,s); }
    const wd=PPL.u ? PPL.u.uWind.value : null; for(const g of PLAY.kite){ const q=g.q; if(plBusy(q) || !wd) continue; const i=take('kite'); if(i<0) continue; const h=take('line'), w=clamp(wd.z,0.35,1.5), T0=t*0.35+g.u*40, sw=Math.sin(T0*1.3)+0.5*Math.sin(T0*2.9+1), X=230-40*w, Yk=215+70*w+14*Math.sin(T0*0.9); plHand(q,-2.2,31,8.4,_plP);
      const kx=_plP.x+wd.x*X-wd.y*sw*22, kz=_plP.z+wd.y*X+wd.x*sw*22, ky=_plP.y+Yk*(NOW()?1:0.92); playTint('kite',i,g.c); playPut('kite',i,kx,ky,kz, 0.62, Math.atan2(-wd.x,-wd.y), 0.24*Math.cos(T0*1.3)+0.05*Math.sin(t*5+g.u*9), 1);
      _plW.set(kx-_plP.x,ky-_plP.y,kz-_plP.z); const l=_plW.length(); _plW.multiplyScalar(1/l); _plV.set((kx+_plP.x)/2,(ky+_plP.y)/2,(kz+_plP.z)/2); _plS.set(1,1,l); WK.m2.compose(_plV,_plQ.setFromUnitVectors(_plZ,_plW),_plS); walkPropPut(P.line,h,WK.m2); }
    for(const g of PLAY.find){ const q=g.q; if(q.away || q.pl || !plNear(q.x,q.z,800) || q.wk && q.wk.held || q.act && q.act.id && !q.act.wk) continue; const i=take('find'); if(i<0) continue; pplPos(q,_plP2); const s=q.sc||1, dw=!q.wk || q.act && Math.floor(q.act.id)===39, w=dw ? Math.sin(t*1.35+q.ph*20) : 0, hd=_plP2.hd, c=Math.cos(hd), S=Math.sin(hd), x=-4.4-3.2*w, z=13.6; playPut('find',i,_plP2.x+(x*c+z*S)*s,_plP2.y+13.2*s,_plP2.z+(-x*S+z*c)*s,-0.62,hd-0.5*w,0,s*0.92); }
    let nb=0; for(const g of PLAY.bal){ const q=g.q; if(q.away || q.pose!==1 && !q.wk || !plNear(q.x,q.z,1000)) continue; pplPos(q,_plP2); if(!plNear(_plP2.x,_plP2.z,640)) continue; const i=take('bal'); if(i<0) break; nb++; const s=q.sc||1, hd=_plP2.hd, c=Math.cos(hd), S=Math.sin(hd), v=q.act && q.act.id>0.5 && W.t<q.act.t1 ? 0.3 : 1, sw=Math.sin(t*1.7+q.ph*30); playTint('bal',i,g.c); playPut('bal',i,_plP2.x-4.6*c*s,_plP2.y+(q.L>0.5||q.wk?17:18)*s,_plP2.z+4.6*S*s, -(0.2+0.03*sw)*v*c+0.12*(wd?wd.y:0), 0, (0.2+0.05*sw)*v*S-0.12*(wd?wd.x:0), 1); }
    for(const g of STR.post){ const q=g.q; if(q.away || !plNear(q.x,q.z,1400)) continue; pplPos(q,_plP2); const i=take('satchel'); if(i<0) break; playPut('satchel',i,_plP2.x,_plP2.y,_plP2.z,0,_plP2.hd,0,q.sc||1); }
    for(const g of PLAY.bunch){ const q=g.q; if(plBusy(q)) continue; const i=take('bunch'); if(i<0) continue; plHand(q,-2.2,31,8.4,_plP); playPut('bunch',i,_plP.x,_plP.y,_plP.z,0.05*Math.sin(t*0.9)-0.08,t*0.05,0.06*Math.sin(t*1.3+1)-0.05,1); }
    // what those who have been served are eating, and what some who stand about have been eating all along
    for(const q of WK.on){ const K=q.wk; if(!K || K.held || !(K.eat==='bag'||K.eat==='cup') || !q.act || !q.act.wk || Math.floor(q.act.id+0.004)!==29 || t-q.act.t0<0.7) continue; const i=take(K.eat); if(i<0) continue; const s=q.sc||1, b=sm(0.55,0.8,Math.sin(t*0.9+q.ph*30)), hd=Math.atan2(q.act.ax-q.x,q.act.az-q.z), c=Math.cos(hd), S=Math.sin(hd), x=WK_RIGHT*lerp(3.6,1.4,b), y=lerp(27.0,32.4,b), z=lerp(8.8,6.6,b); playPut(K.eat,i,q.x+(x*c+z*S)*s,q.y+y*s,q.z+(-x*S+z*c)*s,K.eat==='cup'?lerp(0,-0.7,b):lerp(0,-0.3,b),hd,0,s); }
    for(const k in P){ const u=n[k]||0; if(P[k].n===u) continue; for(let i=u;i<P[k].n;i++){ WK.m2.makeTranslation(0,-900,0); walkPropPut(P[k],i,WK.m2); } P[k].n=u; } }
  const smoothstepJ=(a,b,v)=>{ const t=clamp((v-a)/(b-a),0,1); return t*t*(3-2*t); };
  function playTick(dt){ const G=PLAY; if(!PPL.rec.length || !PPL.rec[0].gA || !WK.m2) return; if(G.rec!==PPL.rec){ G.rec=PPL.rec; G.t=0.5; for(const s of G.stands){ s.on=false; s.line=[]; s.T=null; } for(const g of G.tag.concat(G.find)) g.on=false; }
    if((G.t-=dt)<=0 && !W.cover){ G.t=0.16; for(const g of G.tag) tagTick(g); for(const s of G.stands) queTick(s); for(const f of G.find) findTick(f); }
    playDraw(); }
