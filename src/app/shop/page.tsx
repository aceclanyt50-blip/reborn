import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { toProductCardData } from "@/lib/products";
import { CollectionGrid } from "@/components/CollectionGrid";
import { FadeIn } from "@/components/FadeIn";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop All — REBORN.",
  description: "Every piece from REBORN. — THE OUTGROWN COLLECTION.",
};

export default async function ShopPage() {
  const products = await prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
    include: { colorways: true },
  });
  const cards = products.map((p) => ({ ...toProductCardData(p), category: p.category }));

  return (
    <div className="mx-auto max-w-content px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-10">
      <FadeIn className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">SHOP ALL</h1>
        <p className="mt-4 text-sm text-muted sm:text-base">Every piece from THE OUTGROWN COLLECTION.</p>
      </FadeIn>

      <div className="mt-12">
        <CollectionGrid products={cards} />
      </div>
    </div>
  );
}
