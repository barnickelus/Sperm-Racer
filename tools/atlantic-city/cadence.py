#!/usr/bin/env python3
"""Tony's way of talking: the accent, and the timing and tune of a quick, clipped,
sing-song talker from the towns across the river from New York.

The steward asked for it on 2026-12-22: "Tony's jersey accent isn't right, the
cadence needs work"; a fast wise-guy way of talking, "but not as aggressive". It
is a manner of speaking, made by rule. No actor's voice is copied, and no lines.

make-voices.py uses this for every bank that is in WAY. Nothing here runs in the
game. Left to itself the voice model gives every sentence the same tune, high at
the start and sinking to the end. So the model is cut in three (needs `pip
install onnx`; done once, kept beside the model file), and between the parts the
lengths and the melody it chose are bent:

  A  sounds                      -> how long each one lasts
  B  sounds and lengths          -> melody (Hz) and strength
  C  melody, strength and sounds -> the voice

Put together with nothing changed, the parts give the whole model's output to the
last bit (`python3 cadence.py MODEL VOICES` checks it).

The rules, for each thought (a stretch between two marks):
  - One word carries it: the last one in CAPITALS, or else the last stressed one.
    It is drawn out, louder, and the tune jumps up on it.
  - Everything before it is hurried and everything after it clipped. The first
    beat is high.
  - The last thought falls off its word, steeply. The ones before it go up and down
    by turns. A question climbs; "what" and "who" start high and lift at the end.
  - A name called at the end ("..., Vin.") hangs off the thought, low and quick.
  - Hardly a pause between thoughts, but a beat before a short last one.

What was measured (2026-12-22): the voice runs ahead of the places the lengths give
by about 60 ms, so what is wanted of a sound is asked 60 ms earlier (LEAD); and the
strength track follows the loudness heard at 0.9 and tells where a voice stops.
A pause shorter than the model would have made is hummed through, so it is made
silent (hush).
"""
import pathlib
import re
import sys

import numpy as np

import warnings
warnings.filterwarnings('ignore', category=RuntimeWarning)
WAY = {'tony': dict(
    how='quick', th=.62,                           # how strong the accent is (HOW, below: 'thick' with a quick real th); he chose the strongest of three, "3 is the best. Slow it down 5 %" (2026-12-23)
    slow=1.05,                                     # ... and all of it, pauses too, 5% slower than the rest of these numbers make it
    pace=1.28,                                     # over the model's own speed
    slack=1.4,                                     # spoken this much slower and drawn together afterwards: the model slurs when hurried
    punch=1.25, nuc=1.5, lean=1.75,                # the word that carries it: its first consonant, its vowel, its vowel when in capitals
    str=1.0, weak=.76, tail=.85,                   # other stressed vowels, the small ones before, the small ones after
    glide=1.5, open=1.2,                           # the "uh" that a drawled vowel and a lost r end in; the long "ah" and "I"
    comma=.05, gap=.12, beat=.26,                  # pauses, seconds
    most=7.0, word=.16, each=.17,                  # at most so many syllables a second in a thought; a thought of a few syllables: so long, and so much for each
    own=.8, high=5, low=-1.5, peak=9.5, more=2, fall=6, rise=5.5, ask=9,  # the tune, in half steps (own: how much of the model's own is kept)
    floor=10, roof=14, key=1.06, loud=.35,
    wide=1.13,
    crisp=dict(cut=.7),                            # the steward's reference recordings of 30 December 2026 (see `finish`, below): a stressed T at the head of a word tightened, a little less than Vinny's
    stop=.1,                                       # ... a beat between two sentences of one line: the whole pause, in seconds. He chose it by ear on 30 December 2026 ("the pauses shorter still", against 0.15 as in the reference, which he found "a little choppy"): the voice hardly stops, "HEY!" runs on into "You". Three or more stops in a line share two beats
    echo=.14,                                      # ... a beat where he says a thing twice over and builds on it ("You shoo him, | you shoo ME"): chosen with it (the reference has 0.2 s)
    turn=dict(soft=1.8))}                          # ... and "a softer turn back to Vinny" at the end of a line (", Vin!"): his name said that many dB softer. (No silence is let in before it: after one, "Vin" is heard as "bin".)                                    # his own way (Speaker.own): the rise and fall of the model's tune made wider about its middle. "Give Tony's new voice vocal range 10% more range" (the steward, 2026-12-27): the voice follows a widened tune by about three quarters, so 1.13 here is 10% as heard (measured on 60 lines: spread 1.100, low to high 1.096, the middle where it was)
LEAD = .06
ROOF = 62.   # (singing: as high as he gets with ease, in half steps, 60 the middle C; his talk lies round 49)

VOWEL = 'aeiouɑɐɒæəɚɛɜɪɔʊʌᵻAIOWY'
MARKS = 'ˈˌː'
STOPS = ',.!?…—;:"“”'
SHUT = '(?![ˈˌ]?[' + VOWEL + '])'  # a consonant that closes the syllable
END = r'(?=[+ ,.!?…]|$)'

# ------------------------------------------------------------------ the accent
# "The d sounds are off and it doesnt really sound like a New Jersey accent" (the steward, 2026-12-22): every th was a plain
# hard d, and nearly every r after a vowel was gone. Measured against a man from Newark (International Dialects of English
# Archive, dialectsarchive.com, "New Jersey 3"; for study only, nothing of his voice is used), a recogniser of sounds heard his
# th at the start of a word as th 82 times in 100, as n 12 (after an n) and as d once; Tony's as d 57 times. He says his r's.
# "Try dialing in tony's accent some more" (the steward, 2026-12-23): six men from Newark, Cranford, Brooklyn and Long Island set
# beside five from Colorado, Missouri, Oregon and Washington, all reading the same passage (same archive, for study only). What sets
# the six apart, against each speaker's own middle: "aw" is higher and further back and ends in "uh" (Tony's closed, like "oh");
# "out" and "town" start further forward (his further back than either group's); "I" starts further back. His stressed and
# small vowels were also more even in length than most of either group's. Each spelling below was tried on him and measured. How often
# the six say an r after a vowel could not be measured (the third resonance would not show it even in "work"): "pahk" and "ovuh"
# go by what is written of Newark and New York, and by his ear.
# "Go" and "goose", which had looked wrong beside one man, do not set the six apart, and were let be.
# Sounds the model has no letter for are made between two that it has: (the one, the other, and which of HOW says how far over)
HOLD, HELD = '\ue010', 1.3   # a mark after a sound: he hangs on it (each mark, a third longer). For a word that has a reading of its own (make-voices.py, OWN_WORDS)
MIX = {'\ue000': ('ð', 'd', 'th'), '\ue001': ('ð', 'd', 'the'), '\ue002': ('θ', 't', 'th'), '\ue003': ('θ', 't', 'the'), '\ue004': ('o', 'ʊ', 'aw'), '\ue005': ('æ', 'e', 'a'),
       '\ue006': ('ɚ', 'ə', 'er'), '\ue007': ('ɹ', 'ə', 'r'), '\ue008': ('I', 'Y', 'i'), '\ue00a': ('W', 'æ', 'ow'), '\ue00c': ('ɑ', 'ɔ', 'ar'), '\ue00d': ('ɑ', 'a', 'ah'), '\ue00e': ('ə', 'ʌ', 'uh')}
# "The Th isn't a D sound, but a sped up TH sound, and it can go high and nasally or drop lower out of the diaphragm" (the steward,
# 2026-12-27): so in 'quick', his way now, the th is a real one with only a breath of the d or t left in it, and is passed over fast
# (P['th']: how much of its length is kept); and a thought may be thrown up into the nose or dropped into the chest (REG, below).
HOW = {'light': dict(th=.55, the=.30, aw=0, uh=0, a=.30, er=.40, r=.30, i=0, ow=.20, ar=0, ah=.20),
       'mid': dict(th=.80, the=.50, aw=0, uh=0, a=.50, er=.85, r=.72, i=.10, ow=.40, ar=.05, ah=.40),
       'quick': dict(th=.16, the=.08, aw=.50, uh=.60, a=.70, er=1, r=1, i=.30, ow=.55, ar=.25, ah=.50),
       'thick': dict(th=.86, the=.55, aw=.50, uh=.60, a=.70, er=1, r=1, i=.30, ow=.55, ar=.25, ah=.50)}
# "+" after a word: it is written in capitals

# words the American speller gives a plain "ah" and the shore says with its "aw": dog, office, off, chocolate, across, gone, coffee, wrong, boss
AW = [(r'(?<![^ ])([ˈˌ]?)d([ˈˌ]?)ɑːɡ', r'\1d\2ɔːɡ'), (r'ɑːf(?=ɪs|[+ ,.!?…]|$)', 'ɔːf'), ('tʃˈɑːkl', 'tʃˈɔːkl'), (r'kɹ([ˈˌ]?)ɑːs', r'kɹ\1ɔːs'),
      (r'ɡ([ˈˌ]?)ɑːn' + END, r'ɡ\1ɔːn'), (r'kˈɑːfi', 'kˈɔːfi'), (r'(?<=[lsɹ])([ˈˌ]?)ɑːŋ', r'\1ɔːŋ'), (r'(?<=[blkmt])([ˈˌ]?)ɑːs(?=[+ ,.!?…]|t?$)', r'\1ɔːs')]
