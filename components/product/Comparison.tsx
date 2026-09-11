import { Check, Close } from "@/components/icons";
import { Container, SectionHeading } from "@/components/ui";

/**
 * "Why Vanity" comparison.
 *
 * Modelled on the DrDent PDP's comparison block, which justifies price by
 * naming what the alternative doesn't do. Every row here is a claim Vanity can
 * actually stand behind — construction and sizing, not vague quality language.
 */

const ROWS: { criterion: string; vanity: string; typical: string; vanityWins: boolean }[] = [
  {
    criterion: "Underwire",
    vanity: "None — support from the band and cut",
    typical: "Wired, pressing on lymph vessels",
    vanityWins: true,
  },
  {
    criterion: "Fabric",
    vanity: "100% pure cotton",
    typical: "Polyester or nylon blend",
    vanityWins: true,
  },
  {
    criterion: "Size range",
    vanity: "Bands 32–50, cups A–DD",
    typical: "Bands 32–38, cups A–C",
    vanityWins: true,
  },
  {
    criterion: "Breathability",
    vanity: "Natural fibres, air moves through",
    typical: "Traps heat against the skin",
    vanityWins: true,
  },
  {
    criterion: "Price",
    vanity: "Rs 950",
    typical: "Rs 2,500 – 4,000 imported",
    vanityWins: true,
  },
  {
    criterion: "Exchange",
    vanity: "7 days, no questions on sizing",
    typical: "Final sale",
    vanityWins: true,
  },
];

export function Comparison() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow="The difference"
          title="Cotton Lina against a typical bra."
          align="center"
        />

        <div className="mt-12 overflow-hidden border border-line">
          {/* Head */}
          <div className="grid grid-cols-[1.1fr_1fr_1fr] bg-ink text-cream sm:grid-cols-[1.2fr_1fr_1fr]">
            <div className="px-4 py-4 text-[0.6875rem] tracking-[0.16em] uppercase opacity-70 sm:px-6">
              &nbsp;
            </div>
            <div className="border-x border-cream/15 px-4 py-4 text-center sm:px-6">
              <span className="font-display text-lg tracking-[0.2em]">VANITY</span>
            </div>
            <div className="px-4 py-4 text-center text-[0.6875rem] tracking-[0.16em] uppercase opacity-70 sm:px-6">
              Typical bra
            </div>
          </div>

          {/* Rows */}
          {ROWS.map((row, i) => (
            <div
              key={row.criterion}
              className={`grid grid-cols-[1.1fr_1fr_1fr] items-stretch sm:grid-cols-[1.2fr_1fr_1fr] ${
                i % 2 ? "bg-cream" : "bg-sand/40"
              }`}
            >
              <div className="flex items-center px-4 py-4 text-[0.75rem] font-medium tracking-[0.08em] uppercase text-ink sm:px-6 sm:text-[0.8125rem] sm:tracking-normal sm:normal-case">
                {row.criterion}
              </div>

              <div className="flex items-center gap-2 border-x border-line px-4 py-4 sm:px-6">
                <Check className="h-4 w-4 flex-none text-wine" />
                <span className="text-[0.8125rem] text-ink">{row.vanity}</span>
              </div>

              <div className="flex items-center gap-2 px-4 py-4 sm:px-6">
                <Close className="h-3.5 w-3.5 flex-none text-faint" />
                <span className="text-[0.8125rem] text-muted">{row.typical}</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
