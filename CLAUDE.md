# CLAUDE.md — Vanity headless

## What this is

A **static client demo** of a headless redesign for [vanity.pk](https://vanity.pk),
an existing Shopify lingerie store in Pakistan. Two pages: homepage and the
Cotton Lina PDP.

Shopify stays the backend. This is the custom frontend that would replace the
Liquid theme. **No Shopify API is connected yet** — everything renders from
mock data shaped exactly like the Storefront API, so wiring it up later is a
change in one file.

The point of the demo is to win the redesign. Judge every decision on whether
it looks better than what the client has now and better than their competitors.

## Stack

Next.js 16 (App Router, Turbopack) · React 19 · TypeScript · Tailwind v4.
No component library, no CSS-in-JS, no state manager. Nothing else should be
added without a reason — the deliverable's credibility partly rests on it
being fast and dependency-light.

```bash
npm run dev      # http://localhost:3000
npm run build    # 24 PDPs prerendered + homepage
npm run lint
npm run check    # visual + interaction smoke test (dev server must be running)
```

## Architecture — the rule that matters

**Components never import mock data. They call `lib/shopify`.**

```
lib/shopify/
  types.ts        Storefront API-shaped types. Product, ProductVariant, Money…
  index.ts        The public API. getProduct(), getBestSellers(), findVariant()…
  queries.ts      Real GraphQL documents, written and ready. Not called yet.
  client.ts       Storefront transport + normalisers. Throws until env vars exist.
  mock/
    catalogue.ts  24 real products scraped from vanity.pk (generated, don't hand-edit)
    content.ts    Editorial copy, reviews, size chart, menus
```

Going live is: fill in `.env.local`, delete the guard in `client.ts`, and swap
the function bodies in `index.ts` to call `storefront()` with the documents in
`queries.ts`. **No component changes.** That property is the whole design —
don't break it by importing from `mock/` anywhere outside `lib/shopify/`.

```
components/
  ui/         Container, Button, SectionHeading, Stars, Badge, Accordion, Reveal
  layout/     AnnouncementBar, Header, Footer
  home/       Hero, ValueProps, CategoryTiles, Editorial, PromoTiles, Testimonials
  product/    ProductDetail, ProductGallery, ProductCard, ProductRail,
              SizeChartModal, StickyAddToCart, BenefitGrid, Comparison,
              ReviewsSection, ProductFaq
```

Server Components by default. `"use client"` only where there is real
interaction: gallery, buy box, header, rails, accordion, reveal.

`ProductDetail` owns all PDP variant state. The gallery, the option pickers and
the sticky bar all read the same `selections` object — don't add a second
source of truth for the selected variant.

## The data is real — keep it that way

Product titles, handles, prices, option matrices and image URLs were pulled
from the live storefront (`vanity.pk/products.json`). Images are served from
Shopify's CDN, so the client sees their own photography.

Cotton Lina is real: **Rs 950**, sizes 32–42, colours White/Skin/Black, cups
A–DD, **90 variants**, 4 photographs. Description copy is theirs, lightly
restructured. The size guide follows their own published method (band = snug
under-bust; each inch of bust-minus-band is one cup, 1"=A through 4"=D,
continuing to 5"=DD).

**Do not invent product facts.** If something isn't in `mock/`, it wasn't on
their site. What *is* invented and must be labelled as such in any client
conversation:

- **Reviews** and the 4.8 / 214 rating — illustrative, written to sound like
  real Pakistani customers. A live build reads these from Judge.me or Loox.
- **Stock levels** — `isInStock()` in `lib/shopify/index.ts` marks the extremes
  of the range sold out (DD above a 40 band, D at 32). Deliberately realistic
  and deliberately *not* random: a random rule made common colours look sold
  out on page load, which reads as a broken demo.
- **Category and menu structure** — mirrors their live nav, but the collection
  handles are guesses.

## Design

Warm ivory (`--color-cream`) with a single deep-rose accent (`--color-wine`).
The palette is built around their photography, which is shot on soft skin
tones — a cool grey UI fights those images. Cormorant Garamond for display,
Jost for UI. All tokens live in the `@theme` block in `app/globals.css`.

Their product shots are tight 4:5 torso crops. That is why the hero is a split
rather than a full-bleed image with type over it — a background treatment
crops these badly and puts headlines over skin. Keep 4:5 everywhere.

Reference points: Victoria's Secret for homepage merchandising rhythm
(category tiles, promo blocks, editorial rails), DrDent for PDP persuasion
(benefit grid high on the page, comparison table, FAQ, sticky buy bar).
Neither should be copied visually.

## Verification

`npm run check` drives a real Chrome via Playwright. It screenshots both pages
at 1440 / 834 / 390 and asserts the things a type-check cannot:

- no horizontal overflow at any viewport
- no console errors or hydration mismatches
- colour swatches actually swap the gallery to that colourway's photo
- sold-out cups disable per band size
- add to bag confirms
- sticky bar hides at the top, appears once the buy box scrolls away
- size guide opens and closes on Escape

Run it after any change to the PDP or layout. It has already caught two real
bugs (a hydration mismatch from the `no-js` class, and 1170px of mobile
overflow from a missing `min-w-0`), so treat a failure as real.

Screenshots land in `.screenshots/` (git-ignored).

## Known gaps — deliberate, not oversights

- No cart, checkout, search, auth, or collection pages. Add to bag sets a
  confirmation state and nothing else.
- Newsletter and "write a review" forms have no handlers.
- Only Cotton Lina has full PDP content (benefits, FAQ, care, reviews). Other
  handles render with a rating only — fine for the demo, since the rails link
  to them but the pitch is the one page.
- `regenerate the catalogue`: there is no script committed for this. The seed
  was generated once from `vanity.pk/products.json`; if it needs refreshing,
  re-fetch that endpoint and regenerate `mock/catalogue.ts` rather than editing
  90 variants by hand.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Homepage art direction

Vanity's photography is all 1080x1350, framed identically — a cropped torso on
a pale ground. Laid out plainly it reads as one image repeated twenty times.
The homepage solves that in composition and colour rather than scale, because
1080px will not carry a full-bleed billboard hero without going soft.

`components/ui/EditorialImage.tsx` is the primitive. It takes a `treatment`
(warm / duotone / blush / deep), a `focal` point, and a `zoom`, and is used for
every editorial slot: hero, category tiles, campaign band, brand story.

Two things about it are load-bearing:

- **`transformOrigin` is tied to `focal`.** Scaling about the element centre
  drags every crop back to the middle of the frame and cancels the focal point
  — which is exactly what happened first time round, and produced three
  "different" detail shots that were the same picture.
- **Never apply a treatment to a product card.** Shifting the colour of a
  garment someone is deciding whether to buy is a defect, not a style. Product
  cards and the PDP gallery stay true-colour; the rule is written at the top of
  the treatments block in `app/globals.css`.

The macro crops are how the repetition problem actually gets solved: at 2.3–2.6x
into one photograph you get a genuinely different picture (strap ring, seamed
cup, underband), which is what `CampaignBand` is built on. Keep them small on
the page — there are only ~450 usable source pixels at that zoom.

Focal points are hand-tuned to this specific photograph. If the hero product
changes, they all need re-checking against the new frame — screenshot the
section and look, don't assume.
