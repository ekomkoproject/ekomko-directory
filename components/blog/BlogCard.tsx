import Link from "next/link";
import type { Locale } from "@/lib/types";
import { blogPostPath } from "@/lib/blog-paths";
import type { BlogPostMeta } from "@/lib/blog";
import { formatBlogDate } from "@/lib/blog-i18n";
import { readingTimeLabel } from "@/lib/blog-i18n";

export default function BlogCard({ post, locale }: { post: BlogPostMeta; locale: Locale }) {
  const href = blogPostPath(locale, post.slug);
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-all hover:border-forest-700 hover:shadow-md">
      {post.coverImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverImage} alt="" loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
      )}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500">
          {post.category && (
            <span className="rounded-full border border-forest-100 bg-forest-50 px-2.5 py-0.5 font-medium text-forest-800">
              {post.category}
            </span>
          )}
          <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTimeLabel(post.readingTime, locale)}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold text-forest-900 group-hover:underline group-hover:underline-offset-2">
          <Link href={href} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{post.description}</p>
        {post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-gray-600">
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
