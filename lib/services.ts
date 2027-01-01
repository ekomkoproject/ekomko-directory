import type { Category, Locale, Localized, Tool } from "./types";

/** Preferred order of region filter options. Only regions used by at least one service are shown. */
const knownRegions: { id: string; name: Localized }[] = [
  { id: "bulgaria", name: { en: "Bulgaria", bg: "България" } },
  { id: "balkans", name: { en: "Balkans", bg: "Балкани" } },
  { id: "europe", name: { en: "Europe", bg: "Европа" } },
  { id: "uk", name: { en: "UK", bg: "Великобритания" } },
  { id: "dach", name: { en: "DACH", bg: "DACH" } },
  { id: "north-america", name: { en: "North America", bg: "Северна Америка" } },
  { id: "worldwide", name: { en: "Worldwide", bg: "Целият свят" } },
];

export interface ServiceFilterOption {
  id: string;
  label: string;
  count: number;
}

export function regionLabel(region: string, locale: Locale): string {
  return knownRegions.find((r) => r.id === region)?.name[locale] ?? region;
}

function serviceRegions(tool: Tool): string[] {
  if (tool.type !== "service") return [];
  return [...new Set((tool.service?.regions ?? []).filter((r) => r.trim() !== ""))];
}

export function getRegionOptions(tools: readonly Tool[], locale: Locale): ServiceFilterOption[] {
  const counts = new Map<string, number>();
  for (const tool of tools) {
    for (const region of serviceRegions(tool)) counts.set(region, (counts.get(region) ?? 0) + 1);
  }
  const rank = (id: string) => {
    const index = knownRegions.findIndex((r) => r.id === id);
    return index === -1 ? knownRegions.length : index;
  };
  return [...counts.entries()]
    .map(([id, count]) => ({ id, label: regionLabel(id, locale), count }))
    .sort((a, b) => rank(a.id) - rank(b.id) || a.label.localeCompare(b.label));
}

export function toolHasRegion(tool: Tool, region: string): boolean {
  return serviceRegions(tool).includes(region);
}

/** Subgroups (travel categories) that contain at least one service. */
export function getSubgroupOptions(tools: readonly Tool[], categories: readonly Category[], locale: Locale): ServiceFilterOption[] {
  return categories
    .map((c) => ({
      id: c.id,
      label: c.name[locale],
      count: tools.filter((tool) => tool.type === "service" && tool.category === c.id).length,
    }))
    .filter((option) => option.count > 0);
}
