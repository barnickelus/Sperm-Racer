#!/usr/bin/env python3
"""acdb: the kit behind the Atlantic City research database.

Standard library only (pdftotext is used for PDFs when it is installed; Pillow, if present, shrinks pictures).

  fetch URL [--grep RE] [--ctx N] [--max N] [--page N] [--size N] [--links] [--refresh]
      Print the text of a page (html, pdf, json or plain text). A copy is kept in the cache so a quote can be
      checked against exactly what was read. Use --grep to see only the passages you need.
  check URL "quote"
      Is this exact quote on that page?  exact / relaxed / near / partial / fail.
  image URL
      Save a picture in the cache (shrunk to 1600 px) and print its path, to be looked at with a picture viewer.
  loc search QUERY [--in photos|hh|maps|news|all] [--dates 1920/1929] [--state "new jersey"] [-n 10] [--pg N]
  loc item ID
      Library of Congress: a short list of results (title, date, address, picture), or one record's details.
      Cite a Library of Congress record by its item address, e.g. https://www.loc.gov/item/2005676700/
  validate FILE.jsonl ... [--offline] [--write] [--recheck]
      Check every record's fields, then check every quote against its page. --write saves the result.
  render [--records DIR] [--out DIR]     readable pages by lane and by year
  stats [--records DIR]                  counts
  sources [--records DIR] [--out FILE]   one line per source page, with what was recorded from it

The cache is ACDB_CACHE (default: .srccache beside this file; it is not committed).
"""
import argparse
import datetime
import difflib
import fcntl
import gzip
import hashlib
import json
import os
import re
import subprocess
import sys
import tempfile
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
from html.parser import HTMLParser
from pathlib import Path

HERE = Path(__file__).resolve().parent
CACHE = Path(os.environ.get('ACDB_CACHE') or HERE / '.srccache')
UA = ('Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36 '
      'research-fetch/1.0')
MAX_BYTES = 60 * 1024 * 1024
HOST_DELAY = [('loc.gov', 2.5), ('wikipedia.org', 1.6), ('wikimedia.org', 2.0), ('archive.org', 2.0),
              ('njarchive.org', 1.5), ('census.gov', 1.0), ('nps.gov', 1.0)]

LANES = {'CLO': 'Clothing and what people carry', 'BRD': 'Brands, advertising and signs',
         'ARC': 'Architecture', 'STR': 'Street, boardwalk and beach details', 'CEN': 'Census, economy and prices',
         'TOP': 'Topics, news, slang and customs', 'MAP': 'Maps and geography',
         'TRN': 'Transport and sounds', 'FUN': 'Food, shops, amusements and entertainment',
         'ECO': 'The economy by year and the price of land'}
ERAS = ('1927', '1929', '1932', '1987', '1989', 'now')
ERA_NAMES = {'1927': '1927, summer', '1929': '1929, September to November', '1932': '1932, summer', '1987': '1987, late August to October', '1989': '1989, summer', 'now': 'Now (2025 to 2026)'}
TYPES = ('fact', 'number', 'term', 'event', 'object', 'place', 'reference')
BASIS = ('stated', 'inferred', 'observed')
CONF = ('high', 'medium', 'low')
GEO = ('atlantic-city', 'south-jersey', 'mid-atlantic', 'us', 'world')
SRC_KIND = ('primary', 'official', 'scholarly', 'journalism', 'reference', 'enthusiast', 'catalog')
SYSTEMS = ('people.clothes', 'people.hair', 'people.props', 'people.mix', 'people.work', 'talk', 'signs', 'shops',
           'buildings', 'piers', 'boardwalk', 'street', 'beach', 'vehicles', 'audio', 'map', 'story', 'economy',
           'weather', 'lighting')
REQUIRED = ('id', 'lane', 'topic', 'eras', 'period', 'type', 'claim', 'quote', 'source', 'geo', 'basis',
            'confidence', 'systems', 'build_use', 'sensitive')


def now_iso():
    return datetime.datetime.now(datetime.timezone.utc).strftime('%Y-%m-%dT%H:%M:%SZ')


def today():
    return datetime.date.today().isoformat()


def clean_url(u):
    return u.strip().split('#')[0]


def key_for(url):
    return hashlib.sha256(url.encode()).hexdigest()[:20]


def wire_url(url):
    return urllib.parse.quote(url, safe=":/?&=#%+@~!$'()*,;[]")


# --------------------------------------------------------------------------- fetching

def throttle(host):
    delay = next((d for suf, d in HOST_DELAY if host.endswith(suf)), 1.0)
    CACHE.mkdir(parents=True, exist_ok=True)
    p = CACHE / ('.throttle-' + re.sub(r'[^a-z0-9.-]', '_', host))
    with open(p, 'a+') as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        try:
            last = float(f.read().strip() or 0)
        except ValueError:
            last = 0.0
        wait = last + delay - time.time()
        if wait > 0:
            time.sleep(wait)
        f.seek(0)
        f.truncate()
        f.write(str(time.time()))
        f.flush()
        fcntl.flock(f, fcntl.LOCK_UN)


