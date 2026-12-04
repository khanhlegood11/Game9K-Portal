# Game9K-Portal
Game9K.com: curated educational game portal (Next.js 15 App Router + next-intl).

## Run
npm install && npm run dev   # http://localhost:3000 (redirects to /vi)

## Structure
- `messages/*.json` — translations (vi, en, fr, ja, zh, ko, ru). Add a locale: new JSON + add to `src/i18n/routing.ts`.
- `src/data/games.ts` — shared game catalog helpers (data in `public/games/catalog.json`).
- `src/app/[locale]/` — home and `games/[slug]` pages (statically generated for all locales).
- `index.html` — previous single-file prototype (still served by the GitHub Pages workflow).

## Roadmap
Loyalty (streak/XP/league), Launchpad, Supabase auth, Capacitor wrapper for iOS/Android.

## OpenGame showcase

Both the GitHub Pages prototype (`index.html`) and the Next.js app use the
27-game catalog in `public/games/`: the 25 OpenGame website showcase games plus
Fruit Gym and Slacking Evolution. Run a static server from the repository root
(for example `python3 -m http.server 8000`) for the Pages version, or use
`npm run dev` for Next.js. Run `node --test tests/catalog.test.cjs` to verify the
catalog and covers.

All 27 game entry points are bundled; some load artwork from OpenGame and
require internet. See `public/games/README.md` for source,
license, asset, sandbox and availability details. The remaining 351 downloadable
bundles in the source repository are not included.
