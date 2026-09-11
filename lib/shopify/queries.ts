/**
 * Storefront API GraphQL documents.
 *
 * These are not called yet — they are here so the migration from mock data is
 * a matter of filling in `client.ts` and pointing `index.ts` at it. The
 * fragments below select exactly the fields our `types.ts` declares, so the
 * responses drop straight into the existing component tree.
 */

export const IMAGE_FRAGMENT = /* GraphQL */ `
  fragment ImageFields on Image {
    url
    altText
    width
    height
  }
`;

export const VARIANT_FRAGMENT = /* GraphQL */ `
  fragment VariantFields on ProductVariant {
    id
    title
    availableForSale
    quantityAvailable
    sku
    selectedOptions {
      name
      value
    }
    price {
      amount
      currencyCode
    }
    compareAtPrice {
      amount
      currencyCode
    }
    image {
      ...ImageFields
    }
  }
`;

export const PRODUCT_FRAGMENT = /* GraphQL */ `
  fragment ProductFields on Product {
    id
    handle
    title
    description
    descriptionHtml
    vendor
    productType
    tags
    availableForSale
    featuredImage {
      ...ImageFields
    }
    images(first: 12) {
      nodes {
        ...ImageFields
      }
    }
    options {
      id
      name
      values
    }
    variants(first: 250) {
      nodes {
        ...VariantFields
      }
    }
    priceRange {
      minVariantPrice {
        amount
        currencyCode
      }
      maxVariantPrice {
        amount
        currencyCode
      }
    }
    seo {
      title
      description
    }
    # Everything below the fold on the PDP is authored as metafields.
    metafields(
      identifiers: [
        { namespace: "vanity", key: "subtitle" }
        { namespace: "vanity", key: "fabric" }
        { namespace: "vanity", key: "fit" }
        { namespace: "vanity", key: "wire" }
        { namespace: "vanity", key: "padding" }
        { namespace: "vanity", key: "closure" }
        { namespace: "vanity", key: "benefits" }
        { namespace: "vanity", key: "care" }
        { namespace: "vanity", key: "faqs" }
      ]
    ) {
      key
      value
      type
    }
  }
`;

export const GET_PRODUCT = /* GraphQL */ `
  ${IMAGE_FRAGMENT}
  ${VARIANT_FRAGMENT}
  ${PRODUCT_FRAGMENT}
  query GetProduct($handle: String!) {
    product(handle: $handle) {
      ...ProductFields
    }
  }
`;

export const GET_PRODUCTS = /* GraphQL */ `
  ${IMAGE_FRAGMENT}
  ${VARIANT_FRAGMENT}
  ${PRODUCT_FRAGMENT}
  query GetProducts($first: Int = 24, $after: String) {
    products(first: $first, after: $after, sortKey: BEST_SELLING) {
      nodes {
        ...ProductFields
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

export const GET_COLLECTION = /* GraphQL */ `
  ${IMAGE_FRAGMENT}
  ${VARIANT_FRAGMENT}
  ${PRODUCT_FRAGMENT}
  query GetCollection($handle: String!, $first: Int = 24) {
    collection(handle: $handle) {
      id
      handle
      title
      description
      image {
        ...ImageFields
      }
      products(first: $first) {
        nodes {
          ...ProductFields
        }
      }
    }
  }
`;

export const GET_RECOMMENDATIONS = /* GraphQL */ `
  ${IMAGE_FRAGMENT}
  ${VARIANT_FRAGMENT}
  ${PRODUCT_FRAGMENT}
  query GetRecommendations($productId: ID!) {
    productRecommendations(productId: $productId, intent: RELATED) {
      ...ProductFields
    }
  }
`;

/** Cart mutations, for when checkout is wired up. */
export const CART_CREATE = /* GraphQL */ `
  mutation CartCreate($lines: [CartLineInput!]) {
    cartCreate(input: { lines: $lines }) {
      cart {
        id
        checkoutUrl
        totalQuantity
      }
      userErrors {
        field
        message
      }
    }
  }
`;

export const CART_LINES_ADD = /* GraphQL */ `
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        id
        checkoutUrl
        totalQuantity
      }
      userErrors {
        field
        message
      }
    }
  }
`;
