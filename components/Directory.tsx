"use client";

import { useMemo, useState } from "react";
import type { Audience, Category, Locale, Pricing, Tool, ToolType } from "@/lib/types";
import { connectivityLabel, getConnectivityOptions, toolHasConnectivity } from "@/lib/connectivity";
import { getDictionary } from "@/lib/i18n";
import { getRegionOptions, getSubgroupOptions, regionLabel, toolHasRegion } from "@/lib/services";
import ToolCard from "./ToolCard";
import { getToolType, sortFeaturedFirst } from "@/lib/tool-links";

interface Props {
  tools: Tool[];
  categories: Category[];
  locale: Locale;
  /** Show the software/hardware type filter (default true). Hidden on the hardware-only section page. */
  showTypeFilter?: boolean;
  /** Hardware-only directory: always show the connectivity filter instead of the pricing filter. */
  hardwareOnly?: boolean;
  /** Service-only directory: always show the subgroup and region filters instead of the pricing and connectivity filters. */
  serviceOnly?: boolean;
}

const toolTypes: ToolType[] = ["software", "hardware", "service"];

const audiences: Audience[] = ["b2b", "consumer", "both"];
const pricingOptions: Pricing[] = ["free", "freemium", "paid", "enterprise"];

function normalize(value: string) {
  return value.toLocaleLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

export default function Directory({ tools, categories, locale, showTypeFilter = true, hardwareOnly = false, serviceOnly = false }: Props) {
  const t = getDictionary(locale);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [audience, setAudience] = useState<"all" | Audience>("all");
  const [pricing, setPricing] = useState<"all" | Pricing>("all");
  const [aiOnly, setAiOnly] = useState(false);
  const [type, setType] = useState<"all" | ToolType>("all");
  const [connectivity, setConnectivity] = useState("all");
  const [region, setRegion] = useState("all");
  const useServiceFilter = serviceOnly || type === "service";
  const useConnectivityFilter = !useServiceFilter && (hardwareOnly || type === "hardware");
  const connectivityOptions = useMemo(() => getConnectivityOptions(tools), [tools]);
  const regionOptions = useMemo(() => getRegionOptions(tools, locale), [tools, locale]);
  const subgroupOptions = useMemo(() => getSubgroupOptions(tools, categories, locale), [tools, categories, locale]);

  function changeType(next: "all" | ToolType) {
    setType(next);
    setRegion("all");
    if (next === "service") {
      setPricing("all");
      setConnectivity("all");
      if (category !== "all" && !subgroupOptions.some((option) => option.id === category)) setCategory("all");
      return;
    }
    if (hardwareOnly || next === "hardware") setPricing("all");
    else setConnectivity("all");
  }

  const categoryById = useMemo(() => new Map(categories.map((c) => [c.id, c])), [categories]);

  const filtered = useMemo(() => {
    const q = normalize(query.trim());
    return sortFeaturedFirst(tools.filter((tool) => {
      if (category !== "all" && tool.category !== category) return false;
      // "Both" tools serve B2B and consumers, so they appear under either audience filter.
      if (audience !== "all" && tool.audience !== audience && tool.audience !== "both") return false;
      if (!useConnectivityFilter && !useServiceFilter && pricing !== "all" && tool.pricing !== pricing) return false;
      if (useServiceFilter && region !== "all" && !toolHasRegion(tool, region)) return false;
      if (useConnectivityFilter && connectivity !== "all" && !toolHasConnectivity(tool, connectivity)) return false;
      if (aiOnly && !tool.aiPowered) return false;
      if (type !== "all" && getToolType(tool) !== type) return false;
      if (!q) return true;
      const cat = categoryById.get(tool.category);
      const haystack = normalize(
        [
          tool.name,
          tool.tagline.en,
          tool.tagline.bg,
          tool.description.en,
          tool.description.bg,
          ...(tool.fullDescription?.en ?? []),
          ...(tool.fullDescription?.bg ?? []),
          ...(tool.features?.en ?? []),
          ...(tool.features?.bg ?? []),
          ...(tool.measures?.en ?? []),
          ...(tool.measures?.bg ?? []),
          ...(tool.connectivity ?? []),
          ...(tool.connectivity ?? []).map((value) => connectivityLabel(value, locale)),
          tool.service?.sustainability.en ?? "",
          tool.service?.sustainability.bg ?? "",
          ...(tool.service?.regions ?? []).flatMap((r) => [regionLabel(r, "en"), regionLabel(r, "bg")]),
          cat?.name.en ?? "",
          cat?.name.bg ?? "",
          ...tool.tags.en,
          ...tool.tags.bg,
        ].join(" "),
      );
      return q.split(/\s+/).every((word) => haystack.includes(word));
    }));
  }, [tools, query, category, audience, pricing, aiOnly, type, connectivity, region, useConnectivityFilter, useServiceFilter, locale, categoryById]);

  const hasFilters = query !== "" || category !== "all" || audience !== "all" || pricing !== "all" || aiOnly || type !== "all" || connectivity !== "all" || region !== "all";

  function reset() {
    setQuery("");
    setCategory("all");
    setAudience("all");
    setPricing("all");
    setAiOnly(false);
    setType("all");
    setConnectivity("all");
    setRegion("all");
  }

  const selectClass =
    "w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-gray-800 focus:border-forest-700";
  const labelClass = "mb-1.5 block text-xs font-semibold uppercase tracking-wide text-gray-500";

  return (
    <div>
      <div className="rounded-2xl border border-line bg-mist p-4 sm:p-6">
        <div className="relative">
          <label htmlFor="tool-search" className="sr-only">
            {t.searchLabel}
          </label>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            id="tool-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={useServiceFilter ? t.travelSearchPlaceholder : t.searchPlaceholder}
            autoComplete="off"
            className="w-full rounded-xl border border-line bg-white py-3 pl-12 pr-4 text-base text-gray-900 placeholder:text-gray-400 focus:border-forest-700"
          />
        </div>

        <div className={`mt-4 grid gap-4 sm:grid-cols-2 ${showTypeFilter ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {showTypeFilter && (
            <div>
              <label htmlFor="filter-type" className={labelClass}>
                {t.typeLabel}
              </label>
              <select
                id="filter-type"
                value={type}
                onChange={(e) => changeType(e.target.value as "all" | ToolType)}
                className={selectClass}
              >
                <option value="all">{t.allTypes}</option>
                {toolTypes.map((option) => (
                  <option key={option} value={option}>
                    {option === "hardware" ? t.typeHardware : option === "service" ? t.typeService : t.typeSoftware}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label htmlFor="filter-category" className={labelClass}>
              {useServiceFilter ? t.subgroupFilter : t.category}
            </label>
            <select
              id="filter-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className={selectClass}
            >
              <option value="all">{useServiceFilter ? t.allSubgroups : t.allCategories}</option>
              {useServiceFilter
                ? subgroupOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label} ({option.count})
                    </option>
                  ))
                : categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name[locale]}
                    </option>
                  ))}
            </select>
          </div>
          <div>
            <label htmlFor="filter-audience" className={labelClass}>
              {t.audience}
            </label>
            <select
              id="filter-audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value as "all" | Audience)}
              className={selectClass}
            >
              <option value="all">{t.allAudiences}</option>
              {audiences.map((a) => (
                <option key={a} value={a}>
                  {t.audiences[a]}
                </option>
              ))}
            </select>
          </div>
          {useServiceFilter ? (
            <div>
              <label htmlFor="filter-region" className={labelClass}>
                {t.regionFilter}
              </label>
              <select
                id="filter-region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={selectClass}
              >
                <option value="all">{t.allRegions}</option>
                {regionOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label} ({option.count})
                  </option>
                ))}
              </select>
            </div>
          ) : useConnectivityFilter ? (
            <div>
              <label htmlFor="filter-connectivity" className={labelClass}>
                {t.connectivityFilter}
              </label>
              <select
                id="filter-connectivity"
                value={connectivity}
                onChange={(e) => setConnectivity(e.target.value)}
                className={selectClass}
              >
                <option value="all">{t.allConnectivity}</option>
                {connectivityOptions.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label} ({option.count})
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div>
              <label htmlFor="filter-pricing" className={labelClass}>
                {t.pricing}
              </label>
              <select
                id="filter-pricing"
                value={pricing}
                onChange={(e) => setPricing(e.target.value as "all" | Pricing)}
                className={selectClass}
              >
                <option value="all">{t.allPricing}</option>
                {pricingOptions.map((p) => (
                  <option key={p} value={p}>
                    {t.pricingLabels[p]}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-white px-3 py-2 text-sm text-gray-800">
              <input
                type="checkbox"
                checked={aiOnly}
                onChange={(e) => setAiOnly(e.target.checked)}
                className="h-4 w-4 accent-forest-800"
              />
              {t.aiOnly}
            </label>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" aria-label={useServiceFilter ? t.subgroupFilter : t.category}>
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={category === "all"}
            className={`rounded-full border px-3 py-1 text-sm transition-colors ${
              category === "all"
                ? "border-forest-900 bg-forest-900 text-white"
                : "border-line bg-white text-gray-700 hover:border-forest-700"
            }`}
          >
            {useServiceFilter ? t.allSubgroups : t.allCategories}
          </button>
          {(useServiceFilter
            ? categories.filter((c) => subgroupOptions.some((option) => option.id === c.id))
            : categories).map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCategory(c.id)}
              aria-pressed={category === c.id}
              className={`rounded-full border px-3 py-1 text-sm transition-colors ${
                category === c.id
                  ? "border-forest-900 bg-forest-900 text-white"
                  : "border-line bg-white text-gray-700 hover:border-forest-700"
              }`}
            >
              {c.name[locale]}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-sm text-gray-600" aria-live="polite">
          <span className="font-semibold text-forest-900">{filtered.length}</span>{" "}
          {useServiceFilter ? (filtered.length === 1 ? t.travelResultsOne : t.travelResultsMany) : filtered.length === 1 ? t.resultsOne : t.resultsMany}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={reset}
            className="text-sm font-medium text-forest-800 underline-offset-2 hover:underline"
          >
            {t.reset}
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} category={categoryById.get(tool.category)} locale={locale} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-line bg-mist p-10 text-center">
          <p className="font-semibold text-forest-900">{t.noResultsTitle}</p>
          <p className="mt-1 text-sm text-gray-600">{t.noResultsText}</p>
        </div>
      )}
    </div>
  );
}
