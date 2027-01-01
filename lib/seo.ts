import type { Metadata } from "next";
import type { Locale } from "./types";
import { getDictionary } from "./i18n";
import { getInfoPageContent } from "./infoPages";
import { getCategoryById, getToolBySlug } from "./tools";

export { blogPath, blogPostPath, blogRssPath } from "./blog-paths";

export const SITE_URL = "https://ekomko.com";

export function homePath(locale: Locale): string {
  return locale === "bg" ? "/bg" : "/";
}

export function toolPath(locale: Locale, slug: string): string {
  return locale === "bg" ? `/bg/tool/${slug}` : `/tool/${slug}`;
}

export function hardwarePath(locale: Locale): string {
  return locale === "bg" ? "/bg/hardware" : "/hardware";
}

export function travelPath(locale: Locale): string {
  return locale === "bg" ? "/bg/travel" : "/travel";
}

export function submitPath(locale: Locale): string {
  return locale === "bg" ? "/bg/submit" : "/submit";
}

export type InfoPageSlug = "about" | "privacy" | "terms";

export function infoPagePath(locale: Locale, page: InfoPageSlug): string {
  return locale === "bg" ? "/bg/" + page : "/" + page;
}

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
}

export function submitMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const canonical = absoluteUrl(submitPath(locale));
  const languages = {
    en: absoluteUrl(submitPath("en")),
    bg: absoluteUrl(submitPath("bg")),
    "x-default": absoluteUrl(submitPath("en")),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: t.submitMetaTitle,
    description: t.submitMetaDescription,
    alternates: { canonical: submitPath(locale), languages },
    openGraph: {
      title: t.submitMetaTitle,
      description: t.submitMetaDescription,
      url: canonical,
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: t.submitMetaTitle,
      description: t.submitMetaDescription,
    },
  };
}

/** Metadata for the "Smart Sensors & IoT" section pages. */
export function hardwareMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const canonical = absoluteUrl(hardwarePath(locale));
  const languages = {
    en: absoluteUrl(hardwarePath("en")),
    bg: absoluteUrl(hardwarePath("bg")),
    "x-default": absoluteUrl(hardwarePath("en")),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: t.hardwareMetaTitle,
    description: t.hardwareMetaDescription,
    alternates: { canonical: hardwarePath(locale), languages },
    openGraph: {
      title: t.hardwareMetaTitle,
      description: t.hardwareMetaDescription,
      url: canonical,
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: t.hardwareMetaTitle,
      description: t.hardwareMetaDescription,
    },
  };
}

/** Metadata for the "Eco Stays & Green Travel" section pages. */
export function travelMetadata(locale: Locale): Metadata {
  const t = getDictionary(locale);
  const canonical = absoluteUrl(travelPath(locale));
  const languages = {
    en: absoluteUrl(travelPath("en")),
    bg: absoluteUrl(travelPath("bg")),
    "x-default": absoluteUrl(travelPath("en")),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: t.travelMetaTitle,
    description: t.travelMetaDescription,
    alternates: { canonical: travelPath(locale), languages },
    openGraph: {
      title: t.travelMetaTitle,
      description: t.travelMetaDescription,
      url: canonical,
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: t.travelMetaTitle,
      description: t.travelMetaDescription,
    },
  };
}

export function toolMetadata(locale: Locale, slug: string): Metadata {
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  const category = getCategoryById(tool.category);
  const title = `${tool.name} — ${category ? category.name[locale] + " | " : ""}Ekomko`;
  const description = `${tool.tagline[locale]}. ${tool.description[locale]}`;
  const canonical = absoluteUrl(toolPath(locale, slug));
  const languages = {
    en: absoluteUrl(toolPath("en", slug)),
    bg: absoluteUrl(toolPath("bg", slug)),
    "x-default": absoluteUrl(toolPath("en", slug)),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    keywords: tool.tags[locale],
    alternates: { canonical, languages },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}

/** Metadata for the informational and legal pages (About, Privacy, Terms). */
export function infoPageMetadata(page: InfoPageSlug, locale: Locale): Metadata {
  const content = getInfoPageContent(page, locale);
  const canonical = absoluteUrl(infoPagePath(locale, page));
  const languages = {
    en: absoluteUrl(infoPagePath("en", page)),
    bg: absoluteUrl(infoPagePath("bg", page)),
    "x-default": absoluteUrl(infoPagePath("en", page)),
  };

  return {
    metadataBase: new URL(SITE_URL),
    title: content.metaTitle,
    description: content.metaDescription,
    alternates: { canonical, languages },
    openGraph: {
      title: content.metaTitle,
      description: content.metaDescription,
      url: canonical,
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: {
      card: "summary",
      title: content.metaTitle,
      description: content.metaDescription,
    },
  };
}
