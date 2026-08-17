---
name: Honey Heaven
description: A three-generation Croatian apiary's storefront, built on the honeycomb's own hexagonal lattice as structural language.
colors:
  honey-amber: "#D9A441"
  honey-gold: "#F2B705"
  honey-dark: "#E8A33D"
  honey-brown: "#2A1C10"
  honey-brown-light: "#6B4226"
  honey-cream: "#FFF8EC"
  honey-cream-dark: "#FBF3E1"
  honey-teal: "#A8D8D0"
  honey-teal-dark: "#6FAFA3"
  honey-indigo: "#5850EC"
  honey-navy: "#1A2036"
  honey-navy-light: "#262D48"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Manrope, system-ui, sans-serif"
    fontWeight: 400
    lineHeight: 1.6
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 500
    letterSpacing: "0.04em"
rounded:
  sm: "0.375rem"
  md: "0.6875rem"
  lg: "0.75rem"
  xl: "1rem"
  full: "9999px"
  hex: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)"
spacing:
  section-y: "4rem"
  card-p: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.honey-indigo}"
    textColor: "#FFFFFF"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.honey-indigo}"
  hex-tile:
    backgroundColor: "{colors.honey-amber}"
    rounded: "{rounded.hex}"
---

# Design System: Honey Heaven

## Overview

**Creative North Star: "The Comb System"**

The honeycomb is not a decorative motif here — its hexagonal lattice is the site's actual structural grid. Product photography, icon tiles, avatar badges, CTAs, and section markers are all hex-cut rather than rounded-rectangle, so the site's own geometry echoes the product it sells. This was a deliberate departure from the category default: warm-cream-background, italic-serif-headline "artisan food" templates that every competing honey or organic-food storefront already wears. Honey Heaven instead pairs a confident geometric display face with hard-edged real photography and a navy/amber/cream field system applied at page-scale (whole sections in navy or honeycomb-textured cream) rather than as scattered accents on white.

The system stays warm and family-run rather than corporate: real photography of the Barić family at the hives, hand-written product facts, and a "batch stamp" mono-numeral treatment on weights, dates, and prices that nods to hand-packed, dated jars rather than a generic e-commerce SKU grid.

**Key Characteristics:**
- Structural hexagon language (`.clip-hex`, `.clip-hex-tall`) replaces rounded-rectangle chrome wherever an icon tile, avatar, badge, or hero image cluster appears.
- Page-scale color fields (navy sections, honeycomb-textured cream sections) rather than white-with-accents.
- A three-tier type system: geometric display face for headings and prices, a clean humanist sans for body/UI, and a monospace face reserved for tabular/batch data.
- Scroll-triggered reveal motion (IntersectionObserver-driven, no motion library) on nearly every section for a "dynamic" feel without a heavy JS payload.
- Real farm/product photography throughout; no stock-photo placeholders, no fabricated customer photos (testimonials render as hex initials badges instead).

## Colors

Warm honey palette carried at page scale — amber and gold read as material (jar, wax, hex-fill), navy reads as structural ground (nav, footer, dark section breaks), cream reads as the paper the story is printed on.

### Primary
- **Honey Indigo** (`#5850EC`): every primary call-to-action — Add to Cart, Place Order, Subscribe, Sign up. Reserved exclusively for actionable buttons/links so it stays legible as "the thing to click."

### Secondary
- **Honey Amber** (`#D9A441`) / **Honey Gold** (`#F2B705`): hex-tile fills behind icons, badge backgrounds, hero accents. The literal color of the product.
- **Honey Teal** (`#A8D8D0`) / **Teal Dark** (`#6FAFA3`): success states (order confirmed, form submitted), sparingly — pulled from the logo's wing color.

### Neutral
- **Honey Cream** (`#FFF8EC`) / **Cream Dark** (`#FBF3E1`): page background and section alternation.
- **Honey Brown** (`#2A1C10`): primary text color — darkened from the incumbent `#4A3222` for stronger contrast against cream.
- **Honey Brown Light** (`#6B4226`): secondary/muted text.
- **Honey Navy** (`#1A2036`) / **Navy Light** (`#262D48`): the site's dark structural ground — header, footer, and full-bleed section breaks (newsletter, quiz framing panel).

