#!/usr/bin/env python3
"""Make the land around the game's town (g8_landdata.js) from OpenStreetMap: the rest of the island, the meadows and the
bay, Brigantine across the Inlet, and the mainland, set out in the game's own units around its town.

    python3 -I tools/atlantic-city/make_land.py fetch DIR      # the extra downloads (rail, all streets, sand, land use) into DIR
    python3 -I tools/atlantic-city/make_land.py make OSM DIR   # OSM: make_map.py's downloads; DIR: this script's

It reads the map's data (g6_mapdata.js, made by make_map.py) for the land, the marsh and the table of streets, and the two
folders of downloads. The downloads are data, not code: keep them apart from any scripts. Making needs shapely.
The queries send only a box of latitudes and longitudes and the kinds of things wanted.

How the real land is laid around the game's town (all in the map's frame first: metres, u along the shore toward the
Inlet, v inland):
  x: through the table of streets, so the real cross streets carry on the game's (from Chelsea Avenue to the Inlet as they
     are; Ventnor and Margate up to Lucy squeezed, as the game's own town squeezes them); past either end, straight on at
     the game's scale, then closer (the far shore drawn nearer than it is, to be seen at all). Far inland (the bay behind
     and the mainland) Ventnor and Margate are not squeezed: the shift between lies over the bay;
  z: on the sea side of the boards, the beach widened as the game widens it (the waterline lands on the game's); inland,
     the game's scale out to 2.2 km from the boards (the town past Arctic Avenue, to the bay), then closer, as along x.
Whatever falls on the game's own town, beach and sea in front of it is cut away: the game has its own there.
How built up each place was in 1927 (and is today) is set in the table DEV below, from the census and the histories.
The data is (c) OpenStreetMap contributors and is offered under the Open Database License 1.0.
"""
import sys, os, json, math, re, subprocess, time

OVERPASS = 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'
BOX = '(39.25,-74.66,39.48,-74.30)'
QUERIES = {
    'rail.json': '[out:json][timeout:120];(way["railway"~"^(rail|abandoned|disused|razed|light_rail|tram|construction)$"]%s;way["abandoned:railway"]%s;way["historic:railway"]%s;);out geom;' % (BOX, BOX, BOX),
    'streets2.json': '[out:json][timeout:180];way["highway"~"^(trunk|primary|secondary|tertiary|residential|unclassified|living_street|service)$"]%s;out geom;' % BOX,
    'sand.json': '[out:json][timeout:120];(way["natural"~"^(beach|sand|dune|scrub|heath|grassland)$"]%s;relation["natural"~"^(beach|sand|dune)$"]%s;);out geom;' % (BOX, BOX),
    'land.json': '[out:json][timeout:180];(way["landuse"~"^(forest|farmland|orchard|meadow|residential|commercial|retail|industrial|cemetery)$"]%s;way["natural"="wood"]%s;way["leisure"~"^(golf_course|park)$"]%s;way["aeroway"~"^(aerodrome|runway)$"]%s;way["disused:aeroway"]%s;);out geom;' % (BOX, BOX, BOX, BOX, BOX),
}
HERE = os.path.dirname(os.path.abspath(__file__))
OUTF = os.path.join(HERE, 'g8_landdata.js')

if len(sys.argv) < 3 or sys.argv[1] not in ('fetch', 'make') or (sys.argv[1] == 'make' and len(sys.argv) < 4):
    sys.exit(__doc__)
if sys.argv[1] == 'fetch':
    d = sys.argv[2]; os.makedirs(d, exist_ok=True)
    for f, q in QUERIES.items():
        for attempt in range(5):
            r = subprocess.run(['curl', '-sS', '-G', '-m', '300', '-o', os.path.join(d, f), '-w', '%{http_code}', '--data-urlencode', 'data=' + q, OVERPASS], capture_output=True, text=True)
            ok = r.stdout.strip() == '200'
            if ok:
                try: ok = 'elements' in json.load(open(os.path.join(d, f)))
                except Exception: ok = False
            print(f, r.stdout.strip(), 'ok' if ok else 'retrying')
            if ok: break
            time.sleep(20 * (attempt + 1))
        else: sys.exit(f + ': no answer')
        time.sleep(5)
    sys.exit(0)

