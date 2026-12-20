# Atlantic City speech

Serve the repository root over HTTP or HTTPS and open `atlantic-city.html`. Click Fly, stay near a talking adult and wait for Sal. The **All voices** button cycles through cast only, off and all. The separate sound switch mutes the whole mix. The console expression `srWorld.voices` shows the current speaker, mode, manifest status and count of started takes.

Speech uses the game’s existing Web Audio context. The game requests a text index after the cover and loads small packs as needed. Each entry in `ac-voices/cast-v2.json` maps an exact speaker and displayed line to a pack stem, byte offset and byte length. A pack concatenates independent 24 kHz mono MP3s. The last eight hexadecimal characters of its stem are the beginning of its SHA-256 digest. Keep old offsets unchanged when appending, rename the pack using its new digest and update all references in the index.

The seven named voices use Kokoro-82M v1.0 neural speech generated offline through kokoro-onnx. Augie uses am_puck, the Don am_michael, Scuff am_fenrir, Nicky am_eric, Sal am_onyx, the pawnbroker af_bella and Finch am_echo. The original local banks use am_michael and af_heart. Model and voice assets came from https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. Only the rendered takes ship.

The text still works for children, player birds, unrecorded lines, distant speakers, unavailable audio or late downloads. No microphone or external synthesis service is used. The 1927 boardwalk has the most coverage. Age, build, face length, personality and eight drives shape the recorded line at playback. The Voice Lab profile controls pitch, pace, EQ, gain and a phrase-length pitch contour. A waveform similarity search adjusts timing in short slices and checks for cancellation when it resumes. The Don's jaw and head and the heads of Nicky and Sal follow the active recording on the audio clock. They keep their scripted movement when there is no audio.

Story conversations reserve the voice channel. Other cast members take precedence over local adults. A direct reaction can replace pending chatter, while an adult already speaking finishes before another adult starts. Reactions to inventions carry the feelings used to select the action. Other gestures such as scolding or fleeing add a small emphasis to the associated drive for that line only. The scheduler uses fixed priorities and never changes the NPC's decisions or persistent traits.

After changes, run `node tools/atlantic-city/check-all.mjs` from the root. It rebuilds the page, runs every check and ends in one line that begins PASS or FAIL. Check a rooftop conversation, skip or walk away, toggle sound, open the cover and switch eras. Stale dialogue should stop, and the band should come back up.

## Calibration

The recordings and the playback chain were measured, then the chain was changed where the numbers showed a fault. `node tools/atlantic-city/measure-voices.mjs [count] [out.json]` repeats the measurement on real takes (it needs ffmpeg) and `node tools/atlantic-city/check-voices.mjs --rules` lists the 28 rules the chain is held to.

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

## Boardwalk casting

Open `boardwalk-casting.html` to audition the same line across presets. Uncheck **Keep this line for comparison** for a different line per reaction. The editor changes the audition only. The game assigns stable identities using the same voice profiles and portrait parts. The 24 presets are three readings per source. Six extra banks contribute 1,676 takes. The audio was generated offline using Kokoro ONNX v1.0 int8, the [v1.0 voice styles](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) and a weighted average of the two style vectors at the phoneme count for each line.

### Character studies

Start with Mabel or use `boardwalk-casting.html?actor=harold`. Select **Gesture** to see the hands or **Full** for the entire outfit. Drag horizontally to turn, or use **Turn** and **Front**. **Drawing** uses the illustrated portrait and is the fallback when WebGL is unavailable. Character changes stay in this audition. The 3D view reuses its renderer, pauses between readings, and keeps the same geometry across voice and emotion changes.

The original Three.js WebGL figures in `g_player.js` share anatomical landmarks, shaped cross sections and 14 rigid parts. A shader adjusts the lips, eyelids, gaze, brows and finger curl. The jaw follows the loudness of the line and the lips follow its words: round for oo and oh, spread for ee and ay (see Calibration below). The eyes glance, settle and blink by themselves. The models use no external body meshes, anatomy solver or physics simulation. Some intersections are possible at extreme poses and body sizes.

In 1927 and 1929, `g_focus.js` uses the neighborhood index and screen projection to select at most one nearby standing or walking adult in a standard outfit. The active speaker takes priority. Buildings can obscure the selected pedestrian. The instance keeps the body, clothing, silhouette, hair, accessories and shadow throughout. Lens avoidance shifts people aside at their original scale. The detailed face uses the same position, stride, reaction and head transforms as the crowd. See `srWorld.closeup` for the ID, gesture, part and triangle counts.

[Mote](https://github.com/3merillon/mote) inspired the gradual change in detail. Complementary pixel masks fade the face in over 145 ms and out over 95 ms while keeping depth writes. [Bob](https://github.com/Bndrwe/bob) inspired the numeric checks alongside visible renders, and later the form of the checks: each rule one plain sentence, one command, one PASS or FAIL line. [Humanoit](https://github.com/azakhary/humanoit) inspired the living eyes (glances that leave and return, small jumps while looking, blinks that sometimes come in pairs or only half close), the three-part mouth (open, wide, round) and the habit of testing animation by counting over simulated minutes. None of the three is a runtime dependency and no code was taken from them.

![Each row shows one pedestrian at crowd detail, in focus, and reacting](boardwalk-poses.png)

Run `node tools/atlantic-city/check-figure.mjs` after rebuilding. It checks figure construction, six gestures, speaker handoff, visibility, era and interior filters, and disposal. To reproduce the sheet on an EGL host with Node, Python 3 and ModernGL installed, run from the repository root.

```sh
node tools/atlantic-city/render-boardwalk.mjs poses.png -20
node tools/atlantic-city/render-boardwalk.mjs faces.png 24 face --touch
```

Use degrees to orbit, `face` for a tight crop, and `--touch` for the mobile crowd mesh. The audit reuses the Character X-ray sheet writer, actual meshes and animation shaders. It renders with a fixed scale and neutral body lighting without game outlines. For each pose it compares the focused and ordinary frames below world height 33.6 and checks that every pixel at half coverage comes from one of the two frames. It tests two example adults at unit scale. Measure frame timing separately on the target device while approaching the crowd, turning and switching speakers.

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

In `g_casting.js`, each temperament sets eight limits in drive order. Reaction intensity moves relevant drives toward targets within those limits. Repeating the same gesture within 90 seconds has 22% of its normal selection weight. Existing eligibility checks still apply. The scene uses a shared instanced attribute for physique, face proportions, clothing and accessories. Nearby speaking 1927 and 1929 pedestrians in standard men's and women's outfits get a temporary illustrated portrait within 155 world units, excluding the construction site. The mouth opens with the loudness of the line and takes its width from the words. A portrait disappears on interruption, mute or completion.

Run `node tools/atlantic-city/check-casting.mjs` for deterministic identity, outfit coverage, repeat behavior, expression and audio reference checks. The repeat comparison uses the same random draw with the previous gesture remembered and forgotten.

## Synapse and NPC attention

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
