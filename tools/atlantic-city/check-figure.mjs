// Offline integration checks with the shipped Three build and actual path math.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import {T,boardwalk} from './boardwalk-fixture.mjs';
const {acFocus:F,acCasting:C,mindOf,drvFeel,citizen,people,IN,W,u,mindPut,personGeo,pplBeat,BW_U}=boardwalk();
const R=vm.runInNewContext(readFileSync(new URL('g_player.js',import.meta.url),'utf8')+'\nacFigure',{Float32Array});   // (the figure of the audition page, boardwalk-casting.html)
const page=readFileSync(new URL('../../atlantic-city.html',import.meta.url),'utf8');
for(const p of ['e_people','g_mind','g_drives','g_casting','g_cameo','g_focus','e5_slim','e6_base','e6_cora']){
  assert.ok(page.includes(readFileSync(new URL(p+'.js',import.meta.url),'utf8').trim()),'regenerate the game');
}
const one=citizen(1,'woman',-21),two=citizen(2,'man',38);
const sizes=[0,0],pal=['#f0c3a6','#271e22','#84303c','#ce9669'];
for(const q of [one,two])for(let j=0;j<6;j++)for(const compact of [false,true]){
  const a={...C.actor(q,mindOf(q)),size:j%2?83:121,age:j%2?82:19,style:j%4,hair:(j+2)%4,detail:j};
  const b=R.make(T,a,pal,compact);
  sizes[+compact]=Math.max(sizes[+compact],b.triangles);
  assert.equal(b.pieces.length,14);
  let disposed=0;
  for(const m of b.pieces){
    const g=m.geometry;
    g.addEventListener('dispose',()=>disposed++);
    for(const attr of Object.values(g.attributes))assert.ok(attr.array.every(Number.isFinite),m.name);
    assert.ok(g.index.array.every(i=>i<g.attributes.position.count));
  }
  const poses=new Set();
  for(const act of ['stare','scold','clap','jump','shoo','closer']){
    const D=C.feeling(a,drvFeel(a.e,a.mb,null,[]),act);
    b.pose(.32,D,act,.7);b.root.updateMatrixWorld(true);
    const wrists=b.pieces.filter(m=>m.name==='wrist').map(m=>m.matrixWorld.elements.map(n=>n.toFixed(2)));
    poses.add(JSON.stringify(wrists));
    assert.ok(b.pieces.every(m=>m.matrixWorld.elements.every(Number.isFinite)));
    assert.ok(b.uniforms.motion.value.x>.85);
  }
  assert.equal(poses.size,6);
  b.dispose();assert.equal(disposed,14);
}
assert.ok(sizes[1]<30000);

