import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedProjects, projectCategories } from "@/lib/content";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";

export const metadata: Metadata = {
  title: "Work 02: Index Grid",
  description: "Compact structured project index with category and year filtering.",
};

export default function WorkGridPage() {
  const projects = getPublishedProjects();
  return (
    <section className="section">
      <div className="container stack-10">
        <div className="row-between">
          <div className="stack-4" style={{ maxWidth: "46rem" }}>
            <p className="type-eyebrow">Portfolio Variant 02</p>
            <h1 className="type-display-l">Project index grid</h1>
            <p className="type-body-large measure">
              Uniform frame density designed for scanning categories and production years.
            </p>
          </div>
          <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
            <Link href="/work" className="btn btn-secondary btn-sm">Showcase</Link>
            <Link href="/work/grid" className="btn btn-primary btn-sm">Index Grid</Link>
            <Link href="/work/editorial" className="btn btn-secondary btn-sm">Editorial</Link>
          </div>
        </div>

        <Suspense fallback={<p className="type-body-small">Loading index...</p>}>
          <PortfolioExplorer projects={projects} categories={projectCategories} layout="grid" />
        </Suspense>
      </div>
    </section>
  );
}
