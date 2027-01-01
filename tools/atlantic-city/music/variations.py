#!/usr/bin/env python3
"""The game's own waltz in other clothes, to listen to (nothing here is read by the game or copied into ac-music/).

  rock      a 1987 arena-rock band: the tune squared into four beats, a lead guitar, power chords, a big kit, a second
            guitar in thirds, a key change for the last time round; and a solo in four parts: runs at twice the pace over a
            kit at twice the pace, finger tapping, harmonics (chimed, then squealed and dived with the bar), and the two
            guitars running in thirds
  hiphop    in the manner of Darius King's record in the racing game (luxury orchestral hip-hop: minor, 140 at half time, an 808
            that slides, a clap on three, rolling hats, choir and string stabs, piano, brass): the tune's three beats land 3-3-2
  mirror    the tune back to front, and the tune upside down, each once round with the 1987 band

The notes are THEME and WALTZ of score.py; everything else is made here by rule and seed. No melody, arrangement or
recording is taken from anywhere: the racing game's record gives the hip-hop version its manner only, not a note.
usage: python3 -B variations.py OUTDIR rock|hiphop|back|upside ...     (CHECK=1 looks through the written notes only;
       GAME=1 writes the two files the game plays, the bed and the tune, to be copied into ac-music/ under names that carry a hash;
       LOOP=part,name writes one part of the piece as a place's music, as compose.py writes its loops: LOOP=hook2,beatnow is the car's)"""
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
def express(p, ch):
    """a guitarist's left hand: a held note is slid up into, and shaken once it has sounded a while"""
    bend = lambda semi: bytes([0xE0 | ch, (8192 + int(semi / 2 * 8191)) & 0x7f, (8192 + int(semi / 2 * 8191)) >> 7])
    out, prev = [], -9
    for b, d, q, v in sorted(p.s.ch[ch]['ev']):
        out.append((b - .04, bend(0)))
        out.append((b - .04, bytes([0xB0 | ch, 1, 0])))
        if d >= 2 or (b - prev > .4 and d >= 1):
            out.append((b - .03, bend(-1)))
            for k in range(1, 6):
                out.append((b + k * .04, bend(-1 + k / 5)))
        if d >= 1.75:
            for k in range(6):
                out.append((b + .8 + k * .1, bytes([0xB0 | ch, 1, k * 15])))
        prev = b + d
    p.ctl[ch] = out


