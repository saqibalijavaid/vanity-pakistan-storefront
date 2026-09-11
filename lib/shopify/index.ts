/**
 * Data access layer.
 *
 * Every component in the app reads products through the functions in this
 * file and nothing else. Today they resolve from `mock/`; tomorrow the bodies
 * call the Storefront API. Because the return types already match the
 * Storefront schema (see `types.ts`), that swap does not touch a single
 * component.
 *
 * The real implementation is sketched in `client.ts` and `queries.ts`.
 */

import type {
  Collection,
  Image,
  Product,
  ProductVariant,
  Review,
} from "./types";
import { SEED_PRODUCTS, type SeedProduct } from "./mock/catalogue";
import {
  COTTON_LINA_FAQS,
  COTTON_LINA_HTML,
  COTTON_LINA_META,
  COTTON_LINA_REVIEWS,
} from "./mock/content";

const CURRENCY = "PKR";

/* -------------------------------------------------------------------------
 * Helpers
 * ---------------------------------------------------------------------- */

const money = (amount: string) => ({ amount, currencyCode: CURRENCY });

/**
 * Shopify serves variant images off the same CDN URLs as the gallery.
 * Vanity's filenames encode the colourway (`Cottonlinaskin`, `Cottonlinabl`),
 * so we can map a colour value to its photograph rather than showing the
 * same shot for every swatch.
 */
function imageForColor(images: string[], color: string): string | undefined {
  const key = color.toLowerCase();
  const match = images.find((url) => {
    const file = url.split("/").pop()!.toLowerCase();
    if (key === "skin") return file.includes("skin");
    if (key === "black") return /bl\.|black/.test(file);
    if (key === "white") return !file.includes("skin") && !/bl\.|black/.test(file);
    return false;
  });
  return match ?? images[0];
}

function toImage(url: string, alt: string): Image {
  // Shopify's CDN takes a `width` param; Next's loader is disabled for these
  // (see next.config.ts) so we request a sensible size up front.
  return { url, altText: alt, width: 1000, height: 1250 };
}

/**
 * Which combinations are out of stock.
 *
 * A storefront never has every combination available, and the variant picker
 * needs to demonstrate that it handles the gaps. Rather than scattering them
 * randomly — which makes a common colour look sold out the moment the page
 * opens — the gaps sit where they realistically fall: the extremes of the
 * range sell through first and get restocked last.
 */
function isInStock(options: { name: string; value: string }[]): boolean {
  const get = (name: string) => options.find((o) => o.name === name)?.value;
  const size = Number(get("Size"));
  const cup = get("Cup");
  const color = get("Color");

  // Largest bands in the largest cup — the first thing to go.
  if (cup === "DD" && size >= 40) return false;
  // Smallest band in a D — a rare combination that is often unstocked.
  if (cup === "D" && size === 32) return false;
  // One colourway gap, at one end of the range only.
  if (color === "Black" && cup === "DD" && size === 38) return false;

  return true;
}

/**
 * Expands an option matrix into the full variant list, exactly as Shopify
 * does. Cotton Lina's 6 sizes x 3 colours x 5 cups produces its real 90
 * variants.
 */
function buildVariants(seed: SeedProduct): ProductVariant[] {
  const [a, b, c] = seed.options;
  const variants: ProductVariant[] = [];

  const combos: string[][] = [];
  for (const av of a.values) {
    for (const bv of b?.values ?? [""]) {
      for (const cv of c?.values ?? [""]) {
        combos.push([av, bv, cv].filter(Boolean));
      }
    }
  }

  combos.forEach((combo, i) => {
    const selectedOptions = combo.map((value, idx) => ({
      name: seed.options[idx].name,
      value,
    }));
    const color = selectedOptions.find((o) => o.name === "Color")?.value;

    const availableForSale = isInStock(selectedOptions);

    variants.push({
      id: `gid://shopify/ProductVariant/${seed.id}-${i}`,
      title: combo.join(" / "),
      availableForSale,
      quantityAvailable: availableForSale ? ((i * 7) % 24) + 2 : 0,
      selectedOptions,
      price: money(seed.price),
      compareAtPrice: null,
      image: color
        ? toImage(imageForColor(seed.images, color)!, `${seed.title} in ${color}`)
        : null,
      sku: `VNTY-${seed.handle.toUpperCase().slice(0, 6)}-${combo.join("")}`,
    });
  });

  return variants;
}

