"use client";

import * as React from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { siteConfig, telLink, whatsappLink } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = React.useState(false);

  React.useEffect(() => {
    function onScroll() {
      setShowScrollTop(window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="border-border text-ink shadow-lifted hover:bg-surface-muted flex h-11 w-11 items-center justify-center rounded-full border bg-white transition-colors"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <a
        href={telLink()}
        aria-label="Call the store now"
        className={cn(
          "bg-primary-600 shadow-lifted flex h-12 w-12 items-center justify-center rounded-full text-white transition-transform hover:scale-105",
        )}
      >
        <Phone className="h-5 w-5" />
      </a>

      <a
        href={whatsappLink(`Hi ${siteConfig.name}! I have a question.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="bg-green-700 shadow-lifted relative flex h-14 w-14 items-center justify-center rounded-full text-white transition-transform hover:scale-105"
      >
        <span
          className="bg-green-700 absolute inset-0 animate-ping rounded-full opacity-30"
          aria-hidden="true"
        />
        <MessageCircle className="relative h-6 w-6" />
      </a>
    </div>
  );
}
