export type Locale = "en" | "bg";

export type Localized = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type Audience = "b2b" | "consumer" | "both";

export type Pricing = "free" | "freemium" | "paid" | "enterprise";

export type ToolType = "software" | "hardware" | "service";

export interface Category {
  id: string;
  name: Localized;
}

export interface Tool {
  /** Unique, URL-safe identifier (lowercase, hyphens). Used in /tool/<slug> and /bg/tool/<slug>. */
  slug: string;
  name: string;
  /** Optional listing type: "software" (default when omitted), "hardware" (smart sensors and IoT devices) or "service" (eco stays and green travel). */
  type?: ToolType;
  /** Official website of the tool. */
  url: string;
  /** Optional affiliate (partner) link. When non-empty, outbound links open it unchanged. Otherwise they open "url" with UTM parameters. */
  affiliateUrl?: string;
  /** Optional: true marks outbound links rel="nofollow sponsored"; false or omitted uses rel="noopener noreferrer". */
  isSponsored?: boolean;
  /** Optional featured listing: pinned at the top of tool lists with a "Featured" / "Препоръчан" badge. Defaults to false. */
  isFeatured?: boolean;
  /** Must match a Category id from the "categories" list. */
  category: string;
  audience: Audience;
  pricing: Pricing;
  aiPowered: boolean;
  /** @deprecated Legacy featured flag. Use isFeatured instead; this is used only when isFeatured is omitted. */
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
  /** Hardware only: measured parameters, localized. */
  measures?: LocalizedList;
  /** Hardware only: connectivity standards, e.g. "Wi-Fi", "Matter", "Bluetooth", "RF (Aranet sub-GHz)". Mapped to filter groups in lib/connectivity.ts. */
  connectivity?: string[];
  /** Hardware only: power source, localized, e.g. "Battery" / "Батерия". */
  power?: Localized;
  /**
   * Optional Bioevibul product page for the "Купи в България" button.
   * Rendered only on the Bulgarian listing page (/bg/tool/<slug>); never shown on English pages.
   */
  bgShopUrl?: string;
  /** Hardware only: indicative price range, e.g. "€150–250". Include only if verified. */
  priceRange?: string;
  /** Services only. The subgroup is the listing's travel category (eco-stays, green-transport-rentals, responsible-travel, host-tools). */
  service?: {
    /** Regions where the service is available, e.g. "europe", "worldwide", "north-america", "uk", "dach". */
    regions: string[];
    /** Specific reason this service is included in the sustainable travel section. */
    sustainability: Localized;
  };
  /** Internal partner-program information. Removed before listings are passed to pages; never an outbound link. */
  affiliateProgram?: {
    network: string;
    signupUrl: string;
    commission?: string;
    notes?: string;
  };
}

export interface ToolsDatabase {
  version: number;
  updatedAt: string;
  categories: Category[];
  tools: Tool[];
}
