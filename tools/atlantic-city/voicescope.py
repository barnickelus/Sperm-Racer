#!/usr/bin/env python3
"""A way to SEE a voice: its beat, its tune and its accent, measured from a recording.

Nothing here runs in the game, and nothing here makes a sound. It is a measuring tool for the desk
(the steward asked on 29 December 2026 for something "to help with modulation, cadence, rhythm, and
get the accent right", or "a different way to visualize it"). It reads a recording (a real person's,
for measurement only, or one of the game's made voices) and writes down

  the beat     where each syllable falls, how long the waits are, how even or uneven neighbouring
               syllables are, how far the last syllable before a wait is drawn out
  the tune     how high each syllable is said (in half steps from the speaker's own middle), how
               big the steps between syllables are, where a thought ends (a fall) and where a
               comma is left hanging, how much louder the leaned-on syllables are
  the accent   where the mouth is for the vowels that tell one town from another: the tight a of
               "ask" and "bags" against the open a of "snack", the "aw" of "call" and "small"
               against the "ah" of "Bob", and whether the r of "store" and "brother" is sounded

and draws three pictures: a SCORE (a line of talk written like sheet music, several voices under
one another on one clock), a MOUTH MAP (the vowels where the tongue puts them) and STRIPS (each
number of a made voice set against the spread of real people).

The accent part needs everybody to say the same words. It uses the paragraph of the Speech Accent
Archive (George Mason University; Steven H. Weinberger and Matthew C. Kelley; accent.gmu.edu),
whose recordings and transcriptions are under CC BY-NC-SA 4.0. They are measured, never kept in
the game, and no sound of theirs is used.

The tools: Praat (Boersma and Weenink) through parselmouth for pitch, loudness and the mouth's
resonances; wav2vec 2.0 (Baevski and others, Facebook AI; Apache 2.0; the ONNX export
'Xenova/wav2vec2-base-960h' from huggingface.co) to find which letter is said when.

  pip install numpy praat-parselmouth pillow onnxruntime
  python3 voicescope.py measure --letters <wav2vec folder> --text stella --out numbers.json  name=whole.mp3  name=s1.wav,s2.wav,...
  python3 voicescope.py score   --out score.png --part 2 numbers.json  name[:label] ...
  python3 voicescope.py map     --out map.png numbers.json  --real name,name  --else name,name  name[:label] ...
  python3 voicescope.py strips  --out strips.png numbers.json  --real name,name,...  name[:label] ...
  python3 voicescope.py marks   --letters <wav2vec folder> --say "She packed an umbrella, a second umbrella, and a note."  take.wav ...

`name=whole.mp3` is one recording of the whole text read through (it is cut where each sentence
begins); `name=s1.wav,s2.wav,...` is one file a sentence, in order (more rounds of the same
sentences may follow, and are measured together). Without --text only the beat and the tune are
measured.

`marks` reads one line of talk whose words are known and says, for every comma and every stop in
it, how high the voice is there (half steps from the take's middle), whether it is climbing or
dropping, and how long the wait after it is. Real readers keep a comma up (about 1.5 under their
middle) and land a sentence lower; `rests()` gives the silence after every word, for laying one
saying of a line beside another.
"""
import sys, json, re, subprocess, argparse, pathlib
import numpy as np

SR = 24000
STELLA = ["Please call Stella.", "Ask her to bring these things with her from the store.", "Six spoons of fresh snow peas, five thick slabs of blue cheese, and maybe a snack for her brother Bob.",
          "We also need a small plastic snake and a big toy frog for the kids.", "She can scoop these things into three red bags, and we will go meet her Wednesday at the train station."]
# the words that carry each vowel (the names are those of the trade: the vowel of FLEECE, of TRAP, ...). Only words said with weight.
VOWEL = {'FLEECE': 'please peas cheese need three meet', 'KIT': 'six thick big kids', 'DRESS': 'fresh red stella', 'FACE': 'snake train', 'GOOSE': 'spoons blue scoop', 'GOAT': 'snow go',
         'TRAP': 'snack', 'TRAP tight': 'ask slabs bags', 'LOT': 'bob', 'THOUGHT': 'call small also', 'FROG': 'frog', 'STORE': 'store', 'HER': 'brother'}
OF = {w: k for k, ws in VOWEL.items() for w in ws.split()}
R_WORDS = {'store': 'o', 'brother': 'h'}        # an r after a vowel: looked for from this letter of the word to the word's end
SAY = {'FLEECE': 'ee  peas', 'KIT': 'i  six', 'DRESS': 'e  red', 'FACE': 'ay  snake', 'GOOSE': 'oo  blue', 'GOAT': 'oh  snow', 'TRAP': 'a  snack', 'TRAP tight': 'a  ask, bags', 'LOT': 'ah  Bob', 'THOUGHT': 'aw  call, small',
       'FROG': 'o  frog', 'STORE': 'or  store', 'HER': 'u  brother'}


def load(path):
    """Any sound file as numbers, one channel, 24 kHz, its loudest part brought to the same level."""
    p = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, dtype=np.float32).copy()
    e = np.sort(np.abs(p)); return p * (.5 / max(e[int(.999 * len(e))], 1e-4))


def praat(p):
    import parselmouth
    return parselmouth.Sound(p.astype(np.float64), SR)


