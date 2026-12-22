import {
  articleCategories,
  articles,
  btsGallery,
  careerRoles,
  changelogEntries,
  offices,
  partners,
  projectCategories,
  projects,
  services,
  sharedFaqs,
  teamMembers,
  testimonials,
} from "@/content/data";

export function getPublishedProjects() {
  return projects.filter((p) => p.draftStatus === "published");
}

export function getFeaturedProjects() {
  return getPublishedProjects().filter((p) => p.featured);
}

export function getProjectBySlug(slug: string) {
  return getPublishedProjects().find((p) => p.slug === slug);
}

export function getProjectsByCategory(categorySlug: string) {
  if (!categorySlug || categorySlug === "all") return getPublishedProjects();
  return getPublishedProjects().filter((p) => p.categoryIds.includes(categorySlug));
}

export function getProjectCategoryName(id: string) {
  return projectCategories.find((c) => c.id === id)?.name ?? id;
}

export function getPublishedArticles() {
  return articles
    .filter((a) => a.draftStatus === "published")
    .sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function getArticleBySlug(slug: string) {
  return getPublishedArticles().find((a) => a.slug === slug);
}

export function getArticlesByCategory(categorySlug: string) {
  return getPublishedArticles().filter((a) => a.categoryIds.includes(categorySlug));
}

export function getArticleCategoryBySlug(slug: string) {
  return articleCategories.find((c) => c.slug === slug);
}

export function getTeamMemberById(id: string) {
  return teamMembers.find((m) => m.id === id);
}

export function getTeamMemberBySlug(slug: string) {
  return teamMembers.find((m) => m.slug === slug);
}

export function getServiceBySlug(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getCareerBySlug(slug: string) {
  return careerRoles.find((r) => r.slug === slug);
}

export {
  articleCategories,
  btsGallery,
  careerRoles,
  changelogEntries,
  offices,
  partners,
  projectCategories,
  services,
  sharedFaqs,
  teamMembers,
  testimonials,
};
