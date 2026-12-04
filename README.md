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
