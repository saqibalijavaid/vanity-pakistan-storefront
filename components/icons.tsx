import type { BenefitIcon } from "@/lib/shopify/types";

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/* -------------------------------------------------------------------------
 * Benefit icons — drawn rather than pulled from an icon set, so they read as
 * one family and match the hairline weight of the rest of the UI.
 * ---------------------------------------------------------------------- */

export const BenefitIcons: Record<BenefitIcon, (p: IconProps) => React.JSX.Element> = {
  cotton: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 21c0-4 2-6 5-7-3-1-5-3-5-7 0 4-2 6-5 7 3 1 5 3 5 7Z" />
      <path d="M12 7V3M9 5.5 12 3l3 2.5" />
    </svg>
  ),
  "wire-free": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M3 9c2.5 0 3.5 6 6 6s3.5-6 6-6 3 3 3 3" />
      <path d="m4 4 16 16" />
    </svg>
  ),
  breathable: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 8h9a3 3 0 1 0-3-3" />
      <path d="M4 12h13a3 3 0 1 1-3 3" />
      <path d="M4 16h7" />
    </svg>
  ),
  support: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 7c0 7 3.5 11 8 13 4.5-2 8-6 8-13a28 28 0 0 1-8-3 28 28 0 0 1-8 3Z" />
      <path d="M9 12.5 11 15l4-4.5" />
    </svg>
  ),
  skin: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 3.5c3 3 5 5.6 5 8.5a5 5 0 0 1-10 0c0-2.9 2-5.5 5-8.5Z" />
      <path d="M9.5 13a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
  ),
  wash: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 8h16v9a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8Z" />
      <path d="M4 8l2.5-4h11L20 8" />
      <path d="M7.5 14c1.5-1.2 3-1.2 4.5 0s3 1.2 4.5 0" />
    </svg>
  ),
  shield: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 3 5 6v6c0 4.2 2.9 7.6 7 9 4.1-1.4 7-4.8 7-9V6l-7-3Z" />
    </svg>
  ),
  leaf: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M5 19c0-8 5-13 14-13 0 9-5 13-11 13H5Z" />
      <path d="M9 15c1.5-3 4-5 7-6" />
    </svg>
  ),
};

/* -------------------------------------------------------------------------
 * UI icons
 * ---------------------------------------------------------------------- */

export const ChevronLeft = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.5} className={className}>
    <path d="m14 6-6 6 6 6" />
  </svg>
);

export const ChevronRight = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.5} className={className}>
    <path d="m10 6 6 6-6 6" />
  </svg>
);

export const ChevronDown = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.5} className={className}>
    <path d="m6 9 6 6 6-6" />
  </svg>
);

export const Close = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.5} className={className}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Search = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.4} className={className}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4 4" />
  </svg>
);

export const Bag = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.4} className={className}>
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9.5 8V6a2.5 2.5 0 0 1 5 0v2" />
  </svg>
);

export const Heart = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.4} className={className}>
    <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20Z" />
  </svg>
);

export const User = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.4} className={className}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20c1-3.6 3.7-5.5 7-5.5s6 1.9 7 5.5" />
  </svg>
);

export const Menu = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.4} className={className}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);

export const Star = ({
  className,
  filled = true,
  style,
}: IconProps & { filled?: boolean; style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth={filled ? 0 : 1.2}
    aria-hidden
    className={className}
    style={style}
  >
    <path d="m12 2.6 2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.5 9.6l6.6-.9L12 2.6Z" />
  </svg>
);

export const Check = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.6} className={className}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const Truck = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.3} className={className}>
    <path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" />
    <circle cx="7" cy="18" r="1.8" />
    <circle cx="17.5" cy="18" r="1.8" />
  </svg>
);

export const Refresh = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.3} className={className}>
    <path d="M20 12a8 8 0 1 1-2.5-5.8" />
    <path d="M20 4v4h-4" />
  </svg>
);

export const Cash = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.3} className={className}>
    <rect x="2.5" y="6.5" width="19" height="11" rx="2" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);

export const Ruler = ({ className }: IconProps) => (
  <svg {...base} strokeWidth={1.3} className={className}>
    <rect x="2.5" y="8" width="19" height="8" rx="1.5" />
    <path d="M7 8v3M11 8v4M15 8v3M19 8v4" />
  </svg>
);
