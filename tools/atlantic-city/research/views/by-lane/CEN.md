# Census, economy and prices (CEN)

22 records. Each shows the exact words it rests on. See ../../SCHEMA.md for the fields.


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


## 1929, late October (17)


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
