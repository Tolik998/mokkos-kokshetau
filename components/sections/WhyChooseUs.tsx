"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { ChefHat, Lightbulb, Users, Zap, Wine, PartyPopper } from "lucide-react";

const icons = [ChefHat, Lightbulb, Users, Zap, Wine, PartyPopper];

export default function WhyChooseUs() {
  const t = useTranslations("why");
  const items = t.raw("items") as { title: string; description: string }[];

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-pad mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange">
            {t("eyebrow")}
          </p>
          <h2 className="text-balance font-display text-4xl font-medium leading-tight text-coffee md:text-5xl">
            {t("title")}
          </h2>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group rounded-xl2 border border-coffee/10 bg-cream-soft p-8 shadow-card transition-all hover:-translate-y-1 hover:shadow-warm"
              >
                <div className="mb-5 inline-flex rounded-full bg-gradient-warm p-3.5 text-coffee transition-transform group-hover:scale-110">
                  <Icon size={22} />
                </div>
                <h3 className="font-display text-xl font-semibold text-coffee">
                  {item.title}
                </h3>
                <p className="mt-3 text-coffee-light">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
