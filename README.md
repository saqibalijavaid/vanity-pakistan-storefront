# Vanity: headless storefront demo

**Live:** https://vanityheadless.vercel.app

A custom frontend for [vanity.pk](https://vanity.pk), built to replace their
Shopify Liquid theme while keeping Shopify as the commerce engine.

A proposal design by [Maltoki Dev](https://maltoki.dev), now with the brand for
review. While it is a proposal, the footer's contact details are placeholders:
the email reads "Email coming soon" and the email, Facebook and Instagram links
point at `#`, which `components/layout/PlaceholderLinks.tsx` turns into no-ops.
Going live means restoring those three links in `components/layout/Footer.tsx`
alongside the search switches described below.

**This is a static demo.** Two pages: homepage and the Cotton Lina product
page: running on mock data shaped exactly like the Shopify Storefront API. No
backend, no checkout, no API keys.

The demo is deliberately kept out of search, because it is an unapproved
rebuild of a real trading brand’s storefront carrying their name and their
product copy. Three things enforce that and have to change together if it
ever goes live with their agreement: the `disallow` rule in `app/robots.ts`,
the `robots` block in `app/layout.tsx`, and the `X-Robots-Tag` header in
`vercel.json`. `metadataBase` points at the demo URL rather than vanity.pk
for the same reason. The URL still works when sent to someone directly.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Page | Route |
|---|---|
| Homepage | `/` |
| Cotton Lina PDP | `/products/cotton-lin` |

All 24 products from the live store are seeded, so every card in every carousel
links to a real product page.

---

## What's real

Pulled from the live storefront, so the client is looking at their own
catalogue and photography:

- Product titles, handles, prices and image URLs for all 24 products
- Cotton Lina's full option matrix: sizes 32–42, colours White / Skin / Black,
  cups A–DD, **90 variants**, Rs 950
- Product description copy, restructured for the new layout
- The size guide, following Vanity's own published measuring method
- Brand details: free delivery over Rs 4,000, cash on delivery, contact and
  social links

## What's illustrative

Clearly marked so nothing gets mistaken for live data:

- **Customer reviews** and the 4.8 / 214 rating: written to be representative.
  A live build pulls these from Judge.me or Loox.
- **Stock levels**: a realistic pattern where the extremes of the size range
  sell out first, so the variant picker can demonstrate handling it.
- **Collection handles** in the navigation.

---

## Architecture

Next.js 16 App Router, React 19, TypeScript, Tailwind v4. No component library
and no runtime dependencies beyond React: the whole page is fast on mobile
data, which matters for this market.

```
app/
  page.tsx                     Homepage
  products/[handle]/page.tsx   PDP: statically generated for all 24 products
components/
  ui/  layout/  home/  product/
lib/shopify/
  types.ts     Storefront API-shaped types
  index.ts     Data access: the only thing components import
  queries.ts   GraphQL documents, written and ready
  client.ts    Storefront transport, inactive until env vars are set
  mock/        Seed catalogue + editorial content
```

### Connecting Shopify later

The demo was built so this is a contained change. Components read products
through `lib/shopify` and never touch mock data directly, and the mock objects
already match the Storefront API's response shape.

1. Add credentials:

   ```bash
   # .env.local
   SHOPIFY_STORE_DOMAIN=vanity.myshopify.com
   SHOPIFY_STOREFRONT_ACCESS_TOKEN=…
   ```

2. Remove the configuration guard in `lib/shopify/client.ts`.
3. Swap the function bodies in `lib/shopify/index.ts` to call `storefront()`
   with the documents already written in `lib/shopify/queries.ts`.

No component changes. Cart mutations (`cartCreate`, `cartLinesAdd`) are
written and waiting in `queries.ts` for when checkout goes in.

---

## Features

**Homepage**: editorial split hero, reassurance strip, shop-by-category tiles,
three product carousels (best sellers, budget store, new in), a brand story
block, promotional offer tiles, and customer testimonials.

**PDP**: sticky gallery with thumbnail column and hover zoom on desktop, a
scroll-snap carousel on mobile, and a buy box where:

- choosing a colour moves the gallery to that colourway's photograph
- sold-out combinations grey out per selection rather than disappearing, so you
  can see that a DD exists but isn't stocked in a 42
- the size guide opens as a side panel instead of navigating away
- a sticky bar carries the price and Add to bag once the buy box scrolls off

Below the fold: benefit grid, comparison table, reviews with rating
distribution, FAQ accordion, and related products.

Both pages carry `Product` and store metadata as JSON-LD.

---

## Verification

```bash
npm run dev      # one terminal
npm run check    # another
```

Drives real Chrome via Playwright: screenshots both pages at 1440 / 834 / 390,
and asserts no horizontal overflow, no console errors, working variant
selection, correct sold-out gating, sticky bar behaviour and the size guide.
Screenshots land in `.screenshots/`.

---

## Not included

No cart, checkout, search, customer accounts, or collection listing pages.
Add to bag shows a confirmation and does nothing further. The newsletter and
review forms have no handlers. Only Cotton Lina carries full PDP content -
other products render with a rating only.
