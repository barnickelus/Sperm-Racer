// node tools/atlantic-city/render-boardwalk.mjs OUTPUT.png [degrees] [face]
// See VOICES.md. Uses live geometry, animation GLSL and the Character X-ray
// contact sheet, with an offline OpenGL target in place of a browser.
import {T,boardwalk} from './boardwalk-fixture.mjs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {writeFileSync} from 'node:fs';
import sheet from '../../render-characters.js';
const [dest,angle='0',view]=process.argv.slice(2);
if(!dest?.endsWith('.png')||!Number.isFinite(+angle))throw Error('Expected OUTPUT.png [degrees] [face]');
const close=view==='face',width=close?288:226,height=close?300:392,cols=3;
const image=new Uint8Array(cols*width*height*2*3);
const frames=[],degrees=Number(angle)*Math.PI/180;
for(const [row,kind] of ['woman','man'].entries()){
  const {camera,W,BW_U,u,people,acFocus,citizen,personGeo,PPL_COVERAGE,PPL_FACE_MASK,PPL_VDECL,PPL_VTX,acSpeech,mindPut}=boardwalk();
  if(process.argv.includes("--touch"))W.quality=.55;
  const q=citizen(1,kind,0);
  q.ph=.31;
  Object.assign(q.look,{size:100,face:100,style:row,detail:row,hair:0,age:row?41:28});
  if(row){q.c1=[.05,.084,.136];q.c2=[.064,.086,.121];q.c3=[.09,.048,.04]}
  q.write();people.push(q);
  const bird={x:0,y:3,z:49};
  u.uBird.value.set(bird.x,bird.y,bird.z,1);
  camera.position.set(116*Math.sin(degrees),close?36.53:21,116*Math.cos(degrees));
  camera.lookAt(0,camera.position.y,0);camera.updateMatrixWorld();
  // Use a fixed scale. Lens avoidance moves the actor in depth when
  // orbiting behind the bird. Perspective would change pixels per unit.
  const y=close?6.7:22.55,x=y*width/height;
  W.t=BW_U.uT.value=.21;
  const centre=acFocus.position(q,bird,camera.position,new T.Vector3()).applyMatrix4(camera.matrixWorldInverse);
  camera.projectionMatrix.makeOrthographic(centre.x-x,centre.x+x,y,-y,1,500);
  const g=personGeo(kind,false);
  const decl=PPL_VDECL.replace(/attribute (\w+) (?!aPS;)/g,'uniform $1 ');
  const vs='uniform float uT;\n'+decl+'\nvarying vec3 N; void main(){vec3 bp=position,hn=normal;'+PPL_VTX()+
    'gl_Position=projectionMatrix*modelViewMatrix*vec4(bp,1.); N=normalMatrix*hn;}';
  // Neutral light isolates the silhouette, material slots and differences in pose.
  const fs=PPL_COVERAGE+`varying vec3 N;varying vec4 vPC;
    void main(){${PPL_FACE_MASK}float d=dot(normalize(N),normalize(vec3(-.49,.66,.72)));
      vec3 c=pow(vPC.rgb,vec3(.4545))*(.69+.22*smoothstep(-.19,.13,d)+.18*max(0.,d));
      gl_FragColor=vec4(c,1.);}`;
  function mesh(geo,vs,fs,vals){
    const attrs=Object.entries(geo.attributes).map(([k,a])=>[k,a.itemSize,Array.from(a.array)]);
    return {vs,fs,attrs,index:Array.from(geo.index.array),
      uniforms:Object.fromEntries(Object.entries(vals).map(([k,{value:v}])=>[k,v.toArray?v.toArray():v]))};
  }
  // Base, detailed, reacting and a fourth control of the exact same
  // reaction without extra face detail. The control is measured off-sheet.
  for(let i=0;i<=cols;i++){
    if(i===1){
      u.uSpeaker.value.set(1,0,0);
      acSpeech.performance={person:q,drives:[.2,.3,.6,.4,.7,.4,.3,.66]};
      for(let k=0;k<22;k++){W.t=BW_U.uT.value=.01*k;acFocus.tick(bird)}
      if(acFocus.status?.id!==1)throw Error('Face did not mount');
    }
    if(i===2){
      q.act={id:row?12:13,t0:0,t1:3,dl:0,ax:0,az:0,sp:0};
      mindPut(q);u.uSpeaker.value.z=.18;
      W.t=BW_U.uT.value=.56;acFocus.tick(bird);
    }
    if(i===3){u.uFaceId.value=0;u.uFaceMix.value=0}
    const values={...u,...BW_U};
    for(const [k,a] of Object.entries(q.gA.attributes))values[k]={value:Array.from(a.array)};
    const draws=[mesh(g,vs,fs,values)];
    if(i===1||i===2){
      const patch=W.root.children[0].children[0];
      draws.push(mesh(patch.geometry,patch.material.vertexShader,patch.material.fragmentShader,patch.material.uniforms));
    }
    frames.push({draws,mv:camera.matrixWorldInverse.elements,projection:camera.projectionMatrix.elements,
      normal:new T.Matrix3().getNormalMatrix(camera.matrixWorldInverse).elements,cam:camera.position.toArray()});
  }
  // Freeze the detailed poses, changing coverage alone.
  const start=frames.length-4;
  for(const i of [1,2]){
    const f=frames[start+i];
    frames.push({...f,draws:f.draws.map(d=>({...d,uniforms:{...d.uniforms,uFaceMix:.5}}))});
  }
  acFocus.reset();
}
const proc=spawnSync('python3',[fileURLToPath(new URL('render-gl.py',import.meta.url))],{
  input:JSON.stringify({frames,width,height}),maxBuffer:32*1024*1024});
