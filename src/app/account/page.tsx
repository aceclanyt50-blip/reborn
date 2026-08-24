import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn } from "@/components/FadeIn";

export const metadata: Metadata = {
  title: "Account — REBORN.",
};

export default function AccountPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <FadeIn>
        <p className="text-[11px] tracking-wide3 text-muted">ACCOUNT</p>
        <h1 className="mt-4 text-2xl font-bold tracking-tightest sm:text-3xl">ACCOUNTS ARE COMING SOON.</h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Order status and history are available at <Link href="/admin/orders" className="underline underline-offset-4">/admin/orders</Link> for now.
          For anything else, reach us directly.
        </p>
        <a
          href="mailto:hello@reborn.com"
          className="mt-8 inline-block border border-bone/30 px-8 py-4 text-xs tracking-wide2 transition-colors hover:border-bone"
        >
          EMAIL US
        </a>
      </FadeIn>
    </div>
  );
}
