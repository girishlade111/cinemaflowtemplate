"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight } from "lucide-react";
import { Article, ArticleCategory } from "@/types/content";
import { getTeamMemberById } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { ArticleCard } from "@/components/journal/ArticleCard";
import { Tag } from "@/components/ui/Tag";

interface JournalExplorerProps {
  articles: Article[];
  categories: ArticleCategory[];
  layout: "lead" | "magazine" | "archive";
  pageSize?: number;
}

export function JournalExplorer({
  articles,
  categories,
  layout,
  pageSize = 6,
}: JournalExplorerProps) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter((article) => {
      const catMatch = activeCategory === "all" || article.categoryIds.includes(activeCategory);
      if (!catMatch) return false;
      if (!q) return true;
      const author = getTeamMemberById(article.authorId);
      return (
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        (author?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [articles, activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  return (
    <div className="stack-10">
      <div className="row-between" style={{ gap: "var(--space-4)", alignItems: "center" }}>
        <div className="filter-bar" role="group" aria-label="Filter journal by category">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            aria-pressed={activeCategory === "all"}
            onClick={() => {
              setActiveCategory("all");
              setPage(1);
            }}
          >
            All essays
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              className="btn btn-secondary btn-sm"
              aria-pressed={activeCategory === cat.slug}
              onClick={() => {
                setActiveCategory(cat.slug);
                setPage(1);
              }}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div style={{ position: "relative", minWidth: "240px", width: "100%", maxWidth: "320px" }}>
          <label htmlFor="journal-search" className="sr-only">
            Search articles
          </label>
          <Search
            size={16}
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "0.875rem",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--color-text-muted)",
              pointerEvents: "none",
            }}
          />
          <input
            id="journal-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search journal..."
            className="field-control"
            style={{ paddingLeft: "2.5rem", minHeight: "42px" }}
          />
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="surface-card stack-4" style={{ padding: "var(--space-12)", alignItems: "center", textAlign: "center" }}>
          <h2 className="type-section-heading">No articles found</h2>
          <p className="type-body">Try clearing your search term or selecting another category.</p>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setQuery("");
              setActiveCategory("all");
              setPage(1);
            }}
          >
            Reset search
          </button>
        </div>
      ) : layout === "archive" ? (
        <div className="index-list">
          {pageItems.map((article) => {
            const author = getTeamMemberById(article.authorId);
            const cat = categories.find((c) => c.id === article.categoryIds[0]);
            return (
              <Link key={article.id} href={`/journal/${article.slug}`} className="index-row">
                <span className="type-metadata">{formatDate(article.publishedAt)}</span>
                <div className="stack-2" style={{ gap: "0.25rem" }}>
                  <h3 className="type-card-heading">{article.title}</h3>
                  <p className="type-body-small">{author?.name} | {article.readingTime} min read</p>
                </div>
                {cat && <Tag>{cat.name}</Tag>}
                <ArrowUpRight size={18} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
              </Link>
            );
          })}
        </div>
      ) : layout === "magazine" ? (
        <div className="cards-2">
          {pageItems.map((article, idx) => (
            <div key={article.id} style={idx === 0 ? { gridColumn: "1 / -1" } : undefined}>
              <ArticleCard article={article} aspectRatio={idx === 0 ? "16 / 9" : "16 / 10"} />
            </div>
          ))}
        </div>
      ) : (
        <div className="cards-3">
          {pageItems.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Journal pagination" className="row-wrap" style={{ justifyContent: "space-between", paddingTop: "var(--space-6)", borderTop: "1px solid var(--color-border-subtle)" }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Previous
          </button>
          <span className="type-metadata">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </nav>
      )}
    </div>
  );
}
