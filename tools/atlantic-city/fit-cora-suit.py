#!/usr/bin/env python3
"""The cut of Cora's bathing suit at the legs (the steward, 27 December 2026, with a picture of how it should sit).

Her suit is painted on her skin. It ran 45 mm down the insides of the thighs, below where the legs part, so it was split in two there.
Now it closes in one piece where they part (0.79 m up) and the leg line rises from there to the hip: nearly straight in front, fuller
behind. Each point of the picture is looked up on her body and coloured by where it lies there; nothing else of her is touched.

  python3 fit-cora-suit.py        repaints the picture in the three figures and in the page that shows her; then: node pack-cora.mjs
"""
import base64, io, json, struct
from pathlib import Path
import numpy as np
from PIL import Image

DIR=Path(__file__).resolve().parent/'assets/cora-in-ink'
WEB, HIP, HALF, FLAT = .786, .926, .182, .016      # metres: where it closes; its height at the side; how far out that is; half the width of the closing
SUIT, LIGHT, DARK, SKIN = (np.array(c,float) for c in ((169,37,58),(203,50,66),(84,22,44),(247,176,138)))

def edge(x,z):                                       # the height of the leg line over a point of the body
    u=np.clip((np.abs(x)-FLAT)/(HALF-FLAT),0,1); b=np.clip((.02-z)/.05,0,1); b=b*b*(3-2*b)
    return WEB+(HIP-WEB)*((1-b)*u**.92+b*u**1.55)

def glb(path):
    b=path.read_bytes(); n=struct.unpack_from('<I',b,12)[0]; return json.loads(b[20:20+n]), b[28+n:]
def acc(j,d,i):
    a=j['accessors'][i]; v=j['bufferViews'][a['bufferView']]; w={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]; t={5126:'<f4',5123:'<u2',5121:'u1'}[a['componentType']]
    return np.frombuffer(d,t,a['count']*w,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,w)

def repaint(im,P,U,I):
    N=im.shape[0]; out=im.astype(float); pos=np.full((N,N,3),np.nan)
    for t in I:                                      # where on her body each point of the picture lies
        q,u=P[t],U[t]*N-.5
        if q[:,1].min()>1.0 or q[:,1].max()<.62 or U[t][:,0].max()>.62 or np.abs(q[:,0]).max()>.26: continue
        lo=np.floor(u.min(0)-2).astype(int); hi=np.ceil(u.max(0)+2).astype(int); X,Y=np.meshgrid(np.arange(lo[0],hi[0]+1),np.arange(lo[1],hi[1]+1))
        (ax,ay),(bx,by),(cx,cy)=u; D=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy)
        if abs(D)<1e-9: continue
        a=((by-cy)*(X-cx)+(cx-bx)*(Y-cy))/D; b=((cy-ay)*(X-cx)+(ax-cx)*(Y-cy))/D; c=1-a-b; m=np.minimum(np.minimum(a,b),c)
        inside=m>=-1e-6; near=m>-2.2/max(4,np.sqrt(abs(D))); ok=(near)&(X>=0)&(X<N)&(Y>=0)&(Y<N)
        for only in (False,True):                    # (the rim of a patch is painted a little over, so no seam shows; a patch's own points come first)
            k=ok&(inside if only else ~inside); p=a[k][:,None]*q[0]+b[k][:,None]*q[1]+c[k][:,None]*q[2]; y,x=Y[k],X[k]; w=np.ones(len(y),bool) if only else np.isnan(pos[y,x,0]); pos[y[w],x[w]]=p[w]
    x,y,z=pos[...,0],pos[...,1],pos[...,2]; e=edge(x,z); g=(edge(np.abs(x)+.002,z)-e)/.002; d=(y-e)/np.sqrt(1+np.minimum(g,3)**2)
    zone=~np.isnan(x)&(y<.955); S=lambda a,b,v:(lambda t:t*t*(3-2*t))(np.clip((v-a)/(b-a),0,1)); mix=lambda A,B,t:A+(B-A)*t[...,None]
    d=np.nan_to_num(d); c=mix(SKIN,DARK,S(-.0030,-.0012,d)); c=mix(c,LIGHT,S(.0002,.0016,d)); c=mix(c,SUIT,S(.0040,.0062,d)); was=np.abs(im.astype(float)-SKIN).sum(-1)>26
    m=zone&((d>-.0032)|was); out[m]=c[m]; return out.round().astype('u1')

def main():
    page=DIR/'Cora-in-Ink.html'; html=page.read_text(); swapped=0
    for name in ('Near','Mid','Far'):
        path=DIR/f'Cora-Ink-{name}.glb'; old=path.read_bytes(); j,d=glb(path); A=j['meshes'][0]['primitives'][0]; iv=j['images'][0]['bufferView']; v=j['bufferViews'][iv]; o=v.get('byteOffset',0)
        im=np.array(Image.open(io.BytesIO(d[o:o+v['byteLength']])).convert('RGB')); new=repaint(im,acc(j,d,A['attributes']['POSITION']),acc(j,d,A['attributes']['TEXCOORD_0']),acc(j,d,A['indices']).reshape(-1,3))
        f=io.BytesIO(); Image.fromarray(new).save(f,'JPEG',quality=93,subsampling=0); pic=f.getvalue(); end=min([w['byteOffset'] for w in j['bufferViews'] if w.get('byteOffset',0)>o]+[len(d)]); pic+=b'\0'*(-len(pic)%4); by=len(pic)-(end-o)
        for w in j['bufferViews']:                   # (what lies behind the picture moves along)
            if w.get('byteOffset',0)>o: w['byteOffset']+=by
        v['byteLength']=len(f.getvalue()); body=d[:o]+pic+d[end:]; body+=b'\0'*(-len(body)%4); j['buffers'][0]['byteLength']=len(body)
        h=json.dumps(j,separators=(',',':')).encode(); h+=b' '*(-len(h)%4); out=struct.pack('<4sII',b'glTF',2,28+len(h)+len(body))+struct.pack('<I4s',len(h),b'JSON')+h+struct.pack('<I4s',len(body),b'BIN\0')+body
        a=base64.b64encode(old).decode(); k=html.count(a); html=html.replace(a,base64.b64encode(out).decode()); swapped+=k; path.write_bytes(out); print(name,im.shape[0],len(old),'->',len(out),'in the page',k)
    if swapped: page.write_text(html)
if __name__=='__main__': main()
