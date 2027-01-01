
  // ---------- TIME: one record of what the two of them do, and each year worked out from it ----------
  // The two Atlantic Cities are a hundred years apart and the same two birds walk between them, so nothing about "today" is
  // kept on its own: it would drift from the past it is supposed to follow. There is ONE list, the record, and every line in
  // it is a thing that was done: who did it, in which year, where, and how many people were looking. Lines are only ever
  // added. Each carries a short check number worked from its own words and the line before it, so a line that was damaged or
  // cut out shows (a check against accidents; it is no lock against a determined cheat). Everything else is worked out from
  // the record on the spot (fold), and so the two years can never disagree:
  //   * the bank's book: what is put by in 1927 grows at 4½% a year until today; a lot bought on the boards is a shop with their
  //     names over the door today; a share is worth what the averages stand at
  //   * the family: Mr. Finch at the Penny Savings window speaks bird, and so does his great-granddaughter, but only if the
  //     two of them carried his note to Miss Wren. Without that there is nobody today who can hear them, and the money waits
  //   * history: a deed somebody saw is told today as a claim, with what backs it (the record's lines, the witnesses) and how
  //     far it can be trusted (never all the way): on record, in the papers, or only a legend
  //   * the check: a line that breaks the rules (a deposit before the account, a lot the book could not pay for) is set
  //     aside and said so, never quietly used
  // Every name here is the game's own.
  const REC={ key:'acw_record', lines:[], set:0, fold:null };
  function recHash(s){ let h1=0xdeadbeef^s.length, h2=0x41c6ce57^s.length;
    for(let i=0;i<s.length;i++){ const c=s.charCodeAt(i); h1=Math.imul(h1^c,2654435761); h2=Math.imul(h2^c,1597334677); }
    h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909); h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
    return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0'); }
  const recBody=e=>e.n+'|'+e.p+'|'+e.y+'|'+e.who+'|'+e.k+'|'+JSON.stringify(e.d);
  // (read back: every line's number, its link to the one before and its check must hold; from the first that does not, the rest is set aside)
  function recLoad(){ REC.lines=[]; REC.set=0; REC.fold=null; let raw=null; try{ raw=JSON.parse(localStorage.getItem(REC.key)||'[]'); }catch(_){ raw=null; }
    if(!Array.isArray(raw)) return; let prev='start';
    for(const e of raw){ if(!e || typeof e!=='object' || e.n!==REC.lines.length+1 || e.p!==prev || e.h!==recHash(recBody(e))){ REC.set=raw.length-REC.lines.length; break; } REC.lines.push(e); prev=e.h; } }
  function recSave(){ try{ localStorage.setItem(REC.key, JSON.stringify(REC.lines)); }catch(_){} }
  function recAdd(k, d, B){ const L=REC.lines, e={ n:L.length+1, p:L.length?L[L.length-1].h:'start', y:eraYear(W.era), who:B?(B.gull?'tony':'vinny'):'both', k, d:d||{} };
    e.h=recHash(recBody(e)); L.push(e); REC.set=0; REC.fold=null; recSave(); if(k==='ls' && e.d.w && Y87()) acScore.cue('sale'); return e; }   // (a whole block sold to the casino men: g_score.js)

  // ---------- the rules, and everything that follows from the record ----------
  const GROW=()=>Math.pow(1.045, NOW_YEAR-1927), LOT_PRICE=n=>200+100*n;   // (LOT_PRICE, LOT_CRASH, LOT_BOOM: what a lot went for in games saved before 23 December 2026, in cents; kept only so that those records still add up. What it goes for now: LANDPX, g9f_market)
  // 1929: the book carries two years of interest on what was put by in 1927 (it is kept in 1927's money, so a nickel put by
  // in 1929 goes in as a little less); and in the crash a lot on the boards goes for half what it fetched in 1927
  const G29=Math.pow(1.045, 2), LOT_CRASH=n=>LOT_PRICE(n)/2, book29=S=>Math.floor(S.bal27*G29+1e-6);
  // 1932: the Penny Savings shut its window in 1931, and Mr. Finch paid out every book he could find the owner of. Theirs he kept, in a
  // tin box, four years of interest and all. He gives it back if they ask; he can take no more in, for there is no bank to put it in
  const G32=Math.pow(1.045, 4), book32=S=>Math.floor(S.bal27*G32+1e-6), MK_KINDS=new Set(['sh','ss','lb','ls','mb','fb','pc']);
  // what the casino men offer for a lot in 1987, at the height of the boom: by its frontage on the boards, and more the nearer
  // the Sultana Palace (newly opened); rounded to $50,000. The game's own prices, as every price here is (HISTORY.md)
  const LOT_BOOM=l=>{ const w=Math.max(60, (l.x1-l.x0)|0), xc=(l.x0+l.x1)/2; return Math.round(w*9000*(1+0.6*Math.exp(-Math.abs(xc-300)/2500))/50000)*5000000; };
  // the street a lot stands at: the cross street that meets the boards nearest it, by its 1927 name (the names the board game
  // took from this town), or none if the nearest is far off
  function lotStreet(l){ const xc=(l.x0+l.x1)/2; let best=null, bd=1e9; for(const a of ACMAP.ank){ const d=Math.abs(a[0]-xc); if(d<bd && a[9]){ bd=d; best=a; } }
    return best && bd<320 ? String(best[9]).replace(/\s+/g,' ').trim() : ''; }
  const lotWhere=l=>{ const s=lotStreet(l); return s ? 'on the Boardwalk at '+s : 'on the Boardwalk'; };
  const cash=c=>'$'+(c/100).toLocaleString('en-US',{minimumFractionDigits:2, maximumFractionDigits:2});
  const esc=s=>String(s).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const anyOf=a=>a[Math.floor(Math.random()*a.length)];
  const lotName=t=>String(t||'shop').replace(/\s*\d+¢/g,'').replace(/\s*•\s*/g,' and ').toLowerCase().replace(/(^|\s)\S/g, m=>m.toUpperCase()).replace(/ And /g,' and ').replace(/ For /g,' for ').slice(0,30);
  const OWN_SIGN=['TONY & VINNY’S', {font:'Anton', bg:'#141016', fg:'#f0c050'}];
  // what people saw, and how it is told a hundred years on (w: 'a gull', 'a crow' or both; n: how many times)
  const DEEDS={
    hat:   { name:'The federal man’s hat',  max:6, t:(w,n)=>n>1 ? w+' snatched the hats off '+n+' federal men' : w+' snatched a federal man’s hat, in broad daylight' },
    feast: { name:'The fishermen’s bucket', t:w=>w+' emptied the fishermen’s bait bucket on the Ocean Pier' },
    square:{ name:'Friends of the family',  t:w=>w+' ran errands for Don Pellicano’s crowd' },
    prize: { name:'The vanished jewels',    max:6, t:(w,n,e)=>w+' made off with '+esc(e.d.name||'something shiny') },
    swim:  { name:'The swimming bird',      t:w=>w+' went swimming with the bathers, bold as brass' },
    rum:   { name:'The rum boats',          t:w=>w+' watched the rum boats land, and never told' } };
  const BOOK={open:1, dep:1, wd:1, sh:1, ss:1, mb:1, fb:1, pc:1, lb:1, ls:1, lot:1, note:1, match:1, heir:1, w89:1, sell:1};   // (the lines the bank's own book shows)
  const whoOf=L=>{ const g=L.some(e=>e.who==='tony'), c=L.some(e=>e.who==='vinny'); return g&&c ? 'a gull and a crow' : c ? 'a crow' : 'a gull'; };
  // how far a claim can be trusted, from what backs it: never nothing, never everything
  const confOf=(wit,n,doc)=>Math.min(0.97, 1-0.7*Math.pow(0.9,wit)*Math.pow(0.8,n-1)*(doc?0.07:1));
  const confWord=c=>c>=0.9?'on record':c>=0.6?'in the papers':'a legend';
  const confLead=c=>c>=0.9?'It’s on record:':c>=0.6?'The old papers say':'Legend has it';
  function fold(){
    if(REC.fold) return REC.fold;
    const S={ open:false, note:false, match:false, heir:false, bal27:0, put27:0, put29:0, putNow:0, lots:[], bad:[], deeds:{}, book:[], src:{}, macPts:0, macN:0, macUp:false, deeN:0, w89:false, sold87:0, soldN:0, sh:[], shGot:0, pos:[], plots:[], outNow:0 };
    for(const e of REC.lines){ const past=e.y===1927, y29=e.y===1929, y32=e.y===1932, y87=e.y===1987 || e.y===1989, today=!past && !y29 && !y32 && !y87, old=past || y29 || y32, d=e.d||{}; let ok=false;   // (a line is of the year it was done in: 1927, 1929, 1932, 1987 or today)
      if(e.k==='open'){ ok=old && !S.open; if(ok) S.open=true; }
      else if(e.k==='dep'){ const c=d.c|0; ok=c>0 && S.open && ((old && !y32) || (today && S.heir)); if(ok){ if(past){ S.bal27+=c; S.put27+=c; } else if(y29){ S.bal27+=Math.round(c/G29); S.put29+=c; } else S.putNow+=c; } }
      else if(e.k==='wd'){ const c=d.c|0; ok=c>0 && S.open && (past ? c<=S.bal27 : y29 ? c<=book29(S) : y32 ? c<=book32(S) : today && S.heir && c<=Math.round(S.bal27*GROW())+S.putNow-S.outNow); if(ok){ if(past) S.bal27-=c; else if(y29) S.bal27=Math.max(0, S.bal27-Math.ceil(c/G29)); else if(y32) S.bal27=Math.max(0, S.bal27-Math.ceil(c/G32)); else S.outNow+=c; } }   // (taken out again, to carry)
      else if(MK_KINDS.has(e.k)) ok=mkFold(S, e);   // (shares and land at the day's prices: g9f_market)
      else if(e.k==='w89'){ ok=y87 && !S.w89; if(ok) S.w89=true; }   // (1987: Walter Finch, at the land office on the boards, finds their deeds)
      else if(e.k==='sell'){ const L=S.lots.find(l=>l.n===(d.n|0)); ok=y87 && S.w89 && !!L && !L.sold && (d.c|0)===LOT_BOOM(L);   // (1987: a lot of theirs, sold to the casino men at the boom's price)
        if(ok){ L.sold={c:d.c|0, n:e.n}; S.sold87+=d.c|0; S.soldN++; } }
      else if(e.k==='lot'){ const c=y29 ? LOT_CRASH(S.lots.length) : LOT_PRICE(S.lots.length); ok=old && !y32 && S.open && (d.c|0)===c && (y29 ? book29(S) : S.bal27)>=c && isFinite(d.x0) && d.x1>d.x0 && !S.lots.some(l=>l.x0<d.x1 && d.x0<l.x1);
        if(ok){ S.bal27-=y29 ? Math.ceil(c/G29) : c; S.lots.push({a:'b', x0:+d.x0, x1:+d.x1, t:String(d.t||''), n:e.n, y:e.y, c}); } }
      else if(e.k==='note'){ ok=past && S.open && !S.note; if(ok) S.note=true; }
      else if(e.k==='match'){ ok=past && S.note && !S.match; if(ok) S.match=true; }
      else if(e.k==='heir'){ ok=today && S.match && !S.heir; if(ok) S.heir=true; }
      else if(e.k==='mac' || e.k==='dee'){ const f=d.f|0, c=d.c|0; ok=(e.k==='mac' ? old : today) && f>=0 && c>=0 && f+c>0 && f<=5 && c<=500; if(ok){ if(past){ S.macPts+=f*10+c; S.macN++; } else S.deeN++; } }   // (a snack or a coin for Mac in 1927, or for Dee today: g7_tales)
      else if(e.k==='macup'){ ok=old && S.macPts>=100 && !S.macUp; if(ok) S.macUp=true; }   // (enough of them, and Mac means to open a kitchen)
      else if(DEEDS[e.k]){ const L=S.deeds[e.k]=S.deeds[e.k]||[]; ok=past && L.length<(DEEDS[e.k].max||1); if(ok) L.push(e); }
      if(!ok){ S.bad.push(e.n); continue; }
      if(BOOK[e.k]) S.book.push(e); (S.src[e.k]=S.src[e.k]||[]).push(e); }
    S.held=S.lots.filter(l=>!l.sold); S.cash=Math.max(0, Math.round(S.bal27*GROW())+S.putNow-S.outNow); S.land=S.held.concat(S.plots).reduce((a,l)=>a+(l.sold ? 0 : Math.round(LANDPX.now[l.a||'b']*(l.f||1))),0); blkSum(S);
    // history's claims: each with its words, what backs it, and how far to trust it
    const C=S.claims=[];
    for(const k of Object.keys(DEEDS)){ const L=S.deeds[k]; if(!L || !L.length) continue; const wit=L.reduce((a,e)=>a+((e.d&&e.d.w)|0),0), w=whoOf(L);
      C.push({ id:k, name:DEEDS[k].name, text:DEEDS[k].t(w, L.length, L[L.length-1]), wit, n:L.length, doc:false, conf:confOf(wit, L.length, false), src:L.map(e=>e.n), both:w.length>8 }); }
    if(S.note){ const L=S.src.note.concat(S.src.match||[]), wit=(L[0].d&&L[0].d.w)|0;
      C.push({ id:'letter', name:'The love letter', text:whoOf(S.src.note)+' carried a shy clerk’s love letter up the boards', wit, n:L.length, doc:S.match, by:'the letter itself, kept in the family', conf:confOf(wit, L.length, S.match), src:L.map(e=>e.n) }); }
    if(S.open){ const L=S.src.open.concat(S.src.dep||[]); C.push({ id:'open', name:'The birds’ bank account', text:'a gull and a crow opened a savings account, with real money', wit:0, n:L.length, doc:true, by:'the bank’s own book', conf:confOf(0, L.length, true), src:L.map(e=>e.n) }); }
    if(S.lots.length){ const n=S.lots.length; C.push({ id:'lots', name:'The birds’ land', text:'a gull and a crow bought '+n+' lot'+(n===1?'':'s')+' on these boards, and paid cash', wit:0, n, doc:true, by:'the deeds', conf:confOf(0, n, true), src:S.lots.map(l=>l.n) }); }
    if(S.soldN){ const n=S.soldN; C.push({ id:'boom', name:'The birds sell up', text:'a gull and a crow sold '+(n===1?'a lot':n+' lots')+' on the Boardwalk to the casino men in 1987, for '+cash(S.sold87), wit:0, n, doc:true, by:'the deeds of sale, witnessed by W. Finch', conf:confOf(0, n, true), src:S.lots.filter(l=>l.sold).map(l=>l.sold.n) }); }
    if(S.macUp){ const M=S.src.mac, L=M.concat(S.src.macup), wit=M.reduce((a,e)=>a+((e.d&&e.d.w)|0),0), w=whoOf(M);
      C.push({ id:'kitchen', name:'The soldier’s kitchen', text:'an old soldier who slept on the beach opened a kitchen for the hungry, and swore '+w+' gave him the idea', wit, n:L.length, doc:false, conf:confOf(wit, L.length, false), src:L.map(e=>e.n), both:w.length>8 }); }
    S.tell=C.filter(c=>!c.doc).concat(C.filter(c=>c.doc));   // (told in this order: what people saw first, then what is in the books)
    return REC.fold=S;
  }
  const timeOwned=xc=>fold().held.some(l=>xc>=l.x0 && xc<l.x1);   // (sold in 1987, it is the casino's after that)   // (a shop standing today on a lot they bought: its sign carries their names)
  // how many people were close enough to see it
  const _sb={};
  function seenBy(x,y,z){ let n=0; for(const q of attention.around(x,z)){ if(Math.abs(q.x-x)>(q.L||0)+130 || Math.abs(q.z-z)>(q.L||0)+130) continue; pplPos(q,_sb);
      if(Math.hypot(_sb.x-x,_sb.z-z)<130 && Math.abs(_sb.y-y)<70 && ++n>=40) break; } return n; }
  // a deed done in 1927 that people may tell of: written down once, with who was looking
  function timeDeed(k, B, x, y, z, more){
    if(W.era!=='1927' || !DEEDS[k] || !B) return;   // (only 1927 is told of: g7_tales, the guide today)
    const S=fold(); if((S.deeds[k]||[]).length>=(DEEDS[k].max||1)) return;
    const r=B.r, px=x!=null?x:r.x, py=y!=null?y:r.y-HOVER_H, pz=z!=null?z:r.z, w=seenBy(px,py,pz);
    recAdd(k, Object.assign({x:Math.round(px), z:Math.round(pz), w}, more||{}), B); timeHud();
    setTimeout(()=>{ if(W.on) hint(w>=12 ? w+' people saw that. It will be in the papers.' : w>0 ? w+(w===1?' person':' people')+' saw that. It will be told for years.' : 'Nobody saw that. It may live on as a legend.'); }, 1600);
  }

  // ---------- the people of the story: on the crowd's own figure, each in clothes of their own (e4_cast.js: CAST_K) ----------
  // Mr. Leopold Finch, clerk: shirtsleeves and garters, a waistcoat, a bow tie, round spectacles and a green eyeshade
  const makeLeo=()=>makeFolk({as:{k:'leo', c1:0x2f4a3a, c2:0x3a3440, c3:0xa3301f, hr:0x4a3220, sk:0xf2cca6, age:1, vig:2, style:2, drive:'LR', who:'leo'}});
  // Miss Adelaide Wren, of the taffy cart: a teal frock and a white apron, bobbed auburn hair with a bow in it
  const makeWren=()=>makeFolk({as:{k:'wren', c1:0x2f8a8a, c2:0x2f8a8a, c3:0x2f8a8a, hr:0x9a4a2a, sk:0xf4d2b4, age:0, vig:3, fem:1, skt:1, drive:'R', who:'wren'}});
  // Robin Finch, today: her great-grandmother's hair up in a knot, her great-grandfather's spectacles, a denim jacket and a gold bird on it
  const makeRobin=()=>makeFolk({as:{k:'robin', c1:0x3a5a8a, c2:0x24242c, c3:0xa3301f, hr:0x9a4a2a, sk:0xf0c8a8, age:0, vig:3, fem:1, who:'robin'}});
  // Walter Finch, 1987: Leopold's boy, sixty, a grey suit, a maroon tie, his father's round spectacles, grey and not much on top
  const makeWalter=()=>makeFolk({as:{k:'walter', c1:0x5e6070, c2:0x5e6070, c3:0x7a2a3a, hr:0x9a968e, sk:0xf0c8a8, age:2, vig:1, size:104, drive:'LR', who:'walter'}});
  // ... and in July of 1932, four years old, minding his father's table
  const makeWalterKid=()=>makeFolk({as:{k:'kid', c1:0x6a86a8, c2:0x4a4438, c3:0xa3301f, hr:0x6a3a24, sk:0xf2cca6, age:0, vig:3, sc:0.62, who:'kid32'}});
  // the walking-tour man, today: a bright coat, a cap, and a little flag on a stick so his party can find him
  const makeGuide=()=>makeFolk({as:{k:Y87() ? 'guide87' : 'guide', c1:0xf08030, c2:0x4a4438, c3:0x2c3a6b, hr:0x3a2a20, sk:0xd8a880, age:1, vig:3, drive:'R', grip:[0,.95], who:'guide'}});

  // ---------- the window on the boards: a little savings booth; and the taffy cart ----------
  const FIN={ x:580, z:23, wx:1880, wz:28, gx:470, gz:74 };   // (the booth's front; her cart; where the walking tour stops today)
  // (C: its paint; shut: boarded up)
  function makeBooth(C, shut, sign, plate){
    const g=new T.Group(), BR=0xe6a83a, P=[ pt(BOX(44,58,1.6), bwM(0,29,-19.2,1), C.wall), pt(BOX(1.6,58,20), bwM(-21.2,29,-10,1), C.wall), pt(BOX(1.6,58,20), bwM(21.2,29,-10,1), C.wall),
      pt(BOX(44,17,1.6), bwM(0,8.5,-0.8,1), C.wall), pt(BOX(47,1.6,7), bwM(0,17.8,-0.5,1), C.trim), pt(BOX(44,12,1.6), bwM(0,52,-0.8,1), C.wall),
      pt(BOX(52,2.2,27), bwM(0,59.1,-9,1), C.roof), pt(BOX(48,1,13), bwM(0,53.4,6.4, 1,1,1, 0.42,0,0), C.awn), pt(BOX(40,1.2,5), bwM(0,34,-16.4,1), C.trim) ];
    [0x8a3a3a,0x3d5a6a,0x6a5a4a,0x2f5a48,0x8a3a3a,0xc8a060].forEach((c,i)=>P.push(pt(BOX(2.6,7.5-(i%3),4), bwM(-15+i*3.1,38.3-(i%3)/2,-16.4,1), shut?0x8a8478:c)));
    if(shut){ for(let i=0;i<5;i++) P.push(pt(BOX(41,5.2,0.8), bwM(0,21.6+i*6,0.2, 1,1,1, 0,0,(i%2?0.035:-0.03)), i%2?0x8a7a66:0x9a8a74)); }
    else { P.push(pt(CYL(1.5,2.2,1.5,10), bwM(-16,19.3,1,1), BR), pt(SPH(6,4), bwM(-16,20.3,1,0.5), BR),   // (a bell to ring for the clerk)
      pt(CYL(0.42,0.42,5,6), bwM(11,21,1.6,1), BR), pt(CYL(0.42,0.42,5,6), bwM(19,21,1.6,1), BR), pt(CYL(0.42,0.42,10,6), bwM(15,23.4,1.6, 1,1,1, 0,0,Math.PI/2), BR),   // (and a brass rail to perch on)
      pt(CYL(1.1,1.1,0.5,8), bwM(-6,18.9,1.4,1), BR), pt(CYL(1.1,1.1,0.5,8), bwM(-6,19.4,1.4,1), 0xd8d8d8), pt(CYL(1.1,1.1,0.5,8), bwM(-3.2,18.9,1.8,1), 0xd8d8d8)); }
    g.add(mobSolid(P));
    const pl=(w,h,y,z,t)=>{ const m=new T.Mesh(new T.PlaneGeometry(w,h), mat({key:'tsign', map:t, cel:false})); m.position.set(0,y,z); g.add(m); };
    pl(42,9.6,52,0.12, signTex('bt:'+sign[0], sign[0], {w:512,h:118,bg:sign[1],fg:sign[2],inner:sign[2]}));
    if(plate) pl(36,10,8.6,0.12, signTex('bp:'+plate[0], plate[0], {w:512,h:142,bg:plate[1],fg:plate[2]}));
    return g;
  }
  function makeCart(){
    const WD=0x5a3a22, P=[ pt(BOX(26,9,13), bwM(0,15,0,1), 0xf6eee0), pt(BOX(27.4,1.4,14.4), bwM(0,20.2,0,1), 0xd6452f), pt(BOX(26.6,1.2,13.6), bwM(0,10.2,0,1), 0xd6452f),
      pt(CYL(7,7,1.6,14), bwM(-8,7,7.6, 1,1,1, Math.PI/2,0,0), WD), pt(CYL(7,7,1.6,14), bwM(-8,7,-7.6, 1,1,1, Math.PI/2,0,0), WD), pt(CYL(1.4,1.4,17.4,8), bwM(-8,7,0, 1,1,1, Math.PI/2,0,0), 0x3a3440),
      pt(BOX(1.6,10,1.6), bwM(10,5,4,1), WD), pt(BOX(1.6,10,1.6), bwM(10,5,-4,1), WD), pt(BOX(9,1.2,1.2), bwM(17,18,5.4,1), WD), pt(BOX(9,1.2,1.2), bwM(17,18,-5.4,1), WD), pt(BOX(1.2,1.2,12), bwM(21,18,0,1), WD),
      pt(CYL(0.6,0.6,36,6), bwM(-2,38,0,1), WD), pt(new T.ConeGeometry(20,8,12), bwM(-2,58,0,1), 0xf0a0b8), pt(new T.ConeGeometry(20.6,1.6,12), bwM(-2,53.6,0,1), 0xf6eee0), pt(SPH(6,4), bwM(-2,62.4,0,0.9), 0xf6eee0) ];
    [0xf0a0b8,0xf6eee0,0xa8dcc0,0xf2d88a].forEach((c,i)=>{ for(let j=0;j<2;j++) P.push(pt(BOX(2.6,1.4,5), bwM(-9.5+(i*2+j)*2.9,21.5,0,1), c)); });
    const g=new T.Group(); g.add(mobSolid(P));
    const m=new T.Mesh(new T.PlaneGeometry(24,7), mat({key:'tsign', map:signTex('taffy','SALT WATER\nTAFFY',{w:512,h:150,bg:'#f6eee0',fg:'#a3301f'}), cel:false})); m.position.set(0,15,6.62); g.add(m);
    return g;
  }
  // July 1932: the bank shut in 1931. A card table in front of the boards, a tin box on it, a stack of deeds under a stone, a chair
  function makeTable(){ const WD=0x7a5230, P=[ pt(BOX(27,1.2,17), bwM(0,18.4,0,1), 0x2f5a48), pt(BOX(28.2,1.5,18.2), bwM(0,17.6,0,1), WD) ];
    for(const [x,z] of [[-12,-7],[12,-7],[-12,7],[12,7]]) P.push(pt(BOX(1.3,17.4,1.3), bwM(x,8.7,z, 1,1,1, 0,0,x<0?0.05:-0.05), WD)); P.push(pt(BOX(3.4,1.2,2.6), bwM(12.2,0.6,7,1), 0xc8b088));   // (a folded card under the short leg)
    P.push(pt(BOX(8.4,4.6,5.6), bwM(-6.5,21.3,-1,1), 0x3f5a6a), pt(BOX(8.8,1,6), bwM(-6.5,23.9,-1,1), 0x35505e), pt(BOX(1.6,1.6,0.5), bwM(-6.5,22.4,2,1), 0xe6a83a), pt(BOX(6.4,1.3,8.4), bwM(5.4,19.6,-0.5, 1,1,1, 0,0.16,0), 0xf6eee0), pt(BOX(6.2,0.8,8.2), bwM(5.6,20.6,-0.4, 1,1,1, 0,-0.1,0), 0xefe2c0), pt(SPH(6,5), bwM(5.4,21.7,-0.4, 1.7,1.1,1.4), 0x8a8a86));
    const g=new T.Group(); g.add(mobSolid(P)); const m=new T.Mesh(new T.PlaneGeometry(22,8), mat({key:'tsign', map:signTex('cardtbl','L. FINCH\nPAID IN FULL',{w:512,h:186,bg:'#f6eee0',fg:'#2f5a48'}), cel:false})); m.position.set(0,12.4,8.9); m.rotation.x=-0.04; g.add(m); return g; }
  const makeNote=()=>mobSolid([ pt(BOX(5.4,3.5,0.5), bwM(0,0,0,1), 0xf6eee0), pt(SPH(6,4), bwM(0,0,0.3, 0.8,0.8,0.3), 0xd6452f) ]);
  const makeGift=()=>mobSolid([ pt(BOX(5,2.6,3.6), bwM(0,0,0,1), 0xf0a0b8), pt(BOX(5.2,0.7,0.9), bwM(0,1.1,0,1), 0xf6eee0), pt(BOX(0.9,0.7,3.8), bwM(0,1.1,0,1), 0xf6eee0), pt(SPH(5,4), bwM(-0.8,1.9,0, 0.9,0.6,0.6), 0xf6eee0), pt(SPH(5,4), bwM(0.8,1.9,0, 0.9,0.6,0.6), 0xf6eee0) ]);
  function pin2Tex(){ return tex('pin2', 96, 128, (g,w,h)=>{ g.clearRect(0,0,w,h); const c=w/2;
    const shape=(R,ty)=>{ g.beginPath(); g.arc(c,R+6,R,Math.PI*0.82,Math.PI*0.18); g.lineTo(c,ty); g.closePath(); };
    g.lineJoin='round'; shape(38,122); g.fillStyle='#141016'; g.fill(); shape(31,110); g.fillStyle='#2f8a5a'; g.fill();
    g.beginPath(); g.arc(c,44,13,0,Math.PI*2); g.fillStyle='#f3e3c0'; g.fill(); }, {clamp:true}); }
  // a lot that is theirs, in 1927: a little board on a post in front of the shop
  function soldPost(L, any){ const F=W.finch; if(!F || (NOW() && !any)) return; const g=new T.Group(), x=(L.x0+L.x1)/2;
    g.add(mobSolid([ pt(BOX(1.4,21,1.4), bwM(0,10.5,0,1), 0x5a3a22), pt(BOX(24,10.4,0.9), bwM(0,21,0.6,1), 0x5a3a22) ]));
    const m=new T.Mesh(new T.PlaneGeometry(22.4,8.8), mat({key:'tsign', map:signTex('sold','SOLD\nTONY & VINNY',{w:512,h:200,bg:'#f3e3c0',fg:'#a3301f'}), cel:false})); m.position.set(0,21,1.1); g.add(m);
    g.position.set(x, F.y, 13); F.root.add(g); F.posts.push(g); }

  function buildTime(){
    const y=MAP.DECK_Y, now=TODAY(), S=fold();
    const F=W.finch={ x:FIN.x, y, z:FIN.z, root:new T.Group(), folk:[], at:{}, tone:{leo:'bird', robin:'bird', walter:'bird'}, talk:null, talkAt:null, speaking:null, carry:null, item:null, panel:false, called:false, wait:now?7:20, hello:0, hintT:-99, posts:[], shutSeen:false, sighT:0, gT:3, gi:0 };
    F.root.name='acw-time'; add(F.root);
    const put=(id, fig, x, z, hd, pose)=>{ fig.root.position.set(x,y,z); fig.root.rotation.y=hd; F.root.add(fig.root); F.folk.push({id, fig, hd, pose}); F.at[id]=()=>[x, y+50, z]; F[id]=fig; return fig; };
    hfBox(F.x-26, F.x+26, F.z-22, F.z+2, y+60.2, 1);
    if(Y87()){
      // 1987: the old window is a land office; Leopold's son keeps it, and keeps the deeds his father signed
      const a=makeBooth({wall:0xf4ece0, trim:0x7a2a4a, roof:0x7a2a4a, awn:0x2fb8b8}, false, ['SINCE 1927','#7a2a4a','#f6f0e8'], [S.match ? 'FINCH & WREN\nLAND' : 'FINCH LAND\n& TITLE','#f4ece0','#7a2a4a']); a.position.set(F.x,y,F.z); F.root.add(a);
      put('walter', makeWalter(), F.x, F.z-9, 0, 'desk');
    } else if(now){
      // (both ways it could have gone are built, and the record says which one stands)
      F.open=new T.Group(); F.shut=new T.Group(); F.root.add(F.open, F.shut);
      const a=makeBooth({wall:0xf6f4ee, trim:0x2c3a6b, roof:0x2c3a6b, awn:0xf0c050}, false, ['FINCH & WREN TRUST','#2c3a6b','#f0c050'], ['SINCE 1927\nBIRDS WELCOME','#f6f4ee','#2c3a6b']); a.position.set(F.x,y,F.z); F.open.add(a);
      const b=makeBooth({wall:0x9a9488, trim:0x6a665e, roof:0x5a5a5e, awn:0x8a8478}, true, ['PENNY SAVINGS','#8a8a80','#5a5a52'], ['CLOSED 1931','#b8b4a8','#5a5a52']); b.position.set(F.x,y,F.z); F.shut.add(b);
      put('robin', makeRobin(), F.x, F.z-9, 0, 'desk'); F.open.add(F.robin.root);
      put('guide', makeGuide(), FIN.gx, FIN.gz, 0.5, 'flag');
    } else if(Y32()){
      // July 1932: the window is boarded up, and Mr. Finch pays out what is in his book from a tin box on a card table
      const b=makeBooth({wall:0x8a5a32, trim:0x5a3a22, roof:0x4a5a50, awn:0xb8a070}, true, ['PENNY SAVINGS','#4a5a50','#c8b88a'], ['CLOSED 1931','#d8ccb0','#5a4a3a']); b.position.set(F.x,y,F.z); F.root.add(b);
      const tb=makeTable(); tb.position.set(F.x+2,y,F.z+20); F.root.add(tb); hfBox(F.x-12,F.x+16,F.z+11,F.z+29,y+19.2,2);
      put('leo', makeLeo(), F.x+2, F.z+7, 0, 'desk'); F.tz=26;
      F.flower=mobSolid([ pt(SPH(6,5), bwM(0,0,0, 1,1,0.6), 0xd6452f), pt(SPH(5,4), bwM(0,0,0.5,0.4), 0xf0c050) ]); F.flower.position.set(-2.6,28.6,3.4); F.leo.body.add(F.flower);
      const c=makeCart(); c.position.set(FIN.wx, y, FIN.wz-10); F.root.add(c); hfDisc(FIN.wx-2, FIN.wz-10, 17, y+58, 2); put('wren', makeWren(), FIN.wx+23, FIN.wz-9, 0, 'side');
      if(S.match) put('walterkid', makeWalterKid(), F.x+27, F.z+17, -0.5, 'side');
      for(const L of S.lots) if(!L.sold && lotStamp(L)<=mkStamp(1932,'12-31')) soldPost(L);
    } else {
      const y29=Y29(), a=makeBooth({wall:0x8a5a32, trim:0x5a3a22, roof:0x2f5a48, awn:0xe6a83a}, false, ['PENNY SAVINGS','#2f5a48','#f0c050'], [y29 ? 'L. FINCH, CLERK\nYOUR SAVINGS SAFE' : 'L. FINCH, CLERK\n4½% ON SAVINGS','#f3e3c0','#141016']); a.position.set(F.x,y,F.z); F.root.add(a);
      put('leo', makeLeo(), F.x, F.z-9, 0, 'desk');
      F.flower=mobSolid([ pt(SPH(6,5), bwM(0,0,0, 1,1,0.6), 0xd6452f), pt(SPH(5,4), bwM(0,0,0.5,0.4), 0xf0c050) ]); F.flower.position.set(-2.6,28.6,3.4); F.leo.body.add(F.flower);
      if(!y29 || !FALL()){ const c=makeCart(); c.position.set(FIN.wx, y, FIN.wz-10); F.root.add(c); hfDisc(FIN.wx-2, FIN.wz-10, 17, y+58, 2);
        put('wren', makeWren(), FIN.wx+23, FIN.wz-9, 0, 'side'); }
      else if(S.match) put('wren', makeWren(), F.x+40, F.z+10, -0.35, 'side');   // (1929: married, and keeping her husband company by the window; the cart is shut for the winter. In September it is still out)
      for(const L of S.lots) if(!L.sold && lotStamp(L)<=mkStamp(eraYear(W.era),'12-31')) soldPost(L);
    }
    const pin=new T.Sprite(new T.SpriteMaterial({map:pin2Tex(), transparent:true, depthWrite:false, depthTest:false, fog:false})); pin.renderOrder=14; pin.visible=false; F.root.add(pin); F.pin=pin;
    bankShow(false);   // (a world built again starts with the book shut)
  }

  // ---------- talking: one line at a time over the speaker's head ('act' lines do something in between) ----------
  function tmTalk(where, lines, done){ const F=W.finch; F.talk={lines, i:-1, t:0, done}; F.talkAt=where; bankShow(false); }
  function tmTalkTick(dt){
    const F=W.finch, K=F.talk; if(!K) return; K.t-=dt; if(K.t>0) return;
    for(;;){ K.i++; if(K.i>=K.lines.length){ F.talk=null; F.speaking=null; if(K.done) K.done(); return; }
      const [who, txt]=K.lines[K.i]; if(who==='act'){ txt(); continue; }
      const text=typeof txt==='function'?txt():txt; if(!text) continue; const dur=clamp(1.5+text.length*0.052, 2.2, 4.8);
      K.t=dur; F.speaking=who;
      if(who==='me' || who==='mate'){ const B=who==='me'?me():mate(); if(B) say(B, text, dur); }
      else sayAt(F.at[who], text, dur, F.tone[who]||'ppl', 'fin:'+who);
      return; }
  }
  // what is carried: under the beak of whichever bird you fly
  function carrySet(kind){ const F=W.finch; if(F.item){ unparent(F.item); F.item=null; } F.carry=kind||null; if(kind){ F.item=kind==='note'?makeNote():makeGift(); F.root.add(F.item); } }

  function leoTalk(kind){
    const F=W.finch, gull=()=>me().gull, S=fold(); let L, done=null;
    if(kind==='meet'){
      L=[ ['leo','Good afternoon! Please, don’t fly off.'], ['leo','I speak bird. All the Finches do.'], ['me',()=>bl(ROAD.seen.leo32 ? 'fin14' : 'fin1')],
        ['leo','Leopold Finch. Penny Savings. Small accounts a specialty.'], ['leo','I’ve watched you two pick the boards clean of nickels.'], ['leo','A nest is no place for money. Let me open you a book.'],
        ['me',()=>bl('fin2')], ['leo','Four and a half per cent a year. And somebody to talk to.'],
        ['act',()=>{ const B=me(), H=W.haul, c=Math.floor(Math.max(0,(H.cents|0)-goldFace(H))/10)*5; recAdd('open',{x:F.x, z:F.z},B); if(c){ recAdd('dep',{c},B); H.cents-=c; oldFix(H); haulSave(); hudHaul(true); if(W.au) sfxCoin(c); } F.dep0=c; timeHud(); burst(F.x, F.y+24, F.z+2, 0xf0c040, 10, 30, 0.5, 4); }],
        ['leo',()=>F.dep0 ? 'There. '+money(F.dep0)+' in the book of Tony and Vinny. Half. Keep the other half to spend.' : 'There. The book of Tony and Vinny. Bring me your nickels.'],
        ['mate',()=>bm('fin3')] ];
      done=()=>toast('★ An account at the Penny Savings','Put money by here, or take it out again. For land and shares, see the price board next door.'); }
    else if(kind==='top'){   // September 1929: two years on, and everybody is rich but him
      L=[ ['leo','Tony! Vinny! Two years! Come in out of the wind.'], ['leo','I kept your book. It’s grown. Not like some things have grown, but it’s real.'],
        ['leo','The barber’s in the market. The bellhop’s in the market. The bellhop’s mother is in copper.'], ['me',()=>bl('fin15')],
        ['leo','Me? Not a share. When everybody’s bought, who’s left to sell it to?'], ['mate',()=>bm('fin16')],
        ['leo',()=>S.match ? 'Mrs. Finch has the taffy cart out till the cold comes. Do say hello.' : 'Miss Wren’s still up the boards, with the taffy. I walked by. Twice.'] ];
      done=()=>toast('★ September, 1929','The averages have never stood so high. The price board next door will lend, and it will take a bet the other way.'); }
    else if(kind==='topnews'){
      L=[ anyOf([ [['leo','They’re taking their savings out to buy shares. I count it out twice, and I say nothing.']],
          [['leo','A man told me I’m a fool, at four and a half per cent.'],['leo','He may be right. I sleep, though.']],
          [['leo','Land’s down a little. Nobody wants to stand on anything any more.']] ]) ].flat(); }
    else if(kind==='slump'){   // July 1932: the bank is shut, and he pays
      L=S.open ? [ ['leo','Tony! Vinny! I’d have known you anywhere.'], ['leo','They shut the bank last October. I locked the door myself.'], ['me',()=>bl('fin17')],
          ...(S.bal27>0 ? [ ['leo','I said it was safe, and I meant it. I kept it in this box. Yours, and all the others.'], ['leo','Every cent. I sold the piano.'], ['mate',()=>bm('fin18')] ]
            : [ ['leo','There’s nothing of yours in the box. You had it out in time. I was glad of that.'], ['mate',()=>bm('fin19')] ]),
          ['leo','And land! The city can’t give it away. A whole street, for the taxes.'], ['me',()=>bl('fin20')],
          ...(S.match ? [ ['leo','This is Walter. Walter, these are the birds I told you about.'], ['mate',()=>bm('fin21')] ] : [ ['leo','I never did say good morning to Miss Wren. You think there’s time.'] ]) ]
        : [ ['leo','Good afternoon. Mind the table. It has one short leg.'], ['leo','Yes, I speak bird. It’s about all I have left.'], ['me',()=>bl('fin1')], ['leo','Leopold Finch. I was the Penny Savings, till last October.'],
          ['leo','I can’t open you a book. There’s no bank to put it in.'], ['leo','But if you’ve any cash at all, buy land. Nobody else will.'], ['me',()=>bl('fin20')] ];
      done=()=>{ ROAD.seen.leo32=1; roadSave(); toast('★ Mr. Finch’s card table', S.open && S.bal27>0 ? 'The bank shut in 1931. He pays out what is in your book, to the cent. Land is at the yellow posts, or the price board next door.' : 'The bank shut in 1931. Land is at the yellow posts along the boards, or the price board next door.'); }; }
    else if(kind==='slumpnews'){
      L=[ anyOf([ [['leo','The hotels have more waiters than guests this week.'],['leo','They’re very well waited on.']],
          [['leo','A fellow down the boards has a game he made himself. On oilcloth. You buy up our streets.'],['leo','He’s the only man in town buying Boardwalk.'],['me',()=>bl('fin22')]],
          [['leo','They say it’s turning the corner. I’ve been watching the corner.']],
          [['leo','I have eleven names left in this book. Then I can close the box.']],
          [['leo','The sisters on New Hampshire Avenue won’t sell. They paid their taxes in dimes.']] ]) ].flat(); }
    else if(kind==='crash'){   // 1929, the first time: what happened on Thursday, and what it does to land
      L=[ ['leo','Tony! Vinny! Have you heard?'], ['leo','Thursday the stock market fell down the stairs. On Tuesday it fell down the rest of them.'],
        ['leo','The ticker ran hours behind. Men didn’t know they were ruined till suppertime.'], ['me',()=>bl('fin4')],
        ['leo','Not here, mind. Penny Savings never bought a share in its life. Safe as houses.'], ['mate',()=>bm('fin5')],
        ['leo','And land? Everybody wants cash. A lot on the boards goes for half what it fetched in ’27.'], ['me',()=>bl('fin6')], ['mate',()=>bm('fin7')],
        ['leo',()=>S.match ? 'Mrs. Finch sends her love. She’s shut the taffy cart till spring.' : 'Miss Wren has shut the taffy cart for the winter. I never did say good morning.'],
        ['mate',()=>bm(S.match ? 'fin8' : 'fin9')] ];
      done=()=>{ try{ localStorage.setItem('acw_crash', String((+localStorage.getItem('acw_crash')||0)+1)); }catch(_){}
        toast('★ The crash of ’29','The averages are falling, and land goes for half. The price board next door has it by the day: how low will it go?'); }; }
    else if(kind==='news'){   // 1929, again: a word or two of the news
      L=[ anyOf([ [['leo','They call it Black Thursday now. And the Tuesday after was worse.']],
          [['leo','Men bought shares on credit, a dime down on the dollar.'], ['leo','Now the brokers want the other ninety cents. Today.']],
          [['leo','The big bankers bought on Thursday afternoon, to steady things.'], ['leo','It held a day or two.']],
          [['leo','Mark my words, boys. It’ll all come back by spring.'], ['mate',()=>bm('fin10')]],
          [['leo','The hotels are half empty. But it’s October. They always are.']] ]) ].flat(); }
    else if(kind==='court'){
      if(S.note) L=[ ['leo','Was there an answer? She keeps the taffy cart, up the boards!'] ];
      else if(F.carry==='note') L=[ ['leo','The note! To Miss Wren, at the taffy cart. Oh, do hurry.'] ];
      else { L=[ ['leo','Since you ask. There is a Miss Wren.'], ['leo','Adelaide. She keeps the taffy cart, up the boards.'], ['leo','Two years I’ve meant to say good morning to her.'], ['me',()=>bl('fin11')],
          ['leo','I wrote her a note. I can’t seem to walk it over.'], ['leo','But you two fly.'], ['act',()=>{ carrySet('note'); if(W.au) sfxChime(); timeHud(); }], ['me',()=>bl('fin12')] ];
        done=()=>toast('A note for Miss Wren','Carry it up the boards to the taffy cart with the pink umbrella. Follow the green pin.'); } }
    else { // the answer, brought back
      L=[ ['leo','She... she sent taffy?'], ['act',()=>{ carrySet(null); burst(F.x, F.y+24, F.z+2, 0xf0a0b8, 12, 30, 0.5, 4); }], ['me',()=>bl('fin13')],
        ['leo','Sunday! I shall need a new collar!'], ['leo','My friends. If I am ever blessed with children...'], ['leo','...they will hear about you two. And their children after.'],
        ['act',()=>{ recAdd('match',{x:F.x, z:F.z},me()); timeHud(); if(W.au) sfxChime(); }], ['leo','And nobody closes your account. Not ever. I’ll see to it.'] ];
      done=()=>toast('★ Matchmakers','The Finches will be talking to birds for a hundred years. Somebody will know you on the other side of the pipe.'); }
    tmTalk('win', L, done);
  }
  function wrenTalk(kind){
    const F=W.finch, gull=()=>me().gull; let L, done=null;
    if(kind==='note'){
      L=[ ['wren','Shoo! Not the taffy! ...Oh. Is that for me?'], ['act',()=>carrySet(null)], ['wren','“Dear Miss Wren. I am the clerk at the savings window.”'], ['wren','“I have admired you since the spring of 1925.” Oh my.'],
        ['wren','Mr. Finch! With the green eyeshade!'], ['me',()=>bl('wren1')], ['wren',()=>gull()?'Such a noisy gull. Here. Take him this.':'Such a noisy crow. Here. Take him this.'],
        ['act',()=>{ const B=me(); recAdd('note',{x:FIN.wx, z:FIN.wz, w:seenBy(FIN.wx, F.y, FIN.wz)},B); carrySet('reply'); if(W.au) sfxChime(); timeHud(); }], ['wren','And tell him: Sunday, the bandstand, at four.'],
        ['me',()=>bl('wren2')] ];
      done=()=>toast('Miss Wren’s answer','A box of taffy with a ribbon on it. Bring it back to Mr. Finch at the Penny Savings window.'); }
    else L=[ ['wren','You again! Did you lose it? Here. Another box.'], ['act',()=>{ carrySet('reply'); timeHud(); }], ['wren','Sunday, the bandstand, at four. Go on!'] ];
    tmTalk('wren', L, done);
  }
  function robinTalk(kind){
    const F=W.finch, gull=()=>me().gull, S=fold(), n=S.held.length; let L, done=null;
    if(kind==='meet'){
      L=[ ['robin','Tony! Vinny! It’s really you!'], ['me',()=>bl('rob1')], ['robin','Robin Finch. Leopold and Adelaide were my great-grandparents.'],
        ['robin','He said you’d come out of a drainpipe. Nobody believed him.'], ['robin','He never closed your account. '+(NOW_YEAR-1927)+' years of interest.'],
        ['act',()=>{ recAdd('heir',{},me()); timeHud(); if(W.au) sfxChime(); }],
        ['robin', S.put27+S.put29>0 ? 'What you left in the book is '+cash(S.cash)+' today.' : 'Not a nickel in it, mind. You never put anything by.'],
        ['robin', n ? 'And '+n+' shop'+(n===1?'':'s')+' on these boards '+(n===1?'is':'are')+' yours. Look at the signs.' : S.soldN ? 'Grandpa Walter sold your land to the casino men in ’87. At the very top, he said.' : 'A pity you never bought land. The casino men paid anything for it, once.'],
        ['me',()=>bl('rob2')], ['robin','Bring me anything you find. It goes in the trust.'] ];
      done=()=>toast('★ The Finch & Wren Trust','Robin Finch keeps your account today. What you do in 1927 changes what she holds for you here.'); }
    else { const C=S.tell.slice(0,3);
      L=C.length ? [ ['robin','Oh, they still talk about you.'] ].concat(C.map(c=>['robin', confLead(c.conf)+' '+c.text+'.'])).concat([ ['me',()=>bl('rob3')], ['robin','The rest is in your journal. Go back and add to it.'] ])
        : [ ['robin','About you? Nothing. Nobody saw you do a thing.'], ['robin','Go back and give them something to talk about.'] ]; }
    tmTalk('win', L, done);
  }

  // Walter Finch, 1987: he knows them from his father's stories, and from the deeds in the safe
  const WAL_COLD=[ ['walter','Shoo. Go on. I sell land. You two look like you rent.'], ['walter','My father used to talk to the birds. Nobody bought a lot from him, either.'], ['walter','Not on the counter. That’s somebody’s deed.'] ];
  function walterTalk(kind){
    const F=W.finch, gull=()=>me().gull, S=fold(), H=S.held, n=H.length; let L, done=null;
    if(kind==='meet'){
      L=[ ['walter','Well, I’ll be. A gull and a crow. Dad said you’d come.'], ['me',()=>bl('wal1')],
        ['walter','Walter Finch. Leopold was my father. '+(S.match ? 'Mother sold taffy up the boards.' : 'He sold you land, once.')],
        ['act',()=>{ recAdd('w89',{},me()); timeHud(); if(W.au) sfxChime(); }],
        ['walter', S.lots.length ? 'He kept your deeds in the safe '+(S.lots.some(l=>l.y===1927) ? 'sixty' : S.lots.some(l=>l.y===1929) ? 'fifty-eight' : 'fifty-five')+' years. '+(S.lots.length===1?'One lot':S.lots.length+' lots')+' on the Boardwalk, in your names.' : 'He always said you never bought a foot of it.'],
        ['walter', S.lots.length ? 'And right now, boys, the casino men will pay anything for Boardwalk land.' : 'Shame. The casino men pay a hundred and seventy thousand a lot now.'],
        ['me',()=>bl(S.lots.length ? 'wal2' : 'wal3')] ];
      done=()=>toast('★ Finch Land & Title', S.lots.length ? 'Walter Finch kept the deeds to your land. The casino men want it: the price board next door has what they pay.' : 'Land in this town never was dearer. '+(roadFound('1932') ? 'Buy it when it’s cheap, in 1932, and sell it here, at the price board next door.' : 'Buy it when nobody wants it, and sell it here, at the price board next door.')); }
    else { L=[ ['walter','Gambling was voted in, November of ’76. The first casino opened in ’78.'], ['walter','Since then everybody wants a piece of the Boardwalk. Speculators buy it and sit on it, waiting for a casino.'],
        ['walter','The Sultana Palace! Domes, minarets, a billion dollars. Most of it borrowed.'], ['walter', n ? 'Sell now and you sell at the top. Or hold on and see.' : 'You’ve nothing left to sell, boys. Well done.'],
        ['me',()=>bl('wal4')] ]; }
    tmTalk('win', L, done);
  }
  // what they hold in paper, in a few words: '3 slices, 1 Inlet lot'
  function mkSum(S){ const L=[], n=mkSlices(S); if(n) L.push(n+' slice'+(n===1?'':'s')+' of the averages'); for(const a of ['b','i','m']){ const k=mkLots(S,a).length; if(k) L.push(k+' '+(k===1 ? LANDS[a].one : LANDS[a].many)); } return L.join(', '); }

  // ---------- the bank's book on the screen, while one of them stands at the window ----------
  const bookLine=e=>{ const d=e.d||{}, w=e.who==='tony'?'Tony':e.who==='vinny'?'Vinny':''; return e.k==='open' ? 'account opened' : e.k==='dep' ? 'put by '+money(d.c|0)+(w?' · '+w:'') : e.k==='wd' ? 'took out '+money(d.c|0)+(w?' · '+w:'') : e.k==='sh' ? d.n+' slice'+(d.n===1?'':'s')+' bought at '+money(d.c|0) : e.k==='ss' ? d.n+' slice'+(d.n===1?'':'s')+' sold at '+money(d.c|0) : e.k==='mb' ? d.n+' slice'+(d.n===1?'':'s')+' on borrowed money · '+round$(d.s|0)+' down' : e.k==='fb' ? 'a bet that it falls · '+round$(d.s|0)+' down' : e.k==='pc' ? (p=>d.w ? 'sold out by the broker' : 'settled up'+(p && p.done ? ' · '+round$(p.done.got) : ''))(fold().pos.find(q=>q.ln===(d.n|0))) : e.k==='lb' ? 'a '+LANDS[d.a].one+(d.k && BLK[d.k] ? ', '+BLK[d.k].st : '')+' · '+round$(d.c|0) : e.k==='ls' ? (d.w && BLK[d.k] ? 'the whole block, '+BLK[d.k].st : 'a lot sold')+' · '+round$(d.c|0) : e.k==='lot' ? 'the '+esc(lotName(d.t))+' lot · '+money(d.c|0)
      : e.k==='note' ? 'a note, carried to Miss Wren' : e.k==='match' ? 'Mr. Finch & Miss Wren: Sunday at four' : e.k==='w89' ? 'Walter Finch finds your deeds'
      : e.k==='sell' ? (q=>'the '+esc(lotName(q && q.d && q.d.t))+' lot, sold to the casino men · '+cash(d.c|0))(REC.lines.find(x=>x.n===(d.n|0) && x.k==='lot')) : 'Robin Finch, great-granddaughter'; };
  const yrOf=e=>e.y>=1927 && e.y<=1989 ? String(e.y===1989 ? 1987 : e.y) : '2027';
  const checkLine=S=>{ const n=REC.lines.length, b=S.bad.length+REC.set; return 'The record, checked: '+n+' line'+(n===1?'':'s')+(b ? ', and '+b+' set aside (they did not add up).' : ', all in order.'); };
  function lotNext(S){ const L=(W.lots||[]).filter(l=>!S.held.some(o=>o.x0<l.x1 && l.x0<o.x1)); if(!L.length) return null;
    return L.reduce((a,l)=>Math.abs((l.x0+l.x1)/2-FIN.x)<Math.abs((a.x0+a.x1)/2-FIN.x)?l:a); }
  function bankShow(on){ const F=W.finch; if(!W.hud || !F) return; let el=W.hud.querySelector('.bank');
    if(!on){ if(el) el.classList.remove('on'); F.panel=false; return; }
    if(!el){ el=document.createElement('div'); el.className='bank'; W.hud.appendChild(el);
      el.addEventListener('click', e=>{ const b=e.target.closest && e.target.closest('button[data-k]'); if(!b || b.disabled) return; e.preventDefault(); bankAct(+b.dataset.k); }); }
    F.panel=true; bankDraw(); el.classList.add('on'); }
  function bankDraw(){ const F=W.finch, el=W.hud && W.hud.querySelector('.bank'); if(!el || !F) return;
    const S=fold(), H=W.haul||{}, key=k=>isTouch?'':'<kbd>'+k+'</kbd> ', n=S.lots.length; let h='';
    const sum=mkSum(S);   // (what they hold in paper, in words)
    if(Y87()){
      h+='<h3>'+(S.match?'Finch &amp; Wren Land':'Finch Land &amp; Title')+'</h3><i>Walter Finch, son of L. Finch · keeps the deeds of Tony &amp; Vinny</i>';
      h+='<p class="bal">'+(S.held.length ? S.held.length+' lot'+(S.held.length===1?'':'s')+' on the Boardwalk, yours<br>The casino men pay <b>'+round$(LANDPX['1987'].b)+'</b> a lot' : n ? 'Every lot you had on the boards is sold.' : 'No land on the boards in your names.')+(S.soldN ? '<br>Sold in 1987: <b>'+cash(S.sold87)+'</b>' : '')+'</p>';
      h+='<button data-k="2">'+key(2)+'“What’s it all worth, Mr. Finch?”</button>';
      h+='<small>'+(sum ? 'You hold '+sum+'. ' : '')+'To buy or sell, see the price board next door.</small>'; }
    else if(NOW()){ const c=H.centsNow|0;
      h+='<h3>Finch &amp; Wren Trust</h3><i>Robin Finch, keeper · the account of Tony &amp; Vinny, opened 1927</i>';
      h+='<p class="bal">Your savings, grown <b>'+cash(S.cash)+'</b>'+(S.land ? '<br>Your land, at today’s prices <b>'+cash(S.land)+'</b>' : '')+(S.soldN ? '<br>Sold in 1987: '+cash(S.sold87) : '')+'</p>';
      h+='<button data-k="1"'+(c?'':' disabled')+'>'+key(1)+(c ? 'Put in '+money(c)+' (today’s money you carry)' : 'Nothing to put in yet')+'</button>';
      h+='<button data-k="3"'+(S.cash?'':' disabled')+'>'+key(3)+(S.cash ? 'Take out '+cash(S.cash)+', to spend today' : 'Nothing to take out')+'</button>';
      h+='<button data-k="2">'+key(2)+'“What do they say about us?”</button>';
      h+='<small>'+money(S.bal27)+' left in the book in 1927, at 4½% a year for '+(NOW_YEAR-1927)+' years'+(S.putNow ? ', and '+money(S.putNow)+' put in since' : '')+(S.outNow ? ', less '+money(S.outNow)+' taken out' : '')+'.</small>'; }
    else if(Y32()){ const bk=book32(S);
      h+='<h3>Mr. Finch’s card table</h3><i>The Penny Savings shut in 1931 · he pays out what is in the book of Tony &amp; Vinny</i>';
      h+='<p class="bal">In the tin box, yours <b>'+money(bk)+'</b><br>In your pocket '+money(H.cents|0)+'</p>';
      h+='<button data-k="2"'+(bk>0?'':' disabled')+'>'+key(2)+(bk>0 ? 'Take out '+money(bk)+', to carry' : 'Nothing of yours in the box')+'</button>';
      h+='<button data-k="3">'+key(3)+'“What’s the news, Mr. Finch?”</button>';
      h+='<small>'+(bk>0 ? 'With the interest at 4½%, up to the day the bank shut. ' : '')+'Nothing can be put in: there is no bank. Land is at the yellow posts and the price board.</small>'; }
    else { const y29=Y29(), c=(H.cents|0)-goldFace(H), bk=y29 ? book29(S) : S.bal27;
      h+='<h3>Penny Savings</h3><i>Mr. Finch, clerk · the book of Tony &amp; Vinny'+(y29 ? ' · autumn 1929' : '')+'</i>';
      h+='<p class="bal">In the book <b>'+money(bk)+'</b><br>In your pocket '+money(H.cents|0)+'</p>';
      h+='<button data-k="1"'+(c>0?'':' disabled')+'>'+key(1)+(c>0 ? 'Put by '+money(c)+' (all you carry)' : 'Nothing to put by: go and find some')+'</button>';
      h+='<button data-k="2"'+(bk>0?'':' disabled')+'>'+key(2)+(bk>0 ? 'Take out '+money(bk)+', to carry' : 'Nothing in the book to take out')+'</button>';
      if(y29) h+='<button data-k="3">'+key(3)+'“What’s the news, Mr. Finch?”</button>'; else if(!S.match) h+='<button data-k="3">'+key(3)+'“Something on your mind, Mr. Finch?”</button>';
      h+='<button data-k="4"'+(goldCan() ? '' : ' disabled')+'>'+key(4)+'Twenty dollars of paper for a gold piece, at par'+goldNote()+'</button>';
      h+='<small>'+(roadFound('now') ? 'Money in the book stays in the bank. To sell old coins at the pawn shop in 2027, carry them on you.' : y29 && S.put27 ? 'With two years’ interest at 4½% on what you put by in 1927.' : 'Land and shares: the price board next door.')+'</small>'; }
    h+='<ul>'+S.book.slice(-4).reverse().map(e=>'<li>No. '+e.n+' · '+yrOf(e)+' · '+bookLine(e)+'</li>').join('')+'</ul><small>'+checkLine(S)+'</small>';
    if(el._h!==h){ el._h=h; el.innerHTML=h; } }
  function bankAct(k){
    const F=W.finch; if(!F || !F.panel || F.talk || !W.haul) return; const S=fold(), H=W.haul, B=me();
    const put=(c, who, say_)=>{ if(W.au) sfxCoin(c); burst(F.x, F.y+22, F.z+2, 0xf0c040, 8, 26, 0.45, 3); sayAt(F.at[who], say_, 2.6, 'bird', 'fin:'+who); };
    if(Y87()){ if(!S.w89) return; if(k===2){ walterTalk('boom'); return; } else return; }
    else if(NOW()){ if(!S.heir) return;
      if(k===1){ const c=H.centsNow|0; if(!c) return; recAdd('dep',{c},B); H.centsNow=0; haulSave(); hudHaul(true); put(c, 'robin', anyOf(['In it goes.','Every little helps the trust.','Great-grandpa would be proud.'])); }
      else if(k===3){ const c=S.cash; if(!c) return; recAdd('wd',{c},B); H.centsNow=(H.centsNow|0)+c; haulSave(); hudHaul(true); put(c, 'robin', anyOf(['It’s your money. Don’t eat it.','There you are. He’d want you to spend it.'])); }
      else if(k===2){ robinTalk('history'); return; } else return; }
    else if(Y32()){ if(!S.open) return;
      if(k===2){ const c=book32(S); if(!(c>0)) return; recAdd('wd',{c},B); oldPay(H, c); haulSave(); hudHaul(true); put(c, 'leo', anyOf(['There. To the cent. Count it, please. I’d like you to.','Paid in full. You don’t know how I like saying that.'])); }
      else if(k===3){ leoTalk('slumpnews'); return; } else return; }
    else { if(!S.open) return; const y29=Y29();
      if(k===1){ const c=(H.cents|0)-goldFace(H); if(!(c>0)) return; recAdd('dep',{c},B); H.cents-=c; oldFix(H); haulSave(); hudHaul(true);
        put(c, 'leo', (c>=2000 && npcRespond('finch','deposit') && npcLine('finch')) || (y29 ? anyOf(['In the book. Safe as houses.','Not a bank in the country safer. Thank you, gentlemen.','Every nickel counted. Twice.','Cash! Nobody’s brought me cash all week.']) : anyOf(['Entered in the book. Thank you, gentlemen.','Every nickel counted. Twice.','Safe as houses.','It will grow. You’ll see.']))); }
      else if(k===2){ const c=y29 ? book29(S) : S.bal27; if(!(c>0)) return; recAdd('wd',{c},B); oldPay(H, c); haulSave(); hudHaul(true); put(c, 'leo', y29 ? anyOf(['All of it? Everybody wants all of it this week.','There. Count it. Everybody’s counting it.']) : anyOf(['All of it? Well. It’s your money.','There you are, gentlemen. Mind the wind.'])); }
      else if(k===3 && y29){ leoTalk(CRASH() ? 'news' : 'topnews'); return; }
      else if(k===3 && !S.match){ leoTalk('court'); return; }
      else if(k===4){ if(goldBuy()) sayAt(F.at.leo, y29 ? anyOf(['Gold? Everybody wants gold this week.','A double eagle. Sound as the Treasury, they say.']) : anyOf(['A twenty-dollar gold piece. Mind you don’t lose it.','Gold, at par. As good as the Treasury.','There. Heavier than it looks, eh?']), 3, 'bird', 'fin:leo'); }
      else return; }
    timeHud(); bankDraw();
  }

  // ---------- each frame ----------
  function timeJob(){ const F=W.finch; if(!F) return null; const S=fold(), win=[F.x, F.y+64, F.z], wr=[FIN.wx+10, F.y+66, FIN.wz-9];
    if(Y87()) return !S.w89 && F.called ? {key:'w89', text:'Finch Land & Title, on the boards · somebody there knows your names', pin:win} : null;
    if(NOW()){ if(S.match && !S.heir) return F.called ? {key:'heir', text:'Somebody at the Finch & Wren window knows your names', pin:win} : null;
      if(!S.match && F.shutSeen && (S.open || roadFound('1927'))) return {key:'shut', text:S.open ? 'Nobody here speaks bird · back in 1927, Mr. Finch needs a hand' : 'A clerk who spoke bird? Look him up, back in 1927', pin:ROAD.ray ? wayPin() : null};
      return null; }
    if(Y32()) return S.open && S.bal27>0 && roadFound() ? {key:'tin', text:ROAD.seen.leo32 ? 'Your money is in Mr. Finch’s tin box · his card table' : 'You had money at the Penny Savings · look for Mr. Finch', pin:[win[0], win[1], win[2]+(F.tz||0)]} : null;
    if(!S.open) return F.called ? {key:'call', text:'The man at the Penny Savings window speaks bird · land by him', pin:win} : null;
    if(Y29()) return F.news===CRASH() ? null : !CRASH() ? {key:'top', text:'Two years on · look in on Mr. Finch, at his window', pin:win} : {key:'crash', text:'What’s everybody shouting about? · ask Mr. Finch, at his window', pin:win};
    if(F.carry==='note') return {key:'note', text:'Carry Mr. Finch’s note to Miss Wren · the taffy cart, up the boards', pin:wr};
    if(F.carry==='reply') return {key:'reply', text:'Bring Miss Wren’s answer back to Mr. Finch', pin:win};
    if(S.note && !S.match) return {key:'wren', text:'Miss Wren has an answer for Mr. Finch · the taffy cart', pin:wr};
    return null; }
  function folkAnim(dt, B){ const F=W.finch, t=W.t, r=B.r;
    for(const q of F.folk){ const fig=q.fig, p=fig.root.position, d=Math.hypot(r.x-p.x, r.z-p.z), sp=F.speaking===q.id, h=fig.head;
      const want=d<420 ? clamp(wrapA(Math.atan2(r.x-p.x, r.z-p.z)-q.hd),-1.2,1.2) : Math.sin(t*0.3+p.x)*0.4, pitch=d<420 ? clamp(Math.atan2(p.y+38-r.y, Math.max(20,d)),-0.6,0.5)*0.45 : 0;
      h.rotation.y+=(want-h.rotation.y)*Math.min(1,3.5*dt); h.rotation.x+=((pitch+(sp?Math.sin(t*5)*0.07:0))-h.rotation.x)*Math.min(1,5*dt);
      fig.mouth.scale.y=sp ? 1+1.5*Math.abs(Math.sin(t*13)) : 1; fig.body.position.y=Math.sin(t*1.4+p.x)*0.2;
      const a0=fig.arms[0], a1=fig.arms[1], g=sp ? Math.sin(t*6)*0.25 : 0;
      if(q.pose==='desk'){ a0.rotation.x=-0.95+g*0.4; a1.rotation.x=sp?-1.2+g:-0.95; }
      else if(q.pose==='flag'){ a1.rotation.x=-1.6+Math.sin(t*2)*0.05; a1.rotation.z=0.3;   /* (the elbow bent, the hand up beside the head: an arm held straight up tore the coat at the armpit) */ a0.rotation.x=sp?-1.1+g:0; }
      else { a0.rotation.x=sp?-1.2+g:0; a1.rotation.x=(q.id==='wren' && F.wrenReads)?-1.35:0; } } }
  function timeTick(dt){
    const F=W.finch; if(!F) return; const B=me(), r=B.r, t=W.t, S=fold(), now=TODAY(), y87=Y87(), old=!NOW();
    tmTalkTick(dt); folkAnim(dt, B);
    if(F.flower) F.flower.visible=S.match; if(F.open){ F.open.visible=S.match; F.shut.visible=!S.match; }
    if(F.item){ const h=F.item, s=Math.sin(r.head), c=Math.cos(r.head), air=B.mode==='air'; h.position.set(r.x+s*(air?6:6.5), r.y+(air?-5.6:5.2), r.z+c*(air?6:6.5)); h.rotation.set(air?0.5:0.15, r.head, Math.sin(t*3.3)*0.12); }
    const grounded=B.mode==='ground' && !W.cover && !GATE.ph, onDeck=grounded && Math.abs(B.g-F.y)<3;
    const y29=Y29(), dWin=Math.hypot(F.x-r.x, F.z+22+(F.tz||0)-r.z), atWin=onDeck && dWin<60 && r.z>F.z+(F.tz||0)*0.5, dWr=Math.hypot(FIN.wx+10-r.x, FIN.wz+16-r.z), atWr=old && !(y29 && FALL()) && onDeck && dWr<58;
    const busy=!!(W.don && W.don.talk) || !!F.talk;
    if(!W.cover && F.wait>0) F.wait-=dt;
    // a conversation walked away from stops where it is (what was already done stays done)
    if(F.talk && (B.mode==='air' || (F.talkAt==='wren' ? dWr : dWin)>150)){ F.talk=null; F.speaking=null; F.wrenReads=false; }
    if(F.talk){ const tx=F.talkAt==='wren'?FIN.wx+23:F.x, tz=(F.talkAt==='wren'?FIN.wz:F.z)-9; if(Math.abs(B.v)<1){ const want=Math.atan2(tx-r.x, tz-r.z); r.head=wrapA(r.head+clamp(wrapA(want-r.head),-1,1)*2.2*dt); } }
    F.wrenReads=!!(F.talk && F.talkAt==='wren' && F.talk.i>=1 && F.talk.i<=4);
    if(!busy && !W.cover && !GATE.ph){
      if(y87){
        // (until they have been in his father's book he has never heard of them, and he does not hear birds: g_know.js)
        if(!S.open && !S.lots.length){ if(atWin && t-(F.cold==null ? -99 : F.cold)>34){ F.cold=t; sayAt(F.at.walter, FRESH.said(FRESH.pick(WAL_COLD.map(l=>l[1]))), 3.4, 'ppl', 'fin:walter'); if(!ROAD.seen.wal0){ ROAD.seen.wal0=1; roadSave(); birdsWhen(ROAD_SAY.wal0, 14); } } }
        else if(!S.w89){ if(atWin) walterTalk('meet');
          else if(!F.called && F.wait<=0 && dWin<380 && !storyTalk() && !roadGuess()){ F.called=true; sayAt(F.at.walter, 'Say! The gull and the crow! Over here!', 3.2, 'bird', 'fin:walter'); const Bq=B; setTimeout(()=>{ if(W.finch===F && !F.talk && W.on) say(Bq, birdOne(Bq,'finW'), 2.8); }, 2500); hudJob(true); } }
      } else if(now){
        if(S.match){ if(!S.heir){ if(atWin) robinTalk('meet');
            else if(!F.called && F.wait<=0 && dWin<380 && !storyTalk() && !roadGuess()){ F.called=true; sayAt(F.at.robin, 'Tony? Vinny?! Over here!', 3.2, 'bird', 'fin:robin'); const Bq=B; setTimeout(()=>{ if(W.finch===F && !F.talk && W.on) say(Bq, birdOne(Bq,'finR'), 2.8); }, 2500); hudJob(true); } } }
        else if(!F.shutSeen && grounded && dWin<110 && roadFound()){ F.shutSeen=true; if(S.open){ ROAD.seen.shut31=1; roadSave(); } toast('The old Penny Savings window','Shut since 1931. The clerk, L. Finch, never married, and his accounts were never claimed.');
          const Bq=B; setTimeout(()=>{ if(W.finch!==F || !W.on) return; say(Bq, birdOne(Bq, S.open ? S.bal27>0 ? 'shutM' : 'shutF' : 'shutN'), 3.4);
            setTimeout(()=>{ const O=mate(); if(W.finch===F && W.on && O && S.open) say(O, birdOne(O,'noWife'), 3.8); }, 3600); }, 2200); hudJob(true); }
      } else if(y29 && S.open){
        if(atWin && F.news!==CRASH()){ F.news=CRASH(); let n=0; try{ n=+localStorage.getItem('acw_crash')||0; }catch(_){} if(CRASH()) leoTalk(n ? 'news' : 'crash'); else { leoTalk(ROAD.seen.leo29 ? 'topnews' : 'top'); ROAD.seen.leo29=1; roadSave(); } }
        else if(atWr && t-F.hello>14){ F.hello=t; sayAt(F.at.wren, S.match ? anyOf(['Good morning, birds! Leopold says hello.','You two again! Have a taffy.']) : anyOf(['Shoo! Shoo! Not the taffy!','Mind the taffy, you two.']), 2.8, 'ppl', 'fin:wren'); }
      } else if(Y32()){   // (his table: he pays, he opens no new book)
        if(atWin && !F.news){ F.news=true; leoTalk(ROAD.seen.leo32 ? 'slumpnews' : 'slump'); }
        else if(atWr && t-F.hello>14){ F.hello=t; sayAt(F.at.wren, S.match ? anyOf(['Walter’s at the table with his papa. He talks bird, too.','You two again! Have a taffy.']) : anyOf(['Take one. Go on. Who’s counting?','I used to say shoo. I haven’t the heart, this year.']), 2.8, 'ppl', 'fin:wren'); }
      } else if(!S.open){
        if(atWin) leoTalk('meet');
        else if(!F.called && F.wait<=0 && dWin<340 && !storyTalk() && !roadGuess() && !(W.don && W.don.sal && W.don.sal.mode==='out')){ F.called=true; sayAt(F.at.leo, 'Psst! You two! The gull and the crow!', 3.2, 'bird', 'fin:leo');
          const Bq=B; setTimeout(()=>{ if(W.finch===F && !F.talk && W.on) say(Bq, birdOne(Bq,'finL'), 2.8); }, 2500); hudJob(true); }
      } else {
        if(atWin && F.carry==='reply') leoTalk('match');
        else if(atWr){ if(F.carry==='note') wrenTalk('note'); else if(S.note && !S.match && !F.carry) wrenTalk('again');
          else if(t-F.hello>14){ F.hello=t; sayAt(F.at.wren, S.match ? anyOf(['Good morning, birds! Leopold says hello.','You two again! Have a taffy.','Sunday went very well, thank you.']) : F.carry ? 'Go on! Don’t keep him waiting!' : anyOf(['Shoo! Shoo! Not the taffy!','Mind the taffy, you two.']), 2.8, 'ppl', 'fin:wren'); } }
      }
    }
    // the book, open while one of them stands at the window with nothing else going on
    const want=atWin && !F.talk && !(W.don && W.don.talk) && (y87 ? S.w89 : now ? S.heir : S.open) && F.carry!=='reply';
    if(want!==F.panel){ bankShow(want); if(want && old && !y29 && !Y32() && !S.note && !F.carry && t-F.sighT>60){ F.sighT=t; sayAt(F.at.leo, 'I don’t suppose... no. Never mind.', 2.8, 'bird', 'fin:leo'); } }
    if(old && (F.chkT=(F.chkT||0)-dt)<=0){ F.chkT=0.5;   // (two things seen in passing that people tell of)
      for(const id of ['swim','rum']){ if(S.deeds[id]) continue; const s=SIGHTS.find(q=>q.id===id); if(s && s.test && s.test(B)) timeDeed(id, B); } }
    if(now) guideTick(dt, B);
    if(!W.don) W.camFocus=null;
    if((F.talk || F.panel) && B.mode!=='air') W.camFocus = F.talkAt==='wren' && F.talk ? [FIN.wx+16, F.y+26, FIN.wz-9] : [F.x, F.y+28, F.z-9];
    // the pin over the next place to go, the same size on the screen near or far
    const J=timeJob() || (roadJob() && !Y32() ? null : landJob()), p=J&&J.pin, pin=F.pin;
    if(!p || W.cover) pin.visible=false;
    else { const c=camera.position, d=Math.hypot(p[0]-c.x, p[1]-c.y, p[2]-c.z), s=clamp(d*0.06, 12, 900), bob=Math.sin(t*3)*s*0.08; pin.visible=d>60; pin.scale.set(s*0.75, s, 1); pin.position.set(p[0], p[1]+s*0.5+bob, p[2]); }
    if(!W.don) hudJob();
  }
  // the walking tour, today: he tells his party what history has kept of the summer of 1927, one claim at a time
  function guideTick(dt, B){ const F=W.finch, S=fold(), r=B.r; F.gT-=dt; if(F.gT>0 || F.talk || roadGuess() || storyTalk() || Math.hypot(FIN.gx-r.x, FIN.gz-r.z)>300 || Math.abs(r.y-F.y)>260) return;
    const C=S.tell, L=['Gather round, folks. The boardwalk, summer of 1927.'];
    if(!C.length) L.push('On this very spot, in 1927... nothing happened.','Not one thing worth a plaque. I checked.');
    for(const c of C){ L.push(confLead(c.conf)+' '+c.text+'.'); if(c.both) L.push('A gull, some say. A crow, say others. The record has both.'); }
    if(S.held.length) L.push('And a good piece of these boards belongs to a bird trust. Don’t ask.');
    if(S.soldN) L.push('In ’87, at the height of the boom, two birds sold Boardwalk land to the casinos. Right at the top. Look it up.');
    if(C.length) L.push('That’s the tour. Tips are welcome. Mind the gulls.');
    const line=L[F.gi%L.length]; F.gi++; F.gT=clamp(2.6+line.length*0.05, 4, 7.2); F.speaking='guide'; sayAt(F.at.guide, line, F.gT-0.8, 'ppl', 'fin:guide'); setTimeout(()=>{ if(W.finch===F && F.speaking==='guide') F.speaking=null; }, (F.gT-0.8)*1000); }
  // what a tourist may say today, out of the same claims
  function timeGossip(){ const C=fold().tell; if(!C.length) return null; const c=anyOf(C);
    return c.conf>=0.9 ? 'It’s true, I looked it up: '+c.text+'!' : c.conf>=0.6 ? 'They say '+c.text+'. In 1927!' : 'My grandpa swore '+c.text+'.'; }

  // ---------- on the screen: the account's chip, the journal's page of history, and what changed since the last visit ----------
  function timeHud(){ if(!W.hud) return; const S=fold(), now=NOW();
    const el=W.hud.querySelector('.nestegg'); if(el){ const sum=mkSum(S), paper=sum ? 'You hold '+sum : '', bk=now && !S.match ? S.cash : 0;
      const s=Y87() ? paper : now ? (S.match ? 'Your trust '+cash(S.cash)+(S.land ? ' + land '+cash(S.land) : '') : bk ? 'Your old bank book: '+cash(bk)+' · nobody left to open it' : paper) : (S.open ? (Y32() ? 'In Mr. Finch’s tin box ' : 'In the bank ')+money(Y29() ? book29(S) : Y32() ? book32(S) : S.bal27)+(sum ? ' · '+sum : '') : paper);
      el.textContent=s; el.classList.toggle('on', !!s); }
    const J=W.hud.querySelector('.journal .hist'); if(J){ const C=S.claims; let h='';
      J.querySelector('b').textContent=now ? 'What history says' : Y29() ? 'Your marks on 1927, two years on' : Y32() ? 'Your marks on 1927, five years on' : 'Your marks on 1927';
      if(now){ J.querySelector('p').textContent=C.length ? 'The boardwalk, summer of 1927. Nothing here is certain: each tale is as good as what backs it.' : 'History has nothing to say about a gull and a crow. Yet.';
        for(const c of C) h+='<div class="it"><b>'+c.name+'</b> · '+confWord(c.conf)+', '+Math.round(c.conf*100)+'%<small>'+confLead(c.conf)+' '+c.text+'. Backed by '+c.n+' line'+(c.n===1?'':'s')+' of the record'+(c.doc?' and '+c.by:c.wit?' and '+c.wit+' who saw it':', and nobody who saw it')+'.</small></div>'; }
      else { J.querySelector('p').textContent=C.length ? 'What you do here is told on the other side of the pipe, a hundred years on.' : 'Nothing yet that anybody will remember. Do something worth telling.';
        for(const c of C) h+='<div class="it"><b>'+c.name+'</b><small>'+(c.doc?'Kept in writing':c.wit?'Seen by '+c.wit:'Seen by nobody')+'. A hundred years on: '+confWord(c.conf)+'.</small></div>'; }
      J.querySelector('.hl').innerHTML=h; J.querySelector('small.chk').textContent=checkLine(S); J.querySelector('button').style.display=REC.lines.length?'':'none'; }
    if(W.finch && W.finch.panel) bankDraw();
    hudJob(true);
  }
  function timeArrive(){ if(!TODAY() || !roadFound()) return; const S=fold(), cur={m:S.match?1:0, l:S.held.length, s:S.soldN, c:S.cash, h:S.claims.length}; let old=null;
    try{ old=JSON.parse(localStorage.getItem('acw_seen')||'null'); localStorage.setItem('acw_seen', JSON.stringify(cur)); }catch(_){}
    if(!old || typeof old!=='object') old={m:0,l:0,c:0,h:0}; const ch=[];
    if(cur.m && !old.m) ch.push('the old savings window is open, and a Finch is keeping it');
    if(cur.l>old.l) ch.push((cur.l-old.l)+' more shop'+(cur.l-old.l===1?' has':'s have')+' your names over the door');
    if(cur.s>(old.s|0)) ch.push((cur.s-(old.s|0))+' lot'+(cur.s-(old.s|0)===1?' was':'s were')+' sold to the casino men in 1987, and '+(cur.s-(old.s|0)===1?'is':'are')+' theirs now');
    if(cur.m && cur.c>(old.c|0) && old.m) ch.push('the trust holds '+cash(S.cash));
    if(cur.h>old.h) ch.push((cur.h-old.h)+' new tale'+(cur.h-old.h===1?' is':'s are')+' told about a gull and a crow');
    if(ch.length) setTimeout(()=>{ if(W.on && TODAY() && !W.cover) toast('History has changed', 'Since you were last here: '+ch.join('; ')+'.'); }, 6400); }
  // the record wiped (the journal's button, pressed twice): nothing has happened yet
  function recForget(btn){ if(btn.dataset.sure!=='1'){ btn.dataset.sure='1'; btn.textContent='Sure? Press again to forget it all'; setTimeout(()=>{ btn.dataset.sure=''; btn.textContent='Start the record again'; }, 4000); return; }
    btn.dataset.sure=''; btn.textContent='Start the record again'; REC.lines=[]; REC.set=0; REC.fold=null; recSave(); try{ localStorage.removeItem('acw_seen'); }catch(_){}
    const F=W.finch; if(F){ carrySet(null); F.talk=null; F.speaking=null; F.called=false; F.shutSeen=false; F.wait=6; for(const g of F.posts) unparent(g); F.posts=[]; bankShow(false); }
    timeHud(); toast('The record, wiped clean','Nothing has happened yet. Nobody knows your names.'); }
  const TIME_CSS=`
  #acw .nestegg{grid-area:acct;justify-self:end;margin:0 4px 12px 0;display:none;font:italic 700 14px/1 "Bodoni Moda",serif;color:#f6eee0;background:#2f5a48;border:2px solid #141016;border-radius:8px;padding:4px 10px;box-shadow:2px 2px 0 #141016;}
  #acw .nestegg.on{display:block;}
  #acw .bank{position:absolute;left:12px;top:104px;width:min(310px,84vw);background:#fbf4e4;border:3px solid #141016;border-radius:12px;box-shadow:4px 4px 0 #141016;padding:9px 13px 10px;pointer-events:auto;display:none;}
  #acw .bank.on{display:block;}
  #acw .bank h3{margin:0;font:400 16px/1.2 Monoton,serif;color:#2f5a48;}
  #acw .bank i{display:block;font:italic 400 13px/1.3 "Bodoni Moda",serif;margin-bottom:6px;}
  #acw .bank .bal{margin:0 0 7px;font:700 14.5px/1.4 "Bodoni Moda",serif;} #acw .bank .bal b{color:#a3301f;font-size:17px;}
  #acw .bank button{display:block;width:100%;margin:0 0 6px;text-align:left;border-radius:9px;font-size:13px;line-height:1.25;padding:7px 10px;min-height:0;box-shadow:2px 2px 0 #141016;}
  #acw .bank button[disabled]{opacity:.45;cursor:default;}
  #acw .bank kbd{font:700 11px/1 "Space Mono",monospace;background:#141016;color:#f3e3c0;border-radius:4px;padding:2px 5px;margin-right:3px;}
  #acw .bank ul{margin:4px 0 0;padding:0;} #acw .bank li{list-style:none;font:400 11.5px/1.45 "Space Mono",monospace;border-top:1px dashed rgba(20,16,22,.3);padding:2px 0;}
  #acw .bank small{display:block;margin-top:5px;font:italic 400 12px/1.3 "Bodoni Moda",serif;opacity:.8;}
  #acw.touch .bank{left:50%;transform:translateX(-50%);top:58px;}
  #acw .journal .hist{margin:0 0 10px;padding:7px 9px;background:#2f5a48;color:#f6eee0;border-radius:8px;}
  #acw .journal .hist>b{display:block;font:700 14px/1.2 "Bodoni Moda",serif;color:#f0c050;}
  #acw .journal .hist p{margin:3px 0 0;font:italic 400 13.5px/1.35 "Bodoni Moda",serif;}
  #acw .journal .hist .it{font:400 13.5px/1.35 "Bodoni Moda",serif;padding:4px 0;border-top:1px dashed rgba(246,238,224,.35);margin-top:4px;}
  #acw .journal .hist .it b{color:#f0c050;} #acw .journal .hist small{display:block;font-style:italic;opacity:.9;}
  #acw .journal .hist small.chk{margin-top:6px;font-size:12px;opacity:.75;}
  #acw .journal .hist button{margin-top:6px;font-size:12px;padding:4px 10px;min-height:0;box-shadow:2px 2px 0 #141016;}
  @media (max-width:560px) and (orientation:portrait){ #acw .bank, #acw.touch .bank{left:50%;transform:translateX(-50%);top:212px;} #acw .nestegg{font-size:12.5px;padding:3px 8px;} }
  `;
