## Portfolio (static-first, editor-style)

## Getting Started

### Prereqs
- Node.js + npm

### Dev
Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production build

```bash
npm run build
npm run start
```

## Architecture rules (important)
- **Static-first**: no API routes, no external fetching for portfolio content.
- **Server Components by default**: `"use client"` is used only for small navigation/motion leaves.
- **Content source of truth**: all portfolio content lives in `src/data/*` and is consumed via direct imports.

## Where to edit content
- **Site/SEO defaults**: `src/data/site.ts`
  - Set `siteUrl` to your real production domain before deploying.
  - Default Open Graph image is `public/og.png` (see `site.defaultOgImage`).
- **Navigation**: `src/data/navigation.ts` (Explorer + tabs mapping)
- **UI labels**: `src/data/ui.ts`
- **About**: `src/data/about.ts`
- **Skills**: `src/data/skills.ts`
- **Projects**: `src/data/projects.ts`
- **Experience**: `src/data/experience.ts`
- **Contact**: `src/data/contact.ts`

## Pages and components
- Routes live in `src/app/*/page.tsx` (pages are composition-only).
- Reusable editor UI components live under `src/components/portfolio/**`.

## Deploy notes (Vercel / standard Next hosting)
- Ensure `src/data/site.ts` has the correct:
  - `siteUrl` (production domain)
  - `defaultTitle` / `titleTemplate`
  - `defaultOgImage`
- Run `npm run build` locally before deploying.

## Release checklist
- See `docs/release-checklist.md`

