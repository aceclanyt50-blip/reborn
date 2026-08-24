"use client";

import { useRef, useState } from "react";

type GalleryImage = { src: string; alt: string };

export function Gallery({ images }: { images: GalleryImage[] }) {
  const [active, setActive] = useState(0);
  const scrollerRef = useRef<HTMLDivElement>(null);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    setActive(Math.min(images.length - 1, Math.max(0, index)));
  };

  const goTo = (index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollTo({ left: index * el.clientWidth, behavior: "smooth" });
  };

  return (
    <div className="w-full">
      {/* Desktop: editorial stacked column */}
      <div className="hidden md:block">
        {images.map((img, i) => (
          <div key={i} className="mb-3 aspect-[4/5] w-full overflow-hidden bg-surface last:mb-0">
            <img src={img.src} alt={img.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
          </div>
        ))}
      </div>

      {/* Mobile: swipeable carousel */}
      <div className="md:hidden">
        <div
          ref={scrollerRef}
          onScroll={onScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
        >
          {images.map((img, i) => (
            <div key={i} className="aspect-[4/5] w-full shrink-0 snap-center overflow-hidden bg-surface">
              <img src={img.src} alt={img.alt} loading={i === 0 ? "eager" : "lazy"} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-center gap-1.5">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to image ${i + 1}`}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all ${i === active ? "w-5 bg-bone" : "w-1.5 bg-bone/30"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
