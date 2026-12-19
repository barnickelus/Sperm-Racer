// Offline integration checks with the shipped Three build and actual path math.
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
import vm from 'node:vm';
import assert from 'node:assert/strict';
const T=createRequire(import.meta.url)('../../three.min.js');
const read=p=>readFileSync(new URL(p+'.js',import.meta.url),'utf8');
const W={t:0,night:0,root:new T.Group(),era:'1927'};
const camera=new T.PerspectiveCamera(55,1.3,1,500);
camera.position.set(0,29,115);camera.lookAt(0,24,0);camera.updateMatrixWorld();
const u={uSpeaker:{value:new T.Vector3()},uFeatured:{value:0},cameraPosition:{value:camera.position}};
const clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
const people=[], acSpeech={}, IN={};
const env={T,W,camera,PPL:{u},acSpeech,IN,GATE:{},attention:{around:()=>people},
  clamp,sm:(a,b,v)=>T.MathUtils.smoothstep(v,a,b),wrapA:v=>Math.atan2(Math.sin(v),Math.cos(v)),
  BANTER:[],BANTER_29:[],Y29:()=>false,Y89:()=>false,TODAY:()=>false,NOW:()=>W.era==='now'};
const e=read('e_people');
const parts=['g_mind','g_drives','g_casting','g_cameo','g_player','g_focus'].map(read);
const page=readFileSync(new URL('../../atlantic-city.html',import.meta.url),'utf8');
for(const p of parts)assert.ok(page.includes(p.trim()),'regenerate the game');
const {acFocus:F,acFigure:R,acCasting:C,mindOf,drvFeel}=vm.runInNewContext(
  e.slice(e.indexOf('  function pplPos'),e.indexOf('  // the crowd, placed'))+parts.join('\n')+
  '\n;({acFocus,acFigure,acCasting,mindOf,drvFeel})',env);
const citizen=(id,kind,x)=>({kind,x,y:0,z:0,ph:.39*id,hd:0,sc:1,L:0,sp:0,off:[0,0],pose:0,
  gA:true,speakerId:id,sk:[.88,.51,.21],hr:[.02,.01,.01],c1:[.42,.12,.03],c3:[.65,.55,.38]});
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
  W.t+=1/60;F.tick(r);
  assert.equal(W.root.children.length,u.uFeatured.value?1:0);
}}
people.push(one,two,citizen(3,'kid',0),{...citizen(4,'man',0),pose:2});
run(12);assert.equal(F.status,null);run(15);assert.equal(F.status.id,1);
const old=W.root.children[0];let disposed=false;
old.children[0].geometry.addEventListener('dispose',()=>disposed=true);
acSpeech.performance={person:two,act:'scold',drives:Array(8).fill(.5)};
u.uSpeaker.value.set(2,.03,.24);
run(1);assert.equal(F.status.id,1);
run(9);assert.equal(F.status.id,2);assert.equal(F.status.act,'scold');assert.ok(disposed);
assert.ok(W.root.children[0].children[0].material.uniforms.motion.value.x>1);
IN.room={};run(1);assert.equal(u.uFeatured.value,0);
IN.room=null;W.era='now';run(25);assert.equal(F.status,null);
W.era='1929';run(20);assert.equal(F.status.id,2);
W.cover=true;run(1);assert.equal(F.status,null);
W.cover=false;run(3);F.reset();assert.equal(W.root.children.length,0);
console.log('24 figure builds, 6 poses each. Maximum triangles in sample (studio, street)',sizes);
console.log('Speaker handoff, jaw, filters, interrupted construction and geometry cleanup passed.');