def tune(p):
    """How high the voice is every hundredth of a second (Hz; 0 where there is no voice)."""
    return praat(p).to_pitch_ac(time_step=.01, pitch_floor=70, pitch_ceiling=450, voicing_threshold=.5).selected_array['frequency']


def loudness(p):
    i = praat(p).to_intensity(minimum_pitch=50, time_step=.01); return np.asarray(i.xs()), i.values[0]


def trimmed(p, least=.06):
    """Without the silence before and after."""
    n = len(p) // 240; e = np.sqrt((p[:n * 240].reshape(n, 240) ** 2).mean(1)); k = np.flatnonzero(e > least * np.percentile(e, 98)); return p[max(0, k[0] - 3) * 240:(k[-1] + 4) * 240] if len(k) else p


def stretch(p):
    """One stretch of talk: every syllable (when its middle is, how loud, how high), the waits inside it, and where the voice is when it stops.
    (The syllables after de Jong and Wempe: the peaks of loudness that are voiced and stand 2 dB clear of the dip before them.)"""
    t, d = loudness(p); f = tune(p); top = np.percentile(d, 99); floor = top - 25; syl = []; low = d[0]
    for k in range(1, len(d) - 1):
        low = min(low, d[k])
        if d[k] > floor and d[k] >= d[k - 1] and d[k] > d[k + 1]:
            j = int(round(t[k] / .01)); w = f[max(0, j - 4):j + 5]; w = w[w > 0]
            if len(w) < 3 or d[k] - low < 2: continue
            x = dict(t=float(t[k]), db=float(d[k]), hz=float(np.median(w)))
            if syl and x['t'] - syl[-1]['t'] < .07:
                if x['db'] > syl[-1]['db']: syl[-1] = x
            else: syl.append(x)
            low = d[k]
    waits, a = [], None; voiced = np.array([f[min(len(f) - 1, int(round(x / .01)))] > 0 for x in t])
    for k, q in enumerate(list(~voiced) + [False]):          # a wait: no voice for 0.3 s or more (a breath is not silent on a noisy recording), or 0.15 s of real silence between two voiced sounds
        if q and a is None: a = k
        if not q and a is not None:
            if a > 5 and k < len(d) - 5:
                quiet = np.flatnonzero(d[a:k] < floor); run = (k - a) * .01
                if run >= .3: waits.append((float(t[a]) + .06, float(t[k - 1]) - .05))
                elif len(quiet) >= 15 and quiet[-1] - quiet[0] == len(quiet) - 1: waits.append((float(t[a + quiet[0]]), float(t[a + quiet[-1]])))
            a = None
    def before(x):          # where the voice is over its last 120 ms before the moment x (Hz)
        w = f[:int(x / .01) + 1]; w = w[w > 0][-12:]; return float(np.median(w)) if len(w) >= 6 else None
    v = np.flatnonzero(f > 0); stop = float(v[-1] * .01) if len(v) else len(p) / SR
    return dict(seconds=len(p) / SR, syllables=syl, waits=waits, comma_hz=[before(a) for a, _ in waits], end_hz=before(len(p) / SR), stop=stop, voiced=[float(x) for x in f[f > 0][::2]])


def numbers(parts):
    """The beat and the tune of one voice over all its stretches together. Also writes into every syllable how high it is in half steps from the voice's middle ('st')."""
    mid = float(np.median(np.concatenate([np.array(s['voiced']) for s in parts]))); st = lambda hz: float(12 * np.log2(hz / mid)); runs, tails, com, end = [], [], [], []
    for s in parts:
        for x in s['syllables']: x['st'] = st(x['hz'])
        q = [x['st'] for x in s['syllables']]
        for i, x in enumerate(s['syllables']): near = q[max(0, i - 2):i] + q[i + 1:i + 3]; x['odd'] = bool(near and abs(x['st'] - np.median(near)) > 9)      # (an octave off its neighbours: a slip of the pitch reader, left out)
        cuts = [0.] + [(a + b) / 2 for a, b in s['waits']] + [s['seconds']]; stops = [a for a, _ in s['waits']] + [s['stop']]
        for k in range(len(cuts) - 1):
            r = [x for x in s['syllables'] if cuts[k] <= x['t'] < cuts[k + 1] and not x['odd']]
            if len(r) >= 2: runs.append(r)
            if len(r) >= 4: g = np.diff([x['t'] for x in r]); tails.append((stops[k] - (r[-1]['t'] + r[-2]['t']) / 2) / np.median(g))
        com += [st(h) for h in s['comma_hz'] if h]; end += [st(s['end_hz'])] if s['end_hz'] else []
    gaps = [np.diff([x['t'] for x in r]) for r in runs]; allg = np.concatenate(gaps); allst = np.array([x['st'] for s in parts for x in s['syllables'] if not x['odd']]); alldb = np.array([x['db'] for s in parts for x in s['syllables']])
    step = np.concatenate([np.abs(np.diff([x['st'] for x in r])) for r in runs]); pv = [(len(g), 100 * np.mean(np.abs(np.diff(g)) / ((g[1:] + g[:-1]) / 2))) for g in gaps if len(g) >= 3]
    slope = [np.polyfit([x['t'] for x in r], [x['st'] for x in r], 1)[0] for r in runs if len(r) >= 5]; secs = sum(s['seconds'] for s in parts); wait = sum(b - a for s in parts for a, b in s['waits']); nw = sum(len(s['waits']) for s in parts)
    talk = sum(min(s['stop'] + .05, s['seconds']) - (s['syllables'][0]['t'] - .08 if s['syllables'] else 0) for s in parts) - wait
    beat = dict(pace=len(allst) / max(talk, .1), waits=100 * wait / secs, wait_length=wait / nw if nw else 0., a_breath=float(np.mean([len(r) for r in runs])), uneven=float(np.average([v for _, v in pv], weights=[n for n, _ in pv])) if pv else 0.,
                drawn_out=float(np.median(tails)) if tails else 1.)
    tun = dict(middle=mid, range=float(np.percentile(allst, 95) - np.percentile(allst, 5)), step=float(np.median(step)), leaps=float(100 * np.mean(step > 4)), end=float(np.mean(end)) if end else 0., comma=float(np.mean(com)) if com else None,
               drift=float(np.mean(slope)) if slope else 0., punch=float(np.percentile(alldb, 90) - np.percentile(alldb, 20)))
    return beat, tun


