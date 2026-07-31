import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import EditorialHero from "@/components/ui/EditorialHero";
import LookCard from "@/components/ui/LookCard";
import ImageReveal from "@/components/ui/ImageReveal";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import { COLLECTION_LOOKS, CRAFT_DETAILS, IMAGES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Collection — ${SITE.name}`,
  description:
    "ADEOTI Collection 2026 — an editorial presentation of heritage-inspired contemporary fashion.",
  openGraph: {
    title: `Collection 2026 — ${SITE.name}`,
    description: "Where heritage meets contemporary expression.",
  },
};

export default function CollectionPage() {
  return (
    <PageShell>
      <EditorialHero
        image={IMAGES.hero.collection}
        alt="ADEOTI Collection 2026"
        eyebrow="Collection 2026"
        title={"ADEOTI\nCollection 2026"}
        subtitle="Where heritage meets contemporary expression."
      />

      {/* Editorial intro */}
      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <p className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.1] max-w-4xl">
              Fifteen looks. One narrative. A study in pattern, proportion, and cultural continuity.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <p className="text-caption text-sm md:text-base max-w-xl mt-10 leading-relaxed">
              The 2026 Runway Collection distils generations of textile tradition into garments
              designed for fluid movement and effortless presence — fashion as cultural memory.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Editorial gallery — asymmetric magazine grid */}
      <section className="pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <RevealOnScroll className="mb-16 md:mb-20">
            <SectionHeading index="Gallery" title="The Looks" subtitle="Runway Collection 2026 — editorial presentation." />
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 auto-rows-auto">
            {COLLECTION_LOOKS.map((look, i) => (
              <LookCard key={look.id} look={look} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Craftsmanship — Made With Intention */}
      <section className="py-28 md:py-36 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <RevealOnScroll className="mb-20">
            <SectionHeading
              index="Craft"
              title="Made With Intention"
              subtitle="Every material chosen. Every stitch considered."
              light
            />
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {CRAFT_DETAILS.map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.1}>
                <div className="group">
                  <div className="aspect-[16/10] overflow-hidden mb-6">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h4 className="font-display text-xl md:text-2xl font-bold mb-3">{item.title}</h4>
                  <p className="text-caption text-cream/50 text-sm leading-relaxed">{item.text}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Fabric close-up */}
      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <RevealOnScroll>
            <ImageReveal src={IMAGES.textile} alt="Fabric close-up detail" aspect="aspect-[4/5]" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <SectionHeading
              index="Detail"
              title="The Material Language"
              subtitle="Close enough to feel the weave. Far enough to see the pattern."
            />
            <p className="text-caption text-sm md:text-base mt-8 leading-relaxed">
              Our fabrics are not chosen from swatch books — they are discovered through
              relationships with artisans, visits to weaving communities, and an obsessive
              attention to the way cloth responds to light, body, and time.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 md:py-36 px-6 md:px-12 border-t border-charcoal/5">
        <div className="max-w-3xl mx-auto text-center">
          <RevealOnScroll>
            <SectionHeading
              title="Discover the ADEOTI World"
              subtitle="Explore the story behind the collection."
              align="center"
            />
            <div className="mt-12 flex justify-center">
              <MagneticButton href="/heritage">Explore Heritage</MagneticButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
