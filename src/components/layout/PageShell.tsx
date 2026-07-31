import Footer from "@/components/Footer";

interface PageShellProps {
  children: React.ReactNode;
  className?: string;
  newsletterHeading?: string;
}

export default function PageShell({
  children,
  className = "",
  newsletterHeading,
}: PageShellProps) {
  return (
    <>
      <div className={`pt-16 md:pt-20 ${className}`}>{children}</div>
      <Footer newsletterHeading={newsletterHeading} />
    </>
  );
}
