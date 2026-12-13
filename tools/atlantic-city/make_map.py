#!/usr/bin/env python3
"""Make the map's data (g6_mapdata.js) from OpenStreetMap: Atlantic City and around, as it really lies.

    python3 tools/atlantic-city/make_map.py fetch DIR     # download the OpenStreetMap extracts into DIR (an Overpass server)
    python3 tools/atlantic-city/make_map.py make DIR      # turn them into g6_mapdata.js, beside this script

The downloads are data, not code: keep DIR apart from any scripts, and run this with python3 -I. Making needs shapely
(pip install shapely). The queries send only a box of latitudes and longitudes and the kinds of things wanted.

What it makes: land and marsh (from the coastline and the wetlands), streets and main roads, the boardwalk, place names,
and the table that ties each of the game's cross streets to the real one (ank). All in metres in the map's own frame:
u along the shore toward the Inlet, v inland, with the axis fitted to Pacific and Atlantic Avenues.
The data is (c) OpenStreetMap contributors and is offered under the Open Database License 1.0.
"""
import sys, os, json, math, re, time, subprocess
from collections import defaultdict

OVERPASS = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'   # (any Overpass server will do)
QUERIES = {
    'coast.json':   '[out:json][timeout:90];way["natural"="coastline"](39.27,-74.64,39.46,-74.33);out geom;',
    'places.json':  '[out:json][timeout:60];(node["place"~"^(city|town|village|suburb|hamlet|island|islet|neighbourhood)$"](39.25,-74.66,39.48,-74.30);node["natural"~"^(bay|strait|cape)$"](39.25,-74.66,39.48,-74.30);way["natural"~"^(bay|strait)$"](39.25,-74.66,39.48,-74.30);relation["natural"~"^(bay|strait)$"](39.25,-74.66,39.48,-74.30);node["man_made"="lighthouse"](39.25,-74.66,39.48,-74.30);nwr["name"~"Lucy"](39.30,-74.55,39.34,-74.50););out center tags;',
    'streets.json': '[out:json][timeout:120];way["highway"~"^(trunk|primary|secondary|tertiary|residential|unclassified|living_street)$"]["name"](39.29,-74.59,39.385,-74.405);out geom;',
    'roads.json':   '[out:json][timeout:120];way["highway"~"^(motorway|trunk|primary|secondary)$"](39.25,-74.66,39.48,-74.30);out geom;',
    'wet.json':     '[out:json][timeout:120];(way["natural"="wetland"](39.27,-74.64,39.46,-74.33);relation["natural"="wetland"](39.27,-74.64,39.46,-74.33););out geom;',
    'bw2.json':     '[out:json][timeout:60];(way["name"~"oardwalk"](39.30,-74.56,39.38,-74.41);way["highway"]["bridge:name"~"oardwalk"](39.30,-74.56,39.38,-74.41););out geom;',
}
HERE = os.path.dirname(os.path.abspath(__file__))
OUTF = os.path.join(HERE, 'g6_mapdata.js')

def fetch(d):
    os.makedirs(d, exist_ok=True)
    for f, q in QUERIES.items():
        for attempt in range(4):
            r = subprocess.run(['curl', '-sS', '-G', '-m', '240', '-o', os.path.join(d, f), '-w', '%{http_code}', '--data-urlencode', 'data=' + q, OVERPASS], capture_output=True, text=True)
            ok = r.stdout.strip() == '200'
            if ok:
                try: ok = 'elements' in json.load(open(os.path.join(d, f)))
                except Exception: ok = False
            print(f, r.stdout.strip(), 'ok' if ok else 'retrying')
            if ok: break
            time.sleep(20 * (attempt + 1))
        else:
            sys.exit(f + ': no answer from ' + OVERPASS)
        time.sleep(4)

if len(sys.argv) < 3 or sys.argv[1] not in ('fetch', 'make'):
    sys.exit(__doc__)
D = os.path.join(sys.argv[2], '')
if sys.argv[1] == 'fetch':
    fetch(D); sys.exit(0)

from shapely.geometry import LineString, Polygon, MultiPolygon, Point, box
from shapely.ops import unary_union, polygonize, linemerge, nearest_points
from shapely.strtree import STRtree
import shapely

