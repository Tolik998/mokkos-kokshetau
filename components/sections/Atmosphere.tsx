"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Atmosphere() {
  const t = useTranslations("atmosphere");
  const tags = t.raw("tags") as string[];

  return (
    <section id="atmosphere" className="relative overflow-hidden bg-coffee py-24 md:py-32">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2400&auto=format&fit=crop"
          alt="Atmosphere"
          fill
          className="object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-coffee via-coffee/85 to-coffee/60" />
      </div>

      <div className="container-pad relative z-10 mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-amber">
            {t("eyebrow")}
          </p>
          <h2 className="text-balance font-display text-4xl font-medium leading-tight text-cream md:text-5xl">
            {t("title")}
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-balance text-lg text-cream/80">
            {t("description")}
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {tags.map((tag, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="rounded-full border border-cream/25 bg-cream/10 px-5 py-2 text-sm font-medium text-cream backdrop-blur-sm"
              >
                {tag}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
