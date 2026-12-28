# Building from the records: where each part would go in the game

Each record's `systems` field names the part of the game it could feed. This table says which source files in
`tools/atlantic-city/` hold that part. The roles were read from each file's opening comment (December 2026); open the
file and read its first lines before you edit it, because the code moves faster than this note.

| `systems` value | What it is in the game | Files |
| --- | --- | --- |
| `people.clothes`, `people.hair`, `people.props`, `people.work`, `people.mix` | Who is on the boards in each year, what they wear, carry and do | `e_people.js` (the crowd by year), `g_casting.js` (who is cast and in which outfit), `g_player.js` (the figure's body, cloth, hair), `g_mind.js` and `g_drives.js` (natures and feelings) |
| `talk` | What people say to each other and to the birds | `g_scene_lines.js` (people to each other), `g_scene.js` (who stands in company), `g7_tales.js` (the two birds' banter, hints, what people let slip), `VOICES.md` (how lines are recorded) |
| `buildings` | Walls, windows, roofs, colour | `c_build.js` (parts, colours, window styles), `g_near.js` (brick courses, stucco, nails, stains seen close to), and per year `g4c_29.js`, `g4b_89.js`, `g4_now.js`; `g4d_site27.js` for the Convention Hall site in 1927 |
| `signs`, `shops` | Lettering, stands, storefronts | `c_build.js`, `d_piers.js`, and the per-year files above |
| `piers` | The piers and what is on them | `d_piers.js` |
| `boardwalk`, `street`, `beach` | The planks, kerbs, furniture, sand | `b_world.js`, `c_build.js`, `g_near.js`, and the per-year files |
| `vehicles` | Trolleys, cars, buses, trams, the plane, the liner, boats | `g_life.js` |
| `audio` | Sounds that are not voices; music from places; the air between a sound and the ear | `g_air.js`, `g_music.js`, `g_voice.js`, `VOICES.md` |
| `map` | Where things stand | `g6_map.js` with `g6_mapdata.js`, `g8_land.js` with `g8_landdata.js` (the last two of each pair are made by `make_map.py` and `make_land.py`, never by hand) |
| `story` | The deeds, the years, the buildings you can enter | `g5_time.js`, `g7_tales.js`, `g9_inside.js`, `g9d_marigold.js`, `g9b_pawn.js`, `g9c_junction.js` |
| `economy` | Prices, money, finds and trade | `g2_finds.js` (money belongs to its year), `g9e_trade.js`, `DESIGN-trade.md` |
| `weather` | Sea breeze, cloud, fog, rain, storm | `g_weather.js` |
| `lighting` | The sun, shade and shadows, the sky by the hour | `g_sun.js`, `b_world.js` |

## Rules that the records must not break

- **Every sign in the game is the game's own.** A brand, a hotel, a casino or a person named in a record is evidence of
  how things looked and were priced, not a name to put on a sign or in anyone's mouth.
- Records about real buildings and places (the `ARC` and `MAP` lanes) give shape, colour, position and dates. The
  building's real name still stays off the game's signs and out of talk; the game gives its own names to the buildings it
  shows. Real street names are geography, and the game's map already carries them.
- Real people in people's talk: stars of pictures, music, sport and flying may be named as the talk of their day;
  office-holders, racketeers and people of business are not, nor is any company or its goods. A line of a song, a picture
  or a show is quoted only from a work published in 1930 or earlier, word for word as its record has it; in 1989 and today
  works are named, never quoted. (Set on 2026-12-21, when the steward asked for talk of popular culture and lines from
  each time's pictures and shows; `tools/atlantic-city/CLAUDE.md` has the rule, and `check-town.mjs` checks it.)
- The build is `python3 tools/atlantic-city/build.py`; `node tools/atlantic-city/check-all.mjs` runs every check. Nothing in
  this folder is read by the build, so adding or fixing records cannot break the game.
- The built page must not name any of the steward's other projects, and the OpenStreetMap credit must stay (the checks
  look for it).
- Be wary of piling on. The steward's rule is that the game must not be overloaded: prefer a few details that read well
  at a flying bird's distance over many that can only be seen up close, and check the cost on a phone.

## A way to work

1. Pick a year and a part of the game from `views/coverage.md`. Where a cell shows a dash, nothing is recorded yet: either
   research that gap first (see `README.md`, "Adding to it") or build from judgment and say so.
2. Read the records with that `systems` value in `views/by-year/<year>.md`. Prefer `confidence: high`, `basis: stated`.
3. Take the `build_use` line as the researcher's suggestion, not an instruction, and read `notes` for caveats.
4. Build it on a branch, look at it (the checks in `tools/atlantic-city/` render pictures), and show the steward a picture
   or a film, not the code.

## Built so far

- December 2026, the first round from these records: the benches (STR-017), the deck chairs by the rail (STR-022), the
  rolling chairs' canopies and lanes (TRN-021), women's hats in 1927 (CLO-005, CLO-006), bathing suits and caps
  (CLO-001, CLO-002, CLO-003, CLO-016, CLO-017), men's wide trousers (CLO-068), and the 1929 coats and hats (CLO-020,
  CLO-021, CLO-023, CLO-026). `HISTORY.md` says what each took and what was invented around it.
- December 2026, the town's own life (`g_town.js`, `g_town_lines.js`): each year's day of news, written from the `TOP` and
  `FUN` lanes (30 pieces, each naming its records), and the talk of each year from the popular-culture records TOP-073 to
  TOP-148 (72 things to talk of). A new record that should be heard in the game goes into `g_town_lines.js` by hand,
  with its number beside it; `check-town.mjs` then checks that the record exists and that any quoted words match it.
- December 2026, more of the town (`d2_details.js`): Brighton Park (MAP-030, ARC-059), the Fountain of Light in 1929
  (STR-006, FUN-019), the tower hotel rising behind the park in 1929 (ARC-058), steamer decks on the hotel fronts
  (ARC-046, ARC-007), an electric spectacular on the Ocean Pier (BRD-001, BRD-003), trams on the boards in 1989 and
  today (STR-028, BRD-047, BRD-034, TRN-031, STR-040, TRN-062), the pink glass tower of 1989 (ARC-044), and today's
  tallest tower with its lit ball (ARC-022, ARC-023, BRD-024).
- December 2026, the street's sounds and the street close to (`g_radio.js`, `g_air.js`, `d3_street.js`): radios in shops
  and on the beach (TOP-010, BRD-057, TRN-070, TOP-068, TOP-080, TOP-139, TOP-145), motors by year and the trams' chime
  (TRN-063, TRN-033), cars at the people's scale (TRN-010), kerbs and hydrants (STR-048, STR-049), blade signs on corner
  buildings (BRD-014), and rock jetties in 1989 and today (STR-030, STR-032, MAP-035).
- December 2026, old records (`g_radio.js`, `g_music.js`, `ac-music/pd/`): the radios' station and the phonographs of
  a tea room and a soda fountain play twenty-four public-domain American 78s of 1920 to 1925 in 1927 and 1929 (TOP-139 for radio's newness;
  the records' own sources are in `ac-music/pd/records.json`).
- December 2026, the corners of the avenues (`d4_corners.js`, `g_near.js`): traffic lights on the three avenues and cars that
  mind them (TRN-017), the two traffic towers (TRN-018), the fire engine and the flashing signal (TRN-019), the granite
  church at Pacific and Tennessee (ARC-030, ARC-031), and goods in the shop windows (FUN-033 for the shells). The noises
  of the place (`g_noise.js`) are invented and rest on no record.
- December 2026, real days and the news on them (`g_almanac.js`, `g_town_lines.js`): the government's weather and surf records, fetched by
  `make_almanac.py`, and 79 pieces of news dated by their records (TOP-149, TOP-150 and STR-084 were added for them).
- December 2026, the shore's own things (`d5_shore.js`): the roof thermometer (BRD-002), the painted roof board (BRD-004, BRD-006), riders and
  a pony cart in October 1929 (STR-074, STR-075, STR-076), the double-decked coach (TRN-022), the grey lamps of 1989 (STR-026), the crane
  (ARC-020), and today's dunes, fences and mats (STR-082, STR-083, MAP-066).
- December 2026, the rolling chairs by year (`d6_chairs.js`): STR-020, STR-035, TRN-021, TRN-026, TRN-028, TRN-029, TRN-047, TRN-069, BRD-050.
- December 2026, steps from the boards to the beach and the bins by the rail (`d7_stairs.js`): STR-023, STR-027, STR-042. Tony's schemes use BRD-041, CLO-067,
  CEN-031 and FUN-063 (the roll of quarters given on the casino buses).
- December 2026, the winter of early 2027: the present-day town in snow. Its news keeps the pieces that hold in any season (TOP-024, TOP-025,
  TOP-026, TOP-070, TOP-072, STR-050, TRN-067); the summer's own are out of the game but stay in the database. Records for a winter by the sea
  (coats, what stays open, how the boards are ploughed) have not been looked for yet.
- December 2026, the avenues behind the boards (`d10_avenues.js`, `g_street.js`, `d4_corners.js`): doors and porches (ARC-017, ARC-047), traffic
  lights hung over the middle of the crossing (STR-007), no meters before 1937 (STR-010), the trolley on Atlantic and the jitney on Pacific
  with their stops (TRN-005, TRN-009, TRN-011, TRN-035), and the worn pavements of 2027 (ECO-039). Not built: the safety islands of 1921
  (STR-008), for want of room.
