import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

// Lightweight product index for client-side search (see SearchOverlay).
export async function GET() {
  const products = await prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
    select: { slug: true, name: true, subtitle: true, category: true, priceCents: true, currency: true },
  });
  return NextResponse.json({ products });
}
