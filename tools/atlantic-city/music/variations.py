#!/usr/bin/env python3
"""The game's own waltz in other clothes, to listen to (nothing here is read by the game or copied into ac-music/).

  rock      a 1987 arena-rock band: the tune squared into four beats, a lead guitar, power chords, a big kit, a second
            guitar in thirds, a solo, a key change for the last time round
  hiphop    in the manner of Darius King's record in the racing game (luxury orchestral hip-hop: minor, 140 at half time, an 808
            that slides, a clap on three, rolling hats, choir and string stabs, piano, brass): the tune's three beats land 3-3-2
  mirror    the tune back to front, and the tune upside down, each once round with the 1987 band

The notes are THEME and WALTZ of score.py; everything else is made here by rule and seed. No melody, arrangement or
recording is taken from anywhere: the racing game's record gives the hip-hop version its manner only, not a note.
usage: python3 -B variations.py OUTDIR rock|hiphop|back|upside ...     (CHECK=1 looks through the written notes only)"""
import sys, os, subprocess, wave, random
sys.path.insert(0, os.environ.get('AC_MUSIC') or os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import compose as C
from score import THEME, WALTZ, WALTZ_M, MINORED

OUT = sys.argv[1]
SR = 44100
NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']


# ---------------------------------------------------------------- the written notes
def up(sym, k=2):
    def one(x):
        r = x[:2] if len(x) > 1 and x[1] in '#b' else x[:1]
        return NAMES[(C.pc(r) + k) % 12] + x[len(r):]
    out = []
    for part in sym.split():
        ch, _, ln = part.partition(':')
        a, _, b = ch.partition('/')
        out.append(one(a) + ('/' + one(b) if b else '') + (':' + ln if ln else ''))
    return ' '.join(out)


def four(theme, pos):
    """three beats to a bar become four: pos says where the three beats land"""
    P = list(pos) + [4]

    def at(b):
        bar, k = divmod(b, 3)
        return bar * 4 + P[int(k)]
    return [(at(b), at(b + d) - at(b), p) for b, d, p in theme]


def bars4(chs, pos):
    P = list(pos) + [4]
    out = []
    for bar in chs:
        parts = bar.split()
        if len(parts) == 1:
            out.append(parts[0].split(':')[0])
            continue
        t, o = 0, []
        for x in parts:
            n, l = x.split(':')
            o.append('%s:%g' % (n, P[t + int(l)] - P[t]))
            t += int(l)
        out.append(' '.join(o))
    return out


class Piece:
    def __init__(p, name, bpm, bpb, form, scale, seed, tr):
        p.at, p.sec, chs = {}, [], []
        for nm, bars in form:
            p.at[nm] = len(chs)
            p.sec += [nm] * len(bars)
            chs += bars
        p.n, p.tr, p.name = len(chs), tr, name
        p.s = C.Song(name, bpm, bpb, p.n, 'C', scale, seed=seed)
        p.s.chords(chs)
        p.spb = 60 / bpm
        p.secs = p.n * bpb * p.spb

    def tones(p, b, lo, hi, n=4):          # lo and hi as they sound
        pcs = p.s.at(b)[1][1]
        return [q for q in range(lo - p.tr, hi - p.tr + 1) if q % 12 in pcs][:n]

    def root(p, b, lo, bass=False):        # the written note whose sound is the lowest of that name at or above lo
        c = p.s.at(b)[1]
        return (lo - p.tr) + ((c[2] if bass else c[0]) - (lo - p.tr)) % 12

    def first(p, bar):
        return bar == 0 or p.sec[bar - 1] != p.sec[bar]

    def last(p, bar):
        return bar + 1 >= p.n or p.sec[bar + 1] != p.sec[bar]

    def done(p):
        for ch, c in p.s.ch.items():
            if ch != 9:
                c['ev'] = [(b, d, q + p.tr, v) for b, d, q, v in c['ev']]
        return p


def third_above(q, key=0):
    sc = [(x + key) % 12 for x in C.MAJOR]
    r = q + 1
    steps = 0
    while True:
        if r % 12 in sc:
            steps += 1
            if steps == 2:
                return r
        r += 1


# ---------------------------------------------------------------- 1987, a rock band
def rock():
    P = (0, 1, 2)
    A, B = bars4(WALTZ[:16], P), bars4(WALTZ[16:], P)
    form = [('intro', ['C', 'F', 'C', 'G']), ('A1', A), ('B1', B), ('A2', A), ('solo', ['Am', 'Am', 'Em', 'Em', 'F', 'F', 'G', 'A7']),
            ('A3', [up(c) for c in A]), ('coda', ['G', 'A', 'D', 'D', 'D'])]
    p = Piece('rock', 124, 4, form, C.MAJOR, 1987, 2)
    s, at = p.s, p.at
    th = four(THEME, P)
    s.inst(0, 30, 92, 64, 30, jit=4)      # rhythm guitar, power chords
    s.inst(1, 29, 96, 64, 60, jit=8)      # the lead
    s.inst(2, 34, 100, 64, 10, jit=4)     # a picked bass
    s.inst(3, 50, 60, 64, 70, jit=0)      # a synthesizer's strings, far back
    s.inst(4, 62, 84, 64, 60, jit=8)      # a synthesizer's brass answers
    s.inst(5, 29, 80, 64, 60, jit=9)      # a second guitar, in thirds
    s.inst(9, 16, 100, 64, 50, jit=3)     # the big kit
    D = lambda b, q, v: s.n(9, b, .2, q, v)
    for bar in range(p.n):
        sec, b0, k0 = p.sec[bar], bar * 4, bar - at[p.sec[bar]]
        drive = sec in ('A1', 'A2', 'solo', 'A3')
        fill = p.last(bar) and sec != 'coda'
        loud = {'A1': 0, 'A2': 8, 'solo': 8, 'A3': 14}.get(sec, 0)
        # ---- guitar, bass, strings
        if sec == 'coda' and k0 >= 2:
            if k0 == 2:
                r = p.root(b0, 40)
                for q in (r, r + 7, r + 12):
                    s.n(0, b0, 7.6, q, 96)
                    s.n(0, b0 + 8, 2.5, q, 104)
                s.n(2, b0, 7.6, p.root(b0, 28), 100)
                s.n(2, b0 + 8, 2.5, p.root(b0, 28), 106)
                for q in p.tones(b0, 62, 78, 3):
                    s.n(3, b0, 10.5, q, 56)
        elif drive:
            for k in range(8):
                b = b0 + k * .5
                r = p.root(b, 40)
                open_ = sec != 'A1' or (k0 % 4 == 3 and k >= 4)
                for q in (r, r + 7) + ((r + 12,) if open_ or k % 4 == 0 else ()):
                    s.n(0, b, .46 if open_ else .28, q, (88 if k % 2 == 0 else 72) + loud // 2)
                bq = p.root(b, 28, True)
                s.n(2, b, .44, bq + (12 if k == 7 and k0 % 2 else 0), (96 if k % 2 == 0 else 84))
        else:
            for h in range(2):
                b = b0 + h * 2
                if h and s.at(b)[1] == s.at(b0)[1] and sec != 'B1':
                    continue
                r = p.root(b, 40)
                ln = 1.95 if (sec == 'B1' or s.at(b0 + 2)[1] != s.at(b0)[1]) else 3.9
                for q in (r, r + 7, r + 12):
                    s.n(0, b, ln, q, 86 if sec != 'B1' else 76)
                s.n(2, b, ln * .96, p.root(b, 28, True), 96)
            if sec == 'B1':
                s.n(2, b0 + 3.5, .45, p.root(b0 + 3.5, 28, True) + 7, 80)
        if not (sec == 'coda' and k0 >= 2):
            for h in range(2):
                b = b0 + h * 2
                if h and s.at(b)[1] == s.at(b0)[1]:
                    continue
                ln = 2 if s.at(b0 + 2)[1] != s.at(b0)[1] else 4
                for q in p.tones(b, 62, 78, 3):
                    s.n(3, b, ln * .98, q, 52 + loud // 3)
        # ---- the kit
        if p.first(bar) or (drive and k0 % 4 == 0 and sec != 'A1') or (sec == 'A3' and k0 % 2 == 0):
            D(b0, 49, 104)
        if sec == 'intro':
            D(b0, 36, 108)
            if bar < 3:
                for k in range(4):
                    D(b0 + k, 42, 62)
                D(b0 + 2.5, 36, 84)
            else:
                for k in range(12):
                    D(b0 + 1 + k * .25, 38 if k < 6 else (50, 48, 47, 45, 43, 41)[k - 6], 66 + k * 4)
        elif sec == 'coda':
            if k0 < 2:
                D(b0, 36, 110)
                D(b0 + 2, 38, 108)
                D(b0 + 3, 38, 96)
                D(b0 + 3.5, 38, 104)
                D(b0, 49, 100)
            elif k0 == 2:
                D(b0, 36, 112)
                for k in range(24):                                   # a roll on the low toms, growing, under the held chord
                    D(b0 + 2 + k * .25, 43 if k % 4 < 2 else 41, 52 + k * 2.3)
            elif k0 == 4:
                D(b0, 36, 118)
                D(b0, 49, 114)
                D(b0, 57, 106)
        else:
            half = sec == 'B1'
            for k in range(8):
                if fill and k >= 4:
                    break
                if half:
                    if k % 2 == 0:
                        D(b0 + k * .5, 51, 70 if k % 4 == 0 else 58)
                else:
                    D(b0 + k * .5, 46 if (k == 7 and k0 % 2 and sec != 'A1') else 42, 74 if k % 2 == 0 else 56)
            for b, v in ((0, 108), (1.5, 70)) if half else ((0, 110), (2, 104), (2.5, 80 if k0 % 2 else 0), (1.5, 78 if sec == 'A3' else 0)):
                if v and not (fill and b >= 2):
                    D(b0 + b, 36, v)
            for b in ((2,) if half else (1, 3)):
                if not (fill and b >= 2):
                    D(b0 + b, 38, 112)
            if fill:
                for k, q in enumerate((38, 38, 50, 50, 48, 47, 45, 43) if not half else (38, 38, 38, 38, 50, 48, 45, 43)):
                    D(b0 + 2 + k * .25, q, 84 + k * 4)
    # ---- the tune
    pats = [[(0, 1.5), (1.5, 1.5), (3, 1), (4, 3), (8, 1), (9, 1), (10, 1), (11, 1), (12, 3.5)], [(1, 1), (2, 1), (3, 1), (4, 2.5), (6.5, 1.5), (8, 6)]]

    def harm(a, b, d, q, k=0):                                        # a third above; a held note goes to the chord's own note instead of rubbing against it
        h = third_above(q)
        pcs = s.at(a + b)[1][1]
        if d >= 2 and (h + k) % 12 not in pcs:
            h = next(x for x in range(q + 3, q + 12) if (x + k) % 12 in pcs)
        return h
    for b, d, q in th:
        s.n(1, at['A1'] * 4 + b, d * .97, q, 96)
        s.n(1, at['A2'] * 4 + b, d * .97, q, 100)
        s.n(5, at['A2'] * 4 + b, d * .97, harm(at['A2'] * 4, b, d, q), 78)
    for i in range(4):
        s.melody(4, at['B1'] + i * 4, pats[i % 2], 62, 79, vel=88, arch=(0, 5, 1), legato=.96)
    run = [(k * .5, .5) for k in range(6)] + [(3, 1)] + [(4 + k * .5, .5) for k in range(4)] + [(6, 2)]
    for i in range(3):                                                # the solo: eighths that climb, by the rules
        s.melody(1, at['solo'] + i * 2, run, 72 - p.tr + i * 2, 88 - p.tr + i * 2, vel=100, arch=(0, 7, 1), legato=.98)
    c = at['solo'] * 4 + 24                                           # and up the dominant of the new key
    for k, q in enumerate((69, 73, 76, 79, 81, 85, 88, 91)):
        s.n(1, c + k * .5, .5 if k < 7 else 4.4, q - p.tr + 0, 104)
    s.key = C.pc('D')
    for b, d, q in th:
        s.n(1, at['A3'] * 4 + b, d * .97, q + 2, 106)
        s.n(5, at['A3'] * 4 + b, d * .97, harm(at['A3'] * 4, b, d, q, 2) + 2, 84)
        if d >= 2:
            s.n(4, at['A3'] * 4 + b, d * .9, q + 2 - 12, 70)
    c = at['coda'] * 4
    for b, d, q, v in [(0, 1, 71, 100), (1, 1, 74, 100), (2, 2, 79, 104), (4, 1, 73, 100), (5, 1, 76, 102), (6, 2, 81, 106), (8, 7.6, 86, 108), (16, 2.5, 86, 110)]:
        s.n(1, c + b, d * .98, q, v)
    for b, d, q in [(8, 7.6, 78), (8, 7.6, 81), (16, 2.5, 81)]:
        s.n(5, c + b, d, q, 84)
    p.lead, p.others = [1, 5, 4], [3]
    p.air = 1.5
    p.mix = [('drums', [9], 1.0, dict(lo=35, hi=13000, rev=(1.3, .30))), ('bass', [2], .70, dict(lo=35, hi=5000)),
             ('rhythm', [0], .74, dict(lo=70, hi=6500, drive=1.6, rev=(.9, .10))), ('pad', [3], .26, dict(lo=150, hi=9000, rev=(2.2, .35))),
             ('lead', [1, 5], .86, dict(lo=180, hi=7500, drive=1.2, rev=(1.9, .30), echo=(.363, .22))), ('brass', [4], .58, dict(lo=120, hi=9000, rev=(1.6, .28)))]
    return p.done()


# ---------------------------------------------------------------- hip-hop, in the manner of Darius King's record
def hiphop():
    P = (0, 1.5, 3)
    Am = bars4([('Cm7' if c == 'C7' else c) for c in WALTZ_M[:16]], P)
    Bm = bars4(WALTZ_M[16:], P)
    form = [('intro', ['Cm', 'Ab', 'Fm', 'G7']), ('hook1', Am), ('verse', Bm), ('hook2', Am),
            ('dig', ['Abmaj7', 'Gm7', 'Cm9', 'Cm9', 'Abmaj7', 'Gm7', 'Fm9', 'G7']), ('lap', Am), ('outro', ['Cm', 'Ab', 'Fm', 'G7', 'Cm', 'Cm'])]
    p = Piece('hiphop', 140, 4, form, C.MINOR, 140, -7)
    s, at = p.s, p.at
    th = four([(b, d, q - q % 12 + MINORED.get(q % 12, q % 12)) for b, d, q in THEME], P)
    s.inst(0, 48, 96, 64, 60, jit=4)      # strings, stabbed
    s.inst(1, 52, 84, 64, 80, jit=0)      # a choir
    s.inst(2, 0, 92, 64, 40, jit=6)       # piano
    s.inst(3, 61, 100, 64, 50, jit=5)     # brass
    s.inst(4, 14, 70, 64, 70, jit=4)      # bells
    s.inst(5, 45, 96, 64, 40, jit=5)      # plucked strings
    s.inst(6, 4, 92, 64, 50, cho=40, jit=8)   # an electric piano, for the slow middle
    s.inst(7, 47, 100, 64, 60, jit=3)     # timpani
    s.inst(8, 53, 86, 64, 80, jit=6)      # voices, "ooh"
    s.inst(9, 25, 100, 64, 20, jit=2)     # the 808 kit
    D = lambda b, q, v: s.n(9, b, .2, q, v)
    sub = []                              # the 808 itself is made below, so that it can slide: (beat, beats, sounding note, slide to)
    lowpc = lambda b: 36 + ((s.at(b)[1][2] + p.tr) - 36) % 12
    for bar in range(p.n):
        sec, b0, k0 = p.sec[bar], bar * 4, bar - at[p.sec[bar]]
        rng = random.Random(1400 + bar)
        v = p.tones(b0, 55, 72, 3)
        trap = sec in ('hook1', 'verse', 'hook2', 'lap')
        stop = sec == 'verse' and k0 == 7                             # the beat stops for two beats
        if trap:
            pat = [[(0, 1.4, 0), (1.5, 1.4, 0), (3, .95, 0)], [(0, 2.4, 0), (2.5, .45, 0), (3, .95, 0)], [(0, 1.4, 0), (1.5, 1.9, 0), (3.5, .45, 12)],
                   [(0, .7, 0), (.75, .7, 0), (1.5, 1.4, 0), (3, .95, 0)]][rng.randrange(4) if k0 % 4 else 0]
            for i, (b, d, o) in enumerate(pat):
                if stop and b >= 2:
                    continue
                q = lowpc(b0 + b) + o
                nxt = lowpc(b0 + 4) if bar + 1 < p.n else q
                sl = nxt if (i == len(pat) - 1 and nxt != q and o == 0 and rng.random() < .6) else None
                sub.append((b0 + b, d, q, sl))
                D(b0 + b, 36, 108)
            if not stop:
                D(b0 + 2, 39, 112)
                D(b0 + 2, 38, 60)
            roll = rng.random()
            hats = [(k * .5, 92 if k % 2 == 0 else 74) for k in range(8)]
            if k0 % 4 == 3:
                hats = hats[:6] + [(3 + k * .125, 60 + k * 6) for k in range(8)]
            elif roll < .25:
                hats = hats[:6] + [(3 + k * .25, 72 + k * 6) for k in range(4)]
            elif roll < .5:
                hats = hats[:7] + [(3.5 + k * .125, 66 + k * 8) for k in range(4)]
            elif roll < .7:
                hats = hats[:2] + [(1 + k / 3, 88 - k * 6) for k in range(3)] + hats[4:]
            for b, vv in hats:
                if not (stop and b >= 2):
                    D(b0 + b, 42, vv)
            if roll > .8 and not stop:
                D(b0 + 3.5, 46, 84)
            if p.first(bar):
                D(b0, 49, 96)
            if sec == 'lap' and k0 % 2 == 0:
                s.n(7, b0, 1.5, p.root(b0, 41, True), 92)
            if p.last(bar) and sec != 'lap':
                for k in range(8):
                    D(b0 + 3 + k * .125, 38, 50 + k * 7)
        # ---- the chords
        if sec in ('hook1', 'hook2', 'lap'):
            for q in v:
                s.n(1, b0, 3.9, q, 58 if sec != 'lap' else 66)
            for b in (0, 1.5, 3) + ((2.5, 3.5) if sec == 'lap' else ()):
                for q in p.tones(b0 + b, 55, 72, 3):
                    s.n(0, b0 + b, .34, q, 64 if b in (0, 1.5, 3) else 52)
            if sec != 'hook1':
                s.n(2, b0, 1.4, p.root(b0, 29, True), 84)
                s.n(2, b0, 1.4, p.root(b0, 41, True), 80)
        elif sec == 'verse':
            for i, b in enumerate((0, 1, 1.5, 2.5, 3, 3.5)):
                if stop and b >= 2:
                    break
                vv = p.tones(b0 + b, 55, 72, 3)
                if b in (0, 1.5, 3):
                    for q in vv:
                        s.n(2, b0 + b, .7, q, 76)
                else:
                    s.n(2, b0 + b, .45, vv[-1] + (12 if i == 5 else 0), 58)
            s.n(2, b0, 1.4, p.root(b0, 41, True), 74)
            for q in v[1:]:
                s.n(8, b0, 3.9, q + 12, 46)
        elif sec == 'dig':
            vv = p.tones(b0, 53, 72, 4)
            for i, q in enumerate(vv):
                s.n(6, b0 + i * .04, 3.8, q, 66)
            for q in vv[1:3]:
                s.n(6, b0 + 2.5, 1.3, q, 48)
            sub.append((b0, 3.4, lowpc(b0), None))
            if k0 >= 4:                                               # the old drums come in
                D(b0, 36, 100)
                D(b0 + 2.5, 36, 84)
                D(b0 + 2, 38, 104)
                for k in range(8):
                    D(b0 + k * .5 + (.09 if k % 2 else 0), 42, 60 if k % 2 == 0 else 44)
            if k0 == 7:
                for k in range(16):
                    D(b0 + 2 + k * .125, 38, 40 + k * 5)
                for k in range(8):
                    s.n(7, b0 + 2 + k * .25, .3, p.root(b0, 41, True), 50 + k * 7)
        elif sec == 'intro':
            if not (k0 == 3):
                for q in v:
                    s.n(1, b0, 3.9, q, 50 + k0 * 4)
                for b in (0, 1.5, 3):
                    for q in v:
                        s.n(2, b0 + b, .8, q, 60 + k0 * 4)
            else:
                for q in v:
                    s.n(1, b0, 2.4, q, 62)
                    s.n(2, b0, 2.4, q, 70)
                for k in range(10):
                    s.n(7, b0 + k * .25, .3, p.root(b0, 41, True), 48 + k * 6)
                D(b0 + 3.5, 39, 100)                                  # two beats of nothing, and a clap
            if k0 >= 2 and k0 < 3:
                for k in range(8):
                    D(b0 + k * .5, 42, 52)
        elif sec == 'outro':
            if k0 < 4:
                for q in v:
                    s.n(1, b0, 3.9, q, 56)
                for b in (0, 1.5, 3):
                    for q in v:
                        s.n(2, b0 + b, .8, q, 70 - k0 * 3)
                sub.append((b0, 3.4, lowpc(b0), None))
            elif k0 == 4:                                             # one last hit, everybody
                for q in v:
                    s.n(0, b0, .6, q + 12, 96)
                    s.n(1, b0, 6, q, 60)
                    s.n(3, b0, .9, q, 100)
                    s.n(2, b0, 6, q, 84)
                s.n(2, b0, 6, p.root(b0, 29), 90)
                s.n(7, b0, 4, p.root(b0, 41), 104)
                D(b0, 49, 104)
                D(b0, 36, 112)
                sub.append((b0, 5.5, lowpc(b0), None))
    # ---- the tune
    grid = lambda b, d: [t for bar in range(int(b // 4), int((b + d) // 4) + 1) for t in (bar * 4, bar * 4 + 1.5, bar * 4 + 3) if b < t < b + d - .2]

    def stabs(a, vel, ch=0, tr=12):
        for b, d, q in th:
            s.n(ch, a + b, min(d * .9, .5), q + tr, vel)
            for t in grid(b, d):                                      # a held note is struck again on the 3-3-2, as a chopped sample would be
                s.n(ch, a + t, .32, q + tr, vel - 14)

    a = at['hook1'] * 4
    stabs(a, 112)
    for b, d, q in th:
        s.n(2, a + b, d * .6, q, 86)
        s.n(2, a + b, d * .6, q + 12, 66)
    pv = [[(0, 1.5), (1.5, 1.5), (3, 1), (4, 3), (8, 1.5), (9.5, 1.5), (11, 1), (12, 3.5)], [(1.5, 1.5), (3, 1), (4, 1.5), (5.5, 2.5), (8, 6)]]
    for i in range(4):                                                # the verse: a plucked line by the rules, bells on its long notes
        out = s.melody(5, at['verse'] + i * 4, pv[i % 2], 67, 84, vel=84, arch=(0, 5, 1), legato=.5, strong_beats=(0, 1.5, 3))
        for b, d, q in out:
            if d >= 1.5:
                s.n(4, b, d, q + 12, 58)
    a = at['hook2'] * 4
    stabs(a, 108)
    for b, d, q in th:                                                # brass answers the hook, then takes it
        if b >= 32:
            s.n(3, a + b, d * .92, q, 96)
        elif d >= 4:
            vv = p.tones(a + b, 60, 77, 3)
            for i, t in enumerate((1.5, 2, 3)):
                if b + t < 32:
                    s.n(3, a + b + t, .3, vv[i % len(vv)], 86 + i * 4)
    pd = [[(0, .75), (.75, .75), (1.5, 2), (4, .75), (4.75, .75), (5.5, 2.2)], [(1, .5), (1.5, 1.5), (3, 1), (4, 3.5)]]
    for i in range(4):                                                # the slow middle: a voice, chopped
        s.melody(8, at['dig'] + i * 2, pd[i % 2], 72, 86, vel=74, arch=(0, 4, 1), legato=.8, strong_beats=(0, 1.5, 3))
    a = at['lap'] * 4
    stabs(a, 96)
    for b, d, q in th:
        s.n(3, a + b, d * .94, q, 104)
        s.n(3, a + b, d * .94, q - 12, 88)
        s.n(1, a + b, d * .98, q + 12, 70)
        if d >= 1.5:
            s.n(4, a + b, d, q + 12, 60)
    a = at['outro'] * 4
    for b, d, q in th[:8]:
        s.n(2, a + b, d * .7, q, 74 - b)
    for i, q in enumerate((77, 75, 74, 72)):                          # a fall in the brass, into the last hit
        s.n(3, a + 14 + i * .5, .5, q - 12, 84 + i * 5)
    p.sub = sub
    p.crackle = (at['dig'] * 4, (at['dig'] + 8) * 4)
    p.lead, p.others = [3, 5, 8], [1, 6]
    p.mix = [('drums', [9], 1.0, dict(lo=40, hi=14000, rev=(.5, .08))), ('orch', [0, 1, 7, 8], .92, dict(lo=90, hi=11000, rev=(2.2, .30))),
             ('keys', [2, 6, 4, 5], .72, dict(lo=70, hi=9000, rev=(1.3, .20))), ('brass', [3], .95, dict(lo=110, hi=10000, rev=(1.7, .26)))]
    p.subw = .50
    p.air = 3.0
    return p.done()


# ---------------------------------------------------------------- the tune in a mirror, with the 1987 band
def band87(name, chords, tune, seed=871):
    form = [('intro', [chords[0].split()[0].split(':')[0]] * 2), ('A', chords), ('end', [chords[-1].split()[-1].split(':')[0]] * 3)]
    p = Piece(name, 90, 3, form, C.MAJOR, seed, 0)
    s, at = p.s, p.at
    s.inst(0, 89, 60, 64, 60, cho=40, jit=0)
    s.inst(1, 4, 80, 64, 50, cho=30, jit=6)
    s.inst(2, 35, 78, 64, 30, jit=5)
    s.inst(9, 25, 42, 64, 30, jit=3)
    s.inst(5, 27, 84, 64, 60, cho=50, jit=10)
    for bar in range(p.n):
        sec, b0, k0 = p.sec[bar], bar * 3, bar - at[p.sec[bar]]
        v = p.tones(b0, 55, 71, 4)
        b = 36 + (s.at(b0)[1][2] - 36) % 12
        if sec == 'end':
            if k0 == 0:
                for q in v[:3]:
                    s.n(0, b0, 7, q, 52)
                for k, q in enumerate(v + [v[0] + 12]):
                    s.n(1, b0 + k * .33, 6.6 - k * .33, q, 56 - k * 2)
                s.n(2, b0, 6.6, b, 76)
            continue
        for q in v[:3]:
            s.n(0, b0, 3.0, q, 54 if sec != 'intro' else 48)
        for k, i in enumerate((0, 2, 1, 3, 2, 1)):
            vv = p.tones(b0 + k * .5, 55, 71, 4)
            s.n(1, b0 + k * .5, 1.0, vv[i % len(vv)], 52 if k else 60)
        s.n(2, b0, 1.9, b, 78)
        if bar % 2:
            s.n(2, b0 + 2, .9, 36 + (s.at(b0 + 2)[1][2] - 36) % 12 + 7, 62)
        for k, w in ((0, .5), (1, .7), (2, .7)):
            s.n(9, b0 + k, .2, 42, 60 * w)
        if sec == 'A':
            s.n(9, b0, .2, 36, 42)
            s.n(9, b0 + 2, .2, 37, 27)
    for b, d, q in tune:
        s.n(5, at['A'] * 3 + b, d * .98, q, 80)
    p.lead, p.others = [5], [0]
    p.mix = [('bed', [0, 1, 2, 9], .62, dict(kind='bed')), ('tune', [5], .50, dict(kind='tune'))]
    return p.done()


def back():
    A = WALTZ[:16]
    chords = [' '.join(reversed(c.split())) for c in reversed(A)]
    return band87('back', chords, sorted((48 - b - d, d, q) for b, d, q in THEME))


def upside():
    neg = {'C': 'Cm', 'F': 'Gm', 'Dm7': 'Gm7', 'G7': 'Dm7b5', 'C7': 'Am7b5', 'C/G': 'Cm'}     # each chord in the same mirror as the tune (C and G change places)
    chords = [' '.join(neg[x.split(':')[0]] + (':' + x.split(':')[1] if ':' in x else '') for x in c.split()) for c in WALTZ[:16]]
    return band87('upside', chords, [(b, d, 139 - q) for b, d, q in THEME])


# ---------------------------------------------------------------- the sound
def fluid(p, name, chans):
    t = C.Song(p.name + '-' + name, p.s.bpm, p.s.bpb, p.s.bars, 'C')
    t.prog = p.s.prog
    t.ch = {c: p.s.ch[c] for c in chans if c in p.s.ch and p.s.ch[c]['ev']}
    n = int((p.secs + 9) * SR)
    if not t.ch:
        return np.zeros(n)
    base = os.path.join(OUT, t.name)
    t.midi(base + '.mid', reps=1, tail=16)
    subprocess.run(['fluidsynth', '-ni', '-q', '-C', '0', '-R', '0', '-g', '0.3', '-r', str(SR), '-O', 's16', '-T', 'wav', '-F', base + '.raw.wav', C.SF, base + '.mid'],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(base + '.raw.wav') as w:
        nch, m = w.getnchannels(), w.getnframes()
        x = np.frombuffer(w.readframes(m), dtype='<i2').astype(np.float64).reshape(-1, nch).mean(axis=1) / 32768
    os.remove(base + '.raw.wav')
    os.remove(base + '.mid')
    return np.concatenate([x, np.zeros(max(0, n - len(x)))])[:n]


def sub808(p, n):
    """the 808: a sine with a punch of pitch at the start, that can slide to another note; pressed a little so a small loudspeaker hears it"""
    y = np.zeros(n)
    hits = sorted(p.sub)
    for i, (b, d, q, sl) in enumerate(hits):
        if i + 1 < len(hits):
            d = min(d, hits[i + 1][0] - b)
        t0, dur = b * p.spb, d * p.spb
        m = int((dur + .06) * SR)
        tt = np.arange(m) / SR
        f0 = 440 * 2 ** ((q - 69) / 12)
        f = np.full(m, f0)
        if sl is not None:
            f = f0 * (440 * 2 ** ((sl - 69) / 12) / f0) ** np.clip((tt - dur * .5) / (dur * .35), 0, 1)
        f = f * (1 + 1.3 * np.exp(-tt / .012))
        ph = 2 * np.pi * np.cumsum(f) / SR
        env = np.minimum(1, tt / .003) * np.exp(-tt / (dur * .8 + .25)) * np.clip((dur + .05 - tt) / .05, 0, 1)
        w = (np.sin(ph) + .30 * np.sin(2 * ph) + .12 * np.sin(3 * ph)) * env
        i0 = int(t0 * SR)
        k = min(m, n - i0)
        y[i0:i0 + k] += w[:k]
    return np.tanh(1.8 * y) / 1.8


def crackle(p, n):
    b0, b1 = p.crackle
    i0, i1 = int(b0 * p.spb * SR), int(b1 * p.spb * SR)
    r = np.random.default_rng(86)
    m = i1 - i0
    x = C.fft_filter(r.standard_normal(m), SR, lo=1500, hi=6000) * .05
    for _ in range(int(m / SR * 5)):
        i = r.integers(0, m - 60)
        x[i:i + 40] += r.standard_normal(40) * np.exp(-np.arange(40) / 7) * r.uniform(.2, 1)
    k = int(.4 * SR)
    x[:k] *= np.linspace(0, 1, k)
    x[-k:] *= np.linspace(1, 0, k)
    y = np.zeros(n)
    y[i0:i1] = C.fft_filter(x, SR, lo=700, hi=7000)
    return y


def arms(x):
    a = np.abs(x) > 1e-4
    return float(np.sqrt(np.mean(x[a] ** 2))) if a.sum() > SR else 1.0


def produce(p, title):
    n = int((p.secs + 9) * SR)
    y = np.zeros(n)
    for name, chans, wgt, o in p.mix:
        x = fluid(p, name, chans)
        assert np.max(np.abs(x)) < .999, (name, 'the synthesizer ran out of room')
        if 'kind' in o:
            rt, wet = C.REVERB[o['kind']]
            x = C.process(C.reverb_loop(x, SR, rt, wet), SR, o['kind'], len(x), 0)
        else:
            x = C.fft_filter(x, SR, lo=o.get('lo'), hi=o.get('hi'))
            if o.get('drive'):
                g = o['drive'] / (arms(x) * 3)
                x = np.tanh(x * g) / g
            if o.get('echo'):
                dl, am = o['echo']
                k = int(dl * SR)
                x = x + am * np.concatenate([np.zeros(k), x[:-k]]) + am * .45 * np.concatenate([np.zeros(2 * k), x[:-2 * k]])
            if o.get('rev'):
                x = C.reverb_loop(x, SR, *o['rev'])
        y += wgt * .1 / arms(x) * x
    if getattr(p, 'sub', None):
        x = sub808(p, n)
        y += p.subw * .1 / arms(x) * x
    if getattr(p, 'crackle', None):
        y += .012 * crackle(p, n)
    end = int((p.secs + 2.5) * SR)
    y = y[:end]
    k = int(1.2 * SR)
    y[-k:] *= np.linspace(1, 0, k) ** 2
    y = y / (np.percentile(np.abs(y), 99.95) * 1.1)
    if getattr(p, 'air', 0):
        y = C.tilt(y, SR, 1800, p.air)
        y = y / (np.percentile(np.abs(y), 99.95) * 1.1)
    y = np.tanh(y * 1.15) * .93                                       # the loudest moments pressed, not cut
    base = os.path.join(OUT, title)
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', base + '.wav', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '160k', base + '.mp3'], check=True)
    print(base + '.mp3', 'bars', p.n, 'seconds', round(len(y) / SR, 1), 'parts', p.at)


def check(p):
    ev = {ch: sorted(c['ev']) for ch, c in p.s.ch.items() if ch != 9}
    lead = [(b, d, q, ch) for ch in p.lead for b, d, q, v in ev.get(ch, [])]
    rub = []
    for i, (b, d, q, ch) in enumerate(lead):
        for b2, d2, q2, ch2 in lead[i + 1:]:
            if ch2 != ch and min(b + d, b2 + d2) - max(b, b2) > .45 and (q - q2) % 12 in (1, 11):
                rub.append((round(max(b, b2) / p.s.bpb, 2), p.sec[int(max(b, b2) // p.s.bpb)], ch, ch2, q, q2))
    off = []
    for b, d, q, ch in lead:
        pcs = p.s.at(b)[1][1]
        if d * p.spb >= 1.2 and (q - p.tr) % 12 not in pcs and all(((q - p.tr) - c) % 12 in (1, 11) for c in pcs if abs(((q - p.tr) - c) % 12 - 6) == 5):
            if any(((q - p.tr) - c) % 12 in (1, 11) for c in pcs):
                off.append((round(b / p.s.bpb, 2), p.sec[int(b // p.s.bpb)], ch, q))
    print(p.name, 'bars', p.n, 'seconds', round(p.secs, 1), '| lines a semitone apart:', len(rub), rub[:10], '| long notes a semitone off the chord:', len(off), off[:12])
    print('   ', {ch: (len(e), min(q for _, _, q, _ in e), max(q for _, _, q, _ in e)) for ch, e in ev.items() if e}, 'drum hits', len(p.s.ch[9]['ev']), '808 notes', len(getattr(p, 'sub', [])))


TITLES = dict(rock='Waltz-1987-rock', hiphop='Waltz-hip-hop', back='Waltz-tune-back-to-front', upside='Waltz-tune-upside-down')
os.makedirs(OUT, exist_ok=True)
for which in sys.argv[2:]:
    p = dict(rock=rock, hiphop=hiphop, back=back, upside=upside)[which]()
    check(p)
    if not os.environ.get('CHECK'):
        produce(p, TITLES[which])