# run together: whaddaya, didja, doncha, wouldja, couldja; gotta, wanna, hafta, useta, needa, supposta (before a word); I dunno, outta, lemme, gimme
RUN = [(r'wˌ?ʌt ɑːɹ juː', 'wʌɾəjə'), (r'wˌ?ʌt duː? ?juː', 'wʌɾəjə'), (r'dˈ?ɪd juː', 'dɪdʒə'), (r'dˈ?oʊnt juː', 'doʊntʃə'), (r'wˈ?ʊd juː', 'wʊdʒə'), (r'kˈ?ʊd juː', 'kʊdʒə'),
       (r'ɡ[ˈˌ]?ɑːt t[uəʊ]ː?(?= )', 'ɡˈɑːɾə'), (r'w[ˈˌ]?[ɔɑ]ː?nt t[uəʊ]ː?(?= )', 'wˈɑːnə'), (r'h[ˈˌ]?æv t[uəʊ]ː?(?= )', 'hˈæftə'), (r'j[ˈˌ]?uː[sz]d? ?t[uəʊ]ː?(?= )', 'jˈuːstə'),
       (r'nˈ?iːd t[uəʊ]ː?(?= )', 'nˈiːɾə'), (r'səpˈoʊzd t[uəʊ]ː?(?= )', 'spˈoʊstə'), (r'aɪ d[ˈˌ]?oʊnt nˈoʊ', 'aɪ dənˈoʊ'), (r'ˌaʊɾəv', 'aʊɾə'), (r'lˈɛt mˌ?iː', 'lˈɛmi'), (r'ɡˈɪv mˌ?iː', 'ɡˈɪmi')]
# the little words, swallowed
WEAK = {'juː': 'jə', 'jʊ': 'jə', 'jʊɹ': 'jɚ', 'joːɹ': 'jɚ', 'jɔːɹ': 'jɚ', 'fɔːɹ': 'fɚ', 'ʌv': 'ə', 'ɔv': 'ə', 'ænd': 'ən', 'ɐnd': 'ən', 'tuː': 'tə', 'tʊ': 'tə', 'bɪkʌz': 'kəz', 'bɪkɔz': 'kəz',
        'aʊɚ': 'ɑɹ', 'ɔːɹ': 'ɚ', 'ɑːɹ': 'ɚ', 'dʒʌst': 'dʒəs', 'wʌz': 'wəz', 'hɪm': 'ɪm', 'hɪz': 'ɪz', 'ðɛm': 'əm', 'kæn': 'kən', 'æz': 'əz'}
NOT_BEFORE_A_VOWEL = {'ʌv', 'ɔv', 'tuː', 'tʊ'}
NOT_FIRST = {'hɪm', 'hɪz', 'ðɛm', 'ɔːɹ', 'ɑːɹ'}
# "can", "am", "and", "have", "that" keep the flat a; "man", "bad", "last", "half" get the tight one
LAX = {'kæn', 'æm', 'ænd', 'hæz', 'hæd', 'hæv', 'ðæt', 'æt', 'æn', 'ðæn', 'æz'}
RINGS = {'kɪŋ', 'ɹɪŋ', 'θɪŋ', 'bɹɪŋ', 'swɪŋ', 'sɪŋ', 'wɪŋ', 'spɹɪŋ', 'stɹɪŋ'}


def wise(ph):
    """American sounds, as he says them."""
    ph = re.sub('([aeoɔ])ː(?=[ʊɪ])', r'\1', ph)  # (a vowel that glides stays whole when the word is in capitals: "house", not "hah-oos")
    ph = re.sub('(?<![^ ])([ˈˌ]?)eɪŋt(?![^ ,.!?…+])', r'\1eɪnt', ph)  # (the speller's slip on "ain't")
    ph = re.sub(r'(?<![^ ˈˌ])ɔn(?=ð|[+ ,.!?…]|$)', 'ɑːn', ph).replace('ɑːnð', 'ɑːn ð')
    ph = re.sub(r'w([ˈˌ]?)ɔː?n(?=t|ə)', r'w\1ɑːn', ph)
    for a, b in RUN:
        ph = re.sub(r'(?<![^ ])' + a + r'(?![^ ,.!?…])', b, ph)
    for a, b in AW:
        ph = re.sub(a, b, ph)
    ph = re.sub(r'(fl|f|h|m|b)([ˈˌ]?)ɔː?ɹ(?=ɪdʒ|ɪd|ɪs|ɪb|oʊ|ᵻ|ɪn|ɚ|ə)', r'\1\2ɑːɹ', ph)
    ph = re.sub(r'(?<![^ ])([ˈˌ]?)ɔː?ɹ(?=[ɪᵻ]ndʒ)', r'\1ɑːɹ', ph)
    words, out = ph.split(' '), []
    for i, w in enumerate(words):
        end = re.search('[' + STOPS + ']*$', w).group(0)
        body = w[:len(w) - len(end)] if end else w
        big = '+' in body
        body = body.replace('+', '')
        core = body.replace('ˈ', '').replace('ˌ', '')
        nxt = words[i + 1].lstrip(MARKS)[:1] if i + 1 < len(words) and not end else ''
        first = i == 0 or words[i - 1][-1:] in STOPS
        if core in WEAK and 'ˈ' not in body and nxt and not (core in NOT_BEFORE_A_VOWEL and nxt in VOWEL) and not (first and core in NOT_FIRST):
            body = WEAK[core]
        # th: against the teeth. Nearest a d or a t when it opens a thought or is leaned on, hardly at all in a passing "the"
        strong = first or 'ˈ' in body or big
        body = re.sub('^([ˈˌ]?)ð', lambda m: m.group(1) + ('\ue000' if strong else '\ue001'), body)
        body = body.replace('ð', '\ue001').replace('hj', 'j')
        body = re.sub('θ(?=ɪ[nŋ]$)' if core[:1] != 'θ' else 'θ(?=$)', '\ue002', body)   # (nothing, something)
        body = re.sub('^w([ˈˌ]?)ɪ[ðθ\ue001]$', lambda m: 'w' + m.group(1) + ('ɪ\ue001' if nxt and nxt in VOWEL else 'ɪ\ue002'), body).replace('θ', '\ue003')
        if core not in RINGS:
            body = re.sub('(?<!ˈ)ɪŋ(?=z?$)', 'ɪn', body)
        if core not in LAX and not core.endswith('hæd'):  # ("he's had" is one word to the speller)
            body = re.sub(r'(?<=[ˈˌ])æ(ː?)(?=(m|n(?!d?ʒ)|f|s|θ|b|d(?!ʒ)|ɡ|ʃ)' + SHUT + ')', '\ue005ə', body)
        body = re.sub(r'ɔː?(?!ː?ɹ)(?!ɪ)', 'Q', body)  # (the "aw", held aside)
        # the r after a vowel: said, or half said, or gone (HOW), but always there in "work" and "bird" and before a vowel
        got = ''
        for j, c in enumerate(body):
            rest, before = body[j + 1:].lstrip(MARKS)[:1] or nxt, got.rstrip(MARKS)[-1:]
            on = rest and rest in VOWEL + 'Q'
            if c == 'ɚ':
                got += 'ɚ' if on or 'ˈɚ' in body else '\ue006'
            elif c == 'ɹ' and before and before in VOWEL + 'Q' and before != 'ɜ' and not on:
                got += '\ue007'
            else:
                got += c
        got = re.sub('ɑː?(?=\ue007)', '\ue00c', re.sub('[Qɔo]ː?(?=\ue007)', 'o', got))
        body = re.sub('Q(?=ː?[ɹ\ue007])', 'ɔ', got).replace('Qə', 'Q').replace('Q', '\ue004\ue00e')
        out.append(body + ('+' if big else '') + end)
    ph = ' '.join(out)
    ph = re.sub('(?<=[^aʊː][ɛæɑɪiə])ː?nt(?=[iəɪᵻɚ\ue006](?!ː?n[ +,.!?…]))', 'n', ph)  # twenny, wannid, Atlannic, winner for winter (not "countin'")
    # (the way the model was taught to write them)
    for a, b in (('eɪ', 'A'), ('oʊ', 'O'), ('aɪ', 'I'), ('aʊ', 'W'), ('ɔɪ', 'Y'), ('tʃ', 'ʧ'), ('dʒ', 'ʤ'), ('ɜː', 'ɜ'), ('iː', 'i'), ('uː', 'u'), ('ɐ', 'ə'), ('ɾ', 'T'), ('ɑː', 'ɑ'), ('ɔː', 'ɔ')):
        ph = ph.replace(a, b)
    ph = re.sub('(?<=[AIOWYæɛʌɪʊ])ː', '', ph)
    ph = re.sub('ɑ(?!ɹ)', '\ue00d', ph)
    ph = re.sub('I(?![ptkfsθʧʃT\ue002\ue003])', '\ue008', ph)
    return ph.replace('W', '\ue00a')


# ------------------------------------------------------- what is wanted of a line
CALL = {'vɪn', 'vɪni', 'ɹA', 'lAdi', 'bɹO', 'pæl', 'sæl', 'meək', 'mæk', 'dɑt', 'dɑti', 'bʌdi', 'kɪd', 'mæm', 'meəm', 'mɪstə', 'sɜɹ', 'boəs', 'fɹɛnd', 'meən', 'ɡɹeəmpɑ', 'ɡɹeəndpɑ'}


LIGHT = {'ɪt', 'ɪm', 'əm', 'hɪm', 'əs', 'ʌs', 'ɪn', 'ɑn', 'tu', 'ðɛm', 'dɛm'}


def thoughts(ph):
    """[{words, mark, syl}] of a line, as places in the string of sounds."""
    found, words, start = [], [], None
    for j, c in enumerate(ph + ' '):
        if c == ' ' or c in STOPS:
            if start is not None:
                words.append((start, j))
                start = None
            if c in ',.!?…—;:' and words:
                found.append({'words': words, 'mark': (j, c)})
                words = []
        elif start is None:
            start = j
    if words:
        found.append({'words': words, 'mark': (len(ph), '')})
    for u in found:
        u['syl'] = []
        for a, b in u['words']:
            cores, j = [], a
            while j < b:
                if ph[j] in VOWEL:
                    e = j + 1
                    while e < b and (ph[e] == 'ː' or (e == j + 1 and ph[e] in 'ɪʊə' and ph[j] in 'aeoɔɑɛæɒɪʊ')):
                        e += 1
                    cores.append((j, e))
                    j = e
                else:
                    j += 1
            own = []
            for q, (x, y) in enumerate(cores):
                lo = a
                if q:  # the last consonant before it goes with it, and its stress mark
                    back = cores[q - 1][1]
                    lo = x
                    while lo > back and (ph[lo - 1] in 'ˈˌ' or lo == x or (ph[lo - 1] in 'ɹlwj' and lo - 1 > back)):
                        lo -= 1
                    own[-1]['end'] = lo
                own.append({'on': lo, 'core': x, 'from': x - 1 if x and ph[x - 1] in 'ˈˌ' else x, 'to': y, 'end': b, 'st': 2 if 'ˈ' in ph[lo:x] else 1 if 'ˌ' in ph[lo:x] else 0})
            u['syl'] += own
    return [u for u in found if u['syl']]


