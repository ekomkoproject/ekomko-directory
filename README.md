# ekomko-directory

Bilingual (English / Bulgarian) directory of digital tools, SaaS and AI applications for sustainability, energy efficiency and eco-optimization. Built with Next.js (App Router, TypeScript) and Tailwind CSS.

- English (default): `/`
- Bulgarian: `/bg`
- Tool pages (English): `/tool/<slug>` (e.g. `/tool/watershed`)
- Tool pages (Bulgarian): `/bg/tool/<slug>` (e.g. `/bg/tool/watershed`)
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
  "featured": false,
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
- `url`: official website of the tool (the "Visit official website" button on the tool page opens it in a new tab).
- `category`: one of the `id` values in the `categories` list (`carbon-accounting`, `esg-reporting`, `energy-management`, `green-cloud-it`). Add a new category there with `en` and `bg` names if needed.
- `audience`: `b2b`, `consumer` or `both`.
- `pricing`: `free`, `freemium`, `paid` or `enterprise`.
- `aiPowered`: `true` or `false`.
- `featured`: `true` or `false` (default `false`). Tools with `featured: true` (paid Featured Listing) are always pinned at the top of the directory, keeping the alphabetical order within the featured and non-featured groups. They show a “Featured” (EN) / “Препоръчан” (BG) badge and a dark-green highlight border on the card and the tool page, and their official website link on the tool page is DoFollow (`rel="noopener noreferrer"`). Non-featured tools use `rel="noopener noreferrer nofollow"`.
- `affiliateUrl` (optional): affiliate (partner) link, or `""` if there is none. When it is a non-empty URL, the “Visit official website” button and the official website link on the tool page open `affiliateUrl` in a new tab with `rel="sponsored noopener noreferrer"`. When it is empty or omitted, they open `url` with the usual `rel` (DoFollow for featured tools, `nofollow` otherwise). The hostname shown under the button and in the details panel always stays the official website (`url`).
- `addedAt`: ISO date (`YYYY-MM-DD`); shown on the tool page and used as `lastModified` in the sitemap.
- `description`: short summary for the directory card.
- `fullDescription` (recommended): 2–3 paragraphs per language for the tool page. If omitted, the tool page shows `description` instead.
- `features` (recommended): 5–6 concrete key benefits / features per language. If omitted, the features section is hidden.

After editing, update `updatedAt` at the top of the file, then commit and push to `main` — Vercel rebuilds and deploys automatically.

## Tool submissions

The submit pages present two plans — **Standard Listing** (Free: standard review and listing within 14 days) and **Featured Listing** (€49 one-time: published within 24 hours, “Featured” badge, pinned at the top, direct DoFollow link) — and a form with 8 required fields: software name, official website, short description, category, audience, pricing model, plan and contact email.

The form (`components/SubmitForm.tsx`) sends the submission to the [Web3Forms](https://web3forms.com) API (`POST https://api.web3forms.com/submit`, JSON) with the fields `access_key`, `subject`, `from_name`, `botcheck` (honeypot), `software_name`, `website_url`, `short_description`, `category`, `audience`, `pricing_model`, `plan`, `contact_email` and `locale`. After a successful submission it shows a localized confirmation; for the Featured plan it states that a payment link will be sent to the provided email within 24 hours. Approved Featured tools are added to `data/tools.json` with `"featured": true`.

## Project structure

```
app/(en)/                  English root layout and home page (/)
app/(en)/tool/[slug]/      English tool pages (/tool/<slug>)
app/(en)/submit/           English submit page (/submit)
app/(en)/about|privacy|terms/  English About, Privacy Policy and Terms pages
app/bg/                    Bulgarian root layout and home page (/bg)
app/bg/tool/[slug]/        Bulgarian tool pages (/bg/tool/<slug>)
app/bg/submit/             Bulgarian submit page (/bg/submit)
app/bg/about|privacy|terms/    Bulgarian About, Privacy Policy and Terms pages
app/sitemap.ts             Dynamic sitemap.xml (home + submit + info/legal + all tool pages, EN and BG, hreflang alternates)
app/robots.ts              robots.txt pointing to the sitemap
components/                Header, LanguageSwitcher, HomePage, Directory (search + filters), ToolCard, ToolDetail, SubmitForm, InfoPage, Footer
data/tools.json            Tool database (categories + tools, bilingual texts)
lib/                       Types, data access, UI translations (i18n), SEO helpers (URLs, page metadata), bilingual info/legal page content
```
