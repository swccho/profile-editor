## Quick do/don’t (portfolio defaults)

### App Router structure

- **Do**: `app/about/page.tsx`, `app/projects/page.tsx`
- **Do**: keep `app/**/page.tsx` thin (compose sections + map imported data)
- **Don’t**: put large UI logic or hardcoded content directly in `app/`

### Static-first rendering

- **Do**: import content from `src/data/*` and render deterministically.
- **Don’t**: introduce runtime network fetching or request-time dependencies.

### Metadata API

- **Do**: export `export const metadata = { title, description, openGraph, twitter }`
- **Do**: pull shared defaults from `src/data/site.ts` (site name, base URL, OG defaults).
- **Don’t**: ship a route without metadata.

### Images

- **Do**: use `next/image` with `alt` and correct sizing.
- **Do**: provide `sizes` when using `fill`.
- **Don’t**: use `<img>` for content images.

### “use client”

- **Do**: make only the smallest leaf component a client component.
- **Do**: keep the page and most sections as Server Components.
- **Don’t**: mark the whole page `"use client"` unless unavoidable.

### Semantics + accessibility

- **Do**: one `h1` per page; don’t skip heading levels for styling.
- **Do**: use `main`, `section`, `article` and descriptive link text.
