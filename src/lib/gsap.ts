"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

export function registerGsap() {
  if (typeof window === "undefined" || registered) return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export { gsap, ScrollTrigger };

export const GSAP_EASE = {
  luxury: "power3.inOut",
  slow: "power2.out",
  expo: "expo.inOut",
  enter: "power4.out",
} as const;

export function killScrollTriggers(scope?: Element | string) {
  if (!scope) {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    return;
  }
  ScrollTrigger.getAll().forEach((t) => {
    const trigger = t.trigger as Element | undefined;
    if (!trigger) return;
    const match =
      typeof scope === "string" ? trigger.closest(scope) : scope.contains(trigger);
    if (match) t.kill();
  });
}