# ---- reading the downloads: a flat local projection (metres east and north of a point in the middle of the island)
LAT0, LON0 = 39.36, -74.43
KX = math.cos(math.radians(LAT0)) * 111320.0; KY = 110574.0
def xy(lat, lon): return ((lon - LON0) * KX, (lat - LAT0) * KY)
def load(f): return json.load(open(D + f))['elements']
def wayxy(e): return [xy(p['lat'], p['lon']) for p in e.get('geometry') or [] if p]

# ---- the axis: the main direction of Pacific and Atlantic Avenues (u toward the Inlet, v turned left of it: inland)
NAMED = defaultdict(list)
for e in load('streets.json'):
    q = wayxy(e)
    if len(q) >= 2: NAMED[e['tags'].get('name')].append(q)
pts = [p for n in ('Pacific Avenue', 'Atlantic Avenue') for q in NAMED[n] for p in q]
mx = sum(p[0] for p in pts) / len(pts); my = sum(p[1] for p in pts) / len(pts)
sxx = sum((p[0] - mx) ** 2 for p in pts); syy = sum((p[1] - my) ** 2 for p in pts); sxy = sum((p[0] - mx) * (p[1] - my) for p in pts)
a = 0.5 * math.atan2(2 * sxy, sxx - syy); ux, uy = math.cos(a), math.sin(a)
if ux < 0: ux, uy = -ux, -uy
vx, vy = -uy, ux
print('axis: bearing', round(math.degrees(math.atan2(ux, uy)), 1))
def U(p): return ((p[0] - mx) * ux + (p[1] - my) * uy, (p[0] - mx) * vx + (p[1] - my) * vy)
def UL(pts): return [U(p) for p in pts]

# ---- the streets that run past Pacific Avenue down to the beach, in order from the Inlet
def beach_streets():
    N = {n: [[U(p) for p in q] for q in ws] for n, ws in NAMED.items()}
    pac = [p for q in N['Pacific Avenue'] for p in q]; atl = [p for q in N['Atlantic Avenue'] for p in q]
    def vat(line, u): return min(line, key=lambda p: abs(p[0] - u))[1]
    base = lambda n: re.sub(r'^(North|South) ', '', n)
    best = {}
    for n, ws in N.items():
        if re.search(r'(Court|Drive|Circle|Lane|Road|Terrace|Square|Plaza|Way|Walk|Alley|Row)$', n): continue
        segs = [(a, b) for q in ws for a, b in zip(q, q[1:])]; du = sum(abs(b[0] - a[0]) for a, b in segs); dv = sum(abs(b[1] - a[1]) for a, b in segs)
        if dv < 2.0 * du: continue
        lo = min((p for q in ws for p in q), key=lambda p: p[1])
        if not (-9300 < lo[0] < 6600): continue
        ref = vat(pac, lo[0]) if -5041 < lo[0] < 6392 else vat(atl, lo[0]) - 110
        gap = lo[1] - ref            # (how far on the ocean side of Pacific Avenue it reaches; negative = beyond it)
        if gap > -20: continue
        b = base(n)
        if b not in best or lo[1] < best[b][1]: best[b] = (lo[0], lo[1], round(gap), n)
    L = sorted(best.items(), key=lambda t: -t[1][0])
    return [[b, round(u), round(v)] for b, (u, v, g, n) in L]

# the frame of the drawn map (u along the shore toward the inlet, v inland), in metres
FU0,FU1,FV0,FV1=-7600,13200,-2600,9600
FRAME=box(FU0,FV0,FU1,FV1)
# ---- land: the coastline, closed against the frame, each face land or water by the coastline's side (land on its left)
coast=[LineString(UL(wayxy(e))) for e in load('coast.json') if len(e.get('geometry') or [])>=2]
cl=unary_union([c.intersection(FRAME) for c in coast])
faces=list(polygonize(unary_union([cl, FRAME.exterior])))
segs=[]
for c in coast:
    q=list(c.coords)
    for a,b in zip(q,q[1:]): segs.append((a,b))
from shapely.strtree import STRtree
segL=[LineString(s) for s in segs]; tree=STRtree(segL)
def isLand(poly):
    p=poly.representative_point(); i=tree.nearest(p); (ax,ay),(bx,by)=segs[i]
    q=nearest_points(segL[i], p)[0]; cx,cy=p.x-q.x, p.y-q.y
    return (bx-ax)*cy-(by-ay)*cx > 0      # (left of the way's direction)
