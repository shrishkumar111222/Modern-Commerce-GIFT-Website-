import type { Metadata } from "next";
import { products } from "@/data/products";
import { getBrandById, brands } from "@/data/brands";
import { getCategoryById } from "@/data/categories";
import { ageGroups } from "@/data/age-groups";
import { occasions } from "@/data/occasions";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CategoryResults } from "@/features/category/category-results";
import type { AgeGroupId, OccasionId, Product } from "@/types";

interface SearchPageProps {
  searchParams: Promise<{
    q?: string;
    brand?: string;
    age?: string;
    occasion?: string;
    filter?: string;
  }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  return {
    title: q ? `Search results for "${q}"` : "Search Products",
    robots: { index: false, follow: true },
  };
}

function filterProducts(params: Awaited<SearchPageProps["searchParams"]>): Product[] {
  let result = products;

  if (params.q) {
    const q = params.q.toLowerCase();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        getBrandById(p.brandId)?.name.toLowerCase().includes(q) ||
        getCategoryById(p.categoryId)?.name.toLowerCase().includes(q),
    );
  }
  if (params.brand) {
    const brand = brands.find((b) => b.slug === params.brand);
    if (brand) result = result.filter((p) => p.brandId === brand.id);
  }
  if (params.age) {
    result = result.filter((p) => p.ageGroups.includes(params.age as AgeGroupId));
  }
  if (params.occasion) {
    result = result.filter((p) => p.occasions.includes(params.occasion as OccasionId));
  }
  if (params.filter === "featured") result = result.filter((p) => p.isFeatured);
  if (params.filter === "bestsellers") result = result.filter((p) => p.isBestSeller);
  if (params.filter === "new") result = result.filter((p) => p.isNew);
  if (params.filter === "trending") result = result.filter((p) => p.isTrending);

  return result;
}

function describeSearch(params: Awaited<SearchPageProps["searchParams"]>): string {
  if (params.q) return `Search results for "${params.q}"`;
  if (params.brand) return brands.find((b) => b.slug === params.brand)?.name ?? "Search Results";
  if (params.age) return ageGroups.find((a) => a.id === params.age)?.label ?? "Search Results";
  if (params.occasion)
    return occasions.find((o) => o.id === params.occasion)?.label ?? "Search Results";
  if (params.filter) return "Search Results";
  return "All Products";
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const results = filterProducts(params);
  const heading = describeSearch(params);

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Search", href: "/search" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {heading}
      </h1>

      {results.length === 0 ? (
        <div className="border-border rounded-2xl border border-dashed p-12 text-center">
          <p className="text-ink text-sm font-semibold">No products found</p>
          <p className="text-ink-subtle mt-1 text-sm">
            Try a different search term, or WhatsApp us and we&apos;ll help you find it.
          </p>
        </div>
      ) : (
        <CategoryResults heading={heading} products={results} />
      )}
    </div>
  );
}
