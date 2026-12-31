#!/usr/bin/env python3
"""Speak lines for the game with Kokoro-82M, in a plain American reading or a
transatlantic one (the stage and screen accent of the 1920s and 1930s).

Nothing here runs in the game. It makes recordings on a desk machine:

  pip install kokoro-onnx==0.4.9 soundfile
  pip install onnx praat-parselmouth pyworld "setuptools<80"   # for Tony only (cadence.py; pyworld for his singing)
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
  jersey-v3  Vinny's, since the steward's reference recording of 30 December 2026 ("V03",
         "Finished accent"): all as in jersey, but where jersey says "dis" and "dat" the th
         is a real one, said in exactly the time the d took, so that his timing stays as it
         was; and a stressed T at the head of a word ("Tony", "talk", "time") is tightened
         (cadence.py, `finish`). A line with neither comes out as jersey makes it, sample
         for sample.
  jersey-th  an earlier try (29 December 2026, "Quick th"): the th between a th and a d and
         passed over fast, as Tony's is. Samples only; nothing in the game is made with it.
  jersey Vinny's: American sounds as they are said in North Jersey, with the
         high "aw" of "coffee" and "talk", the tight a of "man" and "bad", a d for
         the th of "them" and "that", "yuman" for "human", "ahrange" for "orange".
         The r after a vowel is kept, as most there keep it now. A word written in
         CAPITALS is leaned on: longer, and stressed.
  wise   Tony's (the steward asked for it on 2026-12-22): the quick, clipped,
         sing-song talk of the towns across the river from New York. The r after a
         vowel goes ("ovah", "heah", "fawty") but not that of "work" and "bird",
         th is a d or a t, the little words are run together ("whaddaya", "outta",
         "ya", "fuh"), and the timing and the tune are made by rule as well. It has
         a file of its own, cadence.py, which says how.

  plain  Tony's since 27 December 2026. The steward heard him put on airs (those
         lines were made by the voice model left to itself, with none of the rules
         of cadence.py for timing and tune) and said: "Use the voice from putting on
         the airs for tony." And then: "He should still have the Jersey accent." So
         his everyday talk has the sounds of 'wise', the accent he dialled in over
         several days, and the model's own timing and tune (Speaker.own in
         cadence.py). 'wise' itself, the same sounds with timing and tune made by
         rule, is kept, and a job that names it still gets it. His put-on lines are
         as they were ('light'), and his singing is cadence.py's still.

  phila  the everyday talk of the town itself and of Philadelphia, sixty miles off, where most
         of its summer people came from: every r is kept, "water" is "wooder", "coffee" and
         "talk" have the high aw, "man", "bad", "half" and "glass" the tight a, and "home" and
         "go" start further forward in the mouth. For the old years (his word of 27 December
         2026: "with the hierarchy of accents, i would try defer to historical accuracy").
  york   the everyday talk of New York and Newark in the same years: the r after a vowel goes
         ("heah", "summah"), but not that of "work" and "bird"; the high aw and the tight a. No
         "dese" and "dose", and no "boid": nobody is the joke.

Which spelling of a sound the model really says higher or rounder was measured,
not guessed (2026-12-22): "coffee" written ʊɔː came out as open as the plain
American vowel (first resonance about 555 Hz against 590), written oə at 470; "bad"
written ɛə at 517, eə at 414. The accents use the second ones.

A voice has two halves: the sound of the throat, and the melody and pace. TUNE
gives a bank the melody of other voices than its throat (Tony's is quicker and
higher than the voices he is made of; Vinny's is a younger man's).

The six local banks are the blends in VOICES.md; --lean moves a blend toward
its British (or second) voice.
"""
import argparse, json, pathlib, re, subprocess, sys

sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from cadence import AW, SONG, WAY, Speaker, shouted, wise
from towns import TOWNS, local

