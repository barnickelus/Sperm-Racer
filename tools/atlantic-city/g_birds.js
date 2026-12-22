  // ---------- TONY AND VINNY, TALKING ----------
  // Most of it is set off by what happens to them (g_events.js). When nothing has for a while and they are together, one of
  // three things: somebody in sight is sized up, by their nature or by what they are doing or have on, and the other bird has
  // an answer to it (more than half the time); or a short exchange, picked by the year, the place and how the story stands; or a
  // word on the weather, the surf, or himself. A gold mark hangs over whoever is being talked about, and the bird who speaks
  // turns to look. All the words are written by hand (g_birds_lines.js) and recorded, one voice each; nothing is said twice
  // until everything that fits has been said (g_fresh.js).
  const BT={ t:7, wait:0, play:null, seen:[], gap:0, n:{size:0, talk:0, sky:0, self:0}, mark:null, log:[] };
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
    const e=ERA(); T.add(e); T.add(e==='27' || e==='29' ? 'od' : 'md'); if(e==='27' || e==='89') T.add('su'); return T; }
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
  function birdsPlay(dt){ const P=BT.play; P.t+=dt;
    if(P.b){ const own=acSpeech.owns(P.b); if(own) P.heard=true; if(P.t<0.35 || (own ? P.t<11 : !P.heard && P.t<P.read)) return; P.b=null; P.t=0; if(P.i+1>=P.lines.length) P.gap=0.35; }
    if(P.t<P.gap) return;
    P.i++; if(P.i>=P.lines.length){ BT.play=null; if(P.done) P.done(); return; }
    const [k, txt]=P.lines[P.i], who=birdOf(k); if(!who){ BT.play=null; return; }
    P.read=clamp(1.5+txt.length*0.055, 1.9, 6); P.heard=false; P.t=0; P.b=say(who, txt, P.read+0.5); FRESH.said(txt);
    // (quick on the uptake; a beat before the last word of three)
    P.gap=0.1+0.22*Math.random()+(P.i===P.lines.length-2 && P.i>0 ? 0.24 : 0);
    if(P.q){ pplPos(P.q, _bs); who.look=[_bs.x, _bs.z, W.t+P.read]; } else { const O=W.birds.find(b=>b!==who); if(O) who.look=[O.r.x, O.r.z, W.t+Math.min(2.2,P.read)]; }
    BT.log.push({t:+W.t.toFixed(1), who:k, s:txt, q:P.q ? P.q.speakerId : null}); if(BT.log.length>120) BT.log.shift(); }

  // ---- the mark over whoever it is about: a small gold arrow, inked like everything else ----
  function birdMark(){ const P=BT.play, q=P && P.q; let m=BT.mark;
    if(!q || q.away){ if(m) m.visible=false; return; }
    if(!m || m.parent!==W.root){ const cv=document.createElement('canvas'); cv.width=cv.height=64; const g=cv.getContext('2d'); g.lineJoin='round'; g.lineWidth=6; g.strokeStyle='#141016'; g.fillStyle='#e8b93a';
      g.beginPath(); g.moveTo(10,14); g.quadraticCurveTo(32,24,54,14); g.quadraticCurveTo(46,36,32,56); g.quadraticCurveTo(18,36,10,14); g.closePath(); g.fill(); g.stroke();
      const t=new T.CanvasTexture(cv); t.encoding=T.sRGBEncoding; m=BT.mark=new T.Sprite(new T.SpriteMaterial({map:t, transparent:true, depthTest:false, depthWrite:false, fog:false})); m.renderOrder=18; add(m); }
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
  function banterPick(){ const c=banterCtx(), L=[...BANTER_ANY, ...(c.y89 ? BANTER_89 : Y29() ? BANTER_29 : BANTER)];
    return birdPick(L, b=>b.once && TL.done[b.id] ? 0 : b.w(c)*(BANTER_ANY.includes(b) ? 0.8 : 1)); }
  function birdSelf(B){ const k=B.gull ? 'g' : 'v', e=ERA(), S=BIRD_SELF[e==='nw' ? 'now' : 'y'+e]; return FRESH.pick([...BIRD_SELF.any[k], ...((S && S[k])||[])]); }
  const birdK=B=>B.gull ? 't' : 'v';
  function birdSizeUp(q, B, own){ const line=birdSizes(q, B, own); if(!line) return null; const O=W.birds.find(b=>b!==B), L=[[birdK(B), line]];
    if(O && Math.random()<0.72){ L.push([birdK(O), FRESH.said(FRESH.pick(RIPOSTE[O.gull ? 'g' : 'v']))]); if(Math.random()<0.26) L.push([birdK(B), FRESH.said(FRESH.pick(LASTWORD[B.gull ? 'g' : 'v']))]); }
    BT.seen.push(q.speakerId); if(BT.seen.length>40) BT.seen.shift(); return L; }
  function chatterTick(dt){ const B=me(), O=mate(); if(!B || !O) return;
    if(BT.play) birdsPlay(dt); birdMark(); if(BT.play || CHAT.play) return;
    const D=W.don, F=W.finch, free=W.on && !W.cover && !GATE.ph && !IN.room && !IN.talk && !IN.ph && !storyTalk() && !TL.panel && !(D && D.talk) && !(F && (F.talk || F.panel)) && !(D && D.sal && D.sal.mode==='out') && !(W.trade && W.trade.chase);
    if(!free || Math.hypot(B.r.x-O.r.x, B.r.y-O.r.y, B.r.z-O.r.z)>300) return;
    BT.t-=dt; if(BT.t>0) return;
    // (they let whoever is speaking finish, up to a point)
    if((acSpeech.busy || mindTalking()) && BT.wait<3.2){ BT.wait+=dt; return; } BT.wait=0; BT.t=9+9*Math.random();
    const q=Math.random()<0.62 ? birdSubject(B) : null, x=Math.random();
    if(q){ const A=Math.random()<0.5 ? B : O, L=birdSizeUp(q, A) || birdSizeUp(q, A===B ? O : B); if(L){ BT.n.size++; birdsSay(L, {q}); return; } }
    if(x<0.2){ const T=birdSky(), b=birdPick(BANTER_WX, b=>b.at.some(t=>T.has(t)) ? 1 : 0); if(b){ BT.n.sky++; birdsSay(b.L); return; } }
    if(x<0.36){ const A=Math.random()<0.5 ? B : O, s=birdSelf(A); BT.n.self++; birdsSay([[birdK(A), s]]); return; }
    const b=banterPick(); if(b){ if(b.once) TL.done[b.id]=1; BT.n.talk++; birdsSay(b.L); } }
  // where a bird looks while he talks: a turn of the body on his feet, less in the air (f_birds.js: birdSync)
  function birdTurn(B, dt){ const L=B.look; let w=0; if(L && W.t<L[2]) w=clamp(wrapA(Math.atan2(L[0]-B.r.x, L[1]-B.r.z)-B.r.head), -1, 1)*(B.mode==='air' ? 0.16 : 0.62); B.tw=(B.tw||0)+(w-(B.tw||0))*Math.min(1, dt*5); return B.tw; }
