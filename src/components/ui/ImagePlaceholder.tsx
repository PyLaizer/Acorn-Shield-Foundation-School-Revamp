import { Camera, Image as ImageIcon } from "lucide-react";

interface ImagePlaceholderProps {
  title?: string;
  label: string;
  aspect?: "4/3" | "16/10";
  icon?: "camera" | "image";
  surface?: "white" | "ivory";
  size?: "sm" | "md";
  className?: string;
}

const ASPECT_CLASSES = {
  "4/3": "aspect-[4/3]",
  "16/10": "aspect-[16/10]",
} as const;

const SURFACE_CLASSES = {
  white: "bg-white/85 border-navy/25",
  ivory: "bg-ivory border-navy/20",
} as const;

export function ImagePlaceholder({
  title,
  label,
  aspect = "4/3",
  icon = "image",
  surface = "ivory",
  size = "md",
  className = "",
}: ImagePlaceholderProps) {
  const IconComponent = icon === "camera" ? Camera : ImageIcon;
  const isCompact = size === "sm";

  return (
    <div
      role="img"
      aria-label={title ? `${title}: ${label}` : label}
      className={`flex w-full flex-col items-center justify-center border border-dashed text-center ${
        ASPECT_CLASSES[aspect]
      } ${SURFACE_CLASSES[surface]} ${
        isCompact ? "gap-1.5 rounded-xl p-3" : "gap-3 rounded-2xl p-6"
      } ${className}`}
    >
      <div
        className={`flex items-center justify-center ${
          isCompact
            ? "h-9 w-9 rounded-xl border border-border-subtle bg-white text-navy/70"
            : icon === "camera"
              ? "h-14 w-14 rounded-2xl bg-gold-soft text-navy shadow-xs"
              : "h-11 w-11 rounded-xl border border-border-subtle bg-ivory text-navy/70"
        }`}
      >
        <IconComponent
          className={isCompact ? "h-4 w-4" : icon === "camera" ? "h-7 w-7" : "h-5 w-5"}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
      <div className="flex max-w-xs flex-col gap-0.5">
        {title && (
          <span
            className={`font-heading font-semibold text-navy ${
              isCompact ? "text-sm" : "text-base"
            }`}
          >
            {title}
          </span>
        )}
        <span className="text-sm leading-snug text-slate-body">{label}</span>
      </div>
    </div>
  );
}
