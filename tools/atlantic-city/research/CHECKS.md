# Hand checks: does each claim follow from its page?

The program (`acdb.py validate`) proves one thing: the quote is on the page. It cannot prove that the
claim, written in the researcher's own words, follows from the quote. So a sample of claims was read
next to the page text, including the details a claim adds beyond its quote.

Read this with one caveat: the checker was the same Claude session that organised the research. That is
a careful second reading, not independent custody. A person should spot-check too (see README.md).

## Round 1: 27 records, 3 from each lane, drawn at random from the first 386 (seed 20261220)

Result: **21 supported in full**, **4 went a little beyond the page** (fixed), **2 are weak evidence that is
honestly labelled** (left as they are). None contradicted its page.

| record | what was checked | result |
| --- | --- | --- |
| ARC-039, ARC-035, ARC-006 | numbers and details beyond the quote (Caesars rebuild, Steel Pier length and wheel, Blenheim's dome, wings, terraces, copper-roofed ballroom) | supported |
| BRD-019, BRD-025 | dates (4 Feb 2026 meeting; 2015 sign installation) | supported |
| CEN-008 | the 16 May 1918 stand licence, 60 chairs per stand | supported |
| CEN-010 | jitneys forced to Pacific Avenue in 1917, fare raised to 10 cents in May 1920, refusal to go back to a nickel on 9 December | supported (Butler 1605 to 1607) |
| CEN-018 | cost, dedication date, seating | **fixed**: the claim ended with "the biggest single construction in town in the crash year", which no page says. Sentence removed |
| CLO-023 | collar furs, length, colours in the Sears 1929 coat pages | supported |
| CLO-001 | colours and price in the Montgomery Ward 1927 bathing-suit entry | **fixed**: "the cheaper alternative" for the cotton Neptune suit could not be read (its price is illegible in the scan). Now says it was also listed |
| CLO-011, FUN-035, MAP-023, MAP-031, MAP-040 | extra details (rented suits, off-season visitors, Old Turnpike dates, hotels "at the ocean end", Steeplechase Pier and the helicopter pad) | supported. MAP-040 also records, in its notes, that Butler and Wikipedia disagree about the pier |
| FUN-002 | where the 1927 Variety night-club prices were charged | **fixed**: the column is about Atlantic City but the entertainer says only "in his place". Claim now says what was reported |
| FUN-047 | the Time 1989 bus-trip figures | supported, but the quote was 70 words (limit 60). Quote shortened, 11:30 a.m. detail dropped |
| STR-048, STR-036 | sidewalk and rolling-chair rules | supported (the sidewalk rule dates from a 1987 amendment, so it holds for 1989) |
| TOP-008, TOP-009 | 1927 pageant parades and ticket prices | supported |
| TOP-006 | Capone's statement | **fixed**: "the city's public-safety director" read as Atlantic City's; it was Philadelphia's. Reworded |
| TRN-005, TRN-016, TRN-032 | Streamliner trolleys (1940), rolling-chair pushers and tips, tram fares and taxes | supported |
| BRD-007 | a 1923 photograph standing in for 1927 | weak, labelled `observed`, `low`; the quote is only a caption fragment. Kept as a lead, not a fact |
| STR-031 | a striped hut on stilts in a 1985 photograph | weak, labelled `low`; whether it was a lifeguard station is a guess. Topic renamed so it no longer says "lifeguard" |

Other fixes made while assembling: MAP-064's claim was a copy of its quote and was reworded; every page that
is cited as a book or website now carries one source kind (Butler's *Book of the Boardwalk* is treated as
`enthusiast`, a local author's compilation).
