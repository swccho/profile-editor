// Global SEO + branding strings consumed by `app/layout.tsx` metadata and Open Graph defaults.
// `siteUrl` must be origin-only (no path) so canonical/alternate URLs compose predictably.

export type Site = {
  siteName: string;
  /**
   * Origin-only site URL used for SEO (no path, no trailing route).
   * Good: "https://yourdomain.com"
   * Bad:  "https://yourdomain.com/portfolio"
   */
  siteUrl: string;
  /** `<title>` for `/` (absolute; no `titleTemplate` segment). */
  homeTitle: string;
  defaultTitle: string;
  /** Inner pages: `About` → `About — Ali Haider`. */
  titleTemplate: string;
  defaultDescription: string;
  /** Optional static OG asset under `/public` (e.g. `/og.png`). Prefer `app/opengraph-image.tsx` when unset. */
  defaultOgImage?: string;
  keywords: string[];
  author: {
    name: string;
    role?: string;
    email?: string;
  };
};

export const site: Site = {
  siteName: "Ali Haider",
  siteUrl: "https://alihaider.dev",
  homeTitle: "Ali Haider — Full Stack Developer",
  defaultTitle: "Ali Haider",
  titleTemplate: "%s — Ali Haider",
  defaultDescription:
    "Full-stack developer specializing in Laravel, Angular, and modern React/Next.js stacks—shipping scalable web apps, APIs, and dashboards for global teams. Based in Jessore, Bangladesh; remote-ready.",
  keywords: [
    "full stack developer",
    "Full Stack Developer",
    "angular developer",
    "Angular Developer",
    "laravel developer",
    "Laravel Developer",
    "next.js",
    "Next.js Developer",
    "react",
    "typescript",
    "remote developer",
    "Web Developer Bangladesh",
    "bangladesh",
    "property management software",
    "REST APIs",
    "MySQL",
    "PostgreSQL",
  ],
  author: {
    name: "Ali Haider",
    role: "Full Stack Developer",
    email: "swccho263@gmail.com",
  },
};

if (process.env.NODE_ENV !== "production") {
  try {
    const u = new URL(site.siteUrl);
    if (u.pathname !== "/" || u.search || u.hash) {
      console.warn(
        `[site.siteUrl] should be origin-only (no path/query/hash). Received: ${site.siteUrl}`
      );
    }
  } catch {
    console.warn(`[site.siteUrl] is not a valid URL: ${site.siteUrl}`);
  }
}
