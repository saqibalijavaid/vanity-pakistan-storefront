import type { Product } from "@/lib/shopify/types";
import { Button, Container } from "@/components/ui";
import { EditorialImage } from "@/components/ui/EditorialImage";
import { Reveal } from "@/components/ui/Reveal";
import { BenefitIcons } from "@/components/icons";

/**
 * Brand story block — the "why cotton" argument, told once on the homepage so
 * the PDP doesn't have to carry it alone.
 */
export function Editorial({ product }: { product: Product }) {
  const img = product.images[1]?.url ?? product.featuredImage?.url ?? "";

  const points = [
    {
      icon: "wire-free" as const,
      title: "No underwire, by design",
      body: "Wires restrict lymph flow and leave marks by evening. Every Cotton Lina is built without one — support comes from the band and the cut instead.",
    },
    {
      icon: "breathable" as const,
      title: "Cotton that actually breathes",
      body: "Natural fibres let air move, which regulates temperature. It is the difference between bearable and unbearable in June.",
    },
    {
      icon: "leaf" as const,
      title: "A fabric that biodegrades",
      body: "Cotton doesn't sit in landfill the way polyester does, and organic farming cuts the chemicals used to grow it.",
    },
  ];

  return (
    <section className="bg-blush/50 py-16 sm:py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            {/* Offset pair: a full view with a macro crop overlapping it, on a
                tinted panel. Same asset twice, but they don't read as a repeat
                because the scale and treatment differ. */}
            <div className="relative">
              <div className="absolute -top-5 -left-5 hidden h-full w-full border border-line-strong lg:block" />

              <EditorialImage
                src={img}
                treatment="warm"
                focal="50% 40%"
                width={1000}
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="relative aspect-4/5 w-full bg-sand"
              />

              <div className="absolute -right-4 -bottom-8 hidden w-[34%] border-[7px] border-blush shadow-[0_18px_50px_rgba(27,22,20,0.12)] sm:block">
                {/* Warm rather than duotone: this panel sits on a blush
                    background, and a rose-tinted crop on a rose field has no
                    separation. Cropped to the band, where the seams give it
                    some structure to read against. */}
                <EditorialImage
                  src={img}
                  treatment="warm"
                  focal="46% 86%"
                  zoom={2.4}
                  width={900}
                  sizes="200px"
                  className="aspect-square w-full bg-sand"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <p className="eyebrow">Why cotton</p>
            <h2 className="mt-5 text-[2.25rem] leading-[1.03] sm:text-[3rem]">
              The fabric your
              <br />
              skin would choose.
            </h2>
            <p className="mt-5 max-w-lg text-[0.9375rem] text-ink-soft">
              Doctors recommend wire-free cotton for a reason. It is softer on
              sensitive skin, it moves air, and it lasts through years of washing
              instead of months.
            </p>

            <ul className="mt-10 grid gap-7">
              {points.map((point) => {
                const Icon = BenefitIcons[point.icon];
                return (
                  <li key={point.title} className="flex gap-4">
                    <Icon className="mt-0.5 h-6 w-6 flex-none text-wine" />
                    <div>
                      <h3 className="font-sans text-[0.9375rem] font-medium text-ink">
                        {point.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-[0.875rem] text-ink-soft">
                        {point.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>

            <Button href="/collections/cotton" className="mt-10" variant="outline">
              Shop all cotton
            </Button>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
