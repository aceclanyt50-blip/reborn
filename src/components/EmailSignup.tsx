"use client";

import { useState } from "react";
import { site } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";

export function EmailSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) return;
    // No email provider is wired up yet — this simply confirms the intent
    // in-UI. Point this at Klaviyo / Mailchimp / your ESP of choice.
    setStatus("submitted");
  };

  return (
    <section className="bg-bone px-4 py-24 text-ink sm:px-6 sm:py-32 lg:px-10">
      <FadeIn className="mx-auto max-w-xl text-center">
        <h2 className="text-balance text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">
          {site.emailSignup.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-sm text-sm text-ink/60">{site.emailSignup.subtext}</p>

        {status === "submitted" ? (
          <p className="mt-8 text-xs tracking-wide2">YOU'RE ON THE LIST.</p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-sm items-stretch border border-ink/20">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="EMAIL ADDRESS"
              aria-label="Email address"
              className="w-full bg-transparent px-4 py-3 text-xs tracking-wide placeholder:text-ink/40 focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 whitespace-nowrap bg-ink px-5 py-3 text-xs tracking-wide2 text-bone transition-opacity hover:opacity-85"
            >
              JOIN
            </button>
          </form>
        )}
      </FadeIn>
    </section>
  );
}
