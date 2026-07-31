interface SectionHeadingProps {
  index?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  index,
  title,
  subtitle,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  return (
    <div
      className={`${align === "center" ? "text-center items-center" : "text-left items-start"} flex flex-col gap-4`}
    >
      {index && (
        <div className={`flex items-center gap-4 ${align === "center" ? "justify-center" : ""}`}>
          <div className={`w-8 h-px ${light ? "bg-cream/40" : "bg-burgundy"}`} />
          <span className={`text-meta text-[9px] ${light ? "text-cream/60" : "text-burgundy"}`}>
            {index}
          </span>
        </div>
      )}
      <h2
        className={`font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.95] ${
          light ? "text-cream" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-caption text-sm md:text-base max-w-md ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-cream/60" : ""}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
