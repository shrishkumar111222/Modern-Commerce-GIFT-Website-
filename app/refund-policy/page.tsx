import type { Metadata } from "next";
import { LegalPage } from "@/components/shared/legal-page";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund Policy",
  description: `${siteConfig.name}'s return, exchange and refund policy for online and in-store purchases.`,
  alternates: { canonical: "/refund-policy" },
};

export default function RefundPolicyPage() {
  return (
    <LegalPage
      title="Refund Policy"
      updated="July 2026"
      sections={[
        {
          heading: "7-Day Return Window",
          body: [
            "We accept returns within 7 days of delivery for unused products in their original packaging, with all tags and accessories intact. To start a return, message us your order number on WhatsApp or raise a request from your account's Orders page.",
          ],
        },
        {
          heading: "Non-Returnable Items",
          body: [
            "Personalized or engraved products, opened board games/puzzles missing pieces, and hygiene-sensitive baby items cannot be returned unless defective on arrival.",
          ],
        },
        {
          heading: "Refund Timeline",
          body: [
            "Once we receive and inspect the returned item, refunds are processed within 5-7 business days to your original payment method. Cash on Delivery orders are refunded via bank transfer or UPI.",
          ],
        },
        {
          heading: "Damaged or Incorrect Items",
          body: [
            "If your order arrives damaged or incorrect, contact us within 48 hours of delivery with photos of the item and packaging — we'll arrange a free replacement or full refund, no questions asked.",
          ],
        },
        {
          heading: "Pickup for Returns",
          body: [
            "We offer free reverse pickup in most serviceable pincodes. Where pickup isn't available, we'll share self-ship instructions and reimburse reasonable shipping costs.",
          ],
        },
      ]}
    />
  );
}
