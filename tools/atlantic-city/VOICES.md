# Atlantic City speech

Serve the repository root over HTTP or HTTPS and open `atlantic-city.html`. Click Fly, stay near a talking adult and wait for Sal. The **All voices** button cycles through cast only, off and all. The separate sound switch mutes the whole mix. The console expression `srWorld.voices` shows the current speaker, mode, manifest status and count of started takes.

Speech uses the game’s existing Web Audio context. The game requests a text index after the cover and loads small packs as needed. Each entry in `ac-voices/cast-v2.json` maps an exact speaker and displayed line to a pack stem, byte offset and byte length. A pack concatenates independent 24 kHz mono MP3s. The last eight hexadecimal characters of its stem are the beginning of its SHA-256 digest. Keep old offsets unchanged when appending, rename the pack using its new digest and update all references in the index.

The seven named voices use Kokoro-82M v1.0 neural speech generated offline through kokoro-onnx. Augie uses am_puck, the Don am_michael, Scuff am_fenrir, Nicky am_eric, Sal am_onyx, the pawnbroker af_bella and Finch am_echo. The original local banks use am_michael and af_heart. Model and voice assets came from https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. Only the rendered takes ship.

The text still works for children, player birds, unrecorded lines, distant speakers, unavailable audio or late downloads. No microphone or external synthesis service is used. The 1927 boardwalk has the most coverage. Age, build, face length, personality and eight drives shape the recorded line at playback. The Voice Lab profile controls pitch, pace, EQ, gain and a phrase-length pitch contour. A waveform similarity search adjusts timing in short slices and checks for cancellation when it resumes. The Don's jaw and head and the heads of Nicky and Sal follow the active recording on the audio clock. They keep their scripted movement when there is no audio.

Story conversations reserve the voice channel. Other cast members take precedence over local adults. A direct reaction can replace pending chatter, while an adult already speaking finishes before another adult starts. Reactions to inventions carry the feelings used to select the action. Other gestures such as scolding or fleeing add a small emphasis to the associated drive for that line only. The scheduler uses fixed priorities and never changes the NPC's decisions or persistent traits.

After changes, run `node tools/atlantic-city/check-all.mjs` from the root. It rebuilds the page, runs every check and ends in one line that begins PASS or FAIL. Check a rooftop conversation, skip or walk away, toggle sound, open the cover and switch eras. Stale dialogue should stop, and the band should come back up.

## Calibration

The recordings and the playback chain were measured, then the chain was changed where the numbers showed a fault. `node tools/atlantic-city/measure-voices.mjs [count] [out.json]` repeats the measurement on real takes (it needs ffmpeg) and `node tools/atlantic-city/check-all.mjs --rules` lists the rules the chain is held to: 39 for the voices and 19 for the sounds of the place, one sentence each.

What was found, and what was done about it:

| Found | Now |
| --- | --- |
| Pitch was changed by playing the recording faster or slower, so a higher voice was also a faster one with a smaller head, like a tape sped up. Speed ranged from 77% to 124% of the recording. | Pitch is moved by itself, one voice cycle at a time. Only the person's build changes the colour of the vowels, by about half a semitone at most. Speed is its own setting. |
| A big older woman's voice was pushed down into a man's range (3% to 10% of women by year). | Each voice has a register: 88 to 165 Hz for men's recordings, 150 to 265 Hz for women's. The usual pitch of each bank is in `VOICE_HZ`, measured from all its takes. |
| 19% of the shipped sound was silence at the ends of takes (Sal ends in three quarters of a second of it). The wait before the first sound was 0.12 s at the median. | Silence is trimmed at play time to 20 ms before the speech and 80 ms after. Median wait before the first sound: 0.02 s. |
| A third of takes were held back by a peak rule, up to 2.6 dB. The Don was the quietest voice: about 1.5 dB under the rest on average, and 4 dB under a passer-by on the line rendered for the listening sheet. | Speech levels are matched within about half a decibel for 9 takes in 10. Peaky voices have only their loudest instants held, by 4 dB at most, so the whole line can come up. The Don is now within 1 dB of a passer-by. |
| Some lines were recorded faster than 6.4 syllables a second or slower than 2.8, and the person's own pace could push them further. | Lines of four syllables or more are held between 2.8 and 6.4 syllables a second where a change of 14% either way allows. |
| The mouth opened with loudness only. | The lips also take shapes from the words of the line. See below. |
| The whole pack was downloaded to play one line: 5.7 MB in a 90 second walk. | The game asks for just the bytes of the line: 0.4 MB for the same walk. Where a server ignores the request it falls back to the whole pack and keeps it for the next line. |
| Samples were decoded at the device's rate (44.1 or 48 kHz) and prepared on the game's own thread. | Takes are decoded at their own 24 kHz and prepared on a worker thread, with the old path as fallback. |

Measured on all 2,872 takes, each played as a random person of the right sex: pitch lands within 0.23 semitone of what was asked at the median (0.67 for 9 in 10, which includes the error of measuring pitch on short speech); vowel colour moves 0.25 semitone beyond the body's share where tape speed would have moved it 0.64; the sharpest edge in the sound is 0.79 of the original's at the median and never more than 1.03, so the splices add no clicks; the length heard is within 3.3% of the length asked.

Measured in a browser, 90 seconds on the 1927 boardwalk with all voices on:

| Connection | Before: lines heard of those taken up | Before: asked to sound | After: lines heard | After: asked to sound |
| --- | --- | --- | --- | --- |
| Local | 25 of 28 | 39 ms | 23 of 26 | 46 ms |
| 80 ms delay, 5 Mbit/s | 20 of 27 | 518 ms | 20 of 22 | 130 ms |
| 200 ms delay, 1.5 Mbit/s | 4 of 25 | too few to say | 20 of 20 | 297 ms |

Times are medians. A local's line is dropped if its sound cannot start within 0.7 s of being asked for, which is what happened on the slow connection before.

### Lips

`voiceShapes` reads the line's spelling and gives each syllable a lip shape: round, spread or neither, with a round start for w and a spread start for y. `voiceMouth` then gives each syllable an equal share of the line's loudness, so the shapes fall on the sound and pauses take none, and writes three numbers every 10 ms: open, wide, round. The figure's shader and the drawn portrait both use them. The playback clock allows for the device's output delay.

Telling the shapes from the sound alone was tried first and was right only about 6 times in 10 on 120 one-word takes of known sound, so the words decide and the sound only sets the timing. Spelling is a rule of thumb, not a pronouncing dictionary: 27 test phrases come out right, and unusual words can be wrong. Nothing here knows where one consonant ends and the next begins.

### Eyes

Each detailed face has its own eye habits, seeded from the person so they are the same every time. Measured over simulated minutes by `check-figure.mjs`: 7 to 30 blinks a minute, each a tenth to under half a second, about one in eight only half closed and one in ten doubled; the eyes are still in 8 frames of 10 and make 20 to 120 small glances a minute; a frightened person blinks more than a proud one; no blink is skipped at 12 frames a second.

### What the numbers cannot say

Whether a voice sounds right is a judgment for ears. The measurements show the chain does what was asked of it (pitch, length, level, timing); they do not show that what was asked is the best choice for each character. Coverage is unchanged: about 7 in 10 crowd lines have a recording in 1927 and about 6 in 10 in the other years, and that rises only by recording more lines.

## Feeling and kinds of voice

The takes were recorded evenly, so a calm reading is all the recordings hold. Two things are now put in when a line is played.

**A kind of voice for each person.** `acCasting.actor` gives everyone a place between a bass and a tenor, or a contralto and a soprano, in semitones about the performer's own pitch: 4.4 below to 3.4 above for men, 3.3 either way for women, most people near the middle. It is seeded from the person, so it is the same every time. Measured on the cast: the middle nine men in ten span 5.3 semitones and the women 4.5. Build and age still move the voice as before.

**Feeling that can be heard.** `voiceExpress` takes what the person is doing (`VOICE_KIND` maps each reaction to anger, fear, delight or coolness), how strong the moment is (`heat`, from the reaction's intensity and the person's energy) and what the line's own punctuation says (`voiceCue`: an exclamation mark or capitals mean called out, a question mark at the end means the voice rises, an ellipsis or a hush means soft). It then moves seven things together:

| | Anger | Fear | Delight | Coolness |
| --- | --- | --- | --- | --- |
| The whole voice sits higher by up to | 2.9 semitones | 3.6 | 2.7 | 0.9 lower |
| The tune of the line swings wider by up to | 70% | 85% | 90% | 20% flatter |
| Pace | 6% faster | 14% faster | 5% faster | 6% slower |
| Loudness | half as loud again | a quarter | a third | a sixth quieter |
| Tone | much sharper | breathy, thin | bright | dull, full |
| A shake in the voice | none | yes, 6 a second | none | none |
| Stressed syllables | land hard | a little | a little | as recorded |

A calm line still gets a little more swing than the recording has. A voice never goes more than seven semitones above or six below its recording, and a raised voice may pass the top of the speaking register by a quarter and no more. The seven named characters get the same treatment at six tenths strength.

Measured on 878 takes, half of them in a stirred moment (`measure-voices.mjs 700`): a calm line is lifted 0.5 semitone and its tune swings 1.4 times as wide as recorded; anger lifts 1.7 semitones and swings 1.8 times; fear 3.4 and 1.9; delight 2.0 and 2.0; coolness drops 1.5 and swings 0.8. The sharpest edge in the sound is still never more than 1.06 of the original's, so the larger moves add no clicks. On the listening sheet, one woman's six moments ran from 196 to 208 Hz before (about one semitone) and run from 185 Hz cool to 259 Hz startled now.

What this cannot do: it cannot make a voice laugh, sob, sneer or shout. Those are different sounds, not a moved calm one, and would need to be recorded.

## A voice of one's own

The recordings are read by clear, even voices, and two people of one age and build sounded like the same reader moved up or down. `voiceWay` (`g_voice_tone.js`) now gives each speaker what a life leaves in a voice. It is worked out from age, build, sex, liveliness and three numbers that belong to the person for good, so they sound the same each time you meet them.

| | What is heard | Who has it |
| --- | --- | --- |
| Grain | the voice is rough, its cycles uneven | grows after about 48; a few of any age; anyone in anger |
| Husk | breath in the tone | some of the old; a few others, more often women; the frightened and the cool |
| Creak | the voice drops into a low crackle as a line runs down | some calm speakers, never in a question or a raised voice |
| Rest | pauses longer or shorter than recorded | longer in age, shorter in the lively |
| Tune | the line ends up, down, or in a small sing-song; the rest keep the recorded ending | the person's habit; in 1987 and today more of the under-34s lift a plain statement |
| Out of breath | short runs of words, with air drawn in between where the recording is quietest; a little higher, more breath in the tone | whoever has just run, by age and weight (`g_vital.js`) |
| Breath | a breath drawn before the words | before a long line, in age, in a big body, in anger or fear |

The story's birds have ways of their own (`ways` in `g_voice.js`). Where it is loud, everyone speaks up (`voiceOver`).

