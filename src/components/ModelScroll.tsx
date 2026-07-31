"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import TextOverlays from "./TextOverlays";
import { useReducedMotion } from "@/lib/motion";

const MODEL_DROP_PX = 72;

interface ModelScrollProps {
  images: HTMLImageElement[];
}

export default function ModelScroll({ images }: ModelScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const currentFrameRef = useRef<number>(0);
  const rafIdRef = useRef<number>(0);
  const isDrawingRef = useRef<boolean>(false);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 75]);

  const drawFrame = useCallback(
    (index: number) => {
      const canvas = canvasRef.current;
      const img = images[index];
      if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

      const ctx = canvas.getContext("2d", { alpha: false });
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const rect = canvas.getBoundingClientRect();

      const targetWidth = rect.width * dpr;
      const targetHeight = rect.height * dpr;

      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = rect.width / rect.height;

      let drawWidth: number, drawHeight: number, drawX: number, drawY: number;

      if (imgAspect > canvasAspect) {
        drawWidth = rect.width;
        drawHeight = rect.width / imgAspect;
        drawX = 0;
        drawY = (rect.height - drawHeight) / 2 + MODEL_DROP_PX;
      } else {
        drawHeight = rect.height;
        drawWidth = rect.height * imgAspect;
        drawX = (rect.width - drawWidth) / 2;
        drawY = MODEL_DROP_PX;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#F4F3F0";
      ctx.fillRect(0, 0, rect.width, rect.height);
      ctx.drawImage(img, drawX, drawY, drawWidth, drawHeight);
    },
    [images]
  );

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const rounded = Math.round(latest);
    const clamped = Math.max(0, Math.min(75, rounded));

    if (clamped !== currentFrameRef.current) {
      currentFrameRef.current = clamped;

      if (!isDrawingRef.current) {
        isDrawingRef.current = true;
        rafIdRef.current = requestAnimationFrame(() => {
          drawFrame(currentFrameRef.current);
          isDrawingRef.current = false;
        });
      }
    }
  });

  // Initial draw once canvas has dimensions
  useEffect(() => {
    if (images.length === 0) return;

    let attempts = 0;
    const tryDraw = () => {
      const canvas = canvasRef.current;
      if (canvas && canvas.getBoundingClientRect().width > 0) {
        drawFrame(0);
        setReady(true);
        return;
      }
      if (attempts < 20) {
        attempts++;
        requestAnimationFrame(tryDraw);
      }
    };

    tryDraw();

    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [images, drawFrame]);

  // Reduced motion fallback
  useEffect(() => {
    if (!reduced) return;

    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      const progress = scrollable > 0 ? Math.max(0, Math.min(1, -rect.top / scrollable)) : 0;
      const frame = Math.round(progress * 75);
      if (frame !== currentFrameRef.current) {
        currentFrameRef.current = frame;
        drawFrame(frame);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [reduced, drawFrame]);

  return (
    <section
      ref={containerRef}
      className={`relative ${reduced ? "h-[300vh]" : "h-[500vh]"}`}
      id="runway"
      aria-label="Runway collection scroll experience"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full"
          style={{ background: "#F4F3F0", opacity: ready ? 1 : 0, transition: "opacity 0.4s ease" }}
        />

        {/* Soft top fade — blends nav into hero without a visible seam */}
        <div
          className="absolute inset-x-0 top-0 h-28 md:h-32 pointer-events-none z-[6]"
          style={{
            background:
              "linear-gradient(to bottom, #F4F3F0 0%, rgba(244,243,240,0.92) 35%, rgba(244,243,240,0.45) 65%, transparent 100%)",
          }}
          aria-hidden="true"
        />

        <TextOverlays scrollProgress={scrollYProgress} />

        <div
          className="absolute inset-0 pointer-events-none z-[5]"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(17,17,17,0.08) 100%)",
          }}
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
