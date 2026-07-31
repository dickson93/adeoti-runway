"use client";

import { motion, useTransform, MotionValue } from "framer-motion";
import MagneticButton from "@/components/ui/MagneticButton";
import { EASE_LUXURY, useReducedMotion } from "@/lib/motion";

interface TextOverlaysProps {
  scrollProgress: MotionValue<number>;
}

const TITLE = "ADEOTI";

export default function TextOverlays({ scrollProgress }: TextOverlaysProps) {
  const reduced = useReducedMotion();
  // ─── Section 1: ADEOTI Header (0% – 18%) ───
  // Full range 0→1 with explicit 0 for everything after 0.19
  const section1Opacity = useTransform(
    scrollProgress,
    [0, 0.01, 0.13, 0.18, 0.19, 0.5, 1.0],
    [1, 1, 1, 0, 0, 0, 0]
  );
  const section1Y = useTransform(
    scrollProgress,
    [0, 0.18, 1.0],
    [0, -60, -60]
  );
  const section1Scale = useTransform(
    scrollProgress,
    [0, 0.01, 0.15, 0.18, 1.0],
    [0.96, 1, 1, 0.95, 0.95]
  );

  // ─── Section 2: Crafted Heritage (25% – 43%) ───
  const section2Opacity = useTransform(
    scrollProgress,
    [0, 0.23, 0.27, 0.38, 0.43, 0.44, 1.0],
    [0, 0, 1, 1, 0, 0, 0]
  );
  const section2X = useTransform(
    scrollProgress,
    [0, 0.23, 0.27, 0.38, 0.43, 1.0],
    [-80, -80, 0, 0, -40, -40]
  );

  // ─── Section 3: Motion in Elegance (53% – 73%) ───
  const section3Opacity = useTransform(
    scrollProgress,
    [0, 0.51, 0.55, 0.68, 0.73, 0.74, 1.0],
    [0, 0, 1, 1, 0, 0, 0]
  );
  const section3X = useTransform(
    scrollProgress,
    [0, 0.51, 0.55, 0.68, 0.73, 1.0],
    [80, 80, 0, 0, 40, 40]
  );

  // ─── Section 4: CTA (83% – 100%) ───
  const section4Opacity = useTransform(
    scrollProgress,
    [0, 0.81, 0.86, 0.95, 1.0],
    [0, 0, 1, 1, 1]
  );
  const section4Y = useTransform(
    scrollProgress,
    [0, 0.81, 0.86, 1.0],
    [40, 40, 0, 0]
  );
  const section4Scale = useTransform(
    scrollProgress,
    [0, 0.81, 0.86, 1.0],
    [0.9, 0.9, 1, 1]
  );

  return (
    <div className="absolute inset-0 pointer-events-none z-10">
      {/* ─── Section 1: ADEOTI — Centered Header ─── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6"
        style={{
          opacity: section1Opacity,
          y: section1Y,
          scale: section1Scale,
        }}
      >
        <div className="relative flex flex-col items-center text-center">
          <motion.div
            className="w-12 h-px bg-burgundy mb-8"
            initial={reduced ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5, ease: EASE_LUXURY }}
          />

          <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-wider text-charcoal leading-none">
            {TITLE.split("").map((letter, i) => (
              <motion.span
                key={`${letter}-${i}`}
                className="inline-block"
                initial={reduced ? false : { opacity: 0, y: 48, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{
                  duration: 0.75,
                  delay: 0.65 + i * 0.07,
                  ease: EASE_LUXURY,
                }}
              >
                {letter}
              </motion.span>
            ))}
          </h1>

          <motion.div
            className="mt-6 md:mt-8 flex flex-col items-center gap-4"
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 1.25, ease: EASE_LUXURY }}
          >
            <div className="w-12 h-px bg-charcoal/40" />
            <p className="text-meta text-charcoal text-[11px] sm:text-xs tracking-ultra-wide">
              The Runway Collection
            </p>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-12 md:bottom-16 flex flex-col items-center gap-3"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5, ease: EASE_LUXURY }}
        >
          <div className="w-px h-10 bg-charcoal/50 animate-pulse-subtle" />
          <span className="text-meta text-charcoal/80 text-[9px] sm:text-[10px] tracking-ultra-wide">
            Scroll to explore
          </span>
        </motion.div>
      </motion.div>

      {/* ─── Section 2: Crafted Heritage — Left Aligned ─── */}
      <motion.div
        className="absolute inset-0 flex items-center px-8 md:px-16 lg:px-24"
        style={{
          opacity: section2Opacity,
          x: section2X,
        }}
      >
        <div className="max-w-md">
          {/* Decorative element */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-burgundy" />
            <span className="text-meta text-burgundy text-[9px]">01</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[0.95] mb-6">
            Crafted
            <br />
            Heritage.
          </h2>

          <p className="text-caption text-sm md:text-base max-w-xs leading-relaxed">
            Intricate patterns woven into modern denim silhouettes.
          </p>

          {/* Decorative bottom line */}
          <div className="w-16 h-px bg-charcoal/10 mt-8" />
        </div>
      </motion.div>

      {/* ─── Section 3: Motion in Elegance — Right Aligned ─── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-end px-8 md:px-16 lg:px-24"
        style={{
          opacity: section3Opacity,
          x: section3X,
        }}
      >
        <div className="max-w-md text-right">
          {/* Decorative element */}
          <div className="flex items-center justify-end gap-4 mb-6">
            <span className="text-meta text-burgundy text-[9px]">02</span>
            <div className="w-8 h-px bg-burgundy" />
          </div>

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-charcoal leading-[0.95] mb-6">
            Motion in
            <br />
            Elegance.
          </h2>

          <p className="text-caption text-sm md:text-base max-w-xs ml-auto leading-relaxed">
            Designed for fluid movement and effortless presence.
          </p>

          {/* Decorative bottom line */}
          <div className="w-16 h-px bg-charcoal/10 mt-8 ml-auto" />
        </div>
      </motion.div>

      {/* ─── Section 4: CTA — Centered ─── */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 pointer-events-auto"
        style={{
          opacity: section4Opacity,
          y: section4Y,
          scale: section4Scale,
        }}
      >
        <div className="flex flex-col items-center">
          {/* Decorative line */}
          <div className="w-12 h-px bg-burgundy/40 mb-10" />

          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-charcoal text-center mb-4 leading-tight">
            Explore the
            <br />
            Collection.
          </h2>

          <p className="text-caption text-sm mb-10 text-center">
            Discover the full runway experience
          </p>

          {/* CTA Button */}
          <MagneticButton href="/collection">
            View Collection
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3"
              />
            </svg>
          </MagneticButton>
        </div>
      </motion.div>
    </div>
  );
}
