"use client";

import RevealOnScroll from "@/components/ui/RevealOnScroll";

interface PinnedNarrativeProps {
  statement: string;
  subtitle: string;
  slides: {
    title: string;
    label: string;
    text: string;
    image: string;
  }[];
}

/** Stable stacked craftsmanship section — no scroll pinning */
export default function PinnedNarrative({
  statement,
  subtitle,
  slides,
}: PinnedNarrativeProps) {
  return (
    <section className="py-28 md:py-36 bg-cream border-y border-charcoal/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <RevealOnScroll className="mb-16 md:mb-20 max-w-xl">
          <span className="text-meta text-burgundy text-[9px]">{subtitle}</span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.05] mt-4">
            {statement}
          </h2>
        </RevealOnScroll>

        <div className="space-y-20 md:space-y-28">
          {slides.map((slide, i) => (
            <RevealOnScroll key={slide.title} delay={i * 0.05}>
              <article
                className={`grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center ${
                  i % 2 === 1 ? "md:[direction:rtl]" : ""
                }`}
              >
                <div className={`aspect-[4/5] overflow-hidden ${i % 2 === 1 ? "md:[direction:ltr]" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className={i % 2 === 1 ? "md:[direction:ltr]" : ""}>
                  <span className="text-meta text-burgundy text-[9px]">{slide.label}</span>
                  <h3 className="font-display text-3xl md:text-4xl font-bold text-charcoal mt-3 mb-4">
                    {slide.title}
                  </h3>
                  <p className="text-caption text-sm md:text-base leading-relaxed">{slide.text}</p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
