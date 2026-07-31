"use client";

import { useRef } from "react";
import { gsap, GSAP_EASE, registerGsap } from "@/lib/gsap";
import { useGsapContext } from "@/hooks/useGsapContext";
import { useReducedMotion } from "@/lib/motion";

interface GsapRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
}

export default function GsapReveal({
  children,
  className = "",
  delay = 0,
  y = 48,
  blur = true,
}: GsapRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useGsapContext(() => {
    if (!ref.current || reduced) return;

    registerGsap();

    gsap.fromTo(
      ref.current,
      {
        opacity: 0,
        y,
        filter: blur ? "blur(8px)" : "blur(0px)",
      },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        delay,
        ease: GSAP_EASE.enter,
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      gsap.killTweensOf(ref.current);
    };
  }, [delay, y, blur, reduced]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
