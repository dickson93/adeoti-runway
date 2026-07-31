/** Runway sequence frames — homepage only */
export function frameSrc(num: string | number) {
  const padded = String(num).padStart(3, "0");
  return `/sequence/ezgif-frame-${padded}.jpg`;
}

/** Verified Unsplash fashion photo IDs (return 200) */
export const FASHION_PHOTOS = [
  "photo-1539109136881-3be0616acf4b",
  "photo-1515886657613-9f3515b0c78f",
  "photo-1490481651871-ab68de25d43d",
  "photo-1469334031218-e382a71b716b",
  "photo-1617127365659-c47fa864d8bc",
  "photo-1509631179647-0177331693ae",
  "photo-1581044777550-4cfa60707c03",
  "photo-1434389677669-e08b4cac3105",
  "photo-1566174053879-31528523f8ae",
  "photo-1558618666-fcd25c85cd64",
  "photo-1573496359142-b8d87734a5a2",
  "photo-1524504388940-b1c1722653e1",
  "photo-1542272604-787c3835535d",
  "photo-1441986300917-64674bd600d8",
  "photo-1486406146926-c627a92ad1ab",
] as const;

/** Curated Unsplash fashion photography — inner pages only (not homepage runway) */
export function fashionImg(id: string, width = 1400) {
  return `https://images.unsplash.com/${id}?ixlib=rb-4.0.3&auto=format&fit=crop&w=${width}&q=80`;
}

export const IMAGES = {
  hero: {
    collection: fashionImg(FASHION_PHOTOS[0], 1920),
    heritage: fashionImg(FASHION_PHOTOS[7], 1920),
    atelier: fashionImg(FASHION_PHOTOS[6], 1920),
    journal: fashionImg(FASHION_PHOTOS[8], 1920),
    contact: fashionImg(FASHION_PHOTOS[1], 1920),
  },
  textile: fashionImg(FASHION_PHOTOS[7], 1200),
  fabric: fashionImg(FASHION_PHOTOS[9], 1200),
  sewing: fashionImg(FASHION_PHOTOS[6], 1200),
  sketch: fashionImg(FASHION_PHOTOS[6], 1200),
  runway: fashionImg(FASHION_PHOTOS[5], 1200),
  portrait: fashionImg(FASHION_PHOTOS[10], 800),
  architecture: fashionImg(FASHION_PHOTOS[3], 1400),
  studio: fashionImg(FASHION_PHOTOS[4], 1200),
} as const;

export const SITE = {
  name: "ADEOTI",
  tagline: "The Runway Collection",
  description:
    "Experience ADEOTI's runway collection — where intricate heritage patterns meet modern denim silhouettes.",
} as const;

/** Production URL — auto-detects Vercel; override with NEXT_PUBLIC_SITE_URL */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (explicit) return explicit;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return "http://localhost:3000";
}

export const NAV_LINKS = [
  { label: "Collection", href: "/collection" },
  { label: "Heritage", href: "/heritage" },
  { label: "Atelier", href: "/atelier" },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
] as const;

export const FOOTER_LINKS = [...NAV_LINKS] as const;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://instagram.com/adeoti" },
  { label: "Pinterest", href: "https://pinterest.com/adeoti" },
  { label: "YouTube", href: "https://youtube.com/@adeoti" },
] as const;

export type CollectionLook = {
  id: string;
  number: string;
  title: string;
  collection: string;
  fabric: string;
  description: string;
  image: string;
  layout: "full" | "half" | "tall";
};

