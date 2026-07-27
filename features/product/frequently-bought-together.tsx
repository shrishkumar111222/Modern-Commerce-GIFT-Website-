"use client";

import * as React from "react";
import Link from "next/link";
import { Plus, ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { Illustration } from "@/components/shared/illustration";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/utils";
import { useShop } from "@/lib/store/shop-store";

export function FrequentlyBoughtTogether({ base, extras }: { base: Product; extras: Product[] }) {
  const { addToCart } = useShop();
  const all = [base, ...extras];
  const [checked, setChecked] = React.useState<Record<string, boolean>>(
    Object.fromEntries(all.map((p) => [p.id, true])),
  );

  const total = all.filter((p) => checked[p.id]).reduce((sum, p) => sum + p.price, 0);

  if (extras.length === 0) return null;

  return (
    <section className="mt-14">
      <h2 className="text-ink mb-6 text-xl font-bold">Frequently Bought Together</h2>
      <div className="border-border flex flex-col gap-6 rounded-2xl border bg-white p-6 lg:flex-row lg:items-center">
        <div className="flex flex-1 flex-wrap items-center gap-3">
          {all.map((product, i) => (
            <React.Fragment key={product.id}>
              {i > 0 && <Plus className="text-ink-subtle h-4 w-4 shrink-0" />}
              <label className="flex flex-col items-center gap-2 text-center">
                <span className="relative">
                  <Illustration
                    theme={product.theme}
                    seed={i}
                    className="h-24 w-24 rounded-xl"
                    iconClassName="h-10 w-10"
                  />
                  <input
                    type="checkbox"
                    className="accent-primary-600 absolute -top-1.5 -left-1.5 h-5 w-5 rounded"
                    checked={!!checked[product.id]}
                    disabled={product.id === base.id}
                    onChange={(e) => setChecked((c) => ({ ...c, [product.id]: e.target.checked }))}
                    aria-label={`Include ${product.name}`}
                  />
                </span>
                <Link
                  href={`/product/${product.slug}`}
                  className="text-ink hover:text-primary-700 line-clamp-2 max-w-28 text-xs font-medium"
                >
                  {product.name}
                </Link>
                <span className="text-ink text-xs font-bold">{formatPrice(product.price)}</span>
              </label>
            </React.Fragment>
          ))}
        </div>
        <div className="border-border flex shrink-0 flex-col items-start gap-3 border-t pt-4 lg:items-end lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <p className="text-ink-muted text-sm">
            Total: <span className="text-ink text-lg font-extrabold">{formatPrice(total)}</span>
          </p>
          <Button onClick={() => all.filter((p) => checked[p.id]).forEach((p) => addToCart(p.id))}>
            <ShoppingCart className="h-4 w-4" />
            Add Selected to Cart
          </Button>
        </div>
      </div>
    </section>
  );
}
