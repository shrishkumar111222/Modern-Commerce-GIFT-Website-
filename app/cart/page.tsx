"use client";

import Link from "next/link";
import { Minus, Plus, ShoppingCart, Trash2, MessageCircle, ShieldCheck, Truck } from "lucide-react";
import { useShop } from "@/lib/store/shop-store";
import { getProductById } from "@/data/products";
import { Illustration } from "@/components/shared/illustration";
import { Button } from "@/components/ui/button";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { formatPrice } from "@/lib/utils";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function CartPage() {
  const { cart, setQuantity, removeFromCart, clearCart } = useShop();

  const lines = cart
    .map((line) => {
      const product = getProductById(line.productId);
      return product ? { product, quantity: line.quantity } : null;
    })
    .filter(
      (l): l is { product: NonNullable<ReturnType<typeof getProductById>>; quantity: number } =>
        Boolean(l),
    );

  const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  const whatsappMessage = [
    `Hi ${siteConfig.name}! I'd like to place an order:`,
    ...lines.map(
      (l) => `• ${l.product.name} x${l.quantity} — ${formatPrice(l.product.price * l.quantity)}`,
    ),
    `Total: ${formatPrice(subtotal)}`,
  ].join("\n");

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Cart", href: "/cart" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Shopping Cart {itemCount > 0 && <span className="text-ink-subtle">({itemCount})</span>}
      </h1>

      {lines.length === 0 ? (
        <div className="border-border flex flex-col items-center gap-4 rounded-2xl border border-dashed py-16 text-center">
          <ShoppingCart className="text-ink-subtle h-10 w-10" />
          <div>
            <p className="text-ink font-semibold">Your cart is empty</p>
            <p className="text-ink-subtle mt-1 text-sm">
              Add products to your cart to see them here.
            </p>
          </div>
          <Button asChild>
            <Link href="/">Continue Shopping</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
          <div className="flex flex-col gap-4">
            {lines.map(({ product, quantity }, i) => (
              <div
                key={product.id}
                className="border-border flex flex-col gap-4 rounded-2xl border bg-white p-4 sm:flex-row sm:items-center"
              >
                <Link
                  href={`/product/${product.slug}`}
                  className="h-20 w-20 shrink-0 overflow-hidden rounded-xl"
                >
                  <Illustration
                    theme={product.theme}
                    seed={i}
                    className="h-full w-full"
                    iconClassName="h-8 w-8"
                  />
                </Link>
                <div className="flex-1">
                  <Link
                    href={`/product/${product.slug}`}
                    className="text-ink hover:text-primary-700 font-semibold"
                  >
                    {product.name}
                  </Link>
                  <p className="text-ink-subtle mt-1 text-sm">{formatPrice(product.price)} each</p>
                </div>
                <div className="border-border flex items-center rounded-full border">
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity - 1)}
                    aria-label={`Decrease quantity of ${product.name}`}
                    className="text-ink-subtle hover:text-primary-700 flex h-9 w-9 items-center justify-center"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="w-7 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(product.id, quantity + 1)}
                    aria-label={`Increase quantity of ${product.name}`}
                    className="text-ink-subtle hover:text-primary-700 flex h-9 w-9 items-center justify-center"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-ink w-24 text-right font-bold">
                  {formatPrice(product.price * quantity)}
                </p>
                <button
                  type="button"
                  onClick={() => removeFromCart(product.id)}
                  aria-label={`Remove ${product.name} from cart`}
                  className="text-ink-subtle hover:text-red-700"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
            <button
              type="button"
              onClick={clearCart}
              className="text-ink-subtle hover:text-red-700 self-start text-sm font-semibold"
            >
              Clear cart
            </button>
          </div>

          <div className="border-border bg-surface-muted h-fit rounded-2xl border p-6">
            <h2 className="text-ink mb-4 text-lg font-bold">Order Summary</h2>
            <div className="text-ink-muted flex justify-between text-sm">
              <span>Subtotal ({itemCount} items)</span>
              <span className="text-ink font-semibold">{formatPrice(subtotal)}</span>
            </div>
            <div className="text-ink-muted mt-2 flex justify-between text-sm">
              <span>Delivery</span>
              <span className="text-green-700 font-semibold">
                {subtotal >= 999 ? "Free" : "Calculated at checkout"}
              </span>
            </div>
            <div className="border-border text-ink mt-4 flex justify-between border-t pt-4 text-base font-bold">
              <span>Total</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            <div className="mt-6 flex flex-col gap-2">
              <Button variant="whatsapp" size="lg" asChild>
                <a href={whatsappLink(whatsappMessage)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" /> Order via WhatsApp
                </a>
              </Button>
              <p className="text-ink-subtle text-center text-xs">
                We confirm every order over WhatsApp or phone before dispatch — pay online or via
                Cash on Delivery.
              </p>
            </div>

            <div className="border-border text-ink-muted mt-5 flex flex-col gap-2 border-t pt-5 text-xs">
              <span className="flex items-center gap-2">
                <Truck className="text-primary-600 h-4 w-4" /> 2-5 day delivery across India
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck className="text-primary-600 h-4 w-4" /> 7-day easy returns
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