def plan(ph, big):
    """How each thought is said, and which syllable carries it. big: the places of the words in capitals."""
    U = thoughts(ph)
    bare = lambda u: ph[u['words'][0][0]:u['words'][-1][1]].replace('ˈ', '').replace('ˌ', '')
    for i, u in enumerate(U):
        m = u['mark'][1]
        who = re.match('(w[ʌəɛɑI]|hW|hu)', bare(u))
        u['kind'] = ('who' if who else 'ask') if m == '?' else 'down' if i == len(U) - 1 else 'hold' if m == ',' else 'up'
        u['lean'] = [s for s in u['syl'] if s['st'] == 2 and any(a <= s['on'] < b for a, b in big)]
        u['beats'] = [s for s in u['syl'] if s['st'] == 2] or [s for s in u['syl'] if s['st'] == 1] or u['syl'][-1:]
        word = lambda s: next(ph[a:b] for a, b in u['words'] if a <= s['core'] < b).replace('ˈ', '').replace('ˌ', '')
        heavy = lambda some: [s for s in some if word(s) not in LIGHT] or some  # ("I GOT it", "I GOT IT")
        u['key'] = heavy(u['lean'] or u['beats'])[-1]
    for i, u in enumerate(U):
        if i and U[i - 1]['mark'][1] == ',' and U[i - 1]['kind'] not in ('call', 'asked') and bare(u) in CALL and u['kind'] != 'hold':
            if u['kind'] == 'ask':
                u['kind'] = 'asked'
            else:
                U[i - 1]['kind'], u['kind'] = u['kind'], 'call'
    up = [u for u in U if u['kind'] == 'up']
    for i, u in enumerate(up):
        if len(up) - i > 1 and i % 2:
            u['kind'] = 'drop'
    return U


CALLED = ('call', 'asked')


def lengths(ph, d, U, P):
    """The lengths the model chose, bent. (Place j of the string is j + 1 of the model's, which has a blank before it.)"""
    d, r = d.copy(), np.ones(len(d))
    for u in U:
        after = False
        if u['kind'] in CALLED:
            r[u['words'][0][0] + 1:u['words'][-1][1] + 1] *= .92
        else:
            for s in u['syl']:
                if s is u['key']:
                    after, k = True, P['lean'] if s in u['lean'] else P['nuc']
                    f = (P['punch'], 1 + (k - 1) * .5 if u['kind'] == 'hold' else k, .9)
                elif s in u['lean']:
                    f = (1.1, P['lean'] * .88, .85)
                elif s['st'] == 2:
                    f = (.88, P['str'], .82)
                elif after:
                    f = (.8, 1.0 if u['kind'] == 'ask' else P['tail'], .75)
                else:
                    f = (.78, P['weak'], .74)
                for a, b, q in ((s['on'], s['core'], f[0]), (s['core'], s['to'], f[1]), (s['to'], s['end'], f[2])):
                    r[a + 1:b + 1] *= q
        for _, b in u['words'][:-1]:
            r[b + 1] *= .55
        a = u['key']['on']
        if a and ph[a - 1] == ' ':
            r[a] *= 1.5  # (a hair of waiting before it)
    for j, c in enumerate(ph):  # the "uh" at the end of "ma-an", "the-uh" and "ca-uh" is given time
        if c == 'ə' and j and ph[j - 1] in 'æɛɪ' or c == 'ɹ' and j and ph[j - 1] in 'ɑɛɪ' and not (j + 1 < len(ph) and ph[j + 1] in VOWEL):
            r[j + 1] *= P.get('glide', 1)
        elif c in 'ɑI':
            r[j + 1] *= P.get('open', 1)
        elif c in 'ðθ':
            r[j + 1] *= P.get('th', 1)
    at = np.repeat(np.arange(len(d)), np.maximum(1, np.round(d * 4)).astype(int))
    ahead = int(round(LEAD / .025 * 4))
    heard = r[np.concatenate([at[ahead:], np.full(ahead, len(d) - 1)])[:len(at)]]
    r = np.bincount(at, heard, len(d)) / np.bincount(at, minlength=len(d))
    for u in U[:-1]:  # a sound before a stop is given the rest after it too: that is not wanted
        j = u['words'][-1][1]
        d[j] = min(d[j], 6 if ph[j - 1] in VOWEL else 4)
    d *= r / P['pace']
    for i, u in enumerate(U):  # a long thought without a comma must not turn into a rattle, nor a string of single words drag
        a, b, k = u['words'][0][0] + 1, u['words'][-1][1] + 1, len(u['syl'])
        long = d[a:b - 1].sum() * .025 + min(d[b - 1], 6) * .025
        q = long * P['pace'] / WAY['tony']['pace']  # (as it is at his usual pace, so that a quicker line is still a quicker one)
        d[a:b] *= max(k / (P['most'] if k > 4 else P['most'] + 1) / q, 1) if k > 2 else min((P['word'] + P['each'] * k) / q, 1)
    for i, u in enumerate(U[:-1]):
        a, c = u['mark']
        b = a
        while b < len(ph) and (ph[b] == ' ' or ph[b] in STOPS):
            b += 1
        nxt = U[i + 1]
        short = i == len(U) - 2 and len(nxt['words']) <= 3 and nxt['kind'] == 'down' and (i or len(u['words']) > 3)
        g = .045 if c == ',' and nxt['kind'] in CALLED else P['comma'] if c == ',' else P['beat'] if short else P['gap']
        g *= 1.6 if c == '…' else 1
        d[a + 1:b + 1] = g / .025 / (b - a)
        u['gap'] = (a + 1, b, g)
    d[0] = max(6, d[0])
    n, c = [], 0
    for x in d * P['slack']:  # in whole steps; what is cut off one is given to the next
        q = max(1, int(round(x + c)))
        c = max(-.6, min(.6, x + c - q))
        n.append(q)
    return np.array(n, np.int64)


def hush(n, en, U, P):
    """The pauses made silent. (A pause shorter than the model would make is hummed through, if it is left to it.)"""
    en, i = en.copy(), np.arange(len(en))
    end = np.cumsum(n * 2) - LEAD * 80 * P['slack']
    for u in U[:-1]:
        a, b, g = u['gap']
        if g >= .04:
            m = step(i, end[a - 1] + 2, .6) * (1 - step(i, end[b] - 1, .6))
            en += (np.minimum(en, -9) - en) * m
    return en


# THE VOICE COMES TO REST. Left to itself the maker keeps the voice going after the last sound of a thought, on nothing: a low creak, pulse by pulse,
# for up to a third of a second ("I wanna shake his hand-uh"). The steward heard it as a burp (29 December 2026: "it hit a glitch that sounds like a burb").
# So a word that ends in a stop is shut and not drawn out; when the last sound of a thought is said the note is taken away and the strength let down to
# the maker's own silence; and what is left dies away evenly, without a click.
LONGEST = {**dict.fromkeys('dbɡptkT', 5), **dict.fromkeys('nmŋlvzðɹ', 10)}  # how long such a sound may last at the end of a thought, in the maker's steps (a 40th of a second)
POINTS = ',.!?…—;:'


def ends(ph):
    """The last sound of every thought: (its place, the place where the next word begins)."""
    out = []
    for j, c in enumerate(ph):
        if c in POINTS + ' ˈˌː"“”()' or not (j + 1 == len(ph) or ph[j + 1] in POINTS or ph[j + 1] == 'ː' and (j + 2 == len(ph) or ph[j + 2] in POINTS)):
            continue
        j += ph[j + 1:j + 2] == 'ː'
        k = j + 1
        while k < len(ph) and ph[k] in POINTS + ' "“”()':
            k += 1
        out.append((j, k))
    return out


def shut(ph, n):
    n = n.copy()
    for j, k in ends(ph):
        most = LONGEST.get(ph[j], 99)
        if n[j + 1] > most:
            n[j + 2] += n[j + 1] - most  # (what is taken from the sound goes to the pause after it: the line lasts as long as it did)
            n[j + 1] = most
    return n


def rested(ph, n, f0, en):
    """The note and the strength, at rest between thoughts."""
    f0, en, end = f0.copy(), en.copy(), np.cumsum(n * 2)
    low = np.percentile(en, 2)
    for j, k in ends(ph):
        a, b = int(end[j + 1]) - (6 if ph[j] in 'dbɡT' else 0), int(end[k]) if k < len(ph) else f0.shape[-1]
        if b - a >= 6:
            f0[..., a + 2:b] = 0
            en[..., a:b] = low + (en[..., a:b] - low) * np.clip(1 - np.arange(b - a) / 6, 0, 1)
    return f0, en


def dying(ph, n, size, sr=24000):
    """And the sound itself, let down after the last of each thought: 26 decibels in a sixteenth of a second, and on to nothing."""
    end, t, out = np.cumsum(n * 2) * 300 - LEAD * sr, np.arange(size), np.zeros(size)
    for j, k in ends(ph):
        a, b = end[j + 1] + (.035 if ph[j] in 'ptkʧsʃfθ' else -.01) * sr, end[k] if k < len(ph) else size
        if b - a >= .12 * sr:
            u, m = np.clip((t - a) / sr, 0, None), (t >= a) & (t < b)
            down = np.maximum(-26 * (u / .06) ** 1.25, -80)
            out[m] = np.minimum(out, down * np.where(k < len(ph), np.clip((b - t) / (.03 * sr), 0, 1), 1))[m]
    return 10 ** (out / 20)


