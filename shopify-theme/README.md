# REBORN. — Shopify theme

A production Shopify Online Store 2.0 theme for REBORN. — THE OUTGROWN
COLLECTION. Pure Liquid + vanilla CSS/JS, no React/Next.js, no local
database, no Stripe — Shopify is the real commerce backend end to end
(products, variants, inventory, prices, collections, discounts, shipping,
tax, customers, orders, checkout).

See the chat response this theme was delivered in for the full setup
guide and testing checklist. Quick reference:

## Required content setup in Shopify Admin

1. **Products** — create each product with two options named exactly
   `Colour` (or `Color`) and `Size`, in that order or either order — the
   theme detects both automatically. Set **Type** to one of `Hoodie`,
   `Long Sleeve`, `Tee`/`T-Shirt`, `Sweatshirt`/`Sweat`, `Shorts`, `Pants`,
   or `Denim`/`Jorts` to get the matching size chart automatically.
2. **Image alt text convention** — for a multi-image gallery per colourway
   (front/back/detail/model), name each image's alt text starting with the
   exact colourway value, e.g. `Washed Black — front`. The product page
   gallery filters to images whose alt text contains the selected colour.
   Without this, the gallery just shows all product images.
3. **Metafields** — create these under Settings → Custom data → Products,
   namespace `reborn`: `fabric`, `fit`, `wash`, `shipping`, `returns` (all
   single-line or multi-line text). Populate per product for the extra
   accordions on the product page.
4. **Collections** — create "THE OUTGROWN COLLECTION" (or however you
   name it), add products, then select it in Theme Editor → Homepage →
   "Shop the collection" section, and set it as the collection for your
   `/collections/<handle>` page (uses the default `collection.json`
   template automatically).
5. **Navigation** — build your menu under Online Store → Navigation, then
   pick it in Theme Editor → Header → "Navigation menu".
6. **Pages** — create a Page titled "Story", assign template `page.story`;
   create a Page titled "Size Guide", assign template `page.size-guide`.
7. **Theme settings** — Theme Editor → Theme settings for colours,
   typography, cart behaviour, announcement bar, free shipping threshold,
   social links, favicon, analytics IDs.

## Structure

```
layout/theme.liquid          Page shell — head, fonts, cart drawer, analytics
templates/*.json             Route → section assembly
sections/                    Editable page building blocks (all have {% schema %})
snippets/                    Reusable partials (product-card, cart-line, icons, placeholder…)
assets/theme.css             Whole design system, one file, no build step
assets/theme.js              Global: nav, search, cart (real Ajax Cart API)
assets/product-form.js       Product page: real variant matching, add to cart
config/settings_schema.json  Theme settings definitions
locales/en.default.json      All UI strings
```
