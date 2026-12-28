// ---------- the noises of the place ----------
// Every noise here belongs to something that is there to be seen: a flagpole, a steeple, a lifeguard's stand, a train on the
// meadows, a shop with its name over the door. It is heard from where that thing stands, at the hours and in the weather when it
// would sound, and in the years it belongs to. None of it is a recording: each is made on the spot, as in g_air.js. The research
// records say what stood where (HISTORY.md, "Noises"); what each thing sounded like is the game's own guess.

// ---- the sounds themselves. ctx and dest are given, so the same code plays in the game and renders for the listening sheet.
function noiPan(ctx,dest,pan){ if(!ctx.createStereoPanner) return dest; const p=ctx.createStereoPanner(); p.pan.value=pan||0; p.connect(dest); return p; }
// One struck note: partials [ratio, strength, how long it rings].
function noiStrike(ctx,out,t,hz,level,parts){ for(const [r,a,d] of parts){ const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.value=hz*r;
  g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level*a,t+.004); g.gain.setTargetAtTime(0,t+.006,d/3); o.connect(g); g.connect(out); o.start(t); o.stop(t+d*1.7); } }
const NOI_BELL=[[.5,.5,5.5],[1,.8,3.6],[1.19,.55,2.6],[1.5,.25,2],[2,.6,1.7],[2.51,.22,1],[3.01,.18,.7],[4.17,.12,.35]];
const NOI_TING=[[1,1,.16],[2.76,.6,.09],[5.4,.3,.05]];
// A church bell, n strokes.
function noiBell(ctx,dest,t,n,hz,level,pan,dull){ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=dull||3000; lp.connect(noiPan(ctx,dest,pan)); for(let i=0;i<n;i++) noiStrike(ctx,lp,t+i*1.55,hz,level,NOI_BELL); }
// The bell buoy: four clappers hung loose, struck by the swell as it comes, no two gaps alike.
function noiBuoy(ctx,dest,t,level,pan){ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=1900; lp.connect(noiPan(ctx,dest,pan)); let a=t; const n=2+Math.floor(Math.random()*4); for(let i=0;i<n;i++){ noiStrike(ctx,lp,a,430,level*(.4+.6*Math.random()),NOI_BELL); a+=.35+1.3*Math.random(); } }
// A rope against a hollow flagpole, and the flag's own crack.
function noiHalyard(ctx,dest,t,level,pan,wind){ const out=noiPan(ctx,dest,pan), n=2+Math.floor(3*wind*Math.random()); let a=t; for(let i=0;i<n;i++){ noiStrike(ctx,out,a,1650+240*Math.random(),level*(.35+.65*Math.random()),NOI_TING); a+=.12+.5*Math.random()/Math.max(.4,wind); } }
function noiFlag(ctx,dest,noise,t,level,pan,wind){ const n=2+Math.floor(4*wind*Math.random()); let a=t; for(let i=0;i<n;i++){ airBurst(ctx,dest,noise,a,'bandpass',420+420*Math.random(),.8,level*(.4+.6*Math.random()),.012,.07,pan); a+=.09+.2*Math.random(); } }
// The guard's whistle: a pea rattling in it, one long blast or two short.
function noiWhistle(ctx,dest,t,level,pan){ const out=noiPan(ctx,dest,pan), B=Math.random()<.5 ? [[0,.75]] : [[0,.2],[.3,.5]];
  for(const [at,len] of B){ const a=t+at, g=ctx.createGain(), p=ctx.createOscillator(), pg=ctx.createGain(), pf=ctx.createGain(); g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level,a+.02); g.gain.setValueAtTime(level*.9,a+len-.05); g.gain.linearRampToValueAtTime(0,a+len);
    p.frequency.value=41; pg.gain.value=level*.45; pf.gain.value=70; p.connect(pg); pg.connect(g.gain); p.connect(pf);
    for(const hz of [2780,2955]){ const o=ctx.createOscillator(); o.frequency.value=hz; pf.connect(o.frequency); o.connect(g); o.start(a); o.stop(a+len+.02); } p.start(a); p.stop(a+len+.02); g.connect(out); } }
// Water among the piles: a slap, and the gulp of the hollow after it. A timber takes the strain with a groan.
function noiSlosh(ctx,dest,noise,t,level,pan){ airBurst(ctx,dest,noise,t,'lowpass',420,.7,level,.16,.7,pan); airBurst(ctx,dest,noise,t+.18,'bandpass',1100,.8,level*.3,.05,.45,pan); const out=noiPan(ctx,dest,pan), n=1+Math.floor(3*Math.random());
  for(let i=0;i<n;i++){ const o=ctx.createOscillator(), g=ctx.createGain(), a=t+.3+i*.13+.2*Math.random(), hz=170+190*Math.random(); o.frequency.setValueAtTime(hz,a); o.frequency.exponentialRampToValueAtTime(hz*1.9,a+.09); g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level*.4,a+.02); g.gain.setTargetAtTime(0,a+.05,.03); o.connect(g); g.connect(out); o.start(a); o.stop(a+.25); } }
function noiCreak(ctx,dest,t,level,pan){ const o=ctx.createOscillator(), f=ctx.createBiquadFilter(), g=ctx.createGain(), len=.35+.6*Math.random(), hz=24+16*Math.random(); o.type='sawtooth'; o.frequency.setValueAtTime(hz,t); o.frequency.linearRampToValueAtTime(hz*(1.2+.7*Math.random()),t+len*.6); o.frequency.linearRampToValueAtTime(hz*.9,t+len);
  f.type='bandpass'; f.frequency.value=480+420*Math.random(); f.Q.value=5; g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+len*.3); g.gain.linearRampToValueAtTime(0,t+len); o.connect(f); f.connect(g); g.connect(noiPan(ctx,dest,pan)); o.start(t); o.stop(t+len+.02); }