BANKS = {  # bank: (first voice, second voice, share of the first, speed)
    'pier0': ('am_liam', 'bm_george', .78, 1.01), 'pier1': ('af_kore', 'af_aoede', .80, 1.02),
    'pier2': ('bm_daniel', 'am_echo', .72, .97), 'pier3': ('bf_emma', 'af_sarah', .72, .98),
    'pier4': ('am_fenrir', 'am_puck', .56, 1.055), 'pier5': ('af_nova', 'af_jessica', .62, 1.025),
    # the accents of the old years (accent-lines.mjs): the same voices as the pier's
    'posh2': ('bm_daniel', 'am_echo', .72, .95), 'posh3': ('bf_emma', 'af_sarah', .72, .96), 'york0': ('am_liam', 'bm_george', .78, 1.03), 'york1': ('af_kore', 'af_aoede', .80, 1.04),
    'phil4': ('am_fenrir', 'am_puck', .56, 1.05), 'phil5': ('af_nova', 'af_jessica', .62, 1.02),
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
    # Cora, who carries drinks at the Sultana and is off till eight: low, dry, in no hurry
    'cora': ('af_river', 'af_bella', .60, .99),
    # Mr. Vogel, who made the big pipe (1929): an old craftsman from over the ocean
    # the Crumbs at the price board: a quick, bright salesman
    'broker': ('am_puck', 'am_adam', .55, 1.08, ('am_fenrir', .20)),
    'emil': ('bm_fable', 'im_nicola', .62, .93, ('am_santa', .22)),
    # the Deacon, an old egret who fishes the meadows back of town (1987): deep, exact, slow
    'deacon': ('bm_daniel', 'am_onyx', .58, .86, ('am_santa', .18)),
    'host': ('am_liam', 'am_eric', .60, 1.02), 'keeper': ('bm_lewis', 'am_santa', .52, .92), 'barker': ('am_fenrir', 'bm_fable', .60, 1.04),
    'clerk': ('bm_george', 'bm_daniel', .55, .94), 'agent': ('am_adam', 'am_fenrir', .62, 1.03), 'pawn': ('af_bella', None, 1, 1),
}
# the melody half of a voice, where it is not that of the blend above: voices and their shares
TUNE = {'tony': {'am_eric': .65, 'am_fenrir': .20, 'im_nicola': .15}, 'vinny': {'am_michael': .60, 'am_liam': .40},
        'ray': {'am_michael': .60, 'am_echo': .40}, 'rayb': {'am_eric': .50, 'am_michael': .50}}
# a fast talker does not wait at a full stop: how much is left of the pauses inside a take
PAUSE = {'vinny': .85}
# a bank whose takes are stored at a bit rate of its own (Vinny's always were at 48; his kept takes and his new ones are one quality)
KBPS = {'vinny': 48}
# A word a bird says his own way: (the word as his accent spells it, the reading). '\ue010' after a sound is cadence.HOLD: he hangs on it. Only in the voice model's own timing ('plain').
# "departs": "It should stress the d as in dee-parts more and the parts should hang on a little longer like Dee-paartss", and when he had heard it with "dee": "Dee-parts was wrong. It should
# be more like Duhpartss. An open Duh sound" (the steward, 30 December 2026, of "Nobody shoos Tony. Tony departs.")
OWN_WORDS = {'tony': [(r'(?<![^ ])dᵻpˈ\ue00c\ue007ts(?![^ ,.!?…])', 'dˌʌ\ue010pˈ\ue00c' + '\ue010' * 3 + '\ue007ts\ue010')]}
# A whole line he says his own way: its sounds, and how it climbs (`roused` in cadence.py). "Tony's character would be a little more" worked up about it, then how: "ONE Strahw! One time!"
# (the steward, 30 December 2026): the first ONE is hit, "straw" is held, "One time!" comes after it. Of three he chose the least loud ("This is good for emphasis"), with his own Jersey "aw"
# put back in place of an open "ah" ("the before version has the best jersey accent for that aw sound").
OWN_LINES = {'tony': {'ONE straw! One time!': ('wˈʌn' + '\ue010' * 3 + ' stɹˈ\ue004\ue00e\ue010! wˈʌn tˈ\ue008\ue010m!',
                                               dict(stop=.2, crisp=None, up=[(4, 1.1, 1.15), (3, 1.1, 1.1), (5, 1.1, 1.05), (5, 1.1, 1.05)], ring=(3, 1.5)))}}
