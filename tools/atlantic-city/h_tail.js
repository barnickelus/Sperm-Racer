
  // ---------- THE HUD: a cream plate and a few buttons, in the period's type; a stick and three buttons on a touch screen ----------
  const CSS=`
  body.acw-on #ui, body.acw-on #fx, body.acw-on #start, body.acw-on #hzdeck{display:none !important;}
  #acw{position:fixed;inset:0;z-index:60;pointer-events:none;font-family:"Bodoni Moda",Georgia,serif;color:#141016;user-select:none;-webkit-user-select:none;}
  #acw .top{position:absolute;left:12px;right:12px;top:12px;display:grid;grid-template-columns:auto minmax(0,1fr) auto;grid-template-areas:"plate . btns" "who . clock" ". . haul" ". . acct" ". . job";gap:8px 10px;align-items:start;}
  #acw .plate{grid-area:plate;justify-self:start;background:#f3e3c0;border:3px solid #141016;border-radius:10px;padding:6px 14px 7px;box-shadow:4px 4px 0 #141016;transform:rotate(-1.2deg);}
  #acw .plate b{display:block;font:400 22px/1.05 Monoton,"Bodoni Moda",serif;color:#a3301f;letter-spacing:.02em;}
  #acw .plate i{display:block;font:italic 700 15px/1.2 "Bodoni Moda",serif;color:#2c3a6b;}
  #acw .who{grid-area:who;justify-self:start;margin-left:2px;font:italic 700 15px/1.2 "Bodoni Moda",serif;background:rgba(243,227,192,.9);border:2px solid #141016;border-radius:8px;padding:3px 10px;}
  #acw .who small{font-weight:400;opacity:.75;}
  #acw .btns{grid-area:btns;display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end;pointer-events:auto;}
  #acw button{font:700 14px/1 "Bodoni Moda",serif;color:#141016;background:#f3e3c0;border:2.5px solid #141016;border-radius:999px;padding:8px 13px;box-shadow:3px 3px 0 #141016;cursor:pointer;min-height:38px;}
  #acw button:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #141016;}
  #acw button.red{background:#d6452f;color:#f6eee0;}
  #acw .clock{grid-area:clock;justify-self:end;margin-right:4px;font:italic 700 15px/1 "Bodoni Moda",serif;background:rgba(243,227,192,.9);border:2px solid #141016;border-radius:8px;padding:4px 10px;}
  #acw .clock i{display:block;font:italic 600 12px/1.15 "Bodoni Moda",serif;color:#5a4a3a;margin-top:3px;text-align:right;white-space:nowrap;}
  #acw .haul{grid-area:haul;justify-self:end;margin-right:4px;font:italic 700 15px/1 "Bodoni Moda",serif;background:#f3e3c0;border:2px solid #141016;border-radius:8px;padding:4px 10px;box-shadow:2px 2px 0 #141016;transition:transform .18s;}
  #acw .haul.pop{transform:scale(1.18) rotate(-2deg);}
  #acw .job{grid-area:job;justify-self:end;margin-right:4px;max-width:min(420px,92vw);display:none;align-items:center;gap:10px;font:italic 700 14.5px/1.25 "Bodoni Moda",serif;color:#f6eee0;background:#2c3a6b;border:2px solid #141016;border-radius:8px;padding:5px 11px 5px 7px;box-shadow:2px 2px 0 #141016;}
  #acw .job.on{display:flex;}
  #acw .job i{flex:none;width:40px;height:40px;}
  #acw .job svg{display:block;width:100%;height:100%;overflow:visible;transition:transform .15s linear;}   /* (an arrow with a head and a tail: he could not tell which corner of a triangle was the point) */
  #acw .job small{display:block;margin-top:1px;font:700 12.5px/1.2 "Bodoni Moda",serif;color:#ffcf6b;} #acw .job small:empty{display:none;}
  #acw .journal .fam{margin:0 0 10px;padding:7px 9px;background:#2c3a6b;color:#f6eee0;border-radius:8px;}
  #acw .journal .fam b{display:block;font:700 14px/1.2 "Bodoni Moda",serif;color:#f0c050;}
  #acw .journal .fam p{margin:3px 0 0;font:italic 400 13.5px/1.35 "Bodoni Moda",serif;}
  #acw .journal .fam button{margin-top:6px;font-size:12px;padding:4px 10px;min-height:0;box-shadow:2px 2px 0 #141016;}
  #acw .journal .jh{margin:0 0 8px;font:italic 400 14px/1.35 "Bodoni Moda",serif;}
  #acw .journal .kinds{margin:0 0 10px;padding:7px 9px;background:#f3e3c0;border:2px solid #141016;border-radius:8px;}
  #acw .journal .kinds>b{display:block;font:700 14px/1.2 "Bodoni Moda",serif;color:#a3301f;}
  #acw .journal .kinds p{margin:3px 0 6px;font:italic 400 13px/1.35 "Bodoni Moda",serif;}
  #acw .journal .kinds .kl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px 6px;font:400 12.5px/1.2 "Bodoni Moda",serif;}
  #acw .journal .kinds .kl small{display:block;font:italic 400 11.5px/1.2 "Bodoni Moda",serif;opacity:.8;}
  #acw .journal .kinds .kl .no{opacity:.45;}
  #acw .toast{position:absolute;left:50%;top:14px;transform:translate(-50%,-140%);transition:transform .45s cubic-bezier(.2,1.4,.4,1);background:#fbf4e4;border:3px solid #141016;border-radius:12px;padding:8px 18px 9px;box-shadow:4px 4px 0 #141016;text-align:center;max-width:min(560px,80vw);}
  #acw .toast.on{transform:translate(-50%,0);}
  #acw.covered{visibility:hidden;}
  #acw .cameo{position:absolute;left:18px;bottom:22px;width:clamp(112px,15vw,204px);border-radius:49% 49% 9px 9px;overflow:hidden;border:3px solid #211a21;background:#211a21;box-shadow:0 0 0 2px #e9cb92,0 6px 15px #110c1c70;}
  #acw .cameo svg{display:block;width:100%;height:auto;filter:saturate(.7);}
  #acw .cameo strong{display:block;text-align:center;color:#f6e4bd;font:italic 700 17px Georgia,serif;padding:3px 0 5px}
  #acw.touch .cameo{left:auto;right:12px;bottom:176px;width:clamp(90px,14vw,164px)}
  @media(max-height:570px){#acw .cameo,#acw.touch .cameo{width:82px;right:16px;left:auto;bottom:134px}}
  @media(max-height:395px){#acw .cameo{display:none}}
  @media(prefers-reduced-motion:no-preference){#acw .ac-lids{animation:acBlink 3s infinite}}
  @keyframes acBlink{0%,56%,61%,100%{transform:scaleY(1)}58%{transform:scaleY(.06)}}
  #acw .toast b{display:block;font:700 19px/1.2 "Bodoni Moda",serif;color:#a3301f;}
  #acw .toast small{display:block;font:italic 400 14px/1.3 "Bodoni Moda",serif;margin-top:2px;}
  #acw .help{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);background:rgba(251,244,228,.93);border:2.5px solid #141016;border-radius:12px;padding:8px 16px;font:400 13.5px/1.5 "Bodoni Moda",serif;text-align:center;max-width:94vw;}
  #acw .help b{font-weight:700;} #acw .help kbd{font:700 12px/1 "Space Mono",monospace;background:#141016;color:#f3e3c0;border-radius:4px;padding:2px 5px;margin:0 1px;}
  #acw .hint{position:absolute;left:50%;bottom:86px;transform:translateX(-50%);font:italic 700 15px/1.2 "Bodoni Moda",serif;background:rgba(20,16,22,.78);color:#f3e3c0;border-radius:8px;padding:5px 12px;opacity:0;transition:opacity .4s;}
  #acw .hint.on{opacity:1;}
  #acw .journal{position:absolute;right:12px;top:104px;width:min(330px,86vw);max-height:68vh;overflow:auto;background:rgba(251,244,228,.99);border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:10px 14px;pointer-events:auto;display:none;}
  #acw .journal.on{display:block;}
  #acw .journal h3{margin:0 0 6px;font:400 17px/1.2 Monoton,serif;color:#a3301f;}
  #acw .journal li{list-style:none;font:400 14px/1.35 "Bodoni Moda",serif;padding:4px 0;border-bottom:1px dashed rgba(20,16,22,.3);}
  #acw .journal li.no{opacity:.45;font-style:italic;} #acw .journal ul{margin:0;padding:0;}
  #acw .journal li small{display:block;font-style:italic;opacity:.8;}
  #acw .load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;background:#2c3a6b;color:#f3e3c0;pointer-events:auto;}
  #acw .load b{font:400 clamp(28px,6vw,54px)/1.1 Monoton,serif;color:#f0c050;text-align:center;} #acw .load i{font:italic 700 18px/1.4 "Bodoni Moda",serif;margin-top:10px;}
  #acw .stick{position:absolute;left:22px;bottom:22px;width:132px;height:132px;border-radius:50%;background:rgba(243,227,192,.35);border:3px solid rgba(20,16,22,.7);pointer-events:auto;touch-action:none;display:none;}
  #acw .stick i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px 0 0 -27px;border-radius:50%;background:#f3e3c0;border:3px solid #141016;}
  #acw .pads{position:absolute;right:18px;bottom:22px;display:none;gap:10px;align-items:flex-end;pointer-events:auto;}
  #acw .pads button{min-width:66px;min-height:66px;border-radius:50%;font-size:14px;touch-action:none;}
  /* where the ear is, when it is away from the bird: a small ring in the middle of the picture */
  #acw .ear{position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;border-radius:50%;border:2px solid #fbf4e4;box-shadow:0 0 0 1.5px rgba(20,16,22,.6), inset 0 0 0 1.5px rgba(20,16,22,.4);opacity:0;pointer-events:none;}
  #acw .ear i{position:absolute;left:50%;top:50%;width:4px;height:4px;margin:-2px 0 0 -2px;border-radius:50%;background:#fbf4e4;box-shadow:0 0 0 1.5px rgba(20,16,22,.6);}
  #acw .ear.hear{animation:acwear 1.2s ease-in-out infinite;} @keyframes acwear{50%{transform:scale(1.22);}}
  #acw.covered .ear{display:none;}
  #acw.touch .stick, #acw.touch .pads{display:flex;} #acw.touch .stick{display:block;}
  #acw.touch .help{bottom:auto;top:120px;font-size:12.5px;}
  /* small screens: smaller type; a phone held upright has the buttons in their own rows along the top, the plate and the clock under them */
  @media (max-width:760px), (max-height:520px){ #acw .top{left:8px;right:8px;top:8px;gap:6px 8px;} #acw .plate{padding:4px 10px 5px;} #acw .plate b{font-size:15px;} #acw .plate i{font-size:11.5px;}
    #acw .who{font-size:12.5px;padding:2px 8px;} #acw .clock, #acw .haul{font-size:13px;padding:3px 8px;} #acw .job{font-size:12.5px;padding:3px 9px 3px 5px;} #acw .job i{width:34px;height:34px;} #acw .job small{font-size:11.5px;} #acw .btns{gap:5px;} #acw button{padding:6px 10px;font-size:12.5px;min-height:34px;box-shadow:2px 2px 0 #141016;} }
  @media (max-width:560px) and (orientation:portrait){ #acw .top{grid-template-areas:"btns btns btns" "plate . clock" "who . haul" ". . acct" "job job job";} #acw .job{justify-self:center;} #acw .btns{justify-content:center;}
    #acw .toast{top:172px;transform:translate(-50%,0);opacity:0;transition:opacity .35s;} #acw .toast.on{opacity:1;} #acw.touch .help{top:auto;bottom:178px;} #acw.toasting .job{visibility:hidden;} }
  `;
  function hudBuild(){
    if(!$('acw-css')){ const s=document.createElement('style'); s.id='acw-css'; s.textContent=CSS+GATE_CSS+TIME_CSS+MKT_CSS+MAP_CSS+TALES_CSS+INSIDE_CSS+PAWN_CSS+TRADE_CSS; document.head.appendChild(s); }
    const el=document.createElement('div'); el.id='acw'; if(isTouch) el.classList.add('touch');
    el.innerHTML=`<div class="top"><div class="plate"><b>Atlantic City</b><i>on the wing, these days</i></div><div class="who"></div>
      <div class="btns"><button data-a="swap">Swap bird</button><button data-a="time">Time of day</button><button data-a="journal">Sights 0</button><button data-a="map">Map</button><button data-a="voices" title="Cycle all voices, cast only or voices off">${acSpeech.label}</button><button data-a="sound">Sound on</button><button data-a="help">?</button><button data-a="exit" class="red">${W.solo?'Menu':'Home'}</button></div>
      <div class="clock"></div><div class="haul"></div><div class="nestegg"></div><div class="job"><i><svg viewBox="-20 -20 40 40" aria-hidden="true"><circle r="15.5" fill="#d6452f" stroke="#141016" stroke-width="2"/><path d="M0 -19.5L11 -4.5H4.2V12.5L0 9.5L-4.2 12.5V-4.5H-11Z" fill="#fff6e2" stroke="#141016" stroke-width="2" stroke-linejoin="round"/></svg></i><div><span></span><small></small></div></div></div><div class="toast"><b></b><small></small></div><div class="hint"></div>
      <div class="help"></div><div class="journal"><h3>Sights</h3><p class="jh"></p><div class="fam"><b>Don Pellicano</b><p></p><button data-j="donagain">Start the Don’s story again</button></div><div class="hist"><b></b><p></p><div class="hl"></div><small class="chk"></small><button data-j="recagain">Start the record again</button></div><div class="kinds"><b></b><p></p><div class="kl"></div></div><ul></ul></div>
      <div class="ear"><i></i></div><div class="stick"><i></i></div><div class="pads"><button data-p="dive">Dive</button><button data-p="land">Land</button><button data-p="flap">Flap</button></div>
      <div class="load"><b>Atlantic City</b><i>Tony and Vinny are on their way...</i></div>`;
    document.body.appendChild(el); W.hud=el;
    el.querySelector('.help').innerHTML=isTouch
      ? '<b>Stick</b> steer (on the ground: walk and turn) &middot; <b>Flap</b> beat the wings: every beat lifts him, hold it to climb (on the ground: take off) &middot; <b>Dive</b> stoop &middot; <b>Land</b> come down or take off &middot; drag the sky to look around<br>See a glint? Fly low over it to snatch it &middot; land by someone and stand still: the other bird sizes them up'
      : '<kbd>Space</kbd> flap: every beat lifts him, hold it to climb &middot; <kbd>W</kbd><kbd>S</kbd> nose up / glide down (on the ground: walk, step back) &middot; <kbd>A</kbd><kbd>D</kbd> turn &middot; <kbd>Shift</kbd> stoop &middot; <kbd>E</kbd> land / take off &middot; fly low over a glint to snatch it &middot; land by someone and stand still: the other bird sizes them up<br><kbd>Tab</kbd> swap bird &middot; <kbd>C</kbd> camera &middot; <kbd>N</kbd> time of day &middot; <kbd>J</kbd> sights &middot; <kbd>G</kbd> map &middot; <kbd>M</kbd> sound &middot; <kbd>H</kbd> help &middot; <kbd>Esc</kbd> home &middot; drag to look, wheel to zoom';
    el.querySelectorAll('.btns button').forEach(b=>b.addEventListener('click', e=>{ e.preventDefault(); act(b.dataset.a); b.blur(); }));
    el.querySelector('[data-j="donagain"]').addEventListener('click', e=>{ e.preventDefault(); donRestart(); e.target.blur(); });
    el.querySelector('[data-j="recagain"]').addEventListener('click', e=>{ e.preventDefault(); recForget(e.target); e.target.blur(); });
    // the touch stick and pads
    const st=el.querySelector('.stick'), kn=st.querySelector('i'); W.stick={x:0,y:0,id:null};
    const sm2=e=>{ const r=st.getBoundingClientRect(); let x=(e.clientX-(r.left+r.width/2))/(r.width/2), y=(e.clientY-(r.top+r.height/2))/(r.height/2); const l=Math.hypot(x,y); if(l>1){ x/=l; y/=l; } W.stick.x=x; W.stick.y=y; kn.style.transform=`translate(${x*40}px,${y*40}px)`; };
    st.addEventListener('pointerdown', e=>{ e.preventDefault(); st.setPointerCapture(e.pointerId); W.stick.id=e.pointerId; sm2(e); });
    st.addEventListener('pointermove', e=>{ if(W.stick.id===e.pointerId) sm2(e); });
    const su=e=>{ if(W.stick.id!==e.pointerId) return; W.stick.id=null; W.stick.x=W.stick.y=0; kn.style.transform=''; };
    st.addEventListener('pointerup', su); st.addEventListener('pointercancel', su);
    W.pad={};
    el.querySelectorAll('.pads button').forEach(b=>{ const k=b.dataset.p;
      b.addEventListener('pointerdown', e=>{ e.preventDefault(); b.setPointerCapture(e.pointerId); if(!W.pad[k]) W.pressed.add('pad:'+k); W.pad[k]=true; });
      const up=e=>{ W.pad[k]=false; }; b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); });
    hudWho(); hudSights(); hudEra(); if(W.solo){ el.querySelector('.help').style.display='none'; W.help=false; } else helpFor(14000);
  }
  function helpFor(ms){ if(!W.hud) return; W.help=true; W.hud.querySelector('.help').style.display=''; clearTimeout(W.helpTo); W.helpTo=setTimeout(()=>{ if(W.hud) W.hud.querySelector('.help').style.display='none'; W.help=false; }, ms); }
  function hudHaul(pop){ if(!W.hud || !W.haul) return; const H=W.haul, el=W.hud.querySelector('.haul'), K=(H.keep||[]).filter(k=>KEEPS[k]), c27=H.cents|0, now=NOW(), held=heldLater(), y87=Y87();
    // (the money that spends here first; then, small, what else they carry: old money and keepsakes over here, later money back there, held)
    const old=now ? (c27 || K.length ? ' · 1927: '+(c27 ? money(c27) : '')+(c27 && K.length ? ' + ' : '')+(K.length ? K.length+' old thing'+(K.length>1?'s':'') : '') : '') : (K.length ? ' · '+K.length+' keepsake'+(K.length>1?'s':'') : '');
    const later=held ? ' · '+(y87 ? '2027’s ' : 'modern ')+money(held)+', no good here' : '';
    el.textContent='Snacks '+H.food+' · '+money(purse())+old+later+sackHud();
    W.hud.querySelector('.journal .jh').textContent='The haul: '+H.food+' snack'+(H.food===1?'':'s')+' and '+money(purse())+(now?(y87?' in 1987 money':' in 2027 money')+(c27?', and '+money(c27)+' of 1927 money':''):'')
      +(held ? ', and '+money(held)+' of '+(y87 ? '2027’s' : 'later')+' money that is no good in '+(y87 ? '1987' : eraYear(W.era)) : '')
      +(K.length?'. Carrying '+K.map(k=>KEEPS[k].name).join(', '):'')+sackLine()+(H.best?'. Best find: '+H.best.name+'.':'.');
    if(pop){ el.classList.add('pop'); clearTimeout(W.haulTo); W.haulTo=setTimeout(()=>el.classList.remove('pop'), 220); } }
  function padLabel(){ if(!W.hud || !isTouch) return; const air=me().mode==='air'; if(W.padAir===air) return; W.padAir=air; const b=W.hud.querySelector('[data-p="land"]'); if(b) b.innerHTML=air?'Land':'Take<br>off'; }
  function hudWho(){ if(!W.hud || W.birds.length<2) return; const B=me(), O=mate(); W.hud.querySelector('.who').innerHTML=B.full+' <small>with '+O.name+'</small>'; }
  function hudSights(){ if(!W.hud) return; const n=SIGHTS.filter(s=>W.sights[s.id]!=null).length; W.hud.querySelector('[data-a="journal"]').textContent='Sights '+n+'/'+SIGHTS.length;
    W.hud.querySelector('.journal ul').innerHTML=SIGHTS.map(s=>W.sights[s.id]!=null ? `<li><b>★ ${s.name}</b><small>${s.note}</small></li>` : `<li class="no">? ? ?</li>`).join(''); mindJournal(); }
  function toast(title, note){ if(!W.hud) return; const t=W.hud.querySelector('.toast'); t.querySelector('b').textContent=title; t.querySelector('small').textContent=note||''; t.classList.add('on'); W.hud.classList.add('toasting'); clearTimeout(W.toastTo); W.toastTo=setTimeout(()=>{ t.classList.remove('on'); if(W.hud) W.hud.classList.remove('toasting'); }, note?5200:2600); }
  function hint(text){ if(!W.hud) return; const h=W.hud.querySelector('.hint'); h.textContent=text; h.classList.add('on'); clearTimeout(W.hintTo); W.hintTo=setTimeout(()=>h.classList.remove('on'), 3200); }
  function hudClock(){ if(!W.hud) return; const h=Math.floor(W.hour), m=Math.floor((W.hour-h)*60/5)*5, pm=h>=12, h12=((h+11)%12)+1; const s=h12+':'+String(m).padStart(2,'0')+(pm?' pm':' am')+(W.on && CAL.era ? '<i>'+calName(true)+' · '+Math.round(WX.F)+'°'+(WX.name ? ' · '+WX.name : '')+' · surf '+surfFt(WX.ft)+'</i>' : '');
    if(s!==W.clockS){ W.clockS=s; W.hud.querySelector('.clock').innerHTML=s.replace('<i>', (W.timeStop?' ⏸':'')+'<i>'); } }
  function act(a){
    if(GATE.job && a!=='sound' && a!=='help' && a!=='voices') return;   // (between two years there is no bird to swap to, and no town for the map)
    if(a==='swap'){ W.me=1-W.me; hudWho(); toast('Now flying: '+me().full); W.cam.dyaw=0; }
    else if(a==='time') dayNext();
    else if(a==='journal'){ if(AM.on) mapShow(false); W.hud.querySelector('.journal').classList.toggle('on'); }
    else if(a==='map') mapToggle();
    else if(a==='voices'){ W.hud.querySelector('[data-a="voices"]').textContent=acSpeech.change(); }
    else if(a==='sound'){ W.mute=!W.mute; if(W.mute) acSpeech.stop(); W.hud.querySelector('[data-a="sound"]').textContent=W.mute?'Sound off':'Sound on'; }
    else if(a==='help'){ W.help=!W.help; W.hud.querySelector('.help').style.display=W.help?'':'none'; }
    else if(a==='exit'){ if(W.solo) coverShow(); else exit(); }
  }

  // ---------- INPUT: the world's own keys while it is open (the game's handlers do not see them) ----------
  const KEYMAP={'tab':'swap','q':'swap','n':'time','j':'journal','m':'sound','h':'help','g':'map'};
  const USED=new Set(['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright',' ','shift','e','escape','c','t','1','2','3','4','5','6']);
  function onKey(e){
    if(!W.on || e.ctrlKey || e.metaKey || e.altKey) return;
    const k=(e.key||'').toLowerCase();
    // (in the game of its own no key ever reaches the races' handlers: their arrows would flip the course behind the world)
    if(W.cover){ e.stopImmediatePropagation();
      if(k===' '||k==='enter'){ e.preventDefault(); const fb=e.target && e.target.closest && e.target.closest('#acwcover [data-b]'); if(e.type==='keydown' && !e.repeat) coverFly(fb ? +fb.dataset.b : W.me); }
      return; }
    if(!USED.has(k) && !KEYMAP[k]){ if(W.solo) e.stopImmediatePropagation(); return; }   // (the browser's own keys, F5 and the like, still answer)
    e.preventDefault(); e.stopImmediatePropagation();
    if(e.type==='keydown'){ if(!W.keysDown.has(k)) W.pressed.add(k); W.keysDown.add(k);
      if(e.repeat) return;
      if(KEYMAP[k]) act(KEYMAP[k]);
      else if(k==='escape'){ const j=W.hud&&W.hud.querySelector('.journal.on'); if(AM.on) mapShow(false); else if(j) j.classList.remove('on'); else if(W.solo) coverShow(); else exit(); }
      else if(GATE.job){}
      else if(k>='1' && k<='6'){ if(MKP.panel && k<='3') mkDeal(['s1','sm','sa'][k-1]); else if(!macAct(+k) && !pawnAct(+k) && !tpAct(+k)) bankAct(+k); }   // (Mac's or Dee's talk, the pawn shop's offers, the trade's panels, or the bank's book, whichever is open: g7_tales, g9b_pawn, g9e_trade, g5_time)
      else if(k==='c'){ W.cam.mode=(W.cam.mode+1)%3; toast(['Chase camera','Wide camera','Close camera'][W.cam.mode]); }
      else if(k==='t'){ W.timeStop=!W.timeStop; toast(W.timeStop?'The clock stands still':'The clock runs again'); W.clockS=''; } }
    else W.keysDown.delete(k);
  }
  function onBlur(){ W.keysDown.clear(); }
  function onPtr(e){
    if(!W.on) return; const cv=renderer.domElement, C=W.cam;
    if(e.type==='pointerdown'){ if(e.target!==cv && e.target!==W.hud) return; C.drag={x:e.clientX, y:e.clientY, id:e.pointerId}; }
    else if(e.type==='pointermove'){ if(!C.drag || C.drag.id!==e.pointerId) return; const dx=e.clientX-C.drag.x, dy=e.clientY-C.drag.y; C.drag.x=e.clientX; C.drag.y=e.clientY;
      C.dyaw-=dx*0.006; C.dpitch=clamp(C.dpitch+dy*0.004,-0.6,1.1); C.dragT=W.t; }
    else { if(C.drag && C.drag.id===e.pointerId) C.drag=null; }
  }
  function onWheel(e){ if(!W.on) return; e.preventDefault(); W.cam.zoom=clamp(W.cam.zoom*Math.exp(e.deltaY*0.0012),0.35,4); }
  const _in={turn:0,pitch:0,flapHeld:false,flapPress:false,dive:false,landPress:false,slow:false, kTurn:0,kWalk:0,sx:0,sy:0};
  function readInput(){
    const K=W.keysDown, P=W.pressed, h=k=>K.has(k), I=_in, S=W.stick||{x:0,y:0}, pad=W.pad||{};
    I.kTurn=((h('a')||h('arrowleft'))?1:0)-((h('d')||h('arrowright'))?1:0); I.kWalk=((h('w')||h('arrowup'))?1:0)-((h('s')||h('arrowdown'))?1:0);
    I.sx=S.x; I.sy=-S.y;
    I.turn=clamp(I.kTurn-S.x,-1,1); I.pitch=clamp(I.kWalk-S.y,-1,1);
    I.flapHeld=h(' ')||!!pad.flap; I.flapPress=P.has(' ')||P.has('pad:flap'); I.dive=h('shift')||!!pad.dive; I.landPress=P.has('e')||P.has('pad:land');
    // (on the ground the keys and the stick walk, forward is up, each in its own way: kTurn, kWalk, sx, sy; f_birds walkInput)
    P.clear(); return I;
  }

  // ---------- BUILD: everything, in order; then the birds on the boards in front of the Sultana ----------
  function reset(){ crowdView.clear(); acFocus.reset(); attention.reset(); acSpeech.stop(); HOTELS.length=0; SIGNS.list.length=0; SIGN_ROWS.length=0; PPL.rec.length=0; PPL.meshes.length=0; castReset(); PPL.mf=null; PPL.mi=null; PPL.ms=null; PPL.mc=null; sunReset(); acMusic.reset(); acRadio.reset(); BUB.pool.length=0; mindReset();
    W.tex={}; W.mats=[]; W.anim=[]; W.signFrames=[]; W.specials=[]; W.steeples=[]; W.theatres=[]; W.stats={}; W.birds=[]; W.horse=W.horseRig=W.carousel=null; W.plane=null; W.brightL=[]; W.trainAt=W.buoyAt=W.fire=W.yards=W.brighton=W.fountain=W.steel29=W.therm=W.riders=W.roofBoard=W.dunes=W.coaches=W.crane=W.spectacular=W.trams=W.tramB=W.ledBall=W.net=W.nickel=null; W.steamers=0; W.finds=null; W.don=null; W.camFocus=null; W.padAir=null; for(const k of WORLD_KEYS) W[k]=null; rnd=bwRnd(0x1927AC); LAND.on=false; inReset(); }
  // (in parts, each with its name: at the start the card's bar moves on between them, h_tail.js `go`. Each part can stop between
  //  its pieces (`yield`): a change of year through one of the ways takes a slice to a picture, behind the travel screen, and
  //  the page never stands still for long (buildRun; g4_now.js `travelStep`). Run straight through, it is what it always was:
  //  the same calls in the same order, and the same dice)
  function buildParts(){ let t0; return [['Laying the boards', function*(){
    t0=performance.now(); reset(); recLoad(); calEnter(W.fresh); W.fall=calFall(); eraLists(); MAP.CEIL=NOW()?3400:2600; W.quality=isTouch?0.55:1; paceInit();
    W.root=new T.Group(); W.root.name='acw-root'; hfInit(); if(LATER()) hall29Slot();
    yield; buildSky(); wxBuild(); yield; buildSea(); yield; buildSand(); surfBuild(); yield; buildTown(); yield; buildBoardwalk();
    }],['Raising the hotels', function*(){
    if(NOW()){ if(Y87()) buildHotels87(); else buildHotelsNow(); } else { hotelCormorant(-5200); hotelMarigold(-3600); yield; hotelGull(-900); hotelSultana(300); yield; hotelPelican(2600); hotelTide(4600); yield;
    hotelVictorian(-6300, 360, 4, 0xf0dcc0, 'THE SANDPIPER'); hotelVictorian(5600, 400, 4, 0xe8d0a8, 'THE OSPREY'); hotelVictorian(6250, 300, 3, 0xd8e0c8, null); hotelVictorian(-1900, 300, 5, 0xf0d0c0, 'THE HERON'); }
    }],['Opening the piers', function*(){
    buildPiers(); yield; buildLighthouse(); buildLucy(); yield; buildBeach(); yield; buildTownBlocks(); yield; if(Y32()) toLet32(); buildBrighton(); yield; buildSteamerDecks(); buildSpectacular(); yield; buildTrams(); W.hall29=W.site27=null; yield; if(LATER()) buildHall29(); else if(W.era==='1927') buildSite27(); yield; buildSpecials(); yield; buildShore5(); yield; buildNetHaul(); buildNickel(); yield; buildSigns(); yield; buildTowers(); yield; buildTraffic(); yield; buildSignals(); buildBuoy(); yield; buildKerbs(); yield; buildAvenues(); yield; buildGroins();
    }],['Bringing out the people', function*(){
    yield* buildPeopleSteps(); attention.build(); yield; buildChairs();
    }],['Dropping the loose change', function*(){
    bubInit(); W.haul=haulLoad(); buildFinds(); yield; buildMob(); yield; buildTrade(); yield; buildFlocks(); yield; buildPortal(); buildTime(); yield; buildMap(); yield; buildTales(); yield; buildRoad(); yield; buildWays(); yield; buildMarket(); buildLots();
    }],['The town behind the boards', function*(){
    buildLand(); yield; roadFar(); yield;   // (last: the town is laid out first, exactly as it always was; then the land around, and the ground knows it)
    buildInside(); yield;   // (the doors of the buildings you can go into: the rooms themselves are made the first time a bird walks in)
    if(FALL() && Y29()) build29(); else if(TODAY()){ buildWinter(); yield; buildWorn(); } yield;
    buildWalks(); yield;   // (shop doors, and what people hold: g_walks.js)
    yield; buildHours();   // (the cars' lamps, the fireworks, the dogs, what stands on the steps: g_hours.js)
    buildNumbers();   // (and a number over each door: d9_records.js)
    }],['Showing everybody round', function*(){
    roomBuild(); yield; roomFit(); yield; streetEnds(); yield; attention.build();   // (everything stands: now everybody finds their way round it, g_room.js)
    }],['Waking Tony and Vinny', function*(){
    W.birds=[makeBird('tonyGull'), makeBird('vinnyCorvo')].filter(Boolean); eventsReset(); yield;
    sunBuild();   // (last of all: the sun's light on everything, the shade map, the birds' shadows)
    const sx=196, sz=232; birdPlace(W.birds[0], sx-14, sz, 0.55); if(W.birds[1]) birdPlace(W.birds[1], sx+22, sz-14, 0.2);   // (on the boards by the rail, looking out to sea and the Grand Pier)
    W.me=chosenType && chosenType.id==='vinnyCorvo' ? 1 : 0;
    try{ const s=JSON.parse(localStorage.getItem('acw_sights')||'[]'); for(const k of s) W.sights[k]=0; }catch(_){}
    W.stats.buildMs=Math.round(performance.now()-t0); W.built=true; W.cam.init=false;
    }]]; }
  const partRun=f=>{ const r=f(); if(r && typeof r.next==='function') while(!r.next().done); };   // (one part, straight through)
  function build(){ for(const p of buildParts()) partRun(p[1]); }
  // The same, a slice at a time: `step(ms)` goes on for about that long and says whether all of it stands. `at` is how far, 0 to 1
  // (by the parts' weights, as on the card's bar; a part may say how far it is itself: the people do).
  const PART_WT=[1,1,1.2,7,.8,1.2,.8,.6];
  function buildRun(){ const P=buildParts(), sum=PART_WT.reduce((a,b)=>a+b,0); let i=0, it=null, acc=0, frac=0, n=0;
    return { get at(){ return Math.min(1,(acc+(PART_WT[i]||0)*frac)/sum); }, get part(){ return i; }, get steps(){ return n; },
      step(ms){ const t0=performance.now(); n++;
        while(i<P.length){ if(!it) it=P[i][1]() || {}; const q=it.next ? it.next() : {done:true}; if(q.done){ it=null; acc+=PART_WT[i]||1; frac=0; i++; } else if(typeof q.value==='number') frac=q.value;
          if(performance.now()-t0>=ms) break; }
        return i>=P.length; } }; }
  // The bar on the cover card (build.py). `next`: once the picture has been shown again (or a quarter second, where a page in the
  // background shows none).
  const loadBar=(f,word)=>{ try{ window.acwLoadOn=1; if(window.acwLoad) window.acwLoad(f,word); }catch(_){} };
  const loadNext=f=>{ let ran=false; const run=()=>{ if(ran) return; ran=true; f(); }; requestAnimationFrame(()=>setTimeout(run,0)); setTimeout(run,250); };
  // The first picture has every drawing program in sight made ready at once (156 of them where the birds start, a good third of
  // the whole start on the machine it was measured on), and the page stands still for it. So the town is shown a tenth of its
  // materials at a time, and the bar moves on with each.
  function loadWarm(done){ const G=warmHide(), per=Math.max(1,Math.ceil(G.length/10)); let i=0;
    const step=()=>{ for(let k=0;k<per && i<G.length;k++,i++){ const a=G[i]; for(let j=0;j<a.length;j+=2) a[j].layers.mask=a[j+1]; } loadBar(.62+.38*i/Math.max(1,G.length),'Lighting the lamps\u2026'); loadNext(i<G.length ? step : done); };
    step(); }

  // ---------- ENTER / EXIT: the game's scene, camera and light are borrowed, and given back exactly ----------
  function enter(){
    if(W.on) return; if(SEL3D.vis) return;
    W.on=true; W.built=false; W.warm=0; W.t=0; W.hour=16.4; W.last=performance.now()/1000; W.mute=false; W.timeStop=false; W.sights={};
    const S=W.saved={ kids:scene.children.slice(), fog:scene.fog, bg:scene.background, fov:camera.fov, near:camera.near, far:camera.far, pos:camera.position.clone(), quat:camera.quaternion.clone(),
      hemi:{i:hemi.intensity, c:hemi.color.clone(), g:hemi.groundColor.clone()}, sun:{i:sun.intensity, c:sun.color.clone(), p:sun.position.clone()},
      force:LUX.force, live:LUX.live, uT:BW_U.uT.value, uN:BW_U.uNight.value, uB:BW_U.uBeat.value.clone(), state };
    S.removed=[]; for(const c of S.kids){ if(c===PARTS.mesh || c.isLight || c===sun.target) continue; scene.remove(c); S.removed.push(c); }
    scene.fog=new T.Fog(0xdcdcc8, 1400, 16000); scene.background=new T.Color(0xdcdcc8);   // (a colour, never null: the game's own code sets it)
    camera.near=1.5; camera.far=26000; camera.fov=62; camera.updateProjectionMatrix();
    try{ MENU_MUSIC.leave(); }catch(_){} state='world';
    document.body.classList.add('acw-on'); hudBuild(); menuRes(0);
    addEventListener('keydown', onKey, true); addEventListener('keyup', onKey, true); addEventListener('blur', onBlur);
    addEventListener('pointerdown', onPtr, true); addEventListener('pointermove', onPtr, true); addEventListener('pointerup', onPtr, true); addEventListener('pointercancel', onPtr, true);
    renderer.domElement.addEventListener('wheel', onWheel, {passive:false});
    initAudio();
    const bad=e=>{ console.error('acw build', e); fault && fault('world', e); exit(); };
    const go=()=>{ if(!W.on) return; const P=buildParts(), wt=PART_WT, sum=wt.reduce((a,b)=>a+b,0); let i=0, acc=0;
      const step=()=>{ if(!W.on) return; if(i>=P.length){ fin(); return; } loadBar(.32+.3*acc/sum, P[i][0]+'\u2026'); loadNext(()=>{ if(!W.on) return; try{ partRun(P[i][1]); }catch(e){ bad(e); return; } acc+=wt[i]||1; i++; step(); }); };
      step(); };
    const fin=()=>{ if(!W.on) return; try{ scene.add(W.root); audInit(); flyWarm(); const L=W.hud&&W.hud.querySelector('.load'); if(L) L.remove(); hudEra(); hudWho(); hudSights(); hudHaul(); hudJob(true); donJournal(); timeHud(); if(W.solo){ W.warm=1; loadWarm(()=>{ W.warm=0; W.last=performance.now()/1000; loadBar(1); coverReady(); }); } else { toast(eraToast()[0], eraToast()[1]); setTimeout(findsWord, 6500); } }
      catch(e){ console.error('acw build', e); fault && fault('world', e); exit(); } };
    const fonts=['400 40px Monoton','700 40px "Bodoni Moda"','italic 600 34px "Bodoni Moda"','400 40px Anton','400 34px "Goudy Bookletter 1911"','600 31px "Josefin Sans"','600 31px "Jost"','600 31px Fredoka','400 31px Righteous'].map(f=>document.fonts ? document.fonts.load(f).catch(()=>null) : null);
    let started=false; const once=()=>{ if(started) return; started=true; requestAnimationFrame(()=>setTimeout(go, 30)); };
    Promise.all(fonts).then(once, once); setTimeout(once, 2500);
  }
  function exit(){
    if(!W.on) return; W.on=false;
    removeEventListener('keydown', onKey, true); removeEventListener('keyup', onKey, true); removeEventListener('blur', onBlur);
    removeEventListener('pointerdown', onPtr, true); removeEventListener('pointermove', onPtr, true); removeEventListener('pointerup', onPtr, true); removeEventListener('pointercancel', onPtr, true);
    renderer.domElement.removeEventListener('wheel', onWheel);
    audStop();
    acFocus.reset();
    if(W.root){ scene.remove(W.root); try{ disposeObject(W.root); }catch(e){ console.warn('acw dispose', e); } W.root=null; }
    for(const t of Object.values(W.tex).concat(W.d5tex||[])) try{ t.dispose(); }catch(_){}
    W.d5tex=[];
    const S=W.saved; if(S){ for(const c of S.removed) scene.add(c); scene.fog=S.fog; scene.background=S.bg;
      camera.fov=S.fov; camera.near=S.near; camera.far=S.far; camera.position.copy(S.pos); camera.quaternion.copy(S.quat); camera.updateProjectionMatrix();
      hemi.intensity=S.hemi.i; hemi.color.copy(S.hemi.c); hemi.groundColor.copy(S.hemi.g); sun.intensity=S.sun.i; sun.color.copy(S.sun.c); sun.position.copy(S.sun.p);
      LUX.force=S.force; LUX.live=S.live; LUX.wp=0; LUX.wpPk=0; BW_U.uT.value=S.uT; BW_U.uNight.value=S.uN; BW_U.uBeat.value.copy(S.uB); }
    W.saved=null; W.built=false; gateReset(); W.era=ROAD_HOME; reset();
    if(W.hud){ W.hud.remove(); W.hud=null; W.earEl=null; W.earO=0; W.earHear=false; }
    document.body.classList.remove('acw-on'); W.keysDown.clear(); keys.clear();
    state='menu'; try{ cupHomeShow(); }catch(e){ $('start').classList.remove('hidden'); }
    try{ MENU_MUSIC.sync && MENU_MUSIC.sync(0.3); }catch(_){}
  }

  // The ring that shows where the ear is: nothing while it is by the bird, clearer the farther off it rests.
  function earMark(){ const el=W.earEl||(W.earEl=W.hud && W.hud.querySelector('.ear')); if(!el) return;
    const on=W.au && !W.mute && acSpeech.mode!==2 && !IN.room && !IN.ph && !GATE.ph && acEar.landed && me().mode!=='air', o=on ? 0.62*clamp((acEar.far-90)/150,0,1) : 0;
    if(Math.abs(o-(W.earO||0))>0.02 || (o===0 && W.earO)){ W.earO=o; el.style.opacity=o.toFixed(2); }
    const hear=o>0 && (acSpeech.busy || acScene.busy); if(hear!==!!W.earHear){ W.earHear=hear; el.classList.toggle('hear',hear); } }

  // ---------- ONE FRAME (frameRun hands the canvas over while the world is open) ----------
  function frame(now){
    W.frames=(W.frames||0)+1; const ts=now/1000; let dt=ts-W.last; W.last=ts; if(!(dt>0)) dt=1/60; dt=Math.min(dt,0.05); dt=slamTime(dt); paceTick(ts);
    { const vs=viewSize(); if(_vw!==vs.w||_vh!==vs.h) resize(); if(camera.aspect!==_vw/_vh){ camera.aspect=_vw/_vh; camera.updateProjectionMatrix(); } }
    if(GATE.job && travelStep()) return;   // (between two years: a slice of the new one, or a tenth of its materials: g4_now.js)
    if(!W.built){ renderer.setClearColor(0x2c3a6b,1); renderer.clear(); return; }
    // (while the first pictures are warmed behind the card the town holds still: one picture to set it all up, and then nobody
    //  walks, talks or draws a lot until the card is ready. It is also what keeps a test's run the same run every time)
    if(W.warm){ if(W.warm>1) return; W.warm=2; }
    W.t+=dt; W.now=ts;
    const I=readInput(), B=me(), O=mate();
    if(GATE.ph){ if(gateDrive(dt, B, O)){ castTick(dt); return; } } else { if(IN.ph) I.turn=I.pitch=I.kTurn=I.kWalk=I.sx=I.sy=0, I.flapPress=I.flapHeld=I.dive=I.landPress=false; birdStep(B, I, dt); if(O) (IN.room ? inMate(O, B, dt) : companion(O, B, dt)); }
    horseTick(dt); planeTick(dt); for(const f of W.anim) f(dt);
    wxTick(dt); surfTick(dt); airFx(dt); dayTick(dt); insideTick(dt); birdsTick(dt, W.kit=(W.kit||ts)+dt); camTick(dt); gateCam(dt); earTick(dt);
    if(PPL.u){ PPL.u.uTr.value.forEach((v,i)=>{ const c=tramOn(i); if(c) v.set(c.x,c.z,(c.east ? 1 : -1)*(1+c.sp)); else v.set(0,0,0); }); acSpeech.crowdPose(PPL.u.uSpeaker.value); pplTalk(PPL.u.uSpeaker.value, dt); PPL.u.uBird.value.set(B.r.x, B.r.y, B.r.z, 1); camera.getWorldPosition(PPL.u.cameraPosition.value); }
    // (the town's own life; should any of it fail, the picture is still put together below, so whoever is drawn and the
    //  shadows under them stay in step. A failure skipped this once, every frame, and shadows walked off without their people)
    try{
      acFocus.tick(B.r);
      bubTick(dt); findsTick(dt); knockTick(dt); vitalTick(dt); mindTick(dt); sceneTick(dt); townTick(dt); songTick(dt); knowTick(dt); walksTick(dt); streetTick(dt); playTick(dt); asideTick(dt); portalTick(dt); waysTick(dt); marketTick(dt); donTick(dt); tradeTick(dt); flockTick(dt); roadSayTick(); chatterTick(dt); timeTick(dt); talesTick(dt); roadFolkTick(dt); roadTick(dt); slapTick(dt); eventsTick(dt); perchTick(dt); mapTick(dt); padLabel();
      W.sightT=(W.sightT||0)-dt; if(W.sightT<=0){ W.sightT=0.5; sightNear(B, false); }
      audTick(dt); hudClock(); earMark(); updateParticles(dt);
    } finally {
      LUX.t+=dt; LUX.dtLast=dt;
      castTick(dt); crowdView.tick();
      sunTick(dt);
      airDraw();
    }
  }

  // ---------- THE GAME OF ITS OWN (window.ACW_SOLO, set by atlantic-city.html): a cover card instead of the races' home ----------
  // The page opens on the card over a dusk-blue ground; the world is built behind it as soon as the engine is up, and then shows
  // through. Fly as Tony / Fly as Vinny (or Space, Enter) puts the card away; Menu or Esc brings it back over the living world.
  W.solo=!!window.ACW_SOLO; if(W.solo) W.era=ROAD.at;   // (where they left off; 1987, to begin with)
  const cover=()=>document.getElementById('acwcover');
  function coverReady(){ const c=cover(); if(!c) return; coverYears(); document.documentElement.classList.add('acw-live'); c.classList.add('ready'); if(W.hud) W.hud.classList.add('covered');
    const f=c.querySelector('[data-b="'+W.me+'"]'); if(f && !isTouch) try{ f.focus({preventScroll:true}); }catch(_){} }
  function findsWord(){ if(W.on && !W.cover) toast('Snacks and loose change','See a glint? Fly low over it to snatch it: coral for food, gold for money.'); }
  function coverShow(){ const c=cover(); if(!c) return; coverYears(); W.cover=true; acSpeech.stop(); W.keysDown.clear(); W.pressed.clear(); c.classList.add('on'); c.classList.add('back'); if(W.hud){ W.hud.classList.add('covered'); W.hud.querySelector('.journal').classList.remove('on'); } }
  // what the year says for itself as they set out
  const eraToast=e=>{ e=e||W.era; return !roadFound(e) ? ['Atlantic City, ? ? ?', e==='1927' ? 'It’s warm, and everybody is smiling. Look around.' : 'It looks like home, and it isn’t. Look around.'] : e==='1987' ? ['Atlantic City, 1987','Home. The casino boom. Fly where you like. Land anywhere. Listen to these two size everybody up.'] : e==='now' ? ['Atlantic City, 2027','The dead of winter. Some casinos shut, some came down, and half the boards are boarded up.']
    : e==='1929' ? ['Atlantic City, 1929', CRASH() ? 'The market has broken. Fly where you like. Land anywhere.' : 'Everybody’s rich, on paper. The price board is by Mr. Finch’s window.'] : e==='1932' ? ['Atlantic City, 1932','The bottom. Shares for pennies, lots for a song, and nobody with a dime. Fly where you like. Land anywhere.'] : ['Atlantic City, 1927','The good old days, and they know it. Fly where you like. Land anywhere. There’s money on the ground.']; };
  // they can set out from any year they have worked out: the world behind the card is built again as that one
  function coverYears(){ const c=cover(); if(!c) return; const Y=[...c.querySelectorAll('[data-y]')]; c.classList.toggle('been', Y.some(b=>b.dataset.y!==ROAD_HOME && roadCan(b.dataset.y))); const s=c.querySelector('.s'); if(s) s.textContent=roadFound() ? 'on the wing, '+ERA_WHEN[W.era] : 'on the wing, somewhere';
    Y.forEach(b=>{ b.style.display=roadCan(b.dataset.y) ? '' : 'none'; }); Y.forEach(b=>b.setAttribute('aria-pressed', b.dataset.y===W.era ? 'true' : 'false')); }
  function coverYear(y){ const c=cover(); if(!c || !W.built || y===W.era || c.classList.contains('busy')) return; c.classList.add('busy'); c.querySelectorAll('[data-y]').forEach(b=>b.setAttribute('aria-pressed', b.dataset.y===y ? 'true' : 'false'));
    roadFind(y, true);   // (picked by its name: they know which it is)
    setTimeout(()=>{ try{ mkLeave(y); eraBuild(y); W.flown=false; }finally{ c.classList.remove('busy'); W.last=performance.now()/1000; if(W.hud) W.hud.classList.add('covered'); coverYears(); } }, 60); }
  function coverFly(b){
    initAudio();   // (inside the click: the sound may start)
    const c=cover(); if(!W.built || !c || c.classList.contains('busy')) return;
    if(b!=null && W.birds.length>1 && b!==W.me){ W.me=b; hudWho(); W.cam.dyaw=0; W.cam.init=false; }
    W.cover=false; audInit(); acSpeech.prime(); c.classList.remove('on'); if(W.hud) W.hud.classList.remove('covered');
    if(!W.flown && !roadFound()){ W.flown=true; helpFor(14000); toast(...eraToast()); birdsReset(8); return; }   // (left off in a year they had not worked out: they go on guessing)
    if(!W.flown){ W.flown=true; helpFor(14000); toast(...eraToast()); birdsReset(8); setTimeout(()=>{ if(W.on && !W.cover && !birdsBusy() && me()) say(me(), birdOne(me(), Y87() ? (ROAD.seen.start ? 'in87' : (ROAD.seen.start=1, roadSave(), 'start')) : TODAY() ? 'inNow' : Y32() ? 'in32' : Y29() ? (CRASH() ? 'in29' : 'inbm') : 'in27'), 3.4); }, 1800); setTimeout(findsWord, 9000); }
  }
  if(W.solo){
    W.cover=true;
    const wire=()=>{ const c=cover(); if(!c) return; c.querySelectorAll('[data-b]').forEach(b=>b.addEventListener('click', e=>{ e.preventDefault(); coverFly(+b.dataset.b); })); c.querySelectorAll('[data-y]').forEach(b=>b.addEventListener('click', e=>{ e.preventDefault(); coverYear(b.dataset.y); })); };
    wire();
    // in as soon as the engine is up (the races' home is never shown: the page's own styles keep it hidden)
    const go=()=>{ if(W.on) return; if(state==='menu' && !SEL3D.vis && !document.body.classList.contains('booting')) enter(); else setTimeout(go, 200); };
    setTimeout(go, 100);
  }

  // ---------- read-only, for tests and the curious ----------
  try{ Object.defineProperty(window, 'srWorld', { value:Object.freeze({
    get closeup(){ return acFocus.status; }, get voices(){ return acSpeech.status; }, get talk(){ return acScene.status; }, get weather(){ return {kind:WX.kind, wind:+WX.wind.toFixed(2), grey:+WX.gray.toFixed(2), fog:+WX.fog.toFixed(2), rain:+WX.rain.toFixed(2), heat:+WX.heat.toFixed(2), shimmer:+HEAT.k.toFixed(2), stoop:+LUX.wp.toFixed(2), tags:WX.tags.slice()}; }, get attention(){ return attention.status; }, get on(){ return W.on; }, get cover(){ return !!W.cover; }, get era(){ return W.era; }, get gate(){ return GATE.ph; }, get built(){ return W.built; }, get hour(){ return +W.hour.toFixed(2); }, get night(){ return +W.night.toFixed(2); },
    get stats(){ return Object.assign({}, W.stats, {sights:Object.keys(W.sights).length, of:SIGHTS.length}); },
    get birds(){ return W.birds.map(b=>({id:b.id, mode:b.mode, x:+b.r.x.toFixed(1), y:+b.r.y.toFixed(1), z:+b.r.z.toFixed(1), head:+b.r.head.toFixed(2), v:+b.v.toFixed(1), you:b===me(), drawn:b.o.visible ? b.o.position.toArray().map(v=>+v.toFixed(1)) : null})); },
    // (parts whose place has become no number at all: such a part is not drawn, and nothing says so)
    get broken(){ const o=[]; if(W.root) W.root.traverse(q=>{ if(!q.matrixWorld.elements.every(Number.isFinite)) o.push(q.name||(q.parent&&q.parent.name)||q.type); }); return o; }, get year(){ return W.era; },
    get view(){ const c=camera.position, ri=renderer.info.render; return {frames:W.frames||0, cam:[+c.x.toFixed(0),+c.y.toFixed(0),+c.z.toFixed(0)], calls:ri.calls, tris:ri.triangles, progs:(renderer.info.programs||[]).length, kids:scene.children.length, state}; },
    get badShaders(){ const gl=renderer.getContext(), o=[]; for(const p of (renderer.info.programs||[])){ if(gl.getProgramParameter(p.program, gl.LINK_STATUS)) continue;
      const lg=sh=>{ if(!sh) return ''; const L=gl.getShaderInfoLog(sh)||''; const m=/ERROR: \d+:(\d+)/.exec(L); if(!m) return L.slice(0,300); const src=gl.getShaderSource(sh).split('\n'), n=+m[1];
        return L.slice(0,400)+' @@ '+src.slice(Math.max(0,n-3),n+1).join(' | ').slice(0,500); };
      o.push({name:p.name, key:String(p.cacheKey).slice(0,60), vs:lg(p.vertexShader), fs:lg(p.fragmentShader)}); } return o; },
    get ground(){ const r=me()&&me().r; return r ? {y:groundAt(r.x,r.z), kind:groundKind(r.x,r.z)} : null; } }), configurable:true }); }catch(_){}

  return { enter, exit, frame, get on(){ return W.on; } };
})();
/* ACW:END */
