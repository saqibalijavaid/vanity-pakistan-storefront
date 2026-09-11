"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Product } from "@/lib/shopify/types";
import { cn, formatMoney, shopifyImage, swatchFor } from "@/lib/utils";
import { Heart } from "@/components/icons";
import { Stars } from "@/components/ui";

/**
 * Catalogue card.
 *
 * Hovering swaps to the second photograph, and hovering a colour swatch shows
 * that colourway — the same interaction the real storefront will need once
 * variant images come from the Storefront API.
 */
export function ProductCard({
  product,
  priority = false,
  className,
}: {
  product: Product;
  priority?: boolean;
  className?: string;
}) {
  const [hoverImage, setHoverImage] = useState<string | null>(null);

  const colors =
    product.options.find((o) => o.name === "Color")?.values ?? [];
  const sizes = product.options.find((o) => o.name === "Size")?.values ?? [];

  const primary = product.featuredImage?.url ?? "";
  const secondary = product.images[1]?.url ?? primary;
  const shown = hoverImage ?? primary;

  const rating = product.metafields?.rating;

  return (
    <article className={cn("group relative", className)}>
      <Link href={`/products/${product.handle}`} className="block">
        <div className="relative aspect-4/5 overflow-hidden bg-sand">
          <Image
            src={shopifyImage(shown, 700)}
            alt={product.featuredImage?.altText ?? product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          />

          {/* Second shot fades in over the first on hover. */}
          {secondary !== primary && !hoverImage && (
            <Image
              src={shopifyImage(secondary, 700)}
              alt=""
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />
          )}

          {!product.availableForSale && (
            <span className="absolute top-3 left-3 bg-white/95 px-2.5 py-1 text-[0.5625rem] tracking-[0.16em] uppercase">
              Sold out
            </span>
          )}

          <button
            type="button"
            aria-label={`Save ${product.title}`}
            className="absolute top-3 right-3 grid h-8 w-8 place-items-center bg-white/0 text-ink opacity-0 transition-all duration-300 group-hover:bg-white/90 group-hover:opacity-100 hover:!text-wine"
          >
            <Heart className="h-4 w-4" />
          </button>
        </div>
      </Link>

      <div className="pt-3.5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-sans text-[0.875rem] leading-snug text-ink">
            <Link href={`/products/${product.handle}`} className="hover:text-wine">
              {product.title}
            </Link>
          </h3>
          <p className="shrink-0 text-[0.875rem] tabular-nums text-ink">
            {formatMoney(product.priceRange.minVariantPrice)}
          </p>
        </div>

        {rating && (
          <div className="mt-1.5 flex items-center gap-1.5">
            <Stars value={rating.value} size={11} />
            <span className="text-[0.6875rem] text-faint">({rating.count})</span>
          </div>
        )}

        {colors.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Show ${color}`}
                onMouseEnter={() => {
                  const match = product.variants.find((v) =>
                    v.selectedOptions.some(
                      (o) => o.name === "Color" && o.value === color,
                    ),
                  );
                  if (match?.image) setHoverImage(match.image.url);
                }}
                onMouseLeave={() => setHoverImage(null)}
                className="h-3.5 w-3.5 rounded-full border border-line-strong transition-transform hover:scale-110"
                style={{ background: swatchFor(color) }}
              />
            ))}
            {sizes.length > 0 && (
              <span className="ml-auto text-[0.6875rem] text-faint">
                {sizes[0]}–{sizes[sizes.length - 1]}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
