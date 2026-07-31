"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useReducedMotion } from "@/lib/motion";

interface MagneticButtonProps {
  href?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline";
  onClick?: () => void;
  type?: "button" | "submit";
}

export default function MagneticButton({
  href,
  children,
  className = "",
  variant = "primary",
  onClick,
  type = "button",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    gsap.to(ref.current, { x, y, duration: 0.5, ease: "power3.out" });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1, 0.5)" });
  };

  const baseClass = variant === "primary" ? "btn-luxury" : "btn-luxury-outline";

  const inner = (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block will-change-transform"
      data-cursor="DISCOVER"
    >
      <span className={`${baseClass} group ${className}`}>
        <span className="relative z-10 flex items-center gap-3">{children}</span>
      </span>
    </div>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
      >
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
    >
      {inner}
    </button>
  );
}
