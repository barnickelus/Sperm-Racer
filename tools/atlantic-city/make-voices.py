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

The six local banks are the blends in VOICES.md; --lean moves a blend toward
its British (or second) voice.
"""
import argparse, json, pathlib, re, subprocess, sys

BANKS = {  # bank: (first voice, second voice, share of the first, speed)
    'pier0': ('am_liam', 'bm_george', .78, 1.01), 'pier1': ('af_kore', 'af_aoede', .80, 1.02),
    'pier2': ('bm_daniel', 'am_echo', .72, .97), 'pier3': ('bf_emma', 'af_sarah', .72, .98),
    'pier4': ('am_fenrir', 'am_puck', .56, 1.055), 'pier5': ('af_nova', 'af_jessica', .62, 1.025),
    'local_m': ('am_michael', None, 1, 1), 'local_f': ('af_heart', None, 1, 1),
    'finch': ('am_echo', None, 1, 1), 'don': ('am_michael', None, 1, 1),
}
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


def accent(tokenizer, text, kind):
    if kind == 'us':
        return tokenizer.phonemize(text, 'en-us')
    if kind == 'light':
        return light(tokenizer.phonemize(text, 'en-us'))
    ph = tokenizer.phonemize(text, 'en-gb')
    return ph if kind == 'brit' else ph.replace('əʊ', 'oʊ')


def style(kokoro, bank, lean=0.0):
    first, second, share, speed = BANKS[bank]
    a = kokoro.get_voice_style(first)
    if second is None:
        return a, speed
    share = max(0.0, min(1.0, share - lean))
    return a * share + kokoro.get_voice_style(second) * (1 - share), speed


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--model', required=True)
    ap.add_argument('--voices', required=True)
    ap.add_argument('--bank', default='pier0', choices=sorted(BANKS))
    ap.add_argument('--accent', default='mid', choices=['us', 'light', 'mid', 'brit'])
    ap.add_argument('--lean', type=float, default=0.0, help='move the blend this far toward its second voice (0 to 1)')
    ap.add_argument('--speed', type=float, default=None, help='pace; the bank has its own')
    ap.add_argument('--out', required=True)
    ap.add_argument('--jobs', help='a JSON list of {"id","bank","accent","lean","speed","text"} instead of lines on the command line')
    ap.add_argument('--kbps', type=int, default=64, help='bit rate of the MP3 takes')
    ap.add_argument('--trim', action='store_true', help='cut the silence before and after each take')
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
    kokoro = Kokoro(a.model, a.voices)
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for j in jobs:
        ph = accent(tokenizer, j.get('say') or j['text'], j['accent'])
        voice, speed = style(kokoro, j['bank'], j.get('lean') or 0.0)
        pcm, sr = kokoro.create(ph, voice=voice, speed=j.get('speed') or speed, is_phonemes=True)
        if a.trim:  # keep a breath before the first sound and after the last
            import numpy
            loud = numpy.flatnonzero(numpy.abs(pcm) > 0.004)
            if len(loud):
                pcm = pcm[max(0, loud[0] - int(.03 * sr)):min(len(pcm), loud[-1] + int(.09 * sr))]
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
