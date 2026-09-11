import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllProductHandles,
  getProduct,
  getProductRecommendations,
  getProductReviews,
} from "@/lib/shopify";
import { Container } from "@/components/ui";
import { ProductDetail } from "@/components/product/ProductDetail";
import { BenefitGrid } from "@/components/product/BenefitGrid";
import { Comparison } from "@/components/product/Comparison";
import { ReviewsSection } from "@/components/product/ReviewsSection";
import { ProductFaq } from "@/components/product/ProductFaq";
import { ProductRail } from "@/components/product/ProductRail";

type Params = { params: Promise<{ handle: string }> };

/** Pre-renders every product at build time. Becomes a products query later. */
export async function generateStaticParams() {
  const handles = await getAllProductHandles();
  return handles.map((handle) => ({ handle }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return {};

  return {
    title: product.seo?.title ?? product.title,
    description: product.description,
    openGraph: {
      title: product.title,
      description: product.description,
      images: product.featuredImage ? [product.featuredImage.url] : [],
    },
  };
}

export default async function ProductPage({ params }: Params) {
  const { handle } = await params;

  const product = await getProduct(handle);
  if (!product) notFound();

  const [related, reviews] = await Promise.all([
    getProductRecommendations(handle, 8),
    getProductReviews(handle),
  ]);

  const meta = product.metafields;

  return (
    <>
      <Container className="py-8 lg:py-12">
        <ProductDetail product={product} />
      </Container>

      {meta?.benefits && <BenefitGrid benefits={meta.benefits} />}

      <Comparison />

      {reviews.length > 0 && meta?.rating && (
        <ReviewsSection reviews={reviews} rating={meta.rating} />
      )}

      {meta?.faqs && <ProductFaq faqs={meta.faqs} />}

      <ProductRail
        eyebrow="You may also like"
        title="Pairs well with."
        products={related}
        action={{ label: "Shop all", href: "/collections/all" }}
        className="border-t border-line pb-24"
      />

      {/* Product schema. Google reads price and availability from this for
          rich results — worth having on every PDP from day one. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.title,
            description: product.description,
            image: product.images.map((i) => i.url),
            brand: { "@type": "Brand", name: "Vanity" },
            ...(meta?.rating && {
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: meta.rating.value,
                reviewCount: meta.rating.count,
              },
            }),
            offers: {
              "@type": "AggregateOffer",
              priceCurrency: product.priceRange.minVariantPrice.currencyCode,
              lowPrice: product.priceRange.minVariantPrice.amount,
              highPrice: product.priceRange.maxVariantPrice.amount,
              offerCount: product.variants.length,
              availability: product.availableForSale
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            },
          }),
        }}
      />
    </>
  );
}
