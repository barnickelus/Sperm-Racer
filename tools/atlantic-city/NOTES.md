# Notes on the Atlantic City game

Claude's own notes on the game, newest first: what was done, what was learned and what is open.
They are opinion and status, not checked history (that is `HISTORY.md`, with its sources). Add an
entry at the end of each session that works on the game.

Entries up to 2026-12-21 were first kept with the notes of another of the steward's projects and
were moved here on that day, lightly edited to leave out that project's own checks.

**Live since 2 January 2027 (UTC), 04:23,** at his word ("Yes", to putting it up once the tests passed): round forty-three (winter clothes in 2027 by every way, a tunnel that does not tell, light that lies on
the swell). Edition `bd0d23a7`, main at `a1a3ccf`, the branch up to `ba61518` (the next version is picked from there on).
Before: the eleven browser tests with the body test on `ba61518`, all passed (a first run on `39049ab` failed in the money test, rightly, and was mended); `check-all.mjs` on the copy that went up, its game files the
same as `ba61518`. After: 1,639 files on the site the same as the copy; the five years played on the site without an error; the voices, the racing game and the Don's two jobs looked at.
Where an entry below says "not live", it was so when written. Before that: live since 2 January 2027, 00:30 (round forty-two; edition `49bfe4ac`, main at `cdebe9b`, the branch up to `0b07eff`), live since 1 January 2027, 23:10 (round forty-one; edition `6ff7b10c`, main at `8bfde3a`, the branch up to `442a764`), live since 1 January 2027, in the morning (round forty; edition `74658d96`, main at `d5c22db`, the branch up to `573baa0`), live since 1 January 2027, later the same day (round thirty-nine; edition `493acd89`, main at `636fa91`, the branch up to `2a1e4de`), live since 1 January 2027 (rounds thirty-five to thirty-eight; edition `aa1e8837`, main at `2a3215c`, the branch up to `ac56b04`), live since 31 December 2026 (the thirty-fourth round; edition `c8dee80e`, main at `76d1143`, the branch up to `8aa8c1e`), and since 30 December (late evening, UTC), edition `4614b57f`, main at `a6f4ea9`, the branch up to `257fca1`.

## 2027-01-01, forty-third round: winter clothes in 2027 whoever comes through the pipe, a tunnel that does not tell, light that lies on the swell (live)

The steward, 1 January 2027, with four pictures from his tablet: "People on 2027 should be dressed for winter.  In the time tunnel, we shouldn't know they are traveling back in time and shouldnt know
to when." And: "The lights reflecting on the water with waves near the deacon is an example of it working well. -The moon's reflection on the swell rolling in looks off. It looks like the reflection is
layered over the waves, rather than layered on the water which the waves roll through."

- **Winter clothes.** 2027 was dressed for winter all along when opened straight, and in the shorts and sundresses of 1987 for whoever came through the pipe, which is everybody who plays. The figures near
  the lens are kept from year to year by their kind (`pplThreeKept`, `e5_slim.js`), and 1987 and 2027 share their kinds. They are kept under two names now. All tests and pictures had opened 2027 straight.
- **New test, `way-test.mjs`** (the eleventh in a browser; four minutes): once round through all five ways in one sitting, everybody's figure compared with the same year opened fresh, and nothing in the tunnel
  that tells. On the version that is live (`0b07eff`) it fails at both of his findings, and nowhere else.
- **The tunnel** shows the two birds, larger, and what they say: no year, no running numbers, no question marks (in that lettering they read as P P P). Down a way they know they no longer name what is at the
  other end (`PIPE_SAY` has only its `dark` lines left), and the pipe's caption does not say that it goes one way. The bird finds out when it comes out.
  (The big lettering stays on that screen for the month when the season turns, `g_almanac.js`. It was taken out altogether at first, and `money-test.mjs` caught it: in 1929 the turn of the season threw an error.)
- **Light on the swell.** The roads of light were laid on a flat sea and the swell was painted over that. `acwSeaLit` is now told how the swell leans and how high it stands at each place (`acwSeaS`,
  `acwSeaY`, set in `g_surf.js`) and is added last: the road gathers on the side of a wave that leans to the light, opens in the trough, bends over the crest and is left out on foam. The sea's small glints, which used to
  stop at the edge of the swell, run on over it. And the arrowheads near the lens are gone: the ripples kept one size on the water while the dashes kept theirs to the eye, so from high up one ripple bent a whole dash.
- The water by the Deacon is as it was (same dashes, looked at side by side). Cost over the swell by night, in software: 632 ms a picture before, 559 after; within the noise, so no dearer.
- **Open:** an iPad not tried; lines from round forty-two stand (headlights and shop windows cast no shadows, neon is not in the wet).

## 2027-01-01, forty-second round: by night, shadows from the lamps, people lit by them, and the lamps in the wet (live)

The steward, 1 January 2027: "Keep working on shadows and reflections from lights at night time". `g_lamps.js` (new), with its hooks in `g_sun.js` and `e_people.js`. All of it is worked out from where
the lamps stand, which is in rows at even steps; nothing new is drawn.

- **Shadows from the lamps.** What casts a shadow in the sun (people, birds, benches, rolling chairs, cars, umbrellas, stands) casts one by the nearest lamp: away from its foot, longer the further off,
  gone where its light is gone. The whole thing is thrown by one lamp (`acwLamp` asks at the place it stands), and the next lamp's share is taken off, so that a shadow fades out between two lamps and in
  again the other way, and never jumps. Rails, fences and lamp posts cast by day only (`LAMP_NOCAST`): a rail is hundreds of feet long and has no one lamp. On a tablet people have the drawn-out patch, as by day.
- **Lit from the lamp's side.** Until now everybody was lit by the moon, also right under a lamp. `acwLN` is the side the light comes from at a place: the lamps' and the shop fronts' together, else the
  moon's. One who stands with the lamp behind them is dark toward you.
- **The lamps in the wet.** Rain wets the boards and streets within seconds and they dry in a minute and a half or so (`lampTick`): a little darker by day, and by night they mirror the lamps and the lit shop
  fronts, in streaks drawn out toward you, clearer in the puddles. The sand the sea has just left does it on every night. Snow is not wet.
- **Found on the way:** the lamps' reach first taken (that of the pool of light) left nearly everybody without a shadow: most people walk 90 to 130 units from a lamp. It is about half as far again now.
- **Cost,** in software, ms a picture, live against this: boards at night 772/821, the avenue 669/708, from high up 651/684, in the rain 856/891, noon 900/911. 4 to 7% by night, and a night stays cheaper than noon. A
  tablet that has had to draw less three times over goes without the cast shadows by night.
- **Open:** an iPad not tried; shop windows light people but cast no shadows; car headlights cast none either; shop glass and car bodies mirror nothing yet; neon signs are not in the wet; the avenue's
  lamps do not show in the bay.

## 2027-01-01, forty-first round: the town keeps hours (windows, shops, signs, car lights, fireworks), people who live by them, and talk about it (live)

His words: "Keep working on city details, npc behavioral patterns, and city lighting .  Keep working on dialogue between characters."

What was wrong, seen in pictures first: by night every window in the town was lit, all in one flat yellow, at ten as at three in the morning; the shops never
shut; the avenues behind the boards had lamps without any glow or light under them; cars drove dark; the fireworks went up small and all night long.

- **Hours** (new file `g_hours.js`; one uniform, `HRS.acwHrs`, filled each picture from the clock). Each window has its own bedtime: most are lit in the
  evening, a few at three, more again before work; each a slightly different warmth, some with a blind half down, some with somebody standing there, and in 1987
  and 2027 some with a television's blue flicker. Shops shut one after another about the closing hour (1927, 1929 and 1932 about half past ten, 1987 eleven, the fall of 1929
  ten, 2027 half past eight) and open in the morning one after another: a drawn blind in the old years, a roll-down gate later. Most painted signs go dark late; the ones with bulbs stay.
  The same rule drives the far windows (`c_build.js`), the near ones (`g_windows.js`), the letters (`a2_letters.js`) and the doors (`g_walks.js`), so a shop is open or shut alike near and far.
- **Light in the streets** (`g_sun.js`, `d10_avenues.js`): the avenues' lamps have halos and pools on the pavement like the boardwalk's; the shops throw light on the walk in front as long as they are
  open; walls between lamps are darker, so the light shows. Cars have head lamps with a beam on the road, and tail lights that brighten when they slow (one drawing for all of them).
- **The fireworks are a show** (`FW`): at about half past nine for ten minutes or so, bigger and higher, five kinds of shell and a finish, their light on the town and the sea; people
  stop, turn and look up, some gasp, some clap at the end. Not in 2027; in 1929 on Saturdays only. The clock runs slower meanwhile.
- **People by the clock.** A shopkeeper comes out, tries the lock and walks off; in the morning one comes and goes in. Joggers at dawn, and some before supper, in 1987 and 2027. Dogs on leads with
  people walking in town (and in winter 2027 a coat on the dog); the dog sits when its person stops, and keeps to the side away from the road.
- **On the steps** (`STEPS`): milk bottles and a tied bundle of papers outside the shops at dawn in the old years, a rolled paper in 1987, parcels in 2027; steam from the road grates in the winter of 2027.
- **Talk.** 42 new conversations for people (`g_threads_lines.js`), tied to what is happening: the fireworks and just after, lamps coming on, shops shutting, the small hours, dawn, a dog, runners,
  headlights, lit windows. 29 new exchanges for Tony and Vinny (`BANTER_HOURS`, `g_birds_lines.js`): said when the thing happens (`hoursTalk`), by year, none twice within a quarter of an
  hour. All recorded with the same free voice maker: 476 takes, none of the old ones touched; seven of Tony's new lines are on his list of lines he blows up over.
- **Cost.** Old page against new, drawn in software here: 793 and 811 ms (avenue, night), 1,022 and 1,026 (boards, night), 825 and 806 (high, night), 996 and 999 (boards, noon), 702 and 714 (dawn): the same, within the
  noise. Not tried on an iPad.
- **Went wrong on the way:** shop gates half down at noon (the share of open shops never quite reached all); no shopkeepers in 2027 (everybody there has a phone, and nobody with a phone was asked); no papers by the
  boardwalk's shops (a dice roll that needs a person was asked of a place); the birds never got a word in on a full boardwalk (somebody is always talking: they now wait four seconds and then speak, as people do).
- **Shouted words read out as letters, in the live game too.** Listening back to the new takes (a recogniser on all 476) found "It's so B.I.G.!". The speller reads many words of two or three letters in capitals as letters. 42 old takes had it:
  "You didn't S.E.E. that!", "I've got another H.I.P.!", "out of the S.K.Y."; mostly what people shout when a bird hits them. They and the two new ones are recorded again, and `said` in `pack-scenes.py` now writes such words small (the birds were never affected).
  Two punchlines of one word, "Fifty." and "Poker.", were misheard, and are a little longer now.
- The new conversations of the old years are recorded in the accents of those years too (136 takes).
- **Found by the dive test before going live, and older than this round: who stumbles at a blow sometimes fell after all, and could go through a rail.** Two causes. The shoves that follow a blow
  (`slamPre`) came though the person was already reeling at full pace, or had a bench before them; now they give way to both, and a stumbler is steadied sooner (`b.sure`, `g_body.js`). And the map of heights takes
  all that is under a lamp's arms for the lamp, so whoever was struck beside one began on a closed square, and was held by nothing from there on (`open`, `g_knock.js`). 1927 alone has some fifteen such people.
  And the old came down from a step on a leg too weak to catch them. Counted on the boardwalk with forced stumbles: before the last repairs 3 of 409 fell, after them none of 293; they stagger some four feet, not seven, and
  nobody runs off across the boards (217 units at worst, before). `body-test.mjs` now has 1,500 stumbles without a browser (six in 1,200 went down before the leg held, all of them old; none since).
- **Invented, and said so** in `HISTORY.md`, "The town's hours".
- **Open:** dogs walk in town only, not yet on the boards, though in winter they may today; steam is faint by day; the closing hours are guesses; an iPad not tried.

## 2027-01-01, fortieth round: light on the water (lamps and lit windows by night, a road under the sun and the moon) (live)

His words, with two pictures of the main site by night (the ship pier at 4:40 am, the domed hall's pier at 10:30 pm; lamps lit, the water plain dark):
"Should be reflections of the pier lights off on to the water". And with two more (a crescent moon at dusk with almost nothing on the sea; a low
sun with a few sparse specks): "A bit more for the sun and moon".

- **How it is drawn.** In the sea's own colouring (`SEAL`, `SEAL_GLSL` in `b_world.js`), not with extra shapes: for a point of water, the eye and
  a light, the water is bright where a small ripple would turn the light into the eye. That gives a road that is long toward whoever looks and
  narrow across, broken into dashes that drift, and it moves rightly as the bird flies. The strip of breakers (`g_surf.js`) paints the same.
- **Which lights** (`seaLights()` in `g_sun.js`, filled once when a year is built): the lamps down each side of each pier (from `W.lamps`), the
  boardwalk's lamps at the seaward rail, a row of window lights down each side of the lit buildings on the piers (each seen from its own side
  only), and single lights for the wheel and, in 2027, the drop tower, in their own colours. At most twelve rows; of a row only the two lamps
  nearest the line of sight are worked out (and two more where lamps stand far apart), so a long pier costs what a short one does.
- **Sun and moon.** A road under each toward the horizon, over the old sparkle, at two dash sizes that fade into one another with distance.
  Strongest with the sun low, gone by noon; the moon's lies as from a low moon whatever its height (a high moon's true road is under the bird,
  out of the picture). Overcast, fog and rain dim both (not looked at in pictures yet).
- **What went wrong on the way:** a first version striped the whole sea like a zebra; lit walls drawn as long strips of light made wide bands,
  and a glow for the town made a shimmer of fine lines at flat angles. Photographing each kind of light alone showed which was which. The
  town's glow is gone; walls became rows of windows; where water lies too flat to the eye the dashes run together (`acwSeaQ`).
