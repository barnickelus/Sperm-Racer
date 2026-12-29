  // ================= OUT OF A DIVE INTO SOMEBODY =================
  // "This game gives you the ability dive bomb people with a great speed and force. Even though they are 2 pounds, I want the impact a high speed
  // to be more impactful to the npc and it should crank their personality types' surprise, confusement, bafflement, daze, and subsequent
  // reactions to an extreme state." (the steward, 28 December 2026)
  // Below SLAM_V a bump is what it was (g_slap.js): a step or two, a remark. From there on it takes a grown person off their feet (g_body.js: fall): a
  // shout, down on the seat of their pants, dust; there they sit, the head going round, stars and small birds about it, and talk nonsense; then up,
  // and what they do is their own nature with nothing held back. A child is never struck hard, and an old one, or who has a chair to push,
  // staggers and stays up. Nobody is hurt, ever. Whoever stood by jumps, comes running, laughs; the town talks of it; and they know the bird again.
  const SLAM_V=300, SL={list:[], halo:[], slow:0, P:null, n:0, look:new T.Vector4(0,0,0,0)};
  const SLAM_SIT={1:2, 2:2, 3:1.5, 4:3.6, 5:3, 6:1.3, 7:1.8, 8:1.1, 9:4.6};
  // what they do once they are up, one thing after another (ACTS, g_mind.js: these five are the usual ones let off the leash)
  Object.assign(ACTS,{ rage:{id:12, d:5}, hunt:{id:9, d:5, mv:'to', stop:5, max:260, sp:66}, panic:{id:7, d:5.5, mv:'away', lo:95, hi:150, sp:60}, cheer:{id:10, d:4.2}, gape:{id:13, d:5.5}, rush:{id:3, d:5, mv:'to', stop:20, max:180, sp:46} }); for(const a of ['hunt','panic','rush']) MOVING.add(a);
  const SLAM_DO={1:['rage','call','rage'], 2:['rush','toss'], 3:['cheer','stare','shrug'], 4:['swoon','gape'], 5:['gape','closer','gape'], 6:['panic'], 7:['cheer','rush','cheer'], 8:['hunt','rage'], 9:['shrug']};
  const SLAM_AS={rage:'scold', hunt:'chase', panic:'flee', cheer:'clap', gape:'stare', rush:'closer', swoon:'stare'}, SLAM_AGAIN={1:'scold', 2:'closer', 3:'guard', 4:'stare', 5:'back', 6:'panic', 7:'cheer', 8:'shoo', 9:'shrug'};
  // how hard, 0 (no more than a bump) to 1: what counts is the pace he really comes with, along and down
  function slamOf(B, q, how){ const v=Math.hypot(B.v, B.vy||0); return how==='foot' || v<SLAM_V || mindOf(q).kid || (q.sc||1)<0.75 ? 0 : 0.2+0.8*clamp((v-SLAM_V)/200,0,1); }
  const slamStays=q=>q.pose===2 || q.pose===7 || !!q.pusher || W.t-(q.stoodT||-99)<60 || gaitOf(q,20).old>0.9;
  // (nobody is made to sit down among the cars: who is struck in the middle of a road staggers, and stays up)
  const slamRoad=(x,z)=>z<-70 && ([MAP.PACIFIC,MAP.ATLANTIC,MAP.ARCTIC].some(a=>Math.abs(z-a)<MAP.AVE_W/2) || Math.abs(x-MAP.STREET*Math.round(x/MAP.STREET))<42);
  // (what only one who went down can say, or can be said of them)
  const SLAM_DOWN=/backside|sit down|sat down|sitting|sit-down|on my|down (here|we go|well|there)|way down|went down|there I go|I flew|the (bottom|floor|ground)|lie here|getting up|help me up|hold me|standing here|flattened|off their feet|’s down|bottom|walking/i;
  const slamLine=(k,q,B,who)=>{ const up=slamStays(who||q) && k!=='again' && k!=='old'; let s=slamPick(k,q,B); for(let i=0;up && s && SLAM_DOWN.test(s) && i<9;i++) s=slamPick(k,q,B); return up && s && SLAM_DOWN.test(s) ? null : s; };
  const slamPick=(k,q,B)=>{ if(!SL.P){ SL.P={}; for(const n in SLAM) SL.P[n]=linesP(SLAM[n]); } const mi=mindOf(q), T=SL.P[k], c=mindCtx(q, mi, 'n', {}, B), own=T[mi.e]; return mi.kid ? mindLine(T.k, c) : own && (k!=='hit' && k!=='daze' || Math.random()<0.72) ? mindLine(own, c) : mindLine(T[0]||own, c); };
  function slamSay(q, s, act, heat, life){ if(!s) return; const p={}, mi=mindOf(q); sayAt(()=>{ pplPos(q,p); const a=q.act, b=a && a.body; return b ? [a.px, q.y+a.y0+b.H.y/BODY.U+14*(q.sc||1), a.pz] : [p.x, p.y+52*(q.sc||1), p.z]; }, s, life||clamp(1.8+s.length*0.035,2.2,4.4), 'ppl', 'm'+mi.id, q, {act, intensity:heat}); }

  function sfxSlam(k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; hit(o,t,0.04,0.3*k,3400,'bandpass'); hit(o,t,0.2,0.42*k,170,'lowpass'); hit(o,t+0.012,0.09,0.2*k,900,'bandpass'); note(o,'sine',150,t,0.34,0.36*k,{slide:36}); note(o,'triangle',310,t,0.1,0.12*k,{slide:90}); note(o,'sine',420,t+0.07,0.42,0.05*k,{slide:1250,vib:true}); }
  function sfxSeat(k){ if(!sfxOK()) return; const t=actx.currentTime, o=W.au.out; hit(o,t,0.18,0.34*k,120,'lowpass'); note(o,'sine',96,t,0.22,0.3*k,{slide:44}); hit(o,t+0.02,0.1,0.07*k,620,'bandpass'); note(o,'triangle',205,t+0.03,0.12,0.07*k,{slide:128}); }
  function sfxGasp(n){ if(!sfxOK()) return; const t=actx.currentTime+0.12, o=W.au.out; for(let i=0;i<n;i++){ const f=230+260*Math.random(), a=t+0.16*Math.random(); note(o,'triangle',f,a,0.42+0.2*Math.random(),0.02,{slide:f*0.72,att:0.07,vib:true}); hit(o,a,0.28,0.014,1500+900*Math.random(),'bandpass'); } }
  // the blow is held for a moment, and let go slowly (the clock of the world, not of the sound, nor of the lens: camTick goes by SL.raw)
  const SLAM_HOLD=1.05;
  function slamTime(dt){ if(!(SL.slow>0)) return dt; SL.raw=dt; SL.slow-=dt; const u=1-SL.slow/SLAM_HOLD; return dt*(u<0.15 ? 0.04 : clamp(0.2+0.8*Math.pow((u-0.15)/0.85,1.4),0.2,1)); }

  // he is fast: the whole way he goes in this step is looked along, or he is through them, and on the boards, between one picture and the next
  function slamSweep(B, nx, ny, nz){ if(B!==me() || B.slap || B.perch || W.t<SLAP.coolT || slapOff() || Math.hypot(B.v,B.vy)<SLAM_V) return false; const r=B.r, dx=nx-r.x, dy=ny-r.y, dz=nz-r.z, l2=dx*dx+dz*dz||1e-6; let best=null, bu=2;
    for(const q of SLAP.near){ if(q.bonkT && W.t-q.bonkT<5 || q.away) continue; pplPos(q,_slm); const sc=q.sc||1, R=9.2*sc+3.5, ex=_slm.x-r.x, ez=_slm.z-r.z, u=clamp((ex*dx+ez*dz)/l2,0,1), d=Math.hypot(dx*u-ex,dz*u-ez), h=r.y+dy*u-HOVER_H-_slm.y+(q.pose===2||q.pose===7 ? 10 : 0); if(d>R || h>41*sc+4 || h<-6) continue; const at=Math.max(0,u-Math.sqrt(Math.max(0,R*R-d*d)/l2)); if(at<bu){ bu=at; best=q; } }
    if(!best) return false; pplPos(best,_slm); r.x+=dx*bu; r.y+=dy*bu; r.z+=dz*bu; const ax=r.x-_slm.x, az=r.z-_slm.z, d=Math.hypot(ax,az), sc=best.sc||1, h=r.y-HOVER_H-_slm.y+(best.pose===2||best.pose===7 ? 10 : 0); best.bonkT=W.t; bumpDo(B, best, d>0.1 ? ax/d : -Math.sin(r.head), d>0.1 ? az/d : -Math.cos(r.head), h>41*sc-7 ? 'top' : 'air'); return true; }
  const _slm={};

  // which way they fly: the way they are struck, or as near to it as leaves them clear of walls, benches, edges and other people; and if there is
  // no room anywhere, not so far
  function slamWay(q, p, x, z, far){ const v=q.L>0.5 && q.pose===1 && !(q.act && W.t<q.act.t1) ? 0.6*paceOf(q) : 0, wx=p.x+Math.sin(p.hd)*v, wz=p.z+Math.cos(p.hd)*v, fy=p.y+4, k0=kindFor(p.x,p.z,fy), g0=groundFor(p.x,p.z,fy), wh=wheelsAt(p.x,p.z,7), O=[]; for(const o of attention.around(p.x,p.z)){ if(o===q || o.away || !o.gA) continue; pplPos(o,_slw); if(Math.abs(_slw.y-p.y)<20 && Math.hypot(_slw.x-p.x,_slw.z-p.z)<90) O.push(_slw.x,_slw.z); }
    let best=null, bs=-1e9; for(const a of [0,0.35,-0.35,0.7,-0.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,3.1]){ const c=Math.cos(a), s=Math.sin(a), X=x*c+z*s, Z=z*c-x*s, ex=wx+X*far-p.x, ez=wz+Z*far-p.z, l=Math.hypot(ex,ez)||1; let f=0, under=wh; for(let d=8;d<=l+10;d+=5){ const u=p.x+ex/l*d, w=p.z+ez/l*d, on=wheelsAt(u,w,7,1.2); if(!on) under=false; if(!roomFor(u,w,5) || kindFor(u,w,fy)!==k0 || Math.abs(groundFor(u,w,fy)-g0)>=5 || on && !under || slamRoad(u,w)) break; f=d; }
      const free=clamp((f-8)/l,0,1); let n=0; const tx=p.x+ex*free, tz=p.z+ez*free; for(let i=0;i<O.length;i+=2){ const d=Math.hypot(O[i]-tx,O[i+1]-tz); if(d<20) n+=1-d/20; } const sc=free*3-Math.abs(a)*0.55-n*1.6; if(sc>bs){ bs=sc; best=[X,Z,free]; } }
    return best; }
  const _slw={};

  function slamDo(B, q, nx, nz, how, k){ const r=B.r, own=B===me(), mi=mindOf(q), sc=q.sc||1, stuck=q.pose===2 || q.pose===7, sn=Math.sin(r.head), cs=Math.cos(r.head), top=how==='top'; pplPos(q,_slm); if(slamRoad(_slm.x,_slm.z)) q.stoodT=W.t; const stays=slamStays(q);
    // the blow, on who weighs so much: the heavier, the less they fly
    const M=74*Math.pow(sc,2.4)*(1+0.34*Math.max(0,gaitOf(q,20).fat)), J=(105+135*k)*Math.pow(M/74,0.8); let x=sn*0.8-nx*0.45, z=cs*0.8-nz*0.45; const l=Math.hypot(x,z)||1; x/=l; z/=l; let room=1; if(!stuck && !stays){ const w=slamWay(q,_slm,x,z,J/M*12.4*(top ? 0.75 : 1)); x=w[0]; z=w[1]; room=0.3+0.7*w[2]; }
    const h=Math.max(r.y-HOVER_H-_slm.y+3,(top ? 34 : 14)*sc), c=Math.cos(_slm.hd), s=Math.sin(_slm.hd), off=clamp(((r.x-_slm.x)*c-(r.z-_slm.z)*s)*0.5,-3*sc,3*sc), lt=mi.lt||'ESTJ';
    let down=false; if(!stuck){ if(stays){ const j=0.64*74*Math.pow(sc,2.4)*Math.sqrt(sc); knock(q,x*j,-j*0.06,z*j,Math.max(h,12*sc),off); }
      else down=knock(q,x*J*room*(top ? 0.75 : 1),top ? -J*0.12 : J*0.22,z*J*room*(top ? 0.75 : 1),h,off,{to:Math.atan2(-x,-z), daze:SLAM_SIT[mi.e]*(0.85+0.4*k)*(lt[0]==='I' ? 1.12 : 1)*(lt[3]==='J' ? 0.92 : 1.06), sd:Math.random()<0.5 ? -1 : 1, ph:Math.random()*6.28, kick:0.7+0.7*k}); if(!down && !stays) mindAct(q,'jump',r.x,r.z); }
    // the bird stays with it: flat against them, down with them, and as dazed as they are (slamRide)
    slamCling(B, q, x, z, top, k, stays || stuck || !down);
    sfxSlam((0.75+0.35*k)*slapVol(B)); sfxBoing(0.55*slapVol(B), top); const at=[r.x-nx*4,r.y+7,r.z-nz*4]; burst(...at,B.gull ? 0xf6f2ea : 0x2c3a6b,12,96,1.2,3.4); if(own){ SL.slow=SLAM_HOLD; W.cam.jolt=1.15+0.25*k; }   // (a few feathers, flying wide of the place: nothing may stand before the blow itself)
    // what it does to them
    vitalJolt(q,1); mi.busy=W.t+15; mi.mem[B.gull ? 'G' : 'V']++; mi.slamT=W.t; folkMark(q,B,FK.HIT); acSpeech.stop(); birdsReset(5); for(const b of BUB.pool) if(b.life>0.15) b.life=0.15; SL.n++;
    mindLater(0.05, ()=>slamSay(q, slamLine('hit',q,B), 'jump', 2.4, 2));
    const F=mindFoods(); if(F.length) for(let i=0;i<2;i++){ const a=own && SL.shot ? SL.shot.yaw+Math.PI+(i ? -1 : 1)*(0.25+0.45*Math.random()) : Math.atan2(x,z)+(i ? -1 : 1)*(0.7+0.6*Math.random()), d=30+16*Math.random(), at=[_slm.x+Math.sin(a)*d, _slm.z+Math.cos(a)*d]; mindLater(0.1+0.1*i, ()=>mindDrop(q, F[Math.floor(Math.random()*F.length)], 'drop', at)); }   // (well to the side, and never between the two of them and the lens: they are about to sit down)
    SL.list=SL.list.filter(e=>e.q!==q); SL.list.push({q, B, k, rk:(top ? 0.06 : 0.27)*(x*s+z*c), e:mi.e, t0:W.t, st:down ? 0 : 1, stuck, said:0, t:0, old:!stuck && !q.pusher && gaitOf(q,20).old>0.9, seq:SLAM_DO[mi.e].filter(a=>a!=='swoon' || down), rec:PPL.rec});
    slamCrowd(q, B, _slm.x, _slm.z);
    if(!(own && !B.gull && Math.random()<0.45 && tonyBacks(q, 4.4))) birdEvent('slam',{who:B, delay:4.2, force:1}); }

  // ---- THE BLOW, as the bird has it ----
  // "I dont think we need the impact design, it covers the actual collision. I dont think vinny or tony should just bounce and fly off on the greater
  // collisions. There should be a speed where, when triggered, the impact and daze that the npc and bird have are a custom couple seconds" (the steward,
  // 29 December 2026). So there is no star at a blow any more, and from SLAM_V on the two of them have it together: he is flat against them where he
  // struck, wings wide, and goes down with them; as they sit down he comes off, over backwards; there he lies as they sit, stars about them both, for a
  // time that is the longer the faster he came; he shakes it off, and is on his feet. The lens comes round to the side of it meanwhile, to see it.
  // Tony lies on his back, his feet in the air. Vinny, the nimble one, has turned over once and sits, and sways. Flap ends it once he is down.
  //   S.ph 0 against them, 1 coming off, 2 out of it, 3 coming to
  function slamCling(B, q, x, z, top, k, up){ const r=B.r, own=B===me(), sc=q.sc||1; pplPos(q,_slm); const f=top ? 1.6 : clamp((r.y-HOVER_H+7-_slm.y)/sc/12-1.75, 0.45, 1.15);
    SLAP.coolT=W.t+6; slapStart(B,'slam',{q, sc, d:[x,z], top, f, up, n:0, all:0, D:0.95+0.85*k, from:[r.x,r.y,r.z], ph:0}); B.mode='air'; r.head=top ? r.head : Math.atan2(x,z); B.woo=true;
    if(own){ // from which side it is seen: across the way they fall, whichever side is nearer to where the lens is and has less standing in it
      const C=W.cam, back=Math.atan2(-x,-z); let best=null, bs=1e9; for(const a of [1.2,-1.2,0.8,-0.8]){ const yw=wrapA(back+a), s=Math.sin(yw), c=Math.cos(yw); let n=Math.abs(wrapA(yw-C.yaw))*0.7+(Math.abs(a)<1 ? 0.5 : 0); for(let d=16;d<=108;d+=9) if(groundFor(r.x+s*d,r.z+c*d,_slm.y+20)>_slm.y+12+d*0.12){ n+=3-d/50; break; }
        for(const o of attention.around(r.x,r.z)){ if(o===q || o.away || !o.gA) continue; pplPos(o,_slw); const dx=_slw.x-r.x, dz=_slw.z-r.z, u=dx*s+dz*c; if(u>10 && u<112 && Math.abs(_slw.y-_slm.y)<20){ const w=Math.abs(dx*c-dz*s); if(w<9+u*0.16) n+=0.75; } } if(n<bs){ bs=n; best=yw; } } SL.shot={B, S:B.slap, yaw:best}; } }
  const slamRock=u=>sm(0,0.06,u)*(1-sm(0.35,1,u));   // (one who keeps their seat goes with the blow, and comes back)
  // where he is held: the place on them he struck, wherever that has got to, and how far they lean from him
  function slamHeld(S){ const q=S.q, a=q.act, b=a && a.body, sc=S.sc, o=S.o||(S.o=[0,0,0,0]), [dx,dz]=S.d; if(b){ const u=BODY.U, P=b.P, H=b.H, X=(b.S[0].x+b.S[1].x)/2, Y=(b.S[0].y+b.S[1].y)/2, Z=(b.S[0].z+b.S[1].z)/2, f=S.top ? 0 : S.f; const x=S.top ? H.x : P.x+(X-P.x)*f, y=S.top ? H.y : P.y+(Y-P.y)*f, z=S.top ? H.z : P.z+(Z-P.z)*f;
      o[0]=a.x0+x/u; o[1]=q.y+a.y0+y/u; o[2]=a.z0+z/u; o[3]=clamp(Math.atan2((X-P.x)*dx+(Z-P.z)*dz, Math.max(0.02,Y-P.y)),-0.4,1.3); }
    else { pplPos(q,_slm); const sit=q.pose===2 || q.pose===7; o[0]=_slm.x; o[1]=_slm.y+(sit ? (q.pose===7 ? 15 : 26)+(S.top ? 7 : 3*(S.f-0.8)) : S.top ? 38 : 21+12*S.f)*sc; o[2]=_slm.z; o[3]=0.27*slamRock(S.all); } return o; }
  // (what they cry out stands on the far side of their head from him, not over the two of them)
  function slamCard(at, s){ const S=SL.shot.S, o=slamHeld(S); if(Math.hypot(at.x-o[0],at.z-o[2])<26){ at.x+=S.d[0]*s*1.5; at.z+=S.d[1]*s*1.5; } }
  // where he comes down: past their feet, or else beside them; on the same ground, clear of walls, wheels and whoever else is there
  function slamSpot(S, r){ const q=S.q, a=q.act, b=a && a.body, [dx,dz]=S.d; let x, z; if(b){ x=a.x0+b.P.x/BODY.U; z=a.z0+b.P.z/BODY.U; } else { pplPos(q,_slm); x=_slm.x; z=_slm.z; } pplPos(q,_slm); const y=_slm.y+4, gq=groundFor(x,z,y), g0=gq>y+8 ? _slm.y : gq, sc=S.sc, F=S.up ? (q.pose===2 || q.pose===7 ? 27 : 18) : 34, near=[]; for(const o of attention.around(x,z)){ if(o===q || o.away || !o.gA) continue; pplPos(o,_slw); if(Math.abs(_slw.y-_slm.y)<20) near.push(_slw.x,_slw.z); }
    for(const [f,s] of [[F,0],[F-3,11],[F-3,-11],[F*0.5,19],[F*0.5,-19],[-4,23],[-4,-23],[-22,0]]){ const X=x-dx*f*sc+dz*s*sc, Z=z-dz*f*sc-dx*s*sc, g=groundFor(X,Z,y); if(Math.abs(g-g0)>5 || !roomFor(X,Z,6) || wheelsAt(X,Z,9,1.5)) continue; let no=false; for(let i=0;i<near.length;i+=2) if(Math.hypot(near[i]-X,near[i+1]-Z)<13) no=true; if(!no) return [X,g,Z]; }
    return null; }
  function slamDone(B){ const C=W.cam; if(SL.shot && SL.shot.B===B){ if(!C.drag) C.dyaw=wrapA(C.yaw-B.r.head-Math.PI); SL.shot=null; } SLAP.coolT=W.t+1.6; }
  // up and away: into the picture, if the way is open
  function slamAway(B){ const S=B.slap, r=B.r, C=W.cam, open=h=>{ for(let d=15;d<130;d+=14) if(groundFor(r.x+Math.sin(h)*d,r.z+Math.cos(h)*d,r.y)>r.y+d*0.35) return false; return true; }; let hd=Math.atan2(-S.d[0],-S.d[1]); if(B===me()){ const w=wrapA(C.yaw+Math.PI); if(open(w)) hd=w; } slapFly(B, hd, 95, 85); slamDone(B); }
  const SLAM_LIE=gull=>gull ? [-9.5,-Math.PI+0.3] : [1.4,-0.3];   // (how he lies: how far under or over his standing height, and how far over: Tony on his back, his head up off the ground; Vinny on his tail)
  function slamRide(B, S, I, dt){ const r=B.r, q=S.q, sc=S.sc, [dx,dz]=S.d, gull=B.gull; S.all+=dt; const t=S.t;
    if(I && I.flapPress && S.ph>=1 && S.all>0.9) return slamAway(B);
    if(S.ph===0){ // against them, and down with them
      const o=slamHeld(S), n=o[3], w=Math.exp(-t*8)*Math.sin(t*42), e=sm(0,0.07,t), off=S.top ? 0 : 3.4*sc+5.4, cx=o[0]-dx*off*Math.cos(n), cy=o[1]+(S.top ? 4.5*sc+3 : off*Math.sin(n)), cz=o[2]-dz*off*Math.cos(n); slapAir(B, true, true); B.mode='air';
      const Y=Math.max(cy, Math.min(r.surfY, o[1])+5)-SLAP_C;   /* (under an awning or hard by a wall the ground of the map is the roof: he stays with them, not up there) */ r.x=lerp(S.from[0],cx,e); r.y=lerp(S.from[1],Y,e); r.z=lerp(S.from[2],cz,e); S.px=S.top ? n*0.7*e : (-Math.PI/2+n)*Math.max(0.35,e); S.sx=1.14+0.1*w; S.sy=0.42-0.1*w; S.sz=1.1+0.1*w;
      const L=q.act && q.act.body && q.act.body.fl; if(L && L.thud && S.n===0){ S.n=t; } if(!q.gA || q.away || (S.n ? t>S.n+0.06 : t>(S.up ? 0.5 : 1.7))){ const p=slamSpot(S, r); if(!p) return slamAway(B); S.p0=[r.x,r.y,r.z]; S.p1=p; S.a0=S.px; S.ph=1; S.t=0; S.kd=kindFor(p[0],p[2],p[1]+2); }
      return; }
    if(S.ph===1){ // off them, over backwards: Tony half round, Vinny all the way
      const T0=0.46, u=Math.min(1,t/T0), [ax,ay,az]=S.p0, [bx,by,bz]=S.p1, [low,over]=SLAM_LIE(gull), y1=by+HOVER_H+low; slapAir(B, true, false); B.mode='air'; r.x=lerp(ax,bx,u); r.z=lerp(az,bz,u); r.y=ay+(y1-ay)*u*u+Math.sin(u*Math.PI)*9; S.px=lerp(S.a0, gull ? over : over-Math.PI*2, sm(0,1,u)); const e=Math.min(1,9*dt); S.sx+=(1-S.sx)*e; S.sy+=(1-S.sy)*e; S.sz+=(1-S.sz)*e;
      if(u>=1){ S.ph=2; S.t=0; B.g=by; B.gk=S.kd; B.dz=S.D+0.9; const h=gull ? [-dx*7,17,-dz*7] : [0,20,0]; S.woozy=h; if(S.kd==='sea'){ B.mode='water'; burst(r.x,2,r.z,0xeaf6ff,14,48,0.7,5); } else { B.mode='ground'; burst(r.x,by+3,r.z,S.kd==='sand' ? 0xe8d4a8 : 0xe8dcc0,8,30,0.45,4); } sfxSplat(0.5*slapVol(B)); }
      return; }
    const wet=S.kd==='sea', g=wet ? surfY(r.x,r.z)*0.8-3 : B.g; B.mode=wet ? 'water' : 'ground'; slapAir(B, false, false);
    if(!wet && wheelsAt(r.x,r.z,10,0.7)) return slamAway(B);   // (here comes a car: that wakes anybody)
    if(S.ph===2){ const w=Math.exp(-t*7)*Math.sin(t*36), on=1-Math.exp(-t*4); const [low,over]=SLAM_LIE(gull); r.y=g+HOVER_H+low; if(gull){ S.px=over+0.05*Math.sin(t*3.1)*on; S.rl=0.16*Math.sin(t*4.4)*on; r.spd=t<0.5 ? 26 : 0; } else { S.px=over+0.04*Math.sin(t*2.6)*on; S.rl=0.24*Math.sin(t*4.7)*on; }
      S.sx=S.sz=1+0.2*Math.exp(-t*8); S.sy=(gull ? 0.94 : 0.9)-0.35*w-0.2*Math.exp(-t*6); if(t>S.D){ S.ph=3; S.t=0; S.a0=S.px; S.r0=S.rl; } return; }
    // he comes to: over, if he has to; and shakes himself
    const T1=gull ? 0.42 : 0.14, u=Math.min(1,t/T1), v=t-T1; if(u<1){ r.y=g+HOVER_H+SLAM_LIE(gull)[0]*(1-u)+(gull ? Math.sin(u*Math.PI)*8 : 0); S.px=lerp(S.a0, gull ? -Math.PI*2 : 0, sm(0,1,u)); S.rl=S.r0*(1-u); S.sx=S.sy=S.sz=1; return; }
    r.y=g+HOVER_H; S.px=0; if(!S.sh){ S.sh=1; S.woozy=[0,20,0]; r.head=Math.atan2(dx,dz); } S.ry=0.42*Math.sin(v*46)*Math.exp(-v*3.4); S.rl=0.12*Math.sin(v*46+1)*Math.exp(-v*3.4); if(v>0.08 && !S.fz){ S.fz=1; burst(r.x,r.y+9,r.z,gull ? 0xf6f2ea : 0x2c3a6b,4,30,0.6,3); }
    if(v>0.55){ slapStand(B, 0.7); slamDone(B); } }

  // whoever stood by: they jump, all of them; then each does as their nature bids: the kind ones run to help, some laugh, some film it, some run
  function slamCrowd(q, B, x, z){ const L=slapNear({x,y:B.r.y,z}, 200).filter(([p])=>p!==q).slice(0,8), wit=L.map(e=>e[0]); newsBird('hit', B, q, wit); if(!L.length) return; sfxGasp(Math.min(6,L.length+1)); let help=0, said=0;
    L.forEach(([p,d],i)=>{ const m=mindOf(p); m.busy=Math.max(m.busy,W.t+6); vitalJolt(p,0.6); mindLater(0.12+d/700+0.12*Math.random(), ()=>{ if(mindFits(p,'jump') && mindFree(p)) mindAct(p,'jump',x,z); });
      let a=m.kid ? 'clap' : {1:'gape',2:'rush',3:TODAY() ? 'film' : 'gape',4:'gape',5:'gape',6:'flee',7:'clap',8:'clap',9:'gape'}[m.e]; if(!m.kid && a==='gape' && m.lt[2]==='F' && Math.random()<0.5) a='rush'; if(a==='rush' && help>=2) a='gape'; const runs=a==='rush'; if(runs) help++; const speaks=said<2 && !m.kid && (runs || Math.random()<0.6); if(speaks) said++;
      mindLater(2.1+0.3*i, ()=>{ if(p.away || q.away) return; const b=q.act && q.act.body, X=b ? q.act.px : x, Z=b ? q.act.pz : z; if(!mindFits(p,a)) a='stare'; if(mindFits(p,a)) mindAct(p,a,X,Z); });
      if(speaks) mindLater((runs ? 2.7 : 3.4)+0.5*said, ()=>{ if(!acSpeech.busy && !p.away) slamSay(p, slamLine(runs ? 'help' : 'saw',p,B,q), runs ? 'closer' : 'jump', 1.5); }); }); }

  // the same bird comes near again (g_mind.js asks this first)
  function slamAgain(q, mi, stim, B){ if(mi.kid || stim==='s' || stim==='w' || stim==='r' || !B || W.t-(mi.slamT||-99)<22 || W.t-(mi.againT||-99)<26 || !(folkOf(q)[B.gull ? 'G' : 'V']&FK.HIT)) return null; mi.againT=W.t; slamLine('again',q,B); vitalJolt(q,mi.e===9 || mi.e===7 ? 0.2 : 0.7); const a=SLAM_AGAIN[mi.e]; return {act:mindFits(q,a) && (mindFree(q)) ? a : 'none', pool:SL.P.again[mi.e]}; }

  // a small crown of stars and birds, going round the head of whoever sits there
  function slamHalo(i){ let H=SL.halo[i]; if(H && H.g.parent===W.root) return H; const star=slapStars()[0].g.children[0].material.map, g=new T.Group();
    const bird=gull=>tex('slambird:'+(gull ? 'g' : 'v'),128,128,(c,w,h)=>{ c.clearRect(0,0,w,h); c.scale(0.5,0.5); const P=SLAP_OUT[gull ? 'g' : 'v'].split(' ').map(q=>q.split(',').map(Number)); c.beginPath(); P.forEach((q,k)=>k ? c.lineTo(...q) : c.moveTo(...q)); c.closePath(); c.lineJoin='round'; c.lineWidth=13; c.strokeStyle='#141016'; c.stroke(); c.fillStyle=gull ? '#f6f2ea' : '#3a4a86'; c.fill(); c.fillStyle='#f0a030'; c.beginPath(); c.arc(128,70,9,0,6.3); c.fill(); },{clamp:true});
    const add1=(map,s)=>{ const m=new T.Sprite(new T.SpriteMaterial({map, transparent:true, depthWrite:false, fog:false})); m.scale.set(s,s,1); g.add(m); }; for(let k=0;k<5;k++) add1(k===1 ? bird(true) : k===3 ? bird(false) : star, k===1 || k===3 ? 9.5 : 5.2); g.visible=false; add(g); return SL.halo[i]={g, k:0}; }

  function slamTick(dt){ if(SL.list.length && SL.list[0].rec!==PPL.rec) SL.list.length=0; const on=[0,0,0,0], LK=SL.look; let sat=null; LK.y=0;
    for(let i=SL.list.length;i--;){ const E=SL.list[i], q=E.q, a=q.act, b=a && a.body, L=b && b.fl; if(q.away || !q.gA || W.t-E.t0>45){ SL.list.splice(i,1); continue; }
      if(E.st===0){ if(!b){ E.st=2; continue; }
        if(L){ a.face=L.st===0 ? 1 : L.st===1 ? (L.t<0.34 ? 3 : 2) : L.t<0.45*L.T ? 2 : 0; if(L.thud && !E.thud){ E.thud=1; const X=a.px, Z=a.pz, Y=q.y+a.py, sand=q.y<-1 || kindFor(X,Z,Y+4)==='sand'; sfxSeat(0.9*slapVol(E.B)); burst(X,Y+3,Z,sand ? 0xe8d4a8 : 0xe8dcc0,sand ? 22 : 15,56,0.7,5); if(E.B===me()) W.cam.jolt=Math.max(W.cam.jolt||0,0.7); E.at=W.t+0.95; }
          if(L.st===1){ if(L.t>0.35) on[a.slot]=clamp((L.t-0.35)*3,0,1)*clamp((L.daze+0.2-L.t)*3,0,1); if(!E.tweet && L.t>0.5){ E.tweet=1; sfxBirdies(1.5*slapVol(E.B)); }
            if(E.at && W.t>E.at && E.said<(L.daze>3.4 ? 2 : 1) && !(E.said && L.t<2.7)){ E.said++; slamSay(q, slamLine('daze',q,E.B), 'stare', 0.5); } } }
        else { a.face=0; if(!E.up){ E.up=1; slamAfter(E); } } continue; }
      if(E.st===1){ const u=W.t-E.t0; if(u>0.6 && u<3.4 && !sat) sat=[q, clamp((u-0.6)*3,0,1)*clamp((3.4-u)*3,0,1)]; { const R=slamRock(u), D=sm(0.7,1.3,u)*(1-sm(3,3.6,u)); if(!LK.y) LK.set(q.ph, u<0.6 ? 1 : 2, E.rk*R+D*(0.2+0.06*Math.sin(u*4.2)), R); } if(u>1.3 && !E.said){ E.said=1; slamSay(q, slamLine('daze',q,E.B), 'stare', 0.5); sfxBirdies(1.5*slapVol(E.B)); } if(u>3.6){ E.st=2; slamAfter(E); } continue; }   // (who kept their seat, or their feet, sees the same stars)
      // on their feet, and at it: one thing after another
      if(!E.up){ E.up=1; slamAfter(E); } if(b || a && W.t<a.t1-0.05 && a.sp!==0 || W.t<E.t) continue; if(!E.seq.length){ SL.list.splice(i,1); continue; } slamNext(E); }
    on[KN_N]=sat ? sat[1] : 0;
    for(let i=0;i<=KN_N;i++){ if(!on[i] && !(SL.halo[i] && SL.halo[i].g.visible)) continue; const H=slamHalo(i), q=i<KN_N ? KNOCK.S[i] : sat && sat[0], b=q && q.act && q.act.body; H.g.visible=!!(on[i] && (b || sat && q===sat[0])); if(!H.g.visible) continue; const a=q.act, sc=q.sc||1, u=BODY.U; if(b) H.g.position.set(a.x0+b.H.x/u, q.y+a.y0+b.H.y/u+8.5*sc, a.z0+b.H.z/u); else { pplPos(q,_slm); H.g.position.set(_slm.x, _slm.y+(q.pose===7 ? 30 : q.pose===2 ? 42 : 48)*sc, _slm.z); }
      H.g.children.forEach((c,j)=>{ const w=W.t*(3.4)+j*1.2566, R=9.5*sc*on[i]; c.position.set(Math.cos(w)*R, 1.6*Math.sin(w*2+j)+(j%2 ? 1.5 : 0), Math.sin(w)*R); c.material.opacity=on[i]; if(j===1 || j===3) c.material.rotation=0.35*Math.sin(W.t*9+j); }); } }
  // they have their say, and it is the whole of what they are
  function slamAfter(E){ const q=E.q, first=E.seq[0], s=slamLine(E.old && Math.random()<0.5 ? 'old' : 'after',q,E.B); vitalJolt(q,0.8); slamSay(q, s, SLAM_AS[first]||first, 2.6); if(q.act && q.act.body && first && first!=='swoon' && mindFits(q,first)){ mindAct(q, first, E.B.r.x, E.B.r.z); E.seq.shift(); E.led=first; } E.t=W.t+0.2; }
  function slamNext(E){ const q=E.q, B=E.B, r=B.r, a=E.seq.shift(); E.t=W.t+0.6; if(!mindFits(q,a) || q.away) return;
    if(a==='swoon'){ pplPos(q,_slm); const x=_slm.x-r.x, z=_slm.z-r.z, l=Math.hypot(x,z)||1; if(knock(q,x/l*14,0,z/l*14,26*(q.sc||1),0,{to:Math.atan2(-x,-z), daze:3.2, sd:Math.random()<0.5 ? -1 : 1, kick:0.5})){ E.st=0; E.thud=0; E.up=1; E.said=0; E.at=0; E.tweet=1; } return; }   // (they have thought about it, and go down again, on purpose)
    mindAct(q, a, r.x, r.z); if(a==='toss'){ const F=mindFoods(); if(F.length) mindLater(0.7, ()=>mindDrop(q, F[Math.floor(Math.random()*F.length)], 'gift')); }
    if(a==='hunt' && B===me()){ MIND.chase.push({q, t0:q.act.t0}); } }
