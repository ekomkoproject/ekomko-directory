"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/lib/types";
import type { BlogPostMeta } from "@/lib/blog";
import { getBlogDictionary } from "@/lib/blog-i18n";
import BlogCard from "./BlogCard";

interface Props {
  posts: BlogPostMeta[];
  categories: string[];
  tags: string[];
  locale: Locale;
}

/** Blog index list with category and tag filters (client-side). */
export default function BlogList({ posts, categories, tags, locale }: Props) {
  const t = getBlogDictionary(locale);
  const [category, setCategory] = useState<string | null>(null);
  const [tag, setTag] = useState<string | null>(null);

  const visible = useMemo(
    () => posts.filter((post) => (!category || post.category === category) && (!tag || post.tags.includes(tag))),
    [posts, category, tag],
  );

  const chip = "rounded-full border px-3 py-1 text-sm font-medium transition-colors";
  const chipOn = "border-forest-900 bg-forest-900 text-white";
  const chipOff = "border-line bg-white text-gray-700 hover:border-forest-700 hover:text-forest-900";
  const filtered = Boolean(category || tag);

  if (posts.length === 0) {
    return <p className="rounded-2xl border border-line bg-mist p-6 text-gray-600">{t.empty}</p>;
  }

  return (
    <div>
      {(categories.length > 0 || tags.length > 0) && (
        <div className="space-y-4 rounded-2xl border border-line bg-mist p-5">
          {categories.length > 0 && (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.filterCategory}>
              <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{t.filterCategory}</span>
              <button type="button" onClick={() => setCategory(null)} aria-pressed={category === null} className={`${chip} ${category === null ? chipOn : chipOff}`}>
                {t.allCategories}
              </button>
              {categories.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setCategory(category === item ? null : item)}
                  aria-pressed={category === item}
                  className={`${chip} ${category === item ? chipOn : chipOff}`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
          {tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label={t.filterTags}>
              <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-gray-500">{t.filterTags}</span>
              {tags.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTag(tag === item ? null : item)}
                  aria-pressed={tag === item}
                  className={`${chip} ${tag === item ? chipOn : chipOff}`}
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <p className="mt-6 text-sm text-gray-600" aria-live="polite">
        {visible.length} {visible.length === 1 ? t.postsOne : t.postsMany}
      </p>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <BlogCard key={post.slug} post={post} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-line bg-white p-6 text-gray-600">
          <p>{t.noPosts}</p>
          {filtered && (
            <button
              type="button"
              onClick={() => {
                setCategory(null);
                setTag(null);
              }}
              className="mt-3 text-sm font-semibold text-forest-800 hover:underline"
            >
              {t.resetFilters}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
