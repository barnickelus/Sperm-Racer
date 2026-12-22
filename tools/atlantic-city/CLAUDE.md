# Working rules for Claude sessions on the Atlantic City game

Read this first, then `NOTES.md` (what was done, learned and open, newest first). Before you finish
a session that worked on the game, add an entry to `NOTES.md`.

## Who decides

The steward is the repository's owner. He decides; Claude leads the work at his request. He is a
fine-art oil painter, not a programmer: explain in plain words, and give him pictures, films and
sounds to judge, not code.

## The game

- Live: https://barnickelus.github.io/Sperm-Racer/atlantic-city.html
- Two birds, Tony (a gull) and Vinny (a crow), over Atlantic City in summer 1927, late October
  1929, summer 1989 and the winter of early 2027. The two are from 1989 and the page opens there
  (the steward's decision, 2026-12-22; `g_road.js` holds the story's order). A lady who feeds the
  birds tells them of a tunnel; it goes one way, to the winter of 2027, where the town has come
  down in the world; a homeless man who talks about doors shows them a dumpster; that opens on
  1927, where people are happy; when they know a few of them the other pipes open.
- Jersey shore talk, sarcastic, forever sizing people up. Tony is out to impress and prove himself;
  Vinny is the harder on himself. In a new year nobody tells them where they are: they work it out,
  and the screen does not name a year they have not found. Most of what they say follows from
  something that happened (`g_events.js`). Bad landings are cartoon crashes; they bounce off people.
- In the code the present is still called `now`; `TODAY()` is true in it.
- Build: `python3 tools/atlantic-city/build.py` (writes `atlantic-city.html` and `ac-edition.json`; commit both). Checks: `node tools/atlantic-city/check-all.mjs`.
  Before a version goes anywhere, play it too: `node tools/atlantic-city/play-test.mjs` (all four
  years in a browser, about two minutes). The checks read the code; they do not see the picture.
  After moving people, benches, kiosks or buildings: `node tools/atlantic-city/overlap-test.mjs` (about a
  minute; nobody may stand in or walk through anything).
- What comes from history and what is invented: `HISTORY.md`. Voices: `VOICES.md`. The research
  database: `research/` (start with `research/BUILDING.md`).

## Rules

- Every sign is the game's own; nothing names a real business. Real names in the research are
  evidence only. The Traymore's name appears only in `HISTORY.md`.
- What people may say of real people and works (the steward asked on 2026-12-21 for talk of each
  year's popular culture and for lines from its pictures and shows; the limits below are Claude's
  reading of that, and his to change):
  - Stars of pictures, music, sport and flying may be named in people's talk. Office-holders,
    racketeers and people of business are not named, nor is any company or its goods. One exception, by the
    steward's word (2026-12-22): the birds may say Monopoly in their talk; no sign, title or picture may.
  - A line of a song, a picture or a show is quoted only from a work published in 1930 or earlier
    (out of copyright in the United States), word for word as its research record has it. In 1989
    and today, works are named and talked about but never quoted.
  - `check-town.mjs` holds these rules; `HISTORY.md` lists what is quoted.
- Music is the game's own, or an old record in the public domain. The steward allowed public-domain recordings on
  2026-12-21 ("Use the public domain audio, start with 1920s recordings"). The limits Claude keeps, his to change: United
  States records first published in 1925 or earlier, of tunes published in 1930 or earlier; without words; nothing from the
  minstrel stage; heard only in 1927 and 1929, from a radio or a phonograph. Each is credited in `ac-music/pd/records.json`
  and `HISTORY.md`; the page names no performer or label. `music/records.py` makes the files; `check-records.mjs` holds
  the limits. Do not recreate existing games or artworks.
- Do not overload the game: prefer details that read at a flying bird's distance, and check the
  cost on a phone.
- The built page carries no test hooks (no `__acw`), keeps the OpenStreetMap credit (three
  times), and names none of the steward's other projects.
- The game is kept apart from the steward's other projects: do not use their code, run their
  checks or keep the game's notes in them (his decision, 2026-12-21).
- Do not change the repository's `index.html` (the racing game, which the build borrows from).
  If a tool changes `mcp/package-lock.json`, put it back.

## Branches and going live

- Work on the session's own working branch. No pull requests unless he asks.
- main is the live game. Push to main only when he says so, each time.
- **Keep the racing game out of it** ("Dont combine sperm racer with Atlantic city game", 2026-12-22). The
  two share a repository, and other sessions push the racing game to main all day. Do not merge main into
  this work, and do not take its new `index.html`: `build.py` draws with the engine at `ENGINE`, one fixed
  commit. To go live: fetch main; in a separate worktree at origin/main cherry-pick this work's own commits;
  check that nothing outside `tools/atlantic-city/`, `atlantic-city.html`, `ac-edition.json`, `ac-voices/`
  and `ac-music/` differs from main; run the checks there; push that to main (if main has moved, do it again on the new main);
  then check that the live page matches the build and that it loads and plays.
