import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { Locale } from "@/lib/types";
import { getCategoryById, getToolBySlug } from "@/lib/tools";
import { getBlogDictionary } from "@/lib/blog-i18n";
import ToolCard from "@/components/ToolCard";

type CalloutType = "note" | "tip" | "warning";

const calloutStyles: Record<CalloutType, string> = {
  note: "border-forest-700 bg-forest-50",
  tip: "border-forest-600 bg-mist",
  warning: "border-amber-500 bg-amber-50",
};

/** Highlighted box. Usage: <Callout type="tip" title="Optional">…</Callout> (alias: <Note>). */
export function Callout({
  type = "note",
  title,
  locale = "en",
  children,
}: {
  type?: CalloutType;
  title?: string;
  locale?: Locale;
  children: ReactNode;
}) {
  const t = getBlogDictionary(locale);
  const kind: CalloutType = type in calloutStyles ? type : "note";
  return (
    <aside className={`not-prose my-6 rounded-xl border-l-4 px-5 py-4 ${calloutStyles[kind]}`}>
      <p className="text-xs font-semibold uppercase tracking-wide text-forest-800">{title ?? t[kind]}</p>
      <div className="mt-1.5 text-[0.95rem] leading-relaxed text-gray-700 [&>p]:mt-2 [&>p:first-child]:mt-0 [&>ul]:mt-2 [&>ul]:list-disc [&>ul]:pl-5">
        {children}
      </div>
    </aside>
  );
}

/** Scrollable wrapper so Markdown tables stay readable on small screens. */
function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table {...props} className="w-full min-w-[36rem] border-collapse text-left text-sm" />
    </div>
  );
}

function Th(props: ComponentPropsWithoutRef<"th">) {
  return <th {...props} className="border-b border-line bg-forest-50 px-4 py-3 font-semibold text-forest-900" />;
}

function Td(props: ComponentPropsWithoutRef<"td">) {
  return <td {...props} className="border-b border-line px-4 py-3 align-top text-gray-700" />;
}

/** Image with an optional caption. Usage: <Figure src="/blog/example.jpg" alt="…" caption="…" /> */
export function Figure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption?: string;
  width?: number;
  height?: number;
}) {
  return (
    <figure className="my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        className="h-auto w-full rounded-xl border border-line"
      />
      {caption && <figcaption className="mt-2 text-center text-sm text-gray-500">{caption}</figcaption>}
    </figure>
  );
}

/** Embeds an existing directory entry by slug. Usage: <ToolCard slug="sensecap-s2104" /> */
export function BlogToolCard({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const tool = getToolBySlug(slug);
  if (!tool) {
    if (process.env.NODE_ENV !== "production") {
      throw new Error(`<ToolCard slug="${slug}" />: no directory entry with this slug.`);
    }
    return null;
  }
  return (
    <div className="not-prose my-6 max-w-xl">
      <ToolCard tool={tool} category={getCategoryById(tool.category)} locale={locale} />
    </div>
  );
}

function Anchor({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  const external = /^https?:\/\//.test(href);
  const className = "font-medium text-forest-800 underline decoration-forest-100 underline-offset-2 hover:text-forest-900 hover:decoration-forest-700";
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} {...rest}>
      {children}
    </Link>
  );
}

/** Component map passed to MDXRemote for posts of the given locale. */
export function getMdxComponents(locale: Locale) {
  const CalloutLocalized = (props: { type?: CalloutType; title?: string; children: ReactNode }) => (
    <Callout {...props} locale={locale} />
  );
  return {
    Callout: CalloutLocalized,
    Note: CalloutLocalized,
    Figure,
    ToolCard: (props: { slug: string }) => <BlogToolCard {...props} locale={locale} />,
    table: Table,
    th: Th,
    td: Td,
    a: Anchor,
    h2: (props: ComponentPropsWithoutRef<"h2">) => (
      <h2 {...props} className="mt-12 scroll-mt-24 text-2xl font-semibold tracking-tight text-forest-900" />
    ),
    h3: (props: ComponentPropsWithoutRef<"h3">) => (
      <h3 {...props} className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight text-forest-900" />
    ),
    h4: (props: ComponentPropsWithoutRef<"h4">) => (
      <h4 {...props} className="mt-6 scroll-mt-24 text-lg font-semibold text-forest-900" />
    ),
    p: (props: ComponentPropsWithoutRef<"p">) => <p {...props} className="mt-4 leading-relaxed text-gray-700" />,
    ul: (props: ComponentPropsWithoutRef<"ul">) => (
      <ul {...props} className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-gray-700" />
    ),
    ol: (props: ComponentPropsWithoutRef<"ol">) => (
      <ol {...props} className="mt-4 list-decimal space-y-2 pl-6 leading-relaxed text-gray-700" />
    ),
    li: (props: ComponentPropsWithoutRef<"li">) => <li {...props} className="pl-1" />,
    blockquote: (props: ComponentPropsWithoutRef<"blockquote">) => (
      <blockquote {...props} className="mt-6 border-l-4 border-forest-100 pl-4 italic text-gray-600" />
    ),
    hr: (props: ComponentPropsWithoutRef<"hr">) => <hr {...props} className="my-10 border-line" />,
    strong: (props: ComponentPropsWithoutRef<"strong">) => <strong {...props} className="font-semibold text-gray-900" />,
    img: (props: ComponentPropsWithoutRef<"img">) => (
      // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
      <img {...props} loading="lazy" decoding="async" className="my-6 h-auto w-full rounded-xl border border-line" />
    ),
  };
}
