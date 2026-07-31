"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useIsDesktop, useReducedMotion } from "@/lib/motion";

type CursorMode = "default" | "link" | "image" | "button";

const MODE_SCALE: Record<CursorMode, number> = {
  default: 1,
  link: 1.08,
  image: 1.12,
  button: 1.1,
};

/** Fingertip hotspot — aligned to the touch point on the hand asset */
const FINGERTIP = { x: 9, y: 7 };
const PIVOT = "82% 88%";

export default function CustomCursor() {
  const desktop = useIsDesktop();
  const reduced = useReducedMotion();
  const cursorRef = useRef<HTMLDivElement>(null);
  const iconRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const idleTapRef = useRef<gsap.core.Timeline | null>(null);
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");
  const [mode, setModeState] = useState<CursorMode>("default");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!desktop || reduced || !cursorRef.current || !iconRef.current || !handRef.current)
      return;

    const hand = handRef.current;
    document.body.classList.add("luxury-cursor");

    gsap.set(hand, { transformOrigin: PIVOT });

    const xTo = gsap.quickTo(cursorRef.current, "x", {
      duration: 0.1,
      ease: "power2.out",
    });
    const yTo = gsap.quickTo(cursorRef.current, "y", {
      duration: 0.1,
      ease: "power2.out",
    });

    const tapMotion = () => {
      gsap
        .timeline()
        .to(hand, {
          rotate: -11,
          x: -4,
          y: 3,
          scale: 0.93,
          duration: 0.11,
          ease: "power2.in",
        })
        .to(hand, {
          rotate: 0,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.22,
          ease: "back.out(2.2)",
        });
    };

    idleTapRef.current = gsap.timeline({ repeat: -1, repeatDelay: 1.6 }).call(tapMotion);

    const playClick = () => {
      idleTapRef.current?.pause();
      gsap.killTweensOf(hand);
      gsap.set(hand, { rotate: 0, x: 0, y: 0, scale: 1 });

      gsap
        .timeline({
          onComplete: () => idleTapRef.current?.resume(),
        })
        .to(hand, {
          rotate: -13,
          x: -5,
          y: 4,
          scale: 0.9,
          duration: 0.08,
          ease: "power2.in",
        })
        .to(hand, {
          rotate: 0,
          x: 0,
          y: 0,
          scale: 1,
          duration: 0.2,
          ease: "back.out(2.5)",
        });
    };

    const setMode = (next: CursorMode) => {
      if (modeRef.current === next) return;
      modeRef.current = next;
      setModeState(next);

      gsap.to(iconRef.current, {
        scale: MODE_SCALE[next],
        duration: 0.2,
        ease: "power2.out",
      });
    };

    const detectMode = (target: HTMLElement): CursorMode => {
      const explicit = target.closest("[data-cursor]")?.getAttribute("data-cursor");
      if (explicit === "VIEW") return "image";
      if (explicit === "DISCOVER") return "button";

      if (target.closest("nav a, header a")) return "link";
      if (target.closest(".image-reveal, [data-cursor='VIEW']")) return "image";
      if (target.closest("button, [type='submit'], .btn-luxury, [data-cursor='DISCOVER']"))
        return "button";
      if (target.closest("a")) return "link";
      return "default";
    };

    const onMove = (e: MouseEvent) => {
      xTo(e.clientX - FINGERTIP.x);
      yTo(e.clientY - FINGERTIP.y);
      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }
      setMode(detectMode(e.target as HTMLElement));
    };

    const onLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    gsap.set(iconRef.current, { scale: MODE_SCALE.default });

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", playClick);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    return () => {
      idleTapRef.current?.kill();
      gsap.killTweensOf(hand);
      document.body.classList.remove("luxury-cursor");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", playClick);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
    };
  }, [desktop, reduced]);

  if (!desktop || reduced) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 z-[9999] pointer-events-none"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 0.15s ease" }}
      aria-hidden="true"
    >
      <div
        ref={iconRef}
        className="relative will-change-transform tap-cursor-wrap"
        data-mode={mode}
      >
        <div ref={handRef} className="w-12 h-12">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/cursor/tap-hand.png"
            alt=""
            width={48}
            height={48}
            className="w-full h-full object-contain select-none pointer-events-none"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
