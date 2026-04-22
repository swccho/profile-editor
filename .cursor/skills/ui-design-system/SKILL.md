---
name: ui-design-system
description: Enforces a premium, VS Code–inspired dark design system for a Next.js + Tailwind developer portfolio (navy/black base, subtle neon accents, glassmorphism, soft borders, disciplined spacing/typography). Use when creating or editing UI components, layouts, pages, Tailwind tokens/classes, or when the user mentions VS Code/editor UI, glassmorphism, neon accents, design system, or premium polish.
---

# UI Design System (VS Code–inspired)

## Goal

Produce a **premium, modern, editor-inspired** portfolio UI: dark navy/black surfaces, subtle neon accents (blue/cyan + purple), glassmorphism, soft borders, clean hierarchy, generous spacing, and restrained motion.

This is **not** a generic SaaS dashboard: avoid default Tailwind “card grid” aesthetics and heavy shadows.

## When to apply

Use these rules whenever you touch:
- `app/` layouts/pages, navigation, headers/footers
- shared UI components (`components/`, `src/components/`)
- Tailwind classes, tokens, or CSS variables
- any “editor-like” frames (tabs, explorer sidebar, status bar, code blocks)

## Non-negotiables (design discipline)

- **Consistency**: same spacing scale, radii, borders, surfaces, and accents everywhere.
- **Breathe**: prefer fewer elements + more whitespace over dense layouts.
- **Subtlety**: glow/gradients are low-intensity; borders are thin; dividers are low-contrast.
- **No harshness**: avoid pure black backgrounds, pure white text blocks, and bright saturated accents.
- **No heavy shadows**: use soft elevation via borders + slight background shifts, not big drop shadows.

## Default token choices (Tailwind-first)

### Backgrounds & surfaces

- **App background**: deep navy/near-black with a faint gradient.
- **Panels/surfaces**: glassy overlays using `bg-white/5` to `bg-white/8` + `backdrop-blur-*`.
- **Borders/dividers**: `border-white/10` (strong) and `border-white/5` (subtle).

Recommended class patterns:
- **Primary surface**: `bg-white/5 backdrop-blur-md border border-white/10`
- **Secondary surface**: `bg-white/3 backdrop-blur border border-white/10` (use `bg-white/5` if `bg-white/3` isn’t available)
- **Divider**: `border-white/10` or `divide-white/10`

### Accents (subtle neon)

- **Primary accent**: cyan/blue (for focus/active/primary actions)
- **Secondary accent**: violet/purple (for secondary highlights)
- **Glow**: implemented via faint gradients or small `ring-*`/`shadow-*` only if extremely subtle.

Recommended class patterns:
- **Active underline**: `bg-gradient-to-r from-cyan-400/70 via-blue-400/70 to-violet-400/70`
- **Focus ring**: `focus-visible:ring-2 focus-visible:ring-cyan-400/30 focus-visible:ring-offset-0`
- **Hover highlight**: `hover:bg-white/6` (or `hover:bg-white/10` if needed, but keep restrained)

### Typography

- **UI text**: clean sans (default Tailwind `font-sans`)
- **Code-like content**: monospace (`font-mono`) for code blocks, object views, file paths, and “editor” content.
- **Readability**: keep body text in off-white/gray, not pure white.

Recommended class patterns:
- **Primary text**: `text-white/90`
- **Secondary text**: `text-white/60`
- **Muted**: `text-white/45`
- **UI label**: `text-[12px] leading-4 tracking-wide text-white/60`

### Radii

- **Cards/panels**: `rounded-xl` (default)
- **Small UI pieces** (chips, tabs): `rounded-lg`

## Layout rules (VS Code–inspired, simplified)

### Desktop layout (default)

Use a realistic-but-simplified editor frame:
- **Top tab bar** (optional “app chrome” strip)
- **File tabs** row (active tab with accent underline)
- **Left explorer sidebar** (collapsible)
- **Main editor area** (content presented as code/object blocks)
- **Bottom status bar** (optional; thin, low-contrast)

Key constraints:
- Sidebar width feels like VS Code (not a generic nav): stable, not overly wide.
- Content stays centered inside the editor region with comfortable max width.
- Avoid huge hero sections; keep the “editor” framing present.

### Tablet

- Reduce sidebar prominence (narrower, collapsible, or converted to a drawer).
- Keep tabs + editor identity; do not collapse into a generic stacked marketing page.

### Mobile

- Stacked layout that still reads “editor”: a compact top bar, a small “tab” indicator, content blocks.
- Sidebar becomes a sheet/drawer; don’t permanently occupy horizontal space.

## Components (defaults)

### Surfaces / Cards

Must have:
- thin border (`border-white/10`)
- subtle glass background (`bg-white/5` + `backdrop-blur`)
- `rounded-xl`
- hover state: slight brighten + optional tiny lift

Allowed hover motion:
- `transition duration-200 ease-out`
- `hover:-translate-y-0.5` **or** `hover:scale-[1.01]` (pick one; don’t stack aggressive motion)

### Tabs (file tabs)

- Active tab: higher contrast text + subtle accent underline/gradient line.
- Inactive tabs: `text-white/60` and `hover:text-white/80` with `hover:bg-white/5`.
- Borders/dividers are subtle; avoid strong outlines.

### Sidebar (explorer)

- Uses `font-sans` UI labels with `font-mono` for file names/paths when it helps the “editor” feel.
- Selected item: soft background + subtle accent indicator (tiny left bar or dot).
- Indentation is consistent (Tailwind spacing scale; no ad-hoc pixel values).

### Buttons / Links

- Primary: subtle cyan focus/hover, not neon blocks.
- Secondary: glass surface + border, minimal.
- Always include `focus-visible` styles; no outline removal without replacement.

### Code blocks / Object views (content presentation)

Prefer structured layouts:
- “object inspector” cards (key/value rows)
- code-like blocks with line highlights
- file-tree sections (for projects)

Avoid:
- plain long paragraphs
- generic list dumps without structure

## Micro-details (required polish)

Add at least **one** subtle premium cue per major surface:
- faint background gradient (very low opacity)
- tiny border highlight (`border-white/10` + `bg-gradient-to-b .../5`)
- soft glow on active element only (opacity \(\le\) ~0.35)

But never add more than **two** cues per component; keep it disciplined.

## Interaction & motion

- Default transitions: `transition-colors` or `transition` + `duration-200` + `ease-out`
- Avoid aggressive animations, bouncing, looping glows, and big parallax.
- Use motion to clarify hierarchy (hover/focus/active), not to decorate.

## Quality checklist (run mentally before finalizing UI)

- Does it still feel like an editor frame (tabs/sidebar/editor) on desktop?
- Are borders/dividers low-contrast and consistent (`white/10`, `white/5`)?
- Is spacing generous and aligned to Tailwind scale (no cramped blocks)?
- Are accents subtle (cyan/purple) and used sparingly for “active” and “focus”?
- Are code-like areas using `font-mono` and structured presentation?
- Did we avoid generic “default Tailwind card grid” vibes?

## Examples (target vibe)

When asked to design a section/page, prefer these patterns:
- **Editor page**: content as “open file” with a title tab and structured blocks inside.
- **Project**: left file tree + right “README.md” style content.
- **About**: “profile.json” object view and a “README” panel.

