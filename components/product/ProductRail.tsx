"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Product } from "@/lib/shopify/types";
import { ProductCard } from "./ProductCard";
import { ChevronLeft, ChevronRight } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";
import { cn } from "@/lib/utils";

/**
 * Distance from the viewport edge to the container's content edge, so a
 * full-bleed rail can still start flush with the section heading above it.
 *
 * Mirrors `Container` exactly: max-width 1340px, with a gutter of 1.25rem that
 * steps up to 2rem at the sm breakpoint. The gutter comes in as a custom
 * property rather than a literal so that breakpoint can be expressed in
 * classes — hardcoding 1.25rem here left the rail 12px short of the heading
 * between 640px and 1404px.
 */
const RAIL_GUTTER =
  "max(var(--rail-gutter), calc((100vw - 1340px) / 2 + var(--rail-gutter)))";

/**
 * Horizontally scrolling product carousel.
 *
 * Native scroll-snap does the work — the arrows just nudge scrollLeft by one
 * card. That keeps touch behaviour native on mobile and needs no carousel
 * dependency.
 */
export function ProductRail({
  products,
  eyebrow,
  title,
  copy,
  action,
  className,
}: {
  products: Product[];
  eyebrow?: string;
  title: string;
  copy?: string;
  action?: { label: string; href: string };
  className?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    setAtStart(el.scrollLeft < 8);
    setAtEnd(el.scrollLeft + el.clientWidth >= el.scrollWidth - 8);
  }, []);

  useEffect(() => {
    update();
    const el = railRef.current;
    if (!el) return;
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: step * dir, behavior: "smooth" });
  };

  return (
    <section className={cn("py-16 sm:py-24", className)}>
      <Container>
        <div className="flex items-end justify-between gap-6">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            copy={copy}
            action={action}
            className="flex-1"
          />

          <div className="hidden shrink-0 gap-2 lg:flex">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              disabled={atStart}
              aria-label="Previous products"
              className="grid h-10 w-10 place-items-center border border-line-strong text-ink transition-colors hover:border-ink disabled:opacity-25 disabled:hover:border-line-strong"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              disabled={atEnd}
              aria-label="Next products"
              className="grid h-10 w-10 place-items-center border border-line-strong text-ink transition-colors hover:border-ink disabled:opacity-25 disabled:hover:border-line-strong"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </Container>

      <div className="mt-10">
        <div
          ref={railRef}
          className="rail gap-5 [--rail-gutter:1.25rem] sm:[--rail-gutter:2rem]"
          // The rail is full-bleed so cards run off the right edge, but its
          // first card has to line up with the section heading. The padding
          // does that; `scrollPaddingInline` is what makes it stick.
          //
          // Without the scroll padding, `scroll-snap-align: start` snaps the
          // first card's edge to the scrollport edge — which ignores padding —
          // and the browser silently scrolls the rail by the padding amount on
          // load, dumping the first card against the viewport edge.
          style={{
            paddingInline: RAIL_GUTTER,
            scrollPaddingInline: RAIL_GUTTER,
          }}
        >
          {products.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={i < 2}
              className="w-[62vw] max-w-[280px] sm:w-[38vw] lg:w-[280px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
