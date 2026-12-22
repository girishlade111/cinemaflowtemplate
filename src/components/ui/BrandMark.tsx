import React from "react";

interface BrandMarkProps {
  compact?: boolean;
  className?: string;
}

export function BrandMark({ compact = false, className }: BrandMarkProps) {
  return (
    <span
      className={className}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.625rem",
        fontFamily: "var(--font-display)",
        fontWeight: 600,
        letterSpacing: "0.14em",
        fontSize: "0.875rem",
        lineHeight: 1,
        color: "var(--color-text-primary)",
        textTransform: "uppercase",
      }}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="4"
          width="20"
          height="16"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <line
          x1="2"
          y1="8.5"
          x2="22"
          y2="8.5"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
        <line
          x1="8.5"
          y1="4"
          x2="6"
          y2="8.5"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
        <line
          x1="15.5"
          y1="4"
          x2="13"
          y2="8.5"
          stroke="var(--color-accent)"
          strokeWidth="1.5"
        />
      </svg>
      {!compact && <span>Slatehouse</span>}
    </span>
  );
}
