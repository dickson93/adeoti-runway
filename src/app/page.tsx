"use client";

import { useState, useEffect, useRef } from "react";
import Preloader from "@/components/Preloader";
import ModelScroll from "@/components/ModelScroll";
import Footer from "@/components/Footer";

const TOTAL_FRAMES = 76;
const PRELOADER_DURATION_MS = 3000;
const HOLD_AT_100_MS = 500;
const MAX_WAIT_MS = 5500;

function preloadImages(count: number): Promise<HTMLImageElement[]> {
  return new Promise((resolve) => {
    const images: HTMLImageElement[] = new Array(count);
    let loaded = 0;
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      resolve(images.filter(Boolean));
    };

    const timeout = setTimeout(finish, MAX_WAIT_MS);

    for (let i = 1; i <= count; i++) {
      const img = new Image();
      img.src = `/sequence/ezgif-frame-${String(i).padStart(3, "0")}.jpg`;

      const handleComplete = () => {
        loaded++;
        if (loaded === count) {
          clearTimeout(timeout);
          finish();
        }
      };

      img.onload = handleComplete;
      img.onerror = () => {
        console.warn(`Failed to load frame ${i}`);
        handleComplete();
      };

      images[i - 1] = img;
    }
  });
}

export default function Home() {
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [displayProgress, setDisplayProgress] = useState(0);
  const [imagesReady, setImagesReady] = useState(false);
  const [timerComplete, setTimerComplete] = useState(false);
  const [isPreloaderComplete, setIsPreloaderComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const forcedRef = useRef(false);

  // Timer-based progress 0 → 100 over 3 seconds
  useEffect(() => {
    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const nextProgress = Math.min(
        100,
        Math.round((elapsed / PRELOADER_DURATION_MS) * 100)
      );

      setDisplayProgress(nextProgress);

      if (nextProgress >= 100) {
        setTimerComplete(true);
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Preload runway frames (with timeout fallback)
  useEffect(() => {
    preloadImages(TOTAL_FRAMES).then((loadedImages) => {
      setImages(loadedImages);
      setImagesReady(true);
    });
  }, []);

  // Hard fallback — never stay stuck on preloader
  useEffect(() => {
    const force = setTimeout(() => {
      if (forcedRef.current) return;
      forcedRef.current = true;
      setDisplayProgress(100);
      setTimerComplete(true);
      setImagesReady(true);
      setIsPreloaderComplete(true);
      setShowContent(true);
      document.body.classList.remove("loading");
    }, MAX_WAIT_MS + HOLD_AT_100_MS);

    return () => clearTimeout(force);
  }, []);

  // Begin preloader exit when both timer and images are ready
  useEffect(() => {
    if (!imagesReady || !timerComplete) return;

    const timer = setTimeout(() => {
      setIsPreloaderComplete(true);
    }, HOLD_AT_100_MS);

    return () => clearTimeout(timer);
  }, [imagesReady, timerComplete]);

  // Fallback reveal if exit animation callback doesn't fire
  useEffect(() => {
    if (!isPreloaderComplete) return;

    const fallback = setTimeout(() => {
      setShowContent(true);
      document.body.classList.remove("loading");
    }, 1200);

    return () => clearTimeout(fallback);
  }, [isPreloaderComplete]);

  const handlePreloaderExit = () => {
    setShowContent(true);
    document.body.classList.remove("loading");
  };

  const canShowRunway = showContent && images.length > 0;

  return (
    <main className="bg-cream min-h-screen">
      <Preloader
        progress={displayProgress}
        isComplete={isPreloaderComplete}
        onExitComplete={handlePreloaderExit}
      />

      {canShowRunway && (
        <>
          <ModelScroll images={images} />
          <Footer />
        </>
      )}
    </main>
  );
}