// A drop falling in the wet dark under the boards.
function noiDrip(ctx,dest,t,level,pan){ const o=ctx.createOscillator(), g=ctx.createGain(), hz=820+700*Math.random(); o.frequency.setValueAtTime(hz,t); o.frequency.exponentialRampToValueAtTime(hz*1.7,t+.045); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.004); g.gain.setTargetAtTime(0,t+.02,.02); o.connect(g); g.connect(noiPan(ctx,dest,pan)); o.start(t); o.stop(t+.16); }
// Sparrows quarrelling in a gutter; a pigeon on a ledge.
function noiSparrow(ctx,dest,t,level,pan){ const out=noiPan(ctx,dest,pan), n=2+Math.floor(5*Math.random()); let a=t; for(let i=0;i<n;i++){ const o=ctx.createOscillator(), g=ctx.createGain(), hz=3300+1300*Math.random(), len=.05+.06*Math.random(); o.frequency.setValueAtTime(hz,a); o.frequency.linearRampToValueAtTime(hz*1.22,a+len*.35); o.frequency.linearRampToValueAtTime(hz*.86,a+len);
    g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level*(.5+.5*Math.random()),a+.012); g.gain.linearRampToValueAtTime(0,a+len); o.connect(g); g.connect(out); o.start(a); o.stop(a+len+.01); a+=len+.06+.22*Math.random(); } }
function noiCoo(ctx,dest,t,level,pan){ const out=noiPan(ctx,dest,pan); for(const [at,len,f0,f1] of [[0,.22,300,340],[.3,.62,330,425],[1.02,.34,360,300]]){ const o=ctx.createOscillator(), g=ctx.createGain(), r=ctx.createOscillator(), rg=ctx.createGain(), a=t+at; o.type='triangle'; o.frequency.setValueAtTime(f0,a); o.frequency.linearRampToValueAtTime(f1,a+len*.5); o.frequency.linearRampToValueAtTime(f0*.95,a+len);
    g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level,a+len*.35); g.gain.linearRampToValueAtTime(0,a+len); r.frequency.value=23; rg.gain.value=level*.4; r.connect(rg); rg.connect(g.gain); o.connect(g); g.connect(out); o.start(a); o.stop(a+len+.02); r.start(a); r.stop(a+len+.02); } }
// The train across the meadows: in the old years a steam whistle, three pipes and their breath; later an air horn's chord.
// Blown for a crossing: two long, a short, a long.
function noiTrain(ctx,dest,noise,t,level,pan,steam,dull){ const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=dull||1500; lp.Q.value=.4; lp.connect(noiPan(ctx,dest,pan)); let a=t;
  for(const len of [1.5,1.5,.5,2.1]){ const g=ctx.createGain(); g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level,a+(steam?.16:.05)); g.gain.setValueAtTime(level,a+len-.12); g.gain.linearRampToValueAtTime(0,a+len+(steam?.25:.08)); g.connect(lp);
    for(const hz of steam ? [349,415,523] : [311,370,415,494,622]){ const o=ctx.createOscillator(), og=ctx.createGain(); o.type=steam?'triangle':'sawtooth'; og.gain.value=steam?.34:.14; o.frequency.setValueAtTime(hz*(steam?.93:.99),a); o.frequency.linearRampToValueAtTime(hz,a+(steam?.22:.06)); if(steam) o.frequency.linearRampToValueAtTime(hz*.94,a+len+.25); o.connect(og); og.connect(g); o.start(a); o.stop(a+len+.3); }
    if(steam) airBurst(ctx,lp,noise,a,'bandpass',1300,.6,level*.35,.12,len); a+=len+.55; } }
