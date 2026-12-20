  // The boardwalk portrait is built once when a local speaks. The audio
  // clock moves the mouth, while gaze and brows come from the current drives.
  const acCameo=(()=>{
    let serial=0;
    const ink='#201a24', cream='#fff2d3', gold='#edc881';
    function tint(hex,k){
      const c=parseInt(hex.slice(1),16);
      return '#'+[16,8,0].map(n=>{const x=c>>n&255;return Math.round(k>0?x+(255-x)*k:x*(1+k)).toString(16).padStart(2,'0')}).join('');
    }
    function portrait(a,D,palette){
      const id='ace'+(++serial)+'-', url=n=>'url(#'+id+n+')';
      const [skin,hair,coat,trim]=palette, f=a.fem, [fear,greed,trust,rage,wonder,pride,duty,warm]=D;
      const age=clamp((a.age-29)/47,0,1), style=a.style, hat=style===1||style===3;
      const cloth=tint(coat,-.5),dark=tint(hair,-.62),light=tint(hair,.32),shade=tint(skin,-.28);
      const line=(d,c=ink,w=1.5,op=1)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" opacity="'+op+'"/>';
      const path=(d,c,op=1)=>'<path d="'+d+'" fill="'+c+'" opacity="'+op+'"/>';
      const ell=(x,y,rx,ry,c,op=1)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" opacity="'+op+'"/>';
      const group=(t,s)=>'<g transform="'+t+'">'+s+'</g>';
      const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
      const sides=fn=>fn(-1)+fn(1);
      const bead=(x,y,r)=>ell(x,y+r*.23,r*1.13,r*1.1,ink,.55)+ell(x,y,r,r,url('gem'))+ell(x-r*.32,y-r*.3,r*.29,r*.24,'white');
      const gradient=(n,colors,axis='x1="0" y1="0" x2="1" y2=".25"',rad=false)=>{
        const el=rad?'radialGradient':'linearGradient';
        return '<'+el+' id="'+id+n+'" '+axis+'>'+colors.map((c,i)=>'<stop offset="'+i/(colors.length-1)+'" stop-color="'+c+'"/>').join('')+'</'+el+'>';
      };
      const g=gradient('skin',[tint(skin,.26),skin,tint(skin,-.12),tint(skin,-.49)],'cx=".39" cy=".38" r=".73"',true)+
        gradient('cheek',[tint(skin,-.23),skin,tint(skin,.12),tint(skin,-.19),tint(skin,-.43)])+
        gradient('hair',[dark,hair,light,hair,dark],'x1="0" y1="0" x2=".32" y2="1"')+
        gradient('lip',['#5a2030',f?'#ad3546':tint(skin,-.3),f?'#853042':tint(skin,-.42),'#4a2028'])+
        gradient('linen',[cloth,coat,tint(coat,.26),coat,cloth],'x1="0" y1=".12" x2=".92" y2=".55"')+
        gradient('gem',[cream,cream,'#bdac93','#72645a','#d3c2a7'],'cx=".37" cy=".3" r=".73"',true)+
        gradient('eye',['#f7ecdb','#e2d5c6','#8d7c76'],'cx=".52" cy=".74" r=".83"',true)+
        gradient('flush',['#c9443e',skin],'cx=".5" cy=".5" r=".5"',true)+
        gradient('bg',['#886958','#45353b','#151722'],'cx=".58" cy=".58" r=".75"',true);
      const fx= .99+(a.jaw-.5)*.17, fy=1+(a.face-100)*.005;
      const jaw=(f?243:252)+a.jaw*28,chin=f?304:316;
      const outline='M100 150 Q103 55 204 56 Q296 65 294 163 L283 223 Q280 250 '+jaw+' 264 L225 '+(chin-9)+' Q209 '+(chin+5)+' 180 '+chin+' Q169 '+chin+' 156 '+(chin-10)+' L'+(386-jaw)+' 258 Q113 244 110 215Z';
      const gaze=clamp(19*(wonder-trust)+12*(a.eyes-.5),-11,11), lift=clamp((fear+ wonder-rage-pride)*9,-5,6);
      const smile=clamp((warm+trust-rage-fear)*14,-13,13);
      const doubt=clamp((fear-rage)*39+(wonder-duty)*9,-21,21);
      const width=clamp(1+(a.size-100)*.009,.84,1.21);
      const headTilt=(a.part-.5)*10+(wonder-pride)*10;
      const bg=path('M0 0H400V460H0Z',url('bg'))+repeat(36,i=>{
        const x=(i*143+24)%412,y=(i*i*19+81)%380,r=2+((i*73)%23);
        return ell(x,y,r,r*1.08,i%3===0?'#e4bc79':'#f2ebe5',.03+(i%7)*.026)
      })+line('M15 431V29L29 15H371L385 29V431L371 445H29Z',gold,1,.45);
      function eye(side){
        const x=(side<0?148:237)+side*(a.nose-.5)*9, y=173+(side<0?1:-1);
        const w=(f?1:.89)+.18*(a.brow-.5), h=clamp((f?1.17:.87)+(fear+ wonder-rage-.5)*.56+(a.eyes-.5)*.29,.56,1.47);
        const iris=a.eyes<.35?'#4a654f':a.eyes<.7?'#734b32':'#4a606e';
        const up=doubt+15*(a.brow-.5), outer=side>0?(pride-wonder)*13:0;
        const eyelid='M-26 3 Q-9 -18 9 -13 Q21 -11 28 -5 Q14 12 -4 11 Q-18 11 -26 3Z';
        const cp=id+'iris'+(side===1?'a':'b');
        const bowl=path('M-29 2C-29 -26 7 -34 32 -16 Q8 -25 -4 -11Z',ink,.17)+
          line('M-24 -4Q-7 -26 19 -16',ink,1.2,.65)+
          line('M-11 15Q8 19 23 6',shade,1.35,.88)+
          line('M-20 21Q3 31 21 16 M13 19L30 11 M27 0L36 -2',ink,.95,.06+age*.57);
        const irisLayer=group('translate('+(side*gaze)+' '+(-lift-2)+')',
          ell(0,0,11.9,11.9,ink)+ell(0,0,10.5,10.7,iris)+
          path('M-9 3Q0 9 9 1Q6 12 -1 11Q-7 9 -9 3',cream,.25)+ell(0,-1,6.8,8,'#15131c')+
          ell(-side*4,-2,3,2.8,'white')+ell(side*3,4,1.3,1,cream,.8));
        const lashes=path('M-26 3C-9 -21 12 -18 28 -8L36 -14Q32 -4 25 -2Q3 -22 -26 3',ink)+
          line('M-26 3Q-7 22 27 -4',ink,1.3,.85)+(f?repeat(6,i=>{
            const x=6+i*4;
            return line('M'+x+' '+(-13+i*.95)+'q5 -3 5 -7M'+(x-4)+' '+(10-i*1.8)+'l'+(i*.55+1)+' '+(4+i%2),ink,1.4)
          }):'');
        const brow=group('translate(0 '+(-32-lift+outer)+') rotate('+up+')',
          path('M-28 4Q-18 -2 -8 -5 Q16 -17 34 3 Q12 -6 0 -1 Q-20 10 -28 4',tint(hair,-.52))+
          (!f?line('M-27 1Q9 -16 28 -1',tint(hair,-.44),4):''));
        const live='<g class="ac-lids" style="transform-origin:0 0">'+
          '<clipPath id="'+cp+'">'+path(eyelid,'white')+'</clipPath>'+path(eyelid,url('eye'))+
          '<g clip-path="url(#'+cp+')">'+irisLayer+path('M-29 -15H29V2Q6 -11 -29 6Z',ink,.26)+'</g>'+lashes+'</g>';
        return group('translate('+x+' '+y+') scale('+side*w+' 1)',bowl+group('scale(1 '+h+')',live)+brow);
      }
      function mouth(){
        const k=(f?1:.69)+.32*(a.part-.5);
        return group('translate(188 '+(f?250:257)+') scale('+((f?.98:1.08)+.29*(a.nose-.5))+' '+k+')',
          path('M-36 '+(-smile)+'Q-14 -17 -4 -9Q4 -15 13 -9 L38 '+(-smile)+' Q15 22 -10 16Q-25 13 -36 '+(-smile),url('lip'))+
          path('M-36 '+(-smile)+'Q-10 1 -2 -2Q9 1 38 '+(-smile)+' Q1 8 -36 '+(-smile),ink)+
          '<g data-say="" transform="scale(1 .12)">'+path('M-32 '+(-smile)+'Q-3 -8 34 '+(-smile)+'Q4 24 -32 '+(-smile),'#351922')+
          path('M-26 -1Q-7 -7 25 -2Q14 4 -11 3Z',cream,.94)+path('M-12 9Q-3 4 13 8Q1 13 -12 9','#a15157')+'</g>'+
          line('M-14 11Q-6 14 1 12',cream,2,.65)+line('M-4 -9L2 -10',cream,1,.46));
      }
      function curls(side){
        return group('translate('+(side===1?277:111)+' 151) scale('+side+' 1)',
          repeat(a.hair===2?3:4,i=>group('translate('+(i===0?-1:11+Math.sin(i)*5)+' '+(i*35-52)+') rotate('+(12*i-21)+')',
            path('M-12 -22Q18 -46 36 -17Q53 1 35 20Q23 36 -9 34Q2 12 -12 -22',url('hair'))+
            path('M-11 -18Q4 -38 28 -23Q13 -29 3 -16Q-7 0 12 19Q-8 11 -11 -18',dark)+
            line('M-2 -9Q15 -24 32 -13 M-3 -6Q11 -18 20 -14',cream,1.8,.26)+
            line('M14 24Q41 19 34 -8',dark,2,.9))));
      }
      const hairBack=(f && a.hair===1 ? sides(s=>ell(193+s*91,227,52,70,dark)):'')+path(f?'M89 213C24 184 58 47 131 48C168 4 236 14 261 39C341 41 355 144 329 207Q310 268 266 257L134 256Q89 260 89 213':'M97 199Q56 20 186 35Q334 17 298 204L267 195L120 219Z',dark);
      const fringe=f && a.hair===2?path('M85 110Q102 23 195 40Q272 22 299 111L273 136L251 120L245 134L189 118L187 128L129 124L111 136Z',url('hair'))+
        repeat(9,i=>line('M'+(112+i*18)+' 114 q-8 -27 -3 -42',cream,1,.15)):'';
      const band=f && !hat && style===2?line('M91 124Q211 95 301 114',trim,11)+line('M92 124Q201 99 301 114',gold,1.3)+
        group('translate(287 109)',path('M-6 -9Q-22 -71 44 -93Q41 -35 1 0',trim)+line('M0 -2L31 -79',gold,1.3)+repeat(10,i=>group('rotate('+36*i+')',bead(0,12,4)))+bead(0,0,9)):'';
      const waved=f?
        sides(curls)+
        path('M91 154C45 97 87 32 140 42C164 9 224 24 249 45C301 33 340 97 295 155C273 151 281 95 239 91C173 87 166 61 131 101Q110 116 105 157Z',url('hair'))+
        path('M103 115C79 61 148 52 161 79C173 109 138 133 124 109C115 90 143 86 140 101C132 96 127 107 139 108C166 96 141 63 116 85Q102 95 103 115',url('hair'))+
        path('M131 54Q173 18 224 56Q271 98 291 67Q299 115 222 90Q163 48 131 54',url('hair'))+
        line('M145 44C212 14 230 103 294 56 M225 70Q262 90 280 78 M88 83Q107 49 144 67',cream,3,.26)+
        line('M154 48C184 34 222 74 229 75 M110 60L122 60 M239 80Q265 88 274 81',cream,1.6,.32)+
        (a.hair%2?path('M245 84C290 102 251 152 230 120C222 105 245 100 242 114Q226 112 239 121Q262 120 245 84',dark):''):
        path('M99 186Q87 148 83 105C76 58 112 36 142 36C215 -2 296 50 307 78Q313 136 287 191L274 128L250 84C177 79 130 133 111 111Z',url('hair'))+
        path('M93 123C54 58 165 9 235 47Q188 50 166 79Q127 118 93 100Z',url('hair'))+
        repeat(7,i=>line('M'+(93+2*i)+' '+(97-4*i)+' Q'+(130+3*i)+' '+(94-9*i)+' 204 '+(47-2*i),light,1.6,.5))+
        line('M242 61Q266 65 290 120 M250 57Q280 62 298 110',light,1.6,.68);
      const front=f||a.hair===0 ? waved : a.hair===1 ?
        path('M99 194Q63 42 173 31Q297 4 302 141L288 187L276 110Q258 61 187 75Q128 52 109 126Z',url('hair'))+
        repeat(12,i=>line('M'+(116+i*13)+' 83 q-8 -22 -3 -35',light,1.3,.45)) :
        a.hair===2 ? path('M96 194Q73 60 139 49L119 103L106 182 M258 50Q313 61 288 189L274 134Z',url('hair'))+
        path('M116 90Q181 25 260 81Q249 36 210 32Q163 24 116 90',dark) :
        path('M98 186Q88 135 82 103Q110 4 194 27Q282 13 302 108L289 186L272 122Q252 80 216 94Q155 124 117 103Z',url('hair'))+
        repeat(9,i=>group('translate('+(110+i*21)+' '+(82-34*Math.sin(i*.38))+')',ell(0,0,24,22,url('hair'))+line('M-18 -5Q-11 -23 8 -15',light,1.5,.6)));
      const hatLayer=hat?group('rotate('+(a.part*14-7)+' 195 95)',
        path(f?'M65 117C70 -15 284 -21 327 90Q258 139 65 137':'M81 112L99 28Q116 14 177 24Q263 9 282 30L316 102Z',url('linen'))+
        path('M74 97Q200 111 312 77L317 99Q170 131 70 117Z',trim)+
        path(f?'M52 114Q239 122 328 82L341 107Q213 137 55 138Z':'M7 103 Q101 103 181 99L382 73 Q382 101 292 111Q148 132 7 103',url('linen'))+
        line('M57 124Q235 129 331 95',ink,1.8,.65)+
        (f?group('translate(284 99)',repeat(8,i=>group('rotate('+i*45+')',ell(0,11,5,14,trim)))+bead(0,0,8)):'')
      ):'';
      const face=path(outline,url('skin'))+
        path('M107 162Q117 118 160 122Q130 145 109 192 M229 123Q279 125 285 159Q264 139 246 143',shade,.36)+
        path('M276 152Q267 205 277 220L'+jaw+' 259 Q212 310 185 '+(chin-2)+'Q227 307 '+jaw+' 264L283 224L292 153',ink,.23)+
        line(outline,ink,1.7,.74)+
        ell(141,206,32,21,url('flush'),.34)+ell(245,201,35,22,url('flush'),.35)+
        sides(eye)+
        group('translate(185 216) scale('+(.83+.38*a.nose)+' 1)',
          path('M14 -63Q6 -47 11 -19Q28 1 4 6L-7 6Q13 3 5 -17Q3 -46 14 -63',ink,.19)+
          path('M-13 -48Q-11 -29 -22 -9Q-25 2 -10 5Q-20 -4 -14 -13Z',shade,.78)+
          line('M-15 -34Q-16 -20 -22 -9Q-25 -2 -19 1M13 -21Q25 0 14 3',ink,1.1,.65)+
          path('M-16 0Q-10 -4 -7 4Q-13 3 -16 0 M3 5Q9 -4 15 1Q11 1 3 5',ink,.9)+
          line('M-13 -9Q-9 -12 -5 -10',cream,2.6,.69))+
        (age>.35?path('M131 218Q153 218 161 229Q147 245 146 257Q147 230 131 218M244 222L215 219Q234 235 236 258Q236 235 244 222',ink,age*.12):'')+
        path('M172 271Q190 277 208 270Q193 285 172 271',ink,.13)+mouth()+
        line('M142 108Q181 99 232 108 M149 117Q182 106 224 115 M155 226Q142 234 143 254 M215 220Q231 233 235 252 M122 195L130 198 M252 197L261 191',ink,1.35,age*.45)+
        (a.detail===0?ell(252,203,2.3,2.3,ink):'')+
        (!f && (a.detail===1||a.detail===3)?path('M148 255Q158 230 188 236Q214 228 235 254Q212 250 189 245Q167 250 148 255',dark):'')+
        (a.detail===2||a.detail===5 ? sides(s=>ell(192+s*45,174,32,29,'#a9d0da',.13)+
          group('translate('+(192+s*45)+' 174)','<ellipse rx="32" ry="29" fill="none" stroke="'+ink+'" stroke-width="3"/>'+line('M-23 3L-10 -18',cream,3,.65)))+
          line('M179 170Q192 161 205 170 M115 171L99 162 M269 169L290 157',ink,3):'');
      const jewels=f?sides(s=>group('translate('+(193+s*87)+' 219)',bead(0,0,5)+
        (a.detail%2===0?line('M0 0L-7 17L0 26L8 17Z',gold,2)+bead(-5,15,3)+bead(6,15,3)+bead(0,25,5):bead(0,10,6)))):'';
      const bust=path('M-18 460L10 372Q17 342 145 315L257 315Q366 331 389 371L418 460',url('linen'))+
        path('M59 454Q58 375 26 365Q70 383 73 457 M327 460Q351 379 375 369Q337 385 316 460',cloth,.72)+
        path('M152 259L146 312L116 329L193 411L283 326L246 309L243 254',url('cheek'))+
        path('M147 278Q197 321 242 269L247 312L181 353L151 326',ink,.34);
      const dress=f?path('M93 321Q134 374 200 378Q255 375 299 318L330 460H60Z',style===2?trim:url('linen'))+
        line('M95 325Q194 431 299 323',cloth,4)+
        (style===0||style===2?repeat(140,i=>{const x=90+i*137%215,y=347+(i*i*17+i*9)%116;
          return y<391-(x-200)**2*.004?'':ell(x,y,1+i%3,1+i%2,cream,.22+.12*(i%5))}):'')+
        (style!==3?repeat(21,i=>bead(130+6.55*i,323+32*Math.sin(Math.PI*i/20),4+i%2))+bead(195,367,8):line('M118 331Q191 410 283 326',trim,12)):
        path('M124 299L192 346L259 296L267 361L196 460L119 353Z',cream)+
        path('M124 299L194 342L162 370Z M258 298L195 342L229 373',url('gem'))+
        (style===2?path('M137 323Q165 319 195 346Q228 323 243 326L242 366L194 353L137 368Z',trim)+bead(194,347,9):
        path('M172 344L194 333L214 347L204 364L216 461H166L183 364Z',trim)+line('M172 344L183 364L203 364',ink,2,.68))+
        path('M124 297L74 348L108 359L86 373L182 459Z M259 291L312 345L277 356L306 371L207 460Z',url('linen'))+
        line('M124 297L182 459L86 373L108 359L74 348 M259 291L207 460L306 371L277 356L312 345',cloth,2)+
        path('M275 399L300 380L311 395L323 386L330 401',cream)+line('M268 404H331',cloth,4);
      const head=group('translate(196 297) rotate('+headTilt+') scale('+fx+' '+fy+') translate(-196 -297)',
        hairBack+sides(s=>ell(195+s*91,196,15,25,shade))+face+front+fringe+band+jewels+hatLayer);
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" width="400" height="460" stroke-linejoin="round" stroke-linecap="round"><defs>'+g+'</defs>'+
        bg+group('translate(196 0) scale('+width+' 1) translate(-196 0)',bust+dress)+head+'</svg>';
    }
    function colors(q){
      return [q.sk,q.hr,q.c1,q.c3].map(rgb=>'#'+rgb.map(v=>Math.round(255*clamp(v<=.0031308?v*12.92:1.055*v**(1/2.4)-.055,0,1)).toString(16).padStart(2,'0')).join(''));
    }
    // Only mount for a speaking, nearby, period-dressed pedestrian.
    let host, mouth, owner;
    function clear(){
      if(host)host.remove();
      host=mouth=owner=null;
    }
    function show(v,a,q,m){
      clear();
      if(!W.hud || NOW() || !['man','woman'].includes(q.kind) || q.where==='site') return;
      const p=typeof v.pos==='function'?v.pos():v.pos,r=me().r;
      if(Math.hypot(p[0]-r.x,p[1]-r.y,p[2]-r.z)>155)return;
      host=document.createElement('aside');
      host.className='cameo';
      host.innerHTML=portrait(a,v.drives,colors(q))+'<strong></strong>';
      host.querySelector('strong').textContent=m.name||'';
      mouth=host.querySelector('[data-say]');
      owner=v;
      W.hud.appendChild(host);
    }
    // Open from the loudness; spread for bright sounds, drawn in for round ones.
    function move(v,value,wide=0,round=0){if(v===owner && mouth)mouth.setAttribute('transform','scale('+(1+.16*wide-.3*round).toFixed(3)+' '+(.11+value*3.45).toFixed(3)+')');}
    function hide(v){if(v===owner)clear();}
    return {portrait,colors,show,move,hide};
  })();
