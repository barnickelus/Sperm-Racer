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
    floor=10, roof=14, key=1.06, loud=.35)}
LEAD = .06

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
        """A line of SONG, sung by a man who thinks he can: in his own voice, a little under the note, a little off the beat, sure of the wrong words.
        (Until 27 December 2026 he went over into a gull on the long notes. The steward: "Tony's singing sounds weird. Just make his human
        sounding singing sound a bit off pitch and beat.")"""
        beat, key, line = SONG[text]
        low = text in HUMMED
        r = np.random.default_rng(sum(map(ord, text)) if seed is None else seed)
        ph, at, n_ = '', [], len(line)
        wrong = r.integers(max(1, n_ // 3), n_ - 1) if n_ > 4 and not low else -1       # one note in a line is simply another note
        late = 0
        for i, (syl, beats, note) in enumerate(line):
            a = len(ph)
            sound = syl.rstrip('- ')
            if not low and beats * beat > .3:   # (a held "ay" is an "eh" that closes at the very end; drawn out evenly it is a yowl)
                sound = re.sub('[AIOWY]', lambda m: {'A': 'eɪ', 'I': 'aɪ', 'O': 'oʊ', 'W': 'aʊ', 'Y': 'ɔɪ'}[m[0]], sound)
            if not low and beats * beat > .5 and 'ˈ' not in sound:   # (a weak syllable on a long note fades to nothing unless it is leaned on)
                sound = re.sub('([%s])' % (VOWEL + 'aeo'), r'ˈ\1', sound, count=1)
            ph += sound
            word = syl.endswith(' ') or low
            push = 0 if i == n_ - 1 else r.normal(0, .035 if low else .06) - (.05 if beats >= 2 and not low else 0)   # hurried over the long ones, dragged elsewhere
            secs = max(.17, beats * beat + push - late * .5)
            late = late * .5 + push
            at.append((a, len(ph), secs, note + key + (r.choice([-2, -1, 1]) if i == wrong else 0)))
            ph += ' ' if word else ''
        ph = ph.strip()
        tok = self.tokenizer.tokenize(ph)
        assert len(tok) == len(ph), ph
        st = voice[len(tok)]
        d, sounds, laid0 = self.run('A', np.array([[0, *tok, 0]], np.int64), st, np.ones(1, np.float32))
        want = np.maximum(d[0], 1).copy()
        want[0], longer = 10, {}
        for a, b, secs, note in at:   # the consonants keep their size, the vowel is held for the rest of the note
            hold = [j for j in range(a, b) if ph[j] in VOWEL + 'aeo' or (low and ph[j] == 'm')] or [b - 1]
            if len(hold) == 2 and not low:
                hold = hold[:1]
            rest = [j for j in range(a, b) if j not in hold]
            for j in rest:
                want[j + 1] = np.clip(want[j + 1], 2 if ph[j] in 'mnlɹwszfʃ' or j == b - 1 and secs > .24 and ph[j] in 'ptkv' else 1, max(2.6, min(6, secs * 40 * .32)))
            left = max(3, secs * 40 - sum(want[j + 1] for j in rest) - (1 if ph[b:b + 1] == ' ' else 0))
            free = ph[b:b + 1] == ' ' or b == len(ph)
            held = min(left, 24 if low else 22) if free else left      # (nobody singing to himself holds a note for ever: he lets go and takes a breath)
            made = held if low else min(held, 11)      # (a vowel the maker itself has to hold for long turns to breath: it makes a short one, which is drawn out afterwards)
            if made < held:
                longer[a] = (hold[0], hold[-1], held / made)
            for j in hold:
                want[j + 1] = made / len(hold)
            if ph[b:b + 1] == ' ':
                want[b + 1] = 1 + left - held
        want[-1] = 8
        n = np.maximum(1, np.round(want)).astype(np.int64)
        f0, en, laid = self.run('B', sounds, laid0, n[None], st)
        t = np.arange(f0.shape[-1]) / 80
        ends = np.cumsum(n * 2) / 80 - LEAD
        tune, sag = np.full(len(t), float(at[0][3])), r.uniform(-.75, -.35)      # (by the end of a line he has gone flat by about half a note)
        before = at[0][3]
        for i, (a, b, secs, note) in enumerate(at):
            x0, x1 = ends[a], ends[b]
            m, u = (t >= x0) & (t < x1), np.clip((t - x0) / max(.05, x1 - x0), 0, 1)
            off = r.normal(0, .14 if low else .24) + sag * i / n_
            real = (x1 - x0) * (1 if a not in longer else 1 + (longer[a][2] - 1) * (ends[longer[a][1] + 1] - ends[longer[a][0]]) / (x1 - x0))   # (how long it will be when drawn out)
            tau = u * real
            from_ = np.clip(before - note, -2.5, 2.5) if i else -1.2              # he slides from the last note to this one
            c = note + off + from_ * np.exp(-np.maximum(0, t - x0) / .045)
            if real > .5:   # a long one: a slow shake that comes in late, and it sinks as the breath goes
                c = c + np.clip((u - .35) / .3, 0, 1) * (.16 if low else .34) * np.sin(2 * np.pi * 5.2 * tau) - .25 * u ** 2
            tune[m] = c[m]
            before = note
        k = np.hanning(7)
        tune = np.convolve(np.pad(tune, 3, mode='edge'), k / k.sum(), 'valid')
        hz = 440 * 2 ** ((tune - 69) / 12)
        voiced = f0[0, 0] > 40
        f1 = np.where(voiced, hz, f0[0, 0])
        e1 = en[0, 0].copy()
        for a, b, secs, note in at:   # a held note does not die away under him before its end
            m = (t > ends[a] + .06) & (t < ends[b] - .09) & (secs > .5)
            f1[m] = hz[m]
            e1[m] = np.maximum(e1[m], np.percentile(e1[voiced], 45) if voiced.any() else 3)
        if low:
            m = (t > ends[0]) & (t < ends[-2])
            e1[m] = np.maximum(e1[m], 3.2)
            f1 = np.where((t > ends[0] - .05) & (t < ends[-2] + .05), hz, f1)
        y = self.run('C', f1[None, None].astype(np.float32), e1[None, None].astype(np.float32), laid, st)[0]
        if longer:   # drawn out, wave by wave
            from parselmouth.praat import call
            from parselmouth import Sound
            man = call(Sound(y.astype(float), 24000), 'To Manipulation', .01, 75, 500)
            dt = call('Create DurationTier', 'd', 0, len(y) / 24000)
            for x, z, k in longer.values():
                x0, x1 = ends[x] + .02, ends[z + 1] - .02
                for at_, q in ((x0 - .001, 1), (x0, k), (x1, k), (x1 + .001, 1)):
                    call(dt, 'Add point', float(at_), float(q))
            call([man, dt], 'Replace duration tier')
            y = call(man, 'Get resynthesis (overlap-add)').values[0]
        if low:   # behind closed lips
            F = np.maximum(np.fft.rfftfreq(len(y), 1 / 24000), 1)
            y = np.fft.irfft(np.fft.rfft(y) * 10 ** (sum(g * np.exp(-.5 * (np.log2(F / c) / w) ** 2) for c, w, g in [(200, 1.0, 5), (3500, 1.4, -16)]) / 20), len(y))
        size = np.sqrt(np.convolve(y ** 2, np.hanning(4800) / np.hanning(4800).sum(), 'same')) + 1e-4
        y = y * np.clip((.06 / size) ** .35, 0, 2.5)
        y = y * (.055 if low else .085) / (np.sqrt(np.mean(y ** 2)) + 1e-9)
        y = np.tanh(y / .8) * .8
        loud = np.flatnonzero(np.abs(y) > .004)
        return y[max(0, loud[0] - 700):loud[-1] + 2400].astype(np.float32).clip(-.97, .97), 24000


# ------------------------------------------------------------------- his songs
# What was on the radio when he came up, the titles got wrong. "Get the songs close to the original tunes as legally possible and chalk up the rest to
# his mangled singing" (the steward, 27 December 2026). So each has the record's own speed, minor or major as it is, and its manner: belted and held, bouncing,
# hammered, stabbed, climbing by leaps, low and even. Those are style, free to all. The notes of the hook, one after another, are not, sung badly or
# well: they are the game's own here, and must stay so. Then four old ones he picks up on the way (g_song.js), whose real tunes are free: Take Me Out
# to the Ball Game (1908), Daisy Bell (1892), My Bonnie and When the Saints (traditional). A line: syllables, then (beats, note). g_song.js shows the words.
def _song():
    songs = [
        (.244, 1, [   # 123 to the minute, minor: belted, the last word held
            ('♪ Livin’ on a pear!', 'lˈɪ-vɪn ˈɑn ə pˈɛɹ', '1.5 60 1 62 1 60 1 62 6 64'),
            ('♪ Rent is due and I don’t care!', 'ɹˈɛnt ɪz dˈu ænd ˈI dOnt kˈɛɹ', '1.5 64 1 64 2 62 1 60 1.5 62 1.5 60 5 57'),
            ('♪ There’s a pit in there somewhere!', 'ðɛɹz ə pˈɪt ɪn ðˈɛɹ sˈʌm-wˌɛɹ', '1 57 1 60 2 62 1 60 2 62 1.5 64 6 65')]),
        (.249, 0, [   # 120, major: a bounce
            ('♪ Gulls just wanna have buns!', 'ɡˈʌlz ʤˈʌst wˈɑ-nə hˈæv bˈʌnz', '3 60 1.5 62 1 65 1 62 1.5 64 4 60'),
            ('♪ Hot dog, burger, any ones!', 'hˈɑt dˌɔɡ bˈɜ-ɡəɹ ˈɛ-ni wˈʌnz', '1.5 60 1.5 60 1.5 65 1 62 1 64 1 60 4 64'),
            ('♪ Drop a bag and everybody runs!', 'dɹˈɑp ə bˈæɡ ænd ˈɛv-ɹi-bˌɑ-di ɹˈʌnz', '1.5 65 1 64 2 62 1 60 1 64 1 62 1 64 1 62 5 60')]),
        (.243, 3, [   # 124, major: hammered out, like a man on a truck
            ('♪ Corn in the USA!', 'kˈɔɹn ɪn ðə jˈu ˈɛs ˈA', '3 55 1 57 1 59 2 62 2 60 6 57'),
            ('♪ Butter on it every day!', 'bˈʌ-təɹ ˈɑn ɪt ˈɛv-ɹi dˈA', '1.5 59 1 59 2 60 1 59 1.5 57 1 57 5 59'),
            ('♪ Stuck in my teeth and there to stay!', 'stˈʌk ɪn mI tˈiθ ænd ðˈɛɹ tə stˈA', '2 62 1 62 1.5 59 2.5 60 1 57 1.5 59 1 57 6 55')]),
        (.275, 0, [   # 109, minor: a march, and a stop after the big word
            ('♪ It’s a pie for the tiger!', 'ɪts ə pˈI fɔɹ ðə tˈI-ɡəɹ', '1 57 1 57 4 60 1 57 1 57 3 64 2 60'),
            ('♪ With a cherry on the side!', 'wɪð ə ʧˈɛ-ɹi ˈɑn ðə sˈId', '1 57 1 57 1.5 60 1 60 2 62 1 59 5 57'),
            ('♪ Who bakes for a tiger? Nobody’s tried!', 'hˈu bˈAks fɔɹ ə tˈI-ɡəɹ nˈO-bˌɑ-diz tɹˈId', '1.5 60 2 62 1 60 1 60 2 64 1.5 62 1.5 60 1 59 1.5 60 5 57')]),
        (.355, 0, [   # 169, major: up by leaps, to a last note he should not try
            ('♪ Steaks on me!', 'stˈAks ˈɑn mˈi', '3 55 2 60 4 64'),
            ('♪ Put it on my tab, you’ll see!', 'pˈʊt ɪt ˈɑn mI tˈæb jul sˈi', '1 55 1 55 1 60 1 60 2.5 64 1 62 4 60'),
            ('♪ I’m good for it by half past three!', 'Im ɡˈʊd fɔɹ ɪt bI hˈæf pˈæst θɹˈi', '1 57 1.5 60 1 60 1 62 1 60 1.5 62 1.5 64 4 67')]),
        (.2525, 0, [   # 119, major: a dance
            ('♪ I wanna dance with some salami!', 'ˈI wˈɑ-nə dˈæns wɪð sʌm sə-lˈɑ-mi', '1 60 1.5 62 1 60 2.5 64 1.5 60 1.5 65 1 64 2.5 62 2 60'),
            ('♪ Put a little mustard on me!', 'pˈʊt ə lˈɪ-təl mˈʌs-təɹd ˈɑn mˈi', '1.5 60 1 60 1.5 62 1 62 2 64 1 62 1.5 60 5 65')]),
        (.2555, 0, [   # 117, major: low, even, every line the same small shape
            ('♪ Every breadstick you take!', 'ˈɛv-ɹi bɹˈɛd-stˌɪk ju tˈAk', '1.5 55 1 55 2 57 2 57 1.5 55 5 52'),
            ('♪ Leave the basket, for goodness’ sake!', 'lˈiv ðə bˈæs-kɪt fɔɹ ɡˈʊd-nəs sˈAk', '1.5 55 1 55 2 57 1 57 1 55 2 55 1 57 5 52'),
            ('♪ There’s a guy who forgot his steak!', 'ðɛɹz ə ɡˈI hu fɚ-ɡˈɑt hɪz stˈAk', '1 55 1 55 2 57 1 57 1 55 2 55 1 57 5 50')]),
        (.27, -14, [   # Daisy Bell: seconds to a beat, how far down he takes it
            ('♪ Daisy, Daisy, gimme your dancin’ shoe', 'dˈA-zi dˈA-zi ɡˈɪ-mi jɚ dˈæn-sɪn ʃˈu', '3 79 3 76 3 72 3 67 1 69 1 71 1 72 2 69 1 72 4 67'),
            ('♪ I’m half lazy, all for a bowl of stew', 'ˈIm hˈæf lˈA-zi ˈɔl fɚ ə bˈOl əv stˈu', '3 74 3 79 3 76 3 72 1 69 1 71 1 72 2 74 1 76 4 74'),
            ('♪ I won’t pay a parkin’ ticket', 'ˈI wˈOnt pˈA ə pˈɑɹ-kɪn tˈɪ-kɪt', '1 76 1 77 1 76 1 74 2 79 1 76 1 74 4 72')]),
        (.36, -8, [    # Take Me Out to the Ball Game
            ('♪ Take me out to the buffet', 'tˈAk mi ˈWt tə ðə bʌ-fˈA', '2 60 1 72 1 69 1 67 1 64 3 67 3 62'),
            ('♪ Leave me there for a while', 'lˈiv mi ðˈɛɹ fɚ ə wˈIl', '2 60 1 72 1 69 1 67 1 64 4 67'),
            ('♪ Buy me some shrimp and a second plate', 'bˈI mi sʌm ʃɹˈɪmp ænd ə sˈɛ-kənd plˈAt', '1 69 1 68 1 69 1 64 1 65 1 67 2 69 1 65 3 62')]),
        (.40, -12, [   # My Bonnie
            ('♪ My money went into the ocean', 'mˈI mˈʌn-ni wˈɛnt ˈɪn-tə ði ˈO-ʃən', '1 67 1 76 1 74 1 72 1 74 1 72 1 69 1 67 3 64'),
            ('♪ My money went out with the tide', 'mˈI mˈʌn-ni wˈɛnt ˈWt wɪð ðə tˈId', '1 67 1 76 1 74 1 72 1 72 1 71 1 72 4 74'),
            ('♪ My mother says get a profession', 'mI mˈʌ-ðɚ sˈɛz ɡˈɛt ə pɹə-fˈɛ-ʃən', '1 67 1 76 1 74 1 72 1 74 1 72 1 69 1 67 3 64')]),
        (.33, -5, [    # When the Saints Go Marching In
            ('♪ Oh when the ants come marchin’ in', 'ˈO wˈɛn ði ˈænts kʌm mˈɑɹ-tʃɪn ˈɪn', '1 60 1 64 1 65 4 67 1 60 1 64 1 65 4 67'),
            ('♪ Oh when the ants get in the bread', 'ˈO wˈɛn ði ˈænts ɡɛt ˈɪn ðə bɹˈɛd', '1 60 1 64 1 65 2 67 2 64 2 60 2 64 4 62')])]
    out, notes = {}, {}
    for beat, key, lines in songs:
        for text, ph, tune in lines:
            ph, v = [w + e for w, e in re.findall(r'([^ -]+)([ -]|$)', ph.replace('tʃ', 'ʧ'))], list(map(float, tune.split()))   # (a - joins the syllables of one word)
            assert len(ph) * 2 == len(v), text
            out[text] = (beat, key, [(p, v[2 * i], v[2 * i + 1]) for i, p in enumerate(ph)])
    for text, of in (('♪ Mm-mm mm mm mmm... mm mm mmm...', '♪ Livin’ on a pear!'), ('♪ Mmm mm mm-mm mm mmm...', '♪ Gulls just wanna have buns!'),
                     ('♪ Mm, mm-mm-mm, mm-mm-mm, mm-mm...', '♪ My money went into the ocean')):
        beat, key, line = out[of]
        out[text] = (beat, key - 7, [('mˈʌm', b, p) for _, b, p in line])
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
