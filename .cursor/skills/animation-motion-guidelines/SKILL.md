---
name: animation-motion-guidelines
description: Enforces premium, performance-safe motion guidelines for a VS Code–inspired Next.js App Router TypeScript + Tailwind portfolio. Use when adding or editing animation, motion, transitions, scroll reveals, hover interactions, Framer Motion components, or when deciding client boundaries for animation.
---

# [ANIMATION] Motion Guidelines

CORE GOAL: Use motion as **polish for clarity and flow**, not decoration, while preserving performance, readability, and SEO.

## Motion principles (always)

- **Subtle over flashy**
- **Smooth over dramatic**
- **Purposeful over decorative**
- **Consistent over random**

## Non-negotiables (hard-stop)

- Do not add motion “just to make things move”.
- Do not degrade performance (jank, layout thrash, heavy bundles) for animation.
- Do not hide or delay essential content behind long animations.
- Do not “clientify” large component trees just to animate a small piece.
- Avoid marketing-site motion that clashes with the **editor-like, professional** aesthetic.

## Performance rules (defaults)

- **Animate only cheap properties**:
  - Prefer `opacity` and `transform` (`translate`, `scale` (tiny), `rotate` (minimal)).
  - Avoid animating layout-changing properties: `width`, `height`, `top/left`, `margin/padding`, etc.
  - Avoid heavy `box-shadow` animation (if needed, keep it subtle and short).
- **Keep durations tight**:
  - Default \(150ms–450ms\) for most UI interactions.
  - Slightly longer only for section reveals if justified.
  - Avoid slow/floaty motion.
- **Avoid heavy continuous animation**:
  - No constant pulsing.
  - No distracting loops.
  - No large background motion unless extremely subtle and clearly intentional.

## Framer Motion rules

- Use Framer Motion **only where it adds real value**:
  - page/section reveal
  - staggered children (small groups)
  - hover micro-interactions
  - subtle floating card motion (rare, restrained)
  - tab/editor-style transitions
- **Limit animation scope**:
  - Keep animated parts isolated in small dedicated client components.
  - Keep the rest of the page as Server Components where possible.
  - Avoid wrapping entire pages/sections in motion without a clear benefit.

## Recommended patterns (approved motion language)

### Entrance/reveal

- Use **fade in** + **slight translate** (up or lateral).
- For grouped content, use a **small, short stagger**.
- Keep reveal motion clean and restrained.

### Hover interactions

- Use **slight lift**, **soft glow increase**, or **tiny scale**.
- Avoid dramatic scaling, bouncing, or exaggerated springs.

### Tab/editor-style transitions

- Keep transitions **crisp and minimal**.
- Content should feel **responsive and sharp** (editor UI, not cinematic).
- Prefer short cross-fade + small translate, no complex choreography.

### Scroll-triggered reveals

- Use carefully and sparingly (key sections or grouped content).
- Avoid animating every element on scroll.

## Consistency rules

- Similar components should animate similarly.
- Don’t mix multiple animation styles across the site.
- Maintain a unified rhythm (durations/easing) across interactions.

## Editor-style aesthetic fit (VS Code–inspired)

- Motion should feel **precise** and **controlled**.
- Hover feedback should resemble a polished software UI.
- Avoid playful, exaggerated, or gimmicky motion.

## Anti-patterns to avoid

- excessive scroll animations
- bounce effects
- exaggerated springiness
- random floating everywhere
- long stagger chains
- motion on every single element
- animation that delays access to content

## Implementation check (before adding motion)

Answer **yes** to all:

- **UX value**: Does this improve clarity, flow, feedback, or perceived quality?
- **Cost**: Can it be done with minimal performance cost (transform/opacity)?
- **Restraint**: Is it subtle, tight in duration, and non-distracting?
- **Consistency**: Does it match the existing motion language?
- **Aesthetic**: Does it fit the editor-inspired premium style?