if(proc.status!==0)throw Error(proc.stderr?.toString()||String(proc.error));
const size=width*height*3;
if(proc.stdout.length!==frames.length*size)throw Error('Incomplete render');
// The first scanline below the chin is defined in world coordinates.
// Match the exact pose and camera so a one-pixel change in a cuff fails.
const eyeLevel=close?36.53:21,span=close?13.4:45.1;
const scanline=Math.ceil(height*(.5+(eyeLevel-33.6)/span));
const pixels=i=>proc.stdout.subarray(i*size,(i+1)*size);
const reports=[];
for(let row=0;row<2;row++){
  for(let i=0;i<cols;i++)sheet.paste(image,width*cols,pixels(row*6+i),width,height,i*width,row*height);
  for(const [label,from,to] of [['standing',0,1],['reacting',3,2]]){
    const a=pixels(row*6+from),b=pixels(row*6+to);
    const mid=pixels(row*6+to+3);
    let face=0,body=0,first=null,midDetail=0;
    for(let i=0;i<size;i+=3){
      const atBase=mid[i]===a[i]&&mid[i+1]===a[i+1]&&mid[i+2]===a[i+2];
      const atDetail=mid[i]===b[i]&&mid[i+1]===b[i+1]&&mid[i+2]===b[i+2];
      if(!atBase&&!atDetail)throw Error('Invalid coverage at pixel '+i/3);
      if(!atBase)midDetail++;
      if(a[i]===b[i]&&a[i+1]===b[i+1]&&a[i+2]===b[i+2])continue;
      const y=Math.floor(i/(width*3));
      if(y<scanline){face++;continue}
      if(!first)first=[i/3%width,y];
      body++;
    }
    const result={actor:row?'man':'woman',pose:label,angle:+angle,facePixelsChanged:face,midDetail,bodyPixelsChanged:body};
    if(body||(face>32&&(!midDetail||midDetail===face))||(!face&&Math.cos(degrees)>.7))throw Error(JSON.stringify({...result,first}));
    reports.push(result);
  }
}
console.log(JSON.stringify(reports));
writeFileSync(dest,sheet.png(width*cols,height*2,image));
console.log('Character X-ray, each row shows base, focused, reacting.',dest);