VOWEL = 'aeiouɑɐɒæəɚɛɜɪɔʊʌᵻ'
MARKS = 'ˈˌː'

# The other lines he blows up over, all by one rule (`shouted` in cadence.py). He heard ten beside the calmer readings: "I like it" (30 December 2026). Only where he is bragging, offended or
# in a panic, about a third of the lines with a word in capitals and a "!": if he blew up at everything, nothing would stand out.
SHOUTS = {'tony': set(json.loads((pathlib.Path(__file__).parent / 'tony-shouts.json').read_text(encoding='utf-8')))}
SHOUT = dict(stop=.15, crisp=None, ring=(3, 1.5))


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


V3 = dict(how=None, slot=True, crisp=dict(cut=1.0))   # Vinny's way in 'jersey-v3' (cadence.py: `own` and `finish`): his th in the time his d took, his T's tightened in full measure   # Vinny's way in 'jersey-v3' (cadence.py, `finish`): the th of "that" and "the" three quarters as long, his T's tightened in full measure
QUICK = dict(how='quick', th=.62)   # Vinny's th in 'jersey-th': the same in-between sound and the same shortening as Tony's (cadence.py, HOW['quick'] and WAY['tony']['th'])


def jersey(ph, th='d'):
    """American sounds as they are said in North Jersey (see the top of this file). th='quick': the th is a real one passed over fast, as Tony's is
    (the steward on Vinny, 29 December 2026: "Quick th"; the archive's own transcribers write no d for th in five readers of North Jersey and New York)."""
    out, first = [], True
    # ("on" and "want" are not "aw" words up there; "dog" is, and the speller does not know it; "orange", "Florida", "forest" have an "ah")
    ph = re.sub(r'(?<![^ ˈˌ])ɔn(?=ð|[ ,.!?…]|$)', 'ɑːn', ph).replace('ɑːnð', 'ɑːn ð')
    ph = re.sub(r'w([ˈˌ]?)ɔː?n(?=t|ə)', r'w\1ɑːn', ph)
    for a, b in AW:
        ph = re.sub(a, b, ph)
    ph = re.sub(r'(fl|f|h|m|b)([ˈˌ]?)ɔː?ɹ(?=ɪdʒ|ɪd|ɪs|ɪb|oʊ|ᵻ|ɪn|ɚ|ə)', r'\1\2ɑːɹ', ph)
    ph = re.sub(r'(?<![^ ])([ˈˌ]?)ɔː?ɹ(?=[ɪᵻ]ndʒ)', r'\1ɑːɹ', ph)
    for i, w in enumerate(ph.split(' ')):
        core = w.strip('ˈˌ,.!?…—"“”;:').replace('ˈ', '').replace('ˌ', '')
        if th == 'keep':   # (a real th where he used to say d, in the d's time: the steward's reference recording of Vinny, 30 December 2026; '\ue001' is cadence.py's mark for a th that has a d beside it)
            if (core in LITTLE or core.startswith('ðæt')) and not (core.startswith('ðeɪ') and i % 2):
                w = w.replace('ð', '\ue001')
        elif th == 'quick':   # (nearest a d where it opens a thought or is leaned on, hardly at all in a passing "the": the marks are cadence.py's MIX)
            w = re.sub('^([ˈˌ]?)ð', lambda m: m.group(1) + ('\ue000' if first or 'ˈ' in w else '\ue001'), w).replace('ð', '\ue001')
            w = re.sub('θ(?=ɪ[nŋ][,.!?…]*$)' if core[:1] != 'θ' else 'θ(?=$)', '\ue002', w).replace('θ', '\ue003')
        elif (core in LITTLE or core.startswith('ðæt')) and not (core.startswith('ðeɪ') and i % 2):  # ("they" goes both ways)
            w = w.replace('ð', 'd')
        first = w[-1:] in ',.!?…—;:'
        w = re.sub(r'ɔː?(?!ː?ɹ)(?!ɪ)', 'oə', w)
        w = re.sub(r'(?<=[ˈˌ])æ(?=(m|n(?!d?ʒ)|f|s|θ|b|d|ɡ|ʃ|v)' + SHUT + ')', 'ɛə', w)
        w = re.sub(r'(?<![ˈˌ])æ(?=(m|n)' + SHUT + ')', 'ɛə', w)
        w = w.replace('hj', 'j')
        out.append(w)
    return ' '.join(out)


