// The air between a sound and the ear, and the sounds of the place that are not
// voices. One law for every voice: far off it is quiet, dull and part of the
// murmur; close by it is clear. The plain functions at the top are also run by
// check-air.mjs and by the listening sheet, so they take everything they need.

// d is the distance in the game's units (a grown person stands about 40 tall).
function airGain(d){ return Math.pow(Math.min(1,90/(Math.max(0,d)+40)),1.25)*Math.max(0,Math.min(1,(820-d)/160)); }
// The highest pitch that still arrives. Speech needs about 3,000 Hz to be made
// out; below 1,000 only its tune is left.
function airCutoff(d){ const c=Math.max(0,Math.min(1,1-(d-60)/440)); return 650*Math.pow(16000/650,Math.pow(c,1.5)); }
// Where the ear is. It rests where the middle of the picture rests: on the line of
// sight from the lens, at the first ground or roof that line meets beyond the
// bird, lifted to the height of a head; and never more than `reach` past the
// bird, where it hangs in the air instead. (px,py,pz) is the lens, (dx,dy,dz)
// the way it looks, t0 how far along that line the bird is, ground(x,z) the
// height of the ground. Returns [x, y, z, how far past the bird, landed].
function airEar(px,py,pz,dx,dy,dz,t0,reach,ground,head){
 const over=t=>py+dy*t-ground(px+dx*t,pz+dz*t), end=t0+Math.max(0,reach);
 let a=t0, b=t0, step=14, hit=over(t0)<=0;
 while(!hit && b<end){ a=b; b=Math.min(end,b+step); step=Math.min(70,step*1.2); hit=over(b)<=0; }
 if(hit && b>a) for(let i=0;i<6;i++){ const m=(a+b)/2; if(over(m)<=0) b=m; else a=m; }
 const x=px+dx*b, z=pz+dz*b;
 return [x, hit ? ground(x,z)+(head==null?34:head) : py+dy*b, z, b-t0, hit];
}
// The three bands round the ear, as shares of one voice that always add up to
// one. Near: a voice of its own, with its words. Middle: one of a handful
// whose words run together. Far: part of the crowd.
function airBands(d){
 const m=Math.max(0,Math.min(1,(d-170)/90)), f=Math.max(0,Math.min(1,(d-420)/140));
 return [1-m, m*(1-f), m*f];
}
// How strong a bed of voices is, from the summed strength of everyone in it:
// it grows with the crowd and levels off, so a thousand are not ten times a hundred.
// The wind's sound at a moment: [loudness, the pitch of its rush]. Below a light breeze it is not heard; above, it comes in gusts.
function airWind(wind,t){
 const w=Math.max(0,wind-.55), gust=.6+.25*Math.sin(t*.41)+.15*Math.sin(t*.97+1.3);
 return [Math.min(.3,.16*w*w*gust+.012*w), 300+240*w*gust];
}
// The rush of the air past a bird that is going fast: [loudness, the pitch of its rush]. Nothing at a cruise or a fast glide;
// it comes up through a stoop and is at its most at the bottom of a long one. It rides the wind's own sound.
function airRush(v,vy){
 const k=Math.min(1,Math.max(0,(Math.hypot(v,vy)-270)/250));
 return [.28*k*k, 420+680*k];
}
function airBed(power,top){ const m=Math.sqrt(Math.max(0,power)); return top*m/(1+.4*m); }
// A small repeatable source of chance, so a sheet or a check can be made twice alike.
function airChance(seed){ let s=(seed*2654435761>>>0)||1; return ()=>((s=Math.imul(s^(s>>>15),2246822519)^Math.imul(s^(s>>>13),3266489917),(s>>>0)/4294967296)); }
// The murmur of a crowd, made of the game's own recorded lines: each take laid
// in several times at its own speed, place and loudness until no one voice can
// be followed. Returns the two sides of a loop that closes on itself.
function airBabbleVoice(L,R,x,sr,chance){
 const n=L.length, rate=.84+.34*chance(), at=Math.floor(chance()*n), side=chance(), far=.35+.65*chance();
 const gl=far*Math.cos(side*Math.PI/2), gr=far*Math.sin(side*Math.PI/2), len=Math.floor((x.length-1)/rate);
 // A one-pole filter dulls the farther voices before they are added.
 const k=1-Math.exp(-2*Math.PI*(700+2600*far*far)/sr); let y=0;
 for(let i=0;i<len;i++){
  const f=i*rate, j=Math.floor(f), s=x[j]+(x[j+1]-x[j])*(f-j), w=Math.min(1,i/240,(len-1-i)/240);
  y+=k*(s*w-y);
  const o=(at+i)%n; L[o]+=y*gl; R[o]+=y*gr;
 }
}
function airBabbleLevel(L,R){
 let e=0; const n=L.length; for(let i=0;i<n;i++) e+=L[i]*L[i]+R[i]*R[i];
 const g=.1/Math.sqrt(e/(2*n)+1e-9);
 for(let i=0;i<n;i++){ L[i]*=g; R[i]*=g; }
}
function airBabble(takes,sr,seconds,voices,seed){
 const n=Math.round(sr*seconds), L=new Float32Array(n), R=new Float32Array(n), chance=airChance(seed||1);
 if(!takes.length) return [L,R];
 for(let v=0;v<voices;v++) airBabbleVoice(L,R,takes[v%takes.length],sr,chance);
 airBabbleLevel(L,R);
 return [L,R];
}
// When the waves come in over a stretch of time: every 6 to 11 seconds, each
// with a size and a place along the beach.
function airWaves(t0,t1,seed){
 const chance=airChance(seed||7), out=[]; let t=chance()*6;
 while(t<t1){ const w={t,size:.45+.55*chance(),side:2*chance()-1}; if(t>=t0) out.push(w); t+=6+5*chance(); }
 return out;
}
// A gull's call as notes: [start, length, pitch at the start, at the peak, at the end, loudness].
// 0 the long "kee-ow", 1 the laughing run that speeds up and falls, 2 a short mew.
function airGull(kind,seed){
 const chance=airChance(seed||3), base=760+240*chance(), notes=[];
 if(kind===1){ let t=0; const n=5+Math.floor(4*chance()); for(let i=0;i<n;i++){ const u=i/n, len=.19-.07*u; notes.push([t,len,base*(1.02-.06*u),base*(1.42-.14*u),base*(.96-.1*u),.6+.4*(1-u)]); t+=len+.05+.05*(1-u); } }
 else if(kind===2) notes.push([0,.34+.2*chance(),base*.9,base*1.22,base*1.05,.7]);
 else { let t=0; const n=1+Math.floor(3*chance()); for(let i=0;i<n;i++){ const len=.42+.3*chance(); notes.push([t,len,base*.95,base*1.5,base*.78,1-.18*i]); t+=len+.12+.1*chance(); } }
 return notes;
}
// One turn of a motor as samples, to be looped. A 1920s four-cylinder at a
// walking pace fires unevenly, about twenty times a second, each a pop and a
// thump: "putt-putt". Later motors are a smooth hum with a hiss of tyres.
function airMotor(sr,old,seed){
 const chance=airChance(seed||11), n=Math.round(sr*(old?1.6:2)), x=new Float32Array(n);
 if(old){
  const fire=21, step=sr/fire; let k=0;
  for(let at=0;at<n-1;at+=step*(1+.06*(chance()-.5)),k++){
   const a=(k%4===0?1:.62+.25*chance()), i0=Math.floor(at);
   let lp=0; for(let i=0;i<step*1.6;i++){ const o=(i0+i)%n, t=i/sr;
    lp+=.18*((chance()*2-1)-lp);
    x[o]+=a*(lp*1.9*Math.exp(-t/.011)+.8*Math.sin(2*Math.PI*92*t)*Math.exp(-t/.026)+.25*Math.sin(2*Math.PI*310*t)*Math.exp(-t/.008)); }
  }
 } else {
  let lp=0, lp2=0; const c=1-Math.exp(-2*Math.PI*240/sr), c2=1-Math.exp(-2*Math.PI*60/sr);
  for(let i=0;i<n;i++){ const t=i/sr, w=chance()*2-1; lp+=c*(w-lp); lp2+=c2*(lp-lp2);
   x[i]=1.6*(lp-lp2)+.22*Math.sin(2*Math.PI*74*t)+.12*Math.sin(2*Math.PI*148*t+1)+.05*Math.sin(2*Math.PI*37*t); }
  // Close the loop: fade the last tenth of a second into the first.
  const f=Math.round(sr*.1); for(let i=0;i<f;i++){ const u=i/f; x[i]=x[i]*u+x[n-f+i]*(1-u); }
  return x.subarray(0,n-f);
 }
 return x;
}

