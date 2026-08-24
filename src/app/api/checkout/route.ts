import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { stripe } from "@/lib/stripe";

type CheckoutBody = {
  items: { productId: string; quantity: number; size?: string; colorway?: string }[];
  email: string;
  shippingName: string;
  shippingAddress1: string;
  shippingCity: string;
  shippingPostcode: string;
  shippingCountry: string;
};

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as CheckoutBody;

    if (!body.items?.length) {
      return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
    }
    if (!body.email || !body.shippingName || !body.shippingAddress1) {
      return NextResponse.json({ error: "Please fill in all shipping details." }, { status: 400 });
    }

    const products = await prisma.product.findMany({
      where: { id: { in: body.items.map((i) => i.productId) } },
    });

    const orderItems = body.items.map((i) => {
      const product = products.find((p: { id: string }) => p.id === i.productId);
      if (!product) throw new Error(`One of the items in your bag is no longer available.`);
      return { product, quantity: i.quantity, size: i.size, colorway: i.colorway };
    });

    const totalCents = orderItems.reduce((sum, i) => sum + i.product.priceCents * i.quantity, 0);

    const order = await prisma.order.create({
      data: {
        email: body.email,
        shippingName: body.shippingName,
        shippingAddress1: body.shippingAddress1,
        shippingCity: body.shippingCity,
        shippingPostcode: body.shippingPostcode,
        shippingCountry: body.shippingCountry,
        totalCents,
        status: "pending",
        items: {
          create: orderItems.map((i) => ({
            productId: i.product.id,
            quantity: i.quantity,
            priceCents: i.product.priceCents,
            size: i.size,
            colorway: i.colorway,
          })),
        },
      },
    });

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "Payments aren't configured yet — add STRIPE_SECRET_KEY to your environment. Your order has been saved as pending.",
          orderId: order.id,
        },
        { status: 200 }
      );
    }

    try {
      // automatic_payment_methods lets Stripe surface Apple Pay / Google Pay in
      // the Payment Element automatically, once your Stripe account + domain
      // are verified.
      const paymentIntent = await stripe.paymentIntents.create({
        amount: totalCents,
        currency: "gbp",
        automatic_payment_methods: { enabled: true },
        metadata: { orderId: order.id },
        receipt_email: body.email,
      });

      await prisma.order.update({
        where: { id: order.id },
        data: { stripePaymentId: paymentIntent.id },
      });

      return NextResponse.json({ clientSecret: paymentIntent.client_secret, orderId: order.id });
    } catch (stripeError) {
      console.error("Stripe error:", stripeError);
      return NextResponse.json(
        {
          error:
            "We couldn't reach Stripe with the current keys. Check STRIPE_SECRET_KEY in your environment. Your order has been saved as pending.",
          orderId: order.id,
        },
        { status: 200 }
      );
    }
  } catch (err) {
    console.error("Checkout error:", err);
    const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
