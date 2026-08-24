import Link from "next/link";
import { prisma } from "@/lib/db";
import { toProductCardData } from "@/lib/products";
import { site } from "@/content/site";
import { Hero } from "@/components/Hero";
import { StatementSection } from "@/components/StatementSection";
import { CinematicSection } from "@/components/CinematicSection";
import { ProductGrid } from "@/components/ProductGrid";
import { StorySection } from "@/components/StorySection";
import { DetailsGrid } from "@/components/DetailsGrid";
import { Lookbook } from "@/components/Lookbook";
import { EmailSignup } from "@/components/EmailSignup";
import { FadeIn } from "@/components/FadeIn";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
    include: { colorways: true },
  });
  const cards = products.map(toProductCardData);

  return (
    <>
      <Hero />
      <StatementSection />
      <CinematicSection />

      <section id="shop" className="bg-ink px-4 py-24 text-bone sm:px-6 sm:py-32 lg:px-10">
        <div className="mx-auto max-w-content">
          <div className="mx-auto max-w-xl text-center">
            <FadeIn>
              <p className="text-[11px] tracking-wide3 text-muted">{site.shop.eyebrow}</p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="mt-5 text-balance text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">
                {site.shop.headline}
              </h2>
            </FadeIn>
            <FadeIn delay={160}>
              <p className="mx-auto mt-5 max-w-md text-sm text-muted">{site.shop.description}</p>
            </FadeIn>
          </div>

          <div className="mt-16">
            <ProductGrid products={cards} />
          </div>

          <FadeIn className="mt-16 text-center">
            <Link
              href="/collection/outgrown"
              className="inline-block border border-bone/30 px-8 py-4 text-xs tracking-wide2 transition-colors hover:border-bone"
            >
              VIEW FULL COLLECTION
            </Link>
          </FadeIn>
        </div>
      </section>

      <StorySection />
      <DetailsGrid />
      <Lookbook />
      <EmailSignup />
    </>
  );
}
