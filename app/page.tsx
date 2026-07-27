import type { Metadata } from "next";
import { Hero } from "@/features/home/hero";
import { CategoryGrid } from "@/features/home/category-grid";
import { DealsSection } from "@/features/home/deals-section";
import { ProductGridSection } from "@/features/home/product-grid-section";
import { TrendingSection } from "@/features/home/trending-section";
import { ShopByAge } from "@/features/home/shop-by-age";
import { ShopByOccasion } from "@/features/home/shop-by-occasion";
import { BrandsMarquee } from "@/features/home/brands-marquee";
import { WhyBuyFromUs } from "@/features/home/why-buy-from-us";
import { ReviewsSection } from "@/features/home/reviews-section";
import { InstagramGallery } from "@/features/home/instagram-gallery";
import { FaqSection } from "@/features/home/faq-section";
import { VisitContactSection } from "@/features/home/visit-contact-section";
import { getFeaturedProducts, getBestSellers, getNewArrivals } from "@/data/products";

export const metadata: Metadata = {
  title: "Premium Gifts & Toys Online Store",
  description:
    "Shop premium gifts, educational toys, baby essentials, collectibles and celebration products with fast delivery, gift wrapping and WhatsApp support.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <DealsSection />
      <ProductGridSection
        eyebrow="Handpicked"
        title="Featured Products"
        subtitle="Our most-loved picks, curated for you."
        href="/search?filter=featured"
        products={getFeaturedProducts()}
      />
      <TrendingSection />
      <ProductGridSection
        eyebrow="Customer favorites"
        title="Best Sellers"
        href="/search?filter=bestsellers"
        products={getBestSellers()}
        className="bg-surface-muted"
      />
      <ProductGridSection
        eyebrow="Just landed"
        title="New Arrivals"
        href="/search?filter=new"
        products={getNewArrivals()}
      />
      <ShopByAge />
      <ShopByOccasion />
      <BrandsMarquee />
      <WhyBuyFromUs />
      <ReviewsSection />
      <InstagramGallery />
      <FaqSection />
      <VisitContactSection />
    </>
  );
}
