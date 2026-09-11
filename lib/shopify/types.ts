/**
 * Types mirroring the Shopify Storefront API schema.
 *
 * These deliberately match the shapes the Storefront API returns so that
 * swapping the mock data layer for real GraphQL calls is a change inside
 * `lib/shopify/index.ts` only — no component touches a different shape.
 *
 * Reference: https://shopify.dev/docs/api/storefront/latest/objects/Product
 */

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Image = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

/** A single choice on a variant, e.g. { name: "Size", value: "34" }. */
export type SelectedOption = {
  name: string;
  value: string;
};

/** The set of choices a product offers, e.g. Size / Color / Cup. */
export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable: number | null;
  selectedOptions: SelectedOption[];
  price: Money;
  compareAtPrice: Money | null;
  image: Image | null;
  sku: string | null;
};

export type Product = {
  id: string;
  handle: string;
  title: string;
  /** Plain-text summary. Storefront API exposes this alongside descriptionHtml. */
  description: string;
  descriptionHtml: string;
  vendor: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  featuredImage: Image | null;
  images: Image[];
  options: ProductOption[];
  variants: ProductVariant[];
  priceRange: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  compareAtPriceRange?: {
    minVariantPrice: Money;
    maxVariantPrice: Money;
  };
  /**
   * Storefront metafields. Everything below the fold on the PDP — benefits,
   * care, fabric, FAQ — is authored as metafields in a real Shopify build
   * rather than being scraped out of the description HTML.
   */
  metafields?: ProductMetafields;
  seo?: { title: string | null; description: string | null };
};

/**
 * Custom metafields under the `vanity` namespace.
 * In production these come back from `metafields(identifiers: [...])`.
 */
export type ProductMetafields = {
  fabric?: string;
  fit?: string;
  wire?: string;
  padding?: string;
  closure?: string;
  benefits?: Benefit[];
  care?: string[];
  faqs?: Faq[];
  /** Short line under the title, e.g. "Non-wired · Full coverage". */
  subtitle?: string;
  rating?: { value: number; count: number };
};

export type Benefit = {
  /** Icon key resolved to an SVG in components/icons.tsx */
  icon: BenefitIcon;
  title: string;
  body: string;
};

export type BenefitIcon =
  | "cotton"
  | "wire-free"
  | "breathable"
  | "support"
  | "skin"
  | "wash"
  | "shield"
  | "leaf";

export type Faq = {
  question: string;
  answer: string;
};

export type Collection = {
  id: string;
  handle: string;
  title: string;
  description: string;
  image: Image | null;
  products: Product[];
};

export type Review = {
  id: string;
  author: string;
  city: string;
  rating: number;
  title: string;
  body: string;
  date: string;
  verified: boolean;
  /** Which variant they bought — real review widgets surface this. */
  variant?: string;
};

/** Shape used by the size-chart table on the PDP. */
export type SizeRow = {
  size: string;
  underbustIn: string;
  bustIn: string;
  underbustCm: string;
  bustCm: string;
};

/** Nav model for the header. Mirrors a Shopify `menu` query. */
export type MenuItem = {
  title: string;
  url: string;
  items?: MenuItem[];
};
