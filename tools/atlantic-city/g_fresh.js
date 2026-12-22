  // ---------- NOTHING SAID TWICE UNTIL IT HAS TO BE ----------
  // One memory for all the talk in the game: which lines have been heard, and how long ago, counted in lines and not in
  // minutes. It is kept from visit to visit (a few letters to a line, never the words). Whoever picks a line, for the birds, the
  // people going by, those in company or the story's cast, asks it first: a line never heard comes before any heard already, and
  // when all of them have been, the one longest ago comes back first.
  const FRESH=(()=>{ const KEY='acw_said', MAX=2600; let m=null, n=0, dirty=false, at=0;
    const hash=s=>{ let h=2166136261; s=String(s); for(let i=0;i<s.length;i++) h=Math.imul(h^s.charCodeAt(i), 16777619); return (h>>>0).toString(36); };
    const load=()=>{ if(m) return m; m=new Map(); try{ for(const h of (localStorage.getItem(KEY)||'').split(' ')) if(h) m.set(h, ++n); }catch(_){} return m; };
    const keep=()=>{ if(!dirty) return; dirty=false; try{ localStorage.setItem(KEY, [...m.keys()].join(' ')); }catch(_){} };
    const age=s=>{ const v=load().get(hash(s)); return v==null ? Infinity : n-v; };   // (how many lines ago)
    try{ document.addEventListener('visibilitychange', ()=>{ if(document.hidden && m) keep(); }); addEventListener('pagehide', ()=>{ if(m) keep(); }); }catch(_){}
    return { age, keep,
      said(s){ if(s==null) return s; load(); const h=hash(s); m.delete(h); m.set(h, ++n); if(m.size>MAX) m.delete(m.keys().next().value); dirty=true; const t=Date.now(); if(t-at>8000){ at=t; keep(); } return s; },
      // how likely it is next to a line never heard (1): next to nothing just after, creeping back over the next few hundred
      weight(s){ const a=age(s); return a===Infinity ? 1 : 0.0004+0.05*Math.min(1, a/900)**2; },
      // one of a list (of lines, or of things whose words `of` gives): never heard, by chance; failing that, one of those longest ago
      pick(L, of){ if(!L || !L.length) return null; const w=of||(x=>x), A=L.map(x=>[x, age(w(x))]), F=A.filter(a=>a[1]===Infinity);
        if(F.length) return F[Math.floor(Math.random()*F.length)][0];
        A.sort((a,b)=>b[1]-a[1]); return A[Math.floor(Math.random()*Math.max(1, Math.ceil(A.length/4)))][0]; } }; })();
