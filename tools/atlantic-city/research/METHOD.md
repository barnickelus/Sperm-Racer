# How the researchers work

This is the brief every researcher followed. Read `SCHEMA.md` first: it defines the records.

## What this is for

A later session will build a 3D browser game of Atlantic City, New Jersey, in four years (summer 1927, late
October 1929, summer 1989, today). That builder is a stronger model and will take its facts from this database.
It needs things it can draw, place and write from: shapes, sizes, colours, materials, dates, prices, numbers of
people, words people used, what they were talking about. It does not need essays. The steward is a painter; the
small visible details matter most (the edge of a boardwalk, the look of a fire hydrant, the cut of a coat).

## Rules that cannot bend

1. **Evidence or nothing.** Every record rests on a page you actually opened with `acdb.py fetch` and an exact
   quote you copied from the text it printed. Never write a quote from memory, from a search snippet, or from a
   summary. Before you add a record, run `acdb.py check URL "quote"`; it must say EXACT or RELAXED. If it does not,
   fix the quote or drop the record. The final check by program will remove any record whose quote is not on the page.
2. **Do not use the WebFetch tool** to read sources. It summarises, so its words are not the page's words. Use
   `acdb.py fetch`. Use WebSearch only to find pages (standard mode; use extended only for facts that are hard to find).
3. **Say it in your own words** in `claim`; the page's words go in `quote`. Keep quotes short (4 to 60 words).
4. **Concrete or skip it.** Numbers, dimensions, colours, materials, names of parts, dates, prices, counts, named
   places. If the best you can say is general, say nothing.
5. **Keep the years straight.** A record belongs to a year only if the source speaks of that time. A 1939 guidebook
   can stand for 1929 if you say so in `period` and mark `basis: "inferred"`. Never stretch a fact backwards or
   forwards without saying so. Nearby years (1926 to 1928 for 1927; 1988 to 1990 for 1989) are fine when stated.
6. **Keep the place straight.** Set `geo` honestly. A national fashion fact is `us`, not `atlantic-city`. Local
   evidence beats national evidence; when you only have national evidence for a local question, say that in `notes`.
7. **Do not guess.** If you cannot find a thing, write it down in the gaps file. A gap is a result.
8. **Keep private things out of the searches.** Never put the words "game", "project", "build", a person's name, or
   anything about who you work for into a search query or an address you fetch. Queries are plain topics, e.g.
   "Atlantic City boardwalk railing 1920s photograph".
9. **Sensitive matters** (race, religion, class, crime, disaster, death) are recorded plainly and factually, with
   `sensitive: true`. Do not soften them and do not sensationalise them.
10. **Real names** of businesses, brands and people are fine here: they are evidence. Record them as found.

## The kit

Run it from the repository root as `python3 -I tools/atlantic-city/research/acdb.py COMMAND …` with the cache
variable pointing at a folder outside the repository: `export ACDB_CACHE=<a scratch folder>/srccache` (researchers
working in parallel share one cache).

- `fetch URL --grep "regex" [--ctx 220] [--max 10]`: read only the passages you need. Without `--grep` it prints
  a page of 6000 characters (`--page 2`, `--page 3` for more). Long books and PDFs: always use `--grep`.
- `fetch URL --links [--grep regex]`: the page's links, to find the next page to read.
- `check URL "quote"`: is this exact quote on that page.
- `loc search "words" --in photos|hh|maps|news|all [--dates 1925/1929] [--state "new jersey"] [-n 10]`: the Library
  of Congress. `photos` is the prints and photographs; `hh` is the Historic American Buildings Survey (measured
  drawings and written histories of buildings, many in Atlantic City); `maps`; `news` is the digitised newspapers.
  `loc item ID` prints one record. Cite a Library record as `https://www.loc.gov/item/ID/`.
  The library throttles; the kit waits for you. Searches match all the words, so use few: "boardwalk chair".
- `image URL`: saves a picture (shrunk) and prints its path; open it with the Read tool to look at it.
  You may look at up to 25 pictures. Say what you see only if it is plain to see.
- `validate FILE --write`: schema check, then a check of every quote against its page. Run it every ten records
  and again at the end. Fix every ERROR and every QUOTE line.

Places that work from here: Wikipedia (pages, not its API), the Library of Congress (use the `loc` command),
census.gov and www2.census.gov (PDF volumes), nps.gov and npgallery.nps.gov, nj.gov, the Internet Archive
(full book texts: `https://archive.org/stream/IDENTIFIER/IDENTIFIER_djvu.txt`; find identifiers with
`https://archive.org/advancedsearch.php?q=…&fl[]=identifier&fl[]=title&rows=10&output=json`), njarchive.org
(New Jersey periodicals; a page's text is at `…/YYYY-MM-DD?view=transcript`; find pages with WebSearch),
Wikimedia Commons file pages, pressofatlanticcity.com, and most museum and university sites. Blocked: britannica.com,
hathitrust, newspapers.com, nyshistoricnewspapers.org, the Wayback Machine, acfpl.org, and the Library of Congress's
own item web pages (the `loc` command and `acdb.py fetch` handle that for you). If a site is blocked, do not try for
long; find another source.

## The working loop

1. Make a list of the 12 to 20 most useful things to find in your lane for each year (the lane brief starts you off).
2. For each: search, open the best page, `--grep` the passage, copy a short exact quote, `check` it, write the record.
3. Append records to your output file as you go, a few at a time, so nothing is lost. Number them in order
   (`CLO-001`, `CLO-002`, …). One JSON object per line, no blank lines.
4. Aim for 45 to 70 records, at least 8 for each year where the lane applies, and a spread of topics rather than
   many on one. Stop when the useful findable things run out, not when the count is reached.
5. Prefer sources in this order: a document of the time (period newspapers, catalogues, guidebooks, photographs
   with captions) · an official record (Census Bureau, National Park Service, state archives, museum catalogues) ·
   scholars · good local journalism · encyclopedias and enthusiast sites (leads, and fine for plain facts, but at most
   `medium` unless a second source agrees).
6. When a fact is best seen in a photograph and no text states it, you may look at the photograph and write what is
   plainly visible. `basis: "observed"`, `data.viewed` the picture address, `quote` the catalogue caption (which
   `check` can confirm), `confidence` at most `medium`, and say in `data.rights` what the Library or archive says
   about reuse. Do not save pictures anywhere but the cache.
7. Finish with `validate FILE --write` until it shows no errors, then write the gaps file.

## What to hand back

Two files, in the work folder you were given (not in the repository):

- `LANE.jsonl`: the records.
- `LANE.gaps.md`: what you looked for and could not confirm, and which sources were closed to you. A few lines each.

And a final message of at most 250 words: how many records per year, the five finds most useful to a builder (one
line each, with the record id), the biggest gaps, anything you doubt. Do not paste the records into the message.
