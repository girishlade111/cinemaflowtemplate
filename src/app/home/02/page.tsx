import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import {
  getFeaturedProjects,
  getPublishedArticles,
  services,
  teamMembers,
} from "@/lib/content";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Tag } from "@/components/ui/Tag";
import { TeamCard } from "@/components/team/TeamCard";
import { ArticleCard } from "@/components/journal/ArticleCard";

export const metadata: Metadata = {
  title: "Home 02: Editorial Studio",
  description: "Editorial studio-focused homepage variant with alternating project stories.",
};

export default function Home02Page() {
  const featured = getFeaturedProjects();
  const recent = getPublishedArticles().slice(0, 2);

  return (
    <>
      <section className="section" style={{ paddingTop: "var(--space-16)" }}>
        <div className="container stack-10">
          <div className="grid-12" style={{ alignItems: "end" }}>
            <div className="stack-4" style={{ gridColumn: "1 / -1" }}>
              <p className="type-eyebrow">Editorial Variant 02</p>
              <h1 className="type-display-xl" style={{ maxWidth: "16ch" }}>
                Light, patience, and honest framing.
              </h1>
            </div>
          </div>
          <div className="split-grid-asymmetric" style={{ paddingTop: "var(--space-6)", borderTop: "1px solid var(--color-border)" }}>
            <p className="type-body-large measure">
              An editorial film house structured around directors and finishers working in the same room. We craft brand essays, observational documentaries, and music films free of disposable noise.
            </p>
            <div className="row-wrap" style={{ justifyContent: "flex-start" }}>
              <Link href="/work/editorial" className="btn btn-primary">
                <span>Browse case stories</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link href="/about" className="btn btn-secondary">
                Studio profile
              </Link>
            </div>
          </div>
          <div className="media-frame" style={{ aspectRatio: "16 / 9" }}>
            <img
              src="/assets/optimized/hero-editorial-frame.webp"
              alt="Studio lighting rig prepared for editorial production"
              width={1600}
              height={900}
              loading="eager"
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-20">
          {featured.slice(0, 3).map((project, idx) => (
            <article key={project.id} className="split-grid media-hover">
              <div style={{ order: idx % 2 === 1 ? 2 : 1 }}>
                <Link href={`/work/${project.slug}`}>
                  <MediaFrame media={project.coverImage} aspectRatio="16 / 10" />
                </Link>
              </div>
              <div className="stack-5" style={{ order: idx % 2 === 1 ? 1 : 2 }}>
                <div className="row-wrap">
                  <span className="type-metadata" style={{ color: "var(--color-accent)" }}>
                    Story 0{idx + 1}
                  </span>
                  <Tag>{project.year}</Tag>
                </div>
                <h2 className="type-display-m">{project.title}</h2>
                <p className="type-body-large">{project.summary}</p>
                <p className="type-body-small">{project.description}</p>
                <Link href={`/work/${project.slug}`} className="editorial-link" style={{ width: "fit-content" }}>
                  <span>Open full case study</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container stack-10">
          <div className="section-header">
            <div className="stack-2">
              <p className="type-eyebrow">Practice</p>
              <h2 className="type-display-m">Core disciplines</h2>
            </div>
            <Link href="/services" className="editorial-link">View all services</Link>
          </div>
          <div className="index-list">
            {services.map((service, idx) => (
              <Link key={service.id} href={`/services/${service.slug}`} className="index-row">
                <span className="type-metadata" style={{ color: "var(--color-accent)" }}>
                  0{idx + 1}
                </span>
                <div className="stack-2" style={{ gap: "0.2rem" }}>
                  <h3 className="type-card-heading">{service.name}</h3>
                  <p className="type-body-small">{service.summary}</p>
                </div>
                <span className="type-metadata">{service.deliverables.length} deliverables</span>
                <ArrowUpRight size={18} aria-hidden="true" style={{ color: "var(--color-accent)" }} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-subtle">
        <div className="container stack-12">
          <div className="section-header">
            <h2 className="type-display-m">Studio principals (Demo)</h2>
            <Link href="/team" className="editorial-link">Full directory</Link>
          </div>
          <div className="cards-4">
            {teamMembers.map((m) => (
              <TeamCard key={m.id} member={m} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container stack-10">
          <div className="section-header">
            <h2 className="type-display-m">Editorial dispatches</h2>
            <Link href="/journal" className="editorial-link">All articles</Link>
          </div>
          <div className="cards-2">
            {recent.map((a) => (
              <ArticleCard key={a.id} article={a} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
