"""The game's own theme, and the five years' music under everything (g_score.js); compose.py renders it.

One waltz, written by hand for this game, is played in every year by that year's instruments. It is also what Tony sings
(badly) and hums. Each year is two files of one length that run together: the bed (chords and bass, with the band where
words live scooped out) and the tune, which stops while anybody talks."""

# beat, length, note (in C, three beats to a bar)
THEME = [(0, 1, 67), (1, 1, 69), (2, 1, 67), (3, 1, 76), (4, 1, 74), (5, 1, 72), (6, 3, 69), (9, 3, 67),
         (12, 1, 67), (13, 1, 69), (14, 1, 67), (15, 1, 77), (16, 1, 76), (17, 1, 74), (18, 5, 74),
         (24, 1, 67), (25, 1, 69), (26, 1, 71), (27, 1, 72), (28, 1, 74), (29, 1, 76), (30, 3, 77), (33, 3, 74),
         (36, 2, 72), (38, 1, 71), (39, 1, 69), (40, 1, 74), (41, 1, 71), (42, 5, 72)]
WALTZ = ['C', 'C', 'F', 'C', 'C', 'Dm7', 'G7', 'G7', 'C', 'C7', 'F', 'Dm7', 'C/G', 'Dm7:1 G7:2', 'C', 'C',
         'Am', 'Am', 'Em', 'Em', 'F', 'F', 'C', 'C', 'Dm7', 'Dm7', 'Am', 'Am', 'D7', 'D7', 'G7sus4', 'G7']
WALTZ_M = ['Cm', 'Cm', 'Fm', 'Cm', 'Cm', 'Dm7b5', 'G7', 'G7', 'Cm', 'C7', 'Fm', 'Dm7b5', 'Cm/G', 'Dm7b5:1 G7:2', 'Cm', 'Cm',
           'Ab', 'Ab', 'Gm', 'Gm', 'Fm', 'Fm', 'Eb', 'Eb', 'Fm', 'Fm', 'Cm', 'Cm', 'D7', 'D7', 'G7sus4', 'G7']
MINORED = {4: 3, 9: 8}


