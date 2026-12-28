  // ---------- WHAT IS WORN IN 1987 (the steward, 28 December 2026: "Work on 87's clothing, hairstyles and locational music") ----------
  // Nine looks of the year beside the T-shirts, tank tops and sundresses that were there, and a tenth in October. Each is a mesh of its own (r.wear)
  // on the same one figure; who somebody is, what they say and how they sit (r.kind) stays as it was, and nobody moves: who wears what comes
  // from each one's own number. The cloth is painted in e2b_paint87.js. Where each look comes from is in HISTORY.md, "Clothes and hair of 1987".
  //   nmul  a sleeveless T-shirt, acid-washed jeans, a mullet          nblz  a pale jacket over a T-shirt, its sleeves pushed up; blow-dried hair
  //   ntrk  a tracksuit, white shoes, a gold chain, hair cut flat      npol  a shirt with its collar up, or a loud one; shorts
  //   nswt  a big sweatshirt off one shoulder, leggings, slouched socks, hair tied high at one side
  //   nden  a short denim jacket and a denim mini skirt, big permed hair with the front teased up
  //   nhiw  jeans to the waist, a wide belt, a full blouse, hair caught up in a long clip
  //   npow  a jacket with built-out shoulders and a narrow skirt, big clip earrings, full hair
  //   nfur  (October) a fur coat                                       nkig  a girl in a bright sweatshirt and leggings
  const WEAR87=new Set(['nmul','nblz','ntrk','npol','nswt','nden','nhiw','npow','nfur','nkig']);
  const GOLD87=()=>castHex(0xe0b040);
  function personParts87(kind, F){ const kid=kind==='nkig', fem=FEM_KINDS.has(kind); let chest;
    if(kind==='nmul'){ nfDress(F,false,{top:'tee',hem:19.2,amp:.02,dip:.05,ln:13,leg:'long',loose:.3,lln:24,shoe:7,arm:0}); }
    else if(kind==='nblz'){ nfDress(F,false,{top:'jacket',hem:18.0,ln:16,sln:16,pad:.6,leg:'long',loose:.95,crease:true,shoe:7,arm:21.6}); }
    else if(kind==='ntrk'){ nfDress(F,false,{top:'wind',hem:18.9,ln:17,sln:17,lln:17,leg:'long',loose:.8,gather:true,shoe:7,arm:'long',cuff:1});
      nfCollar(F,false,1,[[32.7,.12],[33.2,.34],[33.9,.42],[34.4,.36],[34.3,.16]]);
      F.at(0,32.1,.5,.8); F.tor(2.25,.13,0,0,0,0,GOLD87(),{arc:Math.PI,rx:Math.PI/2,sx:1.05,sy:1.62,opt:4,nh:1,ts:14}); F.at(); }           // (a gold chain, on some)
    else if(kind==='npol'){ nfDress(F,false,{top:'tee',hem:19.35,amp:.02,dip:.05,ln:25,sln:25,leg:12.4,loose:.36,shoe:castHex(0x7a4a28),arm:27.8});
      nfCollar(F,false,1,[[32.7,.1],[33.3,.26],[34.0,.36],[34.5,.4],[34.35,.2]]); }                                                       // (the collar turned up)
    else if(kind==='nswt'||kid){ nfDress(F,!kid,Object.assign({top:'tee',kid,hem:17.8,amp:.03,dip:.06,ln:11,sln:11,leg:'long',loose:.04,shoe:7,slouch:kid?7:3,arm:21.2},kid?{}:{bust:.62,web:1.7})); }
    else if(kind==='nden'){ nfDress(F,true,{top:'jean',hem:21.3,bust:.6,web:1.8,ln:24,sln:24,leg:0,shoe:7,slouch:7,arm:'long',cuff:null}); F.drape(NEO_SKIRT(15.4,4.9),10,2,{ln:24}); }
    else if(kind==='nhiw'){ nfDress(F,true,{top:'belt',hem:18.8,bust:.85,web:1.5,ln:15,leg:'long',loose:.24,lln:24,shoe:7,arm:23.4}); }
    else if(kind==='npow'){ nfDress(F,true,{top:'blaz',hem:18.5,bust:.6,web:1.7,ln:16,sln:16,pad:1,leg:0,shoe:4,arm:'long'}); F.drape(NEO_SKIRT(11.6,4.95),10,1,{ln:0}); }
    else { nfDress(F,true,{top:'fcoat',hem:19.4,bust:.4,web:1.8,ln:25,sln:25,leg:0,shoe:4,arm:'long',cuff:null,grow:.12}); F.drape(NEO_SKIRT(9.6,6.2).map(q=>[q[0],q[1]*1.08+.3,q[2]*1.1+.3,q[3]*1.05+.3]),10,1,{ln:25});
      nfCollar(F,true,1,[[31.9,.5],[32.6,1.1],[33.6,1.5],[34.4,1.35],[34.2,.6]]); }                                                         // (and its big collar)
    // the head
    if(kid) F.grow(1.3,35.54);
    neoFace(F,fem,{clean:kid,shades:!kid && kind!=='nfur' && kind!=='npow'});
    if(kind==='nmul'){ hair87(F,'mullet'); castTache87(F); }
    else if(kind==='nblz') hair87(F,'blown');
    else if(kind==='ntrk'){ hair87(F,'flat'); phones87(F); }
    else if(kind==='npol') hair87(F,'blown');
    else if(kind==='nswt'||kid) hair87(F,'side',{tie:kid?3:3});
    else if(kind==='nden') hair87(F,'big');
    else if(kind==='nhiw') hair87(F,'clip',{tie:1});
    else if(kind==='npow') hair87(F,'full');
    else neoHair(F,'perm');
    if(kind==='nden'||kind==='nswt') for(const s of [-1,1]) F.tor(.44,.07,s*2.2,35.95,.35,5,kind==='nden'?GOLD87():3,{opt:19,nh:1,ts:10});       // hoops
    else if(kind==='npow'||kind==='nfur') for(const s of [-1,1]) F.sph(.36,s*2.16,36.3,.4,5,GOLD87(),{opt:19,sz:.6,w:7,h:5,nh:1});                 // clip earrings as big as a coin
    else if(kind==='nhiw') neoEarrings(F);
    if(kid) F.grow(); }
  // (a moustache, on some; opt 13: two of eight)
  function castTache87(F){ for(const s of [-1,1]) F.lock([[s*.02,36.24,2.52],[s*.42,36.16,2.5],[s*.86,35.92,2.22],[s*1.08,35.7,1.92]],.2,5,8,{opt:12,ln:1,flat:.7,turn:s*.5}); }
  // (a cassette player's earphones, worn round the neck: a thin band and two pads of orange foam)
  function phones87(F){ F.at(0,33.5,.2,.22); F.tor(2.62,.09,0,0,0,0,4,{rx:Math.PI/2,arc:Math.PI*2,opt:12,nh:1,ts:16}); for(const s of [-1,1]) F.sph(.62,s*1.35,-.05,2.35,0,castHex(0xf07a28),{opt:12,sz:.5,w:7,h:5}); F.at(); }

  // ---------- THE HAIR OF 1987 ----------
  // Each cut is a cap over the skull (F.shell: a hairline by the way round, and how far it stands off) and a few locks laid on it. What makes them the
  // year's is where the volume is: at the back (mullet), on top (flat, blown), at the brow (big), at one side (side), in a crest behind (clip).
  function hair87(F, cut, o={}){ const hair={opt:19}, C=F.curve, S=(a,b,v)=>{ const t=Math.max(0,Math.min(1,(v-a)/(b-a))); return t*t*(3-2*t); }, L=(p,w,q)=>F.lock(p,w,5,8,Object.assign({opt:19,ln:1,flat:.6},q));
    const LINE={ mullet:C([[0,1.04],[.42,.97],[.78,1.02],[1,1.5],[1.12,1.8],[1.3,1.6],[1.5,1.56],[1.75,2.1],[2.05,2.7],[2.6,2.92],[3.1416,2.95]]),
      blown:C([[0,1.02],[.42,.95],[.78,1.02],[1,1.5],[1.12,1.92],[1.3,1.78],[1.5,1.74],[1.8,1.9],[2.2,2.22],[2.7,2.32],[3.1416,2.3]]),
      flat:C([[0,1.0],[.42,.97],[.78,1.0],[1,1.4],[1.12,1.7],[1.3,1.58],[1.5,1.52],[1.8,1.68],[2.2,2.0],[2.7,2.08],[3.1416,2.04]]),
      side:C([[0,1.08],[.5,1.0],[.8,1.06],[1,1.5],[1.3,1.6],[1.55,1.62],[1.8,1.96],[2.2,2.3],[2.7,2.46],[3.1416,2.42]]),
      big:C([[0,1.1],[.5,1.04],[.8,1.22],[.95,2.16],[1.25,2.62],[1.8,2.8],[2.4,2.86],[3.1416,2.86]]),
      full:C([[0,1.14],[.5,1.08],[.78,1.24],[.95,2.2],[1.25,2.5],[1.8,2.52],[2.4,2.46],[3.1416,2.36]]) }; LINE.clip=LINE.side;
    const crimp=(d,t,a)=>.012*Math.sin(a*19)*S(.1,.4,t);
    const off={ mullet:(d,t,a)=>.05+.1*Math.sin(Math.PI*Math.min(1,t*1.5))*(1-S(1.3,1.9,d))+.03*Math.sin(a*11)*(1-t)+.14*S(1.7,2.3,d)*Math.sin(Math.PI*Math.min(1,t*1.05)),
      blown:(d,t,a)=>.06+.2*Math.sin(Math.PI*Math.min(1,.18+t))*(1-S(.7,1.5,d))+.1*S(.8,1.6,d)*Math.sin(Math.PI*t)+.012*Math.sin(d*9)*t-.22*S(2,2.7,d)*t*t*t,
      flat:(d,t)=>.035+.015*Math.sin(Math.PI*t)-.2*S(1.75,2.5,d)*t*t*t,
      side:(d,t,a)=>.05+.05*Math.sin(Math.PI*t)+crimp(d,t,a)-.2*S(1.6,2.3,d)*t*t*t,
      big:(d,t,a)=>.2+.2*Math.sin(Math.PI*Math.min(1,.15+t*.9))+.055*Math.sin(a*9+t*3)*Math.sin(t*11+1)+.1*S(.8,1.4,d)*t,
      full:(d,t)=>.14+.17*Math.sin(Math.PI*Math.min(1,.12+t))+.14*S(.7,1.2,d)*Math.sin(Math.PI*Math.min(1,t*1.05))+.014*Math.sin(d*8)*t };
    off.clip=off.side; F.shell(LINE[cut],off[cut],5,8,hair);
    const up=(x,h,z,w)=>L([[x*.9,39.25,2.05-.25*Math.abs(x)*.5],[x*1.0,40.0+h*.4,2.35-.2*Math.abs(x)*.5],[x*1.12,40.35+h,1.9],[x*1.18,40.4+h*.8,.9],[x*1.1,40.4+h*.4,-.4+z]],w);          // (swept up off the brow and back)
    if(cut==='mullet'){ for(const [x,h,w] of [[-1.15,.1,.5],[-.4,.28,.55],[.4,.3,.55],[1.15,.12,.5]]) up(x,h,.5,w);
      const n=F.lo?4:7; for(let i=0;i<n;i++){ const u=(i+.5)/n*2-1, x=u*1.85, k=Math.sin(i*7.3+1); L([[x*1.12,36.6,-1.9+.55*u*u],[x*1.12,35.2,-2.2+.6*u*u],[x*1.16,34.0,-2.55+.7*u*u],[x*1.2,33.0,-2.95+.75*u*u],[x*1.3+.15*k,32.2+.35*k,-3.15+.7*u*u]],.5); } }
    else if(cut==='blown'){ for(const [x,h,w] of [[-1.2,.22,.55],[-.45,.5,.62],[.4,.55,.62],[1.2,.25,.55]]) up(x,h,.2,w); for(const s of [-1,1]) L([[s*1.75,39.1,1.35],[s*2.35,38.6,.7],[s*2.5,37.9,-.3],[s*2.3,37.2,-1.2],[s*1.9,36.7,-1.85]],.55,{turn:1.3}); }
    else if(cut==='flat'){ const n=F.lo?10:F.fine?22:14;                                                                                                                             // (squared off on top, a little higher in front, close at the sides)
      F.rings((j,k)=>{ const a=k/n*2*Math.PI, [y,r]=[[38.7,2.06],[39.5,2.12],[40.35,2.08],[40.72,1.96],[40.78,1.2]][j], c=Math.cos(a), si=Math.sin(a), g=Math.pow(Math.pow(Math.abs(si),2.6)+Math.pow(Math.abs(c),2.6),-1/2.6); return [r*.96*g*si, y+(j>1?.16*c:0)+(j===0?.55*Math.max(0,c):0), -.1+r*1.14*g*c]; },5,n,5,8,{...hair,end:[0,40.82,-.1]}); }
    else if(cut==='side'){ const T=o.tie||3; F.sph(.72,1.75,39.75,-.55,5,T,{...hair,sx:.62,sy:1.0,sz:1.0,rz:.55,w:9,h:6});                                                              // (the tie, in ruffles)
      L([[1.6,39.65,-.55],[2.6,40.35,-.7],[3.55,39.7,-.8],[3.95,38.1,-.75],[3.75,36.4,-.6],[4.05,34.9,-.55]],.95,{flat:.8}); L([[1.6,39.7,-.75],[2.5,40.1,-1.15],[3.3,39.0,-1.35],[3.45,37.3,-1.25],[3.2,35.8,-1.2]],.7); if(!F.lo) L([[1.65,39.7,-.4],[2.6,40.0,.05],[3.3,38.9,.15],[3.35,37.4,.1],[3.6,36.4,.2]],.55);
      for(const [x,h,w] of [[-1.0,.0,.5],[-.25,.16,.55],[.55,.14,.5]]) L([[x*1.1,39.55,1.7],[x*1.05,40.1+h,2.15],[x*1.0,39.75+h,2.6],[x*1.05-.1,39.0,2.62],[x*1.12-.2,38.55,2.5]],w); }
    else if(cut==='big'){ F.cbLong=1; nfLocks(F,{n:F.fine?15:9,end:27.4,wave:.95,w:1.05});
      const n=F.lo?3:6; for(let i=0;i<n;i++){ const u=(i+.5)/n*2-1, x=u*1.45, h=1-.55*u*u, k=.07*Math.sin(i*5.1); L([[x*.95,39.35-.12*u*u,1.95-.35*u*u],[x*1.05,40.3+.42*h+k,2.25-.4*u*u],[x*1.12,40.6+.52*h+k,2.7-.4*u*u],[x*1.16,40.1+.42*h,3.15-.5*u*u],[x*1.18+.1,39.4,3.1-.6*u*u]],.8,{flat:.45}); }
      for(const x of F.lo?[0]:[-1.15,0,1.15]) L([[x*.8,37.0,-1.75],[x,35.2,-2.35],[x*1.1,33.2,-2.75],[x*1.2,31.2,-3.0],[x*1.15,29.2,-2.85]],F.lo?1.9:1.15,{flat:.5}); }         // (the front ratted up into a crest and left to fall over)
    else if(cut==='clip'){ const R=[[40.3,-1.2],[39.6,-2.05],[38.6,-2.6],[37.5,-2.8],[36.5,-2.65]], n=F.lo?3:5; F.lock([[0,40.45,-.7],[0,40.0,-1.8],[0,38.8,-2.62],[0,37.3,-2.85],[0,36.0,-2.55]],.5,5,o.tie||3,{...hair,flat:.35,ln:0});      // (the clip: a long comb down the back of the head)
      for(let i=0;i<n;i++){ const [y,z]=R[Math.round(i*4/(n-1))]; for(const s of F.lo?[0]:[-1,1]) L([[s*.2,y,z],[s*.75,y+.75,z-.75],[s*1.05,y+.45,z-1.45],[s*1.15,y-.75,z-1.65],[s*.8,y-1.7,z-1.35]],F.lo?.95:.68,{flat:.7}); }
      for(const [x,h,w] of [[-.9,.0,.5],[.0,.18,.55],[.85,.0,.5]]) L([[x*1.1,39.55,1.7],[x*1.05,40.2+h,2.15],[x*1.0,39.9+h,2.65],[x*1.1,39.1,2.7],[x*1.2,38.6,2.5]],w); }
    else if(cut==='full'){ for(const s of [-1,1]) L([[s*1.9,37.6,1.35],[s*2.35,36.6,1.35],[s*2.4,35.5,1.45],[s*1.95,34.75,1.75],[s*1.5,34.9,2.15]],.62,{turn:1.2}); L([[-.9,39.6,1.75],[-.2,40.4,2.2],[.9,40.1,2.25],[1.75,39.1,1.8],[2.15,37.9,1.55]],.72); }
  }

  // ---------- WHO WEARS IT ----------
  const W87={ JEANS:[0x7a9cc4,0x6a8cb8,0x8aa8c8,0x5a78a8,0x9ab4cc], BLACK:0x1c1c24, TANK:[0xf6f6f2,0x141418,0xff3aa0,0x30d0e0,0xe8f040,0x9a9aa4], BLZ:[0xf2ece2,0xa8c8d8,0xf0c0c8,0xc8c0e0,0xb8d8c8,0xd8ccb0,0x8a94a4], TEE:[0xff7a9a,0x30c8c8,0xf6f6f2,0x141418,0xe8d860,0x8a6ad8], PLEAT:[0xf2ece2,0xd8ccb0,0xe8e4e0,0x9a9890,0x4a4a54],
    TRK:[0xd02838,0x1c2c6a,0x141418,0x1a8a8a,0x6a2a9a,0xe8e4e0,0x2a7a4a], POLO:[0xff8ab0,0x5ac8c0,0xf6e870,0xf6f6f2,0x2a3a7a,0xd83a4a,0x9ac8f0,0x7ac88a], KHAKI:[0xd8c8a0,0xf0ece0,0x2c3a6b,0x9aa0a0,0x6a7a5a],
    SWT:[0xff3aa0,0x30d0e0,0xe8f040,0xf6f6f2,0x9a9aa4,0xff7a4a,0x9a6ae0,0x141418,0x58d890], LEG:[0x141418,0x141418,0xff3aa0,0x7a3ad8,0x30d0e0,0x2a2a34,0xe8e4e0], TIE:[0xff3aa0,0xe8f040,0x30d0e0,0xff7a2a,0xf6f6f2,0x7a3ad8], BLOUSE:[0xf6f2e8,0xff8ac0,0x58c8d0,0xf0e070,0xe04a5a,0xb898f0,0x1c1c24],
    SUIT:[0xd0283a,0x2a48b0,0xf0e8d8,0x1c1c24,0x8a2a7a,0x1a8a7a,0xe8b830,0xf0609a], SILK:[0xf6f2e8,0xf0d060,0xf090b0,0x141418,0x90c8e0], FUR:[0x3a2418,0x5a3a22,0x7a5030,0xa88050,0x2a2422,0xb8aca0], HAIR:[0x1c1410,0x2e2018,0x4a3020,0x6e4626,0x9a6a3a,0xd8b070,0xecd090,0x8a3a1e], WINE:0x6a1a2c };
  // (the hair: dark on the dark-skinned; else as people have it, with more fair hair out of a bottle than there was in nature, and a wine red on one woman in twelve)
  function hairOf87(r, k, fem){ const v=h29(r,k), i=r.sk[0]<0.3 ? (v<.75?0:1) : v<.12?0 : v<.28?1 : v<.44?2 : v<.58?3 : v<.7?4 : v<(fem?.84:.8)?5 : v<(fem?.93:.86)?6 : 7; return lin29(fem && v>.965 ? W87.WINE : W87.HAIR[i]); }
  const OWN87=new Set(['surf','guard','post','street','net']);   // (who has work clothes, or is in the water)
  function wear87(){ const fall=FALL(), n={};
    for(const r of PPL.rec){ if(r.wear || OWN87.has(r.where) && r.kind!=='nkid') continue; const v=h29(r,31), sand=r.where==='beach'||r.where==='shore', pick=(a,k)=>lin29(a[Math.floor(h29(r,k)*a.length)]), dark=r.sk[0]<0.3; let w=null;
      const share=L=>{ let q=v; for(const [k,s] of L){ if(q<s) return k; q-=s; } return null; };
      if(r.where==='chair' && r.pose===1) continue;                                                                                                                       // (who pushes a chair is in the company's shirt)
      if(r.kind==='ntee'||r.kind==='nteeh') w=share(sand ? [['npol',.2],['nmul',dark?0:.12]] : [['npol',fall?.06:.17],['nmul',dark?0:fall?.2:.15],['nblz',.13],['ntrk',fall?.3:.13]]);
      else if(r.kind==='nsen' && fall) w=share([['ntrk',.12],['nblz',.08]]);                                                                                                // (some of October's are not old: they came down for the weekend)
      else if(r.kind==='ntank') w=share(sand ? [['nswt',.12]] : [['nswt',fall?.5:.27],['nhiw',fall?.42:.33]]);
      else if(r.kind==='nsun') w=share(sand ? [] : [['nden',fall?.5:.3],['npow',.2]]);
      else if(r.kind==='nsenw' && fall && !sand) w=share([['nfur',.1],['npow',.06]]);
      else if(r.kind==='nkid' && !sand) w=v<.42 ? 'nkig' : null;
      if(!w) continue; r.wear=w; n[w]=(n[w]||0)+1; r.hr=hairOf87(r,33,FEM_KINDS.has(r.kind)||w==='nkig');
      if(w==='nmul'){ r.c1=pick(W87.TANK,34); r.c2=pick(W87.JEANS,35); r.c3=pick(W87.TANK,36); }
      else if(w==='nblz'){ r.c1=pick(W87.BLZ,34); r.c2=pick(W87.PLEAT,35); r.c3=pick(W87.TEE,36); }
      else if(w==='ntrk'){ r.c1=pick(W87.TRK,34); r.c2=h29(r,35)<.7 ? r.c1 : lin29(W87.BLACK); r.c3=pick(W87.TIE,36); }
      else if(w==='npol'){ r.c1=pick(W87.POLO,34); r.c2=pick(W87.KHAKI,35); r.c3=pick(W87.TIE,36); }
      else if(w==='nswt'||w==='nkig'){ r.c1=pick(W87.SWT,34); r.c2=pick(W87.LEG,35); r.c3=pick(W87.TIE,36); }
      else if(w==='nden'){ r.c1=pick(W87.JEANS,34); r.c2=h29(r,37)<.75 ? r.c1 : lin29(W87.BLACK); r.c3=pick(W87.SWT,36); }
      else if(w==='nhiw'){ r.c1=pick(W87.BLOUSE,34); r.c2=pick(W87.JEANS,35); r.c3=r.c2; }
      else if(w==='npow'){ r.c1=pick(W87.SUIT,34); r.c2=r.c1; r.c3=pick(W87.SILK,36); }
      else { r.c1=pick(W87.FUR,34); r.c2=r.c1; r.c3=r.hr=lin29([0xd8c8a0,0xb8b4b0,0x8a3a1e,0x4a3020,0xe8d8b0][Math.floor(h29(r,38)*5)]); } }
    W.stats.wear87=n; }

  // ---------- RADIOS TO BE SEEN: a box with two speakers and a handle, by one umbrella in fourteen and on some of the porches ----------
  // (what each plays is g_radio.js's business; b.prog is the station it is on, by its own place)
  let sand87=null, sandOf=null;
  function beachBoxes87(){ if(FALL()) return []; if(sandOf===W.umbrellas && sand87) return sand87; sandOf=W.umbrellas; const hs=(x,z,k)=>{ const v=Math.sin(x*0.01731+z*0.02719+k*7.13)*43758.5453; return v-Math.floor(v); }, ST=['records87','dance87','slow87','shore87','oldies87','records87','beat87'];
    return sand87=(W.umbrellas||[]).filter(u=>hs(u[0],u[2],61)<0.07).slice(0,14).map(u=>{ const x=u[0]+9, z=u[2]+4; return {x, z, y:sandY(x,z), ry:(hs(x,z,64)-0.5)*1.2, sand:true, ball:hs(u[0],u[2],62)<0.35, prog:ST[Math.floor(hs(u[0],u[2],63)*ST.length)], v:hs(u[0],u[2],65)}; }); }
  function boxes87(){ const out=W.boxes=beachBoxes87().slice(), sat=PPL.rec.filter(r=>r.where==='stoop'), at=(q,d)=>sat.some(r=>Math.hypot(r.x-q.x,r.z-q.z)<d);
    // (on an empty chair next to one with somebody in it, and no two within hearing of each other)
    if(!FALL()) for(const q of W.avSeats||[]){ if(out.filter(b=>!b.sand).length>=8) break; if(at(q,8) || !at(q,75) || out.some(b=>!b.sand && Math.hypot(b.x-q.x,b.z-q.z)<900)) continue; const v=avH(q.x,q.z,19); out.push({x:q.x, z:q.z, y:q.y, ry:q.hd, sand:false, prog:v<0.4 ? 'salsa87' : v<0.8 ? 'beat87' : 'oldies87', v}); }
    const L=out.map(b=>({sand:b.sand, x:b.x, y:b.y, z:b.z, s:1, ry:b.ry, c:b.v<0.4 ? 0xb8bcc4 : b.v<0.75 ? 0x24242c : 0xd8302c})); if(!L.length) return;
    const W1=0xffffff, D=0x121216, cy=(r,x,y,z,c)=>({g:new T.CylinderGeometry(r,r,0.5,12), m:bwM(x,y,z,1,1,1,Math.PI/2,0,0), c, fix:1});
    const geo=carGeo([cBox(12.4,6.2,3.2,0,3.1,0,W1), cBox(11.2,0.5,0.8,0,7.7,0,0x9a9ea8,1), cBox(0.6,1.8,0.8,-5.4,6.9,0,0x9a9ea8,1), cBox(0.6,1.8,0.8,5.4,6.9,0,0x9a9ea8,1), cy(2.1,-3.9,2.8,1.6,D), cy(2.1,3.9,2.8,1.6,D), cy(0.8,-3.9,2.8,1.8,0x6a6e78), cy(0.8,3.9,2.8,1.8,0x6a6e78), cBox(3.0,1.9,0.4,0,2.0,1.6,D,1), cBox(9.6,0.9,0.4,0,5.3,1.6,0xf0ece0,1), cBox(0.3,0.9,0.5,1.4,5.3,1.7,0xd8302c,1), cBox(0.25,9.5,0.25,5.2,10.4,-1.0,0xc8ccd2,1)]);
    const put=q=>{ const l=L.filter(b=>b.sand===q); return l.length ? batch(geo, l, Object.assign({key:'box87', inkW:0.7}, CAR_PAINT)) : null; }; put(false); const sand=put(true);
    if(sand) W.anim.push(()=>{ const on=W.hour>=8.5 && W.hour<19.5; for(const m of [sand.m,sand.h,...(sand.all||[])]) if(m) m.visible=on; }); }   // (the ones on the sand go home with their people)
