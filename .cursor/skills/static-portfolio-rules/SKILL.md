---
name: static-portfolio-rules
description: Enforces static-first rules for a Next.js App Router developer portfolio using TypeScript and Tailwind. Use when adding pages/components/content, wiring data, suggesting architecture, SEO/metadata, images, or anything that might introduce APIs, backend logic, runtime fetching, or unnecessary client components.
---

# Static Portfolio Rules (Next.js App Router, TS, Tailwind)

This project is a **STATIC-FIRST** developer portfolio.

## Non-negotiables (hard-stop)

- **No APIs / no network**:
  - Do **not** create `app/api/*` routes.
  - Do **not** use `fetch` / `axios` for internal data.
  - Do **not** connect to external services (CMS, DB, auth providers, analytics ingestion, email services, etc.).
  - Do **not** “simulate” APIs (mock endpoints, local servers, JSON-server, etc.).
- **Local content only**:
  - All portfolio content comes from local files under `src/data/`:
    - `src/data/skills.ts`
    - `src/data/projects.ts`
    - `src/data/experience.ts`
    - `src/data/about.ts`
    - `src/data/contact.ts`
  - Components/pages must consume content via **direct imports** from these modules (or their exported types/helpers), not requests.
- **No backend logic**:
  - No authentication, database, server actions for persistence, or business-layer abstractions.
  - No real form submission handling. If a “contact form” exists, it must be **UI/demo only** (e.g., `mailto:` link, disabled submit, or clearly non-submitting behavior).
- **Static rendering**:
  - Prefer pages that fully render at **build time** (SSG).
  - Avoid runtime data fetching patterns and anything that depends on request-time data.
- **Server-first**:
  - Use **Server Components by default**.
  - Add `"use client"` only when the page/section needs actual client-only behavior (interactivity, animation, DOM APIs). Keep the client surface area minimal.
- **SEO-first**:
  - Each route must define metadata (title + description at minimum).
  - Use semantic HTML and a correct heading hierarchy.
  - Content must be crawlable without relying on client-only rendering.
- **Images**:
  - Use `next/image` for all images.
  - Provide correct `sizes`, dimensions, `alt`, and loading strategy. Avoid heavy assets.
- **No over-engineering**:
  - Don’t introduce abstractions that aren’t needed for a portfolio (no repositories/services, no generalized data layer, no plugin systems).
- **Consistency**:
  - Follow existing structure, naming, and design system conventions exactly. Reuse components; avoid duplication.

## Pre-flight check (before implementing anything)

Before writing code, verify all of the following:

- **Rule compliance**: The change introduces **no API**, **no network calls**, and **no backend logic**.
- **Data source**: Any content used is sourced via **imports** from `src/data/*`.
- **Rendering**: The page can be rendered at build time; no request-time dependencies.
- **Client scope**: `"use client"` is used only where necessary, and as locally as possible.
- **SEO**: Route metadata + semantic structure + heading hierarchy are defined.
- **Performance**: Images use `next/image` correctly; no heavy deps.

If the user request conflicts with any non-negotiable, **refuse** and propose a static-first alternative.

## Implementation defaults

### Data usage

- Treat `src/data/*.ts` as the single source of truth for content.
- Prefer exporting:
  - Typed arrays/records (e.g., `projects: Project[]`)
  - Shared types (e.g., `export type Project = ...`)
  - Small pure helpers (e.g., `getFeaturedProjects()`), as long as they remain static and deterministic.

### Component architecture

- Keep `app/` route files thin: compose UI and map over imported data.
- Keep UI reusable and consistent; avoid one-off patterns.
- Avoid global state; prefer simple props and server rendering.

### SEO (App Router)

- Prefer `export const metadata = { title, description }` per route.
- Ensure:
  - Exactly one `h1` per page
  - Meaningful `h2`/`h3` structure (don’t skip levels for styling)
  - Descriptive link text (avoid “click here”)

### Images

- Always use `next/image` (including for logos, project thumbnails, and headshots).
- Provide correct `alt` text. Decorative imagery uses `alt=""`.

## Output expectations

- Static-first, build-time renderable, and consistent with the existing portfolio structure.
- No new features beyond portfolio scope; focus on content + presentation + SEO + performance.

## Additional resources

- For a quick “allowed vs forbidden” checklist, see [reference.md](reference.md)

