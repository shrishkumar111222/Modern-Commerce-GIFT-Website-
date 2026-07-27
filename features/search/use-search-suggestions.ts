"use client";

import { useMemo } from "react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export interface SearchSuggestion {
  id: string;
  label: string;
  type: "product" | "category";
  href: string;
  meta?: string;
}

export const POPULAR_SEARCHES = [
  "Remote control car",
  "Soft toys",
  "Birthday hamper",
  "STEM kit",
  "Baby gift set",
  "Board games",
];

export function useSearchSuggestions(query: string): SearchSuggestion[] {
  return useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const categoryMatches: SearchSuggestion[] = categories
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((c) => ({
        id: c.id,
        label: c.name,
        type: "category",
        href: `/category/${c.slug}`,
        meta: `${c.productCount} products`,
      }));

    const productMatches: SearchSuggestion[] = products
      .filter(
        (p) => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q),
      )
      .slice(0, 6)
      .map((p) => ({
        id: p.id,
        label: p.name,
        type: "product",
        href: `/product/${p.slug}`,
        meta: `₹${p.price.toLocaleString("en-IN")}`,
      }));

    return [...categoryMatches, ...productMatches];
  }, [query]);
}