def tight(ph):
    """The high "aw" of "coffee" and the tight a of "man" and "half", as Philadelphia and New York both have them."""
    out = []
    ph = re.sub(r'w([ˈˌ]?)ɔː?n(?=t|ə)', r'w\1ɑːn', ph)
    for a, b in AW:
        ph = re.sub(a, b, ph)
    for w in ph.split(' '):
        w = re.sub(r'ɔː?(?!ː?ɹ)(?!ɪ)', 'oə', w)
        w = re.sub(r'(?<=[ˈˌ])æ(?=(m|n(?!d?ʒ)|f|s|θ)' + SHUT + ')', 'ɛə', w)
        out.append(re.sub(r'(?<=[mbl][ˈˌ])æ(?=d' + SHUT + ')', 'ɛə', w))   # ("mad", "bad", "glad": the rest before a d keep the plain a)
    return ' '.join(out)


def phila(ph):
    """The town's own talk, and Philadelphia's, in the old years (see the top of this file)."""
    ph = tight(re.sub(r'w([ˈˌ]?)(ɔː|ɑː|oə)ɾɚ', r'w\1ʊɾɚ', ph))
    return re.sub(r'(?<=[ˈˌ])oʊ(?!l|ɹ)', 'əʊ', ph)   # (not before an l: "old" and "cold" stay at the back)


def york(ph):
    """New York's and Newark's, in the old years: the r after a vowel goes, the t is still tapped. ("On" has the a of "hot" there, and the aw of "dawn" in Philadelphia.)"""
    ph = re.sub(r'(?<![^ ˈˌ])ɔn(?=ð|[ ,.!?…]|$)', 'ɑːn', ph).replace('ɑːnð', 'ɑːn ð')
    ph = tight(ph).replace('ɾ', 'Ɲ')
    ph = re.sub('ɜː?ɹ', 'ɝ', ph)
    return light(ph).replace('Ɲ', 'ɾ').replace('ɝ', 'ɜːɹ')


def sounds(tokenizer, text):
    """American sounds; "comin'" is "coming" with an n (read as it is spelled, it comes out as "commin")."""
    bare = lambda w: w.strip(',.!?…"').replace('ˈ', '').replace('ˌ', '')
    drop = {bare(tokenizer.phonemize(w + 'ing', 'en-us').strip()) for w in re.findall(r"([A-Za-z]+)in'(?![a-z]{2})", text)}
    ph = tokenizer.phonemize(re.sub(r"(?<=[A-Za-z])in'(?![a-z]{2})", 'ing', re.sub(r"(?<=[A-Za-z])in's\b", "ing's", text)), 'en-us').strip()
    ph = local(tokenizer, text, ph)
    ph = ' '.join(re.sub('ɪŋ(?=z?[,.!?…]*$)', 'ɪn', w) if bare(w) in drop or (bare(w)[-1:] == 'z' and bare(w)[:-1] in drop) else w for w in ph.split(' '))
    return re.sub(r'(?<= )ˈeɪ$', 'ɐ', ph)


