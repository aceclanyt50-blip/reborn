import Link from "next/link";
import { site } from "@/content/site";
import { siteImage } from "@/lib/images";
import { FadeIn } from "@/components/FadeIn";

export function StorySection() {
  const image = siteImage(site.story.image.path, site.story.image.label, site.story.image.tone, "portrait");

  return (
    <section className="bg-ink px-4 py-24 text-bone sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto grid max-w-content items-center gap-10 md:grid-cols-2 md:gap-16">
        <FadeIn image>
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface">
            <img src={image} alt={site.story.image.label} className="h-full w-full object-cover" loading="lazy" />
          </div>
        </FadeIn>

        <div>
          <FadeIn delay={80}>
            <p className="text-[11px] tracking-wide3 text-muted">{site.story.eyebrow}</p>
          </FadeIn>
          <FadeIn delay={140}>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tightest sm:text-4xl">
              {site.story.headline}
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-muted">{site.story.paragraphs[0]}</p>
          </FadeIn>
          <FadeIn delay={260}>
            <Link
              href="/story"
              className="mt-8 inline-block border-b border-bone/40 pb-1 text-xs tracking-wide2 transition-colors hover:border-bone"
            >
              READ THE STORY
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
