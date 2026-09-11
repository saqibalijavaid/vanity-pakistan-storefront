"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import type { Product, ProductVariant } from "@/lib/shopify/types";
import { cn, formatMoney, shopifyImage } from "@/lib/utils";
import { Check } from "@/components/icons";

/**
 * Sticky purchase bar.
 *
 * Appears once the main Add to bag button has scrolled out of view, so the
 * price and the action are always one tap away on a long PDP. Watching the
 * real button rather than a scroll offset means it stays correct at any
 * viewport height.
 */
export function StickyAddToCart({
  product,
  variant,
  onAdd,
  added,
}: {
  product: Product;
  variant: ProductVariant | undefined;
  onAdd: () => void;
  added: boolean;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    // The buy box's Add to bag row is the trigger.
    const target = document.querySelector<HTMLElement>("[data-buybox-anchor]");
    if (!target) return;

    const io = new IntersectionObserver(
      ([entry]) => setShow(!entry.isIntersecting && entry.boundingClientRect.top < 0),
      { threshold: 0 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const image = variant?.image?.url ?? product.featuredImage?.url ?? "";

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-cream/95 backdrop-blur-md transition-transform duration-400 ease-[var(--ease-out-expo)]",
        show ? "translate-y-0" : "translate-y-full",
      )}
    >
      <div className="mx-auto flex max-w-[1340px] items-center gap-4 px-5 py-3 sm:px-8">
        <div className="relative hidden h-14 w-11 shrink-0 overflow-hidden bg-sand sm:block">
          {image && (
            <Image
              src={shopifyImage(image, 120)}
              alt=""
              fill
              sizes="44px"
              className="object-cover"
            />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.875rem] text-ink">{product.title}</p>
          <p className="truncate text-[0.75rem] text-muted">
            {variant?.title ?? "Select options"}
          </p>
        </div>

        <p className="hidden shrink-0 text-[0.9375rem] tabular-nums sm:block">
          {formatMoney(variant?.price ?? product.priceRange.minVariantPrice)}
        </p>

        <button
          type="button"
          onClick={onAdd}
          disabled={!variant?.availableForSale}
          className="h-11 shrink-0 bg-ink px-6 text-[0.6875rem] tracking-[0.14em] text-cream uppercase transition-colors hover:bg-wine disabled:opacity-40"
        >
          {added ? (
            <span className="inline-flex items-center gap-2">
              <Check className="h-4 w-4" /> Added
            </span>
          ) : variant?.availableForSale ? (
            "Add to bag"
          ) : (
            "Sold out"
          )}
        </button>
      </div>
    </div>
  );
}
