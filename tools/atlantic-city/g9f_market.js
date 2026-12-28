
  // ---------- THE PRICE BOARD: shares and land, at what they went for in each year ----------
  // (The steward, 2026-12-23: "I want you to make sure pricing is correct on a timeline basis. I want the 1927 price vs 1929 post
  // collapse price we're trying to time the stock and real estate pricing at the tops and bottoms.")
  // Next to the Finch window, in every year, somebody chalks up what things go for. Two kinds of thing, and they do not move together:
  //   * a slice of the averages: a hundredth of the level, at the real close of the real day (g_averages.js). $1.86 in August 1927,
  //     $3.81 at the top on 3 September 1929, $1.99 on 13 November, 41 cents on 8 July 1932, $27.22 at the top on 25 August 1987,
  //     $17.39 on 19 October, some $490 in the winter of 2027
  //   * a lot 25 feet by 100: out on the meadows, in the Inlet, or on the Boardwalk. What such ground went for is worked out from
  //     sales, court cases and auctions (HISTORY.md, "Prices"; research records ECO-…): dear in 1927, no buyers after the crash,
  //     dearest in the casino years, and next to nothing today
  // They pay with what is in their pocket that year. A paper bought is good in any later year, and only there: nobody in 1927 takes
  // a share dated 1987. So the thing to work out is what to hold on each leg of the way round.
  // And they can play the crash (the steward, 2026-12-23: "I want them to play the crash on the market"): buy with the broker's money,
  // or bet that it falls. Then what they put down is all that stands between them and the broker: when the day's close leaves less
  // than a tenth of what the position is worth, he sells them out. The land is by the street, and by the block: g9g_land.js. The record keeps every deal, with its
  // date and price, and a price that was not that day's is not believed (fold, g5_time).
  const MKP={ x:756, z:20, panel:false, first:0 }, YERA={1927:'1927',1929:'1929',1932:'1932',1987:'1987',1989:'1987'}, mkEra=y=>YERA[y]||'now';
  // cents for one lot: m out on the meadows, i a house lot in the Inlet, b a shop lot on the Boardwalk. The records give a range for each
  // (research/gaps/ECO.md); the price here is the middle of it (the middle in proportion, so that ten times more and ten times less weigh the same)
  // (1929: after the crash; before it, between that and 1927's. 1932: a year's back taxes on it, at the city's tax sale. Both are guesses: HISTORY.md)
  const LANDPX={ '1927':{m:110000, i:950000, b:15000000}, bm:{m:40000, i:580000, b:10000000}, '1929':{m:15000, i:350000, b:7000000}, '1932':{m:500, i:10500, b:170000}, '1987':{m:1600000, i:5200000, b:17000000}, now:{m:3000000, i:2400000, b:9500000} };
  const LANDS={ m:{name:'A lot out on the meadows', one:'meadow lot', many:'meadow lots'}, i:{name:'A house lot in the Inlet', one:'Inlet lot', many:'Inlet lots'}, b:{name:'A lot on the Boardwalk', one:'Boardwalk lot', many:'Boardwalk lots'} };
  const AVG={}; for(const e in AVERAGES) AVG[e]=AVERAGES[e].split(' ').map(q=>[q.slice(0,5), +q.slice(6)]);
  // the last close there is on a day (by three in the afternoon it is that day's; before that, the one before)
  function avgAt(e, md, h){ const A=AVG[e]; let k=0; for(let i=0;i<A.length;i++) if(A[i][0]<md || (A[i][0]===md && (h==null || h>=15))) k=i; return k; }
  const avgOld=(y, c)=>y===1989 && c>=2440 && c<=2740;   // (a deal from the summer of 1989, in a game saved before home was moved to 1987: its prices are taken as they were)
  const avgOn=(y, md)=>{ const q=AVG[mkEra(y)].find(a=>a[0]===md); return q ? Math.round(q[1]/100) : 0; };   // (cents for a slice)
  const mkStamp=(y, md)=>(y===1989 ? 1987 : y)*10000+(+(y===1989 ? '08-25' : String(md||'01-01')).replace('-',''));
  // (which prices of land hold on a day of a year: 1929 has two sets, before Black Thursday and after)
  const landKey=(y, md)=>{ const e=mkEra(y); return e==='1929' && String(md)<'10-24' ? 'bm' : e; };
  function mkNow(){ const e=W.era, k=avgAt(e, CAL.day ? CAL.day[0] : '99-99', W.hour), A=AVG[e], y=eraYear(e); return {e, y, k, md:A[k][0], land:landKey(y, A[k][0]), lvl:A[k][1], was:k ? A[k-1][1] : A[k][1], px:Math.round(A[k][1]/100), at:mkStamp(y, A[k][0])}; }

  // ---- what the record says about shares and land (called by fold, line by line) ----
  function mkFold(S, e){ const d=e.d||{}, era=mkEra(e.y), at=mkStamp(e.y, d.d);
    if(e.k==='sh'){ if(!((d.n|0)>0) || (avgOn(e.y, d.d)!==(d.c|0) && !avgOld(e.y, d.c|0))) return false; S.sh.push({n:d.n|0, left:d.n|0, c:d.c|0, y:e.y, at}); return true; }
    if(e.k==='ss'){ let n=d.n|0; const L=S.sh.filter(q=>q.left && q.at<=at); if(!(n>0) || (avgOn(e.y, d.d)!==(d.c|0) && !avgOld(e.y, d.c|0)) || L.reduce((a,q)=>a+q.left,0)<n) return false; for(const q of L){ const t=Math.min(q.left,n); q.left-=t; n-=t; } S.shGot+=(d.n|0)*(d.c|0); return true; }
    if(e.k==='mb' || e.k==='fb'){ const n=d.n|0, c=d.c|0, s=d.s|0, k=MK_LEND[era]; if(!k || !(n>0) || avgOn(e.y, d.d)!==c || s<Math.ceil(n*c/k) || s>=n*c || s>mkRoom(S, era)) return false; S.pos.push({k:e.k, n, c, s, y:e.y, at, ln:e.n}); return true; }
    if(e.k==='pc'){ const p=S.pos.find(q=>q.ln===(d.n|0)); if(!p || p.done || p.at>at || avgOn(e.y, d.d)!==(d.c|0)) return false; p.done={c:d.c|0, y:e.y, at, got:posPay(p, d.c|0, at), w:d.w ? 1 : 0}; S.shGot+=p.done.got; return true; }
    if(d.k!=null && (e.k==='lb' || e.k==='ls')) return blkFold(S, e, at);   // (a lot of a named block: g9g_land)
    if(e.k==='lb'){ if(!LANDS[d.a] || LANDPX[era][d.a]!==(d.c|0)) return false; const l={a:d.a, c:d.c|0, y:e.y, at, n:e.n, t:String(d.t||'')};
      if(d.a==='b'){ if(!(isFinite(d.x0) && d.x1>d.x0) || S.lots.some(o=>!o.sold && o.x0<d.x1 && d.x0<o.x1)) return false; l.x0=+d.x0; l.x1=+d.x1; S.lots.push(l); } else S.plots.push(l); return true; }
    if(e.k==='ls'){ const l=S.lots.concat(S.plots).find(q=>q.n===(d.n|0)); if(!l || l.sold || lotStamp(l)>at || LANDPX[era][l.a||'b']!==(d.c|0)) return false; l.sold={c:d.c|0, n:e.n, y:e.y}; if(era==='1987' && (l.a||'b')==='b'){ S.sold87+=d.c|0; S.soldN++; } return true; }
    return false; }
  const lotStamp=l=>l.at || mkStamp(l.y, l.y===1929 ? '10-29' : '07-01');   // (a lot from an old saved game has a year and no day)
  const mkSlices=(S, at)=>S.sh.reduce((a,q)=>a+(at==null || q.at<=at ? q.left : 0), 0);
  const mkLots=(S, a, at)=>(a==='b' ? S.lots : S.plots.filter(l=>l.a===a)).filter(l=>!l.sold && (at==null || lotStamp(l)<=at));

  // ---- borrowed money, and bets on the fall ----
  // MK_LEND: a dollar down for how many dollars' worth (a third down in the twenties, half down in 1987; nobody lends in 1932, and the
  // machine of 2027 takes money only). A long ('mb'): s is what they put down, the rest is lent at 6% a year. A bet on the fall ('fb'):
  // s is put down, and they gain or lose what the averages lose or gain on the whole of it.
  // MK_CAP: the most of a customer's own money the old house will have out on borrowed shares and bets at one time, in cents (the game's own rule:
  // without it one autumn, slept through again and again, would buy the whole country)
  const MK_CAP={ '1927':500000, '1929':500000 }, mkRoom=(S, e)=>MK_CAP[e] ? Math.max(0, MK_CAP[e]-posOpen(S).reduce((a,p)=>a+p.s,0)) : Infinity;
  const MK_LEND={ '1927':3, '1929':3, '1987':2 }, stampDays=a=>Math.floor(Date.UTC(Math.floor(a/10000), Math.floor(a/100)%100-1, a%100)/864e5);
  const posLoan=(p, at)=>p.k==='mb' ? Math.round((p.n*p.c-p.s)*(1+0.06*Math.max(0, stampDays(at)-stampDays(p.at))/365)) : 0;
  const posLeft=(p, c, at)=>p.k==='mb' ? p.n*c-posLoan(p, at) : p.s+p.n*(p.c-c);   // (what would be theirs, closed at c)
  const posPay=(p, c, at)=>Math.max(0, posLeft(p, c, at));
  const posCall=(p, c, at)=>posLeft(p, c, at)<0.1*p.n*c;   // (the margin clerk comes)
  // the level of the averages at which he comes: a fall for a long, a rise for a bet on the fall
  const posEdge=p=>p.k==='mb' ? (p.n*p.c-p.s)/(0.9*p.n) : (p.s+p.n*p.c)/(1.1*p.n);
  const posOpen=S=>S.pos.filter(p=>!p.done);
  function posClose(p, q, wiped, quiet){ const got=posPay(p, q.px, q.at), B=me(); recAdd('pc', {n:p.ln, c:q.px, d:q.md, w:wiped ? 1 : 0}, B); if(got) mkGet(got); return got; }
  // each close, once: anybody whose money has run out is sold out at it
  function mkCalls(q){ const S=fold(), out=[]; for(const p of posOpen(S)) if(p.at<=q.at && posCall(p, q.px, q.at)) out.push([p, posClose(p, q, true)]); if(!out.length) return false;
    const lost=out.reduce((a,[p,g])=>a+p.s-g,0); toast('Wiped out', 'The averages closed at '+lvlTxt(q.lvl)+'. The broker sold '+(out.length===1 ? 'their position' : 'all of it')+' to get his own money back, and '+round$(lost)+' of theirs went with it.'); if(W.au) sfxCoin(5);
    mkSay('wiped'); mindLater(3.2, ()=>{ if(W.on && !birdsBusy()) birdsSay(FRESH_OF(ROAD_SAY.wiped)); }); timeHud(); return true; }
  const lvlTxt=v=>(v/100).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
  // leaving a year: what is borrowed is settled at the last close, except a long carried from 1927 into 1929 (the same broker, the same book)
  function mkLeave(to){ if(!W.haul || !CAL.day) return; const S=fold(), q=mkNow(), L=posOpen(S).filter(p=>!(p.k==='mb' && W.era==='1927' && to==='1929')); if(!L.length) return; let got=0; for(const p of L) got+=posClose(p, q, false);
    mindLater(9, ()=>{ if(W.on) toast('Settled up', 'Borrowed money doesn’t travel. The broker closed it out at '+lvlTxt(q.lvl)+' and paid '+round$(got)+'.'); }); }
  // the days of a year have run out, and begin again: the same
  function mkYearEnd(){ if(W.era==='1929' || W.era==='1987') mkLeave(W.era); }

  // ---- the pocket of this year ----
  const mkPocket=()=>NOW() ? purse() : Math.max(0, (W.haul.cents|0)-goldFace(W.haul));
  function mkPay(c){ const H=W.haul; if(TODAY()) H.centsNow=(H.centsNow|0)-c; else if(Y87()) H.cents87=(H.cents87|0)-c; else { H.cents-=c; oldFix(H); } haulSave(); hudHaul(true); }
  function mkGet(c){ const H=W.haul; if(TODAY()) H.centsNow=(H.centsNow|0)+c; else if(Y87()) H.cents87=(H.cents87|0)+c; else oldPay(H, c); haulSave(); hudHaul(true); }
  // what they have seen things go for, year by year (kept in the browser): their own notebook
  const MKN={ px:null };
  function mkNote(){ if(!MKN.px){ try{ MKN.px=JSON.parse(localStorage.getItem('acw_px')||'{}')||{}; }catch(_){ MKN.px={}; } if(MKN.px['1989']){ if(!MKN.px['1987']) MKN.px['1987']=MKN.px['1989']; delete MKN.px['1989']; } } const q=mkNow(), P=MKN.px[q.e]||(MKN.px[q.e]={hi:0, lo:0});
    P.s=q.px; P.hi=Math.max(P.hi||0, q.px); P.lo=P.lo ? Math.min(P.lo, q.px) : q.px; try{ localStorage.setItem('acw_px', JSON.stringify(MKN.px)); }catch(_){} return MKN.px; }
  const big=c=>c>=100000000 ? '$'+(c/1e8).toFixed(1)+'M' : c>=1000000 ? '$'+Math.round(c/100000)+'k' : c>=100000 ? '$'+Math.round(c/100).toLocaleString('en-US') : c>=10000 ? '$'+Math.round(c/100) : money(c);
  const round$=c=>c>=10000 && c%100===0 ? '$'+(c/100).toLocaleString('en-US') : money(c);

  // ---------- the stand, and the board beside it ----------
  const MK_HOUSE={ '1927':['TWILLEY & CRUMB','#2c3a6b','#f0c050','BROKERS • LOTS\nDIRECT WIRE TO THE CITY'], '1929':['TWILLEY & CRUMB','#2c3a6b','#f0c050','BROKERS • LOTS\nMARGIN CLERK INSIDE'], '1932':['T. CRUMB, LATE OF TWILLEY','#4a4a52','#f0e8d0','THE AVERAGES, STILL\nAPPLES NEXT DOOR'], '1987':['CRUMB DISCOUNT','#d02a6a','#fff36a','STOCKS • LAND • CALL NOW'], now:['CRUMB KIOSK','#3a4048','#7ae0ff','LAND & SHARES\nTAP TO BEGIN'] };
  function mkBoardTex(){ if(MKP.tex) return MKP.tex; const c=document.createElement('canvas'); c.width=512; c.height=384; MKP.cv=c; MKP.tex=new T.CanvasTexture(c); return MKP.tex; }
  function mkBoardDraw(){ const c=MKP.cv; if(!c || !CAL.day) return; const q=mkNow(), key=q.e+q.md; if(MKP.drawn===key) return; MKP.drawn=key; const g=c.getContext('2d'), w=512, h=384, old=!NOW(), y87=Y87(), up=q.lvl>=q.was;
    g.fillStyle=old ? '#24352e' : y87 ? '#0c0a14' : '#10181f'; g.fillRect(0,0,w,h); if(old){ g.globalAlpha=0.09; g.fillStyle='#fff'; for(let i=0;i<9;i++) g.fillRect((i*97)%440, 40+(i*61)%300, 120, 14); g.globalAlpha=1; }
    const ink=old ? '#f3ead2' : y87 ? '#ffb43a' : '#d8f0ff', hot=old ? (up ? '#bfe6b0' : '#f0a890') : up ? '#5af08a' : '#ff5a5a', F=old ? 'italic 700 ' : '700 ', fam=old ? '"Bodoni Moda",serif' : '"Space Mono",monospace';
    g.textAlign='center'; g.fillStyle=ink; g.font=F+'34px '+fam; g.fillText('THE AVERAGES', w/2, 46); g.font=F+'92px '+fam; g.fillText((q.lvl/100).toLocaleString('en-US',{minimumFractionDigits:q.lvl>1e6?0:2, maximumFractionDigits:q.lvl>1e6?0:2}), w/2, 140);
    g.fillStyle=hot; g.font=F+'38px '+fam; const ch=(q.lvl-q.was)/100; g.fillText((up?'▲ +':'▼ −')+Math.abs(ch).toFixed(Math.abs(ch)>=100?0:2), w/2, 186);
    // the days so far, as a line
    const A=AVG[q.e].slice(0,q.k+1); if(A.length>1){ const lo=Math.min(...A.map(a=>a[1])), hi=Math.max(...A.map(a=>a[1])), X=i=>40+(w-80)*i/(Math.max(6,A.length-1)), Y=v=>262-58*(v-lo)/Math.max(1,hi-lo); g.strokeStyle=hot; g.lineWidth=5; g.lineJoin='round'; g.beginPath(); A.forEach((a,i)=>i?g.lineTo(X(i),Y(a[1])):g.moveTo(X(i),Y(a[1]))); g.stroke(); }
    g.fillStyle=ink; g.font=F+'27px '+fam; g.textAlign='left'; const P=LANDPX[q.land]; [['MEADOWS',P.m],['INLET',P.i],['BOARDWALK',P.b]].forEach(([n,v],i)=>{ const yy=302+i*31; g.textAlign='left'; g.fillText(n+' LOT', 34, yy); g.textAlign='right'; g.fillText(round$(v), w-34, yy); });
    if(TODAY()){ g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=1.6; g.beginPath(); for(const [a,b] of [[150,60],[60,10],[210,180],[330,250],[120,150],[20,210]]){ g.moveTo(150,60); g.lineTo(a+40,b+60); g.lineTo(a*1.4,b*1.5); } g.stroke(); }
    MKP.tex.needsUpdate=true; }
  const makeCrumb=()=>makeFolk({as:Y87() ? {k:'crumb87', c1:0xf4f4f8, c2:0x2a2e3a, c3:0xf0c050, hr:0x241a14, sk:0xf0c8a8, age:0, vig:3, drive:'LR', grip:[0,.8], who:'broker'}
    : {k:'crumb', c1:0x8a5a4a, c2:0x5a4a42, c3:0x2f5a48, hr:0x5a3a22, sk:0xf0c4a0, age:1, vig:Y29() ? 1 : 3, size:106, drive:'LR', who:'broker'}});
  function buildMarket(){ const y=MAP.DECK_Y, x=MKP.x, z=MKP.z, e=W.era, H=MK_HOUSE[e], G=new T.Group(); G.name='acw-market'; add(G); MKP.panel=false; MKP.seen=null; MKP.drawn=null; MKP.said=0; MKP.near=false; MKP.idleT=9; MKP.p=null;
    if(TODAY()){   // (nobody left behind the counter: a machine, scuffed, with a crack across it, and it still works)
      G.add(mobSolid([ pt(BOX(30,58,11), bwM(x,y+29,z-8,1), 0x3a4048), pt(BOX(33,3,14), bwM(x,y+1.5,z-8,1), 0x24282e), pt(BOX(33,11,13), bwM(x,y+58,z-7.6,1), 0x24282e), pt(BOX(12,5,6), bwM(x+4,y+17,z-1.5, 1,1,1, -0.5,0,0), 0x5a626c), pt(BOX(5,4,0.8), bwM(x-9,y+15,z-2.1, 1,1,1, 0,0,0.2), 0xe8c040), pt(BOX(4,3,0.8), bwM(x-8,y+10,z-2.1, 1,1,1, 0,0,-0.12), 0xd84a4a) ]));
      const m=new T.Mesh(new T.PlaneGeometry(26,19.5), mat({key:'mkboard', cel:false, map:mkBoardTex()})); m.position.set(x,y+40,z-2.2); G.add(m); hfBox(x-15,x+15,z-14,z-2,y+63,1);
      const s=new T.Mesh(new T.PlaneGeometry(31,8), mat({key:'tsign', cel:false, map:signTex('mk'+e, H[0], {w:512,h:132,bg:H[1],fg:H[2],font:'Anton'})})); s.position.set(x,y+58,z-1); G.add(s); }
    else { const a=makeBooth(e==='1987' ? {wall:0xf4ece0, trim:0xd02a6a, roof:0x2a1c3a, awn:0xd02a6a} : {wall:0x5a4636, trim:0x2c3a6b, roof:0x2c3a6b, awn:0xd8c8a0}, false, H.slice(0,3), [H[3], e==='1987'?'#f4ece0':'#f3e3c0', H[1]]); a.position.set(x,y,z); G.add(a); hfBox(x-26,x+26,z-22,z+2,y+60.2,1);
      // the board is up on the roof, where a bird can read it from the air (on the ground a street sign stood before it)
      const f=mobSolid([ pt(BOX(59,45,1.8), bwM(x,y+87,z-6, 1,1,1, 0.1,0,0), e==='1987' ? 0x2a2a34 : 0x5a3a22), pt(BOX(2,44,2), bwM(x-23,y+80,z-11, 1,1,1, 0.1,0,0), 0x4a3020), pt(BOX(2,44,2), bwM(x+23,y+80,z-11, 1,1,1, 0.1,0,0), 0x4a3020) ]); G.add(f);
      const m=new T.Mesh(new T.PlaneGeometry(56,42), mat({key:'mkboard', cel:false, map:mkBoardTex()})); m.position.set(x,y+87-0.1,z-4.95); m.rotation.x=0.1; G.add(m); hfHang(x-30,x+30,z-14,z-1,y+109,y+64,2);
      const fig=makeCrumb(); fig.root.position.set(x,y,z-9); G.add(fig.root); MKP.p={fig, x, y, z:z-9, hd:0, key:'road:brok', bank:'broker', speaking:false, ph:0, v:0}; }
    mkBoardDraw(); }

  // ---------- their dealings ----------
  const MKU={ tab:'s', amt:0, own:true, blk:null };   // (what the panel is set to: shares or land; a slice, half, or all of it; their own money or borrowed)
  // how many slices, and what they put down for them, at what the panel is set to
  function mkSize(q, have, own){ if(!own) have=Math.min(have, mkRoom(fold(), q.e)); const k=own ? 1 : MK_LEND[q.e]||1, most=Math.floor(have*k/q.px), n=MKU.amt===0 ? Math.min(1,most) : MKU.amt===1 ? Math.floor(most/2) : most; return {n, s:own ? n*q.px : Math.min(have, Math.ceil(n*q.px/k)), k}; }
  function mkDeal(k){ const S=fold(), q=mkNow(), have=mkPocket(), B=me();
    if(k==='tab-s' || k==='tab-l'){ MKU.tab=k[4]; mkDraw(); return; } if(/^amt[012]$/.test(k)){ MKU.amt=+k[3]; mkDraw(); return; } if(k==='own' || k==='lend'){ MKU.own=k==='own'; mkDraw(); return; }
    if(k==='look'){ mkLookUp(); return; } if(k.startsWith('nap')){ mkNap(k.slice(3)); return; } if(/^(lb|ls|bl|bs)/.test(k)){ blkDeal(k, S, q, have, B); timeHud(); mkDraw(); return; }
    if(k==='up' || k==='down'){ const own=k==='up' && (MKU.own || !MK_LEND[q.e]), z=mkSize(q, have, own); if(!own && have>=q.px && mkRoom(S, q.e)<q.px) return mkSay('limit'); if(!(z.n>0) || have<z.s) return mkSay('broke'); if(k==='down' && !MK_LEND[q.e]) return mkSay('no');
      mkPay(z.s); if(own){ recAdd('sh',{n:z.n, c:q.px, d:q.md},B); mkSay(q.lvl<q.was ? 'buyDown' : 'buy'); if(!MKN.shs){ MKN.shs=1; toast('★ '+(z.n===1 ? 'A slice' : z.n+' slices')+' of the averages','Bought at '+money(q.px)+' the slice. The paper is good in any later year. Watch what it goes for there.'); } }
      else { const e=recAdd(k==='up' ? 'mb' : 'fb',{n:z.n, c:q.px, d:q.md, s:z.s},B), p=fold().pos.find(a=>a.ln===e.n); mkSay(k==='up' ? 'margin' : 'short'); if(p) toast(k==='up' ? '★ Bought on borrowed money' : '★ A bet that it falls', round$(z.s)+' down, '+round$(z.n*q.px)+' at stake. If the averages close '+(k==='up' ? 'under ' : 'over ')+lvlTxt(posEdge(p)*100)+', it’s gone.'); } sfxCoin(100); }
    else if(k==='sa'){ const n=mkSlices(S,q.at); if(!n) return mkSay(mkSlices(S) ? 'early' : 'none'); const paid=S.sh.filter(a=>a.left && a.at<=q.at).reduce((a,b)=>a+b.left*b.c,0), got=n*q.px; mkGet(got); recAdd('ss',{n, c:q.px, d:q.md},B); sfxCoin(5000); mkSay(got>=paid ? 'sellUp' : 'sellDown');
      toast((got>=paid ? '★ Sold for ' : 'Sold for ')+round$(got), n+' slice'+(n===1?'':'s')+' that cost '+round$(paid)+'. '+(got>=paid*1.5 ? (got/paid).toFixed(got/paid>=10?0:1)+' times the money.' : got>=paid ? 'A little ahead.' : 'That one was the wrong way round.')); }
    else if(k.startsWith('pc')){ const p=posOpen(S).find(a=>a.ln===+k.slice(2)); if(!p) return; if(p.at>q.at) return mkSay('early'); const got=posClose(p, q, false); sfxCoin(5000); mkSay(got>=p.s ? p.k==='fb' ? 'shortWin' : 'sellUp' : 'sellDown');
      toast((got>=p.s ? '★ Settled for ' : 'Settled for ')+round$(got), 'They put down '+round$(p.s)+(p.k==='fb' ? ' on a fall from ' : ' and borrowed the rest, at ')+lvlTxt(p.c*100)+'. '+(got>=p.s*1.3 ? (got/p.s).toFixed(1)+' times the money.' : got>=p.s ? 'A little ahead.' : round$(p.s-got)+' of it is gone.')); }
    timeHud(); mkDraw(); const O=mate(), up=/^(sa|pc)/.test(k); if(O && !birdsBusy()) mindLater(2.6, ()=>{ if(W.on && MKP.panel && !birdsBusy()) say(O, birdOne(O, up ? 'mksell' : 'mkbuy'), 2.8); }); }
  function mkSay(k){ const p=MKP.p, L=(MKT_SAY[Y29() && !CRASH() ? 'bm' : W.era]||{})[k]||MKT_SAY.any[k]; if(p && L && W.t>(MKP.quiet||0)){ MKP.quiet=W.t+1.2; const x=FRESH.pick(L); p.speaking=true; roadSay(p, x, clamp(1.8+x.length*0.05,2.4,5)); mindLater(clamp(1.8+x.length*0.05,2.4,5), ()=>{ p.speaking=false; }); }
    else if(!p) hint({broke:'Not enough of this year’s money for that', early:'“PAPER DATED LATER THAN TODAY. DECLINED.”', none:'Nothing of that kind to sell', no:'Nobody lends here'}[k] || 'The machine thinks about it, and says DONE'); else if(k==='broke') hint('Not enough of this year’s money for that'); }
  // (a nap on the rail: tomorrow, a week on, or to a day they know by its date; every close on the way is a close, and the margin clerk works them all)
  const MK_DATES={ '1929':[['10-24','the first bad Thursday'],['10-29','the worst day'],['11-13','the bottom, for now']], '1987':[['10-16','the last Friday'],['10-19','the day it fell']], '1932':[['07-08','the very bottom']] };
  function mkNap(how){ const A=ALMANAC[CAL.era].days, a0=mkNow(), n0=CAL.i; let left=how==='7' ? 7 : how && how.includes('-') ? 99 : 1, wrapped=false, wiped=false;
    while(left-->0){ if(CAL.i>=A.length-1 && n0!==CAL.i) break; if(CAL.i>=A.length-1) wrapped=true; calNext(); W.hour=15.2; if(mkCalls(mkNow())) { wiped=true; break; } if(wrapped || (how && how.includes('-') && CAL.day[0]>=how)) break; }
    calSave(); W.hour=15.2; CAL.h=15.2; CAL.shown=CAL.i; mkBoardDraw(); mkNote(); const q=mkNow(), ch=q.lvl-a0.lvl; if(!wiped) toast(calName(), wrapped ? 'They went to sleep in '+(CAL.era==='1929' ? 'November and woke up in September' : CAL.era==='1987' ? 'October and woke up in August' : 'one summer and woke up at the start of it')+'. Nobody else noticed.' : (how==='' || !how ? 'They slept through the night and half the day. ' : 'They slept a good long while. ')+'The averages closed at '+lvlTxt(q.lvl)+(ch<0 ? ', down ' : ', up ')+lvlTxt(Math.abs(ch))+(how ? ' since they shut their eyes.' : '.'));
    if(wrapped && ROAD_SAY['again'+(CAL.era==='1929' ? '29' : CAL.era==='1987' ? '87' : '')]) birdsWhen(ROAD_SAY['again'+(CAL.era==='1929' ? '29' : '87')], 14); mkDraw(); }
  // 2027: the machine knows everything, if anybody asks it
  function mkLookUp(){ if(!ROAD.seen.tops){ ROAD.seen.tops=1; roadSave(); birdsReset(6); mindLater(1.2, ()=>{ if(W.on) birdsSay(ROAD_SAY.lookUp); }); } if(W.au) sfxChime(); toast('★ When did it crash?','September 3, 1929: the top, 381. October 24 and 29: the crash. November 13: 199. July 8, 1932: the bottom, 41. August 25, 1987: the top, 2,722. October 19: down 508 in a day.'); mkDraw(); }

  // ---------- the panel ----------
  function mkShow(on){ if(!W.hud) return; let el=W.hud.querySelector('.mkt'); MKP.panel=on; if(!on){ if(el) el.classList.remove('on'); return; }
    if(!el){ el=document.createElement('div'); el.className='mkt'; W.hud.appendChild(el); el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-m]'); if(!b || b.disabled) return; e.preventDefault(); mkDeal(b.dataset.m); }); }
    mkNote(); mkDraw(); el.classList.add('on'); }
  const MK_YEARS=['1927','1929','1932','1987','now'];
  function mkDraw(){ const el=W.hud && W.hud.querySelector('.mkt'); if(!el || !W.haul || !MKP.panel) return; const S=fold(), q=mkNow(), have=mkPocket(), N=mkNote(), H=MK_HOUSE[q.e], dn=q.lvl<q.was;
    const bt=(k,t,ok,cl)=>'<button data-m="'+k+'"'+(cl ? ' class="'+cl+'"' : '')+(ok===false?' disabled':'')+'>'+t+'</button>', seen=(e,v)=>roadFound(e) && N[e] ? v(N[e]) : e===q.e ? v(N[e]||{}) : '?';
    let h='<h3>Land &amp; Shares</h3><i>'+esc(H[0].replace(/\b(\w)(\w*)/g,(m,a,b)=>a+b.toLowerCase()))+' · '+esc(calName())+'</i>';
    h+='<p class="tabs">'+bt('tab-s','Shares',true,MKU.tab==='s'?'sel':'')+bt('tab-l','Land',true,MKU.tab==='l'?'sel':'')+'<span>In your pocket <b>'+money(have)+'</b></span></p>';
    if(MKU.tab==='l') h+=blkDraw(S, q, have, bt, seen);
    else { const lend=MK_LEND[q.e], own=MKU.own || !lend, zu=mkSize(q, have, own), zd=lend ? mkSize(q, have, false) : null, nS=mkSlices(S,q.at), nAll=mkSlices(S), avg=nS ? S.sh.filter(a=>a.left && a.at<=q.at).reduce((a,b)=>a+b.left*b.c,0)/nS : 0;
      h+='<p class="avg">The averages <b>'+lvlTxt(q.lvl)+'</b> <em class="'+(dn?'dn':'up')+'">'+(dn?'▼ ':'▲ ')+lvlTxt(Math.abs(q.lvl-q.was))+'</em> <span>a slice is '+money(q.px)+'</span></p>';
      h+='<table><tr>'+MK_YEARS.map(e=>'<th'+(e===q.e?' class="on"':'')+'>'+(e==='now'?'2027':e)+'</th>').join('')+'</tr><tr class="p">'+MK_YEARS.map(e=>'<td'+(e===q.e?' class="on"':'')+'>'+(e===q.e ? money(q.px) : seen(e, o=>o.lo && o.hi>o.lo*1.03 ? big(o.lo)+'–'+big(o.hi).replace('$','') : big(o.s)))+'</td>').join('')+'</tr></table>';
      h+='<p class="set"><span>How much</span>'+['1 slice','Half','All I can'].map((t,i)=>bt('amt'+i,t,true,MKU.amt===i?'sel':'')).join('')+'</p>';
      if(lend) h+='<p class="set"><span>Whose money</span>'+bt('own','Our own',true,own?'sel':'')+bt('lend','Borrow, '+lend+' for 1',true,own?'':'sel')+'</p>';
      h+='<p class="go">'+bt('up','▲ It goes up<small>'+(zu.n ? 'buy '+zu.n.toLocaleString('en-US')+' for '+money(zu.n*q.px) : 'not enough for one')+'</small>',zu.n>0,'up')+(lend ? bt('down','▼ It falls<small>'+(zd.n ? 'bet on '+zd.n.toLocaleString('en-US')+' slice'+(zd.n===1?'':'s') : mkRoom(S,q.e)<q.px ? 'the house limit' : 'not enough for one')+'</small>',zd.n>0 || mkRoom(S,q.e)<q.px,'dn') : '')+'</p>';
      const edge=(k,z)=>posEdge({k, n:z.n, c:q.px, s:z.s}); let say=q.e==='1932' ? 'Nobody lends, and nobody takes a bet, in 1932. Cash only.' : q.e==='now' ? 'The machine takes money and nothing else.' : 'With our own money we can wait as long as we like.';
      if(lend && !own && zu.n) say='Up: put down '+money(zu.s)+', the broker lends '+money(zu.n*q.px-zu.s)+'. Closes under '+lvlTxt(edge('mb',zu)*100)+', and it’s all gone.'; if(lend && mkRoom(S,q.e)<q.px) say='The house has all of your money it will take on borrowed shares and bets: '+round$(MK_CAP[q.e])+'. Settle one first.'; if(lend && zd.n) say+=' Falls: put down '+money(zd.s)+'. Closes over '+lvlTxt(edge('fb',zd)*100)+', and it’s all gone.'; h+='<small>'+say+'</small>';
      const P=posOpen(S); if(nAll || P.length){ h+='<table class="hold">'; if(nAll) h+='<tr><td>'+nAll.toLocaleString('en-US')+' slice'+(nAll===1?'':'s')+(nS ? ', cost '+money(avg)+' each' : ', dated later than today')+'</td><td>'+(nS ? round$(nS*q.px) : '')+'</td><td>'+bt('sa','Sell',nS>0)+'</td></tr>';
        for(const p of P){ const v=posPay(p,q.px,q.at); h+='<tr><td>'+(p.k==='mb' ? '▲ '+p.n+' on borrowed money' : '▼ '+p.n+' on the fall')+', from '+lvlTxt(p.c*100)+'<br><em>gone if it closes '+(p.k==='mb'?'under ':'over ')+lvlTxt(posEdge(p)*100)+'</em></td><td class="'+(v>=p.s?'up':'dn')+'">'+round$(v)+'</td><td>'+bt('pc'+p.ln,'Settle',p.at<=q.at)+'</td></tr>'; } h+='</table>'; } }
    const D=ROAD.seen.tops && MK_DATES[q.e] ? MK_DATES[q.e].filter(d=>d[0]>CAL.day[0]) : []; h+='<p class="set"><span>Nap on the rail</span>'+bt('nap','till tomorrow')+bt('nap7','a week')+'</p>'+(D.length ? '<p class="set">'+D.map(d=>bt('nap'+d[0], 'till '+CAL_MON[+d[0].slice(0,2)-1].slice(0,3)+' '+(+d[0].slice(3))+'<small>'+d[1]+'</small>')).join('')+'</p>' : '');
    if(TODAY()) h+=bt('look','Look it up: “When did it crash?”');
    h+='<small>'+({'1927':'Buy it here, and it’s good in any later year. Never in an earlier one.','1929':CRASH() ? 'Everybody wants cash. The averages are still looking for the floor.' : 'Everybody says it only goes up. Everybody can’t be wrong.','1932':'Nobody wants shares, and nobody wants land. Somebody will.','1987':'The casinos want the Boardwalk, by the block. They won’t want it forever.',now:'Ground is cheap again. Paper never was dearer.'})[q.e]+'</small>';
    if(el._h!==h){ el._h=h; const y=el.scrollTop; el.innerHTML=h; el.scrollTop=y; } }

  // ---------- each frame ----------
  function marketTick(dt){ if(!W.birds.length || !W.haul) return; const B=me(), r=B.r, t=W.t, p=MKP.p; if((MKP.bt=(MKP.bt||0)-dt)<=0){ MKP.bt=1; mkBoardDraw(); const q=mkNow(); if(MKP.lastAt!==q.at){ MKP.lastAt=q.at; mkCalls(q); } }
    const d=Math.hypot(r.x-MKP.x-(p?10:0), r.z-MKP.z-20), near=B.mode==='ground' && Math.abs(B.g-MAP.DECK_Y)<3 && !W.cover && !GATE.ph && !IN.room && d<62 && r.z>MKP.z-2, busy=!!(W.don && W.don.talk) || !!(W.finch && (W.finch.talk || W.finch.panel)) || storyTalk(), post=near ? null : blkNear(r, B);
    if(post!==MKP.post){ MKP.post=post; if(post){ MKU.tab='l'; MKU.blk=post.b.id; } }   // (1932: a yellow post, and its street on the table)
    if(p) { roadFig(p, dt, r); const f=p.fig; f.arms[0].rotation.x=-0.9+(p.speaking ? Math.sin(t*6)*0.3 : 0); f.arms[1].rotation.x=Y87() ? 0 : -0.95+(p.speaking ? Math.sin(t*5+1)*0.35 : 0); f.arms[1].rotation.z=Y87() ? 6 : 0; }
    const want=(near || !!post) && !busy; if(want!==MKP.panel){ mkShow(want); if(want && near && t>(MKP.helloT||-99)+40){ MKP.helloT=t; ROAD.seen.mkt=1; roadSave(); mkSay('hello'); hudJob(true); } }
    if(MKP.panel){ if((MKP.dt=(MKP.dt||0)-dt)<=0){ MKP.dt=0.5; mkDraw(); } if(B.mode!=='air') W.camFocus=post ? [post.x, MAP.DECK_Y+34, post.z] : [MKP.x+(p?16:0), MAP.DECK_Y+34, MKP.z-6]; }
    else if(p && d<260 && d>70 && t>MKP.idleT && !birdsBusy() && !acSpeech.busy && !busy){ MKP.idleT=t+20+16*Math.random(); mkSay('idle'); } }
  const MKT_CSS=`
  #acw .mkt{position:absolute;left:12px;top:104px;width:min(372px,88vw);background:rgba(251,244,228,.99);border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:8px 12px 9px;pointer-events:auto;display:none;max-height:calc(100vh - 116px);overflow:auto;box-sizing:border-box;}
  #acw .mkt.on{display:block;}
  #acw .mkt h3{margin:0;font:400 16px/1.2 Monoton,serif;color:#2c3a6b;}
  #acw .mkt i{display:block;font:italic 400 12.5px/1.3 "Bodoni Moda",serif;}
  #acw .mkt p{margin:3px 0;font:700 14px/1.3 "Bodoni Moda",serif;} #acw .mkt p b{color:#a3301f;font-size:17px;} #acw .mkt em{font-style:normal;} #acw .mkt .up{color:#2a7a44;} #acw .mkt .dn{color:#b8301f;}
  #acw .mkt table{width:100%;border-collapse:collapse;font:400 11.5px/1.3 "Space Mono",monospace;} #acw .mkt th{font:700 12px/1.3 "Bodoni Moda",serif;text-align:right;padding:2px 3px;} #acw .mkt td{text-align:right;padding:3px 3px 1px;white-space:nowrap;} #acw .mkt td:first-child{text-align:left;font:700 13px/1.2 "Bodoni Moda",serif;}
  #acw .mkt .on{background:#f0dca8;} #acw .mkt tr.p{border-top:1px dashed rgba(20,16,22,.35);} #acw .mkt tr.b td{text-align:right;padding:0 0 5px;font:italic 400 11.5px/1.2 "Bodoni Moda",serif;} #acw .mkt tr.b span{float:left;padding-top:7px;opacity:.85;}
  #acw .mkt button{display:inline-block;border-radius:8px;font-size:12.5px;line-height:1.2;padding:5px 9px;min-height:0;margin:1px 0 0 5px;box-shadow:2px 2px 0 #141016;} #acw .mkt>button{display:block;width:100%;margin:4px 0 0;text-align:left;} #acw .mkt button[disabled]{opacity:.38;cursor:default;}
  #acw .mkt p.tabs,#acw .mkt p.set,#acw .mkt p.go{display:flex;align-items:center;gap:5px;flex-wrap:wrap;margin:5px 0;} #acw .mkt p button{margin:0;} #acw .mkt p.tabs span{margin-left:auto;font:italic 400 12.5px/1.2 "Bodoni Moda",serif;} #acw .mkt p.set>span{font:italic 400 12.5px/1.2 "Bodoni Moda",serif;min-width:82px;}
  #acw .mkt button.sel{background:#2c3a6b;color:#fbf4e4;} #acw .mkt p.go button{flex:1 1 0;font-size:15px;text-align:center;padding:7px 6px;} #acw .mkt p.go .up{background:#cfe8c4;color:#141016;} #acw .mkt p.go .dn{background:#f2c8ba;color:#141016;} #acw .mkt button small{display:block;margin:2px 0 0;font:italic 400 11.5px/1.15 "Bodoni Moda",serif;opacity:.85;}
  #acw .mkt p.avg span{font:italic 400 12.5px/1.2 "Bodoni Moda",serif;margin-left:6px;} #acw .mkt table.hold td{white-space:normal;text-align:right;vertical-align:middle;border-top:1px dashed rgba(20,16,22,.35);padding:4px 3px;} #acw .mkt table.hold td:first-child{font:400 12.5px/1.25 "Bodoni Moda",serif;} #acw .mkt table.hold em{font:italic 400 11px/1.2 "Bodoni Moda",serif;opacity:.8;}
  #acw .mkt .blks{display:grid;grid-template-columns:1fr 1fr;gap:5px;margin:5px 0;} #acw .mkt .blks button{margin:0;text-align:left;padding:5px 7px;} #acw .mkt .pips{letter-spacing:1.5px;font:700 12px/1 "Space Mono",monospace;} #acw .mkt .lots{list-style:none;margin:4px 0;padding:0;} #acw .mkt .lots li{display:flex;align-items:center;gap:6px;border-top:1px dashed rgba(20,16,22,.35);padding:3px 0;font:400 13px/1.25 "Bodoni Moda",serif;} #acw .mkt .lots li button{margin-left:auto;white-space:nowrap;}
  #acw .mkt small{display:block;margin-top:5px;font:italic 400 12px/1.3 "Bodoni Moda",serif;opacity:.8;}
  #acw.touch .mkt{left:12px;top:92px;max-height:calc(100vh - 100px);}
  @media (max-height:480px) and (orientation:landscape){ #acw.touch .mkt{left:162px;top:46px;width:min(372px,calc(100vw - 402px));max-height:calc(100vh - 54px);} }   /* (a phone held sideways: between the stick and the wings) */
  @media (max-width:560px) and (orientation:portrait){ #acw .mkt, #acw.touch .mkt{left:50%;transform:translateX(-50%);top:200px;max-height:calc(100vh - 330px);} }
  `;
