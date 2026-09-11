import type { Faq } from "@/lib/shopify/types";
import { Container, SectionHeading } from "@/components/ui";
import { Accordion } from "@/components/ui/Accordion";

/** Objection handling, immediately before the related-products rail. */
export function ProductFaq({ faqs }: { faqs: Faq[] }) {
  return (
    <section className="bg-sand/50 py-16 sm:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Questions" title="Before you order." />
            <p className="mt-5 text-[0.875rem] text-ink-soft">
              Still unsure about sizing? Message us on WhatsApp and we&rsquo;ll
              work it out with you before you buy.
            </p>
          </div>

          <Accordion
            items={faqs.map((faq) => ({
              title: faq.question,
              content: <p>{faq.answer}</p>,
            }))}
          />
        </div>
      </Container>
    </section>
  );
}
