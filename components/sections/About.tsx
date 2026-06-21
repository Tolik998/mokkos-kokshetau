"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { restaurant } from "@/lib/restaurant";
import SteamDivider from "@/components/ui/SteamDivider";

export default function About() {
  const t = useTranslations("about");

  const stats = [
    { value: `${restaurant.rating.value}`, label: t("stats.rating") },
    { value: `${restaurant.rating.reviewsCount}+`, label: t("stats.reviews") },
    { value: "80", label: t("stats.seats") },
    { value: "14", label: t("stats.hours") },
  ];

  return (
    <section id="about" className="bg-cream-soft py-24 md:py-32">
      <div className="container-pad mx-auto max-w-6xl">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange">
              {t("eyebrow")}
            </p>
            <h2 className="text-balance font-display text-4xl font-medium leading-tight text-coffee md:text-5xl">
              {t("title")}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-coffee-light">
              {t("paragraph_1")}
            </p>
            <p className="mt-4 text-lg leading-relaxed text-coffee-light">
              {t("paragraph_2")}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="grid grid-cols-2 gap-6"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="rounded-xl2 bg-gradient-to-br from-coffee to-coffee-dark p-8 text-center shadow-warm"
              >
                <div className="font-display text-4xl font-semibold text-orange md:text-5xl">
                  {stat.value}
                </div>
                <div className="mt-2 text-sm text-cream/80">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
      <SteamDivider className="mt-20" />
    </section>
  );
}
