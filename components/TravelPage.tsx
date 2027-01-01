import type { Locale } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import { getCategoriesForTools, getServiceTools } from "@/lib/tools";
import Directory from "./Directory";
import Footer from "./Footer";
import Header from "./Header";

/** "Eco Stays & Green Travel" section: the directory filtered to service listings. */
export default function TravelPage({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const tools = getServiceTools();
  const categories = getCategoriesForTools(tools);

  return (
    <>
      <Header locale={locale} />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.travelEyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-forest-900 sm:text-5xl">
              {t.travelTitle}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{t.travelIntro}</p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
            <h2 className="text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.travelDirectoryTitle}</h2>
            <p className="mt-2 text-gray-600">{t.travelDirectorySubtitle}</p>
            <div className="mt-8">
              <Directory tools={tools} categories={categories} locale={locale} showTypeFilter={false} serviceOnly />
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
