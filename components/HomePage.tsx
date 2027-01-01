import Link from "next/link";
import type { Locale } from "@/lib/types";
import { getDictionary, localePath } from "@/lib/i18n";
import { getCategories, getHardwareTools, getServiceTools, getTools } from "@/lib/tools";
import { hardwarePath, travelPath } from "@/lib/seo";
import Directory from "./Directory";
import Footer from "./Footer";
import Header from "./Header";
import LatestPosts from "./blog/LatestPosts";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const tools = getTools();
  const categories = getCategories();
  const home = localePath(locale);
  const aiCount = tools.filter((tool) => tool.aiPowered).length;
  const hardwareCount = getHardwareTools().length;
  const travelCount = getServiceTools().length;

  const stats = [
    { value: tools.length, label: t.statTools },
    { value: categories.length, label: t.statCategories },
    { value: aiCount, label: t.statAi },
  ];

  return (
    <>
      <Header locale={locale} />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.heroEyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-forest-900 sm:text-5xl">
              {t.heroTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{t.heroSubtitle}</p>
            <div className="mt-8">
              <a
                href={`${home}#directory`}
                className="inline-flex items-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
              >
                {t.heroCta}
              </a>
            </div>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="order-2 text-sm text-gray-600">{s.label}</dt>
                  <dd className="text-3xl font-semibold text-forest-900">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="directory" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.directoryTitle}</h2>
            <p className="mt-2 text-gray-600">{t.directorySubtitle}</p>
            <div className="mt-8">
              <Directory tools={tools} categories={categories} locale={locale} />
            </div>
          </div>
        </section>

        {hardwareCount > 0 && (
          <section id="hardware" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.hardwareEyebrow}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.hardwareTitle}</h2>
                  <p className="mt-3 leading-relaxed text-gray-600">{t.hardwareTeaserText}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {hardwareCount} {hardwareCount === 1 ? t.hardwareTeaserCountOne : t.hardwareTeaserCountMany}
                  </p>
                </div>
                <Link
                  href={hardwarePath(locale)}
                  className="inline-flex shrink-0 items-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                >
                  {t.hardwareTeaserCta}
                </Link>
              </div>
            </div>
          </section>
        )}

        {travelCount > 0 && (
          <section id="travel" className="scroll-mt-20 border-t border-line">
            <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
              <div className="flex flex-col gap-6 rounded-2xl border border-line bg-white p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
                <div className="max-w-3xl">
                  <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.travelEyebrow}</p>
                  <h2 className="mt-2 text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.travelTitle}</h2>
                  <p className="mt-3 leading-relaxed text-gray-600">{t.travelTeaserText}</p>
                  <p className="mt-2 text-sm text-gray-600">
                    {travelCount} {travelCount === 1 ? t.travelTeaserCountOne : t.travelTeaserCountMany}
                  </p>
                </div>
                <Link
                  href={travelPath(locale)}
                  className="inline-flex shrink-0 items-center rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                >
                  {t.travelTeaserCta}
                </Link>
              </div>
            </div>
          </section>
        )}

        <LatestPosts locale={locale} />

        <section id="categories" className="scroll-mt-20 border-t border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.categoriesTitle}</h2>
            <p className="mt-2 text-gray-600">{t.categoriesSubtitle}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((c) => {
                const count = tools.filter((tool) => tool.category === c.id).length;
                return (
                  <div key={c.id} className="rounded-2xl border border-line bg-white p-5">
                    <p className="font-semibold text-forest-900">{c.name[locale]}</p>
                    <p className="mt-1 text-sm text-gray-600">
                      {count} {count === 1 ? t.toolsCountOne : t.toolsCountMany}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="about" className="scroll-mt-20 border-t border-line">
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-forest-900">{t.aboutTitle}</h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-gray-600">{t.aboutText}</p>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
