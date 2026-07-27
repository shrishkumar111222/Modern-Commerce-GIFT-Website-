"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, ShieldCheck, Truck, Star, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Illustration } from "@/components/shared/illustration";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="from-primary-50 relative overflow-hidden bg-gradient-to-b via-white to-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-14 lg:grid-cols-2 lg:py-20">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="bg-primary-100 text-primary-700 mb-5 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold">
            <Sparkles className="h-3.5 w-3.5" />
            Trusted by 25,000+ happy families
          </span>
          <h1 className="text-ink text-4xl leading-[1.1] font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
            Your One Stop Shop for <span className="text-primary-600">Gifts</span> &amp;{" "}
            <span className="text-secondary-500">Toys</span>
          </h1>
          <p className="text-ink-muted mt-6 max-w-lg text-lg leading-relaxed">
            Discover premium gifts, educational toys, baby essentials, collectibles and celebration
            products designed to create unforgettable moments.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" variant="primary" asChild>
              <Link href="/category/birthday-gifts">
                Shop Now
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="whatsapp" asChild>
              <a
                href={whatsappLink(
                  `Hi ${siteConfig.name}! I'd like help finding the perfect gift.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp Order
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/#categories">Explore Categories</Link>
            </Button>
          </div>

          <div className="border-border mt-10 flex flex-wrap gap-6 border-t pt-6">
            <div className="flex items-center gap-2">
              <Truck className="text-primary-600 h-5 w-5" />
              <span className="text-ink-muted text-sm font-medium">2-5 Day Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary-600 h-5 w-5" />
              <span className="text-ink-muted text-sm font-medium">100% Original Products</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="fill-secondary-500 text-secondary-500 h-5 w-5" />
              <span className="text-ink-muted text-sm font-medium">4.8/5 from 3,200+ reviews</span>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <div className="shadow-lifted relative h-full w-full overflow-hidden rounded-[2.5rem]">
            <Illustration theme="hamper" className="h-full w-full" iconClassName="h-32 w-32" />
          </div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="border-border shadow-lifted absolute -top-6 -left-6 flex items-center gap-3 rounded-2xl border bg-white p-3 sm:-left-10"
          >
            <Illustration
              theme="soft-toy"
              className="h-14 w-14 rounded-xl"
              iconClassName="h-7 w-7"
            />
            <div>
              <p className="text-ink text-xs font-semibold">CuddleBear Teddy</p>
              <p className="text-secondary-600 text-xs">₹1,499</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="border-border shadow-lifted absolute -right-4 -bottom-6 flex items-center gap-3 rounded-2xl border bg-white p-3 sm:-right-10"
          >
            <Illustration
              theme="remote-car"
              className="h-14 w-14 rounded-xl"
              iconClassName="h-7 w-7"
            />
            <div>
              <p className="text-ink text-xs font-semibold">Drift King RC</p>
              <p className="text-secondary-600 text-xs">₹2,499</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="border-border shadow-lifted absolute top-1/3 -right-6 hidden items-center gap-2 rounded-full border bg-white px-3 py-2 sm:flex"
          >
            <ShieldCheck className="text-green-700 h-4 w-4" />
            <span className="text-ink text-xs font-semibold">Safety Certified</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