def http_get(url, tries=5):
    host = urllib.parse.urlsplit(url).hostname or ''
    last = (0, url, '', b'')
    for i in range(tries):
        throttle(host)
        req = urllib.request.Request(wire_url(url), headers={
            'User-Agent': UA, 'Accept': 'text/html,application/xhtml+xml,application/pdf,application/json;q=0.9,*/*;q=0.5',
            'Accept-Language': 'en-US,en;q=0.9', 'Accept-Encoding': 'gzip, identity'})
        try:
            with urllib.request.urlopen(req, timeout=75) as r:
                data = r.read(MAX_BYTES + 1)
                if r.headers.get('Content-Encoding', '').lower() == 'gzip':
                    try:
                        data = gzip.decompress(data)
                    except Exception:
                        pass
                return r.status, r.geturl(), r.headers.get('Content-Type', ''), data
        except urllib.error.HTTPError as e:
            try:
                body = e.read()[:4000]
            except Exception:
                body = b''
            ct = e.headers.get('Content-Type', '') if e.headers else ''
            last = (e.code, url, ct, body)
            if e.code in (429, 500, 502, 503, 504) and i < tries - 1:
                ra = e.headers.get('Retry-After') if e.headers else None
                time.sleep(min(90, int(ra)) if ra and ra.isdigit() else min(90, 5 * 2 ** i))
                continue
            return last
        except Exception as ex:  # timeouts, resets
            last = (0, url, '', repr(ex).encode())
            if i < tries - 1:
                time.sleep(3 * (i + 1))
                continue
    return last


class _Text(HTMLParser):
    SKIP = {'script', 'style', 'noscript', 'template', 'svg', 'iframe', 'select', 'option'}
    BLOCK = {'p', 'div', 'br', 'li', 'ul', 'ol', 'tr', 'table', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'section',
             'article', 'header', 'footer', 'blockquote', 'pre', 'dt', 'dd', 'dl', 'figcaption', 'caption', 'hr',
             'form', 'nav', 'aside', 'main', 'figure', 'details', 'summary'}

    def __init__(self, base):
        super().__init__(convert_charrefs=True)
        self.base, self.out, self.skip = base, [], 0
        self.title, self.in_title = '', False
        self.links, self._href, self._ltxt = [], None, []

    def handle_starttag(self, tag, attrs):
        if tag == 'title':
            self.in_title = True
            return
        if tag in self.SKIP:
            self.skip += 1
            return
        if self.skip:
            return
        if tag in self.BLOCK:
            self.out.append('\n')
        elif tag in ('td', 'th'):
            self.out.append(' ')
        if tag == 'a':
            href = dict(attrs).get('href')
            if href and not href.startswith(('javascript:', 'mailto:', '#')):
                self._href, self._ltxt = urllib.parse.urljoin(self.base, href), []

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
            return
        if tag in self.SKIP:
            self.skip = max(0, self.skip - 1)
            return
        if self.skip:
            return
        if tag in self.BLOCK:
            self.out.append('\n')
        if tag == 'a' and self._href:
            txt = re.sub(r'\s+', ' ', ''.join(self._ltxt)).strip()
            if len(self.links) < 600:
                self.links.append((txt[:120], self._href))
            self._href = None

    def handle_data(self, data):
        if self.in_title:
            self.title += data
            return
        if self.skip:
            return
        self.out.append(data)
        if self._href is not None:
            self._ltxt.append(data)


def html_to_text(raw, base):
    p = _Text(base)
    p.feed(raw)
    p.close()
    text = ''.join(p.out).replace('\xa0', ' ')
    lines = [re.sub(r'[ \t]+', ' ', ln).strip() for ln in text.split('\n')]
    text = re.sub(r'\n{3,}', '\n\n', '\n'.join(lines)).strip()
    return text, re.sub(r'\s+', ' ', p.title).strip(), p.links


def json_to_text(raw):
    try:
        obj = json.loads(raw)
    except Exception:
        return raw
    lines = []

    def walk(o, path):
        if isinstance(o, dict):
            for k, v in o.items():
                walk(v, path + [str(k)])
        elif isinstance(o, list):
            for v in o:
                walk(v, path)
        elif isinstance(o, str):
            if o.strip():
                lines.append('%s: %s' % ('.'.join(path[-2:]), o.strip()))
        elif isinstance(o, (int, float)) and not isinstance(o, bool):
            lines.append('%s: %s' % ('.'.join(path[-2:]), o))

    walk(obj, [])
    return '\n'.join(lines)


def pdf_to_text(data):
    with tempfile.NamedTemporaryFile(suffix='.pdf') as f:
        f.write(data)
        f.flush()
        try:
            r = subprocess.run(['pdftotext', '-enc', 'UTF-8', '-nopgbrk', f.name, '-'], capture_output=True, timeout=300)
        except Exception as ex:
            return ''
        return r.stdout.decode('utf-8', 'replace')


