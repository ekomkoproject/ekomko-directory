import Link from "next/link";
import type { Locale } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const base = "rounded-md px-2.5 py-1 text-sm font-semibold transition-colors";
  const active = "bg-forest-900 text-white";
  const inactive = "text-forest-900 hover:bg-forest-50";

  return (
    <nav
      aria-label={t.languageLabel}
      className="flex items-center gap-0.5 rounded-lg border border-line bg-white p-0.5"
    >
      <Link
        href="/"
        hrefLang="en"
        lang="en"
        aria-current={locale === "en" ? "true" : undefined}
        className={`${base} ${locale === "en" ? active : inactive}`}
      >
        EN
      </Link>
      <span aria-hidden="true" className="text-line">
        /
      </span>
      <Link
        href="/bg"
        hrefLang="bg"
        lang="bg"
        aria-current={locale === "bg" ? "true" : undefined}
        className={`${base} ${locale === "bg" ? active : inactive}`}
      >
        BG
      </Link>
    </nav>
  );
}
