// Offline integration checks with the shipped Three build and actual path math.
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {T,boardwalk} from './boardwalk-fixture.mjs';
const {acFocus:F,acFigure:R,acCasting:C,mindOf,drvFeel,citizen,people,IN,W,u,acSpeech,mindPut,personGeo,BW_U}=boardwalk();
const page=readFileSync(new URL('../../atlantic-city.html',import.meta.url),'utf8');
for(const p of ['e_people','g_mind','g_drives','g_casting','g_cameo','g_player','g_focus']){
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
const r={x:0,y:1,z:47};
function run(n){for(let i=0;i<n;i++){
  W.t+=1/60;BW_U.uT.value=W.t;F.tick(r);
  assert.equal(W.root.children.length,u.uFaceId.value?1:0);
}}
people.push(one,two,citizen(3,'kid',0),{...citizen(4,'man',0),pose:2});
run(12);assert.equal(F.status,null);run(3);
assert.ok(u.uFaceMix.value>0&&u.uFaceMix.value<1);
run(12);assert.equal(F.status.id,1);assert.equal(u.uFaceMix.value,1);
const old=W.root.children[0];
assert.equal(old.children.length,1);
assert.equal(old.children[0].name,'expression');
const mat=old.children[0].material;
const wardrobe=['aMove','aPose','aOff','aHr','aSk'].map(k=>mat.uniforms[k].value.toArray());
one.act={id:12,t0:W.t,t1:W.t+1,ax:0,az:0,sp:0,dl:0};
mindPut(one);run(3);
assert.equal(mat.uniforms.aAct.value.x,12);
assert.deepEqual(['aMove','aPose','aOff','aHr','aSk'].map(k=>mat.uniforms[k].value.toArray()),wardrobe);
assert.equal(F.status.act,'scold');
for(const kind of ['woman','man'])for(const hull of [false,true]){
  const g=personGeo(kind,hull),slots=g.attributes.aPS;let count=0;
  for(let i=0;i<slots.count;i++)if(slots.getZ(i)===18){
    assert.equal(slots.getX(i),5);
    assert.ok([0,7,8,9,10,11].includes(slots.getY(i)));count++;
  }
  assert.ok(count>0);g.dispose();
}
let disposed=false;
old.children[0].geometry.addEventListener('dispose',()=>disposed=true);
acSpeech.performance={person:two,act:'scold',drives:Array(8).fill(.5)};
u.uSpeaker.value.set(2,.03,.24);
run(1);assert.equal(F.status.id,1);
run(9);assert.equal(F.status.id,2);assert.equal(F.status.act,'scold');assert.ok(disposed);
assert.ok(u.uFaceMix.value>0&&u.uFaceMix.value<1);
run(12);assert.equal(u.uFaceMix.value,1);
assert.ok(W.root.children[0].children[0].material.uniforms.motion.value.x>1);
IN.room={};run(1);assert.equal(u.uFaceMix.value,0);assert.equal(u.uFaceId.value,0);
IN.room=null;W.era='now';run(25);assert.equal(F.status,null);
W.era='1929';run(20);assert.equal(F.status.id,2);
W.cover=true;run(1);assert.equal(F.status,null);
W.cover=false;run(3);F.reset();assert.equal(W.root.children.length,0);
console.log('24 figure builds, 6 poses each. Maximum triangles in sample (studio, compact full figure)',sizes);
console.log('Face-only triangles',old.children[0].geometry.index.count/3);console.log('Speaker handoff, jaw, filters, interrupted construction and geometry cleanup passed.');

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
