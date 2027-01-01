# ekomko-directory

Bilingual (English / Bulgarian) directory of digital tools, SaaS and AI applications for sustainability, energy efficiency and eco-optimization. Built with Next.js (App Router, TypeScript) and Tailwind CSS.

- English (default): `/`
- Bulgarian: `/bg`
- Tool pages (English): `/tool/<slug>` (e.g. `/tool/watershed`)
- Tool pages (Bulgarian): `/bg/tool/<slug>` (e.g. `/bg/tool/watershed`)
- Smart Sensors & IoT section (hardware): `/hardware` (English) and `/bg/hardware` (Bulgarian), linked from the “Smart Sensors & IoT” / “Смарт сензори и IoT” item in the header and from a teaser block on the home page.
- Eco Stays & Green Travel section (services): `/travel` (English) and `/bg/travel` (Bulgarian), linked from the “Green Travel” / “Зелен туризъм” item in the header and from a teaser block on the home page.
- Blog: `/blog` and `/blog/<slug>` (English) and `/bg/blog` and `/bg/blog/<slug>` (Bulgarian), MDX posts in `content/blog/en` and `content/blog/bg`, RSS feeds at `/blog/rss.xml` and `/bg/blog/rss.xml`, linked from the “Blog” / “Блог” item in the header and from a latest-posts strip on the home page.
- Submit pages: `/submit` (English) and `/bg/submit` (Bulgarian), linked from the “+ Submit Tool” / “+ Добави инструмент” button in the top-right header.
- Informational and legal pages: `/about`, `/privacy`, `/terms` (English) and `/bg/about`, `/bg/privacy`, `/bg/terms` (Bulgarian), linked from the footer.
- Language switcher (EN / BG) in the top-right header; on a tool page it switches to the same tool in the other language, and on a submit page or an informational page it switches to the same page in the other language.
- Vercel Web Analytics (`<Analytics />` from `@vercel/analytics/next` in both root layouts) collects anonymous, cookie-free traffic statistics.
- `/sitemap.xml` and `/robots.txt` are generated automatically for `https://ekomko.com` and list all pages in both languages.

