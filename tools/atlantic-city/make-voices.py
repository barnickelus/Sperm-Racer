#!/usr/bin/env python3
"""Speak lines for the game with Kokoro-82M, in a plain American reading or a
transatlantic one (the stage and screen accent of the 1920s and 1930s).

Nothing here runs in the game. It makes recordings on a desk machine:

  pip install kokoro-onnx==0.4.9 soundfile
  # model and voices: https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
  python3 tools/atlantic-city/make-voices.py --model kokoro-v1.0.onnx --voices voices-v1.0.bin \
      --bank pier0 --accent mid --out out/ "Let's take a rolling chair, darling."

How the accent is made. The model speaks from a spelling of sounds, not of
letters, so the accent is chosen before the voice is: the same American voice
is handed British sounds where the old stage accent used them.

  us     the reading the game shipped with: American sounds.
  light  American vowels, but no r after a vowel ("dahling", "heah") and a
         crisp t where an American taps it ("better", "water").
  mid    the stage accent proper: no r after a vowel, crisp t, the broad a of
         "can't", "rather" and "half", the rounded o of "hot" and the y-glide of
         "new" and "Tuesday", but the American "oh" of "stroll" and "gold".
  brit   the same sounds with the British "oh" too, for comparison.
  jersey Vinny's: American sounds as they are said in North Jersey, with the
         high "aw" of "coffee" and "talk", the tight a of "man" and "bad", a d for
         the th of "them" and "that", "yuman" for "human", "ahrange" for "orange".
         The r after a vowel is kept, as most there keep it now. A word written in
         CAPITALS is leaned on: longer, and stressed.
  thick  Tony's, since the steward asked for more of it (2026-12-22): all of the
         above, and the r after a vowel goes ("ovah", "heah", "fawty", but "over
         it" keeps it), every th of "the", "mother" and "they" is a d and that of
         "with" and "nothing" a t, "bad" is nearly "be-ad", "down" is "dæown",
         "time" leans toward "toime", and the little words are swallowed ("ya",
         "fuh", "a" for "of").

Which spelling of a sound the model really says higher or rounder was measured,
not guessed (2026-12-22): "coffee" written ʊɔː came out as open as the plain
American vowel (first resonance about 555 Hz against 590), written oə at 470; "bad"
written ɛə at 517, eə at 414; "time" is backed by ɒɪ. The accents use the second ones.

A voice has two halves: the sound of the throat, and the melody and pace. TUNE
gives a bank the melody of other voices than its throat (Tony's is quicker and
higher than the voices he is made of; Vinny's is a younger man's).

The six local banks are the blends in VOICES.md; --lean moves a blend toward
its British (or second) voice.
"""
import argparse, json, pathlib, re, subprocess, sys

BANKS = {  # bank: (first voice, second voice, share of the first, speed)
    'pier0': ('am_liam', 'bm_george', .78, 1.01), 'pier1': ('af_kore', 'af_aoede', .80, 1.02),
    'pier2': ('bm_daniel', 'am_echo', .72, .97), 'pier3': ('bf_emma', 'af_sarah', .72, .98),
    'pier4': ('am_fenrir', 'am_puck', .56, 1.055), 'pier5': ('af_nova', 'af_jessica', .62, 1.025),
    'local_m': ('am_michael', None, 1, 1), 'local_f': ('af_heart', None, 1, 1),
    # (a fifth part: a little of a third voice, over the two)
    'tony': ('am_fenrir', 'am_liam', .523, 1.27, ('im_nicola', .12)), 'vinny': ('am_michael', 'am_liam', .667, 1.07, ('im_nicola', .10)),
    'finch': ('am_echo', None, 1, 1),
    # the Don's family, the Captain of the skuas, and the pigeons (flock-lines.mjs lists what they say)
    'don': ('am_onyx', 'bm_george', .60, .84, ('im_nicola', .24)), 'nicky': ('am_fenrir', 'am_adam', .55, .96, ('im_nicola', .10)),
    'sal': ('am_puck', 'am_liam', .62, 1.17, ('im_nicola', .10)), 'augie': ('bm_lewis', 'am_eric', .45, 1.02, ('im_nicola', .22)),
    'skuaboss': ('am_adam', 'bm_lewis', .60, .92), 'pgn_a': ('am_echo', 'am_santa', .62, .99), 'pgn_b': ('af_sarah', 'af_nova', .55, 1.04, ('if_sara', .15)),
    'crew': ('am_puck', 'bm_fable', .60, 1.10),
    # the boys who sell the papers in 1929 (a man's voice and a girl's, half and half)
    'boy': ('am_puck', 'af_jessica', .25, .96),
    # the people of the story (story-lines.mjs lists what they say; the clerk in his window is 'finch', the pawnbroker 'pawn')
    'mac': ('am_santa', 'am_onyx', .50, .90), 'dee': ('af_kore', 'af_nova', .58, .93), 'wren': ('bf_isabella', 'af_heart', .46, 1.0),
    'robin': ('af_heart', 'af_jessica', .58, 1.04), 'walter': ('am_michael', 'bm_george', .62, .95), 'guide': ('am_echo', 'am_puck', .52, 1.03),
    # Dottie, who feeds the birds; Ray, who talks about doors; and Ray at twenty-eight, on the door of the Sultana Palace
    'dot': ('af_alloy', 'bf_lily', .50, 1.0), 'ray': ('am_michael', 'am_santa', .5625, .92, ('am_onyx', .20)), 'rayb': ('am_eric', 'am_michael', .55, 1.02),
    'host': ('am_liam', 'am_eric', .60, 1.02), 'keeper': ('bm_lewis', 'am_santa', .52, .92), 'barker': ('am_fenrir', 'bm_fable', .60, 1.04),
    'clerk': ('bm_george', 'bm_daniel', .55, .94), 'agent': ('am_adam', 'am_fenrir', .62, 1.03), 'pawn': ('af_bella', None, 1, 1),
}
# the melody half of a voice, where it is not that of the blend above: voices and their shares
TUNE = {'tony': {'am_eric': .65, 'am_fenrir': .20, 'im_nicola': .15}, 'vinny': {'am_michael': .60, 'am_liam': .40},
        'ray': {'am_michael': .60, 'am_echo': .40}, 'rayb': {'am_eric': .50, 'am_michael': .50}}
