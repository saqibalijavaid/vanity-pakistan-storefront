"use client";

import { useEffect } from "react";
import { CUP_RULE, SIZE_ROWS } from "@/lib/shopify/mock/content";
import { Close } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * Size guide.
 *
 * Content follows Vanity's own published method: band is the snug under-bust
 * measurement, and each inch of difference between bust and band is one cup
 * (1" = A, 2" = B, 3" = C, 4" = D), continuing to 5" for DD.
 *
 * Sizing is the single biggest reason a bra gets returned, so this opens as a
 * panel rather than sending the customer to a separate page and losing them.
 */
export function SizeChartModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className={cn("fixed inset-0 z-[70]", !open && "pointer-events-none")}
      aria-hidden={!open}
    >
      <div
        onClick={onClose}
        className={cn(
          "absolute inset-0 bg-ink/40 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Size guide"
        className={cn(
          "absolute inset-y-0 right-0 flex w-full max-w-lg flex-col bg-cream transition-transform duration-400 ease-[var(--ease-out-expo)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <h2 className="font-display text-2xl">Find your size</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="-mr-2 grid h-10 w-10 place-items-center hover:text-wine"
          >
            <Close className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-7">
          {/* How to measure */}
          <ol className="grid gap-5">
            {[
              {
                n: "01",
                t: "Measure your band",
                d: "Wrap a soft tape around your torso directly under your bust. Snug but not tight, and parallel to the floor.",
              },
              {
                n: "02",
                t: "Measure your bust",
                d: "Measure around the fullest part of your bust, keeping the tape comfortably snug and level.",
              },
              {
                n: "03",
                t: "Subtract one from the other",
                d: "The difference between the two gives your cup. A 32in band with a 35in bust is a 3in difference — a 32C.",
              },
            ].map((step) => (
              <li key={step.n} className="flex gap-4">
                <span className="font-display text-xl text-wine">{step.n}</span>
                <div>
                  <h3 className="font-sans text-[0.875rem] font-medium">
                    {step.t}
                  </h3>
                  <p className="mt-1 text-[0.8125rem] text-ink-soft">{step.d}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Cup rule */}
          <h3 className="eyebrow mt-9 mb-3 font-sans">Cup by difference</h3>
          <ul className="grid grid-cols-5 gap-px overflow-hidden border border-line bg-line">
            {CUP_RULE.map((row) => (
              <li key={row.cup} className="bg-cream px-2 py-3 text-center">
                <span className="block font-display text-xl">{row.cup}</span>
                <span className="mt-0.5 block text-[0.6875rem] text-muted">
                  {row.diff}
                </span>
              </li>
            ))}
          </ul>

          {/* Band table */}
          <h3 className="eyebrow mt-9 mb-3 font-sans">Band measurements</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-[0.8125rem]">
              <thead>
                <tr className="border-b border-line-strong text-left">
                  <th scope="col" className="py-2.5 pr-3 font-medium">Size</th>
                  <th scope="col" className="py-2.5 pr-3 font-medium">Under bust (in)</th>
                  <th scope="col" className="py-2.5 pr-3 font-medium">Bust (in)</th>
                  <th scope="col" className="py-2.5 font-medium">Under bust (cm)</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map((row) => (
                  <tr
                    key={row.size}
                    className="border-b border-line last:border-0"
                  >
                    <td className="py-2.5 pr-3 font-medium tabular-nums">{row.size}</td>
                    <td className="py-2.5 pr-3 tabular-nums text-ink-soft">{row.underbustIn}</td>
                    <td className="py-2.5 pr-3 tabular-nums text-ink-soft">{row.bustIn}</td>
                    <td className="py-2.5 tabular-nums text-ink-soft">{row.underbustCm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-[0.8125rem] text-muted">
            Between two sizes? Take the larger band. If the fit still isn&rsquo;t
            right, exchange it within 7 days — we&rsquo;d rather get you the
            correct size.
          </p>
        </div>
      </div>
    </div>
  );
}
