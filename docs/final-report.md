# Final Report

## Honey Heaven

**Live production:** [honey-heaven-xi.vercel.app](https://honey-heaven-xi.vercel.app/)
**Repository:** [github.com/ibaricevic/HCI](https://github.com/ibaricevic/HCI) — application source in [`/honey-heaven`](../honey-heaven)
**Author:** Ivan Baričević
**Course:** Human-Computer Interaction — semester project

---

## 1. Project Idea

**Honey Heaven** is a web application built to represent a small family beekeeping business that produces and sells natural honey and other bee products. It gives a fictional, three-generation family apiary in Istria and Dalmatia, Croatia a modern online presence: customers can browse and buy honey, bee pollen, propolis and royal jelly, learn about the beekeeping process, and stay connected through a journal of stories and updates. The project bridges traditional local farming and digital communication, letting a small producer share its work, promote sustainability, and reach both loyal and new customers more effectively than a market stall or a scattering of social posts allows.

The idea grew out of the real shape of small family farms: strong product, weak digital presence. Rather than another generic e-commerce template, the goal from the outset was a site that reads as an *authentic small farm* — warm, specific, hand-run — not a corporate storefront.

## 2. The Problem

Small family farms often struggle to present their products online and manage customer communication efficiently, because traditional methods — markets, word-of-mouth, occasional social posts — are limited and time-consuming. Customers, in turn, have difficulty finding authentic, traceable local honey and learning where it actually comes from.

Concretely, this shows up as three linked gaps:

- **Discovery** — there's no single place a customer can browse everything a small apiary makes, compare varieties, or understand what makes one jar different from another.
- **Trust** — without a real storefront, a family producer has no easy way to prove the "hand-run, three generations, nothing outsourced" claim that's actually their strongest differentiator against mass-market honey.
- **Connection beyond the sale** — workshops, farm tours, and the seasonal rhythm of the harvest are hard to communicate through a market stall alone.

## 3. Target Users

### Primary Users
- **Local customers** looking for natural, raw honey and bee products, buying repeatedly rather than once.
- **Bee-curious readers** who want tips, recipes, or to follow the farm's season through the journal.

### Secondary Users
- **Wholesale buyers** — cafés, bakeries, and local shops sourcing honey for their own menus.
- **Visitors** interested in beekeeping workshops, farm tours, or honey tastings.
- **Gift buyers** choosing a gift set for someone else, where presentation and story matter more than price-per-gram.

### Age Range
Primarily adult consumers across a wide range (25–65), skewing toward people who already care about food provenance — the site does not assume a young, mobile-only audience, but is fully responsive for one.

## 4. Proposed Solution → What Was Built

The original pitch proposed an inviting, easy-to-use platform bringing the family farm online: a browsable, filterable product catalog; a blog for beekeeping stories and recipes; and private sections for registered users. Over the semester this became a complete, working storefront:

### Key Features Delivered
- **Full product catalog** — 13 real products across Honey, Bee Products, and Gift Sets (€6.50–€24.90), each with a detail page, origin, nutrition/usage notes, and search/filter/sort in the shop.
- **"Find Your Honey" quiz** — a three-question interactive flow on the homepage that recommends a starting jar based on taste and use.
- **Working cart → checkout → confirmation flow** — quantity management, delivery method (home delivery / farm pickup), payment method selection, and a generated order number, simulated client-side (see [§11, Requirements Coverage](#11-requirements-coverage) for why this is client-side by design).
- **Mock authentication** — login, signup, and an account page, simulated the same way.
- **Our Story** — family history, a seasonal hive-to-jar production timeline, and real photography of the family at the hives.
- **Learn & Visit** — farm tours, beekeeping workshops, and a honey-tasting experience, each with a booking-request form.
- **Journal (blog)** — four full long-form posts mixing beekeeping education and recipes, with real cover photography and one post embedding real video footage.
- **Contact & Community** — a contact form, a real map embed, a photo mosaic, and upcoming-events listing.

The site went through two full passes: a first working build (all routes, all flows, functioning cart/checkout/forms), and a complete visual redesign — "The Comb System" — that replaced the initial cream-and-serif look with a distinct hexagonal structural language built around real farm photography (detailed in [§8](#8-design-and-user-interface) and [`DESIGN.md`](../honey-heaven/DESIGN.md)).

## 5. User Personas

Four personas were developed to ground the product's decisions in real people rather than an abstract "user." Full profiles: [`assignments/user-personas`](../assignments/user-personas/README.md).

| Persona | Age | Occupation | Location | Primary Goal | Tech Comfort | Key Motivations |
|---|---|---|---|---|---|---|
| **Ana Tolić** | 33 | Nutritionist & Health Blogger | Split | Discover authentic local honey and stories to share with her readers | High | Transparency, wellness, authentic storytelling |
| **Marko Radić** | 46 | Café Owner & Pastry Chef | Šibenik | Find a reliable local honey supplier for café use | Medium | Quality sourcing, simplicity, local collaboration |
| **Petra Banić** | 26 | Primary School Teacher | Zadar | Join a beekeeping workshop, support eco-friendly gifts | High | Learning, experience, environmental awareness |
| **Josip Marić** | 41 | Beekeeper & Farm Owner | Unešić | Promote the farm, educate customers, manage the site's content | Medium | Connection, authenticity, education, growth |

Ana and Marko map most directly onto the shop's filtering, product-detail depth, and (for Marko) an eventual wholesale path; Petra maps onto Learn & Visit and the gift-set category; Josip represents the farm's own voice — the one behind Our Story and the journal.

## 6. Information Architecture

The site's structure was mapped before any UI work began (see [§7 sitemap](#7-sitemap)) and held up through the full build. Seven top-level areas branch from the home page:

- **Home** — hero, curated product rows (Bestsellers / Gift Sets / New Harvest), the honey-finder quiz, testimonials, journal teaser, newsletter.
- **Shop** — full catalog with category/search/sort, and product detail pages.
- **Our Story** — family history, hive-to-jar timeline, real footage, meet-the-family.
- **Learn & Visit** — tours & workshops, a booking-request form, a visiting FAQ.
- **Blog (Journal)** — a featured post plus the full archive, and individual post pages.
- **Contact & Community** — contact form, location/map, social links, shipping info, FAQ.
- **My Account** — login, signup, and an account landing page (simulated).

Cart and Checkout sit outside the main nav as a task flow reachable from anywhere via the persistent cart badge.

## 7. Sitemap

![Honey Heaven sitemap](../assignments/user-personas/sitemap.png)

*(Original planning sitemap — [`assignments/user-personas/sitemap.png`](../assignments/user-personas/sitemap.png). The shipped route table below reflects what was actually built; a few planned items — a wholesale portal, an admin dashboard — were consciously scoped out as outside a graded course project's needs.)*

| Route | Purpose |
|---|---|
| `/` | Home |
| `/shop`, `/shop/[slug]` | Product catalog and detail |
| `/cart`, `/checkout`, `/order-confirmation` | Purchase flow |
| `/our-story` | Family history & process |
| `/learn-and-visit` | Tours, workshops, booking |
| `/blog`, `/blog/[slug]` | Journal and post detail |
| `/contact` | Contact, map, FAQ |
| `/login`, `/signup`, `/account` | Simulated auth |

## 8. Design and User Interface

### From prototype to final system

The high-fidelity prototype ([`assignments/high-fidelity-prototypes`](../assignments/high-fidelity-prototypes/README.md)) established the original visual direction: a warm cream background, an italic serif display face, and an amber/terracotta accent — a competent, conventional "artisan food" look.

Building the real, content-complete site made it clear that look is also the *default* every competing small-producer site reaches for — cream background, serif headline, terracotta accent. The final redesign, "The Comb System," keeps every piece of product truth, copy, and functionality from the prototype but replaces the visual world: the honeycomb's own hexagonal lattice becomes the site's actual structural grid rather than a decorative flourish. Full system documentation lives in [`DESIGN.md`](../honey-heaven/DESIGN.md).

### Home
![Home page](assets/home.jpg)
Full-bleed hex-cut photo cluster (real farm and product photography), a headline that leads with no filler label above it, and a single flowing credibility line ("~100 hives, hand-tended · 6 honey varieties · 0 outside labor, ever") rather than a boxed stat template.

### Shop
![Shop page](assets/shop.jpg)
Category tabs, live search, sort, and a responsive product grid (1→2→3→4 columns) with real photography, badges (Best Seller, Limited Batch, Organic Certified, New Harvest), and a one-tap "+ Add" control.

### Product Detail
![Product detail page](assets/product-detail.jpg)
Breadcrumb, gallery, quantity stepper, origin, and full description/nutrition — plus Product structured data (JSON-LD) for search engines.

### Our Story
![Our Story page](assets/our-story.jpg)
Family history, a seasonal hive-to-jar timeline (each step tinted by its own season), real click-to-play video of the family at the hives, and a "who's behind the jars" section using one real group photo plus role cards rather than three fabricated individual headshots that don't exist.

### Journal (Blog)
![Blog post](assets/blog-post.jpg)
Long-form posts mixing beekeeping education and recipes; the "A Year in the Apiary" post embeds real farm video alongside its text and cover photo.

### Cart
![Cart page](assets/cart.jpg)
Quantity controls, line totals, a free-shipping-progress nudge, and a clear empty state.

### Contact & Community
![Contact page](assets/contact.jpg)
Contact form, a real OpenStreetMap embed near Poreč, a photo mosaic, upcoming events, and an FAQ accordion.

### Design system highlights
- **Hex vs. pill, never mixed:** static chrome (icon tiles, avatars, image crops) uses the hexagon clip-path; everything interactive or holding text (buttons, active nav state) is a full pill — a hex under a pointer reads as a rhombus, not a honeycomb cell.
- **Typography:** Unbounded (display/headings/prices), Manrope (body), JetBrains Mono (batch/weight/date "stamps") — a pairing chosen specifically to avoid the serif-display default the category over-uses.
- **Motion:** a single `Reveal` primitive (IntersectionObserver-driven, no motion library) with up/scale/left/right variants, so paired image-and-text sections converge from opposite sides instead of every section using an identical fade.
- **A cursor-following bee** — a small, RAF-driven delight touch that trails the pointer, banks into its direction of travel, and disables itself on touch devices and under the OS reduced-motion setting.

## 9. HCI Principles Applied

### Usability
Every primary task — buy a jar, take the quiz, book a visit, read a post — is reachable in two clicks or fewer from the home page. Search and category filters keep the 13-product catalog scannable even though it's small enough not to strictly need them, and the checkout keeps the order summary visible at every step so the user never loses track of what they're paying for.

### Consistency
One documented design system (`DESIGN.md`) governs color roles, type hierarchy, corner language, and motion across all 14 routes — the same pill-button, hex-tile, and card conventions appear whether a user is on the shop grid, a form, or a confirmation screen. Interactive elements never borrow the decorative hex shape; that boundary was tightened during this project specifically because an early version blurred it (see §10).

### Learnability
Structure follows familiar e-commerce conventions (nav → shop → product → cart → checkout) rather than inventing new patterns, so returning visitors and first-time visitors face the same low learning curve. The Honey Finder quiz exists specifically to lower the initial choice-of-13-products barrier for a first-time visitor.

### Feedback
Every state-changing action produces visible feedback: toast notifications on add-to-cart, inline form validation with specific error text, a loading spinner + disabled state during simulated submission, and a real order-confirmation page with a generated order number after checkout.

### Error Prevention
Forms validate before submission (Zod schemas) rather than after; the checkout button is disabled while a cart is empty; the quantity stepper cannot go below 1 or above 20; destructive actions (removing a cart line) are a single deliberate click on a clearly-labeled control, not a hidden gesture.

### Motivation
The "three generations, hand-run, nothing outsourced" claim — the farm's actual differentiator — is reinforced on the home page, Our Story, the blog, and the "Why Our Honey" section, rather than stated once and dropped. Real photography of the family (not stock photos) does more motivational work here than copy alone.

## 10. Evaluation and Improvements

### Expert heuristic evaluation

A full walkthrough of every route was conducted against Nielsen's usability heuristics, in both a local build and the live production deployment. This is an **expert/heuristic evaluation** performed by the developer, not a moderated study with independent participants — a legitimate and common early-stage UX research method, but one with a real limitation: it can't surface the specific confusions a first-time, uninvolved user would hit. Real moderated testing with a handful of outside participants (ideally people resembling the personas in §5) is the natural next step and is listed under Future Improvements below.

**Real issues found and fixed during this evaluation:**
- A kicker/eyebrow label sat above the Home and Shop page headings — a pattern that adds visual noise without adding information, since the heading already carries the meaning. Removed from both.
- Secondary text color (`text-honey-brown-light` at 60–70% opacity) computed to roughly 3.9:1 contrast against white/cream — under the 4.5:1 WCAG AA floor for normal text, and used in dozens of places sitewide (product weights, dates, descriptions). Raised to a compliant opacity tier everywhere.
- The brand's primary CTA color, used as white text on a solid fill ("Sign up", "Add to Cart", etc.), measured at approximately 4.3:1 — just under the AA floor. Darkened slightly to `#5850EC` (same hue and character) to clear the contrast requirement without changing the brand's identity.
- The Honey Finder quiz's progress bar had no accessible name for screen-reader users; given one.
- A stale cart entry (from before an image path changed) could crash the entire cart page instead of degrading gracefully — hardened.
- Prices stacked in a column (cart, checkout, order summary) weren't using tabular figures, so decimal points could drift out of alignment.

### Current Strengths
- A complete, working simulated purchase flow with no dead ends.
- A distinctive, documented visual identity that doesn't read as a generic template.
- Real photography and real (if fictional, clearly-scoped) written content throughout — no Lorem Ipsum, no stock-photo placeholders left in the shipped site.
- Fully responsive layout and a working animated mobile menu.
- Strong, *measured* (not estimated) performance and SEO scores — see §13.

### Potential Future Improvements
- **Real moderated usability testing** with 3–5 participants resembling the personas in §5, on realistic tasks ("find a gift under €25", "book a farm tour for four people").
- **A real backend**, if this ever became a live business rather than a course project — real auth, real payments, real order history. This is a deliberate, documented constraint of the current project (see §11), not an oversight.
- **Wishlist / saved items** for a returning customer choosing between varieties.
- **A real Instagram feed embed** rather than a curated photo mosaic, once a real account exists.
- **Internationalization** — the site is English/EUR-only; a Croatian-language toggle would suit the stated market.

## 11. Requirements Coverage

Mapped against this repository's own [course requirements checklist](../README.md#project-requirements):

| Requirement | Status | Notes |
|---|---|---|
| Browser-based, works from any device size | ✅ Met | Fully responsive, Tailwind breakpoints throughout, tested at desktop and (via code review) mobile widths. |
| Search/filter products or services | ✅ Met | Category tabs, live search, and sort on `/shop`. |
| User login for private content | ✅ Met | Simulated login/signup/account (see below for why simulated). |
| Public blog, multiple posts, diverse content (images, video, code) | ⚠️ Mostly met | Four posts with real cover photography; one post ("A Year in the Apiary") embeds real click-to-play video. No post includes a literal code snippet — the content is food/lifestyle, not developer-facing, so one was never forced in. Easy to add if the rubric requires it literally. |
| Part of the content in a remote headless CMS | ❌ Not met, by design | Product, blog, testimonial, and workshop data live in typed local files (`lib/data/*.ts`), not a remote CMS. This is a **documented, permanent architectural decision** (`PRODUCT.md`): the project deliberately has no backend, no database, and no environment variables/API keys, so it stays a zero-config static deploy. Adding a real CMS is possible but was consciously traded off against that simplicity for a graded course project — flagged here rather than silently claimed. |
| Production deployment | ✅ Met | Deployed on Vercel, auto-deploys from `main`. |
| Usability evaluation | ✅ Met (expert method) | See §10 — a heuristic walkthrough, not a moderated study with outside participants. |
| Performance analysis (PageSpeed Insights) | ✅ Met | See §13 — real, measured scores against the live production URL. |

## 12. Technologies Used

### Frontend
- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com/) with a custom design-token theme, plus [shadcn/ui](https://ui.shadcn.com/) (Radix UI) primitives
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) for every form
- [Embla Carousel](https://www.embla-carousel.com/), [Sonner](https://sonner.emilkowal.ski/) (toasts), [Lucide](https://lucide.dev/) icons
- Fonts: [Unbounded](https://fonts.google.com/specimen/Unbounded), [Manrope](https://fonts.google.com/specimen/Manrope), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) via `next/font`

### Backend & Database
None, by design — see §11. Cart, checkout, orders, and auth are simulated client-side with React Context + `localStorage`.

### Content Management
Typed local data files (`lib/data/*.ts`) rather than a headless CMS — see §11 for the reasoning.

### Deployment & Hosting
[Vercel](https://vercel.com), connected to this repository's `main` branch for automatic production deploys.

## 13. Performance Testing

Measured with [PageSpeed Insights](https://pagespeed.web.dev/) against the live production URL, `https://honey-heaven-xi.vercel.app/`.

An initial scan, run immediately after deploying the redesign, returned Accessibility 93/100 on both device classes, flagging two specific, real issues: insufficient contrast on the primary CTA color, and a missing accessible name on the Honey Finder quiz's progress bar. Both were fixed and redeployed in the same session (see §10). The table below is the **re-scan after that fix**:

| Category | Mobile | Desktop |
|---|---|---|
| Performance | 90 | 100 |
| Accessibility | **100** | **100** |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

(Mobile Performance moved between 93 and 90 across the two scans — normal run-to-run variance under Lighthouse's throttled mobile simulation, not a regression; both runs land in the "good" 90–100 band.)

### Core Web Vitals (lab data)

| Metric | Mobile (Slow 4G, emulated Moto G Power) | Desktop |
|---|---|---|
| First Contentful Paint | 1.0 s | 0.3 s |
| Largest Contentful Paint | 3.2 s | 0.6 s |
| Total Blocking Time | 30 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 2.5 s | 0.5 s |

Mobile Largest Contentful Paint (3.2s under throttled Slow 4G) is the one metric outside the "good" band — expected given the hero loads a real, full-resolution hex-cropped photograph rather than a placeholder; further improvement would mean a smaller hero image variant for narrow viewports.

## 14. Conclusion

Honey Heaven set out to solve a real, specific problem — a small family producer with a genuine differentiator (three generations, every hive tended by hand) and no way to prove it online. The finished project is a complete, working storefront covering the full purchase journey, a distinct visual identity that doesn't read as a template, and measured evidence — not just claims — that it performs well and meets WCAG AA accessibility standards (100/100 on both device classes after two real defects found during evaluation were fixed).

Two things distinguish this project's process worth naming: first, the redesign phase treated the original prototype as *evidence*, not a fixed target — building the real, content-complete site first is what made it obvious the initial look was the same "safe" choice every competing site makes, and worth replacing rather than polishing. Second, this report's own evaluation and performance numbers are measured against the actual deployed application, including two accessibility defects found and fixed in the course of writing it — a small but real demonstration that "evaluate your work" was treated as an instruction to actually run the evaluation, not just describe one.

The honest gaps — no real backend (a permanent, documented choice), no literal code-snippet blog content, and an expert evaluation standing in for a moderated user study — are recorded above rather than smoothed over, along with what closing each would take.
