import Link from "next/link";
import type { Locale } from "@/lib/types";
import { getDictionary, localePath } from "@/lib/i18n";
import { blogPath, hardwarePath, submitPath, travelPath } from "@/lib/seo";
import blogAlternates from "@/lib/blog-alternates.json";
import { getBlogDictionary } from "@/lib/blog-i18n";
import LanguageSwitcher from "./LanguageSwitcher";
import Logo from "./Logo";

export default function Header({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const home = localePath(locale);
  const b = getBlogDictionary(locale);
  const link = "whitespace-nowrap text-sm font-medium text-gray-600 transition-colors hover:text-forest-900";

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 md:h-auto md:flex-wrap md:gap-y-2 md:py-3 xl:h-16 xl:flex-nowrap xl:py-0">
        <Logo locale={locale} />
        <div className="flex items-center gap-3 sm:gap-6 md:contents xl:flex">
          <nav className="hidden items-center gap-5 md:order-last md:flex md:w-full xl:order-none xl:w-auto" aria-label="Main">
            <a href={`${home}#directory`} className={link}>
              {t.navDirectory}
            </a>
            <a href={`${home}#categories`} className={link}>
              {t.navCategories}
            </a>
            <Link href={hardwarePath(locale)} className={link}>
              {t.navHardware}
            </Link>
            <Link href={travelPath(locale)} className={link} aria-label={t.travelTitle}>
              {t.travelNavLabel}
            </Link>
            <Link href={blogPath(locale)} className={link}>
              {b.navBlog}
            </Link>
            <a href={`${home}#about`} className={link}>
              {t.navAbout}
            </a>
          </nav>
          <Link
            href={submitPath(locale)}
            className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg bg-forest-900 md:ml-auto xl:ml-0 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-forest-800 sm:px-3.5"
          >
            {t.navSubmit}
          </Link>
          <LanguageSwitcher locale={locale} blogAlternates={blogAlternates} />
        </div>
      </div>
    </header>
  );
}
