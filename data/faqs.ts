import type { FAQ } from "@/types";

export const faqs: FAQ[] = [
  {
    id: "faq-delivery-time",
    question: "How long does delivery take?",
    answer:
      "Most orders are dispatched within 24 hours and delivered within 2-5 business days depending on your location. Metro cities typically receive orders in 2-3 days, while other areas may take up to 5 days. You'll receive tracking details by SMS and email as soon as your order ships.",
    category: "shipping",
  },
  {
    id: "faq-cod",
    question: "Do you offer Cash on Delivery?",
    answer:
      "Yes, Cash on Delivery is available on orders under ₹10,000 across most serviceable pincodes. You can also pay online via UPI, cards, net banking or wallets for a small additional discount at checkout.",
    category: "payments",
  },
  {
    id: "faq-return-policy",
    question: "What is your return and exchange policy?",
    answer:
      "We offer a 7-day easy return window for unused products in original packaging. Simply raise a request from your Orders page or WhatsApp us your order number, and we'll arrange a free pickup. Refunds are processed within 5-7 business days of receiving the item.",
    category: "returns",
  },
  {
    id: "faq-gift-wrap",
    question: "Can I get my order gift-wrapped?",
    answer:
      "Absolutely — most products are eligible for complimentary gift wrapping. You'll see a 'Add gift wrap' option on the product page and at checkout, along with a free personalized message card.",
    category: "orders",
  },
  {
    id: "faq-bulk-orders",
    question: "Do you handle bulk or corporate gifting orders?",
    answer:
      "Yes, we regularly fulfil bulk orders for schools, corporates and event planners with custom branding, volume pricing and dedicated support. Reach out via our Corporate Gifts Inquiry form or WhatsApp with your requirements for a custom quote.",
    category: "orders",
  },
  {
    id: "faq-authenticity",
    question: "Are your products genuine and safety-certified?",
    answer:
      "Every product we sell is 100% original, sourced directly from authorized brand distributors, and complies with BIS/ASTM safety standards where applicable. We do not sell first-copy or unbranded imitation toys.",
    category: "products",
  },
  {
    id: "faq-cancel-order",
    question: "Can I cancel or modify my order after placing it?",
    answer:
      "Orders can be cancelled or modified free of charge within 2 hours of placing them, as long as they haven't been dispatched. Contact our support team via WhatsApp or phone quoting your order number, and we'll assist immediately.",
    category: "orders",
  },
  {
    id: "faq-track-order",
    question: "How can I track my order?",
    answer:
      "Once shipped, you'll receive a tracking link via SMS and email. You can also track your order anytime from the Orders section of your account, or message us your order number on WhatsApp for a live update.",
    category: "shipping",
  },
];

export function getFaqsByCategory(category: FAQ["category"]): FAQ[] {
  return faqs.filter((f) => f.category === category);
}
