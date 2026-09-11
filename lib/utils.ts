import type { Money } from "./shopify/types";

/** Joins class names, dropping falsy values. */
export function cn(...parts: (string | false | null | undefined)[]): string {
  return parts.filter(Boolean).join(" ");
}

/**
 * Formats Shopify money for a Pakistani storefront.
 * Shopify returns `"950.00"`; local convention drops the decimals and groups
 * with commas — Rs 1,499 rather than PKR 1,499.00.
 */
export function formatMoney(money: Money): string {
  const amount = Number(money.amount);
  const rounded = Number.isInteger(amount) ? amount : Math.round(amount);
  return `Rs ${rounded.toLocaleString("en-PK")}`;
}

export function formatMoneyAmount(amount: string | number): string {
  return `Rs ${Math.round(Number(amount)).toLocaleString("en-PK")}`;
}

/** Percentage off, for a sale badge. Returns null when there's no discount. */
export function discountPercent(
  price: Money,
  compareAt: Money | null,
): number | null {
  if (!compareAt) return null;
  const now = Number(price.amount);
  const was = Number(compareAt.amount);
  if (!was || was <= now) return null;
  return Math.round(((was - now) / was) * 100);
}

/**
 * Maps a Vanity colour name to a swatch fill. Shopify has no colour value for
 * an option, so a real build stores these as colour metaobjects — this is the
 * one place that mapping lives.
 */
export const COLOR_SWATCHES: Record<string, string> = {
  White: "#f4f2ef",
  Skin: "#e3bfa4",
  Black: "#211d1c",
};

export function swatchFor(color: string): string {
  return COLOR_SWATCHES[color] ?? "#d8ccc2";
}

/**
 * Shopify's CDN resizes on the fly. Requesting the width we actually render
 * avoids shipping a 2000px original into a 300px card.
 */
export function shopifyImage(url: string, width: number): string {
  const clean = url.split("?")[0];
  return `${clean}?width=${width}`;
}
