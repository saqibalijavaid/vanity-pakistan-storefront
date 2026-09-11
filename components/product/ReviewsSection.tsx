import type { Review } from "@/lib/shopify/types";
import { RATING_BREAKDOWN } from "@/lib/shopify/mock/content";
import { Container, Stars, Button } from "@/components/ui";
import { Check } from "@/components/icons";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Reviews.
 *
 * A summary panel with the distribution bars, then the reviews themselves.
 * Each review shows the variant bought — on a bra PDP "she ordered a 36C and
 * it fit" is the single most useful thing another shopper can read.
 *
 * In production this comes from Judge.me or Loox via their app metafields.
 */
export function ReviewsSection({
  reviews,
  rating,
}: {
  reviews: Review[];
  rating: { value: number; count: number };
}) {
  const total = RATING_BREAKDOWN.reduce((sum, r) => sum + r.count, 0);

  return (
    <section id="reviews" className="border-t border-line py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-20">
          {/* Summary */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">Reviews</p>
            <div className="mt-4 flex items-end gap-3">
              <span className="font-display text-[3.5rem] leading-none tabular-nums">
                {rating.value}
              </span>
              <div className="pb-2">
                <Stars value={rating.value} size={15} />
                <p className="mt-1 text-[0.8125rem] text-muted">
                  {rating.count} reviews
                </p>
              </div>
            </div>

            <ul className="mt-7 grid gap-2">
              {RATING_BREAKDOWN.map((row) => (
                <li key={row.stars} className="flex items-center gap-3">
                  <span className="w-3 text-[0.75rem] tabular-nums text-muted">
                    {row.stars}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden bg-sand">
                    <div
                      className="h-full bg-wine"
                      style={{ width: `${(row.count / total) * 100}%` }}
                    />
                  </div>
                  <span className="w-8 text-right text-[0.75rem] tabular-nums text-faint">
                    {row.count}
                  </span>
                </li>
              ))}
            </ul>

            <Button variant="outline" className="mt-8" full>
              Write a review
            </Button>
          </div>

          {/* List */}
          <ul className="grid gap-px bg-line">
            {reviews.map((review, i) => (
              <Reveal as="li" key={review.id} delay={i * 50} className="bg-cream">
                <article className="py-7">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <Stars value={review.rating} size={12} />
                    <h3 className="font-sans text-[0.9375rem] font-medium text-ink">
                      {review.title}
                    </h3>
                  </div>

                  <p className="mt-2.5 text-[0.875rem] text-ink-soft">
                    {review.body}
                  </p>

                  <footer className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.75rem] text-muted">
                    <span className="text-ink">{review.author}</span>
                    <span className="text-faint">·</span>
                    <span>{review.city}</span>
                    <span className="text-faint">·</span>
                    <span>{review.date}</span>
                    {review.verified && (
                      <span className="inline-flex items-center gap-1 text-success">
                        <Check className="h-3 w-3" />
                        Verified buyer
                      </span>
                    )}
                    {review.variant && (
                      <span className="w-full text-faint sm:w-auto">
                        Bought {review.variant}
                      </span>
                    )}
                  </footer>
                </article>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
