"use client";

import { useTranslations } from "next-intl";
import { restaurant } from "@/lib/restaurant";

export default function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-coffee-dark py-10">
      <div className="container-pad mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left">
        <div>
          <p className="font-display text-xl text-cream">MOKKOS</p>
          <p className="mt-1 text-sm text-cream/60">{restaurant.addressShort}, {restaurant.city}</p>
        </div>
        <div className="text-sm text-cream/50">
          <p>
            © {year} MOKKOS. {t("rights")}.
          </p>
          <p className="mt-1">{t("made_with")}</p>
        </div>
      </div>
    </footer>
  );
}
