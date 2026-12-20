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
| `views/by-year/<year>.md` | The same records as readable pages, one per year. Start here to build a year. |
| `views/by-lane/<LANE>.md` | The same, one per subject. |
| `views/coverage.md` | A table of which parts of the game have records for which year, and the blanks. Read it before you trust that something is covered. |
| `sources.json` | Every page cited, with what was taken from it and a fingerprint of the text read. |
| `gaps/<LANE>.md` | What the researchers looked for and could not confirm. A result in itself. |
| `SCHEMA.md` | What each field means. Read this before using the records. |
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
- Pages change. `python3 acdb.py validate records/*.jsonl --recheck` fetches the pages again and re-checks every quote.
  A page that has since moved or been rewritten shows up as `unreadable` or `fail`.

## Adding to it

Write records in the form `SCHEMA.md` gives, in a new file or at the end of a lane's file, using the next number. Read the
page with `acdb.py fetch URL --grep …`, copy the quote exactly, run `acdb.py check URL "quote"`, then
`acdb.py validate records/LANE.jsonl --write` and `acdb.py render`. Set `ACDB_CACHE` to keep fetched pages out of the repo.
