import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import type { Locale, Tool } from "./types";
import { getToolBySlug } from "./tools";

/**
 * Blog content lives in content/blog/<locale>/<slug>.mdx.
 * Frontmatter is parsed with gray-matter; the MDX body is rendered by next-mdx-remote (RSC).
 */

export interface BlogPostMeta {
  locale: Locale;
  slug: string;
  title: string;
  description: string;
  /** ISO date YYYY-MM-DD. */
  date: string;
  /** ISO date YYYY-MM-DD, only when the post was revised after publication. */
  updated?: string;
  /** Optional tie-breaker for posts with the same date: higher values come first. */
  sequence: number;
  author: string;
  tags: string[];
  category: string;
  coverImage?: string;
  coverImageAlt?: string;
  /** Automatically detected companion WebP and JPG files for the cover image. */
  coverImageWebp?: string;
  coverImageFallback?: string;
  /** Computed from the body text. */
  readingTime: number;
  /** Slug of the same post in the other language, if a translation exists. */
  translationSlug?: string;
  /** Slugs of directory entries shown in the "Related tools" block. */
  relatedTools: string[];
}

export interface BlogPost extends BlogPostMeta {
  content: string;
  headings: TocHeading[];
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export const DEFAULT_AUTHOR = "ekomko team";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");
const WORDS_PER_MINUTE = 200;

function toIsoDate(value: unknown, label: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }
  throw new Error(`${label} must be a date in YYYY-MM-DD format.`);
}

function optionalString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function stringList(value: unknown, label: string): string[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || !value.every((item) => typeof item === "string")) {
    throw new Error(`${label} must be a list of strings.`);
  }
  return value.map((item) => item.trim()).filter(Boolean);
}

/** Plain text of an MDX body, used for word counts and reading time. */
export function mdxToPlainText(source: string): string {
  return source
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/[#>*_|`~-]+/g, " ");
}

export function countWords(source: string): number {
  return mdxToPlainText(source)
    .split(/\s+/)
    .filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}

/** Strip inline Markdown so heading text matches what rehype-slug sees in the rendered HTML. */
function headingText(raw: string): string {
  return raw
    .replace(/\s+#+$/, "")
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .trim();
}

/** Table of contents from the h2 and h3 headings, with ids matching rehype-slug. */
export function extractHeadings(source: string): TocHeading[] {
  const slugger = new GithubSlugger();
  const headings: TocHeading[] = [];
  let inFence = false;
  for (const line of source.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;
    const match = /^(#{1,6})\s+(.+)$/.exec(line);
    if (!match) continue;
    const text = headingText(match[2]);
    const id = slugger.slug(text);
    if (match[1].length === 2 || match[1].length === 3) {
      headings.push({ id, text, level: match[1].length as 2 | 3 });
    }
  }
  return headings;
}

function readPost(locale: Locale, file: string): BlogPost {
  const slug = file.replace(/\.mdx$/, "");
  const label = `content/blog/${locale}/${file}`;
  const raw = fs.readFileSync(path.join(BLOG_DIR, locale, file), "utf8");
  const { data, content } = matter(raw);

  const title = optionalString(data.title);
  const description = optionalString(data.description);
  if (!title) throw new Error(`${label}: frontmatter "title" is required.`);
  if (!description) throw new Error(`${label}: frontmatter "description" is required.`);
  if (data.date === undefined) throw new Error(`${label}: frontmatter "date" is required.`);

  const relatedTools = stringList(data.relatedTools, `${label}: "relatedTools"`);
  for (const toolSlug of relatedTools) {
    if (!getToolBySlug(toolSlug)) {
      throw new Error(`${label}: relatedTools contains unknown directory slug "${toolSlug}".`);
    }
  }

  const coverImage = optionalString(data.coverImage);
  const companion = (ext: string): string | undefined => {
    if (!coverImage || !coverImage.startsWith("/") || !/\.(webp|jpe?g)$/i.test(coverImage)) return undefined;
    const candidate = coverImage.replace(/\.(webp|jpe?g)$/i, ext);
    return fs.existsSync(path.join(process.cwd(), "public", candidate)) ? candidate : undefined;
  };

  return {
    locale,
    slug,
    title,
    description,
    date: toIsoDate(data.date, `${label}: "date"`),
    updated: data.updated === undefined || data.updated === null ? undefined : toIsoDate(data.updated, `${label}: "updated"`),
    sequence: typeof data.sequence === "number" && Number.isFinite(data.sequence) ? data.sequence : 0,
    author: optionalString(data.author) ?? DEFAULT_AUTHOR,
    tags: stringList(data.tags, `${label}: "tags"`),
    category: optionalString(data.category) ?? "",
    coverImage,
    coverImageAlt: optionalString(data.coverImageAlt),
    coverImageWebp: companion(".webp"),
    coverImageFallback: companion(".jpg"),
    readingTime: Math.max(1, Math.round(countWords(content) / WORDS_PER_MINUTE)),
    translationSlug: optionalString(data.translationSlug),
    relatedTools,
    content,
    headings: extractHeadings(content),
  };
}

const cache = new Map<Locale, BlogPost[]>();

/** All posts of a locale, newest first. */
export function getBlogPosts(locale: Locale): BlogPost[] {
  const cached = cache.get(locale);
  if (cached && process.env.NODE_ENV === "production") return cached;
  const dir = path.join(BLOG_DIR, locale);
  const posts = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((file) => file.endsWith(".mdx"))
        .map((file) => readPost(locale, file))
        .sort((a, b) => b.date.localeCompare(a.date) || b.sequence - a.sequence || a.title.localeCompare(b.title))
    : [];
  cache.set(locale, posts);
  return posts;
}

export function getBlogPost(locale: Locale, slug: string): BlogPost | undefined {
  return getBlogPosts(locale).find((post) => post.slug === slug);
}

function otherLocale(locale: Locale): Locale {
  return locale === "bg" ? "en" : "bg";
}

/**
 * The translated version of a post. Uses "translationSlug" when set; otherwise looks for a post
 * in the other language with the same slug or one whose translationSlug points back to this post.
 */
export function getTranslatedPost(post: BlogPostMeta): BlogPost | undefined {
  const others = getBlogPosts(otherLocale(post.locale));
  if (post.translationSlug) return others.find((other) => other.slug === post.translationSlug);
  return others.find((other) => other.slug === post.slug || other.translationSlug === post.slug);
}

/** Previous (older) and next (newer) posts in the same language. */
export function getAdjacentPosts(post: BlogPostMeta): { previous?: BlogPost; next?: BlogPost } {
  const posts = getBlogPosts(post.locale);
  const index = posts.findIndex((item) => item.slug === post.slug);
  if (index === -1) return {};
  return { previous: posts[index + 1], next: posts[index - 1] };
}

export function getRelatedToolsForPost(post: BlogPostMeta): Tool[] {
  return post.relatedTools.map((slug) => getToolBySlug(slug)).filter((tool): tool is Tool => Boolean(tool));
}

export function getBlogCategories(locale: Locale): string[] {
  return [...new Set(getBlogPosts(locale).map((post) => post.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
}

export function getBlogTags(locale: Locale): string[] {
  return [...new Set(getBlogPosts(locale).flatMap((post) => post.tags))].sort((a, b) => a.localeCompare(b));
}
