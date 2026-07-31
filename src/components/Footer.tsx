"use client";

import Link from "next/link";
import { FOOTER_LINKS, SITE, SOCIAL_LINKS } from "@/lib/constants";
import LuxuryLink from "@/components/ui/LuxuryLink";
import NewsletterForm from "@/components/ui/NewsletterForm";

interface FooterProps {
  newsletterHeading?: string;
}

export default function Footer({ newsletterHeading }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream" role="contentinfo">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="font-display text-2xl font-bold tracking-wider text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              {SITE.name}
            </Link>
            <p className="text-caption text-cream/40 text-xs mt-4 max-w-xs leading-relaxed">
              {SITE.tagline}. Where heritage patterns meet modern silhouettes.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-meta text-cream/40 text-[9px] mb-6">Navigate</h3>
            <ul className="flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <LuxuryLink href={link.href} light>
                    {link.label}
                  </LuxuryLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-meta text-cream/40 text-[9px] mb-6">Follow</h3>
            <ul className="flex flex-col gap-3">
              {SOCIAL_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="luxury-link group relative inline-block text-[10px] font-body font-semibold uppercase tracking-[0.18em] text-cream/50 hover:text-cream transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
                  >
                    {link.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-cream transition-transform duration-500 ease-out group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-meta text-cream/40 text-[9px] mb-6">Newsletter</h3>
            <p className="text-caption text-cream/40 text-xs mb-4 leading-relaxed">
              {newsletterHeading ?? "Receive collection previews and editorial stories."}
            </p>
            <NewsletterForm light />
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-cream/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-[9px] font-body font-semibold uppercase tracking-[0.15em] text-cream/30">
            © {currentYear} {SITE.name}. All rights reserved.
          </span>
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="text-[9px] font-body font-semibold uppercase tracking-[0.15em] text-cream/30 hover:text-cream/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              Privacy
            </Link>
            <Link
              href="/contact"
              className="text-[9px] font-body font-semibold uppercase tracking-[0.15em] text-cream/30 hover:text-cream/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
            >
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
