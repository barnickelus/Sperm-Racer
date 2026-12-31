#!/usr/bin/env python3
"""The 1987 waltz as a whole piece (not a loop): intro, the tune, its answer, both again with more in them, a last time a tone higher, an end.
The game's own waltz (music/score.py: THEME, WALTZ, the y87 instruments), through the same sound chain as in the game.
A piece to listen to: nothing here is read by the game or copied into ac-music/.
usage: python3 -B whole87.py OUTDIR [sax|guitar]    (CHECK=1 only looks through the written notes for clashes)"""
import sys, os, subprocess, wave
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import numpy as np
import compose as C
from score import THEME, WALTZ

OUT, LEAD2 = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'sax')
SR, BPM = 44100, 90
NAMES = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B']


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


A, B = WALTZ[:16], WALTZ[16:]
FORM = [('intro', ['C', 'Am', 'Dm7', 'G7']), ('A1', A), ('B1', B), ('A2', A), ('B2', B[:-1] + ['A7']), ('A3', [up(c) for c in A]),
        ('coda', ['G', 'A7', 'D', 'G/D', 'D', 'D'])]
CH, AT, SEC = [], {}, []
for name, bars in FORM:
    AT[name] = len(CH)
    SEC += [name] * len(bars)
    CH += bars
N = len(CH)


def song(part):
    s = C.Song('whole87' + part, BPM, 3, N, 'C', C.MAJOR, seed=871)
    s.chords(CH)
    return s


def voicing(s, b, lo, hi, n=4):
    _, (root, pcs, bass, iv), _ = s.at(b)
    return [p for p in range(lo, hi + 1) if p % 12 in pcs][:n], C.bassnote(s, b, 0, 36)


def bed():
    s = song('bed')
    s.inst(0, 89, 60, 64, 60, cho=40, jit=0)      # a warm pad
    s.inst(1, 4, 80, 64, 50, cho=30, jit=6)       # an electric piano
    s.inst(2, 35, 78, 64, 30, jit=5)              # a soft fretless bass
    s.inst(3, 48, 34, 64, 70, jit=0)              # strings, far back, the last time only
    s.inst(9, 25, 42, 64, 30, jit=3)
    for bar in range(N):
        sec, b0 = SEC[bar], bar * 3
        v, b = voicing(s, b0, 55, 71)
        last = bar == N - 2
        if bar == N - 1:
            continue
        if last:                                   # the end: one chord, rolled, and left to ring
            for p in v[:3]:
                s.n(0, b0, 7.5, p, 52)
            for k, p in enumerate(v + [v[0] + 12]):
                s.n(1, b0 + k * .33, 7.0 - k * .33, p, 56 - k * 2)
            s.n(2, b0, 7.0, b, 76)
            continue
        for p in v[:3]:
            s.n(0, b0, 3.0, p, 54 if sec != 'intro' else 48)
        for k, i in enumerate((0, 2, 1, 3, 2, 1)):
            s.n(1, b0 + k * .5, 1.0, v[i % len(v)], 52 if k else 60)
        if not (sec == 'intro' and bar < 2):
            s.n(2, b0, 1.9, b, 78)
            if bar % 2:
                s.n(2, b0 + 2, .9, b + 7, 62)
        if sec == 'A3':
            for p in v[1:3]:
                s.n(3, b0, 3.0, p + 12, 46)
        if sec in ('intro', 'coda') and not (sec == 'coda' and bar < AT['coda'] + 2):
            if sec == 'intro' and bar >= 2:
                for k in range(3):
                    s.n(9, b0 + k, .2, 42, 60 * (.45, .6, .6)[k])
            continue
        for k, w in ((0, .5), (1, .7), (2, .7)):
            s.n(9, b0 + k, .2, 42, 60 * w)
        s.n(9, b0, .2, 36, 60 * .7)
        s.n(9, b0 + 2, .2, 37, 60 * .45)
        if sec in ('A2', 'B2', 'A3'):              # the second time round the hat fills in
            for k in (1.5, 2.5):
                s.n(9, b0 + k, .2, 42, 60 * .38)
        if bar + 1 < N and SEC[bar + 1] != sec:    # into the next part
            s.n(9, b0 + 2.5, .2, 37, 60 * .55)
            s.n(9, b0 + 1.5, .2, 37, 60 * .35)
    return s


