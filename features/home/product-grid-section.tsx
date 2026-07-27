import type { Product } from "@/types";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCard } from "@/components/shared/product-card";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";

interface ProductGridSectionProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  href?: string;
  products: Product[];
  className?: string;
  columns?: 3 | 4;
}

export function ProductGridSection({
  eyebrow,
  title,
  subtitle,
  href,
  products,
  className,
  columns = 4,
}: ProductGridSectionProps) {
  if (products.length === 0) return null;

  return (
    <section className={cn("mx-auto max-w-7xl px-6 py-14", className)}>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} href={href} />
      <div
        className={cn(
          "grid grid-cols-2 gap-4 sm:grid-cols-3",
          columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {products.map((product, i) => (
          <Reveal key={product.id} delay={i * 0.05}>
            <ProductCard product={product} seed={i} className="h-full" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
