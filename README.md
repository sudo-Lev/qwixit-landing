# hotkeygo-landing

Marketing site for [hotkeygo](https://www.hotkeygo.app) — Next.js 15 (App Router), Tailwind v4, Motion, next-intl. Deployed on Vercel.

```sh
pnpm install
pnpm dev        # http://localhost:3000 → redirects to /en, /uk or /pl
pnpm build && pnpm start
pnpm lint && pnpm typecheck
```

- Copy: `messages/{en,uk,pl}.json`. Every change to `en.json` goes into `uk.json` and `pl.json` too.
- Design tokens & keyframes: `app/globals.css`.
- Page: `components/LandingPage.tsx`; the hero mock is `HeroWindow`, the chat-vs-hotkeygo race is `SpeedRace`.
- The product mocks are fully static: no API routes, no network calls, no env vars.
- OG image fonts live in `assets/fonts/` (read at build time).

The download and version labels are generated from the highest stable build in `public/updates/appcast.xml`. Publish a new Sparkle release by committing its generated appcast and signed, notarized branded DMG in `public/updates/` together; Vercel rebuilds the site with the new download automatically. Older ZIP releases remain supported in the feed, but the newest release must use a DMG. The build fails if the latest archive is missing, its size or Sparkle signature disagrees with the appcast, or the feed uses an unsupported format. When the Sparkle signing key rotates, update the public key in `lib/release.ts` together with the app. Run `node --experimental-strip-types --test tests/release.test.mjs` to check the release selection.
