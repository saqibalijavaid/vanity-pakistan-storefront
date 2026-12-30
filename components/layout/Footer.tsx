import Link from "next/link";
import { FOOTER_MENUS } from "@/lib/shopify/mock/content";
import { Container } from "@/components/ui";
import { PlaceholderLinks } from "./PlaceholderLinks";

export function Footer() {
  return (
    <footer className="border-t border-line bg-sand">
      <PlaceholderLinks />
      <Container>
        {/* Newsletter */}
        <div className="grid gap-10 border-b border-line-strong py-16 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="text-[2rem] leading-tight sm:text-[2.5rem]">
              Fit notes, new styles,
              <br />
              nothing else.
            </h2>
            <p className="mt-4 max-w-md text-[0.9375rem] text-ink-soft">
              One email a month. Sizing advice worth reading, and first look at
              restocks, we know how often your size sells out.
            </p>
          </div>

          {/* Static demo: no handler wired. A real build posts to Klaviyo or
              Shopify's customer marketing endpoint. */}
          <form className="self-end" aria-label="Newsletter signup">
            <div className="flex items-center gap-0 border-b border-ink/30 focus-within:border-ink">
              <label htmlFor="newsletter" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter"
                type="email"
                required
                placeholder="your@email.com"
                className="h-12 flex-1 bg-transparent text-[0.9375rem] placeholder:text-faint focus:outline-none"
              />
              <button
                type="submit"
                className="h-12 px-2 text-[0.6875rem] tracking-[0.18em] uppercase text-ink transition-colors hover:text-wine"
              >
                Subscribe
              </button>
            </div>
            <p className="mt-3 text-[0.75rem] text-muted">
              By subscribing you agree to our privacy policy.
            </p>
          </form>
        </div>

        {/* Link columns */}
        <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="block font-display text-[1.75rem] tracking-[0.3em] text-ink">
              VANITY
            </span>
            <p className="mt-4 max-w-[24ch] text-[0.8125rem] text-muted">
              Pakistan&rsquo;s trusted bra brand. Comfort first, in sizes that
              actually fit.
            </p>
            <p className="mt-5 text-[0.8125rem] text-muted">
              <a
                href="#"
                className="underline decoration-line-strong underline-offset-4 hover:text-wine"
              >
                Email coming soon
              </a>
            </p>
            <div className="mt-4 flex gap-4 text-[0.75rem] tracking-[0.12em] uppercase text-muted">
              <a href="#" className="hover:text-wine">
                Facebook
              </a>
              <a href="#" className="hover:text-wine">
                Instagram
              </a>
            </div>
          </div>

          {FOOTER_MENUS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h3 className="eyebrow mb-4 font-sans">{col.title}</h3>
              <ul className="grid gap-2.5">
                {col.items.map((item) => (
                  <li key={item.title}>
                    <Link
                      href={item.url}
                      className="text-[0.8125rem] text-ink-soft transition-colors hover:text-wine"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Base */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line-strong py-6 text-[0.75rem] text-muted">
          <p>&copy; {new Date().getFullYear()} Vanity Pakistan. All rights reserved.</p>
          <p>
            Designed and developed by{" "}
            <a
              href="https://maltoki.dev"
              target="_blank"
              rel="noopener"
              className="underline decoration-line-strong underline-offset-4 hover:text-wine"
            >
              Maltoki Dev
            </a>
          </p>
          <div className="flex items-center gap-3">
            <span className="tracking-[0.12em] uppercase">We accept</span>
            <div className="flex gap-2">
              {["COD", "Visa", "Master", "Easypaisa"].map((m) => (
                <span
                  key={m}
                  className="border border-line-strong bg-cream px-2 py-1 text-[0.625rem] tracking-wide"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
