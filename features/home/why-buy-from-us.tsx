import { Truck, ShieldCheck, Lock, Gift, Heart, RotateCcw } from "lucide-react";
import { SectionHeader } from "@/components/shared/section-header";
import { Reveal } from "@/components/shared/reveal";

const reasons = [
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Dispatched within 24 hours, delivered in 2-5 days pan-India.",
  },
  {
    icon: ShieldCheck,
    title: "Original Products",
    description: "100% authentic, sourced directly from authorized brands.",
  },
  {
    icon: Lock,
    title: "Secure Payment",
    description: "Encrypted checkout with UPI, cards and Cash on Delivery.",
  },
  {
    icon: Gift,
    title: "Gift Wrapping",
    description: "Complimentary premium wrapping with a personalized note.",
  },
  {
    icon: Heart,
    title: "Trusted Store",
    description: "25,000+ happy families and a 4.8-star average rating.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "7-day hassle-free returns with free pickup.",
  },
];

export function WhyBuyFromUs() {
  return (
    <section className="bg-primary-900 py-14 text-white">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader
          eyebrow="Why shop with us"
          title="Built Around Your Trust"
          align="center"
          className="[&_h2]:text-white [&_p]:text-white/70"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, i) => (
            <Reveal key={reason.title} delay={i * 0.06}>
              <div className="flex h-full flex-col gap-3 rounded-2xl bg-white/5 p-6">
                <span className="bg-secondary-500/20 text-secondary-400 flex h-11 w-11 items-center justify-center rounded-xl">
                  <reason.icon className="h-5 w-5" />
                </span>
                <h3 className="text-base font-bold">{reason.title}</h3>
                <p className="text-sm text-white/70">{reason.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
