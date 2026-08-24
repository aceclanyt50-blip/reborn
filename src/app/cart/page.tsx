"use client";

import Link from "next/link";
import { useCart, lineId, FREE_SHIPPING_THRESHOLD_CENTS } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { MinusIcon, PlusIcon } from "@/components/icons";

export default function CartPage() {
  const { items, setQuantity, removeItem, totalCents } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - totalCents);

  if (items.length === 0) {
    return (
      <div className="mx-auto flex min-h-[50vh] max-w-content flex-col items-center justify-center px-4 text-center">
        <p className="text-xs tracking-wide2 text-muted">YOUR BAG IS EMPTY</p>
        <Link
          href="/collection/outgrown"
          className="mt-6 inline-block border border-bone/30 px-8 py-4 text-xs tracking-wide2 transition-colors hover:border-bone"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-10">
      <h1 className="text-2xl font-bold tracking-tightest sm:text-3xl">YOUR BAG</h1>

      {remaining > 0 && (
        <p className="mt-3 text-xs text-muted">
          Add <span className="text-bone">{formatPrice(remaining)}</span> more for free shipping.
        </p>
      )}

      <div className="mt-8 divide-y divide-hairline border-y border-hairline">
        {items.map((item) => {
          const id = lineId(item);
          return (
            <div key={id} className="flex gap-4 py-6 sm:gap-6">
              <Link href={`/product/${item.slug}`} className="h-32 w-24 shrink-0 overflow-hidden bg-surface sm:h-40 sm:w-32">
                <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
              </Link>
              <div className="flex flex-1 flex-col justify-between">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <Link href={`/product/${item.slug}`}>
                      <p className="text-xs tracking-wide2 sm:text-sm">{item.title}</p>
                    </Link>
                    <p className="mt-1 text-xs text-muted">
                      {item.colorwayName} / {item.size}
                    </p>
                    <p className="mt-1 text-xs text-muted">{formatPrice(item.priceCents)} each</p>
                  </div>
                  <p className="whitespace-nowrap text-sm">{formatPrice(item.priceCents * item.quantity)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 border border-hairline px-2 py-1.5">
                    <button aria-label="Decrease quantity" onClick={() => setQuantity(id, item.quantity - 1)} className="-m-1.5 p-1.5 text-muted hover:text-bone">
                      <MinusIcon />
                    </button>
                    <span className="w-4 text-center text-xs">{item.quantity}</span>
                    <button aria-label="Increase quantity" onClick={() => setQuantity(id, item.quantity + 1)} className="-m-1.5 p-1.5 text-muted hover:text-bone">
                      <PlusIcon />
                    </button>
                  </div>
                  <button onClick={() => removeItem(id)} className="text-[11px] tracking-wide text-muted underline underline-offset-4 hover:text-bone">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-between text-sm">
        <span className="tracking-wide2">SUBTOTAL</span>
        <span>{formatPrice(totalCents)}</span>
      </div>
      <p className="mt-1 text-[11px] text-muted">Shipping and taxes calculated at checkout.</p>
      <Link
        href="/checkout"
        className="mt-6 block w-full bg-bone px-4 py-4 text-center text-xs tracking-wide2 text-ink transition-opacity hover:opacity-90"
      >
        CHECKOUT
      </Link>
    </div>
  );
}
