#!/usr/bin/env python3
"""The second voice maker: a line said by a voice that follows a few seconds of another voice.

The first maker (make-voices.py, cadence.py) builds a voice from the sounds up and is told
everything by rule. This one has heard a great deal of talk and says a line the way a person
would, in whatever voice it is given a sample of. The steward, 29 December 2026, on the same
five lines of Tony's from both: "Tony new voice maker is much better."

What is borrowed and what is ours
  The trained model is Chatterbox-Turbo by Resemble AI, in its published ONNX form
  (huggingface.co/ResembleAI/chatterbox-turbo-ONNX), under the MIT licence: free to copy and
  to use, with this credit. It is far too large for the repository (700 MB in its smallest
  form), so `fetch` brings it to a folder of your choosing. Nothing of it is in the game:
  the game ships only the recordings.
  This file is ours: it runs the four parts of the model itself, and adds what the model
  does not do by itself (below). It needs numpy, onnxruntime, tokenizers and soundfile, and
  ffmpeg and curl on the path; to check its own work it needs an ear (sherpa-onnx with a
  recogniser that gives word times).

Whose voice
  Only a made voice: `like` cuts the sample from the game's own recordings of a character
  (Tony's are from the first maker). Never a recording of a real person: the game's rule.

What is added to the model
  waits   "I wanna shake his |0.4 hand. =0.9 I don't have |0.6 hands, Vin."
          |0.4  he stops here for 0.4 seconds, in the middle of the thought
          =0.9  the wait between two sentences
          The maker is given "..." there and leaves a silence of its own length; that silence
          is found again in what it made and is cut or filled, in the maker's own steps of
          sound, to the length asked. Nothing is cut out of a word.
  holds   "it's, um ~0.5 |0.6 people who"
          ~0.5  the word before is drawn out half a second longer and trails away ("ummm")
          The steward: "Things that cut off like um could trail longer like, ummm".
  takes   The maker chooses by lot, so no two takes are alike and now and then one says a
          wrong word, says a phrase twice or drifts from the voice. Every take is listened to
          (the ear) and compared with the voice it follows; the best is kept, and a line
          whose best is still wrong is reported and not written.
  noises  [laugh] [chuckle] [sigh] [gasp] [cough] [groan] [sniff] [shush] [clear throat]
          are the model's own: written in a line, they are made, not read out.

  voice2.py fetch --model DIR [--kind q4]
  voice2.py like --bank tony --out tony.wav [--seconds 15]
  voice2.py say --model DIR --like tony.wav --ear DIR --out DIR [--takes 3] [--jobs FILE | line ...]
      (--jobs: the same lists pack-scenes.py writes for make-voices.py; the takes it leaves
       in --out are packed by pack-scenes.py in the same way)
"""
import argparse, difflib, json, pathlib, re, subprocess, sys
import numpy as np

SR, STEP = 24000, 960  # the maker counts in steps of a 25th of a second, 960 samples of sound each
START, STOP, QUIET = 6561, 6562, 4299
HOME = 'https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX/resolve/main/'
PARTS = ('speech_encoder', 'embed_tokens', 'language_model', 'conditional_decoder')
PLAIN = ('tokenizer.json', 'tokenizer_config.json', 'config.json', 'generation_config.json', 'preprocessor_config.json')
TAIL = {'fp32': '', 'q8': '_quantized', 'fp16': '_fp16', 'q4': '_q4', 'q4f16': '_q4f16'}
TRAIL, SINK = 13., 1.7  # a held sound at its end: how much quieter than at its beginning (decibels), and how much lower (half steps)
HERE = pathlib.Path(__file__).resolve().parent


def fetch(model, kind):
    """The model's files, from where they are published. (It answers "too many requests" now and then: wait and go on.)"""
    import time
    model.mkdir(parents=True, exist_ok=True)
    for f in list(PLAIN) + ['onnx/%s%s.onnx%s' % (p, TAIL[kind], d) for p in PARTS for d in ('', '_data')]:
        to = model / f.split('/')[-1]
        if to.exists() and to.stat().st_size:
            continue
        for wait in (5, 60, 120, 240, 300):
            got = subprocess.run(['curl', '-sSL', '-A', 'audio-research-script/1.0', '-o', str(to) + '.part', '-w', '%{http_code}', HOME + f], capture_output=True, text=True).stdout
            if got == '200':
                pathlib.Path(str(to) + '.part').rename(to)
                print(to.name, to.stat().st_size)
                break
            print(to.name, 'answered', got, '· waiting', wait, 'seconds')
            time.sleep(wait)
        else:
            sys.exit('could not fetch ' + f)


