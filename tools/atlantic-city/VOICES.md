# Atlantic City speech

Serve the repository root over HTTP or HTTPS and open `atlantic-city.html`. Click Fly, stay near a talking adult and wait for Sal. The **All voices** button cycles through cast only, off and all. The separate sound switch mutes the whole mix. The console expression `srWorld.voices` shows the current speaker, mode, manifest status and count of started takes.

Speech uses the game’s existing Web Audio context. The game requests a text index after the cover and loads small packs as needed. Each entry in `ac-voices/cast-v1.json` maps an exact speaker and displayed line to a pack stem, byte offset and byte length. A pack concatenates independent 24 kHz mono MP3s. The last eight hexadecimal characters of its stem are the beginning of its SHA-256 digest. Keep old offsets unchanged when appending, rename the pack using its new digest and update all references in the index.

The seven named voices use Kokoro-82M v1.0 neural speech generated offline through kokoro-onnx. Augie uses am_puck, the Don am_michael, Scuff am_fenrir, Nicky am_eric, Sal am_onyx, the pawnbroker af_bella and Finch am_echo. Boardwalk adults use am_michael and af_heart with small variations tied to each person. Model and voice assets came from https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX. Only the rendered takes ship.

The text still works for children, player birds, unrecorded lines, distant speakers, unavailable audio or late downloads. No microphone or external synthesis service is used. The 1927 boardwalk has the most coverage. A given take has fixed acting, with tone and pitch varied at playback.

After changes, run `python3 tools/atlantic-city/build.py index.html` and `node tools/atlantic-city/check-voices.mjs` from the root. Check a rooftop conversation, skip or walk away, toggle sound, open the cover and switch eras. Stale dialogue should stop, and the band should come back up.
