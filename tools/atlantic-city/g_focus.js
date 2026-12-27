// Who the birds are looking at: the one nearest the middle of the picture and near enough to matter. Until 27 December 2026 a second
// face was laid over that person's own, with a light of its own, and it read as a mask (the steward: "changes lighting at an uneven
// way that makes it look like a mask"). Now everybody's face is painted on the skin of the head and lit with it, as Cora's is
// (cbFace, e6_cora.js; pplFace, e2_paint.js), and it looks, blinks, speaks and feels there.
const acFocus=(()=>{
  const projected=new T.Vector3(), p={};
  let live=null, due=0, speaker=0;
  function reset(){ live=null; due=speaker=0; }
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
  function tick(r){
    if(!PPL.u||!W.root||W.cover||GATE.ph||IN.room||IN.ph){ if(live) reset(); return; }
    const voice=PPL.u.uSpeaker.value; if(W.t<due && speaker===voice.x) return;
    speaker=voice.x; due=W.t+.19; const q=select(r,PPL.u.cameraPosition.value,speaker); live=q ? {q} : null;
  }
  return {tick,reset,position(q,r,c,out){locate(q,r,c);return out.set(p.x,p.y,p.z)},get status(){ return live?{id:live.q.speakerId}:null; }};
})();
