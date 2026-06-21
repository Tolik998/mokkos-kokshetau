"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

export default function FloatingWhatsApp() {
  return (
    <motion.a
      href={restaurant.whatsapp.hrefWithText("Здравствуйте! У меня вопрос про MOKKOS.")}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4, type: "spring" }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-orange text-cream shadow-warm"
      aria-label="WhatsApp"
    >
      <MessageCircle size={26} />
    </motion.a>
  );
}
