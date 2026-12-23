  // ---------- TALES: what the two of them say to each other, what people let slip, and the old soldier by the boards ----------
  // Nothing here keeps a story of its own. Every remark is picked from what the record says has happened (fold), the year they
  // are in, where they are, and whether they have been through the pipe and seen how things turned out. So the same town says
  // different things to different players, and a story line follows whatever they did:
  //   * banter: now and then, when nothing else is going on and the two of them are together, a short exchange. Some are
  //     just talk; many point at something the game lets them do (a lot for two dollars, money in the bank, the pipe, a man
  //     who talks bird, a bet on what they already know)
  //   * hints: now and then a passer-by says something that points the same way
  //   * Mac (1927) and Dee (today): somebody sleeping rough on the sand by the boards, in the same spot a hundred years
  //     apart. Land by them to talk. Mac doesn't speak bird, but he talks to birds, and a bird once saved his life. Share a
  //     snack or a coin with him and it goes in the record; give enough and he means to feed the hungry. A hundred years on,
  //     his kitchen is on the boards, and Dee eats there.
  // Every name here is the game's own; the war, the forest and the pigeon are history.
  const MACP={ x:1010, z:318 };   // (on the sand against the boards, a little up from the pipe)
  const KIT_SIGN=['McNULTY’S KITCHEN', {font:'Anton', bg:'#8a2a1a', fg:'#f6eee0'}];
  const TL={ done:{}, talk:null, panel:false, met:{}, hi:0 };

  // the kitchen, today: the front shop on Mac's spot (or the next one along, if the two of them own that one)
  function macKitX(){ let K=MACP.x; const L=fold().lots; for(let i=0;i<40;i++){ const l=L.find(q=>K>=q.x0 && K<q.x1); if(!l) break; K=l.x1+1; } return K; }
  function macShop(x0, x1){ if(!fold().macUp) return false; const K=macKitX(); return x0<=K && K<x1; }

  // what the two of them could know or be thinking of just now (g_birds.js picks what they say from it)
  function banterCtx(){ const B=me(), r=B.r, S=fold(), H=W.haul||{}, now=NOW(), D=W.don;
    return { now, y89:Y89(), y29:Y29(), S, lots:S.lots.length, held:S.held.length, sold:S.soldN, w89:S.w89, open:S.open, note:S.note, match:S.match, claims:S.claims.length, gate:gateCount(), night:W.night>0.6, t:W.t, told:!!ROAD.told, ray:!!ROAD.ray, trunk:!!ROAD.trunk, organ:!!ROAD.organ, fN:!!ROAD.found.now, f27:!!ROAD.found['1927'], f29:!!ROAD.found['1929'], pals:Math.max(ROAD.seen.n|0, W.era==='1927' ? roadPals().length : 0), warm:!OFFS(),
      purse:purse(), sack:(H.sack||[]).length, calc:(H.sack||[]).includes('calc'), tr:H.tr||{}, old:(H.cents|0)+(H.keep||[]).length, keepN:(H.keep||[]).length, pawnMet:H.pawn ? H.pawn.met|0 : 0, pawnSold:H.pawn ? H.pawn.n|0 : 0, don:D?D.stage:null, jobs:D?D.jobs:0, macN:S.macN, macUp:S.macUp, deeN:S.deeN,
      sea:r.z>1250 && r.y<260, bay:r.z<-2150, lucy:Math.hypot(r.x+7600, r.z-640)<900, inlet:r.x>5600, high:r.y>900 }; }
  // ---------- what people let slip (from g_life's chatter: now and then, instead of a stock remark) ----------
  function peopleHint(q){ const S=fold(), now=NOW(), L=[];
    if(Y89()) return FRESH.pick(townOwn(q, hints89(S)));
    if(Y29()) return FRESH.pick(townOwn(q, hints29(S)));
    if(!now){
      if(!S.open) L.push('They say the clerk at the Penny Savings talks to the gulls like they’re customers.', 'Old Finch at the savings window? Chats with pigeons. Harmless.');
      else if(!S.note) L.push('Poor Mr. Finch. Sweet on the taffy girl and too shy to say boo.');
      else if(S.match) L.push('Did you hear? Mr. Finch is walking out with Miss Wren!');
      if(ROAD.trunk && !roadFound('1929')) L.push('There’s a knocking up on the Pelican’s roof. My boy swears it’s a trunk.');
      else if(!ROAD.trunk) L.push('Talk to people, that’s my advice. This town opens up once it knows you.');
      L.push('Lots on the boards for two dollars and no takers. Who wants sand?', 'My broker says buy on margin. Can’t lose!', 'Radio stock doubled again! Everybody’s getting rich.',
        'The Bronx club is unbeatable this year. Four straight, you watch.', 'Going to Chicago for the big fight in September?', 'The old champ will take it back. Mark my words.',
        'Dry? This town’s never been dry a day in its life.', 'The rum boats come in past the Inlet. Everybody knows.', 'Don’t look up at the Pelican’s roof. The birds up there run this town.');
      if(!S.macN) L.push('That old soldier on the sand gave everything in France, and nobody spares him a dime.');
      else if(!S.macUp) L.push('Somebody’s been bringing the old soldier his supper. Birds, he says!');
      else L.push('The old soldier says he’s opening a soup kitchen. With what, I’d like to know!');
      if(S.lots.length) L.push('Somebody bought a lot on the boards for a gull and a crow. The town’s gone mad.');
      L.push('Some swell left his spyglass up the lighthouse stairs. Two hundred steps, and he forgets it at the top!', 'The bandleader at the Sultana keeps losing his records. Dropped one right off the bandstand.');
    } else {
      if(!ROAD.ray) L.push('That fellow down by the Heron? Talks about doors all day. Harmless.', 'He was a doorman, back when there was a door. White gloves and everything.', 'Give him a coffee and he’ll tell you about a dumpster. Every time.');
      if(S.open && !S.match) L.push('That old savings window? Shut since ’31. There’s money in there nobody ever claimed.');
      if(!S.lots.length) L.push('Imagine buying on the boardwalk in 1927. Two bucks a lot! In the eighties they went for millions.', 'My great-grandpa could have bought on the boards for nothing. We never let him forget it.');
      else L.push('Some bird trust owns those shops. I’m serious. Look at the sign!');
      L.push('Sell at the top, my father always said. The top was 1989.', 'They blew up the Golden Gull a few years back. The whole town came out to watch.', 'Four casinos shut in one summer. Thousands out of work, just like that.');
      L.push('If I had a time machine I’d bet on the ’27 Series. Four straight!', 'In ’29 the whole market fell. Buy the day after and you’d be a king.', 'Casinos only came in ’78. Before that, you could buy this town for a song.');
      if(!S.deeN) L.push('Be nice to Dee by the boards. She looks out for everybody.');
      if(S.macUp) L.push('McNulty’s Kitchen feeds anybody who’s hungry. Since the ’30s, they say.');
      L.push('The pawn shop by the pipe pays crazy money for old coins. Silver ones especially.', 'Three gold balls over a door means pawn shop. Always has.');
    }
    return L.length ? FRESH.pick(townOwn(q, L)) : null; }

  // ---------- Mac and Dee ----------
  function makeMac(){ return makeFolk({ top:0x5c5a3c, bot:0x4a4636, leg:0x5c5a3c, shoe:0x3a2a1c, skin:0xd8a080,
    body:[ pt(SPH(5,4), bwM(0,28.4,3.1,0.42), 0xc89030), pt(SPH(5,4), bwM(0,25.2,3.2,0.42), 0xc89030), pt(SPH(5,4), bwM(0,22,3.1,0.42), 0xc89030),
      pt(BOX(0.5,2.2,2.2), bwM(4.75,29.6,0,1), 0x2c3a6b), pt(new T.TorusGeometry(2.1,0.85,6,12), bwM(0,32.1,0, 1,1,1, Math.PI/2,0,0), 0x8a3a2a) ],
    arm:s=>[ pt(CYL(1.5,1.5,1.2,8), bwM(0,-10.2,0,1), 0x4a4832) ],
    head:[ pt(SPH(10,7), bwM(0,2.0,0.9, 3.5,2.4,3.2), 0x8a8478), pt(SPH(10,6), bwM(0,5.9,-0.3, 3.95,2.3,3.95), 0x3e3c34), pt(BOX(5.6,0.6,2.2), bwM(0,5.2,3.6,1), 0x3e3c34),
      pt(SPH(5,4), bwM(0,3.3,3.9, 0.55,0.5,0.45), 0xc87860) ] }); }
  function makeDee(){ return makeFolk({ top:0x8a4a6a, bot:0x3a3a4a, leg:0x3a3a4a, shoe:0xe8e4dc, skin:0x9a6040,
    body:[ pt(BOX(4.6,10.6,0.7), bwM(0,25.4,2.8,1), 0xe8c060), pt(new T.TorusGeometry(2.1,0.7,6,12), bwM(0,32.2,0, 1,1,1, Math.PI/2,0,0), 0x2f8a8a) ],
    head:[ pt(SPH(10,7), bwM(0,4.6,-0.9, 3.95,3.5,3.9), 0x3a3a3a), pt(SPH(8,6), bwM(0,6.4,-3.4, 1.8,1.6,1.8), 0x3a3a3a), pt(CYL(6.6,6.6,0.5,16), bwM(0,6.4,0,1), 0xd8c070), pt(CYL(3.9,4.1,2.6,14), bwM(0,7.8,-0.2,1), 0xd8c070),
      pt(new T.TorusGeometry(4.0,0.35,6,16), bwM(0,6.9,-0.2, 1,1,1, Math.PI/2,0,0), 0xa3301f) ] }); }
  function glowTex(){ return tex('macglow', 64, 64, (g,w,h)=>{ const r=g.createRadialGradient(32,32,0,32,32,32); r.addColorStop(0,'rgba(255,230,160,1)'); r.addColorStop(0.35,'rgba(255,150,60,.7)'); r.addColorStop(1,'rgba(255,120,40,0)'); g.fillStyle=r; g.fillRect(0,0,w,h); }, {clamp:true}); }
  function buildTales(){
    const now=NOW(), y=sandY(MACP.x, MACP.z);
    TL.talk=null; TL.panel=false; birdsReset(12); macShow(false);
    if(Y89()){ W.mac=null; return; }   // (1989: nobody on that spot of sand; Mac is long gone, and Dee not yet come)
    const M=W.mac={ x:MACP.x, z:MACP.z, y, hd:-0.2, root:new T.Group(), fig:null, glow:null, speaking:false, hello:-99, called:false };
    M.root.name='acw-tales'; add(M.root);
    const fig=M.fig=now ? makeDee() : makeMac(); fig.root.position.set(M.x, y, M.z); fig.root.rotation.y=M.hd; M.root.add(fig.root);
    fig.body.position.y=-14.6; fig.legs.forEach((l,i)=>{ l.rotation.x=-1.42; l.rotation.z=(i?-1:1)*0.1; }); fig.arms.forEach(a=>{ a.rotation.x=-0.75; });
    const P=[], R=new T.Matrix4().makeRotationY(M.hd), at=(x,yy,z)=>new T.Vector3(x,yy,z).applyMatrix4(R).add(new T.Vector3(M.x, y, M.z)), M4=(x,yy,z,sx,sy,sz,rx,ry,rz)=>{ const v=at(x,yy,z); return bwM(v.x, v.y, v.z, sx, sy, sz, rx||0, (ry||0)+M.hd, rz||0); };
    if(now){   // Dee: a blanket, a shopping cart of bags, a little radio
      P.push(pt(BOX(30,1.2,22), M4(0,0.6,-1,1), 0x3a6a8a), pt(BOX(30.4,1.3,2), M4(0,0.7,4,1), 0xd6452f), pt(BOX(30.4,1.3,2), M4(0,0.7,-6,1), 0xd6452f));
      P.push(pt(BOX(16,10,11), M4(-22,13,-2,1), 0xb8bcc4), pt(BOX(1,13,1), M4(-29.5,6.5,-7,1), 0x8a8e96), pt(BOX(1,13,1), M4(-14.5,6.5,-7,1), 0x8a8e96), pt(BOX(1,13,1), M4(-29.5,6.5,3,1), 0x8a8e96), pt(BOX(1,13,1), M4(-14.5,6.5,3,1), 0x8a8e96));
      for(const [bx,bz,c] of [[-25,-4,0xf0f0ea],[-19,0,0x2a6a3a],[-23,2,0x2c3a6b],[-18,-5,0xe8b030]]) P.push(pt(SPH(8,6), M4(bx,19.5,bz, 3.6,4.2,3.2), c));
      P.push(pt(BOX(6,3.6,2.4), M4(10,1.9,8,1), 0x2a2a30), pt(CYL(0.9,0.9,0.4,10), M4(11.4,2.4,9.25,1, 1,1, Math.PI/2,0,0), 0xc8c8c8), pt(CYL(0.15,0.15,7,4), M4(8,6.5,8,1,1,1,0,0,0.3), 0x8a8a8a));
    } else {   // Mac: a bedroll, his duffel, his old helmet on the sand, a coffee can of embers
      P.push(pt(CYL(3.4,3.4,26,10), M4(0,3.2,-2, 1,1,1, 0,0,Math.PI/2), 0x7a5a3a), pt(CYL(3.5,3.5,1.2,10), M4(-8,3.2,-2, 1,1,1, 0,0,Math.PI/2), 0x3a2a1c), pt(CYL(3.5,3.5,1.2,10), M4(8,3.2,-2, 1,1,1, 0,0,Math.PI/2), 0x3a2a1c));
      P.push(pt(CYL(4.2,4.2,13,10), M4(-17,4.2,-4, 1,1,1, 0,0,Math.PI/2), 0x6a6448), pt(SPH(8,6), M4(-23.5,4.2,-4, 2,4.2,4.2), 0x6a6448), pt(SPH(8,6), M4(-10.5,4.2,-4, 2,4.2,4.2), 0x6a6448));
      P.push(pt(SPH(12,6), M4(13,0.6,7, 4.3,2.4,4.3), 0x5a5a3a), pt(CYL(6.2,6.2,0.5,16), M4(13,0.6,7,1), 0x55553a));
      P.push(pt(CYL(2.3,2.3,4.8,10), M4(4,2.4,15,1), 0x8a8a8a), pt(CYL(1.9,1.9,0.3,10), M4(4,4.7,15,1), 0x2a1a10), pt(CYL(1.1,0.9,2.4,8), M4(-6,1.2,13,1), 0xb8b8b8));
      const gl=new T.Sprite(new T.SpriteMaterial({map:glowTex(), transparent:true, depthWrite:false, blending:T.AdditiveBlending, fog:false})); const gp=at(4,8,15); gl.position.copy(gp); gl.scale.set(16,16,1); gl.visible=false; M.root.add(gl); M.glow=gl;
    }
    M.root.add(mobSolid(P));
  }
  // ---------- talking with them ----------
  function tlTalk(lines, done){ TL.talk={ lines, i:-1, t:0, done }; macShow(false); }
  function tlTalkTick(dt){ const K=TL.talk, M=W.mac; if(!K || !M) return; K.t-=dt; if(K.t>0) return;
    for(;;){ K.i++; if(K.i>=K.lines.length){ TL.talk=null; M.speaking=false; if(K.done) K.done(); return; }
      const [who, txt]=K.lines[K.i]; if(who==='act'){ txt(); continue; }
      const life=clamp(1.9+txt.length*0.05, 2.6, 6);
      if(who==='mac'){ M.speaking=true; sayAt(()=>[M.x, M.y+38, M.z], txt, life, 'ppl', 'tl:mac'); }
      else { M.speaking=false; const B=who==='me' ? me() : who==='mate' ? mate() : birdOf(who); if(B) say(B, txt, life); }
      K.t=life+0.35; BT.t=Math.max(BT.t, 6); return; } }   // (and no idle remarks over the top of it)
  const macName=()=>NOW() ? 'Dee' : 'Mac';
  function macMeet(){ const S=fold();
    if(NOW()) return S.deeN ? [['mac', anyOf(['Hey, it’s my two birds!','Back again, handsome? And your buddy.','There they are. My regulars.'])]]
      : [['mac','Well hey there, handsome. You hungry too?'],['mac','I’m Dee. This is my spot. Has been a long time.'],['me', bl('dee1')],['mac','Go on, sit a while. Nobody bothers us here.']];
    return S.macN ? [['mac', anyOf(['My two pals! Pull up some sand.','There they are. The gull and the crow.','Back again? You two are better company than most.'])]]
      : [['mac','Well now. Visitors.'],['mac','Ambrose McNulty. Private, Seventy-Seventh Division. The Argonne, ’18.'],['mac','Most folks step around me. Birds don’t. I like birds.'],['me', bl('mac1')],['mate', bm('mac2')]]; }
  // what he has to say when they hear him out: picked from where the story stands, the most pressing first
  function macWord(){ const S=fold(), now=NOW(), L=[];
    if(now){
      if(S.macUp) L.push([['mac','I eat at McNulty’s Kitchen most days. Up the boards.'],['mac','The soldier who started it slept right here, they say. This very spot.'],['mac','There’s an old picture of him on the wall. Feeding a gull and a crow!']]);
      else L.push([['mac','An old soldier slept on this spot, way back. The old-timers told me.'],['mac','Died with nothing. Nobody remembers his name.'],['me', bl('mac3')],['mate', bm('mac4')]]);
      if(S.open && !S.match) L.push([['mac','That shut-up savings window up the boards? Money in there nobody ever claimed.'],['mac','Bird money, the old-timers say. Ha!']]);
      if(S.lots.length) L.push([['mac','Some bird trust owns half these shops. Tony and Vinny’s! Like a joke.'],['mac','Their rent pays for the kitchen’s soup, I heard.']]);
      L.push([['mac','Rich folks never look down. You birds and me, we see everything.']], [['mac','Don’t trust the slot machines. House always wins.'],['mac','Unless you know how it all comes out. Nobody does.']]);
      return L; }
    if(!TL.done.cher) L.push([['act',()=>{ TL.done.cher=1; }],['mac','A bird saved my life once.'],['mac','Argonne Forest, October of ’18. We were cut off, the whole battalion. Our own guns shelling us.'],['mac','They sent a pigeon with a message. Shot through, and she still made it.'],['mac','So you two eat first. Always.']]);
    if(S.macUp) L.push([['mac','I’m going to do it, birds. A kitchen. Soup for anybody who’s hungry.'],['mac','McNulty’s Kitchen. Got a stove promised and everything.']]);
    if(!S.open) L.push([['mac','The clerk at the Penny Savings, Finch. He talks to you birds. I’ve seen it.'],['mac','Never laughed at him, me. A man talks to who listens.']]);
    else if(!S.note) L.push([['mac','Finch is soft on the taffy girl. Any fool can see it but the taffy girl.']]);
    if(ROAD.trunk && !roadFound('1929')) L.push([['mac','There’s a knocking up on the Pelican’s roof. All night long.'],['mac','I don’t go near it. I’ve been knocked enough.']]);
    if(Y29()){ L.push(...macWords29(S)); return L; }
    L.push([['mac','You know what a man with sense would do? Buy a lot on these boards. Two dollars!'],['mac','Sand is sand, they say. Not forever, it ain’t.']],
      [['mac','Everybody’s buying stock on margin. Like the trenches: everybody’s sure, right up till the whistle.']],
      [['mac','The fellas up on the Pelican’s roof. The big birds. Stay clear, little ones.']],
      [['mac','Rum boats come in past the Inlet at night. Lights off. I don’t see nothing.']]);
    return L; }
  function macShow(on){ if(!W.hud) return; let el=W.hud.querySelector('.macp');
    if(!on){ if(el) el.classList.remove('on'); TL.panel=false; return; }
    if(!el){ el=document.createElement('div'); el.className='macp'; W.hud.appendChild(el);
      el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-k]'); if(!b || b.disabled) return; e.preventDefault(); macAct(+b.dataset.k); }); }
    TL.panel=true; macDraw(); el.classList.add('on'); }
  function macDraw(){ const el=W.hud && W.hud.querySelector('.macp'); if(!el) return; const S=fold(), H=W.haul||{}, now=NOW(), key=k=>isTouch?'':'<kbd>'+k+'</kbd> ', f=H.food|0; let h='';
    if(now){ const c=H.centsNow|0;
      h+='<h3>Dee</h3><i>Sits by the boards most days, with her radio</i>';
      h+='<button data-k="1"'+(f?'':' disabled')+'>'+key(1)+(f ? 'Share a snack (you carry '+f+')' : 'No snack to share: go and find one')+'</button>';
      h+='<button data-k="2"'+(c>=100?'':' disabled')+'>'+key(2)+(c>=100 ? 'Drop her a dollar' : 'Not a dollar on you')+'</button>';
      h+='<button data-k="3">'+key(3)+'“What’s the word, Dee?”</button>';
      h+='<small>'+(S.macUp ? 'She eats at McNulty’s Kitchen, up the boards.' : 'She can’t understand a word you say. She talks to you anyway.')+'</small>'; }
    else { const c=H.cents|0;
      h+='<h3>Mac</h3><i>Ambrose McNulty · Private, 77th Division · sleeps on the sand by the boards</i>';
      h+='<button data-k="1"'+(f?'':' disabled')+'>'+key(1)+(f ? 'Share a snack (you carry '+f+')' : 'No snack to share: go and find one')+'</button>';
      h+='<button data-k="2"'+(c>=25?'':' disabled')+'>'+key(2)+(c>=25 ? 'Drop him a quarter' : 'Not a quarter on you')+'</button>';
      h+='<button data-k="3">'+key(3)+'Hear him out</button>';
      h+='<small>'+(S.macUp ? 'He means to feed the hungry. See what became of it, on the other side of the pipe.' : S.macN ? 'You have shared with him '+S.macN+' time'+(S.macN===1?'':'s')+'.' : 'He doesn’t speak bird. He talks to birds anyway.')+'</small>'; }
    if(el._h!==h){ el._h=h; el.innerHTML=h; } }   // (written again only when it changes, so a tap is never lost to a redraw)
  function macAct(k){ const M=W.mac; if(!M || !TL.panel || TL.talk || !W.haul) return false; const now=NOW(), H=W.haul, B=me(), S=fold(), kind=now?'dee':'mac', w=seenBy(M.x, M.y, M.z);
    if(k===1){ if(!(H.food>0)) return true; H.food--; haulSave(); hudHaul(true); recAdd(kind, {f:1, x:M.x, z:M.z, w}, B); if(W.au) sfxChime();
      tlTalk([['mac', now ? anyOf(['For me? Aren’t you sweet.','Well, look at that. Breakfast.','Thank you, baby. You keep some for yourself.']) : anyOf(['For me? Well, I’ll be. Thank you, little fella.','Supper! You shouldn’t have.','Half for you, half for me. Fair’s fair.'])]], macAfter); }
    else if(k===2){ const c=now?100:25; if((now ? H.centsNow|0 : H.cents|0)<c) return true; if(now) H.centsNow-=c; else H.cents-=c; haulSave(); hudHaul(true); recAdd(kind, {c, x:M.x, z:M.z, w}, B); if(W.au) sfxCoin(c);
      burst(M.x, M.y+14, M.z+8, 0xf0c040, 6, 20, 0.4, 3);
      tlTalk([['mac', now ? anyOf(['A whole dollar! Bless you, bird.','That’s coffee. Thank you.','Where’d a bird get a dollar? Don’t tell me.']) : anyOf(['Two bits! That’s a hot meal at the mission.','A quarter! Where’d a bird get a quarter?','I’ll pay you back. Someday. Somehow.'])]], macAfter); }
    else if(k===3){ const L=macWord(); const pick=L[TL.hi%L.length]; TL.hi++; tlTalk(pick.slice(), ()=>{}); return true; }
    else return false;
    timeHud(); return true; }
  // after a gift: in 1927, enough of them and Mac has an idea
  function macAfter(){ const S=fold(); if(NOW() || S.macUp || S.macPts<100) return;
    const B=me(); recAdd('macup', {}, B); timeHud();
    tlTalk([['mac','You know what, birds? You gave me an idea.'],['mac','Nobody on these boards should go hungry. Not on my watch.'],['mac','A kitchen. Soup for anybody. McNulty’s Kitchen!'],
      ['act',()=>{ toast('★ The soldier’s kitchen', 'Mac means to feed the hungry on these boards. See what became of it on the other side of the pipe.'); }]], ()=>{}); }

  // ---------- each frame ----------
  function talesTick(dt){ const M=W.mac; if(!M) return;
    const B=me(), r=B.r, t=W.t, now=NOW(), S=fold(), fig=M.fig;
    tlTalkTick(dt);
    // he turns to look at a bird nearby; his mouth moves when he speaks; his embers glow at night
    const d=Math.hypot(r.x-M.x, r.z-M.z), want=d<380 ? clamp(wrapA(Math.atan2(r.x-M.x, r.z-M.z)-M.hd),-1.1,1.1) : Math.sin(t*0.25)*0.35, h=fig.head;
    h.rotation.y+=(want-h.rotation.y)*Math.min(1,3*dt); h.rotation.x+=((d<380 ? clamp(Math.atan2(M.y+30-r.y, Math.max(20,d)),-0.6,0.4)*0.4 : 0.15)-h.rotation.x)*Math.min(1,4*dt);
    fig.mouth.scale.y=M.speaking ? 1+1.5*Math.abs(Math.sin(t*12)) : 1; fig.body.position.y=-14.6+Math.sin(t*1.1)*0.25;
    fig.arms[1].rotation.x=M.speaking ? -1.1+Math.sin(t*5)*0.25 : -0.75;
    if(M.glow){ const n=W.night; M.glow.visible=n>0.25; if(M.glow.visible){ const f=0.8+0.2*Math.sin(t*13)+0.1*Math.sin(t*31); M.glow.scale.set(16*f, 16*f, 1); M.glow.material.opacity=clamp((n-0.25)*2,0,1); } }
    const grounded=B.mode==='ground' && !W.cover && !GATE.ph, near=grounded && d<85;
    const busy=!!(W.don && W.don.talk) || !!(W.finch && (W.finch.talk || W.finch.panel));
    // walked or flown away: the talk stops where it is
    if(TL.talk && (B.mode==='air' || d>160)){ TL.talk=null; M.speaking=false; }
    if(TL.talk && Math.abs(B.v)<1){ const wa=Math.atan2(M.x-r.x, M.z-r.z); r.head=wrapA(r.head+clamp(wrapA(wa-r.head),-1,1)*2.2*dt); }
    if(near && !TL.talk && !busy && !TL.met[W.era]){ TL.met[W.era]=1; birdsReset(6); tlTalk(macMeet(), ()=>{}); }
    // calling out once to a bird that comes close
    if(!M.called && !busy && !TL.talk && d<200 && r.y<M.y+160 && !W.cover){ M.called=true; sayAt(()=>[M.x, M.y+38, M.z], now ? 'Hey, birdies! Come say hi!' : 'Here, birdie! Come keep an old soldier company.', 3, 'ppl', 'tl:mac'); }
    const want2=near && !TL.talk && !busy && !!TL.met[W.era];
    if(want2!==TL.panel) macShow(want2); else if(TL.panel && (TL.drawT=(TL.drawT||0)-dt)<=0){ TL.drawT=0.5; macDraw(); }
    if((TL.talk || TL.panel) && B.mode!=='air') W.camFocus=[M.x, M.y+18, M.z];
  }
  const TALES_CSS=`
  #acw .macp{position:absolute;left:12px;top:104px;width:min(310px,84vw);background:#fbf4e4;border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:9px 13px 10px;pointer-events:auto;display:none;}
  #acw .macp.on{display:block;}
  #acw .macp h3{margin:0;font:400 16px/1.2 Monoton,serif;color:#8a5a32;}
  #acw .macp i{display:block;font:italic 400 13px/1.3 "Bodoni Moda",serif;margin-bottom:6px;}
  #acw .macp button{display:block;width:100%;margin:0 0 6px;text-align:left;border-radius:9px;font-size:13px;line-height:1.25;padding:7px 10px;min-height:0;box-shadow:2px 2px 0 #141016;}
  #acw .macp button[disabled]{opacity:.45;cursor:default;}
  #acw .macp kbd{font:700 11px/1 "Space Mono",monospace;background:#141016;color:#f3e3c0;border-radius:4px;padding:2px 5px;margin-right:3px;}
  #acw .macp small{display:block;margin-top:5px;font:italic 400 12px/1.3 "Bodoni Moda",serif;opacity:.8;}
  #acw.touch .macp{left:50%;transform:translateX(-50%);top:58px;}
  @media (max-height:440px){ #acw .macp{padding:6px 11px 7px;} #acw .macp h3{font-size:14px;} #acw .macp i{font-size:12px;margin-bottom:4px;} #acw .macp button{padding:5px 9px;margin-bottom:4px;font-size:12.5px;} #acw .macp small{margin-top:3px;font-size:11px;} }
  `;