**A fault that was live from the change that moved this work to the background until this round.** Lines are worked out in a background thread so the picture does not stop. That thread was sent only the pitch, the throat, the pace and the age. The wider tune, the shake of fear, the punch on stressed words and the lift of a question, all described in "Feeling and kinds of voice", never reached it, so in most browsers they were not heard; only the change in pitch, pace, loudness and tone was. The measurements above were true of the code but were taken on the page's own thread, not the background one. The thread now gets the whole profile, and `check-voices.mjs` compares its result with the page's own and fails if they differ.

To hear a line as a player does, use `voicePrepare` and read `voicePrepare.where()`: it says whether the background thread did the work.

## The air: distance, the murmur and the sounds of the place

`g_air.js` (`acAir`) is everything heard that is not a line spoken to the bird. The rule is the painter's one for distance: detail goes first.

**One law for distance.** `airGain(d)` and `airCutoff(d)` give how loud and how dull a sound is at d units (100 units is about 4 metres). Nearer than about 230 units the words are clear. By about 390 only the tune of a voice is left. Beyond 820 it is gone. The spoken lines use the same law, so a line begun close by dulls as the bird flies off; before, a voice only got quieter and was silent past 310 units.

**The murmur.** `airBabble` layers the game's own recorded lines, cut up and overlapped so that no word survives, into a stereo loop: 5 recordings for a thin crowd, up to 24 for a thick one. Its level and brightness follow how many people are within earshot (`attention.around`), so it swells and brightens on the way into a crowd. It is made from recordings already downloaded and costs no extra download beyond the few lines it needs to begin.

**Overheard voices.** Between the murmur and the clear voices, people at middle distance say recorded lines that are muffled by the same law, placed left or right by where they stand.

**Sounds that are not voices**, all made by the page as it runs (nothing recorded, bought or downloaded):

| Sound | Where and when |
| --- | --- |
| Waves | By the water, 6 to 11 seconds apart, each its own size and side. |
| Gulls | Along the shore and the piers: the long cry, the laugh and the yelp. |
| Footsteps | From the walkers nearest the bird, no more than about six a second. Leather on wood in 1927 and 1929, softer soles later. |
| Rolling chairs | In 1927 and 1929, small wheels clicking over the board joints. |
| Motors | On the avenues. The 1920s cars fire about 21 times a second, slow enough to hear each one; later cars hum. |
| Horns | A klaxon in the old years, a two-note horn later. |
| Slot machines | From the casino fronts in 1987 and today. |

Measured in a browser for 60 to 96 seconds a year with drawing switched off: 1927 gave 43 overheard voices, 9 waves, 10 gulls, 387 footsteps and 2 horns, with 730 KB downloaded and the frame time unchanged (17 ms median); 1989 and today each gave 50 to 60 overheard voices and a dozen slot machines. No errors.

`check-air.mjs` holds this to 28 rules: louder and clearer as a thing nears, a middle distance that is audible but muffled, a murmur that is the same every time, does not click where it loops and steadies as voices are added, waves no closer than 6 seconds, a 1920s motor between 18 and 24 firings a second, and every sound that is started is stopped.

What the numbers cannot say: whether the gull sounds like a gull. These are synthesised, and a listener may prefer recordings.

## Noises of the place, and an echo

`g_noise.js` holds 22 sounds that come now and then and 7 that go on (`MAKERS`, `LOOPS`), and the church clock. Each says what it belongs to, the years and hours it is heard, how often, how far it carries and how loud it may be; nothing plays without something in the town to make it. At most two begin in one breath, and none may be louder than .3. `check-noise.mjs` holds this to 15 rules.

**The echo** (`acPlace`) looks in eight directions for a wall higher than the listener within 200 units. Counted over the 1927 town: on the avenues and side streets 3 to 5 of the eight are closed, on the boards 1 or 2, on the sand none. One closed side gives no echo; four or more give nearly all of it. Voices, motors and noises are sent through it, all of it faint, and voices fainter still. In among the piles there is a little of a closer return; on the open sand beside them none.

**How loud the place is** (`acPlace.loud`, 0 to 1) comes from the crowd, the traffic, the wind and the rain, and makes people speak up.

Birds cannot get under the boards, so the sounds from beneath are heard beside the piers and at the boards' sea edge.

## Where the ear is

The ear is not on the bird. It rests where the centre of the picture meets the ground beyond the bird: `airEar` in `g_air.js` follows the lens's centre line to the ground, no further than 1100 units from a bird that has landed and 320 from one on the wing, stops at head height and glides there instead of jumping. From a roof edge with the lens tipped down at the boards, the ear is down among the walkers while the bird is far above them. Inside a room the ear is the bird. A thin ring marks the spot whenever it is more than about 90 units from a landed bird.

Everything `acAir` plays and every spoken line is measured from the ear. Three bands lie round it (`airBands`): near, to about 170 units, where words are clear; the middle distance, about 260 to 420, where voices are a mumble; and far, beyond about 560, where the crowd is one sound. Two looping beds made from the game's own recordings (`airBed`) carry the middle and the far band, each as loud as the number of people standing in it, so turning the lens from the crowd to the open sea takes the crowd away and brings up the surf.

## A voice in the open air

On 2026-12-22 the steward could not hear Tony, Vinny, the Don or his crew on his iPad, and said that the voices he did hear sounded as if they were "in a small empty room", like a character's thoughts in a film. Measured, there were six causes, each put right:

