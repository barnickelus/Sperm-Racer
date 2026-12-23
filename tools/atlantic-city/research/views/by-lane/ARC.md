# Architecture (ARC)

> **Rule for builders:** a real name in a record (a brand, business, hotel, pier, show, person, slogan or phone number) is evidence. Do not put it on a game sign, shop front or prop, or in game talk. Take the style (colours, lettering, prices, how a slogan is built) and invent the game's own name.

60 records. Each shows the exact words it rests on. See ../../SCHEMA.md for the fields.


## 1927, summer (25)


**ARC-050** · boardwalk/commercial-strip/architectural-mix · fact · medium confidence · quote confirmed

The federal WPA guide to New Jersey said the Boardwalk's buildings used mixed architectural styles but together presented a glittering, luxurious front. The 1992 survey adds that the guide praised the permanent displays of national advertisers and the classy shops on the hotels' first floors.

> ""Architecturally the motifs are mixed, but functionally they unite in presenting a glittering, luxurious front.""
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1930s guide describing the 1920s Boardwalk · Place: atlantic-city · Basis: inferred
- To build with: Do not match the Boardwalk facades to a single style; let Spanish tile, Georgian brick, Moorish domes and Art Deco sit side by side, with shop windows at the base. (buildings, shops, signs, boardwalk)
- Data: `{"style": "mixed motifs", "ground_floor": "hotel shops and permanent national-advertiser displays"}`
- Note: WPA guide (1939) quoted in a 1992 survey; used for 1927 and 1929 by inference.


**ARC-046** · boardwalk/hotel-fronts/steamer-decks · object · medium confidence · quote confirmed

A 1928 state Chamber of Commerce booklet described the Boardwalk hotel fronts as having many 'steamer decks' at second-storey level, set with steamer chairs and looking out over the Boardwalk and ocean, so that the walk felt like the deck of an ocean liner. It also says the Boardwalk was lined with exhibits of merchandise kept for national advertising.

> "the impression of being far out at sea is enhanced by the many 'steamer decks' with their 'steamer chairs' at the second story level, all overlooking boardwalk and ocean"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1928 (Chamber of Commerce booklet, quoted in a 1992 survey) · Place: atlantic-city · Basis: stated
- To build with: Give Boardwalk hotels open second-storey porches or decks with rows of wicker steamer chairs facing the sea, above the shop fronts. (buildings, boardwalk, signs)
- Data: `{"decks_level": "second storey", "fittings": "steamer chairs", "view": "Boardwalk and ocean"}`
- Note: The 1992 survey is quoting a 1928 promotional booklet, so this is how the boosters described the Boardwalk, not an engineered measurement. Where a deck sat on a given hotel is not stated.


**ARC-030** · churches/st-nicholas-of-tolentine · object · high confidence · quote confirmed

St. Nicholas of Tolentine on Pacific Avenue is a Romanesque Revival church of rough-cut, light-coloured North Carolina granite on a granite foundation: 76 feet wide by 150 deep, cruciform, with twin 120-foot towers flanking an 85-foot gabled front with three round-arched doors, under a red terra cotta tile roof with tile crestings and copper gutters.

> "built in 1905 with an addition in 1935, is a Romanesque Revival style church erected in rough-cut, light-colored North Carolina granite on a granite foundation … With a 76' wide x 150' deep footprint, the church is cruciform in plan and features twin 120' tall towers flanking an 85' high"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: built 1905; baptistery added 1935; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Use for a pale granite twin-towered Catholic church one block inland from the Boardwalk, with red tile roofs and round arches. (buildings)
- Data: `{"footprint_ft": "76 x 150", "tower_height_ft": 120, "front_height_ft": 85, "wall": "rough-cut light-coloured granite", "roof": "red terra cotta tile", "built": 1905, "doors": 3}`
- Note: The one-storey baptistery was added in 1935, so it should be absent from 1927 and 1929. The building survives, so the same look serves 1989 and now.


**ARC-006** · hotels/blenheim/form · object · high confidence · quote confirmed

The Blenheim's long bar of rooms splits at the ocean end into two wings spreading at 45 degrees; where they meet stands a great concrete dome on giant ribs, and the wings end in roof terraces, each capped with a small domed round pavilion. A copper-roofed domed ballroom sat in front.

> "The long bar splits at the ocean end into two wings that spread out at 45° angles to the original axis. Crowning the intersection of the two short wings is a great concrete dome, supported on giant concrete ribs"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: built 1906; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Model the Blenheim as a long bar with a splayed V of two wings at the sea end and one ribbed dome at their junction. (buildings, lighting)
- Data: `{"wing_angle_deg": 45, "dome": "concrete on ribs", "ballroom_roof": "copper"}`
- Note: The Marlborough-Blenheim itself is already in the project notes; this adds the form, material and ornament.


**ARC-005** · hotels/blenheim/ornament · object · high confidence · quote confirmed

The Blenheim was dressed in glazed colour and sea creatures: terra cotta panels of sea foam, seaweed, lobsters, shellfish and seahorses sat on the pylon-like chimney stacks at the front, dolphins leaned on the terra cotta pier caps, and panels of Mercer tile added more colour.

> "Sea foam, sea weed, lobsters, shellfish and seahorses were imaginatively combined into large decorative panels embellishing the pylon-like chimney stacks that served the guest rooms at the front of the hotel. Dolphins, with heads down and crisscrossed tails wagging above, lean against terra cotta pier caps"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: built 1906; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Cover the Blenheim front with glazed sea-creature panels and bands of coloured tile set into a concrete frame. (buildings, signs)
- Data: `{"materials": ["terra cotta", "Mercer tile", "reinforced concrete"], "motifs": ["seahorses", "lobsters", "dolphins", "shellfish", "seaweed"]}`


**ARC-047** · hotels/boardwalk-hotels/count-and-frame-behind · fact · medium confidence · quote confirmed

No more than about 30 hotels ever had a Boardwalk address, even though hotels dominated the skyline; behind the grand masonry Boardwalk front, the streets inland held older frame buildings: small hotels, boarding houses, restaurants and saloons.

> "there were never more than 30 with Boardwalk addresses … older frame buildings—the small hotels, boarding houses, restaurants, and saloons—lay behind the Boardwalk's grand masonry facade"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1930s description of the 1920s city (WPA Guide via 1992 survey) · Place: atlantic-city · Basis: inferred
- To build with: Build the oceanfront as a thin wall of 30 big masonry hotels, and put older wood-frame boarding houses, small hotels, restaurants and saloons one or two streets back. (buildings, street, boardwalk)
- Data: `{"max_boardwalk_hotels": 30, "inland_buildings": "older frame small hotels, boarding houses, restaurants, saloons"}`
- Note: The WPA Guide was published in 1939; it is applied to 1927 and 1929 by inference, because the hotel giants were already in place by 1929 and the frame buildings were older. The 'never more than 30' count is the survey's own.


**ARC-007** · hotels/boardwalk/solarium · object · high confidence · quote confirmed

The Blenheim introduced a solarium raised above the Boardwalk-level shops, a deck from which guests looked down on the beach and the passing crowd; its curving arms stretched toward the Boardwalk, and the page says its influence on later Atlantic City hotels was as significant as that of the facade.

> "the gracious solarium above boardwalk level shops. From its deck, the hotel guest could view the beach and the passing boardwalk scene"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>
> also: "whose impact on later Atlantic City hotels was as significant as that of the facade" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>
> also: "it has curving arms that extend toward the Boardwalk" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: 1906 onward; standing 1927 · Place: atlantic-city · Basis: stated
- To build with: Give boardwalk hotels a shop row at Boardwalk level with a glazed sun deck on top, full of seated guests. (buildings, boardwalk, people.mix)
- Data: `{"feature": "solarium deck above Boardwalk-level shops"}`
- Note: The page says the arms of the solarium and sundeck extending towards the Boardwalk have roots in the neighbouring Brighton Casino, so the arms themselves are not new with the Blenheim; what the page calls new is the solarium above the Boardwalk-level shops.


**ARC-011** · hotels/chalfonte · fact · high confidence · quote confirmed

The 1904 Chalfonte was Atlantic City's first tall, iron-frame fireproof hotel; its frame had already reached the eighth storey by 26 February 1904, after which it was clad in brick. In 1927 and 1929 it stood beside the much larger, still-growing Haddon Hall.

> "in 1904 constructed Atlantic City's first tall, iron frame hotel … By February 26, (photocopy #47), the iron frame has reached the eighth story"
> Chalfonte House (HABS NJ-869), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0800/nj0889/data/nj0889data.pdf>

- Years: 1927, 1929 · Period: built 1904; standing 1927 and 1929 · Place: atlantic-city · Basis: stated
- To build with: Place the eight-storey brick Chalfonte beside the taller Haddon Hall; it is the older, lower, plainer neighbour. (buildings)
- Data: `{"storeys_frame_by_1904-02-26": 8, "frame": "iron", "cladding": "brick"}`
- Note: The later 1920s growth of Haddon Hall is in a separate record. Brick cladding is stated elsewhere on the same HABS page ("the bricks for cladding").


**ARC-010** · hotels/chalfonte-haddon-hall · event · high confidence · quote confirmed

Haddon Hall grew in the 1920s into a giant Boardwalk hotel next to the Chalfonte: an arcade on the Boardwalk in 1920, an eleven-storey Boardwalk wing two years later, an eleven-storey Mansion Avenue wing in 1925, and completion in 1929. It then dwarfed the older Chalfonte.

> "its eleven story boardwalk wing opened. This was followed by the eleven story Mansion Avenue wing … in 1929 Haddon Hall was completed"
> Chalfonte House (HABS NJ-869), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0800/nj0889/data/nj0889data.pdf>

- Years: 1927, 1929 · Period: 1920 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Show Haddon Hall as a tall, still-growing block at North Carolina Avenue in 1927 and as a finished, much larger hotel by late 1929. (buildings, map)
- Data: `{"boardwalk_wing_storeys": 11, "mansion_avenue_wing_storeys": 11, "completed": 1929}`
- Note: The page text reads l920 and l925 for 1920 and 1925 (scan errors). Dates 1920, 1922 and 1925 are the researcher's reading of these.


**ARC-048** · hotels/construction-history/wood-to-masonry · fact · medium confidence · quote confirmed

Atlantic City stayed a wood-frame city, a colourful 'fairyland' of jigsaw scrollwork, until the end of the 1800s. The first brick hotel came in 1892, the first brick hotels on the Boardwalk in 1899 and the first reinforced-concrete hotel in 1906; the big hotels (Chalfonte-Haddon Hall, Claridge, Traymore, Marlborough-Blenheim) were built or rebuilt between 1900 and 1930.

> "Atlantic City remained a wood-frame city, a "fairyland" of jigsaw, scrollwork, and color … Only in 1892 did the city witness its first brick hotel, in 1899 the first brick hotels on the Boardwalk, and in 1906, the first hotel of reinforced concrete"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1890s to 1930 (history summarised in 1992) · Place: atlantic-city · Basis: stated
- To build with: Old streets can mix gingerbread wood hotels from the 1800s with the brick, concrete and steel giants; by 1927 and 1929 the Boardwalk front is nearly all masonry. (buildings)
- Data: `{"first_brick_hotel": 1892, "first_brick_boardwalk_hotels": 1899, "first_reinforced_concrete_hotel": 1906, "big_hotel_building_years": "1900-1930"}`
- Note: Single survey source. The survey says the Claridge dates to 1930 and the Traymore to 1915.


**ARC-049** · hotels/counts/number-of-hotels · number · medium confidence · quote confirmed

A 1992 survey lists the number of hotels in Atlantic City as 500 in 1890, 1,000 in 1912, 1,200 in 1928 and only 361 in 1948. The 1928 figure of 1,200 is the nearest count to 1927 and 1929.

> "The hotels grew as follows: 1890--500; 1912-1,000; 1928-1,200; 1948-361."
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1928 · Place: atlantic-city · Basis: stated
- To build with: Fill the grid with far more hotels than a modern map shows: about 1,200 in 1928, most of them small. (buildings, economy)
- Data: `{"hotels_1890": 500, "hotels_1912": 1000, "hotels_1928": 1200, "hotels_1948": 361}`
- Note: The survey cites several secondary sources for these counts and does not say how a hotel was defined (boarding houses may be counted). Use 1928 as the figure for 1927 and 1929.


**ARC-009** · hotels/dennis · object · high confidence · quote confirmed

The Dennis got a fireproof wing in 1905: six storeys plus a basement, built of brick, steel and reinforced concrete, with terra cotta over the bays and elaborate cast terra cotta on the stacked corridor-end porches. Its guest rooms were about 16 feet deep and 10 to 15 feet wide.

> "Work on the Dennis commenced in late September 1905, comprising a six story and basement wing … Terra cotta sheathed the bays of the front block. Elaborate cast terra cotta ornamented the vertical stacks of corridor-ending porches … sixteen feet deep and varying from ten to fifteen feet wide"
> Dennis Hotel, Michigan Avenue & Boardwalk (HABS NJ-862), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0003/data/nj0003data.pdf>

- Years: 1927, 1929 · Period: 1905 wing; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Pair an older shingled mansard-style block with a taller brick-and-terra-cotta fireproof wing, as at the Dennis. (buildings)
- Data: `{"new_wing_storeys": "6 + basement", "wing_year": 1905, "room_depth_ft": 16, "room_width_ft": "10 to 15"}`


**ARC-042** · hotels/dennis/1925-connection · object · high confidence · quote confirmed

