import Link from "next/link";
import type { Locale } from "@/lib/types";
import { blogPath } from "@/lib/seo";
import { getBlogPosts } from "@/lib/blog";
import { getBlogDictionary } from "@/lib/blog-i18n";
import BlogCard from "./BlogCard";

/** Latest blog posts strip for the home page. Renders nothing when there are no posts. */
export default function LatestPosts({ locale, limit = 3 }: { locale: Locale; limit?: number }) {
  const posts = getBlogPosts(locale).slice(0, limit);
  if (posts.length === 0) return null;
  const t = getBlogDictionary(locale);

  return (
    <section id="blog" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.homeLatestEyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-forest-900 sm:text-3xl">{t.homeLatestTitle}</h2>
            <p className="mt-2 text-gray-600">{t.homeLatestText}</p>
          </div>
          <Link
            href={blogPath(locale)}
            className="inline-flex shrink-0 items-center rounded-lg border border-forest-700 px-5 py-3 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50"
          >
            {t.homeLatestCta}
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