land=unary_union([f for f in faces if isLand(f)])
print('land faces', sum(1 for f in faces if isLand(f)), 'of', len(faces), ' area km2', round(land.area/1e6,1))
# ---- marsh
def relpolys(e):
    outs=[LineString([U(xy(p['lat'],p['lon'])) for p in m['geometry']]) for m in e.get('members',[]) if m.get('role')=='outer' and m.get('geometry')]
    inn=[LineString([U(xy(p['lat'],p['lon'])) for p in m['geometry']]) for m in e.get('members',[]) if m.get('role')=='inner' and m.get('geometry')]
    P=unary_union(list(polygonize(unary_union(outs)))) if outs else None
    if P is not None and inn: P=P.difference(unary_union(list(polygonize(unary_union(inn)))))
    return P
wet=[]
for e in load('wet.json'):
    try:
        if e['type']=='way':
            q=UL(wayxy(e))
            if len(q)>=4 and q[0]==q[-1]: wet.append(Polygon(q).buffer(0))
        else:
            P=relpolys(e)
            if P is not None: wet.append(P.buffer(0))
    except Exception as ex: pass
wet=unary_union(wet).intersection(FRAME).intersection(land.buffer(5))
print('marsh km2', round(wet.area/1e6,1))
# ---- flat, delta-coded integer rings and lines
def enc(coords, tol):
    out=[]; px=py=0
    for i,(x,y) in enumerate(coords):
        X,Y=int(round(x)),int(round(y)); out+= [X-px, Y-py]; px,py=X,Y
    return out
def polys(g, tol, minA):
    res=[]
    gs=[g] if isinstance(g,Polygon) else list(getattr(g,'geoms',[]))
    for P in gs:
        if not isinstance(P,Polygon) or P.area<minA: continue
        P=P.simplify(tol, preserve_topology=True)
        if P.is_empty: continue
        for Q in ([P] if isinstance(P,Polygon) else P.geoms):
            rings=[list(Q.exterior.coords)[:-1]]+[list(r.coords)[:-1] for r in Q.interiors if Polygon(r).area>minA]
            res.append([enc(r,tol) for r in rings if len(r)>=3])
    return res
LAND=polys(land, 7, 1500); WET=polys(wet, 9, 4000)
# ---- streets on the island, and the main roads
def cls(t):
    h=t.get('highway',''); n=t.get('name','')
    if h=='motorway' or h=='motorway_link': return 4
    if h in ('trunk','primary'): return 3
    if re.match(r'^(Pacific|Atlantic|Ventnor|Arctic|Baltic|Mediterranean|Adriatic|Fairmount|Winchester|Wabash|Amherst|Monmouth|Absecon) (Avenue|Boulevard)$', n): return 2
    if h in ('secondary',): return 2
    return 1
seen=set(); STR=[]
def addways(f, only=None):
    for e in load(f):
        if e['id'] in seen or len(e.get('geometry') or [])<2: continue
        t=e.get('tags',{}); c=cls(t)
        if only and c not in only: continue
        if t.get('highway','').endswith('_link') and c<4: continue
        seen.add(e['id']); g=LineString(UL(wayxy(e))).intersection(FRAME)
        if g.is_empty: continue
        for L in ([g] if g.geom_type=='LineString' else [x for x in getattr(g,'geoms',[]) if x.geom_type=='LineString']):
            L=L.simplify(2.5 if c<3 else 5)
            if L.length<12: continue
            STR.append([c]+enc(list(L.coords),0))
addways('streets.json'); addways('roads.json')
# ---- the boardwalk
BW=[]; bwlines=[]
for e in load('bw2.json'):
    t=e.get('tags',{})
    if t.get('highway')=='pedestrian' and t.get('name') in ('Atlantic City Boardwalk','Boardwalk','Ventnor City Boardwalk'):
        L=LineString(UL(wayxy(e))); bwlines.append(L); BW.append(enc(list(L.simplify(2).coords),0))
