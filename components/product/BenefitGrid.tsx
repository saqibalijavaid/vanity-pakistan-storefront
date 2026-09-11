import type { Benefit } from "@/lib/shopify/types";
import { BenefitIcons } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Benefit grid.
 *
 * The DrDent PDP puts its differentiators in an icon row high on the page,
 * before the customer has to scroll through description copy. Same idea here,
 * with the benefits authored as a metafield rather than buried in HTML.
 */
export function BenefitGrid({ benefits }: { benefits: Benefit[] }) {
  return (
    <section className="border-y border-line bg-blush/40 py-16 sm:py-20">
      <Container>
        <SectionHeading
          eyebrow="Why Cotton Lina"
          title="Six reasons it stays in the drawer rotation."
          align="center"
        />

        <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit, i) => {
            const Icon = BenefitIcons[benefit.icon];
            return (
              <Reveal as="li" key={benefit.title} delay={i * 60}>
                <Icon className="h-7 w-7 text-wine" />
                <h3 className="mt-4 font-sans text-[0.9375rem] font-medium text-ink">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-[0.875rem] text-ink-soft">
                  {benefit.body}
                </p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
