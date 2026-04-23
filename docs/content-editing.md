## Editing portfolio content

All content is local and typed. Update the files in `src/data/*` and the UI will render it at build time (no API, no fetch).

### Site + SEO
- **File**: `src/data/site.ts`
- **Common edits**:
  - `siteName`, `author.name`, `author.role`
  - `siteUrl` (set to your production domain)
  - `defaultTitle`, `titleTemplate`, `defaultDescription`
  - `defaultOgImage` (defaults to `public/og.svg`)

### About
- **File**: `src/data/about.ts`
- **Fields**: name, role, location, intro, summary, availability, resumeUrl

### Skills
- **File**: `src/data/skills.ts`
- Add/remove categories in `skillCategories`.

### Projects
- **File**: `src/data/projects.ts`
- Add projects in `projects`.
- Recommended to fill: `name`, `shortDescription`, `technologies`, `featured`, `year`, `liveUrl`, `githubUrl`.

### Experience
- **File**: `src/data/experience.ts`
- Use `startDate` / `endDate` in `YYYY-MM` format and set `current: true` for the current role.

### Contact
- **File**: `src/data/contact.ts`
- Set `email`, optional `location` / `availability`, and social links.