def pieces(Song, MAJOR, MINOR, bassnote, drums):
    def voicing(s, b, lo, hi, n=3):
        _, (root, pcs, bass, iv), _ = s.at(b)
        return [p for p in range(lo, hi + 1) if p % 12 in pcs][:n], bassnote(s, b, 0, 36)

    def answer(s, ch, lo, hi, vel, bars=(16, 20, 24, 28)):
        # the second half: a line made by the rules, four bars at a time, with room to breathe
        pats = [[(0, 2), (2, 1), (3, 3), (6, 1), (7, 1), (8, 1), (9, 3)], [(1, 1), (2, 1), (3, 2), (5, 1), (6, 5)]]
        for i, bar in enumerate(bars):
            s.melody(ch, bar, pats[i % 2], lo, hi, vel=vel, arch=(0, 5, 1), legato=1.0)

    def y27(s, part, th):     # a parlour waltz: piano, plucked bass; a clarinet has the tune, a muted trumpet answers
        if part == 'bed':
            s.inst(0, 0, 74, 64, 50, jit=8)
            s.inst(1, 32, 76, 64, 30, jit=6)
            s.inst(2, 48, 40, 64, 60, jit=6)
            for bar in range(32):
                v, b = voicing(s, bar * 3, 55, 70)
                s.n(1, bar * 3, 1.4, b, 78)
                for p in v:
                    s.n(0, bar * 3 + 1, .55, p, 50)
                    s.n(0, bar * 3 + 2, .55, p, 44)
                    s.n(2, bar * 3, 2.95, p, 42)
        else:
            s.inst(0, 71, 90, 64, 60, jit=12)
            s.inst(1, 59, 70, 64, 60, jit=12)
            for b, d, p in th:
                s.n(0, b, d * .96, p, 78)
            answer(s, 1, 62, 79, 74)

    def y29(s, part, th):     # after the fall: strings and a slow piano; a cello has the tune, in the minor
        if part == 'bed':
            s.inst(0, 48, 76, 64, 70, jit=8)
            s.inst(1, 0, 64, 64, 70, jit=10)
            for bar in range(32):
                v, b = voicing(s, bar * 3, 51, 66)
                for p in v + [b + 12]:
                    s.n(0, bar * 3, 2.98, p, 50)
                if bar % 2 == 0:
                    for k, p in enumerate(v):
                        s.n(1, bar * 3 + k, 2.6, p + 12, 40)
        else:
            s.inst(0, 42, 96, 64, 70, jit=16)
            for b, d, p in th:
                s.n(0, b, d, p - 12, 82)
            answer(s, 0, 48, 66, 76)

    def y32(s, part, th):     # a guitar on a back step, and a mouth organ
        if part == 'bed':
            s.inst(0, 25, 84, 64, 50, jit=14, vj=9)
            s.inst(1, 32, 60, 64, 40, jit=8)
            for bar in range(32):
                v, b = voicing(s, bar * 3, 52, 67)
                s.n(1, bar * 3, 2.4, b, 60)
                s.n(0, bar * 3, 2.6, b + 12, 62)
                for k, i in ((1, 0), (1.5, 1), (2, 2), (2.5, 1)):
                    s.n(0, bar * 3 + k, 1.1, v[i % len(v)], 50)
        else:
            s.inst(0, 22, 84, 64, 60, jit=18)
            for b, d, p in th:
                s.n(0, b, d * .98, p, 74)
            answer(s, 0, 60, 77, 68, (18, 26))

    def y87(s, part, th):     # home: a warm pad, an electric piano, a soft fretless bass; a clean guitar, then a saxophone
        if part == 'bed':
            s.inst(0, 89, 60, 64, 60, cho=40, jit=0)
            s.inst(1, 4, 80, 64, 50, cho=30, jit=6)
            s.inst(2, 35, 78, 64, 30, jit=5)
            s.inst(9, 25, 42, 64, 30, jit=3)
            for bar in range(32):
                v, b = voicing(s, bar * 3, 55, 71, 4)
                for p in v[:3]:
                    s.n(0, bar * 3, 3.0, p, 54)
                for k, i in enumerate((0, 2, 1, 3, 2, 1)):
                    s.n(1, bar * 3 + k * .5, 1.0, v[i % len(v)], 52 if k else 60)
                s.n(2, bar * 3, 1.9, b, 78)
                if bar % 2:
                    s.n(2, bar * 3 + 2, .9, b + 7, 62)
            drums(s, 9, {42: [(0, .5), (1, .7), (2, .7)], 36: [(0, .7)], 37: [(2, .45)]}, vel=60)
        else:
            s.inst(0, 27, 84, 64, 60, cho=50, jit=10)
            s.inst(1, 65, 78, 64, 70, jit=12)
            for b, d, p in th:
                s.n(0, b, d * .98, p, 80)
            answer(s, 1, 60, 77, 76)

    def ynow(s, part, th):    # the winter of 2027: one held chord at a time, and a piano that leaves notes out
        if part == 'bed':
            s.inst(0, 95, 66, 64, 80, jit=0)
            s.inst(1, 0, 60, 64, 80, jit=12)
            s.inst(2, 42, 40, 64, 70, jit=0)
            for bar in range(0, 32, 2):
                v, b = voicing(s, bar * 3, 50, 65)
                for p in v:
                    s.n(0, bar * 3, 5.98, p, 50)
                s.n(2, bar * 3, 5.9, b + 12, 48)
                s.n(1, bar * 3 + 3, 2.8, v[-1] + 12, 36)
        else:
            s.inst(0, 0, 80, 64, 90, jit=20, vj=9)
            for i, (b, d, p) in enumerate(th):
                if i % 4 != 2:
                    s.n(0, b, d + 1.5, p, 88)
            answer(s, 0, 64, 81, 78, (18, 26))

    def one(name, bpm, minor, make, seed, part):
        def fn():
            s = Song(name + part, bpm, 3, 32, 'C', MINOR if minor else MAJOR, seed=seed)
            s.chords(WALTZ_M if minor else WALTZ)
            make(s, part, [(b, d, p - p % 12 + MINORED.get(p % 12, p % 12) if minor else p) for b, d, p in THEME])
            return s, part
        return fn
    out = {}
    for name, bpm, minor, make, seed in [('score27', 100, 0, y27, 271), ('score29', 75, 1, y29, 291), ('score32', 80, 0, y32, 321),
                                         ('score87', 90, 0, y87, 871), ('scorenow', 72, 1, ynow, 2027)]:
        for part in ('bed', 'tune'):
            out[name + part] = one(name, bpm, minor, make, seed, part)
    return out