def decode(data, ctype):
    m = re.search(r'charset=([\w-]+)', ctype or '', re.I) or re.search(rb'<meta[^>]+charset=["\']?([\w-]+)', data[:4000], re.I)
    enc = (m.group(1).decode() if m and isinstance(m.group(1), bytes) else m.group(1)) if m else 'utf-8'
    try:
        return data.decode(enc, 'replace')
    except LookupError:
        return data.decode('utf-8', 'replace')


def loc_data_url(url):
    """The Library of Congress shuts its item pages to programs but serves the same record as data."""
    u = urllib.parse.urlsplit(url)
    if u.hostname and u.hostname.endswith('loc.gov') and re.match(r'/(item|resource)/', u.path) and 'fo=json' not in u.query:
        return url + ('&' if u.query else '?') + 'fo=json'
    return url


def get_source(url, refresh=False):
    """Return (meta, text, from_cache). text is None when the page could not be read."""
    url = clean_url(url)
    k = key_for(url)
    tp, mp, fp = CACHE / (k + '.txt'), CACHE / (k + '.meta.json'), CACHE / (k + '.fail.json')
    CACHE.mkdir(parents=True, exist_ok=True)
    if not refresh and tp.exists() and mp.exists():
        return json.loads(mp.read_text()), tp.read_text(encoding='utf-8'), True
    if not refresh and fp.exists():
        f = json.loads(fp.read_text())
        if time.time() - f['t'] < 6 * 3600:
            return f['meta'], None, True
    status, final, ctype, data = http_get(loc_data_url(url))
    meta = {'url': url, 'final_url': final, 'status': status, 'content_type': ctype, 'fetched': now_iso(),
            'bytes': len(data)}
    if status != 200:
        meta['note'] = data[:200].decode('utf-8', 'replace') if status == 0 else ''
        if status in (400, 401, 403, 404, 410):
            fp.write_text(json.dumps({'t': time.time(), 'meta': meta}))
        return meta, None, False
    if len(data) > MAX_BYTES:
        meta['status'], meta['note'] = 0, 'larger than %d MB' % (MAX_BYTES >> 20)
        return meta, None, False
    ct = (ctype or '').lower()
    links = []
    if data[:5] == b'%PDF-' or 'pdf' in ct:
        kind, text, title = 'pdf', pdf_to_text(data), ''
    elif ct.startswith('image/') or data[:4] in (b'\xff\xd8\xff\xe0', b'\x89PNG', b'GIF8'):
        meta['status'], meta['note'] = 0, 'this is a picture: use the image command'
        return meta, None, False
    elif 'json' in ct or data.lstrip()[:1] in (b'{', b'['):
        kind, text, title = 'json', json_to_text(decode(data, ctype)), ''
    elif 'html' in ct or b'<html' in data[:2000].lower() or b'<!doctype html' in data[:200].lower():
        text, title, links = html_to_text(decode(data, ctype), final)
        kind = 'html'
    else:
        kind, text, title = 'text', decode(data, ctype), ''
    if len(text.strip()) < 40:
        meta['status'], meta['note'] = 0, 'no readable text (a scan without a text layer, or a page built by scripts)'
        return meta, None, False
    meta.update({'kind': kind, 'title': title, 'text_chars': len(text),
                 'sha256': hashlib.sha256(text.encode('utf-8')).hexdigest()})
    tp.write_text(text, encoding='utf-8')
    (CACHE / (k + '.links.json')).write_text(json.dumps(links))
    mp.write_text(json.dumps(meta))
    return meta, text, False


# --------------------------------------------------------------------------- quote checking

_TRANS = str.maketrans({'\u2018': "'", '\u2019': "'", '\u201a': "'", '\u201b': "'", '\u201c': '"', '\u201d': '"',
                        '\u201e': '"', '\u2013': '-', '\u2014': '-', '\u2212': '-', '\u00ad': '', '\u200b': '',
                        '\u200c': '', '\u200d': '', '\ufeff': '', '\u00a0': ' '})
_REF = re.compile(r'\[(?:\d{1,3}|[a-z]|edit|citation needed|note \d+|nb \d+)\]', re.I)
_ELL = re.compile(r'\s*(?:\[\.\.\.\]|\[\u2026\]|\.\.\.|\u2026)\s*')


def norm(s):
    s = unicodedata.normalize('NFKC', s).translate(_TRANS)
    s = _REF.sub('', s)
    s = re.sub(r'(\w)-\s*\n\s*(\w)', r'\1\2', s)
    return re.sub(r'\s+', ' ', s).strip().casefold()


def squash(s):
    return re.sub(r'[^a-z0-9]+', '', norm(s))


