import type { Metadata } from "next";
import { MapPin, Phone, Mail, Clock, MessageCircle, Building2 } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { MapEmbed } from "@/components/shared/map-embed";
import { ContactForm } from "@/features/contact/contact-form";
import { Illustration } from "@/components/shared/illustration";
import { Button } from "@/components/ui/button";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";
import type { IllustrationTheme } from "@/types";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} — visit our store, call, email or WhatsApp us. We're here to help with orders, bulk gifting and product questions.`,
  alternates: { canonical: "/contact" },
};

interface ContactPageProps {
  searchParams: Promise<{ type?: string }>;
}

const storePhotoThemes: IllustrationTheme[] = ["hamper", "soft-toy", "educational", "festival"];

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type } = await searchParams;
  const defaultReason = type === "corporate" ? "bulk" : "general";

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />

      <div className="mb-10 max-w-2xl">
        <h1 className="text-ink text-3xl font-extrabold tracking-tight sm:text-4xl">
          Get in Touch
        </h1>
        <p className="text-ink-muted mt-3">
          Questions about an order, a product, or planning a bulk gifting drop for your team? We
          usually reply within a few hours during business time — or message us on WhatsApp for an
          instant response.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_420px]">
        <div className="order-2 lg:order-1">
          <div className="border-border rounded-2xl border bg-white p-6 sm:p-8">
            <h2 className="text-ink mb-5 text-lg font-bold">Send us a message</h2>
            <ContactForm defaultReason={defaultReason} />
          </div>

          <div className="mt-10">
            <h2 className="text-ink mb-4 text-lg font-bold">Store Photos</h2>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {storePhotoThemes.map((theme, i) => (
                <Illustration
                  key={theme}
                  theme={theme}
                  seed={i}
                  className="aspect-square rounded-2xl"
                  iconClassName="h-10 w-10"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="order-1 flex flex-col gap-6 lg:order-2">
          <div className="border-border bg-surface-muted rounded-2xl border p-6">
            <h2 className="text-ink-subtle mb-4 text-sm font-bold tracking-wide uppercase">
              Contact Details
            </h2>
            <ul className="flex flex-col gap-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
                <span className="text-ink-muted">
                  {siteConfig.address.street}, {siteConfig.address.locality},{" "}
                  {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-600 h-5 w-5 shrink-0" />
                <a href={telLink()} className="text-ink hover:text-primary-700 font-medium">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-600 h-5 w-5 shrink-0" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-ink hover:text-primary-700 font-medium"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
                <span className="text-ink-muted">
                  {siteConfig.hours.map((h) => (
                    <span key={h.day} className="block">
                      {h.day}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Building2 className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
                <span className="text-ink-muted">
                  Corporate &amp; bulk gifting: dedicated account support available.
                </span>
              </li>
            </ul>

            <div className="mt-6 flex flex-col gap-2">
              <Button variant="whatsapp" asChild>
                <a
                  href={whatsappLink(`Hi ${siteConfig.name}! I'd like to get in touch.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
                </a>
              </Button>
              <Button variant="outline" asChild>
                <a href={telLink()}>
                  <Phone className="h-4 w-4" /> Call the Store
                </a>
              </Button>
            </div>
          </div>

          <MapEmbed className="h-72" />
        </div>
      </div>
    </div>
  );
}