from shapely.geometry import LineString, Polygon, MultiPolygon, Point, box, mapping
from shapely.ops import unary_union, polygonize
from shapely.prepared import prep
import shapely
D1 = os.path.join(sys.argv[2], ''); D2 = os.path.join(sys.argv[3], '')

# ---- the map's data, and its frame (the same axis make_map.py fits on Pacific and Atlantic Avenues)
s = open(os.path.join(HERE, 'g6_mapdata.js'), encoding='utf-8').read()
AC = json.loads(s[s.index('{'):s.rindex('}') + 1])
LAT0, LON0 = 39.36, -74.43
KX = math.cos(math.radians(LAT0)) * 111320.0; KY = 110574.0
def xy(lat, lon): return ((lon - LON0) * KX, (lat - LAT0) * KY)
def load(d, f): return json.load(open(d + f))['elements']
def wayxy(e): return [xy(p['lat'], p['lon']) for p in e.get('geometry') or [] if p]
pts = [p for e in load(D1, 'streets.json') if e['tags'].get('name') in ('Pacific Avenue', 'Atlantic Avenue') for p in wayxy(e)]
mx = sum(p[0] for p in pts) / len(pts); my = sum(p[1] for p in pts) / len(pts)
sxx = sum((p[0] - mx) ** 2 for p in pts); syy = sum((p[1] - my) ** 2 for p in pts); sxy = sum((p[0] - mx) * (p[1] - my) for p in pts)
a = 0.5 * math.atan2(2 * sxy, sxx - syy); ux, uy = math.cos(a), math.sin(a)
if ux < 0: ux, uy = -ux, -uy
vx, vy = -uy, ux
def U(p): return ((p[0] - mx) * ux + (p[1] - my) * uy, (p[0] - mx) * vx + (p[1] - my) * vy)
chk = U(xy(39.320612, -74.511479))   # (Lucy the Elephant, for a check against the map's own)
print('frame check: Lucy at', [round(c) for c in chk], 'map says', AC['lucy'])

def dec(r):
    out = []; x = y = 0
    for i in range(0, len(r), 2): x += r[i]; y += r[i + 1]; out.append((x, y))
    return out
def ringsPoly(p):
    R = [dec(r) for r in p]
    try: return Polygon(R[0], R[1:]).buffer(0)
    except Exception: return None
LAND = unary_union([q for q in (ringsPoly(p) for p in AC['land']) if q is not None])
WET = unary_union([q for q in (ringsPoly(p) for p in AC['wet']) if q is not None])
FRAME = box(*AC['box'])

# ---- the game's constants (as in a_head.js)
X0, X1, BAY_Z, INLET_X, TOWN_Y = -9400, 7200, -2700, 6900, 30
def shoreZ(x): return 1150 + 40 * math.sin(x * 0.0011) + 18 * math.sin(x * 0.0047 + 1.3)
S, S2 = 3.45, 1.25          # (game units to a metre: the game's own scale, and the far shore's)
NEAR_V, NEAR_U = 2200.0, 2000.0

# ---- the table of streets, by u: x, and the sea, the boards' land edge
ANK = sorted([(a[1], a[0], a[2], a[4]) for a in AC['ank']])    # (u, game x, the waterline v, the boards' land edge v)
CH = [a for a in AC['ank'] if a[9] == 'Chelsea Avenue'][0]; U_CH, X_CH = CH[1], CH[0]
U_IN, X_IN = 6560.0, float(X1)                                  # (the Inlet's end, as the map has it)
TAB = [(u, x) for (u, x, vs, vb) in ANK] + [(U_IN, X_IN)]           # (all of it: Margate by Lucy, squeezed as the game has it, too)
U_W, X_W = TAB[0]
def lerpTab(T, u):
    for (u0, x0), (u1, x1) in zip(T, T[1:]):
        if u <= u1: return x0 + (x1 - x0) * (u - u0) / (u1 - u0)
    return T[-1][1]