// Steam at the cylinders: a run of chuffs.
function noiChuff(ctx,dest,noise,t,level,pan,n){ for(let i=0;i<n;i++) airBurst(ctx,dest,noise,t+i*.27,'bandpass',(i&1)?520:640,.7,level*(i%4===0?1:.75),.02,.13,pan); }
// Behind the counters: fat in a pan and a plate put down; the auctioneer's gavel; a shot and the tin duck it hit; a shop's door
// bell; an arcade's machines; a roll of quarters (no tune in it: the notes fall as they like).
function noiSizzle(ctx,dest,noise,t,level,pan){ airBurst(ctx,dest,noise,t,'highpass',3800,.5,level*.8,.08,1.5,pan); if(Math.random()<.75){ const out=noiPan(ctx,dest,pan), a=t+.4+Math.random(); noiStrike(ctx,out,a,2100+900*Math.random(),level*.6,[[1,1,.09],[1.83,.7,.06],[3.1,.3,.04]]); if(Math.random()<.5) noiStrike(ctx,out,a+.13,2500+900*Math.random(),level*.35,[[1,1,.07],[2.1,.5,.04]]); } }
function noiGavel(ctx,dest,noise,t,level,pan){ for(const [at,k] of [[0,.6],[.42,.7],[1.05,1]]){ airBurst(ctx,dest,noise,t+at,'bandpass',950,1.8,level*k,.001,.05,pan); noiStrike(ctx,noiPan(ctx,dest,pan),t+at,310,level*k*.7,[[1,1,.06],[2.3,.4,.03]]); } }
function noiGallery(ctx,dest,noise,t,level,pan){ const n=1+Math.floor(4*Math.random()); let a=t; for(let i=0;i<n;i++){ airBurst(ctx,dest,noise,a,'bandpass',1700,.7,level,.001,.045,pan); if(Math.random()<.55) noiStrike(ctx,noiPan(ctx,dest,pan),a+.06,1250+600*Math.random(),level*.5,[[1,1,.35],[2.7,.5,.2],[4.1,.25,.1]]); a+=.5+.8*Math.random(); } }
function noiDoor(ctx,dest,t,level,pan){ const out=noiPan(ctx,dest,pan); for(let i=0;i<4;i++) noiStrike(ctx,out,t+i*.075+.02*Math.random(),2350+60*(i&1),level*(1-.18*i),[[1,1,.5],[2.4,.4,.25]]); }
// The arcade floor, one machine at a time. 1987: a game's shots, its munching, a blast, its little fanfare; the pinball's bumpers,
// bells and flippers; a quarter down the slot; a ball up the alley. Today: fewer of them, and tickets ratcheting out. The old
// years: the cards of a picture machine flapping past, a ball up the alley, the strength tester's mallet and gong, a penny.
// (No tune in any of it: every note falls where it likes, so it is nobody's game.)
function noiTone(ctx,out,type,t,f0,f1,len,level){ const o=ctx.createOscillator(), g=ctx.createGain(); o.type=type; o.frequency.setValueAtTime(Math.max(20,f0),t); o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t+len); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.004); g.gain.setValueAtTime(level*.8,t+len*.6); g.gain.linearRampToValueAtTime(0,t+len); o.connect(g); g.connect(out); o.start(t); o.stop(t+len+.02); }
const NOI_FLOOR={
  shot(c,o,n,t,l){ const k=2+Math.floor(4*Math.random()), hz=1300+900*Math.random(); for(let i=0;i<k;i++) noiTone(c,o,'square',t+i*.15,hz,hz*.16,.12,l*.42); },
  munch(c,o,n,t,l){ const hz=230+180*Math.random(); for(let i=0;i<9;i++) noiTone(c,o,'triangle',t+i*.105,i&1?hz*2.1:hz,i&1?hz:hz*2.1,.075,l*.95); },
  blast(c,o,n,t,l){ airBurst(c,o,n,t,'lowpass',1500,.7,l*2.4,.004,.5); for(let i=0;i<7;i++) noiTone(c,o,'square',t+i*.05,330-34*i+60*Math.random(),90,.05,l*.4); },
  fanfare(c,o,n,t,l){ const root=[392,440,523,587][Math.floor(4*Math.random())], up=[1,1.26,1.5,2,1.5,2,2.52]; let a=t; for(let i=0;i<4+Math.floor(4*Math.random());i++){ noiTone(c,o,'square',a,root*up[Math.floor(up.length*Math.random())],root*up[i%7],.085,l*.42); a+=.095; } },
  drone(c,o,n,t,l){ for(let i=0;i<8;i++) noiTone(c,o,'sawtooth',t+i*.19,i&1?74:98,i&1?70:92,.15,l*.6); },
  bumper(c,o,n,t,l){ let a=t; for(let i=0;i<4+Math.floor(7*Math.random());i++){ airBurst(c,o,n,a,'bandpass',900,1.2,l*1.3,.001,.03); noiStrike(c,o,a+.004,[1180,1480,1760][Math.floor(3*Math.random())],l*.5,[[1,1,.32],[2.76,.35,.14],[5.4,.16,.05]]); a+=.09+.2*Math.random(); } },
  flipper(c,o,n,t,l){ for(const k of [0,.31,.42]){ airBurst(c,o,n,t+k,'lowpass',420,1,l*2.6,.001,.05); airBurst(c,o,n,t+k+.09,'bandpass',1500,1.4,l*.6,.001,.02); } },
  coin(c,o,n,t,l){ for(const [k,h] of [[0,3900],[.07,3300],[.13,4200],[.24,2500]]) noiStrike(c,o,t+k,h+300*Math.random(),l*.5,[[1,1,.09],[1.62,.6,.06],[2.3,.4,.04]]); airBurst(c,o,n,t+.33,'lowpass',620,1,l*1.5,.001,.05); },
  alley(c,o,n,t,l){ airBurst(c,o,n,t,'lowpass',230,1.3,l*3.4,.3,1.0); airBurst(c,o,n,t+1.25,'bandpass',480,1,l*2.2,.001,.08); if(Math.random()<.7) noiStrike(c,o,t+1.5,1560,l*.55,[[1,1,.6],[2.76,.4,.25]]); },
  tickets(c,o,n,t,l){ const k=8+Math.floor(18*Math.random()); for(let i=0;i<k;i++) airBurst(c,o,n,t+i*.055,'bandpass',2600+300*(i&1),2.2,l*1.1,.001,.018); },
  claw(c,o,n,t,l){ noiTone(c,o,'sawtooth',t,112,126,.9,l*.5); noiTone(c,o,'sawtooth',t+1.05,124,84,.8,l*.5); airBurst(c,o,n,t+1.9,'lowpass',500,1,l*1.6,.001,.07); },
  reel(c,o,n,t,l){ const k=16+Math.floor(20*Math.random()); let a=t; for(let i=0;i<k;i++){ airBurst(c,o,n,a,'bandpass',1900+500*Math.random(),1.1,l*(.6+.5*Math.random()),.002,.022); a+=.052+.02*Math.sin(i*.5); } },
  gong(c,o,n,t,l){ airBurst(c,o,n,t,'lowpass',210,1.2,l*4,.001,.1); for(let i=0;i<5;i++) airBurst(c,o,n,t+.08+i*.045,'bandpass',1300+190*i,3,l*.7,.001,.015); if(Math.random()<.55) noiStrike(c,o,t+.33,1240,l*1.1,[[1,1,1.1],[2.76,.5,.5],[5.4,.2,.2]]); },
  zuzu(c,o,n,t,l){ for(const k of [0,.5,1.02]) noiStrike(c,o,t+k,620+90*Math.random(),l*.4,[[1,1,.7],[2.4,.4,.4]]); for(let i=0;i<9;i++) airBurst(c,o,n,t+.2+i*.13,'bandpass',760,4,l*.6,.002,.03); },
  tilt(c,o,n,t,l){ NOI_FLOOR.bumper(c,o,n,t,l*1.3); NOI_FLOOR.bumper(c,o,n,t+.4,l*1.2); for(let i=0;i<3;i++) noiTone(c,o,'square',t+1.5+i*.3,196,147,.24,l*.8); },
  over(c,o,n,t,l){ [523,466,392,311,196].forEach((h,i)=>noiTone(c,o,'square',t+i*.15,h,h*.94,.14,l*.55)); } };
