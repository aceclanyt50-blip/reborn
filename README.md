# REBORN. — THE OUTGROWN COLLECTION

> "EVERY VERSION HAD TO DIE."

A real, working Next.js storefront for REBORN. — dark, editorial, premium
contemporary streetwear. Full homepage campaign, collection + shop pages,
a proper product page (gallery, colourways, sizing, accordions), a slide-out
cart, and Stripe checkout. Not a template — built specifically around THE
OUTGROWN COLLECTION concept.

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Prisma + SQLite ·
Stripe. No component library, no CMS — content lives in two plain files you
edit directly (see **Editing content** below).

## Run it locally

```bash
npm install
cp .env.example .env      # fill in your own Stripe keys, see below
npx prisma db push        # creates dev.db from the schema
npm run seed               # loads THE OUTGROWN COLLECTION catalog (9 products)
npm run dev
```

Visit http://localhost:3000. Orders show up at http://localhost:3000/admin/orders.

## Editing content

Nothing is hardcoded in components — two files are the whole "admin panel":

- **`src/content/site.ts`** — every homepage headline, the statement/story/
  details/lookbook copy, nav labels, announcement bar, footer, and every
  named image/video slot (path + placeholder label + tone). Edit copy here.
- **`src/content/catalog.ts`** — the product catalog: name, price, category,
  sizes, colourways, fabric/fit/wash/shipping/returns copy, description and
  bullet details. This is the single source of truth for seeding the
  database — after editing it, run `npm run seed` to push the changes in.
- **`src/content/sizeGuide.ts`** — the measurement charts shown in the size
  guide modal and `/size-guide` page, grouped by fit family (tops / bottoms
  / denim).

## Replacing placeholder photography

Every image on the site is a **named slot**. Until you drop in real
photography, each slot renders an on-brand generated placeholder (dark
gradient + grain + the slot's name) instead of a broken image — so the site
always looks intentional, never broken, while you're waiting on shoot
assets.

**Product photography** — for each product + colourway, drop files at:

```
public/images/products/<product-slug>/<colourway-slug>/front.jpg
public/images/products/<product-slug>/<colourway-slug>/back.jpg
public/images/products/<product-slug>/<colourway-slug>/detail.jpg
public/images/products/<product-slug>/<colourway-slug>/model.jpg
```

e.g. `public/images/products/the-past-is-over-long-sleeve/washed-black/front.jpg`.
Slugs come from `src/content/catalog.ts`. `.jpg`, `.jpeg`, `.png` and
`.webp` are all recognised — no code changes needed, the placeholder is
replaced automatically the next time the page renders.

**Site imagery** (hero, campaign, story, details grid, lookbook) — the exact
path for each slot is listed next to it in `src/content/site.ts` (the
`path` field, relative to `public/`). Drop a file at `public/<path>.jpg`
(or `.png` / `.webp`).

**Video** — `public/videos/hero.mp4` and `public/videos/campaign-cinematic.mp4`
play automatically (muted, looped) in place of the hero/cinematic still
images if present.

## What needs your own accounts

**Stripe (payments, including Apple Pay & Google Pay).** Create a Stripe
account, grab your test keys from the dashboard, and put them in `.env`:

```
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

Without real keys, checkout still runs end-to-end and saves the order as
pending — it just tells you payments aren't configured yet instead of
charging a card. The Payment Element shows Apple Pay and Google Pay wallet
buttons automatically, but only once: (a) you're on a real HTTPS domain,
(b) that domain is registered under Settings → Payment methods → Apple Pay
in the Stripe dashboard, and (c) the person checking out is on a
device/browser with that wallet set up. None of that can be done from code.

For real payment confirmation, set a webhook in the Stripe dashboard
pointing at `/api/webhook` for the `payment_intent.succeeded` event, and put
its signing secret in `STRIPE_WEBHOOK_SECRET`.

**Hosting + domain.** Deploys cleanly to Vercel (`vercel deploy`) or any
Node host. You'll want a production database too — Vercel Postgres, Neon,
or similar; swap `DATABASE_URL` and Prisma's `provider` in
`prisma/schema.prisma` accordingly.

**Email capture.** The homepage signup form confirms in-UI but isn't wired
to a provider yet — point `src/components/EmailSignup.tsx`'s submit handler
at Klaviyo, Mailchimp, or whichever ESP you use.

## Site map

- `/` — homepage (hero campaign, statement, cinematic section, shop grid,
  story, details grid, lookbook, email signup)
- `/shop`, `/collection/outgrown` — full editorial product grid with
  category filters
- `/product/[slug]` — product page (gallery, colourways, sizing, add to
  cart / buy now, accordions, sticky mobile add-to-cart)
- `/cart` — full cart page (a slide-out cart drawer is also available from
  the header on every page)
- `/checkout`, `/checkout/success` — Stripe checkout flow
- `/story`, `/size-guide`, `/account` — supporting pages
- `/admin/orders` — plain order list (also served as JSON at `/api/orders`
  for a fulfillment tool)

## Notes

- Cart state lives in `localStorage` on the client (see
  `src/components/CartProvider.tsx`); each line is keyed by product + size +
  colourway, so the same product in two sizes shows as two lines.
- Order totals are recalculated server-side from the database in
  `src/app/api/checkout/route.ts`, never trusted from the client.
- Scroll-reveal animations degrade gracefully — content is fully visible
  with JavaScript disabled (see the `<noscript>` override in
  `src/app/layout.tsx`) and respects `prefers-reduced-motion`.
- `npm audit` will flag Next.js — this app is pinned to `14.2.35`, the
  latest patch on the 14.x line (Next.js's own security-update track). The
  remaining flagged advisories only have fixes on Next 16, which is a major
  App Router upgrade outside the scope of this build; revisit that
  separately when you're ready to test against it.
- There's no Shop Pay here — it's a Shopify-only payment method and can't
  run on a non-Shopify site.