Live site: [https://ekomko.com](https://ekomko.com)

## Development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Adding a tool

All tools live in `data/tools.json`. To add a tool, append an object to the `tools` array:

```json
{
  "slug": "example-tool",
  "name": "Example Tool",
  "url": "https://example.com",
  "category": "energy-management",
  "audience": "b2b",
  "pricing": "freemium",
  "aiPowered": true,
  "isFeatured": false,
  "isSponsored": false,
  "affiliateUrl": "",
  "addedAt": "2026-12-28",
  "tagline": { "en": "Short English tagline", "bg": "Кратко описание на български" },
  "description": {
    "en": "Short English summary shown on the directory card.",
    "bg": "Кратко резюме на български, показвано в картата на директорията."
  },
  "tags": { "en": ["Tag"], "bg": ["Етикет"] },
  "fullDescription": {
    "en": [
      "First English paragraph of the detailed description.",
      "Second English paragraph.",
      "Third English paragraph."
    ],
    "bg": [
      "Първи абзац на подробното описание на български.",
      "Втори абзац на български.",
      "Трети абзац на български."
    ]
  },
  "features": {
    "en": [
      "First key benefit or feature",
      "Second key benefit or feature",
      "Third key benefit or feature",
      "Fourth key benefit or feature",
      "Fifth key benefit or feature"
    ],
    "bg": [
      "Първо основно предимство или функция",
      "Второ основно предимство или функция",
      "Трето основно предимство или функция",
      "Четвърто основно предимство или функция",
      "Пето основно предимство или функция"
    ]
  }
}
```

Field values:

- `slug`: unique, lowercase, hyphens only. It becomes the URL: `/tool/<slug>` and `/bg/tool/<slug>`. The tool page, its metadata and the sitemap entry are generated automatically.
- `url`: official website of the tool (absolute HTTP or HTTPS URL). Outbound links on the tool page open it in a new tab with UTM parameters, unless a non-empty `affiliateUrl` is set. JSON-LD (`sameAs`) and the displayed hostname always use this official URL.
- `category`: one of the `id` values in the `categories` list (`carbon-accounting`, `esg-reporting`, `energy-management`, `green-cloud-it`, `environmental-monitoring`, `smart-agriculture, `solar-energy-storage`, `ev-charging`, `eco-stays`, `green-transport-rentals`, `responsible-travel`, `host-tools`). Add a new category there with `en` and `bg` names if needed.
- `audience`: `b2b`, `consumer` or `both`.
- `pricing`: `free`, `freemium`, `paid` or `enterprise`.
- `aiPowered`: `true` or `false`.
- `type` (optional): `software` or `hardware`. Omitted means `software`, so existing software records need no change. Hardware listings appear in the “Smart Sensors & IoT” section, show a “Hardware” / “Хардуер” badge, and can be selected with the Type filter in the directory. Affiliate, sponsored and featured behaviour is the same for both types.
- Hardware-only optional fields (shown in the “Device specifications” block on the tool page only when `type` is `hardware`):
  - `measures`: localized list of measured parameters, e.g. `{ "en": ["CO₂", "Temperature"], "bg": ["CO₂", "Температура"] }`.
  - `connectivity`: list of connectivity standards, e.g. `["Wi-Fi", "Matter", "Bluetooth"]`. Start each value with the protocol name and add an optional note in parentheses, e.g. `"Matter (via SwitchBot Hub)"`, `"RF (Aranet sub-GHz)"` or `"Bluetooth (setup only)"`. The hardware section, and the main directory when the Type filter is set to Hardware, replace the pricing filter with a “Protocol / Connectivity” / “Протокол / Свързаност” filter. Its options are generated from the hardware data (`lib/connectivity.ts`) and only options used by at least one device are shown. LoRaWAN and proprietary sub-GHz RF share “LoRaWAN / RF”; other unknown protocols appear as separate options. Setup-only connections are shown on the tool page but excluded from the filter.
  - `power`: localized power source, e.g. `{ "en": "Battery (2 × AA)", "bg": "Батерии (2 × AA)" }`.
  - `priceRange`: indicative price range as a string, e.g. `"€150–250"`; include only if verified.
- `type: "service"`: travel, accommodation and hosting services listed in “Eco Stays & Green Travel”. Use one of the four travel categories as the subgroup: `eco-stays` (Eco Stays / Еко настаняване), `green-transport-rentals` (Green Transport & Rentals / Зелен транспорт и наеми), `responsible-travel` (Responsible Travel / Отговорни пътувания) or `host-tools` (Tools for Hosts & Hoteliers / Инструменти за домакини и хотелиери).
  - `service` (required): `{ "regions": ["europe", "worldwide"], "sustainability": { "en": "...", "bg": "..." } }`. Regions describe where the service is available. Known region ids are `bulgaria`, `balkans`, `europe`, `uk`, `dach`, `north-america` and `worldwide` (`lib/services.ts`).
  - The travel section, and the main directory when the Type filter is set to Travel & services, hide the pricing and connectivity filters and show subgroup and region filters. Only options used by at least one service are shown.
- `affiliateProgram` (optional): internal partner-program information with `network`, `signupUrl` and optional `commission` and `notes`. It is removed from public listing data and is never used as an outbound link. The actual affiliate link goes in `affiliateUrl`.
- `isFeatured` (optional): `true` or `false` (default `false`). Tools with `isFeatured: true` (including paid Featured Listings) are always pinned at the top of the directory, category and search results, and related tools, keeping the existing order within the featured and non-featured groups. The main directory is alphabetical within each group. Featured tools show a “Featured” (EN) / “Препоръчан” (BG) badge and a dark-green highlight border on the card and the tool page. This field does not affect the outbound link’s `rel` attribute. It replaces the legacy `featured` field; use `isFeatured` for new and updated tools. Legacy `featured` is still read only if `isFeatured` is omitted.
- `isSponsored` (optional): `true` or `false` (default `false`). When `true`, both outbound links on the tool page use `rel="nofollow sponsored"`. When `false` or omitted, they use `rel="noopener noreferrer"`. Set this to `true` for sponsored listings and whenever an affiliate link is added, so the link is disclosed to search engines.
- `affiliateUrl` (optional): affiliate (partner) link, or `""` if there is none. When it is a non-empty URL, the “Visit official website” button and the official website link on the tool page open `affiliateUrl` unchanged in a new tab. When it is empty or omitted, they open `url` with `utm_source=ekomko.com&utm_medium=directory`. Existing query parameters and fragments are preserved, and a UTM parameter that is already present is not duplicated or overwritten. The `rel` attribute is determined only by `isSponsored`. The hostname shown under the button and in the details panel always stays the official website (`url`).
- `addedAt`: ISO date (`YYYY-MM-DD`); shown on the tool page and used as `lastModified` in the sitemap.
- `description`: short summary for the directory card.
- `fullDescription` (recommended): 2–3 paragraphs per language for the tool page. If omitted, the tool page shows `description` instead.
- `features` (recommended): 5–6 concrete key benefits / features per language. If omitted, the features section is hidden.

### Manual and automated additions

Every new entry, whether added manually or by an automated routine, follows the JSON format in this README and the `Tool` type in `lib/types.ts`. `affiliateUrl`, `isSponsored` and `isFeatured` are optional and independent of each other. For a standard new tool, omit the two boolean fields or set them to `false`, and set `"affiliateUrl": ""` until an actual partner link is available. Do not invent affiliate links.

Example of a featured, sponsored tool with an affiliate link:

```json
{
  "affiliateUrl": "https://example.com/?ref=ekomko",
  "isSponsored": true,
  "isFeatured": true
}
```

Add these properties to the full tool object; they do not replace its required fields. When updating an existing tool, preserve its existing values unless they are intentionally being changed.

`lib/tool-links.ts` validates the optional fields and URLs, and fails if they have invalid types. Run `npm run lint` and `npm run build` before publishing.

After editing, update `updatedAt` at the top of the file, then commit and push to `main` — Vercel rebuilds and deploys automatically.

## Tool submissions

The submit pages present two plans — **Standard Listing** (Free: standard review and listing within 14 days) and **Featured Listing** (€49 one-time: published within 24 hours, “Featured” badge, pinned at the top, direct DoFollow link) — and a form with 8 required fields: software name, official website, short description, category, audience, pricing model, plan and contact email.

The form (`components/SubmitForm.tsx`) sends the submission to the [Web3Forms](https://web3forms.com) API (`POST https://api.web3forms.com/submit`, JSON) with the fields `access_key`, `subject`, `from_name`, `botcheck` (honeypot), `software_name`, `website_url`, `short_description`, `category`, `audience`, `pricing_model`, `plan`, `contact_email` and `locale`. After a successful submission it shows a localized confirmation; for the Featured plan it states that a payment link will be sent to the provided email within 24 hours. Approved Featured tools are added to `data/tools.json` with `"isFeatured": true`.

## How to add a blog post

The blog is bilingual and uses MDX files stored in the repository:

- English posts: `content/blog/en/<slug>.mdx`, published at `/blog/<slug>` (index: `/blog`)
- Bulgarian posts: `content/blog/bg/<slug>.mdx`, published at `/bg/blog/<slug>` (index: `/bg/blog`)

The file name (without `.mdx`) is the slug. Use lowercase Latin letters, digits and hyphens. The English and Bulgarian versions may use different slugs; `translationSlug` links them.

1. Create the English file in `content/blog/en/` and the Bulgarian file in `content/blog/bg/`.
2. Add the frontmatter below, then write the article in Markdown/MDX. Start sections with `##` (these become the table of contents); use `###` for subsections.
3. Run `npm run build` to check the post. The build fails with a clear message if a required field is missing or if `relatedTools` or a `<ToolCard slug="…" />` refers to a slug that does not exist in `data/tools.json`.
4. Commit and push to `main`. Vercel deploys automatically. `lib/blog-alternates.json` (used by the header language switcher) is regenerated automatically before `npm run dev` and `npm run build`; commit it if it changes.

Frontmatter template:

```yaml
---
title: "Post title"
description: "Short summary shown on the blog cards, in search results and in social previews."
date: 2027-01-01            # publication date, YYYY-MM-DD
sequence: 3                 # optional; for posts on the same date, higher values appear first (default 0)
updated: 2027-02-15         # optional, date of the last revision
author: "ekomko team"       # optional, defaults to "ekomko team"
tags:
  - smart irrigation
  - soil moisture
category: "Smart agriculture"   # used by the category filter on the blog index
coverImage: "/blog/example-cover.webp"  # optional, path under public/
coverImageAlt: "Description of the cover image"   # alt text, in the language of the post
translationSlug: "slug-of-the-same-post-in-the-other-language"
relatedTools:               # slugs from data/tools.json, shown as cards under the article
  - sensecap-s2104
  - aranet-soil-moisture-sensor
---
```

If a WebP cover image has a .jpg file with the same name next to it (or vice versa), the site serves the WebP version with the JPG as a fallback. Social previews (OpenGraph/Twitter) and Article JSON-LD prefer the JPG version.

`readingTime` is computed automatically from the text (about 200 words per minute) and is not written in the frontmatter.

MDX components available in posts:

| Component | Usage |
| --- | --- |
| Callout / Note | `<Callout type="note">Text</Callout>`, `type` can be `note`, `tip` or `warning`; optional `title="…"`. `<Note>` is an alias. |
| Table | Standard Markdown tables (GitHub Flavored Markdown) are rendered as styled, scrollable comparison tables. |
| Figure | `<Figure src="/blog/image.jpg" alt="Description" caption="Optional caption" />` for an image with a caption. Put image files in `public/blog/`. |
| ToolCard | `<ToolCard slug="sensecap-s2104" />` embeds an existing directory entry as a card linking to its page in the same language. |

Links to directory entries should use the language of the post: `/tool/<slug>` in English posts and `/bg/tool/<slug>` in Bulgarian posts. External links open in a new tab. Do not add affiliate links in posts; outbound affiliate links come only from the `affiliateUrl` field of directory entries.

Each post automatically gets metadata and OpenGraph tags, hreflang alternates to its translation, Article JSON-LD, sitemap entries, a place in the RSS feeds (`/blog/rss.xml`, `/bg/blog/rss.xml`) and, if it is among the newest three, a card in the latest-posts strip on the home page.

## Project structure

```
app/(en)/                  English root layout and home page (/)
app/(en)/tool/[slug]/      English tool pages (/tool/<slug>)
app/(en)/hardware/         English Smart Sensors & IoT section (/hardware)
app/(en)/travel/           English Eco Stays & Green Travel section (/travel)
app/(en)/blog/             English blog index, posts (/blog/<slug>) and RSS feed (/blog/rss.xml)
app/(en)/submit/           English submit page (/submit)
app/(en)/about|privacy|terms/  English About, Privacy Policy and Terms pages
app/bg/                    Bulgarian root layout and home page (/bg)
app/bg/tool/[slug]/        Bulgarian tool pages (/bg/tool/<slug>)
app/bg/hardware/           Bulgarian Smart Sensors & IoT section (/bg/hardware)
app/bg/travel/             Bulgarian Eco Stays & Green Travel section (/bg/travel)
app/bg/blog/               Bulgarian blog index, posts (/bg/blog/<slug>) and RSS feed (/bg/blog/rss.xml)
app/bg/submit/             Bulgarian submit page (/bg/submit)
app/bg/about|privacy|terms/    Bulgarian About, Privacy Policy and Terms pages
app/sitemap.ts             Dynamic sitemap.xml (home + hardware section + travel section + submit + info/legal + all tool pages, EN and BG, hreflang alternates)
app/robots.ts              robots.txt pointing to the sitemap
components/                Header, LanguageSwitcher, HomePage, Directory (search + filters), ToolCard, ToolDetail, SubmitForm, InfoPage, Footer
content/blog/en|bg/        Blog posts as MDX files with frontmatter
data/tools.json            Tool database (categories + tools, bilingual texts)
lib/                       Types, data access, outbound links, validation, UI translations (i18n), SEO helpers (URLs, page metadata), bilingual info/legal page content
```
