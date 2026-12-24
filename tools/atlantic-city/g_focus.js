// One expressive facial surface. The same instance keeps its clothes, hands,
// hair, ears, hat and outline when it reacts, speaks or loses focus.
const acFocus=(()=>{
  const gestures=Object.fromEntries(Object.entries(ACTS).map(([name,a])=>[a.id,name]));
  const projected=new T.Vector3(), p={};
  let live=null, next=null, choice=null, due=0, since=0, speaker=0, last=0;
  function reset(){
    live?.rig.dispose();next?.rig?.dispose();
    live=next=choice=null;due=since=speaker=0;
    last=0;
    if(PPL.u)PPL.u.uFaceId.value=PPL.u.uFaceMix.value=0;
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
      if(!q.speakerId||!mindCan(q)||q.pose>1||q.where==='site'||q.kind==='kid'||q.kind==='nkid')continue;   // (a child's head is another size)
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
  // Evaluate the very same GLSL as the crowd, including the path, camera
  // avoidance, stride, startle, pitch and yaw. Use that person's instance
  // attributes as uniforms for this draw. There is no second CPU skeleton.
  function attach(rig,q){
    const mat=rig.pieces[0].material, u=mat.uniforms;
    const vars=['aPose','aMove','aOff','aSk','aHr','aAct','aAim'];
    const read=key=>q.gA.getAttribute(key);
    for(const key of vars){
      const attr=read(key),v=attr.itemSize===3?new T.Vector3():new T.Vector4();
      u[key]={value:v.fromBufferAttribute(attr,q.gi)};
    }
    Object.assign(u,{uT:BW_U.uT,uBird:PPL.u.uBird,uBod:PPL.u.uBod,uVit:PPL.u.uVit,uTr:PPL.u.uTr,uSpeaker:PPL.u.uSpeaker,uTalk:PPL.u.uTalk,uFaceId:PPL.u.uFaceId,uFaceMix:PPL.u.uFaceMix,uWind:PPL.u.uWind});
    // Slot 19 uses the same head pivot as the ears, and is never suppressed.
    // Time is also used inside pplWhere, so declare it before the shared functions.
    const decl=PPL_VDECL.replace('attribute vec3 aPS;','const vec3 aPS=vec3(5.,0.,19.);')
      .replace(/attribute /g,'uniform ');
    mat.vertexShader='uniform float uT;\n'+decl+'\n'+mat.vertexShader.replace(
      'gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);',
      `vec3 bp=vec3(0.,37.45,.10)+p*vec3(.27,.26,.263), hn=normal;
       ${PPL_VTX()}
       gl_Position=projectionMatrix*modelViewMatrix*vec4(bp,1.);`
    ).replace('N=normalMatrix*normal;', 'N=normalMatrix*hn;');
    mat.fragmentShader=PPL_COVERAGE+mat.fragmentShader.replace('void main(){',
      'void main(){ if(faceRank()>=uFaceMix)discard;');
    return ()=>{for(const key of ['aAct','aAim','aOff','aPose','aMove'])u[key].value.fromBufferAttribute(read(key),q.gi)};
  }
  function tick(r){
    if(!PPL.u||!W.root||W.cover||GATE.ph||IN.room||IN.ph){if(live||choice)reset();return}
    const c=PPL.u.cameraPosition.value, voice=PPL.u.uSpeaker.value;
    if(W.t>=due||speaker!==voice.x){
      speaker=voice.x;due=W.t+.19;
      const q=select(r,c,speaker);
      if(q!==choice){next?.rig?.dispose();choice=q;since=W.t;next=null}
    }
    // Do not retire the current face until the next one is assembled.
    // A quick reversal of focus ramps back from the current coverage.
    const dt=clamp(W.t-last,0,.05),mix=PPL.u.uFaceMix;
    last=W.t;
    if(choice&&live?.q!==choice&&(choice.speakerId===speaker||W.t-since>.16)){
      if(!next){
        const a=acCasting.actor(choice,mindOf(choice));
        next={a,parts:acFigure.assemble(T,a,acCameo.colors(choice),true,true)};
      }
      if(!next.rig){
        const part=next.parts.next();
        if(part.done)next.rig=part.value;
      }
    }
    if(live&&(!choice||next?.rig)){
      mix.value=Math.max(0,mix.value-dt/.095);
      if(mix.value===0){
        live.rig.dispose();live=null;PPL.u.uFaceId.value=0;
      }
    }
    if(!live&&next?.rig){
      const {a,rig}=next;
      live={q:choice,a,rig,base:drvFeel(a.e,a.mb,null,[]),sync:attach(rig,choice)};
      next=null;W.root.add(rig.root);
      PPL.u.uFaceId.value=choice.speakerId;
    }
    if(!live)return;
    if(live.q===choice)mix.value=Math.min(1,mix.value+dt/.145);
    const {q,a,rig,base}=live;
    live.sync();locate(q,r,c);
    const action=q.act, reacting=action&&W.t>=action.t0&&W.t<action.t1;
    const talk=q.speakerId===voice.x?acSpeech.performance:null;
    const act=talk?.act||(reacting?gestures[action.id]:null);
    const target=Math.atan2(r.x-p.x,r.z-p.z);
    const yaw=clamp(wrapA(target-p.hd),-.64,.64);
    const pitch=Math.atan2(p.y+37*q.sc-r.y-5,Math.hypot(r.x-p.x,r.z-p.z));
    if(live.act!==act||!live.drives){live.act=act;live.drives=acCasting.feeling(a,base,act)}
    rig.pose(W.t,talk?.drives||live.drives,act,talk?clamp(voice.z/.27,0,1):0,0,0,
      reacting?0:yaw,clamp(pitch,-.42,.47),1-.27*W.night,talk?talk.lips:null);
  }
  return {tick,reset,position(q,r,c,out){locate(q,r,c);return out.set(p.x,p.y,p.z)},get status(){
    return live?{id:live.q.speakerId,act:live.act,triangles:live.rig.triangles,parts:live.rig.pieces.length}:null;
  }};
})();
