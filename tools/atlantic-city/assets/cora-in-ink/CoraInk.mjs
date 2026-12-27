// Cora • three-dimensional ink rendering for Three.js r180.
import * as T from 'three';
const vs = `
#include <common>
#include <skinning_pars_vertex>
uniform vec3 sun;
uniform float width;
uniform float sizeScale;
varying vec2 st;
varying vec3 vn;
varying vec3 eye;
varying float height;
varying float inkLight;
void main(){
 #include <beginnormal_vertex>
 #include <skinbase_vertex>
 #include <skinnormal_vertex>
 #include <begin_vertex>
 #include <skinning_vertex>
 vec4 mv=modelViewMatrix*vec4(transformed,1.);
 vec3 V=normalize(-mv.xyz);
 vec3 N=normalize(normalMatrix*objectNormal);
 vn=N; eye=V; st=uv; height=position.y;
 float d=dot(N,sun);
 inkLight=smoothstep(-.68,.64,d);
 #ifdef EDGE
  // Scale by projected model size. The light-facing contour approaches a hairline.
  float amount=mix(1.47,.105,pow(inkLight,.87));
  float face=step(.624,uv.x)*(1.-step(.5,uv.y));
  float hand=smoothstep(.374,.445,abs(position.x));
  float detail=1.-.31*face-.53*hand;
  vec3 side=N-V*dot(N,V);
  float span=min(sizeScale,1.85*(projectionMatrix[3][3]>.5?1.:abs(mv.z))/projectionMatrix[1][1]);
  mv.xyz+=side*width*amount*detail*span;
  mv.z-=.0028*sizeScale;
 #endif
 gl_Position=projectionMatrix*mv;
}`;
const fill = `
uniform vec3 sun;
uniform sampler2D atlas;
uniform float blink;
uniform float width;
varying vec2 st;
varying vec3 vn;
varying vec3 eye;
varying float height;
void main(){
 vec3 N=normalize(vn),V=normalize(eye);
 float f=step(.624,st.x)*(1.-step(.5,st.y));
 float h=step(.624,st.x)*step(.62,st.y);
 vec3 albedo=texture2D(atlas,st).rgb;
 if(f>.5&&st.y>.172&&st.y<.23&&blink>.001){
  vec2 q=st;q.y=.204+(st.y-.204)/(1.-.72*blink);
  vec3 raised=texture2D(atlas,vec2(st.x,clamp(q.y,.174,.23))).rgb;
  vec3 shut=texture2D(atlas,st+vec2(0.,.34)).rgb;
  albedo=mix(albedo,mix(raised,shut,smoothstep(.52,.93,blink)),smoothstep(.172,.183,st.y)*(1.-smoothstep(.213,.23,st.y)));
 }
 float ndl=dot(N,sun);
 float nv=max(0.,dot(N,V));
 float key=smoothstep(-.11,.005,ndl);
 float halfTone=smoothstep(.38,.76,ndl);
 vec3 low=vec3(.48,.305,.365)*(.90+.18*ndl)+vec3(.033,.014,.029);
 vec3 high=vec3(.86,.75,.715)+vec3(.285,.27,.23)*halfTone;
 vec3 tones=mix(low,high,key);
 tones+=vec3(.29,.17,.145)*smoothstep(-.72,-.18,ndl)*(1.-key);
 vec3 col=albedo*tones;
 col+=vec3(.008,.004,.013)*(1.-key);
 // Reflected warmth along the underside and a sliver of sun on the lit rim.
 float rim=1.-smoothstep(.07,.39,nv);
 col+=rim*(.12+.48*smoothstep(.04,.78,ndl))*vec3(.45,.24,.113)*(.72-.37*f);
 float streak=dot(N,normalize(V+sun));
 float shine=smoothstep(.78,.99,streak)*smoothstep(.64,.73,st.y)*(1.-smoothstep(.765,.81,st.y));
 col+=vec3(.045,.019,.009)*shine*h;
 col+=vec3(.064,.037,.021)*smoothstep(.965,.986,streak)*(1.-f)*(1.-h);
 // Fine internal turn of form, with the strongest accent on the unlit side.
 float edge=(1.-smoothstep(.016,.15,nv))*(1.-smoothstep(-.32,.17,ndl));
 col=mix(col,vec3(.032,.012,.031),.69*edge*smoothstep(0.,.004,width));
 if(height>1.43 && height<1.521 && st.x<.624)col*=mix(vec3(1.),vec3(.56,.37,.4),smoothstep(1.43,1.48,height));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`;
const stroke = `
varying float inkLight;
varying vec3 eye;
varying vec3 vn;
varying vec2 st;
void main(){
 if(st.x>.624 && st.y>.62 && dot(normalize(vn),normalize(eye))>.055)discard;
 gl_FragColor=vec4(mix(vec3(.018,.007,.023),vec3(.19,.052,.04),inkLight*inkLight),1.);
 #include <colorspace_fragment>
}`;
export function inkCora(actor,{weight=1,light=new T.Vector3(-.9,.68,.45)}={}){
 const mesh=actor.root.getObjectByName('Cora_Bather'),original=mesh.material;
 if(original.map.anisotropy<8){original.map.anisotropy=8;original.map.needsUpdate=true;}
 const lid=actor.root.getObjectByName('LeftLid');
 const u={atlas:{value:original.map},blink:{value:0},sun:{value:new T.Vector3()},sizeScale:{value:1},width:{value:.0061*weight}};
 const base=new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:fill});
 const edge=new T.ShaderMaterial({uniforms:u,vertexShader:vs,fragmentShader:stroke,side:T.BackSide,defines:{EDGE:1}});
 const lines=new T.SkinnedMesh(mesh.geometry,edge);
 lines.visible=weight>0;
 lines.name='Cora_Contour';lines.bind(mesh.skeleton,mesh.bindMatrix);
 lines.frustumCulled=mesh.frustumCulled;lines.boundingSphere=mesh.boundingSphere;
 lines.renderOrder=mesh.renderOrder+1;
 mesh.material=base;mesh.add(lines);
 function sync(renderer,scene,camera){
  u.sun.value.copy(light).transformDirection(camera.matrixWorldInverse);
  u.sizeScale.value=mesh.matrixWorld.getMaxScaleOnAxis();
  u.blink.value=T.MathUtils.clamp(Math.abs(lid.rotation.x)/.48869,0,1);
 }
 const prev=mesh.onBeforeRender;mesh.onBeforeRender=lines.onBeforeRender=sync;
 return {
  light,
  set weight(k){u.width.value=.0061*Math.max(0,k);lines.visible=k>0&&!base.wireframe},
  set wireframe(flag){base.wireframe=flag;lines.visible=!flag&&u.width.value>0},
  dispose(){mesh.remove(lines);mesh.material=original;mesh.onBeforeRender=prev;base.dispose();edge.dispose()}
 };
}
