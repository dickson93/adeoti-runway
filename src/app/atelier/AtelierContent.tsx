"use client";

import PageShell from "@/components/layout/PageShell";
import EditorialHero from "@/components/ui/EditorialHero";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitHeadline from "@/components/motion/SplitHeadline";
import { ATELIER_STEPS, IMAGES, STUDIO_GALLERY } from "@/lib/constants";

export default function AtelierContent() {
  return (
    <PageShell>
      <EditorialHero
        image={IMAGES.hero.atelier}
        alt="ADEOTI Atelier"
        eyebrow="Behind the Scenes"
        title={"Where Ideas\nBecome Form"}
        subtitle="Inside the creative process — from first sketch to final stitch."
      />

      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <SplitHeadline
              text="The atelier is where narrative becomes garment — a space of experimentation, precision, and quiet obsession."
              as="p"
              animateOnMount={false}
              splitBy="word"
              className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-charcoal leading-[1.1] max-w-4xl"
            />
          </RevealOnScroll>
        </div>
      </section>

      <section className="pb-20">
        <RevealOnScroll className="px-6 md:px-12 mb-12 max-w-7xl mx-auto">
          <SectionHeading
            index="Process"
            title="Creative Process Journey"
            subtitle="Five stages from concept to creation."
          />
        </RevealOnScroll>

        {/* Horizontal scroll gallery — CSS only, no GSAP pin */}
        <div className="overflow-x-auto snap-x snap-mandatory scrollbar-hide px-6 md:px-12">
          <div className="flex gap-6 md:gap-10 w-max pb-4">
            {ATELIER_STEPS.map((step) => (
              <article
                key={step.step}
                className="shrink-0 w-[85vw] md:w-[42vw] lg:w-[32vw] snap-center"
              >
                <div className="aspect-[4/5] overflow-hidden relative group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                    <span className="text-meta text-cream/50 text-[9px]">{step.step}</span>
                    <h3 className="font-display text-3xl md:text-4xl font-bold text-cream mt-2">
                      {step.title}
                    </h3>
                    <p className="text-meta text-cream/40 text-[9px] mt-1">{step.subtitle}</p>
                  </div>
                </div>
                <p className="text-caption text-sm mt-6 leading-relaxed max-w-sm">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36 px-6 md:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="mb-16">
            <SectionHeading
              index="Studio"
              title="Studio Gallery"
              subtitle="Sketches, fabrics, details, and the quiet work of preparation."
              light
            />
          </RevealOnScroll>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {STUDIO_GALLERY.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.06}>
                <div className="group relative aspect-square overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/40 transition-colors duration-500 flex items-end p-4 md:p-6">
                    <div>
                      <span className="text-meta text-cream/50 text-[8px]">{item.category}</span>
                      <p className="font-display text-sm md:text-base font-bold text-cream mt-1">
                        {item.title}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <RevealOnScroll>
            <SectionHeading
              title="Experience the Collection"
              subtitle="See the finished work — born from this process."
              align="center"
            />
            <div className="mt-12 flex justify-center">
              <MagneticButton href="/collection">View Collection</MagneticButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