bwU=unary_union(bwlines)
print('boardwalk km', round(bwU.length/1000,2))
# ---- names on the map
LAB=[]; KIND={'city':0,'town':0,'village':1,'suburb':2,'neighbourhood':3,'hamlet':2,'island':4,'islet':4,'bay':5,'strait':5,'cape':5}
for e in load('places.json'):
    t=e.get('tags',{}); n=t.get('name'); c=e.get('center') or ({'lat':e.get('lat'),'lon':e.get('lon')} if e.get('lat') else None)
    if not n or not c: continue
    k=t.get('place') or t.get('natural') or ('lighthouse' if t.get('man_made')=='lighthouse' else 'lucy' if 'Lucy' in n else None)
    if k is None: continue
    u,v=U(xy(c['lat'],c['lon']))
    if not (FU0<u<FU1 and FV0<v<FV1): continue
    LAB.append([n, round(u), round(v), {'lighthouse':6,'lucy':7}.get(k, KIND.get(k,3))])
LAB.append(['Atlantic Ocean', 3000, -1800, 8])
for n,la,lo,k in [('Absecon Lighthouse',39.36626,-74.41419,6),('Absecon Inlet',39.3772,-74.4108,5),('Absecon Island',39.338,-74.478,4)]:
    u,v=U(xy(la,lo)); LAB.append([n, round(u), round(v), k])
print(len(LAB),'labels')
# ---- the game's streets, block for block from the inlet, then squeezed down the shore to Lucy at Margate
STREETS=beach_streets()
SU={re.sub(r' (Avenue|Place|Boulevard)$','',b):u for b,u,v in STREETS}
SU['Tennessee']=SU.pop('Tennesee'); SU['Illinois']=SU['Doctor Martin Luther King Junior']
ORDER=[('New Hampshire',16),('Vermont',15),('Rhode Island',14),('Massachusetts',13),('Connecticut',12),('New Jersey',11),('Delaware',10),('States',9),('Maryland',8),
 ('Virginia',7),('Pennsylvania',6),('North Carolina',5),('South Carolina',4),('Tennessee',3),('Saint James',2),('New York',1),('Kentucky',0),('Illinois',-1),('Indiana',-2),
 ('Park',-3),('Ohio',-4),('Michigan',-5),('Arkansas',-6),('Missouri',-7),('Columbia',-8),('Mississippi',-9),('Florida',-10),('Bellevue',-11),('Texas',-12),('California',-13),
 ('Iowa',-14),('Brighton',-15),('Chelsea',-16),('Jackson',-17),('Decatur',-18),('Washington',-19),('Jefferson',-20),('Monroe',-21)]
KIND2={'Saint James':'Place','Park':'Place','Columbia':'Place'}
def full(b, now):
    if b=='Illinois' and now: return 'Martin Luther King Blvd'
    if b=='Saint James': return 'St. James Place'
    return b+' '+KIND2.get(b,'Avenue')
pac=unary_union([LineString(UL(wayxy(e))) for e in load('streets.json') if e['tags'].get('name')=='Pacific Avenue' and len(e['geometry'])>=2])
atl=unary_union([LineString(UL(wayxy(e))) for e in load('streets.json') if e['tags'].get('name')=='Atlantic Avenue' and len(e['geometry'])>=2])
arc=unary_union([LineString(UL(wayxy(e))) for e in load('streets.json') if e['tags'].get('name')=='Arctic Avenue' and len(e['geometry'])>=2])
def vOn(g,u):
    x=g.intersection(LineString([(u,-3000),(u,4000)]))
    if x.is_empty: return None
    pts=[x] if x.geom_type=='Point' else [p for p in getattr(x,'geoms',[]) if p.geom_type=='Point']
    return min(p.y for p in pts) if pts else None
def across(u, v_in):  # the island's ocean and bay shores along the line at u, through the point (u, v_in)
    x=land.intersection(LineString([(u,-3000),(u,6000)]))
    for s in ([x] if x.geom_type=='LineString' else getattr(x,'geoms',[])):
        ys=[c[1] for c in s.coords]
        if min(ys)-1<=v_in<=max(ys)+1: return min(ys), max(ys)
    return None, None
ANK=[]; prevU=None
for b,k in ORDER:
    u=SU[b]
    if prevU is not None and prevU-u<45: u=prevU-45     # (two streets that meet the boards at one spot: kept a step apart)
    prevU=u
    vp=vOn(pac,u); va=vOn(atl,u); vr=vOn(arc,u)
    if va is None: va=vOn(atl,u+40) or 30
    if vp is None: vp=va-110
    if vr is None or vr<va: vr=va+(va-vp)*0.95
    vs,vb=across(u, va)
    if vs is None: vs,vb=vp-240, va+900
    bwv=None
    x=bwU.intersection(LineString([(u,vs+40),(u,vp-20)]))
    if not x.is_empty:
        import shapely; pts=shapely.get_coordinates(x); bwv=float(min(p[1] for p in pts)) if len(pts) else None
    ANK.append([420*k, round(u), vs, bwv, vp, va, vr, vb, full(b,False), full(b,True)])
