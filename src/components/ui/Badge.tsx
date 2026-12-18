import type { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
  variant?: "forest" | "gold" | "navy";
  dot?: boolean;
  pulseDot?: boolean;
  className?: string;
}

const VARIANT_CLASSES = {
  forest: "bg-forest-soft text-forest",
  gold: "bg-gold-soft text-navy",
  navy: "bg-navy text-white",
} as const;

const DOT_CLASSES = {
  forest: "bg-forest",
  gold: "bg-forest",
  navy: "bg-gold",
} as const;

export function Badge({
  children,
  variant = "forest",
  dot = false,
  pulseDot = false,
  className = "",
}: BadgeProps) {
  const showDot = dot || pulseDot;
  const dotColor = DOT_CLASSES[variant];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] ${VARIANT_CLASSES[variant]} ${className}`}
    >
      {showDot && (
        <span className="relative flex h-2 w-2" aria-hidden="true">
          {pulseDot && (
            <span
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 motion-reduce:animate-none ${dotColor}`}
            />
          )}
          <span className={`relative inline-flex h-2 w-2 rounded-full ${dotColor}`} />
        </span>
      )}
      {children}
    </span>
  );
}
