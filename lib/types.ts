export type Locale = "en" | "bg";

export type Localized = Record<Locale, string>;

export type Audience = "b2b" | "consumer" | "both";

export type Pricing = "free" | "freemium" | "paid" | "enterprise";

export interface Category {
  id: string;
  name: Localized;
}

export interface Tool {
  /** Unique, URL-safe identifier (lowercase, hyphens). */
  slug: string;
  name: string;
  url: string;
  /** Must match a Category id from the "categories" list. */
  category: string;
  audience: Audience;
  pricing: Pricing;
  aiPowered: boolean;
  /** ISO date (YYYY-MM-DD) the tool was added to the directory. */
  addedAt: string;
  tagline: Localized;
  description: Localized;
  tags: Record<Locale, string[]>;
}

export interface ToolsDatabase {
  version: number;
  updatedAt: string;
  categories: Category[];
  tools: Tool[];
}