# where in him a thought comes from: half steps up or down, the size of the mouth and throat (as a share), and what is lifted or cut (Hz, octaves wide, dB)
REG = {'nose': (3.2, 1.06, [(1150, .55, 7), (620, .4, -5), (2900, .7, 4), (150, 1.0, -5)]),
       'chest': (-4.5, .93, [(170, 1.0, 6), (420, .7, 2), (3600, 1.2, -5)])}


def registers(ph, U):
    """Which thoughts go up into the nose (a boast, a question, a protest) and which drop into the chest (the short last word on a thing)."""
    import random
    import zlib
    rng, last = random.Random(zlib.crc32(ph.encode())), None
    for i, u in enumerate(U):
        if u['kind'] in CALLED:
            u['reg'] = last  # (a name called goes with what it hangs on)
            continue
        hot = (u['mark'][1] in '!?' and u['mark'][1] != '') + bool(u['lean'])
        end = i and i == len(U) - 1 and u['mark'][1] in '.…' and len(u['syl']) <= 9
        x = rng.random()
        u['reg'] = last = 'chest' if end and x < .55 or not hot and x < .16 else 'nose' if last != 'nose' and x > 1 - (.18, .42, .6)[hot] else None


def placed(pcm, sr, U, ends, begs):
    """The voice as it is, and as it sounds from the nose or the chest, one or the other by thoughts."""
    if not any(u.get('reg') for u in U):
        return pcm
    import parselmouth
    t, out, rest = np.arange(len(pcm)) / sr, 0, np.ones(len(pcm))
    for reg, (_, size, bands) in REG.items():
        if not any(u.get('reg') == reg for u in U):
            continue
        y = parselmouth.praat.call(parselmouth.Sound(pcm.astype(float), sr), 'Change gender', 70, 520, size, 0, 1, 1).values[0]
        y = np.pad(y, (0, max(0, len(pcm) - len(y))))[:len(pcm)]
        f = np.maximum(np.fft.rfftfreq(len(y), 1 / sr), 1)
        y = np.fft.irfft(np.fft.rfft(y) * 10 ** (sum(g * np.exp(-.5 * (np.log2(f / c) / w) ** 2) for c, w, g in bands) / 20), len(y))
        y *= np.sqrt(np.mean(pcm ** 2) / (np.mean(y ** 2) + 1e-12))
        m = np.zeros(len(pcm))
        for u in U:
            if u.get('reg') == reg:
                m = np.maximum(m, step(t, begs[u['words'][0][0] + 1] - .02, .008) * (1 - step(t, ends[u['words'][-1][1]] + .05, .012)))
        out, rest = out + y * m, rest - m
    return (out + pcm * np.maximum(rest, 0)).astype(np.float32)


bell = lambda t, c, w: np.exp(-.5 * ((t - c) / w) ** 2)
step = lambda t, c, w: 1 / (1 + np.exp(-(t - c) / w))


def melody(ph, n, f0, en, U, P):
    """The melody the model chose, bent; reckoned in half steps round his own note."""
    v = f0 > 55
    if v.sum() < 5:
        return f0
    note = np.median(f0[v])
    own = np.where(v, 12 * np.log2(np.maximum(f0, 30) / note), 0) * P['own']
    t = np.arange(len(f0)) / 80 / P['slack']
    end = np.cumsum(n * 2) / 80 / P['slack'] - LEAD
    beg = end - n * 2 / 80 / P['slack']
    mid = lambda s: (beg[s['from'] + 1] + end[s['to']]) / 2
    add = np.zeros(len(f0))
    for u in U:
        key, kind = u['key'], u['kind']
        a, b, x0, x1 = beg[u['words'][0][0] + 1], end[u['words'][-1][1]], beg[key['from'] + 1], end[key['to']]
        said = np.flatnonzero((en > 3.8) & (t > a) & (t < b + .02))
        stop = t[said[-1]] if len(said) else b
        b, x1 = min(b, stop), min(x1, stop)
        x0 = min(x0, x1 - .07)
        L = max(.09, x1 - x0)
        inside = step(t, a - .01, .008) * (1 - step(t, b + .03, .01))
        c = P['low'] * (1 - step(t, x0, .02))
        for i, s in enumerate(s for s in u['beats'] if s['core'] < key['core']):
            c += (P['high'] * (1 if i == 0 else .55 if i % 2 else .8) + (1.5 if s in u['lean'] else 0)) * bell(t, mid(s), .055)
        H = P['peak'] + (P['more'] if u['lean'] else 0) + (1 if u['mark'][1] == '!' else 0)
        jump = lambda top: np.where(t < top, bell(t, top, .05), bell(t, top, .42 * L))
        if kind in ('down', 'drop'):
            c += H * (1 if kind == 'down' else .75) * jump(x0 + .3 * L) - P['fall'] * (1 if kind == 'down' else .6) * step(t, x0 + .72 * L, .022)
        elif kind in ('up', 'hold'):
            c += (1 if kind == 'up' else .6) * (P['rise'] * step(t, x0 + .55 * L, .035) - 1.2 * bell(t, x0, .04))
        elif kind == 'ask':
            c += -1.5 * bell(t, x0, .05) + P['ask'] * (.55 * step(t, x0 + .5 * L, .04) + .45 * step(t, max(b - .06, x0 + .6 * L), .03))
        elif kind == 'who':
            c += 2.2 * bell(t, mid(u['syl'][0]), .06) + .9 * H * jump(x0 + .32 * L) - 1.5 * step(t, x0 + .7 * L, .02) + .5 * P['ask'] * step(t, b - .05, .02)
        else:  # a name called
            c = -.8 * P['fall'] + (.9 * P['ask'] * step(t, (a + b) / 2, .03) if kind == 'asked' else 1.2 * step(t, b - .05, .03))
        add += c * inside
    s = np.clip(own + add, -P['floor'], P['roof'])
    for u in U:
        if u.get('reg'):
            s = s + REG[u['reg']][0] * step(t, beg[u['words'][0][0] + 1] - .02, .012) * (1 - step(t, end[u['words'][-1][1]] + .04, .012))
    k = np.hanning(5)
    s = np.convolve(np.pad(s, 2, mode='edge'), k / k.sum(), 'valid')
    return np.where(v, note * P['key'] * 2 ** (s / 12), f0)


def strength(n, en, U, P):
    """The word that carries a thought is louder too, and the small ones are quieter."""
    g = np.zeros(len(n))
    for u in U:
        for s in u['syl']:
            g[s['on'] + 1:s['end'] + 1] = P['loud'] if s is u['key'] and u['kind'] not in CALLED else 0 if s['st'] == 2 else -P['loud']
    a, ahead, k = np.repeat(g, n * 2), int(LEAD * 80 * P['slack']), np.hanning(9)
    a = np.concatenate([a[ahead:], np.zeros(ahead)])
    return en + np.convolve(a, k / k.sum(), 'same')


# --------------------------------------------------------------------- the model
# ------------------------------------------------------------------ the finish of the reference recordings
# On 30 December 2026 the steward sent two reference recordings made from the game's own takes by hand: Vinny "V03" (his d for th made a short voiced th; the T and the opening vowel of "Tony" and words
# like it tightened; timing, register and dryness kept) and Tony "T05"/"T06" (the same tightened T; in 06 a beat between sentences and a softer turn back to Vinny). The th is the voice model's own (see
# make-voices.py, 'jersey-v3'). What was done to the sound by hand is done here by rule, to every line. `spliced` and `tightened` are the pack's own two functions (vinny/v03.py: trim, crisp), and the
# rule for how much is read off its eight hand-set T's: of the breath after the burst about a fifth is taken (5 to 18 ms), of the vowel 9 to 31 ms by its kind, and the burst is lifted about 1.7 dB.
def _band(x, lo, hi, order=2, sr=24000):
    """x through a filter that turns nothing in time (what a 2nd-order filter run forward and back does): everything under lo and over hi fades out."""
    X = np.fft.rfft(x)
    f = np.maximum(np.fft.rfftfreq(len(x), 1 / sr), 1e-3)
    g = np.ones(len(f))
    if lo:
        g /= 1 + (lo / f) ** (2 * order)
    if hi:
        g /= 1 + (f / hi) ** (2 * order)
    return np.fft.irfft(X * g, len(x))


def _env(x, ms, sr=24000):
    k = max(1, int(ms * sr / 1000))
    return np.sqrt(np.convolve(x ** 2, np.ones(k) / k, 'same'))


def t_marks(x, a, b, sr=24000):
    """A T lies somewhere between a and b (ms). Where it bursts and where the vowel after it begins, in ms. The vowel is looked for first: after the quietest moment of the voice under 900 Hz, where
    it comes up to three tenths of what it reaches. The burst is the last sharp jump of the hiss over 3 kHz before that (another stop may have gone off earlier in the window: the p of "pipe, Tone").
    (Checked on the eight T's the pack set by hand: within 7 ms on each.)"""
    q = sr / 1000
    o = max(0, int((a - 20) * q))
    y = x[o:min(len(x), int((b + 220) * q))].astype(np.float64)
    k0, k1 = int(a * q) - o, int(b * q) - o
    if k1 - k0 < 20 * q or len(y) < k1 + 30 * q:
        return None
    hi, lo = _env(_band(y, 3000, 0), 2), _env(_band(y, 90, 900), 6)
    low = k0 + int(np.argmin(lo[k0:k1]))
    after = lo[low:low + int(200 * q)]
    up = after > .3 * after.max()
    if not up.any():
        return None
    vowel = low + int(np.argmax(up))
    h = 20 * np.log10(hi + 1e-4)
    w = int(3 * q)
    r = (h[w:] - h[:-w])[k0:max(k0 + 1, vowel - int(12 * q))]
    if len(r) < 2 or r.max() < 6:
        return None
    burst = k0 + int(np.flatnonzero(r >= .7 * r.max())[-1]) + w // 2
    return (burst + o) / q, (vowel + o) / q


