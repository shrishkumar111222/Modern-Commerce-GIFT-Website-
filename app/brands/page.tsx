import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { brands } from "@/data/brands";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export const metadata: Metadata = {
  title: "Our Brands",
  description:
    "Shop toys and gifts from trusted, safety-certified brands we personally vet and stock.",
  alternates: { canonical: "/brands" },
};

export default function BrandsPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Brands", href: "/brands" }]} />
      <div className="mb-10 max-w-2xl">
        <h1 className="text-ink text-2xl font-extrabold tracking-tight sm:text-3xl">
          Brands We Trust
        </h1>
        <p className="text-ink-muted mt-2">
          Every brand we stock is vetted for safety, quality and design — sourced directly from
          authorized distributors.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <Link
            key={brand.id}
            href={`/search?brand=${brand.slug}`}
            className="group border-border hover:shadow-card flex items-start gap-4 rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1"
          >
            <span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-lg font-extrabold text-white"
              style={{ backgroundColor: brand.color }}
            >
              {brand.monogram}
            </span>
            <div>
              <h2 className="text-ink text-base font-bold">{brand.name}</h2>
              <p className="text-ink-muted mt-1 text-sm">{brand.description}</p>
              <span className="text-primary-700 mt-3 inline-flex items-center gap-1 text-sm font-semibold">
                Shop {brand.name}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
