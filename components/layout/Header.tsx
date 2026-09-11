"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { MAIN_MENU } from "@/lib/shopify/mock/content";
import { cn } from "@/lib/utils";
import { Bag, Close, Heart, Menu, Search, User, ChevronDown } from "@/components/icons";
import { Container } from "@/components/ui";

export function Header() {
  const [stuck, setStuck] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile drawer.
  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawer(false);
        setOpenMenu(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300 ease-[var(--ease-soft)]",
          stuck
            ? "border-b border-line bg-cream/95 backdrop-blur-md"
            : "border-b border-transparent bg-cream",
        )}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <Container>
          <div
            className={cn(
              "flex items-center gap-4 transition-[height] duration-300",
              stuck ? "h-16" : "h-[4.5rem] sm:h-20",
            )}
          >
            {/* Mobile trigger */}
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="-ml-2 grid h-10 w-10 place-items-center text-ink lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Desktop nav, left of the wordmark */}
            <nav className="hidden flex-1 items-center gap-7 lg:flex" aria-label="Primary">
              {MAIN_MENU.map((item) => (
                <div
                  key={item.title}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.items ? item.title : null)}
                >
                  <Link
                    href={item.url}
                    className="inline-flex items-center gap-1 py-2 text-[0.75rem] tracking-[0.1em] uppercase text-ink transition-colors hover:text-wine"
                  >
                    {item.title}
                    {item.items && <ChevronDown className="h-3 w-3 opacity-50" />}
                  </Link>
                </div>
              ))}
            </nav>

            {/* Wordmark */}
            <Link
              href="/"
              className="mx-auto shrink-0 lg:mx-0"
              aria-label="Vanity, home"
            >
              <span
                className={cn(
                  "block font-display leading-none tracking-[0.3em] text-ink transition-all duration-300",
                  stuck ? "text-2xl" : "text-[1.75rem] sm:text-[2rem]",
                )}
              >
                VANITY
              </span>
              <span className="mt-0.5 block text-center text-[0.5rem] tracking-[0.35em] text-faint uppercase">
                We dig your comfort
              </span>
            </Link>

            {/* Utilities */}
            <div className="flex flex-1 items-center justify-end gap-1 sm:gap-2">
              <button
                type="button"
                aria-label="Search"
                className="grid h-10 w-10 place-items-center text-ink hover:text-wine"
              >
                <Search className="h-[1.15rem] w-[1.15rem]" />
              </button>
              <button
                type="button"
                aria-label="Account"
                className="hidden h-10 w-10 place-items-center text-ink hover:text-wine sm:grid"
              >
                <User className="h-[1.15rem] w-[1.15rem]" />
              </button>
              <button
                type="button"
                aria-label="Saved items"
                className="hidden h-10 w-10 place-items-center text-ink hover:text-wine sm:grid"
              >
                <Heart className="h-[1.15rem] w-[1.15rem]" />
              </button>
              <button
                type="button"
                aria-label="Basket, 0 items"
                className="relative -mr-2 grid h-10 w-10 place-items-center text-ink hover:text-wine"
              >
                <Bag className="h-[1.15rem] w-[1.15rem]" />
                <span className="absolute top-1.5 right-1 grid h-4 min-w-4 place-items-center rounded-full bg-wine px-1 text-[0.5625rem] text-white tabular-nums">
                  0
                </span>
              </button>
            </div>
          </div>
        </Container>

        {/* Desktop dropdown */}
        {MAIN_MENU.filter((m) => m.items).map((item) => (
          <div
            key={item.title}
            onMouseEnter={() => setOpenMenu(item.title)}
            className={cn(
              "absolute inset-x-0 top-full hidden border-b border-line bg-cream lg:block",
              openMenu === item.title
                ? "pointer-events-auto opacity-100"
                : "pointer-events-none opacity-0",
              "transition-opacity duration-200",
            )}
          >
            <Container>
              <div className="flex gap-16 py-8">
                <ul className="grid gap-3">
                  {item.items!.map((sub) => (
                    <li key={sub.title}>
                      <Link
                        href={sub.url}
                        className="text-[0.875rem] text-ink-soft transition-colors hover:text-wine"
                      >
                        {sub.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <p className="ml-auto max-w-xs self-end text-[0.8125rem] text-muted">
                  Sizes 32 to 50, cups A to DD. Free delivery over Rs 4,000.
                </p>
              </div>
            </Container>
          </div>
        ))}
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] lg:hidden",
          drawer ? "pointer-events-auto" : "pointer-events-none",
        )}
        aria-hidden={!drawer}
      >
        <div
          onClick={() => setDrawer(false)}
          className={cn(
            "absolute inset-0 bg-ink/40 transition-opacity duration-300",
            drawer ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          className={cn(
            "absolute inset-y-0 left-0 flex w-[86%] max-w-sm flex-col bg-cream transition-transform duration-400 ease-[var(--ease-out-expo)]",
            drawer ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
            <span className="font-display text-xl tracking-[0.3em]">VANITY</span>
            <button
              type="button"
              onClick={() => setDrawer(false)}
              aria-label="Close menu"
              className="-mr-2 grid h-10 w-10 place-items-center"
            >
              <Close className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6" aria-label="Mobile">
            {MAIN_MENU.map((item) => (
              <div key={item.title} className="border-b border-line py-4">
                <Link
                  href={item.url}
                  onClick={() => setDrawer(false)}
                  className="font-display text-2xl text-ink"
                >
                  {item.title}
                </Link>
                {item.items && (
                  <ul className="mt-3 grid gap-2.5">
                    {item.items.map((sub) => (
                      <li key={sub.title}>
                        <Link
                          href={sub.url}
                          onClick={() => setDrawer(false)}
                          className="text-[0.875rem] text-muted"
                        >
                          {sub.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </nav>

          <div className="border-t border-line px-5 py-5 text-[0.75rem] text-muted">
            Free delivery over Rs 4,000 · Cash on delivery
          </div>
        </div>
      </div>
    </>
  );
}
