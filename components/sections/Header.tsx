"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { restaurant } from "@/lib/restaurant";

export default function Header() {
  const t = useTranslations("nav");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: t("about") },
    { href: "#menu", label: t("menu") },
    { href: "#atmosphere", label: t("atmosphere") },
    { href: "#contacts", label: t("contacts") },
  ];

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "bg-cream-soft/90 backdrop-blur-md shadow-card"
          : "bg-transparent"
      }`}
    >
      <div className="container-pad mx-auto flex h-20 max-w-7xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span
            className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
              scrolled ? "text-coffee" : "text-cream"
            }`}
          >
            MOKKOS
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-orange ${
                scrolled ? "text-coffee" : "text-cream"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <LanguageSwitcher className={scrolled ? "text-coffee" : "text-cream"} />
          <a
            href={restaurant.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-cream shadow-card transition-transform hover:scale-105"
          >
            <MessageCircle size={16} />
            {t("book")}
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className={`lg:hidden ${scrolled ? "text-coffee" : "text-cream"}`}
          aria-label="Menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-coffee/10 bg-cream-soft px-6 py-6 lg:hidden">
          <nav className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-base font-medium text-coffee"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center justify-between pt-2">
              <LanguageSwitcher className="text-coffee" />
              <a
                href={restaurant.whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-sm font-semibold text-cream"
              >
                <MessageCircle size={16} />
                {t("book")}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
