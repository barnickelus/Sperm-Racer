// One detailed pedestrian at conversation distance. The existing instance stays
// visible until the complete replacement is ready. No new crowd attributes.
const acFocus=(()=>{
  const gestures=Object.fromEntries(Object.entries(ACTS).map(([name,a])=>[a.id,name]));
  const projected=new T.Vector3(), p={};
  let live=null, next=null, choice=null, due=0, since=0, speaker=0;
  function reset(){
    live?.rig.dispose();
    live=next=choice=null;due=since=speaker=0;
    if(PPL.u)PPL.u.uFeatured.value=0;
  }
  // Match the two displacements in pplWhere, after the path and action offsets.
  function locate(q,r,c){
    pplPos(q,p);
    const ax=r.x-c.x,ay=r.y+6-c.y,az=r.z-c.z;
    const t=clamp(((p.x-c.x)*ax+(p.y+22-c.y)*ay+(p.z-c.z)*az)/Math.max(1,ax*ax+ay*ay+az*az),0,1);
    const dx=p.x-c.x-ax*t,dz=p.z-c.z-az*t,h=c.y+ay*t-p.y;
    const d=Math.hypot(dx,dz),R=26*sm(-14,-4,h)*(1-sm(44,58,h));
    if(d<R){
      const x=d>.05?dx:-az+.0001,z=d>.05?dz:ax+.0001,k=(R-d)/(Math.hypot(x,z)||1);
      p.x+=k*x;p.z+=k*z;
    }
    const bx=p.x-r.x,bz=p.z-r.z,b=Math.hypot(bx,bz),rb=30*(1-sm(8,20,Math.abs(r.y-p.y)));
    if(b<rb){p.x+=(b>.05?bx/b:1)*(rb-b);p.z+=(b>.05?bz/b:0)*(rb-b)}
    return Math.hypot(c.x-p.x,c.y-p.y-22,c.z-p.z);
  }
  function select(r,c,id){
    let best=null,score=-Infinity;
    for(const q of attention.around(r.x,r.z)){
      if(!q.speakerId||!mindCan(q)||q.pose>1||q.where==='site'||(q.kind!=='man'&&q.kind!=='woman'))continue;
      const d=locate(q,r,c), current=live?.q===q;
      if(d<44||d>(current?193:165)||Math.hypot(p.x-r.x,p.y+22-r.y,p.z-r.z)>155)continue;
      projected.set(p.x,p.y+31*q.sc,p.z).project(camera);
      const {x,y,z}=projected;
      if(Math.abs(x)>1||Math.abs(y)>1||Math.abs(z)>1)continue;
      const s=(id===q.speakerId?10:0)+(q.act?.t1>W.t?2:0)+(current ? .62 : 0)-d/112-x*x-y*y*.6;
      if(s>score){best=q;score=s}
    }
    return best;
  }
  function tick(r){
    if(!PPL.u||!W.root||W.cover||NOW()||GATE.ph||IN.room||IN.ph){if(live||choice)reset();return}
    const c=PPL.u.cameraPosition.value, voice=PPL.u.uSpeaker.value;
    if(W.t>=due||speaker!==voice.x){
      speaker=voice.x;due=W.t+.19;
      const q=select(r,c,speaker);
      if(!q){reset();due=W.t+.19;speaker=voice.x;return}
      if(q!==choice){choice=q;since=W.t;next=null}
    }
    if(choice&&live?.q!==choice&&(choice.speakerId===speaker||W.t-since>.16)){
      if(!next){
        const a=acCasting.actor(choice,mindOf(choice));
        next={q:choice,a,parts:acFigure.assemble(T,a,acCameo.colors(choice),true)};
      }
      const part=next.parts.next();
      if(part.done){
        live?.rig.dispose();
        live={q:choice,a:next.a,rig:part.value,base:drvFeel(next.a.e,next.a.mb,null,[])};
        next=null;W.root.add(live.rig.root);
        PPL.u.uFeatured.value=choice.speakerId;
      }
    }
    if(!live)return;
    const {q,a,rig,base}=live,dist=locate(q,r,c);
    const action=q.act, reacting=action&&W.t>=action.t0&&W.t<action.t1;
    const talk=q.speakerId===voice.x?acSpeech.performance:null;
    const act=talk?.act||(reacting?gestures[action.id]:null);
    const target=Math.atan2(r.x-p.x,r.z-p.z);
    let moving=false;
    if(action?.sp>0&&W.t<action.free){
      // Reconstruct the start of the excursion before lens avoidance. When
      // someone reaches the target they hold the gesture with both feet still.
      if(live.path!==action){
        const start=pplPos({...q,act:{...action,sp:0}},{});
        live.path=action;
        live.travel=Math.hypot(action.ax-start.x,action.az-start.z);
        live.heading=Math.atan2(action.ax-start.x,action.az-start.z);
      }
      moving=reacting?(W.t-action.t0)*action.sp<live.travel-.5:
        W.t<action.t1+Math.max(1.6,live.travel/28);
      if(moving)p.hd=live.heading+(reacting?0:Math.PI);
    }
    if(!moving&&reacting)p.hd+=wrapA(target-p.hd)*sm(0,.23,W.t-action.t0);
    const walk=moving||(!reacting&&q.pose===1);
    const tw=action?W.t-action.dl-clamp(W.t-action.t0,0,action.t1-action.t0):W.t;
    const phase=moving?(W.t-action.t0)*action.sp/6.5:(tw*q.sp+q.ph*q.L*2)/6.5;
    const yaw=wrapA(target-p.hd);
    const focus=talk||reacting?1:sm(0,1,1-Math.abs(yaw)/1.4);
    const pitch=Math.atan2(p.y+37*q.sc-r.y-5,Math.hypot(r.x-p.x,r.z-p.z));
    rig.root.position.set(p.x,p.y,p.z);
    rig.root.rotation.y=p.hd;
    rig.root.scale.setScalar(.24*q.sc*sm(32,78,dist));
    if(live.act!==act||!live.drives){live.act=act;live.drives=acCasting.feeling(a,base,act)}
    rig.pose(W.t,talk?.drives||live.drives,act,talk?clamp(voice.z/.27,0,1):0,walk?1:0,phase,
      focus*clamp(yaw,-.84,.84),focus*clamp(pitch,-.42,.47)+(talk?voice.y:0),1-.27*W.night);
  }
  return {tick,reset,get status(){
    return live?{id:live.q.speakerId,act:live.act,triangles:live.rig.triangles,parts:live.rig.pieces.length}:null;
  }};
})();
