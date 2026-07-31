"use client";

import Link from "next/link";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useReducedMotion } from "@/lib/motion";

interface LuxuryLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  light?: boolean;
  onClick?: () => void;
}

export default function LuxuryLink({
  href,
  children,
  className = "",
  light = false,
  onClick,
}: LuxuryLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;
  const ref = useRef<HTMLAnchorElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    gsap.to(ref.current, {
      x: (e.clientX - rect.left - rect.width / 2) * 0.18,
      y: (e.clientY - rect.top - rect.height / 2) * 0.18,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.6)" });
  };

  return (
    <Link
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`luxury-link group relative inline-block text-[10px] font-body font-semibold uppercase tracking-[0.18em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 will-change-transform ${
        light
          ? active
            ? "text-cream"
            : "text-cream/60 hover:text-cream"
          : active
            ? "text-burgundy"
            : "text-charcoal/70 hover:text-charcoal"
      } ${className}`}
      aria-current={active ? "page" : undefined}
    >
      {children}
      <span
        className={`absolute -bottom-1 left-0 h-px w-full origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 ${
          light ? "bg-cream" : "bg-burgundy"
        } ${active ? "scale-x-100" : "scale-x-0"}`}
      />
    </Link>
  );
}
