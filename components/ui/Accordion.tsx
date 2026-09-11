"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  title: string;
  content: React.ReactNode;
};

/**
 * Single-open accordion.
 *
 * Uses a grid-rows transition rather than animating `height`, so the panel
 * animates smoothly without measuring content or hard-coding a max-height.
 */
export function Accordion({
  items,
  defaultOpen = null,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const uid = useId();

  return (
    <div className={cn("divide-y divide-line border-y border-line", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <h3>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={`${uid}-panel-${i}`}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-[0.9375rem] text-ink transition-colors hover:text-wine"
              >
                <span>{item.title}</span>
                <span
                  aria-hidden
                  className="relative h-3 w-3 flex-none text-current"
                >
                  <span className="absolute top-1/2 left-0 h-px w-3 -translate-y-1/2 bg-current" />
                  <span
                    className={cn(
                      "absolute top-0 left-1/2 h-3 w-px -translate-x-1/2 bg-current transition-transform duration-300 ease-[var(--ease-soft)]",
                      isOpen && "scale-y-0",
                    )}
                  />
                </span>
              </button>
            </h3>

            <div
              id={`${uid}-panel-${i}`}
              className={cn(
                "grid transition-all duration-400 ease-[var(--ease-out-expo)]",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-6 text-[0.875rem] leading-relaxed text-ink-soft">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
