"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, Phone, MessageCircle, Heart, Scale, User } from "lucide-react";
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { SearchBar } from "@/features/search/search-bar";
import { Logo } from "@/components/shared/logo";
import { categories } from "@/data/categories";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

const navLinks = [
  { label: "Today's Deals", href: "/deals" },
  { label: "Brands", href: "/brands" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function MobileDrawer() {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="text-ink hover:bg-surface-muted flex h-11 w-11 items-center justify-center rounded-full lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        title="Site menu"
        className="p-0"
        onOpenAutoFocus={(e) => e.preventDefault()}
      >
        <div className="border-border flex items-center justify-between border-b p-4">
          <Logo />
        </div>
        <div className="p-4">
          <SearchBar onNavigate={() => setOpen(false)} />
        </div>
        <nav className="flex-1 overflow-y-auto px-4 pb-4" aria-label="Mobile navigation">
          <Accordion type="single" collapsible>
            <AccordionItem value="categories">
              <AccordionTrigger>Shop by Category</AccordionTrigger>
              <AccordionContent>
                <ul className="flex flex-col gap-1">
                  {categories.map((category) => (
                    <li key={category.id}>
                      <Link
                        href={`/category/${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="text-ink hover:bg-surface-muted flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium"
                      >
                        <DynamicIcon name={category.icon} className="text-primary-600 h-4 w-4" />
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <ul className="border-border mt-2 flex flex-col gap-1 border-t pt-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-ink hover:bg-surface-muted flex min-h-11 items-center rounded-lg px-2 text-sm font-medium"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="border-border mt-2 flex flex-col gap-1 border-t pt-2">
            <li>
              <Link
                href="/wishlist"
                onClick={() => setOpen(false)}
                className="text-ink hover:bg-surface-muted flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium"
              >
                <Heart className="h-4 w-4" /> Wishlist
              </Link>
            </li>
            <li>
              <Link
                href="/compare"
                onClick={() => setOpen(false)}
                className="text-ink hover:bg-surface-muted flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium"
              >
                <Scale className="h-4 w-4" /> Compare
              </Link>
            </li>
            <li>
              <Link
                href="/account"
                onClick={() => setOpen(false)}
                className="text-ink hover:bg-surface-muted flex min-h-11 items-center gap-3 rounded-lg px-2 text-sm font-medium"
              >
                <User className="h-4 w-4" /> My Account
              </Link>
            </li>
          </ul>
        </nav>
        <div className="border-border grid grid-cols-2 gap-2 border-t p-4">
          <Button variant="outline" asChild>
            <a href={telLink()}>
              <Phone className="h-4 w-4" /> Call
            </a>
          </Button>
          <Button variant="whatsapp" asChild>
            <a
              href={whatsappLink(`Hi ${siteConfig.name}! I have a question.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" /> WhatsApp
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
