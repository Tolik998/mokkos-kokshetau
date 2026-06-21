"use client";

import { useTranslations, useLocale } from "next-intl";
import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Instagram, Navigation, MessageCircle } from "lucide-react";
import { restaurant } from "@/lib/restaurant";

export default function Contacts() {
  const t = useTranslations("contacts");
  const locale = useLocale() as "ru" | "kz";

  const mapSrc = `https://www.google.com/maps?q=${restaurant.coordinates.lat},${restaurant.coordinates.lng}&z=16&output=embed`;
  const routeHref = `https://2gis.kz/kokshetau/directions/points/|${restaurant.coordinates.lng},${restaurant.coordinates.lat}`;

  const rows = [
    { icon: MapPin, label: t("address_label"), value: restaurant.address[locale] },
    { icon: Clock, label: t("hours_label"), value: restaurant.hours.label },
    { icon: Phone, label: t("phone_label"), value: restaurant.phone, href: restaurant.phoneHref },
    { icon: Instagram, label: t("social_label"), value: restaurant.instagram.handle, href: restaurant.instagram.href },
  ];

  return (
    <section id="contacts" className="bg-cream py-24 md:py-32">
      <div className="container-pad mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-orange">
            {t("eyebrow")}
          </p>
          <h2 className="text-balance font-display text-4xl font-medium leading-tight text-coffee md:text-5xl">
            {t("title")}
          </h2>
        </motion.div>

        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-xl2 shadow-card"
          >
            <iframe
              src={mapSrc}
              width="100%"
              height="100%"
              style={{ minHeight: 420, border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="MOKKOS на карте"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between rounded-xl2 bg-cream-soft p-8 shadow-card"
          >
            <div className="space-y-6">
              {rows.map((row, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="shrink-0 rounded-full bg-gradient-warm p-2.5 text-coffee">
                    <row.icon size={18} />
                  </div>
                  <div>
                    <p className="text-sm text-coffee-light">{row.label}</p>
                    {row.href ? (
                      <a
                        href={row.href}
                        target={row.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="font-medium text-coffee transition-colors hover:text-orange"
                      >
                        {row.value}
                      </a>
                    ) : (
                      <p className="font-medium text-coffee">{row.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={restaurant.whatsapp.hrefWithText("Здравствуйте! Хочу забронировать столик в MOKKOS.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 font-semibold text-cream shadow-card transition-transform hover:scale-105"
              >
                <MessageCircle size={16} />
                {t("cta_book")}
              </a>
              <a
                href={routeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-coffee/20 px-6 py-3 font-semibold text-coffee transition-colors hover:bg-coffee/5"
              >
                <Navigation size={16} />
                {t("cta_route")}
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
