import type { Product } from "@/lib/shopify/types";
import { Container } from "@/components/ui";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Detail triptych.
 *
 * Three macro crops of the same garment — strap, centre seam, band — read as a
 * commissioned campaign rather than a catalogue. This is the section that does
 * the most to fix the repetition problem, because it extracts genuinely
 * different pictures out of photography that is otherwise all one shot.
 *
 * Crops stay small on the page on purpose: at 2.4x zoom into a 1080px source
 * there are only ~450 usable pixels, which is sharp at this size and would not
 * be at full width.
 */
const DETAILS = [
  { focal: "76% 20%", zoom: 2.6, label: "Adjustable strap", note: "Ring-set, no slip" },
  { focal: "22% 58%", zoom: 2.3, label: "Seamed cup", note: "Holds shape, no wire" },
  { focal: "50% 90%", zoom: 2.4, label: "Wide band", note: "Support without pressure" },
];

export function CampaignBand({ product }: { product: Product }) {
  const src = product.images[0]?.url ?? "";

  return (
    <section className="border-y border-line bg-ink py-16 text-cream sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-20">
          <Reveal>
            <p className="text-[0.6875rem] tracking-[0.2em] text-cream/50 uppercase">
              Made properly
            </p>
            <h2 className="mt-5 font-display text-[2.25rem] leading-[1.03] sm:text-[2.75rem]">
              The parts you
              <br />
              only notice
              <br />
              <em className="italic font-light text-blush">when they&rsquo;re wrong.</em>
            </h2>
            <p className="mt-6 max-w-sm text-[0.9375rem] text-cream/70">
              A strap that slips, a wire that digs, a band that rides up. Cotton
              Lina is built around the three places a bra usually fails.
            </p>
          </Reveal>

          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {DETAILS.map((detail, i) => (
              <Reveal key={detail.label} delay={i * 90}>
                <figure>
                  <EditorialImage
                    src={src}
                    alt={`${product.title} — ${detail.label}`}
                    treatment="warm"
                    focal={detail.focal}
                    zoom={detail.zoom}
                    width={900}
                    grain
                    sizes="(max-width: 640px) 30vw, 200px"
                    className="aspect-square w-full bg-ink-soft"
                  />
                  <figcaption className="mt-3.5">
                    <span className="block text-[0.5625rem] tracking-[0.2em] text-cream/45 uppercase">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="mt-1 block text-[0.8125rem] text-cream">
                      {detail.label}
                    </span>
                    <span className="mt-0.5 block text-[0.75rem] text-cream/55">
                      {detail.note}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
