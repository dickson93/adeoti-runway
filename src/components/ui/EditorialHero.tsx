"use client";

import { useRef } from "react";
import { gsap, GSAP_EASE, registerGsap } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { useReducedMotion } from "@/lib/motion";
import SplitHeadline from "@/components/motion/SplitHeadline";

interface EditorialHeroProps {
  image: string;
  alt: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  dark?: boolean;
}

export default function EditorialHero({
  image,
  alt,
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = true,
}: EditorialHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGsapContext(() => {
    if (!sectionRef.current || !imageRef.current || reduced) return;
    registerGsap();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.08 },
        { scale: 1, duration: 2.5, ease: GSAP_EASE.slow }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-end overflow-hidden"
    >
      <div ref={imageRef} className="absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={alt}
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
      </div>

      <div
        className={`absolute inset-0 ${
          dark
            ? "bg-gradient-to-t from-charcoal/85 via-charcoal/35 to-charcoal/15"
            : "bg-gradient-to-t from-cream/90 via-cream/40 to-transparent"
        }`}
      />

      <div
        className={`relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 pb-20 md:pb-28 ${
          align === "center" ? "text-center" : ""
        }`}
      >
        {eyebrow && (
          <p
            className={`text-meta text-[10px] mb-6 ${
              dark ? "text-cream/60" : "text-burgundy"
            }`}
          >
            {eyebrow}
          </p>
        )}
        <SplitHeadline
          text={title}
          as="h1"
          animateOnMount
          splitBy="word"
          className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[1.05] tracking-wide max-w-4xl ${
            dark ? "text-cream" : "text-charcoal"
          } ${align === "center" ? "mx-auto" : ""}`}
        />
        {subtitle && (
          <p
            className={`text-sm md:text-base max-w-lg mt-8 leading-relaxed font-body ${
              align === "center" ? "mx-auto" : "max-w-xl"
            } ${dark ? "text-cream/75" : "text-muted"}`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
