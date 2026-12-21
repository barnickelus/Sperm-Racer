#!/usr/bin/env python3
"""Old records for 1927 and 1929: American dance-band, jazz, band and Hawaiian-guitar 78s, all in the public domain.

The steward approved public-domain recordings on 2026-12-21 ("Use the public domain audio, start with 1920s recordings").
The limits Claude keeps, which are his to change:
  - United States records only (a foreign record's standing here is less clear).
  - First published in 1925 or earlier: under the Music Modernization Act (17 U.S.C. sec. 1401) a recording published
    before 1926 is out of copyright in the United States from 1 January 2026. (A 1927 record is free only in 2028.)
  - The tune itself published in 1930 or earlier (so the composition is free too).
  - Without words: dance orchestras, jazz bands, a military band, Hawaiian guitars. Nothing from the minstrel stage.
  - Heard only in 1927 and 1929, from a radio or a phonograph. The performers, labels and catalogue numbers are named
    here, in ac-music/pd/records.json and in HISTORY.md, never in the game.

usage: python3 records.py --install RAWDIR
  RAWDIR holds one file per record named <id>.mp3 (or .flac), as downloaded from the source below. Each is trimmed of
  silence at the ends, made mono, filtered to the record's own band (70 Hz to 7 kHz), brought to -18 LUFS, resampled to
  22.05 kHz and written as a 32 kbps MP3 with no tags. The name carries a hash of the file's bytes.
  Writes ac-music/pd/<id>-<hash>.mp3 and ac-music/pd/records.json, and prints the RECORDS table for g_music.js.
needs: ffmpeg with libmp3lame.
"""
import hashlib, json, os, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', '..', '..', 'ac-music', 'pd'))

# id: title, composers (and the year the tune was published), performers, recorded, first published, label, source, kind
# kind: 'dance' (a dance orchestra's foxtrot), 'jazz' (a hot band), 'band' (a march), 'hawaii' (Hawaiian guitars)
RECORDS = {
  'whispering': dict(title='Whispering', composers='John Schonberger (music), 1920', tune_year=1920,
    performers="Paul Whiteman and His Ambassador Orchestra", recorded='1920-08-23', published=1920,
    label='Victor 18690, matrix B-24393-9', kind='dance',
    source='https://archive.org/details/loc-jukebox-37810-whispering',
    original='https://www.loc.gov/item/jukebox-37810/',
    rights='Library of Congress National Jukebox: "Public domain. Sound recording first published 1920"'),
  'aprilshowers': dict(title='April Showers', composers='Louis Silvers (music), 1921', tune_year=1921,
    performers='Paul Whiteman and His Orchestra', recorded='1921-10-27', published=1921,
    label='Victor 18825, matrix B-25675-3', kind='dance',
    source='https://archive.org/details/loc-jukebox-42567-april-showers',
    original='https://www.loc.gov/item/jukebox-42567/',
    rights='Library of Congress National Jukebox: "Public domain. Sound recording first published 1921"'),
  'charleston': dict(title='Charleston', composers='James P. Johnson (music), 1923', tune_year=1923,
    performers='Golden Gate Orchestra (the California Ramblers)', recorded='1925-04-02', published=1925,
    label='Edison 51542, matrix 10292 (issued July 1925)', kind='dance',
    source='https://archive.org/details/edison-51542_01_10292',
    original='University of California, Santa Barbara, Edison Diamond Disc transfer; DAHR matrix 2000157151',
    rights='United States record first published 1925: public domain from 2026 (17 U.S.C. sec. 1401)'),
  'copenhagen': dict(title='Copenhagen', composers='Charlie Davis, 1924', tune_year=1924,
    performers='The Wolverine Orchestra (with Bix Beiderbecke)', recorded='1924-05-06', published=1924,
    label='Gennett 5453-B, matrix 11853', kind='jazz',
    source='https://archive.org/details/78_copenhagen_wolverine-orchestra-davis_gbia0009180b',
    original='The Great 78 Project transfer (George Blood, L.P.)',
    rights='United States record first published 1924: public domain from 2025 (17 U.S.C. sec. 1401)'),
  'tinroof': dict(title='Tin Roof Blues', composers='New Orleans Rhythm Kings (Mares, Pollack, Roppolo, Stitzel, Brunies), 1923',
    tune_year=1923, performers='The Original Memphis Five', recorded='1923-10-04', published=1923,
    label='Victor 19170, matrix B-28718-1', kind='jazz',
    source='https://archive.org/details/loc-jukebox-68232-tin-roof-blues',
    original='https://www.loc.gov/item/jukebox-68232/',
    rights='Library of Congress National Jukebox: "Public domain. Sound recording first published 1923"'),
  'panama': dict(title='Panama', composers='William H. Tyers, 1911', tune_year=1911,
    performers='Friars Society Orchestra (the New Orleans Rhythm Kings)', recorded='1922', published=1922,
    label='Gennett 4968-A, matrix 11182-B', kind='jazz',
    source='https://archive.org/details/78_panama_friars-society-orchestra-tyers-husk-ohara_gbia0446634a',
    original='The Great 78 Project transfer (George Blood, L.P.)',
    rights='United States record first published 1922: public domain from 2023 (17 U.S.C. sec. 1401)'),
  'chattanooga': dict(title='Chattanooga Stomp', composers='Joe Oliver and Alphonse Picou, 1923', tune_year=1923,
    performers="King Oliver's Jazz Band (with Louis Armstrong)", recorded='1923-10-15', published=1923,
    label='Columbia 13003-D, matrix 81300-3', kind='jazz',
    source='https://archive.org/details/king-olivers-jazz-band-chattanooga-stomp-shimmy-one-step-columbia-13003-d-81300-',
    original='a private transfer of the 78; the disc is dated [1923] in the Discography of American Historical Recordings',
    rights='United States record first published 1923: public domain from 2024 (17 U.S.C. sec. 1401)'),
  'margie': dict(title='Margie', composers='Con Conrad and J. Russel Robinson (music), 1920', tune_year=1920,
    performers="Gene Rodemich's Orchestra", recorded='1920', published=1920,
    label='Brunswick 2060-A (November 1920)', kind='dance',
    source='https://archive.org/details/brunswick-2060-a-margie',
    original='a private transfer of the 78',
    rights='United States record first published 1920: public domain from 2021 (17 U.S.C. sec. 1401)'),
  'thunderer': dict(title='The Thunderer', composers='John Philip Sousa, 1889', tune_year=1889,
    performers="Prince's Band", recorded='1920-01-14', published=1920,
    label='Columbia, matrix 46951-3', kind='band',
    source='https://archive.org/details/loc-jukebox-654637-the-thunderer',
    original='https://www.loc.gov/item/jukebox-654637/',
    rights='Library of Congress National Jukebox: "Public domain. Sound recording first published 1920"'),
  'hawaiiandreams': dict(title='Hawaiian Dreams', composers='Herbert Marple', tune_year=1918,
    performers='Ferera and Franchini (Hawaiian guitars)', recorded='1923', published=1923,
    label='Silvertone 2282-A, matrix 5282-A', kind='hawaii',
    source='https://archive.org/details/78_hawaiian-dreams_ferera-and-franchini-marple_gbia0045294a',
    original='The Great 78 Project transfer (George Blood, L.P.)',
    rights='United States record first published 1923: public domain from 2024 (17 U.S.C. sec. 1401)'),
  'kamehameha': dict(title='Kamehameha March', composers='traditional Hawaiian march', tune_year=1900,
    performers='Ferera and Franchini (Hawaiian guitars and xylophone)', recorded='1920', published=1920,
    label='Gennett 4645-B (August 1920)', kind='hawaii',
    source='https://archive.org/details/78_kamchameha-march_ferera-and-franchini_gbia0430083b',
    original='The Great 78 Project transfer (George Blood, L.P.)',
    rights='United States record first published 1920: public domain from 2021 (17 U.S.C. sec. 1401)'),
}