// ---- sounds made on the spot. ctx and dest are given, so the same code plays
// in the game and renders for the listening sheet. noise is a few seconds of hiss.
function airBurst(ctx,dest,noise,t,kind,hz,q,peak,rise,fall,pan){
 const s=ctx.createBufferSource(); s.buffer=noise; s.loop=true;
 const f=ctx.createBiquadFilter(); f.type=kind; f.frequency.value=hz; f.Q.value=q;
 const g=ctx.createGain(); g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(peak,t+rise); g.gain.setTargetAtTime(0,t+rise,fall/3);
 s.connect(f); f.connect(g);
 if(pan!=null && ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan; g.connect(p); p.connect(dest); } else g.connect(dest);
 s.start(t,Math.random()*(noise.duration-.1)); s.stop(t+rise+fall*2.2);
 return g;
}
// One breath of somebody out of breath, in or out. half: how long it takes
function airPant(w){ return .11*Math.max(0,Math.min(1,(w-.3)/.5)); }
function airBreath(ctx,dest,noise,t,up,level,half,pan){
 airBurst(ctx,dest,noise,t,'bandpass',up?1900:1150,.9,level*(up?.8:1),half*(up?.55:.3),half*(up?.4:.75),pan);
 airBurst(ctx,dest,noise,t,'bandpass',up?3600:2300,1.2,level*.35,half*(up?.6:.25),half*(up?.35:.5),pan);
}
// A wave: the swell gathers, breaks, and the foam hisses back down the sand.
// (the bigger it is the longer it gathers and the lower it lands: past about six feet it shakes the boards)
function airWave(ctx,dest,noise,t,size,side){
 if(size>.8){ const k=size-.8; airBurst(ctx,dest,noise,t+2.05,'lowpass',95,.8,1.5*k,.05,1.1+k,side*.2); airBurst(ctx,dest,noise,t+2.6,'bandpass',420,.5,.4*k,.5,3+2*k,side*.5); }
 airBurst(ctx,dest,noise,t,'lowpass',210,.6,.5*size,2.4,3.2,side*.3);
 airBurst(ctx,dest,noise,t+2.1,'bandpass',760,.55,.34*size,.32,1.7,side*.45);
 airBurst(ctx,dest,noise,t+2.5,'highpass',2900,.5,.085*size,.7,3.6,side*.6);
}
function airCry(ctx,dest,t,notes,level,pan,dull){
 const out=ctx.createGain(); out.gain.value=level;
 const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=dull||9000;
 for(const [hz,q,g] of [[1900,3.2,1],[3100,4,.6]]){ const f=ctx.createBiquadFilter(); f.type='bandpass'; f.frequency.value=hz; f.Q.value=q; const fg=ctx.createGain(); fg.gain.value=g; out.connect(f); f.connect(fg); fg.connect(lp); }
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; lp.connect(p); p.connect(dest); } else lp.connect(dest);
 let end=t;
 for(const [at,len,f0,f1,f2,loud] of notes){
  const o=ctx.createOscillator(), g=ctx.createGain(), a=t+at; o.type='sawtooth';
  o.frequency.setValueAtTime(f0,a); o.frequency.linearRampToValueAtTime(f1,a+len*.28); o.frequency.exponentialRampToValueAtTime(f2,a+len);
  g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(loud,a+len*.15); g.gain.setTargetAtTime(0,a+len*.55,len*.16);
  // The rasp in a gull's throat.
  const r=ctx.createOscillator(), rg=ctx.createGain(); r.frequency.value=58+20*Math.random(); rg.gain.value=.35*loud; r.connect(rg); rg.connect(g.gain);
  o.connect(g); g.connect(out); o.start(a); o.stop(a+len+.3); r.start(a); r.stop(a+len+.3); end=Math.max(end,a+len+.3);
 }
 return end;
}
// A footfall on the boards: the plank's knock, the weight behind it and, for a
// leather heel, the click.
function airStep(ctx,dest,noise,t,level,pan,hard,dull){
 const o=ctx.createOscillator(), g=ctx.createGain(), hz=150+90*Math.random();
 o.frequency.setValueAtTime(hz*1.25,t); o.frequency.exponentialRampToValueAtTime(hz,t+.03);
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.004); g.gain.setTargetAtTime(0,t+.01,.022);
 const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=dull||6000;
 o.connect(g); g.connect(lp);
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; lp.connect(p); p.connect(dest); } else lp.connect(dest);
 o.start(t); o.stop(t+.2);
 airBurst(ctx,lp,noise,t,'lowpass',300,.7,level*.9,.004,.05);
 if(hard) airBurst(ctx,lp,noise,t+.012,'bandpass',2300,2.5,level*hard*.5,.002,.016);
}
// The klaxon of a 1920s motor car: the note winds up, holds with a buzz and falls. "Ah-OO-gah."
function airKlaxon(ctx,dest,t,level,pan){
 const o=ctx.createOscillator(), g=ctx.createGain(), b=ctx.createOscillator(), bg=ctx.createGain(), f=ctx.createBiquadFilter();
 o.type='sawtooth'; o.frequency.setValueAtTime(150,t); o.frequency.exponentialRampToValueAtTime(430,t+.3); o.frequency.setValueAtTime(430,t+.56); o.frequency.exponentialRampToValueAtTime(210,t+.9);
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.05); g.gain.setValueAtTime(level,t+.72); g.gain.linearRampToValueAtTime(0,t+.95);
 b.type='square'; b.frequency.value=47; bg.gain.value=.4*level; b.connect(bg); bg.connect(g.gain);
 f.type='bandpass'; f.frequency.value=1050; f.Q.value=.9; o.connect(g); g.connect(f);
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; f.connect(p); p.connect(dest); } else f.connect(dest);
 o.start(t); o.stop(t+1); b.start(t); b.stop(t+1);
}
// The foghorn out past the inlet: one long low note that drops to a grunt at the end, heard only in fog.
function airFoghorn(ctx,dest,t,level,pan){
 const o=ctx.createOscillator(), g=ctx.createGain(), f=ctx.createBiquadFilter();
 o.type='sawtooth'; o.frequency.setValueAtTime(174,t); o.frequency.setValueAtTime(174,t+1.9); o.frequency.exponentialRampToValueAtTime(87,t+2.05);
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.25); g.gain.setValueAtTime(level,t+2.1); g.gain.linearRampToValueAtTime(0,t+2.6);
 f.type='lowpass'; f.frequency.value=420; f.Q.value=.6; o.connect(g); g.connect(f);
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; f.connect(p); p.connect(dest); } else f.connect(dest);
 o.start(t); o.stop(t+2.7);
}
// A later car's horn: two notes at once, short.
function airHorn(ctx,dest,t,level,pan){
 const g=ctx.createGain(), f=ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=2600;
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.015); g.gain.setValueAtTime(level,t+.33); g.gain.linearRampToValueAtTime(0,t+.4);
 for(const hz of [415,494]){ const o=ctx.createOscillator(); o.type='square'; o.frequency.value=hz; o.connect(g); o.start(t); o.stop(t+.45); }
 g.connect(f);
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; f.connect(p); p.connect(dest); } else f.connect(dest);
}
// Coins and bells through a casino's open doors.
function airSlots(ctx,dest,t,level,pan){
 const lp=ctx.createBiquadFilter(); lp.type='lowpass'; lp.frequency.value=2400; const base=[1047,1175,1319,1568][Math.floor(Math.random()*4)];
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; lp.connect(p); p.connect(dest); } else lp.connect(dest);
 const n=4+Math.floor(Math.random()*7);
 for(let i=0;i<n;i++){ const o=ctx.createOscillator(), g=ctx.createGain(), a=t+i*.075; o.type='triangle'; o.frequency.value=base*[1,1.26,1.5,2][i%4];
  g.gain.setValueAtTime(0,a); g.gain.linearRampToValueAtTime(level,a+.004); g.gain.setTargetAtTime(0,a+.01,.035); o.connect(g); g.connect(lp); o.start(a); o.stop(a+.3); }
}

