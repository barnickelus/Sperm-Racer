  // ---------- COMPANY AND TALK ----------
  // People are not all alone. Some walk, sit or stand in company: sweethearts, married couples, friends, a parent and a
  // grown child, men from the same office, families. Who they are to each other, why they are in town, how near they keep
  // and how they are getting on decide what they say to each other, and it is said whether or not a bird is by. Far enough
  // off they do not notice one, so their talk can be listened to from wherever the ear rests (g_air.js). Nothing new is
  // drawn for any of it: the same figures placed together, the same gestures, the same voices.
  //
  // A piece of talk is put together, not written out whole: someone opens (a plan, a thing seen, a grumble, a worry, a
  // boast, a kind word, the news, gossip, a memory: chosen by their nature and by the year, the hour, the weather, the
  // place and the company), the other answers in the manner of their own nature and of how the two are getting on, and the
  // first has the last word. How it went moves how they are getting on, and that moves how near they walk.
  const SCN={groups:[], live:[], sync:[], move:[], arcs:[], t:0, log:[], stat:{scenes:0,lines:0,voiced:0,air:0,text:0,broke:0,spotted:0,tiffs:0,mends:0,across:0}};
  const scKid=r=>r.kind==='kid'||r.kind==='nkid', scFem=r=>r.kind==='woman'||FEM_KINDS.has(r.kind), scOld=r=>r.kind==='nsen'||r.kind==='nsenw';
  const scAge=r=>scOld(r) ? 70 : acCasting.look(r).age;
  // how near company keeps, shoulder to shoulder (a grown person is about 11 across): the nearer the dearer
  const SC_SPACE={sweet:10.4, wed:12.4, pals:14.4, kin:13.4, work:16.8, par:9.6};
  // why they are in town, by the year and by who they are to each other ('*': anyone else)
  const SC_WHY={
    '1927':{sweet:{moon:3,trip:4,hol:4,local:1}, wed:{hol:5,trip:3,local:2,conv:1}, pals:{trip:4,hol:3,local:3}, kin:{hol:4,trip:3,local:2}, work:{conv:6,local:3}, par:{hol:5,trip:4,local:1}},
    '1929':{'*':{local:4,bust:2,job:2,conv:2,hol:1}, work:{conv:4,job:3,local:2}},   // (once it has broken; before that they are 1927's: scYear)
    '1932':{'*':{trip:5,local:4,hol:2,bust:2,job:3,moon:1}, work:{job:4,conv:2,local:3}, par:{trip:6,hol:2,local:3}},
    '1987':{'*':{gamb:4,hol:2,local:2,job:1,show:1}, old:{bus:7,gamb:2,local:1}, par:{hol:5,trip:3,local:2}},
    'now':{'*':{local:3,trip:3,hol:2,gamb:1,show:1,job:1}, par:{trip:4,hol:3,local:3}} };
  // how two natures get on before a word is said (1 the fussbudget ... 9 the cool cucumber): above nothing, they rub along; below, they rub
  const SC_CHEM=[null,
    [0, 0,.1,-.1,-.2,.1,.1,-.4,-.3,.2], [0, .1,.1,.2,.2,-.1,.3,.2,.3,.3], [0, -.1,.2,-.2,-.1,0,.1,.2,-.3,.2],
    [0, -.2,.2,-.1,-.1,.2,0,-.1,-.2,.3], [0, .1,-.1,0,.2,.2,.1,-.2,-.1,.2], [0, .1,.3,.1,0,.1,-.1,-.2,.2,.3],
    [0, -.4,.2,.2,-.1,-.2,-.2,.3,.1,.2], [0, -.3,.3,-.3,-.2,-.1,.2,.1,-.4,.2], [0, .2,.3,.2,.3,.2,.3,.2,.2,.3]];
  function scPickW(w, u){ let t=0; for(const k in w) t+=w[k]; if(!(t>0)) return null; let v=u*t; for(const k in w){ v-=w[k]; if(v<=0) return k; } return null; }

  // ---- who is with whom (once, as the crowd is placed: e_people.js) ----
  function sceneCompany(){
    SCN.groups.length=0; SCN.live.length=0; SCN.sync.length=0; SCN.move.length=0; SCN.arcs.length=0; SCN.log.length=0;
    const rec=PPL.rec, seed=W.era==='1927'?1:W.era==='1929'?2:W.era==='1987'?3:W.era==='1932'?5:4;
    // (a number of their own for each, never the world's shuffle: everything else stands where it stood)
    const H=(i,k)=>{ const v=Math.sin(i*12.9898+k*78.233+seed*3.7)*43758.5453; return v-Math.floor(v); };
    const share=Y29() && FALL() ? 0.36 : Y87() ? 0.5 : TODAY() ? 0.44 : 0.56;
    const make=(m, where, h)=>{ const ad=m.filter(r=>!scKid(r)), kid=m.find(scKid)||null;
      let bond='pals';
      if(ad.length<2) bond='par';
      else if(ad.length>2) bond=h<0.7 ? 'pals' : 'work';
      else if(scFem(ad[0])!==scFem(ad[1])) bond=kid || scOld(ad[0]) || scOld(ad[1]) ? 'wed' : h<0.42 ? 'sweet' : h<0.88 ? 'wed' : 'pals';
      else bond=h<0.6 ? 'pals' : h<0.8 && !scOld(ad[0]) ? 'kin' : W.era==='1987' && scOld(ad[0]) ? 'pals' : 'work';
      const T=SC_WHY[W.era]||SC_WHY['1927'], why=scPickW((scOld(ad[0]) && T.old) || T[kid?'par':bond] || T['*'] || T.pals, H(m[0].ix,7));
      const G={id:SCN.groups.length+1, m, ad, kid, where, bond, why, mood:0, base:0, arc:'easy', arcT:0, flags:{}, said:[], next:0, n:0, wide:1, stopT:-99, live:null, still:!(m[0].L>0.5)};
      for(const r of m){ r.grp=G; r.dv=[0,0]; } SCN.groups.push(G); return G; };
    // Those who walk: the next one or two along the same ground fall in beside the first, on its beat and at its pace.
    const pools={};
    rec.forEach((r,i)=>{ r.ix=i; r.grp=null; if(r.L>0.5 && r.pose===1 && !r.say && (r.where==='bw'||r.where==='pier'||r.where==='shore'||r.where==='town')) (pools[r.where]=pools[r.where]||[]).push(r); });
    for(const where in pools){ const list=pools[where];
      for(let i=0;i<list.length;i++){ const a=list[i]; if(a.grp || scKid(a) || H(a.ix,1)>share) continue;
        const want=H(a.ix,2)<0.3 ? 3 : 2, m=[a];
        for(let j=i+1;j<list.length && j<i+12 && m.length<want;j++){ const c=list[j]; if(c.grp) continue;
          if(m.length===2 && !scKid(c) && (scKid(m[1]) || H(a.ix,3)<0.65)) continue;   // (a third is mostly a child)
          if(m.length===2 && scKid(c) && scKid(m[1])) continue;
          c.grp=true; m.push(c); }
        if(m.length<2) continue;
        const G=make(m, where, H(a.ix,5)), side=H(a.ix,4)<0.5 ? 1 : -1, sp=Math.min(SC_SPACE[G.bond], where==='town' ? 11 : 99)*(0.96+0.1*H(a.ix,6));
        let adults=0;
        m.forEach((c,k)=>{ if(!k) return; c.x=a.x; c.z=a.z; c.hd=a.hd; c.L=a.L; c.sp=a.sp; c.ph=a.ph; c.y=a.y;
          if(scKid(c)) c.off=G.ad.length>1 ? [6.5+3*H(c.ix,8), side*sp*0.5] : [1.5, side*SC_SPACE.par];        // a child: a step ahead between them, or at the one hand
          else { adults++; c.off=adults===1 ? [-1+2*H(c.ix,8), side*sp] : [-2+2*H(c.ix,8), -side*sp*1.08]; } }); } }
    // Those who stay where they are: two on a bench; two at the rail (one is brought along to stand by the other); those round one umbrella.
    const st=w=>rec.filter(r=>!r.grp && r.where===w && !(r.L>0.5) && !r.say);
    const bench=st('bench');
    for(const a of bench){ if(a.grp) continue; const b=bench.find(q=>q!==a && !q.grp && Math.abs(q.x-a.x)<30 && Math.abs(q.z-a.z)<4); if(b && !(scKid(a) && scKid(b))) make(scKid(a)?[b,a]:[a,b], 'bench', H(a.ix,5)); }
    const rail=st('rail').sort((p,q)=>p.x-q.x);
    for(let i=0;i+1<rail.length;i++){ const a=rail[i], b=rail[i+1]; if(a.grp || b.grp || scKid(a) || H(a.ix,1)>share*0.9 || Math.abs(b.x-a.x)>900 || a.pose!==b.pose) continue;
      const G=make([a,b], 'rail', H(a.ix,5)); b.x=a.x+SC_SPACE[G.bond]*1.05; b.z=a.z+2*H(b.ix,8)-1; a.hd=0.3; b.hd=-0.3; i++; }
    const beach=st('beach');
    for(const a of beach){ if(a.grp || scKid(a)) continue; const m=[a]; for(const q of beach){ if(q!==a && !q.grp && m.length<3 && Math.hypot(q.x-a.x,q.z-a.z)<52 && !(scKid(q) && m.some(scKid))) m.push(q); }
      if(m.length>1){ for(const q of m) q.grp=true; make(m, 'beach', H(a.ix,5)); } }
    for(const r of rec) if(r.grp===true) r.grp=null;
    // Each speaks from the bank of voices of their own nature (the lines of g_scene_lines.js are recorded in those), and
    // their ages suit what they are to each other. Both come from the same number of their own as everything else about
    // them, so that number is drawn again (their place moves by a hair each time, a hand's width at the most) until they do.
    const voiced=r=>mh(r,30)>=0.25, again=r=>{ r.off=[r.off[0], r.off[1]+(r.off[1]<0 ? -0.037 : 0.037)]; };
    const until=(r, ok)=>{ for(let k=0;k<120 && !(voiced(r) && ok());k++) again(r); };
    for(const G of SCN.groups){ const [a,b]=G.ad, young=r=>scOld(r) || scAge(r)<=38;
      until(a, ()=>G.bond!=='sweet' || young(a));
      if(b) until(b, ()=>{ const x=scAge(a), y=scAge(b); return G.bond==='sweet' ? young(b) : G.bond==='kin' ? Math.abs(x-y)>=18 : G.bond==='wed' ? Math.abs(x-y)<=16 || scOld(a) || scOld(b) : true; });
      for(const r of G.ad.slice(2)) until(r, ()=>true); }
  }

  // ---- what there is to say (g_scene_lines.js), read once ----
  // Tags before the bar say when a line fits: the year (27 29 87 nw; old: the two old years; md: the two late ones), the place
  // (bw rail bench beach shore pier town), the hour (am noon pm eve nt; day: before sunset; dark: after), the weather (g_weather.js:
  // clr wnd gry fog rn hot cold), who they are to each other (sw wd pl kn wk; cp: a couple; fm: said to their child), why they are
  // here (y:trip and so on), whose nature would say it (e1 to e9; A the three of the first bank, B the second, C the third),
  // m or f if only a man or a woman would, el or yg if only the elder or the younger of the two would, k if a child says it, up or dn if they are getting on well or badly, n:… what stands
  // near, o:… what the company beside them is like, kd if they have a child with them (nk: if not), +x: saying it makes x so for
  // them for the next five minutes (a plan only if the answer is yes; if it is no, x_no), ?x: only if x is so, !x: only if it is not.
  // A last word may be tagged a:… with the answers it can follow (a:yes, a:joke …), or a:pos, a:mid, a:neg for kind, middling and cold ones.
  const SC_T={era:{'27':1,'29':1,bm:1,'32':1,'87':1,nw:1,old:1,md:1}, place:{bw:1,rail:1,bench:1,beach:1,shore:1,pier:1,town:1,sand:1,boards:1}, hour:{am:1,noon:1,pm:1,eve:1,nt:1,day:1,dark:1},
    wx:{clr:1,wnd:1,gry:1,fog:1,rn:1,hot:1,cold:1,dry:1}, bond:{sw:1,wd:1,pl:1,kn:1,wk:1,cp:1,fm:1,par:1}, sea:{calm:1,roll:1,big:1,wild:1,swell:1,gale:1,srf:1}, mood:{up:1,dn:1}, has:{kd:1,nk:1}};
  const SC_FAM={A:[1,6,8], B:[4,5,9], C:[2,3,7]};
  function scPrep(list, kind){ return list.map(raw=>{ const i=raw.indexOf('|'), tags=i<0 ? [] : raw.slice(0,i).split(','), L={s:i<0 ? raw : raw.slice(i+1), kind, e:[], c:{}, n:0, sets:[], needs:[], nots:[]};
    for(const t of tags){
      if(SC_FAM[t]) L.e.push(...SC_FAM[t]);
      else if(/^e[1-9]$/.test(t)){ L.e.push(+t[1]); L.own=true; }
      else if(t==='m' || t==='f') L.sex=t;
      else if(t==='k') L.kid=true;
      else if(t==='su') L.su=true;   // (only in a summer: 1927 and 1987)
      else if(t==='el' || t==='yg') L.age=t;
      else if(t[0]==='+') L.sets.push(t.slice(1));
      else if(t[0]==='?') L.needs.push(t.slice(1));
      else if(t[0]==='!') L.nots.push(t.slice(1));
      else { const cat=t.startsWith('y:') ? 'why' : t.startsWith('n:') ? 'near' : t.startsWith('o:') ? 'other' : t.startsWith('a:') ? 'after' : t.startsWith('d:') ? 'date' : Object.keys(SC_T).find(c=>SC_T[c][t]);
        if(!cat) throw Error('scene line tag '+t+' in '+raw);
        (L.c[cat]=L.c[cat]||[]).push(cat==='why'||cat==='near'||cat==='other'||cat==='after'||cat==='date' ? t.slice(2) : t); } }
    L.n=Object.keys(L.c).length-(L.c.after ? 1 : 0)+L.needs.length; return L; }); }
  const SC_L=(()=>{ const o={open:[], reply:{}, close:{}, extra:{}};
    for(const k in SC_OPEN) o.open.push(...scPrep(SC_OPEN[k], k));
    for(const k in SC_REPLY) o.reply[k]=scPrep(SC_REPLY[k], k);
    for(const k in SC_CLOSE) o.close[k]=scPrep(SC_CLOSE[k], k);
    for(const k in SC_EXTRA) o.extra[k]=scPrep(SC_EXTRA[k], k);
    return o; })();

  // The conversations of g_threads_lines.js: an opening, its answers, its last words.
  const SC_TH=SC_THREADS.trim().split(/\n\s*\n/).map(b=>{ const T={o:null, r:[], l:[]};
    for(const row of b.split('\n')){ const i=row.indexOf('|'), h=row.slice(0,i).trim(), s=row.slice(i+1).trim();
      if(!T.o){ T.o=scPrep([h+'|'+s],'th')[0]; T.fam=Object.keys(SC_FAM).find(k=>SC_FAM[k].includes(T.o.e[0])); continue; }
      if(h[0]==='>'){ const L=scPrep([T.fam+'|'+s],'th')[0]; L.to=h.slice(1)||null; T.l.push(L); }
      else { const v=h.includes('+') ? 'th_p' : h.includes('-') ? 'th_n' : 'th'; T.r.push(scPrep([h.replace(/[+-]/,'').replace('.',',')+'|'+s], v)[0]); } }
    return T; });
  function scThread(sp, c, pick){ if(sp.length<2) return null; const G=c.G, a=pick(sp), b=pick(sp.filter(r=>r!==a)), ok=[]; let sum=0; const mb=mindOf(b);
    for(const T of SC_TH){ if(G.said.includes(T.o.s)) continue; let w=scFit(T.o, c, a, b); if(!w) continue; const R=T.r.filter(L=>L.e.includes(mb.e) && (!L.sex || (L.sex==='f')===mb.fem)); if(!R.length) continue;
      w*=FRESH.weight(T.o.s); ok.push([T,R,w]); sum+=w; }
    // (when every conversation that fits has been heard within the last five hundred lines or so, none of them: they talk of something else)
    if(!ok.length || ok.every(x=>FRESH.weight(x[0].o.s)<0.02)) return null; let v=Math.random()*sum, k=ok[ok.length-1]; for(const x of ok){ v-=x[2]; if(v<=0){ k=x; break; } }
    const T=k[0], R=scLine(k[1], Object.assign({}, c), b, a); if(!R) return null; const out=[[a,T.o,b],[b,R,a]], fam=Object.keys(SC_FAM).find(f=>SC_FAM[f].includes(mb.e)), own=T.l.filter(L=>L.to===fam), ends=own.length && Math.random()<0.7 ? own : T.l.filter(L=>!L.to);
    const E=Math.random()<0.86 && scLine(ends, c, a, b); if(E) out.push([a,E,b]); return out; }

  // ---- the moment: what is true just now for one company ----
  const _sp={}, _sq={};
  const scHour=()=>{ const h=W.hour; return h>=20.5 || h<5 ? 'nt' : h<11 ? 'am' : h<14 ? 'noon' : h<17.5 ? 'pm' : 'eve'; };
  const scEra=eraTag;
  function scNear(x, z){ const out=[], at=(p,r,tag)=>{ if(p && Math.hypot(p[0]-x,(p.length>2 ? p[2] : p[1])-z)<r) out.push(tag); };
    at(W.wheelAt,900,'wheel'); at(W.carouselAt,500,'ride'); at(W.ballroom,700,'ball'); at(W.hipp,700,'show'); at(W.lighthouse,900,'light');
    if(W.horseRig && !NOW()) at([W.horseRig.tx,0,W.horseRig.tz],900,'horse');
    if(W.planeAt && Math.hypot(W.planeAt[0]-x,W.planeAt[2]-z)<1500) out.push('plane');
    if(W.liner && Math.abs(W.liner.x-x)<2600) out.push('liner');
    if(W.night>0.7 && !wlRM() && W.fwT!=null && WX.rain<0.2 && WX.fog<0.5) out.push('fire');
    hoursNear(x, z, out);   // (the lamps coming on, the shops shutting, a dog, somebody out for a run: g_hours.js)
    if(W.news29 && CRASH()) out.push('news');
    if(W.hall29) at(W.hall29,1100,'hall'); if(W.site27) at(W.site27,900,'site');
    if(NOW() && z<300 && z>-80) out.push('casino');
    return out; }
  function scCtx(G, other){ pplPos(G.m[0],_sp); const hr=scHour(), wx=WX.tags, f=G.flags;
    return {era:scEra(), place:G.where, hour:hr, wx, sea:G.where==='town' ? [] : (SURF.riders.some(r=>r.out && Math.abs(r.x-_sp.x)<1300) ? [...WX.sea,'srf'] : WX.sea), date:CAL.day ? CAL.day[0] : '', bond:G.bond, why:G.why, kid:!!G.kid, mood:G.mood, near:scNear(_sp.x,_sp.z), flags:f, G,
      other:other ? [other.arc==='tiff'||other.arc==='cold' ? 'tiff' : null, other.bond==='sweet' ? 'sw' : null, other.kid ? 'fm' : null, other.ad.some(scOld) ? 'old' : null, other.arc==='close' ? 'close' : null].filter(Boolean) : null}; }
  const SC_ALIAS={old:['27','29','bm','32'], md:['87','nw'], sand:['beach','shore'], boards:['bw','rail','bench','pier'], day:['am','noon','pm'], dark:['eve','nt'], cp:['sw','wd']};
  const SC_BOND={sweet:'sw', wed:'wd', pals:'pl', kin:'kn', work:'wk', par:'par'};
  const scIn=(want, have)=>want.some(t=>{ const a=SC_ALIAS[t]; return Array.isArray(have) ? (a ? a.some(v=>have.includes(v)) : have.includes(t)) : (a ? a.includes(have) : t===have); });
  const scFlag=(flags,f)=>flags[f]!=null && W.t-flags[f]<300;
  // does the line fit the moment and the one who would say it? (0: no; otherwise the more it has to do with the moment the likelier)
  function scFit(L, c, who, to){
    if(L.su && OFFS()) return 0;
    if(L.kid ? !scKid(who) : scKid(who)) return 0;
    if(!L.kid){ const mi=mindOf(who); if(!L.e.includes(mi.e)) return 0; if(L.sex && (L.sex==='f')!==mi.fem) return 0;
      if(L.age && to && !scKid(to)){ const d=scAge(who)-scAge(to); if(L.age==='el' ? d<=0 : d>=0) return 0; } }
    const C=L.c;
    if(C.era && !scIn(C.era,c.era)) return 0;
    if(C.place && !scIn(C.place,c.place)) return 0;
    if(C.hour && !scIn(C.hour,c.hour)) return 0;
    if(C.wx && !scIn(C.wx,c.wx)) return 0;
    if(C.sea && !(c.sea && C.sea.some(t=>c.sea.includes(t)))) return 0;
    if(C.date && !C.date.some(t=>t.endsWith('+') ? c.date>=t.slice(0,-1) : c.date===t)) return 0;
    if(C.bond){ const b=SC_BOND[c.bond]; if(C.bond.includes('fm')){ if(!(to && scKid(to))) return 0; } else if(to && scKid(to)) return 0; else if(!scIn(C.bond,b)) return 0; }
    else if(to && scKid(to) && !L.kid) return 0;   // (what is said to a child is written for a child)
    if(C.why && !C.why.includes(c.why)) return 0;
    if(C.near && !C.near.some(t=>c.near.includes(t))) return 0;
    if(C.other && !(c.other && C.other.some(t=>c.other.includes(t)))) return 0;
    if(C.after && !(c.after && C.after.some(t=>c.after.includes(t)))) return 0;
    if(C.mood && !(C.mood[0]==='up' ? c.mood>0.5 : c.mood<-0.4)) return 0;
    if(C.has && (C.has[0]==='kd')!==!!c.kid) return 0;
    for(const f of L.needs) if(!scFlag(c.flags,f)) return 0;
    for(const f of L.nots) if(scFlag(c.flags,f)) return 0;
    return 1+1.3*L.n+(L.own ? 0.7 : 0); }
  // one line from a pool for this speaker: never what this company has said, seldom what has just been heard anywhere
  function scLine(pool, c, who, to, bias){ if(!pool) return null; const G=c.G; let t=0; const ok=[];
    for(const L of pool){ let w=scFit(L, c, who, to); if(!w || G.said.includes(L.s)) continue;
      w*=FRESH.weight(L.s); if(bias) w*=bias(L); if(w>0){ ok.push([L,w]); t+=w; } }
    if(!ok.length) return null; let v=Math.random()*t; for(const [L,w] of ok){ v-=w; if(v<=0) return L; } return ok[ok.length-1][0]; }

  // ---- natures: what each tends to open with, how each answers, and who has the last word how ----
  const SC_KIND={ 1:{gripe:3,see:2,ask:1,news:2,fret:1,gossip:2,memory:.5}, 2:{sweet:3,ask:2,see:2,fret:1,gossip:2,memory:1}, 3:{brag:4,ask:2,see:1,news:2,sweet:1},
    4:{memory:3,sweet:2,see:2,gripe:1,fret:1}, 5:{see:3,news:3,memory:1,gripe:1,ask:.5}, 6:{fret:4,ask:1,news:2,gripe:1,gossip:1,see:1},
    7:{ask:4,see:2,brag:1,sweet:1,gossip:1}, 8:{brag:2,gripe:2,ask:2,news:2,gossip:1,see:1}, 9:{see:3,memory:2,ask:1,sweet:1,news:1} };
  // the answers there are to each kind of opening, and how much each nature leans to each (1 to 9, left to right)
  const SC_STANCE={
    ask:{yes:[1,4,3,1,1,1,5,2,3], no:[2,0,1,2,3,2,0,2,0], later:[3,1,1,3,2,3,0,1,2]},
    see:{agree:[2,4,1,3,2,2,4,1,4], top:[1,0,4,0,2,0,1,3,0], shrug:[2,0,1,2,2,1,0,2,2]},
    gripe:{soothe:[1,5,1,2,0,2,1,0,3], scold:[4,0,1,1,2,1,0,3,0], joke:[0,1,3,1,2,0,4,3,2]},
    fret:{calm:[1,4,2,2,2,0,2,2,5], dismiss:[2,0,3,1,3,0,3,4,1], join:[2,1,0,3,0,5,0,0,0]},
    brag:{admire:[1,4,1,2,0,2,4,0,3], doubt:[4,0,3,2,4,3,1,4,1]},
    sweet:{warm:[1,5,3,4,1,3,4,1,4], shy:[3,0,0,2,3,2,0,1,1], tease:[1,0,2,0,1,0,2,4,1]},
    news:{nod:[2,3,2,2,1,3,3,2,3], skeptic:[3,0,2,2,4,2,0,3,0], shrug:[1,1,1,2,1,0,2,1,3]},
    gossip:{relish:[1,3,3,2,1,2,5,2,1], hush:[4,2,0,1,2,2,0,1,2], shrug:[0,0,1,2,2,0,0,2,3]},
    memory:{fond:[2,5,2,5,1,3,3,1,4], dry:[2,0,2,0,4,1,1,4,1]} };
  // how an answer leaves things between them, and what it sounds and looks like (the gesture's name, and how strongly it is felt)
  const SC_VAL={yes:.5, no:-.5, later:-.1, agree:.3, top:-.25, shrug:-.15, soothe:.6, scold:-.7, joke:.15, calm:.5, dismiss:-.5, join:.1, admire:.6, doubt:-.5, warm:.8, shy:.2, tease:.05, nod:.3, skeptic:-.5, relish:.3, hush:-.3, fond:.6, dry:-.3,
    th:0, th_p:.45, th_n:-.4,
    glad:.4, huff:-.6, press:-.2, yield:.3, wry:.1};
  const SC_CUE={th:['shrug',.45], th_p:['closer',.55], th_n:['scold',.45], ask:['call',.4], see:['stare',.6], gripe:['scold',.5], fret:['guard',.7], brag:['shrug',.7], sweet:['closer',.8], news:['stare',.4], gossip:['call',.5], memory:['closer',.5],
    yes:['clap',.6], no:['shrug',.5], later:['shrug',.3], agree:['closer',.4], top:['shrug',.7], shrug:['shrug',.4], soothe:['closer',.7], scold:['scold',.75], joke:['clap',.4], calm:['closer',.5], dismiss:['shrug',.5],
    join:['guard',.6], admire:['clap',.6], doubt:['shrug',.6], warm:['closer',.85], shy:['back',.3], tease:['clap',.4], nod:['stare',.3], skeptic:['shrug',.5], relish:['call',.6], hush:['scold',.4], fond:['closer',.6], dry:['shrug',.4],
    glad:['clap',.5], huff:['scold',.7], press:['call',.6], yield:['shrug',.3], wry:['shrug',.4], tiff_a:['scold',1], tiff_b:['scold',.9], mend_a:['closer',.8], mend_b:['closer',.7], spot:['stare',.6],
    hail:['call',.5], hail_r:['call',.4], thanks:['clap',.3], greet:['call',.3], retort:['scold',.7], caught:['back',.6], kid_ask:['clap',.6], kid_no:['scold',.4], kid_yes:['clap',.7]};
  // after a kind answer, a cold one or one in between, the last word each nature tends to have
  const SC_LAST={ pos:{glad:[2,4,3,3,2,3,4,2,4], wry:[1,0,1,1,2,0,1,2,1]},
    neg:{huff:[4,1,2,3,1,2,1,4,0], press:[1,2,3,0,1,1,4,2,0], yield:[1,3,0,2,2,3,1,0,4], wry:[1,0,1,1,3,0,1,1,2]},
    mid:{wry:[2,1,2,2,3,1,2,3,2], press:[1,1,3,0,0,1,4,2,0], glad:[0,2,1,1,0,1,2,0,2], yield:[1,1,0,1,1,2,0,0,2]} };
  const scWeigh=(table, e, tilt)=>{ const w={}; for(const k in table) w[k]=table[k][e-1]*(tilt ? tilt(k) : 1); return w; };

  // ---- one piece of talk, put together for one company ----
  function scSpeakers(G){ return G.ad.filter(r=>r.gA); }
  function scCompose(G, near){
    const sp=scSpeakers(G); if(!sp.length) return null;
    if(G.chem==null){ G.chem=1; if(G.ad.length>1){ const x=mindOf(G.ad[0]).e, y=mindOf(G.ad[1]).e; G.base=clamp(SC_CHEM[x][y]+SC_CHEM[y][x], -0.8, 0.7); G.mood=G.base; } }
    const talk=r=>{ const m=mindOf(r); return [0,1,1.1,1.3,.7,.5,.9,1.4,1.1,.6][m.e]*(m.lt[0]==='E' ? 1.3 : .8)*(G.last===r ? .45 : 1); };
    const pick=list=>{ let t=0; for(const r of list) t+=talk(r); let v=Math.random()*t; for(const r of list){ v-=talk(r); if(v<=0) return r; } return list[0]; };
    const c=scCtx(G, near), script=[], beat=(q, L, to, grp)=>{ script.push({q, s:L.s, kind:L.kind, to, grp:grp||G, sets:L.sets}); return L; };
    // falling out, and making it up
    if(G.arc==='tiff' && sp.length>1){ const a=[...sp].sort((p,q)=>[0,3,0,2,3,1,1,1,4,0][mindOf(q).e]-[0,3,0,2,3,1,1,1,4,0][mindOf(p).e])[0], b=sp.find(r=>r!==a);
      const L1=scLine(SC_L.extra.tiff_a, c, a, b), L2=L1 && scLine(SC_L.extra.tiff_b, c, b, a); if(!L1) return null;
      beat(a,L1,b); if(L2) beat(b,L2,a); script.arc='tiff'; return script; }
    if(G.arc==='mend' && sp.length>1){ const a=[...sp].sort((p,q)=>[0,1,4,1,1,1,3,3,0,4][mindOf(q).e]-[0,1,4,1,1,1,3,3,0,4][mindOf(p).e])[0], b=sp.find(r=>r!==a);
      const L1=scLine(SC_L.extra.mend_a, c, a, b), L2=L1 && scLine(SC_L.extra.mend_b, c, b, a); if(!L1) return null;
      beat(a,L1,b); if(L2) beat(b,L2,a); script.arc='mend'; return script; }
    // a child wants something
    if(G.kid && G.kid.gA && Math.random()<(sp.length>1 ? 0.22 : 0.4)){ const p=pick(sp), L1=scLine(SC_L.extra.kid_ask, c, G.kid, p);
      if(L1){ beat(G.kid,L1,p); const st=scPickW(scWeigh(SC_STANCE.ask, mindOf(p).e), Math.random()), L2=scLine(SC_L.reply[st], c, p, G.kid);
        if(L2){ beat(p,L2,G.kid); const L3=scLine(SC_L.extra[st==='yes' ? 'kid_yes' : 'kid_no'], c, G.kid, p); if(L3 && Math.random()<0.7) beat(G.kid,L3,p); }
        return script; } }
    { const tw=townScene(G, sp, c); if(tw) return tw; }   // (something heard today, passed on, asked after or put right; or the talk of the year: g_town)
    // (a conversation about one thing, from first word to last: the most of what is said)
    if(Math.random()<0.7){ const L=scThread(sp, c, pick); if(L){ for(const [q,l,to] of L) beat(q,l,to); return script; } }
    const a=pick(sp), ma=mindOf(a), others=sp.filter(r=>r!==a), b=G.kid && G.kid.gA && (!others.length || Math.random()<0.18) ? G.kid : others.length ? pick(others) : null, mb=b && !scKid(b) ? mindOf(b) : null;
    if(!b) return null;
    // the opening: by their nature, and by what the moment offers
    const K=SC_KIND[ma.e], lt=ma.lt, kw=k=>(K[k]||0.25)*(k==='sweet' ? 1+0.5*G.mood : k==='gripe' ? 1-0.3*G.mood : 1)*(k==='see' && lt[1]==='S' ? 1.3 : 1)*((k==='memory'||k==='news') && lt[1]==='N' ? 1.3 : 1)*
      ((k==='fret'||k==='gripe') && lt[3]==='J' ? 1.2 : 1)*(k==='ask' && lt[3]==='P' ? 1.25 : 1);
    const L1=scLine(SC_L.open, c, a, b, L=>kw(L.kind)); if(!L1) return null;
    beat(a,L1,b);
    if(scKid(b) || !SC_STANCE[L1.kind]){ const L2=scKid(b) && (scLine(SC_L.extra['kr_'+L1.kind], c, b, a) || scLine(SC_L.extra.kid_r, c, b, a)); if(L2 && Math.random()<0.7) beat(b,L2,a); return script; }
    // the answer: by the other's nature, and by how they are getting on
    const tilt=k=>Math.max(0.15, 1+0.55*G.mood*Math.sign(SC_VAL[k]))*(mb.lt[2]==='F' ? (SC_VAL[k]>0 ? 1.25 : .8) : (SC_VAL[k]>0 ? .85 : 1.2));
    const W1=scWeigh(SC_STANCE[L1.kind], mb.e, tilt); let st=null, L2=null;
    for(let k=0;k<4 && !L2;k++){ st=scPickW(W1, Math.random()); if(!st) break; L2=scLine(SC_L.reply[st], c, b, a); if(!L2) delete W1[st]; }
    if(!L2) return script;
    beat(b,L2,a);
    if(L1.kind==='ask' && L1.sets.length){ script[0].sets=[]; script[1].sets=st==='yes' ? L1.sets : st==='no' ? L1.sets.map(f=>f+'_no') : []; }
    // the last word
    if(st!=='join' && Math.random()<0.72){ const v=SC_VAL[st], cls=v>0.25 ? 'pos' : v<-0.25 ? 'neg' : 'mid', W2=scWeigh(SC_LAST[cls], ma.e, k=>k==='glad' && cls==='mid' && st!=='shy' ? 0 : 1), cl=scPickW(W2, Math.random()), L3=cl && scLine(SC_L.close[cl], (c.after=[st, cls, L1.kind], c), a, b);
      if(L3) beat(a,L3,b); }
    return script; }
  // Someone from the company beside them is drawn in: gossip that is overheard gets an answer; a stranger is asked the way or the time.
  function scAcross(G, N, script){ if(!N || N.live || !script.length) return;
    const first=script[0], c=scCtx(N, G), nb=scSpeakers(N); if(!nb.length) return;
    if(first.kind==='gossip'){ const hot=nb.find(r=>[8,1,3,6].includes(mindOf(r).e)); if(!hot || Math.random()>0.5) return;
      const L=scLine(SC_L.extra.retort, c, hot, first.q); if(!L) return;
      script.push({q:hot, s:L.s, kind:'retort', to:first.q, grp:N});
      const L2=scLine(SC_L.extra.caught, scCtx(G, N), first.q, hot); if(L2) script.push({q:first.q, s:L2.s, kind:'caught', to:hot, grp:G});
      script.across=N; } }
  function scHail(G, N){ const a=scSpeakers(G)[0], nb=scSpeakers(N); if(!a || !nb.length) return null;
    const b=nb[Math.floor(Math.random()*nb.length)], c=scCtx(G, N), script=[], both=G.still && N.still;
    const L1=scLine(SC_L.extra[both ? 'hail' : 'greet'], c, a, b); if(!L1) return null;
    script.push({q:a, s:L1.s, kind:L1.kind, to:b, grp:G});
    const L2=scLine(SC_L.extra[both ? 'hail_r' : 'greet'], scCtx(N, G), b, a); if(L2) script.push({q:b, s:L2.s, kind:L2.kind, to:a, grp:N});
    if(both && L2){ const L3=scLine(SC_L.extra.thanks, c, a, b); if(L3) script.push({q:a, s:L3.s, kind:'thanks', to:b, grp:G}); }
    script.across=N; return script; }

  // ---- the body: a gesture toward whoever is spoken to; and company that stops, stops together ----
  // (until: the moment a stop they are all making together ends; a gesture made within it ends with it, so nobody walks on alone.
  //  One who is sitting only half turns: a shrug or a look.)
  function scAct(q, name, dur, ax, az, toBird, until){ if(q.pose===2 || q.pose===7) name=name==='shrug' ? 'shrug' : 'stare';
    const A=ACTS[name]; if(!A || !A.id || !q.gA || q.pose===4 || q.pose===6 || q.wk && !walkHold(q)) return false;
    const o=q.act, now=W.t; if(o && (now<o.t1 && !o.scene || o.sp>0 && o.id<16.5 && now<actHome(o))) return false;   // (not while they are away from their place)
    if((until!=null ? until : now+dur)<=now+0.05) return false; const {dl,st}=actBegin(q), t1=Math.max(until!=null ? until : now+dur, now+st+0.15);
    q.act={id:A.id, t0:now, t1, dl, st, tr:0, ax, az, sp:toBird ? -0.75 : -1, free:t1+0.3, scene:true}; mindPut(q); return true; }
  const scHeld=r=>actHeld(r.act);
  const scBusy=r=>!!(r.act && W.t<actHome(r.act));
  // (g_mind.js calls this when one of a company does something about the bird: the others will have to wait for them)
  function sceneHeld(q){ const G=q.grp; if(!G || G.still) return; if(!SCN.sync.includes(G)) SCN.sync.push(G); if(G.live) G.live.stop=true; }
  // (each stops on their own foot, so one waits a little longer than the other: whoever is ahead for it walks a shade slower till they
  //  are abreast again. Only one who is far ahead stops and looks round)
  function scSync(dt){ const S=SCN;
    for(let i=S.sync.length-1;i>=0;i--){ const G=S.sync[i]; if(G.m.some(scBusy)) continue;
      let most=0; for(const r of G.m) most=Math.max(most, scHeld(r));
      let even=true;
      for(const r of G.m){ const lag=most-scHeld(r); if(lag>0.01 && lag<1.3){ even=false; if(!r.act) r.act={id:0,t0:W.t,t1:W.t,dl:0,ax:0,az:0,sp:0,free:0}; r.act.dl+=Math.min(lag,0.3*Math.min(dt||0,0.05)); mindPut(r); } else if(lag>=1.3){ even=false; const o=G.m.find(x=>x!==r && most-scHeld(x)<=0.06)||G.m[0]; pplPos(o,_sq); scAct(r, 'stare', lag, _sq.x, _sq.z); } }
      if(even) S.sync.splice(i,1); } }
  // how near they keep: eased to where it should be, and handed to the picture only while it moves
  function scSpace(G){ const want=G.arc==='cold'||G.arc==='tiff' ? 1.75 : G.arc==='close' ? 0.88 : 1; if(G.wide===want && !G.moving) return; G.want=want; if(!G.moving){ G.moving=true; SCN.move.push(G); } }
  function scMove(dt){ const S=SCN;
    for(let i=S.move.length-1;i>=0;i--){ const G=S.move[i], d=G.want-G.wide, step=Math.sign(d)*Math.min(Math.abs(d), dt*0.28); G.wide+=step;
      for(let k=1;k<G.m.length;k++){ const r=G.m[k]; if((scKid(r) && G.ad.length>1) || G.still) continue;   // (those who stand do not slide nearer or farther)
        r.dv=[-9*(G.wide-1), r.off[1]*(G.wide-1)]; pplOffPut(r); }
      if(Math.abs(G.want-G.wide)<1e-3){ G.wide=G.want; G.moving=false; S.move.splice(i,1); } } }

  // ---- saying it ----
  const scPos=q=>{ const rec={}; return ()=>{ pplPos(q,rec); return [rec.x, rec.y+52*q.sc, rec.z]; }; };
  const scDist=q=>{ pplPos(q,_sq); const E=acEar; return Math.hypot(_sq.x-E.x, _sq.y+34-E.y, _sq.z-E.z); };
  const scBank=q=>acCasting.voices[acCasting.actor(q,mindOf(q)).preset][0];
  function scBird(q, reach){ pplPos(q,_sq); for(const B of W.birds){ if(!B || !B.r) continue; const d=Math.hypot(B.r.x-_sq.x, B.r.z-_sq.z), up=B.r.y-_sq.y;
      if(B.mode!=='air' ? d<reach && up<70 : d<reach*0.6 && up<60) return B; } return null; }
  function scSay(sc){ const b=sc.script[sc.i], q=b.q, d=scDist(q), cue=SC_CUE[b.kind]||['none',.4], S=SCN;
    sc.d=d; sc.b=sc.v=null; sc.t0=W.t; sc.read=1.0+0.052*b.s.length; sc.gap=0.22+0.4*Math.random();
    const G=b.grp; G.last=q; if(!G.said.includes(b.s)) G.said.push(b.s); if(G.said.length>60) G.said.shift();
    FRESH.said(b.s);
    for(const f of b.sets||[]) G.flags[f]=W.t;
    // the gesture, toward whoever it is said to (those who are walking keep walking, unless this is a thing they have stopped for)
    if((G.still || sc.stopped) && b.to){ const len=clamp(sc.read,1.6,4.2), g=cue[0]==='back'||cue[0]==='none' ? 'shrug' : cue[0];
      pplPos(q,_sq); const qx=_sq.x, qz=_sq.z; pplPos(b.to,_sp);
      scAct(q, g, len, _sp.x, _sp.z, false, sc.stopped ? sc.until : null);
      for(const r of new Set([b.to, ...(sc.stopped ? G.m : [])])) if(r!==q) scAct(r, 'stare', len, qx, qz, false, sc.stopped ? sc.until : null); }
    const kid=scKid(q), voiced=!kid && acSpeech.mode===0 && W.au && !W.mute && acSpeech.has(scBank(q), b.s);
    let via='text';
    // the nearest talk to the ear is given the full voice (lips, hands, the words to read); the rest comes by the air
    const lead=!S.live.some(o=>o!==sc && o.d<d-1);
    if(d<255 && lead && !acSpeech.busy){ sc.b=sayAt(scPos(q), b.s, sc.read+1.2, d<175 ? 'ppl' : 'mut', 'sc:'+q.speakerId, q, {act:cue[0]==='none' ? null : cue[0], intensity:cue[1]});
      if(sc.b && acSpeech.owns(sc.b)) via='voice'; }
    if(via==='text' && voiced){ sc.v=acAir.say(q, b.s, cue[0]==='none' ? null : cue[0], cue[1]); if(sc.v) via='air'; }
    if(!sc.b && d<215 && (via==='air' || kid || !voiced)) sc.b=sayAt(scPos(q), b.s, sc.read+0.6, d<160 && via!=='text' ? 'ppl' : 'mut', 'sc:'+q.speakerId, q, {silent:true});
    sc.via=via; S.stat.lines++; S.stat[via==='voice' ? 'voiced' : via]++;
    S.log.push({t:+W.t.toFixed(2), g:G.id, bond:G.bond, why:G.why, arc:G.arc, who:q.speakerId, e:kid ? 0 : mindOf(q).e, fem:scFem(q), kid, kind:b.kind, s:b.s, via, d:Math.round(d)}); if(S.log.length>80) S.log.shift(); }
  function scEnd(sc, broke){ const S=SCN, G=sc.G, i=S.live.indexOf(sc); if(i>=0) S.live.splice(i,1);
    for(const g of new Set(sc.script.map(b=>b.grp))) g.live=null; if(sc.script.across) sc.script.across.live=null;
    const mi=G.ad.map(mindOf), talky=mi.some(m=>m.lt[0]==='E') ? 1 : 1.5;
    G.next=W.t+(broke ? R1(9,16) : R1(11,30)*talky); if(sc.script.across) sc.script.across.next=W.t+R1(14,30);
    if(broke){ S.stat.broke++; return; }
    S.stat.scenes++; G.n++;
    // how it went moves how they are getting on, and that moves the story on
    let dm=0; for(const b of sc.script.slice(0,sc.i)) dm+=(SC_VAL[b.kind]||0)*(b.grp===G ? 0.55 : 0);
    if(sc.script.arc==='tiff'){ G.arc='cold'; G.arcT=W.t+R1(22,44); G.next=G.arcT; G.mood=-1.2; S.stat.tiffs++; if(!S.arcs.includes(G)) S.arcs.push(G); }
    else if(sc.script.arc==='mend'){ G.arc='easy'; G.mood=0.5; G.flags.made=W.t; S.stat.mends++; }
    else { G.mood=clamp((G.mood+dm)*0.9+0.1*G.base, -2, 2);
      if(G.ad.length>1 && G.bond!=='work' && G.mood<-1.05){ G.arc='tiff'; G.next=W.t+R1(3,7); G.arcT=W.t+24; if(!S.arcs.includes(G)) S.arcs.push(G); }
      else if(G.mood>1.15 && (G.bond==='sweet'||G.bond==='wed')) G.arc='close';
      else if(G.arc==='close' && G.mood<0.6) G.arc='easy'; }
    scSpace(G); }
  // one frame of one piece of talk: false when it is over
  function scRun(sc, dt){ const S=SCN, b=sc.script[sc.i];
    if(sc.wait>0){ sc.wait-=dt; if(sc.wait>0) return; }
    if(!sc.said){
      // a bird on the ground close by is noticed: they break off (and one who minds such things may say so)
      const bird=scBird(b.q, 92);
      if(bird || sc.stop || sc.G.m.some(r=>r.act && !r.act.scene && W.t<r.act.t1)){ if(bird && !sc.stop && sc.i>0 && Math.random()<[0,.5,.2,.2,.3,.3,.7,.2,.5,.1][mindOf(b.q).e||9]){ const L=scLine(SC_L.extra.spot, scCtx(sc.G), b.q, null);
          if(L){ scAct(b.q, 'stare', 2.4, bird.r.x, bird.r.z, true); sayAt(scPos(b.q), L.s, 3, 'ppl', 'sc:'+b.q.speakerId, b.q, {act:'stare', intensity:.6}); S.stat.spotted++; S.log.push({t:+W.t.toFixed(2), g:sc.G.id, who:b.q.speakerId, kind:'spot', s:L.s, via:'voice', d:Math.round(scDist(b.q))}); } }
        scEnd(sc, true); return; }
      if(scDist(b.q)>640){ scEnd(sc, true); return; }
      scSay(sc); sc.said=true; return; }
    // is the line over?
    const el=W.t-sc.t0, over=sc.via==='voice' ? (el>0.5 && !acSpeech.owns(sc.b)) || el>9 : sc.via==='air' ? sc.v.gone || el>9 : el>sc.read;
    if(!over) return;
    sc.i++; sc.said=false; sc.wait=sc.gap+(sc.via==='text' ? 0 : 0.1);
    if(sc.i>=sc.script.length) scEnd(sc, false); }

  // ---- who talks next ----
  // A falling-out runs its course whether or not anyone is listening. Unheard, the quarrel blows over, and the making-up
  // happens without a word: nobody is left walking apart for good because the ear moved on.
  function scArcs(){ const S=SCN;
    for(let i=S.arcs.length-1;i>=0;i--){ const G=S.arcs[i];
      if(G.arc==='cold'){ if(W.t>G.arcT){ G.arc='mend'; G.arcT=W.t+16; G.next=W.t; } }
      else if(G.arc==='tiff' || G.arc==='mend'){ if(!G.live && W.t>G.arcT){ G.mood=G.arc==='mend' ? 0.3 : -0.5; G.arc='easy'; scSpace(G); S.arcs.splice(i,1); } }
      else S.arcs.splice(i,1); } }
  const _sg=new Set();
  function sceneTick(dt){ const S=SCN;
    for(const sc of [...S.live]) scRun(sc, dt);
    if(S.move.length) scMove(dt);
    if(S.sync.length) scSync(dt);
    S.t-=dt; if(S.t>0) return; S.t=0.3;
    if(S.arcs.length) scArcs();
    if(!W.on || W.cover || IN.room || IN.ph || GATE.ph || storyTalk() || !S.groups.length || !acEar.ok) return;
    const E=acEar, cand=[]; _sg.clear();
    for(const [ox,oz] of [[0,0],[280,0],[-280,0],[0,280],[0,-280]]) for(const q of attention.around(E.x+ox,E.z+oz)){ const G=q.grp; if(!G || _sg.has(G)) continue; _sg.add(G);
      const d=scDist(G.m[0]); if(d>560) continue; G.d=d;
      if(G.live || W.t<G.next || !G.m[0].gA || G.m[0].away || G.m.some(scBusy) || scBird(G.m[0], 92)) continue;
      cand.push(G); }
    if(!cand.length || S.live.length>=3) return;
    cand.sort((p,q)=>p.d-q.d);
    // the company nearest the ear talks first; the others take their turn by nearness and chance (a quarrel under way is not left hanging)
    const near=cand[0].d<255 && !S.live.some(o=>o.d<255) ? cand[0] : null;
    let G=near;
    // (where words are clear, one company at a time: two conversations on top of each other are no conversation at all)
    const clear=S.live.some(o=>o.d<255);
    if(!G){ if(Math.random()>0.5) return; let t=0; for(const g of cand) t+=(g.w=clear && g.d<255 ? 0 : Math.pow(airGain(g.d),1.5)*(g.arc==='tiff'||g.arc==='mend' ? 6 : 1)); if(t<=0) return; let v=Math.random()*t; for(const g of cand){ v-=g.w; if(v<=0){ G=g; break; } } if(!G) G=cand[0]; }
    // the company beside them, if there is one near enough to be spoken of or to
    let N=null, nd=150; pplPos(G.m[0],_sp); const gx=_sp.x, gz=_sp.z;
    for(const g of _sg){ if(g===G || g.live) continue; pplPos(g.m[0],_sq); const dd=Math.hypot(_sq.x-gx,_sq.z-gz); if(dd<nd){ nd=dd; N=g; } }
    let script=null;
    if(N && nd<70 && W.t>=N.next && G.arc!=='tiff' && G.arc!=='mend' && Math.random()<0.14) script=scHail(G, N);
    if(!script){ script=scCompose(G, N && nd<150 ? N : null); if(script && N && nd<95) scAcross(G, N, script); }
    if(!script || !script.length){ G.next=W.t+R1(6,12); if(G.said.length>6) G.said.splice(0, G.said.length>>1); return; }
    const sc={G, script, i:0, wait:0.15+0.3*Math.random(), said:false, d:G.d, stopped:false};
    // (the company spoken across to holds the scene itself, not just 'true': a bird can interrupt either company, and sceneHeld
    //  stops the scene through it. Holding 'true' threw there, on the live page: you cannot set .stop on true)
    if(script.across){ S.stat.across++; script.across.live=sc; }
    // those who are walking stop for a falling-out and for making it up
    const stop=!G.still && !!script.arc;
    if(stop){ let dur=0.6; for(const b of script) dur+=1.5+0.052*b.s.length; dur=Math.min(dur, 11); G.stopT=W.t; sc.stopped=true; sc.until=W.t+dur;
      const [a,b2]=[script[0].q, script[0].to]; pplPos(a,_sp); const ax=_sp.x, az=_sp.z; if(b2) pplPos(b2,_sq);
      for(const r of G.m){ const tx=r===a && b2 ? _sq.x : ax, tz=r===a && b2 ? _sq.z : az; scAct(r, 'stare', dur, tx, tz); } }
    G.live=sc; S.live.push(sc);
    // their recordings are sent for now, so each line is ready when its turn comes
    if(acSpeech.mode===0 && W.au && !W.mute) for(const b of script) if(!scKid(b.q)){ const bank=scBank(b.q); if(acSpeech.has(bank,b.s)) acSpeech.clip(bank,b.s,b.q).catch(()=>{}); } }
  const acScene={ get busy(){ return SCN.live.length>0; },
    get status(){ const S=SCN, by={}; for(const G of S.groups) by[G.bond]=(by[G.bond]||0)+1; return {companies:S.groups.length, inCompany:S.groups.reduce((n,G)=>n+G.m.length,0), by, talking:S.live.length, ...S.stat}; },
    get log(){ return SCN.log; } };
