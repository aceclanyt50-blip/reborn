import { site } from "@/content/site";
import { siteImage } from "@/lib/images";
import { FadeIn } from "@/components/FadeIn";

export function DetailsGrid() {
  return (
    <section className="bg-ink px-4 py-24 text-bone sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-content">
        <div className="mx-auto max-w-2xl text-center">
          <FadeIn>
            <p className="text-[11px] tracking-wide3 text-muted">{site.details.eyebrow}</p>
          </FadeIn>
          <FadeIn delay={100}>
            <h2 className="mt-5 text-balance text-3xl font-bold tracking-tightest sm:text-4xl md:text-5xl">
              {site.details.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {site.details.items.map((item, i) => {
            const image = siteImage(`images/details/${item.key}`, item.label, item.tone, "square");
            return (
              <FadeIn key={item.key} delay={i * 60} image>
                <figure className="group relative aspect-square w-full overflow-hidden bg-surface">
                  <img
                    src={image}
                    alt={item.label}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <figcaption className="absolute bottom-3 left-3 text-[10px] tracking-wide2 text-bone/90">
                    {item.label}
                  </figcaption>
                </figure>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
