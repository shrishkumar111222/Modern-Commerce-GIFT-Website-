import type { Metadata } from "next";
import { faqs } from "@/data/faqs";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { JsonLd } from "@/components/shared/json-ld";
import { faqSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about orders, shipping, returns, payments and products.",
  alternates: { canonical: "/faqs" },
};

const categoryLabels: Record<string, string> = {
  orders: "Orders",
  shipping: "Shipping & Delivery",
  returns: "Returns & Refunds",
  products: "Products",
  payments: "Payments",
};

export default function FaqsPage() {
  const grouped = Object.entries(
    faqs.reduce<Record<string, typeof faqs>>((acc, faq) => {
      acc[faq.category] = acc[faq.category] ? [...acc[faq.category], faq] : [faq];
      return acc;
    }, {}),
  );

  return (
    <div className="mx-auto max-w-4xl px-6 py-8">
      <JsonLd data={faqSchema(faqs)} />
      <Breadcrumbs items={[{ name: "FAQs", href: "/faqs" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Frequently Asked Questions
      </h1>

      <div className="flex flex-col gap-8">
        {grouped.map(([category, items]) => (
          <div key={category}>
            <h2 className="text-primary-700 mb-3 text-sm font-bold tracking-wide uppercase">
              {categoryLabels[category] ?? category}
            </h2>
            <Accordion
              type="single"
              collapsible
              className="border-border rounded-2xl border bg-white px-6"
            >
              {items.map((faq) => (
                <AccordionItem key={faq.id} value={faq.id}>
                  <AccordionTrigger>{faq.question}</AccordionTrigger>
                  <AccordionContent>{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ))}
      </div>
    </div>
  );
}
