---
name: component-architecture
description: Enforces a clean, scalable, component-driven architecture for a Next.js App Router TypeScript + Tailwind portfolio. Use when creating or editing React components, pages/sections, refactoring UI, adding new sections/pages, or when the user mentions components, reuse, duplication, prop design, composition, or folder structure.
---

# [COMPONENT] Architecture

This project must use a **clean, scalable, component-driven architecture**.

## When to apply

Apply these rules whenever you touch:
- `app/**/page.tsx` route pages or route layouts
- `src/components/**` (any UI work)
- portfolio sections (skills/projects/experience/contact/about)
- refactors to reduce duplication or page size

## Non-negotiables (hard-stop)

- **Pages are composition only**:
  - `app/**/page.tsx` must be thin: compose sections/components + map imported data.
  - Do **not** embed heavy UI markup, repeated structures, or large component implementations inside a page file.
- **Separation of concerns**:
  - **Data** lives in `src/data/*` and is imported.
  - **Components** render data; they do not “store” portfolio copy/arrays inline.
  - **Styling** stays in components via Tailwind (no content files containing Tailwind classes).
- **Prefer reuse and composition**:
  - If a pattern appears more than once, **extract it**.
  - Build big UI from small units; avoid monolith components.
- **Server-first**:
  - Use Server Components by default.
  - Add `"use client"` only where required; keep client islands small.

## Directory structure rules

- **Reusable UI components**: `src/components/`
- **Portfolio-specific components**: `src/components/portfolio/`
  - Use subfolders for groups, e.g.:
    - `src/components/portfolio/EditorWindow/*`
    - `src/components/portfolio/ExplorerSidebar/*`
    - `src/components/portfolio/FileTabs/*`
    - `src/components/portfolio/StatusBar/*`
    - `src/components/portfolio/SectionHeader/*`
    - `src/components/portfolio/CodeBlockSection/*`
    - `src/components/portfolio/SkillMeter/*`
    - `src/components/portfolio/ProjectCard/*`
    - `src/components/portfolio/ExperienceTimeline/*`
    - `src/components/portfolio/ContactCard/*`
    - `src/components/portfolio/GlowBackground/*`

## Component types and responsibilities

### 1) Page components (`app/.../page.tsx`)

- **Responsibility**: page composition only.
- **Allowed**: importing data, picking sections, ordering sections, minimal wrappers.
- **Avoid**: large markup blocks, repeating layouts, complex conditional UI, bespoke components defined inline.

### 2) Section components (`src/components/portfolio/sections/*` or feature folder)

- **Responsibility**: represent major page blocks (e.g. `SkillsSection`, `ProjectsSection`, `ExperienceSection`).
- **Allowed**: combining smaller UI pieces; light data mapping.
- **Avoid**: reinventing UI primitives (buttons, badges) or hardcoding portfolio content.

### 3) UI components (`src/components/*`)

- **Responsibility**: reusable presentation primitives (e.g. `Badge`, `Button`, `Card`, `Tab`, `SidebarItem`).
- **Rules**:
  - Keep components small and focused.
  - Optimize for reuse across multiple sections/pages.

### 4) Layout/shell components (`src/components/portfolio/*` or `src/components/*`)

- **Responsibility**: shared structural wrappers (e.g. `EditorWindow`, `PortfolioShell`, `PageContainer`).
- **Rules**:
  - Keep shells generic; sections provide content.
  - Prefer composition (children + named slots) over prop-heavy “do everything” wrappers.

## Reusability rules

- **Extraction threshold**: if the same pattern appears more than once (markup + styling + structure), extract it.
- **No copy/paste across pages**: refactor shared patterns into components.
- **Design for multiple consumers**: a section component should be usable on another page (or within another layout) with minimal changes.

## Prop design rules (TypeScript)

- **Explicit prop names**: choose clear, domain-relevant names.
- **Keep props minimal**: pass only what’s needed for rendering.
- **Avoid “super abstract” prop systems**: don’t build generic render-prop frameworks unless there’s a clear need.
- **Type everything**: all component props must be typed; avoid `any`.
- **Prefer composition over prop drilling**:
  - Use `children` / subcomponents for nesting.
  - Avoid deep prop chains when a wrapper + slots pattern is simpler.

## Composition rules

- Build upward:
  - smallest UI primitive → reusable component → section → page composition
- Prefer “wrapper + subcomponent” patterns for complex UI:
  - Example: `EditorWindow` + `EditorWindow.Tabs` + `EditorWindow.Sidebar` (or separate components in a folder) rather than a single mega component.

## State rules

- Keep state **local and minimal**.
- Avoid state unless necessary (static-first portfolio).
- If interactivity is required:
  - isolate it into the smallest possible client component
  - keep surrounding structure server-rendered

## Client component rules

- `"use client"` only when required (interactivity, animation, DOM APIs).
- Do not convert large component trees into client components.
- Prefer client “islands” that receive serializable props and render a small interactive surface.

## Styling rules (Tailwind)

- Keep class names organized and readable (consistent ordering and spacing scale).
- Reuse styling patterns consistently (surfaces, borders, radii, spacing).
- Avoid drifting colors/spacing across one-off components; align with the project design system.

## Naming rules

- **PascalCase** component names.
- File name matches component name:
  - `ProjectCard.tsx` exports `ProjectCard`
- Use intuitive, consistent names:
  - `SkillsSection`, `ExperienceTimeline`, `SectionHeader`, `PageContainer`

## Scalability rules

Architecture must support adding:
- new sections
- new portfolio pages
- project detail pages
- alternative layouts

…without major rewrites (reuse existing primitives and shells; extend data models, don’t fork UI).

## Anti-patterns to avoid

- Huge `page.tsx` files
- Hardcoded repeated markup blocks
- One-off components that should be reusable
- Deep prop drilling when simple composition works
- Mixing animation, data shaping, and rendering in one component

## Implementation flow (follow every time)

Before building new UI:

1. **Check reuse first**: confirm a suitable component doesn’t already exist in `src/components/` or `src/components/portfolio/`.
2. **Classify the work**: is this a page, section, UI component, or shell?
3. **Keep data separate**: update `src/data/*` first (if the change is content).
4. **Build the smallest reusable unit first**, then compose upward.
5. **Minimize client scope**: add `"use client"` only to the smallest interactive piece.

## Output expectations

- Modular, maintainable component structure
- Clear separation of responsibilities (page vs section vs UI vs shell)
- Reusable components (minimal duplication)
- Production-ready structure that scales with new pages/sections
