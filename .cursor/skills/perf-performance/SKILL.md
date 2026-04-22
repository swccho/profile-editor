---
name: perf-performance
description: Enforces performance-first implementation for a static Next.js App Router TypeScript + Tailwind portfolio (Core Web Vitals/Lighthouse). Use when adding or editing pages, sections, components, images, fonts, animations (Framer Motion), or dependencies; and when discussing performance, bundle size, LCP/CLS/INP, or smooth UI.
---

# [PERF] Performance (Next.js App Router, TS, Tailwind)

CORE GOAL: deliver a fast-loading, lightweight, responsive portfolio with excellent Core Web Vitals.

## Defaults (use unless impossible)

- **Static-first rendering**:
  - Prefer **SSG/build-time render** for all routes and content.
  - Avoid runtime data fetching and request-time dependencies.
- **Server Components first**:
  - Default to **Server Components**.
  - Add `"use client"` only when necessary for:
    - user interaction (state, event handlers)
    - DOM APIs
    - targeted animations
  - Keep client boundaries **as small and as low in the tree as possible**.

## Non-negotiables (hard-stop)

- **Do not “clientify” a large subtree** to enable one small interaction/animation.
- **Do not add heavy dependencies** (animation, UI kits, state libs) unless strictly required and clearly justified.
- **Do not introduce network requests** for portfolio content (keep it static and build-time renderable).

## Performance preflight (before finalizing any feature)

Answer **yes** to all:

- **Rendering**: Can this render at build time (SSG) with no request-time data?
- **Client scope**: Is `"use client"` used only where needed, and not wrapping large trees?
- **JS footprint**: Did we avoid unnecessary state, effects, and heavy libraries?
- **Renders**: Are we avoiding unnecessary re-renders (minimal state, stable props, no derived state loops)?
- **Images**: Are all images optimized with `next/image`, correct sizing, and sensible loading?
- **Fonts**: Are fonts loaded via `next/font`, with only required weights/subsets?
- **Motion**: Are animations short/subtle and GPU-friendly (transform/opacity), not layout-thrashing?
- **CWV**: Did we avoid regressions to **LCP**, **CLS**, and **INP**?

If any answer is “no”, redesign before implementing.

## JavaScript optimization rules

- **Minimize client JS**:
  - Prefer simple markup + CSS over JS-driven UI.
  - Avoid needless `useState`, `useEffect`, and client-only wrappers.
  - Avoid shipping unused code (don’t add libs “for later”).
- **Component efficiency**:
  - Keep components small and focused.
  - Avoid deep nested logic in render paths.
  - Avoid expensive per-render work (recomputing, filtering/sorting large arrays on every render).

## Image optimization rules (LCP + CLS)

- **Always use `next/image`** for images.
- **Always provide correct sizing**:
  - Provide `width`/`height` (or `fill` with a sized container).
  - Provide accurate `sizes` for responsive layouts.
- **Loading strategy**:
  - Lazy-load non-critical imagery.
  - Only mark truly above-the-fold imagery as priority; don’t overuse `priority`.
- **Avoid heavy media**:
  - Do not add large uncompressed images.
  - Avoid unnecessary videos/GIFs; prefer optimized alternatives.

## Font optimization rules (INP + perceived speed)

- Use `next/font` (local or hosted) to avoid render-blocking external font loading.
- Load **only** required weights/styles/subsets.
- Prefer fewer families and weights; prioritize fast text rendering.

## Animation performance rules

- Keep animations **subtle and short**.
- Prefer **transform** and **opacity** (GPU-friendly).
- Avoid layout-shifting animations (width/height/top/left, etc.).
- Avoid continuous/looping motion that runs forever.

### Framer Motion (if used)

- Use only when necessary (don’t wrap whole sections/pages).
- Animate **small elements**, not large component trees.
- Avoid animating layout in ways that cause reflow or jank.

## Tailwind/CSS performance rules

- Keep class usage **consistent and minimal**.
- Avoid excessive conditional class churn for simple styling.
- Prefer straightforward utility composition over complex runtime styling logic.

## Core Web Vitals focus

- **LCP**: Make the hero/above-the-fold content fast; keep images optimized and server-rendered.
- **CLS**: Reserve space for images/media; keep spacing stable; avoid late-loading UI that pushes content.
- **INP**: Keep client JS small; avoid heavy event handlers; avoid large interactive surfaces.

## Anti-patterns to avoid

- Overusing `"use client"`
- Large JS bundles
- Heavy animation libraries / over-animating
- Rendering everything on the client
- Unoptimized images (missing sizes/dimensions)
- Excessive re-renders and avoidable state
- Deep trees with unnecessary logic