### Named Rules
**The One CTA Color Rule.** Indigo appears only on actionable elements. A page with no action has no indigo.

## Typography

**Display Font:** Unbounded (geometric, angular variable sans; weights 400–800)
**Body Font:** Manrope (clean humanist sans; weights 400–800)
**Label/Mono Font:** JetBrains Mono (batch stamps, tabular prices/weights, micro-labels)

**Character:** Unbounded's slightly blocky, engineered letterforms echo the hex-cell structural language without leaning on any of the training-data-default serif/grotesque pairings the category over-uses. Manrope stays out of the way for body copy and forms. JetBrains Mono is used exclusively for small tabular/batch details — never for prose.

### Hierarchy
- **Display** (Unbounded, 600–700, `text-3xl`–`text-6xl`, tight tracking): page H1/H2, product names, prices.
- **Title** (Unbounded, 600, `text-lg`–`text-2xl`): card titles, section sub-headings.
- **Body** (Manrope, 400, `text-sm`–`text-lg`, 1.6 line-height): paragraphs, descriptions.
- **Label/Batch** (JetBrains Mono, 500, `text-[11px]`, +0.04em tracking, uppercase): weights, dates, batch numbers, category eyebrow text.

### Named Rules
**The Batch Stamp Rule.** Any numeral that represents a physical, countable fact about a real product (weight, price, date, quantity) may use the mono batch-stamp treatment; decorative or narrative numerals never do.

## Layout

Standard `max-w-7xl` centered container with `px-4 sm:px-6 lg:px-8` gutters, matching the incumbent Tailwind rhythm. Sections alternate between plain cream, honeycomb-textured cream (`.honeycomb-bg`), and full-bleed navy (`.honeycomb-bg-light` for the dark variant) to pace the scroll. Product/content grids: 1 column mobile → 2 (sm) → 3 (lg) → 4 (xl) for dense grids; hero and story sections drop to a 2-column split at `lg`. Sticky navbar; sticky order-summary column on cart/checkout at `lg`.

## Elevation & Depth

Mostly flat — the hex-cut geometry and page-scale color fields carry visual structure instead of shadow-driven card elevation. A light `shadow-sm` on white cards over cream, deepening to `shadow-md`/`shadow-lg` only on hover (products, blog cards) as an interaction cue, not an ambient default.

### Named Rules
**The Hover-Earns-Depth Rule.** Shadow intensity only increases in response to hover/focus state; nothing is heavily elevated at rest.

## Shapes

**The hex is reserved for static structural chrome, never for anything interactive or textual.** Icon tiles, avatar badges, and image-crop accents (hero cluster, story portraits, product-gallery thumbnails) use the flat-top hexagon clip-path (`clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)`, exposed as the `.clip-hex` / `.clip-hex-tall` utilities). Everything a visitor clicks, hovers, or reads text inside of — buttons, the active-nav-link highlight, the "+ Add" control — is full pill (`rounded-full`) instead; a hex behind text or under a pointer reads as a rhombus, not a honeycomb cell, so interactive/text surfaces stay round. Cards, inputs, and panels use a conventional `rounded-xl`/`rounded-2xl` corner. That gives the system exactly two corner vocabularies: pill (interactive/textual) and hex (static structural/decorative) — never a plain rounded-rectangle button, and never a hex under hover or text.

## Components

### Buttons
- **Shape:** full pill (`rounded-full`), no exceptions — every button, including the product-card "+ Add" control, is a pill.
- **Primary:** `bg-honey-indigo`, white text, `hover:bg-honey-indigo/90`.
- **Outline/Secondary:** transparent or `bg-white/70`, `border-2 border-honey-brown/15`.