def far(d, near): return S * d if d <= near else S * near + S2 * (d - near)
def sstep(a, b, x): t = min(1.0, max(0.0, (x - a) / (b - a))); return t * t * (3 - 2 * t)
def gx(u, d=0.0):
    """x for u, d metres inland of the boards. By the island, as the game's own town has it (Margate squeezed up to Lucy, the
    rest of Margate and Longport past her); far inland (the bay and the mainland behind), not squeezed: the blend between
    lies over the bay."""
    if u > U_IN: return X_IN + far(u - U_IN, NEAR_U)
    if u >= U_CH: return lerpTab(TAB, u)
    a = lerpTab(TAB, u) if u >= U_W else X_W - far(U_W - u, NEAR_U)
    b = X_CH - far(U_CH - u, 600.0)
    t = sstep(900.0, 4000.0, d); return a * (1 - t) + b * t
SEA = sorted([(u, vs, vb) for (u, x, vs, vb) in ANK])                 # (past either end: as at the end)
def seaAt(u):
    if u <= SEA[0][0]: return SEA[0][1], SEA[0][2]
    if u >= SEA[-1][0]: return SEA[-1][1], SEA[-1][2]
    for (u0, s0, b0), (u1, s1, b1) in zip(SEA, SEA[1:]):
        if u <= u1: t = (u - u0) / (u1 - u0); return s0 + (s1 - s0) * t, b0 + (b1 - b0) * t
def G(u, v):
    vs, vb = seaAt(u); x = gx(u, v - vb)
    if v < vb:                                                            # (the beach, widened as the game's: the waterline on the game's)
        w = max(40.0, vb - vs); d = vb - v; k = shoreZ(x) / w
        z = d * k if d <= w else w * k + (d - w) * S
        t = sstep(6600, 7100, u); z = z * (1 - t) + d * S * t            # (past the Inlet's tip: the plain scale)
    else: z = -far(v - vb, NEAR_V)
    return (x, z)
