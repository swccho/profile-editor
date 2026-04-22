---
name: seo-optimization
description: Enforces SEO-first implementation for a static-first Next.js App Router TypeScript + Tailwind portfolio. Use when creating or editing pages, metadata/SEO (Metadata API, Open Graph, Twitter cards, robots, canonical, alternates), headings/semantic HTML, project content copy, images/alt text, performance/Core Web Vitals, and URL structure.
---

# [SEO] Optimization (Next.js App Router, static-first)

This project must be built with **SEO as a first-class priority**: crawlable, fast, semantically correct, and optimized for search + social sharing.

## Non-negotiables (hard-stop)

- **Server/static content first**:
  - Important content must exist in the **HTML output** (Server Components / SSG).
  - Avoid client-only rendering for core page content.
- **Every route has metadata**:
  - Each page exports `export const metadata` (or `generateMetadata` only when truly needed and still deterministic/static).
  - Minimum: **unique** `title` + **unique** `description`.
- **Semantic structure + headings**:
  - Use `main/section/article/header/nav/footer` appropriately.
  - Exactly one clear `h1` per page; `h2/h3` in logical order (don’t skip levels for styling).
- **Images are SEO + perf artifacts**:
  - Use `next/image` for content images.
  - Every image has meaningful `alt` text (decorative images may use `alt=""` intentionally).
  - Avoid vague alt text like “image”, “screenshot”, “photo”.
- **Performance is SEO**:
  - Keep client JS minimal; prefer Server Components and small leaf `"use client"` components only.
  - Avoid heavy libraries that hurt Core Web Vitals.

If a request conflicts with these rules, implement a static-first alternative.

## Site-wide SEO defaults (required convention)

Centralize reusable defaults in `src/data/site.ts` (create it if missing). Keep it deterministic and importable by routes.

Suggested fields:
- `siteName`
- `siteUrl` (absolute base URL)
- `defaultTitle`
- `titleTemplate` (e.g. `"%s | Your Name"`)
- `defaultDescription`
- `defaultOgImage` (absolute URL or `"/og.png"` if using a stable public asset)
- `keywords`
- `author` (name + optional links/handles)

## Metadata rules (App Router)

### Baseline requirements (every page)

- **title**: unique, descriptive, readable; include brand suffix if consistent with the site.
- **description**: unique, natural language, concise, useful.
- **robots**: avoid accidental `noindex`/`nofollow` on public pages.

### Social (important pages)

Add `openGraph` and (when relevant) `twitter`:
- `openGraph`: `title`, `description`, `url`, `siteName`, `images`
- Use a page-specific OG image when available; otherwise fall back to `site.defaultOgImage`.

### Canonical / alternates

- Prefer **one URL per page**. Avoid duplicate content patterns.
- Use canonical URLs when appropriate (and consistent absolute URL construction using `site.siteUrl`).
- Use `alternates` for canonical and language variants if applicable.

## Structured content rules (HTML + copy)

- **Crawlable content**:
  - Critical text must be directly renderable in HTML.
  - Do not hide essential content behind tabs/JS-only UI unless the HTML still contains the content.
  - Animation must never be required to understand meaning.
- **Keyword-aware writing**:
  - Use relevant keywords naturally in headings and summaries.
  - Do not keyword-stuff; prioritize clarity and credibility.
- **Project content quality**:
  - Each project includes a descriptive title, meaningful summary, technology keywords, and image alt text that describes what’s shown.

## URL structure + sitemap readiness

- Keep routes clean: short, readable, meaningful.
- Avoid query-string-driven static content.
- Structure the site so generating a sitemap is straightforward (stable primary routes, indexable pages).

## Accessibility supports SEO (must-do)

- Descriptive link text (avoid “click here”).
- Correct `button` vs `a` semantics.
- Logical document structure and readable contrast.

## Anti-patterns to avoid (blockers)

- Missing metadata or duplicated “Home/Projects” titles without context
- Empty or generic meta descriptions
- Multiple `h1` without clear intent
- Important content rendered only on the client
- Image-heavy pages with little meaningful text
- Poor alt text
- Accidental `noindex` on primary pages

## Implementation checklist (apply to every page)

- [ ] Unique, descriptive `title`
- [ ] Unique, clear `description`
- [ ] One `h1` and correct `h2/h3` hierarchy
- [ ] Semantic structure (`main`, `section`, `article`, etc.)
- [ ] Crawlable text content in HTML (server/static)
- [ ] Images optimized (`next/image`) + meaningful `alt`
- [ ] Open Graph metadata for important pages
- [ ] Canonical/alternates considered (avoid duplicates)
- [ ] Minimal client JS; no unnecessary heavy deps

## Recommended patterns (use as defaults)

### Metadata composition (static, reusable)

- Prefer pulling shared fields from `src/data/site.ts`.
- Prefer route-level `metadata` objects rather than pushing SEO into components.
- If you need per-item metadata (e.g. project detail pages), use `generateMetadata` only if it remains deterministic and fully static.

### Titles

- Keep titles human-readable.
- Use a consistent template (brand suffix) where appropriate.
- Avoid keyword stuffing.

### Open Graph images

- Use one stable default OG image site-wide.
- Allow per-page overrides when the page has a distinct visual identity (e.g. individual project pages).

