#!/usr/bin/env python3
"""The almanac: real days of weather and surf for the game's five times.

Writes g_almanacdata.js from records that anyone can fetch (all of them works of
the United States government, or its reports as kept by a university):

  acm.dly      NOAA GHCN-Daily, station USW00013724, Atlantic City Marina:
               https://www.ncei.noaa.gov/pub/data/ghcn/daily/all/USW00013724.dly
               (each day's high, low and rain, from 1873. This is the record behind
               https://www.njarchive.org/collections/climate, which the steward found)
  isd1987.csv  NOAA hourly reports from Atlantic City's airport, 20 August to 25 October 1987:
               https://www.ncei.noaa.gov/access/services/data/v1?dataset=global-hourly&stations=72407093730&startDate=1987-08-20&endDate=1987-10-25&format=csv
  iemw.csv     the same airport's hourly reports for January to March 2026, kept by Iowa State
               University: https://mesonet.agron.iastate.edu/request/download.phtml?network=NJ_ASOS
  ghcn_acy.csv NOAA's daily record of the airport (USW00093730) for the same weeks: snow that fell, snow on the ground
               https://www.ncei.noaa.gov/access/services/data/v1?dataset=daily-summaries&stations=USW00093730
  b1987.txt, b1988.txt, b1989.txt   NOAA buoy 44009 off Delaware Bay, waves hour by hour, 1987 to 1989
  b2025.txt    the same buoy in 2025 (the hurricane that went by in August)
               https://www.ndbc.noaa.gov/view_text_file.php?filename=44009h1987.txt.gz&dir=data/historical/stdmet/
  b44091_1.txt, b44091_2.txt  NOAA buoy 44091 off Barnegat, January and February 2026

  python3 -I make_almanac.py DIR      (DIR holds the files under those names)

WHAT IS MEASURED AND WHAT IS NOT
  1987        the sky, wind, temperature and rain of every hour, and the waves, are as reported.
  now         the winter of early 2027 (the steward's decision of 2026-12-22). It had not happened when this was
              made, so its days are those of the winter before, late January and February 2026, hour by hour as
              reported, put on the calendar of 2027. The snow is that winter's too: six inches on 25 January, which
              lay three weeks, and the blizzard of 22 and 23 February, sixteen inches.
  1927, 1929, 1932  the high, the low and the rain are measured. The hour at which it rained, the sky and
              the wind were not kept in this record: they are worked out here from those three
              numbers (rule() below), the same way every time.
              Nobody measured waves then. The sea of the old years is borrowed from the same days at
              buoy 44009: 1927's from 1989, 1932's from 1988, and 1929's from 1988 up to 28 October and
              from 1989 after it. Three storms are put in where they belong (NOAA's HURDAT2): for the
              great hurricane that passed about 295 km offshore on 24 August 1927 (AL011927), what
              the buoy measured when a like storm went by in August 2025, set to the day it came
              nearest; for the end of the September hurricane of 1929, which went by inland, 173 km
              to the west, in the night of 2 October (AL021929), and for the storm 540 km out on 26 and 27
              September (AL031929), days of heavy surf from the autumn of 1988.

The height given is the surf at the beach in feet, worked from the buoy's height and period by a
standard breaker formula (Komar and Gaughan 1972) and cut by a quarter for the wide shallow shelf.
"""
import collections, csv, datetime, hashlib, json, pathlib, sys

ERAS = {  # first day, last day, and the day the birds first arrive on
    '1927': ('1927-07-01', '1927-08-31', '1927-08-20'),
    '1929': ('1929-09-03', '1929-11-14', '1929-09-03'),   # the top, and the day after the bottom
    '1932': ('1932-07-01', '1932-08-31', '1932-07-08'),   # the lowest close of all
    '1987': ('1987-08-22', '1987-10-20', '1987-08-25'),   # the top, and the day after the crash
    'now': ('2026-01-20', '2026-02-28', '2026-01-27'),
}
SAID = {'now': 2027}   # the year the game gives these days
BASE = {'now': 0}      # the warmth is written as (F - this) / 2
DAY = datetime.timedelta(days=1)
B36 = '0123456789abcdefghijklmnopqrstuvwxyz'
date = datetime.date.fromisoformat


def days(a, b):
    a, b = date(a), date(b)
    while a <= b:
        yield a
        a += DAY


