import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import EditorialHero from "@/components/ui/EditorialHero";
import HeritageTimeline from "@/components/ui/HeritageTimeline";
import PinnedNarrative from "@/components/motion/PinnedNarrative";
import ImageReveal from "@/components/ui/ImageReveal";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import MagneticButton from "@/components/ui/MagneticButton";
import SplitHeadline from "@/components/motion/SplitHeadline";
import { FOUNDER, IMAGES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Heritage — ${SITE.name}`,
  description:
    "Discover the ADEOTI story — rooted in heritage, designed for tomorrow.",
  openGraph: {
    title: `Heritage — ${SITE.name}`,
    description: "Rooted in Heritage. Designed for Tomorrow.",
  },
};

const PINNED_SLIDES = [
  {
    title: "Artisans",
    label: "The Makers",
    text: "We work with master craftspeople across West Africa — weavers, dyers, embroiderers — whose knowledge spans generations.",
    image: IMAGES.sewing,
  },
  {
    title: "Textiles",
    label: "Cultural Archive",
    text: "From Adire resist-dyeing to Aso-Oke ceremonial weaving, our textile library is a living archive — reinterpreted, never replicated.",
    image: IMAGES.textile,
  },
  {
    title: "Hand Finishing",
    label: "Invisible Detail",
    text: "Hand-finished hems, pattern-matched seams, concealed closures — the details that separate craft from commodity are felt, never announced.",
    image: IMAGES.fabric,
  },
];

export default function HeritagePage() {
  return (
    <PageShell>
      <EditorialHero
        image={IMAGES.hero.heritage}
        alt="ADEOTI Heritage"
        eyebrow="Our Story"
        title={"Rooted in Heritage.\nDesigned for Tomorrow."}
        subtitle="Enter the ADEOTI archive — where cultural memory becomes contemporary expression."
      />

      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <SectionHeading index="Philosophy" title="Brand Philosophy" />
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <SplitHeadline
              text="ADEOTI celebrates identity, craftsmanship and cultural expression through modern fashion."
              as="p"
              animateOnMount={false}
              splitBy="word"
              className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.1] max-w-5xl mt-12"
            />
          </RevealOnScroll>
          <RevealOnScroll delay={0.25}>
            <p className="text-caption text-sm md:text-base max-w-2xl mt-10 leading-relaxed">
              We believe luxury is not excess — it is intention. Every garment we create is a
              dialogue between ancestral knowledge and contemporary vision.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="px-6 md:px-12 mb-28 md:mb-36">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <ImageReveal src={IMAGES.architecture} alt="ADEOTI cultural inspiration" aspect="aspect-[21/9]" />
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-28 md:py-36 px-6 md:px-12 bg-cream border-y border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="mb-20 text-center">
            <SectionHeading
              index="Timeline"
              title="Our Journey"
              subtitle="Three decades of exploration, craft, and creative evolution."
              align="center"
            />
          </RevealOnScroll>
          <HeritageTimeline />
        </div>
      </section>

      <PinnedNarrative
        statement="Crafted Through Generations"
        subtitle="Craftsmanship"
        slides={PINNED_SLIDES}
      />

      <section className="py-28 md:py-36 px-6 md:px-12 bg-charcoal text-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <RevealOnScroll>
            <div className="aspect-[3/4] overflow-hidden max-w-md image-reveal" data-cursor="VIEW">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FOUNDER.image}
                alt={FOUNDER.name}
                className="w-full h-full object-cover transition-transform duration-[1.4s] hover:scale-105"
                loading="lazy"
              />
            </div>
          </RevealOnScroll>
          <RevealOnScroll delay={0.15}>
            <p className="text-meta text-cream/40 text-[10px] mb-6">Creative Vision</p>
            <SplitHeadline
              text="Meet the creative vision behind ADEOTI."
              as="h2"
              animateOnMount={false}
              splitBy="word"
              className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6 text-cream"
            />
            <p className="font-display text-xl md:text-2xl font-bold text-cream/80 italic leading-relaxed mb-8">
              &ldquo;{FOUNDER.quote}&rdquo;
            </p>
            <p className="text-caption text-cream/50 text-sm leading-relaxed mb-6">{FOUNDER.bio}</p>
            <p className="text-meta text-cream/60 text-[10px]">
              {FOUNDER.name} — {FOUNDER.role}
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <RevealOnScroll>
            <SectionHeading
              title="Experience the Collection"
              subtitle="See how heritage becomes garment."
              align="center"
            />
            <div className="mt-12 flex justify-center gap-4 flex-wrap">
              <MagneticButton href="/collection">View Collection</MagneticButton>
              <MagneticButton href="/atelier" variant="outline">
                Visit Atelier
              </MagneticButton>
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
