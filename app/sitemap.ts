import type { MetadataRoute } from "next";
import { absoluteUrl, hardwarePath, travelPath, homePath, infoPagePath, submitPath, toolPath, type InfoPageSlug } from "@/lib/seo";
import { getDatabaseMeta, getTools } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const { updatedAt } = getDatabaseMeta();

  const homeLanguages = {
    en: absoluteUrl(homePath("en")),
    bg: absoluteUrl(homePath("bg")),
    "x-default": absoluteUrl(homePath("en")),
  };

  const entries: MetadataRoute.Sitemap = (["en", "bg"] as const).map((locale) => ({
    url: absoluteUrl(homePath(locale)),
    lastModified: new Date(updatedAt),
    changeFrequency: "daily",
    priority: locale === "en" ? 1 : 0.9,
    alternates: { languages: homeLanguages },
  }));

  const submitLanguages = {
    en: absoluteUrl(submitPath("en")),
    bg: absoluteUrl(submitPath("bg")),
    "x-default": absoluteUrl(submitPath("en")),
  };

  for (const locale of ["en", "bg"] as const) {
    entries.push({
      url: absoluteUrl(submitPath(locale)),
      lastModified: new Date(updatedAt),
      changeFrequency: "monthly",
      priority: 0.6,
      alternates: { languages: submitLanguages },
    });
  }

  const hardwareLanguages = {
    en: absoluteUrl(hardwarePath("en")),
    bg: absoluteUrl(hardwarePath("bg")),
    "x-default": absoluteUrl(hardwarePath("en")),
  };

  for (const locale of ["en", "bg"] as const) {
    entries.push({
      url: absoluteUrl(hardwarePath(locale)),
      lastModified: new Date(updatedAt),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: hardwareLanguages },
    });
  }

  const travelLanguages = {
    en: absoluteUrl(travelPath("en")),
    bg: absoluteUrl(travelPath("bg")),
    "x-default": absoluteUrl(travelPath("en")),
  };

  for (const locale of ["en", "bg"] as const) {
    entries.push({
      url: absoluteUrl(travelPath(locale)),
      lastModified: new Date(updatedAt),
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: travelLanguages },
    });
  }

  for (const page of ["about", "privacy", "terms"] as InfoPageSlug[]) {
    const languages = {
      en: absoluteUrl(infoPagePath("en", page)),
      bg: absoluteUrl(infoPagePath("bg", page)),
      "x-default": absoluteUrl(infoPagePath("en", page)),
    };
    for (const locale of ["en", "bg"] as const) {
      entries.push({
        url: absoluteUrl(infoPagePath(locale, page)),
        lastModified: new Date(updatedAt),
        changeFrequency: "yearly",
        priority: 0.4,
        alternates: { languages },
      });
    }
  }

  for (const tool of getTools()) {
    const languages = {
      en: absoluteUrl(toolPath("en", tool.slug)),
      bg: absoluteUrl(toolPath("bg", tool.slug)),
      "x-default": absoluteUrl(toolPath("en", tool.slug)),
    };
    for (const locale of ["en", "bg"] as const) {
      entries.push({
        url: absoluteUrl(toolPath(locale, tool.slug)),
        lastModified: new Date(tool.addedAt),
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: { languages },
      });
    }
  }

  return entries;
}
