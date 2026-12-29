#!/usr/bin/env python3
"""Acting on the cue: how a made take is shaped before the second voice maker is led by it.

Nothing here runs in the game, and nothing made with it is in the game (see VOICES.md, "Acting on
the cue"). The second voice maker (voice2.py) says a line in the manner of the sound it follows.
So a line is led by its own take from the first maker, and the acting is put on that CUE: its tune
moved and stretched, the end of a sentence landed, a comma kept up, the throat made a little
bigger, a little gravel. What comes out of the maker is never reshaped (the steward heard that
cost: it took away the realism he liked); only silence is taken out of it, where it waits longer
than its cue did.

The cue is always a MADE voice, cut from the game's own packs or made by make-voices.py. Never a
real person's.

  the recipes (HOW)
    tony  12   "the best so far" (the steward, 29 December 2026): the tough front on the cue.
          13   12 with the voice kept up at a comma and a small beat there; the drop is kept for
               the end of a sentence (his yes of the same day, after voicescope.py showed that
               real readers keep a comma up).
    vinny B    a voice of his own: a slightly bigger throat and a little gravel ("nearest is b").
          C    B lower and drier, a beat before the next thought ("or c depending on the
               situation, like just woke up and groggy").
          F    not led at all: B's throat and gravel laid straight on the first maker's take, so
               that every bit of its timing stays.
          G    B led by a cue whose tune is a little wider (the maker gives back less than it is
               shown), its waits then cut back to the cue's and the take chosen whose beat is
               nearest: "good stuff about the original ... got lost in the others. Maybe cadence".
          H    C made G's way.
    Vinny's F, G and H start from takes of the first maker in the accent 'jersey-th' (a quick
    real th, his word: "Quick th"), which are given with --takes.

  pip install numpy soundfile praat-parselmouth onnxruntime tokenizers sherpa-onnx pillow
  python3 cue.py take --bank tony --how 13 --model <chatterbox folder> --ear <recogniser folder> --letters <wav2vec folder> \\
          --seeds 51,52,53 --out takes/ "They come out at night, they get you inside, and they suck you DRY!"
  python3 cue.py take --bank vinny --how G --takes e/ --jobs e.json ...      (e/: what make-voices.py made from e.json)

For every take it prints whether the recogniser heard the right words, where the voice sits at each
comma and stop (voicescope.marks), and how far its beat is from the cue's. `--pick` also writes the
best take of each line (right words, nearest the cue's beat and height; for 13 its commas up).
"""
import sys, json, re, argparse, pathlib, subprocess
import numpy as np

HERE = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
SR = 24000
VOICES = HERE.parent.parent / 'ac-voices'


# ------------------------------------------------------------------ the tune of a take, read and written
def tune_of(p):
    """The tune every 10 ms, in half steps over 100 Hz, and where there is voice."""
    import parselmouth
    q = parselmouth.Sound(p.astype(np.float64), SR).to_pitch_ac(time_step=.01, pitch_floor=70, pitch_ceiling=450, voicing_threshold=.5); f = q.selected_array['frequency']; t = q.xs(); n = len(p) // 240
    f = np.array([f[min(len(f) - 1, max(0, int(round((k * .01 - t[0]) / .01))))] for k in range(n)]); v = f > 0; return np.where(v, 12 * np.log2(np.where(v, f, 100) / 100), 0), v


