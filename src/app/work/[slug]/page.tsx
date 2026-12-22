import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import {
  getProjectBySlug,
  getProjectCategoryName,
  getPublishedProjects,
} from "@/lib/content";
import { formatDate } from "@/lib/utils";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { ShowreelTrigger } from "@/components/media/ShowreelTrigger";
import { ProjectInquiryForm } from "@/components/forms/ProjectInquiryForm";

export async function generateStaticParams() {
  return getPublishedProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.seoTitle,
    description: project.seoDescription,
    openGraph: { images: [project.ogImage] },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getPublishedProjects();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx < 0) notFound();

  const project = all[idx];
  const prevProject = all[(idx - 1 + all.length) % all.length];
  const nextProject = all[(idx + 1) % all.length];
  const related = all.filter((p) => project.relatedProjectIds.includes(p.id));

  return (
    <>
      <section className="section">
        <div className="container stack-10">
          <div className="stack-5">
            <Link href="/work" className="editorial-link" style={{ width: "fit-content" }}>
              <ArrowLeft size={14} aria-hidden="true" />
              <span>Back to work archive</span>
            </Link>
            <div className="row-wrap" style={{ gap: "var(--space-2)" }}>
              {project.categoryIds.map((cat) => (
                <Tag key={cat} variant="accent">{getProjectCategoryName(cat)}</Tag>
              ))}
              <Tag>{project.year}</Tag>
            </div>
            <h1 className="type-display-xl">{project.title}</h1>
            <p className="type-body-large measure">{project.subtitle}</p>
            {project.heroVideo && (
              <div>
                <ShowreelTrigger label="Open preview reel" variant="primary" size="md" />
              </div>
            )}
          </div>

          <MediaFrame media={project.coverImage} aspectRatio="16 / 9" priority showCaption />

          <dl className="cards-4" style={{ paddingBlock: "var(--space-6)", borderTop: "1px solid var(--color-border)", borderBottom: "1px solid var(--color-border)" }}>
            <div className="stack-2" style={{ gap: "0.2rem" }}>
              <dt className="type-metadata">Client (Demo)</dt>
              <dd className="type-body-small" style={{ color: "var(--color-text-primary)" }}>{project.clientLabel}</dd>
            </div>
            <div className="stack-2" style={{ gap: "0.2rem" }}>
              <dt className="type-metadata">Production Date</dt>
              <dd className="type-body-small" style={{ color: "var(--color-text-primary)" }}>{formatDate(project.productionDate)}</dd>
            </div>
            <div className="stack-2" style={{ gap: "0.2rem" }}>
              <dt className="type-metadata">Format &amp; Runtime</dt>
              <dd className="type-body-small" style={{ color: "var(--color-text-primary)" }}>{project.format} | {project.runtime}</dd>
            </div>
            <div className="stack-2" style={{ gap: "0.2rem" }}>
              <dt className="type-metadata">Location</dt>
              <dd className="type-body-small" style={{ color: "var(--color-text-primary)" }}>{project.location}</dd>
            </div>
          </dl>

          <div className="split-grid-asymmetric">
            <div className="stack-10">
              {project.caseStudySections.map((sec) => (
                <div key={sec.id} className="stack-4">
                  <h2 className="type-section-heading">{sec.heading}</h2>
                  {sec.body.map((para, i) => (
                    <p key={i} className="type-body-large measure">{para}</p>
                  ))}
                  {sec.image && <MediaFrame media={sec.image} aspectRatio="16 / 10" />}
                </div>
              ))}
            </div>

            <aside className="stack-8">
              <div className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
                <h2 className="type-card-heading">Deliverables</h2>
                <ul className="stack-2" style={{ paddingLeft: "1.1rem", color: "var(--color-text-secondary)", fontSize: "var(--text-body-small)" }}>
                  {project.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </div>

              <div className="surface-card stack-4" style={{ padding: "var(--space-6)" }}>
                <h2 className="type-card-heading">Production Credits</h2>
                <dl className="stack-3">
                  {project.credits.map((credit) => (
                    <div key={`${credit.role}-${credit.name}`} className="row-between" style={{ gap: "var(--space-2)", alignItems: "baseline" }}>
                      <dt className="type-metadata">{credit.role}</dt>
                      <dd className="type-body-small" style={{ color: "var(--color-text-primary)" }}>
                        {credit.teamSlug ? (
                          <Link href={`/team/${credit.teamSlug}`} className="editorial-link">
                            {credit.name}
                          </Link>
                        ) : (
                          credit.name
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>

          {project.gallery.length > 0 && (
            <div className="stack-6">
              <h2 className="type-section-heading">Production Stills</h2>
              <div className="cards-2">
                {project.gallery.map((frame, i) => (
                  <MediaFrame key={`${frame.src}-${i}`} media={frame} aspectRatio="16 / 10" showCaption />
                ))}
              </div>
            </div>
          )}

          <nav aria-label="Project sequence navigation" className="row-between" style={{ paddingTop: "var(--space-8)", borderTop: "1px solid var(--color-border)" }}>
            <Link href={`/work/${prevProject.slug}`} className="btn btn-secondary">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>Previous: {prevProject.title}</span>
            </Link>
            <Link href={`/work/${nextProject.slug}`} className="btn btn-secondary">
              <span>Next: {nextProject.title}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </nav>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section section-subtle">
          <div className="container stack-10">
            <div className="section-header">
              <h2 className="type-display-m">Related commissions</h2>
              <Link href="/work" className="editorial-link">
                <span>All projects</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
            <div className="cards-3">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container split-grid-asymmetric">
          <div className="stack-4">
            <p className="type-eyebrow">Similar Scope</p>
            <h2 className="type-display-m">Discuss a comparable production</h2>
          </div>
          <div className="surface-card" style={{ padding: "var(--space-6)" }}>
            <ProjectInquiryForm defaultProjectType={project.categoryIds[0] ?? "commercial"} />
          </div>
        </div>
      </section>
    </>
  );
}
