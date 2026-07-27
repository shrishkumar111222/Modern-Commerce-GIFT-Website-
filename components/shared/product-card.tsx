"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Scale, Eye, ShoppingCart, MessageCircle } from "lucide-react";
import type { Product } from "@/types";
import { Illustration } from "@/components/shared/illustration";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn, formatPrice, calculateDiscountPercent } from "@/lib/utils";
import { whatsappLink } from "@/lib/site-config";
import { useShop } from "@/lib/store/shop-store";
import { QuickViewDialog } from "@/features/product/quick-view-dialog";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
  seed?: number;
  className?: string;
}

export function ProductCard({ product, seed = 0, className }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isComparing } = useShop();
  const [quickViewOpen, setQuickViewOpen] = useState(false);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);

  return (
    <motion.div
      className={cn(
        "group border-border hover:shadow-lifted relative flex h-full flex-col overflow-hidden rounded-2xl border bg-white transition-shadow duration-300",
        className,
      )}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
    >
      <div className="relative">
        <Link
          href={`/product/${product.slug}`}
          className="bg-surface-muted block aspect-square overflow-hidden"
          aria-label={product.name}
        >
          <Illustration
            theme={product.theme}
            seed={seed}
            className="h-full w-full transition-transform duration-500 group-hover:scale-105"
            iconClassName="h-20 w-20"
          />
        </Link>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {discount > 0 && <Badge variant="solid">{discount}% OFF</Badge>}
          {product.isNew && <Badge variant="success">New</Badge>}
          {product.isBestSeller && !product.isNew && <Badge variant="primary">Bestseller</Badge>}
        </div>

        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 transition-opacity duration-200 group-focus-within:opacity-100 group-hover:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-pressed={wishlisted}
            aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
            className={cn(
              "shadow-soft hover:bg-primary-50 flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors",
              wishlisted && "text-secondary-500",
            )}
          >
            <Heart className={cn("h-4 w-4", wishlisted && "fill-secondary-500")} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-pressed={comparing}
            aria-label={comparing ? "Remove from compare" : "Add to compare"}
            className={cn(
              "shadow-soft hover:bg-primary-50 flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors",
              comparing && "text-primary-600",
            )}
          >
            <Scale className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewOpen(true)}
            aria-label="Quick view"
            className="shadow-soft hover:bg-primary-50 flex h-9 w-9 items-center justify-center rounded-full bg-white transition-colors"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {product.stockStatus === "low-stock" && (
          <span className="bg-error absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white">
            Only {product.stock} left
          </span>
        )}
        {product.stockStatus === "out-of-stock" && (
          <span className="bg-ink absolute bottom-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <Link
          href={`/product/${product.slug}`}
          className="text-ink hover:text-primary-700 line-clamp-2 min-h-10 text-sm font-semibold"
        >
          {product.name}
        </Link>
        <Rating value={product.rating} reviewCount={product.reviewCount} />
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="text-ink text-lg font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-ink-subtle text-sm line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <Button
            size="sm"
            variant="primary"
            className="flex-1"
            disabled={product.stockStatus === "out-of-stock"}
            onClick={() => addToCart(product.id)}
          >
            <ShoppingCart className="h-4 w-4" />
            Add
          </Button>
          <Button size="icon" variant="whatsapp" asChild>
            <a
              href={whatsappLink(
                `Hi! I'm interested in ${product.name} (${formatPrice(product.price)}). Is it available?`,
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ask about ${product.name} on WhatsApp`}
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>

      <QuickViewDialog
        product={product}
        open={quickViewOpen}
        onOpenChange={setQuickViewOpen}
        seed={seed}
      />
    </motion.div>
  );
}
