"use client";

import Link from "next/link";
import { Phone, MessageCircle, Heart, Scale, User, ShoppingCart } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { SearchBar } from "@/features/search/search-bar";
import { MegaMenu } from "@/components/layout/mega-menu";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { Button } from "@/components/ui/button";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";
import { useShop } from "@/lib/store/shop-store";
import { cn } from "@/lib/utils";

const secondaryLinks = [
  { label: "Today's Deals", href: "/deals" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function IconLink({
  href,
  label,
  icon: Icon,
  count,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  count?: number;
}) {
  return (
    <Link
      href={href}
      aria-label={count ? `${label} (${count} items)` : label}
      className="text-ink hover:bg-surface-muted relative flex h-11 w-11 items-center justify-center rounded-full transition-colors"
    >
      <Icon className="h-5 w-5" />
      {!!count && (
        <span className="bg-secondary-700 absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold text-white">
          {count > 9 ? "9+" : count}
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const { cartCount, wishlist, compare } = useShop();

  return (
    <header className="border-border sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-sm">
      <div className={cn("bg-primary-900 hidden w-full text-white lg:block")}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs">
          <p>
            Free delivery in 2-5 days &middot; Gift wrapping available &middot; 100% original
            products
          </p>
          <div className="flex items-center gap-4">
            <a href={telLink()} className="hover:text-secondary-300 flex items-center gap-1">
              <Phone className="h-3 w-3" /> {siteConfig.phone}
            </a>
            <Link href="/store-locator" className="hover:text-secondary-300">
              Store Locator
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-6 lg:px-6">
        <MobileDrawer />
        <Logo className="shrink-0" />

        <div className="hidden flex-1 lg:block">
          <SearchBar className="max-w-xl" />
        </div>

        <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-2">
          <div className="hidden items-center gap-1 lg:flex">
            <IconLink href="/wishlist" label="Wishlist" icon={Heart} count={wishlist.length} />
            <IconLink href="/compare" label="Compare" icon={Scale} count={compare.length} />
            <IconLink href="/account" label="My Account" icon={User} />
          </div>
          <IconLink href="/cart" label="Cart" icon={ShoppingCart} count={cartCount} />

          <div className="ml-1 hidden items-center gap-2 lg:flex">
            <Button variant="outline" size="icon" asChild>
              <a href={telLink()} aria-label="Call the store">
                <Phone className="h-4 w-4" />
              </a>
            </Button>
            <Button variant="whatsapp" size="sm" asChild>
              <a
                href={whatsappLink(`Hi ${siteConfig.name}! I have a question.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-border border-t px-4 py-2 lg:hidden">
        <SearchBar />
      </div>

      <nav aria-label="Primary" className="border-border hidden border-t lg:block">
        <div className="mx-auto flex max-w-7xl items-center px-6">
          <MegaMenu />
          {secondaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ink hover:text-primary-700 flex min-h-11 items-center px-3 text-sm font-semibold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