def leaned(tokenizer, text, mark=''):
    """The sounds of a line in which the words in capitals are stressed and drawn out (and marked, if a mark is given)."""
    ones = 'one two three four five six seven eight nine'.split()
    tens = {2: 'twenty', 3: 'thirty', 7: 'seventy', 8: 'eighty', 9: 'ninety'}
    text = re.sub(r"(?:\b19|')(\d)(\d)\b", lambda m: ('nineteen ' if m.group(0)[0] == '1' else '') + (tens[int(m.group(1))] if int(m.group(1)) > 1 else 'eighteen')
                  + (' ' + ones[int(m.group(2)) - 1] if int(m.group(1)) > 1 and m.group(2) != '0' else ''), text)
    out = []
    for part in re.split(r"(\b[A-Z][A-Z’']*[A-Z]\b[’']?)", text):
        if not part.strip():
            continue
        if re.fullmatch(r"[A-Z’']{2,}", part) and part not in ('TV', 'OK', 'VIP'):
            w = sounds(tokenizer, part.title() if part.title() in TOWNS else part.lower())
            if 'ˈ' not in w:
                w = re.sub('([' + VOWEL + '])', r'ˈ\1', w.replace('ˌ', ''), count=1)
            out.append(re.sub('ˈ([' + VOWEL + '])ː?', r'ˈ\1ː', w, count=1) + mark)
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


def live(text):
    """Two words with one spelling: "she lives here" (as in "give") and "the show is live", "our lives" (as in "five"). The speller mostly
    says the second, so the first is respelled for it. ("They mix up ways of saying live", the steward, 2026-12-27.)"""
    def one(m):
        w, before, after = m.group(0), text[:m.start()].lower(), text[m.end():].lower()
        many = w.lower() == 'lives'
        if many:
            five = re.search(r"\b(my|your|his|her|its|our|their|the|these|those|nine|two|three|many|own|whole|past|other|of|save|saved|people['’]s)\s+$", before)
            five = five and not re.search(r"\b(who|that|he|she|it|one|nobody|everybody|somebody|\w+['’]s \w+)\s+$", before)
        else:
            five = re.match(r"[\s-]+(music|band|show|shows|radio|wire|bait|lobsters?|crabs?|fish|chickens?|ammo|broadcast|acts?|entertainment|on (the )?(air|radio|tv|television)|from|audience|recording)\b", after) \
                or re.search(r"\b(recorded|broadcast|go|goes|going|went|is|it['’]s|it was|was|are|we['’]re|coming to you|this is|a|an|not|taped,?)\s+$", before) \
                or re.search(r',\s*$', before) and after[:1] in ',.!'
        if five:
            return w
        return ('LIVZ' if many else 'LIV') if w.isupper() else ('Livz' if many else 'Liv') if w[0].isupper() else 'livz' if many else 'liv'
    return re.sub(r'\blives?\b', one, text, flags=re.I)


def accent(tokenizer, text, kind):
    text = live(text)
    if kind == 'jersey':
        return jersey(leaned(tokenizer, text))
    if kind == 'jersey-v3':
        return jersey(leaned(tokenizer, text), 'keep')
    if kind == 'jersey-th':
        return jersey(leaned(tokenizer, text), 'quick')
    if kind == 'wise':
        return wise(leaned(tokenizer, text, '+'))
    if kind == 'us':
        return local(tokenizer, text, tokenizer.phonemize(text, 'en-us'))
    if kind == 'light':
        return light(local(tokenizer, text, tokenizer.phonemize(text, 'en-us')))
    if kind == 'plain':
        return wise(leaned(tokenizer, text, '+'))
    if kind in ('phila', 'york'):
        return {'phila': phila, 'york': york}[kind](local(tokenizer, text, tokenizer.phonemize(text, 'en-us')))
    ph = local(tokenizer, text, tokenizer.phonemize(text, 'en-gb'), 'en-gb')
    return ph if kind == 'brit' else ph.replace('əʊ', 'oʊ')


