---
name: data-architecture
description: Enforces a content-driven, static portfolio data layer where all portfolio content lives in `src/data/` TypeScript modules and is consumed via direct imports (no hardcoded page content). Use when adding or editing portfolio content, creating sections/pages, modeling SEO metadata, refactoring content schemas, or touching `src/data/*`.
---

# [DATA] Architecture (static, content-driven)

This project is **content-driven and static**. All portfolio content must be stored in local TypeScript data files and rendered into the UI through clean imports.

## Non-negotiables (hard-stop)

- **All content lives in `src/data/`**.
- **No hardcoded portfolio content inside page components** (`app/**/page.tsx`, section components, etc.).
- **No duplicate content across files**: each content type has **one source of truth**.
- **No UI logic in data**:
  - No Tailwind class names.
  - No component logic.
  - No JSX in data unless truly unavoidable (default: avoid).
- **Named exports only** (no default exports for content).
- **Strong typing**: define and export readable `type`/`interface` models; avoid `any`.

## Expected data files (canonical)

Store content in these modules (create if missing; keep names stable):

- `src/data/site.ts` (global site metadata, SEO defaults, brand info)
- `src/data/about.ts`
- `src/data/skills.ts`
- `src/data/projects.ts`
- `src/data/experience.ts`
- `src/data/contact.ts`
- `src/data/social-links.ts` (optional)

## Architecture principles

- **Separate content from presentation**:
  - Data files store content only.
  - Components render the content they receive.
  - Pages compose sections using imported data.
- **Predictable structure**:
  - Arrays for repeatable content (projects, experience, skill categories).
  - Objects for singleton content (site, about, contact).
  - Stable `id`/`slug` fields for mapping and routing.
- **Scalable design**:
  - Prefer explicit fields over overly dynamic structures.
  - Optimize for clarity and future expansion without refactors.
- **SEO-aware modeling**:
  - Include fields needed for SEO-friendly rendering (title/description/keywords, slugs, summaries, image alt text).

## Workflow (follow every time)

1. **Decide if it’s content**:
   - If it’s portfolio copy, labels, summaries, lists, links, SEO strings → it belongs in `src/data/`.
2. **Update the data layer first**:
   - Add/update types and the exported content in the appropriate `src/data/*.ts` module.
   - Do not duplicate content “just for this section”.
3. **Update UI second**:
   - Import data and render it.
   - Keep pages thin: composition + mapping.
4. **Reusability check**:
   - The same data should work for page content, metadata, previews/cards, navigation, and SEO helpers (e.g. sitemap) if needed.

## Modeling rules (by content type)

- **About**: singleton object.
- **Skills**: array of categories; each category has `items`.
- **Projects**: array with stable `slug`, summary fields, and image + `imageAlt`.
- **Experience**: array with date fields and `achievements`.
- **Contact**: singleton object with `socials`/links; no “backend submission”.
- **Site**: singleton object for global metadata/branding and SEO defaults.

For suggested schemas and export names, see [reference.md](reference.md).

## Anti-patterns to avoid

- Hardcoding strings in UI that represent portfolio content (bios, project descriptions, skill lists).
- Copy/pasting the same project/experience data into multiple modules.
- Using `any` to “get it working”.
- Over-nesting data (deep trees) without a clear need.
- Making fields too dynamic (e.g., arbitrary key/value blobs) when explicit fields are clearer.

## Output expectations

- Content is centralized in `src/data/` with a single source of truth per content type.
- UI is purely presentational and consumes content via imports.
- Data is strongly typed, human-readable, and SEO-capable.
