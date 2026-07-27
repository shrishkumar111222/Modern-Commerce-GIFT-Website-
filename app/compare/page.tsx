"use client";

import Link from "next/link";
import { Scale, X } from "lucide-react";
import { useShop } from "@/lib/store/shop-store";
import { getProductById } from "@/data/products";
import { getBrandById } from "@/data/brands";
import { Illustration } from "@/components/shared/illustration";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { formatPrice } from "@/lib/utils";

export default function ComparePage() {
  const { compare, toggleCompare, addToCart } = useShop();
  const products = compare
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Compare", href: "/compare" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Compare Products
      </h1>

      {products.length === 0 ? (
        <div className="border-border flex flex-col items-center gap-4 rounded-2xl border border-dashed py-16 text-center">
          <Scale className="text-ink-subtle h-10 w-10" />
          <div>
            <p className="text-ink font-semibold">No products to compare yet</p>
            <p className="text-ink-subtle mt-1 text-sm">
              Add up to 4 products from any product card to compare them side by side.
            </p>
          </div>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="w-40" />
                {products.map((product, i) => (
                  <th key={product.id} className="w-56 p-4 text-left align-top">
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => toggleCompare(product.id)}
                        aria-label={`Remove ${product.name} from compare`}
                        className="shadow-soft absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                      <Link href={`/product/${product.slug}`}>
                        <Illustration
                          theme={product.theme}
                          seed={i}
                          className="aspect-square rounded-xl"
                          iconClassName="h-10 w-10"
                        />
                      </Link>
                      <Link
                        href={`/product/${product.slug}`}
                        className="text-ink hover:text-primary-700 mt-2 line-clamp-2 block text-sm font-semibold"
                      >
                        {product.name}
                      </Link>
                      <Button
                        size="sm"
                        className="mt-2 w-full"
                        onClick={() => addToCart(product.id)}
                      >
                        Add to Cart
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              <CompareRow label="Price" values={products.map((p) => formatPrice(p.price))} />
              <CompareRow
                label="Brand"
                values={products.map((p) => getBrandById(p.brandId)?.name ?? "—")}
              />
              <CompareRow
                label="Rating"
                values={products.map((p) => (
                  <Rating key={p.id} value={p.rating} reviewCount={p.reviewCount} />
                ))}
              />
              <CompareRow
                label="Stock"
                values={products.map((p) => p.stockStatus.replace("-", " "))}
              />
              <CompareRow
                label="Age Recommendation"
                values={products.map((p) => p.ageRecommendation)}
              />
              <CompareRow
                label="Delivery"
                values={products.map(
                  (p) => `${p.deliveryEstimateDays[0]}-${p.deliveryEstimateDays[1]} days`,
                )}
              />
              <CompareRow
                label="Gift Wrap"
                values={products.map((p) => (p.giftWrapAvailable ? "Available" : "Not available"))}
              />
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function CompareRow({ label, values }: { label: string; values: React.ReactNode[] }) {
  return (
    <tr className="border-border border-t">
      <td className="text-ink-subtle p-4 text-xs font-bold tracking-wide uppercase">{label}</td>
      {values.map((value, i) => (
        <td key={i} className="text-ink-muted p-4 capitalize">
          {value}
        </td>
      ))}
    </tr>
  );
}
