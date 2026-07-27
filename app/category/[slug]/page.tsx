import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug } from "@/data/categories";
import { getProductsByCategory } from "@/data/products";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CategoryResults } from "@/features/category/category-results";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { siteConfig } from "@/lib/site-config";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return {};

  const title = `${category.name} — Shop Online`;
  const description = `${category.description} Browse ${category.productCount}+ products with fast delivery and WhatsApp support.`;

  return {
    title,
    description,
    alternates: { canonical: `/category/${category.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/category/${category.slug}`,
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.id);

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs
        items={[
          { name: "Categories", href: "/#categories" },
          { name: category.name, href: `/category/${category.slug}` },
        ]}
      />

      <div className="mb-8 flex items-center gap-4">
        <span className="bg-primary-50 text-primary-700 flex h-14 w-14 items-center justify-center rounded-2xl">
          <DynamicIcon name={category.icon} className="h-7 w-7" />
        </span>
        <div>
          <h1 className="text-ink text-2xl font-extrabold tracking-tight sm:text-3xl">
            {category.name}
          </h1>
          <p className="text-ink-muted mt-1">{category.description}</p>
        </div>
      </div>

      {products.length === 0 ? (
        <p className="border-border text-ink-muted rounded-2xl border border-dashed p-12 text-center">
          New products are being added to this category. Check back soon or WhatsApp us for
          availability.
        </p>
      ) : (
        <CategoryResults heading={category.name} products={products} />
      )}
    </div>
  );
}