- **An old list of recordings.** The page fetched `cast-v2.json` under a name that never changes, and a browser may keep a file for ten minutes or more. With the list of the version before, Tony, Vinny, the pigeons and the hired birds had no recordings at all and were silent, with nothing to show for it (tested: 0 of 13 lines voiced; the crowd's lines all were). This matches what he heard, but it could not be proved on his iPad. The list is now asked for by the edition of the page (`ACW_CAST`), and a list that lacks a line of the cast is fetched afresh. The page itself asks `ac-edition.json` whether it is the latest and, if not, loads the new one; the card shows the edition.
- **Dark voices.** Some blends have little sound above 2 kHz (Vinny, the Don, the pigeon cock), and a tablet's speaker gives back little below 300 Hz. `VOICE_CLEAR` holds how clear each bank is (`measure-voices.mjs --clear`), and `voiceClear` brings the dark ones up where the words are.
- **Close to the mouth.** A thinking voice in a film is recorded close: heavy in the chest, dull on top, with the world turned down behind it. The game did the same: it turned the sea and the crowd down to 44% whenever a bird spoke. Now they go down to 74%, and out of doors every voice passes through `way()` in `g_voice.js`, which takes off the chest, lifts the words and holds the loudest syllables. Rooms keep the fuller voice.
- **A closet's echo.** `acPlace` in `g_noise.js` returned sounds after 17, 29 and 43 ms, a small bare room, and did so on all the open sand within 110 units of the boards. The returns are later and weaker, and only in among the piles.
- **One voice at a time.** People who spoke to the bird while anyone else was talking were shown and not heard. They are heard now, a little under the first (`sayAt` in `g_life.js`), and Tony and Vinny talk over a pigeon.
- **Lines never recorded.** 433 takes of what people say to a bird, and the words of the pigeons for hire, were missing (`mind-lines.mjs` lists them; `check-voices.mjs` sees that they stay complete). Children, and lines with a name or a thing put into them, are still only read.

## Tony, Vinny and the other birds

The two of them are locals of the Jersey shore, about 34 years old, from 1987 (1989 until 2026-12-23) (the steward's decision, 2026-12-22; for a day before that they were from today). They are sarcastic and always sizing people up. Tony is out to impress and to prove himself; Vinny is the harder on himself. `g_birds.js` runs their talk and `g_birds_lines.js` holds the words, all written by hand.

- **When they speak.** Every ten to fifteen seconds, when they are together and nothing else is going on. More than half the time somebody in sight is sized up, by nature (nine sorts, never said by number) or by what they wear, carry or do, and the other bird has an answer. Otherwise it is a short exchange chosen by the year, the place and how the story stands, or a word on the weather, the surf, or himself. A gold mark hangs over whoever is being talked about.
- **Something happened** (`g_events.js`, words in `g_events_lines.js`). Most of their talk now follows an event: a wall, a bad landing, somebody's stomach, a thrown crust, a shoo, the rain, a sight seen for the first time, a new year. Tony has an excuse, or it was a trick, or it did not happen; Vinny had it coming. A crash breaks into whatever was being said; the weather waits its turn. Idle remarks fill the gaps.
- **A year nobody has named.** Out of a hole into a new year they guess, wrongly, from what is in sight: three or four things, then a date on a poster or a newspaper. Until then the screen shows "? ? ?", and nobody else in the story talks over them.
- **No line twice** until everything that fits has been said (`g_fresh.js`, which the people use as well).
- **How they sound.** Tony is loud, vain about his hair and soft in the middle; Vinny says little, expects less and is usually right. **Recorded again for this** (the steward asked, 2026-12-22): Tony higher, faster and more North Jersey, Vinny younger, a man in his thirties. By measurement, before and after: Tony's voice stands at 140 and now 148 Hz, Vinny's at 104 and now 121; as heard in the game Tony goes at about 5.6 syllables a second and Vinny at about 4.3. The ground for Vinny's accent is what is written of speech in northern and shore New Jersey: the raised short *a* before *m* and *n* at least, and most *r*s pronounced. **Tony has a way of talking of his own** (the steward, 2026-12-22: "Tony's jersey accent isn't right, the cadence needs work": a fast wise-guy manner, like a certain gangster film's, "but not as aggressive"; Vinny he approved, and Vinny was not touched). It is a manner, made by rule in `cadence.py`; no actor's voice is copied and no line is quoted. The *aw* of "coffee" and "dog" is high and long, the *a* of "bad" and "sandwich" (not of "that" or "back") is tight, "time" and "down" are plain, and little words run together ("whaddaya", "outta", "gimme").
- **Tony's *th* and his *r*s** (the steward, 2026-12-22: "The d sounds are off and it doesnt really sound like a New Jersey accent"). Until then every *th* was a plain hard *d* and nearly every *r* after a vowel was dropped. Measured against a man from Newark, 44, of Italian descent (International Dialects of English Archive, dialectsarchive.com, "New Jersey 3"; for study only, nothing of his voice is in the game), a recogniser of speech sounds heard his *th* at the start of a word as a *th* 82 times in 100, as an *n* 12 times (after an *n*) and as a *d* once; Tony's as a *d* 57 times. The man says his *r*s. So Tony's *th* is now made against the teeth, a sound between *th* and *d* that the voice maker has no letter for (`MIX` in `cadence.py` blends the two), nearest a *d* when it opens a thought or is leaned on; and his *r*s are back, some of them weak ("ovuh" now and then, "car" with its *r*). Three strengths were made for him to hear (`HOW`); he said it was better, and the middle one, which had been recommended to him, is the one recorded. What is written of the accent agrees: outside Newark and Jersey City the towns on the New York side say the *r* (Wikipedia, "New Jersey English"), and the *th* made on the teeth stays apart from a plain *d* (Wikipedia, "New York accent" and "Th-stopping"; read 2026-12-22).
- **Dialled in further** (the steward, 2026-12-23: "Try dialing in tony's accent some more"). One man had been the only measure. Now six men from Newark, Cranford, Brooklyn and Long Island are set beside five from Colorado, Missouri, Oregon and Washington, all reading the same passage (the same archive; for study only). What sets the six apart, sound by sound, each against the middle of the speaker's own vowels, and what was done about it in `cadence.py`:

  | | The six | No accent | Tony before | Tony now |
  | --- | --- | --- | --- | --- |
  | "aw" (talk, all, water) | high, far back, ends in "uh" | lower, does not | high, but closed like "oh" | ends in "uh": "tawuhk" |
  | "ow" (town, out) | starts well forward | further back | further back than either | starts forward |
  | "I" (guy, my) | starts a little further back | further forward | far back already | a touch more |

  His long and short vowels were also nearer to one length than most of the eleven men's; the stressed ones are longer now and the small ones shorter. The *r* after a vowel is an "uh" now ("foah", "pahk", "ovuh"). That goes by what is written of Newark and New York (Wikipedia, "New York accent", saved 2026-12-22: the cities closest in "may be non-rhotic like the city itself") and by the steward's ear: how often the six men drop theirs could not be measured.

  And ways of running words together that he did not have: "twenny", "Atlannic", "winner" for winter, "gotta", "wanna", "hafta", "useta", "supposta". "Go" and "goose", which had looked wrong beside the one man, do not set the six apart from the five, so they were let be. Every spelling was tried on his own voice and measured before it was chosen (fourteen for "aw" and "ow" alone: written `ɔə` the "uh" vanished, written `oə` it is there). On 40 lines picked by lot the recogniser got 9.2% of the words wrong, against 11.4% for the takes that were live; a stronger setting (`thick` in `HOW`) got 10.9%. Three samples were sent to him on 2026-12-23 (live, new, stronger). He chose: **"3 is the best. Slow it down 5 %"**. So `thick` is what is recorded (`how` in `WAY`), and the whole take, pauses too, is 5% longer (`slow`).
- **A quick *th*, a nose and a chest** (the steward, 2026-12-27: "the 'Th' isnt a 'D' sound, but a sped up 'TH' sound an it can go high and nasally or drop lower out of the
  diaphragm"). His *th* is now a true one, made at 16 hundredths of the length it would have (8 in *the*) and pushed a little further from the *d* (`HOW['quick']`, `WAY`: `th=.62`). A
  recogniser of single sounds, given 22 of his lines with 46 of them, hears a *th* in 74% (59% before) and a *d* in none (7% before); a recogniser of words mishears 12% of the words
  (14.5% before). Boasts and protests jump up into the nose, asides and grumbles drop into the chest (`registers`, `placed`). His whole bank was recorded again.
- **Live and live.** The voice maker said the *live* of "live music" for the *live* of "people live here". `live()` in `make-voices.py` tells the two apart by the words round them, and every
  line that had it wrong was recorded again, whoever says it: the only takes of Vinny's that were touched.
- **Tony sings** (`g_song.js`; `Speaker.sing` in `cadence.py`), in his own voice: the hits of the 1980s, the words wrong. (Until 27 December he went over into a gull on the long notes. The steward: "Tony's singing sounds weird. Just make his human
  sounding singing sound a bit off pitch and beat, have him get the words wrong to popular songs".) Then, the same day: "try to use less wrong words. I couldn't understand eye of the tiger. Tony's singing voice sounds glitchy".
  So one word in a title is wrong, the next line makes plain sense, and the title comes again. And he is made another way. The voice maker had been given the notes' lengths itself, syllable by syllable, an octave over his talk (285 Hz against 142), and stuttered: a recogniser wrote
  "the U.S.S.A.", "boogerger", "half of passes three". Now he says the line once in one breath; `pyworld` takes it apart into note, timbre and breath, the vowels are drawn out, the notes laid on, and it is put together again, at 145 to 217 Hz. Words the recogniser gets wrong: 38% of them before, 7% now,
  most of it words that sound the same (pair, stakes, Stu); roughness (jitter) 1.2% before, 0.5% now; tone over noise 15 dB before, 20 now. He still wanders by about a quarter of a half-tone, is flat by the end of a line, and comes in a little early or late. The game adds no punch to a sung line. Vinny puts the words right about two times in three (`SONG_WORDS`), stops him with
  something else otherwise. Hummed, it is lower and behind closed lips. Lines that begin with a note sign are played as recorded: the engine neither bends nor hurries them. It happens after nine seconds of flying side by side with nothing else going on; a minute or so later he hums.
  **Which songs:** he is from the 1980s ("he's not going to be singing old timey songs unless he picks them up in the 1920's or referencing something old. That'll need to be event based", 27 December). Seven hits of 1982 to 1987, of which only the title is taken, with one word of it wrong; tune and
  other words are the game's own, because those of the records are protected whatever words he puts to them. Each has its record's speed, its minor or major and its manner (belted, bounced, hammered, up by leaps, low and even), "as close to the original tunes as legally possible"; the notes of the hook stay our own, since a tune sung badly is still that tune. Four old songs whose tunes and words are free, so that he has most of the words right, each only after he has heard something (`songEar`): the ballpark song from a ballgame on a radio, three from music close by in an old year. Kept in `ROAD.seen.songs`.
- **Putting on airs** (`SWELL`, `g_birds_lines.js`; the steward, 2026-12-27: the birds keep an 80s look "unless they are doing a transatlantic accent and trying to fit in"). In 1927, 1929 and 1932, on foot with somebody near, one of them tries the
  old posh voice and the other hears it. Those lines are recorded in the bird's own blend of voices but without his way of talking: accent `light`, slower (`how: 'swell'` in `bird-lines.mjs`, read by `pack-scenes.py`). They take the year's speech card with his feather on it.
- **Tony's everyday voice: the model's own way of speaking, his accent in it** (the steward, 2026-12-27, when he had heard the put-on exchanges: "Use the voice from
  putting on the airs for tony", and then: "He should still have the Jersey accent"). Until then his talk was made by rule (`Speaker.say` in `cadence.py`: the lengths
  and the melody the model chose were bent to a quick, clipped talker), and only the put-on lines were the model left to itself. He chose that by ear. Now all his talk
  is the model's own timing and tune (`Speaker.own`), with the sounds of his accent as they were (`wise`: the quick real th, the raised "aw", the tense short a, the
  softened r, the towns said the local way) and at about the model's own pace (0.97 to 1.04; before 1.23 to 1.31 with the big word drawn out, so a line is about as
  long as it was). Accent kind `plain` in `make-voices.py`; `wise` is kept and a job that names it still gets the rules. His usual pitch is 146 Hz. What went with
  the rules: the jump of the tune on the word that carries a thought, the thought thrown up into the nose or dropped into the chest, and the clipped pauses. If he
  misses any of them it can be laid on this voice one at a time.
  **10% more range** (the steward, the same day, when he had heard the new voice: "Give Tony's new voice vocal range 10% more range"): the model's tune is made wider
  about its own middle (`wide` in `WAY`). The voice follows a widened tune by about three quarters, so 1.13 is asked for 10% heard; measured on 90 lines, spread
  1.10 and low to high 1.10 times what they were, the middle unmoved.
  **His singing has more range** (same message: "Tony's singing needs more range"). The seven songs of his decade were within five to ten half steps, at the height of
  his talk. Their notes, the game's own, are written anew: leaps of a fifth and an octave, and a last line he has to reach for, 15 to 24 half steps from a song's
  lowest note to its highest (`_song`). Above `ROOF` (62, the D over middle C) he comes in under the note and stays a little under it, shakes more and gets louder.
  The four old free tunes keep their notes, pitched higher. A hum is the song's shape at under half its size, low.
- **Tony at Vinny's back, the beach, the count, the sea** (the steward, 2026-12-27: "tony has vins back to a fault … if vin flys into someone's head and they shew him, tony will make a threats at the NPC … they both hit on NPC characters on the beach … if they crash too
  much, there comments become repetitive … Tony is more competent in water"). New words in `g_events_lines.js`: `backup` (Tony tells them off and Vinny owns up), `onhead` and `onride` (Vinny on a hat, a tram, a car), `stick` (he lands on his feet),
  `plunge` and `nofish` (Tony up from under with a fish, or without), `streak` (a third, fourth, fifth crash, by number) and `numb` (past counting). `FLIRT` in `g_birds_lines.js` has ten openings for each bird, said to grown-ups only; the other bird always has the last word.
  Tony's threats are all bark: nobody is touched, and what he threatens with is never said or is silly. 338 takes, each bird in his usual voice.
- **The cadence.** Left alone, the voice maker gives every sentence one tune, high at the start and sinking to the end. `cadence.py` cuts it in three (lengths, melody, sound) and bends the first two before the third is made. In each thought one word carries the weight: it is drawn out, louder, and the tune jumps up on it; what comes before is hurried, what comes after is clipped. The thoughts before the last go up and down by turns, the last one falls, a question climbs, a name at the end ("..., Vin.") hangs off low and quick, and there is a beat before a short last word: "I got a system for gettin' fries. (beat) Confidence." The game adds no tune, pause or rise of its own to his takes, and lets his voice go to 190 Hz where other men stop at 165.
- **Measured** over all 950 lines, before and now: his voice stands at 145 and 166 Hz, a line covers 13.8 and 15.8 half steps, and he goes at 5.8 and 6.1 syllables a second. A speech recogniser got 12% of the words wrong on 48 lines picked by lot, the same as before; most of those are the accent ("a sale" is "a sail"). Whether he sounds as he should is for the steward's ear.
- **Their own story, and the town's** (`g_tour_lines.js`, run by `g_mind.js`): five stories told a chapter at a time, in order, over a visit and the next ones; news of the summer of 1989, some of it only from its date; and places. When one they know is near they talk about it, and a small gold mark hangs over it while they do. 357 takes were added for this on 2026-12-22 (183 Tony, 174 Vinny; 2,217 for the birds in all); none of the old ones changed. On 60 picked by lot the recogniser got about 11% of the words wrong, nearly all of it the accent.
- **How near it comes.** The free voice maker has no New Jersey voice. Each bird is a blend of two American voices with a little of an Italian one, and the words carry the rest. Whether they sound like the shore is for ears that know it.

| Bank | Who | Voices blended |
| --- | --- | --- |
| tony | Tony, the gull | am_fenrir 52%, am_liam; im_nicola 12%; the model's own timing and tune since 2026-12-27 (by rule before: `cadence.py`), his accent kept |
| vinny | Vinny, the crow | am_michael 67%, am_liam; im_nicola 10% (until 2026-12-22 am_onyx in place of am_liam: older) |
| dot | Dottie, who feeds the birds | af_alloy 50%, bf_lily |
| ray | Ray in 2027, sixty-six | am_michael and am_santa, am_onyx 20%; slow (0.92) |
| rayb | Ray at home in 1987, twenty-eight | am_eric 55%, am_michael |
| don | Don Pelicano | am_onyx 60%, bm_george; im_nicola 24%; slow |
| nicky, sal | his two | am_fenrir and am_adam; am_puck and am_liam, quick |
| augie | the magpie who buys and sells | bm_lewis 45%, am_eric; im_nicola 22% |
| skuaboss | the captain of the skuas | am_adam 60%, bm_lewis |
| crew | hired hands | am_puck 60%, bm_fable |
| pgn_a, pgn_b | the pigeons of the boards, a cock and a hen | am_echo and am_santa; af_sarah and af_nova, if_sara 15% |

**The other birds** (`g_flock.js`, words in `g_flock_lines.js`). When there is no business on the Don's table the family talks among itself; the captain of the skuas talks to nobody; hired hands talk along the way; and ordinary pigeons, in flocks by the benches, on the piers and at the feet of the avenues, hold small conversations for any bird that stands near. They walk with the head held still and then thrown forward, peck, give way to feet, and go up in a clatter when a bird comes in low.

**Their shapes** (`g3a_flock.js`). All the birds but the players' two are built from one continuous skin along a spine, with real feather groups in the wing, a neck that bends, eyelids, and a beak that opens to the sound. The two players' birds keep the racing game's build.

## The steward's reference recordings (30 December 2026: `finish` in `cadence.py`, accent `jersey-v3`)

He sent a pack with two reference recordings, "Vinny V03" ("Finished accent") and "Tony T06" ("Latest performance"; "T05 is the approved accent baseline"),
with the scripts that made them, and asked: "Ok can you use this for their voices". Both were made **from the game's own takes by hand**, edit by edit (Vinny's
is rebuilt byte for byte by the pack's scripts; four of Tony's nine lines are the game's takes with small cuts, and the five lines of his scene were made somewhere
else: the pack does not say where). Nothing of the pack is in the repository: the recordings are measured, and what was done to them by hand is done by rule to
every line.