export const COLLECTION_LOOKS: CollectionLook[] = [
  { id: "01", number: "Look 01", title: "Indigo Narrative", collection: "Runway 2026", fabric: "Hand-loomed indigo denim", description: "Structured shoulders with a fluid hem — heritage jacquard woven into contemporary silhouette.", image: fashionImg(FASHION_PHOTOS[0]), layout: "full" },
  { id: "02", number: "Look 02", title: "Woven Silence", collection: "Runway 2026", fabric: "Organic cotton blend", description: "Tonal embroidery across architectural drape. Concealed closure, exposed intention.", image: fashionImg(FASHION_PHOTOS[1]), layout: "half" },
  { id: "03", number: "Look 03", title: "Crimson Thread", collection: "Runway 2026", fabric: "Burgundy selvedge denim", description: "Geometric inlay referencing Adire resist patterns. Extended silhouette.", image: fashionImg(FASHION_PHOTOS[2]), layout: "half" },
  { id: "04", number: "Look 04", title: "Urban Heritage", collection: "Runway 2026", fabric: "Raw selvedge denim", description: "Hand-applied cultural motif on contemporary cut. Denim as canvas.", image: fashionImg(FASHION_PHOTOS[3]), layout: "tall" },
  { id: "05", number: "Look 05", title: "Golden Hour", collection: "Runway 2026", fabric: "Silk-cotton blend", description: "Warm ochre tones inspired by Sahel landscapes. Effortless drape.", image: fashionImg(FASHION_PHOTOS[4]), layout: "half" },
  { id: "06", number: "Look 06", title: "Architectural Form", collection: "Runway 2026", fabric: "Structured cotton twill", description: "Sculptural shoulders meeting soft interior construction.", image: fashionImg(FASHION_PHOTOS[5]), layout: "half" },
  { id: "07", number: "Look 07", title: "Midnight Adire", collection: "Runway 2026", fabric: "Indigo resist-dyed cotton", description: "Traditional Adire technique applied to modern tailoring.", image: fashionImg(FASHION_PHOTOS[6]), layout: "full" },
  { id: "08", number: "Look 08", title: "Terracotta Dream", collection: "Runway 2026", fabric: "Handwoven Aso-Oke inspired weave", description: "Earth tones and ceremonial geometry reimagined for everyday elegance.", image: fashionImg(FASHION_PHOTOS[7]), layout: "half" },
  { id: "09", number: "Look 09", title: "Linear Grace", collection: "Runway 2026", fabric: "Fine merino blend", description: "Clean lines with hidden heritage stitching. Minimal surface, maximal craft.", image: fashionImg(FASHION_PHOTOS[8]), layout: "tall" },
  { id: "10", number: "Look 10", title: "Sahara Wind", collection: "Runway 2026", fabric: "Linen-denim hybrid", description: "Breathable structure for fluid movement across climates.", image: fashionImg(FASHION_PHOTOS[9]), layout: "half" },
  { id: "11", number: "Look 11", title: "Obsidian Edge", collection: "Runway 2026", fabric: "Coated cotton denim", description: "Deep black with burgundy thread detail. Sharp, intentional, timeless.", image: fashionImg(FASHION_PHOTOS[10]), layout: "half" },
  { id: "12", number: "Look 12", title: "Ceremonial Modern", collection: "Runway 2026", fabric: "Embroidered cotton canvas", description: "Ceremonial pattern language distilled into ready-to-wear form.", image: fashionImg(FASHION_PHOTOS[11]), layout: "full" },
  { id: "13", number: "Look 13", title: "Dusk Collection", collection: "Runway 2026", fabric: "Tencel denim blend", description: "Soft structure with environmental consciousness at its core.", image: fashionImg(FASHION_PHOTOS[12]), layout: "half" },
  { id: "14", number: "Look 14", title: "Heritage Coat", collection: "Runway 2026", fabric: "Double-faced wool-cotton", description: "Outerwear as statement. Pattern-lined interior revealed in movement.", image: fashionImg(FASHION_PHOTOS[13]), layout: "half" },
  { id: "15", number: "Look 15", title: "Finale", collection: "Runway 2026", fabric: "Composite artisan textile", description: "The closing look — every technique, one garment. The ADEOTI signature.", image: fashionImg(FASHION_PHOTOS[14], 1920), layout: "full" },
];

export const CRAFT_DETAILS = [
  { title: "Handwoven Textiles", text: "Each fabric selected from artisan weavers across West Africa, preserving techniques passed through generations.", image: IMAGES.textile },
  { title: "Natural Fibres", text: "Organic cotton, linen, and indigo-dyed materials chosen for their tactile quality and environmental integrity.", image: IMAGES.fabric },
  { title: "Artisan Techniques", text: "Adire resist-dyeing, Aso-Oke weaving, and hand-embroidery integrated into contemporary construction.", image: fashionImg(FASHION_PHOTOS[7]) },
  { title: "Contemporary Tailoring", text: "European tailoring precision meets African design philosophy — structure in service of movement.", image: IMAGES.sewing },
];

export const HERITAGE_TIMELINE = [
  { year: "1990", title: "Origins", description: "The first explorations of textile and pattern in Lagos — a personal archive of cultural memory begins." },
  { year: "2005", title: "Craft Exploration", description: "Deep immersion into Adire, Aso-Oke, and Kente traditions. Learning from master artisans across the continent." },
  { year: "2015", title: "Studio Formation", description: "A dedicated atelier established in Accra, bridging heritage craft with contemporary design methodology." },
  { year: "2020", title: "Modern Expression", description: "First conceptual collection presented — ADEOTI identity crystallised through denim and pattern." },
  { year: "2026", title: "ADEOTI Collection", description: "The Runway Collection debuts — a global statement of African luxury fashion." },
];

