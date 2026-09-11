import { VALUE_PROPS } from "@/lib/shopify/mock/content";
import { Cash, Refresh, Ruler, Truck } from "@/components/icons";
import { Container } from "@/components/ui";

const ICONS = [Truck, Cash, Refresh, Ruler];

/** Reassurance strip. Sits directly under the hero, where the objections are. */
export function ValueProps() {
  return (
    <section className="border-y border-line bg-sand/60">
      <Container>
        <ul className="grid gap-x-8 gap-y-7 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((prop, i) => {
            const Icon = ICONS[i];
            return (
              <li key={prop.title} className="flex items-start gap-3.5">
                <Icon className="mt-0.5 h-5 w-5 flex-none text-wine" />
                <div>
                  <h3 className="font-sans text-[0.8125rem] font-medium tracking-[0.06em] text-ink uppercase">
                    {prop.title}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-muted">{prop.body}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
