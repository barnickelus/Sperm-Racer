// node tools/atlantic-city/check-attention.mjs
// Synthetic flight paths through the game's generated crowds. No saved play data.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
const T=createRequire(import.meta.url)('../../three.min.js');
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
function part(name,start,end){
  const s=read(name+'.js'),i=s.indexOf(start),j=s.indexOf(end,i+1);
  assert(i>=0&&j>i,name+' '+start);
  return s.slice(i,j);
}
const camera=new T.PerspectiveCamera(64,1.6,1,4000);
const setup=[
  read('../../atlantic-city.html').match(/function bwRnd\(seed\).*$/m)[0],
  part('a_head','const MAP=',"// ---------- the world's own"),
  part('a_head','const NOW=', 'const eraYear='),
  part('a_head','function onPier','function baseAt'),
  part('g4_now','const NOW_KIND=', 'function personPartsNow'),
  part('g4_now','const NC_TODAY=', 'function townNowFrag'),
  part('d6_chairs','function chairMan(', '  // a cushion:'),
  part('g4b_87','const NC87=', 'const NOWB87='),
  part('g4c_29','const KEEP_29=', 'const HALL29='),
  part('g4d_site27','function workers27','LINES.site='),
  part('g4e_32','const KEEP_32=','  // ---------- '),
  part('g_mind','const ACTS=', 'const MOVING='),
  'const PIER=k=>PIERS.find(p=>p.id===k), PORT={x:760}, bwLin=()=>({r:0,g:0,b:0});',
  'const W={benches:[],guards:[],umbrellas:[]}, PPL={rec:[]};',
  part('e_people','const SKIN=', '// the meshes: one per kind')+'}',
  'const me=()=>W.bird, IN={}, SL={shot:null,slow:0}, slamHeld=()=>[0,0,0,0], groundAt=()=>0, groundFor=()=>0, FLT={CRUISE:170}, sceneCompany=()=>{}, restBeach=()=>{}, walksCast=()=>{}, runCast=()=>{}, playCast=()=>{}, netCast=()=>{}, paceOf=r=>r.L>0.5 ? r.sp : (r.do||0), townCast=()=>{}, carouselRiders=()=>{}, wear87=()=>{}, boxes87=()=>{}, streetCast=()=>{}, townUnseen=()=>{}, surfY=()=>0, buildRiders=()=>{};   // (who walks with whom is g_scene.js: check-scenes.mjs)',
  read('f_birds.js').slice(read('f_birds.js').indexOf('const _cT=')),
  'function make(){'+read('g_attention.js')+';return attention;}',
  'return {pplPos,W,PPL,make,bwRnd,buildPeople,wrapA,camTick};'
].join('\n');
const {pplPos,W,PPL,make,bwRnd,buildPeople,wrapA,camTick}=new Function('T','camera',setup)(T,camera);
const point=new T.Vector3();
function nearby(list,r,rad){
  const out=[],p={};
  for(const q of list){
    if(Math.abs(q.x-r.x)>q.L+rad+(rad===120?10:20)||Math.abs(q.z-r.z)>q.L+rad+(rad===120?10:20))continue;
    pplPos(q,p);
    const d=Math.hypot(p.x-r.x,p.z-r.z,rad===320?p.y+30-r.y:0);
    if(d<rad)out.push([q,d,p.x,p.y,p.z]);
  }
  return out;
}
const N=['original','view','straight','mild','turn','full','adaptive'];
const totals={};
let records=0,checked=0,full=0,visited=0;
function trial(seed,route){
  const policies=N.map(()=>make()), basis=policies[0], random=bwRnd(seed);
  basis.build();
  W.cam={zoom:1,dyaw:0,dpitch:0};
  const B=W.bird={vy:0,mode:route==='walk'?'walk':'air',v:route==='walk'?30:170,
    r:{x:-5000+random()*7400,y:route==='walk'?42:78,z:150,head:Math.PI/2,_bank:0}};
  camera.aspect=seed%2?1.6:.68;camera.fov=62;camera.updateProjectionMatrix();
  const r=B.r, stat=totals[route]??={n:0,good:N.map(()=>0)};
  let selected,steer=0;
  for(let k=0;k<360;k++){
    W.t=k*.25;if(!k)camTick(1/60,true);camera.updateMatrixWorld();policies[6].observe(B);
    basis.observe(B);
    const list=basis.around(r.x,r.z),rad=k%6===0?320:120;
    const near=nearby(list,r,rad), all=nearby(PPL.rec,r,rad);
    assert(near.length===all.length&&near.every((a,i)=>a[0]===all[i][0]),'NPC order or coverage changed');
    checked++;full+=PPL.rec.length;visited+=list.length;
    if(k%6===0 && near.length){
      near.length=Math.min(81,near.length);near.sort((a,b)=>a[1]-b[1]);
      const roll=random(), pick=(i,...args)=>policies[i].choose(near,B,roll,...args)[0];
      selected=[near[Math.floor(roll**2*Math.min(12,near.length))][0],
        pick(1,0,0),pick(2,.85,0),pick(3,.85,.96),pick(4,.85,1.85),pick(5,.85,2),pick(6)];
      assert(basis.pick(near,B,roll)[0]===selected[5],'shadow displaced the live pick');
    }
    if(selected && (k%6===0 || k%6===4 || k%6===5)){
      stat.n++;
      selected.forEach((q,i)=>{
        const p=pplPos(q,{});
        point.set(p.x,p.y+38*q.sc,p.z).project(camera);
        if(Math.abs(point.x)<1 && Math.abs(point.y)<1 && Math.abs(point.z)<1 &&
          Math.hypot(p.x-r.x,p.y+52*q.sc-r.y,p.z-r.z)<230)stat.good[i]++;
      });
      if(k%6===5)selected=null;
    }
    if(k%8===0)steer=random()*2-1;
    const turn=route==='wander'?steer:route==='slalom'?Math.sin(W.t*1.35):route==='circle'?1:route==='weave'?Math.cos(W.t*2.8):route==='switch'?(k%120<60?1:Math.sin(W.t*3.6)):0;
    for(let j=0;j<15;j++){
      r._bank+=(turn*.62-r._bank)*4/60;
      r.head=wrapA(r.head+turn*1.35/60);
      r.x+=Math.sin(r.head)*B.v/60;r.z+=Math.cos(r.head)*B.v/60;
      camTick(1/60);
    }
  }
  const a=basis.status;
  assert(a.learnedWins+a.fixedWins<=a.different && a.different<=a.compared);
  if(route==='circle')assert(a.learned>0 && a.compared>0);
  basis.reset();
  assert.equal(basis.status.compared+basis.status.learned+basis.status.queries,0);
}
for(const era of ['1927','1929','1932','1987','now'])for(const quality of [.55,1]){
  W.era=era;W.quality=quality;PPL.rec=[];buildPeople();records+=PPL.rec.length;
  for(const route of ['walk','cruise','circle','weave','switch','wander','slalom'])for(let j=0;j<6;j++) trial(45048+records+811*j,route);
}
const sum=Object.values(totals).reduce((n,s)=>n+s.n,0);
const wins=N.map((_,i)=>Object.values(totals).reduce((n,s)=>n+s.good[i],0));
console.log({records,checked,visited,full,sum});
console.table(Object.entries(totals).map(([route,s])=>({route,samples:s.n,
  ...Object.fromEntries(N.map((name,i)=>[name,(100*s.good[i]/s.n).toFixed(1)]))})));
