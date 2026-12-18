import { Badge } from "./Badge";

interface SectionHeaderProps {
  eyebrow?: string;
  eyebrowVariant?: "forest" | "gold" | "navy";
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowVariant = "forest",
  title,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignmentClasses =
    align === "center" ? "mx-auto items-center text-center" : "items-start text-left";

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignmentClasses} ${className}`}>
      {eyebrow && <Badge variant={eyebrowVariant}>{eyebrow}</Badge>}
      <h2 className="font-heading text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-navy md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-slate-body md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
