"use client";

import { motion } from "framer-motion";
import { EASE_LUXURY, fadeUp, useReducedMotion } from "@/lib/motion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  aspect?: string;
}

export default function ImageReveal({
  src,
  alt,
  className = "",
  priority = false,
  aspect = "aspect-[3/4]",
}: ImageRevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={`image-reveal group relative overflow-hidden ${aspect} ${className}`}
      data-cursor="VIEW"
      variants={fadeUp}
      initial={reduced ? false : "hidden"}
      whileInView={reduced ? undefined : "visible"}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1, ease: EASE_LUXURY }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        className="absolute inset-0 w-full h-full object-cover transition-[transform,filter] duration-[1.2s] ease-out group-hover:scale-[1.05] group-hover:brightness-105"
      />
    </motion.div>
  );
}
