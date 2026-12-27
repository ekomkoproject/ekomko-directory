import type { Audience, Locale, Pricing } from "./types";

export const locales: Locale[] = ["en", "bg"];

export function localePath(locale: Locale): string {
  return locale === "bg" ? "/bg" : "/";
}

export const dictionary = {
  en: {
    metaTitle: "Ekomko — Directory of sustainable software, SaaS and AI tools",
    metaDescription:
      "Bilingual B2B and consumer directory of digital tools, SaaS and AI applications for sustainability, energy efficiency and eco-optimization.",
    siteTagline: "Sustainable tech directory",
    navDirectory: "Directory",
    navCategories: "Categories",
    navAbout: "About",
    languageLabel: "Language",
    switchTo: "Switch to Bulgarian",
    heroEyebrow: "Sustainability · Energy efficiency · Eco-optimization",
    heroTitle: "Find the right digital tools for a greener business and life",
    heroSubtitle:
      "A curated directory of software, SaaS platforms and AI applications that help companies and individuals measure, manage and reduce their environmental impact.",
    heroCta: "Browse the directory",
    statTools: "Tools listed",
    statCategories: "Categories",
    statAi: "AI-powered",
    directoryTitle: "Directory",
    directorySubtitle: "Search and filter tools by category, audience, pricing and AI capabilities.",
    searchPlaceholder: "Search tools, e.g. carbon accounting, grid, API…",
    searchLabel: "Search tools",
    clearSearch: "Clear search",
    filters: "Filters",
    category: "Category",
    allCategories: "All categories",
    audience: "Audience",
    allAudiences: "All audiences",
    pricing: "Pricing",
    allPricing: "All pricing",
    aiOnly: "AI-powered only",
    reset: "Reset filters",
    resultsOne: "tool found",
    resultsMany: "tools found",
    noResultsTitle: "No tools match your criteria",
    noResultsText: "Try a different search term or reset the filters.",
    visit: "Visit website",
    aiBadge: "AI-powered",
    audiences: { b2b: "B2B", consumer: "Consumer", both: "B2B & Consumer" } as Record<Audience, string>,
    pricingLabels: {
      free: "Free",
      freemium: "Freemium",
      paid: "Paid",
      enterprise: "Enterprise",
    } as Record<Pricing, string>,
    categoriesTitle: "Browse by category",
    categoriesSubtitle: "Explore tools grouped by the sustainability challenge they solve.",
    toolsCountOne: "tool",
    toolsCountMany: "tools",
    aboutTitle: "About Ekomko",
    aboutText:
      "Ekomko is a bilingual directory of digital tools, SaaS and AI applications in sustainability, energy efficiency and eco-optimization. New tools are added regularly for both businesses and consumers.",
    footerNote: "Directory of sustainable digital tools, SaaS and AI applications.",
    footerRights: "All rights reserved.",
    lastUpdated: "Database updated",
  },
  bg: {
    metaTitle: "Ekomko — Директория за устойчив софтуер, SaaS и AI инструменти",
    metaDescription:
      "Двуезична директория за бизнеса и потребителите с дигитални инструменти, SaaS и AI приложения в сферата на устойчивото развитие, енергийната ефективност и еко-оптимизацията.",
    siteTagline: "Директория за устойчиви технологии",
    navDirectory: "Директория",
    navCategories: "Категории",
    navAbout: "За нас",
    languageLabel: "Език",
    switchTo: "Превключи на английски",
    heroEyebrow: "Устойчиво развитие · Енергийна ефективност · Еко-оптимизация",
    heroTitle: "Открийте подходящите дигитални инструменти за по-зелен бизнес и живот",
    heroSubtitle:
      "Подбрана директория със софтуер, SaaS платформи и AI приложения, които помагат на компании и хора да измерват, управляват и намаляват своето въздействие върху околната среда.",
    heroCta: "Разгледай директорията",
    statTools: "Инструменти в директорията",
    statCategories: "Категории",
    statAi: "С изкуствен интелект",
    directoryTitle: "Директория",
    directorySubtitle:
      "Търсете и филтрирайте инструменти по категория, аудитория, ценови модел и възможности с изкуствен интелект.",
    searchPlaceholder: "Търсене на инструменти, напр. въглеродно отчитане, мрежа, API…",
    searchLabel: "Търсене на инструменти",
    clearSearch: "Изчисти търсенето",
    filters: "Филтри",
    category: "Категория",
    allCategories: "Всички категории",
    audience: "Аудитория",
    allAudiences: "Всички аудитории",
    pricing: "Ценови модел",
    allPricing: "Всички ценови модели",
    aiOnly: "Само с изкуствен интелект",
    reset: "Изчисти филтрите",
    resultsOne: "намерен инструмент",
    resultsMany: "намерени инструмента",
    noResultsTitle: "Няма инструменти, отговарящи на критериите",
    noResultsText: "Опитайте с друга дума за търсене или изчистете филтрите.",
    visit: "Към сайта",
    aiBadge: "С изкуствен интелект",
    audiences: { b2b: "Бизнес (B2B)", consumer: "Потребители", both: "Бизнес и потребители" } as Record<
      Audience,
      string
    >,
    pricingLabels: {
      free: "Безплатен",
      freemium: "Freemium",
      paid: "Платен",
      enterprise: "Корпоративен",
    } as Record<Pricing, string>,
    categoriesTitle: "Преглед по категории",
    categoriesSubtitle: "Разгледайте инструментите според предизвикателството за устойчивост, което решават.",
    toolsCountOne: "инструмент",
    toolsCountMany: "инструмента",
    aboutTitle: "За Ekomko",
    aboutText:
      "Ekomko е двуезична директория с дигитални инструменти, SaaS и AI приложения в сферата на устойчивото развитие, енергийната ефективност и еко-оптимизацията. Редовно добавяме нови инструменти както за бизнеса, така и за потребителите.",
    footerNote: "Директория за устойчиви дигитални инструменти, SaaS и AI приложения.",
    footerRights: "Всички права запазени.",
    lastUpdated: "Базата данни е обновена на",
  },
} as const;

export type Dictionary = (typeof dictionary)[Locale];

export function getDictionary(locale: Locale): Dictionary {
  return dictionary[locale];
}
