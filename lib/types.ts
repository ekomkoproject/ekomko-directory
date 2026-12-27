export type Locale = "en" | "bg";

export type Localized = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type Audience = "b2b" | "consumer" | "both";

export type Pricing = "free" | "freemium" | "paid" | "enterprise";

export interface Category {
  id: string;
  name: Localized;
}

export interface Tool {
  /** Unique, URL-safe identifier (lowercase, hyphens). Used in /tool/<slug> and /bg/tool/<slug>. */
  slug: string;
  name: string;
  /** Official website of the tool. */
  url: string;
  /** Optional affiliate (partner) link. When non-empty, the tool page's outbound links open it (rel="sponsored noopener noreferrer") instead of "url". */
  affiliateUrl?: string;
  /** Must match a Category id from the "categories" list. */
  category: string;
  audience: Audience;
  pricing: Pricing;
  aiPowered: boolean;
  /** Featured (paid priority) listing: pinned at the top of the directory with a "Featured" / "Препоръчан" badge and a DoFollow link to the official website. Defaults to false. */
  featured?: boolean;
  /** ISO date (YYYY-MM-DD) the tool was added to the directory. */
  addedAt: string;
  tagline: Localized;
  /** Short summary shown on the directory cards. */
  description: Localized;
  tags: LocalizedList;
  /** Optional detailed description for the tool page: 2–3 paragraphs per language. Falls back to "description". */
  fullDescription?: LocalizedList;
  /** Optional key benefits / features for the tool page: 5–6 bullet points per language. */
  features?: LocalizedList;
}

export interface ToolsDatabase {
  version: number;
  updatedAt: string;
  categories: Category[];
  tools: Tool[];
}
