"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=1200&auto=format&fit=crop", tall: true },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1200&auto=format&fit=crop", tall: false },
  { src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1200&auto=format&fit=crop", tall: false },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=1200&auto=format&fit=crop", tall: true },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop", tall: false },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1200&auto=format&fit=crop", tall: false },
];

export default function Gallery() {
  const t = useTranslations("gallery");

  return (
    <section className="bg-cream-soft py-24 md:py-32">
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

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-xl2 ${
                img.tall ? "row-span-2 h-[420px]" : "h-[200px]"
              }`}
            >
              <Image
                src={img.src}
                alt="MOKKOS"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
