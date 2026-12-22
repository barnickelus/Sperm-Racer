# Atlantic City research database

A store of checked details about Atlantic City, New Jersey, for whoever builds the game next. It covers four years:
**summer 1927, late October 1929, summer 1989 and today (2025 to 2026)**, and nine subjects: clothing, brands and
advertising, architecture, street and boardwalk details, census and prices, topics and slang, maps, transport and sounds,
food and amusements.

Nothing here is read by the game's build. The built page is made from the `.js` files one folder up; this folder is
reference material, like `HISTORY.md`, and may not change the live game.

## What is in the folder

| Path | What it is |
|---|---|
| `records/<LANE>.jsonl` | The database. One record per line, each with the exact words it rests on. |
| `views/index.md` | One line per record: the quickest way to see what exists. Read this first, then open the record. |
| `views/by-year/<year>.md` | The same records as readable pages, one per year. Start here to build a year. |
| `views/by-lane/<LANE>.md` | The same, one per subject. |
| `views/coverage.md` | A table of which parts of the game have records for which year, and the blanks. Read it before you trust that something is covered. |
| `views/conflicts.md` | Records whose notes say the sources disagree, or that a date or figure is unsettled (36 entries; a few only say "the 1989 wording may differ"). |
| `sources.json` | Every page cited, with what was taken from it and a fingerprint of the text read. |
| `gaps/<LANE>.md` | What the researchers looked for and could not confirm. A result in itself. |
| `SCHEMA.md` | What each field means. Read this before using the records. |
| `BUILDING.md` | Which game files each part of the database would feed, the rules the records must not break, and a way to work. |
| `CHECKS.md` | The hand checks: claims read against their pages, what was wrong, what was fixed. |
| `METHOD.md`, `lanes/` | The brief the researchers followed, and what each was asked to find. |
| `acdb.py` | The kit: fetch and keep a page's text, check a quote, validate, render. Standard library only. |

## How to use it

1. Read `SCHEMA.md` (five minutes).
2. For a year, read `views/by-year/<year>.md`; for a subject, `views/by-lane/<LANE>.md`.
3. To pick records in code, read the JSON lines and filter: `eras`, `systems`, `topic`, `confidence`, `geo`.
   `systems` says where in the game a record could be used (`people.clothes`, `signs`, `boardwalk`, `street`, `talk` …).
4. Trust in this order: `verification.status` is `exact` or `relaxed`; `basis` is `stated`; `confidence` is `high`; `geo` is
   `atlantic-city`. A US-wide fact (`geo: us`) is a hint about the town, not proof. `basis: inferred` and `observed` records
   carry a step the researcher took; read `notes`.
5. **Real names stay out of the game.** Brands, businesses, hotels and people are recorded here as evidence. The game's
   signs and talk are its own. Use the records for style: lettering, colours, price points, how slogans were built, what
   things looked like, then invent the names.
6. Records marked `sensitive` are about race, religion, class, crime, disaster or death. They are here because they are
   part of what the town was. How to use them is the steward's call.

## How far to trust it

- **Every record's quote was checked by program against the text of the page cited.** `exact` means the words are on the
  page; `relaxed` means the same letters in the same order with punctuation differing. Records whose quote was not on the
  page were fixed or removed.
- **That check does not show the claim is right.** It shows the researcher's source says those words. The `claim` is a
  researcher's reading of the quote, and the page may itself be wrong. `confidence` is a researcher's judgement, not a
  measure. A sample of claims was read against their quotes by hand (see the numbers below).
- **The researchers were language models working from web pages.** None of this has been checked by a historian.
- `python3 acdb.py validate records/*.jsonl --recheck` re-checks every quote against the page text the kit has stored in
  the folder named by `ACDB_CACHE` (not part of the repository; a fresh folder makes the kit fetch every page again).
  Pages change, so a page that has since moved or been rewritten then shows up as `unreadable` or `fail`.

## The numbers (assembled 21 December 2026)