def rock():
    P = (0, 1.5, 3)
    A, B = bars4(WALTZ[:16], P), bars4(WALTZ[16:], P)
    form = [('intro', ['C', 'C', 'F', 'G']), ('A1', A), ('B1', B), ('A2', A), ('solo', ['Am', 'Am', 'Em', 'Em']), ('tap', ['F', 'F', 'G', 'G']),
            ('harm', ['Am', 'Am', 'Em', 'Em']), ('twin', ['F', 'F', 'G', 'A7']),
            ('A3', [up(c) for c in A]), ('coda', ['G', 'A', 'D', 'D', 'D'])]
    p = Piece('rock', 130, 4, form, C.MAJOR, 1987, 2)
    s, at = p.s, p.at
    th = four(THEME, P)
    s.inst(0, 28, 100, 64, 0, jit=3)      # the rhythm guitar, the heel of the hand on the strings (the amplifier is made below)
    s.inst(6, 27, 100, 64, 0, jit=4)      # the same guitar, let ring
    s.inst(1, 30, 100, 64, 0, jit=7)      # the lead
    s.inst(5, 30, 90, 64, 0, jit=8)       # a second lead, in thirds
    s.inst(2, 34, 100, 64, 0, jit=4)      # a picked bass
    s.inst(3, 50, 70, 64, 0, jit=0)       # a synthesizer's strings, far back
    s.inst(4, 62, 90, 64, 0, jit=6)       # a synthesizer's brass
    s.inst(7, 5, 90, 64, 0, jit=5)        # the bright electric piano of those years
    s.inst(8, 27, 90, 64, 0, jit=6)       # a clean guitar for the quiet part
    s.inst(9, 16, 100, 64, 0, jit=3)      # the big kit
    s.inst(10, 27, 100, 64, 0, jit=2)     # the tapping hand: a clean guitar into a hot amplifier, so every tap, pull and hammer sounds alike
    D = lambda b, q, v: s.n(9, b, .2, q, v)
    H = (0, 1.5, 3)
    for bar in range(p.n):
        sec, b0, k0 = p.sec[bar], bar * 4, bar - at[p.sec[bar]]
        op = sec in ('A2', 'solo', 'twin', 'A3')
        dbl = sec in ('solo', 'twin')                                 # the kit at twice the pace
        drive = op or sec == 'A1'
        fill = p.last(bar) and sec != 'coda'
        # ---- guitars, bass, keys
        if sec == 'coda' and k0 >= 2:
            if k0 == 2:
                r = p.root(b0, 40)
                for q in (r, r + 7, r + 12, r + 19):
                    s.n(6, b0, 7.6, q, 104)
                    s.n(6, b0 + 8, 3, q, 112)
                s.n(2, b0, 7.6, p.root(b0, 28), 100)
                s.n(2, b0 + 8, 3, p.root(b0, 28), 108)
                for q in p.tones(b0, 62, 78, 3):
                    s.n(3, b0, 11, q, 60)
                    s.n(4, b0 + 8, 1.2, q, 96)
        elif drive or sec == 'intro':
            for k in range(8):
                b = b0 + k * .5
                r = p.root(b, 40)
                on = (k * .5) in H
                if not (op and on):
                    for q in (r, r + 7):
                        s.n(0, b, .3, q, (88 if k % 2 == 0 else 72) - (14 if op else 0))
                if sec != 'intro' or k0 >= 2:
                    s.n(2, b, .44, p.root(b, 28, True) + (12 if k == 7 and k0 % 2 else 0), 98 if k % 2 == 0 else 84)
            if sec != 'intro' or k0 >= 2:
                for i, h in enumerate(H):
                    r = p.root(b0 + h, 40)
                    ln = ((H + (4,))[i + 1] - h) * .95 if op else .5
                    for q in (r, r + 7, r + 12):
                        s.n(6, b0 + h, ln, q, 104 if op else 96)
        elif sec == 'tap':                                            # the band stands back: a chord let ring, the bass keeps time
            r = p.root(b0, 40)
            for q in (r, r + 7, r + 12):
                s.n(6, b0, 3.9, q, 92)
            for k in range(8):
                s.n(2, b0 + k * .5, .44, p.root(b0, 28, True), 88 if k % 2 == 0 else 70)
        elif sec == 'harm':                                           # further back still; under the squeals the low string is chugged
            s.n(2, b0, 3.9, p.root(b0, 28, True), 92)
            if k0 >= 2:
                for k in range(8):
                    r = p.root(b0, 40)
                    for q in (r, r + 7):
                        s.n(0, b0 + k * .5, .3, q, 86 if k % 2 == 0 else 70)
        elif sec == 'B1':
            vv = p.tones(b0, 52, 72, 4)
            for k, i in enumerate((0, 1, 2, 3, 2, 1, 2, 1)):
                s.n(8, b0 + k * .5, 1.4, vv[i % len(vv)], 70 if k else 80)
            for i, q in enumerate(p.tones(b0, 60, 79, 4)):
                s.n(7, b0 + i * .03, 3.8, q, 62)
            s.n(2, b0, 2.3, p.root(b0, 28, True), 92)
            s.n(2, b0 + 2.5, 1.3, p.root(b0, 28, True), 80)
        elif sec == 'coda':
            r = p.root(b0, 40)
            for q in (r, r + 7, r + 12):
                s.n(6, b0, 3.8, q, 104)
            s.n(2, b0, 3.8, p.root(b0, 28), 100)
        if not (sec == 'coda' and k0 >= 2):
            for q in p.tones(b0, 62, 78, 3):
                s.n(3, b0, 3.95, q, {'intro': 40 + k0 * 6, 'B1': 60, 'harm': 66, 'tap': 58}.get(sec, 52))
        # ---- the kit
        if (p.first(bar) and sec != 'intro') or (op and k0 % 4 == 0) or (sec == 'A3' and k0 % 2 == 0):
            D(b0, 49, 106)
        if sec == 'intro':
            for k in range(4):
                D(b0 + k, 36, 96 + k0 * 4)
                D(b0 + k, 42, 64)
            if k0 >= 2:
                D(b0 + 1, 38, 96)
                if k0 == 2:
                    D(b0 + 3, 38, 100)
            if k0 == 3:
                for k, q in enumerate((38, 38, 50, 50, 48, 48, 45, 43)):
                    D(b0 + 2 + k * .25, q, 84 + k * 4)
        elif sec == 'coda':
            if k0 < 2:
                D(b0, 36, 110)
                D(b0, 49, 102)
                D(b0 + 2, 38, 110)
                D(b0 + 3, 38, 98)
                D(b0 + 3.5, 38, 106)
            elif k0 == 2:
                D(b0, 36, 114)
                for k in range(24):                                   # a roll on the low toms, growing, under the held chord
                    D(b0 + 2 + k * .25, 43 if k % 4 < 2 else 41, 52 + k * 2.3)
            elif k0 == 4:
                D(b0, 36, 120)
                D(b0, 49, 116)
                D(b0, 57, 108)
                D(b0, 38, 116)
        else:
            half = sec == 'B1'
            for k in range(8):
                if fill and k >= 4:
                    break
                if sec == 'harm':
                    if k % 2 == 0:
                        D(b0 + k * .5, 53, 74 if k % 4 == 0 else 60)   # the bell of the ride
                elif half:
                    if k % 2 == 0:
                        D(b0 + k * .5, 51, 72 if k % 4 == 0 else 58)
                else:
                    D(b0 + k * .5, 46 if (k == 7 and k0 % 2 and op) else 42, 78 if k % 2 == 0 else 58)
            if dbl:                                                   # twice the pace: the bass drum on every beat, the snare between
                kick = ((0, 112), (1, 100), (2, 106), (3, 100))
                snare = (.5, 1.5, 2.5, 3.5)
            elif sec == 'tap':
                kick, snare = ((0, 108), (2.5, 86)), (2,)
            elif sec == 'harm':
                kick, snare = (((0, 106),) if k0 < 2 else ((0, 110), (1, 96), (2, 104), (3, 100))), ()
            elif half:
                kick, snare = ((0, 108), (1.5, 72)), (2,)
            else:
                kick, snare = ((0, 112), (1.5, 98), (2.5, 84 if (op and k0 % 2) else 0)), (1, 3)
            for b, v in kick:
                if v and not (fill and b >= 2):
                    D(b0 + b, 36, v)
            for b in snare:
                if not (fill and b >= 2):
                    D(b0 + b, 38, 110 if dbl else 116)
            if fill:
                for k, q in enumerate((38, 38, 50, 50, 48, 47, 45, 43) if not half else (38, 38, 38, 38, 50, 48, 45, 43)):
                    D(b0 + 2 + k * .25, q, 86 + k * 4)
    # ---- the tune
    pats = [[(0, 1.5), (1.5, 1.5), (3, 1), (4, 3), (8, 1.5), (9.5, 1.5), (11, 1), (12, 3.5)], [(1.5, 1.5), (3, 1), (4, 1.5), (5.5, 2.5), (8, 6)]]

    def harm(a, b, d, q, k=0):                                        # a third above; a held note goes to the chord's own note instead of rubbing against it
        h = third_above(q)
        pcs = s.at(a + b)[1][1]
        if d >= 2 and (h + k) % 12 not in pcs:
            h = next(x for x in range(q + 3, q + 12) if (x + k) % 12 in pcs)
        return h

    for b, d, q in th:
        s.n(1, at['A1'] * 4 + b, d * .97, q, 98)
        s.n(1, at['A2'] * 4 + b, d * .97, q, 102)
        s.n(5, at['A2'] * 4 + b, d * .97, harm(at['A2'] * 4, b, d, q), 80)
    for i in range(4):                                                # the quiet part: the lead answers itself, lower, by the rules
        s.melody(1, at['B1'] + i * 4, pats[i % 2], 60, 77, vel=92, arch=(0, 5, 1), legato=.97, strong_beats=(0, 1.5, 3))
    # ---- the solo, in four parts of four bars. All of it is written by rule: a figure carried along the scale, a chord's own notes.
    SC = [q for q in range(40, 100) if q % 12 in C.MAJOR]

    def seq(start, step, shape, n):                                   # a figure (in steps of the scale) begun again and again, each time `step` further on
        i0, out, g = SC.index(start), [], 0
        while len(out) < n:
            out += [SC[i0 + g * step + d] for d in shape]
            g += 1
        return out[:n]

    def fast(c, notes, grp, both=False, lift=0):                      # sixteenths; the first of each figure leaned on
        for k, q in enumerate(notes):
            v = 106 if k % grp == 0 else 90
            s.n(1, c + k * .25, .25, q, v)
            if both:
                s.n(5, c + k * .25, .25, third_above(q) + lift, v - 16)

    # 1. runs at twice the pace: fours climbing over Am to a held note, then threes falling across the beat over Em
    c = at['solo'] * 4
    fast(c, seq(69, 1, (0, 1, 2, 3), 24), 4)
    s.n(1, c + 6, 1.95, 84, 110)
    fast(c + 8, seq(83, -1, (0, -1, -2), 24), 3)
    s.n(1, c + 14, 1.95, 76, 110)
    # 2. finger tapping: six to the beat, the right hand's note, the pull-off to the low one, the hammer to the middle one
    c = at['tap'] * 4
    for bar, (lo, mid, taps) in enumerate([(65, 69, (72, 72, 74, 72)), (69, 72, (77, 77, 79, 81)), (67, 71, (74, 74, 76, 74)), (71, 74, (79, 81, 83, 86))]):
        for j, t in enumerate(taps):
            for r in range(2):
                b = c + bar * 4 + j + r * .5
                s.n(10, b, .17, t, 102)
                s.n(10, b + 1 / 6, .17, lo, 76)
                s.n(10, b + 2 / 6, .17, mid, 84)
    # 3. harmonics: two bars chimed over the open strings' own (as they sound: B3 D4 B4 D5 F#5 B5), then three squeals, the last dived with the bar
    c = at['harm'] * 4
    p.chime = [(c + k * .5, 3.0, q, .9 if k % 4 == 0 else .7) for k, q in enumerate((59, 62, 71, 74, 78, 74, 71, 62, 62, 71, 74, 78, 83, 78, 74, 83))]
    p.squeal = [(c + 8, 1.9, 57, 4, 0), (c + 10, 1.9, 61, 4, 0), (c + 12, 3.9, 66, 4, 24)]
    # 4. the two guitars in thirds at twice the pace: a note held on to while the other hand walks down, fours up, and a sweep up the dominant of the new key
    c = at['twin'] * 4
    for bar, (ped, top) in enumerate(((81, 77), (77, 74))):
        walk = SC[SC.index(top)::-1][:8]
        fast(c + bar * 4, [x for q in walk for x in (ped, q)], 2, both=True)
    fast(c + 8, seq(62, 2, (0, 1, 2, 3), 16), 4, both=True)
    for k, q in enumerate((52, 55, 57, 61, 64, 67, 69, 73, 76, 79, 81, 85)):
        s.n(1, c + 12 + k / 6, .17, q, 100)
    for k, q in enumerate((55, 57, 61, 64, 67, 69, 73, 76, 79, 81, 85, 88)[:9]):
        s.n(5, c + 12 + k / 6, .17, q, 84)
    s.n(1, c + 14, 1.95, 88, 112)
    s.n(5, c + 13.5, 2.45, 85, 92)
    # the chimes again where it is quiet: on the open strings at the start, and answering the end of each phrase of the quiet part
    p.chime += [(k, 5.0, q, .8) for k, q in enumerate((62, 69, 74, 78, 78, 74, 69, 74))]
    for i in range(4):
        b = (at['B1'] + i * 4 + 3) * 4 + 2
        pcs = {(x + p.tr) % 12 for x in s.at(b)[1][1]}
        hs = [q for q in range(74, 90) if q % 12 in pcs][:2]
        p.chime += [(b + k, 4.0, q, .7) for k, q in enumerate(hs)]
    s.key = C.pc('D')
    for b, d, q in th:
        s.n(1, at['A3'] * 4 + b, d * .97, q + 2, 108)
        s.n(5, at['A3'] * 4 + b, d * .97, harm(at['A3'] * 4, b, d, q, 2) + 2, 86)
        if d >= 2:
            s.n(4, at['A3'] * 4 + b, d * .9, q + 2 - 12, 76)
    for bar in range(at['A3'], at['A3'] + 16, 2):                     # the brass punches the 3-3-2 every other bar
        for h in H:
            for q in p.tones(bar * 4 + h, 60, 76, 3):
                s.n(4, bar * 4 + h, .3, q, 84)
    c = at['coda'] * 4
    for b, d, q, v in [(0, 1.5, 71, 102), (1.5, 1.5, 74, 102), (3, 1, 79, 106), (4, 1.5, 73, 102), (5.5, 1.5, 76, 104), (7, 1, 81, 108), (16, 3, 86, 112)]:
        s.n(1, c + b, d * .98, q, v)
    for j, (lo, mid, t) in enumerate(((62, 66, 74), (62, 66, 74), (66, 69, 78), (66, 69, 78), (69, 74, 81), (69, 74, 86))):   # over the held chord: the tapping hand climbs it
        for r in range(2):
            b = c + 8 + j + r * .5
            s.n(10, b, .17, t, 102)
            s.n(10, b + 1 / 6, .17, lo, 76)
            s.n(10, b + 2 / 6, .17, mid, 84)
    p.squeal.append((c + 14, 1.95, 64, 4, 24))                        # and one last squeal, dived into the last chord
    for b, d, q in [(8, 7.6, 78), (8, 7.6, 81), (16, 3, 81)]:
        s.n(5, c + b, d, q, 86)
    p.ctl = {}
    p.lead, p.others = [1, 5, 4, 10], [3]
    p.tunech = {1, 5, 4, 10}
    p.made = [('chime', chimes, .50, dict(lo=250, hi=9500, drive=1.0, echo=(.346, .22), rev=(2.2, .34))),
              ('squeal', squeals, .80, dict(amp=(12, 6500), rev=(1.9, .24), echo=(.346, .16)))]
    p.air = 1.0
    hit = lambda ev: ev[2] in (38, 40, 41, 43, 45, 47, 48, 50)
    p.mix = [('kit', [9], 1.0, dict(lo=35, hi=14000, rev=(.6, .10), keep=lambda ev: not hit(ev))),
             ('snare', [9], .92, dict(lo=90, hi=12000, gate=(1.7, 1.3, .30), keep=hit)),
             ('bass', [2], .66, dict(lo=35, hi=4500)),
             ('rhythm', [0, 6], .84, dict(amp=(11, 4600))), ('clean', [8], .40, dict(lo=120, hi=8000, rev=(1.6, .25))),
             ('pad', [3], .22, dict(lo=150, hi=9000, rev=(2.2, .35))), ('keys', [7], .34, dict(lo=150, hi=9000, rev=(1.6, .25))),
             ('lead', [1, 5], .92, dict(amp=(3.2, 5200), rev=(1.9, .26), echo=(.346, .20))),
             ('tap', [10], .84, dict(amp=(8, 5600), rev=(1.6, .20), echo=(.231, .14))), ('brass', [4], .46, dict(lo=120, hi=9000, rev=(1.6, .28)))]
    p.done()
    express(p, 1)
    express(p, 5)
    return p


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
    s.inst(10, 48, 96, 64, 60, jit=4)     # (the tune's own strings, piano and choir: apart from the chords', so the game can stop the tune for talk)
    s.inst(11, 0, 92, 64, 40, jit=6)
    s.inst(12, 52, 84, 64, 80, jit=0)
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

    def stabs(a, vel, ch=10, tr=12):
        for b, d, q in th:
            s.n(ch, a + b, min(d * .9, .5), q + tr, vel)
            for t in grid(b, d):                                      # a held note is struck again on the 3-3-2, as a chopped sample would be
                s.n(ch, a + t, .32, q + tr, vel - 14)

    a = at['hook1'] * 4
    stabs(a, 112)
    for b, d, q in th:
        s.n(11, a + b, d * .6, q, 86)
        s.n(11, a + b, d * .6, q + 12, 66)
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
        s.n(12, a + b, d * .98, q + 12, 70)
        if d >= 1.5:
            s.n(4, a + b, d, q + 12, 60)
    a = at['outro'] * 4
    for b, d, q in th[:8]:
        s.n(11, a + b, d * .7, q, 74 - b)
    for i, q in enumerate((77, 75, 74, 72)):                          # a fall in the brass, into the last hit
        s.n(3, a + 14 + i * .5, .5, q - 12, 84 + i * 5)
    p.sub = sub
    p.crackle = (at['dig'] * 4, (at['dig'] + 8) * 4)
    p.lead, p.others = [3, 5, 8], [1, 6]
    p.tunech = {3, 4, 5, 8, 10, 11, 12}
    p.mix = [('drums', [9], 1.0, dict(lo=40, hi=14000, rev=(.5, .08))), ('orch', [0, 1, 7, 8, 10, 12], .92, dict(lo=90, hi=11000, rev=(2.2, .30))),
             ('keys', [2, 6, 4, 5, 11], .72, dict(lo=70, hi=9000, rev=(1.3, .20))), ('brass', [3], .95, dict(lo=110, hi=10000, rev=(1.7, .26)))]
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
def midi_ctl(s, path, ctl, tail=16):
    """Song.midi once through, with bends and the vibrato wheel put in"""
    import struct
    T = C.TPB

    def vlq(n):
        o = [n & 0x7f]
        n >>= 7
        while n:
            o.append((n & 0x7f) | 0x80)
            n >>= 7
        return bytes(reversed(o))

    def trk(evs):
        evs.sort(key=lambda e: (e[0], e[1]))
        out, t0 = bytearray(), 0
        for t, _, data in evs:
            out += vlq(max(0, t - t0)) + data
            t0 = max(t0, t)
        out += b'\x00\xff\x2f\x00'
        return b'MTrk' + struct.pack('>I', len(out)) + bytes(out)

    end = int((s.L + tail) * T)
    tracks = [trk([(0, 0, b'\xff\x51\x03' + round(60_000_000 / s.bpm).to_bytes(3, 'big')), (end, 9, b'\xff\x01\x03end')])]
    rng = random.Random(7)
    for ch, c in s.ch.items():
        ev = [(0, -5, bytes([0xB0 | ch, 0, 0])), (0, -4, bytes([0xC0 | ch, c['prog']])), (0, -3, bytes([0xB0 | ch, 7, c['vol']])), (0, -3, bytes([0xB0 | ch, 10, c['pan']]))]
        for b, d, q, v in c['ev']:
            t = max(0, int(round(b * T)) + (rng.randint(-c['jit'], c['jit']) if c['jit'] else 0))
            ev.append((t, 1, bytes([0x90 | ch, q, max(1, min(127, v + rng.randint(-c['vj'], c['vj'])))])))
            ev.append((t + max(20, int(d * T)), 0, bytes([0x80 | ch, q, 0])))
        for b, data in ctl.get(ch, []):
            ev.append((max(0, int(round(b * T))), -1, data))
        ev.append((end, 9, bytes([0xB0 | ch, 123, 0])))
        tracks.append(trk(ev))
    with open(path, 'wb') as f:
        f.write(b'MThd' + struct.pack('>IHHH', 6, 1, len(tracks), T) + b''.join(tracks))


