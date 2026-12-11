import { useId } from "react";

interface CarefitLogoProps {
  variant?: "dark" | "light";
  size?: "sm" | "md" | "lg";
  showText?: boolean;
  className?: string;
}

const SIZE_STYLES = {
  sm: {
    icon: 36,
    text: "text-base",
    gap: "gap-2",
  },
  md: {
    icon: 44,
    text: "text-xl",
    gap: "gap-2.5",
  },
  lg: {
    icon: 56,
    text: "text-2xl",
    gap: "gap-3",
  },
} as const;

export function CarefitLogo({
  variant = "dark",
  size = "md",
  showText = false,
  className = "",
}: CarefitLogoProps) {
  const gradientId = useId();
  const { icon, text, gap } = SIZE_STYLES[size];

  const primaryTextClass =
    variant === "light" ? "text-white" : "text-neutral-900";
  const accentTextClass =
    variant === "light" ? "text-green-300" : "text-emerald-600";

  return (
    <div
      className={`inline-flex items-center select-none ${gap} ${className}`}
      aria-label="Carefit"
    >
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="4"
            y1="4"
            x2="36"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#86EFAC" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>

        {/* Rounded badge background */}
        <rect width="40" height="40" rx="12" fill={`url(#${gradientId})`} />

        {/* Heart symbol (Care) */}
        <path
          d="M20 30.5C20 30.5 9.5 23.8 9.5 16.5C9.5 12.8 12.4 10 15.8 10C17.9 10 19.3 11.1 20 12.4C20.7 11.1 22.1 10 24.2 10C27.6 10 30.5 12.8 30.5 16.5C30.5 23.8 20 30.5 20 30.5Z"
          fill="#FFFFFF"
        />

        {/* Pulse / activity line (Fit) */}
        <path
          d="M12.5 19.5H15.8L17.8 15.5L20.8 23.2L23 18.2L24.6 19.5H27.5"
          stroke="#10B981"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {showText && (
        <span className={`font-extrabold tracking-tight leading-none ${text}`}>
          <span className={primaryTextClass}>Care</span>
          <span className={accentTextClass}>fit</span>
        </span>
      )}
    </div>
  );
}
