"use client";

import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import { useShop } from "@/lib/store/shop-store";
import { getProductById } from "@/data/products";
import { Illustration } from "@/components/shared/illustration";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { formatPrice } from "@/lib/utils";

export default function WishlistPage() {
  const { wishlist, toggleWishlist, addToCart } = useShop();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Wishlist", href: "/wishlist" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        My Wishlist
      </h1>

      {products.length === 0 ? (
        <div className="border-border flex flex-col items-center gap-4 rounded-2xl border border-dashed py-16 text-center">
          <Heart className="text-ink-subtle h-10 w-10" />
          <div>
            <p className="text-ink font-semibold">Your wishlist is empty</p>
            <p className="text-ink-subtle mt-1 text-sm">
              Save products you love to find them here later.
            </p>
          </div>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {products.map((product, i) => (
            <div
              key={product.id}
              className="border-border flex flex-col gap-4 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center"
            >
              <Link
                href={`/product/${product.slug}`}
                className="h-24 w-24 shrink-0 overflow-hidden rounded-xl"
              >
                <Illustration
                  theme={product.theme}
                  seed={i}
                  className="h-full w-full"
                  iconClassName="h-10 w-10"
                />
              </Link>
              <div className="flex-1">
                <Link
                  href={`/product/${product.slug}`}
                  className="text-ink hover:text-primary-700 font-semibold"
                >
                  {product.name}
                </Link>
                <Rating value={product.rating} reviewCount={product.reviewCount} className="mt-1" />
                <p className="text-ink mt-1 text-lg font-bold">{formatPrice(product.price)}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={() => addToCart(product.id)}>
                  <ShoppingCart className="h-4 w-4" /> Add to Cart
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  aria-label={`Remove ${product.name} from wishlist`}
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