def fluid(p, name, chans, keep=None):
    t = C.Song(p.name + '-' + name, p.s.bpm, p.s.bpb, p.s.bars, 'C')
    t.prog = p.s.prog
    t.ch = {c: (dict(p.s.ch[c], ev=[e for e in p.s.ch[c]['ev'] if keep(e)]) if keep else p.s.ch[c]) for c in chans if c in p.s.ch and p.s.ch[c]['ev']}
    n = int((p.secs + 9) * SR)
    if not t.ch:
        return np.zeros(n)
    base = os.path.join(OUT, t.name)
    if getattr(p, 'ctl', None) is not None:
        midi_ctl(t, base + '.mid', p.ctl)
    else:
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


def chimes(p, n):
    """a natural harmonic: the string touched at a node and plucked, so only a few pure partials sound and ring on (two strings a hair apart, as a chorus pedal has it)"""
    y = np.zeros(n)
    r = np.random.default_rng(87)
    for b, d, q, v in p.chime:
        m = int(d * p.spb * SR)
        tt = np.arange(m) / SR
        w = np.zeros(m)
        for cents in (-4, 4):
            f = 440 * 2 ** ((q - 69 + cents / 100) / 12)
            w += np.sin(2 * np.pi * f * tt) * np.exp(-tt / 1.5) + .34 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt / .8) + .12 * np.sin(2 * np.pi * 3 * f * tt) * np.exp(-tt / .4)
        k = int(.012 * SR)
        w[:k] += C.fft_filter(r.standard_normal(4 * k), SR, lo=1800, hi=6000)[k:2 * k] * np.exp(-np.arange(k) / (k / 4)) * 1.5      # the pick
        w *= np.minimum(1, tt / .002) * np.clip((tt[-1] - tt) / .08, 0, 1)
        i0 = int(b * p.spb * SR)
        k = min(m, n - i0)
        y[i0:i0 + k] += v * w[:k]
    return y


