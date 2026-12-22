import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import {
  articleCategories,
  careerRoles,
  getPublishedArticles,
  getPublishedProjects,
  services,
  teamMembers,
} from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/layouts",
    "/home/01",
    "/home/02",
    "/home/03",
    "/about",
    "/team",
    "/services",
    "/work",
    "/work/grid",
    "/work/editorial",
    "/journal",
    "/journal/grid",
    "/journal/editorial",
    "/careers",
    "/contact",
    "/coming-soon",
    "/protected",
    "/style-guide",
    "/licenses",
    "/changelog",
  ];

  const dynamicRoutes = [
    ...getPublishedProjects().map((p) => `/work/${p.slug}`),
    ...getPublishedArticles().map((a) => `/journal/${a.slug}`),
    ...articleCategories.map((c) => `/journal/category/${c.slug}`),
    ...services.map((s) => `/services/${s.slug}`),
    ...teamMembers.map((m) => `/team/${m.slug}`),
    ...careerRoles.map((r) => `/careers/${r.slug}`),
  ];

  return [...staticRoutes, ...dynamicRoutes].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date("2026-12-22"),
  }));
}