def u(day, k):
    """A number from 0 to 1 that belongs to this day (the same every time)."""
    return int(hashlib.sha256(f'{day}{k}'.encode()).hexdigest()[:8], 16) / 0xffffffff


def daily(path):
    out = collections.defaultdict(dict)
    for l in open(path):
        e = l[17:21]
        if e in ('TMAX', 'TMIN', 'PRCP') and l[11:15] in ('1927', '1929', '1932', '1987', '2026'):
            for i in range(31):
                v, q = int(l[21 + 8 * i:26 + 8 * i]), l[27 + 8 * i]
                if v != -9999 and q == ' ':
                    d = f'{l[11:15]}-{l[15:17]}-{i + 1:02d}'
                    out[d][e] = v / 254 if e == 'PRCP' else v / 10 * 1.8 + 32
    return out


def waves(paths, year_digits, zone=4):
    """date -> 8 readings (one for each three hours, New Jersey time): height m, period s; and water F"""
    raw = collections.defaultdict(list)
    for p in paths:
        for l in open(p):
            f = l.split()
            if len(f) < 15 or not f[0].isdigit():
                continue
            y = int(f[0]); y += 1900 if y < 100 else 0
            k = 5 if year_digits == 4 else 4
            t = datetime.datetime(y, int(f[1]), int(f[2]), int(f[3])) - datetime.timedelta(hours=zone)
            h, per, water = float(f[k + 3]), float(f[k + 4]), float(f[k + 9])
            raw[(t.date().isoformat(), t.hour // 3)].append((h if h < 90 else None, per if per < 90 else None, water if water < 90 else None))
    mean = lambda v: sum(v) / len(v) if v else None
    out = {}
    for (d, q), v in raw.items():
        out.setdefault(d, [None] * 8)[q] = tuple(mean([x[i] for x in v if x[i] is not None]) for i in range(3))
    return out


def feet(h, per):
    return 0.75 * 3.281 * 0.39 * 9.81 ** 0.2 * (per * h * h) ** 0.4


def rule(d, w):
    """The sky, wind and warmth of each hour from a day's high, low and rain (1927, 1929 and 1932)."""
    hi, lo, wet = w['TMAX'], w['TMIN'], w.get('PRCP', 0)
    prev = w.get('before', 0)
    summer = d.month in (7, 8) or (d.month, d.day) < (9, 18) and d.month == 9
    sky, wind = ['c'] * 24, [7] * 24
    swing = hi - lo
    # (by the sea the nights are mild, so a day's swing is small even under a clear sky: about 12 degrees on the average.
    #  Only a very small one, or rain, is taken to mean cloud)
    a = 7 + int(6 * u(d, 'cloud'))
    if swing <= 5 or (swing <= 8 and wet > 0.05):
        for h in range(24): sky[h] = 'o'
    elif swing <= 9:
        for h in range(a, a + 8): sky[h % 24] = 'p' if u(d, 'thin') < 0.6 else 'o'
    elif swing <= 13:
        for h in range(a, a + 5): sky[h % 24] = 'p'
    if swing <= 9 and lo >= 62 and u(d, 'fog') < 0.45:
        for h in range(4, 9): sky[h] = 'f'
    if prev > 0.2 and wet < 0.1 and lo < (64 if summer else 46):   # fair and fresh behind the rain
        for h in range(9, 18): sky[h] = 'b'; wind[h] = 15
    if hi >= 84 and wet < 0.5:
        for h in range(11, 18): sky[h] = 'h'; wind[h] = 5
    if wet > 0:
        n = 1 if wet < 0.06 else 2 if wet < 0.2 else 4 if wet < 0.6 else 6 if wet < 1.4 else 9
        start = int(8 + 9 * u(d, 'rain')) if n < 6 else int(6 + 7 * u(d, 'rain'))
        for h in range(start - 2, start + n + 2):
            if 0 <= h < 24 and sky[h] not in 'of': sky[h] = 'o'; wind[h] = 11
        for h in range(start, start + n):
            if h < 24: sky[h] = 'r'; wind[h] = 13
        if summer and wet >= 0.6 or wet >= 1.2:      # that much in a day, in summer, comes down in a storm
            for h in range(start + n // 2, start + n // 2 + 2): sky[h] = 's'; wind[h] = 20
    for h in range(24):
        if sky[h] in 'cp' and 11 <= h < 18: wind[h] = 9 if summer else 10     # the sea breeze of a fair afternoon
    import math
    temp = []
    for h in range(24):
        k = math.sin(math.pi * (h - 5.5) / 17) if 5.5 <= h < 14 else (math.cos(math.pi * (h - 14) / 20) if h >= 14 else max(0, 0.35 - 0.065 * h))
        temp.append(round(lo + (hi - lo) * max(0, min(1, k))))
    return sky, wind, temp


def hourly80s(path):
    """the airport's codes: 05 haze, 17 and 95 thunder, 45 fog, 51 to 55 drizzle, 61 to 65 rain, 80 to 82 showers"""
    out = collections.defaultdict(lambda: [None] * 24)
    for r in csv.DictReader(open(path)):
        if r['REPORT_TYPE'].strip() != 'SAO': continue
        t = datetime.datetime.fromisoformat(r['DATE']) - datetime.timedelta(hours=4)
        codes = {r[k][:2] for k in ('MW1', 'MW2', 'MW3') if r.get(k)}
        cover = int(r['GF1'][:2]) if r['GF1'][:2].isdigit() else 0
        vis = int(r['VIS'][:6]); tc = int(r['TMP'][:5]); sp = int(r['WND'].split(',')[3])
        out[t.date().isoformat()][t.hour] = dict(
            storm=bool(codes & {'17', '95', '96'}), rain=bool(codes & {'61', '63', '65', '80', '81', '82'}), driz=bool(codes & {'51', '53', '55'}),
            fog='45' in codes and vis <= 2000, cover=cover / 8 if cover < 9 else 1, t=tc / 10 * 1.8 + 32 if tc < 9000 else None, w=sp / 10 * 1.944 if sp < 9000 else None)
    return out


def hourly26(path):
    out = collections.defaultdict(lambda: [None] * 24)
    cover = {'CLR': 0, 'FEW': .2, 'SCT': .45, 'BKN': .8, 'OVC': 1, 'VV ': 1}
    for r in csv.DictReader(open(path)):
        t = datetime.datetime.fromisoformat(r['valid'])
        c = r['wxcodes']; num = lambda k: float(r[k]) if r[k] not in ('M', '', 'T') else None
        old = out[t.date().isoformat()][t.hour] or {}
        out[t.date().isoformat()][t.hour] = dict(
            storm=('TS' in c and 'VC' not in c) or old.get('storm', False), snow='SN' in c or 'UP' in c or old.get('snow', False), rain='RA' in c or old.get('rain', False), driz='DZ' in c,
            fog='FG' in c and (num('vsby') or 9) <= 1.2, cover=max(cover.get(r[k], 0) for k in ('skyc1', 'skyc2', 'skyc3')), t=num('tmpf'), w=num('sknt'))
    return out


def reported(hours):
    sky, wind, temp, last = [], [], [], dict(storm=0, rain=0, driz=0, fog=0, cover=0, t=74, w=6)
    for h in range(24):
        x = hours[h] or last
        t = x['t'] if x['t'] is not None else last['t']; w = x['w'] if x['w'] is not None else last['w']
        k = 's' if x['storm'] else 'w' if x.get('snow') else 'r' if x['rain'] or x['driz'] else 'f' if x['fog'] else 'h' if t >= 86 and 10 <= h < 19 and x['cover'] < 1 else \
            'o' if x['cover'] >= .95 else 'b' if w >= 13 else 'p' if x['cover'] >= .5 else 'c'
        sky.append(k); wind.append(round(w)); temp.append(round(t)); last = dict(x, t=t, w=w)
    return sky, wind, temp


def settle(sky):
    """An hour of its own between two of the same is smoothed away, unless something fell or rolled."""
    s = list(sky)
    for h in range(1, 23):
        if s[h - 1] == s[h + 1] != s[h] and s[h] not in 'rsfw': s[h] = s[h - 1]
    return s


def main():
    src = pathlib.Path(sys.argv[1])
    day = daily(src / 'acm.dly')
    h87, h26 = hourly80s(src / 'isd1987.csv'), hourly26(src / 'iemw.csv')
    lying = {r['DATE']: float(r['SNWD'] or 0) for r in csv.DictReader(open(src / 'ghcn_acy.csv')) if r['STATION'] == 'USW00093730'}
    sea80s, sea25 = waves([src / 'b1987.txt', src / 'b1988.txt', src / 'b1989.txt'], 2), waves([src / 'b2025.txt'], 4)
    sea26 = waves([src / 'b44091_1.txt', src / 'b44091_2.txt', src / 'b44091_3.txt'], 4, 5)
    # the days of August 1927 round the hurricane, and the days of August 2025 their sea is borrowed from
    gale = {'1927-08-22': '2025-08-19', '1927-08-23': '2025-08-20', '1927-08-24': '2025-08-21', '1927-08-25': '2025-08-24', '1927-08-26': '2025-08-25', '1927-08-27': '2025-08-26',
            # and the two storms of the autumn of 1929
            '1929-09-26': '1988-09-28', '1929-09-27': '1988-09-29', '1929-10-01': '1988-10-07', '1929-10-02': '1988-10-08', '1929-10-03': '1988-10-09'}
    lent = lambda k: ('1989' if k[:4] == '1927' or k >= '1929-10-29' and k[:4] == '1929' else '1988') + k[4:]   # (whose sea an old day has)
    out = {}
    for era, (a, b, first) in ERAS.items():
        rows = []
        for d in days(a, b):
            k = d.isoformat()
            if era in ('1927', '1929', '1932'):
                w = dict(day[k], before=day[(d - DAY).isoformat()].get('PRCP', 0))
                sky, wind, temp = rule(d, w)
                sea = (sea25 if gale[k] > '2000' else sea80s)[gale[k]] if k in gale else sea80s[lent(k)]
                hi, lo, wet = w['TMAX'], w['TMIN'], w.get('PRCP', 0)
            else:
                sky, wind, temp = reported(h87[k] if era == '1987' else h26[k])
                was, sea = sea if rows else None, (sea80s if era == '1987' else sea26).get(k) or []
                if not any(q and q[0] is not None and q[1] is not None for q in sea):   # (the buoy sent nothing on 27 September 1987 or on 30 January 2026: the sea as it last was)
                    sea = [next(q for q in reversed(was) if q and q[0] is not None and q[1] is not None)] * 8
                g = day[k]; hi, lo, wet = g.get('TMAX', max(temp)), g.get('TMIN', min(temp)), g.get('PRCP', 0)
            sky = settle(sky)
            ft, per, water, last = [], [], [], None
            for q in sea:
                q = q if q and q[0] is not None and q[1] is not None else last
                last = q or last
                q = q or next(x for x in sea if x and x[0] is not None and x[1] is not None)
                ft.append(min(16, feet(q[0], q[1]))); per.append(q[1]); water += [q[2]] if q[2] is not None else []
            rows.append([k[5:], ''.join(sky), ''.join(B36[min(35, x)] for x in wind), ''.join(B36[max(0, min(35, (t - BASE.get(era, 30)) // 2))] for t in temp),
                         ''.join(B36[min(35, round(x * 2))] for x in ft), ''.join(B36[min(35, round(x))] for x in per),
                         round((sum(water) / len(water)) * 1.8 + 32), round(hi), round(lo), round(wet, 2)] + ([round(lying.get(k, 0))] if era == 'now' else []))
        out[era] = dict(year=SAID.get(era, int(a[:4])), base=BASE.get(era, 30), first=next(i for i, r in enumerate(rows) if r[0] == first[5:]), days=rows)
    here = pathlib.Path(__file__).resolve().parent
    text = ('  // ---------- THE ALMANAC\'S DAYS (made by make_almanac.py from NOAA\'s station, airport and buoy records; do not edit) ----------\n'
            '  // each day: its date; the sky, the wind (knots) and the warmth ((F-30)/2) of its 24 hours; the surf at the beach (half feet)\n'
            '  // and its period (seconds) for each three hours; the water (F); the high, the low (F) and the rain (inches).\n'
            '  // 2027 (now) has one number more, the snow lying (inches), and its warmth is written F/2. Sky: w is snow.\n'
            '  const ALMANAC={\n' + ',\n'.join(f"    '{e}':{{year:{v['year']},base:{v['base']},first:{v['first']},days:[\n      " + ',\n      '.join(json.dumps(r, separators=(',', ':')) for r in v['days']) + ']}' for e, v in out.items()) + '};\n')
    (here / 'g_almanacdata.js').write_text(text, encoding='utf-8')
    for e, v in out.items():
        print(e, len(v['days']), 'days; surf up to', max(B36.index(c) / 2 for r in v['days'] for c in r[4]), 'ft; hours', dict(collections.Counter(c for r in v['days'] for c in r[1])))
    print(len(text), 'bytes')


main()
