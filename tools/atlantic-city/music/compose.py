#!/usr/bin/env python3
"""The game's own music: each piece written note by note from rules and a seed (no tune is copied),
rendered with FluidSynth and the FluidR3 GM bank (MIT), cut to a seamless loop, and encoded as a small mono MP3.

usage: python3 compose.py OUTDIR [piece ...]
       python3 compose.py --install OUTDIR [piece ...]    (after rendering: copies the MP3s into ac-music/ under names that carry a hash
                                               of their bytes, and prints the table for PIECES in g_music.js)
needs: numpy, fluidsynth with /usr/share/sounds/sf2/FluidR3_GM.sf2, ffmpeg with libmp3lame.
Each melody is chosen note by note: a chord tone on the strong beats, steps between, an arch to each phrase, from a seed.
The chords are the common changes of each style; no melody, arrangement or recording is taken from anywhere."""
import struct, random, subprocess, os, sys, math, wave
import numpy as np

TPB = 480
SF = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
SR = 24000
MARGIN = 0.5            # seconds kept on each side of the loop, so the game can loop it whatever the decoder's delay

NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}
QUAL = {'': [0, 4, 7], 'm': [0, 3, 7], '7': [0, 4, 7, 10], 'maj7': [0, 4, 7, 11], 'm7': [0, 3, 7, 10], '6': [0, 4, 7, 9],
        'm6': [0, 3, 7, 9], '9': [0, 4, 7, 10, 14], 'm9': [0, 3, 7, 10, 14], 'maj9': [0, 4, 7, 11, 14], 'dim': [0, 3, 6],
        'dim7': [0, 3, 6, 9], 'aug': [0, 4, 8], 'sus4': [0, 5, 7], '7b9': [0, 4, 7, 10, 13], '5': [0, 7], 'm7b5': [0, 3, 6, 10],
        'add9': [0, 4, 7, 14], 'madd9': [0, 3, 7, 14], '7sus4': [0, 5, 7, 10], '13': [0, 4, 10, 14, 21]}
MAJOR = [0, 2, 4, 5, 7, 9, 11]
MINOR = [0, 2, 3, 5, 7, 8, 10]
HARM = [0, 2, 3, 5, 7, 8, 11]
DORIAN = [0, 2, 3, 5, 7, 9, 10]


def pc(name):
    p = NOTE[name[0]]
    for a in name[1:]:
        p += 1 if a == '#' else -1 if a == 'b' else 0
    return p % 12


def chord(sym):
    """'Dm7' -> (root pc, [pcs], bass pc, intervals)"""
    bass = None
    if '/' in sym:
        sym, b = sym.split('/')
        bass = pc(b)
    i = 1
    while i < len(sym) and sym[i] in '#b':
        i += 1
    r = pc(sym[:i])
    iv = QUAL[sym[i:]]
    return r, sorted({(r + x) % 12 for x in iv}), r if bass is None else bass, iv


