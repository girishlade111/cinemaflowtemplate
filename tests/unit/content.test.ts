import { describe, expect, it } from "vitest";
import fs from "fs";
import path from "path";
import {
  articleCategories,
  careerRoles,
  getPublishedArticles,
  getPublishedProjects,
  getTeamMemberById,
  projectCategories,
  services,
  teamMembers,
} from "@/lib/content";

describe("content integrity", () => {
  it("has unique project IDs and slugs", () => {
    const projects = getPublishedProjects();
    expect(new Set(projects.map((p) => p.id)).size).toBe(projects.length);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
    expect(projects.length).toBeGreaterThanOrEqual(6);
  });

  it("links every project to valid categories and existing local assets", () => {
    const validCatIds = new Set(projectCategories.map((c) => c.id));
    for (const p of getPublishedProjects()) {
      for (const cat of p.categoryIds) {
        expect(validCatIds.has(cat)).toBe(true);
      }
      const coverAbs = path.join(process.cwd(), "public", p.coverImage.src);
      expect(fs.existsSync(coverAbs)).toBe(true);
    }
  });

  it("has unique articles with valid authors, categories, and assets", () => {
    const articles = getPublishedArticles();
    const validCats = new Set(articleCategories.map((c) => c.id));
    expect(new Set(articles.map((a) => a.slug)).size).toBe(articles.length);
    for (const a of articles) {
      expect(getTeamMemberById(a.authorId)).toBeDefined();
      for (const c of a.categoryIds) {
        expect(validCats.has(c)).toBe(true);
      }
      const coverAbs = path.join(process.cwd(), "public", a.coverImage.src);
      expect(fs.existsSync(coverAbs)).toBe(true);
    }
  });

  it("has valid services, team members, and career slugs", () => {
    expect(new Set(services.map((s) => s.slug)).size).toBe(services.length);
    expect(new Set(teamMembers.map((m) => m.slug)).size).toBe(teamMembers.length);
    expect(new Set(careerRoles.map((r) => r.slug)).size).toBe(careerRoles.length);
    for (const m of teamMembers) {
      const portraitAbs = path.join(process.cwd(), "public", m.portrait.src);
      expect(fs.existsSync(portraitAbs)).toBe(true);
    }
  });
});
