"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";

/**
 * Maps the current path to its English and Bulgarian equivalents, so the switcher
 * keeps the visitor on the same page (e.g. /tool/watershed <-> /bg/tool/watershed,
 * /submit <-> /bg/submit, /about <-> /bg/about, /privacy <-> /bg/privacy,
 * /terms <-> /bg/terms, /hardware <-> /bg/hardware, /travel <-> /bg/travel).
 */
export function localizedPaths(pathname: string | null): Record<Locale, string> {
  const path = (pathname ?? "/").replace(/\/+$/, "") || "/";
  if (path === "/submit" || path === "/bg/submit") {
    return { en: "/submit", bg: "/bg/submit" };
  }
  if (path === "/hardware" || path === "/bg/hardware") {
    return { en: "/hardware", bg: "/bg/hardware" };
  }
  if (path === "/travel" || path === "/bg/travel") {
    return { en: "/travel", bg: "/bg/travel" };
  }
  const infoMatch = path.match(/^\/(?:bg\/)?(about|privacy|terms)$/);
  if (infoMatch) {
    const page = infoMatch[1];
    return { en: "/" + page, bg: "/bg/" + page };
  }
  const toolMatch = path.match(/^\/(?:bg\/)?tool\/([^/]+)$/);
  if (toolMatch) {
    const slug = toolMatch[1];
    return { en: `/tool/${slug}`, bg: `/bg/tool/${slug}` };
  }
  return { en: "/", bg: "/bg" };
}

export default function LanguageSwitcher({
  locale,
  blogAlternates,
}: {
  locale: Locale;
  /** Blog path pairs (/blog/<en-slug> <-> /bg/blog/<bg-slug>), computed on the server. */
  blogAlternates?: Record<string, Record<Locale, string>>;
}) {
  const t = getDictionary(locale);
  const pathname = usePathname();
  const normalized = (pathname ?? "/").replace(/\/+$/, "") || "/";
  const paths = blogAlternates?.[normalized] ?? localizedPaths(pathname);
  const base = "rounded-md px-2.5 py-1 text-sm font-semibold transition-colors";
  const active = "bg-forest-900 text-white";
  const inactive = "text-forest-900 hover:bg-forest-50";

  return (
    <nav
      aria-label={t.languageLabel}
      className="flex items-center gap-0.5 rounded-lg border border-line bg-white p-0.5"
    >
      <Link
        href={paths.en}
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
        href={paths.bg}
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
