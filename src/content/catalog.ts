// THE OUTGROWN COLLECTION — canonical product catalog.
//
// This is the single source of truth for seeding the store database
// (see prisma/seed.ts). Edit copy, prices, sizes and colorways here,
// then run `npm run seed` to push the changes into the database.
//
// Image paths are never listed per-product — they're derived by convention
// in src/lib/images.ts from `slug` and each colorway's `slug`:
//
//   public/images/products/<slug>/<colorway-slug>/front.jpg
//   public/images/products/<slug>/<colorway-slug>/back.jpg
//   public/images/products/<slug>/<colorway-slug>/detail.jpg
//   public/images/products/<slug>/<colorway-slug>/model.jpg
//
// Drop real photography into those paths (any of .jpg/.jpeg/.png/.webp) and
// it replaces the on-brand placeholder automatically — no code changes.

export type CatalogColorway = {
  name: string;
  slug: string;
  swatchHex: string;
};

export type CatalogProduct = {
  slug: string;
  name: string;
  subtitle?: string;
  category: string;
  priceCents: number;
  description: string;
  fabric?: string;
  fit?: string;
  wash?: string;
  shippingInfo?: string;
  returnsInfo?: string;
  sizes: string[];
  details?: string[];
  featured?: boolean;
  sortOrder: number;
  inventory: number;
  colorways: CatalogColorway[];
};

const STANDARD_SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

const SHIPPING_INFO =
  "Dispatched within 2–4 business days. Free standard shipping on orders over £120. Express and international options at checkout.";

const RETURNS_INFO =
  "Returns accepted within 14 days of delivery, unworn and with tags attached. Final sale on accessories and hats. See our returns portal for prepaid labels.";

