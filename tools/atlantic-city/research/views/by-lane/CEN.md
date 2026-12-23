# Census, economy and prices (CEN)

> **Rule for builders:** a real name in a record (a brand, business, hotel, pier, show, person, slogan or phone number) is evidence. Do not put it on a game sign, shop front or prop, or in game talk. Take the style (colours, lettering, prices, how a slogan is built) and invent the game's own name.

63 records. Each shows the exact words it rests on. See ../../SCHEMA.md for the fields.


## 1927, summer (16)


**CEN-016** · beach/lifeguards-crowd · number · medium confidence · quote confirmed

The 1939 guide says the town had 71 trained lifeguards and that a Sunday crowd could swell the beach population to more than 500,000 people. That is about 7,000 bathers per guard, so most of the beach is unwatched at the peak.

> "The corps of 71 trained lifeguards is none too many when a Sunday crowd swells the beach population to more than 500,000."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Scale the summer beach: a peak-Sunday crowd in the hundreds of thousands and a thin line of lifeguard chairs. (beach, people.mix, people.work)
- Data: `{"lifeguards": 71, "beach_population_peak": 500000, "as_of": "c. 1939", "place": "Atlantic City beach"}`
- Note: 1939 figures; the guard count in 1927 is not confirmed. 500,000 is a peak-Sunday guess, not a census.


**CEN-003** · economy/banks · number · low confidence · quote confirmed

The 1922 promotional book says the town's real estate was worth about $200,000,000 and that its five national banks and five trust companies held upwards of $30,000,000 in deposits. That gives a sense of how much money sat in local banks just before the late-1920s boom.

> "The estimated real estate valuation is about $200,000,000. … There are five national banks, and five trust companies. There is on deposit in these institutions upwards of $30,000,000."
> Atlantic City, the worlds play ground (promotional book), full text, National City Publicity Company, Atlantic City and New York; scan on Internet Archive, 1922-05 (primary) <https://archive.org/stream/atlanticcityworl01nati/atlanticcityworl01nati_djvu.txt>

- Years: 1927 · Period: May 1922 (sales pitch) · Place: atlantic-city · Basis: inferred
- To build with: Ten banking houses is the right count to dress a bank-lined street or to name in a rumour; the dollar figures are good for a ledger or an advertisement. (economy, buildings, story)
- Data: `{"real_estate_value_claimed_usd": 200000000, "national_banks": 5, "trust_companies": 5, "deposits_claimed_usd": 30000000, "as_of": "1922", "place": "Atlantic City"}`
- Note: 1922 advertising copy; no audited figure. Bank failures came in 1933 (not in this record).


**CEN-017** · events/hotel-exposition · event · medium confidence · quote confirmed

In April 1927 the Pleasantville Press announced the sixth yearly National Spring Hotel Exposition on the Steel Pier, a week-long trade show for hotel men, and said the previous spring's average daily attendance was 5,000 people. It shows the pier doubling as a trade-show hall for the hotel trade.

> "Will hold forth for a week front next Monday to Saturday on the Steel Pier … Last Spring the average daily attendance Was 5000 persons"
> Pleasantville Press (Pleasantville, N.J.), April 26, 1927, page 3, OCR text, Pleasantville Press; digitised by Rutgers University Libraries for the Library of Congress (Chronicling America), 1927-04-26 (primary) <https://www.loc.gov/resource/sn91064030/1927-04-26/ed-1/?sp=3>

- Years: 1927 · Period: exposition week of late April/May 1927; attendance figure is for spring 1926 · Place: atlantic-city · Basis: stated
- To build with: A spring hotel-trade show on Steel Pier: banners for the hotel exposition, delegates with badges, 5,000 a day; a reason hotel men crowd the pier in late spring. (piers, economy, people.mix, story)
- Data: `{"value": 5000, "unit": "people per day (average, previous spring)", "as_of": "spring 1926", "place": "Steel Pier, Atlantic City", "edition": "sixth consecutive year"}`
- Note: OCR text of a newspaper page; 'front' is the scan's reading of 'from'. The record's date is the paper's, not the show's exact opening day.


**CEN-012** · lodging/hotels-count · number · medium confidence · quote confirmed

The 1939 guide counts about 1,200 hotels and boarding houses, with some open all year and others open only from 15 June to 1 October, and says rates were higher in summer. The season dates matter for late October: seasonal houses had already shut.

> "Approximately 1,200 hotels and boarding houses; many hotels open all year, others open June 15 to October i. Rates higher in summer; complaints on overcharges should be sent to Chamber of Commerce."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Dark, shuttered boarding houses on the side streets in late October 1929 and lit ones in summer 1927; 1,200 houses means a hotel or boarding-house sign on almost every block. (buildings, economy, story, people.mix)
- Data: `{"value": 1200, "unit": "hotels and boarding houses", "as_of": "c. 1939", "place": "Atlantic City", "seasonal_open": "June 15 to October 1"}`
- Note: Scan reads 'October 1' as 'October i'. The 1922 promotional book says 'more than 1,000 hotels', so the order of magnitude holds across 17 years.


**CEN-015** · people/black-community-institutions · place · medium confidence · quote confirmed · sensitive

The Northside Black community had its own institutions: 15 churches, a YMCA, a YWCA, a special playground, a public library branch and a weekly paper called The Eagle, alongside many professional and business people as well as unskilled workers.

> "The colony supports 15 churches, a Y.M.C.A., a Y.W.C.A., a special playground, a public library branch, and The Eagle, a weekly newspaper"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Make the Northside a full neighbourhood with a church every few blocks, a Y, a library branch and a newspaper office, not just a labour camp. (map, buildings, people.mix, story)
- Data: `{"churches": 15, "other": ["Y.M.C.A.", "Y.W.C.A.", "special playground", "public library branch", "weekly newspaper The Eagle"], "as_of": "c. 1939", "place": "Northside, Atlantic City"}`
- Note: Description is from 1939; whether each institution existed in 1927 and 1929 is not checked.


**CEN-014** · people/black-population-northside · fact · medium confidence · quote confirmed · sensitive

The 1939 WPA guide says the Northside was home to Atlantic City's Black residents, who made up 23 percent of the population and were the largest Black community in the state after Newark's, and describes them as a pool of cheap labour for hotels, piers, restaurants and private homes. The same sentence records how the resort's work was split by race.

> "This is the Northside, home of Atlantic City's Negro inhabitants — 23 percent of the total population and, next to that of Newark, the most important Negro population of the State. They form a reservoir of cheap labor for the hotels, amusement piers, restaurants, riding academies, and private homes."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: About one in four residents on the north side of Atlantic Avenue should be Black, and most hotel, pier and restaurant back-of-house workers should be drawn from them; the Boardwalk customer base was not. (people.mix, people.work, map, story)
- Data: `{"value": 23, "unit": "percent of city population", "as_of": "c. 1939", "place": "Atlantic City"}`
- Note: Wording of 'cheap labor' is the 1939 writers' own phrase. The 1920 and 1930 census race counts could not be read (scans without text), so the 23 percent is a 1930s figure stretched to the late 1920s.


**CEN-010** · prices/jitney · number · medium confidence · quote confirmed

Jitney buses running along Pacific Avenue charged 10 cents a ride from May 1920 on; the drivers refused to cut back to a nickel off-season in December 1920. The 1939 guide still gives 10 cents, plus another 10 to turn into side streets. So 10 cents is the safe fare for 1927 and 1929.

> "On Mon. May 17, 1920, the jitneymen asked to raise their fares to seven cents; and were granted an increase to 10 cents."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>
> also: "carry them to any destination on Pacific Avenue for 10$. For an additional io0 the driver will deviate into side streets" <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: fare set 17 May 1920 and still 10 cents in 1939 · Place: atlantic-city · Basis: inferred
- To build with: A steady stream of touring cars on Pacific Avenue at 10 cents a ride, 20 if the driver turns off; a cheap alternative to the 'rolling chair' for non-gamblers. (vehicles, economy, street, signs)
- Data: `{"value": 0.1, "unit": "USD per ride on Pacific Avenue", "as_of": "1920 onward (confirmed 1939)", "place": "Atlantic City", "side_street_extra_usd": 0.1}`
- Note: Two dated points (1920 fare, 1939 fare) both 10 cents, so the 1927 and 1929 fare is inferred, not directly stated.


**CEN-007** · prices/rolling-chair · number · low confidence · quote confirmed

In 1939 a rolling chair rented along the Boardwalk for 75 cents an hour for two people and a dollar for three. Treat it as a ceiling-to-middle price for the late 1920s, since the 1939 Depression-era rate was probably not higher than boom-era rates.

> "Rolling Chairs: For rent along boardwalk; 750 an hour for two persons, $i for three."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: 1939 guide; OCR reads the cent sign as a zero · Place: atlantic-city · Basis: inferred
- To build with: Price board or pusher's call: 75 cents an hour for two, a dollar for three. Round numbers a player can read. (vehicles, economy, signs, boardwalk)
- Data: `{"value": 0.75, "unit": "USD per hour for two persons", "as_of": "1939", "place": "Atlantic City", "three_persons_usd": 1.0}`
- Note: The scan reads '75¢' as '750' and '$1' as '$i' (compare 'Skee-Ball ... 50 per game' = 5 cents). The 1920s rate is not confirmed; the step from 1939 to 1927 is the guess.


**CEN-009** · prices/taxi · number · low confidence · quote confirmed

A 1939 taxi fare anywhere in the city was 50 cents for two passengers, plus 10 cents for each extra passenger. A flat zone fare rather than a meter is the point.

> "Taxis: 5O0 for any point in the city, two passengers; io0 for each additional passenger"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: 1939 guide; OCR reads the cent sign as a zero · Place: atlantic-city · Basis: inferred
- To build with: Flat-fare taxi signage or a driver's patter: 50 cents anywhere, 10 cents more per extra rider. (vehicles, economy, street)
- Data: `{"value": 0.5, "unit": "USD per trip, two passengers, anywhere in the city", "as_of": "1939", "place": "Atlantic City", "extra_passenger_usd": 0.1}`
- Note: Scan reads '50¢' as '5O0' and '10¢' as 'io0'. 1939 rate; the 1927 rate is not confirmed.


**CEN-022** · prohibition/liquor-sold-openly · fact · low confidence · quote confirmed · sensitive

According to a 2014 summary of the era, Prohibition was treated as a local joke: Atlantic City did not bother with hidden speakeasies, and liquor was sold everywhere from the grand hotels to the farmers' market. It shows how loose enforcement was in the resort in 1929, and by extension in 1927.

