import type { Metadata } from "next";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";
import { Breadcrumbs } from "@/components/shared/breadcrumbs";
import { MapEmbed } from "@/components/shared/map-embed";
import { Button } from "@/components/ui/button";
import { siteConfig, telLink } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Store Locator",
  description: `Visit the ${siteConfig.name} flagship store in ${siteConfig.address.city} — get directions, hours and contact details.`,
  alternates: { canonical: "/store-locator" },
};

export default function StoreLocatorPage() {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${siteConfig.address.street}, ${siteConfig.address.locality}, ${siteConfig.address.city}`,
  )}`;

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <Breadcrumbs items={[{ name: "Store Locator", href: "/store-locator" }]} />
      <h1 className="text-ink mb-8 text-2xl font-extrabold tracking-tight sm:text-3xl">
        Store Locator
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">
        <MapEmbed className="h-96 lg:h-full" />
        <div className="border-border rounded-2xl border bg-white p-6">
          <span className="bg-primary-50 text-primary-700 mb-3 inline-block rounded-full px-3 py-1 text-xs font-bold">
            Flagship Store
          </span>
          <h2 className="text-ink text-lg font-bold">{siteConfig.name}</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary-600 mt-0.5 h-4 w-4 shrink-0" />
              <span className="text-ink-muted">
                {siteConfig.address.street}, {siteConfig.address.locality},{" "}
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
              </span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary-600 h-4 w-4 shrink-0" />
              <a href={telLink()} className="text-ink hover:text-primary-700 font-medium">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="text-primary-600 mt-0.5 h-4 w-4 shrink-0" />
              <span className="text-ink-muted">
                {siteConfig.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
          <Button className="mt-6 w-full" asChild>
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">
              <Navigation className="h-4 w-4" /> Get Directions
            </a>
          </Button>
          <p className="text-ink-subtle mt-4 text-xs">
            Shopping online? Every order ships from this same store, checked and packed by our
            in-house team.
          </p>
        </div>
      </div>
    </div>
  );
}