# a fast talker does not wait at a full stop: how much is left of the pauses inside a take
PAUSE = {'tony': .55, 'vinny': .85}
VOWEL = 'aeiouɑɐɒæəɚɛɜɪɔʊʌᵻ'
MARKS = 'ˈˌː'


def light(ph):
    """American sounds with the r dropped after a vowel and the tapped t made crisp."""
    ph = ph.replace('ɾ', 't')
    out = []
    for i, c in enumerate(ph):
        rest = ph[i + 1:].lstrip(MARKS)
        if c == 'ɚ':  # "er": a plain uh, with the r kept only to link into a vowel
            out.append('əɹ' if rest[:1] in VOWEL and rest[:1] else 'ə')
        elif c == 'ɹ':
            before = ''.join(out).rstrip(MARKS)[-1:]
            # an r is said before a vowel (in the word, or linking to the next word); otherwise dropped
            nxt = rest[1:].lstrip(MARKS) if rest[:1] == ' ' else rest
            if before in VOWEL and before and not (nxt[:1] in VOWEL and nxt[:1]):
                if before in 'ɪɛʊ':
                    out.append('ə')  # "here" = hee-uh, "there" = theh-uh
            else:
                out.append(c)
        else:
            out.append(c)
    return ''.join(out)


LITTLE = {'ðə': 'də', 'ðɪ': 'di', 'ðæt': 'dæt', 'ðæts': 'dæts', 'ðɛm': 'dɛm', 'ðɪs': 'dɪs', 'ðoʊz': 'doʊz', 'ðiːz': 'diz', 'ðɛɹ': 'dɛɹ', 'ðɛɹz': 'dɛɹz', 'ðɛn': 'dɛn', 'ðeɪ': 'deɪ', 'ðeɪɹ': 'deɪɹ'}
SHUT = '(?![ˈˌ]?[' + VOWEL + '])'  # a consonant that closes the syllable: no vowel after it


