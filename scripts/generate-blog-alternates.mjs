// Generates lib/blog-alternates.json: path pairs for the header language switcher on blog pages,
// so /blog/<en-slug> and /bg/blog/<bg-slug> point to each other even when the translated slug differs.
// Runs automatically before "next dev" and "next build" (see package.json). Uses gray-matter only.
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const root = process.cwd();
const blogDir = path.join(root, "content", "blog");

function readPosts(locale) {
  const dir = path.join(blogDir, locale);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data } = matter(fs.readFileSync(path.join(dir, file), "utf8"));
      const translationSlug = typeof data.translationSlug === "string" && data.translationSlug.trim() ? data.translationSlug.trim() : undefined;
      return { locale, slug: file.replace(/\.mdx$/, ""), translationSlug };
    });
}

const posts = { en: readPosts("en"), bg: readPosts("bg") };
const postPath = (locale, slug) => (locale === "bg" ? `/bg/blog/${slug}` : `/blog/${slug}`);

function findTranslation(post) {
  const other = post.locale === "bg" ? "en" : "bg";
  const candidates = posts[other];
  if (post.translationSlug) return candidates.find((c) => c.slug === post.translationSlug);
  return candidates.find((c) => c.slug === post.slug || c.translationSlug === post.slug);
}

const map = {
  "/blog": { en: "/blog", bg: "/bg/blog" },
  "/bg/blog": { en: "/blog", bg: "/bg/blog" },
};

for (const locale of ["en", "bg"]) {
  for (const post of posts[locale]) {
    const translated = findTranslation(post);
    const own = postPath(locale, post.slug);
    const other = translated ? postPath(translated.locale, translated.slug) : locale === "en" ? "/bg/blog" : "/blog";
    map[own] = locale === "en" ? { en: own, bg: other } : { en: other, bg: own };
  }
}

const out = path.join(root, "lib", "blog-alternates.json");
const json = JSON.stringify(map, null, 2) + "\n";
if (!fs.existsSync(out) || fs.readFileSync(out, "utf8") !== json) fs.writeFileSync(out, json);
console.log(`blog alternates: ${Object.keys(map).length} paths -> lib/blog-alternates.json`);
