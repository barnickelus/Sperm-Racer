  // A local keeps one recorded performer and one delivery for the whole visit.
  // Temperament changes how far each drive can move, never the actor's identity.
  const acCasting=(()=>{
    // Bank, name, pitch in semitones, pace %, low shelf, presence, air in dB.
    const voices=[
      ['pier0','Gravel',-.55,-3,1.9,-.65,-1.3],['pier0','Foreman',0,1,.8,1.3,-.5],['pier0','Barker',.7,4,-.7,1.55,1.1],
      ['pier1','Contralto',-.75,-3,1.5,-.5,-1.3],['pier1','Razor',.35,3,-1,1.75,.8],['pier1','Velvet',-.1,-1,1.35,-1.3,.1],
      ['pier2','Baritone',-.7,-3,1.7,.2,-1],['pier2','Scholar',.45,2,-1.2,.6,.85],['pier2','Dry wit',-.05,3,.25,1.4,-.4],
      ['pier3','Matron',-.55,-2,1.3,.45,-1.3],['pier3','Lilt',.6,2,-.65,.1,1.4],['pier3','Confidante',-.1,-4,.55,-1.4,1.05],
      ['pier4','Hustler',.4,4,-.8,1.6,.5],['pier4','Crooner',-.65,-4,1.85,-1,-.25],['pier4','Comic',.8,1,-1.1,.8,1.6],
      ['pier5','Sunburst',.55,3,-.6,.65,1.65],['pier5','Honey',-.65,-3,1.5,-.9,-.35],['pier5','Spark',.25,4,.25,1.5,.3],
      ['local_m','Clerk',.5,3,-.75,.9,1.6],['local_m','Smoky',-.65,-3,1.8,-.75,-1.75],['local_m','Straight talk',0,1,.55,1,.2],
      ['local_f','Breezy',.55,2,-.8,.75,.95],['local_f','Warm alto',-.7,-3,1.6,-.7,-1.2],['local_f','Deadpan',-.1,1,.6,1.4,-.7]
    ];
    // Fear, greed, trust, anger, wonder, pride, duty, warmth.
    // One digit per drive sets a maximum deviation from neutral.
    const ranges=[
      ['Guarded','75453574'],['Effusive','44949759'],['Imperious','46675975'],
      ['Wistful','63548638'],['Measured','43435364'],['High-strung','97385484'],
      ['Playful','66559639'],['Combative','48393673'],['Easygoing','33635447'],
      ['Dry','34243453'],['Gallant','46746798'],['Mercurial','87798769']
    ];
    const accents={
      shoo:[3,6],scold:[3,5],flee:[0],jump:[0,4],back:[0,6],closer:[2,4],
      toss:[7,2],guard:[0,1],chase:[1,3],film:[4,5],stare:[4],clap:[7,4],call:[4,7],shrug:[5]
    };
    function look(q){
      // Same signature as the instance data. No RNG draws during world generation.
      const seed=k=>mh(q,k);
      const senior=q.kind==='nsen'||q.kind==='nsenw';
      const age=senior?64+Math.floor(seed(18)*19):19+Math.floor(49*seed(18)**1.4);
      const size=83+Math.round(38*seed(20)),face=84+Math.round(32*seed(17));
      return {age,size,face,style:Math.floor(seed(21)*4),hair:Math.floor(seed(22)*4),
        detail:Math.floor(seed(23)*6),eyes:seed(24),nose:seed(25),jaw:seed(26),
        brow:seed(27),part:seed(28),accent:seed(29)};
    }
    function actor(q,m){
      if(m.cast)return m.cast;
      const a=q.look||look(q),e=m.e;
      const family=mh(q,30)<.25?3:[0,0,2,2,1,1,0,2,0,1][e];
      const preset=3*(2*family+Number(!!m.fem))+Math.floor(mh(q,31)*3);
      const temper=mh(q,32)<.55 ? e-1 : Math.floor(mh(q,33)*ranges.length);
      // The kind of voice, in semitones about the performer's own: from a bass or a
      // contralto at the bottom to a tenor or a soprano at the top, most in between.
      const voice=(m.fem?-3.3:-4.4)+(m.fem?6.6:7.8)*(mh(q,36)+mh(q,37))/2;
      return m.cast={...a,preset,temper,mb:m.lt,e,fem:m.fem,voice,
        energy:.78+.38*mh(q,34),delay:mh(q,35)*.24,own:[mh(q,38),mh(q,39),mh(q,40)]};
    }
    // Who speaks how in the old years (HISTORY.md, "Who spoke how"). The posh voice was learned, at a preparatory school or for the stage, and hardly anybody had it: about
    // one in twenty here, more of those who ride in a rolling chair, half as many in 1932, and nobody behind a counter or a chair. The rest speak as where they come from did: the town and
    // Philadelphia with their r's, New York and Newark without. People who came together speak alike. In 1987 and later everybody speaks as recorded.
    const TONGUE_OF={pier0:'york0',pier1:'york1',pier2:'posh2',pier3:'posh3',pier4:'phil4',pier5:'phil5'};
    function tongue(q,m){
      if(!q || !m || m.kid || !(W.era==='1927' || W.era==='1929' || W.era==='1932')) return null;
      if(m.tongue!==undefined) return m.tongue;
      const lead=q.grp && q.grp.m && q.grp.m.find(r=>{const n=mindOf(r); return n && !n.kid;}) || q;
      const bank=r=>voices[actor(r,mindOf(r)).preset][0], mine=bank(q), first=bank(lead), h=mh(lead,71), p=lead.where==='chair' && lead.pose===2 ? .6 : W.era==='1932' ? .11 : .22, u=(h-p)/(1-p);
      const home=h<p ? q.stall || q.kind==='guard' || q.where==='chair' && q.pose!==2 ? '' : 'posh' : /^pier[01]$/.test(first) ? u<.85 ? 'york' : '' : /^pier[45]$/.test(first) ? u<.95 ? 'phil' : '' : u<.55 ? 'phil' : u<.85 ? 'york' : '';
      const t=TONGUE_OF[mine];
      return m.tongue=t && home && t.startsWith(home) ? t : null;
    }
    function weight(a,act,previous){
      const mask=ranges[a.temper][1], pair=accents[act];
      const response=pair ? Number(mask[pair[0]]) : 4;
      return (.4+.14*response)*(act===previous ? .22 : 1);
    }
    // A strong baseline can otherwise swamp the reaction (a smiling scold).
    // Move toward the cue inside each person's own range. Unrelated drives
    // retain their resting values. At zero intensity every cue is neutral.
    const contrast={
      scold:{0:-.4,2:-.6,4:-.45,7:-.83},shoo:{2:-.35,4:-.65,7:-.58},
      chase:{0:-.4,7:-.35},jump:{2:-.4,3:-.6,7:-.7},back:{2:-.36,7:-.5},
      flee:{2:-.75,7:-.9},clap:{0:-.62,3:-.8},toss:{3:-.75},
      closer:{0:-.65,3:-.53,7:.6},stare:{5:-.4,7:.12},shrug:{4:-.55,7:-.21}
    };
    function feeling(a,base,act,intensity=1){
      const mask=ranges[a.temper][1], pair=accents[act]||[];
      const mix=Math.tanh(1.18*intensity*a.energy);
      const out=base.map((v,i)=>{
        const cap=.05*Number(mask[i])+.05;
        const rest=Math.tanh((v-.5)*.84/cap);
        const target=i===pair[0] ? 1 : i===pair[1] ? .76 : contrast[act]?.[i];
        return .5+cap*(target==null?rest:rest+mix*(target-rest));
      });
      // How strong the moment is, for the voice (voiceExpress).
      if(act && accents[act]){ out.act=act; out.heat=mix; }
      return out;
    }
    // text is the line to be said: its punctuation is part of how it is said.
    function profile(a,D,text){
      const [,,shift,pace,low,edge,air]=voices[a.preset], kind=a.voice||0;
      const p=performanceProfile({...a,D,shift:shift+kind,pace});
      // A deeper kind of voice comes from a longer throat as well: a fifth of the way.
      p.tract*=2**(.2*kind/12);
      p.pitch=clamp(p.pitch,.72,1.3); p.stretch=clamp(p.stretch,.905,1.095);
      // How lively the person is by nature: the widest their drives may swing.
      const reach=ranges[a.temper][1], lively=clamp(([...reach].reduce((n,c)=>n+Number(c),0)/8-5.2)/2.4,-1,1);
      voiceExpress(p,{act:D.act,heat:D.heat||0,cue:voiceCue(text),energy:a.energy,lively});
      voiceWay(p,{age:a.age,size:a.size,fem:a.fem,lively,own:a.own,text,now:NOW()});
      // Never more than seven semitones above or six below the recording: past that the voice stops sounding like a person.
      p.pitch=clamp(p.pitch,.707,1.5); p.stretch=clamp(p.stretch,.86,1.2);
      voiceRange(p,voices[a.preset][0]);
      p.rate=p.stretch;
      p.low=clamp(p.low+low,-4.5,4.5);p.edge=clamp(p.edge+edge,-3.6,6);p.air=clamp(p.air+air,-5,5.5);
      p.volume=clamp(p.volume,.6,1.45);
      return p;
    }
    return {voices,ranges,actor,tongue,look,weight,feeling,profile};
  })();
