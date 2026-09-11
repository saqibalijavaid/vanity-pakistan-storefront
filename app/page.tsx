import {
  getBestSellers,
  getNewArrivals,
  getProduct,
  getProducts,
  getUnderBudget,
} from "@/lib/shopify";
import { Hero } from "@/components/home/Hero";
import { ValueProps } from "@/components/home/ValueProps";
import { CategoryTiles } from "@/components/home/CategoryTiles";
import { ProductRail } from "@/components/product/ProductRail";
import { Editorial } from "@/components/home/Editorial";
import { CampaignBand } from "@/components/home/CampaignBand";
import { PromoTiles } from "@/components/home/PromoTiles";
import { Testimonials } from "@/components/home/Testimonials";

export default async function HomePage() {
  // All reads go through the data layer, so these become Storefront API calls
  // without touching anything below.
  const [hero, products, bestSellers, newArrivals, budget] = await Promise.all([
    getProduct("cotton-lin"),
    getProducts(),
    getBestSellers(8),
    getNewArrivals(8),
    getUnderBudget(1000, 8),
  ]);

  if (!hero) return null;

  return (
    <>
      <Hero product={hero} />
      <ValueProps />
      <CategoryTiles products={products} />

      <ProductRail
        eyebrow="Best sellers"
        title="What everyone keeps reordering."
        copy="The styles that come back to the basket month after month."
        products={bestSellers}
        action={{ label: "Shop all", href: "/collections/all" }}
      />

      <CampaignBand product={hero} />

      <Editorial product={hero} />

      <ProductRail
        eyebrow="Under Rs 1,000"
        title="The budget store."
        copy="Proof that comfortable doesn't have to be expensive."
        products={budget}
        action={{ label: "See all", href: "/collections/under-1000" }}
        className="bg-cream"
      />

      <PromoTiles products={products} />

      <ProductRail
        eyebrow="New in"
        title="Just landed."
        products={newArrivals}
        action={{ label: "Shop new", href: "/collections/all" }}
        className="border-t border-line"
      />

      <Testimonials />
    </>
  );
}
