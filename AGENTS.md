# AGENTS.md

Marketing site for **hotkeygo**, a native macOS menu-bar utility that fixes or transforms selected text in place. Served at https://qwixit.app, deployed on Vercel. The macOS app, its Cloudflare Worker, and all subscription state live in the sibling repo `../hotkeygo`.

## Commands

```sh
pnpm install
pnpm dev                       # http://localhost:3000 → /en, /uk or /pl
pnpm lint && pnpm typecheck    # run both before calling a change done
pnpm build                     # when routing, metadata or OG images change
pnpm format                    # Prettier, printWidth 100, Tailwind class sorting
```

## Stack and layout

- Next.js 15 App Router, React 19, Tailwind v4, Motion, next-intl.
- `app/[locale]/`: localized pages (home, `for-agents`, `privacy`, `terms`, OG image).
- `app/checkout/`: the Paddle checkout. It is outside locale routing (`middleware.ts` matcher excludes it).
- `app/llms.txt`, `robots.ts`, `sitemap.ts`: machine-readable surfaces. Agent-facing product text is `lib/agent-context.ts`.
- `components/LandingPage.tsx` holds the page and its sections; `HeroWindow` (hero mock), `SpeedRace` (chat vs hotkeygo), `Coach` (the floating guide), `BillingToggle`, `ProductHud`.
- `lib/site.ts`: site URL, operator address, legal effective date. `lib/legal/`: privacy and terms text per locale.
- `app/globals.css`: design tokens, keyframes and component styles.

## Product and design sources

- `PRODUCT.md`: users, positioning, commands, constraints. Read before writing marketing copy.
- `DESIGN.md`: colors, type, surfaces. `.impeccable/` holds the impeccable skill's config.
- Product claims (shortcuts, limits, prices, privacy) must match the app in `../hotkeygo`. Don't invent features or numbers.

## Localization

- Locales: `en` (default), `uk` (shown as "UA"), `pl`. `localePrefix: "always"`.
- All UI copy is in `messages/{en,uk,pl}.json`. Never hard-code user-facing strings in components.
- Every key added or changed in `en.json` must be added or changed in `uk.json` and `pl.json` in the same change.
- Legal text lives in `lib/legal/{en,uk,pl}.ts`, not in `messages/`. Treat it as regulated copy: change only when asked.

## Billing

- `lib/checkout/paddle.ts` holds the **live** Paddle client token, the Advanced monthly and yearly price IDs, and the Worker success URL. Changing these affects real payments: ask first.
- The site never stores subscription state. To reset a test subscription, use `npm run reset:test-flow` in `../hotkeygo/cloudflare-worker` (staging only).

## Constraints

- The product mocks are fully static: no API routes, no network calls, no env vars. Keep it that way.
- Motion loads through `MotionProvider` (`LazyMotion`, strict): use `m.*`, not `motion.*`. Animations must respect `prefers-reduced-motion` (`useReducedMotion` or the CSS media query) and pause when offscreen.
- Mobile touch matters: no sticky hover states, tap targets ≥ 44 px (see the `mobile-native` skill).

## UI writing

Buttons are the verb and the thing ("Save changes", not "OK"), errors say what happened and how to fix it, no "Are you sure?", Sentence case, numerals, no "please" in controls. Follow the `ux-writing` skill. Privacy claims must not go beyond `lib/legal/` (AI providers may keep requests for abuse monitoring: say what *hotkeygo* stores). Check English copy with
`node .agents/skills/ux-writing/scripts/check-ux-writing.mjs app components messages`.

## Skills

Project skills live in `.agents/skills/` (pinned in `skills-lock.json`) and are symlinked into `.claude/skills/` for Claude Code: `mobile-native`, `ux-writing`. Add new ones with `npx skills@latest add <owner/repo> --skill <name>`.