// The eyes: each rule is one sentence, measured over two minutes of one face.
{
  const rule=(sentence,holds)=>assert(holds,'Broken rule: '+sentence);
  const actor=q=>({...C.actor(q,mindOf(q))});
  function watch(a,D,fps=60,seconds=120){
    const b=R.make(T,a,pal,true), blinks=[], gaze=[], lids=[];
    let down=null,deepest=0;
    for(let i=0;i<seconds*fps;i++){
      const t=i/fps; b.pose(t,D,null);
      const lid=b.uniforms.motion.value.y, g=b.uniforms.gaze.value;
      gaze.push([g.x,g.y]); lids.push(lid);
      if(lid>.08 && down===null){ down=t; deepest=0; }
      if(down!==null) deepest=Math.max(deepest,lid);
      if(lid<=.08 && down!==null){ blinks.push({at:down,lasts:t-down,deepest}); down=null; }
    }
    b.dispose();
    return {blinks,gaze,lids,full:blinks.filter(k=>k.deepest>.8)};
  }
  const calm=Array(8).fill(.5), one60=watch(actor(one),calm);
  const perMinute=one60.full.length/2;
  rule('A face blinks 7 to 30 times a minute.',perMinute>=7 && perMinute<=30);
  rule('A blink lasts between a tenth and under half a second.',one60.blinks.every(k=>k.lasts>=.1-1/60 && k.lasts<.45));
  const crowd=Array.from({length:8},(_,i)=>watch(actor(citizen(10+i,i%2?'man':'woman',9*i-30)),calm,60,60).blinks);
  const total=crowd.flat().length, halves=crowd.flat().filter(k=>k.deepest<.8).length;
  const pairs=crowd.reduce((n,list)=>n+list.filter((k,i)=>i && k.at-list[i-1].at<.75).length,0);
  rule('About one blink in eight is a half blink and about one in ten is followed at once by a second, as real ones are.',
    halves>=.04*total && halves<=.25*total && pairs>=.03*total && pairs<=.2*total);
  const step=one60.gaze.map((g,i)=>i ? Math.hypot(g[0]-one60.gaze[i-1][0],g[1]-one60.gaze[i-1][1]) : 0);
  const still=step.filter(v=>v<.004).length/step.length;
  let jumps=0, quiet=9;
  for(const v of step){ if(v>.02){ if(quiet>=2) jumps++; quiet=0; } else quiet++; }
  rule('The eyes move in quick jumps and rest between them: still in eight frames of ten, with 20 to 120 glances a minute.',
    still>.8 && jumps/2>=20 && jumps/2<=120);
  rule('The eyes stay inside the socket.',one60.gaze.every(g=>Math.abs(g[0])<=.67 && g[1]>=-.38 && g[1]<=.42));
  const again=watch(actor(one),calm), other=watch(actor(two),calm);
  rule('The same person has the same eyes every time.',JSON.stringify(again.blinks)===JSON.stringify(one60.blinks));
  rule('Two people do not blink together.',other.blinks.filter(k=>one60.blinks.some(j=>Math.abs(j.at-k.at)<.05)).length<other.blinks.length/3);
  const afraid=calm.slice(), proud=calm.slice(); afraid[0]=1; proud[5]=1;
  rule('A frightened face blinks more often than a proud one.',watch(actor(one),afraid).blinks.length>watch(actor(one),proud).blinks.length);
  const slow=watch(actor(one),calm,12);
  rule('At 12 frames a second no blink is stepped over: each one still shows the lids meeting.',
    slow.full.length/2>=7 && slow.full.length/2<=30 && slow.full.length>=.8*slow.blinks.length);
  console.log('9 rules of the eyes hold ('+perMinute+' blinks a minute, still '+Math.round(100*still)+'% of frames, '+Math.round(jumps/2)+' glances a minute).');
}
// Who is looked at (g_focus.js): one person, near and in the middle; whoever speaks comes first. Nothing is laid over them: until 27
// December 2026 a second face was, with a light of its own, and the steward saw a mask. A face is the skin of the head.
const r={x:0,y:1,z:47};
function run(n){for(let i=0;i<n;i++){ W.t+=1/60;BW_U.uT.value=W.t;F.tick(r); assert.equal(W.root.children.length,0,'something is laid over a person'); }}
assert.ok(!page.includes('acFigure')&&!page.includes('uFaceMix'),'the laid-over face is back in the game');
people.push(one,two,citizen(3,'kid',0),{...citizen(4,'man',0),pose:2});
run(15);assert.equal(F.status.id,1);
// Every kind of person in every year stands on the one figure: each has the
// face the close-up is fitted to, arms hung from its own shoulders, and what
// it wears on its head moves with the head.
const KINDS=['woman','man','bather','bathw','guard','kid','ntee','nteeh','nhood','nsen','ntank','nsun','nleg','nsenw','ntrunks','nbikini','nkid','nmul','nblz','ntrk','npol','nswt','nden','nhiw','npow','nfur','nkig'];
for(const kind of KINDS)for(const [hull,fine] of [[false,false],[true,false],[false,true],[true,true]]){
  const g=personGeo(kind,hull,fine),slots=g.attributes.aPS;let count=0;
  assert.ok(slots.count<65536,kind+' has more points than one mesh can index');
  assert.ok(g.attributes.position.array.every(Number.isFinite),kind);
  for(let i=0;i<slots.count;i++){
    // As the shader reads them: a trunk's part carries its share of the arm beside it, and (but for the head) a tag carries how far
    // the point moves out with weight.
    const share=slots.getX(i)%1*2.5,part=Math.floor(slots.getX(i)+.002),raw=slots.getZ(i),tag=part===5?raw:Math.floor(raw+.002),grow=(raw-tag)*2.766;
    if(tag===18){
      assert.equal(part,5);
      assert.ok([0,7,8,9,10,11].includes(Math.floor(slots.getY(i))));count++;
    }
    if(part===5)assert.ok(tag>=8,kind+': something on the head would not turn with the face');
    else assert.ok(tag<32,kind);
    if(part===3||part===4||part===8||part===9||part===0&&share>.02)assert.ok([3,15,20,21,22,26,27].includes(tag),kind+': an arm with no shoulder ('+[part,raw]+')');
    if(part===0)assert.ok(share>=0&&share<=1.01,kind+': a trunk that goes more than wholly with an arm');
    else assert.ok(share<.02,kind+': only a trunk is shared with an arm');
    if(part!==5)assert.ok(grow>-.01&&grow<2.7,kind+': a point with no sensible growth ('+grow+')');
  }
  assert.ok(count>0,kind+' has no face');g.dispose();
}
{ // The fine figure is the same design drawn rounder, not another design.
  const box=g=>{g.computeBoundingBox();return g.boundingBox};
  for(const kind of KINDS){
    const a=personGeo(kind),b=personGeo(kind,false,true),A=box(a),B=box(b);
    assert.ok(b.index.count>1.8*a.index.count,kind+': the fine figure is not finer');
    for(const k of ['x','y','z'])assert.ok(Math.abs(A.min[k]-B.min[k])<.6&&Math.abs(A.max[k]-B.max[k])<.6,kind+': the fine figure is another size');
    a.dispose();b.dispose();
  }
}
u.uSpeaker.value.set(2,.03,.24);run(2);assert.equal(F.status.id,2);
IN.room={};run(1);assert.equal(F.status,null);
IN.room=null;W.era='now';run(25);assert.equal(F.status.id,2);
W.era='1929';run(20);assert.equal(F.status.id,2);
W.cover=true;run(1);assert.equal(F.status,null);
W.cover=false;run(3);F.reset();assert.equal(F.status,null);
console.log('24 builds of the audition figure, 6 poses each. Maximum triangles (studio, compact full figure)',sizes);

