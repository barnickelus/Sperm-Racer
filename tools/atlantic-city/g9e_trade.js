  // ---------- THE TRADE: cheap things from today, marvels in 1927 ----------
  // Money belongs to its year (g2_finds), so what is made over here is no good back there. What does travel is things.
  // Low Tide Pawn sells odds and ends for a few of today's dollars: a pocket radio, a solar calculator, a quartz watch,
  // ballpoint pens, nylons, a bottle of the real stuff, a flashlight. Carried down the pipe (three to a sack), most of them
  // are things nobody in 1927 has seen, and the Don's fence, a magpie named Augie Gazza on the Hotel Pelican's terrace,
  // buys them in big old bills, less the family's cut. Each sale warms things up with the revenue men ("heat"), and the
  // same kind fetches less each time this week. The prices are from what such things cost then (HISTORY.md, "The trade"),
  // in the game's own round numbers; every name here is the game's own.
  const MARVELS={
    radio:{ buy:1500, p27:3500, heat:22, name:'a pocket radio', many:'pocket radios', what:'A radio the size of a sandwich. It plays the 1927 stations, too.' },
    calc: { buy:500,  p27:2500, heat:18, name:'a solar calculator', many:'solar calculators', what:'Does sums by sunlight. In 1927 an adding machine costs a hundred dollars.' },
    watch:{ buy:1500, p27:1200, heat:8,  name:'a quartz wristwatch', many:'quartz wristwatches', what:'A plain face, and it never needs winding. A good wristwatch costs $47.50 in 1927.' },
    pens: { buy:300,  p27:600,  heat:4,  name:'a box of ballpoint pens', many:'boxes of ballpoint pens', what:'Ten pens that never need an ink bottle. Nobody sells one till 1945.' },
    nylon:{ buy:600,  p27:400,  heat:1,  name:'three pairs of nylons', many:'nylons, three pairs at a time', what:'Smoother than silk, and nobody can tell. Nylon isn’t invented till the thirties.' },
    hooch:{ buy:1400, p27:400,  heat:6,  name:'a bottle of real bourbon', many:'bottles of real bourbon', what:'The real stuff, sealed. In 1927 it’s against the law.' },
    torch:{ buy:500,  p27:150,  heat:3,  name:'a flashlight', many:'flashlights', what:'Bright, but 1927 has flashlights already, at a dollar and up.' } };
  const MV_ORDER=['radio','calc','watch','pens','nylon','hooch','torch'];
  // the rules, in one place (cents; seconds of play; a game day is DAY seconds)
  // (tuned on a simulation of players looking for loops: HISTORY.md, "The trade")
  const TRD={ SACK:3, CUT:0.2, PROT:0.3, DAY:720, WEEK:5, PAPER:5000, GOLD:2, GLUT:0.75, GLUT_DAY:2, Y29:0.6, COOL:1/8,
    SNOOP:40, SHUT:70, RAID:95, CREW:4, WAGE:100, SIGN:100, SKUA_V:210, SKUA_PAY:0.84, WAR:1000, FINE:500, LOW:150 };
  const mvName=id=>MARVELS[id] ? MARVELS[id].name : 'something';
  const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);

  // ---------- the trade's own book, kept with the haul ----------
  function trS(){ const H=W.haul; if(!H) return null; const t=H.tr && typeof H.tr==='object' ? H.tr : (H.tr={});
    for(const k of ['clk','heat','sold','take','riv','crew','paidAt','donUntil','trib','skuaN','robbed','raids','hired','lowUntil','protUntil','hatD','snoopD','goldD']) if(!(isFinite(t[k]) && t[k]>=0)) t[k]=0;
    if(!t.glut || typeof t.glut!=='object') t.glut={}; if(!Array.isArray(t.pw)) t.pw=[]; if(!Array.isArray(t.gw)) t.gw=[];
    if(['alone','prot','crew'].indexOf(t.path)<0) t.path=t.riv>=2 ? 'alone' : ''; if(['','respect','squeeze','freeze','war'].indexOf(t.don||'')<0) t.don='';
    if(!Array.isArray(H.sack)) H.sack=[]; H.sack=H.sack.filter(k=>MARVELS[k]); return t; }
  const sackCap=()=>{ const t=trS(); return TRD.SACK+(t ? t.crew|0 : 0); };
  function sackHud(){ const H=W.haul, t=trS(); if(!H || !t) return ''; const n=H.sack.length;
    let s=n ? ' · sack '+n+'/'+sackCap() : ''; if(!NOW() && t.heat>=8) s+=' · heat '+'▮'.repeat(Math.min(5, Math.ceil(t.heat/20)))+'▯'.repeat(Math.max(0, 5-Math.ceil(t.heat/20))); return s; }
  function sackLine(){ const H=W.haul; if(!H || !H.sack || !H.sack.length) return ''; return '. In the sack: '+H.sack.map(mvName).join(', '); }
  // the same kind fetches less each time: a glut wears off at one sale's worth a game day
  function glutN(id){ const t=trS(), g=t && t.glut[id]; if(!g) return 0; return Math.max(0, (g.n||0)-(t.clk-(g.at||0))*TRD.GLUT_DAY/TRD.DAY); }
  function glutAdd(id){ const t=trS(); t.glut[id]={n:glutN(id)+1, at:t.clk}; }
  // the pawn shop's appetite this game week: paper by face value, gold by the piece
  const weekAgo=()=>trS().clk-TRD.DAY*TRD.WEEK;
  function paperWeek(){ const t=trS(); if(!t) return 0; const a=weekAgo(); t.pw=t.pw.filter(e=>e[0]>=a); return t.pw.reduce((s,e)=>s+e[1],0); }
  function paperRate(f0, face){ if(!(face>0)) return 1; const P=TRD.PAPER, tiers=[[0,P,1],[P,2*P,0.5],[2*P,Infinity,0.25]]; let got=0;
    for(const [a,b,r] of tiers){ const lo=Math.max(a,f0), hi=Math.min(b,f0+face); if(hi>lo) got+=(hi-lo)*r; } return got/face; }
  function paperSold(face){ const t=trS(); if(t && face>0){ t.pw.push([t.clk, face]); } }
  function goldWeek(){ const t=trS(); if(!t) return 0; const a=weekAgo(); t.gw=t.gw.filter(e=>e[0]>=a); return t.gw.reduce((s,e)=>s+e[1],0); }
  const goldRate=k=>k<TRD.GOLD ? 1 : k<2*TRD.GOLD ? 0.5 : 0;   // (two at full price, two at half, then no more this week)
  function goldSold(n){ const t=trS(); if(t && n>0) t.gw.push([t.clk, n]); }
  // heat: the revenue men's interest; it cools while they play, wherever they are
  function heatAdd(v){ const t=trS(); if(!t) return; t.heat=clamp(t.heat+v, 0, 100); hudHaul(); }

  // ---------- today: the odds and ends at Low Tide Pawn ----------
  // four kinds on any game day (the case is restocked every morning), each a few of today's dollars
  function stockToday(){ const t=trS(), d=Math.floor((t ? t.clk : 0)/TRD.DAY); const L=MV_ORDER.slice(), out=[];
    let s=(d*2654435761+17)>>>0; while(out.length<4 && L.length){ s=(s*1103515245+12345)>>>0; out.push(L.splice(s%L.length,1)[0]); }
    if(!out.includes('radio') && d%2===0) out[0]='radio';   // (the radio every other day: the best of them)
    return out.sort((a,b)=>MV_ORDER.indexOf(a)-MV_ORDER.indexOf(b)); }
  const PAWN_BUY={ radio:'A pocket radio. Fifteen bucks. Batteries included, no refunds.', calc:'A calculator. Solar. Five bucks. Don’t ask me why a bird needs math.',
    watch:'Quartz watch. Keeps better time than I do.', pens:'Ballpoints, box of ten. Three bucks. Sign something nice.', nylon:'Nylons? For a crow? I don’t judge, honey.',
    hooch:'Bourbon. You’re over twenty-one, right? In bird years?', torch:'A flashlight. For finding your way home, sweetheart.' };
  function pawnBuy(id){ const H=W.haul, m=MARVELS[id], n=PWR.npcs[0]; if(!H || !m || IN.talk) return; trS();
    if(H.sack.length>=sackCap()){ hint('The sack is full: three things at most'+((trS().crew|0) ? ' (and one more for each of your boys)' : '')); return; }
    if((H.centsNow|0)<m.buy){ hint('Not enough of today’s money for that'); return; }
    H.centsNow-=m.buy; H.sack.push(id); haulSave(); hudHaul(true); if(W.au) sfxCoin(100);
    if(n) sayAt(()=>[n.x, n.y+46, n.z], PAWN_BUY[id], 3, 'ppl', 'in:pawn');
    const B=me(), first=!H.tr.bought; H.tr.bought=(H.tr.bought|0)+1;
    if(first) toast('★ '+cap1(m.name)+', in the sack', 'Cheap today. In 1927 nobody has seen one. Take it down the pipe to the Don’s fence, on the Hotel Pelican’s terrace.');
    else toast(cap1(m.name)+', in the sack', m.what);
    setTimeout(()=>{ if(IN.room===PWR && W.on) say(B, B.gull ? anyOf(['Fifteen bucks here. In 1927? A fortune.','Vin, this thing would knock ’em dead in ’27.']) : anyOf(['Buy low in the future, sell high in the past.','Tony. I love a pawn shop.']), 2.6); }, 2400);
    pawnDraw(); }
  function pawnStockHtml(key){ const H=W.haul||{}, L=stockToday(), full=(H.sack||[]).length>=sackCap(), c=H.centsNow|0;
    let h='<h4>Odds and ends, for sale</h4>';
    L.forEach((id,i)=>{ const m=MARVELS[id]; h+='<button data-k="'+(i+3)+'"'+(full || c<m.buy ? ' disabled' : '')+'>'+key(i+3)+'Buy '+esc(m.name)+' · '+cash(m.buy)+'</button>'; });
    h+='<small>In the sack: '+((H.sack||[]).length ? H.sack.map(mvName).join(', ') : 'nothing')+' ('+(H.sack||[]).length+' of '+sackCap()+')</small>';
    return h; }

  // ---------- 1927 and 1929: Augie Gazza, the Don's fence ----------
  // A magpie (they collect shiny things) in a jeweller's loupe, on an open steamer trunk at the far end of the Don's terrace.
  function makeMagpie(){
    const root=new T.Group(), body=pivot(root,0,0,0), BK=0x16161c, WH=0xf2f0ea, SH=0x1c2a48;
    body.add(mobSolid([ pt(SPH(14,10), bwM(0,11,0, 5.4,5.4,8.2), BK), pt(SPH(12,8), bwM(0,9.6,1.6, 4.6,4.4,6), WH),
      pt(SPH(), bwM(-5,13,-1.5, 1.7,2.8,5), WH), pt(SPH(), bwM(5,13,-1.5, 1.7,2.8,5), WH),
      pt(SPH(), bwM(-5.3,12.4,-3.5, 2,4,8.5), SH), pt(SPH(), bwM(5.3,12.4,-3.5, 2,4,8.5), SH),
      pt(BOX(3.4,0.8,17), bwM(0,10,-16, 1,1,1, 0.32,0,0), 0x1f4a52), pt(BOX(2.6,0.9,5), bwM(0,7.6,-23.5, 1,1,1, 0.32,0,0), 0x2a6a62),
      pt(CYL(0.55,0.55,4.4,6), bwM(-1.7,2.6,0.6,1), 0x141016), pt(CYL(0.55,0.55,4.4,6), bwM(1.7,2.6,0.6,1), 0x141016),
      pt(BOX(2.4,0.5,3.4), bwM(-1.7,0.4,1.6,1), 0x141016), pt(BOX(2.4,0.5,3.4), bwM(1.7,0.4,1.6,1), 0x141016),
      pt(BOX(5.6,0.5,0.5), bwM(0,10.4,7.2, 1,1,1, 0,0,0.3), 0xe8b93a), pt(SPH(8,6), bwM(2.6,9.6,7.1, 0.9,0.9,0.5), 0xe8b93a) ]));
    const head=pivot(body, 0,17,4.2);
    head.add(mobSolid([ pt(SPH(12,10), bwM(0,1.5,0.8, 3.2,3.2,3.6), BK), pt(new T.ConeGeometry(1.1,4.6,8), bwM(0,1.1,5.4, 1,1,1, Math.PI/2,0,0), 0x141016),
      pt(SPH(8,6), bwM(-1.9,2.3,2.6, 0.75,0.75,0.75), 0x2a1c14), pt(SPH(6,4), bwM(-2.1,2.4,2.9, 0.4,0.4,0.4), 0xfaf6e8),
      pt(CYL(1.25,1.25,1.8,12), bwM(2.0,2.3,3.2, 1,1,1, Math.PI/2,0,0.35), 0xc89030), pt(CYL(1.0,1.0,1.9,12), bwM(2.0,2.3,3.25, 1,1,1, Math.PI/2,0,0.35), 0xbfe0f0) ]));
    root.scale.setScalar(0.62);
    return {root, body, head};
  }
  function makeTrunk(){ return mobSolid([ pt(BOX(26,12,15), bwM(0,6,0,1), 0x7a4a26), pt(BOX(26.6,1.4,15.6), bwM(0,6,0,1), 0x3a2a1c), pt(BOX(26.6,1.2,15.6), bwM(0,11.6,0,1), 0xc89030),
    pt(BOX(1.4,12.4,1.4), bwM(-12.8,6,7.4,1), 0xc89030), pt(BOX(1.4,12.4,1.4), bwM(12.8,6,7.4,1), 0xc89030), pt(BOX(4,3,1), bwM(0,9,7.8,1), 0xc89030),
    pt(BOX(26,15,1.6), bwM(0,19,-8.4, 1,1,1, -0.28,0,0), 0x6a4022), pt(BOX(22,11,0.6), bwM(0,19,-7.5, 1,1,1, -0.28,0,0), 0x7a1a2a),
    pt(SPH(8,6), bwM(-7,12.6,1, 1.6,1.6,1.6), 0xe8b93a), pt(SPH(8,6), bwM(-3.5,12.8,-2, 1.3,1.3,1.3), 0xdfe3e8), pt(CYL(2.2,2.2,0.8,12), bwM(6,12.8,2, 1,1,1, 0.4,0,0), 0xe8b93a),
    pt(new T.TorusGeometry(1.6,0.45,6,12), bwM(8.5,12.6,-3, 1,1,1, Math.PI/2,0,0), 0xe8b93a), pt(BOX(5,1.4,3.4), bwM(0,12.6,4,1), 0xbfe0dc) ]); }
  const AUG={ panel:null, mood:null, moodT:-99, hello:false };
  function augieAt(){ const A=W.don && W.don.augie; return A ? [A.x, A.y+30, A.z] : [0,0,0]; }
  function buildAugie(){ const D=W.don; if(!D) return; const x=D.x-104, z=-100, y=groundAt(x,z);
    const tr=makeTrunk(); tr.position.set(x,y,z); tr.rotation.y=0.25; D.root.add(tr);
    const M=makeMagpie(); M.root.position.set(x+4, y+12, z+3); M.root.rotation.y=0.35; D.root.add(M.root);
    D.augie={x, y, z, M, trunk:tr}; mobAt.augie=augieAt; }
  // what the fence offers for each thing in the sack, in cents, before the family's cut
  function fenceOffers(){ const H=W.haul, t=trS(), L=[], seen={}; const mood=AUG.mood||{f:1};
    for(const id of H.sack){ const m=MARVELS[id]; const n=glutN(id)+(seen[id]|0); seen[id]=(seen[id]|0)+1;
      let p=m.p27*Math.pow(TRD.GLUT, n)*(Y29() ? TRD.Y29 : 1)*((mood.k===id || !mood.k) && !(mood.f<1 && n>=1) ? mood.f : 1); L.push({id, c:Math.max(5, Math.round(p/5)*5), n}); }
    return L; }
  function tradeCut(){ const t=trS(), pr=t.pc>0 ? t.pc : TRD.PROT; return t.path==='prot' || t.clk<t.protUntil ? pr : TRD.CUT+(t.path==='crew' ? t.trib : 0); }
  // the fence's mind, once a visit: how he feels about what they bring (g_mind's drives, if there; else a plain coin toss)
  function augieMood(){ const H=W.haul, t=trS(); if(AUG.mood && W.t-AUG.moodT<90) return AUG.mood;
    const top=H.sack.slice().sort((a,b)=>MARVELS[b].p27-MARVELS[a].p27)[0]||null, g=top ? glutN(top) : 0;
    let r=npcRespond('augie', 'offer', {heat:t.heat, glut:g})||'pay_full';
    if(t.heat>=TRD.SHUT) r='refuse_hot';
    AUG.mood={r, k:top, f:r==='haggle' ? 0.85 : r==='premium' ? 1.15 : 1}; AUG.moodT=W.t; return AUG.mood; }
  // pay out in big old bills, the biggest first, and the change in ones and coin
  function oldPay(H, c){ H.cents=(H.cents|0)+c; const O=H.old||(H.old={}); let d=Math.floor(c/100);
    for(const [k,f] of [['b20',20],['b10',10],['b5',5]]){ const n=Math.floor(d/f); if(n){ O[k]=(O[k]|0)+n; d-=n*f; } }
    if(d>0) O.bills=(O.bills|0)+d*100; }
  function fenceSell(){ const H=W.haul, t=trS(), D=W.don; if(!H || !H.sack.length || !D || D.talk) return;
    if(fenceShut()) return;
    const L=fenceOffers(), gross=L.reduce((a,l)=>a+l.c,0), cut=Math.round(gross*tradeCut()); let net=gross-cut, heat=0;
    for(const l of L){ glutAdd(l.id); heat+=MARVELS[l.id].heat; }
    t.sold+=L.length; const first=!t.take; H.sack=[];
    const raid=t.heat+heat>=TRD.RAID; if(raid){ net=Math.round(net/2); t.raids++; }
    t.take+=net; oldPay(H, net); t.heat=raid ? 60 : clamp(t.heat+heat, 0, 100); AUG.mood=null;
    haulSave(); hudHaul(true); if(W.au){ sfxCoin(net); sfxChime(); }
    burst(D.augie.x, D.augie.y+16, D.augie.z, 0x7cae6a, 14, 30, 0.6, 3);
    if(raid){ t.lowUntil=t.clk+TRD.LOW; raidNow(); }
    else talk([['augie', anyOf(['Pleasure. Big bills, the way the Don likes ’em.','Count it. Go on, I don’t mind.','Nice doing business. Tell nobody.'])],
      ...(cut ? [['don', anyOf(['And the family’s piece. Grazie.','The family thanks you.','Nicky. The envelope.'])]] : []),
      ['me', ()=>me().gull ? anyOf(['Fifteen bucks in, a fortune out.','Vin, we’re rich in two centuries.']) : anyOf(['The future’s junk is the past’s treasure.','Tony. I love this business.'])]]);
    toast(first ? '★ Sold, to the Don’s fence' : 'Sold, to Augie Gazza', money(net)+' in big old bills'+(cut ? ', after the family’s cut of '+money(cut) : '')+'.'+(raid ? ' Then the whistles: a raid! Half of it lost in the scramble.' : ''));
    if(!raid && t.heat>=TRD.SNOOP && t.heat-heat<TRD.SNOOP) setTimeout(()=>{ if(W.on && !NOW()) toast('Heat','People are talking. A revenue man is asking questions on the boards below the Pelican.'); }, 5200);
    if(first && t.riv===0){ t.riv=1; t.rivT=t.clk; }   // (and somebody at the Inlet hears about it: the rivals)
    tpDraw(); }
  function fenceShut(){ const t=trS(); return t.clk<t.lowUntil || t.heat>=TRD.SHUT || donCold() || !!(AUG.mood && AUG.mood.r==='refuse_hot' && W.t-AUG.moodT<90); }
  // the raid: whistles, Augie under the lid, the Don none too pleased
  function raidNow(){ const D=W.don; if(!D) return; if(sfxOK()){ const t=actx.currentTime; for(let i=0;i<4;i++){ note(W.au.out,'square',hz(31),t+i*0.42,0.18,0.03); note(W.au.out,'square',hz(34),t+i*0.42+0.2,0.18,0.03); } }
    const nr=npcRespond('nicky','raid'); talk([['augie','Raid! Scatter!'], ['nicky', npcLine('nicky', nr)||'Coppers! Everybody act natural.'], ['don','What did I say? Too much, too fast.'], ['don','Lay low. Come back when it’s quiet.']]); }

  // ---------- the gold piece: Mr. Finch hands one over for twenty dollars of paper, at par ----------
  // (gold is $20.67 an ounce in 1927 and 1929, and some $3,700 today: a gold piece carried forward is a fortune; HISTORY.md)
  const cashFace=O=>['nickel','dime','quarter','bills','b5','b10','b20','dollar'].reduce((a,k)=>a+(O[k]|0)*(k==='bills' ? 1 : OLD[k].face), 0);
  const goldDay=()=>Math.floor(trS().clk/TRD.DAY)+1;
  const goldToday=()=>{ const t=trS(); return !!t && t.goldD===goldDay(); };   // (Mr. Finch lets go of one a day)
  const goldNote=()=>goldToday() ? ' (one a day: come back tomorrow)' : '';
  function goldCan(){ const H=W.haul; if(!H || goldToday()) return false; oldFix(H); const O=H.old||{}; return cashFace(O)+Math.max(0,(H.cents|0)-oldFace(O))>=2000; }
  function goldBuy(){ const H=W.haul; if(!goldCan()) return false; const O=H.old; O.gold=(O.gold|0)+1; oldFix(H); haulSave(); hudHaul(true);
    const first=!(trS().goldN|0); trS().goldN=(trS().goldN|0)+1; trS().goldD=goldDay(); haulSave(); if(W.au) sfxCoin(2000);
    if(first) toast('★ A twenty-dollar gold piece', 'Twenty dollars of paper for a coin of gold, at par. Nearly an ounce of it. See what it fetches on the other side of the pipe.');
    return true; }
  const goldFace=H=>((H.old && H.old.gold)|0)*2000;

  // ---------- the panel on the terrace (and the others like it: g9e below) ----------
  const TP={ kind:null };
  function tpShow(kind){ if(!W.hud) return; let el=W.hud.querySelector('.tpan');
    if(!kind){ if(el) el.classList.remove('on'); TP.kind=null; return; }
    if(!el){ el=document.createElement('div'); el.className='tpan'; W.hud.appendChild(el);
      el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-k]'); if(!b || b.disabled) return; e.preventDefault(); tpAct(+b.dataset.k); }); }
    TP.kind=kind; tpDraw(); el.classList.add('on'); }
  function tpDraw(){ const el=W.hud && W.hud.querySelector('.tpan'); if(!el || !TP.kind || !W.haul) return; const H=W.haul, t=trS(), key=k=>isTouch?'':'<kbd>'+k+'</kbd> '; let h='';
    if(TP.kind==='fence'){ const mood=augieMood(), L=fenceOffers(), gross=L.reduce((a,l)=>a+l.c,0), cut=Math.round(gross*tradeCut()), shut=fenceShut();
      h+='<h3>Augie Gazza</h3><i>The Don’s eye for shiny things · he pays in big old bills</i>';
      if(L.length) h+='<ul>'+L.map(l=>'<li><span>'+esc(cap1(mvName(l.id)))+(l.n>=1 ? ' (he’s got some)' : '')+'</span><b>'+money(l.c)+'</b></li>').join('')+'</ul>';
      else h+='<p class="bal">Nothing in the sack. He wants things nobody here has ever seen.</p>';
      h+='<button data-k="1"'+(L.length && !shut ? '' : ' disabled')+'>'+key(1)+(shut ? (donCold() ? 'The Don says no business' : trS().clk<trS().lowUntil ? 'Augie’s lying low after the raid' : t.heat>=TRD.SHUT ? 'Too hot to sell: let it cool' : 'Augie won’t touch it today: too warm for him') : L.length ? 'Sell the sack · '+money(gross-cut)+(cut ? ' (the family’s cut: '+money(cut)+')' : '') : 'Nothing to sell: bring something from today')+'</button>';
      h+='<button data-k="2">'+key(2)+'“What sells, Augie?”</button>';
      h+='<small>'+(Y29() ? 'Since the crash nobody’s buying: half price, near enough. ' : '')+'Heat '+Math.round(t.heat)+' of 100'+(t.heat>=TRD.SNOOP ? ': the revenue men are asking around' : '')+'. Sold here so far: '+t.sold+' thing'+(t.sold===1?'':'s')+' for '+money(t.take)+'.</small>'; }
    else if(typeof tpDrawMore==='function') h=tpDrawMore(TP.kind, key);
    if(el._h!==h){ el._h=h; el.innerHTML=h; } }
  function tpAct(k){ if(!TP.kind) return false; if(TP.kind==='fence'){ if(k===1) fenceSell(); else if(k===2) augieTips(); else return false; return true; }
    return typeof tpActMore==='function' ? tpActMore(TP.kind, k) : false; }
  function augieTips(){ const D=W.don; if(!D || D.talk) return;
    talk([['augie', anyOf(['Things nobody’s seen. Music with no wires. Sums with no crank.','I pay for the new. The newer the better.'])],
      ['augie', 'A radio that fits in your pocket? I’d pay thirty-five for that. A box that does sums in the sun? Twenty-five.'],
      ['augie', 'Flashlights, forget it. Five-and-dime’s full of ’em. Hooch, everybody’s got hooch.'],
      ['augie', 'And don’t bring me the same thing every day. Three of a kind and I’m the one stuck with ’em.'],
      ['don', 'And keep it quiet. Quiet is money.']]); }

  // ---------- the rivals: skuas from the Inlet ----------
  // Skuas are the sea birds that rob other birds of their catch in flight. A gang of them hangs about the crates at the far
  // end of the boards, by the Inlet, where the rum boats come in. After the birds' first sale to the fence, they notice; Sal
  // brings word; the Don offers the family's protection. From then on the birds go one of three ways, and may change:
  // on their own (the skuas come after what they carry), under the family's protection (a bigger cut, no skuas), or with a
  // crew of their own (pigeons, hired by the day, who carry and fight; the Don takes that as he takes it, by his nature).
  const SKB={ name:'Captain Scuff', short:'the Captain', x:6420, z:236 };
  function makeSkua(boss){
    const root=new T.Group(), body=pivot(root,0,0,0), BR=0x5a4636, DK=0x3e3026;
    body.add(mobSolid([ pt(SPH(14,10), bwM(0,12,0, 6,6,10), BR), pt(SPH(12,8), bwM(0,10.5,2, 5,5,6.5), 0x7a6250),
      pt(BOX(6,1,8), bwM(0,10,-11, 1,1,1, 0.2,0,0), DK), pt(CYL(2.6,3,2.6,10), bwM(0,16.6,3.6, 1,1,1, 0.3,0,0), 0xb8302a), pt(BOX(1.6,4,0.6), bwM(1.6,14.4,6.4, 1,1,1, 0.3,0,0.3), 0xb8302a),
      pt(CYL(0.7,0.7,4,6), bwM(-2,2.6,0.5,1), 0x2a2420), pt(CYL(0.7,0.7,4,6), bwM(2,2.6,0.5,1), 0x2a2420), pt(BOX(3,0.5,4), bwM(-2,0.5,1.5,1), 0x2a2420), pt(BOX(3,0.5,4), bwM(2,0.5,1.5,1), 0x2a2420) ]));
    const head=pivot(body, 0,19,5);
    const hp=[ pt(SPH(12,10), bwM(0,1.4,0.8, 3.4,3.3,3.8), DK), pt(CYL(0.9,1.3,4.4,8), bwM(0,0.6,5.2, 1,1,1, Math.PI/2,0,0), 0x2a2420), pt(SPH(8,6), bwM(0,-0.2,7.3, 0.9,1.1,0.9), 0x2a2420),
      pt(SPH(8,6), bwM(-2.2,2.2,2.4, 0.8,0.8,0.8), 0xd8c070), pt(SPH(8,6), bwM(2.2,2.2,2.4, 0.8,0.8,0.8), 0xd8c070), pt(SPH(6,4), bwM(-2.5,2.2,2.8, 0.4,0.4,0.4), 0x141016), pt(SPH(6,4), bwM(2.5,2.2,2.8, 0.4,0.4,0.4), 0x141016),
      pt(BOX(3,0.5,1), bwM(-1.6,3.4,2.8, 1,1,1, 0,0,-0.35), 0x141016), pt(BOX(3,0.5,1), bwM(1.6,3.4,2.8, 1,1,1, 0,0,0.35), 0x141016) ];
    if(boss) hp.push(pt(CYL(3.6,3.6,2.6,14), bwM(0,5,0.4,1), 0x1c2240), pt(CYL(3.7,3.7,0.6,14), bwM(0,6.4,0.4,1), 0xf2f0ea), pt(BOX(5,0.5,3), bwM(0,3.9,3.8, 1,1,1, 0.2,0,0), 0x141016), pt(CYL(0.25,0.25,4,4), bwM(1.4,-0.4,6.8, 1,1,1, 1.3,0.4,0), 0xe8d8b0));
    else hp.push(pt(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2), bwM(0,3.6,0.6, 3.5,1.4,3.9), 0x3a3440), pt(BOX(4.4,0.45,2.6), bwM(0,3.8,4.2, 1,1,1, 0.12,0,0), 0x2a2834));
    head.add(mobSolid(hp));
    const fold=[-1,1].map(s=>{ const p=pivot(body, s*5.8,14,-1); p.add(mobSolid([ pt(SPH(10,8), bwM(0,-1.5,-3, 2.2,4.8,10), BR), pt(BOX(2.4,0.9,4), bwM(s*0.4,-2.6,-9, 1,1,1, 0,0,0), 0xf2f0ea) ])); return p; });
    const spread=[-1,1].map(s=>{ const p=pivot(body, s*5,14.5,0); p.add(mobSolid([ pt(BOX(19,0.9,8.5), bwM(s*9.5,0,-1,1), BR), pt(BOX(5,1,6.5), bwM(s*16,0,-2.4,1), DK), pt(BOX(3,1.05,4.6), bwM(s*14.5,0,-1.6,1), 0xf2f0ea) ]));
      p.visible=false; p.userData.s=s; return p; });
    root.scale.setScalar(boss ? 0.64 : 0.56);
    return {root, body, head, fold, spread};
  }
  // a pigeon of the birds' own crew: Sal's sort, in a flat cap
  function makeCrewBird(i){
    const C=[[0x9aa4b4,0x5f9a86],[0x8a8a94,0x8a6a9a],[0xb4b0a8,0x5f8a9a],[0x6a7080,0x6a9a6a]][i%4], CAP=[0x4a4652,0x6a3a2a,0x2f4a3a,0x5a5040][i%4];
    const root=new T.Group(), body=pivot(root,0,0,0);
    body.add(mobSolid([ pt(SPH(12,10), bwM(0,11,0, 6.5,6.5,9.5), C[0]), pt(SPH(10,8), bwM(0,16,3, 4.2,4.6,4.2), C[1]),
      pt(BOX(5,1,7), bwM(0,9,-10, 1,1,1, 0.25,0,0), 0x7a8494), pt(CYL(0.6,0.6,4,6), bwM(-1.8,3,0.5,1), 0xd06a6a), pt(CYL(0.6,0.6,4,6), bwM(1.8,3,0.5,1), 0xd06a6a) ]));
    const head=pivot(body, 0,19,4);
    head.add(mobSolid([ pt(SPH(10,8), bwM(0,1.5,1, 3,3,3.4), C[0]), pt(SPH(8,6), bwM(-2.2,2.2,2, 0.9,0.9,0.9), 0xe8762a), pt(SPH(8,6), bwM(2.2,2.2,2, 0.9,0.9,0.9), 0xe8762a),
      pt(new T.ConeGeometry(0.75,3.4,6), bwM(0,0.9,5.4, 1,1,1, Math.PI/2,0,0), 0x3a3440),
      pt(new T.SphereGeometry(1,12,6,0,Math.PI*2,0,Math.PI/2), bwM(0,3.6,0.9, 3.4,1.5,3.8), CAP), pt(BOX(4.4,0.45,2.8), bwM(0,3.8,4.4, 1,1,1, 0.12,0,0), CAP) ]));
    const fold=[-1,1].map(s=>{ const p=pivot(body, s*5.4,13.5,0); p.add(mobSolid([ pt(SPH(10,8), bwM(0,-1.5,-3, 2,4.5,9), C[0]) ])); return p; });
    const spread=[-1,1].map(s=>{ const p=pivot(body, s*4.6,14,0); p.add(mobSolid([ pt(BOX(15,0.8,7.5), bwM(s*7.5,0,-1,1), C[0]), pt(BOX(5,0.9,6), bwM(s*13,0,-2.4,1), 0x6a7484) ])); p.visible=false; p.userData.s=s; return p; });
    root.scale.setScalar(0.5);
    return {root, body, head, fold, spread, x:0, y:0, z:0, hd:0};
  }
  function wingsTo(M, fly, t, k){ for(const w of M.fold) w.visible=!fly; for(const w of M.spread){ w.visible=fly; if(fly) w.rotation.z=w.userData.s*Math.sin(t*(k||14))*0.75; } M.body.rotation.x=fly ? 0.15 : 0; }
  // the crates at the end of the boards, the Captain on top, a rum boat off the Inlet
  function makeCrates(){ const P=[]; for(const [x,y,z,r] of [[0,0,0,0],[15,0,3,0.3],[6,11,1,0.15],[-14,0,-4,-0.2]]) P.push(pt(BOX(14,11,11), bwM(x,y+5.5,z, 1,1,1, 0,r,0), 0x8a6238), pt(BOX(14.4,1,11.4), bwM(x,y+8,z, 1,1,1, 0,r,0), 0x5a3a22));
    P.push(pt(CYL(4,4,9,12), bwM(-26,4.5,6,1), 0x6a4a2a), pt(CYL(4.2,4.2,0.8,12), bwM(-26,7,6,1), 0x3a3440), pt(CYL(4.2,4.2,0.8,12), bwM(-26,2,6,1), 0x3a3440)); return mobSolid(P); }
  function makeRumBoat(){ return mobSolid([ pt(BOX(26,10,90), bwM(0,3,0,1), 0x3a3a42), pt(new T.ConeGeometry(13,26,4), bwM(0,3,58, 1,0.38,1, Math.PI/2,Math.PI/4,0), 0x3a3a42),
    pt(BOX(27,1.6,92), bwM(0,8.4,2,1), 0xd8d0c0), pt(BOX(16,13,22), bwM(0,15,-12,1), 0xe8e0d0), pt(BOX(17,1.6,23), bwM(0,22,-12,1), 0x5a3a22),
    pt(BOX(8,6,8), bwM(-6,12,22,1), 0x8a6238), pt(BOX(8,6,8), bwM(5,12,26,1), 0x8a6238), pt(CYL(0.7,0.7,26,6), bwM(0,30,8,1), 0x5a3a22) ]); }

  // ---------- the Don's terms, the news Sal brings, and what the Don makes of it ----------
  const donCold=()=>{ const t=trS(); if(!t) return false; return t.don==='war' || (t.don==='freeze' && t.clk<t.donUntil) || (t.owe|0)>0; };
  const pathName=t=>t.path==='prot' ? 'under the family’s protection' : t.path==='crew' ? 'with a crew of '+t.crew+' pigeon'+(t.crew===1?'':'s') : 'on your own';
  // the Don hears: about the birds' own crew, or a sale to the skuas
  function donHears(what, c){ const t=trS(); let r;
    if(what==='crew') r=npcRespond('don','crew',{heat:t.heat, crew:t.crew, skuaN:t.skuaN})||'squeeze';
    else { r=npcRespond('don','rival',{heat:t.heat, n:t.skuaN, forgave:t.forgave|0})||'fine';
      if(r==='forgive_once' && t.forgave) r='fine'; }
    if(r==='respect'){ t.don='respect'; t.trib=0.1; }
    else if(r==='squeeze'){ t.don='squeeze'; t.trib=0.2; }
    else if(r==='freeze'){ t.don='freeze'; t.donUntil=t.clk+2*TRD.DAY; if(!t.trib) t.trib=0.1; }
    else if(r==='war'){ t.don='war'; if(!t.trib) t.trib=0.1; }
    else if(r==='fine'){ t.owe=Math.max(TRD.FINE, Math.round((c||0)*0.5/100)*100); }
    else if(r==='forgive_once'){ t.forgave=1; }
    t.news={what, r, q:r==='fine' && t.owe>TRD.FINE ? null : npcLine('don', r)}; haulSave(); }
  const DON_NEWS={
    crew:{ respect:[['sal','The Don heard. Yous got your own boys now.'],['sal','He says: fine. A little something on every sale. Ten percent.'],['me',()=>me().gull?'That’s it?':'Fair enough.'],['sal','He likes yous. Don’t make him stop.']],
      squeeze:[['sal','The Don heard about your pigeons.'],['sal','Twenty percent more on every sale. For the inconvenience.'],['me',()=>me().gull?'Twenty?!':'That’s steep, Sal.'],['sal','Take it up with him. I wouldn’t.']],
      freeze:[['sal','The Don heard about your crew. He ain’t happy.'],['sal','No jobs, and Augie don’t buy. Two days. Let him cool off.'],['me',()=>me().gull?'Two days?':'He’ll come around.']],
      war:[['sal','Yous hired a crew on the Don’s boardwalk?'],['sal','No jobs. No Augie. Nicky’s cracking his knuckles.'],['sal','Ten bucks on the Don’s table makes it right. Till then, stay off the roof.'],['me',()=>me().gull?'Ten bucks. For pigeons.':'That’s a declaration of war.']] },
    rival:{ forgive_once:[['sal','The Don heard you sold to the skuas.'],['sal','He says once is a mistake. Twice is a choice.']],
      fine:[['sal','The Don knows you sold to the Inlet.'],['sal',()=>money(trS().owe||TRD.FINE)+' on his table. Then it never happened.']],
      freeze:[['sal','Selling to the skuas? The Don ain’t talking to yous.'],['sal','Two days. No jobs, no Augie.']],
      war:[['sal','The skuas? Of all the birds on this shore?'],['sal','No jobs. No Augie. Ten bucks makes it right. Maybe.']] } };
  function tradeSalArrived(k){ const D=W.don, S=D.sal, t=trS();
    if(k==='skua'){ talk([['sal','Psst. Yous two. You been selling to Augie, huh?'],['sal','Word gets around. The skuas at the Inlet heard.'],['me',()=>me().gull?'Skuas? Who are they?':'The skuas. Great.'],
        ['sal','They rob birds in the air. That’s their whole business.'],['sal','The Don wants a word. Roof of the Pelican.']], ()=>{ S.mode='home'; t.riv=2; haulSave(); hudJob(true);
        toast('The skuas from the Inlet','A gang of sea birds that rob other birds in the air. The Don wants a word: the roof of the Hotel Pelican.'); }); return; }
    const N=t.news; t.news=null; const L=N && DON_NEWS[N.what] && DON_NEWS[N.what][N.r], Q=L ? L.slice() : [['sal','The Don says hello.']];
    if(N && N.q) Q.splice(1, 0, ['sal','His words: “'+N.q+'”']);
    talk(Q, ()=>{ S.mode='home'; haulSave(); hudJob(true); if(donCold()) toast('The Don’s gone cold', t.don==='war' ? 'No jobs and no fence until you put ten dollars on his table.' : t.owe ? 'A '+money(t.owe)+' fine on his table, and it never happened.' : 'No jobs and no fence for two game days.'); }); }
  function donSkuaTalk(){ const t=trS();
    talk([['don','Sit. You heard about the skuas.'],['don','Birds who never caught a fish in their lives. They wait for yours.'],['nicky','I seen ’em take a sardine right out of a gull’s mouth.'],
      ['don','Under my wing, nobody touches you. The family takes thirty, instead of twenty.'],['don','Or you fly on your own. Your business. Your risk.'],['don','Think it over. I’m not going anywhere.']],
      ()=>{ t.riv=3; if(!t.path) t.path='alone'; haulSave(); hudJob(true); toast('The family’s terms','Stand by the Don to choose: his protection (the cut goes to 30%), or on your own. Or hire a crew: the pigeon coop on the roof by the pipe.'); }); }

  // ---------- the panels: the Don's terms, the coop, the Captain ----------
  function skuaOffers(){ const L=fenceOffers(); return L.map(l=>({id:l.id, n:l.n, c:Math.round(l.c*TRD.SKUA_PAY/5)*5})); }
  function tpDrawMore(kind, key){ const H=W.haul, t=trS(); let h='';
    if(kind==='don'){ const cold=donCold();
      h+='<h3>Don Pellicano</h3><i>The family’s terms</i><p class="bal">You fly '+pathName(t)+'.<br>The family’s cut at Augie’s: <b>'+Math.round(tradeCut()*100)+'%</b>'
        +(cold ? '<br>'+(t.don==='war' ? 'He isn’t doing business with you: ten dollars makes it right.' : t.owe ? 'A '+money(t.owe)+' fine is on his table.' : 'He isn’t doing business with you for now.') : '')+'</p>';
      h+='<button data-k="1"'+(cold ? ' disabled' : '')+'>'+key(1)+(t.path==='prot' ? 'Drop the protection · the skuas again, and 20% from tomorrow' : 'Take the family’s protection · 30% or so'+(t.crew ? ' (your crew goes home)' : ''))+'</button>';
      h+='<button data-k="2">'+key(2)+'“What about these skuas?”</button>';
      if(cold && (t.don==='war' || t.owe)){ const c=t.owe ? t.owe : TRD.WAR; h+='<button data-k="3"'+(purse()>=c ? '' : ' disabled')+'>'+key(3)+'Put '+money(c)+' on his table</button>'; }
      h+='<small>'+(t.path==='alone' ? 'On your own, a skua may come after what you carry. ' : '')+'A crew of your own: the coop on the roof by the pipe.</small>'; }
    else if(kind==='coop'){ const n=t.crew|0, due=n ? Math.max(0, TRD.DAY-(t.clk-t.paidAt)) : 0;
      h+='<h3>The Rooftop Boys</h3><i>Pigeons for hire, by the pipe · flat caps, no questions</i>';
      h+='<p class="bal">Your crew: <b>'+n+' of '+TRD.CREW+'</b>'+(n ? '<br>Wages: '+money(n*TRD.WAGE)+' a day, from the old pocket · next in '+Math.ceil(due/60)+' min' : '')+'</p>';
      h+='<button data-k="1"'+(n<TRD.CREW && purse()>=TRD.SIGN ? '' : ' disabled')+'>'+key(1)+(n>=TRD.CREW ? 'That’s the whole coop' : 'Hire a pigeon · '+money(TRD.SIGN)+' now, '+money(TRD.WAGE)+' a day'+(t.path==='prot' ? ' (no more protection)' : ''))+'</button>';
      h+='<button data-k="2"'+(n ? '' : ' disabled')+'>'+key(2)+'Let one go</button>';
      h+='<button data-k="3">'+key(3)+'“What can you boys do?”</button>';
      h+='<small>Each one carries one more thing in the sack, and chases off skuas. The Don will hear about it.</small>'; }
    else if(kind==='skua'){ const L=skuaOffers(), tot=L.reduce((a,l)=>a+l.c,0);
      h+='<h3>'+SKB.name+'</h3><i>Runs the Inlet · buys anything, asks nothing</i>';
      if(L.length) h+='<ul>'+L.map(l=>'<li><span>'+esc(cap1(mvName(l.id)))+'</span><b>'+money(l.c)+'</b></li>').join('')+'</ul>'; else h+='<p class="bal">Nothing in the sack. He’s not interested in conversation.</p>';
      h+='<button data-k="1"'+(L.length ? '' : ' disabled')+'>'+key(1)+(L.length ? 'Sell him the sack · '+money(tot)+', no cut' : 'Nothing to sell')+'</button>';
      h+='<button data-k="2">'+key(2)+'“What’s your beef with the Don?”</button>';
      if(W.trade && W.trade.toll) h+='<button data-k="3"'+(purse()>=W.trade.toll ? '' : ' disabled')+'>'+key(3)+'Pay his toll · '+money(W.trade.toll)+'</button>';
      h+='<small>'+(W.trade && W.trade.toll ? 'Leave without paying, and a skua comes after you. ' : '')+'The Don will hear about it. He usually does.</small>'; }
    return h; }
  function tpActMore(kind, k){ const D=W.don, t=trS(), H=W.haul; if(!D || D.talk) return true;
    if(kind==='don'){ if(k===1){ if(donCold()) return true;
        if(t.path==='prot'){ t.path='alone'; talk([['don','Your choice. The sky’s a big place.'],['don','The family’s piece stays the same till tomorrow. That’s how it works.'],['nicky','Watch your tail feathers.']]); }
        else { const had=t.crew|0, r=npcRespond('don','protection')||'welcome'; t.pc=r==='squeeze' ? 0.35 : TRD.PROT; t.path='prot'; t.protUntil=t.clk+TRD.DAY; t.crew=0; crewSync(); const nr=npcRespond('nicky','protection_paid');
          talk([['don', npcLine('don', r)||'Good. Under my wing, nobody touches you.'],['nicky', npcLine('nicky', nr)||'Anybody bothers yous, they bother me.'],...(had ? [['don','And send those pigeons home. I don’t need competition.']] : [])]); }
        haulSave(); tpDraw(); hudHaul(true); return true; }
      if(k===2){ talk([['don','The skuas work the Inlet. Rum boats come in, they take a piece. Birds fly by, they take a piece.'],['don','Me, I take a piece too. But I give something back.'],['nicky','Like me.']]); return true; }
      if(k===3 && (t.don==='war' || t.owe)){ const c=t.owe ? t.owe : TRD.WAR; if(purse()<c) return true; H.cents-=c; oldFix(H); t.owe=0; if(t.don==='war'){ t.don='squeeze'; t.trib=0.2; }
        haulSave(); hudHaul(true); if(W.au) sfxCoin(c); talk([['don','Good. Now we understand each other.'],['don', t.don==='squeeze' ? 'Twenty off every sale from now on. For my trouble.' : 'Business as usual. Augie! They’re friends again.']]); tpDraw(); return true; }
      return false; }
    if(kind==='coop'){ if(k===1){ if((t.crew|0)>=TRD.CREW || purse()<TRD.SIGN) return true; H.cents-=TRD.SIGN; oldFix(H);
        const fresh=t.path!=='crew'; t.crew=(t.crew|0)+1; t.hired++; if(fresh){ t.path='crew'; t.paidAt=t.clk; } crewSync(); haulSave(); hudHaul(true); if(W.au) sfxCoo();
        coopSay(t.crew===1 ? 'First one’s always the best one. Where to, boss?' : anyOf(['Another one! We’re a gang now.','Reporting for duty.','Who do we gotta scare?']));
        if(fresh && !t.crewKnown){ t.crewKnown=1; setTimeout(()=>{ if(W.on) donHears('crew'); }, 1000); }
        if(t.crew===1) toast('★ A crew of your own','A pigeon in a flat cap, at a dollar a day. Each one carries one more thing, and chases off skuas. The Don will hear about it.');
        tpDraw(); return true; }
      if(k===2){ if(!(t.crew>0)) return true; t.crew--; if(!t.crew && t.path==='crew') t.path='alone'; crewSync(); haulSave(); hudHaul(true); coopSay('No hard feelings, boss.'); tpDraw(); return true; }
      if(k===3){ coopSay('We carry. We watch your back. A skua comes, we chase him off.'); setTimeout(()=>coopSay('A buck a day each. We eat a lot of bread.'), 2600); return true; }
      return false; }
    if(kind==='skua'){ const T0=W.trade; if(k===3 && T0 && T0.toll){ if(purse()<T0.toll) return true; H.cents-=T0.toll; oldFix(H); T0.toll=0; haulSave(); hudHaul(true); if(W.au) sfxCoin(200);
        talk([['skua', anyOf(['Pleasure. Fly safe, sport.','See? Easy. The Inlet’s friendly to friends.'])]]); tpDraw(); return true; }
      if(k===1) skuaSell(); else if(k===2) talk([['skua','The Don? He takes a piece of everything, and calls it protection.'],['skua','I take a piece of everything, and call it what it is.'],['me',()=>me().gull?'Honest. In a way.':'At least you’re upfront.']]); else return false; return true; }
    return false; }
  function skuaMeet(){ const t=trS(), T0=W.trade, r=npcRespond('skuaboss','meet',{prot:t.path==='prot'}), line=npcLine('skuaboss', r);
    if(line) sayAt(mobAt.skua, line, 3.4, 'bird', 'mob:skua');
    if(r==='chase' || r==='test'){ T0.dare=1; T0.skuaNext=W.t+8; } else if(r==='shakedown') T0.toll=200; tpDraw(); }
  function coopSay(s){ const C=W.trade && W.trade.coop; if(C) sayAt(()=>[C.x, C.y+26, C.z], s, 2.8, 'bird', 'coop'); }
  function skuaSell(){ const H=W.haul, t=trS(), L=skuaOffers(); if(!L.length) return;
    let r=npcRespond('skuaboss','offer',{crew:t.crew, heat:t.heat})||'deal';
    if(r==='rob' && t.crew>=2 && Math.random()<0.5) r='lowball';
    if(r==='deal' && donCold()) r='lowball';   // (he knows when the Don has turned his back on a bird)
    if(r==='rob'){ H.sack=[]; t.robbed++; haulSave(); hudHaul(true);
      talk([['skua', npcLine('skuaboss', r)||'Thanks for the delivery.'],['me',()=>me().gull?'Hey! You gotta pay for that!':'That’s robbery!'],['skua','That’s the Inlet, kid. Next time bring friends.']]); tpDraw(); return; }
    const f=r==='lowball' ? 0.8 : 1, c=Math.round(L.reduce((a,l)=>a+l.c,0)*f); let heat=0; for(const l of L){ glutAdd(l.id); heat+=MARVELS[l.id].heat; }
    H.sack=[]; oldPay(H, c); t.sold+=L.length; t.take+=c; t.skuaN++; t.heat=clamp(t.heat+heat,0,100); haulSave(); hudHaul(true); if(W.au) sfxCoin(c);
    talk([['skua', npcLine('skuaboss', r) || (r==='lowball' ? 'Eighty cents on the dollar. Take it or swim home.' : 'No cut. No questions. Pleasure.')],['me',()=>me().gull?'Don’t tell the Don.':'This never happened.']]);
    if(Math.random()<0.5+t.heat/200) setTimeout(()=>{ if(W.on) donHears('rival', c); }, 3000);
    tpDraw(); }

  // ---------- the build: Augie on the terrace, the coop by the pipe, the Captain at the Inlet ----------
  function coopSpot(){ let best=null, bd=1e9;
    for(let x=420;x<=1180;x+=20) for(let z=-80;z>=-520;z-=20){ if(groundKind(x,z)!=='roof') continue; const g=groundAt(x,z); if(g<MAP.TOWN_Y+40 || g>MAP.TOWN_Y+260) continue;
      let flat=true; for(const [dx,dz] of [[-18,-14],[18,-14],[-18,14],[18,14]]) if(groundKind(x+dx,z+dz)!=='roof' || Math.abs(groundAt(x+dx,z+dz)-g)>0.5){ flat=false; break; }
      if(!flat) continue; const d=Math.hypot(x-PORT.x, z+120); if(d<bd){ bd=d; best=[x,g,z]; } }
    return best; }
  function makeCoop(){ return mobSolid([ pt(BOX(36,20,22), bwM(0,10,0,1), 0x8a6238), pt(BOX(40,1.6,26), bwM(0,21.5,0, 1,1,1, 0.18,0,0), 0x5a3a22),
    pt(BOX(30,12,0.6), bwM(0,11,11.2,1), 0x2a2420), pt(BOX(36,1,6), bwM(0,4,13.5,1), 0x6a4a2a), pt(BOX(0.8,12,0.8), bwM(-8,11,11.6,1), 0x8a6238), pt(BOX(0.8,12,0.8), bwM(8,11,11.6,1), 0x8a6238),
    pt(CYL(0.5,0.5,40,6), bwM(0,24,15, 1,1,1, 0,0,Math.PI/2), 0x5a3a22), pt(CYL(0.6,0.6,10,6), bwM(-19,19,15,1), 0x5a3a22), pt(CYL(0.6,0.6,10,6), bwM(19,19,15,1), 0x5a3a22) ]); }
  function buildTrade(){ const T0=W.trade={ crew:[], chase:null, snoop:null, coop:null, boss:null, skuaNext:W.t+25, snoopNext:W.t+10, newsT:W.t+8, saveT:W.t+10, bars:-1, roofSaid:0 };
    tpShow(null); AUG.mood=null; AUG.hello=false; trS();
    const D=W.don; if(NOW() || !D) return;
    buildAugie();
    // the Captain, on rum crates at the end of the boards, and the boat they came off
    const y=groundAt(SKB.x, SKB.z), cr=makeCrates(); cr.position.set(SKB.x, y, SKB.z); cr.rotation.y=-0.4; D.root.add(cr);
    const bs=makeSkua(true); bs.root.position.set(SKB.x+4, y+16, SKB.z+1); bs.root.rotation.y=-1.9; D.root.add(bs.root); T0.boss={x:SKB.x, y, z:SKB.z, M:bs};
    for(const [dx,dz,ry] of [[30,-16,-2.4],[-24,18,-1.2]]){ const m=makeSkua(false); m.root.position.set(SKB.x+dx, y+(dx>0?0:11), SKB.z+dz); m.root.rotation.y=ry; D.root.add(m.root); }
    const boat=makeRumBoat(); boat.position.set(MAP.INLET_X+60, -2, 520); boat.rotation.y=0.3; D.root.add(boat); T0.boat=boat;
    mobAt.skua=()=>[SKB.x, y+42, SKB.z];
    // the coop, and four pigeons on it: as many as are hired fly with the birds
    const sp=coopSpot(); if(sp){ const c=makeCoop(); c.position.set(sp[0], sp[1], sp[2]); c.rotation.y=0; D.root.add(c); T0.coop={x:sp[0], y:sp[1], z:sp[2]+12}; }
    for(let i=0;i<TRD.CREW;i++){ const M=makeCrewBird(i); D.root.add(M.root); T0.crew.push(M); }
    crewSync(true); }
  // where each pigeon is: with the birds if hired, on the coop if not
  function crewSync(snap){ const T0=W.trade; if(!T0 || !T0.crew.length) return; const n=trS().crew|0, C=T0.coop;
    T0.crew.forEach((M,i)=>{ M.hired=i<n; if((!M.hired || snap) && C){ M.x=C.x-12+i*8; M.y=C.y+22.5; M.z=C.z-10; M.hd=0; M.root.position.set(M.x,M.y,M.z); M.root.rotation.y=0; wingsTo(M,false,0); } M.root.visible=M.hired || !!C; }); }
  function crewTick(dt){ const T0=W.trade, B=me(), r=B.r, t=W.t, air=B.mode==='air', sn=Math.sin(r.head), cs=Math.cos(r.head);
    T0.crew.forEach((M,i)=>{ if(!M.hired){ M.root.visible=!!T0.coop && !IN.room; if(M.root.visible){ M.head.rotation.x=Math.max(0,Math.sin(t*2.1+i))*0.25; } return; }
      M.root.visible=!IN.room; if(IN.room) return;
      const side=i%2 ? 1 : -1, row=i<2 ? 1 : 2; let tx, ty, tz;
      if(air){ tx=r.x-sn*30*row+cs*side*24*row; tz=r.z-cs*30*row-sn*side*24*row; ty=r.y+5*row; }
      else { const a=r.head+Math.PI+side*(0.5+0.35*row), d=20+9*row; tx=r.x+Math.sin(a)*d; tz=r.z+Math.cos(a)*d; ty=groundAt(tx,tz)+0.2; }
      const dx=tx-M.x, dy=ty-M.y, dz=tz-M.z, d3=Math.hypot(dx,dy,dz);
      if(d3>1600){ M.x=tx; M.y=ty; M.z=tz; } else if(d3>0.3){ const sp=Math.min(d3/dt, 120+d3*3.2); M.x+=dx/d3*sp*dt; M.y+=dy/d3*sp*dt; M.z+=dz/d3*sp*dt; }
      const g=groundAt(M.x,M.z); if(d3>20 && M.y<g+10) M.y=g+10;
      const fly=air || d3>4; if(Math.hypot(dx,dz)>2) M.hd+=wrapA(Math.atan2(dx,dz)-M.hd)*Math.min(1,6*dt); else M.hd+=wrapA(r.head-M.hd)*Math.min(1,4*dt);
      wingsTo(M, fly, t+i, 15); M.body.position.y=fly ? Math.sin(t*13+i)*0.8 : 0;
      M.root.position.set(M.x, M.y, M.z); M.root.rotation.y=M.hd; }); }

  // ---------- a skua after what they carry ----------
  function skuaSpawn(){ const T0=W.trade, D=W.don, B=me(), r=B.r, M=makeSkua(false); D.root.add(M.root);
    const fromE=r.x<MAP.INLET_X-900 ? 1 : -1, x=r.x+fromE*700, y=r.y+90, z=r.z+R1(-220,220);
    T0.chase={M, x, y, z, vx:-fromE*120, vy:0, vz:0, t:0, near:0, mode:'chase', offT:0, cT:0};
    wingsTo(M,true,0); if(W.au) sfxCoo();
    sayAt(()=>{ const C=W.trade && W.trade.chase; return C ? [C.x, C.y+20, C.z] : [r.x,r.y,r.z]; }, anyOf(['Nice sack, kid. Hand it over!','Toll bridge, pal! Pay up!','The Inlet says hello!','Whatcha carrying, sweetheart?']), 2.6, 'bird', 'skua');
    hint(isTouch ? 'A skua! Fly fast, dive, or get to the Don’s roof' : 'A skua! Hold Shift to fly fast, dive, or get to the Don’s roof');
    setTimeout(()=>{ const O=mate(); if(W.on && O && W.trade && W.trade.chase) say(O, O.gull ? 'Skua! Six o’clock!' : 'Tony! Skua on our tail!', 2.2); }, 1200); }
  function skuaOff(why){ const C=W.trade.chase; if(!C || C.mode!=='chase') return; C.mode='off'; C.offT=0; W.trade.skuaNext=W.t+R1(90,160);
    const at=()=>{ const K=W.trade && W.trade.chase; return K ? [K.x, K.y+20, K.z] : [0,0,0]; };
    if(why==='crew'){ burst(C.x, C.y+10, C.z, 0x9aa4b4, 12, 30, 0.5, 3); coopSayAt(anyOf(['Beat it, featherbrain!','Not on our watch!','Go rob a seagull!']), C); sayAt(at, 'Ow! Okay! Okay!', 2.2, 'bird', 'skua'); }
    else if(why==='don'){ sayAt(at, 'Pellicano’s roof. Forget it.', 2.4, 'bird', 'skua'); setTimeout(()=>{ if(W.don) sayAt(mobAt.nicky, 'That’s right. Keep flying.', 2.4, 'bird', 'mob:nicky'); }, 1400); }
    else if(why==='rob'){ sayAt(at, anyOf(['Thanks, pal!','Pleasure doing business!','See ya at the Inlet!']), 2.4, 'bird', 'skua'); }
    else sayAt(at, anyOf(['Ah, forget it. Too fast.','Next time, kid.','You can’t fly forever!']), 2.4, 'bird', 'skua'); }
  function coopSayAt(s, C){ sayAt(()=>[C.x+12, C.y+10, C.z], s, 2.2, 'bird', 'crew'); }
  function skuaRob(){ const H=W.haul, t=trS(), B=me();
    if(H.sack.length){ let bi=0; H.sack.forEach((k,i)=>{ if(MARVELS[k].p27>MARVELS[H.sack[bi]].p27) bi=i; }); const id=H.sack.splice(bi,1)[0]; toast('Robbed!','The skua made off with '+mvName(id)+', the best thing in the sack.'); }
    else { const c=Math.min(500, Math.floor((H.cents|0)*0.25)); H.cents-=c; oldFix(H); toast('Robbed!','The skua made off with '+money(c)+' of old money.'); }
    t.robbed++; haulSave(); hudHaul(true); if(W.au) sfxCoo(); say(B, B.gull ? anyOf(['Hey! Come back here!','That bum!']) : anyOf(['My stuff! You crook!','Tony! He took it!']), 2.4); skuaOff('rob'); }
  function skuaChaseTick(dt){ const T0=W.trade, C=T0.chase; if(!C) return; const B=me(), r=B.r, M=C.M; C.t+=dt;
    if(C.mode==='chase'){
      const bv=B.mode==='air' ? B.v : 0, bx=Math.sin(r.head)*bv, bz=Math.cos(r.head)*bv, by=B.mode==='air' ? B.vy||0 : 0;
      const tx=r.x+bx*0.35, ty=r.y+by*0.35+4, tz=r.z+bz*0.35, dx=tx-C.x, dy=ty-C.y, dz=tz-C.z, d=Math.hypot(dx,dy,dz)||1, V=TRD.SKUA_V;
      const k=Math.min(1, 2.2*dt); C.vx+=(dx/d*V-C.vx)*k; C.vy+=(dy/d*V-C.vy)*k; C.vz+=(dz/d*V-C.vz)*k;
      const dist=Math.hypot(r.x-C.x, r.y-C.y, r.z-C.z); if(dist<26) C.near+=dt; else C.near=Math.max(0, C.near-0.6*dt);
      const D=W.don, dDon=D ? Math.hypot(D.x-r.x, D.z-r.z) : 1e9;
      if(C.near>=2.5) skuaRob();
      else if(IN.room || GATE.ph || W.cover) skuaOff('lost');
      else if(B.mode!=='air' && dDon<170 && Math.abs(B.g-D.y)<14 && !donCold()) skuaOff('don');
      else if(C.t>40 || dist>1300) skuaOff('lost');
      else if((trS().crew|0)>0 && dist<420 && (C.cT+=dt)>=1){ C.cT=0; if(Math.random()<0.15*trS().crew) skuaOff('crew'); }
    } else { C.offT+=dt; const fx=MAP.INLET_X-C.x; C.vx+=((fx>0?1:-1)*240-C.vx)*Math.min(1,dt); C.vy+=(70-C.vy)*Math.min(1,dt); C.vz*=0.98;
      if(C.offT>7){ unparent(M.root); T0.chase=null; return; } }
    C.x+=C.vx*dt; C.y+=C.vy*dt; C.z+=C.vz*dt; const g=groundAt(C.x,C.z); if(C.y<g+12) C.y=g+12;
    M.root.position.set(C.x, C.y, C.z); M.root.rotation.y=Math.atan2(C.vx, C.vz); wingsTo(M, true, W.t, 16); }

  // ---------- the revenue man, when things get warm ----------
  function snoopTick(dt){ const T0=W.trade, D=W.don, t=trS(), B=me(), r=B.r;
    if(!T0.snoop){ if(t.heat>=TRD.SNOOP && !D.agent && W.t>=T0.snoopNext && t.snoopD!==goldDay()){ t.snoopD=goldDay(); const A=makeAgent(); A.x=D.x+R1(-180,180); A.z=150; A.y=MAP.DECK_Y; A.x0=A.x; A.dir=1; A.ph=0; A.write=0; A.hatless=false; A.leaveT=0; A.hd=0;
        A.root.position.set(A.x, A.y, A.z); D.root.add(A.root); T0.snoop=A; } return; }
    const A=T0.snoop; let walk=0; if(t.heat<15 && !A.hatless){ A.hatless=true; A.leaveT=4.5; A.gone=1; }
    if(A.hatless){ A.leaveT+=dt; if(A.leaveT<4.5){ A.arms[0].rotation.x=-2.6+Math.sin(W.t*12)*0.35; } else { walk=1; A.hd=Math.PI; A.z-=16*dt; if(A.z<10){ A.z=10; A.hd=-Math.PI/2; A.x-=16*dt; } }
      if(A.leaveT>30 && camera.position.distanceTo(A.root.position)>900){ unparent(A.root); T0.snoop=null; T0.snoopNext=W.t+60; return; } }
    else if(A.write>0){ A.write-=dt; A.arms[1].rotation.x=-1.25; A.arms[0].rotation.x=-0.9; A.head.rotation.x=0.32; }
    else { walk=1; A.x+=A.dir*14*dt; A.hd=A.dir>0?Math.PI/2:-Math.PI/2; if(Math.abs(A.x-A.x0)>200){ A.dir*=-1; A.write=R1(2.5,4.5); } else if(Math.random()<dt*0.05) A.write=R1(2,4); }
    if(walk){ A.ph+=dt*6.3; const s=Math.sin(A.ph); A.legs[0].rotation.x=s*0.55; A.legs[1].rotation.x=-s*0.55; A.arms[0].rotation.x=-s*0.45; A.arms[1].rotation.x=A.hatless?s*0.45:-0.5; A.head.rotation.x=0; A.body.position.y=Math.abs(Math.cos(A.ph))*0.9; }
    else { A.legs[0].rotation.x*=0.8; A.legs[1].rotation.x*=0.8; A.body.position.y=0; }
    A.root.position.set(A.x, A.y, A.z); A.root.rotation.y=A.hd;
    if(!A.hatless && B.mode==='air' && !W.cover){ const top=A.y+44, feet=r.y-HOVER_H;
      if(Math.hypot(r.x-A.x, r.z-A.z)<20 && feet-top>-8 && feet-top<32){ A.hatless=true; A.leaveT=0; unparent(A.hat); burst(A.x, A.y+46, A.z, 0xf3e3c0, 10, 34, 0.5, 4); if(W.au){ sfxCoin(100); sfxCoo(); }
        if(t.hatD!==goldDay()){ t.hatD=goldDay(); heatAdd(-25); } sayAt(()=>[A.x, A.y+52, A.z], anyOf(['My hat! The department will hear of this!','Birds! Even the birds are in on it!']), 2.8, 'ppl', 'snoop'); say(B, B.gull ? 'Go home, flatfoot.' : 'Nothing to see here, mister.', 2.2);
        toast('The revenue man goes home','Hatless, and with nothing in his notebook. The heat’s off a little.'); }
      else if(Math.hypot(r.x-A.x, r.z-A.z)<380 && W.t-(T0.snoopHint||-99)>14){ T0.snoopHint=W.t; hint('The revenue man: fly low over his head to send him home'); } } }

  // ---------- the line on the screen, when nothing else is under way ----------
  function tradeJob(){ const t=trS(), H=W.haul; if(!t || !H) return null;
    if(NOW()) return H.sack.length ? {key:'pipe', text:'A sack of marvels · down the pipe to 1927 or 1929, to the Don’s fence', pin:[PORT.x, MAP.DECK_Y+20, PORT.z]} : null;
    const D=W.don; if(!D) return null;
    if(t.riv===2 && D.stage==='square') return {key:'skua', text:'The Don wants a word about the skuas · the Hotel Pelican’s roof', pin:[D.x, D.y+46, D.z]};
    if((t.owe|0)>0 || t.don==='war') return {key:'cold', text:(t.owe ? 'A '+money(t.owe)+' fine' : money(TRD.WAR))+' on the Don’s table makes it right', pin:[D.x, D.y+46, D.z]};
    if(H.sack.length && D.augie && (D.jobs>0 || D.stage==='square') && !fenceShut()) return {key:'fence', text:'Augie Gazza buys what’s in the sack · the Don’s terrace', pin:[D.augie.x, D.augie.y+30, D.augie.z]};
    return null; }

  // ---------- each frame ----------
  function tradeTick(dt){ const H=W.haul, t=trS(), T0=W.trade; if(!H || !t || !T0 || !W.on) return;
    t.clk+=dt; t.heat=Math.max(0, t.heat-dt*TRD.COOL);
    if(t.don==='freeze' && t.clk>=t.donUntil){ t.don=t.trib>=0.2 ? 'squeeze' : 'respect'; }
    if((t.crew|0)>0 && t.clk-t.paidAt>=TRD.DAY){ t.paidAt+=TRD.DAY; const c=t.crew*TRD.WAGE;
      if((H.cents|0)>=c){ H.cents-=c; oldFix(H); } else { t.crew--; if(!t.crew && t.path==='crew') t.path='alone'; crewSync(); toast('A pigeon quits','No wages, no pigeon. Keep some old money in the pocket for the boys: '+money(TRD.WAGE)+' a day each.'); }
      haulSave(); hudHaul(true); }
    const bars=NOW() ? -1 : Math.ceil(t.heat/20); if(bars!==T0.bars){ T0.bars=bars; hudHaul(); }
    if(W.t>=T0.saveT){ T0.saveT=W.t+10; haulSave(); }
    const D=W.don; if(NOW() || !D){ if(TP.kind) tpShow(null); return; }
    const B=me(), r=B.r, gnd=B.mode!=='air', onRoof=gnd && Math.abs(B.g-D.y)<14 && Math.hypot(D.x-r.x, D.z-r.z)<170;
    const A=D.augie, dA=A ? Math.hypot(A.x-r.x, A.z-r.z) : 1e9, dD=Math.hypot(D.x-r.x, D.z-r.z), friends=D.jobs>0 || D.stage==='square';
    const C=T0.coop, dC=C ? Math.hypot(C.x-r.x, C.z-r.z)+Math.abs(B.g-C.y)*3 : 1e9, K=T0.boss, dK=K ? Math.hypot(K.x-r.x, K.z-r.z) : 1e9;
    // Sal goes out: first with word of the skuas, then with whatever the Don made of the birds' doings
    const S=D.sal; if(S.mode==='perch' && !D.talk && !W.cover && !IN.room && W.t>=T0.newsT){
      if(t.riv===1 && t.clk-(t.rivT||0)>40 && D.stage==='square'){ S.mode='out'; S.kind='skua'; S.t=0; sfxCoo(); }
      else if(t.news){ S.mode='out'; S.kind='news'; S.t=0; sfxCoo(); } }
    // the panels: Augie, the Don's terms, the coop, the Captain (whichever they stand by)
    let want=null; const busy=/^talk/.test(D.stage) || IN.room;
    if(!busy){ if(onRoof && dA<50){ if(friends) want='fence'; else if(!AUG.hello){ AUG.hello=true; sayAt(augieAt, anyOf(['The Don don’t do business with strangers, kid.','Do the Don a favor first. Then we talk.']), 3, 'bird', 'mob:augie'); } }
      else if(onRoof && dD<58 && D.stage==='square' && t.riv>=3) want='don';
      else if(gnd && C && dC<52 && t.riv>=3) want='coop';
      else if(gnd && K && dK<60 && t.riv>=2) want='skua'; }
    if(want!==TP.kind){ if(TP.kind==='skua' && T0.toll){ T0.toll=0; T0.dare=1; T0.skuaNext=W.t+6; sayAt(mobAt.skua, anyOf(['Your funeral, sport.','No toll? See you in the air.']), 2.8, 'bird', 'mob:skua'); }
      tpShow(want);
      if(want==='fence' && !D.talk){ const m=augieMood(); if(AUG.said!==AUG.moodT){ AUG.said=AUG.moodT; const top=m.k;
        sayAt(augieAt, m.r==='refuse_hot' ? (npcLine('augie','refuse_hot') || 'Too hot, kid. The revenue boys are crawling all over. Let it cool.') : !H.sack.length ? (t.sold ? 'Back again! What’d you bring me?' : 'Augie Gazza. The Don’s eye for shiny things. Bring me something nobody here’s ever seen.')
          : (m.r==='premium' && Math.random()<0.5 && AUG_WOW[top]) || npcLine('augie', m.r) || anyOf(['Let’s have a look.','Put it on the trunk, kid.']), 3.4, 'bird', 'mob:augie'); } }
      if(want) npcSize(want==='fence' ? 'augie' : want==='skua' ? 'skuaboss' : want==='don' ? 'don' : '');
      if(want==='skua' && !T0.met){ T0.met=1; skuaMeet(); } }
    else if(TP.kind) tpDraw();
    if(t.riv===2 && onRoof && dD<130 && D.stage==='square' && !D.talk && !W.cover) donSkuaTalk();
    if(want==='fence' && A) W.camFocus=[A.x, A.y+18, A.z]; else if(want==='skua') W.camFocus=[K.x, K.y+16, K.z]; else if(want==='coop') W.camFocus=[C.x, C.y+14, C.z];
    // the skuas, the revenue man, the crew
    if(!T0.chase && t.riv>=2 && (t.path!=='prot' || T0.dare) && B.mode==='air' && !IN.room && !GATE.ph && !W.cover && W.t>=T0.skuaNext && (T0.dare || ((H.sack.length || (H.cents|0)>=1000) && Math.random()<dt/90))){ T0.dare=0; skuaSpawn(); }
    skuaChaseTick(dt); snoopTick(dt); crewTick(dt);
    if(K){ const M=K.M; M.head.rotation.y=dK<300 ? clamp(wrapA(Math.atan2(r.x-K.x, r.z-K.z)+1.9),-1,1) : Math.sin(W.t*0.3)*0.6; }
    if(A){ A.M.head.rotation.y=dA<300 ? clamp(wrapA(Math.atan2(r.x-A.x, r.z-A.z)-0.35),-1.1,1.1) : Math.sin(W.t*0.4)*0.7; A.M.body.position.y=Math.abs(Math.sin(W.t*1.7))*0.3; } }
  const AUG_WOW={ radio:'Music out of a box no bigger than a sandwich? No tubes? No wires?', calc:'It does sums. In the sunlight. Without a crank. I’ll go a little over for this.',
    watch:'It don’t tick. It hums. And no winding? Get outta here.', pens:'A pen with no nib and no ink bottle. Huh. I’ll take ’em.', nylon:'That ain’t silk. That’s better than silk. The dames’ll go crazy.',
    hooch:'The real stuff, sealed. Not bathtub gin. Nice.', torch:'A flashlight. I got flashlights, kid.' };
  const TRADE_CSS=PAWN_CSS.replace(/\.pawn/g,'.tpan')+`
  #acw .pawn h4{margin:8px 0 5px;font:700 13px/1.2 "Bodoni Moda",serif;color:#17382c;border-top:2px solid #141016;padding-top:6px;}
  #acw .tpan .bal b{color:#a3301f;}
  `;
