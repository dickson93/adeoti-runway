"use client";

import { useEffect, useRef } from "react";
import { registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/motion";

export function useGsapContext(
  callback: (ctx: { cleanup: () => void }) => void | (() => void),
  deps: unknown[] = []
) {
  const reduced = useReducedMotion();
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (reduced) return;

    registerGsap();
    let innerCleanup: (() => void) | undefined;

    const wrapped = () => {
      innerCleanup = callback({ cleanup: () => innerCleanup?.() }) as (() => void) | undefined;
    };

    wrapped();

    cleanupRef.current = () => {
      innerCleanup?.();
    };

    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, ...deps]);
}
