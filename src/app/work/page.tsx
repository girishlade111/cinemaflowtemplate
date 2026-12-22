import React, { Suspense } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedProjects, projectCategories } from "@/lib/content";
import { PortfolioExplorer } from "@/components/portfolio/PortfolioExplorer";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export const metadata: Metadata = {
  title: "Work 01: Showcase",
  description: "Selected commercial, documentary, music video, and event commissions.",
};

export default function WorkPage() {
  const projects = getPublishedProjects();
  return (
    <>
      <section className="section">
        <div className="container stack-10">
          <div className="row-between">
            <div className="stack-4" style={{ maxWidth: "46rem" }}>
              <p className="type-eyebrow">Portfolio Variant 01</p>
              <h1 className="type-display-l">
                Selected <span className="muted-phrase">productions.</span>
              </h1>
              <p className="type-body-large measure">
                Six demonstration film commissions spanning commercial launches, documentary observation, music videos, and live event capture.
              </p>
            </div>
            <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
              <Link href="/work" className="btn btn-primary btn-sm">Showcase</Link>
              <Link href="/work/grid" className="btn btn-secondary btn-sm">Index Grid</Link>
              <Link href="/work/editorial" className="btn btn-secondary btn-sm">Editorial</Link>
            </div>
          </div>

          <Suspense fallback={<p className="type-body-small">Loading archive...</p>}>
            <PortfolioExplorer projects={projects} categories={projectCategories} layout="showcase" />
          </Suspense>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container split-grid-asymmetric">
          <div className="stack-4">
            <p className="type-eyebrow">Commission a Film</p>
            <h2 className="type-display-m">Have a treatment or rough schedule?</h2>
            <p className="type-body measure">Send a short production brief to test the development-mode inquiry handler.</p>
          </div>
          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
