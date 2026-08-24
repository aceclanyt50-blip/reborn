"use client";

import { useMemo, useState } from "react";
import { ProductCard, type ProductCardData } from "@/components/ProductCard";

type Item = ProductCardData & { category: string };

const CATEGORY_LABELS: Record<string, string> = {
  hoodies: "HOODIES",
  "long-sleeve": "LONG SLEEVE",
  tees: "TEES",
  sweats: "SWEATS",
  shorts: "SHORTS",
  denim: "JORTS",
  pants: "PANTS",
  hats: "HATS",
  accessories: "ACCESSORIES",
};

export function CollectionGrid({ products }: { products: Item[] }) {
  const [active, setActive] = useState<string>("all");

  const categories = useMemo(() => {
    const seen = new Set<string>();
    for (const p of products) seen.add(p.category);
    return Array.from(seen);
  }, [products]);

  const filtered = active === "all" ? products : products.filter((p) => p.category === active);

  return (
    <div>
      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        <button
          onClick={() => setActive("all")}
          className={`shrink-0 whitespace-nowrap border px-4 py-2 text-[11px] tracking-wide2 transition-colors ${
            active === "all" ? "border-bone bg-bone text-ink" : "border-hairline text-bone hover:border-bone/60"
          }`}
        >
          ALL
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`shrink-0 whitespace-nowrap border px-4 py-2 text-[11px] tracking-wide2 transition-colors ${
              active === cat ? "border-bone bg-bone text-ink" : "border-hairline text-bone hover:border-bone/60"
            }`}
          >
            {CATEGORY_LABELS[cat] ?? cat.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-4 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
      </div>

      {filtered.length === 0 && <p className="mt-10 text-xs text-muted">No pieces in this category yet.</p>}
    </div>
  );
}