# (smoothed along the shore: the boardwalk's distance from Pacific Avenue filled in where the line is missing; the bay's edge by a running median)
def fill(vals):
    idx=[i for i,v in enumerate(vals) if v is not None]
    out=[]
    for i,v in enumerate(vals):
        if v is not None: out.append(v); continue
        lo=max([j for j in idx if j<i], default=None); hi=min([j for j in idx if j>i], default=None)
        if lo is None: out.append(vals[hi]) 
        elif hi is None: out.append(vals[lo])
        else: t=(i-lo)/(hi-lo); out.append(vals[lo]+(vals[hi]-vals[lo])*t)
    return out
def med3(v): return [sorted(v[max(0,i-1):i+2])[len(v[max(0,i-1):i+2])//2] for i in range(len(v))]
gap=fill([(a[4]-a[3]) if a[3] is not None else None for a in ANK]); gap=med3(gap)
bay=med3([a[7]-a[6] for a in ANK]); sea=med3([a[4]-a[2] for a in ANK])
A2=[]
for a,g,bb,ss in zip(ANK,gap,bay,sea):
    x,u,vs,_,vp,va,vr,vb,n27,nn=a
    if va<vp+60: va=vp+110        # (in Margate the avenues' lines cross: kept in their order)
    if vr<va+60: vr=va+100
    bwl=vp-g; vs=vp-max(ss, g+60); vb=vr+max(bb, 150)
    A2.append([x, round(u), round(vs), round(bwl-18), round(bwl), round(vp), round(va), round(vr), round(vb), n27, nn])
ANK=A2
dec=[a for a in ANK if a[9]=='Decatur Avenue'][0]
for a in ANK:
    if a[0]<dec[0]: a[2:9]=dec[2:9]      # (past Lucy, Margate's shore kept as at Decatur Avenue)
for a in ANK: print('  game x %6d  %-26s u %6d  sea %5d bw %5d..%5d pac %5d atl %5d arc %5d bay %5d' % (a[0], a[9], a[1], a[2], a[3], a[4], a[5], a[6], a[7], a[8]))
# Lucy, the lighthouse and the inlet, for the game's own places
lucy=[l for l in LAB if l[3]==7]; light=[l for l in LAB if l[3]==6]
OUT={ 'box':[FU0,FV0,FU1,FV1], 'land':LAND, 'wet':WET, 'str':STR, 'bw':BW, 'lab':LAB, 'ank':ANK,
      'lucy':lucy[0][1:3] if lucy else None, 'light':[l for l in LAB if l[3]==6][0][1:3] }
js=json.dumps(OUT, separators=(',',':'), ensure_ascii=False)
print('bytes', len(js), ' land rings', sum(len(p) for p in LAND), ' pts', sum(len(r)//2 for p in LAND for r in p), ' marsh pts', sum(len(r)//2 for p in WET for r in p), ' street pieces', len(STR), ' street pts', sum((len(s)-1)//2 for s in STR))

HEAD="""  // ---------- THE MAP'S DATA: Atlantic City and around, as it really lies (machine-made; remake it with make_map.py, never by hand) ----------
  // Map data (c) OpenStreetMap contributors. This block of data is a derivative of the OpenStreetMap database and is
  // available under the Open Database License 1.0 (opendatacommons.org/licenses/odbl/1-0/). Its frame: metres, u along
  // the shore toward the Inlet, v inland. land/wet: rings, each a run of (du,dv) steps from the last point; str: a class
  // (1 street, 2 avenue, 3 main road, 4 expressway) then steps; lab: [name, u, v, kind]; ank: each game street and the real
  // one it stands for: [game x, u, the waterline, the boards' sea edge, the boards' land edge, Pacific, Atlantic, Arctic,
  // the bay's edge (each a v), its name in 1927, its name today].
"""
open(OUTF,'w',encoding='utf-8').write(HEAD+'  const ACMAP='+js+';\n')
print('wrote g6_mapdata.js', len(HEAD)+len(js))
