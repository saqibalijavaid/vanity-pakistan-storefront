"use client";

import { useEffect } from "react";

/**
 * While this is a proposal, the brand's contact details are placeholders and
 * their links point at "#". This stops those taps jumping to the top of the
 * page, so they simply do nothing.
 */
export function PlaceholderLinks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#"]');
      if (a) e.preventDefault();
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
