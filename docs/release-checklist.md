# Release checklist

Use this before deploying to keep releases repeatable and avoid SEO regressions.

## Content + SEO

- Update `src/data/site.ts`
  - `siteUrl` is your **production origin only** (example: `https://yourdomain.com`)
  - `defaultTitle` / `titleTemplate` are correct
  - `defaultOgImage` points to an existing asset (`public/og.png` by default)

## Automated checks

- `npm run lint`
- `npm run build`

## Manual smoke (5 minutes)

- Mobile drawer: open/close works, **Escape closes**, focus returns to the toggle
- Tabs: overflow fades look OK on narrow screens
- Navigation: active state highlights correctly on each route
- Links: projects/social links open correctly

