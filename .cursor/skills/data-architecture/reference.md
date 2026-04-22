# Reference: data models and exports

Use these as the default schemas and named exports. Adjust only when there is a clear requirement, and keep changes consistent across the codebase.

## General conventions

- **Named exports**:
  - Export the primary content value (`about`, `skills`, `projects`, etc.)
  - Export the types used to model it (`About`, `SkillCategory`, `Project`, etc.)
- **IDs and slugs**:
  - `id`: stable, opaque string for React keys and internal mapping (e.g. `"proj_portfolio_v2"`).
  - `slug`: URL-safe identifier for routing and canonical URLs (e.g. `"portfolio"`).
- **Dates**:
  - Prefer ISO-like strings (`"2024-06"` or `"2024-06-01"`) for `startDate`/`endDate`.
  - Use `current: true` when ongoing; `endDate` may be `null`.
- **Images**:
  - Store image paths/URLs as strings.
  - Always include `imageAlt`/`profileImageAlt`.

## `src/data/site.ts`

Suggested export:

```ts
export type Site = {
  siteName: string;
  siteUrl: string;
  defaultTitle: string;
  titleTemplate: string; // e.g. "%s | Your Name"
  defaultDescription: string;
  defaultOgImage?: string;
  keywords: string[];
  author: {
    name: string;
    role?: string;
    email?: string;
  };
};

export const site: Site = {
  siteName: "",
  siteUrl: "",
  defaultTitle: "",
  titleTemplate: "%s | ",
  defaultDescription: "",
  defaultOgImage: "",
  keywords: [],
  author: { name: "" },
};
```

## `src/data/about.ts`

Suggested export:

```ts
export type About = {
  name: string;
  role: string;
  location: string;
  intro: string;
  summary: string;
  availability?: string;
  resumeUrl?: string;
  profileImage?: string;
  profileImageAlt?: string;
};

export const about: About = {
  name: "",
  role: "",
  location: "",
  intro: "",
  summary: "",
  availability: "",
  resumeUrl: "",
  profileImage: "",
  profileImageAlt: "",
};
```

## `src/data/skills.ts`

Suggested export:

```ts
export type SkillItem = {
  name: string;
  level?: string; // optional, human-readable (e.g. "Advanced")
  highlight?: boolean;
};

export type SkillCategory = {
  id: string;
  title: string;
  summary?: string;
  items: SkillItem[];
};

export const skillCategories: SkillCategory[] = [
  // { id: "frontend", title: "Frontend", items: [{ name: "React" }] }
];
```

## `src/data/projects.ts`

Suggested export:

```ts
export type Project = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  fullDescription?: string;
  technologies: string[];
  image?: string;
  imageAlt?: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  year: number;
  category?: string;
  keywords?: string[]; // SEO-friendly tags
};

export const projects: Project[] = [
  // { id: "proj_x", slug: "x", name: "X", shortDescription: "...", technologies: [], featured: false, year: 2026 }
];
```

## `src/data/experience.ts`

Suggested export:

```ts
export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string; // "YYYY-MM" or "YYYY-MM-DD"
  endDate?: string | null;
  current: boolean;
  location?: string;
  summary: string;
  achievements: string[];
};

export const experience: Experience[] = [
  // { id: "exp_x", company: "Company", role: "Role", startDate: "2024-01", current: true, summary: "", achievements: [] }
];
```

## `src/data/contact.ts`

Suggested export:

```ts
export type ContactSocial = {
  id: string;
  label: string;
  url: string;
};

export type Contact = {
  email: string;
  phone?: string;
  location?: string;
  availability?: string;
  intro?: string;
  socials: ContactSocial[];
};

export const contact: Contact = {
  email: "",
  phone: "",
  location: "",
  availability: "",
  intro: "",
  socials: [],
};
```

## `src/data/social-links.ts` (optional)

If you prefer a separate module for site-wide social links:

```ts
export type SocialLink = {
  id: string;
  label: string;
  url: string;
};

export const socialLinks: SocialLink[] = [];
```

## Implementation reminders

- Keep content **human-readable** and easy to edit.
- Keep sort order intentional (e.g. newest projects first, featured first).
- Prefer small deterministic helpers (optional) only if they don’t duplicate content (e.g. `getFeaturedProjects(projects)` can live alongside `projects`).