# The lines the sample of a character is cut from. Tony's are the five behind the first lines the steward heard from this maker and liked.
LIKE = {'tony': ['That kid’s gonna tell on us. I was never that kid. I was the reason for that kid.',
                 'Where’s the ANTENNA? Where’s the PLUG? Where’s the REST of it?',
                 'The Golden GULL, Vin! That’s my FAMILY! You think I see a nickel?',
                 'Checks her wallet every two steps. It’s still empty, pal. It’s still empty.',
                 'They’re thinkin’ about it. Look. They’re thinkin’ about thinkin’ about it.']}


def packed(bank, seconds, seed=4):
    """Some seconds of a character, cut from the game's own recordings: whole lines of middling length, a breath between them."""
    import random
    voices = HERE.parent.parent / 'ac-voices'
    table = json.loads((voices / 'cast-v2.json').read_text(encoding='utf-8'))
    table = table.get('bank', table)[bank]
    lines = [t for t in LIKE.get(bank, ()) if t in table]
    if not lines:
        lines = sorted(t for t in table if '♪' not in t and 60 < len(t) < 130)
        random.Random(seed).shuffle(lines)
    out, n = [], 0
    for text in lines:
        name, at, size = table[text]
        mp3 = (voices / (name + '.bin')).read_bytes()[at:at + size]
        x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-f', 'f32le', '-ac', '1', '-ar', str(SR), 'pipe:1'], input=mp3, capture_output=True, check=True).stdout, np.float32)
        loud = np.flatnonzero(np.abs(x) > .01)
        out += [x[loud[0]:loud[-1]], np.zeros(SR // 4, np.float32)]
        n += len(out[-2]) + SR // 4
        print('%.1fs' % (len(out[-2]) / SR), text)
        if n > seconds * SR:
            break
    return np.concatenate(out)


class Maker:
    """The model, in its four parts: one hears the voice to follow, one turns the words into numbers, one writes the line as steps of sound, one makes the sound."""

    def __init__(self, model, kind='q4', threads=0):
        import onnxruntime
        from tokenizers import Tokenizer
        opt = onnxruntime.SessionOptions()
        opt.log_severity_level = 3
        if threads:
            opt.intra_op_num_threads, opt.inter_op_num_threads = threads, 1
        model = pathlib.Path(model)
        self.part = {p: onnxruntime.InferenceSession(str(model / (p + TAIL[kind] + '.onnx')), opt, providers=['CPUExecutionProvider']) for p in PARTS}
        t = Tokenizer.from_file(str(model / 'tokenizer.json'))
        self.tokenizer = t.compile() if hasattr(t, 'compile') else t  # (the package changed its ways at 1.0)
        self.memory = {k.name: np.float16 if 'float16' in k.type else np.float32 for k in self.part['language_model'].get_inputs() if 'past_key' in k.name}

    def follow(self, pcm):
        """The voice to follow: some seconds of it, at 24 kHz."""
        self.lead, self.before, self.who, self.how = self.part['speech_encoder'].run(None, {'audio_values': pcm[None].astype(np.float32)})

    def like(self, pcm):
        """How like the voice it follows a piece of sound is: 1 the same; Tony's own lines .87 to .95, Vinny's .68 to .81."""
        w, v = self.part['speech_encoder'].run(None, {'audio_values': pcm[None].astype(np.float32)})[2].ravel(), self.who.ravel()
        return float(w @ v / np.linalg.norm(w) / np.linalg.norm(v))

    def steps(self, text, seed=0, warm=.8, most=1000):
        """The line as steps of sound. It writes them one after another, each drawn by lot among the likeliest (warm: how freely; 0: always the likeliest)."""
        rng = np.random.default_rng(seed)
        ids = self.tokenizer.encode(text)
        ids = np.array([getattr(ids, 'ids', ids)], np.int64)
        said = [START]
        for i in range(most):
            x = self.part['embed_tokens'].run(None, {'input_ids': ids})[0]
            if i == 0:
                x = np.concatenate((self.lead, x), 1)
                past = {k: np.zeros([1, 16, 0, 64], t) for k, t in self.memory.items()}
                mask, place = np.ones((1, x.shape[1]), np.int64), np.arange(x.shape[1], dtype=np.int64)[None]
            logits, *now = self.part['language_model'].run(None, dict(inputs_embeds=x, attention_mask=mask, position_ids=place, **past))
            l = logits[0, -1].astype(np.float64)
            seen = np.unique(said)
            l[seen] = np.where(l[seen] < 0, l[seen] * 1.2, l[seen] / 1.2)  # (a step once written is a little less likely again: the model's own rule against going round in circles)
            if warm > 0:
                best = np.argsort(-l)[:1000]
                p = np.exp((l[best] - l[best[0]]) / warm)
                p /= p.sum()
                keep = max(1, int(np.searchsorted(np.cumsum(p), .95)) + 1)
                t = int(best[rng.choice(keep, p=p[:keep] / p[:keep].sum())])
            else:
                t = int(l.argmax())
            if t == STOP:
                break
            said.append(t)
            ids, mask, place, past = np.array([[t]], np.int64), np.concatenate([mask, np.ones((1, 1), np.int64)], 1), place[:, -1:] + 1, dict(zip(past, now))
        return said[1:]

    def sound(self, steps):
        st = np.concatenate([self.before, np.array([list(steps) + [QUIET] * 3], np.int64)], 1)
        return self.part['conditional_decoder'].run(None, dict(speech_tokens=st, speaker_embeddings=self.who, speaker_features=self.how))[0].squeeze().astype(np.float32)


class Ear:
    """What was said, word by word and when, as a recogniser hears it (sherpa-onnx, a transducer that gives the time of each piece of a word)."""

    def __init__(self, model, threads=2):
        import sherpa_onnx
        m = pathlib.Path(model)
        self.r = sherpa_onnx.OfflineRecognizer.from_transducer(encoder=str(m / 'encoder.int8.onnx'), decoder=str(m / 'decoder.int8.onnx'), joiner=str(m / 'joiner.int8.onnx'),
                                                               tokens=str(m / 'tokens.txt'), num_threads=threads, model_type='nemo_transducer')

    def words(self, pcm):
        x = np.r_[np.zeros(int(.3 * SR)), pcm, np.zeros(int(.4 * SR))]
        x = np.fft.irfft(np.fft.rfft(x)[:len(x) // 3 + 1], len(x) // 3 * 2) * 2 / 3  # (16 kHz, which is what it listens at)
        s = self.r.create_stream()
        s.accept_waveform(16000, x.astype(np.float32))
        self.r.decode_stream(s)
        out = []
        for t, at in zip(s.result.tokens, s.result.timestamps):
            if t[:1] in ' ▁' or not out:
                out.append([t.strip(' ▁'), at - .3])
            else:
                out[-1][0] += t
        return [w for w in out if w[0]]


MARK = re.compile(r'([|=~])(\d*\.?\d+)')


def marked(line):
    """A line with its marks: the words; the waits {after which word: seconds, or None for as long as the maker leaves}; the holds {which word: seconds more}; the text for the maker."""
    words, wait, hold = [], {}, {}
    for w in re.sub(r'\[[a-z ]+\]', lambda m: m[0].replace(' ', '_'), line).split():
        m = MARK.fullmatch(w)
        if not m:
            words.append(w.replace('_', ' ') if w[0] == '[' else w)
        elif not words:
            sys.exit('a mark with no word before it: ' + line)
        else:
            (hold if m[1] == '~' else wait)[len(words) - 1] = float(m[2])
    for i in hold:
        wait.setdefault(i, None)  # (what is held is followed by a silence to trail into)
    text = ' '.join(w + ('...' if i in wait and i < len(words) - 1 and w[-1] not in '.?!,…]' else '') for i, w in enumerate(words))
    return words, wait, hold, text.replace('’', "'")


def envelope(pcm):
    h = STEP // 4
    n = len(pcm) // h
    return np.sqrt((pcm[:n * h].reshape(n, h) ** 2).mean(1)), h


def silences(pcm, least=.1):
    """The silences in a piece of sound, as (from, to) in seconds; the last one runs to its end."""
    e, h = envelope(pcm)
    low, out, a = e < max(.004, .035 * np.percentile(e, 90)), [], None
    for i, q in enumerate(list(low) + [False]):
        if q and a is None:
            a = i
        if not q and a is not None:
            if (i - a) * h / SR >= least or i == len(low):
                out.append((a * h / SR, i * h / SR))
            a = None
    return out


SAME = {'ah': 'uh', 'a': 'uh', 'er': 'uh', 'eh': 'uh', 'uhh': 'uh', 'umm': 'um', 'hmm': 'um', 'mm': 'um', 'em': 'um'}  # (one sound, however the ear spells it)


def spoken(w):
    w = re.sub(r'[^a-z0-9]', '', w.lower().replace('’', "'"))
    return SAME.get(w, w)


def placed(words, wait, heard, pcm):
    """Where each wait fell in what was made {word: (from, to)}, when each of our words was said, and what share of the words came out wrong."""
    ours = [(i, spoken(w)) for i, w in enumerate(words) if w[0] != '[' and spoken(w)]
    theirs = [(t, spoken(w)) for w, t in heard if spoken(w) not in ('', 'ha', 'haha', 'huh', 'heh', 'hm', 'hmm') or any(spoken(w) == o for _, o in ours)]
    sm = difflib.SequenceMatcher(None, [k for _, k in ours], [k for _, k in theirs], autojunk=False)
    at = {ours[a + k][0]: theirs[b + k][0] for a, b, n in sm.get_matching_blocks() for k in range(n)}
    holes, found = silences(pcm), {}
    for i in wait:
        me, nxt = at.get(i), next((at[j] for j in range(i + 1, len(words)) if j in at), None)
        if me is None:
            continue
        if nxt is None:
            if holes and holes[-1][1] >= len(pcm) / SR - .05 and not any(j > i for j, _ in ours):
                found[i] = holes[-1]
            continue
        near = [(abs(b - nxt) + .3 * (b - a < .15), a, b) for a, b in holes if b > me + .05 and a < nxt + .15]
        if near:
            found[i] = min(near)[1:]
    return found, at, 1 - sm.ratio()


def laid(steps, wait, hold, found, at):
    """The steps with every wait as long as asked and every held word drawn out, and how much quieter each step is to be (decibels)."""
    steps, soft = list(steps), [0.] * len(steps)
    for i in sorted(found, key=lambda i: -found[i][0]):  # (from the end, so that what lies before stays where it was)
        a, b = found[i]
        if wait[i] is not None:
            k, n = int(round((a + b) / 2 * 25)), int(round((wait[i] - (b - a)) * 25))
            if n < 0:
                n = -min(-n, max(0, int((b - a) * 25) - 4))
                k -= -n // 2
            steps[k:k - min(n, 0)], soft[k:k - min(n, 0)] = [QUIET] * max(n, 0), [0.] * max(n, 0)
        if i in hold:  # (the last fifth of a second of the word, each step of it said several times over: the sound stays what it was, and sinks)
            k1 = min(int(a * 25), len(steps))
            k0 = max(int(at[i] * 25) + 1, k1 - 5)
            if k1 - k0 >= 2:
                n = k1 - k0 + int(round(hold[i] * 25))
                steps[k0:k1], soft[k0:k1] = [steps[k0 + j * (k1 - k0) // n] for j in range(n)], list(-TRAIL * (np.arange(n) / n) ** 1.5)
    return steps, soft


def trailing(pcm, soft):
    """A held sound trails away: quieter, and a little lower, as a voice sinks when the thought has run out. (The same step said over and over is one
    note held like an organ's: so it is read a shade slower and slower, which lowers it without changing what sound it is.)"""
    per = len(pcm) / (len(soft) + 3)
    pcm = pcm * 10 ** (np.interp(np.arange(len(pcm)), (np.arange(len(soft)) + .5) * per, soft) / 20)
    held, out, last, i = np.array(soft) < 0, [], 0, 0
    while i < len(held):
        j = i
        while j < len(held) and held[j]:
            j += 1
        if j > i:
            a, b = int(i * per), int(j * per)
            u = np.linspace(0, 1, int((b - a) * 1.05))
            at = np.cumsum(2 ** (-SINK * u ** 1.3 / 12))
            out += [pcm[last:a], np.interp(at * (b - a - 1) / at[-1], np.arange(b - a), pcm[a:b])]
            last = b
        i = j + 1
    return np.concatenate(out + [pcm[last:]])


def finished(pcm, soft=None):
    """Its held sounds trailing, its own silence taken off both ends, and brought to the loudness of the game's lines."""
    if soft is not None and any(soft):
        pcm = trailing(pcm, soft)
    e, h = envelope(pcm)
    loud = np.flatnonzero(e > max(.004, .035 * np.percentile(e, 90)))
    pcm = pcm[max(0, loud[0] * h - 720):min(len(pcm), loud[-1] * h + 2400)].copy()
    k = min(1200, len(pcm))
    pcm[-k:] *= .5 + .5 * np.cos(np.linspace(0, np.pi, k))
    e = np.sort(envelope(pcm)[0])
    return (pcm * .085 / max(e[int(.8 * len(e))], 1e-4)).astype(np.float32)


def said(maker, ear, line, takes=3, seed=0, warm=.8, tell=None):
    """A line with its marks, made: the best of some takes. Returns the sound, and what there is to tell about it (None for the sound if no take was good enough)."""
    words, wait, hold, text = marked(line)
    best = None
    for s in range(seed, seed + takes):
        steps = maker.steps(text, seed=s, warm=warm)
        pcm = maker.sound(steps)
        if ear is None:
            best = (0, s, steps, {}, {}, 0, 1)
            break
        heard = ear.words(pcm)
        found, at, wrong = placed(words, wait, heard, pcm)
        like = maker.like(pcm) if len(pcm) > SR else 1
        missed = len(wait) - len(found)
        score = 3 * wrong + .5 * missed + 2 * max(0, .84 - like)
        if tell:
            tell('  take %d: %.1fs, wrong %.2f, waits not found %d, like %.2f · %s' % (s, len(pcm) / SR, wrong, missed, like, ' '.join(w for w, _ in heard)))
        if best is None or score < best[0]:
            best = (score, s, steps, found, at, wrong, like)
        if score < .02:
            break  # (good: no need of another)
    score, s, steps, found, at, wrong, like = best
    steps, soft = laid(steps, wait, hold, found, at)
    note = {'take': s, 'wrong': round(wrong, 3), 'like': round(like, 3), 'waits': len(found), 'of': len(wait)}
    if wrong > .12 or like < .78 or len(found) < len(wait):
        return None, note
    return finished(maker.sound(steps), soft), note


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('what', choices=['fetch', 'like', 'say'])
    ap.add_argument('--model')
    ap.add_argument('--kind', default='q4', choices=sorted(TAIL))
    ap.add_argument('--bank', default='tony')
    ap.add_argument('--seconds', type=float, default=15)
    ap.add_argument('--like')
    ap.add_argument('--ear')
    ap.add_argument('--out')
    ap.add_argument('--jobs')
    ap.add_argument('--takes', type=int, default=3)
    ap.add_argument('--seed', type=int, default=0)
    ap.add_argument('--warm', type=float, default=.8)
    ap.add_argument('--kbps', type=int, default=40)
    ap.add_argument('--threads', type=int, default=0)
    ap.add_argument('--wav', action='store_true', help='leave the takes as WAV beside the MP3')
    ap.add_argument('lines', nargs='*')
    a = ap.parse_args()
    if a.what == 'fetch':
        return fetch(pathlib.Path(a.model), a.kind)
    import soundfile
    if a.what == 'like':
        return soundfile.write(a.out, packed(a.bank, a.seconds), SR)
    maker = Maker(a.model, a.kind, a.threads)
    x, sr = soundfile.read(a.like, dtype='float32')
    if sr != SR:
        sys.exit('the voice to follow must be at 24 kHz')
    maker.follow(x)
    ear = Ear(a.ear, a.threads or 2) if a.ear else None
    jobs = json.load(open(a.jobs, encoding='utf-8')) if a.jobs else [{'id': '%s-%03d' % (a.bank, i), 'bank': a.bank, 'text': t} for i, t in enumerate(a.lines)]
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    bad = []
    for j in jobs:
        if (out / (j['id'] + '.mp3')).exists():  # (stopped part of the way through: go on from there)
            continue
        print(j['id'], j.get('say') or j['text'], flush=True)
        pcm, note = said(maker, ear, j.get('say') or j['text'], a.takes, j.get('seed', a.seed), a.warm, print)
        j['made'] = note
        if pcm is None:
            bad.append(j['id'])
            print('  NOT GOOD ENOUGH, left out:', note)
            continue
        wav = out / (j['id'] + '.wav')
        soundfile.write(wav, pcm, SR)
        # (the game's takes are 24 kHz mono MP3 with no tags, as make-voices.py writes them)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '%dk' % a.kbps, '-id3v2_version', '0', '-write_xing', '0',
                        str(out / (j['id'] + '.mp3'))], check=True)
        if not a.wav:
            wav.unlink()
        print('  kept take %d, %.2fs' % (note['take'], len(pcm) / SR), flush=True)
    json.dump(jobs, open(out / 'jobs.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(len(jobs) - len(bad), 'made;', len(bad), 'left out', bad)


if __name__ == '__main__':
    sys.exit(main())
