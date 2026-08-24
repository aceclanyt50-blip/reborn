"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { PaymentStep } from "@/components/PaymentStep";
import { formatPrice } from "@/lib/format";

export default function CheckoutPage() {
  const { items, totalCents } = useCart();
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    email: "",
    shippingName: "",
    shippingAddress1: "",
    shippingCity: "",
    shippingPostcode: "",
    shippingCountry: "GB",
  });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: items.map((i) => ({
          productId: i.productId,
          quantity: i.quantity,
          size: i.size,
          colorway: i.colorwayName,
        })),
        ...form,
      }),
    });
    const data = await res.json();
    setSubmitting(false);
    if (data.clientSecret) {
      setClientSecret(data.clientSecret);
    } else {
      setError(data.error || "Something went wrong. Please try again.");
    }
  };

  if (items.length === 0 && !clientSecret) {
    return <p className="mx-auto max-w-xl px-4 py-24 text-center text-sm text-muted">Your bag is empty.</p>;
  }

  return (
    <div className="mx-auto max-w-xl px-4 py-14 sm:px-6 lg:px-10">
      <h1 className="text-2xl font-bold tracking-tightest sm:text-3xl">CHECKOUT</h1>

      <div className="mt-8 border border-hairline p-4 text-xs">
        {items.map((i) => (
          <div key={`${i.productId}-${i.size}-${i.colorwaySlug}`} className="flex justify-between py-2">
            <span>
              {i.title} <span className="text-muted">({i.colorwayName} / {i.size})</span> × {i.quantity}
            </span>
            <span>{formatPrice(i.priceCents * i.quantity)}</span>
          </div>
        ))}
        <div className="mt-2 flex justify-between border-t border-hairline pt-3 text-sm font-medium">
          <span>Total</span>
          <span>{formatPrice(totalCents)}</span>
        </div>
      </div>

      {!clientSecret ? (
        <form onSubmit={handleSubmit} className="mt-8 space-y-3">
          <input
            required
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={update("email")}
            className="w-full border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
          />
          <input
            required
            placeholder="Full name"
            value={form.shippingName}
            onChange={update("shippingName")}
            className="w-full border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
          />
          <input
            required
            placeholder="Address"
            value={form.shippingAddress1}
            onChange={update("shippingAddress1")}
            className="w-full border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
          />
          <div className="flex gap-3">
            <input
              required
              placeholder="City"
              value={form.shippingCity}
              onChange={update("shippingCity")}
              className="w-1/2 border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
            />
            <input
              required
              placeholder="Postcode"
              value={form.shippingPostcode}
              onChange={update("shippingPostcode")}
              className="w-1/2 border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
            />
          </div>
          <input
            required
            placeholder="Country"
            value={form.shippingCountry}
            onChange={update("shippingCountry")}
            className="w-full border border-hairline bg-transparent px-3 py-3 text-sm placeholder:text-muted focus:outline-none focus:border-bone"
          />
          {error && <p className="text-xs text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="mt-4 w-full bg-bone px-4 py-4 text-xs tracking-wide2 text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            {submitting ? "…" : "CONTINUE TO PAYMENT"}
          </button>
        </form>
      ) : (
        <PaymentStep clientSecret={clientSecret} />
      )}
    </div>
  );
}
