import Link from "next/link";
import type { Product } from "@/lib/shopify/types";
import { formatMoney } from "@/lib/utils";
import { Button, Container } from "@/components/ui";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Campaign spread.
 *
 * Vanity's photography is 1080x1350, so a full-bleed billboard hero would
 * upscale and go soft. The composition carries the weight instead: a tinted
 * field, two images layered at different scales and treatments, and display
 * type large enough to hold the page on its own. Everything renders at or
 * under the native pixel width, so it stays sharp on a retina screen.
 */
export function Hero({ product }: { product: Product }) {
  const main = product.images[0]?.url ?? "";

  return (
    <section className="field grain overflow-hidden">
      <Container>
        <div className="grid items-center gap-14 py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.02fr)] lg:gap-20 lg:py-24">
          {/* Type */}
          <Reveal className="order-2 lg:order-1">
            <p className="eyebrow">The everyday edit</p>

            <h1 className="mt-6 text-[3.25rem] leading-[0.92] tracking-[-0.035em] sm:text-[4.5rem] lg:text-[5.25rem]">
              Comfort
              <br />
              that asks
              <br />
              <em className="font-display italic font-light text-wine">
                nothing
              </em>{" "}
              back.
            </h1>

            <p className="mt-7 max-w-sm text-[1rem] text-ink-soft">
              No wires. No digging. Pure cotton that breathes through a Lahore
              summer — cut in the sizes Pakistani women actually wear, from a 32
              to a 50.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href={`/products/${product.handle}`} size="lg">
                Shop Cotton Lina
              </Button>
              <Button href="/collections/all" size="lg" variant="outline">
                All bras
              </Button>
            </div>

            <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-5 border-t border-line-strong pt-7">
              {[
                { k: "32 – 50", v: "Band sizes" },
                { k: "A – DD", v: "Cup sizes" },
                { k: "Rs 4,000+", v: "Free delivery" },
              ].map((item) => (
                <div key={item.k}>
                  <dt className="font-display text-[1.625rem] leading-none text-ink">
                    {item.k}
                  </dt>
                  <dd className="mt-1.5 text-[0.6875rem] tracking-[0.16em] uppercase text-muted">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* Layered imagery */}
          <Reveal delay={120} className="order-1 lg:order-2">
            <div className="relative mx-auto max-w-[34rem] lg:mr-0">
              {/* Rotated campaign label down the left edge. Rotating about the
                  centre keeps it inside the layout — origin-left threw it off
                  the top of the section. */}
              <span className="absolute top-1/2 -left-24 z-3 hidden w-40 -translate-y-1/2 -rotate-90 text-center text-[0.625rem] tracking-[0.3em] uppercase text-muted xl:block">
                Cotton — No. 01
              </span>

              <Link
                href={`/products/${product.handle}`}
                className="group block"
              >
                <EditorialImage
                  src={main}
                  alt={`${product.title} — Vanity`}
                  treatment="warm"
                  focal="50% 42%"
                  width={1080}
                  priority
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="aspect-4/5 w-full bg-sand"
                />
              </Link>

              {/* Second frame: a macro crop of the strap and binding rather
                  than another full shot. A second whole garment reads as a
                  duplicate; a detail reads as art direction — and it is the
                  only way to get visual variety out of a catalogue where every
                  photograph is framed identically. */}
              <div className="absolute -bottom-8 -left-6 hidden w-[38%] border-[7px] border-cream shadow-[0_18px_50px_rgba(27,22,20,0.14)] sm:block">
                <EditorialImage
                  src={main}
                  treatment="blush"
                  focal="26% 30%"
                  zoom={2.4}
                  width={900}
                  sizes="220px"
                  className="aspect-4/5 w-full bg-sand"
                />
              </div>

              {/* Product tag */}
              <div className="absolute right-4 bottom-4 z-3 max-w-[14rem] bg-cream/95 p-4 backdrop-blur-sm sm:right-5 sm:bottom-5">
                <p className="eyebrow">Best seller</p>
                <p className="mt-1.5 font-display text-xl text-ink">
                  {product.title}
                </p>
                <p className="mt-0.5 text-[0.8125rem] text-muted">
                  100% cotton · wire-free
                </p>
                <p className="mt-2 text-[0.9375rem] tabular-nums text-ink">
                  {formatMoney(product.priceRange.minVariantPrice)}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
