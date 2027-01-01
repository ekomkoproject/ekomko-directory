import type { Metadata } from "next";
import type { Locale } from "./types";
import { SITE_URL, absoluteUrl, blogPath, blogPostPath, blogRssPath } from "./seo";
import { getBlogPost, getBlogPosts, getTranslatedPost } from "./blog";
import { getBlogDictionary } from "./blog-i18n";

function languageAlternates(en: string, bg: string) {
  return { en: absoluteUrl(en), bg: absoluteUrl(bg), "x-default": absoluteUrl(en) };
}

/** Metadata for /blog and /bg/blog. */
export function blogIndexMetadata(locale: Locale): Metadata {
  const t = getBlogDictionary(locale);
  const canonical = blogPath(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: t.metaTitle,
    description: t.metaDescription,
    alternates: {
      canonical,
      languages: languageAlternates(blogPath("en"), blogPath("bg")),
      types: { "application/rss+xml": absoluteUrl(blogRssPath(locale)) },
    },
    openGraph: {
      title: t.metaTitle,
      description: t.metaDescription,
      url: absoluteUrl(canonical),
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: locale === "bg" ? ["en_US"] : ["bg_BG"],
      type: "website",
    },
    twitter: { card: "summary", title: t.metaTitle, description: t.metaDescription },
  };
}

/** Metadata for a blog post, with hreflang alternates to its translation. */
export function blogPostMetadata(locale: Locale, slug: string): Metadata {
  const post = getBlogPost(locale, slug);
  if (!post) return { title: locale === "bg" ? "Статията не е намерена | Ekomko" : "Post not found | Ekomko" };
  const translated = getTranslatedPost(post);
  const canonical = blogPostPath(locale, slug);
  const title = `${post.title} | Ekomko`;

  const languages: Record<string, string> = { [locale]: absoluteUrl(canonical) };
  if (translated) languages[translated.locale] = absoluteUrl(blogPostPath(translated.locale, translated.slug));
  languages["x-default"] = locale === "en" ? absoluteUrl(canonical) : translated ? absoluteUrl(blogPostPath("en", translated.slug)) : absoluteUrl(canonical);

  // Social previews use the JPG version when available, for broader compatibility.
  const image = post.coverImage
    ? [{ url: absoluteUrl(post.coverImageFallback ?? post.coverImage), alt: post.coverImageAlt ?? post.title }]
    : undefined;

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: post.author }],
    alternates: {
      canonical,
      languages,
      types: { "application/rss+xml": absoluteUrl(blogRssPath(locale)) },
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: absoluteUrl(canonical),
      siteName: "Ekomko",
      locale: locale === "bg" ? "bg_BG" : "en_US",
      alternateLocale: translated ? (locale === "bg" ? ["en_US"] : ["bg_BG"]) : undefined,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [post.author],
      tags: post.tags,
      ...(image ? { images: image } : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: post.title,
      description: post.description,
      ...(image ? { images: image } : {}),
    },
  };
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RSS 2.0 feed of the blog posts in one language. */
export function buildBlogRss(locale: Locale): string {
  const t = getBlogDictionary(locale);
  const posts = getBlogPosts(locale);
  const items = posts
    .map((post) => {
      const url = absoluteUrl(blogPostPath(locale, post.slug));
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${url}</link>`,
        `      <guid isPermaLink="true">${url}</guid>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <pubDate>${new Date(post.date + "T00:00:00Z").toUTCString()}</pubDate>`,
        `      <dc:creator>${escapeXml(post.author)}</dc:creator>`,
        ...post.tags.map((tag) => `      <category>${escapeXml(tag)}</category>`),
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    "  <channel>",
    `    <title>${escapeXml(t.metaTitle)}</title>`,
    `    <link>${absoluteUrl(blogPath(locale))}</link>`,
    `    <description>${escapeXml(t.metaDescription)}</description>`,
    `    <language>${locale}</language>`,
    `    <atom:link href="${absoluteUrl(blogRssPath(locale))}" rel="self" type="application/rss+xml" />`,
    items,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
