"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

const placeholderImages = [
  "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1432139509613-5c4255815697?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=1200&auto=format&fit=crop",
];

export default function PopularDishes() {
  const t = useTranslations("dishes");
  const items = t.raw("items") as { name: string; description: string }[];

  return (
    <section id="menu" className="bg-cream-soft py-24 md:py-32">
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

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((dish, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group overflow-hidden rounded-xl2 bg-cream shadow-card transition-shadow hover:shadow-warm"
            >
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={placeholderImages[i % placeholderImages.length]}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee/50 to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-coffee">
                  {dish.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-coffee-light">
                  {dish.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
