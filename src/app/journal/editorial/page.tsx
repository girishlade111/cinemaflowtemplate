import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { articleCategories, getPublishedArticles } from "@/lib/content";
import { JournalExplorer } from "@/components/journal/JournalExplorer";

export const metadata: Metadata = {
  title: "Journal 03: Archive",
  description: "Chronological article archive with search and category filters.",
};

export default function JournalEditorialPage() {
  const articles = getPublishedArticles();
  return (
    <section className="section">
      <div className="container stack-10">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Journal Variant 03</p>
            <h1 className="type-display-l">Chronological archive</h1>
            <p className="type-body-large measure">
              Compact reading index built for rapid scanning, keyword lookup, and category browsing.
            </p>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Link href="/journal" className="btn btn-secondary btn-sm">Lead Feature</Link>
            <Link href="/journal/grid" className="btn btn-secondary btn-sm">Magazine</Link>
            <Link href="/journal/editorial" className="btn btn-primary btn-sm">Archive</Link>
          </div>
        </div>
        <JournalExplorer articles={articles} categories={articleCategories} layout="archive" pageSize={10} />
      </div>
    </section>
  );
}
