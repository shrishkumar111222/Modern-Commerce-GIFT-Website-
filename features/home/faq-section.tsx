import { faqs } from "@/data/faqs";
import { SectionHeader } from "@/components/shared/section-header";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { faqSchema } from "@/lib/schema";

export function FaqSection() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-14">
      <JsonLd data={faqSchema(faqs)} />
      <SectionHeader eyebrow="Have questions?" title="Frequently Asked Questions" align="center" />
      <Accordion
        type="single"
        collapsible
        className="border-border rounded-2xl border bg-white px-6"
      >
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id}>
            <AccordionTrigger>{faq.question}</AccordionTrigger>
            <AccordionContent>{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