def jersey(ph):
    """American sounds as they are said in North Jersey (see the top of this file)."""
    out = []
    # ("on" and "want" are not "aw" words up there; "dog" is, and the speller does not know it; "orange", "Florida", "forest" have an "ah")
    ph = re.sub(r'(?<![^ ˈˌ])ɔn(?=ð|[ ,.!?…]|$)', 'ɑːn', ph).replace('ɑːnð', 'ɑːn ð')
    ph = re.sub(r'w([ˈˌ]?)ɔː?n(?=t|ə)', r'w\1ɑːn', ph)
    for a, b in AW:
        ph = re.sub(a, b, ph)
    ph = re.sub(r'(fl|f|h|m|b)([ˈˌ]?)ɔː?ɹ(?=ɪdʒ|ɪd|ɪs|ɪb|oʊ|ᵻ|ɪn|ɚ|ə)', r'\1\2ɑːɹ', ph)
    ph = re.sub(r'(?<![^ ])([ˈˌ]?)ɔː?ɹ(?=[ɪᵻ]ndʒ)', r'\1ɑːɹ', ph)
    for i, w in enumerate(ph.split(' ')):
        core = w.strip('ˈˌ,.!?…—"“”;:').replace('ˈ', '').replace('ˌ', '')
        if (core in LITTLE or core.startswith('ðæt')) and not (core.startswith('ðeɪ') and i % 2):  # ("they" goes both ways)
            w = w.replace('ð', 'd')
        w = re.sub(r'ɔː?(?!ː?ɹ)(?!ɪ)', 'oə', w)
        w = re.sub(r'(?<=[ˈˌ])æ(?=(m|n(?!d?ʒ)|f|s|θ|b|d|ɡ|ʃ|v)' + SHUT + ')', 'ɛə', w)
        w = re.sub(r'(?<![ˈˌ])æ(?=(m|n)' + SHUT + ')', 'ɛə', w)
        w = w.replace('hj', 'j')
        out.append(w)
    return ' '.join(out)


WEAK = {'juː': 'jə', 'ɛənd': 'ən', 'jʊ': 'jə', 'jʊɹ': 'jə', 'joːɹ': 'jə', 'jɔːɹ': 'jə', 'fɔːɹ': 'fə', 'fɚ': 'fə', 'ʌv': 'ə', 'ɔv': 'ə', 'ænd': 'ən', 'ɐnd': 'ən', 'tuː': 'tə', 'tʊ': 'tə', 'bɪkʌz': 'kəz', 'bɪkɔz': 'kəz', 'aʊɚ': 'ɑː', 'oʊɹ': 'ɔə'}
STOP = {'wɪð': 'wɪt', 'wɪθ': 'wɪt', 'nʌθɪn': 'nʌtɪn', 'nʌθɪŋ': 'nʌtɪn', 'ɛvɹɪθɪŋ': 'ɛvɹitɪn', 'ɛvɹɪθɪn': 'ɛvɹitɪn', 'ɛvɹiθɪn': 'ɛvɹitɪn', 'sʌmθɪŋ': 'sʌmtɪn', 'sʌmθɪn': 'sʌmtɪn', 'ɛnɪθɪŋ': 'ɛnitɪn', 'ɛnɪθɪn': 'ɛnitɪn', 'ɛniθɪn': 'ɛnitɪn'}


# words the American speller gives a plain "ah" and the shore says with its "aw": dog, office, off, chocolate, across, gone, sausage, wrong
AW = [(r'(?<![^ ])([ˈˌ]?)d([ˈˌ]?)ɑːɡ', r'\1d\2ɔːɡ'), (r'ɑːf(?=ɪs|[ ,.!?…]|$)', 'ɔːf'), ('tʃˈɑːkl', 'tʃˈɔːkl'), (r'kɹ([ˈˌ]?)ɑːs', r'kɹ\1ɔːs'),
      (r'ɡ([ˈˌ]?)ɑːn(?=[ ,.!?…]|$)', r'ɡ\1ɔːn'), (r'kˈɑːfi', 'kˈɔːfi'), (r'(?<=[lsɹ])([ˈˌ]?)ɑːŋ', r'\1ɔːŋ'), (r'(?<=[blkmt])([ˈˌ]?)ɑːs(?=[ ,.!?…]|t?$)', r'\1ɔːs')]


def thick(ph):
    """jersey(), and everything on top of it (see the top of this file)."""
    out = []
    words = jersey(ph).split(' ')
    for i, w in enumerate(words):
        end = re.search(r'[,.!?…—"“”;:]*$', w).group(0)
        body = w[:len(w) - len(end)] if end else w
        core = body.replace('ˈ', '').replace('ˌ', '')
        nxt = words[i + 1].lstrip(MARKS)[:1] if i + 1 < len(words) and not end else ''
        # the little words are swallowed, unless they are leaned on or stand last
        if core in WEAK and 'ˈ' not in body and nxt and not (core in ('ʌv', 'ɔv', 'tuː', 'tʊ', 'fɔːɹ', 'fɚ', 'jʊɹ', 'jɔːɹ', 'joːɹ') and nxt in VOWEL):
            body = WEAK[core]
        if core in STOP:
            at = 'ˈ' if 'ˈ' in body else 'ˌ' if 'ˌ' in body else ''
            k = re.search('[' + VOWEL + ']', STOP[core]).start()
            body = STOP[core][:k] + at + STOP[core][k:]
        body = body.replace('ð', 'd')
        # no r after a vowel, but one that links to a vowel after it stays
        got = ''
        for j, c in enumerate(body):
            rest = body[j + 1:].lstrip(MARKS)[:1] or nxt
            before = got.rstrip(MARKS)[-1:]
            if c == 'ɚ':
                got += 'əɹ' if rest and rest in VOWEL else 'ə'
            elif c == 'ɹ' and before and before in VOWEL + 'oe' and not (rest and rest in VOWEL):
                got += 'ə' if before in 'ɪɛʊoeɔ' or got.endswith('ɔː') else ''
            else:
                got += c
        body = re.sub('ɔː?ə', 'oə', got).replace('ɛə', 'eə')
        body = re.sub('aʊ', 'æʊ', body)
        body = re.sub('aɪ', 'ɒɪ' if 'ˈ' in body else 'ɑɪ', body)  # (only where it is leaned on: "my ma" has to stay "my ma")
        out.append(body + end)
    return ' '.join(out)