def spliced(x, mid, ms, width, slop, sr=24000):
    """x with about `ms` taken out near `mid` (ms): the place and the exact length are chosen so that the two edges match (whole turns of the voice go, never a part of one), and they are faded
    into each other over `width` ms. The pack's `trim`."""
    q = sr // 1000
    n, w = round(ms * q), round(width * q)
    best = (-1e9,)
    for c in range(int(mid * q) - 5 * q, int(mid * q) + 5 * q + 1, q):
        i = c - (n + w) // 2
        if i < 0:
            continue
        a = x[i:i + w]
        for d in range(n - round(slop * q), n + round(slop * q) + 1):
            b = x[i + d:i + d + w]
            if d < 1 or len(b) < w:
                continue
            score = 2 * (a @ b) / (a @ a + b @ b + 1.e-10) - .05 * ((d - n) / (slop * q)) ** 2
            if score > best[0]:
                best = (score, i, d)
    if len(best) < 3:
        return x
    score, i, d = best
    fade = np.sin(np.linspace(0, np.pi / 2, w)) ** 2
    return np.r_[x[:i], (1 - fade) * x[i:i + w] + fade * x[i + d:i + d + w], x[i + w + d:]]


def tightened(x, start, vowel, mid, remove, asp, db):
    """One T made crisp (times in ms: its burst, the vowel's beginning, a place well inside the vowel): the burst's hiss lifted `db`, the breath after it a shade quieter and `asp` ms shorter, the
    vowel's first moment a shade stronger and the vowel `remove` ms shorter. The pack's `crisp`."""
    t = np.arange(len(x)) / 24 - start
    vot = vowel - start
    y = x + (10 ** (np.interp(t, [-4, 3, 11, 23, 36], [0, db, db * .8, 0, 0]) / 20) - 1) * _band(x, 2800, 0)
    y *= 10 ** (np.interp(t, [0, min(13, .3 * vot), min(35, .75 * vot), vot, vot + 24, vot + 55], [0, .25, -.8, .65, .5, 0]) / 20)
    if remove:
        y = spliced(y, mid, remove, 19, 6)
    if asp:
        y = spliced(y, (start + vowel) * .5 + 3, asp, 6, 1.2)
    return y


T_VOWEL = (('oʊ', 28), ('oə', 22), ('aɪ', 16), ('eɪ', 16), ('aʊ', 16), ('O', 28), ('ɔ', 22), ('ɑ', 22), ('I', 16), ('A', 16), ('W', 16), ('ʊ', 9), ('u', 0), ('o', 28))   # ms taken from the vowel after the T (both spellings: the model's own and Tony's)


def roused(ph, n, f0, en, up):
    """A line he blows up over. "One straw. ONE time.": Tony "would be a little more" worked up about it, indignant, pleading his case (the steward, 30 December 2026).
    `up` has a row for every stressed vowel of the line in turn: so many half steps higher, the tune so many times as wide, so many times as strong; in between it
    slides from one to the next. (By itself the model starts a line high and sinks, whatever the marks say: an outburst climbs.)"""
    q = f0.shape[-1] / n.sum()
    e = np.r_[0, np.cumsum(n)] * q
    at = [next(i for i in range(m.end(), len(ph)) if ph[i] in VOWEL) for m in re.finditer('[ˈˌ]', ph)]
    if len(at) != len(up):
        raise SystemExit('roused: %d stressed vowels, %d rows, in %r' % (len(at), len(up), ph))
    x, t, f = [(e[j + 1] + e[j + 2]) / 2 for j in at], np.arange(f0.shape[-1]), f0[0, 0].copy()
    high, wide, loud = (np.interp(t, x, [u[k] for u in up]) for k in range(3))
    said = f > 40
    mid = np.exp(np.median(np.log(f[said])))
    f[said] = (mid * (f / mid) ** wide * 2 ** (high / 12))[said]
    return f[None, None], en * np.interp(np.linspace(0, 1, en.shape[-1]), np.linspace(0, 1, len(t)), loud)


def shouted(ph):
    """The same for any line of his with words in capitals: its sounds with those words held, and the rows for `roused`. The first word in capitals goes 4 half steps up,
    the next sentence that has one 5.5, and so on to 7; the rest of a shouted sentence goes 2 up, a sentence without "!" stays about where it was."""
    count = '[' + VOWEL + ''.join(c for c, m in MIX.items() if m[0] in VOWEL) + ']'
    out, up, later = '', [], 0
    for sentence in re.findall(r'[^.!?…]+[.!?…]*["” ]*|[.!?…]+["” ]*', ph):
        loud, had = '!' in sentence, False
        for w in re.split('( )', sentence):
            big, long, i, armed = '+' in w, len(re.findall(count, w)) > 1, 0, False
            while i < len(w):
                c = w[i]
                out += c
                if c in 'ˈˌ':
                    armed = big and c == 'ˈ'
                    up.append((min(4 + 1.5 * later, 7), 1.1, 1.15) if armed else (1.5 if had else 2 + later * .7, 1.05, 1.05) if loud else (1, 1., 1.))
                elif armed and re.match(count, c):
                    if w[i + 1:i + 2] == '\ue00e':   # (the second half of his "aw")
                        i += 1
                        out += w[i]
                    out += '\ue010' * (1 if long or not re.search('[^ˈˌː+.!?…,"” ]', w[i + 1:]) else 2)   # ("NO!" held for two came out as "Noah")
                    armed = False
                i += 1
            had |= big
        later += had
    return out, up


def ringing(x, db, drive, sr=24000):
    """A raised voice is brighter, not only louder: what lies above 1.4 kHz so many dB up, and the tops pressed a little."""
    from scipy.signal import butter, sosfilt
    y = x + sosfilt(butter(1, 1400, 'high', fs=sr, output='sos'), x) * (10 ** (db / 20) - 1)
    return (np.tanh(y / np.abs(y).max() * drive) / np.tanh(drive) * np.abs(x).max()).astype(np.float32)


def beats(ph, n, P):
    """The beats of the reference recordings, as time the voice itself takes. P['stop']: how long the pause between two sentences of one line is, in seconds. P['echo']: how long it is at a
    comma between two halves that begin with the same word ("You shoo him, you shoo ME"). The pause the model gives the mark is made up to that, so that the voice comes to rest there as it
    does at any end of a thought (`rested`, `dying`). It is the whole pause, not time on top of the model's own: on top, the silences came to 0.21 and 0.25 s where the reference has 0.15
    and 0.2, and he heard that too ("Its less glichy. Still sounds a little choppy", 30 December 2026). (Until his note of 30 December 2026 the silence was cut into the finished sound, at the quietest place near the mark: where the model had run two
    sentences together there was no quiet place, the voice stopped dead, and he heard it: "it's a little glitchy".)"""
    n = n.copy()

    def upto(a, secs):   # (the pause from the mark at a to the next word, made up to so many seconds if it is shorter: the silence heard is about as long as the pause)
        b = a
        while b < len(ph) and ph[b] in POINTS + ' "”':
            b += 1
        n[a + 1] += max(0, int(round(secs / .025)) - int(n[a + 1:b + 1].sum()))
    inner = [m for m in re.finditer(r'[.!?…]+(?=["”]? +[^ ])', ph)]
    if P.get('stop'):
        for m in inner:
            upto(m.start(), P['stop'] * min(1., 2. / len(inner)))   # (a line of many short sentences keeps its patter: three or more stops share two beats)
    if P.get('echo'):
        bare = lambda w: re.sub('[ˈˌ]', '', w)
        for m in re.finditer(', ', ph):
            left, right = re.split('[.!?…,]', ph[:m.start()])[-1].split(), re.split('[.!?…,]', ph[m.end():])[0].split()
            if len(left) > 1 and len(right) > 1 and bare(left[0]) == bare(right[0]):
                upto(m.start(), P['echo'])
    return n