- **Vinny keeps "his original timing, low register and dry delivery"** (the pack's words). Where he said "dis" and "dat" he now says a real th, **in exactly the
  time the d took**: the voice model is asked how long the line with the d would last, and says the line with the th in that time (`P['slot']` in `Speaker.own`).
  The nine reference lines come out within 15 ms of their present length. A line with no such th and no T to tighten is the old take, sample for sample.
- **A stressed T at the head of a word is tightened**, as the pack did to "Tony", "Tone", "two", "talk", "took" and "time" by hand (`tightened`, `spliced`: its own
  two functions): the burst's hiss up 1.7 dB, about a fifth of the breath after it cut (4 to 18 ms), and 9 to 28 ms taken out of the vowel in whole turns of the
  voice, by the vowel's kind (`T_VOWEL`). Where the T is, is found in the sound itself (`t_marks`: within 9 ms of the pack's eight hand marks), since the sound runs
  up to a tenth of a second ahead of the model's own time-table. By rule the six T-lines of the reference get 36 to 49 ms shorter; by hand they got 35 to 46.
  Vinny has the full measure, Tony seven tenths of it (`crisp` in `WAY`), which is what his reference shows (10 to 30 ms a T).
- **Tony's th is left as it was.** The pack's patch would make it a plain th; but the lines of his reference that can be checked are the game's takes with the th
  untouched, so nothing audible in it asks for the change.
- **Tony's manner in take 06**, as far as it is a rule and not one actor's reading of one line: a beat between two sentences of a line (`stop`, 0.1 s in all, his choice by ear; the
  reference let in 0.12 to 0.17; a line of many short sentences shares two beats among its stops, so that its patter stays), a beat where he says a thing twice over and builds on it ("You shoo him, | you shoo ME": `echo`, 0.14 s, chosen with it; the pack has 0.2),
  and Vinny's name at the end of a line said softer (`turn`, 1.8 dB). No silence is put before the name: after one, "Vin" is heard as "bin". The pack's finer work
  (single words leaned on, a breath before "Hey!", an aside made darker) belongs to those nine lines and is not copied.
- **The beats are time the voice itself takes** (`beats` in `cadence.py`): the pause the model gives the mark is made up to the beat (`stop` 0.1 s, `echo` 0.14 s: the whole pause. On top of the model's own the silences came a third longer than in the reference and he called it "a little choppy"; of the reference's own lengths, 0.15 and 0.2, and these shorter ones he chose the shorter by ear), so that he comes to rest there as at any end of a thought. At first
  the silence was cut into the finished sound at the quietest place near the mark; where the model had run two sentences together ("HEY! You shoo him...") there was no quiet place, the voice
  stopped dead, and the steward heard it ("it's a little glitchy", 30 December 2026). Do not cut silence into a take.
- **A word he says his own way** (`OWN_WORDS` in `make-voices.py`; `HOLD` in `cadence.py`): the word as his accent spells it, and the reading, in which a mark after a sound means he hangs on it
  (each mark a third longer). "departs" is "Duh-paartss" with an open duh, at the steward's word ("dee" was wrong). Only for a word he has asked for by ear.
- **A line he blows up over** (`OWN_LINES` in `make-voices.py`; `roused`, `ringing` in `cadence.py`): by itself the model starts every line high and sinks, whatever the marks say. Such a line is written
  out in sounds, with a row for each stressed vowel in turn: half steps higher, the tune wider, the voice stronger; and the voice made brighter, as a raised one is. The first is "ONE straw! One time!" (his reading: "ONE Strahw! One time!"), with Tony's own Jersey "aw" in "straw": tried with an open "ah" there, he liked the "aw" better.
  When the words of such a line change in the tables, its key here must change with them.
- **All the other lines he blows up over** (`tony-shouts.json`; `SHOUTS` in `make-voices.py`; `shouted` in `cadence.py`): the same by one rule, from the words in capitals. About a third of the lines that
  could have it, chosen by hand: bragging, offended, in a panic. A new line of his is said calmly unless it is put on that list.