// ---- the later motors, by year (looped like airMotor) ----
// 1987: an eight-cylinder rolling at a walking pace, about 38 firings a second
// grouped unevenly in pairs, so it burbles and lopes, low and round. Today: hardly
// a motor at all: tyres hissing on the road, a faint electric whine over them.
function airMotorOf(sr,kind,seed){
 if(kind==='old' || kind==='new') return airMotor(sr,kind==='old',seed);
 const chance=airChance(seed||13);
 if(kind==='v8'){
  const fire=38, cyc=8/fire, cycles=Math.round(2/cyc), n=Math.round(sr*cyc*cycles), x=new Float32Array(n);
  const gap=[1.18,.82,1.1,.9,1.2,.8,1.06,.94];   // (the lope: each pair of firings a little uneven, the same every turn)
  let at=0;
  for(let c=0;c<cycles;c++) for(let k=0;k<8;k++){
   const a=(k===0||k===4 ? 1 : .7+.12*chance()), i0=Math.floor(at), len=Math.round(sr*.05); let lp=0;
   for(let i=0;i<len;i++){ const o=(i0+i)%n, t=i/sr; lp+=.08*((chance()*2-1)-lp);
    x[o]+=a*(.55*Math.sin(2*Math.PI*58*t)*Math.exp(-t/.022)+lp*1.1*Math.exp(-t/.006)+.18*Math.sin(2*Math.PI*176*t)*Math.exp(-t/.01)); }
   at+=sr*cyc/8*gap[k];
  }
  return x;
 }
 // 'ev': the tyres' hiss rolling a little in strength, the whine of the drive, and a low hum under them
 const n=Math.round(sr*2), x=new Float32Array(n); let lp=0, lp2=0; const c=1-Math.exp(-2*Math.PI*1400/sr), c2=1-Math.exp(-2*Math.PI*300/sr);
 for(let i=0;i<n;i++){ const t=i/sr, w=chance()*2-1; lp+=c*(w-lp); lp2+=c2*(lp-lp2);
  x[i]=.55*(lp-lp2)*(1+.25*Math.sin(2*Math.PI*t))+.035*Math.sin(2*Math.PI*520*t)+.02*Math.sin(2*Math.PI*1040*t)+.06*Math.sin(2*Math.PI*49.5*t); }
 const f=Math.round(sr*.1); for(let i=0;i<f;i++){ const u=i/f; x[i]=x[i]*u+x[n-f+i]*(1-u); }
 return x.subarray(0,n-f);
}

