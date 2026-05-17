# LawSimple AI — Landing page v2 redesign plan

## Why we're redoing it

The v1 page reads as AI-generated. The dead giveaways:

| Tell | Where in v1 |
| --- | --- |
| Purple/emerald → teal gradient hero text | `Hero.tsx` — "in your own language." gradient |
| Three-card grid repeated section after section | `Problem.tsx`, `Features.tsx`, `UseCases.tsx`, `Security.tsx` |
| Inter for everything, same weight pyramid (16 → 24 → 32 px) | `tailwind.config.ts`, `globals.css` |
| Trust-bar with made-up counters ("12,400+ notices simplified") | `TrustBar.tsx` |
| "Most popular" pricing badge over the middle tier | `Pricing.tsx` |
| Endless centered headlines and 2-button CTAs | every section |
| Marquee of language scripts that says nothing | `Languages.tsx` |
| Mockup card that is clearly a mock, not the product | `Hero.tsx` |

These patterns appear because they're the statistical average of every SaaS landing page in any model's training set. They're safe and forgettable. We want the opposite.

## Design principles for v2

1. **One color, one accent.** Cream paper (`#f4ecd8`), ink (`#1a1410`), single vermillion accent (`#b04025`) for emphasis and the seal-like Devanagari highlights. No gradient text. No gradient buttons.
2. **A real typographic voice.** Fraunces (expressive serif) for display, Inter for body, Noto Serif Devanagari for Hindi. Headings get dramatic size jumps (not the 16 → 24 → 32 ladder).
3. **Magazine layout, not SaaS template.** Asymmetric, left-aligned by default. Generous margins. Sections don't all look the same — some are wide editorial spreads, some are dense single columns.
4. **Specific, gritty copy.** Real notice numbers (GST DRC-01 §73, NI Act §138), real cities, real ₹ amounts. Replace "Built for X who Y" with first-person stories.
5. **Cut sections from 13 → 7.** Every section earns its place.
6. **No fake counters, no badges, no emoji icons.** If a number is real we use it; if it isn't, we leave it out.
7. **Show, don't list.** Replace the "10 features" grid with one section that proves the product works on a real notice. Replace the language marquee with the same sentence rendered in 12 scripts.

## Section map (v1 → v2)

| v1 | v2 | Note |
| --- | --- | --- |
| Hero (gradient + mockup) | **Hero** (editorial headline; scanned-paper notice with hand-marked marginalia) | Bigger type, no mockup card |
| TrustBar (fake counters) | _removed_ | We don't have real numbers yet |
| Problem (3-card grid) | _folded into hero subhead and stories_ | |
| HowItWorks (4-step) | **Notice → Reply** (single asymmetric flow demo) | Shows actual transformation, not an abstract 4-step recipe |
| Features (10-card mosaic) | **What we cover** (dense two-column list, no icons) | One section, not ten cards |
| Languages (marquee) | **Same sentence, 12 ways** (single sentence rendered in 12 scripts) | Proves the polyglot claim |
| UseCases (4 personas) | **Stories** (3 magazine-style vignettes) | First-name people, real notice types, real ₹ saved |
| Pricing (3 cards + Most popular badge) | **Pricing** (calm 3-row table) | No badges, no shadows |
| Testimonials (4 quote cards) | _merged into Stories_ | |
| Security (4-card grid) | _moved to a single footnote line under Pricing_ | India residency + DPDP only |
| FAQ (chevron accordion) | **FAQ** (open by default, typographic, no chevrons) | |
| CTA (gradient block + form) | **Sign up** (paper-back-of-the-envelope form) | "Tell us where to text you" instead of "Get started free" |
| Footer (4-column corporate) | **Footer** (one-row, opinionated) | |

## What stays the same

- The waitlist form's exact validation behavior (so the existing tests still pass)
- Anchor ids: `#how-it-works` (→ replaced by `#flow`), `#pricing`, `#faq`, `#waitlist` (keep `#pricing`, `#faq`, `#waitlist`; rename HowItWorks anchor to `#flow`)
- The Next.js + TS + Tailwind stack
- Backend API expectations (`POST /v1/waitlist`)

## Out of scope for v2

- New illustrations (we'll use plain SVGs + real typography, not AI illustrations)
- Animations beyond a tiny fade for the hero
- Mobile-perfect — we'll keep it responsive but optimize for desktop first since this is a small-business audience that mostly opens links on WhatsApp/mobile but the desktop view is what the user is judging
