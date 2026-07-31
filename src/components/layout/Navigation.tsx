"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";
import { NAV_LINKS, SITE } from "@/lib/constants";
import { menuItem, staggerContainer, useReducedMotion } from "@/lib/motion";
import LuxuryLink from "@/components/ui/LuxuryLink";

export default function Navigation() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [lastY, setLastY] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const homeAtTop = isHome && !scrolled;
  const hideNav = isHome && isLoading;

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      if (y > 200 && y > lastY + 8) setHidden(true);
      else if (y < lastY - 8) setHidden(false);
      setLastY(y);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastY]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const check = () => setIsLoading(document.body.classList.contains("loading"));
    check();
    const observer = new MutationObserver(check);
    observer.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  if (hideNav) return null;

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          homeAtTop
            ? "bg-gradient-to-b from-cream via-cream/75 to-transparent"
            : "bg-cream/95 backdrop-blur-md border-b border-charcoal/5"
        }`}
        initial={false}
        animate={{ y: hidden && !menuOpen ? -100 : 0 }}
        transition={{ duration: reduced ? 0 : 0.5, ease: [0.76, 0, 0.24, 1] }}
      >
        <nav
          className="max-w-7xl mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className="font-display text-xl md:text-2xl font-bold tracking-wider text-charcoal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2"
          >
            {SITE.name}
          </Link>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <LuxuryLink href={link.href}>{link.label}</LuxuryLink>
              </li>
            ))}
          </ul>

          <button
            type="button"
            className="lg:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            <span
              className={`block w-6 h-px bg-charcoal transition-transform duration-300 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-charcoal transition-opacity duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block w-6 h-px bg-charcoal transition-transform duration-300 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-charcoal lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.4 }}
          >
            <motion.nav
              className="flex flex-col justify-center items-start h-full px-10 md:px-16 gap-2"
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <motion.div key={link.href} variants={menuItem}>
                  <Link
                    href={link.href}
                    className="font-display text-5xl md:text-6xl font-bold text-cream/90 hover:text-cream transition-colors tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.p
                variants={menuItem}
                className="text-meta text-cream/30 text-[10px] mt-12 tracking-ultra-wide"
              >
                {SITE.tagline}
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
