import Link from "next/link";
import type { Category, Locale, Tool } from "@/lib/types";
import { getDictionary } from "@/lib/i18n";
import { toolPath } from "@/lib/seo";
import { isFeaturedTool, isHardwareTool, isServiceTool } from "@/lib/tool-links";
import { regionLabel } from "@/lib/services";

interface Props {
  tool: Tool;
  category?: Category;
  locale: Locale;
}

/**
 * The whole card is a single link to the tool's detail page.
 * No nested <a> elements: the official website link lives on the detail page.
 */
export default function ToolCard({ tool, category, locale }: Props) {
  const t = getDictionary(locale);
  const featured = isFeaturedTool(tool);

  return (
    <Link
      href={toolPath(locale, tool.slug)}
      className={`group flex h-full flex-col rounded-2xl border bg-white p-6 transition-all hover:shadow-md ${
        featured
          ? "border-forest-800 ring-1 ring-forest-800 hover:border-forest-900"
          : "border-line hover:border-forest-700"
      }`}
    >
      <article className="flex h-full flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-50 text-lg font-semibold text-forest-900"
            >
              {tool.name.charAt(0)}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-forest-900 group-hover:underline group-hover:underline-offset-2">
                {tool.name}
              </h3>
              {category && <p className="text-xs font-medium text-gray-500">{category.name[locale]}</p>}
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5">
            {featured && (
              <span className="inline-flex items-center gap-1 rounded-full bg-forest-800 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-white ring-1 ring-forest-950/10">
                <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                  <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9L12 2.5Z" />
                </svg>
                {t.featuredBadge}
              </span>
            )}
            {isHardwareTool(tool) && (
              <span className="inline-flex shrink-0 items-center rounded-full border border-forest-700 bg-white px-2.5 py-1 text-xs font-medium text-forest-800">
                {t.hardwareBadge}
              </span>
            )}
            {isServiceTool(tool) && (
              <span className="inline-flex shrink-0 items-center rounded-full border border-forest-700 bg-white px-2.5 py-1 text-xs font-medium text-forest-800">
                {t.travelBadge}
              </span>
            )}
            {tool.aiPowered && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-forest-900 px-2.5 py-1 text-xs font-medium text-white">
              <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                  <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.4L12 16l-1.8-5.6L4.5 9l5.7-1.4L12 2Zm7 12l.9 2.6 2.6.9-2.6.9L19 21l-.9-2.6-2.6-.9 2.6-.9L19 14Z" />
                </svg>
                {t.aiBadge}
              </span>
            )}
          </div>
        </div>

        <p className="mt-4 text-sm font-medium text-gray-800">{tool.tagline[locale]}</p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{tool.description[locale]}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-full border border-forest-100 bg-forest-50 px-2.5 py-0.5 text-xs font-medium text-forest-800">
            {t.audiences[tool.audience]}
          </span>
          <span className="rounded-full border border-line bg-mist px-2.5 py-0.5 text-xs font-medium text-gray-700">
            {isServiceTool(tool)
              ? (tool.service?.regions ?? []).map((region) => regionLabel(region, locale)).join(" · ")
              : t.pricingLabels[tool.pricing]}
          </span>
          {tool.tags[locale].slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-gray-500">
              {tag}
            </span>
          ))}
        </div>

        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-800 group-hover:text-forest-900">
          {t.viewDetails}
          <span className="sr-only"> — {tool.name}</span>
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </article>
    </Link>
  );
}
