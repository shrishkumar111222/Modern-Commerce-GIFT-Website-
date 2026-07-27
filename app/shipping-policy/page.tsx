import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: `Delivery timelines, shipping charges and order tracking information for ${siteConfig.name}.`,
  alternates: { canonical: "/shipping-policy" },
};

export default function ShippingPolicyPage() {
  return (
    <LegalPage
      title="Shipping Policy"
      updated="July 2026"
      sections={[
        {
          heading: "Delivery Timelines",
          body: [
            "Most orders are dispatched within 24 hours of confirmation and delivered within 2-5 business days depending on your location. Metro cities typically see 2-3 day delivery; remote areas may take up to 7 days.",
          ],
        },
        {
          heading: "Shipping Charges",
          body: [
            "We offer free delivery on all prepaid orders above ₹999. Orders below this amount, and Cash on Delivery orders, carry a flat shipping fee of ₹79, calculated at checkout.",
          ],
        },
        {
          heading: "Order Tracking",
          body: [
            "You'll receive a tracking link via SMS and email as soon as your order ships. You can also message us your order number on WhatsApp for a live status update at any time.",
          ],
        },
        {
          heading: "Serviceable Areas",
          body: [
            "We currently deliver to over 20,000 pincodes across India. Enter your pincode on any product page to confirm serviceability before ordering, or ask us directly via WhatsApp.",
          ],
        },
        {
          heading: "Gift Wrapping & Personalization",
          body: [
            "Orders with gift wrapping or personalization (such as engraving) may require an additional 1-2 business days for preparation before dispatch.",
          ],
        },
      ]}
    />
  );
}
