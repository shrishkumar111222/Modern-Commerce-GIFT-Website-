import type { Metadata } from "next";
import Link from "next/link";
import { Heart, ShieldCheck, Truck, Users, MessageCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { Illustration } from "@/components/shared/illustration";
import { Button } from "@/components/ui/button";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name}'s story, mission and commitment to bringing safe, joyful gifts and toys to families since ${siteConfig.founded}.`,
  alternates: { canonical: "/about" },
};

const stats = [
  { label: "Years in business", value: `${new Date().getFullYear() - siteConfig.founded}+` },
  { label: "Happy families", value: "25,000+" },
  { label: "Products curated", value: "500+" },
  { label: "Average rating", value: "4.8/5" },
];

const values = [
  {
    icon: ShieldCheck,
    title: "Safety First",
    description:
      "Every product is checked for certification and age-appropriateness before it reaches our shelves.",
  },
  {
    icon: Heart,
    title: "Curated with Care",
    description: "We personally test and select products — no filler, no first-copy items.",
  },
  {
    icon: Truck,
    title: "Dependable Delivery",
    description:
      "Fast, trackable shipping and gift wrapping so every order arrives ready to celebrate.",
  },
  {
    icon: Users,
    title: "Real Human Support",
    description: "Reach a real person on WhatsApp or phone — not a chatbot maze.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <div className="mx-auto max-w-7xl px-6 py-8">
        <Breadcrumbs items={[{ name: "About", href: "/about" }]} />
      </div>

      <section className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-6 pb-14 lg:grid-cols-2">
        <div>
          <span className="bg-primary-100 text-primary-700 mb-4 inline-block rounded-full px-3 py-1.5 text-xs font-bold">
            Our Story
          </span>
          <h1 className="text-ink text-3xl font-extrabold tracking-tight sm:text-4xl">
            Gifting, Made Personal Since {siteConfig.founded}
          </h1>
          <p className="text-ink-muted mt-4 leading-relaxed">
            {`${siteConfig.name} started as a single neighborhood toy counter with one belief: every gift should feel considered, not generic. Over the years we've grown into a curated online and in-store destination for toys, baby essentials, hampers and celebration gifts — but we've kept the part that matters: real people helping you find the right gift, every time.`}
          </p>
          <p className="text-ink-muted mt-4 leading-relaxed">
            Today, thousands of families trust us for birthdays, baby showers, festivals and
            everything in between — backed by safety-certified products, fast delivery and support
            that&apos;s just a WhatsApp message away.
          </p>
          <Button variant="whatsapp" className="mt-6" asChild>
            <a
              href={whatsappLink(`Hi ${siteConfig.name}! I'd love to know more about your store.`)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="h-4 w-4" /> Chat with our team
            </a>
          </Button>
        </div>
        <Illustration
          theme="hamper"
          className="aspect-square w-full rounded-3xl"
          iconClassName="h-28 w-28"
        />
      </section>

      <section className="bg-primary-900 py-12 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl font-extrabold">{stat.value}</p>
              <p className="mt-1 text-sm text-white/70">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-14">
        <h2 className="text-ink mb-8 text-2xl font-extrabold tracking-tight text-balance sm:text-3xl">
          What We Stand For
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((value) => (
            <div key={value.title} className="border-border rounded-2xl border bg-white p-6">
              <span className="bg-primary-50 text-primary-700 flex h-11 w-11 items-center justify-center rounded-xl">
                <value.icon className="h-5 w-5" />
              </span>
              <h3 className="text-ink mt-4 text-base font-bold">{value.title}</h3>
              <p className="text-ink-muted mt-2 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 pb-16 text-center">
        <h2 className="text-ink text-2xl font-extrabold tracking-tight">
          Have a question before you order?
        </h2>
        <p className="text-ink-muted mt-2">
          Our team responds fast — whether it&apos;s a gifting idea or a bulk order.
        </p>
        <Button className="mt-6" asChild>
          <Link href="/contact">Contact Us</Link>
        </Button>
      </section>
    </div>
  );
}