def smooth(g, v, w=5):
    """The tune carried over what has no voice, and smoothed."""
    x = np.interp(np.arange(len(g)), np.flatnonzero(v), g[v]); k = np.hanning(w + 2)[1:-1]; k /= k.sum(); return np.convolve(np.pad(x, w // 2, 'edge'), k, 'valid')


def retuned(p, target, tone=1.0):
    """p said on the tune `target` (Hz for every 10 ms) by moving its own periods (PSOLA, in Praat). tone under 1: a slightly bigger chest and throat; over 1: a smaller."""
    import parselmouth
    from parselmouth.praat import call
    s = parselmouth.Sound(p.astype(np.float64), SR)
    if tone != 1: s = call(s, 'Change gender', 70, 450, tone, 0, 1, 1)
    man = call(s, 'To Manipulation', .01, 70, 450); t = call(man, 'Extract pitch tier'); n = call(t, 'Get number of points'); out = call('Create PitchTier', 'x', 0, s.duration)
    for k in range(1, n + 1):
        at = call(t, 'Get time from index', k); call(out, 'Add point', at, float(np.interp(at, np.arange(len(target)) * .01, target)))
    call([out, man], 'Replace pitch tier'); return call(man, 'Get resynthesis (overlap-add)').values[0].astype(np.float32)


def level(p, to=.141):
    import voice2
    e = np.sort(voice2.envelope(p)[0]); return voice2.capped(p * to / e[int(.8 * len(e))])


def tight(p, much=.55, least=.22):
    """Waits longer than `least` brought toward it (only silence is taken out)."""
    import voice2
    out, at = [], 0
    for a, b in voice2.silences(p, .12):
        if b * SR >= len(p) - 480 or a < .02: continue
        w = b - a; new = min(w, least + (w - least) * much) if w > least else w
        if new < w: m = (a + b) / 2; cut = (w - new) / 2; i, j = int((m - cut) * SR), int((m + cut) * SR); x = p[at:i].copy(); f = np.linspace(0, 1, 240); x[-240:] = x[-240:] * (1 - f) + p[j - 240:j] * f; out.append(x); at = j
    return np.concatenate(out + [p[at:]])


def look(p):
    """Low, middle and top of the voice (Hz), its range in half steps, how much it wiggles, the share over 200 Hz, and its length in seconds."""
    import parselmouth
    f = parselmouth.Sound(p.astype(np.float64), SR).to_pitch(time_step=.01, pitch_floor=75, pitch_ceiling=500).selected_array['frequency']; v = f > 0; g = 12 * np.log2(np.where(v, f, 1) / 100); d = np.abs(np.diff(g))[v[1:] & v[:-1]]; d = d[d < 3]
    q = np.percentile(f[v], [5, 50, 95]); return (*q, 12 * np.log2(q[2] / q[0]), d.sum() / (v.sum() * .01), np.mean(f[v] > 200) * 100, len(p) / SR)


# ------------------------------------------------------------------ manners put on a cue
def throat(a, tone):
    """The same take from a bigger (under 1) or smaller (over 1) throat, its tune where it was."""
    g, v = tune_of(a); return retuned(a, 100 * 2 ** (smooth(g, v, 3) / 12), tone)


def rasp(a, much):
    """Gravel: every second beat of the voice a little weaker, which is what a rough voice does (only where there is voice)."""
    g, vv = tune_of(a); x = smooth(g, vv, 3); n = len(a); at = np.arange(n) / 240; f = 100 * 2 ** (np.interp(at, np.arange(len(x)), x) / 12); w = np.interp(at, np.arange(len(vv)), vv.astype(float)); k = np.hanning(481); w = np.convolve(w, k / k.sum(), 'same')
    return (a * (1 + much * w * np.sin(np.cumsum(np.pi * f / SR)))).astype(np.float32)


def loose(p, add):
    """A beat longer before the next thought."""
    import voice2
    out, at = [], 0
    for a, b in voice2.silences(p, .12):
        if b * SR >= len(p) - 480 or a < .02: continue
        m = int((a + b) / 2 * SR); out += [p[at:m], np.zeros(int(add * SR), np.float32)]; at = m
    return np.concatenate(out + [p[at:]])


# a name called after a comma is not a new thought: no beat, no lift ("We got it made, Vin.")
TAG = set("vin vinny tony pal lady baby kid buddy mister madam ma'am sir boss friend man bro ray dot dottie sal mac grandpa pops sweetheart doll champ chief".split())


def front(a, drop, up, low, fall, punch, tone, gap, text=None, letters=None, hang=-1.0, turn=.8, beat=.16):
    """The cue with a front put up: the tune moved down by `drop` half steps and stretched about its middle (peaks by `up`, lows by `low`), the end of a thought landed (`fall` half steps over the last 0.28 s,
    unless it is a question going up), the leaned-on syllables louder against the rest (`punch`), the throat (`tone`), the waits shortened (`gap`).
    Without `text` the end of a thought is wherever the take waits 0.12 s (Tony's 12). With `text` and the letter placer the marks of the line are used (Tony's 13): the fall only at a stop, and at a comma the
    voice kept up (no lower than `hang` half steps from the middle, turning up `turn` at the very end) with a wait of at least `beat` seconds let in."""
    import voice2, voicescope as vs
    g, vv = tune_of(a); x = smooth(g, vv, 3); c = np.median(g[vv]); n = len(x); y = (c - drop) + (x - c) * np.where(x > c, up, low); beats = []
    if text is None:
        for e in [int(s0 * 100) for s0, s1 in voice2.silences(a, .12) if s0 > .15] + [n]:
            w = np.flatnonzero(vv[:min(e + 3, n)])
            if not len(w): continue
            e = w[-1] + 1; s = max(0, e - 28)
            if x[e - 1] - x[s] > 1.5: continue
            y[s:e] -= fall * np.linspace(0, 1, e - s) ** 1.5
    else:
        m, sure = vs.marks(a, text, letters)
        for k, q in enumerate(m):
            w = np.flatnonzero(vv[:min(int(round(q['t'] * 100)) + 4, n)])
            if len(w) < 8: continue
            e = w[-1] + 1; s = max(0, e - 28)
            if k == len(m) - 1 or q['mark'] in '.!?…':
                if x[e - 1] - x[s] > 1.5: continue
                y[s:e] -= fall * np.linspace(0, 1, e - s) ** 1.5
            elif q['next'] not in TAG:
                want = (c - drop) + hang; now = np.median(y[max(s, e - 8):e])
                if now < want: y[s:e] += (want - now) * np.linspace(0, 1, e - s)
                y[max(s, e - 10):e] += turn * np.linspace(0, 1, e - max(s, e - 10)); beats.append(q)
    c2 = retuned(a, 100 * 2 ** (np.clip(y, -3.5, 17) / 12), tone)
    if punch != 1:
        hop = 240; mm = len(c2) // hop; e = np.sqrt((c2[:mm * hop].reshape(mm, hop) ** 2).mean(1)) + 1e-5; d = 20 * np.log10(e); ref = np.percentile(d[e > .01], 60)
        gdb = np.clip((punch - 1) * (d - ref), -5, 3.5); kk = np.hanning(9); kk /= kk.sum(); gdb = np.convolve(np.pad(gdb, 4, 'edge'), kk, 'valid'); c2 = c2 * np.interp(np.arange(len(c2)), np.arange(mm) * hop + hop / 2, 10 ** (gdb / 20))
    c2 = c2.astype(np.float32); cuts = []
    for q in beats:   # the beat: silence let in at the quietest moment between the two words (what is already there counts)
        a0, b0 = (q['quiet'] if q['quiet'] else (q['t'] + .02, max(q['between'][1] - .01, q['t'] + .05))); i, j = int(a0 * SR), min(len(c2) - 1, int(b0 * SR)); have = (q['quiet'][1] - q['quiet'][0]) if q['quiet'] else 0.
        if j - i < 240: continue
        e = np.convolve(c2[i:j] ** 2, np.ones(240) / 240, 'same'); cuts.append((i + int(np.argmin(e)), max(0., beat - have)))
    out, at = [], 0
    for i, add in sorted(cuts):
        if add <= 0: continue
        f = 96; a1 = c2[at:i].copy(); a1[-f:] *= np.linspace(1, 0, f); out += [a1, np.zeros(int(add * SR), np.float32)]; c2[i:i + f] *= np.linspace(0, 1, f); at = i
    c2 = np.concatenate(out + [c2[at:]]) if out else c2
    return level(tight(c2, gap, .15 if text is None else max(.15, beat)))


FRONT12 = dict(drop=-.6, up=1.6, low=1.15, fall=2.5, punch=1.5, tone=1.0, gap=.6)   # (11: fall 1.5, punch 1.25, gap .75;  9 and 10 sat lower: drop 1.0 and 2.2;  8 had no front, only the tune made wider)
DRY = dict(drop=1.0, up=.8, low=1.2, fall=2.0, punch=.9, tone=.95, gap=1)             # Vinny played dry: lower, the peaks held down, the ends sagging, nothing pushed
HOW = {'tony': {'12': lambda a, text, L: front(a, **FRONT12),
                '13': lambda a, text, L: front(a, text=text, letters=L, **FRONT12)},
       'vinny': {'B': lambda a, text, L: level(rasp(throat(a, .95), .3)),
                 'C': lambda a, text, L: level(rasp(loose(front(a, **DRY), .18), .3)),
                 'F': lambda a, text, L: level(rasp(throat(a, .95), .3)),
                 'G': lambda a, text, L: level(rasp(front(a, drop=0, up=1.15, low=1.15, fall=0, punch=1, tone=.95, gap=1), .3)),
                 'H': lambda a, text, L: level(rasp(loose(front(a, **DRY), .18), .3))}}
# what the maker follows after the cue itself, shaped the same way: for Tony his barks (the front at its plainest), for Vinny five of his driest
FILL = {'tony': ['I know where you sit! I know your whole TOWEL!', 'You want a piece of him, you go through me!', 'I ain’t decided. But it’s BAD.', 'That’s what makes us dangerous.', 'I’m just sayin’. Nice towel. Be a shame.',
                 'Smart. They’re scared.', 'Two pounds of PROBLEM, Vin!', 'Then I’ll CIRCLE!'],
        'vinny': ['I never owned nothin’ that couldn’t blow away.', 'Walks right down the middle. I walk on the edge. I apologize to the edge.', 'I count things. It passes the time. The time’s fine. It’s me.',
                  'Sure. And I’m the prize at the bottom. The one kids give back.', 'They paid for this face. The economy’s broken.']}


def lead(cue, fill):
    """What the maker is given to follow: the cue, a quarter second, the cue again, a quarter second, then filler in the same manner; ten seconds in all."""
    z = np.zeros(6000, np.float32); return np.concatenate([cue, z, cue, z, fill])[:240000]


# ------------------------------------------------------------------ a take set beside its cue
def waits_like(p, text, ref, letters, least=.06):
    """The take with every wait cut back to the cue's at the same word (`ref`: voicescope.rests of the cue). Only silence is taken out, and never under `least`, so the closing of a p, t or k stays whole.
    Returns the take and the seconds taken out."""
    import voicescope as vs
    r, words, sure = vs.rests(p, text, letters); p = p.copy(); cut = 0.
    for k in reversed(range(len(r))):
        if r[k] is None: continue
        have = r[k][1] - r[k][0]; want = max(least, (ref[k][1] - ref[k][0]) if ref[k] else 0.)
        if have > want + .03:
            mid = (r[k][0] + r[k][1]) / 2; i, j = int((mid - (have - want) / 2) * SR), int((mid + (have - want) / 2) * SR); a, b = p[:i].copy(), p[j:].copy(); a[-48:] *= np.linspace(1, 0, 48); b[:48] *= np.linspace(0, 1, 48); p = np.concatenate([a, b]); cut += have - want
    return p, cut


def far(wa, wb):
    """How unlike two sayings of the same words are in their beat: the usual difference between the one's and the other's time from word to word (0: the same; 0.1: a tenth off)."""
    a, b = np.array([t if t is not None else np.nan for _, t in wa]), np.array([t if t is not None else np.nan for _, t in wb]); da, db = np.diff(a), np.diff(b); ok = (da > .03) & (db > .03); return float(np.mean(np.abs(np.log(da[ok] / db[ok])))) if ok.sum() > 2 else 9.


SAME = {'male': 'mail', 'dis': 'this', 'dat': 'that', 'dats': 'thats', 'da': 'the', 'dey': 'they', 'dere': 'there', 'fulla': 'full of', 'quartas': 'quarters', 'an': 'and', 'o': 'of'}   # (one thing said, however the ear spells it)
D_FOR_TH = ('dis', 'dat', 'dats', 'da', 'dey', 'dem', 'dere', 'de')


def words(t):
    import voice2
    w = [re.sub(r"[^a-z]", '', re.sub(r"in['’](?=[^a-z]*$)", 'ing', x)) for x in t.lower().replace('…', ' ').replace('-', ' ').split()]; w = ' '.join(SAME.get(x, x) for x in w if x).split()
    return ['vin' if x in voice2.NAME['vin'] else x for x in w]


def decoded(b):
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], input=b, capture_output=True, check=True).stdout, dtype=np.float32)


