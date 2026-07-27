"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { categories } from "@/data/categories";
import { ageGroups } from "@/data/age-groups";
import { occasions } from "@/data/occasions";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { cn } from "@/lib/utils";

export function MegaMenu() {
  const [open, setOpen] = React.useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  function scheduleClose() {
    closeTimer.current = setTimeout(() => setOpen(false), 150);
  }
  function cancelClose() {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  }

  return (
    <div
      className="relative"
      onMouseEnter={() => {
        cancelClose();
        setOpen(true);
      }}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="text-ink hover:text-primary-700 flex min-h-11 items-center gap-1 px-3 text-sm font-semibold transition-colors"
      >
        Categories
        <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="border-border shadow-lifted absolute top-full left-1/2 z-40 mt-2 w-[min(90vw,880px)] -translate-x-1/2 rounded-2xl border bg-white p-6"
          >
            <div className="grid grid-cols-3 gap-8">
              <div className="col-span-2">
                <p className="text-ink-subtle mb-3 text-xs font-semibold uppercase">
                  Shop by Category
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((category) => {
                    return (
                      <Link
                        key={category.id}
                        href={`/category/${category.slug}`}
                        onClick={() => setOpen(false)}
                        className="hover:bg-surface-muted flex items-center gap-3 rounded-xl p-2.5 transition-colors"
                      >
                        <span className="bg-primary-50 text-primary-700 flex h-10 w-10 items-center justify-center rounded-full">
                          <DynamicIcon name={category.icon} className="h-5 w-5" />
                        </span>
                        <span>
                          <span className="text-ink block text-sm font-semibold">
                            {category.name}
                          </span>
                          <span className="text-ink-subtle block text-xs">
                            {category.productCount} products
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="space-y-6">
                <div>
                  <p className="text-ink-subtle mb-3 text-xs font-semibold uppercase">
                    Shop by Age
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {ageGroups.map((age) => (
                      <Link
                        key={age.id}
                        href={`/search?age=${age.id}`}
                        onClick={() => setOpen(false)}
                        className="border-border text-ink hover:border-primary-600 hover:text-primary-700 rounded-full border px-3 py-1.5 text-xs font-medium"
                      >
                        {age.range}
                      </Link>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="text-ink-subtle mb-3 text-xs font-semibold uppercase">
                    Shop by Occasion
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {occasions.slice(0, 5).map((occasion) => (
                      <Link
                        key={occasion.id}
                        href={`/search?occasion=${occasion.id}`}
                        onClick={() => setOpen(false)}
                        className="text-ink-muted hover:text-primary-700 text-sm"
                      >
                        {occasion.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
