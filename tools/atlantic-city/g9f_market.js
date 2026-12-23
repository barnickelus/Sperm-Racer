
  // ---------- THE PRICE BOARD: shares and land, at what they went for in each year ----------
  // (The steward, 2026-12-23: "I want you to make sure pricing is correct on a timeline basis. I want the 1927 price vs 1929 post
  // collapse price we're trying to time the stock and real estate pricing at the tops and bottoms.")
  // Next to the Finch window, in every year, somebody chalks up what things go for. Two kinds of thing, and they do not move together:
  //   * a slice of the averages: a hundredth of the level, at the real close of the real day (g_averages.js). $1.86 in August 1927,
  //     $1.99 at the very bottom on 13 November 1929, about $26 in the summer of 1989, some $490 in the winter of 2027
  //   * a lot 25 feet by 100: out on the meadows, in the Inlet, or on the Boardwalk. What such ground went for is worked out from
  //     sales, court cases and auctions (HISTORY.md, "Prices"; research records ECO-…): dear in 1927, no buyers after the crash,
  //     dearest in the casino years, and next to nothing today
  // They pay with what is in their pocket that year. A paper bought is good in any later year, and only there: nobody in 1927 takes
  // a share dated 1989. So the thing to work out is what to hold on each leg of the way round. The record keeps every deal, with its
  // date and price, and a price that was not that day's is not believed (fold, g5_time).
  const MKP={ x:756, z:20, panel:false, first:0 }, YERA={1927:'1927',1929:'1929',1989:'1989'}, mkEra=y=>YERA[y]||'now';
  // cents for one lot: m out on the meadows, i a house lot in the Inlet, b a shop lot on the Boardwalk. The records give a range for each
  // (research/gaps/ECO.md); the price here is the middle of it (the middle in proportion, so that ten times more and ten times less weigh the same)
  const LANDPX={ '1927':{m:110000, i:950000, b:15000000}, '1929':{m:15000, i:350000, b:7000000}, '1989':{m:1600000, i:5200000, b:17000000}, now:{m:3000000, i:2400000, b:9500000} };
  const LANDS={ m:{name:'A lot out on the meadows', one:'meadow lot', many:'meadow lots'}, i:{name:'A house lot in the Inlet', one:'Inlet lot', many:'Inlet lots'}, b:{name:'A lot on the Boardwalk', one:'Boardwalk lot', many:'Boardwalk lots'} };
  const AVG={}; for(const e in AVERAGES) AVG[e]=AVERAGES[e].split(' ').map(q=>[q.slice(0,5), +q.slice(6)]);
  // the last close there is on a day (by three in the afternoon it is that day's; before that, the one before)
  function avgAt(e, md, h){ const A=AVG[e]; let k=0; for(let i=0;i<A.length;i++) if(A[i][0]<md || (A[i][0]===md && (h==null || h>=15))) k=i; return k; }
  const avgOn=(y, md)=>{ const q=AVG[mkEra(y)].find(a=>a[0]===md); return q ? Math.round(q[1]/100) : 0; };   // (cents for a slice)
  const mkStamp=(y, md)=>y*10000+(+String(md||'01-01').replace('-',''));
  function mkNow(){ const e=W.era, k=avgAt(e, CAL.day ? CAL.day[0] : '99-99', W.hour), A=AVG[e], y=eraYear(e); return {e, y, k, md:A[k][0], lvl:A[k][1], was:k ? A[k-1][1] : A[k][1], px:Math.round(A[k][1]/100), at:mkStamp(y, A[k][0])}; }

  // ---- what the record says about shares and land (called by fold, line by line) ----
  function mkFold(S, e){ const d=e.d||{}, era=mkEra(e.y), at=mkStamp(e.y, d.d);
    if(e.k==='sh'){ if(!((d.n|0)>0) || avgOn(e.y, d.d)!==(d.c|0)) return false; S.sh.push({n:d.n|0, left:d.n|0, c:d.c|0, y:e.y, at}); return true; }
    if(e.k==='ss'){ let n=d.n|0; const L=S.sh.filter(q=>q.left && q.at<=at); if(!(n>0) || avgOn(e.y, d.d)!==(d.c|0) || L.reduce((a,q)=>a+q.left,0)<n) return false; for(const q of L){ const t=Math.min(q.left,n); q.left-=t; n-=t; } S.shGot+=(d.n|0)*(d.c|0); return true; }
    if(e.k==='lb'){ if(!LANDS[d.a] || LANDPX[era][d.a]!==(d.c|0)) return false; const l={a:d.a, c:d.c|0, y:e.y, at, n:e.n, t:String(d.t||'')};
      if(d.a==='b'){ if(!(isFinite(d.x0) && d.x1>d.x0) || S.lots.some(o=>!o.sold && o.x0<d.x1 && d.x0<o.x1)) return false; l.x0=+d.x0; l.x1=+d.x1; S.lots.push(l); } else S.plots.push(l); return true; }
    if(e.k==='ls'){ const l=S.lots.concat(S.plots).find(q=>q.n===(d.n|0)); if(!l || l.sold || lotStamp(l)>at || LANDPX[era][l.a||'b']!==(d.c|0)) return false; l.sold={c:d.c|0, n:e.n, y:e.y}; if(era==='1989' && (l.a||'b')==='b'){ S.sold89+=d.c|0; S.soldN++; } return true; }
    return false; }
  const lotStamp=l=>l.at || mkStamp(l.y, l.y===1929 ? '10-29' : '07-01');   // (a lot from an old saved game has a year and no day)
  const mkSlices=(S, at)=>S.sh.reduce((a,q)=>a+(at==null || q.at<=at ? q.left : 0), 0);
  const mkLots=(S, a, at)=>(a==='b' ? S.lots : S.plots.filter(l=>l.a===a)).filter(l=>!l.sold && (at==null || lotStamp(l)<=at));

  // ---- the pocket of this year ----
  const mkPocket=()=>NOW() ? purse() : Math.max(0, (W.haul.cents|0)-goldFace(W.haul));
  function mkPay(c){ const H=W.haul; if(TODAY()) H.centsNow=(H.centsNow|0)-c; else if(Y89()) H.cents89=(H.cents89|0)-c; else { H.cents-=c; oldFix(H); } haulSave(); hudHaul(true); }
  function mkGet(c){ const H=W.haul; if(TODAY()) H.centsNow=(H.centsNow|0)+c; else if(Y89()) H.cents89=(H.cents89|0)+c; else oldPay(H, c); haulSave(); hudHaul(true); }
  // what they have seen things go for, year by year (kept in the browser): their own notebook
  const MKN={ px:null };
  function mkNote(){ if(!MKN.px){ try{ MKN.px=JSON.parse(localStorage.getItem('acw_px')||'{}')||{}; }catch(_){ MKN.px={}; } } const q=mkNow(), P=MKN.px[q.e]||(MKN.px[q.e]={hi:0, lo:0});
    P.s=q.px; P.hi=Math.max(P.hi||0, q.px); P.lo=P.lo ? Math.min(P.lo, q.px) : q.px; try{ localStorage.setItem('acw_px', JSON.stringify(MKN.px)); }catch(_){} return MKN.px; }
  const big=c=>c>=100000000 ? '$'+(c/1e8).toFixed(1)+'M' : c>=1000000 ? '$'+Math.round(c/100000)+'k' : c>=100000 ? '$'+Math.round(c/100).toLocaleString('en-US') : c>=10000 ? '$'+Math.round(c/100) : money(c);
  const round$=c=>c>=10000 && c%100===0 ? '$'+(c/100).toLocaleString('en-US') : money(c);

  // ---------- the stand, and the board beside it ----------
  const MK_HOUSE={ '1927':['TWILLEY & CRUMB','#2c3a6b','#f0c050','BROKERS • LOTS\nDIRECT WIRE TO THE CITY'], '1929':['TWILLEY & CRUMB','#2c3a6b','#f0c050','BROKERS • LOTS\nMARGIN CLERK INSIDE'], '1989':['CRUMB DISCOUNT','#d02a6a','#fff36a','STOCKS • LAND • CALL NOW'], now:['CRUMB KIOSK','#3a4048','#7ae0ff','LAND & SHARES\nTAP TO BEGIN'] };
  function mkBoardTex(){ if(MKP.tex) return MKP.tex; const c=document.createElement('canvas'); c.width=512; c.height=384; MKP.cv=c; MKP.tex=new T.CanvasTexture(c); return MKP.tex; }
  function mkBoardDraw(){ const c=MKP.cv; if(!c || !CAL.day) return; const q=mkNow(), key=q.e+q.md; if(MKP.drawn===key) return; MKP.drawn=key; const g=c.getContext('2d'), w=512, h=384, old=!NOW(), y89=Y89(), up=q.lvl>=q.was;
    g.fillStyle=old ? '#24352e' : y89 ? '#0c0a14' : '#10181f'; g.fillRect(0,0,w,h); if(old){ g.globalAlpha=0.09; g.fillStyle='#fff'; for(let i=0;i<9;i++) g.fillRect((i*97)%440, 40+(i*61)%300, 120, 14); g.globalAlpha=1; }
    const ink=old ? '#f3ead2' : y89 ? '#ffb43a' : '#d8f0ff', hot=old ? (up ? '#bfe6b0' : '#f0a890') : up ? '#5af08a' : '#ff5a5a', F=old ? 'italic 700 ' : '700 ', fam=old ? '"Bodoni Moda",serif' : '"Space Mono",monospace';
    g.textAlign='center'; g.fillStyle=ink; g.font=F+'34px '+fam; g.fillText('THE AVERAGES', w/2, 46); g.font=F+'92px '+fam; g.fillText((q.lvl/100).toLocaleString('en-US',{minimumFractionDigits:q.lvl>1e6?0:2, maximumFractionDigits:q.lvl>1e6?0:2}), w/2, 140);
    g.fillStyle=hot; g.font=F+'38px '+fam; const ch=(q.lvl-q.was)/100; g.fillText((up?'▲ +':'▼ −')+Math.abs(ch).toFixed(Math.abs(ch)>=100?0:2), w/2, 186);
    // the days so far, as a line
    const A=AVG[q.e].slice(0,q.k+1); if(A.length>1){ const lo=Math.min(...A.map(a=>a[1])), hi=Math.max(...A.map(a=>a[1])), X=i=>40+(w-80)*i/(Math.max(6,A.length-1)), Y=v=>262-58*(v-lo)/Math.max(1,hi-lo); g.strokeStyle=hot; g.lineWidth=5; g.lineJoin='round'; g.beginPath(); A.forEach((a,i)=>i?g.lineTo(X(i),Y(a[1])):g.moveTo(X(i),Y(a[1]))); g.stroke(); }
    g.fillStyle=ink; g.font=F+'27px '+fam; g.textAlign='left'; const P=LANDPX[q.e]; [['MEADOWS',P.m],['INLET',P.i],['BOARDWALK',P.b]].forEach(([n,v],i)=>{ const yy=302+i*31; g.textAlign='left'; g.fillText(n+' LOT', 34, yy); g.textAlign='right'; g.fillText(round$(v), w-34, yy); });
    if(TODAY()){ g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=1.6; g.beginPath(); for(const [a,b] of [[150,60],[60,10],[210,180],[330,250],[120,150],[20,210]]){ g.moveTo(150,60); g.lineTo(a+40,b+60); g.lineTo(a*1.4,b*1.5); } g.stroke(); }
    MKP.tex.needsUpdate=true; }
  function makeCrumb(){ const y89=Y89(); return makeFolk(y89 ? { top:0xf4f4f8, bot:0x2a2e3a, shoe:0x141016, who:'crumb89', body:[ pt(BOX(0.9,11,0.5), bwM(-2.4,26,3.1,1), 0xd02a2a), pt(BOX(0.9,11,0.5), bwM(2.4,26,3.1,1), 0xd02a2a), pt(BOX(1.7,8.6,0.5), bwM(0,27,3.3,1), 0xf0c050) ],
      arm:s=>s>0 ? [ pt(BOX(1.7,5,1.9), bwM(0,-14.4,0.8, 1,1,1, 0.3,0,0), 0x2a2a2e), pt(CYL(0.18,0.18,4,5), bwM(0.4,-18.4,1.8, 1,1,1, 0.3,0,0), 0x141016) ] : [], head:[ pt(SPH(10,7), bwM(0,5.4,-0.8, 3.9,3.3,3.9), 0x241a14) ] }
    : { top:0x8a5a4a, bot:0x5a4a42, shoe:0x2a1c14, who:'crumb27', body:[ pt(BOX(3,8,0.6), bwM(0,27.6,3.1,1), 0xf6eee0), pt(BOX(1.3,6,0.5), bwM(0,27.4,3.5,1), 0x2f5a48), pt(BOX(8.6,1.2,0.7), bwM(0,21.6,3.2,1), 0x6a4236) ],
      head:[ pt(CYL(3.9,3.9,2.4,14), bwM(0,7.6,-0.2, 1,1,1, 0,0,Y29()?0.22:0), 0xf0e0b0), pt(CYL(6,6,0.5,18), bwM(0,6.5,0, 1,1,1, 0,0,Y29()?0.22:0), 0xf0e0b0), pt(CYL(4,4,0.8,14), bwM(0,7,-0.1, 1,1,1, 0,0,Y29()?0.22:0), 0x2c3a6b), pt(BOX(3.4,0.8,0.7), bwM(0,2.5,3.7,1), 0x5a3a22), pt(SPH(9,6), bwM(0,4.6,-1.3, 3.85,3.3,3.3), 0x5a3a22) ] }); }
  function buildMarket(){ const y=MAP.DECK_Y, x=MKP.x, z=MKP.z, e=W.era, H=MK_HOUSE[e], G=new T.Group(); G.name='acw-market'; add(G); MKP.panel=false; MKP.drawn=null; MKP.said=0; MKP.near=false; MKP.idleT=9; MKP.p=null;
    if(TODAY()){   // (nobody left behind the counter: a machine, scuffed, with a crack across it, and it still works)
      G.add(mobSolid([ pt(BOX(30,58,11), bwM(x,y+29,z-8,1), 0x3a4048), pt(BOX(33,3,14), bwM(x,y+1.5,z-8,1), 0x24282e), pt(BOX(33,11,13), bwM(x,y+58,z-7.6,1), 0x24282e), pt(BOX(12,5,6), bwM(x+4,y+17,z-1.5, 1,1,1, -0.5,0,0), 0x5a626c), pt(BOX(5,4,0.8), bwM(x-9,y+15,z-2.1, 1,1,1, 0,0,0.2), 0xe8c040), pt(BOX(4,3,0.8), bwM(x-8,y+10,z-2.1, 1,1,1, 0,0,-0.12), 0xd84a4a) ]));
      const m=new T.Mesh(new T.PlaneGeometry(26,19.5), mat({key:'mkboard', cel:false, map:mkBoardTex()})); m.position.set(x,y+40,z-2.2); G.add(m); hfBox(x-15,x+15,z-14,z-2,y+63,1);
      const s=new T.Mesh(new T.PlaneGeometry(31,8), mat({key:'tsign', cel:false, map:signTex('mk'+e, H[0], {w:512,h:132,bg:H[1],fg:H[2],font:'Anton'})})); s.position.set(x,y+58,z-1); G.add(s); }
    else { const a=makeBooth(e==='1989' ? {wall:0xf4ece0, trim:0xd02a6a, roof:0x2a1c3a, awn:0xd02a6a} : {wall:0x5a4636, trim:0x2c3a6b, roof:0x2c3a6b, awn:0xd8c8a0}, false, H.slice(0,3), [H[3], e==='1989'?'#f4ece0':'#f3e3c0', H[1]]); a.position.set(x,y,z); G.add(a); hfBox(x-26,x+26,z-22,z+2,y+60.2,1);
      const f=mobSolid([ pt(BOX(41,31.4,1.6), bwM(x+47,y+35,z-3, 1,1,1, 0,-0.18,0), e==='1989' ? 0x2a2a34 : 0x5a3a22), pt(BOX(2,40,2), bwM(x+33,y+19,z-7,1), 0x4a3020), pt(BOX(2,40,2), bwM(x+61,y+19,z-2,1), 0x4a3020) ]); G.add(f);
      const m=new T.Mesh(new T.PlaneGeometry(38,28.5), mat({key:'mkboard', cel:false, map:mkBoardTex()})); m.position.set(x+47-0.18,y+35,z-2.1); m.rotation.y=-0.18; G.add(m); hfBox(x+30,x+64,z-9,z,y+51,2);
      const fig=makeCrumb(); fig.root.position.set(x,y,z-9); G.add(fig.root); MKP.p={fig, x, y, z:z-9, hd:0, key:'road:brok', bank:'broker', speaking:false, ph:0, v:0}; }
    mkBoardDraw(); }

  // ---------- their dealings ----------
  function mkDeal(k){ const S=fold(), q=mkNow(), have=mkPocket(), B=me(), P=LANDPX[q.e]; let L=null;
    if(k==='s1' || k==='sm'){ const n=k==='s1' ? 1 : Math.floor(have/q.px); if(!(n>0) || have<n*q.px) return mkSay('broke'); mkPay(n*q.px); recAdd('sh',{n, c:q.px, d:q.md},B); sfxCoin(100); mkSay(q.lvl<q.was ? 'buyDown' : 'buy');
      if(!MKN.shs){ MKN.shs=1; toast('★ '+(n===1 ? 'A slice' : n+' slices')+' of the averages','Bought at '+money(q.px)+' the slice. The paper is good in any later year. Watch what it goes for there.'); } }
    else if(k==='sa'){ const n=mkSlices(S,q.at); if(!n) return mkSay(mkSlices(S) ? 'early' : 'none'); const paid=S.sh.filter(a=>a.left && a.at<=q.at).reduce((a,b)=>a+b.left*b.c,0), got=n*q.px; mkGet(got); recAdd('ss',{n, c:q.px, d:q.md},B); sfxCoin(5000); mkSay(got>=paid ? 'sellUp' : 'sellDown');
      toast((got>=paid ? '★ Sold for ' : 'Sold for ')+round$(got), n+' slice'+(n===1?'':'s')+' that cost '+round$(paid)+'. '+(got>=paid*1.5 ? (got/paid).toFixed(got/paid>=10?0:1)+' times the money.' : got>=paid ? 'A little ahead.' : 'That one was the wrong way round.')); }
    else { const a=k[1]; if(!LANDS[a]) return; const c=P[a];
      if(k[0]==='b'){ if(have<c) return mkSay('broke'); const d={a, c, d:q.md}; if(a==='b'){ L=lotNext(S); if(!L) return hint('No lot left on the boards'); d.x0=Math.round(L.x0); d.x1=Math.round(L.x1); d.t=L.t; } mkPay(c); recAdd('lb',d,B); if(a==='b') soldPost(L, true); if(W.au){ sfxCoin(5000); sfxChime(); } mkSay('land');
        toast('★ '+LANDS[a].name.replace('A ','Yours: a '), (a==='b' ? 'The '+lotName(L.t)+' lot. ' : '')+'Bought for '+round$(c)+'. The deed is good in any later year.'); }
      else { const M=mkLots(S,a,q.at).sort((l,m)=>l.c-m.c); if(!M.length) return mkSay(mkLots(S,a).length ? 'early' : 'none'); const l=M[0]; mkGet(c); recAdd('ls',{n:l.n, c, d:q.md},B); if(W.au){ sfxCoin(5000); sfxChime(); } mkSay(c>=l.c ? 'sellUp' : 'sellDown');
        toast((c>=l.c ? '★ Sold for ' : 'Sold for ')+round$(c), 'A '+LANDS[a].one+' that cost '+round$(l.c)+' in '+l.y+'. '+(c>=l.c*1.5 ? Math.round(c/l.c).toLocaleString('en-US')+' times the money.' : c>=l.c ? 'A little ahead.' : 'That one was the wrong way round.')); } }
    timeHud(); mkDraw(); const O=mate(), up=/^(sa|sm_|si|sb)$/.test(k); if(O && !birdsBusy()) mindLater(2.6, ()=>{ if(W.on && MKP.panel && !birdsBusy()) say(O, birdOne(O, up ? 'mksell' : 'mkbuy'), 2.8); }); }
  function mkSay(k){ const p=MKP.p, L=(MKT_SAY[W.era]||{})[k]||MKT_SAY.any[k]; if(p && L && W.t>(MKP.quiet||0)){ MKP.quiet=W.t+1.2; const x=FRESH.pick(L); p.speaking=true; roadSay(p, x, clamp(1.8+x.length*0.05,2.4,5)); mindLater(clamp(1.8+x.length*0.05,2.4,5), ()=>{ p.speaking=false; }); }
    else if(!p) hint({broke:'Not enough of this year’s money for that', early:'“PAPER DATED LATER THAN TODAY. DECLINED.”', none:'Nothing of that kind to sell'}[k] || 'The machine thinks about it, and says DONE'); else if(k==='broke') hint('Not enough of this year’s money for that'); }
  // (a nap on the rail: tomorrow, after the close)
  function mkNap(){ calSet(CAL.i+1); calSave(); W.hour=15.2; CAL.h=15.2; CAL.shown=CAL.i; mkBoardDraw(); mkNote(); const q=mkNow(); toast(calName(), 'They slept through the night and half the day. The averages closed at '+(q.lvl/100).toLocaleString('en-US',{maximumFractionDigits:2})+(q.lvl<q.was ? ', down ' : ', up ')+(Math.abs(q.lvl-q.was)/100).toLocaleString('en-US',{maximumFractionDigits:2})+'.'); mkDraw(); }

  // ---------- the panel ----------
  function mkShow(on){ if(!W.hud) return; let el=W.hud.querySelector('.mkt'); MKP.panel=on; if(!on){ if(el) el.classList.remove('on'); return; }
    if(!el){ el=document.createElement('div'); el.className='mkt'; W.hud.appendChild(el); el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-m]'); if(!b || b.disabled) return; e.preventDefault(); b.dataset.m==='nap' ? mkNap() : mkDeal(b.dataset.m); }); }
    mkNote(); mkDraw(); el.classList.add('on'); }
  function mkDraw(){ const el=W.hud && W.hud.querySelector('.mkt'); if(!el || !W.haul || !MKP.panel) return; const S=fold(), q=mkNow(), P=LANDPX[q.e], have=mkPocket(), N=mkNote(), Y=['1927','1929','1989','now'], H=MK_HOUSE[q.e], dn=q.lvl<q.was;
    const nS=mkSlices(S,q.at), nAll=mkSlices(S), avg=nS ? S.sh.filter(a=>a.left && a.at<=q.at).reduce((a,b)=>a+b.left*b.c,0)/nS : 0;
    const bt=(k,t,ok)=>'<button data-m="'+k+'"'+(ok?'':' disabled')+'>'+t+'</button>', seen=(e,v)=>roadFound(e) && N[e] ? v(N[e]) : e===q.e ? v(N[e]||{}) : '?';
    let h='<h3>Land &amp; Shares</h3><i>'+esc(H[0].replace(/\b(\w)(\w*)/g,(m,a,b)=>a+b.toLowerCase()))+' · '+esc(calName())+'</i>';
    h+='<p class="avg">The averages <b>'+(q.lvl/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})+'</b> <em class="'+(dn?'dn':'up')+'">'+(dn?'▼ ':'▲ ')+(Math.abs(q.lvl-q.was)/100).toLocaleString('en-US',{maximumFractionDigits:2})+'</em></p>';
    h+='<table><tr><th></th>'+Y.map(e=>'<th'+(e===q.e?' class="on"':'')+'>'+(e==='now'?'2027':e)+'</th>').join('')+'</tr>';
    const row=(n,f,key,own,btns)=>{ h+='<tr class="p"><td>'+n+'</td>'+Y.map(e=>'<td'+(e===q.e?' class="on"':'')+'>'+f(e)+'</td>').join('')+'</tr><tr class="b"><td colspan="5"><span>'+own+'</span>'+btns+'</td></tr>'; };
    row('A slice', e=>e===q.e ? money(q.px) : seen(e, o=>o.lo && o.hi>o.lo*1.03 ? big(o.lo)+'–'+big(o.hi).replace('$','') : big(o.s)), 's', nS ? nS+' yours, '+money(avg)+' each' : nAll ? nAll+' held, dated later' : 'a hundredth of the averages', bt('s1','Buy 1',have>=q.px)+bt('sm','All I can',have>=2*q.px)+bt('sa','Sell'+(nS>1?' '+nS:''),nS>0));
    for(const a of ['m','i','b']){ const n=mkLots(S,a,q.at).length, m=mkLots(S,a).length; row({m:'Meadow lot',i:'Inlet lot',b:'Boardwalk lot'}[a], e=>seen(e, ()=>big(LANDPX[e][a])), a, n ? n+' yours' : m ? m+' held, dated later' : {m:'marsh, across the back bay',i:'room for one narrow house',b:'room for one shop'}[a], bt('b'+a,'Buy '+big(P[a]),have>=P[a])+bt('s'+a+(a==='m'?'_':''),'Sell',n>0)); }
    h+='</table><p class="own">In your pocket <b>'+money(have)+'</b></p>'+bt('nap','Nap on the rail till tomorrow’s close',true);
    h+='<small>'+({'1927':'Buy it here, and it’s good in any later year. Never in an earlier one.','1929':'Everybody wants cash. The averages are still looking for the floor.','1989':'The casinos want the Boardwalk. They won’t want it forever.',now:'Ground is cheap again. Paper never was dearer.'})[q.e]+'</small>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; } }

  // ---------- each frame ----------
  function marketTick(dt){ if(!W.birds.length || !W.haul) return; const B=me(), r=B.r, t=W.t, p=MKP.p; if((MKP.bt=(MKP.bt||0)-dt)<=0){ MKP.bt=1; mkBoardDraw(); }
    const d=Math.hypot(r.x-MKP.x-(p?10:0), r.z-MKP.z-20), near=B.mode==='ground' && Math.abs(B.g-MAP.DECK_Y)<3 && !W.cover && !GATE.ph && !IN.room && d<62 && r.z>MKP.z-2, busy=!!(W.don && W.don.talk) || !!(W.finch && (W.finch.talk || W.finch.panel)) || storyTalk();
    if(p) { roadFig(p, dt, r); const f=p.fig; f.arms[0].rotation.x=-0.9+(p.speaking ? Math.sin(t*6)*0.3 : 0); f.arms[1].rotation.x=Y89() ? -2.3 : -0.95+(p.speaking ? Math.sin(t*5+1)*0.35 : 0); f.arms[1].rotation.z=Y89() ? -0.35 : 0; }
    const want=near && !busy; if(want!==MKP.panel){ mkShow(want); if(want && t>(MKP.helloT||-99)+40){ MKP.helloT=t; ROAD.seen.mkt=1; roadSave(); mkSay('hello'); hudJob(true); } }
    if(MKP.panel){ if((MKP.dt=(MKP.dt||0)-dt)<=0){ MKP.dt=0.5; mkDraw(); } if(B.mode!=='air') W.camFocus=[MKP.x+(p?16:0), MAP.DECK_Y+34, MKP.z-6]; }
    else if(p && d<260 && d>70 && t>MKP.idleT && !birdsBusy() && !acSpeech.busy && !busy){ MKP.idleT=t+20+16*Math.random(); mkSay('idle'); } }
  const MKT_CSS=`
  #acw .mkt{position:absolute;left:12px;top:104px;width:min(372px,88vw);background:#fbf4e4;border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:8px 12px 9px;pointer-events:auto;display:none;max-height:calc(100vh - 116px);overflow:auto;box-sizing:border-box;}
  #acw .mkt.on{display:block;}
  #acw .mkt h3{margin:0;font:400 16px/1.2 Monoton,serif;color:#2c3a6b;}
  #acw .mkt i{display:block;font:italic 400 12.5px/1.3 "Bodoni Moda",serif;}
  #acw .mkt p{margin:3px 0;font:700 14px/1.3 "Bodoni Moda",serif;} #acw .mkt p b{color:#a3301f;font-size:17px;} #acw .mkt em{font-style:normal;} #acw .mkt .up{color:#2a7a44;} #acw .mkt .dn{color:#b8301f;}
  #acw .mkt table{width:100%;border-collapse:collapse;font:400 11.5px/1.3 "Space Mono",monospace;} #acw .mkt th{font:700 12px/1.3 "Bodoni Moda",serif;text-align:right;padding:2px 3px;} #acw .mkt td{text-align:right;padding:3px 3px 1px;white-space:nowrap;} #acw .mkt td:first-child{text-align:left;font:700 13px/1.2 "Bodoni Moda",serif;}
  #acw .mkt .on{background:#f0dca8;} #acw .mkt tr.p{border-top:1px dashed rgba(20,16,22,.35);} #acw .mkt tr.b td{text-align:right;padding:0 0 5px;font:italic 400 11.5px/1.2 "Bodoni Moda",serif;} #acw .mkt tr.b span{float:left;padding-top:7px;opacity:.85;}
  #acw .mkt button{display:inline-block;border-radius:8px;font-size:12.5px;line-height:1.2;padding:5px 9px;min-height:0;margin:1px 0 0 5px;box-shadow:2px 2px 0 #141016;} #acw .mkt>button{display:block;width:100%;margin:4px 0 0;text-align:left;} #acw .mkt button[disabled]{opacity:.38;cursor:default;}
  #acw .mkt small{display:block;margin-top:5px;font:italic 400 12px/1.3 "Bodoni Moda",serif;opacity:.8;}
  #acw.touch .mkt{left:12px;top:92px;max-height:calc(100vh - 100px);}
  @media (max-width:560px) and (orientation:portrait){ #acw .mkt, #acw.touch .mkt{left:50%;transform:translateX(-50%);top:200px;max-height:calc(100vh - 330px);} }
  `;