By 1927 the Dennis had been joined by a nine-storey central connection (Smedley, 1925) between its older wings, with a two-storey lobby and a bay projecting onto the lawn; this central pavilion fixed the hotel's form for the next half century.

> "again Walter Smedley made plans, this time for a nine story connection between the earlier wings. With the new central pavilion, the hotel took the form that it would retain for the next half century"
> Dennis Hotel, Michigan Avenue & Boardwalk (HABS NJ-862), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0003/data/nj0003data.pdf>

- Years: 1927 · Period: 1925 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Draw the Dennis as three wings joined by a taller central pavilion that reaches toward the Boardwalk. (buildings)
- Data: `{"storeys": 9, "year": 1925, "architect": "Walter Smedley", "lobby_storeys": 2}`
- Note: Wikipedia calls the 1925 rear wing ten storeys; the HABS text says nine.


**ARC-017** · hotels/frame-hotels/holmhurst · object · high confidence · quote confirmed

The Holmhurst on Pennsylvania Avenue (later the Hoffman House) was a large clapboard-sided wooden hotel: three storeys over a raised basement, laid out as a modified L, with a continuous two-storey porch along its west, south and east sides, on brick piers. In 1985 it was called the largest surviving frame building in Atlantic City.

> "Constructed with three stories above an above-grade basement, this building featured a continuous two story porch which faced the west, south, and east walls of the main block … Brick piers were Integral to the basement and first floor wood frame with a clapboard exterior."
> The Hoffman House (The Holmhurst Hotel), 123-131 Pennsylvania Avenue (HABS NJ-925), Historic American Buildings Survey, Library of Congress, 1985 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1016/data/nj1016data.pdf>

- Years: 1927, 1929 · Period: built before 1890, enlarged 1897 and 1912; demolished March 1985 · Place: atlantic-city · Basis: stated
- To build with: Use as the model for a big frame guest-house hotel: white clapboard, wrap-around two-storey porches, towers added later. (buildings)
- Data: `{"storeys": "3 over raised basement", "plan": "modified L", "wall": "wood frame, clapboard", "porch": "continuous, two storeys", "demolished": "March 1985"}`
- Note: Photographed and described in the 1980s; the cited design dates from before 1890 with additions to 1912, so it stands for the 1927 and 1929 frame hotels, not for a 1927 survey.


**ARC-008** · hotels/marlborough · object · high confidence · quote confirmed

The 1902 Marlborough was a chateau-style shingle hotel: rough-faced stone walls on the lower storeys, wood-frame walls above covered in red slate shingles in decorative patterns, and a three-storey pyramidal roof with big dormers. A stone arcade carried the porches, and lawns ran down to the Boardwalk.

> "Quarry faced ashlar masonry bearing walls sheathed the lower stories … the frame walls were covered with red slate shingles, worked out in various decorative patterns … a three story high pyramidal roof, rhythmically articulated by great dormers"
> Marlborough Hotel, Boardwalk at Park Place (HABS NJ-863), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0004/data/nj0004data.pdf>

- Years: 1927, 1929 · Period: built 1902; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Draw the Marlborough as a red-shingled, steep-roofed mansion with a stone base, in contrast to its tiled concrete neighbour. (buildings)
- Data: `{"lower_walls": "quarry-faced ashlar stone", "upper_walls": "red slate shingles", "roof": "three-storey pyramidal roof with large dormers"}`


**ARC-012** · hotels/seaside · object · high confidence · quote confirmed

The Seaside Hotel's 1926 to 1927 towers (Lockwood, Greene) were a steel-frame L-shaped block faced in yellow brick with terra cotta belt courses and tiers of bay windows. The parapet carried finials and ceramic roof tiles, with panels of blue, green, orange and yellow tile under the upper windows and near the cornice.

> "Yellow brick exterior walls with terra cotta belt courses and tiers of bay windows. There is a parapet decorated with finials and ceramic roof tiles. Panels of blue, green, orange, and yellow tile are placed under the windows on the upper floors and near the cornice"
> Seaside Hotel, Pennsylvania Avenue & Boardwalk (HABS NJ-938), architectural data form, Historic American Buildings Survey, Library of Congress, 1982 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1067/data/nj1067data.pdf>

- Years: 1927, 1929 · Period: tower additions 1926 to 1927 · Place: atlantic-city · Basis: stated
- To build with: Use yellow brick with multicoloured tile panels and a finial-topped parapet for the Seaside, Pennsylvania Avenue at the Boardwalk. (buildings)
- Data: `{"frame": "steel", "walls": "yellow brick", "trim": "terra cotta belt courses", "tile_panel_colors": ["blue", "green", "orange", "yellow"], "plan": "L"}`
- Note: Form written in 1982 after the 1950s changes; the colours described are the 1926 to 1927 design (the lower arcades were later covered).


**ARC-016** · hotels/shelburne/1926-tower · object · high confidence · quote confirmed

The Shelburne's 1926 centre section (Warren and Wetmore) rose twelve storeys: a two-storey base, eight floors with a seven-storey oriel in every other bay, an entablature as the eleventh floor, then a penthouse of pedimented pavilions with a balustrade and urns, and a narrow cupola with Corinthian columns ending in a metal spire. A limestone arcade fronted the Boardwalk.

> "The 12-story center section, designed by Warren and Wetmore of New York City, was built in 1926 … The tower/cupola is a tall narrow pavilion, with Corinthian columns framing its side openings … the whole terminates in an elaborate metal spire. The limestone arcade which fronted the Boardwalk"
> The Shelburne Hotel, Michigan Avenue & Boardwalk (HABS NJ-929), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, c. 1981 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1064/data/nj1064data.pdf>

- Years: 1927, 1929 · Period: 1926 section; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Give the Shelburne a twelve-storey stepped crown: a pavilioned penthouse, a slim columned cupola and a spire, over a pale arcade at Boardwalk level. (buildings, boardwalk)
- Data: `{"storeys": 12, "architect": "Warren and Wetmore", "year": 1926, "crown": "penthouse, cupola, metal spire", "boardwalk_front": "limestone arcade"}`


**ARC-015** · hotels/shelburne/front-section · object · high confidence · quote confirmed

The Shelburne's 1922 Boardwalk-side section was a nine-storey Georgian Revival block of brick and limestone over a steel frame, five bays wide and nine deep. A two-storey base carried five floors up to a heavy cornice with one more storey above as a parapet; the centre bays formed a pavilion with brick pilasters and a rounded pediment bearing a coat of arms.

> "constructed of brick and limestone over a steel frame, and is Georgian revival in style, the front (1922) section is five bays wide and nine bays deep, rising from a two-story base five floors to an elaborate cornice"
> The Shelburne Hotel, Michigan Avenue & Boardwalk (HABS NJ-929), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, c. 1981 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1064/data/nj1064data.pdf>

- Years: 1927, 1929 · Period: 1922 front section; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Draw the Shelburne front as a red-brown brick Georgian block with limestone trim, a central pedimented pavilion and a heavy cornice. (buildings)
- Data: `{"storeys": 9, "bays": "5 wide x 9 deep", "materials": ["brick", "limestone"], "frame": "steel", "style": "Georgian Revival", "year": 1922}`


**ARC-055** · hotels/traymore/1915-building · object · medium confidence · quote confirmed

The Traymore Hotel, at Illinois Avenue and the Boardwalk, was rebuilt as a massive concrete hotel in 1914 to 1915 by the architects Price and McLanahan: tan brick walls capped by yellow-tiled domes, wings jutting toward the ocean so more rooms had sea views. It opened in June 1915 and was the city's architectural showpiece.

> "Built with tan brick and capped by yellow-tiled domes, the Traymore instantly became the city's architectural showpiece when it opened in June 1915."
> Traymore Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Traymore_Hotel>
> also: "the Claridge (1930), The Traymore (1915), and The Marlborough-Blenheim" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: built 1914 to 1915; standing until 1972 · Place: atlantic-city · Basis: stated
- To build with: Draw the Traymore as a tan-brick block with winged arms toward the sea and yellow glazed domes on top, at Illinois Avenue. (buildings)
- Data: `{"architects": "Price and McLanahan", "opened": "June 1915", "wall_colour": "tan brick", "roof": "yellow-tiled domes", "frame": "concrete", "address": "Illinois Avenue and Boardwalk", "demolished": 1972}`
- Note: Wikipedia only. The page does not give the storey count of the 1915 building in its text (the infobox says 24), and it does not name the architectural style in prose (the infobox says Art Deco, which does not fit a 1915 design). The 1936 and 1930 photographs on the page are the best check on the profile.


**ARC-056** · hotels/traymore/bathroom-fittings · object · medium confidence · quote confirmed

Every bathtub in the Traymore had four faucets: hot and cold city water and hot and cold ocean (salt) water, with a fifth faucet at the sink for ice water. The hotel was also called 'the Taj Mahal of Atlantic City' in 1924.

> "The Traymore featured four faucets in every bathtub: hot and cold city water, hot and cold ocean water. There was a fifth faucet in the sink for ice water."
> Traymore Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Traymore_Hotel>

- Years: 1927, 1929 · Period: 1915 to the 1960s (not dated more closely) · Place: atlantic-city · Basis: inferred
- To build with: A guest bathroom detail for a luxury Boardwalk hotel: a tub with four brass taps (two labelled for sea water) and an extra tap at the sink for ice water. (buildings, story)
- Data: `{"bathtub_taps": 4, "sink_taps": 1, "seawater": "hot and cold", "nickname_1924": "the Taj Mahal of Atlantic City"}`
- Note: The page does not date the fittings; they are placed in the 1915-onward Expansion section, so 1927 and 1929 are inferred. Other hotels also advertised sea-water baths, but that is not in this source.


**ARC-031** · lots/standard-lot-size · number · medium confidence · quote confirmed

On the block of Pacific Avenue at Tennessee Avenue, eleven platted lots each 25 feet wide by 150 feet deep make a site 275 by 150 feet; the church there sits about 12 feet back from the curb. This gives a working size for a single city lot.

> "It occupies four of the eleven 25' wide x 150' deep lots which comprise the 275' wide x 150' deep site"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: platted lots; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Cut city blocks into 25 ft by 150 ft lots; a church or hotel may take several side by side. (buildings, map, street)
- Data: `{"lot_width_ft": 25, "lot_depth_ft": 150, "site_ft": "275 x 150", "setback_ft": 12}`
- Note: This is one block, not a citywide rule; it is useful as a typical Atlantic City lot size, which is inferred.


**ARC-032** · piers/garden-pier · object · medium confidence · quote confirmed

Garden Pier, opened 19 July 1913 in the quieter uptown area, had red-tiled roofs, Ionic-style buildings and landscaped gardens that gave it a formal look. Its centrepiece was B.F. Keith's Theatre, and one of the city's biggest ballrooms stood on it.

> "The red-tiled roofs and Ionic architecture style of the buildings and the beautifully landscaped gardens gave the pier a formal appearance which attracted an upscale crowd. The centerpiece of Garden Pier was the stately B.F. Keith's Theatre"
> 100 Years of the Garden Pier, Atlantic City Free Public Library, Atlantic City Experience, 2013 (official) <https://www.atlanticcityexperience.org/atlantic-city-experience-100-years-of-the-garden-pier.html>

- Years: 1927, 1929 · Period: opened 1913; 1920s · Place: atlantic-city · Basis: stated
- To build with: Make Garden Pier the quiet, formal pier: low red-tile roofs, columns and planted gardens, with a theatre block in the middle. (piers, buildings)
- Data: `{"opened": "1913-07-19", "roof": "red tile", "style": "Ionic", "centerpiece": "B.F. Keith's Theatre"}`
- Note: Description comes from a modern library page about the pier from 1913; used for 1927 and 1929 as the design was unchanged in those years (inferred).


**ARC-013** · piers/steel-pier · fact · high confidence · quote confirmed

In summer 1927 the Steel Pier was a 1,500-foot steel-girder pier (built 1898) whose entrance arcade had been enclosed after a 1924 fire; Gravatt's 1926 changes had added 20,000 sq ft of General Motors exhibit space and enlarged the casino to hold 2,000.

> "Repairs to the pier included enclosing the entrance arcade … In 1926, Gravatt began alterations that created 20,000 square feet of exhibit space for General Motors … enlarged the casino to a capacity of 2,000"
> Steel Pier (HAER NJ-64), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1986 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1065/data/nj1065data.pdf>

- Years: 1927 · Period: 1898 to 1926 · Place: atlantic-city · Basis: stated
- To build with: Build the Steel Pier about 1,500 ft long with a roofed entrance block, a large car-show hall and a 2,000-person casino hall. (piers, buildings)
- Data: `{"length_ft": 1500, "exhibit_space_sqft": 20000, "casino_capacity": 2000, "built": 1898}`


**ARC-028** · theatres/boardwalk-facades/apollo · object · medium confidence · quote confirmed

A 1929 pen-and-ink elevation of Nixon's Apollo Theatre (Boardwalk and New York Avenue) shows a four-storey front with four pedimented gables in a row across the top, a conical-roofed corner turret on the right, and a continuous band of ground-floor shops, with a taller stage house rising behind.