def finish(pcm, ph, n, P):
    """The take with the finish of the reference recordings on it. `ph` are the sounds as the model was given them and `n` how many steps each got (with one before and one after), so it is known
    where every sound lies. P['crisp']: stressed T's at the head of a word are tightened (cut: how much of the full measure). P['turn']: Vinny's name after the last comma (", Vin!") is said
    softer (soft, dB), and after a moment (gap, seconds) if one is given. (The beats between sentences are not made here: `beats`.)"""
    x = pcm.astype(np.float64)
    step = len(x) / n.sum() / 24.                    # ms a step
    at = np.cumsum(n)[:-1] * step                    # where each sound begins, ms (at[len(ph)]: where the last one ends)
    todo = []
    if P.get('crisp'):
        for m in re.finditer(r'(?:^|(?<=[ ,.!?…—"“(]))t(ˈ)', ph):
            v = m.end()
            cut = next((c for s, c in T_VOWEL if ph.startswith(s, v)), None)
            if cut is None:
                continue
            e = v
            while e < len(ph) and (ph[e] in VOWEL or ph[e] in 'ːʊɪə'):
                e += 1
            todo.append((at[m.start()], 'T', (at[m.start()] - 130, at[v] + 10, at[e], cut * P['crisp'].get('cut', 1), P['crisp'].get('cut', 1))))   # (the sound runs up to a tenth of a second ahead of the model's own time-table: so the T is looked for from well before)
    call = re.search(r', (vˈ?ɪni?)[.!?…]*$', ph) if P.get('turn') else None
    if call:
        a, b = at[call.start(1)], at[call.end(1)]
        t = np.arange(len(x)) / 24
        x *= 10 ** (np.interp(t, [a - 120, a + .4 * (b - a), b], [0, -P['turn']['soft'], -P['turn']['soft']]) / 20)
        if P['turn'].get('gap'):
            todo.append((at[call.start()], 'wait', (at[call.start()] - 100, a, P['turn']['gap'])))
    for _, kind, v in sorted(todo, key=lambda o: -o[0]):   # (from the end of the line to its beginning, so that what is still to do lies where it was)
        if kind == 'T':
            a, b, vend, remove, k = v
            mk = t_marks(x, a, b)
            if mk is None or not 15 <= mk[1] - mk[0] <= 130:
                continue
            start, vowel = mk
            mid = min(vowel + (70 if remove >= 16 else 38), vend - 12)
            if remove < 6 or mid - vowel < 25:
                remove = 0
            x = tightened(x, start, vowel, mid, remove, float(np.clip((.19 * (vowel - start) - 1) * k, 4 * k, 18 * k)), 1.7)
        else:
            a, b, add = v
            i, j = max(0, int(a * 24)), min(len(x) - 1, int(b * 24))
            if j - i < 960:
                continue
            k = i + 480 + int(np.argmin(np.convolve(x[i:j] ** 2, np.ones(960) / 960, 'valid')))   # (the quietest 40 ms: a real pause, where a stop's closure is shorter than that)
            f = 96
            head, tail = x[:k].copy(), x[k:].copy()
            head[-f:] *= np.linspace(1, 0, f)
            tail[:f] *= np.linspace(0, 1, f)
            x = np.r_[head, np.zeros(int(add * 24000)), tail]
    return x.astype(np.float32)


def cut(model):
    """The three parts of the model, made the first time they are asked for."""
    model = pathlib.Path(model)
    parts = {k: model.with_name(model.stem + '-part-%s.onnx' % k) for k in 'ABC'}
    if all(p.exists() for p in parts.values()):
        return parts
    import onnx
    import onnx.utils
    from onnx import TensorProto as T, helper
    m = onnx.shape_inference.infer_shapes(onnx.load(str(model)))
    e = '/encoder/'
    at = {'sounds': (e + 'Transpose_output_0', T.FLOAT, [1, 640, 'n']), 'text': (e + 'text_encoder/Transpose_2_output_0', T.FLOAT, [1, 512, 'n']), 'long': (e + 'Div_output_0', T.FLOAT, [1, 'n']),
          'steps': (e + 'Cast_output_0', T.INT64, [1, 'n']), 'tune': (e + 'F0_proj/Conv_output_0', T.FLOAT, [1, 1, 'f']), 'loud': (e + 'N_proj/Conv_output_0', T.FLOAT, [1, 1, 'f']),
          'laid': (e + 'MatMul_1_output_0', T.FLOAT, [1, 512, 'g'])}
    keep = [v for v in m.graph.value_info if v.name not in {a[0] for a in at.values()}]
    del m.graph.value_info[:]
    m.graph.value_info.extend(keep + [helper.make_tensor_value_info(*a) for a in at.values()])
    x, N = onnx.utils.Extractor(m), {k: a[0] for k, a in at.items()}
    for k, i, o in (('A', ['tokens', 'style', 'speed'], ['long', 'sounds', 'text']), ('B', ['sounds', 'text', 'steps', 'style'], ['tune', 'loud', 'laid']), ('C', ['tune', 'loud', 'laid', 'style'], ['audio'])):
        onnx.save(x.extract_model([N.get(q, q) for q in i], [N.get(q, q) for q in o]), str(parts[k]))
    return parts


