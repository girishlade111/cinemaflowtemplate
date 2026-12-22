import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { articleCategories, getPublishedArticles } from "@/lib/content";
import { JournalExplorer } from "@/components/journal/JournalExplorer";

export const metadata: Metadata = {
  title: "Journal 02: Magazine",
  description: "Editorial magazine layout for Slatehouse essays and technical guides.",
};

export default function JournalGridPage() {
  const articles = getPublishedArticles();
  return (
    <section className="section">
      <div className="container stack-10">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Journal Variant 02</p>
            <h1 className="type-display-l">Editorial magazine</h1>
            <p className="type-body-large measure">
              Asymmetric feature rhythm pairing one lead visual story with paired follow-up essays.
            </p>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Link href="/journal" className="btn btn-secondary btn-sm">Lead Feature</Link>
            <Link href="/journal/grid" className="btn btn-primary btn-sm">Magazine</Link>
            <Link href="/journal/editorial" className="btn btn-secondary btn-sm">Archive</Link>
          </div>
        </div>
        <JournalExplorer articles={articles} categories={articleCategories} layout="magazine" pageSize={5} />
      </div>
    </section>
  );
}
