import { COTTON_LINA_REVIEWS } from "@/lib/shopify/mock/content";
import { Container, SectionHeading, Stars } from "@/components/ui";
import { Reveal } from "@/components/ui/Reveal";

/** Social proof block. Reads the same review set the PDP uses. */
export function Testimonials() {
  const featured = COTTON_LINA_REVIEWS.slice(0, 3);

  return (
    <section className="border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="From our customers"
          title="Worn every day, across Pakistan."
          align="center"
        />

        <ul className="mt-12 grid gap-6 md:grid-cols-3 md:gap-8">
          {featured.map((review, i) => (
            <Reveal as="li" key={review.id} delay={i * 90}>
              <figure className="flex h-full flex-col border-t border-line-strong pt-6">
                <Stars value={review.rating} size={13} />
                <blockquote className="mt-4 flex-1">
                  <p className="font-display text-[1.375rem] leading-[1.3] text-ink">
                    &ldquo;{review.title}&rdquo;
                  </p>
                  <p className="mt-3 text-[0.875rem] text-ink-soft">
                    {review.body}
                  </p>
                </blockquote>
                <figcaption className="mt-6 text-[0.75rem] text-muted">
                  <span className="text-ink">{review.author}</span> · {review.city}
                  {review.variant && (
                    <span className="mt-1 block text-faint">
                      Bought {review.variant}
                    </span>
                  )}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
