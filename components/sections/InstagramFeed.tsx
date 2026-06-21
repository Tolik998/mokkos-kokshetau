"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Instagram } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

const feedImages = [
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1622973536968-3ead9e780960?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1551218808-94e220e084d2?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1546964124-0cce460f38ef?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=600&auto=format&fit=crop",
];

export default function InstagramFeed() {
  return (
    <section className="bg-coffee py-20">
      <div className="container-pad mx-auto max-w-6xl">
        <motion.a
          href={restaurant.instagram.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 flex items-center justify-center gap-3 text-cream transition-colors hover:text-orange"
        >
          <Instagram size={22} />
          <span className="font-display text-xl">{restaurant.instagram.handle}</span>
        </motion.a>

        <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
          {feedImages.map((src, i) => (
            <motion.a
              key={i}
              href={restaurant.instagram.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-lg"
            >
              <Image
                src={src}
                alt="Instagram"
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-coffee/0 transition-colors group-hover:bg-coffee/40">
                <Instagram className="text-cream opacity-0 transition-opacity group-hover:opacity-100" size={20} />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