class Speaker:
    def __init__(self, model, tokenizer, threads=0):
        import onnxruntime
        opt = onnxruntime.SessionOptions()
        if threads:
            opt.intra_op_num_threads, opt.inter_op_num_threads = threads, 1
        self.part = {k: onnxruntime.InferenceSession(str(p), opt, providers=['CPUExecutionProvider']) for k, p in cut(model).items()}
        self.tokenizer = tokenizer

    def run(self, k, *given):
        return self.part[k].run(None, dict(zip([i.name for i in self.part[k].get_inputs()], given)))

    def plain(self, ph, voice, speed):
        """As the whole model says it."""
        tok = self.tokenizer.tokenize(ph)
        st = voice[len(tok)]
        d, sounds, text = self.run('A', np.array([[0, *tok, 0]], np.int64), st, np.array([speed], np.float32))
        f0, en, laid = self.run('B', sounds, text, np.maximum(1, np.round(d)).astype(np.int64), st)
        return self.run('C', f0, en, laid, st)[0], 24000

    def own(self, ph, voice, speed, P, how=None, rest=True):
        """A line as sounds, his accent in it, said the voice model's own way: its own timing and its own tune, nothing bent.
        "Use the voice from putting on the airs for tony", then "He should still have the Jersey accent" (the steward, 27 December 2026). The put-on lines
        were the model left to itself, and that is the voice he chose; so of the rules only what is the accent stays: the sounds that lie between two
        letters (MIX), the th passed over quickly, and a little time for the "uh" that a drawled vowel or a lost r ends in. One thing is laid on it since,
        at his word when he had heard it: the tune is P['wide'] times as wide."""
        how = how or P['how']
        out, mix, held = '', {}, {}
        for c in ph:
            if c == HOLD:
                held[len(out) - 1] = held.get(len(out) - 1, 0) + 1
            elif c in MIX:
                mix[len(out)] = MIX[c]
                out += MIX[c][0]
            elif c != '+' and c in self.tokenizer.vocab:
                out += c
        ph, tok, pace = out, self.tokenizer.tokenize(out), np.array([speed], np.float32)
        st = voice[len(tok)]
        d, sounds, text = self.run('A', np.array([[0, *tok, 0]], np.int64), st, pace)
        if mix and P.get('slot'):   # (Vinny: the sound is the first letter's, a real th; the time is what the second letter, the d he used to say, would have taken: his timing stays as it was)
            other = ''.join(mix[j][1] if j in mix else c for j, c in enumerate(ph))
            d = self.run('A', np.array([[0, *self.tokenizer.tokenize(other), 0]], np.int64), st, pace)[0]
        elif mix and how:
            other = ''.join(mix[j][1] if j in mix else c for j, c in enumerate(ph))
            d2, sounds2, text2 = self.run('A', np.array([[0, *self.tokenizer.tokenize(other), 0]], np.int64), st, pace)
            w = np.zeros(d.shape[-1], np.float32)
            for j in sorted(mix, key=lambda j: HOW[how][mix[j][2]]):
                w[j + 1] = HOW[how][mix[j][2]]
            near = np.maximum(w, .5 * np.maximum(np.r_[w[1:], 0], np.r_[0, w[:-1]]) * (w == 0))
            d, sounds, text = d + (d2 - d) * near, sounds + (sounds2 - sounds) * near, text + (text2 - text) * near
        r = np.ones(d.shape[-1])
        for j, c in enumerate(ph):
            if c == 'ə' and j and ph[j - 1] in 'æɛɪ' or c == 'ɹ' and j and ph[j - 1] in 'ɑɛɪ' and not (j + 1 < len(ph) and ph[j + 1] in VOWEL):
                r[j + 1] = 1 + (P.get('glide', 1) - 1) * .4
            elif c in 'ðθ':
                r[j + 1] = P.get('th', 1)
        for j, k in held.items():
            r[j + 1] *= HELD ** k
        n = np.maximum(1, np.round(d[0] * r)).astype(np.int64)
        if rest:
            n = shut(ph, beats(ph, n, P))
        done = (lambda pcm: finish(pcm, ph, n, P)) if P.get('crisp') or P.get('turn') else (lambda pcm: pcm)
        f0, en, laid = self.run('B', sounds, text, n[None], st)
        f = f0[0, 0]
        said = f > 40
        if said.any() and P.get('wide', 1) != 1:   # (the same tune, wider: higher where it was high and lower where it was low, the middle where it was)
            mid = np.exp(np.median(np.log(f[said])))
            f0 = np.where(said, mid * (f / mid) ** P['wide'], f)[None, None].astype(np.float32)
        if not rest:
            return done(self.run('C', f0, en, laid, st)[0]), 24000
        f0, en = rested(ph, n, f0, en)
        if P.get('up'):
            f0, en = roused(ph, n, f0, en, P['up'])
        pcm = self.run('C', f0.astype(np.float32), en.astype(np.float32), laid, st)[0]
        pcm = done((pcm * dying(ph, n, len(pcm))).astype(np.float32))
        return (ringing(pcm, *P['ring']) if P.get('ring') else pcm), 24000

    def say(self, ph, voice, P, how=None):
        """A line as sounds ("+" after a word in capitals), said the way P asks."""
        how = how or P['how']
        out, big, start, mix = '', [], 0, {}
        for c in ph:
            if c == '+':
                big.append((start, len(out)))
            elif c in MIX:
                mix[len(out)] = MIX[c]
                out += MIX[c][0]
            elif c in self.tokenizer.vocab:
                out += c
                if c == ' ':
                    start = len(out)
        ph, tok = out, self.tokenizer.tokenize(out)
        st = voice[len(tok)]
        d, sounds, text = self.run('A', np.array([[0, *tok, 0]], np.int64), st, np.ones(1, np.float32))
        if mix and how:
            other = ''.join(mix[j][1] if j in mix else c for j, c in enumerate(ph))
            d2, sounds2, text2 = self.run('A', np.array([[0, *self.tokenizer.tokenize(other), 0]], np.int64), st, np.ones(1, np.float32))
            w = np.zeros(d.shape[-1], np.float32)
            for j in sorted(mix, key=lambda j: HOW[how][mix[j][2]]):
                w[j + 1] = HOW[how][mix[j][2]]
            near = np.maximum(w, .5 * np.maximum(np.r_[w[1:], 0], np.r_[0, w[:-1]]) * (w == 0))
            d, sounds, text = d + (d2 - d) * near, sounds + (sounds2 - sounds) * near, text + (text2 - text) * near
        U = plan(ph, big)
        if P.get('th'):
            registers(ph, U)
        n = lengths(ph, d[0], U, P)
        f0, en, laid = self.run('B', sounds, text, n[None], st)
        en = hush(n, en[0, 0], U, P)
        f = melody(ph, n, f0[0, 0], en, U, P)
        s = strength(n, en, U, P)
        pcm = self.run('C', f[None, None].astype(np.float32), s[None, None].astype(np.float32), laid, st)[0]
        loud = np.flatnonzero(np.abs(pcm) > .005)
        cutoff = max(0, loud[0] - 960)
        pcm = pcm[cutoff:loud[-1] + 2400]
        if P['slack'] != 1:  # drawn together wave by wave, so that the note stays
            import parselmouth
            pcm = parselmouth.praat.call(parselmouth.Sound(pcm.astype(float), 24000), 'Lengthen (overlap-add)', 70, 420, P.get('slow', 1) / P['slack']).values[0].astype(np.float32)
        k = P.get('slow', 1) / P['slack']
        ends = (np.cumsum(n * 2) / 80 - LEAD * P['slack'] - cutoff / 24000) * k
        pcm = placed(pcm, 24000, U, ends, ends - n * 2 / 80 * k)
        return pcm, 24000


    def sing(self, text, voice, seed=None):
        """A line of SONG, sung in his own voice, from the height he talks at to an octave and more above it, a little flat and a little off the beat.
        He says the line once, in one breath, as it would be said; that is taken apart (pyworld: note, timbre, breath), its vowels are drawn out to the
        length of their notes, the notes are laid on, and it is put together again. Until 27 December 2026 the voice maker was asked for the long
        vowels itself, syllable by syllable, an octave above his talk, and what it could not hold was stretched wave by wave: it stuttered ("the U.S.S.A.",
        "a pa-pie"). The steward: "I couldn't understand eye of the tiger. Tony's singing voice sounds glitchy.\""""
        import pyworld as pw
        beat, key, line = SONG[text]
        low, sr, step = text in HUMMED, 24000, .005
        r = np.random.default_rng(sum(map(ord, text)) if seed is None else seed)
        sung = VOWEL + 'aeoAIOWY' + ('m' if low else '')
        ph, at = '', []
        for syl, _, _ in line:
            at.append((len(ph), len(ph) + len(syl.rstrip('- '))))
            ph += syl.rstrip('- ') + (' ' if syl.endswith(' ') else '')
        ph = ph.strip()
        tok = self.tokenizer.tokenize(ph)
        assert len(tok) == len(ph), ph
        st = voice[len(tok)]
        d, sounds, made = self.run('A', np.array([[0, *tok, 0]], np.int64), st, np.array([.8], np.float32))
        n = np.maximum(1, np.round(d[0])).astype(np.int64)
        n[0] = max(n[0], 8)
        f0, en, laid = self.run('B', sounds, made, n[None], st)
        f = f0[0, 0]
        said = f > 40
        mid = np.median(f[said])
        f = np.where(said, mid * 2 ** (2 / 12) * (f / mid) ** .6, f)          # (his own tune, pressed flat, so that there is less to undo)
        y = self.run('C', f[None, None].astype(np.float32), en, laid, st)[0].astype(float)
        end = np.cumsum(n * 2) / 80 - LEAD                                    # (where each sound ends)
        # which moment of the spoken line stands at each moment of the sung one
        src, dst, on = [0., end[0]], [0., .06], []
        for i, ((syl, beats, _), (a, b)) in enumerate(zip(line, at)):
            hold = [j for j in range(a, b) if ph[j] in sung] or [b - 1]
            lo, hi = end[hold[0]], end[hold[-1] + 1]
            pre, vowel, post = lo - end[a], hi - lo, end[b] - hi
            gap = end[b + 1] - end[b] if ph[b:b + 1] == ' ' and b + 1 < len(end) else 0
            want = beats * beat + (r.normal(0, .03) if i < len(line) - 1 else 0)
            more = min(max(vowel * .7, want - pre - post - gap), vowel * 3.6) - vowel
            on.append(dst[-1] + pre)
            for have, get in ((pre, pre), (vowel * .25, vowel * .25 + .15 * more), (vowel * .5, vowel * .5 + .7 * more), (vowel * .25, vowel * .25 + .15 * more), (post, post), (gap, gap)):
                src.append(src[-1] + have)
                dst.append(dst[-1] + max(get, .0005))
        src.append(len(y) / sr)
        dst.append(dst[-1] + max(.05, len(y) / sr - src[-2]))
        f, t = pw.harvest(y, sr, f0_floor=70, f0_ceil=450, frame_period=step * 1000)
        f = pw.stonemask(y, f, t, sr)
        shape, air = pw.cheaptrick(y, f, t, sr), pw.d4c(y, f, t, sr)
        t = np.arange(int(dst[-1] / step)) * step
        where = np.clip(np.interp(t, dst, src) / step, 0, len(f) - 1.001)
        k = where.astype(int)
        w = (where - k)[:, None]
        shape, air = np.exp(np.log(shape[k]) * (1 - w) + np.log(shape[k + 1]) * w), air[k] * (1 - w) + air[k + 1] * w
        voiced = np.where(w[:, 0] < .5, f[k], f[k + 1]) > 0
        # a note begins with its vowel; he slides up or down to it, and a long one shakes a little towards its end
        # Above ROOF he has to reach: he comes in under the note and stays a little under it, takes longer to get up a big leap, and shakes more.
        tune, before = np.full(len(t), float(line[0][2] + key)), line[0][2] + key - 1.
        for i, (_, _, note) in enumerate(line):
            x0, x1, note = 0 if i == 0 else on[i] - .02, on[i + 1] - .02 if i + 1 < len(line) else dst[-1], note + key
            over = 0. if low else max(0., note - ROOF)
            note -= min(.7, .1 * over)
            m = t >= x0
            u = np.clip((t[m] - x0) / max(.05, x1 - x0), 0, 1)
            c = note + (before - note) * np.exp(-np.maximum(0, t[m] - x0) / (.05 + .012 * min(8., max(0., note - before - 4))))
            if x1 - x0 > .45:
                c = c + np.clip((u - .4) / .3, 0, 1) * (.12 if low else .3 + min(.3, .06 * over)) * np.sin(2 * np.pi * 5.3 * (t[m] - x0))
            tune[m] = c
            before = note
        u = t / dst[-1]
        tune += np.interp(t, np.linspace(0, dst[-1], 7), r.normal(0, .12 if low else .24, 7)) - r.uniform(.3, .6) * u   # (he wanders, and has gone flat by the end)
        h = np.hanning(9)
        tune = np.convolve(np.pad(tune, 4, mode='edge'), h / h.sum(), 'valid')
        y = pw.synthesize(np.where(voiced, 440 * 2 ** ((tune - 69) / 12), 0.), np.ascontiguousarray(shape), np.ascontiguousarray(air), sr, step * 1000)
        if low:   # behind closed lips
            F = np.maximum(np.fft.rfftfreq(len(y), 1 / sr), 1)
            y = np.fft.irfft(np.fft.rfft(y) * 10 ** (sum(g * np.exp(-.5 * (np.log2(F / c) / o) ** 2) for c, o, g in [(200, 1.0, 5), (3500, 1.4, -16)]) / 20), len(y))
        size = np.sqrt(np.convolve(y ** 2, np.hanning(4800) / np.hanning(4800).sum(), 'same')) + 1e-4
        y = y * np.clip((.06 / size) ** .3, 0, 2.5)
        if not low:   # (the higher, the louder: a voice going up does not stay as quiet as it was down low)
            y = y * 10 ** (np.clip(.3 * (np.interp(np.arange(len(y)) / sr, t, tune) - 56), -3, 4.5) / 20)
        y = y * (.055 if low else .085) / (np.sqrt(np.mean(y ** 2)) + 1e-9)
        y = np.tanh(y / .8) * .8
        loud = np.flatnonzero(np.abs(y) > .004)
        return y[max(0, loud[0] - 700):loud[-1] + 2400].astype(np.float32).clip(-.97, .97), sr


