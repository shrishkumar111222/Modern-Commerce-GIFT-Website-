import { getTrendingProducts } from "@/data/products";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCarousel } from "@/features/product/product-carousel";

export function TrendingSection() {
  const trending = getTrendingProducts();
  if (trending.length === 0) return null;

  return (
    <section className="bg-surface-muted py-14">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Hot right now"
          title="Trending Products"
          href="/search?sort=trending"
        />
        <ProductCarousel products={trending} />
      </div>
    </section>
  );
}