function buildProduct(seed: SeedProduct): Product {
  const variants = buildVariants(seed);
  const images = seed.images.map((url, i) =>
    toImage(url, `${seed.title} — view ${i + 1}`),
  );
  const isCottonLina = seed.handle === "cotton-lin";

  return {
    id: `gid://shopify/Product/${seed.id}`,
    handle: seed.handle,
    title: seed.title,
    description: isCottonLina
      ? "A wire-free bra in 100% pure cotton, made for all-day comfort."
      : `${seed.title} — everyday comfort from Vanity.`,
    descriptionHtml: isCottonLina ? COTTON_LINA_HTML : "",
    vendor: "Vanity",
    productType: "Bra",
    tags: ["cotton", "wire-free", "everyday"],
    availableForSale: variants.some((v) => v.availableForSale),
    featuredImage: images[0] ?? null,
    images,
    options: seed.options.map((o, i) => ({
      id: `gid://shopify/ProductOption/${seed.id}-${i}`,
      name: o.name,
      values: o.values,
    })),
    variants,
    priceRange: {
      minVariantPrice: money(seed.price),
      maxVariantPrice: money(seed.price),
    },
    metafields: isCottonLina
      ? { ...COTTON_LINA_META, faqs: COTTON_LINA_FAQS }
      : { rating: { value: 4.6, count: 40 + (Number(seed.id.slice(-2)) % 90) } },
    seo: {
      title: `${seed.title} — Vanity`,
      description: null,
    },
  };
}

/* -------------------------------------------------------------------------
 * Public API — the surface every component uses
 * ---------------------------------------------------------------------- */

const CATALOGUE: Product[] = SEED_PRODUCTS.map(buildProduct);

export async function getProducts(): Promise<Product[]> {
  return CATALOGUE;
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  return CATALOGUE.find((p) => p.handle === handle);
}

/** Handles for `generateStaticParams` — replaced by a products query later. */
export async function getAllProductHandles(): Promise<string[]> {
  return CATALOGUE.map((p) => p.handle);
}

export async function getProductRecommendations(
  handle: string,
  limit = 8,
): Promise<Product[]> {
  return CATALOGUE.filter((p) => p.handle !== handle).slice(0, limit);
}

export async function getBestSellers(limit = 8): Promise<Product[]> {
  const order = [
    "cotton-lin",
    "celeste",
    "light-pad",
    "pretty",
    "c-dream",
    "leeza",
    "blossom",
    "star-plus",
  ];
  return order
    .map((h) => CATALOGUE.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
    .slice(0, limit);
}

export async function getNewArrivals(limit = 8): Promise<Product[]> {
  return CATALOGUE.slice(6, 6 + limit);
}

export async function getUnderBudget(max = 1000, limit = 8): Promise<Product[]> {
  return CATALOGUE.filter(
    (p) => Number(p.priceRange.minVariantPrice.amount) < max,
  ).slice(0, limit);
}

export async function getCollection(
  handle: string,
): Promise<Collection | undefined> {
  const products = await getProducts();
  return {
    id: `gid://shopify/Collection/${handle}`,
    handle,
    title: handle.replace(/-/g, " "),
    description: "",
    image: null,
    products,
  };
}

export async function getProductReviews(handle: string): Promise<Review[]> {
  return handle === "cotton-lin" ? COTTON_LINA_REVIEWS : [];
}

/* -------------------------------------------------------------------------
 * Variant helpers — shared by the PDP picker
 * ---------------------------------------------------------------------- */

/** Finds the variant matching a complete set of option selections. */
export function findVariant(
  product: Product,
  selections: Record<string, string>,
): ProductVariant | undefined {
  return product.variants.find((v) =>
    v.selectedOptions.every((o) => selections[o.name] === o.value),
  );
}

/**
 * Given the selections made so far, returns the option values that still lead
 * to a purchasable variant. This is what lets the picker grey out a cup size
 * that is sold out in the chosen band and colour.
 */
export function availableValuesFor(
  product: Product,
  optionName: string,
  selections: Record<string, string>,
): Set<string> {
  const others = Object.entries(selections).filter(
    ([name]) => name !== optionName,
  );
  const values = new Set<string>();

  for (const variant of product.variants) {
    if (!variant.availableForSale) continue;
    const matchesOthers = others.every(([name, value]) =>
      variant.selectedOptions.some((o) => o.name === name && o.value === value),
    );
    if (!matchesOthers) continue;
    const own = variant.selectedOptions.find((o) => o.name === optionName);
    if (own) values.add(own.value);
  }

  return values;
}