console.log(Object.fromEntries(N.map((name,i)=>[name,wins[i]])));
assert(visited<full*.2,'unexpectedly broad neighborhood searches');
assert(wins[5]>wins[0] && wins[5]>wins[1],'forecast no longer helps');

// A walker at a path endpoint, a chase, a chair passenger and a swimmer
// can all be across a grid boundary from where they started.
const grid=make();
const walker={x:-900,z:-800,hd:Math.PI/2,y:34,L:2400,sp:20,ph:.49,pose:1,sc:1,off:[0,0]};
PPL.rec=[walker,{...walker,L:0,off:[24,-5]}, {...walker,L:0,pose:4},
  {...walker,L:0,act:{dl:0,t0:0,t1:3.2,sp:52,ax:-760,az:-800}}];
grid.build();
for(W.t=0;W.t<10;W.t+=.25)for(const q of PPL.rec){
  const p=pplPos(q,{});
  for(const dx of [-319,0,319])for(const dz of [-319,0,319])
    assert(grid.around(p.x+dx,p.z+dz).includes(q),'path bounds missed an actor');
}
const game=read('../../atlantic-city.html');
for(const f of ['g_attention','e_people','g_voice','g_life','g_mind','g2_finds','g5_time','h_tail'])
  assert(game.includes(read(f+'.js').trim()),'rebuild after editing '+f);
