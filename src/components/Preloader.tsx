"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect } from "react";

interface PreloaderProps {
  progress: number;
  isComplete: boolean;
  onExitComplete?: () => void;
}

export default function Preloader({
  progress,
  isComplete,
  onExitComplete,
}: PreloaderProps) {
  useEffect(() => {
    if (isComplete) {
      document.body.classList.remove("loading");
    } else {
      document.body.classList.add("loading");
    }
    return () => {
      document.body.classList.remove("loading");
    };
  }, [isComplete]);

  return (
    <AnimatePresence mode="wait" onExitComplete={onExitComplete}>
      {!isComplete && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <motion.div
            className="absolute top-0 left-0 right-0 h-px bg-charcoal/10"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          />

          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold tracking-wider text-charcoal">
              ADEOTI
            </h1>
          </motion.div>

          <div className="flex flex-col items-center gap-8 w-72 md:w-96 px-4">
            <p className="text-meta text-charcoal/80 text-xs tracking-ultra-wide">
              Loading
            </p>

            <div
              className="font-display text-7xl md:text-8xl font-bold text-charcoal tabular-nums leading-none"
              aria-live="polite"
              aria-label={`Loading progress ${Math.round(progress)} percent`}
            >
              {String(Math.round(progress)).padStart(2, "0")}
              <span className="text-3xl md:text-4xl text-burgundy align-top ml-1">%</span>
            </div>

            <div className="w-full h-1.5 bg-charcoal/10 relative overflow-hidden rounded-full">
              <div
                className="absolute inset-y-0 left-0 bg-burgundy rounded-full transition-[width] duration-100 ease-linear"
                style={{ width: `${Math.max(progress, 2)}%` }}
              />
            </div>

            <p className="text-meta text-muted text-[10px] tracking-ultra-wide">
              Loading experience
            </p>
          </div>

          <motion.div
            className="absolute bottom-12 flex flex-col items-center gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="w-px h-8 bg-charcoal/20 animate-pulse-subtle" />
            <span className="text-meta text-muted text-[9px] tracking-ultra-wide">
              The Runway Collection
            </span>
          </motion.div>

          <motion.div
            className="absolute bottom-0 left-0 right-0 h-px bg-charcoal/10"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
