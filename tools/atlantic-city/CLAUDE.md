# Working rules for Claude sessions on the Atlantic City game

Read this first, then `NOTES.md` (what was done, learned and open, newest first). Before you finish
a session that worked on the game, add an entry to `NOTES.md`.

## Who decides

The steward is the repository's owner. He decides; Claude leads the work at his request. He is a
fine-art oil painter, not a programmer: explain in plain words, and give him pictures, films and
sounds to judge, not code.

## The game

- Live: https://barnickelus.github.io/Sperm-Racer/atlantic-city.html
- Two birds, Tony (a gull) and Vinny (a crow), over Atlantic City in summer 1927, late October
  1929, summer 1989 and today.
- Build: `python3 tools/atlantic-city/build.py`. Checks: `node tools/atlantic-city/check-all.mjs`.
- What comes from history and what is invented: `HISTORY.md`. Voices: `VOICES.md`. The research
  database: `research/` (start with `research/BUILDING.md`).

## Rules

- Every sign is the game's own; nothing names a real business. Real names in the research are
  evidence only. No real people's names; no famous film or song lines. The Traymore's name
  appears only in `HISTORY.md`.
- Music is original. Do not recreate existing games or artworks.
- Do not overload the game: prefer details that read at a flying bird's distance, and check the
  cost on a phone.
- The built page carries no test hooks (no `__acw`), keeps the OpenStreetMap credit (three
  times), and names none of the steward's other projects.
- The game is kept apart from the steward's other projects: do not use their code, run their
  checks or keep the game's notes in them (his decision, 2026-12-21).
- Do not change the repository's `index.html` (the racing game, which the build borrows from).
  If a tool changes `mcp/package-lock.json`, put it back.

## Branches and going live

- Work on the session's own working branch. No pull requests unless he asks.
- main is the live game. Push to main only when he says so, each time, and then: fetch main and
  check the work already contains it; check that main's `index.html` is unchanged; rebuild, run
  the checks and confirm a clean tree; push the commit to main; then check that the live page
  matches the build and that it loads and plays.
