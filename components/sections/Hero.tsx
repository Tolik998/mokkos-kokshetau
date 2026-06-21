"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronDown, MessageCircle, UtensilsCrossed } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-coffee">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2400&auto=format&fit=crop"
          alt="MOKKOS"
          fill
          priority
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-coffee via-coffee/70 to-coffee/40" />
      </div>

      <div className="container-pad relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-cream/30 bg-cream/10 px-5 py-2 text-sm font-medium text-cream backdrop-blur-sm"
        >
          {t("badge")}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-balance font-display text-5xl font-medium leading-tight text-cream md:text-7xl"
        >
          {t("title")}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mx-auto mt-6 max-w-xl text-balance text-lg text-cream/85"
        >
          {t("subtitle")}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-coffee shadow-warm transition-transform hover:scale-105"
          >
            <UtensilsCrossed size={18} />
            {t("cta_menu")}
          </a>
          <a
            href={restaurant.whatsapp.hrefWithText("Здравствуйте! Хочу забронировать столик в MOKKOS.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream/10"
          >
            <MessageCircle size={18} />
            {t("cta_book")}
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-cream/70"
      >
        <ChevronDown size={28} />
      </motion.div>
    </section>
  );
}
