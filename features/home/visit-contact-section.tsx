import Link from "next/link";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { MapEmbed } from "@/components/shared/map-embed";
import { Button } from "@/components/ui/button";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";

export function VisitContactSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14">
      <SectionHeader
        eyebrow="Come say hi"
        title="Visit Our Store"
        subtitle="Prefer to shop in person or need a same-day gift? We're here."
      />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <MapEmbed className="h-80 lg:h-full" />
        <div className="border-border bg-surface-muted flex flex-col justify-center gap-5 rounded-2xl border p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <MapPin className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
            <p className="text-ink-muted text-sm">
              {siteConfig.address.street}, {siteConfig.address.locality}, {siteConfig.address.city},{" "}
              {siteConfig.address.state} {siteConfig.address.zip}
            </p>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="text-primary-600 mt-0.5 h-5 w-5 shrink-0" />
            <div className="text-ink-muted text-sm">
              {siteConfig.hours.map((h) => (
                <p key={h.day}>
                  {h.day}: {h.time}
                </p>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="text-primary-600 h-5 w-5 shrink-0" />
            <a href={telLink()} className="text-ink hover:text-primary-700 text-sm font-medium">
              {siteConfig.phone}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Mail className="text-primary-600 h-5 w-5 shrink-0" />
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-ink hover:text-primary-700 text-sm font-medium"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="mt-2 flex flex-wrap gap-3">
            <Button variant="whatsapp" asChild>
              <a
                href={whatsappLink(`Hi ${siteConfig.name}! I'd like to know more.`)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/contact">Get Directions &amp; Contact</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
