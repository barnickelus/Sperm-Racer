  // ---------- THE ALMANAC: real days ----------
  // Each year keeps a calendar of days that were (g_almanacdata.js, from the records of the government's station, airport and
  // buoys: make_almanac.py says what was measured and what had to be worked out). A day here follows a day there: its warmth
  // and rain, its sky by the hour, and the surf. So the birds can be on the sand for the 24th of August 1927, when a great
  // hurricane went by out at sea, or on the boards on the 19th of October 1987, a fair Monday on which the market fell by more
  // than a fifth.
  // Days pass only in the year the birds are in; the others wait where they were left (kept in the browser).
  const CAL={ era:null, i:0, h:null, shown:-1, now:{F:72,kt:7,ft:2.5,T:7,water:72,sky:'c'} };
  const CAL_GALE={'1927':['08-22','08-26'], '1929':['10-02','10-03']};   // (while a hurricane is about: HURDAT2, AL011927; and in 1929 what was left of AL021929 going by)
  const CAL_SKY={c:'clear', p:'partly', b:'breezy', o:'overcast', f:'fog', r:'rain', s:'storm', h:'heat', w:'snow'};
  const calB=(s,i)=>parseInt(s[i],36);
  function calSaved(){ try{ return JSON.parse(localStorage.getItem('acw_days')||'{}')||{}; }catch(_){ return {}; } }
  function calSave(){ const d=calSaved(); d[CAL.era]=CAL.day[0]; try{ localStorage.setItem('acw_days', JSON.stringify(d)); }catch(_){} }
  const calDay=()=>CAL.day;
  function calSet(i){ const A=ALMANAC[CAL.era]; CAL.i=((i%A.days.length)+A.days.length)%A.days.length; CAL.day=A.days[CAL.i]; }
  function calEnter(fresh){ const A=ALMANAC[W.era]||ALMANAC['1927'], was=calSaved()[W.era]; CAL.era=W.era; CAL.h=null; CAL.shown=-1;
    const i=was ? A.days.findIndex(d=>d[0]===was) : -1; calSet(i>=0 && !fresh ? i : A.first); if(fresh) calSave(); }
  // (1929 and 1987 run from summer into fall: from the first of October the season is over, and the town is built that way)
  const calFall=()=>(W.era==='1929' || W.era==='1987') && !!CAL.day && CAL.day[0]>='10-01';
  // the years the two of them walk into on one given day, and live forward from: the top of the market, its bottom, and the top again
  const CAL_FRESH=new Set(['1929','1932','1987']);
  // the next day; when the days of a year run out they begin again (1929's from the third of September: another try at it)
  function calNext(){ const last=CAL.i>=ALMANAC[CAL.era].days.length-1; if(last && typeof mkYearEnd==='function') mkYearEnd(); calSet(CAL.i+1); return last; }
  // the turn of the season: a card over the picture while the same town is built again without its summer (or with it), and everybody where they were
  const CAL_COME={'1929':14, '1932':13, '1987':13.5};   // (the hour they come out: an hour or so before the day's close)
  const TURN={on:false};
  function seasonTurn(){ if(TURN.on || !W.built) return; TURN.on=true; const g=gateEl(), fall=calFall(), D=calDate(); g.querySelector('b').textContent=CAL_MON[D.m-1]; g.querySelector('small').textContent=fall ? 'The season’s over. They’re taking in the umbrellas.' : 'It’s summer again. Don’t ask.'; g.classList.remove('trip'); g.classList.add('on');
    setTimeout(()=>{ if(!W.on){ TURN.on=false; return; } try{ const P=W.birds.map(b=>[b.r.x,b.r.z,b.r.head]), h=W.hour, fl=W.flown, shown=CAL.shown; eraBuild(W.era); W.hour=h; W.flown=fl; CAL.h=h; CAL.shown=shown; W.birds.forEach((b,i)=>{ if(P[i]) birdPlace(b,P[i][0],P[i][1],P[i][2]); }); W.cam.init=false; W.last=performance.now()/1000; }
      finally{ setTimeout(()=>{ TURN.on=false; g.classList.remove('on'); hudClock(); }, 700); } }, 480); }
  const CAL_DOW=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], CAL_MON=['January','February','March','April','May','June','July','August','September','October','November','December'];
  function calDate(){ const [m,d]=CAL.day[0].split('-').map(Number), y=ALMANAC[CAL.era].year; return {y, m, d, dow:new Date(Date.UTC(y,m-1,d)).getUTCDay()}; }
  function calName(short){ const D=calDate(); return short ? CAL_MON[D.m-1].slice(0,3)+' '+D.d : CAL_DOW[D.dow]+', '+CAL_MON[D.m-1]+' '+D.d+(roadFound(CAL.era) ? ', '+D.y : ''); }
  const surfWord=ft=>ft<1.5 ? 'flat' : ft<3 ? 'small surf' : ft<4.75 ? 'good surf' : ft<7.5 ? 'heavy surf' : 'storm surf';
  const surfFt=ft=>ft<1 ? 'ankle high' : Math.round(ft)+' ft';
  // what it is like at this hour of this day
  function calAt(h){ const D=CAL.day, A0=ALMANAC[CAL.era], N=CAL.now, i=Math.floor(h)%24, j=(i+1)%24, f=h-Math.floor(h);
    N.sky=D[1][i]; N.kt=lerp(calB(D[2],i), calB(D[2],j), f); N.F=A0.base+2*lerp(calB(D[3],i), calB(D[3],j), f);
    // (the surf is kept for each three hours, and runs on into the next day's)
    const q=h/3-0.5, a=Math.floor(q), g=q-a, A=ALMANAC[CAL.era].days, at=(k,c)=>{ const E=k<0 ? A[Math.max(0,CAL.i-1)] : k>7 ? A[Math.min(A.length-1,CAL.i+1)] : D; return calB(E[c],(k+8)%8); };
    N.ft=0.5*lerp(at(a,4), at(a+1,4), g); N.T=lerp(at(a,5), at(a+1,5), g); N.water=D[6]; N.lie=D[10]||0;
    const G=CAL_GALE[CAL.era]; N.gale=!!G && D[0]>=G[0] && D[0]<=G[1]; return N; }
  // the card at the start of a day: what the record says of it
  function calCard(){ const D=CAL.day, F=ERA_F(D); return ['★ '+calName(), F]; }
  function ERA_F(D){ let hi=0; for(let k=0;k<8;k++) hi=Math.max(hi, calB(D[4],k)/2); const G=CAL_GALE[CAL.era], gale=G && D[0]>=G[0] && D[0]<=G[1];
    return 'High '+D[7]+'°, low '+D[8]+'°'+(D[9]>=0.01 ? ', '+D[9].toFixed(2)+(D[1].includes('w') ? ' inches of water, some of it snow' : ' inches of rain') : ', dry')+(D[10]>=1 ? ', '+Math.round(D[10])+(Math.round(D[10])===1 ? ' inch' : ' inches')+' of snow on the ground' : '')+'. The sea '+D[6]+'°, '+surfWord(hi)+(hi>=1 ? ' to '+Math.round(hi)+' feet' : '')+'.'+(gale ? (CAL.era==='1929' ? ' The last of a hurricane is blowing by.' : ' A hurricane is out at sea.') : ''); }
  function calTick(){ if(CAL.era!==W.era) calEnter(); const h=W.hour;
    if(CAL.h!=null && h<CAL.h-12){ calNext(); calSave(); }
    if(calFall()!==!!W.fall && !TURN.on && W.on && W.built && !W.cover && !GATE.ph && !IN.room && !IN.ph && me() && me().mode==='ground' && !(W.don && W.don.talk) && !storyTalk()) seasonTurn();
    if(CAL.h!=null && CAL.shown!==CAL.i && h>=6 && h<12 && W.on && !W.cover && !IN.room && !IN.ph && !GATE.ph && !(W.don && W.don.talk)){ CAL.shown=CAL.i; if(CAL.h<6.5) toast(...calCard()); }
    if(CAL.h==null && h>=6) CAL.shown=CAL.i;
    CAL.h=h; return calAt(h); }