def tune():
    s = song('tune')
    s.inst(0, 27, 84, 64, 60, cho=50, jit=10)                                   # a clean guitar has the tune
    s.inst(1, 65 if LEAD2 == 'sax' else 26, 66 if LEAD2 == 'sax' else 86, 64, 70, cho=0 if LEAD2 == 'sax' else 40, jit=12)   # and a saxophone answers (or a second, rounder guitar)
    s.inst(2, 11, 58, 64, 80, jit=8)                                            # a vibraphone on top, the last time
    pats = [[(0, 2), (2, 1), (3, 3), (6, 1), (7, 1), (8, 1), (9, 3)], [(1, 1), (2, 1), (3, 2), (5, 1), (6, 5)]]
    slow = [(0, 3), (3, 3), (6, 2), (8, 1), (9, 3)]

    def theme(at, tr=0, vel=80):
        for b, d, p in THEME:
            s.n(0, at * 3 + b, d * .98, p + tr, vel)

    def answer(ch, bars, lo, hi, vel):
        for i, bar in enumerate(bars):
            s.melody(ch, bar, pats[i % 2], lo, hi, vel=vel, arch=(0, 5, 1), legato=1.0)

    def under(at, lo, hi, vel):                     # a slow line under the tune, made by the rules
        for bar in range(at, at + 16, 4):
            s.melody(1, bar, slow, lo, hi, vel=vel, arch=(0, 3, 1), legato=1.0)

    a = AT
    s.n(0, a['intro'] * 3 + 10, 1, 62, 58)          # the guitar is heard before it begins: two notes up to the tune's first
    s.n(0, a['intro'] * 3 + 11, 1, 65, 62)
    theme(a['A1'])
    answer(1, [a['B1'] + k for k in (0, 4, 8, 12)], 60, 77, 76)
    theme(a['A2'])
    under(a['A2'], 55, 69, 52)
    answer(0, [a['B2'], a['B2'] + 4], 62, 79, 78)   # the answer, the two taking it in turns
    answer(1, [a['B2'] + 8, a['B2'] + 12], 60, 77, 76)
    s.key = C.pc('D')
    theme(a['A3'], 2, 84)
    for b, d, p in THEME:
        if d >= 1:
            s.n(2, a['A3'] * 3 + b, d * .9, p + 2 + 12, 50)
    under(a['A3'], 57, 71, 54)
    c = a['coda'] * 3                               # the end: the tune's first three notes once more, and up to rest
    for b, d, p, v in [(0, 1, 71, 74), (1, 1, 74, 76), (2, 1, 79, 78), (3, 2, 76, 76), (5, 1, 73, 70), (6, 3, 74, 74),
                       (9, 1, 69, 66), (10, 1, 71, 66), (11, 1, 69, 64), (12, 7, 74, 70), (12.33, 6.6, 78, 64), (12.66, 6.3, 81, 60)]:
        s.n(0, c + b, d * .98, p, v)
    s.n(1, c + 12, 6.5, 62, 50)
    e0, e1 = s.ch[0]['ev'], s.ch[1]['ev']           # where the line under the tune would rub a semitone against it, it lets go first
    for i, (b, d, p, v) in enumerate(e1):
        for b2, d2, p2, v2 in e0:
            if min(b + d, b2 + d2) - max(b, b2) > 0.4 and (p - p2) % 12 in (1, 11) and b2 - b >= 1:
                d = min(d, b2 - b - .08)
        e1[i] = (b, d, p, v)
    return s


def render(s, kind, tail=5.0):
    base = os.path.join(OUT, s.name)
    s.midi(base + '.mid', reps=1, tail=10)
    subprocess.run(['fluidsynth', '-ni', '-q', '-C', '0', '-R', '0', '-g', '0.45', '-r', str(SR), '-O', 's16', '-T', 'wav', '-F', base + '.raw.wav', C.SF, base + '.mid'],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(base + '.raw.wav') as w:
        nch, n = w.getnchannels(), w.getnframes()
        x = np.frombuffer(w.readframes(n), dtype='<i2').astype(np.float64).reshape(-1, nch).mean(axis=1) / 32768
    os.remove(base + '.raw.wav')
    L = int((N * 3 * 60 / BPM + tail + 4) * SR)
    x = np.concatenate([x, np.zeros(max(0, L - len(x)))])[:L]
    rt, wet = C.REVERB[kind]
    x = C.reverb_loop(x, SR, rt, wet)               # (the last four seconds are silence, so nothing of the reverb comes round to the start)
    return C.process(x, SR, kind, len(x), 0)


if os.environ.get('CHECK'):
    t = tune()
    ev = {ch: sorted(c['ev']) for ch, c in t.ch.items()}
    bad = []
    for ch in (1, 2):
        for b, d, p, v in ev[ch]:
            for b2, d2, p2, v2 in ev[0]:
                o = min(b + d, b2 + d2) - max(b, b2)
                if o > 0.4 and (p - p2) % 12 in (1, 11) :
                    bad.append((round(max(b, b2) / 3, 2), SEC[int(max(b, b2) // 3)], ch, p, p2, round(o, 2)))
    print('rubs of a semitone between the lines:', len(bad), bad[:12])
    for ch in (0, 1, 2):
        for b, d, p, v in ev[ch]:
            _, (root, pcs, bass, iv), _ = t.at(b)
            if d >= 2 and p % 12 not in pcs:
                print('long note off its chord', ch, round(b / 3, 2), SEC[int(b // 3)], p, sorted(pcs))
    print({ch: (len(e), min(p for _, _, p, _ in e), max(p for _, _, p, _ in e)) for ch, e in ev.items()})
    sys.exit(0)
os.makedirs(OUT, exist_ok=True)
bd, tn = render(bed(), 'bed'), render(tune(), 'tune')
i0, i1 = int(AT['A1'] * 2 * SR), int(AT['B1'] * 2 * SR)            # balanced as in the game, on the part where the guitar has the tune
rms = lambda v: float(np.sqrt(np.mean(v[i0:i1] ** 2)))
y = 0.56 * bd * (0.13 / rms(bd)) + 0.45 * tn * (0.13 / (rms(tn) * 1.0))
end = int((N * 2 + 5.5) * SR)
y = y[:end]
k = int(1.5 * SR)
y[-k:] *= np.linspace(1, 0, k) ** 2
pk = float(np.max(np.abs(y)))
y = y * min(1.0, 0.9 / pk)
name = os.path.join(OUT, 'Waltz-1987-whole-' + LEAD2)
with wave.open(name + '.wav', 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', name + '.wav', '-af', 'loudnorm=I=-17:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '160k', name + '.mp3'], check=True)
print(name + '.mp3', 'bars', N, 'seconds', round(len(y) / SR, 1), 'peak', round(pk, 3), 'parts', AT)
