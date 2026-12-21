# Hand checks: does each claim follow from its page?

The program (`acdb.py validate`) proves one thing: the quote is on the page. It cannot prove that the
claim, written in the researcher's own words, follows from the quote. So a sample of claims was read
next to the page text, including the details a claim adds beyond its quote.

Read this with one caveat: the checker was the same Claude session that organised the research. That is
a careful second reading, not independent custody. A person should spot-check too (see README.md).

## Round 1: 27 records, 3 from each lane, drawn at random from the first 386 (seed 20261220)

Result: **21 supported in full**, **4 went a little beyond the page** (fixed), **2 are weak evidence that is
honestly labelled** (left as they are). One of the four (TOP-006) was a detail the page contradicts, not just an extra
clause: the claim put a Philadelphia official in Atlantic City. None of the other 26 was contradicted by its page.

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

## Round 2: 36 new records and a second look at one, read after the second research pass (seed 20261221)

The second pass added 291 records (BRD-033 to BRD-068, the new CEN, CLO, FUN, STR, TOP and TRN records, and the 32 hair
records CLO-072 to CLO-103). 20 records were drawn at random from CEN, CLO, FUN, STR, TOP and TRN, 4 from the new
brands records and 4 from the hair records. Four brands records that describe pictures were then compared with the
pictures themselves (one of them, BRD-007, was already in round 1), and five more hair records were read on purpose.

Result: of the 36 new records, **26 supported in full** and **10 needed a fix** (fixed); BRD-007 was softened on its
second look. One of the ten (BRD-036) had a detail the wrong way round, where the photographer stood; none of the
other 35 was contradicted by its page. 10 of 36 (28 percent) needed a change, against 4 of 27 (15 percent) in round 1;
the problems were the same kind (a clause or a conclusion the page does not give), and the second pass was written
faster.

| record | what was checked | result |
| --- | --- | --- |
| CEN-051, CLO-040, CLO-050, CLO-071, FUN-076, STR-062, STR-064, TOP-028, TOP-052, TOP-067, TRN-070, TRN-077 | figures, dates and extra details beyond the quote | supported. FUN-076 and TOP-028 rest on the same page for the same fact; the duplicate is left |
| CEN-026 | the casino-employment sentence | **fixed**: "so the casinos were the city's main employer" is not on the page. Now quotes the commission's 39 percent wording and says it "appears to mean" casino staff living in the city |
| CEN-027 | the 1990 job table | **fixed**: the scan does not pair labels with numbers for the craft, operatives, laborers and service rows. The claim now keeps only the five rows that pair clearly, and the notes say why |
| FUN-057 | a credit line at a casino | **fixed**: the $50,000 figure was the casino trackers' estimate, not a stated limit |
| FUN-060 | the number of comedy shows | **fixed**: two, not three |
| STR-057 | the wettest-day record | **fixed**: first-person wording removed |
| TOP-027 | a mayor's election | **changed on care grounds, not for accuracy**: an allegation about the mayor's family was removed; the record now gives the vote (62.5 percent, 4,748 to 2,851) only |
| TRN-045 | a conclusion about a service | **fixed**: softened to what the page says |
| TRN-046 | a phone number in `data` | **fixed**: the digits were removed |
| BRD-068, BRD-061 | the Ocean's 18 mini-golf opening; the peanut mascot's costume rules | supported. BRD-061's build line told a builder to use the real brand; reworded |
| BRD-036 | a 1986 billboard photo | **fixed**: the claim said the photo was taken from the beach; the caption says the view is from the former mall. A one-board example was also stated as a general habit |
| BRD-037 | the Walk of Fame at a casino door | **fixed**: the page does not say the Walk began in 1983 (1983 is only the earliest dated handprint), and the quote did not cover the 1986 caption. Both corrected |
| BRD-044, BRD-050, BRD-059 | picture records, compared with the pictures | supported (sign colours, lettering, the plaque, the prices and show names in the ad) |
| BRD-007 | the 1923 Boardwalk photograph | **softened**: the roof sign shows only "LUCKY S…" and "CIGAR…" at the print's edge; the claim now says so instead of naming the brand in full |
| CLO-075, CLO-076, CLO-086, CLO-100, CLO-081, CLO-088, CLO-090, CLO-091, CLO-096 | hair records (a catalogue, a 1927 portrait, an April 2025 list, a 1980s-hairstyles page, an interview) | supported |

### Programs that read every record

Three small programs read all 677 records. They find candidates for a person to look at; they prove nothing.