def sounds(tokenizer, text):
    """American sounds; "comin'" is "coming" with an n (read as it is spelled, it comes out as "commin")."""
    bare = lambda w: w.strip(',.!?…"').replace('ˈ', '').replace('ˌ', '')
    drop = {bare(tokenizer.phonemize(w + 'ing', 'en-us').strip()) for w in re.findall(r"([A-Za-z]+)in'(?![a-z]{2})", text)}
    ph = tokenizer.phonemize(re.sub(r"(?<=[A-Za-z])in'(?![a-z]{2})", 'ing', re.sub(r"(?<=[A-Za-z])in's\b", "ing's", text)), 'en-us').strip()
    ph = ' '.join(re.sub('ɪŋ(?=z?[,.!?…]*$)', 'ɪn', w) if bare(w) in drop or (bare(w)[-1:] == 'z' and bare(w)[:-1] in drop) else w for w in ph.split(' '))
    return re.sub(r'(?<= )ˈeɪ$', 'ɐ', ph)


def leaned(tokenizer, text):
    """The sounds of a line in which the words in capitals are stressed and drawn out."""
    ones = 'one two three four five six seven eight nine'.split()
    tens = {2: 'twenty', 3: 'thirty', 7: 'seventy', 8: 'eighty', 9: 'ninety'}
    text = re.sub(r"(?:\b19|')(\d)(\d)\b", lambda m: ('nineteen ' if m.group(0)[0] == '1' else '') + (tens[int(m.group(1))] if int(m.group(1)) > 1 else 'eighteen')
                  + (' ' + ones[int(m.group(2)) - 1] if int(m.group(1)) > 1 and m.group(2) != '0' else ''), text)
    out = []
    for part in re.split(r"(\b[A-Z][A-Z’']*[A-Z]\b[’']?)", text):
        if not part.strip():
            continue
        if re.fullmatch(r"[A-Z’']{2,}", part) and part not in ('TV', 'OK'):
            w = sounds(tokenizer, part.lower())
            if 'ˈ' not in w:
                w = re.sub('([' + VOWEL + '])', r'ˈ\1', w.replace('ˌ', ''), count=1)
            out.append(re.sub('ˈ([' + VOWEL + '])ː?', r'ˈ\1ː', w, count=1))
        elif re.fullmatch(r'[\s,.!?…—-]+', part):
            out.append(part.strip() + '\0')  # punctuation belongs to the word before it
        else:
            lead = re.match(r'[\s]*([,.!?…]*)', part).group(1)
            rest = part.strip()[len(lead):].strip()
            if lead:
                out.append(lead + '\0')
            if rest:
                out.append(sounds(tokenizer, rest))
    ph = ''
    for w in out:
        ph += w[:-1] if w.endswith('\0') else (' ' if ph else '') + w
    return ph


def accent(tokenizer, text, kind):
    if kind == 'jersey':
        return jersey(leaned(tokenizer, text))
    if kind == 'thick':
        return thick(leaned(tokenizer, text))
    if kind == 'us':
        return tokenizer.phonemize(text, 'en-us')
    if kind == 'light':
        return light(tokenizer.phonemize(text, 'en-us'))
    ph = tokenizer.phonemize(text, 'en-gb')
    return ph if kind == 'brit' else ph.replace('əʊ', 'oʊ')


