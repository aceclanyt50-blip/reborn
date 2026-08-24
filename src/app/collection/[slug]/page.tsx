import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { prisma } from "@/lib/db";
import { toProductCardData } from "@/lib/products";
import { CollectionGrid } from "@/components/CollectionGrid";
import { FadeIn } from "@/components/FadeIn";

export const dynamic = "force-dynamic";

const COLLECTIONS: Record<string, { title: string; description: string }> = {
  outgrown: {
    title: "THE OUTGROWN COLLECTION",
    description:
      "Nine pieces built around one idea: growth requires something to die first. Heavyweight fabrics, garment washing, and construction meant to age — not just survive.",
  },
};

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const collection = COLLECTIONS[params.slug];
  if (!collection) return {};
  return { title: `${collection.title} — REBORN.`, description: collection.description };
}

export default async function CollectionPage({ params }: { params: { slug: string } }) {
  const collection = COLLECTIONS[params.slug];
  if (!collection) notFound();

  const products = await prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
    include: { colorways: true },
  });
  const cards = products.map((p) => ({ ...toProductCardData(p), category: p.category }));

  return (
    <div className="mx-auto max-w-content px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:px-10">
      <FadeIn className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">{collection.title}</h1>
        <p className="mt-4 text-sm text-muted sm:text-base">{collection.description}</p>
      </FadeIn>

      <div className="mt-12">
        <CollectionGrid products={cards} />
      </div>
    </div>
  );
}