class Song:
    def __init__(s, name, bpm, bpb, bars, key, scale=MAJOR, seed=1):
        s.name, s.bpm, s.bpb, s.bars = name, bpm, bpb, bars
        s.key, s.scale = pc(key), scale
        s.L = bars * bpb
        s.ch = {}
        s.rng = random.Random(seed)
        s.prog = []          # (start beat, chord)

    def inst(s, ch, prog, vol=100, pan=64, rev=40, cho=0, jit=6, swing=0.0, vj=6):
        s.ch[ch] = dict(prog=prog, vol=vol, pan=pan, rev=rev, cho=cho, jit=jit, swing=swing, vj=vj, ev=[])

    def n(s, ch, b, d, p, v):
        if 0 < p < 128 and d > 0:
            s.ch[ch]['ev'].append((b, d, int(p), int(v)))

    def chords(s, bars):
        """one string per bar: 'F', 'Dm7 G7' (split evenly), or 'C7:3 F7:1' (beats given)"""
        b = 0
        for bar in bars:
            parts = bar.split()
            lens = []
            for x in parts:
                lens.append(float(x.split(':')[1]) if ':' in x else None)
            free = s.bpb - sum(l for l in lens if l)
            nfree = sum(1 for l in lens if l is None)
            t = b
            for x, l in zip(parts, lens):
                l = l if l else free / nfree
                s.prog.append((t, chord(x.split(':')[0]), l))
                t += l
            b += s.bpb
        assert abs(b - s.L) < 1e-6, (s.name, b, s.L)

    def at(s, b):
        b %= s.L
        cur = s.prog[0]
        for c in s.prog:
            if c[0] <= b + 1e-6:
                cur = c
        return cur

    # ---- the melody: chord tones on the strong beats, steps between, an arch to each phrase ----
    def melody(s, ch, start_bar, rhythm, lo, hi, vel=90, arch=(0, 7, 2), first=None, end_on=None, legato=0.92, strong_beats=None):
        rng = s.rng
        out = []
        prev = first if first is not None else (lo + hi) // 2
        total = sum(1 for _ in rhythm)
        scale_pcs = [(s.key + x) % 12 for x in s.scale]
        nbars = max(1, max(int(b // s.bpb) for b, _ in rhythm) + 1)
        for i, (bo, d) in enumerate(rhythm):
            b = start_bar * s.bpb + bo
            _, (root, pcs, bass, iv), _ = s.at(b)
            # the scale, with any note that rubs a semitone against the chord moved onto the chord's own note
            sc = {x for x in scale_pcs if x in pcs or all((x - c) % 12 not in (1, 11) for c in pcs)} | set(pcs)
            frac = bo % s.bpb
            sb = strong_beats if strong_beats is not None else ((0, 2) if s.bpb == 4 else (0,))
            strong = any(abs(frac - k) < 1e-6 for k in sb) or d >= 1.5
            ph = (bo / (nbars * s.bpb))
            tgt = (lo + hi) / 2 + arch[1] * math.sin(math.pi * min(1, ph * 1.15)) - arch[2] + rng.uniform(-1.5, 1.5)
            last = i == total - 1
            cands = []
            for p in range(lo, hi + 1):
                q = p % 12
                if strong or last:
                    if q not in pcs:
                        continue
                elif q not in sc:
                    continue
                iv_ = abs(p - prev)
                sc_ = -0.35 * abs(p - tgt)
                if strong:
                    sc_ -= 0.25 * max(0, iv_ - 2) + (1.2 if iv_ > 9 else 0)
                else:
                    sc_ -= 0.9 * max(0, iv_ - 2) + (3 if iv_ > 5 else 0)
                if p == prev:
                    sc_ -= 0.9
                if last and end_on is not None and q != (end_on % 12):
                    sc_ -= 4
                cands.append((sc_ + rng.gauss(0, 0.55), p))
            if not cands:
                cands = [(0, prev)]
            cands.sort(reverse=True)
            p = cands[0][1]
            out.append((b, d, p))
            prev = p
        for b, d, p in out:
            s.n(ch, b, d * legato, p, vel + rng.randint(-6, 6) + (6 if abs(b % 1) < 1e-6 else 0))
        return out

    def copy(s, ch, notes, shift_beats, transpose=0, vel=None, legato=0.92):
        for b, d, p in notes:
            s.n(ch, b + shift_beats, d * legato, p + transpose, (vel or 88) + s.rng.randint(-5, 5))

    # ---- the file ----
    def midi(s, path, reps=3, tail=6):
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

        tempo = round(60_000_000 / s.bpm)
        end = int((reps * s.L + tail) * TPB)
        tracks = [trk([(0, 0, b'\xff\x51\x03' + tempo.to_bytes(3, 'big')), (end, 9, b'\xff\x01\x03end')])]
        rng = random.Random(7)
        for ch, c in s.ch.items():
            ev = [(0, -5, bytes([0xB0 | ch, 0, 0])), (0, -4, bytes([0xC0 | ch, c['prog']])), (0, -3, bytes([0xB0 | ch, 7, c['vol']])),
                  (0, -3, bytes([0xB0 | ch, 10, c['pan']])), (0, -3, bytes([0xB0 | ch, 91, c['rev']])), (0, -3, bytes([0xB0 | ch, 93, c['cho']]))]
            hum = [(rng.randint(-c['jit'], c['jit']) if c['jit'] else 0, rng.randint(-c['vj'], c['vj']) if c['vj'] else 0) for _ in c['ev']]
            for r in range(reps):
                for (b, d, p, v), (jt, jv) in zip(c['ev'], hum):
                    bb = b
                    if c['swing'] and abs((b % 1) - 0.5) < 1e-6:
                        bb = math.floor(b) + 0.5 + c['swing']
                    t = int(round((bb + r * s.L) * TPB)) + jt
                    t = max(0, t)
                    te = t + max(20, int(d * TPB))
                    vv = max(1, min(127, v + jv))
                    ev.append((t, 1, bytes([0x90 | ch, p, vv])))
                    ev.append((te, 0, bytes([0x80 | ch, p, 0])))
            ev.append((end, 9, bytes([0xB0 | ch, 123, 0])))
            tracks.append(trk(ev))
        with open(path, 'wb') as f:
            f.write(b'MThd' + struct.pack('>IHHH', 6, 1, len(tracks), TPB) + b''.join(tracks))

    @property
    def secs(s):
        return s.L * 60 / s.bpm


# ---------------- the sound after the synthesizer ----------------
def fft_filter(x, sr, lo=None, hi=None, lo_w=1.0, hi_w=1.0):
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    g = np.ones_like(f)
    if lo:
        g *= 1 / np.sqrt(1 + (lo / np.maximum(f, 1)) ** (4 * lo_w))
    if hi:
        g *= 1 / np.sqrt(1 + (f / hi) ** (4 * hi_w))
    return np.fft.irfft(X * g, len(x))


def tilt(x, sr, hz, db):
    """a shelf: db above hz"""
    X = np.fft.rfft(x)
    f = np.fft.rfftfreq(len(x), 1 / sr)
    g = 10 ** (db / 20 * (1 / (1 + (hz / np.maximum(f, 1)) ** 2)))
    return np.fft.irfft(X * g, len(x))


def periodic_noise(n_loop, total, seed, color=0.0):
    r = np.random.default_rng(seed)
    w = r.standard_normal(n_loop)
    if color:
        W_ = np.fft.rfft(w)
        f = np.arange(len(W_)) + 1
        w = np.fft.irfft(W_ / f ** color, n_loop)
        w /= np.std(w)
    reps = int(math.ceil(total / n_loop)) + 1
    return np.tile(w, reps)


REVERB = dict(live=(1.1, 0.16), organ=(0.9, 0.12), piano=(0.7, 0.12), radio=(0.5, 0.10), room=(1.5, 0.30), synth=(1.6, 0.22),
              chip=(0.4, 0.06), venue=(1.0, 0.18), bed=(2.2, 0.30), tune=(1.9, 0.26))


def reverb_loop(x, sr, rt, wet, seed=3):
    """a plain reverb (decaying noise, darker as it dies), convolved round one period of the loop so the loop stays seamless"""
    n = len(x)
    ln = min(n - 1, int(rt * 1.4 * sr))
    r = np.random.default_rng(seed)
    t = np.arange(ln) / sr
    ir = r.standard_normal(ln) * np.exp(-6.9 * t / rt)
    dark = fft_filter(r.standard_normal(ln), sr, hi=2500) * np.exp(-6.9 * t / (rt * 1.3))
    ir = 0.5 * ir * np.exp(-3 * t / rt) + dark * 1.6
    pre = int(0.018 * sr)
    h = np.zeros(n)
    h[pre:pre + ln] = ir[:n - pre]
    h /= np.sqrt(np.sum(h ** 2)) + 1e-12
    y = np.fft.irfft(np.fft.rfft(x) * np.fft.rfft(h), n)
    y = fft_filter(y, sr, lo=180)
    return x + wet * y * (np.std(x) / (np.std(y) + 1e-12))


def process(x, sr, kind, n_loop, offset):
    """x: the whole render (mono). offset: where the loop's period lines up (any whole number of periods works)"""
    if kind == 'live':        # a band in the open: a little air off the top and the bottom
        x = fft_filter(x, sr, lo=60, hi=9000)
    elif kind == 'organ':     # the band organ: bright, a touch of grit
        x = fft_filter(x, sr, lo=90, hi=8000)
        x = np.tanh(x * 1.6) / 1.6
    elif kind == 'piano':     # the arcade's coin piano: a wooden box, bright and boxy
        x = fft_filter(x, sr, lo=120, hi=7000)
        x = tilt(x, sr, 1500, 2.0)
    elif kind == 'radio':     # a table radio in 1929: narrow, warm, a hiss, a crackle now and then
        x = fft_filter(x, sr, lo=260, hi=3000, lo_w=1.5, hi_w=1.5)
        x = np.tanh(x * 2.2) / 2.2
        x = x / (np.max(np.abs(x)) + 1e-9)
        n = periodic_noise(n_loop, n_loop, 11)[:n_loop]
        n = fft_filter(n, sr, lo=1500, hi=5000) * 0.018
        r = np.random.default_rng(5)
        cr = np.zeros(n_loop)
        for _ in range(int(n_loop / sr * 3)):
            i = r.integers(0, n_loop - 40)
            cr[i:i + 30] += r.standard_normal(30) * np.exp(-np.arange(30) / 6) * r.uniform(0.05, 0.25)
        x = x + n + fft_filter(cr, sr, lo=800, hi=6000)
    elif kind == 'room':      # a violin by an open window: a room around it
        x = fft_filter(x, sr, lo=150, hi=8000)
    elif kind == 'synth':     # the eighties out of a shop door
        x = fft_filter(x, sr, lo=50, hi=10000)
        x = np.tanh(x * 1.3) / 1.3
    elif kind == 'chip':
        x = fft_filter(x, sr, lo=120, hi=10000)
    elif kind == 'bed':       # under everything, talk included: the band where words live (1 to 4 kHz) is scooped out
        x = fft_filter(x, sr, lo=55, hi=6500)
        X = np.fft.rfft(x)
        f = np.maximum(np.fft.rfftfreq(len(x), 1 / sr), 1)
        x = np.fft.irfft(X * 10 ** (-9 / 20 * np.exp(-(np.log2(f / 2000) / 0.95) ** 2)), len(x))
    elif kind == 'tune':      # the tune over it, which stops for talk
        x = fft_filter(x, sr, lo=110, hi=7500)
    elif kind == 'venue':     # a band inside a club, the doors open
        x = fft_filter(x, sr, lo=45, hi=10000)
        x = np.tanh(x * 1.5) / 1.5
    return x


def render(song, kind, outdir, gain=0.45, kbps=48):
    base = os.path.join(outdir, song.name)
    song.midi(base + '.mid')
    subprocess.run(['fluidsynth', '-ni', '-q', '-C', '0', '-R', '0', '-g', str(gain), '-r', str(SR), '-O', 's16', '-T', 'wav', '-F', base + '.raw.wav', SF, base + '.mid'],
                   check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    with wave.open(base + '.raw.wav') as w:
        nch, n = w.getnchannels(), w.getnframes()
        d = np.frombuffer(w.readframes(n), dtype='<i2').astype(np.float64) / 32768
    x = d.reshape(-1, nch).mean(axis=1)
    L = song.secs
    nL = int(round(L * SR))
    assert abs(nL - L * SR) < 1e-6, (song.name, 'the loop must be a whole number of samples', L * SR)
    # the synth's own output must repeat exactly: the second time through against the third
    seam = float(np.max(np.abs(x[nL:2 * nL] - x[2 * nL:3 * nL]))) / (float(np.max(np.abs(x[nL:2 * nL]))) + 1e-9)
    P = x[nL:2 * nL].copy()
    k = 2400                                    # the first tenth of a second leans on the third time through, so the wrap is two neighbouring samples
    w = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, k))
    P[:k] = (1 - w) * x[2 * nL:2 * nL + k] + w * P[:k]
    rt, wet = REVERB[kind]
    P = reverb_loop(P, SR, rt, wet)
    P = process(P, SR, kind, nL, 0)
    m = int(round(MARGIN * SR))
    y = np.concatenate([P[-m:], P, P[:m]])
    peak = float(np.max(np.abs(y)))
    rms = float(np.sqrt(np.mean(y ** 2)))
    y = y * (0.13 / max(rms, 1e-6))           # all pieces to one loudness; the game sets each one's level
    pk = float(np.max(np.abs(y)))
    if pk > 0.97:
        y = np.tanh(y / 0.97 * 1.0) * 0.97
    with wave.open(base + '.wav', 'wb') as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((np.clip(y, -1, 1) * 32767).astype('<i2').tobytes())
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', base + '.wav', '-ac', '1', '-ar', str(SR), '-c:a', 'libmp3lame', '-b:a', f'{kbps}k',
                    '-write_xing', '0', base + '.mp3'], check=True)
    os.remove(base + '.raw.wav')
    return dict(name=song.name, loop=round(L, 4), margin=MARGIN, seam=round(seam, 5), peak=round(peak, 3), rms=round(rms, 4),
                bytes=os.path.getsize(base + '.mp3'))


