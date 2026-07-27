import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  products,
  getProductBySlug,
  getRelatedProducts,
  getFrequentlyBoughtWith,
} from "@/data/products";
import { getCategoryById } from "@/data/categories";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { JsonLd } from "@/components/shared/json-ld";
import { productSchema } from "@/lib/schema";
import { ProductGallery } from "@/features/product/product-gallery";
import { ProductInfoPanel } from "@/features/product/product-info-panel";
import { ProductDetailsTabs } from "@/features/product/product-details-tabs";
import { FrequentlyBoughtTogether } from "@/features/product/frequently-bought-together";
import { ProductGridSection } from "@/features/home/product-grid-section";
import { RecentlyViewedTracker } from "@/features/product/recently-viewed-tracker";
import { siteConfig } from "@/lib/site-config";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${siteConfig.name}`,
      description: product.shortDescription,
      url: `${siteConfig.url}/product/${product.slug}`,
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryById(product.categoryId);
  const related = getRelatedProducts(product);
  const boughtTogether = getFrequentlyBoughtWith(product);

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <JsonLd data={productSchema(product)} />
      <RecentlyViewedTracker productId={product.id} />
      <Breadcrumbs
        items={[
          ...(category ? [{ name: category.name, href: `/category/${category.slug}` }] : []),
          { name: product.name, href: `/product/${product.slug}` },
        ]}
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <ProductGallery
          theme={product.theme}
          imageCount={product.images}
          productName={product.name}
        />
        <ProductInfoPanel product={product} />
      </div>

      <ProductDetailsTabs product={product} />

      <FrequentlyBoughtTogether base={product} extras={boughtTogether} />

      <ProductGridSection
        title="You May Also Like"
        products={related}
        className="px-0"
        columns={4}
      />
    </div>
  );
}
