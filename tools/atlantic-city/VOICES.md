# Atlantic City speech

Serve the repository root over HTTP or HTTPS and open `atlantic-city.html`. Click Fly, stay near a talking adult and wait for Sal. The **All voices** button cycles through cast only, off and all. The separate sound switch mutes the whole mix. The console expression `srWorld.voices` shows the current speaker, mode, manifest status and count of started takes.

Speech uses the game’s existing Web Audio context. The game requests a text index after the cover and loads small packs as needed. Each entry in `ac-voices/cast-v1.json` maps an exact speaker and displayed line to a pack stem, byte offset and byte length. A pack concatenates independent 24 kHz mono MP3s. The last eight hexadecimal characters of its stem are the beginning of its SHA-256 digest. Keep old offsets unchanged when appending, rename the pack using its new digest and update all references in the index.

The seven named voices use Kokoro-82M v1.0 neural speech generated offline through kokoro-onnx. Augie uses am_puck, the Don am_michael, Scuff am_fenrir, Nicky am_eric, Sal am_onyx, the pawnbroker af_bella and Finch am_echo. Boardwalk adults use am_michael and af_heart with small variations tied to each person. Model and voice assets came from https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. Only the rendered takes ship.

The text still works for children, player birds, unrecorded lines, distant speakers, unavailable audio or late downloads. No microphone or external synthesis service is used. The 1927 boardwalk has the most coverage. Age, build, face length, personality and eight drives shape the recorded line at playback. The Voice Lab profile controls pitch, pace, EQ, gain and a phrase-length pitch contour. A waveform similarity search adjusts timing in short slices and checks for cancellation when it resumes. The Don's jaw and head and the heads of Nicky and Sal follow the active recording on the audio clock. They keep their scripted movement when there is no audio.

Story conversations reserve the voice channel. Other cast members take precedence over local adults. A direct reaction can replace pending chatter, while an adult already speaking finishes before another adult starts. Reactions to inventions carry the feelings used to select the action. Other gestures such as scolding or fleeing add a small emphasis to the associated drive for that line only. The scheduler uses fixed priorities and never changes the NPC's decisions or persistent traits.

After changes, run `python3 tools/atlantic-city/build.py index.html` and `node tools/atlantic-city/check-voices.mjs` from the root. Check a rooftop conversation, skip or walk away, toggle sound, open the cover and switch eras. Stale dialogue should stop, and the band should come back up.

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
