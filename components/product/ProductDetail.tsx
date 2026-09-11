"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { Product } from "@/lib/shopify/types";
import { availableValuesFor, findVariant } from "@/lib/shopify";
import { cn, formatMoney, swatchFor } from "@/lib/utils";
import { Check, Ruler, Truck, Cash, Refresh } from "@/components/icons";
import { Button, Stars } from "@/components/ui";
import { Accordion } from "@/components/ui/Accordion";
import { ProductGallery } from "./ProductGallery";
import { SizeChartModal } from "./SizeChartModal";
import { StickyAddToCart } from "./StickyAddToCart";

/**
 * The buy box.
 *
 * Owns all variant state for the page: the gallery, the option pickers and the
 * sticky bar all read from the same `selections` object. Option values that
 * can't produce a purchasable variant are disabled rather than hidden, so the
 * customer can see that a cup exists but is out of stock in their band.
 */
export function ProductDetail({ product }: { product: Product }) {
  const meta = product.metafields;

  // Seed with the first in-stock variant so the page never opens on a
  // sold-out combination.
  const initial = useMemo(() => {
    const first =
      product.variants.find((v) => v.availableForSale) ?? product.variants[0];
    return Object.fromEntries(
      first.selectedOptions.map((o) => [o.name, o.value]),
    );
  }, [product]);

  const [selections, setSelections] = useState<Record<string, string>>(initial);
  const [imageIndex, setImageIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [sizeGuide, setSizeGuide] = useState(false);
  const [added, setAdded] = useState(false);

  const variant = findVariant(product, selections);

  function choose(name: string, value: string) {
    setSelections((prev) => ({ ...prev, [name]: value }));

    // Moving the gallery to the chosen colourway is the whole reason variant
    // images exist — do it on colour changes only.
    if (name === "Color") {
      const match = product.images.findIndex((img) =>
        img.url.toLowerCase().includes(colorFileKey(value)),
      );
      if (match >= 0) setImageIndex(match);
    }
  }

  function addToBag() {
    // Static demo — no cart mutation. In production this calls cartLinesAdd
    // with variant.id and qty (see lib/shopify/queries.ts).
    setAdded(true);
    setTimeout(() => setAdded(false), 2400);
  }

  const lowStock =
    variant?.availableForSale &&
    variant.quantityAvailable !== null &&
    variant.quantityAvailable <= 6;

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 xl:gap-20">
        {/* Gallery */}
        <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <ProductGallery
            images={product.images}
            title={product.title}
            activeIndex={imageIndex}
            onChange={setImageIndex}
          />
        </div>

        {/* Buy box */}
        <div className="max-w-xl">
          <nav aria-label="Breadcrumb" className="mb-5 text-[0.75rem] text-muted">
            <Link href="/" className="hover:text-wine">Home</Link>
            <span className="mx-2 text-faint">/</span>
            <Link href="/collections/all" className="hover:text-wine">Bras</Link>
            <span className="mx-2 text-faint">/</span>
            <span className="text-ink-soft">{product.title}</span>
          </nav>

          <h1 className="text-[2.5rem] leading-[1.02] sm:text-[3rem]">
            {product.title}
          </h1>

          {meta?.subtitle && (
            <p className="mt-3 text-[0.875rem] text-muted">{meta.subtitle}</p>
          )}

          {meta?.rating && (
            <a
              href="#reviews"
              className="mt-3.5 inline-flex items-center gap-2 text-[0.8125rem] text-ink-soft hover:text-wine"
            >
              <Stars value={meta.rating.value} size={13} />
              <span className="tabular-nums">{meta.rating.value}</span>
              <span className="text-faint">
                ({meta.rating.count} reviews)
              </span>
            </a>
          )}

          <div className="mt-6 flex items-baseline gap-3">
            <p className="font-display text-[2rem] leading-none tabular-nums">
              {formatMoney(
                variant?.price ?? product.priceRange.minVariantPrice,
              )}
            </p>
            <span className="text-[0.75rem] text-muted">
              Inclusive of all taxes
            </span>
          </div>

          {/* Options */}
          <div className="mt-9 grid gap-7">
            {product.options.map((option) => {
              const enabled = availableValuesFor(
                product,
                option.name,
                selections,
              );
              const isColor = option.name === "Color";

              return (
                <fieldset key={option.id}>
                  <legend className="mb-3 flex w-full items-center justify-between gap-4">
                    <span className="text-[0.75rem] tracking-[0.14em] uppercase text-ink">
                      {option.name}
                      <span className="ml-2 text-muted normal-case tracking-normal">
                        {selections[option.name]}
                      </span>
                    </span>

                    {option.name === "Size" && (
                      <button
                        type="button"
                        onClick={() => setSizeGuide(true)}
                        className="inline-flex items-center gap-1.5 text-[0.75rem] text-ink underline decoration-line-strong underline-offset-4 hover:text-wine"
                      >
                        <Ruler className="h-3.5 w-3.5" />
                        Size guide
                      </button>
                    )}
                  </legend>

                  <div className={cn("flex flex-wrap", isColor ? "gap-2.5" : "gap-2")}>
                    {option.values.map((value) => {
                      const selected = selections[option.name] === value;
                      const available = enabled.has(value);

                      if (isColor) {
                        return (
                          <button
                            key={value}
                            type="button"
                            onClick={() => choose(option.name, value)}
                            disabled={!available}
                            aria-label={value}
                            aria-pressed={selected}
                            title={available ? value : `${value} — sold out`}
                            className={cn(
                              "relative grid h-10 w-10 place-items-center rounded-full transition-all duration-200",
                              selected
                                ? "ring-1 ring-ink ring-offset-2 ring-offset-cream"
                                : "hover:ring-1 hover:ring-line-strong hover:ring-offset-2 hover:ring-offset-cream",
                              !available && "opacity-35",
                            )}
                          >
                            <span
                              className="h-7 w-7 rounded-full border border-line-strong"
                              style={{ background: swatchFor(value) }}
                            />
                            {!available && (
                              <span className="absolute inset-0 grid place-items-center">
                                <span className="h-px w-9 rotate-45 bg-ink/50" />
                              </span>
                            )}
                          </button>
                        );
                      }

                      return (
                        <button
                          key={value}
                          type="button"
                          onClick={() => choose(option.name, value)}
                          disabled={!available}
                          aria-pressed={selected}
                          className={cn(
                            "relative h-11 min-w-11 px-3.5 text-[0.8125rem] tabular-nums transition-all duration-200",
                            selected
                              ? "bg-ink text-cream"
                              : "border border-line-strong text-ink hover:border-ink",
                            !available &&
                              "cursor-not-allowed border-line text-faint hover:border-line",
                          )}
                        >
                          {value}
                          {!available && (
                            <span className="absolute inset-x-1 top-1/2 h-px -rotate-12 bg-faint/60" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>
              );
            })}
          </div>

          {/* Stock */}
          <p className="mt-6 flex items-center gap-2 text-[0.8125rem]">
            {variant?.availableForSale ? (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-success" />
                <span className="text-ink-soft">
                  {lowStock
                    ? `Only ${variant.quantityAvailable} left in ${variant.title}`
                    : "In stock, ready to ship"}
                </span>
              </>
            ) : (
              <>
                <span className="h-1.5 w-1.5 rounded-full bg-faint" />
                <span className="text-muted">
                  This combination is sold out — try another cup or colour
                </span>
              </>
            )}
          </p>

          {/* Quantity + add */}
          <div className="mt-6 flex gap-3" data-buybox-anchor>
            <div className="flex h-[3.25rem] items-center border border-line-strong">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="grid h-full w-11 place-items-center text-lg hover:text-wine"
              >
                &minus;
              </button>
              <span className="w-8 text-center text-[0.875rem] tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(10, q + 1))}
                aria-label="Increase quantity"
                className="grid h-full w-11 place-items-center text-lg hover:text-wine"
              >
                +
              </button>
            </div>

            <Button
              size="lg"
              onClick={addToBag}
              disabled={!variant?.availableForSale}
              className="flex-1"
            >
              {added ? (
                <>
                  <Check className="h-4 w-4" /> Added to bag
                </>
              ) : variant?.availableForSale ? (
                `Add to bag — ${formatMoney(variant.price)}`
              ) : (
                "Sold out"
              )}
            </Button>
          </div>

          <p className="mt-3 text-center text-[0.75rem] text-muted">
            Cash on delivery available · Free delivery over Rs 4,000
          </p>

          {/* Reassurance */}
          <ul className="mt-8 grid gap-3 border-t border-line pt-7">
            {[
              { Icon: Truck, text: "Delivered nationwide in 2–4 working days" },
              { Icon: Cash, text: "Pay cash when it arrives, anywhere in Pakistan" },
              { Icon: Refresh, text: "7-day exchange if the size isn't right" },
            ].map((row) => (
              <li key={row.text} className="flex items-center gap-3 text-[0.8125rem] text-ink-soft">
                <row.Icon className="h-[1.15rem] w-[1.15rem] flex-none text-wine" />
                {row.text}
              </li>
            ))}
          </ul>

          {/* Details */}
          <Accordion
            className="mt-9"
            defaultOpen={0}
            items={[
              {
                title: "Description",
                content: (
                  <div
                    className="rte"
                    dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
                  />
                ),
              },
              {
                title: "Fabric & fit",
                content: (
                  <dl className="grid gap-2.5">
                    {[
                      ["Fabric", meta?.fabric],
                      ["Fit", meta?.fit],
                      ["Wire", meta?.wire],
                      ["Padding", meta?.padding],
                      ["Closure", meta?.closure],
                    ]
                      .filter(([, v]) => Boolean(v))
                      .map(([k, v]) => (
                        <div key={k as string} className="flex gap-4">
                          <dt className="w-24 shrink-0 text-[0.75rem] tracking-[0.1em] uppercase text-muted">
                            {k}
                          </dt>
                          <dd className="text-ink-soft">{v}</dd>
                        </div>
                      ))}
                  </dl>
                ),
              },
              {
                title: "Care",
                content: (
                  <ul className="grid gap-2">
                    {meta?.care?.map((line) => (
                      <li key={line} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-wine" />
                        {line}
                      </li>
                    ))}
                  </ul>
                ),
              },
              {
                title: "Delivery & exchanges",
                content: (
                  <p>
                    Orders ship within 24 hours and arrive in 2–4 working days
                    anywhere in Pakistan. Delivery is free over Rs 4,000, and
                    cash on delivery is available everywhere. If the size
                    isn&rsquo;t right, contact us within 7 days with the item
                    unworn and tagged and we&rsquo;ll exchange it.
                  </p>
                ),
              },
            ]}
          />
        </div>
      </div>

      <SizeChartModal open={sizeGuide} onClose={() => setSizeGuide(false)} />

      <StickyAddToCart
        product={product}
        variant={variant}
        onAdd={addToBag}
        added={added}
      />
    </>
  );
}

/** Vanity's filenames encode colour: `Cottonlinaskin`, `Cottonlinabl`. */
function colorFileKey(color: string): string {
  if (color === "Skin") return "skin";
  if (color === "Black") return "bl";
  return "cottonlina";
}