const NOI_ARK={old:['reel','reel','reel','coin','alley','gong','zuzu','reel'], 1987:['shot','munch','blast','fanfare','drone','bumper','bumper','flipper','flipper','coin','alley','claw','shot','fanfare'], now:['shot','fanfare','tickets','tickets','claw','bumper','alley','coin','munch']};
function noiFloor(ctx,dest,noise,t,level,pan,era,what){ const L=NOI_ARK[era]||NOI_ARK.old, k=what||L[Math.floor(L.length*Math.random())]; NOI_FLOOR[k](ctx,noiPan(ctx,dest,pan),noise,t,level); return k; }
// A shop opening or shutting for the night: the slats of its shutter, and the bar dropped. A broom on the boards in the morning.
function noiShutter(ctx,dest,noise,t,level,pan){ for(let i=0;i<22;i++) airBurst(ctx,dest,noise,t+i*.05*(1-.012*i),'bandpass',1500+260*(i%3),1.6,level*(.5+.5*Math.random()),.002,.03,pan); airBurst(ctx,dest,noise,t+1.05,'lowpass',380,.8,level*1.6,.003,.12,pan); }
function noiBroom(ctx,dest,noise,t,level,pan){ const n=3+Math.floor(4*Math.random()); for(let i=0;i<n;i++) airBurst(ctx,dest,noise,t+i*.62,'bandpass',2600+500*(i&1),.6,level,.13,.2,pan); }
// The flasher behind a sign of many bulbs: a drum turning, its contacts snapping over.
function noiFlasher(ctx,dest,noise,t,level,pan){ for(let i=0;i<4;i++) airBurst(ctx,dest,noise,t+i*.5,'bandpass',2100,3,level*(i&1?.7:1),.001,.012,pan); }
// A sail or a beach umbrella taking a gust.
function noiCanvas(ctx,dest,noise,t,level,pan){ airBurst(ctx,dest,noise,t,'lowpass',340,.8,level,.05,.16,pan); airBurst(ctx,dest,noise,t+.12+.1*Math.random(),'bandpass',760,.7,level*.5,.02,.1,pan); }
// Crickets, made once and looped: a few of them, each keeping its own time, three pulses to a chirp.
function noiCrickets(sr,seconds,seed){ const n=Math.round(sr*seconds), x=new Float32Array(n), chance=airChance(seed);
  for(let c=0;c<7;c++){ const hz=4100+900*chance(), beats=Math.round(seconds*(1.9+.7*chance())), loud=.25+.75*chance(), off=chance()*n;
    for(let b=0;b<beats;b++) for(let k=0;k<3;k++){ const at=Math.floor(off+n*b/beats+k*.034*sr), len=Math.floor(.021*sr); for(let i=0;i<len;i++) x[(at+i)%n]+=.12*loud*Math.sin(2*Math.PI*hz*i/sr)*Math.sin(Math.PI*i/len); } }
  return x; }

// The fire engine: a hand-geared siren winding up and running down, and the bell struck as fast as an arm can go. Made once, looped.
function noiSiren(sr){ const len=6, n=sr*len, x=new Float32Array(n); let ph=0; for(let i=0;i<n;i++){ const t=i/sr, k=t<2.6 ? 1-Math.pow(1-t/2.6,2.2) : Math.pow(1-(t-2.6)/3.4,1.25), hz=170+520*k; ph+=hz/sr; const w=2*Math.PI*ph; x[i]=(.5*Math.sin(w)+.28*Math.sin(2*w)+.2*Math.sin(3*w)+.1*Math.sin(5*w))*(.12+.5*k); }
  for(let b=0;b<14;b++){ const at=Math.floor(b*n/14); for(let i=0;i<sr*.9;i++){ const t=i/sr; x[(at+i)%n]+=.34*Math.exp(-t*5)*(Math.sin(2*Math.PI*820*t)+.6*Math.sin(2*Math.PI*2140*t)*Math.exp(-t*4)+.3*Math.sin(2*Math.PI*3480*t)*Math.exp(-t*9))*Math.min(1,i/40); } }
  return x; }

// ---- where the ear is, and what that does to a sound ----
// Between buildings a sound comes back off the far wall; low beside the boards' or a pier's piles it comes back at once, and in a
// marble room many times over; on the open sand it does not come back at all. close: how much is standing round the ear, by the height of the
// town at sixteen places about it. loud: how noisy it is here, for the people who have to talk over it (voiceOver).
// The nearest piles to a place: a pier's flank, or the boards' seaward edge. [x, y, z of the spot, how far, over the water or not]
function noiPiles(x,z){ let b=null; for(const p of PIERS){ if(z<MAP.BW_Z1+60 || z>p.z1+150) continue; const dx=Math.max(0,Math.abs(x-p.x)-p.w/2), dz=Math.max(0,z-p.z1), d=Math.hypot(dx,dz); if(d<240 && (!b || d<b[3])) b=[clamp(x,p.x-p.w/2,p.x+p.w/2),4,Math.min(z,p.z1),d,z>shoreZ(x)-70]; }
  if(!b && x>MAP.BW_X0 && x<MAP.BW_X1 && z>MAP.BW_Z1-30 && z<MAP.BW_Z1+150) b=[x,20,MAP.BW_Z1-12,Math.max(0,z-MAP.BW_Z1),false]; return b; }
