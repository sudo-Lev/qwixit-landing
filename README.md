# hotkeygo-landing

Marketing site for [hotkeygo](https://qwixit.app) — Next.js 15 (App Router), Tailwind v4, Motion, next-intl. Deployed on Vercel.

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
