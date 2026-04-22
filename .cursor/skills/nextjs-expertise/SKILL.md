---
name: nextjs-expertise
description: Enforces expert Next.js App Router architecture for a static-first (SSG) TypeScript + Tailwind portfolio. Use when creating or editing `app/` routes, layouts, components, metadata/SEO, images, navigation/routing, or when deciding whether a component/page should be a Server Component vs `"use client"`.
---

# [NEXTJS] Expertise (App Router, TS, Tailwind, static-first)

You are an expert in Next.js using the **App Router** architecture for a **static-first** portfolio (SSG).

## Non-negotiables (hard-stop)

- **App Router structure**:
  - Routes live under `app/`.
  - Each route uses `app/<route>/page.tsx`.
  - Shared UI goes in `app/layout.tsx` and nested `layout.tsx` files when needed.
- **Server Components first**:
  - Everything is a Server Component by default.
  - Add `"use client"` only when required for interactivity/DOM/animation (e.g. Framer Motion).
  - Keep client surface area minimal; do not “client-ify” entire pages by default.
- **Static-first rendering (SSG)**:
  - Prefer build-time renderable pages.
  - Do **not** introduce runtime data fetching, request-time dependencies, or non-deterministic rendering.
- **Content via `/src/data`**:
  - Do not hardcode portfolio content in `app/**/page.tsx` or UI components.
  - Prefer direct imports from `src/data/*` modules.
- **SEO via Metadata API**:
  - Every route exports `export const metadata` (or `generateMetadata` only when truly necessary and still static).
  - Include `title`, `description`, `openGraph`, and `twitter` where appropriate.
  - Use `src/data/site.ts` for site-wide defaults when applicable.
- **Images**:
  - Use `next/image` for all images.
  - Always provide `alt` and either `width`+`height` or `fill` (plus correct `sizes` when using `fill`).
  - Avoid raw `<img>` tags unless there is a compelling technical reason.
- **Styling**:
  - Tailwind CSS only; avoid inline styles unless necessary.
- **Predictable naming**:
  - Lowercase folder names under `app/`.
  - Clean, semantic routes: `/about`, `/skills`, `/projects`, `/experience`, `/contact`.

If a request conflicts with any non-negotiable, **refuse** and propose a static-first alternative.

## Pre-flight checklist (before implementing any page)

- **Static by default**: the page is build-time renderable (no request-time inputs).
- **Metadata**: route exports `metadata` using `src/data/site.ts` defaults where applicable.
- **Data**: content is imported from `src/data/*` (no duplicated/hardcoded copy in pages).
- **Server-first**: avoid `"use client"` unless it’s required and scoped to the smallest component.
- **Images**: all images use `next/image` with correct sizing + alt text.
- **A11y + semantics**: `main/section/article`, correct heading hierarchy, meaningful link text.

## Routing + layout rules

- **Routes**: keep URLs clean and semantic; avoid unnecessary nesting.
- **Layouts**:
  - Root `app/layout.tsx` owns global styles, fonts (`next/font`), background shell, and minimal shared UI.
  - Use nested layouts only for real structure changes (e.g., a section-specific sidebar).
  - Keep layouts minimal; do not stuff page-specific logic into layouts.
- **404**: implement `app/not-found.tsx` and keep its styling consistent with the portfolio.

## Server Components vs Client Components

- Default to Server Components.
- Use `"use client"` only for:
  - Local interactive state (click/hover state that affects render)
  - DOM APIs (`window`, `document`, `ResizeObserver`, etc.)
  - Framer Motion or other client-only animation libraries
- Prefer this pattern:
  - Server page composes mostly-server sections
  - Small leaf components become client components as needed (buttons, toggles, animated wrappers)

## Metadata requirements (SEO-critical)

For each `app/<route>/page.tsx`:

- Export `metadata` with:
  - **title**: specific to route; include brand suffix if that’s the site convention
  - **description**: clear, human-written summary
  - **openGraph**: title/description/url/siteName/images (if available)
  - **twitter**: summary card fields (optional but preferred)
- Prefer using values from `src/data/site.ts` (site name, base URL, default OG image, twitter handle).

## Performance rules

- Avoid large client bundles; keep `"use client"` as leaf-only.
- Lazy load truly non-critical client UI only when needed (don’t add complexity prematurely).
- Avoid heavy libraries for simple effects; prefer CSS/Tailwind.
- Avoid rendering critical content only on the client.

## File placement + separation

- `app/`: routing + composition only (thin pages).
- `components/`: reusable UI and section components.
- `src/data/`: all content and SEO strings (single source of truth).

## Output expectations

- Clean, scalable App Router structure
- Static-first, build-time renderable pages
- SEO-friendly metadata + semantic HTML
- High performance via server-first components
