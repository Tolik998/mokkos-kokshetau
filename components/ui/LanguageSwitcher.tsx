"use client";

import { usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Languages } from "lucide-react";

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const locale = useLocale();
  const t = useTranslations("nav");
  const pathname = usePathname();
  const router = useRouter();

  const nextLocale = locale === "ru" ? "kz" : "ru";

  return (
    <button
      onClick={() => router.replace(pathname, { locale: nextLocale })}
      className={`inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-orange ${className}`}
      aria-label="Switch language"
    >
      <Languages size={16} />
      {t("language")}
    </button>
  );
}
