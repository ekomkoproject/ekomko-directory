import type { Tool } from "./types";

/** Explicit isFeatured takes precedence; legacy "featured" is only a fallback. */
export function isFeaturedTool(tool: Tool): boolean {
  return (tool.isFeatured ?? tool.featured) === true;
}

/** Stable sort: featured tools first, preserving the existing order within both groups. */
export function sortFeaturedFirst(tools: readonly Tool[]): Tool[] {
  return [...tools].sort((a, b) => Number(isFeaturedTool(b)) - Number(isFeaturedTool(a)));
}

export function getToolExternalLink(tool: Tool): { href: string; rel: string } {
  const rel = tool.isSponsored === true ? "nofollow sponsored" : "noopener noreferrer";
  if (tool.affiliateUrl && tool.affiliateUrl.trim() !== "") {
    return { href: tool.affiliateUrl, rel };
  }

  const url = new URL(tool.url);
  if (!url.searchParams.has("utm_source")) url.searchParams.set("utm_source", "ekomko.com");
  if (!url.searchParams.has("utm_medium")) url.searchParams.set("utm_medium", "directory");
  return { href: url.toString(), rel };
}

/** Validate the optional monetization fields in data/tools.json. */
export function validateToolFields(data: unknown): void {
  if (!data || typeof data !== "object" || !("tools" in data) || !Array.isArray(data.tools)) {
    throw new Error("data/tools.json must contain a tools array.");
  }
  for (const [index, entry] of data.tools.entries()) {
    if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
      throw new Error("data/tools.json: tools[" + index + "] must be an object.");
    }
    const tool = entry as Record<string, unknown>;
    const label = typeof tool.slug === "string" ? tool.slug : "tools[" + index + "]";
    if ("affiliateUrl" in tool && typeof tool.affiliateUrl !== "string") {
      throw new Error("data/tools.json: " + label + ".affiliateUrl must be a string.");
    }
    for (const field of ["isSponsored", "isFeatured", "featured"]) {
      if (field in tool && typeof tool[field] !== "boolean") {
        throw new Error("data/tools.json: " + label + "." + field + " must be a boolean.");
      }
    }
    const urls: [string, unknown][] = [["url", tool.url]];
    if (typeof tool.affiliateUrl === "string" && tool.affiliateUrl.trim() !== "") {
      urls.push(["affiliateUrl", tool.affiliateUrl]);
    }
    for (const [field, value] of urls) {
      let valid = false;
      try {
        valid = typeof value === "string" && ["http:", "https:"].includes(new URL(value).protocol);
      } catch {
        valid = false;
      }
      if (!valid) throw new Error("data/tools.json: " + label + "." + field + " must be an absolute HTTP or HTTPS URL.");
    }
  }
}