// How far the place's own noises stand up against the chatter. Measured by the arcade of the Ocean Pier on 28 December 2026: the talk
// at -25 dB, the noises at -57, so nobody heard them. The steward: "the arcade and other boardwalk noises could be a little louder
// compared to the background chatter". Twice as strong now, the arcades six times; they step back further while somebody speaks to the birds.
const NOI_UP=2;
const NOI_ROOM={lh:.75,lucy:.35,sultana:.8,lobby:.8,pawn:.18};
const acPlace=(()=>{
  let E=null, due=0, street=0, near=0, loud=0;
  function net(taps,back,hz){ const ctx=actx, i=ctx.createGain(), f=ctx.createBiquadFilter(), o=ctx.createGain(); f.type='lowpass'; f.frequency.value=hz; f.Q.value=.4; i.gain.value=0; o.gain.value=1; i.connect(f);
    const D=taps.map(([s,pan])=>{ const d=ctx.createDelay(.4); d.delayTime.value=s; f.connect(d); d.connect(noiPan(ctx,o,pan)); return d; });
    // (each tap feeds the other, a little weaker each time round)
    D.forEach((d,k)=>{ const g=ctx.createGain(); g.gain.value=back; d.connect(g); g.connect(D[(k+1)%D.length]); }); return {i,o}; }
  function init(){ if(E || !W.au) return; try{ E={street:net([[.083,-.55],[.131,.55]],.3,1900), near:net([[.0231,-.4],[.0371,.45],[.0533,-.15],[.0717,.2]],.44,2300)};   // (nearer returns than these, under about 20 ms, are a bare closet, whatever the place)
    E.street.o.connect(W.au.out); E.near.o.connect(W.au.out); E.in=actx.createGain(); E.in.connect(E.street.i); E.in.connect(E.near.i); E.say=actx.createGain(); E.say.gain.value=.6; E.say.connect(E.in); }catch(e){ E=null; } }
  function tick(t){ init(); if(!E || t<due) return; due=t+.25; const r=acEar.ok ? acEar : me().r; let s=0, n=0;
    if(IN.ph || GATE.ph) n=1; else if(IN.room) n=NOI_ROOM[IN.room.id]??.4;
    else { const x=r.x, z=r.z, y=r.y;
      const P=y<MAP.DECK_Y-4 && baseAt(x,z).k!=='deck' ? noiPiles(x,z) : null; if(P) n=.22*clamp(1-P[3]/26,0,1);   // (in among the piles, not on the open sand beside them: that strip had an indoor sound)
      // (how many of eight ways a wall stands within a street's width: an avenue has three to five, the boards one or two, the sand none)
      let c=0; for(let k=0;k<8;k++){ const a=k*.7854; for(const d of [70,130,200]) if(hfSolid(x+Math.sin(a)*d,z+Math.cos(a)*d)>y+36){ c++; break; } } s=clamp((c-1.2)/3,0,1); }
    street+=(s-street)*.5; near+=(n-near)*.6; E.street.i.gain.setTargetAtTime(.22*street,t,.2); E.near.i.gain.setTargetAtTime(.28*near,t,.15);
    loud=IN.room||IN.ph||GATE.ph ? 0 : clamp(.62*Math.sqrt(Math.max(0,WX.rain))+.35*clamp((WX.wind-.8)/.7,0,1)+.55*acAir.road+.22*acAir.crowd,0,1); }
  // (node: whatever is heard at full strength; when it is disconnected this goes with it)
  // (voice: someone speaking to the ear is heard more straight than thrown back)
  return {tick, send(node,voice){ init(); if(E) node.connect(voice ? E.say : E.in); }, stop(){ if(E) try{ E.street.o.disconnect(); E.near.o.disconnect(); }catch(_){} E=null; street=near=loud=0; due=0; },
    get loud(){ return loud; }, get status(){ return {street:+street.toFixed(2), close:+near.toFixed(2), loud:+loud.toFixed(2)}; }};
})();

