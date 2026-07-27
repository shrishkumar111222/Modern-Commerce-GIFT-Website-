"use client";

import Link from "next/link";
import { Heart, MessageCircle, ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { Illustration } from "@/components/shared/illustration";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, calculateDiscountPercent, cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site-config";
import { useShop } from "@/lib/store/shop-store";

export function ProductListRow({ product, seed = 0 }: { product: Product; seed?: number }) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="border-border flex flex-col gap-4 rounded-2xl border bg-white p-4 sm:flex-row">
      <Link
        href={`/product/${product.slug}`}
        className="block h-40 w-full shrink-0 overflow-hidden rounded-xl sm:w-40"
      >
        <Illustration
          theme={product.theme}
          seed={seed}
          className="h-full w-full"
          iconClassName="h-14 w-14"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-start justify-between gap-3">
          <Link
            href={`/product/${product.slug}`}
            className="text-ink hover:text-primary-700 font-semibold"
          >
            {product.name}
          </Link>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={wishlisted}
            aria-label="Toggle wishlist"
            className="text-ink-subtle hover:text-secondary-500 shrink-0"
          >
            <Heart
              className={cn("h-5 w-5", wishlisted && "fill-secondary-500 text-secondary-500")}
            />
          </button>
        </div>
        <Rating value={product.rating} reviewCount={product.reviewCount} />
        <p className="text-ink-muted line-clamp-2 text-sm">{product.shortDescription}</p>
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-ink text-lg font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-ink-subtle text-sm line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
          {discount > 0 && <Badge variant="solid">{discount}% OFF</Badge>}
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Button
            size="sm"
            disabled={product.stockStatus === "out-of-stock"}
            onClick={() => addToCart(product.id)}
          >
            <ShoppingCart className="h-4 w-4" /> Add to Cart
          </Button>
          <Button size="sm" variant="whatsapp" asChild>
            <a
              href={whatsappLink(`Hi! I'm interested in ${product.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}
