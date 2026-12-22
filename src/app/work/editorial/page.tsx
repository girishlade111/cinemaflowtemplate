import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedProjects, projectCategories } from "@/lib/content";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";

export const metadata: Metadata = {
  title: "Work 03: Editorial Case Stories",
  description: "Alternating editorial case-study showcase for film productions.",
};

export default function WorkEditorialPage() {
  const projects = getPublishedProjects();
  return (
    <section className="section">
      <div className="container stack-10">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Portfolio Variant 03</p>
            <h1 className="type-display-l">Case story sequence</h1>
            <p className="type-body-large measure">
              Alternating wide frames paired with concise briefs, runtime specs, and direct study links.
            </p>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Link href="/work" className="btn btn-secondary btn-sm">Showcase</Link>
            <Link href="/work/grid" className="btn btn-secondary btn-sm">Index Grid</Link>
            <Link href="/work/editorial" className="btn btn-primary btn-sm">Editorial</Link>
          </div>
        </div>

        <Suspense fallback={<p className="type-body-small">Loading case stories...</p>}>
          <PortfolioExplorer projects={projects} categories={projectCategories} layout="editorial" />
        </Suspense>
      </div>
    </section>
  );
}
