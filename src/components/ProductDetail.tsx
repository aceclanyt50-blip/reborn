"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ProductDetailData } from "@/lib/products";
import { useCart } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { Gallery } from "@/components/Gallery";
import { AccordionItem } from "@/components/Accordion";
import { SizeGuideModal } from "@/components/SizeGuideModal";
import { sizeChartFor } from "@/content/sizeGuide";

export function ProductDetail({ product }: { product: ProductDetailData }) {
  const { addItem, openCart } = useCart();
  const router = useRouter();

  const [colorwayIndex, setColorwayIndex] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [sizeError, setSizeError] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

  const colorway = product.colorways[colorwayIndex] ?? product.colorways[0];
  const chart = useMemo(() => sizeChartFor(product.category), [product.category]);

  const galleryImages = [
    { src: colorway.images.front, alt: `${product.name} — ${colorway.name} — front` },
    { src: colorway.images.back, alt: `${product.name} — ${colorway.name} — back` },
    { src: colorway.images.detail, alt: `${product.name} — ${colorway.name} — detail` },
    { src: colorway.images.model, alt: `${product.name} — ${colorway.name} — on model` },
  ];

  const buildCartItem = () => ({
    productId: product.id,
    slug: product.slug,
    title: product.name,
    priceCents: product.priceCents,
    size: size ?? "",
    colorwayName: colorway.name,
    colorwaySlug: colorway.slug,
    image: colorway.images.front,
  });

  const handleAddToCart = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    addItem(buildCartItem());
    openCart();
  };

  const handleBuyNow = () => {
    if (!size) {
      setSizeError(true);
      return;
    }
    addItem(buildCartItem());
    router.push("/checkout");
  };

  return (
    <div className="mx-auto max-w-content px-4 pb-28 pt-6 sm:px-6 sm:pb-16 sm:pt-10 lg:px-10">
      <div className="grid gap-10 md:grid-cols-2 md:gap-14 lg:gap-20">
        <Gallery images={galleryImages} />

        <div className="md:sticky md:top-28 md:self-start">
          <p className="text-[11px] tracking-wide2 text-muted">{product.subtitle}</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tightest sm:text-3xl">{product.name}</h1>
          <p className="mt-3 text-lg">{formatPrice(product.priceCents, product.currency.toUpperCase())}</p>

          {/* colorway */}
          <div className="mt-8">
            <p className="text-[11px] tracking-wide2 text-muted">COLOUR — {colorway.name}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.colorways.map((c, i) => (
                <button
                  key={c.slug}
                  aria-label={c.name}
                  aria-pressed={i === colorwayIndex}
                  onClick={() => setColorwayIndex(i)}
                  className={`h-8 w-8 rounded-full border-2 transition-all ${
                    i === colorwayIndex ? "border-bone" : "border-transparent"
                  }`}
                >
                  <span className="block h-full w-full rounded-full border border-bone/20" style={{ backgroundColor: c.swatchHex }} />
                </button>
              ))}
            </div>
          </div>

          {/* size */}
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <p className="text-[11px] tracking-wide2 text-muted">SIZE</p>
              {chart && (
                <button
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-[11px] tracking-wide text-muted underline underline-offset-4 transition-colors hover:text-bone"
                >
                  SIZE GUIDE
                </button>
              )}
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  aria-pressed={size === s}
                  className={`min-w-[3rem] border px-3 py-2.5 text-xs tracking-wide transition-colors ${
                    size === s ? "border-bone bg-bone text-ink" : "border-hairline text-bone hover:border-bone/60"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
            {sizeError && <p className="mt-2 text-[11px] text-red-400">Please select a size.</p>}
          </div>

          {/* actions */}
          <div className="mt-8 hidden gap-3 sm:flex">
            <button
              onClick={handleAddToCart}
              className="flex-1 border border-bone bg-transparent px-4 py-4 text-xs tracking-wide2 text-bone transition-colors hover:bg-bone hover:text-ink active:scale-[0.99]"
            >
              ADD TO CART
            </button>
            <button
              onClick={handleBuyNow}
              className="flex-1 bg-bone px-4 py-4 text-xs tracking-wide2 text-ink transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              BUY NOW
            </button>
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:hidden">
            <button
              onClick={handleBuyNow}
              className="bg-bone px-4 py-4 text-xs tracking-wide2 text-ink transition-opacity active:scale-[0.99]"
            >
              BUY NOW
            </button>
            <button
              onClick={handleAddToCart}
              className="border border-bone px-4 py-4 text-xs tracking-wide2 text-bone transition-colors active:scale-[0.99]"
            >
              ADD TO CART
            </button>
          </div>

          {/* description + info */}
          <div className="mt-10 border-t border-hairline">
            <AccordionItem title="DESCRIPTION" defaultOpen>
              <p>{product.description}</p>
              {product.details.length > 0 && (
                <ul className="mt-3 space-y-1.5">
                  {product.details.map((d) => (
                    <li key={d} className="flex gap-2">
                      <span className="text-muted">—</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              )}
            </AccordionItem>
            {product.fabric && <AccordionItem title="FABRIC">{product.fabric}</AccordionItem>}
            {product.fit && <AccordionItem title="FIT">{product.fit}</AccordionItem>}
            {product.wash && <AccordionItem title="WASH">{product.wash}</AccordionItem>}
            {product.shippingInfo && <AccordionItem title="SHIPPING">{product.shippingInfo}</AccordionItem>}
            {product.returnsInfo && <AccordionItem title="RETURNS">{product.returnsInfo}</AccordionItem>}
          </div>
        </div>
      </div>

      {/* sticky mobile add-to-cart */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-hairline bg-ink/95 px-4 py-3 backdrop-blur sm:hidden" style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[11px] tracking-wide2">{product.name}</p>
          <p className="text-xs text-muted">{formatPrice(product.priceCents, product.currency.toUpperCase())}</p>
        </div>
        <button
          onClick={handleAddToCart}
          className="shrink-0 bg-bone px-6 py-3 text-xs tracking-wide2 text-ink active:scale-[0.98]"
        >
          ADD TO CART
        </button>
      </div>

      <SizeGuideModal open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} chart={chart} />
    </div>
  );
}
