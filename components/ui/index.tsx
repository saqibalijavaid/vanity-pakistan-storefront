import Link from "next/link";
import { cn } from "@/lib/utils";
import { Star } from "@/components/icons";

/* -------------------------------------------------------------------------
 * Container
 * ---------------------------------------------------------------------- */

export function Container({
  children,
  className,
  wide = false,
}: {
  children: React.ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        wide ? "max-w-[1600px]" : "max-w-[1340px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------
 * Button
 * ---------------------------------------------------------------------- */

type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  className?: string;
  full?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const buttonBase =
  "inline-flex items-center justify-center gap-2 font-medium tracking-[0.14em] uppercase " +
  "transition-all duration-200 ease-[var(--ease-soft)] active:translate-y-px " +
  "disabled:pointer-events-none disabled:opacity-40";

const variants = {
  primary: "bg-ink text-cream hover:bg-wine",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-cream",
  ghost: "text-ink hover:text-wine",
  light: "bg-cream text-ink hover:bg-white",
};

const sizes = {
  sm: "h-9 px-4 text-[0.625rem]",
  md: "h-11 px-6 text-[0.6875rem]",
  lg: "h-[3.25rem] px-8 text-[0.75rem]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  className,
  full,
  ...props
}: ButtonProps) {
  const classes = cn(
    buttonBase,
    variants[variant],
    sizes[size],
    full && "w-full",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

/* -------------------------------------------------------------------------
 * Section heading — the editorial pattern used across the homepage
 * ---------------------------------------------------------------------- */

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  action,
  className,
}: {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  action?: { label: string; href: string };
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-end gap-x-8 gap-y-4",
        align === "center" ? "flex-col text-center" : "justify-between",
        className,
      )}
    >
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="text-[2rem] leading-[1.05] sm:text-[2.75rem]">{title}</h2>
        {copy && (
          <p className="mt-4 max-w-xl text-[0.9375rem] text-ink-soft">{copy}</p>
        )}
      </div>

      {action && (
        <Link
          href={action.href}
          className="eyebrow group inline-flex items-center gap-2 pb-1 text-ink hover:text-wine"
        >
          {action.label}
          <span className="inline-block h-px w-6 bg-current transition-all duration-300 group-hover:w-9" />
        </Link>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------
 * Star rating
 * ---------------------------------------------------------------------- */

export function Stars({
  value,
  size = 14,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-[2px] text-wine", className)}
      role="img"
      aria-label={`Rated ${value} out of 5`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          filled={i <= Math.round(value)}
          className={i <= Math.round(value) ? undefined : "opacity-30"}
          style={{ width: size, height: size }}
        />
      ))}
    </span>
  );
}

/* -------------------------------------------------------------------------
 * Badge
 * ---------------------------------------------------------------------- */

export function Badge({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "sale" | "wine";
}) {
  const tones = {
    neutral: "bg-white/90 text-ink",
    sale: "bg-sale text-white",
    wine: "bg-wine text-white",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-1 text-[0.5625rem] font-medium uppercase tracking-[0.16em]",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}
