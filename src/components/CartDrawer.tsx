"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart, lineId, FREE_SHIPPING_THRESHOLD_CENTS } from "@/components/CartProvider";
import { formatPrice } from "@/lib/format";
import { CloseIcon, MinusIcon, PlusIcon } from "@/components/icons";

export function CartDrawer() {
  const { items, isOpen, closeCart, setQuantity, removeItem, totalCents } = useCart();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeCart();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeCart]);

  const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - totalCents);
  const progress = Math.min(100, (totalCents / FREE_SHIPPING_THRESHOLD_CENTS) * 100);

  return (
    <>
      <div
        className={`fixed inset-0 z-[80] bg-ink/60 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={closeCart}
        aria-hidden
      />
      <aside
        className={`fixed right-0 top-0 z-[90] flex h-[100dvh] w-full max-w-md flex-col bg-ink text-bone shadow-2xl transition-transform duration-[450ms] ease-premium ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-label="Cart"
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between border-b border-hairline px-6 py-5">
          <h2 className="text-xs tracking-wide2">YOUR BAG {items.length > 0 && `(${items.length})`}</h2>
          <button aria-label="Close cart" onClick={closeCart} className="-m-2.5 p-2.5 text-bone transition-opacity hover:opacity-60">
            <CloseIcon />
          </button>
        </div>

        <div className="border-b border-hairline px-6 py-4">
          {remaining > 0 ? (
            <p className="text-[11px] tracking-wide text-muted">
              Add <span className="text-bone">{formatPrice(remaining)}</span> more for free shipping
            </p>
          ) : (
            <p className="text-[11px] tracking-wide text-muted">
              <span className="text-bone">You've unlocked free shipping.</span>
            </p>
          )}
          <div className="mt-2 h-[2px] w-full bg-hairline">
            <div className="h-full bg-bone transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <p className="text-xs tracking-wide2 text-muted">YOUR BAG IS EMPTY</p>
              <button
                onClick={closeCart}
                className="mt-4 text-xs tracking-wide2 underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                CONTINUE SHOPPING
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-hairline">
              {items.map((item) => {
                const id = lineId(item);
                return (
                  <li key={id} className="flex gap-4 py-5">
                    <Link
                      href={`/product/${item.slug}`}
                      onClick={closeCart}
                      className="h-28 w-24 shrink-0 overflow-hidden bg-surface"
                    >
                      <img src={item.image} alt={item.title} className="h-full w-full object-cover" />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link href={`/product/${item.slug}`} onClick={closeCart}>
                            <p className="text-xs tracking-wide2">{item.title}</p>
                          </Link>
                          <p className="mt-1 text-[11px] text-muted">
                            {item.colorwayName} / {item.size}
                          </p>
                        </div>
                        <p className="whitespace-nowrap text-xs">{formatPrice(item.priceCents * item.quantity)}</p>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3 border border-hairline px-2 py-1">
                          <button
                            aria-label="Decrease quantity"
                            onClick={() => setQuantity(id, item.quantity - 1)}
                            className="-m-1.5 p-1.5 text-muted transition-colors hover:text-bone"
                          >
                            <MinusIcon />
                          </button>
                          <span className="w-4 text-center text-xs">{item.quantity}</span>
                          <button
                            aria-label="Increase quantity"
                            onClick={() => setQuantity(id, item.quantity + 1)}
                            className="-m-1.5 p-1.5 text-muted transition-colors hover:text-bone"
                          >
                            <PlusIcon />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(id)}
                          className="text-[11px] tracking-wide text-muted underline underline-offset-4 transition-colors hover:text-bone"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-hairline px-6 py-5">
            <div className="flex items-center justify-between text-xs tracking-wide2">
              <span>SUBTOTAL</span>
              <span>{formatPrice(totalCents)}</span>
            </div>
            <p className="mt-1 text-[11px] text-muted">Shipping and taxes calculated at checkout.</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="mt-4 block w-full bg-bone px-4 py-4 text-center text-xs tracking-wide2 text-ink transition-opacity hover:opacity-90 active:scale-[0.99]"
            >
              CHECKOUT
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="mt-3 block w-full py-2 text-center text-[11px] tracking-wide text-muted underline underline-offset-4 transition-colors hover:text-bone"
            >
              VIEW FULL BAG
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
