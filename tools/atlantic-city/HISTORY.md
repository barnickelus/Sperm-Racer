# Atlantic City, 1927 and today: what the game draws on

These notes say what the game draws from history and where it takes liberties. A research pass gathered them from the
sources listed below. They have not been checked again by hand. Where the sources disagree, or where nothing was found,
the note says **uncertain**. Anything the game makes up is called invented.

## Sources

| Key | Source |
|---|---|
| C30 | 1930 Census, vol. I, New Jersey, table 4, p. 714: https://www2.census.gov/library/publications/decennial/1930/population-volume-1/03815512v1ch07.pdf |
| WPA | *New Jersey: A Guide to Its Present and Past* (1939): https://archive.org/details/newjerseyguideto00federich |
| LHF | Lighthouse Friends, Absecon: https://lighthousefriends.com/light.asp?ID=379 |
| ALH | Absecon Lighthouse: https://abseconlighthouse.org/about/ |
| LNR | Lucy the Elephant, National Register nomination with the HABS drawings: https://npgallery.nps.gov/GetAsset/1abd9673-d3a5-456b-a91d-cbf6a507488d |
| LUCY4/5 | Lucy the Elephant, history chapters 4 and 5: https://lucytheelephant.org/history/chapter-4-the-turkish-pavilion/ and https://lucytheelephant.org/history/chapter-5-tourist-camp/ |
| HABS-B | Blenheim Hotel, HABS NJ-864: https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf |
| NPS | National Park Service, resorts and recreation, chapter 4: https://npshistory.com/publications/new-jersey/resorts-recreation/chap4.htm |
| MB | Wikipedia, Marlborough-Blenheim Hotel (its demolition; looked up again by a web search, not read in full): https://en.wikipedia.org/wiki/Marlborough-Blenheim_Hotel |
| OSM | OpenStreetMap: the shapes of the land, the streets, the rail lines and the marsh. © OpenStreetMap contributors, Open Database License 1.0 |

## The land around the town

The game's own town covers the middle of Absecon Island. Around it, the rest of the island, the meadows and the bay,
Brigantine across the Inlet and the mainland all come from today's OpenStreetMap. Today's version shows them as they are
now. The 1927 version is thinned out according to how many people lived in each place then (`make_land.py`, table `DEV27`).

How many people lived in each place, 1920 and then 1930 [C30]:

| Place | 1920 | 1930 |
|---|---|---|
| Atlantic City | 50,707 | 66,198 |
| Ventnor | 2,193 | 6,674 |
| Margate | 249 | 2,913 (the scan could also read 2,013) |
| Longport | 100 | 228 |
| Brigantine | 12 | 357 |
| Pleasantville | 5,887 | 11,580 |
| Absecon | 702 | 2,158 |

- **Ventnor:** "long rows of Philadelphia houses and bungalows" [WPA p. 607]. In the game, built up near the beach and
  thinner toward the bay.
- **Margate and Longport:** Margate was still mostly empty lots in the early 1920s. Longport, with 228 people, was mostly
  dunes (the census figure says so; no source describes it).
- **The boardwalk** ran on past Atlantic City to Ventnor and Margate, and by 1925 reached Longport [NPS].
- **Brigantine:** the bridge opened in 1924 and set off a land boom that ended after 1929. With 357 people in 1930, the
  game shows a street grid with only a few cottages near the bridge. The year its hotel was built is **uncertain**.
- **The meadows:** in 1939 the road crossed "grassgrown marshes" full of "large flocks of water birds", and meadow grass
  was cut for cattle bedding [WPA p. 597]. When the boulevard first opened is **uncertain**.
- **Two railways** ran side by side across the meadows. In 1927 the Pennsylvania line was electric.
- **The mainland:** Absecon was an "old village" of fishermen, meadow-farmers and guides [WPA p. 597]. Pleasantville was
  "a residential suburb", with "dense growth of Jersey pine extending for miles" to the west [WPA p. 608].
- **Bader Field**, the airfield on the bay side: the sources disagree on the year it opened, the year it was named and
  whether the word "airport" was coined there. All of it is **uncertain**.

## The buildings you can go into

### Absecon Lighthouse (in both years)

- First lit on 15 January 1857. It is brick, 171 feet tall [LHF].
- **228 steps** up an iron spiral stair to the watch room [ALH]. The game has six landings with a window at each. That
  number comes from visitors' accounts and is **uncertain**.
- The lens is first-order, with 36 panels, made in Paris [ALH; LHF].
- **Electric from 1925**, seen 19.5 nautical miles out [ALH]. The game rounds this to 19 miles.
- Put out on 11 July 1933 because the hotels had grown tall enough to hide it [LHF]. The 1939 guide says 1932.
- **Paint:** yellow, black, yellow in the 1920s. That year is worked out from the order of the repaintings [LHF]. It is
  yellow, black, yellow again today.
- A museum since 1979, and the lens is lit every night [LHF; ALH].
- **Invented:** the keeper's and the guide's words. Neither person is named. The keeper's house stands beside the tower,
  but it cannot be entered, and the passage that joined it to the tower is left out. The lawn, the brick path and the
  iron fence round the yard are the game's own.

### Lucy the Elephant (in both years)

- Built in 1881 for $38,000 [LNR].
- **Inside:** a spiral stair in each hind leg, one up and one down. Above them, a hall about 35 feet long. Its vault is
  plaster in "gastric pink", with beaded wainscot, Gothic woodwork, small pointed doorways and wooden floors. More stairs
  lead up to the howdah [LNR]. The porthole eyes are 18 inches across [LNR].
- In 1902 a family lived in her and kept a little bathtub in a shoulder closet [LUCY4].
- **Around 1927:** tours at ten cents. The pavilion behind her had been a saloon until Prohibition closed it in 1920 [LUCY5].
- Her first howdah blew off in a storm in 1928 [LNR] (1929 according to LUCY5), so it was still up in the summer of 1927.
- She was moved in 1970, became a National Historic Landmark in 1976 and was restored in 2021-22.
- **Invented:** the guide's words, the ticket box and the scratched "T & V 1927". The game's Lucy is smaller than the real
  one and her rooms are simplified.

### The Hotel Sultana / Sultana Palace Casino (invented)

The Sultana is the game's own hotel, and no real hotel had that name. Its rooms follow the Historic American Buildings
Survey's description of the Marlborough-Blenheim [HABS-B]:

- a low lobby full of columns
- a relief ceiling in sea-foam green with a centrepiece of tiny electric bulbs
- brightly glazed tile fireplaces
- a round ballroom under a flattened dome, ringed with small round stained-glass windows

The real Blenheim was imploded in the fall of 1978, after a preservation group won a short stay for its rotunda; one
listing gives 1979, so the year is **uncertain** [MB]. The game keeps its Sultana standing today as a casino: slot
machines in the old lobby and a bar under the dome. That is invented too.

## What was left out, for now

- **Convention Hall** (today Boardwalk Hall) was being built in 1927 and opened in May 1929. How far along it was in the
  summer of 1927 is **uncertain**: probably a large pit with piling and foundations.
- **The Traymore:** nothing was found on what its rooms looked like.
