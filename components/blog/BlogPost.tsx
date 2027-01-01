import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import type { Locale } from "@/lib/types";
import { absoluteUrl, blogPath, blogPostPath, homePath } from "@/lib/seo";
import {
  getAdjacentPosts,
  getRelatedToolsForPost,
  getTranslatedPost,
  type BlogPost as BlogPostData,
} from "@/lib/blog";
import { formatBlogDate, getBlogDictionary, readingTimeLabel } from "@/lib/blog-i18n";
import { getCategoryById } from "@/lib/tools";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import ToolCard from "@/components/ToolCard";
import { getMdxComponents } from "./mdx-components";
import CoverImage from "./CoverImage";

function Toc({ post, locale }: { post: BlogPostData; locale: Locale }) {
  const t = getBlogDictionary(locale);
  if (post.headings.length === 0) return null;
  return (
    <nav aria-label={t.toc} className="rounded-2xl border border-line bg-mist p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{t.toc}</p>
      <ol className="mt-3 space-y-1.5 text-sm">
        {post.headings.map((heading) => (
          <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
            <a href={`#${heading.id}`} className="text-gray-700 hover:text-forest-900 hover:underline">
              {heading.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default async function BlogPost({ post, locale }: { post: BlogPostData; locale: Locale }) {
  const t = getBlogDictionary(locale);
  const translated = getTranslatedPost(post);
  const { previous, next } = getAdjacentPosts(post);
  const related = getRelatedToolsForPost(post);
  const blog = blogPath(locale);
  const url = absoluteUrl(blogPostPath(locale, post.slug));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    inLanguage: locale,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: { "@type": "Organization", name: post.author, url: absoluteUrl(homePath("en")) },
    publisher: { "@type": "Organization", name: "Ekomko", url: absoluteUrl(homePath("en")) },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    ...(post.coverImage
      ? {
          image: [
            {
              "@type": "ImageObject",
              url: absoluteUrl(post.coverImageFallback ?? post.coverImage),
              contentUrl: absoluteUrl(post.coverImageFallback ?? post.coverImage),
              caption: post.coverImageAlt ?? post.title,
            },
          ],
        }
      : {}),
    ...(post.category ? { articleSection: post.category } : {}),
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.breadcrumbHome, item: absoluteUrl(homePath(locale)) },
      { "@type": "ListItem", position: 2, name: t.title, item: absoluteUrl(blog) },
      { "@type": "ListItem", position: 3, name: post.title, item: url },
    ],
  };

  const translatedHref = translated ? blogPostPath(translated.locale, translated.slug) : undefined;

  return (
    <>
      <Header locale={locale} />
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
        />

        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-600">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href={homePath(locale)} className="font-medium text-forest-800 hover:underline">
                    {t.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={blog} className="font-medium text-forest-800 hover:underline">
                    {t.title}
                  </Link>
                </li>
              </ol>
            </nav>
            {post.category && (
              <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-forest-700">{post.category}</p>
            )}
            <h1 className="mt-3 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-forest-900 sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">{post.description}</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-600">
              <span>
                {t.by} {post.author}
              </span>
              <span>
                {t.published}: <time dateTime={post.date}>{formatBlogDate(post.date, locale)}</time>
              </span>
              {post.updated && post.updated !== post.date && (
                <span>
                  {t.updated}: <time dateTime={post.updated}>{formatBlogDate(post.updated, locale)}</time>
                </span>
              )}
              <span>{readingTimeLabel(post.readingTime, locale)}</span>
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {translatedHref && translated ? (
                <Link
                  href={translatedHref}
                  hrefLang={translated.locale}
                  lang={translated.locale}
                  className="inline-flex items-center gap-2 rounded-lg border border-forest-700 bg-white px-3.5 py-2 text-sm font-semibold text-forest-900 transition-colors hover:bg-forest-50"
                >
                  <span className="rounded bg-forest-900 px-1.5 py-0.5 text-xs uppercase text-white">{translated.locale}</span>
                  {t.readInOtherLanguage}
                </Link>
              ) : (
                <span className="text-sm text-gray-500">{t.translationUnavailable}</span>
              )}
              {post.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2" aria-label={t.tagsLabel}>
                  {post.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line bg-white px-2.5 py-0.5 text-xs text-gray-600">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <CoverImage post={post} priority />
          </div>
        </section>

        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
          <article className="min-w-0 max-w-3xl">
            <details className="mb-8 rounded-2xl border border-line bg-mist p-4 lg:hidden">
              <summary className="cursor-pointer text-sm font-semibold text-forest-900">{t.toc}</summary>
              <ol className="mt-3 space-y-1.5 text-sm">
                {post.headings.map((heading) => (
                  <li key={heading.id} className={heading.level === 3 ? "pl-4" : ""}>
                    <a href={`#${heading.id}`} className="text-gray-700 hover:text-forest-900 hover:underline">
                      {heading.text}
                    </a>
                  </li>
                ))}
              </ol>
            </details>

            <MDXRemote
              source={post.content}
              components={getMdxComponents(locale)}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }}
            />

            {(previous || next) && (
              <nav aria-label={`${t.previousPost} / ${t.nextPost}`} className="mt-14 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
                {previous ? (
                  <Link
                    href={blogPostPath(locale, previous.slug)}
                    rel="prev"
                    className="rounded-2xl border border-line p-5 transition-colors hover:border-forest-700"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">← {t.previousPost}</span>
                    <span className="mt-1 block font-semibold text-forest-900">{previous.title}</span>
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link
                    href={blogPostPath(locale, next.slug)}
                    rel="next"
                    className="rounded-2xl border border-line p-5 text-right transition-colors hover:border-forest-700 sm:col-start-2"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">{t.nextPost} →</span>
                    <span className="mt-1 block font-semibold text-forest-900">{next.title}</span>
                  </Link>
                )}
              </nav>
            )}

            <p className="mt-8">
              <Link href={blog} className="text-sm font-semibold text-forest-800 hover:underline">
                ← {t.backToBlog}
              </Link>
            </p>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <Toc post={post} locale={locale} />
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <section className="border-t border-line bg-mist">
            <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
              <h2 className="text-2xl font-semibold tracking-tight text-forest-900">{t.relatedTools}</h2>
              <p className="mt-2 text-gray-600">{t.relatedToolsIntro}</p>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} category={getCategoryById(tool.category)} locale={locale} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
