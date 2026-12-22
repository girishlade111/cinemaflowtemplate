import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { articleCategories, getPublishedArticles, getTeamMemberById } from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { Avatar } from "@/components/ui/Avatar";
import { JournalExplorer } from "@/components/journal/JournalExplorer";

export const metadata: Metadata = {
  title: "Journal 01: Lead Feature",
  description: "Original filmmaking essays covering scheduling, lighting, color grading, and location sound.",
};

export default function JournalPage() {
  const articles = getPublishedArticles();
  const lead = articles[0];
  const leadAuthor = lead ? getTeamMemberById(lead.authorId) : undefined;
  const rest = articles.slice(1);

  return (
    <section className="section">
      <div className="container stack-12">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Journal Variant 01</p>
            <h1 className="type-display-l">Field notes &amp; essays</h1>
            <p className="type-body-large measure">
              Practical lessons written inside our production office, camera truck, and finishing suites.
            </p>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Link href="/journal" className="btn btn-primary btn-sm">Lead Feature</Link>
            <Link href="/journal/grid" className="btn btn-secondary btn-sm">Magazine</Link>
            <Link href="/journal/editorial" className="btn btn-secondary btn-sm">Archive</Link>
          </div>
        </div>

        {lead && (
          <Link href={`/journal/${lead.slug}`} className="split-grid surface-card media-hover" style={{ padding: "var(--space-5)", alignItems: "center" }}>
            <MediaFrame media={lead.coverImage} aspectRatio="16 / 10" priority />
            <div className="stack-5" style={{ padding: "var(--space-2)" }}>
              <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
                <Tag variant="accent">Featured Essay</Tag>
                <span className="type-metadata">{formatDate(lead.publishedAt)} | {lead.readingTime} min read</span>
              </div>
              <h2 className="type-display-m">{lead.title}</h2>
              <p className="type-body">{lead.excerpt}</p>
              <div className="row-between" style={{ alignItems: "center" }}>
                {leadAuthor && (
                  <div className="row-wrap" style={{ gap: "var(--space-3)" }}>
                    <Avatar name={leadAuthor.name} src={leadAuthor.portrait.src} size="sm" />
                    <span className="type-body-small" style={{ color: "var(--color-text-primary)" }}>{leadAuthor.name}</span>
                  </div>
                )}
                <span className="editorial-link">
                  <span>Read essay</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </div>
            </div>
          </Link>
        )}

        <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
          <span className="type-metadata" style={{ marginRight: "var(--space-2)" }}>Browse categories:</span>
          {articleCategories.map((cat) => (
            <Link key={cat.id} href={`/journal/category/${cat.slug}`} className="tag">
              {cat.name}
            </Link>
          ))}
        </div>

        <JournalExplorer articles={rest} categories={articleCategories} layout="lead" pageSize={6} />
      </div>
    </section>
  );
}
