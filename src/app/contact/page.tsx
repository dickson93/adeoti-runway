import type { Metadata } from "next";
import PageShell from "@/components/layout/PageShell";
import EditorialHero from "@/components/ui/EditorialHero";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import FloatingLabelField from "@/components/ui/FloatingLabelField";
import MagneticButton from "@/components/ui/MagneticButton";
import { IMAGES, SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Contact — ${SITE.name}`,
  description: "Begin a conversation with ADEOTI — enquiries, press, and private consultations.",
  openGraph: {
    title: `Contact — ${SITE.name}`,
    description: "Begin a conversation with ADEOTI.",
  },
};

const CONTACT_INFO = [
  { label: "Studio", value: "ADEOTI Fashion House", sub: "Accra · Lagos · Global" },
  { label: "Email", value: "contact@adeoti.com", sub: "General enquiries" },
  { label: "Press", value: "press@adeoti.com", sub: "Media & collaborations" },
  { label: "Location", value: "Accra, Ghana", sub: "By appointment" },
];

export default function ContactPage() {
  return (
    <PageShell>
      <EditorialHero
        image={IMAGES.hero.contact}
        alt="Contact ADEOTI"
        eyebrow="Contact"
        title="Begin A Conversation"
        subtitle="For collection enquiries, press requests, or private consultations — we welcome your message."
      />

      <section className="py-28 md:py-36 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-28">
          {/* Contact info */}
          <RevealOnScroll>
            <div className="space-y-10">
              {CONTACT_INFO.map((item) => (
                <div key={item.label} className="border-t border-charcoal/10 pt-6">
                  <span className="text-meta text-muted text-[9px]">{item.label}</span>
                  <p className="font-display text-xl md:text-2xl font-bold text-charcoal mt-2">
                    {item.value}
                  </p>
                  <p className="text-caption text-xs text-muted mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>

          {/* Form */}
          <RevealOnScroll delay={0.15}>
            <form className="space-y-10" action="#" method="post">
              <FloatingLabelField id="name" label="Name" required />
              <FloatingLabelField id="email" label="Email" type="email" required />
              <FloatingLabelField
                id="subject"
                label="Subject"
                options={[
                  { value: "general", label: "General Enquiry" },
                  { value: "press", label: "Press" },
                  { value: "collaboration", label: "Collaboration" },
                  { value: "wholesale", label: "Wholesale" },
                  { value: "consultation", label: "Private Consultation" },
                ]}
              />
              <FloatingLabelField id="message" label="Message" rows={5} required />
              <MagneticButton type="submit">Send Message</MagneticButton>
            </form>
          </RevealOnScroll>
        </div>
      </section>

      {/* Private Consultation */}
      <section className="py-28 md:py-36 px-6 md:px-12 bg-charcoal text-cream">
        <div className="max-w-3xl mx-auto text-center">
          <RevealOnScroll>
            <p className="text-meta text-cream/40 text-[10px] mb-6">Private Experience</p>
            <h2 className="font-display text-4xl md:text-5xl font-bold leading-tight mb-6">
              Private Consultation
            </h2>
            <p className="text-caption text-cream/50 text-sm md:text-base leading-relaxed max-w-md mx-auto mb-10">
              Schedule a one-on-one appointment at our Accra atelier — for collection previews,
              bespoke enquiries, and personal styling.
            </p>
            <MagneticButton href="mailto:contact@adeoti.com?subject=Private Consultation Request">
              Request Appointment
            </MagneticButton>
          </RevealOnScroll>
        </div>
      </section>
    </PageShell>
  );
}
