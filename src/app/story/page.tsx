import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteImage } from "@/lib/images";
import { FadeIn } from "@/components/FadeIn";
import { DetailsGrid } from "@/components/DetailsGrid";

export const metadata: Metadata = {
  title: "The Story — REBORN.",
  description: site.story.paragraphs[0],
};

export default function StoryPage() {
  const hero = siteImage(site.story.image.path, site.story.image.label, site.story.image.tone, "wide");

  return (
    <div>
      <section className="relative flex h-[60vh] min-h-[380px] w-full items-end overflow-hidden bg-ink text-bone">
        <img src={hero} alt={site.story.image.label} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/50" />
        <div className="relative z-10 mx-auto w-full max-w-content px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10">
          <p className="text-[11px] tracking-wide3 text-bone/80">{site.story.eyebrow}</p>
          <h1 className="mt-4 text-balance text-4xl font-bold tracking-tightest sm:text-5xl md:text-6xl">
            {site.story.headline}
          </h1>
        </div>
      </section>

      <section className="bg-ink px-4 py-20 text-bone sm:px-6 sm:py-28 lg:px-10">
        <div className="mx-auto max-w-2xl space-y-6">
          {site.story.paragraphs.map((p, i) => (
            <FadeIn key={i} delay={i * 80}>
              <p className="text-balance text-base leading-relaxed text-bone/85 sm:text-lg">{p}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      <DetailsGrid />

      <section id="shipping" className="bg-bone px-4 py-20 text-ink sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-content gap-12 sm:grid-cols-2">
          <FadeIn>
            <h2 className="text-xl font-bold tracking-tightest sm:text-2xl">SHIPPING</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Dispatched within 2–4 business days. Free standard shipping on orders over £120. Express and
              international options available at checkout.
            </p>
          </FadeIn>
          <FadeIn delay={100}>
            <h2 id="returns" className="text-xl font-bold tracking-tightest sm:text-2xl">
              RETURNS
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink/70">
              Returns accepted within 14 days of delivery, unworn and with tags attached. Accessories are final
              sale. Contact hello@reborn.com to start a return.
            </p>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
