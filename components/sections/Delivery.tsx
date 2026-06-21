"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, PackageCheck, Send } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

const icons = [Send, ShieldCheck, PackageCheck];

export default function Delivery() {
  const t = useTranslations("delivery");
  const features = t.raw("features") as { title: string; description: string }[];

  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="container-pad mx-auto max-w-5xl">
        <div className="overflow-hidden rounded-xl2 bg-gradient-to-br from-coffee to-coffee-dark shadow-warm">
          <div className="grid gap-10 p-10 md:grid-cols-2 md:p-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber">
                {t("eyebrow")}
              </p>
              <h2 className="text-balance font-display text-3xl font-medium leading-tight text-cream md:text-4xl">
                {t("title")}
              </h2>
              <p className="mt-5 text-cream/80">{t("description")}</p>

              <a
                href={restaurant.whatsapp.hrefWithText("Здравствуйте! Хочу сделать заказ на доставку из MOKKOS.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-warm px-7 py-3.5 font-semibold text-coffee shadow-card transition-transform hover:scale-105"
              >
                <MessageCircle size={18} />
                {t("cta")}
              </a>
            </motion.div>

            <div className="flex flex-col gap-5">
              {features.map((feature, i) => {
                const Icon = icons[i % icons.length];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="flex items-start gap-4 rounded-xl bg-cream/10 p-5 backdrop-blur-sm"
                  >
                    <div className="shrink-0 rounded-full bg-orange/20 p-2.5 text-orange">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-cream">{feature.title}</h3>
                      <p className="mt-1 text-sm text-cream/70">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
