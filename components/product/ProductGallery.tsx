"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Image as ShopifyImage } from "@/lib/shopify/types";
import { cn, shopifyImage } from "@/lib/utils";

/**
 * PDP gallery.
 *
 * Desktop: a sticky column of thumbnails beside a large image, with
 * cursor-tracked zoom on hover.
 * Mobile: a native scroll-snap carousel with dots — no library, and the
 * gesture is the platform's own.
 *
 * `activeIndex` is controlled from the parent so choosing a colour swatch in
 * the variant picker moves the gallery to that colourway's photograph.
 */
export function ProductGallery({
  images,
  title,
  activeIndex,
  onChange,
}: {
  images: ShopifyImage[];
  title: string;
  activeIndex: number;
  onChange: (index: number) => void;
}) {
  const [zoom, setZoom] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");
  const trackRef = useRef<HTMLDivElement>(null);
  const isSyncing = useRef(false);

  // Keep the mobile carousel in step when the colour swatch changes it.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    isSyncing.current = true;
    el.scrollTo({ left: activeIndex * el.clientWidth, behavior: "smooth" });
    const t = setTimeout(() => (isSyncing.current = false), 400);
    return () => clearTimeout(t);
  }, [activeIndex]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el || isSyncing.current) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== activeIndex) onChange(i);
  };

  const active = images[activeIndex] ?? images[0];

  return (
    // min-w-0 is load-bearing: without it this grid child sizes to the
    // mobile carousel's full scroll width and pushes the page sideways.
    <div className="min-w-0 lg:flex lg:gap-4">
      {/* Thumbnails — desktop */}
      <div className="hidden w-[76px] shrink-0 flex-col gap-2.5 lg:flex">
        {images.map((img, i) => (
          <button
            key={img.url}
            type="button"
            onClick={() => onChange(i)}
            aria-label={`View image ${i + 1}`}
            aria-current={i === activeIndex}
            className={cn(
              "relative aspect-4/5 overflow-hidden bg-sand transition-all duration-200",
              i === activeIndex
                ? "ring-1 ring-ink"
                : "opacity-60 hover:opacity-100",
            )}
          >
            <Image
              src={shopifyImage(img.url, 160)}
              alt=""
              fill
              sizes="76px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main image — desktop */}
      <div className="hidden flex-1 lg:block">
        <div
          className="relative aspect-4/5 cursor-zoom-in overflow-hidden bg-sand"
          onMouseEnter={() => setZoom(true)}
          onMouseLeave={() => setZoom(false)}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            setOrigin(
              `${((e.clientX - r.left) / r.width) * 100}% ${
                ((e.clientY - r.top) / r.height) * 100
              }%`,
            );
          }}
        >
          <Image
            key={active?.url}
            src={shopifyImage(active?.url ?? "", 1200)}
            alt={active?.altText ?? title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 46vw"
            className="object-cover transition-transform duration-500 ease-[var(--ease-soft)]"
            style={{
              transform: zoom ? "scale(1.7)" : "scale(1)",
              transformOrigin: origin,
            }}
          />
        </div>
      </div>

      {/* Carousel — mobile */}
      <div className="min-w-0 lg:hidden">
        <div
          ref={trackRef}
          onScroll={onScroll}
          className="rail -mx-5 snap-x snap-mandatory"
        >
          {images.map((img, i) => (
            <div key={img.url} className="relative aspect-4/5 w-screen bg-sand">
              <Image
                src={shopifyImage(img.url, 900)}
                alt={img.altText ?? `${title} — view ${i + 1}`}
                fill
                priority={i === 0}
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-1.5">
          {images.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => onChange(i)}
              aria-label={`Go to image ${i + 1}`}
              className={cn(
                "h-1 rounded-full transition-all duration-300",
                i === activeIndex ? "w-6 bg-ink" : "w-1.5 bg-line-strong",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
