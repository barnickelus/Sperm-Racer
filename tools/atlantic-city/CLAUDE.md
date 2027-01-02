# Working rules for Claude sessions on the Atlantic City game

Read this first, then `NOTES.md` (what was done, learned and open, newest first). Before you finish
a session that worked on the game, add an entry to `NOTES.md`.

## Who decides

The steward is the repository's owner. He decides; Claude leads the work at his request. He is a
fine-art oil painter, not a programmer: explain in plain words, and give him pictures, films and
sounds to judge, not code.

## The game

- Live: https://barnickelus.github.io/Sperm-Racer/atlantic-city.html
- Two birds, Tony (a gull) and Vinny (a crow), over Atlantic City in five times: **home, late August to October 1987**; the winter of early
  2027; summer 1927; 3 September to 14 November 1929; July and August 1932. The dates sit on the tops and bottoms of the market (the steward's yes of
  2026-12-23; `HISTORY.md`, "The five dates"). The page opens at home on 25 August 1987 (`g_road.js` holds the story's order). A lady who feeds the
  birds tells them of a tunnel; it goes one way, to the winter of 2027, where the town has come down in the world; a homeless man who talks about
  doors shows them a dumpster; that opens on 1927, where people are happy; a trunk on a hotel roof takes them to 1929; the broker's safe, to
  1932; and a great organ pipe lying by the hall takes them home. **Every way goes one way only and starts in a place of its own** (the steward,
  2026-12-23); nobody tells them the last one (`g9c_ways.js`).
- **What they are after:** money, and the town. Shares in 1927; the crash of 1929 played both ways, and wiped out if they are wrong
  (`g9f_market.js`); whole blocks for the taxes in 1932, sold to a casino at home for five times what odd lots fetch (`g9g_land.js`). 19 October 1987 is
  the deadline.
- **Nobody knows a thing too early** (the steward, 2026-12-23: "Make sure the charactars dont know things from time travel before there supposed
  to. Event driven dialogue?"). A bird's line about a year, a crash or a person carries what he must have seen first (`KNOW` in `g_know.js`;
  tags such as `f27`, `-tops`); a townsperson's line belongs to its day. `check-know.mjs` and `check-town.mjs` hold it. New talk should follow something that happened.
- **A line a bird can say lives in a table, never in the code that says it** (`BIRD_ONE`, `BIRD_STORY`, `BANTER_*`). The lists that are
  recorded are made from the tables: a line written into code is silent, and no check hears it.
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
  The checks read the code; they do not see the picture. Before a version goes anywhere, play it too, all five years, at most two browsers at a time
  (each takes year names, about 40 s to 90 s for two years):
  - `play-test.mjs`: every year opens, and what the game promises works. `money-test.mjs`: the crash, the land and the casino sale, through the panels.
  - `overlap-test.mjs`: nobody stands in or walks through anything. After moving people, benches, kiosks or buildings.
  - `rest-test.mjs`: nobody at rest goes through what is under them (it asks the graphics card where every point is). After changing the figure, seats, towels or sand.
  - `foot-test.mjs`: nobody slides; a foot on the ground stays where it is, and whoever is bumped takes a step.
  - `body-test.mjs` (no browser, half a minute): who is knocked is a body with weight, and catches themselves; struck out of a dive they sit down and get up again. After any change to `g_body.js`.
  - `dive-test.mjs`: both birds are flown hard into walls and people in every year: the game goes on, whoever is struck stumbles or goes down clear of walls and gets up, the bird comes down a couple of feet back from them, no child is knocked over. After any change to `g_slap.js`, `g_slam.js` or `g_knock.js`.
  - `ground-test.mjs`: nothing unseen stops a bird on foot, and the two birds are never in one place.
  - `air-test.mjs`: no unseen walls: where a bird is kept out something is drawn, and where it is let through nothing is.
  - `way-test.mjs` (takes no years, about four minutes): once round through the five ways in one sitting; each year must look as it does opened straight, and the tunnel must not tell where or when it goes. After anything kept from one year to the next, and after any change to the ways.
  - `roof-test.mjs`: a bird on a roof stands on what is drawn. `glow-test.mjs`: nothing glows from far away by day.
- What comes from history and what is invented: `HISTORY.md`. Voices: `VOICES.md`. The research
  database: `research/` (start with `research/BUILDING.md`).
- **The Lady has to be found** (the steward, 2026-12-31: "I think the woman who tells about the tunnel is too close ... they hear about a woman who
  speaks bird and a bird or birds tell about her as someone who can help"; "some of the other birds treat her like an oracle.  But to humans she still
  seems like a crazy bird lady"). In 1987, until she has told them, she is at her house where the pines begin; her pigeons at the rail tell of her and
  the Deacon, an egret in the meadows, gives the way (`g7b_road.js`, "THE LADY, 1987"). The joke is never on her: she is right, and kind.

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
    (out of copyright in the United States), word for word as its research record has it. In 1987
    and today, works are named and talked about but never quoted.
    One exception, at the steward's word (27 December 2026): Tony sings with the words wrong, and
    Vinny puts him right. Of a hit of the 1980s only the title is used, bent; the tune and all other
    words must be the game's own. Speed, minor or major and manner follow the record, as near as the
    law lets them (his word); the notes of the hook do not, sung badly or well. A real tune only where it is
    free (HISTORY.md lists them), and he knows an old song only after he has heard it.
  - `check-town.mjs` holds these rules; `HISTORY.md` lists what is quoted.
- Music is the game's own, or an old record in the public domain. The steward allowed public-domain recordings on
  2026-12-21 ("Use the public domain audio, start with 1920s recordings"). The limits Claude keeps, his to change: United
  States records first published in 1925 or earlier, of tunes published in 1930 or earlier; without words; nothing from the
  minstrel stage; heard only in 1927 and 1929, from a radio or a phonograph. Each is credited in `ac-music/pd/records.json`
  and `HISTORY.md`; the page names no performer or label. `music/records.py` makes the files; `check-records.mjs` holds
  the limits. Do not recreate existing games or artworks.
- The hip-hop version of the waltz is heard as the theme only after the two birds have picked it up from the car in 2027 (`ROAD.beat`), and then
  only at moments of the story (`acScore.cue`), never on a timer and never in the old years. The rock version is not in the game until the steward approves it.
- Do not overload the game: prefer details that read at a flying bird's distance, and check the
  cost on a phone.
- A year is built in steps (`buildParts` in `h_tail.js`): on the way between years a slice to a picture, with no birds and no town until the
  last step. Nothing that runs while a year is built, or after a delay, may take the birds or the people for granted (`hudJob` looks first).
  A step added to the building keeps the order of the calls, and so the dice. The two birds on the travel screen are pictures of their own
  figures (`ac-people/fly-*.webp`): if the birds' looks change, make the sheets again (NOTES, thirty-ninth round).
- A favor taken on from the Don comes before every other errand, and before the ways between the years (`donHot`).
- The built page carries no test hooks (no `__acw`), keeps the OpenStreetMap credit (three
  times), and names none of the steward's other projects.
- The game is kept apart from the steward's other projects: do not use their code, run their
  checks or keep the game's notes in them (his decision, 2026-12-21).
- Do not change the repository's `index.html` (the racing game, which the build borrows from).
  If a tool changes `mcp/package-lock.json`, put it back.

## The two birds are not alike (the steward, 2026-12-27)

- **Vinny is the nimble one on land**: he lands late and on his feet, and on more things than the map of heights knows (a grown-up's head, a tram, a car: `g_perch.js`).
  **Tony is the one for the sea**: he goes in clean from a stoop, ducks under and fishes. A new skill goes to the bird it belongs to, not to both.
- **Tony has Vinny's back, to a fault**: whoever shoos Vinny hears from Tony. It is all bark: nobody is touched, and never a child.
- **Both flirt with grown-ups on the beach**, mildly; the joke is on the bird, and never with a child.
- **A remark that would repeat is left unsaid.** Crashes are counted (`EV.hits`); the lines know the count.
- **Tony talks in the voice model's own timing and tune, with his Jersey accent** (accent `plain`; he chose it by ear on 2026-12-27 and said the accent stays; its rise and fall is 10% wider than the model's, `wide`, also at his word). Do not
  go back to the rule-made timing and tune (`wise`) unless he asks, and do not take the accent out. **His songs span an octave or more** and end on a note he has to
  reach for; the hums stay low and small.
- **There is no star at a blow, and out of a real dive the bird does not fly off; nor does he stay on whoever he struck** (his words of 2026-12-29 and 2026-12-31; `g_slam.js`): from `SLAM_V` on he bounces back a couple of feet and lies dazed there, and they stumble or fall back, each for a couple of seconds that grow with his pace.
- **Everybody is one figure at all three distances** (`pplThree`, `e5_slim.js`; his word of 2026-12-29): near, middle and far are cut from the same Cora-made figure. Bands and hair keep their points in the middle one; far off the head is the plain one.
- **A voice comes to rest at the end of a thought** (`cadence.py`: `shut`, `rested`, `dying`): no note hummed on through a full stop.
- **The two birds talk as his reference recordings do** (his pack of 30 December 2026, "Ok can you use this for their voices"; `VOICES.md`, "The steward's reference recordings"). Vinny ("V03", "Finished accent"): his own timing, low register and dry delivery kept, a real th in the time his d took, a stressed T at the head of a word tightened (accent `jersey-v3`). Tony ("T05 is the approved accent baseline", "T06" the latest performance): the same T, a beat between sentences, a softer turn back to Vinny (`crisp`, `stop`, `echo`, `turn` in `WAY`; `finish` in `cadence.py`). The pack's recordings are for measuring: they are not in the repository, and he has not asked for them to be.
- **The second voice maker (`voice2.py`) follows only a made voice**, cut from the game's own packs, never a real person's. Nothing made with it is in `ac-voices/`, and nothing goes in until he says so: his samples of 29 December (Tony 12 and 13, Vinny B to H; `cue.py`) were set aside by his pack of the day after.
- **Real people's recordings are measured, never used** (`voicescope.py`; `VOICES.md`, "Seeing a voice"): they stay out of the repo, no voice follows them, and the source and its licence are named.
- **Women's figures vary from one to the next** ("They should vary amongst characters", 2026-12-27; `e_people.js`), never a child's.
- **Accents follow the record** ("i would try defer to historical accuracy", 2026-12-27): the posh voice only for the few who had it, and only in the old years; everyone else as their place and year spoke (`tongue` in `g_casting.js`; `HISTORY.md`, "Who spoke how").
- **What a shop's sign says is what is in its window** (`g_windows.js`): a new shop sign needs its row in `WD_OF`.
- **The town keeps hours** (`g_hours.js`). What is lit, open or shut at an hour comes from `HRS` and nothing else, near and far alike: a new window, sign or shop front asks it (`acwLitWin`, `acwShut`, `shopOpenNow`). What is going
  on this minute (fireworks, lamps coming on, shops shutting, dawn, a dog) is named once, in `hoursNear`, for the people's talk (`n:` tags) and the birds' (`BANTER_HOURS`).
- **The lamps' rows are written down in two places** (`LAMP_GL` in `g_sun.js`, the light; `LAMP_AT` in `g_lamps.js`, shadows and the wet): a row of lamps moved must be moved in both. A new kind of ground
  (a new material key) that should be wet goes in `LAMP_GROUND`; something very long that casts a shadow goes in `LAMP_NOCAST`.
- **A light by the sea shows in the sea** (`seaLights` in `g_sun.js`): a lit building or a ride put on a pier, or a row of lamps moved, needs its row there. Twelve rows at most, and the sea is the biggest thing in the picture: measure before adding.
- **Signs and speech cards are lettered by their year** (`a2_letters.js`, `g_frame.js`; dates in `HISTORY.md`, "Lettering"). A new face needs its year there. The
  birds' own cards stay 1980s, except when one of them puts on the old posh voice.

## What the steward's pictures of 2026-12-23 taught

- What is drawn is what is stood on: a building pulled down takes its walls out of the birds' ground too, and a roof is felt where it is seen.
- No colour goes below black or above white on the way through a shader: one bad dot of a thing far off is blown up by the glow into a block of light.
- A panel that scrolls has paper of `rgba(251,244,228,.99)`, never solid: Chrome leaves out what is behind a solid one, and shows a black patch above it.
- Nobody moves without a step. A push moves the body over its feet first, and then the feet follow.
- **Whoever is near has a heart and lungs** (`g_vital.js`, his idea of 2026-12-24): what they do (1 to 10), then the heart, the breath, the voice, and what they do next, in that order. A new gesture that costs effort gets its number in `VT_WORK`
  or `VT_KD`; how winded somebody looks, sounds or acts is read from `vitalOf(q)`, never written for one scene. `check-vital.mjs` holds it (no browser, a second).
- **A note goes at the end of a line, never in the middle.** "// (a note) const r=B.r;" is a note from end to end: the code in it is never run, the page still reads as good grammar, and the game stops only when a bird
  comes to that spot (28 December 2026: every hard dive into a wall stood still). `check-undef.mjs` finds it, and any name nobody made.
- **A push is a force, not a written movement** ("youre trying to puppet the look of gravity when a force needs to be applied", 2026-12-24). Who is knocked is a body with weight (`g_body.js`): change its weights, muscles or limits, never
  its poses. The feet it starts from are the walker's own (`gaitFeet` in `g_knock.js`): what changes a step in `PPL_VTX` is changed there and in `gaitOf` too. `node check-figure.mjs` holds the knees of a walk to a walker's.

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
- **Before two drawings are lined up, give them the same viewpoint: distance and height.** ("When lining up drawings, we need to make sure
  [they] are from the same viewpoint distance and height", 2026-12-23.) A photograph or an X-ray is taken from close by and what is nearer
  comes out larger; a figure drawn without perspective is not. Work out where the other picture was taken from, draw ours from there
  (`FAN` in `anatomy/cell.mjs` does it for a standing X-ray), and only then compare.
- **When the sun is low, the two tones draw apart** (his film stills of 2026-12-23). The shade goes deep and warm, the light turns orange,
  hair becomes one dark mass, and whoever stands against the sun has a crisp, thin edge of it down that side. At noon the tones are close
  together again. (`pplFlat`; the sun counts only where it reaches: nobody in a building's shade has the edge.)
- **Cut hair ends in tips**, at the brow, before the ear, round the ear and at the nape, never at a ruled edge; a loose curl or two breaks
  the line of the head (`pplTips` in `e2_paint.js`, `neoHair` in `e_people.js`).
- **Real muscles, not painted ones** ("go back to the original rigging with muscles instead of putting fake muscles", 2026-12-24). A muscle's shape comes from the study's rig (`anatomy/rig.mjs`: muscles fixed to
  bones that move; a tendon keeps its length, the fleshy part bunches or thins). To change one, change the rig, look at it bent and straight (`anatomy/rig.sh`), then run `anatomy/to-muscle.sh` (about 4 minutes)
  to measure `e3_muscle.js` again; the same after any change to the study, to `e3_tables.js` or to the weights round the shoulder. The strands themselves are measured on a real body (`anatomy/muscles.mjs`, numbers
  only; its source and licence stand in it and in NOTES.md): how developed they are is `fit` in `anatomy.mjs`. Never draw a muscle on the game's figure.
- **One skin over all the muscles, tied down in a few places, and only those ties are drawn** ("some sort of fascia element ... We still need to ultimately simplify and use the neoproto style linework",
  2026-12-24). `anatomy/fascia.mjs` lays a taut sheet over the measured muscles: small ones melt into a few big forms, and where the sheet is tied to bone two forms meet in a crease. A tie with a weight (`l`) is a
  drawn line, heaviest at one place, running out at both ends, thinner in the light. Few lines: under the breast from the pit of the arm, the arch of the ribs, the middle, the spine, the edge of the blade. To move or
  add one, change `TIES`, run `node anatomy/to-muscle.mjs pack <folder of the measured poses>` (seconds; nothing is measured again) and look. A child has none but the spine.
- **Flat colour, one shade, a few lines.** Near the lens the light falls on those muscles (`pplFlesh` in `e2_paint.js`): plain on a lean
  man, half as strong on a woman, faint on a child or a stout person. The one shade falls by the broad form, so that it lies in one piece; the muscles' relief only leans on it, softly. Skin's shade is a warm brown, never mauve; the line round the figure is thin and dark brown.
- **Weight shows.** Who leans back on their hands has straight, nearly upright arms that go outward from the elbow, the hands
  wide of the shoulders, flat palms, shoulders locked (up by the chin and back)
  with the ribs, the neck and the head hanging between them and the breast drawn long toward the arms, the fingers spread out to the side and a little forward and the thumbs ahead (his photographs); who sits lets the back go round. Look at hands
  from behind and above as well as from the side ("make sure the reclining man's hands and forearms are facing the right way", 2026-12-24).
- His pictures are a manner to learn from. Do not copy one.

Where it is done: `e3_tables.js` (the measured body in slices; made by `anatomy/to-game.mjs` from the study, never by hand),
`e3_muscle.js` (how the muscles push it out in each pose; made by `anatomy/to-muscle.mjs`, never by hand),
`e3_figure.js` (the clothes on it), `e3_body.js` (how it is joined and bent), `e_people.js` (`PPL_VTX`
poses, `PPL_CONTOUR` the line, `pplFlat` the light, `pplLap` a skirt when she sits), `e2_paint.js` (what is painted on: faces, hair,
lapels, the telephone). Near people (under about 200 units) get the fine figure; far ones are kept simple on purpose.

## Branches and going live

- Work on the session's own working branch. No pull requests unless he asks.
- main is the live game. Push to main only when he says so, each time.
- **Keep the racing game out of it** ("Dont combine sperm racer with Atlantic city game", 2026-12-22). The
  two share a repository, and other sessions push the racing game to main all day. Do not merge main into
  this work, and do not take its new `index.html`: `build.py` draws with the engine at `ENGINE`, one fixed
  commit. To go live: fetch main; in a separate worktree at origin/main cherry-pick this work's own commits;
  check that nothing outside `tools/atlantic-city/`, `atlantic-city.html`, `ac-edition.json`, `ac-voices/`,
  `ac-people/`, `ac-music/` and `ac-fonts/` differs from main; run the checks there; push that to main (if main has moved, do it again on the new main);
  then check that the live page matches the build and that it loads and plays.
