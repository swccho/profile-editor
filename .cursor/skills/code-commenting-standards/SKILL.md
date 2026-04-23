---
name: code-commenting-standards
description: >-
  Enforces clear, intentional, minimal code documentation (WHY over WHAT,
  no redundant noise). Use when adding or editing comments, JSDoc, file-level
  headers, component documentation, or documentation inside src/data/*;
  when the user asks for commenting standards, readability without clutter,
  or maintaining/updating comments after refactors.
---

# [DOCUMENTATION] Code Commenting Standards

Keep the codebase easy to understand, maintain, and extend **without** over-commenting.

## Principles

- Explain **why**, not **what** (code already shows what).
- Keep comments **concise** and **meaningful**.
- **No redundant** comments that restate obvious names or JSX.
- **Stay consistent** with tone and placement across the repo.
- **Update or remove** comments when behavior changes; never leave stale docs.

## Style

- Inline: `// ...`
- Short blocks or public APIs when useful: `/** ... */` (no essay-length blocks).
- Tone: professional, neutral; **no emojis** or casual filler in comments.

## 1. File-level comments (key files)

At the top of **important** files (e.g. root `layout.tsx`, major `page.tsx`, core shell components), add a brief header covering:

1. **Purpose** of the file.
2. **What it renders or controls** (one sentence).
3. **Important constraints** (static rendering, client boundary, data source, etc.) if non-obvious.

**Example:**

```ts
// Renders the editor-inspired app shell: sidebar, tab strip, and main content region.
// Layout stays a Server Component; interactive chrome is isolated in child client components.
```

Do **not** add file headers to every tiny helper; reserve for files whose role would cost a reader time to infer.

## 2. Component-level comments (reusable UI)

For shared components under `src/components/` (especially `portfolio/`):

- **Responsibility**: what problem this component solves.
- **Props**: only non-obvious contracts (side effects, required pairs, performance expectations).
- **Usage context** when file/name alone is misleading (e.g. “used only on `/projects` hero”).

Prefer **good names and small components** over long comment blocks.

## 3. Complex logic (mandatory)

Comment when any of the following is true:

- Control flow or state interactions are **not obvious** from a quick read.
- **Conditional rendering** branches encode product/design rules.
- **Layout or DOM** choices are intentional (accessibility, scroll, overflow, z-index).
- **Performance** tradeoffs (memoization, splitting client trees, deferring work).

Again: capture **intent and constraints**, not a narration of each line.

## 4. Data modules (`src/data/*`)

At module top (or above non-obvious shapes):

- **Briefly** describe the exported structure and how pages should consume it.
- Clarify **field meaning** when the name is ambiguous or values encode rules (e.g. sort order, slug rules, external URL policies).

Types already document shape; comments should cover **semantics** types cannot express.

## 5. Avoid useless comments

Do **not** write comments that:

- Restate JSX (“this is a div”, “render the list”).
- Restate state setters (“set loading to true”).
- Duplicate TypeScript types or prop names with no added meaning.
- Contradict the current code.

## 6. Maintenance

- After edits: **scan touched comments** for accuracy.
- If a comment no longer applies, **delete** it rather than stacking corrections.

## Output expectation

- Clean, readable code with **signal**, not noise.
- Future developers can grasp **intent, constraints, and edge cases** quickly.
- No clutter from obvious or outdated commentary.
