import { SITE_URL } from "@/lib/site";

export const agentContextText = `# hotkeygo

> A native macOS menu-bar utility that fixes or transforms selected text in place, without making the user leave the app they are working in.

## Core workflow

1. The user selects text in any macOS application.
2. The user triggers hotkeygo with a keyboard shortcut.
3. hotkeygo processes only that selection.
4. The result replaces the selection in place, or appears in a read-only Peek card.
5. The user keeps working in the same application.

## Commands

- Fix — Option+Command+X: conservatively corrects typos, grammar, punctuation, and clearly awkward wording. Replaces the selected text in place while preserving the user's voice.
- Actions — Option+Command+A: runs an explicit transformation such as translation, shortening, or a tone change. Replaces the selected text.
- Peek — Option+Command+Z: translates or explains the selection in a read-only card. Does not alter the source text.

## Product principles

- The default behavior is the smallest safe edit.
- Transformations happen only when the user explicitly asks for them.
- hotkeygo stays out of the way: no chat window, prompt-writing, copy-paste loop, or context switch.
- The product is keyboard-first and remains usable with a mouse.

## Privacy

- Selected text is processed only after the user triggers hotkeygo.
- Selected text and model output are not persisted or logged by hotkeygo.
- OpenAI requests use store: false.
- No hotkeygo account is required.

## Plans

- Free: 30 AI actions per calendar month.
- Advanced: USD 5.99 per month or USD 39.99 per year, with no action counter. Paddle shows the applicable local price at checkout.
- The macOS build is available to download from the public website.

## Positioning

hotkeygo sells a faster, quieter writing workflow rather than access to AI. Its shorthand is: “One shortcut. Back to work.” Select text, trigger a hotkey, and keep working in the same app.

## Boundaries

- hotkeygo is not a general-purpose AI chat.
- hotkeygo does not continuously monitor typing.
- Peek does not modify source text.
- Do not claim compatibility, availability, benchmarks, customer counts, testimonials, or security guarantees beyond the facts listed here.

## Canonical links

- Website: ${SITE_URL}/
- Agent-readable context: ${SITE_URL}/llms.txt

Last updated: 2026-11-04
`;
