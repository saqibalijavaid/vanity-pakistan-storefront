import type { MetadataRoute } from "next";

/*
 * Closed to crawlers, deliberately and permanently while this stays a demo.
 *
 * This is an unapproved rebuild of the storefront of a real trading brand that
 * never asked for it. Letting it into search would put a copy of somebody
 * else's shop, with their name and their product copy on it, into results
 * alongside the shop they actually run. That is a problem we would be creating
 * for them, not a risk we get to accept on their behalf.
 *
 * Three things enforce it and must change together if this ever goes live with
 * the brand's agreement: the `disallow` rule below, the `robots` block in
 * app/layout.tsx, and the X-Robots-Tag header in vercel.json.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", disallow: "/" }],
  };
}
