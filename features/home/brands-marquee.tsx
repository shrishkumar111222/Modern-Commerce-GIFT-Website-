import Link from "next/link";
import { brands } from "@/data/brands";
import { SectionHeader } from "@/components/shared/section-header";

export function BrandsMarquee() {
  const loop = [...brands, ...brands];

  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <SectionHeader eyebrow="Trusted names" title="Featured Brands" href="/brands" />
      <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex w-max gap-4 group-hover:[animation-play-state:paused]">
          {loop.map((brand, i) => (
            <Link
              key={`${brand.id}-${i}`}
              href={`/search?brand=${brand.slug}`}
              className="border-border hover:border-primary-200 flex w-48 shrink-0 items-center gap-3 rounded-2xl border bg-white p-4 transition-colors"
            >
              <span
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white"
                style={{ backgroundColor: brand.color }}
              >
                {brand.monogram}
              </span>
              <span className="text-ink text-sm font-bold">{brand.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
