/**
 * Storefront API transport — not active yet.
 *
 * To go live:
 *   1. Add to `.env.local`
 *        SHOPIFY_STORE_DOMAIN=vanity.myshopify.com
 *        SHOPIFY_STOREFRONT_ACCESS_TOKEN=xxxxxxxx
 *   2. Delete the `throw` below.
 *   3. In `lib/shopify/index.ts`, replace the mock lookups with calls to
 *      `storefront()` using the documents in `queries.ts`, then map the
 *      responses with the normalisers at the bottom of this file.
 *
 * Nothing in `components/` or `app/` changes.
 */

import type { Product, ProductMetafields } from "./types";

const API_VERSION = "2025-07";

type StorefrontResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

export async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
  { cache = "force-cache" as RequestCache, tags }: { cache?: RequestCache; tags?: string[] } = {},
): Promise<T> {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const token = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;

  if (!domain || !token) {
    throw new Error(
      "Storefront API is not configured. This build runs on mock data — see lib/shopify/index.ts",
    );
  }

  const res = await fetch(`https://${domain}/api/${API_VERSION}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    cache,
    ...(tags ? { next: { tags } } : {}),
  });

  if (!res.ok) {
    throw new Error(`Storefront API ${res.status}: ${await res.text()}`);
  }

  const json = (await res.json()) as StorefrontResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }

  return json.data as T;
}

/* -------------------------------------------------------------------------
 * Normalisers
 *
 * The Storefront API returns connections (`{ nodes: [...] }`) and metafields
 * as a flat array of key/value pairs. These flatten both into the shapes
 * declared in `types.ts`.
 * ---------------------------------------------------------------------- */

type Connection<T> = { nodes: T[] };

export const flatten = <T>(c: Connection<T> | undefined): T[] => c?.nodes ?? [];

type RawMetafield = { key: string; value: string; type: string } | null;

export function normaliseMetafields(raw: RawMetafield[]): ProductMetafields {
  const out: Record<string, unknown> = {};

  for (const field of raw) {
    if (!field) continue;
    // `list.single_line_text_field` and our JSON metafields arrive as strings.
    out[field.key] = field.type.startsWith("list.") || field.type === "json"
      ? safeParse(field.value)
      : field.value;
  }

  return out as ProductMetafields;
}

function safeParse(value: string): unknown {
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
}

/** Turns a raw Storefront product into our `Product`. */
export function normaliseProduct(raw: {
  images?: Connection<Product["images"][number]>;
  variants?: Connection<Product["variants"][number]>;
  metafields?: RawMetafield[];
} & Omit<Product, "images" | "variants" | "metafields">): Product {
  return {
    ...raw,
    images: flatten(raw.images),
    variants: flatten(raw.variants),
    metafields: raw.metafields ? normaliseMetafields(raw.metafields) : undefined,
  };
}
