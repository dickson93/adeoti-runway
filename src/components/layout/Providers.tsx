"use client";

import { useEffect, useState } from "react";
import GrainOverlay from "@/components/ui/GrainOverlay";
import Navigation from "@/components/layout/Navigation";
import GsapRouteCleanup from "@/components/motion/GsapRouteCleanup";
import ScrollProgress from "@/components/motion/ScrollProgress";
import AmbientLayer from "@/components/motion/AmbientLayer";
import { usePathname } from "next/navigation";

export default function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isLoading, setIsLoading] = useState(isHome);

  useEffect(() => {
    if (!isHome) {
      setIsLoading(false);
      return;
    }

    const check = () => setIsLoading(document.body.classList.contains("loading"));
    check();

    const observer = new MutationObserver(check);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, [isHome]);

  const showChrome = !isLoading;

  return (
    <>
      <GsapRouteCleanup />
      {showChrome && (
        <>
          <AmbientLayer />
          <ScrollProgress />
          <GrainOverlay />
        </>
      )}
      {!isLoading && <Navigation />}
      {children}
    </>
  );
}
