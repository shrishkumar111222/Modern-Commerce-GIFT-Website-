import Link from "next/link";
import { categories } from "@/data/categories";
import { DynamicIcon } from "@/components/shared/dynamic-icon";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { getThemeVisual } from "@/lib/illustration-theme";

export function CategoryGrid() {
  return (
    <section id="categories" className="mx-auto max-w-7xl scroll-mt-32 px-6 py-14">
      <SectionHeader
        eyebrow="Browse"
        title="Shop by Category"
        subtitle="Everything from cuddly first toys to thrilling RC racers, organized for fast discovery."
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((category, i) => {
          const visual = getThemeVisual(category.theme);
          return (
            <Reveal key={category.id} delay={i * 0.04}>
              <Link
                href={`/category/${category.slug}`}
                className="group border-border hover:border-primary-200 hover:shadow-card flex flex-col items-center gap-3 rounded-2xl border bg-white p-5 text-center transition-all duration-300 hover:-translate-y-1"
              >
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  style={{ background: `linear-gradient(135deg, ${visual.from}, ${visual.to})` }}
                >
                  <DynamicIcon
                    name={category.icon}
                    className="h-7 w-7"
                    style={{ color: visual.tint }}
                    strokeWidth={1.75}
                  />
                </span>
                <span>
                  <span className="text-ink block text-sm font-bold">{category.name}</span>
                  <span className="text-ink-subtle block text-xs">
                    {category.productCount} products
                  </span>
                </span>
              </Link>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
