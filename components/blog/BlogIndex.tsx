import Link from "next/link";
import type { Locale } from "@/lib/types";
import { blogRssPath } from "@/lib/seo";
import { getBlogCategories, getBlogPosts, getBlogTags } from "@/lib/blog";
import { getBlogDictionary } from "@/lib/blog-i18n";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import BlogList from "./BlogList";

export default function BlogIndex({ locale }: { locale: Locale }) {
  const t = getBlogDictionary(locale);
  const posts = getBlogPosts(locale).map(({ content: _content, headings: _headings, ...meta }) => meta);

  return (
    <>
      <Header locale={locale} />
      <main>
        <section className="border-b border-line bg-mist">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
            <p className="text-sm font-semibold uppercase tracking-wider text-forest-700">{t.eyebrow}</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight tracking-tight text-forest-900 sm:text-5xl">
              {t.title}
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">{t.intro}</p>
            <p className="mt-4 text-sm">
              <a href={blogRssPath(locale)} className="font-medium text-forest-800 hover:underline">
                {t.rss}
              </a>
            </p>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
            <h2 className="sr-only">{t.allPosts}</h2>
            <BlogList posts={posts} categories={getBlogCategories(locale)} tags={getBlogTags(locale)} locale={locale} />
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