def squeals(p, n):
    """a pinched harmonic, before the amplifier: the fretted note all but gone and its h-th partial screaming, shaken wider and wider by the
    left hand; `dive` semitones down with the bar over the last two thirds of it. (The amplifier does the rest.)"""
    y = np.zeros(n)
    r = np.random.default_rng(88)
    for b, d, q, h, dive in p.squeal:
        m = int(d * p.spb * SR)
        tt = np.arange(m) / SR
        T = tt[-1]
        vib = .45 * np.clip((tt - .22) / .5, 0, 1) * np.sin(2 * np.pi * 5.6 * tt) * (0 if dive else 1)
        if dive:
            x = np.clip((tt - T * .30) / (T * .70), 0, 1)
            vib = .45 * np.clip((tt - .15) / .2, 0, 1) * np.sin(2 * np.pi * 5.6 * tt) * (1 - np.clip(x * 4, 0, 1)) - dive * x ** 1.6
        f = 440 * 2 ** ((q - 69 + vib) / 12)
        ph = 2 * np.pi * np.cumsum(f) / SR
        w = .22 * np.sin(ph) + np.sin(h * ph) + .30 * np.sin(2 * h * ph + .7) + .10 * np.sin((h + 1) * ph) + .10 * np.sin((h - 1) * ph)
        k = int(.010 * SR)
        w[:k] += C.fft_filter(r.standard_normal(4 * k), SR, lo=2500, hi=8000)[k:2 * k] * 2
        w *= np.minimum(1, tt / .004) * np.clip((T - tt) / .05, 0, 1)
        i0 = int(b * p.spb * SR)
        k = min(m, n - i0)
        y[i0:i0 + k] += w[:k]
    return y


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