def brisk(pcm, sr, keep):
    """The pauses inside a take, cut to this share of what they were (never under a tenth of a second)."""
    import numpy
    n = int(.01 * sr)
    still = [float(numpy.sqrt(numpy.mean(pcm[i:i + n] ** 2))) < .006 for i in range(0, len(pcm) - n, n)]
    out, i, at = [], 0, 0
    while i < len(still):
        j = i
        while j < len(still) and still[j] == still[i]:
            j += 1
        if still[i] and i > 0 and j < len(still) and j - i > 13:
            left = max(10, int((j - i) * keep))
            a, b = (i + left // 2) * n, (j - (left - left // 2)) * n
            out.append(pcm[at:a])
            at = b
        i = j
    return numpy.concatenate(out + [pcm[at:]])


def style(kokoro, bank, lean=0.0):
    v, speed = blend(kokoro, bank, lean)
    if bank in TUNE:
        v = v.copy()
        v[..., 128:] = sum(kokoro.get_voice_style(n) * w for n, w in TUNE[bank].items())[..., 128:]
    return v, speed


def blend(kokoro, bank, lean=0.0):
    first, second, share, speed = BANKS[bank][:4]
    a = kokoro.get_voice_style(first)
    if second is None:
        return a, speed
    share = max(0.0, min(1.0, share - lean))
    v = a * share + kokoro.get_voice_style(second) * (1 - share)
    if len(BANKS[bank]) > 4:
        third, part = BANKS[bank][4]
        v = v * (1 - part) + kokoro.get_voice_style(third) * part
    return v, speed


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--model', required=True)
    ap.add_argument('--voices', required=True)
    ap.add_argument('--bank', default='pier0', choices=sorted(BANKS))
    ap.add_argument('--accent', default='mid', choices=['us', 'light', 'mid', 'brit', 'jersey', 'thick'])
    ap.add_argument('--lean', type=float, default=0.0, help='move the blend this far toward its second voice (0 to 1)')
    ap.add_argument('--speed', type=float, default=None, help='pace; the bank has its own')
    ap.add_argument('--out', required=True)
    ap.add_argument('--jobs', help='a JSON list of {"id","bank","accent","lean","speed","text"} instead of lines on the command line')
    ap.add_argument('--kbps', type=int, default=64, help='bit rate of the MP3 takes')
    ap.add_argument('--trim', action='store_true', help='cut the silence before and after each take')
    ap.add_argument('--threads', type=int, default=0, help='processor threads (1, when several of these run side by side)')
    ap.add_argument('--spell', action='store_true', help='only print how each line is spelled as sounds')
    ap.add_argument('lines', nargs='*')
    a = ap.parse_args()
    from kokoro_onnx import Kokoro
    from kokoro_onnx.tokenizer import Tokenizer
    import soundfile
    tokenizer = Tokenizer()
    jobs = json.load(open(a.jobs, encoding='utf-8')) if a.jobs else [
        {'id': '%s-%s-%02d' % (a.bank, a.accent, i), 'bank': a.bank, 'accent': a.accent, 'lean': a.lean, 'speed': a.speed, 'text': t}
        for i, t in enumerate(a.lines)]
    if a.spell:
        for j in jobs:
            print(j['accent'].ljust(6), j['text'], '→', accent(tokenizer, j['text'], j['accent']))
        return
    if a.threads:
        import onnxruntime
        opt = onnxruntime.SessionOptions()
        opt.intra_op_num_threads = a.threads
        opt.inter_op_num_threads = 1
        kokoro = Kokoro.from_session(onnxruntime.InferenceSession(a.model, opt, providers=['CPUExecutionProvider']), a.voices)
    else:
        kokoro = Kokoro(a.model, a.voices)
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for j in jobs:
        if a.jobs and (out / (j['id'] + '.mp3')).exists():  # (stopped part of the way through: go on from there)
            continue
        ph = accent(tokenizer, j.get('say') or j['text'], j['accent'])
        voice, speed = style(kokoro, j['bank'], j.get('lean') or 0.0)
        pcm, sr = kokoro.create(ph, voice=voice, speed=(j.get('speed') or speed) * (j.get('rate') or 1), is_phonemes=True)
        if a.trim:  # keep a breath before the first sound and after the last
            import numpy
            loud = numpy.flatnonzero(numpy.abs(pcm) > 0.004)
            if len(loud):
                pcm = pcm[max(0, loud[0] - int(.03 * sr)):min(len(pcm), loud[-1] + int(.09 * sr))]
        if j['bank'] in PAUSE:
            pcm = brisk(pcm, sr, PAUSE[j['bank']])
        wav = out / (j['id'] + '.wav')
        soundfile.write(wav, pcm, sr)
        # The game's takes are 24 kHz mono MP3.
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '%dk' % a.kbps, '-id3v2_version', '0', '-write_xing', '0',
                        str(out / (j['id'] + '.mp3'))], check=True)
        wav.unlink()
        print(j['id'], '%.2fs' % (len(pcm) / sr), ph)
    json.dump(jobs, open(out / 'jobs.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    sys.exit(main())
