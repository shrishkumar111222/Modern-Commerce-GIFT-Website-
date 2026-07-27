import Link from "next/link";
import { ageGroups } from "@/data/age-groups";
import { SectionHeader } from "@/components/shared/section-header";
import { Illustration } from "@/components/shared/illustration";
import { Reveal } from "@/components/shared/reveal";

export function ShopByAge() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <SectionHeader
        eyebrow="Age appropriate"
        title="Shop by Age"
        subtitle="Find toys perfectly matched to every stage of growing up."
      />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {ageGroups.map((age, i) => (
          <Reveal key={age.id} delay={i * 0.05}>
            <Link
              href={`/search?age=${age.id}`}
              className="group border-border hover:shadow-card block overflow-hidden rounded-2xl border bg-white transition-all duration-300 hover:-translate-y-1"
            >
              <Illustration
                theme={age.theme}
                className="aspect-[4/3] w-full transition-transform duration-500 group-hover:scale-105"
                iconClassName="h-12 w-12"
              />
              <div className="p-4">
                <p className="text-ink text-sm font-bold">{age.label}</p>
                <p className="text-primary-600 text-xs font-semibold">{age.range}</p>
                <p className="text-ink-subtle mt-1 text-xs">{age.description}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