// THE FIGURE MADE FROM CORA (e6_cora.js): the near figure of everybody, in every year and at every age (his word, 27 December 2026).
{
  const said=[];
  const era=W.era; for(const [kind,winter] of [...KINDS.map(k=>[k,0]),...KINDS.filter(k=>k[0]==='n'&&k!=='ntrunks'&&k!=='nbikini').map(k=>[k,1])]){ W.era=winter?'now':era; W.winter=winter;   // (and in the winter of 2027, in coats)
    const g=personGeo(kind,false,true,true), P=g.attributes.position, S=g.attributes.aPS, N=g.attributes.normal, I=g.index.array; let face=0, palm=0;
    for(const a of [P,S,N])assert.ok(a.array.every(Number.isFinite),kind);
    assert.ok(P.count<4800,kind+' has '+P.count+' points: a near figure is a light one');
    for(let i=0;i<P.count;i++){ const part=Math.floor(S.getX(i)+.002), share=(S.getX(i)-part)*2.5, y=S.getY(i), ln=Math.round((y-Math.floor(y))*32);
      if(ln===21){ assert.equal(part,5,kind+': a face that is not on the head'); face++; }
      if(part!==0&&share>.02){ assert.ok((part===8||part===9)&&(ln===26||ln===27),kind+': only a trunk is shared with an arm, and a finger with its palm'); palm++; } }
    assert.ok(face>100,kind+' has no face of its own'); assert.ok(palm>10,kind+': the fingers do not grow from the palm');
    for(let i=0;i<I.length;i++)assert.ok(I[i]<P.count);
    if(kind==='nbikini'){ // the suit closes in one piece where the legs part (his picture, 27 December): it is not split over two thighs
      let low=99, across=99; for(let t=0;t<I.length;t+=3){ const q=[I[t],I[t+1],I[t+2]]; if(!q.every(i=>Math.floor(S.getY(i))===2&&Math.floor(S.getX(i)+.002)<3))continue; const x=q.map(i=>P.getX(i)), h=q.map(i=>P.getY(i)); low=Math.min(low,...h); if(Math.min(...x)<-.02&&Math.max(...x)>.02)across=Math.min(across,...h); }
      assert.ok(low>16.9&&across-low<.6,'the bathing suit runs down the thighs: '+low.toFixed(2)+', closed at '+across.toFixed(2)); }
    said.push(kind+(winter?' in winter':'')+' '+P.count+' points, '+I.length/3+' faces'); g.dispose(); }
  W.era=era; W.winter=0; console.log('Made from Cora: '+said.join('; ')+'.');
}

// Reorder visibility and exercise updates while a row is hidden. Both passes
// must draw the same person, including the most recent action and dimensions.
{
  const {crowdView:V,camera,citizen,mindPut}=boardwalk();
  const list=[citizen(1,'woman',-1500),citizen(2,'woman',0),citizen(3,'woman',50)];
  const fill=new T.InstancedBufferGeometry(),ink=new T.InstancedBufferGeometry();
  for(const [name,a] of Object.entries(list[0].gA.attributes)){
    const data=list.flatMap(q=>Array.from(q.gA.getAttribute(name).array));
    fill.setAttribute(name,new T.InstancedBufferAttribute(Float32Array.from(data),a.itemSize));
  }
  list.forEach((q,i)=>q.gi=i);
  V.bind(list,fill,ink);
  function check(x,ids){
    camera.position.x=x;V.tick();
    assert.equal(fill.instanceCount,ids.length);
    assert.equal(ink.instanceCount,ids.length);
    for(const [name,a] of Object.entries(fill.attributes)){
      assert.equal(a,ink.getAttribute(name));
      for(const [i,id] of ids.entries()){
        const b=list[id-1].gA.getAttribute(name);
        assert.deepEqual(a.array.slice(i*a.itemSize,(i+1)*a.itemSize),b.array.slice((id-1)*b.itemSize,id*b.itemSize));
      }
    }
  }
  check(0,[2,3]);check(-1500,[1]);check(3000,[]);
  list[2].act={id:12,t0:0,t1:3,ax:0,az:0,sp:0,dl:0};
  mindPut(list[2]);check(0,[2,3]);
  list[2].act.id=10;mindPut(list[2]);check(0,[2,3]);
  assert.equal(fill.attributes.aAct.getX(1),10);V.clear();
  console.log('View culling preserves placement, actions and outline order.');
}

// The speaker's hands (pplTalk): fully up a quarter of a second into a line; after the last word the figure stays marked as
// the speaker, mouth shut, for a third of a second while they come down; a new speaker starts from nothing.
{
  const {pplTalk,u}=boardwalk(),v=u.uSpeaker.value,step=.05;
  v.set(7,.02,.2);for(let i=0;i<5;i++)pplTalk(v,step);
  assert.ok(Math.abs(u.uTalk.value-1)<1e-9);
  v.set(0,0,0);pplTalk(v,step);
  assert.deepEqual(v.toArray(),[7,0,0]);assert.ok(u.uTalk.value>.8&&u.uTalk.value<1);
  let n=1;while(u.uTalk.value>0&&n<40){v.set(0,0,0);pplTalk(v,step);n++}
  assert.ok(n===7||n===8,'the hands took '+n+' steps to come down');assert.deepEqual(v.toArray(),[0,0,0]);
  v.set(7,0,.2);pplTalk(v,step);pplTalk(v,step);v.set(9,0,.2);pplTalk(v,step);
  assert.ok(Math.abs(u.uTalk.value-.2)<1e-9);
  console.log('A speaker\'s hands rise in a quarter of a second, fall in a third, and start afresh for a new speaker.');
}

