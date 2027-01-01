import type { Locale, Tool } from "./types";

/** Preferred order of connectivity filter options. Only options used by at least one hardware listing are shown. */
const knownGroups: { id: string; label: string; pattern: RegExp }[] = [
  { id: "wifi", label: "Wi-Fi", pattern: /^(wi-?fi|wlan)\b/ },
  { id: "matter", label: "Matter", pattern: /^matter\b/ },
  { id: "thread", label: "Thread", pattern: /^thread\b/ },
  { id: "zigbee", label: "Zigbee", pattern: /^zigbee\b/ },
  { id: "zwave", label: "Z-Wave", pattern: /^z-?wave\b/ },
  { id: "bluetooth", label: "Bluetooth", pattern: /^(bluetooth|ble)\b/ },
  { id: "rf", label: "LoRaWAN / RF", pattern: /^(lorawan|lora|rf|sub-g(hz)?|aranet)\b/ },
  { id: "ethernet", label: "Ethernet", pattern: /^(ethernet|lan)\b/ },
];

/** Map a connectivity value to a filter group. Unrecognised protocols become their own filter option. */
export function getConnectivityGroup(value: string): { id: string; label: string } | undefined {
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const v = trimmed.toLowerCase();
  // Connections used only for initial setup stay in the specifications but are not filter options.
  if (v.endsWith("(setup only)")) return undefined;
  const known = knownGroups.find((g) => g.pattern.test(v));
  if (known) return { id: known.id, label: known.label };
  const label = trimmed.replace(/\s*\([^()]*\)$/, "").trim() || trimmed;
  return { id: "other:" + label.toLowerCase(), label };
}

export function toolHasConnectivity(tool: Tool, group: string): boolean {
  return tool.type === "hardware" && (tool.connectivity ?? []).some((value) => getConnectivityGroup(value)?.id === group);
}

/** Filter options derived from the given hardware listings, with the number of devices per option. */
export function getConnectivityOptions(tools: readonly Tool[]): { id: string; label: string; count: number }[] {
  const options = new Map<string, { id: string; label: string; count: number }>();
  for (const tool of tools) {
    if (tool.type !== "hardware") continue;
    const seen = new Set<string>();
    for (const value of tool.connectivity ?? []) {
      const group = getConnectivityGroup(value);
      if (!group || seen.has(group.id)) continue;
      seen.add(group.id);
      const option = options.get(group.id);
      if (option) option.count += 1;
      else options.set(group.id, { ...group, count: 1 });
    }
  }
  const rank = (id: string) => {
    const index = knownGroups.findIndex((g) => g.id === id);
    return index === -1 ? knownGroups.length : index;
  };
  return [...options.values()].sort((a, b) => rank(a.id) - rank(b.id) || a.label.localeCompare(b.label));
}

const bgNotes: Record<string, string> = {
  "firmware update": "след обновяване на фърмуера",
  "setup only": "само за настройка",
  "via SwitchBot Hub": "чрез SwitchBot Hub",
};

/** Localize the explanatory note of a connectivity value, if it has one. */
export function connectivityLabel(value: string, locale: Locale): string {
  if (locale !== "bg") return value;
  return value.replace(/\(([^()]+)\)$/, (full, note: string) => (bgNotes[note] ? "(" + bgNotes[note] + ")" : full));
}
