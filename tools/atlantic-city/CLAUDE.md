# Working rules for Claude sessions on the Atlantic City game

Read this first, then `NOTES.md` (what was done, learned and open, newest first). Before you finish
a session that worked on the game, add an entry to `NOTES.md`.

## Who decides

The steward is the repository's owner. He decides; Claude leads the work at his request. He is a
fine-art oil painter, not a programmer: explain in plain words, and give him pictures, films and
sounds to judge, not code.

## The game

- Live: https://barnickelus.github.io/Sperm-Racer/atlantic-city.html
- Two birds, Tony (a gull) and Vinny (a crow), over Atlantic City in summer 1927, 29 October to 14 November
  1929, summer 1989 and the winter of early 2027. The two are from 1989 and the page opens there
  (the steward's decision, 2026-12-22; `g_road.js` holds the story's order). A lady who feeds the
  birds tells them of a tunnel; it goes one way, to the winter of 2027, where the town has come
  down in the world; a homeless man who talks about doors shows them a dumpster; that opens on
  1927, where people are happy; when they know a few of them a trunk on a hotel roof takes them to 1929;
  and a great organ pipe lying by the hall takes them home. **Every way goes one way only and starts in a
  place of its own** (the steward, 2026-12-23); nobody tells them the last one (`g9c_ways.js`).
- **Prices are those of their day** (the steward, 2026-12-23: "make sure pricing is correct on a timeline basis"). Shares are the
  real closes (`g_averages.js`); land comes from the research (`LANDPX` in `g9f_market.js`; `HISTORY.md`, "Prices"). A new price needs a record, or
  is called a guess in `HISTORY.md`. Say what a sum of money is in plain words, with the year that takes it.
- **The winter of 2027 is worn, not ruined** (`d8_worn.js`): most things tired, a few ruined, some fine. Its people are never the joke.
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
  After anything that changes the figure, how people sit or lie, towels, seats or the shape of the sand:
  `node tools/atlantic-city/rest-test.mjs` (about a minute; it asks the graphics card where every point of
  every resting person is; nobody may go through what is under them or through each other).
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

## How people are drawn (the steward's rules, 2026-12-22 and 23)

He sent drawings and paintings of the game's own people, and marked up its pictures. What they teach:
- **The line tells the light.** Thin and warm where the sun falls, heavy and nearly black on the side turned from it and
  underneath ("weighting linework to indicate shadow or lightening linework to indicate lighted side can help a lot").
- **Do not close a shape unless it is an overlap.** A dark ring round a finger's root, a knee or an elbow cuts it off the body
  ("the look of a severed or detachable finger"). A crease is a stroke that begins and dies out. A line runs whole only where one
  form passes before another: chin over neck, crown over brim, collar over coat.
- **Two tones to a thing, one clean edge between them,** where the form turns from the sun; a thin warm edge on the sun's side when
  the light is behind. No soft modelling round every limb near to.
- **One body, not parts.** The skin or the cloth runs on through a joint; nothing is a jointed tube, and no pattern may ring a limb.
- **Hands are not sausages:** a palm with weight, fingers of different lengths that taper and lie together.
- Hems and folds are long curves; hair is a mass with a few locks and a flat plane of light.
- **Draw them from the centre first.** ("Make sure you initially draw them from a centered perspective, not too high up, leading to a
  large of shoulders and torso or too low and too large of a bottom half.") Shape and judge a figure with the lens level with the middle
  of the body, well back, through a long lens (some 110 units off, 24 degrees), from the front, the three-quarter, the side and the back;
  only then look at it from a bird's height. The game's own view on the ground follows this too (`camTick` in `f_birds.js`).
- **When the sun is low, the two tones draw apart** (his film stills of 2026-12-23). The shade goes deep and warm, the light turns orange,
  hair becomes one dark mass, and whoever stands against the sun has a crisp, thin edge of it down that side. At noon the tones are close
  together again. (`pplFlat`; the sun counts only where it reaches: nobody in a building's shade has the edge.)
- **Cut hair ends in tips**, at the brow, before the ear, round the ear and at the nape, never at a ruled edge; a loose curl or two breaks
  the line of the head (`pplTips` in `e2_paint.js`, `neoHair` in `e_people.js`).
- His pictures are a manner to learn from. Do not copy one.

Where it is done: `e3_figure.js` (the body and the clothes on it), `e3_body.js` (how it is joined and bent), `e_people.js` (`PPL_VTX`
poses, `PPL_CONTOUR` the line, `pplFlat` the light, `pplLap` a skirt when she sits), `e2_paint.js` (what is painted on: faces, hair,
lapels, the telephone). Near people (under about 200 units) get the fine figure; far ones are kept simple on purpose.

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