// ---- what sounds, where, when ----
// Each: of (the thing it belongs to), eras (left out: all five), at() (where those things stand, or none), when(h) (0 not now, 1
// as often as it ever is), every (seconds between, at its most often), R (how far it carries), lv, go.
const acNoise=(()=>{
  let A=null, era='', T_=null, acc=0, lastHour=null, crowded=0;
  const stat={}, all=['1927','1929','1932','1987','now'], old=()=>!NOW(), day=(a,b,h)=>h>=a && h<b ? 1 : 0;
  const dry=()=>WX.rain<.15 ? 1 : 0, wind=()=>clamp((WX.wind-.45)/.9,0,1), warm=()=>!(Y29() && FALL());
  const shopsAt=(...names)=>names.flatMap(n=>acMusic.shops(n,MAP.TOWN_Y+26,-30));
  const piles=(r,wet)=>{ const P=noiPiles(r.x,r.z); return P && (!wet || P[4]) ? [[P[0]+60*(Math.random()-.5),P[1],P[2]+60*(Math.random()-.5)]] : []; };
  const lots=()=>(W.lots||[]).filter(L=>!L.own).map(L=>[(L.x0+L.x1)/2,MAP.TOWN_Y+26,-24]);
  const MAKERS=[
    {id:'halyard', of:'the flagpoles', at:()=>W.flagSpots, when:()=>wind(), every:[2.5,8], R:420, lv:.05, go:(d,t,l,p)=>noiHalyard(actx,d,t,l,p,WX.wind)},
    {id:'flag', of:'the flags on them', at:()=>W.flagSpots, when:()=>wind()*dry(), every:[1.6,5], R:380, lv:.16, go:(d,t,l,p)=>noiFlag(actx,d,A.nb,t,l,p,WX.wind)},
    {id:'whistle', of:'the lifeguards’ stands', eras:['1927','1929','1932','1987'], at:()=>FALL() ? [] : W.guards, when:h=>day(9.5,18,h)*dry(), every:[24,70], R:1100, lv:.035, go:(d,t,l,p)=>noiWhistle(actx,d,t,l,p)},
    {id:'umbrella', of:'the beach umbrellas', at:()=>W.umbrellas, when:()=>wind(), every:[3,9], R:260, lv:.13, go:(d,t,l,p)=>noiCanvas(actx,d,A.nb,t,l,p)},
    {id:'slosh', of:'the water among the piers’ piles', at:r=>piles(r,true), when:()=>1, every:[1.4,3.6], R:380, lv:.24, go:(d,t,l,p)=>noiSlosh(actx,d,A.nb,t,l,p)},
    {id:'creak', of:'the timbers of the piers and the boards', at:r=>piles(r), when:()=>.5+.5*wind(), every:[4,11], R:300, lv:.12, go:(d,t,l,p)=>noiCreak(actx,d,t,l,p)},
    {id:'winch', of:'the winch of the net on the Ocean Pier', eras:['1927','1929','1932'], at:()=>W.net && /out|down|up|in/.test(W.net.ph) ? [[NET.post[0],MAP.DECK_Y+16,NET.post[1]+26]] : [], when:()=>1, every:[.5,1.1], R:420, lv:.13, go:(d,t,l,p)=>noiCreak(actx,d,t,l,p)},
    {id:'fishslap', of:'the fish in the tray', eras:['1927','1929','1932'], at:()=>W.net && W.net.ph==='catch' ? [[NET.tray[0],MAP.DECK_Y+12,NET.tray[1]]] : [], when:()=>1, every:[.12,.5], R:300, lv:.1, go:(d,t,l,p)=>airBurst(actx,d,A.nb,t,'bandpass',900+700*Math.random(),1.1,l*(.5+.7*Math.random()),.002,.05,p)},
    {id:'drip', of:'the wet boards, dripping through', at:r=>A.wet>.05 ? piles(r) : [], when:()=>1, every:[.6,2], R:190, lv:.08, go:(d,t,l,p)=>noiDrip(actx,d,t,l,p)},
    {id:'sparrow', of:'the steeples and the shop fronts', at:()=>[...(W.steeples||[]).map(s=>[s[0],MAP.TOWN_Y+90,s[2]]),...lots().filter((_,i)=>i%4===0)], when:h=>dry()*(day(5,9,h)+.35*day(9,18.5,h)), every:[3,10], R:420, lv:.04, go:(d,t,l,p)=>noiSparrow(actx,d,t,l,p)},
    {id:'pigeon', of:'the ledges over the shops, and the flocks on the boards', at:()=>[...lots().filter((_,i)=>i%5===2).map(p=>[p[0],p[1]+70,p[2]]), ...PGN.flocks.filter(f=>!f.up).map(f=>[f.x,f.y+8,f.z])], when:h=>dry()*day(6,19,h), every:[8,22], R:260, lv:.06, go:(d,t,l,p)=>noiCoo(actx,d,t,l,p)},
    {id:'train', of:'the train on the meadows', at:()=>W.trainAt && W.trainAt.moving ? [W.trainAt] : [], when:h=>day(5,24,h), every:[30,65], R:9000, lv:.2, far:true, go:(d,t,l,p,c)=>noiTrain(actx,d,A.nb,t,l,p,old(),c)},
    {id:'chuff', of:'the train on the meadows', eras:['1927','1929','1932'], at:()=>W.trainAt && W.trainAt.moving ? [W.trainAt] : [], when:()=>1, every:[2.2,2.2], R:1500, lv:.3, go:(d,t,l,p)=>noiChuff(actx,d,A.nb,t,l,p,8)},
    {id:'gong', of:'the trolleys, pulling away', eras:['1927','1929','1932'], at:()=>(W.trolleys||[]).filter(t=>t.v>1 && t.v<32).map(t=>[t.px,MAP.TOWN_Y+20,t.pz]), when:()=>1, every:[3,6], R:1100, lv:.07, go:(d,t,l,p)=>{ const o=noiPan(actx,d,p); for(const k of [0,.24]) noiStrike(actx,o,t+k,690,l,[[1,1,.9],[2.4,.6,.4],[3.9,.3,.15]]); }},
    {id:'buoy', of:'the bell buoy off the inlet', at:()=>W.buoyAt ? [W.buoyAt] : [], when:()=>.5+wind(), every:[5,12], R:4200, lv:.04, far:true, go:(d,t,l,p)=>noiBuoy(actx,d,t,l,p)},
    {id:'kitchen', of:'the lunch counters and frying stands', at:()=>shopsAt('LUNCHEONETTE','HOT FRANKFURTERS 5¢','DOUGHNUTS','OYSTER BAR','CLAMS • CHOWDER','CHEESESTEAKS','FUNNEL CAKES','FRESH-CUT FRIES','HOT DOGS','TACOS','CRAB SHACK'), when:h=>day(8,23,h), every:[1.8,5], R:230, lv:.055, go:(d,t,l,p)=>noiSizzle(actx,d,A.nb,t,l,p)},
    {id:'gavel', of:'the auction rooms', eras:['1927','1929','1932'], at:()=>shopsAt('AUCTION TODAY'), when:h=>day(11,22,h), every:[14,34], R:300, lv:.1, go:(d,t,l,p)=>noiGavel(actx,d,A.nb,t,l,p)},
    {id:'gallery', of:'the shooting galleries', eras:['1927','1929','1932'], at:()=>shopsAt('SHOOTING GALLERY'), when:h=>day(11,23,h), every:[4,12], R:420, lv:.07, go:(d,t,l,p)=>noiGallery(actx,d,A.nb,t,l,p)},
    {id:'arcade', of:'the arcades', at:()=>W.arkAt ? W.arkAt() : [], when:h=>day(9.5,24,h)+day(0,1,h), every:[.22,1], R:620, lv:.15, thin:.2, go:(d,t,l,p)=>noiFloor(actx,d,A.nb,t,l,p+(Math.random()-.5)*.5,W.era)},
    {id:'games', of:'the arcades, a second machine over the first', at:()=>W.arkAt && !TODAY() ? W.arkAt() : [], when:h=>day(12,24,h), every:[.4,1.5], R:440, lv:.11, thin:.2, go:(d,t,l,p)=>noiFloor(actx,d,A.nb,t,l,p+(Math.random()-.5)*.8,W.era)},
    {id:'doorbell', of:'the shops’ doors', at:()=>shopsAt('CIGARS','TEA ROOM','SOUVENIRS','CANDY KITCHEN','LINENS','GIFT SHOP','FUDGE','SALT WATER TAFFY'), when:h=>day(9,21,h), every:[9,26], R:220, lv:.035, go:(d,t,l,p)=>noiDoor(actx,d,t,l,p)},
    {id:'shutter', of:'the shop fronts, opening and shutting', at:lots, when:h=>day(7.6,9.2,h)+day(22.4,24,h), every:[4,12], R:420, lv:.06, go:(d,t,l,p)=>noiShutter(actx,d,A.nb,t,l,p)},
    {id:'broom', of:'the shop fronts, swept in the morning', at:lots, when:h=>dry()*day(5.6,9,h), every:[5,14], R:260, lv:.05, go:(d,t,l,p)=>noiBroom(actx,d,A.nb,t,l,p)},
    {id:'flasher', of:'the great sign of bulbs on its pier', eras:['1927','1929','1932'], at:()=>W.spectacular ? [W.spectacular] : [], when:()=>W.night>.4 ? 1 : 0, every:[2,2], R:330, lv:.05, go:(d,t,l,p)=>noiFlasher(actx,d,A.nb,t,l,p)},
    {id:'tackle', of:'the boats in the basin', at:()=>W.marina ? [W.marina] : [], when:()=>.4+wind(), every:[1.5,4], R:900, lv:.05, go:(d,t,l,p)=>noiHalyard(actx,d,t,l,p,WX.wind)} ];
  // The church bells strike the hour, by the game's own clock, from the steeple nearest the ear.
  const STRIKE={id:'strike', of:'the church steeples', at:()=>W.steeples, R:3600, lv:.055};
  // What goes on without a stop: crickets in the yards on a warm night; the banner plane; the rum runner; jet skis; rain on canvas.
  const LOOPS=[
    {id:'siren', of:'the fire engine on Pacific Avenue', eras:['1927','1929','1932'], at:()=>W.fire && W.fire.on ? [W.fire.at] : [], R:3400, lv:.1, soft:1.3, buf:'siren', rate:()=>1, hz:5200, hp:160, dop:1},
    {id:'crickets', of:'the yards and the salt hay', lv:.05, at:r=>{ const z=Math.min(r.z,-420); return warm() && !TODAY() && dry() && W.night>.45 ? [[r.x,MAP.TOWN_Y,z]] : []; }, R:900, buf:'cricket', rate:()=>1, hp:2500},
    {id:'plane', of:'the banner plane', at:()=>W.planeAt && W.plane && W.plane.g.visible!==false ? [W.planeAt] : [], R:2200, lv:.075, soft:.35, buf:'motor', rate:()=>old() ? 2.7 : 3.4, hz:900},
    {id:'runner', of:'the rum runner', eras:['1927','1929','1932'], at:()=>W.rum && W.rum.g.visible ? [[W.rum.g.position.x,8,W.rum.g.position.z]] : [], R:1300, lv:.1, soft:.5, buf:'motor', rate:()=>1.7, hz:420},
    {id:'jetski', of:'the jet skis', eras:['1987'], at:()=>W.night<.5 && W.jets ? W.jets.filter(j=>j.px!=null).map(j=>[j.px,6,j.pz]) : [], R:1000, lv:.07, soft:.6, buf:'motor', rate:()=>4.1, hz:1500},
    {id:'canvas', of:'the umbrellas and tents in the rain', at:()=>WX.rain>.12 && !OFFS() ? W.umbrellas : [], R:170, lv:.16, buf:'noise', rate:()=>.7, hz:620, hp:180},
    {id:'fountain', of:'the Fountain of Light', at:()=>W.fountain ? [W.fountain] : [], R:520, lv:.1, buf:'noise', rate:()=>1, hz:5200, hp:900} ];
  // How strong a thing is at a distance. What carries for miles (a bell, a whistle, a train) falls off slowly; far ones are dull.
  const noiFall=(d,R)=>Math.pow(120/(Math.max(0,d)+120),.62)*(1-sm(R*.7,R,d));
  const panAt=(dx,dy,dz,d)=>{ const e=camera.matrixWorld.elements; return clamp((dx*e[0]+dy*e[1]+dz*e[2])/Math.max(65,d),-.8,.8); };
  function init(){ if(A || !W.au) return; try{ const mk=(x,sr)=>{ const b=actx.createBuffer(1,x.length,sr); b.copyToChannel(x,0); return b; };
      A={nb:W.au.nb, bus:actx.createGain(), wet:0, buf:{noise:W.au.nb, motor:mk(airMotorOf(24000,'old',31),24000), cricket:mk(noiCrickets(24000,5,5),24000), siren:mk(noiSiren(16000),16000)}}; A.bus.connect(W.au.out); acPlace.send(A.bus); }catch(e){ console.warn('acw noise',e); A=null; } }
  function nearest(list,r,R){ let b=null, bd=R; for(const p of list||[]){ const d=Math.hypot(p[0]-r.x,p[1]-r.y,p[2]-r.z); if(d<bd){ bd=d; b=p; } } return b && [b,bd]; }
  function shut(L){ if(!L.on) return; const o=L.on; L.on=null; try{ o.g.gain.setTargetAtTime(0,actx.currentTime,.1); o.s.stop(actx.currentTime+.6); }catch(_){} setTimeout(()=>{ try{ o.p.disconnect(); }catch(_){} },900); }
  function loop(L,r,t,quiet){ const hit=!quiet && (!L.eras || L.eras.includes(W.era)) ? nearest(L.at(r),r,L.R) : null;
    if(!hit){ if(L.on){ L.on.g.gain.setTargetAtTime(0,t,.3); if((L.idle=(L.idle||0)+.25)>2) shut(L); } return; } L.idle=0;
    const [p,d]=hit, dx=p[0]-r.x, dy=p[1]-r.y, dz=p[2]-r.z;
    if(!L.on){ const s=actx.createBufferSource(), f=actx.createBiquadFilter(), h=actx.createBiquadFilter(), g=actx.createGain(), pn=actx.createStereoPanner ? actx.createStereoPanner() : actx.createGain(); s.buffer=A.buf[L.buf]; s.loop=true; f.type='lowpass'; f.frequency.value=L.hz||9000; h.type='highpass'; h.frequency.value=L.hp||40; g.gain.value=0; s.connect(f); f.connect(h); h.connect(g); g.connect(pn); pn.connect(A.bus); s.start(t,Math.random()*Math.max(.01,s.buffer.duration-.1)); L.on={s,f,g,p:pn}; L.d=d; stat[L.id]=(stat[L.id]||0)+1; }
    // (coming toward the ear a motor sounds a little higher than going away)
    const v=clamp((L.d-d)/.25,-160,160); L.d=d; L.on.s.playbackRate.setTargetAtTime(L.rate()*(L.buf==='motor' || L.dop ? 1+v/2600 : 1),t,.25);
    L.on.g.gain.setTargetAtTime(L.lv*noiFall(d,L.R),t,.25); L.on.f.frequency.setTargetAtTime(Math.min(L.hz||9000,500+(L.hz||9000)*Math.pow(clamp(1-d/L.R,0,1),L.soft||1)),t,.25); if(L.on.p.pan) L.on.p.pan.setTargetAtTime(panAt(dx,dy,dz,d),t,.2); }
  function tick(dt){ if(!W.au || !actx || !W.built) return; init(); if(!A) return; const t=actx.currentTime; acPlace.tick(t);
    if(era!==W.era){ era=W.era; T_=MAKERS.map(()=>R1(.5,6)); for(const L of LOOPS) shut(L); lastHour=null; }
    // (the boards drip for a while after the rain has gone)
    A.wet+=((WX.rain>.15 ? 1 : 0)-A.wet)*Math.min(1,dt/(WX.rain>.15 ? 4 : 50));
    acc+=dt; if(acc<.25) return; const step=acc; acc=0;
    const r=acEar.ok ? acEar : me().r, h=W.hour||12, quiet=!!(IN.room || IN.ph || GATE.ph || acSpeech.mode==null);
    A.bus.gain.setTargetAtTime(quiet ? 0 : NOI_UP*(.45+.55*acSpeech.duck),t,.2);
    for(const L of LOOPS) loop(L,r,t,quiet);
    const hr=Math.floor(h); if(lastHour!==null && hr!==lastHour && !quiet && h>=6 && h<21.3 && h-hr<.2){ const hit=nearest(STRIKE.at(),r,STRIKE.R); if(hit){ const [p,d]=hit; noiBell(actx,A.bus,t+.1,(hr+11)%12+1,old() ? 262 : 277,STRIKE.lv*noiFall(d,STRIKE.R),panAt(p[0]-r.x,p[1]-r.y,p[2]-r.z,d),500+2800*Math.pow(clamp(1-d/STRIKE.R,0,1),1.6)); stat.strike=(stat.strike||0)+1; } } lastHour=hr;
    if(quiet) return; crowded=Math.max(0,crowded-.5*step);
    for(let i=0;i<MAKERS.length;i++){ const m=MAKERS[i]; if((T_[i]-=step)>0) continue; const rate=!m.eras || m.eras.includes(W.era) ? m.when(h) : 0;
      if(rate<=.02){ T_[i]=R1(2,4); continue; }
      // (never a rattle of everything at once: two of these in a breath at most, and the next waits its turn)
      if(crowded>1.1){ T_[i]=R1(.4,1.2); continue; }
      const hit=nearest(m.at(r),r,m.R); if(!hit){ T_[i]=R1(1.5,3); continue; }
      const [p,d]=hit, lv=m.lv*(m.far ? noiFall(d,m.R) : airGain(d*.62)*(1-sm(m.R*.7,m.R,d))); T_[i]=R1(m.every[0],m.every[1])/Math.min(1,rate);
      if(lv<.0012) continue; m.go(A.bus,t+.03+.1*Math.random(),lv,panAt(p[0]-r.x,p[1]-r.y,p[2]-r.z,d),700+4500*Math.pow(clamp(1-d/m.R,0,1),2)); stat[m.id]=(stat[m.id]||0)+1; crowded+=m.thin||.6; } }
  // inside the arcade: the machines all round, and its tune, both stepping back while anybody talks
  let ark=null; const arkOff=()=>{ if(!ark) return; const a=ark; ark=null; try{ a.g.gain.setTargetAtTime(0,actx.currentTime,.12); setTimeout(()=>{ try{ if(a.s) a.s.stop(); a.g.disconnect(); }catch(_){} },700); }catch(_){} };
  function arcade(R,dt,what){ if(!W.au || !actx || acSpeech.mode==null) return; init(); if(!A) return; const t=actx.currentTime;
    if(!ark){ ark={g:actx.createGain(), m:actx.createGain(), s:null, in:.1, idle:0}; ark.g.gain.value=1; ark.m.gain.value=0; ark.m.connect(ark.g); ark.g.connect(W.au.out); ark.chk=setInterval(()=>{ const a=ark; if(!a || IN.room!==R){ clearInterval(a && a.chk); arkOff(); } },300); }
    ark.g.gain.setTargetAtTime(acSpeech.duck<.99 ? .34 : 1,t,.18);
    if(!ark.s){ const p=old() ? 'arcade27' : 'arcade87', b=acMusic.need(p); if(b){ const s=ark.s=actx.createBufferSource(); s.buffer=b; s.loop=true; s.loopStart=.5; s.loopEnd=.5+acMusic.length(p); s.connect(ark.m); s.start(t+.05,.5); } }
    ark.m.gain.setTargetAtTime((typeof musicOn==='undefined' || musicOn) ? (TODAY() ? .1 : .2) : 0,t,.3);
    if(what){ noiFloor(actx,ark.g,A.nb,t+.02,.13,0,W.era,old() ? (what==='tilt' ? 'gong' : 'reel') : what); ark.in=1.6; return; }
    if((ark.in-=dt)>0) return; ark.in=(TODAY() ? 1.1 : old() ? .5 : .24)*(.4+1.3*Math.random()); const near=.25+.75*Math.random(); noiFloor(actx,ark.g,A.nb,t+.02,.1*near,(Math.random()-.5)*1.5,W.era); }
  function stop(){ arkOff(); for(const L of LOOPS){ if(L.on) try{ L.on.s.stop(); }catch(_){} L.on=null; } try{ A && A.bus.disconnect(); }catch(_){} A=null; era=''; acPlace.stop(); }
  return {tick, stop, arcade, MAKERS, LOOPS, STRIKE, fall:noiFall, get status(){ return Object.assign({place:acPlace.status, going:LOOPS.filter(L=>L.on).map(L=>L.id)}, stat); }};
})();