# ------------------------------------------------------------------- his songs
# What was on the radio when he came up, the titles got wrong. "Get the songs close to the original tunes as legally possible and chalk up the rest to
# his mangled singing" (the steward, 27 December 2026). So each has the record's own speed, minor or major as it is, and its manner: belted and held, bouncing,
# hammered, stabbed, climbing by leaps, low and even. Those are style, free to all. The notes of the hook, one after another, are not, sung badly or
# well: they are the game's own here, and must stay so. Then four old ones he picks up on the way (g_song.js), whose real tunes are free: Take Me Out
# to the Ball Game (1908), Daisy Bell (1892), My Bonnie and When the Saints (traditional). A line: syllables, then (beats, note). g_song.js shows the words.
def _song():
    # seconds to a beat; how far up or down from the notes written (his talk lies round 50); the lines
    songs = [
        # ("Tony's singing needs more range", the steward, 27 December 2026. By their notes the seven of his own decade moved within five to ten half steps, no higher
        #  than he talks. They are written anew, still the game's own notes: they go by leaps now, a fifth, an octave, and each climbs to a last line he has to
        #  reach for, an octave and a third or more from its lowest note; the low even one stays low and goes lower. The four old tunes keep their notes and
        #  are pitched higher. What he sings lies between 43 and 69 now, his talk round 49.)
        (.244, -7, [   # 123 to the minute, minor: belted, the last word held
            ('♪ Livin’ on a pear!', 'lˈɪ-vɪn ˈɑn ə pˈɛɹ', '1.5 57 1 60 1.5 64 1 62 6 69'),
            ('♪ Rent is due and I don’t care!', 'ɹˈɛnt ɪz dˈu ænd I dˈOnt kˈɛɹ', '1.5 69 1 67 2 64 1 62 1.5 64 1.5 60 5 57'),
            ('♪ Yeah, I’m livin’ on a pear!', 'jˈæ Im lˈɪ-vɪn ˈɑn ə pˈɛɹ', '2.5 64 1 64 1.5 67 1 69 1.5 67 1 69 6 72')]),
        (.249, -11, [   # 120, major: a bounce
            ('♪ Gulls just wanna have fun!', 'ɡˈʌlz ʤˈʌst wˈɑ-nə hˌæv fˈʌn', '3 60 1.5 67 1.5 64 1 67 1.5 69 5 72'),
            ('♪ Grab your shoes and everybody run!', 'ɡɹˈæb jɚ ʃˈuz ænd ˈɛv-ɹi-bˌɑ-di ɹˈʌn', '1.5 72 1 69 2.5 67 1 64 1 67 1 64 1 62 1 64 5 60'),
            ('♪ Yeah, gulls just wanna have fun!', 'jˈæ ɡˈʌlz ʤˈʌst wˈɑ-nə hˌæv fˈʌn', '2.5 64 3 72 1.5 69 1.5 67 1 64 1.5 72 5 76')]),
        (.243, -6, [   # 124, major: hammered out, like a man on a truck
            ('♪ Corn in the USA!', 'kˈɔɹn ɪn ðə jˌu-ˌɛs-ˈA', '3 55 1 55 1 59 2 62 2 62 6 67'),
            ('♪ Down the shore on a holiday!', 'dˈWn ðə ʃˈɔɹ ˌɑn ə hˈɑ-lə-dˌA', '2 67 1 67 3 64 1 64 1 62 2 62 1 59 5 55'),
            ('♪ Yeah, corn in the USA!', 'jˈæ kˈɔɹn ɪn ðə jˌu-ˌɛs-ˈA', '2.5 62 3 62 1 59 1 62 2 67 2 67 6 71')]),
        (.275, -7, [   # 109, minor: a march, and a stop after the big word
            ('♪ It’s the pie of the tiger!', 'ɪts ðə pˈI ʌv ðə tˈI-ɡəɹ', '1 57 1 57 3 64 1 60 1 60 3 69 3 64'),
            ('♪ Ring that bell, I’m a fighter!', 'ɹˈɪŋ ðˌæt bˈɛl Im ə fˈI-təɹ', '1.5 64 1 64 3 67 1 64 1 62 3 60 3 57'),
            ('♪ Yeah, it’s the pie of the tiger!', 'jˈæ ɪts ðə pˈI ʌv ðə tˈI-ɡəɹ', '2.5 69 1 64 1 64 3 67 1 64 1 64 3 72 4 69')]),
        (.355, -10, [   # 169, major: up by leaps, to a last note he should not try
            ('♪ Steaks on me!', 'stˈAks ˌɑn mˈi', '3.5 55 2 62 5 67'),
            ('♪ Order what you want, it’s free!', 'ˈɔɹ-dəɹ wˌʌt ju wˈɑnt ɪts fɹˈi', '1.5 60 1 60 1 64 1 62 2 67 1 65 5 72'),
            ('♪ Yeah, the steak’s on me!', 'jˈæ ðə stˈAks ˌɑn mˈi', '2 60 1 60 2.5 67 1.5 72 5 79')]),
        (.2525, -11, [   # 119, major: a dance
            ('♪ I wanna dance with some salami!', 'I wˈɑ-nə dˈæns wɪð sʌm sə-lˈɑ-mi', '1 60 1.5 64 1 60 2.5 67 1.5 64 1.5 69 1 67 2.5 72 3 67'),
            ('♪ Turn the radio up for me!', 'tˈɜn ðə ɹˈA-di-ˌO ˈʌp fɔɹ mˈi', '1.5 60 1 60 2 64 1 64 1.5 67 2 72 1 69 5 67'),
            ('♪ Yeah, I wanna dance with some salami!', 'jˈæ I wˈɑ-nə dˈæns wɪð sʌm sə-lˈɑ-mi', '2.5 72 1 67 1.5 69 1 67 2.5 72 1.5 67 1.5 74 1 72 2.5 76 4 72')]),
        (.2555, -5, [   # 117, major: low, even, every line the same small shape
            ('♪ Every bread you take!', 'ˈɛv-ɹi bɹˈɛd ju tˈAk', '1.5 55 1 55 3 57 1.5 55 5 52'),
            ('♪ Put it back, for goodness’ sake!', 'pˈʊt ɪt bˈæk fɔɹ ɡˈʊd-nəs sˈAk', '1.5 55 1 55 3 57 1 55 2 55 1 57 5 52'),
            ('♪ Yeah, every bread you take!', 'jˈæ ˈɛv-ɹi bɹˈɛd ju tˈAk', '2 57 1.5 55 1 55 3 57 1.5 55 5 48')]),
        (.27, -17, [   # Daisy Bell (Harry Dacre, 1892)
            ('♪ Daisy, Daisy, give me your dancin’ shoe', 'dˈA-zi dˈA-zi ɡˈɪv mi jɚ dˈæn-sɪn ʃˈu', '3 79 3 76 3 72 3 67 1 69 1 71 1 72 2 69 1 72 5 67'),
            ('♪ I’m half crazy, all for the love of stew', 'ˈIm hˈæf kɹˈA-zi ˈɔl fɚ ðə lˈʌv əv stˈu', '3 74 3 79 3 76 3 72 1 69 1 71 1 72 2 74 1 76 5 74'),
            ('♪ It won’t be a stylish carriage', 'ɪt wˈOnt bi ə stˈI-lɪʃ kˈæɹ-ɪʤ', '1 76 1 77 1 76 1 74 2 79 1 76 2 74 4 72')]),
        (.36, -10, [    # Take Me Out to the Ball Game (Norworth and Von Tilzer, 1908)
            ('♪ Take me out to the buffet', 'tˈAk mi ˈWt tə ðə bə-fˈA', '2 60 1 72 1 69 1 67 1 64 3 67 4 62'),
            ('♪ Take me out with the crowd', 'tˈAk mi ˈWt wɪð ðə kɹˈWd', '2 60 1 72 1 69 1 67 1 64 5 67'),
            ('♪ Buy me some peanuts and a second plate', 'bˈI mi sʌm pˈi-nˌʌts ænd ə sˈɛ-kənd plˈAt', '1 69 1 68 1 69 1 64 1 65 1 67 1 67 2 69 1 65 4 62')]),
        (.40, -13, [   # My Bonnie Lies over the Ocean (traditional, in print by 1881)
            ('♪ My money lies over the ocean', 'mI mˈʌ-ni lˈIz ˈO-vəɹ ði ˈO-ʃən', '1 67 1 76 1 74 1 72 1 74 1 72 1 69 1 67 3 64'),
            ('♪ My money lies over the sea', 'mI mˈʌ-ni lˈIz ˈO-vəɹ ðə sˈi', '1 67 1 76 1 74 1 72 1 72 1 71 1 72 4 74'),
            ('♪ Oh, bring back my money to me', 'ˈO bɹˈɪŋ bˈæk mI mˈʌ-ni tə mˈi', '1.5 74 1 69 1.5 74 1 72 1 71 1 69 1 71 5 72')]),
        (.33, -8, [    # When the Saints Go Marching In (traditional)
            ('♪ Oh, when the ants go marchin’ in', 'ˈO wˌɛn ði ˈænts ɡˌO mˈɑɹ-ʧɪn ˈɪn', '1 60 1 64 1 65 4 67 1 60 1 64 1 65 5 67'),
            ('♪ Oh, how I want to be in that number', 'ˈO hˌW I wˈɑnt tə bˈi ɪn ðˌæt nˈʌm-bəɹ', '1 64 1 64 1 62 3 60 1 60 2 64 1 67 1 67 2 67 3 65')])]
    out, notes = {}, {}
    for beat, key, lines in songs:
        for text, ph, tune in lines:
            ph, v = [w + e for w, e in re.findall(r'([^ -]+)([ -]|$)', ph.replace('tʃ', 'ʧ'))], list(map(float, tune.split()))   # (a - joins the syllables of one word)
            assert len(ph) * 2 == len(v), text
            out[text] = (beat, key, [(p, v[2 * i], v[2 * i + 1]) for i, p in enumerate(ph)])
    for text, of in (('♪ Mm-mm mm mm mmm... mm mm mmm...', '♪ Livin’ on a pear!'), ('♪ Mmm mm mm-mm mm mmm...', '♪ Gulls just wanna have fun!'),
                     ('♪ Mm, mm-mm-mm, mm-mm-mm, mm-mm...', '♪ My money lies over the ocean')):
        beat, key, line = out[of]
        mid = sorted(p for _, _, p in line)[len(line) // 2]   # (to himself: the song's shape at under half its size, round the height he talks at)
        out[text] = (beat, 51 - mid, [('mˈʌm ', b, mid + (p - mid) * .45) for _, b, p in line])
    return out


SONG = _song()
HUMMED = {t for t in SONG if t.startswith('♪ Mm')}


if __name__ == '__main__':
    from kokoro_onnx import Kokoro
    k = Kokoro(*sys.argv[1:3])
    line = 'hˌaʊ ɑːɹ juː dˈuːɪŋ? aɪm ɡˈʊd, θˈæŋks.'
    a, b = k.create(line, voice=k.get_voice_style('am_fenrir'), speed=1.1, is_phonemes=True, trim=False)[0], Speaker(sys.argv[1], k.tokenizer).plain(line, k.get_voice_style('am_fenrir'), 1.1)[0]
    same = len(a) == len(b) and not np.abs(a - b).max()
    print('the three parts give', 'exactly what the whole model gives' if same else 'something else than the whole model')
    sys.exit(not same)