- **Short words in capitals** (SEE, OFF, BIG, DOG): the speller reads many of them out as letters ("You didn't S.E.E. that!"). `said` in `pack-scenes.py` writes every one of two or three letters small for the voice, unless it is on its list of real letters (`LETTERS`: TV, PA, VCR). A new abbreviation goes on that list. The birds' own accents were never touched by this.
- **Spell a line as it is said.** The voice maker reads "d'you" as "dee you"; write "do ya".
- Vinny's lines reach the model spelled as they always did (`spaced` in `make-voices.py`: a space after each mark of punctuation), and his takes are stored at 48 kbit/s (`KBPS`), like the rest of his bank.
- **To record a bird again:** `node bird-lines.mjs > want.json`; `pack-scenes.py jobs --want want.json --again vinny --out jobs.json` (or `tony`); `make-voices.py --jobs ... --trim`; the
  takes that must stay as they are (Tony's sung and posh lines) are cut out of the present packs with their job rows into a folder of their own; then `pack-scenes.py pack --want want.json --again vinny --takes <folders>`.
- What is kept: his 35 sung lines and his 7 put-on posh ones, and of Vinny's lines every one the new way does not change, byte for byte.
- How to hear it against the references: `make-voices.py --jobs` on the reference lines, then the three side by side (the films of 30 December were made so).

## A second voice maker (a tool; nothing of it is in the game yet)

`voice2.py` says a line in a voice that follows a few seconds of another voice. The steward heard the same five lines of Tony's from both makers on 29 December 2026: "Tony new voice maker is much better." Whether the game's lines are
recorded again with it is his to decide; until then everything in `ac-voices/` is from the first maker.

The trained model is **Chatterbox-Turbo by Resemble AI**, in its published ONNX form (https://huggingface.co/ResembleAI/chatterbox-turbo-ONNX), under the **MIT licence**. It is fetched to a folder outside the repository (`voice2.py fetch`,
about 700 MB) and never shipped: as with the first maker, only rendered takes would ship. The program is the game's own. To check its own takes it listens with a word recogniser run through sherpa-onnx (any transducer model that gives word
times; NVIDIA's Parakeet was used here).

**Whose voice.** Only a made one. `voice2.py like --bank tony` cuts the sample from the game's own recordings of a character (for Tony, five fixed lines: `LIKE`). It is never given a recording of a real person.

**Marks in a line.**

| Mark | Meaning |
|---|---|
| `\|0.4` | he stops here for 0.4 seconds, in the middle of a thought |
| `=0.9` | the wait between two sentences |
| `~0.5` | the word before is drawn out half a second longer and trails away: "um" becomes "ummm" |
| `[laugh]` `[chuckle]` `[sigh]` `[gasp]` `[cough]` `[groan]` `[sniff]` `[shush]` `[clear throat]` | acted, not read out |

So: `It's not a long list. It's, um ~0.5 |0.5 people who |0.9 who crossed you.`

**How.** The model writes a line as steps of sound, 25 to the second, each drawn by lot. A wait is the model's own silence at that place, found again by the recogniser's word times and cut or filled with the model's step for silence.
A hold says the last five steps of the word over, each several times, then makes that stretch quieter (13 dB by its end) and a little lower (1.7 half steps). Because of the lot, each line is made several times, heard, and compared with
the voice it follows; the best take is kept and a line whose best is still wrong is left out and named. Takes are levelled to the loudness of the game's lines and written as the MP3s `pack-scenes.py pack` takes.

```
voice2.py fetch --model DIR
voice2.py like --bank tony --out tony.wav
voice2.py say --model DIR --like tony.wav --ear EARDIR --out OUTDIR --jobs jobs.json
```

It does not sing, and it has no accent rules: the accent is whatever is in the sample.

## Acting on the cue (`cue.py`: how Tony's 12 and 13 and Vinny's samples are made; samples only)

The second voice maker says a line in the manner of the sound it is led by. So the acting is put on the **cue**, never on what comes out (reshaping the output cost the realism the steward liked; he heard it).

- For each line the lead is that line's own take from the game's pack (a made voice, never a real person's): the cue, a quarter second, the cue again, a quarter second, then filler in the same manner, ten seconds in all.
- **5**: the cue as it is. **8**: the cue's tune made wider (peaks ×1.6, lows ×1.24, about a pivot 0.63 half steps over the middle). His word on 8: "the best so far", missing "his tuff guy front that he puts up but he
  really harmless".
- **The front** is put on the cue with five dials: the tune moved down (`drop`, half steps) and its peaks and lows stretched (`up`, `low`), a firm fall over the last 0.28 s before each wait unless the voice is rising
  (`fall`, half steps), the loud syllables made louder against the soft (`punch`), the waits shortened (`gap`). The tune is kept between 82 Hz and 267 Hz.
  **12** (his "best so far", 29 December 2026): `drop -0.6, up 1.6, low 1.15, fall 2.5, punch 1.5, tone 1.0, gap 0.6`; the filler is his bark lines shaped the same way. (11: the same with `fall 1.5, punch 1.25,
  gap 0.75`. 9 and 10 sat lower: `drop 1.0` and `2.2`.) A harder push sends the voice up, so some takes are made with the cue a little lower (`drop 0.6, up 1.7`) and the take nearest version 1's middle is chosen.
- Every take is listened to by the recogniser; a take with a wrong word is thrown away (about 6 to 8 in 10 pass). "shoe" and "shoo", "partna" and "partner" are one word said.
- Measured on six lines: version 1 middle 143 Hz, loud against soft 9.7 dB; 12: 145 Hz, 12.6 dB, and about half a second longer a line (it leaves waits between sentences that version 1 rattles through).
- Vinny's four tries (A to D, 29 December) are made the same way from his own takes: B and C with the throat a little bigger (`tone 0.95`) and gravel (every second beat of the voice 30% weaker), D with a smaller
  throat (`tone 1.05`); C and D played dry (`up 0.8, low 1.2, fall 2.0, punch 0.9`, a fifth of a second more before the next thought). The maker follows throat, gravel and height; it follows a sagging end only a little.
- **13** (29 December; his yes to "keep the voice up at commas"): 12, with the marks of the line driving the cue (`voicescope.marks` finds them). The fall is put only at a stop. At a comma the last 0.28 s is lifted so
  that it ends no lower than 1.0 half step under his middle, turned up 0.8 at the very end, and 0.16 s of silence is let in at the quietest moment between the two words. A name called after a comma is left alone.
  Measured: commas at -1.6 half steps with a wait of 0.14 s (12: -3.1 and 0.06 s), ends still at -9.4. The maker follows it at about three commas in four, so every take's commas are checked.
- **Vinny, after his word** ("nearest is b, or c depending on the situation, like just woke up and groggy"; "good stuff about the original ... got lost in the others. Maybe cadence work"; "Quick th"). The second
  maker stretches waits and evens the beat, which is what B had lost. So: **F** is B's throat and gravel laid on the first maker's take with no second maker at all; **G** is B led by a cue whose tune is 15% wider,
  each take's waits cut back to the cue's at the same word (only silence is taken out, never under 0.06 s) and the take kept whose beat from word to word is nearest the cue's; **H** is C made the same way. All
  start from takes of the first maker in the accent `jersey-th`: all as in `jersey` (which Vinny's recordings in the game still are), but the th is the in-between sound Tony has, passed over fast (`make-voices.py
  --accent jersey-th`; samples only). The second maker follows the cue's th: no d was heard for th in 48 takes.
- `python3 cue.py take --bank tony --how 13 ...` makes takes of given lines and prints, for each, whether the words are right, where its commas and stops sit, and how far its beat is from the cue's; `--pick` keeps
  the best. Its header has the whole recipe. Nothing it makes goes into `ac-voices/` until the steward says so.

## Seeing a voice (`voicescope.py`; a tool, nothing of it is in the game)

Claude cannot hear. `voicescope.py` is how a voice is looked at instead: it measures a recording and draws it. The steward asked for it on 29 December 2026.

- **The beat**: every syllable (a peak of loudness with voice in it), the waits (0.3 s without voice, or 0.15 s of real silence), how fast, how much waiting, how unlike in length neighbouring syllables are (0 would
  be a metronome), how far the last syllable before a wait is drawn out.
- **The tune**: each syllable's height in half steps from the speaker's own middle; how wide, how big the usual step, where a sentence lands, where a comma hangs, how much louder the leaned-on syllables are.
- **The accent** (when everybody says the same words): the mouth's first resonances at the vowel of chosen words, put on the speaker's own scale: the tight a (ask, slabs, bags against snack), the aw (call, small,
  also against Bob), and how far an r pulls the third resonance down in "store" and "brother".
- **The marks** (`marks`, for one line whose words are known): at every comma and stop, how high the voice is, whether it is climbing or dropping, and how long the wait after it is. It showed that the Tony in the
  game takes no wait at a comma at all (0.00 to 0.06 s) and drops the second comma of a list (-6 to -8 half steps), where real readers hang about 1.5 under their middle.
- **Pictures**: `score` (a sentence as sheet music, voices under one another on one clock), `map` (the vowels where the tongue puts them, one small map a made voice), `strips` (each number against the spread of people).

Real people, to measure against: the **Speech Accent Archive** (George Mason University; Steven H. Weinberger and Matthew C. Kelley; accent.gmu.edu), where everybody reads one paragraph. Its recordings and
transcriptions are under **CC BY-NC-SA 4.0**: they are measured on the desk and never copied into the repo or the game, and no sound of theirs is used or followed. Measured on 29 December 2026: 17 born in North
Jersey and New York City (archive numbers english 96, 379, 275, 337, 103, 124, 321, 555, 558, 648, 567, 638, 652, 68, 6, 463, 556) and 9 from the West and the Plains (155, 246, 443, 175, 254, 197, 213, 650, 62).
Which letter is said when comes from wav2vec 2.0 (Baevski and others; Apache 2.0); pitch, loudness and resonances from Praat through parselmouth.

| | 26 real readers: middle (8 in 10 between) | Tony, version 1 | Tony, 12 | Vinny |
|---|---|---|---|---|
| syllables a second | 4.2 (3.7 to 4.4) | 3.9 | 4.2 | 4.0 |
| share of a sentence spent waiting, % | 5.7 (1.5 to 9.8) | 3.6 | 4.1 | 7.5 |
| how uneven the beat | 42 (38 to 52) | 39 | 45 | 38 |
| last syllable drawn out | 1.4 (1.1 to 1.9) | 1.4 | 1.5 | 1.2 |
| width of the tune, half steps | 8.1 (5.9 to 11.5) | 13.3 | 13.2 | 10.6 |
| usual step, half steps | 1.7 (1.0 to 2.3) | 2.7 | 2.4 | 2.4 |
| where a sentence lands | -3.2 (-6.1 to +0.8) | -8.6 | -6.8 | -5.2 |
| where a comma hangs | -1.5 (-4.7 to +0.7) | -8.6 | -8.9 | -4.5 |
| loud against soft, dB | 7.2 (5.5 to 9.3) | 3.9 | 6.3 | 7.0 |
| tight a (the 17 local: +0.2, -0.1 to +1.5; elsewhere 0.0, -0.5 to +0.3) | | +1.1 | +1.3 | +0.6 |
| the r sounded (local: 20, 1 to 29; elsewhere 25, 8 to 37) | | 9 | 26 | 13 |

What follows from it is in `NOTES.md` (thirty-first round). Its limits: these people are reading, which is flatter than talk, so the table is a floor for liveliness and not a target; the vowel readings are rough
(one to three words a vowel); a recording with loud breathing or hiss needs the 0.3 s rule to find its waits. To measure toward real *talk*, recordings of people talking freely are still wanted.

## People in company, and what they say to each other

`g_scene.js` puts people in company when the crowd is built (`sceneCompany`). About half the walkers get one or two others on the same beat, and pairs sit on benches, lean on the rail and share umbrellas. Each company has a bond (sweethearts, a married couple, friends, a parent and a grown child, workmates, a parent with a small child) and a reason for being in town that belongs to the year: a honeymoon or a convention in 1927, the crash in 1929, the bus trip and the slot machines in 1989. Ages and voices are fitted to the bond: sweethearts are both young or both old, and a parent is at least 18 years older than a grown child.

Talk is put together, not replayed. One of them opens: a plan, something seen, a complaint, a worry, a boast, a tender word, news, gossip about the people beside them, or a memory. The other answers in one of two or three ways, and the first may have a last word. Who opens with what, how the other answers and who has the last word all follow their natures (the nine Enneagram types and the four Myers-Briggs letters already assigned to everyone). Each line carries tags, and only a line that fits the moment can be said: the year, the place, the hour, the weather, the bond, the reason for being here, the speaker's nature, sex and age, whether a child is with them, what is in sight (the wheel, a liner, the newsboys, the wrecking site, the fireworks) and what this company has already said. A plan that was agreed is remembered for five minutes, so supper can be proposed, eaten and praised, but not proposed twice. A last word is also tagged with the answers it can follow.

`g_scene_lines.js` holds the lines. Each answer moves the company's mood. A run of cold answers ends in a falling-out: they stop, turn on each other, have it out, and then walk half as far apart again for 22 to 44 seconds before one of them makes it up. Sweethearts and married couples in a high mood walk closer than others. That spacing is the only thing the talk changes in the drawing; it is the same instanced crowd, moved by one offset per person, and no triangles are added.

They do not notice a bird at a distance. A bird on the ground within 92 units, or flying past within 55, keeps a company from starting, breaks off one that has started and may draw a remark. From further away, or from a roof, they can be listened to without knowing it. Gossip about the company beside them may be overheard by that company and answered, and strangers ask each other the way.

How it is heard: the talk nearest the ear, within 255 units, is spoken through the voice engine in the speakers' own recorded voices; other talk within earshot is spoken through the air, muffled by distance; and the words appear over the heads of those nearest. At most three pieces of talk run at once. People who are alone keep their remarks about the place, now centred on the ear.

`check-scenes.mjs` holds this to 12 rules, among them: at least eight things to open with for any nature in any year, bond, hour and weather; an answer, a last word, and words for falling out and making up for every nature; what is said to a child is written for a child; over 600 companies and 12 pieces of talk each, three pieces in four are unlike any other and the same line is almost never said twice by one company; and every line is recorded in the voices that say it.

## The town's own life: news, the talk of the year, and memory

`g_town.js` gives the people three more reasons to speak: a piece of news they have heard and pass on, the talk of the year (a picture, a song, a ball game), and what they remember of a bird that fed or robbed them. All of these lines are in `g_town_lines.js`. A company's news goes through the same scene engine as their other talk (it is offered first, before the usual opening); a person alone may say a piece of news in place of their usual remark.

**News by the day.** The game's days are real ones (`g_almanac.js`), and `newsOf` picks what is out on each: what is dated to that day, and some of what has no date, never the same two days running. The same goes for the talk of the year: nobody speaks of a ball game that has not been played.

**Recorded since December 2026.** `town-lines.mjs` lists the takes: of any three tellings each of the three families of voices has one, a man's take and a woman's, and `townHas` lets each person choose among the lines their own voice has. The same list holds the passing remarks of 1929, 1989 and today and the words that point somewhere, most of which had only been readable until then. Sung lines are still only read, and so is what children say, except the boys who sell the papers.

**The people of the story** (`story-lines.mjs`) have voices of their own:

| Bank | Who | Voices blended | In the game |
| --- | --- | --- | --- |
| finch | Leopold Finch, the savings window | am_echo | a little husk, long pauses |
| wren | Miss Wren, the taffy cart | bf_isabella 46%, af_heart | bright, a tune that rises |
| walter | Walter Finch, 1987 | am_michael 62%, bm_george | a creak, unhurried |
| cora | Cora, on the sand in 1987 | af_river 60%, af_bella | low, dry, in no hurry |
| deacon | the Deacon, an old egret in the meadows, 1987 | bm_daniel 58%, am_onyx, a little am_santa | deep, exact, slow, long rests |
| robin | Robin Finch, today | af_heart 58%, af_jessica | quick and plain |
| mac | Mac, the old soldier, 1927 and 1929 | am_santa 50%, am_onyx | grain and creak, long rests |
| dee | Dee, today | af_kore 58%, af_nova | lower, a little grain |
| pawn | the pawnbroker | af_bella | grain |
| guide | the walking tour, Lucy's guide in 1987 and today | am_echo 52%, am_puck | easy |
| host | the casino host and the lighthouse guide, 1987 and today | am_liam 60%, am_eric | smooth |
| keeper | the lighthouse keeper, 1927 and 1929 | bm_lewis 52%, am_santa | old, slow |
| barker | the elephant's ticket man, 1927 and 1929 | am_fenrir 60%, bm_fable | quick and loud |
| clerk | the desk clerks, 1927 and 1929 | bm_george 55%, bm_daniel | dry, held back |
| agent | the revenue man, 1927 | am_adam 62%, am_fenrir | rough |
| boy | the newsboys, 1929 | am_puck 25%, af_jessica | moved up two and a half semitones |

A line with a sum of money or a count in it is put together in play and is only read.

## The weather

`g_weather.js` turns the weather by itself: clear, windy, overcast, sea fog, rain, a storm with lightning, and heat. Each lasts between one and a half and two and a half minutes and eases into the next over a quarter of a minute. The odds differ by year and hour: fog likes dawn and night, heat belongs to the middle of the day, and the last week of October 1929 is grey, windy and always cold. The clock in the corner names the weather.

Only the rain is new drawing: 2600 streaks of two triangles each, in a box that stays round the camera. Everything else moves what was already there. The sky's own colours go grey. Under heavy cloud the world's own dusk comes on a little, and its lamps and windows with it. One sheet over the picture takes the light down under cloud, further in rain and furthest in a storm, and lets it back for the instant of a flash. The kit's depth of the air thickens with distance in rain, and in fog becomes a bank lying low over the sea and the sand, thin enough higher up that a bird can climb out of it. The wind that already moves the clothes and the flags follows the weather. On a device where the kit's air is switched off, plain distance haze does the work.

Sound follows it: wind in gusts (`airWind`, louder aloft), the hiss and patter of rain, thunder a moment behind each flash, a foghorn every 18 to 30 seconds in fog (`airFoghorn`), a louder surf in wind and a quieter crowd in rain. Talk follows it too: the lines carry weather tags, so people remark on the rain, the heat, the cold and the fog, and the fireworks wait for a dry clear night.

The words over people's heads are kept out of all of it. Each speech bubble has a twin that draws no colour and only marks its shape as close to the lens, so the fog, the rain's haze and the heat shimmer, which the kit lays over the picture by distance, pass it by; the sheet and the rain are drawn before the bubbles.

(People put up umbrellas, hurry for cover and leave the beach when it rains: `g_town.js`.)

## The racing game's air, brought over

The races have a set of effects that the kit draws over the finished picture. Two of them are now used here, driven from `g_weather.js`; the kit itself is not changed.

**Heat off the ground**, as on the boards at Salt Point. On a warm bright day the far sand, the far end of the boards and the sea's edge swim: bands of bent light that climb. The kit bends only what is far and nearly level, which suits a racer on a road. A bird's lens can look down from anywhere, so here the lens must also be low (none above about 25 metres), and the strength goes by what lies ahead of it: most over sand, less over boards and streets, least over water. It runs from mid-morning to late afternoon and is strongest about noon. There is none at night, in the autumn of 1929, under cloud, in rain or in fog; a breeze thins it. On an ordinary clear day it is about half strength and starts further off. In the weather called hot it is at full strength, starts nearer, and a thin glare the colour of the sand lies low over the beach. `heatWant` is the rule; `HEAT.k` is the strength, eased over about a second.

**The stoop.** In the races a boost tears the air into a tunnel. Here the same effect is opened only part of the way when the bird you fly folds his wings and drops: after about half a second streaks of air run out past the picture's edge from the point he is falling toward, and by the bottom of a long stoop the edges close in a little and the far distance takes the colour of the sky. It never opens to the whole tunnel (its ribs and the light at the end): the top is 0.52 of the kit's full boost, about what a long drift earns in a race. It opens fast and closes slowly once he pulls out. `diveWant` is the rule. The kit finds the throat of the tunnel from "the racer you drive", so for the one draw call a stand-in racer is placed at the point the bird is falling toward (`airDraw`).

With the stoop comes its sound: `airRush` in `g_air.js` raises the wind's own hiss with the bird's speed, nothing at a cruise or a fast glide, most at the bottom of a stoop.

A player who has asked their device for less motion gets neither the shimmer nor the streaks; the kit sees to that. Where the kit has given up its air on a weak device there is no shimmer, and the streaks stay but without the pull on the far picture.

Not brought over: the afterglow that trails lights (it would smear the crowd), the ring of bent light at a boost or a landing, and the glow of the air toward a low sun. The last would suit dawn and dusk here and is the natural next one to try.

## The sun: shade and shadows

The sun keeps Atlantic City's own path now (`sunDir`, latitude 39.4° north). On a summer day it stands about 72° up at half past twelve and sets in the west-north-west near twenty to eight; in late October 1929 it is never higher than about 38° and is down before six. The boards and the shop fronts face the sea, south-east, so they are in sun all morning and in their own shade by late afternoon, and on a summer evening the hotels' shade reaches across the boards and down the beach. The game's clock still decides when it is night; the sun only decides where the light comes from.

**Shade from buildings.** Every roof's height is already known (the height map the birds use to land), so the game works out which ground and which walls the buildings put in shade, in a square about 5,000 units across around where the bird is looking. It is redone, a quarter at a time, when the sun has moved a quarter of a degree, the bird has gone a long way, or every twelve seconds. Shade darkens the lit side of everything that stands in it, people too. Its edge follows the 12-unit cells of the height map, so close up it is stepped.

**Shadows of things.** Lamps, benches, umbrellas, beach chairs, booths, rolling chairs, cars, trolleys, jitneys, signs, poles, the rails and the sculptures each cast a shadow on the ground they stand on: a flattened copy laid along the ground away from the sun, long in the morning and evening, short at noon, turning through the day. The people nearest the eye (up to 48) cast theirs the same way, moving as they walk; those further off have their round shadow at the feet drawn out along the sun instead, which costs nothing. Tony and Vinny cast theirs too, fading as they climb, gone well above the rooftops. Shadows are a glaze of the shade's violet-blue, not black, and they do not double where two overlap. They go with the weather: weaker under cloud, fainter in rain, gone in fog, at night and indoors. Trees and hay bales cast none (the ground under them does not match the ground the shadow is drawn on).

Cost, measured: 3 to 26% more triangles (the most when the crowd is close, where each near figure is drawn again for its shadow) and about 55 more draw calls. On a phone or tablet no figure is drawn again: everyone's shadow is the drawn-out patch. The kit is not changed; the game's own materials are patched as they are made (`g_sun.js`).

## Close up: brick, boards and sand

Detail that only shows near the eye, from about 150 to 450 units, and fades out beyond, so the far picture stays as flat as before (`g_near.js`). Brick walls get their courses, bricks of slightly different tones and pale mortar; pale walls get stone blocks with faint joints; the rest a stucco grain; every wall gets streaks running down from the sills and grime at its foot. Windows get curtains in about half of them, a gleam of sky on the upper panes and a painted sash bar, cream or dark green by the block. The boardwalk has a pale worn track down the middle and darker edges (these show at any distance), and close up the grain and two nails at each board's end. The sand has grain, bits of shell and footprints. Pavements have slabs of slightly different tones, a few cracks and a kerb; streets have grit, tar seams and a darker gutter. In every year.

## Music from places

Music now comes from where it is played (`g_music.js`), and each year has its own:

- **1927:** the dance band in the Grand Pier's ballroom (a foxtrot, from ten in the morning to past midnight, louder at night), the carousel's band organ (a waltz), the circus band in the Hippodrome (a march, afternoon and evening) and the coin piano in the penny arcade (a rag).
- **1929, late October:** the ballroom only at night, a radio on the lunch counter (old records, with the hiss and crackle of a set of the time), and someone practising a sad air on the violin at an open window upstairs, by day. The arcades are shut for the season and the carousel is still.
- **1987** (since 28 December 2026 a tune to each place): the Marigold (a jump band), the Golden Gull (a piano trio), the Sultana Palace (the showroom's band), the Tidewater (alto sax and electric piano), the old Pelican's bar (old slow songs), the Sandpiper's bar (a bar band), the ship of shops, the Hippodrome of an evening, the carousel's organ, the video arcades, the record shop (synth pop) and six other shops' doors, a saxophone from a window at night; radios with a station each on the sand and on the porches of the avenues.
- **Today:** a rock band in the club on the boards (from noon, loudest at night), the casinos still open playing the hits, the karaoke bar from the afternoon, the arcades, and a car in the car park on the boards with its boot up, playing the hip-hop waltz the two birds pick up there (1 January 2027). The closed casino is silent.

It is heard as the rest of the game's sound is, from the ear at the picture's centre: fainter and duller with distance, duller still through a hall's walls unless you are by its doors, left or right as it lies, and quieter while someone nearby is speaking. Two places closer than about 300 units never both play. The ballroom's band keeps time with the beat everything dances to, which is now 120 to the minute (it was 112). The old band made of the computer's own tones no longer plays out of doors; it stays in the rooms you can enter, and comes back outside only if the music files cannot be had (a copy of the page opened from disk, or offline).

In 1927 and 1929 the radios play old records rather than the game's tunes: twenty-four American 78s of 1920 to 1925 (dance bands with a waltz now and then), out of copyright (the steward's leave, 2026-12-21; `ac-music/pd/`, `music/records.py`, credits in `HISTORY.md`). Every set is on one station, so the same record sounds from every door; the announcer's patter fills the gap between records, and covers the second or two while a record is fetched. A tea room (waltzes, Hawaiian guitars, sweet bands; in 1927 and in 1929) and the 1927 soda fountain (hot dance bands) play their own piles on a phonograph, through a fuller horn sound with no static, the needle clicking down. A record is three to four minutes and about 0.6 to 1 MB; it is fetched only when a set near the birds is about to play it (and the next one a little before it is due), decoded at 16 kHz to keep a phone's memory small (about 13 MB a record while it plays), and let go a few seconds after no set plays it. If the records cannot be had, the radios go back to the game's tunes.

Each piece is a loop of 25 to 38 seconds, about 160 to 240 KB, fetched only when the birds come within its reach; a year's music is 0.5 to 0.9 MB in all. A piece no one has been near for half a minute is let go from memory. The pieces were written for the game by `music/compose.py`: the notes are chosen by rules from a seed over the ordinary chord changes of each style (no melody, arrangement or recording is taken from anywhere), played on the FluidR3 GM bank (MIT licence) and cut so the loop has no seam. They are a machine's tunes; real players would do better, and none has words.

## Who speaks how in the old years

An accent cannot be added to a recording afterwards, so the lines are recorded again, by the same voice maker and the same blends of voices (`make-voices.py`), in the
accents `mid` (the posh voice of the stage, leaning a little to British vowels: `lean`), `york` (New York and Newark) and `phila` (Philadelphia and the town itself). What is known of who
spoke how is in `HISTORY.md`, "Who spoke how".

- **The list:** `ac-voices/cast-old.json`, fetched only in 1927, 1929 and 1932, in six banks: `posh2` `posh3` (the performers of `pier2` `pier3`), `york0` `york1` (of `pier0` `pier1`), `phil4` `phil5` (of `pier4`
  `pier5`). Every line in it is also in the first list, so whoever has no take there, or whose list has not come yet, speaks as recorded there (`spoken` in `g_voice.js`).
- **Who:** `tongue(q, mind)` in `g_casting.js`, once for each person; those who came together speak alike. In 1927: 6 in 100 posh, 17 Philadelphia, 15 New York, the rest plain American; in 1932 3, 19 and 17. `check-casting.mjs` counts them.
- **To record a line more:** `node accent-lines.mjs > want.json`; `pack-scenes.py jobs --want want.json --table cast-old.json --out jobs.json --parts 3`; `make-voices.py --jobs jobs-0.json --out takes-0 --trim --kbps 40 --threads 1` (the three side by side);
  `pack-scenes.py pack --want want.json --table cast-old.json --takes takes-0 takes-1 takes-2`. A new line of the old years without an accent take is spoken as recorded in the first list; it is not silent.
- In 1987 and 2027 everybody speaks as recorded. The two birds, the story's people and the boy with the papers are not touched by any of this.

## Boardwalk casting

Open `boardwalk-casting.html` to audition the same line across presets. Uncheck **Keep this line for comparison** for a different line per reaction. The editor changes the audition only. The game assigns stable identities using the same voice profiles and portrait parts. The 24 presets are three readings per source. Six extra banks contribute 1,676 takes. The audio was generated offline using Kokoro ONNX v1.0 int8, the [v1.0 voice styles](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) and a weighted average of the two style vectors at the phoneme count for each line.

### Character studies

Start with Mabel or use `boardwalk-casting.html?actor=harold`. Select **Gesture** to see the hands or **Full** for the entire outfit. Drag horizontally to turn, or use **Turn** and **Front**. **Drawing** uses the illustrated portrait and is the fallback when WebGL is unavailable. Character changes stay in this audition. The 3D view reuses its renderer, pauses between readings, and keeps the same geometry across voice and emotion changes.

The original Three.js WebGL figures in `g_player.js` share anatomical landmarks, shaped cross sections and 14 rigid parts. A shader adjusts the lips, eyelids, gaze, brows and finger curl. The jaw follows the loudness of the line and the lips follow its words: round for oo and oh, spread for ee and ay (see Calibration below). The eyes glance, settle and blink by themselves. The models use no external body meshes, anatomy solver or physics simulation. Some intersections are possible at extreme poses and body sizes.

In the game itself nobody wears this face any more (27 December 2026): a second face laid over the head took the light differently and read as a mask. The face is painted on the skin of the head (`pplFace`, `e2_paint.js`). `g_focus.js` still picks the one person being looked at, and the active speaker takes priority. See `srWorld.closeup` for the ID.

[Mote](https://github.com/3merillon/mote) inspired the gradual change in detail. [Bob](https://github.com/Bndrwe/bob) inspired the numeric checks alongside visible renders, and later the form of the checks: each rule one plain sentence, one command, one PASS or FAIL line. [Humanoit](https://github.com/azakhary/humanoit) inspired the living eyes (glances that leave and return, small jumps while looking, blinks that sometimes come in pairs or only half close), the three-part mouth (open, wide, round) and the habit of testing animation by counting over simulated minutes. None of the three is a runtime dependency and no code was taken from them.

Run `node tools/atlantic-city/check-figure.mjs` after rebuilding. It checks the audition figure (construction, six gestures, eyes, disposal), who is looked at, and the crowd's own figures.

### One figure in every year

All 16 kinds of person are now built from the same pieces in `e_people.js`: the face (`neoFace`), the hair (`neoHair`), the limbs (`neoLimbs`) and lathed garments on two trunks (`NEO_F`, `NEO_M`). That is the five kinds of 1927 and 1929 (man, woman, bather, lifeguard, child) and the eleven of 1989 and today in `g4_now.js` (tee and shorts, hooded top, windbreaker and slacks, vest top, sundress, leggings, cardigan, trunks, two-piece, child). Before this, only the 1927 man and woman had the figure with a modelled face; everyone else had a plainer body and a smooth head.

What a person wears and carries comes from the same per-person numbers as before: hats, spectacles, moustaches, beads, bags, dark glasses (later years), backpacks, telephones (today), a cup of quarters (seniors, later years). The drawn portrait card (`g_cameo.js`) is still for the 1927 and 1929 man and woman only.

People within 190 units of the camera (they leave at 225; at most 48 in a batch) are drawn from a second, finer build of the same figure: the outline runs as a curve through the same profile points, there are more faces around each form, and an edge keeps its corner only where the surface turns more than 50 degrees. `check-figure.mjs` holds the fine figure to more than 1.8 times the triangles of the ordinary one and to the same outer size within 0.6 units, for every kind.

Cost, measured at the most crowded stretch of the boardwalk from the usual following distance, the live version against this one:

| Year | Triangles drawn a frame, before | After | Frame time on the test machine, before | After |
| --- | ---: | ---: | ---: | ---: |
| 1927 | 1.94 million | 1.89 million | 505 ms | 507 ms |
| 1989 | 4.85 million | 2.11 million | 829 and 844 ms | 536 and 598 ms |
| today | 4.05 million | 2.11 million | 748 and 729 ms | 525 and 520 ms |

The crowd in the two pictures is the same, so the drop in the later years comes from the figures: the one figure is lighter than the eleven it replaced, even with the finer build for those close by. The test machine draws in software, where frame time follows the area painted more than the triangle count; a telephone's graphics chip was not measured. The crowd is still the heaviest thing in the picture, at about two million triangles a frame.

### How the figure moves

Movement is worked out in the people's vertex shader (`PPL_VTX`) from the clock and each person's own numbers. Nothing is stored per person and nothing is simulated.

| When | What moves | Size |
| --- | --- | --- |
| Always | the chest rises and fills with the breath | 12 to 17 breaths a minute, each person at their own rate; near the birds as their heart and lungs ask, up to about 40 (`g_vital.js`) |
| Walking | the shoulders turn with the arms and the hips with the legs; the weight rides over the foot on the ground; the trunk leans into the walk | shoulders 10 degrees each way, hips 3; lean 3 to 5 degrees with speed |
| Standing | the weight goes onto one leg, the other knee eases, the shoulders tip the other way and the head stays level; then the other leg | 85 in 100 people; a change every 11 to 18 seconds |
| Standing or walking | the head glances somewhere, rests, glances elsewhere; standing, the shoulders follow a third of the way | up to 21 degrees each way |
| Speaking | the hands come up as the line begins and go down after its last word; while it lasts the forearm beats, a little more on a loud syllable; half use both hands; one in five keep them almost still | up in a quarter of a second, down in a third; a beat a little under once a second, smaller while walking |
| Standing with nothing to do | for a few seconds: shades the eyes and looks out (by day), looks at the watch, rubs the back of the neck, takes hold of the chin. Which, and when, is each person's own | one of the four in about 6 spells of 10; a spell every 15 to 22 seconds |
| A gust of wind | a hand goes to the hat and comes down when the gust has passed; the same gust that lifts the skirts, so it runs along the crowd | about half of those with hats, in a breeze and over |
| Reacting to the bird | a dip before the movement, a small overshoot that settles in about half a second, and the trunk joins in: into it to shoo or scold, back with the shoulders up for a start, the shoulders alone for a shrug | lean up to 11 degrees |
| A start | the hands fly up and out, then come in before the chest; before, the arms stayed out straight to the sides for the whole reaction | out for a third of a second |
| A skirt | the thigh in front pushes the front of the cloth out and the one behind pushes the back, each on its own side; before, the knee came through the cloth on a long stride | follows 8 parts in 10 of the thigh's reach |

**The walk is worked out from the foot up.** A foot comes down on its heel, lies flat while the body passes over it and rolls off its bent toes; on the ground it does not move at all, and the hip and knee take whatever angles reach it. The length of a step goes with the pace and the size of the walker. Walkers go out along one side of their line and back along the other, walking round at each end instead of spinning on the spot. The hands have a wrist and fingers that close at two joints. Standing, people take up habits of their own for a while and let them go: hands behind the back, on the hips, in the pockets, arms folded, hands together in front. Age rounds the back, eases the knees and shortens the step.

**What it costs.** Written plainly, all this made the people take about half as long again to draw or more, because every point of a figure worked out both feet and both arms. Each point now works out only the limb it is on. In software drawing the people then took 488 ms a frame against 479 for the version before the new walk, and five frozen moments of a crowd came out the same to the pixel as before the saving. Not measured on a real phone or tablet.

A lying figure breathes but does not lean or sway. The outline uses the same shader, so it moves with the body. The speaker's hands need one number the shader cannot keep for itself, how far into the line or past its end we are: `pplTalk` eases it each frame and, for the third of a second after a line ends, keeps the figure marked as the speaker with its mouth shut so the hands can come down.

`check-figure.mjs` builds every kind in both builds and runs six gestures on each. Whether the movement looks alive is a judgment for eyes: frame-by-frame clips were made of a walker, a stander, six reactions and a speaker, before and after. The recorder holds the page's animation frames and releases one for each picture with a clock that moves a twentieth of a second, so a clip plays at the game's true speed on any machine. A first recorder that only waited for a frame and then took a picture let several game steps pass per picture; a 2.6 second gesture came out a third of a second long.

### A drawn figure, not a turned one

The steward found the people blocky and pointed to poster drawing of about 1900 and to a living illustrator in that line: long S-curves, cloth and hair in folds and locks, a contour that swells and thins, flat colour modelled softly. The figure was reworked in that manner. No work was copied.

| What | Before | Now |
| --- | --- | --- |
| Light and shade | the kit's two flat tones with a hard edge | one soft turn from light to shade, a little darker where the form turns from the eye (`pplTone`; the same shadow colours as the rest of the town) |
| Contour | the kit's line: one width, with small random nicks | the people's own (`PPL_CONTOUR`): heavier under a form and on the side away from the light, finer in the light, swelling and thinning slowly along a limb, finest at the hands and the face |
| Inner lines | none | drawn in the colour pass (`pplInk`): strands in the hair, a line in each fold of a skirt, a few strokes up from a shirt's hem, trouser creases, gathers above a belt. They fade out between 140 and 260 units from the camera |
| Skirts | a cone | cloth in seven folds that deepen to the hem; the hem rises and falls with them (`F.drape`; since then the folds are made in the shader, see "Cloth that moves" below) |
| Shirts worn out | a turned post with a ruled hem | smooth over the chest, a few soft folds below, an uneven hem (`neoTop`); far off it is the plain form again |
| Hair | a cap and blobs | a cap grown from a hairline (`F.shell`) with locks that taper to a point (`F.lock`): curls on the cheek for a bob, a tail in an S, long hair in three locks behind and one forward over the shoulder; hanging hair moves in the air |
| Hats of 1927 | a cylinder and a disc | a bell cloche with an uneven brim; a felt hat with a curled brim and a pinched crown |
| Shoulders, limbs | square shoulders, straight pipes | sleeve heads that slope into the arm; a thigh fullest below the hip; an upper arm with its muscle; a woman's chest under her top (not in 1927, when a frock was cut flat) |
| Shoulders since December 2026 | one breadth, held level | they slope, some more than others, and few men are as broad as a tailor draws them |
| Standing | upright, arms straight down | the back is a long S from the side; the weight is well onto one leg with the hip out and the shoulders tipped against it; the elbows are eased and never both alike |

The inner lines need to know what kind of line a surface carries. There was no vertex attribute left for it (WebGL allows 16), so the kind rides in the colour slot as sixteenths: slot 8 with line 1 is stored as 8.0625. Kinds: 1 hair on a head, 2 hair that hangs, 3 skirt folds, 4 and 5 trouser creases (his and hers), 6 gathers above a belt, 7 a shirt's hem, 8 cloth on an arm, 9 cloth on a leg that has no crease (the last two wrinkle at the joint). The skirt's folds and the lines in them come from one formula. It is now written in the vertex shader ("the cloth") and in `pplInk`, with a note of it at `F.drape`; change them together or the lines leave the folds.

Things that went wrong on the way and are now rules:

- A shirt worn out is an oval in plan and the legs under it are two round tubes side by side, so the tubes touch the cloth at the front corners long before they touch it at the side. Shorts are drawn in at the top and a T-shirt hangs a little deeper at the hem than at the chest.
- The top of a thigh is inside the pelvis. It turns with the hips and takes no part in the leg's swing, or it comes through the cloth on a stride or a shifted stance.
- A line whose position is found with `fract` must take its width from the unwrapped number, or a dash appears at every wrap.
- Darkening toward the edge of a form must use the plain facing, not its absolute value, or coarse facets just past the edge come out as dark specks.

Cost at the most crowded stretch of the boardwalk, the version before this against this one, on the test machine (software drawing):

| Year | Triangles a frame, before | After | Frame time, before | After |
| --- | ---: | ---: | ---: | ---: |
| 1927 | 1.89 million | 2.01 million | 497 and 523 ms | 549 and 550 ms |
| today | 2.12 million | 2.23 million | 507 and 524 ms | 558 ms |

One person, at full quality: the woman of 1927 went from 2,743 triangles to 2,953 in the ordinary build and from 9,284 to 9,812 in the fine one; the man from 2,279 to 2,562 and from 7,468 to 8,226. Folds, locks and curved limbs were first built with about a fifth more triangles; a trim of what cannot be seen (fewer points round cloth and hats, plain shirts far off) took half of that back. The first of the two "after" times for 1927 was taken before the trim, the second after; for today only the time after the trim is given (before it: 618 ms). The machine's own run-to-run difference is about 5 per cent. A telephone's graphics chip was not measured.

### Cloth that moves, without a simulator

The steward showed a research paper on simulated clothing as an example of what looks good, and asked for the game's own rendition that does not load the game. Nothing of the paper is used here: no code, no data, no trained model. A simulator remembers where every point of the cloth was a moment ago. The crowd is drawn with no memory at all (a person is a handful of numbers and the clock), so the cloth is worked out afresh each frame from what pushes it: the legs, the wind and the joints.

| What | How |
| --- | --- |
| The wind | one sea breeze for the whole town (`uWind`), from the ocean toward the land and slanting along the boards, with gusts that travel across the crowd (`pplGust`) so that neighbours are not blown in step. Its strength is 0.62 in summer and 1.0 in late October 1929. A walker also feels the air of their own walking |
| A skirt | built smooth (`F.drape`) and folded in the vertex shader ("the cloth"). The folds begin at different heights round the waist and are not all of one depth. To windward the cloth cannot stand out: in a breeze it falls plumb from the hips, in a wind it is laid on the thighs and the light finds the two legs under it. To leeward it fills, lifts and flutters at the hem. All of it leans downwind |
| A skirt on a stride | the thigh in front pushes the front of it out and the thigh behind pushes the back. The cloth follows a leg that goes away from it a little late, later toward the hem; a leg that comes at it moves it at once |
| A skirt in a lap | lies over the thighs and is drawn smooth there |
| A hem | keeps its uneven edge when the cloth above it is drawn flat. What closes a skirt or a shirt underneath has its own points, so the light does not turn under at the hem |
| Shirt tails, hanging hair | carried downwind, most at the free end, with a quick flutter on the side away from the wind |
| Wrinkles | no triangles: a height worked out in the colour pass (`pplWrinkle`) turns the light (`pplBump`). Rings inside a bent elbow and behind a knee deepen as the joint bends; a trouser breaks on the shoe; a lap and a pulled shirt crease across. The two or three deepest get a drawn line (`pplInk`). They fade out between 110 and 210 units from the camera |
| A knee | a ball at the joint on the figures of 1927 and 1929, near to, so a seated leg has no hole at the kneecap |

How far a joint is bent, or how slack a skirt hangs, goes from the vertex shader to the colour pass in the spare half of a varying that was there already (`vGd.y`).

Rules from this round:

- Cloth drawn toward the legs more and more down to the hem makes a bubble, not a pressed skirt. It is held to what it hangs from (the hips), and to the thighs only in a strong wind.
- A delay that lets cloth trail a leg must apply only to a leg going away from it. Applied both ways, the leg coming forward walks through the cloth.
- The earlier rounds photographed people standing and walking, never sitting. A thigh through a lap and a hole at a bent knee were in the live version too, and were found by seating the same people.

Cost at the most crowded stretch of the boardwalk, the live version against this one, on the test machine (software drawing), run in turn twice each:

| Year | Triangles a frame, before | After | Frame time, before | After |
| --- | ---: | ---: | ---: | ---: |
| 1927 | 2,007,526 | 2,022,158 | 561 and 586 ms | 567 and 626 ms |
| today | 2,233,100 | 2,233,216 | 598 and 587 ms | 579 and 582 ms |

The machine's own run-to-run difference is about 5 per cent, and the 626 is within what it does; no slowing can be told apart from that. The frame times were taken while every figure of 1927 still had a knee ball (2,049,142 triangles); they are now only on the near figures. The wrinkles cost a few sines for each pixel of a person, which this machine's software drawing does not weigh as a graphics chip would. A telephone's graphics chip was not measured.

### Recording banks

| Bank | First voice | Second voice | First share | Speed | Enneagram types |
| --- | --- | --- | ---: | ---: | --- |
| pier0 | am_liam | bm_george | 78% | 1.01 | 1, 6, 8 |
| pier1 | af_kore | af_aoede | 80% | 1.02 | 1, 6, 8 |
| pier2 | bm_daniel | am_echo | 72% | 0.97 | 4, 5, 9 |
| pier3 | bf_emma | af_sarah | 72% | 0.98 | 4, 5, 9 |
| pier4 | am_fenrir | am_puck | 56% | 1.055 | 2, 3, 7 |
| pier5 | af_nova | af_jessica | 62% | 1.025 | 2, 3, 7 |

Each blend covers shared material and its own personality groups. Roughly one quarter of locals retain an original bank. Unrecorded lines remain text to keep the speaker consistent. The game fetches packs on demand.

The talk people have among themselves (`g_scene_lines.js`) is recorded in the same six banks: each line in the bank of the natures that say it, a man's take and a woman's. `pack-scenes.py jobs` lists the takes the table does not hold yet; `make-voices.py --kbps 40 --trim` records them (40 kbps, with the silence trimmed from both ends, about 10 kB a take); `pack-scenes.py pack` adds them to `cast-v2.json` in packs of about 270 kB. That is 1,902 takes in 78 packs, 19 MB in the repository. The game asks the server for the bytes of one line at a time, so a minute of listening costs a few hundred kilobytes. Everyone in company is given one of the six pier voices, because the two original local banks do not hold these lines.

In `g_casting.js`, each temperament sets eight limits in drive order. Reaction intensity moves relevant drives toward targets within those limits. Repeating the same gesture within 90 seconds has 22% of its normal selection weight. Existing eligibility checks still apply. The scene uses a shared instanced attribute for physique, face proportions, clothing and accessories. Nearby speaking 1927 and 1929 pedestrians in standard men's and women's outfits get a temporary illustrated portrait within 155 world units, excluding the construction site. The mouth opens with the loudness of the line and takes its width from the words. A portrait disappears on interruption, mute or completion.

Run `node tools/atlantic-city/check-casting.mjs` for deterministic identity, outfit coverage, repeat behavior, expression and audio reference checks. The repeat comparison uses the same random draw with the previous gesture remembered and forgotten.

## NPC attention

The game indexes the complete paths of townspeople once per era. The index includes room for gestures, chases, chair passengers and swimming. Use `attention.around(x,z)` for local searches up to 320 units. Check current positions with `pplPos` after lookup. The index retains placement order, including ties. Rebuild it if paths or the population change.

For ambient remarks the game prefers a nearby person whose head projects into the view now and after 0.85 seconds of estimated movement. It uses speed, heading and bank, with a small penalty for the previous speaker. Story dialogue and reactions keep their own priorities. Chatter waits for speech already in progress. The speaking adult gets a small nod driven by the audio clock. A shared shader uniform selects the instance in both the fill and outline passes.

The learning experiment estimates how much heading changes after a bank, with older observations discounted. It makes a second choice during flight using the same candidates, previous speaker and random draw. Only the fixed prediction selects dialogue. After roughly one second the game checks both choices against the actual camera and listener position. This estimates whether a speaker stayed in frame and close by. It cannot establish building occlusion, recording availability or player interest.

Inspect `srWorld.attention` in the browser console. Counters stay in memory and reset on world rebuild. No play history is sent anywhere.

| Field | Meaning |
| --- | --- |
| population, queries, candidates | Number of people, neighborhood lookups and total bucket sizes returned |
| learned, turnGain | Completed bank observations and the estimated heading change per unit of bank |
| compared, different | Completed comparisons and how often the two choices differed |
| fixedWins, learnedWins | Cases where only that choice was in the inner frame and within 230 units |

## Replay check

Run `node tools/atlantic-city/check-attention.mjs` from the repository root. It uses the game’s placement, position and camera functions with synthetic paths, a flat camera collision surface and no furniture-dependent extras. It covers four eras, two population settings, portrait and landscape views, and seven movement patterns. It checks that shadow evaluation cannot change the live choice. It scores proximity under 230 units plus projection inside the full viewport at selection, one second and 1.25 seconds. The live comparison uses a slightly tighter frame at a single follow-up.

Across 39,657 sampled views, the original rule met both criteria 10,890 times, the fixed turn forecast 21,712 times and the learned forecast 21,706 times. The learned version did better during rapid weaving and worse during wandering. Keep the fixed rule in control until there is a clear benefit on fresh routes. Samples within a flight are related. The counts measure candidate placement, not actual dialogue delivery or listening quality.

The index returned 11,899,033 candidate records across 120,960 searches, against 267,336,720 records for a full scan. All final neighborhoods matched in order. These are search counts. Frame rate and GPU performance need separate measurements on target hardware.
