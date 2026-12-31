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

  // ---- WHAT PEOPLE WOULD HAVE LIKED TO HAVE ON FILM ----
  // "Work on the bird to human collision animations. They should be kinda comedic" (the steward, 31 December 2026; he named a programme of home
  // videos). Until then everybody went down the same way. Now it depends on where he strikes them, and never the same twice running:
  //   seat    down they sit                                       wobble  backwards on their heels, arms going like windmills, and saved! ...and over
  //   timber  stiff as a post; all is well; then over, like one   blind   he is on their face, wings about their ears: off they go, seeing nothing
  //   spin    caught at one side: round and round on one foot     sweep   the feet from under them: they are where the head was
  //   plant   from behind: nose first and along, he rides on top; then the seat comes up
  // On top of that: who is half up may lose it and sit down again, and who is thrown at a friend takes the friend along.
  // Every one of them is a push on a body with weight (g_body.js, fall); here is only when, how hard, and what it sounds like.
  // (who is at work, or has no roof, is not made a figure of fun: they sit down, or stagger, and that is all. And nobody in a skirt goes heels over head)
  const GAG={seat:0, wobble:0, timber:0, blind:0, spin:0, sweep:0, plant:0}, GAG_PLAIN=/work|rake|vend|push|crew|cop|guard|sweep|post|hobo|poor|home|bell|maid|wait|deliv/i;
  const slamSkirt=q=>{ const A=q.gA.getAttribute('aOff'); return !!(Math.floor(A.array[q.gi*4+3]/65536)%2); };
  function slamGag(q, o){ const W0={seat:0.5, wobble:0.9, timber:o.front ? 1.2 : 0, blind:o.top ? 1.5 : o.front && o.high ? 1.1 : 0, spin:o.side ? 2.4 : 0.25, sweep:o.top ? (o.front ? 0.7 : 0) : o.low ? 2.2 : 0.5, plant:o.back ? 2.8 : 0}; if(o.back){ W0.timber=0; W0.seat=0.2; W0.sweep=0; }
    if(o.top){ if(!o.back) W0.timber=1; W0.spin=o.side ? 1.1 : 0; } if(slamSkirt(q)) W0.sweep=W0.plant=0; if(o.tight) W0.timber=W0.plant=W0.sweep=0;   /* (no room to go down at full length: a table, a rail, a wall) */ if(q.pl || GAG_PLAIN.test(q.kind+' '+q.where)) for(const n in W0) if(n!=='seat' && n!=='wobble') W0[n]=0;
    const L=SL.gags||(SL.gags=[]); let all=0; for(const n in W0){ const i=L.lastIndexOf(n); if(i>=0) W0[n]*=[0,0.2,0.5][L.length-1-i]??1; all+=W0[n]; } let u=Math.random()*all, g='seat'; for(const n in W0){ u-=W0[n]; if(u<=0 && W0[n]>0){ g=n; break; } } if(SL.gag) g=SL.gag; L.push(g); if(L.length>4) L.shift(); GAG[g]++; return g; }
  // somebody near, about where they are being thrown: they will be sat upon
  function slamPal(q, p, x, z){ let best=null, bd=1e9; for(const o of attention.around(p.x,p.z)){ if(o===q || o.away || !o.gA || o.pl || o.pose>1 || o.act && o.act.body || mindOf(o).kid || (o.sc||1)<0.75 || slamStays(o) || GAG_PLAIN.test(o.kind+' '+o.where)) continue; pplPos(o,_slw); if(Math.abs(_slw.y-p.y)>4) continue; const dx=_slw.x-p.x, dz=_slw.z-p.z, d=Math.hypot(dx,dz); if(d<13 || d>46 || (dx*x+dz*z)/d<0.6 || slamRoad(_slw.x,_slw.z) || !roomFor((_slw.x+p.x)/2,(_slw.z+p.z)/2,5)) continue; if(d<bd){ bd=d; best=o; } } return best; }
  // the noises: what a man with a slide whistle, a rattle and two wooden blocks would have made of it
  const sfxNow=()=>sfxOK() ? actx.currentTime : null;
  function sfxDown(d, k){ const t=sfxNow(); if(t==null) return; note(W.au.out,'sine',1180,t,d,0.075*k,{slide:250,vib:true,att:0.03}); note(W.au.out,'triangle',1180,t,d,0.02*k,{slide:250,att:0.03}); }
  function sfxUp(d, k){ const t=sfxNow(); if(t==null) return; note(W.au.out,'sine',300,t,d,0.075*k,{slide:1500,att:0.02}); note(W.au.out,'triangle',300,t,d,0.02*k,{slide:1500,att:0.02}); }
  function sfxCreak(d, k){ const t=sfxNow(); if(t==null) return; const o=W.au.out, n=Math.round(d*15); for(let i=0;i<n;i++){ const u=i/n, a=t+d*Math.pow(u,0.8); note(o,'sawtooth',92+70*u+12*Math.random(),a,0.045,0.03*k*(0.5+u),{slide:70}); hit(o,a,0.03,0.05*k*(0.4+u),760+500*u,'bandpass'); } }
  function sfxWhirl(d, k){ const t=sfxNow(); if(t==null) return; const o=W.au.out; let a=t, i=0; while(a<t+d){ const u=(a-t)/d, w=0.1+0.16*u*u; hit(o,a,w*0.9,0.1*k*(1-0.5*u),520+420*(i%2)-180*u,'bandpass'); note(o,'sine',(i%2 ? 620 : 470)*(1-0.35*u),a,w*0.8,0.03*k,{slide:(i%2 ? 470 : 620)*(1-0.35*u)}); a+=w; i++; } }
  function sfxBlock(i, k){ const t=sfxNow(); if(t==null) return; const f=[820,1090,930,1240,760,1010][i%6]; note(W.au.out,'sine',f,t,0.07,0.12*k,{slide:f*0.93}); note(W.au.out,'triangle',f*2.4,t,0.025,0.05*k); hit(W.au.out,t,0.02,0.08*k,2600,'bandpass'); }
  function sfxMuffle(k){ const t=sfxNow(); if(t==null) return; hit(W.au.out,t,0.09,0.16*k,420,'lowpass'); hit(W.au.out,t+0.05,0.05,0.05*k,1500,'bandpass'); }

  function slamDo(B, q, nx, nz, how, k){ const r=B.r, own=B===me(), mi=mindOf(q), sc=q.sc||1, stuck=q.pose===2 || q.pose===7, sn=Math.sin(r.head), cs=Math.cos(r.head), top=how==='top'; pplPos(q,_slm); if(slamRoad(_slm.x,_slm.z)) q.stoodT=W.t; const stays=slamStays(q);
    // the blow, on who weighs so much: the heavier, the less they fly
    const M=74*Math.pow(sc,2.4)*(1+0.34*Math.max(0,gaitOf(q,20).fat)), J=(105+135*k)*Math.pow(M/74,0.8); let x=sn*0.8-nx*0.45, z=cs*0.8-nz*0.45; const l=Math.hypot(x,z)||1; x/=l; z/=l; const x0=x, z0=z; let room=1; if(!stuck && !stays){ const w=slamWay(q,_slm,x,z,J/M*12.4*(top ? 0.75 : 1)); x=w[0]; z=w[1]; room=0.3+0.7*w[2]; }
    const h=Math.max(r.y-HOVER_H-_slm.y+3,(top ? 34 : 14)*sc), c=Math.cos(_slm.hd), s=Math.sin(_slm.hd), off=clamp(((r.x-_slm.x)*c-(r.z-_slm.z)*s)*0.5,-3*sc,3*sc), lt=mi.lt||'ESTJ';
    let down=false, gag='seat', pre=null, pal=null; const into=x*s+z*c, across=Math.abs(((r.x-_slm.x)*c-(r.z-_slm.z)*s))/sc;   /* (into: the way they are thrown, against the way they face) */
    if(!stuck && !stays){ gag=slamGag(q,{top, front:into<-0.35, back:into>0.45, tight:room<0.8, side:Math.abs(into)<0.72 || across>5.5, low:h<17*sc, high:h>25*sc}); if(gag==='seat' || gag==='timber' || gag==='sweep'){ pal=Math.random()<0.75 || SL.gag ? slamPal(q,_slm,x0,z0) : null; if(pal){ pplPos(pal,_slw); const dx=_slw.x-_slm.x, dz=_slw.z-_slm.z, l=Math.hypot(dx,dz); x=dx/l; z=dz/l; room=Math.max(room,0.85); } } }
    const fall={to:Math.atan2(-x,-z), how:gag, wide:slamSkirt(q) ? 0 : gag==='spin' ? 1 : Math.random()<0.45 ? 0.6+0.4*Math.random() : 0, slip:gag!=='plant' && gag!=='spin' && Math.random()<0.3 ? 1 : 0, daze:SLAM_SIT[mi.e]*(0.85+0.4*k)*(lt[0]==='I' ? 1.12 : 1)*(lt[3]==='J' ? 0.92 : 1.06), sd:Math.random()<0.5 ? -1 : 1, ph:Math.random()*6.28, kick:0.7+0.7*k};
    if(gag==='plant') fall.to=Math.atan2(x,z); if(gag==='spin') fall.turn=((r.x-_slm.x)*z-(r.z-_slm.z)*x>=0 ? 1 : -1)*(15+4*k); if(gag==='timber') fall.hold=0.5+0.35*Math.random(); if(gag==='wobble' || gag==='blind') pre={k:gag, tight:room<0.8, t:0, n:0, x, z, F:fall};
    if(!stuck){ if(stays){ const j=0.64*74*Math.pow(sc,2.4)*Math.sqrt(sc); knock(q,x*j,-j*0.06,z*j,Math.max(h,12*sc),off); }
      else { const g={timber:0.22, spin:0.3, sweep:0.62, plant:1.0, wobble:0.4, blind:0.16}[gag]||(top ? 0.75 : 1), g1=pal ? Math.max(g,0.7) : g; down=pre ? knock(q,x*J*g1,0,z*J*g1,Math.max(h,22*sc),off*0.4,null,true) : knock(q,x*J*room*g1,top ? -J*0.12 : gag==='sweep' ? J*0.5 : J*0.22,z*J*room*g1,gag==='sweep' ? 9*sc : h,gag==='spin' ? 0 : off,fall); if(!down) pre=null; } if(!down && !stays) mindAct(q,'jump',r.x,r.z); }
    // the bird stays with it: flat against them, down with them, and as dazed as they are (slamRide)
    slamCling(B, q, x, z, top, k, stays || stuck || !down, down ? gag : 'seat');
    sfxSlam((0.75+0.35*k)*slapVol(B)); sfxBoing(0.55*slapVol(B), top); slamNoise(gag, down, slapVol(B)); const at=[r.x-nx*4,r.y+7,r.z-nz*4]; burst(...at,B.gull ? 0xf6f2ea : 0x2c3a6b,12,96,1.2,3.4); if(own){ SL.slow=SLAM_HOLD; W.cam.jolt=1.15+0.25*k; }   // (a few feathers, flying wide of the place: nothing may stand before the blow itself)
    // what it does to them
    vitalJolt(q,1); mi.busy=W.t+15; mi.mem[B.gull ? 'G' : 'V']++; mi.slamT=W.t; folkMark(q,B,FK.HIT); acSpeech.stop(); birdsReset(5); for(const b of BUB.pool) if(b.life>0.15) b.life=0.15; SL.n++;
    mindLater(gag==='blind' && down ? 0.5 : 0.05, ()=>slamSay(q, gag==='blind' && down ? slamLine('face',q,B) : slamLine('hit',q,B), 'jump', 2.4, 2));
    const F=mindFoods(); if(F.length) for(let i=0;i<2;i++){ const a=own && SL.shot ? SL.shot.yaw+Math.PI+(i ? -1 : 1)*(0.25+0.45*Math.random()) : Math.atan2(x,z)+(i ? -1 : 1)*(0.7+0.6*Math.random()), d=30+16*Math.random(), at=[_slm.x+Math.sin(a)*d, _slm.z+Math.cos(a)*d]; mindLater(0.1+0.1*i, ()=>mindDrop(q, F[Math.floor(Math.random()*F.length)], 'drop', at)); }   // (well to the side, and never between the two of them and the lens: they are about to sit down)
    SL.list=SL.list.filter(e=>e.q!==q); SL.list.push({q, B, k, gag, pre, pal, falls:0, rk:(top ? 0.06 : 0.27)*(x*s+z*c), e:mi.e, t0:W.t, st:down ? 0 : 1, stuck, said:0, t:0, old:!stuck && !q.pusher && gaitOf(q,20).old>0.9, seq:SLAM_DO[mi.e].filter(a=>a!=='swoon' || down), rec:PPL.rec});
    slamCrowd(q, B, _slm.x, _slm.z);
    if(!(own && !B.gull && Math.random()<0.45 && tonyBacks(q, 4.4))) birdEvent('slam',{who:B, delay:4.2, force:1}); }

  function slamNoise(g, down, k){ if(!down) return; if(g==='spin') mindLater(0.12, ()=>sfxWhirl(1.35,k)); else if(g==='sweep') mindLater(0.06, ()=>sfxUp(0.38,k)); else if(g==='plant') mindLater(0.12, ()=>sfxDown(0.36,k)); }
  // the feet still under them: the wobble and the blind. True when that is over, and they go
  function slamPre(E, b, dt){ const p=E.pre, q=E.q, sc=q.sc||1, M=b.M, S=E.B.slap; p.t+=dt; const v=slapVol(E.B), on=S && S.k==='slam' && S.q===q && S.ph===0;
    if(p.k==='wobble'){ b.mill=p.t<1.45 ? sm(0.05,0.25,p.t) : Math.max(0,(b.mill||0)-dt*4);   // back on their heels: he still leans on them, a little less each time. Then they have it. They really have it
      if(p.n<3 && p.t>0.42+0.36*p.n){ const j=M*[0.42,0.36,0.26][p.n]; BODY.hit(b,p.x*j,0,p.z*j,27*sc,p.n%2 ? 1.5 : -1.5); p.n++; }
      const n=b.steps||0; if(n!==p.s){ p.s=n; sfxBlock(n,v); }
      if(p.t>2.15){ b.mill=0; p.F.how=p.F.how==='wobble' ? (!p.tight && Math.random()<0.6 ? 'timber' : 'seat') : p.F.how; p.F.hold=0.3; const j=M*(p.F.how==='seat' ? 1.0 : 0.15); BODY.fall(b,p.F); BODY.hit(b,p.x*j,j*0.1,p.z*j,27*sc,0); return true; } }
    else { b.paw=on ? sm(0.15,0.4,p.t) : Math.max(0,(b.paw||0)-dt*4);   // he beats his wings, and wherever he pulls the head the rest has to go
      if(p.n<6 && p.t>0.3+0.33*p.n){ const a=Math.atan2(p.x,p.z)+[1.3,-1.1,2.4,-0.5,-2.2,0.9][p.n]*(p.F.sd), j=M*(0.36+0.1*Math.random()); BODY.hit(b,Math.sin(a)*j,0,Math.cos(a)*j,33*sc,(p.n%2 ? 2 : -2)*sc); p.n++; sfxMuffle(v); if(on && p.n%2) burst(E.B.r.x,E.B.r.y+8,E.B.r.z,E.B.gull ? 0xf6f2ea : 0x2c3a6b,3,50,0.7,2.6); }
      const n=b.steps||0; if(n!==p.s){ p.s=n; sfxBlock(n,v*0.6); }
      if(p.t>2.45 || !on && p.t>0.5){ b.paw=0; p.F.how='seat'; const y=b.yaw; p.F.to=y; const j=M*1.25; BODY.fall(b,p.F); BODY.hit(b,-Math.sin(y)*j,j*0.15,-Math.cos(y)*j,30*sc,0); return true; } }
    return false; }
  // thrown at a friend: the friend goes too
  function slamPals(E, b, a){ const o=E.pal; if(!o) return; if(o.away || !o.gA || o.act && o.act.body){ E.pal=null; return; } pplPos(o,_slw); const u=BODY.U, x=a.x0+(b.S[0].x+b.S[1].x)/2/u, z=a.z0+(b.S[0].z+b.S[1].z)/2/u, px=a.px, pz=a.pz, d=Math.min(Math.hypot(_slw.x-x,_slw.z-z),Math.hypot(_slw.x-px,_slw.z-pz)); if(d>14*(o.sc||1)) return;
    E.pal=null; const q=E.q; let dx=_slw.x-px, dz=_slw.z-pz; const l=Math.hypot(dx,dz)||1; dx/=l; dz/=l; const m=mindOf(o), J=125*Math.pow(o.sc||1,2); if(!knock(o,dx*J,J*0.15,dz*J,22*(o.sc||1),0,{to:Math.atan2(-dx,-dz), how:'seat', daze:1.1+0.5*SLAM_SIT[m.e], sd:-1, ph:Math.random()*6, kick:1.3})) return;
    sfxSlam(0.55*slapVol(E.B)); sfxBoing(0.4*slapVol(E.B),true); vitalJolt(o,1); m.busy=W.t+12; m.slamT=W.t; SL.pals=(SL.pals||0)+1; SL.list=SL.list.filter(e=>e.q!==o); SL.list.push({q:o, B:E.B, k:E.k, gag:'seat', falls:0, rk:0, e:m.e, t0:W.t, st:0, stuck:false, said:9, t:0, pal:null, by:q, old:false, seq:['stare'], rec:PPL.rec}); }

  // ---- THE BLOW, as the bird has it ----
  // "I dont think we need the impact design, it covers the actual collision. I dont think vinny or tony should just bounce and fly off on the greater
  // collisions. There should be a speed where, when triggered, the impact and daze that the npc and bird have are a custom couple seconds" (the steward,
  // 29 December 2026). So there is no star at a blow any more, and from SLAM_V on the two of them have it together: he is flat against them where he
  // struck, wings wide, and goes down with them; as they sit down he comes off, over backwards; there he lies as they sit, stars about them both, for a
  // time that is the longer the faster he came; he shakes it off, and is on his feet. The lens comes round to the side of it meanwhile, to see it.
  // Tony lies on his back, his feet in the air. Vinny, the nimble one, has turned over once and sits, and sways. Flap ends it once he is down.
  //   S.ph 0 against them, 1 coming off, 2 out of it, 3 coming to
  function slamCling(B, q, x, z, top, k, up, gag){ const r=B.r, own=B===me(), sc=q.sc||1; pplPos(q,_slm); const f=top ? 1.6 : clamp((r.y-HOVER_H+7-_slm.y)/sc/12-1.75, 0.45, 1.15);
    SLAP.coolT=W.t+6; slapStart(B,'slam',{q, sc, d:[x,z], gag, face:gag==='blind', top:top && gag!=='blind', f:gag==='sweep' ? 0.3 : gag==='wobble' || gag==='timber' ? Math.max(f,0.75) : f, up, n:0, all:0, D:0.95+0.85*k, from:[r.x,r.y,r.z], ph:0}); B.mode='air'; r.head=top ? r.head : Math.atan2(x,z); B.woo=true;
    if(own){ // from which side it is seen: across the way they fall, whichever side is nearer to where the lens is and has less standing in it
      const C=W.cam, back=Math.atan2(-x,-z); let best=null, bs=1e9; for(const a of [1.2,-1.2,0.8,-0.8]){ const yw=wrapA(back+a), s=Math.sin(yw), c=Math.cos(yw); let n=Math.abs(wrapA(yw-C.yaw))*0.7+(Math.abs(a)<1 ? 0.5 : 0); for(let d=16;d<=108;d+=9) if(groundFor(r.x+s*d,r.z+c*d,_slm.y+20)>_slm.y+12+d*0.12){ n+=3-d/50; break; }
        for(const o of attention.around(r.x,r.z)){ if(o===q || o.away || !o.gA) continue; pplPos(o,_slw); const dx=_slw.x-r.x, dz=_slw.z-r.z, u=dx*s+dz*c; if(u>10 && u<112 && Math.abs(_slw.y-_slm.y)<20){ const w=Math.abs(dx*c-dz*s); if(w<9+u*0.16) n+=0.75; } } if(n<bs){ bs=n; best=yw; } } SL.shot={B, S:B.slap, yaw:best}; } }
  // (when he comes off them, after they are down: he stays aboard for the ride)
  const SLAM_OFF={seat:0.06, wobble:0.95, timber:1.0, plant:1.05, sweep:0.02, blind:0.06, spin:0};
  const slamRock=u=>sm(0,0.06,u)*(1-sm(0.35,1,u));   // (one who keeps their seat goes with the blow, and comes back)
  // where he is held: the place on them he struck, wherever that has got to, and how far they lean from him
  function slamHeld(S){ const q=S.q, a=q.act, b=a && a.body, sc=S.sc, o=S.o||(S.o=[0,0,0,0]); let [dx,dz]=S.d; if(b && S.gag==='spin'){ if(S.y0==null){ S.y0=b.yaw; S.d0=S.d; } const w=b.yaw-S.y0, c=Math.cos(w), s=Math.sin(w); S.d=[S.d0[0]*c+S.d0[1]*s, S.d0[1]*c-S.d0[0]*s]; dx=S.d[0]; dz=S.d[1]; } if(b && S.face){ const s=Math.sin(b.yaw), c=Math.cos(b.yaw); S.d=[-s,-c]; dx=-s; dz=-c; } if(b){ const u=BODY.U, P=b.P, H=b.H, X=(b.S[0].x+b.S[1].x)/2, Y=(b.S[0].y+b.S[1].y)/2, Z=(b.S[0].z+b.S[1].z)/2, f=S.top ? 0 : S.f, T=S.top || S.face; const x=T ? H.x : P.x+(X-P.x)*f, y=T ? H.y : P.y+(Y-P.y)*f, z=T ? H.z : P.z+(Z-P.z)*f;
      o[0]=a.x0+x/u; o[1]=q.y+a.y0+y/u; o[2]=a.z0+z/u; o[3]=clamp(Math.atan2((X-P.x)*dx+(Z-P.z)*dz, S.gag==='timber' || S.gag==='plant' || S.gag==='wobble' ? Y-P.y : Math.max(0.02,Y-P.y)),-0.4,S.gag==='seat' ? 1.3 : 1.75); }
    else { pplPos(q,_slm); const sit=q.pose===2 || q.pose===7; o[0]=_slm.x; o[1]=_slm.y+(sit ? (q.pose===7 ? 15 : 26)+(S.top ? 7 : 3*(S.f-0.8)) : S.top ? 38 : 21+12*S.f)*sc; o[2]=_slm.z; o[3]=0.27*slamRock(S.all); } return o; }
  // (what they cry out stands on the far side of their head from him, not over the two of them)
  function slamCard(at, s){ const S=SL.shot.S, o=slamHeld(S); if(Math.hypot(at.x-o[0],at.z-o[2])<26){ at.x+=S.d[0]*s*1.5; at.z+=S.d[1]*s*1.5; } }
  // where he comes down: past their feet, or else beside them; on the same ground, clear of walls, wheels and whoever else is there
  function slamSpot(S, r){ const q=S.q, a=q.act, b=a && a.body, [dx,dz]=S.d; let x, z; if(b){ x=a.x0+b.P.x/BODY.U; z=a.z0+b.P.z/BODY.U; } else { pplPos(q,_slm); x=_slm.x; z=_slm.z; } pplPos(q,_slm); const y=_slm.y+4, gq=groundFor(x,z,y), g0=gq>y+8 ? _slm.y : gq, sc=S.sc, F=S.up ? (q.pose===2 || q.pose===7 ? 27 : 18) : S.gag==='plant' ? -46 : S.gag==='sweep' ? 46 : S.gag==='spin' ? 52 : 34, near=[]; for(const o of attention.around(x,z)){ if(o===q || o.away || !o.gA) continue; pplPos(o,_slw); if(Math.abs(_slw.y-_slm.y)<20) near.push(_slw.x,_slw.z); }
    for(const [f,s] of [[F,0],[F-3,11],[F-3,-11],[F*0.5,19],[F*0.5,-19],[-4,23],[-4,-23],[-22,0]]){ const X=x-dx*f*sc+dz*s*sc, Z=z-dz*f*sc-dx*s*sc, g=groundFor(X,Z,y); if(Math.abs(g-g0)>5 || !roomFor(X,Z,6) || wheelsAt(X,Z,9,1.5)) continue; let no=false; for(let i=0;i<near.length;i+=2) if(Math.hypot(near[i]-X,near[i+1]-Z)<13) no=true; if(!no) return [X,g,Z]; }
    return null; }
  function slamDone(B){ const C=W.cam; if(SL.shot && SL.shot.B===B){ if(!C.drag) C.dyaw=wrapA(C.yaw-B.r.head-Math.PI); SL.shot=null; } SLAP.coolT=W.t+1.6; }
  // up and away: into the picture, if the way is open
  function slamAway(B){ const S=B.slap, r=B.r, C=W.cam, open=h=>{ for(let d=15;d<130;d+=14) if(groundFor(r.x+Math.sin(h)*d,r.z+Math.cos(h)*d,r.y)>r.y+d*0.35) return false; return true; }; let hd=Math.atan2(-S.d[0],-S.d[1]); if(B===me()){ const w=wrapA(C.yaw+Math.PI); if(open(w)) hd=w; } slapFly(B, hd, 95, 85); slamDone(B); }
  const SLAM_LIE=gull=>gull ? [-9.5,-Math.PI+0.3] : [1.4,-0.3];   // (how he lies: how far under or over his standing height, and how far over: Tony on his back, his head up off the ground; Vinny on his tail)
  function slamRide(B, S, I, dt){ const r=B.r, q=S.q, sc=S.sc, [dx,dz]=S.d, gull=B.gull; S.all+=dt; const t=S.t;
    if(I && I.flapPress && S.all>(S.ph ? 0.9 : 1.3)) return slamAway(B);
    if(S.ph===0){ // against them, and down with them
      const o=slamHeld(S), n=o[3], w=Math.exp(-t*8)*Math.sin(t*42), e=sm(0,0.07,t), off=S.top ? 0 : S.face ? 2.6*sc+4.2 : 3.4*sc+5.4, cx=o[0]-dx*off*Math.cos(n), cy=o[1]+(S.top ? 4.5*sc+3 : off*Math.sin(n)), cz=o[2]-dz*off*Math.cos(n); slapAir(B, true, true); B.mode='air'; if(S.face){ if(t>0.15) r.head=Math.atan2(S.d[0],S.d[1])+Math.PI; r.glide=0; r.spd=95; } else if(S.gag==='spin' && t>0.05) r.head=Math.atan2(S.d[0],S.d[1]);
      const Y=Math.max(cy, Math.min(r.surfY, o[1])+5)-SLAP_C;   /* (under an awning or hard by a wall the ground of the map is the roof: he stays with them, not up there) */ r.x=lerp(S.from[0],cx,e); r.y=lerp(S.from[1],Y,e); r.z=lerp(S.from[2],cz,e); S.px=S.top ? n*0.7*e : (-Math.PI/2+n)*Math.max(0.35,e); S.sx=1.14+0.1*w; S.sy=0.42-0.1*w; S.sz=1.1+0.1*w;
      const L=q.act && q.act.body && q.act.body.fl; if(L && S.n===0 && (S.gag==='spin' ? L.st>=0 : L.thud)) S.n=t; if(!q.gA || q.away || (S.n ? t>S.n+SLAM_OFF[S.gag] : t>(S.up ? 0.5 : S.gag==='seat' ? 1.7 : 4.6))){ const p=slamSpot(S, r); if(!p) return slamAway(B); S.p0=[r.x,r.y,r.z]; S.p1=p; S.a0=S.px; S.ph=1; S.t=0; if(S.gag==='spin' || S.gag==='sweep') sfxUp(0.5,0.6*slapVol(B)); if(S.gag==='blind') sfxPop(1.4*slapVol(B)); S.kd=kindFor(p[0],p[2],p[1]+2); }
      return; }
    if(S.ph===1){ // off them, over backwards: Tony half round, Vinny all the way
      const far=S.gag==='sweep' || S.gag==='spin', T0=far ? 0.72 : 0.46, up=far ? 26 : 9, u=Math.min(1,t/T0), [ax,ay,az]=S.p0, [bx,by,bz]=S.p1, [low,over]=SLAM_LIE(gull), y1=by+HOVER_H+low; slapAir(B, true, false); B.mode='air'; r.x=lerp(ax,bx,u); r.z=lerp(az,bz,u); r.y=ay+(y1-ay)*u*u+Math.sin(u*Math.PI)*up; S.px=lerp(S.a0, (gull ? over : over-Math.PI*2)-(far ? Math.PI*2 : 0), far ? u : sm(0,1,u)); const e=Math.min(1,9*dt); S.sx+=(1-S.sx)*e; S.sy+=(1-S.sy)*e; S.sz+=(1-S.sz)*e;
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

  // two of them on the ground together are two bodies, not one: they push each other off
  function slamApart(dt){ const L=[]; for(let i=0;i<KN_N;i++){ const q=KNOCK.S[i], a=q && q.act, b=a && a.body; if(b && b.fl) L.push([q,a,b]); }
    const u=BODY.U; for(let i=0;i<L.length;i++) for(let j=i+1;j<L.length;j++){ const [q,a,b]=L[i], [w,c,d]=L[j]; if(Math.abs(q.y-w.y)>12) continue; let f=0, X=0, Z=0; for(const m of [0,1]) for(const n of [0,1]){ const x=(m ? (b.S[0].x+b.S[1].x)/2 : b.P.x)/u+a.x0-(n ? (d.S[0].x+d.S[1].x)/2 : d.P.x)/u-c.x0, z=(m ? (b.S[0].z+b.S[1].z)/2 : b.P.z)/u+a.z0-(n ? (d.S[0].z+d.S[1].z)/2 : d.P.z)/u-c.z0, y=((m ? b.S[0].y : b.P.y)-(n ? d.S[0].y : d.P.y))/u+a.y0-c.y0, l=Math.hypot(x,z)||1, over=(m===n ? 13 : 11)-Math.hypot(l,y); if(over>f){ f=over; X=x/l; Z=z/l; } }
      if(f>0){ const J=Math.min(f,6)*9*dt*Math.min(b.M,d.M), h=a=>Math.max(6,a.P.y/u*0.8); BODY.hit(b,X*J,0,Z*J,h(b),0); BODY.hit(d,-X*J,0,-Z*J,h(d),0); } } }
  // whoever stands where somebody comes down hops out of the way, in good time; and nobody lies in the feet of one who does not
  function slamClear(dt){ const u=BODY.U; for(let i=0;i<KN_N;i++){ const q=KNOCK.S[i], a=q && q.act, b=a && a.body, L=b && b.fl; if(!L || L.st===2) continue; const hx=b.P.x/u+a.x0, hz=b.P.z/u+a.z0, sx=(b.S[0].x+b.S[1].x)/2/u+a.x0, sz=(b.S[0].z+b.S[1].z)/2/u+a.z0, t=L.st===1 ? 0 : 0.5, ex=sx+(sx-hx)*0.5+clamp((b.S[0].vx+b.S[1].vx)/2/u*t,-40,40), ez=sz+(sz-hz)*0.5+clamp((b.S[0].vz+b.S[1].vz)/2/u*t,-40,40), dx=ex-hx, dz=ez-hz, l2=dx*dx+dz*dz||1, lx=b.F ? (b.F[0].ax+b.F[1].ax)/2/u+a.x0-hx : 0, lz=b.F ? (b.F[0].az+b.F[1].az)/2/u+a.z0-hz : 0, m2=lx*lx+lz*lz||1;
      for(const o of attention.around(a.px,a.pz)){ if(o===q || o.away || !o.gA || o.pose>1 || o.act && o.act.body) continue; pplPos(o,_slw); if(Math.abs(_slw.y-q.y)>12) continue; const w=clamp(((_slw.x-hx)*dx+(_slw.z-hz)*dz)/l2,0,1), v=clamp(((_slw.x-hx)*lx+(_slw.z-hz)*lz)/m2,0,1); let nx=_slw.x-hx-dx*w, nz=_slw.z-hz-dz*w, d=Math.hypot(nx,nz); const kx=_slw.x-hx-lx*v, kz=_slw.z-hz-lz*v, k=Math.hypot(kx,kz); if(k<d){ d=k; nx=kx; nz=kz; } if(d>13) continue;
        if(W.t>(o.hopT||0) && mindFits(o,'hop')){ o.hopT=W.t+1.2; const n=d||1; if(d<0.5){ nx=dz; nz=-dx; } mindAct(o,'hop',_slw.x-nx/n*8,_slw.z-nz/n*8); }
        if(d<9 && L.st===1){ const n=d||1, J=clamp(0.35-(-nx/n*b.P.vx-nz/n*b.P.vz),0,(9-d)*2.2*dt)*b.M; BODY.hit(b,-nx/n*J,0,-nz/n*J,Math.max(6,b.P.y/u*0.8),0); } } } }
  // whoever has turned round as they went may sit with their feet to the lens, and be nothing but knees: it walks round them to where they are seen, if there is room to
  function slamLens(dt){ const X=SL.shot, V=X && X.S, a=V && V.q && V.q.act, b=a && a.body, L=b && b.fl; if(!L || L.how==='plant' || L.st===2 || L.st===-1) return; const d=wrapA(X.yaw-b.yaw); if(X.go==null){ if(L.st!==1) return; X.go=0; if(Math.abs(d)<0.85){ const o=[b.P.x/BODY.U+a.x0,b.P.z/BODY.U+a.z0], y0=V.q.y, bd=Math.atan2(X.B.r.x-o[0],X.B.r.z-o[1]); let bs=9; for(const g of [-0.8,0.8,-1.15,1.15]){ const s=Math.sin(b.yaw+g), c=Math.cos(b.yaw+g), h=Math.abs(wrapA(bd-b.yaw-g)); let n=Math.abs(g-d)*0.6+(h>2.5 || h<0.55 ? 2 : 0); for(let k=16;k<=90;k+=9) if(groundFor(o[0]+s*k,o[1]+c*k,y0+20)>y0+12+k*0.12) n=9; if(n<bs){ bs=n; X.go=g; } } } }
    if(X.go){ const e=wrapA(b.yaw+X.go-X.yaw); X.yaw=wrapA(X.yaw+clamp(e,-1.5*dt,1.5*dt)); } }
  function slamTick(dt){ slamApart(dt); slamClear(dt); slamLens(dt); if(SL.list.length && SL.list[0].rec!==PPL.rec) SL.list.length=0; const on=[0,0,0,0], LK=SL.look; let sat=null; LK.y=0;
    for(let i=SL.list.length;i--;){ const E=SL.list[i], q=E.q, a=q.act, b=a && a.body, L=b && b.fl; if(q.away || !q.gA || W.t-E.t0>45){ SL.list.splice(i,1); continue; }
      if(E.st===0){ if(!b){ E.st=2; continue; } if(E.pre){ a.face=E.pre.k==='wobble' && E.pre.t>1.6 ? 0 : 1; if(slamPre(E,b,dt)) E.pre=null; continue; } if(E.pal) slamPals(E,b,a);
        if(L){ if(L.how==='timber' && L.st<0){ if(!E.crk && L.t>L.hold-0.1){ E.crk=1; sfxCreak(0.55,slapVol(E.B)); } if(E.crk===1 && L.t>L.hold+0.35){ E.crk=2; sfxDown(0.6,slapVol(E.B)); } } if(L.slip!==E.sl){ if(E.sl!=null && L.slip<E.sl) sfxSqueak(0.22,3*slapVol(E.B)); E.sl=L.slip; }
          a.face=L.st<0 ? (L.how==='spin' || L.t<0.3 || L.t>L.hold ? 1 : 2) : L.st===0 ? 1 : L.st===1 ? (L.t<0.34 ? 3 : 2) : L.t<0.45*L.T ? 2 : 0; if(L.falls>E.falls){ E.falls=L.falls; if(SL.shot && SL.shot.S.q===q) SL.bumpT=W.t; const more=E.thud; E.thud=1; const X=a.px, Z=a.pz, Y=q.y+a.py, sand=q.y<-1 || kindFor(X,Z,Y+4)==='sand'; sfxSeat((more ? 0.6 : 0.9)*slapVol(E.B)); if(L.how==='plant') sfxSkid(0.6,1.3*slapVol(E.B)); burst(X,Y+3,Z,sand ? 0xe8d4a8 : 0xe8dcc0,sand ? 22 : 15,56,0.7,5); if(E.B===me()) W.cam.jolt=Math.max(W.cam.jolt||0,0.7); if(!more) E.at=W.t+0.95+L.flat; }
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
