"""1987, place by place: what comes out of each door. Every tune here was written for the game, from rules, a seed and riffs made up at the
desk; no melody, arrangement or recording is taken from anywhere. What kind of music stood where: HISTORY.md, "1987, by ear"."""
import random


def pieces(Song, MAJOR, MINOR, DORIAN, pc, bassnote, drums, comp):
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]

    def root(s, b, lo):
        """the chord's root at beat b, at or above lo"""
        r = s.at(b)[1][0]
        return lo + ((r - lo) % 12)

    def riff(s, ch, bar, notes, lo, vel=90, leg=0.92):
        """notes (beat, length, semitones over the chord's root), wherever the chord then is"""
        for b, d, k in notes:
            s.n(ch, bar * s.bpb + b, d * leg, root(s, bar * s.bpb + b, lo) + k, vel)

    def third(s, b):
        """the chord's third, in semitones: 3 minor, 4 major"""
        iv = s.at(b)[1][3]
        return 3 if 3 in iv else 5 if 5 in iv else 4

    def pad(s, ch, lo, hi, vel, voices=3):
        for b, c, l in s.prog:
            for p in [q for q in range(lo, hi) if q % 12 in c[1]][:voices]:
                s.n(ch, b, l * 0.98, p, vel)

    def jump():
        """a casino's lounge, late: a jump band of the old school, tenor sax out in front, a shuffle in B-flat"""
        s = Song('jump87', 160, 4, 24, 'Bb', MAJOR, seed=1956)
        ch = ['Bb6', 'Eb9', 'Bb6', 'Bb7', 'Eb9', 'Eb9', 'Bb6', 'G7', 'Cm7', 'F9', 'Bb6 G7', 'Cm7 F7']
        s.chords(ch * 2)
        sw = 0.16
        s.inst(0, 66, 84, 58, 50, jit=8, swing=sw)   # tenor sax
        s.inst(1, 0, 110, 40, 40, jit=5, swing=sw)     # piano
        s.inst(2, 32, 120, 64, 20, jit=5, swing=sw)   # string bass
        s.inst(3, 26, 74, 88, 30, jit=5, swing=sw)    # guitar, chopping
        s.inst(4, 61, 78, 76, 50, jit=6, swing=sw)    # the other horns
        s.inst(9, 8, 124, 64, 40, jit=4, swing=sw)
        call = [(0, .5, 7), (.5, .5, 9), (1, .5, 12), (1.5, 1, 9), (3, .5, 7), (3.5, .5, 9)]
        low = [(0, .5, 12), (.5, .5, 9), (1, 1, 7), (2.5, .5, 3), (3, 1, 4)]
        fall = [(0, 1.5, 12), (1.5, .5, 10), (2, .5, 9), (2.5, .5, 7), (3, 1, 0)]
        shout = [(0, .5, 12), (.5, .5, 12), (1.5, .5, 12), (2, .5, 9), (2.5, .5, 12), (3.5, .5, 9)]
        for bar, r in enumerate([call, low, call, fall, call, low, call, low, fall, low]):
            riff(s, 0, bar, r, 58, 98)
        s.n(0, 40, 1.8, 70, 100)
        s.n(0, 43.5, .4, 65, 88)
        for c in range(3):                             # second time round the horns have the riff and he goes over the top
            riff(s, 0, 12 + c * 4, shout, 65, 104)
            riff(s, 0, 13 + c * 4, [(0, 2.5, 10), (2.5, .5, 9), (3, 1, 7)], 60, 100)
        riff(s, 0, 22, [(0, .5, 12), (.5, .5, 9), (1, .5, 7), (1.5, 2, 12)], 60, 100)
        for bar in range(24):
            b0 = bar * 4
            hits = (1.5, 3.5) if bar < 12 else (0, 1.5)
            if bar >= 12 or bar % 4 in (1, 3):
                comp(s, 4, bar, hits, 58, 76, 84, .35, voices=3)
            for k in range(4):                         # walking: root, third, fifth, sixth, and down again
                b = b0 + k
                r = root(s, b, 34)
                t = third(s, b)
                if len([1 for q in s.prog if b0 <= q[0] < b0 + 4]) > 1:
                    s.n(2, b, .9, r + (t if k % 2 else 0), 96)
                else:
                    s.n(2, b, .9, r + ((0, t, 7, 9) if bar % 2 == 0 else (12, 9, 7, t))[k], 96)
            comp(s, 3, bar, (1, 3), 55, 69, 66, .22, voices=4)
            comp(s, 1, bar, (.5, 1.5, 2.5, 3.5) if bar % 2 else (1.5, 2, 3.5), 60, 77, 60, .3, voices=3)
        drums(s, 9, {51: [(0, .8), (1, .8), (1.5, .55), (2, .8), (3, .8), (3.5, .55)], 38: [(1, .95), (3, 1)], 36: [(x, .6) for x in range(4)], 44: [(1, .5), (3, .5)]}, vel=78)
        for b in (47.5, 95, 95.5):
            s.n(9, b, .2, 38, 88)
        return s, 'live'

    def trio():
        """another casino's lounge: piano, string bass, brushes, a guitar laying in the chords, an old-fashioned tune in E-flat"""
        s = Song('trio87', 120, 4, 16, 'Eb', MAJOR, seed=1982)
        s.chords(['Ebmaj7', 'C7b9', 'Fm9', 'Bb13', 'Gm7', 'C7', 'Fm9', 'Bb7', 'Ebmaj9', 'Bbm7 Eb7', 'Abmaj9', 'Abm6', 'Gm7', 'C7b9', 'Fm9', 'Bb7sus4'])
        s.inst(0, 0, 100, 54, 50, jit=9, swing=.15)
        s.inst(1, 26, 86, 88, 40, jit=6, swing=.15)
        s.inst(2, 32, 118, 64, 25, jit=6, swing=.15)
        s.inst(9, 40, 124, 64, 40, jit=5, swing=.15)
        P = [[(0, 1.5), (1.5, .5), (2, 2)], [(.5, .5), (1, .5), (1.5, .5), (2, 1), (3, 1)], [(0, .5), (.5, 1), (1.5, .5), (2, 2)], [(1, 1), (2, .5), (2.5, 1.5)], [(0, 3)]]
        A = s.melody(0, 0, ph([P[0], P[1], P[2], P[4]]), 67, 86, vel=88, arch=(0, 6, 0), first=74, end_on=pc('C'), legato=1.0)
        s.melody(0, 4, ph([P[3], P[1], P[2], P[4]]), 65, 84, vel=84, arch=(0, 5, 1), end_on=pc('Bb'), legato=1.0)
        s.copy(0, [n for n in A if n[0] < 4], 32, vel=90, legato=1.0)
        s.melody(0, 9, ph([P[1], P[2], P[3], P[0], P[1], P[4], P[4]]), 67, 88, vel=90, arch=(0, 7, 0), end_on=pc('F'), legato=1.0)
        for bar in range(16):
            b0 = bar * 4
            comp(s, 0, bar, (0,) if bar % 2 == 0 else (1.5,), 53, 66, 56, 2.2, voices=3)     # his left hand
            comp(s, 1, bar, (0, 1, 2, 3), 55, 68, 46, .7, voices=4)                          # four to the bar, soft
            for k in range(4) if bar % 4 == 3 or bar > 8 else (0, 2):
                b = b0 + k
                s.n(2, b, .95 if (bar % 4 == 3 or bar > 8) else 1.9, root(s, b, 34) + (0, third(s, b), 7, 9)[k], 88)
        drums(s, 9, {40: [(x, .5) for x in (0, 2)], 38: [(1, .7), (3, .7)], 51: [(0, .5), (1, .6), (1.5, .4), (2, .5), (3, .6), (3.5, .4)], 44: [(1, .5), (3, .5)]}, vel=92)
        return s, 'live'

    def freestyle():
        """a shop door and a box on a shoulder: the dance music of New York, Jersey and Philadelphia that year, in A minor"""
        s = Song('dance87', 120, 4, 16, 'A', MINOR, seed=8712)
        s.chords(['Am', 'Am', 'F', 'G', 'Am', 'Am', 'F', 'E', 'Dm', 'Am', 'F', 'G', 'Dm', 'Am', 'F', 'E'])
        s.inst(0, 98, 112, 64, 50, jit=0, vj=3)      # a bell of a synthesizer has the tune
        s.inst(1, 55, 76, 56, 40, jit=0, vj=3)      # the orchestra hit
        s.inst(2, 38, 100, 64, 5, jit=0, vj=3)      # synth bass
        s.inst(3, 50, 80, 80, 60, jit=0, vj=2)      # synth strings
        s.inst(4, 81, 62, 84, 40, jit=0, vj=3)      # a saw answering
        s.inst(9, 25, 88, 64, 40, jit=0, vj=3)
        hook = [(0, .25, 12), (.5, .25, 12), (.75, .25, 15), (1.25, .25, 12), (1.75, .5, 10), (2.5, .5, 7), (3.25, .75, 10)]
        ans = [(0, .75, 7), (.75, .75, 12), (1.5, .5, 14), (2.25, .25, 15), (2.5, .25, 14), (2.75, 1.25, 10)]
        A = [(b, d, 57 + k) for b, d, k in hook] + [(4 + b, d, 57 + k) for b, d, k in ans]
        for at in (0, 16):
            s.copy(0, A, at, transpose=12, vel=92, legato=.9)
            s.copy(0, [(0, 1.5, 72), (1.5, .5, 71), (2, 2, 69), (4, 1.5, 71), (5.5, .5, 74), (6, 2, 71 if at == 0 else 68)], at + 8, vel=90)
        M = [[(0, .75), (.75, .75), (1.5, .5), (2, 2)], [(.5, .5), (1, .5), (1.5, 1), (2.5, 1.5)], [(0, .75), (.75, .75), (1.5, 1), (2.5, .5), (3, 1)], [(0, 3)]]
        s.melody(0, 8, ph([M[0], M[1], M[2], M[3], M[0], M[2], M[1], M[3]]), 69, 88, vel=92, arch=(0, 6, 0), end_on=pc('G#'))
        for bar in range(16):
            b0 = bar * 4
            for b, k in ((0, 0), (.75, 0), (1.5, 12), (2, 0), (2.75, 0), (3.25, 7), (3.5, 12)):
                s.n(2, b0 + b, .22, root(s, b0 + b, 33) + k, 98)
            if bar % 2 == 1:
                comp(s, 1, bar, (0, .75) if bar % 4 == 1 else (2.5, 3.25, 3.5), 57, 70, 88, .22, voices=3)
            if bar >= 8:
                for k in range(8):
                    ps = [p for p in range(69, 88) if p % 12 in s.at(b0)[1][1]]
                    s.n(4, b0 + k * .5 + .25, .18, ps[(k * 2 + bar) % len(ps)], 56)
        pad(s, 3, 57, 72, 52)
        drums(s, 9, {36: [(0, 1), (.75, .8), (2, .7), (2.75, .9)], 39: [(1, .9), (3, .9)], 38: [(1, .7), (3, .7), (3.75, .4)], 42: [(x * .25, .5 if x % 2 == 0 else .3) for x in range(16)],
                     46: [(.5, .5), (2.5, .5)], 56: [(1.5, .3), (3.5, .3)]}, vel=94)
        return s, 'synth'

    def rap():
        """a box on a stoop: a beat to talk over, a drum machine, a slapped bass, a record worked back and forth"""
        s = Song('beat87', 100, 4, 16, 'D', MINOR, seed=8703)
        s.chords(['Dm7'] * 6 + ['Gm7', 'A7'] + ['Dm7'] * 6 + ['Bb', 'A7'])
        s.inst(1, 55, 74, 60, 30, jit=0, vj=3)
        s.inst(2, 36, 122, 64, 5, jit=2, vj=5)      # slapped bass
        s.inst(3, 28, 78, 88, 20, jit=2, vj=5)      # muted guitar
        s.inst(4, 61, 70, 48, 30, jit=3, vj=4)      # two bars of somebody's old horns
        s.inst(9, 25, 94, 64, 30, jit=0, vj=4)
        s.inst(10, 0, 80, 74, 20, jit=0, vj=6)
        for bar in range(16):
            b0 = bar * 4
            for b, d, k in ((0, .4, 0), (.75, .2, 12), (1.5, .3, 10), (2.5, .2, 0), (2.75, .3, 3), (3.5, .3, 5)) if bar % 2 == 0 else ((0, .6, 0), (1.5, .2, 0), (1.75, .2, 12), (2.5, .5, 7), (3.25, .5, 5)):
                s.n(2, b0 + b, d, root(s, b0 + b, 33) + k, 100)
            comp(s, 3, bar, (.5, 1.25, 2.25, 3.25), 62, 74, 62, .12, voices=3)
            if bar % 4 == 0:
                comp(s, 1, bar, (0,), 55, 70, 92, .5, voices=3)
            if bar % 4 == 3:
                comp(s, 4, bar, (0, .75, 1.5), 60, 75, 84, .3, voices=3)
        drums(s, 9, {36: [(0, 1), (.75, .6), (1.75, .7), (2.5, .95)], 38: [(1, 1), (3, 1)], 39: [(1, .5), (3, .5)], 42: [(x * .5, .55) for x in range(8)], 46: [(3.5, .5)]}, vel=98)
        for bar in (1, 5, 7, 9, 13, 15):             # the scratching
            for b, p in ((2, 29), (2.25, 30), (2.5, 29), (3, 30), (3.25, 29), (3.5, 30)):
                s.n(9, bar * 4 + b, .2, p, 84)
        s.ch.pop(10)
        return s, 'synth'

    def shore():
        """a bar with its doors open: a Jersey band, piano and little bells over the guitars, a tenor sax when it counts, in E"""
        s = Song('shore87', 60 / 0.42, 4, 16, 'E', MAJOR, seed=732)
        s.chords(['E', 'E', 'A', 'A', 'C#m', 'B', 'A', 'B', 'E', 'G#m', 'A', 'F#m', 'E', 'A', 'B', 'B7sus4'])
        s.inst(0, 1, 122, 50, 40, jit=5)              # piano
        s.inst(1, 9, 90, 80, 50, jit=4)              # glockenspiel
        s.inst(2, 33, 102, 64, 10, jit=4)
        s.inst(3, 29, 62, 36, 30, jit=5)             # a guitar just breaking up
        s.inst(4, 18, 62, 92, 50, jit=3)             # organ
        s.inst(5, 66, 80, 64, 50, jit=8)            # tenor
        s.inst(9, 16, 100, 64, 50, jit=4)
        T = [(0, 1, 76), (1, .5, 76), (1.5, 1, 78), (2.5, 1.5, 80), (4, 1, 78), (5, .5, 76), (5.5, 2.5, 71), (8, 1, 73), (9, .5, 73), (9.5, 1, 76), (10.5, 1.5, 81), (12, 2, 80), (14, 2, 76)]
        U = [(16, 1.5, 80), (17.5, .5, 78), (18, 2, 76), (20, 1.5, 78), (21.5, .5, 76), (22, 2, 75), (24, 1, 73), (25, 1, 76), (26, 2, 81), (28, 3.5, 78)]
        for ch, v, tr in ((0, 92, 0), (1, 78, 12)):
            s.copy(ch, T + U, 0, transpose=tr, vel=v, legato=1.0)
        s.melody(5, 8, ph([[(0, 1.5), (1.5, .5), (2, 2)], [(0, .5), (.5, .5), (1, 1), (2, 2)], [(0, 1), (1, .5), (1.5, .5), (2, 1), (3, 1)], [(0, 3.5)],
                           [(0, 1.5), (1.5, .5), (2, 1), (3, 1)], [(0, 1), (1, 1), (2, 2)], [(0, .5), (.5, .5), (1, .5), (1.5, .5), (2, 2)], [(0, 3)]]), 59, 78, vel=100, arch=(0, 8, 0), first=68, end_on=pc('A'), legato=1.02)
        for bar in range(16):
            b0 = bar * 4
            r = root(s, b0, 40)
            for k in range(8):
                s.n(2, b0 + k * .5, .45, root(s, b0, 28), 96)
                for p in (r, r + 7, r + 12):
                    s.n(3, b0 + k * .5, .4, p, 78 if k % 2 == 0 else 60)
            ps = [p for p in range(64, 82) if p % 12 in s.at(b0)[1][1]]
            if bar >= 8:
                for k in range(8):
                    s.n(0, b0 + k * .5, .5, ps[(k * 2) % len(ps)], 72)
        pad(s, 4, 56, 70, 60)
        drums(s, 9, {36: [(0, 1), (2, .9), (2.5, .6)], 38: [(1, 1), (3, 1)], 42: [(x * .5, .5) for x in range(8)]}, vel=98)
        for b in (0, 32):
            s.n(9, b, .3, 49, 100)
        for k in range(4):
            s.n(9, 31 + k * .25, .2, (48, 48, 45, 43)[k], 92)
            s.n(9, 63 + k * .25, .2, 38, 80 + k * 6)
        return s, 'venue'

    def ballad():
        """the poster shop: a slow one by a loud band, clean guitar, big drums, a lead guitar that holds its notes, in G"""
        s = Song('slow87', 75, 4, 12, 'G', MAJOR, seed=8609)
        s.chords(['Em', 'C', 'G', 'D', 'Em', 'C', 'G', 'D', 'C', 'D', 'Em D', 'C D'])
        s.inst(0, 30, 70, 70, 70, jit=8)             # the lead
        s.inst(1, 27, 104, 44, 60, cho=50, jit=4)     # clean guitar, a chorus on it
        s.inst(2, 33, 98, 64, 10, jit=3)
        s.inst(3, 50, 84, 84, 70, jit=0)
        s.inst(9, 16, 108, 64, 100, jit=3)
        P = [[(0, 1.5), (1.5, .5), (2, 2)], [(.5, .5), (1, .5), (1.5, .5), (2, 2)], [(0, 1), (1, 1), (2, 2)], [(0, 3.5)]]
        s.melody(0, 2, ph([P[1], P[3]]), 62, 79, vel=88, arch=(0, 3, 0), first=71, end_on=pc('A'), legato=1.04)
        s.melody(0, 4, ph([P[0], P[1], P[2], P[3], P[0], P[1], P[0], P[3]]), 64, 86, vel=94, arch=(0, 8, 0), end_on=pc('F#'), legato=1.04)
        for bar in range(12):
            b0 = bar * 4
            for k in range(8):
                ps = [p for p in range(52, 72) if p % 12 in s.at(b0 + k * .5)[1][1]]
                s.n(1, b0 + k * .5, 1.4, ps[(0, 2, 3, 4, 5, 4, 3, 2)[k] % len(ps)], 74 if k % 4 == 0 else 62)
            if bar >= 2:
                for b, k in ((0, 0), (1.5, 0), (2, 0), (3.5, 7)):
                    s.n(2, b0 + b, 1.2 if b != 3.5 else .45, root(s, b0 + b, 28) + (k if s.prog else 0), 92)
        pad(s, 3, 55, 72, 50)
        for bar in range(2, 12):
            for p, hits in {36: [(0, 1), (2.5, .7)], 38: [(1, 1), (3, 1)], 42: [(x * .5, .45) for x in range(8)]}.items():
                for b, k in hits:
                    s.n(9, bar * 4 + b, .2, p, 104 * k)
        for k, p in enumerate((48, 48, 47, 45, 43, 41)):
            s.n(9, 6.5 + k * .25, .2, p, 96)
        for b in (8, 32):
            s.n(9, b, .4, 49, 104)
        return s, 'synth'

    def muzak():
        """the mall on the pier: strings, a flute and a nylon guitar at a bossa's pace, made for not being listened to, in F"""
        s = Song('mall87', 100, 4, 16, 'F', MAJOR, seed=441)
        s.chords(['Fmaj7', 'Fmaj7', 'Gm9', 'C9', 'Fmaj9', 'D7b9', 'Gm7', 'C7', 'Bbmaj7', 'Bbm6', 'Am7', 'D7', 'Gm9', 'C13', 'Fmaj7', 'C7sus4'])
        s.inst(0, 49, 88, 60, 70, jit=0, vj=2)
        s.inst(1, 73, 64, 80, 60, jit=5)
        s.inst(2, 32, 112, 64, 20, jit=3)
        s.inst(3, 24, 78, 44, 40, jit=4)
        s.inst(4, 11, 90, 92, 60, jit=3)
        s.inst(9, 40, 112, 64, 40, jit=3)
        P = [[(0, 2), (2, 1), (3, 1)], [(0, 3), (3, 1)], [(0, 1.5), (1.5, .5), (2, 2)], [(0, 4)]]
        s.melody(0, 0, ph([P[0], P[1], P[2], P[3]]), 65, 82, vel=78, arch=(0, 5, 0), first=72, end_on=pc('G'), legato=1.05)
        s.melody(1, 4, ph([[(.5, .5), (1, .5), (1.5, 1), (2.5, 1.5)], [(0, .5), (.5, .5), (1, 1), (2, 2)], [(.5, .5), (1, .5), (1.5, 1), (2.5, 1.5)], [(0, 3)]]), 72, 89, vel=82, arch=(0, 5, 0), end_on=pc('E'))
        s.melody(0, 8, ph([P[0], P[1], P[2], P[1], P[0], P[2], P[1], P[3]]), 67, 86, vel=80, arch=(0, 7, 0), end_on=pc('F'), legato=1.05)
        for bar in range(16):
            b0 = bar * 4
            comp(s, 3, bar, (0, 1, 2.5, 3.5) if bar % 2 == 0 else (.5, 1.5, 3), 55, 70, 62, .5, voices=4)
            for b, k in ((0, 0), (1.5, 7), (2, 7), (3.5, 0)):
                s.n(2, b0 + b, .45 if b in (1.5, 3.5) else 1.4, root(s, b0 + b, 33) + k, 80)
            if bar % 4 == 3:
                ps = [p for p in range(72, 91) if p % 12 in s.at(b0)[1][1]]
                for k, p in enumerate(ps[:6]):
                    s.n(4, b0 + 1 + k * .25, 1.2, p, 62)
        drums(s, 9, {37: [(0, .7), (1.5, .7), (3, .7)], 42: [(x * .5, .45) for x in range(8)], 36: [(0, .6), (1.5, .4), (2, .6), (3.5, .4)]}, vel=66)
        return s, 'live'

    def doowop():
        """oldies on the radio, thirty years old by then: voices on a street corner, a piano in threes, in D-flat"""
        s = Song('oldies87', 80, 4, 12, 'Db', MAJOR, seed=1957)
        s.chords(['Db', 'Bbm', 'Gb', 'Ab', 'Db', 'Bbm', 'Gb', 'Ab', 'Gb', 'Gbm6', 'Db Bbm', 'Gb Ab7'])
        s.inst(0, 53, 88, 64, 60, jit=8)            # the one who leads, on "ooh"
        s.inst(1, 52, 100, 50, 60, jit=6)             # the others
        s.inst(2, 32, 120, 64, 20, jit=5)
        s.inst(3, 0, 96, 80, 40, jit=5)
        s.inst(4, 66, 76, 84, 50, jit=8)
        s.inst(9, 40, 124, 64, 40, jit=4)
        t = 1 / 3
        P = [[(0, 1 + t), (1 + t, 2 * t), (2, 2)], [(0, 1), (1, t), (1 + t, 2 * t), (2, 2)], [(t, t), (2 * t, t), (1, 1), (2, 1 + 2 * t)], [(0, 3)]]
        A = s.melody(0, 0, ph([P[0], P[1], P[2], P[3]]), 65, 82, vel=94, arch=(0, 6, 0), first=73, end_on=pc('Eb'), legato=1.0)
        s.copy(0, [n for n in A if n[0] < 8], 16, vel=94, legato=1.0)
        s.melody(4, 6, ph([P[2], P[3]]), 58, 75, vel=88, arch=(0, 4, 0), end_on=pc('C'), legato=1.0)
        s.melody(0, 8, ph([P[0], P[1], P[2], P[3]]), 68, 87, vel=98, arch=(0, 7, 0), end_on=pc('C'), legato=1.0)
        for bar in range(12):
            b0 = bar * 4
            for k in range(12):
                for p in [q for q in range(65, 80) if q % 12 in s.at(b0 + k * t)[1][1]][:3]:
                    s.n(3, b0 + k * t, .25, p, 66 if k % 3 == 0 else 52)
            for b in (0, 1, 1 + 2 * t, 2, 3):        # doo, doo, da-doo, doo
                for p in [q for q in range(56, 71) if q % 12 in s.at(b0 + b)[1][1]][:3]:
                    s.n(1, b0 + b, .8 if b != 1 + 2 * t else .25, p, 74)
            for b, k in ((0, 0), (1, 0), (2, 7), (3, 7), (3 + 2 * t, 9)):
                s.n(2, b0 + b, .8 if b < 3.5 else .25, root(s, b0 + b, 32) + k, 92)
        drums(s, 9, {51: [(k * t, .55 if k % 3 == 0 else .35) for k in range(12)], 38: [(1, .9), (3, .9)], 36: [(0, .8), (2, .7), (1 + 2 * t, .4)]}, vel=74)
        return s, 'live'

    def salsa():
        """a grocery's door on the avenue: a Latin band, piano going round, bell, congas, trombones, in A minor"""
        s = Song('salsa87', 192, 4, 24, 'A', HARM, seed=1974)
        s.chords(['Am', 'Dm', 'E7', 'Am'] * 4 + ['Dm', 'Am', 'E7', 'Am'] * 2)
        s.inst(0, 57, 86, 58, 40, jit=5)             # trombones
        s.inst(1, 56, 84, 74, 40, jit=5)             # trumpet
        s.inst(2, 32, 122, 64, 10, jit=4)
        s.inst(3, 1, 104, 46, 30, jit=4)
        s.inst(9, 0, 100, 64, 30, jit=3)
        for bar in range(24):                        # the piano's figure, in octaves, off the beat
            b0 = bar * 4
            ps = [p for p in range(64, 81) if p % 12 in s.at(b0)[1][1]]
            pat = ((0, 2), (.5, 0), (1.5, 1), (2.5, 2), (3, 0), (3.5, 1)) if bar % 2 == 0 else ((.5, 2), (1.5, 0), (2, 1), (2.5, 2), (3.5, 0))
            for b, k in pat:
                for o in (0, 12):
                    s.n(3, b0 + b, .4, ps[k % len(ps)] + o - 12 + 12 * (o == 0) * 0, 82)
            for b, k in ((1.5, 7), (3, 0)):          # the bass comes in ahead of the bar
                at = b0 + b if b < 3 else b0 + 4
                s.n(2, b0 + b, 1.4, root(s, at, 33) + (k if b < 3 else 0), 102)
        R = [(0, .5, 69), (1, .5, 72), (1.5, 1, 71), (3, 1, 69), (4.5, .5, 74), (5, .5, 77), (5.5, 1.5, 76), (7.5, .5, 74), (8, .5, 76), (9, .5, 74), (9.5, 1, 71), (11, 1, 68), (12.5, 2, 69)]
        for at in (0, 16):
            s.copy(0, R, at, transpose=-12, vel=94)
            s.copy(0, R, at, transpose=-9 if at else -12, vel=70)
        s.melody(1, 8, ph([[(0, 1.5), (1.5, .5), (2.5, 1.5)], [(.5, .5), (1.5, .5), (2, 2)]] * 4), 69, 86, vel=92, arch=(0, 7, 0), end_on=pc('A'))
        for at in range(16, 24, 2):
            comp(s, 0, at, (0, 1.5, 3), 55, 70, 90, .35, voices=3)
            comp(s, 0, at + 1, (1, 2.5), 55, 70, 86, .35, voices=3)
        for bar in range(24):
            b0 = bar * 4
            for b in ((1, 2) if bar % 2 == 0 else (0, 1.5, 3)):
                s.n(9, b0 + b, .2, 75, 84)           # the clave, two and three
            for b, p, v in ((0, 56, 92), (1, 56, 66), (1.5, 56, 60), (2, 56, 88), (3, 56, 66), (3.5, 56, 58), (0, 62, 60), (1, 62, 86), (2, 62, 56), (3, 64, 88), (3.5, 64, 88), (0, 70, 56), (.5, 70, 40), (1, 70, 56), (1.5, 70, 40), (2, 70, 56), (2.5, 70, 40), (3, 70, 56), (3.5, 70, 40)):
                s.n(9, b0 + b, .2, p, v)
        return s, 'live'

    def showroom():
        """a showroom's overture through the doors: brass, strings, a slapped bass and somebody about to walk on, in F minor"""
        s = Song('show87', 125, 4, 16, 'F', DORIAN, seed=8704)
        s.chords(['Fm7', 'Bb9', 'Fm7', 'Bb9', 'Dbmaj7', 'Eb9', 'Fm7', 'C7', 'Fm7', 'Bb9', 'Ebmaj7', 'Abmaj7', 'Dbmaj7', 'Gm7b5', 'C7sus4', 'C7'])
        s.inst(0, 61, 84, 56, 50, jit=4)            # brass
        s.inst(1, 48, 90, 76, 60, jit=0)             # strings
        s.inst(2, 36, 114, 64, 10, jit=3)
        s.inst(3, 5, 76, 44, 40, jit=3)              # electric piano
        s.inst(4, 65, 76, 70, 50, jit=6)             # alto
        s.inst(9, 16, 100, 64, 50, jit=3)
        F = [(0, .25, 72), (.5, .25, 72), (.75, .5, 75), (1.5, .5, 77), (2.5, .25, 75), (2.75, 1, 72)]
        G = [(0, .25, 74), (.5, .25, 74), (.75, .5, 77), (1.5, .5, 80), (2.5, .25, 77), (2.75, 1, 74)]
        for at in (0, 8):
            for q, b in ((F, 0), (G, 4)):
                for tr in (0, -5 if q is F else -4, -12):
                    s.copy(0, q, at + b, transpose=tr, vel=92 if not tr else 74)
        s.melody(4, 4, ph([[(0, 1.5), (1.5, .5), (2, 2)], [(.5, .5), (1, 1), (2, 2)], [(0, .5), (.5, .5), (1, 1), (2, 2)], [(0, 3)]]), 65, 84, vel=92, arch=(0, 6, 0), first=72, end_on=pc('E'), legato=1.0)
        s.melody(1, 8, ph([[(0, 2), (2, 2)], [(0, 1), (1, 1), (2, 2)], [(0, 3), (3, 1)], [(0, 4)], [(0, 2), (2, 1), (3, 1)], [(0, 4)], [(0, 4)], [(0, 3)]]), 72, 91, vel=86, arch=(0, 8, 0), end_on=pc('E'), legato=1.05)
        for bar in range(16):
            b0 = bar * 4
            for b, k in ((0, 0), (.75, 12), (1.5, 0), (2.25, 0), (2.5, 12), (3.25, 10), (3.5, 12)):
                s.n(2, b0 + b, .22, root(s, b0 + b, 29) + k, 96)
            comp(s, 3, bar, (0, 1.5, 2.5), 60, 75, 64, .6, voices=4)
            if bar >= 8:
                comp(s, 0, bar, (3.5,) if bar % 2 == 0 else (0, 2.5), 60, 76, 90, .25, voices=4)
        for k in range(8):                           # a run up into the top again
            s.n(1, 60 + k * .5, .5, (72, 74, 76, 77, 79, 80, 82, 84)[k], 84)
        drums(s, 9, {36: [(x, 1) for x in range(4)], 38: [(1, .95), (3, .95)], 46: [(x + .5, .5) for x in range(4)], 42: [(x, .5) for x in range(4)]}, vel=94)
        for b in (0, 32, 60):
            s.n(9, b, .3, 49, 98)
        return s, 'venue'

    def busker():
        """by the rail after dark: one tenor saxophone, nobody with it, in D minor"""
        s = Song('sax87', 75, 4, 12, 'D', DORIAN, seed=87)
        s.chords(['Dm9', 'Dm9', 'Gm9', 'Gm9', 'Bbmaj7', 'A7', 'Dm9', 'Dm9', 'Gm9', 'C9', 'Fmaj7', 'A7'])
        s.inst(0, 66, 112, 64, 60, jit=12)
        q = [[(0, 1), (1, .5), (1.5, .5), (2, 2)], [(1, .5), (1.5, .5), (2, 1.5)], [(0, .5), (.5, .25), (.75, .25), (1, 1.5), (2.5, 1)], [(0, 3)], [(.5, .5), (1, .33), (1.33, .33), (1.67, .33), (2, 1.8)]]
        s.melody(0, 0, ph([q[0], q[1], q[4], q[3]]), 55, 74, vel=92, arch=(0, 6, 0), first=62, end_on=pc('D'), legato=1.0)
        s.melody(0, 4, ph([q[2], q[4], q[0], q[3]]), 57, 79, vel=98, arch=(0, 8, 0), end_on=pc('D'), legato=1.0)
        s.melody(0, 8, ph([q[1], q[2], q[4], q[3]]), 53, 74, vel=90, arch=(0, 4, 2), end_on=pc('E'), legato=1.0)
        return s, 'room'

    HARM = [0, 2, 3, 5, 7, 8, 11]
    return dict(jump87=jump, trio87=trio, dance87=freestyle, beat87=rap, shore87=shore, slow87=ballad, mall87=muzak, oldies87=doowop, salsa87=salsa, show87=showroom, sax87=busker)
