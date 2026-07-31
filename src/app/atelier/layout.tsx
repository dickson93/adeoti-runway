import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: `Atelier — ${SITE.name}`,
  description:
    "Step inside the ADEOTI atelier — from concept and sketch to fabric, craft, and final creation.",
  openGraph: {
    title: `Atelier — ${SITE.name}`,
    description: "The creative process behind every ADEOTI garment.",
  },
};

export default function AtelierLayout({ children }: { children: React.ReactNode }) {
  return children;
}