class Checker:
    """Holds the normalised forms of one page so many quotes can be checked cheaply."""

    def __init__(self, text):
        self.text = text
        self.n = norm(text)
        self._sq = None

    @property
    def sq(self):
        if self._sq is None:
            self._sq = squash(self.text)
        return self._sq

    def check(self, quote):
        segs = [s.strip() for s in _ELL.split(quote.strip()) if len(s.strip()) >= 8]
        if not segs:
            return {'status': 'fail', 'why': 'quote is too short'}
        if all(norm(s) in self.n for s in segs):
            return {'status': 'exact'}
        if all(squash(s) in self.sq for s in segs):
            return {'status': 'relaxed'}
        words = norm(' '.join(segs)).split()
        win = 4
        shingles = [' '.join(words[i:i + win]) for i in range(max(1, len(words) - win + 1))]
        hits = [s for s in shingles if s in self.n]
        cov = len(hits) / len(shingles)
        res = {'status': 'near' if cov == 1 else 'partial' if cov >= 0.7 else 'fail', 'coverage': round(cov, 2)}
        if hits:
            i = self.n.find(hits[0])
            res['nearby'] = self.n[max(0, i - 80):i + len(' '.join(words)) + 120]
        return res


# --------------------------------------------------------------------------- commands: fetch, check, image