# ======================================================================================
# the pieces
# ======================================================================================
def drums(s, ch, pattern, bars=None, vel=80):
    """pattern: {note: [(beat in bar, vel scale)]}"""
    for bar in range(bars or s.bars):
        for p, hits in pattern.items():
            for b, k in hits:
                s.n(ch, bar * s.bpb + b, 0.2, p, vel * k)


def comp(s, ch, bar, hits, lo, hi, vel, dur, voices=4, top=None):
    """chords on the given beats of a bar, voiced inside lo..hi"""
    for b in hits:
        _, (root, pcs, bass, iv), _ = s.at(bar * s.bpb + b)
        ps = [p for p in range(lo, hi + 1) if p % 12 in pcs]
        ps = ps[:voices] if top is None else [p for p in ps if p <= top][-voices:]
        for p in ps:
            s.n(ch, bar * s.bpb + b, dur, p, vel)


def bassnote(s, b, off=0, octave=36):
    _, (root, pcs, bass, iv), _ = s.at(b)
    p = octave + ((bass + off) % 12)
    return p


def foxtrot():
    """the Grand Pier's ballroom band, 1927: a two-beat foxtrot in F, muted trumpet, clarinet, saxes, banjo, tuba, brushes"""
    s = Song('ballroom27', 120, 4, 16, 'F', MAJOR, seed=1927)
    s.chords(['F', 'D7', 'G7', 'C7', 'F', 'D7', 'Gm7 C7', 'F C7',
              'A7', 'Dm', 'G7', 'C7', 'F', 'F7', 'Bb Bbm6', 'F/C C7'])
    s.inst(0, 59, 96, 60, 45, jit=10, swing=0.08)       # muted trumpet
    s.inst(1, 71, 92, 74, 45, jit=10, swing=0.08)       # clarinet
    s.inst(2, 65, 70, 50, 50, jit=8)                    # alto saxes, the pads
    s.inst(3, 66, 66, 80, 50, jit=8)                    # tenor
    s.inst(4, 105, 80, 84, 30, jit=6)                   # banjo
    s.inst(5, 58, 100, 64, 25, jit=6)                   # tuba
    s.inst(6, 0, 70, 44, 40, jit=6)                     # piano
    s.inst(7, 57, 78, 70, 45, jit=10, swing=0.08)       # trombone
    s.inst(9, 40, 90, 64, 35, jit=5)                    # brushes (the brush kit)
    R = [[(0, 1.5), (1.5, 0.5), (2, 1), (3, 1)], [(0, 1), (1, 0.5), (1.5, 1.5), (3, 1)], [(0, 0.5), (0.5, 0.5), (1, 1), (2, 2)],
         [(0, 3), (3, 0.5), (3.5, 0.5)], [(0.5, 1), (1.5, 0.5), (2, 1.5), (3.5, 0.5)]]
    rng = s.rng
    a = [R[0], R[1], R[2], R[3]]
    rA = [(i * 4 + b, d) for i, bar in enumerate(a) for b, d in bar]
    A = s.melody(0, 0, rA, 65, 81, vel=92, arch=(0, 6, 1), first=72, end_on=pc('G'))
    s.copy(0, [n for n in A if n[0] < 8], 16, vel=90)                           # A': the first two bars again
    rA2 = [(b, d) for b, d in [(0, 1), (1, 0.5), (1.5, 1.5), (3, 1), (4, 2), (6, 2)]]
    s.melody(0, 6, rA2, 65, 81, vel=90, arch=(0, 3, 2), end_on=pc('F'))
    rB = [(i * 4 + b, d) for i, bar in enumerate([R[4], R[1], R[4], R[3]]) for b, d in bar]
    s.melody(1, 8, rB, 67, 84, vel=86, arch=(0, 6, 0), first=76, end_on=pc('E'))   # B on the clarinet
    s.copy(0, [n for n in A if n[0] < 12], 48, vel=92)                          # A'' and a turn back to the top
    s.melody(0, 15, [(0, 1.5), (1.5, 0.5), (2, 1), (3, 1)], 64, 79, vel=88, arch=(0, 2, 0), end_on=pc('E'))
    for bar in range(16):
        b0 = bar * 4
        # tuba: root on 1, fifth on 3
        s.n(5, b0, 0.9, bassnote(s, b0, 0, 29), 96)
        s.n(5, b0 + 2, 0.9, bassnote(s, b0 + 2, 7 if s.at(b0)[1] == s.at(b0 + 2)[1] else 0, 29), 88)
        comp(s, 4, bar, [0, 1, 2, 3], 55, 67, 60, 0.3, 4)                    # banjo on every beat, harder on 2 and 4
        comp(s, 4, bar, [1, 3], 55, 67, 30, 0.3, 4)
        comp(s, 6, bar, [1, 3], 58, 70, 62, 0.45, 4)                         # piano on 2 and 4
        s.n(6, b0, 0.5, bassnote(s, b0, 0, 41), 64)
        if 8 <= bar < 12 or bar >= 12:                                       # saxes hold the harmony under the clarinet and the last A
            _, (root, pcs, bass, iv), _ = s.at(b0)
            vs = [p for p in range(58, 72) if p % 12 in pcs][:3]
            for i, p in enumerate(vs):
                s.n(2 if i < 2 else 3, b0, 3.8, p, 58)
        if bar % 4 == 3:                                                      # trombone answers at each phrase end
            _, (root, pcs, bass, iv), _ = s.at(b0 + 2)
            ps = sorted(p for p in range(46, 60) if p % 12 in pcs)
            for k, p in enumerate(ps[-3:][::-1 if bar % 8 == 3 else 1]):
                s.n(7, b0 + 2 + k * 0.5, 0.45 if k < 2 else 1, p, 78)
    drums(s, 9, {39: [(1, 1), (3, 1)], 40: [(0, 0.55), (0.5, 0.35), (1.5, 0.35), (2, 0.55), (2.5, 0.35), (3.5, 0.35)], 36: [(0, 0.55), (2, 0.45)]}, vel=78)
    return s, 'live'


