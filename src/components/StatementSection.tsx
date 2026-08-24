import { site } from "@/content/site";
import { FadeIn } from "@/components/FadeIn";

export function StatementSection() {
  return (
    <section className="bg-bone px-4 py-24 text-ink sm:px-6 sm:py-32 lg:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <FadeIn>
          <p className="text-[11px] tracking-wide3 text-ink/50">{site.statement.eyebrow}</p>
        </FadeIn>
        <FadeIn delay={100}>
          <h2 className="mt-5 whitespace-pre-line text-balance text-3xl font-bold leading-[1.05] tracking-tightest sm:text-4xl md:text-5xl">
            {site.statement.headline}
          </h2>
        </FadeIn>
        <FadeIn delay={200}>
          <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-ink/70 sm:text-base">
            {site.statement.body}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
