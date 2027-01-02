import db from "@/data/tools.json";
import type { Category, Tool, ToolsDatabase } from "./types";
import { isHardwareTool, isServiceTool, sortFeaturedFirst, validateToolFields } from "./tool-links";

validateToolFields(db);

const source = db as ToolsDatabase;

/** Public data only: internal partner-program notes must not be sent to the browser. */
const database: ToolsDatabase = {
  ...source,
  tools: source.tools.map((tool) => {
    const publicTool = { ...tool };
    delete publicTool.affiliateProgram;
    // The Bioevibul shop link is only for Bulgarian listing pages; keep it out of lists sent to the browser.
    delete publicTool.bgShopUrl;
    return publicTool;
  }),
};

/** Categories that currently contain at least one listing. Empty categories reappear automatically when listings are added. */
export function getCategories(): Category[] {
  return database.categories.filter((category) =>
    database.tools.some((tool) => tool.category === category.id),
  );
}

/**
 * All tools sorted alphabetically by name, with featured tools always pinned at the top.
 * The alphabetical order is preserved within the featured and non-featured groups.
 */
export function getTools(): Tool[] {
  return sortFeaturedFirst([...database.tools].sort((a, b) => a.name.localeCompare(b.name)));
}

/** Hardware listings (smart sensors and IoT devices), in the same order as getTools(). */
export function getHardwareTools(): Tool[] {
  return getTools().filter(isHardwareTool);
}

/** Service listings (eco stays and green travel), in the same order as getTools(). */
export function getServiceTools(): Tool[] {
  return getTools().filter(isServiceTool);
}

/** Categories that contain at least one of the given tools. */
export function getCategoriesForTools(tools: readonly Tool[]): Category[] {
  const used = new Set(tools.map((tool) => tool.category));
  return database.categories.filter((category) => used.has(category.id));
}

export function getToolBySlug(slug: string): Tool | undefined {
  return database.tools.find((tool) => tool.slug === slug);
}

/** Bioevibul shop URL for the Bulgarian "Купи в България" button, if the listing has one. */
export function getBgShopUrl(slug: string): string | undefined {
  const url = source.tools.find((tool) => tool.slug === slug)?.bgShopUrl;
  return typeof url === "string" && url.trim() !== "" ? url : undefined;
}

export function getCategoryById(id: string): Category | undefined {
  return database.categories.find((category) => category.id === id);
}

/** Related tools: selected by same category first, then same audience, then the rest. Featured tools are shown first among the selected tools. */
export function getRelatedTools(tool: Tool, limit = 3): Tool[] {
  const score = (other: Tool) =>
    (other.category === tool.category ? 2 : 0) + (other.audience === tool.audience ? 1 : 0);
  const related = database.tools
    .filter((other) => other.slug !== tool.slug && isServiceTool(other) === isServiceTool(tool))
    .map((other, index) => ({ other, index, score: score(other) }))
    .sort((a, b) => b.score - a.score || a.other.name.localeCompare(b.other.name))
    .slice(0, limit)
    .map((entry) => entry.other);
  return sortFeaturedFirst(related);
}

export function getDatabaseMeta() {
  return { version: database.version, updatedAt: database.updatedAt };
}
