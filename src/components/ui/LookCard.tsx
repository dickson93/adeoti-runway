"use client";

import type { CollectionLook } from "@/lib/constants";
import RevealOnScroll from "./RevealOnScroll";

interface LookCardProps {
  look: CollectionLook;
  index: number;
}

export default function LookCard({ look, index }: LookCardProps) {
  const layoutClass =
    look.layout === "full"
      ? "md:col-span-2"
      : look.layout === "tall"
        ? "md:row-span-2"
        : "";

  const aspectClass =
    look.layout === "full"
      ? "aspect-[21/9]"
      : look.layout === "tall"
        ? "aspect-[3/5] md:aspect-auto md:h-full min-h-[480px]"
        : "aspect-[4/5]";

  return (
    <RevealOnScroll delay={index * 0.04} className={layoutClass}>
      <article className="group relative h-full">
        <div
          className={`relative overflow-hidden ${aspectClass} image-reveal`}
          data-cursor="VIEW"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={look.image}
            alt={look.title}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover will-change-transform transition-[transform,filter] duration-[1.6s] ease-out group-hover:scale-[1.07] group-hover:brightness-[1.08]"
          />
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/15 transition-colors duration-700" />

          <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out bg-gradient-to-t from-charcoal/85 via-charcoal/40 to-transparent">
            <span className="text-meta text-cream/60 text-[9px]">{look.number}</span>
            <h3 className="font-display text-2xl md:text-3xl font-bold text-cream mt-1">{look.title}</h3>
            <p className="text-caption text-cream/50 text-xs mt-2">{look.fabric}</p>
          </div>
        </div>

        <div className="mt-5 group-hover:opacity-0 transition-opacity duration-500">
          <div className="flex items-center justify-between mb-2">
            <span className="text-meta text-burgundy text-[9px]">{look.number}</span>
            <span className="text-meta text-muted text-[9px]">{look.collection}</span>
          </div>
          <h3 className="font-display text-xl md:text-2xl font-bold text-charcoal">{look.title}</h3>
          <p className="text-caption text-sm mt-2 leading-relaxed">{look.description}</p>
        </div>
      </article>
    </RevealOnScroll>
  );
}
