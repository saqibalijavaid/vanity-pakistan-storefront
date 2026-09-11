const MESSAGES = [
  "Free delivery on orders over Rs 4,000",
  "Cash on delivery across Pakistan",
  "7-day exchange on unworn items",
  "Sizes 32 – 50 · Cups A – DD",
];

/**
 * Scrolling announcement strip.
 *
 * The message list is duplicated so the marquee can loop seamlessly at -50%.
 * The second copy is hidden from assistive tech to avoid reading it twice.
 */
export function AnnouncementBar() {
  return (
    <div className="overflow-hidden bg-ink text-cream">
      <div className="marquee-track py-2.5">
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1 || undefined}
          >
            {MESSAGES.map((msg) => (
              <li
                key={msg}
                className="flex items-center px-8 text-[0.625rem] tracking-[0.22em] whitespace-nowrap uppercase"
              >
                {msg}
                <span className="ml-8 h-1 w-1 rounded-full bg-cream/40" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
