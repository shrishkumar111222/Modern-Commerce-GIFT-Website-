"use client";

import * as React from "react";
import { SlidersHorizontal, LayoutGrid, List, X } from "lucide-react";
import type { Product } from "@/types";
import { ProductCard } from "@/components/shared/product-card";
import { ProductListRow } from "@/features/category/product-list-row";
import { Button } from "@/components/ui/button";
import { brands as allBrands } from "@/data/brands";
import { ageGroups } from "@/data/age-groups";
import { cn } from "@/lib/utils";

type SortKey = "relevance" | "price-asc" | "price-desc" | "rating" | "discount";

const PAGE_SIZE = 9;

interface CategoryResultsProps {
  heading: string;
  products: Product[];
}

export function CategoryResults({ heading, products }: CategoryResultsProps) {
  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [sort, setSort] = React.useState<SortKey>("relevance");
  const [page, setPage] = React.useState(1);
  const [filtersOpen, setFiltersOpen] = React.useState(false);
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([]);
  const [selectedAges, setSelectedAges] = React.useState<string[]>([]);
  const [maxPrice, setMaxPrice] = React.useState<number>(6000);
  const [inStockOnly, setInStockOnly] = React.useState(false);
  const [discountOnly, setDiscountOnly] = React.useState(false);

  const brandsInCategory = React.useMemo(
    () => allBrands.filter((b) => products.some((p) => p.brandId === b.id)),
    [products],
  );

  const filtered = React.useMemo(() => {
    let result = products.filter((p) => p.price <= maxPrice);
    if (selectedBrands.length) result = result.filter((p) => selectedBrands.includes(p.brandId));
    if (selectedAges.length)
      result = result.filter((p) => p.ageGroups.some((a) => selectedAges.includes(a)));
    if (inStockOnly) result = result.filter((p) => p.stockStatus !== "out-of-stock");
    if (discountOnly) result = result.filter((p) => !!p.originalPrice && p.originalPrice > p.price);

    const sorted = [...result];
    switch (sort) {
      case "price-asc":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case "discount":
        sorted.sort(
          (a, b) =>
            (b.originalPrice ? b.originalPrice - b.price : 0) -
            (a.originalPrice ? a.originalPrice - a.price : 0),
        );
        break;
      default:
        break;
    }
    return sorted;
  }, [products, maxPrice, selectedBrands, selectedAges, inStockOnly, discountOnly, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  React.useEffect(() => {
    const timer = setTimeout(() => setPage(1), 0);
    return () => clearTimeout(timer);
  }, [maxPrice, selectedBrands, selectedAges, inStockOnly, discountOnly, sort]);

  function toggle(list: string[], value: string, setList: (v: string[]) => void) {
    setList(list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  }

  function resetFilters() {
    setSelectedBrands([]);
    setSelectedAges([]);
    setMaxPrice(6000);
    setInStockOnly(false);
    setDiscountOnly(false);
  }

  const activeFilterCount =
    selectedBrands.length +
    selectedAges.length +
    (inStockOnly ? 1 : 0) +
    (discountOnly ? 1 : 0) +
    (maxPrice < 6000 ? 1 : 0);

  const FiltersPanel = (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-ink text-sm font-bold">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-primary-700 text-xs font-semibold hover:underline"
          >
            Clear all
          </button>
        )}
      </div>

      <div>
        <p className="text-ink-subtle mb-3 text-xs font-bold tracking-wide uppercase">
          Price up to ₹{maxPrice.toLocaleString("en-IN")}
        </p>
        <input
          type="range"
          min={200}
          max={6000}
          step={100}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="accent-primary-600 w-full"
          aria-label="Maximum price filter"
        />
      </div>

      {brandsInCategory.length > 0 && (
        <div>
          <p className="text-ink-subtle mb-3 text-xs font-bold tracking-wide uppercase">Brand</p>
          <div className="flex flex-col gap-2">
            {brandsInCategory.map((brand) => (
              <label
                key={brand.id}
                className="text-ink flex min-h-9 cursor-pointer items-center gap-2 text-sm"
              >
                <input
                  type="checkbox"
                  className="accent-primary-600 h-4 w-4 rounded"
                  checked={selectedBrands.includes(brand.id)}
                  onChange={() => toggle(selectedBrands, brand.id, setSelectedBrands)}
                />
                {brand.name}
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <p className="text-ink-subtle mb-3 text-xs font-bold tracking-wide uppercase">Age</p>
        <div className="flex flex-col gap-2">
          {ageGroups.map((age) => (
            <label
              key={age.id}
              className="text-ink flex min-h-9 cursor-pointer items-center gap-2 text-sm"
            >
              <input
                type="checkbox"
                className="accent-primary-600 h-4 w-4 rounded"
                checked={selectedAges.includes(age.id)}
                onChange={() => toggle(selectedAges, age.id, setSelectedAges)}
              />
              {age.label} ({age.range})
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className="text-ink-subtle mb-3 text-xs font-bold tracking-wide uppercase">
          Availability &amp; Offers
        </p>
        <div className="flex flex-col gap-2">
          <label className="text-ink flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="accent-primary-600 h-4 w-4 rounded"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
            />
            In stock only
          </label>
          <label className="text-ink flex min-h-9 cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              className="accent-primary-600 h-4 w-4 rounded"
              checked={discountOnly}
              onChange={(e) => setDiscountOnly(e.target.checked)}
            />
            On discount
          </label>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
      <aside className="hidden lg:block">{FiltersPanel}</aside>

      <div>
        <div className="border-border bg-surface-muted mb-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden"
              onClick={() => setFiltersOpen(true)}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
            </Button>
            <p className="text-ink-muted text-sm">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <label className="text-ink-muted flex items-center gap-2 text-sm">
              Sort by
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="border-border text-ink focus:border-primary-600 h-9 rounded-lg border bg-white px-2 text-sm focus:outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Customer Rating</option>
                <option value="discount">Highest Discount</option>
              </select>
            </label>
            <div className="border-border hidden items-center gap-1 rounded-lg border p-1 sm:flex">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-pressed={view === "grid"}
                aria-label="Grid view"
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md",
                  view === "grid" ? "bg-primary-600 text-white" : "text-ink-subtle",
                )}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-pressed={view === "list"}
                aria-label="List view"
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-md",
                  view === "list" ? "bg-primary-600 text-white" : "text-ink-subtle",
                )}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {pageItems.length === 0 ? (
          <div className="border-border rounded-2xl border border-dashed p-12 text-center">
            <p className="text-ink text-sm font-semibold">No products match your filters</p>
            <p className="text-ink-subtle mt-1 text-sm">Try adjusting or clearing your filters.</p>
            <Button variant="outline" className="mt-4" onClick={resetFilters}>
              Clear filters
            </Button>
          </div>
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {pageItems.map((product, i) => (
              <ProductCard key={product.id} product={product} seed={i} className="h-full" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {pageItems.map((product, i) => (
              <ProductListRow key={product.id} product={product} seed={i} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Pagination" className="mt-8 flex items-center justify-center gap-2">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i + 1)}
                aria-current={page === i + 1 ? "page" : undefined}
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                  page === i + 1
                    ? "bg-primary-600 text-white"
                    : "text-ink-muted hover:bg-surface-muted",
                )}
              >
                {i + 1}
              </button>
            ))}
          </nav>
        )}
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setFiltersOpen(false)} />
          <div className="relative ml-auto h-full w-full max-w-xs overflow-y-auto bg-white p-5">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-ink text-sm font-bold">Filters — {heading}</p>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {FiltersPanel}
            <Button className="mt-6 w-full" onClick={() => setFiltersOpen(false)}>
              Show {filtered.length} results
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