export const catalog: CatalogProduct[] = [
  {
    slug: "the-outgrown-hoodie",
    name: "THE OUTGROWN HOODIE",
    subtitle: "Heavyweight fleece",
    category: "hoodies",
    priceCents: 9800,
    featured: true,
    sortOrder: 1,
    inventory: 60,
    description:
      "Built heavy, worn soft. The Outgrown Hoodie is cut for the version of you that's already moved on — dropped shoulder, boxy body, a hood deep enough to disappear into. Garment washed for a lived-in hand feel from the first wear.",
    fabric: "100% cotton, 420 GSM heavyweight fleece, brushed interior.",
    fit: "Oversized / boxy fit. Model is 6'1\" wearing a size M.",
    wash: "Garment washed. Machine wash cold, inside out. Do not tumble dry high.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "Dropped shoulder seam, boxy body",
      "Double-lined hood with flat drawcords",
      "Tonal REBORN. embroidery at chest",
      "Kangaroo pocket, ribbed cuffs and hem",
      "Garment washed for vintage fade",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Washed Charcoal", slug: "washed-charcoal", swatchHex: "#3a3a3a" },
      { name: "Midnight Navy", slug: "midnight-navy", swatchHex: "#1b2230" },
    ],
  },
  {
    slug: "the-past-is-over-long-sleeve",
    name: "THE PAST IS OVER. LONG SLEEVE",
    subtitle: "Graphic long sleeve",
    category: "long-sleeve",
    priceCents: 6800,
    featured: true,
    sortOrder: 2,
    inventory: 80,
    description:
      "A figure, seated, reading the REBORN. broadsheet — the old self getting the news that it's over. Screen printed by hand and sunk into heavyweight jersey, then washed until the print looks like it's always been there.",
    fabric: "100% cotton, 280–320 GSM heavyweight jersey.",
    fit: "Relaxed / slightly boxy fit. Model is 6'0\" wearing a size M.",
    wash: "Garment washed with a vintage fade and a slight distressed finish. Machine wash cold, inside out.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "Water-based screen print, sunk into fabric rather than sitting on top",
      "Exposed overlock stitching at seams",
      "Garment washed for vintage fade + slight distressed finish",
      "Ribbed crew neck, dropped shoulder",
      "Relaxed / slightly boxy fit",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Washed Grey", slug: "washed-grey", swatchHex: "#8a877f" },
      { name: "Midnight Navy", slug: "midnight-navy", swatchHex: "#1b2230" },
      { name: "Vintage Off-White", slug: "vintage-off-white", swatchHex: "#e9e3d3" },
    ],
  },
  {
    slug: "outgrown-t-shirt",
    name: "OUTGROWN T-SHIRT",
    subtitle: "Heavyweight tee",
    category: "tees",
    priceCents: 4800,
    featured: true,
    sortOrder: 3,
    inventory: 100,
    description:
      "The everyday piece. Heavyweight cotton, boxy through the body, cropped enough at the sleeve to feel deliberate. No noise — just the mark of something that already died to become this.",
    fabric: "100% cotton, 240 GSM heavyweight jersey.",
    fit: "Boxy fit. Model is 6'1\" wearing a size M.",
    wash: "Garment washed. Machine wash cold, inside out.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "Heavyweight 240 GSM cotton jersey",
      "Boxy body, straight hem",
      "Tonal chest print, sunk into fabric",
      "Garment washed for vintage fade",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Vintage Off-White", slug: "vintage-off-white", swatchHex: "#e9e3d3" },
      { name: "Faded Grey", slug: "faded-grey", swatchHex: "#9a988f" },
    ],
  },
  {
    slug: "outgrown-sweat",
    name: "OUTGROWN SWEAT",
    subtitle: "Crewneck sweatshirt",
    category: "sweats",
    priceCents: 8800,
    sortOrder: 4,
    inventory: 55,
    description:
      "A crewneck built for the in-between seasons — the ones where you're not who you were but not yet who you're becoming. Heavy loopback fleece, dropped shoulder, ribbed everywhere it needs to hold its shape.",
    fabric: "100% cotton, 400 GSM loopback fleece.",
    fit: "Oversized fit. Model is 6'1\" wearing a size M.",
    wash: "Garment washed. Machine wash cold, inside out.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "400 GSM loopback fleece",
      "Dropped shoulder, ribbed crew neck",
      "Tonal embroidery at chest",
      "Ribbed cuffs and hem",
    ],
    colorways: [
      { name: "Washed Charcoal", slug: "washed-charcoal", swatchHex: "#3a3a3a" },
      { name: "Earth Brown", slug: "earth-brown", swatchHex: "#5a4632" },
      { name: "Washed Olive", slug: "washed-olive", swatchHex: "#5c5b3f" },
    ],
  },
  {
    slug: "outgrown-shorts",
    name: "OUTGROWN SHORTS",
    subtitle: "Heavyweight sweatshorts",
    category: "shorts",
    priceCents: 5800,
    sortOrder: 5,
    inventory: 50,
    description:
      "Fleece shorts cut long and relaxed, built off the same block as the sweat. For the days you're shedding weight you don't need to carry anymore.",
    fabric: "100% cotton, 360 GSM fleece.",
    fit: "Relaxed fit, above-the-knee length. Model is 6'1\" wearing a size M.",
    wash: "Garment washed. Machine wash cold, inside out.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "360 GSM fleece",
      "Elasticated waistband with internal drawcord",
      "Side seam pockets",
      "Tonal leg print",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Faded Grey", slug: "faded-grey", swatchHex: "#9a988f" },
    ],
  },
  {
    slug: "outgrown-jorts",
    name: "JORTS",
    subtitle: "Washed denim shorts",
    category: "denim",
    priceCents: 7500,
    sortOrder: 6,
    inventory: 40,
    description:
      "Rigid denim, stonewashed until it gives up its structure. Cut wide, hemmed raw. The kind of piece that looks like it's already survived a version of you.",
    fabric: "100% cotton denim, 13oz.",
    fit: "Relaxed / wide fit. Model is 6'1\" wearing a size 32.",
    wash: "Stonewashed with tonal whiskering. Machine wash cold, inside out, separately.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: ["28", "30", "32", "34", "36", "38"],
    details: [
      "13oz rigid cotton denim, stonewashed",
      "Raw hem finish",
      "Five-pocket construction",
      "Tonal REBORN. leather patch",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#26241f" },
      { name: "Vintage Off-White", slug: "vintage-off-white", swatchHex: "#e9e3d3" },
    ],
  },
  {
    slug: "outgrown-pants",
    name: "OUTGROWN PANTS",
    subtitle: "Heavyweight fleece pants",
    category: "pants",
    priceCents: 8200,
    sortOrder: 7,
    inventory: 45,
    description:
      "Straight through the leg, heavy in the hand, tapered just enough at the ankle to stack right. Built to be worn until they're softer than anything else in the rotation.",
    fabric: "100% cotton, 380 GSM fleece.",
    fit: "Relaxed / tapered fit. Model is 6'1\" wearing a size M.",
    wash: "Garment washed. Machine wash cold, inside out.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: STANDARD_SIZES,
    details: [
      "380 GSM fleece",
      "Elasticated waist with internal drawcord",
      "Tapered ankle with ribbed cuff",
      "Side seam and back pockets",
    ],
    colorways: [
      { name: "Washed Charcoal", slug: "washed-charcoal", swatchHex: "#3a3a3a" },
      { name: "Midnight Navy", slug: "midnight-navy", swatchHex: "#1b2230" },
    ],
  },
  {
    slug: "outgrown-cap",
    name: "OUTGROWN CAP",
    subtitle: "Washed six-panel cap",
    category: "hats",
    priceCents: 3800,
    sortOrder: 8,
    inventory: 70,
    description:
      "A low-profile six-panel, garment washed to match the rest of the collection and finished with a tonal embroidered mark. One size, adjustable strap.",
    fabric: "100% cotton twill, garment washed.",
    fit: "One size. Adjustable strap with tonal buckle.",
    wash: "Garment washed. Spot clean only.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: RETURNS_INFO,
    sizes: ["ONE SIZE"],
    details: [
      "Washed cotton twill, six-panel construction",
      "Tonal embroidered mark at front",
      "Adjustable strap, tonal buckle",
    ],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Earth Brown", slug: "earth-brown", swatchHex: "#5a4632" },
      { name: "Vintage Off-White", slug: "vintage-off-white", swatchHex: "#e9e3d3" },
    ],
  },
  {
    slug: "outgrown-accessories",
    name: "OUTGROWN ACCESSORIES",
    subtitle: "Patch + pin set",
    category: "accessories",
    priceCents: 2400,
    sortOrder: 9,
    inventory: 90,
    description:
      "Small marks for the version of you that's already gone. A woven patch and enamel pin, packaged together — enough to leave a trace without saying too much.",
    fabric: "Woven patch, enamel pin, brass hardware.",
    fit: "One size.",
    wash: "N/A.",
    shippingInfo: SHIPPING_INFO,
    returnsInfo: "Final sale — accessories cannot be returned or exchanged.",
    sizes: ["ONE SIZE"],
    details: ["Woven patch, iron-on backing", "Hard enamel pin, brass finish", "Packaged in a bone card sleeve"],
    colorways: [
      { name: "Washed Black", slug: "washed-black", swatchHex: "#1c1b19" },
      { name: "Vintage Off-White", slug: "vintage-off-white", swatchHex: "#e9e3d3" },
    ],
  },
];