def waltz():
    """the carousel's band organ: a waltz in C at 160, pipes, bells, a bass drum and a cymbal"""
    s = Song('carousel27', 160, 3, 32, 'C', MAJOR, seed=301)
    prog = ['C', 'C', 'G7', 'G7', 'G7', 'G7', 'C', 'C', 'C', 'C7', 'F', 'F', 'D7', 'D7', 'G', 'G7',
            'Am', 'Am', 'E7', 'E7', 'Am', 'A7', 'Dm', 'Dm', 'F', 'Fm', 'C', 'A7', 'D7', 'G7', 'C', 'G7']
    s.chords(prog)
    s.inst(0, 82, 98, 64, 30, jit=0, vj=3)       # calliope: the pipes
    s.inst(1, 72, 70, 64, 30, jit=0, vj=3)       # piccolo, an octave over
    s.inst(2, 9, 70, 64, 30, jit=0, vj=3)        # glockenspiel: the bells
    s.inst(3, 20, 74, 64, 25, jit=0, vj=3)       # reed organ: the oom-pah-pah
    s.inst(4, 58, 92, 64, 20, jit=0, vj=3)       # tuba pipes in the bass
    s.inst(9, 0, 82, 64, 25, jit=0, vj=3)
    W = [[(0, 2), (2, 1)], [(0, 1), (1, 1), (2, 1)], [(0, 3)], [(0, 1.5), (1.5, 0.5), (2, 1)], [(0, 1), (1, 2)]]
    phrase = lambda pat: [(i * 3 + b, d) for i, bar in enumerate(pat) for b, d in bar]
    A = s.melody(0, 0, phrase([W[0], W[1], W[0], W[2], W[3], W[1], W[0], W[2]]), 67, 84, vel=96, arch=(0, 6, 0), first=76, end_on=pc('C'))
    B = s.melody(0, 8, phrase([W[1], W[0], W[3], W[2], W[1], W[4], W[1], W[2]]), 67, 86, vel=96, arch=(0, 7, 0), end_on=pc('D'))
    C = s.melody(0, 16, phrase([W[3], W[1], W[0], W[2], W[3], W[1], W[0], W[2]]), 64, 81, vel=94, arch=(0, 5, 1), first=72, end_on=pc('A'))
    D = s.melody(0, 24, phrase([W[0], W[1], W[0], W[2], W[1], W[1], W[0], W[4]]), 65, 84, vel=96, arch=(0, 6, 0), end_on=pc('B'))
    for ph in (A, B, C, D):
        for b, d, p in ph:
            s.n(1, b, d * 0.9, p + 12, 62)
            if (b % 3) == 0:
                s.n(2, b, 0.6, p + 12, 72)
    for bar in range(32):
        b0 = bar * 3
        s.n(4, b0, 0.9, bassnote(s, b0, 0 if bar % 2 == 0 else 7, 36), 96)
        comp(s, 3, bar, [1, 2], 55, 67, 64, 0.45, 3)
        s.n(9, b0, 0.2, 35, 90 if bar % 2 == 0 else 70)
        if bar % 8 == 0:
            s.n(9, b0, 0.2, 49, 70)
        if bar % 8 == 7:
            for k in range(6):
                s.n(9, b0 + 1 + k * 0.33, 0.1, 38, 40 + k * 6)
    return s, 'organ'


