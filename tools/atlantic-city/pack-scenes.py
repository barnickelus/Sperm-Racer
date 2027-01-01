#!/usr/bin/env python3
"""The recordings of the talk people have among themselves (g_scene_lines.js).

Every line a grown person says is recorded in the bank of voices of the natures
that say it (A: pier0 and pier1, B: pier2 and pier3, C: pier4 and pier5), a man's
take and a woman's unless the line is marked for one of them.

  pack-scenes.py jobs --out jobs.json [--parts 4]
      lists the takes ac-voices/cast-v2.json does not hold yet, as jobs for
      make-voices.py (--parts: split into that many lists, jobs-0.json and so on)
  pack-scenes.py pack --takes DIR [DIR ...]
      packs the recorded takes (each DIR holds jobs.json and the MP3s) into
      ac-voices/<bank>-<first eight of its sha256>.bin and adds them to the table

  pack-scenes.py drop --want FILE --banks tony vinny
      takes out the lines those voices no longer say: whatever is neither in FILE nor
      written anywhere in the game's source; every other take is kept, byte for byte

  --want FILE   the lines are not those of g_scene_lines.js but a list of
      {"bank","text","how"}, such as bird-lines.mjs writes for Tony and Vinny

  --table FILE  another table than cast-v2.json: cast-old.json holds the accents of
      the old years (accent-lines.mjs lists them)

  --again BANK  (both steps) every line that voice has is recorded anew, not only
      what is missing; packing throws its old packs away
  --only        with --again: just the lines of the list; a line that is no longer
      said is dropped
  --second      (jobs) the list is for the second voice maker, voice2.py: the names
      are left as they are written, which that maker says right

Standard library only. Run check-voices.mjs and check-scenes.mjs afterwards.
"""
import argparse, hashlib, json, pathlib, re, sys

HERE = pathlib.Path(__file__).resolve().parent
VOICES = HERE.parent.parent / 'ac-voices'
BANK = {'A': ('pier0', 'pier1'), 'B': ('pier2', 'pier3'), 'C': ('pier4', 'pier5')}
FAMILY = {1: 'A', 6: 'A', 8: 'A', 4: 'B', 5: 'B', 9: 'B', 2: 'C', 3: 'C', 7: 'C'}
PACK = 270000  # about the size of the packs there already are


def takes():
    """Every (bank, text) the lines call for, in the order they are written."""
    out, seen = [], set()
    for row in (HERE / 'g_scene_lines.js').read_text(encoding='utf-8').split('\n'):
        m = re.match(r'^\s+([^|`/]*)\|(.+)$', row)
        if not m or row.lstrip().startswith('//'):
            continue
        tags, text = m.group(1).split(','), m.group(2).strip()
        if 'k' in tags:
            continue  # a child's line is only read
        fam = {t if t in BANK else FAMILY[int(t[1])] for t in tags if t in BANK or re.fullmatch(r'e[1-9]', t)}
        if len(fam) != 1:
            sys.exit('one bank of voices to a line: ' + row.strip())
        for fem in (0, 1):
            if ('m' in tags and fem) or ('f' in tags and not fem):
                continue
            key = (BANK[next(iter(fam))][fem], text)
            if key not in seen:
                seen.add(key)
                out.append(key)
    return out


# (Tony: 'plain' since 27 December 2026: his own accent in the voice model's own timing and tune, which until then he had only when he put on airs
#  (the steward chose that voice by ear, and kept the accent); before it 'wise', made by rule, at 1.23 to 1.31. The put-on lines are as they were)
ACCENT = {'tony': 'plain', 'vinny': 'jersey-v3', 'dot': 'light'}
PACE = {'tony': {'size': 1.01, 'back': 1.03, 'self': .97, 'talk': 1.0, 'one': 1.04, 'swell': .93}, 'vinny': {'size': 1.07, 'back': 1.09, 'self': 1.02, 'talk': 1.07, 'one': 1.10, 'swell': .92}}


def pace(bank, text, how):
    """How fast a bird says a line: by what kind of line it is, a shout quicker, and no two quite alike."""
    if bank not in PACE:
        return None
    k = int(hashlib.sha256(text.encode()).hexdigest()[:4], 16) / 65535
    return round(PACE[bank][how or 'talk'] * (.965 + .07 * k) * (1.03 if '!' in text else 1), 3)


