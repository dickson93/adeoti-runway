"use client";

import { useEffect, useState } from "react";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/motion";

export default function ScrollProgress() {
  const reduced = useReducedMotion();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;

    registerGsap();

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? scrollTop / docHeight : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [reduced]);

  if (reduced) return null;

  return (
    <div
      className="fixed right-6 md:right-10 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-3 pointer-events-none"
      aria-hidden="true"
    >
      <div className="relative w-px h-24 bg-charcoal/10 overflow-hidden">
        <div
          className="absolute inset-x-0 top-0 bg-burgundy origin-top transition-transform duration-150 ease-out will-change-transform"
          style={{ height: "100%", transform: `scaleY(${progress})` }}
        />
      </div>
      <span className="text-meta text-[8px] text-muted tabular-nums writing-mode-vertical">
        {String(Math.round(progress * 100)).padStart(2, "0")}
      </span>
    </div>
  );
}
