import db from "@/data/tools.json";
import type { Category, Tool, ToolsDatabase } from "./types";

const database = db as ToolsDatabase;

export function getCategories(): Category[] {
  return database.categories;
}

export function getTools(): Tool[] {
  return [...database.tools].sort((a, b) => a.name.localeCompare(b.name));
}

export function getToolBySlug(slug: string): Tool | undefined {
  return database.tools.find((tool) => tool.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return database.categories.find((category) => category.id === id);
}

/** Related tools: same category first, then tools with the same audience, then the rest. */
export function getRelatedTools(tool: Tool, limit = 3): Tool[] {
  const score = (other: Tool) =>
    (other.category === tool.category ? 2 : 0) + (other.audience === tool.audience ? 1 : 0);
  return database.tools
    .filter((other) => other.slug !== tool.slug)
    .map((other, index) => ({ other, index, score: score(other) }))
    .sort((a, b) => b.score - a.score || a.other.name.localeCompare(b.other.name))
    .slice(0, limit)
    .map((entry) => entry.other);
}

export function getDatabaseMeta() {
  return { version: database.version, updatedAt: database.updatedAt };
}
