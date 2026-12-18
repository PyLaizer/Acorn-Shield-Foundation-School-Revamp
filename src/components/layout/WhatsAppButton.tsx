"use client";

import { MessageCircle } from "lucide-react";
import { motion } from "motion/react";
import { SITE_INFO } from "@/data/site";

export function WhatsAppButton() {
  return (
    <motion.a
      href={SITE_INFO.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Acorn Shield Foundation School on WhatsApp"
      initial={{ opacity: 0, y: 16, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.3, ease: [0.2, 0, 0, 1] }}
      whileHover={{ y: -2, scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="fixed right-5 bottom-5 z-40 inline-flex h-12 w-12 items-center justify-center gap-2 rounded-full bg-forest text-sm font-semibold text-white shadow-md transition-colors duration-150 hover:bg-forest-light hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:h-auto sm:w-auto sm:px-4 sm:py-3"
    >
      <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span className="hidden sm:inline">Chat on WhatsApp</span>
    </motion.a>
  );
}
