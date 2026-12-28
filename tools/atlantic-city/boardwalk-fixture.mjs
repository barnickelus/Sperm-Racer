// A miniature boardwalk driven by the shipped geometry, pose and face code.
import vm from 'node:vm';
import {readFileSync} from 'node:fs';
import {createRequire} from 'node:module';
export const T=createRequire(import.meta.url)('../../three.min.js');
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
const peopleSrc=read('e3_muscle.js')+'\n'+read('e2b_paint87.js')+'\n'+read('e2_paint.js')+'\n'+read('e3_tables.js')+'\n'+read('e3_body.js')+'\n'+read('e3_figure.js')+'\n'+read('e5_slim.js')+'\n'+read('e6_base.js')+'\n'+read('e6_cora.js')+'\n'+read('e_people.js'), talkSrc=read('g_fresh.js')+'\n'+read('g_birds_lines.js');
// (the later years' clothes live with the later years' town: only the people are lifted out of that file)
const nowAll=read('g4_now.js'), nowSrc=nowAll.slice(nowAll.indexOf('  function personPartsWinter(kind, F){'),nowAll.indexOf('  const NC_TODAY={'))+'\n'+read('e4_cast.js').match(/  const castHex=.*/)[0]+'\n'+read('g4f_wear87.js');
const bwM=read('../../atlantic-city.html').match(/const bwM=.*$/m)[0];
export function boardwalk(){
  const camera=new T.PerspectiveCamera(55,1.3,1,500);
  camera.position.set(0,29,115);camera.lookAt(0,24,0);camera.updateMatrixWorld();
  const W={t:0,night:0,root:new T.Group(),era:'1927',quality:1};
  const u={uSpeaker:{value:new T.Vector3()},uTalk:{value:0},uBird:{value:new T.Vector4(0,1,47,1)},cameraPosition:{value:camera.position}};
  const clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),BW_U={uT:{value:0}};
  const people=[], acSpeech={}, IN={};
  const env={T,W,atob,Float32Array,camera,BW_U,acSpeech,IN,GATE:{},attention:{around:()=>people},
    bwG3:n=>{const c=new T.Color(n).convertSRGBToLinear();return 'vec3('+c.toArray().map(n=>n.toFixed(6))+')'},
    clamp,sm:(a,b,v)=>T.MathUtils.smoothstep(v,a,b),wrapA:v=>Math.atan2(Math.sin(v),Math.cos(v)),
    SURF_GLSL:read('g_surf.js').match(/const SURF_GLSL=`([\s\S]*?)`;/)[1], SURFU:{uSf:{value:new T.Vector4(0,290,18,30)}}, surfY:()=>0,
    eraTag:()=>W.era==='now' ? 'nw' : '27',OFFS:()=>W.era==='now',FALL:()=>false,CRASH:()=>false,Y32:()=>false,LATER:()=>false,BANTER:[],BANTER_29:[],BANTER_TRADE:[],Y29:()=>false,Y87:()=>false,TODAY:()=>W.era==='now'&&!!W.winter,NOW:()=>W.era==='now'};
  const api=vm.runInNewContext([bwM,talkSrc,peopleSrc,nowSrc,...['g_mind','g_drives','g_casting','g_cameo','g_focus'].map(p=>read(p+'.js')),
    '({acFocus,acCasting,acCameo,mindOf,drvFeel,PPL,crowdView,personGeo,CB,cbCan,cbBody,PPL_COVERAGE,PPL_THIN,PPL_VDECL,PPL_VTX,mindPut,pplTalk,pplManner,pplBeat})'].join('\n'),env);
  api.PPL.u=u;
  function citizen(id,kind,x){
    const q={kind,x,y:0,z:0,ph:.39*id,hd:0,sc:1,L:0,sp:0,off:[0,0],pose:0,
      gA:new T.InstancedBufferGeometry(),gi:0,speakerId:id,sk:[.88,.51,.29],hr:[.026,.016,.009],c1:[.24,.036,.05],c2:[.13,.115,.14],c3:[.56,.31,.12]};
    q.look=api.acCasting.look(q);
    function write(){
      const a=q.look;
      const attrs={aPose:[q.x,q.z,q.hd,q.y],aMove:[q.L,q.sp,q.ph,q.pose],aC1:q.c1,aC2:q.c2,aC3:q.c3,
        aSk:[...q.sk,q.sc],aOff:[...q.off,a.size+128*a.style,a.face+128*(a.detail+8*api.pplManner(q,a))],
        aHr:[...q.hr,id],aAct:[0,0,0,0],aAim:[0,0,0]};
      for(const [k,v] of Object.entries(attrs))q.gA.setAttribute(k,new T.InstancedBufferAttribute(Float32Array.from(v),v.length));
    }
    q.write=write;write();return q;
  }
  return {...env,...api,citizen,u,people};
}
