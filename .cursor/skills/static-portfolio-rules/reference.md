# Reference: Static-first enforcement

## Allowed (examples)

- Import content directly:
  - `import { projects } from "@/data/projects"`
  - `import { experience } from "@/data/experience"`
- Static page rendering from imported data (server component by default).
- UI-only “contact” patterns:
  - `mailto:` link
  - Copy-to-clipboard email button (client component limited to that button)
  - A form that does not submit anywhere (explicitly UI/demo)
- Pure helpers that stay deterministic and local:
  - `getFeaturedProjects(projects)` or `projects.filter(...)`

## Forbidden (hard-stop)

- Any API route:
  - `app/api/**`
- Any network request for portfolio content:
  - `fetch("/api/...")`, `fetch("https://...")`, `axios.get(...)`
- Any backend/service integration:
  - CMS clients, DB clients, auth, email sending, analytics ingestion
- Any “fake API” architecture:
  - mock endpoints, local servers, JSON server, simulated fetch layer
- Runtime-only data patterns:
  - request-time data requirements
  - non-deterministic content generation that changes per request

## “Use client” decision rule

Only add `"use client"` when at least one is true:

- The component uses state/effects, DOM APIs, browser-only libraries
- The interaction cannot be expressed as plain HTML/CSS

When needed:

- Keep the client component **as small and as deep** in the tree as possible.
- Do not promote whole pages/layouts to client components.

## Metadata checklist (minimum)

For every route:

- `title` is specific and user-facing
- `description` summarizes the page content
- Headings are semantic and ordered (`h1` → `h2` → `h3`)

