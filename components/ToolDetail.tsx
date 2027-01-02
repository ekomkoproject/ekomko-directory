import Link from "next/link";
import type { Locale, Tool } from "@/lib/types";
import { connectivityLabel } from "@/lib/connectivity";
import { regionLabel } from "@/lib/services";
import { getDictionary, localePath } from "@/lib/i18n";
import { getCategoryById, getRelatedTools } from "@/lib/tools";
import { getToolExternalLink, isFeaturedTool, isHardwareTool, isServiceTool } from "@/lib/tool-links";
import { absoluteUrl, hardwarePath, homePath, toolPath, travelPath } from "@/lib/seo";
import Footer from "./Footer";
import Header from "./Header";
import ToolCard from "./ToolCard";

function formatDate(iso: string, locale: Locale) {
  return new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

function hostname(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ToolDetail({ tool, locale, bgShopUrl }: { tool: Tool; locale: Locale; bgShopUrl?: string }) {
  const showBgShop = locale === "bg" && Boolean(bgShopUrl);
  const t = getDictionary(locale);
  const category = getCategoryById(tool.category);
  const home = localePath(locale);
  const paragraphs = tool.fullDescription?.[locale]?.length ? tool.fullDescription[locale] : [tool.description[locale]];
  const features = tool.features?.[locale] ?? [];
  const related = getRelatedTools(tool, 3);
  const aiLabel = tool.aiPowered ? t.aiBadge : t.aiStandard;
  const isFeatured = isFeaturedTool(tool);
  const isHardware = isHardwareTool(tool);
  const isService = isServiceTool(tool);
  const section = isHardware
    ? { name: t.navHardware, path: hardwarePath(locale), back: t.backToHardware }
    : isService
      ? { name: t.navTravel, path: travelPath(locale), back: t.backToTravel }
      : undefined;
  const regions = (tool.service?.regions ?? []).map((r) => regionLabel(r, locale)).join(" · ");
  const measures = tool.measures?.[locale] ?? [];
  const connectivity = tool.connectivity ?? [];
  const hasHardwareSpecs =
    isHardware && (measures.length > 0 || connectivity.length > 0 || Boolean(tool.power) || Boolean(tool.priceRange));
  const { href: externalHref, rel: externalRel } = getToolExternalLink(tool);

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    url: absoluteUrl(toolPath(locale, tool.slug)),
    sameAs: tool.url,
    description: paragraphs.join(" "),
    applicationCategory: "BusinessApplication",
    applicationSubCategory: category?.name[locale],
    operatingSystem: "Web",
    inLanguage: locale,
    keywords: tool.tags[locale].join(", "),
    ...(features.length > 0 ? { featureList: features } : {}),
    audience: {
      "@type": tool.audience === "consumer" ? "PeopleAudience" : "BusinessAudience",
      audienceType: t.audiences[tool.audience],
    },
  };

  const jsonLd = isHardware
    ? {
        "@context": "https://schema.org",
        "@type": "Product",
        name: tool.name,
        url: absoluteUrl(toolPath(locale, tool.slug)),
        sameAs: tool.url,
        description: paragraphs.join(" "),
        category: category?.name[locale],
        inLanguage: locale,
        keywords: tool.tags[locale].join(", "),
        audience: {
          "@type": tool.audience === "consumer" ? "PeopleAudience" : "BusinessAudience",
          audienceType: t.audiences[tool.audience],
        },
      }
    : isService && tool.category !== "host-tools"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: tool.name,
          url: absoluteUrl(toolPath(locale, tool.slug)),
          sameAs: tool.url,
          description: paragraphs.join(" "),
          serviceType: category?.name[locale],
          areaServed: (tool.service?.regions ?? []).map((r) => regionLabel(r, locale)),
        }
      : softwareJsonLd;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.breadcrumbHome, item: absoluteUrl(homePath(locale)) },
      ...(section
        ? [{ "@type": "ListItem", position: 2, name: section.name, item: absoluteUrl(section.path) }]
        : []),
      { "@type": "ListItem", position: section ? 3 : 2, name: tool.name, item: absoluteUrl(toolPath(locale, tool.slug)) },
    ],
  };

  const metaRow = "flex flex-col gap-1 border-b border-line py-3 last:border-b-0 sm:flex-row sm:items-start sm:justify-between sm:gap-4";
  const metaLabel = "text-xs font-semibold uppercase tracking-wide text-gray-500 sm:pt-0.5";
  const metaValue = "text-sm font-medium text-gray-900 sm:text-right";

  return (
    <>
      <Header locale={locale} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
        />

        <section className={`border-b bg-mist ${isFeatured ? "border-forest-800" : "border-line"}`}>
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={home} className="font-medium text-forest-800 hover:underline">
                    {t.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden="true" className="text-gray-400">
                  /
                </li>
                {section && (
                  <>
                    <li>
                      <Link href={section.path} className="font-medium text-forest-800 hover:underline">
                        {section.name}
                      </Link>
                    </li>
                    <li aria-hidden="true" className="text-gray-400">
                      /
                    </li>
                  </>
                )}
                <li aria-current="page" className="text-gray-700">
                  {tool.name}
                </li>
              </ol>
            </nav>

            <div className="mt-6 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex items-center gap-4">
                  <span
                    aria-hidden="true"
                    className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-forest-900 text-2xl font-semibold text-white"
                  >
                    {tool.name.charAt(0)}
                  </span>
                  <div>
                    <h1 className="text-3xl font-semibold tracking-tight text-forest-900 sm:text-4xl">{tool.name}</h1>
                    {category && (
                      <p className="mt-1 text-sm font-medium text-forest-700">{category.name[locale]}</p>
                    )}
                  </div>
                </div>
                <p className="mt-5 text-lg leading-relaxed text-gray-700">{tool.tagline[locale]}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {isHardware && (
                    <span className="rounded-full border border-forest-700 bg-white px-3 py-1 text-xs font-medium text-forest-800">
                      {t.hardwareBadge}
                    </span>
                  )}
                  {isService && (
                    <span className="rounded-full border border-forest-700 bg-white px-3 py-1 text-xs font-medium text-forest-800">
                      {t.travelBadge}
                    </span>
                  )}
                  {isFeatured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-forest-800 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                      <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                        <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
                      </svg>
                      {t.featuredBadge}
                    </span>
                  )}
                  <span className="rounded-full border border-forest-100 bg-white px-3 py-1 text-xs font-medium text-forest-800">
                    {t.audiences[tool.audience]}
                  </span>
                  <span className="rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-gray-700">
                    {isService ? regions : t.pricingLabels[tool.pricing]}
                  </span>
                  {!isService && <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      tool.aiPowered ? "bg-forest-900 text-white" : "border border-line bg-white text-gray-700"
                    }`}
                  >
                    {aiLabel}
                  </span>}
                </div>
              </div>

              <div className="shrink-0">
                <a
                  href={externalHref}
                  target="_blank"
                  rel={externalRel}
                  className="inline-flex items-center gap-2 rounded-lg bg-forest-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-800"
                >
                  {t.visitOfficial}
                  <span className="sr-only">
                    {" "}
                    — {tool.name} ({t.opensNewTab})
                  </span>
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <p className="mt-2 text-xs text-gray-500">{hostname(tool.url)}</p>
                {showBgShop && bgShopUrl && (
                  <div className="mt-4">
                    <a
                      href={bgShopUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border-2 border-forest-900 bg-white px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-900 hover:text-white"
                    >
                      Купи в България
                      <span className="sr-only">
                        {" "}
                        — {tool.name} в bioevibul.com ({t.opensNewTab})
                      </span>
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                    <p className="mt-2 max-w-xs text-xs text-gray-500">Магазин на Биоевибул ЕООД – оператор на ekomko.com</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_320px]">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight text-forest-900">
                {t.aboutTool} {tool.name}
              </h2>
              <div className="mt-4 space-y-4 leading-relaxed text-gray-700">
                {paragraphs.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>

              {hasHardwareSpecs && (
                <div className="mt-10 rounded-2xl border border-line bg-mist p-6">
                  <h2 className="text-xl font-semibold tracking-tight text-forest-900">{t.hardwareSpecsTitle}</h2>
                  <dl className="mt-3">
                    {measures.length > 0 && (
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.measuresLabel}</dt>
                        <dd className="flex flex-wrap gap-2 sm:justify-end">
                          {measures.map((item) => (
                            <span key={item} className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs text-gray-600">
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {connectivity.length > 0 && (
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.connectivityLabel}</dt>
                        <dd className="flex flex-wrap gap-2 sm:justify-end">
                          {connectivity.map((item) => (
                            <span key={connectivityLabel(item, locale)} className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs text-gray-600">
                              {item}
                            </span>
                          ))}
                        </dd>
                      </div>
                    )}
                    {tool.power && (
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.powerLabel}</dt>
                        <dd className={metaValue}>{tool.power[locale]}</dd>
                      </div>
                    )}
                    {tool.priceRange && (
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.priceRangeLabel}</dt>
                        <dd className={metaValue}>{tool.priceRange}</dd>
                      </div>
                    )}
                  </dl>
                </div>
              )}

              {isService && tool.service && (
                <div className="mt-10 rounded-2xl border border-line bg-mist p-6">
                  <h2 className="text-xl font-semibold tracking-tight text-forest-900">{t.travelDetailsTitle}</h2>
                  <dl className="mt-3">
                    <div className={metaRow}>
                      <dt className={metaLabel}>{t.subgroupFilter}</dt>
                      <dd className={metaValue}>{category?.name[locale] ?? tool.category}</dd>
                    </div>
                    <div className={metaRow}>
                      <dt className={metaLabel}>{t.regionFilter}</dt>
                      <dd className={metaValue}>{regions}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3">
                      <dt className={metaLabel}>{t.sustainabilityLabel}</dt>
                      <dd className="text-sm leading-relaxed text-gray-700">{tool.service.sustainability[locale]}</dd>
                    </div>
                  </dl>
                </div>
              )}

              {features.length > 0 && (
                <>
                  <h2 className="mt-10 text-2xl font-semibold tracking-tight text-forest-900">{t.featuresTitle}</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {features.map((feature) => (
                      <li key={feature} className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm leading-relaxed text-gray-700">
                        <svg
                          viewBox="0 0 24 24"
                          className="mt-0.5 h-5 w-5 shrink-0 text-forest-700"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          aria-hidden="true"
                        >
                          <path d="m5 12 4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}

              <div className="mt-10">
                <Link
                  href={section ? section.path : home}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 hover:text-forest-900 hover:underline"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M19 12H5M11 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {section ? section.back : t.backToDirectory}
                </Link>
              </div>
            </div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <div className={`rounded-2xl border bg-mist p-6 ${isFeatured ? "border-forest-800 ring-1 ring-forest-800" : "border-line"}`}>
                <h2 className="text-base font-semibold text-forest-900">{t.detailsTitle}</h2>
                <dl className="mt-3">
                  <div className={metaRow}>
                    <dt className={metaLabel}>{t.typeLabel}</dt>
                    <dd className={metaValue}>{isHardware ? t.typeHardware : isService ? t.typeService : t.typeSoftware}</dd>
                  </div>
                  <div className={metaRow}>
                    <dt className={metaLabel}>{isService ? t.subgroupFilter : t.category}</dt>
                    <dd className={metaValue}>{category?.name[locale] ?? tool.category}</dd>
                  </div>
                  <div className={metaRow}>
                    <dt className={metaLabel}>{t.audience}</dt>
                    <dd className={metaValue}>{t.audiences[tool.audience]}</dd>
                  </div>
                  {isService ? (
                    <div className={metaRow}>
                      <dt className={metaLabel}>{t.regionFilter}</dt>
                      <dd className={metaValue}>{regions}</dd>
                    </div>
                  ) : (
                    <>
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.pricing}</dt>
                        <dd className={metaValue}>{t.pricingLabels[tool.pricing]}</dd>
                      </div>
                      <div className={metaRow}>
                        <dt className={metaLabel}>{t.aiStatus}</dt>
                        <dd className={metaValue}>{aiLabel}</dd>
                      </div>
                    </>
                  )}
                  <div className={metaRow}>
                    <dt className={metaLabel}>{t.officialWebsite}</dt>
                    <dd className={metaValue}>
                      <a
                        href={externalHref}
                        target="_blank"
                        rel={externalRel}
                        className="text-forest-800 hover:underline"
                      >
                        {hostname(tool.url)}
                        <span className="sr-only"> ({t.opensNewTab})</span>
                      </a>
                    </dd>
                  </div>
                  <div className={metaRow}>
                    <dt className={metaLabel}>{t.addedOn}</dt>
                    <dd className={metaValue}>
                      <time dateTime={tool.addedAt}>{formatDate(tool.addedAt, locale)}</time>
                    </dd>
                  </div>
                  {tool.tags[locale].length > 0 && (
                    <div className="pt-3">
                      <dt className={metaLabel}>{t.tags}</dt>
                      <dd className="mt-2 flex flex-wrap gap-2">
                        {tool.tags[locale].map((tag) => (
                          <span key={tag} className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs text-gray-600">
                            {tag}
                          </span>
                        ))}
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </aside>
          </div>
        </section>

        {related.length > 0 && (
          <section className="border-t border-line bg-mist">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <h2 className="text-2xl font-semibold tracking-tight text-forest-900">{t.relatedTitle}</h2>
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((other) => (
                  <ToolCard key={other.slug} tool={other} category={getCategoryById(other.category)} locale={locale} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