- **Numbers.** Every number in a claim must appear in its quote, its page, a second quote, the data or the notes.
  19 records were flagged. 17 were rounding or unit changes (Census Reporter decimals, tables printed in thousands,
  six and a half inches). CEN-028 was a real problem (a guess about summer 1989) and was fixed. BRD-007 ("600 rooms")
  and BRD-059 ("1.30") are numbers read from pictures; both were confirmed against the pictures.
- **Inference words** ("so", "implies", "would have" and the like). 64 claims were read. Four were fixed (ARC-057,
  FUN-071, STR-044, TRN-025). The rest are date arithmetic or are already labelled as inferences.
- **Words missing from the page.** Claim sentences whose content words mostly do not occur near the quote: 144 of 1,099
  sentences were flagged, nearly all descriptions of pictures, table rows and notes about the record itself. Six real
  problems were fixed (TOP-001, FUN-003, TOP-048, and in the brands records BRD-022, BRD-027, BRD-029, where a clause went
  a step past the page); TOP-020 and FUN-033 were read against their pages and held.

### Other passes

- **Real names in build advice.** A record's `build_use` must not tell a builder to put a brand, business, politician,
  performer or slogan on a sign or into talk. 51 lines were reworded to say "invent the name" and keep the style.
  Every view now opens with the rule.
- **Privacy and care.** All records were scanned for phone numbers, e-mail addresses, handles, family or victim
  wording and arrests. One phone number (TRN-046) was removed. TOP-069 and TOP-021 concern the 1989 arrest of a
  mayor; TOP-069 now says that most charges were later dropped and points to TOP-021, and both build lines now say to
  invent the name. TOP-027 was cut back as described above.
- **Not settled:** the 1990 and 2020 population figures in `HISTORY.md` differ from the pages found (see README.md).

### Round 3: six architecture and map records (seed 20261222)

Architecture and maps had no new records in the second pass, so round 2 did not reach them. Three from each were drawn
at random, leaving out the ones read in round 1. Result: **3 supported in full, 3 fixed**.

| record | what was checked | result |
| --- | --- | --- |
| ARC-033, MAP-014, MAP-036 | Garden Pier's fire, rebuilding and museum dates; the street-naming counts (Butler's 31, 1 and 5 sit in a second quote); the beach-width figures | supported |
| ARC-007 | the Blenheim's solarium | **fixed**: "later hotels copied the idea" overstated the page, which says the solarium's impact on later hotels was as significant as the facade's. The page also says the solarium's arms have roots in the neighbouring Brighton Casino; that is now in the notes, and two second quotes were added |
| ARC-014 | the Steel Pier "by late 1929" | **fixed**: the page gives only the year 1929 for the fourth theatre, the rebuilt music hall and the lengthening to 1,780 feet. Now "by the end of 1929", with a note that they may not all have been finished by late October |
| MAP-033 | the municipal airfield | **fixed**: "could not be enlarged" became "could not practically be enlarged" (Butler: "it has been impractical to enlarge") |

### Round 4: the popular-culture records (TOP-073 to TOP-148), 21 December 2026

76 records were added for the talk of each year. The kit confirmed every quote (0 not confirmed). Twelve were then read
next to their stored pages, chosen because the game's lines lean on a number or a detail in them: TOP-080, TOP-087,
TOP-118, TOP-122, TOP-123, TOP-130, TOP-131, TOP-132, TOP-135, TOP-141, TOP-144 and TOP-145. All twelve are supported.
TOP-131 (the ten-run inning) looked at first as if it went beyond its page; its second page, cited in `also`, carries
the 8-0 deficit, the fly ball lost in the sun and the rest, so it stands as written. One source-kind label was made
consistent (TOP-125). The three programs of the earlier rounds were not run on these 76.

The game quotes other people's words only from these records, and only from works published in 1930 or earlier
(`BUILDING.md` has the rule). The lyric records rest on one transcription site that shows the sheet music beside its
text; each quoted line in the game was compared, word for word, with the record's checked quote.

### What this does not show

81 of 753 records (27 in round 1, 36 new in round 2, 6 in round 3, 12 in round 4) have been read next to their pages:
62 held up, 17 were fixed, 2 are weak but labelled. Of the others, 608 have had the three programs and nothing more,
and 64 (popular culture) have had the quote check only. Treat about a quarter
of them as likely to contain a clause that goes a little beyond the page. The checker was the same Claude session that
organised the research, so this is a careful second reading and not independent custody.
