# MEND

Daily "musical surgery" web game: a 4-bar Tone.js groove arrives with 4 sabotaged layers (melody, chords, bass,
cadence) and the player repairs each by ear. Vite + TypeScript + Tone.js, zero backend. Live at
https://itailiors.github.io/mend/ (repo `itailiors/mend`); every push to `main` runs the check and deploys.
Read `docs/HANDOFF.md` and `docs/STATUS.md` for current state.

## Commands

- `npm run dev`: dev server.
- `npm run check`: typecheck + Vitest + production build.

## Conventions

- `design/` (preview, tokens, ux/motion specs) is the visual source of truth.
- Puzzle pipeline: `src/core/composer.ts` -> `puzzle.ts` (sabotage) -> `validator.ts` (unique answer). A change to any
  of them must keep the unique-answer validator passing across the daily seeds.
- State machine, share and storage live in `src/game/`; Tone.js in `src/audio/engine.ts`.
- `og:image` must stay absolute (set from `SITE_URL` in CI).

## Definition of done

- `npm run check` passes. Report the test count.
- UI change: look at it in the browser at 390x844.
