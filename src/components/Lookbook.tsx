import { site } from "@/content/site";
import { siteImage } from "@/lib/images";
import { FadeIn } from "@/components/FadeIn";

export function Lookbook() {
  return (
    <section className="bg-bone px-4 py-24 text-ink sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <FadeIn>
              <p className="text-[11px] tracking-wide3 text-ink/50">{site.lookbook.eyebrow}</p>
            </FadeIn>
            <FadeIn delay={80}>
              <h2 className="mt-4 text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">
                {site.lookbook.headline}
              </h2>
            </FadeIn>
          </div>
          <FadeIn delay={140}>
            <p className="text-xs tracking-wide2 text-ink/60">{site.lookbook.description}</p>
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
          {site.lookbook.images.map((img, i) => {
            const src = siteImage(img.path, img.label, img.tone, "portrait");
            return (
              <FadeIn key={img.path} delay={(i % 3) * 90} image>
                <figure className="group relative aspect-[4/5] w-full overflow-hidden bg-surface">
                  <img
                    src={src}
                    alt={img.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </figure>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