### Cards
- **Corner style:** `rounded-xl`/`rounded-2xl`.
- **Background:** white on cream sections; `bg-honey-navy`-adjacent panels on dark sections.
- **Border:** `border border-honey-brown/10` (hairline, not heavy).
- **Hover:** `hover:shadow-lg hover:-translate-y-1` on interactive cards (product, blog).

### Icon Tiles / Avatar Badges
- **Shape:** `.clip-hex`, sized `h-10 w-10` to `h-16 w-16` depending on context.
- **Fill:** `bg-honey-amber/15`–`/20` for neutral icons, `bg-honey-teal/20`–`/30` for success, `bg-destructive/10` for error.
- **Testimonial avatars:** hex badge with two-letter initials in `font-display`/`text-honey-indigo` — no stock/placeholder photography, since no real customer photos exist.

### Inputs / Fields
- **Style:** `rounded-lg`, `border border-honey-brown/15` (light sections) or `border-white/20 bg-white/5` (dark sections), `focus:ring-1 focus:ring-honey-indigo`.

### Navigation
- **Style:** sticky `bg-honey-navy` bar, flush and square-cornered at the very top of the page. Past a small scroll threshold it lifts into a floating pill (`rounded-full`, inset margin, shadow + hairline ring) — the bar's own dynamic response to scroll position, distinct from the per-section `<Reveal>` entrance motion. Desktop links get a pill (`rounded-full bg-white/10`) active-state highlight behind the current route, never a hex. Mobile collapses to a hamburger that expands a detached `grid-template-rows`-animated panel below the bar — flush/square at the top of the page, a rounded card once the bar has pilled up.

### Reveal Motion (signature system behavior)
Nearly every section wraps its content in the `<Reveal>` component (`components/common/Reveal.tsx`): an `IntersectionObserver`-driven one-shot entrance, staggered by index on grids. Four variants keep it from reading as one repeated effect: `up` (fade+translate-y, the default), `scale` (fade+scale, framed panels like the quiz card), and `left`/`right` (fade+translate-x, paired image/text splits — image and copy converge from opposite sides instead of both fading up identically). Respects `prefers-reduced-motion` globally (disabled to instant-visible).

### Cursor Companion
A small bee (`components/common/CursorBee.tsx`) trails the pointer site-wide: RAF-driven transform (no re-renders on mousemove), eased follow with idle bob/wobble, heading-aware rotation, wing flutter. Skips itself on coarse-pointer (touch) devices and under reduced-motion. `pointer-events-none`, so it never intercepts a click.

## Do's and Don'ts

### Do:
- **Do** use `.clip-hex`/`.clip-hex-tall` for any new icon tile, avatar, or accent image crop.
- **Do** keep every button — including "+ Add" and the nav active-state highlight — full-pill; hex never sits under text or a pointer.
- **Do** reserve Honey Indigo for actionable elements only.
- **Do** use the mono batch-stamp treatment only for real tabular/countable product facts.
- **Do** wrap new sections in `<Reveal>` for scroll entrance, matching the rest of the site.

### Don't:
- **Don't** introduce a second corner language (e.g. a soft `rounded-md` button) alongside pill + hex.
- **Don't** add stock photography or invented customer photos; use real assets in `public/images/` or the hex-initials pattern.
- **Don't** reintroduce Fraunces/Inter or any cream-background+italic-serif "artisan food" default — that's the category rut this redesign deliberately left.
- **Don't** autoplay or preload `public/videos/day-at-the-apiary.mp4` (~23MB) — it stays click-to-play behind a poster image.
- **Don't** add a kicker/eyebrow label above a page or section heading. Removed from Hero and Shop during polish; the heading carries its own weight.
- **Don't** use `text-honey-brown-light` below 80% opacity, or `text-white` below 60% opacity on navy, for real text — both drop under the 4.5:1 contrast floor. `/85` is the standard secondary-text tier on light surfaces; `/75` for genuinely decorative icon-only use (still ≥3:1).
- **Don't** stack a column of prices or quantities without `tabular-nums` — every price/weight/qty in `CartItem`, `CartSummary`, checkout, and order confirmation carries it so decimals align.