def trimmed(p):
    loud = np.flatnonzero(np.abs(p) > .01); return p[loud[0]:loud[-1]]


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument('what', choices=['take', 'cue']); ap.add_argument('--bank', required=True, choices=sorted(HOW)); ap.add_argument('--how', required=True)
    ap.add_argument('--model', help='folder of the second voice maker (voice2.py fetch)'); ap.add_argument('--ear', help='folder of the recogniser'); ap.add_argument('--letters', required=True, help='folder of the letter placer (see voicescope.py)')
    ap.add_argument('--takes', help='folder of first-maker takes to start from, in place of the pack'); ap.add_argument('--jobs', help='the job list those takes were made from (id and text)'); ap.add_argument('--seeds', default='1,2,3'); ap.add_argument('--out', required=True)
    ap.add_argument('--pick', action='store_true', help='also write the best take of each line as <n>.wav'); ap.add_argument('lines', nargs='+'); g = ap.parse_args()
    import soundfile, voice2 as v, voicescope as vs
    table = json.load(open(VOICES / 'cast-v2.json'))[g.bank]; made = {j['text']: j['id'] for j in json.load(open(g.jobs))} if g.jobs else {}; L = vs.Letters(g.letters); out = pathlib.Path(g.out); out.mkdir(parents=True, exist_ok=True); shape = HOW[g.bank][g.how]
    def first(t):   # the first maker's take of a line: from --takes where it is there, else as it is in the game
        if t in made and g.takes: return trimmed(decoded(open(pathlib.Path(g.takes) / (made[t] + '.mp3'), 'rb').read()))
        n, a, k = table[t]; return trimmed(decoded(open(VOICES / (n + '.bin'), 'rb').read()[a:a + k]))
    plain = lambda t: t.replace('’', "'")
    if g.what == 'cue' or g.how == 'F':
        for n, t in enumerate(g.lines): c = shape(first(t), plain(t), L); soundfile.write(out / ('%d-%s.wav' % (n, g.how)), c, SR); print(n, g.how, ' '.join('%s%s %+.1f w%.2f' % (x['word'], x['mark'], x['st'], x['wait']) for x in vs.marks(c, plain(t), L)[0]))
        return
    m = v.Maker(g.model, threads=2); ear = v.Ear(g.ear, 2); known = v.names(plain(t) for t in table) | {'Vin', 'Vinny', 'Tony', 'Ray'}; fill = np.concatenate([x for t in FILL[g.bank] for x in (shape(first(t), plain(t), L), np.zeros(6000, np.float32))])[:360000]
    for n, t in enumerate(g.lines):
        a = first(t); c = shape(a, plain(t), L); rc, wc, _ = vs.rests(c, plain(t), L); m.follow(lead(c, fill)); best = None
        for s in [int(x) for x in g.seeds.split(',')]:
            p = v.finished(m.sound(m.steps(v.plain(plain(t), known), seed=s, warm=.85)), None, v.LEVEL[g.bank]); heard = ' '.join(w for w, _ in ear.words(p)); ok = words(heard) == words(t); d = sum(w in D_FOR_TH for w in heard.lower().split())
            if g.bank == 'vinny' and ok: p, cut = waits_like(p, plain(t), rc, L)
            mk = vs.marks(p, plain(t), L)[0] if ok else []; off = far(vs.rests(p, plain(t), L)[1], wc) if ok else 9.; soundfile.write(out / ('%d-%s-%d.wav' % (n, g.how, s)), p, SR)
            com = [x['st'] for x in mk[:-1] if x['mark'] in ',;:—' and x['next'] not in TAG]; high = abs(12 * np.log2(look(p)[1] / look(c if g.bank == 'vinny' else a)[1]))
            score = off + .02 * high + .5 * d + (2 * max(0, -3 - min(com or [0])) if g.how == '13' else 0)
            print(json.dumps(dict(line=n, how=g.how, seed=s, ok=ok, d_for_th=d, beat_off=round(off, 3), half_steps_off=round(high, 2), marks=['%s%s %+.1f w%.2f' % (x['word'], x['mark'], x['st'], x['wait']) for x in mk], heard=heard), ensure_ascii=False), flush=True)
            if ok and (best is None or score < best[0]): best = (score, p, s)
        if g.pick and best: soundfile.write(out / ('%d.wav' % n), best[1], SR); print('line %d: seed %d' % (n, best[2]))


if __name__ == '__main__':
    main()