class Letters:
    """Which letter of a known text is said when. wav2vec 2.0 (Baevski and others, Facebook AI; Apache 2.0 licence; the ONNX export 'Xenova/wav2vec2-base-960h' from huggingface.co) hears letters
    fifty times a second; the known words are then laid along what it heard by the best path (the forced alignment every phonetics lab uses)."""
    def __init__(self, folder, threads=2):
        import onnxruntime as ort
        o = ort.SessionOptions(); o.intra_op_num_threads = threads; f = pathlib.Path(folder); self.s = ort.InferenceSession(str(f / 'model_quantized.onnx'), o, providers=['CPUExecutionProvider']); self.v = json.load(open(f / 'vocab.json'))

    def place(self, p, text):
        """[(word, [(letter, seconds), ...]), ...] for the words of `text`, and how sure the path is (0 to 1)."""
        x = np.fft.irfft(np.fft.rfft(p)[:len(p) // 3 + 1], len(p) // 3 * 2) * 2 / 3; x = (x - x.mean()) / (x.std() + 1e-9); lg = self.s.run(None, {self.s.get_inputs()[0].name: x[None].astype(np.float32)})[0][0]
        lp = lg - lg.max(1, keepdims=True); lp = lp - np.log(np.exp(lp).sum(1, keepdims=True)); words = [re.sub(r"[^A-Z']", '', w.upper()) for w in text.replace('-', ' ').split()]; words = [w for w in words if w]
        toks, of = [], []
        for n, w in enumerate(words):
            for c in w: toks.append(self.v[c]); of.append(n)
            toks.append(self.v['|']); of.append(-1)
        T, S = len(lp), 2 * len(toks) + 1; ext = np.zeros(S, int); ext[1::2] = toks; neg = -1e30; a = np.full(S, neg); a[0] = lp[0, 0]; a[1] = lp[0, ext[1]]; back = np.zeros((T, S), np.int8)
        skip = np.zeros(S, bool); skip[3::2] = ext[3::2] != ext[1:-2:2]
        for t in range(1, T):
            one = np.r_[neg, a[:-1]]; two = np.where(skip, np.r_[neg, neg, a[:-2]], neg); best = np.maximum(np.maximum(a, one), two); back[t] = np.where(best == a, 0, np.where(best == one, 1, 2)); a = best + lp[t, ext]
        s = S - 1 if a[S - 1] >= a[S - 2] else S - 2; sure = float(np.exp(max(a[S - 1], a[S - 2]) / T)); first = {}
        for t in range(T - 1, -1, -1):
            if s % 2: first[s // 2] = t
            s -= int(back[t, s])
        out = [(w.lower(), []) for w in words]
        for k, n in enumerate(of):
            if n >= 0: out[n][1].append((words[n][len(out[n][1])].lower(), first.get(k, 0) * .02 + .0125))
        return out, sure


def placed(heard, text):
    """The words of a known text, each with the time it was heard at (None where the recogniser heard something else)."""
    want = [plain(w) for w in text.split()]; got = [plain(w) for w, _ in heard]; at = [None] * len(want)
    for a, b, n in difflib.SequenceMatcher(None, want, got, autojunk=False).get_matching_blocks():
        for k in range(n): at[a + k] = heard[b + k][1]
    return list(zip(want, at))


def marks(p, text, letters):
    """Where the voice is at every comma and stop of a known text, in order: dict(mark, word, t: when the voice stops there, st: its height over the last 120 ms of voice before that in half steps from the take's
    middle, rise: how far it climbs (+) or drops (-) over the last 280 ms, wait: the silence after it in seconds). A comma that hangs keeps st near 0; a thought that is over lands well under it."""
    pl, sure = letters.place(p, text); f = tune(p); t, d = loudness(p); mid = np.median(f[f > 0]); floor = np.percentile(d, 99) - 25; out = []; toks = [w for w in text.replace('-', ' ').split()]; k = -1; tail = {}
    for w in toks:
        if re.sub(r"[^A-Za-z']", '', w): k += 1
        m = re.search(r'[,.!?…;:—]', w[::-1].lstrip('"”’\'')) if k >= 0 else None
        if m and (re.sub(r"[^A-Za-z']", '', w) == '' or re.match(r'[,.!?…;:—]', w[::-1].lstrip('"”’\''))): tail[k] = m.group(0)
    for k, mark in sorted(tail.items()):
        if not pl[k][1]: continue
        a = pl[k][1][-1][1]; b = pl[k + 1][1][0][1] if k + 1 < len(pl) and pl[k + 1][1] else len(p) / SR; i, j = int(a / .01), min(len(f), int(b / .01) + 1); quiet = [n for n in range(i, j) if f[n] == 0 and d[min(len(d) - 1, max(0, int(round((n * .01 - t[0]) / .01))))] < floor]
        runs = []
        for n in quiet:
            if runs and n == runs[-1][1] + 1: runs[-1][1] = n
            else: runs.append([n, n])
        r = max(runs, key=lambda r: r[1] - r[0]) if runs else None; wait = (r[1] - r[0] + 1) * .01 if r else 0.; x = r[0] if r and wait >= .05 else j - 3; v = np.flatnonzero(f[:x] > 0)[-28:]; own = v[v >= int(pl[k][1][0][1] / .01) - 2]; v = own if len(own) >= 8 or (len(own) >= 4 and len(pl[k][0]) <= 4) else v     # (on the word itself where it is long enough to tell)
        if len(v) < 4: continue
        st = lambda h: 12 * np.log2(h / mid); out.append(dict(mark=mark, word=pl[k][0], next=pl[k + 1][0] if k + 1 < len(pl) else '', between=[float(a), float(b)], quiet=[r[0] * .01, (r[1] + 1) * .01] if r and wait >= .05 else None, t=float(v[-1] * .01), st=float(st(np.median(f[v[-12:]]))), rise=float(st(np.median(f[v[-5:]])) - st(np.median(f[v[:8]]))) if len(v) >= 12 else 0., wait=float(wait if wait >= .05 else 0.)))
    return out, sure


def rests(p, text, letters):
    """After every word of a known text but the last: the silence before the next word, as (start, end) in seconds, or None where the words run on. And how sure the path is."""
    pl, sure = letters.place(p, text); f = tune(p); t, d = loudness(p); floor = np.percentile(d, 99) - 25; out = []
    for k in range(len(pl) - 1):
        if not pl[k][1] or not pl[k + 1][1]: out.append(None); continue
        i, j = int(pl[k][1][-1][1] / .01), min(len(f), int(pl[k + 1][1][0][1] / .01) + 1); runs = []
        for n in range(i, j):
            if f[n] == 0 and d[min(len(d) - 1, max(0, int(round((n * .01 - t[0]) / .01))))] < floor:
                if runs and n == runs[-1][1] + 1: runs[-1][1] = n
                else: runs.append([n, n])
        r = max(runs, key=lambda r: r[1] - r[0]) if runs else None; out.append((r[0] * .01, (r[1] + 1) * .01) if r and r[1] - r[0] >= 4 else None)
    return out, [(w, l[0][1] if l else None) for w, l in pl], sure


def words_of(text): return [w for w in (re.sub(r"[^a-z']", '', x.lower()) for x in text.replace('-', ' ').split()) if w]


def cut(p, texts, letters):
    """A recording of a known text read straight through, cut a tenth of a second before each part of the text begins. Gives the parts (silence before and after taken off) and the rests between them (seconds)."""
    pl, _ = letters.place(p, ' '.join(texts)); k, starts = 0, []
    for s in texts: starts.append(pl[k][1][0][1]); k += len(words_of(s))
    edges = [max(0., s - .1) for s in starts] + [len(p) / SR]; edges[0] = 0.; raw = [p[int(edges[i] * SR):int(edges[i + 1] * SR)] for i in range(len(texts))]; out = [trimmed(x) for x in raw]
    return out, [len(a) / SR - len(b) / SR for a, b in zip(raw[1:-1], out[1:-1])]


def mouth(p, at, high, cache):
    """Where the mouth is for a vowel said at `at` seconds: the first three resonances (Hz), the middle value of the voiced moments from 15 ms before to 30 ms after."""
    if 'fm' not in cache: cache['fm'] = praat(p).to_formant_burg(time_step=.005, max_number_of_formants=5, maximum_formant=5500 if high else 5000, window_length=.025); cache['f'] = tune(p)
    fm, f = cache['fm'], cache['f']; xs = [x for x in at + np.arange(-.015, .031, .005) if 0 <= int(round(x / .01)) < len(f) and f[int(round(x / .01))] > 0]
    if len(xs) < 3: return None
    v = [np.nanmedian(np.array([fm.get_value_at_time(n, x) for x in xs], float)) for n in (1, 2, 3)]; return None if any(np.isnan(v)) else dict(t=float(at), f=[float(q) for q in v])


def r_dip(p, a, b, cache):
    """The lowest the third resonance goes between two moments, while the voice sounds (an r pulls it far down)."""
    fm, f = cache['fm'], cache['f']; q = [fm.get_value_at_time(3, x) for x in np.arange(a, b, .005) if 0 <= int(round(x / .01)) < len(f) and f[int(round(x / .01))] > 0]; q = [x for x in q if x == x]; return float(np.percentile(q, 10)) if len(q) >= 4 else None


def voice(parts, texts=None, letters=None):
    """Everything this tool can say about one voice. parts: its stretches of talk; texts: what is said in each (for the accent)."""
    S = [stretch(x) for x in parts]; beat, tun = numbers(S); out = dict(beat=beat, tune=tun, parts=S)
    for s in S: del s['voiced']
    if letters is not None and texts:
        got, sure, high = {}, [], tun['middle'] > 165
        for x, s, text in zip(parts, S, texts):
            pl, sr = letters.place(x, text); sure.append(sr); s['words'] = [[w, l[0][1]] for w, l in pl if l]; s['text'] = text; cache = {}
            for k, (wd, l) in enumerate(pl):
                if wd in OF and l:
                    nxt = pl[k + 1][1][0][1] if k + 1 < len(pl) and pl[k + 1][1] else s['stop']; i = next((i for i, (c, _) in enumerate(l) if c in 'aeiouy'), None)
                    m = mouth(x, l[i][1], high, cache) if i is not None else None      # (the recogniser marks a letter a little way into its sound: for a vowel, that is inside the vowel)
                    if m:
                        if wd in R_WORDS: j = next(i for i, (c, _) in enumerate(l) if c == R_WORDS[wd]); m['r3'] = r_dip(x, l[j][1], max(nxt, l[-1][1] + .08), cache)
                        got.setdefault(wd, []).append(m)
        out['sure'] = float(np.mean(sure)); out['mouth'] = {w: dict(f=np.median([m['f'] for m in ms], 0).tolist(), r3=(lambda q: float(np.median(q)) if q else None)([m['r3'] for m in ms if m.get('r3')]), n=len(ms)) for w, ms in got.items()}
        out['accent'] = accent(out['mouth'])
    return out


def accent(got):
    """The vowels on the speaker's own scale (each resonance in steps of the speaker's own spread, after Lobanov, so that a small head and a big one compare), and the three tells."""
    if len(got) < 14: return None
    F = np.array([m['f'] for m in got.values()]); mu, sd = F.mean(0), F.std(0); z = {w: ((np.array(m['f']) - mu) / sd).tolist() for w, m in got.items()}; cls = {}
    for w, q in z.items(): cls.setdefault(OF[w], []).append(q)
    cls = {k: np.mean(v, 0).tolist() for k, v in cls.items()}; g = lambda k, n: cls[k][n] if k in cls else None; out = dict(z=z, vowels=cls, words=len(F))
    if 'THOUGHT' in cls and 'LOT' in cls: out['aw_raised'] = g('LOT', 0) - g('THOUGHT', 0)              # above 0: the aw of "call" is said with the mouth more closed than the ah of "Bob"
    if 'TRAP tight' in cls and 'TRAP' in cls: out['a_split'] = (g('TRAP', 0) - g('TRAP tight', 0)) + (g('TRAP tight', 1) - g('TRAP', 1)) / 2   # above 0: the a of "ask, slabs, bags" is tighter (more closed, further front) than the a of "snack"
    r = [got[w]['r3'] / np.median(F[:, 2]) for w in R_WORDS if w in got and got[w].get('r3')]
    if r: out['r_sounded'] = float(100 * (1 - np.mean(r)))                                              # how far the r pulls the third resonance down, in per cent: near 0 no r ("stoah"), 25 and more a full r
    return out


# ---------------------------------------------------------------- pictures (white ground; blue for real people, orange for made voices, grey for the people from elsewhere; names in ink beside the marks)
INK, INK2, GRID, AXIS, REAL, MADE, ELSE = (25, 25, 25), (102, 102, 102), (231, 231, 231), (194, 194, 194), (37, 125, 224), (244, 114, 48), (160, 160, 160)


def font(z, bold=False):
    from PIL import ImageFont
    for f in ('/usr/share/fonts/truetype/liberation/LiberationSans-%s.ttf' % ('Bold' if bold else 'Regular'), '/usr/share/fonts/truetype/dejavu/DejaVuSans%s.ttf' % ('-Bold' if bold else '')):
        if pathlib.Path(f).exists(): return ImageFont.truetype(f, int(z))
    return ImageFont.load_default()


def score(rows, out, title='', note='', k=2):
    """Talk written like sheet music. rows: (name, small print, colour, one stretch as measured). Each syllable is a dot: left to right is the clock, up and down is how high it is said
    (half steps from the speaker's own middle), its size is how loud. A grey bar is a wait. All rows share one clock, which starts at each one's first syllable."""
    from PIL import Image, ImageDraw
    span = max(s['stop'] - s['syllables'][0]['t'] for _, _, _, s in rows) + .25; W, RH, L, T = 1900 * k, 250 * k, 330 * k, 120 * k; H = T + RH * len(rows) + 70 * k; im = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(im)
    d.text((30 * k, 24 * k), title, font=font(30 * k, True), fill=INK); d.text((30 * k, 66 * k), note, font=font(17 * k), fill=INK2)
    for n, (name, small, col, s) in enumerate(rows):
        t0 = s['syllables'][0]['t'] - .1; X = lambda t: L + (t - t0) / span * (W - L - 40 * k); y0 = T + n * RH; Y = lambda st: y0 + RH * .56 - st * RH / 34
        for st in (-6, 0, 6, 12): d.line((L, Y(st), W - 40 * k, Y(st)), fill=AXIS if st == 0 else GRID, width=k); d.text((L - 10 * k, Y(st)), '%+d' % st if st else 'middle', font=font(13 * k), fill=INK2, anchor='rm')
        d.ellipse((24 * k, y0 + RH * .34 + 6 * k, 38 * k, y0 + RH * .34 + 20 * k), fill=col); d.text((46 * k, y0 + RH * .34), name, font=font(20 * k, True), fill=INK); d.text((46 * k, y0 + RH * .34 + 33 * k), small, font=font(15 * k), fill=INK2)
        for a, b in s['waits']: d.rectangle((X(a), Y(13), X(b), Y(-8)), fill=(240, 240, 240)); d.text(((X(a) + X(b)) / 2, Y(-8) - 12 * k), '%.2f s' % (b - a), font=font(13 * k), fill=INK2, anchor='mm')
        syl = [x for x in s['syllables'] if not x.get('odd')]; top = max(x['db'] for x in syl)
        for p, q in zip(syl, syl[1:]):
            if not any(a > p['t'] and b < q['t'] for a, b in s['waits']) and q['t'] - p['t'] < .5: d.line((X(p['t']), Y(p['st']), X(q['t']), Y(q['st'])), fill=tuple(int(c * .45 + 140) for c in col), width=2 * k)
        for x in syl: r = (4 + 8 * max(0, min(1, (x['db'] - top + 16) / 16))) * k; d.ellipse((X(x['t']) - r - 2 * k, Y(x['st']) - r - 2 * k, X(x['t']) + r + 2 * k, Y(x['st']) + r + 2 * k), fill=(255, 255, 255)); d.ellipse((X(x['t']) - r, Y(x['st']) - r, X(x['t']) + r, Y(x['st']) + r), fill=col)
        last = [-1e9, -1e9]
        for wd, at in s.get('words', []):
            ln = 0 if X(at) > last[0] else 1
            if X(at) > last[ln]: d.text((X(at), Y(-8) + (6 + 19 * ln) * k), wd, font=font(15 * k), fill=INK); last[ln] = X(at) + d.textlength(wd, font=font(15 * k)) + 5 * k
    yb = T + RH * len(rows) + 8 * k
    for sec in np.arange(0, span, .5): x = L + (sec + .1) / span * (W - L - 40 * k); d.line((x, yb, x, yb + 6 * k), fill=AXIS, width=k); d.text((x, yb + 20 * k), '%g s' % sec, font=font(13 * k), fill=INK2, anchor='mm')
    d.text((L, yb + 44 * k), 'each dot is a syllable  ·  higher on the page is higher in the voice (half steps from that speaker\'s own middle)  ·  a bigger dot is louder  ·  a grey bar is a wait', font=font(14 * k), fill=INK2, anchor='lm')
    im.save(out); return out


def mouthmap(panels, out, title='', note='', k=2):
    """The vowels where the tongue puts them: left is the front of the mouth, right the back; up is a closed mouth, down an open one. One small map for each made voice.
    panels: (name, {vowel: [z1, z2, z3]}); every map also shows `real` (blue) and `other` (grey) given in the first panel entry as panels[0] = ('', real, other)."""
    from PIL import Image, ImageDraw
    _, real, other = panels[0]; panels = panels[1:]; PW, PH, T = 760 * k, 700 * k, 130 * k; W = PW * len(panels) + 30 * k; H = T + PH + 80 * k; im = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(im)
    d.text((30 * k, 24 * k), title, font=font(30 * k, True), fill=INK); d.text((30 * k, 66 * k), note, font=font(17 * k), fill=INK2); keys = [q for q in SAY if q in real and q not in ('HER', 'STORE', 'FROG')]
    pts = np.array([q[:2] for v in [real] + [v for _, v in panels] for key, q in v.items() if key in keys]); (a1, a2), (b1, b2) = pts.min(0), pts.max(0)
    for n, (name, v) in enumerate(panels):
        x0 = 30 * k + n * PW; X = lambda z2: x0 + (PW - 30 * k) * (.12 + .76 * (b2 - z2) / (b2 - a2)); Y = lambda z1: T + PH * (.14 + .74 * (z1 - a1) / (b1 - a1))
        d.rectangle((x0, T, x0 + PW - 30 * k, T + PH), outline=GRID, width=k); d.text((x0 + 14 * k, T + 12 * k), name, font=font(22 * k, True), fill=INK)
        d.text((x0 + 14 * k, T + PH - 26 * k), 'front of the mouth', font=font(13 * k), fill=INK2); d.text((x0 + PW - 44 * k, T + PH - 26 * k), 'back', font=font(13 * k), fill=INK2, anchor='ra')
        d.text((x0 + PW - 44 * k, T + 14 * k), 'mouth closed', font=font(13 * k), fill=INK2, anchor='ra'); d.text((x0 + PW - 44 * k, T + PH - 46 * k), 'mouth open', font=font(13 * k), fill=INK2, anchor='ra')
        for q in keys:
            if other and q in other: r = 6 * k; d.ellipse((X(other[q][1]) - r, Y(other[q][0]) - r, X(other[q][1]) + r, Y(other[q][0]) + r), fill=ELSE)
        for q in keys:
            if q in v: d.line((X(real[q][1]), Y(real[q][0]), X(v[q][1]), Y(v[q][0])), fill=(250, 200, 175), width=3 * k)
        for q in keys:
            r = 9 * k; d.ellipse((X(real[q][1]) - r - 2 * k, Y(real[q][0]) - r - 2 * k, X(real[q][1]) + r + 2 * k, Y(real[q][0]) + r + 2 * k), fill=(255, 255, 255)); d.ellipse((X(real[q][1]) - r, Y(real[q][0]) - r, X(real[q][1]) + r, Y(real[q][0]) + r), fill=REAL)
        for q in keys: d.text((X(real[q][1]) - 14 * k, Y(real[q][0])), SAY[q], font=font(14 * k), fill=INK, anchor='rm', stroke_width=3 * k, stroke_fill=(255, 255, 255))
        for q in keys:
            if q in v: r = 8 * k; c = (X(v[q][1]), Y(v[q][0])); d.regular_polygon((c[0], c[1], r + 4 * k), 4, rotation=45, fill=(255, 255, 255)); d.regular_polygon((c[0], c[1], r + 1.5 * k), 4, rotation=45, fill=MADE)
    y = T + PH + 22 * k; x = 30 * k
    for col, shape, text in ((REAL, 'o', 'real people of North Jersey and New York City, reading (the middle of the group)'), (MADE, 'd', 'the made voice, same words (a line joins it to where the real people are)'), (ELSE, 'o', 'real people from the West and the Plains')):
        if shape == 'o': d.ellipse((x, y, x + 16 * k, y + 16 * k), fill=col)
        else: d.regular_polygon((x + 8 * k, y + 8 * k, 10 * k), 4, rotation=45, fill=col)
        d.text((x + 24 * k, y + 8 * k), text, font=font(15 * k), fill=INK2, anchor='lm'); x += 44 * k + d.textlength(text, font=font(15 * k))
    im.save(out); return out


STRIPS = [('beat', 'pace', 'How fast', 'syllables a second while talking', '%.1f'), ('beat', 'waits', 'How much waiting', 'share of a sentence spent silent, per cent', '%.0f'), ('beat', 'uneven', 'How uneven the beat', 'how unlike in length neighbouring syllables are (0 = a metronome)', '%.0f'),
          ('beat', 'drawn_out', 'Last syllable drawn out', 'the syllable before a wait, against an ordinary one (1 = no longer)', '%.1f'), ('tune', 'range', 'How wide the tune', 'half steps between the low and the high syllables', '%.0f'),
          ('tune', 'step', 'How lively the tune', 'the usual step from one syllable to the next, half steps', '%.1f'), ('tune', 'end', 'Where a sentence lands', 'half steps from the middle (below 0 = it falls)', '%+.0f'), ('tune', 'comma', 'Where a comma hangs', 'the voice before a wait inside a sentence, half steps from the middle', '%+.0f'),
          ('tune', 'punch', 'Loud against soft', 'the leaned-on syllables over the light ones, dB', '%.0f'), ('accent', 'a_split', 'Tight a', '"ask, bags" tighter than "snack" (0 = the same a)', '%+.1f'), ('accent', 'r_sounded', 'The r of "store"', 'how far the r is sounded (0 = "stoah")', '%.0f')]


def strips(N, real, ours, out, title='', note='', other=(), rows=STRIPS, k=2):
    """Each number of the made voices against the spread of real people. real: names in N (the people of the place); other: real people from elsewhere (they count for the beat and the tune, and are grey in the accent rows); ours: (name, label)."""
    from PIL import Image, ImageDraw
    W, RH, L, T = 1800 * k, 96 * k, 560 * k, 130 * k; H = T + RH * len(rows) + 90 * k; im = Image.new('RGB', (W, H), (255, 255, 255)); d = ImageDraw.Draw(im); d.text((30 * k, 24 * k), title, font=font(30 * k, True), fill=INK); d.text((30 * k, 66 * k), note, font=font(17 * k), fill=INK2)
    get = lambda n, a, b: (N[n].get(a) or {}).get(b)
    for i, (a, b, name, small, fmt) in enumerate(rows):
        y = T + i * RH + RH * .5; gv = np.array([v for v in (get(n, a, b) for n in other) if v is not None]); rv = np.array([v for v in (get(n, a, b) for n in real) if v is not None]); rv, gv = (rv, gv) if a == 'accent' else (np.r_[rv, gv], np.array([]))
        ov = [(lab, get(n, a, b)) for n, lab in ours]; allv = list(rv) + list(gv) + [v for _, v in ov if v is not None]; lo, hi = min(allv), max(allv); pad = (hi - lo) * .12 + 1e-6; lo, hi = lo - pad, hi + pad
        X = lambda v: L + (v - lo) / (hi - lo) * (W - L - 130 * k); d.text((30 * k, y - 14 * k), name, font=font(20 * k, True), fill=INK, anchor='lm'); d.text((30 * k, y + 14 * k), small, font=font(13 * k), fill=INK2, anchor='lm')
        d.line((L, y, W - 130 * k, y), fill=GRID, width=k); p10, p50, p90 = np.percentile(rv, [10, 50, 90]); d.rounded_rectangle((X(p10), y - 13 * k, X(p90), y + 13 * k), radius=4 * k, fill=(214, 230, 250))
        for v in gv: d.line((X(v), y - 9 * k, X(v), y + 9 * k), fill=ELSE, width=2 * k)
        for v in rv: d.line((X(v), y - 9 * k, X(v), y + 9 * k), fill=REAL, width=2 * k)
        if a == 'accent': d.text((W - 122 * k, y), 'N.J. and N.Y.', font=font(12 * k), fill=INK2, anchor='lm')
        d.line((X(p50), y - 17 * k, X(p50), y + 17 * k), fill=(23, 87, 172), width=3 * k); d.text((X(p10) - 8 * k, y + 26 * k), fmt % p10, font=font(12 * k), fill=INK2, anchor='mm'); d.text((X(p90) + 8 * k, y + 26 * k), fmt % p90, font=font(12 * k), fill=INK2, anchor='mm')
        used = []
        for lab, v in ov:
            if v is None: continue
            x = X(v); up = sum(1 for u in used if abs(u - x) < 70 * k); used.append(x); d.regular_polygon((x, y, 13 * k), 4, rotation=45, fill=(255, 255, 255)); d.regular_polygon((x, y, 10 * k), 4, rotation=45, fill=MADE)
            d.text((x, y - (26 + 17 * up) * k), '%s  %s' % (lab, fmt % v), font=font(14 * k, True), fill=INK, anchor='mm')
    y = T + RH * len(rows) + 26 * k; d.rounded_rectangle((30 * k, y, 70 * k, y + 18 * k), radius=4 * k, fill=(214, 230, 250)); d.line((50 * k, y - 3 * k, 50 * k, y + 21 * k), fill=(23, 87, 172), width=3 * k)
    d.text((80 * k, y + 9 * k), 'where 8 in 10 of the real readers fall, and their middle; each thin blue line is one person (%d in all; in the two accent rows the %d of New Jersey and New York City, the others grey)' % (len(real) + len(other), len(real)), font=font(15 * k), fill=INK2, anchor='lm'); d.regular_polygon((40 * k, y + 42 * k, 10 * k), 4, rotation=45, fill=MADE)
    d.text((80 * k, y + 42 * k), 'the game\'s made voices, reading the same words', font=font(15 * k), fill=INK2, anchor='lm'); im.save(out); return out


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter); ap.add_argument('what', choices=['measure', 'score', 'map', 'strips', 'marks']); ap.add_argument('--letters', help='folder of the letter placer (wav2vec 2.0: model_quantized.onnx and vocab.json)')
    ap.add_argument('--out'); ap.add_argument('--say', help='marks: the words of the take'); ap.add_argument('--text', help='"stella" for the archive\'s paragraph, or a JSON list of sentences'); ap.add_argument('--part', type=int, default=1, help='score: which sentence (from 0)')
    ap.add_argument('--real', default='', help='names of the real speakers the made voices are set against'); ap.add_argument('--else', dest='other', default='', help='map: names of real speakers from elsewhere'); ap.add_argument('--title', default=''); ap.add_argument('--note', default=''); ap.add_argument('items', nargs='+')
    g = ap.parse_args()
    if g.what == 'marks':
        let = Letters(g.letters)
        for f in g.items:
            m, sure = marks(trimmed(load(f)), g.say, let); print('%s (sure %.2f)\n   ' % (f, sure) + '\n   '.join('%-12s %+5.1f half steps, %s, then %.2f s' % (x['word'] + x['mark'], x['st'], 'level' if abs(x['rise']) < 1.5 else 'climbing %.1f' % x['rise'] if x['rise'] > 0 else 'dropping %.1f' % -x['rise'], x['wait']) for x in m))
        return
    if g.what == 'measure':
        texts = STELLA if g.text == 'stella' else json.load(open(g.text)) if g.text else None; let = Letters(g.letters) if g.letters else None; res = json.load(open(g.out)) if pathlib.Path(g.out).exists() else {}
        for it in g.items:
            name, files = it.split('=', 1); files = files.split(','); rests = None
            if len(files) == 1 and texts and let: parts, rests = cut(load(files[0]), texts, let); tx = texts
            else: parts = [trimmed(load(f)) for f in files]; tx = [texts[i % len(texts)] for i in range(len(parts))] if texts else None
            m = res[name] = voice(parts, tx, let); a = m.get('accent') or {}; b, t = m['beat'], m['tune']
            if rests is not None: m['rests'] = rests
            print('%-10s beat: %.1f syl/s, waits %2.0f%%, uneven %2.0f, drawn out %.1f | tune: mid %3.0f Hz, range %4.1f, step %.1f, ends %+.1f, comma %s, punch %4.1f | accent: a split %s, r %s, aw %s (%s words)' % (
                name, b['pace'], b['waits'], b['uneven'], b['drawn_out'], t['middle'], t['range'], t['step'], t['end'], '%+.1f' % t['comma'] if t['comma'] is not None else ' ? ', t['punch'], *['%+.2f' % a[q] if q in a else '  ?  ' for q in ('a_split', 'r_sounded', 'aw_raised')], a.get('words', 0)), flush=True)
        json.dump(res, open(g.out, 'w')); return
    N = json.load(open(g.items[0])); ours = [(x.split(':', 1)[0], x.split(':', 1)[-1].replace('_', ' ')) for x in g.items[1:]]; real = [x for x in g.real.split(',') if x]; other = [x for x in g.other.split(',') if x]
    mean = lambda names: (lambda vs: {q: np.mean([v[q] for v in vs if q in v], 0).tolist() for q in SAY if sum(q in v for v in vs) >= max(1, len(vs) // 2)})([N[n]['accent']['vowels'] for n in names if N[n].get('accent')])
    if g.what == 'score': print(score([(lab, '%.1f syllables a second' % N[n]['beat']['pace'], REAL if n in real else MADE, N[n]['parts'][g.part]) for n, lab in ours], g.out, g.title, g.note))
    if g.what == 'map': print(mouthmap([('', mean(real), mean(other) if other else None)] + [(lab, mean([n])) for n, lab in ours], g.out, g.title, g.note))
    if g.what == 'strips':
        for n in N:
            if N[n].get('accent'): N[n]['accent'] = {q: v for q, v in N[n]['accent'].items() if q not in ('z', 'vowels')}
        print(strips(N, real, ours, g.out, g.title, g.note, other))


if __name__ == '__main__': main()