ONES = ' one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ')
TENS = {2: 'twenty', 3: 'thirty', 4: 'forty', 5: 'fifty', 6: 'sixty', 7: 'seventy', 8: 'eighty', 9: 'ninety'}
NAMES = {'Sousa': 'Sooza', 'Gehrig': 'Gairig', 'LeMond': 'le mahnd', 'Popeye': 'Pop-eye', 'Isham': 'Eyeshum', 'Batdance': 'Bat dance', 'BUFFET': 'buh FAY'}

LETTERS = set('TV PA AC NY OK CD DVD DJ ID VCR USA MTV VHS ATM FBI GPS LED NBA NFL VIP TNT UFO IRS'.split())


def said(text, names=True):
    """The line as it is given to the voice: years as people say them, and names it would get wrong spelled as they sound
    (names=False: the names as they are written, for the second voice maker, which knows them)."""
    two = lambda n: ONES[n] if n < 20 else TENS[n // 10] + ('-' + ONES[n % 10] if n % 10 else '')
    text = re.sub(r'\b(18|19|20)([1-9]\d)\b', lambda m: two(int(m.group(1))) + ' ' + two(int(m.group(2))), text)
    text = re.sub(r'\b(18|19)0([1-9])\b', lambda m: two(int(m.group(1))) + ' oh ' + ONES[int(m.group(2))], text)
    text = re.sub(r'’([1-9]\d)(s?)\b', lambda m: (two(int(m.group(1)))[:-1] + 'ies') if m.group(2) else two(int(m.group(1))), text)  # (’27, the ’30s)
    text = re.sub(r'\bSt\. (?=[A-Z])', 'Saint ', text)  # (or the voice stops at the full stop)
    # (a word of two or three letters in capitals may be read out letter by letter, "You didn't S.E.E. that!": it goes small, unless it is letters)
    text = re.sub(r"(?<![\w’'.])[A-Z]{2,3}(?![\w’']|\.[A-Z])", lambda m: m.group(0) if m.group(0) in LETTERS else m.group(0).lower(), text).replace('mmf!', 'Umff!').replace('MMF!', 'Umff!')
    return (re.sub('|'.join(NAMES), lambda m: NAMES[m.group(0)], text) if names else text).replace('’', "'")


def rate(text):
    """How fast a person in a conversation says a line: an exclamation quicker, a few short words slower, and no two quite alike."""
    k = int(hashlib.sha256(text.encode()).hexdigest()[:4], 16) / 65535
    return round((.955 + .09 * k) * (1.045 if '!' in text else 1) * (.94 if len(text) < 22 and '!' not in text else 1), 3)


def drop(table, table_path, said_now, banks):
    """Lines the voices no longer say go; the takes that shared a pack with them move to a new one, unchanged."""
    # (bird-lines.mjs lists every line of Tony's and Vinny's; the lists of the others leave some out)
    source = '\n'.join(p.read_text(encoding='utf-8') for p in sorted(HERE.glob('*.js')))
    dead = {b: [t for t in table[b] if (b, t) not in said_now and (b in PACE or t not in source)] for b in banks}
    for b in banks:
        for name in {table[b][t][0] for t in dead[b]}:
            old = (VOICES / (name + '.bin')).read_bytes()
            keep = [(bb, t, c) for bb in table for t, c in table[bb].items() if c[0] == name and not (bb == b and t in dead[b])]
            buf = b''.join(old[c[1]:c[1] + c[2]] for _, _, c in keep)
            new = '%s-%s' % (b, hashlib.sha256(buf).hexdigest()[:8])
            at = 0
            for bb, t, c in keep:
                assert buf[at:at + c[2]] == old[c[1]:c[1] + c[2]]
                table[bb][t] = [new, at, c[2]]
                at += c[2]
            if keep:
                (VOICES / (new + '.bin')).write_bytes(buf)
            (VOICES / (name + '.bin')).unlink()
        for t in dead[b]:
            del table[b][t]
        print(b, len(dead[b]), 'lines dropped,', len(table[b]), 'kept')
    table_path.write_text(json.dumps(table, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('what', choices=['jobs', 'pack', 'drop'])
    ap.add_argument('--out', default='jobs.json')
    ap.add_argument('--parts', type=int, default=1)
    ap.add_argument('--takes', nargs='*', default=[])
    ap.add_argument('--want')
    ap.add_argument('--table', default='cast-v2.json')
    ap.add_argument('--banks', nargs='*', default=[])
    ap.add_argument('--again')
    ap.add_argument('--only', action='store_true')
    ap.add_argument('--second', action='store_true', help='the jobs are for voice2.py: names stay as they are written')
    a = ap.parse_args()
    table_path = VOICES / a.table
    table = json.loads(table_path.read_text(encoding='utf-8')) if table_path.exists() else {}
    asked = [(w['bank'], w['text']) for w in json.load(open(a.want, encoding='utf-8'))] if a.want else takes()
    how = {(w['bank'], w['text']): w.get('how') for w in json.load(open(a.want, encoding='utf-8'))} if a.want else {}
    way = {(w['bank'], w['text']): w for w in json.load(open(a.want, encoding='utf-8')) if 'accent' in w} if a.want else {}  # (a list that names the accent of each line: accent-lines.mjs)
    if a.what == 'drop':
        if not (a.want and a.banks):
            sys.exit('drop needs --want and --banks')
        drop(table, table_path, set(asked), a.banks)
        return
    old = set()
    if a.again:
        asked += [] if a.only else [(a.again, text) for text in table[a.again] if (a.again, text) not in how]
        old = {c[0] for c in table[a.again].values()} - {c[0] for b in table if b != a.again for c in table[b].values()}
        table[a.again] = {}
    want = [(bank, text) for bank, text in asked if text not in table.get(bank, {})]
    for bank, _ in want:
        table.setdefault(bank, {})
    if a.what == 'jobs':
        jobs = [{'id': '%s-%04d' % (bank, i), 'bank': bank, 'accent': 'light' if how.get((bank, text)) == 'swell' else way.get((bank, text), {}).get('accent') or ACCENT.get(bank, 'us'), 'swell': how.get((bank, text)) == 'swell', 'lean': way.get((bank, text), {}).get('lean', 0), 'speed': pace(bank, text, how.get((bank, text))), 'rate': rate(text) if how.get((bank, text)) == 'thread' or (bank, text) in way else 1, 'text': text, 'say': said(text, not a.second)}
                for i, (bank, text) in enumerate(want)]
        if a.parts > 1:
            stem = a.out[:-5] if a.out.endswith('.json') else a.out
            for k in range(a.parts):
                json.dump(jobs[k::a.parts], open('%s-%d.json' % (stem, k), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        else:
            json.dump(jobs, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        print(len(jobs), 'takes to record,', len(asked) - len(want), 'already there')
        return
    made = {}
    for d in map(pathlib.Path, a.takes):
        for j in json.load(open(d / 'jobs.json', encoding='utf-8')):
            f = d / (j['id'] + '.mp3')
            if f.exists():
                made[(j['bank'], j['text'])] = f
    missing = [k for k in want if k not in made]
    if missing:
        sys.exit('%d takes are not recorded yet, such as %s: %s' % (len(missing), *missing[0]))
    added = packs = 0
    for bank in sorted({b for b, _ in want}):
        rows, buf = [], b''
        def close():
            nonlocal rows, buf, packs
            if not rows:
                return
            name = '%s-%s' % (bank, hashlib.sha256(buf).hexdigest()[:8])
            (VOICES / (name + '.bin')).write_bytes(buf)
            at = 0
            for text, n in rows:
                table[bank][text] = [name, at, n]
                at += n
            packs += 1
            rows, buf = [], b''
        for b, text in want:
            if b != bank:
                continue
            data = made[(b, text)].read_bytes()
            if not (len(data) > 2 and data[0] == 0xFF and data[1] & 0xE0 == 0xE0):
                sys.exit('not a plain MP3 take (record with this folder’s make-voices.py): %s' % made[(b, text)])
            rows.append((text, len(data)))
            buf += data
            added += 1
            if len(buf) >= PACK:
                close()
        close()
    for name in old - {c[0] for lines in table.values() for c in lines.values()}:
        (VOICES / (name + '.bin')).unlink()
    table_path.write_text(json.dumps(table, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(added, 'takes in', packs, 'packs added to', table_path.name)


if __name__ == '__main__':
    main()
