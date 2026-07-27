import { Zap } from "lucide-react";
import { getDealsOfTheDay } from "@/data/products";
import { SectionHeader } from "@/components/shared/section-header";
import { ProductCard } from "@/components/shared/product-card";
import { Reveal } from "@/components/shared/reveal";
import { CountdownTimer } from "@/features/home/countdown-timer";

export function DealsSection() {
  const deals = getDealsOfTheDay();
  if (deals.length === 0) return null;

  return (
    <section className="bg-gradient-to-b from-red-50/60 to-white py-14">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Limited time"
          title="Today's Deals"
          subtitle="Grab these prices before the clock runs out."
          href="/deals"
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {deals.map((product, i) => (
            <Reveal key={product.id} delay={i * 0.06} className="relative">
              <div className="shadow-soft absolute top-3 right-3 z-10 flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1">
                <Zap className="text-red-700 h-3 w-3" />
                {product.dealEndsAt && <CountdownTimer endsAt={product.dealEndsAt} />}
              </div>
              <ProductCard product={product} seed={i} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
