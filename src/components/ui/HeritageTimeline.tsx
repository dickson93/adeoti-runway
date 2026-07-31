"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { HERITAGE_TIMELINE } from "@/lib/constants";
import { useReducedMotion } from "@/lib/motion";

export default function HeritageTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <div ref={ref} className="relative max-w-3xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-charcoal/10 md:-translate-x-1/2">
        {!reduced && (
          <motion.div
            className="absolute top-0 left-0 w-full bg-burgundy origin-top"
            style={{ height: lineHeight }}
          />
        )}
      </div>

      <div className="space-y-16 md:space-y-24">
        {HERITAGE_TIMELINE.map((item, i) => (
          <motion.div
            key={item.year}
            className={`relative flex flex-col md:flex-row gap-6 md:gap-16 ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            }`}
            initial={reduced ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: i * 0.08, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"} pl-8 md:pl-0`}>
              <span className="text-meta text-burgundy text-[9px]">{item.year}</span>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-charcoal mt-2 mb-3">
                {item.title}
              </h3>
              <p className="text-caption text-sm leading-relaxed">{item.description}</p>
            </div>
            <div className="hidden md:block flex-1" />
            {/* Timeline dot */}
            <div className="absolute left-0 md:left-1/2 w-2 h-2 bg-burgundy rounded-full md:-translate-x-1/2 mt-2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
