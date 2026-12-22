"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Project, ProjectCategory } from "@/types/content";
import { getProjectCategoryName } from "@/lib/content";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";

interface PortfolioExplorerProps {
  projects: Project[];
  categories: ProjectCategory[];
  layout: "showcase" | "grid" | "editorial";
}

export function PortfolioExplorer({
  projects,
  categories,
  layout,
}: PortfolioExplorerProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") ?? "all";
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedYear, setSelectedYear] = useState("all");

  const years = useMemo(() => {
    const uniq = Array.from(new Set(projects.map((p) => String(p.year)))).sort((a, b) =>
      b.localeCompare(a)
    );
    return uniq;
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catMatch = selectedCategory === "all" || p.categoryIds.includes(selectedCategory);
      const yearMatch = selectedYear === "all" || String(p.year) === selectedYear;
      return catMatch && yearMatch;
    });
  }, [projects, selectedCategory, selectedYear]);

  function handleCategory(slug: string) {
    setSelectedCategory(slug);
    const params = new URLSearchParams(searchParams.toString());
    if (slug === "all") params.delete("category");
    else params.set("category", slug);
    const qs = params.toString();
    router.replace(qs ? `?${qs}` : "?", { scroll: false });
  }

  function resetFilters() {
    setSelectedCategory("all");
    setSelectedYear("all");
    router.replace("?", { scroll: false });
  }

  return (
    <div className="stack-10">
      <div className="row-between" style={{ gap: "var(--space-4)", alignItems: "center" }}>
        <div className="filter-bar" role="group" aria-label="Filter projects by category">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-pressed={selectedCategory === "all"}
            onClick={() => handleCategory("all")}
          >
            All ({projects.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="btn btn-secondary btn-sm"
              aria-pressed={selectedCategory === cat.slug}
              onClick={() => handleCategory(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {layout === "grid" && (
          <div className="filter-bar" role="group" aria-label="Filter projects by year">
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              aria-pressed={selectedYear === "all"}
              onClick={() => setSelectedYear("all")}
              style={{
                color: selectedYear === "all" ? "var(--color-accent)" : undefined,
              }}
            >
              All years
            </button>
            {years.map((yr) => (
              <button
                key={yr}
                type="button"
                className="btn btn-ghost btn-sm"
                aria-pressed={selectedYear === yr}
                onClick={() => setSelectedYear(yr)}
                style={{
                  color: selectedYear === yr ? "var(--color-accent)" : undefined,
                }}
              >
                {yr}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="surface-card stack-4" style={{ padding: "var(--space-12)", textAlign: "center", alignItems: "center" }}>
          <h2 className="type-section-heading">No matching productions</h2>
          <p className="type-body measure">
            Adjust category or year filters to view all demonstration films.
          </p>
          <button type="button" className="btn btn-secondary" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      ) : layout === "editorial" ? (
        <div className="stack-16">
          {filtered.map((project, idx) => (
            <article key={project.id} className="split-grid media-hover">
              <div style={{ order: idx % 2 === 1 ? 2 : 1 }}>
                <Link href={`/work/${project.slug}`}>
                  <MediaFrame media={project.coverImage} aspectRatio="16 / 10" />
                </Link>
              </div>
              <div className="stack-5" style={{ order: idx % 2 === 1 ? 1 : 2 }}>
                <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
                  <span className="type-metadata" style={{ color: "var(--color-accent)" }}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  {project.categoryIds.map((c) => (
                    <Tag key={c}>{getProjectCategoryName(c)}</Tag>
                  ))}
                </div>
                <h2 className="type-display-m">{project.title}</h2>
                <p className="type-body-large">{project.summary}</p>
                <p className="type-metadata">
                  {project.clientLabel} | {project.year} | {project.runtime}
                </p>
                <div>
                  <Link href={`/work/${project.slug}`} className="btn btn-secondary">
                    <span>Read case study</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : layout === "grid" ? (
        <div className="cards-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} aspectRatio="16 / 10" />
          ))}
        </div>
      ) : (
        <div className="cards-2">
          {filtered.map((project, idx) => (
            <div
              key={project.id}
              style={
                idx === 0
                  ? { gridColumn: "1 / -1" }
                  : undefined
              }
            >
              <ProjectCard
                project={project}
                aspectRatio={idx === 0 ? "16 / 9" : "16 / 10"}
                priority={idx === 0}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