> "Prohibition was such a local joke they didn’t even bother with speakeasies: Liquor was for sale everywhere, from the posh hotels to the farmer’s market."
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (by Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1927, 1929 · Period: Prohibition years, as described for summer 1929 · Place: atlantic-city · Basis: inferred
- To build with: Open bars and bottles-under-the-counter as normal background; NPCs can talk about liquor like weather. (story, talk, shops, economy)
- Note: Secondary summary (2014); a primary 1920s source (court record or press) would be better.


**CEN-008** · regulation/rolling-chair-licence · number · medium confidence · quote confirmed

From May 1918 rolling chairs were licensed by the stand, at $1,000 a year for each stand of up to 60 chairs, and the fee fell to $500 on 31 May 1934. At one time as many as 3,200 chairs were said to be in use on the Boardwalk. So the licence fee in 1927 and 1929 was $1,000 per stand.

> "the licensing of rolling chairs was changed to a stand basis only. A fee of $1000 per year was set for each stand … This fee was cut to $500 per year on May 31, 1934 … At one time it was claimed that 3200 rolling chairs were in use on the Boardwalk."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>

- Years: 1927, 1929 · Period: 1918 to 1934 · Place: atlantic-city · Basis: stated
- To build with: A line of chairs at stands of up to 60 each; the fee explains why chair operators ran by the stand and squeezed their pushers. 3,200 chairs is the upper bound for a crowded day. (vehicles, economy, boardwalk, people.work)
- Data: `{"stand_fee_usd_per_year": 1000, "chairs_per_stand_max": 60, "fee_cut_to_usd": 500, "fee_cut_date": "1934-05-31", "chairs_claimed_peak": 3200, "as_of": "1918 to 1934", "place": "Atlantic City Boardwalk"}`
- Note: Butler is a 1952 local compendium that cites ordinance dates; the 3,200 figure is 'claimed', undated.


**CEN-001** · visitors/annual · number · medium confidence · quote confirmed

The 1939 WPA guide puts Atlantic City's visitors at an estimated 16,250,000 a year against 66,198 residents, roughly 245 visitors for every resident. For 1927 and 1929 use it only as the order of magnitude: a small year-round town carrying a very large crowd.

> "To an estimated 16,250,000 persons annually it is the ideal vacation place"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: estimate printed in 1939; no 1927 or 1929 count found · Place: atlantic-city · Basis: inferred
- To build with: Use as the scale of crowd the town is built to handle: far more people than residents, so the Boardwalk, piers and hotel lobbies should read as overfull in summer. (people.mix, economy, story)
- Data: `{"value": 16250000, "unit": "visitors per year (estimate)", "as_of": "1939", "place": "Atlantic City", "resident_population": 66198}`
- Note: Guide published 1939; the figure is a booster-style estimate, not a count. The 1922 promotional book claims 20,000,000 and a 2014 feature says city fathers claimed 12 million for summer 1929 alone, so claims differ by source.


**CEN-002** · visitors/annual · number · low confidence · quote confirmed

A 1922 sales book for the resort claims 20,000,000 visitors a year, more than 100,000 bathers in the ocean on a summer day and more than 1,000 hotels. It is advertising copy, so read the numbers as the town's own boast.

> "Atlantic City now has 20,000,000 yearly visitors. … More than 100,000 bathers disport in the ocean daily during the summer season. There are more than 1,000 hotels."
> Atlantic City, the worlds play ground (promotional book), full text, National City Publicity Company, Atlantic City and New York; scan on Internet Archive, 1922-05 (primary) <https://archive.org/stream/atlanticcityworl01nati/atlanticcityworl01nati_djvu.txt>

- Years: 1927 · Period: May 1922 (sales pitch, five years before the game's summer) · Place: atlantic-city · Basis: inferred
- To build with: Gives the boast numbers a 1920s sign, brochure or barker could quote (millions of visitors, 100,000 bathers a day); do not use them as true counts. (people.mix, signs, economy)
- Data: `{"visitors_per_year_claimed": 20000000, "bathers_per_summer_day_claimed": 100000, "hotels_claimed": "more than 1,000", "as_of": "1922", "place": "Atlantic City"}`
- Note: Promotional booklet by an advertising firm, copyright May 1922. Year differs from 1927; no 1927 equivalent was found.


**CEN-006** · work/rolling-chair-pushers · fact · medium confidence · quote confirmed · sensitive

Rolling chairs on the Boardwalk were pushed mostly by Black men, who were paid only for each hour they actually pushed, not for time spent waiting for a fare. Their income depended on tips and on a steady line of riders.

> "propelled mostly by Negroes, who are not paid for waiting time but only for every hour they push"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Cast the chair pushers mostly as Black men working for hourly pay and tips, and have them hurry fares along rather than idle. (people.work, people.mix, vehicles, boardwalk)
- Note: 1939 description of the labour pattern; segregation and racial hierarchy are part of this picture, so handle with care.


**CEN-004** · work/summer-workforce · number · medium confidence · quote confirmed

The 1939 guide counts 14,000 summer workers in Atlantic City and calls tips their main concern, above all for the men who push rolling chairs. A builder can read this as roughly one summer worker for every five residents.

> "Tips — the uppermost consideration of the 14,000 summer workers in Atlantic City — mean more to these men than to almost any other workers."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Sets how many people on the street are working rather than visiting (waiters, chair pushers, bellhops, ride hands) and that tips drive their behaviour toward customers. (people.work, economy, people.mix)
- Data: `{"value": 14000, "unit": "summer workers", "as_of": "c. 1939", "place": "Atlantic City"}`
- Note: 1939 figure applied to 1927 as an order of magnitude; boom years may have been higher.


**CEN-005** · work/tip-slang · term · medium confidence · quote confirmed

Rolling-chair pushers had private words for tips: a small tip was 'a thin one' and no tip at all was 'a flat'. Useful as workers' talk about customers.

> "Cryptically, they call a small tip "a thin one" and none at all "a flat.""
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Drop 'a thin one' and 'a flat' into chair pushers' mutters after a customer pays; the terms are period-correct for a 1930s writer, so use cautiously for 1927 and 1929. (talk, people.work)
- Note: Recorded in 1939; the slang may be older or newer than 1927.


## 1929, September to November (18)


**CEN-018** · construction/convention-hall · number · medium confidence · quote confirmed

The new Convention Hall (Auditorium) on the Boardwalk cost $13,406,938.63 to build, equip and furnish, was dedicated on Friday 31 May 1929 and seats 41,000 on its main floor and balconies.

> "The cost of construction, equipment and furnishing totalled $13,406,938.63. The builder was the M. B. Markland Const. Co. It was dedicated Friday, May 31, 1929. … will seat 41,000 persons, including balconies."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>

- Years: 1929 · Period: built 1929; dedicated 31 May 1929 · Place: atlantic-city · Basis: stated
- To build with: The newest, biggest building on the Boardwalk in October 1929: $13.4 million spent five months earlier, 41,000 seats, a point of civic pride. (buildings, economy, story)
- Data: `{"cost_usd": 13406938.63, "seats_main_floor_and_balconies": 41000, "dedicated": "1929-05-31", "place": "Boardwalk, Mississippi to Georgia Avenues, Atlantic City"}`
- Note: Butler (1952) gives the figure; no second source checked. Architecture lane may add dimensions.


**CEN-021** · corruption/boss-income · fact · low confidence · quote confirmed · sensitive

The 2014 feature says political boss Enoch 'Nucky' Johnson, who ran the town from behind the scenes, was collecting about $500,000 a year in bribes and kickbacks in the late 1920s. It frames the resort's money as running through one machine.

> "The political boss who ran the show from behind the scenes, Enoch “Nucky” Johnson, who serves as the inspiration for the character Nucky Thompson on HBO, was pulling in $500,000 a year in bribes and kickbacks."
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (by Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1929 · Period: late 1920s (no exact year given) · Place: atlantic-city · Basis: inferred
- To build with: Background for NPC talk about who 'runs' the town and who gets paid; do not copy the HBO tie-in onto signs. (story, economy)
- Data: `{"value": 500000, "unit": "USD per year (bribes and kickbacks, claimed)", "place": "Atlantic City", "as_of": "late 1920s"}`
- Note: Journalism summary of a widely told figure; the feature gives no year and cites no primary record.


**CEN-061** · economy/dow-peak-1929 · fact · medium confidence · quote confirmed

The Dow Jones industrial average reached 381.17 on the day after Labor Day 1929, the end of Atlantic City's summer season, and did not climb back to that level until 1954.

> "The day after Labor Day in 1929, the Dow Jones industrial average climbed to 381.17. It would not reach that level again until 1954."
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1929 · Period: 3 September 1929 (the day after Labor Day) · Place: us · Basis: stated
- To build with: Anchor for 1929 story beats and lobby talk: the market's high (381.17) comes as the season ends in early September, with the October crash weeks to follow. (economy, story, talk)
- Data: `{"value": 381.17, "unit": "Dow Jones industrial average (index points)", "as_of": "1929-09-03", "place": "United States (stock market)"}`
- Note: A national figure used by the feature to frame Atlantic City's 1929 summer; the article does not say how the crash affected the city. Labor Day 1929 was Monday 2 September, so the day after was 3 September (computed).


**CEN-012** · lodging/hotels-count · number · medium confidence · quote confirmed

The 1939 guide counts about 1,200 hotels and boarding houses, with some open all year and others open only from 15 June to 1 October, and says rates were higher in summer. The season dates matter for late October: seasonal houses had already shut.

> "Approximately 1,200 hotels and boarding houses; many hotels open all year, others open June 15 to October i. Rates higher in summer; complaints on overcharges should be sent to Chamber of Commerce."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Dark, shuttered boarding houses on the side streets in late October 1929 and lit ones in summer 1927; 1,200 houses means a hotel or boarding-house sign on almost every block. (buildings, economy, story, people.mix)
- Data: `{"value": 1200, "unit": "hotels and boarding houses", "as_of": "c. 1939", "place": "Atlantic City", "seasonal_open": "June 15 to October 1"}`
- Note: Scan reads 'October 1' as 'October i'. The 1922 promotional book says 'more than 1,000 hotels', so the order of magnitude holds across 17 years.


**CEN-015** · people/black-community-institutions · place · medium confidence · quote confirmed · sensitive

The Northside Black community had its own institutions: 15 churches, a YMCA, a YWCA, a special playground, a public library branch and a weekly paper called The Eagle, alongside many professional and business people as well as unskilled workers.

> "The colony supports 15 churches, a Y.M.C.A., a Y.W.C.A., a special playground, a public library branch, and The Eagle, a weekly newspaper"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Make the Northside a full neighbourhood with a church every few blocks, a Y, a library branch and a newspaper office, not just a labour camp. (map, buildings, people.mix, story)
- Data: `{"churches": 15, "other": ["Y.M.C.A.", "Y.W.C.A.", "special playground", "public library branch", "weekly newspaper The Eagle"], "as_of": "c. 1939", "place": "Northside, Atlantic City"}`
- Note: Description is from 1939; whether each institution existed in 1927 and 1929 is not checked.


**CEN-014** · people/black-population-northside · fact · medium confidence · quote confirmed · sensitive

The 1939 WPA guide says the Northside was home to Atlantic City's Black residents, who made up 23 percent of the population and were the largest Black community in the state after Newark's, and describes them as a pool of cheap labour for hotels, piers, restaurants and private homes. The same sentence records how the resort's work was split by race.

> "This is the Northside, home of Atlantic City's Negro inhabitants — 23 percent of the total population and, next to that of Newark, the most important Negro population of the State. They form a reservoir of cheap labor for the hotels, amusement piers, restaurants, riding academies, and private homes."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: About one in four residents on the north side of Atlantic Avenue should be Black, and most hotel, pier and restaurant back-of-house workers should be drawn from them; the Boardwalk customer base was not. (people.mix, people.work, map, story)
- Data: `{"value": 23, "unit": "percent of city population", "as_of": "c. 1939", "place": "Atlantic City"}`
- Note: Wording of 'cheap labor' is the 1939 writers' own phrase. The 1920 and 1930 census race counts could not be read (scans without text), so the 23 percent is a 1930s figure stretched to the late 1920s.


**CEN-010** · prices/jitney · number · medium confidence · quote confirmed

Jitney buses running along Pacific Avenue charged 10 cents a ride from May 1920 on; the drivers refused to cut back to a nickel off-season in December 1920. The 1939 guide still gives 10 cents, plus another 10 to turn into side streets. So 10 cents is the safe fare for 1927 and 1929.

> "On Mon. May 17, 1920, the jitneymen asked to raise their fares to seven cents; and were granted an increase to 10 cents."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>
> also: "carry them to any destination on Pacific Avenue for 10$. For an additional io0 the driver will deviate into side streets" <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: fare set 17 May 1920 and still 10 cents in 1939 · Place: atlantic-city · Basis: inferred
- To build with: A steady stream of touring cars on Pacific Avenue at 10 cents a ride, 20 if the driver turns off; a cheap alternative to the 'rolling chair' for non-gamblers. (vehicles, economy, street, signs)
- Data: `{"value": 0.1, "unit": "USD per ride on Pacific Avenue", "as_of": "1920 onward (confirmed 1939)", "place": "Atlantic City", "side_street_extra_usd": 0.1}`
- Note: Two dated points (1920 fare, 1939 fare) both 10 cents, so the 1927 and 1929 fare is inferred, not directly stated.


**CEN-007** · prices/rolling-chair · number · low confidence · quote confirmed

In 1939 a rolling chair rented along the Boardwalk for 75 cents an hour for two people and a dollar for three. Treat it as a ceiling-to-middle price for the late 1920s, since the 1939 Depression-era rate was probably not higher than boom-era rates.

> "Rolling Chairs: For rent along boardwalk; 750 an hour for two persons, $i for three."
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: 1939 guide; OCR reads the cent sign as a zero · Place: atlantic-city · Basis: inferred
- To build with: Price board or pusher's call: 75 cents an hour for two, a dollar for three. Round numbers a player can read. (vehicles, economy, signs, boardwalk)
- Data: `{"value": 0.75, "unit": "USD per hour for two persons", "as_of": "1939", "place": "Atlantic City", "three_persons_usd": 1.0}`
- Note: The scan reads '75¢' as '750' and '$1' as '$i' (compare 'Skee-Ball ... 50 per game' = 5 cents). The 1920s rate is not confirmed; the step from 1939 to 1927 is the guess.


**CEN-009** · prices/taxi · number · low confidence · quote confirmed

A 1939 taxi fare anywhere in the city was 50 cents for two passengers, plus 10 cents for each extra passenger. A flat zone fare rather than a meter is the point.

> "Taxis: 5O0 for any point in the city, two passengers; io0 for each additional passenger"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: 1939 guide; OCR reads the cent sign as a zero · Place: atlantic-city · Basis: inferred
- To build with: Flat-fare taxi signage or a driver's patter: 50 cents anywhere, 10 cents more per extra rider. (vehicles, economy, street)
- Data: `{"value": 0.5, "unit": "USD per trip, two passengers, anywhere in the city", "as_of": "1939", "place": "Atlantic City", "extra_passenger_usd": 0.1}`
- Note: Scan reads '50¢' as '5O0' and '10¢' as 'io0'. 1939 rate; the 1927 rate is not confirmed.


**CEN-011** · prices/trolley · event · medium confidence · quote confirmed

On 9 April 1929 the trolley fare to Margate and Longport was cut from 14 cents to seven cents. A seven-cent trolley fare was in force in the autumn of 1929 and is still shown in the 1939 guide.

> "Fares to Margate and Longport were reduced to seven cents from 14, Tue. Apr. 9, 1929."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>
> also: "Streetcars: Fare 70." <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1929 · Period: 9 April 1929 · Place: atlantic-city · Basis: stated
- To build with: Trolley fare sign or conductor's call: 7 cents to Margate and Longport in October 1929, down from 14 earlier in the year. (vehicles, economy, signs)
- Data: `{"value": 0.07, "unit": "USD per ride to Margate or Longport", "previous_usd": 0.14, "as_of": "1929-04-09", "place": "Atlantic City to Margate and Longport"}`
- Note: The 1939 'Fare 70' reads as 7 cents (scan error); that is a different year and only supports continuity.


**CEN-022** · prohibition/liquor-sold-openly · fact · low confidence · quote confirmed · sensitive

According to a 2014 summary of the era, Prohibition was treated as a local joke: Atlantic City did not bother with hidden speakeasies, and liquor was sold everywhere from the grand hotels to the farmers' market. It shows how loose enforcement was in the resort in 1929, and by extension in 1927.

> "Prohibition was such a local joke they didn’t even bother with speakeasies: Liquor was for sale everywhere, from the posh hotels to the farmer’s market."
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (by Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1927, 1929 · Period: Prohibition years, as described for summer 1929 · Place: atlantic-city · Basis: inferred
- To build with: Open bars and bottles-under-the-counter as normal background; NPCs can talk about liquor like weather. (story, talk, shops, economy)
- Note: Secondary summary (2014); a primary 1920s source (court record or press) would be better.


**CEN-008** · regulation/rolling-chair-licence · number · medium confidence · quote confirmed

From May 1918 rolling chairs were licensed by the stand, at $1,000 a year for each stand of up to 60 chairs, and the fee fell to $500 on 31 May 1934. At one time as many as 3,200 chairs were said to be in use on the Boardwalk. So the licence fee in 1927 and 1929 was $1,000 per stand.

> "the licensing of rolling chairs was changed to a stand basis only. A fee of $1000 per year was set for each stand … This fee was cut to $500 per year on May 31, 1934 … At one time it was claimed that 3200 rolling chairs were in use on the Boardwalk."
> The Book of the Boardwalk and the Atlantic City Story, Frank M. Butler (Atlantic City: 1954 Association; scan on the Internet Archive), 1952 (enthusiast) <https://archive.org/stream/bookofboardwalka00butl/bookofboardwalka00butl_djvu.txt>

- Years: 1927, 1929 · Period: 1918 to 1934 · Place: atlantic-city · Basis: stated
- To build with: A line of chairs at stands of up to 60 each; the fee explains why chair operators ran by the stand and squeezed their pushers. 3,200 chairs is the upper bound for a crowded day. (vehicles, economy, boardwalk, people.work)
- Data: `{"stand_fee_usd_per_year": 1000, "chairs_per_stand_max": 60, "fee_cut_to_usd": 500, "fee_cut_date": "1934-05-31", "chairs_claimed_peak": 3200, "as_of": "1918 to 1934", "place": "Atlantic City Boardwalk"}`
- Note: Butler is a 1952 local compendium that cites ordinance dates; the 3,200 figure is 'claimed', undated.


**CEN-013** · season/off-season-visitors · fact · medium confidence · quote confirmed

Off-season visitors to Atlantic City were mostly elderly people escaping winter and, as a more urban group, business and professional people taking a quiet break. The town returned to its carnival mood on winter holidays and during frequent conventions. This is who is on the Boardwalk in late October.

> "come elderly folk, who find respite from cold winters on the warm boardwalk … a more urban group of business and professional people arrive to catch an off-season vacation. On the winter holidays and during the frequent conventions, however, there is a sharp, sudden return to the carnival summertime spirit"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Populate the October 1929 Boardwalk with older walkers, coat-clad business visitors and a few convention delegates rather than summer crowds. (people.mix, story, boardwalk)
- Note: 1939 description of off-season patterns; no 1929 count of off-season visitors found.


**CEN-001** · visitors/annual · number · medium confidence · quote confirmed

The 1939 WPA guide puts Atlantic City's visitors at an estimated 16,250,000 a year against 66,198 residents, roughly 245 visitors for every resident. For 1927 and 1929 use it only as the order of magnitude: a small year-round town carrying a very large crowd.

> "To an estimated 16,250,000 persons annually it is the ideal vacation place"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: estimate printed in 1939; no 1927 or 1929 count found · Place: atlantic-city · Basis: inferred
- To build with: Use as the scale of crowd the town is built to handle: far more people than residents, so the Boardwalk, piers and hotel lobbies should read as overfull in summer. (people.mix, economy, story)
- Data: `{"value": 16250000, "unit": "visitors per year (estimate)", "as_of": "1939", "place": "Atlantic City", "resident_population": 66198}`
- Note: Guide published 1939; the figure is a booster-style estimate, not a count. The 1922 promotional book claims 20,000,000 and a 2014 feature says city fathers claimed 12 million for summer 1929 alone, so claims differ by source.


**CEN-020** · visitors/labor-day-1929 · event · low confidence · quote confirmed

On Labor Day 1929 railroad officials claimed nearly a million people crowded the island, and hotels were so overbooked that the Chamber of Commerce ran newspaper ads asking private citizens to take visitors into their homes. Two months later the same hotels would be half empty.

> "On Labor Day 1929, railroad officials claimed nearly 1 million people jammed the island. Hotels were so overbooked, the Chamber of Commerce ran ads in the local newspaper begging private citizens to take visitors into their homes."
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (by Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1929 · Period: Labor Day 1929 (2 September 1929) · Place: atlantic-city · Basis: stated
- To build with: A line for 1929 NPCs: 'Labor Day we were putting people in parlours'; shows the sharpness of the drop by late October. (people.mix, story, buildings, economy)
- Data: `{"value": 1000000, "unit": "people on the island (railroad officials' claim)", "as_of": "1929-09-02", "place": "Absecon Island, Atlantic City"}`
- Note: Secondary journalism (2014) with no source named for the figure; treat as a claim. Labor Day 1929 fell on 2 September.


**CEN-019** · visitors/summer-1929-claims · number · low confidence · quote confirmed

A 2014 feature says city fathers claimed 12 million people played on the beaches and Boardwalk in summer 1929. This is a boast, but the other claims show it was normal for the town to speak in millions.

> "The city fathers claimed a staggering (sometimes literally) 12 million people — one-tenth of the county’s population at the time — reveled on their beaches and strolled down their famous Boardwalk that summer"
> Atlantic City, Down But Not Out: the Real-Life Boardwalk Empire, Yahoo Travel (by Brad Parks), 2014-09-09 (journalism) <https://www.yahoo.com/news/atlantic-city-has-been-left-for-dead-before-96974778107.html>

- Years: 1929 · Period: summer 1929 (before the October crash) · Place: atlantic-city · Basis: inferred
- To build with: Use '12 million' as the number a 1929 sign, official or hotel man would boast; the contrast with a nearly empty off-season October is the story beat. (people.mix, story, economy)
- Data: `{"value": 12000000, "unit": "visitors (claimed by city fathers)", "as_of": "summer 1929", "place": "Atlantic City"}`
- Note: Feature writer's wording 'one-tenth of the county's population' appears to be a slip for 'country'. Secondary source (2014); original claim not located.


**CEN-006** · work/rolling-chair-pushers · fact · medium confidence · quote confirmed · sensitive

Rolling chairs on the Boardwalk were pushed mostly by Black men, who were paid only for each hour they actually pushed, not for time spent waiting for a fare. Their income depended on tips and on a steady line of riders.

> "propelled mostly by Negroes, who are not paid for waiting time but only for every hour they push"
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Cast the chair pushers mostly as Black men working for hourly pay and tips, and have them hurry fares along rather than idle. (people.work, people.mix, vehicles, boardwalk)
- Note: 1939 description of the labour pattern; segregation and racial hierarchy are part of this picture, so handle with care.


**CEN-005** · work/tip-slang · term · medium confidence · quote confirmed

Rolling-chair pushers had private words for tips: a small tip was 'a thin one' and no tip at all was 'a flat'. Useful as workers' talk about customers.

> "Cryptically, they call a small tip "a thin one" and none at all "a flat.""
> New Jersey: A Guide to Its Present and Past (American Guide Series), full text, Federal Writers' Project, Works Progress Administration for the State of New Jersey (Viking Press); scan on Internet Archive, 1939 (primary) <https://archive.org/stream/newjerseyguideto00federich/newjerseyguideto00federich_djvu.txt>

- Years: 1927, 1929 · Period: late 1930s (guide published 1939) · Place: atlantic-city · Basis: inferred
- To build with: Drop 'a thin one' and 'a flat' into chair pushers' mutters after a customer pays; the terms are period-correct for a 1930s writer, so use cautiously for 1927 and 1929. (talk, people.work)
- Note: Recorded in 1939; the slang may be older or newer than 1927.


## 1989, summer (20)


**CEN-030** · casinos/atlantis-closure-1989 · event · high confidence · quote confirmed

In April 1989 the Atlantis casino became the first in New Jersey to be refused relicensing for failing to prove it was financially stable. A conservator kept it open until it closed on 22 May 1989. The hotel was later sold and continued as a non-casino hotel. It was the big casino story of the year, and a reminder that houses could fail.

> "The failure of Atlantis Hotel and Casino to meet the state licensing standards in early April … allowed it to continue operation until it was closed on May 22"
> New Jersey Report, Dec. 31, 1989 (annual report of the New Jersey Casino Control Commission), full text, New Jersey Casino Control Commission; scan on Internet Archive, 1989-12-31 (official) <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: April to 22 May 1989 · Place: atlantic-city · Basis: stated
- To build with: A shuttered casino on the Boardwalk in summer 1989 (padlocks, a conservator's notice, laid-off workers) is a true detail; gossip about 'who's next' fits the year's mood. (story, buildings, talk, economy)
- Data: `{"closed": "1989-05-22", "first_denial_of_relicensure": true, "casino": "Atlantis Hotel and Casino (Elsinore-owned)", "place": "Atlantic City"}`
- Note: Elsinore Corp. owned the Atlantis. The same report says the property 'now operates as a non-casino hotel'.


**CEN-027** · employment/by-category-1989 · number · medium confidence · quote confirmed

The Casino Control Commission's table of full-time casino staff by job category at the end of 1989 counts 7,745 officials and managers, 5,875 professionals, 6,416 office and clerical workers, 791 technicians and 424 salesworkers. The other groups (service workers, craft workers, operatives and laborers) hold the remaining 18,352 of the 39,603 (computed by subtraction).

> "TOTAL INDUSTRY EMPLOYEES BY EEO CATEGORY (INCLUDES FULL TIME EMPLOYEES ONLY) CASINO HOTEL INDUSTRY AFFIRMATIVE ACTION COMPLIANCE LEVELS FOR THE MONTH ENDING DECEMBER 31, 1989 EEO Total Category Employees Females Minorities Officials & Managers 7,745 Professionals 5,875 Technicians 791 Salesworkers 424 Office & Clericals 6,416"
> New Jersey Report, Dec. 31, 1989 (annual report of the New Jersey Casino Control Commission), full text, New Jersey Casino Control Commission; scan on Internet Archive, 1989-12-31 (official) <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: 31 December 1989 · Place: atlantic-city · Basis: stated
- To build with: Rough mix of back-of-house versus floor roles: about one worker in five is a manager or official, one in seven is clerical; use for NPC job labels. (people.work, economy)
- Data: `{"officials_managers": 7745, "professionals": 5875, "technicians": 791, "salesworkers": 424, "office_clerical": 6416, "total_full_time": 39603, "all_other_groups_computed": 18352, "as_of": "1989-12-31"}`
- Note: The page's OCR of the table is jumbled below the first five rows: the labels for craft workers, operatives, laborers and service workers are separated from their numbers (1,140; 1,489; 14,466 appear nearby), so those four rows are not paired here. The 39,603 total is from the same report (CEN-026).


**CEN-026** · employment/casino-workforce-1989 · number · high confidence · quote confirmed

At the end of 1989 Atlantic City's 11 operating casinos employed 39,603 full-time workers: 17,932 women (45 percent) and 16,245 minority workers (41 percent). The commission adds that 23 percent of them lived in Atlantic City, 'for a total of 39 percent of all working people in Atlantic City' (its wording; it appears to mean that casino staff living in the city were 39 percent of the city's working residents).

> "the affirmative action performance of the 11 operating casinos. At year's end the industry employed 39,603 full-time workers, of whom 17,932 or 45 percent were female and 16,245 or 41 percent were minorities. Twenty-three percent of the industry's full-time employees live in Atlantic City for a total of 39 percent of all working people in Atlantic City."
> New Jersey Report, Dec. 31, 1989 (annual report of the New Jersey Casino Control Commission), full text, New Jersey Casino Control Commission; scan on Internet Archive, 1989-12-31 (official) <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: 31 December 1989 · Place: atlantic-city · Basis: stated
- To build with: Casting for summer 1989 staff: nearly half women and roughly four in ten minorities among dealers, servers, and cleaners; most casino workers commuted in from the mainland rather than living in the city. (people.work, people.mix, economy)
- Data: `{"full_time_employees": 39603, "female": 17932, "female_pct": 45, "minority": 16245, "minority_pct": 41, "living_in_atlantic_city_pct_of_casino_staff": 23, "casino_staff_share_of_city_workers_pct": 39, "operating_casinos": 11, "as_of": "1989-12-31"}`
- Note: Full-time employees only; part-time and seasonal workers are extra. The 39 percent reading: casino staff who live in the city (about 9,100) are said to be 39 percent of all working people in the city.


**CEN-028** · employment/seasonal-casino-jobs · number · medium confidence · quote confirmed

Federal payroll counts for Atlantic City's casino hotels rose from 41,400 jobs in January 1990 to 49,400 in July (the summer peak) before sliding to 44,700 in December: a winter low and a summer high about 8,000 jobs higher. The series on the page starts in 1990, so these are 1990 numbers standing in for the shape of a casino year, not counts for 1989.

> "1990-01-01 41.4 … 1990-07-01 49.4 … 1990-12-01 44.7"
> All Employees: Leisure and Hospitality: Casino Hotels in Atlantic City-Hammonton, NJ (MSA), not seasonally adjusted (SMU34121007072112001), U.S. Bureau of Labor Statistics, via Federal Reserve Bank of St. Louis (FRED), 2026-12-18 (official) <https://fred.stlouisfed.org/data/SMU34121007072112001>

- Years: 1989 · Period: 1990 as a stand-in for 1989 (series starts January 1990) · Place: atlantic-city · Basis: inferred
- To build with: For a summer-1989 scene, staff counts run about 20 percent above winter: more dealers, valets, cooks and cocktail servers on the floor. (people.work, economy, people.mix)
- Data: `{"jan_1990_jobs": 41400, "jul_1990_jobs": 49400, "dec_1990_jobs": 44700, "unit": "all employees, thousands x 1000", "place": "Atlantic City-Hammonton MSA, casino hotels"}`
- Note: BLS counts all employees (including part-time) in casino hotels, so it is higher than the commission's full-time count of 39,603. The Taj Mahal opened in April 1990, which inflates the 1990 spring jump relative to 1989; the series does not go back to 1989.


**CEN-025** · gaming/growth-stall-1989 · fact · high confidence · quote confirmed

The state casino regulator's 1989 report says that for the first time in 12 years of casino gaming in New Jersey revenue flattened: industry gross revenue grew only three percent, and in the last months of 1989 it did not grow at all. The mood among operators and officials was worry about the future of the industry just before the Taj Mahal opened.

> "For the first time in the 12-year history of casino gaming in New Jersey revenues flattened out. After a long upward spiral the gross revenues for the industry showed only a three percent growth and in the final months of calendar 1989 there was no growth at all"
> New Jersey Report, Dec. 31, 1989 (annual report of the New Jersey Casino Control Commission), full text, New Jersey Casino Control Commission; scan on Internet Archive, 1989-12-31 (official) <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: calendar 1989 · Place: south-jersey · Basis: stated
- To build with: Source for 1989 worry-talk: 'the growth has stopped', 'everybody's waiting on the Taj', with new casino capacity coming in 1990. (economy, story, talk)
- Note: Scope is New Jersey's casinos, all of which are in Atlantic City, hence geo is south-jersey rather than Atlantic City only.


**CEN-024** · gaming/slot-machines-1989 · number · medium confidence · quote confirmed

At the end of 1989 Atlantic City's casinos had 18,202 slot machines, down from 19,534 a year earlier. The average machine kept 11.2% of what was put in and won $86,650 over the year, about $237 a day. The slot floor is the money-maker.

> "Slots is the total number of machines as of December 31 of the year in question … 19,534 18,202 21,186 … 1,577,216 86,650 … 208.90 237.39 222.98"
> Atlantic City Historical Slot Machine Data: Slot Machines, 1978-2009, Center for Gaming Research, University Libraries, University of Nevada, Las Vegas, c. 2010 (covers 1978-2009) (scholarly) <https://www.library.unlv.edu/gaming/reports/ac_slots.pdf>

- Years: 1989 · Period: 31 December 1989 (count); calendar 1989 (win) · Place: atlantic-city · Basis: inferred
- To build with: Fill a casino floor at the right density (roughly 1,500 to 1,700 slots per casino across the 11 houses operating at year-end) and give gamblers a number: a machine earns the house about $237 a day. (economy, shops, story, audio)
- Data: `{"slot_machines": 18202, "previous_year_machines": 19534, "hold_pct": 11.2, "win_per_slot_usd_year": 86650, "win_per_slot_usd_day": 237.39, "as_of": "1989-12-31", "place": "Atlantic City casinos"}`
- Note: The PDF prints each column as one list; the 1989 values were read by position (twelfth entry of each list, 1978 first) and cross-checked by arithmetic (1,577,216,000 / 18,202 = 86,650). The note says win per slot per day is estimated from the year-end count.


**CEN-023** · gaming/win-1989 · number · high confidence · quote confirmed

Atlantic City's casinos kept $2.807 billion from gamblers in 1989, only 2.64% more than 1988's $2.735 billion. Slot machines produced $1.577 billion of it (about 56%) and table games $1.230 billion (about 44%); table win actually fell 0.92%.

> "1989 2,807,017 2.64% 1,577,216 5.60% 1,229,801 -0.92% … Casino Win: Total reported casino revenues, in thousands of dollars (add 000 for total)"
> Atlantic City Gaming Revenue: Annual Statistics for Total, Slot, Table, & Internet Win, 1978-2025, Center for Gaming Research, University Libraries, University of Nevada, Las Vegas (data from Casino Control Commission revenue documents), 2026-02 (scholarly) <https://www.library.unlv.edu/sites/default/files/2026-06/ac_hist.pdf>
> also: "the gross revenues for the industry showed only a three percent growth" <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: calendar 1989 · Place: atlantic-city · Basis: stated
- To build with: Use for casino-floor ledgers, boasts and gossip: $2.8 billion a year, slots outearning tables by more than a billion to a billion and a quarter; the 1989 mood is 'flat'. (economy, story, shops)
- Data: `{"value": 2807017000, "unit": "USD, casino win (slots plus tables)", "as_of": "calendar 1989", "place": "Atlantic City casinos", "growth_pct": 2.64, "slot_win_usd": 1577216000, "table_win_usd": 1229801000, "slot_share_pct": 56.2}`
- Note: UNLV figures are in thousands of dollars and come from Casino Control Commission documents. 'Win' is what the house keeps, not what is wagered.


**CEN-029** · hotels/rooms-and-expansion-1989 · number · high confidence · quote confirmed

In 1989 Bally's Park Place and Trump Castle finished hotel expansions that added about 900 sleeping rooms, and the unopened Taj Mahal was already planned with 1,250 rooms, 120,000 square feet of casino floor (an increase of over 18 percent on the whole industry) and 225,000 square feet of public space. That is the building boom the summer-1989 skyline shows.

> "resulting in the addition of approximately 900 sleeping rooms and other space … The Taj Mahal will add 120,000 square feet of casino floor to the industry total … The Taj Mahal will also include 1.250 sleeping rooms and in excess of 225,000 square feet of public space"
> New Jersey Report, Dec. 31, 1989 (annual report of the New Jersey Casino Control Commission), full text, New Jersey Casino Control Commission; scan on Internet Archive, 1989-12-31 (official) <https://archive.org/stream/micro_IA40706935_0444/micro_IA40706935_0444_djvu.txt>

- Years: 1989 · Period: 1989, with the Taj Mahal due in spring 1990 · Place: atlantic-city · Basis: stated
- To build with: Place a huge unfinished or newly finished tower (Taj Mahal) and two recently enlarged hotels; scaffolding and cranes are normal in the 1989 skyline. (buildings, economy, map, story)
- Data: `{"rooms_added_1989": 900, "taj_mahal_rooms_planned": 1250, "taj_mahal_casino_floor_sqft": 120000, "industry_floor_increase_pct_min": 18, "taj_mahal_public_space_sqft": 225000, "as_of": "1989"}`
- Note: OCR prints '1.250' for 1,250. The commission's 1990 report confirms the Taj Mahal opened on 2 April 1990 ('the April 2 opening').


**CEN-059** · income/household-median-1989-county · number · medium confidence · quote confirmed

In 1989 the median household in the Atlantic City-Hammonton housing market area (the Atlantic City area, county-wide) had an income of $33,716 a year and the median family $40,602; by 1999 these were $43,933 and $51,710.

> "Table 5. Median Income in the Atlantic City-Hammonton HMA, 1989, 1999, and 2008 … Median Household Income 33,716 43,933 52,696 … Median Family Income 40,602 51,710 65,200"
> Comprehensive Housing Market Analysis tables: Atlantic City-Hammonton, New Jersey (Table 5, median income), U.S. Department of Housing and Urban Development, Office of Policy Development and Research, 2011 (official) <https://www.huduser.gov/portal/publications/pdf/CMARTables_AtlanticCity-HammontonNJ_11.pdf>

- Years: 1989 · Period: 1989 (income year reported in the 1990 census) · Place: south-jersey · Basis: stated
- To build with: Typical 1989 household income across the Atlantic City area was about $34,000 a year (not adjusted for inflation); casino jobs were among the better-paid work in the area. (economy, people.mix, story)
- Data: `{"value": 33716, "unit": "USD per year, median household income", "as_of": "1989", "place": "Atlantic City-Hammonton, NJ housing market area (Atlantic County)", "median_family_income_usd": 40602, "median_household_income_1999_usd": 43933, "median_family_income_1999_usd": 51710}`
- Note: Area-wide figures, not the city alone: the housing market area is the Atlantic City-Hammonton metropolitan area, which is Atlantic County (the tables themselves do not name the county); the city's own 1989 median was not found. Dollars are the nominal dollars of each year, not adjusted for inflation. The columns are 1989, 1999 and 2008.


**CEN-037** · population/asian-1990 · number · medium confidence · quote confirmed · sensitive

Atlantic City counted 1,501 Asian residents in 1990, about 4 percent of the city, up from 230 in 1980; by 2000 the count had grown to 4,213 (single-race Asian).

> "Asian Population, New Jersey Municipalities with 35,000 residents or more … Hackensack city Evesham twp. Atlantic City Kearny town Sayreville boro. … 604 348 230 336 275 … 1,353 1,119 1,501 1,633 1,055 … 3,181 1,721 4,213 2,228 4,265"
> NJSDC 2000 Census Publication: Population by Race and Hispanic or Latino Origin, New Jersey, Counties and Selected Municipalities: 1980, 1990 and 2000, New Jersey Department of Labor, Division of Labor Market and Demographic Research, New Jersey State Data Center, 2001-06 (official) <https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2kpub/njsdcp2.pdf>

- Years: 1989 · Period: census day 1 April 1990 · Place: atlantic-city · Basis: inferred
- To build with: A small but visible group: shop owners and casino workers; roughly one resident in 25. (people.mix, shops, signs)
- Data: `{"value": 1501, "unit": "people (Asian)", "share_pct": 4.0, "as_of": "1990-04-01", "place": "Atlantic City city", "asian_1980": 230, "asian_2000_alone": 4213}`
- Note: The PDF prints each table as columns, five places at a time; Atlantic City is third in the block Hackensack city, Evesham twp., Atlantic City, Kearny town, Sayreville boro. Reading cross-checked: 4,213 minus 1,501 equals the printed 2,712 change (180.7 percent).


**CEN-035** · population/black-1990 · number · medium confidence · quote confirmed · sensitive

In the 1990 census Atlantic City had 19,491 Black residents, 51.3 percent of its 37,986 people, down slightly from 20,029 in 1980. The city's residents were majority Black on the eve of the second casino boom.

> "Black (or African American) Population, New Jersey Municipalities with 35,000 residents or more … Hackensack city Evesham twp. Atlantic City Kearny town Sayreville boro. … 7,497 427 20,029 79 65 … 9,176 10,518 1,004 1,313 19,491 17,892 433 1,609 1,130 3,481"
> NJSDC 2000 Census Publication: Population by Race and Hispanic or Latino Origin, New Jersey, Counties and Selected Municipalities: 1980, 1990 and 2000, New Jersey Department of Labor, Division of Labor Market and Demographic Research, New Jersey State Data Center, 2001-06 (official) <https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2kpub/njsdcp2.pdf>

- Years: 1989 · Period: census day 1 April 1990 · Place: atlantic-city · Basis: inferred
- To build with: Make the resident crowd on the street, in the Northside and on the bus lines about half Black, quite different from the mostly white visitor crowd at the casinos. (people.mix, map, story)
- Data: `{"value": 19491, "unit": "people (Black, one race)", "share_pct": 51.3, "as_of": "1990-04-01", "place": "Atlantic City city", "black_1980": 20029, "black_2000_alone": 17892}`
- Note: The PDF prints each table as columns, five places at a time; Atlantic City is third in the block Hackensack city, Evesham twp., Atlantic City, Kearny town, Sayreville boro. The reading was cross-checked against the printed change columns (arithmetic matches). Share computed as 19,491 / 37,986. The 2000 'alone' value is shown for contrast.


**CEN-038** · population/hispanic-1990 · number · medium confidence · quote confirmed · sensitive

Atlantic City had 5,813 Hispanic (or Latino) residents in the 1990 census, 15.3 percent of the city and up 150 percent from 2,323 in 1980. Hispanic residents were the fastest-growing group of the 1980s.

> "Hispanic (or Latino) Population, New Jersey Municipalities with 35,000 residents or more … Hackensack city Evesham twp. Atlantic City Kearny town Sayreville boro. … 3,741 205 2,323 3,214 562 … 5,594 476 5,813 5,950 1,404 … 1,853 271 3,490 2,736 842 … 49.5% 132.2% 150.2% 85.1% 149.8%"
> NJSDC 2000 Census Publication: Population by Race and Hispanic or Latino Origin, New Jersey, Counties and Selected Municipalities: 1980, 1990 and 2000, New Jersey Department of Labor, Division of Labor Market and Demographic Research, New Jersey State Data Center, 2001-06 (official) <https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2kpub/njsdcp2.pdf>

- Years: 1989 · Period: census day 1 April 1990 · Place: atlantic-city · Basis: inferred
- To build with: About one resident in seven is Hispanic; use Spanish on some shop signs and in street talk. (people.mix, talk, shops, signs)
- Data: `{"value": 5813, "unit": "people (Hispanic or Latino, any race)", "share_pct": 15.3, "as_of": "1990-04-01", "place": "Atlantic City city", "hispanic_1980": 2323, "growth_pct_1980_1990": 150.2, "hispanic_2000": 10107}`
- Note: The PDF prints each table as columns, five places at a time; Atlantic City is third in the block Hackensack city, Evesham twp., Atlantic City, Kearny town, Sayreville boro. The reading was cross-checked against the printed change columns (arithmetic matches). The national-origin mix (Puerto Rican, Dominican and so on) is not given in this table. Growth shown is the printed 150.2 percent.


**CEN-034** · population/total-1990 · number · medium confidence · quote confirmed

Atlantic City had 40,199 people in 1980 and 37,986 in 1990, a loss of 2,213 (5.5 percent) in the decade casinos arrived, before rising to 40,517 in 2000. In summer 1989 the city is a shrinking home to about 38,000 residents.

> "Table 11. Total Population, New Jersey Municipalities with 35,000 residents or more: 1980, 1990 and 2000 … Hackensack city Evesham twp. Atlantic City Kearny town Sayreville boro. … 36,039 21,508 40,199 35,735 29,969 … 37,049 35,309 37,986 34,874 34,986 … 1,010 13,801 -2,213 -861 5,017"
> NJSDC 2000 Census Publication: Population by Race and Hispanic or Latino Origin, New Jersey, Counties and Selected Municipalities: 1980, 1990 and 2000, New Jersey Department of Labor, Division of Labor Market and Demographic Research, New Jersey State Data Center, 2001-06 (official) <https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2kpub/njsdcp2.pdf>

- Years: 1989 · Period: census days 1 April 1980, 1990 and 2000 · Place: atlantic-city · Basis: inferred
- To build with: Size the resident population at about 38,000 (the census figure), against 33 million visitors; fewer locals than in 1980 despite the boom. (people.mix, map, economy, story)
- Data: `{"value": 37986, "unit": "people", "as_of": "1990-04-01", "place": "Atlantic City city", "population_1980": 40199, "change_1980_1990": -2213, "change_pct": -5.5, "population_2000": 40517}`
- Note: The PDF prints each table as columns, five places at a time; Atlantic City is third in the block Hackensack city, Evesham twp., Atlantic City, Kearny town, Sayreville boro. The reading was cross-checked against the printed change columns (arithmetic matches). A 1990 Census Bureau table (CP-1-32-1) also shows 37,986; some compilations show 37,962, which may be a later revision.


**CEN-036** · population/white-1990 · number · medium confidence · quote confirmed · sensitive

Atlantic City had 13,466 White residents in 1990 (35.5 percent) and 11,707 White non-Hispanic residents (30.8 percent), down from 18,614 and 17,648 in 1980; non-Hispanic whites fell about one third in ten years.

> "White Population, New Jersey Municipalities with 35,000 residents or more … Hackensack city Evesham twp. Atlantic City Kearny town Sayreville boro. … 26,730 20,651 18,614 34,821 29,544 … 24,585 33,033 13,466 31,556 32,576 … 21,273 32,700 11,707 26,993 31,428"
> NJSDC 2000 Census Publication: Population by Race and Hispanic or Latino Origin, New Jersey, Counties and Selected Municipalities: 1980, 1990 and 2000, New Jersey Department of Labor, Division of Labor Market and Demographic Research, New Jersey State Data Center, 2001-06 (official) <https://www.nj.gov/labor/labormarketinformation/assets/PDFs/census/2kpub/njsdcp2.pdf>

- Years: 1989 · Period: census day 1 April 1990 · Place: atlantic-city · Basis: inferred
- To build with: About three in ten residents are non-Hispanic white; the much larger white presence on the Boardwalk and casino floors in summer is visitors, not residents. (people.mix, map, story)
- Data: `{"white": 13466, "white_pct": 35.5, "white_non_hispanic": 11707, "white_non_hispanic_pct": 30.8, "white_1980": 18614, "white_non_hispanic_1980": 17648, "as_of": "1990-04-01", "place": "Atlantic City city"}`
- Note: The PDF prints each table as columns, five places at a time; Atlantic City is third in the block Hackensack city, Evesham twp., Atlantic City, Kearny town, Sayreville boro. The reading was cross-checked against the printed change columns (arithmetic matches). The 1990 census counts Hispanic people of any race within the White and Black columns, so these groups overlap with the Hispanic count in the record above. The White non-Hispanic 1990 value (11,707) comes from the Table 19 block of the same PDF.


**CEN-058** · prices/gasoline-1989 · number · high confidence · quote confirmed

The U.S. average price of a gallon of unleaded regular gasoline was $1.114 in June 1989, $1.092 in July and $1.057 in August: about a dollar and a dime. This is a national average, not an Atlantic City price.

> "Average Price: Gasoline, Unleaded Regular (Cost per Gallon/3.785 Liters) in U.S. City Average … 1989-06-01 1.114 1989-07-01 1.092 1989-08-01 1.057"
> Average Price: Gasoline, Unleaded Regular (Cost per Gallon/3.785 Liters) in U.S. City Average (APU000074714), U.S. Bureau of Labor Statistics, via Federal Reserve Bank of St. Louis (FRED), 2026-12 (official) <https://fred.stlouisfed.org/data/APU000074714>

- Years: 1989 · Period: June to August 1989 · Place: us · Basis: stated
- To build with: Price on a 1989 gas-station sign near the Expressway or bus lot: about $1.09 a gallon for regular unleaded (a local price could differ by a few cents). (economy, vehicles, signs)
- Data: `{"value": 1.092, "unit": "USD per gallon, U.S. city average, unleaded regular", "as_of": "1989-07", "place": "United States (city average)", "june_1989_usd": 1.114, "august_1989_usd": 1.057}`
- Note: Monthly national average from the Bureau of Labor Statistics, not seasonally adjusted. No Atlantic City or New Jersey price was found.


**CEN-033** · visitors/annual-1988 · number · medium confidence · quote confirmed

By 1988, with a dozen casinos open, Atlantic City's visitors had risen from 700,000 to 33 million a year in just ten years. Visitor counts here include day trippers by bus and car, which explains the very large figure for a town of 38,000.

> "By 1988, a dozen casinos had opened . . . and the number of visitors had skyrocketed, from 700,000 to 33 million in just 10 years."
> Almanac: Atlantic City gambling, CBS News Sunday Morning, 2013-05-26 (journalism) <https://www.cbsnews.com/news/almanac-atlantic-city-gambling>
> also: "Within a decade, Atlantic City was reborn as a popular gambling resort that attracted more than thirty-three million visitors each year." <https://www.ebsco.com/research-starters/sports-and-leisure/atlantic-city-new-jersey>

- Years: 1989 · Period: 1988 (ten years after the first casino) · Place: atlantic-city · Basis: inferred
- To build with: Use 33 million as the 1989 headline number (also what a 1989 sign or radio spot would boast); ten times the 1978 figure fits the sense of overload. (people.mix, economy, story)
- Data: `{"value": 33000000, "unit": "visitors per year", "as_of": "1988", "place": "Atlantic City", "baseline_1978": 700000}`
- Note: Two secondary sources agree on the 33 million figure; neither says how visitors were counted. Treat it as a headline claim, not a headcount.


**CEN-032** · visitors/bus-crowds · fact · low confidence · quote confirmed

Many casino visitors came by bus, often seniors, and were called 'bus people' or 'day trippers': they stayed one day, so casinos booked few hotel rooms from them, and they rarely shopped outside the casinos. One slot-department worker at Caesars remembered 200 buses a day, with crowded aisles, bag lunches left among the machines and fights over slots.

> "They were called “bus people,” “day trippers” and several other things, but the casinos were always crowded. … “We had 200 buses a day,” Mason said. “People could hardly walk the aisles."
> When thousands took the bus to Atlantic City, Shore Local Newsmagazine (by Bruce Klauber), 2024-08-29 (journalism) <https://shorelocalnews.com/?p=82020>

- Years: 1989 · Period: 1980 to the early 2000s, the bus-package era · Place: atlantic-city · Basis: inferred
- To build with: Line the bus terminals and casino entrances with older day-trippers carrying lunch bags; use the line 'bus people' as local slang. (people.mix, street, economy, talk)
- Data: `{"buses_per_day_recalled": 200, "place": "Caesars, Atlantic City"}`
- Note: One worker's memory ('200 buses a day') at one casino; not a count. The piece says the phenomenon lasted from about 1980 to the early 2000s.


**CEN-031** · visitors/bus-package-perks · fact · medium confidence · quote confirmed

Bus-trip packages sold to day visitors typically bundled a round-trip bus ticket with a $10 roll of quarters, coupons and vouchers for a buffet lunch, free matinee show tickets and other perks. Some riders came weekly; some came every day.

> "In addition to a round-trip bus ticket, packages often included a $10 roll of quarters, coupons and vouchers for buffet lunches, free matinee show tickets and other perks."
> When thousands took the bus to Atlantic City, Shore Local Newsmagazine (by Bruce Klauber), 2024-08-29 (journalism) <https://shorelocalnews.com/?p=82020>

- Years: 1989 · Period: 1980 to the early 2000s, the bus-package era · Place: atlantic-city · Basis: inferred
- To build with: Give bus-riders a coin roll and a coupon stub in their pockets; a roll of quarters is the 1989 casino 'free money' token. (people.mix, economy, shops, talk)
- Data: `{"roll_of_quarters_usd": 10, "includes": ["round-trip bus ticket", "buffet lunch voucher", "matinee show ticket"], "place": "Atlantic City casinos"}`
- Note: Recollection piece published 2024 covering the whole 1980-2000s era; 1989 is inside that span but the $10 amount is not dated to 1989 specifically.


**CEN-060** · wages/casino-high-earners-1990 · number · medium confidence · quote confirmed · sensitive

At the end of 1990 the casino industry had 43,399 full-time workers; 13,036 of them (30%) earned more than $25,000 a year. Women were 45% of all full-time staff but only 4,245 (33%) of the $25,000-plus earners, and minorities were 41% of staff but 2,913 (22%) of those earners.

> "By the end of the year, the industry employed 43,399 fulltime workers, of whom 19,679 were females and 17,736 were minorities. … Of the 13,036 casino employees earning in excess of $25,000 per year, 4,245 were females and 2,913 were minorities."
> 1990 Report, New Jersey Casino Control Commission (full text), New Jersey Casino Control Commission; scan on Internet Archive, 1990-12-31 (official) <https://archive.org/stream/micro_IA40706939_0151/micro_IA40706939_0151_djvu.txt>

- Years: 1989 · Period: 31 December 1990 (the 1989 report has no pay-level count) · Place: atlantic-city · Basis: inferred
- To build with: Pay talk in a 1989 casino: only about three workers in ten took home over $25,000 a year, and those better-paid jobs went disproportionately to men and to non-minority staff. (people.work, people.mix, economy, story)
- Data: `{"value": 13036, "unit": "full-time casino employees earning over $25,000 a year", "as_of": "1990-12-31", "place": "Atlantic City casino industry (12 casino hotels)", "full_time_employees": 43399, "women_total": 19679, "minorities_total": 17736, "women_over_25000": 4245, "minorities_over_25000": 2913}`
- Note: These are 1990 year-end figures from the commission's 1990 report (12 casino hotels after the Taj Mahal opened in April 1990); the 1989 report (CEN-026) gives 39,603 full-time workers but no pay breakdown, so 1990 stands in for 1989. Percentages computed from the counts. The report also says 8,463 of the industry's employees were officials and managers.
- See also: CEN-026


**CEN-057** · wages/federal-minimum-wage-1989 · number · high confidence · quote confirmed

The federal minimum wage was $3.35 an hour from 1 January 1981 until it rose to $3.80 on 1 April 1990, so it stood at $3.35 throughout summer 1989.

> "Jan 1, 1981 $3.35 for all covered, nonexempt workers … Apr 1, 1990 4 $3.80 for all covered, nonexempt workers"
> History of Federal Minimum Wage Rates Under the Fair Labor Standards Act, 1938 - 2009, U.S. Department of Labor, Wage and Hour Division, 2009 (chart covers 1938-2009) (official) <https://www.dol.gov/agencies/whd/minimum-wage/history/chart>

- Years: 1989 · Period: 1 January 1981 to 31 March 1990 (so all of summer 1989) · Place: us · Basis: stated
- To build with: Wage floor for 1989 job ads, pay envelopes and grumbling: $3.35 an hour federal minimum, with a raise to $3.80 coming in April 1990. (economy, people.work, signs)
- Data: `{"value": 3.35, "unit": "USD per hour", "as_of": "summer 1989", "place": "United States (federal minimum wage)", "next_rate_usd": 3.8, "next_rate_effective": "1990-04-01"}`
- Note: Federal floor only: New Jersey's own 1989 minimum wage and the cash wage for tipped workers were not checked. The chart's '4' before $3.80 is a footnote marker.


## Now (2025 to 2026) (20)


**CEN-053** · city/budget-2026 · fact · high confidence · quote confirmed

Atlantic City's total 2026 municipal budget is $283,840,902 (grants included). The state, as a condition of transitional aid, required a two percent tax increase, and the mayor said this ended the city's streak of six straight tax decreases.

> "Atlantic City’s total 2026 budget is $283,840,902.00 (grants included). … As part of transitional aid requirements, the state has mandated that all municipalities receiving such aid, which includes Atlantic City, implement a two percent tax increase. … While I’m disappointed our streak of six straight tax decreases under my watch has come to an end"
> City of Atlantic City Outlines 2026 Budget (news release), City of Atlantic City, NJ, 2026-05-06 (official) <https://www.acnj.gov/News/View/2534/city-of-atlantic-city-outlines-2026-budget>

- Years: now · Period: 2026 municipal budget year · Place: atlantic-city · Basis: stated
- To build with: Town-hall and street talk for the present: the city is under state fiscal supervision (transitional aid), property taxes are going up 2% against the mayor's wishes, and city pay floors are rising. (economy, story, talk)
- Data: `{"value": 283840902, "unit": "USD, total 2026 municipal budget including grants", "as_of": "2026", "place": "Atlantic City", "state_required_tax_increase_pct": 2, "previous_straight_tax_decreases": 6}`
- Note: Posted 6 May 2026 by the city. The release says the administration had proposed a 2.3-cent tax decrease, which the state rejected. It also says that from 1 July 2026 the minimum salary for city employees rises from $31,200 to $35,000 and that employees get a one-time $3,500 stipend instead of annual raises (police officers $5,000), a one-year arrangement because uncertainty remains over PILOT (payment in lieu of taxes) legislation. The release gives no tax rate per $100, so the rate itself was not found. The city's April 2025 release put the 2025 budget at $258,183,302.40 (without grants) with a 3.4-cent decrease.


**CEN-051** · employment/casino-jobs-wages-2025 · number · high confidence · quote confirmed

In 2025 Atlantic City's casino hotels directly employed more than 22,000 people; over 97% of them live in New Jersey and nearly 73% of the jobs are full-time. Salaries and wages paid by the casino hotels reached $753 million.

> "More than 22,000 people are directly employed. Over 97% reside in New Jersey and nearly 73% of jobs are fulltime. Total salaries and wages paid by the casino hotels reached $753 million."
> 2025 Annual Report, New Jersey Casino Control Commission, New Jersey Casino Control Commission, 2026 (data as of 2026-04-08) (official) <https://nj.gov/casinos/about/reports/pdf/2025_ccc_annual_report.pdf>
> also: "They employed more than 22,000 individuals, two-thirds of whom are residents of Atlantic County." <https://stockton.edu/light/documents/2025-impact-report.pdf>

- Years: now · Period: calendar year 2025 · Place: atlantic-city · Basis: stated
- To build with: Casino work today: a bit over 22,000 people on payroll, mostly full-time, about two in three living in Atlantic County; use for staff counts, shift change crowds and wage talk. (people.work, economy, story)
- Data: `{"value": 22000, "unit": "people directly employed (more than)", "as_of": "calendar 2025", "place": "Atlantic City casino hotels", "nj_resident_share_pct": 97, "full_time_share_pct": 73, "salaries_and_wages_usd": 753000000}`
- Note: Full-time employment in 1989 was 39,603 (CEN-026), so today's full-time headcount, about 16,000 by the 73% share (computed), is well under half of that. Dividing wages by 22,000 gives roughly $34,000 per job, but that blends part-time and full-time work and is not a pay rate. Totals exclude employees of leased outlets and technical providers. 'Two-thirds ... residents of Atlantic County' is from the Stockton report.
- See also: CEN-026


**CEN-049** · gaming/floor-counts-2025 · number · high confidence · quote confirmed

Atlantic City's casino hotels operated 15,112 slot machines and 1,036 table games on 1,025,768 square feet of gaming space in 2025, with 247 food and beverage outlets and 96 retail outlets. For comparison, the casinos ran 18,202 slot machines at the end of 1989.

> "FACILITY STATISTICS … FOR THE YEAR ENDED DECEMBER 31, 2025 … TOTAL TABLE GAMES1 1,036 … SLOT MACHINES1 15,112 … TOTAL GAMING SPACE (SQ. FT.)2 1,025,768 … FOOD & BEVERAGE OUTLETS4 247 … RETAIL SPACE OUTLETS4 96"
> 2025 Annual Report, New Jersey Casino Control Commission, New Jersey Casino Control Commission, 2026 (data as of 2026-04-08) (official) <https://nj.gov/casinos/about/reports/pdf/2025_ccc_annual_report.pdf>

- Years: now · Period: year ended 31 December 2025 · Place: atlantic-city · Basis: stated
- To build with: Fill the modern casino floors at roughly 1,700 slot machines per casino (15,112 across nine houses) and about 115 table games each, with plenty of restaurants (247) and shops (96) across the casino hotels. (buildings, shops, economy)
- Data: `{"value": 15112, "unit": "slot machines", "as_of": "year ended 2025-12-31", "place": "Atlantic City casino hotels", "table_games": 1036, "gaming_space_sq_ft": 1025768, "food_and_beverage_outlets": 247, "retail_outlets": 96}`
- Note: Footnote digits (1, 2, 4) are printed on the labels in the source and are part of the quoted text. Per-casino averages are computed from nine casinos. Slot win per machine works out to about $141,000 for the year ($2.13 billion / 15,112), against $86,650 in 1989 (CEN-024).
- See also: CEN-024


**CEN-048** · gaming/revenue-2025 · number · high confidence · quote confirmed

Atlantic City's casinos reported $6.47 billion in total gaming revenue for 2025, the highest of any year: slots $2.13 billion, table games $0.76 billion, internet gaming $2.91 billion and sports wagering $0.67 billion. Online play is now the largest part (about 45%); in-person casino win (slots plus tables) was $2.89 billion.

> "SLOT WIN $2,131,627,118 … TABLE GAME WIN $762,514,677 … CASINO WIN $2,894,141,795 … INTERNET GAMING WIN $2,911,241,318 … SPORTS WAGERING REVENUE1 $666,093,870 … TOTAL GAMING REVENUE $6,471,476,983 … Atlantic City’s Total Gaming Revenue was nearly $6.5 billion, the highest compared to any other year in its history."
> 2025 Annual Report, New Jersey Casino Control Commission, New Jersey Casino Control Commission, 2026 (data as of 2026-04-08) (official) <https://nj.gov/casinos/about/reports/pdf/2025_ccc_annual_report.pdf>

- Years: now · Period: calendar year 2025 · Place: atlantic-city · Basis: stated
- To build with: Use for news tickers and casino boasts: a record $6.5 billion a year, but only about $2.9 billion of it comes from people standing at slots and tables; most growth is internet and sports betting. (economy, story, signs)
- Data: `{"value": 6471476983, "unit": "USD, total gaming revenue", "as_of": "calendar 2025", "place": "Atlantic City casinos", "slot_win": 2131627118, "table_game_win": 762514677, "casino_win_in_person": 2894141795, "internet_gaming_win": 2911241318, "sports_wagering_revenue": 666093870}`
- Note: The commission counts 'win' in dollars; the state regulator's 'net revenue' for the same year is a different measure ($3.29 billion, see the DGE figure). UNLV's compilation shows a higher 2025 total (about $6.94 billion, with sports at 16.4% of it), which looks like it counts statewide sports wagering (over $1.1 billion) instead of the Atlantic City casinos' $666 million; that reading is an inference. In-person casino win of $2.89 billion in 2025 is about the same number of dollars as 1989's $2.81 billion (CEN-023), not adjusted for inflation.
- See also: CEN-023


**CEN-050** · hotels/rooms-and-rates-2025 · number · high confidence · quote confirmed

Atlantic City's nine casino hotels had 15,424 rooms at the end of 2025 and averaged $175 per occupied room over the year. The highest average rate is Ocean Casino's $276 (1,860 rooms) and the lowest Golden Nugget's $113 (717 rooms); Borgata is the largest hotel, with 2,727 rooms at $178.

> "HOTEL ROOM STATISTICS FOR THE YEAR ENDED DECEMBER 31, 2025 … Borgata 2,727 995,355 $178 … Golden Nugget 717 261,705 $113 … Ocean Casino 1,860 678,900 $276 … ATLANTIC CITY TOTALS 15,424 5,505,145 $175"
> 2025 Annual Report, New Jersey Casino Control Commission, New Jersey Casino Control Commission, 2026 (data as of 2026-04-08) (official) <https://nj.gov/casinos/about/reports/pdf/2025_ccc_annual_report.pdf>
> also: "Atlantic City’s nine casinos gave back to the community in a variety of ways" <https://stockton.edu/light/documents/2025-impact-report.pdf>

- Years: now · Period: year ended 31 December 2025 · Place: atlantic-city · Basis: stated
- To build with: Give each casino tower a believable room count and price board (Ocean Casino about $276 a night at the top, Golden Nugget about $113 at the bottom, $175 citywide); there are nine casino hotels with about 15,400 rooms between them. (buildings, economy, signs, shops)
- Data: `{"value": 15424, "unit": "hotel rooms at year end", "as_of": "2025-12-31", "place": "Atlantic City casino hotels", "available_room_nights": 5505145, "average_rate_per_occupied_room_usd": 175, "highest_rate": {"casino": "Ocean Casino", "rooms": 1860, "rate_usd": 276}, "lowest_rate": {"casino": "Golden Nugget", "rooms": 717, "rate_usd": 113}, "largest_hotel": {"casino": "Borgata", "rooms": 2727, "rate_usd": 178}}`
- Note: The three columns in the source are rooms at year end, available room-nights and average rate per occupied room. The other six hotels' rows are in the companion record. The state regulator's year-end release puts 2025 hotel occupancy at 71.2% (3,921,838 occupied room-nights of 5,505,145 available, from the commission's companion table). Rates are annual averages, not seasonal peaks. The 'nine casinos' count is from the Stockton report.
- See also: CEN-062


**CEN-062** · hotels/rooms-and-rates-by-casino-2025 · number · high confidence · quote confirmed

Six more Atlantic City casino hotels, with rooms at year end 2025 and average rate per occupied room: Harrah's AC 2,584 rooms at $143; Tropicana AC 2,364 at $152; Hard Rock 1,973 at $170; Caesars AC 1,136 at $180; Bally's AC 1,121 at $144; Resorts 942 at $131. With Borgata, Golden Nugget and Ocean Casino they make up the nine casino hotels.

> "HOTEL ROOM STATISTICS FOR THE YEAR ENDED DECEMBER 31, 2025 … Bally’s AC 1,121 409,165 $144 … Caesars AC 1,136 412,954 $180 … Hard Rock 1,973 715,702 $170 Harrah’s AC 2,584 942,542 $143 … Resorts 942 343,920 $131 Tropicana AC 2,364 744,902 $152"
> 2025 Annual Report, New Jersey Casino Control Commission, New Jersey Casino Control Commission, 2026 (data as of 2026-04-08) (official) <https://nj.gov/casinos/about/reports/pdf/2025_ccc_annual_report.pdf>

- Years: now · Period: year ended 31 December 2025 · Place: atlantic-city · Basis: stated
- To build with: Room counts and rate boards for the other casino towers: Harrah's and Tropicana are the big ones (about 2,400 to 2,600 rooms), Resorts the smallest of these six (942 rooms at $131), Caesars the priciest of these six ($180). (buildings, economy, signs, shops)
- Data: `{"value": 15424, "unit": "hotel rooms in all nine casino hotels at year end (city total)", "as_of": "2025-12-31", "place": "Atlantic City casino hotels", "by_casino": {"Harrah's AC": {"rooms": 2584, "rate_usd": 143}, "Tropicana AC": {"rooms": 2364, "rate_usd": 152}, "Hard Rock": {"rooms": 1973, "rate_usd": 170}, "Caesars AC": {"rooms": 1136, "rate_usd": 180}, "Bally's AC": {"rooms": 1121, "rate_usd": 144}, "Resorts": {"rooms": 942, "rate_usd": 131}}}`
- Note: Companion to the record that gives the totals, Borgata, Golden Nugget and Ocean Casino. Source columns are rooms at year end, available room-nights and average rate per occupied room; the six rows are listed here in size order for readability, while the source lists casinos alphabetically. Rates are annual averages.
- See also: CEN-050


**CEN-047** · households/no-vehicle-acs-2024 · number · medium confidence · quote confirmed

In 2020-2024 about 6,390 of Atlantic City's 16,567 occupied homes (38.6%) had no car, truck or van available: 761 owner-occupied homes and 5,629 renter-occupied homes, which is nearly half of all rented homes.

> "B25044001.name: Total: … estimate.B25044001: 16567.0 … B25044003.name: No vehicle available … estimate.B25044003: 761.0 … B25044009.name: Renter occupied: … estimate.B25044009: 11545.0 … B25044010.name: No vehicle available … estimate.B25044010: 5629.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B25044 (tenure by vehicles available), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B25044>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Plan for plenty of pedestrians, bicycle riders and jitney or bus passengers on residential streets: about four in ten households own no vehicle. (vehicles, street, people.mix)
- Data: `{"value": 6390, "unit": "occupied homes with no vehicle", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "occupied_homes": 16567, "owner_no_vehicle": 761, "renter_no_vehicle": 5629, "renter_homes": 11545, "share_pct": 38.6}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. The 6,390 total is the sum of the owner and renter 'no vehicle available' counts; the 38.6% share is computed from it.


**CEN-063** · housing/households-vacancy-2020-census · number · medium confidence · quote confirmed

The 2020 census counted 15,859 households in Atlantic City and 20,419 housing units, of which 22.3% were vacant (homeowner vacancy rate 4.3%, rental vacancy rate 9.2%). About 40.2% of households were one person living alone.

> "There were 15,859 households in Atlantic City … About 40.2% of all households were made up of individuals … There were 20,419 housing units, of which 22.3% were vacant. The homeowner vacancy rate was 4.3% and the rental vacancy rate was 9.2%."
> Atlantic City, New Jersey (Wikipedia article, 2020 census section), Wikipedia (figures reproduced from the U.S. Census Bureau), accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Atlantic_City,_New_Jersey>

- Years: now · Period: census day 1 April 2020 · Place: atlantic-city · Basis: stated
- To build with: More than one housing unit in five was vacant at the 2020 census: show shuttered or empty buildings and 'for sale' and 'for rent' signs among occupied ones, and populate homes with single residents as often as families (four households in ten are one person). (buildings, people.mix, street, signs)
- Data: `{"value": 20419, "unit": "housing units", "as_of": "2020-04-01", "place": "Atlantic City city", "households": 15859, "vacant_share_pct": 22.3, "homeowner_vacancy_rate_pct": 4.3, "rental_vacancy_rate_pct": 9.2, "one_person_households_share_pct": 40.2}`
- Note: Wikipedia's demographics section reproduces the Census Bureau's 2020 figures; not cross-checked against census.gov (blocked in this kit). The Census counts seasonal and second homes as vacant, so part of the 22.3% is not abandoned property (that definition is general Census practice, not in the quoted page). The 2020-2024 American Community Survey shows a lower share, 16.9% (3,360 of 19,927 units; table B25002 via Census Reporter).
- See also: CEN-045


**CEN-046** · housing/rent-acs-2024 · number · medium confidence · quote confirmed

Median gross rent in Atlantic City was $1,136 a month in 2020-2024 (margin of error about $36).

> "B25064001.name: Median gross rent … estimate.B25064001: 1136.0 … error.B25064001: 36.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B25064 (median gross rent), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B25064>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Use about $1,136 a month as the going rent for an ordinary apartment on 'for rent' signs and in complaints; the city's median household income is $41,028 a year. (economy, buildings, talk, signs)
- Data: `{"value": 1136, "unit": "USD per month", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "margin_of_error": 36}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Census 'gross rent' is contract rent plus typical utilities and fuel; it is the median across rented homes, not an asking rent.


**CEN-045** · housing/tenure-acs-2024 · number · medium confidence · quote confirmed

Of Atlantic City's 16,567 occupied homes in 2020-2024, 11,545 (69.7%) are rented and 5,022 (30.3%) are owner-occupied.

> "B25003001.name: Total: … estimate.B25003001: 16567.0 … B25003002.name: Owner occupied … estimate.B25003002: 5022.0 … B25003003.name: Renter occupied … estimate.B25003003: 11545.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B25003 (tenure), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B25003>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Treat about seven in ten homes as rentals when placing residential blocks, 'for rent' signs and landlord or tenant talk; owner-occupied homes are the minority. (buildings, street, people.mix)
- Data: `{"value": 11545, "unit": "renter-occupied homes", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "occupied_homes": 16567, "owner_occupied": 5022, "renter_share_pct": 69.7}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Counts occupied homes only; vacant units are separate (3,360 of 19,927 units are vacant in the same survey, table B25002).


**CEN-043** · income/median-household-acs-2024 · number · medium confidence · quote confirmed

Atlantic City's median household income was $41,028 a year over 2020-2024 (in 2024 dollars), with a margin of error of about $3,100.

> "B19013001.name: Median household income in the past 12 months (in 2024 inflation-adjusted dollars) … estimate.B19013001: 41028.0 … error.B19013001: 3092.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B19013 (median household income), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B19013>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate, dollars of 2024) · Place: atlantic-city · Basis: stated
- To build with: Treat the typical resident household as living on about $41,000 a year; many locals work casino and service jobs and cannot pay the $175 average casino-hotel room rate. (economy, people.mix, story)
- Data: `{"value": 41028, "unit": "USD per year, 2024 inflation-adjusted dollars", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "margin_of_error": 3092}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Median is for households in the city, not casino patrons. Not comparable to the 1989 county figure (see the 1989 income record) without adjusting for inflation.


**CEN-041** · language/home-language-acs-2024 · number · medium confidence · quote confirmed

Of Atlantic City's 35,844 residents aged 5 and over, 19,517 (54%) speak only English at home and 10,047 (28%) speak Spanish; 5,440 of those Spanish speakers say they speak English less than 'very well'. Smaller groups: 2,878 speak other Indo-European languages (8%), 995 Vietnamese (2.8%) and 728 Chinese (2%).

> "C16001001.name: Total: … estimate.C16001001: 35844.0 … C16001002.name: Speak only English … estimate.C16001002: 19517.0 … C16001003.name: Spanish: … estimate.C16001003: 10047.0 … C16001005.name: Speak English less than "very well" … estimate.C16001005: 5440.0 … C16001015.name: Other Indo-European languages: … estimate.C16001015: 2878.0 … C16001024.name: Vietnamese: … estimate.C16001024: 995.0"
> American Community Survey 2024 5-year estimates (2020-2024), table C16001 (language spoken at home for the population 5 years and over), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=C16001>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Make about half of overheard talk English-only and roughly a quarter to a third Spanish; put bilingual (English/Spanish) signs and menus in service shops, with Vietnamese, Chinese and South Asian languages at smaller shares. (talk, signs, shops, people.mix)
- Data: `{"value": 35844, "unit": "residents aged 5 and over", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "english_only": 19517, "spanish": 10047, "spanish_english_less_than_very_well": 5440, "other_indo_european": 2878, "vietnamese": 995, "chinese": 728}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Percentages computed from the counts. 'Other Indo-European' is a broad Census group that probably includes South Asian languages such as Bengali, Hindi, Gujarati and Urdu (the condensed table folds many languages into it); the table does not break it out, so reading it as largely Bengali is an inference from the 1,776 Bangladesh-born residents in the birthplace record. Chinese line is 'Chinese (incl. Mandarin, Cantonese)'.


**CEN-039** · population/2020-census · number · medium confidence · quote confirmed

The 2020 census counted 38,497 people in Atlantic City, 1,061 (about 2.7%) fewer than in 2010 (39,558). The median resident was 37.9 years old; 23.5% of residents were under 18 and 15.8% were 65 or older. The permanent population is about 38,500 people.

> "As of the 2020 census, Atlantic City had a population of 38,497. The median age was 37.9 years. 23.5% of residents were under the age of 18 and 15.8% of residents were 65 years of age or older. … a decline of 1,061 (c. 2.7%) from the 2010 census count of 39,558"
> Atlantic City, New Jersey (Wikipedia article, 2020 census section), Wikipedia (figures reproduced from the U.S. Census Bureau), accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Atlantic_City,_New_Jersey>

- Years: now · Period: census day 1 April 2020 · Place: atlantic-city · Basis: stated
- To build with: Size the resident cast at about 38,500 with a median age near 38: roughly one in four a child and one in six a senior, so streets away from the casinos should show kids and elders, not only workers and tourists. (people.mix, story, map)
- Data: `{"value": 38497, "unit": "people", "as_of": "2020-04-01", "place": "Atlantic City city", "population_2010": 39558, "change_2010_2020": -1061, "median_age_years": 37.9, "under_18_pct": 23.5, "age_65_plus_pct": 15.8}`
- Note: Wikipedia's demographics section reproduces the Census Bureau's 2020 figures; it was not cross-checked against census.gov (blocked in this kit). Earlier project notes cite 38,489 for 2020; the page prints 38,497 (also in its infobox), which is used here. The same page lists a 2023 Census Bureau estimate of 38,464.


**CEN-042** · population/birthplaces-acs-2024 · number · medium confidence · quote confirmed · sensitive

About 11,114 Atlantic City residents (28.8% of 38,632) were born outside the United States. Latin America accounts for 5,455 (Mexico 1,922, Dominican Republic 1,517) and Asia for 4,725 (Bangladesh 1,776, Vietnam 722). Bangladesh-born residents (1,776) are nearly as many as those born in Mexico (1,922).

> "B05006001.name: Total: … estimate.B05006001: 11114.0 … B05006139.name: Latin America: … estimate.B05006139: 5455.0 … B05006160.name: Mexico … estimate.B05006160: 1922.0 … B05006145.name: Dominican Republic … estimate.B05006145: 1517.0 … B05006047.name: Asia: … estimate.B05006047: 4725.0 … B05006058.name: Bangladesh … estimate.B05006058: 1776.0 … B05006077.name: Vietnam … estimate.B05006077: 722.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B05006 (place of birth for the foreign-born population), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B05006>
> also: "B05002013.name: Foreign-born: … estimate.B05002013: 11114.0 … estimate.B05002001: 38632.0" <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B05002>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Roughly three in ten residents were born abroad, mostly in Mexico, the Dominican Republic, Bangladesh and Vietnam; use those origins for shop names, food, languages and background characters. (people.mix, talk, shops, signs)
- Data: `{"value": 11114, "unit": "foreign-born residents", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "share_of_population_pct": 28.8, "latin_america": 5455, "asia": 4725, "mexico": 1922, "bangladesh": 1776, "dominican_republic": 1517, "vietnam": 722}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Margins of error: Mexico +/-522, Bangladesh +/-435, Dominican Republic +/-547. The same table also lists Honduras 569, Colombia 513, Pakistan 503, China 404, India 299, Africa 508 and Europe 411. The second source line (table B05002) supplies the 38,632 total used for the 28.8% share.


**CEN-040** · population/race-ethnicity-acs-2024 · number · medium confidence · quote confirmed · sensitive

In the 2020-2024 American Community Survey Atlantic City's estimated 38,632 residents were 31.9% Hispanic or Latino (12,331), 29.4% non-Hispanic Black (11,341), 17.6% non-Hispanic White (6,796) and 15.4% non-Hispanic Asian (5,964); everyone else is about 5.7%. No group is a majority. Hispanic and Black counts are within each other's margin of error.

> "B03002001.name: Total: … estimate.B03002001: 38632.0 … B03002012.name: Hispanic or Latino: … estimate.B03002012: 12331.0 … B03002004.name: Black or African American alone … estimate.B03002004: 11341.0 … B03002003.name: White alone … estimate.B03002003: 6796.0 … B03002006.name: Asian alone … estimate.B03002006: 5964.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B03002 (Hispanic or Latino origin by race), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B03002>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Draw and cast residents as roughly three in ten Hispanic, three in ten Black, under two in ten White and about one in seven Asian; let shop signs, menus and street talk reflect that mix. (people.mix, talk, shops, signs)
- Data: `{"value": 38632, "unit": "people", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "hispanic_latino": 12331, "non_hispanic_black": 11341, "non_hispanic_white": 6796, "non_hispanic_asian": 5964, "margin_of_error": {"hispanic_latino": 1047, "non_hispanic_black": 895, "non_hispanic_white": 707, "non_hispanic_asian": 765}}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. The black and white lines are the 'alone' categories of people who are not Hispanic; Hispanic residents may be of any race. Percentages computed from the counts. In 1990 the city was 51.3% Black and 30.8% non-Hispanic White; see the 1990 records.
- See also: CEN-035, CEN-036, CEN-037, CEN-038


**CEN-044** · poverty/rate-acs-2024 · number · medium confidence · quote confirmed · sensitive

Of the 37,610 Atlantic City residents for whom poverty status was determined, 12,143 (32.3%) had incomes below the federal poverty level in 2020-2024; the margin of error is about 1,400 people (nearly 4 percentage points).

> "B17001001.name: Total: … estimate.B17001001: 37610.0 … B17001002.name: Income in the past 12 months below poverty level: … estimate.B17001002: 12143.0 … error.B17001002: 1415.0"
> American Community Survey 2024 5-year estimates (2020-2024), table B17001 (poverty status in the past 12 months by sex by age), Atlantic City city, NJ, U.S. Census Bureau data, served by the Census Reporter API, 2020-2024 (ACS 2024 5-year release) (reference) <https://api.censusreporter.org/1.0/data/show/latest?geo_ids=16000US3402080&table_ids=B17001>

- Years: now · Period: 2020 to 2024 (ACS 5-year estimate) · Place: atlantic-city · Basis: stated
- To build with: Show the contrast: casino towers beside neighbourhoods where about one resident in three is poor; write dialogue and street scenes in which locals count every dollar and walk or take the bus. (people.mix, story, shops, buildings)
- Data: `{"value": 12143, "unit": "people below the poverty level", "as_of": "ACS 2020-2024", "place": "Atlantic City city", "universe": 37610, "share_pct": 32.3, "margin_of_error": 1415}`
- Note: Census Reporter relays the Census Bureau's American Community Survey 2024 5-year tables (survey years 2020 to 2024) unchanged; the page is flattened JSON, where lines named estimate.<cell> are the counts and error.<cell> the table's margin of error. Share computed from the counts. Poverty is measured for people in households and some group quarters; it does not include residents of institutions.


**CEN-055** · prices/jitney-fare-2024 · number · medium confidence · quote confirmed

From 12 August 2024 the Atlantic City jitney's cash fare rose 50 cents to $3.00; frequent-rider tickets cost $2.25 each ($22.50 for ten), and seniors over 62 pay 75 cents with advance tickets. The jitney buses run 24 hours a day.

> "the jitney cash fare will increase 50 cents from $2.50 to $3.00 … Frequent rider tickets will jump a quarter from $2.00 to $2.25 … A sheet of 10 tickets will cost $22.50 … a jitney ride for senior citizens over age 62 will remain at 75 cents for each fare … Jitney buses run 24/7."
> Atlantic City jitney fares are going up in August, New Jersey 101.5 (Jen Ursillo), 2024-07-31 (journalism) <https://nj1015.com/atlantic-city-jitney-fare-increases/>

- Years: now · Period: from Monday 12 August 2024 (latest fare found) · Place: atlantic-city · Basis: stated
- To build with: Fare for the jitney in the present: $3.00 cash, $2.25 by ticket, 75 cents for seniors; sign the stops and the driver's farebox accordingly; the buses run around the clock. (vehicles, street, economy, signs)
- Data: `{"value": 3.0, "unit": "USD cash fare per ride", "as_of": "2024-08-12", "place": "Atlantic City jitney", "previous_cash_fare_usd": 2.5, "frequent_rider_ticket_usd": 2.25, "ten_ticket_sheet_usd": 22.5, "senior_over_62_fare_usd": 0.75}`
- Note: No later fare change was checked. The same article says the jitney began in 1915 as a car service at a nickel a ride (the 1920 fare was ten cents, CEN-010).
- See also: CEN-010


**CEN-056** · prices/steel-pier-tickets · number · medium confidence · quote confirmed

On Steel Pier a single ride ticket costs $2.08 ($2.00 if paid in cash) and a book of 50 tickets $93.75. Rides take several tickets each (Balloon Wheel 4, Crazy Crab 8). All prices include 12.625% New Jersey sales tax and the Atlantic City luxury tax.

> "Single Ticket – $2.08 Regular Price Cash Price: $2.00 … Book of 50 Tickets $93.75 … *All prices include 12.625% NJ Sales & AC Luxury Tax … Balloon Wheel Less than 36″ needs to ride with an adult 36″ to ride unaccompanied 4 Tickets … Crazy Crab 48″ to ride with an adult 54″ to ride unaccompanied 8 Tickets"
> Tickets & Rides - Steel Pier AC, Steel Pier, Atlantic City (the pier's own website), 2026-12 (page as retrieved) (official) <https://steelpier.com/tickets-rides/>

- Years: now · Period: as posted December 2026 (specials listed from 22 June 2027) · Place: atlantic-city · Basis: stated
- To build with: Ticket-booth price board for a present-day pier: $2.08 a ticket ($2.00 cash), rides cost 4 to 8 tickets, and the sign says tax is included (12.625%); ride signs also carry height limits in inches. (piers, signs, shops, economy)
- Data: `{"value": 2.08, "unit": "USD per ride ticket (regular price)", "as_of": "2026-12", "place": "Steel Pier, Atlantic City", "cash_price_usd": 2.0, "book_of_50_usd": 93.75, "tax_included_pct": 12.625, "balloon_wheel_tickets": 4, "crazy_crab_tickets": 8}`
- Note: The pier's own page; the 'special days' it lists start 22 June 2027, so these are the posted prices going into the 2027 season. It also lists a cash price of $90.00 for the 50-ticket book and a 100-ticket book at $114.58 ($110.00 cash). It lists 20-plus rides (a 'Diving Horse' ride costs 6 tickets). The page says tickets and wristbands are not valid for The Wheel, Sling Shot or Helicopter rides.


**CEN-052** · visitors/annual-2025 · number · medium confidence · quote confirmed

Stockton University's 2025 impact report estimates that Atlantic City welcomed about 17.6 million visitors in 2025, 2.6% fewer than in 2024. It uses vehicle counts at the Atlantic City Expressway's Pleasantville Toll Plaza as the measure and says the count also moves with employment and with drivers avoiding toll increases.

> "Using vehicle counts at the Pleasantville Toll Plaza of the Atlantic City Expressway as a proxy for visitation to the resort, Atlantic City welcomed approximately 17.6 million people in 2025. Despite being a 2.6% decrease compared to 2024, 2025 was generally on par with recent years post-pandemic."
> 2025 Impact: Atlantic City Casino Industry, Lloyd D. Levenson Institute of Gaming, Hospitality and Tourism (LIGHT), School of Business, Stockton University, 2026 (scholarly) <https://stockton.edu/light/documents/2025-impact-report.pdf>

- Years: now · Period: calendar year 2025 · Place: atlantic-city · Basis: stated
- To build with: Set today's crowd scale at about 17.6 million visits a year, roughly half the '33 million' quoted for 1988 (a different method); the measure is cars through the Expressway toll plaza. (economy, story, street, vehicles)
- Data: `{"value": 17600000, "unit": "visitors (estimated from toll-plaza vehicle counts)", "as_of": "calendar 2025", "place": "Atlantic City", "change_vs_2024_pct": -2.6}`
- Note: This is a proxy (cars at one toll plaza), not a head count, and it differs in method from the 33 million figure quoted for 1988 (CEN-033), so the two should be compared only loosely. The report says the vehicle count is influenced not only by visitation but also by employment levels and the shift of some traffic to alternate routes because of toll price increases.
- See also: CEN-033


**CEN-054** · wages/minimum-wage-nj-2026 · number · high confidence · quote confirmed

New Jersey's statewide minimum wage for most employees is $15.92 an hour from 1 January 2026 (up $0.43). The minimum cash wage for tipped workers rises to $6.05 an hour from $5.62, with the maximum tip credit remaining $9.87.

> "New Jersey’s statewide minimum wage will increase by $0.43 to $15.92 per hour for most employees, effective January 1, 2026. … The minimum cash wage rate for tipped workers will rise to $6.05 an hour from $5.62, with the maximum tip credit employers are able to claim remaining at $9.87."
> New Jersey's Minimum Wage to Increase to $15.92/Hour for Most Employees on Jan. 1 (press release), New Jersey Department of Labor and Workforce Development, 2025-10-01 (official) <https://www.nj.gov/labor/lwdhome/press/2025/20251001_Minimum_Wage.shtml>

- Years: now · Period: from 1 January 2026 · Place: mid-atlantic · Basis: stated
- To build with: Wage anchor for service jobs in 2026: about $15.92 an hour, and only $6.05 an hour in cash for tipped staff, so servers and bartenders depend on tips. (economy, people.work, shops, talk)
- Data: `{"value": 15.92, "unit": "USD per hour", "as_of": "2026-01-01", "place": "New Jersey (applies in Atlantic City)", "increase_usd": 0.43, "tipped_cash_wage_usd": 6.05, "tipped_cash_wage_previous_usd": 5.62, "max_tip_credit_usd": 9.87}`
- Note: This is a statewide law, so geo is recorded as the broader region; it applies in Atlantic City. Seasonal and small employers have a lower rate ($15.23 on 1 January 2026) under the same release.
