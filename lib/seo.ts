import type { Metadata } from "next";
import type { Locale } from "./types";
import { getCategoryById, getToolBySlug } from "./tools";

export const SITE_URL = "https://ekomko.com";

export function homePath(locale: Locale): string {
  return locale === "bg" ? "/bg" : "/";
}

export function toolPath(locale: Locale, slug: string): string {
  return locale === "bg" ? `/bg/tool/${slug}` : `/tool/${slug}`;
}

export function absoluteUrl(path: string): string {
  return path === "/" ? SITE_URL : `${SITE_URL}${path}`;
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
