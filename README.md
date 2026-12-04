# Game9K-Portal
Game9K.com: curated educational game portal (Next.js 15 App Router + next-intl).

## Run
npm install && npm run dev   # http://localhost:3000 (redirects to /vi)

## Structure
- `messages/*.json` — translations (vi, en, fr, ja, zh, ko, ru). Add a locale: new JSON + add to `src/i18n/routing.ts`.
- `src/data/games.ts` — game catalog (replace with Supabase later).
- `src/app/[locale]/` — home and `games/[slug]` pages (statically generated for all locales).
- `index.html` — previous single-file prototype (still served by the GitHub Pages workflow).

## Roadmap
Loyalty (streak/XP/league), Launchpad, Supabase auth, Capacitor wrapper for iOS/Android.

## Static portal game catalog

The GitHub Pages prototype in `index.html` uses the imported catalog in
`games/catalog.js` and screenshots in `games/thumbs/`. Run a static server from
the repository root (for example `python3 -m http.server 8000`) to preview it.
Run `node --test tests/catalog.test.cjs` to check the imported entries and their
thumbnails. See `games/README.md` for provenance, the upstream license caveat,
the one source correction, and sandbox limitations. This static portal is
separate from the Next.js app described above; its catalog does not automatically
change the Next.js pages.
