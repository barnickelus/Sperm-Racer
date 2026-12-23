  // ---------- BUYING UP THE TOWN: lots by the street, and streets by the block ----------
  // (The steward, 2026-12-23: "the atlantic city acquiring land monopoly theme is important also. So they need to buy up properties
  // at some point." The point is July of 1932: the bottom, when the city was selling lots for the taxes nobody could pay.)
  // Eleven blocks, each under the real name of its street or place, four lots to the block. One lot is worth what a lot is worth.
  // A whole block is worth five times that to a casino in 1987, for a casino needs room: one of them paid about half a million
  // dollars a lot for the lots it had to have, when odd lots a few streets off went for a fifth of that (research ECO-…, HISTORY.md).
  // In 1932 three lots of the four have come to the city for back taxes. The fourth has somebody on it who paid theirs, and who wants
  // four times the price. (The streets are the town's own; the owners are the game's. What a lot fetched at a sale of 1932 is not on
  // record anywhere it was looked for, so those prices are a guess: a year's taxes on it.)
  // f: how this block stands to the middle price of its kind (LANDPX). x: where it meets the boards. on: who will not sell in 1932.
  const BLOCKS=[
    {id:'mead', st:'The meadows',         a:'m', f:1,    x:null, on:'A man who digs clams',       now:'There’s a casino on the marsh, and it’s one of the open ones.'},
    {id:'nh',   st:'New Hampshire Avenue',a:'i', f:0.75, x:6430, on:'Two sisters with a boarding house', now:'Grass, and a bench that looks at the grass.'},
    {id:'vt',   st:'Vermont Avenue',      a:'i', f:0.9,  x:6010, on:'A retired sea captain',      now:'A few new houses, and a lot of sky between them.'},
    {id:'ri',   st:'Rhode Island Avenue', a:'i', f:1.05, x:5590, on:'A lady with nine cats',      now:'A chain-link fence with a very good view.'},
    {id:'ct',   st:'Connecticut Avenue',  a:'i', f:1.3,  x:5040, on:'A piano teacher',            now:'A casino went up here in 2012 and shut in 2014. It’s open again. For now.'},
    {id:'st',   st:'States Avenue',       a:'b', f:0.6,  x:3780, on:'A man who grinds spectacles',now:'There was a palace here. Now there’s a parking lot with a palace’s view.'},
    {id:'pa',   st:'Pennsylvania Avenue', a:'b', f:0.85, x:2100, on:'A family of candy makers',   now:'Still a casino. The carpet’s younger than it looks.'},
    {id:'tn',   st:'Tennessee Avenue',    a:'b', f:0.95, x:1260, on:'A fortune teller, who saw you coming', now:'Coffee, chocolate and a beer hall. Somebody’s trying.'},
    {id:'ky',   st:'Kentucky Avenue',     a:'b', f:1.2,  x:-420, on:'A hatter',                   now:'A lot. The best address in town, and it’s a lot.'},
    {id:'pp',   st:'Park Place',          a:'b', f:1.1,  x:-1470,on:'A widow, and her porch',     now:'They blew the big hotel up in 1978, and the casino after it in 2021.'},
    {id:'mo',   st:'Missouri Avenue',     a:'b', f:0.75, x:-2940,on:'A man who sells canes',      now:'Outlet stores. Thirty per cent off everything, all the time.'} ], BLK_N=4;
  const BLK=Object.fromEntries(BLOCKS.map(b=>[b.id,b]));
  // the four shop fronts of a block on the boards: the four nearest its street, the same four in every year (they are worked out from the row
  // as it stands, and written down with the deal)
  function blkFronts(b){ if(b.a!=='b') return null; if(BLK_F.era!==W.era || !BLK_F.n){ BLK_F.era=W.era; BLK_F.by={}; const used=new Set(), L=(W.lots||[]).slice(); BLK_F.n=L.length; for(const q of BLOCKS) if(q.a==='b'){ const near=L.map((l,i)=>[Math.abs((l.x0+l.x1)/2-q.x),i]).filter(z=>!used.has(z[1])).sort((m,n)=>m[0]-n[0]).slice(0,BLK_N).map(z=>z[1]).sort((m,n)=>m-n); near.forEach(i=>used.add(i)); BLK_F.by[q.id]=near.map(i=>L[i]); } }
    return BLK_F.by[b.id]; }
  const BLK_F={ era:null, n:0, by:{} };
  const niceC=c=>{ const m=c>=1e7 ? 5e5 : c>=1e6 ? 1e5 : c>=1e5 ? 5000 : c>=1e4 ? 500 : c>=1000 ? 100 : 25; return Math.round(c/m)*m; };
  // what one lot of it goes for: k, the prices' key (landKey); j, which lot; whole, as part of the block, to a casino in 1987
  const BLK_HOLD=4, BLK_WHOLE=5, blkPx=(k, b, j, whole)=>niceC(LANDPX[k][b.a]*b.f*(k==='1932' && j===BLK_N-1 ? BLK_HOLD : 1)*(k==='1987' && whole ? BLK_WHOLE : 1));
  const blkBuys=e=>e==='1927' || e==='1929' || e==='1932', blkSells=e=>e!=='1932';   // (in 1987 nobody sells: they are all waiting for a casino. In 1932 nobody buys)
  const blkLots=(S, b)=>(b.a==='b' ? S.lots : S.plots).filter(l=>l.k===b.id && !l.sold);
  const blkFull=(S, b, at)=>{ const L=blkLots(S, b); return L.length===BLK_N && L.every(l=>at==null || lotStamp(l)<=at); };
  // the record's lines for them (mkFold): a lot of a block bought; one sold; a whole block sold at once
  function blkFold(S, e, at){ const d=e.d, b=BLK[d.k], era=mkEra(e.y), key=landKey(e.y, d.d); if(!b || at==null) return false;
    if(e.k==='lb'){ const j=d.j|0; if(!blkBuys(era) || j<0 || j>=BLK_N || d.a!==b.a || blkPx(key,b,j)!==(d.c|0) || blkLots(S,b).some(l=>l.j===j)) return false; const l={a:b.a, k:b.id, j, f:b.f, c:d.c|0, y:e.y, at, n:e.n, t:String(d.t||'')};
      if(b.a==='b'){ if(!(isFinite(d.x0) && d.x1>d.x0) || S.lots.some(o=>!o.sold && o.x0<d.x1 && d.x0<o.x1)) return false; l.x0=+d.x0; l.x1=+d.x1; S.lots.push(l); } else S.plots.push(l); return true; }
    if(!blkSells(era)) return false; const L=d.w ? blkFull(S,b,at) ? blkLots(S,b) : [] : blkLots(S,b).filter(l=>l.n===(d.n|0) && lotStamp(l)<=at); if(!L.length || (d.c|0)!==blkPx(key,b,0,!!d.w)*L.length) return false;
    for(const l of L){ l.sold={c:Math.round((d.c|0)/L.length), n:e.n, y:e.y, w:d.w ? 1 : 0}; if(era==='1987' && b.a==='b'){ S.sold87+=l.sold.c; S.soldN++; } else if(era==='1987') S.soldLand=(S.soldLand|0)+l.sold.c; }
    if(d.w){ (S.blkSold=S.blkSold||{})[b.id]=e.y; if(era==='1987') S.blk87=(S.blk87|0)+1; } return true; }
  const blkSum=S=>{ S.blocks=BLOCKS.filter(b=>blkFull(S,b)).length; };

  // the errand (hudJob, g3_mob): what their land and their paper are waiting for. In 1932 the board, then the block they have begun; at home, the
  // casino that needs the block, or whoever pays for the rest. Each is shown until they have stood at the board with it.
  function landJob(){ if(!(Y32() || Y87()) || !roadFound() || !CAL.day || !W.haul) return null; const S=fold(), at=mkNow().at, pin=[MKP.x, MAP.DECK_Y+120, MKP.z]; let J=null;
    if(Y32()){ if(S.blocks) return null; const b=BLOCKS.filter(b=>blkLots(S,b).length).sort((a,c)=>blkLots(S,c).length-blkLots(S,a).length)[0];
      if(b) J={key:'half'+b.id+blkLots(S,b).length, text:blkOn(b).replace(/^t/,'T')+' · '+blkLots(S,b).length+' of 4 lots are yours · the price board'}; else if(W.haul.cents>=500) J={key:'cheap', text:'The broker’s still got a board up · see what a lot goes for'}; }
    else { const b=BLOCKS.find(b=>blkFull(S,b,at)), old=S.lots.concat(S.plots).some(l=>!l.sold && lotStamp(l)<=at) || S.sh.some(q=>q.left && q.at<=at && q.y!==1987);
      if(b) J={key:'whole'+b.id, text:'You own all of '+blkOn(b)+', and a casino needs it · the price board'}; else if(old) J={key:'paper', text:'What you bought back then is worth money now · the price board'}; }
    if(!J) return null; if(MKP.panel) MKP.seen=J.key; return MKP.seen===J.key ? null : Object.assign(J,{pin}); }

  // ---------- their dealings in land (the panel's buttons: lb<block>.<lot>, bl<block> the rest of it, ls<lot's line>, bs<block> the whole block) ----------
  function blkDeal(k, S, q, have, B){ const O=mate();
    if(k.startsWith('blk-')){ MKU.blk=k.slice(4)||null; return; }
    if(k.startsWith('lb')||k.startsWith('bl.')){ const all=k.startsWith('bl.'), [id,js]=(all ? k.slice(3) : k.slice(2)).split('.'), b=BLK[id]; if(!b || !blkBuys(q.e)) return; const F=blkFronts(b), mine=blkLots(S,b), T=[]; for(let j=0;j<BLK_N;j++) if((all || j===+js) && !mine.some(l=>l.j===j) && !(F && blkTaken(S,F[j]))) T.push(j); const sum=T.reduce((a,j)=>a+blkPx(q.land,b,j),0);
      if(!T.length) return; if(have<sum) return mkSay('broke'); mkPay(sum); for(const j of T){ const d={a:b.a, k:b.id, j, c:blkPx(q.land,b,j), d:q.md}; if(F && F[j]){ d.x0=Math.round(F[j].x0); d.x1=Math.round(F[j].x1); d.t=F[j].t; } recAdd('lb',d,B); if(F && F[j]) soldPost(F[j], true); }
      if(W.au){ sfxCoin(5000); sfxChime(); } const S2=fold(), full=blkFull(S2,b); blkPostsDraw(); mkSay(full ? 'block' : 'land');
      if(full){ toast('★ The whole block', b.st+', all four lots, for '+round$(blkLots(S2,b).reduce((a,l)=>a+l.c,0))+' together. One lot’s a fence. Four’s a casino.'); burst(me().r.x, me().r.y+20, me().r.z, 0xf0c040, 26, 70, 1.2, 5); const first=!ROAD.seen.block; ROAD.seen.block=1; roadSave(); mindLater(3, ()=>{ if(W.on) birdsWhen(S2.blocks===BLOCKS.length ? ROAD_SAY.town : first ? ROAD_SAY.block : FRESH_OF(ROAD_SAY.blocks), 12); }); }
      else { toast('★ '+(T.length===1 ? 'A lot' : T.length+' lots')+' on '+blkOn(b), 'Bought for '+round$(sum)+'. '+blkLots(S2,b).length+' of 4. '+(q.e==='1932' && T.includes(BLK_N-1) ? b.on+' took the money, and is moving to the mainland.' : 'The deed is good in any later year.')); if(O && !birdsBusy()) mindLater(2.6, ()=>{ if(W.on && !birdsBusy()) say(O, birdOne(O,'lotbuy'), 2.8); }); } return; }
    if(k.startsWith('ls')||k.startsWith('bs.')){ if(!blkSells(q.e)) return mkSay('none'); const whole=k.startsWith('bs.'); let l=null, b=null, c=0, paid=0;
      if(whole){ b=BLK[k.slice(3)]; if(!b || !blkFull(S,b,q.at)) return; paid=blkLots(S,b).reduce((a,x)=>a+x.c,0); c=blkPx(q.land,b,0,true)*BLK_N; mkGet(c); recAdd('ls',{k:b.id, w:1, c, d:q.md},B); }
      else { l=S.lots.concat(S.plots).find(x=>x.n===+k.slice(2)); if(!l || l.sold) return; if(lotStamp(l)>q.at) return mkSay('early'); b=l.k ? BLK[l.k] : null; paid=l.c; c=b ? blkPx(q.land,b,0) : LANDPX[q.e][l.a||'b']; mkGet(c); recAdd('ls',b ? {k:b.id, n:l.n, c, d:q.md} : {n:l.n, c, d:q.md},B); }
      if(W.au){ sfxCoin(5000); sfxChime(); } mkSay(c>=paid ? 'sellUp' : 'sellDown'); const x=c/Math.max(1,paid);
      toast((c>=paid ? '★ Sold for ' : 'Sold for ')+round$(c), whole ? 'All of '+blkOn(b)+', four lots that cost '+round$(paid)+', '+(q.e==='1987' ? 'to a casino that has to have it. ' : 'in one go. ')+(x>=1.5 ? Math.round(x).toLocaleString('en-US')+' times the money.' : '') : 'A '+LANDS[(b||l).a||'b'].one+' that cost '+round$(paid)+' in '+l.y+'. '+(x>=1.5 ? Math.round(x).toLocaleString('en-US')+' times the money.' : x>=1 ? 'A little ahead.' : 'That one was the wrong way round.')+(b && q.e==='1987' ? ' The whole block would have gone for five times as much a lot.' : ''));
      if(whole && q.e==='1987') mindLater(3, ()=>{ if(W.on) birdsWhen(FRESH_OF(ROAD_SAY.sold), 12); }); else if(O && !birdsBusy()) mindLater(2.6, ()=>{ if(W.on && !birdsBusy()) say(O, birdOne(O,'mksell'), 2.8); }); } }
  const blkTaken=(S, f)=>!!f && S.lots.some(o=>!o.sold && o.x0<Math.round(f.x1) && Math.round(f.x0)<o.x1);
  const blkOn=b=>b.id==='mead' ? 'the meadows' : b.st;

  // ---------- the land side of the panel: the blocks; or one block, lot by lot ----------
  function blkDraw(S, q, have, bt, seen){ const e=q.e, buy=blkBuys(e), pips=b=>{ const L=blkLots(S,b); let s=''; for(let j=0;j<BLK_N;j++) s+=L.some(l=>l.j===j) ? '■' : '□'; return s; }, b=MKU.blk && BLK[MKU.blk]; let h='';
    if(b){ const L=blkLots(S,b), F=blkFronts(b), full=blkFull(S,b,q.at), px=j=>blkPx(q.land,b,j); h+='<p class="set">'+bt('blk-','‹ All the streets')+'</p><p class="avg"><b>'+esc(b.st)+'</b> <span class="pips">'+pips(b)+'</span></p>';
      h+='<table><tr>'+MK_YEARS.map(y=>'<th'+(y===e?' class="on"':'')+'>'+(y==='now'?'2027':y)+'</th>').join('')+'</tr><tr class="p">'+MK_YEARS.map(y=>'<td'+(y===e?' class="on"':'')+'>'+seen(y, ()=>big(blkPx(y===e ? q.land : y,b,0)))+'</td>').join('')+'</tr></table><ul class="lots">'; let left=0;
      for(let j=0;j<BLK_N;j++){ const l=L.find(x=>x.j===j), hold=j===BLK_N-1, nm=F && F[j] ? 'The '+esc(lotName(F[j].t))+' lot' : 'Lot '+(j+1), oth=!l && F && blkTaken(S,F[j]);
        if(l) h+='<li><span>'+nm+' · yours, '+round$(l.c)+' in '+l.y+'</span>'+(blkSells(e) && !full ? bt('ls'+l.n,'Sell '+big(blkPx(q.land,b,0)),lotStamp(l)<=q.at) : '')+'</li>'; else if(oth) h+='<li><span>'+nm+' · yours already, from before</span></li>';
        else { if(buy) left+=px(j); h+='<li><span>'+nm+(e==='1932' ? hold ? ' · '+esc(b.on)+'. Taxes paid. Wants four times the price' : ' · the city’s, for the back taxes' : '')+'</span>'+(buy ? bt('lb'+b.id+'.'+j,'Buy '+round$(px(j)),have>=px(j)) : '')+'</li>'; } }
      h+='</ul>'; if(buy && left && BLK_N-L.length>1) h+=bt('bl.'+b.id, 'The rest of the block, '+round$(left), have>=left);
      if(blkSells(e) && L.length===BLK_N) h+=bt('bs.'+b.id, (e==='1987' ? '★ Sell the whole block to a casino, ' : 'Sell the whole block, ')+round$(blkPx(q.land,b,0,true)*BLK_N), full);
      if(e==='1987' && !full) h+='<small>One lot: '+round$(blkPx('1987',b,0))+'. The whole block: '+round$(blkPx('1987',b,0,true)*BLK_N)+'. A casino needs the room.</small>'; if(e==='now') h+='<small>'+esc(b.now)+(S.blkSold && S.blkSold[b.id]===1987 ? ' You sold it to them.' : '')+'</small>';
      if(e==='1932') h+='<small>Nobody else is bidding. Nobody is buying, either: it can’t be sold again this year.</small>'; return h; }
    h+='<div class="blks">'+BLOCKS.map(b=>bt('blk-'+b.id, esc(b.st.replace(' Avenue',' Ave'))+' <span class="pips">'+pips(b)+'</span><small>'+{m:'marsh',i:'the Inlet',b:'on the boards'}[b.a]+', '+big(blkPx(q.land,b,0))+' a lot</small>')).join('')+'</div>';
    const odd=S.lots.concat(S.plots).filter(l=>!l.k && !l.sold); if(odd.length){ h+='<ul class="lots">'; for(const a of ['b','i','m']){ const M=odd.filter(l=>(l.a||'b')===a).sort((m,n)=>m.c-n.c); if(M.length) h+='<li><span>'+M.length+' odd '+(M.length===1 ? LANDS[a].one : LANDS[a].many)+'</span>'+(blkSells(e) ? bt('ls'+M[0].n,'Sell one, '+big(LANDPX[e][a]),lotStamp(M[0])<=q.at) : '')+'</li>'; } h+='</ul>'; }
    h+='<small>'+(e==='1932' ? 'The city wants its taxes. Three lots of every four are on the yellow posts along the boards. Land by a post, or buy here.' : e==='1987' ? 'Nobody’s selling: they’re all waiting for a casino. The casinos pay five times as much a lot for a whole block.' : e==='now' ? 'Nobody’s waiting for a casino any more.' : e==='1929' && CRASH() ? 'Sellers everywhere, and it can go lower. Four lots make a block.' : 'Dear, and everybody says dearer tomorrow. Four lots make a block.')+'</small>'; return h; }

  // ---------- 1932: the yellow posts, one at each street that is for sale ----------
  // Land by one, and the block is on the table. The sign says how many lots are left, and turns to SOLD when all four are theirs.
  const TAXP={ L:[], root:null }, TAX_Z=16;
  function buildLots(){ TAXP.L=[]; TAXP.root=null; W.taxpost=null; if(!Y32()) return; const G=TAXP.root=new T.Group(); G.name='acw-taxposts'; add(G); const Y=MAP.DECK_Y;
    for(const b of BLOCKS){ if(b.x==null) continue; const F=blkFronts(b), x=F && F.length ? (F[0].x0+F[F.length-1].x1)/2 : b.x, at=roomPost ? roomPost(x, TAX_Z) : [x,TAX_Z]; const g=new T.Group(); g.position.set(at[0],Y,at[1]); G.add(g);
      g.add(mobSolid([ pt(BOX(2.6,46,2.6), bwM(0,23,0,1), 0xe8b83a), pt(BOX(3.4,2,3.4), bwM(0,46.6,0,1), 0x2a2830), pt(BOX(38,24,1.4), bwM(0,37,1.6,1), 0xe8b83a), pt(BOX(2.8,3,2.8), bwM(0,12,0,1), 0x2a2830) ]));
      const m=new T.Mesh(new T.PlaneGeometry(35.6,21.6), null); m.position.set(0,37,2.45); g.add(m); hfDisc(at[0],at[1],4,Y+48,2); TAXP.L.push({b, x:at[0], z:at[1], g, m, st:null}); }
    blkPostsDraw(); const k=TAXP.L.find(p=>p.b.id==='ky')||TAXP.L[0]; if(k) W.taxpost=[k.x,Y+40,k.z]; }
  function roomPost(x, z){ const bad=q=>Math.abs(q-FIN.x)<70 || Math.abs(q-MKP.x)<60 || Math.abs(q-SFE.x)<50 || Math.abs(q-ORG.x)<60 || Math.abs(q-EMP.x)<40 || Math.abs(q-FIN.wx)<60; let q=x; for(let i=1;i<9 && bad(q);i++) q=x+(i%2 ? 1 : -1)*Math.ceil(i/2)*36; return [q,z]; }
  function blkPostsDraw(){ if(!TAXP.L.length) return; const S=fold(); for(const p of TAXP.L){ const n=blkLots(S,p.b).length, k=p.b.id+n; if(p.st===k) continue; p.st=k; const full=n===BLK_N, st=p.b.st.toUpperCase().replace(' AVENUE',' AVE');
      p.m.material=mat({key:'tax-'+k, cel:false, map:signTex('tax-'+k, full ? 'SOLD\n'+st+'\nTONY & VINNY' : 'TAX SALE\n'+st+'\n'+(BLK_N-n)+(n===BLK_N-1 ? ' LOT LEFT' : n ? ' LOTS LEFT' : ' LOTS'), {w:512, h:310, bg:full ? '#f3e3c0' : '#f7d25a', fg:full ? '#a3301f' : '#1c1a20', font:'Anton'})}); } }
  // the post they are standing by
  function blkNear(r, B){ if(!TAXP.L.length || B.mode!=='ground' || Math.abs(B.g-MAP.DECK_Y)>3 || W.cover || GATE.ph || IN.room) return null; for(const p of TAXP.L) if(Math.hypot(r.x-p.x, r.z-p.z-14)<44) return p; return null; }
