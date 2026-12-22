# TOP lane gaps (topics, news, slang, customs)

State of the file: 72 records (TOP-001 to TOP-072), `validate --write` run with 0 errors, 0 unconfirmed quotes.
By era (a record can carry two eras): 1927 = 15, 1929 = 16, 1989 = 30, now = 17.
"Searched, not found" means a search or fetch was tried and gave nothing usable. "Not attempted" means no time was spent on it in this pass.

## 1927 summer
- Searched, not found: any Atlantic City daily newspaper page for summer 1927 (Chronicling America holds only the Pleasantville Press and the West Atlantic City News for the county, which supplied the pageant, construction and business records).
- Not attempted: bathing-suit and dress rules, Sunday and closing-hour rules, Prohibition raid reports for the summer of 1927 itself (law and tolerance are covered only in general terms by TOP-001 to TOP-003); Sacco and Vanzetti talk (23 Aug 1927); Dempsey and Tunney; popular songs and films of the summer (only Lindbergh and the "Black Bottom" speedboat are recorded).
- Dated slang: only the Merriam-Webster list for 1927 (TOP-065) and the 1915 to 1930s "shoe-boxer" evidence (TOP-058). Green's Dictionary of Slang was not tried in this pass.

## 1929 late October
- Searched, not found: any New Jersey newspaper for 20 Oct to 5 Nov 1929 in Chronicling America (none; the crash records come from the Washington Evening Star and the Connecticut New Britain Herald, so they are national, not local). No source on how Atlantic City hotels, brokers or the Boardwalk crowd reacted.
- Fetch failed once: Evening Star 31 Oct 1929 p. 4 ("Stock crash laid to G.O.P. leaders"); the LOC server timed out. Not retried.
- Not attempted: the 1929 World Series, the Graf Zeppelin world flight, the talkie craze and local theatre listings, and the 1929 Convention Hall opening (the Rutgers casino-gaming PDF has a usable sentence: opened May 1929, $15 million).
- Pageant: no pageant was held in 1929 (TOP-063); that comes from a Wikipedia page, so a second source would help.

