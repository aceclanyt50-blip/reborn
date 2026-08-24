// Site-wide editable content for REBORN. — THE OUTGROWN COLLECTION.
//
// This is the "admin panel" for a codebase that isn't on Shopify: every
// headline, section of copy, and named image/video slot on the homepage
// lives here as plain data. Edit this file to change copy; drop files into
// the paths named below to replace placeholder imagery (see src/lib/images.ts).

import type { PlaceholderTone } from "@/lib/images";

type ImageSlot = {
  /** Path under /public, without extension. Drop a .jpg/.png/.webp there. */
  path: string;
  /** Placeholder label shown until a real file exists at `path`. */
  label: string;
  tone: PlaceholderTone;
};

export const site = {
  brand: "REBORN.",
  tagline: "EVERY VERSION HAD TO DIE.",

  nav: {
    left: [{ label: "SHOP", href: "/shop" }],
    center: [{ label: "THE OUTGROWN COLLECTION", href: "/collection/outgrown" }],
    right: [{ label: "STORY", href: "/story" }],
  },

  announcement:
    "FREE SHIPPING ON ORDERS OVER £120 — THE OUTGROWN COLLECTION IS LIVE NOW",

  hero: {
    eyebrow: "THE OUTGROWN COLLECTION",
    headline: "REBORN.",
    quote: "EVERY VERSION HAD TO DIE.",
    primaryCta: { label: "SHOP THE COLLECTION", href: "/collection/outgrown" },
    secondaryCta: { label: "EXPLORE THE STORY", href: "/story" },
    image: {
      path: "images/hero/campaign",
      label: "REBORN. — CAMPAIGN HERO",
      tone: "black",
    } satisfies ImageSlot,
    /** public/videos/hero.mp4 — if present, plays muted/looped behind the hero instead of the still image. */
    video: "hero",
  },

  statement: {
    eyebrow: "THE OUTGROWN STATEMENT",
    headline: "YOU OUTGROW THE VERSION OF YOU\nTHAT WAS NEVER MEANT TO LAST.",
    body: "THE OUTGROWN COLLECTION isn't a season — it's a shedding. Every piece is built for the space between who you were and who you're becoming: the old mindset, the old habits, the old ceiling you kept mistaking for the sky. Nothing here is designed to be kept forever. It's designed to be worn until it's done its job, and then outgrown too.",
  },

  cinematic: {
    image: {
      path: "images/campaign/cinematic",
      label: "CAMPAIGN FILM STILL",
      tone: "charcoal",
    } satisfies ImageSlot,
    /** public/videos/campaign-cinematic.mp4 */
    video: "campaign-cinematic",
    caption: "SHOT ON FILM. THE OUTGROWN COLLECTION, PART I.",
  },

  shop: {
    eyebrow: "SHOP THE COLLECTION",
    headline: "THE OUTGROWN COLLECTION",
    description:
      "Nine pieces built around one idea: growth requires something to die first. Heavyweight fabrics, garment washing, and construction meant to age — not just survive.",
  },

  story: {
    eyebrow: "THE STORY",
    headline: "EVERY VERSION HAD TO DIE.",
    paragraphs: [
      "REBORN. started with a question nobody answers honestly: what did you have to let go of to become who you are right now?",
      "Not the highlight-reel version. The actual one — the habits that stopped serving you, the identity you built to survive a room you don't stand in anymore, the limits you inherited instead of chose.",
      "THE OUTGROWN COLLECTION is what that looks like in fabric. Heavyweight cotton that gets softer the more it's worn. Washes that fade on purpose. Fits cut loose enough to move in, because becoming someone new isn't a static pose.",
      "You don't get to keep every version of yourself. REBORN. is for the ones who let the old one go anyway.",
    ],
    image: {
      path: "images/story/story",
      label: "THE STORY — EDITORIAL",
      tone: "olive",
    } satisfies ImageSlot,
  },

  details: {
    eyebrow: "THE DETAILS",
    headline: "BUILT TO BE FELT, NOT JUST SEEN.",
    items: [
      { key: "fabric", label: "FABRIC", tone: "charcoal" },
      { key: "stitching", label: "STITCHING", tone: "grey" },
      { key: "print", label: "PRINT", tone: "black" },
      { key: "labels", label: "LABELS", tone: "brown" },
      { key: "wash", label: "WASH", tone: "navy" },
      { key: "hardware", label: "HARDWARE", tone: "olive" },
      { key: "packaging", label: "PACKAGING", tone: "bone" },
    ] as { key: string; label: string; tone: PlaceholderTone }[],
  },

  lookbook: {
    eyebrow: "CAMPAIGN",
    headline: "THE LOOKBOOK",
    description: "THE OUTGROWN COLLECTION, worn.",
    images: [
      { path: "images/lookbook/01", label: "LOOKBOOK — 01", tone: "black" } satisfies ImageSlot,
      { path: "images/lookbook/02", label: "LOOKBOOK — 02", tone: "charcoal" } satisfies ImageSlot,
      { path: "images/lookbook/03", label: "LOOKBOOK — 03", tone: "navy" } satisfies ImageSlot,
      { path: "images/lookbook/04", label: "LOOKBOOK — 04", tone: "olive" } satisfies ImageSlot,
      { path: "images/lookbook/05", label: "LOOKBOOK — 05", tone: "brown" } satisfies ImageSlot,
      { path: "images/lookbook/06", label: "LOOKBOOK — 06", tone: "bone" } satisfies ImageSlot,
    ],
  },

  emailSignup: {
    headline: "OUTGROW THE OLD VERSION.",
    subtext: "Get first access to new drops, limited pieces and REBORN. releases.",
  },

  footer: {
    description:
      "REBORN. is a premium streetwear label built around one idea — every version of you had to die for this one to exist.",
    columns: [
      {
        title: "SHOP",
        links: [
          { label: "The Outgrown Collection", href: "/collection/outgrown" },
          { label: "All Products", href: "/shop" },
          { label: "New Arrivals", href: "/shop?sort=new" },
        ],
      },
      {
        title: "HELP",
        links: [
          { label: "Size Guide", href: "/size-guide" },
          { label: "Shipping", href: "/story#shipping" },
          { label: "Returns", href: "/story#returns" },
          { label: "Contact", href: "mailto:hello@reborn.com" },
        ],
      },
      {
        title: "REBORN.",
        links: [
          { label: "Our Story", href: "/story" },
          { label: "Orders", href: "/admin/orders" },
        ],
      },
    ],
    legal: `© ${new Date().getFullYear()} REBORN. All rights reserved.`,
  },
} as const;
