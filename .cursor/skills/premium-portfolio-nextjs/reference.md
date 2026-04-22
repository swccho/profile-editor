# Reference: checklists + templates

## Discovery checklist (fast)

- **Goal**: What is the single primary user outcome?
- **Surface area**: Which routes/components/data types are involved?
- **Reuse**: Which primitives already exist and should be reused/extended?
- **SEO**: Title/description, canonical, OG image strategy, headings.
- **Perf**: Client components needed? Image sizing? Avoid heavy deps.
- **Design**: Layout rhythm, spacing scale, interaction affordances.

## SEO checklist (App Router)

- **Metadata**:
  - Use `metadata` or `generateMetadata` per route.
  - Title is specific, not keyword-stuffed.
  - Description reads like a product summary (not a list).
  - Open Graph + Twitter cards when the project supports it.
- **Content structure**:
  - Exactly one `h1` per page.
  - Meaningful `h2`/`h3` structure; no skipped levels for styling.
  - Link text is descriptive.
- **Media**:
  - Correct `alt` on meaningful images.
  - Decorative imagery uses empty `alt=""`.

## Performance checklist

- **Rendering**:
  - Default to server components.
  - Add `"use client"` only when there is an actual client-side need.
- **JS + CSS**:
  - Avoid animation libraries for small effects; use CSS.
  - Keep interactions subtle and low-cost.
- **Images**:
  - Use correct dimensions; prevent layout shift.
  - Prefer modern formats and reasonable quality.

## UI quality checklist (premium/minimal)

- **Hierarchy**: Clear page “scan line”: hero → proof → details → CTA.
- **Spacing**: Consistent vertical rhythm; avoid arbitrary gaps.
- **Effects**: Subtle gradient/border/glow; never noisy.
- **Consistency**: Buttons, links, cards, badges share a coherent style system.

## Default templates (adapt to project)

### Page composition (thin page)

Prefer:
- `app/<route>/page.tsx` composes `components/sections/*`
- Sections compose primitives in `components/ui/*`

### Variants over duplication

When multiple styles are needed (e.g. buttons/badges/cards), prefer:
- A small `variant` + `size` API
- A shared class composition helper already used by the project

