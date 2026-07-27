"use client";

import * as React from "react";
import {
  Heart,
  Scale,
  MessageCircle,
  ShoppingCart,
  Minus,
  Plus,
  Truck,
  ShieldCheck,
  Gift,
  Share2,
} from "lucide-react";
import type { Product } from "@/types";
import { Rating } from "@/components/ui/rating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatPrice, calculateDiscountPercent, cn } from "@/lib/utils";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import { useShop } from "@/lib/store/shop-store";
import { getBrandById } from "@/data/brands";

export function ProductInfoPanel({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted, toggleCompare, isComparing } = useShop();
  const [quantity, setQuantity] = React.useState(1);
  const [added, setAdded] = React.useState(false);
  const discount = calculateDiscountPercent(product.price, product.originalPrice);
  const brand = getBrandById(product.brandId);
  const wishlisted = isWishlisted(product.id);
  const comparing = isComparing(product.id);
  const productUrl = `${siteConfig.url}/product/${product.slug}`;

  function handleAddToCart() {
    addToCart(product.id, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  async function handleShare(platform: "whatsapp" | "twitter" | "facebook" | "copy") {
    const text = `Check out ${product.name} at ${siteConfig.name}`;
    if (platform === "whatsapp") {
      window.open(whatsappLink(`${text} — ${productUrl}`), "_blank");
    } else if (platform === "twitter") {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(productUrl)}`,
        "_blank",
      );
    } else if (platform === "facebook") {
      window.open(
        `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(productUrl)}`,
        "_blank",
      );
    } else {
      await navigator.clipboard.writeText(productUrl);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      {brand && (
        <a
          href={`/search?brand=${brand.slug}`}
          className="text-primary-600 text-xs font-bold tracking-wide uppercase hover:underline"
        >
          {brand.name}
        </a>
      )}
      <h1 className="text-ink text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
        {product.name}
      </h1>

      <div className="flex flex-wrap items-center gap-3">
        <Rating value={product.rating} reviewCount={product.reviewCount} size="md" />
        <span className="text-ink-subtle text-xs">SKU: {product.sku}</span>
      </div>

      <div className="flex flex-wrap items-baseline gap-3">
        <span className="text-ink text-3xl font-extrabold">{formatPrice(product.price)}</span>
        {product.originalPrice && (
          <span className="text-ink-subtle text-lg line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
        {discount > 0 && <Badge variant="solid">{discount}% OFF</Badge>}
      </div>
      <p className="text-ink-subtle text-xs">Inclusive of all taxes. Free gift wrap available.</p>

      <div
        className={cn(
          "w-fit rounded-full px-3 py-1 text-xs font-semibold",
          product.stockStatus === "in-stock" && "text-green-700 bg-green-50",
          product.stockStatus === "low-stock" && "text-red-700 bg-red-50",
          product.stockStatus === "out-of-stock" && "bg-surface-muted text-ink-subtle",
        )}
      >
        {product.stockStatus === "in-stock" && "In stock, ready to ship"}
        {product.stockStatus === "low-stock" && `Hurry! Only ${product.stock} left in stock`}
        {product.stockStatus === "out-of-stock" && "Out of stock"}
      </div>

      <p className="text-ink-muted leading-relaxed">{product.shortDescription}</p>

      <ul className="text-ink-muted flex flex-col gap-1.5 text-sm">
        {product.highlights.slice(0, 4).map((highlight) => (
          <li key={highlight} className="flex items-start gap-2">
            <span className="bg-primary-600 mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full" />
            {highlight}
          </li>
        ))}
      </ul>

      <div className="bg-surface-muted text-ink-muted flex flex-wrap items-center gap-4 rounded-2xl p-4 text-sm">
        <span className="flex items-center gap-2">
          <Truck className="text-primary-600 h-4 w-4" />
          Delivery in {product.deliveryEstimateDays[0]}-{product.deliveryEstimateDays[1]} days
        </span>
        <span className="flex items-center gap-2">
          <ShieldCheck className="text-primary-600 h-4 w-4" />
          7-day easy returns
        </span>
        {product.giftWrapAvailable && (
          <span className="flex items-center gap-2">
            <Gift className="text-primary-600 h-4 w-4" />
            Free gift wrap
          </span>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <div className="border-border flex items-center rounded-full border">
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            className="text-ink-subtle hover:text-primary-700 flex h-11 w-11 items-center justify-center"
          >
            <Minus className="h-4 w-4" />
          </button>
          <span className="w-8 text-center text-sm font-semibold" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
            aria-label="Increase quantity"
            className="text-ink-subtle hover:text-primary-700 flex h-11 w-11 items-center justify-center"
          >
            <Plus className="h-4 w-4" />
          </button>
        </div>

        <Button
          size="lg"
          disabled={product.stockStatus === "out-of-stock"}
          onClick={handleAddToCart}
          className="flex-1 sm:flex-none"
        >
          <ShoppingCart className="h-4 w-4" />
          {added ? "Added!" : "Add to Cart"}
        </Button>

        <Button size="lg" variant="whatsapp" asChild>
          <a
            href={whatsappLink(
              `Hi! I'm interested in ${product.name} (${formatPrice(product.price)}, SKU ${product.sku}). Is it available?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Inquiry
          </a>
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2 pt-1">
        <Button
          variant="outline"
          size="sm"
          onClick={() => toggleWishlist(product.id)}
          aria-pressed={wishlisted}
        >
          <Heart className={cn("h-4 w-4", wishlisted && "fill-secondary-500 text-secondary-500")} />
          {wishlisted ? "Wishlisted" : "Add to Wishlist"}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => toggleCompare(product.id)}
          aria-pressed={comparing}
        >
          <Scale className={cn("h-4 w-4", comparing && "text-primary-600")} />
          Compare
        </Button>

        <span className="bg-border mx-1 hidden h-6 w-px sm:block" />
        <span className="text-ink-subtle flex items-center gap-1 text-xs">
          <Share2 className="h-3.5 w-3.5" /> Share:
        </span>
        <button
          type="button"
          onClick={() => handleShare("whatsapp")}
          className="text-ink-muted hover:text-primary-700 text-xs font-semibold"
        >
          WhatsApp
        </button>
        <button
          type="button"
          onClick={() => handleShare("twitter")}
          className="text-ink-muted hover:text-primary-700 text-xs font-semibold"
        >
          X
        </button>
        <button
          type="button"
          onClick={() => handleShare("facebook")}
          className="text-ink-muted hover:text-primary-700 text-xs font-semibold"
        >
          Facebook
        </button>
        <button
          type="button"
          onClick={() => handleShare("copy")}
          className="text-ink-muted hover:text-primary-700 text-xs font-semibold"
        >
          Copy link
        </button>
      </div>
    </div>
  );
}
