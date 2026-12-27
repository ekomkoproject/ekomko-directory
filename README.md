# ekomko-directory

Bilingual (English / Bulgarian) directory of digital tools, SaaS and AI applications for sustainability, energy efficiency and eco-optimization. Built with Next.js (App Router, TypeScript) and Tailwind CSS.

- English (default): `/`
- Bulgarian: `/bg`
- Tool pages (English): `/tool/<slug>` (e.g. `/tool/watershed`)
- Tool pages (Bulgarian): `/bg/tool/<slug>` (e.g. `/bg/tool/watershed`)
- Language switcher (EN / BG) in the top-right header; on a tool page it switches to the same tool in the other language.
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
- `url`: official website of the tool (the "Visit official website" button on the tool page opens it in a new tab).
- `category`: one of the `id` values in the `categories` list (`carbon-accounting`, `esg-reporting`, `energy-management`, `green-cloud-it`). Add a new category there with `en` and `bg` names if needed.
- `audience`: `b2b`, `consumer` or `both`.
- `pricing`: `free`, `freemium`, `paid` or `enterprise`.
- `aiPowered`: `true` or `false`.
- `addedAt`: ISO date (`YYYY-MM-DD`); shown on the tool page and used as `lastModified` in the sitemap.
- `description`: short summary for the directory card.
- `fullDescription` (recommended): 2–3 paragraphs per language for the tool page. If omitted, the tool page shows `description` instead.
- `features` (recommended): 5–6 concrete key benefits / features per language. If omitted, the features section is hidden.

After editing, update `updatedAt` at the top of the file, then commit and push to `main` — Vercel rebuilds and deploys automatically.

## Project structure

```
app/(en)/                  English root layout and home page (/)
app/(en)/tool/[slug]/      English tool pages (/tool/<slug>)
app/bg/                    Bulgarian root layout and home page (/bg)
app/bg/tool/[slug]/        Bulgarian tool pages (/bg/tool/<slug>)
app/sitemap.ts             Dynamic sitemap.xml (home + all tool pages, EN and BG, hreflang alternates)
app/robots.ts              robots.txt pointing to the sitemap
components/                Header, LanguageSwitcher, HomePage, Directory (search + filters), ToolCard, ToolDetail, Footer
data/tools.json            Tool database (categories + tools, bilingual texts)
lib/                       Types, data access, UI translations (i18n), SEO helpers (URLs, tool metadata)
```
