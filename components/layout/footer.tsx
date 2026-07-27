import Link from "next/link";
import { Gift, MapPin, Phone, Mail, Clock } from "lucide-react";
import { siteConfig, telLink } from "@/lib/site-config";
import { categories } from "@/data/categories";
import { NewsletterForm } from "@/features/newsletter/newsletter-form";
import { PaymentIcons } from "@/components/shared/payment-icons";
import { InstagramIcon, FacebookIcon, YoutubeIcon } from "@/components/shared/social-icons";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Today's Deals", href: "/deals" },
  { label: "Brands", href: "/brands" },
  { label: "Store Locator", href: "/store-locator" },
  { label: "Corporate Gifting", href: "/contact?type=corporate" },
];

const supportLinks = [
  { label: "FAQs", href: "/faqs" },
  { label: "Shipping Policy", href: "/shipping-policy" },
  { label: "Refund Policy", href: "/refund-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

export function Footer() {
  return (
    <footer className="bg-primary-900 text-white/90">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-white">
              <span className="bg-secondary-700 flex h-10 w-10 items-center justify-center rounded-xl">
                <Gift className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold">{siteConfig.name}</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/70">
              {siteConfig.description}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="text-secondary-400 mt-0.5 h-4 w-4 shrink-0" />
                {siteConfig.address.street}, {siteConfig.address.locality},{" "}
                {siteConfig.address.city}, {siteConfig.address.state} {siteConfig.address.zip}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="text-secondary-400 h-4 w-4 shrink-0" />
                <a href={telLink()} className="hover:text-white">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="text-secondary-400 h-4 w-4 shrink-0" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="text-secondary-400 mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {siteConfig.hours.map((h) => (
                    <span key={h.day} className="block">
                      {h.day}: {h.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {categories.slice(0, 6).map((category) => (
                <li key={category.id}>
                  <Link href={`/category/${category.slug}`} className="hover:text-white">
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-bold tracking-wide text-white uppercase">Support</h3>
            <ul className="space-y-2.5 text-sm text-white/70">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl bg-white/5 p-6 sm:flex sm:items-center sm:justify-between sm:gap-6">
          <div className="mb-4 sm:mb-0">
            <h3 className="text-base font-bold text-white">Get 10% off your first order</h3>
            <p className="text-sm text-white/70">
              Subscribe for new arrivals, deals and gifting ideas.
            </p>
          </div>
          <NewsletterForm className="sm:w-96" />
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.social.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Subscribe on YouTube"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"
            >
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
          <PaymentIcons />
        </div>

        <p className="mt-8 text-center text-xs text-white/70 sm:text-left">
          &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
