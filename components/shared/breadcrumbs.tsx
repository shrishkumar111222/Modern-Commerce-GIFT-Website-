import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { JsonLd } from "@/components/shared/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function Breadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  const full = [{ name: "Home", href: "/" }, ...items];

  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm">
      <JsonLd data={breadcrumbSchema(full.map((i) => ({ name: i.name, url: i.href })))} />
      <ol className="text-ink-subtle flex flex-wrap items-center gap-1.5">
        {full.map((item, i) => {
          const isLast = i === full.length - 1;
          return (
            <li key={item.href} className="flex items-center gap-1.5">
              {i === 0 ? (
                <Link
                  href={item.href}
                  className="hover:text-primary-700 flex items-center gap-1"
                  aria-label="Home"
                >
                  <Home className="h-3.5 w-3.5" />
                </Link>
              ) : isLast ? (
                <span className="text-ink font-medium" aria-current="page">
                  {item.name}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-primary-700">
                  {item.name}
                </Link>
              )}
              {!isLast && <ChevronRight className="h-3.5 w-3.5" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