// ---- a voice on the radio that is not words: an announcer's patter ----
// Syllables of a man's voice, five or six a second (seven when the play is hot),
// in runs of one to three seconds with breaths between, the pitch falling across
// each run and lifting with the excitement. Through a radio and a window it is the
// sound of a ballgame or the news without a word to be made out. heat: 0 calm to 1.
function airPatter(sr,seconds,seed,heat){
 const chance=airChance(seed||17), n=Math.round(sr*seconds), x=new Float32Array(n), h=Math.max(0,Math.min(1,heat||0));
 const V=[[730,1090],[270,2290],[300,870],[530,1840],[570,840],[660,1720],[440,1020]];
 // two-pole resonators, one for each formant
 const res=(f,bw)=>{ const r=Math.exp(-Math.PI*bw/sr), th=2*Math.PI*f/sr; return [2*r*Math.cos(th),-r*r,(1-r)*1.6]; };
 let i=Math.round(sr*(.05+.2*chance())), ph=0;
 const st=[0,0,0,0,0,0];
 while(i<n){
  const run=sr*(1+2*chance())*(1-.3*h), end=Math.min(n,i+run), f0a=(118+30*h)*(1+.08*chance()), rate=(5+1.1*chance()+1.6*h);
  for(let s=i;s<end;){
   const syl=Math.round(sr/rate*(.75+.5*chance())), v=V[Math.floor(chance()*V.length)], cons=chance()<.55, A=[res(v[0],90),res(v[1],120),res(2500,200)];
   for(let k=0;k<syl && s+k<n;k++){
    const t=k/sr, u=(s+k-i)/run, f0=f0a*(1.06-.16*u)*(1+.05*Math.sin(2*Math.PI*3*t)), env=Math.min(1,t/.015)*Math.min(1,(syl-k)/sr/.04);
    ph+=f0/sr; if(ph>=1) ph-=1; const src=(ph<.12 ? 1-ph/.12 : 0)-.12;   // (a glottal pulse: a short push, then quiet)
    let y=0;
    for(let j=0;j<3;j++){ const [a1,a2,g]=A[j], v0=g*src+a1*st[2*j]+a2*st[2*j+1]; st[2*j+1]=st[2*j]; st[2*j]=v0; y+=v0*(j===0?1:j===1?.7:.25); }
    if(cons && t<.035) y+=(chance()*2-1)*.35*(1-t/.035);   // (the consonant before the vowel)
    x[s+k]+=y*env*(.8+.4*h);
   }
   s+=syl;
  }
  i=Math.round(end+sr*(.18+.5*chance())*(1-.5*h));
 }
 let pk=0; for(let k=0;k<n;k++) pk=Math.max(pk,Math.abs(x[k])); if(pk>0) for(let k=0;k<n;k++) x[k]*=.8/pk;
 return x;
}
// The crack of the bat as the radio carries it: a sharp tick and a short wooden knock.
function airCrack(ctx,dest,noise,t,level,pan){
 airBurst(ctx,dest,noise,t,'highpass',2600,.7,level,.001,.012,pan);
 const o=ctx.createOscillator(), g=ctx.createGain(); o.type='triangle'; o.frequency.setValueAtTime(1180,t); o.frequency.exponentialRampToValueAtTime(820,t+.05);
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(.7*level,t+.002); g.gain.setTargetAtTime(0,t+.004,.018); o.connect(g);
 if(pan!=null && ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan; g.connect(p); p.connect(dest); } else g.connect(dest);
 o.start(t); o.stop(t+.25);
}
// Steel: a beam set down on beams, ringing a moment (its partials not in tune with one another).
function airClang(ctx,dest,t,level,pan){
 const g=ctx.createGain(); g.gain.value=1;
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; g.connect(p); p.connect(dest); } else g.connect(dest);
 for(const [hz,a,d] of [[410,1,.5],[1133,.6,.35],[2011,.35,.2],[2870,.2,.12]]){ const o=ctx.createOscillator(), e=ctx.createGain(); o.frequency.value=hz*(.97+.06*Math.random());
  e.gain.setValueAtTime(0,t); e.gain.linearRampToValueAtTime(level*a,t+.003); e.gain.setTargetAtTime(0,t+.005,d); o.connect(e); e.connect(g); o.start(t); o.stop(t+d*5); }
}
// A riveter at work on a steel frame: a rattle of blows, fifteen or so a second, for a second or three.
function airRivet(ctx,dest,noise,t,level,pan,dur){
 const n=Math.round(Math.max(.4,Math.min(3,dur||1.5))*15);
 for(let i=0;i<n;i++) airBurst(ctx,dest,noise,t+i/15*(1+.04*(Math.random()-.5)),'bandpass',2400+500*Math.random(),3,level*(.75+.25*Math.random()),.001,.03,pan);
}
// A car stereo heard from outside the car: the kick drum and the bass under it, and little else (the doors take the top).
function airThump(ctx,dest,t,level,pan){
 const o=ctx.createOscillator(), g=ctx.createGain(); o.frequency.setValueAtTime(110,t); o.frequency.exponentialRampToValueAtTime(48,t+.09);
 g.gain.setValueAtTime(0,t); g.gain.linearRampToValueAtTime(level,t+.006); g.gain.setTargetAtTime(0,t+.03,.07); o.connect(g);
 const b=ctx.createOscillator(), bg=ctx.createGain(); b.type='triangle'; b.frequency.value=[55,55,65.4,49][Math.floor(Math.random()*4)];
 bg.gain.setValueAtTime(0,t+.3); bg.gain.linearRampToValueAtTime(.5*level,t+.32); bg.gain.setTargetAtTime(0,t+.45,.05); b.connect(bg);
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; g.connect(p); bg.connect(p); p.connect(dest); } else { g.connect(dest); bg.connect(dest); }
 o.start(t); o.stop(t+.4); b.start(t+.3); b.stop(t+.7);
}
// A tram's warning: two soft notes, a rising pair, now and then as it rolls among the strollers.
function airTramChime(ctx,dest,t,level,pan,now){
 const g=ctx.createGain(); g.gain.value=level;
 if(ctx.createStereoPanner){ const p=ctx.createStereoPanner(); p.pan.value=pan||0; g.connect(p); p.connect(dest); } else g.connect(dest);
 const notes=now ? [[0,880],[.22,1175]] : [[0,660],[.3,660]];   // (today a chime; in 1987 the motor tram's horn-like beep, twice)
 for(const [at,hz] of notes){ const o=ctx.createOscillator(), e=ctx.createGain(); o.type=now?'sine':'square'; o.frequency.value=hz;
  e.gain.setValueAtTime(0,t+at); e.gain.linearRampToValueAtTime(now?1:.35,t+at+.01); e.gain.setTargetAtTime(0,t+at+(now?.06:.16),now?.12:.03); o.connect(e); e.connect(g); o.start(t+at); o.stop(t+at+.7); }
}

