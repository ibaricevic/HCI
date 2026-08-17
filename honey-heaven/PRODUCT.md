# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: everyday Croatian/EU customers who buy honey and bee products as a routine, repeat purchase — favors fast reordering, trust, and simplicity over spectacle.

Secondary, confirmed but not to be prioritized over the above when they conflict:
- Gift buyers choosing Gift Sets for someone else — favors presentation and the gift-wrapped story.
- Farm visitors/tourists who have been or want to go to the apiary — served primarily through Learn & Visit, not the storefront.

## Product Purpose

An online storefront and informational site for Honey Heaven, a fictional three-generation family apiary in Istria/Dalmatia, Croatia, selling raw honey, bee pollen, propolis, royal jelly, beeswax candles, and gift sets. Alongside the shop, the site tells the farm's story and lets visitors request farm tours, beekeeping workshops, and honey tastings. Success is a customer who can find the right product (including via the "Find Your Honey" quiz), buy it through a complete simulated checkout, or separately book a visit — all without friction.

This is a graded HCI university course project, not a live commercial operation. See Capabilities and Constraints below for what that durably means for future work.

## Positioning

Three generations of the same family still run every hive by hand — no outside labor, nothing automated or outsourced. A larger or newer producer could not truthfully make the same claim. This is the one differentiator every surface should reinforce (or at minimum never contradict); it's already threaded through Our Story, the blog, and the "why our honey" section.

## Operating Context

- Seasonal harvest cycle, documented as a four-step timeline on Our Story: Apiary (spring hive care) → Harvest (summer extraction) → Processing (late-summer cold extraction/straining) → Packaging (year-round, by hand).
- Hives are moved seasonally between acacia valleys (Slavonia), lavender fields (Hvar), and chestnut/fir forests (Gorski Kotar), following the bloom.
- Sells through its own online shop; site copy also references a local market stall.
- Hosts farm tours, beekeeping workshops, honey tastings, and a kids' activity day on-site near Poreč, Istria — bookable via a request form (Learn & Visit), not an instant/paid booking.

## Capabilities and Constraints

- Built on Next.js 16 (App Router), TypeScript, Tailwind CSS v4, and shadcn/ui (Radix) primitives — an existing, complete codebase, not greenfield.
- **No real backend, by design and permanently**: cart, checkout, order history, and login/signup are all simulated client-side via React Context + `localStorage`. There is no database, payment processor, or auth provider anywhere in the code.
- **Durable constraint**: as a graded course submission, the project must stay deployable to Vercel with zero environment variables/secrets. Future work must not silently introduce a requirement for a real backend, payment gateway, or API key — any such need must be flagged explicitly to the user, never added quietly.
- 13 products across three categories (Honey, Bee Products, Gift Sets), priced €6.50–€24.90. All copy is realistic and hand-written — no Lorem Ipsum, no invented reviews presented as real.
- Full route set already implemented: Home, Shop (+ product detail), Cart, Checkout, Order Confirmation, Our Story, Learn & Visit, Contact & Community, Blog (+ post detail), Login, Signup, Account, 404, and a global error boundary. See `README.md` for the complete route table.

## Brand Commitments

- Name: **Honey Heaven**. Tone: warm, authentic, trustworthy — explicitly not corporate, not generic e-commerce.
- Logo (real, provided assets, not placeholders): a circular bee badge — amber/gold hexagon body, black outlines, soft teal/mint wings, faint honeycomb pattern, black ring border, honey drop. `public/hh-logo.png` (solid background) and `public/hh-logo-tt.png` (transparent, used in the dark navbar).
- Confirmed color system (`app/globals.css`): honey/amber (`#D9A441`, `#F2B705`, `#E8A33D`), deep brown text (`#4A3222`, `#6B4226`), cream background (`#FFF8EC`, `#FBF3E1`), soft teal accent from the logo's wings (`#A8D8D0`/`#6FAFA3`), and indigo (`#6C63FF`) reserved specifically for primary CTAs, tying the body back to the navbar's "Sign up" button.
- Typography: Unbounded (geometric display, headings/prices) + Manrope (sans, body) + JetBrains Mono (batch/tabular labels) — see `DESIGN.md`. Replaced the original Fraunces/Inter pairing in the "Comb System" redesign to avoid the cream-serif "artisan food" category default.
- The header's dark-navy bar contrasting the warm cream body is a deliberate, confirmed layout decision — not incumbent debt to "fix" toward a single palette.
- Visual identity follows `DESIGN.md`'s "Comb System": the honeycomb's hexagon is the site's structural corner language (icon tiles, avatars, the hero image cluster), applied alongside — not replacing — conventional rounded cards/inputs and full-pill buttons.
- Structural/UX inspiration was drawn from thirsty.com.sg (mega-nav, curated horizontal-scroll collections, badged product cards, a quiz-style finder, testimonial carousel, blog teaser, multi-column footer) — **layout and interaction patterns only**. Colors, logo, and copywriting are entirely original to Honey Heaven and must stay that way.

## Evidence on Hand

- **Real photography is in place** as of the "Comb System" redesign, sourced from `images_videos/` and copied into `public/images/`. Coverage: one real photo per product, the family at the hives (About/Our Story/quiz-adjacent use), blog covers matched by topic, and a short farm video (`public/videos/day-at-the-apiary.mp4`, click-to-play behind a poster — the file is ~23MB, so it must never autoplay or preload). No individual per-family-member headshots exist (Our Story shows one real group photo + role cards instead of three fabricated portraits), and no real customer photos exist (testimonials render as hex-initials badges, not headshots). Two stock images depicting a different fictional brand's packaging ("Sunhaven Family Farm", "Wellnuc") were deliberately excluded — do not reintroduce them. Future product photos should follow the same one-real-photo-per-product pattern rather than reintroducing placeholder services.
- Testimonials (6), blog posts (4, full long-form), and workshop/tour listings (4) are realistic fictional content written for this project — not real customer quotes or real bookings, and not to be presented as verified.
- A production deployment already exists and auto-deploys from this repo's `main` branch (linked from the course's root README, one directory above this project).

## Product Principles

1. Everyday buyers come first: reordering a jar of honey stays fast and low-friction even as gift/visitor experiences get richer.
2. The "three generations, hand-run" claim is the one thing every surface should reinforce, or at minimum never contradict.
3. Warmth over polish-for-its-own-sake — the site should read as an authentic small farm, not a generic DTC storefront. Avoid corporate/startup visual clichés.
4. Nothing ships that implies a real backend exists (payments, real accounts, real order tracking). The simulated nature is a permanent project constraint, not a temporary stand-in awaiting a "real" version.
5. Structural inspiration from thirsty.com.sg is licensed for layout/interaction only — never import their branding, copy, or category content.

## Accessibility & Inclusion

No product-specific requirement beyond standard web accessibility, which is already implemented as a baseline: semantic HTML, descriptive alt text, keyboard-navigable menus/carousels/forms, and a global focus-visible indicator for hand-built interactive elements (`app/globals.css`).
