import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/lib/shopify/types";
import { formatMoneyAmount, shopifyImage } from "@/lib/utils";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Two-up offer blocks, in the spirit of Victoria's Secret' promotional
 * banners but sized to the offers Vanity actually runs.
 */
export function PromoTiles({ products }: { products: Product[] }) {
  const budget = products.find((p) => p.handle === "barbara");
  const support = products.find((p) => p.handle === "star-plus-front-open");

  const tiles = [
    {
      product: budget,
      eyebrow: "Budget store",
      title: "Everything under Rs 1,000",
      copy: "Twelve styles that cost less than lunch for two — and outlast both.",
      href: "/collections/under-1000",
      tone: "bg-wine text-cream",
    },
    {
      product: support,
      eyebrow: "Extended sizing",
      title: "Bands up to 50, cups to DD",
      copy: "Full-support styles cut properly, not just graded up from a 34.",
      href: "/collections/full-support",
      tone: "bg-ink text-cream",
    },
  ];

  return (
    <section className="pb-16 sm:pb-24">
      <Container>
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-2">
          {tiles.map((tile, i) => (
            <Reveal key={tile.title} delay={i * 90}>
              <Link
                href={tile.href}
                className={`group relative flex min-h-[19rem] overflow-hidden ${tile.tone}`}
              >
                <div className="relative z-10 flex max-w-[62%] flex-col justify-end p-7 sm:p-9">
                  <p className="text-[0.625rem] tracking-[0.22em] uppercase opacity-70">
                    {tile.eyebrow}
                  </p>
                  <h3 className="mt-3 font-display text-[1.75rem] leading-[1.08] sm:text-[2.25rem]">
                    {tile.title}
                  </h3>
                  <p className="mt-3 max-w-[30ch] text-[0.875rem] opacity-80">
                    {tile.copy}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.6875rem] tracking-[0.18em] uppercase">
                    Shop now
                    <span className="inline-block h-px w-7 bg-current transition-all duration-500 group-hover:w-12" />
                  </span>
                  {tile.product && (
                    <p className="mt-4 text-[0.75rem] opacity-60">
                      From{" "}
                      {formatMoneyAmount(
                        tile.product.priceRange.minVariantPrice.amount,
                      )}
                    </p>
                  )}
                </div>

                {tile.product?.featuredImage && (
                  <div className="absolute inset-y-0 right-0 w-[46%]">
                    <Image
                      src={shopifyImage(tile.product.featuredImage.url, 600)}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 46vw, 23vw"
                      className="object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-105"
                    />
                    {/* Feathers the photo into the coloured panel */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to right, currentColor 0%, transparent 45%)",
                      }}
                    />
                  </div>
                )}
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
