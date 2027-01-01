import type { Locale } from "./types";

/** UI strings for the blog section. */
export const blogDictionary = {
  en: {
    navBlog: "Blog",
    metaTitle: "Blog — Guides on Sustainable Tech and Smart Devices | Ekomko",
    metaDescription:
      "Practical guides and explainers on sustainable software, smart sensors, IoT devices and green travel from the ekomko.com team.",
    eyebrow: "Blog · Guides and explainers",
    title: "Blog",
    intro:
      "Practical guides on sustainable software, smart sensors and IoT devices, and greener ways to travel. Written to help you choose and use the right tools.",
    allPosts: "All posts",
    filterCategory: "Category",
    filterTags: "Tags",
    allCategories: "All categories",
    postsOne: "post",
    postsMany: "posts",
    noPosts: "No posts match this filter.",
    resetFilters: "Show all posts",
    empty: "No posts have been published yet. Please check back soon.",
    readingTimeOne: "1 min read",
    readingTimeMany: "min read",
    published: "Published",
    updated: "Updated",
    by: "By",
    toc: "On this page",
    readInOtherLanguage: "Прочетете на български",
    translationUnavailable: "This post is not available in Bulgarian yet.",
    relatedTools: "Related tools",
    relatedToolsIntro: "Directory entries mentioned in this article.",
    previousPost: "Previous post",
    nextPost: "Next post",
    backToBlog: "Back to the blog",
    homeLatestEyebrow: "Blog",
    homeLatestTitle: "Latest from the blog",
    homeLatestText: "Guides and explainers on sustainable tech, smart sensors and green travel.",
    homeLatestCta: "View all posts",
    rss: "RSS feed",
    breadcrumbHome: "Home",
    note: "Note",
    tip: "Tip",
    warning: "Important",
    tagsLabel: "Tags",
  },
  bg: {
    navBlog: "Блог",
    metaTitle: "Блог — Ръководства за устойчиви технологии и смарт устройства | Ekomko",
    metaDescription:
      "Практични ръководства и обяснения за устойчив софтуер, смарт сензори, IoT устройства и зелено пътуване от екипа на ekomko.com.",
    eyebrow: "Блог · Ръководства и обяснения",
    title: "Блог",
    intro:
      "Практични ръководства за устойчив софтуер, смарт сензори и IoT устройства и по-екологични начини за пътуване. Помагаме ви да изберете и използвате подходящите решения.",
    allPosts: "Всички статии",
    filterCategory: "Категория",
    filterTags: "Етикети",
    allCategories: "Всички категории",
    postsOne: "статия",
    postsMany: "статии",
    noPosts: "Няма статии, които отговарят на този филтър.",
    resetFilters: "Покажи всички статии",
    empty: "Все още няма публикувани статии. Очаквайте скоро.",
    readingTimeOne: "1 мин четене",
    readingTimeMany: "мин четене",
    published: "Публикувано",
    updated: "Обновено",
    by: "Автор:",
    toc: "Съдържание",
    readInOtherLanguage: "Read in English",
    translationUnavailable: "Тази статия все още не е достъпна на английски.",
    relatedTools: "Свързани решения",
    relatedToolsIntro: "Записи от директорията, споменати в тази статия.",
    previousPost: "Предишна статия",
    nextPost: "Следваща статия",
    backToBlog: "Към блога",
    homeLatestEyebrow: "Блог",
    homeLatestTitle: "Ново в блога",
    homeLatestText: "Ръководства и обяснения за устойчиви технологии, смарт сензори и зелено пътуване.",
    homeLatestCta: "Всички статии",
    rss: "RSS емисия",
    breadcrumbHome: "Начало",
    note: "Бележка",
    tip: "Съвет",
    warning: "Важно",
    tagsLabel: "Етикети",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export type BlogDictionary = (typeof blogDictionary)[Locale];

export function getBlogDictionary(locale: Locale): BlogDictionary {
  return blogDictionary[locale];
}

export function readingTimeLabel(minutes: number, locale: Locale): string {
  const t = getBlogDictionary(locale);
  return minutes === 1 ? t.readingTimeOne : `${minutes} ${t.readingTimeMany}`;
}

export function formatBlogDate(iso: string, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === "bg" ? "bg-BG" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}
