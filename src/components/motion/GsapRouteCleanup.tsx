"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollTrigger, registerGsap } from "@/lib/gsap";

/** Kill all GSAP scroll triggers on route change to prevent pinned/broken pages */
export default function GsapRouteCleanup() {
  const pathname = usePathname();

  useEffect(() => {
    registerGsap();

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      ScrollTrigger.clearScrollMemory?.();
    };
  }, [pathname]);

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    const t = setTimeout(refresh, 300);
    return () => {
      window.removeEventListener("load", refresh);
      clearTimeout(t);
    };
  }, [pathname]);

  return null;
}
