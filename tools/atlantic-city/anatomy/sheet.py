import json,sys
from PIL import Image, ImageDraw, ImageFont
F='/usr/share/fonts/truetype/liberation/LiberationSerif-%s.ttf'
def f(k,s): return ImageFont.truetype(F%k,s)
PAPER=(246,240,228); INK=(58,40,32); SOFT=(128,104,88); RULE=(206,190,168)
PX=6; CW=76*PX; CH=int(round(179.5*PX))
def body(w): return '{:,}'.format(round(json.load(open('sk-%s.json'%w))['nb'],-1))   # points below the chin
def cell(n): return Image.open('cells/%s.png'%n).convert('RGBA')
def head(d,W,t,s):
    d.text((70,44),t,font=f('Bold',62),fill=INK); d.text((72,122),s,font=f('Italic',36),fill=SOFT)
def study(w,title,sub,out,pts,old):
    top=300; gap=34; mid=70; left=60; row=CH+26
    W=left*2+6*CW+5*gap-0+mid; H=top+3*row+40
    im=Image.new('RGB',(W,H),PAPER); d=ImageDraw.Draw(im); head(d,W,title,sub)
    cols=[('bones','1  Bones'),('flesh','2  Muscle'),('fat','3  Fat'),('skin','4  Skin'),('simple','5  Simplified'),('today','Today, in the game')]
    note=['true lengths, joints in place','each fixed bone to bone','yellow where it lies thick','close at the bony points','%s points'%pts,'%s points, before posing'%old]
    x=left
    for i,(s,t) in enumerate(cols):
        if i==5:
            x+=mid; d.rectangle((x-gap//2-8,190,W-30,H-24),fill=(238,229,212));
        cx=x+CW//2
        for yy,tx,fo,c in ((200,t,f('Bold',42),INK),(250,note[i],f('Italic',30),SOFT)):
            l=d.textlength(tx,font=fo); d.text((cx-l/2,yy),tx,font=fo,fill=c)
        for r,v in enumerate(('front','left','back')):
            c=cell('%s-%s-%s'%(w,s,v)); im.paste(c,(x,top+r*row),c)
        x+=CW+gap
    for r in range(1,3): d.line((left,top+r*row-10,W-left,top+r*row-10),fill=RULE,width=2)
    im.save(out,quality=92); print(out,im.size)
def kept(out):
    top=300; left=60; lab=250; W=left*2+3*CW+4*lab+60; H=top+CH+60
    im=Image.new('RGB',(W,H),PAPER); d=ImageDraw.Draw(im); head(d,W,'What is kept when it is simplified','The net is laid closer round the red points: places where bone comes near the skin on anybody, and the small forms of the face.')
    x=left+lab-30
    for n,(who,v,t,side) in enumerate((('m','front','The man, front','L'),('m','back','The man, back','R'),('w','front','The woman, front','R'))):
        c=cell('%s-net-%s'%(who,v)); im.paste(c,(x,top),c); fo=f('Bold',40); l=d.textlength(t,font=fo); d.text((x+CW/2-l/2,210),t,font=fo,fill=INK)
        J=json.load(open('cells/%s-net-%s.json'%(who,v)));
        for p in J: d.ellipse((x+p['x']-7,top+p['y']-7,x+p['x']+7,top+p['y']+7),fill=(196,40,34),outline=(255,240,225))
        # labels on one side, spread so that none stands on another
        if n<2:
            sg=1 if side=='R' else -1; best={}
            for p in J:
                k=p['name']; e=p['x']*sg
                if k=='elbow: outside' or (v=='back' and k in ('elbow: inside','inner ankle')): continue
                if k not in best or e>best[k]['x']*sg: best[k]=p
            L=sorted(best.values(),key=lambda p:p['y']); fo=f('Regular',30); ys=[p['y'] for p in L]
            for _ in range(200):
                for i in range(1,len(ys)):
                    if ys[i]-ys[i-1]<37: m=(37-(ys[i]-ys[i-1]))/2; ys[i-1]-=m; ys[i]+=m
            for p,yy in zip(L,ys):
                lx=x-18 if sg<0 else x+CW+18; tl=d.textlength(p['name'],font=fo); d.text((lx-tl if sg<0 else lx,top+yy-17),p['name'],font=fo,fill=INK); d.line((lx+(6 if sg<0 else -6),top+yy,x+p['x']-sg*-10,top+p['y']),fill=(112,56,44),width=2)
        x+=CW+(2*lab-60 if n==0 else 2*lab-80) if n==0 else CW+2*lab-60
    im.save(out,quality=92); print(out,im.size)
def builds(out):
    top=290; left=60; gap=10; names=[('m_.4_.92','lean'),('m-simple-q','average'),('m_2.2_1','stout'),('m_3.4_1','heavy'),('w_.45_.85','lean'),('w-simple-q','average'),('w_2.1_1','full'),('w_3.4_1','heavy')]
    W=left*2+8*CW+7*gap+70; H=top+CH+50; im=Image.new('RGB',(W,H),PAPER); d=ImageDraw.Draw(im); head(d,W,'The same bones, different people','Only fat and muscle change. The weight hangs at the belly, flanks, hips and upper arms; head, knees, wrists and ankles stay as they are, as in an X-ray of a large person.')
    x=left
    for i,(n,t) in enumerate(names):
        if i==4: x+=70
        c=cell(n); im.paste(c,(x,top),c); fo=f('Bold',40); l=d.textlength(t,font=fo); d.text((x+CW/2-l/2,205),t,font=fo,fill=INK); x+=CW+gap
    im.save(out,quality=92); print(out,im.size)
study('m','The man, from the bones out','One figure in five steps, seen level from the front, the side and behind; the same light and the same pen for all.','sheet-1-man.jpg','body %s'%body('m'),'body 4,590')
study('w','The woman, from the bones out','The same five steps on her own skeleton: narrower ribs and shoulders, wider hips, thighs that run in to the knee.','sheet-2-woman.jpg','body %s'%body('w'),'body 4,780')
kept('sheet-3-points-kept.jpg'); builds('sheet-4-builds.jpg')
def heads(out):
    c0=Image.open('heads/m-bones-front.png'); cw,ch=c0.size; top=330; left=60; gap=14; mid=70; row=ch+34
    W=left*2+8*cw+6*gap+mid; H=top+3*row+30; im=Image.new('RGB',(W,H),PAPER); d=ImageDraw.Draw(im)
    head(d,W,'The heads, from the skull out','The skull redrawn: brow, cheekbone and its arch, jaw, teeth, the long back of the head. The face and the hair are laid on it. (In the game a face is painted on today\'s head.)')
    x=left
    for w,who in (('m','The man'),('w','The woman')):
        fo=f('Bold',44); d.text((x+2*cw+gap-d.textlength(who,font=fo)/2,196),who,font=fo,fill=INK)
        for i,(s,t) in enumerate((('bones','skull'),('flesh','muscle'),('simple','new head'),('today','today (paint left off)'))):
            if s=='today': d.rectangle((x-4,250,x+cw+4,H-20),fill=(238,229,212))
            fo=f('Italic',34); d.text((x+cw/2-d.textlength(t,font=fo)/2,258),t,font=fo,fill=SOFT)
            for r,v in enumerate(('front','q','left')):
                c=Image.open('heads/%s-%s-%s.png'%(w,s,v)).convert('RGBA'); im.paste(c,(int(x),top+r*row),c)
            x+=cw+gap
        x+=mid-gap
    im.save(out,quality=92); print(out,im.size)
heads('sheet-5-heads.jpg')
