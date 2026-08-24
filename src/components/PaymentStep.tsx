"use client";

import { useState } from "react";
import { Elements, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { getStripe } from "@/lib/stripeClient";
import { useCart } from "./CartProvider";

function PayButton() {
  const stripe = useStripe();
  const elements = useElements();
  const { clear } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePay = async () => {
    if (!stripe || !elements) return;
    setLoading(true);
    setError(null);

    const { error: confirmError } = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: `${window.location.origin}/checkout/success`,
      },
    });

    if (confirmError) {
      setError(confirmError.message ?? "Payment failed.");
      setLoading(false);
      return;
    }

    clear();
  };

  return (
    <div className="mt-8">
      {/* PaymentElement below renders card fields plus Apple Pay / Google Pay
          wallet buttons automatically, once your Stripe account and domain
          are verified for those wallets. */}
      <PaymentElement />
      {error && <p className="mt-3 text-xs text-red-400">{error}</p>}
      <button
        onClick={handlePay}
        disabled={!stripe || loading}
        className="mt-6 w-full bg-bone px-4 py-4 text-xs tracking-wide2 text-ink transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {loading ? "PROCESSING…" : "PAY NOW"}
      </button>
    </div>
  );
}

export function PaymentStep({ clientSecret }: { clientSecret: string }) {
  return (
    <Elements
      stripe={getStripe()}
      options={{
        clientSecret,
        appearance: {
          theme: "night",
          variables: {
            colorPrimary: "#F2F0EA",
            colorBackground: "#0A0A0A",
            colorText: "#F2F0EA",
            colorDanger: "#f87171",
            borderRadius: "0px",
          },
        },
      }}
    >
      <PayButton />
    </Elements>
  );
}
