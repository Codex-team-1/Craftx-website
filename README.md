# CraftX Team — Marketing Website

Multilingual (English, French, Arabic RTL) agency website built with React 18, Vite, strict TypeScript, Tailwind CSS, Radix/shadcn UI primitives, Framer Motion, and `react-i18next`, following **CraftX Design System v1.0**.

## Setup & Scripts

```bash
npm install
npm run dev           # Start local development server
npm run build         # TypeScript check (tsc -b) + production Vite build
npm run preview       # Preview the production bundle locally
npm run lint          # Run ESLint across all TypeScript/TSX files
npm run format        # Format code with Prettier
npm run format:check  # Check formatting without modifying files
```

## Key Features & Routes

- `/` — Home page (Hero, Clients Strip, Services, Filterable Portfolio, 5-step Process, About Preview, Swipeable Testimonials, Pricing in DZD, FAQ, CTA Banner)
- `/services` & `/services/:slug` — Services overview and detailed pages
- `/portfolio` & `/portfolio/:slug` — Filterable portfolio & full case studies (`Maibi`, `Foda`, `Nawat`, `Tayba`)
- `/about` — Studio story, mission, values, stats, and team
- `/contact` — Validated contact form (`react-hook-form` + `zod`, honeypot spam guard) + WhatsApp/Phone/Email/Social links
- `/styleguide` — Hidden verification route (`noindex`) for tokens, component states, LTR/RTL, and light/dark mode

## Connecting Your Backend & Analytics Later

- **Contact form**: Edit `submitContact()` in `src/lib/contact.ts` to post to your API endpoint.
- **Analytics**: Edit `trackEvent()` in `src/lib/analytics.ts` to forward `cta_click`, `whatsapp_click`, `contact_submit_attempt`, `contact_submit_success`, and `language_change` events.
- **Agency details**: Update phone, WhatsApp number, email, city, and social URLs in `src/config/site.ts`.

## How to Add Content

### Add a Project
1. Add the project metadata to `PROJECTS_DATA` in `src/data/projects.ts` (set `isConcept: true` for concept explorations).
2. Add matching `title`, `summary`, `problem`, `solution`, `result`, and `metrics` entries under `portfolio.items.<slug>` in `src/i18n/locales/{en,fr,ar}.ts`.
3. Add the cover and gallery WebP images under `public/assets/projects/` and add the URL to `public/sitemap.xml`.

### Add a Client
1. Add the client entry under `clients.items.<key>` in `src/i18n/locales/{en,fr,ar}.ts`.
2. Render its grayscale-to-color logo inside `src/components/sections/ClientsStrip.tsx`.

### Add a Language
1. Create a new locale file in `src/i18n/locales/<code >.ts` matching the structure of `en.ts`.
2. Register the locale in `src/i18n/index.ts` (`SUPPORTED_LANGUAGES`, `resources`) and add the language code button in `src/components/layout/LanguageSwitcher.tsx`.

## Assets Checklist (Recommended Sizes)

Place real optimized `.webp` / `.avif` files at these paths under `public/` (until supplied, `SmartImage` renders a branded fallback):

- `public/assets/og-cover.webp` — `1200 x 630` px (Open Graph share image)
- `public/assets/projects/maibi-cover.webp` — `1200 x 750` px
- `public/assets/projects/maibi-screen-1.webp`, `maibi-screen-2.webp` — `1200 x 750` px
- `public/assets/projects/foda-cover.webp` — `1200 x 750` px
- `public/assets/projects/foda-screen-1.webp`, `foda-screen-2.webp` — `1200 x 750` px
- `public/assets/projects/nawat-cover.webp` — `1200 x 750` px
- `public/assets/projects/nawat-screen-1.webp`, `nawat-screen-2.webp` — `1200 x 750` px
- `public/assets/projects/tayba-cover.webp` — `1200 x 750` px
- `public/assets/projects/tayba-screen-1.webp`, `tayba-screen-2.webp` — `1200 x 750` px
- `public/assets/team/member-1.webp`, `member-2.webp`, `member-3.webp` — `400 x 400` px (1:1 square)