def amp(x, gain, hi):
    """a guitar amplifier: the bass tightened and the middle pushed before the valves, two stages of them (worked at twice the rate, so nothing folds back), then the loudspeaker"""
    x = C.tilt(C.fft_filter(x, SR, lo=110), SR, 900, 5)
    x = x / arms(x)
    n = len(x)
    X = np.fft.rfft(x)
    U = np.zeros(n + 1, complex)
    U[:len(X)] = X
    u = np.fft.irfft(U, 2 * n) * 2
    u = np.tanh(u * gain * .35)
    u = np.tanh(u * 2.2 + .12) - np.tanh(.12)
    y = np.fft.irfft(np.fft.rfft(u)[:n // 2 + 1], n) / 2
    y = C.fft_filter(y, SR, lo=95, hi=hi, hi_w=2.0)
    Y = np.fft.rfft(y)
    f = np.maximum(np.fft.rfftfreq(n, 1 / SR), 1)
    Y *= 10 ** ((3.5 * np.exp(-(np.log2(f / 2600) / .5) ** 2) - 3 * np.exp(-(np.log2(f / 450) / .7) ** 2)) / 20)
    return np.fft.irfft(Y, n)


def gated(p, x, o, keep):
    """the snare of those years: a big room that is shut off a third of a second after each stroke"""
    rt, wet, hold = o['gate']
    w = C.reverb_loop(x, SR, rt, 1.0) - x
    g = np.zeros(len(x))
    k = int(.05 * SR)
    for b, d, q, v in p.s.ch[9]['ev']:
        if keep((b, d, q, v)):
            i = int(b * p.spb * SR)
            j = i + int(hold * SR)
            g[i:j] = 1
            g[j:j + k] = np.maximum(g[j:j + k], np.linspace(1, 0, k)[:len(g[j:j + k])])
    return x + wet * w * g


def arms(x):
    a = np.abs(x) > 1e-4
    return float(np.sqrt(np.mean(x[a] ** 2))) if a.sum() > SR else 1.0


def stem(p, x, o):
    if 'kind' in o:
        rt, wet = C.REVERB[o['kind']]
        return C.process(C.reverb_loop(x, SR, rt, wet), SR, o['kind'], len(x), 0)
    if 'amp' in o:
        x = amp(x, *o['amp'])
    else:
        x = C.fft_filter(x, SR, lo=o.get('lo'), hi=o.get('hi'))
        if o.get('gate'):
            x = gated(p, x, o, o['keep'])
        if o.get('drive'):
            g = o['drive'] / (arms(x) * 3)
            x = np.tanh(x * g) / g
    if o.get('echo'):
        dl, am = o['echo']
        k = int(dl * SR)
        x = x + am * np.concatenate([np.zeros(k), x[:-k]]) + am * .45 * np.concatenate([np.zeros(2 * k), x[:-2 * k]])
    if o.get('rev'):
        x = C.reverb_loop(x, SR, *o['rev'])
    return x


def whole(p):
    n = int((p.secs + 9) * SR)
    y = np.zeros(n)
    for name, chans, wgt, o in p.mix:
        x = fluid(p, name, chans, o.get('keep'))
        assert np.max(np.abs(x)) < .999, (name, 'the synthesizer ran out of room')
        x = stem(p, x, o)
        y += wgt * .1 / arms(x) * x
    for name, fn, wgt, o in getattr(p, 'made', []):                    # what no sound bank has: worked out here
        x = stem(p, fn(p, n), o)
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
    return np.tanh(y * 1.15) * .93                                    # the loudest moments pressed, not cut


def produce(p, title):
    y = whole(p)
    base = os.path.join(OUT, title)
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', base + '.wav', '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '160k', base + '.mp3'], check=True)
    print(base + '.mp3', 'bars', p.n, 'seconds', round(len(y) / SR, 1), 'parts', p.at)


