import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal information.`,
  alternates: { canonical: "/privacy-policy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="July 2026"
      sections={[
        {
          heading: "Information We Collect",
          body: [
            `When you browse ${siteConfig.name} or place an order, we collect information you provide directly — such as your name, email, phone number, delivery address and order details — along with basic technical data like device type and browsing behavior to improve our site.`,
            "We do not collect payment card details directly; these are processed securely by our payment partners and are never stored on our servers.",
          ],
        },
        {
          heading: "How We Use Your Information",
          body: [
            "Your information is used to process and deliver orders, respond to inquiries (including via WhatsApp and phone), send order updates, and — with your consent — share offers and new arrivals through our newsletter.",
            "We may use aggregated, anonymized browsing data to improve site performance and product recommendations.",
          ],
        },
        {
          heading: "Sharing Your Information",
          body: [
            "We share order information only with the delivery partners and payment processors necessary to fulfil your purchase. We do not sell your personal information to third parties.",
          ],
        },
        {
          heading: "Your Choices",
          body: [
            "You can unsubscribe from marketing emails at any time using the link in any newsletter, or by contacting us directly. You may request a copy or deletion of your personal data by emailing us at " +
              siteConfig.email +
              ".",
          ],
        },
        {
          heading: "Contact Us",
          body: [
            `Questions about this policy can be directed to ${siteConfig.email} or ${siteConfig.phone}.`,
          ],
        },
      ]}
    />
  );
}