// ---- the game's own ear ----
const acAir=(()=>{
  let A=null, built=0, poolN=0, fetching=false, lastFetch=-9, era='', hearAt=0, M=0, serial=0;
  const pool=new Map(), heard=[], p={}, counts={waves:0,gulls:0,steps:0,horns:0,overheard:0,said:0,slots:0};
  const blank=()=>({power:0,near:0,mid:0,far:0,mx:0,mz:0,fx:0,fz:0,walk:[],talk:[]});
  const scan={cells:[],ci:0,k:0,acc:blank(),out:blank()};
  let Mm=0, Mf=0;
  const pan=(dx,dy,dz,d)=>{ const e=camera.matrixWorld.elements; return clamp((dx*e[0]+dy*e[1]+dz*e[2])/Math.max(65,d),-.8,.8); };
  const chain=(...nodes)=>{ for(let i=0;i<nodes.length-1;i++) nodes[i].connect(nodes[i+1]); return nodes[0]; };
  const low=(hz)=>{ const f=actx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=hz; f.Q.value=.5; return f; };
  const gain=(v)=>{ const g=actx.createGain(); g.gain.value=v; return g; };
  const panner=()=>actx.createStereoPanner ? actx.createStereoPanner() : gain(1);
  function init(){
    const au=W.au; if(!au || A) return;
    try{
      A={noise:au.nb,engines:[]};
      A.bus=gain(0); A.bus.connect(au.out); A.echo=gain(.6); A.bus.connect(A.echo); acPlace.send(A.echo);
      A.seaLP=low(2000); A.sea=gain(0); A.seaPan=panner(); chain(A.sea,A.seaLP,A.seaPan,A.bus);
      A.murLP=low(1000); A.mur=gain(0); A.murPan=panner(); chain(A.murLP,A.mur,A.murPan,au.out);     // the far bed: the crowd
      A.midLP=low(1800); A.mid=gain(0); A.midPan=panner(); chain(A.midLP,A.mid,A.midPan,au.out);     // the middle bed: a handful whose words run together
      A.far=gain(1); A.far.connect(acSpeech.way('crowd')); acPlace.send(A.far,true);   // (out by the way of all voices: g_voice.js)
      // the weather's own sounds (g_weather.js): the wind, low and gusting; the rain, a hiss with a patter under it
      const hiss=(kind,hz,q)=>{ const s=actx.createBufferSource(); s.buffer=A.noise; s.loop=true; const f=actx.createBiquadFilter(); f.type=kind; f.frequency.value=hz; f.Q.value=q; const g=gain(0); chain(s,f,g,A.bus); s.start(0,Math.random()*1.5); return {s,f,g}; };
      A.wind=hiss('bandpass',380,.8); A.rain=hiss('highpass',3200,.5); A.pat=hiss('bandpass',900,.4);
      A.motor={};
      // (the motors of each year: a 1920s four putting along, the 1987 eight's burble, today's tyres and whine; the 1987 motor tram the later hum)
      for(const [k,sd] of [['old',11],['new',12],['v8',13],['ev',14]]){ const x=airMotorOf(24000,k,sd), b=actx.createBuffer(1,x.length,24000); b.copyToChannel(x,0); A.motor[k]=b; }
      SURF.brk=0; A.gullT=2; A.stepT=0; A.chairT=0; A.hornT=R1(6,16); A.slotT=3; A.roadT=0;
    }catch(e){ console.warn('acw air',e); A=null; }
  }
  function drop(v){
    const i=heard.indexOf(v); if(i>=0) heard.splice(i,1);
    v.gone=true; try{ v.src?.stop(); (v.pan||v.g)?.disconnect(); }catch(_){}
  }
  function clear(){
    for(const v of [...heard]) drop(v);
    pool.clear(); poolN=0; built=0; fetching=false; lastFetch=-9; scan.cells.length=0; scan.out=blank();
  }
  // thunder: a crack if it is close, and the long roll after it (after: how many seconds behind the flash)
  function thunder(after){ if(!A || !W.au) return; const t=actx.currentTime+Math.max(.1,after), near=clamp(1.4-after*.4,.25,1);
    if(after<1.3) airBurst(actx,A.bus,A.noise,t,'bandpass',1400,.4,.8*near,.02,.5,0);
    airBurst(actx,A.bus,A.noise,t+.05,'lowpass',320,.7,1.5*near,.25,3.4,-.2); airBurst(actx,A.bus,A.noise,t+.3,'bandpass',520,.5,.55*near,.15,2.2,.1); airBurst(actx,A.bus,A.noise,t+.9,'lowpass',180,.7,1.1*near,.6,5,.3); counts.thunder=(counts.thunder||0)+1; }
  function stop(){
    clear(); if(!A) return;
    try{ for(const e of A.engines) e.src.stop(); for(const k of ['wind','rain','pat']) A[k]?.s.stop(); A.murSrc?.stop(); A.midSrc?.stop(); A.bus.disconnect(); A.murPan.disconnect(); A.midPan.disconnect(); A.far.disconnect(); }catch(_){}
    A=null;
  }
  // The words people may be overheard saying belong to the year.
  let words=null;
  function yearWords(){
    const set=new Set(), walk=o=>{ if(typeof o==='string') set.add(o); else if(o && typeof o==='object') for(const v of Object.values(o)) walk(v); };
    walk(W.era==='now'?LINES_NOW:W.era==='1987'?LINES_87:W.era==='1929'?[LINES_29,LINES_29F,LINES_BM]:W.era==='1932'?[LINES_32,LINES]:LINES);
    return set;
  }
  // Who is around: a few dozen people a frame, a full round every half second or so.
  function look(r){
    const S=scan;
    if(!S.cells.length){
      for(let i=-1;i<=1;i++) for(let j=-1;j<=1;j++){ const cx=Math.floor(r.x/400)+i, cz=Math.floor(r.z/400)+j; S.cells.push([cx,cz,attention.around(cx*400+200,cz*400+200)]); }
      S.ci=S.k=0; S.acc=blank();
    }
    const a=S.acc;
    let budget=90;
    while(budget>0 && S.ci<S.cells.length){
      const [cx,cz,list]=S.cells[S.ci];
      if(S.k>=list.length){ S.ci++; S.k=0; continue; }
      const q=list[S.k++]; budget--;
      if(!q.gA) continue;
      pplPos(q,p);
      if(Math.floor(p.x/400)!==cx || Math.floor(p.z/400)!==cz) continue;
      const dx=p.x-r.x, dy=p.y+30-r.y, dz=p.z-r.z, d=Math.hypot(dx,dy,dz);
      if(d>820) continue;
      const g=airGain(d), w=g*g*(q.kind==='kid'||q.kind==='nkid'?.6:1), [bn,bm,bf]=airBands(d);
      a.power+=w; a.near+=w*bn; a.mid+=w*bm; a.far+=w*bf;
      a.mx+=w*(bn+bm)*dx/(d+1); a.mz+=w*(bn+bm)*dz/(d+1); a.fx+=w*bf*dx/(d+1); a.fz+=w*bf*dz/(d+1);
      const walking=q.L>.5 && q.pose<=1;
      if(walking && d<300 && a.walk.length<16) a.walk.push([p.x,p.y,p.z,p.z>=MAP.BW_Z0 && p.z<=MAP.BW_Z1 && p.x>=MAP.BW_X0 && p.x<=MAP.BW_X1]);
      if(d>150 && d<700 && q.speakerId && q.look && mindCan(q) && W.t-(q.heardT||-99)>18) a.talk.push([q,g*(.4+.6*rnd())]);
    }
    if(S.ci>=S.cells.length){
      a.talk.sort((u,v)=>v[1]-u[1]); a.talk.length=Math.min(a.talk.length,8);
      S.out=a; S.cells.length=0;
    }
  }
  // Recordings to make the murmur and the overheard talk from. One small fetch
  // at a time, never while a line that will be read is on its way.
  function gather(t){
    if(fetching || poolN>=26 || acSpeech.busy || t-lastFetch<(poolN<6?1.2:5)) return;
    const who=scan.out.talk.length ? scan.out.talk[Math.floor(rnd()*scan.out.talk.length)][0] : null;
    const mi=who && mindOf(who);
    const bank=mi && !mi.kid ? acCasting.voices[acCasting.actor(who,mi).preset][0] : acCasting.voices[Math.floor(rnd()*acCasting.voices.length)][0];
    const all=acSpeech.lines(bank); if(!all) return;
    words=words||yearWords();
    const have=pool.get(bank)||[], free=all.filter(s=>words.has(s) && !have.some(h=>h.text===s));
    if(!free.length || have.length>=4){ lastFetch=t-3; return; }
    const text=free[Math.floor(rnd()*free.length)], mine=serial;
    fetching=true; lastFetch=t;
    acSpeech.clip(bank,text).then(buf=>{
      if(mine!==serial || !buf) return;
      if(!pool.has(bank)) pool.set(bank,[]);
      pool.get(bank).push({text,pcm:buf.getChannelData(0),sr:buf.sampleRate}); poolN++;
      if(poolN===5 || poolN===12 || poolN===24) babble();
    }).catch(()=>{}).finally(()=>{ if(mine===serial) fetching=false; });
  }
  // Two loops from the same recordings: the crowd (many voices, none to be followed) and the
  // middle distance (a handful, each coming and going). Their lengths differ, so the pair
  // does not come round the same way for some minutes.
  async function babble(){
    const takes=[...pool.values()].flat(), mine=serial; if(!takes.length || !A) return;
    const sr=takes[0].sr;
    for(const [key,seconds,voices,seed] of [['mur',13,Math.min(40,6+2*takes.length),17+poolN],['mid',11,Math.min(9,3+Math.floor(takes.length/3)),71+poolN]]){
      const n=Math.round(sr*seconds), L=new Float32Array(n), R=new Float32Array(n), chance=airChance(seed);
      for(let v=0;v<voices;v++){
        airBabbleVoice(L,R,takes[key==='mid' ? takes.length-1-v%takes.length : v%takes.length].pcm,sr,chance);
        // A voice is about a millisecond of work: hand the frame back every third one.
        if(v%3===2){ await new Promise(done=>setTimeout(done)); if(mine!==serial || !A) return; }
      }
      airBabbleLevel(L,R);
      const b=actx.createBuffer(2,n,sr); b.copyToChannel(L,0); b.copyToChannel(R,1);
      const src=actx.createBufferSource(), fade=gain(0), t=actx.currentTime; src.buffer=b; src.loop=true; chain(src,fade,A[key+'LP']);
      fade.gain.setTargetAtTime(1,t,.5); src.start();
      if(A[key+'Src']){ const old=A[key+'Src'], of=A[key+'Fade']; of.gain.setTargetAtTime(0,t,.5); setTimeout(()=>{ try{ old.stop(); of.disconnect(); }catch(_){} },2500); }
      A[key+'Src']=src; A[key+'Fade']=fade;
    }
    built=poolN;
  }
  // Someone a way off is heard talking: the tune of it first, the words as the bird comes near.
  function overhear(t){
    const c=scan.out.talk; if(!c.length) return;
    const q=c[Math.floor(rnd()*Math.min(c.length,4))][0], mi=mindOf(q); if(!mi || mi.kid || acSpeech.performance?.person===q) return;
    const actor=acCasting.actor(q,mi), bank=acCasting.voices[actor.preset][0], have=pool.get(bank);
    if(!have || !have.length) return;
    const take=have[Math.floor(rnd()*have.length)], v={q,born:t}; q.heardT=W.t;
    const drives=acCasting.feeling(actor,drvFeel(mi.e,mi.lt,mi.own,CRASH()?[['crash_news',1]]:[]),null);
    const prof=voiceClear(voiceOver(vitalVoice(acCasting.profile(actor,drives,take.text),vitalOf(q)),acPlace.loud),acCasting.voices[actor.preset][0]);
    heard.push(v);
    voicePrepare(take.pcm,take.sr,prof,()=>!v.gone && actx.currentTime-t<1.6,take.text).then(made=>{
      if(!made || v.gone || !A){ drop(v); return; }
      const play=voicePlay(actx,made,prof); v.src=play.src; v.lp=low(900); v.g=gain(0); v.pan=panner();
      chain(play.out,v.lp,v.g,v.pan,A.far);
      v.src.onended=()=>drop(v); v.src.start(actx.currentTime+.02); counts.overheard++;
    }).catch(()=>drop(v));
  }
  // One of them says a line of their own to another (g_scene.js), heard through the air like any voice a way off.
  // act and heat: how they feel as they say it. Returns the voice (gone: over, or never to be), or null if there is no such recording.
  function say(q,text,act,heat){
    if(!A || acSpeech.mode!==0 || heard.length>=4) return null;
    const mi=mindOf(q); if(!mi || mi.kid) return null;
    const actor=acCasting.actor(q,mi), bank=acCasting.voices[actor.preset][0];
    if(!acSpeech.has(bank,text)) return null;
    const t=actx.currentTime, v={q,born:t,said:text}; q.heardT=W.t; heard.push(v);
    const drives=acCasting.feeling(actor,drvFeel(mi.e,mi.lt,mi.own,CRASH()?[['crash_news',1]]:[]),act||null,heat==null?1:heat);
    const prof=voiceClear(voiceOver(vitalVoice(acCasting.profile(actor,drives,text),vitalOf(q)),acPlace.loud),bank);
    acSpeech.clip(bank,text,q).then(buf=>buf && !v.gone ? voicePrepare(buf.getChannelData(0),buf.sampleRate,prof,()=>!v.gone && actx.currentTime-t<2.4,text) : null).then(made=>{
      if(!made || v.gone || !A){ drop(v); return; }
      const play=voicePlay(actx,made,prof); v.src=play.src; v.lp=low(900); v.g=gain(0); v.pan=panner(); v.dur=play.duration;
      chain(play.out,v.lp,v.g,v.pan,A.far);
      v.src.onended=()=>drop(v); v.src.start(actx.currentTime+.02); counts.said++; vitalSpeak(q,made.breath,play.duration-made.breath);
    }).catch(()=>drop(v));
    return v;
  }
  // what is heard on the roads and the boards: [distance, the thing, its kind, x, height, z]
  function vehicles(r){
    const list=[], car=old ? 'old' : Y87() ? 'v8' : 'ev';
    for(const set of [W.cars,W.jitneys,W.trolleys]) if(set) for(const c of set){
      if(c.px==null) continue;
      const d=Math.hypot(c.px-r.x,MAP.TOWN_Y+10-r.y,c.pz-r.z); if(d<900) list.push([d,c,set===W.trolleys?'trolley':car,c.px,MAP.TOWN_Y+10,c.pz]);
    }
    // the trams on the boards, while they run (d2_details.js)
    if(W.trams && W.tramB && W.tramB.m.visible) for(const c of W.trams){ const d=Math.hypot(c.x-r.x,MAP.DECK_Y+8-r.y,c.z-r.z); if(d<700) list.push([d,c,'tram',c.x,MAP.DECK_Y+8,c.z]); }
    return list.sort((a,b)=>a[0]-b[0]);
  }
  let old=true;
  function tick(dt){
    if(!A || !W.au) return;
    if(era!==W.era){ era=W.era; serial++; clear(); words=null; }
    old=!NOW();
    // r is the ear, not the bird: where the middle of the picture rests (earTick). The sea alone is also heard from where the bird is.
    const t=actx.currentTime, b=me().r, r=acEar.ok ? acEar : b, e=camera.matrixWorld.elements, mode=acSpeech.mode;
    const inside=!!(IN.room || IN.ph || GATE.ph), duck=acSpeech.duck, night=W.night||0;
    A.bus.gain.setTargetAtTime(inside?0:.75+.25*duck,t,.25);
    if(inside){ A.mur.gain.setTargetAtTime(0,t,.2); A.mid.gain.setTargetAtTime(0,t,.2); A.far.gain.setTargetAtTime(0,t,.2); for(const en of A.engines) en.g.gain.setTargetAtTime(0,t,.2); return; }
    A.far.gain.setTargetAtTime(mode===0?[.95,.6,.36][acSpeech.stage]:0,t,.15);   // (under a passer-by; well under the birds, the Don and the story's people)
    look(r);
    // the two beds. Far: the crowd, only its tune. Middle: a handful of voices whose words run together; those close by
    // who are not being given a voice of their own just now are counted into it, a little brighter.
    const out=scan.out, kf=Math.min(1,dt*2.5), beds=built && mode!==2 ? (.55+.45*duck)*(1-.3*WX.rain) : 0;   // (rain on the boards covers the far talk)
    M+=(Math.sqrt(out.power)-M)*kf; Mf+=(out.far+.25*out.mid-Mf)*kf; Mm+=(out.mid+.3*out.near-Mm)*kf;
    A.mur.gain.setTargetAtTime(beds*airBed(Mf,.125),t,.3);   // (a shade under the place's own noises: g_noise.js, NOI_UP)
    A.mid.gain.setTargetAtTime(beds*airBed(Mm,.1),t,.3);
    A.midLP.frequency.setTargetAtTime(1500+1500*clamp(out.near/(out.mid+out.near+1e-4),0,1),t,.3);
    const side=(x,z)=>{ const l=Math.hypot(x,z); return l>1e-5 ? clamp(1.3*(x*e[0]+z*e[2])/l*Math.min(1,l*8),-.6,.6) : 0; };
    if(A.murPan.pan) A.murPan.pan.setTargetAtTime(side(out.fx,out.fz),t,.3);
    if(A.midPan.pan) A.midPan.pan.setTargetAtTime(side(out.mx,out.mz),t,.3);
    if(mode!==2 && acSpeech.lines('pier0')) gather(t);
    // voices a way off
    for(const v of heard){
      if(!v.g){ if(t-v.born>3) drop(v); continue; }
      pplPos(v.q,p); const dx=p.x-r.x, dy=p.y+34-r.y, dz=p.z-r.z, d=Math.hypot(dx,dy,dz);
      v.g.gain.setTargetAtTime(.5*airGain(d),t,.09); v.lp.frequency.setTargetAtTime(airCutoff(d),t,.09);
      if(v.pan.pan) v.pan.pan.setTargetAtTime(pan(dx,dy,dz,d),t,.09);
    }
    // (a stray line from someone a way off, when few are talking among themselves near the ear: g_scene has first call)
    if(mode===0 && heard.length<2 && t>hearAt && poolN){ hearAt=t+R1(.7,2.4)/(.35+Math.min(1,M/2))*(acScene.busy?2.5:1); overhear(t); }
    // the weather: wind that rises and falls in gusts (louder up high and on the open sand), and the rain
    const wd=airWind(WX.wind,t), wet=WX.rain;
    const Bm=me(), ru=Bm.mode==='air' ? airRush(Bm.v,Bm.vy) : [0,0], wg=wd[0]*(b.y>120 ? 1.35 : 1);
    A.wind.g.gain.setTargetAtTime(Math.max(wg,ru[0]),t,ru[0]>wg ? .18 : .6); A.wind.f.frequency.setTargetAtTime(Math.max(wd[1],ru[1]),t,ru[0]>wg ? .25 : .8);
    A.rain.g.gain.setTargetAtTime(.05*wet,t,.8); A.pat.g.gain.setTargetAtTime(.085*wet*wet,t,.8);
    if(WX.fog>.6){ A.fogT=(A.fogT==null ? 4 : A.fogT)-dt; if(A.fogT<0){ A.fogT=R1(18,30); airFoghorn(actx,A.bus,t+.05,.07,.5); counts.foghorns=(counts.foghorns||0)+1; } } else A.fogT=null;
    // the sea: a wave every few seconds, duller and quieter with distance from the water
    const sea=q=>Math.hypot(Math.max(0,shoreZ(q.x)-q.z-40),Math.max(0,q.y-20)*.6), sz=shoreZ(r.x), dSea=Math.min(sea(r),sea(b)), surf=clamp(1-dSea/1700,0,1);
    A.sea.gain.setTargetAtTime((.5*surf*surf+(.04+.012*WX.ft)*surf)*(.8+.045*Math.min(WX.ft,9))*(1+.4*Math.max(0,WX.wind-.62)),t,.4); A.seaLP.frequency.setTargetAtTime(500+9000*surf*surf*surf,t,.4);
    if(A.seaPan.pan) A.seaPan.pan.setTargetAtTime(r.z<sz ? clamp(e[2]*.65,-.65,.65) : 0,t,.4);
    // (each one you hear is one you can see: it is started as a swell comes up to where it will break, g_surf.js)
    if(SURF.brk>0){ if(surf>.05){ airWave(actx,A.sea,A.noise,t+.03,SURF.brk,1.6*rnd()-.8); counts.waves++; } SURF.brk=0; }
    // gulls, more of them near the water and by day
    A.gullT-=dt;
    if(A.gullT<0){ A.gullT=R1(2.5,9)/(.35+.65*surf)*(1+2*night);
      const d=R1(120,1100), g=clamp(260/(d+200),0,1), kind=rnd()<.5?0:rnd()<.6?1:2;
      airCry(actx,A.bus,t+.05,airGull(kind,1+Math.floor(rnd()*1e6)),.15*g*(.45+.55*surf),2*rnd()-1,2200+9000*g); counts.gulls++; }
    // feet on the boards and the pavement
    A.stepT-=dt;
    if(A.stepT<0 && out.walk.length){ A.stepT=Math.max(.16,.55/out.walk.length)*(.6+.8*rnd());
      const w=out.walk[Math.floor(rnd()*out.walk.length)], dx=w[0]-r.x, dy=w[1]-r.y, dz=w[2]-r.z, d=Math.hypot(dx,dy,dz), deck=w[3], sand=!deck && w[2]>MAP.BW_Z1;
      if(!sand){ airStep(actx,A.bus,A.noise,t+.02,(deck?.16:.09)*Math.pow(airGain(d),.8),pan(dx,dy,dz,d),old?(deck?.7:1):.15,airCutoff(d*.7)); counts.steps++; } }
    // a rolling chair's wheels over the planks
    if(W.chairs){ A.chairT-=dt;
      if(A.chairT<0){ A.chairT=.19+.03*rnd(); let best=null, bd=340;
        for(const c of W.chairs){ if(c.px==null) continue; const d=Math.hypot(c.px-r.x,MAP.DECK_Y-r.y,c.pz-r.z); if(d<bd){ bd=d; best=c; } }
        if(best){ const dx=best.px-r.x, dy=MAP.DECK_Y-r.y, dz=best.pz-r.z; airStep(actx,A.bus,A.noise,t+.02,.1*airGain(bd),pan(dx,dy,dz,bd),.3,airCutoff(bd*.8));
          if(rnd()<.06) airBurst(actx,A.bus,A.noise,t+.05,'bandpass',R1(700,1100),7,.055*airGain(bd),.03,.12,pan(dx,dy,dz,bd)); } } }
    // motors on the avenues: the two nearest
    A.roadT-=dt;
    if(A.roadT<0){ A.roadT=.12; const near=vehicles(r); A.road=near[0] && near[0][2]!=='ev' ? airGain(near[0][0]) : near[0] ? .4*airGain(near[0][0]) : 0;
      for(let i=0;i<2;i++){
        let en=A.engines[i];
        if(!en){ en=A.engines[i]={lp:low(600),g:gain(0),pan:panner(),kind:null,c:null}; chain(en.lp,en.g,en.pan,A.bus); }
        const hit=near[i], kind=hit ? hit[2] : en.kind;
        // (the trolley in the old years is the motor of a car slowed down; the tram on the boards in 1987 a later motor, today the tyres and whine)
        const buf=kind==='trolley' ? 'new' : kind==='tram' ? (TODAY() ? 'ev' : 'new') : kind;
        if(hit && kind!==en.kind){ try{ en.src?.stop(); }catch(_){} en.src=actx.createBufferSource(); en.src.buffer=A.motor[buf]; en.src.loop=true; en.src.connect(en.lp); en.src.start(); en.kind=kind; }
        if(!hit || !en.src){ en.g.gain.setTargetAtTime(0,t,.15); en.c=null; continue; }
        const [d,c,,hx,hy,hz]=hit, dx=hx-r.x, dy=hy-r.y, dz=hz-r.z;
        if(en.c!==c){ en.c=c; en.boom=!old && kind!=='tram' && kind!=='trolley' && airChance(Math.round(hx*7+hz))()<.22; en.beat=t+.1; }   // (a car in four or five with its stereo up)
        en.src.playbackRate.setTargetAtTime(kind==='trolley'?.62:kind==='tram'?.55:kind==='v8'?.75+.3*(c.v??c.sp??55)/70:kind==='ev'?.8+.4*(c.v??c.sp??55)/70:(old?.8:.85)+.45*(c.v??c.sp??55)/70,t,.2);
        en.g.gain.setTargetAtTime((kind==='old'?.2:kind==='v8'?.2:kind==='ev'?.09:kind==='tram'?.08:.13)*airGain(d*.7),t,.15); en.lp.frequency.setTargetAtTime(airCutoff(d*.6)*(kind==='ev'?2.5:1),t,.15);
        const pn=pan(dx,dy,dz,d); if(en.pan.pan) en.pan.pan.setTargetAtTime(pn,t,.15);
        // its stereo: the bass and the kick come through the doors, heard to about fifty feet and then fast gone (research TRN-063)
        if(en.boom && d<420){ const lv=.09*Math.pow(clamp(1-d/420,0,1),1.5); while(en.beat<t+.3){ if(en.beat>t){ airThump(actx,A.bus,en.beat,lv,pn); counts.stereo=(counts.stereo||0)+1; } en.beat+=.6; } }
        // the tram's warning as it rolls among the strollers (research TRN-033)
        if(kind==='tram' && d<500){ en.chime=(en.chime??R1(1,4))-.12; if(en.chime<0){ en.chime=R1(7,13); airTramChime(actx,A.bus,t+.05,.05*airGain(d*.6),pn,TODAY()); counts.trams=(counts.trams||0)+1; } }
      }
      A.hornT-=.12;
      if(A.hornT<0){ A.hornT=R1(12,36); const hit=near.find(h=>h[2]!=='trolley' && h[2]!=='tram');
        if(hit){ const [d,,,hx,,hz]=hit, dx=hx-r.x, dz=hz-r.z, lv=.11*airGain(d*.55), pn=pan(dx,0,dz,d);
          if(old){ airKlaxon(actx,A.bus,t+.05,lv,pn); } else { airHorn(actx,A.bus,t+.05,lv*.8,pn); if(rnd()<.4) airHorn(actx,A.bus,t+.6,lv*.8,pn); } counts.horns++; } }
    }
    // the later years: coins and bells from the casinos' open doors, on the land side of the boards
    if(!old){ A.slotT-=dt;
      if(A.slotT<0){ A.slotT=R1(3,9); const k=clamp(1-Math.hypot(Math.max(0,Math.abs(r.z-80)-260),Math.max(0,r.y-60))/500,0,1);
        if(k>.05){ airSlots(actx,A.bus,t+.05,.06*k,clamp(-e[2]*.6+.3*(2*rnd()-1),-.8,.8)); counts.slots++; } } }
  }
  // Somebody near is out of breath (g_vital.js): the air going in, brighter, and out, duller. w: how badly; half: how long that takes, in seconds
  function pant(q,up,w,half){
    if(!A || acSpeech.mode!==0) return; pplPos(q,p); const r=me().r, dx=p.x-r.x, dy=p.y+30-r.y, dz=p.z-r.z, d=Math.hypot(dx,dy,dz), lv=airPant(w)*Math.pow(airGain(d),.8); if(lv<.002) return;
    airBreath(actx,A.bus,A.noise,actx.currentTime+.02,up,lv,half,pan(dx,dy,dz,d)); counts.breaths=(counts.breaths||0)+1;
  }
  return {init,tick,stop,say,thunder,pant,
    get on(){return !!A;},
    // (how loud the road and the crowd are where the ear is, 0 to 1: g_noise.js)
    get road(){return A ? A.road||0 : 0;}, get crowd(){return Math.min(1,M/3);},
    get murmur(){return !!built;},
    get bands(){ const o=scan.out; return [o.near,o.mid,o.far]; },
    get status(){return {recordings:poolN,murmurFrom:built,crowd:+M.toFixed(2),near:+scan.out.near.toFixed(2),middle:+Mm.toFixed(2),far:+Mf.toFixed(2),
      ear:acEar.ok?[Math.round(acEar.x),Math.round(acEar.y),Math.round(acEar.z),Math.round(acEar.far)]:null,overhearing:heard.length,...counts};}};
})();
// ---- where the ear is ----
// Where it is this frame, from the lens as it stands. On the
// ground or on a perch it may rest far off; on the wing it stays by the bird.
const acEar={x:0,y:0,z:0,far:0,landed:false,ok:false,reach:320};
const _earD=new T.Vector3(), _earP=new T.Vector3();
function earTick(dt){
  const E=acEar, B=me(), r=B.r;
  if(IN.room || IN.ph || GATE.ph){ E.x=r.x; E.y=r.y+10; E.z=r.z; E.far=0; E.landed=true; E.ok=true; return; }
  camera.getWorldPosition(_earP); camera.getWorldDirection(_earD);
  const t0=Math.max(0,(r.x-_earP.x)*_earD.x+(r.y+9-_earP.y)*_earD.y+(r.z-_earP.z)*_earD.z);   // how far along the line of sight the bird is
  E.reach+=((B.mode==='air' ? 320 : 1100)-E.reach)*Math.min(1,(dt||.016)*1.5);
  const [x,y,z,,hit]=airEar(_earP.x,_earP.y,_earP.z,_earD.x,_earD.y,_earD.z,t0,E.reach,groundAt);
  // it glides to its new place, so nothing jumps when the lens swings; a long jump (a new year, a doorway) is taken at once
  const k=!E.ok || Math.hypot(x-E.x,y-E.y,z-E.z)>1500 ? 1 : Math.min(1,(dt||.016)*6);
  E.x+=(x-E.x)*k; E.y+=(y-E.y)*k; E.z+=(z-E.z)*k; E.landed=hit; E.ok=true;
  E.far=Math.hypot(E.x-r.x,E.y-r.y,E.z-r.z);
}
