import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import EditorialHero from "@/components/ui/EditorialHero";
import ImageReveal from "@/components/ui/ImageReveal";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionHeading from "@/components/ui/SectionHeading";
import NewsletterForm from "@/components/ui/NewsletterForm";
import { IMAGES, JOURNAL_ARTICLES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Journal — ${SITE.name}`,
  description: "ADEOTI Journal — editorial stories on craft, culture, and contemporary fashion.",
  openGraph: {
    title: `Journal — ${SITE.name}`,
    description: "Stories from the world of ADEOTI.",
  },
};

export default function JournalPage() {
  const featured = JOURNAL_ARTICLES.find((a) => a.featured)!;
  const rest = JOURNAL_ARTICLES.filter((a) => !a.featured);

  return (
    <PageShell>
      <EditorialHero
        image={IMAGES.hero.journal}
        alt="ADEOTI Journal"
        eyebrow="Editorial"
        title="Journal"
        subtitle="Stories of craft, culture, and the quiet moments behind every collection."
      />

      {/* Featured story */}
      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll>
            <span className="text-meta text-burgundy text-[9px]">Featured Story</span>
          </RevealOnScroll>
          <Link href="#" className="group block mt-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 overflow-hidden">
                <ImageReveal
                  src={featured.image}
                  alt={featured.title}
                  aspect="aspect-[4/3]"
                />
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-center gap-4 mb-4">
                  <span className="text-meta text-burgundy text-[9px]">{featured.category}</span>
                  <span className="text-meta text-muted text-[9px]">{featured.readTime} read</span>
                </div>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal leading-[1.05] group-hover:text-burgundy transition-colors duration-500">
                  {featured.title}
                </h2>
                <p className="text-caption text-sm md:text-base leading-relaxed mt-6 mb-6">
                  {featured.excerpt}
                </p>
                <span className="text-meta text-charcoal/40 text-[10px] group-hover:text-burgundy transition-colors">
                  {featured.date} — Read Story →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-28 md:py-36 px-6 md:px-12 border-t border-charcoal/5">
        <div className="max-w-7xl mx-auto">
          <RevealOnScroll className="mb-16 md:mb-20">
            <SectionHeading index="Stories" title="Latest Articles" />
          </RevealOnScroll>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-10">
            {rest.map((article, i) => (
              <RevealOnScroll key={article.slug} delay={i * 0.08}>
                <Link href="#" className="group block">
                  <div className="overflow-hidden mb-6">
                    <ImageReveal
                      src={article.image}
                      alt={article.title}
                      aspect="aspect-[4/3]"
                    />
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-meta text-burgundy text-[9px]">{article.category}</span>
                    <span className="text-meta text-muted text-[9px]">{article.date}</span>
                  </div>
                  <h3 className="font-display text-xl md:text-2xl font-bold text-charcoal group-hover:text-burgundy transition-colors duration-500 leading-tight">
                    {article.title}
                  </h3>
                  <p className="text-caption text-sm mt-3 leading-relaxed line-clamp-2">
                    {article.excerpt}
                  </p>
                  <span className="text-meta text-muted text-[9px] mt-4 inline-block">
                    {article.readTime} read
                  </span>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-28 md:py-36 px-6 md:px-12 bg-charcoal text-cream">
        <div className="max-w-xl mx-auto text-center">
          <RevealOnScroll>
            <SectionHeading
              title="Receive Stories from ADEOTI"
              subtitle="Editorial previews, collection insights, and atelier notes — delivered with restraint."
              align="center"
              light
            />
            <div className="mt-10 flex justify-center">
              <NewsletterForm light />
            </div>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