export const FOUNDER = {
  name: "Amara Adeoti",
  role: "Founder & Creative Director",
  quote: "Fashion is how we carry our history into the future. Every garment is a conversation between who we were and who we are becoming.",
  bio: "Amara Adeoti founded the maison in 2015 with a singular vision: to create a global luxury fashion house rooted in African heritage. Trained in Lagos and Paris, her work bridges traditional textile arts with contemporary design language.",
  image: IMAGES.portrait,
};

export const ATELIER_STEPS = [
  { step: "01", title: "Concept", subtitle: "Story and inspiration", description: "Every collection begins with narrative — drawing from heritage motifs, architectural forms, and the emotional landscape of cultural memory.", image: fashionImg("photo-1581044777550-4cfa60707c03") },
  { step: "02", title: "Design", subtitle: "Sketches and experimentation", description: "Lines are refined by hand in the atelier. Hundreds of sketches distilled to the essential gesture of each garment.", image: fashionImg(FASHION_PHOTOS[8]) },
  { step: "03", title: "Material Selection", subtitle: "Fabric and texture exploration", description: "Materials sourced for texture, longevity, and the quiet luxury of touch. Each fabric tells its own story.", image: IMAGES.fabric },
  { step: "04", title: "Craftsmanship", subtitle: "Precision and detail", description: "Artisans translate pattern into garment through meticulous construction — every seam intentional, every finish considered.", image: IMAGES.sewing },
  { step: "05", title: "Final Creation", subtitle: "The finished garment", description: "The completed piece — designed for fluid movement, effortless presence, and a life beyond the runway.", image: fashionImg("photo-1509631179647-0177331693ae") },
];

export const STUDIO_GALLERY = [
  { title: "Initial Sketches", image: fashionImg("photo-1581044777550-4cfa60707c03"), category: "Design" },
  { title: "Fabric Selection", image: IMAGES.fabric, category: "Material" },
  { title: "Hand Stitching", image: IMAGES.sewing, category: "Craft" },
  { title: "Textile Archive", image: IMAGES.textile, category: "Material" },
  { title: "Runway Preparation", image: IMAGES.runway, category: "Presentation" },
  { title: "Atelier Detail", image: fashionImg(FASHION_PHOTOS[12]), category: "Studio" },
];

export type JournalArticle = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  featured?: boolean;
};

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "future-of-african-luxury",
    title: "The Future of African Luxury Fashion",
    category: "Editorial",
    excerpt: "How a new generation of designers is redefining global luxury through cultural authenticity and artisan excellence.",
    image: fashionImg(FASHION_PHOTOS[0]),
    date: "March 2026",
    readTime: "12 min",
    featured: true,
  },
  {
    slug: "art-of-modern-heritage",
    title: "The Art of Modern Heritage",
    category: "Collection Insight",
    excerpt: "Heritage is not preservation — it is evolution. How ADEOTI translates tradition into contemporary form.",
    image: fashionImg(FASHION_PHOTOS[7]),
    date: "February 2026",
    readTime: "8 min",
  },
  {
    slug: "inside-the-atelier",
    title: "Inside the ADEOTI Atelier",
    category: "Behind the Scenes",
    excerpt: "A rare look inside the studio where concept becomes garment — and craft becomes culture.",
    image: IMAGES.sewing,
    date: "February 2026",
    readTime: "10 min",
  },
  {
    slug: "craftsmanship-beyond-fashion",
    title: "Craftsmanship Beyond Fashion",
    category: "Craftsmanship",
    excerpt: "The artisans whose hands shape every ADEOTI piece — and the traditions they carry forward.",
    image: IMAGES.textile,
    date: "January 2026",
    readTime: "7 min",
  },
  {
    slug: "language-of-fabric",
    title: "The Language of Fabric",
    category: "Material",
    excerpt: "Every textile speaks. Understanding the tactile vocabulary of our signature materials.",
    image: IMAGES.fabric,
    date: "January 2026",
    readTime: "6 min",
  },
  {
    slug: "designing-identity",
    title: "Designing Identity",
    category: "Philosophy",
    excerpt: "Fashion as self-expression, cultural continuity, and the politics of beauty.",
    image: fashionImg("photo-1617127365659-c47fa864d8bc"),
    date: "December 2025",
    readTime: "9 min",
  },
  {
    slug: "behind-the-runway",
    title: "Behind The Runway",
    category: "Behind the Scenes",
    excerpt: "From final fittings to the first step on the catwalk — the making of the ADEOTI presentation.",
    image: IMAGES.runway,
    date: "December 2025",
    readTime: "11 min",
  },
];
