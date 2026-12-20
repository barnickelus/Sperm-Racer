// Original 1927 figure studies. Dimensions in centimetres, +Z forward.
// One merged surface per moving part. Every instance owns its material and buffers.
const acFigure=(()=>{
  const PI=Math.PI, tau=2*PI, {cos,sin,sqrt,abs,exp,pow}=Math;
  const limit=(v,l,h)=>Math.max(l,Math.min(h,v));
  const sat=v=>limit(v,0,1);
  const mix=(a,b,t)=>a+(b-a)*t;
  const tint=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
  const rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255].map(x=>x/255)};
  const ink=rgb('#20161f'), ivory=rgb('#fff4d9'), gold=rgb('#efc072'), jet=rgb('#120f1a');
  const vertexShader=`
    attribute vec4 paint, flex;
    attribute vec3 eye;
    uniform vec4 motion;
    uniform vec2 brow, grip, lips;
    varying vec4 dye;
    varying vec3 N, lens;
    void main(){
      vec3 p=position;
      p.y+=flex.x*motion.x + flex.y*motion.y + flex.z*motion.z + flex.w*motion.w;
      p.z+=flex.x*motion.x*.12;
      if(eye.z>1.5 && eye.z<2.5) p.y+=brow.x*eye.x+brow.y*eye.y;
      if(eye.z>3.5){
        p=position;
        float bend=grip.x*(1.-grip.y*step(flex.y,1.5));
        p.y+=6.*bend*bend*flex.x;
        p.z-=5.25*bend*flex.x;
      }else if(eye.z>2.5)p.x*=1.0-.13*brow.y+.1*lips.x-.26*lips.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      N=normalMatrix*normal; dye=paint; lens=eye;
      if(eye.z>.5 && eye.z<1.5)lens.y+=flex.y*motion.y+flex.z*motion.z;
    }`;
  const fragmentShader=`
    uniform vec3 iris;
    uniform vec2 gaze;
    uniform float lightLevel;
    varying vec4 dye;
    varying vec3 N, lens;
    void main(){
      vec3 n=normalize(N);
      if(!gl_FrontFacing)n=-n;
      vec3 L=normalize(vec3(-.49,.66,.72));
      float d=dot(n,L);
      float fill=.61+.27*smoothstep(-.42,.36,d)+.23*max(0.,d);
      float rim=pow(max(0.,1.-abs(n.z)),3.);
      vec3 c=dye.rgb*fill;
      c*=mix(vec3(.88,.85,.97),vec3(1.,.99,.98),smoothstep(-.32,.38,d));
      float gloss=pow(max(0.,dot(n,normalize(L+vec3(0.,0.,1.)))),23.);
      c+=vec3(1.,.89,.72)*(gloss*dye.a+rim*(.06+dye.a*.36)*max(0.,n.x));
      c*=.64+.36*smoothstep(.015,.22,abs(n.z));
      if(lens.z>.5 && lens.z<1.5){
        vec2 p=lens.xy-gaze;
        float r=length(p);
        vec3 disc=mix(iris*1.45,iris*.52,smoothstep(-.62,.38,p.y));
        float a=atan(p.y,p.x+.00001);
        disc*=.93+.06*sin(a*29.+r*4.)+.05*cos(a*51.-r*3.);
        disc+=vec3(.1,.067,.04)*smoothstep(.33,.48,r)*(1.-smoothstep(.5,.62,r));
        disc=mix(vec3(.078,.054,.069),disc,smoothstep(.28,.35,r)*(1.-smoothstep(.54,.61,r)));
        c=mix(c,disc,1.-smoothstep(.60,.66,r));
        c=mix(c,vec3(1.),1.-smoothstep(.075,.118,length(p-vec2(-.21,.24))));
        c+=vec3(.50)*(1.-smoothstep(.01,.07,length(p-vec2(.23,-.27))));
      }
      gl_FragColor=vec4(c*lightLevel,1.);
    }`;

  // The eyes' own life: where they rest, when they dart away and come back, the
  // small jumps of a held gaze, and blinks that are never on a beat. A fast
  // movement takes longer the further it goes. One blink in nine is a double,
  // one in eight is half closed, and the lid falls faster than it rises. The
  // timings follow the eye-motion study in Humanoit (MIT), rewritten for this rig.
  // Same seed, same steps: same eyes.
  function eyeLife(seed){
    let g=(seed*4294967296)>>>0, l=(g^0xa45ce7)>>>0;
    const roll=()=>(g=(Math.imul(g,1664525)+1013904223)>>>0)/4294967296;
    const lid=()=>(l=(Math.imul(l,1664525)+1013904223)>>>0)/4294967296;
    const ease=(a,b,v)=>{const u=sat((v-a)/(b-a));return u*u*(3-2*u)};
    const phase=roll()*tau;
    let t=0, x=0,y=0, fromX=0,fromY=0, toX=0,toY=0, moved=0,takes=.1;
    let glance=.52, away=false, micro=.26, jx=0,jy=0;
    let blinkAt=1.7+.65*lid(), speed=1, depth=1, repeat=false, done=0;
    const out={x:0,y:0,blink:0};
    function dart(u,v){fromX=x;fromY=y;toX=u;toY=v;moved=t;takes=.061+.123*sqrt(Math.hypot(u-x,v-y))}
    return function step(dt,calm=1){
      dt=limit(dt,0,.066); t+=dt;
      if(t>=glance){
        away=!away||roll()<.18;
        if(away){dart((roll()<.5?-1:1)*(.135+.245*roll()),.3*roll()-.19);glance=t+(.48+.79*roll())}
        else{dart((roll()-.5)*.058,(roll()-.5)*.042);glance=t+(1.08+1.85*roll())*calm}
      }
      const k=ease(moved,moved+takes,t);
      x=mix(fromX,toX,k);y=mix(fromY,toY,k);
      if(t>=micro){jx=(roll()<.5?-1:1)*.0155;jy=(roll()<.5?-1:1)*.012;micro=t+.27+.76*roll()}
      const fade=exp(-2.6*dt);jx*=fade;jy*=fade;
      let b=(t-blinkAt)/speed, blink=0;
      if(b>=.39){
        // Schedule the next: straight after for a double, otherwise 1.6 to 6.2 s on.
        const double=!repeat&&lid()<.11;
        blinkAt+=.39*speed+(double?.105+.12*lid():(1.63+2.42*lid()+2.13*lid())*calm);
        speed=.88+.25*lid();depth=!repeat&&!double&&lid()<.13?.56+.24*lid():1;
        repeat=double;done=0;b=(t-blinkAt)/speed;
      }
      if(b>0){
        // A slow frame must not step over the moment the lids meet.
        if(!done&&b>.131){b=.131;blinkAt=t-b*speed}
        if(b>=.098)done=1;
        blink=depth*ease(0,.098,b)*sat(1-.91*ease(.131,.302,b)-.09*ease(.215,.39,b));
      }
      out.x=x+jx+.0037*sin(3.2*t+phase)+.0022*sin(6.7*t);
      out.y=y+jy+.0031*sin(4.7*t)+.002*cos(2.3*t+phase)-.055*blink;
      out.blink=blink;
      return out;
    };
  }

  // Smooth cross sections and strand centre lines, interpolated through control points.
  function spline(rows,u){
    const i=Math.min(rows.length-2,Math.floor(u)),t=u-i;
    const a=rows[Math.max(0,i-1)],b=rows[i],c=rows[i+1],d=rows[Math.min(rows.length-1,i+2)];
    return b.map((v,j)=>v+.5*t*(c[j]-a[j]+t*(2*a[j]-5*v+4*c[j]-d[j]+t*(3*(v-c[j])+d[j]-a[j]))));
  }
  function make(...args){
    const parts=assemble(...args);
    let step;do{step=parts.next()}while(!step.done);
    return step.value;
  }
  // Game consumes one section per frame. No GPU resources are uploaded until
  // the finished group is added to the scene. Auditions consume all at once.
  function* assemble(T,a,pal,compact=false,faceOnly=false){
    const V=T.Vector3, root=new T.Group(), f=!!a.fem;
    const [skin,baseHair,cloth,trim]=pal.map(rgb);
    const age=sat((a.age-30)/48),hair=tint(baseHair,ivory,age*age*.49);
    const blush=tint(skin,rgb('#b53c44'),f?.45:.26),shade=tint(skin,ink,.32);
    const lip=f?rgb('#9d203c'):tint(skin,rgb('#792f35'),.61);
    const seam=tint(cloth,jet,.42), piping=tint(cloth,ivory,.24),hat=a.style%2===1;
    const iris=rgb(a.eyes<.32?'#557565':a.eyes<.72?'#704330':'#486782');
    // Declared before the face-only build returns: pose() is shared by both.
    let last=NaN, eyeTime=NaN;
    const eyeMove=eyeLife(a.eyes*.61+a.part*.37+.011);
    const uni={grip:{value:new T.Vector2()},motion:{value:new T.Vector4()},brow:{value:new T.Vector2()},gaze:{value:new T.Vector2()},lips:{value:new T.Vector2()},
      iris:{value:new V(...iris)},lightLevel:{value:1}};
    const mat=new T.ShaderMaterial({uniforms:uni,vertexShader,fragmentShader,side:T.DoubleSide});
    const pieces=[];
    let pos,col,flx,indices,eyes;
    function begin(){pos=[];col=[];flx=[];indices=[];eyes=[]}
    function finish(parent,x,y,z,name){
      const g=new T.BufferGeometry();
      for(const [key,arr,n] of [['position',pos,3],['paint',col,4],['flex',flx,4],['eye',eyes,3]])
        g.setAttribute(key,new T.Float32BufferAttribute(arr,n));
      g.setIndex(indices); g.computeVertexNormals();g.computeBoundingSphere();g.boundingSphere.radius+=3;
      const mesh=new T.Mesh(g,mat);mesh.name=name;parent.add(mesh);mesh.position.set(x,y,z);
      pieces.push(mesh);return mesh;
    }
    const zero=[0,0,0,0],none=[0,0,0];
    function grid(n,m,fn,color,shine=.03,wrap=false){
      const base=pos.length/3, stride=n+(wrap?0:1);
      for(let j=0;j<=m;j++)for(let i=0;i<stride;i++){
        const [x,y,z,c=color,g=shine,k=zero,e=none]=fn(i/n,j/m);
        pos.push(x,y,z);col.push(c[0],c[1],c[2],g);flx.push(...k);eyes.push(...e);
        if(j<m&&i<n){
          const b=base+j*stride+i,r=b+(i===n-1&&wrap?1-n:1);
          indices.push(b,r,b+stride,r,r+stride,b+stride);
        }
      }
    }
    function oval(x,y,z,w,h,d,c,g=.06,n=compact?8:12,tilt=0){
      grid(n,Math.max(4,n>>1),(u,v)=>{
        const t=tau*u,k=PI*(v-.5),X=w*sin(t)*cos(k),Y=h*sin(k);
        return [x+X*cos(tilt)-Y*sin(tilt),y+Y*cos(tilt)+X*sin(tilt),z+d*cos(t)*cos(k)];
      },c,g,true);
    }
    function loft(rows,c,n=compact?12:20,fn=null,g=.025){
      grid(n,rows.length-1,(u,v)=>{
        const [y,w,d,z=0,x=0]=rows[Math.round(v*(rows.length-1))],t=tau*u;
        const p=[x+w*sin(t),y,z+d*cos(t)];
        return fn?fn(p,t,v):p;
      },c,g,true);
    }
    // A tapered swept tube with a transported frame for curved locks and fingers.
    function sweep(points,c,gloss=.04,n=6,steps=compact?2:3,flat=1){
      let axis=new V(0,0,1),x,y,point,r;
      const last=points.length-1;
      grid(n,steps*last,(u,v)=>{
        if(u===0){
          const k=v*last,p=spline(points,k),lo=spline(points,Math.max(0,k-.005)),hi=spline(points,Math.min(last,k+.005));
          const along=new V(hi[0]-lo[0],hi[1]-lo[1],hi[2]-lo[2]).normalize();
          if(abs(axis.dot(along))>.99)axis=new V(0,1,0);
          x=new V().crossVectors(along,axis).normalize();
          axis=y=new V().crossVectors(x,along).normalize();point=p;r=Math.max(.004,p[3]);
        }
        const s=sin(u*tau)*r,b=cos(u*tau)*r*flat;
        return [point[0]+s*x.x+b*y.x,point[1]+s*x.y+b*y.y,point[2]+s*x.z+b*y.z];
      },c,gloss,true);
    }
    const sides=[-1,1];
    const jaw=a.jaw-.5, cheek=(a.size-100)/21;
    const chin=(f?0:.37)+jaw*.47, fullness=.27*cheek;
    const mouthWidth=(f?2.49:2.72)+a.part*.34;
    const bridge=(f?.74:.88)+.41*a.nose;
    // Separate the chin pad from the mandibular angle. The cheek turns
    // under the zygomatic arch, well above the angle of the jaw.
    const faceRows=[[-10.45,.09,.12,4.66],[-10.24,1.46+chin,1.88,3.53],
      [-9.63,2.87+chin,3.37,2.63],[-8.51,3.97+chin,4.35,1.96],
      [-7.32,4.89+chin+fullness,5.37,1.36],[-5.87,5.68+chin+fullness,6.44,1],
      [-3.86,6.49+fullness,7.37,.48],[-2.12,7.04+fullness,7.91,.05],
      [-.74,7.23+fullness*.39,8.09,.02],[.79,7.16,8.31,.02],[2.36,7.24,8.59,0],
      [4.97,7.37,8.73,-.36],[7.45,6.57,7.36,-.85],[9.3,4.39,5.16,-1],[10.42,.1,.1,-1]];
    function section(y){
      let i=0;while(i<faceRows.length-2&&faceRows[i+1][0]<y)i++;
      return spline(faceRows,i+sat((y-faceRows[i][0])/(faceRows[i+1][0]-faceRows[i][0])));
    }
    const gap=3.12+.38*(a.nose-.5),nw=.89+.35*a.nose;
    function gauss(x,y,w,h){return exp(-x*x/(w*w)-y*y/(h*h))}
    function plane(x,y,row=section(y)){
      const X=abs(x),e=X-gap;
      return row[3]+row[2]*sqrt(Math.max(0,1-pow(Math.min(1,X/row[1]),2.47)))
        +bridge*gauss(X,y+1.34,.75*nw,2.53)
        +(.57+.22*a.nose)*gauss(X,y+2.69,.73*nw,1.68)
        +(1.08+.32*a.nose)*gauss(X,y+3.38,.92*nw,.71)
        +.66*gauss(X-1.02*nw,y+3.76,.52,.53)+.18*gauss(x,y+3.94,.27,.36)
        -.16*gauss(X-1.35*nw,y+3.54,.29,.39)
        -.59*gauss(e,y-.34,2.19,1.34)+.34*gauss(e,y-1.74,2.5,.81)
        +.22*gauss(e,y+.94,1.73,.41)
        +(.61+fullness*.58)*gauss(e-.73,y+2.31,2.1,1.59)
        -.21*gauss(e-1.76,y+4.69,1.37,1.61)
        +.11*gauss(X-.31,y+4.94,.18,.64)
        +.55*gauss(x,y+5.98,2.68,1.47)-.22*gauss(X-mouthWidth,y+6.06,.5,.51)
        -.17*gauss(x,y+7.39,1.26,.44)+.63*gauss(x,y+8.91,1.91+chin,.96);
    }
    begin();
    const nx=compact?48:108,ny=compact?36:84;
    grid(nx,ny,(u,v)=>{
      const y=mix(-10.45,10.42,v),row=section(y),t=(u-.5)*tau;
      // More meridians around the nose, fewer behind the ears.
      const angle=t-.44*sin(t),x=sin(angle)*row[1],X=abs(x),e=X-gap;
      const front=cos(angle)>0,z=front?plane(x,y,row):row[3]+row[2]*cos(angle);
      let c=skin;
      if(front){
        c=tint(c,blush,.53*gauss(e-1.1,y+2.75,2.32,1.62)+.38*gauss(x,y+3.5,1.3,.7));
        c=tint(c,ink,(f?.38:.29)*gauss(e,y-.58,2.22,1.09)+.20*gauss(X-1.22,y+2.05,.61,1.55)+
          .23*gauss(x,y+4.06,1.52,.43)+.23*gauss(x,y+7.38,1.46,.43)+age*.19*gauss(e,y+1.29,1.94,.46));
        // Soft occlusion at the hairline, under the malar plane, beside
        // the alae and in the trough between lower lip and chin.
        c=tint(c,shade,.37*gauss(e-1.53,y+4.48,1.48,1.43)+.48*gauss(X-1.43*nw,y+3.81,.27,.43)
          +.24*gauss(x,y+7.29,1.69,.31)+.61*sat((y-3.6+X*.23)/2.82)
          +(.1+age*.33)*gauss(X-1.56+.46*(y+4.1),y+5.14,.22,1.14));
        c=tint(c,ivory,.12*gauss(e-.4,y+1.59,1.46,.42)+.13*gauss(x,y+2.58,.35,1.47));
        if(!f)c=tint(c,jet,sat((-y-4.7+.21*X)*.052));
      }
      return [x,y,z,c,.065,[-.8*sat((-y-5.92)/1.98),0,0,.24*gauss(e,y+2.37,2.18,1.62)]];
    },skin,0,true);
    yield;
    function mark(points,c,shine=.025){
      sweep(points.map(([x,y,r])=>[x,y,plane(x,y)+.056,r]),c,shine,5,4,.64);
    }
    for(const s of sides){
      if(!faceOnly){
      oval(s*7.21,-1.2,-.31,1.12,2.19,1.02,skin,.035,12,-s*.15);
      oval(s*7.5,-1.12,.42,.61,1.43,.38,shade);
      oval(s*7.35,-1.68,.79,.31,.72,.19,skin);
      }
      mark([[s*.37,-3.92,.02],[s*.69*nw,-3.8,.115],[s*1.09*nw,-3.93,.047]],tint(ink,shade,.2));
      if(age>.18){
        mark([[s*1.48,-4.1,.008],[s*2.49,-5.11,.022+.033*age],[s*2.9,-6.61,.005]],tint(skin,ink,age*.38));
        mark([[s*2.06,-1.12,.006],[s*3.37,-1.48,.035*age],[s*4.9,-1.07,.006]],tint(skin,ink,age*.33));
      }
      // Sclera, lashes and waterline all meet on the same eyelid at blink.
      const ew=(f?1.73:1.59)+.25*(a.eyes-.5), eh=(f?.9:.78)+.17*(a.eyes-.5);
      function lid(t,v,offset=0){
        const w=pow(Math.max(0,1-t*t),.72),x=s*(gap+t*ew);
        const mid=.17*t+.014,sag=eh*w*(v*1.47-.62-.19*t*(v-.45)),y=mid+sag;
        const z=plane(x,mid)+.195+(.61-.53*(v-.5)**2)*w;
        return [x,y,z+offset,w,sag];
      }
      grid(24,8,(u,v)=>{
        const t=s*(u*2-1),[x,y,z,w,k]=lid(t,v);
        return [x,y,z,tint(ivory,shade,.14+.47*v**4+.4*(1-w)),.01,[0,-k,k,0],[s*t*ew,k,1]];
      },ivory);
      for(const upper of [0,1]){
        // A flesh rim turns back from each waterline into the socket.
        // Blink, surprise and squint share the sclera's boundary weights.
        grid(compact?16:32,compact?3:6,(u,v)=>{
          const t=s*(2*u-1),[x,y,z,w,k]=lid(t,upper);
          const run=(upper?.53:-.38)*w*v,edge=y+run;
          const surface=plane(x,edge)+.016;
          const c=tint(skin,upper?ink:blush,(upper?.19+.23*v**3:.24*(1-v))+.1*age);
          return [x,edge,mix(z,surface,v)+.085*sin(PI*v)*w,c,.048,[0,-k*(1-v),k*(1-v),0]];
        },skin);
        grid(28,2,(u,v)=>{
          const t=s*(2*u-1),[x,y,z,w,k]=lid(t,upper,.039);
          return [x,y+(v-.45)*(upper?(f?.19:.115)*(.9+t*.38):.066)*(.46+w),z,upper?jet:ink,.02,[0,-k,k,0]];
        },ink);
      }
      if(f){
        for(let j=0;j<6;j++){
          const t=.22+j*.14;
          grid(2,4,(u,v)=>{
            const [x,y,z,w,k]=lid(t,1,.053);
            return [x+s*v*(.19+.048*j)+(u-.5)*.17*(1-v),y+v*(.12+v*.27),z+v*.32,jet,.03,[0,-k-v*.42,k,0]];
          },ink);
        }
      }
      const fold=tint(ink,skin,.4);
      mark([[s*1.26,.27,.009],[s*2.35,1.09,.055],[s*3.93,1.28,.046],[s*5.12,.61,.004]],fold);
      grid(25,3,(u,v)=>{
        const t=s*(u-.5)*2,x=s*(gap+2.38*t);
        const y=2.13+.43*(a.brow-.5)+.72*sin((t+1)*1.4)-.23*t+
          (v-.5)*(f?.43:.71)*pow(Math.max(.001,1-t*t),.42)*(1-.48*t);
        return [x,y,plane(x,y)+.19,tint(hair,jet,.57),.03,[0,0,.48,0],[-t,s*.24,2]];
      },ink);
    }
    if(a.detail===0){const x=4.62,y=-2.2;oval(x,y,plane(x,y),.14,.14,.09,ink)}
    // Inner mouth, teeth and two separate lip rims. Flex moves the corners less than the jaw.
    for(const layer of ['inner','teeth','upper','lower']){
      grid(32,5,(u,v)=>{
        const t=u*2-1,w=Math.max(.001,1-t*t),x=t*mouthWidth;
        let y=-6.01+.068*cos(t*PI*2)-.065*t*t,k=0,h=.09,c=jet;
        const thick=(f?.94:.68)*(1-age*.21);
        if(layer==='upper'){y+=v*thick*(.56+.27*gauss(abs(t)-.31,0,.23,1))*w;k=.105*w;h=.28+.24*sin(v*PI);c=tint(lip,ink,.18)}
        if(layer==='lower'){y-=(.79*(1-v)*thick+.07)*w;k=-.87*w;h=.26+.29*sin(v*PI);c=lip}
        if(layer==='inner'){y-=.11*(1-v)*w;k=-(1-v)*.96*w+.11*w*v;h=.18}
        if(layer==='teeth'){y-=.038*(1-v)*w;k=(.09-.39*(1-v))*w;h=.215;c=tint(ivory,shade,.12+.48*abs(t)**3)}
        return [x,y,plane(x,y)+h*w+.045,c,layer==='lower'?.28:.04,[k,0,0,t*t*.68],[0,0,3]];
      },ink);
    }
    yield;
    if(faceOnly){
      const patch=finish(root,0,0,0,'expression');
      patch.frustumCulled=false; // world position comes from the crowd vertex shader
      return {root,pieces,pose,uniforms:uni,triangles:patch.geometry.index.count/3,
        dispose(){root.parent?.remove(root);patch.geometry.dispose();mat.dispose()}};
    }
    // Finger waves around a shaped hairline, swept into a coil at the temple.
    const glint=tint(hair,ivory,.12),deep=tint(hair,jet,.34),part=a.hair===3?-1:1;
    grid(48,17,(u,v)=>{
      const t=u*tau,front=sat((cos(t)-.11)*1.36);
      const edge=!f&&a.hair===1?6.84:5.46;
      const cut=mix(f?-6.15:-3.61,edge+.67*sin(t*2)*part,front);
      const k=mix(Math.asin(cut/11.5),PI/2,v),w=cos(k),wave=.18*sin(15*t+4*v);
      const y=11.37*sin(k),row=section(y);
      const x=Math.max((8.43+wave)*w,row[1]+.38)*sin(t);
      const z=-.76+(11.07+wave)*cos(t)*w;
      return [x,y,cos(t)>0&&y<10.1?Math.max(z,plane(x,y,row)+.24):z,tint(deep,hair,.57+wave*1.9),.16];
    },hair,.09,true);
    function lock(P,r){
      const points=P.map(([x,y,z,w])=>[x*part,y,z,w*r]);
      sweep(points,hair,.235,compact?6:11,compact?2:4,.87);
      if(!compact)for(const b of [-.43,-.21,.11,.27,.46]){
        sweep(points.map(([x,y,z,w],i)=>[x,y+b*w,z+w*.87*sqrt(1-b*b),(i===0||i===points.length-1)?.004:.022]),glint,.19,4,4);
      }
    }
    if(!hat&&(f||a.hair!==1)){
      const drop=a.hair===2?1.36:0;
      for(let i=0;i<(f?3:4);i++){
        const off=i*.77;
        lock([[4,7+off,6-off,.26],[1,7.5+off,8-off*.55,1.26],[-2.6,6.32+off-drop,8.55-off*.53,1.26],
          [-5.4,6.48+off-drop*.7,6.42-off*.41,1.43],[-7.28,5.31+off,3.6,1.29],[-7.33,3.6,.6,.25]],f?1.12:1);
      }
      if(f)lock([[-4.8,7,6.55,.86],[-5.02,5.47,7.21,1],[-4.06,4.53,8.23,.72],[-3.16,4.81,8.48,.49],[-3.25,5.39,8.72,.25],[-3.76,5.39,8.8,.02]],1);
      lock([[3.51,7.46,6.16,.4],[5.31,7.32,6.34,1.49],[7.1,5.12,4.33,1.43],[7.5,2.14,2,.5]],1);
    }
    if(f)for(const s of sides){
      for(let i=0;i<(a.hair===2?2:3);i++){
        const h=3.58-3.32*i,ox=s*(.69*sin(i*1.6)+.34);
        lock([[6.46*s,h+1,3.23,.17],[7.76*s+ox,h+.61,3.13,1.28],[8.25*s+ox,h-.12,1.27,1.71],
          [8.41*s,h-1.23,-1.99,1.89],[7.2*s,h-.36,-5.42,1.52],[4.72*s,h+.35,-8.02,.66]],a.hair===1?1.19:1);
      }
      if(a.hair===1)oval(5*s,-5.87,-5.14,4.39,3.34,4.6,hair,.18,14);
      const xx=s*7.47;
      oval(xx,-3.02,.74,.47,.47,.49,ivory,.57);
      if(a.detail%2===0){
        for(const b of [-1,1])sweep([[xx,-3,.8,.068],[xx+b*.72,-4.36,1,.074],[xx,-5.25,1,.062]],gold,.61,5);
        for(let j=0;j<3;j++)oval(xx+(j-1)*.58,-5.78+.47*abs(j-1),1,.29,.53,.31,ivory,.53,8);
      }
    }
    if(!f&&(a.detail===1||a.detail===3))for(const s of sides)
      mark([[s*.05,-5.06,.09],[s*.96,-5,.37],[s*1.84,-5.24,.3],[s*2.73,-5.83,.02]],deep);
    if(a.detail===2||a.detail===5){
      for(const s of sides){
        const circle=[];
        for(let j=0;j<=20;j++){
          const t=j/20*tau,x=s*(gap+2.62*cos(t));
          circle.push([x,.02+2.22*sin(t),10.04-.035*x*x,.118]);
        }
        sweep(circle,deep,.39,6,2);
        sweep([[s*5.66,.17,8.94,.15],[s*7.42,.48,5.3,.11],[s*7.46,.42,-1,.1]],deep,.35);
      }
      sweep([[-.62,.39,10,.16],[0,.51,10.15,.12],[.62,.39,10,.16]],deep);
    }
    if(hat){
      const hatC=f?trim:seam;
      loft(f?[[3.92,10.65,11.88,-.34],[4.32,10.74,12.12,-.34],[5.1,9.89,11.4,-.4],[8,8.74,10.22,-.61],[11.4,6.22,7.8,-.72],[12.63,3.5,4.8,-.6],[12.95,.05,.05,0]]:
        [[5.39,9,10],[5.56,13.07,14.1],[5.88,13.11,14.1],[6.05,9.49,10.93],[9,9.2,10.7],[13.36,8.37,10],[13.67,7.77,9.5],[12.09,4.68,7],[11.96,.01,.01]],hatC,36,([x,y,z])=>[x,y-.095*x,z]);
      loft([[5.99,9.61,11.08,-.01],[7.46,9.52,11.06,-.03]],f?cloth:trim,36,([x,y,z])=>[x,y-.095*x,z],.15);
    }
    if(f && (hat||a.style===2)){
      if(!hat)loft([[4.72,9.98,11.1,-.56],[5.8,10,11.06,-.59]],trim,36,null,.35);
      oval(7.42,4.5,7.28,1.48,1.72,.69,gold,.45);
      oval(7.42,4.5,8,1.04,1.14,.51,trim,.55);
      if(!hat)for(let j=0;j<3;j++)sweep([[7,5,7,.12],[8.31+j*.94,10-j*.91,6,1.09],[8.89+j*2.1,15-j*1.81,4,.05]],j===1?gold:trim,.31,7,4,.29);
    }
    const head=finish(root,0,157,.53,'head');
    yield;
    head.scale.set(1.07+.09*cheek,1+(a.face-100)*.004,1.03);
    // The shoulder, waist, hip and collar dimensions are independent of head width.
    const bust=1+cheek*.145,waist=(f?12.9:15.9)+cheek*3.1,hip=(f?17.1:16.7)+cheek*2.5;
    const shoulder=(f?17.2:19.57)*bust,lightDress=f&&a.style%2===0;
    begin();
    loft([[131,12.8,8.66],[136,11.21,8.08],[139,9.4,6.91],[141,6.1,5.4],[143,4.92,4.83],[146,4.43,4.59],[149,4.61,4.73],[152,5.05,4.61,.21]],skin,24,
      ([x,y,z])=>{
        const tendon=gauss(abs(x)-2.23-.26*(y-142),y-143,.52,4.12);
        const clavicle=gauss(x,y-137.03-.18*abs(x),7.23,.47);
        return [x,y,z+.34*tendon+.4*clavicle,tint(skin,ink,.08+.38*sat((y-140)/6)-.09*tendon-.08*clavicle)];
      });
    const night=f&&a.style===2, bodice=night?trim:cloth;
    const curves=f?[[91,hip,12],[97,hip+.4,12.75],[104,waist+1.68,10.9],[111,waist,9.1],[118,waist+1.39,10.91],[124,15.72*bust,12.91,.51],[128,16.41*bust,13.18,.9],[133,16.68*bust,11.54],[136,shoulder+1.32,9.7],[139,shoulder,7.2],[141,11.3,6.21],[142,5.11,4.86]]:
      [[83,hip+1.78,13],[92,hip+2,13.2],[105,waist+2,12.13],[116,waist+1.84,11.76],[128,19*bust,12.46],[136,shoulder+1,10.15],[139,shoulder,8.4],[141,12.6,7],[142,6.1,5.55]];
    loft(curves,bodice,32,([x,y,z],t,v)=>{
      const front=Math.max(0,cos(t)),cut=f?(lightDress?11:5):0;
      const depth=front*front*sat((y-127)/15);
      if(f)z-=1.14*gauss(x,y-127,3.89,4.03)*front;
      const folds=sin(t*16+.025*y)*.17*sat((124-y)/21);
      return [x+sin(t)*folds,y-depth*cut,z+folds*cos(t),tint(bodice,jet,(1-v)*.13+folds*.39)];
    },night?.19:.062);
    if(f){
      const fabric=night?cloth:bodice;
      loft([[49,hip+6,17],[51,hip+5.86,17],[70,hip+2.37,14.3],[88,hip+1.25,12.9],[96,hip+.92,13.3],[99,hip+.26,12.55]],fabric,48,([x,y,z],t,v)=>{
        const k=cos(t*16)*(.99-v)*1.09;
        return [x+k*sin(t),y+.2*k,z+k*cos(t),tint(y<51?seam:fabric,jet,(1-v)*.1+Math.max(0,k)*.24)];
      });
      loft([[94,hip+1.53,13.63],[98,hip+1.01,13.29]],night?gold:trim,28,null,.32);
      oval(9.1,96,12,2.61,2.74,.98,gold,.52);
      // Bib and collar follow the body surface, including the low neckline.
      const pearls=[];
      for(let i=0;i<=28;i++){
        const t=PI*(i/28-.5),x=11.96*sin(t),y=140.26-(lightDress?10.8:6.95)*cos(t),z=5.26+8.45*cos(t);
        pearls.push([x,y,z,.21]);oval(x,y,z,.57,.59,.57,ivory,.47,compact?5:8);
      }
      sweep(pearls,gold,.3,4,1);
      oval(0,pearls[14][1]-1.64,14.73,1.16,1.83,.66,gold,.56);
      oval(0,pearls[14][1]-1.64,15.25,.79,1.23,.61,trim,.55);
      if(lightDress){
        for(let i=0;i<(compact?32:178);i++){
          const x=13.3*sin(i*71.8732)*bust,y=116.1+14*((i*43)%179)/179;
          const z=(y<124?mix(10.41,13.42,(y-116)/8):13.69)*sqrt(1-(x/((y<124?15.42:16.28)*bust))**2)+.14;
          oval(x,y,z,.12+i%3*.089,.21,.16,i%4?piping:gold,.61,5);
        }
      }
    }else{
      // Drape each layer over the jacket's changing elliptical cross-section.
      function suitZ(x,y){
        let i=0;while(i<curves.length-2&&curves[i+1][0]<y)i++;
        const lo=curves[i],hi=curves[i+1],v=sat((y-lo[0])/(hi[0]-lo[0]));
        return mix(lo[2],hi[2],v)*sqrt(Math.max(0,1-(x/mix(lo[1],hi[1],v))**2));
      }
      function panel(left,right,c,lift=.58){
        grid(10,(left.length-1)*7,(u,v)=>{
          const k=v*(left.length-1),i=Math.min(Math.floor(k),left.length-2);
          const [x,y]=tint(tint(left[i],right[i],u),tint(left[i+1],right[i+1],u),k-i);
          return [x,y,suitZ(x,y)+lift];
        },c,.075);
      }
      panel([[-.1,109],[-7,134],[-5.22,142]],[[.1,109],[7,134],[5.22,142]],ivory,.32);
      loft([[137,7.38,7.45],[143.38,5.79,5.84]],ivory,20);
      for(const s of sides){
        panel([[0,106,13],[4*s,122,13.22],[6*s,134,12.21],[5*s,141.8,7.1]],
          [[.05*s,106,13],[13.17*s,131,10.15],[9*s,132.2,10.23],[14*s,138.53,7.56]],a.style===2?jet:piping);
        panel([[2*s,137,10.66],[.8*s,140,8],[5*s,142.6,5.8]],[[5.91*s,132.87,12.15],[7.84*s,138.1,9.38],[5.51*s,142.61,5.91]],ivory,1.14);
        if(a.style===2)oval(4.43*s,136.16,12.6,4.09,3.01,1.55,trim,.1,12,s*.3);
      }
      if(a.style!==2)panel([[-2.03,109,12.99],[-1.31,131,13.19],[-1.74,136,11.18]],[[2.03,109,12.99],[1.31,131,13.19],[1.74,136,11.18]],trim,.79);
      oval(0,136,12.28,2.03,2.41,1.56,trim,.18);
      for(let i=0;i<3;i++)oval(.13,105-7*i,13.21,.65,.65,.54,gold,.48);
      sweep([[9,122,11.2,.33],[13,122.41,9.78,.32],[16,123,7.5,.31]],seam);
      panel([[9.8,122.36,11.3],[11,124.51,10.72]],[[15.7,123,7.87],[13.45,126.03,9.38]],ivory,.47);
    }
    const body=finish(root,0,0,0,'tailoring');
    yield;
    const limbs=[];
    for(const s of sides){
      const sleeve=lightDress?skin:cloth,glove=lightDress&&a.style===0?ivory:skin;
      begin();
      const arm=(f?4.24:5.79)*bust;
      loft([[-31,arm*.76,arm*.78],[-28,arm*.91,arm*.94],[-23,arm*.91,arm*.93],[-16,arm,arm],[-7,arm*1.1,arm*1.11],[0,arm*1.08,arm*1.09],[3,arm*.64,arm*.71],[4,.11,.11]],sleeve);
      if(f)loft([[-8.3,arm*1.14,arm*1.16],[-5,arm*1.24,arm*1.21],[1,arm*1.22,arm*1.2],[4,arm*.76,arm*.86],[4.6,.1,.1]],bodice,16);
      const upper=finish(root,s*shoulder,136,0,'shoulder');
      begin();
      const foreC=glove===ivory?glove:sleeve;
      oval(0,0,0,.82*arm,.81*arm,.82*arm,foreC);
      const wrist=lightDress?2.32:arm*.76;
      loft([[-25,wrist,wrist],[-22,wrist+.19,wrist+.16],[-13,arm*.85,arm*.89],[-6,arm*.93,arm*.93],[0,arm*.87,arm*.87]],foreC,14);
      if(!f)loft([[-26.11,wrist-.5,wrist-.51],[-24,wrist-.31,wrist-.31]],ivory);
      if(f)for(let i=0;i<3;i++)loft([[-24+i*1.3,wrist+.58,wrist+.72],[-23.23+i*1.3,wrist+.63,wrist+.68]],i===1?ivory:gold,14,null,.61);
      const fore=finish(upper,0,-29,0,'elbow');
      // Palm arches toward the thumb. Each ray has proximal, middle and distal
      // segments. Curl is baked per ray into the hand's single vertex buffer.
      begin();
      loft([[-9,3.41,1.47],[-7,3.84,1.97],[-4,3.54,2.08],[-1,2.51,1.78],[1.16,2.22,1.56]],glove,14);
      oval(-s*2.06,-4.28,-.41,2.12,3.27,1.62,glove,.03,8,-s*.22);
      for(let j=0;j<4;j++){
        const x=s*(j-1.5)*1.84,len=[7.77,8.54,7.98,6.41][j],r=[.95,.99,.91,.79][j];
        const joints=[0,.48,.76,1];
        const ray=joints.map((v,k)=>[x+x*.17*v,-8.22-len*v+.43*abs(j-1),-1.46*v*v,r*[1,.92,.81,.59][k]]);
        const start=pos.length/3;
        sweep([...ray,[ray[3][0],ray[3][1]-.47,-1.5,.03]],glove,.042,6,2);
        oval(x,-8,.59,.94,1.09,1.13,glove,.08,6);
        const last=ray[3];
        oval(last[0],last[1]+.53,-.69,.53,.76,.15,glove===ivory?ivory:f?lip:blush,.23,6);
        for(let k=start;k<pos.length/3;k++){
          const u=sat((-pos[3*k+1]-8)/len);
          flx[k*4]=u*u;
          flx[k*4+1]=j+1;
          eyes[k*3+2]=4;
        }
      }
      sweep([[-2*s,-2.65,0,1.62],[-4*s,-5.68,-.32,1.32],[-5.09*s,-8.05,-.64,1.08],[-5.41*s,-10.05,-1.92,.84],[-5.26*s,-10.52,-2.18,.08]],glove);
      if(!f||a.detail%2===0)oval(.89*s,-9.13,.93,.93,.49,.41,gold,.56,7);
      const hand=finish(fore,0,-25.25,0,'wrist');
      begin();
      const pants=f?tint(skin,ink,.31):tint(cloth,jet,.19);
      const hipX=hip*.48;
      if(!f)loft([[-42,7.51,8.1],[-37,7.6,8.11],[-12,hipX+.31,10.91],[.11,hipX+.87,11.31],[6,hipX+.41,10.04]],pants);
      else loft([[-43,4.57,4.7],[-39,4.63,5.71],[-21,6.41,7.12],[-1,6.75,8.72]],pants,12);
      const thigh=finish(root,s*hipX,92,0,'thigh');
      begin();
      loft(f?[[-42,2.81,3.6],[-36,2.71,3.22],[-25,3.71,4.62,-.8],[-15,5.1,5.89,-1.16],[-8,4.68,5.18,-.61],[0,4.28,4.7],[3.2,4.11,4.65]]:
        [[-44,6.92,7.05],[-43,7.37,7.43],[-39,7.11,7.11],[-14,7.75,8.12],[0,7.53,8.08],[3.91,7.46,7.9]],pants,14);
      const shin=finish(thigh,0,-41,0,'knee');
      begin();
      const shoe=f?seam:jet;
      oval(0,-2,1.06,4.23,5.91,6.28,shoe,.21,12);
      oval(0,-5.35,8.67,4.72,3.87,10.83,shoe,.34,14);
      oval(0,-8.36,8.04,4.84,1.03,11.84,jet,.11,14);
      if(f)loft([[-9.44,1.68,1.42,-2.14],[-3.61,3.76,3.42,-1.17]],jet,10);
      else oval(0,-7.92,0,4.4,1.53,5.6,jet);
      sweep([[-4,-4,6,.45],[0,-1.4,6,.48],[4,-4,6,.45]],f?trim:piping);
      const foot=finish(shin,0,-41.5,0,'ankle');
      yield;
      limbs.push({s,upper,fore,hand,thigh,shin,foot});
    }
    function pose(t,D,act,jawOpen=0,walk=0,phase=0,yaw=0,pitch=0,level=1,shape=null){
      const [fear,,trust,rage,wonder,pride,,warm]=D;
      const smile=limit((warm+trust-rage-fear)*1.02,-1,1);
      const surprise=limit((fear+wonder-rage-.55)*.65,-.37,.55);
      const beat=sin(t*(2.82+a.energy)), slow=sin(t*1.52+a.eyes*4);
      // The frightened blink and glance about more often; the proud hold a gaze.
      const look=eyeMove(Number.isNaN(eyeTime)?0:t-eyeTime,limit(1.2-.55*(fear-.5)+.3*(pride-.5),.7,1.5)), blink=look.blink;
      eyeTime=t;
      const tilt=limit((fear-rage)*1.42,-.78,.84);
      uni.motion.value.set(jawOpen*1.28+.27*sat(fear-.43),blink*(1+surprise),surprise,smile);
      uni.brow.value.set(tilt,limit(.45*(wonder-pride)+.14*beat,-.61,.57));
      uni.gaze.value.set(limit(.51*yaw+.16*(wonder-trust)+look.x,-.67,.67),
        limit(.063+.29*(wonder-rage)-.71*pitch+look.y,-.38,.42));
      // Lips spread on bright sounds and draw in on round ones (g_voice_tone.js voiceMouth).
      uni.lips.value.set(shape?shape[0]:0,shape?shape[1]:0);
      uni.lightLevel.value=level;
      if(faceOnly)return;
      body.rotation.y=.057*slow-.11*walk*cos(phase);
      head.rotation.set(pitch+.056*(pride-fear)+jawOpen*.053+.019*beat,yaw+.049*slow,
        (a.part-.5)*.115+.121*(wonder-pride)+.021*slow,'YXZ');
      head.position.y=157+.21*slow+.52*walk*abs(sin(phase));
      const dt=Number.isNaN(last)||t===last?1:limit((t-last)*8,0,1);last=t;
      const expressive=.83+.31*sat((wonder+warm+rage)-1);
      const point=act==='scold'||act==='film',clapping=act==='clap';
      uni.grip.value.set(point?1.16:clapping?.08:act==='guard'?.79:.27,point?1:0);
      for(const {s,upper,fore,hand,thigh,shin,foot} of limbs){
        const stride=s*walk*sin(phase),bend=Math.max(0,-s*cos(phase))*walk;
        thigh.rotation.x=-stride*.39-.06*s;shin.rotation.x=bend*.51+.063;
        foot.rotation.x=-shin.rotation.x*.54-thigh.rotation.x*.67;foot.rotation.y=s*.11;
        let shoulderAngle=stride*.32+.044*slow,abduct=.127,elbow=-.18-.05*beat,spread=.03,wrist=0,twist=s*1.21;
        if(clapping){
          shoulderAngle=-.32;abduct=-.06;
        }else if(act==='jump'||act==='back'||act==='shrug'||act==='flee'){
          shoulderAngle=-.33;abduct=.45+.07*slow;elbow=-1.98-.1*beat;
          spread=-.21;twist=s*.15;wrist=.25;
        }else if(s===1&&(point||act==='call'||act==='shoo'||act==='closer'||act==='toss')){
          shoulderAngle=act==='toss'?-.88:-.58;abduct=act==='closer'?.14:.29;
          elbow=point?-1.46+.21*beat:act==='toss'?-.48+.31*beat:-2.02+.07*beat;
          spread=point?-.21:.11;twist=point?1.12:2.93;wrist=point?.24+.19*beat:.33*sin(t*6);
          if(act==='closer'){
            shoulderAngle=-.48;elbow=-1.46-.14*beat;twist=3.07;spread=.31;wrist=.32;
          }
        }else if(s===-1&&(act==='stare'||act==='guard')){
          shoulderAngle=-.44;abduct=.06;elbow=-2.44+.045*slow;spread=.57;twist=-.12;wrist=-.14;
        }else if(act==='chase'){shoulderAngle+=s*.6*beat;elbow=-1.11}
        function rotate(part,x,y,z){
          part.quaternion.slerp(new T.Quaternion().setFromEuler(new T.Euler(x,y,z,'ZXY')),dt);
        }
        rotate(upper,shoulderAngle,0,s*abduct*expressive);
        if(clapping){
          // Meet palm to palm in front of the sternum regardless of shoulder width.
          const dx=s*(2.43+8.2*(1-Math.cos(t*8.7))*.5)-upper.position.x-fore.position.clone().applyQuaternion(upper.quaternion).x;
          const dy=12,dz=sqrt(Math.max(1,25.25**2-dx*dx-dy*dy));
          const aim=new T.Quaternion().setFromUnitVectors(new V(0,-1,0),new V(dx,dy,dz).normalize());
          fore.quaternion.slerp(upper.quaternion.clone().invert().multiply(aim),dt);
          const palms=new T.Quaternion().setFromEuler(new T.Euler(-2.76,s*PI/2,0,'XYZ'));
          hand.quaternion.slerp(aim.clone().invert().multiply(palms),dt);
          continue;
        }
        rotate(fore,elbow,0,s*spread);
        rotate(hand,.045,twist,s*wrist);
      }
    }
    return {root,head,pieces,pose,uniforms:uni,
      triangles:pieces.reduce((n,m)=>n+m.geometry.index.count/3,0),
      dispose(){if(root.parent)root.parent.remove(root);for(const m of pieces)m.geometry.dispose();mat.dispose()}};
  }
  return {make,assemble};
})();
