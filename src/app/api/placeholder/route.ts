import { NextRequest } from "next/server";

// Generates an on-brand SVG placeholder for any image slot that hasn't had
// real photography dropped in yet (see src/lib/images.ts). Kept as a route
// rather than static files so every slot gets a correctly-labelled,
// correctly-proportioned placeholder without shipping dozens of assets.

const TONES: Record<string, { base: string; deep: string; ink: string }> = {
  black: { base: "#1c1b19", deep: "#0a0a0a", ink: "#F2F0EA" },
  charcoal: { base: "#4a4a48", deep: "#2a2a28", ink: "#F2F0EA" },
  grey: { base: "#9a988f", deep: "#6b6b62", ink: "#0A0A0A" },
  navy: { base: "#242c3d", deep: "#141924", ink: "#F2F0EA" },
  brown: { base: "#6b5642", deep: "#3f3324", ink: "#F2F0EA" },
  olive: { base: "#6c6b4c", deep: "#3f3e2b", ink: "#F2F0EA" },
  bone: { base: "#e9e3d3", deep: "#cfc7b0", ink: "#0A0A0A" },
};

const RATIOS: Record<string, { w: number; h: number }> = {
  portrait: { w: 1000, h: 1250 },
  square: { w: 1000, h: 1000 },
  landscape: { w: 1500, h: 1000 },
  wide: { w: 1920, h: 1080 },
};

function escapeXml(s: string) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function wrapLabel(label: string, maxCharsPerLine: number): string[] {
  const words = label.toUpperCase().split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxCharsPerLine && current) {
      lines.push(current);
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const label = searchParams.get("label") || "REBORN.";
  const tone = TONES[searchParams.get("tone") || "charcoal"] || TONES.charcoal;
  const ratio = RATIOS[searchParams.get("ratio") || "portrait"] || RATIOS.portrait;

  const { w, h } = ratio;
  const lines = wrapLabel(label, w > h ? 34 : 20);
  const fontSize = Math.round(w * 0.028);
  const lineHeight = fontSize * 1.35;
  const startY = h / 2 - ((lines.length - 1) * lineHeight) / 2;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${tone.base}" />
      <stop offset="100%" stop-color="${tone.deep}" />
    </linearGradient>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise" />
      <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.045 0" />
    </filter>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#bg)" />
  <rect width="${w}" height="${h}" filter="url(#grain)" />
  <rect x="${w * 0.04}" y="${h * 0.04}" width="${w * 0.92}" height="${h * 0.92}" fill="none" stroke="${tone.ink}" stroke-opacity="0.18" stroke-width="1.5" />
  <text x="${w * 0.07}" y="${h * 0.09}" font-family="Helvetica, Arial, sans-serif" font-size="${w * 0.018}" letter-spacing="${w * 0.003}" fill="${tone.ink}" fill-opacity="0.55">REBORN.</text>
  <text x="50%" y="${startY}" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-weight="700" font-size="${fontSize}" letter-spacing="${fontSize * 0.08}" fill="${tone.ink}" fill-opacity="0.82">
    ${lines
      .map(
        (line, i) =>
          `<tspan x="50%" dy="${i === 0 ? 0 : lineHeight}">${escapeXml(line)}</tspan>`
      )
      .join("")}
  </text>
  <text x="${w * 0.07}" y="${h * 0.955}" font-family="Helvetica, Arial, sans-serif" font-size="${w * 0.014}" letter-spacing="${w * 0.002}" fill="${tone.ink}" fill-opacity="0.4">IMAGE SLOT — REPLACE IN /public</text>
</svg>`;

  return new Response(svg, {
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