def loop(p, title, sec):
    """one part of the piece as a place's music (g_music.js): cut on its bar lines, half a second to spare before and after, at the places' loudness"""
    y = whole(p)
    bars = p.sec.count(sec)
    t0, L = p.at[sec] * p.s.bpb * p.spb, bars * p.s.bpb * p.spb
    y = y[int(round((t0 - .5) * SR)):int(round((t0 + L + .5) * SR))]
    y = y * (.13 / float(np.sqrt(np.mean(y ** 2))))
    if np.max(np.abs(y)) > .97:
        y = np.tanh(y / .97) * .97
    base = os.path.join(OUT, title)
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', base + '.wav', '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', '-write_xing', '0', base + '.mp3'], check=True)
    print(base + '.mp3', dict(L=round(L, 4), bpm=p.s.bpm, beats=bars * p.s.bpb), 'bytes', os.path.getsize(base + '.mp3'))


def game(p, title):
    """the piece as the game takes its theme: two files that run together, the bed (with the band where words live scooped out) and the tune,
    which the game stops while anybody talks; once through, with its own ending, at the theme's loudness"""
    n = int((p.secs + 9) * SR)
    part = dict(bed=np.zeros(n), tune=np.zeros(n))
    for name, chans, wgt, o in p.mix:
        k = wgt * .1 / arms(stem(p, fluid(p, name, chans, o.get('keep')), o))        # each stem as loud as in the piece heard whole
        for q, sel in (('bed', [c for c in chans if c not in p.tunech]), ('tune', [c for c in chans if c in p.tunech])):
            if sel and any(p.s.ch[c]['ev'] for c in sel if c in p.s.ch):
                part[q] += k * stem(p, fluid(p, name + q, sel, o.get('keep')), o)
    for name, fn, wgt, o in getattr(p, 'made', []):
        x = stem(p, fn(p, n), o)
        part['tune'] += wgt * .1 / arms(x) * x
    if getattr(p, 'sub', None):
        x = sub808(p, n)
        part['bed'] += p.subw * .1 / arms(x) * x
    if getattr(p, 'crackle', None):
        part['bed'] += .012 * crackle(p, n)
    end = int((p.secs + 2.5) * SR)
    k = int(1.2 * SR)
    g = None
    for q in ('bed', 'tune'):
        y = C.process(part[q], SR, q, n, 0)[:end]
        y[-k:] *= np.linspace(1, 0, k) ** 2
        g = g or .13 / float(np.sqrt(np.mean(y ** 2)))                               # the bed to the theme's loudness, the tune by the same measure
        y = y * g
        if np.max(np.abs(y)) > .97:
            y = np.tanh(y / .97) * .97
        base = os.path.join(OUT, title + q)
        with wave.open(base + '.wav', 'wb') as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(SR)
            w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', base + '.wav', '-ac', '1', '-ar', '24000', '-c:a', 'libmp3lame', '-b:a', '48k', '-write_xing', '0', base + '.mp3'], check=True)
        print(base + '.mp3', 'seconds', round(end / SR, 2), 'rms', round(float(np.sqrt(np.mean(y ** 2))), 3), 'peak', round(float(np.max(np.abs(y))), 2), 'bytes', os.path.getsize(base + '.mp3'))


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


GAME = dict(rock='scorerock', hiphop='scorehip')
TITLES = dict(rock='Waltz-1987-rock', hiphop='Waltz-hip-hop', back='Waltz-tune-back-to-front', upside='Waltz-tune-upside-down')
os.makedirs(OUT, exist_ok=True)
for which in sys.argv[2:]:
    p = dict(rock=rock, hiphop=hiphop, back=back, upside=upside)[which]()
    check(p)
    if os.environ.get('LOOP'):                                         # LOOP=part,name: that part alone, as a place's music
        loop(p, os.environ['LOOP'].split(',')[1], os.environ['LOOP'].split(',')[0])
    elif os.environ.get('GAME'):
        game(p, GAME[which])
    elif not os.environ.get('CHECK'):
        produce(p, TITLES[which])
