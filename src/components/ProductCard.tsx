"use client";

import { useState } from "react";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/components/CartProvider";
import { PlusIcon } from "@/components/icons";

export type ProductCardColorway = {
  name: string;
  slug: string;
  swatchHex: string;
  front: string;
  back: string;
};

export type ProductCardData = {
  id: string;
  slug: string;
  name: string;
  subtitle?: string | null;
  priceCents: number;
  currency: string;
  sizes: string[];
  colorways: ProductCardColorway[];
};

export function ProductCard({ product, priority = false }: { product: ProductCardData; priority?: boolean }) {
  const { addItem } = useCart();
  const [colorwayIndex, setColorwayIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [quickAddOpen, setQuickAddOpen] = useState(false);
  const [added, setAdded] = useState(false);

  const colorway = product.colorways[colorwayIndex] ?? product.colorways[0];
  const showBack = hovered && !quickAddOpen;

  const handleQuickAdd = (size: string) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      title: product.name,
      priceCents: product.priceCents,
      size,
      colorwayName: colorway.name,
      colorwaySlug: colorway.slug,
      image: colorway.front,
    });
    setAdded(true);
    setQuickAddOpen(false);
    setTimeout(() => setAdded(false), 1600);
  };

  return (
    <div
      className="group relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        setQuickAddOpen(false);
      }}
    >
      <Link href={`/product/${product.slug}`} className="relative block aspect-[4/5] w-full overflow-hidden bg-surface">
        <img
          src={colorway.front}
          alt={`${product.name} — ${colorway.name}`}
          loading={priority ? "eager" : "lazy"}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showBack ? "opacity-0" : "opacity-100"
          }`}
        />
        <img
          src={colorway.back}
          alt=""
          aria-hidden
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            showBack ? "opacity-100" : "opacity-0"
          }`}
        />
      </Link>

      {/* quick add */}
      <div className="absolute inset-x-0 bottom-0 hidden md:block">
        {quickAddOpen ? (
          <div className="flex flex-wrap gap-1.5 bg-ink/90 p-3 backdrop-blur-sm">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => handleQuickAdd(size)}
                className="border border-bone/40 px-2.5 py-1.5 text-[10px] tracking-wide text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
              >
                {size}
              </button>
            ))}
          </div>
        ) : (
          <button
            onClick={() => setQuickAddOpen(true)}
            className={`flex w-full items-center justify-center gap-2 bg-ink/85 py-3 text-[10px] tracking-wide2 text-bone backdrop-blur-sm transition-opacity duration-300 ${
              hovered ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <PlusIcon className="h-3 w-3" /> QUICK ADD
          </button>
        )}
      </div>

      {added && (
        <div className="absolute inset-x-0 bottom-0 bg-bone py-3 text-center text-[10px] tracking-wide2 text-ink">
          ADDED TO BAG
        </div>
      )}

      <div className="mt-3 flex items-start justify-between gap-2">
        <Link href={`/product/${product.slug}`} className="min-w-0">
          <p className="truncate text-[11px] tracking-wide2 text-bone sm:text-xs">{product.name}</p>
          {product.subtitle && <p className="mt-1 text-[11px] text-muted">{product.subtitle}</p>}
        </Link>
        <p className="shrink-0 text-[11px] text-bone sm:text-xs">
          {formatPrice(product.priceCents, product.currency.toUpperCase())}
        </p>
      </div>

      {product.colorways.length > 1 && (
        <div className="mt-2 flex items-center gap-1.5">
          {product.colorways.map((c, i) => (
            <button
              key={c.slug}
              aria-label={c.name}
              onClick={(e) => {
                e.preventDefault();
                setColorwayIndex(i);
              }}
              className={`h-3.5 w-3.5 rounded-full border transition-all ${
                i === colorwayIndex ? "border-bone scale-110" : "border-transparent"
              }`}
              style={{ backgroundColor: c.swatchHex }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