def cmd_fetch(a):
    meta, text, cached = get_source(a.url, a.refresh)
    if text is None:
        print('!! %s -> HTTP %s %s' % (a.url, meta.get('status'), meta.get('note', '')))
        return 2
    print('== %s | %s | %s chars | %s | %s %s' % (meta['url'], meta['kind'], format(len(text), ','),
                                                  (meta.get('title') or '')[:90], 'cached' if cached else 'fetched', meta['fetched']))
    if a.links:
        links = json.loads((CACHE / (key_for(clean_url(a.url)) + '.links.json')).read_text())
        rx = re.compile(a.grep, re.I) if a.grep else None
        n = 0
        for t, h in links:
            if rx and not (rx.search(t) or rx.search(h)):
                continue
            print('%s  <%s>' % (t or '-', h))
            n += 1
            if n >= a.max * 8:
                break
        return 0
    if a.grep:
        rx = re.compile(a.grep, re.I)
        shown, end_prev, total = 0, -1, 0
        for m in rx.finditer(text):
            total += 1
            if m.start() < end_prev or shown >= a.max:
                continue
            s, e = max(0, m.start() - a.ctx), min(len(text), m.end() + a.ctx)
            print('--- @%d' % m.start())
            print(text[s:e])
            end_prev, shown = e, shown + 1
        print('(%d matches, %d shown; raise --max to see more)' % (total, shown))
        return 0
    size = a.size
    pages = max(1, -(-len(text) // size))
    p = min(max(1, a.page), pages)
    print(text[(p - 1) * size:p * size])
    print('\n[page %d of %d; use --page N, or --grep REGEX to find a passage]' % (p, pages))
    return 0


def cmd_check(a):
    meta, text, _ = get_source(a.url)
    if text is None:
        print('!! page not readable: HTTP %s %s' % (meta.get('status'), meta.get('note', '')))
        return 2
    r = Checker(text).check(a.quote)
    print(r['status'].upper(), {k: v for k, v in r.items() if k != 'status'} or '')
    return 0 if r['status'] in ('exact', 'relaxed') else 1


def cmd_image(a):
    url = clean_url(a.url)
    d = CACHE / 'images'
    d.mkdir(parents=True, exist_ok=True)
    k = key_for(url)
    have = sorted(d.glob(k + '.*'))
    if have and not a.refresh:
        print(have[0])
        return 0
    status, final, ctype, data = http_get(url)
    ext = None
    if data[:3] == b'\xff\xd8\xff':
        ext = 'jpg'
    elif data[:4] == b'\x89PNG':
        ext = 'png'
    elif data[:4] == b'GIF8':
        ext = 'gif'
    elif data[:4] == b'RIFF' and data[8:12] == b'WEBP':
        ext = 'webp'
    if status != 200 or not ext:
        print('!! not a picture I can read: HTTP %s %s' % (status, (ctype or '')[:60]))
        return 2
    if len(data) > 30 * 1024 * 1024:
        print('!! picture is larger than 30 MB')
        return 2
    path = d / ('%s.%s' % (k, ext))
    path.write_bytes(data)
    try:
        from PIL import Image
        im = Image.open(path)
        im.thumbnail((1600, 1600))
        if ext not in ('jpg', 'png'):
            path.unlink()
            path = d / (k + '.png')
        im.convert('RGB').save(path)
    except Exception:
        pass
    print(path)
    return 0


def _first(v, n=160):
    if isinstance(v, list):
        v = ' | '.join(str(x) for x in v[:3])
    return re.sub(r'\s+', ' ', str(v or ''))[:n]


def cmd_loc(a):
    if a.what == 'item':
        ident = a.query.strip()
        m = re.search(r'/(?:item|resource)/([^/?#]+)', ident)
        url = 'https://www.loc.gov/item/%s/' % (m.group(1) if m else ident)
        meta, text, _ = get_source(url)
        if text is None:
            print('!! HTTP %s' % meta.get('status'))
            return 2
        # read the cached data again as structure for a short summary
        status, final, ctype, data = http_get(loc_data_url(url))
        try:
            item = json.loads(data).get('item', {})
        except Exception:
            print(text[:3000])
            return 0
        print('== %s  (cite this address: %s?fo=json)' % (url, url))
        for k in ('title', 'date', 'created_published', 'contributor_names', 'rights_advisory', 'rights', 'notes',
                  'summary', 'description', 'medium', 'format', 'genre', 'subject_headings', 'location', 'repository',
                  'call_number', 'source_collection', 'reproduction_number'):
            if item.get(k):
                print('%s: %s' % (k, _first(item[k], 600)))
        imgs = item.get('image_url') or []
        if imgs:
            print('pictures: ' + '  '.join(sorted({i.split('#')[0] for i in imgs})[-4:]))
        return 0
    where = {'photos': 'https://www.loc.gov/photos/', 'hh': 'https://www.loc.gov/collections/historic-american-buildings-landscapes-and-engineering-records/',
             'maps': 'https://www.loc.gov/maps/', 'news': 'https://www.loc.gov/collections/chronicling-america/',
             'all': 'https://www.loc.gov/search/'}[a.where]
    params = {'q': a.query, 'fo': 'json', 'c': a.n, 'at': 'results'}
    if a.dates:
        params['dates'] = a.dates
    if a.state:
        params['fa'] = 'location_state:' + a.state.lower()
    if a.pg > 1:
        params['sp'] = a.pg
    status, final, ctype, data = http_get(where + '?' + urllib.parse.urlencode(params))
    if status != 200:
        print('!! HTTP %s (the library limits how fast it can be asked; wait a minute)' % status)
        return 2
    try:
        res = json.loads(data).get('results', [])
    except Exception:
        print('!! not data')
        return 2
    for r in res:
        imgs = sorted({i.split('#')[0] for i in (r.get('image_url') or []) if isinstance(i, str)})
        print('%s | %s | %s' % (_first(r.get('title'), 110), r.get('date', ''), r.get('url', '').split('&q=')[0]))
        d = _first(r.get('description'), 200)
        if d:
            print('    ' + d)
        if imgs:
            print('    picture: ' + imgs[-1])
    print('(%d results; for the full record use: loc item ID)' % len(res))
    return 0


# --------------------------------------------------------------------------- records

def read_jsonl(path):
    recs = []
    for i, line in enumerate(Path(path).read_text(encoding='utf-8').splitlines(), 1):
        if line.strip():
            try:
                recs.append(json.loads(line))
            except json.JSONDecodeError as e:
                recs.append({'_bad': 'line %d is not JSON: %s' % (i, e)})
    return recs


def write_jsonl(path, recs):
    Path(path).write_text(''.join(json.dumps(r, ensure_ascii=False) + '\n' for r in recs), encoding='utf-8')


def words(s):
    return len(re.findall(r"[\w'-]+", s or ''))


def check_record(r):
    err, warn = [], []
    if '_bad' in r:
        return [r['_bad']], warn
    for f in REQUIRED:
        if f not in r:
            err.append('missing field: ' + f)
    if err:
        return err, warn
    if not re.fullmatch(r'[A-Z]{3}-\d{3,4}', str(r['id'])):
        err.append('id must look like CLO-001')
    elif r['id'][:3] != r['lane']:
        err.append('id prefix must equal lane')
    if r['lane'] not in LANES:
        err.append('lane must be one of ' + ','.join(LANES))
    if not isinstance(r['eras'], list) or not r['eras'] or any(e not in ERAS for e in r['eras']):
        err.append('eras must be a non-empty list from %s' % (ERAS,))
    for f, vocab in (('type', TYPES), ('basis', BASIS), ('confidence', CONF), ('geo', GEO)):
        if r[f] not in vocab:
            err.append('%s must be one of %s' % (f, vocab))
    if not isinstance(r['systems'], list) or not r['systems'] or any(s not in SYSTEMS for s in r['systems']):
        err.append('systems must be a non-empty list from the vocabulary')
    if not isinstance(r['sensitive'], bool):
        err.append('sensitive must be true or false')
    if not isinstance(r['topic'], str) or len(r['topic']) < 3:
        err.append('topic is empty')
    if not isinstance(r['period'], str) or len(r['period']) < 2:
        err.append('period is empty (say when the thing was true, e.g. "1920s" or "1923 to 1931")')
    s = r['source']
    if not isinstance(s, dict) or any(k not in s for k in ('url', 'title', 'publisher', 'date', 'kind')):
        err.append('source needs url, title, publisher, date, kind')
    else:
        if not re.match(r'https?://', s['url']):
            err.append('source url must start with http')
        if s['kind'] not in SRC_KIND:
            err.append('source kind must be one of %s' % (SRC_KIND,))
        if r['confidence'] == 'high' and s['kind'] in ('enthusiast', 'reference') and 'also' not in r:
            warn.append('high confidence on a %s source with no second source in "also"' % s['kind'])
    w = words(r['claim'])
    if not 6 <= w <= 130:
        err.append('claim should be 6 to 130 words (is %d)' % w)
    qw = words(_ELL.sub(' ', r['quote']))
    if not 4 <= qw <= 60:
        err.append('quote should be 4 to 60 words (is %d)' % qw)
    if len(r['quote']) > 520:
        err.append('quote is too long')
    if difflib.SequenceMatcher(None, norm(r['claim']), norm(r['quote'])).ratio() > 0.9:
        warn.append('claim is a copy of the quote: put it in your own words')
    if len(r['build_use'] or '') < 15:
        err.append('build_use is too short')
    if r['basis'] == 'observed' and not (isinstance(r.get('data'), dict) and r['data'].get('viewed')):
        err.append('basis observed needs data.viewed (the picture address you looked at)')
    if r['type'] == 'reference' and not (isinstance(r.get('data'), dict) and r['data'].get('rights')):
        warn.append('a reference should say its rights in data.rights')
    for f in ('data',):
        if f in r and not isinstance(r[f], dict):
            err.append('data must be an object')
    if 'also' in r and not (isinstance(r['also'], list) and all(isinstance(x, dict) and 'url' in x and 'quote' in x for x in r['also'])):
        err.append('also must be a list of {url, quote}')
    return err, warn


def cmd_validate(a):
    all_recs, n_err, n_warn, bad_quotes = {}, 0, 0, []
    checkers = {}
    for path in a.files:
        recs = read_jsonl(path)
        seen = set()
        changed = False
        for r in recs:
            err, warn = check_record(r)
            rid = r.get('id', '?')
            if rid in seen or rid in all_recs:
                err.append('duplicate id')
            seen.add(rid)
            all_recs[rid] = r
            for e in err:
                print('ERROR %s %s: %s' % (Path(path).name, rid, e))
            for w in warn:
                print('warn  %s %s: %s' % (Path(path).name, rid, w))
            n_err, n_warn = n_err + len(err), n_warn + len(warn)
            if err or a.offline:
                continue
            v = r.get('verification') or {}
            if not a.recheck and v.get('status') in ('exact', 'relaxed'):
                continue
            quotes = [(r['source']['url'], r['quote'], 'source')] + [(x['url'], x['quote'], 'also') for x in r.get('also', [])]
            results = []
            for url, q, what in quotes:
                url = clean_url(url)
                if url not in checkers:
                    meta, text, _ = get_source(url)
                    checkers[url] = (Checker(text) if text is not None else None, meta)
                ck, meta = checkers[url]
                if ck is None:
                    results.append({'status': 'unreadable', 'why': 'HTTP %s %s' % (meta.get('status'), meta.get('note', ''))})
                else:
                    results.append(ck.check(q))
            main = results[0]
            r['verification'] = {'status': main['status'], 'checked': today()}
            if len(results) > 1:
                r['verification']['also'] = [x['status'] for x in results[1:]]
            changed = True
            if main['status'] not in ('exact', 'relaxed'):
                bad_quotes.append((Path(path).name, rid, main, r['source']['url']))
        if a.write and changed:
            write_jsonl(path, recs)
    for f, rid, res, url in bad_quotes:
        extra = res.get('why') or ('coverage %s' % res.get('coverage', ''))
        print('QUOTE %s %s %s (%s) %s' % (f, rid, res['status'].upper(), extra, url))
        if res.get('nearby'):
            print('      nearby text: ...%s...' % res['nearby'][:300])
    # one page, one kind: the kind says how far a source can be trusted, so records must agree on it
    kinds = {}
    for r in all_recs.values():
        s = r.get('source') or {}
        if s.get('url') and s.get('kind'):
            kinds.setdefault(clean_url(s['url']), {}).setdefault(s['kind'], []).append(r.get('id', '?'))
    for url, ks in sorted(kinds.items()):
        if len(ks) > 1:
            n_warn += 1
            print('warn  source kind differs between records for %s: %s' % (
                url[:90], '; '.join('%s in %d' % (k, len(v)) for k, v in sorted(ks.items()))))
    ok = sum(1 for r in all_recs.values() if (r.get('verification') or {}).get('status') in ('exact', 'relaxed'))
    print('%d records | %d errors | %d warnings | %d quotes not confirmed | %d confirmed' % (
        len(all_recs), n_err, n_warn, len(bad_quotes), ok))
    return 1 if n_err else 0


def load_all(records_dir):
    recs = []
    for p in sorted(Path(records_dir).glob('*.jsonl')):
        recs += [r for r in read_jsonl(p) if '_bad' not in r]
    return recs


def vmark(r):
    s = (r.get('verification') or {}).get('status')
    return 'quote confirmed' if s in ('exact', 'relaxed') else ('quote NOT confirmed (%s)' % s if s else 'quote not yet checked')


def md_record(r):
    s = r['source']
    out = ['**%s** · %s · %s · %s confidence · %s%s' % (r['id'], r['topic'], r['type'], r['confidence'], vmark(r),
                                                       ' · sensitive' if r['sensitive'] else ''),
           '', r['claim'], '',
           '> "%s"' % r['quote'].replace('\n', ' '),
           '> %s, %s, %s (%s) <%s>' % (s['title'], s['publisher'], s['date'], s['kind'], s['url'])]
    for x in r.get('also', []):
        out.append('> also: "%s" <%s>' % (x['quote'].replace('\n', ' '), x['url']))
    out += ['',
            '- Years: %s · Period: %s · Place: %s · Basis: %s' % (', '.join(r['eras']), r['period'], r['geo'], r['basis']),
            '- To build with: %s (%s)' % (r['build_use'], ', '.join(r['systems']))]
    if r.get('data'):
        out.append('- Data: `%s`' % json.dumps(r['data'], ensure_ascii=False))
    if r.get('notes'):
        out.append('- Note: %s' % r['notes'])
    if r.get('see'):
        out.append('- See also: %s' % ', '.join(r['see']))
    return '\n'.join(out) + '\n'


RULE_BANNER = ('> **Rule for builders:** a real name in a record (a brand, business, hotel, pier, show, person, slogan or phone number) '
               'is evidence. Do not put it on a game sign, shop front or prop, or in game talk. Take the style (colours, lettering, '
               'prices, how a slogan is built) and invent the game\'s own name.\n')


def cmd_render(a):
    recs = load_all(a.records)
    out = Path(a.out)
    (out / 'by-lane').mkdir(parents=True, exist_ok=True)
    (out / 'by-year').mkdir(parents=True, exist_ok=True)
    for old in list((out / 'by-lane').glob('*.md')) + list((out / 'by-year').glob('*.md')):
        old.unlink()
    for lane, name in LANES.items():
        rs = [r for r in recs if r['lane'] == lane]
        if not rs:
            continue
        parts = ['# %s (%s)\n' % (name, lane), RULE_BANNER, '%d records. Each shows the exact words it rests on. See ../../SCHEMA.md for the fields.\n' % len(rs)]
        for era in ERAS:
            es = [r for r in rs if era in r['eras']]
            if es:
                parts.append('\n## %s (%d)\n' % (ERA_NAMES[era], len(es)))
                parts += ['\n' + md_record(r) for r in sorted(es, key=lambda r: (r['topic'], r['id']))]
        (out / 'by-lane' / ('%s.md' % lane)).write_text('\n'.join(parts), encoding='utf-8')
    for era in ERAS:
        es = [r for r in recs if era in r['eras']]
        parts = ['# %s: everything recorded (%d records)\n' % (ERA_NAMES[era], len(es)), RULE_BANNER]
        for lane, name in LANES.items():
            ls = [r for r in es if r['lane'] == lane]
            if ls:
                parts.append('\n## %s (%d)\n' % (name, len(ls)))
                parts += ['\n' + md_record(r) for r in sorted(ls, key=lambda r: (r['topic'], r['id']))]
        (out / 'by-year' / ('%s.md' % era)).write_text('\n'.join(parts), encoding='utf-8')
    idx = ['# Index: one line per record\n', RULE_BANNER,
           'Scan this first, then open the record in `by-lane/<LANE>.md` or `by-year/<year>.md`. '
           'Columns: id, years, confidence (h, m, l), topic, the claim cut short.\n']
    for lane, name in LANES.items():
        rs = sorted((r for r in recs if r['lane'] == lane), key=lambda r: (r['topic'], r['id']))
        if rs:
            idx.append('\n## %s (%s), %d records\n' % (name, lane, len(rs)))
            for r in rs:
                c = r['claim'].replace('\n', ' ')
                idx.append('- %s | %s | %s | %s | %s' % (
                    r['id'], ','.join(r['eras']), r['confidence'][0], r['topic'], c if len(c) <= 150 else c[:147].rstrip() + '...'))
    (out / 'index.md').write_text('\n'.join(idx) + '\n', encoding='utf-8')
    cov = ['# Coverage: what each part of the game has records for\n',
           'Each cell counts the records that name that part of the game (the `systems` field) and that year. '
           'A dash means nothing has been recorded yet, which is the list of blanks to fill or to build without a source.\n',
           '| part of the game | ' + ' | '.join(ERA_NAMES[e] for e in ERAS) + ' |',
           '| --- | ' + ' | '.join('---:' for _ in ERAS) + ' |']
    for sy in SYSTEMS:
        cells = [sum(1 for r in recs if sy in r['systems'] and e in r['eras']) for e in ERAS]
        cov.append('| %s | %s |' % (sy, ' | '.join(str(c) if c else '-' for c in cells)))
    cov.append('')
    cov.append('Thin spots (fewer than 3 records): ' + (', '.join(
        '%s in %s' % (sy, e) for sy in SYSTEMS for e in ERAS
        if sum(1 for r in recs if sy in r['systems'] and e in r['eras']) < 3) or 'none'))
    (out / 'coverage.md').write_text('\n'.join(cov) + '\n', encoding='utf-8')
    cpat = re.compile(r'conflict|disagree|differs?\b|dispute|contradict|unsettled|unresolved|not settled|other sources give', re.I)
    cf = ['# Where the sources disagree\n',
          'Records whose notes say that sources conflict, or that a date or figure is unsettled. Read the record before using '
          'the number. Where it matters for the game, the note says which reading is the safer one.\n']
    for lane, name in LANES.items():
        rs = sorted((r for r in recs if r['lane'] == lane and cpat.search(r.get('notes') or '')), key=lambda r: r['id'])
        if rs:
            cf.append('\n## %s (%s)\n' % (name, lane))
            for r in rs:
                cf.append('- **%s** (%s; %s): %s' % (r['id'], ', '.join(r['eras']), r['topic'], (r.get('notes') or '').replace('\n', ' ')))
    (out / 'conflicts.md').write_text('\n'.join(cf) + '\n', encoding='utf-8')
    print('rendered %d records into %s' % (len(recs), out))
    return 0


def cmd_stats(a):
    recs = load_all(a.records)
    print('%d records' % len(recs))
    print('%-5s %-44s %5s %5s %5s %5s %6s' % ('lane', 'name', '1927', '1929', '1989', 'now', 'total'))
    for lane, name in LANES.items():
        rs = [r for r in recs if r['lane'] == lane]
        print('%-5s %-44s %5d %5d %5d %5d %6d' % ((lane, name) + tuple(sum(1 for r in rs if e in r['eras']) for e in ERAS) + (len(rs),)))
    for f in ('confidence', 'type', 'basis', 'geo'):
        c = {}
        for r in recs:
            c[r[f]] = c.get(r[f], 0) + 1
        print('%s: %s' % (f, ', '.join('%s %d' % kv for kv in sorted(c.items()))))
    v = {}
    for r in recs:
        s = (r.get('verification') or {}).get('status', 'unchecked')
        v[s] = v.get(s, 0) + 1
    print('quote check: %s' % ', '.join('%s %d' % kv for kv in sorted(v.items())))
    print('sensitive: %d | pages cited: %d' % (sum(1 for r in recs if r['sensitive']), len({clean_url(r['source']['url']) for r in recs})))
    return 0


def cmd_sources(a):
    recs = load_all(a.records)
    by = {}
    for r in recs:
        for src in [r['source']] + [{'url': x['url'], 'title': '', 'publisher': '', 'date': '', 'kind': r['source']['kind']} for x in r.get('also', [])]:
            u = clean_url(src['url'])
            e = by.setdefault(u, {'url': u, 'title': src['title'], 'publisher': src['publisher'], 'date': src['date'],
                                  'kind': src['kind'], 'records': []})
            if not e['title'] and src['title']:
                e.update(title=src['title'], publisher=src['publisher'], date=src['date'])
            e['records'].append(r['id'])
    for u, e in by.items():
        mp = CACHE / (key_for(u) + '.meta.json')
        if mp.exists():
            m = json.loads(mp.read_text())
            e['retrieved'], e['text_sha256'] = m['fetched'], m['sha256']
    rows = sorted(by.values(), key=lambda e: (-len(e['records']), e['url']))
    Path(a.out).write_text(json.dumps(rows, ensure_ascii=False, indent=1) + '\n', encoding='utf-8')
    print('%d pages -> %s' % (len(rows), a.out))
    return 0


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    f = sub.add_parser('fetch')
    f.add_argument('url')
    f.add_argument('--grep')
    f.add_argument('--ctx', type=int, default=220)
    f.add_argument('--max', type=int, default=10)
    f.add_argument('--page', type=int, default=1)
    f.add_argument('--size', type=int, default=6000)
    f.add_argument('--links', action='store_true')
    f.add_argument('--refresh', action='store_true')
    f.set_defaults(fn=cmd_fetch)
    c = sub.add_parser('check')
    c.add_argument('url')
    c.add_argument('quote')
    c.set_defaults(fn=cmd_check)
    i = sub.add_parser('image')
    i.add_argument('url')
    i.add_argument('--refresh', action='store_true')
    i.set_defaults(fn=cmd_image)
    lo = sub.add_parser('loc')
    lo.add_argument('what', choices=('search', 'item'))
    lo.add_argument('query')
    lo.add_argument('--in', dest='where', choices=('photos', 'hh', 'maps', 'news', 'all'), default='photos')
    lo.add_argument('--dates')
    lo.add_argument('--state')
    lo.add_argument('-n', type=int, default=10)
    lo.add_argument('--pg', type=int, default=1)
    lo.set_defaults(fn=cmd_loc)
    v = sub.add_parser('validate')
    v.add_argument('files', nargs='+')
    v.add_argument('--offline', action='store_true')
    v.add_argument('--write', action='store_true')
    v.add_argument('--recheck', action='store_true')
    v.set_defaults(fn=cmd_validate)
    r = sub.add_parser('render')
    r.add_argument('--records', default=str(HERE / 'records'))
    r.add_argument('--out', default=str(HERE / 'views'))
    r.set_defaults(fn=cmd_render)
    s = sub.add_parser('stats')
    s.add_argument('--records', default=str(HERE / 'records'))
    s.set_defaults(fn=cmd_stats)
    so = sub.add_parser('sources')
    so.add_argument('--records', default=str(HERE / 'records'))
    so.add_argument('--out', default=str(HERE / 'sources.json'))
    so.set_defaults(fn=cmd_sources)
    a = ap.parse_args(argv)
    try:
        return a.fn(a)
    except BrokenPipeError:
        return 0


if __name__ == '__main__':
    sys.exit(main())