> "Drawing of theater facade."
> [Nixon's Apollo Theatre, Boardwalk and New York Ave., Atlantic City, New Jersey] / AFD 1929, Library of Congress, Prints and Photographs Division, 1929 (catalog) <https://www.loc.gov/item/2005676700/>

- Years: 1927, 1929 · Period: sketch dated 1929; theatre in use by 1926 · Place: atlantic-city · Basis: observed
- To build with: Give the Apollo four small gables over a shop row with a turreted corner and a big blank stage house behind. (buildings, signs, boardwalk)
- Data: `{"viewed": "https://tile.loc.gov/storage-services/service/pnp/cph/3c30000/3c34000/3c34900/3c34971r.jpg", "rights": "LOC: publication may be restricted; ADE Drawings", "artist": "Anthony F. Dumas", "gables": 4}`
- Note: A visitor's sketch; its own caption says the writer saw a show there in March 1926, so the theatre was operating before 1927, but the exact 1927 look is inferred.


**ARC-027** · theatres/boardwalk-facades/savoy-dunlop · object · medium confidence · quote confirmed

A 1928 pen-and-ink elevation shows the Savoy Theatre and Hotel Dunlop at the Boardwalk and Ocean Avenue as a five-storey front with a tall conical-roofed corner tower on the left (with flagpole and a vertical HOTEL DUNLOP sign), a small pyramid-roofed turret on the right, a row of arched windows under the cornice and SAVOY THEATRE signs over the ground-floor shops.

> "Drawing of theater and hotel facade."
> [Savoy Theatre and Hotel Dunlop, Boardwalk and Ocean Ave., Atlantic City, New Jersey] / AFD 1928, Library of Congress, Prints and Photographs Division, 1928 (catalog) <https://www.loc.gov/item/2005676724/>

- Years: 1927, 1929 · Period: sketch dated 1928; building standing 1927 to 1929 · Place: atlantic-city · Basis: observed
- To build with: Use as the model for a narrow Boardwalk hotel-and-theatre block: corner towers, an arched top-floor window row and vertical hotel signs. (buildings, signs, boardwalk)
- Data: `{"viewed": "https://tile.loc.gov/storage-services/service/pnp/cph/3c30000/3c34000/3c34900/3c34969r.jpg", "rights": "LOC: publication may be restricted; Architecture, Design, and Engineering (ADE) Drawings, call number ADE 11 - Dumas, no. 148", "artist": "Anthony F. Dumas", "storeys": 5}`
- Note: A visitor's travel sketch, so proportions are approximate.


## 1929, September to November (36)


**ARC-051** · beach/segregated-bathing/claridge-displaced-black-beach · event · medium confidence · quote confirmed · sensitive

A footnote in the 1992 Boardwalk survey says that building the Claridge hotel pushed the part of the beach used by Black visitors (the 'black beach') from Indiana Avenue over to Missouri Avenue. It adds that in the 1940s and 1950s that beach was known as Chicken Bone Beach.

> "The construction of the Claridge displaced the "black beach" from Indiana Avenue to Missouri."
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1929 · Period: Claridge built 1928 to 1930 · Place: atlantic-city · Basis: stated
- To build with: The Claridge rises beside the beach near Indiana Avenue in 1929; the stretch of sand used by Black bathers is pushed a few blocks down to Missouri Avenue. (beach, buildings, map)
- Data: `{"moved_from": "Indiana Avenue", "moved_to": "Missouri Avenue", "later_name": "Chicken Bone Beach"}`
- Note: Sensitive: a segregated beach and a displacement. The footnote gives no exact year of the move; the Claridge was built about 1928 to 1930.


**ARC-050** · boardwalk/commercial-strip/architectural-mix · fact · medium confidence · quote confirmed

The federal WPA guide to New Jersey said the Boardwalk's buildings used mixed architectural styles but together presented a glittering, luxurious front. The 1992 survey adds that the guide praised the permanent displays of national advertisers and the classy shops on the hotels' first floors.

> ""Architecturally the motifs are mixed, but functionally they unite in presenting a glittering, luxurious front.""
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1930s guide describing the 1920s Boardwalk · Place: atlantic-city · Basis: inferred
- To build with: Do not match the Boardwalk facades to a single style; let Spanish tile, Georgian brick, Moorish domes and Art Deco sit side by side, with shop windows at the base. (buildings, shops, signs, boardwalk)
- Data: `{"style": "mixed motifs", "ground_floor": "hotel shops and permanent national-advertiser displays"}`
- Note: WPA guide (1939) quoted in a 1992 survey; used for 1927 and 1929 by inference.


**ARC-046** · boardwalk/hotel-fronts/steamer-decks · object · medium confidence · quote confirmed

A 1928 state Chamber of Commerce booklet described the Boardwalk hotel fronts as having many 'steamer decks' at second-storey level, set with steamer chairs and looking out over the Boardwalk and ocean, so that the walk felt like the deck of an ocean liner. It also says the Boardwalk was lined with exhibits of merchandise kept for national advertising.

> "the impression of being far out at sea is enhanced by the many 'steamer decks' with their 'steamer chairs' at the second story level, all overlooking boardwalk and ocean"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1928 (Chamber of Commerce booklet, quoted in a 1992 survey) · Place: atlantic-city · Basis: stated
- To build with: Give Boardwalk hotels open second-storey porches or decks with rows of wicker steamer chairs facing the sea, above the shop fronts. (buildings, boardwalk, signs)
- Data: `{"decks_level": "second storey", "fittings": "steamer chairs", "view": "Boardwalk and ocean"}`
- Note: The 1992 survey is quoting a 1928 promotional booklet, so this is how the boosters described the Boardwalk, not an engineered measurement. Where a deck sat on a given hotel is not stated.


**ARC-030** · churches/st-nicholas-of-tolentine · object · high confidence · quote confirmed

St. Nicholas of Tolentine on Pacific Avenue is a Romanesque Revival church of rough-cut, light-coloured North Carolina granite on a granite foundation: 76 feet wide by 150 deep, cruciform, with twin 120-foot towers flanking an 85-foot gabled front with three round-arched doors, under a red terra cotta tile roof with tile crestings and copper gutters.

> "built in 1905 with an addition in 1935, is a Romanesque Revival style church erected in rough-cut, light-colored North Carolina granite on a granite foundation … With a 76' wide x 150' deep footprint, the church is cruciform in plan and features twin 120' tall towers flanking an 85' high"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: built 1905; baptistery added 1935; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Use for a pale granite twin-towered Catholic church one block inland from the Boardwalk, with red tile roofs and round arches. (buildings)
- Data: `{"footprint_ft": "76 x 150", "tower_height_ft": 120, "front_height_ft": 85, "wall": "rough-cut light-coloured granite", "roof": "red terra cotta tile", "built": 1905, "doors": 3}`
- Note: The one-storey baptistery was added in 1935, so it should be absent from 1927 and 1929. The building survives, so the same look serves 1989 and now.


**ARC-053** · convention-hall/auditorium-colour · object · medium confidence · quote confirmed

Behind the limestone front, Convention Hall's round-arched auditorium is sheathed in variegated yellow brick laid in decorative patterns; the front has a curved limestone colonnade with a small flat-topped belvedere at each end, under a tile roof.

> "Behind the front section is the round-arched auditorium, sheathed in variegated yellow brick laid in decorative patterns. To the front of the Convention Hall is a curved colonnade composed of limestone with small, trabeated belvederes at each end."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929; description 1985 to 1992 · Place: atlantic-city · Basis: stated
- To build with: Colour the huge barrel-shaped hall behind the front a mottled yellow-buff brick, with pale limestone only on the front block and curved colonnade. (buildings)
- Data: `{"auditorium_cladding": "variegated yellow brick, decorative patterns", "front_material": "cut limestone", "colonnade": "curved limestone, belvederes at each end", "roof": "tile"}`
- Note: The national landmark form says only 'brick'; this survey adds yellow and patterned. HABS summarised the nomination form by James Charleton (1985).


**ARC-003** · convention-hall/bath-houses · object · high confidence · quote confirmed

At each end of the hall frontage stands a small public bath house, three bays by five, clad in limestone with a tile roof edge and relief panels over the doors; a short gap of Boardwalk separates each from the great stone corner piers (baldachini) of the hall.

> "public bath houses, small 3x5 bay rectangular limestone-clad buildings which are narrower on the north and south fronts. Shallow relief panels are set above their lintels, while corbel tables and tile roof edges crown their walls"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Place two small limestone bath-house blocks flanking the hall frontage, each about three by five window bays. (buildings, beach)
- Data: `{"bays": "3 x 5", "cladding": "limestone", "roof": "tile"}`


**ARC-001** · convention-hall/exterior · object · high confidence · quote confirmed

Convention Hall is a 650 by 350 foot building on the Boardwalk. Its public front is a two-storey block clad in cut limestone, with a curving limestone colonnade (the exedra) reaching toward the beach. Behind it rises the huge arched main hall, clad in brick.

> "a vast 650-foot by 350-foot structure built in 1926-29 … the 2-story, limestone-clad front block of Convention Hall, backed by the immense brick-clad arched volume of the main hall"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Model the hall as a pale limestone two-storey front with a curved colonnade, and a taller brick barrel-vault mass behind it. (buildings, boardwalk)
- Data: `{"length_ft": 650, "width_ft": 350, "front_block_storeys": 2, "front_cladding": "cut limestone", "main_hall_cladding": "brick"}`
- Note: Under construction in 1927; finished and opened May 1929.


**ARC-052** · convention-hall/facade-inscription · term · medium confidence · quote confirmed

The front of Convention Hall carries an inscription that calls it a permanent monument, conceived as a tribute to the ideals of Atlantic City, built by its citizens and dedicated to recreation, social progress and industrial achievements.

> "A PERMANENT MONUMENT-CONCEIVED AS A TRIBUTE TO THE IDEALS OF ATLANTIC CITY-BUILT BY ITS CITIZENS AND DEDICATED TO RECREATION, SOCIAL PROGRESS, AND INDUSTRIAL ACHIEVEMENTS."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929; inscription recorded 1992 · Place: atlantic-city · Basis: stated
- To build with: Carve this text in capitals across the limestone front of Convention Hall as its dedication. (buildings, signs)
- Data: `{"text": "A PERMANENT MONUMENT - CONCEIVED AS A TRIBUTE TO THE IDEALS OF ATLANTIC CITY - BUILT BY ITS CITIZENS AND DEDICATED TO RECREATION, SOCIAL PROGRESS, AND INDUSTRIAL ACHIEVEMENTS", "where": "facade", "letters": "capitals"}`
- Note: Recorded in 1992; the survey does not say what year it was cut, but it describes it as part of the facade, so it is treated as original (1929). It does not say where on the front it sits.


**ARC-002** · convention-hall/ornament · object · high confidence · quote confirmed

The hall's limestone is carved in a Lombard Romanesque manner with Assyrian-style capitals, and its upper panels carry stone seahorses, porpoises, shells and crustaceans. Roofs on the front and the bath houses are tile.

> "Stone seahorses, porpoises, shells, and crustaceans are set into panels on the upper surfaces. The architectural forms are somewhat Mediterranean, with tile roofs, shallow corbels"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Use sea-creature relief panels on the pale stone, with tile-edged roofs, for the hall front and the end bath houses. (buildings, signs)
- Data: `{"style": "Lombard Romanesque with Neo-Assyrian capitals", "motifs": ["seahorses", "porpoises", "shells", "crustaceans"], "roof": "tile"}`


**ARC-054** · convention-hall/size-and-capacity · number · medium confidence · quote confirmed

Convention Hall covers seven acres and had the world's biggest stage and largest pipe organ. According to the survey, 40,000 people could attend an event, with 30,000 seated on the main floor and 10,000 in the mezzanine. It was the largest building in the world without roof posts or pillars when built.

> "It covers seven acres, had the world's biggest stage, and largest pipe organ.5 40,000 people could attend an event in the Great Hall--30,000 seated on the Hall's floor, and 10,000 in the mezzanine."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Make the hall a vast open floor with a balcony ringing it, big enough that people look tiny inside. (buildings, audio)
- Data: `{"area_acres": 7, "capacity": 40000, "floor_seats": 30000, "mezzanine": 10000}`
- Note: The attendance figure is the survey's own; the ASCE page and the landmark form (ARC-001, ARC-004) give floor and roof measurements instead. The footnote number '5' is part of the quote as printed.


**ARC-004** · convention-hall/structure · number · medium confidence · quote confirmed

The main hall roof is 488 feet long by 288 feet wide with a ceiling 137 feet high, carried on three three-hinged truss arches spanning 350 feet. The job used 12,000 tons of structural steel and 10,000,000 bricks.

> "The roof of the main hall, which is 488 feet long by 288 feet wide with a ceiling height of 137 feet, is supported by three of the largest three-hinged truss arches ever built in a permanent structure"
> Atlantic City Municipal Convention Hall, American Society of Civil Engineers, undated page (scholarly) <https://asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/atlantic-city-municipal-convention-hall>

- Years: 1929, 1989 · Period: built 1926 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Scale the great vault to about 137 ft inside height; the roof is about 488 by 288 ft. (buildings)
- Data: `{"roof_length_ft": 488, "roof_width_ft": 288, "ceiling_height_ft": 137, "arch_clear_span_ft": 350, "structural_steel_tons": 12000, "bricks": 10000000, "cost_usd": 15000000}`
- Note: Other sources give different clear-floor figures (for example 456 by 310 ft); this is the ASCE landmark text.


**ARC-006** · hotels/blenheim/form · object · high confidence · quote confirmed

The Blenheim's long bar of rooms splits at the ocean end into two wings spreading at 45 degrees; where they meet stands a great concrete dome on giant ribs, and the wings end in roof terraces, each capped with a small domed round pavilion. A copper-roofed domed ballroom sat in front.

> "The long bar splits at the ocean end into two wings that spread out at 45° angles to the original axis. Crowning the intersection of the two short wings is a great concrete dome, supported on giant concrete ribs"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: built 1906; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Model the Blenheim as a long bar with a splayed V of two wings at the sea end and one ribbed dome at their junction. (buildings, lighting)
- Data: `{"wing_angle_deg": 45, "dome": "concrete on ribs", "ballroom_roof": "copper"}`
- Note: The Marlborough-Blenheim itself is already in the project notes; this adds the form, material and ornament.


**ARC-005** · hotels/blenheim/ornament · object · high confidence · quote confirmed

The Blenheim was dressed in glazed colour and sea creatures: terra cotta panels of sea foam, seaweed, lobsters, shellfish and seahorses sat on the pylon-like chimney stacks at the front, dolphins leaned on the terra cotta pier caps, and panels of Mercer tile added more colour.

> "Sea foam, sea weed, lobsters, shellfish and seahorses were imaginatively combined into large decorative panels embellishing the pylon-like chimney stacks that served the guest rooms at the front of the hotel. Dolphins, with heads down and crisscrossed tails wagging above, lean against terra cotta pier caps"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: built 1906; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Cover the Blenheim front with glazed sea-creature panels and bands of coloured tile set into a concrete frame. (buildings, signs)
- Data: `{"materials": ["terra cotta", "Mercer tile", "reinforced concrete"], "motifs": ["seahorses", "lobsters", "dolphins", "shellfish", "seaweed"]}`


**ARC-047** · hotels/boardwalk-hotels/count-and-frame-behind · fact · medium confidence · quote confirmed

No more than about 30 hotels ever had a Boardwalk address, even though hotels dominated the skyline; behind the grand masonry Boardwalk front, the streets inland held older frame buildings: small hotels, boarding houses, restaurants and saloons.

> "there were never more than 30 with Boardwalk addresses … older frame buildings—the small hotels, boarding houses, restaurants, and saloons—lay behind the Boardwalk's grand masonry facade"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1930s description of the 1920s city (WPA Guide via 1992 survey) · Place: atlantic-city · Basis: inferred
- To build with: Build the oceanfront as a thin wall of 30 big masonry hotels, and put older wood-frame boarding houses, small hotels, restaurants and saloons one or two streets back. (buildings, street, boardwalk)
- Data: `{"max_boardwalk_hotels": 30, "inland_buildings": "older frame small hotels, boarding houses, restaurants, saloons"}`
- Note: The WPA Guide was published in 1939; it is applied to 1927 and 1929 by inference, because the hotel giants were already in place by 1929 and the frame buildings were older. The 'never more than 30' count is the survey's own.


**ARC-007** · hotels/boardwalk/solarium · object · high confidence · quote confirmed

The Blenheim introduced a solarium raised above the Boardwalk-level shops, a deck from which guests looked down on the beach and the passing crowd; its curving arms stretched toward the Boardwalk, and the page says its influence on later Atlantic City hotels was as significant as that of the facade.

> "the gracious solarium above boardwalk level shops. From its deck, the hotel guest could view the beach and the passing boardwalk scene"
> Blenheim Hotel, Ohio Avenue & Boardwalk (HABS NJ-864), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>
> also: "whose impact on later Atlantic City hotels was as significant as that of the facade" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>
> also: "it has curving arms that extend toward the Boardwalk" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0002/data/nj0002data.pdf>

- Years: 1927, 1929 · Period: 1906 onward; standing 1927 · Place: atlantic-city · Basis: stated
- To build with: Give boardwalk hotels a shop row at Boardwalk level with a glazed sun deck on top, full of seated guests. (buildings, boardwalk, people.mix)
- Data: `{"feature": "solarium deck above Boardwalk-level shops"}`
- Note: The page says the arms of the solarium and sundeck extending towards the Boardwalk have roots in the neighbouring Brighton Casino, so the arms themselves are not new with the Blenheim; what the page calls new is the solarium above the Boardwalk-level shops.


**ARC-011** · hotels/chalfonte · fact · high confidence · quote confirmed

The 1904 Chalfonte was Atlantic City's first tall, iron-frame fireproof hotel; its frame had already reached the eighth storey by 26 February 1904, after which it was clad in brick. In 1927 and 1929 it stood beside the much larger, still-growing Haddon Hall.

> "in 1904 constructed Atlantic City's first tall, iron frame hotel … By February 26, (photocopy #47), the iron frame has reached the eighth story"
> Chalfonte House (HABS NJ-869), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0800/nj0889/data/nj0889data.pdf>

- Years: 1927, 1929 · Period: built 1904; standing 1927 and 1929 · Place: atlantic-city · Basis: stated
- To build with: Place the eight-storey brick Chalfonte beside the taller Haddon Hall; it is the older, lower, plainer neighbour. (buildings)
- Data: `{"storeys_frame_by_1904-02-26": 8, "frame": "iron", "cladding": "brick"}`
- Note: The later 1920s growth of Haddon Hall is in a separate record. Brick cladding is stated elsewhere on the same HABS page ("the bricks for cladding").


**ARC-010** · hotels/chalfonte-haddon-hall · event · high confidence · quote confirmed

Haddon Hall grew in the 1920s into a giant Boardwalk hotel next to the Chalfonte: an arcade on the Boardwalk in 1920, an eleven-storey Boardwalk wing two years later, an eleven-storey Mansion Avenue wing in 1925, and completion in 1929. It then dwarfed the older Chalfonte.

> "its eleven story boardwalk wing opened. This was followed by the eleven story Mansion Avenue wing … in 1929 Haddon Hall was completed"
> Chalfonte House (HABS NJ-869), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0800/nj0889/data/nj0889data.pdf>

- Years: 1927, 1929 · Period: 1920 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Show Haddon Hall as a tall, still-growing block at North Carolina Avenue in 1927 and as a finished, much larger hotel by late 1929. (buildings, map)
- Data: `{"boardwalk_wing_storeys": 11, "mansion_avenue_wing_storeys": 11, "completed": 1929}`
- Note: The page text reads l920 and l925 for 1920 and 1925 (scan errors). Dates 1920, 1922 and 1925 are the researcher's reading of these.


**ARC-058** · hotels/claridge/design-and-height · object · high confidence · quote confirmed

The Claridge opened in 1930 as a 24-storey tower about 370 feet high, nicknamed 'The Skyscraper by the Sea' for its Manhattan-inspired design; Wikipedia adds that its tall, slick, slender look gave it the nickname. In late October 1929 it was not yet open, so it would have been a rising steel-and-brick tower beside Brighton Park.

> "Opening its doors in 1930 amidst the Great Depression, this 24-story marvel soared 370 feet high, earning the nickname "The Skyscraper by the Sea" for its Manhattan-inspired design."
> Our History - The Claridge Hotel, The Claridge Hotel (hotel's own website), 2025 (official) <https://claridge.com/history>
> also: "Due to the Claridge's tall, slick, slender appearance it gained the nickname “The Skyscraper By The Sea"." <https://en.wikipedia.org/wiki/Claridge_Hotel_and_Casino>

- Years: 1929, now · Period: built 1929 to 1930, opened 1930; standing today · Place: atlantic-city · Basis: stated
- To build with: In 1929 raise a slim 24-storey, 370 ft tower with setbacks at the Park Place and Indiana Avenue end of Brighton Park, still unfinished or just topped out; today it is the surviving 'skyscraper by the sea'. (buildings)
- Data: `{"storeys": 24, "height_ft": 370, "opened": "1930", "nickname": "The Skyscraper by the Sea", "contractor": "John McShain"}`
- Note: Opening is said to be 1930 (the Wikipedia infobox says December 1930), so 1929 is a construction-phase inference; no source read says what stage the building was at in late October 1929. The hotel's own site calls McShain a contractor; the Wikipedia article calls him an architect.


**ARC-048** · hotels/construction-history/wood-to-masonry · fact · medium confidence · quote confirmed

Atlantic City stayed a wood-frame city, a colourful 'fairyland' of jigsaw scrollwork, until the end of the 1800s. The first brick hotel came in 1892, the first brick hotels on the Boardwalk in 1899 and the first reinforced-concrete hotel in 1906; the big hotels (Chalfonte-Haddon Hall, Claridge, Traymore, Marlborough-Blenheim) were built or rebuilt between 1900 and 1930.

> "Atlantic City remained a wood-frame city, a "fairyland" of jigsaw, scrollwork, and color … Only in 1892 did the city witness its first brick hotel, in 1899 the first brick hotels on the Boardwalk, and in 1906, the first hotel of reinforced concrete"
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1890s to 1930 (history summarised in 1992) · Place: atlantic-city · Basis: stated
- To build with: Old streets can mix gingerbread wood hotels from the 1800s with the brick, concrete and steel giants; by 1927 and 1929 the Boardwalk front is nearly all masonry. (buildings)
- Data: `{"first_brick_hotel": 1892, "first_brick_boardwalk_hotels": 1899, "first_reinforced_concrete_hotel": 1906, "big_hotel_building_years": "1900-1930"}`
- Note: Single survey source. The survey says the Claridge dates to 1930 and the Traymore to 1915.


**ARC-049** · hotels/counts/number-of-hotels · number · medium confidence · quote confirmed

A 1992 survey lists the number of hotels in Atlantic City as 500 in 1890, 1,000 in 1912, 1,200 in 1928 and only 361 in 1948. The 1928 figure of 1,200 is the nearest count to 1927 and 1929.

> "The hotels grew as follows: 1890--500; 1912-1,000; 1928-1,200; 1948-361."
> Atlantic City Boardwalk (HABS NJ-1161), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: 1928 · Place: atlantic-city · Basis: stated
- To build with: Fill the grid with far more hotels than a modern map shows: about 1,200 in 1928, most of them small. (buildings, economy)
- Data: `{"hotels_1890": 500, "hotels_1912": 1000, "hotels_1928": 1200, "hotels_1948": 361}`
- Note: The survey cites several secondary sources for these counts and does not say how a hotel was defined (boarding houses may be counted). Use 1928 as the figure for 1927 and 1929.


**ARC-009** · hotels/dennis · object · high confidence · quote confirmed

The Dennis got a fireproof wing in 1905: six storeys plus a basement, built of brick, steel and reinforced concrete, with terra cotta over the bays and elaborate cast terra cotta on the stacked corridor-end porches. Its guest rooms were about 16 feet deep and 10 to 15 feet wide.

> "Work on the Dennis commenced in late September 1905, comprising a six story and basement wing … Terra cotta sheathed the bays of the front block. Elaborate cast terra cotta ornamented the vertical stacks of corridor-ending porches … sixteen feet deep and varying from ten to fifteen feet wide"
> Dennis Hotel, Michigan Avenue & Boardwalk (HABS NJ-862), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0003/data/nj0003data.pdf>

- Years: 1927, 1929 · Period: 1905 wing; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Pair an older shingled mansard-style block with a taller brick-and-terra-cotta fireproof wing, as at the Dennis. (buildings)
- Data: `{"new_wing_storeys": "6 + basement", "wing_year": 1905, "room_depth_ft": 16, "room_width_ft": "10 to 15"}`


**ARC-043** · hotels/dennis/1929-addition · event · high confidence · quote confirmed

In late October 1929 the Dennis was still building: a seven-storey-plus-basement addition to its Michigan Avenue wing (by Price and Walton) had been announced on 21 August 1929, in brick, steel and reinforced concrete, with new stores added at the front. A new solarium and assembly room came with it.

> "The last significant work phase occurred four years later in 1929, after Smedley's practice had ended … were asked to make a seven story and basement addition to the Michigan Avenue wing. The 21 August 1929 announcement further noted that the materials would include brick, steel and reinforced concrete"
> Dennis Hotel, Michigan Avenue & Boardwalk (HABS NJ-862), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0003/data/nj0003data.pdf>

- Years: 1929 · Period: August to autumn 1929 · Place: atlantic-city · Basis: stated
- To build with: Show scaffolding and a half-finished brick-and-steel wing on the Dennis Michigan Avenue side in the autumn of 1929. (buildings, story)
- Data: `{"storeys": "7 + basement", "announced": "1929-08-21", "materials": ["brick", "steel", "reinforced concrete"], "architect": "Price and Walton"}`
- Note: The source gives the announcement date, not the date work finished; the state of the work in late October is inferred from that and the 1929 completion.


**ARC-017** · hotels/frame-hotels/holmhurst · object · high confidence · quote confirmed

The Holmhurst on Pennsylvania Avenue (later the Hoffman House) was a large clapboard-sided wooden hotel: three storeys over a raised basement, laid out as a modified L, with a continuous two-storey porch along its west, south and east sides, on brick piers. In 1985 it was called the largest surviving frame building in Atlantic City.

> "Constructed with three stories above an above-grade basement, this building featured a continuous two story porch which faced the west, south, and east walls of the main block … Brick piers were Integral to the basement and first floor wood frame with a clapboard exterior."
> The Hoffman House (The Holmhurst Hotel), 123-131 Pennsylvania Avenue (HABS NJ-925), Historic American Buildings Survey, Library of Congress, 1985 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1016/data/nj1016data.pdf>

- Years: 1927, 1929 · Period: built before 1890, enlarged 1897 and 1912; demolished March 1985 · Place: atlantic-city · Basis: stated
- To build with: Use as the model for a big frame guest-house hotel: white clapboard, wrap-around two-storey porches, towers added later. (buildings)
- Data: `{"storeys": "3 over raised basement", "plan": "modified L", "wall": "wood frame, clapboard", "porch": "continuous, two storeys", "demolished": "March 1985"}`
- Note: Photographed and described in the 1980s; the cited design dates from before 1890 with additions to 1912, so it stands for the 1927 and 1929 frame hotels, not for a 1927 survey.


**ARC-008** · hotels/marlborough · object · high confidence · quote confirmed

The 1902 Marlborough was a chateau-style shingle hotel: rough-faced stone walls on the lower storeys, wood-frame walls above covered in red slate shingles in decorative patterns, and a three-storey pyramidal roof with big dormers. A stone arcade carried the porches, and lawns ran down to the Boardwalk.

> "Quarry faced ashlar masonry bearing walls sheathed the lower stories … the frame walls were covered with red slate shingles, worked out in various decorative patterns … a three story high pyramidal roof, rhythmically articulated by great dormers"
> Marlborough Hotel, Boardwalk at Park Place (HABS NJ-863), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, written 1970s to 1980s (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj0000/nj0004/data/nj0004data.pdf>

- Years: 1927, 1929 · Period: built 1902; standing 1927 to 1978 · Place: atlantic-city · Basis: stated
- To build with: Draw the Marlborough as a red-shingled, steep-roofed mansion with a stone base, in contrast to its tiled concrete neighbour. (buildings)
- Data: `{"lower_walls": "quarry-faced ashlar stone", "upper_walls": "red slate shingles", "roof": "three-storey pyramidal roof with large dormers"}`


**ARC-012** · hotels/seaside · object · high confidence · quote confirmed

The Seaside Hotel's 1926 to 1927 towers (Lockwood, Greene) were a steel-frame L-shaped block faced in yellow brick with terra cotta belt courses and tiers of bay windows. The parapet carried finials and ceramic roof tiles, with panels of blue, green, orange and yellow tile under the upper windows and near the cornice.

> "Yellow brick exterior walls with terra cotta belt courses and tiers of bay windows. There is a parapet decorated with finials and ceramic roof tiles. Panels of blue, green, orange, and yellow tile are placed under the windows on the upper floors and near the cornice"
> Seaside Hotel, Pennsylvania Avenue & Boardwalk (HABS NJ-938), architectural data form, Historic American Buildings Survey, Library of Congress, 1982 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1067/data/nj1067data.pdf>

- Years: 1927, 1929 · Period: tower additions 1926 to 1927 · Place: atlantic-city · Basis: stated
- To build with: Use yellow brick with multicoloured tile panels and a finial-topped parapet for the Seaside, Pennsylvania Avenue at the Boardwalk. (buildings)
- Data: `{"frame": "steel", "walls": "yellow brick", "trim": "terra cotta belt courses", "tile_panel_colors": ["blue", "green", "orange", "yellow"], "plan": "L"}`
- Note: Form written in 1982 after the 1950s changes; the colours described are the 1926 to 1927 design (the lower arcades were later covered).


**ARC-016** · hotels/shelburne/1926-tower · object · high confidence · quote confirmed

The Shelburne's 1926 centre section (Warren and Wetmore) rose twelve storeys: a two-storey base, eight floors with a seven-storey oriel in every other bay, an entablature as the eleventh floor, then a penthouse of pedimented pavilions with a balustrade and urns, and a narrow cupola with Corinthian columns ending in a metal spire. A limestone arcade fronted the Boardwalk.

> "The 12-story center section, designed by Warren and Wetmore of New York City, was built in 1926 … The tower/cupola is a tall narrow pavilion, with Corinthian columns framing its side openings … the whole terminates in an elaborate metal spire. The limestone arcade which fronted the Boardwalk"
> The Shelburne Hotel, Michigan Avenue & Boardwalk (HABS NJ-929), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, c. 1981 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1064/data/nj1064data.pdf>

- Years: 1927, 1929 · Period: 1926 section; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Give the Shelburne a twelve-storey stepped crown: a pavilioned penthouse, a slim columned cupola and a spire, over a pale arcade at Boardwalk level. (buildings, boardwalk)
- Data: `{"storeys": 12, "architect": "Warren and Wetmore", "year": 1926, "crown": "penthouse, cupola, metal spire", "boardwalk_front": "limestone arcade"}`


**ARC-015** · hotels/shelburne/front-section · object · high confidence · quote confirmed

The Shelburne's 1922 Boardwalk-side section was a nine-storey Georgian Revival block of brick and limestone over a steel frame, five bays wide and nine deep. A two-storey base carried five floors up to a heavy cornice with one more storey above as a parapet; the centre bays formed a pavilion with brick pilasters and a rounded pediment bearing a coat of arms.

> "constructed of brick and limestone over a steel frame, and is Georgian revival in style, the front (1922) section is five bays wide and nine bays deep, rising from a two-story base five floors to an elaborate cornice"
> The Shelburne Hotel, Michigan Avenue & Boardwalk (HABS NJ-929), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, c. 1981 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1064/data/nj1064data.pdf>

- Years: 1927, 1929 · Period: 1922 front section; standing 1927 to 1979 · Place: atlantic-city · Basis: stated
- To build with: Draw the Shelburne front as a red-brown brick Georgian block with limestone trim, a central pedimented pavilion and a heavy cornice. (buildings)
- Data: `{"storeys": 9, "bays": "5 wide x 9 deep", "materials": ["brick", "limestone"], "frame": "steel", "style": "Georgian Revival", "year": 1922}`


**ARC-055** · hotels/traymore/1915-building · object · medium confidence · quote confirmed

The Traymore Hotel, at Illinois Avenue and the Boardwalk, was rebuilt as a massive concrete hotel in 1914 to 1915 by the architects Price and McLanahan: tan brick walls capped by yellow-tiled domes, wings jutting toward the ocean so more rooms had sea views. It opened in June 1915 and was the city's architectural showpiece.

> "Built with tan brick and capped by yellow-tiled domes, the Traymore instantly became the city's architectural showpiece when it opened in June 1915."
> Traymore Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Traymore_Hotel>
> also: "the Claridge (1930), The Traymore (1915), and The Marlborough-Blenheim" <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1459/data/nj1459data.pdf>

- Years: 1927, 1929 · Period: built 1914 to 1915; standing until 1972 · Place: atlantic-city · Basis: stated
- To build with: Draw the Traymore as a tan-brick block with winged arms toward the sea and yellow glazed domes on top, at Illinois Avenue. (buildings)
- Data: `{"architects": "Price and McLanahan", "opened": "June 1915", "wall_colour": "tan brick", "roof": "yellow-tiled domes", "frame": "concrete", "address": "Illinois Avenue and Boardwalk", "demolished": 1972}`
- Note: Wikipedia only. The page does not give the storey count of the 1915 building in its text (the infobox says 24), and it does not name the architectural style in prose (the infobox says Art Deco, which does not fit a 1915 design). The 1936 and 1930 photographs on the page are the best check on the profile.


**ARC-056** · hotels/traymore/bathroom-fittings · object · medium confidence · quote confirmed

Every bathtub in the Traymore had four faucets: hot and cold city water and hot and cold ocean (salt) water, with a fifth faucet at the sink for ice water. The hotel was also called 'the Taj Mahal of Atlantic City' in 1924.

> "The Traymore featured four faucets in every bathtub: hot and cold city water, hot and cold ocean water. There was a fifth faucet in the sink for ice water."
> Traymore Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Traymore_Hotel>

- Years: 1927, 1929 · Period: 1915 to the 1960s (not dated more closely) · Place: atlantic-city · Basis: inferred
- To build with: A guest bathroom detail for a luxury Boardwalk hotel: a tub with four brass taps (two labelled for sea water) and an extra tap at the sink for ice water. (buildings, story)
- Data: `{"bathtub_taps": 4, "sink_taps": 1, "seawater": "hot and cold", "nickname_1924": "the Taj Mahal of Atlantic City"}`
- Note: The page does not date the fittings; they are placed in the 1915-onward Expansion section, so 1927 and 1929 are inferred. Other hotels also advertised sea-water baths, but that is not in this source.


**ARC-031** · lots/standard-lot-size · number · medium confidence · quote confirmed

On the block of Pacific Avenue at Tennessee Avenue, eleven platted lots each 25 feet wide by 150 feet deep make a site 275 by 150 feet; the church there sits about 12 feet back from the curb. This gives a working size for a single city lot.

> "It occupies four of the eleven 25' wide x 150' deep lots which comprise the 275' wide x 150' deep site"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: platted lots; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Cut city blocks into 25 ft by 150 ft lots; a church or hotel may take several side by side. (buildings, map, street)
- Data: `{"lot_width_ft": 25, "lot_depth_ft": 150, "site_ft": "275 x 150", "setback_ft": 12}`
- Note: This is one block, not a citywide rule; it is useful as a typical Atlantic City lot size, which is inferred.


**ARC-032** · piers/garden-pier · object · medium confidence · quote confirmed

Garden Pier, opened 19 July 1913 in the quieter uptown area, had red-tiled roofs, Ionic-style buildings and landscaped gardens that gave it a formal look. Its centrepiece was B.F. Keith's Theatre, and one of the city's biggest ballrooms stood on it.

> "The red-tiled roofs and Ionic architecture style of the buildings and the beautifully landscaped gardens gave the pier a formal appearance which attracted an upscale crowd. The centerpiece of Garden Pier was the stately B.F. Keith's Theatre"
> 100 Years of the Garden Pier, Atlantic City Free Public Library, Atlantic City Experience, 2013 (official) <https://www.atlanticcityexperience.org/atlantic-city-experience-100-years-of-the-garden-pier.html>

- Years: 1927, 1929 · Period: opened 1913; 1920s · Place: atlantic-city · Basis: stated
- To build with: Make Garden Pier the quiet, formal pier: low red-tile roofs, columns and planted gardens, with a theatre block in the middle. (piers, buildings)
- Data: `{"opened": "1913-07-19", "roof": "red tile", "style": "Ionic", "centerpiece": "B.F. Keith's Theatre"}`
- Note: Description comes from a modern library page about the pier from 1913; used for 1927 and 1929 as the design was unchanged in those years (inferred).


**ARC-014** · piers/steel-pier · event · high confidence · quote confirmed

By the end of 1929 the Steel Pier had gained three theatres (1928) and a fourth (1929), a rebuilt, enlarged music hall, and a longer deck that reached 1,780 feet into the ocean.

> "In 1928, Gravatt added three theaters to the pier … he rebuilt and enlarged the music hall and lengthened the pier to 1,780 feet."
> Steel Pier (HAER NJ-64), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1986 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1000/nj1065/data/nj1065data.pdf>

- Years: 1929 · Period: 1928 to 1929 · Place: atlantic-city · Basis: stated
- To build with: For 1929, lengthen the pier by about 280 ft over 1927 and crowd it with four theatre buildings. (piers, buildings)
- Data: `{"length_ft": 1780, "theaters_added": "3 in 1928, 1 in 1929"}`
- Note: The page gives only the year 1929 for the fourth theatre, the rebuilt music hall and the lengthening to 1,780 feet, so they may not all have been finished by late October.


**ARC-028** · theatres/boardwalk-facades/apollo · object · medium confidence · quote confirmed

A 1929 pen-and-ink elevation of Nixon's Apollo Theatre (Boardwalk and New York Avenue) shows a four-storey front with four pedimented gables in a row across the top, a conical-roofed corner turret on the right, and a continuous band of ground-floor shops, with a taller stage house rising behind.

> "Drawing of theater facade."
> [Nixon's Apollo Theatre, Boardwalk and New York Ave., Atlantic City, New Jersey] / AFD 1929, Library of Congress, Prints and Photographs Division, 1929 (catalog) <https://www.loc.gov/item/2005676700/>

- Years: 1927, 1929 · Period: sketch dated 1929; theatre in use by 1926 · Place: atlantic-city · Basis: observed
- To build with: Give the Apollo four small gables over a shop row with a turreted corner and a big blank stage house behind. (buildings, signs, boardwalk)
- Data: `{"viewed": "https://tile.loc.gov/storage-services/service/pnp/cph/3c30000/3c34000/3c34900/3c34971r.jpg", "rights": "LOC: publication may be restricted; ADE Drawings", "artist": "Anthony F. Dumas", "gables": 4}`
- Note: A visitor's sketch; its own caption says the writer saw a show there in March 1926, so the theatre was operating before 1927, but the exact 1927 look is inferred.


**ARC-029** · theatres/boardwalk-facades/globe · object · low confidence · quote confirmed

A 1930 pen-and-ink elevation of the Globe Theatre (formerly New Nixon's) shows a low two-storey Boardwalk front: a big arched entrance with a radiating fanlight and a GLOBE sign flanked by two mask medallions, shops either side, bay windows on the wings under long eaves, and a tall blank stage house with a lattice water tower behind.

> "Drawing of theater facade."
> [Globe Theatre (New Nixon's Theatre), Boardwalk, Atlantic City, New Jersey] / AFD 1930, Library of Congress, Prints and Photographs Division, 1930 (catalog) <https://www.loc.gov/item/2005676748/>

- Years: 1929 · Period: sketch dated 1930; formerly New Nixon's Theatre · Place: atlantic-city · Basis: observed
- To build with: A low arched-entrance picture house on the Boardwalk with a tall plain fly tower behind it. (buildings, signs, boardwalk)
- Data: `{"viewed": "https://tile.loc.gov/storage-services/service/pnp/cph/3c30000/3c34000/3c34900/3c34973r.jpg", "rights": "LOC: publication may be restricted; ADE Drawings", "artist": "Anthony F. Dumas"}`
- Note: Dated 1930, a year after the 1929 season; the New Nixon's name suggests the same building stood in 1929, but this is inferred. Hand sketch.


**ARC-027** · theatres/boardwalk-facades/savoy-dunlop · object · medium confidence · quote confirmed

A 1928 pen-and-ink elevation shows the Savoy Theatre and Hotel Dunlop at the Boardwalk and Ocean Avenue as a five-storey front with a tall conical-roofed corner tower on the left (with flagpole and a vertical HOTEL DUNLOP sign), a small pyramid-roofed turret on the right, a row of arched windows under the cornice and SAVOY THEATRE signs over the ground-floor shops.

> "Drawing of theater and hotel facade."
> [Savoy Theatre and Hotel Dunlop, Boardwalk and Ocean Ave., Atlantic City, New Jersey] / AFD 1928, Library of Congress, Prints and Photographs Division, 1928 (catalog) <https://www.loc.gov/item/2005676724/>

- Years: 1927, 1929 · Period: sketch dated 1928; building standing 1927 to 1929 · Place: atlantic-city · Basis: observed
- To build with: Use as the model for a narrow Boardwalk hotel-and-theatre block: corner towers, an arched top-floor window row and vertical hotel signs. (buildings, signs, boardwalk)
- Data: `{"viewed": "https://tile.loc.gov/storage-services/service/pnp/cph/3c30000/3c34000/3c34900/3c34969r.jpg", "rights": "LOC: publication may be restricted; Architecture, Design, and Engineering (ADE) Drawings, call number ADE 11 - Dumas, no. 148", "artist": "Anthony F. Dumas", "storeys": 5}`
- Note: A visitor's travel sketch, so proportions are approximate.


**ARC-040** · theatres/warner · object · medium confidence · quote confirmed

The Warner Theatre, a Warner Bros. movie palace by the Philadelphia firm Hoffman-Henon that opened on the Boardwalk in June 1929 on the site of the old Great Northern Opera House, had a Spanish-Moorish "atmospheric" auditorium and a Venetian-style lobby; it seated about 4,270.

> "Designed by Philadelphia architectural firm Hoffman-Henon Co. and commissioned by Warner Bros. Pictures, the Warner Theatre opened in June 1929 on the boardwalk … The venue was built in a Spanish Moorish-Atmospheric style in the auditorium and a Venetian-style lobby."
> Warner Theatre (Atlantic City, New Jersey), Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Warner_Theatre_(Atlantic_City,_New_Jersey)>

- Years: 1929 · Period: opened June 1929 · Place: atlantic-city · Basis: stated
- To build with: A brand-new 1929 movie palace on the Boardwalk at about Pennsylvania Avenue, with a big studio-name sign (invent the studio's name), still the newest big show house in October 1929. (buildings, signs, story)
- Data: `{"opened": "1929-06", "architect": "Hoffman-Henon Co.", "capacity": 4270, "auditorium_style": "Spanish Moorish atmospheric", "lobby_style": "Venetian"}`
- Note: Wikipedia says most of the building was demolished in the 1960s; other web sources say 1979 for the casino car park. The Boardwalk facade survived.


## 1989, summer (21)


**ARC-044** · casinos/ballys-park-place/1989-tower · object · medium confidence · quote confirmed

In 1989 Bally's Park Place built a new 750-room hotel tower in a modern style with a light pink glass exterior; at about 375 feet it was briefly the tallest building in Atlantic City (1989 to 1990) until the Taj Mahal passed it.

> "In 1989, Bally constructed a 750-room hotel tower in a modern style, with an exterior of light pink glass … Tallest Building in Atlantic City 1989—1990 375 ft"
> Bally's Atlantic City, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Bally%27s_Atlantic_City>

- Years: 1989 · Period: 1989 · Place: atlantic-city · Basis: stated
- To build with: A pale pink-glass tower of about 375 ft rising beside the old Dennis hotel at Park Place, new or just finished in 1989. (buildings, lighting, map)
- Data: `{"rooms": 750, "height_ft": 375, "exterior": "light pink glass", "tallest_in_city": "1989 to 1990"}`
- Note: The page does not say what month the tower opened, so in summer 1989 it may still have been under construction. The 375 ft figure is from the page's succession box.


**ARC-045** · casinos/ballys-park-place/dennis-hotel · fact · medium confidence · quote confirmed

When Bally's Park Place opened on 30 December 1979 on the cleared Marlborough-Blenheim site, the old Dennis Hotel (built in stages 1906 to 1929) was renovated and kept as its hotel; the Dennis was still part of Bally's in 1989, before the new tower.

> "On December 30, 1979, the casino opened with the newly renovated Dennis serving as its hotel."
> Bally's Atlantic City, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Bally%27s_Atlantic_City>

- Years: 1989 · Period: 1979 onward · Place: atlantic-city · Basis: stated
- To build with: In 1989 the one surviving old hotel at Park Place is the Dennis, tied into the casino; the domed Marlborough-Blenheim next door is gone. (buildings, boardwalk)
- Data: `{"casino_opened": "1979-12-30", "retained_building": "Dennis Hotel (1906 to 1929)"}`
- Note: Whether the Dennis was still in use as guest rooms in 1989 is inferred from the page, which says it served as the hotel until the new tower could be built.


**ARC-038** · casinos/caesars/1989-exterior · object · medium confidence · quote confirmed

Caesars (then Boardwalk Regency) was a rebuilt Howard Johnson's motor hotel: an 11-storey, 425-room block with seven floors added in 1978 to 1979, and until the Roman theme was added to the outside from the late 1990s its exterior had an Art Deco look. In 1989 it was not yet dressed in Roman columns.

> "The Howard Johnson's Regency Motor Hotel first opened in 1966. In 1977, Caesars purchased the hotel and announced it would renovate the 11-story, 425-room structure and add seven floors to the building … Caesars expanded the Roman theme to the exterior, which originally had an art deco look."
> Caesars Atlantic City, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Caesars_Atlantic_City>

- Years: 1989 · Period: 1966 hotel; casino 1979; Roman facades added 1990s to 2008 · Place: atlantic-city · Basis: inferred
- To build with: Draw the 1989 Caesars as an 18-storey, plain Art Deco-ish slab with a big marquee, not a Roman palace. (buildings, signs)
- Data: `{"original_storeys": 11, "original_rooms": 425, "added_floors": 7, "opened": "1979-06-26"}`
- Note: The Wikipedia text says the Roman exterior came in the late 1990s and 2000s; that it was Art Deco in 1989 is inferred.


**ARC-036** · casinos/resorts/conversion · event · medium confidence · quote confirmed

Resorts, the first casino (opened 26 May 1978), reused the 1920s Haddon Hall hotel on the Boardwalk: the older, smaller Chalfonte building was closed, cutting the combined 1,000 rooms to 566, and the casino, restaurants, shops and a showroom went into space inside Haddon Hall.

> "Resorts International reduced the 1,000 rooms at Chalfonte-Haddon Hall to 566 by closing the older, smaller Chalfonte building … The Haddon Hall was easier to convert, and space was available in the building to allow for a casino, restaurants, shops and a showroom."
> Resorts Casino Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Resorts_Casino_Hotel>

- Years: 1989 · Period: converted 1976 to 1978; casino open 1978 onward · Place: atlantic-city · Basis: stated
- To build with: In 1989 Resorts is a 1920s hotel block with a casino in its base, and a shut older Chalfonte building beside it. (buildings, boardwalk)
- Data: `{"opened": "1978-05-26", "rooms_before": 1000, "rooms_after": 566, "closed_building": "Chalfonte"}`
- Note: Rooms figure is for 1978; the 1989 count may differ.


**ARC-020** · casinos/taj-mahal/construction · event · medium confidence · quote confirmed

Trump took over the half-built Taj Mahal project in August 1988 and the contractor spent $400 million in just 15 months finishing it, so in summer 1989 the building was in its final, busiest year of construction.

> "taking over the project in August 1988 and spending $400 million in just 15 months"
> Trump Taj Mahal opening in 1990: 'It's beautiful, but it's too large', The Philadelphia Inquirer (archive, republished 2016), 1990 (republished 2016-08-03) (journalism) <https://www.inquirer.com/philly/business/tourism_casinos/Archives_Trump_Taj_Mahal_Donald_Trump_Atlantic_City_1990_Opening.html>

- Years: 1989 · Period: August 1988 to April 1990 · Place: atlantic-city · Basis: stated
- To build with: Show cranes, scaffolding and hoardings around the Taj site on the Boardwalk in summer 1989. (buildings, story, street)
- Data: `{"takeover": "1988-08", "spend_usd": 400000000, "months": 15}`
- Note: The quote describes the builder who constructed the Taj for Trump; the inference that summer 1989 fell inside this window is arithmetic.


**ARC-019** · casinos/taj-mahal/exterior · object · medium confidence · quote confirmed

The Trump Taj Mahal, being finished through 1989 and opened April 1990, ran about three football fields along the Boardwalk. It was an essentially white building topped with scores of onion domes or minarets, most painted in purple, pink, emerald green and gold stripes.

> "Outside, the structure is almost cartoonish - three football fields long fronting the Boardwalk, an essentially white building with scores of onion domes or minarets, most painted with candy-colored purple, pink, emerald green and gold stripes"
> Trump Taj Mahal opening in 1990: 'It's beautiful, but it's too large', The Philadelphia Inquirer (archive, republished 2016), 1990 (republished 2016-08-03) (journalism) <https://www.inquirer.com/philly/business/tourism_casinos/Archives_Trump_Taj_Mahal_Donald_Trump_Atlantic_City_1990_Opening.html>

- Years: 1989 · Period: finished early 1990; built 1988 to 1990 · Place: atlantic-city · Basis: inferred
- To build with: In summer 1989 draw the Taj at the north end of the Boardwalk as a vast white block bristling with striped onion domes, partly under construction. (buildings, lighting, signs)
- Data: `{"frontage": "about three football fields", "base_color": "white", "dome_colors": ["purple", "pink", "emerald green", "gold"], "floor_area_sqft": 4200000, "site_acres": 17}`
- Note: The description is from the April 1990 opening. The same article says the builder took over in August 1988 and spent $400 million in 15 months, so the exterior was largely complete by autumn 1989; the exact state in summer 1989 is inferred.


**ARC-025** · casinos/trump-plaza/1989-expansion · event · medium confidence · quote confirmed

In 1989 Trump paid $62 million for the unfinished Penthouse Boardwalk casino next to Trump Plaza, which included a hotel tower that had been a Holiday Inn and a parking lot; he also bought the bankrupt Atlantis, which stood across the Convention Hall from the Plaza, and renamed it Trump Regency.

> "In 1989, Trump paid $62 million to purchase the neighboring, unfinished Penthouse Boardwalk Hotel and Casino, including a hotel tower that had formerly been a Holiday Inn, and a nearby parking lot"
> Trump Plaza Hotel and Casino, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Trump_Plaza_Hotel_and_Casino>

- Years: 1989 · Period: 1989 · Place: atlantic-city · Basis: stated
- To build with: Beside Trump Plaza at the Boardwalk's south end put a stalled, unfinished casino shell and a former Holiday Inn tower in 1989. (buildings, story, map)
- Data: `{"penthouse_price_usd": 62000000, "atlantis_price_usd": 63000000, "year": 1989}`


**ARC-030** · churches/st-nicholas-of-tolentine · object · high confidence · quote confirmed

St. Nicholas of Tolentine on Pacific Avenue is a Romanesque Revival church of rough-cut, light-coloured North Carolina granite on a granite foundation: 76 feet wide by 150 deep, cruciform, with twin 120-foot towers flanking an 85-foot gabled front with three round-arched doors, under a red terra cotta tile roof with tile crestings and copper gutters.

> "built in 1905 with an addition in 1935, is a Romanesque Revival style church erected in rough-cut, light-colored North Carolina granite on a granite foundation … With a 76' wide x 150' deep footprint, the church is cruciform in plan and features twin 120' tall towers flanking an 85' high"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: built 1905; baptistery added 1935; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Use for a pale granite twin-towered Catholic church one block inland from the Boardwalk, with red tile roofs and round arches. (buildings)
- Data: `{"footprint_ft": "76 x 150", "tower_height_ft": 120, "front_height_ft": 85, "wall": "rough-cut light-coloured granite", "roof": "red terra cotta tile", "built": 1905, "doors": 3}`
- Note: The one-storey baptistery was added in 1935, so it should be absent from 1927 and 1929. The building survives, so the same look serves 1989 and now.


**ARC-053** · convention-hall/auditorium-colour · object · medium confidence · quote confirmed

Behind the limestone front, Convention Hall's round-arched auditorium is sheathed in variegated yellow brick laid in decorative patterns; the front has a curved limestone colonnade with a small flat-topped belvedere at each end, under a tile roof.

> "Behind the front section is the round-arched auditorium, sheathed in variegated yellow brick laid in decorative patterns. To the front of the Convention Hall is a curved colonnade composed of limestone with small, trabeated belvederes at each end."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929; description 1985 to 1992 · Place: atlantic-city · Basis: stated
- To build with: Colour the huge barrel-shaped hall behind the front a mottled yellow-buff brick, with pale limestone only on the front block and curved colonnade. (buildings)
- Data: `{"auditorium_cladding": "variegated yellow brick, decorative patterns", "front_material": "cut limestone", "colonnade": "curved limestone, belvederes at each end", "roof": "tile"}`
- Note: The national landmark form says only 'brick'; this survey adds yellow and patterned. HABS summarised the nomination form by James Charleton (1985).


**ARC-003** · convention-hall/bath-houses · object · high confidence · quote confirmed

At each end of the hall frontage stands a small public bath house, three bays by five, clad in limestone with a tile roof edge and relief panels over the doors; a short gap of Boardwalk separates each from the great stone corner piers (baldachini) of the hall.

> "public bath houses, small 3x5 bay rectangular limestone-clad buildings which are narrower on the north and south fronts. Shallow relief panels are set above their lintels, while corbel tables and tile roof edges crown their walls"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Place two small limestone bath-house blocks flanking the hall frontage, each about three by five window bays. (buildings, beach)
- Data: `{"bays": "3 x 5", "cladding": "limestone", "roof": "tile"}`


**ARC-001** · convention-hall/exterior · object · high confidence · quote confirmed

Convention Hall is a 650 by 350 foot building on the Boardwalk. Its public front is a two-storey block clad in cut limestone, with a curving limestone colonnade (the exedra) reaching toward the beach. Behind it rises the huge arched main hall, clad in brick.

> "a vast 650-foot by 350-foot structure built in 1926-29 … the 2-story, limestone-clad front block of Convention Hall, backed by the immense brick-clad arched volume of the main hall"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Model the hall as a pale limestone two-storey front with a curved colonnade, and a taller brick barrel-vault mass behind it. (buildings, boardwalk)
- Data: `{"length_ft": 650, "width_ft": 350, "front_block_storeys": 2, "front_cladding": "cut limestone", "main_hall_cladding": "brick"}`
- Note: Under construction in 1927; finished and opened May 1929.


**ARC-052** · convention-hall/facade-inscription · term · medium confidence · quote confirmed

The front of Convention Hall carries an inscription that calls it a permanent monument, conceived as a tribute to the ideals of Atlantic City, built by its citizens and dedicated to recreation, social progress and industrial achievements.

> "A PERMANENT MONUMENT-CONCEIVED AS A TRIBUTE TO THE IDEALS OF ATLANTIC CITY-BUILT BY ITS CITIZENS AND DEDICATED TO RECREATION, SOCIAL PROGRESS, AND INDUSTRIAL ACHIEVEMENTS."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929; inscription recorded 1992 · Place: atlantic-city · Basis: stated
- To build with: Carve this text in capitals across the limestone front of Convention Hall as its dedication. (buildings, signs)
- Data: `{"text": "A PERMANENT MONUMENT - CONCEIVED AS A TRIBUTE TO THE IDEALS OF ATLANTIC CITY - BUILT BY ITS CITIZENS AND DEDICATED TO RECREATION, SOCIAL PROGRESS, AND INDUSTRIAL ACHIEVEMENTS", "where": "facade", "letters": "capitals"}`
- Note: Recorded in 1992; the survey does not say what year it was cut, but it describes it as part of the facade, so it is treated as original (1929). It does not say where on the front it sits.


**ARC-002** · convention-hall/ornament · object · high confidence · quote confirmed

The hall's limestone is carved in a Lombard Romanesque manner with Assyrian-style capitals, and its upper panels carry stone seahorses, porpoises, shells and crustaceans. Roofs on the front and the bath houses are tile.

> "Stone seahorses, porpoises, shells, and crustaceans are set into panels on the upper surfaces. The architectural forms are somewhat Mediterranean, with tile roofs, shallow corbels"
> National Historic Landmark nomination: Atlantic City Convention Hall, National Park Service, 1987 (official) <https://npgallery.nps.gov/NRHP/GetAsset/NHLS/87000814_text>

- Years: 1929, 1989 · Period: built 1926 to 1929; described in 1987 · Place: atlantic-city · Basis: stated
- To build with: Use sea-creature relief panels on the pale stone, with tile-edged roofs, for the hall front and the end bath houses. (buildings, signs)
- Data: `{"style": "Lombard Romanesque with Neo-Assyrian capitals", "motifs": ["seahorses", "porpoises", "shells", "crustaceans"], "roof": "tile"}`


**ARC-054** · convention-hall/size-and-capacity · number · medium confidence · quote confirmed

Convention Hall covers seven acres and had the world's biggest stage and largest pipe organ. According to the survey, 40,000 people could attend an event, with 30,000 seated on the main floor and 10,000 in the mezzanine. It was the largest building in the world without roof posts or pillars when built.

> "It covers seven acres, had the world's biggest stage, and largest pipe organ.5 40,000 people could attend an event in the Great Hall--30,000 seated on the Hall's floor, and 10,000 in the mezzanine."
> Atlantic City Convention Hall (HABS NJ-1130), written historical and descriptive data, Historic American Buildings Survey, Library of Congress, 1992 (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1400/nj1427/data/nj1427data.pdf>

- Years: 1929, 1989 · Period: built 1926 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Make the hall a vast open floor with a balcony ringing it, big enough that people look tiny inside. (buildings, audio)
- Data: `{"area_acres": 7, "capacity": 40000, "floor_seats": 30000, "mezzanine": 10000}`
- Note: The attendance figure is the survey's own; the ASCE page and the landmark form (ARC-001, ARC-004) give floor and roof measurements instead. The footnote number '5' is part of the quote as printed.


**ARC-004** · convention-hall/structure · number · medium confidence · quote confirmed

The main hall roof is 488 feet long by 288 feet wide with a ceiling 137 feet high, carried on three three-hinged truss arches spanning 350 feet. The job used 12,000 tons of structural steel and 10,000,000 bricks.

> "The roof of the main hall, which is 488 feet long by 288 feet wide with a ceiling height of 137 feet, is supported by three of the largest three-hinged truss arches ever built in a permanent structure"
> Atlantic City Municipal Convention Hall, American Society of Civil Engineers, undated page (scholarly) <https://asce.org/about-civil-engineering/history-and-heritage/historic-landmarks/atlantic-city-municipal-convention-hall>

- Years: 1929, 1989 · Period: built 1926 to 1929 · Place: atlantic-city · Basis: stated
- To build with: Scale the great vault to about 137 ft inside height; the roof is about 488 by 288 ft. (buildings)
- Data: `{"roof_length_ft": 488, "roof_width_ft": 288, "ceiling_height_ft": 137, "arch_clear_span_ft": 350, "structural_steel_tons": 12000, "bricks": 10000000, "cost_usd": 15000000}`
- Note: Other sources give different clear-floor figures (for example 456 by 310 ft); this is the ASCE landmark text.


**ARC-060** · hotels/claridge/1988-moving-walkway · object · medium confidence · quote confirmed

In 1989 the Claridge was a London-themed casino hotel (opened as a casino in July 1981). Its elevated moving walkway, built in 1988, linked the hotel to the Boardwalk and to the neighbouring Sands, and ran until the Sands closed in 2006. The attached parking garage was not added until the 1990s.

> "An elevated moving walkway was constructed in 1988,[4] which connected the hotel to the boardwalk and with the neighboring Sands property and would stay in operation until the Sands closed in 2006. In the 1990s, a parking garage was added."
> The Claridge Hotel (Atlantic City), Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Claridge_Hotel_and_Casino>

- Years: 1989 · Period: 1981 to 1990s; walkway 1988 to 2006 · Place: atlantic-city · Basis: stated
- To build with: Draw an enclosed elevated walkway rising from the Boardwalk at the Claridge corner across to the Sands in 1989; no garage yet on Ohio Avenue. (buildings, boardwalk, street)
- Data: `{"casino_opened": "1981-07-20", "theme": "London", "walkway_built": 1988, "walkway_closed": 2006, "garage_added": "1990s"}`
- Note: Wikipedia only. The page does not describe the walkway's look (covered or open) or its height.


**ARC-057** · hotels/traymore/demolition-and-site · event · medium confidence · quote confirmed

The empty Traymore was brought down in a series of planned implosions starting 27 April 1972, and by May 1972 it was completely gone. Caesars bought the land in the late 1970s and used it as a parking lot, so in 1989 the Boardwalk site beside Park Place was a parking lot, not a building.

> "On April 27, 1972 the hotel experienced the first of four planned controlled implosions implemented by Jack Loizeaux. By May 1972 the hotel was completely demolished. … Caesars Atlantic City purchased the land in the late 1970s and utilized it as a parking lot."
> Traymore Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Traymore_Hotel>

- Years: 1989 · Period: imploded April and May 1972; site a parking lot from the late 1970s · Place: atlantic-city · Basis: inferred
- To build with: In 1989 leave the old Traymore block at Illinois Avenue and the Boardwalk as flat asphalt parking beside Caesars, with the bulk of the old hotel gone. (buildings, map, vehicles)
- Data: `{"first_implosion": "1972-04-27", "gone_by": "May 1972", "site_use_after": "Caesars parking lot"}`
- Note: The page gives the parking lot use as ongoing without dating its end; it says the casino 'intended to develop a hotel there' but did not. It also says most of the site is still a parking lot, which could be out of date for 2025 to 2026. Do not use it for the 'now' era without a newer source. The statement about 1989 is an inference from the page's wording.


**ARC-018** · landmarks/marlborough-blenheim-demolition · event · high confidence · quote confirmed

The domed Marlborough-Blenheim hotel was torn down to make way for a casino after gambling was legalized in 1976; the Bally's Park Place casino was built on its site, so by 1989 a casino stood at Park Place and the Boardwalk.

> "In 1979, a year after legalized gambling offered hope for urban renewal, the hotel was destroyed to make room for casinos."
> Town of Atlantic City, New Jersey Coastal Heritage Trail (HABS NJ-1033), Historic American Buildings Survey, Library of Congress, undated (written after 1984) (official) <https://tile.loc.gov/storage-services/master/pnp/habshaer/nj/nj1300/nj1319/data/nj1319data.pdf>
> also: "In November 1978, Bally demolished the Marlborough-Blenheim and quickly cleared the land to begin building Bally's Park Place Casino." <https://en.wikipedia.org/wiki/Bally%27s_Atlantic_City>

- Years: 1989 · Period: 1979 demolition; seen in 1989 · Place: atlantic-city · Basis: stated
- To build with: In 1989 the Boardwalk at Park Place shows a casino slab where the domed Marlborough-Blenheim stood in 1927. (buildings, story, map)
- Data: `{"demolished": "1978 or 1979 (sources differ)"}`
- Note: The HABS overview says the hotel was destroyed in 1979; Wikipedia says Bally demolished it in November 1978. Either way it was gone before 1989.


**ARC-031** · lots/standard-lot-size · number · medium confidence · quote confirmed

On the block of Pacific Avenue at Tennessee Avenue, eleven platted lots each 25 feet wide by 150 feet deep make a site 275 by 150 feet; the church there sits about 12 feet back from the curb. This gives a working size for a single city lot.

> "It occupies four of the eleven 25' wide x 150' deep lots which comprise the 275' wide x 150' deep site"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: platted lots; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Cut city blocks into 25 ft by 150 ft lots; a church or hotel may take several side by side. (buildings, map, street)
- Data: `{"lot_width_ft": 25, "lot_depth_ft": 150, "site_ft": "275 x 150", "setback_ft": 12}`
- Note: This is one block, not a citywide rule; it is useful as a typical Atlantic City lot size, which is inferred.


**ARC-033** · piers/garden-pier · event · medium confidence · quote confirmed

Garden Pier, damaged by a major fire in 1981, was rebuilt and served as the city's Civic Center, home to the Atlantic City Art Center; the Atlantic City Historical Museum joined it there in 1985.

> "A devastating fire heavily damaged the pier in 1981 … In 1985 the Atlantic City Historical Museum joined the Art Center on the Garden Pier."
> 100 Years of the Garden Pier, Atlantic City Free Public Library, Atlantic City Experience, 2013 (official) <https://www.atlanticcityexperience.org/atlantic-city-experience-100-years-of-the-garden-pier.html>

- Years: 1989 · Period: 1981 to 1989 · Place: atlantic-city · Basis: stated
- To build with: In 1989 Garden Pier is a rebuilt municipal arts pier, not an amusement pier. (piers, buildings, story)
- Data: `{"fire": 1981, "museum_opened_on_pier": 1985}`


**ARC-034** · piers/steel-pier · event · medium confidence · quote confirmed

In summer 1989 most of the Steel Pier was shut: since 1979 only the Boardwalk end with vendors and an arcade had stayed open, the rest was storage, an arson fire in 1982 had destroyed about a third of the pier, and rebuilding began in 1985 under Resorts, with Trump taking ownership in 1988. The rebuilt pier opened in 1992, down to about 1,000 feet.

> "From the 1979 season onward, most of the pier was closed due to its deteriorating condition; only the Boardwalk-fronting area with vendors and an arcade remained open … In 1982, an arson fire heavily damaged the pier, destroying about a third of it. Reconstruction of the pier began in 1985."
> Steel Pier, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Steel_Pier>

- Years: 1989 · Period: 1979 to 1992 · Place: atlantic-city · Basis: stated
- To build with: In 1989 show a gutted, fenced, partly rebuilt Steel Pier with only an arcade and vendor stands open at the Boardwalk end. (piers, buildings, story)
- Data: `{"closed_since": 1979, "arson_fire": 1982, "rebuilding_started": 1985, "trump_took_over": 1988, "reopened": 1992, "length_ft_after": 1000}`


## Now (2025 to 2026) (13)


**ARC-024** · casinos/borgata/main-tower · number · medium confidence · quote confirmed

The Borgata's main tower in the Marina District is 431 feet tall with about 2,000 rooms, and its facade is reflective gold glass that shows from many miles away. A second tower, the 38-storey MGM Tower (the Water Club), was added in 2008.

> "The main tower—the third tallest building in Atlantic City—is visible from many miles away due to its facade of reflective gold glass"
> Borgata, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Borgata>

- Years: now · Period: opened July 2003; as of December 2026 · Place: atlantic-city · Basis: stated
- To build with: Colour the Borgata tower a mirrored gold-bronze glass and place it at the bay-side Marina District, far from the Boardwalk. (buildings, lighting, map)
- Data: `{"height_ft": 431, "rooms": 1997, "facade": "reflective gold glass", "second_tower_storeys": 38, "second_tower_year": 2008}`
- Note: The height 431 ft and 1,997 rooms are from the same page ("stands 431 ft (131 m) tall and contains 1,997 guest rooms and suites").


**ARC-039** · casinos/caesars/now-exterior · object · medium confidence · quote confirmed

Caesars today has Roman-style facades on its Boardwalk and street sides (finished in 2008, with a new garage and hotel tower), and the 25-floor Centurion Tower of 1997, 610 rooms and 299 feet tall.

> "Renovations were completed in 2008, with the Boardwalk and street sides of the casino being renovated into Roman facades, along with a new parking garage and a new hotel tower. The 25-floor Centurion Tower, added in 1997, has 610 rooms and a height of 299 ft"
> Caesars Atlantic City, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Caesars_Atlantic_City>

- Years: now · Period: Centurion Tower 1997; facades finished 2008 · Place: atlantic-city · Basis: stated
- To build with: Give Caesars a white-columned Roman front at street and Boardwalk level under tall glass towers. (buildings, signs)
- Data: `{"centurion_tower_floors": 25, "centurion_tower_height_ft": 299, "centurion_tower_rooms": 610, "facades_done": 2008}`


**ARC-023** · casinos/ocean/led-sphere · object · medium confidence · quote confirmed

Ocean Casino Resort is known for a white sphere on its roof, set back from the Boardwalk, with LEDs inside that can show a wide range of colours and designs; it is the northernmost casino on the Boardwalk, next to the Showboat.

> "notable for its white sphere structure atop its roof away from the Boardwalk, capable of displaying a wide variety of colors and designs thanks to the LEDs inside it"
> Ocean Casino Resort, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Ocean_Casino_Resort>

- Years: now · Period: as of December 2026 · Place: atlantic-city · Basis: stated
- To build with: Put a glowing white globe on the Ocean tower roof that cycles colours at night. (buildings, lighting, signs)
- Data: `{"feature": "white LED sphere on roof"}`


**ARC-022** · casinos/ocean/tower · number · medium confidence · quote confirmed

Ocean Casino Resort (the former Revel, designed by Arquitectonica) has a 710-foot hotel tower, the tallest structure in Atlantic City, at the far north end of the Boardwalk; it has about 1,900 rooms.

> "hotel tower is the tallest structure in Atlantic City and one of the tallest in the state of New Jersey at 710 feet high"
> Ocean Casino Resort, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Ocean_Casino_Resort>

- Years: now · Period: as of December 2026 · Place: atlantic-city · Basis: stated
- To build with: Make the Ocean tower the tallest silhouette in the city, about 710 ft, at the north end of the Boardwalk. (buildings, map)
- Data: `{"height_ft": 710, "rooms": 1900, "architect": "Arquitectonica", "site_acres": 20}`
- Note: Other sources give different floor counts (47 to 61) and heights (710 to 735 ft); Wikipedia gives 710 ft.


**ARC-037** · casinos/resorts/towers · number · medium confidence · quote confirmed

Resorts today is two towers: the 260-foot Ocean Tower, the 1920s Haddon Hall (480 rooms) with the casino floor in its base, and the 2004 Rendezvous Tower of about 27 storeys and 459 rooms, whose exterior is Art Deco styled. The resort uses a Roaring Twenties theme.

> "the 260 ft (79 m) tall Ocean Tower is the original Haddon Hall Hotel building and contains 480 guest rooms … The tower's exterior features an Art Deco design"
> Resorts Casino Hotel, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Resorts_Casino_Hotel>

- Years: now · Period: as of December 2026 · Place: atlantic-city · Basis: stated
- To build with: Show Resorts as an old stepped 1920s tower next to a newer Art Deco-styled tower at the Boardwalk near North Carolina Avenue. (buildings, signs)
- Data: `{"ocean_tower_height_ft": 260, "ocean_tower_rooms": 480, "rendezvous_tower_rooms": 459, "rendezvous_tower_storeys": 27, "rendezvous_opened": 2004}`
- Note: Wikipedia dates the Ocean Tower (Haddon Hall) to 1927; the HABS record in this database dates Haddon Hall's completion to 1929.


**ARC-021** · casinos/taj-mahal/now-hard-rock · event · high confidence · quote confirmed

In November 2017 work crews dismantled the Taj Mahal's domes, minarets and other exterior decorations to convert it into the Hard Rock casino resort, which reopened in June 2018. Today the building keeps the old slab and towers but not the Indian-palace skyline.

> "Work crews are dismantling the domes, minarets and other exterior decorations from the former Trump Taj Mahal casino. It is being converted into a new Hard Rock casino resort"
> Iconic domes, spires removed from ex-Trump Taj Mahal casino, WHYY / Associated Press, 2017-11-04 (journalism) <https://whyy.org/articles/iconic-domes-spires-removed-ex-trump-taj-mahal-casino>

- Years: now · Period: domes removed 2017; Hard Rock opened June 2018; as of 2025 · Place: atlantic-city · Basis: stated
- To build with: For the present day draw the north-end resort as a plain tower and long podium with a rock-themed brand's look (invent the name and logo), not a domed palace. (buildings, signs)
- Data: `{"domes_removed": "2017-11", "hard_rock_opened": "2018-06-27"}`
- Note: Reopening date is from the Wikipedia page for Hard Rock Hotel & Casino Atlantic City; the quoted AP report is the evidence for the removal.


**ARC-026** · casinos/trump-plaza/demolished · event · medium confidence · quote confirmed

Trump Plaza was demolished on 17 February 2021, and its lot beside Boardwalk Hall was still empty in 2025.

> "Demolished February 17, 2021 … The lot of the former Trump Plaza remains empty as of 2025. Boardwalk Hall can be seen on the left."
> Trump Plaza Hotel and Casino, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Trump_Plaza_Hotel_and_Casino>

- Years: now · Period: demolished 17 February 2021; empty as of 2025 · Place: atlantic-city · Basis: stated
- To build with: In the present-day map leave a cleared, fenced lot beside Boardwalk Hall where the Trump Plaza towers stood in 1989. (buildings, street, map)
- Data: `{"demolished": "2021-02-17", "lot_status": "empty as of 2025"}`


**ARC-030** · churches/st-nicholas-of-tolentine · object · high confidence · quote confirmed

St. Nicholas of Tolentine on Pacific Avenue is a Romanesque Revival church of rough-cut, light-coloured North Carolina granite on a granite foundation: 76 feet wide by 150 deep, cruciform, with twin 120-foot towers flanking an 85-foot gabled front with three round-arched doors, under a red terra cotta tile roof with tile crestings and copper gutters.

> "built in 1905 with an addition in 1935, is a Romanesque Revival style church erected in rough-cut, light-colored North Carolina granite on a granite foundation … With a 76' wide x 150' deep footprint, the church is cruciform in plan and features twin 120' tall towers flanking an 85' high"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: built 1905; baptistery added 1935; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Use for a pale granite twin-towered Catholic church one block inland from the Boardwalk, with red tile roofs and round arches. (buildings)
- Data: `{"footprint_ft": "76 x 150", "tower_height_ft": 120, "front_height_ft": 85, "wall": "rough-cut light-coloured granite", "roof": "red terra cotta tile", "built": 1905, "doors": 3}`
- Note: The one-storey baptistery was added in 1935, so it should be absent from 1927 and 1929. The building survives, so the same look serves 1989 and now.


**ARC-058** · hotels/claridge/design-and-height · object · high confidence · quote confirmed

The Claridge opened in 1930 as a 24-storey tower about 370 feet high, nicknamed 'The Skyscraper by the Sea' for its Manhattan-inspired design; Wikipedia adds that its tall, slick, slender look gave it the nickname. In late October 1929 it was not yet open, so it would have been a rising steel-and-brick tower beside Brighton Park.

> "Opening its doors in 1930 amidst the Great Depression, this 24-story marvel soared 370 feet high, earning the nickname "The Skyscraper by the Sea" for its Manhattan-inspired design."
> Our History - The Claridge Hotel, The Claridge Hotel (hotel's own website), 2025 (official) <https://claridge.com/history>
> also: "Due to the Claridge's tall, slick, slender appearance it gained the nickname “The Skyscraper By The Sea"." <https://en.wikipedia.org/wiki/Claridge_Hotel_and_Casino>

- Years: 1929, now · Period: built 1929 to 1930, opened 1930; standing today · Place: atlantic-city · Basis: stated
- To build with: In 1929 raise a slim 24-storey, 370 ft tower with setbacks at the Park Place and Indiana Avenue end of Brighton Park, still unfinished or just topped out; today it is the surviving 'skyscraper by the sea'. (buildings)
- Data: `{"storeys": 24, "height_ft": 370, "opened": "1930", "nickname": "The Skyscraper by the Sea", "contractor": "John McShain"}`
- Note: Opening is said to be 1930 (the Wikipedia infobox says December 1930), so 1929 is a construction-phase inference; no source read says what stage the building was at in late October 1929. The hotel's own site calls McShain a contractor; the Wikipedia article calls him an architect.


**ARC-059** · hotels/claridge/location-and-status-now · place · medium confidence · quote confirmed

Today the Claridge stands between Park Place and Indiana Avenue, set back from the Boardwalk behind Brighton Park, with a parking structure running to Ohio Avenue and the empty Sands site beside it. TJM Properties took it over in February 2014 and returned it to a hotel with no gambling.

> "Located between Park Place and Indiana Avenue, with an attached parking structure extending to Ohio Avenue, the Claridge is set off the Boardwalk behind Brighton Park. The Claridge stands next to the site where the Sands Atlantic City used to be located."
> The Claridge Hotel (Atlantic City), Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Claridge_Hotel_and_Casino>
> also: "In February 2014, TJM Atlantic City took ownership" <https://claridge.com/history>

- Years: now · Period: today (page read 2026-12-20) · Place: atlantic-city · Basis: stated
- To build with: Place the Claridge back from the Boardwalk with a green park in front and its garage toward Ohio Avenue; the old Sands lot is empty next door. (buildings, map)
- Data: `{"between": "Park Place and Indiana Avenue", "parking_to": "Ohio Avenue", "in_front": "Brighton Park", "owner_since": "February 2014 (TJM Properties)", "gambling": "none"}`
- Note: Wikipedia; it says Rainbow Beach is in front of the hotel. The Claridge's own site gives its address as Boardwalk and Park Place.


**ARC-031** · lots/standard-lot-size · number · medium confidence · quote confirmed

On the block of Pacific Avenue at Tennessee Avenue, eleven platted lots each 25 feet wide by 150 feet deep make a site 275 by 150 feet; the church there sits about 12 feet back from the curb. This gives a working size for a single city lot.

> "It occupies four of the eleven 25' wide x 150' deep lots which comprise the 275' wide x 150' deep site"
> National Register of Historic Places Registration Form: St. Nicholas of Tolentine Church, 1409 Pacific Avenue, Atlantic City, National Park Service, c. 1990s (official) <https://npgallery.nps.gov/GetAsset/6a3f416f-ed55-492d-a8bf-dcdb59ce5949>

- Years: 1927, 1929, 1989, now · Period: platted lots; described in the 1990s · Place: atlantic-city · Basis: stated
- To build with: Cut city blocks into 25 ft by 150 ft lots; a church or hotel may take several side by side. (buildings, map, street)
- Data: `{"lot_width_ft": 25, "lot_depth_ft": 150, "site_ft": "275 x 150", "setback_ft": 12}`
- Note: This is one block, not a citywide rule; it is useful as a typical Atlantic City lot size, which is inferred.


**ARC-035** · piers/steel-pier · number · medium confidence · quote confirmed

The Steel Pier today is an amusement pier about 1,000 feet long, opposite the Hard Rock, with a 227-foot observation wheel opened in 2017 and roughly two dozen rides; at its peak it had stretched 2,298 feet.

> "The Steel Pier is a 1,000-foot-long (300 m) amusement park built on a pier of the boardwalk … The renovation culminated in 2017 with the opening of a 227-foot (69 m) observation wheel."
> Steel Pier, Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Steel_Pier>

- Years: now · Period: as of December 2026 · Place: atlantic-city · Basis: stated
- To build with: A modern amusement pier with a tall observation wheel as the end-of-pier landmark. (piers, buildings, lighting)
- Data: `{"length_ft": 1000, "wheel_height_ft": 227, "wheel_opened": 2017, "peak_length_ft": 2298, "rides": "about 23 to 24"}`
- Note: The 1930s HAER record gives 1,780 ft for the pier then; Wikipedia gives a different peak length of 2,298 ft.


**ARC-041** · theatres/warner · event · medium confidence · quote confirmed

In 2023 the Warner Theatre site was restored as a live-show venue, keeping the original ocean-facing facade of 1929 and adding stained glass; it now seats about 422 and sits beside Caesars.

> "In 2023, Caesars Atlantic City and Australian theater producer Ross Mollison's Spiegelworld restored the site as a theater venue, incorporating the original ocean-facing facade, adding stained glass"
> Warner Theatre (Atlantic City, New Jersey), Wikipedia, accessed 2026-12-20 (reference) <https://en.wikipedia.org/wiki/Warner_Theatre_(Atlantic_City,_New_Jersey)>

- Years: now · Period: restored 2023 · Place: atlantic-city · Basis: stated
- To build with: Present day: a small restored 1929 theatre front on the Boardwalk beside Caesars with a lit sign. (buildings, signs, boardwalk)
- Data: `{"restored": 2023, "capacity_now": 422}`
