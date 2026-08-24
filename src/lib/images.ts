// Image slot resolution for THE OUTGROWN COLLECTION.
//
// Every image on the site resolves through here. If a real file exists at
// the documented path under /public, it's used. Otherwise an on-brand SVG
// placeholder is generated on the fly (see /api/placeholder) so the site
// never shows a broken image while you're waiting on photography.
//
// TO REPLACE A PLACEHOLDER: drop a .jpg / .jpeg / .png / .webp file at the
// path named in the comment above each call site. No code changes needed.

import fs from "node:fs";
import path from "node:path";

const PUBLIC_DIR = path.join(process.cwd(), "public");
const EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

export function resolveUploadedImage(relativePath: string): string | null {
  for (const ext of EXTENSIONS) {
    const candidate = `${relativePath}.${ext}`;
    try {
      if (fs.existsSync(path.join(PUBLIC_DIR, candidate))) {
        return `/${candidate}`;
      }
    } catch {
      // fs unavailable (e.g. edge runtime) — fall through to placeholder
    }
  }
  return null;
}

export type PlaceholderTone =
  | "black"
  | "charcoal"
  | "grey"
  | "navy"
  | "brown"
  | "olive"
  | "bone";

export type PlaceholderRatio = "portrait" | "square" | "landscape" | "wide";

export function placeholderUrl(
  label: string,
  tone: PlaceholderTone = "charcoal",
  ratio: PlaceholderRatio = "portrait"
) {
  const params = new URLSearchParams({ label, tone, ratio });
  return `/api/placeholder?${params.toString()}`;
}

/**
 * Product photography slot.
 * Real file path: public/images/products/<slug>/<colorwaySlug>/<slot>.jpg
 */
export function productImage(
  slug: string,
  colorwaySlug: string,
  slot: "front" | "back" | "detail" | "model",
  label: string,
  tone: PlaceholderTone = "charcoal"
) {
  const real = resolveUploadedImage(`images/products/${slug}/${colorwaySlug}/${slot}`);
  if (real) return real;
  const ratio: PlaceholderRatio = slot === "detail" ? "square" : "portrait";
  return placeholderUrl(label, tone, ratio);
}

/**
 * Any other named site image (hero, campaign, lookbook, story, details).
 * Real file path: public/<relativePath>.jpg
 */
export function siteImage(
  relativePath: string,
  label: string,
  tone: PlaceholderTone,
  ratio: PlaceholderRatio
) {
  const real = resolveUploadedImage(relativePath);
  if (real) return real;
  return placeholderUrl(label, tone, ratio);
}

/**
 * Hero / campaign video slot. Real file path: public/videos/<name>.mp4
 * Returns null (no placeholder) if not present — callers should fall back
 * to a still image instead of faking a video.
 */
export function siteVideo(name: string): string | null {
  try {
    if (fs.existsSync(path.join(PUBLIC_DIR, "videos", `${name}.mp4`))) {
      return `/videos/${name}.mp4`;
    }
  } catch {
    // ignore
  }
  return null;
}
