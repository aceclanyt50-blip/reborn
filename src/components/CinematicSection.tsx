import { site } from "@/content/site";
import { siteImage, siteVideo } from "@/lib/images";
import { FadeIn } from "@/components/FadeIn";

export function CinematicSection() {
  const image = siteImage(site.cinematic.image.path, site.cinematic.image.label, site.cinematic.image.tone, "wide");
  const video = siteVideo(site.cinematic.video);

  return (
    <FadeIn as="section" image className="relative h-[70vh] min-h-[420px] w-full overflow-hidden bg-ink sm:h-[85vh]">
      {video ? (
        <video className="h-full w-full object-cover" src={video} autoPlay muted loop playsInline poster={image} />
      ) : (
        <img src={image} alt={site.cinematic.image.label} className="h-full w-full object-cover" />
      )}
      <div className="absolute inset-0 bg-ink/20" />
      <div className="absolute bottom-6 left-4 sm:bottom-10 sm:left-10">
        <p className="text-[10px] tracking-wide2 text-bone/80 sm:text-xs">{site.cinematic.caption}</p>
      </div>
    </FadeIn>
  );
}
