# Honey Heaven <!-- omit in toc -->

A family-run apiary e-commerce site for **Honey Heaven**, a fictional Croatian honey farm — built as a Next.js semester project for the HCI course.

- [Live Demo](#live-demo)
- [What This Is](#what-this-is)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Route List](#route-list)
- [Project Structure](#project-structure)
- [Placeholder Images to Replace](#placeholder-images-to-replace)
- [Environment Variables](#environment-variables)
- [Deployment](#deployment)

## Live Demo

**Production:** [honey-heaven-xi.vercel.app](https://honey-heaven-xi.vercel.app/)

> The production link above is connected to this repo's `main` branch and redeploys automatically on push. If you're viewing this shortly after a commit was made but before it was pushed, the live site may still show an older version — push `main` to refresh it.

## What This Is

Honey Heaven is a family apiary in Croatia producing raw honey, bee pollen, propolis, royal jelly, beeswax candles and gift sets. The site covers the full storefront experience for a small local producer:

- A homepage built from curated horizontal-scroll product collections, an interactive "Find Your Honey" quiz, customer testimonials and a blog teaser (inspired by [thirsty.com.sg](https://www.thirsty.com.sg/)'s layout patterns, with entirely original branding, copy and colors)
- A filterable/searchable shop with product detail pages
- A working cart (React Context + localStorage) and a full simulated checkout → order confirmation flow
- Our Story, Learn & Visit (with a booking-request form), Contact & Community, and a Blog with real long-form posts
- Mock login/signup (no real backend — see [Environment Variables](#environment-variables))

All content is realistic, hand-written copy — no Lorem Ipsum. There's no backend and no database: products, blog posts, testimonials, workshops and quiz logic all live in `lib/data/*.ts`, and the cart/orders/auth are simulated client-side via `localStorage`.

## Tech Stack

- [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/) with a custom brand theme, plus [shadcn/ui](https://ui.shadcn.com/) primitives (Radix UI under the hood)
- [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) for every form (contact, booking, checkout, login, signup)
- [Embla Carousel](https://www.embla-carousel.com/) for the product/testimonial rows
- [Sonner](https://sonner.emilkowal.ski/) for toast notifications
- [Fraunces](https://fonts.google.com/specimen/Fraunces) (headings) + [Inter](https://fonts.google.com/specimen/Inter) (body) via `next/font`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables or accounts are required — see [Environment Variables](#environment-variables).

Other scripts:

```bash
npm run build   # production build
npm run start   # serve the production build locally
npm run lint    # eslint
```

## Route List

| Route                       | Description                                                          |
| ---------------------------- | --------------------------------------------------------------------- |
| `/`                           | Home — hero, collections, quiz, testimonials, blog teaser, newsletter |
| `/shop`                       | Full product grid — filter by category, sort, search                 |
| `/shop/[slug]`                 | Product detail — gallery, description, quantity, related products     |
| `/cart`                        | Cart — quantity controls, remove, subtotal/shipping/total             |
| `/checkout`                    | Contact + delivery + payment, order review, simulated "Place Order"   |
| `/order-confirmation`          | Thank-you page with generated order number and order summary          |
| `/our-story`                   | Family history, hive-to-jar production timeline, meet the family      |
| `/learn-and-visit`             | Tours & workshops, visit booking-request form, visiting FAQ           |
| `/contact`                     | Contact form, info, map, Instagram/events, newsletter, FAQ            |
| `/blog`                        | Journal — featured post + grid                                        |
| `/blog/[slug]`                  | Blog post detail with related posts                                   |
| `/login`                       | Mock login (localStorage, no real backend)                            |
| `/signup`                      | Mock signup (localStorage, no real backend)                           |
| `/account`                     | Signed-in landing page / logged-out prompt                            |

`/not-found` (404) and a global error boundary are also implemented and styled on-brand.

## Project Structure

```
app/                    Routes (App Router) — one folder per route above
components/
  ui/                   shadcn/ui primitives (Button, Input, Select, Carousel, ...)
  home/, shop/, cart/, checkout/, auth/, our-story/, learn-and-visit/, contact/
                         Feature components, grouped by the page/flow that uses them
  common/                Shared building blocks (SectionHeading, ...)
  Navbar.tsx, Footer.tsx  Site chrome
lib/
  data/                  products.ts, blog.ts, testimonials.ts, quiz.ts, workshops.ts
  validation/             Zod schemas (contact, booking, checkout, auth)
  context/CartContext.tsx CartProvider (React Context + localStorage)
  types.ts                Product, CartItem, Order, BlogPost, Testimonial, QuizQuestion
  auth.ts, orders.ts       Mock auth / order persistence (localStorage, useSyncExternalStore)
```

## Placeholder Images to Replace

All images are [picsum.photos](https://picsum.photos) placeholders (random stock photos, seeded so they stay stable across builds) — **replace these with real photography before final submission.** Everything is referenced from `lib/data/*.ts` or the page file noted below, so swapping a URL there is enough.

| Area                              | File                             | What's needed                                                                 |
| ----------------------------------- | ----------------------------------- | -------------------------------------------------------------------------------- |
| **Product photos** (26 images, 2 per product) | `lib/data/products.ts`               | Real product shots for all 13 products — jars/packaging on a plain or rustic background |
| Hero banner                        | `components/home/Hero.tsx`           | A hero-worthy shot: hive frame, jars in golden light, or the apiary itself      |
| About teaser                       | `components/home/AboutTeaser.tsx`    | The family working at the hives                                                |
| Our Story — history photo          | `app/our-story/page.tsx`             | An old hive box / early apiary photo                                           |
| Our Story — family portraits (3)   | `app/our-story/page.tsx`             | Headshots of Josip, Mia and Petra Barić (or your real team)                    |
| Testimonial avatars (6)            | `lib/data/testimonials.ts`           | Customer headshots (or remove photos and use initials instead)                 |
| Blog cover images (4)              | `lib/data/blog.ts`                   | One cover image per post, matching its topic                                   |
| Contact — Instagram grid (6)       | `app/contact/page.tsx`               | Real Instagram post images, or wire up a real Instagram feed embed             |
| Contact — map                      | `app/contact/page.tsx`               | Currently a real OpenStreetMap embed centered near Poreč — update the `bbox`/`marker` coordinates once you have a real address |

Logos (`public/hh-logo.png`, `hh-logo-tt.png`, `hh-logo-w-txt.png`, `hh-icon.png`) are the real provided brand assets and don't need replacing.

## Environment Variables

**None required.** Everything (cart, checkout, orders, login/signup) is simulated client-side with `localStorage` — there's no database, no auth provider, and no third-party API key anywhere in the code. `npm install && npm run dev` is the entire setup.

If real payment, auth, a headless CMS or a real Instagram feed are added later, document the required variables here and add them in the Vercel dashboard (Project → Settings → Environment Variables) — nothing in this repo depends on them today.

## Deployment

Deployed on [Vercel](https://vercel.com), connected to this repo's `main` branch for automatic deploys.

Because the Next.js app lives in the `honey-heaven/` subdirectory of this repository (not the repo root), the Vercel project's **Root Directory** setting is configured to `honey-heaven`. The framework preset (Next.js) is auto-detected — no build command overrides or environment variables are needed.