// THE WALK, from the shader's own words: PPL_GAIT and the walk round at the end of a beat are turned into JavaScript here, so what is
// measured is what is drawn. A foot on the ground does not slide, no knee bends backwards, a leg is never pulled longer than it
// is by more than a hair, steps go with pace and size, and nobody spins on the spot.
{
  const src=readFileSync(new URL('./e_people.js',import.meta.url),'utf8');
  const js=t=>t.replace(/\/\/.*$/gm,'').replace(/\b(?:float|vec2|vec3|vec4|void) (acw\w+)\(([^)]*)\)\{/g,(m,n,a)=>`function ${n}(${a.replace(/\b(float|vec2|vec3|vec4) /g,'')}){`)
    .replace(/\bvec[234]\(/g,'V(').replace(/\bvec[234] /g,'let ').replace(/\bfloat /g,'let ')
    .replace(/\b([A-Za-z])\.([xyz])([xyz])\b/g,(m,v,a,b)=>`[${v}[${'xyz'.indexOf(a)}],${v}[${'xyz'.indexOf(b)}]]`).replace(/\b([A-Za-z])\.([xyz])\b/g,(m,v,a)=>`${v}[${'xyz'.indexOf(a)}]`);
  const lib=`const V=(...a)=>a.flat(), {cos,sin,sqrt,pow,exp,acos,asin,abs}=Math, max=Math.max, min=Math.min, atan=(a,b=1)=>Math.atan2(a,b), clamp=(x,a,b)=>max(a,min(x,b)), mix=(a,b,t)=>a+(b-a)*t, mod=(a,b)=>a-b*Math.floor(a/b), smoothstep=(a,b,x)=>{ const t=clamp((x-a)/(b-a),0,1); return t*t*(3-2*t); };`;
  const g=src.slice(src.indexOf('const PPL_GAIT=`')+16); const acwR=src.match(/vec2 acwR\(.*/)[0], G=new Function(lib+js(acwR)+js(g.slice(0,g.indexOf('`;')))+'return {set:(pz,cu)=>{ acwPz=pz; acwCu=cu; },at:()=>[acwHY],gap:()=>acwGap,acwR,acwSpine,acwReach,acwProp,acwPalm,acwStride,acwFoot,acwHip,acwLeg,acwBody,legs:()=>[acwTh,acwSh]}')();
  let slide=0, reach=0, knee=9, steps=[];
  for(const [v,size] of [[10,1],[13,.6],[17,1],[22,.93],[30,1.05],[62,1]]){ G.acwBody(size,0); const [th,sh]=G.legs(), run=T.MathUtils.smoothstep(v,40,62), C=G.acwStride(v,size,0)/size, b=.62+(.38-.62)*run; steps.push([v,size,+(C*size).toFixed(1)]);
    const N=600; let at0=null; for(let i=0;i<=N;i++){ const f=i/N; const F=G.acwFoot(Math.min(f,.99999),C,b,run), H=G.acwHip(f,C,b,run), [a,k]=G.acwLeg(F[0],F[1]-H);
      const z=-th*Math.sin(a)-sh*Math.sin(a+k), y=H-th*Math.cos(a)-sh*Math.cos(a+k); knee=Math.min(knee,k); reach=Math.max(reach,Math.hypot(z-F[0],y-F[1]));
      // (flat on the ground: from when the toes are down to when the heel lifts, the foot goes back exactly as fast as the body goes on)
      if(f>.2*b && f<.5*b){ const w=F[0]+C*f; at0??=w; slide=Math.max(slide,Math.abs(w-at0)); } } }
  assert(slide<.12,'a foot slides on the ground: '+slide); assert(knee>=0,'a knee bends backwards'); assert(reach<.6,'a leg is pulled longer than it is: '+reach);
  assert(steps[0][2]<steps[2][2]&&steps[2][2]<steps[4][2]&&steps[1][2]<steps[0][2],'steps do not go with pace and size');
  // LEANING BACK ON THE HANDS (the steward, 2026-12-24: "This motion looks wrong", then "The hands should face to the side/slightly
  // forward with thumbs face more forward", with photographs of his own): whatever the body, the arms are all but straight and not far from
  // upright, the palm lies flat, the fingers go out to the side and a little ahead, the thumb ahead, and nothing twists that could not.
  { const m=src.match(/if\(way<1\.5\)\{ prp=.*armZR=([\d.]+)\+([\d.]+)\*fatP;.*elZR=([\d.]+)-([\d.]+)\*fatP;[^]*?l=acwProp\(([\d.]+)-([\d.]+)\*h2,(-?[\d.]+),.*lean,([\d.]+)\+([\d.]+)\*h2\)/), [sd0,sd1,ez0,ez1,far,less,y0,yw0,yw1]=m.slice(1).map(Number), shrug=+src.match(/if\(way<1\.5\)\{ shrug\+=([\d.]+)/)[1], [sag,back]=src.match(/p\.y-=prp\*([\d.]+)\*\(1\.0-w\)\*smoothstep\(19\.5,27\.0,bp\.y\); p\.z-=prp\*([\d.]+)\*w;/).slice(1).map(Number), [ln0,ln1,kid]=src.match(/lean=way<1\.5 \? (-[\d.]+)\+([\d.]+)\*\(fract\(ph\*1699\.3\)\*\(([\d.]+)\+[\d.]+\*grown\)/).slice(1).map(Number), cu=+src.match(/acwCu=\(1\.0-up\)\*\(way<1\.5 \? ([\d.]+)/)[1], hy=2.15;
    const on=(v,i,j,a)=>{ const q=G.acwR([v[i],v[j]],a); v[i]=q[0]; v[j]=q[1]; return v; }; let flat=9, ahead=9, out=9, fw=[9,-9], wide=[99,0], on_=0, bent=0, slant=0, roll=0, dev=0, low=0;   // (low: how much less the shoulders are pushed up in a body whose straight arms would not reach the ground)
    for(const size of [.62,.85,1,1.2]) for(const lg of [-.5,0,.5]) for(const pz of [-1.3,-.8]) for(const h of [0,1]) for(const fat of size<.75 ? [0] : [0,1]){ const side=sd0+sd1*fat, ez=ez0-ez1*fat; G.acwBody(size,lg); G.set(pz,cu); const lean=ln0+ln1*((lg+.5)*(size<.75?kid:1)-.5), [a,e]=G.acwProp(far-less*h,y0,lean,hy,side,ez), [ro,fx,wr]=G.acwPalm(a+e,side,ez,lean,yw0+yw1*h); const gap=G.gap(); low=Math.max(low,gap);
      // (the right arm's own order: the wrist, back; the wrist, to the side; the forearm's roll; elbow, shoulder, back)
      const arm=v=>on(on(on(on(v,0,1,ez),1,2,a+e),0,1,side),1,2,lean), upper=on(on(on([0,-6.7,0],1,2,a),0,1,side),1,2,lean), lower=arm([0,-6.1,0]), wrist=upper.map((v,i)=>v+lower[i]), c=G.acwSpine(31-G.at()[0],lean,cu), top=hy+.5+c[0]-Math.sin(lean)*(pz+.8-back)+shrug-gap, hand=v=>arm(on(on(on(v,0,1,-fx),1,2,wr),0,2,-ro)), palm=hand([-1,0,0]), fing=hand([0,-1,0]), thumb=hand([0,0,1]), fore=arm([0,1,0]);
      flat=Math.min(flat,-palm[1]); ahead=Math.min(ahead,thumb[2]); out=Math.min(out,fing[0]); fw=[Math.min(fw[0],fing[2]),Math.max(fw[1],fing[2])]; bent=Math.max(bent,Math.abs(e)); wide=[Math.min(wide[0],wrist[0]),Math.max(wide[1],wrist[0])]; on_=Math.max(on_,Math.abs(top+wrist[1]-(y0+shrug))); slant=Math.max(slant,Math.acos(fore[1])); roll=Math.max(roll,Math.abs(ro)); dev=Math.max(dev,Math.abs(wr)); }
    const dg=v=>(v*57.3).toFixed(0);
    assert(flat>.995,'a palm that is leaned on does not lie flat: '+flat); assert(out>.7&&fw[0]>.05&&fw[1]<.6,'the fingers do not go out to the side and a little ahead: '+[out,fw]); assert(ahead>.7,'the thumb does not point ahead: '+ahead);
    assert(shrug+sag>1.8&&shrug+sag<2.4&&back>.5,'the shoulders do not lock (up and back, the ribs hanging between them) at the height of his red lines (his marks over the picture and over his own drawing, 24 December 2026; the line from shoulder to neck still climbs, by the muscle there, not by lower shoulders): '+[shrug,sag,back]);
    assert(/if\(way<1\.5 && \(part<0\.5 \|\| pArm\)\)\{ acwProp\([^;]*; shrug-=acwGap\*\(1\.0-up\); \}/.test(src)&&src.split('shrug-=acwGap').length===2,'the trunk and the arm must lower the shoulder by the same number, or they part beside the neck'); assert(/vFd=vec4\(pLg \? 2\.0 : part<0\.5 \? wA0 : 1\.0,/.test(src),'the paint must go by the place at rest (wA0), or a suit stops short at the armpit of one who leans');
    assert(low<1.1,'the shoulders are not pushed up at all in some bodies: '+low); assert(on_<.2,'a hand that is leaned on is off the ground or in it: '+on_); assert(wide[0]>2.5&&wide[1]<5,'the hands do not stand a little wide of the shoulders: '+wide);
    assert(bent<.45,'an arm that is leaned on is bent: '+bent); assert(slant<.62,'an arm that is leaned on slants too far: '+slant); assert(roll<.9&&dev<.7,'a wrist that is leaned on is wrung: '+[roll,dev]);
    console.log(`Leaning back: the shoulders ${((shrug+sag)*4.4).toFixed(0)} cm up from the hanging ribs and ${(back*4.4).toFixed(0)} cm back, palms flat, thumbs ahead, the wrists ${wide.map(v=>(v*4.4).toFixed(0)).join(' to ')} cm outside the shoulders and ${(on_*4.4).toFixed(1)} cm off their height at most, fingers out and ${dg(Math.asin(fw[0]))} to ${dg(Math.asin(fw[1]))} degrees forward; arms ${dg(slant)} degrees off upright at most, elbows bent ${dg(bent)}, forearms rolled ${dg(roll)}, wrists to the side ${dg(dev)}.`); }
  // the turn: the shader's lines against pplBeat, and both without a jump
  const w=src.slice(src.indexOf('      if(L>0.5){ float u=mod(d, 2.0*L)')), body=w.slice(0,w.indexOf('at+=dir*s')).replace(/\bh\+=/g,'hd+='), end=new Function(lib+'return (L,d,hd)=>{'+js(body)+' return [s,la,hd]; }}')();
  let gap=0, jump=0, spin=0; for(const L of [12,40,300]){ let was=null; for(let d=-3*L;d<3*L;d+=.05){ const [s,la,h]=end(L,d,.7), q=pplBeat(d,L,.7), x=Math.sin(.7)*s+Math.cos(.7)*la, z=Math.cos(.7)*s-Math.sin(.7)*la;
      gap=Math.max(gap,Math.hypot(x-q[0],z-q[1]),Math.abs(Math.sin((h-q[2])/2))); if(was){ jump=Math.max(jump,Math.hypot(x-was[0],z-was[1])); spin=Math.max(spin,Math.abs(Math.sin((h-was[2])/2))*2); } was=[x,z,h]; } }
  assert(gap<.001,'the page and the shader disagree on where a walker is: '+gap); assert(jump<.06,'a walker jumps at the end of a beat: '+jump); assert(spin<.05,'a walker flips at the end of a beat: '+spin);
  // (nobody walks crouched: the steward's yes of 28 December 2026 to straighter knees. A walker's knee gives by under 20 degrees as the weight
  //  comes on it, is all but straight in the middle of the step, and has begun to fold when the foot leaves the ground. Leg lengths from short to long)
  { let load=0, mid=0, off=99, swing=99; const low=src.match(/H=acwHip\(c,C,b,run\)-([\d.]+)\*old-([\d.]+)\*max\(0\.0,limp\*sw\)/).slice(1).map(Number);   // (and the old, and those with a sore hip: until 28 December 2026 they had 41, and nobody had looked)
    for(const v of [14,20,26,31]) for(const lg of [-.5,0,.5]) for(const [old,limp] of [[0,0],[1,0],[1,1]]){ G.acwBody(1,lg); const C=G.acwStride(v,.95,old)/.95*(1-.12*limp), b=.62+.03*old, kn=f=>{ const F=G.acwFoot(f,C,b,0); return G.acwLeg(F[0],F[1]-G.acwHip(f,C,b,0)+low[0]*old+low[1]*limp)[1]*57.3; };
      for(let f=.04;f<.3;f+=.01) load=Math.max(load,kn(f)); mid=Math.max(mid,kn(.36)); off=Math.min(off,kn(b-.005)); let m=0; for(let f=b;f<1;f+=.01) m=Math.max(m,kn(f)); swing=Math.min(swing,m); }
    assert(load<27,'people walk crouched: the standing knee gives by '+load); assert(mid<22,'the standing knee is bent in the middle of the step: '+mid); assert(off>28,'the back leg is stiff as the foot leaves the ground: '+off); assert(swing>48,'the leg swings through too straight: '+swing);
    console.log(`Knees in a walk: ${load.toFixed(0)} degrees at most as the weight comes on, ${mid.toFixed(0)} in the middle, ${off.toFixed(0)} at least as the toes leave, ${swing.toFixed(0)} at least in the swing.`); }
  console.log(`Walk: a planted foot slides ${slide.toFixed(2)} at most, a pair of steps is`,steps.map(([v,s,c])=>`${c} at ${v} (size ${s})`).join(', ')+'; walkers walk round at the ends of a beat.');
}
// THE MUSCLES (e3_muscle.js; the study's rig, 2026-12-24). The maps are whole and within reason; the ends agree, so nothing steps where a map stops;
// and the shape reaches every part it should. (For a day the arms and the trunk had the light of the muscles and not their form, because the tag their
// points carry shut them out, and no picture had been looked at for it.)
{ const src=readFileSync(new URL('e_people.js',import.meta.url),'utf8'), mus=readFileSync(new URL('e3_muscle.js',import.meta.url),'utf8');
  const {FBM_AT:AT,FBM_M,FBM_F}=new Function(mus+';return {FBM_AT,FBM_M,FBM_F};')(); let most=0, end=0, n=0;
  for(const D of [FBM_M,FBM_F]) for(const [m,poses] of Object.entries({T:['rest','back','fwd','side','up'],F:['rest','back','fwd','side','up'],K:['rest','back','fwd','side','up'],A:['rest','back','fwd','side','up','elbow'],L:['rest','knee']})) for(const k of poses){
    const q=D[m][k]; assert(q,'a map of the muscles is missing: '+m+' '+k); const [sc,b64]=q, by=Buffer.from(b64,'base64'), {nu,nv}=AT[m]; assert.equal(by.length,2*nu*nv,'a map of the muscles is not whole: '+m+' '+k); n++;
    for(let i=0;i<nu*nv;i++){ const v=Math.abs(by.readInt16LE(2*i)*sc); most=Math.max(most,v); if(m==='A' && i>=nu*(nv-1) || 'TFK'.includes(m) && k==='rest' && i<nu) end=Math.max(end,v); } }
  assert(most<1.35,'a muscle stands out too far: '+most); assert(end<.03,'a map of the muscles stops with a step: '+end);
  const tags=[...src.match(/const armTag=kind==='woman'\?(\d+):fem\?(\d+):(\d+);/)].slice(1).map(Number), cond=src.match(/if\(cd<300\.0 && show>0\.5 && \(([^()]*)\) && \(part<0\.5 \|\| pLg \|\| pArm\)\)/)[1], on=new Function('opt','return '+cond+';');
  for(const t of [0,...tags]) assert(on(t),'the muscles do not reach the points that carry the tag '+t); assert(!on(26)&&!on(28)&&!on(18),'a thing that is carried has muscles');
  // (a dress without sleeves: the bare arm and the cloth agree where they meet)
  const jo=new Function('lnc','return '+src.match(/float jo=max\(bare,part<0\.5 && \(([^()]*)\)/)[1]+';'), bare=[22,23]; for(const f of ['e_people.js','g4_now.js','e4_cast.js']) for(const c of readFileSync(new URL(f,import.meta.url),'utf8').matchAll(/nfDress\(F,[^{]*\{([^}]*)\}/g)) if(/\barm:0\b/.test(c[1])){ const l=+c[1].match(/\bln:(\d+)/)[1]; assert(jo(l)||bare.includes(l),'a dress without sleeves has a crack at the shoulder: '+l+' in '+f); }
  // (the drawn lines: few, each inside the map, each running from end to end without a jump)
  const SEAM=new Function(mus+';return FBM_SEAM;')(); let lines=0; for(const S of SEAM) for(const v of ['F','K']) for(const p of ['rest','back']){ const L=S[v][p]; assert(L.length>1&&L.length<7,'too many lines are drawn on the body, or none: '+v+' '+p+' '+L.length); lines+=L.length;
    for(const q of L){ assert(q[0]>0&&q[0]<.09&&q[1]>.3&&q[1]<4,'a line on the body is too heavy'); for(let i=2;i<q.length;i+=2){ assert(q[i]>=0&&q[i]<AT[v].x1&&q[i+1]>AT[v].v0&&q[i+1]<AT[v].v1,'a line leaves the body'); if(i>2) assert(Math.hypot(q[i]-q[i-2],q[i+1]-q[i-1])<1.4,'a line jumps'); } } }
  console.log(`Lines on the body: ${lines} in all, a man's and a woman's, front and back, at rest and with the arm back.`);
  console.log(`Muscles: ${n} maps whole, ${(most*4.4).toFixed(1)} cm out or in at most, and they reach the trunk, the arms and the legs.`);
}

// NO BALD SPOTS (the steward, 2026-12-24: "Some characters tops of heads have bald spots"): from every side the hair lies outside the skull, in the far
// figure too, which on a tablet is what all but the nearest few are drawn with; and in the nearest, whose points are thinned (his pictures of 2026-12-28:
// the women in bikinis had a hole at the crown, and this check had only ever looked at the far ones). A cap of flat facets cuts under a round skull unless it stands off by as much.
{
  const c=[0,37.49,-.04]; let worst=0; for(const [near,fine] of [['far',0],['nearer'],['nearest',true]]) for(const kind of KINDS){ const g=personGeo(kind,false,fine,fine===true), P=g.attributes.position.array, A=g.attributes.aPS.array, I=g.index.array, hair=[], skull=[];
    for(let t=0;t<I.length;t+=3){ const i=I[t]; if(Math.floor(A[i*3]+.002)!==5) continue; (Math.floor(A[i*3+1])===0 && Math.floor(A[i*3+2]+.002)===18 ? skull : hair).push([0,1,2].map(k=>[0,1,2].map(q=>P[I[t+k]*3+q]-c[q]))); }
    const out=(L,d)=>{ let m=0; for(const [a,b,e] of L){ const u=b.map((v,i)=>v-a[i]), v=e.map((w,i)=>w-a[i]), h=[d[1]*v[2]-d[2]*v[1],d[2]*v[0]-d[0]*v[2],d[0]*v[1]-d[1]*v[0]], det=u[0]*h[0]+u[1]*h[1]+u[2]*h[2]; if(Math.abs(det)<1e-9) continue; const s=a.map(w=>-w), p=(s[0]*h[0]+s[1]*h[1]+s[2]*h[2])/det; if(p<0||p>1) continue; const q=[s[1]*u[2]-s[2]*u[1],s[2]*u[0]-s[0]*u[2],s[0]*u[1]-s[1]*u[0]], w=(d[0]*q[0]+d[1]*q[1]+d[2]*q[2])/det; if(w<0||p+w>1) continue; m=Math.max(m,(v[0]*q[0]+v[1]*q[1]+v[2]*q[2])/det); } return m; };
    let n=0, bad=0; for(let j=0;j<10;j++) for(let k=0;k<24;k++){ const a=(k+.5)/24*2*Math.PI, t=(j+.5)/10*(Math.cos(a)>.62?.85:1.35), d=[Math.sin(t)*Math.sin(a),1.28*Math.cos(t),1.2*Math.sin(t)*Math.cos(a)], s=out(skull,d); if(!s) continue; n++; const h=out(hair,d); if(h<s) bad++; }
    if(n){ worst=Math.max(worst,bad/n); assert(bad/n<.02,'the scalp shows through the hair of '+kind+' ('+near+'): '+(100*bad/n).toFixed(0)+' %'); } }
  console.log(`Hair: no scalp shows through it from any side, ${(100*worst).toFixed(1)} % at the worst, in the far, the nearer and the nearest figure.`);
  // THE SHOULDER (the steward, 2026-12-24 and 25: "arms raised over head", "floating scapulas"): the ribs keep the breast when the arm goes back, the head of
  // the arm bone is a ball under the skin, and an arm that waves or calls is lifted to about the level, the forearm standing up from there: no planks.
  const src=readFileSync(new URL('e_people.js',import.meta.url),'utf8'), drag=+src.match(/wA=mix\(wA,1\.0,([\d.]+)\*prp/)[1]; assert(drag<=.35,'the arm drags the ribs and the breast along: '+drag); assert(src.includes('// (THE CAP.'),'the shoulder has lost its cap');
  const wave=src.match(/if\(pose>2\.5 && pose<3\.5\)\{[^\n]*armZR=([\d.]+)\+([\d.]+)\*h1[^\n]*elZR=([\d.]+)-([\d.]+)\*h1/).slice(1).map(Number); for(const h of [0,1]){ const up=wave[0]+wave[1]*h, el=wave[2]-wave[3]*h; assert(up<1.95&&el>.8&&up+el>2.5&&up+el<3.2,'one who waves holds the arm up like a plank: '+[up,el]); }
  assert(/acwPA=-1\.42-clamp\(atan\(tb\.y-31\.0/.test(src),'one who points does not point at the bird');
}
{
  // GROWN WOMEN (the steward, 2026-12-25: "that last woman's ribcage seemed too big", "no breast fat tissue", "neck and forearm bone thicknesses"): a woman's breast stands out
  // from the ribs under it and her ribs narrow to a waist; a child has neither, and is never cut from her table. The wrist is thin, also with the measured skin laid on.
  const T=new Function(readFileSync(new URL('e3_tables.js',import.meta.url),'utf8')+';return {M:FBT_M,F:FBT_F};')(), U=new Function(readFileSync(new URL('e3_muscle.js',import.meta.url),'utf8')+';return {AT:FBM_AT,M:FBM_M,F:FBM_F};')(), cm=163/39.45;
  const row=y=>T.F.T.reduce((a,b)=>Math.abs(b[0]-y)<Math.abs(a[0]-y)?b:a), per=(a,b)=>Math.PI*(3*(a+b)-Math.sqrt((3*a+b)*(a+3*b))), round=y=>{ const [,w,f,b]=row(y); return per(w,(f+b)/2)*cm; };
  const out=(row(28.6)[2]-row(25)[2])*cm; assert(out>3.8&&out<6.5,'her breast stands '+out.toFixed(1)+' cm out from under it'); assert(round(25)<79,'her ribs are '+round(25).toFixed(0)+' cm round under the breast'); assert(round(24)<78&&round(18.6)-round(24)>15,'she has no waist');
  const front=kind=>{ const P=personGeo(kind,false,true).attributes, z=(a,b)=>{ let m=-9; for(let i=0;i<P.position.count;i++){ const y=P.position.getY(i), q=P.aPS.getX(i); if(Math.floor(q+.002)===0&&y>a&&y<b&&Math.abs(P.position.getX(i))<2.6) m=Math.max(m,P.position.getZ(i)); } return m; }; return z(28,30)-z(24.6,25.8); };
  const her=front('nbikini'), kid=front('nkid'); assert(her>.7,'the built woman has lost her breast: '+her.toFixed(2)); assert(kid<.5,'a child has a grown figure: '+kid.toFixed(2));
  const G={}; for(const [k,u] of [['M',175/39.45],['F',cm]]){ const M=U.AT.A, [q,b]=U[k].A.rest, B=Buffer.from(b,'base64'), H=new Int16Array(B.buffer.slice(B.byteOffset,B.byteOffset+B.length)), j=Math.round((10.6-M.v0)/(M.v1-M.v0)*(M.nv-1)); let m=0; for(let i=0;i<M.nu;i++) m+=H[j*M.nu+i]*q/M.nu; G[k]=m*2*Math.PI*u; assert(G[k]<.6,'the skin laid on makes the forearm '+G[k].toFixed(1)+' cm thicker above the wrist'); }
  console.log(`Grown women: the breast stands ${out.toFixed(1)} cm out over what lies under it; as plain eggs the bottom of the ribs is ${round(26).toFixed(0)} cm round, the waist ${round(24).toFixed(0)}, the hips ${round(18.6).toFixed(0)}; a child's front is straight (${kid.toFixed(2)} against ${her.toFixed(2)}); forearms thicker by ${G.F.toFixed(1)} and ${G.M.toFixed(1)} cm at most from the skin laid on.`);
}
