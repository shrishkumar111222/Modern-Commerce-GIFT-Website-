import Link from "next/link";
import { occasions } from "@/data/occasions";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";
import { getThemeVisual } from "@/lib/illustration-theme";
import { PartyPopper } from "lucide-react";

export function ShopByOccasion() {
  return (
    <section className="bg-surface-muted py-14">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Celebrate"
          title="Shop by Occasion"
          subtitle="From baby showers to corporate milestones, we've got the gift."
        />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {occasions.map((occasion, i) => {
            const visual = getThemeVisual(occasion.theme);
            return (
              <Reveal key={occasion.id} delay={i * 0.04}>
                <Link
                  href={`/search?occasion=${occasion.id}`}
                  className="group border-border hover:shadow-card flex items-center gap-4 rounded-2xl border bg-white p-4 transition-all duration-300 hover:-translate-y-1"
                >
                  <span
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{ background: `linear-gradient(135deg, ${visual.from}, ${visual.to})` }}
                  >
                    <PartyPopper className="h-5 w-5" style={{ color: visual.tint }} />
                  </span>
                  <span>
                    <span className="text-ink block text-sm font-bold">{occasion.label}</span>
                    <span className="text-ink-subtle block text-xs">{occasion.description}</span>
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
