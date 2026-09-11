import Link from "next/link";
import type { Product } from "@/lib/shopify/types";
import { CATEGORY_TILES } from "@/lib/shopify/mock/content";
import { Container, SectionHeading } from "@/components/ui";
import { EditorialImage, type Treatment } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Shop-by-category grid.
 *
 * Every source photograph is framed identically, so four tiles side by side
 * would read as the same picture repeated. Each tile therefore gets its own
 * crop and colour treatment — full view, high crop, dark, macro detail — which
 * turns a repetitive catalogue into something that looks deliberately shot as
 * a set.
 */
const ART: { treatment: Treatment; focal: string; zoom: number }[] = [
  { treatment: "warm", focal: "50% 42%", zoom: 1 },
  { treatment: "blush", focal: "50% 22%", zoom: 1.35 },
  { treatment: "deep", focal: "50% 48%", zoom: 1.1 },
  { treatment: "duotone", focal: "38% 30%", zoom: 1.9 },
];

export function CategoryTiles({ products }: { products: Product[] }) {
  const byHandle = new Map(products.map((p) => [p.handle, p]));

  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="Find your fit"
          title="Shop by what you need it to do."
          action={{ label: "View all", href: "/collections/all" }}
        />

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {CATEGORY_TILES.map((tile, i) => {
            const product = byHandle.get(tile.handle);
            const img = product?.featuredImage?.url;
            const art = ART[i % ART.length];

            return (
              <Reveal key={tile.title} delay={i * 70}>
                <Link href={tile.href} className="group block">
                  <div className="relative overflow-hidden">
                    {img && (
                      <EditorialImage
                        src={img}
                        treatment={art.treatment}
                        focal={art.focal}
                        zoom={art.zoom}
                        width={700}
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="aspect-3/4 w-full bg-sand [&>img]:group-hover:scale-105"
                      />
                    )}

                    {/* Legibility scrim under the label. The `deep` treatment
                        already darkens its own tile, so this is additive. */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-2 h-1/2 bg-gradient-to-t from-ink/70 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 z-3 p-4 sm:p-5">
                      <span className="text-[0.5625rem] tracking-[0.22em] text-cream/60 uppercase">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-1 font-display text-[1.375rem] leading-tight text-cream sm:text-[1.625rem]">
                        {tile.title}
                      </h3>
                      <p className="mt-1 text-[0.75rem] text-cream/80">
                        {tile.copy}
                      </p>
                      <span className="mt-3 inline-block h-px w-8 bg-cream transition-all duration-500 group-hover:w-14" />
                    </div>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