**756 records** from **341 web pages** (376 counting the extra pages some records add as a second source; see
`sources.json`). On the day of assembly every record's quote was checked again against the stored text of its page:
**717 exact, 36 relaxed, none failed**. (677 of them were assembled first; 76 on popular culture, TOP-073 to TOP-148, were
added later the same day for the talk of each year. Three more, TOP-149, TOP-150 and STR-084, came on 2026-12-22 for the news
by the day, their quotes exact.)

| subject | 1927 | 1929 | 1989 | now | records |
| --- | ---: | ---: | ---: | ---: | ---: |
| CLO clothing and what people carry | 35 | 26 | 26 | 24 | 103 |
| BRD brands, advertising and signs | 19 | 19 | 19 | 21 | 68 |
| ARC architecture | 25 | 36 | 21 | 13 | 60 |
| STR street, boardwalk and beach details, weather | 35 | 30 | 20 | 31 | 84 |
| CEN census, economy and prices | 16 | 18 | 20 | 20 | 63 |
| TOP topics, news, slang and customs | 42 | 56 | 46 | 23 | 150 |
| MAP maps and geography | 32 | 32 | 22 | 17 | 66 |
| TRN transport and sounds | 25 | 26 | 20 | 30 | 80 |
| FUN food, shops, amusements, entertainment | 21 | 28 | 26 | 20 | 82 |
| **all** | **250** | **271** | **220** | **199** | **756** |

A record can serve two years, so each year column counts it and the columns add to more than 756.

How the claims stand: 539 are stated by the page, 174 are an inference the researcher took (read `notes`), and 43 were read
by the researcher from a picture. Confidence is 237 high, 470 medium and 49 low. 56 records are marked `sensitive`.
573 are about Atlantic City itself; the rest are state, national or world facts offered as a hint about the town.

Hand checks (`CHECKS.md`): 81 records were read next to their pages. 62 were supported in full, 17 needed a fix and
2 are weak but labelled. In the first three rounds about one in four needed a fix, so assume a similar share of the
other 672 has a claim that goes a little beyond its page. The checker was the same Claude session, which is not independent custody.
Three programs also read every record (numbers that are not on the page, inference words, claim sentences with little
overlap with the page), and 51 build lines were reworded so they no longer tell a builder to put a real name on a sign.

### Thin places and known gaps

Each subject's `gaps/<LANE>.md` lists what was looked for and not found. The main ones:

- **Late October 1929** has little from Atlantic City itself. No ad, sign or hotel-rate page dated that month was found
  online; the crash-week scene rests on catalogues, weather records, national figures and the town's off-season habits.
- **1989 signs:** the casino sign photographs found are from 1985 and 1986, and no sign text dated 1989 was found.
  Nothing describes the signs of the Taj, Trump Plaza, Showboat or Bally's in that summer.
- **Today:** few current Boardwalk shop signs, and no sign-ordinance text.
- **Weather** (6 to 14 records a year), **hair** (7 to 14) and **the piers in 1989** (8) are the thinnest cells in
  `views/coverage.md`.
- **Architecture and maps** had one research pass; the other seven subjects had two. See `gaps/ARC.md` and `gaps/MAP.md`.
- **Pages closed to the research machine:** Britannica, HathiTrust, newspapers.com, the Wayback Machine, the New York
  Times and most newspaper archives; only a few pages of the Atlantic City library's archive could be read. A person
  with access could fill these.
- **A number in `HISTORY.md` is not settled.** It gives 37,962 for the 1990 population and 38,489 for 2020. The pages
  found give 37,986 (the state data centre, CEN-034) and 38,497 (the 2020 census as Wikipedia prints it, CEN-039).
  census.gov could not be read from here, so `HISTORY.md` was not changed.

## Adding to it

Write records in the form `SCHEMA.md` gives, in a new file or at the end of a lane's file, using the next number. Read the
page with `acdb.py fetch URL --grep …`, copy the quote exactly, run `acdb.py check URL "quote"`, then
`acdb.py validate records/LANE.jsonl --write` and `acdb.py render`. Set `ACDB_CACHE` to keep fetched pages out of the repo.
