import type { MetadataRoute } from "next";

import { site } from "@/data/site";

const routes = ["", "/about", "/projects", "/skills", "/experience", "/contact"] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  return routes.map((path) => ({
    url: path === "" ? `${base}/` : `${base}${path}`,
    lastModified,
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.75,
  }));
}
