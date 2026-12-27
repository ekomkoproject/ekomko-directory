import type { MetadataRoute } from "next";
import { absoluteUrl, homePath, toolPath } from "@/lib/seo";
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
