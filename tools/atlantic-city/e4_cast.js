  // ---------- THE STORY'S OWN PEOPLE, ON THE CROWD'S FIGURE ----------
  // Mr. Finch, Miss Wren, Dottie, Ray, Mac and the rest were built of tubes and balls long after the crowd round them had got
  // bodies, hands, hair and a drawn line ("The older mid level importance characters havent been updated", the steward,
  // 2026-12-23). They are now drawn by the crowd's own figure (e3_body.js, e3_figure.js) and its own shader (e_people.js), each in
  // clothes of their own. What the story does with them is as it was: it moves the empty joints of makeFolk's figure (root, arms,
  // mouth), and each frame castTick hands what matters of that to the shader.
  //   A kind of figure is a recipe here (CAST_K). Three colours are its wearer's own (slots 1, 2, 3); any other is named on the
  //   spot by castHex, and carried on the point itself.
  const CAST_FEM=new Set(['wren','robin','dee','dot','pawn','jeans']), CAST_K={}, CASTS={sets:[], wait:[], geo:new Map(), n:0};
  const castHex=c=>64+((c>>19&31)<<10)+((c>>11&31)<<5)+(c>>3&31);                                       // (five bits of each colour: the shader takes it apart again)
  // ---- things to wear and to carry ----
  // a piece of cloth laid on the front of the trunk: between two heights, w(y) half as wide, c(y) off the middle, e proud of it
  function castPanel(F, chest, y0, y1, w, e, slot, o={}){ const nx=o.nx||(F.fine?9:5), ny=o.ny||(F.fine?12:5), v=[], ix=[], ps=[], c=o.c||(()=>0);
    for(let j=0;j<ny;j++){ const y=y1+(y0-y1)*j/(ny-1); for(let i=0;i<nx;i++){ const x=c(y)+(i/(nx-1)*2-1)*w(y); v.push(x,y,chest(x,y)+e); ps.push(0); } }
    for(let j=1;j<ny;j++) for(let i=1;i<nx;i++){ const b=(j-1)*nx+i, a=b-1, d=j*nx+i, q=d-1; ix.push(a,q,b, b,q,d); }
    const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(v,3)); g.setIndex(ix); g.computeVertexNormals(); const n=Array.from(g.getAttribute('normal').array); g.dispose();
    F.mesh(v,n,ix,ps,slot,Object.assign({opt:0,ln:0,nh:1},o.p||{})); }
  // a band round an arm (a sleeve garter, a cuff's braid)
  function castBand(F, f, s, y0, y1, e, slot){ const A=fbTab(F, f?FB_A_F:FB_A_M), q=[0,0,0,0], x0=s*(f?FB_PX_F:FB_PX_M), n=F.fine?14:7, Y=[y1,y1-.02,y0+.02,y0];
    F.rings((j,k)=>{ A(FB_PY-Y[j],q); const a=k/n*2*Math.PI, g=j===1||j===2?e:e-.12; return [x0+s*q[2]+(q[0]+g)*Math.sin(a), Y[j], q[3]+(q[1]+g)*Math.cos(a)]; },4,n,(y0>24.8?3:8)+(s>0?1:0),slot,{nh:1}); }
  const castButtons=(F,chest,list,slot,r)=>{ for(const [x,y] of list) F.sph(r||.3,x,y,chest(x,y)+.12,0,slot,{sz:.5,w:6,h:4,nh:1}); };
  // the skirts of a long coat, to a hem (men's as well as women's)
  const castSkirts=(F,hem,w,slot)=>F.drape([[23.2,4.5,3.3,3.15],[22,4.62,3.4,3.6],[20.4,4.8,3.6,4.4],[19.2,4.86,3.66,4.7]].concat([.2,.45,.72,1].map(t=>{ const r=4.9+(w-4.9)*Math.pow(t,.9); return [19.2+(hem-19.2)*t,r,r*.82,Math.max(4.75,r*.86)]; })),10,slot==null?1:slot);
  // an apron over the lap: a front piece of the skirt's own form, a little outside it
  const castApron=(F,rows,y0,arc,slot)=>F.sections(rows.filter(r=>r[0]>=y0).map((r,i,a)=>{ const t=(a[0][0]-r[0])/20; return [r[0],r[1]+.26+.6*t,r[2]+.4+1.1*t]; }).reverse(),10,slot,{arc,seg:F.lo?6:F.fine?16:9,nh:1});
  // round spectacles
  function castSpecs(F, slot){ for(const s of [-1,1]){ F.tor(.67,.062,s*.86,37.45,2.8,5,slot,{nh:1,ts:12}); F.box(.07,.09,2.5,s*1.86,37.55,1.5,5,slot,{nh:1,ry:s*-.18}); } F.box(.42,.08,.08,0,37.6,2.86,5,slot,{nh:1}); }
  // hair on the face: a moustache; whiskers and a beard, the mouth left free
  function castTache(F, w){ w=w||1; for(const s of [-1,1]) F.lock([[s*.02,36.24,2.52],[s*.42*w,36.16,2.5],[s*.86*w,35.92,2.22],[s*1.12*w,35.74,1.9]],.2,5,8,{opt:19,ln:1,flat:.7,turn:s*.5}); }
  function castBeard(F, o={}){ const L=o.long||0;
    F.sections([[35.56,1.34,1.3,.72],[35.25,1.52,1.42,.76],[34.7,1.5,1.4,.92],[34.0,1.22-.05*L,1.16,1.06],[33.3-L*.7,.78,.8,1.2],[32.8-L*1.5,.3,.34,1.28],[32.6-L*1.8,.02,.02,1.3]].reverse(),5,8,{opt:19,ln:1,arc:4.2,seg:F.lo?7:F.fine?14:9});
    for(const s of [-1,1]) for(const [a,b] of [[0,0],[.16,-.14]]) F.lock([[s*(2.05+a),37.7,.35+b],[s*(1.98+a),36.7,.85+b],[s*(1.74+a),35.8,1.3+b],[s*(1.36+a*.6),35.0,1.72+b]],.44,5,8,{opt:19,ln:1,flat:.6,turn:s*1.1}); }
  // a knot of hair, at the back or on the crown
  const castKnot=(F,y,z,r)=>{ F.sph(r||1.15,0,y,z,5,8,{opt:19,sy:.86,w:9,h:6}); };
  // ---- hats (each sits on the head and goes with it; opt 8 is one that can be taken: it shows by their style) ----
  function castBoater(F, col, band, tip, o={}){ F.at(tip?.22:0,39.1,0,tip?-.02:-.05); F.lim(3.6,3.64,.13,-.08,0,0,5,col,{seg:16,closed:true,sz:1.08,...o}); F.lathe([[2.5,.1],[2.46,1.55],[2.3,1.8],[0,1.84]],5,col,{sx:1,sz:1.19,seg:11,...o}); F.lim(2.56,2.6,.72,.12,0,0,5,band,{seg:14,sz:1.19,nh:1,...o}); F.at(); }
  function castFedora(F, col, band, o={}){ const p={sz:1.1,fine:F.fine,...o}; F.at(0,39.1,0,0);
    hatRows(F,[[2.3,.1],[2.9,.02],[3.4,-.02],[3.78,0],[3.7,.1],[2.9,.14],[2.3,.2]],(r,y,a)=>{ const e=Math.max(0,(r-2.3)/1.48), si=Math.sin(a); return [r, y+e*e*(.42*si*si-.24*Math.max(0,Math.cos(a))+.1*Math.max(0,-Math.cos(a)))]; },5,col,p);
    hatRows(F,[[2.52,.1],[2.47,.9],[2.36,1.55],[2.05,1.98],[1.3,2.2],[.5,2.14],[0,2.02]],(r,y,a,t)=>{ const fr=Math.max(0,Math.cos(a)), si=Math.abs(Math.sin(a)); return [r*(1-.14*fr*fr*t), y-(t>.55?.2*(1-si)*(t-.55)/.45:0)]; },5,col,{...p,sz:1.19});
    F.lim(2.55,2.63,.62,.1,0,0,5,band,{seg:14,sz:1.19,nh:1,...o}); F.at(); }
  function castFlatCap(F, col){ F.at(0,38.7,0,-.04); F.sph(1,0,.25,-.12,5,col,{sx:3.02,sy:1.42,sz:3.3,tl:1.75,w:12,h:5}); F.sph(1,0,.05,2.95,5,col,{sx:2.0,sy:.2,sz:1.3,w:9,h:3}); F.sph(.3,0,1.62,-.2,5,col,{sy:.5,w:6,h:3,nh:1}); F.at(); }
  // a stiff cap with a shining peak: a doorman's, a keeper's
  function castPeaked(F, col, band, peak){ F.at(0,38.75,0,-.1); F.lathe([[2.52,-.1],[2.56,.7],[2.95,1.55],[3.02,1.8],[2.7,2.02],[0,2.12]],5,col,{sx:1,sz:1.14,seg:12}); F.lim(2.62,2.6,.72,-.12,0,0,5,band,{seg:14,sz:1.14,nh:1}); F.sph(1,0,-.12,2.75,5,peak,{sx:2.05,sy:.16,sz:1.15,rx:.28,w:9,h:3}); F.sph(.36,0,1.15,3.05,5,band,{sz:.4,w:6,h:4,nh:1}); F.at(); }
  function castPill(F, col, band){ F.at(.35,39.35,0,-.06); F.lim(2.02,2.1,1.35,-.12,0,-.1,5,col,{seg:13,closed:true,sz:1.05}); F.lim(2.07,2.09,1.5,1.18,0,-.1,5,band,{seg:13,closed:true,sz:1.05,nh:1}); F.at(); }
  // ---- clothes for more than one of them ----
  const castSuit=(F,o={})=>{ const c=nfDress(F,false,Object.assign({top:'jacket',hem:18.1,ln:10,leg:'long',loose:.55,crease:true,shoe:4,arm:'long',cuff:7},o)); nfCollar(F,false,7,[[33.0,.1],[33.35,.17],[34.0,.14],[34.2,.1],[34.1,.02]]); return c; };
  const castVest=(F,o={})=>castSuit(F,Object.assign({hem:20.3,sslot:7,cuff:7},o));                           // (a waistcoat, in shirt sleeves)
  // a coat buttoned to the neck: its edge, its collar
  const castCoat=(F,f,o={})=>{ const c=nfDress(F,f,Object.assign({top:f?'fcoat':'jacket',hem:f?19.4:18.1,ln:0,bust:f?.45:0,web:f?1.8:0,leg:'long',loose:.5,shoe:4,arm:'long',cuff:15},o)); castPanel(F,c,(o.hem||18.6)+.6,32.2,()=>.055,.05,15,{nx:2}); return c; };
  // ---- the people ----
  // Mr. Leopold Finch, clerk: shirt sleeves and garters, a green waistcoat, a bow tie, round spectacles and a green eyeshade
  CAST_K.leo=F=>{ const GR=castHex(0x2f7a4a); castVest(F); for(const s of [-1,1]) castBand(F,false,s,26.7,27.35,.5,4);
    neoFace(F,false); neoHair(F,'short'); castSpecs(F,castHex(0xc89030)); F.at(0,38.6,0,-.06); F.lim(2.5,2.52,.42,-.12,0,-.08,5,GR,{seg:14,sz:1.15}); F.sph(1,0,-.08,2.7,5,GR,{sx:2.5,sy:.12,sz:1.75,rx:.24,w:10,h:3}); F.at(); };
  // Miss Adelaide Wren, of the taffy cart: a teal frock and a white apron, bobbed auburn hair with a bow in it
  CAST_K.wren=F=>{ const PK=castHex(0xf0a0b8), SK=NEO_SKIRT(11.2,5.8), c=nfDress(F,true,{top:'frock',hem:20.8,ln:11,bust:.5,web:1.6,leg:0,shoe:4,arm:29.2,cuff:null}); F.drape(SK,10,1);
    castApron(F,SK,16.3,2.6,7); castPanel(F,c,22.3,29.6,y=>1.55+.09*(29.6-y),.12,7); for(const s of [-1,1]) castPanel(F,c,29.4,32.6,()=>.26,.12,7,{c:y=>s*(1.36+.14*(y-29.4)),nx:3});
    F.rings((j,k)=>{ const a=k/24*2*Math.PI, e=[.04,.16,.18,.06][j]; return [(4.05+e)*Math.sin(a),[23.3,23.1,22.3,22.1][j],(3.06+e)*Math.cos(a)]; },4,24,0,7,{});
    neoFace(F,true); neoEarrings(F); neoHair(F,'bob',{lock:19});
    for(const s of [-1,1]) F.sph(.95,1.5+s*.85,40.1-s*.15,.9,5,PK,{sy:.62,sz:.42,rz:s*.5,w:8,h:5}); F.sph(.34,1.5,40.1,1.0,5,PK,{w:6,h:4}); };
  // Robin Finch, today: auburn hair up in a knot, the family's spectacles, a denim jacket with a gold bird on it, a scarf
  CAST_K.robin=F=>{ const GD=castHex(0xf0c050), c=nfDress(F,true,{top:'cardi',hem:20.2,bust:.75,web:1.8,ln:18,leg:'long',loose:.12,shoe:7,arm:'long',cuff:15}); F.sph(.42,1.75,29.7,c(1.75,29.7)+.14,0,GD,{sx:1.5,sy:.8,sz:.4,rz:.4,w:6,h:4,nh:1}); F.sph(.22,2.3,30.02,c(2.3,30)+.14,0,GD,{sz:.5,w:5,h:3,nh:1});
    neoFace(F,true); neoEarrings(F); neoHair(F,'tail0',{lock:19}); castKnot(F,40.35,-1.35,1.3); castSpecs(F,castHex(0xc89030)); neoScarf(F,-1,c); };
  // Walter Finch, 1987: sixty, a grey suit, a maroon tie, his father's round spectacles, not much on top
  CAST_K.walter=F=>{ castSuit(F,{old:true}); neoFace(F,false); neoHair(F,'thin'); castSpecs(F,castHex(0xc89030)); };
  const castFlag=F=>{ F.lim(.15,.15,24.04,0.44,FB_PX_M+5.62,5.65,9,castHex(0x8a8a92),{seg:6,opt:28,rx:-.77,rz:0.68}); F.box(6.2,4.2,.16,FB_PX_M+14.27,8.21,9.55,9,castHex(0xd6452f),{opt:28,rx:-.77,rz:0.68}); };
  // the walking-tour man of today: a bright quilted coat, a cap, a scarf, and a little flag on a stick so his party can find him
  CAST_K.guide=F=>{ const c=nfDress(F,false,{top:'puff',hem:17.2,ln:25,leg:'long',loose:.7,shoe:7,arm:'long',cuff:15,quilt:true}); neoFace(F,false); neoHair(F,'short'); neoCap(F); castTache(F); neoScarf(F,1,c);
    // (the stick stands up, clear of the head, when the elbow is bent and the hand is by the shoulder: here, with the arm hanging, it slants forward and out)
    castFlag(F); };
  // the elephant's guide and the lighthouse's in the summer of 1987: a staff shirt with short sleeves, slacks, a cap (and the flag, for the one with a party to lead)
  CAST_K.staff87=F=>{ nfDress(F,false,{top:'tee',hem:18.9,amp:.02,dip:.05,ln:0,leg:'long',loose:.55,crease:true,shoe:7,arm:27.2}); neoFace(F,false); neoHair(F,'short'); };
  CAST_K.guide87=F=>{ CAST_K.staff87(F); neoCap(F); castTache(F); castFlag(F); };
  // Mac: an army coat gone soft, a muffler, a flat cap, a grey beard
  CAST_K.mac=F=>{ const BR=castHex(0xc89030), c=castCoat(F,false,{old:true,hem:17.9,loose:.75}); castButtons(F,c,[[-.55,28.9],[-.55,26],[-.55,23.1]],BR,.32); castPanel(F,c,27.6,29.2,()=>.95,.06,15,{c:()=>-2.4,nx:3,ny:3}); castPanel(F,c,24.4,26.0,()=>.8,.07,castHex(0x2c3a6b),{c:()=>2.5,nx:3,ny:3});
    neoFace(F,false); neoHair(F,'short'); castBeard(F); castTache(F,1.15); castFlatCap(F,castHex(0x3e3c34)); neoScarf(F,1,c); };
  // Dee: a plum coat, a yellow jersey under it, a teal scarf and hat she knitted herself, grey curls
  CAST_K.dee=F=>{ const c=castCoat(F,true,{heavy:true,hem:18.8,loose:.55,shoe:7}); castPanel(F,c,28.2,32.4,y=>.12+.42*(y-28.2),.07,castHex(0xe8c060)); castButtons(F,c,[[-.5,26.8],[-.5,24],[-.5,21.2]],castHex(0x2f8a8a),.32); neoFace(F,true); neoEarrings(F); neoHair(F,'bob'); neoKnit(F,0); neoScarf(F,-1,c); };
  // Dottie: a mustard coat to the shins, a teal muffler, a violet hat with a whole garden on it, and a bird; bread in a sack
  CAST_K.dot=F=>{ const H=castHex, HT=H(0x6a3a78), c=castCoat(F,true,{old:true,hem:19.4,leg:0,legSlot:H(0x8a6a5a),shoe:H(0x4a2e22),bust:.7,cuff:H(0xf0e4cc)}); castSkirts(F,7.4,6.6); castButtons(F,c,[[-.55,28.6],[-.55,25.4],[-.55,22.2]],H(0x3a2a1c),.42);
    neoFace(F,true); neoHair(F,'perm'); castSpecs(F,H(0xc89030)); neoScarf(F,1,c);
    F.at(0,39.0,.1,-.1); F.lathe([[2.6,-.2],[4.2,-.2],[5.4,-.36],[5.8,-.46],[5.86,-.34],[5.5,-.2],[4.2,-.06],[2.7,-.1]],5,HT,{sx:1,sz:1.03,seg:16,open:true}); F.lathe([[2.72,0],[2.74,.9],[2.6,1.8],[2.1,2.4],[0,2.7]],5,HT,{sx:1,sz:1.13,seg:12}); F.lim(2.8,2.84,.95,.05,0,0,5,H(0xe8b93a),{seg:14,sz:1.13,nh:1});
    const fl=(x,y,z,r,col,mid)=>{ for(let i=0;i<5;i++){ const a=i/5*6.283; F.sph(r*.62,x+Math.sin(a)*r*.72,y+Math.cos(a)*r*.72,z,5,col,{sz:.6,w:6,h:4}); } F.sph(r*.42,x,y,z+r*.3,5,mid,{w:6,h:4,nh:1}); };
    fl(-1.7,1.2,2.8,1.0,H(0xe85a7a),H(0xf0d060)); fl(.1,.98,3.25,.82,H(0xf6eee0),H(0xf0a030)); fl(-2.9,1.2,1.15,.86,H(0xf0a030),H(0x7a3a1a)); for(const [x,z,r] of [[-.8,3.35,.4],[-2.5,2.1,-.5],[1,3.1,-.3]]) F.sph(.8,x,.22,z,5,H(0x4a8a4a),{sy:.22,sz:.5,ry:r,w:6,h:3,nh:1});
    F.sph(1.0,1.95,2.0,1.35,5,H(0x7a8aa0),{sx:.85,sy:.8,sz:1.3,w:9,h:6}); F.sph(.62,1.95,2.85,2.35,5,H(0x7a8aa0),{w:8,h:5}); F.lim(.02,.2,.3,-.3,0,0,5,H(0xe8b93a),{seg:5}); F.box(.7,.16,1.5,1.95,2.3,-.2,5,H(0x5a6a80),{rx:.35}); F.sph(.1,2.42,3.0,2.7,5,4,{w:5,h:3,nh:1}); F.sph(.17,1.95,2.8,3.0,5,H(0xe8b93a),{sz:2,w:5,h:3,nh:1}); F.at();   // (the bird on the hat is stuffed. Probably)
    neoPurse(F,-FB_PX_F-.1,12.0,.2,2.7,4.4,1.9,8,H(0xc89a62),{opt:29}); for(const [x,z,rz,rx] of [[.5,.9,.28,.1],[-.7,-.5,-.3,-.12],[.1,-1.3,.1,-.3]]) F.lim(.72,.78,19.9,15.0,-FB_PX_F-.1+x,.2+z,8,H(z>0?0xd8a35a:0xb8743a),{opt:29,seg:8,rz,rx,closed:true});
    F.sph(.62,FB_PX_F-.5,15.9,.55,9,H(0xf0dcb0),{opt:28,sx:.9,sy:.8,w:7,h:5}); };
  // Ray: the doorman's long coat gone from wine to brown, two of its buttons left; a watch cap, a grey beard, a blanket over his
  // shoulders, one good shoe, one white glove, and the handle of a door round his neck on a bootlace
  CAST_K.ray=F=>{ const H=castHex, GD=H(0xa88a48), c=castCoat(F,false,{old:true,hem:18.4,loose:.6,shoes:[H(0x3a2a1c),H(0xc8a878)],hand:[0,H(0xdcd6c8)]}); castSkirts(F,8.2,6.2); castButtons(F,c,[[1.25,28.4],[1.25,25.4],[-1.25,22.6]],GD,.36);
    neoFace(F,false); neoHair(F,'short'); castBeard(F,{long:.6}); castTache(F,1.2); neoKnit(F,0);
    F.drape([[33.7,2.35,2.25],[33.0,3.4,2.7],[32.0,5.3,3.2],[30.4,6.35,3.65],[28.4,6.5,3.85],[26.4,6.6,4.05]],0,H(0x5a6a7a),{amp:.045,dip:.5,from:31,ln:0}); F.drape([[27.2,6.62,4.07],[26.5,6.72,4.17]],0,H(0xc8b8a0),{amp:.045,dip:.5,from:31,ln:0,nh:1});
    F.tor(1.5,.07,0,30.9,3.55,0,H(0x3a2a1c),{sy:1.25,rx:-.16,ts:12,nh:1}); F.sph(1,0,28.4,4.25,0,GD,{sx:.42,sy:1.1,sz:.22,w:7,h:5}); F.sph(.52,0,27.5,4.75,0,GD,{w:8,h:5}); };
  // Ray, thirty-eight years before: the doorman of the palace, in wine and gold
  CAST_K.ry=F=>{ const H=castHex, GD=H(0xf0c040), W7=H(0xfaf8f2), c=castCoat(F,false,{hem:18.4,loose:.4,crease:true,cuff:GD,hand:[W7,W7]}); castSkirts(F,8.8,6.0); castButtons(F,c,[29.4,27,24.6,22.2].flatMap(y=>[[-1.45,y],[1.45,y]]),GD,.34);
    nfCollar(F,false,GD,[[32.8,.12],[33.2,.3],[33.9,.32],[34.1,.2],[34.0,.06]]); F.rings((j,k)=>{ const a=k/22*2*Math.PI, e=[.02,.16,.16,.02][j]; return [(3.98+e)*Math.sin(a),[21.9,21.75,20.75,20.6][j],(2.86+e)*Math.cos(a)-.02]; },4,22,0,4,{});
    for(const s of [-1,1]){ F.sph(1,s*4.25,32.05,0,0,GD,{sx:1.5,sy:.3,sz:1.35,rz:-s*.32,w:9,h:4}); for(let i=0;i<(F.lo?3:6);i++){ const a=(i/5-.5)*2.4; F.lim(.13,.13,31.8,30.7,s*(4.6+.95*Math.cos(a)),1.15*Math.sin(a),0,GD,{seg:4,nh:1}); } }
    neoFace(F,false); neoHair(F,'short'); castTache(F); castPeaked(F,1,GD,4); };
  // Mr. Emil Vogel, organ man: shirt sleeves, a leather apron with his tools in it, a pencil at his ear, a stick to sound the pipes
  CAST_K.emil=F=>{ const H=castHex, LE=H(0x7a4e2c), c=nfDress(F,false,{top:'blouse',old:true,hem:18.9,ln:0,leg:'long',loose:.7,shoe:4,arm:'long',cuff:7}); nfCollar(F,false,7,[[33.0,.1],[33.35,.2],[34.0,.2],[34.2,.12],[34.1,.02]]);
    const S=[[24.2,4.1,3.0],[22,4.35,3.2],[20.4,4.5,3.5],[16,4.9,3.9],[12,5.2,4.2],[9,5.4,4.4]]; castApron(F,S,8,3.3,LE); castPanel(F,c,23.4,30.4,y=>2.0+.13*(30.4-y),.16,LE); for(const s of [-1,1]) castPanel(F,c,30.2,33,()=>.24,.14,LE,{c:y=>s*(1.75-.12*(y-30.2)),nx:3});
    F.sections([[16.6,2.75,4.95],[18.4,2.7,4.8],[20.2,2.6,4.62]],10,H(0x5a3820),{arc:1.5,seg:5,nh:1}); F.lim(.2,.2,22.4,18.6,-.9,4.3,10,H(0xe8b93a),{seg:5}); F.lim(.24,.24,22,18.6,.7,4.35,10,H(0x8a8e96),{seg:5});
    neoFace(F,false); neoHair(F,'thin'); castTache(F,1.1); castSpecs(F,H(0xc89030)); castFlatCap(F,H(0x4a4a52)); F.at(2.3,37.9,.4,1.35); F.lim(.1,.1,1.5,-1.5,0,0,5,H(0xe8b93a),{seg:5,nh:1}); F.at();
    F.lim(.26,.26,20.4,11.4,FB_PX_M-.5,2.4,9,H(0xc8a060),{seg:7,opt:28,closed:true,rx:Math.PI/2}); };
  // Mr. Twilley Crumb, land and shares, 1927 and 1929: a brown suit, a green tie, a straw hat (pushed over one ear by the Crash)
  CAST_K.crumb=F=>{ castSuit(F); neoFace(F,false); neoHair(F,'short'); castTache(F); castBoater(F,castHex(0xf0e0b0),castHex(0x2c3a6b),CRASH() || Y32()); };
  // his grandson, 1987: a striped shirt, red braces, a yellow tie, hair combed back wet, and a telephone the size of a shoe
  CAST_K.crumb87=F=>{ const H=castHex, RD=H(0xd02a2a), YL=H(0xf0c050), c=nfDress(F,false,{top:'blouse',hem:19.6,ln:0,leg:'long',loose:.75,crease:true,shoe:4,arm:'long',cuff:7,waist:22.6}); nfCollar(F,false,7,[[33.0,.1],[33.35,.2],[34.0,.2],[34.2,.12],[34.1,.02]]);
    for(const s of [-1,1]) castPanel(F,c,21.6,32.9,()=>.32,.09,RD,{c:y=>s*(2.15-.05*Math.max(0,y-28)),nx:3}); castPanel(F,c,23.2,31.9,y=>y>31?.36:.3+.052*(31-y),.13,YL,{nx:3}); F.sph(.42,0,32.25,c(0,32.2)+.12,0,YL,{sy:.9,sz:.5,w:6,h:4,nh:1});
    neoFace(F,false); neoHair(F,'short',{lock:19}); F.box(1.15,3.5,1.2,FB_PX_M-.75,16.0,.55,9,H(0x2a2a2e),{opt:28}); F.lim(.1,.13,20.6,17.6,FB_PX_M-.75,.95,9,4,{opt:28,seg:4}); };
  // the woman behind the pawnshop's counter: a plum cardigan, grey hair in a knot, and a jeweller's glass on a chain round her neck
  CAST_K.pawn=F=>{ const c=nfDress(F,true,{top:'cardi',old:true,flare:.45,hem:20.4,bust:.8,web:1.8,ln:18,leg:0,shoe:4,arm:'long',cuff:15}); F.drape(NEO_SKIRT(10.4,5.4).filter(r=>r[0]<21.5),10,2); F.at(0,32.3,.5,.75); F.tor(2.3,.13,0,0,0,0,castHex(0xe8b93a),{arc:Math.PI,rx:Math.PI/2-.55,sx:.8,sy:2.4,nh:1}); F.at();
    neoFace(F,true); neoEarrings(F); neoHair(F,'tail0',{lock:19}); castKnot(F,39.2,-2.5,1.25); castSpecs(F,4); F.lim(.52,.4,28.9,27.7,0,c(0,28.4)+.5,0,4,{seg:9,closed:true}); F.lim(.56,.56,28.95,28.6,0,c(0,28.4)+.5,0,castHex(0xe8b93a),{seg:9,closed:true,nh:1}); };
  // the man from the revenue office: grey suit, grey fedora (it can be taken), a moustache, spectacles, a little notebook
  CAST_K.agent=F=>{ castSuit(F); neoFace(F,false); neoHair(F,'short'); castTache(F); castFedora(F,castHex(0x5c5e66),castHex(0x26262c),{opt:8}); F.box(.24,2.4,1.7,FB_PX_M-.62,15.3,.5,9,castHex(0xf6eee0),{opt:28}); };
  // ---- people of the rooms ----
  CAST_K.suit=F=>{ castSuit(F); neoFace(F,false); neoHair(F,'short',{lock:9}); };
  CAST_K.suitm=F=>{ castSuit(F); neoFace(F,false); neoHair(F,'short'); castTache(F); };
  CAST_K.vest=F=>{ castVest(F); neoFace(F,false); neoHair(F,'short',{lock:19}); };
  CAST_K.barker=F=>{ castVest(F); neoFace(F,false); neoHair(F,'short'); castTache(F,1.15); castBoater(F,castHex(0xe8c878),castHex(0xa3301f)); };
  CAST_K.keeper=F=>{ const GD=castHex(0xe6a83a), c=castCoat(F,false,{hem:17.9,crease:true}); castButtons(F,c,[[.6,29.4],[.6,26.8],[.6,24.2],[.6,21.6]],GD,.34); nfCollar(F,false,1,[[32.7,.12],[33.2,.3],[33.8,.34],[34.1,.24],[34.0,.08]]); neoFace(F,false); neoHair(F,'short'); castTache(F,1.25); castPeaked(F,1,GD,4); F.box(.26,2.7,2.0,FB_PX_M-.62,15.3,.5,9,7,{opt:28}); };
  CAST_K.bell=F=>{ const GD=castHex(0xe6a83a), c=castCoat(F,false,{hem:20.2,loose:.3,crease:true,cuff:GD}); castButtons(F,c,[29.8,28,26.2,24.4,22.6].flatMap(y=>[[-1.2-.05*(y-22),y],[1.2+.05*(y-22),y]]),GD,.27); nfCollar(F,false,1,[[32.7,.12],[33.2,.3],[33.8,.34],[34.1,.24],[34.0,.08]]); neoFace(F,false); neoHair(F,'short'); castPill(F,1,GD); };
  CAST_K.jersey=F=>{ nfDress(F,false,{top:'hood',hem:18.6,ln:0,leg:'long',loose:.45,shoe:7,arm:'long',cuff:15}); nfCollar(F,false,15,[[32.8,.1],[33.2,.24],[33.6,.24],[33.7,.05]]); neoFace(F,false); neoHair(F,'short',{lock:9}); };
  CAST_K.jeans=F=>{ nfDress(F,true,{top:'fit',hem:19.8,bust:.95,web:1.4,ln:0,leg:'long',loose:.1,shoe:7,arm:'long',cuff:null}); neoFace(F,true); neoEarrings(F); neoHair(F,'long'); };

  // ---- a figure for the story ----
  // o.as: k the recipe (or one of the crowd's own kinds); c1, c2, c3, hr, sk its colours; age 0 to 3; fem; style, detail, size, face,
  // vig as the crowd has them; drive: which arms the story moves ('L', 'R'; the others are their own); grip: how closed each hand is on
  // what it holds; sit: 'seat' or 'sand', with way and seat (its height); walk: goes about on foot; who: whose voice moves the mouth
  function makeFolk(o){ const root=new T.Group(), body=pivot(root,0,0,0), legs=[-1,1].map(s=>pivot(body,s*2.05,19,0)), arms=[-1,1].map(s=>pivot(body,s*5.3,31.2,0)), head=pivot(body,0,33.6,0), mouth=pivot(head,0,1.9,3.62);
    const as=Object.assign({k:'suit',c1:0x6a6a7a,c2:0x2a2a32,c3:0xa3301f,hr:0x2e2018,sk:0xf2cca6,age:1,vig:2,style:0,detail:0,size:100,face:100,sc:1,way:0}, o.as||{}); as.id=++CASTS.n;
    const f={root, body, legs, arms, head, mouth, as, tk:0, jaw:0, hold:0, dist:0, v:0, px:null, pz:0}; CASTS.wait.push(f); return f; }
  function castGeo(k){ let g=CASTS.geo.get(k); if(!g){ const q=CAST_K[k] ? '@'+k : k; const n=personGeo(q,false,true,true); g=[n, pplSlimHull(n), personGeo(q), hanaHullGeo(personGeo(q,true))]; CASTS.geo.set(k,g); } return g; }
  const CAST_AT={aPose:4,aMove:4,aC1:3,aC2:3,aC3:3,aSk:4,aOff:4,aHr:4,aAct:4,aAim:3};
  // figures of one recipe, drawn together; they hang on `host`, are seen when it is, and follow each one's own joints
  function castSet(k, figs, host){ const n=figs.length, at={}, S={k, figs, host, near:null}; for(const a in CAST_AT) at[a]=new T.InstancedBufferAttribute(new Float32Array(n*CAST_AT[a]),CAST_AT[a]);
    const L=(a,i,h)=>{ const q=bwLin(h); at[a].setXYZ(i,q.r,q.g,q.b); }, fem=f=>f.as.fem?1:0;
    figs.forEach((f,i)=>{ const s=f.as, q=bwLin(s.sk), hq=bwLin(s.hr), skt=s.skt!=null ? s.skt : 0; f.set=S; f.i=i; f.ph=s.ph!=null ? s.ph : (s.id*.61803+.137)%1;
      L('aC1',i,s.c1); L('aC2',i,s.c2); L('aC3',i,s.c3); at.aSk.setXYZW(i,q.r,q.g,q.b,s.sc); at.aHr.setXYZW(i,hq.r,hq.g,hq.b,-1); const g=s.grip||[0,0];
      at.aOff.setXYZW(i,g[0],g[1],s.size+128*s.style,s.face+128*(s.detail+8*(s.age+4*fem(f)+8*s.vig+64*skt))); });
    const G=castGeo(k), mesh=(src,mt,nm)=>{ const g=new T.InstancedBufferGeometry(); g.index=src.index; for(const a of ['position','normal','aPS']) g.setAttribute(a,src.getAttribute(a)); for(const a in at) g.setAttribute(a,at[a]); g.instanceCount=n; g.boundingSphere=S.ball;
      const m=new T.Mesh(g,mt); m.name='acw-cast-'+k+nm; m.matrixAutoUpdate=false; m.updateMatrixWorld=()=>{}; m.updateWorldMatrix=()=>{}; host.add(m); return m; };
    S.ball=new T.Sphere(new T.Vector3(),60); S.at=at;
    const hull=mesh(G[1],PPL.mo,'-line'); S.fine=[mesh(G[0],PPL.mf,''), hull, new T.Mesh(pplNoHair(hull.geometry),PPL.mn)]; { const m=S.fine[2]; m.name='acw-cast-'+k+'-ink'; m.matrixAutoUpdate=false; m.updateMatrixWorld=()=>{}; m.updateWorldMatrix=()=>{}; host.add(m); }
    S.mid=[mesh(G[2],PPL.mf,'-mid'), mesh(G[3],PPL.mi,'-mid-ink')];
    { const d=new T.CircleGeometry(1,10).rotateX(-Math.PI/2); S.patch=mesh({index:d.index,getAttribute:a=>d.getAttribute(a==='aPS'?'normal':a)},PPL.ms,'-patch'); S.patch.renderOrder=-1; }
    if(!PPL_TOUCH){ S.cast=mesh(G[0],PPL.mc,'-cast'); S.cast.renderOrder=-30; }
    CASTS.sets.push(S); return S; }
  // the people about a room, set down together: one set to a recipe
  function castCrowd(G, figs){ const by=new Map(); for(const f of figs){ const k=f.as.k; if(!by.has(k)) by.set(k,[]); by.get(k).push(f); if(!f.root.parent) G.add(f.root); } for(const [k,l] of by) castSet(k,l,G); }
  // where each of them is just now, with the room they take up (for g_room.js)
  function castStand(){ const v=new T.Vector3(), out=[]; for(const f of [...CASTS.wait,...CASTS.sets.flatMap(S=>S.figs)]){ let up=f.root; while(up.parent) up=up.parent; if(up!==W.root && !(up===scene)) continue; f.root.updateWorldMatrix(true,false); v.setFromMatrixPosition(f.root.matrixWorld); out.push([v.x,v.y,v.z,f.as.sit==='sand' ? 11 : 9]); } return out; }
  function castTick(dt){
    if(CASTS.wait.length && PPL.mf){ CASTS.wait=CASTS.wait.filter(f=>{ if(f.set) return false; if(!f.root.parent) return true; castSet(f.as.k,[f],f.root); return false; }); }
    const c=camera.position, room=!!IN.room;
    for(let q=CASTS.sets.length-1;q>=0;q--){ const S=CASTS.sets[q]; let p=S.host, up=null, vis=true; while(p){ if(!p.visible) vis=false; up=p; p=p.parent; } if(up!==scene){ if(up!==W.root && up!==IN.grp) CASTS.sets.splice(q,1); continue; } if(!vis) continue;   // (one who has gone for good is let go of)
      const A=S.at, B=S.ball.center; let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9, dm=1e9;
      for(const f of S.figs){ const s=f.as, i=f.i; f.root.updateWorldMatrix(true,false); const m=f.root.matrixWorld.elements, x=m[12], z=m[14], y=m[13]+(s.sit==='seat' ? s.seat||16 : 0);
        dm=Math.min(dm,Math.hypot(c.x-x,c.y-y-26,c.z-z)); x0=Math.min(x0,x); x1=Math.max(x1,x); y0=Math.min(y0,y); y1=Math.max(y1,y); z0=Math.min(z0,z); z1=Math.max(z1,z);
        let pose=s.sit==='seat' ? 2 : s.sit==='sand' ? 7 : 0, L=0, kd=s.sit==='seat' ? s.way+16*Math.round(Math.min(12.8,s.seat||16)*2) : s.way;   // (a seat higher than that has a rail for the feet)
        if(s.walk){ const d=f.px==null ? 0 : Math.hypot(x-f.px,z-f.pz); f.px=x; f.pz=z; if(dt>0 && d<30){ f.dist+=d; f.v+=(d/dt-f.v)*Math.min(1,8*dt); } if(f.v>1.2){ pose=1; L=1+f.dist%4096; kd=f.v; } }
        A.aPose.setXYZW(i,x,z,Math.atan2(m[8],m[10]),y); A.aMove.setXYZW(i,L,kd,f.ph,pose);
        // the mouth: from the voice itself where there is one, else from the story's own beat
        const ex=s.who ? acSpeech.expression(s.who) : null, sy=f.mouth.scale.y-1, on=ex || sy>.02; if(ex) f.jaw=clamp(ex.jaw*3.7,0,1); else f.jaw=on ? clamp(sy/1.6,0,1) : 0; f.hold=on ? .2 : f.hold-dt; f.tk=clamp(f.tk+(f.hold>0 ? dt/.25 : -dt/.35),0,1);
        const al=f.arms[0].rotation, ar=f.arms[1].rotation, dL=s.drive && s.drive.includes('L'), dR=s.drive && s.drive.includes('R');
        if(f.sty!==s.style){ f.sty=s.style; A.aOff.setZ(i,s.size+128*s.style); A.aOff.needsUpdate=true; }
        const w=pose===1, on1=(k,v)=>k && (!w || Math.abs(v)>1.4);                                          // (walking, the arms swing of themselves)
        A.aAct.setXYZW(i,-1,on1(dL,al.x)?al.x:0,on1(dL,al.x)?al.z:0,on1(dR,ar.x)?ar.x:0); A.aAim.setXYZ(i,dR && (on1(dR,ar.x) || ar.z>5)?ar.z:0,Math.floor(f.tk*31)+Math.min(.99,f.jaw),s.nod ? f.head.rotation.x : 0);
      }
      A.aPose.needsUpdate=A.aMove.needsUpdate=A.aAct.needsUpdate=A.aAim.needsUpdate=true;
      B.set((x0+x1)/2,(y0+y1)/2+24,(z0+z1)/2); S.ball.radius=Math.hypot(x1-x0,y1-y0,z1-z0)/2+58;
      const near=dm<(S.near ? 340 : 300), far=dm>2400; S.near=near; for(const m of S.fine) m.visible=near; for(const m of S.mid) m.visible=!near && !far; S.patch.visible=!far && S.figs[0].as.sit!=='seat'; if(S.cast) S.cast.visible=near && SUN.castOn && !room; } }
  function castReset(){ CASTS.sets.length=0; CASTS.wait.length=0; CASTS.geo.clear(); CASTS.n=0; }
