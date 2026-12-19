# Atlantic City speech

Serve the repository root over HTTP or HTTPS and open `atlantic-city.html`. Click Fly, stay near a talking adult and wait for Sal. The **All voices** button cycles through cast only, off and all. The separate sound switch mutes the whole mix. The console expression `srWorld.voices` shows the current speaker, mode, manifest status and count of started takes.

Speech uses the game’s existing Web Audio context. The game requests a text index after the cover and loads small packs as needed. Each entry in `ac-voices/cast-v2.json` maps an exact speaker and displayed line to a pack stem, byte offset and byte length. A pack concatenates independent 24 kHz mono MP3s. The last eight hexadecimal characters of its stem are the beginning of its SHA-256 digest. Keep old offsets unchanged when appending, rename the pack using its new digest and update all references in the index.

The seven named voices use Kokoro-82M v1.0 neural speech generated offline through kokoro-onnx. Augie uses am_puck, the Don am_michael, Scuff am_fenrir, Nicky am_eric, Sal am_onyx, the pawnbroker af_bella and Finch am_echo. The original local banks use am_michael and af_heart. Model and voice assets came from https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. Only the rendered takes ship.

The text still works for children, player birds, unrecorded lines, distant speakers, unavailable audio or late downloads. No microphone or external synthesis service is used. The 1927 boardwalk has the most coverage. Age, build, face length, personality and eight drives shape the recorded line at playback. The Voice Lab profile controls pitch, pace, EQ, gain and a phrase-length pitch contour. A waveform similarity search adjusts timing in short slices and checks for cancellation when it resumes. The Don's jaw and head and the heads of Nicky and Sal follow the active recording on the audio clock. They keep their scripted movement when there is no audio.

Story conversations reserve the voice channel. Other cast members take precedence over local adults. A direct reaction can replace pending chatter, while an adult already speaking finishes before another adult starts. Reactions to inventions carry the feelings used to select the action. Other gestures such as scolding or fleeing add a small emphasis to the associated drive for that line only. The scheduler uses fixed priorities and never changes the NPC's decisions or persistent traits.

After changes, run `python3 tools/atlantic-city/build.py index.html` and `node tools/atlantic-city/check-voices.mjs` from the root. Check a rooftop conversation, skip or walk away, toggle sound, open the cover and switch eras. Stale dialogue should stop, and the band should come back up.

## Boardwalk casting

Open `boardwalk-casting.html` to audition the same line across presets. Uncheck **Keep this line for comparison** for a different line per reaction. The editor changes the audition only. The game assigns stable identities using the same voice profiles and portrait parts. The 24 presets are three readings per source. Six extra banks contribute 1,676 takes. The audio was generated offline using Kokoro ONNX v1.0 int8, the [v1.0 voice styles](https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) and a weighted average of the two style vectors at the phoneme count for each line.

### Character studies

Start with Mabel or use `boardwalk-casting.html?actor=harold`. Select **Gesture** to see the hands or **Full** for the entire outfit. Drag horizontally to turn, or use **Turn** and **Front**. **Drawing** uses the illustrated portrait and is the fallback when WebGL is unavailable. Character changes stay in this audition. The 3D view reuses its renderer, pauses between readings, and keeps the same geometry across voice and emotion changes.

The original Three.js WebGL figures in `g_player.js` share anatomical landmarks, shaped cross sections and 14 rigid parts. A shader adjusts the lips, eyelids, gaze, brows and finger curl. The jaw follows the audio envelope. Speech has no phoneme timing. The models use no external body meshes, anatomy solver or physics simulation. Some intersections are possible at extreme poses and body sizes.

In 1927 and 1929, `g_focus.js` uses the neighborhood index and screen projection to select at most one nearby standing or walking adult in a standard outfit. The active speaker takes priority. Buildings can obscure the selected pedestrian. The instance keeps the body, clothing, silhouette, hair, accessories and shadow throughout. Lens avoidance shifts people aside at their original scale. The detailed face uses the same position, stride, reaction and head transforms as the crowd. See `srWorld.closeup` for the ID, gesture, part and triangle counts.

[Mote](https://github.com/3merillon/mote) inspired the gradual change in detail. Complementary pixel masks fade the face in over 145 ms and out over 95 ms while keeping depth writes. [Bob](https://github.com/Bndrwe/bob) inspired the numeric checks alongside visible renders. Neither project is a runtime dependency.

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

In `g_casting.js`, each temperament sets eight limits in drive order. Reaction intensity moves relevant drives toward targets within those limits. Repeating the same gesture within 90 seconds has 22% of its normal selection weight. Existing eligibility checks still apply. The scene uses a shared instanced attribute for physique, face proportions, clothing and accessories. Nearby speaking 1927 and 1929 pedestrians in standard men's and women's outfits get a temporary illustrated portrait within 155 world units, excluding the construction site. The mouth follows speech energy. A portrait disappears on interruption, mute or completion.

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