## 1989 summer
- Searched, not found or blocked: junket-bus counts or bus-coupon figures for 1989 (the Washington Post pieces "Amtrak takes a chance on 'Gamblers' Express'", 23 May 1989, and "Sand, Surf and Slots", 14 Jul 1989, exist, but washingtonpost.com drops the kit's connection and UPI returns 403, so they could not be read). Only the Monitor's remark on buses (TOP-040) is recorded.
- Searched, not found: crack, drugs, AIDS and job-loss reporting specific to Atlantic City in 1989. The Monitor of 18 Oct 1989 gives crime "at the state's highest level" (TOP-040); the drugs-sold-openly report is from August 1990, so it was left out.
- Searched, not found: any weather or storm news for Atlantic City in summer 1989 (only Hurricane Hugo, South Carolina, September 1989, turned up).
- Searched, not found: Miss America 1990 details (winner, date, Convention Hall scenes). Wikipedia's "Miss America 1990" is a redirect to the general article, which has hosts and history but no per-year table; the hosts are TOP-055.
- Unresolved conflicts: Usry's arrest day (Rutgers timeline and AP say Thursday 27 July; BlackPast says 28 July) and his first-term date (AP says 13 May 1984; Rutgers says the recall vote was 13 March 1984); the Casino Reinvestment Development Authority (law of December 1984 per Rutgers; "created in 1986" per the Monitor and the Baltimore Sun).
- Not recorded: Taj Mahal construction look (cranes, hoardings), the October 1989 helicopter crash that killed Taj president Mark Etess (the Wikipedia Taj page mentions it; it falls after the summer), Batman (23 Jun 1989; page fetched, not written up), "Do the Right Thing", Seinfeld.
- Slang: only the Stacker list built on Merriam-Webster first-use years (scrunchie, air quotes, plus "Generation X" and "road rage" not written up) and the 1987 "shoobie" quote. The Merriam-Webster Time Traveler pages are script-built and returned nothing.

## Now (2025 to 2026)
- Searched, not found: "the boards" as a name for the Boardwalk (no source); "bennie" turned up only as an Asbury Park word, so it was not recorded; the jitney as a local word (searches say the service began in 1915 and the nickel fare gave it its name, but no page was fetched and recorded).
- Not readable through the kit: the Press of Atlantic City, CBS Philadelphia and PhillyVoice pages return only navigation text; Legiscan returned 403 (the legislature's own bill page was used); a Stripes airshow page returned 404. The airshow story therefore rests on one 6abc page (TOP-071) and has no beach-rule or flight-box detail.
- Not attempted in this pass: 2025 to 2026 casino closures or openings; city budget or tax figures beyond the state oversight extension (TOP-026); housing or redevelopment stories; policing stories beyond the city's curfew and beach-rule notices (TOP-028 to TOP-031); flooding or storms other than Hurricane Erin (TOP-032).
- Smoking bill A4899 (TOP-070) was introduced 7 May 2026; its later status was not checked. The Senate companion bill number was not read.
- Offshore wind: only the August 2025 state decision is recorded (TOP-072); the March 2025 federal air-permit withdrawal pages were found but not written up.
- Current slang: only Dictionary.com's "67" (TOP-061). No second dictionary's 2025 word was read.
- Miss America: the statement that the pageant has left Atlantic City rests on 6abc (2019), the pageant's own May 2026 notice and Wikipedia (TOP-062). It does not say where the 2025 pageant was held.

## Second pass, 21 December 2026: popular culture (TOP-073 to TOP-148)

What could not be confirmed.

76 records, all passing `validate --write` (0 errors, 0 warnings, 0 quotes not confirmed).

### Numbering

`records/TOP.jsonl` already ends at TOP-072, so this pass starts at TOP-073, not TOP-072.

### Access problems that shaped the result

- Wikipedia and Wikisource answered HTTP 429 (too many requests) to about five fetches in six.
  A slow background queue got some pages into the shared cache; about 50 planned pages never arrived.
- Blocked outright: upi.com (403), nytimes.com (403), concertarchives.org (403),
  prism.lib.asu.edu (no text returned), paperspast (no text). Library of Congress newspaper
  search worked only with one or two words and was slow.
- Because of this, most 1920s background comes from one book, F. L. Allen's "Only Yesterday" (1931),
  and most lyrics from one enthusiast site (sheetmusicsinger.com, which posts the sheet music beside
  its transcriptions). Both are good but they are single sources; lyric records are marked medium.

### 1927 (June to August): not found or not confirmed

- The month of issue of 1927 songs. The pages give only the year. "Side by Side", "Me and My Shadow",
  "My Blue Heaven" and "The Varsity Drag" are therefore placed in 1929 only (TOP-099 to 101, TOP-148),
  although some were probably heard by summer 1927.
- What was actually playing in Atlantic City: only one period item found (Steel Pier minstrels and
  Sousa's band, Pleasantville Press, 29 July 1927, TOP-129). No film bills for the Boardwalk theatres
  (Stanley, Virginia, Warner), no Garden Pier or Million Dollar Pier programmes, no dance-band names.
- Flagpole sitting: the general craze is confirmed (TOP-087) but not the dates of any 1927 sit
  in or near Atlantic City.
- Not reached: the Black Bottom dance, the summer's tennis, golf and Channel-swim names,
  the best-selling books of 1927, Coolidge's "I do not choose to run" (2 August 1927),
  the Sacco and Vanzetti executions (23 August 1927) as street talk, and Lindbergh's own
  tour stop (if any) in Atlantic City. Lindbergh himself is in the first pass.
- Silent-film intertitles: only one confirmed line ("It", TOP-074). No intertitle text
  found for The General, Seventh Heaven, The Kid Brother or Wings.

### 1929 (20 October to 5 November): not found or not confirmed

- Film dialogue: only one confirmed spoken line, and it is from 1927 ("The Jazz Singer", TOP-079).
  No checked dialogue from the 1929 talkies (The Broadway Melody, The Cocoanuts,
  The Hollywood Revue, Gold Diggers of Broadway).
- Whether the film "Sunny Side Up" had reached theatres by late October 1929 (its songs are
  TOP-109 and TOP-110); the page gives only the year.
- The date "Amos 'n' Andy" went on the national network (TOP-088 says 1929; the day and month were
  not confirmed, so whether it was a national habit by the crash week is not settled).
- "Happy Days Are Here Again" (TOP-137) rests on a recording date the page itself marks
  "citation needed"; the record is inferred and low.
- Not reached: Mickey Mouse and the first sound cartoons, miniature golf (believed to be a 1930
  craze, so probably too late), the yo-yo, best-selling books other than "All Quiet on the
  Western Front", scores of particular college football games in the crash fortnight (TOP-145 is
  general), and what was on at the Atlantic City theatres and piers that fortnight.
- Radio catchphrases (TOP-133, TOP-134, and the announcers in TOP-085) are spoken phrases recalled
  in later sources, not printed works of the time. They are common phrases, but treat them as
  catchphrases, not as text from a publication.

### 1989 (summer): not found or not confirmed

- Casino showroom line-ups for June to August 1989: only Sinatra at Bally's Grand (TOP-144) and the
  Rolling Stones at Convention Hall in December (TOP-119, outside the summer). Newspaper archives
  that would list the rest were blocked.
- The Who's nearest dates (Giants Stadium, Veterans Stadium in July) are from search summaries,
  not opened pages (TOP-118 notes).
- Which of the year's top ten singles were already out by August (TOP-142; marked inferred).
- Not reached: "Do the Right Thing", "Bill & Ted's Excellent Adventure" and its slang, MTV shows,
  the NBA Finals and Wimbledon, the Pete Rose betting case (first pass may have it), wrestling,
  and cassette-single and compact-disc sales figures.
- As instructed, no lines of dialogue or lyrics were collected for 1989 or for now. Catchphrases are
  recorded only as facts that a phrase was current.

### Now (2025 to 2026): not found or not confirmed

- The Who at Boardwalk Hall: announced for 23 August 2025; one search result gave 12 September 2025.
  Not resolved (TOP-127 notes).
- Nothing gathered for summer 2026 programmes; all concert records are for the 2025 season.
- No checked source on what songs, shows or online crazes people were talking about in a given
  month; the records give the means (streaming, phones, TOP-124, TOP-125, TOP-147) and the live
  acts (TOP-126 to TOP-128), not the talk itself.

### Statements still resting on general knowledge (flagged in the records' notes)

- TOP-116: that the 8-bit Nintendo was the machine children owned in summer 1989.
- TOP-145: the colleges of Cagle (Army) and Booth (Yale).
- TOP-131: the 10-8 final score is not in the quoted text (it is in the record's data only).

### Pictures

None were looked at in this pass.