def march():
    """the Hippodrome's circus band: a march in B-flat, cornets, trombones, a tuba, snare and bass drum"""
    s = Song('hipp27', 120, 2, 32, 'Bb', MAJOR, seed=1250)
    s.chords(['Bb', 'Bb', 'F7', 'F7', 'F7', 'F7', 'Bb', 'Bb', 'Bb', 'D7', 'Gm', 'Gm', 'C7', 'C7', 'F', 'F7',
              'Eb', 'Eb', 'Bb', 'Bb', 'C7', 'C7', 'F', 'F7', 'Eb', 'Edim7', 'Bb/F', 'G7', 'Cm7', 'F7', 'Bb', 'F7'])
    s.inst(0, 56, 100, 56, 40, jit=8)    # cornets / trumpets
    s.inst(1, 57, 86, 76, 40, jit=8)     # trombones
    s.inst(2, 58, 100, 64, 30, jit=6)    # tuba
    s.inst(3, 60, 72, 50, 40, jit=8)     # horns: the after-beats
    s.inst(4, 71, 70, 84, 40, jit=8)     # clarinets above
    s.inst(9, 48, 90, 64, 30, jit=4)     # the orchestra kit
    M = [[(0, 1), (1, 0.5), (1.5, 0.5)], [(0, 0.5), (0.5, 0.5), (1, 1)], [(0, 0.75), (0.75, 0.25), (1, 1)], [(0, 2)], [(0, 0.5), (0.5, 0.5), (1, 0.5), (1.5, 0.5)]]
    ph = lambda pat, b: [(i * 2 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    A = s.melody(0, 0, ph([M[2], M[0], M[1], M[3], M[2], M[0], M[4], M[3]], 0), 65, 82, vel=100, arch=(0, 6, 0), first=70, end_on=pc('C'))
    s.copy(0, [n for n in A if n[0] < 8], 16, vel=98)
    s.melody(0, 12, ph([M[1], M[4], M[2], M[3]], 0), 65, 82, vel=98, arch=(0, 4, 1), end_on=pc('F'))
    T = s.melody(0, 16, ph([M[3], M[0], M[2], M[3], M[4], M[0], M[1], M[3]], 0), 63, 80, vel=96, arch=(0, 5, 0), first=67, end_on=pc('A'))
    s.melody(0, 24, ph([M[2], M[0], M[1], M[3], M[2], M[4], M[3], M[0]], 0), 65, 82, vel=100, arch=(0, 6, 0), end_on=pc('A'))
    for b, d, p in T:                         # the trio's tune doubled low on the trombones
        s.n(1, b, d * 0.9, p - 12, 84)
    for bar in range(32):
        b0 = bar * 2
        s.n(2, b0, 0.8, bassnote(s, b0, 0 if bar % 2 == 0 else 7, 34), 100)
        comp(s, 3, bar, [0.5, 1.5], 58, 70, 66, 0.3, 3)
        if bar < 16 and bar % 4 == 3:
            _, (root, pcs, bass, iv), _ = s.at(b0)
            ps = sorted(p for p in range(48, 62) if p % 12 in pcs)
            for k, p in enumerate(ps[:4]):
                s.n(1, b0 + k * 0.5, 0.45, p, 86)
        if bar >= 16:
            _, (root, pcs, bass, iv), _ = s.at(b0)
            for k in range(4):
                p = [x for x in range(74, 90) if x % 12 in pcs][k % 3]
                s.n(4, b0 + k * 0.5, 0.4, p, 60)
    drums(s, 9, {36: [(0, 1)], 38: [(0.5, 0.6), (1, 0.5), (1.5, 0.7), (1.75, 0.45)], 49: []}, vel=84)
    for bar in range(0, 32, 4):
        s.n(9, bar * 2, 0.2, 57, 64)
    for bar in (7, 15, 23, 31):
        for k in range(8):
            s.n(9, bar * 2 + k * 0.25, 0.1, 38, 50 + k * 6)
    return s, 'live'


def rag():
    """the penny arcade's coin piano: a rag in G, two hands, a little woodblock and drum inside the case"""
    s = Song('arcade27', 100, 4, 16, 'G', MAJOR, seed=1899)
    s.chords(['G', 'G', 'D7', 'G', 'E7', 'Am', 'D7', 'G D7', 'C', 'C#dim7', 'G/D', 'E7', 'A7', 'D7', 'G E7', 'A7 D7'])
    s.inst(0, 3, 100, 64, 30, jit=0, vj=4)      # honky-tonk piano, right hand
    s.inst(1, 3, 94, 64, 30, jit=0, vj=4)       # left hand
    s.inst(2, 13, 52, 64, 30, jit=0, vj=4)      # xylophone, now and then
    s.inst(9, 0, 60, 64, 20, jit=0, vj=4)
    G = [[(0, 0.25), (0.25, 0.5), (0.75, 0.25), (1, 0.5), (1.5, 0.5), (2, 0.25), (2.25, 0.5), (2.75, 0.5), (3.25, 0.75)],
         [(0, 0.75), (0.75, 0.75), (1.5, 0.5), (2, 0.5), (2.5, 0.5), (3, 1)],
         [(0, 0.5), (0.5, 0.25), (0.75, 0.25), (1, 0.5), (1.5, 0.25), (1.75, 0.75), (2.5, 0.5), (3, 0.5), (3.5, 0.5)],
         [(0, 1.5), (1.5, 0.5), (2, 2)],
         [(0, 0.25), (0.25, 0.25), (0.5, 0.25), (0.75, 0.75), (1.5, 0.5), (2, 0.75), (2.75, 0.75), (3.5, 0.5)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    A = s.melody(0, 0, ph([G[0], G[1], G[2], G[3]]), 67, 86, vel=92, arch=(0, 6, 0), first=74, end_on=pc('G'), legato=0.85)
    s.melody(0, 4, ph([G[4], G[2], G[0], G[3]]), 67, 86, vel=92, arch=(0, 5, 1), end_on=pc('D'), legato=0.85)
    B = s.melody(0, 8, ph([G[1], G[2], G[1], G[4]]), 69, 88, vel=90, arch=(0, 6, 0), first=76, end_on=pc('G#'), legato=0.85)
    s.melody(0, 12, ph([G[0], G[2], G[4], G[3]]), 67, 86, vel=92, arch=(0, 4, 0), end_on=pc('F#'), legato=0.85)
    # the right hand fills a third or a sixth under the tune on the long notes
    for (b, d, p) in list((x[0], x[1], x[2]) for x in s.ch[0]['ev']):
        if d >= 0.6:
            _, (root, pcs, bass, iv), _ = s.at(b)
            under = [q for q in range(p - 9, p - 2) if q % 12 in pcs]
            if under:
                s.n(0, b, d, under[-1], 70)
    for b, d, p in A + B:
        if (b % 4) in (0, 2):
            s.n(2, b, 0.3, p + 12, 60)
    for bar in range(16):
        b0 = bar * 4
        for k in range(4):
            b = b0 + k
            if k % 2 == 0:
                bp = bassnote(s, b, 0 if k == 0 else 7, 31)
                s.n(1, b, 0.45, bp, 92)
                s.n(1, b, 0.45, bp + 12, 80)
            else:
                comp(s, 1, bar, [k], 52, 64, 70, 0.4, 3)
        s.n(9, b0, 0.1, 35, 70)
        s.n(9, b0 + 2, 0.1, 35, 60)
        for k in (1, 3):
            s.n(9, b0 + k, 0.1, 76, 56)
        s.n(9, b0 + 3.5, 0.1, 77, 42)
    return s, 'piano'


def ballad():
    """1929: a sweet slow number on a lunch counter's radio, strings, piano and a violin, in E-flat"""
    s = Song('radio29', 75, 4, 8, 'Eb', MAJOR, seed=1029)
    s.chords(['Eb', 'Cm7', 'Fm7 Bb7', 'Eb Ebdim7', 'Ab Abm6', 'Eb/Bb C7', 'Fm7 Bb7', 'Eb Bb7'])
    s.inst(0, 40, 96, 64, 60, jit=10)     # violin
    s.inst(1, 48, 64, 64, 60, jit=6)      # strings
    s.inst(2, 0, 76, 64, 50, jit=8)       # piano
    s.inst(3, 32, 80, 64, 30, jit=6)      # bass
    P = [[(0, 2), (2, 1), (3, 1)], [(0, 3), (3, 1)], [(0, 1), (1, 1), (2, 2)], [(0, 4)], [(0.5, 1.5), (2, 2)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    s.melody(0, 0, ph([P[0], P[1], P[2], P[3]]), 65, 82, vel=88, arch=(0, 6, 0), first=74, end_on=pc('G'), legato=1.0)
    s.melody(0, 4, ph([P[4], P[0], P[2], P[3]]), 65, 84, vel=88, arch=(0, 6, 1), end_on=pc('D'), legato=1.0)
    for bar in range(8):
        b0 = bar * 4
        for half in (0, 2):
            _, (root, pcs, bass, iv), _ = s.at(b0 + half)
            vs = [p for p in range(55, 70) if p % 12 in pcs][:4]
            for p in vs:
                s.n(1, b0 + half, 1.95, p, 54)
            s.n(3, b0 + half, 1.8, bassnote(s, b0 + half, 0, 36), 80)
            arp = [p for p in range(60, 80) if p % 12 in pcs][:4]
            for k in range(4):
                s.n(2, b0 + half + k * 0.5, 0.6, arp[[0, 1, 2, 1][k] % len(arp)], 56)
    return s, 'radio'


def violin():
    """1929: someone practising a sad air at an open window, D minor, alone"""
    s = Song('violin29', 75, 3, 12, 'D', HARM, seed=2910)
    s.chords(['Dm', 'Dm', 'Gm', 'A7', 'Dm', 'Bb', 'Gm6', 'A7', 'F', 'Gm', 'Dm/A', 'A7'])
    s.inst(0, 40, 100, 64, 80, jit=14)
    s.inst(1, 42, 60, 64, 80, jit=10)     # a cello under, only on the downbeats
    V = [[(0, 2), (2, 1)], [(0, 1), (1, 0.5), (1.5, 0.5), (2, 1)], [(0, 3)], [(0, 1.5), (1.5, 0.5), (2, 0.5), (2.5, 0.5)], [(0, 1), (1, 2)]]
    ph = lambda pat: [(i * 3 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    s.melody(0, 0, ph([V[0], V[1], V[3], V[2]]), 62, 81, vel=90, arch=(0, 7, 0), first=69, end_on=pc('E'), legato=1.0)
    s.melody(0, 4, ph([V[4], V[3], V[1], V[2]]), 64, 84, vel=92, arch=(0, 8, 0), end_on=pc('C#'), legato=1.0)
    s.melody(0, 8, ph([V[1], V[0], V[3], V[2]]), 62, 81, vel=88, arch=(0, 5, 1), end_on=pc('E'), legato=1.0)
    for bar in range(12):
        if bar % 2 == 0 or bar in (3, 7, 11):
            s.n(1, bar * 3, 2.7, bassnote(s, bar * 3, 0, 38), 62)
    return s, 'room'


def lounge():
    """1987: the casino's lounge, an alto sax over electric piano, a fretless bass and a soft kit, in D-flat"""
    s = Song('lounge87', 96, 4, 12, 'Db', MAJOR, seed=1989)
    s.chords(['Dbmaj9', 'Bbm9', 'Ebm9', 'Ab13', 'Dbmaj9', 'Gbmaj7', 'Fm7', 'Bbm9', 'Ebm9', 'Ab13', 'Dbmaj9 Bbm7', 'Ebm7 Ab7sus4'])
    s.inst(0, 65, 96, 70, 60, jit=10, swing=0.06)    # alto sax
    s.inst(1, 4, 80, 54, 50, jit=6)                  # electric piano
    s.inst(2, 35, 92, 64, 30, jit=6)                 # fretless bass
    s.inst(9, 32, 70, 64, 40, jit=4)                 # the jazz kit
    L_ = [[(0, 1.5), (1.5, 2.5)], [(0.5, 0.5), (1, 1), (2, 0.5), (2.5, 1.5)], [(0, 0.75), (0.75, 0.25), (1, 2), (3, 1)], [(1, 3)],
          [(0, 0.5), (0.5, 0.5), (1, 0.5), (1.5, 1), (2.5, 0.5), (3, 1)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    s.melody(0, 0, ph([L_[0], L_[1], L_[2], L_[3]]), 63, 80, vel=86, arch=(0, 6, 0), first=72, end_on=pc('C'), legato=1.0)
    s.melody(0, 4, ph([L_[4], L_[1], L_[0], L_[3]]), 63, 82, vel=88, arch=(0, 6, 0), end_on=pc('Db'), legato=1.0)
    s.melody(0, 8, ph([L_[2], L_[4], L_[1], L_[3]]), 63, 80, vel=84, arch=(0, 4, 1), end_on=pc('Eb'), legato=1.0)
    for bar in range(12):
        b0 = bar * 4
        for b in (0, 1.5) if bar % 2 == 0 else (0.5, 2.5):
            _, (root, pcs, bass, iv), _ = s.at(b0 + b)
            vs = [p for p in range(56, 72) if p % 12 in pcs and p % 12 != root % 12][:4]
            for p in vs:
                s.n(1, b0 + b, 1.2, p, 58)
        for b, k in ((0, 0), (1, 7), (2, 0), (3, 12 if bar % 2 else 10)):
            _, (root, pcs, bass, iv), _ = s.at(b0 + b)
            s.n(2, b0 + b, 0.9, 34 + ((bass - 34) % 12) + (k if k != 12 else 12), 84)
    drums(s, 9, {51: [(0, 0.8), (1, 0.7), (1.5, 0.45), (2, 0.8), (3, 0.7), (3.5, 0.45)], 37: [(3, 0.7)], 36: [(0, 0.5), (2.5, 0.35)], 44: [(1, 0.5), (3, 0.5)]}, vel=70)
    s.ch[9]['swing'] = 0.12
    return s, 'live'


def chip():
    """the video arcade: a quick tune in A minor on square waves, an arpeggio, a bass, a little drum machine"""
    s = Song('arcade87', 150, 4, 16, 'A', MINOR, seed=8901)
    s.chords(['Am', 'F', 'C', 'G', 'Am', 'F', 'Dm', 'E', 'F', 'G', 'Em', 'Am', 'Dm', 'G', 'E', 'E7'])
    s.inst(0, 80, 92, 64, 10, jit=0, vj=0)     # square lead
    s.inst(1, 80, 60, 40, 10, jit=0, vj=0)     # square arpeggio
    s.inst(2, 38, 92, 64, 5, jit=0, vj=0)      # synth bass
    s.inst(9, 24, 76, 64, 10, jit=0, vj=0)     # electronic kit
    C = [[(0, 0.5), (0.5, 0.5), (1, 0.5), (1.5, 0.5), (2, 1), (3, 0.5), (3.5, 0.5)], [(0, 1), (1, 0.5), (1.5, 0.5), (2, 0.5), (2.5, 1.5)],
         [(0, 0.25), (0.25, 0.25), (0.5, 0.5), (1, 1), (2, 0.5), (2.5, 0.5), (3, 1)], [(0, 1.5), (1.5, 0.5), (2, 2)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    A = s.melody(0, 0, ph([C[0], C[1], C[0], C[3]]), 69, 88, vel=92, arch=(0, 6, 0), first=76, end_on=pc('B'), legato=0.8)
    s.copy(0, [n for n in A if n[0] < 8], 16, vel=92, legato=0.8)
    s.melody(0, 6, ph([C[2], C[3]]), 69, 88, vel=92, arch=(0, 3, 1), end_on=pc('G#'), legato=0.8)
    s.melody(0, 8, ph([C[1], C[2], C[1], C[3], C[0], C[2], C[1], C[3]]), 69, 91, vel=92, arch=(0, 7, 0), end_on=pc('B'), legato=0.8)
    for bar in range(16):
        b0 = bar * 4
        _, (root, pcs, bass, iv), _ = s.at(b0)
        arp = [p for p in range(57, 82) if p % 12 in pcs]
        for k in range(16):
            s.n(1, b0 + k * 0.25, 0.2, arp[(k if bar % 2 == 0 else 15 - k) % len(arp)], 60)
        for k in range(8):
            s.n(2, b0 + k * 0.5, 0.4, 33 + ((bass - 33) % 12) + (12 if k % 2 else 0), 90)
    drums(s, 9, {36: [(0, 1), (1.5, 0.7), (2, 1)], 40: [(1, 0.9), (3, 0.9)], 42: [(x * 0.5, 0.5) for x in range(8)]}, vel=80)
    return s, 'chip'


def synthpop():
    """1987: the record shop's door, a synth-pop number in E minor: octave bass, gated drums, brass stabs, a bright lead"""
    s = Song('records87', 125, 4, 16, 'E', MINOR, seed=8925)
    s.chords(['Em', 'C', 'G', 'D', 'Em', 'C', 'G', 'D', 'Am', 'C', 'G', 'D', 'Am', 'C', 'Bm', 'D'])
    s.inst(0, 81, 86, 64, 50, jit=0, vj=3)     # saw lead
    s.inst(1, 62, 74, 50, 50, jit=0, vj=3)     # synth brass
    s.inst(2, 39, 96, 64, 10, jit=0, vj=3)     # synth bass 2
    s.inst(3, 89, 60, 78, 70, jit=0, vj=3)     # warm pad
    s.inst(9, 25, 92, 64, 90, jit=0, vj=3)     # the TR-808 kit, the snare in a big room
    P = [[(0, 0.5), (0.5, 0.5), (1, 1.5), (2.5, 1.5)], [(0, 1), (1.5, 0.5), (2, 2)], [(0.5, 0.5), (1, 0.5), (1.5, 1), (2.5, 1.5)],
         [(0, 1.5), (1.5, 0.5), (2, 1), (3, 1)], [(0, 4)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    A = s.melody(0, 0, ph([P[0], P[1], P[2], P[4]]), 64, 81, vel=88, arch=(0, 5, 0), first=71, end_on=pc('F#'), legato=0.95)
    s.copy(0, A, 16, vel=88, legato=0.95)
    s.melody(0, 8, ph([P[3], P[2], P[0], P[4], P[3], P[2], P[1], P[4]]), 66, 84, vel=90, arch=(0, 6, 0), end_on=pc('A'), legato=0.95)
    for bar in range(16):
        b0 = bar * 4
        _, (root, pcs, bass, iv), _ = s.at(b0)
        for k in range(8):
            s.n(2, b0 + k * 0.5, 0.4, 28 + ((bass - 28) % 12) + (12 if k % 2 else 0), 92)
        vs = [p for p in range(55, 70) if p % 12 in pcs][:3]
        for p in vs:
            s.n(3, b0, 3.9, p, 50)
        for b in (1.5, 3.5) if bar % 2 == 0 else (0.5, 2.5):
            for p in [q for q in range(62, 76) if q % 12 in pcs][:3]:
                s.n(1, b0 + b, 0.3, p, 76)
    drums(s, 9, {36: [(0, 1), (2, 0.9), (2.5, 0.6)], 38: [(1, 1), (3, 1)], 42: [(x * 0.5, 0.45 + 0.2 * (x % 2)) for x in range(8)], 39: [(3, 0.5)]}, vel=88)
    return s, 'synth'


def rock():
    """today: a band in the club on the boards, power chords, bass, a big kit, a lead guitar in D"""
    s = Song('venue', 128, 4, 16, 'D', MAJOR, seed=2025)
    s.chords(['D5', 'D5', 'A5', 'A5', 'B5', 'G5', 'D5', 'A5', 'G5', 'A5', 'B5', 'B5', 'G5', 'A5', 'D5', 'A5'])
    s.inst(0, 29, 94, 44, 30, jit=4)     # overdriven rhythm
    s.inst(1, 30, 86, 84, 40, jit=6)     # distortion lead
    s.inst(2, 33, 98, 64, 10, jit=4)     # bass
    s.inst(9, 16, 96, 64, 40, jit=3)     # the power kit
    for bar in range(16):
        b0 = bar * 4
        _, (root, pcs, bass, iv), _ = s.at(b0)
        r = 40 + ((root - 40) % 12)
        for k in range(8):
            for p in (r, r + 7, r + 12):
                s.n(0, b0 + k * 0.5, 0.42 if k % 2 == 0 or bar % 4 == 3 else 0.25, p, 86 if k % 2 == 0 else 70)
            s.n(2, b0 + k * 0.5, 0.42, 28 + ((root - 28) % 12), 94)
        if bar % 4 == 3:
            s.n(9, b0 + 3.5, 0.2, 49, 70)
        if bar % 4 == 0:
            s.n(9, b0, 0.2, 49, 96)
    # the lead's own scale: D major with the blue third, chord tones are the fifths' roots and fifths
    s.scale = MAJOR
    P = [[(0, 0.5), (0.5, 0.5), (1, 1), (2, 0.5), (2.5, 1.5)], [(0, 1.5), (1.5, 0.5), (2, 1), (3, 1)], [(0, 4)], [(0.5, 0.5), (1, 0.5), (1.5, 1), (2.5, 1.5)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    s.melody(1, 8, ph([P[0], P[1], P[3], P[2], P[0], P[3], P[1], P[2]]), 62, 81, vel=94, arch=(0, 7, 0), first=69, end_on=pc('A'), legato=1.0)
    drums(s, 9, {36: [(0, 1), (1.5, 0.7), (2, 0.9)], 38: [(1, 1), (3, 1)], 42: [(x * 0.5, 0.55 + 0.15 * (x % 2 == 0)) for x in range(8)]}, vel=96)
    return s, 'venue'


def pop():
    """today: the karaoke bar's backing track between singers, piano, bass, a light kit, and the guide tune on 'oohs'"""
    s = Song('popnow', 96, 4, 12, 'G', MAJOR, seed=2026)
    s.chords(['G', 'D/F#', 'Em', 'C', 'G', 'D', 'C', 'C', 'Em', 'D', 'C', 'D'])
    s.inst(0, 53, 90, 64, 60, jit=4)     # voice "oohs": the guide tune
    s.inst(1, 0, 84, 54, 40, jit=4)      # piano
    s.inst(2, 34, 92, 64, 10, jit=3)     # picked bass
    s.inst(3, 89, 56, 80, 60, jit=0)     # pad
    s.inst(9, 0, 84, 64, 40, jit=3)
    P = [[(0, 0.5), (0.5, 0.5), (1, 0.5), (1.5, 1.5), (3, 1)], [(0.5, 0.5), (1, 1), (2, 0.5), (2.5, 1.5)], [(0, 2), (2, 2)], [(0, 1), (1, 0.5), (1.5, 0.5), (2, 2)], [(0, 4)]]
    ph = lambda pat: [(i * 4 + x, d) for i, bar in enumerate(pat) for x, d in bar]
    A = s.melody(0, 0, ph([P[0], P[1], P[0], P[2]]), 62, 79, vel=86, arch=(0, 5, 0), first=71, end_on=pc('E'), legato=0.95)
    s.copy(0, [n for n in A if n[0] < 8], 16, vel=86, legato=0.95)
    s.melody(0, 6, ph([P[3], P[4]]), 62, 79, vel=86, arch=(0, 2, 0), end_on=pc('G'), legato=0.95)
    s.melody(0, 8, ph([P[1], P[3], P[1], P[4]]), 64, 81, vel=88, arch=(0, 6, 0), end_on=pc('F#'), legato=0.95)
    for bar in range(12):
        b0 = bar * 4
        _, (root, pcs, bass, iv), _ = s.at(b0)
        for k in range(4):
            vs = [p for p in range(55, 72) if p % 12 in pcs][:4]
            for p in vs:
                s.n(1, b0 + k, 0.8, p, 60 if k % 2 else 68)
        for b in (0, 1.5, 2, 3.5):
            s.n(2, b0 + b, 0.45, 31 + ((bass - 31) % 12), 88)
        for p in [q for q in range(60, 74) if q % 12 in pcs][:3]:
            s.n(3, b0, 3.9, p, 46)
    drums(s, 9, {36: [(0, 1), (1.5, 0.6), (2, 0.9)], 38: [(1, 0.9), (3, 0.9)], 42: [(x * 0.5, 0.5) for x in range(8)]}, vel=78)
    return s, 'live'


PIECES = dict(ballroom27=foxtrot, carousel27=waltz, hipp27=march, arcade27=rag, radio29=ballad, violin29=violin,
              lounge87=lounge, arcade87=chip, records87=synthpop, venue=rock, popnow=pop)
import score    # the theme, and the five years' music under everything
PIECES.update(score.pieces(Song, MAJOR, MINOR, bassnote, drums))
import eighties  # 1987, place by place
PIECES.update(eighties.pieces(Song, MAJOR, MINOR, DORIAN, pc, bassnote, drums, comp))

def install(out, only=None):
    import hashlib, shutil, json
    dst = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', 'ac-music')
    os.makedirs(dst, exist_ok=True)
    tab = {}
    for nm, fn in PIECES.items():
        if only and nm not in only:
            continue
        s, _ = fn()
        src = os.path.join(out, nm + '.mp3')
        h = hashlib.sha256(open(src, 'rb').read()).hexdigest()[:8]
        f = f'{nm}-{h}.mp3'
        shutil.copy(src, os.path.join(dst, f))
        tab[nm] = dict(f=f, L=round(s.secs, 4), bpm=s.bpm, beats=s.L)
    print(json.dumps(tab, separators=(',', ':')))


if __name__ == '__main__':
    if sys.argv[1] == '--install':
        install(sys.argv[2], sys.argv[3:])
        sys.exit(0)
    out = sys.argv[1]
    names = sys.argv[2:] or list(PIECES)
    for nm in names:
        s, kind = PIECES[nm]()
        print(render(s, kind, out, kbps={'bed': 32, 'tune': 40}.get(kind, 48)))
