interface AcornShieldCrestProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: { width: 34, height: 38 },
  md: { width: 42, height: 46 },
  lg: { width: 52, height: 58 },
} as const;

export function AcornShieldCrest({
  variant = "light",
  size = "md",
  className = "",
}: AcornShieldCrestProps) {
  const { width, height } = SIZE_MAP[size];
  const shieldStroke = variant === "dark" ? "#FFFFFF" : "#13294B";
  const leafFill = variant === "dark" ? "#3D8B68" : "#2D6A4F";
  const shieldStrokeWidth = variant === "dark" ? 2 : 2.5;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 42 46"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {/* Acorn cap & nut */}
      <path
        d="M21 2.5C18.8 2.5 17 4.1 16.7 6.2H25.3C25 4.1 23.2 2.5 21 2.5Z"
        fill="#7C4A21"
      />
      <rect x="20" y="1" width="2" height="2" rx="1" fill="#7C4A21" />
      <path
        d="M17.2 6.2H24.8C24.8 8.7 23.1 10.6 21 10.6C18.9 10.6 17.2 8.7 17.2 6.2Z"
        fill="#9A5B2A"
      />

      {/* Forest Green oak leaves */}
      <path
        d="M15.5 10.2C11.5 9.8 8.2 7.5 7 5.2C10.2 5.4 13.6 7.1 15.8 9.6L15.5 10.2Z"
        fill={leafFill}
      />
      <path
        d="M26.5 10.2C30.5 9.8 33.8 7.5 35 5.2C31.8 5.4 28.4 7.1 26.2 9.6L26.5 10.2Z"
        fill={leafFill}
      />

      {/* Heraldic golden shield */}
      <path
        d="M6 12.5C6 11.4 6.9 10.5 8 10.5H34C35.1 10.5 36 11.4 36 12.5V24.5C36 33.5 28.6 40.4 21 43.5C13.4 40.4 6 33.5 6 24.5V12.5Z"
        fill="#F4B41A"
        stroke={shieldStroke}
        strokeWidth={shieldStrokeWidth}
      />

      {/* Inner shield hairline */}
      <path
        d="M11 15.5H31V24.2C31 30.6 25.8 35.8 21 38.2C16.2 35.8 11 30.6 11 24.2V15.5Z"
        stroke="#13294B"
        strokeWidth="1.25"
        strokeOpacity="0.25"
      />

      {/* Center crest emblem */}
      <path d="M21 18L23.5 23.5L21 29L18.5 23.5L21 18Z" fill="#13294B" />
    </svg>
  );
}
