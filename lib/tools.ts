import db from "@/data/tools.json";
import type { Category, ToolsDatabase } from "./types";

const database = db as ToolsDatabase;

export function getCategories(): Category[] {
  return database.categories;
}

export function getTools() {
  return [...database.tools].sort((a, b) => a.name.localeCompare(b.name));
}

export function getDatabaseMeta() {
  return { version: database.version, updatedAt: database.updatedAt };
}
