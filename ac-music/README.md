# Atlantic City's music

Eleven short loops that play from places in the game, and in `pd/` twenty-four old records, (see "Music from places" in `tools/atlantic-city/VOICES.md`).
Every piece was written for this game by `tools/atlantic-city/music/compose.py`: the notes are chosen by rules from a
seed, over the ordinary chord changes of each style. No melody, arrangement or recording is taken from anywhere.

The instruments are the FluidR3 GM sound bank by Frank Wen, released under the MIT licence, played by FluidSynth.

Each file is mono MP3 at 24 kHz, a loop with half a second to spare before and after it. The name carries a hash of the
file's bytes, so a changed piece is a new name and browsers never keep an old one.

| File | Where it plays | Year |
| --- | --- | --- |
| ballroom27 | the dance band in the Grand Pier's ballroom (a foxtrot) | 1927, and 1929 at night |
| carousel27 | the carousel's band organ (a waltz) | 1927 |
| hipp27 | the circus band in the Hippodrome (a march) | 1927 |
| arcade27 | the coin piano in a penny arcade (a rag) | 1927 |
| radio29 | a radio on a lunch counter (a slow ballad) | 1929 |
| violin29 | someone practising the violin upstairs | 1929 |
| lounge87 | the casino lounges (sax and electric piano) | 1987 |
| arcade87 | the video arcades | 1987 and today |
| records87 | the record shop's door (synth pop) | 1987 |
| venue | the club on the boards (a rock band) | today |
| popnow | the karaoke bar, and the casinos still open | today |

### The game's own theme (`score…`, added 2026-12-27)

One waltz, set five ways: `score27` (1927), `score29` (1929 after the crash), `score32`, `score87`, `scorenow`. Each comes as two files of the same length that run together:
`…bed`, soft chords with a dip left where voices are, and `…tune`, the melody. `g_score.js` brings the tune out when the birds fly far, and takes it away and lowers the bed whenever
somebody talks or a place has music of its own. The tune is also what Tony sings (`cadence.py`). Written and played by `tools/atlantic-city/music/score.py`; mono, 32 and 40 kbps.

## Old records (`pd/`)

Twenty-four American 78 rpm records of 1920 to 1925 (dance bands, jazz, a march, Hawaiian guitars and waltzes), in the public domain in the United States (a record first published before
1926 is free from 1 January 2026, 17 U.S.C. sec. 1401; every tune was published by 1925). They are heard only in 1927 and
1929: the radios' station plays them one after another with the announcer between, and a tea room's or a soda fountain's phonograph plays
its own pile. Who played them, the label, the date and where each transfer comes from (the Library of Congress National Jukebox, the
University of California, Santa Barbara, and the Great 78 Project, by way of the Internet Archive) are in `pd/records.json`
and in `tools/atlantic-city/HISTORY.md`. Each file is mono MP3 at 22.05 kHz and 32 kbps, trimmed, filtered to the record's
own band and brought to the same loudness as the game's pieces, with no tags; the name carries a hash of the file's bytes.
Made by `tools/atlantic-city/music/records.py`.