def Gl(coords, step=25.0):
    out = []; c = list(coords)
    for (a, b) in zip(c, c[1:]):
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / step))
        for k in range(n): t = k / n; out.append(G(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    out.append(G(*c[-1])); return out
def Gpoly(P):
    if P.is_empty: return P
    if P.geom_type == 'MultiPolygon' or P.geom_type == 'GeometryCollection': return unary_union([Gpoly(q) for q in P.geoms if q.geom_type in ('Polygon', 'MultiPolygon')])
    if P.geom_type != 'Polygon': return Polygon()
    try:
        q = Polygon(Gl(P.exterior.coords)[:-1], [Gl(r.coords)[:-1] for r in P.interiors])
        return q if q.is_valid else shapely.make_valid(q)
    except Exception: return Polygon()

# ---- the game's own ground: cut away (its town, its beach, the sea before it); and how far out the land is kept
CUT = unary_union([box(X0 + 400, BAY_Z - 120, INLET_X, 40), box(X0 + 300, -40, INLET_X + 200, 9000)])
KEEP = box(-30000, -17500, 30000, 9000)

# ---- how built up: 1927 and today (each from 0, nothing, to 1, built solid), by place
PLACES = {l[0]: (l[1], l[2]) for l in AC['lab']}
def near(name, r, m=None): c = PLACES.get(name); return (lambda u, v: max(0.0, 1 - math.hypot(u - c[0], v - c[1]) / r)) if c else (lambda u, v: 0.0)
ON_ISLAND = prep(LAND.buffer(0))
def island_part(u, v):        # which stretch of Absecon Island (or None)
    vs, vb = seaAt(u)
    if v > vb + 3400: return None
    if u > 6700: return None
    return 'ac' if u >= U_CH - 30 else 'ventnor' if u >= 1089 else 'margate' if u >= -4400 else 'longport'
DEV27 = {'ac': 1.0, 'ventnor': 0.75, 'margate': 0.42, 'longport': 0.3}
def dev(u, v):
    """(1927, today) for a point in the map's frame"""
    p = island_part(u, v); vs, vb = seaAt(u); d = v - vb
    if p:
        t27 = DEV27[p]
        if p != 'ac': t27 *= 1.0 if d < 500 else 0.55 if d < 900 else 0.2     # (the beach blocks first; the bay side later)
        elif d > 2300: t27 *= 0.35                                               # (the far bay side of the city: newer)
        tnow = 0.72 if (p == 'ac' and 800 < d < 2600) else 1.0                   # (the north side today: lots stand empty)
        return t27, tnow
    if u > 6700 and v < 5200:                                                    # (Brigantine: dunes, a few cottages by the bridge)
        return 0.05 + 0.25 * near('Brigantine', 1400)(u, v), 1.0
    # the mainland: small towns along the Shore Road, farms and pines between
    t = max(0.75 * near('Pleasantville', 1500)(u, v), 0.55 * near('Absecon', 1000)(u, v), 0.4 * near('Northfield', 900)(u, v),
            0.4 * near('Linwood', 900)(u, v), 0.3 * near('Bargaintown', 600)(u, v), 0.3 * near('West Atlantic City', 700)(u, v))
    return t, 0.95

# ---- the layers, in the map's frame
def polysOf(els, keep):
    out = []
    for e in els:
        t = e.get('tags', {})
        if not keep(t): continue
        try:
            if e['type'] == 'way':
                q = [U(p) for p in wayxy(e)]
                if len(q) >= 4 and q[0] == q[-1]: out.append(Polygon(q).buffer(0))
            else:
                outs = [LineString([U(xy(p['lat'], p['lon'])) for p in m['geometry']]) for m in e.get('members', []) if m.get('role') == 'outer' and m.get('geometry')]
                if outs: out.append(unary_union(list(polygonize(unary_union(outs)))).buffer(0))
        except Exception: pass
    return unary_union(out) if out else Polygon()
sandEl = load(D2, 'sand.json'); landEl = load(D2, 'land.json')
BEACHP = polysOf(sandEl, lambda t: t.get('natural') in ('beach', 'sand', 'dune'))
WOODP = polysOf(landEl, lambda t: t.get('landuse') == 'forest' or t.get('natural') == 'wood')
FARMP = polysOf(landEl, lambda t: t.get('landuse') in ('farmland', 'orchard', 'meadow'))
# the beach: on the ocean side of the boards' line along the table; past its ends (Longport's point, the Inlet's tip), as
# wide as at the table's end from the real waterline (the island's own ocean edge there)
ISLAND = max((g for g in (getattr(LAND, 'geoms', None) or [LAND])), key=lambda g: g.area if g.distance(Point(*AC['lucy'])) < 1 else 0)
def coastV(u):
    x = ISLAND.intersection(LineString([(u, -4000), (u, 3000)]))
    return None if x.is_empty else min(c[1] for c in shapely.get_coordinates(x))
def beachLine(u):
    vs, vb = seaAt(u)
    if SEA[0][0] <= u <= SEA[-1][0]: return vb
    c = coastV(u); return vb if c is None else c + (vb - vs)
seaside = Polygon([(u, beachLine(u)) for u in range(-8200, 6800, 40)] + [(6800, -4000), (-8200, -4000)])
dry = LAND.difference(WET)
beach = dry.intersection(unary_union([seaside, BEACHP.buffer(0)])).intersection(FRAME)
dry = dry.difference(beach)
marsh = LAND.intersection(WET)
wood = WOODP.intersection(dry)
print('km2: dry', round(dry.area / 1e6, 1), 'beach', round(beach.area / 1e6, 1), 'marsh', round(marsh.area / 1e6, 1), 'wood', round(wood.area / 1e6, 1))

# ---- into the game's units, with the game's own ground cut out
def toGame(P, tol, minA):
    g = Gpoly(P.simplify(4, preserve_topology=True))
    g = unary_union([q for q in (getattr(g, 'geoms', None) or [g]) if q.geom_type in ('Polygon', 'MultiPolygon')]).intersection(KEEP).difference(CUT)
    g = g.simplify(tol, preserve_topology=True)
    res = []
    for q in ([g] if g.geom_type == 'Polygon' else [x for x in getattr(g, 'geoms', []) if x.geom_type == 'Polygon']):
        if q.area < minA: continue
        res.append(q)
    return res
def enc(coords):
    out = []; px = py = 0
    for (x, y) in coords: X, Y = int(round(x)), int(round(y)); out += [X - px, Y - py]; px, py = X, Y
    return out
def encPolys(L): return [[enc(list(q.exterior.coords)[:-1])] + [enc(list(r.coords)[:-1]) for r in q.interiors if Polygon(r).area > 3000] for q in L]
DRY = toGame(dry, 10, 4000); BEACH = toGame(beach, 10, 3000); MARSH = toGame(marsh, 14, 9000); WOOD = toGame(wood, 30, 60000)
print('game polys: dry', len(DRY), 'beach', len(BEACH), 'marsh', len(MARSH), 'wood', len(WOOD))

# ---- streets: every street, with how built up its side is in each year (a digit, 0..9)
def clsOf(t):
    h = t.get('highway', '')
    if h.startswith('motorway'): return 4
    if h in ('trunk', 'primary'): return 3
    if h in ('secondary', 'tertiary'): return 2
    return 1
OLD_ROADS = re.compile(r'^(Shore Road|New Road|Main Street|Albany Avenue|Absecon Boulevard|White Horse Pike|Black Horse Pike|Atlantic Avenue|Ventnor Avenue|Pacific Avenue|Brigantine Boulevard|Old Turnpike|Tilton Road|Washington Avenue|Franklin Boulevard|New York Avenue)$')
def Gl0(coords, step):        # (the points along a line every step metres, in the map's frame)
    out = []; c = list(coords)
    for (a, b) in zip(c, c[1:]):
        n = max(1, int(math.hypot(b[0] - a[0], b[1] - a[1]) / step))
        for k in range(n): t = k / n; out.append((a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t))
    out.append(c[-1]); return out
def squeezed(u, v): return abs(G(u + 5, v)[0] - G(u - 5, v)[0]) / 10.0 < 1.0
STR = []; seen = set()
for f, d in (('streets2.json', D2), ('roads.json', D1)):
    for e in load(d, f):
        if e['id'] in seen or len(e.get('geometry') or []) < 2: continue
        seen.add(e['id']); t = e.get('tags', {}); h = t.get('highway', '')
        if h == 'service' or h.endswith('_link'): continue
        c = clsOf(t); q = [U(p) for p in wayxy(e)]
        L = LineString(q).intersection(FRAME)
        if L.is_empty: continue
        runs = []
        for part in ([L] if L.geom_type == 'LineString' else [x for x in getattr(L, 'geoms', []) if x.geom_type == 'LineString']):
            run = []                                    # (where the land is squeezed hard the streets would crowd into a smudge: left out)
            for q in Gl0(part.coords, 20):
                if squeezed(*q):
                    if len(run) > 1: runs.append(LineString(run))
                    run = []
                else: run.append(q)
            if len(run) > 1: runs.append(LineString(run))
        for part in runs:
            mid = part.interpolate(0.5, normalized=True); d27, dnow = dev(mid.x, mid.y)
            name = t.get('name', '')
            old = c >= 2 and (OLD_ROADS.match(name) is not None) or (c == 3 and 'Pike' in name)
            if c == 4: d27 = 0.0; old = False                                    # (the expressway: 1965)
            g = LineString([G(*q) for q in part.coords]).intersection(KEEP).difference(CUT.buffer(30))
            for gl in ([g] if g.geom_type == 'LineString' else [x for x in getattr(g, 'geoms', []) if x.geom_type == 'LineString']):
                gl = gl.simplify(4)
                if gl.length < 40: continue
                STR.append([c + (10 if old else 0), min(9, int(round(d27 * 9))), min(9, int(round(dnow * 9)))] + enc(list(gl.coords)))
print('streets', len(STR), 'points', sum((len(s) - 3) // 2 for s in STR))

# ---- the railways: the lines into the city across the meadows (abandoned ones ran in 1927; the one still running today)
RAIL = []
for e in load(D2, 'rail.json'):
    t = e.get('tags', {}); r = t.get('railway', '')
    live = r in ('rail', 'light_rail') and not t.get('abandoned:railway')
    if r in ('construction',): continue
    q = [U(p) for p in wayxy(e)]
    if len(q) < 2: continue
    L = LineString(q).intersection(FRAME)
    if L.is_empty: continue
    g = LineString(Gl(L.coords if L.geom_type == 'LineString' else max(L.geoms, key=lambda z: z.length).coords, 20)).intersection(KEEP).difference(CUT.buffer(40))
    for gl in ([g] if g.geom_type == 'LineString' else [x for x in getattr(g, 'geoms', []) if x.geom_type == 'LineString']):
        gl = gl.simplify(5)
        if gl.length < 80: continue
        RAIL.append([1 if live else 0] + enc(list(gl.coords)))
print('rail pieces', len(RAIL), 'live', sum(1 for r in RAIL if r[0]))

# ---- places to put the game's own things
def at(lat, lon): u, v = U(xy(lat, lon)); x, z = G(u, v); return [round(x), round(z)]
SPOTS = {
    'bader': at(39.3600, -74.4570),        # Bader Field, the city's air field on the bay (1910s to 2006)
    'marina': at(39.3790, -74.4330),       # the bay side's casino towers today, by the channel
    'brigbridge': at(39.3830, -74.4120),   # the bridge to Brigantine, across the channel
    'briglight': at(39.40979, -74.36469),  # Brigantine's lighthouse (1926: a land company's lure, never a working light), in its circle
}
for l in AC['lab']:
    if l[3] in (0, 1, 2): SPOTS.setdefault('t:' + l[0], [round(c) for c in G(l[1], l[2])])
print('spots', {k: v for k, v in SPOTS.items() if not k.startswith('t:')})

OUT = {'v': 1, 'dry': encPolys(DRY), 'beach': encPolys(BEACH), 'marsh': encPolys(MARSH), 'wood': encPolys(WOOD), 'str': STR, 'rail': RAIL, 'spots': SPOTS}
js = json.dumps(OUT, separators=(',', ':'), ensure_ascii=False)
HEAD = """  // ---------- THE LAND AROUND: the rest of the island, the meadows and the bay, Brigantine, the mainland (machine-made; remake it with make_land.py) ----------
  // Map data (c) OpenStreetMap contributors. This block of data is a derivative of the OpenStreetMap database and is
  // available under the Open Database License 1.0 (opendatacommons.org/licenses/odbl/1-0/). It is in the game's own units,
  // around the game's town (which is cut out of it): dry/beach/marsh/wood: polygons, each ring a run of (dx,dz) steps from
  // the last point; str: [class (1 street .. 4 expressway; +10 an old road, there in 1927 whatever stood beside it), how
  // built up its sides were in 1927 and are today (0..9; a street with nothing beside it in 1927 was not there yet), steps];
  // rail: [1 still running, 0 gone since, steps]; spots: places for the game's own things.
"""
open(OUTF, 'w', encoding='utf-8').write(HEAD + '  const ACLAND=' + js + ';\n')
print('wrote', OUTF, len(HEAD) + len(js), 'bytes')

# ---- a picture of it, to look at (not part of the game)
if os.environ.get('LANDPNG'):
    from PIL import Image, ImageDraw
    sc = 0.04; W_, H_ = int(60000 * sc), int(26500 * sc)
    im = Image.new('RGB', (W_, H_), (150, 190, 200)); dr = ImageDraw.Draw(im)
    P = lambda x, z: ((x + 30000) * sc, (9000 - z) * sc)
    def fillL(L, col):
        for q in L:
            dr.polygon([P(*c) for c in q.exterior.coords], fill=col)
            for r in q.interiors: dr.polygon([P(*c) for c in r.coords], fill=(150, 190, 200))
    fillL(DRY, (225, 215, 180)); fillL(BEACH, (245, 230, 190)); fillL(MARSH, (150, 170, 110)); fillL(WOOD, (110, 140, 90))
    for s_ in STR:
        pts_ = dec(s_[3:]); col = (60, 60, 60) if s_[2] else (200, 0, 0)
        if s_[1] == 0 and s_[0] < 10: col = (200, 120, 120)
        dr.line([P(*c) for c in pts_], fill=col, width=1)
    for r_ in RAIL: dr.line([P(*c) for c in dec(r_[1:])], fill=(0, 0, 200) if r_[0] else (200, 0, 200), width=2)
    for q in [CUT]:
        for g_ in q.geoms if hasattr(q, 'geoms') else [q]: dr.polygon([P(*c) for c in g_.exterior.coords], outline=(0, 0, 0))
    im.save(os.environ['LANDPNG']); print('picture', os.environ['LANDPNG'])
