  // ---------- TONY AND VINNY, TALKING ----------
  // Most of it is set off by what happens to them (g_events.js). When nothing has for a while and they are together, one of
  // three things: somebody in sight is sized up, by their nature or by what they are doing or have on, and the other bird has
  // an answer to it (more than half the time); or a short exchange, picked by the year, the place and how the story stands; or a
  // word on the weather, the surf, or himself. At home in 1987 they also tell their own story, a chapter at a time, and talk of
  // the news; and wherever they are, a street or a building that means something to them is pointed out as it comes up ahead
  // (g_tour_lines.js). A gold mark hangs over whoever, or whatever, is being talked about, and the bird who speaks
  // turns to look. All the words are written by hand (g_birds_lines.js) and recorded, one voice each; nothing is said twice
  // until everything that fits has been said (g_fresh.js).
  const BT={ t:7, wait:0, play:null, seen:[], gap:0, n:{size:0, talk:0, sky:0, self:0, life:0, place:0, scheme:0, swell:0, flirt:0}, mark:null, log:[], end:0, life:-99, place:-99, scheme:-20, swell:-60, flirt:-70, look:0, been:new Set() };
  const birdOf=k=>W.birds.find(B=>k==='t' ? B.gull : !B.gull);
  const birdBank=B=>B.gull ? 'tony' : 'vinny';
  const birdsBusy=()=>!!(BT.play || CHAT.play);
  function birdsReset(t){ BT.play=null; BT.t=Math.max(BT.t, t||6); if(BT.mark) BT.mark.visible=false; for(const B of W.birds||[]) B.look=null; }

  // ---- what there is to say of somebody, by what can be seen ----
  const SPOT_P=SPOT.map(r=>{ const i=r.indexOf('|'); return {g:r[0]==='g', tg:r.slice(2,i).split(','), s:r.slice(i+1)}; });
  function birdSees(q, m){ const T=new Set(), G=q.grp, p=q.pose;
    if(q.phone) T.add('ph'); if(q.umb) T.add('um'); else if(WX.rain>0.35 && q.where!=='surf') T.add('wet');
    if(p===4) T.add('swim'); else if(p===6) T.add('lie'); else if(p===2 || p===7) T.add('sit'); else if(p===1 && q.L>0.5) T.add('walk');
    if(q.where==='chair' || q.where==='bench' || q.where==='rail' || q.where==='guard') T.add(q.where); if(q.say==='guard') T.add('guard');
    if(q.where==='beach' && p!==4) T.add('beach');
    if(m.kid) T.add('k'); else T.add(m.fem ? 'f' : 'm');
    if(G && G.ad){ if(G.kid) T.add('kin'); else if(G.ad.length===2 && (G.bond==='sweet' || G.bond==='wed')) T.add('two'); else if(G.bond==='pals') T.add('pals'); }
    const e=ERA(); if(roadFound()) T.add(e); T.add(NOW() ? 'md' : 'od'); if(!OFFS()) T.add('su'); if(e==='bm') T.add('27'); return T; }
  const birdFill=(s, sx)=>{ const P=PRON[sx]||{}; let ok=true; const t=s.replace(/\{(\w+)\}/g, (w,k)=>P[k]!=null ? P[k] : (ok=false, w)); return ok ? t : null; };
  // one thing for this bird to say of this person: never one that does not fit, and the least heard first
  function birdSizes(q, B, own){ const m=mindOf(q), sx=m.kid ? 'k' : q.kind==='bather' ? '' : m.fem ? 'f' : 'm', T=birdSees(q, m), c=[]; let sum=0;
    if(!sx){ T.delete('m'); T.delete('f'); }
    const put=(o, w)=>{ if(!o.tg.every(t=>T.has(t)) || (m.kid && !own && !o.tg.includes('k') && !o.tg.includes('kin'))) return; const t=birdFill(o.s, sx); if(t==null) return; w*=FRESH.weight(o.s)*(1+0.35*o.tg.length); c.push([t,w,o.s]); sum+=w; };
    for(const o of READ[B.gull ? 'G' : 'V'][m.e]) put(o, 1);
    if(!own) for(const o of SPOT_P) if(o.g===B.gull) put(o, 1.1);
    if(!c.length) return null; let v=Math.random()*sum, k=c[c.length-1]; for(const x of c){ v-=x[1]; if(v<=0){ k=x; break; } }
    FRESH.said(k[2]); return k[0]; }

  // ---- who is worth a word: near, in the picture, and not one they have just been through ----
  const _bs={}, _bv=new T.Vector3();
  const birdInView=q=>{ pplPos(q, _bs); _bv.set(_bs.x, _bs.y+44*q.sc, _bs.z).project(camera); return _bv.z<1 && Math.abs(_bv.x)<0.86 && _bv.y<0.72 && _bv.y>-0.8; };
  function birdSubject(B){ const L=[], r=B.r, fast=B.mode==='air' && B.v>150, reach=fast ? 420 : 300; let sum=0;
    for(const [ox,oz] of [[0,0],[240,0],[-240,0],[0,240],[0,-240]]) for(const q of attention.around(r.x+ox, r.z+oz)){ if(q.away || q.pl || !q.speakerId || BT.seen.includes(q.speakerId) || L.some(o=>o[0]===q)) continue;
      if(Math.abs(q.x-r.x)>(q.L||0)+reach || Math.abs(q.z-r.z)>(q.L||0)+reach) continue;
      pplPos(q, _bs); const d=Math.hypot(_bs.x-r.x, _bs.y-r.y, _bs.z-r.z); if(d>reach) continue;
      if(!birdInView(q)) continue;
      const w=(q.speakerId===acFocus.status?.id ? 6 : 1)/(40+d); L.push([q,w]); sum+=w; if(L.length>60) break; }
    if(!L.length) return null; let v=Math.random()*sum; for(const [q,w] of L){ v-=w; if(v<=0) return q; } return L[L.length-1][0]; }

  // ---- an exchange, played one line at a time: the next waits for the voice before it, not for a clock ----
  function birdsSay(lines, o){ if(!lines || !lines.length) return false; BT.play=Object.assign({lines, i:-1, t:0, gap:0.05, b:null, q:null}, o||{}); BT.wait=0;
    if(acSpeech.mode!==2 && W.au && !W.mute) for(const [k,t] of lines){ const bank=k==='t' ? 'tony' : 'vinny'; if(acSpeech.has(bank,t)) acSpeech.clip(bank,t).catch(()=>{}); }
    return true; }
  function birdsPlay(dt){ const P=BT.play; if(SL.shot) return; P.t+=dt;   // (nobody is making remarks just then: g_slam.js)
    if(P.b){ const own=acSpeech.owns(P.b); if(own) P.heard=true; if(P.t<0.35 || (own ? P.t<11 : !P.heard && P.t<P.read)) return; P.b=null; P.t=0; if(P.i+1>=P.lines.length) P.gap=0.35; }
    if(P.t<P.gap) return;
    P.i++; if(P.i>=P.lines.length){ BT.play=null; BT.end=W.t; if(P.done) P.done(); return; }
    const [k, txt]=P.lines[P.i], who=birdOf(k); if(!who){ BT.play=null; return; }
    P.read=clamp(1.5+txt.length*0.055, 1.9, 6); P.heard=false; P.t=0; P.b=say(who, txt, P.read+0.5); FRESH.said(txt);
    // (quick on the uptake; a beat before the last word of three)
    P.gap=0.1+0.22*Math.random()+(P.i===P.lines.length-2 && P.i>0 ? 0.24 : 0);
    if(P.q){ pplPos(P.q, _bs); if(isFinite(_bs.x+_bs.z)) who.look=[_bs.x, _bs.z, W.t+P.read]; else console.warn('acw look: nowhere to look', P.q.where, P.q.pose, !!P.q.away); } else if(P.at && P.i<2) who.look=[P.at[0], P.at[2], W.t+P.read]; else { const O=W.birds.find(b=>b!==who); if(O) who.look=[O.r.x, O.r.z, W.t+Math.min(2.2,P.read)]; }
    BT.log.push({t:+W.t.toFixed(1), who:k, s:txt, q:P.q ? P.q.speakerId : null}); if(BT.log.length>120) BT.log.shift(); }

  // ---- the mark over whoever it is about: a small gold arrow, inked like everything else ----
  function birdMark(){ const P=BT.play, q=P && P.q, at=P && P.at; let m=BT.mark;
    if(!at && (!q || q.away)){ if(m) m.visible=false; return; }
    if(!m || m.parent!==W.root){ const cv=document.createElement('canvas'); cv.width=cv.height=64; const g=cv.getContext('2d'); g.lineJoin='round'; g.lineWidth=6; g.strokeStyle='#141016'; g.fillStyle='#e8b93a';
      g.beginPath(); g.moveTo(10,14); g.quadraticCurveTo(32,24,54,14); g.quadraticCurveTo(46,36,32,56); g.quadraticCurveTo(18,36,10,14); g.closePath(); g.fill(); g.stroke();
      const t=new T.CanvasTexture(cv); t.encoding=T.sRGBEncoding; m=BT.mark=new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthTest:false, depthWrite:false, fog:false})); m.renderOrder=18; add(m); }
    if(at){ const s=clamp(camera.position.distanceTo(_bv.set(at[0],at[1],at[2]))*0.03, 6, 46); m.position.set(at[0], at[1]+s*0.6+s*0.12*Math.abs(Math.sin(W.t*3.4)), at[2]); m.scale.set(s,s,1); m.visible=true; return; }
    pplPos(q, _bs); const d=camera.position.distanceTo(_bv.set(_bs.x,_bs.y+50,_bs.z)), s=clamp(d*0.022, 4, 16);
    m.position.set(_bs.x, _bs.y+(q.pose===6 ? 22 : 49)*q.sc+s*0.8+1.6*Math.abs(Math.sin(W.t*3.4)), _bs.z); m.scale.set(s,s,1); m.visible=true; }

  // ---- choosing ----
  // the sky and the sea just now, in the tags of BANTER_WX
  function birdSky(){ const T=new Set([...WX.tags, ...WX.sea]); if(WX.kind==='storm' && WX.rain>0.5) T.add('storm');
    if(W.hour>7 && W.hour<19 && T.has('clr') && !T.has('hot') && !T.has('wnd') && !T.has('cold') && !T.has('gale')) T.add('nice');
    if(SURF.riders.some(r=>r.out && Math.abs(r.x-me().r.x)<1500)) T.add('srf');
    if(me().r.z<150) for(const t of ['calm','roll','big','wild','swell','gale','srf']) T.delete(t);   // (the sea is talked of where it can be seen)
    return T; }
  const birdPick=(L, w)=>{ let sum=0; const c=[]; for(const b of L){ const v=w(b)*FRESH.weight(b.L[0][1]); if(v>0){ c.push([b,v]); sum+=v; } } if(!c.length) return null; let v=Math.random()*sum; for(const [b,x] of c){ v-=x; if(v<=0) return b; } return c[c.length-1][0]; };
  const LIFE_ALL=Object.values(LIFE).flat().map(h=>({id:h.id, L:h.L, k:h.k, w:c=>!h.w || h.w(c) ? 0.6 : 0}));
  const heardAll=h=>FRESH.age(h.L[h.L.length-1][1])<Infinity;   // (a chapter broken off before its last word is told again)
  const newsOn=b=>{ const d=CAL.day && CAL.day[0]; return !b.on || !d || (d>=b.on.slice(0,5) && d<=b.on.slice(6)); };
  // the next chapter of one of the threads of their lives, whichever it is; null when it has all been told, or has to wait
  function lifeNext(c){ const L=[]; for(const k in LIFE){ const h=LIFE[k].find(h=>!heardAll(h) && (!h.w || h.w(c)) && knows(h.k)); if(h) L.push(h); } return L.length ? L[Math.floor(Math.random()*L.length)] : null; }
  // where a place is (its signpost, for a street: on the boards, or at the corner of an avenue, whichever is ahead)
  function placeAt(p){ if(p.at) return p.at()||null; const a=ACMAP.ank.find(a=>a[9]===p.st); if(!a) return null; const z=me().r.z; return z>-420 ? [a[0], MAP.DECK_Y+76, 22] : [a[0], MAP.TOWN_Y+120, z>-1000 ? MAP.PACIFIC : MAP.ATLANTIC]; }
  // the best thing to point at just now: of this year, not pointed at since they came, near enough, and in the picture
  function placePick(){ const e=ERA(), r=me().r, c=banterCtx(), L=[]; let sum=0; if(!roadFound()) return null;
    for(const p of PLACES){ if(!p.y.includes(e) || BT.been.has(p.id) || (p.w && !p.w(c)) || !knows(p.k) || (FRESH.age(p.L[p.L.length-1][1])<700)) continue; let at=null, d=600;
      if(p.here){ if(!(r.z>-60 && r.z<330 && r.y<MAP.DECK_Y+260)) continue; }
      else { at=placeAt(p); if(!at) continue; d=Math.hypot(at[0]-r.x, at[2]-r.z); if(d>(p.r||760) || d<60) continue; _bv.set(at[0],at[1],at[2]).project(camera); if(_bv.z>=1 || Math.abs(_bv.x)>0.8 || Math.abs(_bv.y)>0.86) continue; }
      const w=(p.here ? 0.5 : 1)*(FRESH.age(p.L[0][1])===Infinity ? 1 : 0.1); L.push([p,at,w]); sum+=w; }
    if(!L.length) return null; let v=Math.random()*sum; for(const x of L){ v-=x[2]; if(v<=0) return x; } return L[L.length-1]; }
  // one of Tony's schemes (g_scheme_lines.js): for this year, this place and what somebody near is doing; how an old one went comes
  // before a new one. Only in a year they have worked out: he cannot tell anybody he said it in 1987 before he knows it is not
  const SCHEME_BY={}; for(const s of SCHEMES) SCHEME_BY[s.id]=s;
  // (out past the back of town, over the meadows, no scheme that needs the town, the boards, the sand or the sea is pitched)
  function schemePick(){ const e=ERA(), c=banterCtx(), r=me().r, L=[]; if(!roadFound()) return null;
    const on=r.z<MAP.Z0 ? 'out' : r.z<-60 ? 'town' : r.z<MAP.BW_Z1 || onPier(r.x,r.z) ? 'boards' : r.z<shoreZ(r.x) ? 'sand' : 'sea', end=s=>FRESH.age(s.L[s.L.length-1][1]); let near=null, sum=0;
    const sees=()=>near || (near=attention.around(r.x,r.z).filter(q=>!q.away && !q.pl && Math.abs(q.x-r.x)<(q.L||0)+320 && Math.abs(q.z-r.z)<320 && birdInView(q)).slice(0,30).map(q=>[q, birdSees(q, mindOf(q))]));
    for(const s of SCHEMES){ if(s.y && !s.y.split(' ').includes(e) || s.on && !s.on.split(' ').includes(on) || s.w && !s.w(c) || !knows(s.k)) continue; const a=end(s); if(a<500) continue;
      if(s.after){ const b=end(SCHEME_BY[s.after]); if(!(b>(s.y.includes(SCHEME_BY[s.after].y) ? 60 : 4) && b<Infinity)) continue; }
      let q=null; if(s.see){ const x=sees().find(x=>s.see.split(' ').every(t=>x[1].has(t))); if(!x) continue; q=x[0]; }
      const w=(s.after ? 3 : s.see ? 2 : s.on ? 1.5 : 1)*(a===Infinity ? 1 : 0.06); L.push([s,q,w]); sum+=w; }
    if(!L.length) return null; let v=Math.random()*sum; for(const x of L){ v-=x[2]; if(v<=0) return x; } return L[L.length-1]; }
  // (when each chapter has been told, it goes back among the rest)
  // (in a year they have not worked out there is only the talk they have anywhere; and what they have just learned of is talked of first: g_know.js)
  function banterPick(){ const c=banterCtx(), L=[...BANTER_ANY, ...(!roadFound() ? [] : c.y87 ? [...BANTER_87, ...NEWS_87.filter(newsOn).map(b=>b.w ? b : Object.assign(b,{w:()=>2.2})), ...LIFE_ALL.filter(heardAll)] : Y32() ? BANTER_32 : Y29() ? (CRASH() ? BANTER_29 : BANTER_BM) : BANTER)];
    return birdPick(L, b=>b.once && TL.done[b.id] || !knows(b.k) ? 0 : b.w(c)*(BANTER_ANY.includes(b) ? 0.8 : 1)*knowNew(b.k)); }
  function birdSelf(B){ const k=B.gull ? 'g' : 'v', e=ERA(), S=BIRD_SELF[e==='nw' ? 'now' : 'y'+e]; return FRESH.pick([...BIRD_SELF.any[k], ...((roadFound() && S && S[k])||[])].filter(s=>!s.k || knows(s.k)).map(s=>s.s||s)); }
  const birdK=B=>B.gull ? 't' : 'v';
  function birdSizeUp(q, B, own){ const line=birdSizes(q, B, own); if(!line) return null; const O=W.birds.find(b=>b!==B), L=[[birdK(B), line]];
    if(O && Math.random()<0.72){ L.push([birdK(O), FRESH.said(FRESH.pick(RIPOSTE[O.gull ? 'g' : 'v']))]); if(Math.random()<0.26) L.push([birdK(B), FRESH.said(FRESH.pick(LASTWORD[B.gull ? 'g' : 'v']))]); }
    BT.seen.push(q.speakerId); if(BT.seen.length>40) BT.seen.shift(); return L; }
  function chatterTick(dt){ const B=me(), O=mate(); if(!B || !O) return;
    if(BT.play) birdsPlay(dt); birdMark(); if(BT.play || CHAT.play) return;
    const D=W.don, F=W.finch, free=W.on && !W.cover && !GATE.ph && !IN.room && !IN.talk && !IN.ph && !storyTalk() && !TL.panel && !(D && D.talk) && !(F && (F.talk || F.panel)) && !(D && D.sal && D.sal.mode==='out') && !(W.trade && W.trade.chase);
    if(!free || Math.hypot(B.r.x-O.r.x, B.r.y-O.r.y, B.r.z-O.r.z)>300) return;
    // a place comes up ahead: said there and then, if it has been quiet for a moment and it is a while since the last
    BT.look-=dt; if(BT.look<=0){ BT.look=0.5; if(W.t-BT.place>24 && W.t-BT.end>3.5 && !EV.q.length && !roadGuess() && !acSpeech.busy && !mindTalking()){ const x=placePick();
      if(x){ BT.place=W.t; BT.been.add(x[0].id); BT.n.place++; BT.t=Math.max(BT.t,7+5*Math.random()); birdsSay(x[0].L, {at:x[1]}); return; } } }
    if(BT.look===0.5 && W.t-(BT.hrs||-99)>(W.fwT!=null ? 22 : 38) && W.t-BT.end>3 && !EV.q.length && !roadGuess() && (!acSpeech.busy && !mindTalking() || (BT.hw=(BT.hw||0)+0.5)>(W.fwT!=null ? 1.5 : 4))){ BT.hw=0; const h=hoursTalk(); if(h){ BT.hrs=W.t; BT.t=Math.max(BT.t,7+5*Math.random()); birdsSay(h.L); return; } }   // (the lamps, the fireworks, a dog: g_hours.js)
    BT.t-=dt; if(BT.t>0) return;
    // (they let whoever is speaking finish, up to a point)
    if((acSpeech.busy || mindTalking()) && BT.wait<3.2){ BT.wait+=dt; return; } BT.wait=0; BT.t=9+9*Math.random();
    if(W.t-BT.scheme>40 && !roadGuess() && Math.random()<0.6){ const x=schemePick(); if(x){ BT.scheme=W.t; BT.n.scheme++; birdsSay(x[0].L, x[1] ? {q:x[1]} : null); return; } }
    // (in the old years, with somebody near on foot: one of them puts on airs for that person, and the other hears it)
    if(SWELL[W.era] && W.t-BT.swell>95 && B.mode!=='air' && !roadGuess()){ const x=SWELL[W.era].find(h=>!heardAll(h)), q=x && birdSubject(B); if(q){ BT.swell=W.t; BT.n.swell++; birdsSay(x.L, {q}); return; } }
    // (on the sand, when it is warm enough for anybody to lie there: one of them tries his luck with a grown-up who is near, and the other hears it)
    if(W.t-BT.flirt>130 && B.mode!=='air' && !roadGuess() && Math.random()<0.7){ const q=birdSubject(B), A=Math.random()<0.5 ? B : O, x=q && q.where==='beach' && !mindOf(q).kid ? FRESH.pick(FLIRT[A.gull ? 't' : 'v'], h=>h[0][1]) : null;
      if(x && FRESH.age(x[0][1])>500){ BT.flirt=W.t; BT.n.flirt++; BT.seen.push(q.speakerId); if(BT.seen.length>40) BT.seen.shift(); birdsSay(x, {q}); if(Math.random()<0.8) mindReact(q, 'r', {delay:2.6+Math.random()*0.6}); return; } }
    if(Y87() && W.t-BT.life>45 && !roadGuess() && Math.random()<0.5){ const h=lifeNext(banterCtx()); if(h){ BT.life=W.t; BT.n.life++; birdsSay(h.L); return; } }
    const q=Math.random()<(Y87() ? 0.5 : 0.62) ? birdSubject(B) : null, x=Math.random();
    if(q){ const A=Math.random()<0.5 ? B : O, L=birdSizeUp(q, A) || birdSizeUp(q, A===B ? O : B); if(L){ BT.n.size++; birdsSay(L, {q}); return; } }
    if(x<0.2){ const T=birdSky(), b=birdPick(BANTER_WX, b=>b.at.some(t=>T.has(t)) ? 1 : 0); if(b){ BT.n.sky++; birdsSay(b.L); return; } }
    if(x<0.36){ const A=Math.random()<0.5 ? B : O, s=birdSelf(A); BT.n.self++; birdsSay([[birdK(A), s]]); return; }
    const b=banterPick(); if(b){ if(b.once) TL.done[b.id]=1; BT.n.talk++; birdsSay(b.L); } }
  // where a bird looks while he talks: a turn of the body on his feet, less in the air (f_birds.js: birdSync)
  function birdTurn(B, dt){ const L=B.look; let w=0; if(L && W.t<L[2]) w=clamp(wrapA(Math.atan2(L[0]-B.r.x, L[1]-B.r.z)-B.r.head), -1, 1)*(B.mode==='air' ? 0.16 : 0.62); if(w!==w){ w=0; B.look=null; } if(B.tw!==B.tw) B.tw=0; B.tw=(B.tw||0)+(w-(B.tw||0))*Math.min(1, dt*5); return B.tw; }   // (a place to look at that is no place at all: he looks ahead)
