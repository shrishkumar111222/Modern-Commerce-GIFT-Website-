import { Breadcrumbs } from "@/components/shared/breadcrumbs";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <Breadcrumbs items={[{ name: title, href: "#" }]} />
      <h1 className="text-ink text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="text-ink-subtle mt-2 text-sm">Last updated: {updated}</p>

      <div className="mt-8 flex flex-col gap-8">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-ink mb-3 text-lg font-bold">{section.heading}</h2>
            <div className="flex flex-col gap-3">
              {section.body.map((paragraph, i) => (
                <p key={i} className="text-ink-muted leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
