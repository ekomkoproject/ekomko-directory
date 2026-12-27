import Link from "next/link";
import type { Locale } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import { infoPagePath } from "@/lib/seo";
import { getDatabaseMeta } from "@/lib/tools";

export default function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const meta = getDatabaseMeta();
  const date = new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(meta.updatedAt));

  return (
    <footer className="border-t border-line bg-mist">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-semibold text-forest-900">ekomko.com</p>
          <p className="mt-1">{t.footerNote}</p>
        </div>
        <nav aria-label={t.footerLinksLabel} className="sm:text-center">
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            {(
              [
                ["about", t.footerAbout],
                ["privacy", t.footerPrivacy],
                ["terms", t.footerTerms],
              ] as const
            ).map(([page, label]) => (
              <li key={page}>
                <Link href={infoPagePath(locale, page)} className="font-medium text-forest-800 hover:text-forest-900 hover:underline">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sm:text-right">
          <p>
            {t.lastUpdated}: {date}
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} Ekomko. {t.footerRights}
          </p>
        </div>
      </div>
    </footer>
  );
}
