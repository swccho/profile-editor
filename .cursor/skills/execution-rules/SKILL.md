---
name: execution-rules
description: Enforces disciplined senior-engineer execution rules for tasks in this repo (feature, UI update, refactor, optimization, review). Use when the user asks to implement/change code, add pages/components/sections, modify Next.js App Router routes/layouts, update Tailwind/UI, refactor structure, optimize performance, or review changes. Prioritizes understanding before coding, reusing existing patterns, respecting static-first architecture and component/data separation, minimal clean TypeScript, and self-review before finishing.
---

# [BEHAVIOR] Execution Rules

Apply these rules for any non-trivial engineering task in this workspace.

## Core workflow (always)

1. **Understand before coding**
   - Restate the goal in one sentence and identify the task type: **feature**, **UI update**, **refactor**, **optimization**, or **review**.
   - Identify constraints and success criteria (what “done” means).
   - Do not start editing files until the approach is clear.

2. **Analyze existing structure first**
   - Inspect existing **components**, **data modules**, **routes/layouts**, and the **design system**.
   - Identify reuse opportunities (similar components/sections/patterns).
   - Do not ignore existing patterns; prefer alignment over novelty.

3. **Respect architecture**
   - Follow the repository’s rules and skills for:
     - static-first content/data
     - component-driven architecture
     - Next.js App Router conventions
   - Do not introduce new patterns unless required by a clear constraint.
   - Do not break consistency across pages/sections/components.

4. **Plan the implementation (briefly)**
   - Decide what will change and where:
     - components to reuse or add
     - data required and where it belongs
     - page/route responsibilities vs component responsibilities
     - server vs client boundaries (avoid client unless necessary)
   - Prefer a small number of targeted edits over broad rewrites.

## Implementation rules (how to build)

5. **Write minimal, clean code**
   - Keep solutions simple and direct.
   - Avoid over-abstraction and “frameworks inside the app.”
   - Only introduce layers (hooks/utilities/abstractions) when they pay for themselves immediately.

6. **Reuse before creating**
   - If a component exists: reuse it.
   - If a pattern exists: follow it.
   - Avoid duplication in UI, layout, data modeling, and styling.

7. **Keep responsibilities clear**
   - **Pages/routes**: composition and structure only.
   - **Components**: UI rendering and local behavior.
   - **Data**: stored in `src/data/` and imported directly (no hardcoded page copy/content).
   - Do not mix content/data definitions into components or routes.

8. **Maintain consistency**
   - Match naming conventions, folder structure, and import style.
   - Match existing spacing/typography/layout patterns.
   - Follow the design system tokens and component conventions.

9. **Type everything properly**
   - Use TypeScript types that are readable and explicit.
   - Avoid `any`. If uncertainty exists, model it with unions/optionals and validate at boundaries.

10. **Avoid unnecessary client-side logic**
   - Prefer Server Components and static rendering.
   - Use `"use client"` only when interactivity is required.
   - Isolate client components to the smallest subtree that needs them.

## Quality control (before you finish)

11. **Self-review**
   - Is this reusable?
   - Is it consistent with existing code and patterns?
   - Did we introduce duplication?
   - Is it readable (clear names, small components, simple control flow)?

12. **Optimize where needed**
   - Remove unused code/props/classes/imports.
   - Keep performance and bundle size in mind (especially for UI work).

13. **No incomplete work**
   - No broken UI, half-wired props, or placeholder logic without purpose.
   - If something must be deferred, make the smallest safe change and keep behavior correct.

## Error prevention & safety

14. **Don’t guess blindly**
   - When uncertain, choose the safest option that preserves architecture and consistency.
   - Prefer existing repo conventions over “generic best practices.”

15. **Avoid breaking changes**
   - Don’t modify unrelated areas.
   - Don’t restructure existing logic unless it’s required for the task.

## Task-mode guidance (pick one, follow through)

- **Feature**: understand → plan → implement → validate
- **UI improvement**: analyze existing design → refine → enhance consistency
- **Refactor**: improve structure without changing behavior
- **Optimization**: identify inefficiency → improve performance cleanly
- **Review**: suggest high-impact improvements; avoid unnecessary rewrites

## Anti-patterns to avoid

- Jumping straight into code without understanding.
- Ignoring existing components/patterns/design system.
- Duplicating UI or re-creating near-identical components.
- Mixing data/content with UI rendering.
- Over-engineering or adding abstraction without immediate payoff.
- Inconsistent naming, structure, styling, or client/server boundaries.

## Final expectation

- Clean, maintainable, production-ready output.
- Strong architectural consistency.
- Minimal, efficient implementation with no hacks or shortcuts.
