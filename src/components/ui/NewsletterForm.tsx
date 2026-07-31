"use client";

import { FormEvent, useState } from "react";
import MagneticButton from "./MagneticButton";

export default function NewsletterForm({ light = false }: { light?: boolean }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <p className={`text-meta text-[10px] ${light ? "text-cream/60" : "text-muted"}`}>
        Thank you for subscribing.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 w-full max-w-md">
      <label htmlFor="newsletter-email" className="sr-only">
        Email address
      </label>
      <input
        id="newsletter-email"
        type="email"
        required
        placeholder="Your email"
        className={`flex-1 px-4 py-3 text-sm font-body bg-transparent border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy transition-colors ${
          light
            ? "border-cream/20 text-cream placeholder:text-cream/30 focus-visible:ring-offset-charcoal"
            : "border-charcoal/15 text-charcoal placeholder:text-muted focus-visible:ring-offset-cream"
        }`}
      />
      <MagneticButton type="submit" variant="primary" className="!px-6 !py-3 text-xs">
        Subscribe
      </MagneticButton>
    </form>
  );
}
