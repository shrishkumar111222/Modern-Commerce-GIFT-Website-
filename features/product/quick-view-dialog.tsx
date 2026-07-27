"use client";

import Link from "next/link";
import { ShoppingCart, MessageCircle, Heart, Truck, ShieldCheck } from "lucide-react";
import type { Product } from "@/types";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Illustration } from "@/components/shared/illustration";
import { Rating } from "@/components/ui/rating";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice, calculateDiscountPercent, cn } from "@/lib/utils";
import { whatsappLink } from "@/lib/site-config";
import { useShop } from "@/lib/store/shop-store";
import { getBrandById } from "@/data/brands";

interface QuickViewDialogProps {
  product: Product;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  seed?: number;
}

export function QuickViewDialog({ product, open, onOpenChange, seed = 0 }: QuickViewDialogProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useShop();
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const brand = getBrandById(product.brandId);
  const wishlisted = isWishlisted(product.id);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent title={`Quick view: ${product.name}`}>
        <div className="grid grid-cols-1 gap-0 md:grid-cols-2">
          <Illustration
            theme={product.theme}
            seed={seed}
            className="aspect-square w-full md:rounded-l-2xl"
            iconClassName="h-28 w-28"
          />
          <div className="flex flex-col gap-3 p-6">
            {brand && (
              <span className="text-primary-600 text-xs font-semibold tracking-wide uppercase">
                {brand.name}
              </span>
            )}
            <h2 className="text-ink text-xl font-bold text-balance">{product.name}</h2>
            <Rating value={product.rating} reviewCount={product.reviewCount} />
            <p className="text-ink-muted text-sm leading-relaxed">{product.shortDescription}</p>

            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-ink text-2xl font-bold">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-ink-subtle text-base line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              {discount > 0 && <Badge variant="solid">{discount}% OFF</Badge>}
            </div>

            <div
              className={cn(
                "text-sm font-medium",
                product.stockStatus === "in-stock" && "text-green-700",
                product.stockStatus === "low-stock" && "text-red-700",
                product.stockStatus === "out-of-stock" && "text-ink-subtle",
              )}
            >
              {product.stockStatus === "in-stock" && "In stock, ready to ship"}
              {product.stockStatus === "low-stock" && `Hurry! Only ${product.stock} left`}
              {product.stockStatus === "out-of-stock" && "Currently out of stock"}
            </div>

            <div className="text-ink-muted flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1">
                <Truck className="h-3.5 w-3.5" /> {product.deliveryEstimateDays[0]}-
                {product.deliveryEstimateDays[1]} day delivery
              </span>
              <span className="flex items-center gap-1">
                <ShieldCheck className="h-3.5 w-3.5" /> 7-day easy returns
              </span>
            </div>

            <div className="mt-2 flex flex-wrap gap-2">
              <Button
                variant="primary"
                disabled={product.stockStatus === "out-of-stock"}
                onClick={() => {
                  addToCart(product.id);
                  onOpenChange(false);
                }}
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </Button>
              <Button variant="whatsapp" asChild>
                <a
                  href={whatsappLink(
                    `Hi! I'm interested in ${product.name} (${formatPrice(product.price)}). Is it available?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </a>
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => toggleWishlist(product.id)}
                aria-pressed={wishlisted}
                aria-label="Toggle wishlist"
              >
                <Heart
                  className={cn("h-4 w-4", wishlisted && "fill-secondary-500 text-secondary-500")}
                />
              </Button>
            </div>

            <Link
              href={`/product/${product.slug}`}
              className="text-primary-700 mt-1 text-sm font-semibold hover:underline"
            >
              View full details →
            </Link>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
