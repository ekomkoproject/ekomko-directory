import type { Locale } from "./types";

/** Client-safe blog URL helpers (no Node.js modules), shared by server and client components. */
export function blogPath(locale: Locale): string {
  return locale === "bg" ? "/bg/blog" : "/blog";
}

export function blogPostPath(locale: Locale, slug: string): string {
  return `${blogPath(locale)}/${slug}`;
}

export function blogRssPath(locale: Locale): string {
  return `${blogPath(locale)}/rss.xml`;
}
