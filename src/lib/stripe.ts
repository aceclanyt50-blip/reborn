import Stripe from "stripe";

const key = process.env.STRIPE_SECRET_KEY;

if (!key) {
  console.warn(
    "STRIPE_SECRET_KEY is not set. Checkout will not work until you add your own Stripe keys to .env."
  );
}

export const stripe = new Stripe(key || "sk_test_placeholder", {
  apiVersion: "2024-06-20",
});