def spaced(ph):
    """A line's sounds as the voice maker's own front door hands them to the model: a space after every mark of punctuation and none before it ('.”' goes in as '. ”').
    Vinny's lines went in that way until 30 December 2026, and his timing hangs on it: so they still do."""
    out = ''
    for part in re.split(r'([.,!?;])', ph):
        part = part.strip()
        if part:
            out += part if part in '.,!?;' else (' ' if out else '') + part
    return out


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
    ap.add_argument('--accent', default='mid', choices=['us', 'light', 'plain', 'mid', 'brit', 'jersey', 'jersey-th', 'jersey-v3', 'wise', 'phila', 'york'])
    ap.add_argument('--lean', type=float, default=0.0, help='move the blend this far toward its second voice (0 to 1)')
    ap.add_argument('--speed', type=float, default=None, help='pace; the bank has its own')
    ap.add_argument('--out', required=True)
    ap.add_argument('--jobs', help='a JSON list of {"id","bank","accent","lean","speed","text"} instead of lines on the command line')
    ap.add_argument('--kbps', type=int, default=64, help='bit rate of the MP3 takes (a bank in KBPS has its own)')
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
    speaker = Speaker(a.model, kokoro.tokenizer, a.threads) if any(j['bank'] in WAY or j['accent'] in ('jersey-th', 'jersey-v3') for j in jobs) else None
    out = pathlib.Path(a.out)
    out.mkdir(parents=True, exist_ok=True)
    for j in jobs:
        if a.jobs and (out / (j['id'] + '.mp3')).exists():  # (stopped part of the way through: go on from there)
            continue
        ph = '(sung)' if j['text'] in SONG else accent(tokenizer, j.get('say') or j['text'], j['accent'])
        voice, speed = style(kokoro, j['bank'], j.get('lean') or 0.0)
        pace = (j.get('speed') or speed) * (j.get('rate') or 1)
        if j['text'] in SONG:
            pcm, sr = speaker.sing(j['text'], voice)
        elif j['bank'] in WAY and j['accent'] == 'wise' and not j.get('swell'):   # (the rule-made way of talking, only where a job asks for it: see 'plain' at the top)
            way = WAY[j['bank']]
            pcm, sr = speaker.say(ph, voice, dict(way, pace=way['pace'] * pace / speed))
        elif j['bank'] in WAY and j['accent'] == 'plain':   # (his accent, in the voice model's own timing and tune)
            for word, reading in OWN_WORDS.get(j['bank'], ()):
                ph = re.sub(word, reading, ph)
            ph, more = OWN_LINES.get(j['bank'], {}).get(j['text'], (ph, {}))
            if j['text'] in SHOUTS.get(j['bank'], ()):
                ph, up = shouted(ph)
                more = dict(SHOUT, up=up)
            pcm, sr = speaker.own(ph, voice, pace, dict(WAY[j['bank']], **more))
        elif j['accent'] == 'jersey-v3':   # (the voice model's own timing and tune; a real th in the time his d took; his T's tightened. A line with neither comes out as 'jersey' makes it, sample for sample)
            pcm, sr = speaker.own(spaced(ph), voice, pace, V3, rest=False)
        elif j['accent'] == 'jersey-th':   # (the voice model's own timing and tune, nothing bent: only the th is made between two sounds and passed over fast)
            pcm, sr = speaker.own(ph, voice, pace, QUICK, rest=False)
        else:
            pcm, sr = kokoro.create(ph, voice=voice, speed=pace, is_phonemes=True)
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
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(wav), '-ar', '24000', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '%dk' % KBPS.get(j['bank'], a.kbps), '-id3v2_version', '0', '-write_xing', '0',
                        str(out / (j['id'] + '.mp3'))], check=True)
        wav.unlink()
        print(j['id'], '%.2fs' % (len(pcm) / sr), ph)
    json.dump(jobs, open(out / 'jobs.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    sys.exit(main())
