# Records: what each field means

One record is one thing found, together with the exact words it rests on. Records live in
`records/<LANE>.jsonl`, one JSON object per line. `views/` has the same records as readable pages.

## The four years

| Key | The year the game shows | Weather and season |
|---|---|---|
| `1927` | Summer 1927 (June to August) | Hot, crowded boardwalk, bathers on the sand |
| `1929` | Late October 1929, the weeks of the crash (about 20 October to 5 November) | Off-season: coats, an empty beach, hotels half shut |
| `1989` | Summer 1989 | The casino boom, 1989 summer crowds, bus trips |
| `now` | Today (2025 to 2026), shown in summer | Open casinos, empty lots, phones |

Evidence from a few years either side can stand for a year when it says so in `period` (for example
"1925 to 1929" for 1927). If a fact is from a different year than the one the game shows, give the
real years in `period` and use `basis: "inferred"`.

## Fields

| Field | Meaning |
|---|---|
| `id` | Lane code and a number: `CLO-014`. The code is the lane. |
| `lane` | `CLO` clothing · `BRD` brands, ads, signs · `ARC` architecture · `STR` street, boardwalk, beach details · `CEN` census, economy, prices · `TOP` topics, news, slang, customs · `MAP` maps, geography · `TRN` transport, sounds · `FUN` food, shops, amusements, entertainment · `ECO` the economy by year and the price of land |
| `topic` | A short path, such as `men/hats` or `boardwalk/railing`. Free text, but reuse the same words so records group. |
| `eras` | A list from `1927`, `1929`, `1989`, `now`. Put a record in several only when the fact is the same in each. |
| `period` | When the fact actually held: "1920s", "1923 to 1931", "as of December 2025". |
| `type` | `fact` · `number` (a measured quantity: put it in `data`) · `term` (a word, name or slogan and what it meant) · `event` (a dated happening) · `object` (the design of a physical thing) · `place` (a named place and its details) · `reference` (a map, photograph, drawing or archive that holds more) |
| `claim` | One or two sentences in the researcher's own words. Concrete: numbers, colours, materials, names of parts. It must make sense without the other fields. |
| `data` | Optional object for specifics: `{"value": 66198, "unit": "people", "as_of": "1930-04-01"}`, `{"colors": ["dark green", "black"]}`, `{"rights": "public domain", "viewed": "https://…"}`. |
| `quote` | The exact words from the page, copied. At most 60 words. Use ` … ` between two separate passages. |
| `source` | `{url, title, publisher, date, kind}`. `kind` is `primary` (a document of the time) · `official` (government, archive, park service, museum record) · `scholarly` · `journalism` · `reference` (an encyclopedia) · `enthusiast` · `catalog` (a library or museum catalogue entry). |
| `also` | Optional list of `{url, quote}`: a second source that says the same. Two sources is what earns `high`. |
| `geo` | How local the claim is: `atlantic-city` · `south-jersey` · `mid-atlantic` · `us` · `world`. A US-wide fact is not proof about Atlantic City. |
| `basis` | `stated` (the quote says it) · `inferred` (a step beyond the quote; say what in `notes`) · `observed` (seen in a picture the researcher looked at; the quote is then the picture's caption and `data.viewed` is the picture's address) |
| `confidence` | `high` (an official or period source that says it outright, or two sources) · `medium` (one reasonable source) · `low` (weak source, or a long step from the quote) |
| `systems` | Where it could be used in the game: `people.clothes` `people.hair` `people.props` `people.mix` `people.work` `talk` `signs` `shops` `buildings` `piers` `boardwalk` `street` `beach` `vehicles` `audio` `map` `story` `economy` `weather` `lighting` |
| `build_use` | One sentence on what a builder can do with it. |
| `sensitive` | `true` for matters of race, religion, class, crime, disaster or death, so the builder handles them with care. |
| `notes` | Caveats, conflicts with other sources, what was inferred. |
| `see` | Optional list of related record ids. |
| `verification` | Written by the tool, never by hand: `{status, checked}`. |

## What `verification` means

`python3 acdb.py validate` fetches the cited page (or the stored copy of it) and looks for the quote.

- `exact`: the quote is on the page word for word (after folding case, quote marks, dashes and spacing).
- `relaxed`: same letters and digits in the same order, but punctuation or hyphenation differs.
- `near`, `partial`, `fail`, `unreadable`: **not confirmed.** These records are kept out of the confirmed set
  or flagged in the views.

The check proves the quote is on the page. It does not prove the claim follows from it, or that the page is
right. `confidence` and `basis` carry that judgement, and a person or a later check has to carry the rest.
Read `claim` as the researcher's reading of `quote`.

## A good record, and a weak one

Good: "In 1927 the Boardwalk was 40 feet wide at Kentucky Avenue and laid in a herringbone of 1.25-inch
boards" with the page that says so. A builder can draw it.

Weak: "People wore hats on the Boardwalk." True of every year and every place; nothing to build from.

## The real names in these files

Real hotels, businesses, brands and people appear here only as evidence of what the time looked like. Like
`HISTORY.md`, nothing here is read by the build, and none of it may be copied onto a sign, into a line of talk or
onto a label in the game. The game's signs are its own.
