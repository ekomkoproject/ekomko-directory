import type { Tool, ToolType } from "./types";

/** Explicit isFeatured takes precedence; legacy "featured" is only a fallback. */
export function isFeaturedTool(tool: Tool): boolean {
  return (tool.isFeatured ?? tool.featured) === true;
}

/** Listing type; records without "type" are software. */
export function getToolType(tool: Tool): ToolType {
  return tool.type === "hardware" || tool.type === "service" ? tool.type : "software";
}

export function isServiceTool(tool: Tool): boolean {
  return getToolType(tool) === "service";
}

export function isHardwareTool(tool: Tool): boolean {
  return getToolType(tool) === "hardware";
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
    if ("bgShopUrl" in tool) {
      let valid = false;
      try {
        valid = typeof tool.bgShopUrl === "string" && ["http:", "https:"].includes(new URL(tool.bgShopUrl).protocol);
      } catch {
        valid = false;
      }
      if (!valid) throw new Error("data/tools.json: " + label + ".bgShopUrl must be an absolute HTTP or HTTPS URL.");
    }
    if ("affiliateUrl" in tool && typeof tool.affiliateUrl !== "string") {
      throw new Error("data/tools.json: " + label + ".affiliateUrl must be a string.");
    }
    if ("type" in tool && tool.type !== "software" && tool.type !== "hardware" && tool.type !== "service") {
      throw new Error("data/tools.json: " + label + ".type must be \"software\", \"hardware\" or \"service\".");
    }
    const isStringArray = (value: unknown) => Array.isArray(value) && value.every((item) => typeof item === "string");
    if ("connectivity" in tool && !isStringArray(tool.connectivity)) {
      throw new Error("data/tools.json: " + label + ".connectivity must be an array of strings.");
    }
    if ("measures" in tool) {
      const m = tool.measures as Record<string, unknown> | null;
      if (!m || typeof m !== "object" || !isStringArray(m.en) || !isStringArray(m.bg)) {
        throw new Error("data/tools.json: " + label + ".measures must have \"en\" and \"bg\" arrays of strings.");
      }
    }
    if ("power" in tool) {
      const p = tool.power as Record<string, unknown> | null;
      if (!p || typeof p !== "object" || typeof p.en !== "string" || typeof p.bg !== "string") {
        throw new Error("data/tools.json: " + label + ".power must have \"en\" and \"bg\" strings.");
      }
    }
    if ("priceRange" in tool && typeof tool.priceRange !== "string") {
      throw new Error("data/tools.json: " + label + ".priceRange must be a string.");
    }
    if (tool.type === "service") {
      const service = tool.service as Record<string, unknown> | null | undefined;
      const sustainability = service?.sustainability as Record<string, unknown> | null | undefined;
      if (!service || typeof service !== "object" || !isStringArray(service.regions) ||
          !sustainability || typeof sustainability.en !== "string" || typeof sustainability.bg !== "string") {
        throw new Error("data/tools.json: " + label + ".service must have a \"regions\" array of strings and \"en\" and \"bg\" sustainability text.");
      }
    }
    if ("affiliateProgram" in tool) {
      const program = tool.affiliateProgram as Record<string, unknown> | null;
      if (!program || typeof program !== "object" || typeof program.network !== "string" || typeof program.signupUrl !== "string") {
        throw new Error("data/tools.json: " + label + ".affiliateProgram must have \"network\" and \"signupUrl\" strings.");
      }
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
