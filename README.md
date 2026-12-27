# ekomko-directory

Bilingual (English / Bulgarian) directory of digital tools, SaaS and AI applications for sustainability, energy efficiency and eco-optimization. Built with Next.js (App Router, TypeScript) and Tailwind CSS.

- English (default): `/`
- Bulgarian: `/bg`
- Language switcher (EN / BG) in the top-right header.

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
  "description": { "en": "English description.", "bg": "Описание на български." },
  "tags": { "en": ["Tag"], "bg": ["Етикет"] }
}
```

Field values:

- `category`: one of the `id` values in the `categories` list (`carbon-accounting`, `esg-reporting`, `energy-management`, `green-cloud-it`). Add a new category there with `en` and `bg` names if needed.
- `audience`: `b2b`, `consumer` or `both`.
- `pricing`: `free`, `freemium`, `paid` or `enterprise`.
- `aiPowered`: `true` or `false`.

After editing, update `updatedAt` at the top of the file, then rebuild and deploy.

## Project structure

```
app/(en)/          English root layout and home page (/)
app/bg/            Bulgarian root layout and home page (/bg)
components/        Header, LanguageSwitcher, HomePage, Directory (search + filters), ToolCard, Footer
data/tools.json    Tool database (categories + tools, bilingual texts)
lib/               Types, data access, UI translations (i18n)
```
