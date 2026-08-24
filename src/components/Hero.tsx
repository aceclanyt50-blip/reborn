import Link from "next/link";
import { site } from "@/content/site";
import { siteImage, siteVideo } from "@/lib/images";

export function Hero() {
  const image = siteImage(site.hero.image.path, site.hero.image.label, site.hero.image.tone, "wide");
  const video = siteVideo(site.hero.video);

  return (
    <section className="relative flex h-[100dvh] min-h-[560px] w-full items-end overflow-hidden bg-ink text-bone">
      <div className="absolute inset-0">
        {video ? (
          <video
            className="h-full w-full object-cover"
            src={video}
            autoPlay
            muted
            loop
            playsInline
            poster={image}
          />
        ) : (
          <img src={image} alt="REBORN. — THE OUTGROWN COLLECTION campaign" className="h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/10 to-ink/40" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-content px-4 pb-14 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24">
        <p className="animate-fade-up text-[11px] tracking-wide3 text-bone/80 sm:text-xs">{site.hero.eyebrow}</p>
        <h1
          className="mt-4 animate-fade-up text-[17vw] font-bold leading-[0.85] tracking-tightest sm:text-[11vw] md:text-[9vw] lg:text-[7.5vw]"
          style={{ animationDelay: "80ms" }}
        >
          {site.hero.headline}
        </h1>
        <p
          className="mt-5 animate-fade-up text-sm tracking-wide2 text-bone/90 sm:text-base"
          style={{ animationDelay: "180ms" }}
        >
          "{site.hero.quote}"
        </p>

        <div
          className="mt-9 flex animate-fade-up flex-col gap-3 sm:flex-row sm:gap-4"
          style={{ animationDelay: "280ms" }}
        >
          <Link
            href={site.hero.primaryCta.href}
            className="bg-bone px-7 py-4 text-center text-xs tracking-wide2 text-ink transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {site.hero.primaryCta.label}
          </Link>
          <Link
            href={site.hero.secondaryCta.href}
            className="border border-bone/50 px-7 py-4 text-center text-xs tracking-wide2 text-bone transition-colors duration-300 hover:border-bone active:scale-[0.98]"
          >
            {site.hero.secondaryCta.label}
          </Link>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 sm:block">
        <div className="h-9 w-[1px] animate-pulse bg-bone/50" />
      </div>
    </section>
  );
}
