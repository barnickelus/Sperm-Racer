  // ================= LIVING BODIES NEAR THE BIRDS =================
  // "Is it possible to render interactions on a proximity basis. So any character could potentially trigger advanced behavioral diagnostics.
  // Current activity 1-10 -> heart rate -> breathing pattern -> voice control adjust -> response execution?" (the steward, 2026-12-24)
  // Whoever is near the birds has a body that is reckoned, not written: what they are doing (1 to 10) asks something of the heart, the
  // heart and the lungs come after it in their own time, and the breath is seen in the ribs and shoulders, heard in the voice, and has a
  // say in what they do next. Farther off a person breathes as before and costs nothing; coming near they take up their own breath where it
  // was, so nobody jumps. What they went through stays with them and wears off while the birds are elsewhere.
  //   what they do   in METs, the unit doctors use: 1 at rest, 3 at a stroll, 9 at a run. That is the 1 to 10.
  //   the heart      at rest 55 to 90; at most 208 less 0.7 for each year of age. How far it goes up between the two is how much of what this
  //                  body can do is being asked of it (cap: less with age and weight). Up quickly, down slowly, slowest in who is unfit.
  //   the breath     how fast and how deep: work makes it deep, a fright makes it quick and shallow.
  // The town's time is quicker than ours (a chase is over in three seconds), so the heart comes up about five times as fast as a real one.
  const VT_N=24, VT_FAR=200, VITAL={P:new Float32Array(VT_N*4), S:new Array(VT_N).fill(null), rec:null, t:0};
  const VT_WORK={1:3.4, 3:0, 4:2.4, 5:2, 6:2.6, 8:1.6, 9:3.2, 10:3, 11:5, 12:2.4, 13:1.6, 14:1.6}, VT_KD={1:1.6, 2:1.4, 3:4, 4:8, 5:1.6, 6:1.6, 7:1.4, 8:4.8, 9:4.5, 10:2.6};
  // the body of one of them, from what the game knows of them: the age, the weight, how lively they are by nature
  function vitalBody(q){ const m=mindOf(q), a=m.kid ? null : acCasting.actor(q,m), f=Math.fround(q.ph), h=fr32(f,171.31), g=gaitOf(q,20), age=a ? a.age : 7+Math.floor(5*h), fat=Math.max(0,g.fat);
    const cap=Math.max(3.2,(m.kid ? 11.5 : 12-0.1*Math.max(0,age-25)-(m.fem ? 1.8 : 0)-3.4*fat)*(0.6+0.4*(a ? a.energy : 1))), unfit=clamp(1-(cap-4)/8,0,1);
    return {age, kid:m.kid, cap, unfit, rest:(m.kid ? 84 : 56+12*unfit)+8*(fr32(h,5.3)-0.5), max:208-0.7*age, w0:1.3+0.45*h, ph:f*40}; }
  // what they are at just now, 1 to 10. Going at v units a second: the sums for walking and for running; sand is twice the work
  function vitalGo(v, run, sand){ const m=v*0.044*60; return 1+(run ? 0.2 : 0.1)*m/3.5*(sand ? 1.7 : 1); }
  function vitalWork(q){ const o=q.act, now=W.t, on=o && o.id && now<o.t1+(o.tr||0); let a=1.7;
    if(q.pose>5.5) a=1; else if(q.pose>1.5 && q.pose<2.5) a=1.3; else if(q.pose>3.5 && q.pose<4.5) a=6; else if(q.pose>4.5 && q.pose<5.5) a=7;
    if(on){ if(o.body) return 4.5; const go=o.sp>0 && o.sp<5000 && now>=o.t0+(o.st||0) && now<o.t1, b=VT_WORK[Math.floor(o.id)]||0; return clamp(Math.max(b,go ? vitalGo(o.sp,o.sp>40) : a),1,10); }
    if(q.pose===1 && q.L>0.5){ const v=paceOf(q); a=vitalGo(v,v>46,q.y<-1); if(q.pusher) a+=1.2; }
    else if(q.pose<0.5 && !(q.L>0.5)) a=Math.max(a,VT_KD[Math.floor(paceOf(q))]||0);
    return clamp(a,1,10); }
  // the heart and the lungs after dt seconds of it. A long time (they were out of sight) is taken in one step
  function vitalStep(v, work, dt){ const B=v.B, u=clamp((work-1)/(B.cap-1),0,1.2), up=(x,to,a,b)=>to+(x-to)*Math.exp(-dt/(to>x ? a : b));
    v.act=work; v.hr=up(v.hr, Math.min(B.max, B.rest+(B.max-B.rest)*Math.min(1,u)+v.fear*36), 2.6+1.2*B.unfit, 13+11*B.unfit);
    v.w=up(v.w, clamp((u-0.35)/0.65,0,1), 3, 8+8*B.unfit); v.fear*=Math.exp(-dt/8);
    const r=B.w0*(1+(B.kid ? 0.45 : 0)*Math.min(1,v.near)+2.1*v.w+0.9*v.fear*(1-0.6*v.w)); v.near=Math.min(1,v.near+dt/3); v.rate=r*60/6.2832; v.deep=(1+2.7*v.w)*(1-0.35*v.fear*(1-v.w)); return r; }
  // somebody is startled, frightened or worked up: how much, 0 to 1
  function vitalJolt(q, k){ const v=vitalOf(q); if(v) v.fear=Math.min(1,v.fear+k*(1-v.fear)); }
  // the body of q as it is now (made the first time it is asked for; whoever was out of sight is brought up to date)
  function vitalOf(q){ if(!q || !q.speakerId || q.pl || !mindCan(q)) return null; let v=q.vit;
    if(!v){ const B=vitalBody(q); v=q.vit={B, hr:B.rest, w:0, fear:0, act:1, near:0, bend:0, t:W.t, a:0, br:0, talk:null, rate:B.w0*9.55, deep:1}; vitalStep(v,vitalWork(q),30); }
    else if(W.t-v.t>0.4 && !v.on){ vitalStep(v,vitalWork(q),W.t-v.t); v.t=W.t; } return v; }
  // They say something: in-breath first, then the words on the out-breath, with a new breath as often as this body needs one
  function vitalSpeak(q, lead, dur){ const v=vitalOf(q); if(v) v.talk={t:W.t, from:v.br, lead:Math.max(0.2,lead||0), dur, T:Math.max(0.9,3.4-2.3*v.w)}; }
  function vitalBreath(v, r, dt){ v.a+=r*dt; const k=v.talk;
    if(k){ const t=W.t-k.t-k.lead; if(t>k.dur){ v.talk=null; v.a=Math.PI*1.35; } else { const f=t<0 ? 1+t/k.lead : (t/k.T)%1, y=f<0.76 ? 1-f/0.76 : (f-0.76)/0.24; v.br+=((t<0 ? k.from+(1.4-k.from)*f : 1.4*(y*2-1))-v.br)*(1-Math.exp(-dt/0.06)); return; } }
    v.br+=(Math.sin(v.a)*v.deep-v.br)*(v.near<0.02 ? 1 : 1-Math.exp(-dt/0.1)); }
  function vitalTick(dt){ const V=VITAL; if(V.rec!==PPL.rec){ V.rec=PPL.rec; V.S.fill(null); V.P.fill(0); V.t=0; } if(!(dt>0) || !PPL.rec.length || !PPL.u) return; const now=W.t, r=me().r;
    if((V.t-=dt)<=0){ V.t=0.25; const L=[]; for(const q of attention.around(r.x,r.z)){ if(!q.speakerId || !mindCan(q) || Math.abs(q.x-r.x)>(q.L||0)+VT_FAR || Math.abs(q.z-r.z)>(q.L||0)+VT_FAR) continue; pplPos(q,_vt); const d=Math.hypot(_vt.x-r.x,_vt.z-r.z); if(d<VT_FAR) L.push([d*vitalCalm(q),q]); }
      // (a place in the list goes by the person's number, so that the picture finds it at once; of two with the same place the nearer has it,
      //  and one who works, is frightened or is out of breath before one at rest, who breathes much the same without a place)
      L.sort((a,b)=>a[0]-b[0]); const S=new Array(VT_N).fill(null); for(const [,q] of L){ const s=q.speakerId%VT_N; if(!S[s]) S[s]=q; }
      for(let s=0;s<VT_N;s++){ const q=V.S[s], n=S[s]; if(q!==n){ if(q && q.vit){ q.vit.on=false; q.vit.t=now; } V.S[s]=n; if(n){ const v=vitalOf(n); v.on=true; v.near=0; v.a=now*v.B.w0+v.B.ph; v.br=Math.sin(v.a); } else V.P[s*4]=0; } } }
    for(let s=0;s<VT_N;s++){ const q=V.S[s]; if(!q) continue; const v=q.vit; v.t=now; const r=vitalStep(v,vitalWork(q),dt); vitalBreath(v,r,dt); vitalDo(q,v,dt);
      { const up=Math.cos(v.a)>0; if(up!==v.up){ v.up=up; if(v.w>0.3 && !v.talk) acAir.pant(q,up,v.w,Math.PI/r); } }   // (and it is heard)
      V.P.set([q.speakerId, v.br, v.bend, clamp(0.55*v.w+0.8*v.fear,0,1)],s*4); } }
  const _vt={}, vitalCalm=q=>1-Math.max(vitalWork(q)>4 ? 0.92 : q.act ? 0.5 : 0, q.vit ? Math.min(0.92,1.6*q.vit.w+q.vit.fear) : 0);
  // What the body has to say about what they do. Out of breath, nobody goes on with a chase: they stop, the hands on the knees, till they have some back
  function vitalDo(q, v, dt){ const o=q.act, now=W.t, free=!o || now>o.t1, still=q.pose<1.5 && !(q.wk && q.wk.lock);
    if(v.w>0.62 && still && !v.puff && (free || o.id===9 && now>o.t0+1.2 || o.id===7 && now>o.t1-0.2) && !(o && o.body)){ const r=me().r; if(mindAct(q,'puff',r.x,r.z))v.puff=now; }
    if(v.puff && now>v.puff+0.7 && !(q.vitSaid>v.puff-40)) vitalSay(q,v);   // (as soon as there is room for it among what the others say)
    if(v.puff && (v.w<0.32 || now-v.puff>9 || q.act && q.act.t0>v.puff+0.6)) v.puff=0;
    v.bend+=((v.puff && still ? sm(0.3,0.62,v.w) : 0)-v.bend)*(1-Math.exp(-dt/(v.puff ? 0.32 : 0.5))); }
  function vitalSay(q, v){ if(storyTalk() || MIND.talk.filter(t=>t>W.t).length>2 || mindOf(q).kid) return; const young=vitalOf(q).B.age<45, l=FRESH.pick(young ? PUFF_P.filter(t=>!/anymore/.test(t)) : PUFF_P); if(l && mindSpeak(q,l,'ppl')) q.vitSaid=W.t; }
  // (before they choose: g_mind)
  function vitalBias(q, w){ const v=vitalOf(q); if(!v) return; const k=v.w, h=clamp((v.hr-v.B.rest)/(v.B.max-v.B.rest),0,1);
    if(w.chase){ const was=w.chase; w.chase*=Math.max(0.02,1-1.5*k)*clamp((v.B.cap-3)/6,0.25,1); w.shoo=(w.shoo||0)+0.7*(was-w.chase); }
    if(w.flee) w.flee*=1-0.75*k; if(w.closer) w.closer*=1-0.7*k; if(w.clap) w.clap*=1-0.6*k; if(w.scold) w.scold*=1-0.5*k; if(k>0.4) w.none=(w.none||0)+2*k;
    if(v.fear>0.3){ if(w.flee) w.flee*=1+v.fear; if(w.back) w.back*=1+0.8*v.fear; if(w.closer) w.closer*=1-0.7*v.fear; } if(h>0.6 && w.toss) w.toss*=0.5; }
  // What the body does to the voice. Out of breath: short runs of words with air taken between them, a shade higher, more breath in the
  // tone, not steady; frightened: higher, tighter, trembling; quite at rest: long easy phrases and an even tone
  function vitalVoice(p, v){ if(!v) return p; const w=clamp(v.w,0,1), f=clamp(v.fear*(1-0.5*w),0,1), easy=clamp(1-(v.act-1)/1.2,0,1)*(1-w)*(1-f);
    p.breath=Math.max(p.breath||0,w>0.15 ? 0.3+0.7*w : 0); p.gasp=w>0.3 ? Math.min(1,(w-0.3)/0.6+0.15) : 0; p.husk=Math.min(0.9,(p.husk||0)+0.5*w); p.tremor=(p.tremor||0)+0.16*w+0.3*f;
    p.pitch*=2**((1.1*w+1.5*f-0.4*easy)/12); p.rest=Math.min(1.9,(p.rest||1)*(1+0.25*w+0.12*easy)); p.stretch*=1+0.05*f-0.05*easy; p.volume*=1-0.1*w; return p; }
