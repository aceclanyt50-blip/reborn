import type { Product, Colorway } from "@prisma/client";
import { productImage } from "@/lib/images";
import type { ProductCardData } from "@/components/ProductCard";

export type ProductWithColorways = Product & { colorways: Colorway[] };

export function parseJsonArray(value: string | null | undefined): string[] {
  if (!value) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Server-only: resolves each colorway's front/back image (real photo or placeholder). */
export function toProductCardData(product: ProductWithColorways): ProductCardData {
  const colorways = [...product.colorways]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => ({
      name: c.name,
      slug: c.slug,
      swatchHex: c.swatchHex,
      front: productImage(product.slug, c.slug, "front", `${product.name} — ${c.name} — FRONT`, toneFromHex(c.swatchHex)),
      back: productImage(product.slug, c.slug, "back", `${product.name} — ${c.name} — BACK`, toneFromHex(c.swatchHex)),
    }));

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    priceCents: product.priceCents,
    currency: product.currency,
    sizes: parseJsonArray(product.sizes),
    colorways,
  };
}

export type ProductDetailColorway = {
  name: string;
  slug: string;
  swatchHex: string;
  images: { front: string; back: string; detail: string; model: string };
};

export type ProductDetailData = {
  id: string;
  slug: string;
  name: string;
  subtitle: string | null;
  category: string;
  priceCents: number;
  currency: string;
  description: string;
  fabric: string | null;
  fit: string | null;
  wash: string | null;
  shippingInfo: string | null;
  returnsInfo: string | null;
  sizes: string[];
  details: string[];
  inventory: number;
  colorways: ProductDetailColorway[];
};

/** Server-only: resolves the full image set (front/back/detail/model) per colorway. */
export function toProductDetailData(product: ProductWithColorways): ProductDetailData {
  const colorways = [...product.colorways]
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((c) => {
      const tone = toneFromHex(c.swatchHex);
      return {
        name: c.name,
        slug: c.slug,
        swatchHex: c.swatchHex,
        images: {
          front: productImage(product.slug, c.slug, "front", `${product.name} — ${c.name} — FRONT`, tone),
          back: productImage(product.slug, c.slug, "back", `${product.name} — ${c.name} — BACK`, tone),
          detail: productImage(product.slug, c.slug, "detail", `${product.name} — ${c.name} — DETAIL`, tone),
          model: productImage(product.slug, c.slug, "model", `${product.name} — ${c.name} — ON MODEL`, tone),
        },
      };
    });

  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    subtitle: product.subtitle,
    category: product.category,
    priceCents: product.priceCents,
    currency: product.currency,
    description: product.description,
    fabric: product.fabric,
    fit: product.fit,
    wash: product.wash,
    shippingInfo: product.shippingInfo,
    returnsInfo: product.returnsInfo,
    sizes: parseJsonArray(product.sizes),
    details: parseJsonArray(product.details),
    inventory: product.inventory,
    colorways,
  };
}

/** Best-effort mapping from a colorway's swatch hex to a placeholder tone family. */
export function toneFromHex(hex: string): "black" | "charcoal" | "grey" | "navy" | "brown" | "olive" | "bone" {
  const h = hex.toLowerCase();
  const table: Record<string, ReturnType<typeof toneFromHex>> = {
    "#1c1b19": "black",
    "#26241f": "black",
    "#3a3a3a": "charcoal",
    "#9a988f": "grey",
    "#8a877f": "grey",
    "#1b2230": "navy",
    "#5a4632": "brown",
    "#5c5b3f": "olive",
    "#e9e3d3": "bone",
  };
  return table[h] ?? "charcoal";
}
