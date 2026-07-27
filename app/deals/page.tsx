import type { Metadata } from "next";
import { products } from "@/data/products";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { CategoryResults } from "@/features/category/category-results";

export const metadata: Metadata = {
  title: "Today's Deals",
  description: "Shop the best discounts on gifts and toys — limited-time deals updated regularly.",
  alternates: { canonical: "/deals" },
};

export default function DealsPage() {
  const discounted = products.filter((p) => p.originalPrice && p.originalPrice > p.price);

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Today's Deals", href: "/deals" }]} />
      <div className="mb-8">
        <h1 className="text-ink text-2xl font-extrabold tracking-tight sm:text-3xl">
          Today&apos;s Deals
        </h1>
        <p className="text-ink-muted mt-2">
          Every product below is discounted right now — grab them before stock runs out.
        </p>
      </div>
      <CategoryResults heading="Today's Deals" products={discounted} />
    </div>
  );
}