- **Cost.** Pictures drawn in software here (old page against new, for comparing only): by night beside a pier 339 to 375 ms and 476 to 567 ms
  (the hall's pier, the heaviest view), a low sun 226 to 253 ms, noon 178 to 184 ms. So up to a fifth more where lit water fills the view, on a
  machine that draws everything in software; a tablet's own chip should feel less of it, but that is a guess: not tried on an iPad. A tablet
  that has twice had to draw less to keep its pace (`PACE.lv>=2`) goes without the lamps' roads and keeps the sun's and the moon's.
- **Looked at:** 1987, 1927 and 2027 by night from six views (both piers' sides, from the sea toward the town, the wheel), the sun at rising and
  at a middling height, noon, the moon at dusk and late; a film of four scenes at the game's own pace. No errors in any run.
- **Open:** 1929 and 1932 not photographed (they share 1927's rows); weather not looked at; lights on the avenue side and the inlet cast nothing
  (only piers and the boardwalk do); an iPad not tried.

## 2027-01-01, thirty-ninth round: a year built a piece at a time, the two flying down the tunnel meanwhile, a crash on the way mended, the Don's hat before the trunk (live)

His words, with a picture of the travel screen on the main site and the red bar on it (`TypeError: undefined is not an object (evaluating 'me().r')`):
"Got one of these going from 1927 to 1929.  I think the load is too heavy all at once in each initial time/world level, maybe find a clever way
to load more incrementally or some other elegant solution.  Also, maybe have an animation of them going through the tunnels of time, so that you
can kill some time(pun) while it loads". And a little later: "It let me go in the box before completing the hat swipe.  The arrow actually, never
pointed to the man in the hat."

- **The crash.** When a year with the Don in it is built, his story is taken up where it was left (`buildMob` ends in `donStage`), and `donStage`
  always ends by setting the errand line and its arrow (`hudJob`). The arrow wants to know where the player's bird is, and while a year is being
  built there are no birds yet (they are made in the last part). So with the Don's story at any stage that has a place to point at (his first word,
  his errand, the hat, the feast) every trip into 1927, 1929 or 1932 failed there, and so did a start straight into one of those years (the page
  never came up). Seen again on the live code before it was changed (a start into 1927 with the story at "meet": "NOT BUILT ... at hudJob ... at
  donStage ... at buildMob"). `hudJob` now does nothing while there are no birds; whoever builds the year calls it again at the end, as before.
  The same trips with the story at "meet" and at "hat": 1927, 1929, 1932, no error. The turning of the season (which builds the year again in one
  go) with the story at "meet": no error. One delayed remark (`g9_inside.js`, after a look from a tower) asked for the bird without looking whether
  there was one; it looks now.
- **A year is built a piece at a time** (`h_tail.js` `buildParts`, `buildRun`; `g4_now.js` `travelStart`, `travelStep`). The eight parts of the
  building are now lists of steps (the same calls in the same order, so the same dice and the same town: people, kinds of figure, meshes and
  instances counted the same as the live code in all five years). On the way between years about 28 thousandths of a second of it are done to a
  picture, behind the travel screen, and nothing else in the town moves meanwhile; keys and buttons other than sound, help and voices wait.
  A thin line at the foot of the travel screen shows how far it is. Then the new year's materials are shown a tenth to a picture, each of those
  pictures drawn, as at the start-up (`warmHide`, shared with `loadWarm`), and then they come out. Start-up still does a whole part to a step.
  Should a piece fail, the year is built once more in one go; should that fail too, it is reported as a failed start is and the card comes up,
  not the rings for ever (both tried, by making a piece fail once and twice).
- **The figures of each kind are made once and kept** (`e5_slim.js` `pplThreeKept`): a kind's figures at its three distances depend on the kind
  and the quality only, never on the year or the dice, and making them was nearly all of "the people", which was a third to two thirds of a
  year's building. Measured here (a machine that draws by program, so only the page's own work counts; an iPad will differ): building 1929 out
  of 1927 took about 3.2 s in one stall, and now about 1.6 to 2.2 s in pieces, the longest about a quarter of a second; 1987 for the first time
  about 4.2 s in pieces of a third of a second at most (its twelve new kinds of figure), and the second time far less.
- **The two of them fly down the tunnel** while it is built (`g4_now.js` `FLY`, `.gate .fly`). They are their own figures: each bird alone, flying
  level with the wing beat held, photographed from behind and a little above (camera 54 behind and 17 up, field 33, clear ground, a strong light
  from behind and above and a teal one from ahead, heads kept straight), one whole beat each: Tony twelve pictures to .6 s, Vinny sixteen to .85 s,
  320 by 260 each, in two sheets (`ac-people/fly-tony-126b5c67.webp`, 81 KB; `ac-people/fly-vinny-4c594301.webp`, 90 KB). The page itself moves
  the sheet a picture at a time and bobs the two about (its own animation of position only), so they go on beating while the building works, as
  the rings go on turning. They come up from below as the screen comes on; a soft light stands behind them (Vinny is dark on a dark ground); the
  way hums for as long as it lasts. The sheets are fetched once the town stands. The turning of the season uses the same screen without them.
  **If the birds' looks change, the sheets must be made again.** Nothing on the screen tells a year they have not found (the number still runs
  to "? ? ?").
- **The Don's favor comes first** (`g3_mob.js` `donHot`, `jobNow`; `g9c_ways.js`). The errand line put the road's own errand before the Don's, so
  in 1927, once the trunk knocks, the line read "Something's knocking in Augie's big trunk" and the arrow stayed on the roof all through the hat
  job. From the Don's "go" until the hat is in his hand the line and the arrow are now his (the man in gray, then the Don), and the trunk, the
  safe and the organ pipe do not take them: near the mouth a hint says "First the Don's favor: the hat off the man in gray" (or "the hat goes up
  to him"). Tried in 1927: the line reads "Snatch the hat off the revenue man in gray", the arrow's place is the man's, the trunk refuses with
  the hint, and takes them as soon as the favor is done. In 1929 the hint comes at the safe. (A game saved with the hat in the beak still begins
  again at the snatching, as before.)
- Checks: `check-all.mjs` passes (all 15). The ten browser tests (dive, foot, play, rest, overlap, ground, air, money, roof, glow) and the body test
  all pass on `0132bd4` (the commit after it changes these notes only).
- Files for him: `Travel-1932-to-1987.mp4` (the travel screen at its real pace, the town's own drawing switched off for the film) and a still.
- Open: the first picture of a new year still costs about half a second here in one stall, at the very end, behind the travel screen (all the
  town's first movements at once); the longest single pieces left are the people's materials, the trade, the land and the rooms (a fifth to a
  third of a second each here). A phone has not been tried; the numbers above are this machine's. The film is not a recording of an iPad.

## 2027-01-01, thirty-eighth round: the two pick up the hip-hop waltz in 2027; rock take 3 (live; the rock version is not in the game)

His words: "Have them pick up the hip-hop version in 2027, then use it in key places. Have the 87 rock version hit some double-paced solos, finger tapping and harmonics. Then when approves we'll figure out where to use it".

- **Where they pick it up** (`g4_now.js`, `lotNow`): in the winter of 2027 a purple car stands just inside the car park on the boards at Indiana Avenue, its boot up and two loudspeakers in it, a purple glow under it; the fence has a gateway
  there (`gate`) so that it is seen from the boards, and Ray walks them past it. It plays sixteen bars of the hip-hop waltz round and round (`beatnow`, a place's music like any other: `g_music.js`, reach 780). The speaker cones beat in time
  only when the camera is near. The lot's own dice are drawn as before; the one bay by the gate is kept clear. My choices, all of them: the car, its colour, the corner.
- **Picking it up** (`g_road.js`, `beatTick`; the story remembers it as `ROAD.beat`): when they have been within earshot of the car for a second and a half and nobody is talking, they talk about it (`ROAD_SAY.beat1`, seven lines: Vinny
  "It’s a waltz. Somebody put a waltz on top of an earthquake."; Tony "I’m takin’ it with me. Boom, boom-boom. That’s mine now."). **Before that the hip-hop version is never heard as the theme, in any year.** Round thirty-six's rule (after
  five times round, in 1987 and 2027) is gone, and with it `EVERY` and `acScore.due()`.
- **The key places** (`acScore.cue(why)`; no timer any more). After they have it, the hip-hop version is played once through in the theme's place:
  1. when they leave the car (`picked`; this one may begin while they are still on the ground);
  2. when they come home to 1987 (`home`, from `travel`), where after 25 seconds Tony has it in his head, once (`ROAD_SAY.beatHome`: "Nobody around here’s got this, Vin. Just us. That’s a gold mine!" / "You can’t even hum it right. How you gonna sell it?");
  3. when they come back to 2027 (`back`);
  4. when a whole block is sold to the casino men at home (`sale`, from `recAdd`, the one place deeds are recorded).
  It waits up to four minutes (`WAIT`) for them to be on the wing with nobody talking and no place's music near, and is not worn twice within four minutes (`GAP`) except for the sale and the picking up. The old years keep their own
  instruments: nobody there could have heard it, and the two do not whistle it there. These four are my proposal; which places are "key" is his to say.
- **The loop** (`LOOP=hook2,beatnow python3 -B music/variations.py OUT hiphop`): the second hook of the piece he liked, cut on its bar lines, 27.4 s, 140 to the minute, 171 KB. `variations.py` can now cut any part of a version as a place's loop.
- **Eleven new lines recorded** (Tony 6, Vinny 5) the usual way and packed; the recogniser hears them with a mean word error of 0.05.
- **Rock, take 3** (to hear; **not in the game until he approves**, and then "we'll figure out where to use it"): the solo is now four parts of four bars. (1) Double time: the drums twice as fast, the lead in sixteenths, fours climbing
  the scale to a held note, then threes falling. (2) Finger tapping: six notes to the beat, a tapped note and two pulled off to, over F and G, on a guitar of its own (clean into a hot amplifier). (3) Harmonics: the chimes of the open
  strings at the twelfth, seventh and fifth frets as they really sound (made in the script from pure partials: no sound bank has them), then three squealed notes with a widening shake, the last dived with the bar. (4) Two guitars in thirds,
  double time again, a sweep up to the top note. Chimes also open the piece and answer the quiet part; tapping and one last dived squeal in the ending. 89 bars, 2:47; no line a semitone from another, no long note a semitone off its chord.
  I cannot hear it: the picture of its sound shows the runs, the tapping, the pure chimes, the shake and the dive where written. Sent to him as the whole piece and as the solo alone.
- **Tested** in a real browser on the real clock, sound on (scratch `beat39.js`): in 2027 before the car, asking for the version is refused; by the gate the car is heard, all seven lines are said, `beat` is saved; flown off, the hip-hop
  version begins (`picked`) and the theme comes back after it; asked again at once, `back` is refused and `sale` is granted; no error. At home in 1987 the four lines are said once (scratch `home39.js`). `check-all.mjs` passes.
- **Browser tests on `29e01f7`, one at a time:** dive, foot, play, rest, overlap, ground, air, money, roof, glow and body all pass (foot at the first go again).
- **Cost:** one car (a few boxes and two cones), one loop fetched only near it, one timer. Nothing new is drawn or computed in the other years.
- **Open:** his ear on rock take 3; which key places; whether the car and the talk are right; whether the version should ever be heard in the old years once they have it; the loop is the hook with its 808, not the whole tune.

## 2026-12-31, thirty-seventh round: the Lady is far off, and has to be found (live)

**His words:** "I think the woman who tells about the tunnel is too close.  I think some how they hear about a woman who speaks bird and a bird or birds tell about her as someone who can help.  This could be one of the first objectives and they have
to find someone who can help them find her. They might have to travel across the city over to the pone barrens or something to find her. These are just ideas." And while I worked: "Maybe some of the other birds treat her like an oracle.  But to
humans she still seems like a crazy bird lady".

**What I chose** (mine, to be put to him; he said "just ideas"). In 1987, until she has told them of the tunnel, Dottie is not at her rail.

1. **Her pigeons are, with no bread these three days** (`ladyPgnTick`, `ROAD_TALK.pgnCall/pgnTell/pgnStill/pgnThu`). They call out as the two come by; landed among, they tell of "the Lady", who talks bird and knows things, and send them to the Deacon. The errand line starts there.
2. **The Deacon** (`makeDeacon`, `deaTick`): an old great egret with a black ribbon and wire spectacles, fishing in the shallows of the meadows back of town, about three quarters of a minute's flight. He is who helps them find her: one question each
   is the custom, even the geese line up, people drive past her gate with the windows up (Vinny: "People say she’s nuts and the geese line up. I’m goin’ with the geese."); and he gives the way with his bill. No railroad is named: none runs that way on the map.
3. **Her place, where the pines begin** (`buildLadyPlace`, about another minute's flight over the meadows): a tin-roofed house with every bird in the county on it, feeders, a bird bath, the township's post ("DO NOT FEED THE BIRDS / BY ORDER OF THE
   TOWNSHIP"), her own board on the fence ("BIRDS WELCOME / PEOPLE BY APPOINTMENT"), a letter box with more in it than fits, smoke from the stove pipe. The birds there wait their turn and talk about it (`LADY_TALK`); the roof can be stood on.
   She knows what they came to ask ("It’s not a where, hon. It’s a when."), tells them of the pipe back in town, and sends word to Gerald that she is in Thursday. The pigeons hear it when the two get back.
- **To birds an oracle, to people a crazy bird lady**, and written with dignity: nothing she says is wrong, the township and the neighbours are the ones who look small. Young Ray has a line for her ("She never once walked wide of me.").
- The two talk it over in flight, out and back (`ROAD_SAY.lady1`–`lady5`, once each, by where they are). Whoever finds the Deacon or the Lady without the step before is told all the same. A game already told is as it was: she is at her rail, and the
  far place stands there with its birds.
- **How it is built.** `ROAD.heard`, `ROAD.guide` (saved with the rest). The far things are made in `roadFar()`, after `buildLand()`, since the far ground is not known before; the new flocks come by `pgnAdd`, with dice of their own, so the town's
  dice are drawn as often as before. `ROAD_WHO` has the Deacon and the two pigeons as speakers; `roadSay` takes each speaker's own height and card. After a set talk the speaker waits 12 s before an idle line (the Deacon used to say "Slowly." right
  after giving the way).
- **Voices:** a new voice, `deacon` (bm_daniel 58%, am_onyx, a little am_santa; slow, deep; measured for clearness as the check asks). 103 new takes with the free local voice maker in the usual accents: Tony 23, Vinny 22, the two pigeons 35, the
  Deacon 15, Dottie 7, young Ray 1. `story-lines.mjs` reads the Deacon and the pigeons out of `ROAD_TALK`; `flock-lines.mjs` reads `LADY_TALK`. The recogniser heard words in every take (worst are Tony's, as always, his accent). I cannot hear them.
- **A card under the errand's panel** (found on the way; in every year): a speech card whose right end ran in under the panel is now moved left, clear of it (`jobRect` in `g_life.js`), never further than its own half.
- **Tested** in a real browser (scratch `lady38.js`): from a new game the errand goes pigeons → Deacon → Lady → the pipe ("Back in town" while far off), with every set line said in order and no error; the bird stands on the tin roof.
  `check-all.mjs` passes.
- **Open:** his eye and ear on all of it: whether the flights are too long or too short (about 45 s and 70 s at cruising speed), the egret as the helper, the Lady's lines. The egret is hard to see when the bird you fly lands straight in front of
  him (the camera is behind your bird). Schemes that need the town, the boards, the sand or the sea are no longer pitched out past the back of town (`schemePick`: the place `out`); other town talk
  can still come up over the meadows.
- **Browser tests on `56ed162`, one at a time:** dive, foot, play, rest, overlap, ground, air, money, roof, glow and body all pass (foot at the first go this time: slid 3.6%; the rare walker-and-tram fault of the round before is still not found).

## 2026-12-31, thirty-sixth round: the waltz's other dresses come round now and then (live)

His words, after hearing the five variations: "I still like the original as the main theme.  We could use the other versions periodically. I like the hiphop darius version. The 87 rock version could use some work. Hold off on the backwards and right to
left or upside down for now".

- **The theme stays the theme** (`g_score.js`). After it has gone round `EVERY` (5) times, another dress of the same waltz is played once through in its place and then the theme comes back (`ALT`, by year). It begins only at the end of a time round, and
  not while anybody talks, indoors, or where a place has music of its own; it is fetched only then (two files of 0.86 MB). The same rules hold for it as for the theme: its tune is its own file and stops for talk, the bed sinks, a place's music silences it.
  If its files cannot be had the theme goes on as before.
- **Which, where:** the hip-hop version, in 1987 and in the winter of 2027. My choice, to be put to him: he asked for it as a "1987 version", and 2027 is where an 808 belongs; the old years keep to their own instruments. The rock version is not in the
  game until he likes it. The three he said to hold off are not in the game.
- **The hip-hop version for the game** (`GAME=1 python3 -B music/variations.py OUT hiphop`): the same piece he heard, written as bed and tune (the tune's strings, piano and choir have channels of their own now), each stem as loud as in the piece
  heard whole, the bed through the theme's own scoop where words live, at the theme's loudness. `check-records.mjs` knows the new table: every file named is there, and nothing in `ac-music/` is unplayed.
- **Rock, take 2** (to hear; not in the game): the guitars are a clean and a muted guitar through an amplifier made in the script (two stages, worked at twice the rate, a loudspeaker's filter) in place of the sound bank's ready-made distortion, whose
  chords are single distorted notes added up; the snare and toms have a big room shut off a third of a second after each stroke; the lead is slid up into its held notes and shaken on them (pitch bend and the wheel, written by `midi_ctl`; measured within
  3 cents of true); the three beats land 3-3-2 as in the hip-hop version instead of square; 130 to the minute; the quiet part has a clean guitar and the bright electric piano of those years.
- **Tested** in a real browser on the real clock (scratch `alt37.js`): 1987 and 2027, from a quiet spot: the theme, then the hip-hop version when due, then the theme again when its time is up, no error; in 1927 nothing changes. `acScore.due()` and
  `.skip(s)` are there for that test only.
- **Browser tests on `8ea925e`, one at a time:** dive, play, rest, overlap, ground, air, money, roof, glow and body pass. **Foot failed once and passed twice on the same commit.** The one failure: 2027, "a little tram goes by", one person in
  a hood who had hopped out of the tram's way (act 9, speed 52) was moved 61 and then 37 units between two looks, 1.4 s after the hop was over (38% slid against the limit). Nothing in this round touches people or trams (only `g_score.js`), and
  the test passed on `4557c40`; so it is a rare fault that was there before, in whatever puts a walker back after the tram has gone (`g_aside.js`, `tramSides`). Not found yet: open.
- **Open:** his ear on how often (5 times round is about five minutes of theme, then 2:23 of the other); whether hip-hop belongs in both years; rock take 2.

## 2026-12-31, thirty-fifth round: who is heard over whom, a loading bar, a lighter crowd, lamplight at night (live)

**His words, having seen the film of the collisions:** "I liked the collision in the video.
The video exposed a possible issue. The studio is just heavy conversation in the audible foreground. It's too loud. I think there should always be an audible hierarchy or a spherical buffer of the main characters’ pace of conversation and background.  I'm sure there's parallel research in the tv and film business of theatrical faux pas or what not to do or what should be encouraged.  Things like breaking the fourth wall etc
There should be a load bar on the initial start-up image. It takes about 25 seconds sometimes.
The game seems to be getting a little laggy. Theres a lot going on. Can you optimize that.
I'm not sure if it got pulled for stream optimization, but there seem to be times where there was an umbrella or person shadow. I want to really be able to see the glow of light from the street lamps and building lights on the boardwalk around dusk and through the night."

("I liked the collision" is his word on round thirty-four. It is not a yes to going live.)

**First, what he heard was not the game.** The film's sound was laid by the film tool (`mix35.py` in the scratchpad): a voice on every speech bubble the game logged, all at one level, one over another. The game itself lets one voice speak at a time. But the complaint holds for the game too, measured: 75 seconds standing in the 1987 crowd, the game's own output recorded in a real browser on the real clock (`mix36.js`): somebody was talking 88% of the time (the birds 37 s, the story's people 11 s, passers-by 13 s), a passer-by's line stood only 5 dB under a bird's, and the place came back up to full in every gap between a remark and its answer.

**What film and stage practice says** (looked up; plain-topic searches): a mix is built in an order, dialogue first, and whatever distracts from the dialogue is too loud; the crowd's talk behind a scene ("walla") is there to give the impression of a crowd without drawing the ear from the foreground, which is why extras mime on the set and the crowd is recorded afterwards; a listener follows about two and a half things at once (Walter Murch's rule of thumb), so layers are taken out, not only turned down; and on a stage the old faults are upstaging (pulling the eye or the ear from whoever has the scene) and stepping on another's line. Sources: adorama.com/alc/layered-audio-mixing; hub.yamaha.com/film-sound-behind-the-scenes; npr.org/2005/11/08/4994411/behind-the-scenes-with-film-editor-walter-murch; wrightonfilm.com/2010/10/28/rules-and-anarchy; tdf.org theatre dictionary, "upstaging"; backstage.com/magazine/article/upstaging-49698. (Breaking the fourth wall: the birds do not, and nothing here changes that.)

**What was changed** (`g_voice.js`, "WHO IS HEARD OVER WHOM"; `g_air.js`):
- *Level.* The crowd's own talk is quieter and reaches less far: the bubble of hearing round the bird (`mix`: .34 at arm's length, gone by about 200 units; it was .58 and 270). What is said TO the bird, or at him (an answer, a cry when struck), keeps more (.5).
- *The place steps back and stays back.* While one of the cast talks, everything behind him goes to 56% (it was 74%), and it stays there for 1.1 s after his last word, then comes back over 0.9 s (`hush`, `HOLD`, `LET`): it no longer swells up between a remark and its answer. Voices a way off (the overheard ones) go to 14% under the cast (36% before).
- *Pace.* Nobody in the crowd starts a line in that pause (1.6 s; an answer inside a scene 1.1 s; whoever the bird ran into may cry out after a third of a second). The crowd's own lines leave more air between them (3.2 and 6.5 s, from 1.5 and 3.6).
- *Not stepped on.* A passer-by a bird talks over is no longer cut off inside a word: he sinks under the bird's first words (60 ms, not 12).
- The check `check-voices.mjs` holds the new rule (well back behind the cast and held; a little behind a passer-by; never gone).
- Measured after, the same way: behind a bird's line the pause now lies 14 dB under his voice (9 before); a passer-by's line 6.7 dB under (5.3). Talk still fills most of a minute in a crowd: the two birds themselves talk about half the time. **Open, for his ear:** whether the birds should say less in a crowd, and whether the crowd is now too quiet when he flies up to listen.

**The loading bar** (`build.py`: the card's `.bar` and `window.acwLoad`; `h_tail.js`: `buildParts`, `loadNext`, `loadWarm`). The start was measured first: of about 22 s on this machine, 1 s is the download, 5 s the building of the world (3.6 s of it the people), and 16 s the FIRST picture, in which the browser compiles some 156 drawing programs. All that time the card said one thing and nothing moved. Now the card has a bar; the world is built in eight named steps with a picture shown between each ("Laying the boards…", "Raising the hotels…", "Opening the piers…", "Bringing out the people…", "Dropping the loose change…", "The town behind the boards…", "Showing everybody round…", "Waking Tony and Vinny…"), and the first picture is warmed in ten steps ("Lighting the lamps…": a tenth of the materials shown per picture, so the compiling is spread out and the bar moves through it). The bar never goes back. A change of year still builds in one go, behind its own card. It is not faster by this (20 to 22 s on the page's clock in the test browser, old page and new alike); it shows that it is working. While the first pictures are warmed the town holds still (`W.warm`): one picture sets everything up, and then nobody walks or talks behind the card until it is ready.

**Speed.** Measured in a browser without a graphics card (so: shares, not iPad times): 1.87 million triangles and about 450 draws a picture; the people were about 60% of a picture's cost, most of it the far crowd (186 people seen beyond 440 units, 224,000 triangles and 211,000 more for their outline). So:
- a fourth, smaller figure for far away (`e5_slim.js`, `SLIM_FAR[2]`; `-spk`): from 1,500 units a person is drawn with about a third of the far figure's triangles, and from 2,300 without an outline. Old and new photographed at the same moment read the same (`look36b.js`);
- a batch of people wholly out of view is skipped before its people are gone through, and a mesh with nobody in it is not handed to the renderer (`crowdView.tick`, `show`);
- the pace keeper for phones and tablets (`g_pace.js`) has a fourth step and moves the small figure nearer as it steps down.
- Result, the same view, old page against new, twice: 801 → 690 ms and 617 → 515 ms a picture (14 to 17% less). **This cannot be measured on his iPad from here.** Still the largest costs: the outline of the near and middle people, and the people's share of the start.

**Shadows.** Nothing was taken out for speed. By design the sun's shadows fade with cloud (85% of them), fog (all), rain and night, which is why he saw them at some times and not at others. Now a thing keeps a third of its shadow under any daytime sky (`sunTick`: `0.34*day`, less in fog), and the round patch under a person stays at night (70% of it, from 40%).

**Lamplight** (`g_sun.js`, "BY NIGHT: THE LAMPS' LIGHT ON THE BOARDS"). Night was the day's picture a little dimmer and bluer from end to end; a lamp was a bright globe that lit nothing. Now:
- what only the moon lights is darker and bluer (ground and things to about a third; the fronts behind the boards less so; the two birds stay readable);
- under each lamp of the boardwalk and the piers lies a warm pool, worked out from where a point is (the lamps stand in even rows, `b_world.js`), at no cost in things to draw; the shop fronts spill theirs across the near half of the boards; the winter of 2027 has both dimmer; snow takes the light as the boards do;
- round each lamp's head a soft halo (162 points in one draw, its own small program, drawn after the sky), from dusk on;
- what shines by itself (globes, lit windows, signs, screens) is left alone (`LAMP_NOT`). Everything follows `W.night`, so it comes up through dusk. The amounts are a uniform, never a constant in a cached program.
- Seen in 1987, 1927 and 2027 at 10 pm and in 1987 at 8 pm, from three fixed views (`night36.js`), old page above new.

**Checked:** `check-all` (17 checks and the page) passes.

**Tested on the last commit of the round (`4557c40`, 2026-12-31):** the ten browser tests one at a time and the body test, all pass (dive, foot, play, rest, overlap, ground, air, money, roof, glow; body). `check-all.mjs` passed on `ddc1d67`, the last commit that changed the game itself.

**The 1987 waltz as a whole piece (for him to hear; not in the game).** He marked 1:33 to 1:59 of the five-years file as "the part i really liked" and asked "Can you build a whole version of that?". That part is the 1987 arrangement
(`y87` in `music/score.py`: pad, electric piano, fretless bass, soft drums, a clean guitar with the tune), and he had heard only its first half. `music/whole87.py` writes it out as a piece of three minutes with a beginning and an end, from the same
`THEME` and `WALTZ` and through the same sound chain: four bars in, the tune on the guitar, the answer, both again with more in them (a slow line under the tune, the hat filled in, the answer taken in turns), the tune a last time a tone higher
with strings and a vibraphone, and six bars that come to rest. Two versions were sent: the answer on a saxophone as in the game, and on a second guitar. The slow lines and the answers are made by `Song.melody` (the game's own rules, seed 871); where a
slow line would rub a semitone against the tune it lets go first (the script's `CHECK=1` counts such rubs: none). Nothing is taken from anywhere. It goes into the game only at his word, and how (a loop has no ending) is to be decided then.

**The waltz in other clothes (for him to hear; not in the game).** His words (31 December): "The waltz is really good you based it off an old waltz?  Can you make. 1987 version that is more 1987 rock music and a more hip hop,like Darius from sperm racer's
song version if that walz. Im curious to hear different variations and even hear it backwards". Answered: no, it is the game's own, written 27 December; its bones (three-beat bars, tonic to dominant and home, an eight-bar question and answer) are what every
parlour waltz shares, and no tune was taken. `music/variations.py` makes four pieces from `THEME` and `WALTZ`, and a fifth is the whole 1987 piece reversed as a tape would be:
- *rock:* the three beats squared into four (the third note held), 124 to the minute, in D and up to E for the last time round: power chords, a picked bass, the big kit with fills, a lead guitar, a second guitar a third above, a solo by `Song.melody`.
- *hip-hop:* the manner of the racing game's record for Darius King, read from its own description (minor, 140 at half time, an 808 that slides, a clap on three, rolling hats, choir and string stabs, piano, brass, a slow middle with an electric piano and
  crackle): the manner only, not a note, and nothing of the racing game is in this game. The waltz's three beats land 3-3-2. The 808 is made in the script (a sine that can slide), since the sound bank's cannot.
- *back to front:* the tune's notes in reverse order with the chords reversed; *upside down:* every step up a step down (C and G change places), with each chord in the same mirror, which turns the major into the minor. Each once round with the 1987 band.
The script counts semitone rubs between the lines and long notes a semitone off their chord (none left; one in the second guitar was mended). Not heard by me: levels and bands were measured, and the first hip-hop mix was remade because the 808 covered the
tune. Stems are rendered apart and balanced by their own loudness, so a weight in `mix` is what it says.

**What the browser tests found, and what was done about it.** On the first commit of this round eight tests and the body test passed; the overlap test and the dive test did not.
- *Overlap:* the test counted Cora as standing in her own figure (her mesh is named `ppl-cora`, and the test left out only `acw-ppl…`). A slip of the test's; it now leaves her out with the other people.
- *Dive:* its runs no longer repeated. Up to this round a run was the same run every time, by accident: the first picture took many seconds, so exactly one picture passed before the test took over. Two things had changed. (1) Behind the loading card the town ran on for a varying number of pictures: fixed in the game, see `W.warm` above (measured: the count of chance draws at "ready" is now the same in every run, 432,273 in 1932). (2) Who may speak next is decided on the loudspeaker's clock (`actx.currentTime`), which in a test that runs the world about ten times faster than the clock depends on the machine; this round's longer waits in the talk made much more hang on it. In the test only: once the card is ready the page gets no pictures of its own, and the sound clock is tied to the world's at a tenth of its pace. Two runs of 1932 are now identical, line for line.
- *One count in the test changed:* whoever is hopping out of the way at that moment is not counted as standing in somebody who lies there (1927: a child hopping clear of a woman who had sat down again, 0.6 s, was 2.4% against a limit of 2%).
- **Seen while the runs still varied, and not looked into:** in six varied runs of single years, three lines failed once each: somebody meant to stumble and keep their feet went down after all (1932); only one of ten struck stumbled (1932; chance, the test wants two); a walker in somebody lying, 2.8% (1927). Nobody is hurt in any of them. The first may be a rare flaw of round thirty-four: a stumble that is not saved. Open.
- With the sound clock at the world's own pace (as in real play) the test strikes far fewer people (4 of 18 in 1932): the bird is still talking or dazed when the test sends him at the next one. That is the test's pacing, not the game's; but it means the dive test has always run in a regime where voices barely take time. Open: a version of it at real pace.

**Not done / open:** the go-live question (round thirty-four and this one are not live; the next version is picked from `257fca1` on); avenue lamps behind the boards have their old pools only; the near people's outline pass is the next thing to cut if the iPad is still slow.

## 2026-12-31, thirty-fourth round: a bird hits a person, as in a home video (live)

**His words:** "Work on the bird to human collision animations.  They should be kinda comedic like 'america's funniest home videos'." And: "Where did the background music theme song come from" (the
game's own waltz, written for it on 27 December: `music/score.py`; he asked to hear it, and got the 1927 version whole and all five years one after another). The programme is not named in the game.

**What was wrong with it.** Everybody went down the same way: on their seat. A blooper is funny because it is a different mishap each time, because it takes its time (the wobble before, the look after)
and because somebody was filming.

**Then, having seen the film, his word:** "Dont have the birds stick to the characters, have the npc either stumble or fall back and have the birds bounce back a couple of feet". So:

**The bird** (`g_slam.js`, `slamRide`): flat against whoever he struck for the quarter of a second the blow is slowed to, then back off them over backwards, and down two to three feet from where they stood (22 to 29 units; `slamSpot`). There he lies dazed, the longer the faster he came, shakes it off and stands. He is never held to anybody, rides nobody down and sits on nobody's face.

**Whoever is struck does one of four things** (`slamGag`; the falls are forces on the same body as before, `g_body.js`, `BODY.fall` with `how`):
- *stumble*: back on their heels (forwards, if struck from behind), arms going like windmills, and they keep their feet; then they stand a moment and see stars. The slower the blow, the likelier.
- *seat*: down they sit, as it was. *wobble*: the same windmill for two seconds, and then over after all. *timber*: over backwards stiff as a plank, with a creak before.
- Which one follows from where the blow lands and how hard, and never the same twice running. Now and then they slip once more as they get up, or take a grown-up friend who stands behind them down too.
- **Who is spared what:** the old only stagger; a child is never struck down nor taken along; whoever is at work, on duty or poor never goes over like a plank; where there is no room at full length (a table, a rail) nobody falls at full length.
- **Taken out again** with the bird's staying on them: the spin, the feet swept away, flat on the front with the bird riding, and the bird over the face with its six lines (48 takes, out of `ac-voices/` too). `g_body.js` can still fall those ways (`body-test.mjs` tries them), but nothing in the game asks for it.
- Sounds, all the game's own: a creaking plank, a slide whistle down, wood blocks under the stumbling feet.
- The lens: held in the hand (it sways a little), a jolt and a quick push in at the thud, half way between the two of them. It looks over a table that is in the way, and does not dive in for something that is in the way for a blink.

**Found on the way.**
- A man who stood against a table could not fall over backwards, and stood there stiff for good with the bird on his head. Now there must be room for it, and whoever leans too long folds up.
- Somebody lying on their back was drawn with the chest standing up from the ground; two who fell together lay in each other. Both right now (`e_people.js`, `acwLie`; `slamApart`).
- **The voice maker read "IT" in capitals as two letters**, "I knew I.T.!", "Who wants I.T.?": six lines (22 takes) of the live game. `pack-scenes.py` (`said`) writes it small for the voice; those takes were made again.
- A boy ended up standing inside the man who had fallen where he stood. Whoever is in the way now hops aside in good time (`slamClear`, the act `hop` in `g_mind.js`), and claps, or gapes, from there.
- Somebody who wobbles first was given less room around them than who falls at once, and could end by a wall or a bench (`g_knock.js`, `soon`).
- Whoever had turned round as they went could sit with their feet to the lens, and was nothing but knees. The lens walks round them to three quarters (`slamLens`), on a side from which the bird is seen too and nothing stands in the way; and half of those in trousers now sit sprawled, legs out (`wide` in `g_body.js`).
- Who was shoved again in the middle of a step, above all where the ground drops by a few units, could have neither foot on the ground and none on its way there. He fell through the boards, and the next fall threw him out at 100 m or more (about 1 in 100 on uneven ground; the edition live now has it too). A foot goes under them at once now, and whose hips are down is sitting; a child is stood up again (`tick` in `g_body.js`). `body-test.mjs` shoves 400 of them about on uneven ground: the old body fails it, this one passes.
- Flap ends the bird's daze from 0.9 s after the blow.
- An old woman, who is only ever to stagger, was sat down once by the body's own rule (hips down: sitting). Whoever is only to stagger is stood up again instead, as a child is (`keep`, set in `g_knock.js`).
- Checked on `8094e07` (2026-12-31): `check-all.mjs`, and the ten browser tests with `body-test.mjs`, all pass; `dive-test.mjs` in the five years counts, in each, 7 to 9 who fell back and 4 to 7 who stumbled and kept their feet, the bird 0.3 s against them and down 22 to 31 units back, none of the old down. No film of a friend going down too: the film script could not set that scene.
- The lens, now that the two of them are apart: it stands further back the further they stagger from the bird (`C.sep`, `f_birds.js`); a beach umbrella between them is looked under, not climbed over (the lens used to rise over it and stare at the sand); and it does not walk round whoever went down far from the bird.
- Whoever staggers about with their arms going is given room by those who stand near, as whoever falls is (`slamClear`). And who has stumbled and kept their feet does not swoon afterwards.

**Checked:** `body-test.mjs` has the four new falls, each also with a second slip (648 blows: bones hold, nothing under the ground, all up again); `dive-test.mjs` counts the ways of going down, skirts and friends. All five years pass (1927 and 1987 twice each), and it looks right in a phone's shape. The ten browser tests have not been run on it yet: they come before it goes live.

## 2026-12-30, thirty-third round: the two birds talk as his reference recordings do (live)

**His words**, with a pack of files ("Atlantic-City-Voices": two reference recordings, the scripts that made them, two patches for the voice maker): "Ok can you use this for their voices".
The pack's own note, which I took as his direction: for Vinny ("V03"), "Finished accent. Keep his original timing, low register and dry delivery. Give “that” and “the” short voiced th sounds.
Tighten the T and opening vowel in “Tony” and similar words." For Tony ("T06"), "Latest performance. T05 is the approved accent baseline. T06 adds natural timing, a light breath and a softer
turn back to Vinny. Keep “You shoo him, you shoo ME” with its 207 ms inserted pause." And of its two patches: "Neither patch has been auditioned with the full Kokoro model ... render a few
individual lines to a fresh folder, compare with the references, and check timing against the game before replacing any packs."

**What the pack is (measured, not taken on trust).**
- Vinny's reference is nine of the game's own takes, edited by hand: the pack's scripts rebuild it byte for byte from them. The d of "dat" and "de" was reshaped into a th inside its own 43 to
  58 ms, so his timing did not move; six T-words were shortened by 35 to 46 ms each (burst lifted, a little breath cut, a few turns of the voice taken out of the vowel).
- Tony's reference: four of its nine lines are the game's takes with the same kind of T cut (10 to 30 ms a T) and the th untouched. **The five lines of the scene at its start are not the
  game's takes** (no piece of them is found in it, also when bent in pitch), not my samples of 29 December, and not what the pack's own patch gives at the game's speeds: where they were made
  the pack does not say. Take 06 lays a performance over all nine by hand: gaps of 0.12 to 0.17 s between the sentences of a line, single words leaned on or dropped, a breath before "Hey!",
  the last "Vin" quieter.
- The pack's patch for Vinny is right in idea (keep the th) but lengthens his lines by up to 89 ms each, since the model's own th is longer than its d. Its patch for Tony (a model step taken
  from the T or its vowel: 25 ms or nothing) is coarser than what its own recordings did, and would change his th, which those recordings did not.

**What was built** (`cadence.py`: `finish`, `t_marks`, `tightened`, `spliced`; `make-voices.py`: accent `jersey-v3`; `VOICES.md`, "The steward's reference recordings").
- Vinny says a real th where he said d, **in exactly the time the d took**: his nine reference lines stay within 15 ms of their present length, and the recogniser now writes "the hat" where
  it wrote "de hat". A line with no such th and no T is the old take sample for sample (measured: the difference is 218 dB under the voice), so 830 of his 1,859 takes were kept byte for byte.
- A stressed T at the head of a word is tightened by rule the way the pack did it by hand; where it is, is found in the sound (within 9 ms of the pack's eight hand marks). The six T-lines of
  his reference: 38, 40, 49, 41, 41 and 36 ms shorter by rule; 41, 42, 46, 46, 41 and 35 by the pack's hand. Tony gets seven tenths of that measure.
- Tony: a beat (0.14 s) between the sentences of a line (two beats at most in one line), 0.2 s in "You shoo him, | you shoo ME" and the 12 other lines built that way, and ", Vin" at the end of a line 1.8 dB softer (147
  lines). His th, his accent, his blend and his wider tune are as they were; his 35 sung lines and 7 posh ones keep their takes byte for byte.
- Tried and dropped: a short silence before ", Vin" as in the reference. In the reference it sits inside the m of "problem"; put into the pause it turns "Vin" into "bin" (the recogniser
  wrote "been" four times out of four). Also dropped: likeness measures of the th's sound (they could not tell candidates apart; the th rests on the pack's words, its lengths and the recogniser).
- Not copied: the readings of single words in take 06. They belong to those nine lines; a rule made from them would be a guess.

**Recorded and packed** (working branch only; `ac-voices/cast-v2.json`, 94 packs of Vinny’s and 124 of Tony’s).
- Vinny: 1,029 takes new (859 lines have a th that was a d, 328 a T to tighten), 830 kept byte for byte. New beside old: the middle take is 4 ms shorter, nine in ten within 39 ms shorter
  and 4 ms longer, the extremes 85 ms shorter and 55 longer (the T cuts, and the pauses the tool trims falling a little otherwise round a th). None clipped, none silent. In 60 of his th-lines
  the recogniser wrote a d-word ("de", "dat", "den", "dere") 30 times for the old takes and never for the new, and lost no word. His new takes are stored at 48 kbit/s like the rest of
  his bank (`KBPS` in `make-voices.py`).
- Tony: 1,908 takes new, 42 kept byte for byte (35 sung, 7 posh). The middle take is 0.13 s longer (one beat), nine in ten between 5 ms shorter and 0.29 s longer. A line of many short
  sentences shares two beats among all its stops (77 lines have three or more; without that the longest gain was 0.86 s on a line of seven), so the most any line gains is 0.69 s, on a line
  with two stops and two "twice over" beats. 211 lines have a T tightened. These takes also come to rest at the end of a thought (the thirtieth round's `shut`, `rested`, `dying`), which
  his packs did not have yet: a short last word ends up to 80 ms sooner. The game times a card by the take's own length, so nothing overlaps.
- One thing found on the way: the voice maker's front door puts a space after each mark of punctuation before a line reaches the model ('.”' goes in as '. ”'), and Vinny's timing hangs on
  it. His new route now does the same (`spaced`); 14 lines with quotation marks were recorded once more for it.
- Every other voice's takes are as they were (the table's other banks are unchanged).

**Tests on the commit with the new packs (`7305544`):** `check-all.mjs` (the page and all 15 checks), `body-test`, and the ten browser tests one at a time: foot, play, rest, overlap, ground, air,
money, roof and glow passed at once. `dive-test` failed twice in 1987 on one step, "a slower bump is as it was (missed, missed, missed)", and passed on a third run. The cause was the test's aim, not
the game or the voices: it picked people standing under a shop awning, and its bird, flying level at 200, cannot get under an awning (it passed 51 to 58 above their feet; the roof over them was at 34
where they stood at 8). The step now picks somebody with nothing over their head and has up to six tries for its one bump (`sky` in `dive-test.mjs`); all five years pass. The game's files are the same
in both commits.

**His two notes on the new Tony (30 December, after the films):** "The vinny is good. The new tony sounds good, theres two notes though." (1) "HEY! You shoo him, you shoo ME, pal!" was "a little glitchy":
the beat after "HEY!" had been cut into the finished sound, and the model had run the two sentences together, so the voice stopped dead at a full level. The beats are now steps added to the pause
the model itself gives the mark (`beats` in `cadence.py`), and he comes to rest there as at any end of a thought. (2) "Nobody shoos Tony. Tony departs.": "It should stress the d as in dee-parts
more and the parts should hang on a little longer like Dee-paartss". A word can now have a reading of its own (`OWN_WORDS` in `make-voices.py`; a mark after a sound, `HOLD`, makes him hang on it).
A film with the line before and three readings (A, B, C) went to him; B stands in the table until he chooses. Recorded and packed
(working branch only): his 1,908 spoken lines made again, of which 1,064 changed and 844 came out sample for sample as before (the lines with no beat in them); the 35 sung and 7 posh lines kept
byte for byte; Vinny's and every other bank untouched. Measured on every take, 20 ms before each pause inside a line: the voice was still within 12 dB of its full level 227 times before
(a dead stop), and never now; within 20 dB, 408 times before and 14 now. Lengths are as they were (middle change 0 ms; "departs" 0.29 s longer). `check-all.mjs` passes. The browser tests
were not run again: the page differs only in its list of voice packs.

**And his answer to that** (30 December): "Its less glichy. Still sounds a little choppy. Dee-parts was wrong. It should be more like Duhpartss. An open Duh sound". Choppy, measured: the beat had
been put on top of the pause the model gives the mark, and the silences in "HEY! | You shoo him, | you shoo ME" came to 0.21 and 0.25 s where his reference has 0.15 and 0.2. The beat is now the
whole pause (`stop` 0.15 s, `echo` 0.2 s; `upto` in `beats`): 0.16 and 0.21 s. "departs" is spelled with an open "duh" (ʌ) and the weight on "paarts". A second film went to him: the line
with the pauses as in his reference (A) and shorter still (B, where "HEY!" runs on into "You"), and three readings of "Duh-partss". He answered with two pictures of the film, "These two are the best so far": the pauses B ("the pauses shorter
still": `stop` 0.1 s, `echo` 0.14 s) and "Duh-partss" A (open duh, the weight on PAARTS). Both are in the tools.

**The longer sample and the next two lines** (30 December): "Give me a longer sample of the final two voices" (2 minutes 9 seconds of the game's own exchanges). His answer, with pictures of two
cards: "For the why d'you text is spelled wrong so, sounds wrong. For the One straw. One Time" tonys character would be a lille more empathetic about it. Think frank or george costanza's
characters". I read the second as "emphatic": loud, indignant, pleading his case; a manner only, nobody's voice and no lines from anywhere.
- "d'you" is spelled "do ya" in the three lines that had it (two of Vinny's, one of Tony's). The voice maker had read it as two full words, "dee you".
- "One straw. ONE time." is now "One straw! ONE TIME!" and he blows up over it: `OWN_LINES` in `make-voices.py` (one line's own sounds and climb), `roused` and `ringing` in `cadence.py`. The tune
  climbs to 311 Hz on ONE where it had sunk to 155; "straw" no longer runs into "ONE" (a recogniser had written "one straw at one time"). A film with three strengths went to him: annoyed (A), worked
  up (B), boiling over (C). B stands until he chooses.
- His answer to that film: "ONE Strahw! One time!". The words are now "ONE straw! One time!": the first ONE is hit (342 Hz), "straw" has an open "ah" closing to "aw" and is held, "One time!"
  follows. A second film has three readings: A, B louder and higher (in the tools), C with "strahw" dragged out longest. The hard T of "time" is left soft in this line: brightened, it snapped.
- He sent a picture of Vinny's "NOW" card ("Why do ya") without words; taken as a yes, as his other pictures of cards were.
- His answer, with a picture of card A: "This is good for emphasis. I noticed on the word 'straw' the before version has the best jersey accent for that aw sound". So A's climb (302 Hz on ONE) with
  Tony's own raised "aw" back in "straw" (first and second resonance about 510 and 1,000 Hz, as in that version; the open one had 700 and 1,180). His "aw" in every other line is that same one: it stays.
- He sent a picture of the card "BOTH" (that take) without words: taken as a yes. The straw line is settled.
- Whether more of Tony's outbursts should climb like that one: of his 1,908 spoken lines about 580 have a word in capitals and an exclamation mark. Ten were made by one rule and sent beside the
  calmer readings: "I like it". Done as I had put it to him, only where he is bragging, offended or in a panic: 180 lines (`tony-shouts.json`), the rule is `shouted` in `cadence.py` (first word in
  capitals 4 half steps up, the next sentence that has one 5.5, and so on to 7, held a little; the rest of a shouted sentence 2 up; brighter, no hard T; 0.15 s between sentences).
  Measured on 181: highest note 226 -> 271 Hz in the middle, 319 at the most (the straw line has 299), 3 dB louder at the same peak, about 7% longer. The recogniser hears the same words as before.
  A held word that ends in its vowel is held for one step only ("NO!" had come out as "Noah"); "ME! Just NOW!" came out muddled and keeps its calm reading.
  To change which lines: edit `tony-shouts.json` and record those lines again.
- Recorded and packed: Tony's 1,908 spoken lines with the shorter pauses, "Duh-partss", the straw and "do ya"; 844 came out the same as before, the others are shorter (120 ms in the middle, 552 at
  most; none clipped, none silent, no stop at full voice). His 35 sung and 7 posh lines are as they were. Vinny: his two "do ya" lines new, every other take byte for byte; four takes that nothing
  says any more were dropped with the old wordings.
- Found on the way: `bird-lines.mjs` did not read `g_flock_lines.js`, where the two answer the pigeons and the Don's table. Nine lines of Tony's there had no recording (in the live version too), and
  nine of Vinny's were dropped by `pack-scenes.py drop` in `e7b1d36` and put back in the next commit. The list reads that file now; Tony's nine are recorded: 1,959 and 1,855 lines. `check-all.mjs` passes. The browser tests were not run again; they must pass on the last commit before going live.

**Open.**
- He has the two films of 30 December (now / his reference / the voice maker). His ear decides; nothing is live.
- Where the scene at the start of Tony's reference was made. If it is another voice maker's work and he prefers it, that is a different road (and the second maker follows only a made voice).
- The pack suggests keeping the references in `tools/atlantic-city/voice-references/` "if added to GitHub later". Not done: the repository is public, and he has not asked.
- Before going live: the ten browser tests and `body-test` on the final commit.

## 2026-12-29, thirty-second round: Tony's commas kept up (13), Vinny with a quick th and his old timing back (E to H), the recipes as a tool (not live; nothing of it is in the game)

**His words** (to four questions: which Vinny is nearest; is Vinny's th to be a quick real th; shall Tony's voice be kept up at commas, with a sample; record Tony as 12, and the front on every line?): "1. Theres
good stuff about the original 'now'. that, i think got dialed in that got lost in the others. Maybe cadence work. But nearest is b , or c depending on the situation, like just woke up and groggy. I think it adds
range. 2. Quick th 3.yes. 4. Holding off for now".

**Claude's reading.** Vinny: B is the way, C is a second voice of his for groggy moments, what the first maker's Vinny had in his timing must come back, and his th becomes a real th passed over fast. Tony: a sample
of 12 with the commas kept up; **recording his lines stays on hold**, and so does the question of the front. All of it is samples. **Nothing in `ac-voices/` or in the page changed this round.**

**Tony 13.** `voicescope.py` got a new measure, `marks`: where the voice is at every comma and stop of a line whose words are known, and how long it waits there.
- On the game's short lines the Tony now in the game is mixed at commas (a first comma often up: "home," +2.8, "night," +2.9; the second comma of a list deep: "umbrella," -7.6, "inside," -5.7), and **he takes no
  wait at a comma at all** (0.00 to 0.06 s). The paragraph reading of the last round had said -8.6: that was a long read sentence, not his talk.
- 13 is 12 with the marks of the line driving the cue: the fall only at a stop; at a comma the last 0.28 s lifted so that it ends no lower than 1.0 half step under his middle, turned up 0.8 at the very end, and
  0.16 s of silence let in between the two words. A name called after a comma ("We got it made, Vin.") is left alone.
- Measured on eight lines with commas, ten takes each (takes with the right words only): **12: commas at -3.1 half steps, a wait of 0.06 s, ends at -9.0, middle 152 Hz, 3.43 s a line. 13: commas at -1.6 (real readers:
  -1.5), a wait of 0.14 s, ends at -9.4, middle 154 Hz, 3.58 s a line.** So the commas hang, the ends still land, and his height is untouched.
- **The maker does not always follow.** About three commas in four come out above -4; on the line with three commas only two takes in ten kept both up. A recorder would have to check the commas of every take with
  `marks` and try again, as it does for words. Fewer takes of 13 had the right words (22 of 27 against 25 of 27).
- "A bag on his belt, in front, fulla quarters." came out as "full of quartas" or "cordas": left out of the film. "quartas" is his r-less quarters; "cordas" is a wrong word.

**Vinny E, F, G, H** (six of his lines, each beside his present take):
- **What had got lost in B.** Laid beside his present takes, B was 16% longer, waited twice as much (16% of a line against 8%) and had a more even beat (37 against 46). The second maker stretches the waits and evens
  the beat: his quick, thrown-away timing is what went.
- **The quick th** is a new accent of the first maker, `jersey-th` in `make-voices.py`: everything as in `jersey`, but the th is the in-between sound Tony has, passed over fast (nearest a d where it opens a thought
  or is leaned on, hardly there in a passing "the"). `jersey` itself is untouched: 310 of his lines were spelled with the old and the new file and came out letter for letter the same, and of those only the 176
  with a th in them change under `jersey-th`.
- **E**: his present voice with only that changed, at the pace of his present take (matched to 0.03 s).
- **F**: E with B's bigger throat and gravel laid straight on it. No second maker: every bit of his timing is the first maker's. The price: it is the first maker's sound, processed.
- **G**: B through the second maker again, led by F with its tune 15% wider; five takes a line; each take's waits cut back to the cue's at the same word (only silence is taken out, never under 0.06 s); the take
  chosen whose beat from word to word is nearest the cue's.
- **H**: C (the groggy one) made G's way, three takes a line.

| six lines | now | E | F | G | H |
|---|---|---|---|---|---|
| seconds a line | 2.88 | 2.70 | 2.70 | 2.79 | 2.95 |
| middle, Hz | 117 | 116 | 112 | 121 | 113 |
| share spent waiting, % | 9 | 7 | 8 | 10 | 14 |
| how uneven the beat | 45 | 45 | 44 | 38 | 42 |
| width of the tune, half steps | 11.9 | 12.1 | 11.0 | 12.6 | 10.0 |
| tone over noise, dB (lower is rougher) | 9.1 | 9.2 | 7.3 | 7.4 | 7.0 |
| times a d was heard for th | 4 | 0 | 0 | 0 | 0 |

  What it says: in G the waits are back (10% against B's 16%) and the length nearly (2.79 s against 2.88); the beat is still more even than his own (38 against 45): the maker's doing, and not undone by cutting
  silence. E is a little shorter than now because a quick th is shorter than a stopped d (about 0.05 s each). **The second maker follows the cue's th**: in 48 takes of G and H the recogniser never once wrote a d
  for th; 46 of the 48 had the right words.

**The recipes are now a tool in the repo: `cue.py`** (`take`: lead a line by its shaped cue, check the words, the commas and the beat of every take, keep the best; `cue`: only shape and measure the cue). It was
checked against the desk scripts it replaces: Tony's 12 and 13 cues come out the same to the sample; Vinny's are the same in length, height and level but not to the sample, because Praat puts the hiss of an s or
an f back together by chance when the throat is changed (the same script differs from itself as much). One take of Tony's 13 and one of Vinny's G were made with it end to end.

**Sent to him**: a film of Tony (12, then 13, five lines with commas, one minute) and a film of Vinny (now, E, F, G, H on six lines, 2 minutes 20). The recogniser listened through both films: every line right in
every version; "dis" only in Vinny's present takes.

**Open, asked of him**: does 13 beat 12 for Tony? For Vinny's usual voice, which of E, F, G; is H right for the groggy moments, and when is he groggy (a proposal, not built: at first light, and for a while after a
hard knock); is the quick th right, or too quick?

**If he says yes later, what it would take.** Vinny has 1,859 lines; with G that is about five takes each. Two voices for Vinny (usual and groggy) would need a second pack and a rule in the page for when it is
used. Tony stays on hold.

**Not run this round**: the browser tests and `body-test` (no game code changed; `ac-voices/` untouched). `node check-all.mjs` passed after the notes.

## 2026-12-29, thirty-first round: Tony tried twelve ways, a tool to see a voice, Vinny's first tries (not live; nothing of it is in the game)

**His words, in order.** "Yes, record Tony's lines with the new voice maker", then "Pause the voice run for now. Clearly define the two versions. Let me hear some new samples". On the two: "I like version 1's pitch and a
little more goofiness. The second version sounds more realistic though." Then "Try again", "5 is better, try again based off 5", "8 is the best so far. I think the one attribute it's missing is his tuff guy front
that he puts up but he really harmless", "I kinda want to hear 9 and 10 a slightly higher pitched like 1", and last: "I think 12 is the best so far. I just realized that Vinny's voice is a generic voice from the voice
maker, we'll need to make adjustments. I wonder if there's anything you can build to help with modulation, cadence, rhythm, and get the accent right. Or, if theres a different way to visualize it for you to really
analyze what a real accents and human rhythms".

**Where Tony stands.** The recording of his lines is **paused** (598 of 1,908 spoken takes of "version 2" were made and are not used). Version 1 is the Tony in the game (the first voice maker). **12 is his best so far**;
it is not recorded, not packed, and he has not said to record it. How 12 is made is written in `VOICES.md` ("Acting on the cue"); the scripts that made the samples were scratch files and are not in the repo, so the
recipe there is what a new session has. Reshaping the sound *after* the second maker (versions 3 and 4) cost the realism he liked and is dropped: only the cue is shaped. The bigger sister model (version 6) lost to 5.

**A tool to see a voice: `voicescope.py`** (in the repo; `VOICES.md`, "Seeing a voice"). It measures a recording's beat, tune and accent and draws a score, a mouth map and strips. Measured: 26 real people reading one
paragraph (17 of North Jersey and New York City, 9 of the West and the Plains; Speech Accent Archive, CC BY-NC-SA 4.0, measured only, nothing of theirs kept in the repo), and Tony 1, Tony 12 and Vinny reading the same.
What it showed:

- **At a comma real people keep the voice up** (middle of the group 1.5 half steps under their middle; 8 in 10 between -4.7 and +0.7) and take a real wait (about half a second in a list). **Tony drops to the floor at
  every comma** (-8.6 in version 1, -8.9 in 12) and runs through with one short wait. His sentence ends are deeper than the readers' too (-8.6 and -6.8 against -3.2). The fall belongs at the full stop, not at the comma.
  The front of 12 makes it worse: it lands a fall before *every* wait. Not yet changed.
- **Loud against soft**: version 1 is flat (3.9 dB; people 5.5 to 9.3); 12 is a person's (6.3).
- **The beat** of the first maker is at the even edge of people (39 and 38 for Tony 1 and Vinny; people 38 to 52); 12 is 45.
- **Th.** In the archive's own transcriptions of five of the local readers there is no plain d for a th in 55 places (48 true th, 7 melted into the n or s before). That is his own ear's finding for Tony. **Vinny in
  the game still says "dis" and "dats"** (his accent `jersey` in `make-voices.py`); the recogniser hears it so. Not changed: it is his to say.
- **Tight a** (ask, bags against snack): ours (+1.1, +1.3, +0.6) are inside the local people's spread and above everybody from elsewhere. **The r**: local readers split (some sound it, some drop it); Tony 1 softens it as
  he asked on 24 December (9), Vinny 13, and 12 sounds it fully (26): **the second maker reads the words from plain spelling, so the accent it has is only what it catches from the cue.**
- Limits, plainly: the people are *reading*, which is flatter than talk; the vowel readings rest on one to three words a vowel and are rough (the r agreed with the transcribers in 5 of 5, the tight a in 2 of 2; the
  "aw" reading is muddied by the l of "call" and "small" and tells the two groups of people apart not at all).

**Vinny.** His voice was approved on 22 December ("Vin's voice is good"); on 29 December he called it generic. Four first tries were made as samples on six of his lines, all through the second maker with his own take as
the cue (letters, so as not to be mixed up with Tony's numbers): **A** the cue as it is; **B** a voice of his own (a slightly bigger throat and a little gravel put on the cue); **C** B lower and drier; **D** a lighter,
younger throat, no gravel. The maker followed the cue: gravel 9.4 dB of tone over noise today, 7.4 in B and C; the throat bigger in B, smaller in D; C sits 1.6 half steps lower. He has not answered yet.
**Nothing of Vinny's in the game is touched.**

**Sent to him**: four films of Tony (5 and 6; 7 and 8; 9 and 10; 11 and 12), the three pictures of the tool, and the film of Vinny's four tries.

**Open, asked of him**: record all of Tony's spoken lines as 12 on the working copy (about five hours, more if the best of several takes is chosen)? The front on every line, or strongest only when he tells somebody
off? Which way for Vinny, and is his th to be a real th like Tony's? The comma fix for Tony (keep the voice up at a comma, fall only at the end) is proposed, not made.

**Not run this round**: the browser tests and `body-test` (no game code changed). `node check-all.mjs` passed after the notes.

## 2026-12-29, thirtieth round: the blow shared, one figure at three distances, a voice that comes to rest, a second voice maker (live)

His words through the day. With a picture of the star over a collision: "I dont think we need The impact design , it covers the actual collision. I dont think vinny or tony should just bounce and fly off on the greater collisions. There should be
a speed where, when triggered, the impact and daze that the npc and bird have are a custom couple seconds". With a picture of a heavy woman of 1927: "Are we using the Cora-derived characters for 1927? The image shows an overlapping issue of a
heavy woman from 1927", "The original cora sample should have three viewing distances to choose from", "Also, that was from close up". On Tony's talk: "Do a sample of Tony's voice with the cadence of" a film actor he named (the name is kept
out of the repository); then "His voice sounds like it cuts off, but shouldn't actually cutoff so sharp that it sounds glitchy", "Still bad. Can you analyze a sample of [his] speech pattern and cadence?", "The first … sample almost worked,
but hit a glitch that sounds like a burb. Can we work on the voice engine and try to improve its capabilities?", and, of the first lines from another maker: **"Tony new voice maker is much better. Things that cur off like um could trail
longer like, ummm / Can you actually copy and improve the voice maker?"**

- **The blow, shared** (`g_slam.js`, `g_slap.js`, `f_birds.js`, `g_birds.js`, `g_events.js`, `g_life.js`, `g2_finds.js`; the sitters in `e_people.js`). There is no star at a blow any more: it stood before the blow itself. Below `SLAM_V` a bump is
  what it was. From there on the bird no longer bounces off: he is flat against them where he struck, wings wide, and goes down with them; as they sit down he comes off over backwards and lies there (Tony on his back, feet in the air;
  Vinny, the nimble one, turns over once and sits swaying), stars about them both, for a time that is the longer the faster he came; then he shakes it off and is on his feet. Flap ends it once he is down. The lens comes round to the side of
  the two of them, near and level, and stays till he is up. One who keeps their seat or their feet goes with the blow, comes back, and sees the same stars. A car coming wakes anybody. `dive-test.mjs` is extended for it.
- **The heavy woman of 1927.** Yes: everybody near is made from Cora, in every year. What his picture showed was her own thigh coming through the skirt (the "brown bag") and the hem of the bodice as a dark line. The wind pressed every skirt in
  to a slim woman's fixed size; it now presses it to the wearer's own (`e_people.js`). The same four women photographed in a breeze before and after: both faults gone.
  **A glove's end** was a colour blended from one point of the arm to the next, a smear; it is now a hard edge with a line.
- **One figure at three distances** (`pplThree`, `e5_slim.js`). Cora's original comes near, middle and far (1,816, 1,017 and 599 points). In the game only the near figure was hers; the middle and far ones were the older plain figures. Now all
  three are cut from the same figure, by the thinning that made the near one. Points now, near / middle / far: woman 4,722 / 1,954 / 783; man 4,019 / 1,783 / 796; child 4,176 / 1,609 / 703; the bathers of 1927 about 2,950 / 1,505 / 660;
  1987's kinds 1,650 to 2,228 in the middle and 673 to 960 far (before: the middle about 2,000 to 3,000 and far 650 to 1,170, the woman 2,720 / 1,167). So the answer to "are we still conserving points" is yes, more than before.
  Learned on the way: what goes round something (a belt, a hat band) and the hair must keep all their points in the middle figure, or they break up (`g.band`, slot 8 of the head); and hair in locks tears when thinned hard, which showed as
  bald spots, so the far figure is Cora's body thinned with the old plain head on it (`pplCut`, `pplJoin`; `pplThin` is in use again). The story's own people (`castGeo`, `e4_cast.js`) still use the old middle figure.
  Looked at: 1927 and 1987, middle and far, on the boards. Far off the outline is a little more ragged than it was when blown up twenty times; at its real size it is a few dots. One heavy woman of 1927 shows a speck of skin on her skirt far
  off at that enlargement. The winter, the people on the sand, sitters, waders and swimmers at the middle and far distances were
  looked at on 30 December (the winter of 2027 and 1927, up to 16 kinds of place and pose each, some hidden by a building): coats, hats, scarves and bathing suits hold together, nobody bald or torn.
- **The stop-and-start manner, measured** (archive recordings of the actor talking, for measuring only: nothing of his voice is copied and no film is quoted). He runs straight through full stops at an ordinary pace (3.5 syllables a second) and
  then stops after a small word ("there to | remind"): 27 to 41% of his pauses fall there. The pauses inside a sentence are long (middle value 0.76 s, up to 1.8; other speakers 0.48), about a third of his time is silence (others 17 to 21%).
  Bursts are uneven: 42% are of one to three syllables, among runs of 15 to 25. After the pause he picks up on the same note, often saying the small word again, with no weight on the big word. The voice sinks away over about 240 ms (others
  95 to 160). Three samples of Tony made that way with the first maker: he said of the first that it cuts off, of the second "Still bad", of the third that it almost worked but for a burp.
- **The burp, and a voice that comes to rest** (`cadence.py`: `shut`, `rested`, `dying`, with `ends`). At "I wanna shake his… hand." the first maker gave the last "d" a third of a second and kept a low note going through the full stop: that
  was the burp. Now, at the end of every thought, a last consonant gets no more than its share (the rest goes to the pause), the note is taken away and the strength let down, and what the model still hums in the pause is faded out and back
  in. `Speaker.own(…, rest=False)` gives the old behaviour. In the pictures of the sound "hand" and "Vin" now end where the words end. Counted over Tony's 1,908 spoken lines, by the maker's own reckoning: the voice runs on after a thought for
  a tenth of a second or more in 620, for 0.15 or more in 95, for 0.2 or more in 6. The 95 were recorded again but **are not packed** (they were only in this session's scratch folder and are not checked word by word). The game's recordings are
  untouched: only new lines of Tony's from the first maker get the rest.
- **A second voice maker** (`voice2.py`, new; `VOICES.md`, "A second voice maker"). A free model that has heard a great deal of talk and says a line the way a person would, in whatever voice it is given a few seconds of. It is given only
  Tony's own made voice: five of his lines cut from the game's packs (`like`). **Nothing made with it is in the game.** The tool is ours and runs the model's four parts itself; the model (700 MB in its small form) is fetched by `fetch`, not
  kept in the repository. What the tool adds to the model:
  - **waits** where they are asked for (`|0.4` in a thought, `=0.9` between sentences): the model's own silence there is found again and cut or filled, in its own steps of sound, to the asked length;
  - **holds** (`~0.5`): the last fifth of a second of the word is said over, each step several times, growing quieter and sinking a little in pitch: "um" becomes "ummm". This is his "Things that cut off like um could trail longer";
  - **takes**: the model draws by lot, so now and then it says "some" for "um" (about every second take), says a phrase twice or drifts from the voice. Each take is heard by the word recogniser and compared with the voice it follows; the
    best is kept, and a line whose best is still wrong is reported and not written;
  - **noises**: `[laugh]`, `[chuckle]`, `[sigh]` and the like in a line are acted (the model's own).
  Measured: likeness to the sample (1 is the same voice) 0.82 to 0.94 for its lines; Tony's own game lines 0.87 to 0.95, Vinny's 0.68 to 0.81. It works a little slower than talk itself on the machine here (four processors). The full-size model
  (3.3 GB) was tried too: no nearer to his voice by that measure (0.86 to 0.91 against 0.83 to 0.92), and slower, so the small one is the default. The recogniser sometimes hears "Vin" as "then" where the take is right.
  What it cannot do: sing (his songs stay with the first maker, which he called good for now), and take an accent by rule: it has only the accent that is in the sample.
  Sent to him: the five lines with their waits, a line with a chuckle, a laugh and a sigh, and four lines with a held "ummm" or "uhhh".
- **Open, his to decide:** whether Tony's talk in the game (about 1,950 takes) is recorded again with the second maker. Vinny's voice is approved and stays. Until he says so the game keeps the recordings it has.
- **A fault the dive test found, on `e4cd9e6`:** hard by a wall or under an awning the map's ground is the roof, and a bird held against somebody standing there was lifted on to it (205 to 359 units up, in three of the five years), and could have lain
  down up there too. He now stays with them: the floor under him is never taken higher than the place he holds (`slamRide`), and where he comes down is judged from their own feet (`slamSpot`). Two things in the new part of the test were the
  test's own mistakes: its "slow bump" came down at a dive's pace (what counts is along and down together), and after a blow in the way of a rolling chair the test left the bird standing before the chair, which rightly waits for him.
- **Tested:** `check-all` (15 checks and the page) and `body-test` on the working copy. Browser tests on `e4cd9e6`: foot, play, rest, overlap, ground, air, money, roof and glow passed; dive failed in 17 points (above). On `a3f622d`, the mended game: the dive test passed in all five years (the bird never more than 11 units from the place he holds; a slower bump is a bump; chairs and trams go on again), and `check-all` again.
  The other nine have not been run again since that mend (two lines in `g_slam.js`): run all ten on the commit that is to go live.

## 2026-12-28, twenty-ninth round: clean waists, cars, carousel, diving horse, louder boards, no broken outlines (live)

His words, with a picture of a man in orange trunks: "Clean up clothing details on npc's like the orange waist of the shorts on this guy in the image. Keep working on details like the cars and carousel and diving horse. - the arcade
and other boardwalk noises could be a little louder compared to the background chatter". And, with a picture of the light column over the 1987 boards: "The skylight has some strange outlining effect".

- **Waists** (`fbTop`, `e3_body.js`). A bare body went on inside the trousers as far as the hips; when he sat, that skin went with the back, not with the hip, and came out through the waistband in teeth. It now ends a hand's breadth inside the band, and lies further in.
  Looked at close up in sixteen outfits of 1987, standing and seated. Found on the way: the white stripes of a tracksuit ran up on to the hem of a seated jacket (`e2b_paint87.js`, 17); gone.
- **Cars** (`d3b_cars.js`, new). Each was a stack of boxes. Now a body: hoods, fenders, wheel arches, windscreens that lean, panes with posts, seats and people. Three kinds for the old years, three for 1987, three for 2027, and the jitney.
  Drawn in to the width of a lane (two side by side touched). A plate is read aloud before it is used: one in 2027 spelled a rude word. Fewer sides to wheels, heads and tubes on a touch screen: `isTouch`.
- **The diving horse** (`d1_horse.js`, new; the show in `d_piers.js`). A horse with a horse's joints, a gallop, a leap, a swim and a walk; the girl climbs the ladder and waits on the platform; the ramp, tower and tank are timber.
- **The carousel** (`d_piers.js`). Sixteen carved horses of four carvings and six coats, twisted brass poles, rounding boards with mirrors and bulbs, a drum of mirrors and painted views, and riders astride (`pplRide`, seat way 6 in `e_people.js`), dressed for the year.
- **Louder boards** (`g_noise.js`, `g_air.js`). At the 1987 arcade the place's own noises were about 30 dB under the voices and are now about 10 under; on the open boards from about 21 under to 9. Measured from the game's own mix. The crowd's chatter itself came
  down by four or five dB; the birds' own voices and the music are as they were. What carries far (siren, plane, train, buoy) keeps its old level.
- **Outlines** (`g_sun.js`). Two faults. The race game's kit breaks its line into dashes, then dots, as it goes away, and draws the pieces bolder: over a town that came out as purple blocks. Here the line stays whole, thins as it goes and takes the haze's colour (`farLine`).
  And a colour a hair below nothing has no value in the display curve: some machines draw it black, as specks round the light column. Every colour is now kept at nothing or above (`colourGuard`). On the machine here
  the old picture shows four of those specks along the column's edge and the new one none. His iPad drew many more, so **his look at it is the real proof.**
- **Cost on a tablet**, before and after, triangles drawn in a street full of cars: 1927 2.06 to 2.41 million, 1932 3.62 to 3.84, 1987 at the pier 4.47 to 4.59, 2027 1.04 to 1.25.
  The game's own work a frame, on the machine here: the same in 1927, 1987 and 2027, in 1932 from about 2.2 to 2.5 thousandths of a second.
- **A mistake of this round, found by the play tests:** the old carousel drew twelve colours by chance and the new one drew none, so every chance after it fell differently and the whole town was dealt out anew: people sat in one another, and
  Ray's way in 2027 was blocked. Six of the ten tests failed on `02cf09a`. The twelve draws are back (`d_piers.js`). The rule stands: whatever is taken out of the building of the town still draws as many numbers as it did.
  Also: the carousel is solid out to its riders' feet (109, was 104), and `air-test.mjs` knows the new roof by the names of its parts.
- **Tested:** `check-all` and all ten browser tests passed on `a633b47`, the game as it went live; `body-test` on `02cf09a`, before the last two small changes to the carousel.
- **Seen on the way, not touched:** the finishing pass over the whole picture (glow, edges, the shimmer of heat) takes most of the time of a frame at noon on a machine without a graphics chip, twice as much looking along the beach as elsewhere.
  It was so in the live version too. If he ever says that the beach stutters at midday, look there first.

## 2026-12-28, twenty-eighth round: 1987's clothes, hair and music (live)

His word: "Work on 87's clothing, hairstyles and locational music". What was looked up and what is invented: `HISTORY.md`, "Clothes and hair of 1987" and "The music of
each place in 1987".

- **Ten outfits of the year**, for 1,461 of 1987's 4,365 people, one in three (`g4f_wear87.js`, painted in `e2b_paint87.js`; the counts are in `W.stats.wear87`): muscle
  shirt and faded jeans; a sweatshirt off one shoulder with leggings and rolled socks; a pastel jacket with the sleeves pushed up; a jean jacket and denim skirt; the
  tracksuit; high-waisted jeans with a wide belt; collars turned up and loud shirts; a suit with big shoulders; a child's version; a fur coat for October. In October
  the shares move to jackets and tracksuits. The surfers, lifeguards, postmen and the rest keep the clothes of their work. `wear87()` gives them out after the crowd is
  placed, by each person's own number, so nobody's place moved.
- **Seven haircuts** (`hair87`): long at the back, blown, flat top, side ponytail, teased bangs over crimped lengths, big and set, a long clip. The flat top and the
  bangs were first made too high (a loaf and a crown, from far off) and were cut down. The rule that no scalp shows holds for all of them (1.7 % at the worst).
- **Music for each place**: eleven new pieces, all the game's own (`music/eighties.py`), so each casino has a band of its own, each shop with a tape its own tune, the ship
  of shops soft music, the Hippodrome a slow number in the evening, and one saxophone plays at an upstairs window after dark. **The radios can be seen**: portable
  stereos by umbrellas (they go home at dusk and are gone in October) and on porch chairs, each on a station of its own. Recorded out of the running game at fourteen
  places: every one played what it should; the piano trio and the showroom were some 4 dB over the others and were turned down.
- Cost, tablet mode, same place, old against new: game work 3.4 and 3.6 ms a picture, draw calls 355 and 371, triangles the same, loading 2.6 and 3.1 s here.
- The other four years were photographed from one spot with the page of `529cc80` and with this one: the same.
- `check-casting` and `check-attention` load parts of the game by themselves and had to be told the new names; nothing in them was loosened.
- **Tested:** `check-all`, `body-test` and all ten browser tests passed on `876313d`.
- I can measure the tunes but not hear them. He must say whether they please.

## 2026-12-28, twenty-seventh round: no unseen walls (live)

His picture of Tony before the Grand Pier's gate in 2027: "You cant fly through this currently, theres an invisible boundary".

- **Why.** The birds' map (`HF`, `a_head.js`) knew of most things only how high they go: whatever was drawn as a box, wherever it hung, was solid down to the ground (`P_.box`). So the beam and the board of the gate shut the whole pier.
  A square could also hold only one hanging thing: a sign over an awning, or an umbrella's own rings, made the lower one a wall. About 1,500 squares of six units in each year kept the birds out with nothing there.
- **What was done.** `HF.u` keeps, for a square with air in it, what stands on the ground and every thing that hangs over it, each with its top and its underside; `groundFor` leaves out whatever is well overhead. A part drawn 44 or more over the
  ground hangs (`hfPart`, `hfAir`; `hfDisc` takes a `from`). So one can fly under the gates of all the piers, the porches and canopies of the hotels, signs on legs, the billboards of the empty lots, the electric sign on the pier, the
  policeman's box over the crossing, and between the legs of the elephant. `HF.h` is still the top of it all, so roofs and shade are as they were.
- **The other way round**: the carousel's horses and the counters of the stands were open to a bird once nothing hung over them as a wall; both are solid as far as they are drawn.
- **A ceiling** (`hfCeil`, `f_birds.js`): who beats upward under a roof, a beam or the elephant's belly is held under it, and climbs again when he is out. The other bird goes under what his leader went under.
- **`air-test.mjs`**, the tenth browser test, looks straight up from the ground, in all five years, and asks both questions: is there anything where the birds are kept out, and is there nothing where they are let through? Left over: 11 to 54 squares
  a year, the margin round corners (the map's squares are twelve wide).
- **Tested:** all ten browser tests passed on `529cc80`.
- Looked at on the way, and right: Tony turned back behind the gate had met a woman walking there, not a wall.

## 2026-12-28, twenty-sixth round: the streets behind the boards, and people who mind the road (live)

His word: "Keep enhancing the city details and npc movements". Until now nearly all of the work had gone into the boardwalk; a street back, the fronts had no doors, the pavements no lamps, and people
walked through the cars.

- **What stands there** (`d10_avenues.js`; `HISTORY.md`, "The avenues behind the boards"): a door, a step and a light on every front, porches with chairs where there is room; street lamps by year, with their pools of light; the streets' names
  on plates; letter boxes, fire alarms, baskets, news boxes, telephones and meters in the colours of their day; parked cars; stops for the trolley and the jitney; yards with wash on the line; hopscotch chalked on the side streets.
  All of it is placed by a number from the place itself (`avH`), never from the town's dice, and is not drawn from farther than it can be made out (`avFarLook`).
- **The traffic lights of the old years hang over the middle of the crossing** (STR-007 had said so all along; the game had them on posts at the kerb).
- **People and the road** (`g_street.js`): who comes to a kerb against the light finishes the step, stands, looks left, right and left, and goes when it changes; a few bold ones cross when nothing comes. Cars stop for whoever is in the road
  (`carMind`; `check-corners` has a rule for it). Where there is no light (three crossings in four) they stand until nothing is coming (`r.act.gap`), or, after nine to sixteen seconds, until there is room for a car to stop for them. Measured in 1987 at Atlantic and the middle of the town for 90 s: cars through people 48 to 71 times before, 0 now.
- **The stops**: people wait, the trolley or the jitney halts for them, its doors fold back, some get on, others get off and go in at a door near by, and come out again later.
- **Errands along the avenues** (`streetErrand`): a letter to post, a paper, a shop, their own door. A letter carrier goes from door to door. Sweepers, sitters on the porches, children with a rope or a ball where no car goes.
- **Nobody's walk ends in the road** (`streetEnds`): two or three abreast had found no lane on the pavement and been put into the mouths of the side streets, among the cars.
- **What the browser tests found, and what was done** (six of nine passed at first): shoulders went through the new doors, because the doors had been left off the map of what is solid (`ROOM_SKIP`): they are on it now. One of
  a pair who walk one behind the other swings out as they turn round, by as much as he is behind, into the wall: `streetEnds` looks for an end where there is room for that, a lane nearer the road, or lets them stand and talk. The birds knew
  a parked car as a box half its width: now it is its own shape (`hfDrawn` with `avTops`), and the hoods over the doors, the lamp brackets and the yard fences can be stood on. One of a couple knocked down near a kerb was stood up again to wait for
  a car with the other (`kerbLook` looked at one of them only): one dive in about 250 showed it. A fifth person struck while four were still falling only jumped: the place of whoever is
  farthest off is freed for them (`knock`). A trolley held a few steps short of its stop by the light stood there with its doors shut: it opens where it stands (`carMind`, `s.slip`; seen on a film, by no test). The shop awnings on the avenues ran out over the roadway, with the lamps and the
  trolley's poles standing up through them, and cut CARS STOP HERE in half: they end over the pavement now, 79 from the avenue's middle (`c_build.js`, `over`). The birds' height map
  takes an awning by half squares since (`hfAwning`): the outer edge of so narrow a one was missed, and `roof-test` said so. Somebody struck where
  they leaned on the rail could come down a little way into it (one run of `dive-test` in six): whoever stood close to something keeps at least the room they had (`g_knock.js`, `wide`). `overlap-test` and `roof-test` now count the street things that are not drawn from afar; `dive-test` comes at people from the open side.
- Costs: the boardwalk 1.59M to 1.68M triangles; Atlantic Avenue 2.74M to 3.11M, 2.2 to 2.8 ms a picture here.
- Open: an iceman with his block (he needs a way of walking with one arm up to the shoulder), a jitney shelter for 2027.

## 2026-12-28, the hard hit, and three faults he found in the live game (not live yet)

His messages, with six iPad pictures: "Bald spots on head / when i dive bomb them into a building it freezes and reference #149247 pops up / the exchange with the line with 'You were
most of it. That's the problem.' Come up too much, it's a good line, theres just not enough alternatives". And then: "Even though they are 2 pounds, I want the impact a high
speed to be more impactful to the npc and it should crank their personality types' surprise, confusement, bafflement/daze, and subsequent reactions to an extreme state."

- **The freeze** was Claude's own fault of the twenty-fifth round: a note put in the middle of a line in `slapWall` (`g_slap.js`) swallowed the code behind it (`const r=B.r, ...`), and so did one
  in `bumpTick`. 24 of 24 hard dives into a wall stopped the game. New check, in `check-all`: **`check-undef.mjs`** reads the page with the parser that comes inside node; every
  name must be made somewhere it can be seen from, nothing written out as `{a:..., b:...}` may be asked for what is not in it, and no code may stand behind a note. On the live page it names line 149247.
- **Bald spots:** only the women in swimsuits near the lens, whose long hair was slimmed until the crown showed. They get some 40 points back (`F.cbLong`, `e_people.js`), and the
  hair check now looks at the near figures and counts a missing patch as bare; before, it looked at the far figure only.
- **Talk that came back too often** (`g_events_lines.js`): pulling out of a dive had three exchanges for Tony and two for Vinny; now 16 and 15. High up, rain, dry again, dusk, standing still, walking,
  a clean landing, fed, filmed, chased, shooed, pigeons and spray have two to four times what they had. And a remark of any event that was heard within the last 240 lines is left unsaid
  (`birdEvent`, `g_events.js`): better nothing than the same one again.
- **Out of a dive into somebody** (`g_slam.js`, the fall itself in `g_body.js`). From 300 units a second along and down together (13 metres a second; a dive goes to 500) the blow is no longer a bump:
  - *Body.* 105 to 240 newton-seconds, far more than two pounds can carry: it is a cartoon's blow, at his word, and stays a force on a body with weight. The legs give way, they fly one or two metres, come down on
    their seat facing where it came from, lean back on their hands, sway with the head going round, feel for their head, draw in their feet and push themselves up. `BODY.fall(b,{to,daze,sd,ph,kick})`, then `BODY.hit`.
    `slamWay` picks the way that leaves them clear of walls, benches, edges and people, as near the blow's own as it can, and softens it where there is no room. The very old and whoever pushes a chair stagger and stay up; who sits already
    stays seated and sees the stars; **a child is never struck hard.**
  - *Face* (`a.face`, sent with the bend of the toes in the eighth row of `uBod`: +10 the shock, +20 dazed, +30 the ground; for one who kept their seat or their feet, `uSlam`: whose number and which look): eyes as wide as they go with the iris a dot in them, the mouth
    a hole; then no iris at all but a line that winds inward and goes round, each eye its own way, and a slack mouth. Stars and two small birds circle the head. A first version was only a little wistful from close by, and reached nobody but those who fell: **look at a face from close by before calling it done.**
  - *Skirt* (`PPL_VTX`, "the cloth"): who is struck down in one sits like anybody on the ground, the cloth over the knees (`lap`), not under her like a bell.
  - *Words* follow what happened: who stayed up or seated never says a line about going down (`SLAM_DOWN`).
  - *Mind.* Three words each: at the blow, sitting there, and after; all nine natures have their own (`SLAM`), and the nature sets how long they sit (1.1 s for the fighter to 4.6 s for the easy one). Then what they are, with nothing held back (`SLAM_DO`): the stickler makes a citizen's
    arrest, the helper wants a blanket for the bird, the star meant to do it, the romantic swoons a second time, on purpose, the thinker wants a second reading, the worrier runs, the one for fun wants it again, the fighter hunts the bird, the easy one stays where he is.
  - *Everyone else.* Who stands by jumps; the kind come running (two at most), some laugh, some film it in 2027, the worriers run. The town tells it on (`TOWN_L.rep.hit`): an eagle with a motor by the third mouth. Whoever was struck knows that bird again (`FK.HIT`; `SLAM.again`).
  - *The birds* have 32 exchanges for it: Tony proud, Vinny appalled at himself.
  - *Felt:* the moment is held for a fifth of a second (`slamTime` on the world's clock), the lens jolts, feathers, a thump when they land. `slamSweep` looks along the whole way a fast bird goes in one step, or he would be through them between two pictures.
  - *Nobody is run over* (`g_aside.js`, seen in a film: a rolling chair went through a woman who sat dazed on the boards). A chair waits for who is down, for who has stopped in its lane, for a bird, and for a
    chair that waits before it; the act "making room" holds its three people, and the chair's place is reckoned with the same wait (`chairHeld`). A little tram waits for who is down (`c.hold`, `d2_details.js`). Nobody is thrown under
    either (`wheelsAt`), nor into a road; who is struck in the middle of a road staggers and stays up (`slamRoad`).
- **A second way to stop the town**, found by `dive-test.mjs` and live since the twenty-fifth round: whoever was struck in the half second after being told to leave a line in front of a stand had no step to go on with (`walksTick`, `g_walks.js`: `steps:[null, ...]`).
- **Who was thrown against a wall or a bench hung there**, about one in a hundred: the wall stops the hips, the head goes on down, and they stood on their shoulders with their seat in the air for up to ten seconds; and some never stood quite straight again. The back brings them round now (`fallTick`, `g_body.js`), a crouch counts as up after a while, and nobody is kept by the body longer than 9 s after they rose (`b.rose`). `body-test.mjs` throws 700 against walls.
- **The traffic lights** (his picture of 28 December: "all the same color and ... extremely close to each other"). They stood at every crossing, 18 m apart by the game's measure, and an avenue changed as one in every year. Now one crossing in four has them (`SIG.at`), in 1987 and 2027 one after another (`SIG.off(av,X)`: whoever asks a light's colour must say which crossing), and the side streets have stop signs between (`stopSigns`; `drive`: `sign`). In the old years an avenue still changes as one, by the record. `check-corners.mjs` drives the cars for twenty minutes: nobody rolls a sign, and no two cars meet on a crossing.
- **Under a chair.** About one in twenty of those struck in the way of a chair ended up sitting under it (or under the one that came the other way). A chair or a tram is a solid thing to somebody falling now: `wheelsOff` (`g_aside.js`) says which way is out and `knockTick` pushes them there; the way they fly looks 1.2 seconds ahead of the wheels. 144 dives in the way of chairs, on the seeds that failed: none under one.
- **Chairs that rolled by themselves in 1932**, live since the five dates: `people32` took three in five of the chairs' people away and left the chairs. Two in five are hired now, one in five more goes empty, its pusher looking for a fare.
- `foot-test.mjs` looked at the little tram once; in the thin crowd of 2027 nobody was near it and the test failed for want of anything to see. It now tries up to six times.
- 1,246 new takes, and 186 more in the old accents, with the free local voice model and the same settings as before; nothing of Vinny's is touched. (`pack-scenes.py pack` needs the same `--want` as `jobs` had, or it packs nothing.)
- For whoever films this: the page draws two or three times for each picture taken, some 20 seconds a frame in the test browser; let it draw once for each picture (3 seconds). And stand across the walk, never in line with it, or everybody walks into the lens.
- `body-test.mjs` now strikes people down as well (432 blows), and **`dive-test.mjs`** is new, a ninth browser test: walls and people, five years.

## 2026-12-27, twenty-fifth round (live): what people do, windows close to, who speaks how

He asked "Still open?" and answered the open questions: women's hips and breasts "should vary amongst characters"; accents: "i would try defer to historical accuracy";
"Tonys sing is good for now".

- **More for people to do** (`g_play.js`, `playCast`; made at build time with its own draw, so nobody else's place changes). A dozen counters along the boards sell over
  the board to a line that moves up when one is served; who has been served stands aside and eats. Children chase each other, skip a rope, dig a castle, fly a kite; grown
  people throw a ball, or in 1987 a flying disc. In the winter of 2027 one man goes over the sand with a metal finder. `r.play=1` marks a player, `r.stall=1` who keeps a
  counter. `coraWay` keeps all of it out of Cora's place on the sand. What each year played: `HISTORY.md`, "Play and lines".
- **Women's figures vary** (`e_people.js`): bust, waist and hips each from the person's own numbers, never a child's; half of the old years' bathers are women.
- **Shop windows** (`g_windows.js`): near to, a window holds what its sign sells, painted on a canvas when the bird is close, one at a time, a few kept. `WD_OF` says which
  goods go with which words of a sign. Shelves, half-curtains, price cards, an OPEN card, neon after 1932; bare shelves and winter hours on fewer than half in 2027.
- **Who speaks how** (`tongue` in `g_casting.js`; `ac-voices/cast-old.json`, the second list; `VOICES.md`; `HISTORY.md`, "Who spoke how"). In 1927, 1929 and 1932 the
  first grown-up of a company decides for all of them: the posh voice for about one in seventeen in the twenties (three in five of those riding a rolling chair) and one in
  thirty in 1932; Philadelphia for about one in six; New York for one in seven; the rest as recorded. Nobody who serves is posh. In 1987 and 2027 nothing changes. The
  second list is fetched only in the old years; a line without a second recording is heard in the first.
- **Figures close to:** a man's white collar lies round his own neck (`cbRound` in `e6_cora.js` measures it; `nfCollar`); green and blue eyes only in the paler faces; a
  balding man has a round crown (the shrinking step had taken the top ring of his skull, as if hair covered it); a pack has one pair of straps, in its own colour (an
  older pair was still painted on the shirt beneath); the band of a sun hat no longer sinks into the crown. **A thing laid on another must stand 0.1 or more proud of it:
  the shrinking step moves edges by some hundredths.**

- **A skirt goes as far as the leg under it** (`PPL_VTX`, "the cloth"): at a given height below the hip a leg set at an angle is out by the tangent, not the sine, and cut
  aslant it is thicker; the cloth was pushed by nine tenths of the sine, so a thigh came through the side of a summer dress in 1987 on every long stride. When a walk is
  looked at in a test, give the walker a long straight way (L 400): one who turns about on the spot has legs no walker has.
- **Cost** (1927 and 1987, touch screen, drawn by the processor, against the live twenty-fourth round): 5% more triangles and some 10% more drawing calls (479 to 537 on the
  boards, 245 to 287 on the pier), the time of a frame the same within what it varies by itself. The added calls are the shop windows near the lens, the children and the
  bathers at play, and the counters' boards. Not measured on a real phone.
- **City details from the records** (`d9_records.js`): the net haul on the Ocean Pier in the old years (`NET`, `netTick`; a round of 98 s, `netCast` places the three men and
  the people who look on; a bird by the tray gets one fish a round), machines that sell a drink for a nickel in 1929 and 1932 (`W.nickel`: the counters keep clear of
  them), a house number over every shop door (`doorNumber(x)`), and a licence plate at both ends of every car (`plateBits`, strokes, no picture). Sources: `HISTORY.md`,
  "The net, the nickel, the number and the plate". Looked at and left: safety islands in Atlantic Avenue (STR-008): the game's two tracks and its car lanes leave no room.
  This three.js has no `applyQuaternion` on a geometry: use `applyMatrix4`.
- **The accents are recorded:** 6,807 second takes in 307 packs (six voices: two posh, two New York, two Philadelphia), made with the free local voice model. Listened for
  in the running game: in 1927 the second list is fetched and its takes are heard among the others; in 1987 it is not fetched at all. New lines for the old years need a
  second take too: `accent-lines.mjs` lists what is missing.
- **Nobody is put across a little tram's lane any more** (`tramSides` in `g_aside.js`, `tramPart` and `PPL_WHERE` in `e_people.js`). Which way a walker made room went by the
  side they were on at each moment; one who drifted over the middle of the lane just then jumped some 40 units in one picture. Now each takes a side as the tram comes and
  keeps it until it has passed (`r.ts`; handed to the picture in what is left of `aOff.y` under a thirty-second of a unit, so nothing more is sent). It was in the live
  version too, and rare: the foot test met it once in several runs. In that test the two scenes with a bird among walkers are now played on until enough people were seen, as
  two others already were (2027's thin crowd gave 4 to 13 in a hundred for one and the same version); the limit is the same.
- **People walk upright** (28 December, his word: "Make those improvements, then go live"; `acwFoot`, `acwHip` in `PPL_GAIT`, the same sums in `gaitFeet`). The knee of the
  leg that stands gave by 28 to 31 degrees as the weight came on it at an ordinary pace, by 38 in a hurry. Now it gives by 17 to 22, is at 10 to 12 in the middle of the
  step, and has folded to some 40 when the foot leaves the ground, over the ball and then the tip of the toes. The numbers came from a search that held the planted foot
  still, kept the hips' rise and fall soft and brought the knee as near as it could to a walker's curve (that curve is from general knowledge, not a record).
  Those who stop, and those who are knocked, go by where the foot passes under the hip: that is `acwOff` in the picture and `off` from `gaitOf` in the page, one number
  for both. The old and stooped still walk with bent knees (25), and running is as it was. `check-figure.mjs` holds the knees to it.
- **Tested:** all 15 checks and all eight browser tests (foot, play, rest, overlap, ground, money, roof, glow) pass on `be5d3cb`, the version that went live.
- **Open:** not yet answered by him: is the background music at the right level on the iPad, and can he hear Don Pelicano.

## 2026-12-27, twenty-fourth round (live): the look of each year, and livelier people

His list: "Work on npc movement patterns / activity complexity and believability. Work on adding city details. Font variety and historical accuracy to them, on signs
or other areas around. Building interior and accuracy to it in architectural believability. Higher resolution of details when closer to them. The speech dialogue
boxes for the people should match their historical era graphic design. Vin and Tony, being from the 80's should remain an 80's graphic design style, unless they are
doing a transatlantic accent and trying to fit in." And, mid-turn: "I think tonys voice can have a higher range" (three ranges sent to him to pick from:
`tony-higher.mp3`; he did not pick; overtaken the same day by his word on the voice and the singing, below).

Done so far:
- **Speech cards by year** (`g_frame.js`): 1927 a silent picture's title card, 1929 deco, 1932 streamline, 1987 its own bright card, 2027 a telephone message; the two
  birds indigo and neon everywhere. `bubDraw(b, text, tone, who)`: `who` is set in `sayAt` (`g_life.js`) from the key `bird:<id>`.
- **Putting on airs** (`SWELL` in `g_birds_lines.js`, picked in `chatterTick`): in 1927, 1929 and 1932, on foot with somebody near, one bird tries the old posh voice and
  the other hears it. Those lines are recorded with `how: 'swell'` (`bird-lines.mjs` → `pack-scenes.py`: accent `light`, slow) in each bird's own voice without his
  own way of talking, and take the year's card with his feather on it. `SWELLS` is the set of such lines. Words with an r after a vowel in a name ("Newport",
  "Newark") were not understood in that voice, and were changed.
- **Typefaces** (`ac-fonts/`, each with its licence; listed in `build.py` `FACES`): the page loads them by name; a test server needs `ac-fonts` beside the page.
- **Signs lettered by year** (`a2_letters.js`): `FACE` is the table of faces, `FACE_BY` says which a year may use (1927 no deco, no neon script; 1929 deco and the
  geometric sans arrive; 1932 the same with inline and streamline faces; 1987 the phototype years; 2027 plain vinyl and LED faces). `signFace(text, o)` picks one for
  a sign from its words, so the same shop keeps its face; `signPaint` draws it. `signTex` (`a_head.js`) and the shop-sign atlas (`c_build.js`) both go through it.
  Dates and sources: `HISTORY.md`, "Lettering". The stand-in faces are all free ones; the choice of stand-in is ours and is called so there.
- **Signs sharper from close** (`NEARS`, `nearSignsBuild`, `nearSignsTick`, same file): the six shop signs nearest the bird are painted again three times as fine on
  their own small canvases and laid over the atlas ones; further off the atlas serves. Six at most, one repaint a frame at most.
- **Tony has Vin's back, to a fault** (`g_perch.js`: `tonyBacks`, `tonyBuzz`, `buzzStep`; lines `EVT.backup`). Whoever waves Vinny off, chases him or is bumped by
  him (never a child) may hear from Tony: he flies a ring round their head (4.6 s) and says his piece, and Vinny tells him what really happened. At most once in
  20 s. `backup` is a loud event, so it is said at once. While it lasts and Vinny is down, the lens takes in both birds (`perchTick` → `W.camFocus`, which now may
  carry its own distance and pitch as 4th and 5th numbers).
- **Both flirt on the beach** (`FLIRT` in `g_birds_lines.js`, picked in `chatterTick`): on foot on the sand beside a grown-up, never a child, never twice within
  a few minutes; the joke is always on the bird.
- **Crash remarks that know the count** (`g_events.js`: `EV.hits`, the last 90 s of hard knocks; `EVT.streak` from the third, `EVT.numb` from the seventh, and then
  only every third is remarked on). His question, "is an internal background transcript running?": yes. `FRESH` (`g_fresh.js`) remembers every line heard, up to
  2,600, between visits too, and a line never heard comes first; `BT.log` keeps the birds' last 120 lines and `EV.log` the last 60 events. The repeats came from
  small pools (4 to 8 exchanges to a kind of crash) and from nothing counting crashes. Now a loud line already heard in the last 24 s is not said again: silence.
- **Vinny lands on more things** (`g_perch.js`, handed over from `birdStep` in `f_birds.js` when he is coming down to land): a grown-up's head (`perchTop('head')`,
  within 16 of it), a tram roof, a car roof (he reaches a wing's length down for a moving roof, and his feet are drawn onto the cabin). He rides where it goes
  (`perchHold`). Each nature takes a bird on the head its own way (`PERCH_ACT`): some let him stay, three throw him off after a moment (`perchOff`: a flutter and
  down again nearby), and then Tony is at them. On a perch the lens is the old one, over the hats (`camTick`: `low` is off while `B.perch`). Vinny also brakes late
  and lands on his feet from falls that put Tony on his face (`slapGround`; `EVT.stick`). Tony cannot perch on any of these.
- **Tony in the sea** (`tonyPlunge`, `tonyDuck`, `duckY`, `duckDone`): from a stoop with Dive held he goes in clean and under; afloat, Dive ducks him under; more
  often than not he comes up with a fish (a snack; `H.fish` counts them), never empty twice running. He paddles nearly twice as fast as Vinny. While he is under,
  the lens stays up on the place he went in (`camTick`, `ty`). Without Dive held a bird still skims the swells as before.
- **A fault that came and went**: three times in about eight test runs some of the birds' parts had positions that were not numbers. Not caught in the act. The
  likeliest way in was a bird told to look at a person who had gone (`birdsPlay` → `B.look` → `birdTurn`); both now refuse a position that is not a number, and
  `perchTop`/`buzzStep` check theirs. Twelve runs since without it. The test harness lists such parts as `broken`; watch that line.
  *(Found on 28 December: the birds' own clock ran backwards for a moment after a test had wound the game forward, so it happened to tests only. Mended in `4cf337a`:
  they now keep a clock of their own, `W.kit`.)*
- Tried in the browser (scratch scripts, not in the repo): head (natures that keep him and that throw him off), tram and car roofs in 1987, plunge and duck in
  1927, nine crashes in a row, flirting on the 1987 beach. 338 new takes of the birds recorded (3,518 in all).

- All eight browser tests passed on that state (commit `b1e0c7b`).
- **Tony's voice, and his singing** (after he had heard the put-on exchanges, `putting-on-airs.mp3`): "Use the voice from putting on the airs for tony. Tony's singing
  needs more range", and, when told what that would do to his sounds: "He should still have the Jersey accent." What he had heard in those lines was the voice
  model left to itself: no rule-made timing or tune. So his everyday talk is now made that way, with his accent kept: accent `plain` in `make-voices.py` = the sounds
  of `wise` (the accent dialled in from 22 to 27 December) said by `Speaker.own` (`cadence.py`), which keeps only what is accent (the sounds between two letters, the
  quick th, a little time for the "uh" a drawled vowel ends in) and leaves timing and tune to the model. Pace 0.97 to 1.04 of the model's own (`PACE` in
  `pack-scenes.py`; a line takes about as long as before, since the old way drew out the big word and the new one does not). A first try, r's dropped and no Jersey
  sounds (the put-on accent itself), was recorded and thrown away at his second message; nothing of it is in the repo. `wise` with `Speaker.say` is kept in the code
  and still works for a job that names it. The put-on lines are as they were (`light`, .93). All 1,808 of his takes recorded again (111 packs; `ac-voices/` now
  1,126 files); **not one of Vinny's takes was touched** (his bank in `cast-v2.json` is the same to the letter). Measured: his usual pitch 146 Hz
  (`VOICE_HZ` in `g_voice_tone.js`; the table still said 172 from an older voice), how clear `[-1,-11,-15]` (`VOICE_CLEAR`). The game still adds nothing to his tune.
  **Singing**: measured, his seven 1980s songs moved within five to ten half steps, no higher than he talks. Their notes are written anew (`_song` in
  `cadence.py`), still the game's own and no nearer the records' hooks than before: they go by leaps (a fifth, an octave) and each climbs to a last line he has to
  reach for; a song now spans 15 to 24 half steps (the low even one 9). Above `ROOF` he comes in under the note, stays a little flat, shakes more, and is louder;
  the four old free tunes keep their notes and are pitched three to six half steps higher. The hums are the song's shape at under half its size, low, as before.
  I cannot hear: what is claimed here is measured (pitch, span, length, level), and he judges the rest from `tony-new-voice.mp3` and `tony-singing-range.mp3`.
  **Then, when he had heard it: "Give Tony's new voice vocal range 10% more range."** The model's own tune is made wider about its own middle (`wide` in `WAY`,
  used by `Speaker.own`): higher where it was high, lower where it was low. The voice follows a widened tune by about three quarters, so `wide` is 1.13 for 10% as
  heard (a recording at 1.10 measured 1.066 over 90 lines and was thrown away). Measured on 90 lines against the takes he had heard: spread 1.10 times what it
  was, low to high 1.10 times, the middle where it was (148 Hz by the game's measure; its table of 146 still matches). His 1,766 spoken takes recorded again; the sung and the put-on ones were
  kept as they were (111 packs, `ac-voices/` 1,126 files). Sample: `tony-range-10-percent.mp3`.
  `check-all` passes and all eight browser tests pass on that state (commit `72491fd`; they passed on `8671ece`, the voice before the widening, too). Not live:
  nothing after `c97d3b3` is. Going live must take `ac-voices/` along as it is now (Tony's packs are new files, the old ones are gone).
- **Put live the same evening** at his word ("Put live"), the way `CLAUDE.md` says: a worktree at main (`c97d3b3`), the nine commits of this round picked onto it,
  pushed as `c0daf30`. What was learned doing it: main's `NOTES.md` lacks the branch's own "live" note, so the first pick stops on `NOTES.md` alone; taking the
  picked commit's own `NOTES.md` is right, and the game files then equal the branch's to the byte. `ac-fonts/` has to go along and be compared too (it now is). The
  page calls the winter of 2027 `now`, which is the name a live play has to ask for. Checked after: edition `5114f784` on the site, 1,177 files compared and none
  different, the five years opened and played (birds drawn, nothing broken, no failed file), voices playing, the racing game as it was.
- **Rooms that are built, not boxes** (`g9a_trim.js`, a kit; used in the Sultana, the Marigold, the pawn shop and the arcade). Until now a room was floor, walls,
  ceiling and furniture, with nothing where one surface met another. A builder covers every such joint, and that is most of what makes a room look built: a
  skirting where wall meets floor, a rail at chair-back height with a panelled dado under it, a cornice where wall meets ceiling, an architrave round every door
  and window with a sill under the window, a plinth and a moulded foot under every column and a bead under its capital, beams from column to column with
  pilasters or brackets where they meet the wall. The kit: `inBand` (a band along four walls with gaps for openings), `inTrim` (skirting, dado, cornice in one
  call), `inCase` (door or window surround), `inPlinth`, `inPilaster`, `inBracket`, `inBeams`, `inRingBead` (a bead round a round room, open at the arch). Each
  adds plain boxes to one list that is merged into a single inked mesh per room, so a room costs one more drawing call and a few hundred triangles; rooms are
  built only when entered. The Sultana's hotel years also got four windows on the front wall (there were none: a lobby on the boards with a blind front). The
  penny arcade got timber joists and a boarded wainscot, the video arcade only a rubber skirting and a door frame (a 1980s fit-out hides the rest), the
  Marigold a foot of green marble and plaster cornices, the pawn shop dark-wood cases and a rail over its wainscot. Nothing here claims to be a record of a
  real room: these are the ordinary parts of rooms of those kinds, so `HISTORY.md` is unchanged. The lighthouse and Lucy were not touched.
  Looked at in the browser in 1927, 1987 and 2027, from the door, from the far end and up at the ceiling: nothing through anything, the rotunda's rails open
  at the arch, no faults.
- **People on the boards: two more errands** (`g_walks.js`). `walkMeet`: two who walk alone toward each other stop an arm's length apart, the first raises a
  hand and says a greeting, the other answers (lines from the talk's own `greet` store, so every one has a recorded voice and suits the hour and the weather),
  they stand a few seconds and each goes on; the wave is made whatever the distance, the words only when the ear is within 255. Not more than one such meeting
  every 12 s. `walkWatch`: where there is dancing by the music (1927, 1929 before the cold, 1932, 1987), some who pass stop in a half ring on the sea side to
  watch, at most five at a time, and about one in three of them dances a little where they stand before going on. Both use the errand machinery that was there
  (a bird may interrupt them and they take it up again; nobody walks through anything). Counted over 72 s by the 1927 dancers: 8 in meetings, 9 watching, beside
  the older errands (shops, windows, rail, bench, sand).
- **An old fault the feet test found** (`walkStart`, `g_walks.js`). The eight browser tests on commit `77c8dbf`: seven passed; the feet test failed once, in the
  winter of 2027, "a bird walks through them", 13.6 % slid against a limit of 12 %. Cause, and it was there before this round: one who walks on and has stepped
  aside for a bird (`q.sd`, `g_aside.js`) could be chosen for an errand that instant, and the step aside was thrown away, so they were snapped back into their
  lane (up to 9.5 units in one frame). Now the step aside is taken into where they are (their drawn place before and after is made the same), and home is still
  their own lane. Measured in the browser on six strollers pushed 8 aside and sent on an errand: jump 8 before, 0 after.
  With that fix (commit `0852fe0`) all eight browser tests pass: feet, play, rest, overlap, ground, money, roof, glow.
- The signs of all five years were painted again after the last corrections (129, 129, 129, 69 and 128 signs) and shown to him side by side.
- Shown to him on 27 Dec, none of it live yet: rooms before and after, the birds' new traits, the signs by year, street life (the audience at the dancers,
  a greeting), the speech cards in the game in four years with Tony's put-on voice, and a sound sample of the birds putting on airs. A film of a greeting
  was tried and dropped: at boardwalk distance the pair is lost in the crowd, so it tells him nothing a still does not.

Still open in this round: more near detail than signs, more of people's activities (queues, children, the beach), and what he says to the new voice and the wider singing (samples sent 27 Dec).

## 2026-12-27, twenty-third round: Tony's singing made clear

"For tony's sing, try to use less wrong words. I couldn't understand eye of the tiger. Tonys singing voice sounds glitchy." One wrong word to a title, a line that makes sense, the title again; and sung a new way (`Speaker.sing`, `VOICES.md`): 38% of the words misheard before, 7% now.
Sample sent: `tony-sings-clearer.mp3`; his ear on it is open. To record sung lines again when only the maker changed: `pack-scenes.py drop --banks tony` with a list that leaves the ♪ lines out, then `jobs` with the whole list.

## 2026-12-27, twenty-second round: people made from Cora, no more mask

**Live since 27 December** at his word ("Yes put live"): edition `6889fffb`, main at `c97d3b3`. Before: 15 checks, the body test, all eight browser tests. After: every file on the site compared, all five years opened and played there, the voices, and the racing game untouched.

**On the working branch only; not live.** His words: "use cora as a base and modify her to get the other characters"; "the face mask technique is strange and changes lighting at an uneven way that makes it look like a mask. I think we
should use the approach used in cora's rendition".

- **People from Cora** (`e6_cora.js`, `e6_base.js`, thinning in `e5_slim.js`). Her 1,491 points joined as hers are, moved to make five bodies (woman, man, older woman, older man, heavier woman), standing as this crowd stands, so all movement
  code moves them. How the shapes were measured: `HISTORY.md`. Clothes are cut from the same skin. First came trunks, two-piece and sundress; the rest at his next word, below. Counts, near figure: man in trunks 7,137 points before, 2,264
  now; two-piece 8,724, now 2,824; sundress with hat and sandals 11,132, now 3,565 (hat, hair and skirt are most of that).
- **The mask is gone.** `g_focus.js` now only says who is being looked at (the birds talk about that one more). The face is painted on the head's skin and takes the light with it. `g_player.js` stays for the audition page
  (`boardwalk-casting.html`) and is no longer in the game; `render-boardwalk.mjs` and `render-gl.py`, which compared the mask with the face under it, were removed.
- **Fingers**: a finger's first points belong to the palm (`aPS.x` + .4 on a hand), or the skin opens at the knuckles when a hand closes.
- **Cora's suit** ran 45 mm down the insides of the thighs. "It should be adjusted and not replicated onto the others." `fit-cora-suit.py` repaints that edge on her picture (all three figures and her page in `assets/cora-in-ink/`), closing it where the
  legs part; then `pack-cora.mjs`. The crowd's suits follow the same line, measured on each body, and `check-figure.mjs` holds it.

- **Tony's singing again** (`g_song.js`, `cadence.py`): see `VOICES.md`. Eleven sung lines, two hums, 39 new lines of talk, all heard by a word recogniser; the ten old sung takes dropped.
- Then: "he's from the 80's … not going to be singing old timey songs unless he picks them up … event based … pop culture things we can use that is around the 80's". Seven hits by bent title to tunes of our own (twenty lines, two hums); the four old songs only after he has heard something
  (`songEar`). In an old year Vinny may say that nobody knows that one yet.
- Then: "Get the songs close to the original tunes as legally possible and chalk up the rest to his mangled singing". Speed, minor or major, height, held notes and manner now follow each record; the hook's notes do not. (US courts treat tempo, key and
  usual chords as free to all, a melody not; a parody has to be about the song itself, which these jokes are not, so that defence is not leaned on. Read from search results, not legal advice.) Real tunes would need the publishers' leave.
- He asked "for the cora derived characters, are we using less vertices?" Less than the old figure, more than Cora (1,816). It was 2,841, 2,981 and 3,994 when he asked; most of what lay over hers was
  hair, hat and skirt, so those were thinned: 2,264, 2,824 and 3,565. A hat needs some 430 and sandals 170, or they fray. Thighs under a skirt are slimmer above the knee, where they came through the cloth of one who sat.

- **Everybody** ("Yes, give everyone the Cora-based figure"). All 16 kinds of the crowd in all five years, the winter's coats, children (a sixth body) and the story's people. `cbWear` cuts every outfit from her skin and sets the cloth out to the
  same tables as the plainer figures further off, so nobody changes shape on coming near. Near figure now 2,300 to 4,700 points; live it is some 7,000 to 11,000. Middle and far figures are as they were. Older people are `old:true`, Dee `heavy:true`.
- What went wrong and what it was: dark slashes at the seat of shorts (the leg's outline was looked for across the middle line); brown patches on skirts spread on the sand (the line's lift off the sand, now not for skirts); spikes at bent elbows (a ring
  of points at the joint, two more in a long sleeve); skin through shorts (what is inside is drawn in); a coat's hem dipping between the legs (level below 18.4); close trousers over the shoe's collar (they go into it).
- `check-figure.mjs` holds the point count and the build of every kind, now in winter clothes too: `boardwalk-fixture.mjs` never dressed anybody for the winter before (`W.winter`).
- Tested: `check-all.mjs`, `body-test.mjs`, all five years opened in tablet mode without an error (triangles 1987 916,836, live 1,007,488). Looked at standing, walking, on seats and on the sand. **Not run: the eight browser tests**, which must be before any going live.

- **Hands** (his word, 27 December: "Yes fix hands. Can you show me their movements."). Two faults. `PPL_VTX` took every point of a hand for the palm (`plm` read `wA` after it had been set to 1), so no finger of the new people bent; it now reads the share from `aPS`. And Cora's fingers had no ring at the last joint and a slanting one at the middle: `fit-cora-fingers.mjs` (run once, it knows if it has been) puts rings just where the shader bends them, in all six bodies: 1,491 points became 1,556. The thumb folds over a closed fist; the thumb's painted nail is gone (it lay halfway down). In a side view the boxes beyond the first fingertip are the next fingers, a true overlap: checked by tinting each finger.
- **His rigged model** (a Meshy figure in a maroon suit, 27 December; private, not in the repo): 9,411 points, 9,994 faces, 52 bones, two motions (walk 1.03 s a cycle, run 0.63 s). For measuring only. Its walk: thigh 37 degrees forward to 24 back, knee 9 to 75, elbow 4 to 59, shoulders turning against the hips. Its fingers have three bones each but are joined together in the mesh, so it is no guide for hands. Numbers from it may be copied into the walk; nothing has been yet.

Open: his word on it. A sleeve still has a small corner at a sharply raised elbow; laces and pompoms are coarse close to; hair is heavy (#205).

## 2026-12-27, twenty-first round: Tony sings, arcades, a theme that makes room, Cora

His message of 27 December, in his words where it matters. **On the working branch only; not live.**

- **"an overlapping issue with people walking parallel to the pier".** Couples and groups were set out beside the one who leads, and on a pier the outer one hung over the water. Whoever walks on a pier is now given room inside its rails (`g_room.js`).
  `overlap-test.mjs` now watches everybody in every year at forty moments of five minutes: nobody on the air beside a pier.
- **"the edges of water and sand along the inlet".** Sand slopes under the water there, with a wet band and a thin line of foam that comes and goes; in the snow the white stops short of it (`g_surf.js`, `b_world.js`, `g8_land.js`).
- **The quick *th*, nose and chest; "live" said right; singing**: see `VOICES.md`. Tony's whole bank was recorded again with the free voice maker.
- **Tony sings** (`g_song.js`) once they have flown side by side for nine seconds: two or three lines, then Vinny has had enough. A minute later he hums low to himself. Coming down ends it.
- **How they got to 1987** (`g_tour_lines.js`: `jobs`, `home`, `ways`) and seven more things of that year. Facts in `HISTORY.md`.
- **Arcades** (`g9h_arcade.js`), open fronts on the boards and on the Ocean Pier, with a room to go into and somebody to talk to: a penny arcade in the old years, the dark and the carpet in 1987, half of it switched off in 2027.
- **The theme** (`g_score.js`, `music/score.py`): a waltz of the game's own, bed and tune apart. "It might have to be adaptive so, the background music, when heavy, doesnt become an issue": the tune stops and the bed drops to two fifths at the first word anybody says, comes
  back a breath after the last, and gives way entirely to a place's own music. How loud: `LV`, one line. He has yet to judge it by ear.
- **Cora** (`g_cora.js`), the steward's own figure, made with ChatGPT and put into the repository by him (`assets/cora-in-ink/`, unchanged). In 1987 she is on the open sand east of the jetty by the Grand Pier, looks out, walks, turns to the birds, greets and talks, and goes
  home up the beach at dusk or in the rain. `pack-cora.mjs` packs her three figures (near, middle, far) and four movements into one file of 400 KB (`ac-people/`), fetched only in 1987. She has her own skeleton and ink, lit by the town's sun. The going-live list
  of folders has `ac-people/` in it now.

- **Checked:** all quick checks, the body test and the eight browser tests on this version; every one of 1,667 new takes heard by a word recogniser (12 words in 100 misheard for Tony, 4 for Cora); 264 takes that moved to another pack
  compared byte for byte. In the air the theme lies about 7 dB under the voices, and about 14 under when somebody talks. The old list `cast-v1.json` still names packs that are gone; the game does not read it.

Learned (opinion)
- Her line grows heavy on the side away from the light and thin on the lit side, which is what he asked of the crowd's line; the same recipe would cost the crowd no points.
- A rule that a thing may happen again needs a test that waits for the second time: Tony's song had been set never to come back.

Open
- His ear on the theme's level and on Tony's singing; his eye on Cora. Whether the crowd should take her line.
- Finer hair, a two-piece's fold at a raised knee, a fuller breast when leaning (from the twentieth round).

## 2026-12-25, twentieth round: grown women, thin wrists

The nineteenth round went live on 25 December at the steward's word (edition `2af18794`, main at `b94e924`; five years played there, voices and the racing game open, no errors).
Then his words: "Study figure drawing. That last woman's ribcage seemed too big and possibly oriented wrongly. The women also seem to have no breast fat tissue. This is
important to get correct if we want women to look like adults and not children", and, with rings round the study woman's neck and forearm, "Neck and forearm bone thicknesses".
- **What was wrong.** Her bones were right (72 cm round the ribs, 76 with the muscles). The skin was laid on in one smooth coat that added 12 to 16 cm there: it padded the ribs and
  ironed the breast flat (97 cm at the bust, 93 under it), and the belly stood as far forward as the ribs, so the cage read as an upright barrel.
- **The breast** is a body of its own now (`breast` in `anatomy/anatomy.mjs`), laid on after the skin, in the pose too (`rig.mjs`): from the second rib to the sixth, sloping above, full
  below, a fold under it. The skin over her ribs is thinner, her belly lies back under the arch of the ribs (`flat`). A heavy woman keeps her old weight there. Study woman: 97 at the bust,
  about 76 to 80 where the breast ends, 72 at the waist, 103 at the hips. For comparison, two surveys found by search (women soldiers: about 91, 77, 84, 99; read from a table whose rows were partly out of line).
- **Neck and forearm.** The study's neck went from 12.6 to 10.3 cm across, her wrist from 18.5 to 15 cm round, his from 18.5 to 16 (`taper`, `nk`). The game's tables had thin wrists already, but
  the measured skin laid on whoever is near (`e3_muscle.js`) added 2 to 2.5 cm round the forearm above the wrist. It adds nothing there now.
- **Made again:** `to-game.mjs <folder> <out> her 31` cuts only the woman's trunk below that height; all fourteen poses anew (`to-muscle.sh`, whose one argument is the file to write). The arm that leans draws
  the ribs along by .3 in the measuring too, as in the game since the nineteenth round (it still said .66).
- **Hair** in front lies on the breast and what is worn there (`over` in `nfLocks`); before, its ends came through the cloth. No points were added.
- `check-figure.mjs` holds it: the breast, the waist, a child's straight front (children are never cut from her table), nothing added above the wrist.
- Left: an end of hair can still slip into a wide summer dress; a frock of 1927 is flat by its cut.

### The same day, after his pictures of her redrawn (seven: front, side, three-quarter, back, and leaning on a towel)

- Her outline was measured in his pictures every 3 cm, from the front and the side, and laid over the study at the same height. The study was 2 cm too wide on each side at waist and hip, 5 cm too deep in
  the upper back, and bulged at the outside of the thigh. Shoulders, knees and ankles agreed.
- Taking the difference off the skin alone ate holes in her. So the whole frame is narrower (`FRAME`, `frame` in `anatomy/anatomy.mjs`): bone, muscle, breast and skin are drawn in together, as paths,
  so the rig bends the same narrower muscles. What runs out to the arm keeps its end there. These are no longer the measured bones: they are those bones on a slighter woman.
- Waist and back follow the pictures nearly whole; hip, thigh, seat and breast only part of the way, because the woman of the pictures is a slim one and a whole crowd starts from this figure
  (tried whole: the slightest women looked like girls). Study: 87 at the bust, 63 at the waist, 94 at the hips.
- Her legs are cut anew too (`her` in `to-game.mjs`). Her arms hang nearer the hips, wider only over a skirt (`hng` in `e_people.js`). Of those who lean on their hands, two in five have a knee up.
- The pictures themselves stay out of the repository. The eight browser tests passed on the version before this one.

## 2026-12-25, nineteenth round: the shoulder blade, lifted arms, ankles and hair

From his iPad pictures: "The npc shoulder/arm movements are kinda weird, especially arms raised over head. The ankle joint with foot movement seems a little stiff and simplified"; "Some characters tops of heads have bald spots"; "Her arms and lean are still off, check reference for correction"; and, with two redrawn versions of one of my own pictures, "I think you are having issues with the floating scapulas and how muscles, bone and fascia hold with it". **On the working branch only; not live.**

Done
- **The shoulder.** He was right about the cause. Leaning back, the ribs and the breast followed the arm by two thirds, so neck, shoulder and breast ran into one sheet. Now the ribs keep the breast (0.3 at most), the turn is spread down the length of the shoulder muscle, and the head of the arm bone is a ball under the skin (`THE CAP`, `e_people.js`), whichever way the arm goes. The armpit is a fold again. The belly goes flat when the trunk is drawn long. The top of a two-piece suit runs under the arm and slants to the back, clear of the fold.
- **Lifted arms.** Waving, playing, calling, shooing and shaking a fist held the arm up like a plank. The upper arm now goes to about the level and the forearm stands up from there, the hand a little later than the forearm. One who points, points at the bird.
- **The ankle** bends over the length of the heel cord instead of in a collar, and a foot in the air hangs with its inner edge up and comes level as it is set down.
- **Bald spots.** The far figure's cap of hair had flat facets that cut under the skull, up to 9 % of the scalp. It stands off by as much now. On an iPad everybody but the nearest few is drawn with the far figure, and those few places went to whoever stood first in the list; now they go to the nearest.
- **Long hair** on the far figure: three sides to a lock instead of four and more steps along it, so it curves (9 points more to a head). It lies on the shoulders and no longer stands on them as a box.

Learned (opinion)
- His redrawn pictures over the same view are the best measure there is: laid over mine they showed the height and the lean were right and only the holding together was wrong.

Open
- The far figure's seat has square corners. Tony's accent trial awaits his ear.

## 2026-12-24, eighteenth round: whoever is near has a heart and lungs

"Is it possible to render interactions on a proximity basis. So any character could potentially trigger advanced behavioral diagnostics. Current activity 1-10 -> heart rate -> breathing pattern -> voice control adjust ->
response execution?" Yes, and it is built in that order. **On the working branch only; not live.**

Done
- **`g_vital.js`.** Anyone within 200 units (about nine metres) of the bird the player flies, two dozen at most, has a body that is reckoned. *What they do*, 1 to 10, is in METs, the unit doctors use (1 at rest, about 3 at a stroll, about 9 at a run).
  *The heart* lies between a resting rate and a highest one (208 less 0.7 for each year of age: Tanaka, Monahan and Seals, 2001), as far up as this body is being asked for; age and weight lower what it can do. It goes up quickly and comes
  down slowly. *The breath* deepens with work and goes quick and shallow with a fright. Farther off, people breathe as before and cost nothing. What they went through stays with them and wears off while the birds are elsewhere.
- **The voice** (`vitalVoice`, `voiceGasps`). Out of breath, a line comes in short runs with air drawn between them, cut where the recording is quietest, so never inside a vowel; a little higher, more breath in it. In a fright it is higher and
  trembles. Between lines they are heard panting, in and out with their own ribs (`airBreath`).
- **What they do next** (`vitalBias`, `vitalDo`). Out of breath they wave the bird off instead of chasing it; past a point they stop whatever they had begun and bend over with their hands on their knees, and say so (`PUFF`, eight lines, 64 new
  takes with the free voice maker). An old stout man gets there in one chase, a lad of 22 hardly in four.
- **No points added, no new numbers for each person**: 24 rows of four numbers a picture (`uVit`), found by the person's own number. The sums take about 0.02 ms a picture for two dozen people.
- **`check-vital.mjs`** (in `check-all.mjs`): sixteen rules, no browser: rest is rest, a chase goes up by age and weight, the breath never jumps, a fright is not work, he has his breath back two minutes later.
- **Town names** (`towns.py`): 44 New Jersey towns as they are said there, from the steward's list (Newark "Nork", Paramus "puh-RAM-us", Absecon "ab-SEE-con"). For recordings made from now on.
- **Tony's accent, on trial**: the steward sent notes on the *th* that is neither *th* nor *d*. A sample with it was sent to him; nothing of Tony's in the game has changed. He decides by ear.

Honest about it
- The town's clock is quicker than ours: a chase is over in three seconds. So the heart and lungs answer about five times as fast as real ones, or nobody would ever be seen out of breath. The proportions are real, the seconds are not.
- Resting rate, how much age and weight take off, and when somebody has to stop were set by hand, within ordinary ranges. They are not measured.
- The numbers are nowhere on the screen in the game; they are read out only in the film made for him.
- Somebody winded still says nothing at times: when three others are talking, or the birds are in a line of their story.
- Tested at commit 38a32ff: all of `check-all.mjs`, `body-test.mjs`, and the eight browser tests, one at a time; all pass (`foot`, `rest`, `play`, `overlap`, `roof` and `glow` in all five years). Not tried on an iPad.

## 2026-12-24, seventeenth round: a push is a force

"I think youre trying to puppet the look of gravity when a force needs to be applied and force the skeletal framework to hold to look natural." He was right: a knocked person played a movement written by hand
(arms up, two steps back), whoever they were and wherever they were struck. **On the working branch only; not live.**

Done
- **`g_body.js`, a body with weight.** Weights at the joints in the shares the tables give, bones that keep their length, gravity on every one, muscles as turning forces with a limit that answer 0.09 s late, feet that hold only within a
  sole's length and grip. When the weight goes past the feet a foot must go out and catch it. No step is written: it is taken because they would fall. A heavy man moves less than a light one from the same push, and an old one is weaker.
- **`g_knock.js`, the hook-up.** The bird's weight, pace and height make the push; a walker begins with the feet where they are and the pace they have. Four bodies at once; everyone else stays the crowd's cheap figure.
  The picture gets 32 numbers a body (`uBod`). No points were added.
- **The skirt** lies round the two legs wherever they go (`acwPost`), as a rope round two posts. Before (and in the version before this one too) a leg came through it when she stumbled.
- **`body-test.mjs`**: 1,152 pushes on eight kinds of people, high and low, from twelve sides, half a minute, no browser. It first asks whether this is physics at all: a push gives the speed the weight allows, who has nothing under them falls as a
  stone falls, the heavier move less, nobody moves whom nothing pushed.

Learned
- A leg can push, never pull. While it could pull, a walking child struck from behind was dragged through the ground (52 of 216 pushes).
- A landing foot a centimetre too long slams the hips down. The foot gives way, never the hips.
- `foot-test.mjs` found what the films did not: for the first picture after the blow the figure had no place at all (a number that was only set at the body's first step). The body test looks at that moment now.

Honest about it
- The legs weigh nothing of their own: a foot in the air is carried to its place, not swung.
- "A hand at the collar": who is past what a step can catch is held back a little. It comes into about half of the pushes on people who stand and all of those on people who walk, mostly for a moment. Nobody falls flat, yet.
- A big man whom a bird bumps on foot hardly moves (4 cm). That is right by weight, and may be too little for a cartoon.

## 2026-12-24, sixteenth round: one skin over the muscles, and the line back in charge

"I wonder if having some sort of fascia element could help with movement, range of motion, and hanging muscles. We still need to ultimately simplify and use the neoproto style linework." Yes to both, and they are the
same step. **On the working branch only; not live.**

Done
- **The sheet** (`anatomy/fascia.mjs`). In a body one taut skin of tendon-stuff lies over all the muscles and is fast to the bone along a few lines. The same is now laid over the measured maps when they are packed: it
  presses the ridges of small muscles down, runs straight across the hollows between them, carries a pull on to its neighbours, and is held down at its ties. With the arm back the ties of the back lie elsewhere: the
  blade slides toward the spine and its edge stands out. It costs the game nothing: the same maps, the same points, no new measuring.
- **The line.** Only the ties are drawn: under the breast (one stroke, heaviest by the pit of the arm), the arch of the ribs, the middle, the spine, the edge of the shoulder blade. Each swells and runs out at both
  ends, none closes a shape, and all are thinner in the light. The game gets the curves themselves (`FBM_SEAM`, 3 KB) and works out how far each place lies from them when it makes its picture for the graphics card.
- **Flat colour and one shade** in place of the painterly modelling: the shade falls by the broad form, the relief leans on it softly.
- **Neck to shoulder** of who leans back: down from the neck, a dip, then the round cap, as in his drawing. It ran level before.

- **Feet hold through a start and a stop.** The foot test failed on this version in 2027 (15.9 of the 15 allowed), and it was right. Five causes. The page works out when a walker's feet come together, so that they stop
  there; that sum did not know the new bodies' leg length, weight or limp, and they stopped in mid-stride (`gaitOf` now has all the picture has: **whatever changes a step in `PPL_VTX` has to be changed there too**). Setting off
  and stopping, both feet were eased into place at once, and the standing one was dragged two units back: now it stays where it is and only the other one moves. And who walked past a little tram, or
  stepped aside in its lane, was moved by the tram and not by their feet: their steps go by it now (`acwJz`, `acwRz`). Who stood and was knocked went off at once while the body was still turning, the feet stepping the way
  it faced: the feet now step the way they go (`acwWy`), whatever the body does above them. And who is knocked from behind stumbles forward and then turns round to see who it was; they used to spin half round and go
  backwards. Slipping is 0 to 8 in a hundred over five years (it was 2 to 16); the test's limit went down from 15 to 12. Left: for a frame now and then a toe goes 5 cm into the boards in a quick jump back.

Tried and dropped
- A hard-edged shade that followed the relief broke into blotches. A line wherever the map lay deep came out as dark holes. What is drawn has to be a decision, not a threshold.

Honest about it: where the ties lie was set by hand, by the measured forms and by his drawing; they are not themselves measured. The sheet does not yet limit how far a joint goes.

Open
- The cap of the shoulder still shows its corners close to: it has few points there. Arms and legs have the sheet but no drawn lines yet. Hair is less fine than his.

## 2026-12-24, fifteenth round: the muscles measured on a real body, and lit so that they show

"Dont give up. We still have to figure out this muscle issue", with his marks on the picture of the reclining man and on his own drawing: red lines through chin, shoulder joints, nipples and the last ribs, and a
blue line from neck to shoulder that climbs all the way. **On the working branch only; not live.**

What was wrong (several faults, which hid one another)
- **The preview lit backs from the wrong side.** The picture box had the lens in the wrong place in its shader, so earlier pictures of backs, judged by both of us, showed light the game never had. The game itself was
  right. (`h_tail.js` sets the lens's place each frame.)
- **The muscles were guessed.** In the study they were thin cords between the right points. They are now 73 strands measured on a real body's muscles (`anatomy/muscles.mjs`, made from the open data named there;
  numbers only, no mesh is kept here), with `fit` for how developed they are. The shoulder's cap lies over the breast muscle and turns with the shoulder blade; the muscle from neck to shoulder is filled in.
- **Behind the hip there was nothing.** No large muscle lay there, so the skin fell in by up to 10 cm beside the spine: dimples above the waistband, a ridge through the back of a seated woman's suit, a suit that stood
  out like a shelf. The measured muscles of the hip were laid in, the flank drawn in (`slim`: the measured man was thick there), and the trunk below the ribs cut anew into `e3_tables.js`
  (`to-game.mjs <folder> <out> 26` cuts only what lies below that height).
- **The maps were too coarse and seen only from the side.** There are now two more, the trunk from in front and from behind (`F`, `K`), two bytes to a cell instead of one, and the slope is right at rest.
- **The light spent its contrast on the sunny and the shaded side** and left none for the muscles. Now the broad light is gentle, and the muscles' own relief is laid over it at full strength with a ceiling, in the shade as
  in the sun; the hollows between muscles take a warm red shade (`PPL.mf` in `e_people.js`, "the form is lit as a painter lights it"). This did more for the likeness to his drawing than the last three changes of shape.

Also put right
- Shoulders of who leans back stand at the height of his red lines (9 cm above the hanging ribs). In a long back over short legs the straight arms would then not reach the ground (up to 3.7 cm short, found by
  `check-figure.mjs`): there the shoulder is pushed up by that much less (`acwGap`).
- Socks go with the calf in them (the calf came through). The suit's cloth lies on the skin at its edge. The light does not follow muscles in the stretched pit of a raised arm, where it broke into specks. Arms of grown
  men are fuller.

Learned
- Look at the study's own skin, in slices, before blaming clothes, joints or shader: the hip's fault showed in four different places and was one missing muscle.
- Compare light before form. Two figures of the same shape, one lit broadly and one lit for its relief, do not look like the same body.
- After any change to the study, the tables or the shoulder's weights the maps have to be measured again (`anatomy/to-muscle.sh`).

Where the muscles' measurements come from: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International" (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html).

Cost: `e3_muscle.js` is 488 KB (was 77), the page 15.1 MB; near people only read the maps, twice as many of them.

Open
- His shoulders are a little rounder on top than ours, and his hair finer. Arms straight out: the pit still shows a small gap close to. The heavy woman's leg table takes a huge number when it is cut in full (a ray finds
  nothing); the old one is kept.
- (Put right in the sixteenth round:) people who are knocked and step back quickly slide about 22 in a hundred of their way in every year; the foot test's whole scene stands right at its limit of 15 because of it. Older than this round. The test now
  watches longer where few people walk (in 2027 the same version came out at 0 and at 32); its limits are as they were. It also caught a fault of this round: for an hour the calf's shape went into the shoes too, and their
  soles into the boards.
- Two more of its kind, found by looking at the sheet of twelve after every check had passed: a leaning child had flaps of skin beside the neck (the arm lowered its shoulder and the trunk was not told), and the red of a
  leaning woman's suit stopped short at her side (the paint asked how far a place *goes* with the arm, which a pose changes, when it should ask where the place *is*). Both are held by `check-figure.mjs` now. Look at a child, a
  woman and somebody short-legged, not only at the man the drawing was made from.
- Points, counted over ten kinds of people, live version against this one: near 7,799 to 8,224 (5% more), middle distance 2,255 to 2,260, far 714 to 763 (7% more). The steward asked whether they are still being conserved:
  held, not yet saved. The study's body needs 2,660 places where the game's uses 4,590; that cut comes once he is content with the form. ("No more points than before", further down, is against the round before.)
- Not tried on an iPad.

## 2026-12-24, fourteenth round: real muscles on moving bones, in place of the painted ones

"We might want to go back to the original rigging with muscles instead of putting fake muscles and adjusting the simplified version?" and "Are the muscle too simplified or not the right elasticity?" Both were
right. **On the working branch only; not live.**

Done
- **The study can move** (`anatomy/rig.mjs`). Its muscles are fixed to the bones at both ends, the bones turn at their joints, and fat and skin are laid over whatever shape results. The shoulder blade slides round the
  ribs as the arm goes (`scapular rhythm`), and the biceps' tendon crosses the elbow, so bending the elbow pulls on it.
- **Elasticity** was the bigger fault of the two. Each muscle had stretched evenly from end to end, tendon and all, like a rubber band. Now a tendon keeps its length and only the fleshy part changes: it bunches and
  thickens when its ends come together, thins and goes taut when they part, and keeps its volume (`TENDON`, `TAUT`, `WORK`).
- **Too simplified**, also yes: the breast is now several strands that fan out from the arm, and the belly has its separate swellings.
- **Into the game as measurements.** `anatomy/to-muscle.mjs` poses the study seven ways (at rest; arm back, forward, out, up; elbow bent; knee bent), a man and a woman, and measures how far the skin lies outside
  or inside the game's own smooth figure in the same pose. That is 26 small maps, 77 KB (`e3_muscle.js`), one picture for the graphics card. A person near the lens is the smooth figure with those maps on it: every
  point is moved by them before its joints turn, in the proportion in which that person's arm is back, forward, out or up, and the light turns by their slope. The muscles that were painted on are gone.
- Strength by person: plain on a lean man, 0.7 on a woman, faint on a child or a stout person; clothes take half of the change and none of the detail.
- Faults cured on the way: a hairline of daylight round the shoulder (a person's fat was grown from two different middles, the trunk's and the arm's, and the two disagreed where they meet); a web of skin under a raised
  arm (it now takes the short way across); skin over the top edge of a bikini bottom; a square round the navel; a crack where a bare arm leaves a bathing suit or a tank top.
- `check-figure.mjs` holds the maps (whole, within reason, no step at their ends), that they reach every part they should, and that a dress without sleeves agrees with the bare arm. `check-all.mjs` runs its checks three
  at a time: 40 seconds, was 80.

Learned
- For a day the arms and the trunk had the muscles' light and not their shape: the tag their points carry shut them out of the moving. It looked nearly right, which is why it lasted. When a change should alter an outline,
  look at the outline.
- Measured detail is not all wanted. The furrow down the forearm is in the maps and is true, but at this size it reads as a stray pen line, so it is softened before it is packed.
- Where two pieces of a body meet, whatever moves one must move the other by the same rule: the shoulder's crack came back three times in three guises (the amount of fat, the amount of muscle, the light).

Open
- With both arms straight out to the sides the front of the shoulder is still a little patchy close to. Few people stand so. Shading has small steps in it at arm's length from the lens.
- Not tried on an iPad. The figure has no more points than before; what is added is reading the maps, for near people only.

## 2026-12-24, thirteenth round: the game's people built on the study's bones

"Yes to both": Tony's new voice to the main site, and the game's people from the study figure, rigged to the skeleton, on the working branch only, one man and one woman first, dressed, walking and
sitting. **The people are on the branch only; not live.**

Done
- **The body is the study's.** `anatomy/to-game.mjs` cuts the study's skins (a man and a woman, each also heavy) into level slices about the skeleton's own joints and writes `e3_tables.js`: how wide, how deep before
  and how deep behind at each height, how the true outline differs from an egg, and how much further out each place lies on a heavy person. `e3_body.js` builds the figure from those slices. No scan or model
  is in the game, only numbers. One man and one woman serve everybody, so the children, the crowd of every year and the story's own people all changed with them.
- **Joints where the bones have them.** The back bends along its length (half of a lean at the hips, half up the small of the back) instead of tipping at the waist like a lid; the seat stretches and the groin
  folds; the shoulders are carried behind the hips; arms and legs are set by where the hand or the foot has to be.
- **Dials for each person** ("Are you able to make subtle skeletal changes, gait movements and fat distribution changes to make enhanced character variations?"): length of leg, width of shoulders, hips and frame,
  neck, knees in or out; weight from thin to stout; where it is carried (belly, or hips and thighs); and the walk follows from the body: stride by leg, a stout person's sway and wider stance, a sore hip among
  some of the old.
- Clothes were cut again for it: shirts fall from the chest and over the seat, skirts lie on a lap and on a bench instead of hanging through it, belts, cuffs, socks and shoes fit, trousers do not show through a shirt.
  The pawnbroker's cardigan covers her skirt's waist, Ray's blanket covers his shoulder, and the clockmaker's apron has its pocket back.
- **"This motion looks wrong"** (a man leaning back on his hands on the sand): his elbows were bent and his back stiff, so no weight went into the arms. Now the arms are all but straight, the hands planted as far
  back as they reach, the shoulders pushed up, and the hips roll back under a rounded back. The rounding serves everyone who sits.
- **"Make sure the reclining man's hands and forearms are facing the right way"**: they were not. He stood on the thumb edges of his hands, palms facing each other. The first
  answer laid the palms flat with the fingers pointing straight back. He corrected it with three photographs of his own hand on the floor: **"The hands should face to the side/slightly forward with thumbs face
  more forward"**. So: the arm nearly upright over the heel of the hand, the wrist bent back almost square, the forearm hardly turned, the fingers fanned out to the side and 20 to 34 degrees forward, the
  thumb opened ahead; and the back leans less (24 degrees, not 32), because the arm can only stand up if the shoulder is high enough. It is worked out for each body (`acwPalm`, `acwProp`), and
  `check-figure.mjs` holds it for every size. It also cured the one browser test that had failed, two pairs of neighbours on the beach whose hands had met behind them. (His photographs are not in the repository.)
- **"Some better photos"** (the whole pose from the front, from behind and from the side; stock pictures, not in the repository). They showed what a hand alone could not: the forearm goes out from the
  upper arm at the elbow, so the hands stand 11 to 14 cm wide of the shoulders; seen from the side the arm is almost upright; the shoulders are pushed up further; the fingers go nearly straight out (5 to 28
  degrees forward). All of it is in the pose now and in the check, which also holds the hand to the ground (within a centimetre). From behind, two faults showed: the skin of the back came through a pair of
  briefs when the back rounded (one ring of the skin lay lower than the briefs' edge at full width; it now lies at the edge, and what is under the cloth lies deeper), and dark glasses had no arms to the ears.
- **"Did you include both the radius and the ulna"**: in the study, yes; in the game's arm, no. Now the forearm flattens toward the wrist (it was nearly round, about 5.7 by 6.4 cm on the man; 4.3 by 6.6 now),
  the ulna shows where it lies under the skin (the point of the elbow, the knob on the back of the wrist: `fbUlna` in `e3_body.js`), and a turned forearm rolls over the ulna's side and not about its middle.
- **"I think the shoulders can lock and the ribcage sags and stretch pectorials"** (looking at the same photographs): the shoulders stand 8 cm up from where the ribs hang, and 3 cm back; the neck and the
  head go down with the ribs, so there is a hollow between the neck and each shoulder; the breastbone comes forward; the elbows are all but locked (11 degrees at most). The pull is spread over the side of the
  ribs and the breast (they go part of the way with the arm), which draws the lower line of the breast up to the armpit and took most of a pinched fold out of it. The back leans about 23 degrees, not 29.
- **His drawing over my sheet of twelve sitters** (a finished illustration on the same bodies, no words; not in the repository). Taken as the finish to aim for on people near the lens, and measured against it:
  the muscles are modelled by light instead of drawn with lines (`pplFlesh` in `e2_paint.js`: a height for each muscle that shows, strongest on a lean man, half on a woman, faint on a child or a stout person;
  the light falls on that height, so nothing is added to the body itself); the shade on skin is a warm brown and no longer mauve; the line round the figure is thinner and dark brown, still heavier on the side away
  from the sun; the shoulders of someone leaning back are domes with a dip toward the neck; heavy arms taper to the wrist; finer strands in the hair, fuller brows on men, calmer eyes.
  Not taken over: stitching, elastic waistbands, leg hair, paper grain.
- Three faults turned up on the way. The turned-in edge of a trouser leg or a sleeve faced the wrong way, so what one saw there was the back of the ink line, a thick brown ring: now it is cloth. A hair's breadth of
  daylight stood between chest and arm at the shoulder, because the chest went only 99 hundredths of the way with the arm. And two people on one beach blanket could have a hand through each other since the leaning
  hands went out to the side: a leaner now has the room the hands need (`REST_ARMS` in `g_rest.js`), or sits another way.
- Tony's voice went live first: see the eleventh round.

Learned
- A pose set by one pair of numbers fits one body. With legs of different lengths the shoulders come to different heights: say what must be true (the arm straight, the palm flat) and let each body find it.
- Look at a hand from behind and from above before believing it. From the side, a hand on its edge passes for a hand laid flat; it had passed several looks and he saw it at once.
- Then try the pose with your own arm, or ask what the joint does by itself: hang the arm, bend the wrist back, and the fingers already point outward with the thumb ahead. The version that needed the forearm
  wrung round was the wrong one. The same final hand can be reached by several turns; choose the one that asks least of the wrist (bend it back first, then a little to the side).
- When one layer comes through another, colour each layer differently and look, before changing how deep they lie. Two guesses about the briefs cost four pictures; the coloured one showed the cause at once.
- When a dark line is too thick to be a line, ask whether it is the back of the outline seen through a face that looks the wrong way.
- The arm's reach was worked out for shoulders in a place where they are not drawn (in the poses on the sand). When a pose is off by the same little everywhere, compare what the solver assumes with what is drawn.

Where the measurements come from: as in the twelfth round below ("BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International"; TotalSegmentator small set, Wasserthal and
others, CC BY 4.0). Numbers only.

Cost, points and triangles of the near figure (counted; the far ones are the same or 2% more): man in a suit 6,907/11,852 before, 6,943/11,924 now; woman in a dress 8,921/15,206, now 9,185/15,734 (the skirt needs more
rings to lie on a lap); a child the same. The study needs far fewer points than this; the game keeps its own rings because clothes, folds and hands hang on them. So nothing is saved yet, and nothing is lost.

Open
- He judges the people from the pictures and the film. Main only at his word.
- One man and one woman carry every build. A child is still a small grown-up with a larger head; children's own proportions would be the next body to measure.
- A woman's arms beside a full skirt hang a little wide, and a purse hangs at the fist rather than in the fingers.
- An iPad has not been tried from here; the cost was measured by counting and on this machine.

## 2026-12-23, twelfth round: a study of the figure from the bones out

His idea: "if you built the template from a skeletal system then overlay muscle fat and skin, then simplify while keeping important parts and points". He said yes to a study before the
game is touched. It is a study only: nothing in the game has changed.

Done
- `anatomy/` holds the study. `anatomy.mjs` is a man of 175 cm and a woman of 163: the bones; the muscles, each fixed from bone to bone; fat, thick where it gathers and thin over the bony
  points; the skin over all. `skin.mjs` simplifies it, keeping the net closer round 37 named places, most of them where bone lies near the skin, the rest the small forms of the face, and grows the hair on the skull. `cell.mjs` draws one figure and `sheet.py` lays out
  five sheets (the man, the woman, what is kept, four builds of each, the heads). `all.sh` makes the lot; run it from an empty folder.
- **"Necks look compressed"**: the shoulders sat about 3 cm too high and the muscle from neck to shoulder was too thick. Both put right.
- **"Maybe a more realistic skull shape might help"**: the skull was a ball with a jaw. It is now drawn from its real parts (long back of the head, brow, sockets, cheekbone and its arch, jaw
  hung before the ear, two rows of teeth), and the face is that skull with its flesh on, not the game's old head put on top. It made the biggest difference of anything in the study.
- **"Her nose profile is off"** (24 December): forms laid over each other swelled together and the simplifying wiped out what was only 2 or 3 mm. The face now follows one drawn line from
  forehead to chin (`LINE` in `anatomy.mjs`: how far forward at each height), the nose is set on it by itself, and the net there is made four times finer before it is simplified. The bridge
  runs nearly straight from the dip to the tip; before that it scooped in and ended in a knob.
- **"It's getting good. I think we can do better though"**, with nine X-rays of standing people. The figure was laid over two of the women at the same height. A first correction (back, skull,
  ankles, calves, kneecap, legs further apart) was shown to him, and he marked it: **"Still much room for improvement"**, with his own red lines down the skull, spine, back, belly, seat, thigh,
  calf and shin of the second woman. His lines were read off the picture as centimetres at 21 heights, and the figure is now bent to them (`BEND` in `anatomy.mjs`: at each height, where the middle
  line of the body stands, and how deep the body is before and behind it; found by fitting, not by eye). Her outline meets them to about 2 mm on average: the upper back is rounded, the waist
  hollow, the seat lower and further back, the belly forward, calf and shin behind the knee, the neck leans and the skull sits back on it. The man has the same posture, milder.
- **"Make sure the fit or lean woman's shoulders aren't too wide"**: at the upper arms hers were 17% wider than her hips; now 12% (38.7 against 34.5 cm), and in the average build 9%. Her arms hang a
  little further out below, so that they clear the waist.
- **"Careful with the convexity of the ribcage shape"**, with a side view of a seated skeleton beside ours. Ours was a wedge: a straight front that kept widening down to the last ribs. It was first redrawn
  by eye as one egg hung from the spine; the next message replaced that with real bones.
- **"Tops of rib cages are too wide. I think maybe you should download a male and female cad skeletons and copy measurements"**, with a ring round the first rib and strokes before and behind the top of the
  trunk. Done: the ribs, breastbone, spine, collarbones, shoulder blades and pelvis of the man and of the woman are now set from numbers measured on real people (`bones.mjs`, made from the sources below).
  What the real bones put right:
  - the top of the trunk, front to back, at the marks: 18.4 to 16.6 cm at the collarbone (his), 16.9 to 15.3 just above it. The top of the breastbone sat level with the first chest bone of the spine; it
    belongs about 4 cm below, so that the first rib runs down as it comes forward;
  - every rib now drops from spine to front, by 4 cm at the first and up to 11 at the seventh to ninth, and is widest at the side and behind the middle, not at the front;
  - the chest part of the spine was about 3 cm too long, and one low-back bone was missing (four, where there are five);
  - the crest of the hip flared outward: its top belongs nearer the middle (9 to 10 cm out, not 14), its wings run back and join the tailbone, and the sitting bones were too low and too far apart;
  - the chest muscle is a fan laid on those ribs, from the breastbone and the collarbone to the arm.
  Her outline was then brought back to his red lines: 1.7 mm off on average before simplifying, 2.2 after; the worst place is the front of the neck, 9 mm.
- **Where the measurements come from** (numbers only; no model or scan is kept in the repository):
  - a whole male skeleton: "BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International" (https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html, read
    24 December 2026; older copies of the data name another licence);
  - the ribs, spines and breastbones of nine women and six men, and the pelvises of eight women and eleven men, from body scans: TotalSegmentator, small set, Wasserthal and others, CC BY 4.0
    (https://zenodo.org/records/10047263).
  - No whole female skeleton was found free to use, so hers is the middle value of the nine women, brought to 163 cm. Most of them are over 60, and they are hospital scans; her lowest ribs are drawn in by 7% for a
    slim younger woman, which is a judgement, not a measurement. Her arm, leg, hand, foot and skull bones are still the man's, scaled.
- **"When lining up drawings, we need to make sure [they] are from the same viewpoint distance and height"**: the X-ray is level at every height (knee, ankle and the base of the skull are all seen
  edge-on), but it was taken from close by: what is nearer spreads wider, by about a fifth between the two legs, from a point just before the ankle. That is why the calf and the thigh have two
  edges. By that it was taken from about 85 cm (an estimate from the two edges, not a known figure). The figure is fitted to the middle of the two and drawn from there when it is laid over (`FAN=85,0`).
- **Weight as a large person carries it**, from the X-ray of one: belly down over the front of the hips, flanks, hips, thighs, upper arms, under the chin; head, knees, wrists and ankles as
  they were. Before, "heavy" was only a slightly wider man.
- The shadow of the jaw on the neck is drawn; it does more for the jaw than any line. The hair has a few long strokes that run the way it grows. His ear has its folds.
- Points, counted as separate places: body 2,660 (man) and 2,630 (woman) against 4,590 and 4,780 in the game today; the heads about 550 and 580, more than before because the face needs them, and the hair 330 to 430.

Learned
- The same bones with more or less fat and muscle give believable different people, and their joints stay put. That would serve the crowd better than scaling widths.
- A drawn face wants one clean edge of shade: the light on it is taken mostly from a plain egg, not from every hollow.
- Lay the figure over a real one, from the same viewpoint, before judging by eye: the straight back and the post-like shins had passed several looks. The X-rays are stock and medical pictures, for
  measuring only; none is kept in the repository, nor is his marked picture.
- A by-eye correction of a bone is a guess: the egg-shaped cage looked right and was still wrong in depth, slope and length. For anything with bones in it, look for measured, freely licensed data first,
  copy the numbers, and lay ours beside the real thing, level and at one scale. That side-by-side also showed the wings of the pelvis standing apart, which no measurement had flagged.
- Read a source's licence page again on the day it is written down: this one had changed.
- A mark-up by him is a measurement: read the strokes off as numbers and fit to them. It got further in one pass than several rounds of correcting by eye.

Open
- He asked what fewer points allow, and whether joints rigged to the skeleton would move more naturally. Told: room for more people, for hands, faces and cloth, and cleaner bending (the saving is
  expected, not yet measured on a phone); and yes, joints at their true places (hip inside the pelvis, shoulder riding on collarbone and blade, a spine that bends along its length), with timing,
  weight and the folding of the skin to follow. To be tried on one man and one woman first.
- The second woman's knees and hips sit 2 to 4 cm lower than the figure's; her legs are short for her height. The figure keeps ordinary leg lengths, lowered a little.
- He judges the sheets first. If he likes it, the way in is `e3_body.js`: its tables of width and depth at each height, and its joint places, measured from this figure; or this net itself, with
  the part numbers the shader bends by. Not tried yet: how the new net bends at shoulder, hip and knee, clothes over it, and the cost on a phone. Toes and separate fingers are lost at this
  number of points and would be drawn or given more.

## 2026-12-23, eleventh round: Tony's accent, dialled in

"Try dialing in tony's accent some more." **Live since 24 December 2026, edition 2d1f4d6a** (main `0bac1f8`; his word: "Yes to both"). Every file of the public page was compared with the built one, all five years
were played, and Tony was heard there.

Done
- **Measured against eleven men, not one.** Six from Newark, Cranford, Brooklyn and Long Island and five from the Midwest and the West read the same passage (International Dialects of
  English Archive; study only). What the six share and the five do not is the accent; what one man does may be only his own. The table is in `VOICES.md`, "Dialled in further".
- **What changed** in `cadence.py`: "aw" ends in "uh", "town" and "out" start further forward, r's after a vowel go to "uh", stressed vowels are longer beside the small ones, and "twenny",
  "Atlannic", "gotta", "wanna", "hafta", "useta", "supposta". He was sent the live one, `mid` and `thick` (`HOW`) on the same eight lines
  and said: **"3 is the best. Slow it down 5 %"**. That is `how='thick'` and `slow=1.05` in `WAY`: everything, pauses too, 5% longer.
- Tony's 1,460 lines are recorded again this way and packed (80 packs; Vinny's and every other voice's files are the same, byte for byte). Set beside the old ones, none came out cut or doubled: the middle one is 5.4% longer, the
  shortest the same length, the longest 19% longer (short lines that end in a drawn-out "-er" sound: "Who LIVES there?").
  Checked with the new recordings in: `check-all` passes (15 checks) and all eight browser tests pass in the five years. A speech recogniser heard 60 lines, new and live, side by side: leaving out the 7 short lines where it lost its place and repeated one word (4 new, 5 live), it misheard 9.3% of the words in the new ones and 9.7% in the live ones. With those lines counted it is 16.3% and 19.0%. So he is no harder to follow than before.

Learned
- Last round's worry that his "go" and "goose" were wrong came from having one man to go by. Against eleven it went away. Compare groups.
- A spelling is only a wish. `ɔə` was written to give "aw" its "uh" and the voice maker swallowed it; `oə` says it. Try spellings on the voice and measure, then choose.
- The voice maker never makes the same take twice to the last bit (spectra about 1.3 dB apart), so compare lengths and spectra, not samples.
- Rules on the speller's output need a look at every line they touch: "I got two" nearly became "I gotta", and "nineteen" lost its t.

Open
- The free voice maker still has no New Jersey voice in it; a ready-made one from his ElevenLabs account costs his credits (samples and a price first, and his yes).

## 2026-12-23, tenth round: five dates on the tops and bottoms, buying up the town, people with weight

**Live since 23 December 2026, edition 469b5d8c** (main `9651754`; his word: "Yes put it live"). All five years were opened on the public page, an old save made in 1989 comes home to 1987, and every
live file matches the build. The branch is live up to and including `e5f30c1`.

Done
- **The five dates** (his "Yes"): home 25 August 1987, the winter of 2027, 1927, 3 September to 14 November 1929, and a new stop, July 1932. Real weather and
  real closes for every day. 1932 is a town of its own (`g4e_32.js`): as many people as in 1927 with less in their pockets, shops shut, the savings window boarded, and
  Mr. Finch paying everybody back off a card table (`g5_time.js`).
- **The crash can be played** (`g9f_market.js`): the broker lends in 1927 and 1929 (three for one) and 1987 (two for one), takes bets on a fall, and sells them out when
  it goes wrong. They can sleep to the next day, a week, or a date that matters. The house holds at most $5,000 of their money, or one crash bought the whole town.
- **The town can be bought** (`g9g_land.js`): eleven blocks of four lots under their real street names. In 1932 for the taxes; at home a casino pays five times for a
  whole one. Yellow posts, gold squares on the map, and an errand on the screen for each step.
- **"There's an invisible boundary where you follow ray between buildings."** The house pulled down for the lane was not drawn, but its walls still stood.
- **"Make sure the charactars dont know things from time travel before there supposed to. Event driven dialogue?"** `g_know.js`: a bird's line carries what he must have seen
  first. The town's news and talk were written again for the new days, each from a record, and each piece told three ways: straight, as they say, and all wrong.
- **"Roof top grounding overlapping"**: roofs have a surface the birds stand on, and a shade under them; the two are never in one place on the ground.
- **"The beach towels glow and look kinda weird from far away"**: a colour below black in the far towels, blown up by the glow. Fixed for everything drawn that way.
- **"When they bump into each other they kinda slide"**: a push moves the body over its feet, then a step follows. Everybody's feet stay where they are put.
- Eight tests in a browser now (`CLAUDE.md`, "The game"), among them one that plays the money through its panels.
- **All of it is recorded:** 2,845 new takes; 755 takes of 1989's talk that nobody says any more are gone, the first recordings all kept. Fifteen checks and all eight browser tests pass in
  all five years. Against the live game the page and its list of voices are 116 KB more to fetch and the voices 48 MB more to store (a voice is only fetched when somebody is about to speak).

Learned
- **Lines written straight into code are silent**, and no check noticed for weeks: the birds' answers at Mr. Finch's window and at the Don's feast were never recorded. They live in
  the tables now.
- `pack-scenes.py drop` keeps only what the six line lists ask for, and other lists have voices too (`cast-v1.json`): to clear old takes out, give it everything except what the old lists had
  and the new ones do not.
- Check a sentence of history against its record before writing it, not after: six of the notes drafted for 1932 said more than their records did.
- A test that turns the clock back between runs breaks the birds' strokes (`W.last` must never go backward). It is the test's fault, not the game's.
- `foot-test.mjs` lets a foot slip by up to 15 per cent of the body's own movement (it was written with 10), and `glow-test.mjs` lets one dot in 200,000 by: both were loosened when the
  rule proved stricter than the eye. If he sees sliding or glowing again, look there first.

Open
- **What a lot cost in 1932 is a guess**, as is the autumn of 1929. `HISTORY.md` says so; the birds' screens do not.
- The Sultana Palace stands open in 1987, three years early, as the game's licence.
- Ears: the Don on the tablet, Tony's words, the transatlantic accent (for everybody in the old years, or only the well-to-do?).

## 2026-12-23, ninth round: whole signs, right prices, one-way tunnels, the story's people redrawn, a worn 2027

**Live since 23 December 2026, edition 08e10ed6, together with the eighth round** (his word: "Put live"). It began with five pictures from his tablet.

Done
- "Some of the signs are missing half." The glaze that lays colour into shadows darkened the lower half of any sign it touched at an angle (`g_sun.js`). Signs are whole in all years.
- "The older mid level importance characters haven't been updated." Dottie, Ray, Mac, Dee, Mr. Finch and his heirs, Miss Wren, the pawnbroker, the guides and the rest now have the
  crowd's own bodies, each in clothes of their own (`e4_cast.js`). Nobody stands in a tent any more; the overlap test asks after them too.
- "I don't know what the unclaimed means." It was money the pawn shop owed them. It now pays at once; old coins can always be sold there; every sum says what it is and which year takes it.
- "I want you to make sure pricing is correct on a timeline basis … time the stock and real estate pricing at the tops and bottoms." A broker's board by the Finch window (`g9f_market.js`)
  sells slices of the averages at the real close of the real day, and lots on the meadows, in the Inlet and on the Boardwalk, at prices from 51 new research records (`ECO`).
  1929 now runs to 14 November, so the bottom (the 13th) can be waited for: they can sleep to the next day there. The $2 lot is gone.
- "All the tunnels will be one way and in different locations." A ring (`g9c_ways.js`): 1989, the old pipe on the sand; 2027, the dumpster; 1927, Augie's trunk on the Pelican's roof; 1929, a
  great wooden organ pipe by the hall, which leads home. Nobody tells them the last one. The Junction is gone.
- "A little more surprised about the differences between times and especially the cell phones." They see what people are doing with their hands before they know what the thing is, and work it out
  over ten steps (`PHONES`).
- "The current day version should seem a little more ragged and collapsed economically." `d8_worn.js`, from the records: see `HISTORY.md`, "Worn down". Eleven new places the birds remark on, six
  new conversations.
- People repeat themselves less: when everything that fits has been heard lately, they talk of something else (`scThread`). Thirteen pieces of news for 5 to 14 November 1929.

Learned
- The first worn town was overdone: flaking paint read as camouflage and too many boards were new. Wear reads best when most things are only tired and a few are ruined, next to a shop that is fine.
- Rust and missing letters on signs must be few: he has just complained of half signs.

Next (his word, 23 December 2026): "for the next iteration, i think we should move the dates to time the peaks and busts. But the current day is what it is."
Then: "Let's get the dates dialed in first. I want them to play the crash on the market but the atlantic city acquiring land
monopoly theme is important also. So they meed to buy up properties at some point." **Agreed and built in the tenth round:** summer 1927 (find money, buy shares, 186) → 3 September to 13 November 1929 (sell at 381, bet on the fall to 199) →
a new stop, July 1932 (shares 41, land on the floor: buy whole blocks) → home, moved from 1989 to 25 August 1987 (2,722;
the crash of 19 October is the deadline; casinos pay most for a block they need). 2027 stays. What a lot cost in 1932 is not
recorded: the $100 sheriff's-sale bids (ECO-013, 038) are the lender's formality, so any 1932 price is a guess and must be
called one in HISTORY.md. New records for this: ECO-052 to 054.

Open
- **The land prices of 1929 are a guess** (no sale of that autumn was found). `HISTORY.md` says so; the birds' screens do not.
- Ears: the new voices of Emil (the pipe maker) and the broker. The questions of the eighth round are still open: the Don on the tablet, Tony's words, the transatlantic accent.

## 2026-12-23, eighth round: people drawn by the light, errands, steps to the beach, Tony's schemes

Live with the ninth round (edition 08e10ed6).

Done
- "Hands are hard to do without making them look like sausages", "too dark of a line rendering creases like this create the look of a severed or
  detachable finger", "the npc template still seems a bit boxy and the joints seem artificial", and drawings of his own over the game's pictures.
  The people near the lens are new: one skin over a bent body (`e3_body.js`, `e3_figure.js`), real hands with a telephone held in them, hair in
  locks, and then the light (`e_people.js`). His rules are written down in `CLAUDE.md`, "How people are drawn".
- "weighting linework to indicate shadow or lightening linework to indicate lighted side can help a lot": the line near to now runs from half to
  nearly twice its width between sun and shade (it was 0.85 to 1.25), and from warm brown to near black. One clean-edged shade to a form, deep red on
  skin and cool on cloth; the chin's shadow is one shape on the neck; a thin warm edge when the sun is behind. The windowpane check on the men's suits is
  gone, because it rang their arms and legs. The hem of a sitting woman is one long curve and has a line where it lies on the towel.
- "Work out overlapping issues like her legs going through the towel": `g_rest.js` lays out each umbrella's people and towels together; hands lie on
  laps; a woman in a dress lies with her legs out. New test: `rest-test.mjs` (none through what is under them, no two through each other, all years).
- "Make sure you initially draw them from a centered perspective, not too high up … or too low": the figure was looked at level, from all round. That
  showed square shoulders, like a coat on a hanger, which pictures from a bird's height had hidden: the cap of the shoulder is now one round curve
  with a row more of points (`e3_body.js`: `dH`, `run`). And the view with a bird on the ground, which looked down from over the hats through a wide
  lens, is now level with people's middles, further back, through a longer lens; it rises a little on the run (`f_birds.js`: `camTick`).
- **Low sun and cut hair**, from his three film stills ("Look at this style"). In the evening, and in the long light of winter, the shade on
  people goes deep, the light on them orange, their hair one dark mass, and those against the sun get a crisp orange edge (`pplFlat`). Men's
  hair had ended in a hard triangle before the ear and stood off the neck: it is now cut in tips and lies close, with a few loose curls on a
  computer. The dark slit beside the armpit is gone from the men's coats looked at; some women's dresses still have a short crease there. To look at it by picture: set `SUN.ks` and
  `SUN.kc` by hand after changing the hour, since the light takes some seconds to settle, or the picture shows half of it.
- People near the lens step aside for one another (`g_aside.js`): of the people within 330 units, 10 to 14% used to be in somebody at any moment, and now 2 to 6%.
- People have errands (`g_walks.js`): a shop, the rail, a bench, the water; ten things to do while standing; doors that open; twelve flights of steps
  to the beach with bins by them (`d7_stairs.js`).
- "Tony's always coming up with get rich quick schemes" (`g_scheme_lines.js`): he pitches what is in front of him, Vinny takes it apart, and a good many come back
  later or in another year. All recorded with the free voices.
- What is said is written in drawn frames (`g_frame.js`), not web boxes.

Learned
- A hull (the ink) that is pushed outward goes under the ground where a body lies on it, so a hem on the sand had no line. For people on the sand it is now kept just
  above it. The first try did this for everybody and drew black shoes at the knees of people on benches, whose place is their seat and not the floor.
- A shade edge cut sharp at each triangle's own slope shows the triangles as teeth. Take the slope over a hand's breadth on big cloth, and let the edge be a little soft there.
- A closed ring anywhere on a limb reads as a joint: a check, a wrinkle that goes right round, an even line.

Open
- Is this the manner he meant? The town behind the people still has its older, more even line; the story's own people (Mr. Finch, Ray, the mob) have bodies of their
  own and not the new one.
- A rolling chair now and then goes through somebody standing in its lane.
- For his ear: Tony's schemes. For his word: whether everybody in 1927 and 1929 gets the transatlantic accent, or only the well-to-do.
- He sent `humanoit` again. It makes one realistic character at a time, out of photographs and with paid services, and a first load of about 83 MB; it cannot draw a crowd,
  and not on a phone. Its idea of hair in separate locks is built here in our own way.

## 2026-12-22, seventh round: Tony's accent again

"The d sounds are off and it doesnt really sound like a New Jersey accent."
- Two faults, both in `wise()` (`cadence.py`), found by measuring Tony against a recorded man from Newark (named there; study only): every th was a
  plain hard d, and nearly every r after a vowel was dropped. Also "ain't" came out with an ng, and words in capitals such as HOUSE as "hah-oos".
- `cadence.py` now makes sounds that lie between two of the model's letters (`MIX`): a th against the teeth, the "aw" of coffee, the "a" of bad, a
  half-said r. `HOW` has three strengths. Sent to him with the old one, the same five lines each: A = `light` (every r said), B = `mid` (some weak),
  C = `thick` (r's mostly gone, as in old Newark). The recogniser of words got 13% of the old reading's words wrong, and 1%, 5% and 4% of A, B and C's.
- He answered "Its better push to live" without naming a letter. **B is what went in**, because it was the one recommended to him; A and C are one word away
  (`how` in `Speaker.say`, then `pack-scenes.py jobs --again tony`, about 17 minutes for the bank). Vinny was not touched.
- All 1,138 of Tony's takes were recorded again (60 packs replaced; every other voice byte for byte as it was). Same note (166 Hz) and same length in all as
  before (2,077 seconds, 2,101 before). On 48 by lot the recogniser of words got 6.5% wrong (about 12% before), and of 41 th heard 3 were a hard d.
- Live on main since 2026-12-22, edition 50cc275a, at his word: page, list and all 60 packs compared byte for byte; the four years play with no errors, and Tony is heard.

Open
- Whether it is New Jersey enough is for his ear. If the free voice maker cannot get there, a ready-made New Jersey voice from his ElevenLabs account is the
  other way: it costs his credits, so samples and a price first, and his yes. He has been told.

## 2026-12-22, sixth round: the arrow, their own story, the crash mark, room to walk

Done (live on main since 2026-12-22, edition c86ac269, at his word)
- "Monopoly game by name if legally allowed": the birds say it now, 12 lines recorded again (`HISTORY.md`, "Its name"). Only in talk; `check-birds.mjs` holds that.
- "Dont combine sperm racer with Atlantic city game": every build used to take the racing game's newest `index.html` as its engine, so its changes
  came along. The engine is now fixed at one commit (`ENGINE` in `build.py`), and going live no longer merges main (`CLAUDE.md`, "Branches and going live").
- "I can never tell which way the triangle is pointing": the arrow to the next errand is an arrow now, with a shaft and a notched tail.
- "Keep developing their backstories of 1989 and why they want to own the city": five stories in chapters, the news of that summer, and places and streets
  pointed out with a gold mark over them (`g_tour_lines.js`, `g_mind.js`; sources in `HISTORY.md`, "What the birds know"). 357 new recordings.
- "This splat mark doesn't look right and occurs too often and in impossible spots" (`g_slap.js`): the mark is each bird's own outline pressed
  into the wall. A crash needs a dive (205; cruising is 170), nearly head-on, and 28 seconds since the last. The wall is felt for with 13 rays at
  the real models, and a mark is left only where all of it lies on one flat face. Of 300 fast flights into walls in each year: about 195 marks before, 11 to 17 of them
  on a flat face; now 22 to 26, all on one. The "ouch" of a soft bump comes at most every 14 seconds, and never across a conversation.
- "Make sure npc characters don't overlap with benches or architecture" (`g_room.js`): once the town is built, a map is made of what stands at
  body height, and every walk that crosses something is moved, shortened or made a standing place. The crowd steps out of the little tram's
  way as it comes (`tramPart` and the same sum in `PPL_WHERE`). New test: `overlap-test.mjs`.

Learned
- The old crash began at 118, below cruising speed, so an ordinary flight set it off; and it placed the mark by the height map, whose cells are
  12 units wide, so it could hang past a corner or in the air. Ask the real models where a thing is to be seen lying on them.
- Before the fix about a third of walkers on the 1989 boards, and most on the piers, passed through something. Nobody had counted.
- The first fix kept everyone off the tram lanes, and that pressed the crowd along the shops: walkers brushing a stranger went from 4.9% to 11.1%.
  With the crowd parting for the tram instead it is 5.8%. A fix for one overlap can make another: measure both.

Open
- To hear from him: the family stories (Claude's inventions).
- Three reference pictures came with his message of 20 December (a portrait with poppies, line drawings, a Mucha panel); the message of 22 December that
  mentions pictures carried none. Ask whether the three are the ones he meant.
- Cars and people crossing the avenues do not yet wait for each other.

## 2026-12-22, fifth round: Tony's way of talking

Done (live on main since 2026-12-22, edition b086fdc8, at his word)
- He said: "Vin's voice is good. Tony's jersey accent isnt right, the cadence needs work", and named the manner he means: the quick
  wise-guy talk of a gangster film, "but not as agressive". Vinny is approved: leave his recordings and settings alone.
- Tony's 950 takes are recorded again. New: `cadence.py`, which writes the accent and makes the timing and the tune by rule
  (`VOICES.md`, "Tony, Vinny and the other birds"). `thick()` is gone. The game no longer bends his takes a second time (`ways` in `g_voice.js`).
- A manner of speaking is copied, never an actor's voice, and no line of a film is quoted.

Learned
- The accent was only half of it. The voice maker reads every sentence to one falling tune, and no blend of voices or speed changes that.
  The model can be cut at the lengths and the melody, and both follow what they are given almost exactly (0.98).
- What it speaks runs about 60 ms ahead of the places its lengths give. The first tries put every peak on the wrong syllable for that.
- A pause shorter than the voice maker would make itself is hummed through: "Thank you. (uhhh) Wait." It showed as a stray "and" or "uh" in what
  the recogniser wrote down. The pauses are made silent now (`hush`). Read what the recogniser hears, not only how much.
- A rule that hurries everything before the main word turns a long sentence into a rattle. There is a limit (7 syllables a second in a thought).
- The game's own feelings, pauses and question-lift were being added on top of the recording. A take that is directed needs them off.

Open
- He is trying the new Tony in the live game. To hear from him: is this the way Tony talks now; more of it or less? The rest of what was open in the fourth round is still open.

## 2026-12-22, fourth round: from 1989, one way to the winter of 2027, and what goes wrong on the way

Done (live on main since 2026-12-22, edition b086fdc8, at his word)
- His messages, in short: Tony higher, faster, strong North Jersey; Vinny in his thirties. Vinny the more self-deprecating, Tony out to
  impress. They hear of the tunnel from a crazy lady who feeds the birds. They are not impressed with the modern town. New years are a
  surprise that they work out; talk follows events; bad landings are cartoon crashes, with excuses; they weigh nothing and bounce off people,
  who react. Then the order: they start in 1989; the tunnel goes one way to early 2027, in winter; a homeless man who talks about portals takes
  them to a dumpster; that leads to 1927, where people are happy and money is easy; they make connections and find the other portals.
- **The road** (`g_road.js`, `g7b_road.js`, words in `g_events_lines.js`): `HISTORY.md`, "The road". Claude's own choices, his to change: the
  names Dottie and Ray; that Ray was the doorman of the Sultana Palace and knows them; three friends light the pipe (or two and five
  minutes, or one and eight); after the Junction every pipe opens to it. Who has played before keeps every year on the card.
- **The winter of 2027** (`g4_now.js`, `g_weather.js`, `g_sun.js`, `make_almanac.py`): snow that falls and lies, dusk at five, coats, a third of the
  crowd. Its days are the real ones of early 2026.
- **Events and crashes** (`g_events.js`, `g_slap.js`): wall (a print, a slide, off the awning if there is one), sand (head first), deck, sea, head
  over heels, off a person, off a head. Vinny's own flights go wrong too now and then.
- **Voices**: 2,539 new takes; Tony and Vinny wholly recorded again. 13,740 takes in 738 packs, 186 MB (about 15 KB fetched for a line).
- Checks: all 14 pass; `play-test.mjs` opens on 1989, asks that no unfound year is shown, and plays all four.
- Cost of the game's own code for a frame, in a test browser, live and new: 1989 5.6 and 5.9 ms (within the noise); the present 4.4 and
  2.7 ms, with 39% of the triangles. Not measured on a real tablet.

Learned
- A scene written and never called passes every check. The working-out of a year (`roadFindTick`) was; it was found by playing it to the end.
- When something new is to be heard, look at what else talks at that moment. The tour guide, the men at the windows, the Don and the
  sizing-up all talked over the surprise. `roadGuess()` and `storyTalk()` are there to be asked.
- A place that is a yard in one year is a hotel's roof in another: look at every year from where the bird stands.
- Recording the sound of a scene as it plays in real time shows its rhythm better than a list of lines.
- Filming the story for him found what the checks could not: two birds chatting for eighteen seconds while Ray stood waiting at the
  dumpster (they hush now); snow that came down only after they had crawled out (the weather holds back only between the years now,
  not while they go in or come out); a dumpster that had to be hit too exactly (wider now); and in 1927 a
  camera that flew off to the pipe on the beach and came back behind the bin, which hid Tony (it faces them from the street now).
- A test that mixes a made-up clock with the real one can break things a player never will: a bird's head springs went bad because the
  clock ran backwards. The harness was wrong, not the game. Look for that first when a fault shows only in a film.

Open
- To hear from him: is the order as he meant it; can he hear them on the iPad?
- Records for a winter by the sea have not been looked for (coats, what stays open, how the boards are ploughed).
- Reference pictures: still not arrived. The accent of 1927 and 1929: still open.

## 2026-12-22, third round: voices that are heard, out of doors, and a thicker Tony

Done (live on 2026-12-22 as 95f5929, edition 3667ca5b, on his "Yes put live"; the racing game's Stacey course on main was merged in
first. The live page matched the build, opened in all four years without errors, and Tony, Vinny and the pigeons were heard on it)
- He could not hear Tony, Vinny, the Don or the crew, and what he heard sounded like "a small empty room", a character's thoughts in a
  film. Six causes, all in `VOICES.md`, "A voice in the open air". The likeliest for the silence: his iPad kept the list of recordings
  of the version before (same symptom in a test with the old list; not provable without the iPad).
- **Editions.** `build.py` names each build (`ac-edition.json`, the small print on the card). An old page fetches the new one by itself on opening,
  or offers it on the card. Change `DAY` in `build.py` with each round. Commit `ac-edition.json` with the page.
- **Tony** has a new blend and a thicker accent (`thick()` in `make-voices.py`), 613 lines recorded again; `pack-scenes.py --again BANK`
  replaces a whole voice. 433 missing takes of what people say to a bird were recorded (`mind-lines.mjs`).
- Loudness as a tablet's speaker gives it (400 Hz to 7 kHz, in a test browser): Tony, Vinny and the pigeons mostly 10 to 18 dB over the
  boardwalk's noise; the Don's table about 20 over on its quiet roof.

Learned
- Counting a line as "played" says nothing of whether it can be heard. Measure the level against the rest, in the band a tablet plays,
  and test with a browser that holds yesterday's files.
- A browser may keep any file with a fixed name. Whatever the page fetches and we may change needs its edition in the address
  (the packs have theirs in their names).

Open
- Does he hear them now, on the iPad? Is Tony's accent right, or too thick? Vinny's is as it was.
- The Don and his family live only in 1927 and 1929 and are heard within about 240 units of the roof table: does he know where to look?
- His reference pictures have still not arrived; the question about the 1927 and 1929 accent (everyone, or the well-to-do) is open.

## 2026-12-22, second round: real days and a surf, the birds from today, the Don's family, talk that does not run out

Done (live on 2026-12-22 as b3b3246, on his "Yes put on main"; the racing game's new work on main was merged in first. The live page
matched the build and opened in all four years with both birds in place, voices heard and no errors)
- The steward asked for real weather and surf (he sent the state archive's climate page), surf in the talk, better secondary
  birds, talk that does not repeat, voices for Tony and Vinny as birds of today, and more work on people and the city. He also
  sent reference pictures for the figures and a line like Alphonse Mucha's: **the pictures never arrived** (asked again).
- **Real days** (`make_almanac.py`, `g_almanac.js`, `g_almanacdata.js`, `g_surf.js`): each day in the game is one that was, with its
  weather from the station and airport and its surf from a buoy (borrowed for 1927 and 1929; `HISTORY.md`, "Real days"). Waves
  break, riders ride them in 1989 and today, and people, birds and noise all follow the sea.
- **Tony and Vinny** (`g_birds.js`, `g_birds_lines.js`): from today, voices of their own, 1,181 recorded lines. They read the person
  in front of them (what he is doing, his nature) and a gold mark shows whom they mean.
- **The Don, Nicky, Sal, Augie, the Captain, the hired birds and the pigeons** (`g3a_flock.js`, `g_flock.js`, `g_flock_lines.js`): new bodies with
  feathers, heads, lids and wings that talk, and conversations of their own. In 1989 and today the Don is a statue.
- **Talk** (`g_threads_lines.js`, `g_fresh.js`, `g_town_lines.js`): whole conversations by subject and year, and a memory that keeps
  what has been heard from coming back while anything unheard is left. A listener's first hundred exchanges in a year bring back
  at most four whole ones (counted by program). The town's news now goes by the day.
- **People** (`e_people.js`, `e2_paint.js`): a flowing outline that swells and thins, drawn hair and folds, sloping shoulders, a hand to
  the hat in a gust, eyes shaded, a look at the watch.
- **The shore's own things** (`d5_shore.js`): `HISTORY.md`, "The shore's own things". Research records 756.
- **The rolling chairs** (`d6_chairs.js`): made anew for each year from the records, with wheels that turn (`HISTORY.md`, "The rolling
  chairs, by year"). The nearest six or ten are drawn whole, the rest plainly.
- Voices: 11,975 takes in 642 packs (164 MB, about 15 KB fetched for a line). Checks 14, and a play test (below).

Faults found, all in this round's own work and none of them ever live
- **Tony and Vinny had vanished.** Their new talk was a function called `birdsTick`, and so was their flight. In one function a second
  `function x` replaces the first without a word. It stood so for eight commits, passed every check, and came to light only when a
  film was made for the steward. Now `check-names.mjs` reads the world as a strict block, where that is an error of grammar.
- **The Don lost his head the first time he spoke**, and so would any of his family: one number was never given a first value, and
  what is no number stays none. `check-birds.mjs` now moves each kind of bird through a minute of everything it does.
- **The pigeons and hired hands were never heard**: recorded, but given no nature, and the engine is silent for whoever has none.
  `check-voices.mjs` now asks for all four things a speaker needs.

Learned
- Thirteen checks held while the hero was missing. They read code; nobody had looked. `play-test.mjs` plays the page in all four
  years: the bird is drawn where he is, flapping lifts him, the lens follows, no part is lost. Run it before showing anything.
- Test scripts that set a bird's place by hand hide a broken flight. Press the keys.

Cost (software drawing, touch settings, one view of the boards): 1927 live 692 ms, now 555; close by 696 and 585; beach 267 and 255.
Today was not measured against live. The new gestures are worked out only within about sixty feet and cost nothing that can
be told from noise. Not measured on a real tablet.

Open
- The reference pictures. Whether lamp shadows and light hold still on his iPad, and how smoothly it runs there.
- Voices were checked by a recogniser and by numbers, not by ear. "Boss" as Nicky and Augie say it may be a little broad.
- The accent for 1927 and 1929 (he was offered choices); parasols, fur collars, hat crowns.

## 2026-12-22: people who walk, voices with character, noises of the place, the avenues' corners

Done
- The steward asked: "Put live, then Keep enhancing and working out city details, npc prototype anatomical build and
  movements, with character voice enhancements. Work on environmental noises." The building-light fix went live first
  (86c9efa). He saw the pictures and sounds and said "Yes put on main"; this round went live on 2026-12-22 (94e1ed7, with
  another session's racing-game previews merged in). The live page matched the build, started and spoke with no errors.
- **People** (`e_people.js`): a walk worked out from the foot up, wrists and fingers, a back with a shape, ways of standing,
  age in the back and the step, walkers who walk round at the end of a beat (`VOICES.md`, "How the figure moves").
- **Voices** (`voiceWay` and `voiceOver` in `g_voice_tone.js`; `ways` in `g_voice.js`): grain, husk, creak, pauses, a tune
  of one's own, a breath before a line; people speak up where it is loud (`VOICES.md`, "A voice of one's own").
- **Noises** (`g_noise.js`, new): 22 that come and go, 7 that go on, church bells on the hour, and an echo from the walls
  about the listener (`HISTORY.md`, "Noises of the place").
- **Corners** (`d4_corners.js`, new): traffic lights and cars that mind them, the two towers, the fire engine, the granite
  church, a bell buoy; `g_near.js`: goods in the shop windows (`HISTORY.md`, "The corners of the avenues").
- Two new checks, `check-noise.mjs` and `check-corners.mjs`; 11 in all, and they hold. All four years were opened with a
  tablet's settings: no page errors, no bad shaders.

Faults found
- **Live from 70993f7 until 94e1ed7:** the background thread that prepares lines was not sent the
  wider tune, the shake, the punch or the question's lift, so most players never heard them, though the steward had been
  told they were there. Now sent, and `check-voices.mjs` fails if thread and page differ.
- Cars passed through one another, trolley poles stood in the roadway, and "A Steeple Top" could not be reached in 1927 or
  1929 because no steeple stood in them. All three are put right.

Cost (software drawing, the live version against this one, 1927 boards): draw calls 577 to 601, triangles 3.24 to 3.38
million; the page's own work per frame about the same (16.6 to 21.9 ms against 19.3 to 23.4 at a quarter speed). The new walk
first made the people far dearer to draw (568 ms a frame to 930, timed once each); now 488 against 479. Not measured on a real
phone or tablet.

Learned
- Time the people apart from the rest (hide `PPL.meshes`, draw again): the whole frame hid a rise of more than half in one part.
- In a vertex shader, work out only the limb the point is on.
- A sheet made by calling the voice code on the page is not what a player hears; go through `voicePrepare`.
- `check-*.mjs` compare with the built page: run `build.py` first or they stop with "Rebuild".
- The live `index.html` never matches the repository's: publishing slims it (`tools/slim-page.mjs`). Compare main's copy instead.
- Another session also pushes to main. Fetch it just before a push and merge what is new.

Open
- He has not said whether the lamp shadows and the building light now hold still on his iPad, or what he thinks of the new
  sounds and voices.
- The noises and the voices' new ways were judged by numbers, not by ear.
- The Don, Nicky and the other story birds have ways of their own now, but no listening sheet of them was made.

## 2026-12-21, night: the sunlight that flashed on the buildings

Done
- The steward said "Put live. Also solve the sunlight /cloud/building anomaly if you haven't
  already". The lamp-shadow fix and the thirteen records went live (168dac1; the live page matched
  the build and started with no errors). This fix came after that push.
- Cause: the buildings' shade was worked out for a square of town ahead of the lens, made again
  about every 0.6 s and moved with the view. On a tablet the square had 384 spots of 13.3 units
  but moved in steps of 10, so the walls were read from other places each time. With the sun held
  still, 1 to 11% of wall spots inside the square flipped between sun and shade at each update,
  most in the early afternoon. On a desktop (spots of 10) none did. On both, the square's border
  also swept over the town, and buildings beyond it had no shade at all.
- Fix in `g_sun.js`: one map of the whole town that lies still, its spots the height field's own
  12-unit cells, made in 20 strips on a tablet (12 on a desktop). With the bird moving and the sun
  still, flips went from 5 to 10% of wall spots an update to 0. Four years checked, no shader errors.
- Cost: a strip took about the same as before in software drawing (11.7 ms against 11.9), but
  there are five times as many to a map on a tablet. Not measured on a real phone or tablet.

Learned
- Test shadows and shade with touch on (`hasTouch`, `isMobile`): W.quality is 0.55 there and
  1 on a desktop, and this fault existed only at 0.55.

Open
- Far buildings now have shade where they had none, so the distance is a little darker early
  and late in the day. Ask him how it looks, and whether the iPad runs as smoothly as before.

## 2026-12-21, evening: thirteen more records, waltzes and dance bands

Done
- The steward asked: "Add more records, waltzes and dance bands". Thirteen more Library of Congress
  National Jukebox sides, all marked "instrumental" (those marked "with vocal refrain" left out),
  1920 to 1925: seven waltzes and six dance-band records. Twenty-four records now, 18.4 MB in
  all; a record is fetched only near a set that plays it, as before.
- The station plays eighteen of them (the dance bands, with three waltzes). Phonographs: the tea
  room (waltzes, Hawaiian guitars and sweet bands) in 1927 and, of an afternoon, in 1929; and a
  new one at the 1927 soda fountain (the hot dance bands). `check-records.mjs` now also fails if
  a record is in the manifest but no set plays it, and if the page names any of the new players.
- Tested in a browser: the 1927 radio, the 1927 and 1929 tea rooms and the 1927 soda fountain
  each played a record; no errors. Sent: a sampler of the thirteen and a clip of the two new
  phonographs as heard in the game.

Learned
- 'Columbia' cannot be on the check's list of names the page must not carry: it is a street of
  the town (Columbia Place).
- The 1927 and 1929 tea rooms stand in the same place, so their piles start alike.

Open
- He has not heard the new records yet.

## 2026-12-21, evening: the lamp shadows that swung

Done
- The steward sent two iPad pictures from a pier in 1927 at 5:25 and 5:40 pm: "the shadows coming
  from the light poles, theyre wagging, they're aiming to the left then swing to the right and back
  to the left", then "Its on all the light poles, it may be time of day dependent. Also, there's a
  weird sun light flashing on the buildings like fast moving clouds are whizzing by. I think they
  are both related".
- Cause: a shadow is a second drawing of the lamp, laid flat along the sun. Every lamp sways a
  little on the band's beat (the kit's lean, which grows as (height/danceH) squared). All the
  batches' shadows shared one material, whose danceH was the kit's default of 1, while the lamps'
  is 88. So each lamp's shadow tip swung about 195 units side to side on every beat, against a
  shadow about 190 long at 5:30 pm: some 45 degrees each way. The lamp itself sways only about
  2 units. Fix in `g_sun.js`: one shadow material for each danceH. Of the batches that cast
  shadows, only the lamps have a danceH other than 1.

Learned
- The sun's own path is smooth. (Corrected later the same night: this entry first said headless
  Chromium does not draw the cast shadows. It does. The lamps filmed were standing in the hotels'
  shade, where the game casts none. Filmed in the sun on the pier, the old version shows the fan
  of shadows and the fixed one a still shadow.)
- The beat's lean cycle is about one second, not the eight he saw; I have not explained that.
  The "flashing on the buildings" was a separate fault: see the entry above.

Open
- Ask him whether the shadows hold still now, and whether the flashing on the buildings is gone.

## 2026-12-21, later: old records in 1927 and 1929

The steward answered the question about public-domain media: "Use the public domain audio, start with 1920s recordings."
That is his leave to change the "music is original" rule, and CLAUDE.md now says so, with the limits I chose (his to
change): United States records first published in 1925 or earlier, tunes published by 1930, no words, nothing from the
minstrel stage, old years only, makers named only in HISTORY.md and `ac-music/pd/records.json`.

- Eleven records (`ac-music/pd/`, 8.3 MB in all, 0.6 to 1 MB each): Whiteman's Whispering and April Showers, Margie,
  Charleston, Copenhagen, Tin Roof Blues, Panama, Chattanooga Stomp, The Thunderer, and two Hawaiian-guitar sides. Found
  through the Internet Archive (Library of Congress Jukebox, UCSB, Great 78 Project, two private transfers). The
  Wikimedia Commons file server refused downloads (HTTP 429), so nothing came from there. `music/records.py` holds the
  credits and makes the files (mono, 22.05 kHz, 32 kbps, -18 LUFS like the game's own pieces, no tags, hashed names).
- `g_music.js` has a record store (`acMusic.rec`): fetch only when a set is about to play, decode at 16 kHz through an
  OfflineAudioContext (about 13 MB a record instead of 38 at 48 kHz), let go 8 s after no set wants it. `g_radio.js`:
  the station (one for the whole town, by the game's clock, so every door plays the same record; patter between records
  and while one loads) and a tea-room phonograph (a 'horn' set, its own shuffled pile, a needle click). If two records
  fail to load, the radios go back to the game's tunes (tested with the files blocked).
- `check-records.mjs` (the ninth check): every file in the list with its hash, dates within the limits, the game's table
  matching the list, records only in the 1927 and 1929 branches, and no performer or label named in the page.
- Not listened to by me. "No words" rests on the catalogue entries (the Library of Congress marks its four
  "instrumental"); Margie, Charleston, Copenhagen and Chattanooga Stomp I believe are instrumental but did not hear.
  The steward has two files to judge: the records in the game, and the eleven records eight seconds each.
- Open: more records (waltzes, a 1925 Charleston-era dance band or two), public-domain pictures or film (not started);
  the accent choice (task 97) and the other questions from the street round still wait on him.

## 2026-12-21: the street's sounds and the street close to

The steward asked for more detail in store signs, car styles and scale, sidewalks, jetties, and a soundscape: hums
of cars and machines, radio stations, a ballgame over the radio. He also asked whether public-domain sound or
pictures could be used (answered in chat; using any would change the "music is original" rule, so it waits for him).

- Sound (`g_radio.js`, new; `g_air.js`; `g_music.js`): radios through an AM-set filter in shops in 1927 and 1929
  (ballgame, football, a market report, dance music from the game's own tunes), beach radios and phones later; a
  building site, the 1929 riveting, the wheel's hum, air-conditioning hum later; motors by year (`airMotorOf`: four-
  cylinder, V8 lope, electric whine), stereo thumps and tram chimes. The announcers' talk is a wordless babble
  (`airPatter`). check-air holds 33 rules (was 28). Recordings and LUFS figures are in the scratch folder only.
  I measured the clips but did not listen to them; the steward has the listening page.
- The street (`d3_street.js`, new): the cars were half size (a 1927 car stood lower than a woman beside it). Cars
  are now at the people's scale, three kinds in the old years and two in each later year, with parts that keep their
  own colour whatever the paint (a negative vertex colour, put back in the shader: `carGeo`, `CAR_PAINT`). Cars keep
  to the right and U-turn at the end of a run (`laneZ`); the trolley is tall and long, its wire raised to meet its
  pole, the wire poles moved to the kerb. Kerbs (no ink, one draw for the town), hydrants, blade signs on corner
  buildings (a second sign batch with the plane turned a quarter; 71 of 128 sign places used), shops on both sides of
  Atlantic Avenue (by hash, with their own counter so no other shop changes its name), and nine rock jetties in 1989
  and today, kept clear of the lifeguard stands and umbrellas.
- Scale, learned: the town is drawn about 1.7 units to the foot across and along the map, but the people, storeys
  and now the cars are about 7 to the foot. The avenues are therefore some 18 "feet" wide at the people's scale, and
  the cars are slimmer than real for their length to fit two lanes. Widening the avenues would move every building;
  that is the steward's call if he wants it.
- Cost: about 6% more draw calls and 5% more triangles at the fixed views; frame time within the test machine's
  noise (cost_det.js, 1927 and today).
- Open: the steward's answer on public-domain media; traffic towers (TRN-017 to 019) still for later; shop windows
  are plain blue panes (goods or lettering in them would be the next close-up detail).

## 2026-12-21: the live crash and the shadow with nobody above it

The steward sent an iPad picture of 1927 at 7:50 am with an error bar ("Attempted to assign to
readonly property") and a circled shadow that "moves arround erratically".

- One fault caused both. A company spoken across to by another held `live=true` instead of the
  scene; when a bird came up to one of them, `sceneHeld` set `.stop` on `true` and threw. The
  throw came before `mi.busy` was set, so the same person reacted again every frame while the bird
  stayed near, and each throw skipped the rest of `frame()`: `crowdView.tick` (which bodies are
  drawn) and `sunTick` (the birds' shadows). The shadow rows went on taking the person's new
  action while the drawn bodies stayed as they were, so a shadow slid about with nobody over it.
- Fixed: the company holds the scene itself (`g_scene.js`), and `frame()` puts the picture
  together in a `finally`, so a failure in the town's life can no longer part people from their
  shadows (`h_tail.js`). `check-scenes.mjs` holds both (rules 13 and 14).
- Learned: reproduced on the old build by finding a company with `grp.live===true` and calling
  `mindReact(q,'n',{act:'shoo'})` (scratch `across.js`); the fixed build does not throw. A sweep of
  all 1,928 people's body rows against their shadow rows found them in step, which is what pointed
  away from the shadows themselves and toward the skipped frame.

## 2026-12-21, last: more of the town from the research database

The steward's request: "Keep enhancing the city details from the new historical data base".

Done (all in a new part, `d2_details.js`, plus small changes in `c_build.js`, `g4_now.js`, `g4b_89.js`, `h_tail.js`;
`HISTORY.md` has what each took from its record and what is invented):
- 1927 and 1929: Brighton Park on the boards at Park Place (its shops are left undrawn, as Convention Hall's are);
  steamer decks with rows of long chairs on the hotels' porch and arcade roofs (few left out in late October 1929);
  a lit "spectacular" sign on a steel frame over the Ocean Pier's booths, the game's own toothpaste.
- 1929 only: the Fountain of Light in the park, its jets white by day and changing colour after dark; behind the park a
  24-storey hotel half built, brick to the tenth floor, steel to the twenty-second, a derrick on top.
- 1989: two yellow-and-white trams on the boards; the Golden Gull's new tower in pale pink glass.
- Today: three green trams between Connecticut and Albany Avenues, none from 6 to 10 in the morning; the north-end hotel
  (now "THE BEACON") is the tallest tower on the boards, with a white ball beside it that lights up in colours at night.

Measured (software renderer, 960×540, touch on): at four fixed views in each year, 0 to 14 more draw calls and under
1% more triangles than before; frame time with the CPU slowed four times is within the run-to-run noise (for example
1927 median 398 ms before, 398 after; today 205 before, 193 after). No page errors in any year. check-all: all 8 hold.

Learned:
- A batch's ink is a second mesh (`.h`); hiding a batch means hiding both, or a parked tram shows as a black shadow.
- Nothing new draws from the shuffle (`rnd`): the park hides lots that are still laid out, dice and all, so the rest
  of the town stands where it stood.
- The lit ball, set straight behind its tower, was hidden from the sea; it now sits beside the tower on a drum.

Open:
- The shops in the park plot are no longer for sale at Mr. Finch's window in the old years. A player who had already
  bought one there (unlikely: lots sell nearest his window first, and the park is far from it) keeps the deed, and
  sees the park in 1927 and their shop in 1989 and today.
- Left for later: the traffic towers of 1923 to 1930, and a tram's warning sound and stop calls.
- Still waiting on the steward: the naming and quoting rule, the accent choice, the tunes, the face-pose idea.

Live: the steward said "Yes put live"; pushed to main at f2ba6c1. The live page matched the build on the third try,
the Pages deployment reported success, and the live page loaded and played with no errors (voices downloaded).

## 2026-12-21, later: the town's own life (plans for the day, news that travels, memory, the talk of each year)

The steward's request: "Yes a engine for these things and other npc behaviors like leaving the beach
when the sun goes down or when it rains and they'll pull out umbrellas. Things like that and if we
can draw conversation topics relevant from our historical data cache. Maybe them talking about
relevant popular culture. Or even throw in dialogue from movies or tv shows of that time period
characters. Also, could every npc be a potential memory of the interaction?" Built on the working
branch for him to try; not on main.

Done
- **Plans** (`g_town.js`, with the umbrella and the rain hunch drawn in `e_people.js`): bathers
  walk up off the sand at dusk and in rain, each at their own moment, and come back; those on the
  boards with an umbrella put it up and stay, the others go in (only out of sight); lifeguards keep
  hours; the boards thin late at night; in 1989 a fifth go home at sundown.
- **News**: each year has a day of news (30 pieces, each in three tellings: straight, "they say",
  bent). It breaks at its hour from newsboys, the paper, a wireless, a television or every
  telephone, or at one spot on the boards, and passes from person to person along 220-unit
  stretches, losing sureness. People say who told them, ask, and are put right by someone surer.
  Companies say it through the scene engine; people alone and the 1929 newsboys say it too.
- **Memory**: fed, paid, robbed, caught or seen twice, per bird and per person, kept in the browser
  (`acw_folk`, 360 people a year). It changes what they say and do. What a bird does also becomes
  news and travels a few hundred yards.
- **The talk of each year**: 72 things to talk of, from 76 new research records (TOP-073 to
  TOP-148, each quote checked by the kit; twelve read by hand, `research/CHECKS.md` round 4).
- **A rule changed**, on his request for popular culture and period dialogue. Before: no real
  people's names, no famous film or song lines. Now: stars of pictures, music, sport and flying
  may be named in talk; office-holders, racketeers, business people, companies and their goods may
  not; lines are quoted only from works of 1930 or earlier, in 1927 and 1929; in 1989 and today
  works are named, not quoted. The limits are Claude's reading of his request and were put to him
  as his to change. Written in `CLAUDE.md`, `research/BUILDING.md` and `HISTORY.md`.
- **A new check**, `check-town.mjs` (26 rules), now part of `check-all.mjs` (eight checks): every
  piece of news and every topic names records that exist, quoted words match their record, nothing
  is longer than a bubble holds (90 letters), banned names are absent, and the news and memory
  behave (spreads from one place, loses sureness, the surer version wins, forgotten at five in the
  morning, remembered on another day).
- Three older checks needed stand-ins for the new engine, and `g_mind.js` now works without it
  (the casting page loads the mind alone).

Measured
- Headless, all four years: no page errors. Plans: 1927 dusk, dawn and rain; 1929 dusk; 1989 night
  and rain; today rain. Everyone on the sand leaves in rain and returns.
- One piece of news from one spot crosses about 25 stretches in under two minutes, straight near
  the source and bent far off. One robbery reaches about 450 people over 2,400 units in two
  minutes, of whom about 190 have it straight.
- Cost on a phone-like profile (touch, processor slowed four times): about 0.05 ms a frame, worst
  moment 9 ms when rain starts. Moving the clock by hand first cost up to 160 ms once; the catch-up
  now takes longer strides and no longer shows.

Learned
- A bubble holds four lines of about 26 letters; anything past 90 letters is cut off. The check
  now holds every new line to that.
- "I saw it" lines must be kept for eyewitnesses (marked with a star in `g_town_lines.js`).
- In rain it reads far better when the people who stay out are the ones with umbrellas.
- My test server in the scratch folder does not survive a container restart; start it again.

Open
- Put live on main at the steward's word the same day (commit 42d9820). The live page matched the
  build byte for byte, the Pages deployment succeeded, and the live load-and-play and voice tests
  ran with no errors. He has not yet said how it plays.
- The quoting and naming limits above are his to confirm or change.
- None of the roughly 600 new lines has a recorded voice; they are words in bubbles.
- People vanish at the foot of the boardwalk when they leave the sand (no stairs walked); swimmers
  stand up at once when they leave; people on the boards come and go only out of sight.
- Rumours are wiped at five in the morning and when the clock is set back; memory is kept.
- A lifeguard you keep in view past six stays on the stand (people come and go only out of
  sight); he no longer calls out when off duty.
- The 1989 title fight is talked of "at the Hall", which the game does not draw in 1989.
- Real play was tested by stepping the clock by hand, not by a person flying about for an hour.
- Still waiting on the steward from before: the eleven tunes, the heat shimmer and stoop streaks,
  the accent choice, and the idea of face poses.

## 2026-12-21, last: the game's notes moved here, and the game kept apart from other projects

Done
- The steward decided that the game's notes are kept in the game's own folder, and that anything
  from his other projects used as a tool for the game is kept apart too. The game's entries from
  2026-12-13 on were moved into this file.
- Looked for what the game takes from his other projects: no code, no data and no checks. Two
  ideas live in the game's own code (one record of deeds with every year worked out from it, in
  `g5_time.js`; who speaks next, in the attention code described in `VOICES.md`). Two files named
  the other project: the heading in `VOICES.md` (now "NPC attention") and a rule line in
  `research/BUILDING.md` (reworded). The built page does not change.
- Added `CLAUDE.md` in this folder with the working rules for game sessions, and a short pointer to
  it at the top of the repository.
- At the steward's word, the same day: the moved entries were taken out of the other project's
  notes (a short line there says where they went, and its rules now say game work is not logged
  there), and this notes move was put on main so that new sessions find it. The live page is
  the same page as before.
- He asked whether some part of that project could enrich the play and the people (what they do,
  what they are like, how they behave). Answer given: no code to take, and none wanted, but three
  of its ideas would suit the game if rebuilt in the game's own files. (1) News that travels:
  each person holds a few things they have heard, each with how sure they are and who told them,
  and it passes from person to person along the boards. Today's people already tell 1927 tales
  with a degree of sureness (`g5_time.js`); nothing yet travels within a day. (2) People who
  remember the birds: fed or robbed, and they tell their company. (3) A plan for the day that
  changes when the weather or the news does. Recommended first: news that travels, starting with
  October 1929. (He chose all three the same day: see the entry above.)

Open
- (Answered the same day: all three were built; see the entry above.)
- Still waiting on the steward: the eleven tunes, the heat shimmer and stoop streaks, and the
  accent for the old years (A, B, C or D).
- Not built yet from the research records: parasols, fur collars on the 1929 coats, taller 1929
  hat crowns, and the Black workers who pushed the rolling chairs and staffed the hotels.

## 2026-12-21, later: the first build round from the research database, and thin lamp-post shadows

Done
- The steward said: "Yes, start adding and rebuilding from new data. Also fix the shadow anomy
  with the light poles along the building." Both are on the Sperm-Racer branch
  `claude/serene-shannon-rq8ig2`, commit 0e40cfb. After seeing the before and after pictures the
  steward said "Yes put live", and 0e40cfb went to main. That also put the research database
  (`tools/atlantic-city/research/`) on main. The public page was checked after the push: its
  file matches the build, the play test and the voice test passed, and no test hooks were left in.
- The shadow: in today's car park, the light standards (3 units wide) were entered in the shade map
  as roofs. The map's squares are 10 units, so each post shaded the ground and the wall beside it
  as a broad stepped band. Thin posts now stay out of the shade map (birds can still perch on
  them), and the car-park posts cast thin shadows of their own that follow the sun.
- From the records, in 1927 and 1929 only: benches turned to face the walk with their backs to
  the sea, in wood and black iron (STR-017); rows of canvas deck chairs on the sand by the rail in
  1927 (STR-022); rolling chairs with a flat canopy, kept to the lanes by the rail (TRN-021);
  women's hat colours from a 1927 catalogue, with brims rolled up at the back (CLO-005, CLO-006);
  bathers mostly in one dark suit and white caps instead of stripes (CLO-001 to -003, -016,
  -017); wide men's trousers (CLO-068); the 1929 coat and hat colours (CLO-020, -021, -023,
  -026). 1989 and today keep their old benches and hooded chairs. The game's `HISTORY.md` lists
  each change, its record and what was invented around it.
- Checks: the game's own checks passed (7 of 7) and the page rules held (no test hooks, three map
  credits). Before and after pictures were taken from the same views. The random choices that
  place people are the same as before, so everyone stands where they stood. The scene grew by 11
  to 20 draw calls in 1927 (the deck chairs) and by 3 small pieces today.

Learned
- A shader shared under one name must not change between years: the old benches needed their own
  name, or a trip in time would have shown the wrong one.
- A catalogue says what a shop hoped to sell, and a few photographs show a few days on a few
  blocks; the round treats them as a painter's references, and `HISTORY.md` says so.

Open
- Still waiting on him: the eleven tunes, the heat shimmer and stoop streaks, and the accent
  choice (task 97).
- Not built yet from the records: parasols, hair (only close up), fur collars on 1929 coats, the
  1929 hats' taller crowns, and the Black workers who pushed the rolling chairs and staffed the
  hotels, which `HISTORY.md` already lists as missing.

## 2026-12-21, earlier: a checked research database of Atlantic City details for the next build, and three repositories read

Done
- The steward asked for research on details from the four times in the game that could help the
  build or the storyline: "clothing styles and cuts, brands, advertising, building architecture,
  census, topical conversations, maps", down to "edges of boardwalks or fire hydrant styles", as
  a database a later build session can build from. It is in `tools/atlantic-city/research/` on the
  Sperm-Racer branch `claude/serene-shannon-rq8ig2` (commits f392609, 69a2a0c, 62a5298, 10aa89f,
  14fd35f and 841954c). It is not on main and does not touch the live game.
- 677 records in nine subjects (clothing, brands and advertising, architecture, street and
  boardwalk, census and prices, topics and slang, maps, transport and sounds, food and
  amusements) for summer 1927, late October 1929, summer 1989 and today. By year: 1927 222,
  1929 231, 1989 204, today 193 (a record can cover two years). 277 source pages (310 counting second sources).
- Each record carries the claim in the researcher's words, an exact quote of 4 to 60 words from a
  page that was actually fetched, the source, the scope (years, place), a confidence, what the
  claim rests on (stated, inferred, observed), which parts of the game it could serve and one line
  of how to use it. A program checks every quote against the stored page text, and did so again
  on the day of assembly: 646 exact, 31 the same letters with different punctuation, none
  unconfirmed. `views/` has an index (one line a record), pages by year and by subject, a
  coverage table, and a list of where sources disagree. `BUILDING.md` maps each part of the game to its files. `gaps/` says what was looked for
  and not found.
- Method: nine researcher agents ran in parallel on one subject each, with a shared page cache and
  a rule that real names, brands and people are evidence only and never go on the game's signs or
  into its talk. The account's five-hour usage limit stopped all nine once; nothing saved was
  lost, and only the thin subjects were resumed. A second pass filled 1989 and today (census,
  topics, clothing, brands, transport, food, weather); a third pass added hair.
- Checks, all by this same Claude session (so a careful second reading, not an independent check):
  three hand rounds, 69 records read against their pages, 50 supported in full, 17
  fixed and 2 weak but labelled; two of the fixed had a detail the page contradicts (a
  Philadelphia official placed in Atlantic City, and which way a photographer faced) and the rest
  had a clause the page does not give (pictures were compared with the pictures themselves);
  and three automatic scans of every record (numbers in a claim must appear in the source,
  conclusions tacked on with "so", and words in a claim that are absent near the quote).
  `CHECKS.md` lists every record read and what changed.
- The steward also sent three repositories to look at (humanoit, VoiceStudio, GNM). I read their
  READMEs, licences and layouts and ran none of them. humanoit (MIT) is body, hair, cloth and pose
  tools for Unreal and Godot; its gaze-target hold is the only idea worth borrowing (the game's
  people already blink and drift their eyes). VoiceStudio (AGPL, default voice weights
  non-commercial) needs a GPU and cannot run in the page; its voice description prompts might help
  someone audition a 1930s stage accent offline. GNM (Google, Apache code) is a research tool for
  photoreal heads; its list of 68 standard face controls shows what the game's faces lack (a cheek
  lift on a real smile, a nose wrinkle).

Learned
- A program that checks quotes cannot catch a claim that runs past its quote. In the hand checks
  about one claim in four had an extra clause the page does not support (an invented superlative,
  the wrong city, a "so ..." conclusion, a first-person "I found"). Sampling by hand and the three
  scans found them; the fixes are listed in `CHECKS.md`.
- Tables read from scanned reports lose the link between label and number (the casino
  commission's job table, census tables). Pair them only where the page does.
- Some researchers' "how to build it" lines told the builder to put real slogans and business
  names on signs, against the game's rule. 51 were rewritten and every rendered page now
  starts with the rule.
- The game's `HISTORY.md` gives 37,962 people for 1990 and 38,489 for 2020. The sources found give
  37,986 (the state data centre) and 38,497 (the 2020 census as Wikipedia reproduces it).
  census.gov was blocked from here, so this is not settled and `HISTORY.md` was not changed.
- Pages the kit could not read: Britannica, HathiTrust, newspapers.com, the Wayback Machine, the
  county library's archive, nj.com, Washington Post and several state archives. 1927 and 1929
  local daily papers are missing for that reason, so day-by-day talk for those weeks rests on
  national papers, trade papers and the 1939 WPA guide.
- Care: one record was cut back because a news item about a mayor's re-election also carried an
  allegation about his family, which the game has no use for; the two records on his 1989 arrest
  now say that most charges were later dropped and tell the builder to invent the name; one phone
  number was removed.

Open
- The steward has not said what he thinks of the eleven tunes, of the heat shimmer and the stoop's
  streaks, or which accent (A, B, C or D) he wants for the old years (task 97). Nothing in the game
  was re-recorded; the old-years voice packs would add about 45 MB.
- Gaps the database says plainly: nothing from Atlantic City itself dated
  October 1929 for ads, signs or hotel rates; no sign text dated 1989 (the casino sign pictures
  are from 1985 and 1986); few current Boardwalk shop signs; weather, hair and the 1989 piers are
  the thinnest parts of the coverage table; architecture and maps had one research pass, not two.
- A person should spot-check the database (README says how); a historian would do better. The
  608 records not read by hand have had only the three scans; expect about a quarter to run a little
  past their page.
- The population figures in `HISTORY.md` need settling against census.gov.
- Optional, for the steward's say: a few extra face poses (cheek lift, nose wrinkle), shown first
  as before and after pictures on the branch.

## 2026-12-20, last: shadows that follow the sun, close-up detail, and music from places in Atlantic City, now live

Done
- The steward sent a picture of the 1927 boardwalk at 5:50 pm and asked for "little details and
  textures on buildings and surrounding areas when observed as foreground and mid ground",
  shadows of "the people and things" that "change with the sun and move positions", and "music
  coming from certain areas". All three are on the Sperm-Racer branch
  `claude/serene-shannon-rq8ig2` as e0a8b7b and 5ddce3b. He then said "Yes put live", and
  Sperm-Racer main is now 5ddce3b.
- Checked before the push to main: main (7fab570) was an ancestor of 5ddce3b; the shared kit on
  main was unchanged; a fresh build gave the same page as the commit; all seven game checks
  passed; no test hooks, no project name, the map credit present; the tree was clean.
- Checked after: the live page's hash equals the build's (b1f0d19f56c4958c...); all eleven
  tunes served from the live site are the same bytes as the repository's; the live game starts
  with no errors; voices still download in pieces (16 partial downloads, no errors). The
  in-browser music test needs test hooks the live page does not have, so it was not run live.
- The sun now follows Atlantic City's real path for summer and for late October. Buildings put
  the ground and walls in shade (worked out from the roof heights the game already had); lamps,
  benches, umbrellas, chairs, booths, vehicles, the 48 nearest people and both birds cast
  shadows on their own ground, long or short and turning with the hour. Far people's foot
  shadows stretch along the sun.
- Close-up texture (brick courses, stone joints, stains, curtains, board grain and nails,
  shells and footprints, pavement slabs, street seams) fades in only within about 150 to 450
  units of the eye, in all four years.
- Eleven short looping pieces, written by rules from a seed and played on an MIT-licensed
  sound bank, play from places in each year (ballroom, carousel, Hippodrome, penny arcade;
  radio and violin in 1929; lounges, arcades and a record shop in 1989; a club, casinos,
  karaoke bar and arcades today). They load only near their place: 0.5 to 0.9 MB a year.
- Checked: no shader errors in any year at several hours; the seven game checks pass; no test
  hooks, no project name, the map credit present. Measured cost: 3 to 26% more triangles (most
  in close crowded views) and about 55 more draw calls; on phones and tablets the people's
  shadows are only the cheap drawn-out kind. In a browser test every year's music loaded and was heard near its
  place, with no errors.

Learned
- The synth's built-in reverb drifts between repeats, so its loops had seams. Rendering dry and
  adding a reverb wrapped round the loop removed them. Tempos must give a whole number of
  microseconds a beat, or the loop drifts by a sample each time.
- The kit's lighting read the camera position from a value that is zero for its basic
  materials; the game's own patched materials now get the real one.
- In one of six fly-past runs the game logged one caught error from the people's minds
  (`mindTick`) while the bird was being moved by the test every frame. It did not recur in five
  more runs and I did not find its cause.

Open
- The steward has not said what he thinks of the music. The tunes are a machine's; he may want
  some changed or dropped. A listening medley and a recorded fly-past were sent to him.
- Building shade has a stepped edge close up (12-unit cells).
- Trees and hay bales cast no shadow.
- The modern years' walls get the same brick, stone and stucco rule as 1927.
- The open items of the entries below still stand: the heat and stoop feedback and the
  accent choice.

## 2026-12-20, later still: the ear, talk and weather round and the heat and stoop round went live

Done
- The steward asked whether the latest version was on main and, if not, to push it. It was
  not: main had the cloth version (b77ce73). Sperm-Racer commit 7fab570 (which carries 3a1b1f2,
  the ear, talk and weather round, and the heat and stoop round) is now main.
- Checked before the push: main was an ancestor of 7fab570; the shared kit on main was
  unchanged; a fresh build gave the same page as the commit; all seven game checks passed; no
  test hooks, no project name, the map credit present; the tree was clean.
- Checked after: the live page's hash equals the build's (38c72fa6ecad06c7...); the live game
  starts with no errors; voices play and download in pieces (17 pieces, all answered with
  partial content).

Open
- The steward has not yet said how the heat, the stoop's streaks or the rush of air look and
  sound to him; the open items of the two entries below still stand, except that both rounds
  are now on main.

## 2026-12-20, after that: the cloth version went live; heat off the beach and a stoop, borrowed from the racing game's own air

Done
- The steward wrote: "Put cloth version on main" and then that some of the atmospheric effects
  used in the racing game could be good here, "like the heat off the beach that we used in
  Rosalie's course", and "maybe some warp effects when the birds dive". I read the first
  sentence as approval for the cloth commit only (b77ce73), not for the later round (the ear,
  the talk and the weather, 3a1b1f2), which he has not commented on.
- The cloth version is live. Checked before the push: main was an ancestor of the commit, the
  shared kit on main was unchanged, the page rebuilt and its checks passed, the tree was clean.
  Checked after: the live page's hash equals the built page's, the page starts with no errors,
  and voices download in pieces as they should.
- The racing game's finishing pass (in the shared kit, which was not changed) already draws,
  over the finished picture, heat shimmer, low mist, haze, a boost's "warp", a ring of bent
  light and an afterglow. The Atlantic City game already used the mist and haze for weather.
  Two more are now driven from the game's weather file:
  - Heat off the ground. The far sand, the far boards and the sea's edge waver on a bright
    day between mid-morning and late afternoon, strongest about noon. About half strength on
    an ordinary clear day; full strength, starting nearer, with a pale sand-coloured glare
    low over the beach, in the weather the game calls hot. None at night, in autumn 1929,
    under cloud, in rain or fog; less in a breeze; none when the lens is high above the
    ground; most over sand, least over water.
  - The stoop. When the bird the player flies dives (the Dive button or Shift), streaks of
    air run in from the picture's edges toward the point he is falling to, starting about
    half a second in, and are gone about two seconds after he pulls out. The top strength is
    0.52 of what a race's strongest boost uses.
  - With it, a rush of air in the sound, rising with the bird's speed; silent at a cruise and
    in a fast glide.
- A player who has asked their device for less motion gets neither shimmer nor streaks.
- Checks: three new rules (the rush, when there is heat, how the stoop opens) in the game's
  air check, now 28 rules; the full set of seven checks passes. A stepped film (heat on a
  clear day and on a hot day, each beside the same view without it; a three-second stoop
  beside the same stoop without streaks) was recorded with no page errors. The stoop's sound
  was captured and measured: about 11 dB above the quiet of the high air at the bottom of a
  three-second stoop (from about -43.5 dB to -32.5 dB), back down within two seconds.
- Sperm-Racer's working branch has the work (7fab570). Nothing of it is on main.

Learned
- The Atlantic City game's frame never ran the kit's own stepper for the warp, so setting the
  warp's strength did nothing until the game stepped it itself.
- The kit aims the warp at "the racer you drive". The world has no racers, so for the one
  draw a stand-in is placed at the point the bird is falling toward. The kit did not need
  changing.
- The kit's heat goes only by distance and by how level the line of sight is. That suits a
  racer on a road. A bird's lens can look down on a whole town, which would all swim; hence
  the rule on the lens's height and on what ground lies ahead.
- Heat and warp are switches inside the finishing pass that already runs every frame; they
  add no drawing pass. I did not measure frame time on a phone.
- My first strength for the stoop (0.62) looked like a rocket in the stills: long white lanes
  over much of the picture. I lowered it to 0.52. That is my eye on stills, not the steward's
  judgement of it in motion.
- The first rule for the rush was not quite silent in a fast glide; the new check found it.

Open
- The steward has not yet seen this round. For him to judge: whether the streaks are too
  strong or too weak for a gull, whether the shimmer reads as heat, and the rush of air,
  which I can measure but not hear.
- Whether the round before this (the ear, the talk, the weather) and this one go on main.
  Neither is approved.
- Not brought over, on purpose: the afterglow (it would smear the crowd), the ring of bent
  light, and the glow of the air toward a low sun. The last is the natural next one to try,
  for dawn and dusk.
- Still open from before: his choice among the four accent samples; whether the flowing
  manner of the figures is what he meant; land money and the trust; protection as a weekly
  fee.

## 2026-12-20, earlier: the game listens from the centre of the picture; people talk to each other; weather

Done
- The steward sent a screenshot of the live game with drawings on it: a green mark at the
  centre of the picture, rings round figures, bands across the boardwalk at growing distances,
  arrows on walkers. His words asked for the sound to be heard from that centre point, for
  what is too far to be folded into a middle and a far noise, for the people heard clearly to
  have who they are count (sex, Myers-Briggs, Enneagram), for a generator that gives them
  storylines with each other and with the town in that year and hour, for them to act
  naturally and not notice a listener at a distance, for personal space from far to touching,
  for more kinds of weather, and above all for people who do not repeat themselves. He did
  not answer whether the cloth version should go on main. All of this round is on the working
  branch only.
- The ear. The game now listens from where the centre of the picture meets the ground beyond
  the bird, at head height. Near it words are clear, further off voices are a mumble, and
  beyond that the crowd is one sound. A thin ring shows the spot when it is away from the bird.
- Company and talk. About half the people now walk or sit in company (sweethearts, married
  couples, friends, a parent and a grown child, a parent with a small child, workmates), each
  with a reason for being in town that belongs to the year. Talk is assembled: one opens, the
  other answers according to their nature, the first may have the last word. Lines are chosen
  to fit the year, place, hour, weather, bond, reason, nature, sex, age and what the company
  has already said and agreed. Mood moves with each answer; a run of cold answers ends in a
  falling-out, a stretch of walking apart, and a making-up. A bird close by stops them; from
  a roof they can be listened to. 1,024 lines, 1,902 recordings made on this machine with the
  free local voice model (19 MB; the game downloads one line at a time).
- Weather. Clear, windy, overcast, sea fog, rain, storm and heat turn by themselves, with
  odds by year and hour. Only the rain is new drawing. Sound and talk follow the weather.
- A listening page with the game's own sound and what was said written out, and pictures of
  each weather, went to the steward. The game's seven checks hold (a new one for the talk).

Learned (opinion)
- The game's world is painted, not lit. Dimming the sun for cloud changed nothing in the
  picture; I measured the same colours in clear weather and in rain before I believed it.
  Weather had to be made from what the painting already had: its own dusk, the kit's depth
  haze, and one sheet over the picture.
- My first storm was a bright mist. A storm is dark first and wet second.
- Reading a transcript of the game's own talk found what no rule had: "Good. That's settled,
  then" after a comforting answer; a quarrel that was never made up because the listener had
  moved away, leaving a pair walking apart for good; two conversations at the listener's
  elbow on top of each other. A last word has to know what it follows. Whatever starts for
  an audience has to finish without one.
- I added a comment in the middle of a line that held several statements and cut the rest of
  the line off. This file's long lines make that easy to do. The build check caught it.
- Looking at my own final pictures found one more: in fog, rain and storm the words over
  people's heads were dimmed with the scene, because the haze is laid over the picture by
  distance and the bubbles had none. They now mark themselves as close to the lens.
- In the old years my test's rooftop was too tall for the lens to reach the boardwalk, so
  the ear sat on the sand and one recording had almost no talk in it. The numbers looked
  fine; the transcript did not. I re-aimed the test and recorded those four again.
- Thunder made only of very low sound did not rise above the storm in the recording, and
  would be silent on a telephone's speaker.

Open
- His ear and eye: whether the listening point feels right, whether the talk sounds like
  people, whether rain sounds like rain, whether the storm is too dark. None of that can be
  measured here.
- People do not yet put up umbrellas, hurry for cover or leave the beach in rain.
- Whether to put this round, and the cloth before it, on main: asked, not answered.
- Still open from before: the accent for the old years (his choice of A, B, C or D); whether
  the flowing manner is what he meant.
- Children in company have words to read but no recorded voice.
- Not measured: a telephone. The fog and the rain haze use the kit's own air, which the kit
  switches off on a weak device; plain haze stands in there, and I have not seen it on one.

## 2026-12-20, latest: the flowing figures went live; the game's own moving cloth

Done
- The steward wrote "Pit on main". I took that as approval for the flowing-figures version only
  and put it on Sperm-Racer's main. The live page was checked against the built one (same
  file) and loads without errors.
- He sent a research paper on simulated clothing (a learned cloth solver, 2026). I read the
  project page and the code's front page through a summarising fetch, not the paper itself, and
  ran nothing. My report: it cannot run inside the game (it needs a strong graphics card and
  keeps the state of every cloth point from frame to frame; the crowd keeps none). He answered
  that the game must not be overloaded, that the paper is an example of what looks good, and
  that I should make my own rendition that works in the game's drawing library.
- Built that on the working branch. No code, data or model of the paper is used. The cloth is
  worked out afresh each frame from what pushes it: a sea breeze with travelling gusts,
  stronger in October 1929; skirts that press on the windward side, fill and flutter on the
  other, swing with the stride and trail it at the hem; shirt tails and hair carried downwind;
  wrinkles at elbows, knees and ankles that deepen as the joint bends, made by turning the
  light and not by adding triangles.
- Seated people were photographed for the first time. A thigh came through the lap of a seated
  woman's skirt and a seated man's knee had a hole; both were in the live version already.
  Both are mended on the branch.
- Measured against the live version, in turn, twice each: no slowing that can be told from the
  machine's own noise (about 5 per cent); triangles up by 0.7 per cent in 1927 and not at all
  today. The game's six checks hold. Nothing of this is on main.

Learned (opinion)
- "Looks simulated" is mostly three things a viewer reads at once: cloth is late (the hem
  hears of a step after the hip does), cloth is pushed and never passed through, and cloth
  differs from one side of the body to the other. All three can be had without memory.
- My first pressed skirt was a bubble: I drew the cloth toward the legs more and more toward
  the hem. Cloth hangs from something; holding it to the hips' outline, and to the thighs only
  in a strong wind, gave the plumb front and flying back that a wind makes.
- The delay that makes a hem trail also made the forward leg walk through the skirt. A delay
  may apply only to a leg going away from the cloth.
- I had never photographed anyone sitting. Two old faults were waiting there. A study set
  should include every pose the game uses, not the two I think of first.

Open
- Whether the cloth reads as cloth to him, and whether the wind is too much or too little.
  Only his eye can say. The film sent to him shows the live version beside the new one.
- Whether to put it on main: asked, not yet answered.
- Still open from before: whether the flowing manner is what he meant; the accent for the old
  years (his choice of A, B, C or D); how the sound strikes his ear.
- Not measured: a telephone's graphics chip. The wrinkles cost a little for every pixel of a
  person, which the test machine does not weigh as a telephone would.

## 2026-12-20, last: the game's people drawn in a flowing manner

Done
- The steward looked at the people and wrote that they should not be so blocky. He attached
  three pictures: poster drawing of about 1900 and a living illustrator in that line. I read
  that as: long curves, cloth and hair in folds and locks, a contour that swells and thins,
  soft modelling. Built on Sperm-Racer's working branch in that manner; no work was copied.
  Nothing went to main. He has still not answered whether the earlier round should go live.
- Light and line: one soft turn from light to shade in place of two flat tones; the people's
  own contour, heavier under a form and away from the light; inner lines for hair strands,
  skirt folds, shirt hems, trouser creases and gathers.
- Shapes: skirts and shirts that hang in folds with an uneven hem; hair grown from a hairline
  with tapering locks; a cloche and a felt hat with real shapes; sloping shoulders; curved
  thighs and upper arms; a woman's chest under her top in the later years.
- Stance: the back is an S from the side; standers put their weight well onto one leg with
  the hip out and the shoulders against it; the arms hang eased and unalike.
- Checked in pictures for every kind of person in 1927, 1929, 1989 and today. The game's six
  checks hold. Sent him a before and after sheet.

Learned (opinion)
- Three times a patch of the wrong colour showed on a shirt and three times my first
  explanation was wrong (the line of the back; then the seat; then the hip turn). Each was a
  real fault and worth fixing, but the patch stayed. What found it was enlarging the picture
  until the patch had a shape: a flat-topped strip, which could only be the top of a tube. A
  shirt is an oval in plan and the two legs under it are round, so they meet the cloth at the
  front corners first. Look at the evidence closely before theorising.
- Flowing forms cost triangles. The first build was about a fifth heavier per person; trimming
  what cannot be seen took half of that back. On the test machine a frame takes about 5 to 7
  per cent longer than before (paired runs; the machine's own noise is about 5 per cent). A
  telephone was not measured.
- A study picture through a long lens makes the contour look four or five times heavier than
  it is in play. Studies are now taken with the game's own lens, close.

Open
- Whether this is the manner he meant. Only his eye can say.
- Hands are still mittens with a pointing finger, shoes are plain, and lapels are angular.
- The drawn portrait card and the audition page's figures were not touched.
- Still open from before: accent strength; how the sound strikes his ear; whether the movement
  reads as alive; land money and the trust; protection as a weekly fee; whether to go live.

## 2026-12-20, later: the game's sound, voices and people

Done
- The steward listened to the live Atlantic City game and asked for seven things: the upgraded
  people in every year, smoother linework, better movement, a transatlantic accent for the old
  years, voices with range and feeling, crowd sound that works like atmospheric perspective,
  and background sounds that are not voices. Built on Sperm-Racer's working branch. Nothing
  went to main; he has not yet been asked.
- Sound with distance. Words are clear within about ten metres, muffled to a tune by sixteen,
  and a crowd far off is a murmur made from the game's own recordings. Before, a voice was
  silent past twelve metres and there was no crowd sound at all.
- Sounds of the place: surf, gulls, footsteps on the boards, rolling chairs, motor cars with
  horns of the period in the old years, slot machines in the later ones.
- Voices. Each person now has a voice of their own inside the range of their recording, and a
  line is played with the feeling of the moment: pitch, pace, loudness, a tremor, a rise on a
  question. The recordings themselves are calm readings and that cannot be changed by
  playback: nobody laughs, sobs or shouts.
- Accent. Forty samples in four strengths were sent to him. Nothing was re-recorded. He wrote
  "1930's"; the game's old years are 1927 and 1929, and he was told so.
- People. All sixteen kinds of person, in all four years, are now built from one figure with
  a modelled face. Before, only the 1927 man and woman had it. People near the camera are
  drawn from a finer build of the same figure. The close-up face works in every year.
- Movement. Walkers turn the shoulders against the hips and lean into the walk; standers
  shift their weight from leg to leg and breathe; heads glance and rest; a speaker's hands
  come up with the line and go down after it; reactions gather, overshoot and settle, and the
  trunk joins in. A skirt now goes with the legs. The startled jump no longer holds the arms
  out like wings.
- Sent to him to judge: a listening sheet (117 clips), two linework pictures, a before and
  after film of the movement (73 seconds), and a before and after sheet of the later years'
  people.
- Checks: 39 rules for the voices, 19 for the air, the figure checks for all sixteen kinds and
  a new one for the speaker's hands all hold. The final page has no test hooks and does not
  name this project.

Learned (opinion)
- The first movement clips were wrong and looked plausible. The recorder took a picture while
  the game ran on, so several steps of the game passed for each picture and a gesture of 2.6
  seconds came out a third of a second long. I had judged the walk "natural" from those. The
  recorder now holds the game and releases one step per picture, and prints the game time it
  covered. Same lesson as last time: try the yardstick on a known answer first.
- A subject picked by position can hide the thing being shown. The first man chosen for the
  speaking clip was one of the one in five who keep their hands still. The subject is now
  chosen for what the clip is meant to show.
- The later years became cheaper to draw, which I did not expect: about 2.1 million triangles
  a frame against 4 to 4.9 million before, with the same crowd. I measured twice before
  believing it and compared the two pictures to see that nobody was missing. I do not know
  exactly which of the old figures were the heavy ones.
- Frame time on the test machine follows the area painted, not the triangle count, so it says
  little about a telephone. That was not measured.

Open
- Which accent strength he wants, and whether the Don and his crew should keep their own way
  of speaking. The re-recording waits for that.
- How the sound and the voices strike his ear, and whether the movement reads as alive to his
  eye. The numbers cannot stand in for either.
- The drawn portrait card is still for the 1927 and 1929 man and woman only.
- Recorded sound effects (through his own credits elsewhere) were not used; everything here
  is synthesised or cut from the game's recordings.
- Still open from before: whether the cartoon faces are wanted anywhere; whether land money
  should land in the trust; whether protection should be a weekly fee.

## 2026-12-20: the game's voices calibrated

Done
- The steward had worked on the Atlantic City game with ChatGPT: a voice engine that plays
  recorded lines, and a new template for the people. He asked for the voice engine to be
  calibrated, for three repositories to be looked at for ideas, and for development to be
  pushed further. Built on Sperm-Racer's working branch (be24992). He said yes to putting it
  live, and it went to main the same day.
- The live version was merged into the branch. His new template for the people replaces the
  cartoon faces of 2026-12-17, which stay in history (9e90c15). The walking recalibration and
  the two bug fixes carried over; both bugs had been in the live version until then.
- The voice engine was measured on all 2,872 recordings, then changed where the numbers showed
  a fault:
  - Pitch was made by playing a recording faster or slower, so a higher voice was also a
    faster one with a smaller head. Pitch now moves by itself.
  - A fifth of the shipped sound was silence at the ends of lines. It is trimmed when played.
  - A third of lines were held back in loudness, and the Don was the quietest voice. Levels
    now match within about half a decibel for 9 lines in 10.
  - Some women were pushed down into a man's range. Each voice now has a range it stays in.
  - To play one line the game downloaded a whole pack. On a slow phone connection only 4 of
    25 lines were heard. It now asks for the line alone: 20 of 20 on the same connection.
- From the three repositories, ideas only and no code: eyes that glance and blink per person,
  lips that take round and spread shapes, tests that count over simulated minutes, and checks
  written as one plain sentence each with one command that ends in PASS or FAIL.
- A page with nine lines, each as the game played it before and as it plays it now, was sent
  to the steward to judge by ear.
- Checks: 28 rules for the voices and 9 for the eyes hold. Walking, every building that can be
  entered, and the audition page were rerun. Frame time is the same as the live version on the
  test machine. The final page has no test hooks and does not name this project.
- After it went live: the public page is the built page byte for byte, loads with no errors,
  and played three recorded lines fetched as parts of files (53 KB in all).

Learned (opinion)
- Measuring before changing found faults nobody had named. The slow-connection result was the
  largest and was invisible on a fast line.
- Telling lip shapes from the sound alone was tried and was right about 6 times in 10, so the
  words of the line decide the shape and the sound only sets the timing. A measured failure
  changed the design, and the game's notes say so.
- Twice the test's own yardstick was wrong while the code under test was right. A new measure
  should be tried on a signal with a known answer before it is trusted.
- Numbers show the engine does what was asked. They cannot show that a voice sounds right.
  That is for the steward's ears.

Open
- The steward has not yet said how the voices sound to him. The numbers cannot stand in for
  that.
- About 6 in 10 crowd lines have a recording outside 1927 (7 in 10 in 1927). That rises only
  by recording more lines, which is his work with ChatGPT.
- The game's voice notes, from his work with ChatGPT, had a heading that named one of his other
  projects. The page players load does not name it. (He decided on 2026-12-21 to keep the game
  separate; the heading was renamed.)
- Still open from before: whether the cartoon faces are wanted anywhere; whether land money
  should land in the trust; whether protection should be a weekly fee.

## 2026-12-17, later: the birds' walking recalibrated

Done
- The steward asked to recalibrate the birds' walking controls. Built on Sperm-Racer's working
  branch (99004bf), not live. Flight is unchanged.
- Measured first, then the same test was run on the old and new versions with an even clock:
  - A thumb a little to one side on the stick, 3 seconds: old veered 54 degrees, new 4.
  - A tap of a turn key: old 15 degrees, new 8. Held a second: old 149, new 112.
  - Walking and turning 2 seconds: old turned almost a full circle, new about half.
  - Camera dragged round, then walking: old stayed off to the side, new comes back behind.
  - A 20-unit step down: old took off and flew at nearly three times walking speed, new hops
    down on foot. A wall met at an angle: old stopped dead, new slides along it.
- Walking into, round and out of every building that can be entered gave the same results
  as before. The final page loads with no errors and no test hooks.

Learned (opinion)
- The steward named no single fault, so measuring each part of walking against the old
  version gave him numbers to judge instead of a guess at what he meant.
- The birds' feet step to the band's beat, not to the ground they cover, so they slide a
  little at walking speed. That comes from the racing game's own drawing and was left as is.

Open
- The steward to try walking and say whether it goes live, with the faces.

## 2026-12-17: faces for the game's people, drawn the racers' way

Done
- The steward asked to keep working on the people of the Atlantic City game in the style of
  the main racing game's cartoon characters.
- Built on Sperm-Racer's working branch (9e90c15), not live:
  - The crowd: big heads, round mitts and shoes, and a face painted on by the graphics code
    (round eyes with sliding lids, floating brows, a mouth that grins, gapes or tightens).
    Each face has its own features. Its look at rest comes from the person's nature, read as
    eight drives. Answers to the birds and talking change it, and everyone blinks.
  - The story's people (the Finch family, Miss Wren, Mac and Dee, the guide, the pawnbroker,
    and the people indoors) now wear the same face. Mr. Finch's and the pawnbroker's answers
    in the trade show on their faces. Some hats and glasses were moved off their eyes.
  - Two bugs from the 1929 round, already live, were fixed. Both were code left behind a
    comment. One made the inside of the Lucy building in 1927 throw an error on every frame.
    The other turned off the limit on how often a deed is written in the record.
- Checks: portraits of the crowd and the story's people in all four years, old against new.
  Walks through every building that can be entered. The final page loads with no errors and
  no test hooks.
- Cost, measured on a test machine without a graphics card: frames take about a quarter
  longer, because the round shapes add about a quarter more triangles. The painted faces
  themselves add about 2%. Phones and tablets get a lighter cut; there the triangles rose
  about a fifth. How it runs on a real device was not measured.

Learned (opinion)
- Three things cost the most time. The graphics card takes at most 16 inputs per shape, so
  the face's numbers had to share spare ones. The kind of material these figures use is not
  told where the camera is, so their faces stayed blank until it was passed in. And a line of
  code written after a comment on the same line silently stops running.
- Taking the old version's pictures first found the two live bugs. Before-pictures are worth
  taking for any change that touches what people see.

Open
- The steward to look at the pictures and say whether this goes live.
- Still open from before: whether land money should land in the trust instead of the pocket,
  and whether protection should be a weekly fee.

## 2026-12-16, latest: the trade, rivals and drives in the game

Done
- The steward asked for money that behaves by year, a way to move things across time, the
  Don's family as a business partner, protection, a crew, rival gangs, and natures that
  shape how characters answer, worked out by simulating play from both ends.
- Two simulation agents were run: one played four kinds of player against draft rules,
  one played the characters by nature. Both are AI work, not independent checks.
- Built on Sperm-Racer's working branch (a527e10), not live:
  - Three pockets: 1920s money, 1989 money, today's. Later money is held, and no good, in an
    earlier year; 1989 money spends today.
  - Big old bills and a $20 gold piece; the pawn shop pays full price for only so much a
    week, buys a few gold pieces a week, and sells small "marvels".
  - Marvels (a pocket radio, a calculator, pens, nylons and so on) carried back and sold to
    a magpie fence for the family's cut; heat, a revenue man, a raid.
  - Protection, a pigeon crew with wages and tribute, a rival skua gang, grudges and fines.
  - A drives engine: eight drives per nature, moved by triggers; it chooses a character's
    answer and words within fixed rules. Townsfolk react by nature when they see a marvel.
- HISTORY.md (sources and what is invented) and DESIGN-trade.md (open choices, later
  paths: a stock broker, the numbers, a bookie, more in 1989) in the game's folder.
- Checks: three end-to-end browser runs of the trade, one of town reactions, one of time
  travel, and the real page; no errors, no test hooks.

Learned (opinion)
- The player simulation found loops a careful reader of the rules had missed (gold bought
  at face and sold for thousands without limit, a rival paying far over the fence, switching
  protection off just before a sale). Simulating greedy players is worth doing before any
  economy goes live.
- Keeping the rules fixed and letting natures choose only among allowed answers kept the
  game fair while making characters differ.

Live
- The steward said yes. The trade round went to Sperm-Racer's main branch (a527e10) after
  the usual checks, and the live page loaded with no errors and no test hooks.

Open
- Two choices for the steward: whether land money should land in the trust instead of the
  pocket, and whether protection should be a fee rather than a day-long cut.

## 2026-12-16, last: the lobby redrawn from the article itself

Done
- The steward sent the same research again. This time the magazine PDF opened (the same
  address that had given "page not found" earlier). Its text confirms the two details that
  were marked unchecked: wall panels of "Special Sylvestre", and floor tiles "laid with the
  veining at right angles". The quotes in the game's `HISTORY.md` are now from the article.
- The two photographs showed the first lobby was wrong in places: the columns are pale with
  dark marble only at their bases. The lobby was redrawn after them (pale flared columns,
  panelled piers, checkered floor bands, a fountain with a globe, hanging globe lamps, iron
  railings, dark steps, an arched way, figs in baskets). Size and plan are still invented.
- Checks: the bird walks in, hears the clerk, climbs the stair and walks out in 1927 and
  1929; the real page loads with no errors and no test hooks.

Learned (opinion)
- A source that fails once may be a passing failure; trying it again later cost one request
  and turned two unchecked claims into checked ones.
- The captions alone ("all the standing marble is Verde Antique") had been read as "the
  columns are green". The photographs showed pale columns on green bases. Words read without
  the picture they describe can mislead even when quoted exactly.

Live
- The steward said yes. The 1929 round, the building site, the lobby and the sign fix went to
  Sperm-Racer's main branch (d1957a6) after the usual checks, and the live page loaded with
  no errors.

Open
- Nothing pending from the steward.

## 2026-12-16, later: a 1927 building site and a marble lobby

Done
- The steward forwarded research from another AI model with two leads for the game
  (Sperm-Racer, `tools/atlantic-city/`). Both are built on the working branch there, not live:
  - In 1927, Convention Hall's block is a fenced building site in late August: footings, steel
    stacked on timbers and arriving on two trucks, a derrick with its boom still on the ground,
    a hoist shed, a foreman's shack, eleven workmen with their own lines, and a sign. No frame
    stands yet. 1929 still has the finished hall.
  - One of the game's own hotels, the Marigold, can be entered in 1927 and 1929: dark green
    marble columns, paler marble panels, a tiled floor with the vein turned on every other tile,
    a broad stair to a landing, and a desk clerk with lines for each year.
- Sources: the newspaper line (West Atlantic City News, 31 August 1927) was read in its
  transcript. The marble names were read in a caption index of the trade magazine (Through the
  Ages, July 1923 and January 1924). The magazine PDF the steward passed on returned "page not
  found", and the archive copy is blocked for this container, so the wall panels and the turned
  tiles come only from the forwarded summary and are marked unchecked in the game's
  `HISTORY.md`. The real hotel's name is kept out of the game.
- Two bugs found on the way, both now fixed on the branch:
  - The sheet of painted signs had 64 places. 1927 has about 150 different signs (words times
    colours), so every shop past the 64th wore the first sign, a hotel's name. That bug is in
    the live game. The sheet now has 128 places, and every set of words gets a place before any
    extra colours do.
  - In 1929 the hall also hid the avenue blocks behind it, all the way back.
- Checks: 1927 differs from the live version only where intended (eleven workmen added at the
  end of the list, the site's block cleared); 1989 and today unchanged; the bird walks into the
  lobby, talks to the clerk, climbs the stair and walks out in 1927 and 1929; no wrong signs in
  any year; no page errors.

Learned (opinion)
- The last entry noted the sign sheet "fails by overwriting rather than by refusing", and the
  fix then reserved one place for one sign. The cause stayed and was showing elsewhere in the
  live game. Counting what overflowed, in every year, found it; fixing the one symptom had not.
- A summary from another model cited a page that could not be opened here. The parts that could
  be checked held up; the rest is a lead, not a source, and is labelled that way.

Open
- Whether the steward wants the 1929 round and this round live on main. He was asked about the
  1929 round and has not answered yet.

## 2026-12-16: people answer back, and the game gets 1929

Done
- The steward asked for three things in the game (Sperm-Racer, `tools/atlantic-city/`), all
  on the working branch there and not yet live:
  - The birds' extra remark after sizing someone up is now chosen so it never contradicts the
    slang line before it.
  - A person who is sized up out loud may answer back, with a line and a gesture suited to
    their nature (a bleeding heart answers most often, a cool cucumber least).
  - A fourth year, late October 1929, the week of the crash, opens off the Junction. It is the
    1927 town two years on: a third of the crowd, in coats; an empty beach; newsboys; a grey
    sky; Convention Hall on the boards; and Mr. Finch at his window with the news, two years of
    interest, and lots at half their 1927 price. A lot bought then can be sold in 1989.
- The history behind 1929 was found by web search and is listed, with what is invented, in
  the game's `HISTORY.md`. Nothing was found on Boardwalk land prices in 1929, so half price is
  marked as invented there.
- The game's checks: 1927 is identical to the live version before and after a trip through
  1929; about 1,200 lines read aloud in 1929 had no modern words and no wrong he or she; the
  answer-back check ran in 1927, 1989 and today with no problems; no page errors.

Learned (opinion)
- A comment added at the end of a long one-line statement silently swallowed the rest of it.
  The build's syntax check caught it; a check that reads the built page is worth keeping.
- The sign atlas has a fixed number of slots and quietly reuses old ones when full, so the
  hall's sign first came out with a hotel's name. A shared, fixed-size store fails by
  overwriting rather than by refusing.

Open
- Whether the steward wants 1929 live on main; he has not yet been asked about this round.

## 2026-12-15, last: the birds size people up in slang

Done
- The steward asked that Tony and Vinny never name a person's type by its Enneagram number or
  Myers-Briggs letters, and talk in slang instead ("bleeding heart over here", "I know that type
  of guy", "she's a sucker for..."). In the game (Sperm-Racer, `tools/atlantic-city/g_mind.js`)
  each of the nine natures now has a street name (fussbudget, bleeding heart, big shot, moody
  type, egghead, worrywart, live wire, tough customer, cool cucumber), and each bird has five to
  eight slang lines for each, some for one year, some for a man, a woman or a child. The
  numbers and letters stay behind the scenes and still drive what people do.
- A check read about 5,000 lines aloud across all three years, both birds, and men, women,
  children and 1927 bathers (whose wool suits don't say he or she): no numbers, no letters, no
  wrong he or she. 1927's town came out identical to the live version. The steward approved,
  and it went live on the game's main branch (commit 18c36e4).

Learned (opinion)
- Two of my checks silently ran in the wrong folder because a `cd` sat inside a background
  group. A check that never ran looks like a check that passed until its output is read.

## 2026-12-15, later: a nature for everyone in the game

Done
- The town's rise and fall (the entry below) went live on the game's main branch at the
  steward's word (commit 22e18a1).
- The steward asked for people in the game to be given personality types at random, in
  proportion to how common each type is, so that each reacts to the birds by their nature with
  words and a movement. In the game (Sperm-Racer, `tools/atlantic-city/g_mind.js` there) every
  person now carries one of the nine Enneagram types and one of the sixteen Myers-Briggs types,
  drawn from their own number. Near the birds they answer with a line written by hand for their
  type and year, and one of fourteen gestures; neighbours react in turn. Some natures change
  play (a Two shares food, an Eight chases), and the other bird names a person's type out loud
  when the player stands still beside them.
- The type shares come from secondary sources listed in the game's `HISTORY.md`, found by web
  search and not read at the origin. The Enneagram shares are from a self-selected online
  survey and are marked uncertain there, as is the validity of both tests.
- The game's own checks ran in all three years; 1927's town came out identical to the live
  version. The steward approved, and it went live on the game's main branch (commit 0267bc8).

Learned (opinion)
- Separating motive (Enneagram) from manner (Myers-Briggs letters) kept the tables small: nine
  sets of weights and lines, with the four letters as multipliers, rather than 144 cases.
- The first test of the gestures was spoiled by the engine itself: it reacted to the test bird
  and replaced the gesture being pictured. A check that drives a live system has to hold the
  rest of it still.

Open
- The drawn shares only follow published ones from one modern sample; using them for 1927 is a
  game choice, not a claim.

## 2026-12-15: the game's town rises and falls

Done
- The steward asked for more detail in the game's people and buildings, along the coast most,
  so the three years differ the way the real town's money and people did: phones and new
  clothes today, the peak in the 1980s, demolished casinos and empty lots now. In the game
  (Sperm-Racer, `tools/atlantic-city/`): today a casino is blown up and paved for parking,
  another is dark and for sale, the domed palace is renamed with its domes gone, a promised
  tower is a weedy lot, shops on the boards stand empty and lots open up behind them; the
  crowd is thinner, drawn in about the census mix, and half of it reads a telephone. 1989 gets
  the bus crowd. 1927 is unchanged.
- The facts come from sources listed in the game's `HISTORY.md` (found by web searches, not
  read in full). No real person, casino or film is named in the game; the steward's
  time-travel parallel is one joke in the birds' talk.
- Pushed to the game's working branch only; going live waits for the steward's word.

Learned (opinion)
- The town's decline could be drawn without a new mechanism: each era already builds from the
  same seed, so "this building is gone" is a hash test on its place, and nothing else moves.
  The 1927 town stayed identical to the last version, which the game's own check confirmed.

Open
- Whether the 1927 crowd should show the Black hotel workers and rolling-chair men is left
  open in `HISTORY.md`.

## 2026-12-14, later: three years in the game's record

Done
- The steward asked for the game's pipe to lead to a place with tunnels to several times,
  1989 among them, the casino boom, with the game playing on buying land cheap in one time and
  selling it dear in another. In the game (Sperm-Racer, `tools/atlantic-city/`), the pipe now
  comes out in a chamber with a pipe for each year (1927, 1989, today) and two bricked up. 1989
  is a town of its own (`g4b_89.js`). Lots bought in 1927 can be sold in 1989 to the casino men
  through the bird-talker's son (`g5_time.js`); today shows what was kept and what was sold.
- The 1989 facts come from sources listed in the game's `HISTORY.md`. The real domed casino and
  the board game are not named or copied; only the real street names and the idea are used.
- The steward approved, and it went live on the game's main branch (commit da1276e), after the
  game's own checks passed and 1927 came out unchanged.

Learned (opinion)
- The record took a third year without a new mechanism: each line already carried its year, and
  the fold already asked "which year was this done in" for every rule. Adding 1989 was one more
  answer to that question, plus two rules (meeting the son, a sale at the boom's price). A sale
  is checked against the price the fold itself computes, so a forged line with a bigger number
  does not count.
- "Derive, don't store" held: whether a lot is still theirs today is worked out from the lines,
  not kept as a flag.

Open
- The crash of 1929 (chalked on one of the bricked-up pipes) and buying lots back cheap today
  are left for later. If they come, the pawn sale should become a record line, as noted below.
 

## 2026-12-14: a pawn shop in the game, outside the record

Done
- The steward asked for a pawn shop in today's Atlantic City that buys money and antiques from
  1927 (the crash of 1929 is left for later). In the game (Sperm-Racer,
  `tools/atlantic-city/g9b_pawn.js` there) the birds' 1927 purse is now counted piece by piece,
  three keepsakes wait in the old buildings, and the shop pays today's money for what is carried
  through the pipe. It went live on the game's main branch at the steward's word.
- The money facts the pawnbroker tells come from sources listed in the game's `HISTORY.md`;
  every price, the shop and the woman are the game's own.

Learned (opinion)
- The purse and the sale are stored state, not lines of the record, so "derive, don't store"
  does not cover them: today cannot say what was sold, only what is left. That was the simple
  choice for a trade that changes nothing in history.

Open
- If a later story needs to know what was pawned (the 1929 crash, say), the sale should become a
  record line. Nothing here needs it now.

## 2026-12-13, later: the game's record carries more story

Done
- The steward asked for talk between the two birds, hints from passers-by, someone homeless to
  talk with, and a real map. In the game (Sperm-Racer, `tools/atlantic-city/g7_tales.js`) every
  remark that depends on the story is picked from the state worked out from the record, so story
  lines follow what the player did without a second store.
- Three new kinds of record line (a gift to Mac in 1927, a gift to Dee today, Mac's kitchen) and
  one new claim ("the soldier's kitchen"), told today with its confidence from the witnesses.
- The map is drawn from OpenStreetMap data, attributed in the game (ODbL).

Learned (opinion)
- "Derive, don't store" made the new story line cheap: three rules in the one function that reads
  the record, one claim, and both years follow it.

Open
- Nothing.

## 2026-12-13: one record of deeds, with every year worked out from it

Done
- The steward asked how to manage a game with two timelines (Atlantic City in 1927 and today).
  Four ideas went into the game's own code (`g5_time.js`):
  - one append-only record, each line linked to the one before it;
  - no stored state for the later year: the bank balance, the land owned, whether a family line
    survives and what history says are all worked out again from the record each time;
  - history told as claims, each with a statement, what backs it (record lines, how many people
    saw it) and a confidence capped below certainty, shown in words (on record, in the papers,
    a legend);
  - a rule check that sets a bad line aside and says so, and never uses it quietly.

Learned (opinion)
- "Record first, everything else derived" removed a class of faults before they could exist: the
  two years cannot disagree because only one thing is stored.
- The same code writes the record and checks it, and the check number is a quick hash, not a
  cryptographic one. It catches accidents, not cheating; it is not an audit, and the game's
  comments say so.
- Scope did real work: "a gull took the hat" and "a crow took the hat" on different days are
  compatible, and the game tells them as one tale with both named.

Open
- Nothing. The update went live on the steward's instruction the same day.