AF = ('silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.2,areverse,'
      'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.3,areverse,'
      'highpass=f=70,lowpass=f=7000,loudnorm=I=-18:TP=-2:LRA=11,aresample=22050')


def install(raw):
    os.makedirs(OUT, exist_ok=True)
    for f in os.listdir(OUT):
        if f.endswith('.mp3'):
            os.remove(os.path.join(OUT, f))
    man, js = [], []
    for rid, r in RECORDS.items():
        src = next((os.path.join(raw, rid + e) for e in ('.flac', '.mp3', '.wav') if os.path.exists(os.path.join(raw, rid + e))), None)
        if not src:
            sys.exit('missing ' + rid)
        tmp = os.path.join(OUT, rid + '.tmp.mp3')
        subprocess.run(['ffmpeg', '-nostdin', '-hide_banner', '-loglevel', 'error', '-y', '-i', src, '-map_metadata', '-1',
                        '-map', '0:a', '-ac', '1', '-af', AF, '-ar', '22050', '-b:a', '32k', '-id3v2_version', '0', tmp], check=True)
        L = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tmp],
                                 capture_output=True, text=True, check=True).stdout)
        h = hashlib.sha256(open(tmp, 'rb').read()).hexdigest()[:8]
        fn = '%s-%s.mp3' % (rid, h)
        os.replace(tmp, os.path.join(OUT, fn))
        man.append(dict(id=rid, file=fn, seconds=round(L, 2), **r))
        js.append('"%s":{"f":"%s","L":%.2f,"k":"%s"}' % (rid, fn, L, r['kind']))
    json.dump(dict(note='Public-domain United States records of 1920 to 1925, heard from radios and phonographs in 1927 and 1929. '
                        'See tools/atlantic-city/music/records.py and HISTORY.md.', records=man),
              open(os.path.join(OUT, 'records.json'), 'w'), indent=1, ensure_ascii=False)
    print('const RECORDS={' + ','.join(js) + '};')


if __name__ == '__main__':
    if len(sys.argv) == 3 and sys.argv[1] == '--install':
        install(sys.argv[2])
    else:
        print(__doc__)
