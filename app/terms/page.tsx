import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and conditions for using ${siteConfig.name}'s website and purchasing our products.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="July 2026"
      sections={[
        {
          heading: "Acceptance of Terms",
          body: [
            `By accessing or using ${siteConfig.url}, you agree to be bound by these Terms & Conditions and our Privacy Policy. If you do not agree, please do not use our website or services.`,
          ],
        },
        {
          heading: "Orders & Pricing",
          body: [
            "All prices are listed in Indian Rupees (INR) and inclusive of applicable taxes unless stated otherwise. We reserve the right to correct pricing errors and to cancel orders placed at an incorrect price, with a full refund issued.",
            "An order is confirmed only once payment is received (or Cash on Delivery is confirmed) and you receive an order confirmation via email, SMS or WhatsApp.",
          ],
        },
        {
          heading: "Product Information",
          body: [
            "We make every effort to display accurate product descriptions, images and specifications. Minor variations in color or packaging may occur due to manufacturer updates and are not grounds for return unless materially different from the listing.",
          ],
        },
        {
          heading: "Intellectual Property",
          body: [
            `All content on this site — including text, graphics, logos and product photography — is the property of ${siteConfig.legalName} or its licensors and may not be reproduced without written permission.`,
          ],
        },
        {
          heading: "Limitation of Liability",
          body: [
            `${siteConfig.legalName} is not liable for indirect, incidental or consequential damages arising from the use of our products or website, beyond the value of the order placed.`,
          ],
        },
        {
          heading: "Governing Law",
          body: [
            `These terms are governed by the laws of India, with disputes subject to the exclusive jurisdiction of the courts in ${siteConfig.address.city}, ${siteConfig.address.state}.`,
          ],
        },
      ]}
    />
  );
}
